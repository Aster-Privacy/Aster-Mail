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
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const SCROLLABLE_PAGE_CLASS = "fixed inset-0 overflow-y-auto";
export const SCROLLABLE_PAGE_INNER_CLASS =
  "min-h-full flex items-center justify-center";

interface ScrollablePageProps {
  children: ReactNode;
  as?: "div" | "main";
  class_name?: string;
  inner_class_name?: string;
}

export function ScrollablePage({
  children,
  as: Outer = "div",
  class_name,
  inner_class_name,
}: ScrollablePageProps) {
  return (
    <Outer className={cn(SCROLLABLE_PAGE_CLASS, class_name)}>
      <div className={cn(SCROLLABLE_PAGE_INNER_CLASS, inner_class_name)}>
        {children}
      </div>
    </Outer>
  );
}
