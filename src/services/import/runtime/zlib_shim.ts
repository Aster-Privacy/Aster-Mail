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
import { Unzlib } from "fflate";

const MAX_INFLATED_BYTES = 64 * 1024 * 1024;
const INPUT_CHUNK_BYTES = 16 * 1024;

export function unzipSync(input: Uint8Array): Uint8Array {
  const chunks: Uint8Array[] = [];
  let total = 0;
  const stream = new Unzlib((chunk) => {
    total += chunk.length;
    if (total > MAX_INFLATED_BYTES) {
      throw new RangeError("Inflated data is over the size limit");
    }
    chunks.push(chunk);
  });

  for (let start = 0; start < input.length; start += INPUT_CHUNK_BYTES) {
    const end = Math.min(input.length, start + INPUT_CHUNK_BYTES);

    stream.push(input.subarray(start, end), end === input.length);
  }

  const output = globalThis.Buffer
    ? globalThis.Buffer.alloc(total)
    : new Uint8Array(total);
  let offset = 0;

  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }

  return output;
}
