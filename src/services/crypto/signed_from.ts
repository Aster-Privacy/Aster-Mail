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
const ADDRESS = /^[^\s<>,;:"]+@[^\s<>,;:"]+$/;

function from_address(value: string): string | null {
  const trimmed = value.trim();
  const bracketed = /<([^<>]*)>\s*$/.exec(trimmed);
  const address = (bracketed ? bracketed[1] : trimmed).trim();

  return ADDRESS.test(address) ? address.toLowerCase() : null;
}

export function signed_from_differs(
  entity: string,
  sender_email: string,
): boolean {
  const end = entity.search(/\r?\n\r?\n/);
  const headers = (end < 0 ? entity : entity.slice(0, end)).replace(
    /\r?\n[ \t]+/g,
    " ",
  );

  if (!/^content-type\s*:/im.test(headers)) return false;

  const expected = sender_email.trim().toLowerCase();

  return Array.from(headers.matchAll(/^from[ \t]*:(.*)$/gim)).some((match) => {
    const address = from_address(match[1]);

    return address !== null && address !== expected;
  });
}
