// SPDX-FileCopyrightText: 2026 Aster Communications Inc.
// SPDX-License-Identifier: AGPL-3.0-or-later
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
import type { DraftAttachmentData } from "@/services/api/multi_drafts";
import type { Attachment } from "@/components/compose/compose_shared";

import { draft_data_to_attachments } from "@/components/compose/compose_draft_helpers";
import { strip_metadata_lossless } from "@/lib/strip_image_metadata";
import { format_bytes } from "@/lib/utils";

export interface RestoredDraftAttachments {
  attachments: Attachment[];
  unstripped: string[];
}

export function restore_draft_attachments(
  data: DraftAttachmentData[],
  strip_enabled: boolean,
): RestoredDraftAttachments {
  const restored = draft_data_to_attachments(data);

  if (!strip_enabled) return { attachments: restored, unstripped: [] };

  const unstripped: string[] = [];
  const attachments = restored.map((attachment) => {
    const result = strip_metadata_lossless(attachment.data);

    if (result.status !== "stripped") {
      if (
        result.status === "failed" ||
        attachment.mime_type.startsWith("image/")
      ) {
        unstripped.push(attachment.name);
      }

      return attachment;
    }

    return {
      ...attachment,
      data: result.data,
      size: format_bytes(result.data.byteLength),
      size_bytes: result.data.byteLength,
    };
  });

  return { attachments, unstripped };
}
