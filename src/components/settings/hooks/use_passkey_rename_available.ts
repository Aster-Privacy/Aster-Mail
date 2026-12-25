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
import { useCallback, useEffect, useRef, useState } from "react";

import {
  get_account_key_capabilities,
  peek_account_key_capabilities,
} from "@/services/api/account_key";

export function use_passkey_rename_available(keys: unknown): {
  rename_available: boolean;
  recheck_rename: () => Promise<void>;
} {
  const [rename_available, set_rename_available] = useState(
    () => peek_account_key_capabilities().sealed_passkey_names,
  );
  const mounted_ref = useRef(false);

  const recheck_rename = useCallback(async () => {
    const available = await get_account_key_capabilities().then(
      (capabilities) => capabilities.sealed_passkey_names,
      () => false,
    );

    if (mounted_ref.current) set_rename_available(available);
  }, []);

  useEffect(() => {
    mounted_ref.current = true;

    return () => {
      mounted_ref.current = false;
    };
  }, []);

  useEffect(() => {
    void recheck_rename();
  }, [keys, recheck_rename]);

  return { rename_available, recheck_rename };
}
