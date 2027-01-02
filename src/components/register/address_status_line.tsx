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
import type { AddressStatus } from "@/components/register/hooks/use_address_status";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  XCircleIcon,
} from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";

interface AddressStatusLineProps {
  id: string;
  status: AddressStatus;
  error?: string;
  is_alias?: boolean;
}

export const AddressStatusLine = ({
  id,
  status,
  error,
  is_alias = false,
}: AddressStatusLineProps) => {
  const { t } = use_i18n();
  const message =
    error ||
    (status === "taken" &&
      t(is_alias ? "auth.setup_alias_taken" : "auth.setup_address_taken"));

  return (
    <p
      aria-live="polite"
      className="mt-1.5 min-h-5 px-1 text-[13px] leading-5 text-txt-muted"
      id={id}
    >
      {message && (
        <span
          className="flex items-start gap-1.5 font-medium"
          style={{ color: "var(--color-danger)" }}
        >
          <XCircleIcon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          {message}
        </span>
      )}
      {!message && status === "too_short" && (
        <span className="flex items-center gap-1.5 font-medium text-amber-600 dark:text-amber-400">
          <ExclamationCircleIcon
            aria-hidden="true"
            className="h-4 w-4 shrink-0"
          />
          {t("auth.username_min_length")}
        </span>
      )}
      {!message && status === "checking" && (
        <span className="flex items-center gap-1.5">
          <Spinner size="sm" />
          {t("settings.address_change_checking")}
        </span>
      )}
      {!message && status === "available" && (
        <span className="flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
          <CheckCircleIcon aria-hidden="true" className="h-4 w-4 shrink-0" />
          {t(
            is_alias
              ? "auth.setup_alias_available"
              : "auth.setup_address_available",
          )}
        </span>
      )}
    </p>
  );
};
