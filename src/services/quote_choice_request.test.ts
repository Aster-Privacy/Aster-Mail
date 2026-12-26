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
import { describe, expect, it } from "vitest";

import {
  ask_quote_choice,
  settle_quote_choice,
  subscribe_quote_choice,
  type QuoteChoiceRequest,
} from "@/services/quote_choice_request";

describe("quote choice request", () => {
  it("cancels when nothing can show the question", async () => {
    await expect(ask_quote_choice("text")).resolves.toBe("cancel");
  });

  it("returns the answer and cancels a question that was replaced", async () => {
    const requests: QuoteChoiceRequest[] = [];
    const unsubscribe = subscribe_quote_choice((request) => {
      requests.push(request);
    });
    const first = ask_quote_choice("text");
    const second = ask_quote_choice("attachment");

    settle_quote_choice(requests[1], "include");
    await expect(first).resolves.toBe("cancel");
    await expect(second).resolves.toBe("include");

    const third = ask_quote_choice("text");

    unsubscribe();
    await expect(third).resolves.toBe("cancel");
  });
});
