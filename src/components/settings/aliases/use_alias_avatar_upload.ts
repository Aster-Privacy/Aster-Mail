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

import { useEffect, useState } from "react";

import { show_toast } from "@/components/toast/simple_toast";
import { use_i18n } from "@/lib/i18n/context";
import { compress_square_avatar } from "@/utils/square_avatar_image";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_BYTES = 5 * 1024 * 1024;

interface AliasAvatarUploadOptions {
  profile_picture?: string;
  save: (value: string | null) => Promise<{ error?: string }>;
  on_changed?: () => void;
}

export function use_alias_avatar_upload({
  profile_picture,
  save,
  on_changed,
}: AliasAvatarUploadOptions) {
  const { t } = use_i18n();
  const [local_picture, set_local_picture] = useState<string | undefined>();
  const [uploading, set_uploading] = useState(false);

  useEffect(() => {
    set_local_picture(undefined);
  }, [profile_picture]);

  const apply = async (
    value: () => Promise<string | null>,
    success_key: TranslationKey,
  ) => {
    set_uploading(true);
    try {
      const next = await value();

      set_local_picture(next ?? "");
      const response = await save(next);

      if (response.error) throw new Error(response.error);
      show_toast(t(success_key), "success");
      on_changed?.();
    } catch {
      set_local_picture(undefined);
      show_toast(
        t("common.failed_update_alias_avatar" as TranslationKey),
        "error",
      );
    } finally {
      set_uploading(false);
    }
  };

  const handle_file_select = async (file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      show_toast(t("common.valid_image_error"), "error");

      return;
    }

    if (file.size > MAX_BYTES) {
      show_toast(t("common.image_size_error"), "error");

      return;
    }

    await apply(
      () => compress_square_avatar(file),
      "common.alias_avatar_updated" as TranslationKey,
    );
  };

  const handle_remove = () =>
    apply(async () => null, "common.alias_avatar_removed" as TranslationKey);

  return {
    displayed_picture:
      local_picture !== undefined
        ? local_picture || undefined
        : profile_picture,
    uploading,
    handle_file_select,
    handle_remove,
  };
}
