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
/// <reference lib="webworker" />
import { kept_across_updates } from "@/lib/app_update_caches";
import {
  GUARD_PUSH_SW_MESSAGE,
  GUARD_PUSH_URL,
  create_guard_push_ledger,
  guard_push_body,
  guard_push_resolved_tag,
  guard_push_tag,
  guard_window_is_watching,
  read_guard_push,
} from "@/lib/guard_push";
import { ignore_error } from "@/lib/ignore_error";
import {
  type PushQuietHours,
  in_quiet_hours,
  push_notification_tag,
  sign_in_session_of,
} from "@/lib/push_notify_policy";
import {
  push_fallback_body,
  push_fallback_reaction_body,
} from "@/lib/push_fallback_strings";

export {};

declare let self: ServiceWorkerGlobalScope;

const guard_push_ledger = create_guard_push_ledger();
const PUSH_STRINGS_CACHE = "aster_push_strings";
const PUSH_STRINGS_URL = "/__aster_push_strings";
const PUSH_MUTES_URL = "/__aster_push_mutes";

self.addEventListener("install", (event: ExtendableEvent) => {
  void event;
  self.skipWaiting();
});

self.addEventListener("activate", (event: ExtendableEvent) => {
  event.waitUntil(
    (async () => {
      try {
        if (typeof caches !== "undefined") {
          const keys = await caches.keys();

          await Promise.all(
            keys
              .filter(
                (k) => k !== PUSH_STRINGS_CACHE && !kept_across_updates(k),
              )
              .map((k) => caches.delete(k).catch(() => false)),
          );
        }
      } catch (caught) {
        ignore_error("sw", caught);
      }
      try {
        await self.clients.claim();
      } catch (caught) {
        ignore_error("sw", caught);
      }
    })(),
  );
});

let logout_purge_in_progress = false;

self.addEventListener("message", (event: ExtendableMessageEvent) => {
  if (event.origin && event.origin !== self.location.origin) {
    return;
  }
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
  if (event.data && event.data.type === "LOGOUT_PURGE") {
    if (logout_purge_in_progress) return;
    logout_purge_in_progress = true;
    event.waitUntil(
      (async () => {
        try {
          if (typeof caches !== "undefined") {
            const keys = await caches.keys();

            await Promise.all(
              keys
                .filter((k) => k !== PUSH_STRINGS_CACHE)
                .map((k) => caches.delete(k).catch(() => false)),
            );
          }
        } catch (caught) {
          ignore_error("sw", caught);
        }
        logout_purge_in_progress = false;
      })(),
    );
  }
});

const ALLOWED_NOTIFICATION_PATH_PREFIXES = [
  "/inbox",
  "/email/",
  "/search",
  "/settings",
  "/contacts",
  "/subscriptions",
  "/new-senders",
  "/all",
  "/starred",
  "/sent",
  "/drafts",
  "/archive",
  "/spam",
  "/trash",
  "/folder/",
  "/tag/",
];

function sanitize_notification_path(input: unknown): string {
  if (typeof input !== "string") return "/";
  if (!input.startsWith("/")) return "/";
  if (input.startsWith("//")) return "/";
  if (input.startsWith("/\\")) return "/";
  if (/[\r\n\t]/.test(input)) return "/";
  if (input.length > 256) return "/";
  for (const prefix of ALLOWED_NOTIFICATION_PATH_PREFIXES) {
    if (input === prefix.replace(/\/$/, "") || input.startsWith(prefix)) {
      return input;
    }
  }

  return "/";
}

async function push_notification_body(is_reaction: boolean): Promise<string> {
  const fallback = is_reaction
    ? push_fallback_reaction_body(self.navigator.language)
    : push_fallback_body(self.navigator.language);

  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);
    const stored = await cache.match(PUSH_STRINGS_URL);

    if (!stored) return fallback;
    const parsed = (await stored.json()) as {
      new_message?: unknown;
      new_reaction?: unknown;
    };
    const stored_body = is_reaction ? parsed.new_reaction : parsed.new_message;

    return typeof stored_body === "string" && stored_body
      ? stored_body
      : fallback;
  } catch {
    return fallback;
  }
}

async function read_push_strings(): Promise<Record<string, unknown> | null> {
  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);
    const stored = await cache.match(PUSH_STRINGS_URL);

    if (!stored) return null;

    return (await stored.json()) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function push_has_muted_categories(): Promise<boolean> {
  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);
    const stored = await cache.match(PUSH_MUTES_URL);

    if (!stored) return false;
    const parsed = (await stored.json()) as { has_muted_categories?: unknown };

    return parsed.has_muted_categories === true;
  } catch {
    return false;
  }
}

async function push_quiet_hours(): Promise<PushQuietHours | null> {
  try {
    const cache = await caches.open(PUSH_STRINGS_CACHE);
    const stored = await cache.match(PUSH_MUTES_URL);

    if (!stored) return null;
    const parsed = (await stored.json()) as { quiet_hours?: unknown };
    const quiet = parsed.quiet_hours as Partial<PushQuietHours> | undefined;

    if (
      !quiet ||
      typeof quiet.enabled !== "boolean" ||
      typeof quiet.start !== "string" ||
      typeof quiet.end !== "string"
    ) {
      return null;
    }

    return { enabled: quiet.enabled, start: quiet.start, end: quiet.end };
  } catch {
    return null;
  }
}

self.addEventListener("push", (event: PushEvent) => {
  if (!event.data) return;

  let data: {
    type?: string;
    title?: string;
    body?: string;
    url?: unknown;
    item_id?: unknown;
  } = {};

  try {
    data = event.data.json();
  } catch {
    data = { title: "Aster Mail", body: event.data.text() };
  }

  event.waitUntil(
    (async () => {
      const clients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      const is_test = data.type === "test";
      const app_is_open = clients.length > 0;
      const guard = read_guard_push(data);

      if (guard) {
        for (const client of clients) {
          client.postMessage({ type: GUARD_PUSH_SW_MESSAGE, payload: guard });
        }
        const resolved_tag = guard_push_resolved_tag(guard);

        if (resolved_tag) {
          const open = await self.registration
            .getNotifications({ tag: resolved_tag })
            .catch(() => []);

          for (const notification of open) notification.close();
        }
        if (!guard_push_ledger.should_notify(guard)) return;
        if (guard_window_is_watching(clients)) return;
        await self.registration.showNotification("Aster Mail", {
          body: guard_push_body(guard, await read_push_strings()),
          icon: "/pwa-192x192.png",
          badge: "/favicon-32x32.png",
          tag: guard_push_tag(guard),
          data: { url: GUARD_PUSH_URL, guard: true },
        });

        return;
      }

      if (app_is_open && !is_test) {
        for (const client of clients) {
          client.postMessage({ type: "aster_push_arrived" });
        }

        if (guard_window_is_watching(clients)) return;
      }

      const quiet =
        !is_test && in_quiet_hours(await push_quiet_hours(), new Date());
      const safe_url = sanitize_notification_path(data.url);
      const silent =
        quiet ||
        (!is_test &&
          data.type !== "reaction" &&
          (await push_has_muted_categories()));
      const tag = push_notification_tag(data);

      if (sign_in_session_of(data)) {
        const shown = await self.registration
          .getNotifications({ tag })
          .catch(() => []);

        if (shown.length > 0) return;
      }
      const options: NotificationOptions & { renotify: boolean } = {
        body: await push_notification_body(data.type === "reaction"),
        icon: "/pwa-192x192.png",
        badge: "/favicon-32x32.png",
        tag,
        renotify: !silent,
        data: { url: safe_url },
        ...(silent ? { silent: true } : {}),
      };

      await self.registration.showNotification("Aster Mail", options);
    })(),
  );
});

self.addEventListener("notificationclick", (event: NotificationEvent) => {
  event.notification.close();

  const url_to_open = sanitize_notification_path(event.notification.data?.url);
  const is_guard = event.notification.data?.guard === true;

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((window_clients) => {
        if (is_guard) {
          const app_window =
            window_clients.find(
              (client) => client.visibilityState === "visible",
            ) ?? window_clients[0];

          if (app_window && "focus" in app_window) return app_window.focus();
        }
        for (const client of window_clients) {
          if (client.url.includes(url_to_open) && "focus" in client) {
            return client.focus();
          }
        }

        return self.clients.openWindow(url_to_open);
      }),
  );
});
