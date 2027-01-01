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
import { LINK_SECRET_BYTES } from "@/lib/crypto/device_link_proof";
import { base64url_decode } from "@/lib/crypto/device_envelope";
import {
  safe_session_get,
  safe_session_remove,
  safe_session_set,
} from "@/lib/safe_storage";

const COMMITMENT_KEY = "aster_link_device_commitment";
const COMMITMENT_PARAM = "v";
const LINK_SECRET_KEY = "aster_link_device_secret";
const LINK_SECRET_PARAM = "s";
const LINK_SECRET_PATTERN = /^[A-Za-z0-9_-]{43}$/;
const COMMITMENT_TTL_MS = 30 * 60 * 1000;
const FINGERPRINT_HEX_LENGTH = 20;
const FINGERPRINT_PATTERN = /^[0-9A-F]{4}( [0-9A-F]{4}){4}$/;

interface stored_commitment {
  fingerprint: string;
  stored_at: number;
}

interface stored_link_secret extends stored_commitment {
  secret: string;
}

function grouped(hex: string): string {
  return hex.match(/.{1,4}/g)?.join(" ") ?? "";
}

export function format_fingerprint_input(raw: string): string {
  return grouped(
    raw
      .replace(/[^0-9a-fA-F]/g, "")
      .toUpperCase()
      .slice(0, FINGERPRINT_HEX_LENGTH),
  );
}

export function normalize_fingerprint(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > 64) return null;
  if (/[^0-9a-fA-F\s-]/.test(raw)) return null;

  const hex = raw.replace(/[\s-]/g, "").toUpperCase();

  if (hex.length !== FINGERPRINT_HEX_LENGTH) return null;

  return grouped(hex);
}

export function is_device_fingerprint(value: unknown): value is string {
  return typeof value === "string" && FINGERPRINT_PATTERN.test(value);
}

function is_link_secret(value: unknown): value is string {
  return typeof value === "string" && LINK_SECRET_PATTERN.test(value);
}

export function link_device_url(
  base_url: string,
  fingerprint: string,
  link_secret?: string | null,
): string {
  const normalized = normalize_fingerprint(fingerprint);

  if (!normalized) throw new Error("fingerprint_required");

  const url = `${base_url}#${COMMITMENT_PARAM}=${normalized.replace(/ /g, "")}`;

  return is_link_secret(link_secret)
    ? `${url}&${LINK_SECRET_PARAM}=${link_secret}`
    : url;
}

function is_link_device_page(): boolean {
  return /\/link-device\/?$/.test(window.location.pathname);
}

function strip_fragment(): void {
  try {
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  } catch {
    window.location.hash = "";
  }
}

export function capture_link_commitment(is_document_load = false): void {
  if (typeof window === "undefined") return;
  if (!is_link_device_page()) return;

  const hash = window.location.hash;

  if (hash.length < 2) {
    if (is_document_load) clear_link_commitment();

    return;
  }

  const params = new URLSearchParams(hash.slice(1));
  const fingerprint = normalize_fingerprint(params.get(COMMITMENT_PARAM));

  strip_fragment();

  if (!fingerprint) {
    clear_link_commitment();

    return;
  }

  keep_link_secret(fingerprint, params.get(LINK_SECRET_PARAM));

  const value: stored_commitment = { fingerprint, stored_at: Date.now() };

  safe_session_set(COMMITMENT_KEY, JSON.stringify(value));
}

function stored_link_secret_for(fingerprint: string): string | null {
  const raw = safe_session_get(LINK_SECRET_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<stored_link_secret> | null;
    const age = Date.now() - Number(parsed?.stored_at);

    if (
      parsed &&
      is_link_secret(parsed.secret) &&
      parsed.fingerprint === fingerprint &&
      age >= 0 &&
      age <= COMMITMENT_TTL_MS
    ) {
      return parsed.secret;
    }
  } catch {
    return null;
  }

  return null;
}

function keep_link_secret(fingerprint: string, secret: string | null): void {
  if (is_link_secret(secret)) {
    const value: stored_link_secret = {
      fingerprint,
      secret,
      stored_at: Date.now(),
    };

    safe_session_set(LINK_SECRET_KEY, JSON.stringify(value));

    return;
  }
  if (!stored_link_secret_for(fingerprint)) safe_session_remove(LINK_SECRET_KEY);
}

export function clear_link_secret(): void {
  safe_session_remove(LINK_SECRET_KEY);
}

export function read_link_secret(
  fingerprint: string | null,
): Uint8Array | null {
  const encoded = fingerprint ? stored_link_secret_for(fingerprint) : null;
  const secret = encoded ? base64url_decode(encoded) : null;

  return secret?.length === LINK_SECRET_BYTES ? secret : null;
}

export function link_commitment_fragment(): string {
  const fingerprint = read_link_commitment();

  if (!fingerprint) return "";

  return `#${COMMITMENT_PARAM}=${fingerprint.replace(/ /g, "")}`;
}

export function read_link_commitment(): string | null {
  const raw = safe_session_get(COMMITMENT_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<stored_commitment> | null;
    const age = Date.now() - Number(parsed?.stored_at);

    if (
      parsed &&
      is_device_fingerprint(parsed.fingerprint) &&
      age >= 0 &&
      age <= COMMITMENT_TTL_MS
    ) {
      return parsed.fingerprint;
    }
  } catch {
    safe_session_remove(COMMITMENT_KEY);

    return null;
  }

  safe_session_remove(COMMITMENT_KEY);

  return null;
}

export function clear_link_commitment(): void {
  safe_session_remove(COMMITMENT_KEY);
  safe_session_remove(LINK_SECRET_KEY);
}

const PENDING_CODE_KEY = "aster_link_device_pending_code";
const PENDING_CODE_TTL_MS = 10 * 60 * 1000;
const PENDING_CODE_PATTERN = /^[A-Z0-9]{8}$/;

interface stored_pending_code {
  code: string;
  stored_at: number;
}

export function remember_pending_link_code(raw: string): void {
  const code = raw.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

  if (!PENDING_CODE_PATTERN.test(code)) return;

  const value: stored_pending_code = { code, stored_at: Date.now() };

  safe_session_set(PENDING_CODE_KEY, JSON.stringify(value));
}

export function take_pending_link_code(): string | null {
  const raw = safe_session_get(PENDING_CODE_KEY);

  safe_session_remove(PENDING_CODE_KEY);

  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<stored_pending_code> | null;
    const age = Date.now() - Number(parsed?.stored_at);

    if (
      parsed &&
      typeof parsed.code === "string" &&
      PENDING_CODE_PATTERN.test(parsed.code) &&
      age >= 0 &&
      age <= PENDING_CODE_TTL_MS
    ) {
      return parsed.code;
    }
  } catch {
    return null;
  }

  return null;
}

export function clear_pending_link_code(): void {
  safe_session_remove(PENDING_CODE_KEY);
}
