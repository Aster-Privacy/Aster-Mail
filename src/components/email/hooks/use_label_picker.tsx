//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { MessageLabels } from "@/components/email/hooks/use_message_labels";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type RefObject,
} from "react";

import { TagPicker } from "@/components/tags/tag_picker";
import { KEYBOARD_LABELS_EVENT } from "@/constants/keyboard_shortcuts";

export function use_label_picker(labels: MessageLabels | undefined): {
  button_ref: RefObject<HTMLButtonElement | null>;
  more_ref: RefObject<HTMLButtonElement | null>;
  open_picker: () => void;
  keep_focus_in_picker: (event: Event) => void;
  picker: ReactElement | null;
} {
  const button_ref = useRef<HTMLButtonElement | null>(null);
  const more_ref = useRef<HTMLButtonElement | null>(null);
  const anchor_ref = useRef<HTMLElement | null>(null);
  const is_open_ref = useRef(false);
  const [open_for, set_open_for] = useState<string | null>(null);
  const email_id = labels?.email_id;
  const is_open = !!email_id && open_for === email_id;

  is_open_ref.current = is_open;

  const open_picker = useCallback(() => {
    if (!email_id) return;

    const button = button_ref.current;

    anchor_ref.current =
      button && button.getBoundingClientRect().width > 0
        ? button
        : (more_ref.current ?? button);
    is_open_ref.current = true;
    set_open_for(email_id);
  }, [email_id]);

  const close_picker = useCallback(() => {
    set_open_for(null);
    anchor_ref.current?.focus();
  }, []);

  const keep_focus_in_picker = useCallback((event: Event) => {
    if (is_open_ref.current) event.preventDefault();
  }, []);

  useEffect(() => {
    if (!email_id) return;

    const handle_shortcut = (event: Event) => {
      const detail = (event as CustomEvent<{ id: string }>).detail;

      if (detail?.id === email_id) open_picker();
    };

    window.addEventListener(KEYBOARD_LABELS_EVENT, handle_shortcut);

    return () =>
      window.removeEventListener(KEYBOARD_LABELS_EVENT, handle_shortcut);
  }, [email_id, open_picker]);

  return {
    button_ref,
    more_ref,
    open_picker,
    keep_focus_in_picker,
    picker:
      labels && is_open ? (
        <TagPicker
          is_open
          anchor_ref={anchor_ref}
          assigned_tag_tokens={labels.tokens}
          on_close={close_picker}
          on_toggle_tag={(tag_token, is_adding) =>
            void labels.toggle(tag_token, is_adding)
          }
        />
      ) : null,
  };
}
