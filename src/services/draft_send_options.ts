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
export const EXPIRY_UNUSABLE = "expiry_unusable";
export const PASSWORD_MISSING = "password_missing";
export const OPTIONS_UNAVAILABLE = "options_unavailable";
export const ATTACHMENTS_MISSING = "attachments_missing";

export interface MissingFiles {
  names: string[];
  count: number;
}

export interface DraftOptionsBlock {
  force_pgp?: true;
  scheduled_at?: string;
  attach_public_key?: boolean;
  unresolved?: unknown[];
  [key: string]: unknown;
}

export interface CarriedDraftFields {
  draft_options?: DraftOptionsBlock;
  unknown_fields?: Record<string, unknown>;
}

export interface DraftSendOptions extends CarriedDraftFields {
  message_expires_at?: string;
  message_password?: string;
}

export interface ComposeSendOptions extends CarriedDraftFields {
  expires_at?: string;
  expiry_password?: string;
}

export interface DraftOptionKinds {
  expiry: boolean;
  password: boolean;
}

export function parse_expiry_date(value: unknown): Date | null {
  if (typeof value !== "string" && !(value instanceof Date)) return null;
  if (value === "") return null;

  const parsed = new Date(value);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function has_expiry_passed(value: unknown, now = Date.now()): boolean {
  const parsed = parse_expiry_date(value);

  return parsed !== null && parsed.getTime() <= now;
}

export function to_draft_send_options(
  expires_at: unknown,
  password: unknown,
): DraftSendOptions {
  const parsed = parse_expiry_date(expires_at);

  return {
    ...(parsed ? { message_expires_at: parsed.toISOString() } : {}),
    ...(typeof password === "string" && password !== ""
      ? { message_password: password }
      : {}),
  };
}

function is_plain_record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function carried_draft_fields(
  source: CarriedDraftFields | null | undefined,
): CarriedDraftFields {
  const { draft_options, unknown_fields } = source ?? {};

  return {
    ...(draft_options && Object.keys(draft_options).length > 0
      ? { draft_options }
      : {}),
    ...(unknown_fields && Object.keys(unknown_fields).length > 0
      ? { unknown_fields }
      : {}),
  };
}

function read_unresolved(
  record: Record<string, unknown>,
  usable: DraftSendOptions,
): unknown[] {
  const stored = record.draft_options;
  const block = is_plain_record(stored) ? stored : {};
  const entries: unknown[] = Array.isArray(block.unresolved)
    ? [...block.unresolved]
    : [];
  const add_unusable = (raw: unknown, is_usable: boolean, entry: string) => {
    if (raw === undefined || raw === null || is_usable) return;
    if (!entries.includes(entry)) entries.push(entry);
  };

  add_unusable(stored, is_plain_record(stored), OPTIONS_UNAVAILABLE);
  add_unusable(
    block.force_pgp,
    typeof block.force_pgp === "boolean",
    OPTIONS_UNAVAILABLE,
  );
  add_unusable(
    block.scheduled_at,
    typeof block.scheduled_at === "string" &&
      parse_expiry_date(block.scheduled_at) !== null,
    OPTIONS_UNAVAILABLE,
  );
  if (block.unresolved !== undefined && !Array.isArray(block.unresolved)) {
    add_unusable(true, false, OPTIONS_UNAVAILABLE);
  }
  add_unusable(
    record.message_expires_at,
    Boolean(usable.message_expires_at),
    EXPIRY_UNUSABLE,
  );
  add_unusable(
    record.message_password,
    Boolean(usable.message_password),
    PASSWORD_MISSING,
  );

  return entries;
}

function build_options_block(
  other: Record<string, unknown>,
  force_pgp: boolean,
  scheduled_at: Date | null,
  unresolved: readonly unknown[],
): DraftOptionsBlock {
  return {
    ...other,
    ...(force_pgp ? { force_pgp: true as const } : {}),
    ...(scheduled_at ? { scheduled_at: scheduled_at.toISOString() } : {}),
    ...(unresolved.length > 0 ? { unresolved: [...unresolved] } : {}),
  };
}

function other_block_fields(
  block: Record<string, unknown> | undefined,
): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(block ?? {}).filter(
      ([key]) =>
        key !== "force_pgp" && key !== "scheduled_at" && key !== "unresolved",
    ),
  );
}

export function parse_draft_send_options(
  record: Record<string, unknown>,
  known_keys: ReadonlySet<string>,
): DraftSendOptions {
  const usable = to_draft_send_options(
    record.message_expires_at,
    record.message_password,
  );
  const stored = is_plain_record(record.draft_options)
    ? record.draft_options
    : undefined;

  return {
    ...usable,
    ...carried_draft_fields({
      draft_options: build_options_block(
        other_block_fields(stored),
        stored?.force_pgp === true,
        typeof stored?.scheduled_at === "string"
          ? parse_expiry_date(stored.scheduled_at)
          : null,
        read_unresolved(record, usable),
      ),
      unknown_fields: Object.fromEntries(
        Object.entries(record).filter(
          ([key]) =>
            !known_keys.has(key) &&
            key !== "message_expires_at" &&
            key !== "message_password" &&
            key !== "draft_options",
        ),
      ),
    }),
  };
}

export function serialize_draft_content(
  content: CarriedDraftFields & object,
): Record<string, unknown> {
  const { unknown_fields, draft_options, ...known } = content;

  return {
    ...unknown_fields,
    ...known,
    ...carried_draft_fields({ draft_options }),
  };
}

export function with_draft_controls(
  carried: CarriedDraftFields | null | undefined,
  controls: { force_pgp: boolean; scheduled_at: Date | null | undefined },
): CarriedDraftFields {
  const block = carried?.draft_options;

  return carried_draft_fields({
    draft_options: build_options_block(
      other_block_fields(block),
      controls.force_pgp,
      parse_expiry_date(controls.scheduled_at),
      block?.unresolved ?? [],
    ),
    unknown_fields: carried?.unknown_fields,
  });
}

export function draft_public_key_choice(
  source: CarriedDraftFields | null | undefined,
): boolean | undefined {
  const choice = source?.draft_options?.attach_public_key;

  return typeof choice === "boolean" ? choice : undefined;
}

export function with_public_key_choice(
  source: CarriedDraftFields,
  attach_public_key: boolean,
): CarriedDraftFields {
  return carried_draft_fields({
    draft_options: { ...source.draft_options, attach_public_key },
    unknown_fields: source.unknown_fields,
  });
}

export function draft_schedule_time(
  source: CarriedDraftFields | null | undefined,
): Date | null {
  return parse_expiry_date(source?.draft_options?.scheduled_at);
}

export function unresolved_draft_options(
  source: CarriedDraftFields | null | undefined,
): readonly unknown[] {
  return source?.draft_options?.unresolved ?? [];
}

export function with_unresolved_entry(
  source: CarriedDraftFields,
  entry: string,
): CarriedDraftFields {
  const unresolved = unresolved_draft_options(source);

  if (unresolved.includes(entry)) return source;

  return {
    ...source,
    draft_options: {
      ...source.draft_options,
      unresolved: [...unresolved, entry],
    },
  };
}

export function without_unresolved_options(
  source: CarriedDraftFields,
  cleared?: string,
): CarriedDraftFields {
  const { unresolved, ...block } = source.draft_options ?? {};
  const remaining = (unresolved ?? []).filter((entry) =>
    cleared === undefined ? entry === ATTACHMENTS_MISSING : entry !== cleared,
  );

  if (remaining.length === (unresolved ?? []).length) return source;

  return carried_draft_fields({
    draft_options:
      remaining.length > 0 ? { ...block, unresolved: remaining } : block,
    unknown_fields: source.unknown_fields,
  });
}

export function has_missing_attachments(
  unresolved: readonly unknown[],
): boolean {
  return unresolved.includes(ATTACHMENTS_MISSING);
}

export function unresolved_option_kinds(
  unresolved: readonly unknown[],
): DraftOptionKinds {
  const options = unresolved.filter((entry) => entry !== ATTACHMENTS_MISSING);

  return {
    expiry: options.some((entry) => entry !== PASSWORD_MISSING),
    password: options.some((entry) => entry !== EXPIRY_UNUSABLE),
  };
}

export function read_draft_send_options(
  source: CarriedDraftFields & {
    message_expires_at?: unknown;
    message_password?: unknown;
  },
): DraftSendOptions {
  return {
    ...to_draft_send_options(
      source.message_expires_at,
      source.message_password,
    ),
    ...carried_draft_fields(source),
  };
}

export function compose_options_from_draft(
  source: CarriedDraftFields & {
    message_expires_at?: unknown;
    message_password?: unknown;
  },
): ComposeSendOptions {
  const options = read_draft_send_options(source);

  return {
    ...(options.message_expires_at
      ? { expires_at: options.message_expires_at }
      : {}),
    ...(options.message_password
      ? { expiry_password: options.message_password }
      : {}),
    ...carried_draft_fields(options),
  };
}

export function draft_send_options_signature(
  options: DraftSendOptions,
): string {
  return JSON.stringify([
    options.message_expires_at ?? "",
    options.message_password ?? "",
  ]);
}

export function draft_option_kinds(options: DraftSendOptions): DraftOptionKinds {
  return {
    expiry: Boolean(options.message_expires_at),
    password: Boolean(options.message_password),
  };
}

export function signature_option_kinds(signature: string): DraftOptionKinds {
  const [message_expires_at, message_password] = JSON.parse(
    signature,
  ) as string[];

  return draft_option_kinds({ message_expires_at, message_password });
}

export function join_option_kinds(
  a: DraftOptionKinds,
  b: DraftOptionKinds,
): DraftOptionKinds {
  return { expiry: a.expiry || b.expiry, password: a.password || b.password };
}

export function without_option_kinds(
  kinds: DraftOptionKinds,
  excluded: DraftOptionKinds,
): DraftOptionKinds {
  return {
    expiry: kinds.expiry && !excluded.expiry,
    password: kinds.password && !excluded.password,
  };
}

export function has_option_kinds(kinds: DraftOptionKinds): boolean {
  return kinds.expiry || kinds.password;
}
