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

import { describe, it, expect, beforeAll } from "vitest";
import * as openpgp from "openpgp";

import { decrypt_pgp_message_parallel } from "@/workers/pgp_decrypt_pool";
import { prepare_pgp_key_data } from "@/services/crypto/key_manager";
import vector from "@/tests/fixtures/pgp_at_rest_vector.json";

const PASSPHRASE = "at rest vector passphrase";

function stored_envelope_text(): string {
  const binary = atob(vector.stored_envelope_b64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));

  return new TextDecoder().decode(bytes);
}

function session_key_bytes(): Uint8Array {
  return Uint8Array.from(atob(vector.session_key_b64), (char) =>
    char.charCodeAt(0),
  );
}

async function generate_recipient(name: string) {
  return openpgp.generateKey({
    type: "ecc",
    curve: "ed25519Legacy",
    userIDs: [{ name, email: `${name}@example.com` }],
    passphrase: PASSPHRASE,
    format: "armored",
  });
}

describe("at-rest PGP envelope sealed by the backend", () => {
  let recipient: { privateKey: string; publicKey: string };

  beforeAll(async () => {
    recipient = await generate_recipient("recipient");
  });

  it("is addressed to the encryption subkey of the published key", async () => {
    const text = stored_envelope_text();

    expect(text.startsWith("-----BEGIN PGP MESSAGE-----")).toBe(true);

    const message = await openpgp.readMessage({ armoredMessage: text });
    const sealed_to = await openpgp.readKey({
      armoredKey: vector.recipient_public_key_armored,
    });
    const encryption_key = await sealed_to.getEncryptionKey();

    expect(message.getEncryptionKeyIDs().map((id) => id.toHex())).toEqual([
      encryption_key.getKeyID().toHex(),
    ]);
  });

  it("opens the backend data layer to the expected plaintext", async () => {
    const message = await openpgp.readMessage({
      armoredMessage: stored_envelope_text(),
    });
    const { data } = await openpgp.decrypt({
      message,
      sessionKeys: {
        data: session_key_bytes(),
        algorithm: vector.session_key_algorithm as "aes256",
      },
    });

    expect(data).toBe(vector.plaintext_utf8);
    expect(JSON.parse(data as string).subject).toBe("pgp at rest vector");
  });

  it("opens an envelope of the same shape with the key the client holds", async () => {
    const envelope = await openpgp.encrypt({
      message: await openpgp.createMessage({ text: vector.plaintext_utf8 }),
      encryptionKeys: await openpgp.readKey({
        armoredKey: recipient.publicKey,
      }),
      config: { aeadProtect: false },
    });
    const plaintext = await decrypt_pgp_message_parallel(
      envelope as string,
      [recipient.privateKey],
      PASSPHRASE,
    );

    expect(plaintext).toBe(vector.plaintext_utf8);
  });

  it("publishes the public key that seals to the held secret key", async () => {
    const secret = await openpgp.readPrivateKey({
      armoredKey: recipient.privateKey,
    });
    const payload = (await prepare_pgp_key_data(
      {
        public_key: secret.toPublic().armor(),
        secret_key: recipient.privateKey,
        fingerprint: secret.getFingerprint().toUpperCase(),
      },
      PASSPHRASE,
    )) as unknown as Record<string, string>;
    const published = await openpgp.readKey({
      armoredKey: payload.public_key_armored,
    });

    expect(published.getFingerprint()).toBe(secret.getFingerprint());
    expect(payload.encrypted_private_key.length).toBeGreaterThan(0);
  });

  it("refuses the envelope with a different key", async () => {
    const other = await generate_recipient("other");

    await expect(
      decrypt_pgp_message_parallel(
        stored_envelope_text(),
        [other.privateKey],
        PASSPHRASE,
      ),
    ).rejects.toThrow();
  });
});
