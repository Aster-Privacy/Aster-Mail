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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";
import type { TurnstileWidgetRef } from "@/components/auth/turnstile_widget";

import { useEffect, useRef, useState } from "react";

import { TURNSTILE_SITE_KEY } from "@/components/auth/turnstile_widget";
import {
  check_alias_availability,
  create_aliases,
} from "@/services/api/aliases/crud";
import { clear_twin_address_cache } from "@/components/settings/aliases/use_twin_address";
import { show_toast } from "@/components/toast/simple_toast";
import { alias_candidates } from "@/lib/onboarding/address_suggestions";

const FREE_ALIAS_LIMIT = 5;

const loaded_suggestions = new Map<string, string[]>();
const loading_suggestions = new Map<string, Promise<string[]>>();

const first_free = async (options: string[], domain: string) => {
  for (const local_part of options) {
    const response = await check_alias_availability(local_part, domain);

    if (response.data?.available) return `${local_part}@${domain}`;
  }

  return null;
};

export function load_alias_suggestions(
  name: string,
  domain: string,
): Promise<string[]> {
  const key = `${name}\n${domain}`;
  const running = loading_suggestions.get(key);

  if (running) return running;
  const request = Promise.all(
    alias_candidates(name).map((options) => first_free(options, domain)),
  )
    .then((found) => {
      const free = found.filter((address) => address !== null);

      if (free.length > 0) loaded_suggestions.set(key, free);
      else loading_suggestions.delete(key);

      return free;
    })
    .catch(() => {
      loading_suggestions.delete(key);

      return [];
    });

  loading_suggestions.set(key, request);

  return request;
}

export interface AliasDraft {
  suggested: string[];
  own: string[];
  chosen: string[];
}

const ALIAS_ADDRESS = /^[a-z0-9.]{1,64}@[a-z0-9.-]{1,255}$/;
const MAX_DRAFT_ALIASES = 20;

const to_addresses = (value: unknown): string[] =>
  Array.isArray(value)
    ? value
        .filter(
          (item): item is string =>
            typeof item === "string" && ALIAS_ADDRESS.test(item),
        )
        .slice(0, MAX_DRAFT_ALIASES)
    : [];

export function read_alias_draft(value: unknown): AliasDraft {
  const draft = value as Partial<Record<keyof AliasDraft, unknown>> | undefined;

  return {
    suggested: to_addresses(draft?.suggested),
    own: to_addresses(draft?.own),
    chosen: to_addresses(draft?.chosen).slice(0, FREE_ALIAS_LIMIT),
  };
}

export function use_alias_chips(
  reg: UseRegistrationReturn,
  restored?: AliasDraft,
) {
  const name = reg.display_name || reg.username;
  const domain = reg.email_domain;
  const [suggested, set_suggested] = useState<string[] | null>(
    () =>
      loaded_suggestions.get(`${name}\n${domain}`) ??
      (restored?.suggested.length ? restored.suggested : null),
  );
  const [own, set_own] = useState<string[]>(restored?.own ?? []);
  const is_restored_ref = useRef(!!restored?.suggested.length);
  const [chosen, set_chosen] = useState<string[]>(restored?.chosen ?? []);
  const [error, set_error] = useState("");
  const token_ref = useRef<string | null>(null);
  const turnstile_ref = useRef<TurnstileWidgetRef>(null);
  const saved = reg.added_addresses.filter(Boolean);
  const shown = [...new Set([...saved, ...chosen])];

  useEffect(() => {
    if (is_restored_ref.current) return;
    let active = true;

    void load_alias_suggestions(name, domain).then((found) => {
      if (active) set_suggested(found);
    });

    return () => {
      active = false;
    };
  }, [name, domain]);

  const take_token = async () => {
    if (!TURNSTILE_SITE_KEY) return undefined;
    const ready = token_ref.current;

    token_ref.current = null;

    return ready || (await turnstile_ref.current?.refresh()) || undefined;
  };

  const has_room = () => {
    if (shown.length < FREE_ALIAS_LIMIT) return true;
    set_error(reg.t("common.alias_limit_reached"));

    return false;
  };

  const toggle = (address: string) => {
    set_error("");
    if (saved.includes(address)) return;
    if (chosen.includes(address)) {
      set_chosen(chosen.filter((item) => item !== address));
    } else if (has_room()) {
      set_chosen([...chosen, address]);
    }
  };

  const add_own = async (local_part: string, own_domain: string) => {
    const address = `${local_part}@${own_domain}`;

    set_error("");
    if (shown.includes(address)) return true;
    if (!has_room()) return false;
    const response = await check_alias_availability(
      local_part,
      own_domain,
    ).catch(() => null);

    if (!response?.data) {
      set_error(response?.error ?? reg.t("settings.alias_create_failed"));

      return false;
    }
    if (!response.data.available) {
      set_error(reg.t("auth.setup_alias_taken"));

      return false;
    }
    set_own((current) => [...new Set([...current, address])]);
    set_chosen((current) => [...new Set([...current, address])]);

    return true;
  };

  const create = async (addresses: string[], token: string | undefined) => {
    const response = await create_aliases(addresses, token).catch(() => null);

    clear_twin_address_cache();
    if (!response?.data || response.error || response.data.failed > 0) {
      show_toast(
        response?.error ?? reg.t("settings.alias_create_failed"),
        "error",
      );

      return;
    }
    reg.set_added_addresses((current) => [
      ...new Set([...current.filter(Boolean), ...addresses]),
    ]);
  };

  const save = async (extra: string[] = []) => {
    const waiting = [...new Set([...chosen, ...extra])].filter(
      (address) => !saved.includes(address),
    );

    if (waiting.length === 0) return;
    const token = await take_token();

    void create(waiting, token);
  };

  return {
    draft: { suggested: suggested ?? [], own, chosen } satisfies AliasDraft,
    addresses: [...new Set([...(suggested ?? []), ...own, ...saved])],
    is_loading: suggested === null,
    saved,
    shown,
    limit: FREE_ALIAS_LIMIT,
    error,
    clear_error: () => set_error(""),
    toggle,
    add_own,
    save,
    turnstile_ref,
    set_token: (token: string | null) => {
      token_ref.current = token;
    },
  };
}
