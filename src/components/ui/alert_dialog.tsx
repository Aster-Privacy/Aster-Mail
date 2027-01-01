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
"use client";

import {
  forwardRef,
  type ComponentPropsWithoutRef,
  type ElementRef,
  type HTMLAttributes,
} from "react";
import {
  AlertDialogContent as BaseAlertDialogContent,
  button_variants,
  type AlertDialogContentProps,
} from "@aster/ui";
import {
  Action,
  Cancel,
  Description,
  Title,
} from "@radix-ui/react-alert-dialog";

import { cn } from "@/lib/utils";

const FIELD_CLASS =
  "[&_.aster_input]:!min-h-11 [&_.aster_input]:!rounded-[14px] [&_.aster_input]:!bg-[color-mix(in_srgb,var(--text-primary)_7%,var(--modal-bg))]";

export const AlertDialogContent = forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(({ className, ...props }, ref) => (
  <BaseAlertDialogContent
    ref={ref}
    className={cn(
      "max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[440px] overflow-y-auto overscroll-contain rounded-[20px] bg-modal-bg shadow-[var(--aster-dialog-shadow)]",
      FIELD_CLASS,
      className,
    )}
    {...props}
  />
));
AlertDialogContent.displayName = "AlertDialogContent";

export function AlertDialogHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col gap-2.5 text-start", className)}
      {...props}
    />
  );
}

export function AlertDialogFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-row flex-wrap items-center justify-end gap-2 pt-2 max-[480px]:flex-col-reverse max-[480px]:flex-nowrap max-[480px]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

export const AlertDialogTitle = forwardRef<
  ElementRef<typeof Title>,
  ComponentPropsWithoutRef<typeof Title>
>(({ className, style, ...props }, ref) => (
  <Title
    ref={ref}
    className={cn(
      "text-[length:calc(20px*var(--font-scale,1))] font-semibold leading-[1.3] [overflow-wrap:anywhere]",
      className,
    )}
    style={{ color: "var(--text-primary)", ...style }}
    {...props}
  />
));
AlertDialogTitle.displayName = "AlertDialogTitle";

export const AlertDialogDescription = forwardRef<
  ElementRef<typeof Description>,
  ComponentPropsWithoutRef<typeof Description>
>(({ className, style, ...props }, ref) => (
  <Description
    ref={ref}
    className={cn(
      "text-[length:calc(14px*var(--font-scale,1))] leading-[1.55] [overflow-wrap:anywhere]",
      className,
    )}
    style={{ color: "var(--text-secondary)", ...style }}
    {...props}
  />
));
AlertDialogDescription.displayName = "AlertDialogDescription";

interface AlertDialogActionProps extends ComponentPropsWithoutRef<
  typeof Action
> {
  variant?: "depth" | "destructive";
}

export const AlertDialogAction = forwardRef<
  ElementRef<typeof Action>,
  AlertDialogActionProps
>(({ asChild, className, variant = "depth", ...props }, ref) => (
  <Action
    ref={ref}
    asChild={asChild}
    className={
      asChild ? className : cn(button_variants({ variant }), className)
    }
    {...props}
  />
));
AlertDialogAction.displayName = "AlertDialogAction";

export const AlertDialogCancel = forwardRef<
  ElementRef<typeof Cancel>,
  ComponentPropsWithoutRef<typeof Cancel>
>(({ asChild, className, ...props }, ref) => (
  <Cancel
    ref={ref}
    asChild={asChild}
    className={
      asChild
        ? className
        : cn(button_variants({ variant: "outline" }), className)
    }
    {...props}
  />
));
AlertDialogCancel.displayName = "AlertDialogCancel";

export { AlertDialog, AlertDialogPortal, AlertDialogTrigger } from "@aster/ui";
export type { AlertDialogContentProps };
