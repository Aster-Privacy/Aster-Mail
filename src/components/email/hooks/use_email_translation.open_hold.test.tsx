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
    translate_incoming: "ask",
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
  use_should_reduce_motion: () => false,
}));

const { use_email_translation, TRANSLATION_HOLD_LIMIT_MS } =
  await import("./use_email_translation");

declare global {
  var IS_REACT_ACT_ENVIRONMENT: boolean;
}
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const ITALIAN =
  "Buongiorno, le scrivo per confermare che la riunione di domani si terrà alle dieci nella sala grande. Porti per favore i documenti che abbiamo preparato insieme la settimana scorsa. Cordiali saluti.";

interface Snapshot {
  status: string;
  download_bytes: number;
  subject: string | null;
}

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let control: EmailTranslationControl;
let snapshots: Snapshot[] = [];

function Message({
  translatable,
  awaiting,
}: {
  translatable: boolean;
  awaiting: boolean;
}): null {
  control = use_email_translation({
    account_id: "account_1",
    email_id: "message_1",
    subject: "Riunione",
    translatable,
    awaiting_safety_check: awaiting,
  });
  snapshots.push({
    status: control.status,
    download_bytes: control.download_bytes,
    subject: control.translated_subject,
  });

  return null;
}

async function render_message(translatable = true, awaiting = false) {
  await act(async () => {
    root!.render(<Message awaiting={awaiting} translatable={translatable} />);
  });
}

async function open_body() {
  const body = document.createElement("div");
  const hold = { held: false, released: false, status_at_release: "" };

  body.textContent = ITALIAN;
  await act(async () => {
    control.on_document_ready(
      body,
      () => {},
      (until) => {
        hold.held = true;
        void until.then(() => {
          hold.released = true;
        });
      },
    );
  });

  return { body, hold };
}

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  settings.preferences.translate_incoming = "ask";
  snapshots = [];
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
  vi.useRealTimers();
});

describe("use_email_translation while a message opens", () => {
  it("never offers a download before its size is known", async () => {
    engine.pending_download_bytes.mockResolvedValue(2048);
    await render_message();
    const { hold } = await open_body();

    expect(hold.held).toBe(true);
    expect(hold.released).toBe(true);
    expect(control.status).toBe("offer");
    expect(
      snapshots.filter((s) => s.status === "offer" && s.download_bytes === 0),
    ).toEqual([]);
  });

  it("holds the body until the translated text and subject are ready", async () => {
    settings.preferences.translate_incoming = "always";
    engine.pending_download_bytes.mockResolvedValue(0);
    await render_message();
    const { body, hold } = await open_body();

    expect(hold.held).toBe(true);
    expect(hold.released).toBe(true);
    expect(body.style.opacity).toBe("");
    expect(snapshots.map((s) => s.status)).not.toContain("translating");
    expect(
      snapshots.filter((s) => s.status === "translated" && !s.subject),
    ).toEqual([]);
    expect(control.translated_subject).toBe("Translated subject");
  });

  it("holds while the safety check is still running", async () => {
    engine.pending_download_bytes.mockResolvedValue(2048);
    await render_message(false, true);
    const { hold } = await open_body();

    expect(hold.held).toBe(true);
    expect(hold.released).toBe(false);
    expect(control.status).toBe("idle");

    await render_message(true, false);

    expect(control.status).toBe("offer");
    expect(hold.released).toBe(true);
  });

  it("releases the body when the check rules translation out", async () => {
    await render_message(false, true);
    const { hold } = await open_body();

    await render_message(false, false);

    expect(control.status).toBe("idle");
    expect(hold.released).toBe(true);
  });

  it("does not hold when translation is off", async () => {
    settings.preferences.translate_incoming = "off";
    await render_message();
    const { hold } = await open_body();

    expect(hold.held).toBe(false);
  });

  it("releases a slow translation after the limit", async () => {
    vi.useFakeTimers();
    settings.preferences.translate_incoming = "always";
    engine.pending_download_bytes.mockResolvedValue(0);
    engine.translate_message_body.mockImplementationOnce(
      () => new Promise(() => {}),
    );
    await render_message();
    const { hold } = await open_body();

    expect(hold.released).toBe(false);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(TRANSLATION_HOLD_LIMIT_MS);
    });

    expect(hold.released).toBe(true);
    expect(control.status).toBe("translating");
  });
});
