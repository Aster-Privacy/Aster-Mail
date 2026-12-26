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
import { spawnSync } from "node:child_process";
import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, dirname, join } from "node:path";

import { describe, it, expect } from "vitest";

const root = process.cwd();
const release_cert =
  "88b0a8a6fb94ee73a454a0f92732bd408e92e51ec1e9556744e5f00556100977";

interface SignTarget {
  workflow: string;
  step: string;
  bundle: string;
}

const sign_targets: SignTarget[] = [
  {
    workflow: ".github/workflows/release.yml",
    step: "Sign every updater bundle with the current and the next updater key",
    bundle: "bundles/linux-x64/app.AppImage",
  },
  {
    workflow: ".github/workflows/linux_arm_appimage.yml",
    step: "Sign the AppImage with the current and the next updater key",
    bundle: "bundle/Aster-Mail-aarch64.AppImage",
  },
];

const FAKE_SIGNER = `
const fs = require("fs");
const args = process.argv.slice(2);
const at = args.indexOf("--app-version");
const version = at < 0 ? "" : args[at + 1];
const file = args[args.length - 1];
const trailer = version && !process.env.DROP_VERSION ? "\\tversion:" + version : "";
const text = "untrusted comment: test\\nAAAA\\ntrusted comment: timestamp:1\\tfile:x" + trailer + "\\nBBBB\\n";
fs.writeFileSync(file + ".sig", Buffer.from(text).toString("base64"));
`;

const FAKE_GH = `#!/usr/bin/env bash
case "$1 $2" in
  "release download")
    while [ "$1" != --dir ]; do shift; done
    printf apk > "$2/Aster-Mail.apk"
    ;;
  "release upload")
    [ -n "\${FAIL_UPLOAD:-}" ] && exit 1
    cp "$4" "$UPLOADED/"
    ;;
  "release view")
    cat "$APK_SECTION"
    ;;
esac
exit 0
`;

function read(name: string): string {
  return readFileSync(join(root, name), "utf8").replace(/\r\n/g, "\n");
}

function run_block(workflow: string, step: string): string {
  const lines = read(workflow).split("\n");
  const named = lines.findIndex((line) => line.trim() === `- name: ${step}`);

  if (named < 0) throw new Error(`${workflow} has no step named ${step}`);
  const start = lines.findIndex(
    (line, i) => i > named && line.trim() === "run: |",
  );
  const body: string[] = [];

  for (const line of lines.slice(start + 1)) {
    if (line.trim() !== "" && !line.startsWith("          ")) break;
    body.push(line.slice(10));
  }

  return body.join("\n");
}

function sign(target: SignTarget, env: Record<string, string>) {
  const dir = mkdtempSync(join(tmpdir(), "aster_release_signing_"));

  try {
    const cli = join(
      dir,
      "temp",
      "signer",
      "node_modules",
      "@tauri-apps",
      "cli",
    );

    mkdirSync(cli, { recursive: true });
    writeFileSync(join(cli, "tauri.js"), FAKE_SIGNER);
    mkdirSync(dirname(join(dir, target.bundle)), { recursive: true });
    writeFileSync(join(dir, target.bundle), "bundle");
    const result = spawnSync(
      "bash",
      ["-c", run_block(target.workflow, target.step)],
      {
        cwd: dir,
        encoding: "utf8",
        env: {
          ...process.env,
          RUNNER_TEMP: join(dir, "temp"),
          GITHUB_OUTPUT: join(dir, "output"),
          UPDATER_KEY_V1: "one",
          UPDATER_KEY_V1_PASSWORD: "",
          UPDATER_KEY_V2: "two",
          UPDATER_KEY_V2_PASSWORD: "",
          RELEASE_VERSION: "9.9.9",
          ...env,
        },
      },
    );

    return {
      status: result.status,
      output: `${result.stdout}${result.stderr}`,
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function verify_apk(cert: string, env: Record<string, string> = {}) {
  const dir = mkdtempSync(join(tmpdir(), "aster_apk_checksum_"));

  try {
    const bin = join(dir, "bin");
    const uploaded = join(dir, "uploaded");

    mkdirSync(bin);
    mkdirSync(uploaded);
    writeFileSync(join(bin, "gh"), FAKE_GH);
    writeFileSync(
      join(bin, "apksigner"),
      `#!/usr/bin/env bash\necho "Signer #1 certificate SHA-256 digest: ${cert}"\n`,
    );
    chmodSync(join(bin, "gh"), 0o755);
    chmodSync(join(bin, "apksigner"), 0o755);
    const result = spawnSync(
      "bash",
      ["scripts/ensure_apk_verification.sh", "v9.9.9", "example/mail"],
      {
        cwd: root,
        encoding: "utf8",
        env: {
          ...process.env,
          PATH: `${bin}${delimiter}${process.env.PATH ?? ""}`,
          ANDROID_HOME: "",
          UPLOADED: uploaded,
          APK_SECTION: join(root, "scripts", "apk_verification.md"),
          ...env,
        },
      },
    );

    return {
      status: result.status,
      output: `${result.stdout}${result.stderr}`,
      files: readdirSync(uploaded).map((name) => [
        name,
        readFileSync(join(uploaded, name), "utf8"),
      ]),
    };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const on_linux = process.platform !== "win32";

describe("release signing", () => {
  for (const target of sign_targets) {
    it.runIf(on_linux)(
      `${target.workflow} signs with the release version`,
      () => {
        const run = sign(target, {});

        expect(run.status, run.output).toBe(0);
      },
    );

    it.runIf(on_linux)(`${target.workflow} needs a release version`, () => {
      const run = sign(target, { RELEASE_VERSION: "" });

      expect(run.status).not.toBe(0);
      expect(run.output).toContain("::error::the release version is not set");
    });

    it.runIf(on_linux)(`${target.workflow} checks the signed version`, () => {
      const run = sign(target, { DROP_VERSION: "1" });

      expect(run.status).not.toBe(0);
      expect(run.output).toContain("does not name version 9.9.9");
    });

    it(`${target.workflow} takes the version from the version step`, () => {
      const text = read(target.workflow);

      expect(text).toMatch(
        /RELEASE_VERSION: \$\{\{ needs\.\w+\.outputs\.version \}\}/,
      );
      expect(text).toContain("version: ${{ steps.version.outputs.version }}");
    });
  }

  it("every signing command names the app version", () => {
    const workflows = readdirSync(join(root, ".github", "workflows")).map(
      (name) => `.github/workflows/${name}`,
    );
    const commands = [...workflows, "updates/README.md"].flatMap(
      (name) => read(name).match(/signer sign .*/g) ?? [],
    );

    expect(commands.length).toBeGreaterThanOrEqual(5);
    for (const command of commands) {
      expect(command).toContain("signer sign --app-version ");
    }
  });

  it("the update manifest names the release being built", () => {
    expect(read(".github/workflows/release.yml")).toMatch(
      /const manifest = \{\n\s+version: v,\n/,
    );
  });
});

describe("Android build and download checks", () => {
  it("pins the Gradle distribution hash", () => {
    expect(read("android/gradle/wrapper/gradle-wrapper.properties")).toMatch(
      /^distributionSha256Sum=[0-9a-f]{64}$/m,
    );
  });

  it.runIf(on_linux)("publishes a checksum for a correctly signed APK", () => {
    const run = verify_apk(release_cert);

    expect(run.status, run.output).toBe(0);
    expect(run.files).toEqual([
      [
        "Aster-Mail.apk.sha256",
        expect.stringMatching(/^[0-9a-f]{64} {2}Aster-Mail\.apk\n$/),
      ],
    ]);
  });

  it.runIf(on_linux)("publishes no checksum for another certificate", () => {
    const run = verify_apk("0".repeat(64));

    expect(run.status).not.toBe(0);
    expect(run.files).toEqual([]);
  });

  it.runIf(on_linux)("reports a checksum that could not be uploaded", () => {
    const run = verify_apk(release_cert, { FAIL_UPLOAD: "1" });

    expect(run.status).not.toBe(0);
    expect(run.output).toContain("could not upload Aster-Mail.apk.sha256");
  });
});
