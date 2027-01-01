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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  get_mail_item: vi.fn(),
  list_attachments: vi.fn(),
  decrypt_attachment_meta: vi.fn(),
  decrypt_attachment_data: vi.fn(),
  show_toast: vi.fn(),
  t: (key: string) => key,
}));

vi.mock("@/lib/i18n/context", () => ({ use_i18n: () => ({ t: h.t }) }));
vi.mock("@/components/toast/simple_toast", () => ({
  show_toast: h.show_toast,
}));
vi.mock("@/services/api/mail", () => ({
  get_mail_item: h.get_mail_item,
  list_mail_items: vi.fn(),
}));
vi.mock("@/services/api/attachments", () => ({
  list_attachments: h.list_attachments,
}));
vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: async (subject: string) => ({ subject }),
}));
vi.mock("@/services/export/readable_envelope", () => ({
  needs_inner_decryption: () => false,
  readable_export_envelope: async (envelope: { subject: string }) => ({
    subject: envelope.subject,
    body_text: "Hello",
    from: { name: "Alice", email: "alice@example.com" },
    to: [{ name: "Bob", email: "bob@example.com" }],
    cc: [],
    bcc: [],
    sent_at: "2026-05-20T14:23:11Z",
    raw_headers: [],
  }),
}));
vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta: h.decrypt_attachment_meta,
  decrypt_attachment_data: h.decrypt_attachment_data,
}));

import {
  use_forward_as_attachment,
  use_mail_drop_attach,
} from "@/components/compose/use_forward_as_attachment";
import {
  EMAIL_DRAG_MIME,
  end_category_drag,
} from "@/components/email/inbox/category_drag";
import {
  FORWARD_AS_ATTACHMENT_EVENT,
  build_message_eml_files,
  type ForwardAsAttachmentDetail,
} from "@/services/forward_as_attachment";
import {
  clear_sent_file_lists,
  record_sent_file_list,
} from "@/services/crypto/sent_file_list";

const FAILED = "mail.forward_as_attachment_failed";
const LOCKED = "common.forward_attachments_locked";
const CHANGED = "common.forward_attachments_changed";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

function read_hook<T>(use_hook: () => T): T {
  const root = createRoot(document.createElement("div"));
  let value: T | undefined;

  function Harness() {
    value = use_hook();

    return null;
  }

  act(() => root.render(<Harness />));
  act(() => root.unmount());

  return value as T;
}

function row(mail_item_id: string, seq_num: number) {
  return {
    id: `${mail_item_id}_${seq_num}`,
    mail_item_id,
    encrypted_data: "d",
    data_nonce: "dn",
    encrypted_meta: "m",
    meta_nonce: "mn",
    size_bytes: 3,
    seq_num,
    created_at: "2026-05-20T14:23:11Z",
  };
}

async function forward(ids: string[]): Promise<string[]> {
  const names: string[] = [];
  const listener = (event: Event) => {
    const { files } = (event as CustomEvent<ForwardAsAttachmentDetail>).detail;

    names.push(...files.map((file) => file.name));
  };
  const forward_mail = read_hook(use_forward_as_attachment);

  window.addEventListener(FORWARD_AS_ATTACHMENT_EVENT, listener);
  try {
    await forward_mail(ids);
  } finally {
    window.removeEventListener(FORWARD_AS_ATTACHMENT_EVENT, listener);
  }

  return names;
}

function drop(id: string, add_files: (files: File[]) => void) {
  const attach_drop = read_hook(use_mail_drop_attach);

  attach_drop(
    {
      types: [EMAIL_DRAG_MIME],
      files: { length: 0 },
      getData: (mime: string) =>
        mime === EMAIL_DRAG_MIME ? JSON.stringify([id]) : "",
    } as unknown as DataTransfer,
    add_files,
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  end_category_drag();
  clear_sent_file_lists();
  h.get_mail_item.mockImplementation(async (id: string) => ({
    data: {
      id,
      encrypted_envelope: id,
      envelope_nonce: "n",
      created_at: "2026-05-20T14:23:11Z",
      has_attachments: true,
    },
  }));
  h.list_attachments.mockImplementation(async (id: string) => ({
    data: { attachments: [row(id, 0), row(id, 1)], total: 2 },
  }));
  h.decrypt_attachment_meta.mockImplementation(
    async (_meta: string, _nonce: string, _id: string, seq: number) => ({
      filename: `file_${seq}.txt`,
      content_type: "text/plain",
      session_key: "",
    }),
  );
  h.decrypt_attachment_data.mockImplementation(
    async () => new Uint8Array([1, 2, 3]).buffer,
  );
});

describe("attaching a message whose attachments cannot be loaded", () => {
  it.each([
    ["a rate limit", { error: "slow down", status: 429 }],
    ["a server error", { error: "failed", status: 500 }],
    ["a network error", { error: "offline", code: "NETWORK_ERROR" }],
  ])("does not forward the message after %s", async (_label, response) => {
    h.list_attachments.mockResolvedValue(response);

    expect(await forward(["one"])).toEqual([]);
    expect(h.show_toast.mock.calls).toEqual([[FAILED, "error"]]);
  });

  it("does not forward the message when listing throws", async () => {
    h.list_attachments.mockRejectedValue(new Error("network"));

    expect(await forward(["one"])).toEqual([]);
    expect(h.show_toast.mock.calls).toEqual([[FAILED, "error"]]);
  });

  it("still forwards the other messages", async () => {
    h.list_attachments.mockImplementation(async (id: string) =>
      id === "one"
        ? { error: "failed", status: 500 }
        : { data: { attachments: [row(id, 0)], total: 1 } },
    );

    expect(await forward(["one", "two"])).toEqual(["two.eml"]);
    expect(h.show_toast.mock.calls).toEqual([[FAILED, "error"]]);
  });

  it("does not attach a dropped message when listing fails", async () => {
    const add_files = vi.fn();

    h.list_attachments.mockResolvedValue({ error: "failed", status: 500 });
    drop("one", add_files);

    await vi.waitFor(() =>
      expect(h.show_toast.mock.calls).toEqual([[FAILED, "error"]]),
    );
    expect(add_files).not.toHaveBeenCalled();
  });
});

describe("attaching a message with an attachment that cannot be decrypted", () => {
  beforeEach(() => {
    h.decrypt_attachment_data.mockRejectedValueOnce(new Error("bad key"));
  });

  it("keeps the readable files and counts the skipped one", async () => {
    const result = await build_message_eml_files(["one"]);
    const text = await result.files[0].text();

    expect(result.failed).toBe(0);
    expect(result.skipped_attachments).toBe(1);
    expect(text).not.toContain("file_0.txt");
    expect(text).toContain("file_1.txt");
  });

  it("warns when forwarding", async () => {
    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.show_toast.mock.calls).toEqual([[LOCKED, "warning"]]);
  });

  it("warns when dropping", async () => {
    const add_files = vi.fn();

    drop("one", add_files);

    await vi.waitFor(() =>
      expect(h.show_toast.mock.calls).toEqual([[LOCKED, "warning"]]),
    );
    expect(add_files).toHaveBeenCalledTimes(1);
  });
});

describe("attaching a sent message that has a file list", () => {
  const record = (keys: string[]) =>
    record_sent_file_list("one", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: keys.map((key, seq) => ({ seq, key })),
    });

  beforeEach(() => {
    h.decrypt_attachment_meta.mockImplementation(
      async (_meta: string, _nonce: string, _id: string, seq: number) => ({
        filename: `file_${seq}.txt`,
        content_type: "text/plain",
        session_key: `key-${seq}`,
      }),
    );
  });

  it("leaves out a file that is not on the list", async () => {
    record(["other", "key-1"]);

    const result = await build_message_eml_files(["one"]);
    const text = await result.files[0].text();

    expect(result.changed_attachments).toBe(1);
    expect(result.skipped_attachments).toBe(0);
    expect(text).not.toContain("file_0.txt");
    expect(text).toContain("file_1.txt");
  });

  it("warns when forwarding", async () => {
    record(["other", "key-1"]);

    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.show_toast.mock.calls).toEqual([[CHANGED, "warning"]]);
  });

  it("warns when dropping", async () => {
    const add_files = vi.fn();

    record(["other", "key-1"]);
    drop("one", add_files);

    await vi.waitFor(() =>
      expect(h.show_toast.mock.calls).toEqual([[CHANGED, "warning"]]),
    );
    expect(add_files).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["keeps the files of a retried send", new Uint8Array([1, 2, 3]), 0],
    ["leaves out files whose contents differ", new Uint8Array([9]), 2],
  ])("%s", async (_name, sent, changed) => {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", sent));
    const sha256 = Array.from(digest, (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");

    record_sent_file_list("one", {
      sent_encryption: { outside: 1, outside_pgp: 1, internal_readable: 0 },
      attachment_manifest: [0, 1].map((seq) => ({
        seq,
        key: `first-attempt-${seq}`,
        sha256,
        filename: `file_${seq}.txt`,
        content_type: "text/plain",
      })),
    });

    const result = await build_message_eml_files(["one"]);
    const text = await result.files[0].text();

    expect(result.changed_attachments).toBe(changed);
    expect(text.includes("file_0.txt")).toBe(changed === 0);
    expect(text.includes("file_1.txt")).toBe(changed === 0);
  });

  it("shows no warning when every file is listed", async () => {
    record(["key-0", "key-1"]);

    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.show_toast).not.toHaveBeenCalled();
  });
});

describe("attaching an ordinary message", () => {
  it("shows no warning when every attachment opens", async () => {
    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.show_toast).not.toHaveBeenCalled();
  });

  it("shows no warning for an empty attachment list", async () => {
    h.list_attachments.mockResolvedValue({
      data: { attachments: [], total: 0 },
    });

    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.show_toast).not.toHaveBeenCalled();
  });

  it("shows no warning for a message without attachments", async () => {
    h.get_mail_item.mockResolvedValue({
      data: {
        id: "one",
        encrypted_envelope: "one",
        envelope_nonce: "n",
        created_at: "2026-05-20T14:23:11Z",
        has_attachments: false,
      },
    });

    expect(await forward(["one"])).toEqual(["one.eml"]);
    expect(h.list_attachments).not.toHaveBeenCalled();
    expect(h.show_toast).not.toHaveBeenCalled();
  });
});
