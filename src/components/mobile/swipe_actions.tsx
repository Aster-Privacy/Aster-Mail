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
import type { SwipeAction } from "@aster/ui";

import { memo, useRef, type ReactNode } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { SwipeActions as SwipeActionsView } from "@aster/ui";

import { use_should_reduce_motion } from "@/provider";
import { haptic_swipe_threshold } from "@/native/haptic_feedback";

export type { SwipeAction } from "@aster/ui";

type RevealAction = SwipeAction & { label?: string; foreground?: string };

interface SwipeActionsProps {
  island?: boolean;
  left_action?: RevealAction;
  right_action?: RevealAction;
  disabled?: boolean;
  children: ReactNode;
}

const REVEAL = 96;
const GAP = 8;

function IslandSwipe({
  left_action,
  right_action,
  children,
  reduce_motion,
}: {
  left_action: RevealAction;
  right_action: RevealAction;
  children: ReactNode;
  reduce_motion: boolean;
}) {
  const x = useMotionValue(0);
  const axis = useRef<"x" | "y" | null>(null);
  const armed = useRef(0);
  const start_width = useTransform(x, (value) => Math.max(0, value - GAP));
  const end_width = useTransform(x, (value) => Math.max(0, -value - GAP));
  const reveal_opacity = useTransform(x, (value) =>
    Math.min(1, Math.max(0, (Math.abs(value) - 32) / 26)),
  );
  const label_opacity = useTransform(x, (value) =>
    Math.min(1, Math.max(0, (Math.abs(value) - 66) / 22)),
  );
  const maskImage = useTransform(x, (value) => {
    if (Math.abs(value) < 1) return "none";
    const side = value > 0 ? "left" : "right";
    const edge = Math.abs(value);
    const fade = Math.min(36, edge);
    return `linear-gradient(to ${side}, transparent ${edge}px, black ${edge + fade}px)`;
  });
  const scale = useTransform(x, (value) =>
    reduce_motion ? 1 : Math.abs(value) >= REVEAL ? 1 : 0.84,
  );

  const reset = () => {
    armed.current = 0;
    axis.current = null;
    if (reduce_motion) x.jump(0);
    else animate(x, 0, { type: "spring", stiffness: 540, damping: 40 });
  };

  const reveal = (action: RevealAction, leading: boolean) => (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-y-0 flex items-center justify-center overflow-hidden rounded-[var(--aster-island-radius,16px)]"
      style={{
        [leading ? "left" : "right"]: 0,
        width: leading ? start_width : end_width,
        backgroundColor: action.color,
        color: action.foreground ?? "white",
      }}
    >
      <motion.div
        className="flex shrink-0 flex-col items-center gap-1 text-sm font-semibold"
        style={{ scale, opacity: reveal_opacity }}
      >
        {action.icon}
        <motion.span
          className="max-w-20 text-center leading-tight [overflow-wrap:anywhere]"
          style={{ opacity: label_opacity }}
        >
          {action.label}
        </motion.span>
      </motion.div>
    </motion.div>
  );

  return (
    <div className="relative overflow-clip rounded-[var(--aster-island-radius,16px)]">
      {reveal(right_action, true)}
      {reveal(left_action, false)}
      <motion.div
        className="relative touch-pan-y"
        style={{ x, maskImage }}
        onPanStart={(event, { offset }) => {
          if (event.pointerType === "mouse") return;
          x.stop();
          axis.current = Math.abs(offset.x) > Math.abs(offset.y) ? "x" : "y";
        }}
        onPan={(_, { offset }) => {
          if (axis.current !== "x") return;
          const distance = Math.abs(offset.x);
          const direction = Math.sign(offset.x);
          const extra = Math.max(0, distance - REVEAL);
          x.set(
            direction *
              (Math.min(distance, REVEAL) + Math.min(24, extra * 0.18)),
          );
          const next = distance >= REVEAL ? direction : 0;
          if (next && next !== armed.current) void haptic_swipe_threshold();
          armed.current = next;
        }}
        onPanEnd={(event, { offset }) => {
          const commit =
            event.type === "pointerup" &&
            armed.current !== 0 &&
            armed.current * offset.x >= REVEAL;
          reset();
          if (commit) (offset.x > 0 ? right_action : left_action).on_trigger();
        }}
        onPointerCancel={reset}
      >
        {children}
      </motion.div>
    </div>
  );
}

export const SwipeActions = memo(function SwipeActions({
  island,
  left_action,
  right_action,
  disabled,
  children,
}: SwipeActionsProps) {
  const reduce_motion = use_should_reduce_motion();

  if (island && left_action && right_action) {
    return disabled ? (
      <>{children}</>
    ) : (
      <IslandSwipe
        left_action={left_action}
        right_action={right_action}
        reduce_motion={reduce_motion}
      >
        {children}
      </IslandSwipe>
    );
  }

  return (
    <SwipeActionsView
      disabled={disabled}
      left_action={left_action}
      reduce_motion={reduce_motion}
      right_action={right_action}
      on_threshold_cross={haptic_swipe_threshold}
    >
      {children}
    </SwipeActionsView>
  );
});
