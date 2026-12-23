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
import { use_i18n } from "@/lib/i18n/context";

interface SendFailureBannerProps {
  send_status?: string;
  send_error?: string;
  className?: string;
}

export function SendFailureBanner({
  send_status,
  send_error,
  className,
}: SendFailureBannerProps) {
  const { t } = use_i18n();

  if (send_status !== "failed" && send_status !== "bounced") {
    return null;
  }

  const reason = send_error?.trim();

  return (
    <StatusAlert
      className={className}
      icon={ExclamationTriangleIcon}
      title={t("mail.send_failed_title")}
      tone="error"
    >
      <p>{t("mail.send_failed_help")}</p>
      {reason && <p className="mt-1 break-words font-mono text-xs">{reason}</p>}
    </StatusAlert>
  );
}
