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

const create_draft = vi.fn();
const update_draft = vi.fn();
const delete_draft = vi.fn();
const account = vi.hoisted(() => ({ live: "account-a" as string | null }));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: (...args: unknown[]) => create_draft(...args),
  update_draft: (...args: unknown[]) => update_draft(...args),
  delete_draft: (...args: unknown[]) => delete_draft(...args),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_drafts_changed: vi.fn(),
  emit_draft_updated: vi.fn(),
}));

import { draft_manager, type DraftData } from "./encrypted_drafts";

import type { EncryptedVault } from "./key_manager";

import { api_client } from "@/services/api/client";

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

const manager = draft_manager as unknown as {
  release_held_saves?: (v: EncryptedVault) => Promise<number>;
};

beforeEach(() => {
  create_draft.mockReset();
  update_draft.mockReset();
  delete_draft.mockReset();
  draft_manager.clear_all_contexts();
  account.live = "account-a";
  vi.spyOn(api_client, "get_expected_user_id").mockImplementation(
    () => account.live,
  );
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("draft saves stay with the account that opened the compose", () => {
  it("never writes a new draft into another account", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    const result = await draft_manager.save_draft(
      context_id,
      draft("secret"),
      vault,
    );

    expect(create_draft).not.toHaveBeenCalled();
    expect(update_draft).not.toHaveBeenCalled();
    expect(result.success).toBe(false);
  });

  it("never updates an existing draft from another account", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    expect(create_draft).toHaveBeenCalledTimes(1);

    account.live = "account-b";
    await draft_manager.save_draft(context_id, draft("two"), vault);

    expect(update_draft).not.toHaveBeenCalled();
  });

  it("saves the held draft once the owner is back", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    await draft_manager.save_draft(context_id, draft("kept"), vault);
    expect(await manager.release_held_saves?.(vault)).toBe(0);
    expect(create_draft).not.toHaveBeenCalled();

    account.live = "account-a";
    expect(await manager.release_held_saves?.(vault)).toBe(1);
    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(await manager.release_held_saves?.(vault)).toBe(0);
    expect(create_draft).toHaveBeenCalledTimes(1);
  });

  it("drops the held copy when the draft is deleted", async () => {
    const context_id = draft_manager.create_context();

    account.live = "account-b";
    await draft_manager.save_draft(context_id, draft("gone"), vault);
    await draft_manager.delete_draft(context_id);

    account.live = "account-a";
    expect(await manager.release_held_saves?.(vault)).toBe(0);
    expect(create_draft).not.toHaveBeenCalled();
  });

  it("saves normally with a single account", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    const result = await draft_manager.save_draft(
      context_id,
      draft("plain"),
      vault,
    );

    expect(result.success).toBe(true);
    expect(create_draft).toHaveBeenCalledTimes(1);
  });
});
