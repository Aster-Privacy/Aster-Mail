// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import { unzlibSync, zlibSync } from "fflate";

import { canvas_readback_trusted } from "@/lib/canvas_readback";
import { standard_icc_profile } from "@/lib/icc_profile";

export type StripStatus = "stripped" | "unsupported" | "failed";

export interface StripResult {
  data: ArrayBuffer;
  status: StripStatus;
}

type ImageFormat = "jpeg" | "png" | "webp";

const FORMAT_MIME: Record<ImageFormat, string> = {
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

const CANVAS_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const PNG_KEEP_CHUNKS = new Set([
  "IHDR",
  "PLTE",
  "IDAT",
  "IEND",
  "tRNS",
  "gAMA",
  "cHRM",
  "sRGB",
  "sBIT",
  "bKGD",
  "hIST",
  "pHYs",
  "acTL",
  "fcTL",
  "fdAT",
  "cICP",
  "mDCv",
  "cLLi",
]);

const MAX_ICC_BYTES = 4 * 1024 * 1024;
const ICC_SEGMENT_HEADER = "ICC_PROFILE\0";
const WEBP_IMAGE_CHUNKS = new Set(["VP8 ", "VP8L", "ALPH", "ANIM"]);
const WEBP_FRAME_HEADER_BYTES = 16;
const WEBP_FLAG_ICC = 0x20;
const WEBP_FLAGS_KEPT = 0x12;

function read_u32_be(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset] << 24) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3]) >>>
    0
  );
}

function read_u32_le(bytes: Uint8Array, offset: number): number {
  return (
    ((bytes[offset + 3] << 24) |
      (bytes[offset + 2] << 16) |
      (bytes[offset + 1] << 8) |
      bytes[offset]) >>>
    0
  );
}

function write_u32_le(bytes: Uint8Array, offset: number, value: number): void {
  bytes[offset] = value & 0xff;
  bytes[offset + 1] = (value >>> 8) & 0xff;
  bytes[offset + 2] = (value >>> 16) & 0xff;
  bytes[offset + 3] = (value >>> 24) & 0xff;
}

function read_ascii(bytes: Uint8Array, offset: number, length: number): string {
  let out = "";

  for (let i = 0; i < length; i++)
    out += String.fromCharCode(bytes[offset + i]);

  return out;
}

function has_ascii_prefix(
  bytes: Uint8Array,
  start: number,
  end: number,
  prefix: string,
): boolean {
  if (end - start < prefix.length) return false;

  for (let i = 0; i < prefix.length; i++) {
    if (bytes[start + i] !== prefix.charCodeAt(i)) return false;
  }

  return true;
}

function concat_chunks(chunks: Uint8Array[]): Uint8Array {
  let total = 0;

  for (const chunk of chunks) total += chunk.length;

  const out = new Uint8Array(total);
  let offset = 0;

  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.length;
  }

  return out;
}

function detect_format(bytes: Uint8Array): ImageFormat | null {
  if (
    bytes.length >= 3 &&
    bytes[0] === 0xff &&
    bytes[1] === 0xd8 &&
    bytes[2] === 0xff
  ) {
    return "jpeg";
  }

  if (bytes.length >= 8 && PNG_SIGNATURE.every((b, i) => bytes[i] === b)) {
    return "png";
  }

  if (
    bytes.length >= 12 &&
    read_ascii(bytes, 0, 4) === "RIFF" &&
    read_ascii(bytes, 8, 4) === "WEBP"
  ) {
    return "webp";
  }

  return null;
}

function jpeg_segment(marker: number, payload: Uint8Array): Uint8Array {
  const length = payload.length + 2;

  return concat_chunks([
    new Uint8Array([0xff, marker, length >>> 8, length & 0xff]),
    payload,
  ]);
}

function clean_jfif_segment(payload: Uint8Array): Uint8Array | null {
  if (payload.length < 12) return null;
  if (!has_ascii_prefix(payload, 0, payload.length, "JFIF\0")) return null;

  const clean = new Uint8Array(14);

  clean.set(payload.subarray(0, 12));

  return jpeg_segment(0xe0, clean);
}

function clean_icc_segment(payload: Uint8Array): Uint8Array | null {
  const start = ICC_SEGMENT_HEADER.length + 2;

  if (payload.length < start) return null;
  if (!has_ascii_prefix(payload, 0, payload.length, ICC_SEGMENT_HEADER)) {
    return null;
  }

  if (payload[start - 2] !== 1 || payload[start - 1] !== 1) return null;

  const profile = standard_icc_profile(payload.subarray(start));

  return (
    profile &&
    jpeg_segment(0xe2, concat_chunks([payload.subarray(0, start), profile]))
  );
}

function clean_adobe_segment(payload: Uint8Array): Uint8Array | null {
  if (payload.length < 12) return null;
  if (!has_ascii_prefix(payload, 0, payload.length, "Adobe")) return null;

  const clean = new Uint8Array(12);

  clean.set(payload.subarray(0, 5));
  clean[6] = 100;
  clean[11] = payload[11];

  return jpeg_segment(0xee, clean);
}

function clean_app_segment(
  marker: number,
  payload: Uint8Array,
): Uint8Array | null {
  if (marker === 0xe0) return clean_jfif_segment(payload);
  if (marker === 0xe2) return clean_icc_segment(payload);
  if (marker === 0xee) return clean_adobe_segment(payload);

  return null;
}

const EXIF_HEADER = "Exif\0\0";
const TIFF_ORIENTATION_TAG = 0x0112;
const TIFF_SHORT = 3;

function read_exif_orientation(
  bytes: Uint8Array,
  payload_start: number,
  payload_end: number,
): number | null {
  if (!has_ascii_prefix(bytes, payload_start, payload_end, EXIF_HEADER)) {
    return null;
  }

  const tiff = payload_start + EXIF_HEADER.length;

  if (tiff + 8 > payload_end) return null;

  const order = read_ascii(bytes, tiff, 2);

  if (order !== "II" && order !== "MM") return null;

  const little = order === "II";
  const u16 = (at: number) =>
    little
      ? bytes[at] | (bytes[at + 1] << 8)
      : (bytes[at] << 8) | bytes[at + 1];
  const u32 = (at: number) =>
    little ? read_u32_le(bytes, at) : read_u32_be(bytes, at);

  if (u16(tiff + 2) !== 0x002a) return null;

  const directory = tiff + u32(tiff + 4);

  if (directory + 2 > payload_end) return null;

  const entry_count = u16(directory);

  for (let i = 0; i < entry_count; i++) {
    const entry = directory + 2 + i * 12;

    if (entry + 12 > payload_end) return null;
    if (u16(entry) !== TIFF_ORIENTATION_TAG) continue;
    if (u16(entry + 2) !== TIFF_SHORT || u32(entry + 4) !== 1) return null;

    const value = u16(entry + 8);

    return value >= 2 && value <= 8 ? value : null;
  }

  return null;
}

function build_orientation_segment(orientation: number): Uint8Array {
  return new Uint8Array([
    0xff,
    0xe1,
    0x00,
    0x22,
    0x45,
    0x78,
    0x69,
    0x66,
    0x00,
    0x00,
    0x4d,
    0x4d,
    0x00,
    0x2a,
    0x00,
    0x00,
    0x00,
    0x08,
    0x00,
    0x01,
    0x01,
    0x12,
    0x00,
    0x03,
    0x00,
    0x00,
    0x00,
    0x01,
    0x00,
    orientation,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
    0x00,
  ]);
}

function find_scan_end(bytes: Uint8Array, scan_start: number): number {
  let at = bytes.indexOf(0xff, scan_start);

  while (at !== -1 && at + 1 < bytes.length) {
    const next = bytes[at + 1];

    if (next === 0xff) {
      at += 1;
      continue;
    }

    if (next !== 0x00 && (next < 0xd0 || next > 0xd7)) return at;

    at = bytes.indexOf(0xff, at + 2);
  }

  return bytes.length;
}

function strip_jpeg(bytes: Uint8Array): Uint8Array | null {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null;

  const kept: Uint8Array[] = [bytes.subarray(0, 2)];
  let offset = 2;
  let has_scan = false;
  let has_orientation = false;
  const rebuilt = new Set<number>();

  while (offset < bytes.length) {
    if (bytes[offset] !== 0xff) return null;

    let marker_offset = offset;

    while (marker_offset < bytes.length && bytes[marker_offset] === 0xff) {
      marker_offset++;
    }

    if (marker_offset >= bytes.length) {
      return has_scan ? concat_chunks(kept) : null;
    }

    const marker = bytes[marker_offset];

    if (marker === 0xd8) return null;

    if (marker === 0xd9) {
      if (!has_scan) return null;

      kept.push(bytes.subarray(offset, marker_offset + 1));

      return concat_chunks(kept);
    }

    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      kept.push(bytes.subarray(offset, marker_offset + 1));
      offset = marker_offset + 1;
      continue;
    }

    const length_offset = marker_offset + 1;

    if (length_offset + 1 >= bytes.length) return null;

    const segment_length =
      (bytes[length_offset] << 8) | bytes[length_offset + 1];

    if (segment_length < 2) return null;

    const segment_end = length_offset + segment_length;

    if (segment_end > bytes.length) return null;

    if (marker === 0xda) {
      const scan_end = find_scan_end(bytes, segment_end);

      kept.push(bytes.subarray(offset, scan_end));
      offset = scan_end;
      has_scan = true;
      continue;
    }

    if (marker === 0xfe || (marker >= 0xe0 && marker <= 0xef)) {
      const clean = rebuilt.has(marker)
        ? null
        : clean_app_segment(
            marker,
            bytes.subarray(length_offset + 2, segment_end),
          );

      if (clean) {
        kept.push(clean);
        rebuilt.add(marker);
      }

      if (marker === 0xe1 && !has_scan && !has_orientation) {
        const orientation = read_exif_orientation(
          bytes,
          length_offset + 2,
          segment_end,
        );

        if (orientation !== null) {
          kept.push(build_orientation_segment(orientation));
          has_orientation = true;
        }
      }

      offset = segment_end;
      continue;
    }

    kept.push(bytes.subarray(offset, segment_end));
    offset = segment_end;
  }

  return has_scan ? concat_chunks(kept) : null;
}

function crc32(bytes: Uint8Array): number {
  let crc = 0xffffffff;

  for (const byte of bytes) {
    crc ^= byte;

    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }

  return (crc ^ 0xffffffff) >>> 0;
}

function u32_be(value: number): Uint8Array {
  return new Uint8Array([
    value >>> 24,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ]);
}

function clean_png_icc_chunk(payload: Uint8Array): Uint8Array | null {
  const name_end = payload.indexOf(0);

  if (name_end < 1 || name_end > 79 || payload[name_end + 1] !== 0) {
    return null;
  }

  if (payload.length > MAX_ICC_BYTES) return null;

  let profile: Uint8Array | null = null;

  try {
    const inflated = unzlibSync(payload.subarray(name_end + 2), {
      out: new Uint8Array(MAX_ICC_BYTES),
    });

    if (inflated.length >= MAX_ICC_BYTES) return null;
    profile = standard_icc_profile(inflated);
  } catch {
    return null;
  }

  if (!profile) return null;

  const body = concat_chunks([
    new Uint8Array([0x69, 0x43, 0x43, 0x50, 0x69, 0x63, 0x63, 0x00, 0x00]),
    zlibSync(profile),
  ]);

  return concat_chunks([u32_be(body.length - 4), body, u32_be(crc32(body))]);
}

function strip_png(bytes: Uint8Array): Uint8Array | null {
  if (bytes.length < 8) return null;

  for (let i = 0; i < 8; i++) {
    if (bytes[i] !== PNG_SIGNATURE[i]) return null;
  }

  const kept: Uint8Array[] = [bytes.subarray(0, 8)];
  let offset = 8;
  let saw_end = false;

  while (offset + 8 <= bytes.length) {
    const length = read_u32_be(bytes, offset);

    if (length > 0x7fffffff) return null;

    const type = read_ascii(bytes, offset + 4, 4);
    const chunk_end = offset + 12 + length;

    if (chunk_end > bytes.length) return null;

    const is_critical = (bytes[offset + 4] & 0x20) === 0;

    if (PNG_KEEP_CHUNKS.has(type)) {
      kept.push(bytes.subarray(offset, chunk_end));
    } else if (is_critical) {
      return null;
    } else if (type === "iCCP") {
      const clean = clean_png_icc_chunk(
        bytes.subarray(offset + 8, chunk_end - 4),
      );

      if (clean) kept.push(clean);
    }

    offset = chunk_end;

    if (type === "IEND") {
      saw_end = true;
      break;
    }
  }

  if (!saw_end) return null;

  return concat_chunks(kept);
}

function webp_chunk(fourcc: string, payload: Uint8Array): Uint8Array {
  const chunk = new Uint8Array(8 + payload.length + (payload.length % 2));

  for (let i = 0; i < 4; i++) chunk[i] = fourcc.charCodeAt(i);

  write_u32_le(chunk, 4, payload.length);
  chunk.set(payload, 8);

  return chunk;
}

function clean_webp_chunks(bytes: Uint8Array): Uint8Array[] | null {
  const kept: Uint8Array[] = [];
  let header: Uint8Array | null = null;
  let has_icc = false;
  let offset = 0;

  while (offset + 8 <= bytes.length) {
    const fourcc = read_ascii(bytes, offset, 4);
    const size = read_u32_le(bytes, offset + 4);
    const chunk_end = offset + 8 + size + (size % 2);

    if (chunk_end > bytes.length) return null;

    const payload = bytes.subarray(offset + 8, offset + 8 + size);

    if (WEBP_IMAGE_CHUNKS.has(fourcc)) {
      kept.push(webp_chunk(fourcc, payload));
    } else if (fourcc === "VP8X" && size >= 10 && !header) {
      header = webp_chunk(fourcc, payload.subarray(0, 10));
      kept.push(header);
    } else if (fourcc === "ANMF" && size >= WEBP_FRAME_HEADER_BYTES) {
      const frame = clean_webp_chunks(
        payload.subarray(WEBP_FRAME_HEADER_BYTES),
      );

      if (!frame) return null;

      kept.push(
        webp_chunk(
          fourcc,
          concat_chunks([
            payload.subarray(0, WEBP_FRAME_HEADER_BYTES),
            ...frame,
          ]),
        ),
      );
    } else if (fourcc === "ICCP" && header && !has_icc) {
      const profile = standard_icc_profile(payload);

      if (profile) {
        kept.push(webp_chunk(fourcc, profile));
        has_icc = true;
      }
    }

    offset = chunk_end;
  }

  if (header) {
    header[8] = (header[8] & WEBP_FLAGS_KEPT) | (has_icc ? WEBP_FLAG_ICC : 0);
  }

  return kept;
}

function strip_webp(bytes: Uint8Array): Uint8Array | null {
  if (bytes.length < 12) return null;
  if (read_ascii(bytes, 0, 4) !== "RIFF") return null;
  if (read_ascii(bytes, 8, 4) !== "WEBP") return null;

  const declared_end = Math.min(bytes.length, 8 + read_u32_le(bytes, 4));

  if (declared_end < 12) return null;

  const kept = clean_webp_chunks(bytes.subarray(12, declared_end));

  if (!kept || kept.length === 0) return null;

  const out = concat_chunks([bytes.slice(0, 12), ...kept]);

  write_u32_le(out, 4, out.length - 8);

  return out;
}

function strip_lossless(
  bytes: Uint8Array,
  format: ImageFormat,
): Uint8Array | null {
  if (format === "jpeg") return strip_jpeg(bytes);
  if (format === "png") return strip_png(bytes);

  return strip_webp(bytes);
}

function to_array_buffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}

const CANVAS_TIMEOUT_MS = 15000;

function redraw_via_canvas(blob: Blob, mime_type: string): Promise<Blob> {
  return new Promise((resolve, reject) => {
    if (typeof document === "undefined" || typeof Image === "undefined") {
      reject(new Error("no_dom"));

      return;
    }

    const img = new Image();
    const url = URL.createObjectURL(blob);
    let settled = false;

    const finish = (error: Error | null, result?: Blob) => {
      if (settled) return;

      settled = true;
      clearTimeout(timer);
      URL.revokeObjectURL(url);
      img.onload = null;
      img.onerror = null;

      if (error) reject(error);
      else resolve(result as Blob);
    };

    const timer = setTimeout(
      () => finish(new Error("image_decode_timeout")),
      CANVAS_TIMEOUT_MS,
    );

    img.onload = () => {
      const canvas = document.createElement("canvas");

      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;

      if (canvas.width === 0 || canvas.height === 0) {
        finish(new Error("empty_image"));

        return;
      }

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        finish(new Error("no_canvas_context"));

        return;
      }

      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (result) => {
          if (!result) {
            finish(new Error("canvas_to_blob_failed"));

            return;
          }
          finish(null, result);
        },
        mime_type,
        mime_type === "image/jpeg" ? 0.95 : undefined,
      );
    };

    img.onerror = () => finish(new Error("image_load_failed"));

    img.src = url;
  });
}

export function strip_metadata_lossless(data: ArrayBuffer): StripResult {
  const bytes = new Uint8Array(data);
  const format = detect_format(bytes);

  if (!format) return { data, status: "unsupported" };

  try {
    const stripped = strip_lossless(bytes, format);

    if (stripped && stripped.length > 0) {
      return { data: to_array_buffer(stripped), status: "stripped" };
    }
  } catch (error) {
    if (import.meta.env.DEV) console.error(error);
  }

  return { data, status: "failed" };
}

export async function strip_metadata(
  data: ArrayBuffer,
  mime_type: string,
): Promise<StripResult> {
  const lossless = strip_metadata_lossless(data);

  if (lossless.status === "stripped") return lossless;

  const format = detect_format(new Uint8Array(data));

  const canvas_mime = format ? FORMAT_MIME[format] : mime_type;

  if (CANVAS_TYPES.has(canvas_mime) && canvas_readback_trusted()) {
    try {
      const blob = new Blob([data], { type: canvas_mime });
      const redrawn = await redraw_via_canvas(blob, canvas_mime);

      return { data: await redrawn.arrayBuffer(), status: "stripped" };
    } catch (error) {
      if (import.meta.env.DEV) console.error(error);
    }
  }

  return { data, status: format ? "failed" : "unsupported" };
}

export async function strip_image_metadata(
  data: ArrayBuffer,
  mime_type: string,
): Promise<ArrayBuffer> {
  return (await strip_metadata(data, mime_type)).data;
}

export interface StrippedDataUrl {
  data_url: string;
  stripped: boolean;
}

export async function strip_image_metadata_data_url(
  data_url: string,
): Promise<StrippedDataUrl> {
  const unchanged = { data_url, stripped: false };
  const match = data_url.match(/^data:([^;,]+);base64,/);

  if (!match) return unchanged;

  try {
    const base64 = data_url.split(",")[1];

    if (!base64) return unchanged;

    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);

    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);

    const result = await strip_metadata(to_array_buffer(bytes), match[1]);

    if (result.status !== "stripped") return unchanged;

    const blob = new Blob([result.data], { type: match[1] });

    const cleaned = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });

    return { data_url: cleaned, stripped: true };
  } catch {
    return unchanged;
  }
}
