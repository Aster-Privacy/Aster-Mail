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
  file_key_review,
  is_first_file_to_sender,
  type FileKeyReview,
} from "./account_key_standing";
import {
  acknowledge_external_key_fingerprint_change,
  discover_external_keys_batch,
  is_internal_email,
  type ExternalKeyInfo,
} from "./api/keys";
import {
  classify_recipients,
  held_recipients,
  is_internal_recipient,
} from "./recipient_classification";
import { canonical_address_form } from "./crypto/address_identity_entry";
import {
  accept_external_route,
  is_external_route_accepted,
} from "./crypto/hosted_contact_route";
import {
  accept_missing_recipient_key,
  check_owner_key_pin,
  find_saved_recipient_key,
  lookup_owner_key_pin,
  lookup_saved_key,
  owner_key_fingerprint,
  replace_owner_key_pin,
  restore_missing_key_check,
} from "./crypto/ratchet_identity_pin";
import { is_return_review_open } from "./crypto/saved_pin_lookup";
import {
  RecipientKeysChangedError,
  describe_recipient_identity_change,
  trust_recipient_identity,
  type RecipientKeyFingerprint,
  type RecipientKeySnapshot,
} from "./crypto/recipient_identity_check";
import { is_replaced_key } from "./crypto/retired_identity_keys";

import { get_active_translations } from "@/lib/i18n/translations";

export interface KeyFingerprintChange {
  email: string;
  prior_fingerprint: string;
  new_fingerprint: string;
  source: string;
  observed_at: string;
  unreadable?: boolean;
  missing?: boolean;
  now_external?: boolean;
  own?: boolean;
  unconfirmed?: boolean;
  retired?: boolean;
  undated?: boolean;
  unsigned?: boolean;
  unverifiable?: boolean;
  account_only?: boolean;
  first_files?: boolean;
  earlier_contact?: boolean;
  fingerprints?: RecipientKeyFingerprint[];
  keys?: RecipientKeySnapshot;
}

export type KeyTrustPromptHandler = (
  changes: KeyFingerprintChange[],
) => Promise<boolean>;

const KEY_TRUST_RETRY_MS = 600;

let prompt_handler: KeyTrustPromptHandler | null = null;

export class KeyTrustCheckError extends Error {
  constructor() {
    super(get_active_translations().errors.key_trust_check_failed);
    this.name = "KeyTrustCheckError";
  }
}

export class RetiredRecipientKeyError extends KeyTrustCheckError {
  constructor(email: string) {
    super();
    this.message =
      get_active_translations().mail.recipient_identity_retired.replace(
        "{{email}}",
        email,
      );
    this.name = "RetiredRecipientKeyError";
  }
}

export function set_key_trust_prompt_handler(
  handler: KeyTrustPromptHandler | null,
): void {
  prompt_handler = handler;
}

export function can_ask_key_trust(): boolean {
  return prompt_handler !== null;
}

interface KeyTrustReview {
  changes: KeyFingerprintChange[];
  server_changes: KeyFingerprintChange[];
  keys: ExternalKeyInfo[];
}

async function saved_key_is_late(email: string): Promise<boolean> {
  const saved =
    (await lookup_owner_key_pin(email)) ??
    (await lookup_owner_key_pin(canonical_address_form(email)));

  return saved !== null && saved !== "unreadable" && Boolean(saved.late);
}

async function local_pin_change(
  key_info: ExternalKeyInfo,
): Promise<KeyFingerprintChange | null> {
  if (!key_info.found || !key_info.public_key) return null;

  const email = key_info.email.toLowerCase();
  const pinned = await lookup_saved_key(email);
  const current = await owner_key_fingerprint(key_info.public_key);
  const returned =
    pinned !== "unreadable" && (await is_return_review_open(email, current));

  if (pinned === null && !returned) return null;

  const observed = {
    email,
    new_fingerprint: current.toUpperCase(),
    source: key_info.source ?? "",
    observed_at: new Date().toISOString(),
  };

  if (pinned === null) {
    return { ...observed, prior_fingerprint: "", unconfirmed: true };
  }

  if (pinned === "unreadable") {
    return { ...observed, prior_fingerprint: "", unreadable: true };
  }

  if (!pinned.owner) {
    return { ...observed, prior_fingerprint: "", unconfirmed: true };
  }

  const owner = await lookup_owner_key_pin(email);

  if (owner && owner !== "unreadable" && is_replaced_key(owner, current)) {
    const prior_fingerprint = owner.fingerprint.toUpperCase();

    return { ...observed, prior_fingerprint, retired: true };
  }

  if (!pinned.conflict && pinned.fingerprint === current) {
    return returned || (await saved_key_is_late(email))
      ? { ...observed, prior_fingerprint: "", unconfirmed: true }
      : null;
  }

  return {
    ...observed,
    prior_fingerprint: pinned.fingerprint.toUpperCase(),
  };
}

function has_usable_key(key_info: ExternalKeyInfo): boolean {
  return key_info.found && Boolean(key_info.public_key);
}

async function missing_key_change(
  key_info: ExternalKeyInfo,
): Promise<KeyFingerprintChange | null> {
  if (has_usable_key(key_info)) return null;

  const email = key_info.email.toLowerCase();
  const saved = await find_saved_recipient_key(email);

  if (!saved || saved.accepted_missing) return null;
  if (saved.unreadable && (await is_external_route_accepted(email))) {
    return null;
  }

  return {
    email,
    prior_fingerprint: saved.fingerprint.toUpperCase(),
    new_fingerprint: "",
    source: key_info.source ?? "",
    observed_at: new Date().toISOString(),
    missing: true,
    ...(saved.unreadable ? { unreadable: true } : {}),
  };
}

async function reported_change(
  key_info: ExternalKeyInfo,
): Promise<KeyFingerprintChange | null> {
  if (!key_info.fingerprint_change) return null;

  const email = key_info.email.toLowerCase();

  if ((await lookup_saved_key(email)) !== null) return null;

  const observed = {
    email,
    prior_fingerprint: "",
    source: key_info.source ?? "",
    observed_at: new Date().toISOString(),
  };

  if (!key_info.found || !key_info.public_key) return null;

  const current = await owner_key_fingerprint(key_info.public_key);

  return {
    ...observed,
    new_fingerprint: current.toUpperCase(),
    unconfirmed: true,
  };
}

function absent_key_info(email: string): ExternalKeyInfo {
  return {
    email,
    found: false,
    public_key: null,
    fingerprint: null,
    source: null,
    expires_at: null,
    will_encrypt: false,
    fingerprint_change: null,
  };
}

function same_answer(a: ExternalKeyInfo, b: ExternalKeyInfo): boolean {
  return (
    has_usable_key(a) === has_usable_key(b) &&
    (!has_usable_key(a) || a.public_key === b.public_key)
  );
}

function one_answer_each(answered: ExternalKeyInfo[]): ExternalKeyInfo[] {
  const by_email = new Map<string, ExternalKeyInfo>();

  for (const key_info of answered) {
    const first = by_email.get(key_info.email);

    if (!first) {
      by_email.set(key_info.email, key_info);
    } else if (!same_answer(first, key_info)) {
      throw new KeyTrustCheckError();
    }
  }

  return [...by_email.values()];
}

function with_absent_recipients(
  requested: string[],
  answered: ExternalKeyInfo[],
): ExternalKeyInfo[] {
  const wanted = new Set(requested);
  const asked = one_answer_each(
    answered
      .map((key_info) => ({
        ...key_info,
        email: key_info.email.trim().toLowerCase(),
      }))
      .filter((key_info) => wanted.has(key_info.email)),
  );
  const present = new Set(asked.map((key_info) => key_info.email));

  return [
    ...asked,
    ...requested.filter((email) => !present.has(email)).map(absent_key_info),
  ];
}

async function restore_missing_key_checks(emails: string[]): Promise<void> {
  await Promise.all(
    emails.map((email) => restore_missing_key_check(email).catch(() => {})),
  );
}

function shown_key_fingerprints(
  changes: KeyFingerprintChange[],
): Map<string, Set<string>> {
  const shown = new Map<string, Set<string>>();

  for (const change of changes) {
    if (!change.new_fingerprint) continue;

    const email = change.email.trim().toLowerCase();
    const fingerprints = shown.get(email) ?? new Set<string>();

    fingerprints.add(change.new_fingerprint.toUpperCase());
    shown.set(email, fingerprints);
  }

  return shown;
}

async function was_shown(
  shown: Map<string, Set<string>>,
  email: string,
  public_key: string,
): Promise<boolean> {
  const fingerprints = shown.get(email);

  if (!fingerprints) return false;

  return fingerprints.has(
    (await owner_key_fingerprint(public_key)).toUpperCase(),
  );
}

async function pin_external_keys(
  keys: ExternalKeyInfo[],
  shown: Map<string, Set<string>> = new Map(),
): Promise<boolean> {
  const settled = await Promise.all(
    keys.map(async (key_info) => {
      if (!key_info.found || !key_info.public_key) return true;

      const email = key_info.email.trim().toLowerCase();

      if (await was_shown(shown, email, key_info.public_key)) {
        return (
          (await replace_owner_key_pin(email, key_info.public_key)) ===
          "trusted"
        );
      }

      return (
        (await check_owner_key_pin(email, key_info.public_key)) !== "changed"
      );
    }),
  );

  return settled.every(Boolean);
}

function answers_every(
  requested: string[],
  response: Awaited<ReturnType<typeof discover_external_keys_batch>>,
): boolean {
  if (response.error || !response.data) return false;

  const answered = new Set(
    response.data.map((key_info) => key_info.email.trim().toLowerCase()),
  );

  return requested.every((email) => answered.has(email));
}

async function review_key_trust(recipients: string[]): Promise<KeyTrustReview> {
  const addressed = [
    ...new Set(
      recipients
        .map((recipient) => recipient.trim().toLowerCase())
        .filter((recipient) => recipient.includes("@")),
    ),
  ];
  const external = addressed.filter(
    (recipient) => !is_internal_recipient(recipient),
  );

  await restore_missing_key_checks(
    addressed.filter(
      (recipient) =>
        is_internal_recipient(recipient) && !is_internal_email(recipient),
    ),
  );

  if (external.length === 0) {
    return { changes: [], server_changes: [], keys: [] };
  }

  let response = await discover_external_keys_batch(external);

  if (!answers_every(external, response)) {
    await new Promise((resolve) => setTimeout(resolve, KEY_TRUST_RETRY_MS));
    response = await discover_external_keys_batch(external);
  }

  if (response.error || !response.data) throw new KeyTrustCheckError();

  const entries = with_absent_recipients(external, response.data);
  const changes: KeyFingerprintChange[] = [];
  const server_changes: KeyFingerprintChange[] = [];

  for (const key_info of entries) {
    const change = key_info.fingerprint_change;

    if (change) {
      server_changes.push({
        email: key_info.email.toLowerCase(),
        prior_fingerprint: change.prior_fingerprint,
        new_fingerprint: change.new_fingerprint,
        source: change.source,
        observed_at: change.observed_at,
      });
    }

    const local_change = await local_pin_change(key_info);

    if (local_change) changes.push(local_change);

    const missing_change = await missing_key_change(key_info);

    if (missing_change) changes.push(missing_change);

    const server_only =
      local_change || missing_change ? null : await reported_change(key_info);

    if (server_only) changes.push(server_only);
  }

  await restore_missing_key_checks(
    entries
      .filter(has_usable_key)
      .map((key_info) => key_info.email.toLowerCase()),
  );

  return { changes, server_changes, keys: entries };
}

export async function find_key_fingerprint_changes(
  recipients: string[],
): Promise<KeyFingerprintChange[]> {
  return (await review_key_trust(recipients)).changes;
}

export async function ensure_external_key_trust(
  recipients: string[],
): Promise<boolean> {
  try {
    const review = await review_key_trust(recipients);

    if (review.changes.length === 0) {
      return await pin_external_keys(review.keys);
    }

    const retired = review.changes.find((change) => change.retired);

    if (retired) throw new RetiredRecipientKeyError(retired.email);
    if (!prompt_handler) return false;

    const trusted = await prompt_handler(review.changes);

    if (!trusted) return false;

    const shown = new Set(
      review.changes.map((change) => change.email.trim().toLowerCase()),
    );

    if (
      !(await pin_external_keys(
        review.keys,
        shown_key_fingerprints(review.changes),
      ))
    ) {
      return false;
    }

    for (const change of review.changes) {
      if (change.missing) await accept_missing_recipient_key(change.email);
    }

    await Promise.all(
      review.server_changes
        .filter((change) => shown.has(change.email.trim().toLowerCase()))
        .map((change) =>
          acknowledge_external_key_fingerprint_change(
            change.email,
            change.prior_fingerprint,
            change.new_fingerprint,
          ).catch(() => undefined),
        ),
    );

    return true;
  } catch (error) {
    if (error instanceof KeyTrustCheckError) throw error;

    throw new KeyTrustCheckError();
  }
}

function external_route_change(email: string): KeyFingerprintChange {
  return {
    email,
    prior_fingerprint: "",
    new_fingerprint: "",
    source: "",
    observed_at: new Date().toISOString(),
    now_external: true,
  };
}

async function accept_external_routes(
  held: string[],
  recipients: string[],
): Promise<void> {
  try {
    for (const email of held) await accept_external_route(email);

    await classify_recipients(recipients, { require_resolved: true });

    for (const email of held) await accept_missing_recipient_key(email);
  } catch {
    throw new KeyTrustCheckError();
  }
}

export async function settle_recipient_routes(
  recipients: string[],
): Promise<boolean> {
  await classify_recipients(recipients, { require_resolved: true });

  const held = held_recipients(recipients);

  if (held.length === 0) return true;
  if (!prompt_handler) return false;
  if (!(await prompt_handler(held.map(external_route_change)))) return false;

  await accept_external_routes(held, recipients);

  return true;
}

export type InternalKeyTrustResult = "trusted" | "declined" | "unavailable";

async function internal_key_change(
  email: string,
  unreadable: boolean,
  own: boolean,
): Promise<KeyFingerprintChange> {
  const observed_at = new Date().toISOString();
  const described = await describe_recipient_identity_change(email).catch(
    () => null,
  );
  const prior_fingerprint = described?.prior_fingerprint ?? "";

  return {
    email: email.trim().toLowerCase(),
    prior_fingerprint,
    new_fingerprint: described?.new_fingerprint ?? "",
    source: "",
    observed_at,
    ...(unreadable ? { unreadable: true } : {}),
    ...(own ? { own: true } : {}),
    ...(described?.retired ? { retired: true } : {}),
    ...(described?.undated ? { undated: true } : {}),
    ...(described?.unsigned ? { unsigned: true } : {}),
    ...(described?.unverifiable ? { unverifiable: true } : {}),
    ...(described?.account_only
      ? { account_only: true, unconfirmed: true }
      : {}),
    ...(described && described.fingerprints.length > 1
      ? { fingerprints: described.fingerprints }
      : {}),
    ...(described ? { keys: described.keys } : {}),
  };
}

export async function confirm_internal_key_trust(
  untrusted: string[],
  unreadable: string[] = [],
  own_address?: string,
): Promise<InternalKeyTrustResult> {
  const unreadable_set = new Set(
    unreadable.map((email) => email.trim().toLowerCase()),
  );
  const addresses = [
    ...new Set(
      [...untrusted, ...unreadable].map((email) => email.trim().toLowerCase()),
    ),
  ].filter(Boolean);

  if (addresses.length === 0) return "trusted";
  if (!prompt_handler) return "unavailable";

  const own_form = canonical_address_form(own_address ?? "");
  const changes = await Promise.all(
    addresses.map((email) =>
      internal_key_change(
        email,
        unreadable_set.has(email),
        own_form !== "" && canonical_address_form(email) === own_form,
      ),
    ),
  );

  const offered = changes.filter(
    (change) => !change.retired && !change.unverifiable,
  );
  let refused = offered.length < changes.length;

  if (offered.length === 0) return "declined";
  if (!(await prompt_handler(offered))) return "declined";

  if (offered.some((change) => !change.keys)) throw new KeyTrustCheckError();

  try {
    for (const change of offered) {
      const result = await trust_recipient_identity(change.email, change.keys);

      if (result === "retired") refused = true;
      else if (result !== "trusted") throw new KeyTrustCheckError();
    }
  } catch {
    throw new KeyTrustCheckError();
  }

  return refused ? "declined" : "trusted";
}

async function first_file_review(email: string): Promise<FileKeyReview> {
  const saved = await lookup_owner_key_pin(email);

  if (saved === null) {
    return (await is_first_file_to_sender(email)) ? "first_files" : "none";
  }
  if (saved === "unreadable" || saved.late) return "none";

  return file_key_review(email);
}

async function unconfirmed_key_change(
  email: string,
): Promise<KeyFingerprintChange> {
  const change = await internal_key_change(email, false, false);

  if (!change.keys?.owner_public_key) throw new KeyTrustCheckError();

  if (change.prior_fingerprint) return change;

  const review =
    change.account_only || change.unsigned || change.undated
      ? "none"
      : await first_file_review(email);

  return {
    ...change,
    unconfirmed: true,
    ...(review === "first_files" ? { first_files: true } : {}),
    ...(review === "earlier_contact" ? { earlier_contact: true } : {}),
  };
}

async function accept_shown_keys(
  changes: KeyFingerprintChange[],
): Promise<string[]> {
  const served_differently: string[] = [];

  for (const change of changes) {
    try {
      const result = await trust_recipient_identity(change.email, change.keys);

      if (result !== "trusted") throw new KeyTrustCheckError();
    } catch (error) {
      if (!(error instanceof RecipientKeysChangedError)) throw error;

      served_differently.push(change.email);
    }
  }

  return served_differently;
}

export async function confirm_unconfirmed_keys(
  addresses: string[],
): Promise<InternalKeyTrustResult> {
  let pending = addresses;

  try {
    while (pending.length > 0) {
      if (!prompt_handler) return "unavailable";

      const changes = await Promise.all(pending.map(unconfirmed_key_change));

      if (changes.some((change) => change.retired || change.unverifiable)) {
        return "declined";
      }
      if (!(await prompt_handler(changes))) return "declined";

      pending = await accept_shown_keys(changes);
    }
  } catch {
    throw new KeyTrustCheckError();
  }

  return "trusted";
}
