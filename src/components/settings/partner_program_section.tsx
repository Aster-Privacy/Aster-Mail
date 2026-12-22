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
import { useCallback, useState } from "react";
import { BanknotesIcon } from "@/components/icons/theme_icons";
import { IslandSection, PillButton } from "@aster/ui";

import { PartnerApplicationModal } from "@/components/settings/partner_application_modal";
import { use_i18n } from "@/lib/i18n/context";
import { format_date } from "@/services/api/billing";

const PARTNER_CONTACT_ADDRESS = "hello@astermail.org";

interface PartnerProgramSectionProps {
  submitted_at: string | null;
  account_email: string;
  on_submitted: (submitted_at: string) => void;
}

export function PartnerProgramSection({
  submitted_at,
  account_email,
  on_submitted,
}: PartnerProgramSectionProps) {
  const { t } = use_i18n();
  const [is_open, set_is_open] = useState(false);

  const handle_submitted = useCallback(
    (sent_at: string) => {
      set_is_open(false);
      on_submitted(sent_at);
    },
    [on_submitted],
  );

  const handle_contact = useCallback(() => {
    window.dispatchEvent(
      new CustomEvent("aster:open-compose-prefilled", {
        detail: {
          to: [PARTNER_CONTACT_ADDRESS],
          subject: t("settings.partner_contact_subject"),
          body: "",
        },
      }),
    );
  }, [t]);

  return (
    <IslandSection
      icon={<BanknotesIcon />}
      padding="md"
      title={t("settings.affiliate_program")}
    >
      <p className="text-[15px] font-semibold leading-5 text-txt-primary">
        {submitted_at
          ? t("settings.partner_pending_title")
          : t("settings.partner_headline")}
      </p>
      <p className="mt-1.5 text-[14px] leading-5 text-txt-secondary">
        {submitted_at
          ? t("settings.partner_pending_description", {
              date: format_date(submitted_at),
            })
          : t("settings.partner_description")}
      </p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        {!submitted_at && (
          <PillButton
            className="w-full sm:w-auto"
            size="md"
            type="button"
            variant="filled"
            onClick={() => set_is_open(true)}
          >
            {t("settings.partner_apply")}
          </PillButton>
        )}
        <PillButton
          className="w-full sm:w-auto"
          size="md"
          type="button"
          variant="neutral"
          onClick={handle_contact}
        >
          {submitted_at
            ? t("settings.partner_contact")
            : t("settings.partner_contact_higher")}
        </PillButton>
      </div>

      <PartnerApplicationModal
        account_email={account_email}
        is_open={is_open}
        on_close={() => set_is_open(false)}
        on_submitted={handle_submitted}
      />
    </IslandSection>
  );
}
