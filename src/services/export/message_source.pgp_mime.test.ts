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
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const list_mail_items = vi.fn();
const get_mail_item = vi.fn();
const list_attachments = vi.fn();
const decrypt_mail_envelope = vi.fn();
const decrypt_attachment_meta = vi.fn();
const decrypt_attachment_data = vi.fn();

const key_store = vi.hoisted(() => ({
  vault: null as { identity_key: string; previous_keys?: string[] } | null,
  passphrase: null as string | null,
}));

const written = vi.hoisted(() => ({ files: [] as string[] }));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_passphrase_bytes: () => null,
  get_vault_from_memory: () => key_store.vault,
  get_passphrase_from_memory: () => key_store.passphrase,
  wait_for_keys_ready: async () => undefined,
}));

vi.mock("@/services/api/mail", () => ({
  list_mail_items: (...args: unknown[]) => list_mail_items(...args),
  get_mail_item: (...args: unknown[]) => get_mail_item(...args),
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

vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { email: "me@example.com" } }),
}));

vi.mock("./destination", () => ({
  sink_write_mbox: async (_sink: unknown, chunk: Uint8Array) => {
    written.files[0] =
      (written.files[0] ?? "") + new TextDecoder().decode(chunk);
  },
  sink_write_eml: async (
    _sink: unknown,
    _name: string,
    chunks: AsyncIterable<Uint8Array>,
  ) => {
    let text = "";

    for await (const chunk of chunks) text += new TextDecoder().decode(chunk);
    written.files.push(text);

    return text.length;
  },
  sink_finalize: async () => undefined,
}));

import { create_account_message_source } from "./message_source";
import {
  run_export,
  type ExportFormat,
  type ExportSummary,
  type RunExportArgs,
} from "./pipeline";

import { clear_attachment_keys } from "@/services/crypto/inbound_attachment_keys";
import { clear_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";
import { load_eml_source } from "@/services/forward_as_attachment";
import {
  file_part,
  multipart,
  pseudo_random_bytes,
  text_part,
} from "@/tests/fixtures/pgp_mime_fixture";
import {
  extract_mime_attachments,
  type MimeAttachmentPart,
} from "@/utils/mime_attachment_parts";

const PASSPHRASE = "throwaway-test-passphrase";
const FORMATS: ExportFormat[] = ["eml_dir", "mbox"];

const pdf_bytes = new TextEncoder().encode(
  "%PDF-1.4\n%export fixture\n%%EOF\n",
);
const png_bytes = pseudo_random_bytes(2048, 7);

const pdf_part = file_part({
  filename_header: 'filename="sample.pdf"',
  content_type: "application/pdf",
  data: pdf_bytes,
});

let public_key = "";
let private_key = "";

interface StoredFile {
  filename: string;
  content_type: string;
  data: Uint8Array;
}

function store_files(files: StoredFile[]) {
  list_attachments.mockImplementation(async (mail_id: string) => ({
    data: {
      attachments: files.map((_, seq_num) => ({
        encrypted_meta: "m",
        meta_nonce: "mn",
        encrypted_data: "d",
        data_nonce: "dn",
        mail_item_id: mail_id,
        seq_num,
      })),
    },
  }));
  decrypt_attachment_meta.mockImplementation(
    async (_meta: string, _nonce: string, _id: string, seq: number) => ({
      filename: files[seq].filename,
      content_type: files[seq].content_type,
      session_key: "",
    }),
  );
  decrypt_attachment_data.mockImplementation(
    async (
      _data: string,
      _nonce: string,
      _key: string,
      _id: string,
      seq: number,
    ) => files[seq].data.slice().buffer,
  );
}

function serve(bodies: string[], has_attachments: boolean) {
  list_mail_items.mockResolvedValue({
    data: {
      items: bodies.map((body, index) => ({
        id: `mail-${index}`,
        encrypted_envelope: body,
        envelope_nonce: "nonce",
        created_at: "2026-11-01T00:00:00.000Z",
        folder_token: "inbox",
        item_type: "received",
        has_attachments,
      })),
      has_more: false,
      total: bodies.length,
    },
  });
}

async function encrypt_mime(mime: string): Promise<string> {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text: mime }),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
    format: "armored",
  })) as string;
}

async function export_as(format: ExportFormat): Promise<ExportSummary> {
  return run_export({
    scope: { preset: "all" },
    format,
    sink: {} as RunExportArgs["sink"],
    source: create_account_message_source(),
    signal: new AbortController().signal,
  });
}

function exported_parts(raw: string): MimeAttachmentPart[] {
  return extract_mime_attachments(raw.replace(/^From .*\r?\n/, ""));
}

describe.each(FORMATS)("PGP/MIME attachments in a %s export", (format) => {
  beforeAll(async () => {
    const key = await openpgp.generateKey({
      userIDs: [{ email: "me@example.com" }],
      passphrase: PASSPHRASE,
      format: "armored",
    });

    public_key = key.publicKey;
    private_key = key.privateKey;
  });

  beforeEach(() => {
    vi.clearAllMocks();
    clear_attachment_keys();
    clear_decrypted_mime_attachments();
    written.files = [];
    key_store.vault = { identity_key: private_key };
    key_store.passphrase = PASSPHRASE;
    store_files([]);
    decrypt_mail_envelope.mockImplementation(async (body: string) => ({
      subject: "Files",
      body_text: body,
      from: { name: "Sender", email: "sender@test.invalid" },
      to: [{ name: "Me", email: "me@example.com" }],
      cc: [],
      bcc: [],
      sent_at: "2026-11-01T00:00:00.000Z",
    }));
  });

  it.each([false, true])(
    "keeps the PDF when the server says has_attachments is %s",
    async (has_attachments) => {
      const armored = await encrypt_mime(
        multipart("mixed", "outer", [
          text_part("plain", "See the attached file."),
          pdf_part,
        ]),
      );

      serve([armored], has_attachments);
      store_files([
        {
          filename: "version.txt",
          content_type: "application/pgp-encrypted",
          data: new TextEncoder().encode("Version: 1\r\n"),
        },
        {
          filename: "encrypted.asc",
          content_type: "application/octet-stream",
          data: new TextEncoder().encode(armored),
        },
      ]);

      const summary = await export_as(format);
      const parts = exported_parts(written.files[0]);

      expect(summary.errors).toEqual([]);
      expect(written.files[0]).toContain("See the attached file.");
      expect(parts.map((part) => part.filename)).toEqual(["sample.pdf"]);
      expect(parts[0].content_type).toBe("application/pdf");
      expect(parts[0].data).toEqual(pdf_bytes);
    },
  );

  it("keeps an inline image linked to the message body", async () => {
    serve(
      [
        await encrypt_mime(
          multipart("mixed", "outer", [
            multipart("related", "rel", [
              text_part("html", '<p>Chart</p><img src="cid:chart@fixture">'),
              file_part({
                filename_header: 'filename="chart.png"',
                content_type: "image/png",
                data: png_bytes,
                disposition: "inline",
                content_id: "chart@fixture",
              }),
            ]),
            pdf_part,
          ]),
        ),
      ],
      false,
    );

    await export_as(format);

    const raw = written.files[0];
    const parts = exported_parts(raw);

    expect(raw).toContain("multipart/related");
    expect(raw).toContain("cid:chart@fixture");
    expect(parts.map((part) => part.filename)).toEqual([
      "chart.png",
      "sample.pdf",
    ]);
    expect(parts[0]).toMatchObject({
      is_inline: true,
      content_id: "chart@fixture",
    });
    expect(parts[0].data).toEqual(png_bytes);
    expect(parts[1].data).toEqual(pdf_bytes);
  });

  it("writes a file once when it is stored and also encrypted", async () => {
    serve(
      [
        await encrypt_mime(
          multipart("mixed", "outer", [text_part("plain", "Twice"), pdf_part]),
        ),
      ],
      true,
    );
    store_files([
      {
        filename: "sample.pdf",
        content_type: "application/pdf",
        data: pdf_bytes,
      },
      {
        filename: "outside.txt",
        content_type: "text/plain",
        data: new Uint8Array([1, 2, 3]),
      },
    ]);

    await export_as(format);

    expect(
      exported_parts(written.files[0]).map((part) => part.filename),
    ).toEqual(["sample.pdf", "outside.txt"]);
  });

  it("keeps every file when the export outgrows the attachment cache", async () => {
    const bodies = await Promise.all(
      Array.from({ length: 55 }, (_, index) =>
        encrypt_mime(
          multipart("mixed", "outer", [
            text_part("plain", `Message ${index}`),
            file_part({
              filename_header: `filename="file-${index}.pdf"`,
              content_type: "application/pdf",
              data: pdf_bytes,
            }),
          ]),
        ),
      ),
    );

    serve(bodies, false);

    const names: string[] = [];

    for await (const message of create_account_message_source().messages(
      { preset: "all" },
      new AbortController().signal,
    )) {
      names.push(...message.attachments.map((a) => a.filename));
    }

    expect(names).toEqual(bodies.map((_, index) => `file-${index}.pdf`));
  });

  it("keeps the PDF when the cache is emptied while the server responds", async () => {
    const body = await encrypt_mime(
      multipart("mixed", "outer", [text_part("plain", "Slow"), pdf_part]),
    );

    serve([body], true);
    list_attachments.mockImplementation(async () => {
      clear_decrypted_mime_attachments();

      return { data: { attachments: [] } };
    });

    await export_as(format);

    expect(
      exported_parts(written.files[0]).map((part) => part.filename),
    ).toEqual(["sample.pdf"]);

    get_mail_item.mockResolvedValue({
      data: (await list_mail_items()).data.items[0],
    });

    const forwarded = await load_eml_source("mail-0");

    expect(forwarded?.attachments.map((a) => a.filename)).toEqual([
      "sample.pdf",
    ]);
  });

  it("exports stored files of ordinary mail as before", async () => {
    serve(["Hello"], true);
    store_files([
      {
        filename: "encrypted.asc",
        content_type: "application/octet-stream",
        data: new Uint8Array([4, 5, 6]),
      },
      {
        filename: "sample.pdf",
        content_type: "application/pdf",
        data: pdf_bytes,
      },
    ]);

    await export_as(format);

    const parts = exported_parts(written.files[0]);

    expect(parts.map((part) => part.filename)).toEqual([
      "encrypted.asc",
      "sample.pdf",
    ]);
    expect(parts[1].data).toEqual(pdf_bytes);
  });

  it("exports mail without files as plain text", async () => {
    serve(["Hello"], false);

    await export_as(format);

    expect(written.files[0]).toContain("Hello");
    expect(written.files[0]).not.toContain("multipart/");
    expect(exported_parts(written.files[0])).toEqual([]);
    expect(list_attachments).not.toHaveBeenCalled();
  });
});
