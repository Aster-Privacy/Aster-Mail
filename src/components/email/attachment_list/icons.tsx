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
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/solid";
import type {} from "@/lib/i18n/types";

export function AttachmentCardSkeleton() {
  return (
    <div className="message_attachment_card w-full max-w-[260px] rounded-xl overflow-hidden animate-pulse">
      <div
        className="w-full h-[136px]"
        style={{ backgroundColor: "var(--aster-skeleton-fill)" }}
      />
      <div className="px-3 py-2.5">
        <div
          className="h-3 rounded w-3/4 mb-1.5"
          style={{ backgroundColor: "var(--aster-skeleton-fill)" }}
        />
        <div
          className="h-2.5 rounded w-1/3"
          style={{ backgroundColor: "var(--aster-skeleton-fill)" }}
        />
      </div>
    </div>
  );
}

export function PreviewChevronIcon({
  direction,
}: {
  direction: "left" | "right";
}) {
  const Icon = direction === "left" ? ChevronLeftIcon : ChevronRightIcon;

  return <Icon aria-hidden="true" className="w-5 h-5" />;
}
