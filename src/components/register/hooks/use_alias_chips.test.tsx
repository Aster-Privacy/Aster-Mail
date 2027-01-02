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
import type { UseRegistrationReturn } from "@/components/register/hooks/use_registration";

import { act, useState } from "react";
import { createRoot } from "react-dom/client";
import { beforeEach, expect, it, vi } from "vitest";

import {
  read_alias_draft,
  use_alias_chips,
  type AliasDraft,
} from "./use_alias_chips";

const api = vi.hoisted(() => ({
  create_aliases: vi.fn(),
  check_alias_availability: vi.fn(),
}));
const show_toast = vi.hoisted(() => vi.fn());

vi.mock("@/services/api/aliases/crud", () => api);
vi.mock("@/components/toast/simple_toast", () => ({ show_toast }));
vi.mock("@/components/auth/turnstile_widget", () => ({
  TURNSTILE_SITE_KEY: "",
}));

let chips!: ReturnType<typeof use_alias_chips>;
let added: string[] = [];

const mount = async (display_name: string, restored?: AliasDraft) => {
  const Probe = () => {
    const [added_addresses, set_added_addresses] = useState<string[]>([]);

    added = added_addresses;
    chips = use_alias_chips(
      {
        added_addresses,
        set_added_addresses,
        display_name,
        email_domain: "aster.me",
        t: (key: string) => key,
      } as unknown as UseRegistrationReturn,
      restored,
    );

    return null;
  };
  const root = createRoot(document.createElement("div"));

  await act(async () => root.render(<Probe />));

  return root;
};

beforeEach(() => {
  (
    globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  vi.clearAllMocks();
  api.check_alias_availability.mockResolvedValue({ data: { available: true } });
  api.create_aliases.mockResolvedValue({ data: { created: 2, failed: 0 } });
});

it("shows every suggestion at once, and at once again on a second visit", async () => {
  const answers: ((value: unknown) => void)[] = [];

  api.check_alias_availability.mockImplementation(
    () => new Promise((resolve) => answers.push(resolve)),
  );
  const root = await mount("Ada Moore");

  expect(chips.is_loading).toBe(true);
  await act(async () => answers[0]({ data: { available: true } }));
  expect(chips.addresses).toEqual([]);
  await act(async () => {
    answers[1]({ data: { available: true } });
    answers[2]({ data: { available: true } });
  });
  const all = ["ada.shop@aster.me", "ada.news@aster.me", "ada.signup@aster.me"];

  expect(chips.addresses).toEqual(all);
  act(() => root.unmount());

  const again = await mount("Ada Moore");

  expect(chips.addresses).toEqual(all);
  expect(api.check_alias_availability).toHaveBeenCalledTimes(3);
  act(() => again.unmount());
});

it("flips switches without a request and creates them together on save", async () => {
  const root = await mount("Ben Moore");

  act(() => chips.toggle("ben.shop@aster.me"));
  act(() => chips.toggle("ben.news@aster.me"));
  act(() => chips.toggle("ben.signup@aster.me"));
  act(() => chips.toggle("ben.signup@aster.me"));
  expect(chips.shown).toEqual(["ben.shop@aster.me", "ben.news@aster.me"]);
  expect(api.create_aliases).not.toHaveBeenCalled();

  await act(async () => chips.save());
  expect(api.create_aliases).toHaveBeenCalledTimes(1);
  expect(api.create_aliases).toHaveBeenCalledWith(
    ["ben.shop@aster.me", "ben.news@aster.me"],
    undefined,
  );
  expect(added).toEqual(["ben.shop@aster.me", "ben.news@aster.me"]);
  act(() => root.unmount());
});

it("creates a typed address once together with the chosen ones", async () => {
  const root = await mount("Eve Moore");

  act(() => chips.toggle("eve.shop@aster.me"));
  await act(async () => chips.save(["eve.travel@aster.me"]));
  expect(api.create_aliases).toHaveBeenLastCalledWith(
    ["eve.shop@aster.me", "eve.travel@aster.me"],
    undefined,
  );

  await act(async () => chips.save(["eve.shop@aster.me"]));
  expect(api.create_aliases).toHaveBeenCalledTimes(1);
  act(() => root.unmount());
});

it("says so when the free addresses are used up", async () => {
  const root = await mount(
    "Finn Moore",
    read_alias_draft({
      suggested: ["finn.shop@aster.me"],
      own: [],
      chosen: Array.from({ length: 5 }, (_, index) => `f${index}@aster.me`),
    }),
  );

  act(() => chips.toggle("finn.shop@aster.me"));
  expect(chips.error).toBe("common.alias_limit_reached");
  expect(chips.shown).toHaveLength(5);

  act(() => chips.clear_error());
  await act(async () => {
    expect(await chips.add_own("travel", "aster.me")).toBe(false);
  });
  expect(chips.error).toBe("common.alias_limit_reached");
  act(() => root.unmount());
});

it("moves on while the aliases are still being created, and reports a failure", async () => {
  let answer!: (value: unknown) => void;

  api.create_aliases.mockImplementation(
    () => new Promise((resolve) => (answer = resolve)),
  );
  const root = await mount("Cleo Moore");

  act(() => chips.toggle("cleo.shop@aster.me"));
  await act(async () => chips.save());
  await act(async () => answer({ data: { created: 0, failed: 1 } }));
  expect(show_toast).toHaveBeenCalledWith(
    "settings.alias_create_failed",
    "error",
  );
  expect(added).toEqual([]);
  act(() => root.unmount());
});

it("says when an address of your own is taken", async () => {
  const root = await mount("Dan Moore");

  api.check_alias_availability.mockResolvedValue({
    data: { available: false },
  });
  await act(async () => {
    expect(await chips.add_own("mine", "aster.me")).toBe(false);
  });
  expect(chips.error).toBe("auth.setup_alias_taken");
  expect(chips.shown).toEqual([]);
  act(() => root.unmount());
});

it("brings back the same rows and switches after a refresh", async () => {
  const draft = {
    suggested: ["cy.shop@aster.me", "cy.news@aster.me"],
    own: ["cy.travel@aster.me"],
    chosen: ["cy.news@aster.me", "cy.travel@aster.me"],
  };
  const root = await mount("Cy Moore", read_alias_draft(draft));

  expect(chips.is_loading).toBe(false);
  expect(chips.addresses).toEqual([...draft.suggested, ...draft.own]);
  expect(chips.shown).toEqual(draft.chosen);
  expect(chips.draft).toEqual(draft);
  expect(api.check_alias_availability).not.toHaveBeenCalled();
  act(() => root.unmount());
});

it("ignores saved aliases that are not valid addresses", () => {
  expect(
    read_alias_draft({
      suggested: "x",
      own: [1, "<b>@aster.me", "ok.one@aster.me"],
      chosen: Array.from({ length: 9 }, (_, index) => `a${index}@aster.me`),
    }),
  ).toEqual({
    suggested: [],
    own: ["ok.one@aster.me"],
    chosen: [
      "a0@aster.me",
      "a1@aster.me",
      "a2@aster.me",
      "a3@aster.me",
      "a4@aster.me",
    ],
  });
});
