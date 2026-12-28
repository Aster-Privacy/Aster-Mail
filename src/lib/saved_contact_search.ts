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
import type { SenderTrustContact } from "@/lib/sender_trust";

import { get_sender_trust_context } from "@/lib/sender_trust_store";
import { split_address_list } from "@/utils/contact_mail_search";
import { fold_search_text, includes_folded } from "@/utils/search_fold";

const MAX_CACHED_TERMS = 64;

let cached_contacts: SenderTrustContact[] | null = null;

const NO_ADDRESSES: ReadonlySet<string> = new Set();
const cached_terms = new Map<string, ReadonlySet<string>>();

function saved_name_address_set(term: string): ReadonlySet<string> {
  const folded = fold_search_text(term) || term.toLowerCase();

  if (!folded) return NO_ADDRESSES;

  const { contacts } = get_sender_trust_context();

  if (contacts !== cached_contacts || cached_terms.size >= MAX_CACHED_TERMS) {
    cached_contacts = contacts;
    cached_terms.clear();
  }

  const known = cached_terms.get(folded);

  if (known) return known;

  const addresses = new Set<string>();

  for (const contact of contacts) {
    if (!includes_folded(contact.name.toLowerCase(), folded)) continue;
    for (const email of contact.emails) {
      const address = email.trim().toLowerCase();

      if (address) addresses.add(address);
    }
  }

  cached_terms.set(folded, addresses);

  return addresses;
}

export function saved_name_addresses(term: string): string[] {
  return [...saved_name_address_set(term)];
}

export function holds_saved_name(address_text: string, term: string): boolean {
  const addresses = saved_name_address_set(term);

  if (addresses.size === 0) return false;

  return split_address_list(address_text).some((address) =>
    addresses.has(address),
  );
}
