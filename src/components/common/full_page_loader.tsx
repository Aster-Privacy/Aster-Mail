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
import type { TranslationKey } from "@/lib/i18n/types";

import { useEffect, useId, useState } from "react";

import { use_i18n } from "@/lib/i18n/context";
import {
  BOOT_LOADER_TEXT_KEYS,
  localize_boot_loader,
  strip_trailing_ellipsis,
  type BootLoaderLabels,
  type BootLoaderTextName,
} from "@/lib/boot_loader";
import {
  safe_session_get,
  safe_session_remove,
  safe_session_set,
} from "@/lib/safe_storage";

const SLOW_AFTER_MS = 8000;
const STALLED_AFTER_MS = 20000;

async function clear_cache_and_reload(): Promise<void> {
  try {
    if (window.caches) {
      const keys = await caches.keys();

      await Promise.all(keys.map((key) => caches.delete(key)));
    }

    if (navigator.serviceWorker) {
      const registrations = await navigator.serviceWorker.getRegistrations();

      await Promise.all(registrations.map((reg) => reg.unregister()));
    }
  } catch {
    /* ignore */
  }

  window.location.reload();
}

let active_count = 0;

const RELOAD_CLICK_COUNT_KEY = "aster_reload_click_count";
const CLEAR_CACHE_CLICK_THRESHOLD = 3;

function dismiss_loader() {
  const el = document.getElementById("initial-loader");

  safe_session_remove(RELOAD_CLICK_COUNT_KEY);

  if (!el) return;

  el.style.pointerEvents = "none";
  el.style.transition = "opacity 0.15s ease-out";
  el.style.opacity = "0";
  setTimeout(() => el.remove(), 150);
}

function handle_reload_click(): void {
  const count = Number(safe_session_get(RELOAD_CLICK_COUNT_KEY) || "0") + 1;

  if (count >= CLEAR_CACHE_CLICK_THRESHOLD) {
    safe_session_remove(RELOAD_CLICK_COUNT_KEY);
    clear_cache_and_reload();

    return;
  }

  safe_session_set(RELOAD_CLICK_COUNT_KEY, String(count));
  window.location.reload();
}

function build_labels(
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
): BootLoaderLabels {
  const names = Object.keys(BOOT_LOADER_TEXT_KEYS) as BootLoaderTextName[];
  const labels = {} as BootLoaderLabels;

  for (const name of names) {
    labels[name] = t(BOOT_LOADER_TEXT_KEYS[name]);
  }
  labels.loading = strip_trailing_ellipsis(labels.loading);

  return labels;
}

export function FullPageLoader() {
  const { t } = use_i18n();
  const gradient_id = useId();
  const labels = build_labels(t);
  const [static_present, set_static_present] = useState(
    () => !!document.getElementById("initial-loader"),
  );
  const [boot_state, set_boot_state] = useState("");

  useEffect(() => {
    localize_boot_loader(build_labels(t));
  }, [t]);

  useEffect(() => {
    const slow = window.setTimeout(() => set_boot_state("slow"), SLOW_AFTER_MS);
    const stalled = window.setTimeout(
      () => set_boot_state("stalled"),
      STALLED_AFTER_MS,
    );

    return () => {
      window.clearTimeout(slow);
      window.clearTimeout(stalled);
    };
  }, []);

  useEffect(() => {
    active_count++;

    return () => {
      active_count--;
      requestAnimationFrame(() => {
        if (active_count === 0) {
          dismiss_loader();
        }
      });
    };
  }, []);

  useEffect(() => {
    if (!static_present) return;

    const check_static_loader = () => {
      if (document.getElementById("initial-loader")) return false;
      set_static_present(false);

      return true;
    };
    const first_check = window.setTimeout(check_static_loader, 0);
    const interval = window.setInterval(() => {
      if (check_static_loader()) window.clearInterval(interval);
    }, 250);

    return () => {
      window.clearTimeout(first_check);
      window.clearInterval(interval);
    };
  }, [static_present]);

  if (static_present) return null;

  return (
    <div aria-busy="true" className="boot_screen" data-boot-state={boot_state}>
      <div aria-live="polite" className="boot_center">
        <svg
          aria-label={t("common.app_name")}
          className="boot_lockup"
          focusable="false"
          role="img"
        >
          <use href="#boot_lockup" />
        </svg>
        <div
          aria-label={labels.loading}
          className="boot_spinner"
          role="progressbar"
        >
          <svg aria-hidden="true" viewBox="0 0 36 36">
            <defs>
              <linearGradient id={gradient_id} x1="0" x2="1" y1="0" y2="1">
                <stop className="boot_arc_stop_soft" offset="0" />
                <stop className="boot_arc_stop" offset="1" />
              </linearGradient>
            </defs>
            <circle
              cx="18"
              cy="18"
              pathLength="100"
              r="15.5"
              style={{ stroke: "url(#" + gradient_id + ")" }}
            />
          </svg>
        </div>
        <div className="boot_below">
          <p className="boot_slow">{labels.stuck}</p>
          <button
            className="aster_btn aster_btn_depth aster_btn_md boot_retry"
            type="button"
            onClick={handle_reload_click}
          >
            {labels.try_again}
          </button>
          <button
            className="boot_clear"
            type="button"
            onClick={() => void clear_cache_and_reload()}
          >
            {labels.clear_cache}
          </button>
        </div>
      </div>
      <footer className="boot_footer">
        <nav aria-label={labels.legal} className="boot_legal">
          <a
            href="https://astermail.org/terms"
            rel="noopener noreferrer"
            target="_blank"
          >
            {labels.terms}
          </a>
          <span aria-hidden="true">{"\u00b7"}</span>
          <a
            href="https://astermail.org/privacy"
            rel="noopener noreferrer"
            target="_blank"
          >
            {labels.privacy}
          </a>
        </nav>
      </footer>
    </div>
  );
}
