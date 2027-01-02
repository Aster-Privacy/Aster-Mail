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
  safe_session_get,
  safe_session_remove,
  safe_session_set,
} from "@/lib/safe_storage";
import {
  device_decrypt,
  device_encrypt,
} from "@/services/crypto/secure_storage";

const SETUP_DRAFT_KEY = "registration_setup_draft";

let revision = 0;

export type SetupDraft = Record<string, unknown>;

export function forget_setup_draft(): void {
  revision += 1;
  safe_session_remove(SETUP_DRAFT_KEY);
}

export async function save_setup_draft(
  owner: string,
  draft: SetupDraft,
): Promise<void> {
  revision += 1;
  const own_revision = revision;
  const sealed = await device_encrypt(JSON.stringify({ owner, draft }));

  if (own_revision === revision) safe_session_set(SETUP_DRAFT_KEY, sealed);
}

export async function read_setup_draft(
  owner: string,
): Promise<SetupDraft | null> {
  const sealed = safe_session_get(SETUP_DRAFT_KEY);

  if (!sealed) return null;
  try {
    const stored = JSON.parse(await device_decrypt(sealed)) as {
      owner?: unknown;
      draft?: unknown;
    } | null;

    if (stored?.owner === owner && stored.draft) {
      return stored.draft as SetupDraft;
    }
  } catch (caught) {
    ignore_error("components/register:read_setup_draft", caught);
  }
  forget_setup_draft();

  return null;
}

export function use_restored_setup_draft(
  owner: string,
): SetupDraft | null | undefined {
  const [draft, set_draft] = useState<SetupDraft | null | undefined>(() =>
    safe_session_get(SETUP_DRAFT_KEY) ? undefined : null,
  );
  const owner_ref = useRef(owner);

  useEffect(() => {
    let active = true;

    if (draft !== undefined) return;
    void read_setup_draft(owner_ref.current).then((restored) => {
      if (active) set_draft(restored);
    });

    return () => {
      active = false;
    };
  }, [draft]);

  return draft;
}

export function use_saved_setup_draft(owner: string, draft: SetupDraft): void {
  const serialized = JSON.stringify(draft);
  const first_ref = useRef(serialized);

  useEffect(() => {
    if (serialized === first_ref.current) return;
    first_ref.current = "";
    save_setup_draft(owner, JSON.parse(serialized) as SetupDraft).catch(
      (caught) => ignore_error("components/register:save_setup_draft", caught),
    );
  }, [owner, serialized]);
}
