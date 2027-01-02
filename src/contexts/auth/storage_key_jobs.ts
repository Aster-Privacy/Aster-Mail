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
  emit_aliases_changed,
  emit_contacts_changed,
} from "@/hooks/mail_events";
import { ignore_error } from "@/lib/ignore_error";
import {
  auto_rekey_if_needed,
  reset_rekey_flag,
} from "@/services/crypto/auto_rekey";
import { has_vault_in_memory_for } from "@/services/crypto/memory_key_store";
import {
  hold_vault_step,
  prepare_storage_key_gate,
  run_storage_key_maintenance,
} from "@/services/crypto/storage_rotation/background";

export function start_storage_key_jobs(passphrase: string): void {
  run_storage_key_maintenance(passphrase)
    .then(async (maintenance) => {
      if (maintenance === "reseal_started") return;

      const did_rekey = await auto_rekey_if_needed();

      if (did_rekey) {
        emit_aliases_changed();
        emit_contacts_changed();
      }
    })
    .catch((caught) =>
      ignore_error("contexts/auth/storage_key_jobs:maintenance", caught),
    );
}

export interface SignInKeyStep {
  start: () => void;
  abandon: () => void;
  release: () => void;
}

export function prepare_sign_in_key_step(
  user_id: string,
  passphrase: string,
): SignInKeyStep {
  const { release, abandon } = hold_vault_step();

  reset_rekey_flag();
  prepare_storage_key_gate();

  return {
    start: () => {
      release();
      if (has_vault_in_memory_for(user_id)) start_storage_key_jobs(passphrase);
    },
    abandon: () => {
      if (has_vault_in_memory_for(user_id)) abandon();
      else release();
    },
    release,
  };
}
