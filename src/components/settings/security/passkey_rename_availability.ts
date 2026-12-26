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
  get_account_key_capabilities,
  peek_account_key_capabilities,
} from "@/services/api/account_key";

export function known_passkey_rename_available(): boolean {
  return peek_account_key_capabilities().sealed_passkey_names;
}

export function fetch_passkey_rename_available(): Promise<boolean> {
  return get_account_key_capabilities().then(
    (capabilities) => capabilities.sealed_passkey_names,
    () => false,
  );
}
