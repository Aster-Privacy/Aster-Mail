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
import { use_i18n } from "@/lib/i18n/context";

export function DomainsWordmark({ className = "h-7" }: { className?: string }) {
  const { t } = use_i18n();
  const label = t("common.aster_domains");

  return (
    <span className="inline-flex" data-testid="domains-wordmark">
      <img
        alt={label}
        className={`${className} w-auto object-contain dark:hidden`}
        decoding="async"
        draggable={false}
        src="/aster_domains_logo_light.png"
      />
      <img
        alt={label}
        className={`${className} hidden w-auto object-contain dark:block`}
        decoding="async"
        draggable={false}
        src="/aster_domains_logo_dark.png"
      />
    </span>
  );
}
