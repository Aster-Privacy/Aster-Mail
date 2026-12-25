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
import { describe, it, expect } from "vitest";

import { DraftDecryptionError, normalize_draft_content } from "./multi_drafts";

describe("normalize_draft_content", () => {
  it("reads a draft written by the web client", () => {
    const content = normalize_draft_content({
      to_recipients: ["ada@astermail.org"],
      cc_recipients: [],
      bcc_recipients: [],
      subject: "Hello",
      message: "<p>Hi</p>",
      from_email: "alias@astermail.org",
    });

    expect(content.to_recipients).toEqual(["ada@astermail.org"]);
    expect(content.message).toBe("<p>Hi</p>");
    expect(content.from_email).toBe("alias@astermail.org");
  });

  it("reads a draft written by the mobile clients", () => {
    const content = normalize_draft_content({
      subject: "Hello",
      body_text: "",
      body_html: "<p>Hi</p>",
      from: { name: "Ada", email: "alias@astermail.org" },
      to: [{ name: "", email: "ada@astermail.org" }],
      cc: [{ name: "", email: "grace@astermail.org" }],
      sent_at: "2026-08-23T00:00:00Z",
    });

    expect(content.to_recipients).toEqual(["ada@astermail.org"]);
    expect(content.cc_recipients).toEqual(["grace@astermail.org"]);
    expect(content.message).toBe("<p>Hi</p>");
    expect(content.from_email).toBe("alias@astermail.org");
  });

  it("reads a draft whose recipients are plain strings", () => {
    const content = normalize_draft_content({
      subject: "",
      to: ["ada@astermail.org", ""],
      body_text: "plain",
    });

    expect(content.to_recipients).toEqual(["ada@astermail.org"]);
    expect(content.message).toBe("plain");
    expect(content.from_email).toBeUndefined();
  });

  it("reads a draft with some fields missing", () => {
    const content = normalize_draft_content({ subject: "Hello" });

    expect(content.subject).toBe("Hello");
    expect(content.to_recipients).toEqual([]);
    expect(content.message).toBe("");
    expect(content.attachments).toBeUndefined();
  });

  it("reads a draft whose attachments are null", () => {
    const content = normalize_draft_content({
      message: "body",
      attachments: null,
    });

    expect(content.message).toBe("body");
    expect(content.attachments).toBeUndefined();
  });

  it("reads a draft that holds an empty file", () => {
    const empty_file = {
      id: "a1",
      name: "empty.txt",
      size: "0 B",
      size_bytes: 0,
      mime_type: "text/plain",
      data_base64: "",
    };

    expect(
      normalize_draft_content({ message: "body", attachments: [empty_file] })
        .attachments,
    ).toEqual([empty_file]);
  });

  it.each([
    ["null", null],
    ["a string", "text"],
    ["an array", [{ subject: "Hello" }]],
    ["an empty object", {}],
    ["an object with no known field", { unknown_field: "value" }],
  ])("does not turn %s into an empty draft", (_label, parsed) => {
    expect(() => normalize_draft_content(parsed)).toThrow(DraftDecryptionError);
  });

  it.each([
    ["not a list", { 0: { data_base64: "AAAA" } }],
    ["a list with an empty entry", [null]],
    ["a list with an entry that has no data", [{ id: "a1", name: "a.txt" }]],
    ["a list with an entry whose data is not text", [{ data_base64: 5 }]],
  ])("does not drop attachments that are %s", (_label, attachments) => {
    expect(() =>
      normalize_draft_content({ message: "body", attachments }),
    ).toThrow(DraftDecryptionError);
  });
});
