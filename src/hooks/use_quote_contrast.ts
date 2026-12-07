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
import type { RefObject } from "react";

import { useCallback, useLayoutEffect, useRef } from "react";

import { apply_quote_contrast } from "@/lib/compose_quote_contrast";
import { use_resolved_appearance } from "@/lib/resolved_accent";
import { use_preferences_optional } from "@/contexts/preferences_context";

export function use_quote_contrast(
  container_ref: RefObject<HTMLElement | null>,
  content_key: string,
): () => void {
  const appearance = use_resolved_appearance();
  const force_dark =
    use_preferences_optional()?.preferences?.force_dark_mode_emails ?? false;
  const forced_dark_ref = useRef(false);

  forced_dark_ref.current = appearance.is_dark && force_dark;

  const repair = useCallback(() => {
    const container = container_ref.current;

    if (container) apply_quote_contrast(container, forced_dark_ref.current);
  }, [container_ref]);

  useLayoutEffect(() => {
    repair();
  }, [repair, content_key, appearance, force_dark]);

  return repair;
}
