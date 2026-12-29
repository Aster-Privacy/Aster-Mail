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
import type { DecryptedEnvelope } from "@/types/email";
import type { MailItem } from "@/services/api/mail";
import type { ParsedOperator } from "@/utils/search_operators";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { create_body_probe } from "./use_search/body_probe";
import { to_search_result } from "./use_search/matching";

import { matches_query } from "@/hooks/use_search";
import { parse_search_query } from "@/utils/search_operators";
import {
  build_chunk_skip_plan,
  build_gram_filter,
  collect_grams,
  parse_gram_filter,
  type GramFilter,
} from "@/services/search_chunk_filter";
import {
  clear_sender_trust_context,
  set_trust_contacts,
} from "@/lib/sender_trust_store";

const item = {
  id: "msg-1",
  item_type: "sent",
  created_at: "2026-01-01T00:00:00Z",
} as unknown as MailItem;

function envelope(from: string, to: string): DecryptedEnvelope {
  return {
    subject: "Invoice",
    body_text: "See attached",
    body_html: "",
    from: { name: "", email: from },
    to: [{ name: "", email: to }],
    cc: [],
    bcc: [],
    sent_at: "2026-01-01T00:00:00Z",
  };
}

const sent_to_contact = envelope("me@astermail.org", "hello@example.com");
const received_from_contact = envelope("hello@example.com", "me@astermail.org");
const unrelated = envelope("me@astermail.org", "hello@example.com.evil.test");

function run(query: string, mail: DecryptedEnvelope, fields?: string[]) {
  const parsed = parse_search_query(query);
  const terms = parsed.text_query.toLowerCase().split(/\s+/).filter(Boolean);

  return matches_query(
    terms,
    parsed.operators,
    mail,
    null,
    item,
    undefined,
    fields,
  );
}

function filter_of(...texts: string[]): GramFilter {
  const grams = new Set<string>();

  for (const text of texts) collect_grams(text, grams);

  return parse_gram_filter(build_gram_filter(grams))!;
}

function plan(terms: string[], operators: ParsedOperator[] = []) {
  return build_chunk_skip_plan({ terms, operators, probe_terms: true });
}

beforeEach(() => {
  set_trust_contacts([{ name: "Rén Support", emails: ["hello@example.com"] }]);
});

afterEach(() => {
  clear_sender_trust_context();
});

describe("search by saved contact name", () => {
  it("finds mail to and from the saved address", () => {
    expect(run("ren support", sent_to_contact)).toBe(true);
    expect(run("ren support", received_from_contact)).toBe(true);
  });

  it("ignores a longer address that contains the saved one", () => {
    expect(run("support", unrelated)).toBe(false);
  });

  it("stops matching once the contact is gone", () => {
    set_trust_contacts([]);
    expect(run("support", sent_to_contact)).toBe(false);
  });

  it("respects the direction of from, to and contact", () => {
    expect(run('to:"ren support"', sent_to_contact)).toBe(true);
    expect(run('to:"ren support"', received_from_contact)).toBe(false);
    expect(run('from:"ren support"', received_from_contact)).toBe(true);
    expect(run('from:"ren support"', sent_to_contact)).toBe(false);
    expect(run('contact:"ren support"', sent_to_contact)).toBe(true);
    expect(run('contact:"ren support"', received_from_contact)).toBe(true);
  });

  it("respects the chosen fields", () => {
    expect(run("support", sent_to_contact, ["recipient"])).toBe(true);
    expect(run("support", sent_to_contact, ["sender"])).toBe(false);
    expect(run("support", received_from_contact, ["sender"])).toBe(true);
  });
});

describe("chunk skipping with saved contact names", () => {
  const with_contact = filter_of("invoice", "hello@example.com");
  const without_contact = filter_of("invoice", "other@sample.net");

  it("keeps chunks that hold the saved address", () => {
    expect(plan(["support"]).skip_by_grams(with_contact)).toBe(false);
    expect(plan(["support"]).skip_by_grams(without_contact)).toBe(true);
  });

  it("does the same for people operators", () => {
    const { operators } = parse_search_query('to:"ren support"');

    expect(plan([], operators).skip_by_grams(with_contact)).toBe(false);
    expect(plan([], operators).skip_by_grams(without_contact)).toBe(true);
  });

  it("does the same when bodies are indexed", async () => {
    const reader = {
      read_body_hits: async () => new Map<string, Set<string>>(),
    };
    const probe = create_body_probe(["support"], [])!;

    expect(await probe.load_chunk(reader, 0, with_contact)).toBe("scan");
    expect(await probe.load_chunk(reader, 1, without_contact)).toBe("skip");
  });
});

describe("search result for sent mail", () => {
  it("falls back to the full address of the recipient", () => {
    expect(
      to_search_result(item, sent_to_contact, null, (key) => key).sender_name,
    ).toBe("hello@example.com");
  });
});
