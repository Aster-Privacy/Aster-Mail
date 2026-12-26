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

import { cn } from "@/lib/utils";

const PREVIEW_WIDTH = 640;
const PREVIEW_HEIGHT = 400;
const IMAGE_CLASS = "absolute inset-0 h-full w-full object-cover";

interface PreviewOptionProps {
  label: string;
  is_selected: boolean;
  on_select: () => void;
  image: string;
  dark_image?: string;
  className?: string;
}

function PreviewImage({ src, className }: { src: string; className?: string }) {
  return (
    <img
      alt=""
      className={cn(IMAGE_CLASS, className)}
      decoding="async"
      draggable={false}
      height={PREVIEW_HEIGHT}
      loading="lazy"
      src={src}
      width={PREVIEW_WIDTH}
    />
  );
}

export function PreviewOption({
  label,
  is_selected,
  on_select,
  image,
  dark_image,
  className,
}: PreviewOptionProps) {
  return (
    <button
      aria-pressed={is_selected}
      className={cn(
        "group flex min-w-0 cursor-pointer flex-col gap-2 rounded-xl text-center outline-none",
        className,
      )}
      type="button"
      onClick={on_select}
    >
      <span
        className={cn(
          "relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-surf-secondary group-focus-visible:outline group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-[var(--accent-color)]",
          is_selected &&
            "outline outline-2 outline-offset-2 outline-[var(--accent-color)]",
        )}
        data-selected={is_selected}
      >
        {dark_image ? (
          <>
            <PreviewImage className="dark:hidden" src={image} />
            <PreviewImage className="hidden dark:block" src={dark_image} />
          </>
        ) : (
          <PreviewImage src={image} />
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_var(--border-secondary)] transition-shadow group-hover:shadow-[inset_0_0_0_1px_var(--border-primary)]"
        />
      </span>
      <span className="px-1 text-center text-sm font-medium leading-snug text-txt-primary">
        {label}
      </span>
    </button>
  );
}
