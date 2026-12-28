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
import type { EncryptedVault } from "./key_manager_core";

import { canonical_address_form } from "./address_identity_entry";
import {
  note_first_contact_identity,
  read_peer_downgrade_floor,
} from "./ratchet_identity_pin";
import {
  opening_marks,
  type RatchetSessionPlaintext,
} from "./ratchet_session_plaintext";
import { type SenderIdentityStatus } from "./ratchet_verification_status";
import {
  standing_confirms,
  type SenderKeyStanding,
} from "./sender_key_retirement";
import {
  authenticate_sender_identity,
  resolve_published_answer,
  sender_key_standing,
} from "./sender_identity_authentication";
import { X3DH_READ_VERSION_MAX, X3DH_VERSION_ACCOUNT_BOUND } from "./x3dh";

import { get_sender_trust_context } from "@/lib/sender_trust_store";
import { same_address_ignoring_dots } from "@/utils/address_dots";

export function escrow_account_bound(
  session_bound: boolean | undefined,
  unconfirmed_sender: boolean,
  downgraded: boolean,
): boolean {
  return session_bound === true && !unconfirmed_sender && !downgraded;
}

export async function opening_key_standing(
  sender_email: string,
  identity_key: string | null,
  sent_at: number | undefined,
): Promise<SenderKeyStanding> {
  return sender_key_standing(sender_email, identity_key ?? "", sent_at).catch(
    () => "unavailable" as const,
  );
}

export async function marked(
  opened: RatchetSessionPlaintext,
  sender_email: string,
  new_sender: boolean,
) {
  const marks = opening_marks(opened);
  const { key_standing } = opened;

  if (
    !new_sender ||
    key_standing === undefined ||
    standing_confirms(key_standing)
  ) {
    return marks;
  }

  const unanswered =
    key_standing === "unavailable" ||
    (await resolve_published_answer(sender_email.trim().toLowerCase()))
      .unfinished;

  return unanswered ? { ...marks, sender_unchecked: true } : marks;
}

export async function recheck_new_sender(
  sender_email: string,
  identity_key: string,
  sent_at: number | undefined,
): Promise<boolean> {
  const pin_id = sender_email.trim().toLowerCase();
  const check = (persist: boolean) =>
    authenticate_sender_identity(sender_email, identity_key, sent_at, persist);

  try {
    if (!(await note_first_contact_identity(pin_id, identity_key, false))) {
      return false;
    }
    if ((await check(false)) !== "verified") return false;
    if (!(await note_first_contact_identity(pin_id, identity_key))) {
      return false;
    }
    if ((await check(true)) !== "verified") return false;

    return standing_confirms(
      await opening_key_standing(sender_email, identity_key, sent_at),
    );
  } catch {
    return false;
  }
}

export type OpeningStanding = "clean" | "downgraded" | "unknown";

export function account_bound_floor_key(account_email: string): string {
  return (
    canonical_address_form(account_email) || account_email.trim().toLowerCase()
  );
}

export function is_own_identity_key(
  vault: EncryptedVault,
  identity_key: string | undefined,
): boolean {
  if (!identity_key) return false;
  if (vault.ratchet_identity_public === identity_key) return true;

  return (vault.ratchet_previous_keys ?? []).some(
    (previous) => previous.ratchet_identity_public === identity_key,
  );
}

export function is_unbound_handshake(x3dh_v: number | undefined): boolean {
  return (
    (x3dh_v ?? 1) < Math.min(X3DH_VERSION_ACCOUNT_BOUND, X3DH_READ_VERSION_MAX)
  );
}

export function valid_opened_at(opened_at: number | undefined): number | null {
  return typeof opened_at === "number" &&
    Number.isFinite(opened_at) &&
    opened_at > 0
    ? opened_at
    : null;
}

export const SENT_AT_CLOCK_SKEW_MS = 10 * 60 * 1000;

export function plausible_server_sent_at(
  server_sent_at: number | undefined,
  first_opened_at: number,
): number | undefined {
  const sent = valid_opened_at(server_sent_at);

  if (sent === null || sent > first_opened_at + SENT_AT_CLOCK_SKEW_MS) {
    return undefined;
  }

  return sent;
}

export function opening_sets_floor(
  identity_status: SenderIdentityStatus,
  key_standing: SenderKeyStanding | undefined,
): boolean {
  return identity_status === "verified" && standing_confirms(key_standing ?? null);
}

async function is_proven_own_sender(
  sender_email: string,
  account_email: string,
): Promise<boolean> {
  const sender = sender_email.trim();

  if (!sender) return false;
  if (same_address_ignoring_dots(sender, account_email.trim())) return true;

  try {
    const { own_address_standing } = await import("./own_address_lookup");

    return (await own_address_standing(sender)) === "own";
  } catch {
    return false;
  }
}

async function judge_opening_with(
  account_email: string,
  sender_email: string,
  account_unbound: boolean,
  opened_at: number | undefined,
  backdated_sent_at: (bound_at: number, first_opened: number) => number | undefined,
): Promise<OpeningStanding> {
  if (!account_unbound) return "clean";

  const mark = async (standing: OpeningStanding): Promise<OpeningStanding> =>
    (await is_proven_own_sender(sender_email, account_email))
      ? "clean"
      : standing;

  const floor = await read_peer_downgrade_floor(
    sender_email.trim().toLowerCase(),
  ).catch(() => "unreadable" as const);

  if (floor === "unreadable") return mark("unknown");
  if (Object.keys(floor.bound_at).length === 0) return "clean";

  const scope = account_bound_floor_key(account_email);

  if (!scope) return mark("unknown");

  const bound_at =
    floor.bound_at[scope] ?? Math.min(...Object.values(floor.bound_at));

  const first_opened = valid_opened_at(opened_at);

  if (first_opened === null) return mark("unknown");
  if (first_opened <= bound_at) return "clean";

  const sent = backdated_sent_at(bound_at, first_opened);

  if (sent !== undefined && sent < bound_at) return mark("unknown");

  return mark("downgraded");
}

export async function judge_opening(
  account_email: string,
  sender_email: string,
  account_unbound: boolean,
  opened_at: number | undefined,
  saved_sent_at: number | undefined,
): Promise<OpeningStanding> {
  return judge_opening_with(
    account_email,
    sender_email,
    account_unbound,
    opened_at,
    (_bound_at, first_opened) =>
      plausible_server_sent_at(saved_sent_at, first_opened),
  );
}

export interface FirstOpening {
  standing: OpeningStanding;
  saved_sent_at: number | undefined;
}

export async function judge_first_opening(
  account_email: string,
  sender_email: string,
  account_unbound: boolean,
  opened_at: number,
  session_created_at: number | undefined,
): Promise<FirstOpening> {
  let saved_sent_at: number | undefined;
  const standing = await judge_opening_with(
    account_email,
    sender_email,
    account_unbound,
    opened_at,
    (bound_at, first_opened) => {
      const session_start = valid_opened_at(session_created_at);

      saved_sent_at =
        session_start !== null && session_start < bound_at
          ? plausible_server_sent_at(session_start, first_opened)
          : undefined;

      return saved_sent_at;
    },
  );

  return {
    standing,
    saved_sent_at: standing === "clean" ? undefined : saved_sent_at,
  };
}

export function is_own_sender_address(
  sender_email: string,
  our_email: string,
): boolean {
  const sender = sender_email.trim();

  if (sender.length === 0) return false;
  if (same_address_ignoring_dots(sender, our_email.trim())) return true;

  return get_sender_trust_context().own_addresses.some((address) =>
    same_address_ignoring_dots(sender, address),
  );
}
