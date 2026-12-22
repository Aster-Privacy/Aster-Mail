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
import type { ComponentType, SVGProps } from "react";

import { useId } from "react";
import { EnvelopeOpenIcon } from "@heroicons/react/24/solid";

type ReadStateIcon = ComponentType<SVGProps<SVGSVGElement>>;

export const MarkReadIcon = EnvelopeOpenIcon;

export function MarkUnreadIcon(props: SVGProps<SVGSVGElement>) {
  const mask_id = `mark_unread_${useId().replace(/:/g, "")}`;

  return (
    <svg
      aria-hidden="true"
      data-slot="icon"
      fill="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <mask id={mask_id}>
        <rect fill="white" height="24" width="24" />
        <circle cx="20" cy="4.5" fill="black" r="4.5" />
      </mask>
      <g mask={`url(#${mask_id})`}>
        <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
        <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
      </g>
      <circle cx="20" cy="4.5" r="3" />
    </svg>
  );
}

export function read_toggle_icon(is_read: boolean | undefined): ReadStateIcon {
  return is_read ? MarkUnreadIcon : MarkReadIcon;
}

export function ReadToggleIcon({
  is_read,
  ...props
}: SVGProps<SVGSVGElement> & { is_read: boolean | undefined }) {
  const Icon = read_toggle_icon(is_read);

  return <Icon {...props} />;
}
