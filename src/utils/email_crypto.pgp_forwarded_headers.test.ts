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

import { clear_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";

const passphrase = "throwaway-test-passphrase";

function forwarded_headers(): string[] {
  const received = Array.from({ length: 6 }, (_, hop) =>
    [
      `Received: from relay${hop}.sender.invalid (relay${hop}.sender.invalid [192.0.2.${hop + 10}])`,
      `\tby mx${hop}.relay.invalid (Postfix) with ESMTPS id ABCDEF${hop}`,
      `\tfor <shop@relay.invalid>; Mon, 7 Dec 2026 10:0${hop}:00 +0000 (UTC)`,
    ].join("\r\n"),
  );

  return [
    `From: "Store 'notices at sender.invalid'" <shop+notices=sender.invalid@relay.invalid>`,
    "To: shop@relay.invalid",
    "Subject: =?utf-8?Q?Store=C2=AE_status?=",
    "Feedback-ID: 1.sender:status",
    "Message-ID: <synthetic-1@sender.invalid>",
    "List-Unsubscribe: <https://sender.invalid/unsubscribe>",
    ...received,
    "X-AnonAddy-Authentication-Results: dkim=pass; spf=pass; dmarc=pass",
    "X-AnonAddy-Original-Sender: notices@sender.invalid",
    "X-AnonAddy-Original-From-Header: Store <notices@sender.invalid>",
    "Date: Mon, 07 Dec 2026 10:10:00 +0000",
    "MIME-Version: 1.0",
  ];
}

const html_part = [
  '<div style=3D"font-size:12px">This email was sent to your alias</div>',
  "<p>Your order is out for delivery.</p>",
].join("\r\n");

function alternative_body(content_type: string): string[] {
  return [
    content_type,
    "",
    "--=_synthetic",
    "Content-Type: text/plain; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    "Your order is out for delivery.",
    "--=_synthetic",
    "Content-Type: text/html; charset=utf-8",
    "Content-Transfer-Encoding: quoted-printable",
    "",
    html_part,
    "--=_synthetic--",
    "",
  ];
}

const variants: Record<string, string> = {
  protected_headers: [
    ...forwarded_headers(),
    ...alternative_body(
      'Content-Type: multipart/alternative;\r\n boundary="=_synthetic";\r\n protected-headers="v1"',
    ),
  ].join("\r\n"),
  protected_headers_text_only: [
    ...forwarded_headers(),
    'Content-Type: text/plain; charset=utf-8; protected-headers="v1"',
    "Content-Transfer-Encoding: quoted-printable",
    "",
    "Your order is out for delivery.",
    "--",
    "",
  ].join("\r\n"),
  body_only: alternative_body(
    'Content-Type: multipart/alternative; boundary="=_synthetic"',
  ).join("\r\n"),
};

async function encrypt_for(public_key: string, plaintext: string) {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text: plaintext }),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
    format: "armored",
  })) as string;
}

describe("encrypted mail from a forwarding alias service", () => {
  beforeEach(() => {
    vault_state.vault = null;
    vault_state.passphrase = passphrase;
    clear_decrypted_mime_attachments();
  });

  for (const [name, plaintext] of Object.entries(variants)) {
    it(`shows only the message body for the ${name} variant`, async () => {
      const key = await openpgp.generateKey({
        type: "ecc",
        curve: "ed25519Legacy",
        userIDs: [{ name: "Throwaway Test Key", email: "me@test.invalid" }],
        passphrase,
        format: "armored",
      });

      vault_state.vault = { identity_key: key.privateKey, previous_keys: [] };

      const armored = await encrypt_for(key.publicKey, plaintext);
      const resolved = await resolve_inbound_pgp_body(
        `${armored}\r\n`,
        "shop+notices=sender.invalid@relay.invalid",
        `forward-${name}`,
      );

      expect(resolved.decrypted).toBe(true);
      expect(resolved.body).toContain("Your order is out for delivery.");
      expect(resolved.body).not.toContain("Received: from");
      expect(resolved.body).not.toContain("X-AnonAddy-Original-Sender");
      expect(resolved.body).not.toContain("Feedback-ID");
      expect(resolved.body).not.toContain("=?utf-8?Q?");
    }, 60_000);
  }

  it("keeps an inline encrypted text body as text", async () => {
    const key = await openpgp.generateKey({
      type: "ecc",
      curve: "ed25519Legacy",
      userIDs: [{ name: "Throwaway Test Key", email: "me@test.invalid" }],
      passphrase,
      format: "armored",
    });

    vault_state.vault = { identity_key: key.privateKey, previous_keys: [] };

    const armored = await encrypt_for(
      key.publicKey,
      "Your order is out for delivery.\r\n",
    );
    const resolved = await resolve_inbound_pgp_body(
      `${armored}\r\n`,
      "shop+notices=sender.invalid@relay.invalid",
      "forward-inline",
    );

    expect(resolved.decrypted).toBe(true);
    expect(resolved.body.trim()).toBe("Your order is out for delivery.");
  }, 60_000);
});
