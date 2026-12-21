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
import { memo } from "react";

import { TruncatedName } from "@/components/common/truncated_name";
import { FileKindIcon } from "@/components/common/file_kind_icon";
import { get_chip_kind } from "@/lib/attachment_utils";

interface AttachmentChipProps {
  filename: string;
  content_type: string;
  type_label: string;
  muted?: boolean;
}

export const AttachmentChip = memo(function AttachmentChip({
  filename,
  content_type,
  type_label,
  muted,
}: AttachmentChipProps): React.ReactElement {
  const kind = get_chip_kind(content_type, filename);

  return (
    <span
      className="mail_attachment_chip"
      data-kind={kind}
      data-testid="attachment-chip"
    >
      <FileKindIcon
        className="h-[18px] w-[18px]"
        content_type={content_type}
        data-testid="attachment-chip-icon"
        filename={filename}
      />
      <span className="sr-only">{`${type_label} `}</span>
      <TruncatedName
        className={`min-w-0 ${muted ? "text-txt-tertiary" : "text-txt-primary"}`}
        name={filename}
      />
    </span>
  );
});
