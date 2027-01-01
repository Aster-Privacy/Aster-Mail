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
import type { ReactNode } from "react";

import { useCallback, useEffect, useRef, useState } from "react";
import { useHref, useLocation, useNavigate } from "react-router-dom";

import { SettingsPageBoundary } from "@/components/settings/settings_page_boundary";
import {
  FIRST_SETTINGS_TAB,
  SETTINGS_TAB_EVENT,
  consume_settings_tab,
} from "@/components/settings/settings_content_helpers";

function read_linked_tab(search: string): string | null {
  return new URLSearchParams(search).get("tab");
}

export function use_settings_tabs<T extends string>(
  tab_keys: readonly T[],
  default_tab: T,
) {
  const location = useLocation();
  const location_href = useHref(location);
  const navigate = useNavigate();
  const resolve_requested = useCallback(
    (candidate: string | null): T | null =>
      candidate && (tab_keys as readonly string[]).includes(candidate)
        ? (candidate as T)
        : null,
    [tab_keys],
  );

  const [first] = useState(() => {
    const asked = consume_settings_tab();
    const linked = read_linked_tab(location.search);
    const asked_match = resolve_requested(asked);
    const linked_match = resolve_requested(linked);

    return {
      tab: asked_match ?? linked_match,
      unsaved: asked_match,
      asked: asked_match ? null : asked,
      linked: linked_match ? null : linked,
    };
  });
  const asked_tab = useRef<string | null>(first.asked);
  const linked_tab = useRef<string | null>(first.linked);
  const unsaved_tab = useRef<T | null>(first.unsaved);
  const [active_tab, set_active_tab] = useState<T>(first.tab ?? default_tab);
  const [visited_tabs, set_visited_tabs] = useState<Set<T>>(
    () => new Set<T>([active_tab]),
  );

  const select_tab = useCallback((tab: T) => {
    set_active_tab(tab);
    set_visited_tabs((previous) => {
      if (previous.has(tab)) return previous;
      const next = new Set(previous);

      next.add(tab);

      return next;
    });
  }, []);

  const forget_requests = useCallback(() => {
    asked_tab.current = null;
    linked_tab.current = null;
    unsaved_tab.current = null;
  }, []);

  const save_tab = useCallback(
    (tab: T, replace: boolean) => {
      const params = new URLSearchParams(location.search);

      if (params.get("tab") === tab) return;
      params.set("tab", tab);
      navigate(
        {
          pathname: location.pathname,
          search: `?${params.toString()}`,
          hash: location.hash,
        },
        { replace, state: location.state, preventScrollReset: true },
      );
    },
    [location, navigate],
  );

  const handle_tab_change = useCallback(
    (tab: T) => {
      forget_requests();
      select_tab(tab);
      save_tab(tab, false);
    },
    [forget_requests, save_tab, select_tab],
  );

  const applied_search = useRef(location.search);

  useEffect(() => {
    if (applied_search.current === location.search) return;
    applied_search.current = location.search;
    const linked = read_linked_tab(location.search);
    const linked_match = resolve_requested(linked);

    linked_tab.current = linked_match ? null : linked;
    if (!linked_match && unsaved_tab.current) return;
    unsaved_tab.current = null;
    select_tab(linked_match ?? default_tab);
  }, [location.search, default_tab, resolve_requested, select_tab]);

  useEffect(() => {
    const asked = resolve_requested(asked_tab.current);
    const late_tab = asked ?? resolve_requested(linked_tab.current);

    if (!late_tab) return;
    forget_requests();
    if (asked) {
      consume_settings_tab();
      unsaved_tab.current = asked;
    }
    select_tab(late_tab);
  }, [forget_requests, resolve_requested, select_tab]);

  useEffect(() => {
    const tab = unsaved_tab.current;

    if (!tab) return;
    const shown_url = new URL(location_href, window.location.href).href;

    if (shown_url !== window.location.href) return;
    unsaved_tab.current = null;
    save_tab(tab, true);
  }, [location_href, resolve_requested, save_tab]);

  useEffect(() => {
    const handle_request = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail ?? null;

      if (detail === FIRST_SETTINGS_TAB && active_tab === default_tab) {
        forget_requests();

        return;
      }

      const requested =
        detail === FIRST_SETTINGS_TAB ? default_tab : resolve_requested(detail);

      if (!requested) {
        asked_tab.current = detail;

        return;
      }

      consume_settings_tab();
      handle_tab_change(requested);
    };

    window.addEventListener(SETTINGS_TAB_EVENT, handle_request);

    return () => window.removeEventListener(SETTINGS_TAB_EVENT, handle_request);
  }, [
    active_tab,
    default_tab,
    forget_requests,
    handle_tab_change,
    resolve_requested,
  ]);

  const render_tab = useCallback(
    (tab: T, content: ReactNode) => {
      if (!visited_tabs.has(tab)) return null;

      return (
        <div style={{ display: active_tab === tab ? "block" : "none" }}>
          <SettingsPageBoundary page={tab}>{content}</SettingsPageBoundary>
        </div>
      );
    },
    [active_tab, visited_tabs],
  );

  return { active_tab, handle_tab_change, render_tab };
}
