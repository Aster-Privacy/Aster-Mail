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
export interface DraftSendOptions {
  message_expires_at?: string;
  message_password?: string;
}

export interface ComposeSendOptions {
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

export function read_draft_send_options(source: {
  message_expires_at?: unknown;
  message_password?: unknown;
}): DraftSendOptions {
  return to_draft_send_options(
    source.message_expires_at,
    source.message_password,
  );
}

export function compose_options_from_draft(source: {
  message_expires_at?: unknown;
  message_password?: unknown;
}): ComposeSendOptions {
  const options = read_draft_send_options(source);

  return {
    ...(options.message_expires_at
      ? { expires_at: options.message_expires_at }
      : {}),
    ...(options.message_password
      ? { expiry_password: options.message_password }
      : {}),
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
