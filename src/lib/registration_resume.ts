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
import { safe_session_get } from "@/lib/safe_storage";

export const REGISTRATION_RESUME_KEY = "registration_resume";

const PRE_CREATION_STEPS: ReadonlySet<string> = new Set([
  "welcome",
  "email",
  "password",
  "generating",
  "install_limit",
]);

export function is_pre_creation_step(step: string): boolean {
  return PRE_CREATION_STEPS.has(step);
}

export function has_unfinished_setup(): boolean {
  const raw = safe_session_get(REGISTRATION_RESUME_KEY);

  if (!raw) return false;

  try {
    const parsed = JSON.parse(raw) as { step?: unknown } | null;

    return (
      typeof parsed?.step === "string" && !is_pre_creation_step(parsed.step)
    );
  } catch {
    return false;
  }
}
