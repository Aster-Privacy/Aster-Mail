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
import { drop_expired_entries, trim_map_to_size } from "@/lib/bounded_map";

let shared_generation = 0;

export function invalidate_sender_lookups(): void {
  shared_generation += 1;
}

export interface LookupResult<T> {
  value: T;
  failed: boolean;
}

interface CachedLookup<T> {
  value: T;
  timestamp: number;
  ttl_ms: number;
}

export class PeerLookupCache<T> {
  private readonly entries = new Map<string, CachedLookup<T>>();
  private readonly flights = new Map<string, Promise<T>>();
  private readonly peer_epochs = new Map<string, number>();
  private epoch = 0;
  private seen_shared = shared_generation;

  constructor(
    private readonly ttl_ms: number,
    private readonly failed_ttl_ms: number,
    private readonly max_entries: number,
  ) {}

  get(peer: string, fetch: () => Promise<LookupResult<T>>): Promise<T> {
    if (this.seen_shared !== shared_generation) this.clear();

    const cached = this.entries.get(peer);
    const age = cached ? Date.now() - cached.timestamp : -1;

    if (cached && age >= 0 && age < cached.ttl_ms)
      return Promise.resolve(cached.value);

    const pending = this.flights.get(peer);

    if (pending) return pending;

    const stamp = this.stamp(peer);
    const flight: Promise<T> = fetch()
      .then(({ value, failed }) => {
        if (stamp === this.stamp(peer)) this.store(peer, value, failed);

        return value;
      })
      .finally(() => {
        if (this.flights.get(peer) === flight) this.flights.delete(peer);
      });

    this.flights.set(peer, flight);

    return flight;
  }

  forget(peer: string): void {
    this.peer_epochs.set(peer, (this.peer_epochs.get(peer) ?? 0) + 1);
    if (this.peer_epochs.size > this.max_entries) {
      this.epoch += 1;
      this.peer_epochs.clear();
    }
    this.entries.delete(peer);
    this.flights.delete(peer);
  }

  clear(): void {
    this.seen_shared = shared_generation;
    this.epoch += 1;
    this.peer_epochs.clear();
    this.entries.clear();
    this.flights.clear();
  }

  private stamp(peer: string): string {
    return `${this.epoch}:${this.peer_epochs.get(peer) ?? 0}`;
  }

  private store(peer: string, value: T, failed: boolean): void {
    const ttl_ms = failed ? this.failed_ttl_ms : this.ttl_ms;

    this.entries.set(peer, { value, timestamp: Date.now(), ttl_ms });
    if (this.entries.size > this.max_entries) {
      drop_expired_entries(this.entries, this.ttl_ms);
      trim_map_to_size(this.entries, this.max_entries);
    }
  }
}
