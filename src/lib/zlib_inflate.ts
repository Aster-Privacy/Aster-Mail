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
import { ignore_error } from "@/lib/ignore_error";

const FALLBACK_INPUT_CHUNK = 64 * 1024;

export class InflatedSizeLimitError extends Error {
  constructor() {
    super("decompressed envelope exceeds size limit");
    this.name = "InflatedSizeLimitError";
  }
}

function join_chunks(chunks: Uint8Array[], total: number): Uint8Array {
  const result = new Uint8Array(total);
  let offset = 0;

  for (const chunk of chunks) {
    result.set(chunk, offset);
    offset += chunk.length;
  }

  return result;
}

async function inflate_with_fflate(
  compressed: Uint8Array,
  max_bytes: number,
): Promise<Uint8Array> {
  const { Unzlib } = await import("fflate");
  const chunks: Uint8Array[] = [];
  let total = 0;
  let finished = false;

  const inflater = new Unzlib((chunk, final) => {
    total += chunk.length;
    if (total > max_bytes) throw new InflatedSizeLimitError();
    chunks.push(chunk);
    if (final) finished = true;
  });

  for (let start = 0; start < compressed.length; start += FALLBACK_INPUT_CHUNK) {
    const end = Math.min(start + FALLBACK_INPUT_CHUNK, compressed.length);

    inflater.push(compressed.subarray(start, end), end === compressed.length);
  }

  if (compressed.length === 0) inflater.push(compressed, true);
  if (!finished) throw new Error("truncated compressed envelope");

  return join_chunks(chunks, total);
}

async function inflate_with_stream(
  compressed: Uint8Array,
  max_bytes: number,
): Promise<Uint8Array> {
  const ds = new DecompressionStream("deflate");
  const writer = ds.writable.getWriter();
  const reader = ds.readable.getReader();

  void writer
    .write(compressed)
    .catch((caught) => ignore_error("lib/zlib_inflate:write", caught));
  void writer
    .close()
    .catch((caught) => ignore_error("lib/zlib_inflate:close", caught));

  const chunks: Uint8Array[] = [];
  let total = 0;
  let done = false;

  while (!done) {
    const { value, done: stream_done } = await reader.read();

    if (value) {
      total += value.length;
      if (total > max_bytes) {
        await reader.cancel();
        throw new InflatedSizeLimitError();
      }
      chunks.push(value);
    }
    done = stream_done;
  }

  return join_chunks(chunks, total);
}

export function has_native_decompression(): boolean {
  return typeof globalThis.DecompressionStream === "function";
}

export async function inflate_zlib(
  compressed: Uint8Array,
  max_bytes: number,
): Promise<Uint8Array> {
  if (has_native_decompression()) {
    return inflate_with_stream(compressed, max_bytes);
  }

  return inflate_with_fflate(compressed, max_bytes);
}
