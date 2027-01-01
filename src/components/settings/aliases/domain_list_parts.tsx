//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { ReactNode } from "react";
import type { domain_tone } from "@/components/settings/aliases/domain_status_text";

import {
  GlobeAltIcon,
  PlusCircleIcon,
  QuestionMarkCircleIcon,
  ShoppingBagIcon,
} from "@heroicons/react/24/solid";
import {
  Island,
  IslandRow,
  IslandSection,
  IslandSections,
  Skeleton,
} from "@aster/ui";
import { useLocation, useNavigate } from "react-router-dom";

import { DomainFaq } from "@/components/settings/aliases/domain_purchase_flow/checkout_details";
import { LoadFailedNotice } from "@/components/settings/load_failed_notice";
import { use_i18n } from "@/lib/i18n/context";

const SUPPORT_ADDRESS = "hello@aster.me";

const TONE_CLASS: Record<domain_tone, string | undefined> = {
  default: undefined,
  warning: "font-medium text-txt-primary",
  danger: "text-red-600 dark:text-red-400",
};

interface DomainRowProps {
  name: string;
  status: string;
  tone: domain_tone;
  action?: string;
  trailing?: ReactNode;
  class_name?: string;
  on_open?: () => void;
}

export function DomainRow({
  name,
  status,
  tone,
  action,
  trailing,
  class_name,
  on_open,
}: DomainRowProps) {
  return (
    <IslandRow
      chevron={Boolean(on_open)}
      className={class_name}
      description={<span className={TONE_CLASS[tone]}>{status}</span>}
      icon={<GlobeAltIcon />}
      label={name}
      on_press={on_open}
      trailing={trailing}
      value={action}
    />
  );
}

export function DomainRowsSkeleton() {
  return (
    <Island
      aria-busy="true"
      className="!border-0 !rounded-[20px]"
      data-testid="island-empty-loading"
      padding="none"
    >
      <div className="flex min-h-[var(--aster-island-row-min-height,60px)] items-center gap-3 px-[var(--aster-island-row-pad-x,16px)] py-[var(--aster-island-row-pad-y,14px)]">
        <Skeleton className="size-6 shrink-0 rounded-md" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-40 max-w-full" />
          <Skeleton className="h-3 w-28 max-w-full" />
        </div>
      </div>
    </Island>
  );
}

export function DomainsLoadFailed({ on_retry }: { on_retry: () => void }) {
  const { t } = use_i18n();

  return (
    <LoadFailedNotice
      message={t("settings.domains_load_failed")}
      on_retry={on_retry}
    />
  );
}

export function DomainChoices({
  on_add,
  on_buy,
}: {
  on_add: () => void;
  on_buy: () => void;
}) {
  const { t } = use_i18n();
  const choices = [
    {
      key: "own",
      Icon: PlusCircleIcon,
      title: t("settings.add_domain_you_own"),
      description: t("settings.domains_choice_own_desc"),
      on_press: on_add,
    },
    {
      key: "buy",
      Icon: ShoppingBagIcon,
      title: t("settings.domain_purchase_title"),
      description: t("settings.domains_choice_buy_desc"),
      on_press: on_buy,
    },
  ];

  return (
    <div
      className="grid grid-cols-1 gap-3 sm:grid-cols-2"
      data-testid="domain-choices"
    >
      {choices.map(({ key, Icon, title, description, on_press }) => (
        <Island
          key={key}
          className="overflow-hidden !border-0 !rounded-[20px]"
          padding="none"
        >
          <button
            className="flex h-full w-full flex-col items-start p-5 text-start transition-colors hover:bg-[var(--aster-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--accent-color)]"
            data-testid={`domain-choice-${key}`}
            type="button"
            onClick={on_press}
          >
            <Icon aria-hidden="true" className="h-7 w-7 text-txt-primary" />
            <span className="mt-4 text-[16px] font-semibold text-txt-primary">
              {title}
            </span>
            <span className="mt-1 text-pretty text-[14px] leading-relaxed text-txt-secondary">
              {description}
            </span>
          </button>
        </Island>
      ))}
    </div>
  );
}

export function DomainHelp() {
  const { t } = use_i18n();
  const location = useLocation();
  const navigate = useNavigate();

  const ask_about_transfer = () => {
    if (location.pathname.startsWith("/settings")) navigate("/");
    window.dispatchEvent(
      new CustomEvent("aster:open-compose-prefilled", {
        detail: {
          to: [SUPPORT_ADDRESS],
          subject: t("settings.domain_transfer_in_subject"),
          body: "",
        },
      }),
    );
  };

  return (
    <IslandSections>
      <IslandSection
        bare
        icon={<QuestionMarkCircleIcon />}
        title={t("settings.domain_purchase_faq_heading")}
      >
        <DomainFaq hide_own_domain on_transfer={ask_about_transfer} />
      </IslandSection>
    </IslandSections>
  );
}
