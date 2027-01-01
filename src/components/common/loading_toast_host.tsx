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
import type { LoadingToastContent } from "@/lib/loading_toast_store";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { Button, Spinner } from "@aster/ui";

import { use_exit_presence } from "@/hooks/use_exit_presence";
import {
  get_loading_toast_requests,
  subscribe_loading_toast,
} from "@/lib/loading_toast_store";
import {
  publish_loading_toast_box,
  stack_clear_of_action_toast,
  use_action_toast_box,
} from "@/components/toast/toast_offset";
import { use_clear_placement } from "@/components/toast/toast_clearance";
import { use_popup_placement } from "@/components/toast/toast_position";

export const LOADING_TOAST_LINGER_MS = 500;

function is_plain(content: LoadingToastContent): boolean {
  return content.spinner && !content.actions?.length;
}

export function LoadingToastHost() {
  const requests = useSyncExternalStore(
    subscribe_loading_toast,
    get_loading_toast_requests,
    get_loading_toast_requests,
  );
  const due = (
    requests.find((request) => request.due && request.priority) ??
    requests.find((request) => request.due)
  )?.content;
  const [held, set_held] = useState<LoadingToastContent | null>(null);
  const [open, set_open] = useState(false);
  const idle = requests.length === 0;
  const keeps_open = held !== null && is_plain(held);

  let next = held;

  if (due) {
    next =
      held && open && is_plain(held) && is_plain(due)
        ? { ...due, label: held.label }
        : due;
  }

  if (
    due &&
    (!open ||
      !held ||
      held.kind !== next!.kind ||
      held.label !== next!.label ||
      held.stage !== next!.stage ||
      held.spinner !== next!.spinner ||
      held.actions !== next!.actions)
  ) {
    set_open(true);
    set_held(next);
  }

  useEffect(() => {
    if (!open || due || (!idle && keeps_open)) return;
    const timer = window.setTimeout(
      () => set_open(false),
      keeps_open ? LOADING_TOAST_LINGER_MS : 0,
    );

    return () => window.clearTimeout(timer);
  }, [open, due, idle, keeps_open]);

  const visible = due !== undefined || open;
  const mounted = use_exit_presence(visible);
  const placement = use_clear_placement(use_popup_placement(), visible);
  const action_toast_box = use_action_toast_box();
  const { style } = stack_clear_of_action_toast(
    placement.layout,
    action_toast_box,
  );
  const edge = "top" in style ? style.top : style.bottom;
  const box_ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const node = box_ref.current;

    publish_loading_toast_box(
      visible && node
        ? {
            height: node.offsetHeight,
            edge: String(edge),
            is_top: placement.is_top,
          }
        : null,
    );
  });

  useEffect(() => () => publish_loading_toast_box(null), []);

  if (!mounted || !next) return null;

  const actions = visible && due ? (next.actions ?? []) : [];

  return createPortal(
    <div
      className="pointer-events-none fixed inset-x-0 z-[100] flex justify-center px-3"
      data-popup-host=""
      style={style}
    >
      <div
        ref={box_ref}
        data-toast-box=""
        data-position={placement.position}
        className={`app_loading_toast ${actions.length ? "pointer-events-auto" : ""}`}
        data-list-loading-indicator={
          next.kind === "list" ? (visible ? next.stage : "hidden") : undefined
        }
        data-mail-loading={next.kind}
        data-state={visible ? "open" : "closed"}
        role={next.kind === "page" ? "status" : undefined}
      >
        {next.spinner && (
          <Spinner
            aria-hidden="true"
            className="shrink-0"
            data-list-loading-spinner=""
            size="md"
          />
        )}
        <span aria-hidden={next.kind === "list" ? "true" : undefined}>
          {next.label}
        </span>
        {actions.length > 0 && (
          <span className="flex items-center gap-1">
            {actions.map((action) => (
              <Button
                key={action.id}
                size="sm"
                variant="outline"
                onClick={action.run}
              >
                {action.label}
              </Button>
            ))}
          </span>
        )}
      </div>
    </div>,
    document.body,
  );
}
