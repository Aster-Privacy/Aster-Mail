//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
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
import type { DecryptedTag } from "@/hooks/use_tags";

import { useCallback, useEffect, useRef, useState } from "react";

import { CreateTagModal } from "@/components/tags/create_tag_modal";

type TagCreatedCallback = (tag: DecryptedTag) => void;

let listeners: Array<(on_created?: TagCreatedCallback) => void> = [];

export function open_create_tag_modal(on_created?: TagCreatedCallback): void {
  listeners[listeners.length - 1]?.(on_created);
}

export function CreateTagModalHost() {
  const [is_open, set_is_open] = useState(false);
  const on_created_ref = useRef<TagCreatedCallback | undefined>(undefined);
  const close = useCallback(() => set_is_open(false), []);
  const handle_created = useCallback(
    (tag: DecryptedTag) => on_created_ref.current?.(tag),
    [],
  );

  useEffect(() => {
    const listener = (on_created?: TagCreatedCallback) => {
      on_created_ref.current = on_created;
      set_is_open(true);
    };

    listeners.push(listener);

    return () => {
      listeners = listeners.filter((entry) => entry !== listener);
    };
  }, []);

  return (
    <CreateTagModal
      is_open={is_open}
      on_close={close}
      on_created={handle_created}
    />
  );
}
