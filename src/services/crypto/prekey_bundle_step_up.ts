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
import type { ReauthProof } from "@/services/api/step_up";

import {
  is_step_up_refusal,
  with_key_publish_proof,
} from "./key_publish_step_up";

import { ignore_error } from "@/lib/ignore_error";

export interface BundleUploadOutcome {
  ok: boolean;
  code?: string;
}

export type BundleRepublish = (
  proof: ReauthProof,
) => Promise<BundleUploadOutcome>;

const DEFER_KEY = "prekey_bundle";
const asked = new Set<string>();

export function request_bundle_step_up(
  identity_key: string,
  republish: BundleRepublish,
): void {
  if (asked.has(identity_key)) return;
  asked.add(identity_key);

  let published = true;

  void with_key_publish_proof<void>(
    "identity_repair",
    async (proof) => {
      if (!proof) return { status: "step_up_refused" };

      const result = await republish(proof);

      if (is_step_up_refusal(result)) return { status: "step_up_refused" };
      published = result.ok;

      return { status: "finished", value: undefined };
    },
    {
      key: DEFER_KEY,
      job: async () => {
        asked.delete(identity_key);
        request_bundle_step_up(identity_key, republish);
      },
    },
  )
    .then(() => {
      if (!published) asked.delete(identity_key);
    })
    .catch((caught) => {
      asked.delete(identity_key);
      ignore_error("services/crypto/prekey_bundle_step_up", caught);
    });
}
