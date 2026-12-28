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
  useRef,
  useEffect,
  useCallback,
  useImperativeHandle,
  useState,
  forwardRef,
} from "react";

import { useTheme } from "@/contexts/theme_context";
import { use_i18n } from "@/lib/i18n/context";
import { is_onion_host } from "@/lib/onion_host";
import { is_tauri } from "@/native/desktop_device_auth";

// Local development is exempt. The Cloudflare widget only accepts the
// production hostnames, so a localhost token always fails siteverify.
// Onion and Tauri desktop users are exempt too. The Cloudflare challenge
// iframe cannot load inside Tauri's WebView2 (tauri.localhost origin is
// blocked). The backend already exempts tauri-desktop from the captcha
// requirement server-side via the client_platform header. Prod web is
// unchanged.
const CAPTCHA_DISABLED_IN_DEV =
  import.meta.env.DEV && import.meta.env.MODE !== "test";

export const TURNSTILE_SITE_KEY =
  CAPTCHA_DISABLED_IN_DEV ||
  (typeof window !== "undefined" && (is_onion_host() || is_tauri()))
    ? ""
    : import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
const SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

interface TurnstileWidgetProps {
  on_verify: (token: string) => void;
  on_expire?: () => void;
  class_name?: string;
}

export interface TurnstileWidgetRef {
  reset: () => void;
  refresh: () => Promise<string>;
}

const REFRESH_TIMEOUT_MS = 15000;
const SCRIPT_TIMEOUT_MS = 10000;
const RETRY_DELAYS_MS = [1000, 3000, 6000];
const SLOW_RETRY_MS = 60000;
const TOKEN_LIFETIME_MS = 300000;

export type CreationTokenSource = () => Promise<string | null>;

let creation_token_source: CreationTokenSource | null = null;

export function set_creation_token_source(
  source: CreationTokenSource | null,
): void {
  creation_token_source = source;
}

export async function request_creation_token(): Promise<
  string | null | undefined
> {
  if (!creation_token_source) return undefined;

  return creation_token_source();
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: Record<string, unknown>,
      ) => string;
      reset: (widget_id: string) => void;
      remove: (widget_id: string) => void;
    };
  }
}

const TURNSTILE_LANGUAGE_BY_APP_LOCALE: Record<string, string> = {
  en: "en",
  es: "es",
  fr: "fr",
  de: "de",
  it: "it",
  pt: "pt-br",
  "zh-CN": "zh-cn",
  "zh-TW": "zh-tw",
  ja: "ja",
  ko: "ko",
  ar: "ar-eg",
  ru: "ru",
  nl: "nl",
  pl: "pl",
  tr: "tr",
};

function turnstile_language(language: string): string {
  return (
    TURNSTILE_LANGUAGE_BY_APP_LOCALE[language] ??
    TURNSTILE_LANGUAGE_BY_APP_LOCALE[language.split("-")[0]] ??
    "auto"
  );
}

let script_loaded = false;
let script_loading = false;
let script_element: HTMLScriptElement | null = null;
const load_callbacks: ((ok: boolean) => void)[] = [];

function settle_load(ok: boolean) {
  script_loading = false;
  load_callbacks.forEach((cb) => cb(ok));
  load_callbacks.length = 0;
}

function load_turnstile_script(): Promise<boolean> {
  if (script_loaded && window.turnstile) return Promise.resolve(true);

  return new Promise((resolve) => {
    if (script_loading) {
      load_callbacks.push(resolve);

      return;
    }

    script_loading = true;
    load_callbacks.push(resolve);

    if (script_element) {
      script_element.remove();
      script_element = null;
    }

    const script = document.createElement("script");
    const finish = (ok: boolean) => {
      if (script_element !== script || !script_loading) return;
      window.clearTimeout(timer);
      script_loaded = ok;
      if (!ok) {
        script.remove();
        script_element = null;
      }
      settle_load(ok);
    };
    const timer = window.setTimeout(() => finish(false), SCRIPT_TIMEOUT_MS);

    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => finish(!!window.turnstile);
    script.onerror = () => finish(false);
    script_element = script;
    document.head.appendChild(script);
  });
}

export const TurnstileWidget = forwardRef<
  TurnstileWidgetRef,
  TurnstileWidgetProps
>(({ on_verify, on_expire, class_name }, ref) => {
  const container_ref = useRef<HTMLDivElement>(null);
  const widget_id_ref = useRef<string | null>(null);
  const on_verify_ref = useRef(on_verify);
  const on_expire_ref = useRef(on_expire);
  const pending_ref = useRef(new Set<(token: string) => void>());
  const retry_timer_ref = useRef(0);
  const failures_ref = useRef(0);
  const token_at_ref = useRef(0);
  const [attempt, set_attempt] = useState(0);
  const [failed, set_failed] = useState(false);
  const { theme } = useTheme();
  const { t, language } = use_i18n();

  on_verify_ref.current = on_verify;
  on_expire_ref.current = on_expire;

  const clear_retry = useCallback(() => {
    window.clearTimeout(retry_timer_ref.current);
    retry_timer_ref.current = 0;
  }, []);

  const settle_pending = useCallback((token: string) => {
    Array.from(pending_ref.current).forEach((finish) => finish(token));
  }, []);

  const drop_token = useCallback(() => {
    token_at_ref.current = 0;
    on_expire_ref.current?.();
  }, []);

  const destroy_widget = useCallback(() => {
    const widget_id = widget_id_ref.current;

    widget_id_ref.current = null;
    if (!widget_id || !window.turnstile) return;
    try {
      window.turnstile.remove(widget_id);
    } catch {
      return;
    }
  }, []);

  const rebuild = useCallback(() => {
    clear_retry();
    set_failed(false);
    set_attempt((n) => n + 1);
  }, [clear_retry]);

  const give_up = useCallback(() => {
    destroy_widget();
    set_failed(true);
    settle_pending("");
  }, [destroy_widget, settle_pending]);

  const recover = useCallback(() => {
    drop_token();
    if (retry_timer_ref.current) return;

    const delay = RETRY_DELAYS_MS[failures_ref.current];

    failures_ref.current += 1;

    if (delay !== undefined) {
      retry_timer_ref.current = window.setTimeout(rebuild, delay);

      return;
    }

    give_up();
    retry_timer_ref.current = window.setTimeout(() => {
      retry_timer_ref.current = 0;
      if (document.visibilityState === "hidden" || !navigator.onLine) return;
      rebuild();
    }, SLOW_RETRY_MS);
  }, [drop_token, give_up, rebuild]);

  const retry_now = useCallback(() => {
    failures_ref.current = 0;
    rebuild();
  }, [rebuild]);

  const reset = useCallback(() => {
    token_at_ref.current = 0;

    if (failures_ref.current > 0) {
      retry_now();

      return;
    }

    if (widget_id_ref.current && window.turnstile) {
      window.turnstile.reset(widget_id_ref.current);
    }
  }, [retry_now]);

  const refresh = useCallback(() => {
    if (!TURNSTILE_SITE_KEY) return Promise.resolve("");

    return new Promise<string>((resolve) => {
      let timer = 0;
      const finish = (token: string) => {
        if (!pending_ref.current.delete(finish)) return;
        window.clearTimeout(timer);
        resolve(token);
      };

      pending_ref.current.add(finish);
      timer = window.setTimeout(() => finish(""), REFRESH_TIMEOUT_MS);
      reset();
    });
  }, [reset]);

  useImperativeHandle(ref, () => ({ reset, refresh }), [reset, refresh]);

  useEffect(
    () => () => {
      clear_retry();
      settle_pending("");
    },
    [clear_retry, settle_pending],
  );

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY) return;

    const on_wake = () => {
      if (document.visibilityState === "hidden") return;

      if (failures_ref.current > 0) {
        retry_now();
      } else if (
        token_at_ref.current &&
        Date.now() - token_at_ref.current >= TOKEN_LIFETIME_MS
      ) {
        drop_token();
        reset();
      }
    };

    document.addEventListener("visibilitychange", on_wake);
    window.addEventListener("online", on_wake);
    window.addEventListener("pageshow", on_wake);

    return () => {
      document.removeEventListener("visibilitychange", on_wake);
      window.removeEventListener("online", on_wake);
      window.removeEventListener("pageshow", on_wake);
    };
  }, [drop_token, reset, retry_now]);

  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !container_ref.current) return;

    let mounted = true;

    load_turnstile_script().then((ok) => {
      if (!mounted) return;

      if (!ok || !container_ref.current || !window.turnstile) {
        recover();

        return;
      }

      destroy_widget();
      container_ref.current.innerHTML = "";

      try {
        widget_id_ref.current = window.turnstile.render(container_ref.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme,
          language: turnstile_language(language),
          retry: "never",
          callback: (token: string) => {
            if (!mounted) return;
            clear_retry();
            failures_ref.current = 0;
            token_at_ref.current = Date.now();
            settle_pending(token);
            on_verify_ref.current(token);
          },
          "expired-callback": () => {
            if (mounted) drop_token();
          },
          "timeout-callback": () => {
            if (mounted) drop_token();
          },
          "error-callback": () => {
            if (mounted) recover();

            return true;
          },
          "unsupported-callback": () => {
            if (!mounted) return;
            drop_token();
            give_up();
          },
        });
      } catch {
        recover();
      }
    });

    return () => {
      mounted = false;
      destroy_widget();
    };
  }, [
    theme,
    attempt,
    language,
    clear_retry,
    destroy_widget,
    drop_token,
    give_up,
    recover,
    settle_pending,
  ]);

  if (!TURNSTILE_SITE_KEY) return null;

  return (
    <div className={class_name || "flex justify-center mt-4"}>
      {failed ? (
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-xs text-txt-muted max-w-[18rem] leading-relaxed">
            {t("auth.captcha_load_failed")}
          </p>
          <button
            className="aster_btn aster_btn_secondary aster_btn_sm"
            type="button"
            onClick={retry_now}
          >
            {t("common.try_again")}
          </button>
        </div>
      ) : (
        <div style={{ overflow: "hidden" }}>
          <div
            ref={container_ref}
            style={{ colorScheme: theme, margin: -3, lineHeight: 0 }}
          />
        </div>
      )}
    </div>
  );
});

TurnstileWidget.displayName = "TurnstileWidget";
