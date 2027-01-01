//
// Aster Communications Inc.
//
// Copyright (c) 2026 Aster Communications Inc.
//
// This file is part of this project.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program. If not, see <https://www.gnu.org/licenses/>.
//
import type { ReactNode } from "react";

import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

import { Spinner } from "@/components/ui/spinner";

export type AddressLineTone = "muted" | "checking" | "available" | "refused";

interface AddressStatusLineProps {
  id: string;
  tone: AddressLineTone;
  children?: ReactNode;
}

const TONE_COLOR: Partial<Record<AddressLineTone, string>> = {
  available: "var(--color-success)",
  refused: "var(--color-danger)",
};

export function AddressStatusLine({
  id,
  tone,
  children,
}: AddressStatusLineProps) {
  return (
    <p
      aria-live="polite"
      className="mt-1.5 min-h-5 px-1 text-[13px] leading-5 text-txt-muted"
      id={id}
    >
      {children && (
        <span
          className={`flex items-start gap-1.5 ${TONE_COLOR[tone] ? "font-medium" : ""}`}
          style={{ color: TONE_COLOR[tone] }}
        >
          {tone === "checking" && (
            <span aria-hidden="true" className="mt-0.5 shrink-0">
              <Spinner size="sm" />
            </span>
          )}
          {tone === "available" && (
            <CheckCircleIcon
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
          )}
          {tone === "refused" && (
            <XCircleIcon
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0"
            />
          )}
          <span className="min-w-0 [overflow-wrap:anywhere]">{children}</span>
        </span>
      )}
    </p>
  );
}
