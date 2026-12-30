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
import type { EncryptedVault } from "@/services/crypto/key_manager";
import type { User } from "@/services/account_manager";

import { decrypt_vault_with_lock } from "./vault_decryption";

import {
  AUTO_SIGN_IN_BUDGET_MS,
  open_bridge_channel,
  request_sibling_session,
  request_sibling_session_auto,
} from "@/lib/session_handoff/session_handoff_client";
import {
  answer_renewal_ask,
  broadcast_renewal_port,
} from "@/lib/session_handoff/handoff_renewal";
import {
  HANDOFF_GRANT_KEY_PREFIX,
  attach_grant_token,
  generate_grant_id,
  local_grant_storage,
  write_grant,
} from "@/lib/session_handoff/session_handoff_grant";
import {
  get_handoff_sibling_origin,
  is_handoff_grant_id,
  is_handoff_user_id,
  type HandoffSession,
} from "@/lib/session_handoff/session_handoff_protocol";
import {
  safe_local_get,
  safe_local_remove,
  safe_local_set,
  safe_session_get,
  safe_session_remove,
  safe_session_set,
} from "@/lib/safe_storage";
import { has_tauri_runtime } from "@/lib/tauri_runtime";
import {
  HANDOFF_GRANT_HASH_PREFIX,
  PENDING_GRANT_KEY,
  strip_handoff_hash,
} from "@/lib/session_handoff/session_handoff_capture";
import { api_client } from "@/services/api/client";
import { API_BASE_URL } from "@/services/api/client/helpers";
import { me_request_init } from "@/session_bridge/session_bridge_core";
import { get_csrf_token_from_cookie } from "@/services/api/csrf";
import { verify_auth_status } from "@/services/api/auth";
import { get_app_lock_config } from "@/services/app_lock_store";

const SKIPPED_PATH_PREFIXES = [
  "/register",
  "/signup",
  "/invite",
  "/forgot-password",
  "/guard/veto",
  "/cancel",
  "/reset-password",
  "/link-device",
  "/family",
  "/view",
  "/book",
];

export { HANDOFF_GRANT_HASH_PREFIX };

const PANEL_GRANT_TTL_MS = 60 * 1000;
const SHARED_ACCOUNT_MARKER_PREFIX = "astermail_shared_grant_epoch_";
const AUTO_SIGN_IN_PAUSED_KEY = "aster:sibling_auto_sign_in_paused";
const AUTO_SIGN_IN_ATTEMPT_KEY = "aster:sibling_auto_sign_in_attempt";
const AUTO_SIGN_IN_RETRY_GAP_MS = 15_000;
const ME_PATH = "/core/v1/auth/me";

export interface SiblingSessionLogin {
  user: User;
  vault: EncryptedVault;
  passphrase: string;
  encrypted_vault: string;
  vault_nonce: string;
}

export function can_attempt_sibling_handoff(pathname: string): boolean {
  if (typeof window === "undefined") return false;
  if (has_tauri_runtime()) return false;
  if (sibling_app_origin() === null) return false;

  return !SKIPPED_PATH_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function has_sibling_session_cookie(): boolean {
  return get_csrf_token_from_cookie() !== null;
}

export function sibling_app_origin(): string | null {
  if (typeof window === "undefined") return null;
  if (has_tauri_runtime()) return null;

  return get_handoff_sibling_origin(window.location.origin);
}

export function has_pending_handoff_grant(): boolean {
  if (typeof window === "undefined") return false;

  const { hash } = window.location;

  if (
    hash.startsWith(HANDOFF_GRANT_HASH_PREFIX) &&
    is_handoff_grant_id(hash.slice(HANDOFF_GRANT_HASH_PREFIX.length))
  ) {
    return true;
  }

  return is_handoff_grant_id(safe_session_get(PENDING_GRANT_KEY));
}

export function should_attempt_boot_handoff(
  has_current_account: boolean,
): boolean {
  return !has_current_account || has_pending_handoff_grant();
}

export function take_pending_handoff_grant(): string | null {
  const from_hash = strip_handoff_hash();
  const stored = safe_session_get(PENDING_GRANT_KEY);

  if (stored !== null) safe_session_remove(PENDING_GRANT_KEY);
  if (from_hash) return from_hash;

  return is_handoff_grant_id(stored) ? stored : null;
}

export function pause_sibling_auto_sign_in(): void {
  safe_local_set(AUTO_SIGN_IN_PAUSED_KEY, "1");
}

export function resume_sibling_auto_sign_in(): void {
  safe_local_remove(AUTO_SIGN_IN_PAUSED_KEY);
  safe_session_remove(AUTO_SIGN_IN_PAUSED_KEY);
}

export function is_sibling_auto_sign_in_paused(): boolean {
  return (
    safe_local_get(AUTO_SIGN_IN_PAUSED_KEY) !== null ||
    safe_session_get(AUTO_SIGN_IN_PAUSED_KEY) === "1"
  );
}

function claim_auto_sign_in_attempt(now: number): boolean {
  const last = Number.parseInt(
    safe_session_get(AUTO_SIGN_IN_ATTEMPT_KEY) ?? "",
    10,
  );

  if (Number.isFinite(last) && now >= last && now - last < AUTO_SIGN_IN_RETRY_GAP_MS) {
    return false;
  }

  return safe_session_set(AUTO_SIGN_IN_ATTEMPT_KEY, String(now));
}

export function can_attempt_auto_sign_in(): boolean {
  if (is_sibling_auto_sign_in_paused()) return false;
  if (!has_sibling_session_cookie()) return false;

  return claim_auto_sign_in_attempt(Date.now());
}

export async function fetch_cookie_user_id(): Promise<string | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), AUTO_SIGN_IN_BUDGET_MS);

  try {
    const response = await fetch(`${API_BASE_URL}${ME_PATH}`, {
      ...me_request_init(null, null, controller.signal),
      credentials: "include",
    });

    if (response.status !== 200) return null;

    const body = (await response.json()) as { user_id?: unknown } | null;
    const user_id = body?.user_id;

    return is_handoff_user_id(user_id) ? user_id : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function is_shared_account(user_id: string): boolean {
  try {
    return (
      window.localStorage.getItem(SHARED_ACCOUNT_MARKER_PREFIX + user_id) !==
      null
    );
  } catch {
    return true;
  }
}

export function active_panel_account_id(): string | null {
  return api_client.get_cached_user_info()?.user_id ?? null;
}

export type HandoffGrantRefusal =
  | "unsupported"
  | "wrong_audience"
  | "no_user"
  | "shared_account"
  | "app_lock"
  | "storage";

let last_grant_refusal: HandoffGrantRefusal | null = null;

export function last_handoff_grant_refusal(): HandoffGrantRefusal | null {
  return last_grant_refusal;
}

function refuse_grant(reason: HandoffGrantRefusal): null {
  last_grant_refusal = reason;

  return null;
}

export function mint_panel_handoff_grant(
  audience: string,
  attach_token: boolean = true,
): string | null {
  if (typeof window === "undefined" || has_tauri_runtime()) {
    return refuse_grant("unsupported");
  }
  if (get_handoff_sibling_origin(window.location.origin) !== audience) {
    return refuse_grant("wrong_audience");
  }

  const user_id = api_client.get_cached_user_info()?.user_id;

  if (!user_id) return refuse_grant("no_user");
  if (is_shared_account(user_id)) return refuse_grant("shared_account");
  if (get_app_lock_config(user_id) !== null) return refuse_grant("app_lock");

  const grant = generate_grant_id();
  const now = Date.now();
  const written = write_grant(
    local_grant_storage,
    grant,
    {
      user_id,
      audience,
      expires_at: now + PANEL_GRANT_TTL_MS,
      state: "approved",
    },
    now,
  );

  if (!written) return refuse_grant("storage");

  last_grant_refusal = null;
  if (attach_token) void attach_panel_grant_token(grant, user_id);

  return grant;
}

export async function mint_renewal_grant(
  audience: string,
  user_id: string,
): Promise<string | null> {
  if (api_client.get_cached_user_info()?.user_id !== user_id) return null;

  const grant = mint_panel_handoff_grant(audience, false);

  if (!grant) return null;
  if (await attach_panel_grant_token(grant, user_id)) return grant;

  local_grant_storage.remove(HANDOFF_GRANT_KEY_PREFIX + grant);

  return null;
}

export function install_handoff_renewal_responder(): () => void {
  if (typeof window === "undefined" || has_tauri_runtime()) return () => {};

  const port = broadcast_renewal_port();

  if (!port) return () => {};

  port.listen((data) => {
    void answer_renewal_ask(data, mint_renewal_grant).then((answer) => {
      if (answer) port.post(answer);
    });
  });

  return () => port.close();
}

export const SIBLING_ACCOUNT_PARAM = "account";
const RELAY_TOKEN_ENDPOINT = "/core/v1/auth/relay-token";

export async function attach_panel_grant_token(
  grant: string,
  user_id: string,
): Promise<boolean> {
  try {
    const response = await api_client.get<{ token?: unknown }>(
      RELAY_TOKEN_ENDPOINT,
      { skip_cache: true, skip_dedup: true },
    );
    const token = response.data?.token;

    if (typeof token !== "string") return false;
    if (api_client.get_cached_user_info()?.user_id !== user_id) return false;

    return attach_grant_token(
      local_grant_storage,
      grant,
      user_id,
      token,
      Date.now(),
      get_csrf_token_from_cookie(),
    );
  } catch {
    return false;
  }
}

export function sibling_app_launch_url(target: string): string {
  let url: URL;

  try {
    url = new URL(target);
  } catch {
    return target;
  }

  if (url.origin !== sibling_app_origin()) return target;

  const grant = mint_panel_handoff_grant(url.origin);

  if (!grant) return target;

  const account_id = active_panel_account_id();

  if (account_id) url.searchParams.set(SIBLING_ACCOUNT_PARAM, account_id);
  url.hash = HANDOFF_GRANT_HASH_PREFIX + grant;

  return url.href;
}

async function verify_server_session(): Promise<string | null> {
  const valid = await verify_auth_status();

  if (!valid) return null;

  return api_client.get_cached_user_info()?.user_id ?? null;
}

function blocks_handoff(user_id: string): boolean {
  return get_app_lock_config(user_id) !== null || is_shared_account(user_id);
}

async function obtain_handoff_session(
  grant: string | null,
  expected_user_id: string | undefined,
  allow_auto: boolean,
): Promise<HandoffSession | null> {
  if (grant) {
    return request_sibling_session(
      {
        origin: window.location.origin,
        has_session_cookie: has_sibling_session_cookie,
        verify_server_session,
        has_local_lock: (user_id) => get_app_lock_config(user_id) !== null,
        open_channel: open_bridge_channel,
      },
      { grant, expected_user_id },
    );
  }

  if (!allow_auto || expected_user_id !== undefined) return null;
  if (!can_attempt_auto_sign_in()) return null;

  return request_sibling_session_auto({
    origin: window.location.origin,
    cookie_user_id: fetch_cookie_user_id,
    has_local_lock: blocks_handoff,
    open_channel: open_bridge_channel,
  });
}

export async function obtain_sibling_session(
  pathname: string,
  expected_user_id?: string,
  allow_auto: boolean = false,
): Promise<SiblingSessionLogin | null> {
  if (!can_attempt_sibling_handoff(pathname)) return null;

  const session = await obtain_handoff_session(
    take_pending_handoff_grant(),
    expected_user_id,
    allow_auto,
  );

  if (!session) return null;

  let vault: EncryptedVault | null = null;

  try {
    vault = await decrypt_vault_with_lock(
      session.encrypted_vault,
      session.vault_nonce,
      session.passphrase,
      session.user.id,
    );
  } catch {
    vault = null;
  }

  if (!vault) return null;

  return {
    user: { ...session.user },
    vault,
    passphrase: session.passphrase,
    encrypted_vault: session.encrypted_vault,
    vault_nonce: session.vault_nonce,
  };
}
