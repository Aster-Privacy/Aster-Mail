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
import type { DomainOrder } from "@/services/api/domains";

import { list_domain_orders } from "@/services/api/domains";

let cached_orders: DomainOrder[] | null = null;
let cache_generation = 0;

export function read_domain_orders_cache(): DomainOrder[] | null {
  return cached_orders;
}

export function write_domain_orders_cache(orders: DomainOrder[]): void {
  cached_orders = orders;
}

export function clear_domain_orders_cache(): void {
  cached_orders = null;
  cache_generation += 1;
}

export async function fetch_domain_orders(): ReturnType<
  typeof list_domain_orders
> {
  const generation = cache_generation;
  const response = await list_domain_orders();

  if (response.data && generation === cache_generation) {
    cached_orders = response.data.orders;
  }

  return response;
}
