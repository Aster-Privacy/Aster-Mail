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
export function require_encryption_after_server_load(
  local: boolean | undefined,
  server: boolean | undefined,
): boolean {
  return local === true || server === true;
}

export function encrypt_emails_after_server_load(
  local: boolean | undefined,
  server: boolean | undefined,
): boolean {
  return require_encryption_after_server_load(local, server);
}
