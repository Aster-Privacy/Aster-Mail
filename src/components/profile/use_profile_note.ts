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
import type { RefObject } from "react";
import type { ProfileNoteSaveStatus } from "@aster/ui";

import { useState, useEffect, useRef, useCallback } from "react";

import {
  get_profile_note,
  note_exceeds_limit,
  save_profile_note,
  delete_profile_note,
} from "@/services/api/profile_notes";
import { use_auth } from "@/contexts/auth_context";

const note_cache = new Map<string, string>();

export function clear_profile_note_cache(): void {
  note_cache.clear();
}

function note_cache_key(email: string): string {
  return email.toLowerCase().trim();
}

interface UseProfileNoteOptions {
  focus_ref?: RefObject<HTMLTextAreaElement>;
}

export function use_profile_note(
  email: string,
  { focus_ref }: UseProfileNoteOptions = {},
) {
  const { has_keys } = use_auth();
  const [note, set_note] = useState("");
  const [is_loading, set_is_loading] = useState(true);
  const [save_status, set_save_status] =
    useState<ProfileNoteSaveStatus>("idle");
  const [original_note, set_original_note] = useState("");
  const [load_failed, set_load_failed] = useState(false);
  const [load_attempt, set_load_attempt] = useState(0);

  const debounce_timeout_ref = useRef<NodeJS.Timeout | null>(null);
  const saved_timeout_ref = useRef<NodeJS.Timeout | null>(null);
  const is_mounted_ref = useRef(true);
  const current_email_ref = useRef(email);
  const save_version_ref = useRef(0);
  const pending_save_ref = useRef<{
    content: string;
    email: string;
    original: string;
  } | null>(null);

  const flush_pending_save = useCallback(() => {
    const pending = pending_save_ref.current;

    if (!pending) return;

    pending_save_ref.current = null;

    const trimmed = pending.content.trim();

    if (trimmed === pending.original.trim()) return;
    if (note_exceeds_limit(trimmed)) return;

    note_cache.set(note_cache_key(pending.email), trimmed);

    const request =
      trimmed === ""
        ? delete_profile_note(pending.email)
        : save_profile_note(pending.email, trimmed);

    void request.catch(() => undefined);
  }, []);

  const clear_timeouts = useCallback(() => {
    if (debounce_timeout_ref.current) {
      clearTimeout(debounce_timeout_ref.current);
      debounce_timeout_ref.current = null;
    }
    if (saved_timeout_ref.current) {
      clearTimeout(saved_timeout_ref.current);
      saved_timeout_ref.current = null;
    }
  }, []);

  useEffect(() => {
    current_email_ref.current = email;
  }, [email]);

  const save_note = useCallback(
    async (content: string, target_email: string) => {
      if (!is_mounted_ref.current || !has_keys) return;
      if (!target_email || target_email.trim().length === 0) return;

      const trimmed = content.trim();

      if (note_exceeds_limit(trimmed)) {
        set_save_status("too_long");

        return;
      }

      const current_version = ++save_version_ref.current;

      if (trimmed === original_note.trim()) {
        set_save_status("idle");

        return;
      }

      set_save_status("saving");

      try {
        const response =
          trimmed === ""
            ? await delete_profile_note(target_email)
            : await save_profile_note(target_email, trimmed);

        if (!is_mounted_ref.current) return;
        if (current_email_ref.current !== target_email) return;
        if (save_version_ref.current !== current_version) return;

        if (response.error) {
          set_save_status("error");
        } else {
          set_original_note(trimmed);
          note_cache.set(note_cache_key(target_email), trimmed);
          set_save_status("saved");
          clear_timeouts();
          saved_timeout_ref.current = setTimeout(() => {
            if (
              is_mounted_ref.current &&
              save_version_ref.current === current_version
            ) {
              set_save_status("idle");
            }
          }, 2000);
        }
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        if (
          is_mounted_ref.current &&
          save_version_ref.current === current_version
        ) {
          set_save_status("error");
        }
      }
    },
    [original_note, has_keys, clear_timeouts],
  );

  const handle_change = useCallback(
    (value: string) => {
      set_note(value);
      clear_timeouts();

      if (note_exceeds_limit(value)) {
        pending_save_ref.current = null;
        set_save_status("too_long");

        return;
      }

      const target_email = current_email_ref.current;

      pending_save_ref.current = {
        content: value,
        email: target_email,
        original: original_note,
      };
      debounce_timeout_ref.current = setTimeout(() => {
        pending_save_ref.current = null;
        save_note(value, target_email);
      }, 1500);
    },
    [save_note, clear_timeouts, original_note],
  );

  const handle_blur = useCallback(() => {
    pending_save_ref.current = null;
    if (debounce_timeout_ref.current) {
      clearTimeout(debounce_timeout_ref.current);
      debounce_timeout_ref.current = null;
    }

    if (note.trim() !== original_note.trim()) {
      save_note(note, current_email_ref.current);
    }
  }, [note, original_note, save_note]);

  useEffect(() => {
    if (!has_keys) note_cache.clear();
  }, [has_keys]);

  useEffect(() => {
    is_mounted_ref.current = true;

    return () => {
      is_mounted_ref.current = false;
      flush_pending_save();
      clear_timeouts();
    };
  }, [clear_timeouts, flush_pending_save]);

  useEffect(() => {
    let cancelled = false;

    async function load_note() {
      if (!has_keys || !email || email.trim().length === 0) {
        set_is_loading(false);

        return;
      }

      clear_timeouts();
      save_version_ref.current++;
      set_load_failed(false);
      set_save_status("idle");

      const cached = note_cache.get(note_cache_key(email));

      if (cached !== undefined) {
        set_note(cached);
        set_original_note(cached);
        set_is_loading(false);
      } else {
        set_is_loading(true);
        set_note("");
        set_original_note("");
      }

      try {
        const response = await get_profile_note(email);

        if (cancelled) return;

        if (response.error) {
          if (cached === undefined) {
            set_load_failed(true);
            set_is_loading(false);
          }

          return;
        }

        const content = response.data?.content ?? "";

        note_cache.set(note_cache_key(email), content);
        if (cached === undefined || content !== cached) {
          if (
            cached === undefined ||
            (!pending_save_ref.current && !debounce_timeout_ref.current)
          ) {
            set_note(content);
            set_original_note(content);
          }
        }
      } catch (error) {
        if (import.meta.env.DEV) console.error(error);
        if (cancelled) return;
        if (cached === undefined) {
          set_load_failed(true);
          set_is_loading(false);
        }

        return;
      }

      set_is_loading(false);

      if (focus_ref) {
        setTimeout(() => {
          if (!cancelled && focus_ref.current) {
            focus_ref.current.focus();
          }
        }, 50);
      }
    }

    load_note();

    return () => {
      cancelled = true;
      flush_pending_save();
      clear_timeouts();
    };
  }, [
    email,
    has_keys,
    clear_timeouts,
    flush_pending_save,
    focus_ref,
    load_attempt,
  ]);

  const retry_load = useCallback(() => {
    set_load_attempt((attempt) => attempt + 1);
  }, []);

  const retry_save = useCallback(() => {
    clear_timeouts();
    pending_save_ref.current = null;
    save_note(note, current_email_ref.current);
  }, [clear_timeouts, note, save_note]);

  const is_available = has_keys && !!email && email.trim().length > 0;

  return {
    is_available,
    note,
    is_loading,
    load_failed,
    save_status,
    handle_change,
    handle_blur,
    retry_load,
    retry_save,
  };
}
