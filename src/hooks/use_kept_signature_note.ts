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
import { useCallback } from "react";

import { use_optional_signatures } from "@/contexts/signatures_context";
import { use_i18n } from "@/lib/i18n/context";
import { signature_has_address } from "@/lib/signature_addresses";

export function use_kept_signature_note() {
  const { t } = use_i18n();
  const context = use_optional_signatures();
  const signatures = context?.signatures;
  const keeps = !!context?.supports_address_lists;

  return useCallback(
    (message: string, address_ids: Iterable<string | null>) => {
      const assigned =
        keeps &&
        [...address_ids].some(
          (id) =>
            !!id &&
            (signatures ?? []).some((signature) =>
              signature_has_address(signature, id),
            ),
        );

      return assigned
        ? `${message} ${t("settings.signature_stays_in_list")}`
        : message;
    },
    [keeps, signatures, t],
  );
}
