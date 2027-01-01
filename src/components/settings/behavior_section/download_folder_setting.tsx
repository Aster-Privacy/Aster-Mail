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

import { useEffect, useRef, useState } from "react";
import { Button, SettingControlRow } from "@aster/ui";

import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import {
  type DownloadFolderStatus,
  choose_download_folder,
  get_download_folder_status,
  reset_download_folder,
} from "@/native/desktop_download_folder";

function FolderPath({ path }: { path: string }) {
  return (
    <span
      className="mt-1 block truncate font-mono text-xs text-txt-secondary rtl:text-right"
      dir="ltr"
      title={path}
    >
      {path}
    </span>
  );
}

export function DownloadFolderSetting() {
  const { t } = use_i18n();
  const [status, set_status] = useState<DownloadFolderStatus | null>(null);
  const [busy, set_busy] = useState(false);
  const busy_ref = useRef(false);

  useEffect(() => {
    let is_active = true;
    const load = () => {
      if (busy_ref.current) return;
      get_download_folder_status().then((next) => {
        if (is_active && !busy_ref.current) set_status(next);
      });
    };

    load();
    window.addEventListener("focus", load);

    return () => {
      is_active = false;
      window.removeEventListener("focus", load);
    };
  }, []);

  const run = async (action: () => Promise<void>) => {
    if (busy_ref.current) return;
    busy_ref.current = true;
    set_busy(true);
    try {
      await action();
    } finally {
      busy_ref.current = false;
      set_busy(false);
    }
  };

  const handle_change = () =>
    run(async () => {
      const result = await choose_download_folder();

      if (result.kind === "chosen") {
        set_status(result.status);
        show_toast(t("settings.download_location_changed"), "success");
      } else if (result.kind === "unwritable") {
        show_toast(t("settings.download_location_unwritable"), "error");
      } else if (result.kind === "failed") {
        show_toast(t("common.something_went_wrong_try_again"), "error");
      }
    });

  const handle_reset = () =>
    run(async () => {
      const next = await reset_download_folder();

      if (next) {
        set_status(next);
        show_toast(t("settings.download_location_reset_done"), "success");
      } else {
        show_toast(t("common.something_went_wrong_try_again"), "error");
      }
    });

  if (!status?.supported) return null;

  const has_custom = status.custom_path !== null;
  const shown_path = has_custom ? status.custom_path : status.default_path;
  const unavailable = has_custom && !status.custom_available;

  return (
    <SettingControlRow
      control={
        <span className="flex items-center gap-2">
          {has_custom && (
            <Button
              disabled={busy}
              size="md"
              variant="ghost"
              onClick={handle_reset}
            >
              {t("settings.download_location_reset")}
            </Button>
          )}
          <Button
            disabled={busy}
            size="md"
            variant="outline"
            onClick={handle_change}
          >
            {t("settings.download_location_change")}
          </Button>
        </span>
      }
      control_width="auto"
      description={t("settings.download_location_description")}
      label={t("settings.download_location")}
      note={
        <>
          {shown_path && <FolderPath path={shown_path} />}
          {unavailable && (
            <span className="mt-1 block text-xs text-red-600 dark:text-red-400">
              {t("settings.download_location_unavailable")}
            </span>
          )}
        </>
      }
    />
  );
}
