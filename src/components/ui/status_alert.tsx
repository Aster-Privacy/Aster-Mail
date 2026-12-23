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
import type { ComponentType, HTMLAttributes, ReactNode, SVGProps } from "react";

import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/solid";

import { cn } from "@/lib/utils";

export type StatusAlertTone = "warning" | "error" | "success" | "neutral";

export const NEUTRAL_ALERT_CLASS = "rounded-lg bg-[var(--aster-field-bg)]";

const TONE_FILL: Record<Exclude<StatusAlertTone, "neutral">, string> = {
  warning: "linear-gradient(to bottom, #b45309, #92400e)",
  error: "linear-gradient(to bottom, #dc2626, #b91c1c)",
  success: "linear-gradient(to bottom, #15803d, #166534)",
};

const TONE_ICON = {
  warning: ExclamationTriangleIcon,
  error: ExclamationCircleIcon,
  success: CheckCircleIcon,
  neutral: InformationCircleIcon,
};

interface StatusAlertProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  "title"
> {
  tone: StatusAlertTone;
  title?: ReactNode;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  items?: string[];
  actions?: ReactNode;
}

export function StatusAlert({
  tone,
  title,
  icon,
  items,
  actions,
  children,
  className,
  style,
  ...rest
}: StatusAlertProps) {
  const Icon = icon ?? TONE_ICON[tone];
  const is_neutral = tone === "neutral";

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      {...rest}
      className={cn(
        "flex items-start gap-2.5 px-3 py-2.5",
        is_neutral
          ? `${NEUTRAL_ALERT_CLASS} text-txt-secondary`
          : "rounded-lg text-white",
        className,
      )}
      data-status-alert={tone}
      style={is_neutral ? style : { background: TONE_FILL[tone], ...style }}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "mt-0.5 h-4 w-4 flex-shrink-0",
          is_neutral && "text-txt-muted",
        )}
      />
      <div className="min-w-0 flex-1 text-[13px] leading-5 [overflow-wrap:anywhere]">
        {title && <p className="font-medium">{title}</p>}
        {children}
        {items && items.length > 0 && (
          <ul className={cn("space-y-0.5", title && "mt-1")}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
      {actions}
    </div>
  );
}
