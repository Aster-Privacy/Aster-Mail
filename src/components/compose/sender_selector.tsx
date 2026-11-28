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
import type { SenderOption } from "@/hooks/use_sender_aliases";
import type { TranslationKey } from "@/lib/i18n";

import {
  useId,
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
  useMemo,
  useCallback,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDownIcon,
  CheckIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

import { Badge } from "@aster/ui";

import { PinIcon } from "@/components/common/icons";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { COMPOSE_PICKER_TRIGGER_CLASS } from "@/components/compose/compose_toolbar/shared";
import { use_should_reduce_motion } from "@/provider";
import { get_gradient_background } from "@/constants/profile";
import { get_alias_color } from "@/lib/avatar_color";
import { use_i18n } from "@/lib/i18n/context";
import { use_escape_layer } from "@/lib/overlay_layer_stack";
import { is_composing } from "@/utils/ime";
import { format_number } from "@/lib/utils";
import { fold_search_text } from "@/utils/search_fold";
import { ButtonSpinner } from "@/components/ui/spinner";
import { show_toast } from "@/components/toast/simple_toast";
import {
  typed_catch_all_domains,
  typed_catch_all_options,
} from "@/services/catch_all_sender";
import { AliasAtIcon, GhostMaskIcon } from "@/components/icons/alias_icons";

function SenderAliasIcon({
  address,
  size,
  profile_picture,
}: {
  address: string;
  size: string;
  profile_picture?: string;
}) {
  const gradient = useMemo(
    () => get_gradient_background(get_alias_color(address)),
    [address],
  );
  const dim = size === "xs" ? 24 : 20;
  const icon_cls = size === "xs" ? "w-3.5 h-3.5" : "w-3 h-3";

  if (profile_picture) {
    return (
      <div
        className="rounded-full overflow-hidden flex-shrink-0"
        style={{ width: dim, height: dim }}
      >
        <img
          alt=""
          className="w-full h-full object-cover"
          src={profile_picture}
        />
      </div>
    );
  }

  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0"
      style={{
        width: dim,
        height: dim,
        background: gradient,
        boxShadow:
          "inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -1px 1px rgba(0,0,0,0.15)",
      }}
    >
      <AliasAtIcon className={`${icon_cls} text-white`} />
    </div>
  );
}

function GhostSenderIcon({ size }: { size: string }) {
  const dim = size === "xs" ? 24 : 20;
  const icon_cls = size === "xs" ? "w-3.5 h-3.5" : "w-3 h-3";

  return (
    <div
      className="rounded-full flex items-center justify-center flex-shrink-0"
      style={{
        width: dim,
        height: dim,
        background: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)",
        boxShadow:
          "inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -1px 1px rgba(0,0,0,0.15)",
      }}
    >
      <GhostMaskIcon className={`${icon_cls} text-white`} />
    </div>
  );
}

function CatchAllBadge() {
  const { t } = use_i18n();

  return (
    <span
      className="inline-flex flex-shrink-0 items-center rounded-xl border px-1.5 py-px text-[11px] font-medium leading-4 text-txt-secondary"
      style={{
        borderColor: "color-mix(in srgb, var(--text-primary) 14%, transparent)",
      }}
    >
      {t("settings.catch_all_label")}
    </span>
  );
}

function SendingDisabledBadge() {
  const { t } = use_i18n();

  return (
    <Badge
      data-sending-disabled-badge
      className="flex-shrink-0 whitespace-nowrap"
      color="amber"
    >
      {t("mail.sending_disabled_badge")}
    </Badge>
  );
}

function SenderOptionIcon({
  option,
  size,
}: {
  option: SenderOption;
  size: string;
}) {
  if (option.type === "ghost") {
    return <GhostSenderIcon size={size} />;
  }
  if (option.type === "primary") {
    return (
      <ProfileAvatar
        use_domain_logo
        email={option.email}
        name={option.display_name || get_email_username(option.email)}
        size={size as "xs"}
      />
    );
  }

  if (option.profile_picture) {
    return (
      <SenderAliasIcon
        address={option.email}
        profile_picture={option.profile_picture}
        size={size}
      />
    );
  }

  return <SenderAliasIcon address={option.email} size={size} />;
}

interface SenderSelectorProps {
  options: SenderOption[];
  selected: SenderOption | null;
  on_select: (option: SenderOption) => void;
  disabled?: boolean;
  ghost_locked?: boolean;
  on_create_ghost?: () => void;
  is_creating_ghost?: boolean;
  ghost_expiry_days?: number;
  on_set_ghost_expiry?: (days: number) => void;
  ghost_error?: string | null;
  preferred_id?: string | null;
  on_set_preferred?: (id: string | null) => void;
  on_select_typed?: (option: SenderOption) => void;
}

function get_email_username(email: string): string {
  return email.split("@")[0] || email;
}

const GHOST_EXPIRY_OPTIONS = [7, 30, 90];

const SEARCH_VISIBLE_THRESHOLD = 8;

function option_matches_query(option: SenderOption, query: string): boolean {
  if (fold_search_text(option.email).includes(query)) return true;

  return option.display_name
    ? fold_search_text(option.display_name).includes(query)
    : false;
}

function render_option(
  option: SenderOption,
  is_selected: boolean,
  is_preferred: boolean,
  is_active: boolean,
  on_click: () => void,
  on_toggle_preferred: ((id: string) => void) | null,
  t: (key: TranslationKey, params?: Record<string, string | number>) => string,
) {
  const pin_enabled =
    !!on_toggle_preferred && option.type !== "ghost" && !option.is_catch_all;

  const disabled = option.sending_disabled === true;

  return (
    <div
      key={option.id}
      className="aster_menu_row w-full"
      data-active={is_active || undefined}
      data-disabled={disabled || undefined}
      data-ripple-row
      data-selected={is_selected || undefined}
      data-sender-active={is_active || undefined}
    >
      <button
        data-row-primary
        aria-disabled={disabled || undefined}
        className="aster_menu_row_main gap-2.5 ps-2.5 pe-2 py-2"
        type="button"
        onClick={on_click}
      >
        <span className={disabled ? "flex opacity-60" : "flex"}>
          <SenderOptionIcon option={option} size="xs" />
        </span>
        <span className="flex flex-1 min-w-0 flex-col justify-center">
          <span className="flex items-center gap-2 min-w-0">
            <span
              className={`min-w-0 text-sm leading-5 truncate ${disabled ? "text-txt-secondary" : "text-txt-primary"}`}
            >
              {option.email}
            </span>
            {option.is_catch_all && <CatchAllBadge />}
          </span>
          {(option.display_name || disabled) && (
            <span className="flex items-center gap-1.5 min-w-0">
              {option.display_name && (
                <span className="min-w-0 text-xs truncate text-txt-muted">
                  {option.display_name}
                </span>
              )}
              {disabled && <SendingDisabledBadge />}
            </span>
          )}
        </span>
        {is_selected && (
          <CheckIcon className="w-4 h-4 flex-shrink-0 text-txt-primary" />
        )}
      </button>
      {pin_enabled && (
        <button
          aria-label={
            is_preferred
              ? t("common.unpin_preferred_sender")
              : t("common.pin_preferred_sender")
          }
          aria-pressed={is_preferred}
          className="aster_menu_row_action"
          data-on={is_preferred || undefined}
          title={
            is_preferred
              ? t("common.unpin_preferred_sender")
              : t("common.pin_preferred_sender")
          }
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            on_toggle_preferred!(option.id);
          }}
        >
          <PinIcon
            className={`w-4 h-4 transition-transform duration-200 ${is_preferred ? "-rotate-[38deg]" : ""}`}
            filled={is_preferred}
          />
        </button>
      )}
    </div>
  );
}

export function SenderSelector({
  options,
  selected,
  on_select,
  disabled = false,
  ghost_locked = false,
  on_create_ghost,
  is_creating_ghost = false,
  ghost_expiry_days = 30,
  on_set_ghost_expiry,
  ghost_error,
  preferred_id = null,
  on_set_preferred,
  on_select_typed,
}: SenderSelectorProps) {
  const toggle_preferred = on_set_preferred
    ? (id: string) => {
        on_set_preferred(preferred_id === id ? null : id);
      }
    : null;
  const reduce_motion = use_should_reduce_motion();
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);
  const [search_query, set_search_query] = useState("");
  const [active_index, set_active_index] = useState(-1);
  const dropdown_ref = useRef<HTMLDivElement>(null);
  const panel_ref = useRef<HTMLDivElement>(null);
  const search_input_ref = useRef<HTMLInputElement>(null);
  const panel_id = useId();
  const [panel_style, set_panel_style] = useState<CSSProperties>({
    position: "fixed",
    top: 0,
    left: 0,
    visibility: "hidden",
  });

  const reposition_panel = useCallback(() => {
    const anchor = dropdown_ref.current;

    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    const viewport_w = window.innerWidth;
    const viewport_h = window.innerHeight;
    const panel_width = Math.min(384, viewport_w - 32);
    const left = Math.min(
      Math.max(rect.left, 16),
      viewport_w - panel_width - 16,
    );
    const space_below = viewport_h - rect.bottom - 16;
    const space_above = rect.top - 16;
    const opens_up = space_below < 240 && space_above > space_below;
    const max_height = Math.min(
      448,
      (opens_up ? space_above : space_below) - 4,
    );

    set_panel_style(
      opens_up
        ? {
            position: "fixed",
            left,
            bottom: viewport_h - rect.top + 4,
            width: panel_width,
            maxHeight: max_height,
          }
        : {
            position: "fixed",
            left,
            top: rect.bottom + 4,
            width: panel_width,
            maxHeight: max_height,
          },
    );
  }, []);

  useLayoutEffect(() => {
    if (!is_open) return;

    let frame = 0;
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(reposition_panel);
    };

    reposition_panel();
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, true);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule, true);
    };
  }, [is_open, reposition_panel]);
  const prev_ghost_count = useRef(
    options.filter((o) => o.type === "ghost").length,
  );

  const awaiting_created_ghost_ref = useRef(false);

  useEffect(() => {
    if (is_open) {
      awaiting_created_ghost_ref.current = false;
      set_search_query("");
      set_active_index(-1);
      requestAnimationFrame(() =>
        search_input_ref.current?.focus({ preventScroll: true }),
      );
    }
  }, [is_open]);

  useEffect(() => {
    const panel = panel_ref.current;
    const active_row = panel?.querySelector<HTMLElement>(
      "[data-sender-active]",
    );

    if (!panel || !active_row) return;

    const panel_rect = panel.getBoundingClientRect();
    const row_rect = active_row.getBoundingClientRect();

    if (row_rect.top < panel_rect.top) {
      panel.scrollTop -= panel_rect.top - row_rect.top + 48;
    } else if (row_rect.bottom > panel_rect.bottom) {
      panel.scrollTop += row_rect.bottom - panel_rect.bottom + 4;
    }
  }, [active_index]);

  useEffect(() => {
    const ghost_count = options.filter((o) => o.type === "ghost").length;

    if (
      ghost_count > prev_ghost_count.current &&
      is_open &&
      awaiting_created_ghost_ref.current
    ) {
      awaiting_created_ghost_ref.current = false;
      set_is_open(false);
    }
    prev_ghost_count.current = ghost_count;
  }, [options, is_open]);

  useEffect(() => {
    function handle_click_outside(event: MouseEvent) {
      const target = event.target as Node;
      const inside_anchor = dropdown_ref.current?.contains(target);
      const inside_panel = panel_ref.current?.contains(target);

      if (!inside_anchor && !inside_panel) {
        set_is_open(false);
      }
    }

    if (is_open) {
      document.addEventListener("mousedown", handle_click_outside);

      return () =>
        document.removeEventListener("mousedown", handle_click_outside);
    }
  }, [is_open]);

  const close_selector = useCallback(() => set_is_open(false), []);

  use_escape_layer(is_open, close_selector, "compose_sender_selector");

  const display_option = selected || options[0];

  if (!display_option) {
    return (
      <div className="flex-1 flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-full animate-pulse bg-surf-hover" />
        <span className="text-sm h-4 w-32 rounded animate-pulse bg-surf-hover" />
      </div>
    );
  }

  if (ghost_locked && selected?.type === "ghost") {
    return (
      <div className="flex-1 flex items-center gap-1.5">
        <GhostSenderIcon size="xs" />
        <span className="text-sm text-txt-primary">{display_option.email}</span>
        <GhostMaskIcon className="w-3.5 h-3.5 text-purple-400" />
      </div>
    );
  }

  const can_type = !!on_select_typed && typed_catch_all_domains().length > 0;

  if (options.length <= 1 && !on_create_ghost && !can_type) {
    return (
      <div className="flex-1 flex items-center gap-1.5">
        <SenderOptionIcon option={display_option} size="xs" />
        <span className="text-sm text-txt-primary">{display_option.email}</span>
        {display_option.is_catch_all && <CatchAllBadge />}
        {display_option.sending_disabled && <SendingDisabledBadge />}
      </div>
    );
  }

  const normalized_query = fold_search_text(search_query.trim());
  const filter_group = (group: SenderOption[]) =>
    normalized_query
      ? group.filter((o) => option_matches_query(o, normalized_query))
      : group;

  const show_search = options.length >= SEARCH_VISIBLE_THRESHOLD || can_type;
  const typed =
    can_type && search_query.trim()
      ? typed_catch_all_options(search_query, options)
      : { options: [], invalid_domain: null };
  const show_create_ghost = !!on_create_ghost && !normalized_query;

  const primary_options = filter_group(
    options.filter((o) => o.type === "primary"),
  );
  const alias_options = filter_group(options.filter((o) => o.type === "alias"));
  const domain_options = filter_group(
    options.filter((o) => o.type === "domain"),
  );
  const external_options = filter_group(
    options.filter((o) => o.type === "external"),
  );
  const ghost_options = filter_group(options.filter((o) => o.type === "ghost"));

  const visible_options = [
    ...primary_options,
    ...alias_options,
    ...domain_options,
    ...external_options,
    ...ghost_options,
    ...typed.options,
  ];

  const active_option_id =
    active_index >= 0 ? visible_options[active_index]?.id : undefined;

  const select_option = (option: SenderOption) => {
    if (option.sending_disabled) {
      show_toast(t("errors.alias_sending_disabled"), "error");

      return;
    }

    if (on_select_typed && typed.options.some((o) => o.id === option.id)) {
      on_select_typed(option);
    } else {
      on_select(option);
    }
    set_is_open(false);
  };

  const handle_search_key_down = (
    event: ReactKeyboardEvent<HTMLInputElement>,
  ) => {
    if (is_composing(event)) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      set_active_index((i) => Math.min(i + 1, visible_options.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      set_active_index((i) => Math.max(i - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      const target =
        active_index >= 0
          ? visible_options[active_index]
          : normalized_query
            ? visible_options[0]
            : undefined;

      if (target) {
        select_option(target);
      }
    }
  };

  const has_multiple_groups =
    [
      primary_options,
      alias_options,
      domain_options,
      external_options,
      ghost_options,
      typed.options,
    ].filter((g) => g.length > 0).length > 1 || show_create_ghost;

  return (
    <div ref={dropdown_ref} className="relative flex-1">
      <button
        aria-controls={is_open ? panel_id : undefined}
        aria-expanded={is_open}
        aria-haspopup="listbox"
        className={COMPOSE_PICKER_TRIGGER_CLASS}
        disabled={disabled}
        type="button"
        onClick={() => set_is_open(!is_open)}
      >
        <SenderOptionIcon option={display_option} size="xs" />
        <span className="text-sm text-txt-primary">{display_option.email}</span>
        {display_option.is_catch_all && <CatchAllBadge />}
        {display_option.sending_disabled && <SendingDisabledBadge />}
        <ChevronDownIcon
          aria-hidden="true"
          className="w-3.5 h-3.5 flex-shrink-0 text-txt-muted"
        />
      </button>

      {createPortal(
        <AnimatePresence>
          {is_open && (
            <motion.div
              ref={panel_ref}
              animate={{ opacity: 1, scale: 1 }}
              className="aster_floating z-[70] overflow-y-auto p-1.5 scrollbar-hide"
              exit={{ opacity: 0, transition: { duration: 0 } }}
              id={panel_id}
              initial={reduce_motion ? false : { opacity: 0, scale: 0.98 }}
              style={{ ...panel_style, transformOrigin: "top" }}
              transition={{
                duration: reduce_motion ? 0 : 0.11,
                ease: [0.2, 0, 0, 1],
              }}
            >
              {show_search && (
                <div className="sticky -top-1.5 z-10 -mx-1.5 -mt-1.5 mb-1 px-2 pt-2 pb-2 bg-[var(--aster-floating-bg)]">
                  <div className="relative">
                    <MagnifyingGlassIcon className="w-4 h-4 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-txt-muted" />
                    <input
                      ref={search_input_ref}
                      className="w-full h-9 ps-8 pe-3 text-sm rounded-[var(--aster-radius-field)] bg-[var(--aster-field-bg)] text-txt-primary placeholder:text-txt-muted outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                      aria-label={
                        can_type
                          ? t("common.sender_search_or_type")
                          : t("settings.alias_search_placeholder")
                      }
                      placeholder={
                        can_type
                          ? t("common.sender_search_or_type")
                          : t("settings.alias_search_placeholder")
                      }
                      type="text"
                      value={search_query}
                      onChange={(e) => {
                        set_search_query(e.target.value);
                        set_active_index(-1);
                      }}
                      onKeyDown={handle_search_key_down}
                    />
                  </div>
                </div>
              )}
              <div className="py-1">
                {normalized_query &&
                  visible_options.length === 0 &&
                  (typed.invalid_domain ? (
                    <p
                      className="px-3 py-4 text-sm text-center text-txt-muted"
                      role="status"
                    >
                      {t("common.sender_invalid_typed_address", {
                        domain: typed.invalid_domain,
                      })}
                    </p>
                  ) : (
                    <p className="px-3 py-4 text-sm text-center text-txt-muted">
                      {t("common.no_results")}
                    </p>
                  ))}
                {primary_options.length > 0 && (
                  <>
                    {has_multiple_groups && (
                      <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                        {t("common.sender_group_primary")}
                      </div>
                    )}
                    {primary_options.map((option) =>
                      render_option(
                        option,
                        selected?.id === option.id,
                        preferred_id === option.id,
                        active_option_id === option.id,
                        () => select_option(option),
                        toggle_preferred,
                        t,
                      ),
                    )}
                  </>
                )}
                {alias_options.length > 0 && (
                  <>
                    {has_multiple_groups && (
                      <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                        {t("common.sender_group_aliases")}
                      </div>
                    )}
                    {alias_options.map((option) =>
                      render_option(
                        option,
                        selected?.id === option.id,
                        preferred_id === option.id,
                        active_option_id === option.id,
                        () => select_option(option),
                        toggle_preferred,
                        t,
                      ),
                    )}
                  </>
                )}
                {domain_options.length > 0 && (
                  <>
                    {has_multiple_groups && (
                      <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                        {t("common.sender_group_custom_domains")}
                      </div>
                    )}
                    {domain_options.map((option) =>
                      render_option(
                        option,
                        selected?.id === option.id,
                        preferred_id === option.id,
                        active_option_id === option.id,
                        () => select_option(option),
                        toggle_preferred,
                        t,
                      ),
                    )}
                  </>
                )}
                {external_options.length > 0 && (
                  <>
                    {has_multiple_groups && (
                      <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                        {t("common.sender_group_external")}
                      </div>
                    )}
                    {external_options.map((option) =>
                      render_option(
                        option,
                        selected?.id === option.id,
                        preferred_id === option.id,
                        active_option_id === option.id,
                        () => select_option(option),
                        toggle_preferred,
                        t,
                      ),
                    )}
                  </>
                )}
                {ghost_options.length > 0 && (
                  <>
                    <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                      {t("common.sender_group_ghost")}
                    </div>
                    {ghost_options.map((option) =>
                      render_option(
                        option,
                        selected?.id === option.id,
                        false,
                        active_option_id === option.id,
                        () => select_option(option),
                        null,
                        t,
                      ),
                    )}
                  </>
                )}
                {typed.options.length > 0 && (
                  <div data-testid="sender-typed-options">
                    <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                      {t("common.sender_group_new_address")}
                    </div>
                    {typed.options.map((option) =>
                      render_option(
                        option,
                        false,
                        false,
                        active_option_id === option.id,
                        () => select_option(option),
                        null,
                        t,
                      ),
                    )}
                  </div>
                )}
                {on_create_ghost &&
                  !normalized_query &&
                  !ghost_options.some((g) => g.id === selected?.id) && (
                    <>
                      {ghost_options.length === 0 && (
                        <div className="px-2.5 pt-2 pb-1 text-[11px] font-medium text-txt-muted">
                          {t("common.sender_group_ghost")}
                        </div>
                      )}
                      <button
                        className="w-full px-2.5 py-2 flex items-center gap-2 text-start rounded-[var(--aster-radius-item)] transition-colors hover:bg-[var(--aster-floating-hover)] disabled:opacity-50"
                        disabled={is_creating_ghost}
                        type="button"
                        onClick={() => {
                          awaiting_created_ghost_ref.current = true;
                          on_create_ghost();
                        }}
                      >
                        <div
                          className="rounded-full flex items-center justify-center flex-shrink-0"
                          style={{
                            width: 24,
                            height: 24,
                            background:
                              "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)",
                            boxShadow:
                              "inset 0 1px 1px rgba(255,255,255,0.2), inset 0 -1px 1px rgba(0,0,0,0.15)",
                          }}
                        >
                          <svg
                            className="w-3 h-3 text-white"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" />
                          </svg>
                          {is_creating_ghost && (
                            <ButtonSpinner className="text-white" size="xs" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-txt-primary">
                            {is_creating_ghost
                              ? t("common.creating")
                              : t("common.create_ghost_alias")}
                          </p>
                          <p className="text-xs text-txt-muted">
                            {t("common.hide_real_address_expiry", {
                              days: ghost_expiry_days,
                            })}
                          </p>
                        </div>
                        {on_set_ghost_expiry && (
                          <select
                            className="text-[11px] h-7 px-2 rounded-[var(--aster-radius-item)] bg-[var(--aster-field-bg)] border-0 appearance-none cursor-pointer text-txt-secondary outline-none focus:ring-2 focus:ring-[var(--accent-color)]"
                            value={ghost_expiry_days}
                            onChange={(e) => {
                              e.stopPropagation();
                              on_set_ghost_expiry(Number(e.target.value));
                            }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            {GHOST_EXPIRY_OPTIONS.map((days) => (
                              <option key={days} value={days}>
                                {`${format_number(days)}${t("common.time_days_short")}`}
                              </option>
                            ))}
                          </select>
                        )}
                      </button>
                      {ghost_error && (
                        <div className="px-3 py-1.5">
                          <p className="text-xs text-red-700 dark:text-red-400">
                            {ghost_error}
                          </p>
                        </div>
                      )}
                    </>
                  )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}
