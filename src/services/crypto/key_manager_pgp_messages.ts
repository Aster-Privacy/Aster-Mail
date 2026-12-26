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
import type { AnyPacket, Key, PartialConfig, PrivateKey } from "openpgp";

import { type EncryptedKeyHandle } from "./key_manager_core";
import { unlock_private_key } from "./key_manager_pgp_unlocked_cache";
import {
  order_key_candidates_for_message,
  type pgp_key_candidate,
} from "./pgp_key_selection";
import { assert_session_key_limit } from "./pgp_session_key_limit";
import { with_decrypted_key } from "./key_manager_pgp_usage";
import { with_aes_kw_fallback } from "./webcrypto_aes_kw";
import {
  judge_signatures,
  type checked_signature,
} from "./pgp_signature_verdict";

import { load_openpgp } from "@/services/crypto/openpgp_loader";

export type sender_verification_status =
  | "verified"
  | "invalid"
  | "unsigned"
  | "no_keys"
  | "unknown";

export interface decrypted_message_result {
  plaintext: string;
  verification: sender_verification_status;
  has_signature: boolean;
}

export interface sender_signing_key {
  armored_secret_key: string;
  passphrase: string;
}

async function parse_signing_keys(
  signing_key: sender_signing_key | sender_signing_key[] | undefined,
): Promise<PrivateKey[] | undefined> {
  if (!signing_key) return undefined;

  const inputs = Array.isArray(signing_key) ? signing_key : [signing_key];
  const parsed: PrivateKey[] = [];
  const openpgp = await load_openpgp();

  for (const input of inputs) {
    try {
      const decrypted = await decrypt_private_key_for_session(
  await openpgp.readPrivateKey({ armoredKey: input.armored_secret_key }),
  input.passphrase,
);

      parsed.push(decrypted);
    } catch {
      continue;
    }
  }

  return parsed.length > 0 ? parsed : undefined;
}

export interface detached_signature_result {
  signature: string;
  micalg: string;
}

const HASH_ALGORITHM_MICALG: Record<number, string> = {
  8: "pgp-sha256",
  9: "pgp-sha384",
  10: "pgp-sha512",
  11: "pgp-sha224",
  12: "pgp-sha3-256",
  14: "pgp-sha3-512",
};

export function micalg_for_signature_hashes(
  hash_algorithms: unknown[],
): string | null {
  const names: string[] = [];

  for (const hash_algorithm of hash_algorithms) {
    if (typeof hash_algorithm !== "number") return null;
    const name = HASH_ALGORITHM_MICALG[hash_algorithm];

    if (!name) return null;
    if (!names.includes(name)) names.push(name);
  }

  return names.length > 0 ? names.join(",") : null;
}

export async function sign_detached(
  data: Uint8Array,
  signing_key: sender_signing_key | sender_signing_key[],
): Promise<detached_signature_result | null> {
  const signing_keys = await parse_signing_keys(signing_key);

  if (!signing_keys) return null;

  return sign_detached_with_keys(data, signing_keys);
}

export async function sign_detached_with_keys(
  data: Uint8Array,
  signing_keys: PrivateKey[],
): Promise<detached_signature_result | null> {
  if (signing_keys.length === 0) return null;

  const openpgp = await load_openpgp();

  try {
    const signature = await openpgp.sign({
      message: await openpgp.createMessage({ binary: data }),
      signingKeys: signing_keys,
      detached: true,
      format: "armored",
    });

    const armored =
      typeof signature === "string" ? signature : signature.toString();
    const parsed = await openpgp.readSignature({ armoredSignature: armored });
    const micalg = micalg_for_signature_hashes(
      parsed.packets.map((packet) => packet.hashAlgorithm),
    );

    if (!micalg) return null;

    return { signature: armored, micalg };
  } catch {
    return null;
  }
}

export async function has_usable_signing_key(
  signing_key: sender_signing_key | sender_signing_key[],
): Promise<boolean> {
  const parsed = await parse_signing_keys(signing_key);

  return !!parsed && parsed.length > 0;
}

export async function select_private_key_matching_public(
  armored_private_keys: (string | null | undefined)[],
  armored_public_key: string,
): Promise<string | null> {
  let public_fingerprint: string;

  const openpgp = await load_openpgp();

  try {
    const public_key = await openpgp.readKey({
      armoredKey: armored_public_key,
    });

    public_fingerprint = public_key.getFingerprint();
  } catch {
    return null;
  }

  for (const armored of armored_private_keys) {
    if (!armored) continue;
    try {
      const private_key = await openpgp.readPrivateKey({ armoredKey: armored });

      if (private_key.getFingerprint() === public_fingerprint) {
        return armored;
      }
    } catch {
      continue;
    }
  }

  return null;
}

export async function derive_public_keys_from_private(
  armored_private_keys: string[],
): Promise<string[]> {
  const derived: string[] = [];
  const openpgp = await load_openpgp();

  for (const armored of armored_private_keys) {
    try {
      const private_key = await openpgp.readPrivateKey({ armoredKey: armored });

      derived.push(private_key.toPublic().armor());
    } catch {
      continue;
    }
  }

  return derived;
}

const PARSED_VERIFICATION_KEY_CAP = 256;
const verification_key_cache = new Map<string, Promise<Key | null>>();

function read_verification_key(
  openpgp: Awaited<ReturnType<typeof load_openpgp>>,
  armored: string,
): Promise<Key | null> {
  const cached = verification_key_cache.get(armored);

  if (cached) {
    verification_key_cache.delete(armored);
    verification_key_cache.set(armored, cached);

    return cached;
  }

  const pending = openpgp
    .readKey({ armoredKey: armored })
    .then((key): Key | null => key)
    .catch((): Key | null => {
      verification_key_cache.delete(armored);

      return null;
    });

  verification_key_cache.set(armored, pending);

  if (verification_key_cache.size > PARSED_VERIFICATION_KEY_CAP) {
    const oldest = verification_key_cache.keys().next().value;

    if (oldest !== undefined) verification_key_cache.delete(oldest);
  }

  return pending;
}

export function clear_parsed_verification_keys(): void {
  verification_key_cache.clear();
}

async function parse_verification_keys(
  verification_keys: string[] | undefined,
): Promise<Key[]> {
  if (!verification_keys || verification_keys.length === 0) return [];

  const parsed: Key[] = [];
  const openpgp = await load_openpgp();

  for (const armored of verification_keys) {
    const key = await read_verification_key(openpgp, armored);

    if (key) parsed.push(key);
  }

  return parsed;
}

async function evaluate_signatures(
  signatures: checked_signature[] | undefined,
  verification_keys: Key[],
): Promise<{ status: sender_verification_status; has_signature: boolean }> {
  return judge_signatures(signatures, verification_keys);
}

export async function encrypt_message(
  plaintext: string,
  recipient_public_key: string,
  signing_key?: sender_signing_key | sender_signing_key[],
): Promise<string> {
  const openpgp = await load_openpgp();

  const public_key = await openpgp.readKey({
    armoredKey: recipient_public_key,
  });

  const signing_keys = await parse_signing_keys(signing_key);
  const encrypted = await with_aes_kw_fallback(async () =>
    openpgp.encrypt({
      message: await openpgp.createMessage({ text: plaintext }),
      encryptionKeys: public_key,
      signingKeys: signing_keys,
      format: "armored",
    }),
  );

  return typeof encrypted === "string" ? encrypted : encrypted.toString();
}

export async function encrypt_message_multi(
  plaintext: string,
  recipient_public_keys: string[],
  signing_key?: sender_signing_key | sender_signing_key[],
): Promise<string> {
  if (recipient_public_keys.length === 0) {
    throw new Error("At least one recipient public key is required");
  }

  const openpgp = await load_openpgp();
  const parse_results = await Promise.all(
    recipient_public_keys.map(async (key) => {
      try {
        return await openpgp.readKey({ armoredKey: key });
      } catch {
        return null;
      }
    }),
  );

  const valid_keys = parse_results.filter((k): k is Key => k !== null);

  if (valid_keys.length === 0) {
    throw new Error("No valid PGP keys found among provided recipient keys");
  }

  const signing_keys = await parse_signing_keys(signing_key);
  const encrypted = await with_aes_kw_fallback(async () =>
    openpgp.encrypt({
      message: await openpgp.createMessage({ text: plaintext }),
      encryptionKeys: valid_keys,
      signingKeys: signing_keys,
      format: "armored",
    }),
  );

  return typeof encrypted === "string" ? encrypted : encrypted.toString();
}

export async function decrypt_message_verified(
  ciphertext: string,
  secret_key: string,
  passphrase: string,
  verification_keys?: string[],
  accept_recertified_keys: boolean = false,
  config?: PartialConfig,
): Promise<decrypted_message_result> {
  const secret_key_obj = await unlock_private_key(secret_key, passphrase);

  return decrypt_message_verified_with_private_key(
    ciphertext,
    secret_key_obj,
    verification_keys,
    accept_recertified_keys,
    config,
  );
}

async function decrypt_message_verified_with_private_key(
  ciphertext: string,
  secret_key_obj: PrivateKey,
  verification_keys?: string[],
  _accept_recertified_keys: boolean = false,
  config?: PartialConfig,
): Promise<decrypted_message_result> {
  const parsed_verification_keys =
    await parse_verification_keys(verification_keys);
  const openpgp = await load_openpgp();
  const result = await with_aes_kw_fallback(async () => {
    const message = await openpgp.readMessage({ armoredMessage: ciphertext });

    assert_session_key_limit(openpgp, message, secret_key_obj);

    return openpgp.decrypt({
      message,
      decryptionKeys: secret_key_obj,
      verificationKeys:
        parsed_verification_keys.length > 0
          ? parsed_verification_keys
          : undefined,
      config,
    });
  });

  const evaluated = await evaluate_signatures(
    result.signatures as checked_signature[] | undefined,
    parsed_verification_keys,
  );

  return {
    plaintext: result.data.toString(),
    verification: evaluated.status,
    has_signature: evaluated.has_signature,
  };
}

export async function decrypt_message(
  ciphertext: string,
  secret_key: string,
  passphrase: string,
): Promise<string> {
  const result = await decrypt_message_verified(
    ciphertext,
    secret_key,
    passphrase,
  );

  return result.plaintext;
}

async function resolve_candidates(
  ciphertext: string,
  secret_keys: (string | null | undefined)[],
  unlocked_keys: PrivateKey[] | undefined,
): Promise<pgp_key_candidate[]> {
  const available = secret_keys.filter((k): k is string => !!k);
  const unlocked = (unlocked_keys ?? []).filter(
    (key) => key.isPrivate() && key.isDecrypted(),
  );

  if (available.length === 0 && unlocked.length === 0) {
    throw new Error("no decryption key available");
  }

  return order_key_candidates_for_message(ciphertext, available, unlocked);
}

export async function decrypt_message_verified_with_any_key(
  ciphertext: string,
  secret_keys: (string | null | undefined)[],
  passphrase: string,
  verification_keys?: string[],
  unlocked_keys?: PrivateKey[],
  accept_recertified_keys: boolean = false,
  config?: PartialConfig,
): Promise<decrypted_message_result> {
  const candidates = await resolve_candidates(
    ciphertext,
    secret_keys,
    unlocked_keys,
  );

  let last_error: unknown;

  for (const candidate of candidates) {
    try {
      if (candidate.kind === "unlocked") {
        return await decrypt_message_verified_with_private_key(
          ciphertext,
          candidate.key,
          verification_keys,
          accept_recertified_keys,
          config,
        );
      }

      return await decrypt_message_verified(
        ciphertext,
        candidate.key,
        passphrase,
        verification_keys,
        accept_recertified_keys,
        config,
      );
    } catch (error) {
      last_error = error;
    }
  }

  throw last_error ?? new Error("no decryption key matched the message");
}

export interface verifiable_decrypted_message extends decrypted_message_result {
  plaintext_bytes?: Uint8Array;
  verify: (verification_keys: string[]) => Promise<decrypted_message_result>;
}

async function decrypt_message_verifiable(
  ciphertext: string,
  secret_key: string,
  passphrase: string,
): Promise<verifiable_decrypted_message> {
  const secret_key_obj = await unlock_private_key(secret_key, passphrase);

  return decrypt_message_verifiable_with_private_key(ciphertext, secret_key_obj);
}

async function decrypt_message_verifiable_with_private_key(
  ciphertext: string,
  secret_key_obj: PrivateKey,
): Promise<verifiable_decrypted_message> {
  const openpgp = await load_openpgp();

  const {
    signed_message,
    unverified,
    plaintext,
    plaintext_bytes,
  } = await with_aes_kw_fallback(
    async () => {
      const message = await openpgp.readMessage({
        armoredMessage: ciphertext,
      });

      assert_session_key_limit(openpgp, message, secret_key_obj);

      const decrypted = await message.decrypt([secret_key_obj]);
      const result = await openpgp.verify({
        message: decrypted,
        verificationKeys: [],
        format: "binary",
      });
      const text_message = await openpgp.createMessage({
        binary: result.data,
      });
      const packets = new openpgp.PacketList<AnyPacket>();

      packets.push(
        ...decrypted
          .unwrapCompressed()
          .packets.filterByTag(openpgp.enums.packet.literalData),
      );

      for (const signature of result.signatures) {
        packets.push(...(await signature.signature).packets);
      }

      return {
        signed_message: new openpgp.Message(packets),
        unverified: result,
        plaintext: text_message.getText() ?? "",
        plaintext_bytes: result.data as Uint8Array,
      };
    },
  );

  const evaluated = await evaluate_signatures(
    unverified.signatures as checked_signature[] | undefined,
    [],
  );

  return {
    plaintext,
    plaintext_bytes,
    verification: evaluated.status,
    has_signature: evaluated.has_signature,
    verify: async (verification_keys) => {
      const parsed_verification_keys =
        await parse_verification_keys(verification_keys);
      const result = await openpgp.verify({
        message: signed_message,
        verificationKeys: parsed_verification_keys,
        format: "binary",
      });
      const verified = await evaluate_signatures(
        result.signatures as checked_signature[] | undefined,
        parsed_verification_keys,
      );

      return {
        plaintext,
        verification: verified.status,
        has_signature: verified.has_signature,
      };
    },
  };
}

export async function decrypt_message_verifiable_with_any_key(
  ciphertext: string,
  secret_keys: (string | null | undefined)[],
  passphrase: string,
  unlocked_keys?: PrivateKey[],
): Promise<verifiable_decrypted_message> {
  const candidates = await resolve_candidates(
    ciphertext,
    secret_keys,
    unlocked_keys,
  );

  let last_error: unknown;

  for (const candidate of candidates) {
    try {
      if (candidate.kind === "unlocked") {
        return await decrypt_message_verifiable_with_private_key(
          ciphertext,
          candidate.key,
        );
      }

      return await decrypt_message_verifiable(
        ciphertext,
        candidate.key,
        passphrase,
      );
    } catch (error) {
      last_error = error;
    }
  }

  throw last_error ?? new Error("no decryption key matched the message");
}

export async function decrypt_message_with_any_key(
  ciphertext: string,
  secret_keys: (string | null | undefined)[],
  passphrase: string,
  unlocked_keys?: PrivateKey[],
  config?: PartialConfig,
): Promise<string> {
  const result = await decrypt_message_verified_with_any_key(
    ciphertext,
    secret_keys,
    passphrase,
    undefined,
    unlocked_keys,
    false,
    config,
  );

  return result.plaintext;
}

export async function decrypt_message_with_handle_verified(
  ciphertext: string,
  key_handle: EncryptedKeyHandle,
  passphrase: Uint8Array,
  verification_keys?: string[],
): Promise<decrypted_message_result> {
  return with_decrypted_key(key_handle, passphrase, async (private_key) => {
    const decoder = new TextDecoder();
    const passphrase_string = decoder.decode(passphrase);

    return decrypt_message_verified(
      ciphertext,
      private_key,
      passphrase_string,
      verification_keys,
    );
  });
}

export async function decrypt_message_with_handle(
  ciphertext: string,
  key_handle: EncryptedKeyHandle,
  passphrase: Uint8Array,
): Promise<string> {
  const result = await decrypt_message_with_handle_verified(
    ciphertext,
    key_handle,
    passphrase,
  );

  return result.plaintext;
}
