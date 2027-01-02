//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedEnvelope } from "@/types/email";
import type { verifiable_decrypted_message } from "@/services/crypto/key_manager_pgp";

import { ml_kem768 } from "@noble/post-quantum/ml-kem.js";

import {
  created_after_item_floor,
  opened_below_item_floor,
  settle_inbound_floor,
  settle_server_derivable_body,
  settle_server_readable_body,
} from "./inbound_envelope_floor";
import { settle_envelope_binding } from "./sender_identity_carry";

import { vault_identity_key_materials } from "@/services/crypto/identity_key_materials";
import { note_if_transient_error } from "@/services/crypto/decrypt_readiness";
import { register_envelope_attachment_keys } from "@/services/crypto/inbound_attachment_keys";
import { record_sent_file_list } from "@/services/crypto/sent_file_list";
import { with_cached_envelope_key } from "@/services/crypto/envelope_key_cache";
import { array_to_base64 } from "@/services/crypto/base64";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
  wait_for_keys_ready,
} from "@/services/crypto/memory_key_store";
import {
  import_ke_public_key,
  import_ke_private_key,
  compute_agreement_bits,
  derive_aes_key_from_bytes,
  type EncryptedVault,
} from "@/services/crypto/key_manager";
import {
  adopt_refreshed_vault,
  fetch_refreshed_vault,
  type RefreshedVault,
} from "@/services/crypto/vault_refresh";
import {
  decrypt_envelope_with_bytes,
  decrypt_envelope_with_identity_key,
  base64_to_array,
  normalize_parsed_envelope,
} from "@/services/crypto/envelope";
import { decrypt_legacy_ios_mail_envelope } from "@/services/crypto/legacy_ios_envelope";
import { unbound_gcm } from "@/services/format_retirement/policies";
import {
  drop_sender_verification,
  resolve_inline_pgp_sender_keys,
  own_signature_check,
  settle_sender_verification,
  verify_with_sender_key_history,
} from "@/services/crypto/sender_verification";
import { derive_public_keys_from_private } from "@/services/crypto/key_manager_pgp_messages";
import { complete_p256_private_jwk } from "@/services/crypto/p256_jwk";
import {
  drop_sent_encryption_evidence,
  has_sent_encryption_evidence,
  is_legacy_unverified,
  settle_legacy_unverified,
} from "@/services/crypto/sent_encryption_evidence";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import {
  is_stored_envelope_sentinel,
  open_stored_envelope,
} from "@/services/crypto/stored_envelope_read";
import {
  is_crypto_module_load_error,
  load_openpgp,
} from "@/services/crypto/openpgp_loader";
import { inflate_zlib } from "@/lib/zlib_inflate";
import { settle_external_pgp_key_load } from "@/services/crypto/external_pgp_key";
import { decrypt_pgp_verifiable_parallel } from "@/workers/pgp_decrypt_pool";
import { get_current_account } from "@/services/account_manager";
import { is_internal_email } from "@/services/api/keys";

const INBOUND_ECIES_MARKER = 0x02;
const INBOUND_ECIES_COMPRESSED_MARKER = 0x03;
const INBOUND_PQ_HYBRID_MARKER = 0x04;
const INBOUND_ECIES_BOUND_MARKER = 0x05;
const INBOUND_PQ_HYBRID_BOUND_MARKER = 0x06;
const INBOUND_PQ_TRANSCRIPT_MARKER = 0x07;
const INBOUND_ECIES_ITEM_MARKER = 0x08;
const INBOUND_PQ_HYBRID_ITEM_MARKER = 0x09;
const INBOUND_PQ_TRANSCRIPT_ITEM_MARKER = 0x0a;
const INBOUND_ECIES_EPH_KEY_LEN = 65;
const INBOUND_ML_KEM_CT_LEN = 1088;
const INBOUND_ECIES_INFO = new TextEncoder().encode("aster-inbound-v1");
const INBOUND_PQ_HYBRID_INFO = new TextEncoder().encode("aster-inbound-pq-v1");
const INBOUND_ECIES_BOUND_INFO = new TextEncoder().encode("aster-inbound-v2");
const INBOUND_PQ_HYBRID_BOUND_INFO = new TextEncoder().encode(
  "aster-inbound-pq-v2",
);
const INBOUND_PQ_TRANSCRIPT_LABEL = new TextEncoder().encode(
  "aster-inbound-pq-v3",
);
const ML_KEM_768_SECRET_KEY_LEN = 2400;
const ML_KEM_768_PUBLIC_KEY_OFFSET = 1152;
const ML_KEM_768_PUBLIC_KEY_LEN = 1184;
const INBOUND_BOUND_AAD_LABEL = new TextEncoder().encode("aster-inbound-v2");
const INBOUND_BOUND_OWNER_LEN = 16;
const INBOUND_ITEM_AAD_LABEL = new TextEncoder().encode("aster-inbound-v3");

const MAX_DECOMPRESSED_BYTES = 48 * 1024 * 1024;

function decompress_zlib(compressed: Uint8Array): Promise<Uint8Array> {
  return inflate_zlib(compressed, MAX_DECOMPRESSED_BYTES);
}

async function inbound_key_cache_id(
  purpose: string,
  material: string,
): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(material),
  );

  return `${purpose}:${array_to_base64(new Uint8Array(digest))}`;
}

async function import_inbound_identity_private(
  identity_key_jwk_str: string,
): Promise<CryptoKey> {
  const cache_id = await inbound_key_cache_id(
    "inbound-ecdh",
    identity_key_jwk_str,
  );

  return with_cached_envelope_key(cache_id, () =>
    import_ke_private_key(JSON.parse(identity_key_jwk_str) as JsonWebKey),
  );
}

function is_inbound_pq_marker(marker: number): boolean {
  return (
    marker === INBOUND_PQ_HYBRID_MARKER ||
    marker === INBOUND_PQ_HYBRID_BOUND_MARKER ||
    is_inbound_transcript_marker(marker) ||
    marker === INBOUND_PQ_HYBRID_ITEM_MARKER
  );
}

function is_inbound_transcript_marker(marker: number): boolean {
  return (
    marker === INBOUND_PQ_TRANSCRIPT_MARKER ||
    marker === INBOUND_PQ_TRANSCRIPT_ITEM_MARKER
  );
}

export function is_inbound_item_marker(marker: number): boolean {
  return (
    marker === INBOUND_ECIES_ITEM_MARKER ||
    marker === INBOUND_PQ_HYBRID_ITEM_MARKER ||
    marker === INBOUND_PQ_TRANSCRIPT_ITEM_MARKER
  );
}

function is_inbound_bound_marker(marker: number): boolean {
  return (
    marker === INBOUND_ECIES_BOUND_MARKER ||
    marker === INBOUND_PQ_HYBRID_BOUND_MARKER ||
    marker === INBOUND_PQ_TRANSCRIPT_MARKER ||
    is_inbound_item_marker(marker)
  );
}

function is_inbound_marker(marker: number): boolean {
  return (
    marker === INBOUND_ECIES_MARKER ||
    marker === INBOUND_ECIES_COMPRESSED_MARKER ||
    is_inbound_pq_marker(marker) ||
    is_inbound_bound_marker(marker)
  );
}

export function inbound_owner_bytes(
  user_id: string | null | undefined,
): Uint8Array | null {
  const hex = (user_id ?? "").trim().replace(/-/g, "");

  if (!/^[0-9a-fA-F]{32}$/.test(hex)) return null;

  const out = new Uint8Array(INBOUND_BOUND_OWNER_LEN);

  for (let i = 0; i < INBOUND_BOUND_OWNER_LEN; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }

  return out;
}

function inbound_bound_aad(
  enc_bytes: Uint8Array,
  header_len: number,
  owner: Uint8Array,
): Uint8Array {
  const label = is_inbound_item_marker(enc_bytes[0])
    ? INBOUND_ITEM_AAD_LABEL
    : INBOUND_BOUND_AAD_LABEL;
  const aad = new Uint8Array(label.length + 1 + owner.length + header_len);
  let offset = 0;

  aad.set(label, offset);
  offset += label.length;
  aad[offset] = enc_bytes[0];
  offset += 1;
  aad.set(owner, offset);
  offset += owner.length;
  aad.set(enc_bytes.subarray(1, 1 + header_len), offset);

  return aad;
}

function inbound_gcm_params(
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  header_len: number,
  owner: Uint8Array | null,
): AesGcmParams {
  if (!is_inbound_bound_marker(enc_bytes[0])) return unbound_gcm(nonce_bytes);
  const owner_len = is_inbound_item_marker(enc_bytes[0])
    ? 2 * INBOUND_BOUND_OWNER_LEN
    : INBOUND_BOUND_OWNER_LEN;

  if (!owner || owner.length !== owner_len) {
    throw new Error("bound inbound envelope needs its owner");
  }

  return {
    name: "AES-GCM",
    iv: nonce_bytes,
    additionalData: inbound_bound_aad(enc_bytes, header_len, owner),
  };
}

function concat_bytes(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((sum, part) => sum + part.length, 0));
  let offset = 0;

  for (const part of parts) {
    out.set(part, offset);
    offset += part.length;
  }

  return out;
}

function jwk_coordinate(value: unknown): Uint8Array {
  if (typeof value !== "string") throw new Error("identity key lacks a point");
  const bytes = base64_to_array(value.replace(/-/g, "+").replace(/_/g, "/"));

  if (bytes.length !== 32) throw new Error("identity key point is malformed");

  return bytes;
}

async function pq_transcript_hkdf_input(
  ecdh_shared: ArrayBuffer,
  ml_kem_ss: Uint8Array,
  enc_bytes: Uint8Array,
  identity_key_jwk_str: string,
  pq_sk: Uint8Array,
  owner: Uint8Array,
): Promise<{ ikm: Uint8Array; salt: Uint8Array; info: Uint8Array }> {
  if (pq_sk.length !== ML_KEM_768_SECRET_KEY_LEN) {
    throw new Error("pq identity secret is malformed");
  }
  const jwk = complete_p256_private_jwk(
    JSON.parse(identity_key_jwk_str) as JsonWebKey,
  );
  const pq_public = pq_sk.subarray(
    ML_KEM_768_PUBLIC_KEY_OFFSET,
    ML_KEM_768_PUBLIC_KEY_OFFSET + ML_KEM_768_PUBLIC_KEY_LEN,
  );
  const pq_public_hash = new Uint8Array(
    await crypto.subtle.digest("SHA-256", pq_public),
  );

  return {
    ikm: concat_bytes([
      ml_kem_ss.subarray(0, 32),
      new Uint8Array(ecdh_shared),
      enc_bytes.subarray(
        1 + INBOUND_ECIES_EPH_KEY_LEN,
        1 + INBOUND_ECIES_EPH_KEY_LEN + INBOUND_ML_KEM_CT_LEN,
      ),
      enc_bytes.subarray(1, 1 + INBOUND_ECIES_EPH_KEY_LEN),
      new Uint8Array([0x04]),
      jwk_coordinate(jwk.x),
      jwk_coordinate(jwk.y),
      pq_public_hash,
    ]),
    salt: INBOUND_PQ_TRANSCRIPT_LABEL,
    info: concat_bytes([
      INBOUND_PQ_TRANSCRIPT_LABEL,
      owner.subarray(0, INBOUND_BOUND_OWNER_LEN),
    ]),
  };
}

async function derive_pq_hybrid_aes_key(
  ikm: Uint8Array,
  salt: Uint8Array,
  info: Uint8Array,
): Promise<CryptoKey> {
  const hkdf_key = await crypto.subtle.importKey("raw", ikm, "HKDF", false, [
    "deriveKey",
  ]);

  zero_uint8_array(ikm);

  return crypto.subtle.deriveKey(
    {
      name: "HKDF",
      hash: "SHA-256",
      salt,
      info,
    },
    hkdf_key,
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

export async function decrypt_inbound_ecies(
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  identity_key_jwk_str: string,
  decompress: boolean,
  owner: Uint8Array | null = null,
): Promise<Uint8Array | null> {
  try {
    const bound = is_inbound_bound_marker(enc_bytes[0]);
    const gcm_params = inbound_gcm_params(
      enc_bytes,
      nonce_bytes,
      INBOUND_ECIES_EPH_KEY_LEN,
      owner,
    );
    const eph_pub_raw = enc_bytes.slice(1, 1 + INBOUND_ECIES_EPH_KEY_LEN);
    const ciphertext = enc_bytes.slice(1 + INBOUND_ECIES_EPH_KEY_LEN);
    const identity_private =
      await import_inbound_identity_private(identity_key_jwk_str);
    const eph_public = await import_ke_public_key(eph_pub_raw);
    const shared_bits = await compute_agreement_bits(
      identity_private,
      eph_public,
    );
    const aes_key = await derive_aes_key_from_bytes(
      shared_bits,
      new Uint8Array(0),
      bound ? INBOUND_ECIES_BOUND_INFO : INBOUND_ECIES_INFO,
    );
    const decrypted = await crypto.subtle.decrypt(
      gcm_params,
      aes_key,
      ciphertext,
    );
    const plain = new Uint8Array(decrypted);

    return decompress ? await decompress_zlib(plain) : plain;
  } catch {
    return null;
  }
}

type OpenedPqSecrets = Map<string, Uint8Array>;

function open_pq_secret(
  ml_kem_ct: Uint8Array,
  pq_identity_secret_b64: string,
  opened: OpenedPqSecrets,
): Uint8Array {
  const held = opened.get(pq_identity_secret_b64);

  if (held) return held.slice();

  const shared = ml_kem768.decapsulate(
    ml_kem_ct,
    base64_to_array(pq_identity_secret_b64),
  );

  opened.set(pq_identity_secret_b64, shared);

  return shared.slice();
}

export async function decrypt_inbound_pq_hybrid(
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  identity_key_jwk_str: string,
  pq_identity_secret_b64: string,
  owner: Uint8Array | null = null,
  opened: OpenedPqSecrets = new Map(),
): Promise<Uint8Array | null> {
  try {
    const bound = is_inbound_bound_marker(enc_bytes[0]);
    const gcm_params = inbound_gcm_params(
      enc_bytes,
      nonce_bytes,
      INBOUND_ECIES_EPH_KEY_LEN + INBOUND_ML_KEM_CT_LEN,
      owner,
    );
    const eph_pub_raw = enc_bytes.slice(1, 1 + INBOUND_ECIES_EPH_KEY_LEN);
    const ml_kem_ct = enc_bytes.slice(
      1 + INBOUND_ECIES_EPH_KEY_LEN,
      1 + INBOUND_ECIES_EPH_KEY_LEN + INBOUND_ML_KEM_CT_LEN,
    );
    const ciphertext = enc_bytes.slice(
      1 + INBOUND_ECIES_EPH_KEY_LEN + INBOUND_ML_KEM_CT_LEN,
    );

    const identity_private =
      await import_inbound_identity_private(identity_key_jwk_str);
    const eph_public = await import_ke_public_key(eph_pub_raw);
    const ecdh_shared = await compute_agreement_bits(
      identity_private,
      eph_public,
    );

    const ml_kem_ss = open_pq_secret(ml_kem_ct, pq_identity_secret_b64, opened);

    const hkdf_input =
      is_inbound_transcript_marker(enc_bytes[0]) && owner
        ? await pq_transcript_hkdf_input(
            ecdh_shared,
            ml_kem_ss,
            enc_bytes,
            identity_key_jwk_str,
            base64_to_array(pq_identity_secret_b64),
            owner,
          )
        : {
            ikm: concat_bytes([
              new Uint8Array(ecdh_shared),
              ml_kem_ss.slice(0, 32),
            ]),
            salt: new Uint8Array(0),
            info: bound ? INBOUND_PQ_HYBRID_BOUND_INFO : INBOUND_PQ_HYBRID_INFO,
          };

    zero_uint8_array(ml_kem_ss);

    const aes_key = await derive_pq_hybrid_aes_key(
      hkdf_input.ikm,
      hkdf_input.salt,
      hkdf_input.info,
    );

    const decrypted = await crypto.subtle.decrypt(
      gcm_params,
      aes_key,
      ciphertext,
    );

    return decompress_zlib(new Uint8Array(decrypted));
  } catch {
    return null;
  }
}

interface InboundRatchetKeySet {
  ecdh: string;
  pq_secret?: string;
  pq_seed?: string;
}

async function secret_from_seed(seed: string): Promise<string | undefined> {
  const cache_id = await inbound_key_cache_id("inbound-pq-seed", seed);

  return with_cached_envelope_key(cache_id, async () => {
    const seed_bytes = base64_to_array(seed);

    try {
      return ml_kem768.keygen(seed_bytes).secretKey;
    } finally {
      zero_uint8_array(seed_bytes);
    }
  })
    .then((secret) => {
      const text = array_to_base64(secret);

      zero_uint8_array(secret);

      return text;
    })
    .catch(() => undefined);
}

async function resolve_inbound_pq(
  key_set: InboundRatchetKeySet,
): Promise<string[]> {
  const derived = key_set.pq_seed
    ? await secret_from_seed(key_set.pq_seed)
    : undefined;

  return [...new Set([key_set.pq_secret, derived])].filter(
    (secret): secret is string => !!secret,
  );
}

function collect_inbound_ratchet_key_sets(
  vault: EncryptedVault,
): InboundRatchetKeySet[] {
  const key_sets: InboundRatchetKeySet[] = [];

  if (vault.ratchet_identity_key) {
    key_sets.push({
      ecdh: vault.ratchet_identity_key,
      pq_secret: vault.ratchet_pq_identity_key,
      pq_seed: vault.ratchet_pq_identity_seed,
    });
  }
  for (const prev of vault.ratchet_previous_keys ?? []) {
    if (
      prev.ratchet_identity_key ||
      prev.ratchet_pq_identity_key ||
      prev.ratchet_pq_identity_seed
    ) {
      key_sets.push({
        ecdh: prev.ratchet_identity_key ?? "",
        pq_secret: prev.ratchet_pq_identity_key,
        pq_seed: prev.ratchet_pq_identity_seed,
      });
    }
  }

  return key_sets;
}

function inbound_key_set_fingerprint(key_set: InboundRatchetKeySet): string {
  return `${key_set.ecdh}|${key_set.pq_secret ?? ""}|${key_set.pq_seed ?? ""}`;
}

async function decrypt_inbound_with_key_sets(
  key_sets: InboundRatchetKeySet[],
  marker: number,
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  owner: Uint8Array | null,
): Promise<Uint8Array | null> {
  const opened: OpenedPqSecrets = new Map();

  try {
    return await try_inbound_key_sets(
      key_sets,
      marker,
      enc_bytes,
      nonce_bytes,
      owner,
      opened,
    );
  } finally {
    opened.forEach(zero_uint8_array);
    opened.clear();
  }
}

async function try_inbound_key_sets(
  key_sets: InboundRatchetKeySet[],
  marker: number,
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  owner: Uint8Array | null,
  opened: OpenedPqSecrets,
): Promise<Uint8Array | null> {
  const is_pq = is_inbound_pq_marker(marker);

  for (const key_set of key_sets) {
    if (!key_set.ecdh) continue;

    let plain: Uint8Array | null = null;

    if (is_pq) {
      for (const pq of await resolve_inbound_pq(key_set)) {
        plain ??= await decrypt_inbound_pq_hybrid(
          enc_bytes,
          nonce_bytes,
          key_set.ecdh,
          pq,
          owner,
          opened,
        );
      }
    } else if (
      marker === INBOUND_ECIES_COMPRESSED_MARKER ||
      marker === INBOUND_ECIES_BOUND_MARKER ||
      marker === INBOUND_ECIES_ITEM_MARKER
    ) {
      plain = await decrypt_inbound_ecies(
        enc_bytes,
        nonce_bytes,
        key_set.ecdh,
        true,
        owner,
      );
    } else if (marker === INBOUND_ECIES_MARKER) {
      plain = await decrypt_inbound_ecies(
        enc_bytes,
        nonce_bytes,
        key_set.ecdh,
        false,
      );
    }

    if (plain) return plain;
  }

  if (!is_pq) return null;

  return decrypt_inbound_hybrid_across_key_sets(
    key_sets,
    enc_bytes,
    nonce_bytes,
    owner,
    opened,
  );
}

async function decrypt_inbound_hybrid_across_key_sets(
  key_sets: InboundRatchetKeySet[],
  enc_bytes: Uint8Array,
  nonce_bytes: Uint8Array,
  owner: Uint8Array | null,
  opened: OpenedPqSecrets,
): Promise<Uint8Array | null> {
  const own_secrets = await Promise.all(key_sets.map(resolve_inbound_pq));

  const tried = new Set<string>();

  key_sets.forEach((key_set, index) => {
    own_secrets[index].forEach((own) => tried.add(`${key_set.ecdh}|${own}`));
  });

  for (const key_set of key_sets) {
    if (!key_set.ecdh) continue;

    for (const pq of own_secrets.flat()) {
      const pair = `${key_set.ecdh}|${pq}`;

      if (tried.has(pair)) continue;
      tried.add(pair);

      const plain = await decrypt_inbound_pq_hybrid(
        enc_bytes,
        nonce_bytes,
        key_set.ecdh,
        pq,
        owner,
        opened,
      );

      if (plain) return plain;
    }
  }

  return null;
}

async function resolve_inbound_owner(
  marker: number,
  mail_item_id: string | undefined,
): Promise<Uint8Array | null> {
  if (!is_inbound_bound_marker(marker)) return null;

  try {
    const account = await get_current_account();
    const owner = inbound_owner_bytes(account?.user?.id);

    if (!owner || !is_inbound_item_marker(marker)) return owner;

    const item = inbound_owner_bytes(mail_item_id);

    return item ? concat_bytes([owner, item]) : null;
  } catch {
    return null;
  }
}

export async function can_open_inbound_envelope(
  encrypted_envelope: string,
  envelope_nonce: string,
  vault: EncryptedVault,
  mail_item_id: string,
): Promise<boolean> {
  try {
    const enc_bytes = base64_to_array(encrypted_envelope);
    const nonce_bytes = base64_to_array(envelope_nonce);
    const marker = enc_bytes[0];
    const minimum_length =
      1 +
      INBOUND_ECIES_EPH_KEY_LEN +
      (is_inbound_pq_marker(marker) ? INBOUND_ML_KEM_CT_LEN : 0);

    if (!is_inbound_marker(marker) || enc_bytes.length <= minimum_length) {
      return false;
    }

    const owner = await resolve_inbound_owner(marker, mail_item_id);

    if (is_inbound_bound_marker(marker) && !owner) return false;

    const opens_with = async (candidate: EncryptedVault): Promise<boolean> => {
      const plain = await decrypt_inbound_with_key_sets(
        collect_inbound_ratchet_key_sets(candidate),
        marker,
        enc_bytes,
        nonce_bytes,
        owner,
      );

      if (!plain) return false;
      zero_uint8_array(plain);

      return true;
    };

    if (await opens_with(vault)) return true;

    const refreshed = await fetch_refreshed_vault();

    return !!refreshed && (await opens_with(refreshed.vault));
  } catch {
    return false;
  }
}

function collect_envelope_identity_keys(vault: EncryptedVault): string[] {
  return vault_identity_key_materials(vault);
}

const PLAINTEXT_TRUST_CLAIMS = [
  "attachment_keys",
  "sender_verified",
  "sender_verified_domain",
  "sender_aligned",
] as const;

function drop_plaintext_trust_claims<Envelope>(envelope: Envelope): Envelope {
  if (envelope && typeof envelope === "object") {
    for (const claim of PLAINTEXT_TRUST_CLAIMS) {
      delete (envelope as Record<string, unknown>)[claim];
    }
  }

  return envelope;
}

export async function decrypt_mail_envelope<T = DecryptedEnvelope>(
  encrypted_envelope: string,
  envelope_nonce: string,
  mail_item_id?: string,
): Promise<T | null> {
  const binding = { unbound: false };
  const opened = await open_mail_envelope<T>(
    encrypted_envelope,
    envelope_nonce,
    mail_item_id,
    binding,
  );

  if (!opened) return opened;
  if (is_legacy_unverified(opened)) {
    if (!settle_server_derivable_body(mail_item_id)) return null;
    binding.unbound ||= created_after_item_floor(mail_item_id);
  }

  record_sent_file_list(mail_item_id, opened);

  return settle_envelope_binding(opened, binding.unbound);
}

async function open_mail_envelope<T>(
  encrypted_envelope: string,
  envelope_nonce: string,
  mail_item_id: string | undefined,
  binding: { unbound: boolean },
): Promise<T | null> {
  const nonce_bytes = envelope_nonce
    ? base64_to_array(envelope_nonce)
    : new Uint8Array(0);

  if (nonce_bytes.length === 0) {
    try {
      const encrypted_bytes = base64_to_array(encrypted_envelope);
      const text = new TextDecoder().decode(encrypted_bytes);

      if (!text.startsWith("-----BEGIN PGP")) {
        if (!settle_server_readable_body(text, mail_item_id)) return null;
        binding.unbound = created_after_item_floor(mail_item_id);

        const parsed_obj = drop_plaintext_trust_claims(
          drop_sender_verification(
            drop_sent_encryption_evidence(JSON.parse(text)),
          ),
        );

        return normalize_parsed_envelope(parsed_obj) as T;
      }

      let vault = get_vault_from_memory();
      let pass = get_passphrase_from_memory();

      if (!vault || !pass) {
        await wait_for_keys_ready();
        vault = get_vault_from_memory();
        pass = get_passphrase_from_memory();
      }

      if (vault?.identity_key && pass) {
        settle_server_readable_body(text, mail_item_id);
        binding.unbound = created_after_item_floor(mail_item_id);

        const passphrase = pass;
        const decrypt_pgp_envelope = async (
          envelope_keys: string[],
          use_external_keys = false,
          before_settling?: () => Promise<unknown>,
        ): Promise<T> => {
          const first_pass = await decrypt_pgp_verifiable_parallel(
            text,
            envelope_keys,
            passphrase,
            use_external_keys,
          );

          try {
            await before_settling?.();

            return await settle_pgp_envelope(first_pass, envelope_keys);
          } finally {
            first_pass.release();
          }
        };
        const settle_pgp_envelope = async (
          first_pass: verifiable_decrypted_message,
          envelope_keys: string[],
        ): Promise<T> => {
          const parsed = normalize_parsed_envelope(
            drop_sender_verification(JSON.parse(first_pass.plaintext)),
          ) as T & { from?: { email?: string }; sender_verification?: string };

          if (first_pass.has_signature && parsed?.from?.email) {
            const sender_keys = await resolve_inline_pgp_sender_keys(
              parsed.from.email,
            );

            if (sender_keys.length > 0) {
              const sender_email = parsed.from.email;
              const is_own_signature = own_signature_check(
                envelope_keys,
                async (keys) => (await first_pass.verify(keys)).verification,
              );
              const verification = await verify_with_sender_key_history(
                sender_email,
                sender_keys,
                async (keys) => (await first_pass.verify(keys)).verification,
                is_own_signature,
              );

              parsed.sender_verification = await settle_sender_verification(
                sender_email,
                sender_keys,
                verification,
                is_own_signature,
              );
            } else {
              parsed.sender_verification = "no_keys";
            }
          } else if (first_pass.has_signature) {
            parsed.sender_verification = "no_keys";
          } else if (is_internal_email(parsed?.from?.email ?? "")) {
            parsed.sender_verification = "unsigned";
          }

          if (has_sent_encryption_evidence(parsed)) {
            const own_keys = first_pass.has_signature
              ? await derive_public_keys_from_private(envelope_keys)
              : [];
            const self_signed =
              own_keys.length > 0 &&
              (await first_pass.verify(own_keys)).verification === "verified";

            if (!self_signed) drop_sent_encryption_evidence(parsed);
          }

          if (is_legacy_unverified(parsed)) {
            parsed.sender_verification = "unsigned";
            drop_sent_encryption_evidence(parsed);
          }

          register_envelope_attachment_keys(mail_item_id, parsed);

          return parsed as T;
        };

        const envelope_keys = collect_envelope_identity_keys(vault);

        await load_openpgp();
        await settle_external_pgp_key_load();

        try {
          return await decrypt_pgp_envelope(envelope_keys, true);
        } catch (pgp_error) {
          const refreshed = await fetch_refreshed_vault();

          if (refreshed) {
            const tried = new Set(envelope_keys);
            const refreshed_keys = collect_envelope_identity_keys(
              refreshed.vault,
            ).filter((key) => !tried.has(key));

            if (refreshed_keys.length > 0) {
              return await decrypt_pgp_envelope(refreshed_keys, false, () =>
                adopt_refreshed_vault(refreshed),
              );
            }
          }

          throw pgp_error;
        }
      }

      return null;
    } catch (error) {
      if (is_crypto_module_load_error(error)) throw error;
      note_if_transient_error(error);

      if (import.meta.env.DEV) console.error(error);

      return null;
    }
  }

  if (!get_passphrase_from_memory()) {
    await wait_for_keys_ready();
  }

  if (is_stored_envelope_sentinel(nonce_bytes)) {
    const stored = settle_legacy_unverified(
      drop_sender_verification(
        await open_stored_envelope<T>(
          encrypted_envelope,
          nonce_bytes,
          get_vault_from_memory(),
          mail_item_id,
        ),
      ),
    );

    register_envelope_attachment_keys(mail_item_id, stored);

    return stored;
  }

  const passphrase_bytes = get_passphrase_bytes();

  if (!passphrase_bytes) return null;

  try {
    if (nonce_bytes.length === 1 && nonce_bytes[0] === 1) {
      const result = await decrypt_envelope_with_bytes<T>(
        encrypted_envelope,
        passphrase_bytes,
      );

      zero_uint8_array(passphrase_bytes);

      const legacy = settle_legacy_unverified(drop_sender_verification(result));

      register_envelope_attachment_keys(mail_item_id, legacy);

      return legacy;
    }

    zero_uint8_array(passphrase_bytes);

    let vault = get_vault_from_memory();
    let recovered_vault_source: RefreshedVault | null = null;

    if (!vault) {
      recovered_vault_source = await fetch_refreshed_vault();
      vault = recovered_vault_source?.vault ?? null;
    }

    if (!vault) return null;

    const adopt_recovered_vault_source = async () => {
      if (recovered_vault_source) {
        await adopt_refreshed_vault(recovered_vault_source);
      }
    };

    const enc_bytes = base64_to_array(encrypted_envelope);

    const marker = enc_bytes[0];
    const inbound_owner = await resolve_inbound_owner(marker, mail_item_id);
    const is_ecies_marker =
      is_inbound_marker(marker) &&
      (!is_inbound_bound_marker(marker) || inbound_owner !== null);
    const minimum_marker_length = is_inbound_pq_marker(marker)
      ? 1 + INBOUND_ECIES_EPH_KEY_LEN + INBOUND_ML_KEM_CT_LEN
      : 1 + INBOUND_ECIES_EPH_KEY_LEN;

    if (is_ecies_marker && enc_bytes.length > minimum_marker_length) {
      const ratchet_key_sets = collect_inbound_ratchet_key_sets(vault);
      let plain = await decrypt_inbound_with_key_sets(
        ratchet_key_sets,
        marker,
        enc_bytes,
        nonce_bytes,
        inbound_owner,
      );

      if (!plain) {
        const refreshed = await fetch_refreshed_vault();

        if (refreshed) {
          const tried = new Set(
            ratchet_key_sets.map(inbound_key_set_fingerprint),
          );
          const refreshed_key_sets = collect_inbound_ratchet_key_sets(
            refreshed.vault,
          ).filter(
            (key_set) => !tried.has(inbound_key_set_fingerprint(key_set)),
          );

          if (refreshed_key_sets.length > 0) {
            plain = await decrypt_inbound_with_key_sets(
              refreshed_key_sets,
              marker,
              enc_bytes,
              nonce_bytes,
              inbound_owner,
            );

            if (plain) await adopt_refreshed_vault(refreshed);
          }
        }
      }

      if (plain) {
        await adopt_recovered_vault_source();

        const parsed_obj = drop_sender_verification(
          drop_sent_encryption_evidence(
            JSON.parse(new TextDecoder().decode(plain)),
          ),
        );

        await settle_inbound_floor(marker, mail_item_id);
        binding.unbound = opened_below_item_floor(marker, mail_item_id);

        register_envelope_attachment_keys(mail_item_id, parsed_obj);

        return normalize_parsed_envelope(parsed_obj) as T;
      }
    }

    const finalize_envelope = (plaintext: ArrayBuffer): T => {
      const parsed = settle_legacy_unverified(
        drop_sender_verification(
          JSON.parse(new TextDecoder().decode(plaintext)),
        ),
      );

      register_envelope_attachment_keys(mail_item_id, parsed);

      return normalize_parsed_envelope(parsed) as T;
    };

    const try_identity_keys = async (
      identity_keys: string[],
    ): Promise<T | null> => {
      for (const identity_key of identity_keys) {
        const decrypted = await decrypt_envelope_with_identity_key(
          identity_key,
          enc_bytes,
          nonce_bytes,
          finalize_envelope,
        );

        if (decrypted) return decrypted;
      }

      return null;
    };

    const identity_keys = collect_envelope_identity_keys(vault);
    const from_identity =
      identity_keys.length > 0 ? await try_identity_keys(identity_keys) : null;

    if (from_identity) {
      await adopt_recovered_vault_source();

      return from_identity;
    }

    const refreshed = await fetch_refreshed_vault();

    if (refreshed) {
      const tried = new Set(identity_keys);
      const refreshed_identity_keys = collect_envelope_identity_keys(
        refreshed.vault,
      ).filter((key) => !tried.has(key));

      if (refreshed_identity_keys.length > 0) {
        const healed = await try_identity_keys(refreshed_identity_keys);

        if (healed) {
          await adopt_refreshed_vault(refreshed);

          return healed;
        }
      }
    }

    const { recover_identity_texts_from_history } =
      await import("@/services/crypto/vault_key_recovery");
    const recovered_texts = await recover_identity_texts_from_history();

    if (recovered_texts.length > 0) {
      const recovered = await try_identity_keys(recovered_texts);

      if (recovered) return recovered;
    }

    const legacy_plaintext = await decrypt_legacy_ios_mail_envelope(
      enc_bytes,
      nonce_bytes,
    );

    if (legacy_plaintext) {
      await adopt_recovered_vault_source();

      return drop_sent_encryption_evidence(finalize_envelope(legacy_plaintext));
    }

    return null;
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);
    zero_uint8_array(passphrase_bytes);
    note_if_transient_error(error);

    return null;
  }
}
