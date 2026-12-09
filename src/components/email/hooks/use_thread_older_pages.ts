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
import type { DecryptedThreadMessage } from "@/types/thread";

import {
  type Dispatch,
  type SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { fetch_and_decrypt_thread_messages } from "@/services/thread_service";
import {
  create_older_page_gate,
  merge_older_page,
  retain_older_messages,
} from "@/services/thread_older_pages";

interface UseThreadOlderPagesOptions {
  email_id: string | null | undefined;
  thread_token: string | null | undefined;
  our_email: string | undefined;
  is_trashed: boolean;
  is_spam: boolean;
  set_thread_messages: Dispatch<SetStateAction<DecryptedThreadMessage[]>>;
}

export function use_thread_older_pages({
  email_id,
  thread_token,
  our_email,
  is_trashed,
  is_spam,
  set_thread_messages,
}: UseThreadOlderPagesOptions) {
  const [older_cursor, set_older_cursor] = useState<string | null>(null);
  const [is_loading_older, set_is_loading_older] = useState(false);
  const gate_ref = useRef(create_older_page_gate());
  const older_loaded_ref = useRef(false);
  const loading_ref = useRef(false);
  const active_email_ref = useRef(email_id);

  useEffect(() => {
    active_email_ref.current = email_id;
    gate_ref.current.reset();
    older_loaded_ref.current = false;
    loading_ref.current = false;
    set_older_cursor(null);
    set_is_loading_older(false);
  }, [email_id]);

  const note_newest_page = useCallback(
    (cursor: string | null | undefined, for_email_id?: string | null) => {
      if (older_loaded_ref.current) return;
      if (
        for_email_id !== undefined &&
        for_email_id !== active_email_ref.current
      ) {
        return;
      }
      set_older_cursor(cursor ?? null);
    },
    [],
  );

  const merge_newest_page = useCallback(
    (
      previous: DecryptedThreadMessage[],
      newest_page: DecryptedThreadMessage[],
    ): DecryptedThreadMessage[] =>
      older_loaded_ref.current
        ? retain_older_messages(previous, newest_page)
        : newest_page,
    [],
  );

  const load_older_messages = useCallback(async () => {
    const cursor = older_cursor;

    if (!thread_token || !cursor || loading_ref.current) return;
    if (!gate_ref.current.claim(cursor)) return;

    const requested_for = active_email_ref.current;

    loading_ref.current = true;
    set_is_loading_older(true);
    try {
      const result = await fetch_and_decrypt_thread_messages(
        thread_token,
        our_email,
        { is_trashed, is_spam, before: cursor },
      );

      if (active_email_ref.current !== requested_for) return;
      if (!result.thread_data) {
        gate_ref.current.release(cursor);

        return;
      }

      older_loaded_ref.current = true;
      set_older_cursor(result.older_cursor ?? null);
      if (result.messages.length > 0) {
        set_thread_messages((prev) => merge_older_page(prev, result.messages));
      }
    } catch {
      if (active_email_ref.current === requested_for) {
        gate_ref.current.release(cursor);
      }
    } finally {
      if (active_email_ref.current === requested_for) {
        loading_ref.current = false;
        set_is_loading_older(false);
      }
    }
  }, [
    older_cursor,
    thread_token,
    our_email,
    is_trashed,
    is_spam,
    set_thread_messages,
  ]);

  return {
    has_older_messages: older_cursor !== null,
    is_loading_older,
    load_older_messages,
    note_newest_page,
    merge_newest_page,
  };
}
