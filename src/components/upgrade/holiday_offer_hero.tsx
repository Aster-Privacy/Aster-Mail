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
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import holiday_photo_light_url from "@/assets/holiday_offer_photo_light.webp";
import holiday_photo_dark_url from "@/assets/holiday_offer_photo_dark.webp";
import text_logo_url from "@/assets/text_logo.webp";
import special_offer_wordmark_url from "@/assets/special_offer_wordmark.webp";
import { use_should_reduce_motion } from "@/provider";
import { use_i18n } from "@/lib/i18n/context";
import { use_host_appearance } from "@/components/layout/use_host_appearance";

const STAGE_WIDTH = 720;
const STAGE_HEIGHT = 288;
const LOOP_SECONDS = 16;
const STILL_SECONDS = 1.2;
const TAU = Math.PI * 2;
const FLAKE_MARGIN = 14;
const FLAKE_SPAN = STAGE_HEIGHT + 2 * FLAKE_MARGIN;

interface Flake {
  z: number;
  x: number;
  y: number;
  r: number;
  k: number;
  a_light: number;
  a_dark: number;
  sw: number;
  sm: number;
  ph: number;
  sw2: number;
  ph2: number;
}

function build_flakes(): Flake[] {
  let seed = 20261204;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;

    return seed / 4294967296;
  };
  const flakes: Flake[] = [];
  const add = (count: number, z0: number, z1: number, x_min: number) => {
    for (let i = 0; i < count; i++) {
      const z = z0 + (z1 - z0) * rnd();

      flakes.push({
        z,
        x: x_min + (STAGE_WIDTH + 20 - x_min) * rnd() - 10,
        y: rnd() * FLAKE_SPAN,
        r: 0.8 + z * z * 3.4,
        k: z < 0.34 ? 1 : z < 0.72 ? 2 : 3,
        a_light: 0.62 + 0.38 * z,
        a_dark: 0.5 + 0.38 * z,
        sw: 4 + 14 * z * rnd() + 4 * rnd(),
        sm: rnd() < 0.5 ? 1 : 2,
        ph: rnd() * TAU,
        sw2: 1.5 + 2.5 * rnd(),
        ph2: rnd() * TAU,
      });
    }
  };

  add(210, 0, 0.34, 0);
  add(105, 0.34, 0.72, 0);
  add(16, 0.78, 1, 380);

  return flakes.sort((p, q) => p.z - q.z);
}

function smooth_step(edge0: number, edge1: number, x: number): number {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));

  return t * t * (3 - 2 * t);
}

function build_sprite(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");

  canvas.width = 64;
  canvas.height = 64;

  const context = canvas.getContext("2d");

  if (context) {
    const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);

    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.42, "rgba(255,255,255,.95)");
    gradient.addColorStop(0.62, "rgba(255,255,255,.45)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 64, 64);
  }

  return canvas;
}

function draw_snow(
  context: CanvasRenderingContext2D,
  sprite: HTMLCanvasElement,
  flakes: Flake[],
  seconds: number,
  is_dark: boolean,
): void {
  const u =
    (((seconds % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS) / LOOP_SECONDS;

  context.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
  for (const flake of flakes) {
    const y =
      ((flake.y + flake.k * FLAKE_SPAN * u) % FLAKE_SPAN) - FLAKE_MARGIN;
    const x =
      flake.x +
      flake.sw * Math.sin(TAU * flake.sm * u + flake.ph) +
      flake.sw2 * Math.sin(TAU * 3 * u + flake.ph2);
    const text_fade = 0.42 + 0.58 * smooth_step(250, 400, x);
    const ground_fade = 1 - 0.85 * smooth_step(250, 290, y);
    const alpha =
      (is_dark ? flake.a_dark : flake.a_light) * text_fade * ground_fade;

    if (alpha < 0.02) continue;

    const size = flake.r * (flake.z > 0.75 ? 3.2 : 2.6);

    if (!is_dark && flake.z > 0.2) {
      context.globalAlpha = alpha * 0.22;
      context.drawImage(
        sprite,
        x - size / 2 + 0.3,
        y - size / 2 + 0.6,
        size,
        size,
      );
    }
    context.globalAlpha = alpha;
    context.drawImage(sprite, x - size / 2, y - size / 2, size, size);
  }
  context.globalAlpha = 1;
}

interface HolidayOfferHeroProps {
  percent_off: number;
  duration_months: number;
  plan_name?: string;
  is_gift: boolean;
  on_ready?: () => void;
  class_name?: string;
  ends_on?: string | null;
  show_snow?: boolean;
}

export function HolidayOfferHero({
  percent_off,
  duration_months,
  plan_name,
  is_gift,
  on_ready,
  class_name,
  ends_on,
  show_snow = true,
}: HolidayOfferHeroProps) {
  const { t } = use_i18n();
  const reduce_motion = use_should_reduce_motion();
  const is_dark = use_host_appearance().theme === "dark";
  const hero_ref = useRef<HTMLDivElement | null>(null);
  const canvas_ref = useRef<HTMLCanvasElement | null>(null);
  const on_ready_ref = useRef(on_ready);
  const [scale, set_scale] = useState(0);

  on_ready_ref.current = on_ready;
  const photo_url = is_dark ? holiday_photo_dark_url : holiday_photo_light_url;

  useLayoutEffect(() => {
    const hero = hero_ref.current;

    if (!hero) return;

    const fit = () => set_scale(hero.clientWidth / STAGE_WIDTH);
    const observer = new ResizeObserver(fit);

    fit();
    observer.observe(hero);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let is_active = true;
    const image = new Image();
    const finish = () => {
      if (is_active) on_ready_ref.current?.();
    };

    image.onload = finish;
    image.onerror = finish;
    image.src = photo_url;
    if (image.complete) finish();

    return () => {
      is_active = false;
    };
  }, [photo_url]);

  useEffect(() => {
    const canvas = canvas_ref.current;
    const context = canvas?.getContext("2d");

    if (!show_snow || !canvas || !context) return;

    context.setTransform(2, 0, 0, 2, 0, 0);

    const flakes = build_flakes();
    const sprite = build_sprite();

    draw_snow(context, sprite, flakes, STILL_SECONDS, is_dark);
    if (reduce_motion) return;

    let frame = 0;
    const start = performance.now() - STILL_SECONDS * 1000;
    const tick = (now: number) => {
      draw_snow(context, sprite, flakes, (now - start) / 1000, is_dark);
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [is_dark, reduce_motion, show_snow]);

  return (
    <div
      ref={hero_ref}
      className={
        class_name ? `holiday_offer_hero ${class_name}` : "holiday_offer_hero"
      }
      data-dark={is_dark || undefined}
      dir="ltr"
      onDragStart={(event) => event.preventDefault()}
    >
      <div
        aria-hidden="true"
        className="holiday_offer_stage"
        style={{
          backgroundImage: `url(${photo_url})`,
          transform: `scale(${scale})`,
        }}
      >
        <div className="holiday_offer_veil" />
        <div className="holiday_offer_fade" />
        {show_snow && (
          <canvas
            ref={canvas_ref}
            className="holiday_offer_snow"
            height={STAGE_HEIGHT * 2}
            width={STAGE_WIDTH * 2}
          />
        )}
        {is_gift ? (
          <div className="holiday_offer_gift_line">
            <p className="holiday_offer_gift_title">
              {t("settings.gift_hero_line", { percent: String(percent_off) })}
            </p>
            {ends_on && (
              <p className="holiday_offer_gift_ends">
                {t("settings.gift_offer_ends_on", { date: ends_on })}
              </p>
            )}
          </div>
        ) : (
          <div className="holiday_offer_value">
            <span className="holiday_offer_big">
              <span className="holiday_offer_num">{percent_off}</span>
              <span className="holiday_offer_stack">
                <span className="holiday_offer_pct">%</span>
                <span className="holiday_offer_off">
                  {t("settings.holiday_offer_hero_off")}
                </span>
              </span>
            </span>
            <span className="holiday_offer_sub">
              {t("settings.holiday_offer_hero_first_months", {
                months: String(duration_months),
              })}
            </span>
          </div>
        )}
      </div>
      <div className="holiday_offer_lockup">
        <img
          alt="Aster"
          className="holiday_offer_wordmark"
          draggable={false}
          src={is_dark ? special_offer_wordmark_url : text_logo_url}
        />
        {!is_gift && plan_name && (
          <span className="holiday_offer_plan">{plan_name}</span>
        )}
      </div>
    </div>
  );
}
