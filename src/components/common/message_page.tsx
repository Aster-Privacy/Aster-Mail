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
import type { ReactNode } from "react";

interface MessagePageProps {
  title: string;
  description: string;
  children: ReactNode;
  is_contained?: boolean;
}

export function MessagePage({
  title,
  description,
  children,
  is_contained = false,
}: MessagePageProps) {
  return (
    <main
      className={`${is_contained ? "absolute" : "fixed"} inset-0 overflow-y-auto bg-surf-primary`}
    >
      <div className="flex min-h-full items-center justify-center">
        <div
          className="flex w-full max-w-sm flex-col items-center px-4 py-10 text-center"
          data-settings-page="onboarding"
        >
          <img
            alt="Aster"
            className="h-10 select-none"
            draggable={false}
            src="/text_logo.png"
          />
          <h1 className="mt-5 text-base font-semibold text-txt-primary">
            {title}
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-txt-tertiary">
            {description}
          </p>
          <div className="mt-5 flex w-full flex-col gap-2">{children}</div>
        </div>
      </div>
    </main>
  );
}
