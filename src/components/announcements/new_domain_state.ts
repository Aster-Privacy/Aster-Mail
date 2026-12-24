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
import type { PrimaryAddressEligibility } from "@/services/api/primary_address";

import { strip_account_prefix } from "@/lib/account_index_url";
import { is_new_domain_live, NEW_MAIN_DOMAIN } from "@/lib/mail_domains";
import { safe_local_get, safe_local_set } from "@/lib/safe_storage";

const SEEN_KEY = "aster_new_domain_seen";

export function is_announcement_inbox(
  pathname: string,
  search: string,
): boolean {
  const path = strip_account_prefix(pathname);

  return (path === "/" || path === "/inbox") && !search;
}

export interface NewDomainStatus {
  user_id: string | null;
  is_loaded: boolean;
  eligibility: PrimaryAddressEligibility | null;
}

export interface NewDomainSyncedSeen {
  is_loaded: boolean;
  seen: boolean;
}

function seen_key(user_id: string): string {
  return `${SEEN_KEY}_${user_id}`;
}

let announced_this_session = false;

export function was_new_domain_announced(): boolean {
  return announced_this_session;
}

export function mark_new_domain_seen(user_id: string): void {
  announced_this_session = true;
  safe_local_set(seen_key(user_id), "1");
}

export function needs_new_domain_check(
  user_id: string | null | undefined,
): user_id is string {
  return (
    is_new_domain_live() &&
    !!user_id &&
    safe_local_get(seen_key(user_id)) === null
  );
}

function is_on_new_domain(address: string): boolean {
  const domain = address.slice(address.lastIndexOf("@") + 1);

  return domain.trim().toLowerCase() === NEW_MAIN_DOMAIN;
}

export function should_announce_new_domain(
  user_id: string | null | undefined,
  status: NewDomainStatus,
  synced: NewDomainSyncedSeen,
): boolean {
  const eligibility = status.eligibility;

  return (
    needs_new_domain_check(user_id) &&
    synced.is_loaded &&
    !synced.seen &&
    status.user_id === user_id &&
    eligibility?.predates_new_domain === true &&
    !!eligibility.new_domain_move &&
    !is_on_new_domain(eligibility.current_address ?? "")
  );
}

export function is_new_domain_check_pending(
  user_id: string | null | undefined,
  status: NewDomainStatus,
  synced: NewDomainSyncedSeen,
): boolean {
  return (
    needs_new_domain_check(user_id) &&
    !synced.seen &&
    (status.user_id !== user_id || !status.is_loaded || !synced.is_loaded)
  );
}
