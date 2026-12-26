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
import { useCallback, useEffect, useSyncExternalStore } from "react";

import {
  asks_the_same,
  has_known_ending,
} from "@/components/family/invitation_text";
import {
  accept_family_invitation,
  decline_family_invitation,
  list_family_invitations,
  type FamilyInvitation,
} from "@/services/api/family";
import { request_cache } from "@/services/api/request_cache";
import {
  MAIL_EVENTS,
  emit_family_changed,
  mail_event_bus,
} from "@/hooks/mail_events";
import { clear_plan_limits_cache } from "@/hooks/use_plan_limits";
import { BILLING_UPDATED_EVENT } from "@/lib/payment_action";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";

const CHANNEL_NAME = "aster-family-invitations";
const RETURN_RELOAD_INTERVAL_MS = 60_000;

export type FamilyInvitationOutcome =
  | "joined"
  | "declined"
  | "needs_confirmation"
  | "rule_changed"
  | "changed"
  | "failed"
  | "ignored";

interface FamilyInvitationsSnapshot {
  account_id: string | null;
  invitations: FamilyInvitation[];
  busy_id: string | null;
}

interface FamilyInvitationsMessage {
  account_id: string;
  joined: boolean;
}

const EMPTY_SNAPSHOT: FamilyInvitationsSnapshot = {
  account_id: null,
  invitations: [],
  busy_id: null,
};

let snapshot = EMPTY_SNAPSHOT;
let request_number = 0;
let last_loaded_at = 0;
let channel: BroadcastChannel | null = null;
let stop_listening: (() => void) | null = null;
const subscribers = new Set<() => void>();

function publish(next: Partial<FamilyInvitationsSnapshot>): void {
  snapshot = { ...snapshot, ...next };
  subscribers.forEach((notify) => notify());
}

export function is_family_invitation_code(code: string | undefined): boolean {
  return code !== undefined && code.startsWith("FAMILY_");
}

function get_channel(): BroadcastChannel | null {
  if (typeof BroadcastChannel === "undefined") return null;
  channel ??= new BroadcastChannel(CHANNEL_NAME);

  return channel;
}

function refresh_plan(): void {
  request_cache.invalidate("/payments/v1");
  invalidate_mail_stats();
  clear_plan_limits_cache();
  window.dispatchEvent(new CustomEvent("aster:plan-changed"));
  window.dispatchEvent(new CustomEvent(BILLING_UPDATED_EVENT));
}

export function announce_invitation_handled(
  account_id: string | null,
  joined: boolean,
): void {
  if (joined) refresh_plan();
  emit_family_changed();

  if (account_id) {
    const message: FamilyInvitationsMessage = { account_id, joined };

    get_channel()?.postMessage(message);
  }
}

export async function load_family_invitations(): Promise<void> {
  const account_id = snapshot.account_id;

  if (!account_id) return;

  request_number += 1;
  const own_request = request_number;

  last_loaded_at = Date.now();

  const response = await list_family_invitations().catch(() => null);

  if (own_request !== request_number || snapshot.account_id !== account_id) {
    return;
  }

  const invitations = response?.data?.invitations;

  if (Array.isArray(invitations)) publish({ invitations });
}

function select_account(account_id: string | null): void {
  if (snapshot.account_id === account_id) return;

  request_number += 1;
  publish({ account_id, invitations: [], busy_id: null });
  void load_family_invitations();
}

function start_listening(): () => void {
  const reload = () => void load_family_invitations();
  const reload_on_return = () => {
    if (document.visibilityState === "hidden") return;
    if (Date.now() - last_loaded_at < RETURN_RELOAD_INTERVAL_MS) return;
    reload();
  };
  const on_message = (event: MessageEvent<FamilyInvitationsMessage>) => {
    if (event.data?.account_id !== snapshot.account_id) return;
    if (event.data.joined) refresh_plan();
    reload();
  };
  const unsubscribe = mail_event_bus.subscribe(
    MAIL_EVENTS.FAMILY_CHANGED,
    reload,
  );
  const active_channel = get_channel();

  active_channel?.addEventListener("message", on_message);
  window.addEventListener("focus", reload_on_return);
  window.addEventListener("online", reload);
  document.addEventListener("visibilitychange", reload_on_return);

  return () => {
    unsubscribe();
    active_channel?.removeEventListener("message", on_message);
    window.removeEventListener("focus", reload_on_return);
    window.removeEventListener("online", reload);
    document.removeEventListener("visibilitychange", reload_on_return);
  };
}

function subscribe(notify: () => void): () => void {
  subscribers.add(notify);
  stop_listening ??= start_listening();

  return () => {
    subscribers.delete(notify);
    if (subscribers.size > 0) return;
    stop_listening?.();
    stop_listening = null;
    snapshot = EMPTY_SNAPSHOT;
    request_number += 1;
  };
}

function get_snapshot(): FamilyInvitationsSnapshot {
  return snapshot;
}

async function accept_without_plan(
  id: string,
  accepted_rule_version: number | undefined,
  shown_key: [string?],
): Promise<{ data?: unknown; server_code?: string }> {
  const account_id = snapshot.account_id;
  const latest = await list_family_invitations();
  const invitations = latest.data?.invitations;

  if (!Array.isArray(invitations) || snapshot.account_id !== account_id) {
    return {};
  }

  if (invitations.find((item) => item.id === id)?.replaces_plan) {
    return { server_code: "FAMILY_CONFIRMATION_REQUIRED" };
  }

  return accept_family_invitation(
    id,
    true,
    accepted_rule_version,
    ...shown_key,
  );
}

async function respond(
  id: string,
  send: () => Promise<{ data?: unknown; server_code?: string }>,
  done: "joined" | "declined",
  done_code: string,
): Promise<FamilyInvitationOutcome> {
  const account_id = snapshot.account_id;

  if (!account_id || snapshot.busy_id !== null) return "ignored";

  const shown = snapshot.invitations.find((item) => item.id === id);

  publish({ busy_id: id });

  const response = await send().catch(() => null);
  const still_current = snapshot.account_id === account_id;

  if (response?.data || response?.server_code === done_code) {
    request_number += 1;
    if (still_current) {
      publish({
        busy_id: null,
        invitations: snapshot.invitations.filter((item) => item.id !== id),
      });
    }
    announce_invitation_handled(account_id, done === "joined");

    return done;
  }

  if (still_current) publish({ busy_id: null });

  if (!is_family_invitation_code(response?.server_code)) return "failed";

  await load_family_invitations();

  if (response?.server_code === "FAMILY_RULE_CHANGED") return "rule_changed";

  if (response?.server_code !== "FAMILY_CONFIRMATION_REQUIRED") {
    return "changed";
  }

  const latest = snapshot.invitations.find((item) => item.id === id);

  if (latest?.state !== "ready") return "changed";

  return (shown && asks_the_same(shown, latest)) || !has_known_ending(latest)
    ? "failed"
    : "needs_confirmation";
}

export function use_family_invitations(account_id: string | null) {
  const current = useSyncExternalStore(subscribe, get_snapshot, get_snapshot);

  useEffect(() => select_account(account_id), [account_id]);

  const accept = useCallback(
    (
      id: string,
      confirmed: boolean,
      accepted_rule_version?: number,
      must_have_no_plan = false,
      ending_plans_key?: string | null,
    ) => {
      const shown_key: [string?] =
        typeof ending_plans_key === "string" ? [ending_plans_key] : [];

      return respond(
        id,
        () =>
          must_have_no_plan
            ? accept_without_plan(id, accepted_rule_version, shown_key)
            : accept_family_invitation(
                id,
                confirmed,
                accepted_rule_version,
                ...shown_key,
              ),
        "joined",
        "FAMILY_ALREADY_MEMBER",
      );
    },
    [],
  );

  const decline = useCallback(
    (id: string) =>
      respond(
        id,
        () => decline_family_invitation(id),
        "declined",
        "FAMILY_INVITE_GONE",
      ),
    [],
  );

  const is_current = current.account_id === account_id;

  return {
    invitations: is_current ? current.invitations : EMPTY_SNAPSHOT.invitations,
    busy_id: is_current ? current.busy_id : null,
    accept,
    decline,
  };
}
