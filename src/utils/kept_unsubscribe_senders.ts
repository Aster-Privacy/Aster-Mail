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
export function normalize_kept_sender(email: string): string {
  return typeof email === "string" ? email.trim().toLowerCase() : "";
}

export function sanitize_kept_senders(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  const result: string[] = [];

  for (const item of value) {
    const key = normalize_kept_sender(item as string);

    if (key === "" || seen.has(key)) continue;
    seen.add(key);
    result.push(key);
  }

  return result;
}

export function is_sender_kept(
  kept: readonly string[] | undefined,
  email: string,
): boolean {
  const key = normalize_kept_sender(email);

  return key !== "" && (kept ?? []).some((k) => normalize_kept_sender(k) === key);
}

export function add_kept_sender(
  kept: readonly string[] | undefined,
  email: string,
): string[] {
  const current = sanitize_kept_senders(kept ?? []);
  const key = normalize_kept_sender(email);

  if (key === "" || current.includes(key)) return current;

  return [...current, key];
}
