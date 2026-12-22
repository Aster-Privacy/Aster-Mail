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
use tauri::utils::config::{Color, WindowConfig};
use tauri::Theme;

use crate::boot_guard;

const THEME_FILE: &str = "window_theme";
const LIGHT_BACKGROUND: Color = Color(0xf5, 0xf5, 0xf5, 0xff);
const DARK_BACKGROUND: Color = Color(0x0a, 0x0a, 0x0a, 0xff);

#[derive(Debug, Clone, Copy, PartialEq)]
pub struct WindowTheme {
    follows_system: bool,
    dark: bool,
}

const DEFAULT_THEME: WindowTheme = WindowTheme {
    follows_system: false,
    dark: true,
};

impl WindowTheme {
    pub fn from_preference(preference: &str, dark: bool) -> Option<Self> {
        match preference {
            "light" => Some(Self {
                follows_system: false,
                dark: false,
            }),
            "dark" => Some(DEFAULT_THEME),
            "system" => Some(Self {
                follows_system: true,
                dark,
            }),
            _ => None,
        }
    }

    pub fn parse(text: &str) -> Option<Self> {
        match text.trim() {
            "system-light" => Self::from_preference("system", false),
            "system-dark" => Self::from_preference("system", true),
            "system" => None,
            preference => Self::from_preference(preference, true),
        }
    }

    pub fn as_text(self) -> &'static str {
        match (self.follows_system, self.dark) {
            (true, true) => "system-dark",
            (true, false) => "system-light",
            (false, true) => "dark",
            (false, false) => "light",
        }
    }

    pub fn native_theme(self) -> Option<Theme> {
        match (self.follows_system, self.dark) {
            (true, _) => None,
            (false, true) => Some(Theme::Dark),
            (false, false) => Some(Theme::Light),
        }
    }

    pub fn background(self) -> Color {
        if self.dark {
            DARK_BACKGROUND
        } else {
            LIGHT_BACKGROUND
        }
    }

    pub fn apply_to_config(self, config: &mut WindowConfig) {
        config.theme = self.native_theme();
        config.background_color = Some(self.background());
    }
}

pub fn saved_theme() -> WindowTheme {
    boot_guard::app_local_dir()
        .and_then(|dir| std::fs::read_to_string(dir.join(THEME_FILE)).ok())
        .and_then(|text| WindowTheme::parse(&text))
        .unwrap_or(DEFAULT_THEME)
}

fn save_theme(theme: WindowTheme) -> std::io::Result<()> {
    let Some(dir) = boot_guard::app_local_dir() else {
        return Ok(());
    };
    if saved_theme() == theme && dir.join(THEME_FILE).exists() {
        return Ok(());
    }
    std::fs::create_dir_all(&dir)?;
    std::fs::write(dir.join(THEME_FILE), theme.as_text())
}

pub fn match_system_background(window: &tauri::WebviewWindow, started_with: WindowTheme) {
    if !started_with.follows_system {
        return;
    }
    let result = window.theme().and_then(|system| {
        let current = WindowTheme {
            follows_system: true,
            dark: system == Theme::Dark,
        };
        if current == started_with {
            return Ok(());
        }
        window.set_background_color(Some(current.background()))
    });
    if let Err(error) = result {
        boot_guard::log_line(&format!("window theme: system background failed: {error}"));
    }
}

#[tauri::command]
pub fn set_window_theme(
    window: tauri::WebviewWindow,
    preference: String,
    dark: bool,
) -> Result<(), String> {
    let theme = WindowTheme::from_preference(&preference, dark)
        .ok_or_else(|| "unknown theme preference".to_string())?;
    if let Err(error) = save_theme(theme) {
        boot_guard::log_line(&format!("window theme: save failed: {error}"));
    }
    window
        .set_theme(theme.native_theme())
        .and_then(|_| window.set_background_color(Some(theme.background())))
        .map_err(|error| {
            boot_guard::log_line(&format!("window theme: apply failed: {error}"));
            error.to_string()
        })
}

#[cfg(test)]
mod tests {
    use super::*;

    fn started_config(saved: &str) -> WindowConfig {
        let mut config = WindowConfig {
            background_color: Some(DARK_BACKGROUND),
            ..Default::default()
        };
        WindowTheme::parse(saved)
            .unwrap_or(DEFAULT_THEME)
            .apply_to_config(&mut config);
        config
    }

    #[test]
    fn starts_with_the_chosen_theme() {
        let light = started_config("light\n");
        assert_eq!(light.theme, Some(Theme::Light));
        assert_eq!(light.background_color, Some(LIGHT_BACKGROUND));

        let dark = started_config("dark");
        assert_eq!(dark.theme, Some(Theme::Dark));
        assert_eq!(dark.background_color, Some(DARK_BACKGROUND));
    }

    #[test]
    fn leaves_the_native_theme_to_the_system() {
        let light = started_config("system-light");
        assert_eq!(light.theme, None);
        assert_eq!(light.background_color, Some(LIGHT_BACKGROUND));

        let dark = started_config("system-dark");
        assert_eq!(dark.theme, None);
        assert_eq!(dark.background_color, Some(DARK_BACKGROUND));
    }

    #[test]
    fn falls_back_to_dark_without_a_usable_choice() {
        for text in ["", "system", "blue"] {
            assert_eq!(WindowTheme::parse(text), None);
        }
        assert_eq!(started_config("").theme, Some(Theme::Dark));
        assert_eq!(WindowTheme::from_preference("blue", true), None);
    }

    #[test]
    fn saved_text_reads_back_unchanged() {
        for text in ["light", "dark", "system-light", "system-dark"] {
            assert_eq!(WindowTheme::parse(text).map(WindowTheme::as_text), Some(text));
        }
    }
}
