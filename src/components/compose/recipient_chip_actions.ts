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
import type { RecipientsAction } from "@/components/compose/compose_shared_core";

import { find_angle_content, is_email_shape } from "@/lib/email_shape";

export type RecipientFieldName = "to" | "cc" | "bcc";

export const RECIPIENT_FIELD_ORDER: readonly RecipientFieldName[] = [
  "to",
  "cc",
  "bcc",
];

export type RecipientEditResult =
  | { kind: "unchanged" }
  | { kind: "removed" }
  | { kind: "invalid" }
  | { kind: "changed"; email: string };

export function same_address(a: string, b: string): boolean {
  return a.trim().toLowerCase() === b.trim().toLowerCase();
}

export function contains_address(list: readonly string[], email: string) {
  return list.some((entry) => same_address(entry, email));
}

export function recipient_move_targets(
  field: RecipientFieldName | undefined,
): RecipientFieldName[] {
  if (!field) return [];

  return RECIPIENT_FIELD_ORDER.filter((candidate) => candidate !== field);
}

export function extract_recipient_address(raw: string): string {
  const angle = find_angle_content(raw);

  return (angle ?? raw).trim().replace(/[,;\s]+$/, "");
}

export function resolve_recipient_edit(
  raw: string,
  original: string,
): RecipientEditResult {
  const email = extract_recipient_address(raw);

  if (!email) return { kind: "removed" };
  if (email === original) return { kind: "unchanged" };
  if (!is_email_shape(email)) return { kind: "invalid" };

  return { kind: "changed", email };
}

export function build_chip_menu_props(
  field: RecipientFieldName,
  dispatch: (action: RecipientsAction) => void,
  reveal: (target: RecipientFieldName) => void,
) {
  return {
    field,
    on_replace_recipient: (from: string, email: string) =>
      dispatch({ type: "REPLACE", field, from, email }),
    on_move_recipient: (email: string, target: RecipientFieldName) => {
      dispatch({ type: "MOVE", from: field, to: target, email });
      reveal(target);
    },
  };
}
