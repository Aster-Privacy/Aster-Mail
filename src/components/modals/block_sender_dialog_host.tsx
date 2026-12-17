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

import type { BlockTarget } from "@/services/blocking/block_target";
import type { SenderMailSearch } from "@/services/blocking/move_sender_mail";
import type {
  BlockMode,
  DecryptedBlockedSender,
} from "@/services/api/blocked_senders";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Radio } from "@aster/ui";

import { BlockSenderDialog } from "@/components/modals/block_sender_dialog";
import { Input } from "@/components/ui/input";
import { use_i18n } from "@/lib/i18n/context";
import { is_spam_reportable } from "@/lib/utils";
import { show_toast } from "@/components/toast/simple_toast";
import {
  DEFAULT_BLOCK_MODE,
  block_sender,
  get_default_block_mode,
} from "@/services/api/blocked_senders";
import { report_spam_sender } from "@/services/api/mail_threads";
import { get_spam_settings } from "@/services/api/preferences";
import {
  is_unblockable_target,
  normalize_block_input,
} from "@/services/blocking/block_target";
import {
  find_sender_mail,
  move_sender_mail_to_trash,
} from "@/services/blocking/move_sender_mail";
import { SCAN_ITEM_CAP } from "@/services/bulk_mail_scan";
import { emit_mail_changed, emit_mail_items_removed } from "@/hooks/mail_events";
import { invalidate_mail_stats } from "@/hooks/use_mail_stats";
import { is_composing } from "@/utils/ime";

export interface BlockSenderDialogInput {
  email?: string;
  name?: string;
  is_domain?: boolean;
  editable?: boolean;
  system_origin?: boolean;
  is_external?: boolean;
}

interface BlockSenderDialogRequest extends BlockSenderDialogInput {
  resolve: (entry: DecryptedBlockedSender | null) => void;
}

type TranslateFn = ReturnType<typeof use_i18n>["t"];

let current_request: BlockSenderDialogRequest | null = null;
let listeners: Array<(request: BlockSenderDialogRequest | null) => void> = [];

function notify(): void {
  for (const listener of listeners) listener(current_request);
}

export function has_block_sender_dialog_host(): boolean {
  return listeners.length > 0;
}

export function open_block_sender_dialog(
  input: BlockSenderDialogInput,
): Promise<DecryptedBlockedSender | null> {
  return new Promise((resolve) => {
    if (current_request) current_request.resolve(null);
    current_request = { ...input, resolve };
    notify();
  });
}

export function resolve_dialog_target(
  value: string,
  as_domain: boolean,
): BlockTarget | null {
  return normalize_block_input(value, as_domain);
}

export function can_offer_block(input: BlockSenderDialogInput): boolean {
  if (input.editable) return true;

  const target = resolve_dialog_target(
    input.email ?? "",
    Boolean(input.is_domain),
  );

  if (!target) return false;
  if (is_unblockable_target(target)) return false;
  if (target.is_domain) return true;

  return is_spam_reportable({
    sender_email: target.value,
    system_origin: input.system_origin,
    is_external: input.is_external,
  });
}

export async function move_existing_after_block(
  target: BlockTarget,
  cached: SenderMailSearch | null,
  t: TranslateFn,
): Promise<{ moved: number; complete: boolean }> {
  const search =
    cached && cached.complete ? cached : await find_sender_mail(target);
  const result = await move_sender_mail_to_trash(search.items);
  const moved = result.moved_ids.length;

  if (moved > 0) {
    emit_mail_items_removed({ ids: result.moved_ids });
    invalidate_mail_stats();
    show_toast(t("settings.block_moved_to_trash", { count: moved }), "success");
  }

  const complete = search.complete && result.failed === 0;

  if (!complete) show_toast(t("settings.block_move_partial"), "error");

  return { moved, complete };
}

const CLOSE_DELAY_MS = 150;
const COUNT_DEBOUNCE_MS = 400;

export function BlockSenderDialogHost() {
  const { t } = use_i18n();
  const [request, set_request] = useState<BlockSenderDialogRequest | null>(
    null,
  );
  const [is_open, set_is_open] = useState(false);
  const [mode, set_mode] = useState<BlockMode>(DEFAULT_BLOCK_MODE);
  const [move_existing, set_move_existing] = useState(true);
  const [report_spam, set_report_spam] = useState(false);
  const [is_submitting, set_is_submitting] = useState(false);
  const [retention_days, set_retention_days] = useState<number | null>(null);
  const [input_value, set_input_value] = useState("");
  const [input_is_domain, set_input_is_domain] = useState(false);
  const [search, set_search] = useState<{
    key: string;
    result: SenderMailSearch;
  } | null>(null);
  const closing_ref = useRef(false);
  const mode_chosen_ref = useRef(false);

  useEffect(() => {
    const listener = (next: BlockSenderDialogRequest | null) => {
      if (!next) return;

      closing_ref.current = false;
      mode_chosen_ref.current = false;
      set_request(next);
      set_mode(DEFAULT_BLOCK_MODE);
      set_move_existing(true);
      set_report_spam(false);
      set_is_submitting(false);
      set_search(null);
      set_input_value(next.editable ? "" : (next.email ?? ""));
      set_input_is_domain(Boolean(next.is_domain));
      set_is_open(true);

      void get_default_block_mode().then((value) => {
        if (current_request !== next || mode_chosen_ref.current) return;
        set_mode(value);
      });
      void get_spam_settings()
        .then((response) => {
          set_retention_days(response.data?.trash_retention_days ?? null);
        })
        .catch(() => set_retention_days(null));
    };

    listeners.push(listener);
    listener(current_request);

    return () => {
      listeners = listeners.filter((entry) => entry !== listener);
    };
  }, []);

  const target = useMemo(
    () => resolve_dialog_target(input_value, input_is_domain),
    [input_value, input_is_domain],
  );

  useEffect(() => {
    if (!is_open || !target || is_unblockable_target(target)) return;

    const controller = new AbortController();
    const delay = request?.editable ? COUNT_DEBOUNCE_MS : 0;
    const timer = window.setTimeout(() => {
      find_sender_mail(target, {
        signal: controller.signal,
        item_cap: SCAN_ITEM_CAP,
      })
        .then((result) => {
          if (controller.signal.aborted) return;
          set_search({ key: target.value, result });
        })
        .catch(() => undefined);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [is_open, target, request?.editable]);

  const handle_mode_change = useCallback((next: BlockMode) => {
    mode_chosen_ref.current = true;
    set_mode(next);
  }, []);

  const close = useCallback(
    (entry: DecryptedBlockedSender | null) => {
      if (closing_ref.current) return;
      closing_ref.current = true;
      const closing = request;

      set_is_open(false);
      window.setTimeout(() => {
        if (closing && current_request === closing) current_request = null;
        closing?.resolve(entry);
        set_request((prev) => (prev === closing ? null : prev));
      }, CLOSE_DELAY_MS);
    },
    [request],
  );

  const current_search =
    search && target && search.key === target.value ? search.result : null;
  const existing_count =
    current_search && current_search.complete
      ? current_search.items.length
      : null;
  const show_report = Boolean(target && !target.is_domain);

  const handle_confirm = useCallback(async () => {
    if (!request || !target || is_submitting) return;

    const allowed = can_offer_block({
      email: target.value,
      is_domain: target.is_domain,
      system_origin: request.system_origin,
      is_external: request.is_external,
    });

    if (!allowed) {
      show_toast(t("settings.block_system_sender_refused"), "error");

      return;
    }

    set_is_submitting(true);

    const result = await block_sender(
      target.value,
      request.editable ? undefined : request.name,
      mode,
      target.is_domain,
    ).catch(() => null);

    if (!result || result.error || !result.data) {
      set_is_submitting(false);
      show_toast(result?.error || t("common.failed_to_block_sender"), "error");

      return;
    }

    if (report_spam && show_report) {
      void report_spam_sender(target.value).catch(() => undefined);
    }

    show_toast(t("common.blocked_email", { email: target.value }), "success");
    emit_mail_changed();

    const cached = current_search;
    const should_move = move_existing;

    close(result.data);

    if (should_move) {
      void move_existing_after_block(target, cached, t).catch(() =>
        show_toast(t("settings.block_move_partial"), "error"),
      );
    }
  }, [
    request,
    target,
    is_submitting,
    mode,
    report_spam,
    show_report,
    move_existing,
    current_search,
    close,
    t,
  ]);

  if (!request) return null;

  const title = target
    ? target.is_domain
      ? t("settings.block_dialog_title_domain", { domain: target.value })
      : t("settings.block_dialog_title_sender", { sender: target.value })
    : t("mail.block_sender");

  const editor = request.editable ? (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-4">
        <Radio
          checked={!input_is_domain}
          label={t("settings.email_address")}
          name="block_dialog_type"
          onChange={() => set_input_is_domain(false)}
        />
        <Radio
          checked={input_is_domain}
          label={t("settings.entire_domain")}
          name="block_dialog_type"
          onChange={() => {
            set_input_is_domain(true);
            set_input_value((prev) => {
              const at_index = prev.lastIndexOf("@");

              return at_index >= 0 ? prev.slice(at_index + 1).trim() : prev;
            });
          }}
        />
      </div>
      <Input
        autoFocus
        className="w-full"
        placeholder={
          input_is_domain
            ? t("settings.enter_domain_placeholder")
            : t("common.enter_email_to_block")
        }
        type={input_is_domain ? "text" : "email"}
        value={input_value}
        onChange={(event) => set_input_value(event.target.value)}
        onKeyDown={(event) => {
          if (event["key"] === "Enter" && !is_composing(event)) {
            void handle_confirm();
          }
        }}
      />
    </div>
  ) : undefined;

  return (
    <BlockSenderDialog
      can_submit={Boolean(target)}
      editor={editor}
      existing_count={existing_count}
      is_open={is_open}
      is_submitting={is_submitting}
      mode={mode}
      move_existing={move_existing}
      report_spam={report_spam}
      retention_days={retention_days}
      show_report={show_report}
      title={title}
      on_cancel={() => close(null)}
      on_confirm={() => void handle_confirm()}
      on_mode_change={handle_mode_change}
      on_move_existing_change={set_move_existing}
      on_report_spam_change={set_report_spam}
    />
  );
}
