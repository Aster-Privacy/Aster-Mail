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
import type { EncryptedVault } from "../key_manager";

import { has_revision, open_record } from "../preference_record";
import {
  accept_preferences_snapshot,
  may_initialize_preferences,
  requires_revision,
} from "../preference_checkpoint";
import { is_usable_identity_key } from "../identity_key_required";
import { get_account_data_crypto_keys } from "../legacy_keks";
import { array_to_base64, base64_to_array } from "../base64";

import {
  derive_hmac_key,
  re_encrypt_collection,
  re_encrypt_identity_scoped_setting,
} from "./key_helpers";

import { api_client } from "@/services/api/client";
import {
  reseal_recovery_email,
  type RecoveryEmailResealOutcome,
} from "@/services/api/recovery_email";
import type {} from "@/services/api/signatures";
import type {} from "@/services/api/templates";
import type {} from "@/services/api/blocked_senders";
import type {} from "@/services/api/allowed_senders";
import {
  derive_preferences_key_raw,
  prepare_preferences_payload,
} from "@/services/api/preferences";

async function import_preferences_key(
  identity_key: string,
): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    await derive_preferences_key_raw(identity_key),
    { name: "AES-GCM", length: 256 },
    false,
    ["decrypt"],
  );
}

async function open_preferences(
  key: CryptoKey,
  ciphertext: Uint8Array,
  iv: Uint8Array,
  account: string | null,
  version: number | undefined,
): Promise<ArrayBuffer | null> {
  try {
    if (has_revision(ciphertext))
      return await open_record([key], iv, ciphertext, account, version);

    return await crypto.subtle.decrypt(
      { name: "AES-GCM", iv },
      key,
      ciphertext,
    );
  } catch {
    return null;
  }
}

export async function re_encrypt_preferences(
  old_identity_key: string,
  new_identity_key: string,
  vault: EncryptedVault,
): Promise<boolean> {
  if (old_identity_key === new_identity_key) return true;

  try {
    const account = api_client.get_expected_user_id?.() ?? null;
    const resp = await api_client.get<{
      preferences_version?: number;
      encrypted_preferences: string | null;
      preferences_nonce: string | null;
    }>("/settings/v1/preferences", { skip_cache: true });

    if (resp.error) return false;
    if (!resp.data) return may_initialize_preferences(account);

    const { encrypted_preferences, preferences_nonce } = resp.data;

    if (!encrypted_preferences || !preferences_nonce)
      return may_initialize_preferences(account);
    const version = resp.data.preferences_version;

    const ciphertext = base64_to_array(encrypted_preferences);
    const iv = base64_to_array(preferences_nonce);
    const bound = has_revision(ciphertext);

    if (
      (!bound && requires_revision(account)) ||
      !is_usable_identity_key(old_identity_key) ||
      !is_usable_identity_key(new_identity_key)
    )
      return false;
    const opened = await open_preferences(
      await import_preferences_key(old_identity_key),
      ciphertext,
      iv,
      account,
      version,
    );

    if (!opened) {
      if (!bound) return true;
      await open_record(
        [
          await import_preferences_key(new_identity_key),
          ...get_account_data_crypto_keys("astermail-preferences-v1"),
        ],
        iv,
        ciphertext,
        account,
        version,
      );

      return (
        account === (api_client.get_expected_user_id?.() ?? null) &&
        (await accept_preferences_snapshot(
          account,
          version,
          encrypted_preferences,
        ))
      );
    }
    if (
      account !== (api_client.get_expected_user_id?.() ?? null) ||
      !(await accept_preferences_snapshot(
        account,
        version,
        encrypted_preferences,
      ))
    )
      return false;

    const preferences = JSON.parse(new TextDecoder().decode(opened));
    const new_vault = { ...vault, identity_key: new_identity_key };
    const payload = await prepare_preferences_payload(preferences, new_vault);

    if (
      !payload ||
      account !== (api_client.get_expected_user_id?.() ?? null) ||
      (account && payload.expected_version !== version)
    )
      return false;

    const saved = await api_client.put<{
      success?: boolean;
      preferences_version?: number;
    }>("/settings/v1/preferences", {
      expected_version: version,
      encrypted_preferences: payload.encrypted,
      preferences_nonce: payload.nonce,
    });

    return (
      !saved.error &&
      (!account ||
        (account === api_client.get_expected_user_id?.() &&
          saved.data?.success === true &&
          saved.data.preferences_version === (version ?? 0) + 1 &&
          (await accept_preferences_snapshot(
            account,
            saved.data.preferences_version,
            payload.encrypted,
          ))))
    );
  } catch {
    return false;
  }
}

export async function re_encrypt_recovery_email(
  old_identity_key: string,
  new_identity_key: string,
): Promise<RecoveryEmailResealOutcome> {
  if (old_identity_key === new_identity_key) return "done";

  return reseal_recovery_email(new_identity_key, [old_identity_key]);
}

export async function re_encrypt_onboarding_state(
  old_identity_key: string,
  new_identity_key: string,
): Promise<boolean> {
  return re_encrypt_identity_scoped_setting(
    "/core/v1/onboarding",
    "astermail-onboarding-v1",
    ["encrypted_state", "state_nonce"],
    old_identity_key,
    new_identity_key,
  );
}

export async function re_encrypt_dev_mode(
  old_identity_key: string,
  new_identity_key: string,
): Promise<boolean> {
  return re_encrypt_identity_scoped_setting(
    "/settings/v1/preferences/dev-mode",
    "astermail-devmode-v1",
    ["encrypted_dev_mode", "dev_mode_nonce"],
    old_identity_key,
    new_identity_key,
  );
}

export async function re_encrypt_external_accounts(
  old_aes: CryptoKey,
  new_aes: CryptoKey,
  new_raw: Uint8Array,
): Promise<boolean> {
  const resp = await api_client.get<{
    accounts: Array<{
      account_token: string;
      encrypted_account_data: string;
      account_data_nonce: string;
    }>;
    total: number;
  }>("/mail/v1/external_accounts");

  if (resp.error || !resp.data) return false;

  if (resp.data.accounts.length === 0) return true;

  const new_hmac = await derive_hmac_key(new_raw, "external-accounts-hmac-v1");

  return re_encrypt_collection(
    resp.data.accounts,
    [["encrypted_account_data", "account_data_nonce"]],
    old_aes,
    new_aes,
    async (account, patch) => {
      const encrypted = patch.encrypted_account_data;
      const nonce = patch.account_data_nonce;
      const combined = `${encrypted}:${nonce}:external-accounts-v1`;
      const hash_buf = await crypto.subtle.sign(
        "HMAC",
        new_hmac,
        new TextEncoder().encode(combined),
      );

      return api_client.put("/mail/v1/external_accounts/update", {
        account_token: account.account_token,
        encrypted_account_data: encrypted,
        account_data_nonce: nonce,
        integrity_hash: array_to_base64(new Uint8Array(hash_buf)),
      });
    },
  );
}
