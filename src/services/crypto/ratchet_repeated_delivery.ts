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
  is_partner_entry,
  judge_delivery,
  position_key,
  type DeliveryJudgment,
  type DeliveryVerdict,
} from "./delivery_log";
import { with_delivery_log } from "./delivery_log_store";
import { get_vault_owner_id } from "./memory_key_store";
import {
  get_cached_ratchet_delivery,
  get_cached_ratchet_position,
  get_cached_ratchet_sender_key,
  read_cached_opening,
  type PlaintextBinding,
} from "./ratchet_plaintext_cache";
import { is_repeated_opening } from "./session_opening_record";
import {
  clear_repeated_delivery,
  clear_unauthenticated_plaintext,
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
  owner?: string | null,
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
  owner?: string | null;
  plaintext: string;
}

interface Sibling {
  address: string;
  data: RatchetRecipientData;
  key: string;
  position: string | null;
}

interface OpeningProof {
  delivery: boolean;
  position: boolean;
}

interface PartnerProof {
  key: string | null;
  position: string | null;
  sender_key: string | null;
}

type PartnerResult = "same" | "different" | "unavailable";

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
    owner_id: get_vault_owner_id(),
  };
}

async function opening_proof(
  opened: OpenedDelivery,
  { address, data, key, position }: Sibling,
): Promise<OpeningProof> {
  const mark_key = delivery_mark_key(opened.message_id, data);

  if (is_unauthenticated_plaintext(opened.plaintext, mark_key)) {
    return { delivery: false, position: false };
  }

  const binding = await opened_binding(opened, address);
  const delivery =
    (await get_cached_ratchet_delivery(mark_key, binding)) === key;
  const proof = {
    delivery,
    position:
      position !== null &&
      (delivery ||
        (await get_cached_ratchet_position(mark_key, binding)) === position),
  };

  return (proof.delivery || proof.position) &&
    (await read_cached_opening(mark_key, binding))?.unsettled
    ? { delivery: false, position: false }
    : proof;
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
  sender_key: string | null,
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
      siblings.push({
        address,
        data,
        key: sibling_key,
        position: await position_key(sender_key, data),
      });
    }
  }

  return siblings;
}

function lacks_own_proof(opened: OpenedDelivery): boolean {
  return is_unauthenticated_plaintext(
    opened.plaintext,
    delivery_mark_key(opened.message_id, opened.data),
  );
}

function accept_partner_proof(opened: OpenedDelivery): boolean {
  if (!lacks_own_proof(opened)) return false;

  clear_unauthenticated_plaintext(
    opened.plaintext,
    delivery_mark_key(opened.message_id, opened.data),
  );

  return true;
}

async function settle_partner_proof(
  opened: OpenedDelivery,
  siblings: Sibling[],
  item: string,
  sender: string,
): Promise<PartnerResult> {
  const owned = await with_delivery_log<Sibling[]>((entries) => ({
    result: siblings.filter(
      ({ key, position }) =>
        is_partner_entry(entries.get(key), item, sender) ||
        (position !== null &&
          is_partner_entry(entries.get(position), item, sender)),
    ),
    changed: [],
  }));

  let result: PartnerResult = "unavailable";

  for (const sibling of owned ?? []) {
    const shown = await partner_proof(opened, sibling);

    if (shown === "different") result = "different";
    else if (shown !== "unavailable") return "same";
  }

  return result;
}

async function partner_proof(
  opened: OpenedDelivery,
  sibling: Sibling,
): Promise<PartnerProof | "different" | "unavailable"> {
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
      opened.owner,
    );

    if (tried.plaintext === null) return "unavailable";

    const sender_key = await get_cached_ratchet_sender_key(
      delivery_mark_key(opened.message_id, sibling.data),
      await opened_binding(opened, sibling.address),
    );

    if (is_own_ratchet_key(opened.vault, sender_key)) return "unavailable";

    const position =
      sibling.position ?? (await position_key(sender_key, sibling.data));
    const proof = await opening_proof(
      { ...opened, plaintext: tried.plaintext },
      { ...sibling, position },
    );

    if (!proof.delivery && !proof.position) return "unavailable";
    if (tried.plaintext !== opened.plaintext) return "different";

    return {
      key: proof.delivery ? sibling.key : null,
      position: proof.position ? position : null,
      sender_key,
    };
  } catch {
    return "unavailable";
  }
}

function opens_again(opened: OpenedDelivery): Promise<boolean> {
  return is_repeated_opening(
    opened.sender_email,
    opened.data,
    delivery_mark_key(opened.message_id, opened.data),
  );
}

async function judge_opened_delivery(
  opened: OpenedDelivery,
): Promise<DeliveryVerdict | null> {
  try {
    return await judge_with_log(opened);
  } catch (caught) {
    if (await opens_again(opened)) return "repeat";
    throw caught;
  }
}

async function judge_with_log(
  opened: OpenedDelivery,
): Promise<DeliveryVerdict | null> {
  const key = await delivery_key(opened.data);
  const mark_key = delivery_mark_key(opened.message_id, opened.data);
  const sender_key = await get_cached_ratchet_sender_key(
    mark_key,
    await opened_binding(opened, opened.address),
  );

  if (is_own_ratchet_key(opened.vault, sender_key)) return null;
  if (!key) return sender_key ? "repeat" : null;

  const item = await delivery_item(opened.message_id);
  const sender = await delivery_sender_tag(sender_key);
  const now = (): number => Math.floor(Date.now() / 1000);
  const position = await position_key(sender_key, opened.data);
  const proof = await opening_proof(opened, {
    address: opened.address,
    data: opened.data,
    key,
    position,
  });
  const repeated = await opens_again(opened);
  const judge = (siblings: Sibling[]) =>
    with_delivery_log<DeliveryJudgment>((entries) => {
      if (
        repeated &&
        !entries.has(key) &&
        !(position && entries.has(position))
      ) {
        return {
          result: { verdict: "repeat", changed: [], candidates: [] },
          changed: [],
        };
      }

      const judged = judge_delivery({
        entries,
        key,
        position: proof.position ? position : null,
        item,
        sender,
        now: now(),
        record: proof.delivery,
        siblings: siblings.flatMap((sibling) => [
          sibling.key,
          ...(sibling.position ? [sibling.position] : []),
        ]),
      });

      return { result: judged, changed: judged.changed };
    });
  const first = await judge([]);

  if (!proof.delivery && !proof.position && first?.verdict === "first") {
    return null;
  }
  if (!first) return repeated ? "repeat" : null;
  if (first.verdict !== "repeat") return first.verdict;

  const siblings = await sibling_entries(opened, key, sender_key);

  if (siblings.length === 0) return "repeat";

  const judged = await judge(siblings);

  if (!judged) return null;
  if (judged.verdict !== "repeat" && judged.verdict !== "partner") {
    return judged.verdict;
  }

  const standing = get_message_sender_identity(opened.message_id);
  let accepted = false;

  try {
    if (judged.verdict === "partner") {
      const shown = await settle_partner_proof(opened, siblings, item, sender);

      if (shown === "different") return "repeat";
      if (shown === "same") accepted = accept_partner_proof(opened);

      return "partner";
    }

    for (const sibling of siblings) {
      if (
        !judged.candidates.includes(sibling.key) ||
        (sibling.position && !judged.candidates.includes(sibling.position))
      ) {
        continue;
      }

      const shown = await partner_proof(opened, sibling);

      if (typeof shown === "string") continue;

      const partner_sender = await delivery_sender_tag(
        shown.sender_key ?? sender_key,
      );
      const claimed = await with_delivery_log((entries) => {
        const outcome = claim_delivery_partner({
          entries,
          partner: shown.key,
          position: shown.position,
          item,
          sender: partner_sender,
          now: now(),
        });

        return { result: outcome.claimed, changed: outcome.changed };
      });

      if (claimed) {
        accepted = accept_partner_proof(opened);

        return "partner";
      }
    }
  } finally {
    if (standing && !accepted) {
      record_message_sender_identity(opened.message_id, standing);
    }
  }

  return "repeat";
}

export function track_delivery<
  T extends { plaintext: string | null; error: unknown },
>(
  attempt: (owner_id: string | null, ...args: DeliveryArgs) => Promise<T>,
): (...args: DeliveryArgs) => Promise<T & { opening: DeliveryOpening }> {
  const owner_id = get_vault_owner_id();
  const under_account = (...args: DeliveryArgs) => attempt(owner_id, ...args);

  return async (...args) => ({
    ...(await under_account(...args)),
    opening: { attempt: under_account, args },
  });
}

async function settle_delivery(
  opening: DeliveryOpening,
  plaintext: string,
): Promise<void> {
  const [address, account_email, sender_email, envelope, vault, data] =
    opening.args;
  const [, , , , , , message_id, sent_at, owner] = opening.args;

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
        owner,
        plaintext,
      });

  if (verdict === "repeat") {
    record_message_sender_identity(message_id, "unverified");
    mark_repeated_delivery(message_id);
  } else if (verdict !== null) {
    clear_repeated_delivery(message_id);
  }
}

function leave_undecided(message_id: string | undefined): void {
  if (!message_id) return;
  if (get_message_sender_identity(message_id) === "mismatch") return;

  record_message_sender_identity(message_id, "unverified");
}

export async function delivered(result: {
  plaintext: string | null;
  opening: DeliveryOpening;
}): Promise<string | null> {
  if (result.plaintext === null) return null;

  await settle_delivery(result.opening, result.plaintext).catch(() =>
    leave_undecided(result.opening.args[6]),
  );

  return result.plaintext;
}
