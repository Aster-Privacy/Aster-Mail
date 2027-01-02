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
function create_flag() {
  let is_on = false;
  const listeners = new Set<() => void>();

  return {
    set(next: boolean): void {
      if (is_on === next) return;
      is_on = next;
      for (const listener of listeners) listener();
    },
    get: (): boolean => is_on,
    subscribe(listener: () => void): () => void {
      listeners.add(listener);

      return () => {
        listeners.delete(listener);
      };
    },
  };
}

const confirming = create_flag();
const welcome_open = create_flag();

export const set_checkout_confirming = confirming.set;
export const is_checkout_confirming = confirming.get;
export const subscribe_checkout_confirming = confirming.subscribe;

export const set_purchase_welcome_open = welcome_open.set;
export const is_purchase_welcome_open = welcome_open.get;
export const subscribe_purchase_welcome_open = welcome_open.subscribe;
