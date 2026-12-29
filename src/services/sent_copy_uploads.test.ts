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

import { create_transactional_indexed_db } from "@/tests/fixtures/transactional_indexed_db";

const h = vi.hoisted(() => ({
  user_id: "user-1",
  create_attachment: vi.fn(),
  list_attachments: vi.fn(),
  show_toast: vi.fn(),
  soft_refresh: vi.fn(),
}));

vi.mock("./api/attachments", () => ({
  create_attachment: h.create_attachment,
  list_attachments: h.list_attachments,
}));
vi.mock("./crypto/attachment_crypto", () => ({
  encrypt_attachments_for_send: vi.fn(async () => []),
}));
vi.mock("./current_identity", () => ({
  resolve_current_user: vi.fn(async () => ({ id: h.user_id })),
}));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));
vi.mock("@/hooks/mail_events", () => ({
  emit_mail_soft_refresh: h.soft_refresh,
}));

const STORE = "uploads";
const FILES = [0, 1].map((position) => ({
  encrypted_data: `data-${position}`,
  data_nonce: "n",
  encrypted_meta: "m",
  meta_nonce: "mn",
  seq_num: position,
}));
const OK = { data: { id: "attachment" } };
const FAILED = { error: "nope", code: "SERVER_ERROR" };

let database = create_transactional_indexed_db();

async function load_uploads() {
  vi.resetModules();

  return import("./sent_copy_uploads");
}

function uploaded_positions(): number[] {
  return h.create_attachment.mock.calls.map((call) => call[1].seq_num);
}

beforeEach(() => {
  database = create_transactional_indexed_db();
  vi.spyOn(indexedDB, "open").mockImplementation((name, version) =>
    database.factory.open(name, version),
  );
  h.user_id = "user-1";
  h.create_attachment.mockReset().mockResolvedValue(OK);
  h.list_attachments.mockReset().mockResolvedValue({
    data: { attachments: [] },
  });
  h.show_toast.mockReset();
  h.soft_refresh.mockReset();
});

describe("sent copy attachment uploads", () => {
  it("saves every file and keeps nothing behind", async () => {
    const uploads = await load_uploads();

    await uploads.save_sent_copy("mail-1", FILES);

    expect(uploaded_positions()).toEqual([0, 1]);
    expect(database.keys(STORE)).toEqual([]);
    expect(h.soft_refresh).toHaveBeenCalledTimes(1);
    expect(h.show_toast).not.toHaveBeenCalled();
  });

  it("finishes the upload after the tab closes", async () => {
    h.create_attachment
      .mockResolvedValueOnce(OK)
      .mockReturnValueOnce(new Promise(() => {}));

    const closed_tab = await load_uploads();

    void closed_tab.save_sent_copy("mail-1", FILES);
    await vi.waitFor(() =>
      expect(h.create_attachment).toHaveBeenCalledTimes(2),
    );

    h.create_attachment.mockClear();
    h.list_attachments.mockResolvedValue({
      data: { attachments: [{ seq_num: 0 }] },
    });

    const next_start = await load_uploads();

    await next_start.resume_sent_copy_uploads();

    expect(uploaded_positions()).toEqual([1]);
    expect(database.keys(STORE)).toEqual([]);
  });

  it("warns and keeps the files when the upload keeps failing", async () => {
    h.create_attachment.mockResolvedValue(FAILED);

    const uploads = await load_uploads();

    await uploads.save_sent_copy("mail-1", FILES);

    expect(h.create_attachment).toHaveBeenCalledTimes(3);
    expect(database.keys(STORE)).toEqual(["mail-1"]);
    expect(h.show_toast).toHaveBeenCalledTimes(1);
    expect(h.show_toast.mock.calls[0][1]).toBe("warning");

    h.create_attachment.mockReset().mockResolvedValue(OK);
    await uploads.resume_sent_copy_uploads();

    expect(uploaded_positions()).toEqual([0, 1]);
    expect(database.keys(STORE)).toEqual([]);
  });

  it("warns and drops the files when the server rejects them", async () => {
    h.create_attachment.mockResolvedValue({
      error: "full",
      code: "UNKNOWN_ERROR",
      server_code: "STORAGE_QUOTA_EXCEEDED",
    });

    const uploads = await load_uploads();

    await uploads.save_sent_copy("mail-1", FILES);

    expect(h.create_attachment).toHaveBeenCalledTimes(1);
    expect(database.keys(STORE)).toEqual([]);
    expect(h.show_toast.mock.calls[0][1]).toBe("error");
  });

  it("warns when the files could not be prepared", async () => {
    const uploads = await load_uploads();

    await uploads.save_sent_copy("mail-1", null);

    expect(h.create_attachment).not.toHaveBeenCalled();
    expect(h.show_toast.mock.calls[0][1]).toBe("error");
  });

  it("leaves another account's files alone until that account returns", async () => {
    h.create_attachment.mockResolvedValue(FAILED);

    const uploads = await load_uploads();

    await uploads.save_sent_copy("mail-1", FILES);
    h.create_attachment.mockReset().mockResolvedValue(OK);
    h.user_id = "user-2";
    await uploads.resume_sent_copy_uploads();

    expect(h.create_attachment).not.toHaveBeenCalled();
    expect(database.keys(STORE)).toEqual(["mail-1"]);

    await uploads.forget_sent_copy_uploads("user-1");

    expect(database.keys(STORE)).toEqual([]);
  });
});
