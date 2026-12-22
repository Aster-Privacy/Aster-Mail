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
import type { ReactionSummary } from "@/services/api/mail";

import { describe, expect, it } from "vitest";

import { received_reactions } from "./received_reactions";

function reaction(changes: Partial<ReactionSummary>): ReactionSummary {
  return {
    reaction_mail_item_id: "reaction-1",
    source: "external_inbound",
    emoji: "\u{1F44D}",
    reactor_email: "sam@example.com",
    created_at: "2026-12-02T11:00:00Z",
    ...changes,
  };
}

describe("received reactions", () => {
  it("keeps your own reaction as it is", () => {
    const own = reaction({ source: "internal", is_own: true });

    expect(received_reactions([own])).toEqual([own]);
  });

  it("drops the emoji and name listed for an internal reaction", () => {
    const [received] = received_reactions([
      reaction({ source: "internal", reactor_email: "olivia@astermail.org" }),
    ])!;

    expect(received.reaction_mail_item_id).toBe("reaction-1");
    expect(received.emoji).toBeUndefined();
    expect(received.reactor_email).toBeUndefined();
  });

  it("keeps a reaction from an outside address", () => {
    const outside = reaction({});

    expect(received_reactions([outside])).toEqual([outside]);
  });

  it("drops an Aster name from an outside reaction", () => {
    const [received] = received_reactions([
      reaction({ reactor_email: "olivia@aster.cx" }),
    ])!;

    expect(received.emoji).toBe("\u{1F44D}");
    expect(received.reactor_email).toBeUndefined();
  });

  it("leaves a message without reactions alone", () => {
    expect(received_reactions(undefined)).toBeUndefined();
  });
});
