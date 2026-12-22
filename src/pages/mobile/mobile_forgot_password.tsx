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
import { AnimatePresence, motion } from "framer-motion";

import { use_platform } from "@/hooks/use_platform";
import { RecoveryScreens } from "@/pages/forgot_password/recovery_screens";
import { use_recovery_flow } from "@/pages/forgot_password/use_recovery_flow";

export default function MobileForgotPasswordPage() {
  const { safe_area_insets } = use_platform();
  const flow = use_recovery_flow();

  return (
    <motion.div
      animate={{ opacity: 1 }}
      className="h-[100dvh] overflow-y-auto bg-surf-primary"
      initial={flow.reduce_motion ? false : { opacity: 0 }}
      style={{
        paddingTop: safe_area_insets.top,
        paddingBottom: safe_area_insets.bottom,
      }}
      transition={{ duration: flow.reduce_motion ? 0 : 0.3 }}
    >
      <div className="flex min-h-full items-center justify-center px-2 py-8">
        <AnimatePresence mode="wait">
          <RecoveryScreens key={flow.step} flow={flow} />
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
