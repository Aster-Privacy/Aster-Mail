//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { DecryptedEnvelope } from "@/types/email";

import { describe, it, expect, beforeEach } from "vitest";

import {
  clear_list_decrypt_cache,
  decrypt_list_item_cached,
} from "./decrypt_cache";
import { mail_to_email } from "./mapping";

import { slim_envelope_for_index } from "@/services/search_index_store";
import { to_search_result } from "@/hooks/use_search/matching";
import { resolve_forwarding_display } from "@/utils/forwarding_alias";

const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;
const USER = "me@example.test";
const LITERAL = "box+order-news=shop.example@relay.test";
const ORIGINAL = "order-news@shop.example";

const item = {
  id: "fwd-1",
  encrypted_envelope: "env-1",
  envelope_nonce: "nonce-1",
  metadata_version: 1,
  message_ts: "2026-08-01T10:00:00Z",
  created_at: "2026-08-01T10:00:00Z",
  item_type: "received",
  dmarc_result: "pass",
  sender_aligned: true,
} as never;

type Header = { name: string; value: string };

function envelope(from_email: string, raw_headers: Header[]) {
  return {
    subject: "Your parcel",
    body_text: "Your parcel is on its way.",
    from: { name: "", email: from_email },
    to: [{ name: "Me", email: USER }],
    cc: [],
    bcc: [],
    sent_at: "2026-08-01T10:00:00Z",
    raw_headers,
  } as DecryptedEnvelope;
}

const plus_tag_headers: Header[] = [
  { name: "X-AnonAddy-Original-Sender", value: ORIGINAL },
  {
    name: "X-AnonAddy-Original-From-Header",
    value: `Example Shop <${ORIGINAL}>`,
  },
];

const reply_to_headers: Header[] = [
  { name: "Reply-To", value: "box+order-news=shop.example@relay.test" },
  ...plus_tag_headers,
];

const reply_to_original_headers: Header[] = [
  { name: "Reply-To", value: "box+desk=shop.example@relay.test" },
  { name: "X-AnonAddy-Original-Sender", value: ORIGINAL },
  {
    name: "X-AnonAddy-Original-From-Header",
    value: `Example Shop <${ORIGINAL}>`,
  },
  { name: "X-AnonAddy-Original-Reply-To-Header", value: "desk@shop.example" },
];

const rejected_headers: Header[] = [
  ...plus_tag_headers,
  { name: "X-AnonAddy-Authentication-Results", value: "mx; dmarc=fail" },
];

const cases: [string, DecryptedEnvelope][] = [
  ["a plus-tagged sender", envelope(LITERAL, plus_tag_headers)],
  ["a reply address", envelope("box@relay.test", reply_to_headers)],
  [
    "an original reply address",
    envelope("box@relay.test", reply_to_original_headers),
  ],
  ["a failed upstream check", envelope(LITERAL, rejected_headers)],
];

async function through_cache(source: DecryptedEnvelope) {
  await decrypt_list_item_cached(item, USER, async () => ({
    envelope: source,
    metadata: null,
  }));

  return decrypt_list_item_cached(item, USER, async () => {
    throw new Error("should be a cache hit");
  });
}

describe("forwarded sender across list sources", () => {
  beforeEach(() => {
    clear_list_decrypt_cache();
  });

  it("names the original sender on a fresh decrypt", () => {
    const row = mail_to_email(item, cases[0][1], null, FORMAT);

    expect(row.display_sender_name).toBe("Example Shop");
    expect(row.display_sender_email).toBe(ORIGINAL);
  });

  it.each(cases)("keeps the cached row identical for %s", async (_, source) => {
    const fresh = mail_to_email(item, source, null, FORMAT);
    const hit = await through_cache(source);
    const cached = mail_to_email(item, hit.envelope, hit.metadata, FORMAT, {
      body_summary: hit.body_summary,
    });

    expect(cached.sender_name).toBe(fresh.sender_name);
    expect(cached.display_sender_name).toBe(fresh.display_sender_name);
    expect(cached.display_sender_email).toBe(fresh.display_sender_email);
    expect(cached.forwarding_service).toBe(fresh.forwarding_service);
  });

  it.each(cases)("keeps the search index identical for %s", (_, source) => {
    const slim = slim_envelope_for_index(source);

    expect(resolve_forwarding_display(slim.from, slim.raw_headers, item)).toEqual(
      resolve_forwarding_display(source.from, source.raw_headers, item),
    );
  });

  it("names the original sender on a search result from the index", () => {
    const result = to_search_result(
      item,
      slim_envelope_for_index(cases[0][1]),
      null,
      ((key: string) => key) as never,
    );

    expect(result.sender_name).toBe("Example Shop");
  });
});
