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
import type { ComponentType, ReactNode } from "react";
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { Island, IslandRow } from "@aster/ui";

import {
  OnboardingButton,
  SkipLink,
  StepShell,
} from "@/components/register/register_shared";

type GuideKey = Parameters<UseRegistrationReturn["t"]>[0];

export interface ImportGuidePage {
  title: GuideKey;
  body: GuideKey;
  rows: {
    text: GuideKey;
    icon?: ComponentType<{ className?: string }>;
    example?: string;
  }[];
  note?: GuideKey;
  action?: { label: GuideKey; href: string };
}

export interface ImportGuideText {
  step: GuideKey;
  next: GuideKey;
  known: GuideKey;
  example?: GuideKey;
}

interface ImportGuideProps {
  t: UseRegistrationReturn["t"];
  text: ImportGuideText;
  pages: ImportGuidePage[];
  page: number;
  provider: string;
  logo?: string;
  skip_label: string;
  on_page: (page: number) => void;
  on_leave: () => void;
  on_skip: () => void;
}

export const GuideStep = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <>
    <span className="mb-1 block text-[13px] text-txt-muted">{label}</span>
    {children}
  </>
);

export const ImportGuide = ({
  t,
  text,
  pages,
  page,
  provider,
  logo,
  skip_label,
  on_page,
  on_leave,
  on_skip,
}: ImportGuideProps) => {
  const { title, body, rows, note, action } = pages[page];

  return (
    <StepShell
      centered
      key={page}
      step_key={`import_guide_${page}`}
      subtitle={
        <GuideStep
          label={t(text.step, { current: page + 1, total: pages.length + 1 })}
        >
          {t(body)}
        </GuideStep>
      }
      title={t(title, { provider })}
    >
      <Island divided className="w-full text-start" role="list">
        {rows.map(({ icon: RowIcon, ...row }) => (
          <IslandRow
            key={row.text}
            role="listitem"
            description={
              row.example && text.example
                ? t(text.example, { example: row.example })
                : undefined
            }
            icon={
              RowIcon ? (
                <RowIcon
                  aria-hidden="true"
                  className="h-5 w-5 text-txt-secondary"
                />
              ) : (
                logo && (
                  <img
                    draggable={false}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                    src={logo}
                  />
                )
              )
            }
            label={t(row.text, { provider })}
          />
        ))}
      </Island>
      {note && (
        <p className="mt-3 text-center text-[13px] leading-5 text-txt-muted">
          {t(note)}
        </p>
      )}
      {action && (
        <OnboardingButton as_child className="mt-5">
          <a href={action.href} rel="noopener noreferrer" target="_blank">
            {t(action.label, { provider })}
          </a>
        </OnboardingButton>
      )}
      <div
        className={`grid w-full grid-cols-2 gap-3 ${action ? "mt-3" : "mt-5"}`}
      >
        <OnboardingButton
          variant="secondary"
          onClick={() => (page === 0 ? on_leave() : on_page(page - 1))}
        >
          {t("common.back")}
        </OnboardingButton>
        <OnboardingButton
          variant={action ? "secondary" : "primary"}
          onClick={() => on_page(page + 1)}
        >
          {t(text.next)}
        </OnboardingButton>
      </div>
      {page === 0 && (
        <SkipLink
          label={t(text.known)}
          on_click={() => on_page(pages.length)}
        />
      )}
      <SkipLink
        className={page === 0 ? "mt-0" : undefined}
        label={skip_label}
        on_click={on_skip}
      />
    </StepShell>
  );
};
