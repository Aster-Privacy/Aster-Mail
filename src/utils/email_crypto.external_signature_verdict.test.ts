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
import type { ExternalKeyInfo } from "@/services/api/keys";

import * as openpgp from "openpgp";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock(
  "@/services/crypto/own_address_lookup",
  () => import("@/tests/own_address_lookup_stub"),
);

const PASSPHRASE = "external signature passphrase";
const OUTSIDE_SENDER = "sender@example.test";
const OWNER = "owner@astermail.org";

const h = vi.hoisted(() => ({
  vault: null as unknown,
  discovered: new Map<string, ExternalKeyInfo>(),
  internal: new Map<string, string>(),
}));

vi.mock("@/services/crypto/ratchet_identity_pin", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  check_owner_key_pin: vi.fn(async () => "first"),
}));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_vault_account_epoch: () => 0,
  get_vault_from_memory: () => h.vault,
  get_passphrase_from_memory: () => PASSPHRASE,
  get_passphrase_bytes: () => new TextEncoder().encode(PASSPHRASE),
  get_derived_encryption_key: () => new Uint8Array(32).fill(7),
  has_vault_in_memory: () => h.vault !== null,
  wait_for_keys_ready: async () => false,
}));

vi.mock("@/services/crypto/external_pgp_key", () => ({
  get_external_decryption_keys: () => [],
  get_external_unlocked_armored_keys: () => [],
  is_external_pgp_key_loading: () => false,
  settle_external_pgp_key_load: async () => {},
  get_external_signing_key: () => null,
}));

vi.mock("@/utils/unsubscribe_detector", () => ({
  detect_unsubscribe_info: () => undefined,
}));

vi.mock("@/services/api/keys", async (import_original) => ({
  ...(await import_original<Record<string, unknown>>()),
  discover_external_key: vi.fn(async (email: string) => {
    const found = h.discovered.get(email.toLowerCase());

    return found ? { data: found } : { error: "not found" };
  }),
  get_recipient_public_key: vi.fn(async (_username: string, email: string) => {
    const public_key = h.internal.get(email.toLowerCase());

    return public_key
      ? { data: { public_key } }
      : { error: "not found", status: 404 };
  }),
}));

import {
  build_subject_bundle,
  resolve_inbound_pgp_body,
} from "@/utils/email_crypto";
import { build_sealed_details } from "@/utils/sealed_message_details";
import { get_shown_decrypted_mime_attachments } from "@/services/decrypted_mime_attachments";
import { process_envelope_body } from "@/components/email/shared/build_email_from_envelope";
import {
  displayed_sender_verification,
  shows_end_to_end,
} from "@/services/crypto/sent_encryption_evidence";
import { clear_sender_verification_cache } from "@/services/crypto/sender_verification";

interface ArmoredPair {
  privateKey: string;
  publicKey: string;
}

let own: ArmoredPair;
let sender: ArmoredPair;
let impostor: ArmoredPair;
let sender_key_id: string;

const CRLF = "\r\n";

async function make_key(email: string, passphrase?: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ email }],
    ...(passphrase ? { passphrase } : {}),
    format: "armored",
  });
}

function lines(...parts: string[]): string {
  return parts.join(CRLF);
}

function attached_key_part(): string {
  const filename = `publickey - ${OUTSIDE_SENDER} - 0x${sender_key_id}.asc`;

  return lines(
    `Content-Type: application/pgp-keys; name="${filename}"`,
    `Content-Disposition: attachment; filename="${filename}"`,
    "Content-Transfer-Encoding: 7bit",
    "",
    sender.publicKey.trim().split(/\r?\n/).join(CRLF),
  );
}

function mixed_body(text: string): string {
  return lines(
    'Content-Type: multipart/mixed; boundary="mixed-b"',
    "",
    "--mixed-b",
    'Content-Type: text/plain; charset="utf-8"',
    "Content-Transfer-Encoding: 7bit",
    "",
    text,
    "--mixed-b",
    attached_key_part(),
    "--mixed-b--",
    "",
  );
}

async function detached_signature(data: string, signer: string) {
  return (await openpgp.sign({
    message: await openpgp.createMessage({
      binary: new TextEncoder().encode(data),
    }),
    signingKeys: await openpgp.readPrivateKey({ armoredKey: signer }),
    detached: true,
    format: "armored",
  })) as string;
}

async function multipart_signed(text: string, signer: string) {
  const signed_part = mixed_body(text).replace(/\r\n$/, "");
  const signature = await detached_signature(signed_part, signer);

  return lines(
    "Content-Type: multipart/signed; micalg=pgp-sha512;",
    ' protocol="application/pgp-signature"; boundary="signed-b"',
    "",
    "This is an OpenPGP/MIME signed message (RFC 4880 and 3156)",
    "--signed-b",
    signed_part,
    "--signed-b",
    'Content-Type: application/pgp-signature; name="OpenPGP_signature.asc"',
    "Content-Description: OpenPGP digital signature",
    'Content-Disposition: attachment; filename="OpenPGP_signature.asc"',
    "",
    signature.trim().split(/\r?\n/).join(CRLF),
    "--signed-b--",
    "",
  );
}

async function encrypt_to_owner(text: string, signer?: string) {
  return (await openpgp.encrypt({
    message: await openpgp.createMessage({ text }),
    encryptionKeys: await openpgp.readKey({ armoredKey: own.publicKey }),
    ...(signer
      ? { signingKeys: await openpgp.readPrivateKey({ armoredKey: signer }) }
      : {}),
    format: "armored",
  })) as string;
}

const fixtures: Record<
  string,
  (text: string, signer?: string) => Promise<string>
> = {
  sign_and_encrypt: async (text, signer = sender.privateKey) =>
    encrypt_to_owner(mixed_body(text), signer),
  signed_inside_encrypted: async (text, signer = sender.privateKey) =>
    encrypt_to_owner(await multipart_signed(text, signer)),
};

function publish_sender_key() {
  h.discovered.set(OUTSIDE_SENDER, {
    email: OUTSIDE_SENDER,
    found: true,
    public_key: sender.publicKey,
    fingerprint: null,
    source: "wkd",
    expires_at: null,
    will_encrypt: false,
    fingerprint_change: null,
  });
}

function backend_envelope(body_text: string, sealed_verdict?: "unsigned") {
  return {
    version: 1,
    from: { email: OUTSIDE_SENDER, name: "External Sender" },
    to: [{ email: OWNER, name: "" }],
    cc: [],
    bcc: [],
    subject: "Signed and encrypted",
    sent_at: "2026-11-17T12:00:00.000Z",
    body_text,
    body_html: "",
    ...(sealed_verdict ? { sender_verification: sealed_verdict } : {}),
  } as unknown as Parameters<typeof process_envelope_body>[0];
}

function displayed(
  envelope: { sender_verification?: unknown },
  e2e_verified: boolean,
) {
  const flags = {
    is_external: true,
    is_received: true,
    has_recipient_key: true,
    e2e_verified,
    sender_verification: envelope.sender_verification as never,
  };

  return {
    end_to_end: shows_end_to_end(flags),
    sender: displayed_sender_verification(flags),
  };
}

beforeAll(async () => {
  own = await make_key(OWNER, PASSPHRASE);
  sender = await make_key(OUTSIDE_SENDER);
  impostor = await make_key("impostor@example.test");
  sender_key_id = (await openpgp.readKey({ armoredKey: sender.publicKey }))
    .getKeyID()
    .toHex()
    .toUpperCase();
}, 60_000);

beforeEach(() => {
  h.vault = { identity_key: own.privateKey, previous_keys: [] };
  h.discovered.clear();
  h.internal.clear();
  clear_sender_verification_cache();
});

describe.each(Object.entries(fixtures))(
  "external sender %s message",
  (_name, build) => {
    it("reports no_keys, not unsigned, when the sender key is unknown", async () => {
      const resolved = await resolve_inbound_pgp_body(
        await build("hello from outside"),
        OUTSIDE_SENDER,
      );

      expect(resolved.decrypted).toBe(true);
      expect(resolved.body).toContain("hello from outside");
      expect(resolved.verified).toBe(false);
      expect(resolved.sender_verification).toBe("no_keys");
    });

    it("does not trust the key the sender attached to the message", async () => {
      const resolved = await resolve_inbound_pgp_body(
        await build("key attached"),
        OUTSIDE_SENDER,
      );

      expect(resolved.sender_verification).not.toBe("verified");
      expect(resolved.verified).toBe(false);
    });

    it("reports signed when the signature has no signed details", async () => {
      publish_sender_key();
      const resolved = await resolve_inbound_pgp_body(
        await build("hello from outside"),
        OUTSIDE_SENDER,
      );

      expect(resolved.body).toContain("hello from outside");
      expect(resolved.verified).toBe(true);
      expect(resolved.sender_verification).toBe("signed");
    });

    it("never reports verified or unsigned when someone else signed it", async () => {
      publish_sender_key();
      const resolved = await resolve_inbound_pgp_body(
        await build("forged", impostor.privateKey),
        OUTSIDE_SENDER,
      );

      expect(resolved.verified).toBe(false);
      expect(resolved.sender_verification).not.toBe("verified");
      expect(resolved.sender_verification).not.toBe("unsigned");
    });

    it("replaces the unsigned server seal verdict with the body verdict", async () => {
      const without_key = backend_envelope(
        await build("sealed by the server"),
        "unsigned",
      );
      const shown_without = await process_envelope_body(without_key, OWNER);

      expect(shown_without.body_text).toContain("sealed by the server");
      expect(displayed(without_key, shown_without.e2e_verified)).toEqual({
        end_to_end: true,
        sender: "no_keys",
      });

      publish_sender_key();
      const with_key = backend_envelope(
        await build("sealed by the server"),
        "unsigned",
      );
      const shown_with = await process_envelope_body(with_key, OWNER);

      expect(shown_with.e2e_sender_bound).toBe(true);
      expect(displayed(with_key, shown_with.e2e_verified)).toEqual({
        end_to_end: true,
        sender: "signed",
      });
    });
  },
);

describe("external sender who signs the message details", () => {
  it("reports verified", async () => {
    publish_sender_key();
    const bundle = build_subject_bundle(
      "Signed subject",
      "signed with details",
      undefined,
      build_sealed_details({ from_name: "External Sender", to: [OWNER] }),
    );
    const resolved = await resolve_inbound_pgp_body(
      await encrypt_to_owner(bundle, sender.privateKey),
      OUTSIDE_SENDER,
    );

    expect(resolved.verified).toBe(true);
    expect(resolved.sender_verification).toBe("verified");
  });
});

describe("external sender encrypted without a signature", () => {
  it("reports unsigned only when no signature exists anywhere", async () => {
    publish_sender_key();
    const resolved = await resolve_inbound_pgp_body(
      await encrypt_to_owner(mixed_body("no signature here")),
      OUTSIDE_SENDER,
    );

    expect(resolved.decrypted).toBe(true);
    expect(resolved.sender_verification).toBe("unsigned");
  });
});

describe("attached sender key", () => {
  it("never stores or lists the key the sender attached", async () => {
    publish_sender_key();
    const resolved = await resolve_inbound_pgp_body(
      await encrypt_to_owner(mixed_body("key attached")),
      OUTSIDE_SENDER,
      "mail-key-1",
    );

    expect(resolved.decrypted).toBe(true);
    expect(resolved.decrypted_attachments ?? []).toEqual([]);
    expect(
      get_shown_decrypted_mime_attachments(
        "mail-key-1",
        resolved.decrypted_content_tag,
      ) ?? [],
    ).toEqual([]);
  });
});

describe("external sender signed-only cleartext message", () => {
  it.each([false, true])(
    "makes no signature claim when the server kept only the text (key known: %s)",
    async (known) => {
      if (known) publish_sender_key();
      const envelope = backend_envelope("hello in the clear");
      const shown = await process_envelope_body(envelope, OWNER);

      expect(shown.body_text).toContain("hello in the clear");
      expect(displayed(envelope, shown.e2e_verified)).toEqual({
        end_to_end: false,
        sender: undefined,
      });
    },
  );
});

const ALIAS_SENDER = "reply.alias@simplelogin.co";
const INSIDE_SENDER = "friend@astermail.org";

function signed_details(from_name: string) {
  return build_sealed_details({ from_name, to: [OWNER] });
}

async function shown_verdict(
  from: { email: string; name: string },
  body_text: string,
  extra: Record<string, unknown> = {},
) {
  const envelope = {
    ...(backend_envelope(body_text) as unknown as Record<string, unknown>),
    from,
    ...extra,
  } as unknown as Parameters<typeof process_envelope_body>[0];
  const shown = await process_envelope_body(envelope, OWNER);

  return {
    sender: (envelope as { sender_verification?: unknown }).sender_verification,
    subject: (envelope as { subject?: string }).subject,
    body: shown.body_text,
  };
}

describe("verified covers the sender details shown", () => {
  it("reports signed when a forwarding header changes the shown sender", async () => {
    const alias = await make_key(ALIAS_SENDER);
    publish_sender_key();
    h.discovered.set(ALIAS_SENDER, {
      ...h.discovered.get(OUTSIDE_SENDER)!,
      email: ALIAS_SENDER,
      public_key: alias.publicKey,
    });
    const armored = await encrypt_to_owner(
      build_subject_bundle(
        "Signed subject",
        "from an alias",
        undefined,
        signed_details("Alias"),
      ),
      alias.privateKey,
    );
    const from = { email: ALIAS_SENDER, name: "Alias" };

    expect((await shown_verdict(from, armored)).sender).toBe("verified");
    expect(
      (
        await shown_verdict(from, armored, {
          raw_headers: [
            {
              name: "X-SimpleLogin-Original-From",
              value: "Bank <support@bank.example>",
            },
          ],
        })
      ).sender,
    ).toBe("signed");
  });

  it("reports signed when the shown name differs from the signed From name", async () => {
    h.internal.set(INSIDE_SENDER, sender.publicKey);
    const armored = await encrypt_to_owner(
      lines(
        'Content-Type: text/plain; charset="utf-8"',
        `From: Real Friend <${INSIDE_SENDER}>`,
        "",
        "named in the signature",
      ),
      sender.privateKey,
    );

    expect(
      (
        await shown_verdict(
          { email: INSIDE_SENDER, name: "Real Friend" },
          armored,
        )
      ).sender,
    ).toBe("verified");
    expect(
      (
        await shown_verdict(
          { email: INSIDE_SENDER, name: "Account Security" },
          armored,
        )
      ).sender,
    ).toBe("signed");
  });

  it("keeps ordinary Aster mail verified, with or without signed details", async () => {
    h.internal.set(INSIDE_SENDER, sender.publicKey);
    const from = { email: INSIDE_SENDER, name: "Friend" };

    for (const body of [
      "plain internal body",
      build_subject_bundle(
        "Subject",
        "body",
        undefined,
        signed_details("Friend"),
      ),
      build_subject_bundle("Subject", "body"),
    ]) {
      const armored = await encrypt_to_owner(body, sender.privateKey);

      expect((await shown_verdict(from, armored)).sender).toBe("verified");
    }
  });

  it("reports signed when only the HTML part carries the signed body", async () => {
    publish_sender_key();
    const armored = await encrypt_to_owner(
      "signed html body",
      sender.privateKey,
    );
    const shown = await shown_verdict(
      { email: OUTSIDE_SENDER, name: "External Sender" },
      "unsigned words",
      { body_html: `<pre>${armored}</pre>` },
    );

    expect(shown.body).toContain("signed html body");
    expect(shown.body).not.toContain("unsigned words");
    expect(shown.sender).toBe("signed");
  });

  it("reports signed when the signed details carry no subject", async () => {
    publish_sender_key();
    const armored = await encrypt_to_owner(
      build_subject_bundle(
        "dropped",
        "no subject here",
        undefined,
        signed_details("External Sender"),
      ).replace('"s":"dropped",', ""),
      sender.privateKey,
    );
    const shown = await shown_verdict(
      { email: OUTSIDE_SENDER, name: "External Sender" },
      armored,
    );

    expect(shown.body).toContain("no subject here");
    expect(shown.sender).toBe("signed");
  });

  it("replaces the server subject when the signed subject is empty", async () => {
    publish_sender_key();
    const armored = await encrypt_to_owner(
      build_subject_bundle(
        "",
        "empty subject",
        undefined,
        signed_details("External Sender"),
      ),
      sender.privateKey,
    );
    const shown = await shown_verdict(
      { email: OUTSIDE_SENDER, name: "External Sender" },
      armored,
    );

    expect(shown.sender).toBe("verified");
    expect(shown.subject).toBe("");
  });
});
