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
import { base64_to_array } from "./envelope";

export interface ImportedAttachmentMeta {
  filename: string;
  content_type: string;
  session_key: string;
  content_id?: string;
  is_inline?: boolean;
}

const UNKEYED_NONCE_LENGTH = 12;

export function is_unkeyed_nonce(nonce_b64?: string): boolean {
  if (!nonce_b64) return false;

  let nonce: Uint8Array;

  try {
    nonce = base64_to_array(nonce_b64);
  } catch {
    return false;
  }

  return (
    nonce.length === UNKEYED_NONCE_LENGTH && nonce.every((byte) => byte === 0)
  );
}

function read_plain_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
): ImportedAttachmentMeta | null {
  if (!is_unkeyed_nonce(meta_nonce)) return null;

  let parsed: Record<string, unknown> | null;

  try {
    parsed = JSON.parse(
      new TextDecoder().decode(base64_to_array(encrypted_meta)),
    );
  } catch {
    return null;
  }

  if (
    !parsed ||
    typeof parsed.filename !== "string" ||
    typeof parsed.content_type !== "string" ||
    typeof parsed.session_key !== "string"
  ) {
    return null;
  }

  return {
    filename: parsed.filename,
    content_type: parsed.content_type,
    session_key: parsed.session_key,
    content_id:
      typeof parsed.content_id === "string" ? parsed.content_id : undefined,
    is_inline: parsed.is_inline === true ? true : undefined,
  };
}

export function read_imported_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
): ImportedAttachmentMeta | null {
  const meta = read_plain_meta(encrypted_meta, meta_nonce);

  return meta?.session_key === "" ? meta : null;
}

export function read_keyed_row_meta(
  encrypted_meta: string,
  meta_nonce: string | undefined,
): ImportedAttachmentMeta | null {
  const meta = read_plain_meta(encrypted_meta, meta_nonce);

  return meta?.session_key ? meta : null;
}

export function read_imported_data(data_b64: string): ArrayBuffer {
  const bytes = base64_to_array(data_b64);

  if (bytes.byteLength === 0) {
    throw new Error("attachment payload is empty");
  }

  return bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
}
