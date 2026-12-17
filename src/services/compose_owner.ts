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
import { api_client } from "@/services/api/client";
import { get_active_translations } from "@/lib/i18n/translations";

let account_count_source: (() => number) | null = null;
let transitions_open = 0;

export function register_account_count_source(source: () => number): void {
  account_count_source = source;
}

export function known_account_count(): number {
  try {
    return account_count_source?.() ?? 0;
  } catch {
    return 0;
  }
}

export function begin_account_transition(): () => void {
  let ended = false;

  transitions_open += 1;

  return () => {
    if (ended) return;
    ended = true;
    transitions_open = Math.max(0, transitions_open - 1);
  };
}

export function live_account_id(): string | null {
  if (transitions_open > 0) return null;

  try {
    return api_client.get_expected_user_id() || null;
  } catch {
    return null;
  }
}

export function owner_is_live(owner: string | null | undefined): boolean {
  if (!owner) return known_account_count() <= 1;

  return live_account_id() === owner;
}

export interface SendOwnerSource {
  get_context_account?(context_id: string): string | null;
}

export function capture_send_owner(
  source: SendOwnerSource,
  context_id: string | null,
  opened_owner: string | null = null,
): string | null {
  const from_context = context_id
    ? (source.get_context_account?.(context_id) ?? null)
    : null;

  if (from_context ?? opened_owner) return from_context ?? opened_owner;
  if (known_account_count() > 1) return null;

  return live_account_id();
}

export type SendOwnerRefusal = "other_account" | "account_switching";

export function send_owner_refusal(
  owner: string | null | undefined,
): SendOwnerRefusal | null {
  const live = live_account_id();

  if (owner && live && owner !== live) return "other_account";
  if ((!owner || !live) && known_account_count() > 1) {
    return "account_switching";
  }

  return null;
}

export function send_owner_refusal_text(refusal: SendOwnerRefusal): string {
  const common = get_active_translations().common;

  return refusal === "other_account"
    ? common.send_now_other_account
    : common.send_kept_as_draft;
}

export function refuse_send_for_owner(
  owner: string | null | undefined,
): string | null {
  const refusal = send_owner_refusal(owner);

  return refusal ? send_owner_refusal_text(refusal) : null;
}

export function draft_save_refused(owner: string | null | undefined): boolean {
  return owner !== undefined && !owner_is_live(owner);
}

export function opened_send_owner(
  visible_account_id: string | null | undefined,
): string | null {
  return visible_account_id || live_account_id();
}
