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
import { ArrowTurnDownRightIcon } from "@heroicons/react/20/solid";

export function StepFlow({ steps }: { steps: string[] }) {
  return (
    <ol className="flex flex-col gap-2">
      {steps.map((step, index) => (
        <li
          key={index}
          className="flex items-start gap-2"
          style={{ paddingInlineStart: index > 1 ? (index - 1) * 26 : 0 }}
        >
          {index > 0 && (
            <ArrowTurnDownRightIcon
              aria-hidden="true"
              className="mt-px h-[18px] w-[18px] flex-shrink-0 text-txt-muted rtl:-scale-x-100"
            />
          )}
          <span
            className={
              index === steps.length - 1
                ? "text-[14px] font-medium leading-5 text-txt-primary"
                : "text-[14px] leading-5 text-txt-secondary"
            }
          >
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
