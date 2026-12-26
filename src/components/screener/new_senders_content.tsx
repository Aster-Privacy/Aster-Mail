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
import type { BlockMode } from "@/services/api/blocked_senders";
import type { DecisionMenuOption } from "@/components/screener/decision_split_button";
import type { DecisionInput } from "@/stores/screener_store";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ArrowsUpDownIcon,
  ChevronDownIcon,
  ChevronDoubleDownIcon,
  ChevronDoubleUpIcon,
  MagnifyingGlassIcon,
  Bars3Icon,
  ChevronLeftIcon,
  AdjustmentsHorizontalIcon,
  ExclamationTriangleIcon,
  NoSymbolIcon,
  UserPlusIcon,
} from "@heroicons/react/20/solid";
import { PillButton, Skeleton, format_shortcut_modifier } from "@aster/ui";

import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";
import { is_mac_platform } from "@/lib/utils";
import { use_preferences } from "@/contexts/preferences_context";
import { BUILTIN_CATEGORIES } from "@/data/category_catalog";
import { get_default_block_mode } from "@/services/api/blocked_senders";
import { ListEmptyState } from "@/components/common/list_empty_state";
import { request_settings_tab } from "@/components/settings/settings_content_helpers";
import { HeldSenderCard } from "@/components/screener/held_sender_card";
import { decision_result_copy } from "@/components/screener/screener_model";
import { show_action_toast } from "@/components/toast/action_toast";
import { watch_screener } from "@/components/screener/new_senders_banner";
import {
  clear_settled_decisions,
  decide_sender,
  get_screener_snapshot as get_snapshot,
  load_screener,
  undo_last_decision,
  undo_sender,
  undo_settled_decision,
  get_screener_session,
  screener_subscription,
  session_subscription,
  visible_senders,
  waiting_senders,
} from "@/stores/screener_store";

export const SCREENER_SETTINGS_PATH = "/settings/mail_rules";

export function dispatch_app_navigation(path: string): void {
  window.dispatchEvent(new CustomEvent("astermail:navigate", { detail: path }));
}

function is_typing_target(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  if (target.closest("[role='menu'], [role='dialog'], [role='listbox']")) {
    return true;
  }

  return ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

function QueueSkeleton() {
  return (
    <div aria-hidden className="flex flex-col gap-3">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="rounded-2xl bg-[color-mix(in_srgb,var(--bg-primary)_94.5%,var(--text-primary))] p-4"
        >
          <div className="flex items-center gap-3">
            <Skeleton height={40} variant="circular" width={40} />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton height={14} width="40%" />
              <Skeleton height={12} width="60%" />
            </div>
          </div>
          <Skeleton className="mt-4" height={44} />
        </div>
      ))}
    </div>
  );
}

interface NewSendersContentProps {
  on_mobile_menu_toggle?: () => void;
  on_navigate?: (path: string) => void;
  settings_path?: string;
  compact?: boolean;
}

function Kbd({ keys }: { keys: string | string[] }) {
  return (
    <>
      {[keys].flat().map((key) => (
        <kbd key={key} className="review_key">
          {key}
        </kbd>
      ))}
    </>
  );
}

export function NewSendersContent(props: NewSendersContentProps) {
  return (
    <AccountSenders
      key={useSyncExternalStore(...session_subscription)}
      {...props}
    />
  );
}

function AccountSenders({
  on_mobile_menu_toggle,
  on_navigate = dispatch_app_navigation,
  settings_path = SCREENER_SETTINGS_PATH,
  compact = false,
}: NewSendersContentProps) {
  const { t, language } = use_i18n();
  const screener = useSyncExternalStore(...screener_subscription);
  const { preferences } = use_preferences();
  const enabled = preferences.inbox_categories_enabled;
  const ids = preferences.enabled_categories;

  const destinations = useMemo(() => {
    const list: DecisionMenuOption[] = [
      { value: "inbox", label: t("mail.inbox") },
    ];

    if (!enabled) return list;

    const enabled_ids = new Set(ids ?? []);

    for (const category of BUILTIN_CATEGORIES) {
      if (category.id === "primary" || !enabled_ids.has(category.id)) continue;
      list.push({ value: category.id, label: t(category.label_key) });
    }

    return list;
  }, [t, enabled, ids]);
  const [default_block_mode, set_mode] = useState<BlockMode>("block");

  useEffect(() => {
    let cancelled = false;

    get_default_block_mode()
      .then((value) => {
        if (!cancelled && value) set_mode(value);
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
    };
  }, []);
  const card_refs = useRef(new Map<string, HTMLElement>());
  const focus_index = useRef(0);
  const shortcut_sender = useRef<string | null>(null);

  useEffect(() => watch_screener(true), []);

  useEffect(() => () => clear_settled_decisions(), []);

  const list_ref = useRef<HTMLDivElement>(null);
  const [order, set_order] = useState("oldest");
  const [opened, set_opened] = useState(new Map<string, string>());
  const [query, set_query] = useState("");
  const term = query.trim().normalize("NFKC").toLowerCase();
  const visible = compact
    ? visible_senders(screener).filter(
        (sender) => screener.decided[sender.id]?.state !== "done",
      )
    : visible_senders(screener);
  const waiting = waiting_senders(screener);
  const filtered = term
    ? visible.filter(({ name, address }) =>
        [name, address].some((value) =>
          value.normalize("NFKC").toLowerCase().includes(term),
        ),
      )
    : visible;

  const matches = [...filtered];
  if (order === "newest") matches.reverse();
  if (order === "sender") {
    const collator = new Intl.Collator(language, {
      sensitivity: "base",
      numeric: true,
    });
    matches.sort((a, b) => collator.compare(a.name, b.name));
  }
  const waiting_ids = new Set(waiting.map((sender) => sender.id));
  const readable = matches.filter(
    (sender) => sender.latest && waiting_ids.has(sender.id),
  );
  const expanded =
    readable.length > 0 &&
    readable.every((sender) => opened.get(sender.id) === sender.latest?.id);
  const toggle_all = () => {
    set_opened((previous) => {
      const next = new Map(previous);
      for (const sender of readable) {
        if (expanded) next.delete(sender.id);
        else if (sender.latest) next.set(sender.id, sender.latest.id);
      }
      return next;
    });
  };
  const reset_position = () => {
    focus_index.current = 0;
    if (list_ref.current) list_ref.current.scrollTop = 0;
  };
  const rendered_ids = useCallback(() => {
    const pending = new Set(
      waiting_senders(get_snapshot()).map((sender) => sender.id),
    );
    return Array.from(
      list_ref.current?.querySelectorAll<HTMLElement>("[data-sender-id]") ?? [],
      (node) => node.dataset.senderId ?? "",
    ).filter((id) => pending.has(id));
  }, []);
  const decide = useCallback(
    async (id: string, input: DecisionInput) => {
      const session = get_screener_session();
      const sender = get_snapshot().senders.find((entry) => entry.id === id);
      const ok = await decide_sender(id, input);

      if (session !== get_screener_session()) return false;
      const decision = get_snapshot().decided[id];

      if (ok && compact && sender && decision) {
        show_action_toast({
          message: decision_result_copy(t, {
            kind: decision.kind,
            mode: decision.mode,
            scope: decision.scope,
            name: sender.name,
            domain: sender.domain,
            count: decision.moved,
            place:
              destinations.find((entry) => entry.value === decision.destination)
                ?.label ?? t("mail.inbox"),
          }),
          action_type: decision.kind === "let_in" ? "restore" : "spam",
          email_ids: [],
          on_undo: async () => {
            if (session !== get_screener_session()) return;
            const active = get_snapshot().decided[id];

            if (active && active.decision_id !== decision.decision_id) return;
            if (active?.state === "done") {
              await undo_sender(id);
            } else if (!active) {
              await undo_settled_decision(decision);
            }
          },
        });
      }

      return ok;
    },
    [compact, destinations, t],
  );

  const focus_card = useCallback(
    (index: number) => {
      const ids = rendered_ids();

      if (ids.length === 0) return;

      const next = Math.min(Math.max(index, 0), ids.length - 1);

      focus_index.current = next;
      card_refs.current.get(ids[next])?.focus();
    },
    [rendered_ids],
  );

  useEffect(() => {
    if (compact) return;

    const handle = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        is_typing_target(event.target)
      )
        return;
      if (
        document.querySelector(
          '[aria-modal="true"], [role="menu"], dialog[open]',
        )
      )
        return;

      const key = event.key.toLowerCase();
      if (event.repeat && key !== "j" && key !== "k") return;
      const mod = event.metaKey || event.ctrlKey;

      if (mod && key === "z" && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        void undo_last_decision();

        return;
      }

      if (mod || event.altKey) return;

      const ids = rendered_ids();
      const focused = (event.target instanceof Element ? event.target : null)
        ?.closest("[data-sender-id]")
        ?.getAttribute("data-sender-id");
      const focused_index = focused ? ids.indexOf(focused) : -1;

      if (focused_index >= 0) focus_index.current = focused_index;

      if (key === "j") {
        event.preventDefault();
        focus_card(focus_index.current + 1);
      } else if (key === "k") {
        event.preventDefault();
        focus_card(focus_index.current - 1);
      } else if (
        focused &&
        focused_index >= 0 &&
        !event.repeat &&
        (key === "y" || key === "n")
      ) {
        const card = card_refs.current.get(focused);

        if (!card || !card.contains(event.target as Node)) return;
        event.preventDefault();
        shortcut_sender.current = focused;
        try {
          card
            .querySelector<HTMLButtonElement>(
              `button[aria-keyshortcuts="${key}"]`,
            )
            ?.click();
        } finally {
          shortcut_sender.current = null;
        }
      }
    };

    document.addEventListener("keydown", handle);

    return () => document.removeEventListener("keydown", handle);
  }, [compact, focus_card, rendered_ids]);

  const open_settings = () => {
    request_settings_tab("screener");
    on_navigate(settings_path);
  };
  const go_inbox = () => on_navigate("/");

  const first_load =
    screener.senders.length === 0 &&
    (screener.availability === "unknown" || screener.loading) &&
    !screener.load_error;
  const skeleton_visible = use_delayed_flag(first_load);

  if (screener.availability === "unsupported") {
    return (
      <ListEmptyState
        actions={[
          {
            label: t("mail.screener_back_to_inbox"),
            on_click: go_inbox,
            primary: true,
          },
        ]}
        icon={NoSymbolIcon}
        title={t("mail.screener_off_title")}
      />
    );
  }

  let body: React.ReactNode;

  if (first_load) {
    body = skeleton_visible ? <QueueSkeleton /> : <div aria-busy="true" />;
  } else if (screener.load_error && screener.senders.length === 0) {
    body = (
      <ListEmptyState
        actions={[
          {
            label: t("common.retry"),
            on_click: () =>
              void load_screener({ force: true, with_items: true }),
            primary: true,
          },
        ]}
        icon={ExclamationTriangleIcon}
        title={t("mail.screener_load_failed")}
      />
    );
  } else if (
    screener.availability === "available" &&
    screener.settings &&
    !screener.settings.enabled
  ) {
    body = (
      <ListEmptyState
        actions={[
          {
            label: t("mail.screener_open_settings"),
            on_click: open_settings,
            primary: true,
          },
        ]}
        description={t("mail.screener_off_body")}
        icon={NoSymbolIcon}
        title={t("mail.screener_off_title")}
      />
    );
  } else if (visible.length === 0) {
    body = (
      <ListEmptyState
        actions={[
          {
            label: t("mail.screener_back_to_inbox"),
            on_click: go_inbox,
            primary: true,
          },
        ]}
        description={t("mail.screener_empty_body")}
        icon={UserPlusIcon}
        title={t("mail.screener_empty_title")}
      />
    );
  } else {
    body = (
      <div className="flex flex-col gap-3">
        {matches.length === 0 && (
          <p role="status" className="py-10 text-center text-txt-secondary">
            {t("settings.screener_decisions_no_match")}
          </p>
        )}
        {matches.map((sender) => (
          <HeldSenderCard
            key={sender.id}
            ref={(node) => {
              if (node) card_refs.current.set(sender.id, node);
              else card_refs.current.delete(sender.id);
            }}
            compact={compact}
            open_id={opened.get(sender.id)}
            on_toggle_message={(id) =>
              set_opened((previous) => {
                const next = new Map(previous);
                if (next.get(sender.id) === id) next.delete(sender.id);
                else next.set(sender.id, id);
                return next;
              })
            }
            decision={screener.decided[sender.id]}
            default_block_mode={default_block_mode}
            destinations={destinations}
            on_decide={(input) => {
              const origin =
                shortcut_sender.current === sender.id
                  ? document.activeElement
                  : null;

              void decide(sender.id, input).then((ok) => {
                if (
                  ok &&
                  origin &&
                  document.activeElement === origin &&
                  card_refs.current.get(sender.id)?.contains(origin)
                ) {
                  focus_card(focus_index.current);
                }
              });
            }}
            on_undo={() => void undo_sender(sender.id)}
            sender={sender}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="review_queue flex h-full min-h-0 w-full min-w-0 flex-col">
      <div className="flex min-h-16 w-full shrink-0 items-center gap-2 px-2 sm:mt-2 sm:ps-3 sm:pe-6">
        {on_mobile_menu_toggle && (
          <button
            aria-label={t("common.open_menu")}
            className="flex h-9 w-9 items-center justify-center rounded-full text-txt-primary transition-colors hover:bg-[var(--aster-hover)] md:hidden"
            type="button"
            onClick={on_mobile_menu_toggle}
          >
            <Bars3Icon className="h-5 w-5" />
          </button>
        )}
        <button
          aria-label={t("mail.screener_back_to_inbox")}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-txt-primary transition-colors hover:bg-[var(--aster-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:h-9 sm:w-9"
          type="button"
          onClick={go_inbox}
        >
          <ChevronLeftIcon className="h-5 w-5 rtl:rotate-180" />
        </button>
        <h1 className="min-w-0 flex-1 text-xl font-semibold leading-tight tracking-tight sm:text-[26px] [overflow-wrap:anywhere] text-txt-primary">
          {t("mail.screener_title")}
        </h1>
        <PillButton
          className="max-sm:hidden bg-surf-secondary"
          size="sm"
          type="button"
          variant="ghost"
          onClick={open_settings}
        >
          <AdjustmentsHorizontalIcon aria-hidden className="h-4 w-4" />
          {t("mail.screener_open_settings")}
        </PillButton>
        <button
          aria-label={t("mail.screener_open_settings")}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-txt-primary transition-colors hover:bg-[var(--aster-hover)] sm:hidden"
          type="button"
          onClick={open_settings}
        >
          <AdjustmentsHorizontalIcon className="h-5 w-5" />
        </button>
      </div>
      {visible.length > 0 && (
        <div className="review_tools flex flex-wrap items-center gap-2 px-3 pb-4 sm:px-6">
          <p
            aria-live="polite"
            className="ms-1 me-auto text-[14px] leading-5 text-txt-secondary"
          >
            {waiting.length > 0 &&
              t(
                order === "oldest"
                  ? "mail.screener_subtitle"
                  : "mail.screener_banner_title",
                { count: waiting.length },
              )}
          </p>
          {(!compact || visible.length > 4 || query) && (
            <label className="review_search flex h-10 min-w-0 items-center gap-2 rounded-full px-3 text-txt-secondary focus-within:ring-2 focus-within:ring-brand sm:w-60 max-sm:w-full">
              <MagnifyingGlassIcon className="size-4 shrink-0" aria-hidden />
              <input
                type="search"
                dir="auto"
                value={query}
                onChange={(event) => {
                  set_query(event.target.value);
                  reset_position();
                }}
                aria-label={t("settings.screener_decisions_search")}
                placeholder={t("settings.screener_decisions_search")}
                className="min-w-0 flex-1 bg-transparent text-[16px] sm:text-[14px] text-txt-primary outline-none placeholder:text-txt-secondary"
              />
            </label>
          )}
          {!compact && (
            <>
              <label className="review_tool relative">
                <ArrowsUpDownIcon aria-hidden className="size-4" />
                {order === "oldest"
                  ? t("mail.sort_oldest")
                  : order === "newest"
                    ? t("mail.sort_newest")
                    : t("mail.sort_sender")}
                <ChevronDownIcon aria-hidden className="size-4" />
                <select
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  aria-label={t("mail.sort_by")}
                  value={order}
                  onChange={(event) => {
                    set_order(event.target.value);
                    reset_position();
                  }}
                >
                  <option value="oldest">{t("mail.sort_oldest")}</option>
                  <option value="newest">{t("mail.sort_newest")}</option>
                  <option value="sender">{t("mail.sort_sender")}</option>
                </select>
              </label>
              <button
                type="button"
                className="review_tool"
                disabled={!readable.length}
                onClick={toggle_all}
              >
                {expanded ? (
                  <ChevronDoubleUpIcon aria-hidden className="size-4" />
                ) : (
                  <ChevronDoubleDownIcon aria-hidden className="size-4" />
                )}
                {expanded ? t("common.collapse_all") : t("common.expand_all")}
              </button>
            </>
          )}
        </div>
      )}
      <div
        ref={list_ref}
        className="aster_scrollbar_thin min-h-0 flex-1 overflow-y-auto px-3 pb-5 sm:px-6"
      >
        {body}
      </div>
      {!compact && waiting.length > 0 && (
        <div
          aria-hidden
          className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-2 px-7 py-3 text-[13px] text-txt-secondary max-md:hidden"
        >
          <span className="flex items-center gap-1.5">
            <Kbd keys="Y" /> {t("mail.screener_shortcut_let_in")}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd keys="N" /> {t("mail.screener_shortcut_block")}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd keys={["J", "K"]} /> {t("mail.screener_shortcut_move")}
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd
              keys={[
                format_shortcut_modifier(
                  is_mac_platform() ? "cmd" : "ctrl",
                  is_mac_platform(),
                ),
                "Z",
              ]}
            />{" "}
            {t("mail.screener_shortcut_undo")}
          </span>
        </div>
      )}
    </div>
  );
}
