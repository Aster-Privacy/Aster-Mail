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
import { api_client, type ApiResponse } from "./client";

import { get_cached_plan_code } from "@/hooks/use_plan_limits";
import { safe_local_set } from "@/lib/safe_storage";

export interface FamilyMemberInfo {
  user_id: string;
  username: string;
  email_domain: string;
  role: "owner" | "member";
  allocated_storage_bytes: number;
  storage_used_bytes: number;
  status: "active" | "grace" | "removed";
  joined_at: string;
}

export interface PendingInviteInfo {
  id: string;
  link_only: boolean;
  allocated_storage_bytes: number;
  expires_at: string;
  created_at: string;
  join_url?: string;
}

export interface SeatBreakdown {
  active_members: number;
  pending_invites: number;
  reserved_addresses: number;
}

export interface FamilyGroupResponse {
  id: string;
  plan_code: string;
  plan_name: string;
  storage_pool_bytes: number;
  storage_used_bytes: number;
  status: "active" | "cancelled" | "grace";
  grace_period_end: string | null;
  members: FamilyMemberInfo[];
  pending_invites: PendingInviteInfo[];
  max_members: number;
  seats_used?: number;
  seats?: SeatBreakdown;
  viewer_role: "owner" | "member";
}

export interface CreateFamilyGroupResponse {
  checkout_url: string;
  session_id: string;
}

export interface InviteMemberResponse {
  invite_id: string;
  join_url: string;
  expires_at: string;
}

export interface JoinFamilyResponse {
  family_group_id: string;
  plan_code: string;
  allocated_storage_bytes: number;
}

// Warm the shared request_cache so opening the Family tab is instant. We rely
// on api_client's request_cache (deduped + auto-invalidated on any mutation to
// /payments/v1/family) rather than a bespoke cache, so post-mutation reads are
// never stale.
const FAMILY_CAPABLE_PLANS = new Set([
  "duo",
  "family",
  "family_duo",
  "family_full",
]);

export function prefetch_family_group(): void {
  const plan_code = get_cached_plan_code();

  if (plan_code && !FAMILY_CAPABLE_PLANS.has(plan_code)) return;

  void get_family_group();
}

export function get_family_group(
  fresh = false,
): Promise<ApiResponse<FamilyGroupResponse | null>> {
  const path = "/payments/v1/family?membership=optional";

  return fresh
    ? api_client.get<FamilyGroupResponse | null>(path, {
        skip_cache: true,
        skip_dedup: true,
      })
    : api_client.get<FamilyGroupResponse | null>(path);
}

export async function resolve_is_family_plan(): Promise<boolean | null> {
  try {
    const res = await get_family_group();

    if (res.data) return true;
    if (res.data === null && !res.error) return false;
    if (res.code === "NOT_FOUND") return false;

    return null;
  } catch {
    return null;
  }
}

export function refresh_family_plan_flag(
  on_resolved: (is_family_plan: boolean) => void,
): void {
  void resolve_is_family_plan().then((is_family_plan) => {
    if (is_family_plan === null) return;

    safe_local_set("aster_is_family_plan", is_family_plan ? "1" : "0");
    on_resolved(is_family_plan);
  });
}

export function create_family_group(
  plan_code: string,
  billing_interval: string,
  success_url?: string,
  cancel_url?: string,
  promo_code?: string,
  special_offer?: boolean,
): Promise<ApiResponse<CreateFamilyGroupResponse>> {
  return api_client.post<CreateFamilyGroupResponse>("/payments/v1/family", {
    plan_code,
    billing_interval,
    success_url,
    cancel_url,
    promo_code,
    ...(special_offer ? { special_offer: true } : {}),
  });
}

export function invite_member(
  email: string | null,
  allocated_storage_bytes: number,
  captcha_token?: string,
): Promise<ApiResponse<InviteMemberResponse>> {
  return api_client.post<InviteMemberResponse>("/payments/v1/family/invite", {
    email,
    allocated_storage_bytes,
    captcha_token,
  });
}

export function create_invite_link(
  allocated_storage_bytes: number,
  captcha_token?: string,
): Promise<ApiResponse<InviteMemberResponse>> {
  return api_client.post<InviteMemberResponse>(
    "/payments/v1/family/invite/link",
    {
      allocated_storage_bytes,
      captcha_token,
    },
  );
}

export function revoke_invite(
  invite_id: string,
): Promise<ApiResponse<unknown>> {
  return api_client.delete<unknown>(`/payments/v1/family/invites/${invite_id}`);
}

export interface RetentionRule {
  version: number;
  trash_days: number | null;
  spam_days: number | null;
}

export function join_family(
  token: string,
  confirmed: boolean | undefined,
  session_unverified = false,
  accepted_rule_version?: number,
  ending_plans_key?: string,
): Promise<ApiResponse<JoinFamilyResponse>> {
  return api_client.post<JoinFamilyResponse>(
    "/payments/v1/family/join",
    {
      token,
      ...(confirmed === undefined ? {} : { confirmed }),
      ...(accepted_rule_version === undefined ? {} : { accepted_rule_version }),
      ...(ending_plans_key === undefined ? {} : { ending_plans_key }),
    },
    session_unverified ? { public_endpoint: true } : {},
  );
}

export type FamilyInvitationState =
  | "ready"
  | "other_family"
  | "full"
  | "unavailable"
  | "other_account"
  | "already_member"
  | "not_eligible"
  | "gone";

export type ReplacedPlanBilling =
  | "card"
  | "app_store"
  | "google_play"
  | "prepaid"
  | "lifetime";

export interface FamilyInvitation {
  state: FamilyInvitationState;
  id: string | null;
  owner_name: string | null;
  plan_name: string | null;
  allocated_storage_bytes: number | null;
  require_two_factor: boolean;
  created_at: string | null;
  expires_at: string | null;
  account_address: string;
  needs_confirmation: boolean;
  open_link: boolean;
  shares_main_address: boolean;
  replaces_plan: { name: string; billing: ReplacedPlanBilling } | null;
  ending_plans_key?: string | null;
  current_owner_name: string | null;
  retention_rule?: RetentionRule | null;
}

export const FAMILY_INVITATIONS_PATH = "/payments/v1/family/invitations";

export function list_family_invitations(): Promise<
  ApiResponse<{ invitations: FamilyInvitation[] }>
> {
  return api_client.get<{ invitations: FamilyInvitation[] }>(
    FAMILY_INVITATIONS_PATH,
    { skip_cache: true },
  );
}

export function get_family_invitation(
  token: string,
  session_unverified = false,
): Promise<ApiResponse<FamilyInvitation>> {
  return api_client.post<FamilyInvitation>(
    `${FAMILY_INVITATIONS_PATH}/status`,
    { token },
    session_unverified ? { public_endpoint: true } : {},
  );
}

export function accept_family_invitation(
  id: string,
  confirmed: boolean,
  accepted_rule_version?: number,
  ending_plans_key?: string,
): Promise<ApiResponse<JoinFamilyResponse>> {
  return api_client.post<JoinFamilyResponse>(
    `${FAMILY_INVITATIONS_PATH}/${encodeURIComponent(id)}/accept`,
    {
      confirmed,
      ...(accepted_rule_version === undefined ? {} : { accepted_rule_version }),
      ...(ending_plans_key === undefined ? {} : { ending_plans_key }),
    },
  );
}

export function decline_family_invitation(
  id: string,
): Promise<ApiResponse<{ id: string }>> {
  return api_client.post<{ id: string }>(
    `${FAMILY_INVITATIONS_PATH}/${encodeURIComponent(id)}/decline`,
    {},
  );
}

export function remove_family_member(
  user_id: string,
): Promise<ApiResponse<unknown>> {
  return api_client.delete<unknown>(`/payments/v1/family/members/${user_id}`);
}

export function update_member_storage(
  user_id: string,
  allocated_storage_bytes: number,
): Promise<ApiResponse<unknown>> {
  return api_client.patch<unknown>(
    `/payments/v1/family/members/${user_id}/storage`,
    {
      allocated_storage_bytes,
    },
  );
}

export function transfer_family_admin(
  new_owner_user_id: string,
): Promise<ApiResponse<unknown>> {
  return api_client.post<unknown>("/payments/v1/family/transfer-admin", {
    new_owner_user_id,
  });
}

export function leave_family(): Promise<ApiResponse<unknown>> {
  return api_client.post<unknown>("/payments/v1/family/leave", {});
}

export interface InvitePreview {
  plan_name: string | null;
  allocated_storage_bytes: number | null;
  require_2fa: boolean;
  inviter_name: string | null;
  valid: boolean;
}

export function preview_invite(
  token: string,
): Promise<ApiResponse<InvitePreview>> {
  return api_client.get<InvitePreview>(
    `/payments/v1/family/invites/${encodeURIComponent(token)}/preview`,
  );
}

export interface ReservedAddress {
  id: string;
  username: string;
  email_domain: string;
  label?: string;
  allocated_storage_bytes: number;
  status: "reserved" | "claimed" | "released";
  is_minor: boolean;
  claim_url?: string;
  claimed_user_id?: string | null;
  claimed_at?: string | null;
  created_at: string;
}

export interface ListReservationsResponse {
  reservations: ReservedAddress[];
  max_members: number;
  seats_used: number;
  seats?: SeatBreakdown;
}

export interface CreateReservationRequest {
  username: string;
  email_domain: string;
  label?: string;
  allocated_storage_bytes: number;
  consent_attested: boolean;
  captcha_token?: string;
}

export interface CheckAvailabilityResponse {
  available: boolean;
  reason?: "taken" | "reserved" | "invalid";
}

export interface RegenerateClaimLinkResponse {
  id: string;
  claim_url: string;
}

export interface PreviewClaimResponse {
  username: string;
  email_domain: string;
  allocated_storage_bytes: number;
  retention_rule?: RetentionRule | null;
}

export function list_reservations(): Promise<
  ApiResponse<ListReservationsResponse>
> {
  return api_client.get<ListReservationsResponse>(
    "/payments/v1/family/reservations",
  );
}

export function create_reservation(
  request: CreateReservationRequest,
): Promise<ApiResponse<ReservedAddress>> {
  return api_client.post<ReservedAddress>(
    "/payments/v1/family/reservations",
    request,
  );
}

export function check_address_availability(
  username: string,
  email_domain: string,
): Promise<ApiResponse<CheckAvailabilityResponse>> {
  const params = new URLSearchParams({ username, email_domain });

  return api_client.get<CheckAvailabilityResponse>(
    `/payments/v1/family/reservation-availability?${params.toString()}`,
  );
}

export function release_reservation(id: string): Promise<ApiResponse<unknown>> {
  return api_client.delete<unknown>(`/payments/v1/family/reservations/${id}`);
}

export function regenerate_claim_link(
  id: string,
): Promise<ApiResponse<RegenerateClaimLinkResponse>> {
  return api_client.post<RegenerateClaimLinkResponse>(
    `/payments/v1/family/reservations/${id}/claim-link`,
    {},
  );
}

export function preview_claim(
  token: string,
): Promise<ApiResponse<PreviewClaimResponse>> {
  return api_client.get<PreviewClaimResponse>(
    `/public/v1/family/reservations/claim/${encodeURIComponent(token)}`,
  );
}
