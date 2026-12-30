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
import type { SenderOption } from "@/hooks/use_sender_aliases";

import { is_signature_bindable_sender_type } from "@/hooks/use_sender_aliases";
import {
  PRIMARY_ADDRESS_ID,
  signature_addresses,
  signature_has_address,
  type AddressedSignature,
} from "@/lib/signature_addresses";

export function sender_address_key(
  sender: Pick<SenderOption, "id" | "type"> | null | undefined,
): string | null {
  if (!sender) return null;
  if (sender.type === PRIMARY_ADDRESS_ID) return PRIMARY_ADDRESS_ID;

  return is_signature_bindable_sender_type(sender.type) ? sender.id : null;
}

export function signature_for_sender<T extends AddressedSignature>(
  sender: Pick<SenderOption, "id" | "type"> | null | undefined,
  resolve: (alias_id: string | null) => T | null,
  fallback: T | null,
): T | null {
  const key = sender_address_key(sender);
  const resolved = resolve(key);

  if (sender?.type === "ghost") {
    return resolved && signature_has_address(resolved, sender.id)
      ? resolved
      : null;
  }

  return resolved ?? fallback;
}

export function signatures_for_sender<T extends AddressedSignature>(
  sender: Pick<SenderOption, "id" | "type"> | null | undefined,
  signatures: T[],
): T[] {
  if (sender?.type === "ghost") {
    return signatures.filter((s) => signature_has_address(s, sender.id));
  }

  const key = sender_address_key(sender);

  return signatures.filter(
    (s) =>
      s.is_default ||
      signature_addresses(s).length === 0 ||
      (key !== null && signature_has_address(s, key)),
  );
}
