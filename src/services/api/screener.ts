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
import type { BlockMode } from "./blocked_senders";

import { api_client, type ApiResponse } from "./client";
import { encrypt_block_data, generate_sender_token } from "./blocked_senders";

import { get_vault_account_epoch } from "@/services/crypto/memory_key_store";
import {
  normalize_block_target,
  sha256_hex,
} from "@/services/blocking/block_target";

export type ScreenerScope = "address" | "domain";
export type ScreenerUndecided = "keep" | "delete_30" | "delete_90";
export type ScreenerDecisionKind = "let_in" | "block";

export interface ScreenerSettings {
  enabled: boolean;
  screen_all_addresses: boolean;
  address_ids: string[];
  undecided: ScreenerUndecided;
  notify: boolean;
  bypass: {
    contacts: boolean;
    sent_to: boolean;
    replies: boolean;
    allowlist: boolean;
  };
}

export interface HeldSenderWire {
  id: string;
  address: string;
  item_ids: string[];
  count: number;
  first_held_at: string;
  latest_at: string;
  delivered_to: string | null;
}

export interface ScreenerDecisionWire {
  id: string;
  kind: ScreenerDecisionKind;
  mode: BlockMode | null;
  is_domain: boolean;
  encrypted_sender: string;
  sender_nonce: string;
  integrity_hash: string;
  decided_at: string;
}

export interface ScreenerDecisionPage {
  decisions: ScreenerDecisionWire[];
  next_cursor: string | null;
}

export interface ScreenerDecisionResult {
  decision_id: string;
  moved: number;
}

export type ScreenerResult<T> =
  | { status: "ok"; data: T }
  | { status: "unsupported" }
  | { status: "error"; message: string };

const BASE = "/mail/v1/screener";

function to_result<T>(response: ApiResponse<T>): ScreenerResult<T> {
  if (response.status === 404) return { status: "unsupported" };
  if (response.error || response.data === undefined) {
    return { status: "error", message: response.error ?? "" };
  }

  return { status: "ok", data: response.data };
}

async function run<T>(
  request: () => Promise<ApiResponse<T>>,
): Promise<ScreenerResult<T>> {
  try {
    return to_result(await request());
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "",
    };
  }
}

function segment(id: string): string {
  return encodeURIComponent(id);
}

export function get_screener_settings(): Promise<
  ScreenerResult<ScreenerSettings>
> {
  if (import.meta.env.VITE_SCREENER_LIVE !== "true") {
    return Promise.resolve({ status: "unsupported" });
  }

  return run(() => api_client.get<ScreenerSettings>(`${BASE}/settings`));
}

export function save_screener_settings(
  settings: ScreenerSettings,
): Promise<ScreenerResult<ScreenerSettings>> {
  return run(() =>
    api_client.put<ScreenerSettings>(`${BASE}/settings`, settings),
  );
}

export async function list_held_senders(): Promise<
  ScreenerResult<HeldSenderWire[]>
> {
  const result = await run(() =>
    api_client.get<{ senders: HeldSenderWire[] }>(`${BASE}/senders`),
  );

  if (result.status !== "ok") return result;

  return { status: "ok", data: result.data.senders ?? [] };
}

async function seal_sender(address: string, scope: ScreenerScope) {
  const parsed = normalize_block_target(address);

  if (!parsed || parsed.is_domain) return null;

  const is_domain = scope === "domain";
  const value = is_domain ? parsed.domain : parsed.value;
  const [sender_token, sender_hash, sealed] = await Promise.all([
    generate_sender_token(value, is_domain),
    sha256_hex(value),
    encrypt_block_data({
      email: value,
      blocked_at: new Date().toISOString(),
      is_domain,
    }),
  ]);

  return { is_domain, sender_token, sender_hash, ...sealed };
}

async function post_decision(
  path: string,
  address: string,
  body: { scope: ScreenerScope } & Record<string, unknown>,
): Promise<ScreenerResult<ScreenerDecisionResult>> {
  try {
    const epoch = get_vault_account_epoch();
    const sealed = await seal_sender(address, body.scope);

    if (epoch !== get_vault_account_epoch()) {
      return { status: "error", message: "account_changed" };
    }
    if (!sealed) return { status: "error", message: "invalid_sender" };

    return await run(() =>
      api_client.post<ScreenerDecisionResult>(path, { ...body, ...sealed }),
    );
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "",
    };
  }
}

export function release_held_sender(
  id: string,
  input: { scope: ScreenerScope; destination: string; address: string },
): Promise<ScreenerResult<ScreenerDecisionResult>> {
  return post_decision(
    `${BASE}/senders/${segment(id)}/release`,
    input.address,
    {
      scope: input.scope,
      destination: input.destination,
    },
  );
}

export function block_held_sender(
  id: string,
  input: { scope: ScreenerScope; mode: BlockMode; address: string },
): Promise<ScreenerResult<ScreenerDecisionResult>> {
  return post_decision(`${BASE}/senders/${segment(id)}/block`, input.address, {
    scope: input.scope,
    mode: input.mode,
  });
}

export function undo_screener_decision(
  decision_id: string,
): Promise<ScreenerResult<{ restored: number }>> {
  return run(() =>
    api_client.post<{ restored: number }>(
      `${BASE}/decisions/${segment(decision_id)}/undo`,
      {},
    ),
  );
}

export function list_screener_decisions(
  cursor?: string,
): Promise<ScreenerResult<ScreenerDecisionPage>> {
  const query = cursor ? `?cursor=${encodeURIComponent(cursor)}` : "";

  return run(() =>
    api_client.get<ScreenerDecisionPage>(`${BASE}/decisions${query}`),
  );
}

export function change_screener_decision(
  decision_id: string,
  change: { kind: ScreenerDecisionKind; mode?: BlockMode },
): Promise<ScreenerResult<ScreenerDecisionWire>> {
  return run(() =>
    api_client.patch<ScreenerDecisionWire>(
      `${BASE}/decisions/${segment(decision_id)}`,
      change,
    ),
  );
}

export function release_known_senders(
  sender_ids: string[],
): Promise<ScreenerResult<{ released: number }>> {
  return run(() =>
    api_client.post<{ released: number }>(`${BASE}/senders/release_known`, {
      sender_ids,
    }),
  );
}
