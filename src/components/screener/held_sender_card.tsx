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
import type { ScreenerScope } from "@/services/api/screener";
import type {
  DecisionMenuGroup,
  DecisionMenuOption,
} from "@/components/screener/decision_split_button";
import type { HeldItemData, HeldSenderView } from "./screener_model";
import type { DecisionInput, PendingDecision } from "@/stores/screener_store";

import { forwardRef, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  CheckIcon,
  EllipsisHorizontalIcon,
  NoSymbolIcon,
  UserPlusIcon,
} from "@heroicons/react/24/outline";
import { IslandIconButton, PillButton } from "@aster/ui";

import { decision_result_copy } from "./screener_model";

import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";
import { evaluate_sender_trust } from "@/lib/sender_trust";
import { ProfileAvatar } from "@/components/ui/profile_avatar";
import { EmailAuthIndicator } from "@/components/email/email_auth_indicator";
import { AliasDeliveryTag } from "@/components/email/alias_delivery_tag";
import { SenderTrustBanner } from "@/components/email/banners/sender_trust_banner";
import { DecisionSplitButton } from "@/components/screener/decision_split_button";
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
    <div className="rounded-xl bg-[color-mix(in_srgb,var(--text-primary)_4%,transparent)]">
      <button
        aria-controls={body_id}
        aria-expanded={open}
        className="flex w-full min-w-0 flex-col items-start gap-0.5 rounded-xl px-3 py-2.5 text-start outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        type="button"
        onClick={on_toggle}
      >
        <span className="w-full truncate text-[14px] font-medium leading-5 text-txt-primary">
          {item.subject || t("mail.no_subject")}
        </span>
        {!open && item.preview && (
          <span className="w-full truncate text-[13px] leading-[18px] text-txt-secondary">
            {item.preview}
          </span>
        )}
      </button>
      {open && (
        <div className="px-3 pb-3" id={body_id}>
          <p className="max-h-80 overflow-y-auto whitespace-pre-wrap break-words text-[14px] leading-5 text-txt-secondary [overflow-wrap:anywhere]">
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

export const HeldSenderCard = forwardRef<HTMLElement, HeldSenderCardProps>(
  function HeldSenderCard(
    {
      sender,
      decision,
      destinations,
      default_block_mode,
      compact = false,
      on_decide,
      on_undo,
    },
    ref,
  ) {
    const { t } = use_i18n();
    const heading_id = useId();
    const undo_ref = useRef<HTMLButtonElement>(null);
    const [choices, set_choices] = useState<CardChoices>(initial_choices);
    const [open_id, set_open_id] = useState<string | null>(null);
    const [show_all, set_show_all] = useState(false);
    const [sheet_open, set_sheet_open] = useState(false);
    const trust = useMemo(
      () => evaluate_sender_trust(sender.trust_input),
      [sender.trust_input],
    );
    const state = decision?.state;
    const sending = state === "sending";
    const done = state === "done";

    useEffect(() => {
      if (done) undo_ref.current?.focus();
    }, [done]);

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
    const waited =
      sender.waited_days === 0
        ? t("mail.screener_waiting_today")
        : t("mail.screener_waiting_days", { count: sender.waited_days });

    const article = (
      <article
        ref={ref}
        aria-busy={sending || undefined}
        aria-labelledby={heading_id}
        className={cn(
          "rounded-2xl bg-[color-mix(in_srgb,var(--bg-primary)_94.5%,var(--text-primary))] p-4 outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
          done && "opacity-95",
        )}
        data-sender-id={sender.id}
        tabIndex={-1}
      >
        <div className="flex min-w-0 items-start gap-3">
          <ProfileAvatar
            plain
            email={sender.address}
            name={sender.name}
            size="md"
          />
          <div className="min-w-0 flex-1">
            <div className="flex min-w-0 items-center gap-1.5">
              <h2
                className="truncate text-[15px] font-medium leading-5 text-txt-primary"
                id={heading_id}
                title={sender.name}
              >
                {sender.name}
              </h2>
              <EmailAuthIndicator
                results={sender.trust_input}
                sender_email={sender.address}
              />
            </div>
            <div className="mt-0.5 flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-[18px] text-txt-secondary">
              <span className="min-w-0 truncate" title={sender.address}>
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
              <span className="text-txt-muted">{waited}</span>
            </div>
          </div>
          {compact && !done && (
            <IslandIconButton
              className="-me-2 -mt-1 h-11 w-11 flex-shrink-0"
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

        <SenderTrustBanner className="mt-3" trust={trust} />

        {!done && (
          <div className="mt-3 flex flex-col gap-1.5">
            {sender.latest ? (
              <PreviewRow
                item={sender.latest}
                on_toggle={() =>
                  set_open_id((current) =>
                    current === sender.latest?.id
                      ? null
                      : (sender.latest?.id ?? null),
                  )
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
                on_toggle={() =>
                  set_open_id((current) =>
                    current === item.id ? null : item.id,
                  )
                }
                open={open_id === item.id}
              />
            ))}
            {show_all && hidden > 0 && (
              <p className="px-1 text-[12.5px] leading-4 text-txt-muted">
                {t("mail.screener_more_hidden", { count: hidden })}
              </p>
            )}
            {sender.count > 1 && sender.previews.length > 0 && (
              <button
                className="self-start rounded-md px-1 py-1 text-[13px] font-medium text-txt-secondary outline-none hover:text-txt-primary focus-visible:ring-2 focus-visible:ring-brand/40"
                type="button"
                onClick={() => set_show_all((value) => !value)}
              >
                {show_all
                  ? t("mail.screener_show_fewer")
                  : t("mail.screener_show_all", { count: sender.count })}
              </button>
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
            <PillButton
              ref={undo_ref}
              className={compact ? "min-h-11" : undefined}
              size="sm"
              type="button"
              variant="outline"
              onClick={on_undo}
            >
              {t("common.undo")}
            </PillButton>
          </div>
        ) : compact ? (
          <div className="mt-3 flex gap-2">
            <PillButton
              className="min-h-11 flex-1"
              disabled={sending}
              size="md"
              type="button"
              variant="filled"
              onClick={let_in}
            >
              {t("mail.screener_let_in")}
            </PillButton>
            <PillButton
              className="min-h-11 flex-1"
              disabled={sending}
              size="md"
              type="button"
              variant="outline"
              onClick={block}
            >
              {t("mail.screener_block")}
            </PillButton>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <DecisionSplitButton
              disabled={sending}
              groups={let_groups}
              label={t("mail.screener_let_in")}
              menu_label={t("mail.screener_let_in_options", {
                name: sender.name,
              })}
              on_primary={let_in}
              shortcut="y"
              variant="filled"
            />
            <DecisionSplitButton
              disabled={sending}
              groups={block_groups}
              label={t("mail.screener_block")}
              menu_label={t("mail.screener_block_options", {
                name: sender.name,
              })}
              on_primary={block}
              shortcut="n"
              variant="outline"
            />
          </div>
        )}
        {sending && (
          <span className="sr-only" role="status">
            {t("mail.screener_deciding")}
          </span>
        )}
      </article>
    );

    if (!compact) return article;

    const from_sheet = (action: () => void) => {
      set_sheet_open(false);
      action();
    };

    return (
      <>
        <SwipeActions
          disabled={sending || done}
          left_action={{
            icon: <NoSymbolIcon className="h-6 w-6" />,
            color: "var(--color-danger)",
            on_trigger: block,
          }}
          right_action={{
            icon: <UserPlusIcon className="h-6 w-6" />,
            color: "var(--accent-color)",
            on_trigger: let_in,
          }}
        >
          {article}
        </SwipeActions>
        <MobileBottomSheet
          aria_label={t("mail.screener_more_choices", { name: sender.name })}
          is_open={sheet_open && !done}
          on_close={() => set_sheet_open(false)}
        >
          <div className="px-4 pb-4">
            <h3 className="truncate text-[16px] font-semibold text-[var(--text-primary)]">
              {sender.name}
            </h3>
            <p className="truncate text-[13px] text-[var(--text-muted)]">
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
            <div className="mt-3 flex gap-2">
              <PillButton
                className="min-h-11 flex-1"
                disabled={sending}
                size="md"
                type="button"
                variant="filled"
                onClick={() => from_sheet(let_in)}
              >
                {t("mail.screener_let_in")}
              </PillButton>
              <PillButton
                className="min-h-11 flex-1"
                disabled={sending}
                size="md"
                type="button"
                variant="outline"
                onClick={() => from_sheet(block)}
              >
                {t("mail.screener_block")}
              </PillButton>
            </div>
          </div>
        </MobileBottomSheet>
      </>
    );
  },
);
