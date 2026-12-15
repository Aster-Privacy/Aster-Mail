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

import { build_import_collection } from "./import_collection";
import { split_supported_files } from "./file_collection";
import {
  build_import_report_csv,
  create_import_outcomes,
  store_result_outcomes,
} from "./import_report";

function eml(n: number, from = true): string {
  return (
    (from ? `From: Sender ${n} <s${n}@example.com>\r\n` : "") +
    `To: user@example.com\r\n` +
    `Subject: Message ${n}\r\n` +
    `Message-ID: <m${n}@example.com>\r\n` +
    `\r\n` +
    `Body ${n}\r\n`
  );
}

function mbox_message(n: number, from = true): string {
  return (
    `From s${n}@example.com Mon Jan 01 00:00:00 2026\n` +
    (from ? `From: Sender ${n} <s${n}@example.com>\n` : "") +
    `To: user@example.com\n` +
    `Subject: Mbox ${n}\n` +
    `Message-ID: <mbox${n}@example.com>\n` +
    `\n` +
    `body ${n}\n`
  );
}

function file_of(content: string | Uint8Array, name: string): File {
  return new File(
    [typeof content === "string" ? new TextEncoder().encode(content) : content],
    name,
  );
}

function with_bom(text: string): Uint8Array {
  const body = new TextEncoder().encode(text);
  const out = new Uint8Array(body.length + 3);

  out.set([0xef, 0xbb, 0xbf]);
  out.set(body, 3);

  return out;
}

describe("import accounting", () => {
  it("accounts for every selected file and message", async () => {
    const files = [
      file_of(eml(1), "one.eml"),
      file_of(with_bom(eml(2)), "two.eml"),
      file_of(eml(3, false), "no_sender.eml"),
      file_of("", "empty.eml"),
      file_of("just some notes", "notes.txt"),
      file_of(
        mbox_message(1) + mbox_message(2, false) + mbox_message(3),
        "archive.mbox",
      ),
    ];

    const collection = await build_import_collection(files);
    const accounted = new Set([
      ...collection.sources.map((source) => source.file_name),
      ...collection.skipped.map((entry) => entry.file_name),
    ]);

    for (const file of files) {
      expect(accounted.has(file.name)).toBe(true);
    }

    expect(collection.sources).toHaveLength(collection.summaries.length);
    expect(collection.sources.map((source) => source.file_name)).toEqual(
      expect.arrayContaining(["one.eml", "two.eml"]),
    );
    expect(collection.skipped).toEqual(
      expect.arrayContaining([
        { file_name: "no_sender.eml", reason: "missing_sender" },
        {
          file_name: "archive.mbox",
          message_number: 2,
          reason: "missing_sender",
        },
      ]),
    );
    expect(
      collection.sources
        .filter((source) => source.file_name === "archive.mbox")
        .map((source) => source.message_number),
    ).toEqual([1, 3]);
    expect(
      collection.skipped.find((entry) => entry.file_name === "empty.eml")
        ?.reason,
    ).toBeDefined();
    expect(
      collection.skipped.find((entry) => entry.file_name === "notes.txt")
        ?.reason,
    ).toBeDefined();
  });

  it("lists files a folder pick cannot import", () => {
    const { supported, unsupported } = split_supported_files([
      file_of(eml(1), "a.eml"),
      file_of("x", "photo.png"),
      file_of("x", "message"),
    ]);

    expect(supported.map((file) => file.name)).toEqual(["a.eml", "message"]);
    expect(unsupported.map((file) => file.name)).toEqual(["photo.png"]);
  });

  it("gives every email in a batch an outcome", () => {
    expect(
      store_result_outcomes(3, {
        stored_count: 1,
        duplicate_count: 1,
        skipped_quota_count: 0,
        too_large_count: 0,
        results: ["stored", "duplicate", "rejected"],
      }),
    ).toEqual(["imported", "duplicate", "server_rejected"]);
    expect(
      store_result_outcomes(2, {
        stored_count: 2,
        duplicate_count: 0,
        skipped_quota_count: 0,
      }),
    ).toEqual(["imported", "imported"]);
    expect(
      store_result_outcomes(2, {
        stored_count: 1,
        duplicate_count: 0,
        skipped_quota_count: 0,
      }),
    ).toEqual(["unconfirmed", "unconfirmed"]);
  });

  it("reports every email that was not imported", () => {
    const outcomes = create_import_outcomes([
      { file_name: "a.eml" },
      { file_name: "b.mbox", message_number: 1 },
      { file_name: "b.mbox", message_number: 2 },
    ]);

    outcomes.record(0, "imported");
    outcomes.record(2, "duplicate");
    outcomes.fill_missing([0, 1, 2], "upload_failed");

    expect(outcomes.skipped_entries()).toEqual([
      { file_name: "b.mbox", message_number: 1, reason: "upload_failed" },
      { file_name: "b.mbox", message_number: 2, reason: "duplicate" },
    ]);
  });

  it("writes the report as CSV", () => {
    const csv = build_import_report_csv(
      [
        { file_name: 'a, "b".eml', reason: "too_large" },
        { file_name: "=c.mbox", message_number: 4, reason: "missing_sender" },
      ],
      {
        file: "File",
        message: "Message",
        reason: "Reason",
        reason_text: (reason) => reason,
      },
    );

    expect(csv).toBe(
      'File,Message,Reason\r\n"a, ""b"".eml",,too_large\r\n\'=c.mbox,4,missing_sender\r\n',
    );
  });
});
