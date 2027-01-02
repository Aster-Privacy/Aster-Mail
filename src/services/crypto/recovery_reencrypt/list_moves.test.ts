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
import { beforeEach, describe, expect, it, vi } from "vitest";

interface Entry {
  id: string;
  sender_token: string;
  encrypted_sender_data: string;
  sender_data_nonce: string;
  is_domain: boolean;
  action: string;
  mode?: string;
}

interface Source {
  id: string;
  source_type: string;
  encrypted_config: string;
  config_nonce: string;
}

type Failure = { step: string; applied: boolean } | null;

const h = vi.hoisted(() => ({
  entries: [] as Entry[],
  sources: [] as Source[],
  failure: null as Failure,
  calls: [] as string[],
  new_key: null as CryptoKey | null,
}));

function to_base64(bytes: Uint8Array): string {
  return btoa(String.fromCharCode(...bytes));
}

async function seal(
  key: CryptoKey,
  value: unknown,
): Promise<{ encrypted: string; nonce: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(JSON.stringify(value)),
  );

  return { encrypted: to_base64(new Uint8Array(sealed)), nonce: to_base64(iv) };
}

async function attempt<T>(
  step: string,
  apply: () => Promise<T>,
): Promise<{ data?: T; error?: string }> {
  h.calls.push(step);

  if (h.failure?.step === step) {
    if (h.failure.applied) await apply();

    return { error: "unavailable" };
  }

  return { data: await apply() };
}

function save_entry(
  email: string,
  mode: string,
  is_domain: boolean,
  name?: string,
) {
  return attempt("save", async () => {
    const { encrypted, nonce } = await seal(h.new_key!, { email, name });
    const entry = {
      id: `new-${email}`,
      sender_token: `new:${email}`,
      encrypted_sender_data: encrypted,
      sender_data_nonce: nonce,
      is_domain,
      action: mode === "block" ? "delete" : "spam",
      mode,
    };

    h.entries = [
      ...h.entries.filter((row) => row.sender_token !== entry.sender_token),
      entry,
    ];
  });
}

function remove_entries(tokens: string[]) {
  return attempt("remove", async () => {
    h.entries = h.entries.filter((row) => !tokens.includes(row.sender_token));
  });
}

vi.mock("@/services/api/client", () => ({
  api_client: {
    get: vi.fn(async (url: string) =>
      url.includes("/sync/sources")
        ? { data: { items: h.sources.map((source) => ({ ...source })) } }
        : {
            data: {
              blocked_senders: [...h.entries],
              allowed_senders: [...h.entries],
              total: h.entries.length,
            },
          },
    ),
    put: vi.fn(async (url: string, body: Partial<Source>) =>
      attempt("save", async () => {
        h.sources = h.sources.map((source) =>
          url.endsWith(`/${source.id}`) ? { ...source, ...body } : source,
        );
      }),
    ),
    post: vi.fn(async (_url: string, body: Omit<Source, "id">) =>
      attempt("save", async () => {
        h.sources.push({ id: `new-${h.sources.length}`, ...body });
      }),
    ),
    delete: vi.fn(async (url: string) =>
      attempt("remove", async () => {
        h.sources = h.sources.filter((source) => !url.endsWith(source.id));
      }),
    ),
  },
}));

vi.mock("@/services/api/blocked_senders", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/blocked_senders")>()),
  generate_sender_token: vi.fn(async (email: string) => `new:${email}`),
  block_sender: vi.fn(
    async (email: string, name: string, mode: string, is_domain: boolean) =>
      save_entry(email, mode, is_domain, name),
  ),
  bulk_unblock_senders_by_tokens: vi.fn(remove_entries),
}));

vi.mock("@/services/api/allowed_senders", async (import_original) => ({
  ...(await import_original<typeof import("@/services/api/allowed_senders")>()),
  generate_sender_token: vi.fn(async (email: string) => `new:${email}`),
  allow_sender: vi.fn(async (email: string, name: string, domain: boolean) =>
    save_entry(email, "spam", domain, name),
  ),
  bulk_remove_allowed_senders_by_tokens: vi.fn(remove_entries),
}));

import { base64_to_array } from "../base64";
import { encrypt_resealed_field, reseal_params } from "../reseal_mark";

import { re_encrypt_contact_sync_sources } from "./contacts";
import {
  re_encrypt_allowed_senders,
  re_encrypt_blocked_senders,
} from "./settings";

let old_key: CryptoKey;

async function random_key(): Promise<CryptoKey> {
  return crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, false, [
    "encrypt",
    "decrypt",
  ]);
}

async function opened(
  key: CryptoKey,
  encrypted: string,
  nonce: string,
): Promise<string | null> {
  try {
    const plaintext = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: base64_to_array(nonce) },
      key,
      base64_to_array(encrypted),
    );

    return new TextDecoder().decode(plaintext);
  } catch {
    return null;
  }
}

async function old_entry(
  email: string,
  mode = "block",
  is_domain = false,
  key = old_key,
): Promise<Entry> {
  const { encrypted, nonce } = await seal(key, { email });

  return {
    id: `old-${email}`,
    sender_token: `old:${email}:${mode}`,
    encrypted_sender_data: encrypted,
    sender_data_nonce: nonce,
    is_domain,
    action: mode === "block" ? "delete" : "spam",
    mode,
  };
}

async function rotated_entry(
  email: string,
  mode: string,
  key = h.new_key!,
): Promise<Entry> {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const sealed = await encrypt_resealed_field(
    reseal_params(iv),
    key,
    new TextEncoder().encode(JSON.stringify({ email })),
  );

  return {
    ...(await old_entry(email, mode)),
    sender_token: `new:${email}`,
    encrypted_sender_data: to_base64(new Uint8Array(sealed)),
    sender_data_nonce: to_base64(iv),
  };
}

async function old_source(id: string, key = old_key): Promise<Source> {
  const { encrypted, nonce } = await seal(key, { account: id });

  return {
    id,
    source_type: "carddav",
    encrypted_config: encrypted,
    config_nonce: nonce,
  };
}

async function emails(keys: CryptoKey[]): Promise<string[]> {
  const found: string[] = [];

  for (const row of h.entries) {
    for (const key of keys) {
      const text = await opened(
        key,
        row.encrypted_sender_data,
        row.sender_data_nonce,
      );

      if (text) found.push(JSON.parse(text).email);
    }
  }

  return found.sort();
}

beforeEach(async () => {
  old_key = await random_key();
  h.new_key = await random_key();
  h.failure = null;
  h.calls.length = 0;
  h.entries = [
    await old_entry("a@shop.example"),
    await old_entry("shop.example", "spam", true),
  ];
  h.sources = [await old_source("s1"), await old_source("s2")];
});

describe.each([
  ["blocked", re_encrypt_blocked_senders],
  ["allowed", re_encrypt_allowed_senders],
])("moving %s senders", (_name, move) => {
  const everyone = ["a@shop.example", "shop.example"];

  it.each([
    ["save", false],
    ["save", true],
    ["remove", false],
    ["remove", true],
  ])(
    "keeps every entry when the %s call fails, applied %s",
    async (step, applied) => {
      h.failure = { step, applied };

      expect(await move(old_key, h.new_key!)).toBe(false);
      expect(new Set(await emails([old_key, h.new_key!]))).toEqual(
        new Set(everyone),
      );

      h.failure = null;

      expect(await move(old_key, h.new_key!)).toBe(true);
      expect(await emails([h.new_key!])).toEqual(everyone);
      expect(h.entries).toHaveLength(2);
    },
  );

  it("never removes an entry it can't open", async () => {
    const unknown = await old_entry(
      "c@shop.example",
      "block",
      false,
      await random_key(),
    );

    h.entries.push(unknown);

    expect(await move(old_key, h.new_key!)).toBe(false);
    expect(h.entries).toContain(unknown);
    expect(await emails([h.new_key!])).toEqual(everyone);
  });

  it("keeps the name of an entry", async () => {
    const { encrypted, nonce } = await seal(old_key, {
      email: "b@shop.example",
      name: "B",
    });

    h.entries = [
      {
        ...(await old_entry("b@shop.example")),
        encrypted_sender_data: encrypted,
        sender_data_nonce: nonce,
      },
    ];

    expect(await move(old_key, h.new_key!)).toBe(true);
    expect(h.entries).toHaveLength(1);
    expect(
      JSON.parse(
        (await opened(
          h.new_key!,
          h.entries[0].encrypted_sender_data,
          h.entries[0].sender_data_nonce,
        ))!,
      ),
    ).toEqual({ email: "b@shop.example", name: "B" });
  });

  it("recognizes an entry that storage rotation already saved", async () => {
    const rotated = await rotated_entry("a@shop.example", "spam");

    h.entries = [rotated, await old_entry("a@shop.example", "block")];

    expect(await move(old_key, h.new_key!)).toBe(true);
    expect(h.entries).toEqual([rotated]);
    expect(h.calls).toEqual(["remove"]);
  });

  it("moves an entry that storage rotation saved with the old key", async () => {
    h.entries = [
      {
        ...(await rotated_entry("a@shop.example", "block", old_key)),
        sender_token: "old:a@shop.example",
      },
    ];

    expect(await move(old_key, h.new_key!)).toBe(true);
    expect(await emails([h.new_key!])).toEqual(["a@shop.example"]);
    expect(h.entries).toHaveLength(1);
  });

  it("saves and removes nothing on a second run", async () => {
    await move(old_key, h.new_key!);
    h.calls.length = 0;

    expect(await move(old_key, h.new_key!)).toBe(true);
    expect(h.calls).toEqual([]);
  });
});

describe("moving blocked senders", () => {
  it("keeps the mode and the kind of every entry", async () => {
    await re_encrypt_blocked_senders(old_key, h.new_key!);

    expect(
      h.entries.map(({ sender_token, mode, is_domain }) => [
        sender_token,
        mode,
        is_domain,
      ]),
    ).toEqual([
      ["new:a@shop.example", "block", false],
      ["new:shop.example", "spam", true],
    ]);
  });

  it.each([
    ["delete", "block"],
    ["spam", "spam"],
  ])("reads the action %s of an entry without a mode", async (action, mode) => {
    const entry = await old_entry("a@shop.example");

    delete entry.mode;
    h.entries = [{ ...entry, action }];

    expect(await re_encrypt_blocked_senders(old_key, h.new_key!)).toBe(true);
    expect(h.entries.map((row) => row.mode)).toEqual([mode]);
  });

  it("keeps a choice that was made after the reset", async () => {
    await save_entry("a@shop.example", "spam", false);

    expect(await re_encrypt_blocked_senders(old_key, h.new_key!)).toBe(true);
    expect(
      h.entries.find((row) => row.sender_token === "new:a@shop.example")?.mode,
    ).toBe("spam");
    expect(await emails([old_key])).toEqual([]);
  });

  it("keeps the stricter mode of two entries for one sender", async () => {
    h.entries = [
      await old_entry("a@shop.example", "spam"),
      await old_entry("a@shop.example", "block"),
    ];

    expect(await re_encrypt_blocked_senders(old_key, h.new_key!)).toBe(true);
    expect(h.entries).toHaveLength(1);
    expect(h.entries[0].mode).toBe("block");
  });
});

describe("moving sync sources", () => {
  async function accounts(keys: CryptoKey[]): Promise<string[]> {
    const found: string[] = [];

    for (const source of h.sources) {
      for (const key of keys) {
        const text = await opened(
          key,
          source.encrypted_config,
          source.config_nonce,
        );

        if (text) found.push(JSON.parse(text).account);
      }
    }

    return found.sort();
  }

  it.each([false, true])(
    "keeps every source when the save fails, applied %s",
    async (applied) => {
      h.failure = { step: "save", applied };

      expect(await re_encrypt_contact_sync_sources(old_key, h.new_key!)).toBe(
        false,
      );
      expect(new Set(await accounts([old_key, h.new_key!]))).toEqual(
        new Set(["s1", "s2"]),
      );

      h.failure = null;

      expect(await re_encrypt_contact_sync_sources(old_key, h.new_key!)).toBe(
        true,
      );
      expect(await accounts([h.new_key!])).toEqual(["s1", "s2"]);
      expect(h.sources.map((source) => source.id)).toEqual(["s1", "s2"]);
    },
  );

  it("leaves a source it can't open", async () => {
    const unknown = await old_source("s3", await random_key());

    h.sources.push(unknown);

    expect(await re_encrypt_contact_sync_sources(old_key, h.new_key!)).toBe(
      false,
    );
    expect(h.sources).toContainEqual(unknown);
    expect(await accounts([h.new_key!])).toEqual(["s1", "s2"]);
  });
});
