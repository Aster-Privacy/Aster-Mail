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
import {
  format_price,
  type PlanChangePreviewResponse,
} from "@/services/api/billing";
import { use_i18n } from "@/lib/i18n/context";
import { Spinner } from "@/components/ui/spinner";

interface yearly_switch_summary_props {
  preview: PlanChangePreviewResponse | null;
  loading: boolean;
  failed: boolean;
}

export function YearlySwitchSummary({
  preview,
  loading,
  failed,
}: yearly_switch_summary_props) {
  const { t } = use_i18n();

  if (loading) {
    return (
      <div className="flex justify-center py-4">
        <Spinner className="text-txt-muted" size="sm" />
      </div>
    );
  }

  if (failed || !preview) {
    return (
      <p className="text-sm text-txt-secondary mt-3">
        {t("settings.yearly_switch_preview_failed")}
      </p>
    );
  }

  const currency = preview.currency || "usd";

  return (
    <div className="flex flex-col gap-2 mt-3">
      {preview.credit_cents > 0 && (
        <div className="flex items-center justify-between text-sm py-2 px-3 rounded-lg bg-surface-secondary">
          <span className="text-txt-secondary">
            {t("settings.yearly_switch_credit")}
          </span>
          <span className="font-medium text-txt-primary">
            -{format_price(preview.credit_cents, currency)}
          </span>
        </div>
      )}
      <div className="flex items-center justify-between text-sm py-2 px-3 rounded-lg bg-surface-secondary">
        <span className="font-semibold text-txt-primary">
          {t("settings.plan_change_due_today")}
        </span>
        <span className="font-semibold text-txt-primary">
          {format_price(preview.amount_due_cents, currency)}
        </span>
      </div>
      {preview.current_discount_ends && (
        <p className="text-sm text-txt-secondary" role="note">
          {t("settings.yearly_switch_discount_ends")}
        </p>
      )}
    </div>
  );
}
