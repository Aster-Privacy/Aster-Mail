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
import type { GuardHeldStepProps } from "./types";

import { motion } from "framer-motion";

import { MobileActionRow, MobileStepHeader } from "./step_frame";

import { use_i18n } from "@/lib/i18n/context";
import { stagger_container } from "@/components/auth/mobile_auth_motion";
import { format_guard_time } from "@/components/guard/guard_waiting_screen";

export function GuardHeldStep({
  reduce_motion,
  held_until,
  on_navigate_sign_in,
}: GuardHeldStepProps) {
  const { t } = use_i18n();

  return (
    <div className="flex flex-1 flex-col" data-testid="recovery_guard_held">
      <motion.div
        animate="animate"
        className="flex flex-1 flex-col items-start overflow-y-auto px-6 pt-10"
        initial={reduce_motion ? false : "initial"}
        variants={reduce_motion ? undefined : stagger_container}
      >
        <MobileStepHeader
          description={t("guard.recovery_held_body", {
            time: format_guard_time(held_until ?? ""),
          })}
          reduce_motion={reduce_motion}
          title={t("guard.recovery_held_title")}
        />
      </motion.div>

      <MobileActionRow
        on_primary={on_navigate_sign_in}
        primary_label={t("auth.back_to_sign_in")}
        reduce_motion={reduce_motion}
      />
    </div>
  );
}
