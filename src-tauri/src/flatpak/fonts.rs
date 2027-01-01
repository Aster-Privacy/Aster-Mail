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

pub const CONF_FILE_NAME: &str = "99-aster-generic-families.conf";

pub const GENERIC_FAMILIES: &[(&str, &str)] = &[
    ("serif", "DejaVu Serif"),
    ("sans-serif", "DejaVu Sans"),
    ("sans", "DejaVu Sans"),
    ("monospace", "DejaVu Sans Mono"),
    ("system-ui", "DejaVu Sans"),
];

pub const HOST_WOFF_GLOBS: &[&str] = &[
    "/run/host/fonts/*.woff",
    "/run/host/fonts/*.woff2",
    "/run/host/local-fonts/*.woff",
    "/run/host/local-fonts/*.woff2",
    "/run/host/user-fonts/*.woff",
    "/run/host/user-fonts/*.woff2",
];

pub fn generic_families_conf() -> String {
    let mut conf = String::from(
        "<?xml version=\"1.0\"?>\n<!DOCTYPE fontconfig SYSTEM \"urn:fontconfig:fonts.dtd\">\n<fontconfig>\n",
    );
    for (generic, family) in GENERIC_FAMILIES {
        conf.push_str(&format!(
            "  <match target=\"pattern\">\n    <test qual=\"any\" name=\"family\"><string>{generic}</string></test>\n    <edit name=\"family\" mode=\"append\" binding=\"strong\"><string>{family}</string></edit>\n  </match>\n"
        ));
    }
    // A host font cache written by an older fontconfig can make the runtime's
    // fontconfig match WOFF faces as ghost entries for unrelated families.
    // Rejecting host WOFF fonts keeps WebKit from picking one for its fallback
    // text and stalling before the first page loads.
    conf.push_str("  <selectfont>\n    <rejectfont>\n");
    for glob in HOST_WOFF_GLOBS {
        conf.push_str(&format!("      <glob>{glob}</glob>\n"));
    }
    conf.push_str("    </rejectfont>\n  </selectfont>\n");
    conf.push_str("</fontconfig>\n");
    conf
}

pub fn conf_path(config_home: &Path) -> PathBuf {
    config_home
        .join("fontconfig")
        .join("conf.d")
        .join(CONF_FILE_NAME)
}

pub fn write_conf(config_home: &Path) -> std::io::Result<bool> {
    let path = conf_path(config_home);
    let conf = generic_families_conf();
    if std::fs::read_to_string(&path).ok().as_deref() == Some(conf.as_str()) {
        return Ok(false);
    }
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent)?;
    }
    let staging = path.with_extension("conf.tmp");
    std::fs::write(&staging, conf.as_bytes())?;
    std::fs::rename(&staging, &path)?;
    Ok(true)
}

fn config_home() -> Option<PathBuf> {
    std::env::var_os("XDG_CONFIG_HOME")
        .map(PathBuf::from)
        .filter(|path| path.is_absolute())
        .or_else(dirs::config_dir)
}

pub fn apply() {
    if !super::is_flatpak() {
        return;
    }
    let Some(config_home) = config_home() else {
        return;
    };
    match write_conf(&config_home) {
        Ok(true) => {
            crate::boot_guard::log_line("fonts: pinned generic font families to runtime fonts")
        }
        Ok(false) => {}
        Err(error) => crate::boot_guard::log_line(&format!(
            "fonts: could not write the font configuration: {error}"
        )),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn conf_pins_every_generic_family_with_strong_binding() {
        let conf = generic_families_conf();
        for (generic, family) in GENERIC_FAMILIES {
            assert!(conf.contains(&format!("<string>{generic}</string></test>")));
            assert!(conf.contains(&format!(
                "mode=\"append\" binding=\"strong\"><string>{family}</string>"
            )));
        }
        assert!(conf.contains("<fontconfig>"));
        assert!(conf.trim_end().ends_with("</fontconfig>"));
    }

    #[test]
    fn conf_rejects_host_woff_fonts() {
        let conf = generic_families_conf();
        assert!(conf.contains("<selectfont>"));
        assert!(conf.contains("<rejectfont>"));
        for glob in HOST_WOFF_GLOBS {
            assert!(glob.starts_with("/run/host/"));
            assert!(glob.ends_with(".woff") || glob.ends_with(".woff2"));
            assert!(conf.contains(&format!("<glob>{glob}</glob>")));
        }
        assert!(!conf.contains("/usr/share/fonts"));
    }

    #[test]
    fn conf_lives_in_the_user_conf_d_directory() {
        let path = conf_path(Path::new("/home/u/.var/app/org.astermail.Mail/config"));
        assert_eq!(
            path,
            PathBuf::from(
                "/home/u/.var/app/org.astermail.Mail/config/fontconfig/conf.d/99-aster-generic-families.conf"
            )
        );
    }

    #[test]
    fn write_conf_creates_then_skips_unchanged_file() {
        let dir = std::env::temp_dir().join(format!("aster_fonts_test_{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);
        assert!(write_conf(&dir).unwrap());
        assert_eq!(
            std::fs::read_to_string(conf_path(&dir)).unwrap(),
            generic_families_conf()
        );
        assert!(!write_conf(&dir).unwrap());
        std::fs::write(conf_path(&dir), "stale").unwrap();
        assert!(write_conf(&dir).unwrap());
        assert_eq!(
            std::fs::read_to_string(conf_path(&dir)).unwrap(),
            generic_families_conf()
        );
        let _ = std::fs::remove_dir_all(&dir);
    }
}
