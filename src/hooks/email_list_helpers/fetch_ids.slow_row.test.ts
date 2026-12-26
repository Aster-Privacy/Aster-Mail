//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the AGPLv3 as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// AGPLv3 for more details.
//
// You should have received a copy of the AGPLv3
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const SLOW_MS = 20_000;

const h = vi.hoisted(() => ({
  slow: new Set<string>(),
  unread: new Set<string>(),
  hung: new Set<string>(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: async ({ ids }: { ids: string[] }) => ({
    data: {
      items: ids.map((id) => ({
        id,
        item_type: "received",
        encrypted_envelope: id,
        envelope_nonce: "n",
        encrypted_metadata: id,
        metadata_nonce: "n",
        created_at: "2026-12-01T10:00:00.000Z",
      })),
    },
  }),
}));

vi.mock("@/services/account_manager", () => ({
  get_current_account_id: async () => "account_1",
}));

vi.mock("./decrypt", () => ({
  decrypt_envelope: (id: string) =>
    new Promise((resolve) => {
      if (h.hung.has(id)) return;
      setTimeout(
        () =>
          resolve({
            subject: id,
            body_text: "",
            from: { email: "", name: "" },
          }),
        h.slow.has(id) ? SLOW_MS : 5,
      );
    }),
}));

vi.mock("./decrypt_cache", () => ({
  decrypt_list_item_cached: (
    _item: unknown,
    _user: string,
    run: () => Promise<unknown>,
  ) => run(),
}));

vi.mock("@/services/crypto/mail_metadata", () => ({
  decrypt_mail_metadata: async (id: string) => ({ is_read: !h.unread.has(id) }),
}));

vi.mock("@/utils/email_crypto", () => ({
  decrypt_body_text_with_bundle: vi.fn(),
}));

vi.mock("@/services/read_intent", () => ({
  apply_flag_intents: (emails: unknown) => emails,
}));

vi.mock("./mapping", () => ({
  mail_to_email_safe: (
    item: { id: string },
    envelope: unknown,
    metadata: { is_read: boolean } | null,
    _format: unknown,
    options: { decrypt_pending?: boolean },
  ) => ({
    id: item.id,
    subject: envelope === null ? "" : item.id,
    is_encrypted: envelope === null,
    is_decrypt_pending: options.decrypt_pending || undefined,
    is_read: metadata?.is_read,
  }),
}));

import { fetch_mail_by_ids_reconciled } from "./fetch_ids";
import { row_text_state } from "./row_store";

type FormatOptions = Parameters<typeof fetch_mail_by_ids_reconciled>[1];

const IDS = Array.from({ length: 50 }, (_, index) => `m${index}`);

async function load() {
  const started = Date.now();
  let took = -1;
  const run = fetch_mail_by_ids_reconciled(IDS, {} as FormatOptions).then(
    (result) => {
      took = Date.now() - started;

      return result;
    },
  );

  await vi.advanceTimersByTimeAsync(SLOW_MS + 5_000);

  return { result: await run, took };
}

describe("fetch_mail_by_ids_reconciled with a slow row", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    h.slow.clear();
    h.unread.clear();
    h.hung.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the page without waiting for one slow row", async () => {
    h.slow.add("m7");
    h.unread.add("m7");

    const { result, took } = await load();

    console.info(`page with one slow row: ${took} ms`);
    expect(took).toBeLessThan(1_500);
    expect(result.emails.map((email) => email.id)).toEqual(IDS);
    expect(
      result.emails.filter((email) => email.is_encrypted).map((e) => e.id),
    ).toEqual(["m7"]);
    expect(result.emails[7].is_read).toBe(false);
    expect(result.unrenderable_ids).toEqual([]);
  });

  it("shows a slow row as loading and not as unavailable", async () => {
    h.slow.add("m7");

    const { result } = await load();

    expect(row_text_state(result.emails[7])).toEqual({
      is_sender_pending: true,
      is_subject_pending: true,
      is_preview_pending: true,
      is_unreadable: false,
    });
    expect(
      result.emails.filter((email) => email.is_decrypt_pending).length,
    ).toBe(1);
  });

  it("waits for the rows when most of the page is not open yet", async () => {
    for (const id of IDS) h.slow.add(id);

    const { result, took } = await load();

    expect(took).toBeGreaterThanOrEqual(SLOW_MS);
    expect(result.emails.every((email) => !email.is_encrypted)).toBe(true);
  });

  it("returns the page even when no row ever opens", async () => {
    for (const id of IDS) h.hung.add(id);

    let rows: unknown[] = [];

    void fetch_mail_by_ids_reconciled(IDS, {} as FormatOptions).then(
      (result) => {
        rows = result.emails;
      },
    );
    await vi.advanceTimersByTimeAsync(60_000);

    expect(rows).toHaveLength(IDS.length);
  });
});
