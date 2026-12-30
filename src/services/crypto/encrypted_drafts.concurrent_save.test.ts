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

import { draft_manager, type DraftData } from "./encrypted_drafts";

import { emit_draft_updated } from "@/hooks/mail_events";

import type { EncryptedVault } from "./key_manager";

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
  create_draft.mockReset();
  update_draft.mockReset();
  delete_draft.mockReset();
  draft_manager.clear_all_contexts();
});

describe("draft_manager.save_draft concurrency", () => {
  it("registers the pending save before any await", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    const save = draft_manager.save_draft(context_id, draft("one"), vault);

    expect(draft_manager.get_context(context_id)?.pending_save).not.toBeNull();
    await save;
  });

  it("serializes two saves issued in the same tick and keeps the newer text", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
    const context_id = draft_manager.create_context();

    const first = draft_manager.save_draft(context_id, draft("one"), vault);
    const second = draft_manager.save_draft(context_id, draft("two"), vault);

    await Promise.all([first, second]);

    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft).toHaveBeenCalledTimes(1);
    expect(update_draft.mock.calls[0][0]).toBe("d1");
    expect(update_draft.mock.calls[0][1].message).toBe("two");
    expect(update_draft.mock.calls[0][2]).toBe(1);
    expect(draft_manager.get_context(context_id)?.version).toBe(2);
    expect(draft_manager.get_context(context_id)?.pending_save).toBeNull();
  });

  it("uploads only the newest of several queued saves", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
    const context_id = draft_manager.create_context();

    const first = draft_manager.save_draft(context_id, draft("one"), vault);
    const second = draft_manager.save_draft(context_id, draft("two"), vault);
    const third = draft_manager.save_draft(context_id, draft("three"), vault);

    await Promise.all([first, second, third]);

    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft).toHaveBeenCalledTimes(1);
    expect(update_draft.mock.calls[0][1].message).toBe("three");
  });

  it("drops queued saves without touching the one in flight", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    const first = draft_manager.save_draft(context_id, draft("one"), vault);
    const second = draft_manager.save_draft(context_id, draft("two"), vault);

    draft_manager.drop_queued_saves(context_id);
    await Promise.all([first, second]);

    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft).not.toHaveBeenCalled();
  });

  it("skips the network when the content did not change", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    const result = await draft_manager.save_draft(
      context_id,
      draft("one"),
      vault,
    );

    expect(result).toEqual({ success: true, id: "d1", version: 1 });
    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft).not.toHaveBeenCalled();
  });
});

describe("draft_manager.delete_draft during a save", () => {
  it("waits for an in-flight create and deletes the draft it made", async () => {
    let resolve_create: (value: unknown) => void = () => undefined;

    create_draft.mockReturnValue(
      new Promise((resolve) => {
        resolve_create = resolve;
      }),
    );
    delete_draft.mockResolvedValue({ data: { success: true } });
    const context_id = draft_manager.create_context();

    const save = draft_manager.save_draft(context_id, draft("sent"), vault);

    await vi.waitFor(() => expect(create_draft).toHaveBeenCalledTimes(1));

    let delete_settled = false;
    const removal = draft_manager.delete_draft(context_id).then((result) => {
      delete_settled = true;

      return result;
    });

    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(delete_settled).toBe(false);

    resolve_create({ data: { id: "late_draft", version: 1 } });
    await save;
    await removal;

    expect(delete_draft).toHaveBeenCalledWith("late_draft");
  });
});

describe("draft_manager.delete_draft failure", () => {
  it("keeps the draft live when the server rejects the delete", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
    delete_draft.mockResolvedValue({ data: { success: false } });
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    const deleted = await draft_manager.delete_draft(context_id);

    expect(deleted).toBe(false);
    expect(draft_manager.get_context(context_id)?.is_deleted).toBe(false);
    expect(draft_manager.get_context(context_id)?.id).toBe("d1");

    const result = await draft_manager.save_draft(
      context_id,
      draft("two"),
      vault,
    );

    expect(result.success).toBe(true);
    expect(create_draft).toHaveBeenCalledTimes(1);
    expect(update_draft.mock.calls[0][0]).toBe("d1");
    expect(update_draft.mock.calls[0][2]).toBe(1);
  });

  it("keeps the draft live when the delete request throws", async () => {
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
    delete_draft.mockRejectedValue(new Error("offline"));
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    const deleted = await draft_manager.delete_draft(context_id);

    expect(deleted).toBe(false);
    expect(draft_manager.get_context(context_id)?.is_deleted).toBe(false);
    expect(draft_manager.get_context(context_id)?.id).toBe("d1");
  });
});

describe("draft_manager update event", () => {
  const file = {
    id: "a1",
    name: "a.txt",
    size: "3 B",
    size_bytes: 3,
    mime_type: "text/plain",
    data_base64: "AAAA",
  };

  beforeEach(() => {
    vi.mocked(emit_draft_updated).mockClear();
    create_draft.mockResolvedValue({ data: { id: "d1", version: 1 } });
  });

  it("carries the saved attachments, and an empty list when there are none", async () => {
    update_draft.mockResolvedValue({ data: { id: "d1", version: 2 } });
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    await draft_manager.save_draft(
      context_id,
      { ...draft("two"), attachments: [file] },
      vault,
    );
    await draft_manager.save_draft(context_id, draft("three"), vault);

    const sent = vi
      .mocked(emit_draft_updated)
      .mock.calls.map(([detail]) => detail.attachments);

    expect(sent).toEqual([[file], []]);
  });

  it("carries the saved attachments after a retried update", async () => {
    update_draft
      .mockResolvedValueOnce({ error: "conflict", code: "CONFLICT" })
      .mockResolvedValueOnce({ data: { id: "d1", version: 6 } });
    get_draft.mockResolvedValue({
      data: {
        id: "d1",
        version: 5,
        content: { ...draft("two"), attachments: [file] },
      },
    });
    const context_id = draft_manager.create_context();

    await draft_manager.save_draft(context_id, draft("one"), vault);
    await draft_manager.save_draft(
      context_id,
      { ...draft("two"), attachments: [file] },
      vault,
    );

    expect(emit_draft_updated).toHaveBeenCalledTimes(1);
    expect(emit_draft_updated).toHaveBeenCalledWith(
      expect.objectContaining({ version: 6, attachments: [file] }),
    );
  });
});
