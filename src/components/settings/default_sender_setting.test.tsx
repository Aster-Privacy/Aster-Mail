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
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { DefaultSenderSetting } from "./default_sender_setting";

const state = vi.hoisted(() => ({
  loading: false,
  preferred: null as string | null,
  sender_options: [] as Array<{
    id: string;
    type: string;
    email: string;
    is_enabled: boolean;
  }>,
}));

vi.mock("@/lib/i18n/context", () => ({
  use_i18n: () => ({ t: (key: string) => key }),
}));
vi.mock("@/hooks/use_sender_aliases", () => ({
  use_sender_aliases: () => state,
}));
vi.mock("@/lib/preferred_sender", () => ({
  get_preferred_sender_id: () => state.preferred,
  sender_id_matches: (a: string, b: string) => a === b,
}));
vi.mock("@/components/settings/behavior_section/shared", () => ({
  SelectSetting: ({ value }: { value: string }) => (
    <select data-sender={value} />
  ),
}));

const primary = {
  id: "primary",
  type: "primary",
  email: "main@example.test",
  is_enabled: true,
};
const alias = {
  ...primary,
  id: "work",
  type: "alias",
  email: "work@example.test",
};

function render(
  options: typeof state.sender_options,
  preferred: string | null = null,
  loading = false,
) {
  Object.assign(state, { sender_options: options, preferred, loading });

  return renderToStaticMarkup(<DefaultSenderSetting />);
}

describe("DefaultSenderSetting", () => {
  it("distinguishes loading from an account without a resolved address", () => {
    expect(render([], null, true)).toContain("common.loading");
    expect(render([])).toContain("settings.primary_address_label");
  });

  it("shows the only usable address without a disabled dropdown", () => {
    const html = render([
      primary,
      { ...alias, is_enabled: false },
      { ...alias, type: "ghost" },
      { ...alias, email: " " },
    ]);

    expect(html).toContain(primary.email);
    expect(html).not.toContain("<select");
  });

  it("keeps an available preference and falls back when it disappears", () => {
    expect(render([primary, alias], "work")).toContain('data-sender="work"');
    expect(render([alias, primary], "removed")).toContain(
      'data-sender="primary"',
    );
    expect(render([alias], "removed")).toContain(alias.email);
  });
});
