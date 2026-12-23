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
import { same_address_ignoring_dots } from "@/utils/address_dots";

interface SignInAnswer {
  code?: string;
  status?: number;
  server_code?: string;
}

export function order_sign_in_domains<D extends string>(
  username: string,
  domains: readonly D[],
  device_addresses: readonly string[],
): D[] {
  const rank = (domain: D) => {
    const index = device_addresses.findIndex((address) =>
      same_address_ignoring_dots(address, `${username}@${domain}`),
    );

    return index === -1 ? device_addresses.length : index;
  };

  return [...domains].sort((left, right) => rank(left) - rank(right));
}

export function create_sign_in_group(
  address_count: number,
): string | undefined {
  if (address_count < 2) return undefined;
  if (typeof crypto.randomUUID !== "function") return undefined;

  return crypto.randomUUID();
}

export function is_rate_limited_answer(answer: SignInAnswer): boolean {
  if (answer.server_code?.startsWith("GUARD_")) return false;

  return answer.code === "RATE_LIMIT_EXCEEDED" || answer.status === 429;
}
