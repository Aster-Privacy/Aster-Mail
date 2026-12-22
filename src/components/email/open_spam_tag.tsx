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
import type { RawHeader } from "@/utils/message_header_details";

import { spam_reason_key } from "@/components/email/spam_reason";
import { EmailTag } from "@/components/ui/email_tag";
import { ExplainTip } from "@/components/ui/explain_tip";
import { use_i18n } from "@/lib/i18n/context";

interface OpenSpamTagProps {
  raw_headers?: RawHeader[] | null;
  dmarc_result?: string | null;
  className?: string;
}

export function OpenSpamTag({
  raw_headers,
  dmarc_result,
  className = "flex-shrink-0 select-none",
}: OpenSpamTagProps) {
  const { t } = use_i18n();
  const reason = t(spam_reason_key(raw_headers, dmarc_result));

  return (
    <ExplainTip open_on_tap tip={`${reason} ${t("mail.spam_tip_caution")}`}>
      <EmailTag
        className={className}
        data-testid="open-spam-tag"
        label={t("mail.spam_label")}
        tabIndex={0}
        variant="spam"
      />
    </ExplainTip>
  );
}
