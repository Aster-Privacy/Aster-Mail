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
import { beforeEach, describe, expect, it, vi } from "vitest";

import { register_bergamot_engine } from "./engine_bergamot";
import { load_engine, reset_engine_registry } from "./engine_registry";
import { reset_registry_cache } from "./model_source";

let online = false;

const registry = {
  fren: {
    model: { name: "fren/model.bin", size: 1, expectedSha256Hash: "00" },
  },
};

vi.mock("@/native/desktop_translation_assets", () => ({
  uses_native_translation_assets: () => true,
  fetch_translation_asset: async () => {
    if (!online) throw new Error("offline");

    return new TextEncoder().encode(JSON.stringify(registry)).buffer;
  },
}));

vi.mock("@/vendor/bergamot/translator.js", async (load_original) => {
  const original =
    await load_original<typeof import("@/vendor/bergamot/translator.js")>();

  class FakeBatchTranslator {
    constructor(
      _options: unknown,
      private readonly backing: {
        getModels: (pair: { from: string; to: string }) => Promise<unknown>;
      },
    ) {}

    async translate(request: { from: string; to: string; text: string }) {
      await this.backing.getModels(request);

      return { target: { text: `translated ${request.text}` } };
    }

    delete() {}
  }

  return { ...original, BatchTranslator: FakeBatchTranslator };
});

const signal = () => new AbortController().signal;

beforeEach(() => {
  online = false;
  reset_registry_cache();
  reset_engine_registry();
  register_bergamot_engine();
});

describe("translation after a failed model list load", () => {
  it("translates once the connection is back", async () => {
    const engine = await load_engine("bergamot");

    await expect(
      engine.translate(["bonjour"], "fr", "en", signal()),
    ).rejects.toThrow();

    online = true;

    await expect(
      engine.translate(["bonjour"], "fr", "en", signal()),
    ).resolves.toEqual(["translated bonjour"]);
  });
});
