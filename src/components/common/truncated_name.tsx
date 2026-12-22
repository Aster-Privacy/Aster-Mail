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
import { useLayoutEffect, useRef, useState } from "react";
import { Tooltip } from "@aster/ui";

interface TruncatedNameProps {
  name: string;
  className?: string;
}

export function TruncatedName({
  name,
  className = "",
}: TruncatedNameProps): React.ReactElement {
  const label_ref = useRef<HTMLSpanElement>(null);
  const [is_truncated, set_is_truncated] = useState(false);

  useLayoutEffect(() => {
    const label = label_ref.current;

    if (!label || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => {
      set_is_truncated(label.scrollWidth > label.clientWidth);
    });

    observer.observe(label);

    return () => observer.disconnect();
  }, [name, is_truncated]);

  const label = (
    <span ref={label_ref} className={`block truncate ${className}`}>
      {name}
    </span>
  );

  return is_truncated ? <Tooltip tip={name}>{label}</Tooltip> : label;
}
