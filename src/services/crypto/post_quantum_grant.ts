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
export interface PostQuantumGrant {
  readonly epoch: string;
  readonly recipients: readonly string[];
  readonly identities: Readonly<Record<string, string>>;
  readonly unchecked: Readonly<Record<string, string>>;
}

function fresh_epoch(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

let current_epoch = fresh_epoch();

export function revoke_post_quantum_grants(): void {
  current_epoch = fresh_epoch();
}

export function issue_post_quantum_grant(
  recipients: string[],
  identities: Record<string, string>,
  unchecked: Record<string, string> = {},
): PostQuantumGrant {
  const peers = recipients.map((r) => r.toLowerCase());
  const bound: Record<string, string> = {};

  for (const peer of peers) {
    if (identities[peer]) bound[peer] = identities[peer];
  }

  return Object.freeze({
    epoch: current_epoch,
    recipients: Object.freeze(peers),
    identities: Object.freeze(bound),
    unchecked: Object.freeze({ ...unchecked }),
  });
}

export function is_grant_current(
  grant: PostQuantumGrant | undefined,
): grant is PostQuantumGrant {
  return !!grant && grant.epoch === current_epoch;
}

export function grant_covers(
  grant: PostQuantumGrant | undefined,
  recipient: string,
): boolean {
  return (
    is_grant_current(grant) &&
    grant.recipients.includes(recipient.toLowerCase())
  );
}

export function unchecked_allowance(
  grant: PostQuantumGrant | undefined,
  recipient: string,
): string | undefined {
  return is_grant_current(grant)
    ? grant.unchecked[recipient.toLowerCase()]
    : undefined;
}
