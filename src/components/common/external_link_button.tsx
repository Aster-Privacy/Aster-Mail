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
import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";
import { request_external_link } from "@/utils/external_link_request";

interface ExternalLinkButtonProps {
  url: string;
  children: ReactNode;
  className?: string;
  title?: string;
  "data-testid"?: string;
}

const MIDDLE_BUTTON = 1;

export function ExternalLinkButton({
  url,
  children,
  className,
  title,
  "data-testid": test_id,
}: ExternalLinkButtonProps): React.ReactElement {
  const open = (event: MouseEvent<HTMLButtonElement>) => {
    if (event.type === "auxclick" && event.button !== MIDDLE_BUTTON) return;

    event.preventDefault();
    void request_external_link(url);
  };

  return (
    <button
      className={cn("cursor-pointer text-start", className)}
      data-testid={test_id}
      role="link"
      title={title}
      type="button"
      onAuxClick={open}
      onClick={open}
      onMouseDown={(event) => {
        if (event.button === MIDDLE_BUTTON) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
