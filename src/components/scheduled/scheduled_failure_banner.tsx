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
import { ExclamationTriangleIcon } from "@heroicons/react/24/solid";

import { StatusAlert } from "@/components/ui/status_alert";
import { use_is_sending_limited } from "@/components/common/sending_limited_tip";
import {
  is_scheduled_sending_limited,
  scheduled_failure_message_key,
} from "@/components/scheduled/scheduled_failure";
import { use_i18n } from "@/lib/i18n/context";

interface ScheduledFailureBannerProps {
  scheduled: { status?: string; failure_reason?: string | null };
  className?: string;
}

export function ScheduledFailureBanner({
  scheduled,
  className,
}: ScheduledFailureBannerProps) {
  const { t } = use_i18n();
  const is_limited = use_is_sending_limited();

  if (scheduled.status !== "failed") {
    return null;
  }

  return (
    <StatusAlert
      className={className}
      data-testid="scheduled_failure_banner"
      icon={ExclamationTriangleIcon}
      tone="error"
    >
      <p>{t(scheduled_failure_message_key(scheduled.failure_reason))}</p>
      {is_limited && is_scheduled_sending_limited(scheduled) && (
        <p className="mt-1">{t("errors.sending_limited_body")}</p>
      )}
    </StatusAlert>
  );
}
