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
import { useSyncExternalStore } from "react";
import { ShieldExclamationIcon } from "@heroicons/react/24/outline";

import { use_i18n } from "@/lib/i18n/context";
import {
  is_repeated_delivery,
  subscribe_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";

interface RepeatedDeliveryNoticeProps {
  message_id: string | null | undefined;
  className?: string;
}

export function RepeatedDeliveryNotice({
  message_id,
  className = "mx-4 mt-2 mb-3",
}: RepeatedDeliveryNoticeProps) {
  const { t } = use_i18n();
  const repeated = useSyncExternalStore(
    subscribe_message_sender_identity,
    () => is_repeated_delivery(message_id),
    () => false,
  );

  if (!repeated) return null;

  return (
    <div
      className={`flex items-start gap-2 rounded-xl border px-3 py-2 ${className}`}
      data-repeated-delivery=""
      role="alert"
      style={{
        backgroundColor: "var(--cat-amber-soft)",
        borderColor: "var(--cat-amber-border)",
      }}
    >
      <ShieldExclamationIcon
        aria-hidden="true"
        className="mt-0.5 h-4 w-4 flex-shrink-0"
        style={{ color: "var(--cat-amber-fg)" }}
      />
      <p className="min-w-0 flex-1 text-[13px] leading-snug text-txt-secondary">
        {t("mail.repeated_delivery")}
      </p>
    </div>
  );
}
