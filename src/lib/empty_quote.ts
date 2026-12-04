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

const QUOTE_BODY_SELECTOR = ".aster_quote_body, blockquote";

const QUOTE_ATTRIBUTION_SELECTOR = ".aster_quote_attr, .gmail_attr";

export function is_quote_without_content(
  quote: Element,
  has_content: (el: Element) => boolean,
): boolean {
  const quote_bodies = Array.from(quote.querySelectorAll(QUOTE_BODY_SELECTOR));

  if (quote_bodies.length === 0) return !has_content(quote);
  if (quote_bodies.some(has_content)) return false;

  const rest = quote.cloneNode(true) as Element;

  rest
    .querySelectorAll(`${QUOTE_BODY_SELECTOR}, ${QUOTE_ATTRIBUTION_SELECTOR}`)
    .forEach((el) => el.remove());

  return !has_content(rest);
}
