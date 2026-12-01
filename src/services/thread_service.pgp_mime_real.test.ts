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
import { beforeEach, describe, expect, it, vi } from "vitest";
import * as openpgp from "openpgp";

const vault_state = vi.hoisted(() => ({
  vault: null as unknown,
  passphrase: null as string | null,
}));

const api_mocks = vi.hoisted(() => ({
  get_thread_messages: vi.fn(),
  list_mail_items: vi.fn(),
}));

const envelope_mocks = vi.hoisted(() => ({
  decrypt_mail_envelope: vi.fn(),
}));

vi.mock("./api/mail", () => ({
  get_mail_item: vi.fn(),
  create_thread: vi.fn(),
  link_mail_to_thread: vi.fn(),
  ...api_mocks,
}));

vi.mock("./crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_passphrase_bytes: () => null,
  get_passphrase_from_memory: () => vault_state.passphrase,
  get_vault_from_memory: () => vault_state.vault,
  wait_for_keys_ready: async () => false,
}));

vi.mock("./crypto/ratchet_manager", () => ({
  parse_ratchet_envelope: vi.fn(() => null),
  decrypt_ratchet_message: vi.fn(),
}));

vi.mock("./crypto/mail_metadata", () => ({
  decrypt_mail_metadata: vi.fn(async () => null),
}));

vi.mock("@/services/locked_folders", () => ({
  filter_locked_mail_items: <T>(items: T[]) => items,
}));

vi.mock("@/components/email/shared/decrypt_envelope", () => envelope_mocks);

const { fetch_and_decrypt_thread_messages } = await import("./thread_service");
const { clear_thread_decrypt_cache } = await import("./thread_decrypt_cache");
const {
  clear_decrypted_mime_attachments,
  get_shown_decrypted_mime_attachments,
} = await import("./decrypted_mime_attachments");
const { bytes_to_base64_lines } =
  await import("@/tests/fixtures/pgp_mime_fixture");

const passphrase = "throwaway-test-passphrase";

async function make_test_key(email: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "Throwaway Test Key", email }],
    passphrase,
    format: "armored",
  });
}

const pdf_bytes = new TextEncoder().encode("%PDF-1.4\n%relay fixture\n%%EOF\n");
const png_bytes = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13,
]);

function relay_body(): string {
  return [
    "Content-Type: multipart/mixed; boundary=Ab3-dE_f",
    "",
    "--Ab3-dE_f",
    "Content-Type: multipart/related; boundary=Rr9_xY-z",
    "",
    "--Rr9_xY-z",
    "Content-Type: multipart/alternative; boundary=Qw1-eR_t",
    "",
    "--Qw1-eR_t",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    "Here are the files.   ",
    "--Qw1-eR_t",
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    '<p>Here are the files.</p><img src=3D"cid:logo@relay">',
    "--Qw1-eR_t--",
    "",
    "--Rr9_xY-z",
    "Content-Type: image/png; name=logo.png",
    "Content-Transfer-Encoding: base64",
    "Content-ID: <logo@relay>",
    "Content-Disposition: inline; name=logo.png; filename=logo.png",
    "",
    bytes_to_base64_lines(png_bytes),
    "--Rr9_xY-z--",
    "",
    "--Ab3-dE_f",
    "Content-Type: application/pdf; name=invoice.pdf",
    "Content-Transfer-Encoding: base64",
    "Content-Disposition: attachment; name=invoice.pdf; filename=invoice.pdf",
    "",
    bytes_to_base64_lines(pdf_bytes),
    "--Ab3-dE_f--",
    "",
  ].join("\r\n");
}

async function encrypt_like_gnupg(
  recipient_public: string,
  signer_private: string,
  plaintext: string,
): Promise<string> {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({
      binary: new TextEncoder().encode(plaintext),
      format: "binary",
    }),
    encryptionKeys: await openpgp.readKey({ armoredKey: recipient_public }),
    signingKeys: await openpgp.decryptKey({
      privateKey: await openpgp.readPrivateKey({ armoredKey: signer_private }),
      passphrase,
    }),
    config: { preferredCompressionAlgorithm: openpgp.enums.compression.zlib },
    format: "armored",
  })) as string;
}

describe("encrypted multipart mail opened through a thread", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    clear_thread_decrypt_cache();
    clear_decrypted_mime_attachments();
  });

  it("shows the inner attachments of the message the thread returns", async () => {
    const recipient = await make_test_key("recipient@test.invalid");
    const relay = await make_test_key("relay@test.invalid");

    vault_state.vault = {
      identity_key: recipient.privateKey,
      previous_keys: [],
    };
    vault_state.passphrase = passphrase;

    const armored = await encrypt_like_gnupg(
      recipient.publicKey,
      relay.privateKey,
      relay_body(),
    );

    envelope_mocks.decrypt_mail_envelope.mockResolvedValue({
      subject: "Files",
      body_text: armored,
      from: { name: "Sender", email: "sender@test.invalid" },
      to: [{ name: "Me", email: "me@example.com" }],
      cc: [],
      bcc: [],
      sent_at: "2026-11-23T10:00:00.000Z",
    });
    api_mocks.get_thread_messages.mockResolvedValue({
      data: {
        thread_token: "thread-1",
        messages: [
          {
            id: "relay-thread-1",
            item_type: "received",
            encrypted_envelope: "env",
            envelope_nonce: "nonce",
            created_at: "2026-11-23T10:00:00.000Z",
            is_external: true,
            is_trashed: false,
          },
        ],
      },
    });

    const result = await fetch_and_decrypt_thread_messages(
      "thread-1",
      "me@example.com",
    );
    const message = result.messages[0];

    expect(message.body).toContain("Here are the files.");
    expect(message.decrypted_content_tag).toBeTruthy();

    const shown = get_shown_decrypted_mime_attachments(
      "relay-thread-1",
      message.decrypted_content_tag,
    );
    const names = shown.map((part) => part.filename).sort();

    expect(names).toEqual(["invoice.pdf", "logo.png"]);
  });
});
