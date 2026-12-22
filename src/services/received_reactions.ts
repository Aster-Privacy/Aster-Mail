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

import { is_aster_domain_sender } from "@/services/learned_sender_gate";

function received_reaction(reaction: ReactionSummary): ReactionSummary {
  if (reaction.is_own) return reaction;

  if (reaction.source === "internal") {
    return { ...reaction, emoji: undefined, reactor_email: undefined };
  }

  return is_aster_domain_sender(reaction.reactor_email ?? "")
    ? { ...reaction, reactor_email: undefined }
    : reaction;
}

export function received_reactions(
  reactions: ReactionSummary[] | undefined,
): ReactionSummary[] | undefined {
  return reactions?.map(received_reaction);
}
