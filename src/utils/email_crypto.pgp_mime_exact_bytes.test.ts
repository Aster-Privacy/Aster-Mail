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
import * as openpgp from "openpgp";

const vault_state: { vault: unknown; passphrase: string | null } = {
  vault: null,
  passphrase: null,
};

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_cleared: () => () => {},
  on_vault_stored: () => () => {},
  get_vault_from_memory: () => vault_state.vault,
  get_passphrase_from_memory: () => vault_state.passphrase,
  get_passphrase_bytes: () => null,
  wait_for_keys_ready: async () => false,
}));

import { resolve_inbound_pgp_body } from "./email_crypto";

import {
  clear_decrypted_mime_attachments,
  get_decrypted_mime_attachments,
} from "@/services/decrypted_mime_attachments";
import {
  file_part,
  multipart,
  pseudo_random_bytes,
  sha256_hex,
  text_part,
} from "@/tests/fixtures/pgp_mime_fixture";

const passphrase = "throwaway-test-passphrase";
const encoder = new TextEncoder();

async function make_test_key(email: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name: "Throwaway Test Key", email }],
    passphrase,
    format: "armored",
  });
}

async function resolve(plaintext: Uint8Array | string, id: string) {
  const key = await make_test_key("recipient@test.invalid");

  vault_state.vault = { identity_key: key.privateKey, previous_keys: [] };

  const message =
    typeof plaintext === "string"
      ? await openpgp.createMessage({ text: plaintext })
      : await openpgp.createMessage({ binary: plaintext });
  const armored = (await openpgp.encrypt({
    message,
    encryptionKeys: await openpgp.readKey({ armoredKey: key.publicKey }),
    format: "armored",
  })) as string;

  return resolve_inbound_pgp_body(armored, undefined, id);
}

function raw_part(headers: string[], body: Uint8Array | string): Uint8Array {
  const head = encoder.encode(`${headers.join("\r\n")}\r\n\r\n`);
  const tail = typeof body === "string" ? encoder.encode(body) : body;
  const out = new Uint8Array(head.length + tail.length);

  out.set(head);
  out.set(tail, head.length);

  return out;
}

function mixed(boundary: string, parts: Uint8Array[]): Uint8Array {
  const chunks = [
    encoder.encode(
      `Content-Type: multipart/mixed; boundary="${boundary}"\r\n\r\n`,
    ),
  ];

  for (const part of parts) {
    chunks.push(
      encoder.encode(`--${boundary}\r\n`),
      part,
      encoder.encode("\r\n"),
    );
  }

  chunks.push(encoder.encode(`--${boundary}--\r\n`));

  const out = new Uint8Array(chunks.reduce((n, c) => n + c.length, 0));
  let offset = 0;

  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }

  return out;
}

const forwarded = [
  "From: friend@test.invalid",
  "Subject: Original note",
  "MIME-Version: 1.0",
  "Content-Type: text/plain; charset=utf-8",
  "",
  "Inner body line one.",
  "Inner body line two.",
  "",
].join("\r\n");

const accented = "caf\u00e9\r\nd\u00e9j\u00e0 vu\r\n";
const latin1_bytes = new Uint8Array([99, 97, 102, 0xe9, 13, 10, 0xff, 0x80]);

describe("decrypted attachment bytes", () => {
  beforeEach(() => {
    vault_state.vault = null;
    vault_state.passphrase = passphrase;
    clear_decrypted_mime_attachments();
  });

  it.each([
    ["binary", (m: Uint8Array) => m],
    ["text", (m: Uint8Array) => new TextDecoder().decode(m)],
  ])(
    "keeps the line endings of an attached message in a %s packet",
    async (label, as_plaintext) => {
      const mime = mixed("outer", [
        encoder.encode(text_part("plain", "See the attached message.")),
        raw_part(
          [
            "Content-Type: message/rfc822",
            'Content-Disposition: attachment; filename="original.eml"',
          ],
          forwarded,
        ),
      ]);
      const resolved = await resolve(as_plaintext(mime), `eml-${label}`);
      const [part] = get_decrypted_mime_attachments(`eml-${label}`);

      expect(resolved.body).toContain("See the attached message.");
      expect(new TextDecoder().decode(part!.data)).toBe(forwarded);
    },
  );

  it("keeps unencoded accented text and non UTF-8 bytes", async () => {
    const mime = mixed("outer", [
      encoder.encode(text_part("plain", "Two files.")),
      raw_part(
        [
          "Content-Type: text/plain; charset=utf-8",
          'Content-Disposition: attachment; filename="accents.txt"',
          "Content-Transfer-Encoding: 8bit",
        ],
        accented,
      ),
      raw_part(
        [
          'Content-Type: text/csv; charset=iso-8859-1; name="l\u00e9gende.csv"',
          "Content-Disposition: attachment",
          "Content-Transfer-Encoding: 8bit",
        ],
        latin1_bytes,
      ),
    ]);

    await resolve(mime, "eight-bit");

    const parts = get_decrypted_mime_attachments("eight-bit");

    expect(parts.map((p) => p.filename)).toEqual([
      "accents.txt",
      "l\u00e9gende.csv",
    ]);
    expect(await sha256_hex(parts[0]!.data)).toBe(
      await sha256_hex(encoder.encode(accented)),
    );
    expect(await sha256_hex(parts[1]!.data)).toBe(
      await sha256_hex(latin1_bytes),
    );
  });

  it("keeps the bytes inside a signed wrapper", async () => {
    const inner = multipart("mixed", "sig-inner", [
      text_part("plain", "Signed body."),
      'Content-Type: text/plain; charset=utf-8\r\nContent-Disposition: attachment; filename="accents.txt"\r\nContent-Transfer-Encoding: 8bit\r\n\r\n' +
        accented,
    ]);
    const mime = multipart(
      "signed",
      "sig-outer",
      [
        inner,
        'Content-Type: application/pgp-signature; name="signature.asc"\r\n\r\n-----BEGIN PGP SIGNATURE-----\r\nAAAA\r\n-----END PGP SIGNATURE-----',
      ],
      '; protocol="application/pgp-signature"; micalg=pgp-sha256',
    );
    const resolved = await resolve(encoder.encode(mime), "signed-bytes");
    const [part] = get_decrypted_mime_attachments("signed-bytes");

    expect(resolved.body).toContain("Signed body.");
    expect(await sha256_hex(part!.data)).toBe(
      await sha256_hex(encoder.encode(accented)),
    );
  });

  it("shows no body text when the whole message is one file", async () => {
    const data = pseudo_random_bytes(2048, 9);
    const mime = file_part({
      filename_header: 'filename="only.pdf"',
      content_type: "application/pdf",
      data,
    });
    const resolved = await resolve(mime, "single");
    const [part] = get_decrypted_mime_attachments("single");

    expect(resolved.body).toBe("");
    expect(part?.filename).toBe("only.pdf");
    expect(await sha256_hex(part!.data)).toBe(await sha256_hex(data));
  });

  it("shows no body text when the whole message is one attached text file", async () => {
    const mime =
      'Content-Type: text/plain; charset=utf-8\r\nContent-Disposition: attachment; filename="notes.txt"\r\n\r\nfile contents';
    const resolved = await resolve(mime, "single-text");

    expect(resolved.body).toBe("");
    expect(get_decrypted_mime_attachments("single-text")).toHaveLength(1);
  });

  it("reads the body when nested boundaries contain spaces", async () => {
    const mime = multipart("mixed", "part outer", [
      multipart("alternative", "part inner", [
        text_part("plain", "Plain body."),
        text_part("html", "<p>Rich body.</p>"),
      ]),
      file_part({
        filename_header: 'filename="a.pdf"',
        content_type: "application/pdf",
        data: pseudo_random_bytes(64, 3),
      }),
    ]);
    const resolved = await resolve(mime, "spaced");

    expect(resolved.body).toBe("<p>Rich body.</p>");
  });
});
