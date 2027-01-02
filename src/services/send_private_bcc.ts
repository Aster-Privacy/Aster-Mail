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
import type { Attachment } from "@/components/compose/compose_shared";

import {
  encrypt_for_recipients,
  seal_body_for_self,
} from "./send_queue_body_encryption";
import { capture_session_owner } from "./crypto/ratchet_session_owner";
import { canonical_address_form } from "./crypto/address_identity_entry";
import { has_session, sent_body_lists_files } from "./listed_file_support";
import {
  is_account_key_awaiting_proof,
  is_account_key_unproven,
} from "./account_key_standing";
import { fetch_internal_public_keys } from "./send_queue_recipients";
import {
  learned_own_forms_for,
  store_learned_own_forms,
} from "./own_address_registry";
import { is_internal_recipient } from "./recipient_classification";
import {
  create_error,
  recipient_keys_unavailable_error,
  type EncryptionResult,
} from "./send_queue_types";
import {
  encrypt_attachments_for_send,
  type EncryptedAttachmentForSend,
} from "./crypto/attachment_crypto";

import { derive_own_public_key } from "@/utils/email_crypto";
import { get_active_translations } from "@/lib/i18n/translations";
import type { PostQuantumGrant } from "@/services/crypto/post_quantum_grant";

export interface PrivateBccEncryption extends EncryptionResult {
  recipient_bodies?: Record<string, string>;
}

export interface PrivateBccRecipients {
  to: string[];
  cc?: string[];
  bcc?: string[];
}

function unique_lower(addresses: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const address of addresses) {
    const key = address.trim().toLowerCase();

    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(address.trim());
  }

  return result;
}

export function hidden_internal_bcc(
  recipients: PrivateBccRecipients,
): string[] {
  const visible = new Set(
    [...recipients.to, ...(recipients.cc ?? [])].map((r) =>
      r.trim().toLowerCase(),
    ),
  );

  return unique_lower(recipients.bcc ?? []).filter(
    (r) => is_internal_recipient(r) && !visible.has(r.toLowerCase()),
  );
}

export const SELF_COPY_REQUIRED_CODE = "SELF_COPY_REQUIRED";

export class SelfCopyRequiredError extends Error {
  addresses: string[];

  constructor(addresses: string[]) {
    super(SELF_COPY_REQUIRED_CODE);
    this.addresses = addresses;
  }
}

async function current_account_id(): Promise<string | null> {
  const { get_current_account_id } = await import("@/services/account_manager");

  return get_current_account_id().catch(() => null);
}

async function own_alias_forms(): Promise<Set<string>> {
  const forms = new Set<string>();

  try {
    const { list_all_aliases, decrypt_aliases } =
      await import("@/services/api/aliases");
    const listed = await list_all_aliases();

    if (listed.error) return forms;

    for (const alias of await decrypt_aliases(listed.aliases)) {
      const form = canonical_address_form(alias.full_address);

      if (form) forms.add(form);
    }
  } catch {
    return forms;
  }

  return forms;
}

async function own_domain_matches(candidates: string[]): Promise<Set<string>> {
  const matched = new Set<string>();
  const wanted = new Set(
    candidates
      .map((address) => address.trim().toLowerCase().split("@")[1] ?? "")
      .filter(Boolean),
  );

  if (wanted.size === 0) return matched;

  try {
    const { list_domains, list_domain_addresses, decrypt_domain_addresses } =
      await import("@/services/api/domains");
    const listed = await list_domains();

    for (const domain of listed.data?.domains ?? []) {
      const name = domain.domain_name.toLowerCase();

      if (!wanted.has(name) || domain.status !== "active") continue;

      const own_forms = new Set<string>();
      const response = await list_domain_addresses(domain.id);

      for (const address of await decrypt_domain_addresses(
        response.data?.addresses ?? [],
      )) {
        const form = canonical_address_form(`${address.local_part}@${name}`);

        if (form) own_forms.add(form);
      }

      for (const candidate of candidates) {
        const form = canonical_address_form(candidate);

        if (
          form.endsWith(`@${name}`) &&
          (domain.catch_all_enabled || own_forms.has(form))
        ) {
          matched.add(form);
        }
      }
    }
  } catch {
    return matched;
  }

  return matched;
}

export async function learn_own_addresses(
  addresses: string[],
  sender_email: string,
): Promise<number> {
  const account_id = await current_account_id();

  if (!account_id) return 0;

  const candidates = unique_lower(addresses).filter(
    (address) => canonical_address_form(address) !== "",
  );

  if (candidates.length === 0) return 0;

  const known = await session_own_forms(sender_email);
  const unknown = candidates.filter(
    (address) => !known.has(canonical_address_form(address)),
  );
  let verified: Set<string> = new Set();

  if (unknown.length > 0) {
    verified = await own_alias_forms();

    const remaining = unknown.filter(
      (address) => !verified.has(canonical_address_form(address)),
    );

    if (remaining.length > 0) {
      for (const form of await own_domain_matches(remaining)) {
        verified.add(form);
      }
    }
  }

  const accepted = candidates
    .map((address) => canonical_address_form(address))
    .filter((form) => known.has(form) || verified.has(form));

  return store_learned_own_forms(account_id, accepted);
}

async function held_own_forms(): Promise<Set<string>> {
  try {
    const account_id = await current_account_id();

    if (!account_id) return new Set();

    const { held_own_address_forms } =
      await import("./crypto/own_address_lookup");
    const { is_buried_own_address, is_doubted_own_address } =
      await import("./crypto/own_address_tombstones");
    const held = await held_own_address_forms();

    if ((await current_account_id()) !== account_id) return new Set();

    return new Set(
      [...held].filter(
        (form) =>
          !is_buried_own_address(account_id, form) &&
          !is_doubted_own_address(account_id, form),
      ),
    );
  } catch {
    return new Set();
  }
}

export async function own_address_forms(
  sender_email: string,
): Promise<Set<string>> {
  const forms = await session_own_forms(sender_email);

  for (const form of await held_own_forms()) forms.add(form);

  return forms;
}

async function session_own_forms(sender_email: string): Promise<Set<string>> {
  const account_id = await current_account_id();
  const forms = learned_own_forms_for(account_id);
  const sender_form = canonical_address_form(sender_email);

  if (sender_form) forms.add(sender_form);

  const { get_current_account } = await import("@/services/account_manager");
  const account = await get_current_account().catch(() => null);
  const primary_form = canonical_address_form(account?.user?.email ?? "");

  if (primary_form) forms.add(primary_form);

  return forms;
}

export function own_internal_recipients(
  recipients: PrivateBccRecipients,
  own_forms: Set<string>,
): string[] {
  const all = [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ];

  return unique_lower(all).filter((r) => {
    const form = canonical_address_form(r);

    return is_internal_recipient(r) && form !== "" && own_forms.has(form);
  });
}

function shared_targets(
  recipients: PrivateBccRecipients,
  own_forms: Set<string> = new Set(),
): string[] {
  const hidden = new Set(
    hidden_internal_bcc(recipients).map((r) => r.toLowerCase()),
  );

  return [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ].filter(
    (r) =>
      !hidden.has(r.trim().toLowerCase()) &&
      !(is_internal_recipient(r) && own_forms.has(canonical_address_form(r))),
  );
}

export async function encrypt_with_private_bcc(
  body: string,
  recipients: PrivateBccRecipients,
  sender_email: string,
  post_quantum_grant?: PostQuantumGrant,
): Promise<PrivateBccEncryption> {
  const owner = await capture_session_owner();
  const hidden = hidden_internal_bcc(recipients);
  const all = [
    ...recipients.to,
    ...(recipients.cc ?? []),
    ...(recipients.bcc ?? []),
  ];

  const own_forms = await own_address_forms(sender_email);
  const own_recipients = own_internal_recipients(recipients, own_forms);

  if (hidden.length === 0 && own_recipients.length === 0) {
    return encrypt_for_recipients(
      body,
      all,
      sender_email,
      post_quantum_grant,
      owner,
    );
  }

  const own_lower = new Set(own_recipients.map((r) => r.toLowerCase()));
  const targets = shared_targets(recipients, own_forms);
  const has_external = targets.some((r) => !is_internal_recipient(r));
  const shared_internal = targets.filter(is_internal_recipient);

  const shared =
    shared_internal.length === 0 && own_recipients.length > 0
      ? {
          encrypted_body: await seal_body_for_self(body, sender_email),
          is_encrypted: true,
        }
      : await encrypt_for_recipients(
          body,
          shared_internal.length > 0 ? shared_internal : [sender_email],
          sender_email,
          post_quantum_grant,
          owner,
        );

  const recipient_bodies: Record<string, string> = {
    ...shared.recipient_bodies,
  };

  for (const recipient of unique_lower([...hidden, ...own_recipients])) {
    if (own_lower.has(recipient.toLowerCase())) {
      recipient_bodies[recipient] = await seal_body_for_self(
        body,
        sender_email,
      );
      continue;
    }

    const own = await encrypt_for_recipients(
      body,
      [recipient],
      sender_email,
      post_quantum_grant,
      owner,
    );

    if (!own.is_encrypted) {
      throw create_error(
        "encryption_failed",
        get_active_translations().errors.failed_encrypt_envelope,
      );
    }
    recipient_bodies[recipient] = own.encrypted_body;
  }

  if (!shared.is_encrypted) {
    throw create_error(
      "encryption_failed",
      get_active_translations().errors.failed_encrypt_envelope,
    );
  }

  return has_external
    ? {
        encrypted_body: body,
        is_encrypted: false,
        internal_encrypted_body: shared.encrypted_body,
        recipient_bodies,
      }
    : {
        encrypted_body: shared.encrypted_body,
        is_encrypted: true,
        recipient_bodies,
      };
}

interface AttachmentRecipientKeys {
  keys: string[];
  listed_only: Record<string, string>;
}

async function recipient_keys_for_attachments(
  addresses: string[],
  own_forms: Set<string>,
  first_contacts: ReadonlySet<string>,
  sender_email: string,
): Promise<AttachmentRecipientKeys> {
  const own: string[] = [];
  const others: string[] = [];

  for (const address of addresses) {
    if (
      is_internal_recipient(address) &&
      own_forms.has(canonical_address_form(address))
    ) {
      own.push(address);
    } else {
      others.push(address);
    }
  }

  const keys: string[] = [];
  const listed_only: Record<string, string> = {};

  if (own.length > 0) {
    const own_key = await derive_own_public_key();

    if (!own_key) throw recipient_keys_unavailable_error(own);
    keys.push(own_key);
  }

  for (const address of others) {
    const found = await fetch_internal_public_keys(
      [address],
      first_contacts,
      !first_contacts.has(address.trim().toLowerCase()) &&
        (await has_session(address, sender_email).catch(() => true))
        ? "reused_session"
        : "later",
      await sent_body_lists_files(address, sender_email).catch(() => false),
    );

    if (found.length > 0 && (await is_account_key_unproven(address))) {
      if (!(await sent_body_lists_files(address, sender_email))) {
        throw create_error(
          "encryption_failed",
          get_active_translations().errors.recipient_key_unconfirmed,
        );
      }

      listed_only[address.trim()] = found[0];
    } else if (
      found.length > 0 &&
      (await is_account_key_awaiting_proof(address)) &&
      (await sent_body_lists_files(address, sender_email))
    ) {
      listed_only[address.trim()] = found[0];
    } else {
      keys.push(...found);
    }
  }

  return { keys: [...new Set(keys)], listed_only };
}

export async function encrypt_attachments_with_private_bcc(
  attachments: Attachment[],
  recipients: PrivateBccRecipients,
  internal_copy_is_encrypted: boolean,
  seal_shared_meta: boolean = false,
  session_keys: Uint8Array[] | null = null,
  sender_email: string = "",
  first_contacts: ReadonlySet<string> = new Set(),
): Promise<EncryptedAttachmentForSend[]> {
  const own_forms = await own_address_forms(sender_email);
  const hidden = hidden_internal_bcc(recipients);
  const targets = shared_targets(recipients);
  const has_external = targets.some((r) => !is_internal_recipient(r));
  const shared_internal = unique_lower(targets.filter(is_internal_recipient));

  if (seal_shared_meta) {
    const shared = await recipient_keys_for_attachments(
      shared_internal,
      own_forms,
      first_contacts,
      sender_email,
    );
    const sealed_listed_only = { ...shared.listed_only };
    let sealing_keys = shared.keys;

    if (sealing_keys.length === 0) {
      const own_key = await derive_own_public_key();

      sealing_keys = own_key ? [own_key] : [];
    }

    if (sealing_keys.length === 0) {
      throw recipient_keys_unavailable_error(shared_internal);
    }

    const sealed_private_keys: Record<string, string[]> = {};

    for (const recipient of hidden) {
      const own_copy = await recipient_keys_for_attachments(
        [recipient],
        own_forms,
        first_contacts,
        sender_email,
      );

      Object.assign(sealed_listed_only, own_copy.listed_only);
      if (own_copy.keys.length > 0) {
        sealed_private_keys[recipient] = own_copy.keys;
      }
    }

    return encrypt_attachments_for_send(
      attachments,
      sealing_keys,
      true,
      sealed_private_keys,
      null,
      session_keys,
      sealed_listed_only,
    );
  }

  const split_outside_copy = internal_copy_is_encrypted && has_external;
  const shared = await recipient_keys_for_attachments(
    split_outside_copy ? shared_internal : targets,
    own_forms,
    first_contacts,
    sender_email,
  );
  const listed_only = { ...shared.listed_only };
  const sealed_internal = shared_internal.filter(
    (recipient) => !(recipient in shared.listed_only),
  );
  let shared_keys = shared.keys;

  if (
    shared_keys.length === 0 &&
    (hidden.length > 0 || Object.keys(listed_only).length > 0) &&
    !split_outside_copy
  ) {
    const own_key = await derive_own_public_key();

    shared_keys = own_key ? [own_key] : [];
  }

  if (
    internal_copy_is_encrypted &&
    shared_keys.length === 0 &&
    (!split_outside_copy || sealed_internal.length > 0)
  ) {
    throw recipient_keys_unavailable_error(
      shared_internal.length > 0 ? shared_internal : targets,
    );
  }

  const private_keys: Record<string, string[]> = {};

  for (const recipient of hidden) {
    const own_copy = await recipient_keys_for_attachments(
      [recipient],
      own_forms,
      first_contacts,
      sender_email,
    );

    Object.assign(listed_only, own_copy.listed_only);
    if (own_copy.keys.length > 0) private_keys[recipient] = own_copy.keys;
  }

  return encrypt_attachments_for_send(
    attachments,
    shared_keys.length > 0 ? shared_keys : undefined,
    internal_copy_is_encrypted && !split_outside_copy,
    private_keys,
    split_outside_copy ? sealed_internal : null,
    session_keys,
    listed_only,
  );
}
