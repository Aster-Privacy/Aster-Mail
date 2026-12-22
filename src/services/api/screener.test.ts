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

const { get_mock, post_mock, put_mock, patch_mock } = vi.hoisted(() => ({
  get_mock: vi.fn(),
  post_mock: vi.fn(),
  put_mock: vi.fn(),
  patch_mock: vi.fn(),
}));

vi.mock("./client", () => ({
  api_client: {
    get: get_mock,
    post: post_mock,
    put: put_mock,
    patch: patch_mock,
  },
}));

vi.mock("./blocked_senders", () => ({
  generate_sender_token: vi.fn(
    async (value: string, is_domain: boolean) =>
      `token:${is_domain ? "d" : "a"}:${value.length}`,
  ),
  encrypt_block_data: vi.fn(async () => ({
    encrypted_sender_data: "sealed",
    sender_data_nonce: "nonce",
    integrity_hash: "integrity",
  })),
}));

import {
  block_held_sender,
  get_screener_settings,
  release_held_sender,
  release_known_senders,
  undo_screener_decision,
  type ScreenerSettings,
} from "./screener";

import { sha256_hex } from "@/services/blocking/block_target";

const SETTINGS: ScreenerSettings = {
  enabled: true,
  screen_all_addresses: true,
  address_ids: [],
  undecided: "keep",
  notify: false,
  bypass: { contacts: true, sent_to: true, replies: true, allowlist: true },
};

afterEach(() => {
  vi.clearAllMocks();
});

describe("get_screener_settings", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_SCREENER_LIVE", "true");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("sends no request while the screener is off", async () => {
    vi.stubEnv("VITE_SCREENER_LIVE", "");

    expect(await get_screener_settings()).toEqual({ status: "unsupported" });
    expect(get_mock).not.toHaveBeenCalled();
  });

  it("maps a 404 on settings to unsupported", async () => {
    get_mock.mockResolvedValue({ error: "Not found", status: 404 });

    expect(await get_screener_settings()).toEqual({ status: "unsupported" });
  });

  it("returns ok settings", async () => {
    get_mock.mockResolvedValue({ data: SETTINGS });

    expect(await get_screener_settings()).toEqual({
      status: "ok",
      data: SETTINGS,
    });
    expect(get_mock).toHaveBeenCalledWith("/mail/v1/screener/settings");
  });

  it("maps other failures to error", async () => {
    get_mock.mockResolvedValue({ error: "boom", status: 500 });

    const result = await get_screener_settings();

    expect(result.status).toBe("error");
  });

  it("maps a thrown request to error", async () => {
    get_mock.mockRejectedValue(new Error("offline"));

    const result = await get_screener_settings();

    expect(result.status).toBe("error");
  });
});

describe("release_held_sender", () => {
  it("sends a hash and never the plain address", async () => {
    post_mock.mockResolvedValue({ data: { decision_id: "d1", moved: 4 } });

    const result = await release_held_sender("h1", {
      scope: "address",
      destination: "inbox",
      address: "Deals@Northwind.example",
    });

    expect(result).toEqual({
      status: "ok",
      data: { decision_id: "d1", moved: 4 },
    });
    const [path, body] = post_mock.mock.calls[0];

    expect(path).toBe("/mail/v1/screener/senders/h1/release");
    expect(JSON.stringify(body)).not.toContain("northwind");
    expect(body.sender_hash).toBe(await sha256_hex("deals@northwind.example"));
    expect(body.scope).toBe("address");
    expect(body.destination).toBe("inbox");
    expect(body.encrypted_sender_data).toBe("sealed");
  });

  it("domain scope hashes the domain", async () => {
    post_mock.mockResolvedValue({ data: { decision_id: "d2", moved: 1 } });

    await release_held_sender("h1", {
      scope: "domain",
      destination: "inbox",
      address: "deals@northwind.example",
    });

    const body = post_mock.mock.calls[0][1];

    expect(body.sender_hash).toBe(await sha256_hex("northwind.example"));
    expect(body.is_domain).toBe(true);
  });

  it("refuses an address it cannot read", async () => {
    const result = await release_held_sender("h1", {
      scope: "address",
      destination: "inbox",
      address: "broken",
    });

    expect(result.status).toBe("error");
    expect(post_mock).not.toHaveBeenCalled();
  });
});

describe("decisions", () => {
  it("blocks with the scope and mode", async () => {
    post_mock.mockResolvedValue({ data: { decision_id: "d3", moved: 2 } });

    await block_held_sender("h 2", {
      scope: "address",
      mode: "spam",
      address: "deals@northwind.example",
    });

    const [path, body] = post_mock.mock.calls[0];

    expect(path).toBe("/mail/v1/screener/senders/h%202/block");
    expect(body).toMatchObject({
      scope: "address",
      mode: "spam",
      is_domain: false,
      encrypted_sender_data: "sealed",
      sender_data_nonce: "nonce",
      integrity_hash: "integrity",
      sender_hash: await sha256_hex("deals@northwind.example"),
    });
    expect(JSON.stringify(body)).not.toContain("northwind");
  });

  it("a domain block seals the domain", async () => {
    post_mock.mockResolvedValue({ data: { decision_id: "d4", moved: 5 } });

    await block_held_sender("h1", {
      scope: "domain",
      mode: "block",
      address: "deals@northwind.example",
    });

    const body = post_mock.mock.calls[0][1];

    expect(body.is_domain).toBe(true);
    expect(body.sender_hash).toBe(await sha256_hex("northwind.example"));
  });

  it("undoes a decision", async () => {
    post_mock.mockResolvedValue({ data: { restored: 3 } });

    expect(await undo_screener_decision("d1")).toEqual({
      status: "ok",
      data: { restored: 3 },
    });
    expect(post_mock).toHaveBeenCalledWith(
      "/mail/v1/screener/decisions/d1/undo",
      {},
    );
  });

  it("releases known senders by id only", async () => {
    post_mock.mockResolvedValue({ data: { released: 1 } });

    await release_known_senders(["h2"]);

    expect(post_mock).toHaveBeenCalledWith(
      "/mail/v1/screener/senders/release_known",
      { sender_ids: ["h2"] },
    );
  });
});
