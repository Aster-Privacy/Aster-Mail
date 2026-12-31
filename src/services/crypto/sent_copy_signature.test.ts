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
import * as openpgp from "openpgp";
import { beforeAll, describe, expect, it, vi } from "vitest";

const h = vi.hoisted(() => ({
  private_key: "",
  passphrase: "sent copy passphrase",
}));

vi.mock("./memory_key_store", async (import_original) => ({
  ...(await import_original<typeof import("./memory_key_store")>()),
  get_vault_from_memory: () => ({ identity_key: h.private_key }),
  get_passphrase_bytes: () => new TextEncoder().encode(h.passphrase),
  get_passphrase_from_memory: () => h.passphrase,
}));

vi.mock("./mail_metadata", () => ({
  encrypt_mail_metadata: async () => ({
    encrypted_metadata: "meta",
    metadata_nonce: "meta_nonce",
  }),
}));

vi.mock("@/services/api/account_key", () => ({
  get_account_key_capabilities: async () => ({ format_writes: false }),
}));

import { decrypt_envelope_with_bytes } from "./envelope";
import {
  SENT_COPY_SIGNATURE_CONTEXT,
  with_own_signature,
} from "./sent_copy_seal";

import { create_sent_envelope } from "@/services/send_queue_envelope";
import type { QueuedEmailInternal } from "@/services/send_queue_types";

const ENVELOPE = {
  version: 1,
  subject: 'quote ,"own_signature":" slash / emoji \u{1F600}',
  from: { name: "", email: "owner@astermail.org" },
};

let public_key = "";

async function is_signed_by_owner(signed: {
  own_signature?: string;
}): Promise<boolean> {
  const { own_signature, ...content } = signed;
  const result = await openpgp.verify({
    message: await openpgp.createMessage({
      binary: new TextEncoder().encode(
        SENT_COPY_SIGNATURE_CONTEXT + JSON.stringify(content),
      ),
    }),
    signature: await openpgp.readSignature({
      armoredSignature: own_signature ?? "",
    }),
    verificationKeys: await openpgp.readKey({ armoredKey: public_key }),
  });

  return result.signatures[0].verified.then(
    () => true,
    () => false,
  );
}

describe("own signature on the sent copy", () => {
  beforeAll(async () => {
    const pair = await openpgp.generateKey({
      userIDs: [{ email: "owner@astermail.org" }],
      passphrase: h.passphrase,
    });

    h.private_key = pair.privateKey;
    public_key = pair.publicKey;
  });

  it("is the last member and signs the exact bytes before it", async () => {
    const signed = await with_own_signature(
      ENVELOPE,
      h.private_key,
      h.passphrase,
    );

    expect(JSON.stringify(signed)).toBe(
      `${JSON.stringify(ENVELOPE).slice(0, -1)},"own_signature":${JSON.stringify(signed.own_signature)}}`,
    );
    expect(await is_signed_by_owner(signed)).toBe(true);
  });

  it("leaves the envelope as it was when signing is not possible", async () => {
    for (const [key, passphrase] of [
      [h.private_key, "wrong"],
      [h.private_key, null],
      ["not a key", h.passphrase],
    ] as const) {
      expect(await with_own_signature(ENVELOPE, key, passphrase)).toBe(
        ENVELOPE,
      );
    }
  });

  it("never signs an envelope that already carries a signature", async () => {
    const signed = { ...ENVELOPE, own_signature: "old" };

    expect(
      await with_own_signature(signed, h.private_key, h.passphrase),
    ).toBe(signed);
  });

  it("travels inside the encrypted sent copy", async () => {
    const sent = await create_sent_envelope(
      {
        id: "q1",
        to: ["friend@example.test"],
        subject: "Hello",
        body: "<p>Hello</p>",
        attachments: [],
      } as unknown as QueuedEmailInternal,
      "owner@astermail.org",
    );
    const opened = await decrypt_envelope_with_bytes<{
      own_signature?: string;
    }>(
      sent.encrypted_envelope,
      new TextEncoder().encode(h.passphrase),
    );

    expect(opened).toBeTruthy();
    expect(await is_signed_by_owner(opened!)).toBe(true);
  });
});
