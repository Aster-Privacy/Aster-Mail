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
import {
  SESSION_BRIDGE_PATH,
  build_handoff_message,
  get_handoff_sibling_origin,
  is_handoff_grant_id,
  is_handoff_user_id,
  parse_handoff_bridge_reply,
  type HandoffSession,
} from "./session_handoff_protocol";

const FRAME_LOAD_TIMEOUT_MS = 3000;
const PROBE_TIMEOUT_MS = 2500;
export const AUTO_SIGN_IN_BUDGET_MS = 3000;
const REQUEST_TIMEOUT_MS = 7000;
const RENEW_TIMEOUT_MS = 8000;

export interface HandoffChannel {
  send(message: object): void;
  next(timeout_ms: number): Promise<unknown>;
  close(): void;
}

export interface HandoffConsumerDeps {
  origin: string;
  has_session_cookie(): boolean;
  verify_server_session(access_token?: string): Promise<string | null>;
  has_local_lock(user_id: string): boolean;
  open_channel(sibling_origin: string): Promise<HandoffChannel | null>;
}

export interface HandoffAutoDeps {
  origin: string;
  cookie_user_id(): Promise<string | null>;
  has_local_lock(user_id: string): boolean;
  open_channel(sibling_origin: string): Promise<HandoffChannel | null>;
}

export interface HandoffOptions {
  grant: string;
  expected_user_id?: string;
}

async function probe_grant(
  channel: HandoffChannel,
  grant: string,
): Promise<boolean> {
  channel.send(build_handoff_message({ type: "probe", grant, wait: false }));

  const probe = parse_handoff_bridge_reply(
    await channel.next(PROBE_TIMEOUT_MS),
  );

  return probe?.type === "probe_result" && probe.available;
}

export async function request_sibling_session_auto(
  deps: HandoffAutoDeps,
  budget_ms: number = AUTO_SIGN_IN_BUDGET_MS,
): Promise<HandoffSession | null> {
  const sibling_origin = get_handoff_sibling_origin(deps.origin);

  if (!sibling_origin) return null;

  let channel: HandoffChannel | null = null;
  let expired = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const attempt = async (): Promise<HandoffSession | null> => {
    const user_id = await deps.cookie_user_id();

    if (expired || !is_handoff_user_id(user_id)) return null;
    if (deps.has_local_lock(user_id)) return null;

    const opened = await deps.open_channel(sibling_origin);

    if (!opened) return null;
    if (expired) {
      opened.close();

      return null;
    }
    channel = opened;
    opened.send(build_handoff_message({ type: "auto", user_id }));

    const reply = parse_handoff_bridge_reply(await opened.next(budget_ms));

    if (!reply || reply.type !== "session") return null;
    if (reply.session.user.id !== user_id) return null;
    if (reply.session.access_token !== undefined) return null;

    return reply.session;
  };

  const deadline = new Promise<null>((resolve) => {
    timer = setTimeout(() => {
      expired = true;
      resolve(null);
    }, budget_ms);
  });

  try {
    return await Promise.race([attempt().catch(() => null), deadline]);
  } finally {
    clearTimeout(timer);
    expired = true;
    (channel as HandoffChannel | null)?.close();
  }
}

export async function request_sibling_session(
  deps: HandoffConsumerDeps,
  options: HandoffOptions,
): Promise<HandoffSession | null> {
  const sibling_origin = get_handoff_sibling_origin(deps.origin);
  const { grant } = options;

  if (!sibling_origin) return null;
  if (!is_handoff_grant_id(grant)) return null;
  if (options.expected_user_id === undefined && !deps.has_session_cookie()) {
    return null;
  }
  if (
    options.expected_user_id !== undefined &&
    !is_handoff_user_id(options.expected_user_id)
  ) {
    return null;
  }

  let channel: HandoffChannel | null = null;

  try {
    channel = await deps.open_channel(sibling_origin);
    if (!channel) return null;

    if (!(await probe_grant(channel, grant))) return null;

    const user_id =
      options.expected_user_id ?? (await deps.verify_server_session());

    if (!user_id || !is_handoff_user_id(user_id)) return null;
    if (deps.has_local_lock(user_id)) return null;

    channel.send(build_handoff_message({ type: "request", grant, user_id }));

    const reply = parse_handoff_bridge_reply(
      await channel.next(REQUEST_TIMEOUT_MS),
    );

    if (!reply || reply.type !== "session") return null;
    if (reply.session.user.id !== user_id) return null;
    if (options.expected_user_id !== undefined) {
      const confirmed = await deps.verify_server_session(
        reply.session.access_token,
      );

      if (confirmed !== user_id) return null;
    }

    return reply.session;
  } catch {
    return null;
  } finally {
    channel?.close();
  }
}

export async function renew_sibling_session(
  deps: HandoffConsumerDeps,
  user_id: string,
  access_token: string,
): Promise<HandoffSession | null> {
  const sibling_origin = get_handoff_sibling_origin(deps.origin);

  if (!sibling_origin) return null;
  if (!is_handoff_user_id(user_id)) return null;
  if (deps.has_local_lock(user_id)) return null;

  let channel: HandoffChannel | null = null;

  try {
    channel = await deps.open_channel(sibling_origin);
    if (!channel) return null;

    channel.send(build_handoff_message({ type: "renew", user_id, access_token }));

    const reply = parse_handoff_bridge_reply(
      await channel.next(RENEW_TIMEOUT_MS),
    );

    if (!reply || reply.type !== "session") return null;
    if (reply.session.user.id !== user_id) return null;
    if (!reply.session.access_token) return null;

    const confirmed = await deps.verify_server_session(
      reply.session.access_token,
    );

    return confirmed === user_id ? reply.session : null;
  } catch {
    return null;
  } finally {
    channel?.close();
  }
}

export function open_bridge_channel(
  sibling_origin: string,
): Promise<HandoffChannel | null> {
  return new Promise((resolve) => {
    if (
      typeof document === "undefined" ||
      !document.body ||
      sibling_origin === window.location.origin ||
      get_handoff_sibling_origin(window.location.origin) !== sibling_origin
    ) {
      resolve(null);

      return;
    }

    const frame = document.createElement("iframe");
    const { port1, port2 } = new MessageChannel();
    const queue: unknown[] = [];
    const waiters: Array<(value: unknown) => void> = [];
    let closed = false;
    let settled = false;

    const close = () => {
      if (closed) return;
      closed = true;
      port1.onmessage = null;
      port1.close();
      frame.remove();
      while (waiters.length > 0) waiters.shift()?.(null);
    };

    const channel: HandoffChannel = {
      send(message) {
        if (!closed) port1.postMessage(message);
      },
      next(timeout_ms) {
        if (queue.length > 0) return Promise.resolve(queue.shift());
        if (closed) return Promise.resolve(null);

        return new Promise((resolve_next) => {
          const timer = setTimeout(() => {
            const index = waiters.indexOf(waiter);

            if (index >= 0) waiters.splice(index, 1);
            resolve_next(null);
          }, timeout_ms);
          const waiter = (value: unknown) => {
            clearTimeout(timer);
            resolve_next(value);
          };

          waiters.push(waiter);
        });
      },
      close,
    };

    port1.onmessage = (event: MessageEvent) => {
      const waiter = waiters.shift();

      if (waiter) waiter(event.data);
      else queue.push(event.data);
    };

    const load_timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      close();
      resolve(null);
    }, FRAME_LOAD_TIMEOUT_MS);

    frame.addEventListener(
      "load",
      () => {
        if (settled) return;
        settled = true;
        clearTimeout(load_timer);
        const target = frame.contentWindow;

        if (!target) {
          close();
          resolve(null);

          return;
        }
        port1.start();
        target.postMessage(
          build_handoff_message({ type: "connect" }),
          sibling_origin,
          [port2],
        );
        resolve(channel);
      },
      { once: true },
    );

    frame.setAttribute("sandbox", "allow-scripts allow-same-origin");
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("tabindex", "-1");
    frame.referrerPolicy = "no-referrer";
    frame.style.cssText =
      "position:absolute;width:0;height:0;border:0;visibility:hidden;";
    frame.src = `${sibling_origin}${SESSION_BRIDGE_PATH}`;
    document.body.appendChild(frame);
  });
}
