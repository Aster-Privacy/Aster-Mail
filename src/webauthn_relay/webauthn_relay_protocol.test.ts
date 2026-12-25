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
import type { RelayRequest } from "./webauthn_relay_protocol";

import { describe, expect, it, vi } from "vitest";

import {
  WEBAUTHN_RELAY_PROTOCOL,
  base64url_to_bytes,
  bytes_to_base64url,
  create_relay_listener,
  error_code_for,
  is_allowed_opener_origin,
  is_relay_page_origin,
  outcome_message,
  parse_relay_request,
  ready_message,
  run_relay_ceremony,
  to_creation_options,
  to_request_options,
} from "./webauthn_relay_protocol";

const RP_ID = "app.astermail.org";
const CALENDAR = "https://calendar.astermail.org";
const REQUEST_ID = "A".repeat(43);
const CHALLENGE = bytes_to_base64url(new Uint8Array(32).fill(7));
const CREDENTIAL_ID = bytes_to_base64url(new Uint8Array(16).fill(3));

function get_options(overrides: Record<string, unknown> = {}) {
  return {
    challenge: CHALLENGE,
    rp_id: RP_ID,
    allow_credentials: [{ id: CREDENTIAL_ID, transports: ["usb"] }],
    timeout: 60000,
    user_verification: "preferred",
    mediation: "required",
    ...overrides,
  };
}

function get_request(
  overrides: Record<string, unknown> = {},
  options: Record<string, unknown> = {},
) {
  return {
    protocol: WEBAUTHN_RELAY_PROTOCOL,
    type: "request",
    id: REQUEST_ID,
    kind: "get",
    options: get_options(options),
    ...overrides,
  };
}

function create_request(options: Record<string, unknown> = {}) {
  return {
    protocol: WEBAUTHN_RELAY_PROTOCOL,
    type: "request",
    id: REQUEST_ID,
    kind: "create",
    options: {
      challenge: CHALLENGE,
      rp: { id: RP_ID, name: "Aster Mail" },
      user: { id: "dXNlcg", name: "user@astermail.org", display_name: "User" },
      pub_key_cred_params: [{ alg: -7 }, { alg: -257 }],
      timeout: 60000,
      attestation: "none",
      authenticator_selection: {
        authenticator_attachment: "platform",
        resident_key: "required",
        user_verification: "required",
      },
      exclude_credentials: [{ id: CREDENTIAL_ID }],
      hints: ["client-device"],
      ...options,
    },
  };
}

function must_parse(value: unknown): RelayRequest {
  const parsed = parse_relay_request(value, RP_ID);

  if (!parsed) throw new Error("request did not parse");

  return parsed;
}

function buffer_of(values: number[]): ArrayBuffer {
  return new Uint8Array(values).buffer;
}

function fake_assertion(prf?: ArrayBuffer): PublicKeyCredential {
  return {
    rawId: buffer_of([1, 2, 3]),
    response: {
      authenticatorData: buffer_of([4, 5]),
      clientDataJSON: buffer_of([6]),
      signature: buffer_of([7, 8]),
      userHandle: buffer_of([9]),
    },
    getClientExtensionResults: () =>
      prf ? { prf: { results: { first: prf } } } : {},
  } as unknown as PublicKeyCredential;
}

function fake_attestation(transports: string[]): PublicKeyCredential {
  return {
    rawId: buffer_of([1, 2, 3]),
    response: {
      attestationObject: buffer_of([10, 11]),
      clientDataJSON: buffer_of([12]),
      getTransports: () => transports,
    },
    getClientExtensionResults: () => ({}),
  } as unknown as PublicKeyCredential;
}

function deps_with(
  get: () => Promise<unknown>,
  create: () => Promise<unknown> = async () => null,
) {
  const get_mock = vi.fn(get);
  const create_mock = vi.fn(create);

  return {
    get_mock,
    create_mock,
    deps: {
      credentials: {
        get: get_mock,
        create: create_mock,
      } as unknown as Pick<CredentialsContainer, "get" | "create">,
      random_challenge: () => new Uint8Array(32),
    },
  };
}

describe("parse_relay_request", () => {
  it("accepts a well-formed get request", () => {
    const parsed = parse_relay_request(get_request(), RP_ID);

    expect(parsed?.kind).toBe("get");
    expect(parsed?.id).toBe(REQUEST_ID);
  });

  it("accepts a well-formed create request", () => {
    expect(parse_relay_request(create_request(), RP_ID)?.kind).toBe("create");
  });

  it("rejects a request for another relying party", () => {
    expect(parse_relay_request(get_request(), "astermail.org")).toBeNull();
    expect(
      parse_relay_request(
        create_request({ rp: { id: "evil.example", name: "x" } }),
        RP_ID,
      ),
    ).toBeNull();
  });

  it("rejects the wrong protocol, type, kind, or id", () => {
    expect(
      parse_relay_request(get_request({ protocol: "other" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({ type: "ready" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({ id: "short" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({ id: `${"A".repeat(42)}=` }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({ kind: "delete" }), RP_ID),
    ).toBeNull();
  });

  it("rejects unknown keys at every level", () => {
    expect(parse_relay_request(get_request({ extra: 1 }), RP_ID)).toBeNull();
    expect(
      parse_relay_request(get_request({}, { extensions: {} }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(
        create_request({
          user: { id: "dXNlcg", name: "a", display_name: "b", icon: "x" },
        }),
        RP_ID,
      ),
    ).toBeNull();
  });

  it("rejects malformed values", () => {
    expect(
      parse_relay_request(get_request({}, { challenge: "abc" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(
        get_request(
          {},
          { allow_credentials: [{ id: CREDENTIAL_ID, transports: ["mail"] }] },
        ),
        RP_ID,
      ),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({}, { timeout: 1.5 }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(get_request({}, { mediation: "silent" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(create_request({ pub_key_cred_params: [] }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(create_request({ attestation: "always" }), RP_ID),
    ).toBeNull();
    expect(
      parse_relay_request(create_request({ hints: ["anything"] }), RP_ID),
    ).toBeNull();
  });

  it("rejects values that are not plain objects", () => {
    expect(parse_relay_request(null, RP_ID)).toBeNull();
    expect(parse_relay_request("request", RP_ID)).toBeNull();
    expect(parse_relay_request([get_request()], RP_ID)).toBeNull();
    expect(
      parse_relay_request(Object.assign(new Map(), get_request()), RP_ID),
    ).toBeNull();
  });
});

describe("is_allowed_opener_origin", () => {
  it("allows only the exact app origins", () => {
    expect(is_allowed_opener_origin("https://mail.aster.me")).toBe(true);
    expect(is_allowed_opener_origin("https://calendar.aster.me")).toBe(true);
    expect(is_allowed_opener_origin("https://aster.me")).toBe(false);
    expect(is_allowed_opener_origin(CALENDAR)).toBe(true);
    expect(is_allowed_opener_origin("http://calendar.astermail.org")).toBe(
      false,
    );
    expect(
      is_allowed_opener_origin("https://calendar.astermail.org.evil.example"),
    ).toBe(false);
    expect(is_allowed_opener_origin("https://app.astermail.org")).toBe(false);
    expect(is_allowed_opener_origin("null")).toBe(false);
  });
});

describe("create_relay_listener", () => {
  const opener = {} as Window;

  function event_of(
    data: unknown,
    origin = CALENDAR,
    source: unknown = opener,
  ): MessageEvent {
    return { data, origin, source } as unknown as MessageEvent;
  }

  it("accepts only one request from the opener", () => {
    const on_request = vi.fn();
    const listener = create_relay_listener(opener, RP_ID, on_request);

    listener(event_of(get_request()));
    listener(event_of(get_request()));

    expect(on_request).toHaveBeenCalledTimes(1);
    expect(on_request.mock.calls[0][1]).toBe(CALENDAR);
  });

  it("ignores other origins, other sources, and invalid data", () => {
    const on_request = vi.fn();
    const listener = create_relay_listener(opener, RP_ID, on_request);

    listener(event_of(get_request(), "https://evil.example"));
    listener(event_of(get_request(), CALENDAR, {}));
    listener(event_of({ type: "request" }));

    expect(on_request).not.toHaveBeenCalled();

    listener(event_of(get_request()));

    expect(on_request).toHaveBeenCalledTimes(1);
  });
});

describe("messages", () => {
  it("builds ready and error messages", () => {
    expect(ready_message()).toEqual({
      protocol: WEBAUTHN_RELAY_PROTOCOL,
      type: "ready",
    });
    expect(
      outcome_message(REQUEST_ID, { kind: "error", code: "cancelled" }),
    ).toEqual({
      protocol: WEBAUTHN_RELAY_PROTOCOL,
      type: "error",
      id: REQUEST_ID,
      code: "cancelled",
    });
  });
});

describe("encoding", () => {
  it("round-trips base64url without padding", () => {
    const bytes = new Uint8Array([251, 255, 0, 1, 62, 63]);
    const encoded = bytes_to_base64url(bytes);

    expect(encoded).not.toMatch(/[+/=]/);
    expect(Array.from(base64url_to_bytes(encoded))).toEqual(Array.from(bytes));
  });
});

describe("is_relay_page_origin", () => {
  it("accepts only the main mail site", () => {
    expect(is_relay_page_origin("https://app.astermail.org")).toBe(true);

    for (const origin of [
      "https://mail.aster.me",
      "https://mail.example.org",
      "https://app.astermail.org.example.org",
      "http://app.astermail.org",
      "https://app.astermail.org:8443",
      "null",
      "",
    ]) {
      expect(is_relay_page_origin(origin)).toBe(false);
    }
  });
});

describe("option conversion", () => {
  it("builds request options with mediation", () => {
    const request = must_parse(get_request({}, { allow_credentials: [] }));

    if (request.kind !== "get") throw new Error("expected get");

    const options = to_request_options(request.options);

    expect(options.mediation).toBe("required");
    expect(options.publicKey?.rpId).toBe(RP_ID);
    expect(options.publicKey?.extensions).toBeUndefined();
  });

  it("refuses a sign-in request that carries extension input", () => {
    expect(
      parse_relay_request(get_request({}, { prf_first: "cHJm" }), RP_ID),
    ).toBeNull();
  });

  it("builds creation options", () => {
    const request = must_parse(create_request());

    if (request.kind !== "create") throw new Error("expected create");

    const public_key = to_creation_options(request.options).publicKey;

    expect(public_key?.rp.id).toBe(RP_ID);
    expect(public_key?.user.displayName).toBe("User");
    expect(public_key?.authenticatorSelection?.residentKey).toBe("required");
    expect(public_key?.excludeCredentials).toHaveLength(1);
    expect(public_key).toHaveProperty("hints", ["client-device"]);
  });
});

describe("error_code_for", () => {
  it("maps cancel-style errors to cancelled", () => {
    expect(error_code_for(new DOMException("x", "NotAllowedError"))).toBe(
      "cancelled",
    );
    expect(error_code_for({ name: "AbortError" })).toBe("cancelled");
    expect(error_code_for(new Error("boom"))).toBe("failed");
    expect(error_code_for(undefined)).toBe("failed");
  });
});

describe("run_relay_ceremony", () => {
  it("serializes an assertion", async () => {
    const { deps } = deps_with(async () => fake_assertion(buffer_of([42])));
    const outcome = await run_relay_ceremony(deps, must_parse(get_request()));

    expect(outcome).toEqual({
      kind: "get",
      credential: {
        type: "public-key",
        raw_id: "AQID",
        authenticator_data: "BAU",
        client_data_json: "Bg",
        signature: "Bwg",
        user_handle: "CQ",
        prf_first: "Kg",
      },
    });
  });

  it("reports a dismissed prompt as cancelled", async () => {
    const { deps } = deps_with(async () => {
      throw new DOMException("dismissed", "NotAllowedError");
    });

    expect(await run_relay_ceremony(deps, must_parse(get_request()))).toEqual({
      kind: "error",
      code: "cancelled",
    });
  });

  it("reports a null credential as cancelled", async () => {
    const { deps } = deps_with(async () => null);

    expect(await run_relay_ceremony(deps, must_parse(get_request()))).toEqual({
      kind: "error",
      code: "cancelled",
    });
  });

  it("runs the prf follow-up for a platform passkey", async () => {
    const { deps, get_mock } = deps_with(
      async () => fake_assertion(buffer_of([42])),
      async () => fake_attestation(["internal", "hybrid", "bogus"]),
    );
    const outcome = await run_relay_ceremony(
      deps,
      must_parse(create_request({ prf_followup_first: "cHJm" })),
    );

    expect(get_mock).toHaveBeenCalledTimes(1);
    expect(outcome).toEqual({
      kind: "create",
      credential: {
        type: "public-key",
        raw_id: "AQID",
        attestation_object: "Cgs",
        client_data_json: "DA",
        transports: ["internal", "hybrid"],
        prf_followup: { authenticator_data: "BAU", prf_first: "Kg" },
      },
    });
  });

  it("requests prf at creation only when a follow-up is asked for", () => {
    const with_followup = must_parse(
      create_request({ prf_followup_first: "cHJm" }),
    );
    const without_followup = must_parse(create_request());

    if (with_followup.kind !== "create" || without_followup.kind !== "create") {
      throw new Error("expected create requests");
    }

    expect(
      to_creation_options(with_followup.options).publicKey?.extensions,
    ).toEqual({ prf: {} });
    expect(
      to_creation_options(without_followup.options).publicKey?.extensions,
    ).toBeUndefined();
  });

  it("returns no prf follow-up when the authenticator has no prf result", async () => {
    const { deps } = deps_with(
      async () => fake_assertion(),
      async () => fake_attestation(["internal"]),
    );
    const outcome = await run_relay_ceremony(
      deps,
      must_parse(create_request({ prf_followup_first: "cHJm" })),
    );

    expect(outcome).toMatchObject({
      kind: "create",
      credential: { prf_followup: null },
    });
  });

  it("skips the prf follow-up for a security key", async () => {
    const { deps, get_mock } = deps_with(
      async () => fake_assertion(buffer_of([42])),
      async () => fake_attestation(["usb"]),
    );
    const outcome = await run_relay_ceremony(
      deps,
      must_parse(create_request({ prf_followup_first: "cHJm" })),
    );

    expect(get_mock).not.toHaveBeenCalled();
    expect(outcome.kind).toBe("create");
  });

  it("keeps the registration when the prf follow-up fails", async () => {
    const { deps } = deps_with(
      async () => {
        throw new DOMException("x", "NotAllowedError");
      },
      async () => fake_attestation(["internal"]),
    );
    const outcome = await run_relay_ceremony(
      deps,
      must_parse(create_request({ prf_followup_first: "cHJm" })),
    );

    expect(outcome.kind).toBe("create");
  });
});
