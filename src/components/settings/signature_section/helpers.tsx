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
import { type SignaturePlacement } from "@/services/api/signatures";
import { with_inert_html } from "@/lib/inert_html";

export const IMAGE_MAGIC_BYTES: Record<string, number[]> = {
  "image/png": [0x89, 0x50, 0x4e, 0x47],
  "image/jpeg": [0xff, 0xd8, 0xff],
  "image/gif": [0x47, 0x49, 0x46],
  "image/webp": [0x52, 0x49, 0x46, 0x46],
};

export function validate_image_magic_bytes(
  data: ArrayBuffer,
  mime_type: string,
): boolean {
  const expected = IMAGE_MAGIC_BYTES[mime_type];

  if (!expected) return false;

  const bytes = new Uint8Array(data.slice(0, expected.length));

  return expected.every((b, i) => bytes[i] === b);
}

export function has_editor_content(html: string): boolean {
  return with_inert_html(html, (doc) => {
    if (doc.querySelector("img, hr, table")) return true;

    return (
      (doc.documentElement.textContent || "").replace(/​/g, "").trim().length >
      0
    );
  });
}

export type SignatureMode = "disabled" | "auto" | "manual";

export interface EditorState {
  is_open: boolean;
  editing_id: string | null;
  name: string;
  content: string;
  is_saving: boolean;
  address_ids: string[];
  make_default: boolean;
  placement: SignaturePlacement | null;
  show_validation: boolean;
}

export const initial_editor_state: EditorState = {
  is_open: false,
  editing_id: null,
  name: "",
  content: "",
  is_saving: false,
  address_ids: [],
  make_default: false,
  placement: null,
  show_validation: false,
};
