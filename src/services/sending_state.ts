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
import { get_active_translations } from "@/lib/i18n/translations";
import { ignore_error } from "@/lib/ignore_error";

export const SENDING_LIMITED_CODE = "SENDING_LIMITED";
export const SENDING_LIMITED_EVENT = "aster:sending-limited";
export const SENDING_RESTORED_EVENT = "aster:sending-restored";

const ACCOUNT_STATUS_PATH = "/core/v1/account/status";

export interface SendingState {
  limited: boolean;
  can_verify_by_upgrade: boolean;
}

export interface SendingStatusFields {
  sending_limited?: boolean;
  sending_limit_can_verify_by_upgrade?: boolean;
}

export interface SendingLimitedResponse {
  error: string;
  code: "FORBIDDEN";
  status: 403;
  server_code: typeof SENDING_LIMITED_CODE;
  details: { can_verify_by_upgrade: boolean };
}

const OPEN_STATE: SendingState = {
  limited: false,
  can_verify_by_upgrade: false,
};

let current: SendingState = OPEN_STATE;
let revision = 0;
let refresh_in_flight: Promise<void> | null = null;
let options_known = true;
const listeners = new Set<() => void>();

function commit(next: SendingState): void {
  if (
    next.limited === current.limited &&
    next.can_verify_by_upgrade === current.can_verify_by_upgrade
  ) {
    return;
  }

  current = next;
  for (const listener of listeners) listener();
}

export function get_sending_state(): SendingState {
  return current;
}

export function subscribe_sending_state(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

export function is_sending_limited(): boolean {
  return current.limited;
}

export function sending_limited_message(): string {
  return get_active_translations().errors.sending_limited;
}

export function is_sending_limited_text(
  text: string | null | undefined,
): boolean {
  if (!text) return false;
  const trimmed = text.trim();

  return (
    trimmed === SENDING_LIMITED_CODE || trimmed === sending_limited_message()
  );
}

export function announce_sending_limited(): void {
  if (typeof window === "undefined") return;

  if (!options_known && refresh_in_flight) {
    void refresh_in_flight.finally(() => {
      options_known = true;
      announce_sending_limited();
    });

    return;
  }

  window.dispatchEvent(new Event(SENDING_LIMITED_EVENT));
}

export function reset_sending_state(): void {
  revision += 1;
  refresh_in_flight = null;
  options_known = true;
  commit(OPEN_STATE);
}

export function apply_sending_status(status: SendingStatusFields): void {
  const limited = status.sending_limited === true;

  commit(
    limited
      ? {
          limited: true,
          can_verify_by_upgrade:
            status.sending_limit_can_verify_by_upgrade !== false,
        }
      : OPEN_STATE,
  );
}

async function load_sending_status(resume_held: boolean): Promise<void> {
  const started_at = revision;

  try {
    const { api_client } = await import("@/services/api/client");
    const response = await api_client.get<SendingStatusFields>(
      ACCOUNT_STATUS_PATH,
      { skip_cache: true },
    );

    if (started_at !== revision || response.error || !response.data) return;

    const was_limited = current.limited;

    apply_sending_status(response.data);

    if (was_limited && !current.limited && resume_held) {
      window.dispatchEvent(new Event(SENDING_RESTORED_EVENT));
    }
  } catch (caught) {
    ignore_error("services/sending_state:refresh", caught);
  }
}

function start_refresh(resume_held: boolean): Promise<void> {
  if (refresh_in_flight) return refresh_in_flight;

  const request = load_sending_status(resume_held).finally(() => {
    if (refresh_in_flight === request) refresh_in_flight = null;
  });

  refresh_in_flight = request;

  return request;
}

export function refresh_sending_state(): Promise<void> {
  return start_refresh(true);
}

export function note_sending_limited(
  details?: Record<string, unknown> | null,
): void {
  revision += 1;
  refresh_in_flight = null;
  options_known = Boolean(details) || current.limited;
  commit({
    limited: true,
    can_verify_by_upgrade: details
      ? details.can_verify_by_upgrade !== false
      : current.limited && current.can_verify_by_upgrade,
  });
  void start_refresh(false);
  announce_sending_limited();
}

export function block_if_sending_limited(): boolean {
  if (!current.limited) return false;

  announce_sending_limited();
  void refresh_sending_state();

  return true;
}

export function sending_limited_response(): SendingLimitedResponse {
  return {
    error: sending_limited_message(),
    code: "FORBIDDEN",
    status: 403,
    server_code: SENDING_LIMITED_CODE,
    details: { can_verify_by_upgrade: current.can_verify_by_upgrade },
  };
}
