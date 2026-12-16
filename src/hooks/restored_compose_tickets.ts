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
export type RestoredComposeOutcome = "confirmed" | "abandoned";

interface RestoredComposeTicket {
  mark_opening: () => void;
  settle: (outcome: RestoredComposeOutcome) => void;
}

const tickets = new Map<string, RestoredComposeTicket>();

export function register_restored_compose(
  key: string,
  ticket: RestoredComposeTicket,
): void {
  tickets.set(key, ticket);
}

export function release_restored_compose(
  key: string,
  ticket: RestoredComposeTicket,
): void {
  if (tickets.get(key) === ticket) tickets.delete(key);
}

export function restored_compose_is_opening(key: string): boolean {
  return tickets.has(key);
}

function settle_restored_compose(
  key: string | null | undefined,
  outcome: RestoredComposeOutcome,
): void {
  if (!key) return;

  const ticket = tickets.get(key);

  if (!ticket) return;

  tickets.delete(key);
  if (outcome === "confirmed") ticket.mark_opening();
  ticket.settle(outcome);
}

export function confirm_restored_compose(key: string | null | undefined): void {
  settle_restored_compose(key, "confirmed");
}

export function abandon_restored_compose(key: string | null | undefined): void {
  settle_restored_compose(key, "abandoned");
}
