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
import type { SyntheticEvent } from "react";

import { ClipboardDocumentIcon } from "@heroicons/react/24/solid";

import { use_i18n } from "@/lib/i18n/context";
import { copy_with_toast } from "@/utils/copy_with_toast";
import { cn } from "@/lib/utils";
import { email_tag_variants } from "@/components/ui/email_tag";

interface RowCodeCopyButtonProps {
  code: string;
  on_copied?: () => void;
}

function stop_row_event(event: SyntheticEvent) {
  event.stopPropagation();
}

export function RowCodeCopyButton({ code, on_copied }: RowCodeCopyButtonProps) {
  const { t } = use_i18n();

  const handle_copy = async () => {
    const copied = await copy_with_toast(
      code,
      t("mail.code_copied"),
      t("common.failed_to_copy"),
    );

    if (copied) on_copied?.();
  };

  return (
    <button
      aria-label={t("mail.copy_code_value", { code })}
      className={cn(
        email_tag_variants({ variant: "custom", size: "sm" }),
        "mail_label_chip mail_row_chip mail_code_chip flex-shrink-0 tabular-nums",
      )}
      data-testid="row-copy-code"
      draggable={false}
      title={t("mail.copy_code")}
      type="button"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void handle_copy();
      }}
      onContextMenu={stop_row_event}
      onDoubleClick={stop_row_event}
      onDragStart={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
      onKeyDown={stop_row_event}
    >
      <ClipboardDocumentIcon aria-hidden="true" className="flex-shrink-0" />
      <span className="truncate select-text">{code}</span>
    </button>
  );
}
