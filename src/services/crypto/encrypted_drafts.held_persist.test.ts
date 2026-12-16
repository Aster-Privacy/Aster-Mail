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
import type { EncryptedVault } from "./key_manager";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const create_draft = vi.fn();
const update_draft = vi.fn();
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: (...args: unknown[]) => create_draft(...args),
  update_draft: (...args: unknown[]) => update_draft(...args),
  delete_draft: vi.fn(),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_drafts_changed: vi.fn(),
  emit_draft_updated: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: vi.fn(),
}));

vi.mock("@/services/crypto/secure_storage", () => ({
  device_store: async (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  device_retrieve: async (key: string) => {
    const raw = localStorage.getItem(key);

    return raw ? JSON.parse(raw) : null;
  },
}));

import { draft_manager, type DraftData } from "./encrypted_drafts";

import { api_client } from "@/services/api/client";
import {
  capture_send_owner,
  register_account_count_source,
} from "@/services/compose_owner";
import { save_failed_send_as_draft } from "@/components/compose/compose_failed_send_draft";
import { take_held_compose } from "@/services/held_compose_store";

const vault = {} as EncryptedVault;

function draft(message: string): DraftData {
  return {
    to_recipients: ["a@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "hello",
    message,
  };
}

beforeEach(() => {
  localStorage.clear();
  create_draft.mockReset();
  update_draft.mockReset();
  draft_manager.clear_all_contexts();
  account.live = "account-a";
  register_account_count_source(() => 2);
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
});

afterEach(() => {
  register_account_count_source(() => 0);
  vi.restoreAllMocks();
});

describe("held drafts survive a reload and fail closed", () => {
  it("keeps a held draft on the device for its account", async () => {
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    const result = await draft_manager.save_draft(
      context_id,
      draft("kept for a"),
      vault,
    );

    expect(result.held).toBe(true);
    expect(create_draft).not.toHaveBeenCalled();

    expect(await take_held_compose("account-b")).toEqual([]);

    const kept = await take_held_compose("account-a");

    expect(kept).toHaveLength(1);
    expect(kept[0].payload?.body).toBe("kept for a");
    expect(kept[0].pending.owner_account_id).toBe("account-a");
  });

  it("refuses to save a draft with no owner when several accounts exist", async () => {
    const context_id = draft_manager.create_context(
      "new",
      undefined,
      undefined,
      null,
    );

    const result = await draft_manager.save_draft(
      context_id,
      draft("orphan"),
      vault,
    );

    expect(result.success).toBe(false);
    expect(result.held).toBeFalsy();
    expect(create_draft).not.toHaveBeenCalled();
  });

  it("restores a failed send to the account that started it", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();
    const send_owner = capture_send_owner(draft_manager, context_id);

    draft_manager.clear_context(context_id);
    account.live = "account-b";

    const result = await save_failed_send_as_draft(
      draft_manager,
      vault,
      { to: ["a@example.com"], subject: "s", body: "failed body" },
      null,
      null,
      false,
      send_owner,
    );

    expect(send_owner).toBe("account-a");
    expect(result.held).toBe(true);
    expect(result.saved).toBe(false);
    expect(create_draft).not.toHaveBeenCalled();
  });

  it("keeps the stored copy until the held draft saves", async () => {
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    await draft_manager.save_draft(context_id, draft("retry me"), vault);
    account.live = "account-a";

    const stored_ids = (): string[] =>
      (
        JSON.parse(
          localStorage.getItem("astermail_held_compose_account-a") ?? "[]",
        ) as { id: string }[]
      ).map((item) => item.id);

    await vi.waitFor(() => expect(stored_ids()).toHaveLength(1));

    create_draft.mockResolvedValue({ error: "offline" });
    expect(await draft_manager.release_held_saves(vault)).toBe(0);
    await Promise.resolve();
    expect(stored_ids()).toHaveLength(1);
    expect(draft_manager.has_held_save(context_id)).toBe(true);

    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    expect(await draft_manager.release_held_saves(vault)).toBe(1);
    await vi.waitFor(() => expect(stored_ids()).toHaveLength(0));
    expect(draft_manager.has_held_save(context_id)).toBe(false);
  });

  it("drops a signed out account's held drafts", async () => {
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    await draft_manager.save_draft(context_id, draft("signed out"), vault);
    draft_manager.drop_account_holds("account-a");
    account.live = "account-a";

    expect(draft_manager.has_held_save(context_id)).toBe(false);
    expect(await draft_manager.release_held_saves(vault)).toBe(0);
    expect(create_draft).not.toHaveBeenCalled();
  });
});
