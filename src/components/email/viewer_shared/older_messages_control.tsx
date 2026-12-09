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
import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { ChevronUpIcon } from "@heroicons/react/20/solid";

import { Spinner } from "@/components/ui/spinner";
import { use_i18n } from "@/lib/i18n/context";

const SCROLL_TOP_TRIGGER_PX = 48;

interface ScrollSnapshot {
  container: HTMLElement;
  height: number;
  top: number;
  message_count: number;
}

export interface OlderMessagesControlProps {
  has_older: boolean;
  is_loading: boolean;
  message_count: number;
  on_load_older: () => void;
}

function find_scroll_container(el: HTMLElement): HTMLElement | null {
  let container = el.parentElement;

  while (container) {
    const style = getComputedStyle(container);

    if (style.overflowY === "auto" || style.overflowY === "scroll") {
      return container;
    }
    container = container.parentElement;
  }

  return null;
}

export function OlderMessagesControl({
  has_older,
  is_loading,
  message_count,
  on_load_older,
}: OlderMessagesControlProps): React.ReactElement | null {
  const { t } = use_i18n();
  const root_ref = useRef<HTMLDivElement>(null);
  const snapshot_ref = useRef<ScrollSnapshot | null>(null);
  const busy_ref = useRef(is_loading);

  busy_ref.current = is_loading;

  const request_older = useCallback(() => {
    if (busy_ref.current) return;
    const root = root_ref.current;
    const container = root ? find_scroll_container(root) : null;

    snapshot_ref.current = container
      ? {
          container,
          height: container.scrollHeight,
          top: container.scrollTop,
          message_count,
        }
      : null;
    on_load_older();
  }, [message_count, on_load_older]);

  useLayoutEffect(() => {
    const snapshot = snapshot_ref.current;

    if (!snapshot) return;
    if (message_count === snapshot.message_count) {
      if (!is_loading) snapshot_ref.current = null;

      return;
    }

    snapshot_ref.current = null;
    const growth = snapshot.container.scrollHeight - snapshot.height;

    if (growth > 0) snapshot.container.scrollTop = snapshot.top + growth;
  }, [message_count, is_loading]);

  useEffect(() => {
    if (!has_older) return;
    const root = root_ref.current;
    const container = root ? find_scroll_container(root) : null;

    if (!container) return;
    let last_top = container.scrollTop;

    const handle_scroll = () => {
      const top = container.scrollTop;
      const moving_up = top < last_top;

      last_top = top;
      if (moving_up && top <= SCROLL_TOP_TRIGGER_PX) request_older();
    };

    container.addEventListener("scroll", handle_scroll, { passive: true });

    return () => container.removeEventListener("scroll", handle_scroll);
  }, [has_older, request_older]);

  if (!has_older) return null;

  return (
    <div ref={root_ref} className="flex justify-center pb-2">
      <button
        aria-busy={is_loading}
        className="flex items-center gap-1.5 rounded-[var(--aster-radius-control)] px-3 py-1.5 text-[13px] font-medium text-txt-secondary transition-colors hover:bg-[var(--aster-island-hover)] hover:text-txt-primary focus:outline-none focus-visible:bg-[var(--aster-island-hover)] disabled:cursor-default"
        disabled={is_loading}
        type="button"
        onClick={request_older}
      >
        {is_loading ? (
          <Spinner size="sm" />
        ) : (
          <ChevronUpIcon className="h-4 w-4" />
        )}
        {t("common.show_older_messages")}
      </button>
    </div>
  );
}
