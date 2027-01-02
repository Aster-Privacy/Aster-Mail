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
import type { ReauthProof } from "@/services/api/step_up";

import { republish_pgp_key } from "@/services/api/key_rotation";
import {
  is_step_up_refusal,
  with_key_publish_proof,
  type KeyPublishAttempt,
} from "@/services/crypto/key_publish_step_up";
import { get_vault_from_memory } from "@/services/crypto/memory_key_store";
import { publish_owner_is_current } from "@/services/crypto/publish_owner";
import { with_vault_write_lock } from "@/services/crypto/vault_write_lock";

const ASK_AGAIN_AFTER_MS = 24 * 60 * 60 * 1000;
const DECLINED_AT_PREFIX = "aster_key_publish_declined_at:";

const asked_owner_ids = new Set<string>();

function remember_decline(owner_user_id: string): void {
  try {
    localStorage.setItem(
      `${DECLINED_AT_PREFIX}${owner_user_id}`,
      String(Date.now()),
    );
  } catch {
    return;
  }
}

function declined_recently(owner_user_id: string): boolean {
  try {
    const declined_at = Number(
      localStorage.getItem(`${DECLINED_AT_PREFIX}${owner_user_id}`),
    );
    const elapsed = Date.now() - declined_at;

    return declined_at > 0 && elapsed >= 0 && elapsed < ASK_AGAIN_AFTER_MS;
  } catch {
    return false;
  }
}

export function allow_key_publish_request(owner_user_id: string): void {
  asked_owner_ids.delete(owner_user_id);
  try {
    localStorage.removeItem(`${DECLINED_AT_PREFIX}${owner_user_id}`);
  } catch {
    return;
  }
}

export interface KeyToPublish {
  pgp_key_data: Record<string, unknown>;
  identity_key: string;
  owner_user_id: string;
}

async function is_identity_key_current(identity_key: string): Promise<boolean> {
  const { sync_vault_with_server } =
    await import("@/services/crypto/ensure_ratchet_keys");
  const freshness = await sync_vault_with_server();

  if (freshness.status === "unverified") return false;

  const vault =
    freshness.status === "adopted" ? freshness.vault : get_vault_from_memory();

  return vault?.identity_key === identity_key;
}

async function send_key(
  key: KeyToPublish,
  proof?: ReauthProof,
): Promise<KeyPublishAttempt<boolean>> {
  return with_vault_write_lock(() => send_key_under_lock(key, proof));
}

async function send_key_under_lock(
  { pgp_key_data, identity_key, owner_user_id }: KeyToPublish,
  proof?: ReauthProof,
): Promise<KeyPublishAttempt<boolean>> {
  if (
    !(await publish_owner_is_current(owner_user_id)) ||
    !(await is_identity_key_current(identity_key)) ||
    !(await publish_owner_is_current(owner_user_id))
  ) {
    return { status: "finished", value: false };
  }

  const result = await republish_pgp_key(pgp_key_data, proof);

  if (
    is_step_up_refusal({ code: result.code }) &&
    (await publish_owner_is_current(owner_user_id))
  ) {
    return { status: "step_up_refused" };
  }

  return {
    status: "finished",
    value: !result.error && result.data?.success === true,
  };
}

export async function publish_key_with_request(
  key: KeyToPublish,
): Promise<boolean> {
  const { owner_user_id } = key;

  if (asked_owner_ids.has(owner_user_id) || declined_recently(owner_user_id)) {
    const attempt = await send_key(key);

    return attempt.status === "finished" && attempt.value;
  }

  const outcome = await with_key_publish_proof<boolean>(
    "identity_repair",
    async (proof) => {
      const attempt = await send_key(key, proof);

      if (attempt.status === "step_up_refused") {
        asked_owner_ids.add(owner_user_id);
      }

      return attempt;
    },
    {
      key: `key_publish:${owner_user_id}`,
      job: async () => {
        allow_key_publish_request(owner_user_id);

        const { ensure_pgp_key_published } =
          await import("@/services/crypto/ensure_pgp_key_published");

        await ensure_pgp_key_published();
      },
    },
  );

  if (outcome.status === "replaced") asked_owner_ids.delete(owner_user_id);
  if (
    outcome.status === "declined" &&
    (await publish_owner_is_current(owner_user_id))
  ) {
    remember_decline(owner_user_id);
  }

  return outcome.status === "finished" && outcome.value;
}
