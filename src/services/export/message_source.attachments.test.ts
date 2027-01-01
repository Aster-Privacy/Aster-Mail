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

const list_mail_items = vi.fn();
const list_attachments = vi.fn();
const decrypt_mail_envelope = vi.fn();
const decrypt_attachment_meta = vi.fn();
const decrypt_attachment_data = vi.fn();

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: vi.fn(),
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
}));

vi.mock("@/services/api/attachments", () => ({
  list_attachments: (...args: unknown[]) => list_attachments(...args),
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: (...args: unknown[]) => decrypt_mail_envelope(...args),
}));

vi.mock("@/services/crypto/attachment_crypto", () => ({
  decrypt_attachment_meta: (...args: unknown[]) =>
    decrypt_attachment_meta(...args),
  decrypt_attachment_data: (...args: unknown[]) =>
    decrypt_attachment_data(...args),
}));

import { open_zip_blob } from "./destination";
import { create_account_message_source } from "./message_source";
import { run_export } from "./pipeline";

import {
  clear_attachment_keys,
  is_opened_without_attachment_list,
  register_envelope_attachment_keys,
} from "@/services/crypto/inbound_attachment_keys";
import {
  clear_sent_file_lists,
  record_sent_file_list,
} from "@/services/crypto/sent_file_list";
import { serialize_envelope_to_bytes } from "@/utils/export";

import type { ExportError, ExportScope, PipelineMessage } from "./pipeline";

const scope: ExportScope = { preset: "all" };

function mail_item(id: string) {
  return {
    id,
    encrypted_envelope: "enc",
    envelope_nonce: "nonce",
    created_at: "2026-01-01T00:00:00.000Z",
    folder_token: "inbox",
    item_type: "received",
    has_attachments: true,
  };
}

function attachment(seq: number) {
  return {
    encrypted_meta: "m",
    meta_nonce: "mn",
    encrypted_data: "d",
    data_nonce: "dn",
    mail_item_id: "mail_1",
    seq_num: seq,
  };
}

async function collect(
  report_error: (e: ExportError) => void,
): Promise<PipelineMessage[]> {
  const source = create_account_message_source();
  const controller = new AbortController();
  const out: PipelineMessage[] = [];

  for await (const msg of source.messages(
    scope,
    controller.signal,
    report_error,
  )) {
    out.push(msg);
  }

  return out;
}

beforeEach(() => {
  vi.clearAllMocks();
  clear_attachment_keys();
  clear_sent_file_lists();
  list_mail_items.mockResolvedValue({
    data: {
      items: [mail_item("mail_1")],
      has_more: false,
      next_cursor: null,
      total: 1,
    },
  });
  decrypt_mail_envelope.mockResolvedValue({
    subject: "hello",
    sent_at: "2026-01-01T00:00:00.000Z",
  });
});

describe("export message source attachment reporting", () => {
  it("exports only the attachments the envelope lists", async () => {
    register_envelope_attachment_keys("mail_1", {
      attachment_keys: [
        {
          seq: 1,
          key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
        },
      ],
    });
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0), attachment(1), attachment(2)] },
    });
    decrypt_attachment_meta.mockImplementation(async () => ({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: "",
      is_inline: false,
    }));
    decrypt_attachment_data.mockResolvedValue(new Uint8Array([1, 2, 3]).buffer);

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages[0].attachments).toHaveLength(1);
    expect(decrypt_attachment_meta).toHaveBeenCalledTimes(1);
    expect(decrypt_attachment_meta.mock.calls[0][3]).toBe(1);
    expect(errors).toEqual([]);
  });

  it.each([
    ["lists keys", true],
    ["lists no keys", false],
  ])(
    "leaves out an attachment of another message when the envelope %s",
    async (_label, lists_keys) => {
      if (lists_keys) {
        register_envelope_attachment_keys("mail_1", {
          attachment_keys: [
            {
              seq: 1,
              key: btoa(String.fromCharCode(...new Uint8Array(32).fill(1))),
            },
          ],
        });
      }
      list_attachments.mockResolvedValue({
        data: {
          attachments: [
            { ...attachment(1), mail_item_id: "mail_other" },
            attachment(1),
          ],
        },
      });
      decrypt_attachment_meta.mockResolvedValue({
        filename: "ok.txt",
        content_type: "text/plain",
        session_key: "",
        is_inline: false,
      });
      decrypt_attachment_data.mockResolvedValue(
        new Uint8Array([1, 2, 3]).buffer,
      );

      const errors: ExportError[] = [];
      const messages = await collect((e) => errors.push(e));

      expect(messages[0].attachments).toHaveLength(1);
      expect(decrypt_attachment_meta).toHaveBeenCalledTimes(1);
      expect(decrypt_attachment_meta.mock.calls[0][2]).toBe("mail_1");
      expect(errors).toEqual([]);
    },
  );

  it("opens a row whose message ID is in capitals as the message's own", async () => {
    list_attachments.mockResolvedValue({
      data: { attachments: [{ ...attachment(1), mail_item_id: "MAIL_1" }] },
    });
    decrypt_attachment_meta.mockResolvedValue({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: "",
      is_inline: false,
    });
    decrypt_attachment_data.mockResolvedValue(new Uint8Array([1]).buffer);

    const messages = await collect(() => undefined);

    expect(messages[0].attachments).toHaveLength(1);
    expect(decrypt_attachment_meta.mock.calls[0][2]).toBe("mail_1");
  });

  it("opens the message before its attachments", async () => {
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0)] },
    });
    decrypt_attachment_meta.mockResolvedValue({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: "",
      is_inline: false,
    });

    const opened_first: boolean[] = [];

    decrypt_attachment_data.mockImplementation(async () => {
      opened_first.push(is_opened_without_attachment_list("mail_1"));

      return new Uint8Array([1, 2, 3]).buffer;
    });

    expect(is_opened_without_attachment_list("mail_1")).toBe(false);

    const messages = await collect(() => {});

    expect(messages[0].attachments).toHaveLength(1);
    expect(opened_first).toEqual([true]);
  });

  it("reports an undecryptable attachment instead of swallowing it", async () => {
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0)] },
    });
    decrypt_attachment_meta.mockRejectedValue(new Error("bad key"));

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages).toHaveLength(1);
    expect(messages[0].attachments).toHaveLength(0);
    expect(errors).toHaveLength(1);
    expect(errors[0].kind).toBe("attachment");
    expect(errors[0].code).toBe("attachment_undecryptable");
    expect(errors[0].message_id_prefix).toMatch(/^[0-9a-f]{8}$/);
  });

  it("reports one error per undecryptable attachment and keeps the good ones", async () => {
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0), attachment(1), attachment(2)] },
    });
    decrypt_attachment_meta.mockImplementation(async () => ({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: new Uint8Array(32),
      is_inline: false,
    }));
    decrypt_attachment_data
      .mockRejectedValueOnce(new Error("bad data"))
      .mockResolvedValueOnce(new Uint8Array([1, 2, 3]).buffer)
      .mockRejectedValueOnce(new Error("bad data"));

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages[0].attachments).toHaveLength(1);
    expect(messages[0].attachments[0].filename).toBe("ok.txt");
    expect(errors).toHaveLength(2);
    expect(errors.every((e) => e.code === "attachment_undecryptable")).toBe(
      true,
    );
  });

  it.each([
    ["marks a file that is not on the sent list", ["key-0", "other"], 1],
    ["marks no file on the sent list", ["key-0", "key-1"], 0],
    ["marks no file when there is no list", null, 0],
  ])("includes every readable file and %s", async (_name, keys, marked) => {
    decrypt_mail_envelope.mockImplementation(async () => {
      const envelope = {
        subject: "hello",
        sent_at: "2026-01-01T00:00:00.000Z",
        sent_encryption: { outside: 0, outside_pgp: 0, internal_readable: 0 },
        ...(keys
          ? { attachment_manifest: keys.map((key, seq) => ({ seq, key })) }
          : {}),
      };

      record_sent_file_list("mail_1", envelope);

      return envelope;
    });
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0), attachment(1)] },
    });
    decrypt_attachment_meta.mockImplementation(
      async (_meta: string, _nonce: string, _id: string, seq: number) => ({
        filename: `file_${seq}.txt`,
        content_type: "text/plain",
        session_key: `key-${seq}`,
      }),
    );
    decrypt_attachment_data.mockImplementation(
      async () => new Uint8Array([1]).buffer,
    );

    const errors: ExportError[] = [];
    const [message] = await collect((e) => errors.push(e));
    const text = new TextDecoder().decode(
      await serialize_envelope_to_bytes(message.envelope, message.attachments),
    );

    expect(message.attachments.map((file) => file.filename)).toEqual([
      "file_0.txt",
      "file_1.txt",
    ]);
    expect(text).toContain("file_0.txt");
    expect(text.split("X-Aster-Sent-File-List: no-match").length - 1).toBe(
      marked,
    );
    expect(errors).toEqual([]);

    for (const format of ["eml_dir", "mbox"] as const) {
      const summary = await run_export({
        scope,
        format,
        sink: open_zip_blob("export.zip"),
        source: create_account_message_source(),
        signal: new AbortController().signal,
      });

      expect(summary.changed_attachments).toBe(marked);
      expect(summary.errors).toEqual([]);
    }
  });

  it.each([
    ["marks no file of a retried send", new Uint8Array([1]), 0],
    ["marks a file whose contents differ", new Uint8Array([2]), 1],
  ])("includes every readable file and %s", async (_name, sent, marked) => {
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", sent));
    const sha256 = Array.from(digest, (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");

    decrypt_mail_envelope.mockImplementation(async () => {
      const envelope = {
        subject: "hello",
        sent_at: "2026-01-01T00:00:00.000Z",
        sent_encryption: { outside: 1, outside_pgp: 1, internal_readable: 0 },
        attachment_manifest: [
          {
            seq: 0,
            key: "first-attempt-key",
            sha256,
            filename: "ok.txt",
            content_type: "text/plain",
          },
        ],
      };

      record_sent_file_list("mail_1", envelope);

      return envelope;
    });
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0)] },
    });
    decrypt_attachment_meta.mockImplementation(async () => ({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: "retry-key",
    }));
    decrypt_attachment_data.mockImplementation(
      async () => new Uint8Array([1]).buffer,
    );

    const summary = await run_export({
      scope,
      format: "eml_dir",
      sink: open_zip_blob("export.zip"),
      source: create_account_message_source(),
      signal: new AbortController().signal,
    });
    const [message] = await collect(() => {});

    expect(message.attachments).toHaveLength(1);
    expect(summary.changed_attachments).toBe(marked);
    expect(summary.errors).toEqual([]);
  });

  it("reports a failure to list attachments and still yields the message", async () => {
    list_attachments.mockRejectedValue(new Error("network"));

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages).toHaveLength(1);
    expect(messages[0].attachments).toHaveLength(0);
    expect(errors).toEqual([
      {
        message_id_prefix: expect.stringMatching(/^[0-9a-f]{8}$/),
        kind: "attachment",
        code: "attachment_list_failed",
      },
    ]);
  });

  it.each([
    ["a rate limit", { error: "slow down", code: "RATE_LIMITED", status: 429 }],
    ["a server error", { error: "failed", code: "SERVER_ERROR", status: 500 }],
    ["a network error", { error: "offline", code: "NETWORK_ERROR" }],
    ["a response without data", {}],
  ])(
    "counts a skipped attachment when listing returns %s",
    async (_label, response) => {
      list_attachments.mockResolvedValue(response);

      const summary = await run_export({
        scope,
        format: "eml_dir",
        sink: open_zip_blob("export.zip"),
        source: create_account_message_source(),
        signal: new AbortController().signal,
      });

      expect(summary.processed).toBe(1);
      expect(summary.errors).toEqual([
        {
          message_id_prefix: expect.stringMatching(/^[0-9a-f]{8}$/),
          kind: "attachment",
          code: "attachment_list_failed",
        },
      ]);
    },
  );

  it("reports nothing when the message has an empty attachment list", async () => {
    list_attachments.mockResolvedValue({ data: { attachments: [], total: 0 } });

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages[0].attachments).toEqual([]);
    expect(errors).toEqual([]);
  });

  it("does not list attachments for a message without any", async () => {
    list_mail_items.mockResolvedValue({
      data: {
        items: [{ ...mail_item("mail_1"), has_attachments: false }],
        has_more: false,
        next_cursor: null,
        total: 1,
      },
    });
    list_attachments.mockResolvedValue({ error: "failed", status: 500 });

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(messages[0].attachments).toEqual([]);
    expect(list_attachments).not.toHaveBeenCalled();
    expect(errors).toEqual([]);
  });

  it("reports nothing when every attachment decrypts", async () => {
    list_attachments.mockResolvedValue({
      data: { attachments: [attachment(0)] },
    });
    decrypt_attachment_meta.mockResolvedValue({
      filename: "ok.txt",
      content_type: "text/plain",
      session_key: new Uint8Array(32),
      is_inline: false,
    });
    decrypt_attachment_data.mockResolvedValue(new Uint8Array([1, 2, 3]).buffer);

    const errors: ExportError[] = [];
    const messages = await collect((e) => errors.push(e));

    expect(errors).toHaveLength(0);
    expect(messages[0].attachments).toHaveLength(1);
  });
});
