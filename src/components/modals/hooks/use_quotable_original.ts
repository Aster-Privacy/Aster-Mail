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

import { ignore_error } from "@/lib/ignore_error";
import {
  quote_basis_for,
  use_quote_basis,
  use_quote_text_ready,
} from "@/services/quote_basis_store";
import { is_unreadable_body } from "@/utils/undecryptable_body";

interface opened_original {
  source_id: string;
  was_proven: boolean;
}

interface loaded_original {
  source_id: string;
  html: string;
}

export function use_quotable_original(
  body: string,
  source_id: string | undefined,
  is_open: boolean,
): { body: string; is_unavailable: boolean } {
  const basis_kind = use_quote_basis(source_id).kind;
  const is_ready = use_quote_text_ready(source_id);
  const open_source = is_open ? source_id : undefined;
  const [opened, set_opened] = useState<opened_original | null>(null);
  const [loaded, set_loaded] = useState<loaded_original | null>(null);
  const live_source_ref = useRef<string | undefined>(undefined);

  if (opened?.source_id !== open_source) {
    set_opened(
      open_source
        ? {
            source_id: open_source,
            was_proven: quote_basis_for(open_source).kind !== "unproven",
          }
        : null,
    );
    set_loaded(null);
  }

  const is_placeholder = is_unreadable_body(body);
  const is_missing =
    is_open &&
    (is_placeholder ||
      (!body && opened?.source_id === open_source && !opened?.was_proven));
  const loaded_html =
    is_missing && loaded && loaded.source_id === open_source
      ? loaded.html
      : null;
  const needs_load = is_missing && loaded_html === null;

  useEffect(() => {
    live_source_ref.current = open_source;

    return () => {
      live_source_ref.current = undefined;
    };
  }, [open_source]);

  useEffect(() => {
    if (!needs_load || !open_source) return;

    void import("@/services/stored_reply_quote")
      .then(({ load_stored_original }) => load_stored_original(open_source))
      .then((html) => {
        if (html === null || live_source_ref.current !== open_source) return;

        set_loaded({ source_id: open_source, html });
      })
      .catch((caught) =>
        ignore_error("components/modals/hooks/use_quotable_original", caught),
      );
  }, [needs_load, open_source, is_ready, basis_kind]);

  if (!is_missing) {
    return { body: is_placeholder ? "" : body, is_unavailable: false };
  }

  return {
    body: loaded_html ?? "",
    is_unavailable: loaded_html === null && (is_placeholder || !!source_id),
  };
}
