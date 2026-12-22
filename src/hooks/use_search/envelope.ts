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

import type { DecryptedEnvelope } from "@/types/email";

import { is_server_sealed_envelope_marker } from "@/components/email/shared/envelope_markers";
import { vault_identity_key_materials } from "@/services/crypto/identity_key_materials";
import { reencrypt_mail_item_envelope } from "@/services/api/mail";
import {
  decrypt_envelope_with_bytes,
  decrypt_envelope_with_identity_key,
  base64_to_array,
  first_base64_byte,
} from "@/services/crypto/envelope";
import {
  get_passphrase_bytes,
  get_passphrase_from_memory,
  get_vault_from_memory,
  wait_for_keys_ready,
} from "@/services/crypto/memory_key_store";
import { decrypt_pgp_message_parallel } from "@/workers/pgp_decrypt_pool";
import {
  keys_added_by_recovery,
  recover_identity_texts_from_history,
  recover_pgp_keys_from_history,
} from "@/services/crypto/vault_key_recovery";
import {
  adopt_refreshed_vault,
  fetch_refreshed_vault,
} from "@/services/crypto/vault_refresh";
import { zero_uint8_array } from "@/services/crypto/secure_memory";
import {
  is_stored_envelope_sentinel,
  open_stored_envelope,
} from "@/services/crypto/stored_envelope_read";
import { encrypt_envelope_for_storage } from "@/services/crypto/stored_envelope_write";
import { register_envelope_attachment_keys } from "@/services/crypto/inbound_attachment_keys";
import { normalize_envelope_from } from "@/services/crypto/envelope_normalize";
import { decrypt_legacy_ios_mail_envelope } from "@/services/crypto/legacy_ios_envelope";
import { drop_sender_verification } from "@/services/crypto/sender_verification";
import { is_legacy_unverified } from "@/services/crypto/sent_encryption_evidence";

export async function try_decrypt_with_identity_key(
  encrypted: string | Uint8Array,
  nonce_bytes: Uint8Array,
  identity_key: string,
): Promise<DecryptedEnvelope | null> {
  return decrypt_envelope_with_identity_key(
    identity_key,
    typeof encrypted === "string" ? base64_to_array(encrypted) : encrypted,
    nonce_bytes,
    (plaintext) => {
      const parsed = JSON.parse(new TextDecoder().decode(plaintext));
      const from = normalize_envelope_from(parsed.from);

      if (from) parsed.from = from;

      return parsed;
    },
  );
}

export const legacy_migration_attempted = new Set<string>();
export let legacy_migration_inflight = 0;
export const LEGACY_MIGRATION_MAX_INFLIGHT = 4;
export const legacy_migration_queue: Array<() => void> = [];
export let legacy_migration_disabled = true;
let legacy_migration_succeeded = false;
export const LEGACY_MIGRATION_RETIRED_KEY = "aster_envelope_migrate_retired_v1";
let legacy_migration_retired = read_legacy_migration_retired();

function read_legacy_migration_retired(): boolean {
  try {
    return (
      globalThis.localStorage?.getItem(LEGACY_MIGRATION_RETIRED_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function persist_legacy_migration_retired(): void {
  try {
    globalThis.localStorage?.setItem(LEGACY_MIGRATION_RETIRED_KEY, "1");
  } catch {
    return;
  }
}

export function is_legacy_migration_retired(): boolean {
  return legacy_migration_retired;
}

export function reset_legacy_migration_state(): void {
  legacy_migration_attempted.clear();
  legacy_migration_queue.length = 0;
  legacy_migration_inflight = 0;
  legacy_migration_retired =
    legacy_migration_retired || read_legacy_migration_retired();
  legacy_migration_disabled = legacy_migration_retired;
  legacy_migration_succeeded = false;
}

function legacy_migration_slots(): number {
  return legacy_migration_succeeded ? LEGACY_MIGRATION_MAX_INFLIGHT : 1;
}

export function schedule_legacy_envelope_migration(
  item_id: string,
  item_type: string,
  envelope: DecryptedEnvelope,
): void {
  if (item_type !== "received") return;
  if (legacy_migration_retired || legacy_migration_disabled) return;
  if (legacy_migration_attempted.has(item_id)) return;

  const has_body =
    !!envelope.body_text || !!envelope.body_html || !!envelope.html_body;

  if (!has_body) return;

  legacy_migration_attempted.add(item_id);

  const identity_key = get_vault_from_memory()?.identity_key;
  const envelope_snapshot = JSON.stringify(envelope);

  const run = async () => {
    legacy_migration_inflight++;

    try {
      const vault = get_vault_from_memory();

      if (!vault?.identity_key || vault.identity_key !== identity_key) return;

      const snapshot = JSON.parse(envelope_snapshot) as DecryptedEnvelope;

      if (!snapshot.body_text && !snapshot.body_html && !snapshot.html_body) {
        return;
      }

      const { encrypted, nonce } = await encrypt_envelope_for_storage(
        snapshot,
        vault,
        item_id,
      );

      if (get_vault_from_memory()?.identity_key !== identity_key) return;

      const response = await reencrypt_mail_item_envelope(item_id, {
        encrypted_envelope: encrypted,
        envelope_nonce: nonce,
      });

      if (get_vault_from_memory()?.identity_key !== identity_key) return;

      if (response.status === 404 || response.status === 410) {
        legacy_migration_retired = true;
        legacy_migration_disabled = true;
        persist_legacy_migration_retired();
      } else if (response.data) legacy_migration_succeeded = true;
      else if (!legacy_migration_succeeded) legacy_migration_disabled = true;
    } catch {
      if (get_vault_from_memory()?.identity_key !== identity_key) return;
      if (!legacy_migration_succeeded) legacy_migration_disabled = true;
    } finally {
      if (legacy_migration_disabled) legacy_migration_queue.length = 0;

      legacy_migration_inflight--;

      while (
        legacy_migration_queue.length > 0 &&
        legacy_migration_inflight < legacy_migration_slots()
      ) {
        legacy_migration_queue.shift()?.();
      }
    }
  };

  if (legacy_migration_inflight < legacy_migration_slots()) {
    run();
  } else {
    legacy_migration_queue.push(run);
  }
}

export async function decrypt_envelope_for_search(
  encrypted: string,
  nonce: string,
  item_id: string,
  item_type: string,
): Promise<DecryptedEnvelope | null> {
  const opened = await open_search_envelope(
    encrypted,
    nonce,
    item_id,
    item_type,
  );

  if (opened && is_legacy_unverified(opened)) {
    const floor =
      await import("@/components/email/shared/inbound_envelope_floor");

    if (!floor.settle_server_derivable_body(item_id)) return null;
  }

  const envelope = drop_sender_verification(opened);

  register_envelope_attachment_keys(item_id, envelope);

  return envelope;
}

async function open_search_envelope(
  encrypted: string,
  nonce: string,
  item_id: string,
  item_type: string,
): Promise<DecryptedEnvelope | null> {
  const nonce_bytes = nonce ? base64_to_array(nonce) : new Uint8Array(0);

  if (nonce_bytes.length === 0) {
    try {
      const encrypted_bytes = base64_to_array(encrypted);
      const text = new TextDecoder().decode(encrypted_bytes);
      const floor =
        await import("@/components/email/shared/inbound_envelope_floor");

      if (!floor.settle_server_readable_body(text, item_id)) return null;

      if (!text.startsWith("-----BEGIN PGP")) {
        return drop_sender_verification(JSON.parse(text) as DecryptedEnvelope);
      }

      let vault = get_vault_from_memory();
      let pass = get_passphrase_from_memory();

      if (!vault?.identity_key || !pass) {
        await wait_for_keys_ready();
        vault = get_vault_from_memory();
        pass = get_passphrase_from_memory();
      }

      if (!vault?.identity_key || !pass) return null;

      const passphrase = pass;
      const decrypt_pgp_with_keys = async (keys: string[]) => {
        const decrypted = await decrypt_pgp_message_parallel(
          text,
          keys,
          passphrase,
        );

        return drop_sender_verification(
          JSON.parse(decrypted) as DecryptedEnvelope,
        );
      };
      const pgp_keys = [vault.identity_key, ...(vault.previous_keys ?? [])];

      try {
        return await decrypt_pgp_with_keys(pgp_keys);
      } catch (pgp_error) {
        const refreshed = await fetch_refreshed_vault();

        if (refreshed?.vault.identity_key) {
          const tried = new Set(pgp_keys);
          const refreshed_keys = [
            refreshed.vault.identity_key,
            ...(refreshed.vault.previous_keys ?? []),
          ].filter((key) => !tried.has(key));

          if (refreshed_keys.length > 0) {
            try {
              const healed = await decrypt_pgp_with_keys(refreshed_keys);

              await adopt_refreshed_vault(refreshed);

              return healed;
            } catch {
              pgp_keys.push(...refreshed_keys);
            }
          }
        }

        const recovered_keys = keys_added_by_recovery(
          await recover_pgp_keys_from_history().catch(() => null),
          pgp_keys,
        );

        if (recovered_keys.length > 0) {
          return await decrypt_pgp_with_keys(recovered_keys);
        }

        throw pgp_error;
      }
    } catch {
      return null;
    }
  }

  if (is_stored_envelope_sentinel(nonce_bytes)) {
    return open_stored_envelope<DecryptedEnvelope>(
      encrypted,
      nonce_bytes,
      get_vault_from_memory(),
      item_id,
    );
  }

  const passphrase = get_passphrase_bytes();

  if (!passphrase) return null;

  try {
    if (nonce_bytes.length === 1 && nonce_bytes[0] === 1) {
      const result = drop_sender_verification(
        await decrypt_envelope_with_bytes<DecryptedEnvelope>(
          encrypted,
          passphrase,
        ),
      );

      zero_uint8_array(passphrase);

      if (result)
        schedule_legacy_envelope_migration(item_id, item_type, result);

      return result;
    }

    zero_uint8_array(passphrase);

    const first_byte = first_base64_byte(encrypted);

    if (
      nonce_bytes.length === 12 &&
      is_server_sealed_envelope_marker(first_byte)
    ) {
      const { decrypt_mail_envelope } =
        await import("@/components/email/shared/decrypt_envelope");
      const ecies_result = await decrypt_mail_envelope<DecryptedEnvelope>(
        encrypted,
        nonce,
        item_id,
      );

      if (ecies_result) return ecies_result;
    }

    let vault = get_vault_from_memory();

    if (!vault?.identity_key) {
      await wait_for_keys_ready();
      vault = get_vault_from_memory();
    }

    const encrypted_bytes = base64_to_array(encrypted);

    const try_identity_keys = async (identity_keys: string[]) => {
      for (const identity_key of identity_keys) {
        const decrypted = await try_decrypt_with_identity_key(
          encrypted_bytes,
          nonce_bytes,
          identity_key,
        );

        if (decrypted) return decrypted;
      }

      return null;
    };

    const identity_keys = vault?.identity_key
      ? vault_identity_key_materials(vault)
      : [];
    const result = await try_identity_keys(identity_keys);

    if (result) return result;

    const refreshed = await fetch_refreshed_vault();

    if (refreshed) {
      const tried = new Set(identity_keys);
      const refreshed_keys = vault_identity_key_materials(
        refreshed.vault,
      ).filter((key) => !tried.has(key));

      if (refreshed_keys.length > 0) {
        const healed = await try_identity_keys(refreshed_keys);

        if (healed) {
          await adopt_refreshed_vault(refreshed);

          return healed;
        }
      }
    }

    const recovered_texts = await recover_identity_texts_from_history();

    if (recovered_texts.length > 0) {
      const recovered = await try_identity_keys(recovered_texts);

      if (recovered) return recovered;
    }

    const legacy_plaintext = await decrypt_legacy_ios_mail_envelope(
      encrypted_bytes,
      nonce_bytes,
    );

    if (legacy_plaintext) {
      const parsed = JSON.parse(new TextDecoder().decode(legacy_plaintext));
      const legacy_from = normalize_envelope_from(parsed.from);

      if (legacy_from) parsed.from = legacy_from;

      return parsed as DecryptedEnvelope;
    }

    return null;
  } catch {
    zero_uint8_array(passphrase);

    return null;
  }
}
