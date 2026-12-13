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
import { useSyncExternalStore } from "react";

import {
  has_sender_identity_doubt,
  is_official_address,
  is_official_sender,
  type SenderTrustSource,
} from "@/lib/utils";
import {
  get_message_sender_identity,
  subscribe_message_sender_identity,
} from "@/services/crypto/ratchet_verification_status";
import { use_i18n } from "@/lib/i18n/context";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface OfficialBadgeProps {
  sender: SenderTrustSource;
  address_only?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function OfficialBadge({
  sender,
  address_only = false,
  size = "sm",
  className = "",
}: OfficialBadgeProps) {
  const { t } = use_i18n();

  const message_id = (sender as { id?: unknown }).id;
  const checked_identity = useSyncExternalStore(
    subscribe_message_sender_identity,
    () =>
      typeof message_id === "string" && message_id
        ? get_message_sender_identity(message_id)
        : null,
  );
  const earned = address_only
    ? is_official_address(sender.sender_email)
    : is_official_sender({
        ...sender,
        sender_identity: has_sender_identity_doubt(sender)
          ? sender.sender_identity
          : checked_identity,
      });

  if (!earned) return null;

  const dimension = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const label = t("mail.official_sender");

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          aria-label={label}
          className={`inline-flex items-center self-center flex-shrink-0 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_srgb,var(--accent-color)_50%,transparent)] ${className}`}
          title={label}
          type="button"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            alt={label}
            className={`block ${dimension}`}
            draggable={false}
            src="/official_badge.webp"
          />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-72 p-3"
        side="bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start gap-2.5">
          <img
            alt=""
            className="h-6 w-6 flex-shrink-0"
            draggable={false}
            src="/official_badge.webp"
          />
          <div className="min-w-0">
            <p className="text-sm font-semibold text-txt-primary">{label}</p>
            <p className="mt-1 text-xs leading-relaxed text-txt-muted">
              {t("mail.official_sender_desc")}
            </p>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
