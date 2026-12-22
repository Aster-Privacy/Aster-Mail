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
import type { EmailTranslationControl } from "./use_email_translation";

import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";

const engine = vi.hoisted(() => ({
  translate_message_body: vi.fn(async () => ({ translated: true, swapped: 1 })),
  translate_plain_text: vi.fn(async () => "Translated subject"),
  pending_download_bytes: vi.fn(async () => 0),
  available_source_languages: vi.fn(async () => []),
}));

vi.mock("@/services/translation/load_translate_document", () => ({
  load_translate_document: () => Promise.resolve(engine),
}));

const settings = vi.hoisted(() => ({
  preferences: {
    translate_incoming: "off",
    translate_languages: [] as string[],
    translate_never_languages: [] as string[],
  },
}));

vi.mock("@/contexts/preferences_context", () => ({
  use_preferences: () => settings,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key, language: "en" }),
}));

vi.mock("@/provider", () => ({
  use_should_reduce_motion: () => true,
}));

const { use_email_translation } = await import("./use_email_translation");
const { clear_translation_requests, request_translation } =
  await import("@/components/email/translation_request_store");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const MESSAGE_ID = "message_1";
const SHORT_GERMAN = "Danke, bis morgen.";

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let control: EmailTranslationControl;

function Message({ translatable }: { translatable: boolean }): null {
  control = use_email_translation({
    account_id: "account_1",
    email_id: MESSAGE_ID,
    subject: "Treffen",
    translatable,
  });

  return null;
}

async function render_message(translatable = true): Promise<void> {
  await act(async () => {
    root!.render(<Message translatable={translatable} />);
  });
}

async function open_body(): Promise<HTMLElement> {
  const body = document.createElement("div");

  body.textContent = SHORT_GERMAN;
  await act(async () => {
    control.on_document_ready(body, () => {});
  });

  return body;
}

async function request(language: "de" | "nl"): Promise<void> {
  await act(async () => request_translation(MESSAGE_ID, language));
}

beforeEach(() => {
  clear_translation_requests();
  vi.clearAllMocks();
  localStorage.clear();
  settings.preferences = {
    translate_incoming: "off",
    translate_languages: [],
    translate_never_languages: [],
  };
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => {
    root?.unmount();
  });
  container?.remove();
  root = null;
  container = null;
});

describe("use_email_translation with a chosen language", () => {
  it("translates a short message from the chosen language", async () => {
    await render_message();
    await open_body();
    expect(control.status).toBe("idle");

    await request("de");

    expect(control.status).toBe("translated");
    expect(control.source_language).toBe("de");
    expect(engine.translate_message_body).toHaveBeenCalledWith(
      expect.objectContaining({ from: "de", to: "en" }),
    );
  });

  it("starts when the body appears after the request", async () => {
    await render_message();
    await request("de");
    expect(engine.translate_message_body).not.toHaveBeenCalled();

    await open_body();

    expect(control.status).toBe("translated");
  });

  it("keeps the translation when preferences or checks change", async () => {
    await render_message();
    await open_body();
    await request("de");

    settings.preferences = {
      ...settings.preferences,
      translate_never_languages: ["de"],
    };
    await render_message(false);

    expect(control.status).toBe("translated");
    expect(control.source_language).toBe("de");
  });

  it("drops the choice when the message closes", async () => {
    await render_message();
    await open_body();
    await request("de");
    expect(control.status).toBe("translated");

    await act(async () => root!.render(null));
    await render_message();
    await open_body();

    expect(control.status).toBe("idle");
    expect(engine.translate_message_body).toHaveBeenCalledTimes(1);
  });

  it("drops a choice that never reached a body", async () => {
    await render_message();
    await request("de");

    await act(async () => root!.render(null));
    await render_message();
    await open_body();

    expect(control.status).toBe("idle");
    expect(engine.translate_message_body).not.toHaveBeenCalled();
  });

  it("translates again when another language is chosen", async () => {
    await render_message();
    await open_body();
    await request("nl");
    await request("de");

    expect(control.status).toBe("translated");
    expect(control.source_language).toBe("de");
    expect(engine.translate_message_body).toHaveBeenLastCalledWith(
      expect.objectContaining({ from: "de" }),
    );
  });

  it("shows the download size before fetching a language", async () => {
    engine.pending_download_bytes.mockResolvedValueOnce(2048);
    await render_message();
    await open_body();
    await request("de");

    expect(control.status).toBe("offer");
    expect(control.download_bytes).toBe(2048);
    expect(engine.translate_message_body).not.toHaveBeenCalled();

    await act(async () => control.translate());

    expect(control.status).toBe("translated");
  });
});
