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
import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ step: "email" }));

vi.mock("@/components/register/hooks/use_registration", () => ({
  use_registration: () => ({ step: state.step, t: (key: string) => key }),
}));
vi.mock("@/components/register/register_step_account", () => ({
  RegisterStepAccount: () => <p>account</p>,
}));
vi.mock("@/components/register/register_step_keys", () => ({
  RegisterStepKeys: () => <p>keys</p>,
}));
vi.mock("@/components/register/register_step_source", () => ({
  RegisterStepSource: () => <p>source</p>,
}));
vi.mock("@/components/register/register_step_bring_mail", () => ({
  RegisterStepBringMail: () => <p>bring_mail</p>,
}));
vi.mock("@/components/register/register_step_setup_mail", () => ({
  RegisterStepSetupMail: () => <p>setup_mail</p>,
}));

import RegisterPage from "@/pages/register";
import MobileRegisterPage from "@/pages/mobile/mobile_register";

const pages = [
  ["RegisterPage", RegisterPage],
  ["MobileRegisterPage", MobileRegisterPage],
] as const;

it.each(pages)("%s shows every setup step", async (_name, Page) => {
  const container = document.createElement("div");
  const root = createRoot(container);

  for (const step of ["source", "bring_mail", "setup_mail"]) {
    state.step = step;
    await act(async () => {
      root.render(
        <MemoryRouter key={step}>
          <Page />
        </MemoryRouter>,
      );
    });
    expect(container.textContent).toBe(step);
  }
  await act(async () => root.unmount());
});

it.each(pages)("%s opens every step at the top", async (_name, Page) => {
  state.step = "email";
  const container = document.createElement("div");
  const root = createRoot(container);
  const render = () =>
    act(async () => {
      root.render(
        <MemoryRouter>
          <Page />
        </MemoryRouter>,
      );
    });

  await render();
  const scroller = container.querySelector(".overflow-y-auto")!;

  scroller.scrollTop = 480;
  await render();
  expect(scroller.scrollTop).toBe(480);
  state.step = "generating";
  await render();
  expect(scroller.scrollTop).toBe(0);
  await act(async () => root.unmount());
});
