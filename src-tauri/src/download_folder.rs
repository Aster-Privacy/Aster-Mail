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
use std::path::{Path, PathBuf};
use std::io::Write;

use serde::Serialize;
use tauri::Manager;
use tauri_plugin_dialog::DialogExt;

use crate::boot_guard;

const FOLDER_FILE: &str = "download_folder";
const MAX_SAVED_LEN: usize = 4096;
const WRITE_PROBE_PREFIX: &str = ".aster-mail-write-check-";

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct DownloadFolderStatus {
    pub custom_path: Option<String>,
    pub default_path: Option<String>,
    pub custom_available: bool,
}

pub fn parse_saved(text: &str) -> Option<PathBuf> {
    let value = text.trim_end_matches(['\r', '\n']);
    if value.is_empty() || value.len() > MAX_SAVED_LEN || value.contains('\0') {
        return None;
    }
    let path = PathBuf::from(value);
    if !path.is_absolute() {
        return None;
    }

    Some(path)
}

fn load_from(dir: &Path) -> Option<PathBuf> {
    let text = std::fs::read_to_string(dir.join(FOLDER_FILE)).ok()?;

    parse_saved(&text)
}

fn save_to(dir: &Path, folder: &Path) -> Result<(), String> {
    let text = folder.to_str().ok_or_else(|| "unwritable".to_string())?;
    if parse_saved(text).as_deref() != Some(folder) {
        return Err("unwritable".to_string());
    }
    std::fs::create_dir_all(dir).map_err(|error| error.to_string())?;
    let staging = dir.join(format!("{FOLDER_FILE}.tmp"));
    std::fs::write(&staging, text).map_err(|error| error.to_string())?;
    std::fs::rename(&staging, dir.join(FOLDER_FILE)).map_err(|error| {
        let _ = std::fs::remove_file(&staging);
        error.to_string()
    })
}

fn clear_in(dir: &Path) {
    let _ = std::fs::remove_file(dir.join(FOLDER_FILE));
}

pub fn can_write(folder: &Path) -> bool {
    if !folder.is_absolute() || !folder.is_dir() {
        return false;
    }
    let probe = folder.join(format!("{WRITE_PROBE_PREFIX}{}", uuid::Uuid::new_v4().simple()));
    let created = std::fs::OpenOptions::new()
        .write(true)
        .create_new(true)
        .open(&probe)
        .is_ok();
    if created {
        let _ = std::fs::remove_file(&probe);
    }

    created
}

pub fn suggested_name(destination: &Path) -> PathBuf {
    let Some(name) = destination.file_name().and_then(|value| value.to_str()) else {
        return PathBuf::from("download");
    };
    if destination.is_absolute() {
        if let Some(original) = strip_rename_counter(name) {
            if destination.with_file_name(&original).exists() {
                return PathBuf::from(original);
            }
        }
    }

    PathBuf::from(name)
}

fn strip_rename_counter(name: &str) -> Option<String> {
    let (stem, extension) = match name.rfind('.') {
        Some(index) if index > 0 => (&name[..index], &name[index..]),
        _ => (name, ""),
    };
    let inner = stem.strip_suffix(')')?;
    let open = inner.rfind(" (")?;
    let digits = &inner[open + 2..];
    if digits.is_empty() || !digits.bytes().all(|byte| byte.is_ascii_digit()) {
        return None;
    }
    let base = &inner[..open];
    if base.is_empty() {
        return None;
    }

    Some(format!("{base}{extension}"))
}

fn saved_folder() -> Option<PathBuf> {
    boot_guard::app_local_dir().and_then(|dir| load_from(&dir))
}

pub fn active_folder() -> Option<PathBuf> {
    saved_folder().filter(|folder| can_write(folder))
}

fn write_attachment(folder: &Path, name: &str, bytes: &[u8]) -> std::io::Result<PathBuf> {
    let path = Path::new(name);
    if name.is_empty() || name.starts_with('.') || name.contains(['/', '\\', ':'])
        || path.file_name().and_then(|value| value.to_str()) != Some(name)
        || name.chars().any(char::is_control)
    {
        return Err(std::io::ErrorKind::InvalidInput.into());
    }
    let destination = super::unique_download_path(folder, path);
    let mut file = std::fs::OpenOptions::new().write(true).create_new(true).open(&destination)?;
    if let Err(error) = file.write_all(bytes) {
        drop(file);
        let _ = std::fs::remove_file(&destination);
        return Err(error);
    }
    Ok(destination)
}

#[tauri::command]
pub async fn save_mac_attachment(
    app: tauri::AppHandle,
    request: tauri::ipc::Request<'_>,
) -> Result<bool, String> {
    if !cfg!(target_os = "macos") {
        return Ok(false);
    }
    let Some(folder) = active_folder() else {
        return Ok(false);
    };
    let tauri::ipc::InvokeBody::Raw(bytes) = request.body() else {
        return Err("invalid attachment".into());
    };
    let name = request.headers().get("x-aster-filename")
        .and_then(|header| header.to_str().ok())
        .and_then(|value| base64::Engine::decode(&base64::engine::general_purpose::STANDARD, value).ok())
        .and_then(|value| String::from_utf8(value).ok())
        .ok_or_else(|| "invalid attachment".to_string())?;
    let saved = write_attachment(&folder, &name, bytes).map_err(|_| "unwritable".to_string())?;
    super::mark_download_quarantined(&saved);
    crate::downloads::record_finished(&app, saved);
    Ok(true)
}

fn default_folder<R: tauri::Runtime>(app: &tauri::AppHandle<R>) -> Option<PathBuf> {
    app.path().download_dir().ok()
}

fn status<R: tauri::Runtime>(app: &tauri::AppHandle<R>) -> DownloadFolderStatus {
    let saved = saved_folder();
    let custom_available = saved.as_deref().is_some_and(can_write);

    DownloadFolderStatus {
        custom_path: saved.map(|path| path.to_string_lossy().into_owned()),
        default_path: default_folder(app).map(|path| path.to_string_lossy().into_owned()),
        custom_available,
    }
}

#[tauri::command]
pub fn download_folder_status(app: tauri::AppHandle) -> DownloadFolderStatus {
    status(&app)
}

#[tauri::command]
pub async fn choose_download_folder(
    window: tauri::WebviewWindow,
) -> Result<Option<DownloadFolderStatus>, String> {
    let app = window.app_handle().clone();
    let start = active_folder().or_else(|| default_folder(&app));
    let dialog_app = app.clone();
    let picked = tauri::async_runtime::spawn_blocking(move || {
        let mut builder = dialog_app
            .dialog()
            .file()
            .set_parent(&window)
            .set_can_create_directories(true);
        if let Some(folder) = start {
            builder = builder.set_directory(folder);
        }
        builder.blocking_pick_folder()
    })
    .await
    .map_err(|_| "unavailable".to_string())?;

    let Some(picked) = picked else {
        return Ok(None);
    };
    let folder = picked.into_path().map_err(|_| "unwritable".to_string())?;
    if !can_write(&folder) {
        return Err("unwritable".to_string());
    }
    let store = boot_guard::app_local_dir().ok_or_else(|| "unavailable".to_string())?;
    if default_folder(&app).as_deref() == Some(folder.as_path()) {
        clear_in(&store);
    } else {
        save_to(&store, &folder)?;
    }

    Ok(Some(status(&app)))
}

#[tauri::command]
pub fn reset_download_folder(app: tauri::AppHandle) -> DownloadFolderStatus {
    if let Some(store) = boot_guard::app_local_dir() {
        clear_in(&store);
    }

    status(&app)
}

#[cfg(test)]
mod tests {
    use super::*;

    struct ScratchDir(PathBuf);

    impl ScratchDir {
        fn new() -> Self {
            let path = std::env::temp_dir()
                .join(format!("aster-download-folder-test-{}", uuid::Uuid::new_v4().simple()));
            std::fs::create_dir_all(&path).unwrap();
            Self(path)
        }
    }

    impl Drop for ScratchDir {
        fn drop(&mut self) {
            let _ = std::fs::remove_dir_all(&self.0);
        }
    }

    fn absolute_example() -> PathBuf {
        if cfg!(windows) {
            PathBuf::from(r"D:\Saved Files")
        } else {
            PathBuf::from("/home/user/Saved Files")
        }
    }

    #[test]
    fn saves_bytes_in_the_chosen_directory_without_overwriting() {
        let folder = ScratchDir::new();
        let name = "résumé.pdf";
        let first = write_attachment(&folder.0, name, b"original").unwrap();
        let second = write_attachment(&folder.0, name, b"replacement").unwrap();
        assert_eq!(first, folder.0.join(name));
        assert_eq!(second, folder.0.join("résumé (1).pdf"));
        assert_eq!(std::fs::read(first).unwrap(), b"original");
        assert_eq!(std::fs::read(second).unwrap(), b"replacement");
        for invalid in ["../escape", "nested/file", "/tmp/a", ".hidden", ""] {
            assert!(write_attachment(&folder.0, invalid, b"").is_err());
        }
    }

    #[test]
    fn parses_only_absolute_paths() {
        let absolute = absolute_example();
        let text = absolute.to_str().unwrap().to_string();
        assert_eq!(parse_saved(&text), Some(absolute.clone()));
        assert_eq!(parse_saved(&format!("{text}\r\n")), Some(absolute));
        assert_eq!(parse_saved(""), None);
        assert_eq!(parse_saved("\n"), None);
        assert_eq!(parse_saved("relative/folder"), None);
        assert_eq!(parse_saved("../escape"), None);
        assert_eq!(parse_saved(&format!("{text}\0x")), None);
        assert_eq!(parse_saved(&"a".repeat(MAX_SAVED_LEN + 1)), None);
    }

    #[test]
    fn keeps_surrounding_spaces_in_folder_names() {
        let folder = absolute_example().join(" spaced ");
        assert_eq!(parse_saved(folder.to_str().unwrap()), Some(folder));
    }

    #[test]
    fn round_trips_and_clears() {
        let store = ScratchDir::new();
        let target = ScratchDir::new();
        assert_eq!(load_from(&store.0), None);
        save_to(&store.0, &target.0).unwrap();
        assert_eq!(load_from(&store.0), Some(target.0.clone()));
        assert!(!store.0.join(format!("{FOLDER_FILE}.tmp")).exists());
        clear_in(&store.0);
        assert_eq!(load_from(&store.0), None);
        clear_in(&store.0);
    }

    #[test]
    fn refuses_to_save_relative_paths() {
        let store = ScratchDir::new();
        assert!(save_to(&store.0, Path::new("relative")).is_err());
        assert_eq!(load_from(&store.0), None);
    }

    #[test]
    fn ignores_corrupt_saved_values() {
        let store = ScratchDir::new();
        std::fs::write(store.0.join(FOLDER_FILE), "not/absolute").unwrap();
        assert_eq!(load_from(&store.0), None);
    }

    #[test]
    fn strips_only_rename_counters() {
        assert_eq!(strip_rename_counter("report (1).pdf").as_deref(), Some("report.pdf"));
        assert_eq!(strip_rename_counter("report (12)").as_deref(), Some("report"));
        assert_eq!(strip_rename_counter("a.tar (3).gz").as_deref(), Some("a.tar.gz"));
        assert_eq!(strip_rename_counter("report.pdf"), None);
        assert_eq!(strip_rename_counter("report (x).pdf"), None);
        assert_eq!(strip_rename_counter("report ().pdf"), None);
        assert_eq!(strip_rename_counter(" (1).pdf"), None);
        assert_eq!(strip_rename_counter("report(1).pdf"), None);
    }

    #[test]
    fn suggested_name_undoes_default_folder_renames() {
        let default_dir = ScratchDir::new();
        std::fs::write(default_dir.0.join("report.pdf"), "x").unwrap();
        assert_eq!(
            suggested_name(&default_dir.0.join("report (1).pdf")),
            PathBuf::from("report.pdf")
        );
        assert_eq!(
            suggested_name(&default_dir.0.join("invoice (1).pdf")),
            PathBuf::from("invoice (1).pdf")
        );
        assert_eq!(suggested_name(&default_dir.0.join("photo.png")), PathBuf::from("photo.png"));
        assert_eq!(suggested_name(Path::new("relative (1).pdf")), PathBuf::from("relative (1).pdf"));
    }

    #[test]
    fn suggested_name_never_keeps_directories() {
        let default_dir = ScratchDir::new();
        let nested = default_dir.0.join("..").join("escape.txt");
        assert_eq!(suggested_name(&nested), PathBuf::from("escape.txt"));
        assert_eq!(suggested_name(&default_dir.0.join("..")), PathBuf::from("download"));
    }

    #[test]
    fn write_check_accepts_writable_folders_and_cleans_up() {
        let target = ScratchDir::new();
        assert!(can_write(&target.0));
        let leftovers = std::fs::read_dir(&target.0).unwrap().count();
        assert_eq!(leftovers, 0);
    }

    #[test]
    fn write_check_rejects_missing_files_and_relative_paths() {
        let target = ScratchDir::new();
        let file = target.0.join("note.txt");
        std::fs::write(&file, "x").unwrap();
        assert!(!can_write(&file));
        assert!(!can_write(&target.0.join("missing")));
        assert!(!can_write(Path::new("relative")));
    }

    #[cfg(unix)]
    #[test]
    fn write_check_rejects_read_only_folders() {
        use std::os::unix::fs::PermissionsExt;
        let target = ScratchDir::new();
        std::fs::set_permissions(&target.0, std::fs::Permissions::from_mode(0o555)).unwrap();
        let writable_anyway = nix_is_root();
        assert_eq!(can_write(&target.0), writable_anyway);
        std::fs::set_permissions(&target.0, std::fs::Permissions::from_mode(0o755)).unwrap();
    }

    #[cfg(unix)]
    fn nix_is_root() -> bool {
        std::fs::read_to_string("/proc/self/status")
            .ok()
            .and_then(|status| {
                status
                    .lines()
                    .find(|line| line.starts_with("Uid:"))
                    .map(|line| line.split_whitespace().nth(1) == Some("0"))
            })
            .unwrap_or(false)
    }
}
