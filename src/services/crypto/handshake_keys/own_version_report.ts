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
import { last_reported_x3dh } from "../envelope_capability";
import { get_vault_from_memory } from "../memory_key_store";
import { capture_publish_owner } from "../publish_owner";
import { X3DH_VERSION_ACCOUNT_BOUND } from "../x3dh";

import { is_account_bound_starting } from "./account_bound_start";
import { identity_marker } from "./bundle_signing";

const REPORT_WAIT_MS = 5000;

let report_in_progress: Promise<unknown> | null = null;

export function track_own_report(report: Promise<unknown>): void {
  const tracked = report
    .catch(() => undefined)
    .finally(() => {
      if (report_in_progress === tracked) report_in_progress = null;
    });

  report_in_progress = tracked;
}

export async function settle_own_report(): Promise<void> {
  const waited = report_in_progress;

  if (!waited || is_account_bound_reported()) return;

  let timer: ReturnType<typeof setTimeout> | undefined;

  await Promise.race([
    waited,
    new Promise<void>((resolve) => {
      timer = setTimeout(resolve, REPORT_WAIT_MS);
    }),
  ]);
  clearTimeout(timer);

  if (report_in_progress === waited) report_in_progress = null;
}

export function is_account_bound_reported(): boolean {
  try {
    const user_id = capture_publish_owner();
    const identity_public = get_vault_from_memory()?.ratchet_identity_public;

    if (!user_id || !identity_public) return false;

    return (
      last_reported_x3dh(user_id, identity_marker(identity_public)) >=
      X3DH_VERSION_ACCOUNT_BOUND
    );
  } catch {
    return false;
  }
}

export function is_own_version_settled(): boolean {
  try {
    const user_id = capture_publish_owner();

    return (
      !user_id ||
      is_account_bound_reported() ||
      !is_account_bound_starting(user_id)
    );
  } catch {
    return true;
  }
}
