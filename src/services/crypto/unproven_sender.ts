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
import type { EncryptedVault } from "./key_manager";
import type { RatchetEnvelope, RatchetRecipientData } from "./ratchet_types";
import type { SenderIdentityContinuity } from "./sender_identity_authentication";

import {
  extract_username_from_email,
  get_recipient_public_key,
} from "../api/keys";

import { resolve_recipient_identity } from "./address_identity_directory";
import { is_below_remembered_x3dh } from "./handshake_version_memory";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { get_vault_owner_id } from "./memory_key_store";
import { owner_claim_standing } from "./opening_owner_claim";
import { upload_to_escrow } from "./message_escrow";
import {
  check_owner_key_pin,
  is_recipient_flagged_untrusted,
  read_peer_downgrade_floor,
} from "./ratchet_identity_pin";
import { judge_opening, opening_key_standing } from "./ratchet_opening_verdict";
import {
  get_cached_ratchet_sender_key,
  read_cached_opening,
  set_cached_ratchet_plaintext,
  type CachedOpeningState,
} from "./ratchet_plaintext_cache";
import { is_shown_unverified_without_commitment } from "./ratchet_commitment_date";
import {
  get_message_sender_identity,
  is_downgraded_plaintext,
  is_unauthenticated_plaintext,
  record_message_sender_identity,
} from "./ratchet_verification_status";
import { authenticate_sender_identity } from "./sender_identity_authentication";
import { standing_confirms } from "./sender_key_retirement";
import { opening_undecided } from "./undecided_openings";
import { is_weak_bootstrap_session } from "./first_contact_notice";

export interface UnprovenCandidate {
  account_email: string;
  sender_email: string;
  identity_key: string;
  data: RatchetRecipientData;
  vault: EncryptedVault;
  plaintext: string;
  message_id: string;
  dedupe_key: string;
  binding: Parameters<typeof read_cached_opening>[1];
  sent_at: number | undefined;
  continuity: () => Promise<SenderIdentityContinuity>;
}

export async function keeps_handshake_strength(
  data: RatchetRecipientData,
  vault: EncryptedVault,
  sender_email: string,
): Promise<boolean> {
  if (!data.ephemeral_key) return true;
  if (!data.pq_ciphertext && vault.ratchet_pq_identity_public) return false;

  const floor = await read_peer_downgrade_floor(sender_email.toLowerCase());

  return (
    floor !== "unreadable" &&
    !is_below_remembered_x3dh(data.x3dh_v, floor.x3dh_version)
  );
}

const DIRECTORY_ANSWER_MS = 5 * 60 * 1000;

interface DirectoryAnswer {
  at: number;
  resolved: Awaited<ReturnType<typeof resolve_recipient_identity>>;
  owner_public_key: string | null;
}

const directory_answers = new Map<string, DirectoryAnswer>();

export function clear_unproven_sender_cache(): void {
  directory_answers.clear();
}

async function directory_answer(
  peer: string,
  identity_key: string,
): Promise<DirectoryAnswer | null> {
  const username = extract_username_from_email(peer);

  if (!username) return null;

  const owner = get_vault_owner_id();
  const slot = JSON.stringify([owner, peer, identity_key]);
  const held = directory_answers.get(slot);

  if (held && Date.now() - held.at < DIRECTORY_ANSWER_MS) return held;

  const resolved = await resolve_recipient_identity(
    username,
    peer,
    undefined,
    true,
  );
  let owner_public_key: string | null = null;

  if (resolved && !resolved.scoped) {
    const owner_key = await get_recipient_public_key(username, peer);

    owner_public_key = owner_key.data?.public_key ?? null;
    if (!owner_public_key && owner_key.code !== "NOT_FOUND") return null;
  }

  const answer = { at: Date.now(), resolved, owner_public_key };

  if (resolved && get_vault_owner_id() === owner) {
    directory_answers.set(slot, answer);
  }

  return answer;
}

type OwnerSignature = "signed" | "unsigned" | "unfinished";

async function owner_signature_of(
  peer: string,
  identity_key: string,
): Promise<OwnerSignature> {
  if (await is_recipient_flagged_untrusted(peer)) return "unsigned";

  const answer = await directory_answer(peer, identity_key).catch(() => null);

  if (!answer) return "unfinished";

  const { resolved, owner_public_key } = answer;
  const entry = resolved?.entry;

  if (!resolved || !entry || entry.kem_identity_key !== identity_key) {
    return "unsigned";
  }

  if (resolved.trust === "downgraded") return "unsigned";

  if (resolved.scoped) {
    return resolved.trust === "endorsed" ||
      (resolved.trust === "entry" &&
        (resolved.owner_pin === "ok" || resolved.owner_pin === "first"))
      ? "signed"
      : "unsigned";
  }

  if (!owner_public_key) return "unsigned";

  const verification = await verify_ratchet_prekey_bundle_detailed(
    entry.signed_prekey_signature,
    entry.kem_identity_key,
    entry.signed_prekey,
    owner_public_key,
    entry.pq_kem_public_key ?? null,
  );

  if (verification.verdict !== "verified" || !verification.strict) {
    return "unsigned";
  }

  const owner_pin = await check_owner_key_pin(
    peer,
    owner_public_key,
    entry.kem_identity_key,
    false,
  );

  return owner_pin === "ok" || owner_pin === "first" ? "signed" : "unsigned";
}

async function is_only_unproven(
  candidate: UnprovenCandidate,
  peer: string,
  opening: CachedOpeningState,
): Promise<boolean> {
  const { account_email, identity_key, sent_at, binding, dedupe_key } =
    candidate;

  if (opening.downgraded || opening.opening_gap === false) return false;
  if (opening.unsettled || (await opening_undecided(dedupe_key, binding))) {
    return false;
  }

  const saved_key = await get_cached_ratchet_sender_key(dedupe_key, binding);

  if (saved_key !== identity_key) return false;

  if (opening.opening_gap === undefined) {
    const { data, vault } = candidate;

    if (!(await keeps_handshake_strength(data, vault, peer))) return false;
    if (
      !data.ephemeral_key &&
      (await is_weak_bootstrap_session(
        binding.conversation_id,
        opening.weak_session,
      ))
    ) {
      return false;
    }
  }

  const claim = await owner_claim_standing(
    candidate.data,
    peer,
    opening.owner_fingerprint,
  );

  if (claim !== "none" && claim !== "matched") return false;

  const continuity = await candidate.continuity();

  if (continuity !== "known" && continuity !== "new") return false;

  const clean = await judge_opening(
    account_email,
    peer,
    opening.account_unbound,
    opening.sent_at,
    opening.server_sent_at,
  );

  if (clean !== "clean") return false;

  const standing = await opening_key_standing(peer, identity_key, sent_at);

  if (standing === "unavailable") {
    return false;
  }
  if (!standing_confirms(standing)) return false;

  const signature = await owner_signature_of(peer, identity_key);

  if (signature === "unfinished") {
    return false;
  }
  if (signature !== "signed") return false;

  return (
    (await authenticate_sender_identity(peer, identity_key, sent_at, false)) ===
    "verified"
  );
}

async function save_reason(
  candidate: UnprovenCandidate,
  opening: CachedOpeningState,
): Promise<void> {
  const { dedupe_key, plaintext, binding, identity_key } = candidate;

  if (opening.opening_gap !== undefined || !opening.unconfirmed_sender) return;

  await set_cached_ratchet_plaintext(
    dedupe_key,
    plaintext,
    false,
    binding,
    true,
    identity_key,
    { opening_gap: true },
  );
  await upload_to_escrow(dedupe_key, plaintext, binding, true, false, {
    account_unbound: opening.account_unbound,
    sent_at: opening.sent_at,
    server_sent_at: opening.server_sent_at,
  });
}

export async function settle_unproven_sender(
  candidate: UnprovenCandidate,
): Promise<void> {
  const { message_id, plaintext, dedupe_key, data } = candidate;

  if (get_message_sender_identity(message_id) !== "unverified") return;
  if (is_unauthenticated_plaintext(plaintext, dedupe_key)) return;
  if (is_downgraded_plaintext(plaintext, dedupe_key)) return;
  if (is_shown_unverified_without_commitment(data)) return;

  try {
    const peer = candidate.sender_email.trim().toLowerCase();
    const opening = await read_cached_opening(dedupe_key, candidate.binding);

    if (!opening || !(await is_only_unproven(candidate, peer, opening))) return;
    if (get_message_sender_identity(message_id) !== "unverified") return;

    record_message_sender_identity(message_id, "unproven");
    await save_reason(candidate, opening);
  } catch {
    return;
  }
}

type LabelledArgs = [
  owner_id: string,
  our_email: string,
  account_email: string,
  sender_email: string,
  envelope: RatchetEnvelope,
  vault: EncryptedVault,
  data: RatchetRecipientData | null,
  message_id: string | undefined,
  sent_at?: number,
  ...rest: unknown[],
];

interface LabelDeps {
  build_dedupe_key: (message_id: string, data: RatchetRecipientData) => string;
  derive_conversation_id: (a: string, b: string) => Promise<string>;
  sender_continuity: (
    our_email: string,
    sender_email: string,
    identity_key: string,
    vault: EncryptedVault,
    session_bound: boolean,
  ) => Promise<SenderIdentityContinuity>;
}

export function labelled_attempt<
  A extends unknown[],
  R extends { plaintext: string | null },
>(attempt: (...args: A) => Promise<R>, deps: LabelDeps) {
  const { build_dedupe_key, derive_conversation_id, sender_continuity } = deps;

  return async (...args: A): Promise<R> => {
    const result = await attempt(...args);
    const [
      owner_id,
      our_email,
      account_email,
      sender_email,
      envelope,
      vault,
      data,
      message_id,
      sent_at,
    ] = args as unknown as LabelledArgs;
    const identity_key = envelope.sender_identity_key;

    if (result.plaintext === null || !data || !identity_key || !message_id) {
      return result;
    }

    await settle_unproven_sender({
      account_email,
      sender_email,
      identity_key,
      data,
      vault,
      plaintext: result.plaintext,
      message_id,
      dedupe_key: build_dedupe_key(message_id, data),
      binding: {
        sender: sender_email,
        conversation_id: await derive_conversation_id(our_email, sender_email),
        owner_id,
      },
      sent_at,
      continuity: () =>
        sender_continuity(our_email, sender_email, identity_key, vault, true),
    });

    return result;
  };
}
