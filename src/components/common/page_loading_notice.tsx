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
import { use_loading_slot } from "@/hooks/use_loading_slot";
import { createPortal } from "react-dom";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";

export function PageLoadingNotice({
  test_id,
  delay = 350,
}: {
  test_id?: string;
  delay?: number;
}) {
  const { t } = use_i18n();
  const visible = use_loading_slot(use_delayed_flag(true, delay, 0));

  return (
    <div aria-busy="true" data-testid={test_id} className="pointer-events-none">
      {visible &&
        createPortal(
          <div
            data-mail-loading="page"
            role="status"
            className="pointer-events-none fixed inset-x-0 mx-auto w-fit top-3 z-[100] inline-flex items-center gap-2 rounded-[var(--aster-radius-floating)] border border-edge-secondary bg-[var(--aster-floating-bg,var(--modal-bg))] min-h-11 px-4 py-2.5 text-sm font-medium text-txt-primary shadow-[var(--aster-floating-shadow)]"
          >
            <span
              aria-hidden="true"
              className="size-4 shrink-0 rounded-full border-2 border-current border-r-transparent text-txt-muted motion-safe:animate-spin"
            />
            {t("common.loading")}
          </div>,
          document.body,
        )}
    </div>
  );
}
