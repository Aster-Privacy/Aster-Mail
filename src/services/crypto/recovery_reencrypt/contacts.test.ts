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

interface Stored {
  id: string;
  encrypted_data: string;
  data_nonce: string;
  encrypted_meta: string;
  meta_nonce: string;
  size_bytes: number;
}

type Body = Record<string, string | number>;

const h = vi.hoisted(() => ({
  photo: null as Stored | null,
  attachments: [] as Stored[],
  field: { encrypted_value: "", value_nonce: "" },
  failure: null as {
    method: string;
    status: number | undefined;
    after: boolean;
    match: string;
  } | null,
  calls: [] as string[],
  next_id: 0,
}));

vi.mock("@/services/api/contacts", () => ({
  list_contacts: vi.fn(async () => ({
    data: { items: [{ id: "c1" }], has_more: false },
  })),
}));

vi.mock("@/services/api/client", () => {
  const missing = { error: "missing", status: 404 };
  const base = "/contacts/v1/c1/attachments";

  const answer = (method: string, url: string, body: Body): unknown => {
    const id = url.slice(base.length + 1);

    if (url.endsWith("/photo")) {
      if (method === "post") {
        h.photo = { id: "photo", ...body } as unknown as Stored;
      }
      if (method === "delete") {
        h.photo = null;

        return { data: { success: true } };
      }

      return h.photo ? { data: h.photo } : missing;
    }
    if (url.endsWith("/fields")) {
      return {
        data: { items: [{ id: "f", field_definition_id: "d", ...h.field }] },
      };
    }
    if (url.includes("/fields/")) {
      h.field = body as unknown as typeof h.field;

      return { data: {} };
    }
    if (method === "post") {
      if (h.attachments.length >= 20) return { error: "full", status: 400 };
      h.next_id += 1;
      h.attachments.push({
        id: `new-${h.next_id}`,
        ...body,
      } as unknown as Stored);

      return { data: {} };
    }
    if (method === "delete") {
      const found = h.attachments.some((entry) => entry.id === id);

      h.attachments = h.attachments.filter((entry) => entry.id !== id);

      return found ? { data: {} } : missing;
    }
    if (url === base) {
      return {
        data: {
          items: h.attachments.map(
            ({ encrypted_data: _data, data_nonce: _nonce, ...meta }) => meta,
          ),
          total: h.attachments.length,
        },
      };
    }

    const entry = h.attachments.find((candidate) => candidate.id === id);

    return entry ? { data: entry } : missing;
  };

  const call = (method: string) =>
    vi.fn(async (url: string, body: Body = {}) => {
      h.calls.push(`${method} ${url}`);

      const failure = h.failure;

      if (failure?.method === method && url.includes(failure.match)) {
        if (failure.after) answer(method, url, body);

        return { error: "unavailable", status: failure.status };
      }

      return answer(method, url, body);
    });

  return {
    api_client: {
      get: call("get"),
      put: call("put"),
      post: call("post"),
      delete: call("delete"),
    },
  };
});

import { array_to_base64, base64_to_array } from "../base64";
import { open_resealed_or_legacy, register_reseal_mark } from "../reseal_mark";

import {
  re_encrypt_contact_attachments,
  re_encrypt_contact_field_values,
  re_encrypt_contact_photos,
} from "./contacts";

let old_key: CryptoKey;
let new_key: CryptoKey;

async function random_key(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);
}

async function seal(text: string): Promise<[string, string]> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    old_key,
    new TextEncoder().encode(text),
  );

  return [array_to_base64(new Uint8Array(sealed)), array_to_base64(iv)];
}

async function open(
  key: CryptoKey,
  encrypted: string,
  nonce: string,
): Promise<string | null> {
  try {
    return new TextDecoder().decode(
      await open_resealed_or_legacy(
        key,
        base64_to_array(nonce),
        base64_to_array(encrypted),
      ),
    );
  } catch {
    return null;
  }
}

async function sealed_file(id: string, text: string): Promise<Stored> {
  const [encrypted_data, data_nonce] = await seal(text);
  const [encrypted_meta, meta_nonce] = await seal(`meta of ${text}`);

  return {
    id,
    encrypted_data,
    data_nonce,
    encrypted_meta,
    meta_nonce,
    size_bytes: text.length,
  };
}

async function texts(files: Stored[], keys: CryptoKey[]): Promise<string[]> {
  const found: string[] = [];

  for (const file of files) {
    for (const key of keys) {
      const text = await open(key, file.encrypted_data, file.data_nonce);

      if (text !== null) found.push(text);
    }
  }

  return found.sort();
}

const FAILURES = [
  ["an unavailable server", 503],
  ["a dropped connection", undefined],
] as const;

beforeEach(async () => {
  old_key = await random_key();
  new_key = await random_key();
  h.failure = null;
  h.calls.length = 0;
  h.photo = await sealed_file("photo", "portrait");
  h.attachments = [
    await sealed_file("a1", "first file"),
    await sealed_file("a2", "other file"),
  ];

  const [encrypted_value, value_nonce] = await seal("nickname");

  h.field = { encrypted_value, value_nonce };
});

describe.each(FAILURES)("contact files with %s", (_name, status) => {
  it.each(["get", "post", "delete"])(
    "keeps the photo when the %s call fails",
    async (method) => {
      h.failure = { method, status, after: false, match: "/photo" };

      const first = await re_encrypt_contact_photos(old_key, new_key);

      expect(h.photo).not.toBeNull();
      expect(await texts([h.photo!], [old_key, new_key])).toEqual(["portrait"]);
      expect(first).toBe(!h.calls.some((call) => call.startsWith(method)));

      h.failure = null;

      expect(await re_encrypt_contact_photos(old_key, new_key)).toBe(true);
      expect(await texts([h.photo!], [new_key])).toEqual(["portrait"]);
    },
  );

  it.each([
    ["get", false],
    ["post", false],
    ["post", true],
    ["delete", false],
    ["delete", true],
  ])(
    "keeps every attachment once when the %s call fails, applied %s",
    async (method, after) => {
      h.failure = { method, status, after, match: "/attachments" };

      expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(
        false,
      );
      expect(
        new Set(await texts(h.attachments, [old_key, new_key])),
      ).toEqual(new Set(["first file", "other file"]));

      h.failure = null;

      expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(true);
      expect(await texts(h.attachments, [new_key])).toEqual([
        "first file",
        "other file",
      ]);
      expect(h.attachments).toHaveLength(2);
    },
  );

  it("reports a custom field that was not saved and finishes it later", async () => {
    h.failure = { method: "put", status, after: false, match: "/fields/" };

    expect(await re_encrypt_contact_field_values(old_key, new_key)).toBe(false);

    h.failure = null;

    expect(await re_encrypt_contact_field_values(old_key, new_key)).toBe(true);
    expect(
      await open(new_key, h.field.encrypted_value, h.field.value_nonce),
    ).toBe("nickname");
    expect(await re_encrypt_contact_field_values(old_key, new_key)).toBe(true);
  });
});

describe("contact files in the current stored format", () => {
  beforeEach(async () => {
    vi.stubEnv("VITE_RESEAL_FIELD_V2", "true");
    await register_reseal_mark(new_key, new Uint8Array(32).fill(7));
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("has nothing left to do after one run", async () => {
    await re_encrypt_contact_photos(old_key, new_key);
    await re_encrypt_contact_attachments(old_key, new_key);
    await re_encrypt_contact_field_values(old_key, new_key);

    const prefix = new TextDecoder().decode(
      base64_to_array(h.attachments[0].encrypted_data).slice(0, 8),
    );

    expect(prefix).toBe("ASTERR02");
    h.calls.length = 0;

    expect(await re_encrypt_contact_photos(old_key, new_key)).toBe(true);
    expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(true);
    expect(await re_encrypt_contact_field_values(old_key, new_key)).toBe(true);
    expect(h.calls.every((call) => call.startsWith("get"))).toBe(true);
  });

  it("keeps one copy when replies are lost again and again", async () => {
    h.failure = {
      method: "post",
      status: undefined,
      after: true,
      match: "/attachments",
    };
    for (let run = 0; run < 4; run++) {
      await re_encrypt_contact_attachments(old_key, new_key);
      expect(h.attachments.length).toBeLessThanOrEqual(4);
    }
    h.failure = null;

    expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(true);
    expect(await texts(h.attachments, [new_key])).toEqual([
      "first file",
      "other file",
    ]);
    expect(h.attachments).toHaveLength(2);
  });
});

describe("contact files", () => {
  it("changes nothing when both keys are the same", async () => {
    const before = [...h.attachments];
    const photo = h.photo;
    const field = h.field;

    expect(await re_encrypt_contact_attachments(old_key, old_key)).toBe(true);
    expect(await re_encrypt_contact_photos(old_key, old_key)).toBe(true);
    expect(await re_encrypt_contact_field_values(old_key, old_key)).toBe(true);
    expect(h.attachments).toEqual(before);
    expect(h.photo).toBe(photo);
    expect(h.field).toBe(field);
    expect(h.calls.every((call) => call.startsWith("get"))).toBe(true);
  });

  it("keeps the only file when it is moved to the same key", async () => {
    h.attachments = h.attachments.slice(0, 1);

    await re_encrypt_contact_attachments(old_key, old_key);

    expect(await texts(h.attachments, [old_key])).toEqual(["first file"]);
  });

  it("saves the new copy before it removes the old one", async () => {
    await re_encrypt_contact_attachments(old_key, new_key);

    const writes = h.calls.filter((call) => !call.startsWith("get"));

    expect(writes.map((call) => call.split(" ")[0])).toEqual([
      "post",
      "delete",
      "post",
      "delete",
    ]);
  });

  it("has nothing to do when a contact has no photo", async () => {
    h.photo = null;

    expect(await re_encrypt_contact_photos(old_key, new_key)).toBe(true);
  });

  it("writes nothing on a second run", async () => {
    await re_encrypt_contact_photos(old_key, new_key);
    await re_encrypt_contact_attachments(old_key, new_key);
    h.calls.length = 0;

    expect(await re_encrypt_contact_photos(old_key, new_key)).toBe(true);
    expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(true);
    expect(h.calls.every((call) => call.startsWith("get"))).toBe(true);
  });

  it("keeps two equal attachments as two", async () => {
    h.attachments = [
      await sealed_file("a1", "same file"),
      await sealed_file("a2", "same file"),
    ];

    expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(true);
    expect(await texts(h.attachments, [new_key])).toEqual([
      "same file",
      "same file",
    ]);
  });

  it("leaves a full contact as it is without opening its files", async () => {
    const names = Array.from({ length: 20 }, (_, index) => `file ${index}`);

    h.attachments = await Promise.all(
      names.map((name, index) => sealed_file(`a${index}`, name)),
    );

    const before = h.attachments.map((entry) => entry.id);

    expect(await re_encrypt_contact_attachments(old_key, new_key)).toBe(false);
    expect(h.attachments.map((entry) => entry.id)).toEqual(before);
    expect(h.calls).toEqual(["get /contacts/v1/c1/attachments"]);
    expect(await texts(h.attachments, [old_key])).toEqual([...names].sort());
  });

  it("finishes a full contact whose file is already stored", async () => {
    h.attachments = [await sealed_file("a0", "file 0")];
    h.failure = {
      method: "delete",
      status: 503,
      after: false,
      match: "/attachments",
    };
    await re_encrypt_contact_attachments(old_key, new_key);
    h.failure = null;
    expect(h.attachments).toHaveLength(2);
    while (h.attachments.length < 20) {
      const index = h.attachments.length;

      h.attachments.push(await sealed_file(`b${index}`, `other ${index}`));
    }

    await re_encrypt_contact_attachments(old_key, new_key);

    expect(h.attachments).toHaveLength(19);
    expect(await texts(h.attachments, [new_key])).toHaveLength(19);
  });
});
