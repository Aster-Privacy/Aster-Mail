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
import type { MailItemUpdatedEventDetail } from "@/hooks/mail_events";

import {
  emit_mail_item_updated,
  emit_mail_soft_refresh,
} from "@/hooks/mail_events";
import { forget_removed_ids } from "@/services/removed_items";

export function restore_detail_rows(
  ids: string[],
  update: Omit<MailItemUpdatedEventDetail, "id">,
): void {
  forget_removed_ids(ids);
  for (const id of ids) {
    emit_mail_item_updated({ id, ...update });
  }
  emit_mail_soft_refresh();
}
