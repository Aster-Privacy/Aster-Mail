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
import compose_default_dark from "@/assets/appearance_previews/compose_default_dark.webp";
import compose_default_light from "@/assets/appearance_previews/compose_default_light.webp";
import compose_fullscreen_dark from "@/assets/appearance_previews/compose_fullscreen_dark.webp";
import compose_fullscreen_light from "@/assets/appearance_previews/compose_fullscreen_light.webp";
import compose_minimized_dark from "@/assets/appearance_previews/compose_minimized_dark.webp";
import compose_minimized_light from "@/assets/appearance_previews/compose_minimized_light.webp";
import theme_amber from "@/assets/appearance_previews/theme_amber.webp";
import theme_aster_blue from "@/assets/appearance_previews/theme_aster_blue.webp";
import theme_black from "@/assets/appearance_previews/theme_black.webp";
import theme_cyan from "@/assets/appearance_previews/theme_cyan.webp";
import theme_dark from "@/assets/appearance_previews/theme_dark.webp";
import theme_emerald from "@/assets/appearance_previews/theme_emerald.webp";
import theme_fuchsia from "@/assets/appearance_previews/theme_fuchsia.webp";
import theme_green from "@/assets/appearance_previews/theme_green.webp";
import theme_indigo from "@/assets/appearance_previews/theme_indigo.webp";
import theme_light from "@/assets/appearance_previews/theme_light.webp";
import theme_lime from "@/assets/appearance_previews/theme_lime.webp";
import theme_orange from "@/assets/appearance_previews/theme_orange.webp";
import theme_pink from "@/assets/appearance_previews/theme_pink.webp";
import theme_purple from "@/assets/appearance_previews/theme_purple.webp";
import theme_rose from "@/assets/appearance_previews/theme_rose.webp";
import theme_slate from "@/assets/appearance_previews/theme_slate.webp";
import theme_system from "@/assets/appearance_previews/theme_system.webp";
import theme_teal from "@/assets/appearance_previews/theme_teal.webp";
import view_fullpage_dark from "@/assets/appearance_previews/view_fullpage_dark.webp";
import view_fullpage_light from "@/assets/appearance_previews/view_fullpage_light.webp";
import view_popup_dark from "@/assets/appearance_previews/view_popup_dark.webp";
import view_popup_light from "@/assets/appearance_previews/view_popup_light.webp";
import view_split_dark from "@/assets/appearance_previews/view_split_dark.webp";
import view_split_light from "@/assets/appearance_previews/view_split_light.webp";

export type ColorThemeName =
  | "purple"
  | "green"
  | "rose"
  | "orange"
  | "teal"
  | "indigo"
  | "amber"
  | "cyan"
  | "slate"
  | "aster-blue"
  | "lime"
  | "fuchsia"
  | "emerald"
  | "pink"
  | "black";

export type ThemePreviewMode = "light" | "dark" | "system" | ColorThemeName;

export type ViewPreviewMode = "popup" | "split" | "fullpage";

export type ComposePreviewMode = "default" | "fullscreen" | "minimized";

export interface PreviewImagePair {
  light: string;
  dark: string;
}

export const THEME_PREVIEW_IMAGES: Record<ThemePreviewMode, string> = {
  system: theme_system,
  light: theme_light,
  dark: theme_dark,
  purple: theme_purple,
  green: theme_green,
  rose: theme_rose,
  orange: theme_orange,
  teal: theme_teal,
  indigo: theme_indigo,
  amber: theme_amber,
  cyan: theme_cyan,
  slate: theme_slate,
  "aster-blue": theme_aster_blue,
  lime: theme_lime,
  fuchsia: theme_fuchsia,
  emerald: theme_emerald,
  pink: theme_pink,
  black: theme_black,
};

export const VIEW_PREVIEW_IMAGES: Record<ViewPreviewMode, PreviewImagePair> = {
  popup: { light: view_popup_light, dark: view_popup_dark },
  split: { light: view_split_light, dark: view_split_dark },
  fullpage: { light: view_fullpage_light, dark: view_fullpage_dark },
};

export const COMPOSE_PREVIEW_IMAGES: Record<
  ComposePreviewMode,
  PreviewImagePair
> = {
  default: {
    light: compose_default_light,
    dark: compose_default_dark,
  },
  fullscreen: {
    light: compose_fullscreen_light,
    dark: compose_fullscreen_dark,
  },
  minimized: {
    light: compose_minimized_light,
    dark: compose_minimized_dark,
  },
};
