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
export class RatchetLookupUnavailableError extends Error {
  constructor(message = "ratchet key lookup unavailable") {
    super(message);
    this.name = "RatchetLookupUnavailableError";
  }
}

export class RatchetArchiveUnavailableError extends RatchetLookupUnavailableError {
  constructor() {
    super("Earlier ratchet sessions could not be read or saved");
    this.name = "RatchetArchiveUnavailableError";
  }
}

interface LookupResponse {
  code?: string;
  status?: number;
}

const RETRYABLE_STATUSES = new Set([408, 425, 429]);

export function is_lookup_unsettled(response: LookupResponse): boolean {
  if (response.code === "NOT_FOUND" || response.status === 404) return false;
  if (response.code === "NETWORK_ERROR" || response.code === "TIMEOUT_ERROR") {
    return true;
  }

  const status = response.status;

  return (
    status === undefined || status >= 500 || RETRYABLE_STATUSES.has(status)
  );
}

export function settled_lookup_miss(response: LookupResponse): null {
  if (is_lookup_unsettled(response)) throw new RatchetLookupUnavailableError();

  return null;
}

export function null_unless_unavailable(err: unknown): null {
  if (err instanceof RatchetLookupUnavailableError) throw err;

  return null;
}
