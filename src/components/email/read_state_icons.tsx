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
import { EnvelopeIcon, EnvelopeOpenIcon } from "@heroicons/react/24/solid";

type ReadStateIcon = ComponentType<SVGProps<SVGSVGElement>>;

export const MarkReadIcon = EnvelopeOpenIcon;
export const MarkUnreadIcon = EnvelopeIcon;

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
