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
  domain_covers,
  normalize_block_target,
} from "@/services/blocking/block_target";

export interface BlockedSenderEntry {
  email: string;
  is_domain: boolean;
}

export interface BlockedSenderIndex {
  addresses: Set<string>;
  domains: Set<string>;
}

export const EMPTY_BLOCKED_SENDER_INDEX: BlockedSenderIndex = {
  addresses: new Set(),
  domains: new Set(),
};

export function build_blocked_sender_index(
  blocked: BlockedSenderEntry[],
): BlockedSenderIndex {
  const addresses = new Set<string>();
  const domains = new Set<string>();

  for (const entry of blocked) {
    const raw = (entry.email || "").trim();

    if (!raw) continue;

    const target = normalize_block_target(
      entry.is_domain && !raw.startsWith("@") && raw.includes("@") === false
        ? `@${raw}`
        : raw,
    );

    if (!target) continue;

    if (target.is_domain) {
      domains.add(target.value);
    } else {
      addresses.add(target.value);
    }
  }

  return { addresses, domains };
}

export function is_sender_in_blocked_index(
  sender_email: string,
  index: BlockedSenderIndex,
): boolean {
  const sender = normalize_block_target(sender_email || "");

  if (!sender || sender.is_domain) return false;
  if (index.addresses.has(sender.value)) return true;

  for (const domain of index.domains) {
    if (domain_covers(domain, sender.domain)) return true;
  }

  return false;
}

export function without_blocked_senders<T extends { sender_email: string }>(
  subscriptions: T[],
  index: BlockedSenderIndex,
): T[] {
  if (index.addresses.size === 0 && index.domains.size === 0) {
    return subscriptions;
  }

  return subscriptions.filter(
    (subscription) =>
      !is_sender_in_blocked_index(subscription.sender_email, index),
  );
}
