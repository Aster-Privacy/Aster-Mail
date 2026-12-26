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
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  register_key_publish_prompt,
  send_with_protection_proof,
} from "./key_publish_step_up";

const refusal = { server_code: "STEP_UP_REQUIRED" };

describe("send_with_protection_proof", () => {
  let unregister: (() => void) | null = null;

  afterEach(() => {
    unregister?.();
    unregister = null;
  });

  it("returns an accepted response without asking", async () => {
    const prompt = vi.fn();
    const send = vi.fn().mockResolvedValue({});

    unregister = register_key_publish_prompt(prompt);
    await send_with_protection_proof(send);

    expect(send).toHaveBeenCalledTimes(1);
    expect(prompt).not.toHaveBeenCalled();
  });

  it("keeps asking until the proof is accepted", async () => {
    const send = vi
      .fn()
      .mockResolvedValueOnce(refusal)
      .mockResolvedValueOnce({ server_code: "INVALID_CREDENTIALS" })
      .mockResolvedValue({});
    const accepted: boolean[] = [];

    unregister = register_key_publish_prompt(async (_purpose, submit) => {
      accepted.push(await submit({ password_hash: "wrong" }));
      accepted.push(await submit({ password_hash: "right" }));
    });

    await expect(send_with_protection_proof(send)).resolves.toEqual({});
    expect(accepted).toEqual([false, true]);
    expect(send).toHaveBeenLastCalledWith({ password_hash: "right" });
  });

  it("returns the refusal when the prompt is closed", async () => {
    const send = vi.fn().mockResolvedValue(refusal);

    unregister = register_key_publish_prompt(async () => {});

    await expect(send_with_protection_proof(send)).resolves.toBe(refusal);
    expect(send).toHaveBeenCalledTimes(1);
  });
});
