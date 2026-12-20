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
const encoder = new TextEncoder();
const marker = encoder.encode("ASTERP02");

export function has_revision(data: Uint8Array): boolean {
  return marker.every((byte, i) => data[i] === byte);
}

function params(
  iv: Uint8Array,
  account: string | null,
  version: number | undefined,
) {
  if (
    !account ||
    version === undefined ||
    !Number.isSafeInteger(version) ||
    version < 1 ||
    iv.length !== 12
  ) {
    throw new Error("Missing preference revision");
  }

  return {
    name: "AES-GCM",
    iv,
    additionalData: encoder.encode(
      JSON.stringify(["aster-preferences-v2", account, version]),
    ),
  };
}

export async function seal_record(
  key: CryptoKey,
  iv: Uint8Array,
  bytes: Uint8Array,
  account: string | null,
  version: number,
): Promise<Uint8Array> {
  const sealed = await crypto.subtle.encrypt(
    params(iv, account, version),
    key,
    bytes,
  );
  const record = new Uint8Array(marker.length + sealed.byteLength);

  record.set(marker);
  record.set(new Uint8Array(sealed), marker.length);

  return record;
}

export async function open_record(
  keys: CryptoKey[],
  iv: Uint8Array,
  bytes: Uint8Array,
  account: string | null,
  version: number | undefined,
): Promise<ArrayBuffer> {
  if (!has_revision(bytes)) throw new Error("Unknown preference format");
  const options = params(iv, account, version);

  for (const key of keys) {
    try {
      return await crypto.subtle.decrypt(
        options,
        key,
        bytes.subarray(marker.length),
      );
    } catch {
      continue;
    }
  }

  throw new Error("Could not open preferences");
}
