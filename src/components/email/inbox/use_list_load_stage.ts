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
import { useEffect, useRef, useState } from "react";

export const LIST_LOADING_INDICATOR_DELAY_MS = 150;
export const LIST_LOADING_SLOW_MS = 5_000;

export type ListLoadStage = "hidden" | "loading" | "slow" | "offline" | "error";

type ElapsedLevel = "none" | "shown" | "slow";

interface Elapsed {
  run_key: string;
  level: ElapsedLevel;
}

interface ListLoadStageParams {
  pending: boolean;
  failed: boolean;
  is_online: boolean;
  run_key: string;
}

export function use_list_load_stage({
  pending,
  failed,
  is_online,
  run_key,
}: ListLoadStageParams): ListLoadStage {
  const [elapsed, set_elapsed] = useState<Elapsed>({
    run_key,
    level: "none",
  });
  const was_visible_ref = useRef(false);
  const carried_level: ElapsedLevel = was_visible_ref.current
    ? "shown"
    : "none";
  const level = elapsed.run_key === run_key ? elapsed.level : carried_level;

  let stage: ListLoadStage = "hidden";

  if (failed) {
    stage = is_online ? "error" : "offline";
  } else if (pending && level !== "none") {
    if (!is_online) stage = "offline";
    else stage = level === "slow" ? "slow" : "loading";
  }

  useEffect(() => {
    was_visible_ref.current = stage !== "hidden";
  });

  useEffect(() => {
    if (!pending) {
      set_elapsed({ run_key, level: failed ? "shown" : "none" });

      return;
    }
    const starts_visible = was_visible_ref.current;
    let timer: ReturnType<typeof setTimeout>;
    const arm_slow = (wait_ms: number): void => {
      timer = setTimeout(
        () => set_elapsed({ run_key, level: "slow" }),
        wait_ms,
      );
    };

    if (starts_visible) {
      set_elapsed({ run_key, level: "shown" });
      arm_slow(LIST_LOADING_SLOW_MS);
    } else {
      set_elapsed({ run_key, level: "none" });
      timer = setTimeout(() => {
        set_elapsed({ run_key, level: "shown" });
        arm_slow(LIST_LOADING_SLOW_MS - LIST_LOADING_INDICATOR_DELAY_MS);
      }, LIST_LOADING_INDICATOR_DELAY_MS);
    }

    return () => clearTimeout(timer);
  }, [pending, failed, run_key]);

  return stage;
}
