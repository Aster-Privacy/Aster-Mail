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
import { get_current_account } from "./account_manager";
import {
  extract_username_from_email,
  get_recipient_public_key,
} from "./api/keys";
import {
  file_key_review,
  is_account_key_unproven,
} from "./account_key_standing";
import type { OwnerPinOrigin } from "./crypto/owner_pin_order";
import { is_internal_recipient } from "./recipient_classification";
import {
  create_error,
  recipient_keys_unavailable_error,
} from "./send_queue_types";
import { missing_recipient_key_error } from "./recipient_existence";
import {
  check_owner_key_pin,
  flag_recipient_untrusted,
  identity_pin_presence,
  is_recipient_flagged_untrusted,
  lookup_owner_key_pin,
  type IdentityPinPresence,
} from "./crypto/ratchet_identity_pin";
import { is_foreign_key_for_own_address } from "./crypto/own_address_served_key";
import { RecipientPinUnreadableError } from "./crypto/ratchet_types";
import {
  is_account_key_only_from_mail,
  is_contact_history_readable,
  unpinned_sender_refusal,
  type SenderHistoryRefusal,
} from "./crypto/sender_history_refusal";
import {
  get_peer_identity_event,
  record_peer_identity_event,
} from "./crypto/ratchet_verification_status";

import {
  is_ghost_email,
  looks_like_unregistered_ghost_email,
} from "@/stores/ghost_alias_store";
import { get_active_translations } from "@/lib/i18n/translations";

export function plain_text_to_html(text: string): string {
  return text
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br>");
}

export async function resolve_username_for_key_lookup(
  email: string,
): Promise<string | null> {
  if (is_ghost_email(email)) {
    const account = await get_current_account();

    if (account?.user?.username) {
      return account.user.username;
    }
  }

  return extract_username_from_email(email);
}

export async function resolve_own_username_for_key_lookup(
  email: string,
): Promise<string | null> {
  if (is_ghost_email(email) || looks_like_unregistered_ghost_email(email)) {
    const account = await get_current_account();

    if (account?.user?.username) {
      return account.user.username;
    }
  }

  return extract_username_from_email(email);
}

export async function owner_key_pinned_before_send(
  recipient: string,
): Promise<boolean> {
  const found = await lookup_owner_key_pin(recipient.trim().toLowerCase());

  return found !== null && found !== "unreadable" && !found.late;
}

export function identity_pin_before_send(
  recipient: string,
): Promise<IdentityPinPresence> {
  return identity_pin_presence(recipient.trim().toLowerCase());
}

export function sender_history_before_send(
  recipient: string,
): Promise<SenderHistoryRefusal> {
  return unpinned_sender_refusal(recipient.trim().toLowerCase());
}

async function refuse_known_sender(
  recipient: string,
  refusal: SenderHistoryRefusal,
): Promise<void> {
  if (refusal === null) return;

  const errors = get_active_translations().errors;

  if (refusal === "unreadable") {
    throw create_error("encryption_failed", errors.recipient_key_unreadable);
  }

  record_peer_identity_event(recipient, "untrusted");

  throw create_error("encryption_failed", errors.recipient_key_untrusted);
}

async function account_key_refusal(
  recipient: string,
  owner_pinned: boolean,
  history: SenderHistoryRefusal,
): Promise<SenderHistoryRefusal> {
  if (history === null) return null;

  const pin_id = recipient.trim().toLowerCase();

  if (owner_pinned) {
    return (await is_account_key_only_from_mail(pin_id)) ? history : null;
  }

  return (await lookup_owner_key_pin(pin_id)) === "unreadable"
    ? "unreadable"
    : history;
}

export async function known_sender_refusal(
  recipient: string,
  has_session = false,
): Promise<SenderHistoryRefusal> {
  if ((await identity_pin_before_send(recipient)) !== "absent") return null;

  return account_key_refusal(
    recipient,
    await owner_key_pinned_before_send(recipient),
    (await sender_history_before_send(recipient)) ??
      (has_session ? "drift" : null),
  );
}

export async function assert_account_key_proven(
  recipient: string,
): Promise<void> {
  if (!(await is_account_key_unproven(recipient))) return;

  const pin_id = recipient.trim().toLowerCase();

  await flag_recipient_untrusted(pin_id);

  throw create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_key_untrusted,
  );
}

export async function assert_pgp_fallback_allowed(
  recipient: string,
  owner_pinned_before_send: boolean | undefined,
  identity_before_send: IdentityPinPresence | undefined,
  history_before_send?: SenderHistoryRefusal,
): Promise<void> {
  const owner_pinned =
    owner_pinned_before_send ?? (await owner_key_pinned_before_send(recipient));
  const presence =
    identity_before_send ?? (await identity_pin_before_send(recipient));

  if (presence === "absent") {
    const history =
      history_before_send === undefined
        ? await sender_history_before_send(recipient)
        : history_before_send;

    const refusal = await account_key_refusal(recipient, owner_pinned, history);

    if (
      refusal === "drift" &&
      (await sender_history_before_send(recipient)) === null
    ) {
      await flag_recipient_untrusted(recipient.trim().toLowerCase());
    }

    return refuse_known_sender(recipient, refusal);
  }

  const pin_id = recipient.trim().toLowerCase();
  const downgraded = get_peer_identity_event(pin_id)?.event === "downgraded";

  if (owner_pinned) return;

  const errors = get_active_translations().errors;
  const message =
    presence === "present"
      ? errors.recipient_key_untrusted
      : presence === "unreadable"
        ? errors.recipient_key_unreadable
        : errors.key_trust_check_failed;

  if (presence === "present" && downgraded) {
    await flag_recipient_untrusted(pin_id);
  }

  throw create_error("encryption_failed", message);
}

export async function assert_owner_key_trusted(
  recipient: string,
  armored_public_key: string,
  pinned_before_send?: boolean,
  origin: OwnerPinOrigin = "later",
): Promise<void> {
  const pin_id = recipient.trim().toLowerCase();

  const status = await check_owner_key_pin(
    pin_id,
    armored_public_key,
    undefined,
    true,
    origin,
  ).catch((caught) => {
    if (!(caught instanceof RecipientPinUnreadableError)) throw caught;

    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unreadable,
    );
  });

  if (status === "ok" && pinned_before_send === false) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_untrusted,
    );
  }

  const owner_changed = status === "changed";

  if (!owner_changed && !(await is_recipient_flagged_untrusted(pin_id))) {
    return;
  }

  await flag_recipient_untrusted(pin_id);

  throw create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_key_untrusted,
  );
}

export async function assert_owner_key_confirmed(
  recipient: string,
): Promise<void> {
  if (await owner_key_pinned_before_send(recipient)) return;

  throw create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_key_unconfirmed,
  );
}

async function assert_contact_history_readable(
  recipient: string,
): Promise<void> {
  const pin_id = recipient.trim().toLowerCase();

  const saved = await lookup_owner_key_pin(pin_id);

  if (saved !== null && saved !== "unreadable") return;
  if (saved === null && (await is_contact_history_readable(pin_id))) return;

  throw create_error(
    "encryption_failed",
    get_active_translations().errors.recipient_key_unreadable,
  );
}

async function fetch_recipient_public_key(
  recipient: string,
  first_contact: boolean,
  origin: OwnerPinOrigin,
): Promise<string> {
  const username = await resolve_username_for_key_lookup(recipient);

  if (!username) {
    throw recipient_keys_unavailable_error([recipient]);
  }

  const key_response = await get_recipient_public_key(username, recipient);

  if (key_response.error || !key_response.data) {
    if (key_response.code && key_response.code !== "NOT_FOUND") {
      throw create_error(
        "encryption_failed",
        get_active_translations().errors.failed_encrypt_envelope,
      );
    }

    throw missing_recipient_key_error(recipient, key_response);
  }

  if (
    await is_foreign_key_for_own_address(
      recipient,
      key_response.data.public_key,
    )
  ) {
    throw recipient_keys_unavailable_error([recipient]);
  }

  await assert_contact_history_readable(recipient);
  await assert_owner_key_trusted(
    recipient,
    key_response.data.public_key,
    undefined,
    origin,
  );

  if (!first_contact) await assert_owner_key_confirmed(recipient);
  if ((await file_key_review(recipient)) !== "none") {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unconfirmed,
    );
  }

  return key_response.data.public_key;
}

export async function fetch_internal_public_keys(
  recipients: string[],
  first_contacts: ReadonlySet<string> = new Set(),
  origin: OwnerPinOrigin = "later",
): Promise<string[]> {
  const internal_recipients = recipients.filter(is_internal_recipient);
  const public_keys: string[] = [];

  for (const recipient of internal_recipients) {
    public_keys.push(
      await fetch_recipient_public_key(
        recipient,
        first_contacts.has(recipient.trim().toLowerCase()),
        origin,
      ),
    );
  }

  return public_keys;
}
