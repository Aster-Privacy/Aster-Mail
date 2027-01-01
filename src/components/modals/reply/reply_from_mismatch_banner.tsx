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
import { XMarkIcon } from "@heroicons/react/20/solid";

import { StatusAlert } from "@/components/ui/status_alert";
import { use_i18n } from "@/lib/i18n/context";

export interface ReplyFromMismatchBannerProps {
  visible: boolean;
  received: string;
  selected: string;
  can_use_received: boolean;
  on_use_received: () => void;
  on_dismiss: () => void;
}

export function ReplyFromMismatchBanner({
  visible,
  received,
  selected,
  can_use_received,
  on_use_received,
  on_dismiss,
}: ReplyFromMismatchBannerProps) {
  const { t } = use_i18n();

  if (!visible || !received || !selected) return null;

  return (
    <StatusAlert
      actions={
        <button
          aria-label={t("common.dismiss")}
          className="flex-shrink-0 rounded-full p-1.5 text-white transition-colors hover:bg-black/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          type="button"
          onClick={on_dismiss}
        >
          <XMarkIcon className="h-5 w-5" />
        </button>
      }
      className="mx-4 mt-2"
      data-testid="reply-from-mismatch-banner"
      tone="warning"
    >
      <p>{t("mail.reply_from_mismatch_banner", { received, selected })}</p>
      {can_use_received && (
        <button
          className="mt-1.5 rounded-[var(--aster-radius-control)] bg-black/20 px-2.5 py-1 text-start text-xs font-medium text-white transition-colors hover:bg-black/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          type="button"
          onClick={on_use_received}
        >
          {t("mail.reply_from_mismatch_banner_switch", { received })}
        </button>
      )}
    </StatusAlert>
  );
}
