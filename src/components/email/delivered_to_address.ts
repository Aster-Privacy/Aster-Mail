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
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedThreadMessage } from "@/types/thread";

import { useMemo } from "react";

import { resolve_delivery_reply_address } from "@/components/email/delivery_reply_address";
import {
  normalize_alias_candidates,
  use_alias_delivery,
} from "@/hooks/use_alias_delivery";
import { resolve_received_on_address } from "@/utils/delivered_to";

export function use_delivered_to_address(message: DecryptedThreadMessage) {
  const received_on_address = useMemo(
    () =>
      message.item_type === "received"
        ? resolve_received_on_address(message)
        : undefined,
    [message],
  );
  const alias_candidates_key = useMemo(
    () =>
      message.item_type === "received"
        ? normalize_alias_candidates([
            received_on_address,
            ...(message.to_recipients?.map((r) => r.email) ?? []),
            ...(message.cc_recipients?.map((r) => r.email) ?? []),
          ])
        : "",
    [
      message.item_type,
      message.to_recipients,
      message.cc_recipients,
      received_on_address,
    ],
  );
  const alias_delivery = use_alias_delivery(
    message.item_type === "received" ? message.routing_token : undefined,
    alias_candidates_key,
  );
  const delivered_to_address =
    (message.item_type === "received"
      ? resolve_delivery_reply_address(message.routing_token)
      : undefined) ??
    received_on_address ??
    alias_delivery?.address;

  return { received_on_address, alias_delivery, delivered_to_address };
}
