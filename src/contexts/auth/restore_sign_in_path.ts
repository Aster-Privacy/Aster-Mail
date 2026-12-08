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
const FAMILY_JOIN_PATH = /^\/join\/family$/;
const FAMILY_JOIN_SEARCH = /^\?token=[A-Za-z0-9_-]{16,128}$/;
const LINK_DEVICE_PATH = /^\/link-device\/?$/;
const LINK_DEVICE_FRAGMENT = /^#v=[0-9A-F]{20}$/;

interface RestoreSignInOptions {
  fragment?: string;
  reason?: string;
}

function resumable_target(
  pathname: string,
  search: string,
  fragment: string,
): string | null {
  if (FAMILY_JOIN_PATH.test(pathname)) {
    return FAMILY_JOIN_SEARCH.test(search) ? `${pathname}${search}` : null;
  }

  if (LINK_DEVICE_PATH.test(pathname)) {
    if (search !== "") return null;

    return LINK_DEVICE_FRAGMENT.test(fragment)
      ? `/link-device${fragment}`
      : "/link-device";
  }

  return null;
}

export function build_restore_sign_in_path(
  local: string,
  pathname: string,
  search: string,
  { fragment = "", reason }: RestoreSignInOptions = {},
): string {
  const params: string[] = [];

  if (local) params.push(`u=${encodeURIComponent(local)}`);
  if (reason) params.push(`reason=${encodeURIComponent(reason)}`);

  const target = resumable_target(pathname, search, fragment);

  if (target) params.push(`next=${encodeURIComponent(target)}`);

  return params.length > 0 ? `/sign-in?${params.join("&")}` : "/sign-in";
}
