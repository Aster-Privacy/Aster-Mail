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
import { Switch } from "@aster/ui";

import { use_preferences } from "@/contexts/preferences_context";
import { use_i18n } from "@/lib/i18n/context";
import { is_alias_watched, set_alias_watched } from "@/utils/watched_aliases";

export function AliasWatchSwitch({ alias_address }: { alias_address: string }) {
  const { t } = use_i18n();
  const { preferences, update_preference } = use_preferences();

  return (
    <Switch
      aria-label={t("settings.alias_watch_label")}
      checked={is_alias_watched(preferences.watched_aliases, alias_address)}
      size="lg"
      onCheckedChange={(enabled) =>
        update_preference(
          "watched_aliases",
          set_alias_watched(
            preferences.watched_aliases,
            alias_address,
            enabled,
          ),
          true,
        )
      }
    />
  );
}

export function MobileAliasWatchRow({
  alias_address,
}: {
  alias_address: string;
}) {
  const { t } = use_i18n();
  const { preferences } = use_preferences();

  return (
    <div className="mt-2 flex items-center justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[13px] text-[var(--mobile-text-primary)]">
          {t("settings.alias_watch_label")}
        </p>
        {is_alias_watched(preferences.watched_aliases, alias_address) && (
          <p className="text-[12px] text-[var(--mobile-text-muted)]">
            {t("settings.alias_watch_desc")}
          </p>
        )}
      </div>
      <AliasWatchSwitch alias_address={alias_address} />
    </div>
  );
}
