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
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  allow_key_publish_request,
  publish_key_with_request,
} from "./key_publish_request";
import {
  pending_key_publish_jobs,
  register_key_publish_prompt,
} from "./key_publish_step_up";

const h = vi.hoisted(() => ({
  send: vi.fn(),
  ensure: vi.fn(),
  owner: "user-a" as string | null,
}));

vi.mock("@/services/api/key_rotation", () => ({
  republish_pgp_key: (...args: unknown[]) => h.send(...args),
}));

vi.mock("@/services/crypto/publish_owner", () => ({
  publish_owner_is_current: async (id: string) => h.owner === id,
}));

vi.mock("@/services/crypto/ensure_pgp_key_published", () => ({
  ensure_pgp_key_published: (...args: unknown[]) => h.ensure(...args),
}));

const KEY = { public_key_armored: "key" };
const REFUSED = { error: "refused", code: "STEP_UP_REQUIRED" };
const ACCEPTED = { data: { success: true } };
const CREDENTIALS = { password_hash: "hash" };

function server_wants_proof(): void {
  h.send.mockImplementation(async (_key: unknown, proof?: unknown) =>
    proof ? ACCEPTED : REFUSED,
  );
}

describe("publish_key_with_request", () => {
  beforeEach(() => {
    h.send.mockReset();
    h.ensure.mockReset();
    h.ensure.mockResolvedValue("healed");
    h.owner = "user-a";
    allow_key_publish_request("user-a");
  });

  it("asks for nothing when the server accepts the key", async () => {
    const prompt = vi.fn();
    const unregister = register_key_publish_prompt(prompt);

    h.send.mockResolvedValue(ACCEPTED);

    expect(await publish_key_with_request(KEY, "user-a")).toBe(true);
    expect(prompt).not.toHaveBeenCalled();
    unregister();
  });

  it("asks for nothing when the request fails", async () => {
    const prompt = vi.fn();
    const unregister = register_key_publish_prompt(prompt);

    h.send.mockResolvedValue({ error: "offline", code: "NETWORK_ERROR" });

    expect(await publish_key_with_request(KEY, "user-a")).toBe(false);
    expect(prompt).not.toHaveBeenCalled();
    unregister();
  });

  it("publishes after the password is confirmed", async () => {
    const unregister = register_key_publish_prompt(async (_purpose, submit) => {
      expect(await submit(CREDENTIALS)).toBe(true);
    });

    server_wants_proof();

    expect(await publish_key_with_request(KEY, "user-a")).toBe(true);
    expect(h.send).toHaveBeenCalledTimes(2);
    unregister();
  });

  it("asks once until the next start or an explicit retry", async () => {
    const prompt = vi.fn(async () => undefined);
    const unregister = register_key_publish_prompt(prompt);

    server_wants_proof();

    expect(await publish_key_with_request(KEY, "user-a")).toBe(false);
    expect(await publish_key_with_request(KEY, "user-a")).toBe(false);
    expect(prompt).toHaveBeenCalledTimes(1);

    allow_key_publish_request("user-a");
    await publish_key_with_request(KEY, "user-a");
    expect(prompt).toHaveBeenCalledTimes(2);
    unregister();
  });

  it("sends nothing when the account switches before the password is confirmed", async () => {
    const unregister = register_key_publish_prompt(async (_purpose, submit) => {
      h.owner = "user-b";
      await submit(CREDENTIALS);
    });

    server_wants_proof();

    expect(await publish_key_with_request(KEY, "user-a")).toBe(false);
    expect(h.send).toHaveBeenCalledTimes(1);
    unregister();
  });

  it("checks again when the prompt becomes available", async () => {
    server_wants_proof();

    expect(await publish_key_with_request(KEY, "user-a")).toBe(false);
    expect(pending_key_publish_jobs()).toEqual(["key_publish:user-a"]);

    const unregister = register_key_publish_prompt(async () => undefined);

    await vi.waitFor(() => expect(h.ensure).toHaveBeenCalledTimes(1));
    unregister();
  });

  it("waits a day after a canceled prompt, also across restarts", async () => {
    const prompt = vi.fn(async () => undefined);
    const unregister = register_key_publish_prompt(prompt);
    const now = vi.spyOn(Date, "now").mockReturnValue(1_000_000_000_000);

    server_wants_proof();
    await publish_key_with_request(KEY, "user-a");
    expect(prompt).toHaveBeenCalledTimes(1);

    vi.resetModules();
    const step_up = await import("./key_publish_step_up");
    const restarted = await import("./key_publish_request");
    const unregister_restarted = step_up.register_key_publish_prompt(prompt);

    await restarted.publish_key_with_request(KEY, "user-a");
    expect(prompt).toHaveBeenCalledTimes(1);

    now.mockReturnValue(1_000_000_000_000 + 25 * 60 * 60 * 1000);
    await restarted.publish_key_with_request(KEY, "user-a");
    expect(prompt).toHaveBeenCalledTimes(2);

    now.mockRestore();
    unregister_restarted();
    unregister();
  });
});
