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
import type { ScheduledListItem } from "@/hooks/use_scheduled_emails";

import { EllipsisVerticalIcon } from "@heroicons/react/24/solid";

import { SandboxedEmailRenderer } from "@/components/email/sandboxed_email_renderer";
import { MobileHeader } from "@/components/mobile/mobile_header";
import { scheduled_body_html } from "@/components/scheduled/scheduled_body_html";
import { ScheduledFailureBanner } from "@/components/scheduled/scheduled_failure_banner";
import { use_preferences } from "@/contexts/preferences_context";
import { has_rich_html } from "@/lib/html_sanitizer";
import { use_i18n } from "@/lib/i18n/context";
import { format_datetime_hint } from "@/utils/date_format";

interface MobileScheduledViewerProps {
  scheduled: ScheduledListItem;
  on_close: () => void;
  on_menu: () => void;
}

export function MobileScheduledViewer({
  scheduled,
  on_close,
  on_menu,
}: MobileScheduledViewerProps) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const details = [
    { label: t("common.to_label"), value: scheduled.to_recipients.join(", ") },
    { label: t("common.cc_label"), value: scheduled.cc_recipients.join(", ") },
    {
      label: t("common.bcc_label"),
      value: scheduled.bcc_recipients.join(", "),
    },
    {
      label: t("common.send_at_label"),
      value: format_datetime_hint(new Date(scheduled.scheduled_at), true),
    },
  ].filter((detail) => detail.value);

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col bg-[var(--bg-primary)]"
      data-testid="mobile_scheduled_viewer"
    >
      <MobileHeader
        on_back={on_close}
        right_actions={
          <button
            aria-label={t("common.more_actions")}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-secondary)] active:bg-[var(--bg-tertiary)]"
            type="button"
            onClick={on_menu}
          >
            <EllipsisVerticalIcon className="h-6 w-6" />
          </button>
        }
        title=""
      />
      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8">
        <h1
          className="break-words text-[20px] font-semibold text-[var(--text-primary)]"
          dir="auto"
        >
          {scheduled.subject || t("mail.no_subject")}
        </h1>
        <dl className="mb-4 mt-3 space-y-1 text-[14px]">
          {details.map(({ label, value }) => (
            <div key={label} className="flex gap-2">
              <dt className="shrink-0 text-[var(--text-muted)]">{label}</dt>
              <dd className="min-w-0 break-words text-[var(--text-secondary)]">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <ScheduledFailureBanner className="mb-3" scheduled={scheduled} />
        <SandboxedEmailRenderer
          is_plain_text={!has_rich_html(scheduled.full_body)}
          sanitized_html={scheduled_body_html(scheduled.full_body, preferences)}
        />
      </div>
    </div>
  );
}
