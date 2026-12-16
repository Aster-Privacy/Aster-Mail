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
import { array_to_base64 } from "./base64";

export type SentAttachmentOrigin = "own" | "attached" | "imported";

export interface SentAttachmentSealing {
  binding?: string;
  origin?: SentAttachmentOrigin;
}

export interface BoundAttachmentMeta {
  origin?: unknown;
  binding?: unknown;
}

const BINDING_FIELD = "attachment_binding";
const MAX_TRACKED_ITEMS = 2000;
const item_bindings = new Map<string, string>();

export function new_attachment_binding(): string {
  return array_to_base64(crypto.getRandomValues(new Uint8Array(16)));
}

export function attachment_binding_field(binding: string | undefined): {
  attachment_binding?: string;
} {
  return binding ? { [BINDING_FIELD]: binding } : {};
}

export function note_item_attachment_binding(
  mail_item_id: string | undefined,
  envelope: unknown,
): void {
  if (!mail_item_id) return;

  const value =
    envelope && typeof envelope === "object"
      ? (envelope as Record<string, unknown>)[BINDING_FIELD]
      : undefined;

  item_bindings.delete(mail_item_id);
  if (typeof value !== "string" || !value) return;

  item_bindings.set(mail_item_id, value);
  for (const oldest of item_bindings.keys()) {
    if (item_bindings.size <= MAX_TRACKED_ITEMS) break;
    item_bindings.delete(oldest);
  }
}

export function sent_attachment_fields(
  attachment: { client_generated?: boolean },
  sealing: SentAttachmentSealing,
): { origin: SentAttachmentOrigin; binding?: string } {
  if (sealing.origin) return { origin: sealing.origin };

  return attachment.client_generated && sealing.binding
    ? { origin: "own", binding: sealing.binding }
    : { origin: "attached" };
}

export function is_bound_own_meta(
  meta: BoundAttachmentMeta,
  shown_item_id: string,
): boolean {
  const expected = item_bindings.get(shown_item_id);

  return (
    meta.origin === "own" &&
    typeof meta.binding === "string" &&
    expected !== undefined &&
    meta.binding === expected
  );
}

export function reset_item_attachment_bindings(): void {
  item_bindings.clear();
}
