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
import { use_held_view } from "@/components/email/inbox/held_view_context";
import { route_for_view } from "@/components/email/inbox/view_route";
import type { SearchResultItem } from "@/hooks/use_search";
import type { FormatOptions } from "@/utils/date_format";

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { useLocation } from "react-router-dom";
import {
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  AdjustmentsHorizontalIcon,
  PaperClipIcon,
  CalendarIcon,
  UserIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/solid";
import { XMarkIcon } from "@heroicons/react/20/solid";

import { AdvancedFilterModal } from "@/components/search/advanced_filter_modal";
import { SearchContentBanner } from "@/components/search/search_content_banner";
import { search_panel_span } from "@/components/search/search_panel_span";
import {
  SEARCH_PREVIEW_ROW_LAYOUT,
  SearchPreviewSkeleton,
} from "@/components/search/search_results_list";
import { CorrectionNotice } from "@/components/search/correction_notice";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { use_search_sender_trust } from "@/hooks/use_sender_trust";
import { cn, is_aster_trusted_sender } from "@/lib/utils";
import {
  format_date,
  format_date_short,
  format_time,
  get_zoned_parts,
} from "@/utils/date_format";
import {
  apply_highlights,
  compute_highlight_ranges,
  extract_query_terms,
  use_search,
} from "@/hooks/use_search";
import { is_page_search_route, set_page_search } from "@/hooks/use_page_search";
import { use_i18n } from "@/lib/i18n/context";
import { has_open_overlay_layer } from "@/lib/overlay_layer_stack";
import { use_preferences } from "@/contexts/preferences_context";
import { use_folders } from "@/hooks/use_folders";
import { use_tags } from "@/hooks/use_tags";
import {
  build_label_name_to_tokens,
  meets_min_search_length,
  scope_search_query,
  scope_search_query_to_list,
  search_list_scope_for_path,
  search_list_scope_name,
  search_placeholder_label_key,
  search_view_for_path,
} from "@/utils/search_query";
import { is_composing } from "@/utils/ime";
import {
  apply_date_preset,
  date_preset_of_query,
} from "@/utils/search_date_presets";
import {
  ends_with_bare_operator,
  has_operator,
  toggle_operator,
} from "@/utils/search_operators";
import { sender_logo_auth_ok } from "@/lib/sender_logo_gate";

const DEBOUNCE_MS = 180;
const PREVIEW_LIMIT = 5;
const PREVIEW_DEBOUNCE_MS = 90;

interface SearchBarProps {
  is_pill?: boolean;
  is_full_width?: boolean;
  on_result_click?: (id: string) => void;
  on_search_submit?: (query: string) => void;
  search_context?: string;
}

export function next_preview_index(
  current: number,
  step: 1 | -1,
  count: number,
): number {
  const next = current + step;

  if (next >= count) return -1;
  if (next < -1) return count - 1;

  return next;
}

interface AnchorRect {
  top: number;
  left: number;
  width: number;
  bottom: number;
}

export function SearchBar({
  is_pill,
  is_full_width = false,
  on_result_click,
  on_search_submit,
  search_context,
}: SearchBarProps) {
  const { t } = use_i18n();
  const location = useLocation();
  const held_view = use_held_view();
  const scope_path = held_view
    ? route_for_view(held_view).split("?")[0]
    : location.pathname;
  const scope_view = search_view_for_path(scope_path);
  const scope_label_key = search_placeholder_label_key(scope_view);
  const { state: folders_state } = use_folders();
  const { state: tags_state } = use_tags();
  const list_scope = useMemo(
    () => search_list_scope_for_path(scope_path),
    [scope_path],
  );
  const list_scope_name = useMemo(
    () =>
      search_list_scope_name(
        list_scope,
        folders_state.folders,
        tags_state.tags,
      ),
    [list_scope, folders_state.folders, tags_state.tags],
  );
  const label_name_to_tokens = useMemo(
    () => build_label_name_to_tokens(folders_state.folders, tags_state.tags),
    [folders_state.folders, tags_state.tags],
  );
  const is_page_filter = is_page_search_route(location.pathname);
  const page_filter_placeholder = `${t("mail.search_in")} ${
    location.pathname === "/contacts"
      ? t("common.contacts")
      : t("common.subscriptions")
  }`;
  const input_ref = useRef<HTMLInputElement>(null);
  const wrapper_ref = useRef<HTMLDivElement>(null);
  const dropdown_ref = useRef<HTMLDivElement>(null);
  const debounce_ref = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panel_id = useId();
  const [active_index, set_active_index] = useState(-1);

  const [query, set_query] = useState(search_context || "");
  const [is_open, set_is_open] = useState(false);
  const [rect, set_rect] = useState<AnchorRect | null>(null);
  const [is_advanced_open, set_is_advanced_open] = useState(false);

  const last_search_context_ref = useRef(search_context);

  useEffect(() => {
    const had_search = !!last_search_context_ref.current;

    last_search_context_ref.current = search_context;
    if (search_context === undefined) {
      if (!had_search) return;
      if (debounce_ref.current) clearTimeout(debounce_ref.current);
      set_query("");

      return;
    }
    set_query((prev) => (prev === search_context ? prev : search_context));
  }, [search_context]);

  const {
    state: search_state,
    search,
    dismiss_correction,
    clear_results,
    clear_index,
    start_index_build,
  } = use_search();
  const { preferences, update_preference } = use_preferences();
  const content_search_enabled = preferences.search_encrypted_content;

  const handle_enable_content_search = useCallback(() => {
    update_preference("search_encrypted_content", true, true);
    start_index_build(true);
  }, [update_preference, start_index_build]);

  const handle_disable_content_search = useCallback(() => {
    update_preference("search_encrypted_content", false, true);
    clear_index();
  }, [update_preference, clear_index]);

  const is_view_scoped = !is_page_filter && !search_context;
  const scope_query = useCallback(
    (raw: string) =>
      is_view_scoped
        ? scope_search_query_to_list(
            scope_search_query(raw, scope_view),
            list_scope,
            list_scope_name,
          )
        : raw.trim(),
    [is_view_scoped, scope_view, list_scope, list_scope_name],
  );

  const close = useCallback(() => {
    set_is_open(false);
    window.dispatchEvent(new Event("aster:search-closed"));
  }, []);

  const submit_query = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();

      if (!on_search_submit) return;
      if (trimmed.length === 0) {
        on_search_submit("");

        return;
      }
      if (!meets_min_search_length(trimmed)) return;
      if (ends_with_bare_operator(trimmed)) return;
      on_search_submit(scope_query(trimmed));
    },
    [on_search_submit, scope_query],
  );

  const submit_full = useCallback(
    (q: string) => {
      if (ends_with_bare_operator(q)) return;
      if (on_search_submit) on_search_submit(scope_query(q));
      close();
      input_ref.current?.blur();
    },
    [on_search_submit, scope_query, close],
  );

  const handle_advanced_submit = useCallback(
    (q: string) => {
      const scoped = scope_query(q);

      set_query(scoped);
      on_search_submit?.(scoped);
    },
    [on_search_submit, scope_query],
  );

  const handle_change = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    set_query(value);
    if (is_page_filter) {
      set_page_search(value);

      return;
    }
    if (debounce_ref.current) clearTimeout(debounce_ref.current);
    if (value.trim().length > 0) return;
    debounce_ref.current = setTimeout(() => submit_query(value), DEBOUNCE_MS);
  };

  const handle_clear = () => {
    set_query("");
    if (is_page_filter) {
      set_page_search("");
      input_ref.current?.focus();

      return;
    }
    submit_query("");
    input_ref.current?.focus();
  };

  const apply_chip_query = (next: string) => {
    set_query(next);
    if (debounce_ref.current) clearTimeout(debounce_ref.current);
    submit_query(next);
    input_ref.current?.focus();
  };

  const is_attachment_chip_active = has_operator(query, "has", "attachment");
  const is_week_chip_active = date_preset_of_query(query) === "last_7_days";

  const handle_attachment_chip = () => {
    apply_chip_query(toggle_operator(query, "has", "attachment"));
  };

  const handle_week_chip = () => {
    apply_chip_query(
      apply_date_preset(query, is_week_chip_active ? "any" : "last_7_days"),
    );
  };

  const handle_from_chip = () => {
    if (!ends_with_bare_operator(query)) {
      const trimmed = query.trim();

      set_query(trimmed ? `${trimmed} from:` : "from:");
    }
    if (debounce_ref.current) clearTimeout(debounce_ref.current);
    input_ref.current?.focus();
  };

  const handle_key_down = (e: React.KeyboardEvent) => {
    if (is_composing(e)) return;

    if (e.key === "Escape") {
      e.preventDefault();
      close();
      input_ref.current?.blur();

      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      if (!is_panel_open || preview_results.length === 0) return;
      e.preventDefault();
      set_active_index(
        next_preview_index(
          active_index,
          e.key === "ArrowDown" ? 1 : -1,
          preview_results.length,
        ),
      );

      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      if (is_page_filter) {
        input_ref.current?.blur();

        return;
      }
      if (active_result) {
        get_preview_click_handler(active_result.id)();

        return;
      }
      submit_full(preview_query || query);
    }
  };

  useLayoutEffect(() => {
    if (!is_open) return;
    const update = () => {
      const el = wrapper_ref.current;

      if (!el) return;
      const r = el.getBoundingClientRect();

      set_rect({
        top: r.top,
        left: r.left,
        width: r.width,
        bottom: r.bottom,
      });
    };

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
    };
  }, [is_open]);

  useEffect(() => {
    if (!is_open) return;
    const on_down = (e: PointerEvent) => {
      const target = e.target as Node | null;

      if (!target) return;
      if (wrapper_ref.current?.contains(target)) return;
      if (dropdown_ref.current?.contains(target)) return;
      if (
        target instanceof Element &&
        target.closest("[data-radix-popper-content-wrapper]")
      )
        return;
      close();
    };

    window.addEventListener("pointerdown", on_down);

    return () => {
      window.removeEventListener("pointerdown", on_down);
    };
  }, [is_open, close]);

  useEffect(() => {
    const on_key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        if (has_open_overlay_layer()) return;
        e.preventDefault();
        input_ref.current?.focus();
        set_is_open(true);
      }
    };
    const on_focus_request = () => {
      input_ref.current?.focus();
      set_is_open(true);
    };

    window.addEventListener("keydown", on_key);
    window.addEventListener("aster:focus-search", on_focus_request);

    return () => {
      window.removeEventListener("keydown", on_key);
      window.removeEventListener("aster:focus-search", on_focus_request);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (debounce_ref.current) clearTimeout(debounce_ref.current);
    };
  }, []);

  const last_path_ref = useRef(location.pathname);

  useEffect(() => {
    if (last_path_ref.current === location.pathname) return;
    last_path_ref.current = location.pathname;
    if (debounce_ref.current) clearTimeout(debounce_ref.current);
    set_query("");
    set_is_open(false);
    set_page_search("");
    if (on_search_submit) on_search_submit("");
  }, [location.pathname, on_search_submit]);

  const preview_query = query.trim();
  const preview_search_query = scope_query(preview_query);
  const preview_enabled =
    meets_min_search_length(preview_query) && !preview_query.endsWith(":");

  useEffect(() => {
    if (is_page_filter || !is_open) return;
    if (!preview_enabled) {
      clear_results();

      return;
    }
    const timer = setTimeout(() => {
      void search(preview_search_query, {
        search_body: content_search_enabled,
        label_name_to_tokens,
      });
    }, PREVIEW_DEBOUNCE_MS);

    return () => clearTimeout(timer);
  }, [
    preview_search_query,
    preview_enabled,
    is_open,
    is_page_filter,
    content_search_enabled,
    search,
    clear_results,
  ]);

  const preview_results = search_state.results.slice(0, PREVIEW_LIMIT);
  const active_correction =
    search_state.correction &&
    search_state.correction.original_query === preview_search_query
      ? search_state.correction
      : null;
  const effective_query = active_correction
    ? active_correction.corrected_query
    : preview_search_query;
  const preview_terms = useMemo(
    () => extract_query_terms(effective_query),
    [effective_query],
  );
  const date_options: FormatOptions = useMemo(
    () => ({
      date_format: (preferences.date_format ??
        "MM/DD/YYYY") as FormatOptions["date_format"],
      time_format: (preferences.time_format ??
        "12h") as FormatOptions["time_format"],
      relative_dates: preferences.relative_dates !== false,
    }),
    [
      preferences.date_format,
      preferences.time_format,
      preferences.relative_dates,
    ],
  );
  const is_preview_stale =
    preview_enabled && search_state.results_query !== effective_query;
  const is_preview_loading =
    preview_enabled &&
    (is_preview_stale ||
      search_state.is_searching ||
      search_state.index_building);

  const active_result = is_preview_stale
    ? undefined
    : preview_results[active_index];

  useEffect(() => {
    set_active_index(-1);
  }, [query, is_open]);

  const handle_preview_click = useCallback(
    (id: string) => {
      close();
      input_ref.current?.blur();
      on_result_click?.(id);
    },
    [close, on_result_click],
  );

  const preview_click_handlers = useRef(new Map<string, () => void>());
  const get_preview_click_handler = useCallback(
    (id: string) => {
      const existing = preview_click_handlers.current.get(id);

      if (existing) return existing;

      const handler = () => handle_preview_click(id);

      preview_click_handlers.current.set(id, handler);

      return handler;
    },
    [handle_preview_click],
  );

  useEffect(() => {
    preview_click_handlers.current.clear();
  }, [handle_preview_click]);

  const is_panel_open = is_open && !is_page_filter && rect !== null;

  const dropdown_style: React.CSSProperties | undefined = rect
    ? {
        position: "fixed",
        top: rect.bottom + (is_pill ? 6 : -1),
        ...(is_pill
          ? search_panel_span(rect, window.innerWidth)
          : { left: rect.left, width: rect.width }),
        zIndex: 60,
      }
    : undefined;

  return (
    <>
      <div
        ref={wrapper_ref}
        className={`flex-1 relative ${is_pill ? (is_full_width ? "min-w-0" : "min-w-0 max-w-[clamp(400px,40vw,720px)]") : "min-w-[200px] max-w-[640px]"}`}
        data-onboarding="search-bar"
      >
        <div
          className={`flex items-center transition-colors ${
            is_pill
              ? `gap-2 h-10 ps-4 pe-1.5 aster_search_field ${
                  is_open && !is_page_filter && rect
                    ? "aster_search_open shadow-lg"
                    : ""
                } rounded-full`
              : "gap-2 h-9 px-3 rounded-lg border bg-[var(--bg-primary)] border-[var(--border-secondary)]"
          }`}
          style={
            is_pill
              ? undefined
              : {
                  borderBottomLeftRadius:
                    is_open && !is_page_filter && rect ? 0 : undefined,
                  borderBottomRightRadius:
                    is_open && !is_page_filter && rect ? 0 : undefined,
                  borderBottomColor:
                    is_open && !is_page_filter && rect
                      ? "transparent"
                      : undefined,
                }
          }
        >
          <MagnifyingGlassIcon
            className={`text-[var(--text-secondary)] flex-shrink-0 ${is_pill ? "w-5 h-5" : "w-4 h-4"} ${is_pill && (query || is_open) ? "max-[359px]:hidden" : ""}`}
          />
          <input
            ref={input_ref}
            aria-activedescendant={
              active_result ? `${panel_id}_${active_result.id}` : undefined
            }
            aria-autocomplete={is_page_filter ? undefined : "list"}
            aria-controls={
              is_panel_open && preview_results.length > 0
                ? `${panel_id}_results`
                : undefined
            }
            aria-expanded={is_page_filter ? undefined : is_panel_open}
            aria-haspopup={is_page_filter ? undefined : "listbox"}
            className={`flex-1 min-w-0 bg-transparent outline-none border-0 ring-0 focus:outline-none focus:ring-0 focus:border-0 text-sm ${
              is_open
                ? "text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
                : "text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
            }`}
            placeholder={
              is_page_filter
                ? page_filter_placeholder
                : list_scope_name
                  ? `${t("mail.search_in")} ${list_scope_name}`
                  : scope_label_key
                    ? `${t("mail.search_in")} ${t(scope_label_key)}`
                    : t("common.search")
            }
            role={is_page_filter ? undefined : "combobox"}
            type="text"
            value={query}
            onChange={handle_change}
            onFocus={() => {
              if (is_page_filter) return;
              set_is_open(true);
            }}
            onKeyDown={handle_key_down}
          />
          <div className="flex items-center gap-0.5 flex-shrink-0">
            {(query || is_open) && (
              <button
                aria-label={query ? t("common.clear") : t("common.close")}
                className="search_icon_btn p-1.5 rounded-full"
                type="button"
                onClick={() => {
                  if (query) {
                    handle_clear();
                  } else {
                    close();
                    input_ref.current?.blur();
                  }
                }}
              >
                <XMarkIcon className="w-5 h-5" />
              </button>
            )}
            {is_pill && !is_page_filter && (
              <button
                aria-label={t("mail.advanced_search")}
                className={`search_icon_btn p-1.5 rounded-full ${query || is_open ? "max-sm:!hidden" : ""}`}
                type="button"
                onClick={() => {
                  close();
                  input_ref.current?.blur();
                  set_is_advanced_open(true);
                }}
              >
                <AdjustmentsHorizontalIcon className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {is_open &&
        !is_page_filter &&
        rect &&
        createPortal(
          <div
            ref={dropdown_ref}
            className={`overflow-hidden ${
              is_pill
                ? "aster_search_open aster_search_open_panel search_panel_top search_panel_detached"
                : "rounded-b-lg border border-t-0 border-[var(--border-secondary)] shadow-md"
            }`}
            id={panel_id}
            style={dropdown_style}
          >
            <SearchContentBanner
              enabled={content_search_enabled}
              on_disable={handle_disable_content_search}
              on_enable={handle_enable_content_search}
            />
            <div className="search_divider_b px-4 py-2 flex flex-wrap items-center gap-2">
              <Chip
                icon={<PaperClipIcon className="w-3.5 h-3.5" />}
                is_active={is_attachment_chip_active}
                label={t("mail.has_attachments")}
                on_click={handle_attachment_chip}
              />
              <Chip
                icon={<CalendarIcon className="w-3.5 h-3.5" />}
                is_active={is_week_chip_active}
                label={t("mail.chip_last_7_days")}
                on_click={handle_week_chip}
              />
              <Chip
                icon={<UserIcon className="w-3.5 h-3.5" />}
                label={t("common.from_label")}
                on_click={handle_from_chip}
              />
              <button
                className="search_ghost_btn ms-auto -me-2.5 inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-xs"
                type="button"
                onClick={() => {
                  close();
                  input_ref.current?.blur();
                  set_is_advanced_open(true);
                }}
              >
                <AdjustmentsHorizontalIcon className="w-3.5 h-3.5" />
                <span>{t("mail.advanced_search")}</span>
              </button>
            </div>

            {!preview_enabled && (
              <div className="px-6 py-8 flex flex-col items-center justify-center text-center">
                <MagnifyingGlassIcon className="w-8 h-8 text-[var(--text-muted)] mb-2" />
                <p className="text-sm text-[var(--text-muted)]">
                  {t("mail.search_placeholder_hint")}
                </p>
              </div>
            )}

            {preview_enabled && search_state.error && (
              <div className="px-6 py-8 flex flex-col items-center justify-center text-center">
                <ExclamationTriangleIcon className="w-8 h-8 text-[var(--text-muted)] mb-2" />
                <p className="text-sm text-[var(--text-primary)]">
                  {search_state.error}
                </p>
                <button
                  className="mt-3 flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--aster-radius-control)] text-xs font-medium transition-colors bg-[var(--accent-blue)] text-[var(--accent-fg,#ffffff)] hover:bg-[color-mix(in_srgb,var(--accent-color,#3b82f6)_92%,white)]"
                  type="button"
                  onClick={() => {
                    clear_index();
                    search(preview_search_query);
                  }}
                >
                  <ArrowPathIcon className="w-3.5 h-3.5" />
                  {t("common.retry")}
                </button>
              </div>
            )}

            {preview_enabled &&
              !search_state.error &&
              is_preview_loading &&
              preview_results.length === 0 && (
                <div className="px-1.5 pb-2">
                  <SearchPreviewSkeleton />
                  <SearchPreviewSkeleton />
                  <SearchPreviewSkeleton />
                </div>
              )}

            {preview_enabled &&
              !search_state.error &&
              !is_preview_loading &&
              preview_results.length === 0 && (
                <div className="px-6 py-8 flex flex-col items-center justify-center text-center">
                  <MagnifyingGlassIcon className="w-8 h-8 text-[var(--text-muted)] mb-2" />
                  <p className="text-sm text-[var(--text-muted)]">
                    {t("mail.no_results_for", { query: preview_query })}
                  </p>
                </div>
              )}

            {preview_enabled &&
              !search_state.error &&
              preview_results.length > 0 && (
                <div
                  aria-busy={is_preview_stale}
                  className="transition-opacity duration-150 motion-reduce:transition-none"
                  style={{ opacity: is_preview_stale ? 0.55 : 1 }}
                >
                  <CorrectionNotice
                    correction={active_correction}
                    on_dismiss={dismiss_correction}
                  />
                  <div
                    aria-label={t("common.search")}
                    className="p-1.5 max-h-[min(420px,calc(100dvh-180px))] overflow-y-auto"
                    id={`${panel_id}_results`}
                    role="listbox"
                  >
                    {preview_results.map((result) => (
                      <PreviewRow
                        key={result.id}
                        date_options={date_options}
                        is_active={result === active_result}
                        on_click={get_preview_click_handler(result.id)}
                        option_id={`${panel_id}_${result.id}`}
                        result={result}
                        terms={preview_terms}
                      />
                    ))}
                  </div>
                  <div className="search_divider_t p-1.5">
                    <button
                      className="search_list_row w-full flex items-center gap-3 px-2.5 py-2 rounded-[var(--aster-radius-item)] text-start text-[13px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                      type="button"
                      onClick={() => submit_full(preview_query)}
                    >
                      <MagnifyingGlassIcon className="w-4 h-4 flex-shrink-0 text-[var(--icon-secondary)]" />
                      <span className="flex-1 min-w-0 truncate">
                        {t("mail.view_all_results", { query: effective_query })}
                      </span>
                      <span className="flex-shrink-0 text-[11px] text-[var(--text-muted)]">
                        {t("common.press_enter_to_view_all")}
                      </span>
                    </button>
                  </div>
                </div>
              )}
          </div>,
          document.body,
        )}
      <AdvancedFilterModal
        is_open={is_advanced_open}
        on_close={() => set_is_advanced_open(false)}
        on_search_submit={handle_advanced_submit}
        query={query}
        scope_view={scope_view}
      />
    </>
  );
}

function format_preview_date(
  timestamp: string,
  options: FormatOptions,
): string {
  const date = new Date(timestamp);

  if (Number.isNaN(date.getTime())) return "";

  const now = new Date();
  const date_parts = get_zoned_parts(date);
  const now_parts = get_zoned_parts(now);
  const same_day =
    date_parts.year === now_parts.year &&
    date_parts.month === now_parts.month &&
    date_parts.day === now_parts.day;

  if (same_day) return format_time(date, options);
  if (date_parts.year === now_parts.year)
    return format_date_short(date, options);

  return format_date(date, options);
}

function PreviewText({ text, terms }: { text: string; terms: string[] }) {
  const parts = useMemo(
    () => apply_highlights(text, compute_highlight_ranges(text, terms)),
    [text, terms],
  );

  return (
    <>
      {parts.map((part, idx) =>
        part.is_match ? (
          <span key={idx} className="font-semibold text-[var(--text-primary)]">
            {part.text}
          </span>
        ) : (
          <span key={idx}>{part.text}</span>
        ),
      )}
    </>
  );
}

const PreviewRow = memo(function PreviewRow({
  result,
  date_options,
  terms,
  on_click,
  option_id,
  is_active,
}: {
  result: SearchResultItem;
  date_options: FormatOptions;
  terms: string[];
  on_click: () => void;
  option_id: string;
  is_active: boolean;
}) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const { shown_name, marks_hidden } = use_search_sender_trust(
    result,
    t("common.unknown_sender"),
  );
  const participants = shown_name;
  const row_ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (is_active) row_ref.current?.scrollIntoView?.({ block: "nearest" });
  }, [is_active]);

  return (
    <button
      ref={row_ref}
      aria-selected={is_active}
      className={cn(
        "search_list_row rounded-[var(--aster-radius-item)] text-start",
        is_active && "bg-[var(--aster-hover)]",
        SEARCH_PREVIEW_ROW_LAYOUT,
      )}
      id={option_id}
      role="option"
      type="button"
      onClick={on_click}
    >
      <ProfileAvatar
        email={result.sender_email}
        image_url={marks_hidden ? undefined : result.avatar_url}
        name={participants}
        plain={marks_hidden}
        sender_authenticated={!marks_hidden && is_aster_trusted_sender(result)}
        size="sm"
        use_domain_logo={
          preferences.show_profile_pictures !== false &&
          sender_logo_auth_ok(result)
        }
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0">
          {result.has_attachment && (
            <span
              aria-label={t("mail.has_attachments")}
              className="inline-flex flex-shrink-0 items-center text-[var(--icon-secondary)]"
              data-testid="attachment-indicator"
              role="img"
            >
              <PaperClipIcon className="w-3.5 h-3.5" />
            </span>
          )}
          <div
            className={`text-[13px] truncate min-w-0 ${
              result.is_read
                ? "text-[var(--text-primary)]"
                : "font-semibold text-[var(--text-primary)]"
            }`}
          >
            <PreviewText terms={terms} text={result.subject} />
          </div>
        </div>
        <div className="text-[12px] truncate text-[var(--text-muted)]">
          <PreviewText terms={terms} text={participants} />
        </div>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
          {format_preview_date(result.timestamp, date_options)}
        </span>
      </div>
    </button>
  );
});

function Chip({
  icon,
  label,
  is_active,
  on_click,
}: {
  icon: React.ReactNode;
  label: string;
  is_active?: boolean;
  on_click: () => void;
}) {
  return (
    <button
      aria-pressed={is_active === undefined ? undefined : is_active}
      className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-xs ${
        is_active
          ? "bg-[var(--accent-blue)] text-[var(--accent-fg,#ffffff)]"
          : "search_pill"
      }`}
      type="button"
      onClick={on_click}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}
