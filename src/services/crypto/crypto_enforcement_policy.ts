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
export const ENFORCE_AUTHENTICATED_RATCHET: boolean = true;

export const ENFORCE_STRICT_RECIPIENT_BUNDLE: boolean = true;

export const ENABLE_PQXDH_TRANSCRIPT_BINDING: boolean = true;

export const REQUIRE_SIGNED_RATCHET_KEYS: boolean = false;

export const ADDRESS_IDENTITY_MODE: boolean = false;

export const ADVERTISE_HANDSHAKE_V5: boolean = true;

export const SEND_RATCHET_KEY_COMMITMENT: boolean = true;

export const REQUIRE_RATCHET_KEY_COMMITMENT: boolean = false;

export const RATCHET_KEY_COMMITMENT_CUTOFF_MS = Date.UTC(2027, 0, 15);

export const ENFORCE_REMEMBERED_HANDSHAKE_FLOOR: boolean = false;

export const REQUIRE_DATED_KEY_ENTRIES: boolean = false;

export function is_authenticated_ratchet_enforced(): boolean {
  return ENFORCE_AUTHENTICATED_RATCHET;
}

function opted_in(raw: unknown, compiled_default: boolean): boolean {
  return compiled_default || raw === "1" || raw === "true";
}

export function is_strict_recipient_bundle_enforced(): boolean {
  return opted_in(
    import.meta.env.VITE_ENFORCE_STRICT_RECIPIENT_BUNDLE,
    ENFORCE_STRICT_RECIPIENT_BUNDLE,
  );
}

export function is_verdict_flagged(
  verification: { verdict: string; strict: boolean },
  owner_public_key: string | null,
): boolean {
  if (verification.verdict === "tampered") return true;
  if (verification.verdict === "verified" && !verification.strict) return true;

  return (
    !!owner_public_key &&
    verification.verdict !== "verified" &&
    is_strict_recipient_bundle_enforced()
  );
}

export function is_pqxdh_transcript_binding_enabled(): boolean {
  return opted_in(
    import.meta.env.VITE_ENABLE_PQXDH_TRANSCRIPT_BINDING,
    ENABLE_PQXDH_TRANSCRIPT_BINDING,
  );
}

export function is_signed_ratchet_keys_required(): boolean {
  return opted_in(
    import.meta.env.VITE_REQUIRE_SIGNED_RATCHET_KEYS,
    REQUIRE_SIGNED_RATCHET_KEYS,
  );
}

export function is_address_identity_mode_enabled(): boolean {
  return opted_in(
    import.meta.env.VITE_ADDRESS_IDENTITY_MODE,
    ADDRESS_IDENTITY_MODE,
  );
}

function resolve_env_flag(raw: unknown, compiled_default: boolean): boolean {
  if (raw === "0" || raw === "false") return false;

  return compiled_default || raw === "1" || raw === "true";
}

export function is_handshake_v5_advertised(): boolean {
  return resolve_env_flag(
    import.meta.env.VITE_ADVERTISE_HANDSHAKE_V5,
    ADVERTISE_HANDSHAKE_V5,
  );
}

export function is_ratchet_key_commitment_sent(): boolean {
  return opted_in(
    import.meta.env.VITE_SEND_RATCHET_KEY_COMMITMENT,
    SEND_RATCHET_KEY_COMMITMENT,
  );
}

export function is_remembered_handshake_floor_enforced(): boolean {
  return opted_in(
    import.meta.env.VITE_ENFORCE_REMEMBERED_HANDSHAKE_FLOOR,
    ENFORCE_REMEMBERED_HANDSHAKE_FLOOR,
  );
}

export function is_dated_key_entry_required(): boolean {
  return opted_in(
    import.meta.env.VITE_REQUIRE_DATED_KEY_ENTRIES,
    REQUIRE_DATED_KEY_ENTRIES,
  );
}

export function is_ratchet_key_commitment_required(): boolean {
  return opted_in(
    import.meta.env.VITE_REQUIRE_RATCHET_KEY_COMMITMENT,
    REQUIRE_RATCHET_KEY_COMMITMENT,
  );
}
