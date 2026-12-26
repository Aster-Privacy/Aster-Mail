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
use tauri::{AppHandle, Manager, WebviewWindow};
use windows::Win32::Foundation::{HWND, LPARAM, LRESULT, WPARAM};
use windows::Win32::UI::Shell::{DefSubclassProc, RemoveWindowSubclass, SetWindowSubclass};
use windows::Win32::UI::WindowsAndMessaging::{
    RegisterWindowMessageW, ShowWindow, SWP_NOACTIVATE, SWP_SHOWWINDOW, SW_HIDE, WINDOWPOS,
    WM_NCDESTROY, WM_WINDOWPOSCHANGED, WM_WINDOWPOSCHANGING,
};

use crate::boot_guard;
use crate::window_visibility::{became_visible, shown_action, ShownAction};

const SUBCLASS_ID: usize = 0x4153_4d57;

static TASKBAR_BUTTON_CREATED: std::sync::OnceLock<u32> = std::sync::OnceLock::new();

fn taskbar_button_created_message() -> u32 {
    *TASKBAR_BUTTON_CREATED.get_or_init(|| unsafe {
        RegisterWindowMessageW(windows::core::w!("TaskbarButtonCreated"))
    })
}

pub fn is_taskbar_button_created(message: u32) -> bool {
    let registered = taskbar_button_created_message();
    registered != 0 && message == registered
}

unsafe fn position_flags(lparam: LPARAM) -> u32 {
    let position = lparam.0 as *const WINDOWPOS;
    if position.is_null() {
        0
    } else {
        (*position).flags.0
    }
}

fn suppress_unrequested_show(position: &mut WINDOWPOS, hidden_start: bool) {
    if hidden_start && position.flags.0 & SWP_SHOWWINDOW.0 != 0 {
        position.flags.0 = (position.flags.0 & !SWP_SHOWWINDOW.0) | SWP_NOACTIVATE.0;
    }
}

pub fn watch(window: &WebviewWindow) {
    let hwnd = match window.hwnd() {
        Ok(hwnd) => HWND(hwnd.0),
        Err(error) => {
            boot_guard::log_line(&format!("could not watch the window: {error}"));
            return;
        }
    };
    taskbar_button_created_message();
    let data = Box::into_raw(Box::new(window.app_handle().clone()));
    let installed = unsafe { SetWindowSubclass(hwnd, Some(on_message), SUBCLASS_ID, data as usize) };
    if !installed.as_bool() {
        drop(unsafe { Box::from_raw(data) });
        boot_guard::log_line("could not watch the window");
    }
}

unsafe extern "system" fn on_message(
    hwnd: HWND,
    message: u32,
    wparam: WPARAM,
    lparam: LPARAM,
    _id: usize,
    data: usize,
) -> LRESULT {
    if message == WM_NCDESTROY {
        let _ = RemoveWindowSubclass(hwnd, Some(on_message), SUBCLASS_ID);
        drop(Box::from_raw(data as *mut AppHandle));
    } else if message == WM_WINDOWPOSCHANGING {
        if let Some(position) = (lparam.0 as *mut WINDOWPOS).as_mut() {
            let app = &*(data as *const AppHandle);
            let state = app.state::<boot_guard::BootState>();
            suppress_unrequested_show(position, state.show_was_unrequested());
        }
    } else if message == WM_WINDOWPOSCHANGED && became_visible(message, position_flags(lparam)) {
        let app = (*(data as *const AppHandle)).clone();
        let handle = app.clone();
        let _ = app.run_on_main_thread(move || handle_shown(&handle));
    } else if is_taskbar_button_created(message) {
        let app = (*(data as *const AppHandle)).clone();
        let handle = app.clone();
        let _ = app.run_on_main_thread(move || restore_taskbar_badge(&handle));
    }
    DefSubclassProc(hwnd, message, wparam, lparam)
}

pub fn hide_again(hwnd: HWND, toolkit_hide: impl FnOnce()) {
    toolkit_hide();
    let _ = unsafe { ShowWindow(hwnd, SW_HIDE) };
}

pub fn keep_hidden(window: &WebviewWindow) {
    match window.hwnd() {
        Ok(hwnd) => hide_again(HWND(hwnd.0), || {
            let _ = window.hide();
        }),
        Err(_) => {
            let _ = window.hide();
        }
    }
}

fn restore_taskbar_badge(app: &AppHandle) {
    if let Some(window) = app.get_webview_window("main") {
        crate::badge::restore_overlay(&window);
    }
}

fn handle_shown(app: &AppHandle) {
    let Some(window) = app.get_webview_window("main") else {
        return;
    };
    let state: tauri::State<boot_guard::BootState> = app.state();
    if shown_action(state.show_was_unrequested()) == ShownAction::HideAgain {
        boot_guard::log_line("the window appeared during a hidden start, hiding it again");
        keep_hidden(&window);
        return;
    }
    if boot_guard::restart_if_webview_lost(app) {
        return;
    }
    boot_guard::reload_on_first_show_after_hidden_start(app);
    refresh_webview(&window);
}

fn refresh_webview(window: &WebviewWindow) {
    let result = window.with_webview(|webview| unsafe {
        let controller = webview.controller();
        let _ = controller.SetIsVisible(false);
        let _ = controller.SetIsVisible(true);
        let _ = controller.NotifyParentWindowPositionChanged();
    });
    if let Err(error) = result {
        boot_guard::log_line(&format!("could not refresh the window: {error}"));
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hides_a_window_that_appears_before_anyone_opened_it() {
        assert_eq!(shown_action(true), ShownAction::HideAgain);
    }

    #[test]
    fn refreshes_a_window_that_was_opened_on_purpose() {
        assert_eq!(shown_action(false), ShownAction::Refresh);
    }

    #[test]
    fn reads_the_show_flag_from_a_position_change() {
        let mut position = WINDOWPOS::default();
        position.flags.0 = crate::window_visibility::WINDOW_POS_SHOW_FLAG;
        let lparam = LPARAM(&position as *const WINDOWPOS as isize);
        assert!(became_visible(
            windows::Win32::UI::WindowsAndMessaging::WM_WINDOWPOSCHANGED,
            unsafe { position_flags(lparam) }
        ));
        assert_eq!(unsafe { position_flags(LPARAM(0)) }, 0);
    }

    #[test]
    fn prevents_an_unrequested_show_before_the_window_becomes_visible() {
        use windows::Win32::UI::WindowsAndMessaging::{SWP_NOMOVE, SWP_NOSIZE};

        let mut position = WINDOWPOS::default();
        position.flags = SWP_SHOWWINDOW | SWP_NOMOVE | SWP_NOSIZE;
        suppress_unrequested_show(&mut position, true);
        assert_eq!(position.flags, SWP_NOACTIVATE | SWP_NOMOVE | SWP_NOSIZE);
    }

    #[test]
    fn leaves_requested_shows_and_hidden_resizes_untouched() {
        let mut position = WINDOWPOS::default();
        position.flags = SWP_SHOWWINDOW;
        suppress_unrequested_show(&mut position, false);
        assert_eq!(position.flags, SWP_SHOWWINDOW);

        position.flags = Default::default();
        suppress_unrequested_show(&mut position, true);
        assert_eq!(position.flags.0, 0);
    }

    #[test]
    fn hides_a_window_that_was_shown_behind_the_toolkit() {
        use tao::platform::windows::{EventLoopBuilderExtWindows, WindowExtWindows};
        use windows::Win32::UI::WindowsAndMessaging::{IsWindowVisible, SW_SHOW};

        let event_loop = tao::event_loop::EventLoopBuilder::<()>::new()
            .with_any_thread(true)
            .build();
        let window = tao::window::WindowBuilder::new()
            .with_visible(false)
            .build(&event_loop)
            .unwrap();
        let hwnd = HWND(window.hwnd() as *mut core::ffi::c_void);
        let _ = unsafe { ShowWindow(hwnd, SW_SHOW) };
        assert!(unsafe { IsWindowVisible(hwnd) }.as_bool());

        hide_again(hwnd, || window.set_visible(false));

        assert!(!unsafe { IsWindowVisible(hwnd) }.as_bool());
    }

    #[test]
    fn recognizes_a_new_taskbar_button() {
        let registered = taskbar_button_created_message();
        assert_ne!(registered, 0);
        assert!(is_taskbar_button_created(registered));
        assert!(!is_taskbar_button_created(WM_NCDESTROY));
        assert!(!is_taskbar_button_created(0));
    }
}
