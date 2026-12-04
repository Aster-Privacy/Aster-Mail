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
import type { UserInfoResponse } from "@/services/api/auth";

import {
  restore_session_account,
  unlisted_session_ids,
} from "@/services/account_manager";
import {
  API_BASE_URL,
  CLIENT_PLATFORM_HEADER,
  CLIENT_VAULT_LEVEL,
  VAULT_LEVEL_HEADER,
  is_tauri_env,
} from "@/services/api/client/helpers";
import { routed_fetch } from "@/services/routing/routing_provider";
import { get_device_id } from "@/services/device_id";
import { ignore_error } from "@/lib/ignore_error";

function request_headers(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-Aster-Client": CLIENT_PLATFORM_HEADER,
    [VAULT_LEVEL_HEADER]: CLIENT_VAULT_LEVEL,
  };
  const device_id = get_device_id();

  if (device_id) headers["X-Aster-Device-Id"] = device_id;

  return headers;
}

async function restore_account(account_id: string): Promise<boolean> {
  const { invoke } = await import("@tauri-apps/api/core");
  const stored = await invoke<string | null>("device_refresh_token_get", {
    accountId: account_id,
  });

  if (!stored) return false;

  const refreshed = await routed_fetch(`${API_BASE_URL}/core/v1/auth/refresh`, {
    method: "POST",
    credentials: "omit",
    headers: request_headers(),
    body: JSON.stringify({
      refresh_token: stored,
      expected_user_id: account_id,
    }),
  });

  if (!refreshed.ok) return false;

  const session = (await refreshed.json()) as {
    access_token?: string;
    refresh_token?: string;
  };
  const refresh_token = session.refresh_token || stored;

  if (refresh_token !== stored) {
    await invoke("device_refresh_token_set", {
      accountId: account_id,
      value: refresh_token,
    }).catch((caught) =>
      ignore_error("services/account_recovery:restore_account", caught),
    );
  }

  if (!session.access_token) return false;

  const profile = await routed_fetch(`${API_BASE_URL}/core/v1/auth/me`, {
    method: "GET",
    credentials: "omit",
    headers: {
      ...request_headers(),
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (!profile.ok) return false;

  const user = (await profile.json()) as UserInfoResponse;

  if (user.user_id !== account_id || !user.email) return false;

  return restore_session_account(
    {
      id: user.user_id,
      username: user.username ?? user.email.split("@")[0],
      email: user.email,
      display_name: user.display_name ?? undefined,
      profile_color: user.profile_color ?? undefined,
      profile_picture: user.profile_picture ?? undefined,
    },
    refresh_token,
  );
}

let recovery_run: Promise<string[]> | null = null;

async function run_recovery(): Promise<string[]> {
  const { invoke } = await import("@tauri-apps/api/core");
  const session_ids = await invoke<string[]>("device_refresh_token_ids");
  const restored: string[] = [];

  for (const account_id of await unlisted_session_ids(session_ids ?? [])) {
    try {
      if (await restore_account(account_id)) restored.push(account_id);
    } catch (caught) {
      ignore_error("services/account_recovery:run_recovery", caught);
    }
  }

  return restored;
}

export async function restore_signed_in_accounts(): Promise<string[]> {
  if (!is_tauri_env()) return [];

  if (!recovery_run) {
    recovery_run = run_recovery()
      .catch((caught) => {
        ignore_error("services/account_recovery:run_recovery", caught);

        return [];
      })
      .finally(() => {
        recovery_run = null;
      });
  }

  return recovery_run;
}
