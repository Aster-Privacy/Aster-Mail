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
import { useCallback, useEffect, useState } from "react";

import { CreateTagModal } from "@/components/tags/create_tag_modal";

let listeners: Array<() => void> = [];

export function open_create_tag_modal(): void {
  listeners[listeners.length - 1]?.();
}

export function CreateTagModalHost() {
  const [is_open, set_is_open] = useState(false);
  const close = useCallback(() => set_is_open(false), []);

  useEffect(() => {
    const listener = () => set_is_open(true);

    listeners.push(listener);

    return () => {
      listeners = listeners.filter((entry) => entry !== listener);
    };
  }, []);

  return <CreateTagModal is_open={is_open} on_close={close} />;
}
