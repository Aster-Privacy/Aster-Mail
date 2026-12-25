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
import { api_client } from "../api/client";
import { get_current_account } from "../account_manager";

import { decrypt_vault, type EncryptedVault } from "./key_manager";
import {
  get_vault_account_epoch,
  get_vault_from_memory,
  get_passphrase_from_memory,
  is_vault_owned_by,
  on_vault_cleared,
  store_vault_in_memory,
} from "./memory_key_store";
import { read_own_identity_keys } from "./own_identity_keys";
import { carry_displaced_ratchet_keys } from "./ratchet_key_continuity";
import {
  accept_recovered_vault,
  server_reports_new_recovery,
  is_rolled_back_vault,
} from "./vault_generation";
import { hold_vault_open_floor } from "./vault_open_floor_check";
import { with_vault_write_lock } from "./vault_write_lock";
import {
  account_write_epoch,
  account_write_refused,
} from "./account_write_gate";

import { ignore_error } from "@/lib/ignore_error";

const REFRESH_COOLDOWN_MS = 5 * 60 * 1000;
const FAILURE_RETRY_MS = 30 * 1000;

export interface RefreshedVault {
  vault: EncryptedVault;
  encrypted_vault: string;
  vault_nonce: string;
  user_id: string;
}

export interface ServedVault {
  answered: boolean;
  refreshed: RefreshedVault | null;
}

const NO_SERVED_VAULT: ServedVault = { answered: false, refreshed: null };

let last_success_at = 0;
let last_failure_at = 0;
let last_result: RefreshedVault | null = null;
let adopted_encrypted_vault: string | null = null;
let in_flight: Promise<RefreshedVault | null> | null = null;
let own_key_failure_at = 0;
let own_key_in_flight: Promise<ServedVault> | null = null;
let own_key_epoch: number | null = null;
let refresh_round = 0;
let forgets_on_clear = false;

export type OwnKeyAdoption = "adopted" | "settled" | "interrupted";

export function reset_own_key_fetch_state(): void {
  own_key_failure_at = 0;
  own_key_in_flight = null;
  own_key_epoch = null;
}

export function reset_vault_refresh_state(): void {
  last_success_at = 0;
  last_failure_at = 0;
  last_result = null;
  adopted_encrypted_vault = null;
  in_flight = null;
  refresh_round += 1;
  reset_own_key_fetch_state();
}

function forget_with_the_account(): void {
  if (forgets_on_clear) return;
  forgets_on_clear = true;

  try {
    on_vault_cleared(({ same_owner }) => {
      if (!same_owner) reset_vault_refresh_state();
    });
  } catch (caught) {
    ignore_error("services/crypto/vault_refresh:forget_with_the_account", caught);
  }
}

export async function fetch_refreshed_vault(): Promise<RefreshedVault | null> {
  if (in_flight) return in_flight;

  const now = Date.now();

  const cached = last_result;

  if (cached && now - last_success_at < REFRESH_COOLDOWN_MS) {
    const round = refresh_round;
    const account = await get_current_account();

    if (round !== refresh_round) return in_flight;
    if (account?.user?.id === cached.user_id) return cached;

    reset_vault_refresh_state();
  }

  if (now - last_failure_at < FAILURE_RETRY_MS) return null;

  forget_with_the_account();

  const request = run().finally(() => {
    if (in_flight === request) in_flight = null;
  });

  in_flight = request;

  return request;
}

async function open_served_vault(
  user_id: string,
  passphrase: string,
  honor_recovery: boolean,
): Promise<ServedVault> {
  const response = await api_client.get<{
    encrypted_vault: string;
    vault_nonce: string;
    vault_recovered_write_count?: number;
  }>("/core/v1/auth/vault");

  if (
    response.error ||
    !response.data?.encrypted_vault ||
    !response.data.vault_nonce
  ) {
    return NO_SERVED_VAULT;
  }

  try {
    const recovered_write_count = honor_recovery
      ? response.data.vault_recovered_write_count
      : undefined;
    const new_recovery = server_reports_new_recovery(
      user_id,
      recovered_write_count,
    );
    const vault = await decrypt_vault(
      response.data.encrypted_vault,
      response.data.vault_nonce,
      passphrase,
      undefined,
      true,
      new_recovery,
    );
    const recovered =
      honor_recovery &&
      accept_recovered_vault(user_id, vault, recovered_write_count);

    if (!recovered && is_rolled_back_vault(user_id, vault)) {
      return { answered: true, refreshed: null };
    }

    hold_vault_open_floor(user_id, { recovered: recovered || new_recovery });

    return {
      answered: true,
      refreshed: {
        vault,
        encrypted_vault: response.data.encrypted_vault,
        vault_nonce: response.data.vault_nonce,
        user_id,
      },
    };
  } catch {
    return { answered: true, refreshed: null };
  }
}

async function run(): Promise<RefreshedVault | null> {
  const round = refresh_round;

  try {
    const passphrase = get_passphrase_from_memory();

    if (!passphrase) return null;

    const account = await get_current_account();
    const user_id = account?.user?.id;

    if (!user_id) return null;

    if (last_result && last_result.user_id !== user_id) {
      last_result = null;
      adopted_encrypted_vault = null;
    }

    const { refreshed } = await open_served_vault(user_id, passphrase, true);

    if (round !== refresh_round) return null;

    if (!refreshed) {
      last_failure_at = Date.now();

      return last_result;
    }

    last_result = refreshed;
    last_success_at = Date.now();

    return last_result;
  } catch {
    if (round !== refresh_round) return null;

    last_failure_at = Date.now();

    return last_result;
  }
}

async function open_vault_for_own_keys(): Promise<ServedVault> {
  try {
    const session = read_session();
    const user_id = (await get_current_account())?.user?.id;

    if (!session || !user_id) return NO_SERVED_VAULT;

    return await open_served_vault(user_id, session.passphrase, false);
  } catch {
    return NO_SERVED_VAULT;
  }
}

export function fetch_vault_for_own_keys(): Promise<ServedVault> {
  const epoch = get_vault_account_epoch();

  if (own_key_epoch !== epoch) {
    reset_own_key_fetch_state();
    own_key_epoch = epoch;
  }

  if (own_key_in_flight) return own_key_in_flight;

  if (Date.now() - own_key_failure_at < FAILURE_RETRY_MS) {
    return Promise.resolve(NO_SERVED_VAULT);
  }

  const request = open_vault_for_own_keys().then((served) => {
    if (own_key_in_flight === request) {
      if (!served.answered) own_key_failure_at = Date.now();
      own_key_in_flight = null;
    }

    return served;
  });

  own_key_in_flight = request;

  return request;
}

function vaults_carry_the_same_identity(
  current: EncryptedVault,
  refreshed: EncryptedVault,
): boolean {
  return (
    current.ratchet_identity_public === refreshed.ratchet_identity_public &&
    (current.ratchet_pq_identity_public ?? null) ===
      (refreshed.ratchet_pq_identity_public ?? null) &&
    Boolean(
      current.ratchet_pq_identity_key ?? current.ratchet_pq_identity_seed,
    ) ===
      Boolean(
        refreshed.ratchet_pq_identity_key ?? refreshed.ratchet_pq_identity_seed,
      ) &&
    (current.ratchet_previous_keys?.length ?? 0) >=
      (refreshed.ratchet_previous_keys?.length ?? 0)
  );
}

function own_key_texts(vault: EncryptedVault): string[] {
  return [vault.identity_key, ...(vault.previous_keys ?? [])];
}

async function compare_own_keys(
  current: EncryptedVault,
  refreshed: EncryptedVault,
): Promise<"held" | "newer" | "unrelated"> {
  const held_texts = new Set(own_key_texts(current));

  if (own_key_texts(refreshed).every((text) => held_texts.has(text))) {
    return "held";
  }

  const held = (await read_own_identity_keys(current)).fingerprints;
  const offered = (await read_own_identity_keys(refreshed)).fingerprints;

  if (held.size === 0) return "held";

  if (Array.from(offered).every((fingerprint) => held.has(fingerprint))) {
    return "held";
  }

  return Array.from(held).every((fingerprint) => offered.has(fingerprint))
    ? "newer"
    : "unrelated";
}

function read_session(): { epoch: number; passphrase: string } | null {
  try {
    const passphrase = get_passphrase_from_memory();

    return passphrase ? { epoch: get_vault_account_epoch(), passphrase } : null;
  } catch {
    return null;
  }
}

interface WatchedSession {
  passphrase: string;
  since: number;
  is_unchanged: () => boolean;
}

function watch_session(): WatchedSession | null {
  const since = account_write_epoch();
  const started = read_session();

  if (!started) return null;

  return {
    passphrase: started.passphrase,
    since,
    is_unchanged: () => {
      const session = read_session();

      return (
        session?.epoch === started.epoch &&
        session.passphrase === started.passphrase
      );
    },
  };
}

async function belongs_to_open_account(user_id: string): Promise<boolean> {
  if (!is_vault_owned_by(user_id)) return false;

  return (await get_current_account())?.user?.id === user_id;
}

async function store_adopted_vault(
  refreshed: RefreshedVault,
  current: EncryptedVault | null,
  session: WatchedSession,
): Promise<boolean> {
  const refused = () =>
    account_write_refused(refreshed.user_id, session.since);

  if (refused()) return false;

  await store_vault_in_memory(
    carry_displaced_ratchet_keys(refreshed.vault, current),
    session.passphrase,
    refreshed.user_id,
  );

  if (!session.is_unchanged() || refused()) return false;

  try {
    localStorage.setItem(
      `astermail_encrypted_vault_${refreshed.user_id}`,
      refreshed.encrypted_vault,
    );
    localStorage.setItem(
      `astermail_vault_nonce_${refreshed.user_id}`,
      refreshed.vault_nonce,
    );
  } catch (caught) {
    ignore_error("services/crypto/vault_refresh:adopt_refreshed_vault", caught);
  }

  adopted_encrypted_vault = refreshed.encrypted_vault;

  return true;
}

export async function adopt_refreshed_vault(
  refreshed: RefreshedVault,
): Promise<boolean> {
  const session = watch_session();

  if (!session) return false;

  return with_vault_write_lock(async () => {
    try {
      if (!(await belongs_to_open_account(refreshed.user_id))) return false;
      if (!session.is_unchanged()) return false;
      if (adopted_encrypted_vault === refreshed.encrypted_vault) return true;

      if (is_rolled_back_vault(refreshed.user_id, refreshed.vault)) {
        return false;
      }

      const current = get_vault_from_memory();

      if (current && vaults_carry_the_same_identity(current, refreshed.vault)) {
        adopted_encrypted_vault = refreshed.encrypted_vault;

        return true;
      }

      return await store_adopted_vault(refreshed, current, session);
    } catch {
      return false;
    }
  });
}

export async function adopt_own_key_vault(
  refreshed: RefreshedVault,
): Promise<boolean> {
  return (await adopt_own_key_vault_outcome(refreshed)) === "adopted";
}

export async function adopt_own_key_vault_outcome(
  refreshed: RefreshedVault,
): Promise<OwnKeyAdoption> {
  const session = watch_session();

  if (!session) return "interrupted";

  return with_vault_write_lock(async (): Promise<OwnKeyAdoption> => {
    try {
      if (!(await belongs_to_open_account(refreshed.user_id))) {
        return "interrupted";
      }

      const current = get_vault_from_memory();
      const is_interrupted = () =>
        !session.is_unchanged() || get_vault_from_memory() !== current;
      const is_rolled_back = () =>
        is_rolled_back_vault(refreshed.user_id, refreshed.vault);

      if (!current || is_interrupted()) return "interrupted";
      if (is_rolled_back()) return "settled";

      const comparison = await compare_own_keys(current, refreshed.vault);

      if (is_interrupted()) return "interrupted";
      if (comparison !== "newer" || is_rolled_back()) return "settled";

      return (await store_adopted_vault(refreshed, current, session))
        ? "adopted"
        : "interrupted";
    } catch {
      return "settled";
    }
  });
}
