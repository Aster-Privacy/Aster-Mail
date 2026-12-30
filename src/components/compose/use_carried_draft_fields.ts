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
  ATTACHMENTS_MISSING,
  carried_draft_fields,
  has_missing_attachments,
  unresolved_draft_options,
  with_public_key_choice,
  with_unresolved_entry,
  without_unresolved_options,
  type CarriedDraftFields,
  type MissingFiles,
} from "@/services/draft_send_options";

const NO_FIELDS: CarriedDraftFields = {};

export interface CarriedDraftFieldsState {
  fields: CarriedDraftFields;
  current: () => CarriedDraftFields;
  restore: (source: CarriedDraftFields | null | undefined) => void;
  clear_unresolved: (cleared?: string) => void;
  choose_public_key: (attach: boolean) => void;
  add_missing_files: (files?: MissingFiles) => void;
  missing_files: () => MissingFiles | undefined;
}

function join_missing_files(
  before: MissingFiles | undefined,
  added: MissingFiles | undefined,
): MissingFiles | undefined {
  if (!before || !added) return undefined;

  return {
    names: [...before.names, ...added.names],
    count: before.count + added.count,
  };
}

export function use_carried_draft_fields(
  source?: CarriedDraftFields | null,
): CarriedDraftFieldsState {
  const [fields, set_fields] = useState(() => carried_draft_fields(source));
  const fields_ref = useRef(fields);
  const missing_files_ref = useRef<MissingFiles | undefined>(undefined);

  const current = useCallback(() => fields_ref.current, []);
  const restore = useCallback(
    (next_source: CarriedDraftFields | null | undefined) => {
      const next = carried_draft_fields(next_source);

      missing_files_ref.current = undefined;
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
    if (!has_missing_attachments(unresolved_draft_options(fields_ref.current)))
      missing_files_ref.current = undefined;
    set_fields(fields_ref.current);
  }, []);
  const choose_public_key = useCallback((attach: boolean) => {
    fields_ref.current = with_public_key_choice(fields_ref.current, attach);
    set_fields(fields_ref.current);
  }, []);
  const add_missing_files = useCallback((files?: MissingFiles) => {
    const next = with_unresolved_entry(fields_ref.current, ATTACHMENTS_MISSING);

    if (next === fields_ref.current) {
      missing_files_ref.current = join_missing_files(
        missing_files_ref.current,
        files,
      );

      return;
    }

    missing_files_ref.current = files;
    fields_ref.current = next;
    set_fields(next);
  }, []);
  const missing_files = useCallback(() => missing_files_ref.current, []);

  return useMemo(
    () => ({
      fields,
      current,
      restore,
      clear_unresolved,
      choose_public_key,
      add_missing_files,
      missing_files,
    }),
    [
      fields,
      current,
      restore,
      clear_unresolved,
      choose_public_key,
      add_missing_files,
      missing_files,
    ],
  );
}
