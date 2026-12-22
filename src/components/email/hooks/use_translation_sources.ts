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
import { useMemo } from "react";

import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import {
  derive_accepted_languages,
  language_display_name,
  primary_target,
} from "@/services/translation/accepted_languages";
import {
  type LanguageCode,
  SUPPORTED_LANGUAGES,
} from "@/services/translation/engine_types";

export interface TranslationSource {
  code: LanguageCode;
  name: string;
}

export interface TranslationSources {
  target_name: string;
  sources: TranslationSource[];
}

export function use_translation_sources(): TranslationSources {
  const { preferences } = use_preferences();
  const { language: ui_locale } = use_i18n();

  return useMemo(() => {
    const target = primary_target(
      derive_accepted_languages(
        preferences.translate_languages ?? [],
        ui_locale,
        typeof navigator !== "undefined" ? navigator.languages : [],
      ),
      ui_locale,
    );

    return {
      target_name: language_display_name(target, ui_locale),
      sources: SUPPORTED_LANGUAGES.filter((code) => code !== target)
        .map((code) => ({ code, name: language_display_name(code, ui_locale) }))
        .sort((a, b) => a.name.localeCompare(b.name, ui_locale)),
    };
  }, [preferences.translate_languages, ui_locale]);
}
