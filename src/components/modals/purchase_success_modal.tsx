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
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@aster/ui";

import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import app_mark_url from "@/components/register/plan_pricing/icons/nav_mail_mark.png";
import {
  PlanHighlights,
  plan_rows_for,
} from "@/components/register/plan_pricing/plan_highlights";
import { use_escape_layer } from "@/lib/overlay_layer_stack";

interface PurchaseSuccessModalProps {
  is_open: boolean;
  plan: string;
  on_close: () => void;
  on_view_billing: () => void;
}

const PLAN_DISPLAY_NAMES: Record<string, string> = {
  star: "Star",
  nova: "Nova",
  supernova: "Supernova",
  duo: "Duo",
  family: "Family",
};

export function PurchaseSuccessModal({
  is_open,
  plan,
  on_close,
  on_view_billing,
}: PurchaseSuccessModalProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();

  const plan_name =
    PLAN_DISPLAY_NAMES[plan] ||
    (plan ? plan.charAt(0).toUpperCase() + plan.slice(1) : plan);
  const rows = plan_rows_for(plan);

  use_escape_layer(is_open, on_close, "purchase_success_modal");

  return (
    <AnimatePresence>
      {is_open && (
        <motion.div
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[60] flex items-center justify-center"
          exit={{ opacity: 0 }}
          initial={reduce_motion ? false : { opacity: 0 }}
          transition={{ duration: reduce_motion ? 0 : 0.15 }}
          onClick={on_close}
        >
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "var(--modal-overlay)" }}
          />
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full mx-4 max-h-[calc(100dvh-32px)] max-w-[400px] overflow-y-auto rounded-[20px] bg-[var(--modal-bg)] shadow-[var(--aster-dialog-shadow)]"
            exit={{ opacity: 0, scale: 0.96 }}
            initial={reduce_motion ? false : { opacity: 0, scale: 0.96 }}
            transition={{ duration: reduce_motion ? 0 : 0.15 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col items-center px-6 pb-6 pt-8 text-center">
              <img
                alt="Aster Mail"
                className="h-12 w-auto select-none"
                draggable={false}
                src={app_mark_url}
              />

              <h2 className="mt-5 text-[22px] font-semibold leading-7 text-txt-primary">
                {plan_name
                  ? t("settings.plan_current_title", { plan: plan_name })
                  : t("common.purchase_congrats_title")}
              </h2>

              <p className="mt-2 text-[14px] leading-relaxed text-txt-secondary">
                {t("common.purchase_thank_you")}
              </p>

              {rows.length > 0 && (
                <div className="mt-6 w-full rounded-[var(--aster-radius-control)] bg-[var(--aster-field-bg)] p-4">
                  <PlanHighlights rows={rows} />
                </div>
              )}

              <Button
                className="mt-6 w-full"
                size="lg"
                variant="depth"
                onClick={on_close}
              >
                {t("common.go_to_inbox")}
              </Button>
              <Button
                className="mt-2 w-full"
                variant="ghost"
                onClick={() => {
                  on_close();
                  on_view_billing();
                }}
              >
                {t("common.view_billing_settings")}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
