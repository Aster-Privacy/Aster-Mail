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
import { useEffect, useRef, useState } from "react";
import {
  SimpleToast as SimpleToastView,
  show_toast as show_ui_toast,
} from "@aster/ui";

import { use_should_reduce_motion } from "@/provider";
import { ignore_error } from "@/lib/ignore_error";
import { play_iconic_sound } from "@/services/iconic_sounds";
import {
  STORAGE_KEY_PENDING_EVENT,
  type StorageKeyPendingDetail,
} from "@/services/crypto/storage_rotation/pending_event";
import {
  announce_sending_limited,
  is_sending_limited_text,
} from "@/services/sending_state";
import { use_translation } from "@/lib/i18n";
import type { SendErrorCode } from "@/services/send_queue_types";
import {
  use_toast_position,
  type ToastPosition,
} from "@/components/toast/toast_position";
import { use_clear_placement } from "@/components/toast/toast_clearance";
import {
  stack_clear_of_action_toast,
  use_action_toast_box,
  use_loading_toast_box,
} from "@/components/toast/toast_offset";

export type { ToastPosition };

export {
  dismiss_toast,
  set_toast_min_duration,
  TOAST_DURATION_DEFAULT_MS,
  TOAST_DURATION_BILLING_MS,
} from "@aster/ui";

const OFFLINE_FAILURE_TOAST_MS = 8000;
const OFFLINE_DRAFT_TOAST_MS = 15 * 60_000;
const STORAGE_KEY_PENDING_TOAST_MS = 10000;

export function show_toast(
  ...args: Parameters<typeof show_ui_toast>
): ReturnType<typeof show_ui_toast> {
  if (is_sending_limited_text(args[0])) {
    announce_sending_limited();

    return "";
  }

  if (args[1] === "error") play_iconic_sound("fail");

  return show_ui_toast(...args);
}

interface SimpleToastProps {
  position?: ToastPosition;
}

export function SimpleToast({ position }: SimpleToastProps) {
  const reduce_motion = use_should_reduce_motion();
  const { t } = use_translation();

  useEffect(() => {
    const on_queue_failure = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          action?: { type?: string };
          reason?: string;
          in_drafts?: boolean;
          code?: SendErrorCode;
        }>
      ).detail;
      const is_send = detail?.action?.type === "send_email";

      if (is_send && detail.in_drafts) {
        const explanation =
          detail.code === "expiry_passed"
            ? t("common.offline_send_expired_in_drafts")
            : t("common.offline_send_in_drafts");

        show_toast(
          `${t("common.offline_send_failed")} ${explanation}`,
          "error",
          OFFLINE_DRAFT_TOAST_MS,
        );

        return;
      }

      const reason =
        is_send && detail.reason && !is_sending_limited_text(detail.reason)
          ? detail.reason
          : null;
      const message = [
        is_send
          ? t("common.offline_send_failed")
          : t("common.offline_change_failed"),
        reason,
      ]
        .filter(Boolean)
        .join(" ");

      show_toast(message, "error", OFFLINE_FAILURE_TOAST_MS, {
        label: t("common.retry"),
        on_click: () => {
          void import("@/native/offline_queue")
            .then((queue) => queue.retry_failed_actions())
            .catch((caught) =>
              ignore_error("components/toast/simple_toast:retry", caught),
            );
        },
      });
    };

    const on_storage_key_pending = (event: Event) => {
      const detail = (event as CustomEvent<StorageKeyPendingDetail>).detail;

      if (!detail?.pending) return;

      if (detail.reason === "saved_chats") {
        show_toast(
          t("common.storage_key_saved_chats_pending"),
          "warning",
          STORAGE_KEY_PENDING_TOAST_MS,
        );

        return;
      }

      if (detail.reason === "saved_items") {
        show_toast(
          t("common.storage_key_saved_items_pending"),
          "warning",
          STORAGE_KEY_PENDING_TOAST_MS,
        );

        return;
      }

      show_toast(
        t("common.storage_key_update_pending"),
        "warning",
        STORAGE_KEY_PENDING_TOAST_MS,
        {
          label: t("common.retry"),
          on_click: () => {
            void import("@/services/crypto/storage_rotation/background")
              .then((rotation) => rotation.retry_storage_key_step())
              .catch((caught) =>
                ignore_error(
                  "components/toast/simple_toast:storage_key_retry",
                  caught,
                ),
              );
          },
        },
      );
    };

    window.addEventListener("offline-queue-failure", on_queue_failure);
    window.addEventListener(STORAGE_KEY_PENDING_EVENT, on_storage_key_pending);

    return () => {
      window.removeEventListener("offline-queue-failure", on_queue_failure);
      window.removeEventListener(
        STORAGE_KEY_PENDING_EVENT,
        on_storage_key_pending,
      );
    };
  }, [t]);

  const host_ref = useRef<HTMLDivElement | null>(null);
  const [has_toasts, set_has_toasts] = useState(false);

  useEffect(() => {
    const host = host_ref.current;

    if (!host || typeof MutationObserver === "undefined") return;

    const update = () =>
      set_has_toasts((host.firstElementChild?.childElementCount ?? 0) > 0);
    const observer = new MutationObserver(update);

    update();
    observer.observe(host, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  const { layout: base_layout, y_offset } = use_clear_placement(
    use_toast_position(position),
    has_toasts,
  );
  const action_toast_box = use_action_toast_box();
  const loading_toast_box = use_loading_toast_box();
  const layout = stack_clear_of_action_toast(
    base_layout,
    loading_toast_box ?? action_toast_box,
  );

  return (
    <div
      ref={host_ref}
      className="aster_simple_toast_host"
      data-popup-outside-ignore=""
    >
      <SimpleToastView
        dismiss_label={t("common.dismiss")}
        layout={layout}
        reduce_motion={reduce_motion}
        y_offset={y_offset}
      />
    </div>
  );
}
