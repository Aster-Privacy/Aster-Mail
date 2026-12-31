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
import {
  useLayoutEffect,
  useRef,
  type ReactElement,
  type RefObject,
} from "react";

import { SKELETON_DELAY_MS, use_delayed_flag } from "@/hooks/use_delayed_flag";

export const BODY_COVER_HOLD_MS = 200;
export const SWITCH_SKELETON_DELAY_MS = SKELETON_DELAY_MS;

const PERSISTENT_SELECTOR = "[data-toolbar-persist]";

export function use_steady_open(
  is_message_ready: boolean,
  toolbar: ReactElement | null,
): {
  toolbar_ref: RefObject<HTMLDivElement>;
  toolbar: ReactElement | null;
  is_message_uncovered: boolean;
  skeleton_delay_ms: number | undefined;
} {
  const toolbar_ref = useRef<HTMLDivElement>(null);
  const held_toolbar_ref = useRef<ReactElement | null>(null);
  const has_shown_ref = useRef(false);
  const hold_elapsed = use_delayed_flag(
    is_message_ready,
    BODY_COVER_HOLD_MS,
    0,
  );

  if (toolbar) held_toolbar_ref.current = toolbar;
  if (is_message_ready) has_shown_ref.current = true;

  const is_held = !toolbar && !!held_toolbar_ref.current;

  useLayoutEffect(() => {
    for (const child of Array.from(toolbar_ref.current?.children ?? [])) {
      const persists =
        child.matches(PERSISTENT_SELECTOR) ||
        !!child.querySelector(PERSISTENT_SELECTOR);

      child.toggleAttribute("inert", is_held && !persists);
    }
  });

  return {
    toolbar_ref,
    toolbar: toolbar ?? held_toolbar_ref.current,
    is_message_uncovered: is_message_ready && hold_elapsed,
    skeleton_delay_ms: has_shown_ref.current
      ? SWITCH_SKELETON_DELAY_MS
      : undefined,
  };
}
