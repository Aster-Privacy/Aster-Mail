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
import {
  delete_contact_entry,
  open_contact_as,
  read_contact_entry,
  write_contact_entry,
  type ContactSlot,
} from "./contact_entries";
import { may_be_own_address } from "./own_address_held";
import { read_sender_history } from "./ratchet_identity_pin";
import {
  is_settled,
  load_identity_pin,
  load_owner_pin,
  settled_value,
} from "./ratchet_pin_records";
import { EXTERNAL_ROUTE_PREFIX } from "./storage_key_names";

function open_hosted(address: string): Promise<ContactSlot> {
  return open_contact_as(address, "hosted");
}

async function has_hosted_owner_key(hosted: ContactSlot): Promise<boolean> {
  const owner = await load_owner_pin(
    await open_contact_as(hosted.contact.id, "external"),
  );

  return !is_settled(owner) || settled_value(owner)?.hosted === true;
}

async function has_end_to_end_record(hosted: ContactSlot): Promise<boolean> {
  return (
    (await load_identity_pin(hosted)).state !== "absent" ||
    (await read_sender_history(hosted)).state !== "absent" ||
    (await has_hosted_owner_key(hosted))
  );
}

async function has_accepted_route(hosted: ContactSlot): Promise<boolean> {
  const accepted = await read_contact_entry<unknown>(
    EXTERNAL_ROUTE_PREFIX,
    hosted,
    () => true,
  );

  return accepted.state === "found";
}

export async function is_external_route_accepted(
  address: string,
): Promise<boolean> {
  return has_accepted_route(await open_hosted(address));
}

export async function is_external_route_blocked(
  address: string,
): Promise<boolean> {
  const hosted = await open_hosted(address);
  const recorded = await has_end_to_end_record(hosted);

  if (await has_accepted_route(hosted)) return false;

  return recorded || may_be_own_address(address);
}

export async function accept_external_route(address: string): Promise<void> {
  await write_contact_entry(EXTERNAL_ROUTE_PREFIX, await open_hosted(address), {
    accepted_at: Date.now(),
  });
}

export async function forget_external_route(address: string): Promise<void> {
  await delete_contact_entry(EXTERNAL_ROUTE_PREFIX, await open_hosted(address));
}
