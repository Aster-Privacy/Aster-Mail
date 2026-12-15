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
import type { OwnAddressStanding } from "@/services/crypto/own_address_lookup";

import { canonical_address_form } from "@/services/crypto/address_identity_entry";

export const own_address_stub = {
  fails: false,
  own: [] as string[],
  unknown: [] as string[],
};

export function reset_own_address_lookup(): void {
  own_address_stub.fails = false;
  own_address_stub.own = [];
  own_address_stub.unknown = [];
}

export async function own_address_standing(
  address: string,
): Promise<OwnAddressStanding> {
  const form = canonical_address_form(address);

  if (own_address_stub.fails) throw new Error("own address lookup failed");
  if (!form) return "other";

  const { own_address_forms } = await import("@/services/send_private_bcc");

  if ((await own_address_forms("")).has(form)) return "own";
  if (own_address_stub.own.includes(form)) return "own";

  return own_address_stub.unknown.includes(form) ? "unknown" : "other";
}

export async function own_address_repairable(
  address: string,
): Promise<boolean> {
  return (await own_address_standing(address)) === "own";
}
