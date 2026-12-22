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
import type { ListEmptyIcon } from "@/components/common/list_empty_state";

import { tag_icon_map } from "@aster/ui";

import { alias_address_of } from "@/hooks/email_list_helpers/alias_view";

const DEFAULT_VIEW_COLOR = "#3b82f6";

interface NamedViewItem {
  name: string;
  color?: string;
  icon?: string;
}

export interface NamedViewEmpty {
  view_name?: string;
  icon_color?: string;
  view_icon?: ListEmptyIcon;
}

function custom_icon(icon?: string): ListEmptyIcon | undefined {
  if (!icon || !Object.prototype.hasOwnProperty.call(tag_icon_map, icon))
    return undefined;

  return tag_icon_map[icon as keyof typeof tag_icon_map] as ListEmptyIcon;
}

export function named_view_empty(
  view: string,
  folders: ReadonlyArray<NamedViewItem & { folder_token: string }>,
  tags: ReadonlyArray<NamedViewItem & { tag_token: string }>,
): NamedViewEmpty {
  const alias_address = alias_address_of(view);

  if (alias_address) return { view_name: alias_address };

  const item = view.startsWith("folder-")
    ? folders.find((folder) => folder.folder_token === view.slice(7))
    : view.startsWith("tag-")
      ? tags.find((tag) => tag.tag_token === view.slice(4))
      : undefined;

  if (!item) return {};

  return {
    view_name: item.name,
    icon_color: item.color || DEFAULT_VIEW_COLOR,
    view_icon: custom_icon(item.icon),
  };
}
