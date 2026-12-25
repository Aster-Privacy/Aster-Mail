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
import { useCallback, useMemo, useRef, useState } from "react";

import {
  carried_draft_fields,
  without_unresolved_options,
  type CarriedDraftFields,
} from "@/services/draft_send_options";

const NO_FIELDS: CarriedDraftFields = {};

export interface CarriedDraftFieldsState {
  fields: CarriedDraftFields;
  current: () => CarriedDraftFields;
  restore: (source: CarriedDraftFields | null | undefined) => void;
  clear_unresolved: (cleared?: string) => void;
}

export function use_carried_draft_fields(
  source?: CarriedDraftFields | null,
): CarriedDraftFieldsState {
  const [fields, set_fields] = useState(() => carried_draft_fields(source));
  const fields_ref = useRef(fields);

  const current = useCallback(() => fields_ref.current, []);
  const restore = useCallback(
    (next_source: CarriedDraftFields | null | undefined) => {
      const next = carried_draft_fields(next_source);

      fields_ref.current = Object.keys(next).length > 0 ? next : NO_FIELDS;
      set_fields(fields_ref.current);
    },
    [],
  );
  const clear_unresolved = useCallback((cleared?: string) => {
    fields_ref.current = without_unresolved_options(
      fields_ref.current,
      cleared,
    );
    set_fields(fields_ref.current);
  }, []);

  return useMemo(
    () => ({ fields, current, restore, clear_unresolved }),
    [fields, current, restore, clear_unresolved],
  );
}
