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
import { ignore_error } from "@/lib/ignore_error";
import { owner_is_live } from "@/services/compose_owner";

export type RestoredComposeOutcome = "confirmed" | "abandoned";

export type RestoreOpenResult = "opened" | "focused" | "refused";

interface RestoredComposeTicket {
  report_open: (result: RestoreOpenResult) => void;
  settle: (outcome: RestoredComposeOutcome) => void;
}

const tickets = new Map<string, RestoredComposeTicket>();
const late_confirms = new Map<string, () => void>();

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

export function expire_restored_compose(
  key: string,
  ticket: RestoredComposeTicket,
  on_late_confirm: () => void,
): void {
  if (tickets.get(key) !== ticket) return;

  tickets.delete(key);
  late_confirms.set(key, on_late_confirm);
}

export function restored_compose_is_opening(key: string): boolean {
  return tickets.has(key);
}

export function restored_compose_ticket_count(): number {
  return tickets.size;
}

export function confirm_restored_compose(
  key: string | null | undefined,
  owner?: string | null,
): boolean {
  if (!key) return true;

  if (owner && !owner_is_live(owner)) {
    abandon_restored_compose(key);

    return false;
  }

  const ticket = tickets.get(key);

  if (ticket) {
    tickets.delete(key);
    ticket.settle("confirmed");

    return true;
  }

  const late = late_confirms.get(key);

  if (late) {
    late_confirms.delete(key);
    late();
  }

  return true;
}

export function abandon_restored_compose(key: string | null | undefined): void {
  if (!key) return;

  late_confirms.delete(key);

  const ticket = tickets.get(key);

  if (!ticket) return;

  tickets.delete(key);
  ticket.settle("abandoned");
}

const consumer_ready_listeners = new Set<() => void>();

export function on_undo_send_consumer_ready(listener: () => void): () => void {
  consumer_ready_listeners.add(listener);

  return () => {
    consumer_ready_listeners.delete(listener);
  };
}

export function announce_undo_send_consumer(): void {
  for (const listener of Array.from(consumer_ready_listeners)) {
    try {
      listener();
    } catch (caught) {
      ignore_error("hooks/restored_compose_tickets:announce", caught);
    }
  }
}
