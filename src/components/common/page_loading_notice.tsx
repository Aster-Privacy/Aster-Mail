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
import { Spinner } from "@/components/ui/spinner";
import { use_loading_slot } from "@/hooks/use_loading_slot";
import { createPortal } from "react-dom";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_exit_presence } from "@/hooks/use_exit_presence";
import { use_i18n } from "@/lib/i18n/context";

export function LoadingPill({ show = true }: { show?: boolean }) {
  const { t } = use_i18n();
  const mounted = use_exit_presence(show);

  if (!mounted) return null;

  return createPortal(
    <div
      data-mail-loading="page"
      data-state={show ? "open" : "closed"}
      role="status"
      className="app_loading_toast pointer-events-none fixed inset-x-0 mx-auto w-fit top-3 z-[100]"
    >
      <Spinner size="md" aria-hidden="true" />
      {t("common.loading")}
    </div>,
    document.body,
  );
}

export function PageLoadingNotice({
  test_id,
  delay = 750,
}: {
  test_id?: string;
  delay?: number;
}) {
  const visible = use_loading_slot(use_delayed_flag(true, delay, 0));

  return (
    <div aria-busy="true" data-testid={test_id} className="pointer-events-none">
      <LoadingPill show={visible} />
    </div>
  );
}
