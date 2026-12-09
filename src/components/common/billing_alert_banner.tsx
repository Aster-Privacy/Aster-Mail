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
import { useNavigate } from "react-router-dom";

import { use_should_reduce_motion } from "@/provider";
import { use_payment_past_due } from "@/hooks/use_payment_past_due";
import { request_payment_method_update } from "@/lib/payment_action";
import { PaymentPastDueBanner } from "@/components/common/payment_past_due_banner";

export { hosted_pay_url } from "@/hooks/use_payment_past_due";

export function BillingAlertBanner() {
  const reduce_motion = use_should_reduce_motion();
  const navigate = useNavigate();
  const state = use_payment_past_due();

  const handle_update_payment = () => {
    request_payment_method_update();
    navigate("/settings/billing");
  };

  return (
    <PaymentPastDueBanner
      animated
      on_update_payment={handle_update_payment}
      reduce_motion={reduce_motion}
      state={state}
    />
  );
}
