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
import { useCallback } from "react";

import { open_block_sender_dialog } from "@/components/modals/block_sender_dialog_host";
import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { is_spam_reportable } from "@/lib/utils";

export interface BlockSenderTarget {
  sender_email: string;
  sender_name?: string;
  system_origin?: boolean;
  is_external?: boolean;
}

interface BlockSenderConfirmResult {
  request_block_sender: (target: BlockSenderTarget) => void;
  block_sender_dialog: React.ReactElement | null;
}

export function use_block_sender_confirm(): BlockSenderConfirmResult {
  const { t } = use_i18n();
  const request_block_sender = useCallback(
    (next: BlockSenderTarget) => {
      if (!next.sender_email) {
        show_toast(t("common.failed_to_block_sender"), "error");

        return;
      }

      if (!is_spam_reportable(next)) {
        show_toast(t("settings.block_system_sender_refused"), "error");

        return;
      }

      void open_block_sender_dialog({
        email: next.sender_email,
        name: next.sender_name,
        system_origin: next.system_origin,
        is_external: next.is_external,
      });
    },
    [t],
  );

  return { request_block_sender, block_sender_dialog: null };
}
