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
import type { TranslationEngine } from "./engine_types";

import { beforeEach, describe, expect, it } from "vitest";

import {
  BERGAMOT_ENGINE_ID,
  register_bergamot_engine,
} from "./engine_bergamot";
import { register_engine, reset_engine_registry } from "./engine_registry";
import { translate_message_body } from "./translate_document";
import { clear_translation_cache } from "./translation_cache";

let translate_impl: (segments: string[]) => Promise<string[]>;

const fake_engine: TranslationEngine = {
  id: BERGAMOT_ENGINE_ID,
  is_available: async () => true,
  requires_download: async () => 0,
  prepare: async () => {},
  translate: async (segments) => translate_impl(segments),
  release: () => {},
};

function to_english(segment: string): string {
  return segment
    .trim()
    .replace(/Abre/g, "Open")
    .replace(/Escribe/g, "Type");
}

async function translate(html: string): Promise<HTMLElement> {
  const root = document.createElement("div");

  root.innerHTML = html;
  document.body.appendChild(root);

  await translate_message_body({
    root,
    account_id: "account",
    message_id: "message",
    from: "es",
    to: "en",
    signal: new AbortController().signal,
  });

  return root;
}

beforeEach(() => {
  document.body.innerHTML = "";
  clear_translation_cache();
  reset_engine_registry();
  register_bergamot_engine();
  register_engine(BERGAMOT_ENGINE_ID, async () => fake_engine);
  translate_impl = async (segments) => segments.map(to_english);
});

describe("partial translation", () => {
  it("keeps one failing sentence in the original and translates the rest", async () => {
    translate_impl = async (segments) => {
      if (segments.some((segment) => segment.includes("→"))) {
        throw new Error("engine failed");
      }

      return segments.map(to_english);
    };

    const root = await translate(
      "<ol><li>Abre la configuración de tu cuenta ahora.</li>" +
        "<li>Abre Ajustes → Seguridad → Cifrado.</li>" +
        "<li>Escribe el código que aparece en la pantalla.</li></ol>",
    );
    const items = Array.from(root.querySelectorAll("li")).map(
      (item) => item.textContent,
    );

    expect(items[0]).toContain("Open");
    expect(items[1]).toBe("Abre Ajustes → Seguridad → Cifrado.");
    expect(items[2]).toContain("Type");
  });

  it("translates a long message in batches the engine can finish", async () => {
    translate_impl = async (segments) => {
      if (segments.join("").length > 5000) throw new Error("timed out");

      return segments.map(to_english);
    };

    const paragraph = "<p>Abre la puerta de la casa grande por la mañana.</p>";
    const root = await translate(paragraph.repeat(700));
    const paragraphs = Array.from(root.querySelectorAll("p"));

    expect(
      paragraphs.every((item) => item.textContent?.startsWith("Open")),
    ).toBe(true);
  });

  it("keeps the line breaks between sentences of a plain text message", async () => {
    const root = await translate(
      "<div>Abre el enlace de la cuenta.\n\nEscribe el código de la pantalla.\n</div>",
    );

    expect(root.textContent).toBe(
      "Open el enlace de la cuenta.\n\nType el código de la pantalla.\n",
    );
  });
});
