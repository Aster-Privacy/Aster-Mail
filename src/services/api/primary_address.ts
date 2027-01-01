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
import { hash_email } from "@/services/crypto/key_manager";
import {
  compute_routing_hash,
  encrypt_alias_field,
} from "@/services/api/aliases/crypto";
import { is_new_domain_live } from "@/lib/mail_domains";

export const PRIMARY_ADDRESS_FEATURE_KEY = "max_primary_renames";

export interface NewDomainMove {
  domain: string;
  suggested_address: string;
  own_name_available: boolean;
}

export interface PrimaryAddressEligibility {
  eligible: boolean;
  reason: string | null;
  current_address: string;
  next_change_available_at: string | null;
  renames_allowed: number;
  new_domain_move?: NewDomainMove;
  offered_domains?: string[];
  predates_new_domain?: boolean;
  retained_addresses: string[];
}

export function has_free_address_move(
  eligibility: PrimaryAddressEligibility | null | undefined,
): boolean {
  return is_new_domain_live() && !!eligibility?.new_domain_move;
}

function comparable_name(name: string): string {
  return name.trim().toLowerCase().replace(/\./g, "");
}

export function is_covered_by_free_move(
  eligibility: PrimaryAddressEligibility | null | undefined,
  local_part: string,
  domain: string,
): boolean {
  const move = eligibility?.new_domain_move;

  if (!has_free_address_move(eligibility) || !move) return false;
  if (domain.toLowerCase() !== move.domain) return false;
  if (!move.own_name_available) return true;

  const current_name = eligibility?.current_address?.split("@")[0] ?? "";

  return comparable_name(local_part) === comparable_name(current_name);
}

export function free_move_name(
  eligibility: PrimaryAddressEligibility | null | undefined,
): string {
  if (!has_free_address_move(eligibility)) return "";

  return (
    eligibility?.new_domain_move?.suggested_address
      .split("@")[0]
      .toLowerCase() ?? ""
  );
}

export function can_open_address_change(
  eligibility: PrimaryAddressEligibility | null | undefined,
): boolean {
  return !!eligibility?.eligible || has_free_address_move(eligibility);
}

export interface StartPrimaryAddressChangeResult {
  expires_at: string;
}

export interface ConfirmPrimaryAddressChangeResult {
  new_address: string;
  retained_address: string;
  next_change_available_at: string | null;
}

export async function get_primary_address_eligibility() {
  return api_client.get<PrimaryAddressEligibility>(
    "/core/v1/account/primary-address",
  );
}

export async function load_primary_address_eligibility() {
  return get_primary_address_eligibility().catch(() => ({
    data: undefined,
    code: "NETWORK_ERROR" as const,
  }));
}

export function primary_address_eligibility_failed(response: {
  data?: unknown;
  code?: string;
}) {
  return !response.data && response.code !== "NOT_FOUND";
}

export interface PrimaryAddressAvailability {
  available: boolean;
  consumes_alias: boolean;
}

export async function check_primary_address_availability(
  local_part: string,
  domain: string,
) {
  return api_client.post<PrimaryAddressAvailability>(
    "/core/v1/account/primary-address/availability",
    { local_part, domain },
  );
}

export async function start_primary_address_change(params: {
  new_local_part: string;
  new_domain: string;
  password_hash: string;
}) {
  return api_client.post<StartPrimaryAddressChangeResult>(
    "/core/v1/account/primary-address/start",
    params,
  );
}

export async function resend_primary_address_code() {
  return api_client.post<StartPrimaryAddressChangeResult>(
    "/core/v1/account/primary-address/resend",
    {},
  );
}

export async function confirm_primary_address_change(params: {
  code: string;
  new_address: string;
  retained_address: string;
}) {
  const retained = params.retained_address.trim().toLowerCase();
  const at = retained.lastIndexOf("@");

  if (at <= 0 || at === retained.length - 1) {
    throw new Error("retained address is not a valid email address");
  }

  const retained_local_part = retained.slice(0, at);
  const retained_domain = retained.slice(at + 1);

  const [new_user_hash, routing_hash, encrypted_local_part] = await Promise.all(
    [
      hash_email(params.new_address),
      compute_routing_hash(retained_local_part, retained_domain),
      encrypt_alias_field(retained_local_part),
    ],
  );

  return api_client.post<ConfirmPrimaryAddressChangeResult>(
    "/core/v1/account/primary-address/confirm",
    {
      code: params.code,
      new_user_hash,
      retained_encrypted_local_part: encrypted_local_part.encrypted,
      retained_local_part_nonce: encrypted_local_part.nonce,
      retained_routing_address_hash: routing_hash,
    },
  );
}
