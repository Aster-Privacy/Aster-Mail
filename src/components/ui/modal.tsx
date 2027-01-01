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

import { useEffect, useState, type ComponentProps } from "react";

import { MotionModal, MotionModalBody, type MotionModalProps } from "@aster/ui";
import { useDismissableLayerSurface } from "@radix-ui/react-dismissable-layer";

import { use_should_reduce_motion } from "@/provider";
import { use_delayed_flag } from "@/hooks/use_delayed_flag";
import { use_i18n } from "@/lib/i18n/context";
import { cn } from "@/lib/utils";

type ModalProps = Omit<MotionModalProps, "reduce_motion" | "close_label">;

const CLOSE_BUTTON_HIDE_DELAY_MS = 600;
const PLAIN_OVERLAY_CLASS = "backdrop-blur-none sm:backdrop-blur-none";

export function Modal({
  children,
  className,
  overlay_class_name,
  size = "md",
  show_close_button = true,
  ...props
}: ModalProps) {
  const [had_close_button, set_had_close_button] = useState(false);
  const hide_close_button = use_delayed_flag(
    had_close_button && !show_close_button,
    CLOSE_BUTTON_HIDE_DELAY_MS,
    0,
  );

  useEffect(() => {
    if (!props.is_open) set_had_close_button(false);
    else if (show_close_button) set_had_close_button(true);
  }, [props.is_open, show_close_button]);

  const reduce_motion = use_should_reduce_motion();
  const { t } = use_i18n();
  const register_dismissable_surface = useDismissableLayerSurface();

  return (
    <MotionModal
      className={cn("rounded-[20px]", className)}
      close_label={t("common.close")}
      overlay_class_name={cn(PLAIN_OVERLAY_CLASS, overlay_class_name)}
      reduce_motion={reduce_motion}
      show_close_button={
        show_close_button || (had_close_button && !hide_close_button)
      }
      size={size === "sm" ? "md" : size === "md" ? "lg" : size}
      {...props}
    >
      <div ref={register_dismissable_surface} className="contents">
        {children}
      </div>
    </MotionModal>
  );
}

export function ModalBody({
  className,
  ...props
}: ComponentProps<typeof MotionModalBody>) {
  return <MotionModalBody className={cn("px-6", className)} {...props} />;
}

export {
  MotionModalHeader as ModalHeader,
  MotionModalTitle as ModalTitle,
  MotionModalDescription as ModalDescription,
  MotionModalFooter as ModalFooter,
} from "@aster/ui";
export type { ModalProps };
