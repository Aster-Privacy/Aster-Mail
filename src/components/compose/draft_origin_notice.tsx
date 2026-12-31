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
import { ExclamationCircleIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";

export function DraftOriginNotice() {
  const { t } = use_i18n();

  return (
    <div
      className="flex flex-shrink-0 items-start gap-2.5 px-4 py-2 text-[13px] leading-5 text-txt-primary"
      role="status"
    >
      <ExclamationCircleIcon className="h-5 w-5 flex-shrink-0 text-txt-tertiary" />
      <span className="min-w-0 flex-1">{t("common.draft_origin_notice")}</span>
    </div>
  );
}
