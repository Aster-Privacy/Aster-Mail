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
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { use_preferences } from "@/contexts/preferences_context";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import {
  type TranslationRequest,
  use_translation_request,
  use_translation_request_scope,
} from "@/components/email/translation_request_store";
import {
  derive_accepted_languages,
  primary_target,
} from "@/services/translation/accepted_languages";
import {
  mark_translated,
  restore_originals,
  restore_translated,
} from "@/services/translation/dom_translate";
import {
  has_limited_quality,
  type LanguageCode,
  normalize_language,
} from "@/services/translation/engine_types";
import {
  decide_translation,
  should_keep_translation,
} from "@/services/translation/language_detect";
import {
  grant_route_consent,
  route_consent_granted,
} from "@/services/translation/download_consent";
import { load_translate_document } from "@/services/translation/load_translate_document";
import { ignore_error } from "@/lib/ignore_error";

export { load_translate_document };

export type TranslationStatus =
  | "idle"
  | "offer"
  | "translating"
  | "translated"
  | "unsupported"
  | "unavailable";

export interface EmailTranslationControl {
  status: TranslationStatus;
  source_language: LanguageCode | null;
  target_language: LanguageCode;
  limited_quality: boolean;
  download_bytes: number;
  showing_original: boolean;
  translated_subject: string | null;
  translate: () => void;
  show_original: () => void;
  on_document_ready: (
    body: HTMLElement,
    request_remeasure: () => void,
    hold_reveal?: RevealHold,
  ) => () => void;
}

export interface EmailTranslationInput {
  account_id: string;
  email_id: string;
  subject: string;
  translatable: boolean;
  awaiting_safety_check?: boolean;
}

export type RevealHold = (until: Promise<void>) => void;

export const TRANSLATION_HOLD_LIMIT_MS = 4000;

interface RenderTarget {
  body: HTMLElement;
  remeasure: () => void;
}

function read_body_text(body: HTMLElement): string {
  const text = body.innerText || body.textContent || "";

  return text.slice(0, 20000);
}

const BODY_FADE_OUT_MS = 110;
const BODY_FADE_OUT = `opacity ${BODY_FADE_OUT_MS}ms cubic-bezier(0.3, 0, 1, 1)`;
const BODY_FADE_IN = "opacity 220ms cubic-bezier(0, 0, 0, 1)";
const BODY_SETTLE_OPACITY = "0.45";

interface PendingSwap {
  timer: number;
  run: () => void;
}

const pending_swaps = new WeakMap<HTMLElement, PendingSwap>();

function flush_pending_swap(body: HTMLElement): void {
  const pending = pending_swaps.get(body);

  if (!pending) return;

  window.clearTimeout(pending.timer);
  pending.run();
}

function settle_body(
  body: HTMLElement,
  remeasure: () => void,
  reduce_motion: boolean,
): void {
  flush_pending_swap(body);
  remeasure();

  if (reduce_motion) return;

  body.style.transition = "none";
  body.style.opacity = BODY_SETTLE_OPACITY;
  void body.offsetWidth;
  body.style.transition = BODY_FADE_IN;
  body.style.opacity = "";
}

function swap_body(
  body: HTMLElement,
  mutate: () => void,
  remeasure: () => void,
  reduce_motion: boolean,
): void {
  flush_pending_swap(body);

  if (reduce_motion) {
    mutate();
    remeasure();

    return;
  }

  const run = () => {
    pending_swaps.delete(body);
    mutate();
    remeasure();
    body.style.transition = BODY_FADE_IN;
    body.style.opacity = "";
  };

  body.style.transition = BODY_FADE_OUT;
  body.style.opacity = "0";
  pending_swaps.set(body, {
    timer: window.setTimeout(run, BODY_FADE_OUT_MS),
    run,
  });
}

export function use_email_translation({
  account_id,
  email_id,
  subject,
  translatable,
  awaiting_safety_check = false,
}: EmailTranslationInput): EmailTranslationControl {
  const { preferences } = use_preferences();
  const { language: ui_locale } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const reduce_motion_ref = useRef(reduce_motion);

  reduce_motion_ref.current = reduce_motion;

  const accepted = useMemo(
    () =>
      derive_accepted_languages(
        preferences.translate_languages,
        ui_locale,
        typeof navigator !== "undefined" ? navigator.languages : [],
      ),
    [preferences.translate_languages, ui_locale],
  );

  const target_language = useMemo(
    () => primary_target(accepted, ui_locale),
    [accepted, ui_locale],
  );

  const never_languages = useMemo(() => {
    const set = new Set<LanguageCode>();

    for (const value of preferences.translate_never_languages) {
      const code = normalize_language(value);

      if (code) set.add(code);
    }

    return set;
  }, [preferences.translate_never_languages]);

  const configured_accepted = useMemo(() => {
    const result: LanguageCode[] = [];

    for (const value of preferences.translate_languages) {
      const code = normalize_language(value);

      if (code && !result.includes(code)) result.push(code);
    }

    return result;
  }, [preferences.translate_languages]);

  const mode = preferences.translate_incoming;
  const request = use_translation_request(email_id);

  use_translation_request_scope(email_id);

  const requested_language =
    request && request.language !== target_language ? request.language : null;

  const [status, set_status] = useState<TranslationStatus>("idle");
  const [source_language, set_source_language] = useState<LanguageCode | null>(
    null,
  );
  const [showing_original, set_showing_original] = useState(false);
  const [translated_subject, set_translated_subject] = useState<string | null>(
    null,
  );
  const [download_bytes, set_download_bytes] = useState(0);
  const showing_original_ref = useRef(showing_original);

  showing_original_ref.current = showing_original;

  const target_ref = useRef<RenderTarget | null>(null);
  const abort_ref = useRef<AbortController | null>(null);
  const handled_request_ref = useRef<TranslationRequest | undefined>(undefined);
  const source_ref = useRef<LanguageCode | null>(null);
  const last_translated_subject_ref = useRef<string | null>(null);
  const status_ref = useRef<TranslationStatus>(status);
  const config_ref = useRef({
    mode,
    target_language,
    configured_accepted,
    never_languages,
    requested_language,
  });

  config_ref.current = {
    mode,
    target_language,
    configured_accepted,
    never_languages,
    requested_language,
  };
  status_ref.current = status;

  const abort_active = useCallback(() => {
    abort_ref.current?.abort();
    abort_ref.current = null;
  }, []);

  const release_ref = useRef<(() => void) | null>(null);

  const release_hold = useCallback(() => release_ref.current?.(), []);

  const open_hold = useCallback((hold_reveal: RevealHold) => {
    let resolve: () => void = () => {};
    const until = new Promise<void>((done) => {
      resolve = done;
    });
    const release = () => {
      window.clearTimeout(timer);
      release_ref.current = null;
      resolve();
    };
    const timer = window.setTimeout(() => {
      if (abort_ref.current) set_status("translating");
      release();
    }, TRANSLATION_HOLD_LIMIT_MS);

    release_ref.current = release;
    hold_reveal(until);
  }, []);

  useEffect(() => {
    abort_active();
    release_hold();
    target_ref.current = null;
    source_ref.current = null;
    last_translated_subject_ref.current = null;
    set_status("idle");
    set_source_language(null);
    set_showing_original(false);
    set_translated_subject(null);
    set_download_bytes(0);
  }, [email_id, abort_active, release_hold]);

  useEffect(
    () => () => {
      abort_active();
      release_hold();
    },
    [abort_active, release_hold],
  );

  const run_translation = useCallback(
    async (from: LanguageCode) => {
      const render = target_ref.current;
      const { target_language: to } = config_ref.current;

      if (!render || from === to) return;

      abort_active();

      const controller = new AbortController();

      abort_ref.current = controller;

      if (!release_ref.current) {
        set_download_bytes(0);
        set_status("translating");
      }

      let translator: Awaited<ReturnType<typeof load_translate_document>>;

      try {
        translator = await load_translate_document();
      } catch (caught) {
        ignore_error(
          "components/email/hooks/use_email_translation:run_translation",
          caught,
        );

        if (controller.signal.aborted) return;

        render.remeasure();
        set_source_language(from);
        set_status("unavailable");
        release_hold();

        return;
      }

      if (controller.signal.aborted) return;

      const result = await translator.translate_message_body({
        root: render.body,
        account_id,
        message_id: email_id,
        from,
        to,
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      set_source_language(from);

      if (!result.translated) {
        render.remeasure();
        set_status(result.unsupported ? "unsupported" : "unavailable");
        release_hold();

        return;
      }

      const translate_subject = () =>
        translator.translate_plain_text(subject, from, to, controller.signal);
      const apply_subject = (next_subject: string | null) => {
        last_translated_subject_ref.current = next_subject;
        set_translated_subject(next_subject);
      };

      if (release_ref.current) {
        const next_subject = await translate_subject().catch(
          (caught: unknown) => {
            ignore_error(
              "components/email/hooks/use_email_translation:translate_subject",
              caught,
            );

            return null;
          },
        );

        if (controller.signal.aborted) return;

        render.remeasure();
        apply_subject(next_subject);
        set_showing_original(false);
        set_status("translated");
        release_hold();

        return;
      }

      settle_body(render.body, render.remeasure, reduce_motion_ref.current);
      set_showing_original(false);
      set_status("translated");

      const next_subject = await translate_subject();

      if (controller.signal.aborted) return;

      apply_subject(next_subject);
    },
    [account_id, email_id, subject, abort_active, release_hold],
  );

  const offer_translation = useCallback(
    async (from: LanguageCode, automatic: boolean) => {
      const { target_language: to } = config_ref.current;
      const bytes = await load_translate_document().then(
        (translator) => translator.pending_download_bytes(from, to),
        (caught: unknown) => {
          ignore_error(
            "components/email/hooks/use_email_translation:offer_translation",
            caught,
          );

          return 0;
        },
      );

      if (source_ref.current !== from) return;

      if (automatic && (bytes === 0 || route_consent_granted(from, to))) {
        void run_translation(from);

        return;
      }

      set_source_language(from);
      set_download_bytes(bytes);
      set_status("offer");
      release_hold();
    },
    [run_translation, release_hold],
  );

  const run_detection = useCallback(
    (body: HTMLElement): boolean => {
      const {
        mode: current_mode,
        configured_accepted: current_configured,
        never_languages: current_never,
        target_language: current_target,
        requested_language: current_request,
      } = config_ref.current;

      if (current_request) {
        source_ref.current = current_request;
        void offer_translation(current_request, true);

        return true;
      }

      const eligible = translatable || awaiting_safety_check;
      const decision = decide_translation({
        mode: current_mode,
        translatable: eligible,
        message_id: email_id,
        body_text:
          current_mode !== "off" && eligible ? read_body_text(body) : "",
        target: current_target,
        configured_accepted: current_configured,
        never_languages: current_never,
      });

      if (decision.kind === "idle") {
        abort_active();
        source_ref.current = null;
        set_source_language(null);
        set_status("idle");
        set_download_bytes(0);
        release_hold();

        return false;
      }

      if (!translatable) return true;

      source_ref.current = decision.language;
      void offer_translation(decision.language, decision.kind === "translate");

      return true;
    },
    [
      email_id,
      translatable,
      awaiting_safety_check,
      offer_translation,
      abort_active,
      release_hold,
    ],
  );

  const on_document_ready = useCallback(
    (
      body: HTMLElement,
      request_remeasure: () => void,
      hold_reveal?: RevealHold,
    ) => {
      target_ref.current = { body, remeasure: request_remeasure };

      release_hold();

      if (run_detection(body) && hold_reveal) open_hold(hold_reveal);

      return () => {
        abort_active();
        release_hold();

        if (target_ref.current?.body === body) {
          target_ref.current = null;
        }
      };
    },
    [run_detection, abort_active, release_hold, open_hold],
  );

  const restore_body = useCallback(() => {
    const render = target_ref.current;

    abort_active();
    release_hold();

    if (render) flush_pending_swap(render.body);

    if (render && !showing_original_ref.current) {
      restore_originals(render.body);
      render.remeasure();
    }

    last_translated_subject_ref.current = null;
    set_showing_original(false);
    set_translated_subject(null);
  }, [abort_active, release_hold]);

  const revoke_translation = useCallback(() => {
    restore_body();
    source_ref.current = null;
    set_source_language(null);
    set_download_bytes(0);
    set_status("idle");
  }, [restore_body]);

  useEffect(() => {
    if (!request || handled_request_ref.current === request) return;

    handled_request_ref.current = request;

    const render = target_ref.current;

    if (!render) return;

    restore_body();
    run_detection(render.body);
  }, [request, restore_body, run_detection]);

  useEffect(() => {
    const render = target_ref.current;

    if (!render) return;

    const current_status = status_ref.current;

    if (current_status === "translating" || current_status === "translated") {
      if (config_ref.current.requested_language) return;

      const {
        mode: current_mode,
        target_language: current_target,
        configured_accepted: current_configured,
        never_languages: current_never,
      } = config_ref.current;

      const keep = should_keep_translation({
        mode: current_mode,
        translatable,
        source: source_ref.current,
        target: current_target,
        configured_accepted: current_configured,
        never_languages: current_never,
      });

      if (!keep) revoke_translation();

      return;
    }

    run_detection(render.body);
  }, [
    mode,
    configured_accepted,
    never_languages,
    translatable,
    run_detection,
    revoke_translation,
  ]);

  const translate = useCallback(() => {
    const from = source_ref.current;

    if (!from) return;

    grant_route_consent(from, config_ref.current.target_language);
    set_download_bytes(0);

    void run_translation(from);
  }, [run_translation]);

  const show_original = useCallback(() => {
    const render = target_ref.current;

    if (!render) return;

    const target = config_ref.current.target_language;

    if (showing_original) {
      swap_body(
        render.body,
        () => {
          restore_translated(render.body);
          mark_translated(render.body, target);
        },
        render.remeasure,
        reduce_motion_ref.current,
      );
      set_showing_original(false);
      set_translated_subject(last_translated_subject_ref.current);

      return;
    }

    swap_body(
      render.body,
      () => restore_originals(render.body),
      render.remeasure,
      reduce_motion_ref.current,
    );
    set_showing_original(true);
    set_translated_subject(null);
  }, [showing_original]);

  return {
    status,
    source_language,
    target_language,
    limited_quality: source_language
      ? has_limited_quality(source_language)
      : false,
    download_bytes,
    showing_original,
    translated_subject,
    translate,
    show_original,
    on_document_ready,
  };
}
