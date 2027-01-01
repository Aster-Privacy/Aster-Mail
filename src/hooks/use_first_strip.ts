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
import { useCallback, useMemo, useState } from "react";

type StripReporter = (is_visible: boolean) => void;

export function use_first_strip<T extends string>(names: readonly T[]) {
  const [first_strip, set_first_strip] = useState<T | null>(null);

  const reporters = useMemo(
    () =>
      Object.fromEntries(
        names.map((name): [T, StripReporter] => [
          name,
          (is_visible) => {
            if (is_visible) set_first_strip((current) => current ?? name);
          },
        ]),
      ) as Record<T, StripReporter>,
    [names],
  );

  const is_held = useCallback(
    (name: T) => first_strip !== null && first_strip !== name,
    [first_strip],
  );

  return { is_held, reporters };
}
