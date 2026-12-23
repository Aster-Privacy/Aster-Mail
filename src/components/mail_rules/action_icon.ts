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
import type { ElementType } from "react";
import type { Action } from "@/services/api/mail_rules";

import {
  ArrowRightOnRectangleIcon,
  ArrowUturnRightIcon,
  BellIcon,
  BellSlashIcon,
  BoltIcon,
  ChatBubbleLeftRightIcon,
  ClockIcon,
  FolderIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
} from "@heroicons/react/24/solid";

import {
  MarkReadIcon,
  MarkUnreadIcon,
} from "@/components/email/read_state_icons";
import { PinIcon } from "@/components/common/icons";

const ACTION_ICONS: Record<Action["type"], ElementType> = {
  move_to: FolderIcon,
  apply_labels: TagIcon,
  mark_as: MarkReadIcon,
  star: StarIcon,
  skip_inbox: ArrowRightOnRectangleIcon,
  delete: TrashIcon,
  forward: ArrowUturnRightIcon,
  auto_reply: ChatBubbleLeftRightIcon,
  pin: PinIcon,
  snooze: ClockIcon,
  categorize: TagIcon,
  notify: BellIcon,
};

function known_action_icon(action: Action): ElementType | undefined {
  if (action.type === "mark_as" && action.state === "unread") {
    return MarkUnreadIcon;
  }
  if (action.type === "notify" && action.enabled === false) {
    return BellSlashIcon;
  }

  return ACTION_ICONS[action.type];
}

export function action_icon(action: Action): ElementType {
  return known_action_icon(action) ?? TagIcon;
}

export function rule_icon_mirrors(actions: Action[]): boolean {
  const type = actions[0]?.type;

  return type === "forward" || type === "skip_inbox";
}

export function rule_icon(actions: Action[]): ElementType {
  const main_action = actions[0];

  return (main_action && known_action_icon(main_action)) ?? BoltIcon;
}
