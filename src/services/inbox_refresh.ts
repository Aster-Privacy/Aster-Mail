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
import { emit_refresh_requested } from "@/hooks/mail_events";

export type RefreshOutcome = "refreshed" | "failed" | "pending" | "unreported";
export type RefreshTask = Promise<boolean | undefined | void>;

export const REFRESH_WAIT_LIMIT_MS = 12_000;

let collecting: RefreshTask[] | null = null;
let active_refresh: Promise<RefreshOutcome> | null = null;

export function report_refresh(task: RefreshTask): void {
  collecting?.push(task);
}

function collect_tasks(): RefreshTask[] {
  const tasks: RefreshTask[] = [];

  collecting = tasks;
  try {
    emit_refresh_requested();
  } finally {
    collecting = null;
  }

  return tasks;
}

async function settle_tasks(tasks: RefreshTask[]): Promise<RefreshOutcome> {
  const results = await Promise.all(
    tasks.map((task) => task.catch(() => false)),
  );

  if (results.includes(false)) return "failed";

  return results.includes(true) ? "refreshed" : "unreported";
}

export function refresh_mail(): Promise<RefreshOutcome> {
  if (active_refresh) return active_refresh;

  let limit_timer: ReturnType<typeof setTimeout> | undefined;
  const limit = new Promise<RefreshOutcome>((resolve) => {
    limit_timer = setTimeout(() => resolve("pending"), REFRESH_WAIT_LIMIT_MS);
  });
  const run = Promise.race([settle_tasks(collect_tasks()), limit]).finally(
    () => {
      clearTimeout(limit_timer);
      active_refresh = null;
    },
  );

  active_refresh = run;

  return run;
}
