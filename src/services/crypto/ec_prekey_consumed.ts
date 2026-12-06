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
import { prekey_accepts, prekey_consumed_log } from "./prekey_consumed_log";

const ec_consumed_log = prekey_consumed_log("ec_prekey_consumed_");

export async function ec_prekey_consumer(
  key_id: number,
): Promise<string | null> {
  return ec_consumed_log.consumer(key_id);
}

export async function load_unused_ec_one_time_secret(
  key_id: number,
  ephemeral_b64: string,
): Promise<JsonWebKey | null> {
  const consumer = await ec_consumed_log.consumer(key_id);

  if (!prekey_accepts(consumer, ephemeral_b64)) {
    throw new Error("One-time prekey was already used");
  }

  const { load_ec_one_time_secret } = await import("./ec_prekey_store");

  return load_ec_one_time_secret(key_id, consumer === null);
}

export async function consume_ec_prekey(
  key_id: number,
  ephemeral_b64: string,
): Promise<void> {
  const { delete_ec_one_time_secret } = await import("./ec_prekey_store");

  await retry_ec_prekey_deletes();

  try {
    await ec_consumed_log.record(key_id, ephemeral_b64);
  } finally {
    if ((await delete_ec_one_time_secret(key_id)) === false) {
      await ec_consumed_log.defer_delete(key_id).catch(() => undefined);
    }
  }
}

export async function retry_ec_prekey_deletes(): Promise<void> {
  const { delete_ec_one_time_secret } = await import("./ec_prekey_store");

  await ec_consumed_log
    .retry_deletes(
      async (key_id) => (await delete_ec_one_time_secret(key_id)) !== false,
    )
    .catch(() => undefined);
}
