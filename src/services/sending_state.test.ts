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
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/services/routing/routing_provider", () => ({
  routed_fetch: vi.fn(),
  get_effective_base_url: (default_base_url: string) => default_base_url,
  get_effective_timeout: (default_timeout: number) => default_timeout,
  get_effective_retry_count: () => 2,
  get_effective_retry_delay: () => 1,
}));

const { routed_fetch } = await import("@/services/routing/routing_provider");
const { api_client } = await import("@/services/api/client");
const {
  SENDING_LIMITED_EVENT,
  SENDING_RESTORED_EVENT,
  apply_sending_status,
  get_sending_state,
  is_sending_limited,
  refresh_sending_state,
  reset_sending_state,
} = await import("@/services/sending_state");
const { queue_send_email, send_external_email, send_simple_email } =
  await import("@/services/api/send");
const { react_to_message } = await import("@/services/api/reactions");
const { queue_email, send_queued_now } =
  await import("@/services/api/undo_send");
const { reschedule_email, send_scheduled_now } =
  await import("@/services/api/scheduled");
const { describe_sender_refusal } = await import("@/services/send_refusal");

const refusal = {
  error: "Sending is limited",
  code: "SENDING_LIMITED",
  details: {
    upgrade_url: "https://app.astermail.org/settings/billing",
    can_verify_by_upgrade: true,
  },
};

let status_body: Record<string, unknown> = {};
let send_body: Record<string, unknown> = refusal;
let send_status = 403;
const announced = vi.fn();
const restored = vi.fn();
const suspended = vi.fn();

function reply(status: number, payload: Record<string, unknown>): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: String(status),
    headers: { get: () => null },
    json: () => Promise.resolve(payload),
    text: () => Promise.resolve(JSON.stringify(payload)),
  } as unknown as Response;
}

function calls_to(part: string): number {
  return vi
    .mocked(routed_fetch)
    .mock.calls.filter((call) => String(call[0]).includes(part)).length;
}

const message = { to: ["reader@example.com"], subject: "Hi", body: "Hello" };

const entry_points: [string, string, () => Promise<{ error?: string }>][] = [
  ["send", "/send", () => send_simple_email(message as never)],
  ["queue", "/undo_send/queue", () => queue_send_email(message as never)],
  ["outside send", "/send", () => send_external_email(message as never)],
  ["undo queue", "/queue", () => queue_email(message as never)],
  [
    "reaction",
    "/react",
    () => react_to_message({ ...message, target_message_id: "m1" }),
  ],
  ["send queued now", "q1", () => send_queued_now("q1")],
  ["send scheduled now", "s1", () => send_scheduled_now("s1")],
  [
    "reschedule",
    "s1",
    () =>
      reschedule_email("s1", new Date(Date.now() + 3_600_000).toISOString()),
  ],
];

beforeEach(() => {
  reset_sending_state();
  status_body = {
    sending_limited: true,
    sending_limit_can_verify_by_upgrade: true,
  };
  send_body = refusal;
  send_status = 403;
  vi.mocked(routed_fetch).mockReset();
  vi.mocked(routed_fetch).mockImplementation(async (url) =>
    String(url).includes("/account/status")
      ? reply(200, status_body)
      : reply(send_status, send_body),
  );
  for (const spy of [announced, restored, suspended]) spy.mockReset();
  window.addEventListener(SENDING_LIMITED_EVENT, announced);
  window.addEventListener(SENDING_RESTORED_EVENT, restored);
  window.addEventListener("aster:account-suspended", suspended);
});

afterEach(() => {
  window.removeEventListener(SENDING_LIMITED_EVENT, announced);
  window.removeEventListener(SENDING_RESTORED_EVENT, restored);
  window.removeEventListener("aster:account-suspended", suspended);
});

describe("a send the server refuses", () => {
  it.each(entry_points)(
    "is reported once and never repeated: %s",
    async (_name, path, run) => {
      const result = await run();

      await vi.waitFor(() => expect(calls_to("/account/status")).toBe(1));

      expect(result.error).toBe("Sending is limited");
      expect(calls_to(path)).toBe(1);
      expect(get_sending_state()).toEqual({
        limited: true,
        can_verify_by_upgrade: true,
      });
      expect(announced).toHaveBeenCalled();
      expect(suspended).not.toHaveBeenCalled();
    },
  );

  it("remembers when upgrading does not apply", async () => {
    status_body = {
      sending_limited: true,
      sending_limit_can_verify_by_upgrade: false,
    };
    send_body = { ...refusal, details: { can_verify_by_upgrade: false } };

    await send_simple_email(message as never);

    expect(get_sending_state()).toEqual({
      limited: true,
      can_verify_by_upgrade: false,
    });
  });

  it("explains a removed alias without limiting the account", async () => {
    send_body = { error: "refused", code: "ALIAS_REMOVED_FOR_SAFETY" };

    const result = await api_client.patch("/addresses/v1/aliases/a1", {});

    expect(result.error).toBe(
      "This alias was removed because it looked like it could be used to impersonate someone else.",
    );
    expect(describe_sender_refusal(result as never)).toBe(result.error);
    expect(is_sending_limited()).toBe(false);
    expect(suspended).not.toHaveBeenCalled();
  });
});

describe("sending while the last known state is limited", () => {
  it.each(entry_points)(
    "makes no send request: %s",
    async (_name, path, run) => {
      apply_sending_status({ sending_limited: true });

      const result = await run();

      await vi.waitFor(() => expect(calls_to("/account/status")).toBe(1));

      expect(result.error).toBe("Sending is limited");
      expect(calls_to(path)).toBe(0);
      expect(announced).toHaveBeenCalledTimes(1);
    },
  );

  it("sends again after a refresh reports the account is verified", async () => {
    apply_sending_status({ sending_limited: true });
    status_body = { sending_limited: false };
    send_status = 200;
    send_body = { success: true };

    await refresh_sending_state();
    const result = await send_simple_email(message as never);

    expect(restored).toHaveBeenCalledTimes(1);
    expect(result.error).toBeUndefined();
    expect(calls_to("/send")).toBe(1);
  });
});

describe("account status", () => {
  it("treats missing fields as open", async () => {
    status_body = { status: "active" };
    await refresh_sending_state();

    expect(is_sending_limited()).toBe(false);
  });

  it("assumes upgrading applies when only the limit is reported", async () => {
    status_body = { sending_limited: true };
    await refresh_sending_state();

    expect(get_sending_state()).toEqual({
      limited: true,
      can_verify_by_upgrade: true,
    });
  });

  it("keeps the last known state when the status cannot load", async () => {
    apply_sending_status({ sending_limited: true });
    vi.mocked(routed_fetch).mockRejectedValue(new TypeError("Failed to fetch"));
    await refresh_sending_state();

    expect(is_sending_limited()).toBe(true);
  });
});
