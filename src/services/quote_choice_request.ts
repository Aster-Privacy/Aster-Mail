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
export type QuoteChoice = "include" | "leave_out" | "cancel";
export type QuoteChoiceKind = "text" | "attachment";

export interface QuoteChoiceRequest {
  kind: QuoteChoiceKind;
  attachment_names?: Promise<string[]>;
  resolve: (choice: QuoteChoice) => void;
}

type QuoteChoiceListener = (request: QuoteChoiceRequest) => void;

const listeners = new Set<QuoteChoiceListener>();

let current_request: QuoteChoiceRequest | null = null;

export function ask_quote_choice(
  kind: QuoteChoiceKind,
  attachment_names?: Promise<string[]>,
): Promise<QuoteChoice> {
  return new Promise((resolve) => {
    current_request?.resolve("cancel");
    current_request = null;

    if (listeners.size === 0) {
      resolve("cancel");

      return;
    }

    const request: QuoteChoiceRequest = {
      kind,
      attachment_names,
      resolve,
    };

    current_request = request;
    for (const listener of Array.from(listeners)) listener(request);
  });
}

export function settle_quote_choice(
  request: QuoteChoiceRequest,
  choice: QuoteChoice,
): void {
  if (current_request === request) current_request = null;
  request.resolve(choice);
}

export function subscribe_quote_choice(
  listener: QuoteChoiceListener,
): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
    if (listeners.size > 0 || !current_request) return;

    settle_quote_choice(current_request, "cancel");
  };
}
