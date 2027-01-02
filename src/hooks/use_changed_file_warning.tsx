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
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { ConfirmationModal } from "@/components/modals/confirmation_modal";
import { use_i18n } from "@/lib/i18n/context";

export function use_changed_file_warning(): {
  confirm_changed_file: () => Promise<boolean>;
  changed_file_dialog: ReactNode;
} {
  const { t } = use_i18n();
  const answer_ref = useRef<((accepted: boolean) => void) | null>(null);
  const is_mounted_ref = useRef(true);
  const [is_open, set_is_open] = useState(false);

  const answer = useCallback((accepted: boolean) => {
    const resolve = answer_ref.current;

    answer_ref.current = null;
    set_is_open(false);
    resolve?.(accepted);
  }, []);

  const confirm_changed_file = useCallback(
    () =>
      new Promise<boolean>((resolve) => {
        answer_ref.current?.(false);
        answer_ref.current = null;
        if (!is_mounted_ref.current) {
          resolve(false);

          return;
        }
        answer_ref.current = resolve;
        set_is_open(true);
      }),
    [],
  );

  useEffect(() => {
    is_mounted_ref.current = true;

    return () => {
      is_mounted_ref.current = false;
      answer_ref.current?.(false);
      answer_ref.current = null;
    };
  }, []);

  return {
    confirm_changed_file,
    changed_file_dialog: (
      <ConfirmationModal
        focus_cancel
        confirm_text={t("common.continue_anyway")}
        is_open={is_open}
        message={t("common.changed_file_desc")}
        on_cancel={() => answer(false)}
        on_confirm={() => answer(true)}
        title={t("common.changed_file_title")}
        variant="warning"
      />
    ),
  };
}
