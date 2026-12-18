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
import { use_i18n } from "@/lib/i18n/context";
import { ConfirmationModal } from "@/components/modals/confirmation_modal";

interface DomainDeleteModalProps {
  is_open: boolean;
  domain_name: string;
  on_cancel: () => void;
  on_confirm: () => void;
}

export function DomainDeleteModal({
  is_open,
  domain_name,
  on_cancel,
  on_confirm,
}: DomainDeleteModalProps) {
  const { t } = use_i18n();

  return (
    <ConfirmationModal
      confirm_text={t("common.delete_domain")}
      extra_content={
        <p className="mt-3 text-[14px] leading-normal text-txt-secondary">
          {t("settings.delete_domain_cooldown")}
        </p>
      }
      is_open={is_open}
      message={t("settings.delete_domain_warning")}
      title={t("settings.delete_domain_title", { domain: domain_name })}
      variant="danger"
      on_cancel={on_cancel}
      on_confirm={on_confirm}
    />
  );
}
