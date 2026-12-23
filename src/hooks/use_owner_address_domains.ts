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
import { useEffect, useState } from "react";

import {
  is_new_domain_live,
  owner_address_domains,
  type SignupDomain,
} from "@/lib/mail_domains";
import { load_primary_address_eligibility } from "@/services/api/primary_address";

export function use_owner_address_domains(): readonly SignupDomain[] {
  const [predates_new_domain, set_predates_new_domain] = useState<
    boolean | undefined
  >(undefined);

  useEffect(() => {
    if (!is_new_domain_live()) return;
    let active = true;

    void load_primary_address_eligibility().then((response) => {
      if (active) set_predates_new_domain(response.data?.predates_new_domain);
    });

    return () => {
      active = false;
    };
  }, []);

  return owner_address_domains(predates_new_domain);
}
