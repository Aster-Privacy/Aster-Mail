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
import { useEffect, useRef, useState } from "react";

import {
  contact_photo_needs_request,
  get_contact_photo_src,
  request_contact_photo,
  subscribe_contact_photos,
} from "@/services/contact_photo_cache";

function read_contact_photo(target: string): string | null {
  return target ? (get_contact_photo_src(target) ?? null) : null;
}

export function use_contact_photo(
  email: string | null | undefined,
): string | null {
  const target = email?.trim() || "";
  const [state, set_state] = useState(() => ({
    target,
    photo: read_contact_photo(target),
  }));
  const latest = useRef(state);

  latest.current = state;

  useEffect(() => {
    const sync = () => {
      const photo = read_contact_photo(target);
      const current = latest.current;

      if (current.target === target && current.photo === photo) return;
      latest.current = { target, photo };
      set_state(latest.current);
    };

    sync();
    if (!target) return;
    request_contact_photo(target);

    return subscribe_contact_photos(() => {
      sync();
      if (contact_photo_needs_request(target)) request_contact_photo(target);
    });
  }, [target]);

  return state.target === target ? state.photo : read_contact_photo(target);
}
