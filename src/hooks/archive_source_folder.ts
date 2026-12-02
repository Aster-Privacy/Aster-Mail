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
import { archive_source_folder } from "./view_membership";
import { emit_mail_changed, MAIL_EVENTS } from "./mail_events";

import {
  batched_bulk_add_folder,
  batched_bulk_remove_folder,
} from "@/services/api/mail";

async function change_source_folder(
  ids: string[],
  view: string,
  change: typeof batched_bulk_add_folder,
): Promise<boolean> {
  const folder_token = archive_source_folder(view);

  if (!folder_token || ids.length === 0) return true;

  let succeeded: boolean;

  try {
    const result = await change(ids, folder_token);

    succeeded = result.failed_ids.length === 0;
  } catch {
    succeeded = false;
  }

  emit_mail_changed();
  if (!succeeded) {
    window.dispatchEvent(new CustomEvent(MAIL_EVENTS.MAIL_SOFT_REFRESH));
  }

  return succeeded;
}

export function leave_source_folder_on_archive(
  ids: string[],
  view: string,
): Promise<boolean> {
  return change_source_folder(ids, view, batched_bulk_remove_folder);
}

export function return_to_source_folder_on_unarchive(
  ids: string[],
  view: string,
): Promise<boolean> {
  return change_source_folder(ids, view, batched_bulk_add_folder);
}
