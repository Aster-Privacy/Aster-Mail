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

import {
  cancel_passkey_window,
  create_passkey_credential,
  get_passkey_credential,
  is_passkey_window_waiting,
  is_prompt_canceled,
  open_passkey_window,
  read_prf_followup,
  reset_passkey_window,
  subscribe_passkey_window,
} from "./passkey_window";

const WINDOW_ORIGIN = "https://app.astermail.org";
const PROTOCOL = "aster-webauthn-relay-1";
const CREDENTIAL_ID = "AQIDBA";

const native_get = vi.fn();
const native_create = vi.fn();
const refusal = () => new DOMException("refused", "SecurityError");

let popup: { closed: boolean; focus: () => void; close: () => void } & {
  postMessage: ReturnType<typeof vi.fn>;
};
let unsubscribe: () => void;

function bytes(...values: number[]): ArrayBuffer {
  return new Uint8Array(values).buffer;
}

function get_options(
  extra: Partial<CredentialRequestOptions> = {},
  rpId = "app.astermail.org",
) {
  return {
    ...extra,
    publicKey: {
      challenge: new Uint8Array(32).buffer,
      rpId,
      timeout: 60000,
      userVerification: "required" as const,
      allowCredentials: [
        { type: "public-key" as const, id: bytes(1, 2, 3, 4) },
      ],
    },
  };
}

function create_options() {
  return {
    publicKey: {
      challenge: new Uint8Array(32).buffer,
      rp: { id: "app.astermail.org", name: "Aster" },
      user: { id: bytes(9, 9), name: "test", displayName: "Test" },
      pubKeyCredParams: [{ type: "public-key" as const, alg: -7 }],
      excludeCredentials: [
        { type: "public-key" as const, id: bytes(1, 2, 3, 4) },
      ],
    },
  };
}

function assertion(raw_id = CREDENTIAL_ID) {
  return {
    type: "public-key",
    raw_id,
    authenticator_data: "AAAA",
    client_data_json: "BBBB",
    signature: "CCCC",
    user_handle: null,
    prf_first: "DDDD",
  };
}

function say(
  data: Record<string, unknown>,
  origin = WINDOW_ORIGIN,
  source: unknown = popup,
) {
  const event = new MessageEvent("message", {
    data: { protocol: PROTOCOL, ...data },
    origin,
  });

  Object.defineProperty(event, "source", { value: source });
  window.dispatchEvent(event);
}

function sent_request() {
  return popup.postMessage.mock.calls[0][0] as Record<string, unknown>;
}

async function until_waiting() {
  await vi.waitFor(() => expect(is_passkey_window_waiting()).toBe(true));
}

async function open_and_get_id(): Promise<unknown> {
  await until_waiting();
  open_passkey_window();
  say({ type: "ready" });

  return sent_request().id;
}

beforeEach(() => {
  native_get.mockReset().mockRejectedValue(refusal());
  native_create.mockReset().mockRejectedValue(refusal());
  popup = {
    closed: false,
    focus: vi.fn(),
    close: vi.fn(),
    postMessage: vi.fn(),
  };
  vi.stubGlobal("location", { origin: "https://mail.aster.me" });
  vi.stubGlobal(
    "open",
    vi.fn(() => popup),
  );
  Object.defineProperty(navigator, "credentials", {
    configurable: true,
    value: { get: native_get, create: native_create },
  });
  unsubscribe = subscribe_passkey_window(() => undefined);
});

afterEach(() => {
  reset_passkey_window();
  unsubscribe();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("passkey window", () => {
  it("leaves the page's extension input out of a sign-in request", async () => {
    const options = get_options();
    const result = get_passkey_credential({
      ...options,
      publicKey: {
        ...options.publicKey,
        extensions: {
          prf: { eval: { first: bytes(1, 2) } },
        } as AuthenticationExtensionsClientInputs,
      },
    });
    const id = await open_and_get_id();

    expect(JSON.stringify(sent_request())).not.toContain("prf");

    say({ type: "result", id, kind: "get", credential: assertion() });
    await result;
  });

  it("completes a sign-in the page itself refused", async () => {
    const result = get_passkey_credential(get_options());
    const id = await open_and_get_id();

    expect(window.open).toHaveBeenCalledWith(
      `${WINDOW_ORIGIN}/webauthn_relay.html`,
      expect.any(String),
      expect.any(String),
    );
    expect(popup.postMessage).toHaveBeenCalledWith(
      expect.objectContaining({ kind: "get" }),
      WINDOW_ORIGIN,
    );

    say({ type: "result", id, kind: "get", credential: assertion() });

    const credential = await result;

    expect(new Uint8Array(credential!.rawId)).toEqual(
      new Uint8Array([1, 2, 3, 4]),
    );
    expect(is_passkey_window_waiting()).toBe(false);
  });

  it("completes a registration the page itself refused", async () => {
    const result = create_passkey_credential(create_options(), async () =>
      bytes(5, 6),
    );
    const id = await open_and_get_id();
    const followup = { authenticator_data: "AAAA", prf_first: "DDDD" };

    expect(sent_request()).toMatchObject({
      kind: "create",
      options: {
        exclude_credentials: [{ id: CREDENTIAL_ID }],
        prf_followup_first: "BQY",
      },
    });

    say({
      type: "result",
      id,
      kind: "create",
      credential: {
        type: "public-key",
        raw_id: CREDENTIAL_ID,
        attestation_object: "AAAA",
        client_data_json: "BBBB",
        transports: ["internal"],
        prf_followup: followup,
      },
    });

    expect(read_prf_followup((await result)!)).toEqual(followup);
  });

  it("asks for a click before it opens anything", async () => {
    const result = get_passkey_credential(get_options());

    await until_waiting();
    expect(window.open).not.toHaveBeenCalled();
    cancel_passkey_window();
    await expect(result).rejects.toSatisfy(is_prompt_canceled);
  });

  it("ignores another origin, another window, and another request", async () => {
    const settled = vi.fn();
    const result = get_passkey_credential(get_options());

    result.then(settled, settled);
    const id = await open_and_get_id();
    const answer = { type: "result", id, kind: "get", credential: assertion() };

    say(answer, "https://evil.example");
    say(answer, WINDOW_ORIGIN, {});
    say({ ...answer, id: "other" });
    await Promise.resolve();

    expect(settled).not.toHaveBeenCalled();
    expect(is_passkey_window_waiting()).toBe(true);
  });

  it("sends the request once", async () => {
    get_passkey_credential(get_options()).catch(() => undefined);
    await open_and_get_id();
    say({ type: "ready" });
    expect(popup.postMessage).toHaveBeenCalledTimes(1);
  });

  it("refuses a credential the server did not list", async () => {
    const result = get_passkey_credential(get_options());
    const id = await open_and_get_id();

    say({ type: "result", id, kind: "get", credential: assertion("BQUFBQ") });
    await expect(result).rejects.toMatchObject({ name: "UnknownError" });
  });

  it("returns the original error when the window is blocked", async () => {
    vi.stubGlobal(
      "open",
      vi.fn(() => null),
    );
    const result = get_passkey_credential(get_options());

    await until_waiting();
    open_passkey_window();
    await expect(result).rejects.toMatchObject({ name: "SecurityError" });
  });

  it("treats a closed window as canceled", async () => {
    vi.useFakeTimers();
    const result = get_passkey_credential(get_options());
    const outcome = expect(result).rejects.toSatisfy(is_prompt_canceled);

    await vi.advanceTimersByTimeAsync(0);
    open_passkey_window();
    popup.closed = true;
    await vi.advanceTimersByTimeAsync(2000);
    await outcome;
  });

  it("goes straight to the window after the first refusal", async () => {
    const first = get_passkey_credential(get_options());

    await until_waiting();
    cancel_passkey_window();
    await expect(first).rejects.toSatisfy(is_prompt_canceled);

    const second = get_passkey_credential(get_options());

    await until_waiting();
    expect(native_get).toHaveBeenCalledTimes(1);
    cancel_passkey_window();
    await expect(second).rejects.toSatisfy(is_prompt_canceled);
  });

  it.each(["NotAllowedError", "NotSupportedError", "AbortError"])(
    "leaves %s to the page",
    async (name) => {
      native_get.mockRejectedValue(new DOMException("", name));
      await expect(get_passkey_credential(get_options())).rejects.toMatchObject(
        { name },
      );
      expect(is_passkey_window_waiting()).toBe(false);
    },
  );

  it.each(["conditional", "silent"] as const)(
    "never interrupts a %s prompt",
    async (mediation) => {
      await expect(
        get_passkey_credential(get_options({ mediation })),
      ).rejects.toMatchObject({ name: "SecurityError" });
      expect(is_passkey_window_waiting()).toBe(false);
    },
  );

  it("keeps the page error for another site, another origin, or no host", async () => {
    await expect(
      get_passkey_credential(get_options({}, "example.com")),
    ).rejects.toMatchObject({ name: "SecurityError" });

    vi.stubGlobal("location", { origin: "https://evil.example" });
    await expect(get_passkey_credential(get_options())).rejects.toMatchObject({
      name: "SecurityError",
    });

    vi.stubGlobal("location", { origin: "https://mail.aster.me" });
    unsubscribe();
    await expect(get_passkey_credential(get_options())).rejects.toMatchObject({
      name: "SecurityError",
    });
  });
});
