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
import type { Key, PrivateKey } from "openpgp";

import {
  list_compact_public_keys,
  put_compact_public_key,
} from "@/services/api/key_rotation";
import { ignore_error } from "@/lib/ignore_error";
import {
  get_raw_passphrase_from_memory,
  get_vault_from_memory,
  on_keys_ready,
  on_vault_cleared,
} from "@/services/crypto/memory_key_store";
import { on_account_keys_added } from "@/services/crypto/account_key_events";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import {
  capture_publish_owner,
  publish_owner_is_current,
} from "@/services/crypto/publish_owner";
import { decrypt_private_key_for_session } from "@/services/crypto/session_secret";

export const COMPACT_KEY_USER_ID = "Aster Mail key";
export const COMPACT_KEY_RETRY_DELAYS_MS = [60_000, 300_000, 1_800_000];
export const COMPACT_KEY_START_DELAY_MS = 10_000;

const COPIED_TERMS = [
  "keyFlags",
  "keyExpirationTime",
  "keyNeverExpires",
  "preferredSymmetricAlgorithms",
  "preferredHashAlgorithms",
  "preferredCompressionAlgorithms",
  "preferredCipherSuites",
  "features",
] as const;

function is_revoked(key: Key): boolean {
  if (key.revocationSignatures.length > 0) return true;

  const flagged = key.users.filter((user) =>
    user.selfCertifications.some(
      (signature) =>
        (signature as unknown as { isPrimaryUserID?: boolean | null })
          .isPrimaryUserID === true,
    ),
  );

  return (flagged.length > 0 ? flagged : key.users).some(
    (user) => user.revocationSignatures.length > 0,
  );
}

type CopyableSignature = Record<(typeof COPIED_TERMS)[number], unknown> & {
  created: Date | null;
  signatureType: number;
  publicKeyAlgorithm: number;
  hashAlgorithm: number;
  sign: (
    key: unknown,
    data: unknown,
    date: Date,
    detached: boolean,
    config: unknown,
  ) => Promise<void>;
};

type Writable<T> = { -readonly [K in keyof T]: T[K] };

export async function build_compact_public_key(
  published_armored: string,
  private_key: PrivateKey,
): Promise<string> {
  const openpgp = await load_openpgp();
  const copy = await openpgp.readKey({ armoredKey: published_armored });

  if (copy.getFingerprint() !== private_key.getFingerprint()) {
    throw new Error("compact key source mismatch");
  }
  if (is_revoked(copy)) throw new Error("compact key source is revoked");

  const primary = await copy.getPrimaryUser(null as unknown as Date);
  const source = primary.selfCertification as unknown as CopyableSignature;

  if (!source.created) throw new Error("compact key source is unsigned");

  const user_id = openpgp.UserIDPacket.fromObject({
    name: COMPACT_KEY_USER_ID,
  });
  const signature =
    new openpgp.SignaturePacket() as unknown as CopyableSignature;

  signature.signatureType = openpgp.enums.signature.certPositive;
  signature.publicKeyAlgorithm = private_key.keyPacket.algorithm as number;
  signature.hashAlgorithm = openpgp.enums.hash.sha256;
  for (const term of COPIED_TERMS) signature[term] = source[term];

  await signature.sign(
    private_key.keyPacket,
    { userID: user_id, key: private_key.keyPacket },
    source.created,
    false,
    openpgp.config,
  );

  const user = copy.users[0] as unknown as Writable<
    (typeof copy.users)[number]
  >;

  user.userID = user_id;
  user.userAttribute = null;
  user.selfCertifications = [
    signature as unknown as (typeof user.selfCertifications)[number],
  ];
  user.otherCertifications = [];
  user.revocationSignatures = [];
  copy.users = [user as unknown as (typeof copy.users)[number]];
  (copy as unknown as { directSignatures: unknown[] }).directSignatures = [];

  return copy.armor();
}

async function unlock_matching_key(
  fingerprint: string,
  passphrase: string,
): Promise<PrivateKey | null> {
  const openpgp = await load_openpgp();
  const vault = get_vault_from_memory();

  if (!vault) return null;

  const candidates = [
    vault.identity_key,
    ...(vault.previous_keys ?? []),
    ...(vault.legacy_identity_keys ?? []),
  ];

  for (const armored of candidates) {
    if (!armored?.trimStart().startsWith("-----BEGIN PGP PRIVATE KEY")) {
      continue;
    }

    try {
      const key = await openpgp.readPrivateKey({ armoredKey: armored });

      if (key.getFingerprint().toLowerCase() !== fingerprint.toLowerCase()) {
        continue;
      }

      return key.isDecrypted()
        ? key
        : await decrypt_private_key_for_session(key, passphrase);
    } catch (caught) {
      ignore_error("services/crypto/compact_public_key:unlock", caught);
    }
  }

  return null;
}

export async function upload_compact_public_keys(): Promise<boolean> {
  try {
    const owner = capture_publish_owner();
    const passphrase = get_raw_passphrase_from_memory();

    if (!owner || !passphrase || !get_vault_from_memory()) return false;

    const listed = await list_compact_public_keys();

    if (!listed.data) return false;

    let is_complete = true;

    for (const entry of listed.data.keys) {
      if (entry.has_copy) continue;

      try {
        const key = await unlock_matching_key(entry.fingerprint, passphrase);

        if (!key) continue;

        const copy = await build_compact_public_key(entry.public_key, key);

        if (!(await publish_owner_is_current(owner))) return false;

        const stored = await put_compact_public_key(entry.fingerprint, copy);

        if (!stored.data?.stored) is_complete = false;
      } catch (caught) {
        ignore_error("services/crypto/compact_public_key:upload", caught);
        is_complete = false;
      }
    }

    return is_complete;
  } catch (caught) {
    ignore_error("services/crypto/compact_public_key:list", caught);

    return false;
  }
}

let pending_timer: ReturnType<typeof setTimeout> | null = null;
let attempts = 0;
let is_watching = false;

function cancel_pending(): void {
  if (pending_timer !== null) clearTimeout(pending_timer);
  pending_timer = null;
}

function arm(delay: number): void {
  cancel_pending();
  pending_timer = setTimeout(() => {
    pending_timer = null;
    void upload_compact_public_keys().then((is_complete) => {
      if (is_complete || !is_watching || pending_timer !== null) return;

      const retry_delay = COMPACT_KEY_RETRY_DELAYS_MS[attempts];

      if (retry_delay === undefined) return;

      attempts += 1;
      arm(retry_delay);
    });
  }, delay);
}

export function schedule_compact_public_keys(): void {
  if (!is_watching) return;

  attempts = 0;
  arm(COMPACT_KEY_START_DELAY_MS);
}

export function watch_compact_public_keys(): () => void {
  is_watching = true;

  const stops = [
    on_vault_cleared(cancel_pending),
    on_keys_ready(schedule_compact_public_keys),
    on_account_keys_added(schedule_compact_public_keys),
  ];

  return () => {
    is_watching = false;
    cancel_pending();
    stops.forEach((stop) => stop());
  };
}
