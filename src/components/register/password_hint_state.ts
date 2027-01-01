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
import { PASSWORD_MIN_LENGTH } from "@/services/sanitize";

export type PasswordHintState =
  | "intro"
  | "characters"
  | "length"
  | "case"
  | "number"
  | "confirm"
  | "mismatch"
  | "good";

export function get_password_hint(
  password: string,
  confirm_password: string,
): PasswordHintState {
  if (!password) return "intro";
  if (!/^[\x20-\x7E]*$/.test(password)) return "characters";
  if (password.length < PASSWORD_MIN_LENGTH) return "length";
  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) return "case";
  if (!/[0-9]/.test(password)) return "number";
  if (confirm_password === password) return "good";
  if (password.startsWith(confirm_password)) return "confirm";

  return "mismatch";
}
