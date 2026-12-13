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
import { sha256 } from "@noble/hashes/sha2.js";

import {
  forget_verified_message_sender_identity,
  get_message_sender_identity,
  type SenderIdentityStatus,
} from "@/services/crypto/ratchet_verification_status";

interface SenderIdentityBinding {
  sender: string;
  digest: string;
}

const MAX_BINDINGS = 512;
const bindings = new Map<string, SenderIdentityBinding>();
const text_encoder = new TextEncoder();

function normalize_sender(sender: string | null | undefined): string {
  return (sender ?? "").trim().toLowerCase();
}

export function sender_identity_digest(
  raw_body: string | null | undefined,
): string | undefined {
  if (!raw_body?.startsWith("{")) return undefined;

  return Array.from(sha256(text_encoder.encode(raw_body)), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

export function forget_message_sender_identity(
  message_id: string | undefined,
): void {
  if (!message_id) return;

  bindings.delete(message_id);
  forget_verified_message_sender_identity(message_id);
}

export function bind_message_sender_identity(
  message_id: string | undefined,
  sender: string | null | undefined,
  raw_body: string | null | undefined,
): SenderIdentityBinding | undefined {
  if (!message_id) return undefined;

  const digest = sender_identity_digest(raw_body);

  if (!digest) {
    forget_message_sender_identity(message_id);

    return undefined;
  }

  const next = { sender: normalize_sender(sender), digest };
  const current = bindings.get(message_id);

  if (current?.sender !== next.sender || current.digest !== next.digest) {
    forget_verified_message_sender_identity(message_id);
  }

  bindings.delete(message_id);
  bindings.set(message_id, next);
  while (bindings.size > MAX_BINDINGS) {
    const oldest = bindings.keys().next();

    if (oldest.done) break;
    bindings.delete(oldest.value);
  }

  return next;
}

export function confirm_message_sender_binding(
  message_id: string | undefined,
  binding: SenderIdentityBinding | undefined,
): void {
  if (!message_id) return;

  const current = bindings.get(message_id);

  if (
    !binding ||
    current?.sender !== binding.sender ||
    current.digest !== binding.digest
  ) {
    forget_verified_message_sender_identity(message_id);
  }
}

export async function with_sender_binding<T>(
  message_id: string | undefined,
  sender: string | null | undefined,
  raw_body: string | null | undefined,
  run: () => Promise<T>,
): Promise<T> {
  const binding = bind_message_sender_identity(message_id, sender, raw_body);

  try {
    return await run();
  } finally {
    confirm_message_sender_binding(message_id, binding);
  }
}

export async function forget_sender_identity_on_failure<T>(
  message_id: string | undefined,
  run: () => Promise<T>,
): Promise<T> {
  try {
    return await run();
  } catch (caught) {
    forget_message_sender_identity(message_id);
    throw caught;
  }
}

export interface BoundIdentitySource {
  id?: unknown;
  sender_email?: string | null;
  sender?: { email?: string | null } | string | null;
  sender_identity_digest?: string;
}

function source_sender(source: BoundIdentitySource): string {
  if (source.sender_email) return normalize_sender(source.sender_email);
  if (source.sender && typeof source.sender === "object") {
    return normalize_sender(source.sender.email);
  }

  return "";
}

export function bound_sender_identity(
  source: BoundIdentitySource | null | undefined,
): SenderIdentityStatus | null {
  if (!source || typeof source.id !== "string" || !source.id) return null;

  const status = get_message_sender_identity(source.id);

  if (status !== "verified") return status;

  const binding = bindings.get(source.id);
  const sender = source_sender(source);

  return binding &&
    sender &&
    binding.sender === sender &&
    binding.digest === source.sender_identity_digest
    ? "verified"
    : "unverified";
}

export function clear_sender_identity_bindings(): void {
  bindings.clear();
}
