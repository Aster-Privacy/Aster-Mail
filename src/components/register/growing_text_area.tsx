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
import { useLayoutEffect, useRef } from "react";

interface GrowingTextAreaProps {
  label: string;
  max_length: number;
  placeholder: string;
  value: string;
  on_change: (value: string) => void;
}

export const GrowingTextArea = ({
  label,
  max_length,
  placeholder,
  value,
  on_change,
}: GrowingTextAreaProps) => {
  const area_ref = useRef<HTMLTextAreaElement>(null);

  useLayoutEffect(() => {
    const area = area_ref.current;

    if (!area) return;
    area.style.height = "auto";
    area.style.height = `${area.scrollHeight}px`;
  }, [value]);

  return (
    <div className="aster_input growing_text_area overflow-hidden">
      <textarea
        ref={area_ref}
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        aria-label={label}
        className="block max-h-[320px] w-full resize-none border-0 bg-transparent px-4 py-3 text-sm leading-5 text-txt-primary outline-none placeholder:text-txt-muted"
        maxLength={max_length}
        placeholder={placeholder}
        rows={4}
        value={value}
        onChange={(event) => on_change(event.target.value)}
      />
    </div>
  );
};
