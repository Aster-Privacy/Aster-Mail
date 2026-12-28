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
import { with_timeout } from "./auth_helpers";
import { read_pending_sign_out } from "./pending_sign_out";

import {
  claim_sign_out_finish,
  confirm_sign_out,
  forget_unfinished_sign_out,
  is_failed_response,
  sign_out_settles_in,
  sign_out_unfinished,
} from "@/lib/finish_sign_out_marker";
import { ignore_error } from "@/lib/ignore_error";
import { tab_shares_session_cookies } from "@/lib/tab_account";
import {
  accounts_storage_failure,
  get_all_accounts,
} from "@/services/account_manager";
import { api_client } from "@/services/api/client";

const REQUEST_TIMEOUT_MS = 3000;
const TOTAL_BUDGET_MS = 6000;

const REQUEST_OPTIONS = {
  public_endpoint: true,
  skip_session_refresh: true,
  timeout: REQUEST_TIMEOUT_MS,
  retry: 0,
  finishes_sign_out: true,
} as const;

type Answer = "ok" | "refused" | "gone" | "unknown";
type SessionOwner = "kept_account" | "other" | "gone" | "unknown";

interface ServerResponse {
  error?: string;
  status?: number;
  server_code?: string;
  code?: string;
}

function answer_of(response: ServerResponse | null | undefined): Answer {
  if (!response) return "unknown";
  if (!is_failed_response(response)) return "ok";
  if (response.status === 401) return "refused";
  if (response.status !== 403 && response.status !== 404) return "unknown";
  if (response.server_code === "CSRF_INVALID") return "refused";

  return response.server_code ? "gone" : "unknown";
}

async function load_kept_ids(): Promise<Set<string> | null> {
  const pending = read_pending_sign_out();

  if (pending?.kind === "all") return new Set();

  const accounts = await get_all_accounts();

  if (accounts_storage_failure() !== "none") return null;

  const ids = new Set<string>();

  for (const account of accounts) {
    if (pending && account.id === pending.account_id) continue;
    ids.add(account.id);
    ids.add(account.user.id);
  }

  return ids;
}

async function renew_session(): Promise<Answer> {
  const response = await api_client.post<{ csrf_token?: string }>(
    "/core/v1/auth/refresh",
    {},
    REQUEST_OPTIONS,
  );
  const answer = answer_of(response);

  if (answer === "refused") return "gone";
  if (answer === "ok" && response.data?.csrf_token) {
    api_client.set_csrf(response.data.csrf_token);
  }

  return answer;
}

async function read_session_owner(
  kept_ids: ReadonlySet<string>,
  may_continue: () => boolean,
): Promise<SessionOwner> {
  const read_user = () =>
    api_client.get<{ user_id?: string }>("/core/v1/auth/me", {
      ...REQUEST_OPTIONS,
      skip_cache: true,
      skip_dedup: true,
    });

  let response = await read_user();

  if (answer_of(response) === "refused") {
    if (!may_continue()) return "unknown";
    const renewed = await renew_session();

    if (renewed !== "ok") return renewed === "gone" ? "gone" : "unknown";
    if (!may_continue()) return "unknown";
    response = await read_user();
    if (answer_of(response) === "refused") return "gone";
  }

  const user_id = response?.data?.user_id;

  if (answer_of(response) !== "ok" || !user_id) return "unknown";

  return kept_ids.has(user_id) ? "kept_account" : "other";
}

async function end_session(may_continue: () => boolean): Promise<boolean> {
  const request_sign_out = () =>
    api_client.post("/core/v1/auth/logout", {}, REQUEST_OPTIONS);
  const first = answer_of(await request_sign_out());

  if (first !== "refused") return first !== "unknown";
  if (!may_continue()) return false;

  const renewed = await renew_session();

  if (renewed !== "ok") return renewed === "gone";
  if (!may_continue()) return false;

  const response = await request_sign_out();

  if (response?.server_code === "CSRF_INVALID") return false;

  return answer_of(response) !== "unknown";
}

export async function finish_sign_out(): Promise<void> {
  if (!sign_out_unfinished()) return;
  if (navigator.onLine === false) return;
  if (!tab_shares_session_cookies()) return;

  const release = claim_sign_out_finish();

  if (!release) return;

  try {
    await finish_claimed_sign_out();
  } finally {
    release();
  }
}

export function watch_unfinished_sign_out(): () => void {
  let timer: ReturnType<typeof setTimeout> | undefined;

  const retry = () => {
    clearTimeout(timer);
    if (document.visibilityState === "hidden" || !sign_out_unfinished()) return;

    const settles_in = sign_out_settles_in();

    if (settles_in > 0) {
      timer = setTimeout(retry, settles_in);

      return;
    }

    void finish_sign_out().catch((caught) =>
      ignore_error("contexts/auth/finish_sign_out:watch", caught),
    );
  };

  window.addEventListener("online", retry);
  document.addEventListener("visibilitychange", retry);

  return () => {
    clearTimeout(timer);
    window.removeEventListener("online", retry);
    document.removeEventListener("visibilitychange", retry);
  };
}

async function finish_claimed_sign_out(): Promise<void> {
  const deadline = Date.now() + TOTAL_BUDGET_MS;
  const may_continue = (): boolean =>
    sign_out_unfinished() && Date.now() < deadline;

  const kept_ids = await load_kept_ids();

  if (!kept_ids || !may_continue()) return;

  let ended = false;

  if (kept_ids.size > 0) {
    const owner = await read_session_owner(kept_ids, may_continue);

    if (owner === "kept_account") {
      forget_unfinished_sign_out();

      return;
    }
    if (owner === "unknown" || !may_continue()) return;
    ended = owner === "gone";
  }

  if (!ended) ended = await end_session(may_continue);
  if (!ended || !sign_out_unfinished()) return;

  confirm_sign_out();
  await with_timeout(api_client.clear_session_cookies(), REQUEST_TIMEOUT_MS);
}
