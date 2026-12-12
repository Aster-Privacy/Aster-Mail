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
import { Island } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";

export interface RecoveryCodeEntry {
  code: string;
  used?: boolean;
}

interface RecoveryCodeListProps {
  codes: (string | RecoveryCodeEntry)[];
  className?: string;
  test_id?: string;
}

function to_entry(code: string | RecoveryCodeEntry): RecoveryCodeEntry {
  return typeof code === "string" ? { code } : code;
}

export function RecoveryCodeList({
  codes,
  className,
  test_id = "recovery-code",
}: RecoveryCodeListProps) {
  const { t } = use_i18n();
  const entries = codes.map(to_entry);

  return (
    <Island
      aria-label={t("auth.n_recovery_codes", { count: entries.length })}
      as="ol"
      className={`flex flex-col gap-1.5${className ? ` ${className}` : ""}`}
      padding="md"
    >
      {entries.map((entry, index) => (
        <li key={`${index}-${entry.code}`} className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="w-7 flex-shrink-0 font-mono text-[13px] tabular-nums text-txt-muted"
          >
            {index + 1}.
          </span>
          <span
            className={`notranslate min-w-0 flex-1 select-text whitespace-nowrap font-mono text-[15px] font-medium ${
              entry.used ? "text-txt-muted line-through" : "text-txt-primary"
            }`}
            data-testid={test_id}
            data-used={entry.used ? "true" : undefined}
            translate="no"
          >
            {entry.code}
          </span>
        </li>
      ))}
    </Island>
  );
}
