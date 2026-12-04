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

import { build_single_thread_message } from "@/components/email/shared/build_email_from_envelope";
import {
  clear_list_decrypt_cache,
  decrypt_list_item_cached,
} from "@/hooks/email_list_helpers/decrypt_cache";
import { mail_to_email } from "@/hooks/email_list_helpers/mapping";
import { to_search_result } from "@/hooks/use_search/matching";
import { mail_to_email as snoozed_row } from "@/hooks/use_snoozed_emails";
import { slim_envelope_for_index } from "@/services/search_index_store";
import {
  displayed_sender,
  envelope_display_sender,
} from "@/utils/forwarding_alias";

const FORMAT = { date_format: "MM/DD/YYYY", time_format: "24h" } as never;
const USER = "me@example.test";
const ORIGINAL = "order-news@shop.example";

const item = {
  id: "fwd-matrix",
  encrypted_envelope: "env-1",
  envelope_nonce: "nonce-1",
  metadata_version: 1,
  message_ts: "2026-08-01T10:00:00Z",
  created_at: "2026-08-01T10:00:00Z",
  item_type: "received",
  is_external: true,
  dkim_result: "pass",
  dmarc_result: "pass",
  sender_aligned: true,
} as never;

type Header = { name: string; value: string };

interface Shape {
  label: string;
  from: { name: string; email: string };
  headers: Header[];
  name: string;
  email: string;
}

const from_header = (value: string): Header => ({
  name: "X-AnonAddy-Original-From-Header",
  value,
});

const original_sender: Header = {
  name: "X-AnonAddy-Original-Sender",
  value: ORIGINAL,
};

const shapes: Shape[] = [
  {
    label: "a shared forwarder domain with an original From header",
    from: { name: "", email: "box+order-news=shop.example@anonaddy.me" },
    headers: [original_sender, from_header(`Example Shop <${ORIGINAL}>`)],
    name: "Example Shop",
    email: ORIGINAL,
  },
  {
    label: "a custom domain with a plus-tagged From",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    headers: [original_sender, from_header(`Example Shop <${ORIGINAL}>`)],
    name: "Example Shop",
    email: ORIGINAL,
  },
  {
    label: "a custom domain that only keeps the original From header",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    headers: [from_header(`Example Shop <${ORIGINAL}>`)],
    name: "Example Shop",
    email: ORIGINAL,
  },
  {
    label: "a custom domain with a separate original reply address",
    from: { name: "", email: "box@relay.test" },
    headers: [
      { name: "Reply-To", value: "box+desk=shop.example@relay.test" },
      original_sender,
      from_header(`Example Shop <${ORIGINAL}>`),
      {
        name: "X-AnonAddy-Original-Reply-To-Header",
        value: "desk@shop.example",
      },
    ],
    name: "Example Shop",
    email: ORIGINAL,
  },
  {
    label: "an encoded display name",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    headers: [
      original_sender,
      from_header(`=?utf-8?B?Q2Fmw6kgRXhhbXBsZQ==?= <${ORIGINAL}>`),
    ],
    name: "Café Example",
    email: ORIGINAL,
  },
  {
    label: "an original sender with no display name",
    from: { name: "", email: "box+order-news=shop.example@relay.test" },
    headers: [original_sender, from_header(ORIGINAL)],
    name: "order-news",
    email: ORIGINAL,
  },
  {
    label: "a second forwarding provider",
    from: { name: "", email: "reverse_abc@simplelogin.co" },
    headers: [
      {
        name: "X-SimpleLogin-Original-From",
        value: `Example Shop <${ORIGINAL}>`,
      },
    ],
    name: "Example Shop",
    email: ORIGINAL,
  },
  {
    label: "mail that was not forwarded",
    from: { name: "Example Shop", email: ORIGINAL },
    headers: [],
    name: "Example Shop",
    email: ORIGINAL,
  },
];

function envelope(shape: Shape) {
  return {
    subject: "Your parcel",
    body_text: "Your parcel is on its way.",
    from: shape.from,
    to: [{ name: "Me", email: USER }],
    cc: [],
    bcc: [],
    sent_at: "2026-08-01T10:00:00Z",
    raw_headers: shape.headers,
  } as DecryptedEnvelope;
}

describe.each(shapes)("sender name for $label", (shape) => {
  const expected = { name: shape.name, email: shape.email };

  beforeEach(() => {
    clear_list_decrypt_cache();
  });

  it("is used on arrival and on a cached rebuild", async () => {
    const source = envelope(shape);

    expect(displayed_sender(mail_to_email(item, source, null, FORMAT))).toEqual(
      expected,
    );

    await decrypt_list_item_cached(item, USER, async () => ({
      envelope: source,
      metadata: null,
    }));
    const hit = await decrypt_list_item_cached(item, USER, async () => {
      throw new Error("should be a cache hit");
    });

    expect(
      displayed_sender(
        mail_to_email(item, hit.envelope, hit.metadata, FORMAT, {
          body_summary: hit.body_summary,
        }),
      ),
    ).toEqual(expected);
  });

  it("is used when the message is open", () => {
    const message = build_single_thread_message(
      item,
      envelope(shape),
      "Your parcel is on its way.",
      undefined,
      null,
    );

    expect(displayed_sender(message)).toEqual(expected);
  });

  it("is used on search results", () => {
    const result = to_search_result(
      item,
      slim_envelope_for_index(envelope(shape)),
      null,
      ((key: string) => key) as never,
    );

    expect([result.sender_name, result.sender_email]).toEqual([
      shape.name,
      shape.email,
    ]);
  });

  it("is used on snoozed rows", () => {
    const row = snoozed_row(item, envelope(shape), null, FORMAT, "-", "?");

    expect(displayed_sender(row)).toEqual(expected);
  });

  it("is used on notifications and tab previews", () => {
    expect(envelope_display_sender(envelope(shape), item)).toEqual(expected);
  });
});
