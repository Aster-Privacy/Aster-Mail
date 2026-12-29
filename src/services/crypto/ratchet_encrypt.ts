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
  extract_username_from_email,
  get_recipient_public_key,
} from "../api/keys";

import {
  account_sender_identity,
  type SenderIdentity,
} from "./address_sender_identity";
import {
  array_to_base64,
  array_to_base64_bytes,
  base64_to_array,
} from "./base64";
import { DoubleRatchet, type BootstrapData } from "./double_ratchet";
import type { ReplyBinding } from "./ratchet_state_types";
import { type EncryptedVault } from "./key_manager";
import { verify_ratchet_prekey_bundle_detailed } from "./key_manager_pgp";
import { is_handshake_v5_advertised } from "./crypto_enforcement_policy";
import {
  is_bundle_untrusted,
  settle_own_bundle,
  type BundleVerification,
} from "./ratchet_own_bundle";
import {
  is_signed_ratchet_keys_required,
  is_strict_recipient_bundle_enforced,
} from "./crypto_enforcement_policy";
import { record_bundle_verification } from "./ratchet_verification_status";
import {
  derive_conversation_id,
  get_sync_encryption_key,
  run_serialized_for_conversation,
} from "./ratchet_conversation";
import {
  is_directory_trust_rejected,
  resolve_recipient_bundle,
  resolve_recipient_identity,
  type DirectoryVerdict,
  type ResolvedDirectoryEntry,
} from "./address_identity_directory";
import {
  check_and_pin_identity,
  check_owner_key_pin,
  flag_recipient_untrusted,
  read_peer_downgrade_floor,
  is_recipient_bundle_accepted,
  is_recipient_flagged_untrusted,
  identity_pin_presence,
  type OwnerKeyPinStatus,
} from "./ratchet_identity_pin";
import { get_vault_from_memory } from "./memory_key_store";
import {
  can_seal_recovery_lane,
  recovery_lane_is_post_quantum,
  recovery_lane_transcript,
  type RecoveryLaneData,
  type RecoveryLaneRecipientKeys,
} from "./ratchet_recovery_lane";
import {
  adopt_server_state_before_send,
  seal_lane_with_heal,
  wait_for_send_sync_key,
} from "./ratchet_send_io";
import {
  archive_ratchet_state,
  load_archived_ratchet_states,
  load_ratchet_state,
  save_ratchet_state,
} from "./ratchet_state_store";
import {
  bind_session_owner,
  resolve_session_owner,
} from "./ratchet_session_owner";
import { sync_ratchet_to_server } from "./ratchet_sync";
import { throw_if_send_must_fail_closed } from "./ratchet_send_failure";
import {
  KeyPinUnavailableError,
  PublishedEntryMissingError,
  RecipientPinUnreadableError,
  RecipientKeyUntrustedError,
  mark_authenticated_post_quantum,
  type RatchetRecipientData,
} from "./ratchet_types";
import {
  bundle_has_signed_pq_identity,
  bundle_is_downgraded,
  minimum_x3dh_version,
  perform_x3dh_sender,
  restrict_bundle_to_signed_pq_key,
  signed_bundle_x3dh_floor,
  PQ_IDENTITY_KEY_ID,
  X3DH_VERSION_LEGACY,
  bundle_advertises_account_binding,
  X3DH_VERSION_ACCOUNT_BOUND,
  X3DH_VERSION_ONE_TIME_BOUND,
  type HandshakeBinding,
  type PrekeyBundle,
} from "./x3dh";
import {
  account_binding_verdict,
  account_handshake_binding,
  bound_initiator_fields,
  bound_recipient_fields,
  note_handshake_downgrade,
  note_stripped_lane_pq,
  refuse_classical_fallback,
  same_published_bundle,
  settle_rejected_bundle,
  send_handshake_minimum,
  remembered_x3dh_from_bundle,
  enforce_started_handshake_floor,
  reused_session_below_floor,
  account_binding_stripped,
  strip_account_binding,
} from "./handshake_keys/send_binding";
import { received_session_floor_allows } from "./handshake_version_memory";
import { start_with_fresh_bundle_once } from "./one_time_prekey_watch";
import {
  commit_bundle_owner_pin,
  commit_owner_pin_on_reuse,
  session_contradicts_pin,
} from "./ratchet_owner_pin_reuse";
import { null_unless_unavailable } from "./ratchet_lookup_outcome";
import {
  uncovered_status,
  type SessionPostQuantumStatus,
} from "./post_quantum_floor_status";

import { ignore_error } from "@/lib/ignore_error";
import { zero_uint8_array } from "@/services/crypto/secure_memory";

export async function encrypt_for_ratchet_recipient(
  sender_email: string,
  recipient_email: string,
  recipient_username: string,
  body: string,
  vault: EncryptedVault,
  sender_identity?: SenderIdentity,
  required_recipient_identity?: string,
  local_bundle?: PrekeyBundle,
  captured_owner?: string | null,
): Promise<RatchetRecipientData | null> {
  const owner = await resolve_session_owner(captured_owner);
  const conversation_id = await derive_conversation_id(
    sender_email,
    recipient_email,
  );

  await wait_for_send_sync_key(conversation_id);

  return run_serialized_for_conversation(conversation_id, () =>
    encrypt_for_ratchet_recipient_unlocked(
      conversation_id,
      recipient_email,
      recipient_username,
      body,
      vault,
      sender_identity ?? account_sender_identity(vault),
      required_recipient_identity,
      local_bundle,
      owner,
    ),
  );
}

function address_entry_owner_pin({
  trust,
  owner_pin,
}: DirectoryVerdict): OwnerKeyPinStatus {
  if (trust === "replaced") return "changed";

  return owner_pin ?? (trust === "endorsed" ? "ok" : "first");
}

async function verify_address_entry_bundle(
  bundle: PrekeyBundle,
  pin_id: string,
  directory: DirectoryVerdict,
): Promise<BundleVerification> {
  const flagged_untrusted = await is_recipient_flagged_untrusted(pin_id);

  if (directory.trust === "invalid") {
    return {
      verdict: "tampered",
      format: "v2",
      strict: true,
      owner_pin: "unknown",
      flagged_untrusted,
      accepted_by_user: await is_recipient_bundle_accepted(pin_id, bundle),
      owner_public_key: null,
    };
  }

  const owner_pin = address_entry_owner_pin(directory);

  return {
    verdict: "verified",
    format: "v2",
    strict: directory.trust !== "entry" || directory.owner_pin !== undefined,
    owner_pin,
    flagged_untrusted,
    accepted_by_user: false,
    owner_public_key: directory.owner_public_key ?? null,
    self_bound: true,
    signed_at: directory.signed_at ?? null,
  };
}

async function verify_recipient_bundle(
  bundle: PrekeyBundle,
  recipient_username: string,
  recipient_email: string,
  directory: DirectoryVerdict = { trust: "account" },
): Promise<BundleVerification> {
  const { trust } = directory;

  if (trust !== "account" && trust !== "downgraded") {
    strip_account_binding(bundle);

    return verify_address_entry_bundle(
      bundle,
      (recipient_email ?? recipient_username).toLowerCase(),
      directory,
    );
  }

  const owner_key = await get_recipient_public_key(
    recipient_username,
    recipient_email,
  );
  const owner_public_key = owner_key.data?.public_key ?? null;
  const pin_id = (recipient_email ?? recipient_username).toLowerCase();
  const owner_pin = owner_public_key
    ? await check_owner_key_pin(
        pin_id,
        owner_public_key,
        bundle.kem_identity_key,
        false,
      )
    : "unknown";
  const flagged_untrusted = await is_recipient_flagged_untrusted(pin_id);

  const verification = await verify_ratchet_prekey_bundle_detailed(
    bundle.signed_prekey_signature,
    bundle.kem_identity_key,
    bundle.signed_prekey,
    owner_public_key,
    bundle.pq_kem_public_key ?? null,
  );

  if (
    trust === "downgraded" ||
    verification.verdict !== "verified" ||
    (await account_binding_verdict(bundle, owner_public_key)) !== "verified"
  ) {
    strip_account_binding(bundle);
  }

  const accepted_by_user =
    verification.verdict === "tampered" &&
    (await is_recipient_bundle_accepted(pin_id, bundle));

  return {
    ...verification,
    owner_pin: trust === "downgraded" ? "changed" : owner_pin,
    flagged_untrusted,
    accepted_by_user,
    owner_public_key,
  };
}

export async function is_identity_bound_by_current_bundle(
  peer_email: string,
  identity_key: string,
): Promise<boolean> {
  const peer = peer_email.trim().toLowerCase();
  const username = extract_username_from_email(peer);

  if (!username || !identity_key) return false;

  try {
    const resolved = await resolve_recipient_bundle(username, peer);
    const bundle = resolved?.entry ?? null;

    if (!resolved || !bundle || bundle.kem_identity_key !== identity_key) {
      return false;
    }

    const verification = await verify_recipient_bundle(
      bundle,
      username,
      peer,
      resolved,
    );

    return (
      verification.verdict === "verified" &&
      verification.strict &&
      (verification.owner_pin === "ok" || verification.owner_pin === "first")
    );
  } catch {
    return false;
  }
}

async function refuse_missing_entry_for_pinned_peer(
  pin_id: string,
): Promise<void> {
  const presence = await identity_pin_presence(pin_id);

  if (presence === "absent") return;
  if (presence === "unreadable") throw new RecipientPinUnreadableError(pin_id);

  throw new PublishedEntryMissingError(pin_id);
}

async function pin_read_failure(
  pin_id: string,
): Promise<KeyPinUnavailableError> {
  return (await identity_pin_presence(pin_id)) === "unreadable"
    ? new RecipientPinUnreadableError(pin_id)
    : new KeyPinUnavailableError(pin_id);
}

function is_bundle_verification_rejected(
  verification: BundleVerification,
): boolean {
  return (
    is_bundle_untrusted(verification) ||
    verification.verdict === "tampered" ||
    (is_strict_recipient_bundle_enforced() &&
      verification.verdict !== "verified") ||
    (is_signed_ratchet_keys_required() &&
      !signature_covers_pq_identity(verification))
  );
}

function signature_covers_pq_identity(
  verification: BundleVerification,
): boolean {
  return (
    verification.verdict === "verified" &&
    (verification.strict || verification.self_bound === true)
  );
}

async function signed_session_keys(
  published: PrekeyBundle,
  recipient_username: string,
  recipient_email: string,
  directory?: DirectoryVerdict,
  classical_session = false,
): Promise<boolean> {
  try {
    const verification = await verify_recipient_bundle(
      published,
      recipient_username,
      recipient_email,
      directory,
    );

    return (
      !is_bundle_verification_rejected(verification) &&
      ((classical_session && !published.pq_kem_public_key) ||
        bundle_has_signed_pq_identity(published, signature_covers_pq_identity(verification)))
    );
  } catch {
    return false;
  }
}

function session_lacks_signed_pq_key(bootstrap: BootstrapData | null): boolean {
  return (
    !!bootstrap &&
    (!bootstrap.pq_ciphertext ||
      (bootstrap.pq_key_id !== PQ_IDENTITY_KEY_ID &&
        bootstrap.recipient_pq_signed !== true))
  );
}

function session_below_minimum_x3dh(bootstrap: BootstrapData | null): boolean {
  return (
    !!bootstrap &&
    (bootstrap.x3dh_version ?? X3DH_VERSION_LEGACY) < minimum_x3dh_version()
  );
}

const REPLY_BUNDLE_RECHECK_MS = 24 * 60 * 60 * 1000;

type ReplyRoute =
  | { reuse: PrekeyBundle }
  | { restart: ResolvedDirectoryEntry<PrekeyBundle> };

function is_reply_bundle_check_due(ratchet: DoubleRatchet): boolean {
  const checked_at = ratchet.get_reply_bundle_checked_at();
  const age = Date.now() - (checked_at ?? 0);

  return checked_at === null || age < 0 || age >= REPLY_BUNDLE_RECHECK_MS;
}

async function newer_handshake_offer(
  ratchet: DoubleRatchet,
  recipient_username: string,
  recipient_email: string,
  peer_identity_key: string,
): Promise<ResolvedDirectoryEntry<PrekeyBundle> | "none" | "unavailable"> {
  const resolved = await resolve_recipient_bundle(
    recipient_username,
    recipient_email,
    peer_identity_key,
  );
  const entry = resolved?.entry;

  if (!resolved || !entry || entry.kem_identity_key !== peer_identity_key) {
    return "unavailable";
  }

  const verification = await verify_recipient_bundle(
    entry,
    recipient_username,
    recipient_email,
    resolved,
  );

  if (verification.verdict !== "verified" || !verification.owner_public_key) {
    return "unavailable";
  }

  if (bundle_advertises_account_binding(entry)) return resolved;

  ratchet.set_reply_bundle_checked_at(Date.now());

  return "none";
}

async function can_seal_reply_lane(
  entry: PrekeyBundle,
  conversation_id: string,
  sender_identity: SenderIdentity,
  recipient_email: string,
): Promise<boolean> {
  const keys = resolve_recovery_lane_keys(entry, null);

  if (!keys || !can_seal_recovery_lane(keys)) return false;

  const sealed = await seal_lane_with_heal(
    array_to_base64_bytes(new Uint8Array(32)),
    conversation_id,
    sender_identity,
    recipient_email,
    keys,
    {
      dh_public: sender_identity.identity_public,
      previous_chain_length: 0,
      message_number: 0,
      nonce: "AAAAAAAAAAAAAAAA",
      sent_at: Date.now(),
    },
  );

  return sealed !== undefined;
}

async function has_newer_archived_session(
  conversation_id: string,
  ratchet: DoubleRatchet,
): Promise<boolean> {
  const { created_at } = (await ratchet.serialize()).state;
  const archived = await load_archived_ratchet_states(conversation_id);

  for (const session of archived) {
    if (!session.get_reply_binding()) continue;
    if ((await session.serialize()).state.created_at > created_at) return true;
  }

  return false;
}

async function reply_session_route(
  conversation_id: string,
  ratchet: DoubleRatchet,
  reply: ReplyBinding,
  sender_identity: SenderIdentity,
  recipient_username: string,
  recipient_email: string,
): Promise<ReplyRoute | null> {
  if (
    !reply.pq_used ||
    ratchet.is_unconfirmed_start() ||
    reply.own_identity_key !== sender_identity.identity_public ||
    reply.x3dh_version < minimum_x3dh_version()
  ) {
    return null;
  }

  const pin_id = (recipient_email ?? recipient_username).toLowerCase();

  try {
    if (await has_newer_archived_session(conversation_id, ratchet)) return null;

    const resolved =
      (await resolve_recipient_identity(
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      )) ??
      (await resolve_recipient_bundle(
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      ));
    const entry = resolved?.entry;

    if (
      !resolved ||
      !entry ||
      is_directory_trust_rejected(resolved.trust) ||
      entry.kem_identity_key !== reply.peer_identity_key
    ) {
      return null;
    }

    const verification = await verify_recipient_bundle(
      entry,
      recipient_username,
      recipient_email,
      resolved,
    );
    const covers_pq = signature_covers_pq_identity(verification);
    const signs_pq = bundle_has_signed_pq_identity(entry, covers_pq);

    if (
      is_bundle_verification_rejected(verification) ||
      verification.verdict !== "verified" ||
      (verification.owner_pin !== "ok" && verification.owner_pin !== "first") ||
      !signs_pq ||
      !(await can_seal_reply_lane(
        entry,
        conversation_id,
        sender_identity,
        recipient_email,
      )) ||
      !(await received_session_floor_allows(
        reply.x3dh_version,
        pin_id,
        entry,
      )) ||
      (await session_contradicts_pin(pin_id, reply.peer_identity_key))
    ) {
      return null;
    }

    if (
      reply.x3dh_version < X3DH_VERSION_ACCOUNT_BOUND &&
      is_handshake_v5_advertised() &&
      is_reply_bundle_check_due(ratchet)
    ) {
      const offer = await newer_handshake_offer(
        ratchet,
        recipient_username,
        recipient_email,
        reply.peer_identity_key,
      );

      if (offer === "unavailable") return null;
      if (offer !== "none") return { restart: offer };
    }

    const pinned = await check_and_pin_identity(
      pin_id,
      entry.kem_identity_key,
      covers_pq && verification.owner_pin === "ok",
      true,
      resolved.scoped,
      remembered_x3dh_from_bundle(entry, covers_pq),
      signs_pq,
      verification.signed_at ?? null,
      resolved.trust === "endorsed",
      entry,
    );

    if (pinned !== "ok" && pinned !== "first") return null;

    await commit_owner_pin_on_reuse(
      resolved,
      recipient_username,
      recipient_email,
      entry.kem_identity_key,
    );
    record_bundle_verification(pin_id, verification);

    return { reuse: entry };
  } catch {
    return null;
  }
}

function resolve_recovery_lane_keys(
  bundle: PrekeyBundle | null,
  bootstrap: BootstrapData | null,
): RecoveryLaneRecipientKeys | null {
  const identity_public =
    bundle?.kem_identity_key ?? bootstrap?.recipient_identity_key ?? "";

  if (!identity_public) return null;

  const session_pq_identity_public =
    bootstrap?.recipient_identity_key === identity_public
      ? (bootstrap.recipient_pq_identity_key ?? "")
      : "";
  const pq_identity_public =
    bundle?.pq_kem_public_key || session_pq_identity_public;

  return { identity_public, pq_identity_public };
}

function session_lane_lacks_advertised_pq_key(
  bootstrap: BootstrapData | null,
  advertised_pq_identity_key: string | null | undefined,
): boolean {
  return (
    !!advertised_pq_identity_key &&
    bootstrap?.recipient_pq_identity_key !== advertised_pq_identity_key
  );
}

interface StartedSenderSession {
  ratchet: DoubleRatchet;
  ephemeral_key: string;
  pq_ciphertext?: string;
  pq_key_id?: number;
  x3dh_version?: number;
  one_time_prekey_id?: number;
  signed_prekey_id?: string;
  one_time_prekey_withheld: boolean;
}

async function start_sender_session(
  conversation_id: string,
  sender_identity: SenderIdentity,
  bundle: PrekeyBundle,
  remembered_x3dh_version: number | null = null,
  pq_identity_signed: boolean | null = null,
  binding: HandshakeBinding | null = null,
): Promise<StartedSenderSession> {
  const sender_identity_jwk: JsonWebKey = JSON.parse(
    sender_identity.identity_jwk,
  );
  const x3dh_result = await perform_x3dh_sender(
    sender_identity_jwk,
    pq_identity_signed === null
      ? bundle
      : restrict_bundle_to_signed_pq_key(bundle, pq_identity_signed),
    remembered_x3dh_version,
    binding,
  );

  try {
    const ratchet = await DoubleRatchet.init_sender(
      x3dh_result.shared_secret,
      base64_to_array(bundle.signed_prekey),
      conversation_id,
      bundle.kem_identity_key,
      x3dh_result.session_binding,
    );
    const ephemeral_key = array_to_base64(x3dh_result.ephemeral_public_key);
    const pq_ciphertext =
      x3dh_result.pq_ciphertext && x3dh_result.pq_key_id !== undefined
        ? array_to_base64(x3dh_result.pq_ciphertext)
        : undefined;
    const pq_key_id = pq_ciphertext ? x3dh_result.pq_key_id : undefined;
    const x3dh_version =
      x3dh_result.x3dh_version > X3DH_VERSION_LEGACY
        ? x3dh_result.x3dh_version
        : undefined;

    const bootstrap_data: BootstrapData = {
      ephemeral_key,
      pq_ciphertext,
      pq_key_id,
      sender_identity_key: sender_identity.identity_public,
      recipient_identity_key: bundle.kem_identity_key,
      recipient_pq_identity_key: bundle.pq_kem_public_key ?? undefined,
      x3dh_version,
      ...bound_initiator_fields(x3dh_result.session_binding, binding),
    };

    let one_time_prekey_id: number | undefined;
    let signed_prekey_id: string | undefined;

    if (
      x3dh_result.x3dh_version >= X3DH_VERSION_ONE_TIME_BOUND &&
      x3dh_result.one_time_prekey_id !== undefined
    ) {
      one_time_prekey_id = x3dh_result.one_time_prekey_id;
      signed_prekey_id = x3dh_result.signed_prekey_id;
      bootstrap_data.one_time_prekey_id = one_time_prekey_id;

      if (signed_prekey_id !== undefined) {
        bootstrap_data.signed_prekey_id = signed_prekey_id;
      }
    }

    ratchet.set_bootstrap(bootstrap_data);

    return {
      ratchet,
      ephemeral_key,
      pq_ciphertext,
      pq_key_id,
      x3dh_version,
      one_time_prekey_id,
      signed_prekey_id,
      one_time_prekey_withheld: x3dh_result.one_time_prekey_withheld === true,
    };
  } finally {
    x3dh_result.shared_secret.fill(0);
  }
}

async function start_session_with_fresh_bundle(
  conversation_id: string,
  sender_identity: SenderIdentity,
  bundle: PrekeyBundle,
  covers_pq: boolean,
  remembered_version: number | null,
  bundle_peer: string,
  refetch: () => Promise<{ entry: PrekeyBundle } | null>,
  binding: HandshakeBinding | null,
): Promise<{ started: StartedSenderSession; bundle: PrekeyBundle }> {
  const outcome = await start_with_fresh_bundle_once(
    bundle,
    (candidate) =>
      start_sender_session(
        conversation_id,
        sender_identity,
        restrict_bundle_to_signed_pq_key(candidate, covers_pq),
        signed_bundle_x3dh_floor(candidate, covers_pq, remembered_version),
        null,
        binding,
      ),
    async () => (await refetch())?.entry ?? null,
    same_published_bundle,
    (candidate) => candidate.one_time_prekey_withheld,
    (candidate) => Boolean(candidate.ec_one_time_prekey),
  );

  await enforce_started_handshake_floor(
    bundle_peer,
    outcome,
    remembered_version,
  );

  return { started: outcome.started, bundle: outcome.bundle };
}

async function encrypt_for_ratchet_recipient_unlocked(
  conversation_id: string,
  recipient_email: string,
  recipient_username: string,
  body: string,
  vault: EncryptedVault,
  sender_identity: SenderIdentity | null,
  required_recipient_identity?: string,
  local_bundle?: PrekeyBundle,
  owner: string | null = null,
  reuse_reply_session = true,
): Promise<RatchetRecipientData | null> {
  const refuse_fallback = () =>
    refuse_classical_fallback(
      (recipient_email ?? recipient_username).toLowerCase(),
      local_bundle,
    );
  let state_committed = false;

  try {
    if (!sender_identity) {
      await refuse_fallback();

      return null;
    }

    const stored_ratchet = await load_ratchet_state(conversation_id);
    let ratchet = stored_ratchet;

    if (
      ratchet &&
      required_recipient_identity &&
      (ratchet.get_bootstrap()?.recipient_identity_key ??
        ratchet.get_reply_binding()?.peer_identity_key) !==
        required_recipient_identity
    ) {
      ratchet = null;
    }

    if (ratchet) {
      await adopt_server_state_before_send(conversation_id, ratchet);
    }

    let ephemeral_key_base64 = "";
    let pq_ciphertext_base64: string | undefined;
    let pq_key_id_value: number | undefined;
    let pq_authenticated = false;
    let x3dh_version_value: number | undefined;
    let one_time_prekey_id_value: number | undefined;
    let signed_prekey_id_value: string | undefined;

    let bundle: PrekeyBundle | null = null;
    let resolved_bundle: ResolvedDirectoryEntry<PrekeyBundle> | null = null;

    const reply =
      reuse_reply_session && !local_bundle && !ratchet?.get_bootstrap()
        ? ratchet?.get_reply_binding()
        : null;
    const reply_route =
      ratchet && reply
        ? await reply_session_route(
            conversation_id,
            ratchet,
            reply,
            sender_identity,
            recipient_username,
            recipient_email,
          )
        : null;

    const reuses_reply = !!reply_route && "reuse" in reply_route;

    if (reply_route && "reuse" in reply_route) {
      bundle = reply_route.reuse;
      pq_authenticated = true;
    } else if (reply_route) {
      resolved_bundle = reply_route.restart;
      ratchet = null;
    } else if (ratchet) {
      const bootstrap = ratchet.get_bootstrap();

      const sender_changed =
        !bootstrap ||
        bootstrap.sender_identity_key !== sender_identity.identity_public;

      let recipient_changed = false;

      if (!sender_changed && local_bundle) {
        bundle = local_bundle;
        recipient_changed =
          bootstrap?.recipient_identity_key !== local_bundle.kem_identity_key ||
          session_lane_lacks_advertised_pq_key(
            bootstrap,
            local_bundle.pq_kem_public_key,
          );
      } else if (!sender_changed) {
        const session_identity = bootstrap?.recipient_identity_key;
        const identity = await resolve_recipient_identity(
          recipient_username,
          recipient_email,
          session_identity,
        );

        if (!identity) {
          resolved_bundle = await resolve_recipient_bundle(
            recipient_username,
            recipient_email,
            session_identity,
          );
          bundle = resolved_bundle?.entry ?? null;
        }

        const advertised = identity?.entry ?? bundle;

        const pin_id = (recipient_email ?? recipient_username).toLowerCase();

        recipient_changed =
          (await reused_session_below_floor(bootstrap, pin_id, advertised)) ||
          (await session_contradicts_pin(pin_id, session_identity));

        if (advertised) {
          recipient_changed ||=
            session_identity !== advertised.kem_identity_key ||
            session_lane_lacks_advertised_pq_key(
              bootstrap,
              advertised.pq_kem_public_key,
            );

          if (
            !recipient_changed &&
            session_lacks_signed_pq_key(bootstrap) &&
            advertised.pq_kem_public_key
          ) {
            recipient_changed = await signed_session_keys(
              advertised,
              recipient_username,
              recipient_email,
              identity ?? resolved_bundle ?? undefined,
            );
          }

          if (!recipient_changed && is_signed_ratchet_keys_required()) {
            recipient_changed =
              session_below_minimum_x3dh(bootstrap) ||
              !(await signed_session_keys(
                advertised,
                recipient_username,
                recipient_email,
                identity ?? resolved_bundle ?? undefined,
                !bootstrap?.pq_ciphertext && !bootstrap?.recipient_pq_identity_key,
              ));
          }

          if (!recipient_changed) {
            await commit_owner_pin_on_reuse(
              identity ?? resolved_bundle,
              recipient_username,
              recipient_email,
              advertised.kem_identity_key,
            );
            pq_authenticated =
              !session_lacks_signed_pq_key(bootstrap) &&
              (advertised.pq_kem_public_key
                ? await signed_session_keys(
                    advertised,
                    recipient_username,
                    recipient_email,
                    identity ?? resolved_bundle ?? undefined,
                  )
                : bootstrap?.recipient_pq_signed === true);
          }
        } else if (!recipient_changed) {
          pq_authenticated =
            !session_lacks_signed_pq_key(bootstrap) &&
            bootstrap?.recipient_pq_signed === true;
        }
      }

      if (sender_changed || recipient_changed) {
        ratchet = null;
      }
    }

    if (!ratchet && local_bundle) {
      bundle = local_bundle;

      const started = await start_sender_session(
        conversation_id,
        sender_identity,
        local_bundle,
        null,
        true,
      );

      ratchet = started.ratchet;
      ephemeral_key_base64 = started.ephemeral_key;
      pq_ciphertext_base64 = started.pq_ciphertext;
      pq_key_id_value = started.pq_key_id;
      x3dh_version_value = started.x3dh_version;
      one_time_prekey_id_value = started.one_time_prekey_id;
      signed_prekey_id_value = started.signed_prekey_id;
    } else if (!ratchet) {
      if (!resolved_bundle) {
        resolved_bundle = await resolve_recipient_bundle(
          recipient_username,
          recipient_email,
        );
      }

      bundle = resolved_bundle?.entry ?? null;

      if (!resolved_bundle || !bundle) {
        await refuse_missing_entry_for_pinned_peer(
          (recipient_email ?? recipient_username).toLowerCase(),
        );

        return null;
      }

      if (
        required_recipient_identity &&
        bundle.kem_identity_key !== required_recipient_identity
      ) {
        await refuse_fallback();

        return null;
      }

      const bundle_peer = (recipient_email ?? recipient_username).toLowerCase();

      const bundle_verification = await settle_own_bundle(
        bundle_peer,
        bundle,
        await verify_recipient_bundle(
          bundle,
          recipient_username,
          recipient_email,
          resolved_bundle,
        ),
        vault,
      );

      record_bundle_verification(bundle_peer, bundle_verification);

      const advertises_pq = Boolean(bundle.pq_kem_public_key);
      const covers_pq = signature_covers_pq_identity(bundle_verification);
      const signs_pq = bundle_has_signed_pq_identity(bundle, covers_pq);

      if (is_bundle_untrusted(bundle_verification)) {
        await flag_recipient_untrusted(bundle_peer);
        throw new RecipientKeyUntrustedError(recipient_email);
      }

      const floor = await read_peer_downgrade_floor(bundle_peer);
      if (floor === "unreadable") {
        throw await pin_read_failure(bundle_peer);
      }

      const pq_refused = !signs_pq && floor.pq_signed_seen;
      const pq_downgraded =
        pq_refused ||
        (!advertises_pq && floor.pq_seen) ||
        bundle_is_downgraded(bundle);

      const bundle_rejected =
        pq_downgraded || is_bundle_verification_rejected(bundle_verification);

      if (bundle_rejected) {
        if (pq_downgraded) {
          console.warn("ratchet prekey bundle dropped its post-quantum key");
        } else if (import.meta.env.DEV) {
          console.warn("ratchet prekey bundle failed verification");
        }

        await settle_rejected_bundle(bundle_peer, floor, {
          downgraded: pq_downgraded,
          verified:
            pq_refused &&
            bundle_verification.verdict === "verified" &&
            !is_bundle_verification_rejected(bundle_verification),
        });

        return null;
      }

      const identity_pin_status = await check_and_pin_identity(
        bundle_peer,
        bundle.kem_identity_key,
        covers_pq && bundle_verification.owner_pin === "ok",
        advertises_pq,
        resolved_bundle.scoped,
        remembered_x3dh_from_bundle(bundle, covers_pq),
        signs_pq,
        bundle_verification.signed_at ?? null,
        resolved_bundle.trust === "endorsed",
        bundle,
      );

      if (identity_pin_status === "drift") {
        await flag_recipient_untrusted(bundle_peer);
        throw new RecipientKeyUntrustedError(recipient_email);
      }

      if (identity_pin_status === "unreadable") {
        throw new RecipientPinUnreadableError(bundle_peer);
      }

      if (identity_pin_status === "unknown") {
        throw new KeyPinUnavailableError(bundle_peer);
      }

      await commit_bundle_owner_pin(
        bundle_peer,
        bundle_verification,
        bundle.kem_identity_key,
        recipient_email,
        identity_pin_status === "first",
      );

      let started: StartedSenderSession;

      const pinned_floor = await read_peer_downgrade_floor(bundle_peer);

      if (pinned_floor === "unreadable") {
        throw await pin_read_failure(bundle_peer);
      }

      const remembered_version = await send_handshake_minimum(
        bundle_peer,
        pinned_floor,
        bundle,
        covers_pq,
      );

      const outcome = await start_session_with_fresh_bundle(
        conversation_id,
        sender_identity,
        bundle,
        covers_pq,
        remembered_version,
        bundle_peer,
        () => resolve_recipient_bundle(recipient_username, recipient_email),
        await account_handshake_binding(
          bundle,
          bundle_verification.owner_public_key,
          vault,
        ),
      );

      started = outcome.started;
      bundle = outcome.bundle;
      pq_authenticated = signs_pq && !!started.pq_ciphertext;

      ratchet = started.ratchet;
      ephemeral_key_base64 = started.ephemeral_key;
      pq_ciphertext_base64 = started.pq_ciphertext;
      pq_key_id_value = started.pq_key_id;
      x3dh_version_value = started.x3dh_version;
      one_time_prekey_id_value = started.one_time_prekey_id;
      signed_prekey_id_value = started.signed_prekey_id;
    } else {
      const bootstrap = ratchet.get_bootstrap();

      if (bootstrap) {
        ephemeral_key_base64 = bootstrap.ephemeral_key;
        pq_ciphertext_base64 = bootstrap.pq_ciphertext;
        pq_key_id_value = bootstrap.pq_key_id;
        x3dh_version_value = bootstrap.x3dh_version;
        one_time_prekey_id_value = bootstrap.one_time_prekey_id;
        signed_prekey_id_value = bootstrap.signed_prekey_id;
      }
    }

    const session_bootstrap = ratchet.get_bootstrap();

    if (pq_authenticated && session_bootstrap) {
      ratchet.set_bootstrap({ ...session_bootstrap, recipient_pq_signed: true });
    }

    const recovery_keys = resolve_recovery_lane_keys(
      bundle,
      ratchet.get_bootstrap(),
    );

    if (!can_seal_recovery_lane(recovery_keys)) {
      if (import.meta.env.DEV) {
        console.warn(
          "no recovery lane keys for recipient; routing via PGP fallback",
        );
      }

      await refuse_fallback();

      return null;
    }

    if (
      (pq_ciphertext_base64 || reuses_reply) &&
      !recovery_lane_is_post_quantum(recovery_keys)
    ) {
      if (import.meta.env.DEV) {
        console.warn(
          "recovery lane lacks a post-quantum key; routing via PGP fallback",
        );
      }

      await note_stripped_lane_pq(recipient_email, local_bundle);

      return null;
    }

    const { message: encrypted, message_key } =
      await ratchet.encrypt_returning_message_key(body);

    let recovery: RecoveryLaneData | undefined;
    const seal_lane = async () => {
      const lane_message_key = array_to_base64_bytes(message_key);

      try {
        return await seal_lane_with_heal(
          lane_message_key,
          conversation_id,
          sender_identity,
          recipient_email,
          recovery_keys,
          recovery_lane_transcript(encrypted, Date.now()),
        );
      } finally {
        zero_uint8_array(message_key);
        zero_uint8_array(lane_message_key);
      }
    };

    if (reuses_reply) {
      recovery = await seal_lane().catch(() => undefined);

      if (!recovery) {
        return encrypt_for_ratchet_recipient_unlocked(
          conversation_id,
          recipient_email,
          recipient_username,
          body,
          vault,
          sender_identity,
          required_recipient_identity,
          local_bundle,
          owner,
          false,
        );
      }
    }

    state_committed = true;

    if (stored_ratchet && stored_ratchet !== ratchet) {
      await archive_ratchet_state(await stored_ratchet.serialize(), { owner });
    }

    bind_session_owner(ratchet, owner);
    await save_ratchet_state(ratchet, null, owner);

    if (!reuses_reply) recovery = await seal_lane();

    const sync_key_send = await get_sync_encryption_key();

    if (sync_key_send) {
      try {
        await sync_ratchet_to_server(ratchet, sync_key_send);
      } catch (caught) {
        ignore_error(
          "services/crypto/ratchet_encrypt:encrypt_for_ratchet_recipient_unlocked",
          caught,
        );
      }
    }

    const recipient_data: RatchetRecipientData = {
      ...(ephemeral_key_base64
        ? { ephemeral_key: ephemeral_key_base64 }
        : {}),
      header: encrypted.header,
      ciphertext: encrypted.ciphertext,
      nonce: encrypted.nonce,
      ...(encrypted.kc ? { kc: encrypted.kc } : {}),
      ...(recovery ? { recovery } : {}),
    };

    if (pq_ciphertext_base64 && pq_key_id_value !== undefined) {
      recipient_data.pq_ciphertext = pq_ciphertext_base64;
      recipient_data.pq_key_id = pq_key_id_value;
    }

    if (pq_authenticated && (reuses_reply || recipient_data.pq_ciphertext)) {
      mark_authenticated_post_quantum(recipient_data);
    }

    if (x3dh_version_value !== undefined) {
      recipient_data.x3dh_v = x3dh_version_value;
    }

    Object.assign(
      recipient_data,
      bound_recipient_fields(
        x3dh_version_value,
        session_bootstrap?.initiator_fingerprint,
      ),
    );

    if (
      (x3dh_version_value ?? 0) >= X3DH_VERSION_ONE_TIME_BOUND &&
      one_time_prekey_id_value !== undefined
    ) {
      recipient_data.opk_id = one_time_prekey_id_value;

      if (signed_prekey_id_value !== undefined) {
        recipient_data.spk_id = signed_prekey_id_value;
      }
    }

    return recipient_data;
  } catch (err) {
    throw_if_send_must_fail_closed(err, state_committed);

    if (import.meta.env.DEV) {
      console.warn("ratchet encrypt failed; routing via PGP fallback", err);
    }

    await note_handshake_downgrade(
      err,
      (recipient_email ?? recipient_username).toLowerCase(),
    );

    await refuse_fallback();

    return null;
  }
}

export type PostQuantumRecipientStatus =
  | "supported"
  | "unsupported"
  | "unverified"
  | "downgraded"
  | "untrusted";

async function session_post_quantum_status(
  bootstrap: BootstrapData,
  recipient_username: string,
  recipient_email: string,
): Promise<SessionPostQuantumStatus> {
  const resolved = await resolve_recipient_identity(
    recipient_username,
    recipient_email,
    bootstrap.recipient_identity_key,
  ).catch(null_unless_unavailable);

  if (!resolved) return "unverified";

  const identity = resolved.entry;

  if (
    bootstrap.recipient_identity_key !== identity.kem_identity_key ||
    session_lane_lacks_advertised_pq_key(
      bootstrap,
      identity.pq_kem_public_key,
    ) ||
    (session_lacks_signed_pq_key(bootstrap) && !!identity.pq_kem_public_key)
  ) {
    return "renewing";
  }

  if (
    session_lacks_signed_pq_key(bootstrap) ||
    bootstrap.recipient_pq_identity_key !== identity.pq_kem_public_key
  ) {
    return uncovered_status(identity.pq_kem_public_key);
  }

  return (await signed_session_keys(
    identity,
    recipient_username,
    recipient_email,
    resolved,
  ))
    ? "supported"
    : uncovered_status(identity.pq_kem_public_key);
}

export async function recipient_post_quantum_status(
  sender_email: string,
  recipient_email: string,
  recipient_username: string,
  observed_identities?: Record<string, string>,
  flag_untrusted = true,
): Promise<PostQuantumRecipientStatus> {
  const note_identity = (identity_key: string | undefined): void => {
    if (observed_identities && identity_key) {
      observed_identities[recipient_email.toLowerCase()] = identity_key;
    }
  };
  const conversation_id = await derive_conversation_id(
    sender_email,
    recipient_email,
  );

  const existing = await load_ratchet_state(conversation_id);
  const bootstrap = existing?.get_bootstrap();

  if (bootstrap) {
    const session_status = await session_post_quantum_status(
      bootstrap,
      recipient_username,
      recipient_email,
    );

    if (session_status !== "renewing") {
      note_identity(bootstrap.recipient_identity_key);

      return session_status;
    }
  }

  const resolved = await resolve_recipient_bundle(
    recipient_username,
    recipient_email,
  );
  const bundle = resolved?.entry ?? null;

  if (!resolved || !bundle) return "unsupported";

  note_identity(bundle.kem_identity_key);

  const peer = (recipient_email ?? recipient_username).toLowerCase();
  const verification = await settle_own_bundle(
    peer,
    bundle,
    await verify_recipient_bundle(
      bundle,
      recipient_username,
      recipient_email,
      resolved,
    ),
    get_vault_from_memory(),
    false,
  );

  if (is_bundle_untrusted(verification)) {
    if (flag_untrusted) await flag_recipient_untrusted(peer);

    return "untrusted";
  }

  const covers_pq = signature_covers_pq_identity(verification);

  if (
    !is_bundle_verification_rejected(verification) &&
    bundle_has_signed_pq_identity(bundle, covers_pq)
  ) {
    return (await account_binding_stripped(peer, bundle))
      ? "downgraded"
      : "supported";
  }

  const vouched =
    verification.verdict === "verified" || verification.verdict === "legacy";

  if (!vouched) return uncovered_status(bundle.pq_kem_public_key);

  const signs_pq = bundle_has_signed_pq_identity(bundle, covers_pq);

  if (bundle_is_downgraded(bundle)) return "downgraded";
  if (signs_pq) return "unverified";

  const floor = await read_peer_downgrade_floor(peer);

  if (floor === "unreadable") throw await pin_read_failure(peer);

  const dropped_pq = !bundle.pq_kem_public_key && floor.pq_seen;

  return floor.pq_signed_seen || dropped_pq
    ? "downgraded"
    : uncovered_status(bundle.pq_kem_public_key);
}
