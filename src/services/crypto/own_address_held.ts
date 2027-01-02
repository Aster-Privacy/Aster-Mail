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
  domain_of_form,
  is_built_in_domain,
  own_address_form,
  own_domain_form,
} from "./own_address_form";

interface HeldOwnList {
  forms: Set<string>;
  readable: boolean;
}

const LIST_RETRY_DELAYS_MS = [150, 450];
const LIST_RETRY_PAUSE_MS = 15 * 1000;
const DOMAINS_RETRY_DELAY_MS = 300;

let skip_list_retries_until = 0;
let last_domains: { account_id: string; domains: string[] } | null = null;

export function forget_held_own_list(): void {
  skip_list_retries_until = 0;
  last_domains = null;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function current_account_id(): Promise<string | null> {
  const { get_current_account_id } = await import("@/services/account_manager");

  return get_current_account_id().catch(() => null);
}

async function read_held_own_list(): Promise<HeldOwnList> {
  const unread = { forms: new Set<string>(), readable: false };

  try {
    const account_id = await current_account_id();

    if (!account_id) return unread;

    const { held_own_address_forms } = await import("./own_address_lookup");
    const { remembered_own_addresses } = await import("./own_address_memory");
    const { is_buried_own_address, is_doubted_own_address } =
      await import("./own_address_tombstones");
    const held = await held_own_address_forms();
    const remembered = await remembered_own_addresses(account_id);

    if ((await current_account_id()) !== account_id) return unread;

    return {
      forms: new Set(
        [...held, ...(remembered ?? [])].filter(
          (form) =>
            !is_buried_own_address(account_id, form) &&
            !is_doubted_own_address(account_id, form),
        ),
      ),
      readable: remembered !== null,
    };
  } catch {
    return unread;
  }
}

export async function held_own_forms(): Promise<Set<string>> {
  return (await read_held_own_list()).forms;
}

async function request_domains(): Promise<string[] | null> {
  try {
    const { list_domains } = await import("@/services/api/domains");
    const domains = (await list_domains()).data?.domains;

    return (
      domains?.map(({ domain_name }) => own_domain_form(domain_name)) ?? null
    );
  } catch {
    return null;
  }
}

async function own_domains(): Promise<string[]> {
  const account_id = await current_account_id();
  let domains = await request_domains();

  if (!domains) {
    await wait(DOMAINS_RETRY_DELAY_MS);
    domains = await request_domains();
  }

  if ((await current_account_id()) === account_id) {
    if (domains && account_id) last_domains = { account_id, domains };
    if (domains) return domains;
    if (last_domains && last_domains.account_id === account_id) {
      return last_domains.domains;
    }
  }

  throw new Error("own address list unavailable");
}

async function could_be_own_domain(
  domain: string,
  forms: Set<string>,
): Promise<boolean> {
  if (is_built_in_domain(domain)) return true;
  if ([...forms].some((form) => domain_of_form(form) === domain)) return true;

  return (await own_domains()).includes(domain);
}

export async function may_be_own_address(address: string): Promise<boolean> {
  const form = own_address_form(address);

  if (!form) return false;

  let list = await read_held_own_list();

  if (Date.now() >= skip_list_retries_until) {
    for (const delay of LIST_RETRY_DELAYS_MS) {
      if (list.readable || list.forms.has(form)) break;
      await wait(delay);
      list = await read_held_own_list();
    }
    if (!list.readable && !list.forms.has(form)) {
      skip_list_retries_until = Date.now() + LIST_RETRY_PAUSE_MS;
    }
  }

  if (list.readable) skip_list_retries_until = 0;
  if (list.forms.has(form)) return true;

  return (
    !list.readable && could_be_own_domain(domain_of_form(form), list.forms)
  );
}
