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
import type { Attachment } from "@/components/compose/compose_shared";

import { extract_inline_images } from "@/components/compose/compose_shared_core";

export function carries_files(message: {
  body: string;
  attachments?: Attachment[];
  attach_public_key?: boolean;
}): boolean {
  return (
    message.attach_public_key === true ||
    (message.attachments?.length ?? 0) > 0 ||
    extract_inline_images(message.body).images.length > 0
  );
}
