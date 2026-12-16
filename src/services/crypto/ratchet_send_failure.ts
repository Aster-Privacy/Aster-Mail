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
import { RatchetLookupUnavailableError } from "./ratchet_lookup_outcome";
import { StaleRatchetStateError } from "./ratchet_state_revision";
import {
  KeyPinUnavailableError,
  LaneKeyRecordRefusedError,
  RecipientKeyUntrustedError,
  RecoveryLaneUnavailableError,
} from "./ratchet_types";

import { is_crypto_module_load_error } from "@/services/crypto/openpgp_loader";

export class RatchetSendIncompleteError extends Error {
  constructor() {
    super("ratchet state advanced but the message was not sealed");
    this.name = "RatchetSendIncompleteError";
  }
}

export function throw_if_send_must_fail_closed(
  err: unknown,
  state_committed: boolean,
): void {
  if (
    err instanceof RecoveryLaneUnavailableError ||
    err instanceof LaneKeyRecordRefusedError ||
    err instanceof RecipientKeyUntrustedError ||
    err instanceof KeyPinUnavailableError ||
    err instanceof RatchetLookupUnavailableError ||
    err instanceof StaleRatchetStateError ||
    is_crypto_module_load_error(err)
  ) {
    throw err;
  }

  if (state_committed) throw new RatchetSendIncompleteError();
}
