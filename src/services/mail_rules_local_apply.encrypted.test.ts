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
import type {
  Condition,
  Rule,
  SealedRuleItem,
} from "@/services/api/mail_rules";

import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";
import * as openpgp from "openpgp";

const PASSPHRASE = "rules-vault-passphrase";
const OUR_EMAIL = "me@astermail.org";
const SENDER = "sam@astermail.org";
const ACCOUNT = "account-1";

const key_store = vi.hoisted(() => ({
  vault: null as { identity_key: string; previous_keys?: string[] } | null,
}));
const api = vi.hoisted(() => ({
  get_sealed_items: vi.fn(),
  apply_rule_to_items: vi.fn(),
}));
const decrypt_ratchet_message = vi.hoisted(() => vi.fn());
const verified_ratchet = vi.hoisted(() => ({ value: true }));
const sender_keys = vi.hoisted(() => ({ value: [] as string[] }));

vi.mock("@/services/crypto/memory_key_store", () => ({
  on_vault_stored: () => () => {},
  on_vault_cleared: () => () => {},
  get_passphrase_bytes: () => new TextEncoder().encode(PASSPHRASE),
  get_vault_from_memory: () => key_store.vault,
  get_passphrase_from_memory: () => PASSPHRASE,
  wait_for_keys_ready: async () => undefined,
}));
vi.mock("@/services/api/mail_rules", () => api);
vi.mock("@/stores/mail_rules_store", () => ({
  find_rule: vi.fn(),
  set_rule_applied_count: vi.fn(),
}));
vi.mock("@/hooks/mail_events", () => ({ emit_refresh_requested: vi.fn() }));
vi.mock("@/lib/scheduling", async (original) => ({
  ...(await original<object>()),
  yield_to_browser: () => Promise.resolve(),
}));
vi.mock("@/components/email/shared/decrypt_envelope", () => ({
  decrypt_mail_envelope: vi.fn(async (encrypted: string) =>
    JSON.parse(encrypted),
  ),
}));
vi.mock("@/services/crypto/ratchet_manager", async () => {
  const types = await vi.importActual<
    typeof import("@/services/crypto/ratchet_types")
  >("@/services/crypto/ratchet_types");

  return {
    parse_ratchet_envelope: types.parse_ratchet_envelope,
    decrypt_ratchet_message: (...args: unknown[]) =>
      decrypt_ratchet_message(...args),
  };
});
vi.mock("@/services/crypto/ratchet_verification_status", async (original) => ({
  ...(await original<object>()),
  is_trusted_ratchet_plaintext: () => verified_ratchet.value,
}));
vi.mock("@/services/crypto/sender_verification", async (original) => ({
  ...(await original<object>()),
  resolve_inline_pgp_sender_keys: async () => sender_keys.value,
  settle_sender_verification: async (
    _email: string,
    _keys: string[],
    verification: string,
  ) => verification,
}));
vi.mock("@/services/account_manager", () => ({
  get_current_account: async () => ({ user: { email: OUR_EMAIL } }),
  get_current_account_id: async () => ACCOUNT,
}));

import {
  get_local_apply,
  resume_local_applies,
  start_local_apply,
  stop_local_applies,
} from "@/services/mail_rules_local_apply";
import {
  build_subject_bundle,
  RATCHET_PENDING_SENTINEL,
} from "@/utils/email_crypto";
import { build_sealed_details } from "@/utils/sealed_message_details";

const RATCHET = JSON.stringify({
  type: "double_ratchet_v2",
  sender_identity_key: "AAAA",
  recipients: { [OUR_EMAIL]: { header: {}, ciphertext: "BBBB" } },
});

let pgp_body = "";
let foreign_pgp_body = "";
let password_pgp_body = "";
let signed_pgp_body = "";
let sender_public_key = "";

function sealed(
  id: string,
  subject: string,
  body_text: string,
  extra: Record<string, unknown> = {},
): SealedRuleItem {
  return {
    id,
    encrypted_envelope: JSON.stringify({
      subject,
      body_text,
      body_html: "",
      from: { name: "Sam", email: SENDER },
      to: [{ name: "", email: OUR_EMAIL }],
      cc: [],
      bcc: [],
      sent_at: "2026-12-01T00:00:00.000Z",
      ...extra,
    }),
    envelope_nonce: "nonce",
    message_ts: "2026-12-01T00:00:00Z",
    has_attachments: false,
    size_bytes: 100,
    spam_score: null,
    spf_result: null,
    dkim_result: null,
    dmarc_result: null,
    source_id: null,
    attachment_sizes: [],
  };
}

async function run(items: SealedRuleItem[], ...conditions: Condition[]) {
  api.get_sealed_items.mockResolvedValue({
    data: { items, next_cursor: null, total: items.length },
  });
  start_local_apply({
    id: "rule-1",
    name: "No invoice",
    enabled: true,
    match_mode: "all",
    conditions,
    actions: [{ type: "delete", value: true }],
    applied_count: 0,
  } as unknown as Rule);
  await vi.waitFor(() =>
    expect(get_local_apply("rule-1")?.status).toBe("completed"),
  );

  return {
    matched: api.apply_rule_to_items.mock.calls.flatMap((call) => call[1]),
    unreadable: get_local_apply("rule-1")!.unreadable,
  };
}

function text_condition(
  type: "body" | "subject",
  operator: "contains" | "does_not_contain" | "is_not" | "is_empty",
  value = "invoice",
): Condition {
  return { type, operator, value } as Condition;
}

async function encrypt_to(public_key: string): Promise<string> {
  const encrypted = await openpgp.encrypt({
    message: await openpgp.createMessage({ text: "Your invoice is ready." }),
    encryptionKeys: await openpgp.readKey({ armoredKey: public_key }),
    format: "armored",
  });

  return encrypted.toString();
}

beforeAll(async () => {
  const [own, foreign, sender] = await Promise.all(
    [OUR_EMAIL, "other@example.org", SENDER].map((email) =>
      openpgp.generateKey({
        userIDs: [{ email }],
        passphrase: PASSPHRASE,
        format: "armored",
      }),
    ),
  );

  key_store.vault = { identity_key: own.privateKey, previous_keys: [] };
  pgp_body = await encrypt_to(own.publicKey);
  foreign_pgp_body = await encrypt_to(foreign.publicKey);
  sender_public_key = sender.publicKey;
  signed_pgp_body = (
    await openpgp.encrypt({
      message: await openpgp.createMessage({
        text: build_subject_bundle(
          "Invoice",
          "Your invoice is ready.",
          [],
          build_sealed_details({
            from_name: "Sam",
            to: ["billing@example.org"],
            cc: ["team@example.org"],
          }),
        ),
      }),
      encryptionKeys: await openpgp.readKey({ armoredKey: own.publicKey }),
      signingKeys: await openpgp.decryptKey({
        privateKey: await openpgp.readPrivateKey({
          armoredKey: sender.privateKey,
        }),
        passphrase: PASSPHRASE,
      }),
      format: "armored",
    })
  ).toString();
  password_pgp_body = (
    await openpgp.encrypt({
      message: await openpgp.createMessage({ text: "Your invoice is ready." }),
      passwords: ["shared-password"],
      format: "armored",
    })
  ).toString();
});

beforeEach(async () => {
  localStorage.clear();
  vi.clearAllMocks();
  verified_ratchet.value = true;
  sender_keys.value = [];
  api.apply_rule_to_items.mockImplementation(
    async (_id: string, ids: string[]) => ({ data: { applied: ids.length } }),
  );
  decrypt_ratchet_message.mockResolvedValue(
    build_subject_bundle("Invoice", "Your invoice is ready."),
  );
  await resume_local_applies(ACCOUNT);
});

afterEach(() => {
  stop_local_applies();
});

describe("local apply on end-to-end encrypted mail", () => {
  const readable_mail = () => [
    sealed("aster", "", RATCHET),
    sealed("aster-html", "", RATCHET, { body_html: RATCHET }),
    sealed("pgp", "Invoice", pgp_body),
    sealed("pgp-html", "Invoice", "", { body_html: `<pre>${pgp_body}</pre>` }),
  ];
  const readable_ids = ["aster", "aster-html", "pgp", "pgp-html"];

  it("does not match body does_not_contain when the message has the word", async () => {
    expect(
      await run(readable_mail(), text_condition("body", "does_not_contain")),
    ).toEqual({ matched: [], unreadable: 0 });
  });

  it("matches body contains when the message has the word", async () => {
    expect(
      await run(readable_mail(), text_condition("body", "contains")),
    ).toEqual({ matched: readable_ids, unreadable: 0 });
  });

  it("matches body does_not_contain when the message lacks the word", async () => {
    expect(
      await run(
        readable_mail(),
        text_condition("body", "does_not_contain", "receipt"),
      ),
    ).toEqual({ matched: readable_ids, unreadable: 0 });
  });

  it("reads the visible text of an encrypted html body", async () => {
    decrypt_ratchet_message.mockResolvedValue(
      build_subject_bundle("Hello", '<p class="invoice">Your receipt</p>'),
    );

    expect(
      await run(
        [sealed("aster", "", RATCHET)],
        text_condition("body", "does_not_contain"),
        text_condition("body", "contains", "receipt"),
      ),
    ).toEqual({ matched: ["aster"], unreadable: 0 });
  });

  it("checks the sealed subject of Aster mail", async () => {
    const items = [sealed("aster", "", RATCHET)];

    expect(
      await run(items, text_condition("subject", "does_not_contain")),
    ).toEqual({ matched: [], unreadable: 0 });
    expect(await run(items, text_condition("subject", "contains"))).toEqual({
      matched: ["aster"],
      unreadable: 0,
    });
  });

  it("detects a forward from the sealed subject", async () => {
    decrypt_ratchet_message.mockResolvedValue(
      build_subject_bundle("Fwd: Invoice", "See below."),
    );

    expect(
      await run([sealed("aster", "", RATCHET)], {
        type: "is_forward",
        value: false,
      }),
    ).toEqual({ matched: [], unreadable: 0 });
  });

  it("checks the sealed recipients of Aster mail", async () => {
    decrypt_ratchet_message.mockResolvedValue(
      build_subject_bundle(
        "Invoice",
        "Your invoice is ready.",
        [],
        build_sealed_details({
          from_name: "Sam",
          to: ["billing@example.org"],
          cc: ["team@example.org"],
        }),
      ),
    );

    expect(
      await run(
        [sealed("aster", "", RATCHET)],
        { type: "to", operator: "is", value: "billing@example.org" },
        { type: "cc", operator: "is", value: "team@example.org" },
        { type: "recipient_count", operator: "equals", value: 2 },
      ),
    ).toEqual({ matched: ["aster"], unreadable: 0 });
  });

  it("ignores sealed recipients that could not be verified", async () => {
    verified_ratchet.value = false;
    decrypt_ratchet_message.mockResolvedValue(
      build_subject_bundle(
        "Invoice",
        "Your invoice is ready.",
        [],
        build_sealed_details({ to: ["billing@example.org"] }),
      ),
    );

    expect(
      await run([sealed("aster", "", RATCHET)], {
        type: "to",
        operator: "is",
        value: OUR_EMAIL,
      }),
    ).toEqual({ matched: ["aster"], unreadable: 0 });
  });

  it.each([
    ["body_html", { body_html: RATCHET }],
    ["text_body", { text_body: RATCHET }],
    ["html_body", { body_html: "<p>Encrypted</p>", html_body: RATCHET }],
  ])(
    "opens Aster mail held in %s behind a placeholder",
    async (_name, extra) => {
      const items = [
        sealed("aster", "", "This message is encrypted.", extra),
        sealed(
          "aster-subject",
          "New message",
          "This message is encrypted.",
          extra,
        ),
      ];

      expect(
        await run(items, text_condition("body", "does_not_contain")),
      ).toEqual({ matched: [], unreadable: 0 });
      expect(
        await run(
          items.slice(0, 1),
          text_condition("subject", "does_not_contain"),
        ),
      ).toEqual({ matched: [], unreadable: 0 });
      expect(await run(items, text_condition("body", "contains"))).toEqual({
        matched: ["aster", "aster-subject"],
        unreadable: 0,
      });
    },
  );

  it("opens PGP mail behind a placeholder", async () => {
    const placeholder = "This message is encrypted.";

    expect(
      await run(
        [
          sealed("html", "Hello", placeholder, {
            body_html: `<pre>${pgp_body}</pre>`,
          }),
          sealed("text", "Hello", placeholder, { text_body: pgp_body }),
          sealed("blank", "Hello", "", { text_body: pgp_body }),
        ],
        text_condition("body", "does_not_contain"),
      ),
    ).toEqual({ matched: [], unreadable: 0 });
  });

  it("checks the sealed recipients of signed PGP mail with a visible subject", async () => {
    sender_keys.value = [sender_public_key];
    const items = [
      sealed("pgp", "Invoice", signed_pgp_body, {
        raw_headers: [{ name: "Reply-To", value: "other@example.org" }],
      }),
    ];

    for (const condition of [
      { type: "to", operator: "is", value: "billing@example.org" },
      { type: "cc", operator: "is", value: "team@example.org" },
      { type: "any_recipient", operator: "is_not", value: OUR_EMAIL },
      { type: "recipient_count", operator: "equals", value: 2 },
      { type: "reply_to", operator: "is", value: SENDER },
      { type: "header", name: "Reply-To", operator: "is_empty", value: "" },
    ] as Condition[]) {
      vi.clearAllMocks();
      expect([condition, await run(items, condition)]).toEqual([
        condition,
        { matched: ["pgp"], unreadable: 0 },
      ]);
    }
  });

  it("does not open the message for rules on visible fields", async () => {
    expect(
      await run([sealed("aster", "", RATCHET)], {
        type: "from",
        operator: "is",
        value: SENDER,
      }),
    ).toEqual({ matched: ["aster"], unreadable: 0 });
    expect(decrypt_ratchet_message).not.toHaveBeenCalled();
  });

  it("does not open the message after the run is stopped", async () => {
    api.get_sealed_items.mockResolvedValue({
      data: { items: readable_mail(), next_cursor: null },
    });
    const { decrypt_mail_envelope } =
      await import("@/components/email/shared/decrypt_envelope");

    vi.mocked(decrypt_mail_envelope).mockImplementationOnce(
      async (encrypted) => {
        stop_local_applies();

        return JSON.parse(encrypted);
      },
    );
    start_local_apply({
      id: "rule-1",
      conditions: [text_condition("body", "does_not_contain")],
    } as unknown as Rule);
    await vi.waitFor(() => expect(decrypt_mail_envelope).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(decrypt_ratchet_message).not.toHaveBeenCalled();
    expect(api.apply_rule_to_items).not.toHaveBeenCalled();
  });
});

describe("local apply on encrypted mail it cannot open", () => {
  const negative = text_condition("body", "does_not_contain");
  const rules: [string, Condition][] = [
    ["does_not_contain", negative],
    ["is_not", text_condition("body", "is_not")],
    [
      "not contains",
      { type: "not", condition: text_condition("body", "contains") },
    ],
    [
      "and",
      {
        type: "and",
        conditions: [{ type: "from", operator: "is", value: SENDER }, negative],
      },
    ],
    [
      "or",
      {
        type: "or",
        conditions: [{ type: "has_attachment", value: true }, negative],
      },
    ],
    [
      "nested groups",
      {
        type: "not",
        condition: {
          type: "or",
          conditions: [
            {
              type: "and",
              conditions: [text_condition("body", "contains")],
            },
          ],
        },
      },
    ],
  ];

  it.each(rules)("leaves the body alone: %s", async (_name, condition) => {
    decrypt_ratchet_message.mockResolvedValue(null);

    expect(
      await run(
        [
          sealed("aster", "", RATCHET),
          sealed("aster-html", "", "", { body_html: RATCHET }),
          sealed("pgp", "Hello", foreign_pgp_body),
          sealed("pgp-html", "Hello", "", {
            body_html: `<pre>${foreign_pgp_body}</pre>`,
          }),
          sealed("pgp-with-text", "Hello", `Hi,\n\n${foreign_pgp_body}\n\nSam`),
          sealed("pgp-password", "Hello", password_pgp_body),
          sealed("pgp-cut-off", "Hello", foreign_pgp_body.slice(0, 200)),
        ],
        condition,
      ),
    ).toEqual({ matched: [], unreadable: 7 });
  });

  it("leaves the message alone when decryption throws or is pending", async () => {
    decrypt_ratchet_message
      .mockRejectedValueOnce(new Error("no key"))
      .mockResolvedValueOnce(RATCHET_PENDING_SENTINEL)
      .mockResolvedValueOnce("");

    expect(
      await run(
        [
          sealed("throws", "", RATCHET),
          sealed("pending", "", RATCHET),
          sealed("empty", "", RATCHET),
        ],
        negative,
      ),
    ).toEqual({ matched: [], unreadable: 3 });
  });

  it.each([
    text_condition("subject", "does_not_contain"),
    text_condition("subject", "is_empty"),
    { type: "is_forward", value: false } as Condition,
    {
      type: "to",
      operator: "is_not",
      value: "billing@example.org",
    } as Condition,
    { type: "recipient_count", operator: "less_than", value: 5 } as Condition,
  ])("leaves sealed fields alone: $type $operator", async (condition) => {
    decrypt_ratchet_message.mockResolvedValue(null);

    expect(
      await run(
        [
          sealed("aster", "", RATCHET),
          sealed("pgp-blank-subject", "", foreign_pgp_body),
        ],
        condition,
      ),
    ).toEqual({ matched: [], unreadable: 2 });
  });

  it("leaves the message alone when it opens empty and the subject is unchanged", async () => {
    decrypt_ratchet_message.mockResolvedValue("");

    expect(
      await run(
        [
          sealed("text", "New message", RATCHET),
          sealed("html", "New message", "This message is encrypted.", {
            body_html: RATCHET,
          }),
        ],
        negative,
      ),
    ).toEqual({ matched: [], unreadable: 2 });
  });

  it("still checks an empty message that carries its own subject", async () => {
    decrypt_ratchet_message.mockResolvedValue(
      build_subject_bundle("Invoice", ""),
    );

    expect(
      await run(
        [sealed("aster", "New message", RATCHET)],
        text_condition("subject", "contains"),
      ),
    ).toEqual({ matched: ["aster"], unreadable: 0 });
  });

  it.each([
    ["body", negative],
    ["subject", text_condition("subject", "does_not_contain")],
  ])("leaves mail with a placeholder alone: %s", async (_name, condition) => {
    decrypt_ratchet_message.mockResolvedValue(null);
    const placeholder = "This message is encrypted.";

    expect(
      await run(
        [
          sealed("html", "", placeholder, { body_html: RATCHET }),
          sealed("html-body", "", placeholder, { html_body: RATCHET }),
          sealed("text-body", "", placeholder, { text_body: RATCHET }),
          sealed("pgp-html", "", placeholder, {
            body_html: `<pre>${foreign_pgp_body}</pre>`,
          }),
          sealed("pgp-text-body", "", placeholder, {
            text_body: foreign_pgp_body,
          }),
        ],
        condition,
      ),
    ).toEqual({ matched: [], unreadable: 5 });
  });

  it.each([
    { type: "to", operator: "is_not", value: "billing@example.org" },
    { type: "cc", operator: "is_not", value: "team@example.org" },
    { type: "any_recipient", operator: "is_not", value: "team@example.org" },
    { type: "recipient_count", operator: "less_than", value: 5 },
    { type: "reply_to", operator: "is", value: "other@example.org" },
    {
      type: "not",
      condition: {
        type: "header",
        name: "Reply-To",
        operator: "contains",
        value: "sam",
      },
    },
  ] as Condition[])(
    "leaves PGP mail with a visible subject alone: $type",
    async (condition) => {
      expect(
        await run(
          [
            sealed("pgp", "Invoice", foreign_pgp_body, {
              raw_headers: [{ name: "Reply-To", value: "other@example.org" }],
            }),
          ],
          condition,
        ),
      ).toEqual({ matched: [], unreadable: 1 });
    },
  );

  it("still checks the visible subject of PGP mail", async () => {
    expect(
      await run(
        [sealed("pgp", "Invoice", foreign_pgp_body)],
        text_condition("subject", "contains"),
      ),
    ).toEqual({ matched: ["pgp"], unreadable: 0 });
  });
});
