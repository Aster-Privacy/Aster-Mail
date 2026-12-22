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
import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

import { build, loadConfigFromFile, type Plugin } from "vite";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { build_pst } from "./__fixtures__/pst_builder";

const run_file = promisify(execFile);

const LATE_CHUNK = /\/pst-extractor\/(?!.*PSTTableBC\.class)/;

const READER_SCRIPT = `
import { readFile } from "node:fs/promises";

const [entry, archive] = process.argv.slice(2);
const source = new File([new Uint8Array(await readFile(archive))], "mail.pst");
const print = console.log;

delete globalThis.Buffer;
delete globalThis.process;

const { build_import_collection } = await import(entry);
const collection = await build_import_collection([source]);
const emails = [];
const indices = new Set(collection.summaries.map((_, index) => index));

for await (const { email } of collection.load(indices, {
  attachment_content: true,
})) {
  emails.push({
    subject: email.subject,
    attachments: email.attachments.map((attachment) => [
      attachment.filename,
      new TextDecoder().decode(attachment.content),
    ]),
  });
}

print(JSON.stringify({
  emails,
  errors: collection.errors,
  node_globals: [typeof Buffer, typeof process],
}));
`;

function delay_library_chunks(delayed: string[]): Plugin {
  return {
    name: "delay_library_chunks",
    renderDynamicImport({ targetModuleId: target }) {
      if (!target || !LATE_CHUNK.test(target)) return null;
      delayed.push(target);

      return {
        left: "new Promise((done) => setTimeout(done, 500)).then(() => import(",
        right: "))",
      };
    },
  };
}

async function build_app_chunks(
  out_dir: string,
  delayed: string[],
): Promise<string> {
  const root = process.cwd();
  const app_config = await loadConfigFromFile(
    { command: "build", mode: "production" },
    path.join(root, "vite.config.ts"),
    root,
    "silent",
  );
  const result = await build({
    configFile: false,
    envFile: false,
    publicDir: false,
    logLevel: "silent",
    root,
    resolve: app_config?.config.resolve,
    define: app_config?.config.define,
    worker: { format: app_config?.config.worker?.format },
    plugins: [delay_library_chunks(delayed)],
    build: {
      outDir: out_dir,
      emptyOutDir: false,
      modulePreload: false,
      rollupOptions: {
        input: path.join(root, "src/services/import/import_collection.ts"),
        preserveEntrySignatures: "strict",
        output: {
          entryFileNames: "[name]-[hash].mjs",
          chunkFileNames: "[name]-[hash].mjs",
        },
      },
    },
  });
  const [bundle] = Array.isArray(result) ? result : [result];

  if (!("output" in bundle)) throw new Error("No output");

  return path.join(out_dir, bundle.output[0].fileName);
}

describe("pst import in built chunks", () => {
  let work_dir = "";

  beforeAll(async () => {
    work_dir = await fs.mkdtemp(path.join(os.tmpdir(), "pst_import_"));
  });

  afterAll(async () => {
    await fs.rm(work_dir, { recursive: true, force: true });
  });

  it("reads a message and its attachment when the table chunk is ready first", async () => {
    const delayed: string[] = [];
    const entry = await build_app_chunks(
      path.join(work_dir, "chunks"),
      delayed,
    );
    const archive = path.join(work_dir, "mail.pst");
    const script = path.join(work_dir, "read.mjs");

    await fs.writeFile(script, READER_SCRIPT);
    await fs.writeFile(
      archive,
      build_pst({
        name: "",
        folders: [
          {
            name: "Inbox",
            messages: [
              {
                subject: "Grüße",
                attachments: [
                  { long_name: "note.txt", content: Buffer.from("hello") },
                ],
              },
            ],
          },
        ],
      }),
    );

    const { stdout } = await run_file(process.execPath, [
      script,
      pathToFileURL(entry).href,
      archive,
    ]);

    expect(JSON.parse(stdout)).toEqual({
      emails: [{ subject: "Grüße", attachments: [["note.txt", "hello"]] }],
      errors: [],
      node_globals: ["undefined", "undefined"],
    });
    expect(delayed).toHaveLength(3);
  }, 120_000);
});
