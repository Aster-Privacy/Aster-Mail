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
import "./review.css";
import { ClockIcon } from "@/components/icons/theme_icons";
import type { BlockMode } from "@/services/api/blocked_senders";
import type { ScreenerScope } from "@/services/api/screener";
import type {
  DecisionMenuGroup,
  DecisionMenuOption,
} from "@/components/screener/decision_split_button";
import type { HeldItemData, HeldSenderView } from "./screener_model";
import type { DecisionInput, PendingDecision } from "@/stores/screener_store";

import { forwardRef, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  CheckCircleIcon,
  CheckIcon,
  ChevronDownIcon,
  EllipsisHorizontalIcon,
  NoSymbolIcon,
} from "@heroicons/react/20/solid";
import { Button, Island, IslandIconButton } from "@aster/ui";

import { decision_result_copy } from "./screener_model";

import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import { evaluate_sender_trust } from "@/lib/sender_trust";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { EmailAuthIndicator } from "@/components/email/email_auth_indicator";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { SenderTrustBanner } from "@/components/email/banners/sender_trust_banner";
import { DecisionOptions } from "@/components/screener/decision_split_button";
import { SwipeActions } from "@/components/mobile/swipe_actions";
import { MobileBottomSheet } from "@/components/mobile/mobile_bottom_sheet";

export interface CardChoices {
  let_scope: ScreenerScope;
  block_scope: ScreenerScope;
  destination: string;
  mode: BlockMode | null;
}

interface HeldSenderCardProps {
  sender: HeldSenderView;
  decision: PendingDecision | undefined;
  destinations: DecisionMenuOption[];
  default_block_mode: BlockMode;
  compact?: boolean;
  open_id?: string;
  on_toggle_message: (id: string) => void;
  on_decide: (input: DecisionInput) => void;
  on_undo: () => void;
}

export function initial_choices(): CardChoices {
  return {
    let_scope: "address",
    block_scope: "address",
    destination: "inbox",
    mode: null,
  };
}

function SheetGroups({ groups }: { groups: DecisionMenuGroup[] }) {
  return (
    <>
      {groups
        .filter((group) => group.options.length > 1)
        .map((group) => (
          <div
            key={group.key}
            aria-label={group.label}
            className="mt-2"
            role="radiogroup"
          >
            <p className="px-3 pb-1 text-[12.5px] font-medium text-[var(--text-muted)]">
              {group.label}
            </p>
            {group.options.map((option) => {
              const checked = option.value === group.value;

              return (
                <button
                  key={option.value}
                  aria-checked={checked}
                  className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-start active:bg-[var(--bg-tertiary)]"
                  role="radio"
                  type="button"
                  onClick={() => group.on_change(option.value)}
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] text-[var(--text-primary)]">
                      {option.label}
                    </span>
                    {option.hint && (
                      <span className="block text-[13px] leading-[18px] text-[var(--text-muted)]">
                        {option.hint}
                      </span>
                    )}
                  </span>
                  {checked && (
                    <CheckIcon className="h-5 w-5 flex-shrink-0 text-[var(--text-primary)]" />
                  )}
                </button>
              );
            })}
          </div>
        ))}
    </>
  );
}

function PreviewRow({
  item,
  open,
  on_toggle,
}: {
  item: HeldItemData;
  open: boolean;
  on_toggle: () => void;
}) {
  const { t } = use_i18n();
  const body_id = useId();

  return (
    <div className="min-w-0">
      <button
        aria-controls={body_id}
        aria-expanded={open}
        className="review_preview flex w-full min-w-0 flex-col items-start gap-0.5 rounded-md py-1 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        type="button"
        onClick={on_toggle}
      >
        <span className="flex w-full items-center gap-2 text-[16px] font-semibold leading-6 text-txt-primary">
          <bdi
            className={cn(
              "min-w-0 flex-1 [overflow-wrap:anywhere]",
              !open && "truncate",
            )}
          >
            {item.subject || t("mail.no_subject")}
          </bdi>
          <ChevronDownIcon
            aria-hidden
            className={cn(
              "size-4 shrink-0 text-txt-secondary",
              open && "rotate-180",
            )}
          />
        </span>
        {!open && item.preview && (
          <span className="w-full line-clamp-2 text-[15px] leading-[22px] text-txt-secondary [overflow-wrap:anywhere]">
            <bdi>{item.preview}</bdi>
          </span>
        )}
      </button>
      {open && (
        <div className="pt-1 pb-2" id={body_id}>
          <p
            dir="auto"
            className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words text-[14px] leading-5 text-txt-secondary [overflow-wrap:anywhere]"
          >
            {item.body || item.preview || t("mail.screener_no_preview")}
          </p>
          <p className="mt-2 text-[12.5px] leading-4 text-txt-muted">
            {t("mail.screener_read_only")}
          </p>
        </div>
      )}
    </div>
  );
}

export const HeldSenderCard = forwardRef<HTMLDivElement, HeldSenderCardProps>(
  function HeldSenderCard(
    {
      sender,
      decision,
      destinations,
      default_block_mode,
      compact = false,
      open_id,
      on_toggle_message,
      on_decide,
      on_undo,
    },
    ref,
  ) {
    const { t } = use_i18n();
    const { preferences } = use_preferences();
    const show_picture = preferences.show_profile_pictures !== false;
    const heading_id = useId();
    const undo_ref = useRef<HTMLButtonElement>(null);
    const [choices, set_choices] = useState<CardChoices>(initial_choices);
    const [show_all, set_show_all] = useState(false);
    const [sheet_open, set_sheet_open] = useState(false);
    const trust = useMemo(
      () => evaluate_sender_trust(sender.trust_input),
      [sender.trust_input],
    );
    const state = decision?.state;
    const sending = state === "sending";
    const done = state === "done";

    const was_done = useRef(done);
    useEffect(() => {
      if (
        !was_done.current &&
        done &&
        document.activeElement === document.body
      ) {
        undo_ref.current?.focus();
      }
      was_done.current = done;
    }, [done]);

    const close_sheet = () => {
      set_sheet_open(false);
      set_choices(initial_choices());
    };

    const mode = choices.mode ?? default_block_mode;
    const who_options: DecisionMenuOption[] = [
      {
        value: "address",
        label: t("mail.screener_only_address", { address: sender.address }),
      },
      ...(sender.can_scope_domain
        ? [
            {
              value: "domain",
              label: t("mail.screener_everyone_at_domain", {
                domain: sender.domain,
              }),
            },
          ]
        : []),
    ];
    const let_groups: DecisionMenuGroup[] = [
      {
        key: "who",
        label: t("mail.screener_menu_who"),
        value: choices.let_scope,
        options: who_options,
        on_change: (value) =>
          set_choices((prev) => ({
            ...prev,
            let_scope: value as ScreenerScope,
          })),
      },
      {
        key: "destination",
        label: t("mail.screener_menu_deliver_to"),
        value: choices.destination,
        options: destinations,
        on_change: (value) =>
          set_choices((prev) => ({ ...prev, destination: value })),
      },
    ];
    const block_groups: DecisionMenuGroup[] = [
      {
        key: "who",
        label: t("mail.screener_menu_who"),
        value: choices.block_scope,
        options: who_options,
        on_change: (value) =>
          set_choices((prev) => ({
            ...prev,
            block_scope: value as ScreenerScope,
          })),
      },
      {
        key: "mode",
        label: t("mail.screener_menu_their_mail"),
        value: mode,
        options: [
          {
            value: "block",
            label: t("mail.screener_block_completely"),
            hint: t("mail.screener_block_completely_hint"),
          },
          {
            value: "spam",
            label: t("mail.screener_block_spam"),
            hint: t("mail.screener_block_spam_hint"),
          },
        ],
        on_change: (value) =>
          set_choices((prev) => ({ ...prev, mode: value as BlockMode })),
      },
    ];

    const let_in = () =>
      on_decide({
        kind: "let_in",
        scope: choices.let_scope,
        destination: choices.destination,
      });
    const block = () =>
      on_decide({
        kind: "block",
        scope: choices.block_scope,
        ...(choices.mode ? { mode: choices.mode } : {}),
      });

    const place =
      destinations.find((entry) => entry.value === decision?.destination)
        ?.label ?? t("mail.inbox");
    const result =
      decision && done
        ? decision_result_copy(t, {
            kind: decision.kind,
            mode: decision.mode,
            scope: decision.scope,
            name: sender.name,
            domain: sender.domain,
            count: decision.moved,
            place,
          })
        : "";
    const extra = show_all ? sender.previews.slice(1) : [];
    const hidden = Math.max(0, sender.count - sender.previews.length);
    const held_at = Date.parse(sender.first_held_at);
    const waited =
      sender.waited_days === 0
        ? t("mail.screener_waiting_today")
        : t("mail.screener_waiting_days", { count: sender.waited_days });

    const decision_buttons = (in_sheet: boolean) => {
      const run = (action: () => void) => {
        if (in_sheet) close_sheet();
        action();
      };
      const disabled = sending || !sender.address;
      const layout = compact ? "review_decision flex-1" : "review_decision";
      return (
        <>
          <Button
            className={layout}
            disabled={disabled}
            size="xl"
            type="button"
            variant="depth"
            aria-keyshortcuts={in_sheet ? undefined : "y"}
            onClick={() => run(let_in)}
          >
            <CheckIcon aria-hidden className="size-5 shrink-0" />
            {t("mail.screener_let_in")}
          </Button>
          <Button
            className={layout}
            disabled={disabled}
            size="xl"
            type="button"
            variant="outline"
            aria-keyshortcuts={in_sheet ? undefined : "n"}
            onClick={() => run(block)}
          >
            <NoSymbolIcon aria-hidden className="size-5 shrink-0" />
            {t("mail.screener_block")}
          </Button>
        </>
      );
    };

    const article = (
      <Island
        as="article"
        padding="md"
        ref={ref}
        aria-busy={sending || undefined}
        aria-labelledby={heading_id}
        className="review_sender outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        data-sender-id={sender.id}
        tabIndex={-1}
      >
        <div className="flex min-w-0 items-start gap-3">
          {show_picture && (
            <ProfileAvatar
              local_only
              plain={trust.show_identity_marks === false}
              email={sender.address}
              name={sender.name}
              size={compact ? "md" : "lg"}
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <h2
                className="min-w-0 truncate text-[17px] sm:text-[18px] font-semibold leading-6 text-txt-primary"
                id={heading_id}
                title={sender.name}
              >
                <bdi>{sender.name}</bdi>
              </h2>
              <EmailAuthIndicator
                results={sender.trust_input}
                sender_email={sender.address}
              />
              <time
                dateTime={
                  Number.isFinite(held_at) ? sender.first_held_at : undefined
                }
                title={
                  Number.isFinite(held_at)
                    ? new Date(held_at).toLocaleString(
                        document.documentElement.lang || undefined,
                        { dateStyle: "medium", timeStyle: "short" },
                      )
                    : undefined
                }
                className="review_time flex items-center gap-1.5 text-[13px] font-normal leading-5 text-txt-secondary"
              >
                <ClockIcon className="size-4 shrink-0" aria-hidden />
                {waited}
              </time>
            </div>
            <div className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-[18px] text-txt-secondary">
              <span
                dir="ltr"
                className="min-w-0 text-[14px] [overflow-wrap:anywhere] [unicode-bidi:isolate]"
                title={sender.address}
              >
                {sender.address}
              </span>
              {sender.delivered_to && (
                <AliasDeliveryTag
                  delivery={{
                    address: sender.delivered_to,
                    label: sender.delivered_to,
                  }}
                />
              )}
            </div>
          </div>
          {compact && !done && (
            <IslandIconButton
              className="-me-3 -mt-2 h-11 w-11 flex-shrink-0"
              disabled={sending}
              label={t("mail.screener_more_choices", { name: sender.name })}
              size="md"
              type="button"
              onClick={() => set_sheet_open(true)}
            >
              <EllipsisHorizontalIcon className="h-5 w-5" />
            </IslandIconButton>
          )}
        </div>

        <SenderTrustBanner className="col-span-full mt-3" trust={trust} />

        {!done && (
          <div
            className={cn(
              "mt-2 flex min-w-0 flex-col gap-2",
              show_picture && !compact && "sm:ms-[60px]",
            )}
          >
            {sender.latest ? (
              <PreviewRow
                item={sender.latest}
                on_toggle={() =>
                  sender.latest && on_toggle_message(sender.latest.id)
                }
                open={open_id === sender.latest.id}
              />
            ) : (
              <p className="text-[13px] leading-[18px] text-txt-muted">
                {t("mail.screener_no_preview")}
              </p>
            )}
            {extra.map((item) => (
              <PreviewRow
                key={item.id}
                item={item}
                on_toggle={() => on_toggle_message(item.id)}
                open={open_id === item.id}
              />
            ))}
            {show_all && hidden > 0 && (
              <p className="px-1 text-[12.5px] leading-4 text-txt-muted">
                {t("mail.screener_more_hidden", { count: hidden })}
              </p>
            )}
          </div>
        )}

        {done ? (
          <div className="mt-3 flex min-w-0 flex-wrap items-center gap-3">
            <p
              aria-live="polite"
              className="min-w-0 flex-1 text-[14px] leading-5 text-txt-secondary"
              role="status"
            >
              {result}
            </p>
            <Button
              ref={undo_ref}
              className={compact ? "min-h-11" : undefined}
              size="sm"
              type="button"
              variant="outline"
              onClick={on_undo}
            >
              {t("common.undo")}
            </Button>
          </div>
        ) : (
          <div
            className={cn(
              "mt-3 flex flex-wrap items-center gap-2",
              show_picture && !compact && "sm:ms-[60px]",
            )}
          >
            {decision_buttons(false)}
            {!compact && (
              <DecisionOptions
                disabled={sending}
                label={t("mail.screener_more_choices", { name: sender.name })}
                groups={[
                  {
                    ...let_groups[0],
                    on_change: (value) =>
                      set_choices((prev) => ({
                        ...prev,
                        let_scope: value as ScreenerScope,
                        block_scope: value as ScreenerScope,
                      })),
                  },
                  let_groups[1],
                  block_groups[1],
                ]}
              />
            )}
            {sender.count > 1 && sender.previews.length > 0 && (
              <button
                aria-expanded={show_all}
                className="review_more inline-flex items-center gap-1 rounded-md py-1 text-[14px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                type="button"
                onClick={() => set_show_all((value) => !value)}
              >
                {show_all
                  ? t("mail.screener_show_fewer")
                  : t("mail.screener_show_all", { count: sender.count })}
                <ChevronDownIcon
                  aria-hidden
                  className={cn("size-4", show_all && "rotate-180")}
                />
              </button>
            )}
          </div>
        )}
        {sending && (
          <span className="sr-only" role="status">
            {t("mail.screener_deciding")}
          </span>
        )}
      </Island>
    );

    if (!compact) return article;

    return (
      <>
        <SwipeActions
          island
          disabled={sending || done || !sender.address}
          left_action={{
            icon: <NoSymbolIcon aria-hidden className="size-8" />,
            label: t("mail.screener_block"),
            color: "color-mix(in srgb, var(--color-danger) 82%, black)",
            on_trigger: () => on_decide({ kind: "block", scope: "address" }),
          }}
          right_action={{
            icon: <CheckCircleIcon aria-hidden className="size-8" />,
            label: t("mail.screener_let_in"),
            color: "var(--accent-color)",
            foreground: "var(--accent-fg, white)",
            on_trigger: () =>
              on_decide({
                kind: "let_in",
                scope: "address",
                destination: "inbox",
              }),
          }}
        >
          {article}
        </SwipeActions>
        <MobileBottomSheet
          aria_label={t("mail.screener_more_choices", { name: sender.name })}
          is_open={sheet_open && !done}
          on_close={close_sheet}
        >
          <div className="px-4 pb-4">
            <h3 className="truncate text-[16px] font-semibold text-[var(--text-primary)]">
              {sender.name}
            </h3>
            <p className="[overflow-wrap:anywhere] text-[13px] text-[var(--text-muted)]">
              {sender.address}
            </p>
            <SheetGroups
              groups={[
                {
                  ...let_groups[0],
                  on_change: (value) =>
                    set_choices((prev) => ({
                      ...prev,
                      let_scope: value as ScreenerScope,
                      block_scope: value as ScreenerScope,
                    })),
                },
                let_groups[1],
                block_groups[1],
              ]}
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {decision_buttons(true)}
            </div>
          </div>
        </MobileBottomSheet>
      </>
    );
  },
);
