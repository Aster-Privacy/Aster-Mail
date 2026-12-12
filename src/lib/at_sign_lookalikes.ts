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
const AT_SIGN_LOOKALIKE = /[\uff20\ufe6b]/;
const AT_SIGN_LOOKALIKES = /[\uff20\ufe6b]/g;

export function has_at_sign_lookalike(text: string): boolean {
  return AT_SIGN_LOOKALIKE.test(text);
}

export function replace_at_sign_lookalikes(text: string): string {
  return text.replace(AT_SIGN_LOOKALIKES, "@");
}
