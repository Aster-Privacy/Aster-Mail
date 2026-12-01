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

export interface MailOrigin {
  is_external?: boolean;
  item_type?: string;
}

export interface ResolvedPgpEvidence {
  decrypted: boolean;
  verified: boolean;
}

export function is_internal_received(origin: MailOrigin | undefined): boolean {
  return origin?.is_external === false && origin.item_type === "received";
}

export function pgp_body_end_to_end(
  resolved: ResolvedPgpEvidence,
  origin: MailOrigin | undefined,
): boolean {
  return (
    resolved.decrypted && (resolved.verified || !is_internal_received(origin))
  );
}
