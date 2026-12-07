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
import type { NotificationContentMode } from "@/services/api/preferences";

export interface NotificationPrivacyInput {
  title: string;
  body: string;
  icon?: string;
  tag?: string;
  data?: Record<string, unknown>;
}

export interface GenericNotificationContent {
  title: string;
  body: string;
}

export const GENERIC_NOTIFICATION_ICON = "/pwa-192x192.png";

export function apply_notification_privacy<T extends NotificationPrivacyInput>(
  input: T,
  mode: NotificationContentMode,
  generic: GenericNotificationContent,
): T {
  if (mode === "full") return input;

  if (mode === "sender_only") {
    return { ...input, body: generic.body, icon: GENERIC_NOTIFICATION_ICON };
  }

  return {
    ...input,
    title: generic.title,
    body: generic.body,
    icon: GENERIC_NOTIFICATION_ICON,
  };
}
