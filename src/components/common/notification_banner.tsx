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
import { useState, useCallback, useEffect } from "react";
import { BellIcon } from "@heroicons/react/24/solid";
import { StatusBanner } from "@aster/ui";

import { use_preferences } from "@/contexts/preferences_context";
import { use_accent_contrast_text } from "@/hooks/use_accent_contrast_text";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { show_toast } from "@/components/toast/simple_toast";
import { ignore_error } from "@/lib/ignore_error";

const DISMISSED_CACHE_KEY = "aster_notification_banner_dismissed";
const DEVICE_PROMPT_DISMISSED_KEY =
  "aster_notification_device_prompt_dismissed";

function get_cached_flag(key: string): boolean {
  try {
    return localStorage.getItem(key) === "true";
  } catch {
    return false;
  }
}

function get_cached_dismissed(): boolean {
  return get_cached_flag(DISMISSED_CACHE_KEY);
}

function cache_device_prompt_dismissed() {
  try {
    localStorage.setItem(DEVICE_PROMPT_DISMISSED_KEY, "true");
  } catch (caught) {
    ignore_error(
      "components/common/notification_banner:cache_device_prompt_dismissed",
      caught,
    );
  }
}

function cache_dismissed() {
  try {
    localStorage.setItem(DISMISSED_CACHE_KEY, "true");
  } catch (caught) {
    ignore_error(
      "components/common/notification_banner:cache_dismissed",
      caught,
    );
  }
}

export function NotificationBanner({
  is_suppressed = false,
  on_visibility_change,
}: {
  is_suppressed?: boolean;
  on_visibility_change?: (is_visible: boolean) => void;
} = {}) {
  const reduce_motion = use_should_reduce_motion();
  const contrast_text = use_accent_contrast_text();
  const { t } = use_i18n();
  const { preferences, update_preference, is_loading, has_loaded_from_server } =
    use_preferences();
  const [is_dismissed, set_is_dismissed] = useState(get_cached_dismissed);
  const [device_prompt_dismissed, set_device_prompt_dismissed] = useState(() =>
    get_cached_flag(DEVICE_PROMPT_DISMISSED_KEY),
  );
  const [browser_permission, set_browser_permission] = useState<
    NotificationPermission | "unsupported"
  >(() => {
    if (!("Notification" in window)) return "unsupported";

    return Notification.permission;
  });

  useEffect(() => {
    if (!("Notification" in window)) return;

    const check_permission = () => {
      set_browser_permission(Notification.permission);
    };

    let status: PermissionStatus | null = null;
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | null = null;

    if (navigator.permissions?.query) {
      void navigator.permissions
        .query({ name: "notifications" as PermissionName })
        .then((result) => {
          if (cancelled) return;
          status = result;
          result.addEventListener("change", check_permission);
          check_permission();
        })
        .catch(() => {
          if (cancelled) return;
          interval = setInterval(check_permission, 3000);
        });
    } else {
      interval = setInterval(check_permission, 3000);
    }

    window.addEventListener("focus", check_permission);

    return () => {
      cancelled = true;
      status?.removeEventListener("change", check_permission);
      if (interval !== null) clearInterval(interval);
      window.removeEventListener("focus", check_permission);
    };
  }, []);

  const needs_device_prompt =
    preferences.desktop_notifications && browser_permission === "default";

  const should_hide =
    is_suppressed ||
    is_loading ||
    !has_loaded_from_server ||
    browser_permission === "granted" ||
    browser_permission === "denied" ||
    browser_permission === "unsupported" ||
    (needs_device_prompt
      ? device_prompt_dismissed
      : is_dismissed ||
        preferences.notification_banner_dismissed ||
        preferences.desktop_notifications);

  useEffect(() => {
    on_visibility_change?.(!should_hide);
  }, [should_hide, on_visibility_change]);

  useEffect(() => {
    if (!is_loading && preferences.notification_banner_dismissed) {
      cache_dismissed();
    }
  }, [is_loading, preferences.notification_banner_dismissed]);

  const handle_allow = useCallback(async () => {
    if (!("Notification" in window)) return;

    if (Notification.permission === "denied") {
      show_toast(t("settings.notifications_denied_help"), "warning", 6000);

      return;
    }

    let result: NotificationPermission;

    try {
      result = await Notification.requestPermission();
    } catch (permission_error) {
      if (import.meta.env.DEV) console.error(permission_error);
      show_toast(t("common.something_went_wrong_try_again"), "error");

      return;
    }

    set_browser_permission(result);

    if (result === "denied") {
      show_toast(t("settings.notifications_denied_help"), "warning", 6000);

      return;
    }

    set_is_dismissed(true);
    cache_dismissed();

    if (result === "granted") {
      update_preference("desktop_notifications", true, true);
    }

    update_preference("notification_banner_dismissed", true, true);
  }, [update_preference, t]);

  const handle_dismiss = useCallback(() => {
    if (needs_device_prompt) {
      set_device_prompt_dismissed(true);
      cache_device_prompt_dismissed();

      return;
    }
    set_is_dismissed(true);
    cache_dismissed();
    update_preference("notification_banner_dismissed", true, true);
  }, [needs_device_prompt, update_preference]);

  return (
    <StatusBanner
      actions={[
        {
          label: t("common.notification_banner_allow"),
          on_click: handle_allow,
        },
        {
          label: t("common.notification_banner_no_thanks"),
          on_click: handle_dismiss,
          emphasis: "secondary",
        },
      ]}
      icon={BellIcon}
      is_visible={!should_hide}
      message={t("common.notification_banner_message")}
      reduce_motion={reduce_motion}
      text_color={contrast_text}
      tone="accent"
      variant="prompt"
    />
  );
}
