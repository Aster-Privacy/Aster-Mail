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
import { get_recipient_public_key } from "./api/keys";
import {
  account_sender_identity,
  derive_address_sender_identity,
  type SenderIdentity,
} from "./crypto/address_sender_identity";
import { resolve_address_send_state } from "./crypto/address_identity_directory";
import { confirm_internal_key_trust } from "./key_trust_consent";
import {
  canonical_address_form,
  is_primary_address,
  local_account_bundle,
  local_address_bundle,
  type AddressEntryKeys,
} from "./crypto/address_identity_entry";
import { ensure_ratchet_keys } from "./crypto/ensure_ratchet_keys";
import { with_remembered_post_quantum } from "./crypto/post_quantum_floor_status";
import { type IdentityPinPresence } from "./crypto/ratchet_identity_pin";
import { clear_ratchet_lookup_misses } from "./crypto/ratchet_prekey_bundle";
import { record_peer_identity_event } from "./crypto/ratchet_verification_status";
import { type SenderHistoryRefusal } from "./crypto/sender_history_refusal";
import type { PrekeyBundle } from "./crypto/x3dh";
import {
  encrypt_message_multi,
  type EncryptedVault,
} from "./crypto/key_manager";
import {
  get_passphrase_from_memory,
  get_vault_from_memory,
  has_passphrase_in_memory,
} from "./crypto/memory_key_store";
import {
  KeyPinUnavailableError,
  RecipientPinUnreadableError,
  RecipientKeyUntrustedError,
  RecoveryLaneUnavailableError,
  build_ratchet_envelope,
  encrypt_for_ratchet_recipient,
  is_authenticated_post_quantum_recipient_data,
  recipient_post_quantum_status,
} from "./crypto/ratchet_manager";
import { is_account_key_unproven } from "./account_key_standing";
import {
  assert_account_key_proven,
  assert_owner_key_trusted,
  assert_pgp_fallback_allowed,
  identity_pin_before_send,
  known_sender_refusal,
  sender_history_before_send,
  owner_key_pinned_before_send,
  resolve_own_username_for_key_lookup,
  resolve_username_for_key_lookup,
} from "./send_queue_recipients";
import { derive_conversation_id } from "./crypto/ratchet_conversation";
import { has_ratchet_state } from "./crypto/ratchet_state_store";
import { is_internal_recipient } from "./recipient_classification";
import {
  RatchetArchiveUnavailableError,
  RatchetLookupUnavailableError,
} from "./crypto/ratchet_lookup_outcome";
import {
  LaneKeyRecordRefusedError,
  PublishedEntryMissingError,
} from "./crypto/ratchet_types";
import { HandshakeFloorRefusedError } from "./crypto/handshake_version_memory";
import { CrossTabLockTimeoutError } from "./crypto/ratchet_cross_tab_lock";
import { StaleRatchetStateError } from "./crypto/ratchet_state_revision";
import { RatchetSendIncompleteError } from "./crypto/ratchet_send_failure";
import { retry_on_ratchet_lock_timeout } from "./send_queue_ratchet_lock_retry";
import { find_consent_mismatches } from "./crypto/post_quantum_consent_binding";
import {
  grant_covers,
  unchecked_allowance,
  type PostQuantumGrant,
} from "./crypto/post_quantum_grant";
import {
  RecipientKeyUncheckedError,
  RecipientVerificationUnreadableError,
} from "./crypto/ratchet_types";
import { read_unchecked_identity } from "./crypto/safety_number_standing";
import {
  find_unregistered_aster_addresses,
  missing_recipient_key_error,
} from "./recipient_existence";
import {
  PostQuantumUnavailableError,
  create_error,
  post_quantum_shortfall_message,
  recipient_keys_unavailable_error,
  recipient_not_on_aster_error,
  type EncryptionResult,
  type PostQuantumShortfall,
  type SendReadinessResult,
} from "./send_queue_types";

import { derive_own_public_key } from "@/utils/email_crypto";
import { load_openpgp } from "@/services/crypto/openpgp_loader";
import { capture_session_owner } from "@/services/crypto/ratchet_session_owner";
import { check_envelope_coverage } from "./crypto/envelope_coverage";
import { note_undecryptable_signal } from "./crypto/undecryptable_signals";
import { preflight_server_state } from "./crypto/ratchet_send_io";
import {
  RatchetStateLookupUnavailableError,
  RatchetStateMissingError,
} from "./crypto/ratchet_sync";
import { BundleUnreadableError } from "./crypto/bundle_decode";
import { get_active_translations } from "@/lib/i18n/translations";
import { normalize_address_ignoring_dots } from "@/utils/address_dots";

function map_ratchet_error(err: unknown): unknown {
  if (err instanceof HandshakeFloorRefusedError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_handshake_weaker,
    );
  }

  if (
    err instanceof BundleUnreadableError ||
    err instanceof PublishedEntryMissingError
  ) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_bundle_unreadable,
    );
  }

  if (err instanceof LaneKeyRecordRefusedError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_lane_key_refused,
    );
  }

  if (err instanceof RecoveryLaneUnavailableError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.cannot_send_no_recovery_key,
    );
  }

  if (err instanceof RecipientKeyUncheckedError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unchecked,
    );
  }

  if (err instanceof RecipientKeyUntrustedError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_untrusted,
    );
  }

  if (err instanceof RecipientVerificationUnreadableError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_verification_unreadable,
    );
  }

  if (err instanceof RecipientPinUnreadableError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.recipient_key_unreadable,
    );
  }

  if (err instanceof RatchetStateMissingError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.conversation_state_missing,
    );
  }

  if (err instanceof RatchetStateLookupUnavailableError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.conversation_state_unconfirmed,
    );
  }

  if (err instanceof RatchetArchiveUnavailableError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.conversation_state_storage_failed,
    );
  }

  if (
    err instanceof KeyPinUnavailableError ||
    err instanceof RatchetLookupUnavailableError
  ) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.key_trust_check_failed,
    );
  }

  if (err instanceof StaleRatchetStateError) {
    return create_error(
      "encryption_failed",
      get_active_translations().errors.conversation_state_busy,
    );
  }

  if (
    err instanceof CrossTabLockTimeoutError ||
    err instanceof RatchetSendIncompleteError
  ) {
    return create_error(
      "encryption_failed",
      get_active_translations().common.something_went_wrong_try_again,
    );
  }

  return err;
}

export function check_send_readiness_internal(): SendReadinessResult {
  const vault = get_vault_from_memory();

  if (!vault || !vault.identity_key) {
    return {
      ready: false,
      error: create_error(
        "vault_unavailable",
        get_active_translations().errors.encryption_keys_not_loaded,
      ),
    };
  }

  if (!has_passphrase_in_memory()) {
    return {
      ready: false,
      error: create_error(
        "vault_unavailable",
        get_active_translations().errors.session_expired_reenter,
      ),
    };
  }

  return { ready: true };
}

async function shortfall_reason(
  recipient: string,
  ratchet_sender: string | undefined,
): Promise<"unsupported" | "unverified" | "downgraded"> {
  try {
    const username = await resolve_username_for_key_lookup(recipient);

    if (!username) {
      return await with_remembered_post_quantum(recipient, "unsupported");
    }

    if (!ratchet_sender) return "unverified";

    const status = await recipient_post_quantum_status(
      ratchet_sender,
      recipient,
      username,
      undefined,
      false,
    );

    return await with_remembered_post_quantum(
      recipient,
      status === "unsupported" || status === "downgraded"
        ? status
        : "unverified",
    );
  } catch {
    return "unverified";
  }
}

async function post_quantum_error(
  recipients: string[],
  ratchet_sender: string | undefined,
): Promise<PostQuantumUnavailableError> {
  const shortfall: PostQuantumShortfall = {
    missing: recipients,
    downgraded: [],
    unverified: [],
  };

  for (const recipient of recipients) {
    const reason = await shortfall_reason(recipient, ratchet_sender);

    if (reason !== "unsupported") shortfall[reason].push(recipient);
  }

  return new PostQuantumUnavailableError(
    post_quantum_shortfall_message(shortfall),
    recipients,
    shortfall.downgraded,
    shortfall.unverified,
  );
}

export interface PostQuantumCoverage {
  missing: string[];
  downgraded: string[];
  unverified: string[];
  untrusted: string[];
  unreadable: string[];
  identities?: Record<string, string>;
  unchecked?: Record<string, string>;
}

async function without_own_addresses(
  recipients: string[],
  sender_email: string,
): Promise<string[]> {
  try {
    const { learn_own_addresses, own_address_forms } =
      await import("./send_private_bcc");

    await learn_own_addresses(recipients, sender_email);

    const own_forms = await own_address_forms(sender_email);

    return recipients.filter(
      (recipient) => !own_forms.has(canonical_address_form(recipient)),
    );
  } catch {
    return recipients;
  }
}

async function has_open_session(
  ratchet_sender: string,
  recipient: string,
): Promise<boolean> {
  return has_ratchet_state(
    await derive_conversation_id(
      ratchet_sender,
      recipient.trim().toLowerCase(),
    ),
  );
}

export async function has_session_with(
  recipient: string,
  sender_email: string,
): Promise<boolean> {
  return has_open_session(
    await resolve_ratchet_sender(sender_email),
    recipient,
  );
}

export async function check_post_quantum_status(
  recipients: string[],
  sender_email?: string,
): Promise<PostQuantumCoverage> {
  const coverage: PostQuantumCoverage = {
    missing: [],
    downgraded: [],
    unverified: [],
    untrusted: [],
    unreadable: [],
    identities: {},
  };

  if (!sender_email) return coverage;

  const internal_recipients = recipients.filter(is_internal_recipient);

  if (internal_recipients.length === 0) return coverage;

  const ratchet_sender = await resolve_ratchet_sender(sender_email);
  const checked_recipients = await without_own_addresses(
    internal_recipients,
    sender_email,
  );

  for (const recipient of checked_recipients) {
    const username = await resolve_username_for_key_lookup(recipient);

    if (!username) {
      coverage.missing.push(recipient);

      if (
        (await with_remembered_post_quantum(recipient, "unsupported")) ===
        "downgraded"
      ) {
        coverage.downgraded.push(recipient);
      }

      continue;
    }

    const unchecked = await read_unchecked_identity(recipient);

    if (unchecked) {
      coverage.unchecked = {
        ...coverage.unchecked,
        [recipient.toLowerCase()]: unchecked,
      };
    }

    try {
      const read_status = async () =>
        with_remembered_post_quantum(
          recipient,
          await recipient_post_quantum_status(
            ratchet_sender,
            recipient,
            username,
            coverage.identities,
          ),
        );
      const lacks_bundle = () =>
        !coverage.identities?.[recipient.toLowerCase()];
      let status = await read_status();

      if (status === "supported") continue;

      if (status !== "untrusted" && lacks_bundle()) {
        const refusal = await known_sender_refusal(
          recipient,
          await has_open_session(ratchet_sender, recipient),
        );

        if (refusal === "unreadable") {
          coverage.unreadable.push(recipient);
          continue;
        }
        if (refusal === "drift") {
          clear_ratchet_lookup_misses();
          status = await read_status();

          if (status === "supported") continue;
          if (status !== "untrusted" && lacks_bundle()) {
            record_peer_identity_event(recipient, "untrusted");
            status = "untrusted";
          }
        }
      }

      if (
        status !== "untrusted" &&
        (lacks_bundle() ||
          !(await has_open_session(ratchet_sender, recipient))) &&
        (await is_account_key_unproven(recipient))
      ) {
        status = "untrusted";
      }

      if (status === "untrusted") {
        coverage.untrusted.push(recipient);
        continue;
      }

      coverage.missing.push(recipient);

      if (status === "downgraded") coverage.downgraded.push(recipient);
      if (status === "unverified") coverage.unverified.push(recipient);
    } catch (err) {
      if (err instanceof RecipientPinUnreadableError) {
        coverage.unreadable.push(recipient);
        continue;
      }

      throw map_ratchet_error(err);
    }
  }

  await check_self_copy_trust(sender_email, checked_recipients, coverage);

  return coverage;
}

async function check_self_copy_trust(
  sender_email: string,
  internal_recipients: string[],
  coverage: PostQuantumCoverage,
): Promise<void> {
  if (!is_internal_recipient(sender_email)) return;

  const ratchet_sender = await resolve_ratchet_sender(sender_email);
  const sender_lower = ratchet_sender.toLowerCase();

  if (internal_recipients.some((r) => r.toLowerCase() === sender_lower)) {
    return;
  }

  const username = await resolve_own_username_for_key_lookup(ratchet_sender);

  if (!username) return;

  try {
    const status = await recipient_post_quantum_status(
      ratchet_sender,
      ratchet_sender,
      username,
    );

    if (status === "untrusted") coverage.untrusted.push(sender_lower);
  } catch (err) {
    if (err instanceof RecipientPinUnreadableError) {
      coverage.unreadable.push(sender_lower);

      return;
    }

    throw map_ratchet_error(err);
  }
}

export async function check_post_quantum_coverage(
  recipients: string[],
  sender_email?: string,
): Promise<string[]> {
  const coverage = await check_post_quantum_status(recipients, sender_email);

  return coverage.missing;
}

async function resolve_ratchet_sender(sender_email: string): Promise<string> {
  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);
  const primary_email = account?.user?.email;

  if (primary_email && is_primary_address(sender_email, primary_email)) {
    return normalize_address_ignoring_dots(sender_email);
  }

  return sender_email;
}

export async function sender_uses_account_key(
  sender_email: string | undefined,
): Promise<boolean> {
  if (!sender_email) return true;

  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);
  const primary_email = account?.user?.email;

  return is_primary_address(sender_email, primary_email);
}

const ADDRESS_MISMATCH_STATUS = 422;

async function resolve_own_lookup_username(
  sender_email: string,
): Promise<string | null> {
  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);

  return (
    account?.user?.username ??
    (await resolve_own_username_for_key_lookup(sender_email).catch(() => null))
  );
}

export async function resolve_sender_identity(
  sender_email: string,
  vault: EncryptedVault,
): Promise<SenderIdentity> {
  const errors = get_active_translations().errors;
  const account = account_sender_identity(vault);

  if (!account) {
    throw create_error("encryption_failed", errors.failed_encrypt_envelope);
  }

  if (await sender_uses_account_key(sender_email)) {
    return account;
  }

  const state = await resolve_address_send_state(
    vault,
    sender_email,
    await resolve_own_lookup_username(sender_email),
  );

  if (state === "inactive") return account;

  if (state === "unavailable") {
    throw create_error("encryption_failed", errors.failed_encrypt_envelope);
  }

  const derived =
    state === "active"
      ? derive_address_sender_identity(vault.ratchet_identity_key, sender_email)
      : null;

  if (!derived) {
    throw create_error(
      "encryption_failed",
      errors.failed_encrypt_envelope,
      ADDRESS_MISMATCH_STATUS,
    );
  }

  return derived;
}

async function warn_self_copy_skipped(): Promise<void> {
  const { show_toast } = await import("@/components/toast/simple_toast");

  show_toast(
    get_active_translations().errors.sent_copy_keys_missing,
    "warning",
  );
}

function own_local_bundle(
  vault: EncryptedVault,
  sender_email: string,
  uses_address_identity: boolean,
): PrekeyBundle | undefined {
  const keys: AddressEntryKeys | null = uses_address_identity
    ? local_address_bundle(vault, sender_email)
    : local_account_bundle(vault);

  return keys ? { ...keys, address_scoped: uses_address_identity } : undefined;
}

async function ratchet_send_failure(
  err: unknown,
  internal_recipients: string[],
) {
  const unregistered =
    await find_unregistered_aster_addresses(internal_recipients);

  return unregistered.length > 0
    ? recipient_not_on_aster_error(unregistered)
    : map_ratchet_error(err);
}

async function with_key_review<T>(
  recipient: string,
  sender_email: string,
  encrypt: () => Promise<T>,
): Promise<T> {
  try {
    return await encrypt();
  } catch (err) {
    const unreadable =
      err instanceof RecipientPinUnreadableError &&
      !(err instanceof RecipientVerificationUnreadableError);
    const changed =
      err instanceof RecipientKeyUntrustedError &&
      !(err instanceof RecipientKeyUncheckedError);

    if (!changed && !unreadable) throw err;

    const answer = await confirm_internal_key_trust(
      changed ? [recipient] : [],
      unreadable ? [recipient] : [],
      sender_email,
    );

    if (answer !== "trusted") throw err;

    return encrypt();
  }
}

export async function encrypt_for_recipients(
  body: string,
  recipients: string[],
  sender_email?: string,
  post_quantum_grant?: PostQuantumGrant,
  captured_owner?: string | null,
): Promise<EncryptionResult> {
  const internal_recipients = recipients.filter(is_internal_recipient);

  if (internal_recipients.length === 0) {
    return { encrypted_body: body, is_encrypted: false };
  }

  const has_external_recipients = recipients.some(
    (r) => !is_internal_recipient(r),
  );

  const as_result = (ciphertext: string): EncryptionResult =>
    has_external_recipients
      ? {
          encrypted_body: body,
          is_encrypted: false,
          internal_encrypted_body: ciphertext,
        }
      : { encrypted_body: ciphertext, is_encrypted: true };

  const owner =
    captured_owner !== undefined
      ? captured_owner
      : await capture_session_owner();
  let vault = get_vault_from_memory();

  if (sender_email && vault) {
    await ensure_ratchet_keys();
    vault = get_vault_from_memory();
  }

  const pinned_before = new Map<string, boolean>();
  const identity_before = new Map<string, IdentityPinPresence>();
  const history_before = new Map<string, SenderHistoryRefusal>();

  if (
    sender_email &&
    vault?.ratchet_identity_key &&
    vault?.ratchet_identity_public
  ) {
    for (const recipient of internal_recipients) {
      pinned_before.set(
        recipient.toLowerCase(),
        await owner_key_pinned_before_send(recipient),
      );
      identity_before.set(
        recipient.toLowerCase(),
        await identity_pin_before_send(recipient),
      );
      history_before.set(
        recipient.toLowerCase(),
        await sender_history_before_send(recipient),
      );
    }

    const ratchet_sender = await resolve_ratchet_sender(sender_email);

    try {
      await retry_on_ratchet_lock_timeout(() =>
        preflight_server_state(ratchet_sender, [
          ...internal_recipients,
          ratchet_sender,
        ]),
      );
    } catch (err) {
      throw await ratchet_send_failure(err, internal_recipients);
    }

    for (const [recipient, history] of history_before) {
      if (
        history === null &&
        (await has_open_session(ratchet_sender, recipient))
      ) {
        history_before.set(recipient, "drift");
      }
    }

    const sender_identity = await resolve_sender_identity(
      ratchet_sender,
      vault,
    );

    const ratchet_results: Record<
      string,
      Awaited<ReturnType<typeof encrypt_for_ratchet_recipient>>
    > = {};
    const pgp_only: string[] = [];
    const own_address_identity =
      sender_identity.identity_public === vault.ratchet_identity_public
        ? undefined
        : sender_identity.identity_public;
    const own_address = ratchet_sender.toLowerCase();
    const own_bundle = own_local_bundle(
      vault,
      ratchet_sender,
      own_address_identity !== undefined,
    );

    for (const recipient of internal_recipients) {
      const username = await resolve_username_for_key_lookup(recipient);

      if (!username) {
        pgp_only.push(recipient);
        continue;
      }

      let result: Awaited<ReturnType<typeof encrypt_for_ratchet_recipient>>;

      const encrypt_once = () =>
        with_key_review(recipient, ratchet_sender, () =>
          retry_on_ratchet_lock_timeout(() =>
            encrypt_for_ratchet_recipient(
              ratchet_sender,
              recipient,
              username,
              body,
              vault,
              sender_identity,
              recipient.toLowerCase() === own_address
                ? own_address_identity
                : undefined,
              recipient.toLowerCase() === own_address ? own_bundle : undefined,
              owner,
              unchecked_allowance(post_quantum_grant, recipient),
            ),
          ),
        );

      try {
        result = await encrypt_once();

        if (
          !result &&
          history_before.get(recipient.toLowerCase()) === "drift" &&
          (await known_sender_refusal(
            recipient,
            await has_open_session(ratchet_sender, recipient),
          )) === "drift"
        ) {
          clear_ratchet_lookup_misses();
          result = await encrypt_once();
        }
      } catch (err) {
        throw await ratchet_send_failure(err, internal_recipients);
      }

      if (result) {
        ratchet_results[recipient.toLowerCase()] = result;
      } else {
        pgp_only.push(recipient);
      }
    }

    if (Object.keys(ratchet_results).length > 0) {
      const sender_lower = ratchet_sender.toLowerCase();

      if (!internal_recipients.some((r) => r.toLowerCase() === sender_lower)) {
        const sender_username =
          await resolve_own_username_for_key_lookup(ratchet_sender);

        if (sender_username) {
          let self_result: Awaited<
            ReturnType<typeof encrypt_for_ratchet_recipient>
          >;

          try {
            self_result = await with_key_review(
              ratchet_sender,
              ratchet_sender,
              () =>
                retry_on_ratchet_lock_timeout(() =>
                  encrypt_for_ratchet_recipient(
                    ratchet_sender,
                    ratchet_sender,
                    sender_username,
                    body,
                    vault,
                    sender_identity,
                    own_address_identity,
                    own_bundle,
                    owner,
                  ),
                ),
            );
          } catch (err) {
            if (!(err instanceof PublishedEntryMissingError)) {
              throw await ratchet_send_failure(err, internal_recipients);
            }

            self_result = null;
          }

          if (self_result) {
            ratchet_results[sender_lower] = self_result;
          } else {
            await warn_self_copy_skipped().catch(() => undefined);
          }
        }
      }
    }

    if (Object.keys(ratchet_results).length > 0) {
      const recipient_bodies: Record<string, string> = {};

      for (const recipient of pgp_only) {
        recipient_bodies[recipient] = await seal_with_pgp(body, [recipient], {
          sender_email,
          vault,
          pinned_before,
          identity_before,
          history_before,
          grant: post_quantum_grant,
        });
      }

      const non_pq = Object.entries(ratchet_results)
        .filter(
          ([recipient, data]) =>
            recipient !== own_address &&
            !is_authenticated_post_quantum_recipient_data(data),
        )
        .map(([recipient]) => recipient);
      const refused = await find_consent_mismatches(
        ratchet_sender,
        non_pq,
        post_quantum_grant,
      );

      if (refused.length > 0) {
        throw await post_quantum_error(refused, ratchet_sender);
      }

      const envelope = build_ratchet_envelope(
        sender_identity.identity_public,
        ratchet_results as Record<
          string,
          NonNullable<(typeof ratchet_results)[string]>
        >,
      );

      const envelope_recipients = internal_recipients.filter(
        (recipient) => !pgp_only.includes(recipient),
      );
      const coverage = check_envelope_coverage(envelope, envelope_recipients);

      if (!coverage.covered) {
        note_undecryptable_signal("send_coverage_gap");

        throw create_error(
          "encryption_failed",
          get_active_translations().errors.failed_encrypt_envelope,
        );
      }

      return pgp_only.length > 0
        ? { ...as_result(envelope), recipient_bodies }
        : as_result(envelope);
    }
  }

  return as_result(
    await seal_with_pgp(body, internal_recipients, {
      sender_email,
      vault,
      pinned_before,
      identity_before,
      history_before,
      grant: post_quantum_grant,
    }),
  );
}

interface PgpSealContext {
  sender_email?: string;
  vault: ReturnType<typeof get_vault_from_memory>;
  pinned_before: Map<string, boolean>;
  identity_before: Map<string, IdentityPinPresence>;
  history_before: Map<string, SenderHistoryRefusal>;
  grant?: PostQuantumGrant;
}

async function seal_with_pgp(
  body: string,
  internal_recipients: string[],
  {
    sender_email,
    vault,
    pinned_before,
    identity_before,
    history_before,
    grant,
  }: PgpSealContext,
): Promise<string> {
  const unconsented = internal_recipients.filter(
    (recipient) => !grant_covers(grant, recipient),
  );

  if (unconsented.length > 0) {
    const unregistered = await find_unregistered_aster_addresses(unconsented);

    if (unregistered.length > 0) {
      throw recipient_not_on_aster_error(unregistered);
    }

    throw await post_quantum_error(
      unconsented,
      sender_email
        ? await resolve_ratchet_sender(sender_email).catch(() => undefined)
        : undefined,
    );
  }

  const public_keys: string[] = [];

  for (const recipient of internal_recipients) {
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

    await assert_pgp_fallback_allowed(
      recipient,
      pinned_before.get(recipient.toLowerCase()),
      identity_before.get(recipient.toLowerCase()),
      history_before.get(recipient.toLowerCase()),
    );
    await assert_owner_key_trusted(
      recipient,
      key_response.data.public_key,
      pinned_before.get(recipient.toLowerCase()),
    );
    await assert_account_key_proven(recipient);
    public_keys.push(key_response.data.public_key);
  }

  if (public_keys.length === 0) {
    throw recipient_keys_unavailable_error(internal_recipients);
  }

  await load_openpgp();

  try {
    const passphrase = get_passphrase_from_memory();
    const signs_with_account_key = await sender_uses_account_key(sender_email);
    const signing_key =
      signs_with_account_key && vault?.identity_key && passphrase
        ? [vault.identity_key, ...(vault.previous_keys ?? [])].map(
            (armored_secret_key) => ({ armored_secret_key, passphrase }),
          )
        : undefined;
    const own_public_key = signs_with_account_key
      ? await derive_own_public_key()
      : null;

    if (own_public_key) public_keys.push(own_public_key);

    return await encrypt_message_multi(body, public_keys, signing_key);
  } catch {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.failed_encrypt_envelope,
    );
  }
}

export async function seal_body_for_self(
  body: string,
  sender_email: string,
): Promise<string> {
  const failure = () =>
    create_error(
      "encryption_failed",
      get_active_translations().errors.failed_encrypt_envelope,
    );

  const vault = get_vault_from_memory();
  const own_public_key = await derive_own_public_key();

  if (!vault || !own_public_key) throw failure();

  await load_openpgp();

  try {
    const passphrase = get_passphrase_from_memory();
    const signs_with_account_key = await sender_uses_account_key(sender_email);
    const signing_key =
      signs_with_account_key && vault.identity_key && passphrase
        ? [vault.identity_key, ...(vault.previous_keys ?? [])].map(
            (armored_secret_key) => ({ armored_secret_key, passphrase }),
          )
        : undefined;

    return await encrypt_message_multi(body, [own_public_key], signing_key);
  } catch {
    throw failure();
  }
}
