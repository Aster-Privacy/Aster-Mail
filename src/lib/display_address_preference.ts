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
import { useSyncExternalStore } from "react";

import { api_client } from "@/services/api/client";
import { ignore_error } from "@/lib/ignore_error";
import { get_active_translations } from "@/lib/i18n/translations";
import { show_toast } from "@/components/toast/simple_toast";
import {
  subscribe_tab_account,
  tab_scoped_storage_key,
} from "@/lib/tab_account";

const STORAGE_KEY = "aster_display_sender_id";
const ENTITLED_KEY = "aster_display_address_entitled";
const ENDPOINT = "/settings/v1/preferences/display-address";

export interface DisplayAddressState {
  display_sender_id: string | null;
  entitled: boolean;
}

interface DisplayAddressResponse {
  display_sender_id: string | null;
  entitled: boolean;
}

type Listener = (state: DisplayAddressState) => void;

const listeners: Set<Listener> = new Set();
const loaded_scopes: Set<string> = new Set();
let save_sequence = 0;

function read_local(): DisplayAddressState {
  try {
    return {
      display_sender_id: localStorage.getItem(
        tab_scoped_storage_key(STORAGE_KEY),
      ),
      entitled:
        localStorage.getItem(tab_scoped_storage_key(ENTITLED_KEY)) === "1",
    };
  } catch {
    return { display_sender_id: null, entitled: false };
  }
}

function write_local(state: DisplayAddressState): void {
  const id_key = tab_scoped_storage_key(STORAGE_KEY);
  const entitled_key = tab_scoped_storage_key(ENTITLED_KEY);

  try {
    if (state.display_sender_id === null) {
      localStorage.removeItem(id_key);
    } else {
      localStorage.setItem(id_key, state.display_sender_id);
    }
    if (state.entitled) {
      localStorage.setItem(entitled_key, "1");
    } else {
      localStorage.removeItem(entitled_key);
    }
  } catch (caught) {
    ignore_error("lib/display_address_preference:write_local", caught);
  }
}

function same_state(a: DisplayAddressState, b: DisplayAddressState): boolean {
  return (
    a.display_sender_id === b.display_sender_id && a.entitled === b.entitled
  );
}

function apply(next: DisplayAddressState): void {
  const current = read_local();

  write_local(next);
  if (same_state(current, next)) return;
  listeners.forEach((listener) => {
    try {
      listener(next);
    } catch (caught) {
      ignore_error("lib/display_address_preference:notify", caught);
    }
  });
}

export function get_display_address_state(): DisplayAddressState {
  return read_local();
}

export function get_display_sender_id(): string | null {
  const state = read_local();

  return state.entitled ? state.display_sender_id : null;
}

export function subscribe_display_address(listener: Listener): () => void {
  listeners.add(listener);
  const unsubscribe_tab = subscribe_tab_account(() => listener(read_local()));
  const on_storage = (event: StorageEvent) => {
    if (
      event.key !== null &&
      event.key !== tab_scoped_storage_key(STORAGE_KEY) &&
      event.key !== tab_scoped_storage_key(ENTITLED_KEY)
    ) {
      return;
    }
    listener(read_local());
  };

  window.addEventListener("storage", on_storage);

  return () => {
    listeners.delete(listener);
    unsubscribe_tab();
    window.removeEventListener("storage", on_storage);
  };
}

export function clear_display_address_local(): void {
  loaded_scopes.delete(tab_scoped_storage_key(STORAGE_KEY));
  apply({ display_sender_id: null, entitled: false });
}

export function is_display_address_loaded(): boolean {
  return loaded_scopes.has(tab_scoped_storage_key(STORAGE_KEY));
}

function mark_loaded(scope: string): void {
  const was_loaded = loaded_scopes.has(scope);

  loaded_scopes.add(scope);
  if (was_loaded) return;
  const state = read_local();

  listeners.forEach((listener) => {
    try {
      listener(state);
    } catch (caught) {
      ignore_error("lib/display_address_preference:notify_loaded", caught);
    }
  });
}

export function use_display_sender_id(): string | null {
  return useSyncExternalStore(
    subscribe_display_address,
    get_display_sender_id,
    () => null,
  );
}

export function use_display_address_state(): DisplayAddressState & {
  loaded: boolean;
} {
  const id = useSyncExternalStore(
    subscribe_display_address,
    () => read_local().display_sender_id,
    () => null,
  );
  const entitled = useSyncExternalStore(
    subscribe_display_address,
    () => read_local().entitled,
    () => false,
  );

  const loaded = useSyncExternalStore(
    subscribe_display_address,
    is_display_address_loaded,
    () => false,
  );

  return { display_sender_id: id, entitled, loaded };
}

export async function set_display_sender_id(
  id: string | null,
): Promise<boolean> {
  const previous = read_local();
  const scope = tab_scoped_storage_key(STORAGE_KEY);
  const sequence = ++save_sequence;
  const is_latest = () =>
    sequence === save_sequence && tab_scoped_storage_key(STORAGE_KEY) === scope;

  apply({ display_sender_id: id, entitled: previous.entitled });
  try {
    const response = await api_client.put<DisplayAddressResponse>(ENDPOINT, {
      display_sender_id: id,
    });

    if (response.error || !response.data) throw new Error("save failed");
    if (!is_latest()) return true;
    apply({
      display_sender_id: response.data.display_sender_id ?? null,
      entitled: response.data.entitled === true,
    });
    mark_loaded(scope);

    return true;
  } catch (caught) {
    ignore_error("lib/display_address_preference:set_display_sender_id", caught);
    if (is_latest() && read_local().display_sender_id === id) {
      apply(previous);
    }
    show_toast(get_active_translations().common.failed_to_save, "error");

    return false;
  }
}

export async function load_display_address_from_server(): Promise<boolean> {
  const scope = tab_scoped_storage_key(STORAGE_KEY);
  const sequence = save_sequence;

  try {
    const response = await api_client.get<DisplayAddressResponse>(ENDPOINT);

    if (response.error || !response.data) return false;
    if (tab_scoped_storage_key(STORAGE_KEY) !== scope) return true;
    if (sequence !== save_sequence) return true;
    apply({
      display_sender_id: response.data.display_sender_id ?? null,
      entitled: response.data.entitled === true,
    });
    mark_loaded(scope);

    return true;
  } catch (caught) {
    ignore_error(
      "lib/display_address_preference:load_display_address_from_server",
      caught,
    );

    return false;
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("astermail:authenticated", () => {
    load_display_address_from_server();
  });
}
