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
import { get_user_info } from "@/services/api/auth";
import { get_totp_status } from "@/services/api/totp";
import { list_hardware_keys } from "@/services/api/webauthn";

export const TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS = 24 * 60 * 60 * 1000;
export const TWO_FACTOR_PROMPT_SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;
export const TWO_FACTOR_PROMPT_NEVER = 253402300799000;

export interface TwoFactorPromptInputs {
  now_ms: number;
  created_at_ms: number | null;
  totp_enabled: boolean | null;
  hardware_key_count: number | null;
  snoozed_until_ms: number;
}

export function parse_created_at_ms(value: unknown): number | null {
  if (typeof value !== "string" || value.length === 0) return null;

  const parsed = Date.parse(value);

  return Number.isFinite(parsed) ? parsed : null;
}

export function normalize_two_factor_snooze(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value > 0
    ? value
    : 0;
}

export function should_show_two_factor_prompt(
  inputs: TwoFactorPromptInputs,
): boolean {
  const {
    now_ms,
    created_at_ms,
    totp_enabled,
    hardware_key_count,
    snoozed_until_ms,
  } = inputs;

  if (created_at_ms === null || totp_enabled === null) return false;
  if (hardware_key_count === null) return false;
  if (now_ms - created_at_ms < TWO_FACTOR_PROMPT_ELIGIBLE_AFTER_MS) {
    return false;
  }
  if (totp_enabled || hardware_key_count > 0) return false;

  return normalize_two_factor_snooze(snoozed_until_ms) <= now_ms;
}

export function next_two_factor_snooze(
  now_ms: number,
  current_snoozed_until_ms: number,
): number {
  return normalize_two_factor_snooze(current_snoozed_until_ms) === 0
    ? now_ms + TWO_FACTOR_PROMPT_SNOOZE_MS
    : TWO_FACTOR_PROMPT_NEVER;
}

export async function load_two_factor_prompt_state(): Promise<Omit<
  TwoFactorPromptInputs,
  "now_ms" | "snoozed_until_ms"
> | null> {
  const [me, totp, keys] = await Promise.all([
    get_user_info(),
    get_totp_status(),
    list_hardware_keys(),
  ]);

  if (me.error || !me.data) return null;
  if (totp.error || !totp.data || typeof totp.data.enabled !== "boolean") {
    return null;
  }
  if (keys.error || !keys.data || !Array.isArray(keys.data.keys)) return null;

  return {
    created_at_ms: parse_created_at_ms(me.data.created_at),
    totp_enabled: totp.data.enabled,
    hardware_key_count: keys.data.keys.length,
  };
}
