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
import { useCallback, useEffect, useMemo, useRef } from "react";

import {
  handle_restored_send_settled,
  settle_restored_sends_missing_from_server,
  take_interrupted_tab_sends,
  next_interrupted_tab_send_check_ms,
  use_undo_send,
  undo_send_manager as local_undo_manager,
  type UndoSendCancelOutcome,
} from "@/hooks/use_undo_send";
import { is_typing } from "@/hooks/use_keyboard_shortcuts";
import { undo_send_manager as server_undo_manager } from "@/services/undo_send_manager";
import {
  settle_queued_send_drafts,
  stop_queued_send_draft_recheck,
} from "@/services/queued_send_drafts";
import { is_mac_platform } from "@/lib/utils";
import { use_i18n } from "@/lib/i18n/context";
import { use_auth } from "@/contexts/auth_context";
import {
  release_action_toast,
  show_action_toast,
  undo_action_toast_by_key,
  type UndoToastResult,
} from "@/components/toast/action_toast";
import {
  plan_undo_send_result,
  undo_send_toast_key,
} from "@/components/toast/undo_send_result";
import { use_toast_action_bridge } from "@/components/toast/use_toast_action_hosts";
import { use_held_compose_release } from "@/hooks/use_held_compose_release";
import { ignore_error } from "@/lib/ignore_error";
import { show_toast } from "@/components/toast/simple_toast";
import { get_active_translations } from "@/lib/i18n/translations";

interface UndoSendContainerProps {
  position?: string;
  max_visible?: number;
  is_mobile?: boolean;
}

export function UndoSendContainer({
  position: _position,
  max_visible: _max_visible,
  is_mobile = false,
}: UndoSendContainerProps) {
  const { t } = use_i18n();

  use_toast_action_bridge({ is_mobile_app: is_mobile });
  use_held_compose_release();

  const { is_authenticated } = use_auth();
  const { pending_sends, cancel_send, send_immediately, get_time_remaining } =
    use_undo_send();

  const is_mac = useMemo(() => is_mac_platform(), []);

  const to_toast_result = useCallback(
    (
      id: string,
      outcome: UndoSendCancelOutcome,
    ): UndoToastResult | undefined => {
      const plan = plan_undo_send_result(outcome, !!local_undo_manager.get(id));

      if (!plan) return undefined;

      return {
        message: t(plan.message_key),
        tone: plan.tone,
        keep_undo: plan.keep_undo,
      };
    },
    [t],
  );
  const shown_ids_ref = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (is_authenticated) {
      const stop_restored_listener =
        server_undo_manager.on_restored_send_settled(
          handle_restored_send_settled,
        );

      server_undo_manager
        .sync_with_server()
        .then((synced) => {
          if (synced) settle_restored_sends_missing_from_server();
        })
        .catch((caught) =>
          ignore_error(
            "components/toast/undo_send_container:UndoSendContainer",
            caught,
          ),
        );

      const report_interrupted_sends = () => {
        if (take_interrupted_tab_sends() > 0) {
          show_toast(
            get_active_translations().common.failed_to_send_email,
            "error",
          );
        }
      };

      report_interrupted_sends();
      settle_queued_send_drafts().catch((caught) =>
        ignore_error(
          "components/toast/undo_send_container:settle_queued_send_drafts",
          caught,
        ),
      );
      const recheck_ms = next_interrupted_tab_send_check_ms();
      const recheck_timer =
        recheck_ms === null
          ? null
          : window.setTimeout(report_interrupted_sends, recheck_ms);

      return () => {
        if (recheck_timer !== null) window.clearTimeout(recheck_timer);
        stop_queued_send_draft_recheck();
        stop_restored_listener();
        server_undo_manager.stop_polling();
      };
    }
  }, [is_authenticated]);

  useEffect(() => {
    const handle_keydown = (event: KeyboardEvent) => {
      const modifier_pressed = is_mac ? event.metaKey : event.ctrlKey;

      if (
        modifier_pressed &&
        event.key.toLowerCase() === "z" &&
        !event.shiftKey &&
        !is_typing()
      ) {
        if (pending_sends.length > 0) {
          event.preventDefault();
          const most_recent = pending_sends[pending_sends.length - 1];

          void undo_action_toast_by_key(undo_send_toast_key(most_recent.id))
            .then(async (handled) => {
              if (handled) return;

              const outcome = await cancel_send(most_recent.id);
              const result = to_toast_result(most_recent.id, outcome);

              if (!result) return;

              show_action_toast({
                message: result.message,
                action_type: "archive",
                sound: "none",
                email_ids: [],
                result_tone: result.tone,
              });
            })
            .catch((caught) =>
              ignore_error(
                "components/toast/undo_send_container:undo_shortcut",
                caught,
              ),
            );
        }
      }
    };

    window.addEventListener("keydown", handle_keydown);

    return () => window.removeEventListener("keydown", handle_keydown);
  }, [pending_sends, cancel_send, is_mac, to_toast_result]);

  useEffect(() => {
    for (const pending of pending_sends) {
      if (shown_ids_ref.current.has(pending.id)) continue;
      shown_ids_ref.current.add(pending.id);

      const remaining = get_time_remaining(pending.id);

      const pending_data = pending;

      show_action_toast({
        message: t("common.email_sent"),
        action_type: "archive",
        sound: "none",
        email_ids: [],
        duration_ms: remaining * 1000,
        resume_key: undo_send_toast_key(pending_data.id),
        actions: [
          {
            label: t("common.send_now"),
            on_press: () => {
              if (send_immediately(pending_data.id) === "other_account") {
                show_toast(
                  get_active_translations().common.send_now_other_account,
                  "info",
                );
              }
            },
          },
        ],
        on_undo: async () =>
          to_toast_result(pending_data.id, await cancel_send(pending_data.id)),
      });
    }

    const current_ids = new Set(pending_sends.map((p) => p.id));

    for (const id of shown_ids_ref.current) {
      if (!current_ids.has(id)) {
        shown_ids_ref.current.delete(id);
        release_action_toast(undo_send_toast_key(id));
      }
    }
  }, [
    pending_sends,
    cancel_send,
    send_immediately,
    get_time_remaining,
    to_toast_result,
    t,
  ]);

  return null;
}
