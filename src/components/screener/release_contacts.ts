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
import { get_vault_account_epoch } from "@/services/crypto/memory_key_store";
import { release_known_senders } from "@/services/api/screener";
import {
  ensure_contact_email_index,
  normalize_contact_email,
} from "@/services/contact_email_index";

export interface ContactMatchCandidate {
  id: string;
  address: string;
}

export function find_contact_senders(
  senders: readonly ContactMatchCandidate[],
  index: ReadonlyMap<string, unknown>,
): string[] {
  if (index.size === 0) return [];

  return senders
    .filter((sender) => index.has(normalize_contact_email(sender.address)))
    .map((sender) => sender.id);
}

export async function release_contact_senders(
  senders: readonly ContactMatchCandidate[],
  bypass_contacts: boolean,
): Promise<string[]> {
  if (!bypass_contacts || senders.length === 0) return [];

  try {
    const epoch = get_vault_account_epoch();
    const index = await ensure_contact_email_index();
    const ids = find_contact_senders(senders, index);

    if (epoch !== get_vault_account_epoch() || ids.length === 0) return [];

    const result = await release_known_senders(ids);

    return result.status === "ok" ? ids : [];
  } catch {
    return [];
  }
}
