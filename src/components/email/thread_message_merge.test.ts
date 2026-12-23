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
import type { DecryptedThreadMessage } from "@/types/thread";

import { describe, expect, it } from "vitest";

import {
  carry_local_reply_bodies,
  has_readable_body,
  include_opened_message,
  keep_readable_bodies,
  merge_loaded_thread,
} from "./thread_message_merge";

import { RATCHET_UNDECRYPTABLE_SENTINEL } from "@/utils/email_crypto";

function message(
  id: string,
  timestamp: string,
  body: string,
  html_content?: string,
): DecryptedThreadMessage {
  return {
    id,
    item_type: "received",
    sender_name: "Sender",
    sender_email: "sender@example.com",
    subject: "Subject",
    body,
    html_content,
    timestamp,
    is_read: false,
    is_starred: false,
    is_deleted: false,
    is_external: true,
  } as DecryptedThreadMessage;
}

describe("has_readable_body", () => {
  it("rejects empty, whitespace, and undecryptable bodies", () => {
    expect(has_readable_body(message("a", "2026-10-01", ""))).toBe(false);
    expect(has_readable_body(message("a", "2026-10-01", "  \n"))).toBe(false);
    expect(
      has_readable_body(
        message("a", "2026-10-01", RATCHET_UNDECRYPTABLE_SENTINEL),
      ),
    ).toBe(false);
  });

  it("accepts text or html content", () => {
    expect(has_readable_body(message("a", "2026-10-01", "Hello"))).toBe(true);
    expect(
      has_readable_body(message("a", "2026-10-01", "", "<p>Hello</p>")),
    ).toBe(true);
  });
});

describe("include_opened_message", () => {
  const older = message("old", "2026-10-01T08:00:00Z", "Earlier");
  const opened = message("new", "2026-10-02T08:00:00Z", "New mail");

  it("adds the opened message when the thread list predates it", () => {
    const result = include_opened_message([older], opened);

    expect(result.map((m) => m.id)).toEqual(["old", "new"]);
  });

  it("falls back to the opened message when the thread is empty", () => {
    expect(include_opened_message([], opened)).toEqual([opened]);
  });

  it("fills an empty thread copy with the opened message body", () => {
    const blank_copy = message("new", "2026-10-02T08:00:00Z", "");
    const result = include_opened_message([older, blank_copy], opened);

    expect(result[1].body).toBe("New mail");
  });

  it("keeps a readable thread copy as is", () => {
    const list = [older, message("new", "2026-10-02T08:00:00Z", "Server")];

    expect(include_opened_message(list, opened)).toBe(list);
  });
});

describe("keep_readable_bodies", () => {
  it("keeps the earlier body when a refresh returns an empty one", () => {
    const previous = [message("a", "2026-10-01", "Body", "<p>Body</p>")];
    const incoming = [message("a", "2026-10-01", "")];
    const result = keep_readable_bodies(previous, incoming);

    expect(result[0].body).toBe("Body");
    expect(result[0].html_content).toBe("<p>Body</p>");
  });

  it("takes the refreshed body when it is readable", () => {
    const incoming = [message("a", "2026-10-01", "Updated")];

    expect(
      keep_readable_bodies([message("a", "2026-10-01", "Body")], incoming),
    ).toBe(incoming);
  });
});

function sent(
  id: string,
  timestamp: string,
  body: string,
): DecryptedThreadMessage {
  return {
    ...message(id, timestamp, body),
    item_type: "sent",
    is_external: false,
  };
}

function local_reply(id: string, timestamp: string, body: string) {
  return { ...sent(id, timestamp, body), html_content: body, is_sending: true };
}

describe("carry_local_reply_bodies", () => {
  it("fills an arriving sent copy that has no readable body yet", () => {
    const server = [
      message("a", "2026-10-01", "Hi"),
      sent("s1", "2026-10-02", ""),
    ];
    const result = carry_local_reply_bodies(
      [local_reply("local-1", "2026-10-02", "<p>Reply</p>")],
      server,
      new Set(["a", "local-1"]),
    );

    expect(result[1].id).toBe("s1");
    expect(result[1].body).toBe("<p>Reply</p>");
    expect(result[1].html_content).toBe("<p>Reply</p>");
    expect(result[0]).toBe(server[0]);
  });

  it("keeps a sent copy that is already readable", () => {
    const server = [sent("s1", "2026-10-02", "<p>Server</p>")];

    expect(
      carry_local_reply_bodies(
        [local_reply("local-1", "2026-10-02", "<p>Reply</p>")],
        server,
        new Set(["local-1"]),
      ),
    ).toBe(server);
  });

  it("never fills a message that was already in the thread or was received", () => {
    const server = [
      sent("old", "2026-10-01", ""),
      message("r1", "2026-10-02", ""),
    ];

    expect(
      carry_local_reply_bodies(
        [local_reply("local-1", "2026-10-02", "<p>Reply</p>")],
        server,
        new Set(["old", "local-1"]),
      ),
    ).toBe(server);
  });

  const first = local_reply("local-1", "2026-10-02", "First");
  const second = local_reply("local-2", "2026-10-03", "Second");
  const local_ids = new Set(["local-1", "local-2"]);

  it("carries nothing when several replies have no known sent copy", () => {
    const both = [sent("s1", "2026-10-02", ""), sent("s2", "2026-10-03", "")];
    const one = [sent("s2", "2026-10-03", "")];

    expect(carry_local_reply_bodies([first, second], both, local_ids)).toBe(
      both,
    );
    expect(carry_local_reply_bodies([first, second], one, local_ids)).toBe(one);
  });

  it("carries nothing when one reply could match several arrivals", () => {
    const server = [sent("s1", "2026-10-02", ""), sent("s2", "2026-10-03", "")];

    expect(carry_local_reply_bodies([first], server, local_ids)).toBe(server);
  });

  it("gives each reply to its own sent copy whatever the order", () => {
    const sent_ids: Record<string, string> = {
      "local-1": "s1",
      "local-2": "s2",
    };
    const result = carry_local_reply_bodies(
      [first, second],
      [sent("s2", "2026-10-02", ""), sent("s1", "2026-10-03", "")],
      local_ids,
      (id) => sent_ids[id],
    );

    expect(result.map((m) => [m.id, m.body])).toEqual([
      ["s2", "Second"],
      ["s1", "First"],
    ]);
  });

  it("leaves an arrival alone when the reply was sent as another message", () => {
    const server = [sent("other", "2026-10-02", "")];

    expect(
      carry_local_reply_bodies([first], server, local_ids, () => "s1"),
    ).toBe(server);
  });
});

function unavailable(id: string, timestamp: string): DecryptedThreadMessage {
  return {
    ...message(id, timestamp, ""),
    sender_name: "Unknown",
    sender_email: "",
    payload_unavailable: true,
  };
}

describe("rows that could not be fetched on a refresh", () => {
  it("never replace a row that already shows its sender", () => {
    const previous = [message("a", "2026-10-01", "")];
    const [kept] = keep_readable_bodies(previous, [
      unavailable("a", "2026-10-02"),
    ]);

    expect(kept.sender_name).toBe("Sender");
    expect(kept.payload_unavailable).toBeUndefined();
    expect(kept.timestamp).toBe("2026-10-01");
  });

  it("replace a row that could not be opened so it is tried again", () => {
    const failed = {
      ...unavailable("a", "2026-10-01"),
      payload_unavailable: undefined,
      decrypt_failed: true,
    };
    const [kept] = keep_readable_bodies(
      [failed],
      [unavailable("a", "2026-10-01")],
    );

    expect(kept.payload_unavailable).toBe(true);
    expect(kept.decrypt_failed).toBeUndefined();
  });

  it("keep a loaded row without text when a later open fails", () => {
    const [kept] = keep_readable_bodies(
      [message("a", "2026-10-01", "")],
      [
        {
          ...unavailable("a", "2026-10-01"),
          payload_unavailable: undefined,
          decrypt_failed: true,
        },
      ],
    );

    expect(kept.sender_name).toBe("Sender");
    expect(kept.decrypt_failed).toBeUndefined();
  });

  it("give way to the opened message", () => {
    const [kept] = include_opened_message(
      [unavailable("a", "2026-10-02")],
      message("a", "2026-10-01", ""),
    );

    expect(kept.sender_name).toBe("Sender");
    expect(kept.payload_unavailable).toBeUndefined();
  });

  it("do not replace loaded rows during a reload", () => {
    const previous = [
      message("a", "2026-10-01", "One"),
      message("b", "2026-10-02", "Two"),
    ];
    const result = merge_loaded_thread(
      previous,
      [unavailable("a", "2026-10-01"), unavailable("b", "2026-10-02")],
      previous[1],
    );

    expect(result.map((m) => m.sender_name)).toEqual(["Sender", "Sender"]);
    expect(result.map((m) => m.body)).toEqual(["One", "Two"]);
  });

  it("keep the loaded thread when a reload returns nothing", () => {
    const previous = [
      message("a", "2026-10-01", "One"),
      message("b", "2026-10-02", "Two"),
    ];

    expect(merge_loaded_thread(previous, [], previous[1])).toEqual(previous);
  });
});
