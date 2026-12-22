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
const BACK_BUTTON = 3;
const FORWARD_BUTTON = 4;

function is_history_button(event: MouseEvent): boolean {
  return event.button === BACK_BUTTON || event.button === FORWARD_BUTTON;
}

function hold_history_button(event: Event) {
  if (is_history_button(event as MouseEvent)) event.preventDefault();
}

function step_history(event: Event) {
  const mouse_event = event as MouseEvent;

  if (!is_history_button(mouse_event)) return;
  mouse_event.preventDefault();

  if (mouse_event.button === BACK_BUTTON) {
    window.history.back();

    return;
  }

  window.history.forward();
}

export function bind_mouse_history_buttons(target: EventTarget): () => void {
  target.addEventListener("mousedown", hold_history_button, true);
  target.addEventListener("mouseup", step_history, true);

  return () => {
    target.removeEventListener("mousedown", hold_history_button, true);
    target.removeEventListener("mouseup", step_history, true);
  };
}
