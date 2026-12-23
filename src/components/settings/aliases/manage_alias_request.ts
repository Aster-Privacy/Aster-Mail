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
export const OPEN_ALIAS_SETTINGS_EVENT = "astermail:open-alias-settings";

const PENDING_REQUEST_TTL_MS = 10_000;

let pending_request: { alias_id: string; requested_at: number } | null = null;

export function request_alias_settings(alias_id: string): void {
  pending_request = { alias_id, requested_at: Date.now() };
}

export function dispatch_alias_settings_request(): void {
  window.dispatchEvent(new CustomEvent(OPEN_ALIAS_SETTINGS_EVENT));
}

export function consume_alias_settings_request(): string | null {
  const request = pending_request;

  pending_request = null;

  if (!request) return null;

  return Date.now() - request.requested_at <= PENDING_REQUEST_TTL_MS
    ? request.alias_id
    : null;
}
