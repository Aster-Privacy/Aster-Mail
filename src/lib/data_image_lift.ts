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
export const MIN_LIFTED_PAYLOAD_LENGTH = 8192;
const VISIBLE_PAYLOAD_EDGE_LENGTH = 16;

const LARGE_IMAGE_PAYLOAD = new RegExp(
  `(^|["'(\\s,])(data:image/(?:png|jpe?g|gif|webp|avif|bmp);base64,)([A-Za-z0-9+/]{${MIN_LIFTED_PAYLOAD_LENGTH}}[A-Za-z0-9+/]*={0,2})(?=$|["')\\s>])`,
  "gi",
);

export interface LiftedImages {
  html: string;
  restore: (value: string) => string;
}

const UNCHANGED = (value: string): string => value;

function random_tag(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));

  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

export function lift_data_images(html: string): LiftedImages {
  if (
    typeof html !== "string" ||
    html.length < MIN_LIFTED_PAYLOAD_LENGTH ||
    !html.includes("base64,")
  ) {
    return { html, restore: UNCHANGED };
  }

  const tag = random_tag();
  const payloads: string[] = [];
  const lifted = html.replace(
    LARGE_IMAGE_PAYLOAD,
    (_match, lead: string, prefix: string, payload: string) => {
      const head = payload.slice(0, VISIBLE_PAYLOAD_EDGE_LENGTH);
      const tail = payload.slice(-VISIBLE_PAYLOAD_EDGE_LENGTH);

      payloads.push(
        payload.slice(
          VISIBLE_PAYLOAD_EDGE_LENGTH,
          -VISIBLE_PAYLOAD_EDGE_LENGTH,
        ),
      );

      return `${lead}${prefix}${head}asterimg${tag}n${payloads.length - 1}n${tail}`;
    },
  );

  if (payloads.length === 0) return { html, restore: UNCHANGED };

  const token = new RegExp(`asterimg${tag}n(\\d+)n`, "g");

  return {
    html: lifted,
    restore: (value) =>
      value.replace(
        token,
        (match, index: string) => payloads[Number(index)] ?? match,
      ),
  };
}

export function with_lifted_images(
  html: string,
  transform: (lifted: string) => string,
): string {
  const lifted = lift_data_images(html);
  const output = transform(lifted.html);

  return output === lifted.html ? html : lifted.restore(output);
}
