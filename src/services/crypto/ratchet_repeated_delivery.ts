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
import type { RatchetEnvelope, RatchetRecipientData } from "./ratchet_types";

import { derive_conversation_id } from "./ratchet_conversation";
import {
  claim_delivery_partner,
  delivery_item,
  delivery_key,
  delivery_sender_tag,
  judge_delivery,
  type DeliveryVerdict,
} from "./delivery_log";
import { with_delivery_log } from "./delivery_log_store";
import {
  get_cached_ratchet_delivery,
  get_cached_ratchet_sender_key,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import {
  clear_repeated_delivery,
  get_message_sender_identity,
  is_unauthenticated_plaintext,
  mark_repeated_delivery,
  record_message_sender_identity,
} from "./ratchet_verification_status";

import { get_sender_trust_context } from "@/lib/sender_trust_store";

export const MAX_PARTNER_ENTRIES = 8;

export type DeliveryArgs = [
  address: string,
  account_email: string,
  sender_email: string,
  envelope: RatchetEnvelope,
  vault: EncryptedVault,
  data: RatchetRecipientData | null,
  message_id?: string,
  sent_at?: number,
];

export type DeliveryAttempt = (
  ...args: DeliveryArgs
) => Promise<{ plaintext: string | null; error: unknown }>;

export interface DeliveryOpening {
  attempt: DeliveryAttempt;
  args: DeliveryArgs;
}

interface OpenedDelivery {
  attempt: DeliveryAttempt;
  address: string;
  account_email: string;
  sender_email: string;
  envelope: RatchetEnvelope;
  vault: EncryptedVault;
  data: RatchetRecipientData;
  message_id: string;
  sent_at: number | undefined;
  plaintext: string;
}

interface Sibling {
  address: string;
  data: RatchetRecipientData;
  key: string;
}

export function delivery_mark_key(
  message_id: string,
  data: RatchetRecipientData,
): string {
  return `${message_id}:${data.header.dh_public}:${data.header.message_number}`;
}

async function opened_binding(
  opened: OpenedDelivery,
  address: string,
): Promise<PlaintextBinding> {
  return {
    sender: opened.sender_email,
    conversation_id: await derive_conversation_id(address, opened.sender_email),
  };
}

async function is_verified_opening(
  opened: OpenedDelivery,
  address: string,
  data: RatchetRecipientData,
  key: string,
): Promise<boolean> {
  const stored = await get_cached_ratchet_delivery(
    delivery_mark_key(opened.message_id, data),
    await opened_binding(opened, address),
  );

  return stored === key;
}

function is_own_ratchet_key(
  vault: EncryptedVault,
  key: string | null,
): boolean {
  if (!key) return false;
  if (vault.ratchet_identity_public === key) return true;

  return (vault.ratchet_previous_keys ?? []).some(
    (previous) => previous.ratchet_identity_public === key,
  );
}

async function sibling_entries(
  opened: OpenedDelivery,
  key: string,
): Promise<Sibling[]> {
  const own = new Set(
    [opened.account_email, ...get_sender_trust_context().own_addresses].map(
      (address) => address.trim().toLowerCase(),
    ),
  );
  const addresses = Object.keys(opened.envelope.recipients).filter(
    (address) => opened.envelope.recipients[address] !== opened.data,
  );
  const ordered = [
    ...addresses.filter((address) => own.has(address.toLowerCase())),
    ...addresses.filter((address) => !own.has(address.toLowerCase())),
  ].slice(0, MAX_PARTNER_ENTRIES);
  const siblings: Sibling[] = [];

  for (const address of ordered) {
    const data = opened.envelope.recipients[address];
    const sibling_key = data ? await delivery_key(data) : null;

    if (data && sibling_key && sibling_key !== key) {
      siblings.push({ address, data, key: sibling_key });
    }
  }

  return siblings;
}

async function opens_as_partner(
  opened: OpenedDelivery,
  sibling: Sibling,
): Promise<boolean> {
  try {
    const tried = await opened.attempt(
      sibling.address,
      opened.account_email,
      opened.sender_email,
      opened.envelope,
      opened.vault,
      sibling.data,
      opened.message_id,
      opened.sent_at,
    );

    return (
      tried.plaintext === opened.plaintext &&
      !is_unauthenticated_plaintext(
        opened.plaintext,
        delivery_mark_key(opened.message_id, sibling.data),
      ) &&
      (await is_verified_opening(
        opened,
        sibling.address,
        sibling.data,
        sibling.key,
      ))
    );
  } catch {
    return false;
  }
}

async function judge_opened_delivery(
  opened: OpenedDelivery,
): Promise<DeliveryVerdict | null> {
  const key = await delivery_key(opened.data);

  if (!key) return null;

  const mark_key = delivery_mark_key(opened.message_id, opened.data);
  const sender_key = await get_cached_ratchet_sender_key(
    mark_key,
    await opened_binding(opened, opened.address),
  );

  if (is_own_ratchet_key(opened.vault, sender_key)) return null;

  const item = await delivery_item(opened.message_id);
  const sender = await delivery_sender_tag(sender_key);
  const now = (): number => Math.floor(Date.now() / 1000);
  const record =
    !is_unauthenticated_plaintext(opened.plaintext, mark_key) &&
    (await is_verified_opening(opened, opened.address, opened.data, key));
  const judge = (siblings: Sibling[]) =>
    with_delivery_log((entries) => {
      const judged = judge_delivery({
        entries,
        key,
        item,
        sender,
        now: now(),
        record,
        siblings: siblings.map((sibling) => sibling.key),
      });

      return { result: judged, changed: judged.changed };
    });
  const first = await judge([]);

  if (!record && first?.verdict === "first") return null;
  if (!first || first.verdict !== "repeat") return first?.verdict ?? null;

  const siblings = await sibling_entries(opened, key);

  if (siblings.length === 0) return "repeat";

  const judged = await judge(siblings);

  if (!judged || judged.verdict !== "repeat") return judged?.verdict ?? null;

  const standing = get_message_sender_identity(opened.message_id);

  try {
    for (const sibling of siblings) {
      if (!judged.candidates.includes(sibling.key)) continue;
      if (!(await opens_as_partner(opened, sibling))) continue;

      const claimed = await with_delivery_log((entries) => {
        const outcome = claim_delivery_partner({
          entries,
          partner: sibling.key,
          item,
          sender,
          now: now(),
        });

        return { result: outcome.claimed, changed: outcome.changed };
      });

      if (claimed) return "partner";
    }
  } finally {
    if (standing) {
      record_message_sender_identity(opened.message_id, standing);
    }
  }

  return "repeat";
}

export function track_delivery<
  T extends { plaintext: string | null; error: unknown },
>(
  attempt: (...args: DeliveryArgs) => Promise<T>,
): (...args: DeliveryArgs) => Promise<T & { opening: DeliveryOpening }> {
  return async (...args) => ({
    ...(await attempt(...args)),
    opening: { attempt, args },
  });
}

async function settle_delivery(
  opening: DeliveryOpening,
  plaintext: string,
): Promise<void> {
  const [address, account_email, sender_email, envelope, vault, data] =
    opening.args;
  const [, , , , , , message_id, sent_at] = opening.args;

  if (!message_id) return;

  const verdict: DeliveryVerdict | null = !data
    ? message_id.includes(":")
      ? "repeat"
      : null
    : await judge_opened_delivery({
        attempt: opening.attempt,
        address,
        account_email,
        sender_email,
        envelope,
        vault,
        data,
        message_id,
        sent_at,
        plaintext,
      });

  if (verdict === "repeat") {
    record_message_sender_identity(message_id, "unverified");
    mark_repeated_delivery(message_id);
  } else if (verdict !== null) {
    clear_repeated_delivery(message_id);
  }
}

export async function delivered(result: {
  plaintext: string | null;
  opening: DeliveryOpening;
}): Promise<string | null> {
  if (result.plaintext === null) return null;

  await settle_delivery(result.opening, result.plaintext).catch(() => null);

  return result.plaintext;
}
