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
import { useEffect, useRef } from "react";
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
import {
  use_toast_position,
  type ToastPosition,
} from "@/components/toast/toast_position";
import {
  lift_clear_of_compose_footer,
  use_compose_footer_lift,
} from "@/components/toast/compose_footer_lift";
import {
  stack_clear_of_action_toast,
  use_action_toast_box,
} from "@/components/toast/toast_offset";

export type { ToastPosition };

export {
  dismiss_toast,
  set_toast_min_duration,
  TOAST_DURATION_DEFAULT_MS,
  TOAST_DURATION_BILLING_MS,
} from "@aster/ui";

const OFFLINE_FAILURE_TOAST_MS = 8000;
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
      const detail = (event as CustomEvent<{ action?: { type?: string } }>)
        .detail;
      const message =
        detail?.action?.type === "send_email"
          ? t("common.offline_send_failed")
          : t("common.offline_change_failed");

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

  const { layout: base_layout, y_offset } = use_toast_position(position);
  const action_toast_box = use_action_toast_box();
  const host_ref = useRef<HTMLDivElement>(null);
  const footer_lift = use_compose_footer_lift(host_ref);
  const layout = lift_clear_of_compose_footer(
    stack_clear_of_action_toast(base_layout, action_toast_box),
    footer_lift,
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
