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
import { fetch_member_public_key } from "./crypto/shared_mailbox";
import { confirm_unconfirmed_keys } from "./key_trust_consent";
import { owner_key_pinned_before_send } from "./send_queue_recipients";
import {
  find_unconfirmed_contacts,
  find_unsaved_contacts,
  is_first_contact,
} from "./unconfirmed_recipient_keys";

import { get_active_translations } from "@/lib/i18n/translations";

export class MemberKeyUnconfirmedError extends Error {
  constructor() {
    super(get_active_translations().shared_mailboxes.member_key_unconfirmed);
    this.name = "MemberKeyUnconfirmedError";
  }
}

async function confirm_keys(emails: string[]): Promise<boolean> {
  const result = await confirm_unconfirmed_keys(emails);

  if (result === "unavailable") throw new MemberKeyUnconfirmedError();

  return result === "trusted";
}

export async function confirm_member_keys(emails: string[]): Promise<boolean> {
  return confirm_keys(await find_unconfirmed_contacts(emails, ""));
}

export async function confirm_renewal_keys(emails: string[]): Promise<boolean> {
  return confirm_keys(await find_unsaved_contacts(emails));
}

export async function fetch_confirmed_member_key(
  username: string,
  email: string,
): Promise<string> {
  const first_contact = await is_first_contact(email);
  const public_key = await fetch_member_public_key(username, email);

  if (!first_contact && !(await owner_key_pinned_before_send(email))) {
    throw new MemberKeyUnconfirmedError();
  }

  return public_key;
}

export async function fetch_saved_member_key(
  username: string,
  email: string,
): Promise<string> {
  if (!(await owner_key_pinned_before_send(email))) {
    throw new MemberKeyUnconfirmedError();
  }

  return fetch_member_public_key(username, email);
}
