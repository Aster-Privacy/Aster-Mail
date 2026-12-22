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
import type { LanguageCode } from "@/services/translation/engine_types";

import { use_i18n } from "@/lib/i18n/context";
import { use_translation_sources } from "@/components/email/hooks/use_translation_sources";
import { MobileBottomSheet } from "@/components/mobile/mobile_bottom_sheet";

export function MobileTranslateSheet({
  is_open,
  on_close,
  on_select,
}: {
  is_open: boolean;
  on_close: () => void;
  on_select: (language: LanguageCode) => void;
}) {
  const { t } = use_i18n();
  const { target_name, sources } = use_translation_sources();
  const title = t("mail.translation_translate_to", { language: target_name });

  return (
    <MobileBottomSheet aria_label={title} is_open={is_open} on_close={on_close}>
      <div className="px-4 pb-4">
        <h3 className="mb-3 text-[16px] font-semibold text-[var(--text-primary)]">
          {title}
        </h3>
        <p className="mb-1 px-3 text-[12px] text-[var(--text-muted)]">
          {t("mail.translation_message_language")}
        </p>
        <div className="space-y-1">
          {sources.map((source) => (
            <button
              key={source.code}
              className="flex w-full items-center rounded-xl px-3 py-3 text-start text-[14px] font-medium text-[var(--text-primary)] active:bg-[var(--bg-tertiary)]"
              type="button"
              onClick={() => on_select(source.code)}
            >
              {source.name}
            </button>
          ))}
        </div>
      </div>
    </MobileBottomSheet>
  );
}
