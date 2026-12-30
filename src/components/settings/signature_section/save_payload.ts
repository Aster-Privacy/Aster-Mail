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
import type {
  DecryptedSignature,
  SignatureFormData,
} from "@/services/api/signatures";

import {
  legacy_alias_id,
  same_addresses,
  signature_addresses,
} from "@/lib/signature_addresses";

export interface SignatureSaveState {
  editing: DecryptedSignature | null;
  signatures: DecryptedSignature[];
  selected: string[];
  make_default: boolean;
  multiple: boolean;
}

export function signature_address_changes({
  editing,
  signatures,
  selected,
  make_default,
  multiple,
}: SignatureSaveState): Pick<
  SignatureFormData,
  "alias_id" | "address_ids" | "is_default"
> {
  const changed =
    !editing || !same_addresses(signature_addresses(editing), selected);
  const addresses = changed
    ? {
        alias_id: legacy_alias_id(selected),
        ...(multiple ? { address_ids: selected } : {}),
      }
    : {};

  if (!editing) {
    const no_default = !signatures.some((signature) => signature.is_default);
    const is_default = multiple
      ? make_default || (selected.length === 0 && no_default)
      : selected.length === 0 && no_default;

    return { ...addresses, is_default };
  }

  return multiple && make_default && !editing.is_default
    ? { ...addresses, is_default: true }
    : addresses;
}

export function copy_of_signature(signature: DecryptedSignature, name: string) {
  return {
    name,
    content: signature.content,
    is_html: signature.is_html,
    placement: signature.placement,
  };
}
