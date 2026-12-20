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
import { parse_alias_view } from "@/hooks/email_list_helpers/alias_view";

const FOLDER_VIEW_PREFIX = "folder-";
const TAG_VIEW_PREFIX = "tag-";

export function route_for_view(view: string): string {
  if (view === "" || view === "inbox") return "/";
  if (view.startsWith(FOLDER_VIEW_PREFIX)) {
    return `/folder/${encodeURIComponent(view.slice(FOLDER_VIEW_PREFIX.length))}`;
  }
  if (view.startsWith(TAG_VIEW_PREFIX)) {
    return `/tag/${encodeURIComponent(view.slice(TAG_VIEW_PREFIX.length))}`;
  }
  const alias = parse_alias_view(view);

  if (alias) {
    const path = `/alias/${encodeURIComponent(alias.address)}`;

    return alias.direction === "all"
      ? path
      : `${path}?direction=${alias.direction}`;
  }

  return `/${view}`;
}
