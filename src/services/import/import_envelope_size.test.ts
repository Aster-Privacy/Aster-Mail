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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import { describe, expect, it, vi } from "vitest";

const sealed_envelopes: Record<string, unknown>[] = [];

vi.mock("@/services/crypto/stored_envelope_write", () => ({
  encrypt_envelope_for_storage: vi.fn(
    async (envelope: Record<string, unknown>) => {
      sealed_envelopes.push(envelope);
      const key = await crypto.subtle.generateKey(
        { name: "AES-GCM", length: 256 },
        false,
        ["encrypt"],
      );
      const nonce = crypto.getRandomValues(new Uint8Array(12));
      const sealed = await crypto.subtle.encrypt(
        { name: "AES-GCM", iv: nonce },
        key,
        new TextEncoder().encode(JSON.stringify(envelope)),
      );
      const combined = new Uint8Array(nonce.length + sealed.byteLength);

      combined.set(nonce);
      combined.set(new Uint8Array(sealed), nonce.length);

      return {
        encrypted: Buffer.from(combined).toString("base64"),
        nonce: Buffer.from(nonce).toString("base64"),
      };
    },
  ),
}));

vi.mock("@/services/crypto/identity_key_required", () => ({
  with_identity_key: vi.fn((vault: unknown) => ({
    ...(vault as object),
    identity_key: "identity",
  })),
}));

vi.mock("./dedupe_hash", () => ({
  compute_import_dedupe_hash: vi.fn(async () => "hash"),
}));

const { encrypt_imported_email } = await import("./encrypt");
const { parse_eml } = await import("./eml_parser");
const attachments_module = await import("./attachments");

const MB = 1024 * 1024;
const LEGACY_SERVER_ENVELOPE_CAP = 10 * MB;

function html_message(decoded_html_bytes: number): string {
  const paragraph = "<p>Quarterly figures and notes for the team.</p>\n";
  const html = `<html><body>${paragraph.repeat(
    Math.ceil(decoded_html_bytes / paragraph.length),
  )}</body></html>`;
  const encoded = (
    Buffer.from(html, "utf8")
      .toString("base64")
      .match(/.{1,76}/g) ?? []
  ).join("\r\n");

  return [
    "From: Sender <sender@example.com>",
    "To: reader@example.com",
    "Subject: Large newsletter",
    "Date: Tue, 03 Nov 2026 10:00:00 +0000",
    "Message-ID: <large@example.com>",
    "MIME-Version: 1.0",
    'Content-Type: text/html; charset="utf-8"',
    "Content-Transfer-Encoding: base64",
    "",
    encoded,
    "",
  ].join("\r\n");
}

async function seal(raw: string) {
  sealed_envelopes.length = 0;

  return encrypt_imported_email(
    parse_eml(raw),
    {} as EncryptedVault,
    "eml",
    "msgid",
  );
}

function stored_email(envelope_bytes: number, attachment_bytes = 0) {
  return {
    message_id_hash: "m",
    encrypted_envelope: "A".repeat(envelope_bytes),
    envelope_nonce: "n",
    content_hash: "c",
    received_at: "2026-11-03T12:00:00.000Z",
    ...(attachment_bytes > 0
      ? {
          attachments: [
            {
              encrypted_data: "A".repeat(attachment_bytes),
              data_nonce: "n",
              encrypted_meta: "m",
              meta_nonce: "n",
              seq_num: 0,
            },
          ],
        }
      : {}),
  };
}

describe("imported envelope size", () => {
  it("seals a 5 MB message under the previous 10 MB server envelope cap", async () => {
    const raw = html_message(Math.round(3.9 * MB));

    expect(raw.length).toBeGreaterThan(5 * MB);

    const sealed = await seal(raw);

    expect(sealed.encrypted_envelope.length).toBeLessThan(
      LEGACY_SERVER_ENVELOPE_CAP,
    );
    expect(sealed.encrypted_envelope.length).toBeLessThan(raw.length * 1.1);
  });

  it("stores each body once under the names every reader uses first", async () => {
    await seal(html_message(4096));

    const envelope = sealed_envelopes[0];

    expect(typeof envelope.body_html).toBe("string");
    expect(envelope).not.toHaveProperty("html_body");
    expect(envelope).not.toHaveProperty("text_body");
  });

  it("fits a 20 MB message into one store request", async () => {
    const sealed = await seal(html_message(15 * MB));

    expect(sealed.encrypted_envelope.length).toBeGreaterThan(19 * MB);
    expect(attachments_module.import_request_fit(sealed)).toBe("fits");
  });

  it("refuses an envelope larger than the server accepts", () => {
    expect(
      attachments_module.import_request_fit(
        stored_email(attachments_module.MAX_IMPORT_ENVELOPE_BYTES + 1),
      ),
    ).toBe("too_large");
  });

  it("refuses a message whose attachments push the request past the upload limit", () => {
    expect(
      attachments_module.import_request_fit(
        stored_email(MB, attachments_module.MAX_IMPORT_REQUEST_BYTES),
      ),
    ).toBe("too_large");
  });
});
