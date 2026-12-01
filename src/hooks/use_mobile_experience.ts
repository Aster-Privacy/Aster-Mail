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
import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { has_tauri_runtime } from "@/lib/tauri_runtime";

export const MOBILE_EXPERIENCE_BREAKPOINT_PX = 768;

export function short_viewport_side(): number {
  return Math.min(window.innerWidth, window.innerHeight);
}

export function compute_is_mobile_experience(): boolean {
  if (Capacitor.isNativePlatform()) return true;
  if (has_tauri_runtime()) return false;

  const params = new URLSearchParams(window.location.search);
  const override = params.get("mobile");

  if (override === "true") return true;
  if (override === "false") return false;

  const ua = navigator.userAgent.toLowerCase();
  const is_mobile_ua = /android|iphone|ipad|ipod|mobile/i.test(ua);
  const is_narrow = short_viewport_side() < MOBILE_EXPERIENCE_BREAKPOINT_PX;

  return is_mobile_ua && is_narrow;
}

export function use_mobile_experience(): boolean {
  const [is_mobile, set_is_mobile] = useState(compute_is_mobile_experience);

  useEffect(() => {
    const handle_change = () => set_is_mobile(compute_is_mobile_experience());

    window.addEventListener("resize", handle_change);
    window.addEventListener("orientationchange", handle_change);

    return () => {
      window.removeEventListener("resize", handle_change);
      window.removeEventListener("orientationchange", handle_change);
    };
  }, []);

  return is_mobile;
}
