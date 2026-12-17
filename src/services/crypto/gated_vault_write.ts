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
import type { EncryptedVault } from "@/services/crypto/key_manager";

import {
  account_write_epoch,
  account_write_refused,
} from "@/services/crypto/account_write_gate";
import {
  get_vault_owner_id,
  store_vault_in_memory,
} from "@/services/crypto/memory_key_store";
import { persist_local_vault } from "@/services/crypto/vault_cas_write";

export interface SealedVaultCopy {
  encrypted_vault: string;
  vault_nonce: string;
}

export type LocalVaultWriter = (
  user_id: string,
  encrypted_vault: string,
  vault_nonce: string,
) => void;

export interface GatedVaultWrite {
  refused: () => boolean;
  persist: (sealed: SealedVaultCopy, write?: LocalVaultWriter) => boolean;
  adopt: (vault: EncryptedVault, passphrase: string) => Promise<boolean>;
  commit: (
    vault: EncryptedVault,
    sealed: SealedVaultCopy,
    passphrase: string,
    write?: LocalVaultWriter,
  ) => Promise<boolean>;
}

export function begin_gated_vault_write(
  user_id: string | null | undefined,
  since: number = account_write_epoch(),
): GatedVaultWrite {
  const refused = (): boolean =>
    !user_id ||
    get_vault_owner_id() !== user_id ||
    account_write_refused(user_id, since);

  const persist = (
    sealed: SealedVaultCopy,
    write: LocalVaultWriter = persist_local_vault,
  ): boolean => {
    if (!user_id || refused()) return false;

    write(user_id, sealed.encrypted_vault, sealed.vault_nonce);

    return true;
  };

  const adopt = async (
    vault: EncryptedVault,
    passphrase: string,
  ): Promise<boolean> => {
    if (!user_id || refused()) return false;

    await store_vault_in_memory(vault, passphrase, user_id);

    return !refused();
  };

  return {
    refused,
    persist,
    adopt,
    commit: async (vault, sealed, passphrase, write) =>
      persist(sealed, write) && (await adopt(vault, passphrase)),
  };
}
