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
import { safe_session_remove } from "@/lib/safe_storage";

export const CART_KEY = "alias_domains_purchase_cart";
export const CHECKOUT_KEY = "alias_domains_purchase_checkout";
export const QUERY_KEY = "alias_domains_purchase_query";

export function clear_purchase_storage(): void {
  safe_session_remove(CART_KEY);
  safe_session_remove(CHECKOUT_KEY);
  safe_session_remove(QUERY_KEY);
}
