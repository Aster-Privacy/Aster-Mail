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
import type { CarriedDraftFields } from "@/services/draft_send_options";

import { useCallback, useEffect, useState } from "react";

import { draft_public_key_choice } from "@/services/draft_send_options";
import { build_public_key_attachment } from "@/services/public_key_attachment";

export interface PublicKeyOption {
  attach_public_key: boolean;
  public_key_available: boolean;
  toggle_attach_public_key: () => void;
}

export function use_public_key_option({
  sender_email,
  fields,
  preference,
  choose,
}: {
  sender_email: string | undefined;
  fields: CarriedDraftFields;
  preference: boolean | undefined;
  choose: (attach: boolean) => void;
}): PublicKeyOption {
  const [available_for, set_available_for] = useState<string | null>(null);

  useEffect(() => {
    if (!sender_email) return;
    let is_current = true;

    void build_public_key_attachment(sender_email).then((attachment) => {
      if (is_current) set_available_for(attachment ? sender_email : null);
    });

    return () => {
      is_current = false;
    };
  }, [sender_email]);

  const public_key_available = !!sender_email && available_for === sender_email;
  const wanted = (draft_public_key_choice(fields) ?? preference) === true;
  const attach_public_key = wanted && public_key_available;
  const toggle_attach_public_key = useCallback(
    () => choose(!wanted),
    [choose, wanted],
  );

  return {
    attach_public_key,
    public_key_available,
    toggle_attach_public_key,
  };
}
