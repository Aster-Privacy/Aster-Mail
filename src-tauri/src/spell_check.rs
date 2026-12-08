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
use webkit2gtk::{
    ContextMenu, ContextMenuAction, ContextMenuExt, ContextMenuItemExt, WebContextExt,
    WebViewExt,
};

const FALLBACK_LANGUAGE: &str = "en_US";
const MAX_LANGUAGES: usize = 4;

pub fn normalize_locale(name: &str) -> Option<String> {
    let base = name.split(['.', '@']).next()?.trim();
    if base.eq_ignore_ascii_case("C") || base.eq_ignore_ascii_case("POSIX") {
        return None;
    }
    let mut parts = base.splitn(2, ['_', '-']);
    let language = parts.next()?;
    if !(2..=3).contains(&language.len()) || !language.chars().all(|c| c.is_ascii_alphabetic()) {
        return None;
    }
    let language = language.to_ascii_lowercase();
    match parts.next() {
        Some(region)
            if (2..=3).contains(&region.len())
                && region.chars().all(|c| c.is_ascii_alphanumeric()) =>
        {
            Some(format!("{language}_{}", region.to_ascii_uppercase()))
        }
        _ => Some(language),
    }
}

pub fn languages_from_locales<I, S>(names: I) -> Vec<String>
where
    I: IntoIterator<Item = S>,
    S: AsRef<str>,
{
    let mut languages: Vec<String> = Vec::new();
    for name in names {
        let Some(language) = normalize_locale(name.as_ref()) else {
            continue;
        };
        if !languages.contains(&language) {
            languages.push(language);
        }
        if languages.len() == MAX_LANGUAGES {
            break;
        }
    }
    if languages.is_empty() {
        languages.push(FALLBACK_LANGUAGE.to_string());
    }
    languages
}

pub fn is_allowed_action(action: ContextMenuAction) -> bool {
    matches!(
        action,
        ContextMenuAction::SpellingGuess
            | ContextMenuAction::NoGuessesFound
            | ContextMenuAction::IgnoreSpelling
            | ContextMenuAction::LearnSpelling
            | ContextMenuAction::Cut
            | ContextMenuAction::Copy
            | ContextMenuAction::Paste
            | ContextMenuAction::PasteAsPlainText
    )
}

pub fn entries_to_keep(entries: &[Option<ContextMenuAction>]) -> Vec<bool> {
    let mut keep = vec![false; entries.len()];
    let mut last_kept_was_action = false;
    let mut pending_separator: Option<usize> = None;
    for (index, entry) in entries.iter().enumerate() {
        match entry {
            None => {
                if last_kept_was_action {
                    pending_separator = Some(index);
                }
            }
            Some(action) if is_allowed_action(*action) => {
                if let Some(separator) = pending_separator.take() {
                    keep[separator] = true;
                }
                keep[index] = true;
                last_kept_was_action = true;
            }
            Some(_) => {}
        }
    }
    keep
}

fn filter_menu(menu: &ContextMenu) -> bool {
    let items = menu.items();
    let entries: Vec<Option<ContextMenuAction>> = items
        .iter()
        .map(|item| (!item.is_separator()).then(|| item.stock_action()))
        .collect();
    let keep = entries_to_keep(&entries);
    for (item, kept) in items.iter().zip(keep.iter()) {
        if !kept {
            menu.remove(item);
        }
    }
    keep.iter().any(|kept| *kept)
}

pub fn enable(window: &tauri::WebviewWindow) {
    let result = window.with_webview(|platform| {
        let view = platform.inner();
        let languages =
            languages_from_locales(webkit2gtk::glib::language_names().iter().map(|n| n.as_str()));
        if let Some(context) = view.context() {
            let language_refs: Vec<&str> = languages.iter().map(String::as_str).collect();
            context.set_spell_checking_languages(&language_refs);
            context.set_spell_checking_enabled(true);
        }
        view.connect_context_menu(|_view, menu, _event, _hit| !filter_menu(menu));
    });
    if result.is_err() {
        crate::boot_guard::log_line("could not turn on spell checking");
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn maps_common_locales_to_dictionary_names() {
        assert_eq!(normalize_locale("en_US.UTF-8").as_deref(), Some("en_US"));
        assert_eq!(normalize_locale("de_DE@euro").as_deref(), Some("de_DE"));
        assert_eq!(normalize_locale("pt-br").as_deref(), Some("pt_BR"));
        assert_eq!(normalize_locale("sr_RS@latin").as_deref(), Some("sr_RS"));
        assert_eq!(normalize_locale("fr").as_deref(), Some("fr"));
        assert_eq!(normalize_locale("es_419").as_deref(), Some("es_419"));
    }

    #[test]
    fn skips_neutral_and_malformed_locales() {
        assert_eq!(normalize_locale("C"), None);
        assert_eq!(normalize_locale("C.UTF-8"), None);
        assert_eq!(normalize_locale("POSIX"), None);
        assert_eq!(normalize_locale(""), None);
        assert_eq!(normalize_locale("../../etc"), None);
        assert_eq!(normalize_locale("english_US"), None);
        assert_eq!(normalize_locale("zh_Hant_TW").as_deref(), Some("zh"));
    }

    #[test]
    fn keeps_glib_order_without_duplicates() {
        let names = ["en_GB.UTF-8", "en_GB", "en.UTF-8", "en", "C"];
        assert_eq!(languages_from_locales(names), vec!["en_GB", "en"]);
    }

    #[test]
    fn honors_several_preferred_languages() {
        let names = ["nl_NL", "nl", "de_DE", "de", "en_US", "en", "C"];
        assert_eq!(languages_from_locales(names), vec!["nl_NL", "nl", "de_DE", "de"]);
    }

    #[test]
    fn falls_back_when_only_the_neutral_locale_is_set() {
        assert_eq!(languages_from_locales(["C"]), vec![FALLBACK_LANGUAGE]);
        assert_eq!(languages_from_locales(Vec::<String>::new()), vec![FALLBACK_LANGUAGE]);
    }

    #[test]
    fn keeps_only_spelling_and_clipboard_actions() {
        assert!(is_allowed_action(ContextMenuAction::SpellingGuess));
        assert!(is_allowed_action(ContextMenuAction::IgnoreSpelling));
        assert!(is_allowed_action(ContextMenuAction::Paste));
        assert!(!is_allowed_action(ContextMenuAction::InspectElement));
        assert!(!is_allowed_action(ContextMenuAction::OpenLink));
        assert!(!is_allowed_action(ContextMenuAction::OpenLinkInNewWindow));
        assert!(!is_allowed_action(ContextMenuAction::DownloadLinkToDisk));
        assert!(!is_allowed_action(ContextMenuAction::Reload));
        assert!(!is_allowed_action(ContextMenuAction::GoBack));
        assert!(!is_allowed_action(ContextMenuAction::Custom));
    }

    #[test]
    fn drops_blocked_items_and_stray_separators() {
        let entries = [
            Some(ContextMenuAction::SpellingGuess),
            Some(ContextMenuAction::SpellingGuess),
            None,
            Some(ContextMenuAction::IgnoreSpelling),
            Some(ContextMenuAction::LearnSpelling),
            None,
            Some(ContextMenuAction::OpenLink),
            None,
            Some(ContextMenuAction::Cut),
            Some(ContextMenuAction::Copy),
            Some(ContextMenuAction::Paste),
            None,
            Some(ContextMenuAction::InspectElement),
        ];
        assert_eq!(
            entries_to_keep(&entries),
            vec![true, true, true, true, true, false, false, true, true, true, true, false, false]
        );
    }

    #[test]
    fn leaves_nothing_when_only_navigation_is_offered() {
        let entries = [
            Some(ContextMenuAction::GoBack),
            Some(ContextMenuAction::GoForward),
            None,
            Some(ContextMenuAction::Reload),
        ];
        assert!(entries_to_keep(&entries).iter().all(|kept| !kept));
    }
}
