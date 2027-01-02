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
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod address_race;
mod badge;
mod badges_data;
mod boot_guard;
#[cfg(all(test, target_os = "linux"))]
mod dbus_header_tests;
mod default_mail;
#[cfg(all(unix, not(target_os = "macos")))]
mod default_mail_linux;
#[cfg(any(unix, test))]
mod default_mail_store;
mod device;
mod downloads;
mod download_folder;
#[cfg(all(unix, not(target_os = "macos")))]
mod download_origin;
#[cfg(all(unix, not(target_os = "macos")))]
mod external_link;
#[cfg(all(unix, not(target_os = "macos")))]
mod flatpak;
mod http_client;
mod sync_socket;
mod interface_zoom;
mod launch_at_login;
#[cfg(all(unix, not(target_os = "macos")))]
mod linux_rendering;
mod mail_notification;
mod package_managed;
mod translation_assets;
mod window_fit;
#[cfg(windows)]
mod window_show_watch;
mod window_theme;
#[cfg(any(windows, test))]
mod window_visibility;
#[cfg(all(unix, not(target_os = "macos")))]
mod spell_check;
#[cfg(all(unix, not(target_os = "macos")))]
mod webview_recovery;
#[cfg(all(unix, not(target_os = "macos")))]
mod window_repaint;

use std::sync::Mutex;
#[cfg(not(target_os = "macos"))]
use tauri::menu::Submenu;
use tauri::{
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
    webview::{DownloadEvent, NewWindowResponse},
    Emitter, Manager, State, Url, WindowEvent,
};
use tauri_plugin_window_state::{AppHandleExt, StateFlags};

const LINK_ACTIVATED_EVENT: &str = "aster://link-activated";

pub(crate) const RELOAD_WITHOUT_OPEN_EMAIL_JS: &str =
    "history.replaceState(history.state, '', location.pathname + location.search); location.reload();";

const APP_NAVIGATION_HOSTS: &[&str] = &[
    "tauri.localhost",
    "asset.localhost",
    "ipc.localhost",
    "app.astermail.org",
    "challenges.cloudflare.com",
    "js.stripe.com",
    "hooks.stripe.com",
    "api.stripe.com",
    "m.stripe.network",
    "r.stripe.com",
    "q.stripe.com",
    "checkout.stripe.com",
    "billing.stripe.com",
    "pm-redirects.stripe.com",
];

const DEV_NAVIGATION_HOSTS: &[&str] = &["localhost", "127.0.0.1"];

const APP_NAVIGATION_SUFFIXES: &[&str] = &[
    ".js.stripe.com",
    ".stripe.network",
];

const APP_ONION_HOSTS: &[&str] = &[
    "asterwkopxf427ndjpgco5swerhivljvwcsggsxmfgmve4awbahpcrqd.onion",
    "asterabf3d5xhqtphx5u462oegteygodgae5y542vmcai22ipkd3ojqd.onion",
];

const INTERNAL_SCHEMES: &[&str] = &["about", "blob", "tauri", "asset", "ipc"];

const FORWARDED_SCHEMES: &[&str] = &["http", "https", "mailto", "aster"];

fn is_app_navigation(url: &Url) -> bool {
    is_app_navigation_for_build(url, cfg!(debug_assertions))
}

fn is_app_navigation_for_build(url: &Url, allow_dev_hosts: bool) -> bool {
    if INTERNAL_SCHEMES.contains(&url.scheme()) {
        return true;
    }

    if !matches!(url.scheme(), "http" | "https") {
        return false;
    }

    let Some(host) = url.host_str() else {
        return false;
    };
    let host = host.to_ascii_lowercase();

    APP_NAVIGATION_HOSTS.iter().any(|entry| host == *entry)
        || (allow_dev_hosts && DEV_NAVIGATION_HOSTS.iter().any(|entry| host == *entry))
        || APP_ONION_HOSTS.iter().any(|entry| host == *entry)
        || APP_NAVIGATION_SUFFIXES
            .iter()
            .any(|suffix| host.ends_with(suffix))
}

fn should_forward_to_app(url: &Url) -> bool {
    FORWARDED_SCHEMES.contains(&url.scheme())
}

fn unique_download_path(dir: &std::path::Path, suggested: &std::path::Path) -> std::path::PathBuf {
    let file_name = suggested
        .file_name()
        .and_then(|name| name.to_str())
        .filter(|name| !name.is_empty())
        .unwrap_or("download");
    let stem = std::path::Path::new(file_name)
        .file_stem()
        .and_then(|value| value.to_str())
        .unwrap_or("download");
    let extension = std::path::Path::new(file_name)
        .extension()
        .and_then(|value| value.to_str())
        .map(|value| format!(".{value}"))
        .unwrap_or_default();
    let mut candidate = dir.join(file_name);
    let mut counter = 1;

    while candidate.exists() {
        candidate = dir.join(format!("{stem} ({counter}){extension}"));
        counter += 1;
    }

    candidate
}

#[cfg(any(target_os = "macos", test))]
fn quarantine_attribute_value(epoch_seconds: u64) -> String {
    format!("0081;{epoch_seconds:x};Aster Mail;")
}

#[cfg(target_os = "macos")]
fn mark_download_quarantined(path: &std::path::Path) {
    let epoch_seconds = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|elapsed| elapsed.as_secs())
        .unwrap_or(0);
    let _ = std::process::Command::new("/usr/bin/xattr")
        .arg("-w")
        .arg("com.apple.quarantine")
        .arg(quarantine_attribute_value(epoch_seconds))
        .arg(path)
        .status();
}

#[cfg(windows)]
fn mark_download_quarantined(path: &std::path::Path) {
    downloads::mark_from_internet(path);
}

#[cfg(all(unix, not(target_os = "macos")))]
fn mark_download_quarantined(path: &std::path::Path) {
    download_origin::mark_download(path);
}

fn resolve_download_destination(app: &tauri::AppHandle, destination: &mut std::path::PathBuf) {
    if let Some(folder) = download_folder::active_folder() {
        let suggested = download_folder::suggested_name(destination);
        *destination = unique_download_path(&folder, &suggested);
        return;
    }

    if destination.is_absolute() {
        return;
    }

    let Ok(dir) = app.path().download_dir() else {
        return;
    };

    if std::fs::create_dir_all(&dir).is_err() {
        return;
    }

    *destination = unique_download_path(&dir, destination);
}

#[cfg(target_os = "macos")]
const TRAY_ICON: &[u8] = include_bytes!("../icons/icon_macos_template.png");
#[cfg(windows)]
const TRAY_ICON: &[u8] = include_bytes!("../icons/32x32.png");
#[cfg(windows)]
const TRAY_ICON_UNREAD: &[u8] = include_bytes!("../icons/tray_unread_32x32.png");
#[cfg(all(unix, not(target_os = "macos")))]
const TRAY_ICON: &[u8] = include_bytes!("../icons/icon_hires.png");
#[cfg(all(unix, not(target_os = "macos")))]
const TRAY_ICON_UNREAD: &[u8] = include_bytes!("../icons/tray_unread_hires.png");

fn window_state_flags() -> StateFlags {
    StateFlags::SIZE | StateFlags::POSITION | StateFlags::MAXIMIZED
}

struct TrayState(Mutex<Option<tauri::tray::TrayIcon>>);

struct TrayMenuItems {
    show: MenuItem<tauri::Wry>,
    quit: MenuItem<tauri::Wry>,
    #[cfg(not(target_os = "macos"))]
    troubleshooting: Submenu<tauri::Wry>,
    #[cfg(not(target_os = "macos"))]
    compat_on: MenuItem<tauri::Wry>,
    #[cfg(not(target_os = "macos"))]
    compat_off: MenuItem<tauri::Wry>,
    #[cfg(not(target_os = "macos"))]
    display_reset: MenuItem<tauri::Wry>,
}

struct TrayMenuState(Mutex<Option<TrayMenuItems>>);

struct CloseToTrayState(Mutex<bool>);

const TRAY_BLUR_GRACE: std::time::Duration = std::time::Duration::from_millis(400);

#[derive(Default)]
struct TrayToggleState {
    last_blur: Mutex<Option<std::time::Instant>>,
    hide_on_release: Mutex<Option<bool>>,
}

fn tray_click_hides(
    visible: bool,
    minimized: bool,
    focused: bool,
    since_blur: Option<std::time::Duration>,
) -> bool {
    visible && !minimized && (focused || since_blur.is_some_and(|elapsed| elapsed <= TRAY_BLUR_GRACE))
}

#[cfg(any(target_os = "macos", test))]
#[derive(Default)]
struct DockPresenceState {
    hide_on_close: std::sync::atomic::AtomicBool,
    hidden: std::sync::atomic::AtomicBool,
}

#[cfg(any(target_os = "macos", test))]
impl DockPresenceState {
    fn set_hide_on_close(&self, enabled: bool) {
        self.hide_on_close
            .store(enabled, std::sync::atomic::Ordering::SeqCst);
    }

    fn begin_leave(&self) -> bool {
        use std::sync::atomic::Ordering;

        self.hide_on_close.load(Ordering::SeqCst) && !self.hidden.swap(true, Ordering::SeqCst)
    }

    fn cancel_leave(&self) {
        self.hidden
            .store(false, std::sync::atomic::Ordering::SeqCst);
    }

    fn begin_return(&self) -> bool {
        self.hidden.swap(false, std::sync::atomic::Ordering::SeqCst)
    }
}

#[derive(serde::Deserialize)]
struct TrayLabels {
    show: String,
    quit: String,
    troubleshooting: String,
    compat_on: String,
    compat_off: String,
    display_reset: String,
}

#[tauri::command]
fn set_tray_labels(state: State<TrayMenuState>, labels: TrayLabels) {
    let Ok(guard) = state.0.lock() else { return };
    let Some(items) = guard.as_ref() else { return };
    let _ = items.show.set_text(&labels.show);
    let _ = items.quit.set_text(&labels.quit);
    #[cfg(not(target_os = "macos"))]
    {
        let _ = items.troubleshooting.set_text(&labels.troubleshooting);
        let _ = items.compat_on.set_text(&labels.compat_on);
        let _ = items.compat_off.set_text(&labels.compat_off);
        let _ = items.display_reset.set_text(&labels.display_reset);
    }
    #[cfg(target_os = "macos")]
    {
        let _ = &labels.troubleshooting;
        let _ = &labels.compat_on;
        let _ = &labels.compat_off;
        let _ = &labels.display_reset;
    }
}

#[tauri::command]
fn set_tray_visible(state: State<TrayState>, visible: bool) {
    let Ok(guard) = state.0.lock() else { return };
    if let Some(tray) = guard.as_ref() {
        let _ = tray.set_visible(visible);
    }
}

#[tauri::command]
fn set_close_to_tray(state: State<CloseToTrayState>, enabled: bool) {
    if let Ok(mut guard) = state.0.lock() {
        *guard = enabled;
    }
}

#[tauri::command]
fn hide_dock_on_close_supported() -> bool {
    cfg!(target_os = "macos")
}

#[cfg(target_os = "macos")]
#[tauri::command]
fn set_hide_dock_on_close(
    app: tauri::AppHandle,
    state: State<DockPresenceState>,
    enabled: bool,
) -> std::result::Result<(), String> {
    state.set_hide_on_close(enabled);
    if !enabled {
        restore_dock_presence(&app);
    } else if app
        .get_webview_window("main")
        .and_then(|window| window.is_visible().ok())
        == Some(false)
        && tray_available(&app)
    {
        leave_dock_after_close(&app);
    }
    Ok(())
}

#[cfg(not(target_os = "macos"))]
#[tauri::command]
fn set_hide_dock_on_close(enabled: bool) -> std::result::Result<(), String> {
    let _ = enabled;
    Err("hiding from the Dock is only available on macOS".into())
}

#[cfg(target_os = "macos")]
fn leave_dock_after_close(app: &tauri::AppHandle) {
    let Some(state) = app.try_state::<DockPresenceState>() else {
        return;
    };
    if !state.begin_leave() {
        return;
    }
    if let Err(error) = app.set_activation_policy(tauri::ActivationPolicy::Accessory) {
        state.cancel_leave();
        tracing::warn!(%error, "could not hide the app from the Dock");
    }
}

#[cfg(target_os = "macos")]
fn restore_dock_presence(app: &tauri::AppHandle) {
    let Some(state) = app.try_state::<DockPresenceState>() else {
        return;
    };
    if !state.begin_return() {
        return;
    }
    if let Err(error) = app.set_activation_policy(tauri::ActivationPolicy::Regular) {
        tracing::warn!(%error, "could not return the app to the Dock");
    }
}

fn show_main_window(app: &tauri::AppHandle) {
    #[cfg(target_os = "macos")]
    restore_dock_presence(app);
    #[cfg(windows)]
    app.state::<boot_guard::BootState>().note_show_requested();
    boot_guard::reload_on_first_show_after_hidden_start(app);
    if let Some(window) = app.get_webview_window("main") {
        #[cfg(all(unix, not(target_os = "macos")))]
        let was_away = !window.is_visible().unwrap_or(true) || window.is_minimized().unwrap_or(false);
        let _ = window.show();
        let _ = window.unminimize();
        let _ = window.set_focus();
        #[cfg(all(unix, not(target_os = "macos")))]
        if was_away {
            window_repaint::repaint_after_show(app);
        }
    }
}

fn hide_main_window_to_tray(app: &tauri::AppHandle) {
    let Some(window) = app.get_webview_window("main") else {
        return;
    };
    let _ = app.save_window_state(window_state_flags());
    let _ = window.hide();
    #[cfg(target_os = "macos")]
    leave_dock_after_close(app);
}

fn tray_click_should_hide(app: &tauri::AppHandle) -> bool {
    let Some(window) = app.get_webview_window("main") else {
        return false;
    };
    let since_blur = app
        .state::<TrayToggleState>()
        .last_blur
        .lock()
        .ok()
        .and_then(|guard| guard.map(|instant| instant.elapsed()));
    tray_click_hides(
        window.is_visible().unwrap_or(false),
        window.is_minimized().unwrap_or(false),
        window.is_focused().unwrap_or(false),
        since_blur,
    )
}

fn handle_tray_left_click(app: &tauri::AppHandle, button_state: MouseButtonState) {
    let toggle = app.state::<TrayToggleState>();
    match button_state {
        MouseButtonState::Down => {
            let hide = tray_click_should_hide(app);
            if let Ok(mut pending) = toggle.hide_on_release.lock() {
                *pending = Some(hide);
            }
        }
        MouseButtonState::Up => {
            let pending = toggle
                .hide_on_release
                .lock()
                .ok()
                .and_then(|mut pending| pending.take());
            if pending.unwrap_or_else(|| tray_click_should_hide(app)) {
                hide_main_window_to_tray(app);
            } else {
                show_main_window(app);
            }
        }
    }
}

#[tauri::command]
fn set_tray_tooltip(state: State<TrayState>, tooltip: String) {
    let Ok(guard) = state.0.lock() else { return };
    if let Some(tray) = guard.as_ref() {
        let _ = tray.set_tooltip(Some(&tooltip));
    }
}

#[cfg(windows)]
fn watch_webview_processes(window: &tauri::WebviewWindow) {
    use webview2_com::Microsoft::Web::WebView2::Win32::{
        COREWEBVIEW2_PROCESS_FAILED_KIND, COREWEBVIEW2_PROCESS_FAILED_KIND_BROWSER_PROCESS_EXITED,
        COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED,
        COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_UNRESPONSIVE,
    };
    use webview2_com::ProcessFailedEventHandler;

    let app = window.app_handle().clone();
    let result = window.with_webview(move |webview| unsafe {
        let Ok(core) = webview.controller().CoreWebView2() else {
            boot_guard::log_line("could not watch webview processes");
            return;
        };
        let handler = ProcessFailedEventHandler::create(Box::new(move |_, args| {
            let mut kind = COREWEBVIEW2_PROCESS_FAILED_KIND::default();
            if let Some(args) = args {
                let _ = args.ProcessFailedKind(&mut kind);
            }
            if kind == COREWEBVIEW2_PROCESS_FAILED_KIND_BROWSER_PROCESS_EXITED {
                boot_guard::handle_webview_process_failure(&app, true);
            } else if kind == COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_EXITED
                || kind == COREWEBVIEW2_PROCESS_FAILED_KIND_RENDER_PROCESS_UNRESPONSIVE
            {
                boot_guard::handle_webview_process_failure(&app, false);
            }
            Ok(())
        }));
        let mut token = 0i64;
        if core.add_ProcessFailed(&handler, &mut token).is_err() {
            boot_guard::log_line("could not watch webview processes");
        }
    });
    if let Err(error) = result {
        boot_guard::log_line(&format!("could not watch webview processes: {error}"));
    }
}

#[tauri::command]
fn frontend_ready(state: State<boot_guard::BootState>) {
    state.mark_script_ran();
    #[cfg(all(unix, not(target_os = "macos")))]
    boot_guard::clear_launch_attempts();
}

#[tauri::command]
fn frontend_painted(state: State<boot_guard::BootState>) {
    state.mark_painted();
}

#[tauri::command]
fn set_content_protection(window: tauri::WebviewWindow, enabled: bool) -> std::result::Result<(), String> {
    window
        .set_content_protected(enabled)
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn print_webview(window: tauri::WebviewWindow) -> std::result::Result<(), String> {
    window.print().map_err(|e| e.to_string())
}

#[cfg(target_os = "macos")]
fn open_in_default_handler(app: &tauri::AppHandle, url: String) {
    let _ = app.run_on_main_thread(move || {
        use objc2_app_kit::NSWorkspace;
        use objc2_foundation::{NSString, NSURL};

        let target = NSURL::URLWithString(&NSString::from_str(&url));

        if let Some(target) = target {
            NSWorkspace::sharedWorkspace().openURL(&target);
        }
    });
}

#[cfg(target_os = "macos")]
fn exit_cleanly_on_power_off(app: &tauri::AppHandle) {
    use block2::RcBlock;
    use objc2_app_kit::{NSWorkspace, NSWorkspaceWillPowerOffNotification};
    use objc2_foundation::NSNotification;
    use std::ptr::NonNull;

    let handle = app.clone();
    let on_power_off = RcBlock::new(move |_: NonNull<NSNotification>| {
        handle.exit(0);
    });
    let center = NSWorkspace::sharedWorkspace().notificationCenter();
    let observer = unsafe {
        center.addObserverForName_object_queue_usingBlock(
            Some(NSWorkspaceWillPowerOffNotification),
            None,
            None,
            &on_power_off,
        )
    };
    std::mem::forget(observer);
}

#[tauri::command]
async fn open_external_url(app: tauri::AppHandle, url: String) -> std::result::Result<(), String> {
    if url.chars().any(|c| c.is_control() || c.is_whitespace()) {
        return Err("url contains invalid characters".into());
    }

    let parsed = reqwest::Url::parse(&url).map_err(|_| "invalid url".to_string())?;
    match parsed.scheme() {
        "https" | "http" => {
            if parsed.host_str().map(|h| h.is_empty()).unwrap_or(true) {
                return Err("url must have a host".into());
            }
        }
        "mailto" => {}
        _ => return Err("scheme not allowed".into()),
    }

    #[cfg(target_os = "macos")]
    {
        open_in_default_handler(&app, url);

        Ok(())
    }

    #[cfg(all(unix, not(target_os = "macos")))]
    {
        let _ = &app;

        external_link::open_url(&url).await
    }

    #[cfg(not(unix))]
    {
        tauri::async_runtime::spawn_blocking(move || {
            use tauri_plugin_shell::ShellExt;

            #[allow(deprecated)]
            app.shell().open(&url, None).map_err(|e| e.to_string())
        })
        .await
        .map_err(|e| e.to_string())?
    }
}

#[cfg(all(unix, not(target_os = "macos")))]
fn ensure_system_wayland() {
    use std::os::unix::process::CommandExt;

    if std::env::var("_ASTER_REEXEC").is_ok() {
        return;
    }

    if std::env::var("APPIMAGE").is_err() {
        return;
    }

    let multiarch_dir = format!("/usr/lib/{}-linux-gnu", std::env::consts::ARCH);

    let system_lib = [
        "/usr/lib64/libwayland-client.so.0".to_string(),
        "/usr/lib64/libwayland-client.so".to_string(),
        format!("{multiarch_dir}/libwayland-client.so.0"),
        format!("{multiarch_dir}/libwayland-client.so"),
        "/usr/lib/libwayland-client.so.0".to_string(),
        "/usr/lib/libwayland-client.so".to_string(),
    ].iter().find(|p| std::path::Path::new(p).exists()).cloned();

    let system_lib = match system_lib {
        Some(lib) => lib,
        None => {
            let lib_dirs = [
                "/usr/lib64".to_string(),
                "/usr/lib".to_string(),
                multiarch_dir,
            ];
            let mut found = None;
            for dir in &lib_dirs {
                if let Ok(entries) = std::fs::read_dir(dir) {
                    for entry in entries.flatten() {
                        let name = entry.file_name();
                        if let Some(name_str) = name.to_str() {
                            if name_str.starts_with("libwayland-client.so") {
                                found = Some(format!("{dir}/{name_str}"));
                                break;
                            }
                        }
                    }
                }
                if found.is_some() {
                    break;
                }
            }
            match found {
                Some(lib) => lib,
                None => return,
            }
        }
    };

    let current_preload = std::env::var("LD_PRELOAD").unwrap_or_default();
    let new_preload = if current_preload.is_empty() {
        system_lib
    } else {
        format!("{system_lib}:{current_preload}")
    };

    std::env::set_var("LD_PRELOAD", &new_preload);
    std::env::set_var("_ASTER_REEXEC", "1");

    let Ok(exe) = std::env::current_exe() else {
        return;
    };

    let args: Vec<String> = std::env::args().skip(1).collect();
    let _err = std::process::Command::new(exe).args(&args).exec();
}

#[cfg(target_os = "macos")]
static WEBKIT_KEYCHAIN_RESET_DONE: std::sync::atomic::AtomicBool =
    std::sync::atomic::AtomicBool::new(false);

#[cfg(target_os = "macos")]
const KEYCHAIN_TOOL: &str = "/usr/bin/security";

#[cfg(target_os = "macos")]
const WEBKIT_CRYPTO_MASTER_ACCOUNT: &str = "com.apple.WebKit.WebCrypto.master+com.astermail.mail";

#[cfg(target_os = "macos")]
const WEBKIT_CRYPTO_MASTER_LABEL: &str = "Aster Mail WebCrypto Master Key";

#[cfg(target_os = "macos")]
fn keychain_delete_command() -> std::process::Command {
    let mut command = std::process::Command::new(KEYCHAIN_TOOL);
    command.args([
        "delete-generic-password",
        "-a",
        WEBKIT_CRYPTO_MASTER_ACCOUNT,
        "-l",
        WEBKIT_CRYPTO_MASTER_LABEL,
    ]);
    command
}

#[cfg(target_os = "macos")]
fn clear_stale_webkit_keychain() {
    for _ in 0..5 {
        let result = keychain_delete_command().output();
        match result {
            Ok(output) if output.status.success() => continue,
            _ => break,
        }
    }
}

#[cfg(target_os = "macos")]
#[tauri::command]
fn reset_webkit_crypto_keychain() -> bool {
    use std::sync::atomic::Ordering;

    if WEBKIT_KEYCHAIN_RESET_DONE.swap(true, Ordering::SeqCst) {
        return false;
    }

    clear_stale_webkit_keychain();

    true
}

#[cfg(not(target_os = "macos"))]
#[tauri::command]
fn reset_webkit_crypto_keychain() -> bool {
    false
}

mod webkit_sandbox;

#[cfg(all(unix, not(target_os = "macos")))]
fn choose_linux_rendering() {
    let unstarted = boot_guard::unstarted_launches();
    let probe = linux_rendering::probe(unstarted, boot_guard::software_rendering_marked());
    let Some(reason) = linux_rendering::software_reason(&probe) else {
        return;
    };
    if unstarted >= 2 {
        boot_guard::mark_software_rendering();
    }
    let applied = linux_rendering::apply_software_env();
    boot_guard::log_line(&format!(
        "software rendering: {reason}; set {}",
        if applied.is_empty() {
            "nothing, already set by the environment".to_string()
        } else {
            applied.join(", ")
        }
    ));
}

fn tray_available(app: &tauri::AppHandle) -> bool {
    let state: State<TrayState> = app.state();
    let available = state.0.lock().map(|guard| guard.is_some()).unwrap_or(true);
    available
}

fn boot_guard_state(app: &tauri::App) -> State<'_, boot_guard::BootState> {
    app.state()
}

fn main() {
    boot_guard::prepare();

    #[cfg(all(unix, not(target_os = "macos")))]
    ensure_system_wayland();

    #[cfg(all(unix, not(target_os = "macos")))]
    {
        std::env::set_var("WEBKIT_DISABLE_DMABUF_RENDERER", "1");
        choose_linux_rendering();
        if boot_guard::compat_mode_active() {
            std::env::set_var("WEBKIT_DISABLE_COMPOSITING_MODE", "1");
            std::env::set_var("WEBKIT_DISABLE_THREADED_COMPOSITOR", "1");
        }
        webkit_sandbox::apply_policy();
        flatpak::fonts::apply();
    }

    let builder = tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, argv, _cwd| {
            let mailto = default_mail::mailto_from_args(&argv);
            let notification_open = mail_notification::open_from_args(&argv);
            if mailto.is_none()
                && notification_open.is_none()
                && launch_at_login::launched_at_login(&argv)
            {
                return;
            }

            if let Some(window) = app.get_webview_window("main") {
                let needs_reload = boot_guard::reopen_needs_reload(app, &window);
                if let Some(url) = mailto {
                    default_mail::queue_mailto(app, url, !needs_reload);
                }
                if let Some(open) = notification_open {
                    mail_notification::queue_open(app, open, !needs_reload);
                }
                if needs_reload {
                    boot_guard::reload_main_webview(app, "opened from another launch");
                }
                show_main_window(app);
            }
        }));

    #[cfg(all(unix, not(target_os = "macos")))]
    let builder = builder.plugin(flatpak::init());
    let builder = builder.plugin(package_managed::init());

    builder
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_notification::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .plugin(tauri_plugin_process::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(
            tauri_plugin_window_state::Builder::new()
                .with_state_flags(window_state_flags())
                .build(),
        )
        .manage(TrayState(Mutex::new(None)))
        .manage(TrayMenuState(Mutex::new(None)))
        .manage(CloseToTrayState(Mutex::new(true)))
        .manage(TrayToggleState::default())
        .manage(boot_guard::BootState::new())
        .manage(sync_socket::SyncSockets::default())
        .manage(default_mail::PendingMailto::new(
            default_mail::mailto_from_args(std::env::args()),
        ))
        .manage(downloads::CompletedDownloads::default())
        .manage(mail_notification::PendingNotificationOpen::new(
            mail_notification::open_from_args(std::env::args()),
        ))
        .invoke_handler(tauri::generate_handler![
            frontend_ready,
            frontend_painted,
            reset_webkit_crypto_keychain,
            webkit_sandbox::webkit_sandbox_status,
            badge::set_unread_badge,
            set_tray_visible,
            set_close_to_tray,
            hide_dock_on_close_supported,
            set_hide_dock_on_close,
            set_tray_tooltip,
            set_tray_labels,
            set_content_protection,
            print_webview,
            open_external_url,
            downloads::open_download,
            downloads::reveal_download,
            download_folder::download_folder_status,
            download_folder::choose_download_folder,
            download_folder::reset_download_folder,
            download_folder::save_mac_attachment,
            default_mail::take_pending_mailto,
            mail_notification::show_mail_notification,
            mail_notification::clear_mail_notifications,
            mail_notification::take_pending_notification_open,
            default_mail::default_mail_app_status,
            default_mail::set_default_mail_app,
            default_mail::clear_default_mail_app,
            translation_assets::fetch_translation_asset,
            device::crypto::device_get_pubkeys,
            device::crypto::device_set_id,
            device::crypto::device_sign_challenge,
            device::crypto::device_unseal_vault_envelope,
            device::crypto::device_open_guard_seal,
            device::crypto::device_get_stored_passphrase,
            device::crypto::device_pin_seal_stored_passphrase,
            device::crypto::device_pin_restore_stored_passphrase,
            device::crypto::device_seal_local_secret,
            device::crypto::device_open_local_secret,
            device::crypto::device_forget_account,
            device::crypto::device_clear_session,
            device::crypto::device_clear_identity,
            device::crypto::device_auth_store_set,
            device::crypto::device_auth_store_get,
            device::crypto::device_auth_store_clear,
            device::crypto::device_refresh_token_set,
            device::crypto::device_refresh_token_get,
            device::crypto::device_refresh_token_ids,
            device::crypto::device_refresh_token_remove,
            device::crypto::device_refresh_token_clear,
            device::crypto::device_http_request,
            sync_socket::sync_socket_open,
            sync_socket::sync_socket_send,
            sync_socket::sync_socket_close,
            device::crypto::crypto_pbkdf2,
            device::crypto::crypto_hkdf,
            device::crypto::crypto_aes_gcm_encrypt,
            device::crypto::crypto_aes_gcm_decrypt,
            device::crypto::crypto_hmac_sign,
            interface_zoom::get_interface_zoom,
            interface_zoom::set_interface_zoom,
            window_theme::set_window_theme,
            launch_at_login::launch_at_login_status,
            launch_at_login::set_launch_at_login,
            launch_at_login::set_start_minimized,
        ])
        .setup(|app| {
            boot_guard::log_line("startup: setup started");

            #[cfg(target_os = "macos")]
            app.manage(DockPresenceState::default());

            #[cfg(target_os = "macos")]
            exit_cleanly_on_power_off(app.handle());

            #[cfg(all(unix, not(target_os = "macos")))]
            boot_guard::record_launch_attempt();

            #[cfg(any(windows, target_os = "linux"))]
            {
                use tauri_plugin_deep_link::DeepLinkExt;

                #[cfg(windows)]
                let register_schemes = true;
                #[cfg(target_os = "linux")]
                let register_schemes = !flatpak::is_flatpak();

                if register_schemes {
                    if let Err(error) = app.deep_link().register_all() {
                        tracing::warn!(%error, "deep link scheme registration failed");
                    }
                }
            }

            default_mail::refresh_registration(app.handle());
            launch_at_login::refresh_registration();


            let start_hidden = launch_at_login::should_start_hidden(
                launch_at_login::launched_at_login(std::env::args_os()),
                launch_at_login::start_minimized(),
            );

            let tray_icon = tauri::image::Image::from_bytes(TRAY_ICON)?;

            let show =
                MenuItem::with_id(app, "show", "Show Aster Mail", true, None::<&str>)?;
            let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;
            #[cfg(not(target_os = "macos"))]
            let compat_on = MenuItem::with_id(
                app,
                "compat_on",
                "Use compatibility mode and restart (stays on)",
                !boot_guard::compat_mode_active(),
                None::<&str>,
            )?;
            #[cfg(not(target_os = "macos"))]
            let compat_off = MenuItem::with_id(
                app,
                "compat_off",
                "Use hardware acceleration and restart (default)",
                boot_guard::compat_mode_active(),
                None::<&str>,
            )?;
            #[cfg(not(target_os = "macos"))]
            let display_reset = MenuItem::with_id(
                app,
                "display_reset",
                "Clear display cache and restart",
                true,
                None::<&str>,
            )?;
            #[cfg(not(target_os = "macos"))]
            let troubleshooting = Submenu::with_items(
                app,
                "Display problems (blank or black window)",
                true,
                &[&compat_on, &compat_off, &display_reset],
            )?;
            #[cfg(not(target_os = "macos"))]
            let menu = Menu::with_items(app, &[&show, &troubleshooting, &quit])?;
            #[cfg(target_os = "macos")]
            let menu = Menu::with_items(app, &[&show, &quit])?;

            let tray_result = TrayIconBuilder::with_id("aster-mail")
                .icon(tray_icon)
                .icon_as_template(true)
                .menu(&menu)
                .show_menu_on_left_click(false)
                .tooltip("Aster Mail")
                .on_menu_event(|app, event| match event.id.as_ref() {
                    "show" => show_main_window(app),
                    "compat_on" => {
                        boot_guard::enable_compat_mode();
                        app.restart();
                    }
                    "compat_off" => {
                        boot_guard::disable_compat_mode();
                        app.restart();
                    }
                    "display_reset" => {
                        boot_guard::request_display_reset();
                        app.restart();
                    }
                    "quit" => {
                        app.exit(0);
                    }
                    _ => {}
                })
                .on_tray_icon_event(|tray, event| {
                    if let TrayIconEvent::Click {
                        button: MouseButton::Left,
                        button_state,
                        ..
                    } = event
                    {
                        handle_tray_left_click(tray.app_handle(), button_state);
                    }
                })
                .build(app);

            let tray_ready = tray_result.is_ok();
            match tray_result {
                Ok(tray) => {
                    let state: State<TrayState> = app.state();
                    if let Ok(mut guard) = state.0.lock() {
                        *guard = Some(tray);
                    };
                }
                Err(error) => {
                    tracing::warn!(%error, "tray icon is unavailable");
                    boot_guard::log_line(&format!("tray icon is unavailable: {error}"));
                }
            }

            let menu_state: State<TrayMenuState> = app.state();
            if let Ok(mut guard) = menu_state.0.lock() {
                *guard = Some(TrayMenuItems {
                    show,
                    quit,
                    #[cfg(not(target_os = "macos"))]
                    troubleshooting,
                    #[cfg(not(target_os = "macos"))]
                    compat_on,
                    #[cfg(not(target_os = "macos"))]
                    compat_off,
                    #[cfg(not(target_os = "macos"))]
                    display_reset,
                });
            }

            boot_guard_state(app).enter_stage(boot_guard::SetupStage::TrayReady);
            boot_guard::spawn_watchdog(app.handle().clone());

            let start_hidden = start_hidden && tray_ready;

            let mut window_config = app
                .config()
                .app
                .windows
                .iter()
                .find(|window| window.label == "main")
                .cloned()
                .ok_or("main window is missing from the app configuration")?;
            let startup_theme = window_theme::saved_theme();
            startup_theme.apply_to_config(&mut window_config);

            let navigation_handle = app.handle().clone();
            let new_window_handle = app.handle().clone();
            let download_handle = app.handle().clone();
            let pending_downloads: std::sync::Arc<
                std::sync::Mutex<std::collections::HashMap<String, std::path::PathBuf>>,
            > = Default::default();

            let window_builder = tauri::WebviewWindowBuilder::from_config(app, &window_config)?
                .on_navigation(move |url| {
                    if is_app_navigation(url) {
                        return true;
                    }
                    if should_forward_to_app(url) {
                        let _ = navigation_handle.emit(LINK_ACTIVATED_EVENT, url.to_string());
                    }

                    false
                })
                .on_new_window(move |url, _features| {
                    if should_forward_to_app(&url) {
                        let _ = new_window_handle.emit(LINK_ACTIVATED_EVENT, url.to_string());
                    }

                    NewWindowResponse::Deny
                })
                .on_download(move |_webview, event| {
                    match event {
                        DownloadEvent::Requested { url, destination } => {
                            resolve_download_destination(&download_handle, destination);
                            if let Ok(mut pending) = pending_downloads.lock() {
                                pending.insert(url.to_string(), destination.clone());
                            }
                        }
                        DownloadEvent::Finished { url, path, success } => {
                            let requested = pending_downloads
                                .lock()
                                .ok()
                                .and_then(|mut pending| pending.remove(url.as_str()));

                            let saved = path.or(requested);

                            match (success, saved) {
                                (true, Some(saved)) => {
                                    mark_download_quarantined(&saved);
                                    downloads::record_finished(&download_handle, saved);
                                }
                                (_, saved) => {
                                    downloads::record_failed(&download_handle, saved.as_deref());
                                }
                            }
                        }
                        _ => {}
                    }

                    true
                })
                .visible(window_config.visible && !start_hidden);

            boot_guard_state(app).enter_stage(boot_guard::SetupStage::CreatingWindow);
            let main_window = match window_builder.build() {
                Ok(window) => window,
                Err(error) => {
                    boot_guard::show_fatal_webview_error(&error.to_string());
                    std::process::exit(1);
                }
            };
            boot_guard_state(app).enter_stage(boot_guard::SetupStage::WindowCreated);
            window_theme::match_system_background(&main_window, startup_theme);

            if start_hidden {
                boot_guard_state(app).mark_started_hidden();
            }

            #[cfg(windows)]
            watch_webview_processes(&main_window);
            #[cfg(windows)]
            window_show_watch::watch(&main_window);

            if start_hidden {
                #[cfg(windows)]
                window_show_watch::keep_hidden(&main_window);
                #[cfg(not(windows))]
                let _ = main_window.hide();
            }
            #[cfg(all(unix, not(target_os = "macos")))]
            webview_recovery::watch(&main_window);
            #[cfg(all(unix, not(target_os = "macos")))]
            spell_check::enable(&main_window);
            #[cfg(all(unix, not(target_os = "macos")))]
            webkit_sandbox::record_engine_state(&main_window);

            window_fit::fit_to_work_area(
                &main_window,
                (
                    window_config.min_width.unwrap_or(0.0),
                    window_config.min_height.unwrap_or(0.0),
                ),
            );

            let startup_zoom = interface_zoom::saved_zoom();
            if (startup_zoom - interface_zoom::ZOOM_DEFAULT).abs() > f64::EPSILON {
                if let Err(error) = main_window.set_zoom(startup_zoom) {
                    tracing::warn!(%error, "could not apply the saved interface size");
                }
            }

            boot_guard_state(app).enter_stage(boot_guard::SetupStage::Finished);

            Ok(())
        })
        .on_window_event(|window, event| {
            if let WindowEvent::Focused(true) = event {
                if window.is_visible().unwrap_or(false) {
                    boot_guard::reload_on_first_show_after_hidden_start(window.app_handle());
                }
            }
            if let WindowEvent::Focused(false) = event {
                if let Ok(mut last_blur) = window.state::<TrayToggleState>().last_blur.lock() {
                    *last_blur = Some(std::time::Instant::now());
                }
                let _ = window.app_handle().save_window_state(window_state_flags());
            }
            if matches!(event, WindowEvent::Destroyed) && window.label() == "main" {
                window.state::<boot_guard::BootState>().mark_closing();
            }
            if let WindowEvent::CloseRequested { api, .. } = event {
                let state: State<boot_guard::BootState> = window.state();
                if !state.is_usable() {
                    return;
                }
                let close_to_tray: State<CloseToTrayState> = window.state();
                let hide_instead_of_quit = close_to_tray
                    .0
                    .lock()
                    .map(|guard| *guard)
                    .unwrap_or(true);
                if !hide_instead_of_quit || !tray_available(window.app_handle()) {
                    return;
                }
                api.prevent_close();
                let _ = window.app_handle().save_window_state(window_state_flags());
                let _ = window.hide();
                #[cfg(target_os = "macos")]
                leave_dock_after_close(window.app_handle());
            }
        })
        .build({
            #[allow(unused_mut)]
            let mut context = tauri::generate_context!();
            #[cfg(windows)]
            boot_guard::apply_compat_browser_args(context.config_mut());
            #[cfg(all(unix, not(target_os = "macos")))]
            flatpak::apply_config(context.config_mut());
            context
        })
        .unwrap_or_else(|error| {
            boot_guard::show_fatal_webview_error(&error.to_string());
            std::process::exit(1);
        })
        .run(|app, event| {
            if matches!(event, tauri::RunEvent::ExitRequested { .. } | tauri::RunEvent::Exit) {
                app.state::<boot_guard::BootState>().mark_closing();
            }
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Reopen { has_visible_windows: false, .. } = &event {
                show_main_window(app);
            }
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Opened { urls } = &event {
                let mut queued = false;
                for url in urls {
                    if let Some(mailto) = default_mail::accept_mailto(url.as_str()) {
                        default_mail::queue_mailto(app, mailto, true);
                        queued = true;
                    }
                }
                if queued {
                    show_main_window(app);
                }
            }
            #[cfg(not(target_os = "macos"))]
            let _ = (app, event);
        });
}

#[cfg(test)]
mod tray_toggle_tests {
    use super::{tray_click_hides, TRAY_BLUR_GRACE};
    use std::time::Duration;

    #[test]
    fn hides_a_window_that_is_in_front() {
        assert!(tray_click_hides(true, false, true, None));
    }

    #[test]
    fn hides_a_window_that_lost_focus_to_the_tray_click() {
        assert!(tray_click_hides(true, false, false, Some(Duration::from_millis(30))));
        assert!(tray_click_hides(true, false, false, Some(TRAY_BLUR_GRACE)));
    }

    #[test]
    fn shows_a_hidden_window() {
        assert!(!tray_click_hides(false, false, false, None));
        assert!(!tray_click_hides(false, false, true, Some(Duration::ZERO)));
    }

    #[test]
    fn shows_a_minimized_window() {
        assert!(!tray_click_hides(true, true, true, None));
    }

    #[test]
    fn raises_a_window_behind_other_apps() {
        assert!(!tray_click_hides(true, false, false, None));
        assert!(!tray_click_hides(true, false, false, Some(Duration::from_secs(5))));
    }
}

#[cfg(test)]
mod dock_presence_tests {
    use super::DockPresenceState;

    #[test]
    fn stays_in_the_dock_by_default() {
        let state = DockPresenceState::default();

        assert!(!state.begin_leave());
        assert!(!state.begin_return());
    }

    #[test]
    fn leaves_once_and_returns_once() {
        let state = DockPresenceState::default();
        state.set_hide_on_close(true);

        assert!(state.begin_leave());
        assert!(!state.begin_leave());
        assert!(state.begin_return());
        assert!(!state.begin_return());
        assert!(state.begin_leave());
    }

    #[test]
    fn turning_the_setting_off_still_returns_a_hidden_app() {
        let state = DockPresenceState::default();
        state.set_hide_on_close(true);
        assert!(state.begin_leave());

        state.set_hide_on_close(false);

        assert!(state.begin_return());
        assert!(!state.begin_leave());
    }

    #[test]
    fn a_failed_leave_does_not_block_the_next_close() {
        let state = DockPresenceState::default();
        state.set_hide_on_close(true);
        assert!(state.begin_leave());

        state.cancel_leave();

        assert!(!state.begin_return());
        assert!(state.begin_leave());
    }

    #[test]
    fn only_macos_reports_support() {
        assert_eq!(
            super::hide_dock_on_close_supported(),
            cfg!(target_os = "macos")
        );
    }
}

#[cfg(test)]
mod navigation_tests {
    use super::*;

    fn allowed(url: &str) -> bool {
        is_app_navigation(&Url::parse(url).expect("valid url"))
    }

    #[test]
    fn keeps_app_and_payment_hosts() {
        assert!(allowed("tauri://localhost/inbox"));
        assert!(allowed("http://tauri.localhost/inbox"));
        assert!(allowed("https://app.astermail.org/api"));
        assert!(allowed("https://js.stripe.com/v3"));
        assert!(allowed("https://challenges.cloudflare.com/turnstile"));
        assert!(allowed("about:srcdoc"));
        assert!(allowed("blob:http://tauri.localhost/0f4c"));
    }

    #[test]
    fn keeps_only_the_payment_hosts_the_app_uses() {
        for url in [
            "https://checkout.stripe.com/c/pay/cs_live_a1",
            "https://billing.stripe.com/p/session/live_a1",
            "https://hooks.stripe.com/redirect/authenticate/src_a1",
            "https://pm-redirects.stripe.com/authorize/acct_a1/pa_nonce_a1",
            "https://b.js.stripe.com/v3/fingerprinted/js/elements-inner.js",
            "https://m.stripe.network/inner.html",
        ] {
            assert!(allowed(url), "{url}");
        }
    }

    #[test]
    fn rejects_other_payment_subdomains() {
        for url in [
            "https://connect.stripe.com/oauth/authorize",
            "https://dashboard.stripe.com/login",
            "https://files.stripe.com/links/a1",
            "https://pay.stripe.com/receipts/payment/a1",
            "https://invoice.stripe.com/i/acct_a1/live_a1",
            "https://stripe.com/",
            "https://evilstripe.com/",
            "https://checkout.stripe.com.example.com/",
        ] {
            assert!(!allowed(url), "{url}");
        }
    }

    #[test]
    fn quarantine_value_uses_downloaded_flag_and_hex_time() {
        assert_eq!(
            super::quarantine_attribute_value(0x6700_0000),
            "0081;67000000;Aster Mail;"
        );
    }

    #[test]
    fn keeps_first_party_onion_hosts() {
        for host in APP_ONION_HOSTS {
            assert!(allowed(&format!("http://{host}/")));
        }
    }

    #[test]
    fn rejects_local_files_data_documents_and_other_onions() {
        assert!(!allowed("file:///etc/passwd"));
        assert!(!allowed("data:text/html,<p>hi</p>"));
        assert!(!allowed("http://exampleexampleexampleexampleexampleexampleexampleexam.onion/"));
        assert!(!allowed("https://astermail.org.example.com/"));
        assert!(!allowed("https://example.com/"));
    }

    const OWNED_DOMAINS: &[&str] = &["astermail.org"];
    const THIRD_PARTY_DOMAINS: &[&str] = &["stripe.com", "stripe.network", "cloudflare.com"];
    const LOCAL_HOSTS: &[&str] = &["tauri.localhost", "asset.localhost", "ipc.localhost"];

    fn ends_with_domain(entry: &str, domain: &str) -> bool {
        let entry = entry.trim_start_matches('.');
        entry == domain || entry.ends_with(&format!(".{domain}"))
    }

    #[test]
    fn rejects_unowned_astermail_com_hosts() {
        for url in [
            "https://astermail.com/",
            "https://app.astermail.com/inbox",
            "https://evil.astermail.com/",
            "https://APP.ASTERMAIL.COM/",
            "http://app.astermail.com/",
        ] {
            assert!(!allowed(url), "{url}");
            let parsed = Url::parse(url).expect("valid url");
            assert!(!is_app_navigation_for_build(&parsed, true), "{url}");
        }
    }

    #[test]
    fn keeps_owned_app_hosts() {
        for url in [
            "https://app.astermail.org/",
            "https://app.astermail.org/inbox",
            "https://APP.ASTERMAIL.ORG/",
        ] {
            assert!(allowed(url), "{url}");
        }
    }

    #[test]
    fn forwards_other_owned_subdomains_out_of_the_app_window() {
        for url in [
            "https://astermail.org/",
            "https://mail.astermail.org/inbox",
            "https://status.astermail.org/",
            "https://support.astermail.org/",
            "https://calendar.astermail.org/",
            "https://anything.app.astermail.org/",
        ] {
            let parsed = Url::parse(url).expect("valid url");
            assert!(!is_app_navigation_for_build(&parsed, false), "{url}");
            assert!(should_forward_to_app(&parsed), "{url}");
        }
    }

    #[test]
    fn the_webview_cannot_open_a_sync_socket_by_itself() {
        for raw in [include_str!("../tauri.conf.json"), include_str!("../tauri.macos.conf.json")] {
            assert!(!raw.contains("wss://"));
        }
    }

    #[test]
    fn every_navigation_suffix_is_owned_or_a_known_payment_host() {
        for suffix in APP_NAVIGATION_SUFFIXES {
            assert!(suffix.starts_with('.'), "{suffix}");
            assert!(
                OWNED_DOMAINS
                    .iter()
                    .chain(THIRD_PARTY_DOMAINS)
                    .any(|domain| ends_with_domain(suffix, domain)),
                "{suffix}"
            );
            assert!(!ends_with_domain(suffix, "astermail.com"), "{suffix}");
        }
    }

    #[test]
    fn every_navigation_host_is_owned_local_or_a_known_third_party() {
        for host in APP_NAVIGATION_HOSTS {
            assert!(
                LOCAL_HOSTS.contains(host)
                    || OWNED_DOMAINS
                        .iter()
                        .chain(THIRD_PARTY_DOMAINS)
                        .any(|domain| ends_with_domain(host, domain)),
                "{host}"
            );
            assert!(!ends_with_domain(host, "astermail.com"), "{host}");
        }
    }

    #[test]
    fn csp_never_trusts_astermail_com() {
        for (name, raw) in [
            ("tauri.conf.json", include_str!("../tauri.conf.json")),
            ("tauri.macos.conf.json", include_str!("../tauri.macos.conf.json")),
        ] {
            assert!(!raw.to_ascii_lowercase().contains("astermail.com"), "{name}");
        }
        let config: serde_json::Value =
            serde_json::from_str(include_str!("../tauri.conf.json")).expect("valid config");
        let csp = config["app"]["security"]["csp"]
            .as_str()
            .expect("csp string");
        let connect_src = csp
            .split(';')
            .map(str::trim)
            .find(|directive| directive.starts_with("connect-src"))
            .expect("connect-src directive");
        assert!(connect_src.contains("https://*.astermail.org"));
        assert!(!csp.contains("astermail.com"));
    }

    #[test]
    fn loopback_hosts_are_only_allowed_in_debug_builds() {
        for url in [
            "http://127.0.0.1:1420/",
            "http://localhost:5173/bridge.html",
        ] {
            let parsed = Url::parse(url).expect("valid url");
            assert!(is_app_navigation_for_build(&parsed, true), "{url}");
            assert!(!is_app_navigation_for_build(&parsed, false), "{url}");
        }
    }

    #[test]
    fn release_builds_keep_app_origins() {
        for url in [
            "tauri://localhost/inbox",
            "http://tauri.localhost/inbox",
            "http://ipc.localhost/plugin",
            "https://app.astermail.org/",
            "https://js.stripe.com/v3",
        ] {
            let parsed = Url::parse(url).expect("valid url");
            assert!(is_app_navigation_for_build(&parsed, false), "{url}");
        }
    }
}

#[cfg(all(test, target_os = "macos"))]
mod keychain_tool_tests {
    use super::keychain_delete_command;

    #[test]
    fn keychain_tool_runs_from_the_system_path() {
        let command = keychain_delete_command();

        assert_eq!(command.get_program(), std::ffi::OsStr::new("/usr/bin/security"));
        assert!(std::path::Path::new(command.get_program()).is_absolute());
    }

    #[test]
    fn keychain_reset_targets_the_webkit_master_key() {
        let command = keychain_delete_command();
        let args: Vec<&std::ffi::OsStr> = command.get_args().collect();

        assert_eq!(
            args,
            [
                "delete-generic-password",
                "-a",
                "com.apple.WebKit.WebCrypto.master+com.astermail.mail",
                "-l",
                "Aster Mail WebCrypto Master Key",
            ]
            .map(std::ffi::OsStr::new)
        );
    }
}
