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
import { PageLoadingNotice } from "@/components/common/page_loading_notice";

export type EmailOpenSkeletonVariant = "full" | "split" | "popup" | "detail";

interface EmailOpenSkeletonProps {
  variant?: EmailOpenSkeletonVariant;
}

export function EmailOpenSkeleton({ variant }: EmailOpenSkeletonProps) {
  return (
    <div className={variant === "popup" ? "mx-auto w-full max-w-4xl" : "w-full"}>
      <PageLoadingNotice delay={400} />
    </div>
  );
}
