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
import type { BlockMode } from "@/services/api/blocked_senders";
import type {
  ScreenerDecisionKind,
  ScreenerDecisionWire,
} from "@/services/api/screener";

import { get_vault_account_epoch } from "@/services/crypto/memory_key_store";
import {
  change_screener_decision,
  list_screener_decisions,
} from "@/services/api/screener";
import {
  block_sender,
  decrypt_block_data,
  list_blocked_senders,
  set_blocked_sender_mode,
  unblock_sender_by_token,
} from "@/services/api/blocked_senders";

export type DecisionStatus = "let_in" | "block" | "spam";

export interface DecisionView {
  id: string;
  email: string;
  kind: ScreenerDecisionKind;
  mode: BlockMode | null;
  is_domain: boolean;
  decided_at: string;
}

export type DecisionPage =
  | { status: "ok"; items: DecisionView[]; next_cursor: string | null }
  | { status: "error" };

async function open_decision(
  wire: ScreenerDecisionWire,
): Promise<DecisionView | null> {
  if (!wire.integrity_hash) return null;

  try {
    const data = await decrypt_block_data(
      wire.encrypted_sender,
      wire.sender_nonce,
      wire.integrity_hash,
    );

    if (!data?.email) return null;

    return {
      id: wire.id,
      email: data.email,
      kind: wire.kind,
      mode: wire.mode,
      is_domain: wire.is_domain,
      decided_at: wire.decided_at,
    };
  } catch {
    return null;
  }
}

export async function load_decisions(cursor?: string): Promise<DecisionPage> {
  const result = await list_screener_decisions(cursor);

  if (result.status !== "ok") return { status: "error" };

  const opened = await Promise.all(result.data.decisions.map(open_decision));

  return {
    status: "ok",
    items: opened.filter((item): item is DecisionView => item !== null),
    next_cursor: result.data.next_cursor,
  };
}

export function decision_status(item: DecisionView): DecisionStatus {
  if (item.kind === "let_in") return "let_in";

  return item.mode === "spam" ? "spam" : "block";
}

export function filter_decisions(
  items: DecisionView[],
  query: string,
): DecisionView[] {
  const needle = query.trim().toLowerCase();

  if (!needle) return items;

  return items.filter((item) => item.email.toLowerCase().includes(needle));
}

async function find_blocked_token(item: DecisionView): Promise<string | null> {
  const listed = await list_blocked_senders();
  const email = item.email.toLowerCase();
  const entry = listed.data?.find(
    (candidate) =>
      candidate.is_domain === item.is_domain &&
      candidate.email.toLowerCase() === email,
  );

  return entry?.sender_token ?? null;
}

async function sync_blocked_list(
  item: DecisionView,
  target: DecisionStatus,
): Promise<boolean> {
  const epoch = get_vault_account_epoch();

  if (target === "let_in") {
    const token = await find_blocked_token(item);

    if (epoch !== get_vault_account_epoch()) return false;

    if (!token) return true;

    const removed = await unblock_sender_by_token(token);

    return !removed.error;
  }

  if (item.kind === "block") {
    const token = await find_blocked_token(item);

    if (epoch !== get_vault_account_epoch()) return false;

    if (token) {
      const updated = await set_blocked_sender_mode(token, target);

      return !updated.error;
    }
  }

  const added = await block_sender(
    item.email,
    undefined,
    target,
    item.is_domain,
  );

  return !added.error;
}

function change_for(status: DecisionStatus): {
  kind: ScreenerDecisionKind;
  mode?: BlockMode;
} {
  return status === "let_in"
    ? { kind: "let_in" }
    : { kind: "block", mode: status };
}

export async function change_decision(
  item: DecisionView,
  target: DecisionStatus,
): Promise<DecisionView | null> {
  const epoch = get_vault_account_epoch();
  const current = decision_status(item);

  if (current === target) return null;

  const changed = await change_screener_decision(item.id, change_for(target));

  if (epoch !== get_vault_account_epoch() || changed.status !== "ok")
    return null;

  const synced = await sync_blocked_list(item, target).catch(() => false);

  if (epoch !== get_vault_account_epoch()) return null;
  if (!synced) {
    await change_screener_decision(item.id, change_for(current)).catch(
      () => null,
    );

    return null;
  }

  return {
    ...item,
    kind: target === "let_in" ? "let_in" : "block",
    mode: target === "let_in" ? null : target,
  };
}
