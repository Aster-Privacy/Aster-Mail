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
  use_sender_aliases,
  type SenderOption,
} from "@/hooks/use_sender_aliases";
import { sender_id_matches } from "@/lib/preferred_sender";
import { use_display_sender_id } from "@/lib/display_address_preference";

export interface PrimaryIdentity {
  email: string;
  display_name?: string;
  sender_option: SenderOption | null;
  is_custom: boolean;
}

const PRIMARY_IDENTITY_TYPES: ReadonlySet<SenderOption["type"]> = new Set([
  "primary",
  "alias",
  "domain",
]);

export function resolve_primary_identity(
  sender_options: SenderOption[],
  display_sender_id: string | null,
  account_email: string,
): PrimaryIdentity {
  const primary_option = sender_options.find((o) => o.type === "primary");
  const belongs_to_account =
    !account_email ||
    !primary_option ||
    primary_option.email.trim().toLowerCase() ===
      account_email.trim().toLowerCase();

  if (!belongs_to_account) {
    return {
      email: account_email,
      display_name: undefined,
      sender_option: null,
      is_custom: false,
    };
  }

  const fallback = primary_option ?? sender_options[0] ?? null;

  const chosen =
    display_sender_id !== null
      ? (sender_options.find(
          (o) =>
            sender_id_matches(o.id, display_sender_id) &&
            o.is_enabled &&
            PRIMARY_IDENTITY_TYPES.has(o.type),
        ) ?? null)
      : null;

  const resolved = chosen ?? fallback;

  if (!resolved) {
    return {
      email: account_email,
      display_name: undefined,
      sender_option: null,
      is_custom: false,
    };
  }

  return {
    email: resolved.email,
    display_name: resolved.display_name,
    sender_option: resolved,
    is_custom: resolved.type !== "primary",
  };
}

export function use_primary_identity(account_email: string): PrimaryIdentity {
  const { sender_options } = use_sender_aliases();
  const display_id = use_display_sender_id();

  return resolve_primary_identity(sender_options, display_id, account_email);
}
