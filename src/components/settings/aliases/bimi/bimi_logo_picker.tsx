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
import type { TranslationKey } from "@/lib/i18n/types";

import { useRef, type DragEvent } from "react";
import { PhotoIcon } from "@heroicons/react/24/solid";

import { FilePickList } from "@/components/ui/file_pick_list";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";
import { BIMI_MAX_UPLOAD_BYTES } from "@/services/api/bimi";

export type BimiFileResult =
  { ok: true; svg: string } | { ok: false; error: TranslationKey };

export async function read_bimi_file(file: File): Promise<BimiFileResult> {
  const is_svg =
    file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg");

  if (!is_svg) return { ok: false, error: "settings.bimi_error_not_svg_file" };
  if (file.size > BIMI_MAX_UPLOAD_BYTES) {
    return { ok: false, error: "settings.bimi_error_file_too_large" };
  }

  const svg = await file.text();

  if (svg.includes("�")) {
    return { ok: false, error: "settings.bimi_err_not_utf8" };
  }

  return { ok: true, svg };
}

interface BimiLogoPickerProps {
  uploading: boolean;
  preview_png: string | null;
  on_file: (file: File) => void;
}

export function BimiLogoPicker({
  uploading,
  preview_png,
  on_file,
}: BimiLogoPickerProps) {
  const { t } = use_i18n();
  const input_ref = useRef<HTMLInputElement>(null);

  const handle_drop = (event: DragEvent<HTMLDivElement>) => {
    const file = event.dataTransfer.files?.[0];

    if (file) on_file(file);
  };

  const file_input = (
    <input
      ref={input_ref}
      accept=".svg,image/svg+xml"
      aria-label={t("settings.bimi_choose_file")}
      className="hidden"
      type="file"
      onChange={(event) => {
        const file = event.target.files?.[0];

        event.target.value = "";
        if (file) on_file(file);
      }}
    />
  );

  return (
    <>
      <FilePickList
        disabled={uploading}
        rows={[
          {
            id: "logo",
            label: uploading
              ? t("settings.bimi_uploading")
              : preview_png
                ? t("settings.bimi_logo_ready")
                : t("settings.bimi_choose_file"),
            description: preview_png ? t("settings.bimi_replace_logo") : "SVG",
            icon: uploading ? (
              <Spinner size="sm" />
            ) : preview_png ? (
              <img
                alt={t("settings.bimi_preview_alt")}
                className="h-8 w-8 rounded-full object-cover"
                draggable={false}
                src={`data:image/png;base64,${preview_png}`}
              />
            ) : (
              <PhotoIcon aria-hidden="true" className="h-5 w-5" />
            ),
            on_press: () => input_ref.current?.click(),
          },
        ]}
        on_drop={handle_drop}
      />
      {file_input}
    </>
  );
}
