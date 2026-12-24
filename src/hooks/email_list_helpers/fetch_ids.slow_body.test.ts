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
  body_calls: new Map<string, number>(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: async ({ ids }: { ids: string[] }) => ({
    data: {
      items: ids.map((id) => ({
        id,
        item_type: "received",
        encrypted_envelope: `env-${id}`,
        envelope_nonce: "nonce",
        encrypted_metadata: `meta-${id}`,
        metadata_nonce: "meta-nonce",
        metadata_version: 1,
        created_at: "2026-12-01T10:00:00.000Z",
      })),
    },
  }),
}));

vi.mock("./decrypt", () => ({
  decrypt_envelope: async (_cipher: string, _nonce: string, id: string) => ({
    subject: `subject ${id}`,
    body_text: `{"type":"double_ratchet","id":"${id}"}`,
    from: { email: `sender-${id}@example.test`, name: `Sender ${id}` },
    to: [],
    cc: [],
    bcc: [],
    sent_at: "2026-12-01T10:00:00.000Z",
  }),
}));

vi.mock("@/services/crypto/mail_metadata", async (import_original) => ({
  ...(await import_original<object>()),
  decrypt_mail_metadata: async () => ({
    is_read: false,
    item_type: "received",
  }),
}));

vi.mock("@/utils/email_crypto", () => ({
  decrypt_body_text_with_bundle: (
    _body: string,
    _user: string,
    _sender: string,
    id: string,
  ) => {
    h.body_calls.set(id, (h.body_calls.get(id) ?? 0) + 1);

    return new Promise((resolve) => {
      setTimeout(
        () => resolve({ body: `hello from ${id}`, subject: null }),
        h.slow.has(id) ? SLOW_MS : 5,
      );
    });
  },
}));

vi.mock("@/services/crypto/sealed_message_fields", () => ({
  settle_bundle_subject: () => {},
}));

vi.mock("@/services/read_intent", () => ({
  apply_flag_intents: (emails: unknown) => emails,
}));

import { fetch_mail_by_ids_reconciled } from "./fetch_ids";
import { clear_list_decrypt_cache } from "./decrypt_cache";
import { row_text_state } from "./row_store";

import { on_pending_decrypt_retry } from "@/services/crypto/decrypt_readiness";

type FormatOptions = Parameters<typeof fetch_mail_by_ids_reconciled>[1];

const FORMAT = {
  date_format: "MM/DD/YYYY",
  time_format: "24h",
} as unknown as FormatOptions;

const IDS = Array.from({ length: 10 }, (_, index) => `m${index}`);

function start_load() {
  return fetch_mail_by_ids_reconciled(IDS, FORMAT, "me@example.test");
}

describe("fetch_mail_by_ids_reconciled with a slow message body", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    h.slow.clear();
    h.body_calls.clear();
    clear_list_decrypt_cache();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows the sender and subject of a row whose body is still opening", async () => {
    h.slow.add("m3");

    const run = start_load();

    await vi.advanceTimersByTimeAsync(2_000);

    const { emails } = await run;
    const slow = emails.find((email) => email.id === "m3")!;

    expect(slow.subject).toBe("subject m3");
    expect(slow.sender_email).toBe("sender-m3@example.test");
    expect(row_text_state(slow)).toEqual({
      is_sender_pending: false,
      is_subject_pending: false,
      is_preview_pending: true,
      is_unreadable: false,
    });

    await vi.advanceTimersByTimeAsync(SLOW_MS);
  });

  it("reuses the open attempt instead of starting another one on a retry", async () => {
    h.slow.add("m3");

    const first = start_load();

    await vi.advanceTimersByTimeAsync(2_000);
    await first;

    const second = start_load();

    await vi.advanceTimersByTimeAsync(2_000);
    await second;

    expect(h.body_calls.get("m3")).toBe(1);

    await vi.advanceTimersByTimeAsync(SLOW_MS);
  });

  it("asks the list to load a slow row again once it opens", async () => {
    h.slow.add("m3");

    const retried: string[] = [];
    const stop = on_pending_decrypt_retry((ids) => {
      retried.push(...ids);
    });

    const run = start_load();

    await vi.advanceTimersByTimeAsync(2_000);
    await run;
    expect(retried).not.toContain("m3");

    await vi.advanceTimersByTimeAsync(SLOW_MS + 5_000);
    expect(retried).toContain("m3");

    h.slow.delete("m3");
    const reload = start_load();

    await vi.advanceTimersByTimeAsync(2_000);

    const { emails } = await reload;
    const opened = emails.find((email) => email.id === "m3")!;

    expect(row_text_state(opened).is_preview_pending).toBe(false);

    stop();
  });
});
