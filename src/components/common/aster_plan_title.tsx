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
interface AsterPlanTitleProps {
  name: string;
  className?: string;
}

export function AsterPlanTitle({ name, className }: AsterPlanTitleProps) {
  return (
    <span
      className={`flex select-none items-baseline gap-2 leading-none ${className ?? ""}`}
      data-testid="aster-plan-title"
    >
      <img
        alt="Aster"
        className="h-[0.73em] w-auto"
        draggable={false}
        src="/text_logo.png"
      />
      <span className="font-extrabold">{name}</span>
    </span>
  );
}
