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
import { TrashIcon } from "@heroicons/react/24/outline";

import { SettingsRow } from "./shared";

import { use_preferences } from "@/contexts/preferences_context";
import { use_untrust_image_domain } from "@/hooks/use_image_domain_trust";
import { use_i18n } from "@/lib/i18n/context";
import { domain_for_display } from "@/lib/sender_trust";

export function TrustedImageDomainRows() {
  const { t } = use_i18n();
  const { preferences } = use_preferences();
  const untrust_image_domain = use_untrust_image_domain();
  const domains = preferences.trusted_image_domains;

  return (
    <>
      <SettingsRow
        description={t(
          domains.length > 0
            ? "settings.trusted_image_domains_description"
            : "settings.trusted_image_domains_empty",
        )}
        label={t("settings.trusted_image_domains_label")}
      />
      {domains.map((domain) => {
        const name = domain_for_display(domain);

        return (
          <SettingsRow
            key={domain}
            label={name}
            trailing={
              <button
                aria-label={t("settings.trusted_image_domains_remove", {
                  domain: name,
                })}
                className="rounded-xl p-2 text-[var(--mobile-danger)] active:bg-[var(--mobile-bg-card-hover)]"
                type="button"
                onClick={() => untrust_image_domain(domain)}
              >
                <TrashIcon className="h-5 w-5" />
              </button>
            }
          />
        );
      })}
    </>
  );
}
