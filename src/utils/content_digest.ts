//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

function length_prefix(length: number): Uint8Array {
  const prefix = new Uint8Array(4);

  new DataView(prefix.buffer).setUint32(0, length);

  return prefix;
}

function code_unit_bytes(value: string): Uint8Array {
  const bytes = new Uint8Array(value.length * 2);

  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);

    bytes[i * 2] = code >>> 8;
    bytes[i * 2 + 1] = code & 0xff;
  }

  return bytes;
}

export function content_digest(...parts: string[]): string {
  const hash = sha256.create();

  for (const part of parts) {
    hash.update(length_prefix(part.length));
    hash.update(code_unit_bytes(part));
  }

  return bytesToHex(hash.digest());
}
