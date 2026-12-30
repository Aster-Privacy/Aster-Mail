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
import { describe, it, expect, vi, beforeEach } from "vitest";

const create_draft = vi.fn();
const update_draft = vi.fn();
const delete_draft = vi.fn();
const get_draft = vi.fn();
const show_toast = vi.fn();

vi.mock("@/services/api/multi_drafts", () => ({
  create_draft: (...args: unknown[]) => create_draft(...args),
  update_draft: (...args: unknown[]) => update_draft(...args),
  delete_draft: (...args: unknown[]) => delete_draft(...args),
  get_draft: (...args: unknown[]) => get_draft(...args),
}));

vi.mock("@/hooks/mail_events", () => ({
  emit_drafts_changed: vi.fn(),
  emit_draft_updated: vi.fn(),
}));

vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: (...args: unknown[]) => show_toast(...args),
}));

import { draft_manager, type DraftData } from "./encrypted_drafts";

import { reset_draft_sends } from "@/services/draft_copy";

import type { EncryptedVault } from "./key_manager";

const vault = {} as EncryptedVault;
const file = {
  id: "file_1",
  name: "notes.txt",
  size: "1 B",
  size_bytes: 1,
  mime_type: "text/plain",
  data_base64: "YQ==",
};
const refused = { error: "conflict", code: "CONFLICT" };

function draft(message: string): DraftData {
  return {
    to_recipients: ["a@example.com"],
    cc_recipients: [],
    bcc_recipients: [],
    subject: "hello",
    message,
  };
}

function stored(message: string, version: number) {
  return { data: { id: "d1", version, content: draft(message) } };
}

async function opened_draft(): Promise<string> {
  const context_id = draft_manager.load_context("d1", 1);

  return context_id;
}

beforeEach(() => {
  create_draft.mockReset();
  update_draft.mockReset();
  delete_draft.mockReset();
  get_draft.mockReset();
  show_toast.mockReset();
  draft_manager.clear_all_contexts();
  reset_draft_sends();
  create_draft.mockResolvedValue({ data: { id: "copy_1", version: 1 } });
  delete_draft.mockResolvedValue({ data: { success: true } });
});

describe("draft_manager.save_draft when the stored version moved on", () => {
  it("keeps the other device's text and saves this one as a new draft", async () => {
    update_draft.mockResolvedValue(refused);
    get_draft.mockResolvedValue(stored("from the other device", 4));
    const context_id = await opened_draft();

    const result = await draft_manager.save_draft(
      context_id,
      { ...draft("from this device"), attachments: [file], message_password: "p" },
      vault,
    );

    expect(result).toEqual({ success: true, id: "copy_1", version: 1 });
    expect(update_draft).toHaveBeenCalledTimes(1);
    expect(create_draft.mock.calls[0][0]).toMatchObject({
      message: "from this device",
      attachments: [file],
      message_password: "p",
    });
    await vi.waitFor(() => expect(show_toast).toHaveBeenCalledTimes(1));
  });

  it("takes the stored version when it is this device's own lost save", async () => {
    update_draft
      .mockResolvedValueOnce({ error: "timeout", code: "TIMEOUT_ERROR" })
      .mockResolvedValueOnce(refused)
      .mockResolvedValueOnce({ data: { id: "d1", version: 3 } });
    get_draft.mockResolvedValue(stored("one", 2));
    const context_id = await opened_draft();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    const result = await draft_manager.save_draft(
      context_id,
      draft("two"),
      vault,
    );

    expect(result).toEqual({ success: true, id: "d1", version: 3 });
    expect(update_draft.mock.calls[2][2]).toBe(2);
    expect(create_draft).not.toHaveBeenCalled();
    expect(show_toast).not.toHaveBeenCalled();
  });

  it("makes one copy and keeps saving into it", async () => {
    update_draft
      .mockResolvedValueOnce(refused)
      .mockResolvedValue({ data: { id: "copy_1", version: 2 } });
    get_draft.mockResolvedValue(stored("from the other device", 4));
    const context_id = await opened_draft();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    await draft_manager.save_draft(context_id, draft("two"), vault);

    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft.mock.calls[1][0]).toBe("copy_1");
    await vi.waitFor(() => expect(show_toast).toHaveBeenCalledTimes(1));
  });

  it("does not overwrite a stored draft it cannot read", async () => {
    update_draft.mockResolvedValue(refused);
    get_draft.mockResolvedValue({ data: null, error: "unreadable" });
    const context_id = await opened_draft();

    await draft_manager.save_draft(context_id, draft("one"), vault);

    expect(update_draft).toHaveBeenCalledTimes(1);
    expect(create_draft).toHaveBeenCalledTimes(1);
  });

  it("discards only the copy", async () => {
    update_draft.mockResolvedValue(refused);
    get_draft.mockResolvedValue(stored("from the other device", 4));
    const context_id = await opened_draft();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    await draft_manager.delete_draft(context_id);

    expect(delete_draft.mock.calls).toEqual([["copy_1"]]);
  });

  it("leaves the other draft when discarded before the copy is made", async () => {
    let answer: (value: unknown) => void = () => undefined;

    update_draft.mockReturnValue(
      new Promise((resolve) => {
        answer = resolve;
      }),
    );
    get_draft.mockResolvedValue(stored("from the other device", 4));
    const context_id = await opened_draft();

    const save = draft_manager.save_draft(context_id, draft("one"), vault);

    await vi.waitFor(() => expect(update_draft).toHaveBeenCalled());
    const discard = draft_manager.delete_draft(context_id);

    answer(refused);
    await Promise.all([save, discard]);

    expect(delete_draft).not.toHaveBeenCalled();
  });
});
