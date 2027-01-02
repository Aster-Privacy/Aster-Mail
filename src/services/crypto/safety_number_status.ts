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
import { SAFETY_NUMBER_VERIFIED_PREFIX } from "./storage_key_names";
import {
  delete_contact_entry,
  open_contact,
  with_contact_lock,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import {
  check_owner_key_pin,
  lookup_identity_pin_record,
  owner_key_fingerprint,
  read_sender_history,
} from "./ratchet_identity_pin";
import { compute_safety_number, hex_fingerprint_bytes } from "./safety_number";
import { get_vault_from_memory } from "./memory_key_store";
import { held_public_key_armored } from "./ensure_pgp_key_published";
import {
  check_pinned_identity,
  type PinnedIdentityCheck,
} from "./safety_number_binding";
import {
  compared_pin_fingerprint,
  pinned_contact_fingerprint,
  settle_pin_signature,
  unsigned_key_standing,
} from "./safety_number_standing";
import {
  read_verification,
  type StoredVerification,
} from "./safety_number_record";
import {
  received_key_fingerprints,
  reopen_first_contact_in_lock,
} from "./first_contact_comparison";
import {
  settle_named_owner_in_lock,
  vouch_owner_pin_in_lock,
} from "./owner_pin_order";
import {
  notify_safety_number,
  subscribe_safety_number,
} from "./safety_number_events";
import { note_hand_verified_pin_in_lock } from "./sender_history_source";

import { api_client } from "@/services/api/client";
import {
  extract_username_from_email,
  get_recipient_public_key,
} from "@/services/api/keys";

export type SafetyNumberState =
  "unverified" | "verified" | "unchecked" | "changed" | "unreadable";

export interface SafetyNumberView {
  email: string;
  groups: string[];
  state: SafetyNumberState;
  own_fingerprint: string;
  contact_fingerprint: string;
  unpinned_key: string | null;
}

export { subscribe_safety_number };

function normalize(email: string): string {
  return email.trim().toLowerCase();
}

let own_cache: { source: string; fingerprint: string } | null = null;

export async function own_account_fingerprint(): Promise<string | null> {
  const source = get_vault_from_memory()?.identity_key;

  if (!source) return null;
  if (own_cache?.source === source) return own_cache.fingerprint;

  try {
    const response = await api_client.get<{ public_key_armored?: unknown }>(
      "/crypto/v1/encryption/pgp-key",
    );
    const armored = response.data?.public_key_armored;

    if (typeof armored !== "string" || !armored) return null;

    const fingerprint = await owner_key_fingerprint(armored);

    if (!(await held_public_key_armored(fingerprint))) return null;

    own_cache = { source, fingerprint };

    return fingerprint;
  } catch {
    return null;
  }
}

function cached_own_fingerprint(): string | null {
  const source = get_vault_from_memory()?.identity_key;

  return source && own_cache?.source === source ? own_cache.fingerprint : null;
}

function state_of(
  record: StoredVerification | null,
  own_fingerprint: string,
  contact_fingerprint: string,
): SafetyNumberState {
  if (!record) return "unverified";

  return record.own_fingerprint === own_fingerprint &&
    record.contact_fingerprint === contact_fingerprint
    ? "verified"
    : "changed";
}

async function pinned_state_of(
  email: string,
  slot: ContactSlot,
  record: StoredVerification | null,
  own_fingerprint: string,
  contact_fingerprint: string,
  unpinned_key: string | null,
): Promise<SafetyNumberState | null> {
  const state = state_of(record, own_fingerprint, contact_fingerprint);

  if (!record || state !== "verified") return state;

  const pin = await lookup_identity_pin_record(email);

  if (pin === "unreadable" || pin?.conflict) return null;
  if (!pin) return state;

  const signature = await settle_pin_signature(
    email,
    slot,
    record,
    pin.fingerprint,
    unpinned_key,
  );

  if (signature === "signed") return state;

  if (signature === "missing") {
    const standing = await unsigned_key_standing(
      email,
      record,
      pin.fingerprint,
    );

    if (standing === "unreadable") return null;

    return standing === "unchecked" ? "unchecked" : "changed";
  }

  return signature === "unsigned" ? "changed" : null;
}

export async function read_safety_number_state(
  raw_email: string,
): Promise<SafetyNumberState | null> {
  const email = normalize(raw_email);

  try {
    const slot = await open_contact(email);

    if (!slot) return null;

    const record = await read_verification(slot);

    if (record === "unreadable") return "unreadable";
    if (!record) return "unverified";

    const pinned = await pinned_contact_fingerprint(email);

    if (pinned === "unreadable") return "unreadable";
    if (!pinned) return "unverified";

    const own = cached_own_fingerprint() ?? (await own_account_fingerprint());

    if (!own) return null;

    return await pinned_state_of(email, slot, record, own, pinned, null);
  } catch {
    return null;
  }
}

export async function load_safety_number(
  raw_email: string,
): Promise<SafetyNumberView | null> {
  const email = normalize(raw_email);
  const username = extract_username_from_email(email);

  if (!username) return null;

  try {
    const response = await get_recipient_public_key(username, email);
    const published = response.data;

    if (!published?.public_key || published.internal !== true) return null;

    const [own, pinned, slot] = await Promise.all([
      own_account_fingerprint(),
      pinned_contact_fingerprint(email),
      open_contact(email),
    ]);

    if (!own || pinned === "unreadable" || !slot) return null;

    const contact_fingerprint =
      pinned ?? (await owner_key_fingerprint(published.public_key));
    const own_bytes = hex_fingerprint_bytes(own);
    const contact_bytes = hex_fingerprint_bytes(contact_fingerprint);

    if (!own_bytes || !contact_bytes) return null;

    const record = await read_verification(slot);

    if (record === "unreadable") return null;

    const unpinned_key = pinned ? null : published.public_key;
    const state = await pinned_state_of(
      email,
      slot,
      record,
      own,
      contact_fingerprint,
      unpinned_key,
    );

    if (!state) return null;

    return {
      email,
      groups: await compute_safety_number(own_bytes, contact_bytes),
      state,
      own_fingerprint: own,
      contact_fingerprint,
      unpinned_key,
    };
  } catch {
    return null;
  }
}

type BoundIdentity = Extract<PinnedIdentityCheck, { bound: true }>;

async function is_still_checked_identity(
  email: string,
  slot: ContactSlot,
  checked: BoundIdentity,
): Promise<boolean> {
  const pin = await lookup_identity_pin_record(email);

  if (pin === "unreadable") return false;
  if ((pin?.fingerprint ?? null) !== checked.pin_fingerprint) return false;
  if (pin) return true;

  const received = await received_key_fingerprints(slot);
  const expected = checked.received_fingerprint;

  return expected
    ? received.length === 1 && received[0] === expected
    : received.length === 0;
}

async function save_verification_in_lock(
  view: SafetyNumberView,
  slot: ContactSlot,
  compared_fingerprint: string | null,
): Promise<void> {
  const previous = await read_verification(slot);

  await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, {
    own_fingerprint: view.own_fingerprint,
    contact_fingerprint: view.contact_fingerprint,
    verified_at: Date.now(),
    ...(compared_fingerprint
      ? {
          pin_fingerprint: compared_fingerprint,
          signed_pin_fingerprint: compared_fingerprint,
        }
      : {}),
  } satisfies StoredVerification);

  try {
    await vouch_owner_pin_in_lock(slot, view.contact_fingerprint);
    await note_hand_verified_pin_in_lock(
      view.email,
      slot,
      compared_fingerprint,
    );
    await settle_named_owner_in_lock(
      slot,
      await read_sender_history(slot),
      view.contact_fingerprint,
    );
  } catch (error) {
    if (previous && previous !== "unreadable") {
      await write_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot, previous);
    } else {
      await delete_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot);
    }
    throw error;
  }
}

export type SafetyNumberConfirmation = "verified" | "unbound" | "failed";

export async function mark_safety_number_verified(
  view: SafetyNumberView,
): Promise<SafetyNumberConfirmation> {
  try {
    const checked = await check_pinned_identity(
      view.email,
      view.contact_fingerprint,
      view.unpinned_key,
    );

    if (!checked.bound) return "unbound";

    if (view.unpinned_key) {
      const status = await check_owner_key_pin(view.email, view.unpinned_key);

      if (status !== "first" && status !== "ok") return "failed";
    }

    if (
      (await pinned_contact_fingerprint(view.email)) !==
      view.contact_fingerprint
    ) {
      return "failed";
    }
    if ((await own_account_fingerprint()) !== view.own_fingerprint) {
      return "failed";
    }

    const slot = await open_contact(view.email);

    if (!slot) return "failed";

    const saved = await with_contact_lock(slot, async () => {
      if (!(await is_still_checked_identity(view.email, slot, checked))) {
        return false;
      }

      await save_verification_in_lock(
        view,
        slot,
        checked.pin_fingerprint ?? checked.received_fingerprint ?? null,
      );

      return true;
    });

    if (!saved) return "failed";
  } catch {
    return "failed";
  }

  notify_safety_number(view.email);

  return "verified";
}

export async function clear_safety_number_verification(
  raw_email: string,
): Promise<boolean> {
  const email = normalize(raw_email);
  let reopened = false;

  try {
    const slot = await open_contact(email);

    if (!slot) return false;

    reopened = await with_contact_lock(slot, async () => {
      const record = await read_verification(slot).catch(
        () => "unreadable" as const,
      );

      await delete_contact_entry(SAFETY_NUMBER_VERIFIED_PREFIX, slot);

      try {
        await reopen_first_contact_in_lock(
          email,
          slot,
          record === "unreadable" ? null : compared_pin_fingerprint(record),
        );
      } catch {
        return false;
      }

      return record !== "unreadable";
    });
  } catch {
    return false;
  }

  notify_safety_number(email);

  return reopened;
}
