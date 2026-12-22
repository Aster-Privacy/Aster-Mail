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

import {
  MAX_SUBJECT_LENGTH,
  build_reply_subject,
  clamp_subject,
  resolve_subject_override,
  restore_subject_override,
  strip_reply_prefix,
  with_sendable_subject,
} from "./reply_subject";

describe("clamp_subject", () => {
  it("keeps a subject within the limit", () => {
    expect(clamp_subject("Hello")).toBe("Hello");
  });

  it("cuts a long subject to the limit", () => {
    const long = "word ".repeat(400);

    expect(Array.from(clamp_subject(long)).length).toBeLessThanOrEqual(
      MAX_SUBJECT_LENGTH,
    );
  });

  it("never splits an emoji", () => {
    const clamped = clamp_subject("\u{1F600}".repeat(MAX_SUBJECT_LENGTH + 5));

    expect(Array.from(clamped).length).toBe(MAX_SUBJECT_LENGTH);
    expect(clamped.endsWith("\u{1F600}")).toBe(true);
  });
});

describe("build_reply_subject on a long subject", () => {
  it("keeps the reply prefix and stays within the limit", () => {
    const original = "a".repeat(MAX_SUBJECT_LENGTH);
    const reply = build_reply_subject(original, "Re:");

    expect(reply.startsWith("Re: aaa")).toBe(true);
    expect(Array.from(reply).length).toBe(MAX_SUBJECT_LENGTH);
  });
});

describe("build_reply_subject", () => {
  it("prefixes a plain subject", () => {
    expect(build_reply_subject("Hello", "Re:")).toBe("Re: Hello");
  });

  it("does not double-prefix an existing reply", () => {
    expect(build_reply_subject("Re: Hello", "Re:")).toBe("Re: Hello");
  });

  it("collapses repeated prefixes", () => {
    expect(build_reply_subject("Re: Re: Hello", "Re:")).toBe("Re: Hello");
  });

  it("is case insensitive when detecting an existing prefix", () => {
    expect(build_reply_subject("re: hello", "Re:")).toBe("Re: hello");
  });

  it("returns empty for an empty subject instead of a bare prefix", () => {
    expect(build_reply_subject("", "Re:")).toBe("");
  });

  it("returns empty for a whitespace-only subject", () => {
    expect(build_reply_subject("   ", "Re:")).toBe("");
  });

  it("returns empty when the subject is only a reply prefix", () => {
    expect(build_reply_subject("Re:", "Re:")).toBe("");
    expect(build_reply_subject("Re: Re:", "Re:")).toBe("");
  });

  it("handles null and undefined", () => {
    expect(build_reply_subject(null, "Re:")).toBe("");
    expect(build_reply_subject(undefined, "Re:")).toBe("");
  });

  it("strips a localized prefix and re-applies it", () => {
    expect(build_reply_subject("Sv: Hei", "Sv:")).toBe("Sv: Hei");
  });

  it("strips a stray Re: even with a localized prefix configured", () => {
    expect(build_reply_subject("Re: Hei", "Sv:")).toBe("Sv: Hei");
  });
});

describe("build_reply_subject without a prefix", () => {
  it("leaves the original subject untouched", () => {
    expect(build_reply_subject("Hello", "")).toBe("Hello");
  });

  it("keeps a prefix that the sender already wrote", () => {
    expect(build_reply_subject("Re: Hello", "")).toBe("Re: Hello");
  });

  it("returns empty for an empty subject", () => {
    expect(build_reply_subject("   ", "")).toBe("");
  });
});

describe("strip_reply_prefix", () => {
  it("removes the prefix and trims", () => {
    expect(strip_reply_prefix("Re:  Hello ", "Re:")).toBe("Hello");
  });

  it("returns empty for a bare prefix", () => {
    expect(strip_reply_prefix("Re:", "Re:")).toBe("");
  });
});

describe("strip_reply_prefix without a prefix", () => {
  it("only trims", () => {
    expect(strip_reply_prefix("  Re: Hello ", "")).toBe("Re: Hello");
  });
});

describe("subjects with folded header line breaks", () => {
  const folded = "Your review of example.com\r\n\tneeds attention";

  it("builds a one-line reply subject from a folded original", () => {
    expect(build_reply_subject(folded, "Re:")).toBe(
      "Re: Your review of example.com needs attention",
    );
  });

  it("replaces each run of control characters with one space", () => {
    expect(clamp_subject("Re: a\tb\nc\u0085d\u0001e  f\n")).toBe(
      "Re: a b c d e  f",
    );
  });

  it("cleans the subject of an outgoing message before it is sent", () => {
    const email = { subject: `Re: ${folded}`, body: "hello" };

    expect(with_sendable_subject(email)).toEqual({
      subject: "Re: Your review of example.com needs attention",
      body: "hello",
    });
  });

  it("leaves a clean outgoing message untouched", () => {
    const email = { subject: "Re: Hello", body: "hello" };

    expect(with_sendable_subject(email)).toBe(email);
  });
});

describe("reply prefixes from other languages", () => {
  it.each([
    "Aw: Hello",
    "AW: Re: Hello",
    "Antw: Hello",
    "Sv: Hello",
    "Odp: Hello",
    "Rép. : Hello",
    "RÉP : Hello",
    "رد: Hello",
    "回复：Hello",
    "回覆: Hello",
    "Re： Hello",
  ])("does not stack a second prefix on %s", (subject) => {
    expect(build_reply_subject(subject, "Re:")).toBe("Re: Hello");
    expect(build_reply_subject(subject, "Rép. :")).toBe("Rép. : Hello");
  });

  it.each(["Report: Hello", "Reply: Hello", "Sven: Hello", "YT: my video"])(
    "keeps ordinary words in %s",
    (subject) => {
      expect(build_reply_subject(subject, "Re:")).toBe(`Re: ${subject}`);
    },
  );
});

describe("resolve_subject_override", () => {
  it("is empty until the subject differs from the default", () => {
    expect(resolve_subject_override(null, "Re: Hello")).toBeNull();
    expect(resolve_subject_override("Re: Hello ", "Re: Hello")).toBeNull();
  });

  it("keeps a removed prefix and a cleared subject", () => {
    expect(resolve_subject_override("Hello", "Re: Hello")).toBe("Hello");
    expect(resolve_subject_override("", "Re: Hello")).toBe("");
  });

  it("folds line breaks and control characters and limits the length", () => {
    expect(
      resolve_subject_override("New\r\nBcc: x@example.com\u0000", "Re: Hello"),
    ).toBe("New Bcc: x@example.com");
    expect(
      resolve_subject_override("a".repeat(1200), "Re: Hello"),
    ).toHaveLength(998);
  });
});

describe("restore_subject_override", () => {
  it("treats the default subject in any language as untouched", () => {
    expect(restore_subject_override("Re: Hello", "Hello", "Re:")).toBeNull();
    expect(restore_subject_override("Aw: Hello", "Hello", "Re:")).toBeNull();
    expect(
      restore_subject_override("Re: Aw: Hello", "Aw: Hello", "Re:"),
    ).toBeNull();
    expect(restore_subject_override(undefined, "Hello", "Re:")).toBeNull();
  });

  it("does not put the prefix back on a saved subject without one", () => {
    expect(restore_subject_override("Hello", "Hello", "Re:")).toBe("Hello");
    expect(restore_subject_override("", "Hello", "Re:")).toBe("");
    expect(restore_subject_override("Re: Lunch", "Hello", "Re:")).toBe(
      "Re: Lunch",
    );
  });
});
