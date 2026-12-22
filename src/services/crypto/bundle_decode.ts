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
import { base64_to_array } from "./base64";
import { LaneKeyRecordRefusedError } from "./ratchet_types";

export class BundleUnreadableError extends LaneKeyRecordRefusedError {
  constructor(field: string) {
    super(field);
    this.name = "BundleUnreadableError";
  }
}

export function decode_optional_field(value: unknown): Uint8Array | null {
  if (typeof value !== "string") return null;

  try {
    return base64_to_array(value);
  } catch {
    return null;
  }
}

export function is_uncompressed_p256_point(
  raw: Uint8Array | null,
): raw is Uint8Array {
  return raw !== null && raw.length === 65 && raw[0] === 0x04;
}

function decode_bundle_field(value: unknown, field: string): Uint8Array {
  const decoded = decode_optional_field(value);

  if (!is_uncompressed_p256_point(decoded)) {
    throw new BundleUnreadableError(field);
  }

  return decoded;
}

export function decode_bundle_keys(bundle: {
  kem_identity_key: string;
  signed_prekey: string;
}): [Uint8Array, Uint8Array] {
  return [
    decode_bundle_field(bundle.kem_identity_key, "identity"),
    decode_bundle_field(bundle.signed_prekey, "signed_prekey"),
  ];
}
