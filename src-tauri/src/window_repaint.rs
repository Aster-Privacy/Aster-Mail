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
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

use tauri::{Manager, PhysicalSize};

use crate::interface_zoom;

const FIRST_PASS_DELAY: Duration = Duration::from_millis(80);
const SECOND_PASS_DELAY: Duration = Duration::from_millis(220);
const FINAL_PASS_DELAY: Duration = Duration::from_millis(600);
const ZOOM_STEP: f64 = 0.01;

const FORCE_PAINT_JS: &str = "void document.body.offsetHeight; window.dispatchEvent(new Event('resize'));";

static REPAINT_RUNNING: AtomicBool = AtomicBool::new(false);

pub fn nudged_zoom(zoom: f64) -> f64 {
    if zoom + ZOOM_STEP <= interface_zoom::ZOOM_MAX {
        zoom + ZOOM_STEP
    } else {
        zoom - ZOOM_STEP
    }
}

pub fn nudged_size(size: PhysicalSize<u32>) -> PhysicalSize<u32> {
    PhysicalSize::new(size.width.saturating_add(1), size.height)
}

fn can_resize_safely(window: &tauri::WebviewWindow) -> bool {
    window.is_resizable().unwrap_or(false)
        && !window.is_maximized().unwrap_or(true)
        && !window.is_fullscreen().unwrap_or(true)
}

fn window_is_showing(window: &tauri::WebviewWindow) -> bool {
    window.is_visible().unwrap_or(false) && !window.is_minimized().unwrap_or(false)
}

fn on_main_thread(app: &tauri::AppHandle, work: impl FnOnce(tauri::WebviewWindow) + Send + 'static) {
    let handle = app.clone();
    let _ = app.run_on_main_thread(move || {
        if let Some(window) = handle.get_webview_window("main") {
            if window_is_showing(&window) {
                work(window);
            }
        }
    });
}

fn first_pass(app: &tauri::AppHandle) -> Option<PhysicalSize<u32>> {
    let (sender, receiver) = std::sync::mpsc::channel();
    on_main_thread(app, move |window| {
        let _ = window.eval(FORCE_PAINT_JS);
        let zoom = interface_zoom::saved_zoom();
        let _ = window.set_zoom(nudged_zoom(zoom));
        let _ = window.set_zoom(zoom);
        let mut original = None;
        if can_resize_safely(&window) {
            if let Ok(size) = window.inner_size() {
                if window.set_size(nudged_size(size)).is_ok() {
                    original = Some(size);
                }
            }
        }
        let _ = sender.send(original);
    });
    receiver
        .recv_timeout(Duration::from_secs(2))
        .ok()
        .flatten()
}

fn second_pass(app: &tauri::AppHandle, original: Option<PhysicalSize<u32>>) {
    on_main_thread(app, move |window| {
        let _ = window.eval(FORCE_PAINT_JS);
        let zoom = interface_zoom::saved_zoom();
        let _ = window.set_zoom(nudged_zoom(zoom));
        let _ = window.set_zoom(zoom);
        let Some(original) = original else { return };
        if !can_resize_safely(&window) {
            return;
        }
        if window.inner_size().ok() == Some(nudged_size(original)) {
            let _ = window.set_size(original);
        }
    });
}

fn final_pass(app: &tauri::AppHandle) {
    on_main_thread(app, |window| {
        let _ = window.eval(FORCE_PAINT_JS);
    });
}

pub fn repaint_after_show(app: &tauri::AppHandle) {
    if REPAINT_RUNNING.swap(true, Ordering::SeqCst) {
        return;
    }
    let app = app.clone();
    std::thread::spawn(move || {
        std::thread::sleep(FIRST_PASS_DELAY);
        let original = first_pass(&app);
        std::thread::sleep(SECOND_PASS_DELAY);
        second_pass(&app, original);
        std::thread::sleep(FINAL_PASS_DELAY);
        final_pass(&app);
        REPAINT_RUNNING.store(false, Ordering::SeqCst);
    });
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn zoom_nudge_stays_inside_the_allowed_range() {
        assert!((nudged_zoom(1.0) - 1.01).abs() < 1e-9);
        assert!((nudged_zoom(interface_zoom::ZOOM_MAX) - 1.99).abs() < 1e-9);
        assert!(nudged_zoom(interface_zoom::ZOOM_MIN) > interface_zoom::ZOOM_MIN);
    }

    #[test]
    fn size_nudge_adds_one_pixel_of_width_only() {
        let nudged = nudged_size(PhysicalSize::new(1280, 800));
        assert_eq!((nudged.width, nudged.height), (1281, 800));
        assert_eq!(nudged_size(PhysicalSize::new(u32::MAX, 5)).width, u32::MAX);
    }
}
