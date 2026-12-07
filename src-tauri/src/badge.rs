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

#[cfg(not(target_os = "macos"))]
use std::sync::atomic::{AtomicBool, Ordering};

#[cfg(not(target_os = "macos"))]
use tauri::Manager;

#[cfg(not(target_os = "macos"))]
static TRAY_SHOWS_UNREAD: AtomicBool = AtomicBool::new(false);

#[cfg(windows)]
static OVERLAY_COUNT: std::sync::atomic::AtomicU32 = std::sync::atomic::AtomicU32::new(0);

#[cfg(any(windows, test))]
fn overlay_index(count: u32) -> Option<usize> {
    if count == 0 {
        None
    } else {
        Some((count.min(100) - 1) as usize)
    }
}

#[cfg(windows)]
fn apply_overlay(window: &tauri::WebviewWindow, count: u32) -> std::result::Result<(), String> {
    match overlay_index(count) {
        None => window.set_overlay_icon(None).map_err(|e| e.to_string()),
        Some(index) => {
            let image = tauri::image::Image::from_bytes(crate::badges_data::BADGES[index])
                .map_err(|e| e.to_string())?;
            window
                .set_overlay_icon(Some(image))
                .map_err(|e| e.to_string())
        }
    }
}

#[cfg(windows)]
pub fn restore_overlay(window: &tauri::WebviewWindow) {
    let count = OVERLAY_COUNT.load(Ordering::SeqCst);
    if count > 0 {
        let _ = apply_overlay(window, count);
    }
}

#[cfg(not(target_os = "macos"))]
fn update_tray_icon(window: &tauri::WebviewWindow, has_unread: bool) {
    if TRAY_SHOWS_UNREAD.load(Ordering::Relaxed) == has_unread {
        return;
    }
    let bytes = if has_unread {
        crate::TRAY_ICON_UNREAD
    } else {
        crate::TRAY_ICON
    };
    let Ok(image) = tauri::image::Image::from_bytes(bytes) else {
        return;
    };
    let state = window.state::<crate::TrayState>();
    let Ok(guard) = state.0.lock() else {
        return;
    };
    if let Some(tray) = guard.as_ref() {
        if tray.set_icon(Some(image)).is_ok() {
            TRAY_SHOWS_UNREAD.store(has_unread, Ordering::Relaxed);
        }
    }
}

#[tauri::command]
pub fn set_unread_badge(window: tauri::WebviewWindow, count: u32) -> std::result::Result<(), String> {
    #[cfg(not(target_os = "macos"))]
    update_tray_icon(&window, count > 0);
    #[cfg(windows)]
    {
        OVERLAY_COUNT.store(count, Ordering::SeqCst);
        apply_overlay(&window, count)
    }
    #[cfg(not(windows))]
    {
        let value = if count == 0 { None } else { Some(count as i64) };
        let _ = window.set_badge_count(value);
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::overlay_index;

    #[test]
    fn clears_the_overlay_at_zero() {
        assert_eq!(overlay_index(0), None);
    }

    #[test]
    fn picks_the_matching_overlay() {
        assert_eq!(overlay_index(1), Some(0));
        assert_eq!(overlay_index(9), Some(8));
        assert_eq!(overlay_index(100), Some(99));
    }

    #[test]
    fn caps_large_counts_at_the_last_overlay() {
        assert_eq!(overlay_index(101), Some(99));
        assert_eq!(overlay_index(u32::MAX), Some(99));
    }
}
