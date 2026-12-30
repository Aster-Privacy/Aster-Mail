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
import {
  is_handoff_grant_id,
  is_csrf_token,
  is_handoff_user_id,
} from "./session_handoff_protocol";

export const HANDOFF_GRANT_KEY_PREFIX = "aster:session_handoff_grant:";
export const ISSUED_TOKEN_KEY_PREFIX = "aster:session_handoff_issued:";
const AUTO_PAUSE = "aster:sibling_auto_sign_in_paused";
export const HANDOFF_GRANT_MAX_TTL_MS = 2 * 60 * 1000;
export const HANDOFF_GRANT_WAIT_MS = HANDOFF_GRANT_MAX_TTL_MS;
const GRANT_TOKEN_MAX_LENGTH = 4096;
const GRANT_TOKEN_PATTERN = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

export function is_grant_access_token(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= GRANT_TOKEN_MAX_LENGTH &&
    GRANT_TOKEN_PATTERN.test(value)
  );
}

export interface GrantStorage {
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
  keys(): string[];
}

export type HandoffGrantState = "approved" | "denied";

export interface HandoffGrant {
  user_id: string | null;
  audience: string;
  expires_at: number;
  state: HandoffGrantState;
  access_token?: string;
  csrf_token?: string;
}

export type HandoffGrantStatus =
  | { state: "pending" }
  | { state: "denied" }
  | { state: "approved"; user_id: string };

function encode_base64url(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) binary += String.fromCharCode(byte);

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export const local_grant_storage: GrantStorage = {
  get(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    window.localStorage.setItem(key, value);
  },
  remove(key) {
    window.localStorage.removeItem(key);
  },
  keys() {
    try {
      return Object.keys(window.localStorage);
    } catch {
      return [];
    }
  },
};

export function generate_grant_id(): string {
  return encode_base64url(crypto.getRandomValues(new Uint8Array(32)));
}

function parse_grant(raw: string | null): HandoffGrant | null {
  if (raw === null) return null;

  try {
    const value = JSON.parse(raw) as Partial<HandoffGrant> | null;

    if (typeof value !== "object" || value === null) return null;
    if (typeof value.audience !== "string") return null;
    if (typeof value.expires_at !== "number") return null;
    if (value.state !== "approved" && value.state !== "denied") return null;

    const user_id = is_handoff_user_id(value.user_id) ? value.user_id : null;

    if (value.state === "approved" && user_id === null) return null;

    const grant: HandoffGrant = {
      user_id,
      audience: value.audience,
      expires_at: value.expires_at,
      state: value.state,
    };

    if (is_grant_access_token(value.access_token)) {
      grant.access_token = value.access_token;
      if (is_csrf_token(value.csrf_token)) grant.csrf_token = value.csrf_token;
    }

    return grant;
  } catch {
    return null;
  }
}

function is_live(grant: HandoffGrant, now: number): boolean {
  return (
    now < grant.expires_at &&
    grant.expires_at - now <= HANDOFF_GRANT_MAX_TTL_MS
  );
}

export function clear_handoff_grants(
  user_id: string | null = null,
  storage: GrantStorage = local_grant_storage,
): boolean {
  let complete = true;

  if (!user_id && storage === local_grant_storage && typeof window !== "undefined") {
    try {
      window.sessionStorage?.removeItem(AUTO_PAUSE);
    } catch {
      complete = false;
    }
  }

  for (const key of storage.keys()) {
    try {
      if (key.startsWith(HANDOFF_GRANT_KEY_PREFIX)) {
        const grant = user_id ? parse_grant(storage.get(key)) : null;

        if (grant?.user_id && grant.user_id !== user_id) continue;
      } else if (key.startsWith(ISSUED_TOKEN_KEY_PREFIX)) {
        if (user_id && key !== ISSUED_TOKEN_KEY_PREFIX + user_id) continue;
      } else if (key.startsWith("aster:session_handoff_approved:")) {
        if (user_id && !key.endsWith(":" + user_id)) continue;
      } else if (key !== AUTO_PAUSE || user_id) {
        continue;
      }
      storage.remove(key);
    } catch {
      complete = false;
    }
  }

  return complete;
}

export async function claim_handoff_grant<T>(
  storage: GrantStorage,
  take: () => T,
): Promise<T | null> {
  if (storage !== local_grant_storage) return take();

  try {
    if (!navigator.locks) return null;

    return await navigator.locks.request("aster-session-handoff", take);
  } catch {
    return null;
  }
}

export function prune_grants(storage: GrantStorage, now: number): void {
  for (const key of storage.keys()) {
    if (!key.startsWith(HANDOFF_GRANT_KEY_PREFIX)) continue;

    const grant = parse_grant(storage.get(key));

    if (!grant || !is_live(grant, now)) storage.remove(key);
  }
}

export function write_grant(
  storage: GrantStorage,
  grant_id: string,
  grant: HandoffGrant,
  now: number,
): boolean {
  if (!is_handoff_grant_id(grant_id)) return false;
  if (grant.state === "approved" && !is_handoff_user_id(grant.user_id)) {
    return false;
  }
  if (!is_live(grant, now)) return false;

  try {
    prune_grants(storage, now);
    storage.set(HANDOFF_GRANT_KEY_PREFIX + grant_id, JSON.stringify(grant));

    return true;
  } catch {
    return false;
  }
}

export function check_grant(
  storage: GrantStorage,
  grant_id: string,
  audience: string,
  now: number,
): HandoffGrantStatus {
  if (!is_handoff_grant_id(grant_id)) return { state: "denied" };

  const raw = storage.get(HANDOFF_GRANT_KEY_PREFIX + grant_id);

  if (raw === null) return { state: "pending" };

  const grant = parse_grant(raw);

  if (!grant || !is_live(grant, now) || grant.audience !== audience) {
    return { state: "denied" };
  }
  if (grant.state === "denied" || grant.user_id === null) {
    return { state: "denied" };
  }

  return { state: "approved", user_id: grant.user_id };
}

export function attach_grant_token(
  storage: GrantStorage,
  grant_id: string,
  user_id: string,
  access_token: string,
  now: number,
  csrf_token: string | null = null,
): boolean {
  if (!is_handoff_grant_id(grant_id)) return false;
  if (!is_grant_access_token(access_token)) return false;

  const grant = parse_grant(storage.get(HANDOFF_GRANT_KEY_PREFIX + grant_id));

  if (!grant || !is_live(grant, now)) return false;
  if (grant.state !== "approved" || grant.user_id !== user_id) return false;

  try {
    storage.set(
      HANDOFF_GRANT_KEY_PREFIX + grant_id,
      JSON.stringify({
        ...grant,
        access_token,
        csrf_token: is_csrf_token(csrf_token) ? csrf_token : undefined,
      }),
    );

    return true;
  } catch {
    return false;
  }
}

export interface ConsumedGrant {
  access_token: string | null;
  csrf_token?: string;
}

export function take_grant(
  storage: GrantStorage,
  grant_id: string,
  audience: string,
  user_id: string,
  now: number,
): ConsumedGrant | null {
  const status = check_grant(storage, grant_id, audience, now);
  const grant = is_handoff_grant_id(grant_id)
    ? parse_grant(storage.get(HANDOFF_GRANT_KEY_PREFIX + grant_id))
    : null;

  if (is_handoff_grant_id(grant_id)) {
    try {
      storage.remove(HANDOFF_GRANT_KEY_PREFIX + grant_id);
    } catch {
      return null;
    }
  }

  if (status.state !== "approved" || status.user_id !== user_id) return null;

  const consumed: ConsumedGrant = {
    access_token: grant?.access_token ?? null,
  };

  if (grant?.csrf_token) consumed.csrf_token = grant.csrf_token;

  return consumed;
}

export function consume_grant(
  storage: GrantStorage,
  grant_id: string,
  audience: string,
  user_id: string,
  now: number,
): boolean {
  return take_grant(storage, grant_id, audience, user_id, now) !== null;
}
