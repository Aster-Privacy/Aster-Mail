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

const {
  list_attachments,
  decrypt_attachment_meta,
  decrypt_attachment_data,
  open_stored_message,
  get_mail_item,
  decrypt_mail_envelope,
} = vi.hoisted(() => ({
  list_attachments: vi.fn(),
  decrypt_attachment_meta: vi.fn(),
  decrypt_attachment_data: vi.fn(),
  open_stored_message: vi.fn(),
  get_mail_item: vi.fn(),
  decrypt_mail_envelope: vi.fn(),
}));

vi.mock("@/services/api/mail", () => ({ get_mail_item }));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope,
}));

vi.mock("./forward_as_attachment", () => ({ open_stored_message }));

vi.mock("@/services/api/attachments", () => ({ list_attachments }));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta,
  decrypt_attachment_data,
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: vi.fn(),
}));

vi.mock("@/services/attachment_limits", () => ({
  get_max_attachment_size: () => 4096,
  get_max_total_attachments_size: () => 8192,
}));

import { load_forward_attachments } from "./forward_attachments";
import {
  clear_sent_file_lists,
  record_sent_file_list,
} from "./crypto/sent_file_list";
import { clear_quote_basis, record_quote_basis } from "./quote_basis_store";

import {
  clear_attachment_keys,
  is_opened_without_attachment_list,
  note_opened_without_attachment_list,
  register_envelope_attachment_keys,
  register_sealed_attachment_manifest,
} from "@/services/crypto/inbound_attachment_keys";

interface StoredAttachment {
  filename: string;
  content_type: string;
  bytes: number;
  content_id?: string;
  is_inline?: boolean;
  fails?: boolean;
  data_nonce?: string;
  row_key?: string;
  mail_item_id?: string;
}

const zero_nonce = btoa(String.fromCharCode(...new Uint8Array(12)));
const imported_file: StoredAttachment = {
  filename: "imported.pdf",
  content_type: "application/pdf",
  bytes: 64,
  data_nonce: zero_nonce,
};

function stub_source_attachments(stored: StoredAttachment[]): void {
  list_attachments.mockResolvedValue({
    data: {
      attachments: stored.map((entry, index) => ({
        id: `att-${index}`,
        mail_item_id: entry.mail_item_id ?? "mail-1",
        seq_num: index,
        size_bytes: entry.bytes,
        encrypted_data: `data-${index}`,
        data_nonce: entry.data_nonce ?? `nonce-${index}`,
        encrypted_meta: entry.row_key
          ? btoa(
              JSON.stringify({
                filename: entry.filename,
                content_type: entry.content_type,
                session_key: entry.row_key,
              }),
            )
          : `meta-${index}`,
        meta_nonce: entry.row_key ? zero_nonce : `meta-nonce-${index}`,
        created_at: new Date(0).toISOString(),
      })),
      total: stored.length,
    },
  });

  decrypt_attachment_meta.mockImplementation(async (encrypted_meta: string) => {
    const index = Number(encrypted_meta.split("-")[1] ?? 0);
    const entry = stored[index];

    return {
      filename: entry.filename,
      content_type: entry.content_type,
      session_key: `key-${index}`,
      content_id: entry.content_id,
      is_inline: entry.is_inline,
    };
  });

  decrypt_attachment_data.mockImplementation(async (encrypted_data: string) => {
    const index = Number(encrypted_data.split("-")[1]);
    const entry = stored[index];

    if (entry.fails) throw new Error("decrypt failed");

    return new ArrayBuffer(entry.bytes);
  });
}

describe("load_forward_attachments", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_attachment_keys();
  });

  it("carries only the attachments the envelope lists", async () => {
    stub_source_attachments([
      { filename: "report.pdf", content_type: "application/pdf", bytes: 2048 },
      { filename: "planted.pdf", content_type: "application/pdf", bytes: 1024 },
    ]);
    register_envelope_attachment_keys("mail-1", {
      attachment_keys: [
        {
          seq: 0,
          key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
        },
      ],
    });

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(carried.map((attachment) => attachment.name)).toEqual([
      "report.pdf",
    ]);
    expect(decrypt_attachment_meta).toHaveBeenCalledTimes(1);
    expect(decrypt_attachment_data).toHaveBeenCalledTimes(1);
  });

  it("leaves out an attachment of another message", async () => {
    stub_source_attachments([
      { filename: "report.pdf", content_type: "application/pdf", bytes: 2048 },
      {
        filename: "other.pdf",
        content_type: "application/pdf",
        bytes: 1024,
        mail_item_id: "mail-other",
      },
    ]);
    register_envelope_attachment_keys("mail-1", {
      attachment_keys: [
        {
          seq: 0,
          key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
        },
      ],
    });

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(carried.map((attachment) => attachment.name)).toEqual([
      "report.pdf",
    ]);
    expect(decrypt_attachment_data).toHaveBeenCalledTimes(1);
  });

  it("opens a row whose message ID is in capitals as the message's own", async () => {
    stub_source_attachments([
      {
        filename: "report.pdf",
        content_type: "application/pdf",
        bytes: 2048,
        mail_item_id: "MAIL-1",
      },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(carried).toHaveLength(1);
    expect(decrypt_attachment_meta.mock.calls[0][2]).toBe("mail-1");
  });

  it("carries an imported file beside a row of another message", async () => {
    stub_source_attachments([
      imported_file,
      { ...imported_file, filename: "other.pdf", mail_item_id: "mail-other" },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(carried.map((attachment) => attachment.name)).toEqual([
      "imported.pdf",
    ]);
  });

  it.each([
    ["an imported file", imported_file],
    [
      "a file whose key is in its row",
      { ...imported_file, data_nonce: undefined, row_key: "row-key" },
    ],
  ])("opens the source message before %s", async (_label, file) => {
    stub_source_attachments([file]);
    open_stored_message.mockImplementation(async (mail_id: string) => {
      note_opened_without_attachment_list(mail_id);
    });

    const opened_first: boolean[] = [];

    decrypt_attachment_data.mockImplementation(async () => {
      opened_first.push(is_opened_without_attachment_list("mail-1"));

      return new ArrayBuffer(64);
    });

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(open_stored_message).toHaveBeenCalledTimes(1);
    expect(open_stored_message).toHaveBeenCalledWith("mail-1");
    expect(opened_first).toEqual([true]);
    expect(carried.map((attachment) => attachment.name)).toEqual([
      "imported.pdf",
    ]);
  });

  it("does not reopen a source that needs no opening", async () => {
    stub_source_attachments([{ ...imported_file, data_nonce: undefined }]);
    await load_forward_attachments("mail-1", {});

    stub_source_attachments([imported_file]);
    note_opened_without_attachment_list("mail-1");
    await load_forward_attachments("mail-1", {});

    register_sealed_attachment_manifest("mail-1", []);
    await load_forward_attachments("mail-1", {});

    clear_attachment_keys();
    stub_source_attachments([
      { ...imported_file, data_nonce: undefined, row_key: "row-key" },
    ]);
    register_envelope_attachment_keys("mail-1", {
      attachment_keys: [
        {
          seq: 0,
          key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
        },
      ],
    });
    await load_forward_attachments("mail-1", {});

    expect(open_stored_message).not.toHaveBeenCalled();
  });

  it("carries non-inline attachments of the forwarded message", async () => {
    stub_source_attachments([
      { filename: "report.pdf", content_type: "application/pdf", bytes: 2048 },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: "<p>original body</p>",
    });

    expect(carried).toHaveLength(1);
    expect(carried[0].name).toBe("report.pdf");
    expect(carried[0].mime_type).toBe("application/pdf");
    expect(carried[0].size_bytes).toBe(2048);
    expect(carried[0].data.byteLength).toBe(2048);
  });

  it("skips only inline images the forwarded body references", async () => {
    stub_source_attachments([
      {
        filename: "logo.png",
        content_type: "image/png",
        bytes: 512,
        content_id: "<logo123>",
      },
      {
        filename: "signature.png",
        content_type: "image/png",
        bytes: 256,
        is_inline: true,
      },
      { filename: "invoice.pdf", content_type: "application/pdf", bytes: 4096 },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: '<img src="cid:logo123"> hello',
    });

    expect(carried.map((a) => a.name)).toEqual([
      "signature.png",
      "invoice.pdf",
    ]);
  });

  it("keeps the forward when a single attachment fails to decrypt", async () => {
    stub_source_attachments([
      {
        filename: "broken.bin",
        content_type: "application/octet-stream",
        bytes: 100,
        fails: true,
      },
      { filename: "notes.txt", content_type: "text/plain", bytes: 64 },
    ]);

    const carried = await load_forward_attachments("mail-1");

    expect(carried.map((a) => a.name)).toEqual(["notes.txt"]);
  });

  it("drops attachments that would exceed the total size budget", async () => {
    stub_source_attachments([
      {
        filename: "huge.zip",
        content_type: "application/zip",
        bytes: 60 * 1024 * 1024,
      },
      { filename: "small.txt", content_type: "text/plain", bytes: 32 },
    ]);

    const carried = await load_forward_attachments("mail-1");

    expect(carried.map((a) => a.name)).toEqual(["small.txt"]);
  });

  it("leaves out PGP wrapper parts only once the message is decrypted", async () => {
    stub_source_attachments([
      {
        filename: "version.txt",
        content_type: "application/pgp-encrypted",
        bytes: 11,
      },
      {
        filename: "encrypted.asc",
        content_type: "application/octet-stream",
        bytes: 27,
      },
    ]);
    decrypt_attachment_data.mockResolvedValue(
      new TextEncoder().encode("-----BEGIN PGP MESSAGE-----").buffer,
    );

    const locked = await load_forward_attachments("mail-1");

    record_quote_basis("mail-1", { kind: "pgp", signed_by: null });

    const opened = await load_forward_attachments("mail-1");

    clear_quote_basis();

    expect(locked.map((a) => a.name)).toEqual(["version.txt", "encrypted.asc"]);
    expect(opened).toEqual([]);
  });

  it("returns nothing when the source message has no attachments", async () => {
    list_attachments.mockResolvedValue({ data: { attachments: [], total: 0 } });

    await expect(load_forward_attachments("mail-1")).resolves.toEqual([]);
  });

  it("returns nothing when the attachment listing fails", async () => {
    list_attachments.mockRejectedValue(new Error("network down"));

    await expect(load_forward_attachments("mail-1")).resolves.toEqual([]);
  });

  it("reports the attachments when the source listing cannot be read", async () => {
    list_attachments.mockRejectedValue(new Error("network down"));
    const dropped = vi.fn();

    const carried = await load_forward_attachments("mail-1", {
      on_dropped: dropped,
    });

    expect(carried).toHaveLength(0);
    expect(dropped).toHaveBeenCalledWith(1, "unavailable");
  });

  it("reports an attachment that is skipped for being too large", async () => {
    stub_source_attachments([
      { filename: "huge.zip", content_type: "application/zip", bytes: 5000 },
      { filename: "small.txt", content_type: "text/plain", bytes: 10 },
    ]);
    const dropped = vi.fn();

    const carried = await load_forward_attachments("mail-1", {
      on_dropped: dropped,
    });

    expect(carried.map((a) => a.name)).toEqual(["small.txt"]);
    expect(dropped).toHaveBeenCalledWith(1, "unavailable");
  });
});

describe("files that a forward could not carry", () => {
  const missing = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    clear_attachment_keys();
  });

  it("names every file that did not load", async () => {
    stub_source_attachments([
      {
        filename: "broken.pdf",
        content_type: "application/pdf",
        bytes: 100,
        fails: true,
      },
      { filename: "huge.zip", content_type: "application/zip", bytes: 5000 },
      { filename: "small.txt", content_type: "text/plain", bytes: 10 },
    ]);

    await load_forward_attachments("mail-1", { on_missing: missing });

    expect(missing.mock.calls).toEqual([
      [{ names: ["broken.pdf", "huge.zip"], count: 2 }],
    ]);
  });

  it("reports unknown files when the source listing cannot be read", async () => {
    list_attachments.mockRejectedValue(new Error("network down"));

    await load_forward_attachments("mail-1", { on_missing: missing });

    expect(missing.mock.calls).toEqual([[]]);
  });

  it("reports nothing when every file loads", async () => {
    stub_source_attachments([
      { filename: "small.txt", content_type: "text/plain", bytes: 10 },
    ]);

    await load_forward_attachments("mail-1", { on_missing: missing });

    expect(missing).not.toHaveBeenCalled();
  });
});

describe("load_forward_attachments with images pasted into the body", () => {
  const pasted_cid = "img_11111111-2222-3333-4444-555555555555@astermail.org";
  const pasted_body = '<p>Hi</p><img src="data:image/png;base64,AAAA">';

  beforeEach(() => {
    vi.clearAllMocks();
    clear_attachment_keys();
  });

  it("does not carry a stored part the body already embeds", async () => {
    stub_source_attachments([
      {
        filename: "inline_1.png",
        content_type: "image/png",
        bytes: 3,
        content_id: pasted_cid,
      },
      { filename: "report.pdf", content_type: "application/pdf", bytes: 3 },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: pasted_body,
    });

    expect(carried.map((a) => a.name)).toEqual(["report.pdf"]);
  });

  it("keeps a stored image whose bytes differ from the embedded one", async () => {
    stub_source_attachments([
      {
        filename: "other.png",
        content_type: "image/png",
        bytes: 6,
        content_id: pasted_cid,
      },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: pasted_body,
    });

    expect(carried.map((a) => a.name)).toEqual(["other.png"]);
  });

  it("keeps an attached file that has no content id", async () => {
    stub_source_attachments([
      { filename: "photo.png", content_type: "image/png", bytes: 3 },
    ]);

    const carried = await load_forward_attachments("mail-1", {
      body_html: pasted_body,
    });

    expect(carried.map((a) => a.name)).toEqual(["photo.png"]);
  });
});

describe("forwarding a sent message that has a file list", () => {
  const files = [
    { filename: "kept.pdf", content_type: "application/pdf", bytes: 8 },
    { filename: "other.pdf", content_type: "application/pdf", bytes: 16 },
  ];
  const record = (keys: string[]) =>
    record_sent_file_list("mail-1", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: keys.map((key, seq) => ({ seq, key })),
    });

  beforeEach(() => {
    vi.clearAllMocks();
    clear_sent_file_lists();
    clear_attachment_keys();
    stub_source_attachments(files);
  });

  it.each([
    ["a file with another key", ["key-0", "sent-key"]],
    ["a file that is not listed", ["key-0"]],
  ])("leaves out %s and reports it", async (_name, keys) => {
    const on_dropped = vi.fn();
    const on_missing = vi.fn();

    record(keys);

    const carried = await load_forward_attachments("mail-1", {
      on_dropped,
      on_missing,
    });

    expect(carried.map((file) => file.name)).toEqual(["kept.pdf"]);
    expect(on_dropped).toHaveBeenCalledWith(1, "changed");
    expect(on_missing).toHaveBeenCalledWith({
      names: ["other.pdf"],
      count: 1,
    });
  });

  it.each([
    ["keeps a file with the listed contents under another key", {}, true],
    ["leaves out other contents", { sha256: "00" }, false],
    [
      "leaves out the listed contents under another name",
      { filename: "x" },
      false,
    ],
    [
      "leaves out the listed contents with another type",
      { content_type: "text/html" },
      false,
    ],
  ])("%s", async (_name, change, kept) => {
    const on_dropped = vi.fn();
    const digest = await crypto.subtle.digest("SHA-256", new ArrayBuffer(16));

    record_sent_file_list("mail-1", {
      sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
      attachment_manifest: [
        { seq: 0, key: "key-0" },
        {
          seq: 1,
          key: "sent-key",
          sha256: Buffer.from(digest).toString("hex"),
          filename: "other.pdf",
          content_type: "application/pdf",
          ...change,
        },
      ],
    });

    const carried = await load_forward_attachments("mail-1", { on_dropped });

    expect(carried.map((file) => file.name)).toEqual(
      kept ? ["kept.pdf", "other.pdf"] : ["kept.pdf"],
    );
    expect(on_dropped).toHaveBeenCalledTimes(kept ? 0 : 1);
  });

  it("keeps every listed file without a report", async () => {
    const on_dropped = vi.fn();

    record(["key-0", "key-1"]);

    const carried = await load_forward_attachments("mail-1", { on_dropped });

    expect(carried.map((file) => file.name)).toEqual(["kept.pdf", "other.pdf"]);
    expect(on_dropped).not.toHaveBeenCalled();
    clear_sent_file_lists();
  });

  describe("before the message was opened in this session", () => {
    const stored = { encrypted_envelope: "enc", envelope_nonce: "nonce" };
    const opens_with = (keys: string[] | null) => {
      get_mail_item.mockResolvedValue({ data: { id: "mail-1", ...stored } });
      decrypt_mail_envelope.mockImplementation(async () => {
        if (keys) record(keys);
        else record_sent_file_list("mail-1", { subject: "hello" });

        return {};
      });
    };

    it("leaves out a file that is not on the list", async () => {
      const on_dropped = vi.fn();

      opens_with(["key-0", "sent-key"]);

      const carried = await load_forward_attachments("mail-1", { on_dropped });

      expect(carried.map((file) => file.name)).toEqual(["kept.pdf"]);
      expect(on_dropped.mock.calls).toEqual([[1, "changed"]]);
      expect(decrypt_mail_envelope).toHaveBeenCalledWith(
        "enc",
        "nonce",
        "mail-1",
      );
    });

    it.each([
      ["every file is listed", ["key-0", "key-1"]],
      ["the message has no list", null],
    ])("keeps every file when %s", async (_name, keys) => {
      const on_dropped = vi.fn();

      opens_with(keys);

      const carried = await load_forward_attachments("mail-1", { on_dropped });

      expect(carried).toHaveLength(2);
      expect(on_dropped).not.toHaveBeenCalled();
    });

    it("opens the message once", async () => {
      opens_with(null);

      await load_forward_attachments("mail-1");
      await load_forward_attachments("mail-1");

      expect(get_mail_item).toHaveBeenCalledTimes(1);
    });

    it.each([
      ["cannot be fetched", async () => ({ error: "offline" })],
      [
        "fails to load",
        async () => {
          throw new Error("offline");
        },
      ],
    ])("keeps every file when the message %s", async (_name, respond) => {
      get_mail_item.mockImplementation(respond);

      expect(await load_forward_attachments("mail-1")).toHaveLength(2);
    });

    it("keeps every file when the message cannot be decrypted", async () => {
      get_mail_item.mockResolvedValue({ data: { id: "mail-1", ...stored } });
      decrypt_mail_envelope.mockResolvedValue(null);

      expect(await load_forward_attachments("mail-1")).toHaveLength(2);
    });
  });
});
