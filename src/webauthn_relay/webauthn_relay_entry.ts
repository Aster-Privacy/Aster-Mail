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
import {
  WEBAUTHN_RELAY_OPENER_ORIGINS,
  create_relay_listener,
  is_relay_page_origin,
  outcome_message,
  ready_message,
  run_relay_ceremony,
  type RelayOutcome,
  type RelayRequest,
} from "./webauthn_relay_protocol";
import {
  make_button,
  pick_palette,
  prepare_body,
  show_approval_message,
} from "./webauthn_relay_view";

import { ignore_error } from "@/lib/ignore_error";
import {
  CALENDAR_WEB_ORIGIN,
  NEW_CALENDAR_WEB_ORIGIN,
  NEW_MAIL_WEB_ORIGIN,
} from "@/lib/session_handoff/session_handoff_protocol";
import {
  get_active_language,
  get_translations_async,
} from "@/lib/i18n/translations";

const CLOSE_DELAY_MS = 400;

interface RelayStrings {
  title: string;
  body: string;
  continue_label: string;
  cancel_label: string;
  done: string;
  unavailable: string;
}

function fill(template: string, params: Record<string, string>): string {
  return template.replace(/\{\{(\w+)\}\}/g, (match, key: string) =>
    key in params ? params[key] : match,
  );
}

async function load_relay_strings(): Promise<
  (origin: string) => RelayStrings
> {
  const language = get_active_language();
  const t = await get_translations_async(language);

  document.documentElement.lang = language;

  return (origin: string) => {
    const app =
      origin === CALENDAR_WEB_ORIGIN || origin === NEW_CALENDAR_WEB_ORIGIN
        ? t.calendar.aster_calendar
        : t.common.aster_mail;

    return {
      title: t.passkeys.relay_title,
      body: fill(t.passkeys.relay_body, { app }),
      continue_label: t.common.continue,
      cancel_label: t.common.cancel,
      done: t.passkeys.relay_done,
      unavailable: t.passkeys.relay_unavailable,
    };
  };
}

function mount_prompt(
  strings: RelayStrings,
  on_continue: () => void,
  on_cancel: () => void,
): void {
  const palette = pick_palette(window);
  const panel = prepare_body(document, palette);
  const title = document.createElement("h1");
  const body = document.createElement("p");
  const actions = document.createElement("div");
  const cancel = make_button(document, strings.cancel_label, palette, false);
  const proceed = make_button(document, strings.continue_label, palette, true);

  title.textContent = strings.title;
  title.style.fontSize = "18px";
  title.style.margin = "0 0 12px";
  body.textContent = strings.body;
  body.style.fontSize = "14px";
  body.style.lineHeight = "1.5";
  body.style.color = palette.muted;
  body.style.margin = "0 0 20px";
  actions.style.display = "flex";
  actions.style.gap = "8px";

  cancel.addEventListener("click", on_cancel);
  proceed.addEventListener("click", (event) => {
    if (!event.isTrusted) return;
    proceed.disabled = true;
    cancel.disabled = true;
    on_continue();
  });

  actions.append(cancel, proceed);
  panel.append(title, body, actions);
  proceed.focus();
}

async function start_relay(): Promise<void> {
  const opener = window.opener as Window | null;
  const strings_for = await load_relay_strings();

  if (
    !opener ||
    opener === window ||
    !is_relay_page_origin(window.location.origin)
  ) {
    show_approval_message(
      document,
      window,
      strings_for(NEW_MAIL_WEB_ORIGIN).unavailable,
    );

    return;
  }

  let finished = false;

  const handle_request = (request: RelayRequest, origin: string) => {
    window.removeEventListener("message", listener);

    const strings = strings_for(origin);
    const finish = (outcome: RelayOutcome) => {
      if (finished) return;
      finished = true;

      try {
        opener.postMessage(outcome_message(request.id, outcome), origin);
      } catch (caught) {
        ignore_error("webauthn_relay:post_outcome", caught);
      }

      show_approval_message(document, window, strings.done);
      window.setTimeout(() => window.close(), CLOSE_DELAY_MS);
    };

    window.addEventListener("pagehide", () =>
      finish({ kind: "error", code: "cancelled" }),
    );

    mount_prompt(
      strings,
      () => {
        void run_relay_ceremony(
          {
            credentials: navigator.credentials,
            random_challenge: () =>
              window.crypto.getRandomValues(new Uint8Array(32)),
          },
          request,
        ).then(finish);
      },
      () => finish({ kind: "error", code: "cancelled" }),
    );
  };

  const listener = create_relay_listener(
    opener,
    window.location.hostname,
    handle_request,
  );

  window.addEventListener("message", listener);

  for (const origin of WEBAUTHN_RELAY_OPENER_ORIGINS) {
    try {
      opener.postMessage(ready_message(), origin);
    } catch (caught) {
      ignore_error("webauthn_relay:post_ready", caught);
    }
  }
}

void start_relay();
