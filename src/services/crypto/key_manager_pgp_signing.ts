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
import { decrypt_private_key_for_session } from "@/services/crypto/session_secret";
import {
  build_ratchet_prekey_canonical,
  classify_signed_text,
  signed_format_for,
  type RatchetPrekeyAccountKeys,
  type SignedFormat,
} from "./handshake_keys/prekey_signed_text";
import { array_to_base64, base64_to_array } from "./key_manager_core";

import { load_openpgp } from "@/services/crypto/openpgp_loader";

export async function verify_prekey_signature(
  prekey_public: string,
  signature: string,
  identity_public_key: string,
): Promise<boolean> {
  return (
    (await verify_prekey_signature_time(
      prekey_public,
      signature,
      identity_public_key,
    )) !== null
  );
}

export async function verify_prekey_signature_time(
  prekey_public: string,
  signature: string,
  identity_public_key: string,
): Promise<number | null> {
  const openpgp = await load_openpgp();

  try {
    const identity_key = await openpgp.readKey({
      armoredKey: identity_public_key,
    });
    const now = new Date();

    if (await identity_key.isRevoked(undefined, undefined, now)) return null;
    await identity_key.verifyPrimaryKey(now);

    const signed_message = await openpgp.readCleartextMessage({
      cleartextMessage: signature,
    });

    const verification = await openpgp.verify({
      message: signed_message,
      verificationKeys: identity_key,
      date: now,
    });

    if (verification.signatures.length === 0) {
      return null;
    }

    let signed_at = 0;

    for (const entry of verification.signatures) {
      try {
        if ((await entry.verified) !== true) return null;

        const packet = (await entry.signature).packets[0];
        const created = packet?.created?.getTime() ?? 0;

        if (!Number.isFinite(created) || created <= 0 || created > now.getTime()) {
          return null;
        }
        if (packet.isExpired(now) || ![0, 1].includes(Number(packet.signatureType)) || ![8, 9, 10, 12, 14].includes(Number(packet.hashAlgorithm))) {
          return null;
        }
        signed_at = Math.max(signed_at, created);
      } catch {
        return null;
      }
    }

    if (signed_message.getText() !== prekey_public) {
      return null;
    }

    return signed_at;
  } catch {
    return null;
  }
}

export async function verify_key_binding(
  identity_public_key: string,
  signed_prekey_public: string,
  prekey_signature: string,
): Promise<{
  valid: boolean;
  identity_fingerprint: string;
  prekey_fingerprint: string;
}> {
  const openpgp = await load_openpgp();

  const identity_key = await openpgp.readKey({
    armoredKey: identity_public_key,
  });
  const identity_fingerprint = identity_key.getFingerprint();

  const prekey = await openpgp.readKey({ armoredKey: signed_prekey_public });
  const prekey_fingerprint = prekey.getFingerprint();

  const signature_valid = await verify_prekey_signature(
    signed_prekey_public,
    prekey_signature,
    identity_public_key,
  );

  return {
    valid: signature_valid,
    identity_fingerprint,
    prekey_fingerprint,
  };
}

const PGP_CLEARTEXT_HEADER = "-----BEGIN PGP SIGNED MESSAGE-----";

export async function sign_ratchet_prekey_bundle(
  identity_secret_key: string,
  passphrase: string,
  kem_identity_key: string,
  signed_prekey: string,
  pq_identity_key?: string | null,
  account?: RatchetPrekeyAccountKeys | null,
): Promise<string> {
  return sign_cleartext(
    identity_secret_key,
    passphrase,
    build_ratchet_prekey_canonical(
      signed_format_for(pq_identity_key, account),
      kem_identity_key,
      signed_prekey,
      pq_identity_key,
      account,
    ),
  );
}

export async function sign_cleartext(
  identity_secret_key: string,
  passphrase: string,
  text: string,
): Promise<string> {
  const openpgp = await load_openpgp();

  const identity_key = await decrypt_private_key_for_session(
  await openpgp.readPrivateKey({ armoredKey: identity_secret_key }),
  passphrase,
);
  const message = await openpgp.createCleartextMessage({ text });
  const signed = await openpgp.sign({
    message,
    signingKeys: identity_key,
    format: "armored",
  });

  const armored = String(signed);

  return array_to_base64(new TextEncoder().encode(armored));
}

export type RatchetPrekeyVerdict =
  | "verified"
  | "tampered"
  | "legacy"
  | "unknown";

export type RatchetPrekeySignatureFormat = SignedFormat | "hash" | "unreadable";

export interface RatchetPrekeyVerification {
  verdict: RatchetPrekeyVerdict;
  format: RatchetPrekeySignatureFormat;
  strict: boolean;
  signed_at?: number | null;
}

export async function read_ratchet_prekey_signature_format(
  signature_field: string,
): Promise<RatchetPrekeySignatureFormat> {
  let armored: string;

  try {
    armored = new TextDecoder().decode(base64_to_array(signature_field));
  } catch {
    return "unreadable";
  }

  if (!armored.startsWith(PGP_CLEARTEXT_HEADER)) {
    return "hash";
  }

  const openpgp = await load_openpgp();

  try {
    const cleartext = await openpgp.readCleartextMessage({
      cleartextMessage: armored,
    });

    return classify_signed_text(cleartext.getText());
  } catch {
    return "unreadable";
  }
}

export async function verify_ratchet_prekey_bundle_detailed(
  signature_field: string,
  kem_identity_key: string,
  signed_prekey: string,
  owner_pgp_public_key: string | null,
  pq_identity_key?: string | null,
  account?: RatchetPrekeyAccountKeys | null,
): Promise<RatchetPrekeyVerification> {
  let armored: string;

  try {
    armored = new TextDecoder().decode(base64_to_array(signature_field));
  } catch {
    return { verdict: "unknown", format: "unreadable", strict: false };
  }

  if (!armored.startsWith(PGP_CLEARTEXT_HEADER)) {
    return { verdict: "legacy", format: "hash", strict: false };
  }

  let signed_text: string;

  const openpgp = await load_openpgp();

  try {
    const cleartext = await openpgp.readCleartextMessage({
      cleartextMessage: armored,
    });

    signed_text = cleartext.getText();
  } catch {
    return { verdict: "tampered", format: "unreadable", strict: false };
  }

  const format = classify_signed_text(signed_text);

  if (format === "unreadable" || (format === "v3") !== Boolean(account)) {
    return { verdict: "tampered", format, strict: false };
  }

  if (!owner_pgp_public_key) {
    return { verdict: "unknown", format, strict: false };
  }

  const expected_text = build_ratchet_prekey_canonical(
    format,
    kem_identity_key,
    signed_prekey,
    pq_identity_key,
    account,
  );

  let signed_at: number | null = null;

  try {
    signed_at = await verify_prekey_signature_time(
      expected_text,
      armored,
      owner_pgp_public_key,
    );
  } catch {
    return { verdict: "tampered", format, strict: false };
  }

  if (signed_at === null) {
    return { verdict: "tampered", format, strict: false };
  }

  const advertises_pq_identity_key = Boolean(pq_identity_key);

  const signature_covers_published_material =
    format !== "v1" || !advertises_pq_identity_key;

  if (!signature_covers_published_material) {
    return { verdict: "tampered", format, strict: false };
  }

  return {
    verdict: "verified",
    format,
    strict: true,
    signed_at: signed_at > 0 ? signed_at : null,
  };
}

export async function verify_ratchet_prekey_bundle(
  signature_field: string,
  kem_identity_key: string,
  signed_prekey: string,
  owner_pgp_public_key: string | null,
  pq_identity_key?: string | null,
): Promise<RatchetPrekeyVerdict> {
  const verification = await verify_ratchet_prekey_bundle_detailed(
    signature_field,
    kem_identity_key,
    signed_prekey,
    owner_pgp_public_key,
    pq_identity_key,
  );

  return verification.verdict;
}
