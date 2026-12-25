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
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  create_draft: vi.fn(),
  update_draft: vi.fn(),
  settle: vi.fn(),
}));

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: mocks.create_draft,
  update_draft: mocks.update_draft,
  delete_draft: vi.fn(),
}));
vi.mock("@/services/draft_options_record", () => ({
  settle_saved_draft_options: mocks.settle,
}));
vi.mock("@/hooks/mail_events", () => ({
  emit_drafts_changed: vi.fn(),
  emit_draft_updated: vi.fn(),
}));

import { draft_manager, type DraftData } from "./encrypted_drafts";

import type { EncryptedVault } from "./key_manager";

const vault = {} as EncryptedVault;
const message_password = "swordfish-4821";
const NONE = { expiry: false, password: false };
const PASSWORD_ONLY = { expiry: false, password: true };

function draft(message: string, extra: Partial<DraftData> = {}): DraftData {
  return {
    to_recipients: ["a@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "hello",
    message,
    ...extra,
  };
}

function open(options = {}) {
  return draft_manager.load_context(
    "d1",
    1,
    "new",
    undefined,
    undefined,
    undefined,
    options,
  );
}

beforeEach(() => {
  mocks.create_draft.mockReset();
  mocks.update_draft.mockReset();
  mocks.update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
  mocks.settle.mockReset();
  draft_manager.clear_all_contexts();
});

describe("what a window knew about a draft it saves", () => {
  it("knows of nothing when the draft opened without options", async () => {
    await draft_manager.save_draft(open(), draft("one"), vault);

    expect(mocks.settle).toHaveBeenCalledTimes(1);
    expect(mocks.settle.mock.calls[0][0]).toMatchObject({
      draft_id: "d1",
      previous_id: "d1",
      known: NONE,
      saved: NONE,
    });
  });

  it("knows of a password that the draft opened with", async () => {
    await draft_manager.save_draft(
      open({ message_password }),
      draft("one"),
      vault,
    );

    expect(mocks.settle.mock.calls[0][0]).toMatchObject({
      known: PASSWORD_ONLY,
      saved: NONE,
    });
  });

  it("knows of a password that it saved itself", async () => {
    const context_id = open();

    await draft_manager.save_draft(
      context_id,
      draft("one", { message_password }),
      vault,
    );
    await draft_manager.save_draft(context_id, draft("two"), vault);

    expect(mocks.settle.mock.calls[1][0]).toMatchObject({
      known: PASSWORD_ONLY,
      saved: NONE,
    });
  });

  it("changes nothing when the save fails", async () => {
    const context_id = open({ message_password });

    mocks.update_draft.mockResolvedValue({ error: "offline" });
    await draft_manager
      .save_draft(context_id, draft("one"), vault)
      .catch(() => undefined);

    expect(mocks.settle).not.toHaveBeenCalled();
    expect(draft_manager.get_context(context_id)?.known_options).toEqual(
      PASSWORD_ONLY,
    );
  });
});

it("hands unknown and unresolved fields to the save as they are", async () => {
  const carried = {
    draft_options: { other_option: 1, unresolved: ["newer_entry"] },
    unknown_fields: { other_field: "kept" },
  };

  await draft_manager.save_draft(open(carried), draft("one", carried), vault);

  expect(mocks.update_draft.mock.calls[0][1]).toMatchObject(carried);
});
