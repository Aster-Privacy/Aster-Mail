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
import { useSyncExternalStore } from "react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert_dialog";
import { Button } from "@/components/ui/button";
import { use_i18n } from "@/lib/i18n/context";
import {
  cancel_passkey_window,
  is_passkey_window_waiting,
  open_passkey_window,
  subscribe_passkey_window,
} from "@/services/api/passkey_window";

export function PasskeyWindowHost() {
  const { t } = use_i18n();
  const is_open = useSyncExternalStore(
    subscribe_passkey_window,
    is_passkey_window_waiting,
  );

  return (
    <AlertDialog
      open={is_open}
      onOpenChange={(open) => {
        if (!open) cancel_passkey_window();
      }}
    >
      <AlertDialogContent className="gap-0 p-0 max-h-[calc(100dvh-24px)] w-[calc(100vw-24px)] overflow-y-auto overscroll-contain max-w-[380px]">
        <div className="px-6 pt-6 pb-5">
          <AlertDialogHeader className="space-y-2">
            <AlertDialogTitle className="text-[16px] font-semibold">
              {t("passkeys.window_prompt_title")}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[14px] leading-normal [overflow-wrap:anywhere]">
              {t("passkeys.window_prompt_message")}
            </AlertDialogDescription>
          </AlertDialogHeader>
        </div>
        <AlertDialogFooter className="flex-row flex-wrap gap-3 px-6 pb-6 pt-2 sm:justify-end">
          <Button
            className="mt-0 whitespace-nowrap max-sm:flex-1"
            variant="outline"
            onClick={cancel_passkey_window}
          >
            {t("common.cancel")}
          </Button>
          <Button
            className="whitespace-nowrap max-sm:flex-1"
            onClick={open_passkey_window}
          >
            {t("common.continue")}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
