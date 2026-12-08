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
export interface SummaryRecipient {
  name?: string | null;
  email?: string | null;
}

function normalize(value: string | null | undefined): string {
  return (value ?? "").trim().toLowerCase();
}

function short_label(recipient: SummaryRecipient): string {
  const name = (recipient.name ?? "").trim();

  if (name) return name;

  const email = (recipient.email ?? "").trim();

  return email.split("@")[0] || email;
}

export function build_recipient_summary_labels(
  to: readonly SummaryRecipient[] | null | undefined,
  cc: readonly SummaryRecipient[] | null | undefined,
  is_own: (email: string) => boolean,
  me_label: string,
): string[] {
  const labels: string[] = [];
  const seen = new Set<string>();
  let me_added = false;

  for (const recipient of [...(to ?? []), ...(cc ?? [])]) {
    const email = (recipient.email ?? "").trim();
    const key = normalize(email) || normalize(recipient.name);

    if (!key || seen.has(key)) continue;
    seen.add(key);

    if (email && is_own(email)) {
      if (!me_added) {
        me_added = true;
        labels.push(me_label);
      }
      continue;
    }

    const label = short_label(recipient);

    if (label) labels.push(label);
  }

  return labels;
}
