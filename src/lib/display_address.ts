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
const HIDDEN_CHARACTERS = /[\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}]/gu;
const PLAIN_ADDRESS = /^[\x21-\x7e]*$/;

export interface DisplayAddress {
  text: string;
  suspicious: boolean;
}

export function display_address(value: string): DisplayAddress {
  const text = value.replace(HIDDEN_CHARACTERS, "");

  return {
    text,
    suspicious: text !== value || !PLAIN_ADDRESS.test(text),
  };
}
