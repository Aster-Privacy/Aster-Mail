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
import { useRef } from "react";

import {
  mark_cid_slots,
  new_slot_attribute,
  plan_cid_image_patch,
  type CidImagePlan,
} from "@/lib/cid_image_patch";
import { strip_unresolved_cid_references } from "@/lib/cid_resolver";

interface PatchedDocument {
  email_id: string | undefined;
  source: string;
  adopted: string;
  html: string;
  slot_attribute: string;
  plan: CidImagePlan | null;
}

function adopt_document(
  email_id: string | undefined,
  source: string,
  is_pending: boolean,
): PatchedDocument {
  const slot_attribute = new_slot_attribute();
  const marked = mark_cid_slots(source, slot_attribute);

  return {
    email_id,
    source,
    adopted: source,
    html:
      marked === source && !is_pending
        ? source
        : strip_unresolved_cid_references(marked, is_pending),
    slot_attribute,
    plan: null,
  };
}

export function use_patched_document(
  source: string,
  email_id: string | undefined,
  is_pending: boolean,
): { html: string; plan: CidImagePlan | null } {
  const ref = useRef<PatchedDocument | null>(null);
  const current = ref.current;

  if (!current || current.email_id !== email_id) {
    ref.current = adopt_document(email_id, source, is_pending);
  } else if (current.source !== source) {
    const plan = plan_cid_image_patch(
      current.adopted,
      source,
      current.slot_attribute,
    );

    ref.current = plan
      ? { ...current, source, plan }
      : adopt_document(email_id, source, is_pending);
  }

  return ref.current!;
}
