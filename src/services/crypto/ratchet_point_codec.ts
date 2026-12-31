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
import { array_to_base64 } from "./base64";

const RAW_P256_PUBLIC_KEY_LEN = 65;

export function to_base64url(bytes: Uint8Array): string {
  return array_to_base64(bytes)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "");
}

export function split_raw_public_key(public_key: Uint8Array): {
  x: Uint8Array;
  y: Uint8Array;
} {
  if (public_key.length !== RAW_P256_PUBLIC_KEY_LEN || public_key[0] !== 0x04) {
    throw new Error("Invalid uncompressed P-256 public key");
  }

  return {
    x: public_key.slice(1, 33),
    y: public_key.slice(33, RAW_P256_PUBLIC_KEY_LEN),
  };
}
