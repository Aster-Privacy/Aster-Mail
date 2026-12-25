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
export interface Palette {
  background: string;
  text: string;
  muted: string;
  border: string;
  primary: string;
  primary_text: string;
}

const LIGHT: Palette = {
  background: "#ffffff",
  text: "#111827",
  muted: "#4b5563",
  border: "#d1d5db",
  primary: "#2563eb",
  primary_text: "#ffffff",
};

const DARK: Palette = {
  background: "#111214",
  text: "#f3f4f6",
  muted: "#9ca3af",
  border: "#374151",
  primary: "#3b82f6",
  primary_text: "#ffffff",
};

export function pick_palette(view: Window): Palette {
  try {
    return view.matchMedia("(prefers-color-scheme: dark)").matches
      ? DARK
      : LIGHT;
  } catch {
    return LIGHT;
  }
}

export function prepare_body(doc: Document, palette: Palette): HTMLElement {
  const body = doc.body;

  body.replaceChildren();
  body.style.margin = "0";
  body.style.minHeight = "100vh";
  body.style.display = "flex";
  body.style.alignItems = "center";
  body.style.justifyContent = "center";
  body.style.background = palette.background;
  body.style.color = palette.text;
  body.style.fontFamily =
    "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";

  const panel = doc.createElement("main");

  panel.style.maxWidth = "360px";
  panel.style.padding = "24px";
  panel.style.boxSizing = "border-box";
  body.appendChild(panel);

  return panel;
}

export function make_button(
  doc: Document,
  label: string,
  palette: Palette,
  primary: boolean,
): HTMLButtonElement {
  const button = doc.createElement("button");

  button.type = "button";
  button.textContent = label;
  button.style.flex = "1";
  button.style.padding = "10px 16px";
  button.style.borderRadius = "8px";
  button.style.fontSize = "14px";
  button.style.fontWeight = "600";
  button.style.cursor = "pointer";
  button.style.border = `1px solid ${primary ? palette.primary : palette.border}`;
  button.style.background = primary ? palette.primary : "transparent";
  button.style.color = primary ? palette.primary_text : palette.text;

  return button;
}

export function show_approval_message(
  doc: Document,
  view: Window,
  text: string,
): void {
  const panel = prepare_body(doc, pick_palette(view));
  const message = doc.createElement("p");

  message.textContent = text;
  message.style.fontSize = "15px";
  message.style.textAlign = "center";
  panel.appendChild(message);
}
