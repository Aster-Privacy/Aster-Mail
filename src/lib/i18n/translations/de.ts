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
export const de = {
  common: {
    get_help: "Hilfe erhalten",
    error_page_body: "Versuchen Sie es erneut. Wenn es weiterhin passiert, sehen Sie auf unserer Statusseite nach.",
    error_page_missing: "Seite nicht gefunden",
    safety_number_compare: "Sicherheitsnummern vergleichen",
    safety_number_section_title: "Verschlüsselung",
    safety_number: "Sicherheitsnummer",
    safety_number_not_verified: "Nicht verifiziert",
    safety_number_verified: "Verifiziert",
    safety_number_status_changed: "Geändert",
    safety_number_changed: "Sicherheitsnummer geändert",
    safety_number_description:
      "Um sicherzustellen, dass nur {{name}} Ihre verschlüsselten E-Mails lesen kann, vergleichen Sie diese Zahlen mit denen auf dem Gerät von {{name}}, persönlich oder in einem Anruf.",
    safety_number_changed_description:
      "Die Verschlüsselungsschlüssel von {{name}} haben sich geändert. Ihre E-Mails bleiben verschlüsselt. Um sicherzustellen, dass niemand sonst die Schlüssel von {{name}} besitzt, vergleichen Sie die Sicherheitsnummern erneut.",
    safety_number_unavailable:
      "Die Sicherheitsnummer ist gerade nicht verfügbar. Versuchen Sie es später erneut.",
    safety_number_copy: "Nummer kopieren",
    safety_number_mark_verified: "Als verifiziert markieren",
    safety_number_clear: "Verifizierung entfernen",
    safety_number_record_unreadable:
      "Die gespeicherte Bestätigung für diesen Kontakt kann auf diesem Gerät nicht gelesen werden. Entferne sie und vergleiche dann die Sicherheitsnummer erneut.",
    safety_number_save_failed:
      "Die Verifizierung wurde nicht gespeichert. Versuchen Sie es erneut.",
    safety_number_check_again: "Erneut prüfen",
    safety_number_unchecked_description:
      "Aster kann den Verschlüsselungsschlüssel von {{name}} anhand Ihrer früheren Prüfung nicht bestätigen. Damit {{name}} als verifiziert markiert bleibt, vergleichen Sie die Sicherheitsnummern erneut.",
    safety_number_unchecked_send_title:
      "Zuerst Sicherheitsnummern vergleichen?",
    safety_number_unchecked_send_description:
      "Aster kann den Verschlüsselungsschlüssel von {{name}} anhand Ihrer früheren Prüfung nicht bestätigen. Wenn Sie diese Nachricht ohne Vergleich senden, bleibt {{name}} nicht verifiziert und Aster fragt beim nächsten Mal erneut.",
    safety_number_send_once: "Diese Nachricht senden",
    safety_number_unbound_remove:
      "Aster kann den aktuellen Verschlüsselungsschlüssel von {{name}} nicht dem Konto zuordnen, daher können Sie ihn nicht verifizieren. Entfernen Sie die Verifizierung, um nicht mehr zum Vergleichen aufgefordert zu werden.",
    safety_number_unbound:
      "Sie können diese Sicherheitsnummer noch nicht verifizieren, weil die Verschlüsselungsschlüssel dieses Kontakts nicht zu seinem Konto passen. Senden Sie ihm eine Nachricht und versuchen Sie es dann erneut.",
    couldnt_load: "Laden fehlgeschlagen.",
    try_again_action: "Erneut versuchen",
    merge_primary_label: "Hauptkontakt",
    merge_make_primary: "Als Hauptkontakt",
    merge_primary_description:
      "Der Hauptkontakt behält seine Angaben und erhält alle E-Mail-Adressen. Die anderen Kontakte wandern in den Papierkorb.",
    delete_folder_account_password: "Kontopasswort",
    delete_folder_step_up_hint:
      "Dieser Ordner ist passwortgeschützt. Geben Sie Ihr Kontopasswort ein, um ihn zu löschen.",
    delete_folder_totp_code: "Code der Zwei-Faktor-Authentifizierung",
    delete_folder_purge_option: "Die enthaltenen E-Mails endgültig vernichten",
    delete_folder_purge_warning:
      "Vernichtete E-Mails werden auf allen Geräten zerstört und lassen sich nicht wiederherstellen.",
    delete_folder_purge_acknowledge:
      "Mir ist klar, dass sich diese E-Mails nicht wiederherstellen lassen.",
    delete_folder_purged_items:
      "Ordner gelöscht und {count} Nachrichten endgültig vernichtet.",
    delete_folder_purged_items_one:
      "Ordner gelöscht und {count} Nachricht endgültig vernichtet.",
    delete_folder_deleted_no_purge:
      "Ordner gelöscht. Die enthaltenen E-Mails bleiben in Ihrem Konto.",
    delete_folder_password_required: "Geben Sie Ihr Kontopasswort ein.",
    delete_folder_totp_required:
      "Geben Sie Ihren Code der Zwei-Faktor-Authentifizierung ein.",
    mail_key_upgrade_title: "Gespeicherte E-Mails werden aktualisiert",
    mail_key_upgrade_running:
      "Aster Mail verschlüsselt deine gespeicherten Nachrichten mit deinen aktuellen Schlüsseln neu. Lass dieses Fenster geöffnet, bis der Vorgang abgeschlossen ist.",
    mail_key_upgrade_progress: "{count} Nachrichten geprüft",
    mail_key_upgrade_progress_one: "{count} Nachricht geprüft",
    mail_key_upgrade_failed:
      "Aster Mail konnte deine gespeicherten Nachrichten nicht vollständig aktualisieren. Deine E-Mails sind unverändert. Prüfe deine Verbindung und versuche es erneut.",
    mail_key_upgrade_retry: "Erneut versuchen",
    mail_key_upgrade_done_title:
      "Einige ältere Nachrichten lassen sich nicht öffnen",
    mail_key_upgrade_skipped:
      "{count} Nachrichten konnten noch nicht aktualisiert werden.",
    mail_key_upgrade_skipped_one:
      "{count} Nachricht konnte noch nicht aktualisiert werden.",
    mail_key_upgrade_unreadable:
      "Mit Ihren aktuellen Schlüsseln lassen sich {count} ältere Nachrichten nicht öffnen. Ihre übrigen E-Mails funktionieren wie gewohnt, und es wurde nichts gelöscht. Um diese Nachrichten zu öffnen, stellen Sie Ihre Daten mit einem Wiederherstellungscode, einem früheren Passwort oder einer Schlüsseldatei wieder her.",
    mail_key_upgrade_unreadable_one:
      "Mit Ihren aktuellen Schlüsseln lässt sich {count} ältere Nachricht nicht öffnen. Ihre übrigen E-Mails funktionieren wie gewohnt, und es wurde nichts gelöscht. Um diese Nachricht zu öffnen, stellen Sie Ihre Daten mit einem Wiederherstellungscode, einem früheren Passwort oder einer Schlüsseldatei wieder her.",
    mail_key_upgrade_unreadable_info_title:
      "Warum einige Nachrichten gesperrt sind",
    mail_key_upgrade_unreadable_info:
      "Aster Mail verschlüsselt Ihre E-Mails mit Schlüsseln, die zu Ihrem Konto gehören. Nach einer Passwortänderung oder einer Kontowiederherstellung benötigen ältere Nachrichten möglicherweise noch einen früheren Schlüssel. Wenn Sie Ihre Daten wiederherstellen, wird dieser Schlüssel wieder hinzugefügt. Wenn Sie alle Nachrichten öffnen können, können Sie dieses Fenster schließen.",
    delete_folder_verification_failed:
      "Prüfen Sie Passwort und Code und versuchen Sie es erneut.",
    qr_code: "QR-Code",
    profile_picture_removed: "Profilbild entfernt",
    failed_remove_profile_picture: "Versuchen Sie es erneut.",
    remove_photo: "Foto entfernen",
    profile_picture_title: "Profilbild ändern",
    profile_picture_gallery: "Aus der Galerie auswählen",
    profile_picture_gallery_hint: "Wähle einen der Aster-Hintergründe",
    profile_picture_upload: "Vom Gerät hochladen",
    profile_picture_upload_hint: "JPEG, PNG oder WebP, bis zu 5 MB",
    profile_picture_gallery_failed:
      "Die Galerie wurde nicht geladen. Prüfe deine Verbindung und versuche es erneut.",
    profile_picture_categories: "Galeriekategorien",
    profile_picture_cat_all: "Alle",
    profile_picture_cat_space: "Weltraum",
    profile_picture_cat_night_sky: "Nachthimmel",
    profile_picture_cat_water: "Wasser",
    profile_picture_cat_planets: "Planeten",
    profile_picture_cat_landscapes: "Landschaften",
    profile_picture_cat_forest: "Wald",
    profile_picture_cat_cities: "Städte",
    profile_picture_cat_aurora: "Polarlicht",
    profile_picture_cat_mountains: "Berge",
    profile_picture_cat_ocean: "Ozean",
    profile_picture_cat_desert: "Wüste",
    profile_picture_credit: "Foto: {{credit}}. Zugeschnitten und skaliert.",
    toggle_alias: "Diesen Alias aktivieren oder deaktivieren",
    enter_passphrase: "Geben Sie Ihre Passphrase ein",
    app_name: "Aster Mail",
    loading_stuck: "Das dauert länger als gewöhnlich",
    boot_failed_title: "Aster Mail konnte nicht geladen werden",
    boot_failed_text: "Prüfe deine Verbindung und versuche es dann erneut.",
    boot_clear_cache: "Cache leeren und neu laden",
    reload_page: "Neu laden",
    loading: "Laden...",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    edit: "Bearbeiten",
    create: "Erstellen",
    search: "Suchen",
    close: "Schließen",
    confirm: "Bestätigen",
    contact_support: "Support kontaktieren",
    back: "Zurück",
    next: "Weiter",
    previous: "Zurück",
    done: "Fertig",
    yes: "Ja",
    no: "Nein",
    ok: "OK",
    retry: "Erneut versuchen",
    refresh: "Aktualisieren",
    copy: "Kopieren",
    copied: "Kopiert",
    inactive: "Inaktiv",
    download: "Herunterladen",
    upload: "Hochladen",
    unsupported_image_type:
      "Dieser Dateityp wird nicht unterstützt. Speichern Sie das Bild als PNG, JPEG, WebP oder GIF und versuchen Sie es erneut.",
    csv_too_large:
      "Diese CSV-Datei enthält mehr als 10.000 Zeilen. Um alle zu importieren, teilen Sie sie in kleinere Dateien auf und importieren Sie jede einzeln.",
    export: "Exportieren",
    import: "Importieren",
    select_all: "Alle auswählen",
    deselect_all: "Alle abwählen",
    no_results: "Keine Ergebnisse gefunden",
    show_more: "Mehr anzeigen",
    show_less: "Weniger anzeigen",
    contacts: "Kontakte",
    send_feedback_to_aster: "Feedback an Aster senden",
    folders: "Ordner",
    add_to_folders: "Zu Ordnern hinzufügen",
    more: "Mehr",
    less: "Weniger",
    mail: "E-Mail",
    labels: "Labels",
    no_folders_yet: "Noch keine Ordner",
    no_labels_yet: "Noch keine Labels",
    label_unable_to_decrypt: "Entschlüsselung nicht möglich",
    aliases: "Aliase",
    no_aliases_yet: "Noch keine Aliase",
    storage_used: "Speicher belegt",
    storage_under_one_percent: "< 1 %",
    upgrade: "Erweitern",
    of: "von",
    page: "Seite",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster-Apps",
    app_name_mail: "Mail",
    app_name_calendar: "Kalender",
    app_current_tip: "{{app}} (Aktuell)",
    app_description_mail: "Ende-zu-Ende-verschlüsselte E-Mail",
    app_you_are_here: "Du bist hier",
    app_description_calendar: "Ende-zu-Ende-verschlüsselter Kalender",
    app_description_domains: "Domains kaufen und verwalten",
    aster_account: "Mein Aster-Konto",
    signs_in_as: "Aster-Adresse: {{email}}",
    workspace_title: "Workspace von {{name}} | Aster Mail",
    create_folder: "Ordner erstellen",
    create_label: "Label erstellen",
    more_folders: "{{count}} weitere Ordner",
    more_labels: "{{count}} weitere Labels",
    saved: "Gespeichert",
    settings_not_saved: "Nicht gespeichert",
    saving: "Speichern...",
    searching: "Suche läuft...",
    update: "Aktualisieren",
    add: "Hinzufügen",
    resend: "Erneut senden",
    verified: "Verifiziert",
    not_verified: "Nicht verifiziert",
    reset_all_settings: "Alle Einstellungen zurücksetzen",
    restore_defaults_description:
      "Alle Einstellungen auf die Standardwerte zurücksetzen",
    reset_confirm_message:
      "Alle Einstellungen zurücksetzen? Dadurch werden alle Ihre Einstellungen auf die Standardwerte zurückgesetzt.",
    all_settings_reset: "Alle Einstellungen auf Standard zurückgesetzt",
    delete_account: "Konto löschen",
    erase_all_data: "Alle Ihre Inhalte und Daten dauerhaft löschen",
    display_name_visible: "Der Name, den andere in Ihrem Workspace sehen",
    inactivity_window: "Inaktivitätsfenster",
    inactivity_window_description:
      "Kostenlose Konten, die so viele Monate inaktiv sind, werden dauerhaft gelöscht. Warnungen werden an Ihren Aster-Posteingang und Ihre Wiederherstellungs-E-Mail gesendet.",
    inactivity_window_info_title: "Wie die Inaktivitätsrichtlinie funktioniert",
    inactivity_window_info_description:
      "Wenn Ihr Konto für die von Ihnen festgelegte Dauer keine Aktivität aufweist, wird es zusammen mit all Ihren Daten dauerhaft gelöscht. Als Aktivität zählt die Anmeldung über einen beliebigen Client: Web, Desktop, Mobilgerät oder Bridge. Sie erhalten Warn-E-Mails nach {{first}}, {{second}} und {{final}} Inaktivität, sowohl an Ihren Aster-Posteingang als auch an Ihre Wiederherstellungs-E-Mail-Adresse. Für zahlende Abonnenten gilt diese Regelung nicht.",
    inactivity_window_step_up_description:
      "Bestätigen Sie zu Ihrer Sicherheit Ihr Passwort, um das Inaktivitätsfenster zu ändern.",
    inactivity_window_months: "{{n}} Monate",
    inactivity_window_saved: "Inaktivitätsfenster aktualisiert",
    recovery_email: "Wiederherstellungs-E-Mail-Adresse",
    recovery_email_description:
      "Diese E-Mail wird zur Wiederherstellung Ihres Kontos verwendet",
    recovery_email_modal_description:
      "Diese E-Mail wird zur Wiederherstellung Ihres Kontos verwendet, falls Sie den Zugang verlieren.",
    recovery_email_readable_notice:
      "Um Bestätigungs- und Passwortzurücksetzungsnachrichten an diese Adresse zu senden, speichert Aster Mail eine lesbare Kopie davon auf dem Server.",
    enter_recovery_email: "Wiederherstellungs-E-Mail eingeben",
    enter_valid_email: "Geben Sie eine gültige E-Mail-Adresse ein",
    failed_to_save:
      "Ihre Änderungen wurden nicht gespeichert. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut. Die frühere Version ist weiterhin vorhanden.",
    verification_sent:
      "Bestätigungs-E-Mail an {{email}} gesendet. Überprüfen Sie Ihren Posteingang und klicken Sie auf den Link zur Bestätigung.",
    verification_email_sent: "Bestätigungs-E-Mail gesendet",
    failed_verification_email:
      "Die Bestätigungs-E-Mail konnte nicht gesendet werden. Versuchen Sie es in einem Moment erneut. Ihr Konto bleibt unverändert.",
    profile_picture_updated: "Profilbild aktualisiert",
    failed_save_profile_picture:
      "Ihr neues Profilbild wurde nicht gespeichert. Versuchen Sie es erneut. Das alte Bild wird weiterhin angezeigt.",
    failed_upload_image: "Versuchen Sie es erneut.",
    image_size_error:
      "Dieses Bild überschreitet die Grenze von 5 MB. Verwenden Sie ein kleineres oder komprimiertes Bild.",
    recovery_conflict:
      "Diese Adresse schützt bereits die maximal möglichen 20 Aster-Konten. Verwenden Sie eine andere Adresse.",
    copied_to_clipboard: "In die Zwischenablage kopiert",
    address_copied_to_clipboard: "Adresse in die Zwischenablage kopiert",
    offline: "Offline",
    back_online: "Wieder online",
    dont_ask_again: "Nicht erneut fragen",
    enable: "Aktivieren",
    test: "Testen",
    preview: "Vorschau",
    general: "Allgemein",
    name: "Name",
    description: "Beschreibung",
    color: "Farbe",
    rename: "Umbenennen",
    remove: "Entfernen",
    apply: "Anwenden",
    manage: "Verwalten",
    undo: "Rückgängig",
    undo_all: "Alle {count} rückgängig machen",
    send_now: "Jetzt senden",
    now: "Jetzt",
    saved_on_date: "Gespeichert am {{ date }}",
    saved_at_time: "Gespeichert um {{ time }}",
    label_already_exists:
      "Sie haben bereits ein Label mit diesem Namen. Wählen Sie einen anderen Namen.",
    label_name_too_long:
      "Labelnamen sind auf {{max}} Zeichen begrenzt. Verwenden Sie einen kürzeren Namen.",
    folder_already_exists:
      "Sie haben bereits einen Ordner mit diesem Namen. Wählen Sie einen anderen Namen.",
    folder_name_too_long:
      "Ordnernamen sind auf {{max}} Zeichen begrenzt. Verwenden Sie einen kürzeren Namen.",
    unsubscribe_link_available: "Abmeldelink verfügbar",
    email_unsubscribe_available: "E-Mail-Abmeldung verfügbar",
    one_click_unsubscribe_available: "Ein-Klick-Abmeldung verfügbar",
    unsubscribe_error_manual:
      "Das Abbestellen war nicht möglich. Um sich auf der Seite des Absenders abzumelden, wählen Sie Link öffnen.",
    unsubscribed_successfully: "Erfolgreich abgemeldet",
    expand_all: "Alle erweitern",
    collapse_all: "Alle einklappen",
    delete_folder_confirm: "Möchten Sie den Ordner wirklich löschen",
    delete_folder_subfolders:
      " Unterordner werden auf die oberste Ebene verschoben.",
    delete_folder_warning:
      "Dadurch wird der Ordner gelöscht. Dies lässt sich nicht rückgängig machen. Die enthaltenen E-Mails bleiben in Ihrem Konto, sind aber nicht mehr in diesem Ordner abgelegt.",
    select_a_color: "Farbe auswählen",
    change_folder_color: "Ordnerfarbe ändern",
    folder_name: "Ordnername",
    rename_folder_description:
      "Geben Sie einen neuen Namen für diesen Ordner ein",
    rename_folder: "Ordner umbenennen",
    move_folder: "Ordner verschieben",
    move_folder_description: "Neuen übergeordneten Ordner auswählen",
    select_parent_folder: "Übergeordneten Ordner auswählen",
    top_level_no_parent: "Oberste Ebene (kein übergeordneter Ordner)",
    parent_folder: "Übergeordneter Ordner",
    create_sublabel: "Unterlabel erstellen",
    move_label: "Label verschieben",
    move_label_description:
      "Neues übergeordnetes Label für dieses Label auswählen",
    select_parent_label: "Übergeordnetes Label auswählen",
    parent_label: "Übergeordnetes Label",
    no_parent_label: "Oberste Ebene (kein übergeordnetes Label)",
    failed_to_move_label:
      "Dieses Label wurde nicht verschoben. Versuchen Sie es erneut.",
    label_delete_keeps_sublabels:
      "Unterlabels werden nicht gelöscht. Sie rücken eine Ebene nach oben.",
    move_up: "Nach oben",
    hide_from_sidebar: "In der Seitenleiste ausblenden",
    show_in_sidebar: "In der Seitenleiste anzeigen",
    hidden_from_sidebar: "In der Seitenleiste ausgeblendet",
    alias_hidden_from_sidebar_toast: "Alias in der Seitenleiste ausgeblendet",
    alias_shown_in_sidebar_toast: "Alias in der Seitenleiste angezeigt",
    aliases_all_hidden_from_sidebar:
      "Alle deine Aliasse sind in der Seitenleiste ausgeblendet.",
    labels_sorted_a_to_z: "Labels von A bis Z sortiert",
    move_down: "Nach unten",
    sort_a_to_z: "Von A bis Z sortieren",
    folders_sorted_a_to_z: "Ordner von A bis Z sortiert",
    move_to: "Verschieben nach",
    lock_extra_security: "Du kannst das Passwort jederzeit entfernen.",
    unlock_folder_description:
      "Damit wird das Ordnerpasswort entfernt. Die E-Mails darin bleiben genauso verschlüsselt.",
    lock_folder_description:
      "Du brauchst dieses Passwort, um den Ordner zu öffnen. Die E-Mails darin sind genauso verschlüsselt wie deine übrigen E-Mails.",
    extra_protection_layer: "Ordnerpasswort",
    lock_folder: "Ordner sperren",
    unlock_folder: "Ordner entsperren",
    cancel_scheduled: "Geplant abbrechen",
    edit_reschedule: "Bearbeiten & neu planen",
    reschedule: "Neu planen",
    send_time_updated: "Sendezeit aktualisiert",
    delete_folder: "Ordner löschen",
    change_color: "Farbe ändern",
    change_icon: "Symbol ändern",
    more_information: "Weitere Informationen",
    lock: "Sperren",
    folder_password_settings: "Passworteinstellungen",
    lock_all_folders: "Alle geschützten Ordner sperren",
    lock_all_folders_description:
      "Sperrt alle geschützten Ordner, die gerade entsperrt sind",
    folder_locked_notice: "Ordner gesperrt",
    folders_locked_notice: "Geschützte Ordner gesperrt",
    remove_lock: "Sperre entfernen",
    create_subfolder: "Unterordner erstellen",
    mute_notifications: "Benachrichtigungen stummschalten",
    unmute_notifications: "Stummschaltung aufheben",
    notifications_muted: "Benachrichtigungen stummgeschaltet",
    new_message: "Neue Nachricht",
    expand: "Erweitern",
    collapse: "Einklappen",
    minimize: "Minimieren",
    fullscreen: "Vollbild",
    exit_fullscreen: "Vollbild beenden",
    delete_draft: "Entwurf löschen",
    remove_formatting: "Formatierung entfernen",
    remove_formatting_warning:
      "Beim Wechsel zu Nur-Text wird die gesamte Formatierung aus diesem Entwurf entfernt und lässt sich nicht wiederherstellen. Ihre anderen Entwürfe sind nicht betroffen.",
    seconds: "Sekunden",
    password_protected: "Passwortgeschützt",
    open_menu: "Menü öffnen",
    collapse_sidebar: "Seitenleiste einklappen",
    expand_sidebar: "Seitenleiste ausklappen",
    close_menu: "Menü schließen",
    keyboard_shortcuts: "Tastenkürzel",
    skip_to_content: "Zum Hauptinhalt springen",
    main_navigation: "Hauptnavigation",
    enable_shortcuts: "Tastenkürzel aktivieren",
    shortcuts_disabled_message:
      "Tastenkürzel sind deaktiviert. Um sie zu verwenden, aktivieren Sie sie unter Einstellungen > Erscheinungsbild > Barrierefreiheit.",
    navigation: "Navigation",
    actions: "Aktionen",
    global: "Global",
    search_emojis: "Emojis suchen...",
    skin_tone: "Hautton",
    skin_tone_default: "Standard",
    skin_tone_light: "Hell",
    skin_tone_medium_light: "Mittelhell",
    skin_tone_medium: "Mittel",
    skin_tone_medium_dark: "Mitteldunkel",
    skin_tone_dark: "Dunkel",
    wrap: "Umbrechen",
    unwrap: "Entfalten",
    source_copied_to_clipboard: "Quelltext in die Zwischenablage kopiert",
    phone: "Telefon",
    company: "Unternehmen",
    street: "Straße",
    city: "Stadt",
    state: "Bundesland",
    country: "Land",
    birthday: "Geburtstag",
    birthday_month: "Monat",
    birthday_day: "Tag",
    birthday_year_optional: "Jahr (optional)",
    notes: "Notizen",
    hide_notes: "Notizen ausblenden",
    sender_note_load_failed: "Ihre Notiz wurde nicht geladen.",
    sender_note_save_failed: "Ihre Notiz wurde nicht gespeichert.",
    favorite: "Favorit",
    favorited: "Favorisiert",
    added_to_favorites: "Zu Favoriten hinzugefügt",
    removed_from_favorites: "Aus Favoriten entfernt",
    favorites: "Favoriten",
    has_email: "Hat E-Mail",
    has_phone: "Hat Telefon",
    has_company: "Hat Unternehmen",
    recently_added: "Kürzlich hinzugefügt",
    sort: "Sortieren",
    delete_contact: "Kontakt löschen",
    delete_selected_contacts: "Ausgewählte Kontakte löschen",
    search_contacts: "Kontakte suchen...",
    later_today: "Später heute",
    tomorrow: "Morgen",
    this_weekend: "Dieses Wochenende",
    next_week: "Nächste Woche",
    next_month: "Nächsten Monat",
    tomorrow_morning: "Morgen früh",
    in_one_hour: "In einer Stunde",
    tonight: "Heute Abend",
    tomorrow_afternoon: "Morgen Nachmittag",
    monday_morning: "Montag früh",
    search_senders: "Absender suchen...",
    no_senders_found: "Keine Absender gefunden",
    no_emails_to_process: "Keine E-Mails zu verarbeiten",
    archive_emails_from_sender: "E-Mails vom Absender archivieren",
    delete_emails_from_sender: "E-Mails vom Absender löschen",
    move_emails_from_sender: "E-Mails vom Absender verschieben",
    compose_new_email: "Neue E-Mail verfassen",
    refresh_inbox: "Posteingang aktualisieren",
    inbox_refreshed: "Posteingang aktualisiert",
    upgrade_plan: "Plan upgraden",
    alias_limit_reached: "Alias-Limit erreicht",
    delete_alias: "Alias löschen",
    delete_domain: "Domain löschen",
    delete_address: "Adresse löschen",
    copy_address: "Adresse kopieren",
    copy_value: "Wert kopieren",
    enter_password_prompt: "Passwort eingeben",
    two_fa_code_placeholder: "6-stelliger 2FA-Code",
    export_private_key: "Privaten Schlüssel exportieren",
    regenerate_recovery_codes: "Wiederherstellungscodes neu generieren",
    search_index: "Suchindex",
    deleting: "Löschen...",
    search_forwarding_rules: "Weiterleitungsregeln suchen...",
    search_allowlist: "Erlaubtliste durchsuchen...",
    search_blocked_senders: "Blockierte Absender suchen...",
    enter_email_to_block: "E-Mail-Adresse zum Blockieren eingeben...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Überprüfung...",
    continue: "Weiter",
    processing: "Verarbeitung...",
    select_placeholder: "Auswählen...",
    processing_count: "Verarbeitung {{completed}} von {{total}}...",
    add_to_contacts: "Zu Kontakten hinzufügen",
    work: "Arbeit",
    personal: "Persönlich",
    family: "Familie",
    other: "Sonstiges",
    basic: "Grundlegend",
    details: "Details",
    address: "Adresse",
    social: "Sozial",
    photo: "Foto",
    files: "Dateien",
    fields: "Felder",
    first_name: "Vorname",
    last_name: "Nachname",
    email: "E-Mail",
    job_title: "Berufsbezeichnung",
    postal_code: "Postleitzahl",
    website: "Webseite",
    first_name_placeholder: "Max",
    last_name_placeholder: "Mustermann",
    middle_name: "Zweiter Vorname",
    title: "Titel",
    name_suffix: "Namenszusatz",
    phonetic_first_name: "Phonetischer Vorname",
    phonetic_middle_name: "Phonetischer zweiter Vorname",
    phonetic_last_name: "Phonetischer Nachname",
    nickname: "Spitzname",
    role: "Rolle",
    department: "Abteilung",
    comment: "Kommentar",
    pronouns: "Pronomen",
    dates: "Daten",
    related_people: "Verwandte Personen",
    related_person: "Verwandte Person",
    event: "Ereignis",
    instant_messenger: "Messenger",
    social_networks: "Soziale Netzwerke",
    websites: "Webseiten",
    instant_messengers: "Instant Messenger",
    add_more: "Weitere hinzufügen",
    hide: "Ausblenden",
    username: "Benutzername",
    identity: "Identität",
    communication: "Kommunikation",
    web_security: "Web & Sicherheit",
    type_home: "Privat",
    type_work: "Arbeit",
    type_other: "Sonstige",
    type_personal: "Privat",
    type_custom: "Benutzerdefiniert",
    custom_label: "Bezeichnung",
    share_as_text: "Als Text teilen",
    share_as_vcard: "Als vCard teilen",
    importing_progress: "{{current}} von {{total}} wird importiert",
    entry_type: "Typ",
    add_address: "Adresse hinzufügen",
    type_mobile: "Mobil",
    type_fax: "Fax",
    type_pager: "Pager",
    type_anniversary: "Jahrestag",
    type_graduation: "Abschluss",
    type_wedding: "Hochzeit",
    type_assistant: "Assistent",
    type_manager: "Vorgesetzter",
    type_spouse: "Ehepartner",
    type_partner: "Partner",
    type_child: "Kind",
    type_parent: "Elternteil",
    type_sibling: "Geschwister",
    type_friend: "Freund",
    type_relative: "Verwandte(r)",
    type_mother: "Mutter",
    type_father: "Vater",
    type_brother: "Bruder",
    type_sister: "Schwester",
    relations: "Beziehungen",
    add_relation: "Beziehung hinzufügen",
    remove_relation: "Beziehung entfernen",
    relation_type: "Beziehungstyp",
    social_link_placeholder: "Link oder Benutzername",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Privat",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@beispiel.de",
    phone_placeholder: "+49 170 123 4567",
    company_placeholder: "Musterfirma GmbH",
    job_title_placeholder: "Softwareentwickler",
    notes_placeholder: "Notizen zu diesem Kontakt hinzufügen...",
    address_placeholder: "Musterstraße 123",
    city_placeholder: "Berlin",
    state_placeholder: "Berlin",
    postal_code_placeholder: "10115",
    country_placeholder: "Deutschland",
    website_placeholder: "https://beispiel.de",
    delete_contact_confirmation:
      "{{name}} löschen? Dies lässt sich nicht rückgängig machen.",
    delete_contacts_confirmation:
      "Sind Sie sicher, dass Sie {{count}} Kontakt(e) löschen möchten? Diese Aktion kann nicht rückgängig gemacht werden.",
    add_new_field_type: "Neuen Feldtyp hinzufügen",
    field_name_placeholder: "Feldname...",
    skip: "Überspringen",
    password_strength_weak: "Schwach",
    password_strength_fair: "Mittel",
    password_strength_strong: "Stark",
    password_strength_very_secure: "Sehr sicher",
    password_strength_very_secure_tip:
      "Ihr Passwort ist lang und einzigartig genug, um nicht erraten zu werden.",
    selected: "ausgewählt",
    are_you_sure: "Sind Sie sicher?",
    go_back: "Zurückgehen",
    continue_anyway: "Trotzdem fortfahren",
    set_as_default: "Als Standard festlegen",
    billing_alert_body:
      "Ihre Zahlung war nicht erfolgreich. Ihr Zugriff wird bald eingeschränkt.",
    billing_alert_body_days:
      "Ihre Zahlung war nicht erfolgreich. Ihr Zugriff wird in {{days}} Tagen eingeschränkt.",
    billing_alert_action: "Bezahlen",
    billing_confirm_body:
      "Ihre Bank möchte, dass Sie Ihre nächste Zahlung bestätigen. Bestätigen Sie sie, damit Ihr Tarif aktiv bleibt.",
    billing_confirm_action: "Zahlung bestätigen",
    dismiss: "Verwerfen",
    web_sandbox_off_title: "Webinhalte laufen ohne die System-Sandbox",
    web_sandbox_off_body:
      "Auf diesem Computer kann Aster Mail die bubblewrap-Sandbox nicht starten, daher laufen Webinhalte ohne sie. Um sie wieder zu aktivieren, installieren Sie das Paket bubblewrap, erlauben Sie unprivilegierte User-Namespaces und starten Sie Aster Mail neu.",
    load_content: "Laden",
    open_link: "Link öffnen",
    zoom_in: "Vergrößern",
    zoom_out: "Verkleinern",
    zoom_to_fit: "An Fenster anpassen",
    no_icon: "Kein Symbol",
    icon_group_essentials: "Grundlagen",
    icon_group_mail: "Mail",
    icon_group_money: "Geld",
    icon_group_work: "Arbeit",
    icon_group_school: "Schule",
    color_red: "Rot",
    color_orange: "Orange",
    color_amber: "Bernstein",
    color_yellow: "Gelb",
    color_lime: "Limette",
    color_green: "Grün",
    color_emerald: "Smaragd",
    color_teal: "Petrol",
    color_cyan: "Cyan",
    color_sky: "Himmelblau",
    color_blue: "Blau",
    color_indigo: "Indigo",
    color_violet: "Violett",
    color_purple: "Lila",
    color_fuchsia: "Fuchsia",
    color_pink: "Pink",
    color_rose: "Rosé",
    color_custom: "Benutzerdefinierte Farbe",
    color_brightness: "Helligkeit",
    color_hex: "Hex-Farbe",
    color_hex_invalid: "Gib eine Hex-Farbe wie #3b82f6 ein",
    tag_icon_tag: "Etikett",
    tag_icon_folder: "Ordner",
    tag_icon_star: "Stern",
    tag_icon_bookmark: "Lesezeichen",
    tag_icon_flag: "Flagge",
    tag_icon_check: "Häkchen",
    tag_icon_bell: "Glocke",
    tag_icon_heart: "Herz",
    tag_icon_sparkles: "Funken",
    tag_icon_fire: "Feuer",
    tag_icon_bolt: "Blitz",
    tag_icon_clock: "Uhr",
    tag_icon_info: "Info",
    tag_icon_warning: "Warnung",
    tag_icon_envelope: "Umschlag",
    tag_icon_at: "At-Zeichen",
    tag_icon_chat: "Chat",
    tag_icon_send: "Senden",
    tag_icon_draft: "Entwurf",
    tag_icon_document: "Dokument",
    tag_icon_archive: "Archiv",
    tag_icon_trash: "Papierkorb",
    tag_icon_shield: "Schild",
    tag_icon_lock: "Schloss",
    tag_icon_eye_slash: "Verborgen",
    tag_icon_currency: "Währung",
    tag_icon_money: "Geld",
    tag_icon_bank: "Bank",
    tag_icon_card: "Karte",
    tag_icon_wallet: "Brieftasche",
    tag_icon_receipt: "Beleg",
    tag_icon_chart: "Diagramm",
    tag_icon_cart: "Warenkorb",
    tag_icon_gift: "Geschenk",
    tag_icon_ticket: "Ticket",
    tag_icon_crypto: "Krypto",
    tag_icon_briefcase: "Aktentasche",
    tag_icon_building: "Gebäude",
    tag_icon_user: "Person",
    tag_icon_users: "Personen",
    tag_icon_calendar: "Kalender",
    tag_icon_clipboard: "Klemmbrett",
    tag_icon_presentation: "Präsentation",
    tag_icon_trophy: "Pokal",
    tag_icon_code: "Code",
    tag_icon_key: "Schlüssel",
    tag_icon_link: "Link",
    tag_icon_graduation: "Doktorhut",
    tag_icon_book: "Buch",
    tag_icon_pencil: "Bleistift",
    tag_icon_calculator: "Taschenrechner",
    tag_icon_beaker: "Becherglas",
    tag_icon_language: "Sprache",
    pronouns_placeholder: "sie/ihr, er/ihm",
    tag_icon_package: "Paket",
    tag_icon_home: "Zuhause",
    tag_icon_truck: "Lkw",
    tag_icon_map_pin: "Kartennadel",
    tag_icon_camera: "Kamera",
    tag_icon_music: "Musik",
    tag_icon_cloud: "Wolke",
    tag_icon_sun: "Sonne",
    tag_icon_moon: "Mond",
    tag_icon_globe: "Globus",
    tag_icon_phone: "Telefon",
    tag_icon_news: "Nachrichten",
    tag_icon_bulb: "Glühbirne",
    tag_icon_tools: "Werkzeuge",
    tag_icon_ban: "Blockiert",
    icon_group_everyday: "Alltag",
    random: "Zufällig",
    custom: "Benutzerdefiniert",
    standard: "Standard",
    host: "Host",
    value: "Wert",
    priority: "Priorität",
    instructions: "Anweisungen",
    tip: "Tipp",
    step_x_of_y: "Schritt {{current}} von {{total}}",
    not_detected: "Nicht erkannt",
    navigate: "Navigieren",
    commands_count: "{{count}} Befehle",
    commands_count_one: "{{count}} Befehl",
    no_commands_found: "Keine Befehle gefunden",
    type_command_or_search: "Befehl eingeben oder suchen...",
    failed_to_load_emails:
      "Ihr Posteingang wurde nicht geladen. Ziehen Sie zum Aktualisieren nach unten oder versuchen Sie es erneut. Ihre Mails auf dem Server sind sicher.",
    no_emails_match_criteria: "Keine E-Mails entsprechen diesen Kriterien",
    failed_to_update_emails:
      "Diese Änderungen wurden nicht gespeichert. Versuchen Sie es erneut. Die E-Mails selbst sind unverändert.",
    failed_to_archive_emails:
      "Das Archivieren wurde nicht abgeschlossen. Versuchen Sie es erneut. Die E-Mails befinden sich weiterhin in Ihrem Posteingang.",
    failed_to_unarchive_emails:
      "Das Verschieben in den Posteingang wurde nicht abgeschlossen. Versuchen Sie es erneut. Die E-Mails sind weiterhin archiviert.",
    something_went_wrong: "Ein Fehler ist aufgetreten.",
    no_matching_labels: "Keine passenden Labels",
    enter_field_value: "{{field}} eingeben...",
    composer_load_error:
      "Der Verfasser wurde nicht geladen. Schließen Sie dieses Fenster und öffnen Sie es erneut. Ihr Entwurf ist gespeichert.",
    unable_to_load_composer: "Der Verfasser wurde nicht geladen.",
    email_render_error:
      "Diese E-Mail konnte auf diesem Gerät nicht angezeigt werden. Öffnen Sie sie erneut oder sehen Sie sich den Quelltext an. Ihr Posteingang ist nicht betroffen.",
    unable_to_display_email: "Diese E-Mail lässt sich gerade nicht anzeigen.",
    error_details: "Fehlerdetails",
    view_status: "Status anzeigen",
    try_again: "Erneut versuchen",
    unexpected_error_refresh:
      "Etwas ist schiefgelaufen. Laden Sie die Seite neu, um fortzufahren.",
    unsupported_browser: "Browser nicht unterstützt.",
    unsupported_browser_detail: "Versuchen Sie es mit einem anderen Browser.",
    and: "und",
    emails_marked_as_read: "{{count}} E-Mail(s) als gelesen markiert",
    emails_archived: "{{count}} E-Mail(s) archiviert",
    emails_moved_to_trash: "{{count}} E-Mail(s) in den Papierkorb verschoben",
    emails_starred: "{{count}} E-Mail(s) mit Stern markiert",
    emails_unstarred: "{{count}} E-Mail(s) Stern entfernt",
    emails_permanently_deleted: "{{count}} E-Mail(s) endgültig gelöscht",
    drafts_deleted: "{{count}} Entwurf/Entwürfe endgültig gelöscht",
    trash_already_empty: "Der Papierkorb ist bereits leer",
    remaining: "verbleibend",
    creating: "Erstellen...",
    adding: "Hinzufügen...",
    checking: "Prüfen...",
    host_name: "Hostname",
    dns_required: "Erforderlich",
    dns_recommended: "Empfohlen",
    dns_required_tip:
      "Ihre Domain braucht diesen Eintrag, damit E-Mails funktionieren. Fügen Sie ihn bei Ihrem DNS-Anbieter hinzu und verifizieren Sie ihn dann.",
    dns_recommended_tip:
      "Optional. Dieser Eintrag verbessert Zustellung und Sicherheit, E-Mails funktionieren aber auch ohne ihn.",
    dns_check_txt_tip:
      "Belegt, dass Ihnen die Domain gehört. Aster sucht nach diesem Eintrag, um das zu bestätigen.",
    dns_check_mx_tip:
      "Leitet eingehende E-Mails für Ihre Domain an Aster weiter. Ohne ihn können Sie keine E-Mails empfangen.",
    dns_check_spf_tip:
      "Führt die Server auf, die E-Mails für Ihre Domain senden dürfen, damit sie seltener im Spam landen.",
    dns_check_dkim_tip:
      "Fügt Ihren ausgehenden E-Mails eine Signatur hinzu, an der Empfänger erkennen, dass sie nicht verändert wurden.",
    dns_check_dmarc_tip:
      "Teilt Empfängern mit, was mit E-Mails geschehen soll, die die SPF- oder DKIM-Prüfung nicht bestehen.",
    dns_status_verified: "Verifiziert",
    dns_status_warning: "Noch nicht eingerichtet",
    dns_status_failed: "Eintrag fehlt",
    dns_status_verified_note:
      "Aster hat diesen Eintrag gefunden und er ist korrekt.",
    dns_status_warning_note:
      "Aster hat diesen Eintrag noch nicht gefunden. Fügen Sie ihn bei Ihrem DNS-Anbieter hinzu und verifizieren Sie ihn dann.",
    dns_status_failed_note:
      "Dieser Eintrag hat früher funktioniert, aber Aster kann ihn jetzt nicht finden. Fügen Sie ihn bei Ihrem DNS-Anbieter erneut hinzu.",
    dns_caveat_mx_replaces_existing:
      "Dies ersetzt vorhandene MX-Eintrage. Entfernen Sie die MX-Eintrage Ihres bisherigen Mailanbieters, sonst erreicht neue Post Aster nicht.",
    dns_caveat_spf_single_record_other_senders:
      "Deine Domain darf nur einen TXT-Eintrag haben, der mit v=spf1 beginnt. Wenn du schon einen hast, füge {{include}} zu diesem hinzu, statt einen zweiten anzulegen.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Fugen Sie dies zuletzt hinzu, wenn SPF und DKIM verifiziert sind. Zu fruh veroffentlicht landet Ihre eigene Post im Spam.",
    dns_caveat_dkim_long_value:
      "Dieser Wert ist länger als 255 Zeichen. Manche DNS-Anbieter, etwa Shopify, akzeptieren so lange Werte nicht. Wenn Ihrer ihn ablehnt, verwenden Sie einen kürzeren Schlüssel.",
    dkim_short_key_button: "Kürzeren Schlüssel verwenden",
    dkim_short_key_confirm:
      "Aster ersetzt den DKIM-Schlüssel dieser Domain durch einen 1024-Bit-Schlüssel, der in 255 Zeichen passt. Name und Wert des Eintrags ändern sich. Fügen Sie den neuen Eintrag bei Ihrem DNS-Anbieter hinzu und löschen Sie den alten.",
    dkim_short_key_confirm_button: "Schlüssel ersetzen",
    dkim_short_key_working: "Schlüssel wird ersetzt",
    dkim_short_key_done:
      "Neuer DKIM-Schlüssel erstellt. Fügen Sie den neuen Eintrag bei Ihrem DNS-Anbieter hinzu.",
    dkim_short_key_done_auto:
      "Neuer DKIM-Schlüssel erstellt und in Ihrem DNS veröffentlicht.",
    dkim_short_key_wait:
      "Warten Sie einige Sekunden und versuchen Sie es dann erneut.",
    post: "Posten",
    link_copied: "Link in die Zwischenablage kopiert",
    invite_sent: "Einladung gesendet",
    sent_copy_missing:
      "E-Mail gesendet, aber es konnte keine Kopie im Ordner „Gesendet“ gespeichert werden.",
    email_sent: "E-Mail gesendet.",
    undo_send_already_sent: "Rückgängig fehlgeschlagen. Bereits gesendet.",
    undo_send_failed: "Rückgängig fehlgeschlagen. Versuchen Sie es erneut.",
    draft_saved_as_copy:
      "Dieser Entwurf wurde an anderer Stelle geändert. Dein Text wurde daher als neuer Entwurf gespeichert.",
    draft_held_for_account:
      "Dieser Entwurf gehört zu einem anderen Konto. Wechseln Sie zurück zu diesem Konto, um ihn zu speichern.",
    undo_send_other_account:
      "Um diese Nachricht rückgängig zu machen, wechseln Sie zurück zu dem Konto, das sie gesendet hat.",
    scheduled_edit_other_account:
      "Um diese geplante Nachricht zu bearbeiten, wechseln Sie zurück zu dem Konto, das sie geplant hat.",
    undo_send_held_for_account:
      "Die Nachricht wurde nicht gesendet. Sie wird wieder geöffnet, wenn Sie zu dem Konto zurückwechseln, das sie verfasst hat.",
    send_now_other_account:
      "Um diese Nachricht jetzt zu senden, wechseln Sie zurück zu dem Konto, das sie verfasst hat.",
    draft_account_unknown:
      "Aster kann nicht erkennen, zu welchem Konto dieser Entwurf gehört, daher wurde er nicht gespeichert. Kopieren Sie Ihre Nachricht, bevor Sie sie schließen.",
    send_reopened_on_switch:
      "Ihre Nachricht wurde nicht gesendet, weil Sie das Konto gewechselt haben. Sie ist wieder geöffnet, damit Sie sie prüfen und senden können.",
    send_lost_on_switch:
      "Eine Nachricht, die Sie gerade gesendet haben, wurde beim Kontowechsel abgebrochen, und Aster konnte sie nicht wieder öffnen.",
    undo_send_opens_in_mailbox:
      "Ihre Nachricht wurde nicht gesendet. Aster öffnet sie wieder, sobald es möglich ist.",
    send_kept_as_draft:
      "Ihre Nachricht wurde nicht gesendet, weil Ihr Konto noch gewechselt wird. Sie bleibt als Entwurf geöffnet, sodass Sie sie gleich senden können.",
    held_send_attachments_missing:
      "Ihre Nachricht ist wieder geöffnet, aber ihre Anhänge konnten nicht behalten werden. Fügen Sie sie vor dem Senden erneut hinzu.",
    undo_send_account_unknown:
      "Ihre Nachricht wurde nicht gesendet. Aster kann nicht erkennen, zu welchem Konto sie gehört, daher konnte sie nicht wieder geöffnet werden.",
    undo_send_failed_offline:
      "Rückgängig fehlgeschlagen. Prüfen Sie Ihre Verbindung.",
    undo_send_too_late:
      "Diese Nachricht wurde bereits gesendet und kann nicht zurückgerufen werden.",
    email_sent_successfully: "E-Mail erfolgreich gesendet",
    scheduled_email_cancelled: "Geplante E-Mail abgebrochen",
    scheduled_cancel_draft_failed:
      "Der Entwurf konnte nicht gespeichert werden. Die E-Mail ist weiterhin geplant. Versuche es noch einmal.",
    scheduled_discard_warning:
      "Für diese E-Mail kann kein Entwurf gespeichert werden. Wenn du sie ohne Speichern abbrichst, kannst du den Text nicht wiederherstellen.",
    scheduled_cancel_without_saving: "Ohne Speichern abbrechen",
    scheduled_cancel_failed:
      "Diese geplante E-Mail wurde nicht abgebrochen. Versuchen Sie es erneut.",
    scheduled_cancel_partial:
      "Einige geplante E-Mails wurden nicht abgebrochen. Versuchen Sie es erneut.",
    email_snoozed: "E-Mail zurückgestellt",
    email_unsnoozed: "E-Mail-Zurückstellung aufgehoben",
    failed_to_snooze:
      "Diese E-Mail wurde nicht zurückgestellt. Versuchen Sie es erneut. Sie befindet sich weiterhin in Ihrem Posteingang.",
    failed_to_unsnooze: "Versuchen Sie es erneut.",
    conversation_moved_to_trash: "Unterhaltung in den Papierkorb verschoben",
    conversation_archived: "Unterhaltung archiviert",
    conversation_marked_as_spam: "Unterhaltung als Spam markiert",
    failed_to_mark_as_spam: "Versuchen Sie es erneut.",
    marked_as_read_toast: "Als gelesen markiert",
    marked_as_unread_toast: "Als ungelesen markiert",
    email_permanently_deleted: "E-Mail endgültig gelöscht",
    pinned_toast: "Angeheftet",
    unpinned_toast: "Losgelöst",
    starred_toast: "Mit Stern markiert",
    unstarred_toast: "Stern entfernt",
    restored_from_trash: "Aus dem Papierkorb wiederhergestellt",
    marked_as_not_spam: "Als kein Spam markiert",
    moved_to_inbox_toast: "In den Posteingang verschoben",
    copied_successfully: "Erfolgreich kopiert",
    unlock: "Entsperren",
    regenerate: "Neu generieren",
    recipient: "Empfänger",
    sending_soon: "Wird gleich gesendet...",
    in_x_minutes: "In {{count}} Minute(n)",
    never: "Nie",
    just_now: "Gerade eben",
    months_ago_long: "vor {{count}} Monat(en)",
    weeks_ago_long: "vor {{count}} Woche(n)",
    days_ago_long: "vor {{count}} Tag(en)",
    hours_ago_long: "vor {{count}} Stunde(n)",
    minutes_ago_long: "vor {{count}} Minute(n)",
    x_days_ago: "vor {{count}} Tagen",
    years_ago_short: "vor {{count}}J",
    months_ago_short: "vor {{count}}Mo",
    weeks_ago_short: "vor {{count}}W",
    days_ago_short: "vor {{count}}T",
    hours_ago_short: "vor {{count}}Std",
    minutes_ago_short: "vor {{count}}Min",
    weeks_remaining: "Noch {{count}} Woche(n)",
    days_remaining: "Noch {{count}} Tag(e)",
    hours_remaining: "Noch {{count}} Stunde(n)",
    minutes_remaining: "Noch {{count}} Minute(n)",
    snooze_expired: "Der Schlummer für diese E-Mail ist beendet.",
    date_at_time: "{{date}} um {{time}}",
    in_parentheses: "({{text}})",
    tomorrow_at_time: "Morgen um {{time}}",
    yesterday_at_time: "Gestern um {{time}}",
    today_at_time: "Heute um {{time}}",
    yesterday: "Gestern",
    today: "Heute",
    active: "Aktiv",
    paused: "Pausiert",
    unnamed_contact: "Unbenannter Kontakt",
    unnamed: "Unbenannt",
    same_email: "Gleiche E-Mail",
    same_phone: "Gleiches Telefon",
    unknown: "Unbekannt",
    text_type: "Text",
    date_type: "Datum",
    number_type: "Zahl",
    phone_type: "Telefon",
    email_type: "E-Mail",
    failed_to_fetch_contacts:
      "Ihre Kontakte wurden nicht geladen. Versuchen Sie es erneut. Ihre gespeicherten Kontakte sind sicher.",
    failed_to_delete_contact: "Versuchen Sie es erneut.",
    contact_deleted: "Kontakt gelöscht",
    contact_saved: "Kontakt gespeichert",
    contact_created: "Kontakt erstellt",
    failed_to_create_contact: "Versuchen Sie es erneut.",
    failed_to_save_contact:
      "Ihre Änderungen an diesem Kontakt wurden nicht gespeichert. Versuchen Sie es erneut. Die vorherige Version ist weiterhin vorhanden.",
    failed_to_delete_contacts: "Versuchen Sie es erneut.",
    failed_to_update_favorites: "Versuchen Sie es erneut.",
    failed_to_read_file:
      "Diese Datei konnte nicht gelesen werden. Versuchen Sie es mit einer anderen.",
    import_failed:
      "Der Import wurde nicht abgeschlossen. Versuchen Sie es erneut. Ihre vorhandenen Daten sind unverändert.",
    scan_failed: "Versuchen Sie es erneut.",
    failed_to_create_field: "Versuchen Sie es erneut.",
    delete_custom_field_title: "Benutzerdefiniertes Feld löschen?",
    delete_custom_field_message:
      "Wenn Sie dieses Feld löschen, werden auch seine Werte bei allen Kontakten entfernt. Dies lässt sich nicht rückgängig machen.",
    failed_to_delete_field: "Versuchen Sie es erneut.",
    failed_to_save_value:
      "Ihre Änderung wurde nicht gespeichert. Versuchen Sie es erneut. Der vorherige Wert ist weiterhin vorhanden.",
    never_synced: "Nie synchronisiert",
    last_sync_successful: "Letzte Synchronisierung erfolgreich",
    last_sync_failed:
      "Der letzte Sync wurde nicht abgeschlossen. Aster versucht es automatisch erneut.",
    failed_to_forward:
      "Die Weiterleitung wurde nicht gesendet. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_schedule:
      "Die Planung wurde nicht gespeichert. Versuchen Sie es erneut. Ihr Entwurf ist sicher.",
    sync_failed:
      "Der Sync wurde nicht abgeschlossen. Aster versucht es automatisch erneut. Ihre Mails auf beiden Seiten sind sicher.",
    clearing: "Leeren...",
    clear: "Leeren",
    clear_all: "Alle leeren",
    loading_more: "Mehr laden...",
    verify: "Überprüfen",
    add_domain: "Domain hinzufügen",
    removed_from_folder: "Aus {{folder}} entfernt",
    moved_to_folder: "Nach {{folder}} verschoben",
    removed_label: "Label {{label}} entfernt",
    added_label: "Label {{label}} hinzugefügt",
    spam_emails_permanently_deleted:
      "{{count}} Spam-E-Mail(s) endgültig gelöscht",
    trash_emptied: "Papierkorb geleert",
    spam_empty_failed:
      "Spam konnte nicht geleert werden. Versuchen Sie es in einem Moment erneut. Es wurde nichts entfernt.",
    conversations_marked_as_spam_bulk:
      "{{count}} Unterhaltung(en) als Spam markiert",
    conversations_restored_bulk: "{{count}} Unterhaltung(en) wiederhergestellt",
    failed_to_restore_conversations: "Versuchen Sie es erneut.",
    conversations_snoozed_bulk: "{{count}} Unterhaltung(en) zurückgestellt",
    conversations_marked_as_read_bulk:
      "{{count}} Unterhaltung(en) als gelesen markiert",
    conversations_marked_as_unread_bulk:
      "{{count}} Unterhaltung(en) als ungelesen markiert",
    conversations_removed_from_folder:
      "{{count}} Unterhaltung(en) aus {{folder}} entfernt",
    conversations_moved_to_folder:
      "{{count}} Unterhaltung(en) nach {{folder}} verschoben",
    conversations_removed_label:
      "{{count}} Unterhaltung(en): Label {{label}} entfernt",
    conversations_added_label:
      "{{count}} Unterhaltung(en): Label {{label}} hinzugefügt",
    already_in_folder: "Bereits in {{folder}}",
    cannot_move_from_view:
      "In dieser Ansicht lassen sich keine Nachrichten verschieben.",
    already_has_label: "Bereits mit {{label}} gekennzeichnet",
    contact_details: "Kontaktdetails",
    history: "Verlauf",
    all_mail: "Alle Nachrichten",
    import_contacts: "Kontakte importieren",
    import_contacts_short: "Importieren",
    import_choose_file_desc:
      "Wählen Sie eine Datei zum Importieren von Kontakten. Unterstützte Formate: vCard (.vcf) und CSV.",
    click_to_select_file: "Klicken Sie, um eine Datei auszuwählen",
    or_drag_and_drop: "oder per Drag & Drop",
    map_csv_columns: "CSV-Spalten den Kontaktfeldern zuordnen:",
    import_complete: "Import abgeschlossen",
    contacts_imported_desc: "Ihre Kontakte wurden importiert",
    importing: "Importieren...",
    imported: "Importiert",
    skipped: "Übersprungen",
    failed: "Fehlgeschlagen",
    disable: "Deaktivieren",
    sync: "Synchronisieren",
    unknown_time: "unbekannte Zeit",
    relationship: "Beziehung",
    no_contact_selected: "Kein Kontakt ausgewählt",
    export_all: "Alle exportieren",
    no_contacts: "Keine Kontakte",
    failed_to_load_contacts: "Die Kontakte wurden nicht geladen.",
    mass_email_limited: "Nur die ersten {{count}} Adressen wurden hinzugefügt.",
    add_contacts_hint: "Fügen Sie Kontakte hinzu, um loszulegen",
    add_contact: "Kontakt hinzufügen",
    file_too_large: "Datei muss kleiner als {{size}} sein",
    delete_failed: "Versuchen Sie es erneut.",
    download_failed: "Versuchen Sie es erneut.",
    download_complete: "Download abgeschlossen",
    downloaded_file: "{{file_name}} heruntergeladen",
    open_file: "Öffnen",
    show_in_folder: "Im Ordner anzeigen",
    show_in_finder: "Im Finder anzeigen",
    download_open_failed:
      "Diese Datei konnte nicht geöffnet werden. Sie wurde möglicherweise verschoben oder gelöscht.",
    download_reveal_failed:
      "Diese Datei konnte nicht angezeigt werden. Sie wurde möglicherweise verschoben oder gelöscht.",
    attachment_locked:
      "Dieser Anhang kann nicht geöffnet werden, weil sein Verschlüsselungsschlüssel auf diesem Gerät nicht verfügbar ist.",
    attachment_content_mismatch:
      "Dieser Anhang stimmt nicht mit der Nachricht überein, mit der er gesendet wurde, und wurde deshalb nicht geöffnet.",
    attach_public_key: "Öffentlichen Schlüssel anhängen",
    no_public_key_for_address: "Kein öffentlicher Schlüssel für diese Adresse",
    public_key_not_attached:
      "Dein öffentlicher Schlüssel ist für diese Adresse nicht verfügbar und wurde nicht angehängt",
    scheduled_no_public_key:
      "Geplante E-Mails enthalten deinen öffentlichen Schlüssel nicht",
    scheduled_no_priority: "Geplante E-Mails enthalten keine Priorität",
    scheduled_no_attachments:
      "Geplante E-Mails können noch keine Anhänge enthalten. Senden Sie jetzt oder entfernen Sie die Dateien, um zu planen.",
    scheduled_connected_account:
      "Geplanter Versand ist für verbundene Konten nicht verfügbar. Senden Sie diese Nachricht jetzt oder wählen Sie eine Aster-Adresse.",
    connected_account_no_protection:
      "Verbundene Konten können keine verschlüsselten, passwortgeschützten oder ablaufenden E-Mails senden. Um diese Nachricht zu senden, wählen Sie eine Aster-Adresse oder deaktivieren Sie diese Optionen.",
    message_expiry_passed:
      "Der Ablaufzeitpunkt dieser Nachricht ist überschritten. Wählen Sie einen neuen Zeitpunkt oder entfernen Sie ihn und senden Sie dann erneut.",
    draft_options_need_upgrade:
      "Ihr Tarif enthält das Ablaufdatum oder das Passwort dieses Entwurfs nicht. Führen Sie vor dem Senden ein Upgrade durch oder entfernen Sie diese Optionen.",
    reply_password_unsupported:
      "Schnellantworten unterstützen kein Nachrichtenpasswort. Um das Passwort beizubehalten, öffnen Sie diese Antwort über die Entwürfe. Um sie hier zu senden, entfernen Sie das Passwort.",
    message_changed_before_send:
      "Ihre Nachricht wurde vor dem Senden geändert und nicht gesendet. Prüfen Sie sie und versuchen Sie es dann noch einmal.",
    quick_reply_options_unsupported:
      "Schnellantworten unterstützen weder ein Nachrichtenpasswort noch ein Ablaufdatum. Um beides beizubehalten, öffnen Sie diese Antwort über die Entwürfe und senden Sie sie dort.",
    quick_reply_schedule_unsupported:
      "Schnellantworten können nicht geplant werden. Um die geplante Zeit beizubehalten, öffnen Sie diese Antwort über die Entwürfe und senden Sie sie dort.",
    draft_options_missing:
      "Das Passwort oder das Ablaufdatum dieses Entwurfs ist nicht mehr festgelegt. Der Entwurf wurde auf einem anderen Gerät oder in einer älteren Version der App geändert. Prüfen Sie diese Optionen vor dem Senden.",
    draft_options_send_title: "Ohne diese Optionen senden?",
    draft_options_send_both:
      "Dieser Entwurf wurde mit einem Passwort und einem Ablaufdatum gespeichert, aber beide fehlen in dieser Kopie. Um sie beizubehalten, brechen Sie ab und legen Sie sie erneut fest.",
    draft_options_send_password:
      "Dieser Entwurf wurde mit einem Passwort gespeichert, aber es fehlt in dieser Kopie. Um es beizubehalten, brechen Sie ab und legen Sie es erneut fest.",
    draft_options_send_expiry:
      "Dieser Entwurf wurde mit einem Ablaufdatum gespeichert, aber es fehlt in dieser Kopie. Um es beizubehalten, brechen Sie ab und legen Sie es erneut fest.",
    draft_options_send_confirm: "Ohne Optionen senden",
    draft_files_missing:
      "Einige Dateien aus diesem Entwurf konnten nicht geladen oder gespeichert werden. Prüfen Sie vor dem Senden, ob die benötigten Dateien angehängt sind.",
    draft_files_missing_named:
      "Diese Dateien konnten nicht geladen oder gespeichert werden: {{names}}. Prüfen Sie vor dem Senden, ob die benötigten Dateien angehängt sind.",
    draft_files_missing_count:
      "Anzahl der Dateien, die nicht geladen oder gespeichert werden konnten: {{count}}. Prüfen Sie vor dem Senden, ob die benötigten Dateien angehängt sind.",
    draft_files_send_title: "Ohne die fehlenden Dateien senden?",
    draft_files_options_send_title: "Ohne diese Optionen und Dateien senden?",
    draft_files_send_confirm: "Ohne sie senden",
    draft_origin_notice: "Aster Mail kann nicht bestätigen, dass Sie diesen Entwurf geschrieben haben. Prüfen Sie vor dem Senden die Empfänger, die Nachricht und alle Dateien.",
    draft_origin_send_title: "Diesen Entwurf senden?",
    draft_origin_send_message: "Aster Mail kann nicht bestätigen, dass Sie diesen Entwurf geschrieben haben. Senden Sie ihn nur, wenn Sie die Nachricht und jede hier aufgeführte Adresse kennen.",
    draft_origin_send_confirm: "Entwurf senden",
    draft_origin_label: "Nicht bestätigt",
    scheduled_no_expiry:
      "Geplante E-Mails können noch kein Ablaufdatum haben. Senden Sie jetzt oder entfernen Sie das Ablaufdatum, um sie zu planen.",
    scheduled_too_far_ahead:
      "Geplante E-Mails können höchstens 28 Tage im Voraus gesendet werden. Wählen Sie einen früheren Zeitpunkt.",
    scheduled_requires_encryption:
      "Sie haben die erforderliche Verschlüsselung aktiviert, und geplante E-Mails an externe Adressen sind nicht Ende-zu-Ende-verschlüsselt. Senden Sie diese Nachricht jetzt oder deaktivieren Sie die erforderliche Verschlüsselung in den Einstellungen.",
    scheduled_no_pgp:
      "Geplante E-Mails an externe Adressen können noch keine PGP-Verschlüsselung verwenden. Senden Sie diese Nachricht jetzt, um sie zu verschlüsseln.",
    expiry_no_pgp:
      "Ablaufende E-Mails an externe Adressen können keine PGP-Verschlüsselung verwenden. Um diese Nachricht mit PGP zu verschlüsseln, entfernen Sie das Ablaufdatum.",
    offline_password_protected_unavailable:
      "Sie können passwortgeschützte E-Mails nicht offline in die Warteschlange stellen. Senden Sie die Nachricht, sobald Sie wieder verbunden sind.",
    offline_settings_unavailable:
      "Ihre Einstellungen konnten nicht geladen werden, daher wurde die Nachricht nicht gesendet. Versuchen Sie es erneut, sobald Sie wieder verbunden sind.",
    cannot_send_key_changed_offline:
      "Der Verschlüsselungsschlüssel eines Empfängers hat sich geändert, während diese Nachricht auf den Versand wartete, daher wurde sie nicht gesendet.",
    failed_to_merge_contacts:
      "Das Zusammenführen wurde nicht abgeschlossen. Versuchen Sie es erneut. Ihre ursprünglichen Kontakte sind unverändert.",
    enter_valid_emails: "Geben Sie gültige E-Mail-Adressen ein",
    enter_contact_details: "Kontaktdetails eingeben",
    select_valid_image: "Wählen Sie ein JPEG-, PNG-, WebP- oder GIF-Bild",
    image_too_large:
      "Dieses Bild überschreitet die Grenze von 10 MB. Verwenden Sie ein kleineres oder komprimiertes Bild.",
    failed_to_upload_photo: "Versuchen Sie es erneut.",
    contact_photo: "Kontaktfoto",
    no_emails_older_than_30_days: "Keine E-Mails älter als 30 Tage",
    no_newsletters_found: "Keine Newsletter zum Archivieren gefunden",
    newsletters_archived: "{{count}} Newsletter archiviert",
    reported_as_phishing: "Als Phishing gemeldet",
    pinned_to_top: "Nach oben angeheftet",
    emails_snoozed_until: "{{count}} E-Mail(s) zurückgestellt bis {{time}}",
    emails_from_senders_archived:
      "{{count}} E-Mails von {{senders}} archiviert",
    emails_from_senders_deleted: "{{count}} E-Mails von {{senders}} gelöscht",
    emails_added_to_folder: "{{count}} E-Mail(s) zu {{folder}} hinzugefügt",
    failed_to_snooze_emails:
      "Diese E-Mails wurden nicht zurückgestellt. Versuchen Sie es erneut. Sie befinden sich weiterhin in Ihrem Posteingang.",
    failed_to_copy: "Versuchen Sie es erneut.",
    error_copied_to_clipboard: "Fehler in die Zwischenablage kopiert",
    failed_to_update_contact:
      "Ihre Kontaktänderungen wurden nicht gespeichert. Versuchen Sie es erneut. Die vorherige Version ist weiterhin vorhanden.",
    failed_to_block_sender:
      "Dieser Absender konnte nicht blockiert werden. Versuchen Sie es erneut.",
    failed_to_rename_folder:
      "Dieser Ordner wurde nicht umbenannt. Versuchen Sie es erneut. Der Ordner und seine E-Mails sind unverändert.",
    failed_to_change_folder_color: "Versuchen Sie es erneut.",
    failed_to_delete_folder:
      "Dieser Ordner wurde nicht entfernt. Versuchen Sie es erneut. Ihre E-Mails darin sind sicher.",
    failed_to_move_folder: "Versuchen Sie es erneut.",
    failed_to_rename_label: "Versuchen Sie es erneut.",
    failed_to_change_label_color: "Versuchen Sie es erneut.",
    failed_to_change_label_icon: "Versuchen Sie es erneut.",
    failed_to_delete_label:
      "Dieses Label wurde nicht entfernt. Versuchen Sie es erneut. Ihre E-Mails sind nicht betroffen.",
    authenticate_to_send: "Authentifizieren Sie sich, um E-Mails zu senden",
    send_authentication_failed:
      "Die Authentifizierung wurde nicht abgeschlossen, daher wurde diese E-Mail nicht gesendet.",
    failed_to_send_reply:
      "Diese Antwort wurde nicht gesendet. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_delete_draft: "Versuchen Sie es erneut.",
    failed_to_update_rule:
      "Diese Regel wurde nicht gespeichert. Versuchen Sie es erneut. Die vorherige Version ist weiterhin aktiv.",
    failed_to_load_email: "Diese E-Mail wurde nicht geladen.",
    failed_to_decrypt_email:
      "Diese E-Mail konnte auf diesem Gerät nicht geöffnet werden. Aktualisieren Sie die Seite. Wenn der Fehler weiterhin auftritt, melden Sie sich ab und erneut an.",
    failed_to_disable_2fa:
      "Die Zwei-Faktor-Authentifizierung konnte nicht deaktiviert werden. Versuchen Sie es erneut. Ihr Konto ist weiterhin geschützt.",
    removed_from_contacts: "Aus Kontakten entfernt",
    added_to_contacts: "Zu Kontakten hinzugefügt",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Keine gelesenen E-Mails zum Archivieren",
    no_unread_emails: "Keine ungelesenen E-Mails",
    email_copied: "E-Mail kopiert",
    message_id_copied: "Nachrichten-ID kopiert",
    draft_deleted: "Entwurf endgültig gelöscht",
    no_recipients: "Keine Empfänger",
    sync_complete: "Synchronisierung abgeschlossen",
    sync_timeout:
      "Die Synchronisierung dauert länger als erwartet und läuft möglicherweise noch.",
    no_vault_available:
      "Ihre privaten Schlüssel sind auf diesem Gerät nicht geladen. Um sie zu entsperren, melden Sie sich erneut an. Ihre Schlüssel auf dem Server sind unberührt.",
    offline_action_queued:
      "Sie sind offline. Diese Aktion befindet sich in der Warteschlange und wird ausgeführt, sobald Sie wieder verbunden sind.",
    failed_to_update: "Versuchen Sie es erneut.",
    failed_to_fetch_tags: "Versuchen Sie es erneut.",
    failed_to_fetch_folders: "Versuchen Sie es erneut.",
    failed_to_unlock_folder:
      "Der Ordner ließ sich nicht entsperren. Prüfen Sie Ihr Passwort und versuchen Sie es erneut. Der Inhalt des Ordners ist sicher.",
    incorrect_password:
      "Falsches Passwort. Versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    folder_no_password_protection:
      "Dieser Ordner hat aktuell kein Passwort, es gibt also nichts zu ändern.",
    password_already_set:
      "Dieser Ordner hat bereits ein Passwort. Um es zu aktualisieren, verwenden Sie Passwort ändern.",
    folder_must_be_unlocked:
      "Um diese Einstellung zu ändern, entsperren Sie zuerst den Ordner.",
    unexpected_error: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    failed_to_load_drafts:
      "Ihre Entwürfe wurden nicht geladen. Versuchen Sie es erneut. Ihre gespeicherten Entwürfe sind sicher.",
    value_too_long:
      "Dieser Wert überschreitet das Längenlimit. Verwenden Sie einen kürzeren Wert.",
    please_enter_valid_domain:
      "Dies ist keine gültige Domain. Geben Sie eine Domain wie example.com ein.",
    please_enter_valid_email:
      "Dies ist keine gültige E-Mail-Adresse. Geben Sie eine Adresse wie name@example.com ein.",
    email_local_part_too_long:
      "Der Teil vor dem @ ist zu lang. Verwenden Sie eine kürzere Adresse.",
    forwarding_rule_updated: "Weiterleitungsregel aktualisiert",
    forwarding_rule_created: "Weiterleitungsregel erstellt",
    email_sent_via_external: "E-Mail über externes Konto gesendet.",
    encryption_keys_rotated: "Verschlüsselungsschlüssel rotiert",
    sending: "Senden...",
    in_one_minute: "In 1 Min.",
    marketing: "Marketing",
    operation: "Betrieb",
    folder_label: "Ordner",
    please_enter_valid_url:
      "Dies ist keine gültige Webadresse. Geben Sie einen vollständigen Link wie https://example.com ein.",
    contact_import_hint:
      "Ein Firmenname oder eine Telefonnummer genügt. Du kannst jeden Kontakt vor dem Import prüfen.",
    contact_import_auto: "Automatisch",
    contact_import_skips:
      "Keine Kontaktdaten in folgenden Einträgen erkannt: {{records}}. Prüfe die Feldzuordnung oder ergänze einen Firmennamen oder eine Telefonnummer.",
    csv_file_empty:
      "Diese CSV-Datei enthält keine Zeilen. Versuchen Sie es mit einer anderen Datei.",
    label_name_cannot_be_empty: "Geben Sie einen Namen für dieses Label ein.",
    folder_name_cannot_be_empty: "Geben Sie einen Namen für diesen Ordner ein.",
    please_enter_password: "Geben Sie Ihr Passwort ein, um fortzufahren.",
    rotation_failed:
      "Die Schlüsselerneuerung wurde nicht abgeschlossen. Prüfen Sie Ihr Passwort und versuchen Sie es erneut. Ihre alten Schlüssel funktionieren weiterhin und Ihre Daten sind sicher.",
    encryption_vault_not_available:
      "Ihre privaten Schlüssel sind auf diesem Gerät gesperrt. Um sie zu entsperren, melden Sie sich erneut an. Ihre Schlüssel auf dem Server bleiben unverändert.",
    email_data_missing:
      "Der Inhalt dieser E-Mail konnte nicht geladen werden. Öffnen Sie sie erneut aus Ihrem Posteingang. Ihr Posteingang bleibt unverändert.",
    message_temporarily_unavailable:
      "Diese Nachricht ist vorübergehend nicht verfügbar. Versuchen Sie es gleich noch einmal.",
    show_older_messages: "Ältere Nachrichten anzeigen",
    attachment_temporarily_unavailable:
      "Dieser Anhang ist vorübergehend nicht verfügbar. Versuchen Sie es gleich noch einmal.",
    unavailable_try_again: "Erneut versuchen",
    later: "Später",
    welcome_to_aster: "Willkommen bei Aster Mail",
    purchase_thank_you:
      "Vielen Dank für Ihren Kauf. Ihr Abonnement ist jetzt aktiv.",
    view_billing_settings: "Abrechnungseinstellungen anzeigen",
    welcome_description:
      "Diese Tour dauert etwa eine Minute und stellt Ihnen vier Funktionen vor, die Ihnen den Einstieg erleichtern.",
    organize_with_folders: "Mit Ordnern organisieren",
    organize_folders_description:
      "Ziehen Sie eine Nachricht auf einen Ordner, oder wählen Sie mehrere aus und verschieben Sie sie gemeinsam. Zum Anlegen klicken Sie auf das + neben Ordner.",
    customize_settings_description:
      "In den Einstellungen fügen Sie einen Alias hinzu, verbinden eine eigene Domain und aktivieren die Zwei-Faktor-Authentifizierung.",
    youre_ready: "Sie sind startklar",
    youre_ready_description:
      "Ihre E-Mails werden verschlüsselt gespeichert, und nur Sie besitzen die Schlüssel. Drücken Sie jederzeit ?, um alle Tastenkürzel zu sehen.",
    skip_tour: "Tour überspringen",
    get_started: "Loslegen",
    step: "Schritt",
    protected_in_transit: "Geschützt bei der Übertragung",
    encryption_available: "Verschlüsselung verfügbar",
    encryption_available_desc:
      "Dieser Empfänger hat einen Schlüssel auf einem öffentlichen Keyserver, den Aster nicht verifizieren kann. Um diese Nachricht Ende-zu-Ende zu verschlüsseln, klicken Sie auf das Schloss.",
    click_to_encrypt:
      "Klicken Sie, um diese Nachricht Ende-zu-Ende zu verschlüsseln",
    click_to_disable_encryption:
      "Verschlüsselt - klicke, um es für diese Nachricht zu deaktivieren",
    encryption_on_click_to_turn_off:
      "Die Verschlüsselung ist für diese Nachricht aktiviert. Klicken Sie, um sie zu deaktivieren.",
    encryption_status_unknown: "Verschlüsselungsstatus nicht verfügbar",
    encryption_status_unknown_desc:
      "Die Schlüssel dieses Empfängers konnten nicht geprüft werden. Versuchen Sie es erneut, um zu sehen, ob diese Nachricht Ende-zu-Ende verschlüsselt werden kann.",
    end_to_end_encrypted_label: "Ende-zu-Ende-verschlüsselt",
    only_you_and_sender: "Nur Sie und der Absender können dies lesen.",
    only_you_and_sender_details_from_server:
      "Nur Sie und der Absender können dies lesen. Der Name des Absenders, die Empfänger und das Datum stammen vom Server und sind nicht durch die Ende-zu-Ende-Verschlüsselung geschützt.",
    encrypted_to_you_unconfirmed_sender:
      "Diese Nachricht wurde mit Ihrem öffentlichen Schlüssel verschlüsselt. Die Identität des Absenders ist nicht bestätigt.",
    only_you_can_read_contacts:
      "Nur Sie können Ihre Kontakte lesen. Aster kann diese Daten nicht sehen.",
    failed_to_send_email:
      "Diese E-Mail wurde nicht gesendet. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    external_account_token_missing:
      "Ihr verknüpftes externes Konto muss neu verbunden werden, bevor Sie darüber senden können. Um es neu zu verbinden, gehen Sie zu Einstellungen > Import und Export > Externe Konten.",
    failed_to_send_via_external:
      "Über Ihr verknüpftes externes Konto konnte nicht gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    offline_change_failed:
      "Eine Änderung, die Sie offline vorgenommen haben, konnte nicht gespeichert werden.",
    storage_key_saved_chats_pending:
      "Einige gespeicherte Chatdaten konnten nicht auf deinen neuen Schlüssel umgestellt werden, deshalb akzeptiert Aster Mail weiterhin deinen älteren Schlüssel. Aster Mail versucht es weiter.",
    storage_key_saved_items_pending:
      "Einige gespeicherte Elemente konnten noch nicht aktualisiert werden, daher bleibt ein älterer Schlüssel in Gebrauch. Es wird täglich erneut versucht.",
    storage_key_update_pending:
      "Aster Mail konnte den Schlüssel, der Ihre gespeicherten Daten schützt, nicht vollständig aktualisieren. Ihre Änderungen werden weiterhin gespeichert, und Aster Mail versucht es im Hintergrund weiter.",
    offline_send_failed:
      "Eine E-Mail, die Sie offline geschrieben haben, konnte nicht gesendet werden.",
    offline_send_in_drafts:
      "E-Mails an externe Adressen können nicht gleichzeitig ein Ablaufdatum haben und PGP-Verschlüsselung verwenden. Diese E-Mail liegt wieder in den Entwürfen. Prüfen Sie die Ablaufzeit und die gewählte Verschlüsselung, bevor Sie sie senden.",
    offline_send_expired_in_drafts:
      "Die Ablaufzeit dieser E-Mail ist verstrichen. Die E-Mail liegt wieder in den Entwürfen. Wählen Sie eine neue Ablaufzeit oder entfernen Sie sie, bevor Sie die E-Mail senden.",
    offline_email_queued:
      "Sie sind offline. Diese E-Mail wird gesendet, sobald Sie wieder verbunden sind.",
    failed_to_schedule_email:
      "Die Planung wurde nicht gespeichert. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_restore_draft:
      "Dieser Entwurf konnte nicht wiederhergestellt werden. Versuchen Sie, ihn erneut zu öffnen. Ihre anderen Entwürfe sind nicht betroffen.",
    failed_to_undo_spam:
      "Das konnte nicht rückgängig gemacht werden. Verschieben Sie es manuell zurück.",
    message_archived: "Nachricht archiviert",
    message_moved_to_trash: "Nachricht in den Papierkorb verschoben",
    message_marked_as_spam: "Nachricht als Spam markiert",
    expired: "Abgelaufen",
    expires_in: "Läuft ab in ",
    report_phishing: "Phishing melden",
    suspicious: "Verdächtig",
    dangerous: "Gefährlich",
    click_to_edit: "Zum Bearbeiten klicken",
    write_your_message: "Schreiben Sie Ihre Nachricht...",
    write_your_reply: "Schreiben Sie Ihre Antwort...",
    switch_to_rich_text: "Zu Rich-Text wechseln",
    switch_to_plain_text: "Zu Nur-Text wechseln",
    plain_text_label: "Nur-Text",
    font_size_label: "Schriftgröße",
    font_family_label: "Schriftart",
    font_family_default: "Standardschrift",
    font_family_monospace: "Monospace",
    table_insert: "Tabelle einfügen",
    table_options: "Tabellenoptionen",
    table_rows: "Zeilen",
    table_columns: "Spalten",
    table_show_borders: "Rahmen anzeigen",
    table_insert_row_above: "Zeile oberhalb einfügen",
    table_insert_row_below: "Zeile unterhalb einfügen",
    table_insert_column_before: "Spalte davor einfügen",
    table_insert_column_after: "Spalte danach einfügen",
    table_delete_row: "Zeile löschen",
    table_delete_column: "Spalte löschen",
    table_delete: "Tabelle löschen",
    table_add_row: "Zeile hinzufügen",
    table_remove_row: "Zeile entfernen",
    table_add_column: "Spalte hinzufügen",
    table_remove_column: "Spalte entfernen",
    table_insert_confirm: "Einfügen",
    enter_url_display_text: "Geben Sie eine URL und optionalen Anzeigetext ein",
    emoji: "Emoji",
    recipients: "Empfänger",
    encrypted_attachment: "Verschlüsselter Anhang",
    forward_attachments_changed:
      "Einige Anhänge stimmen nicht mit den Dateien überein, die mit der ursprünglichen Nachricht gesendet wurden, und sind daher nicht in dieser Nachricht enthalten.",
    forward_attachments_locked:
      "Bei einigen Anhängen fehlt der Verschlüsselungsschlüssel, deshalb sind sie nicht in dieser Nachricht enthalten.",
    forward_attachments_unavailable:
      "Einige Anhänge konnten dieser Nachricht nicht hinzugefügt werden.",
    image: "Bild",
    system_email_tip: "Dies ist eine Systemnachricht von Aster",
    chip_folder_tip: "Ordner: {{folder}}",
    chip_label_tip: "Label: {{label}}",
    chip_domain_tip: "An eine Adresse bei {{domain}} gesendet",
    system: "System",
    failed_to_permanently_delete: "Versuchen Sie es erneut.",
    failed_to_delete_emails: "Versuchen Sie es erneut.",
    failed_to_mark_as_read: "Versuchen Sie es erneut.",
    n_conversations_archived: "{{ count }} Unterhaltungen archiviert",
    n_conversations_archived_one: "{{count}} Unterhaltung archiviert",
    n_conversations_archived_other: "{{count}} Unterhaltungen archiviert",
    external_only: "Nur extern",
    all_accounts: "Alle Konten",
    failed_to_rotate_keys:
      "Die Schlüsselerneuerung wurde nicht abgeschlossen. Versuchen Sie es erneut. Ihre alten Schlüssel funktionieren weiterhin, und Ihre Daten sind sicher.",
    rotation_plan_required:
      "Dein Tarif enthält keine benutzerdefinierte Schlüsselrotation. Wechsle den Tarif, um deine Schlüssel zu rotieren.",
    rotation_keys_rejected:
      "Aster konnte die neuen Schlüssel nicht akzeptieren. Lade die App neu und versuche es erneut.",
    rotation_server_unavailable:
      "Aster ist nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",
    rotation_key_generation_failed:
      "Dein Gerät konnte die neuen Schlüssel nicht erstellen. Schließe andere Tabs und versuche es erneut.",
    rotation_identity_out_of_date:
      "Der Identitätsschlüssel deines Kontos ist veraltet, daher wurde die Schlüsselaktualisierung nicht abgeschlossen. Aktualisiere die Aster-App auf deinen Geräten und versuche es erneut. Wenn es weiterhin nicht funktioniert, wende dich an den Support.",
    read: "Gelesen",
    or_conjunction: "oder",
    press_label: "Drücken Sie",
    anywhere_to_open_shortcuts: "um dieses Fenster zu öffnen",
    showing_shortcuts_for: "Tastenkürzel anzeigen für",
    emoji_smileys: "Smileys",
    emoji_gestures: "Gesten",
    emoji_symbols: "Symbole",
    emoji_animals: "Tiere",
    emoji_food: "Essen",
    emoji_travel: "Reisen",
    emoji_objects: "Objekte",
    emoji_activities: "Aktivitäten",
    emoji_flags: "Flaggen",
    no_emojis_found: "Keine Emojis gefunden",
    emoji_recent: "Zuletzt verwendet",
    item_copied: "{{ label }} kopiert",
    copied_item: "{{ label }} kopiert",
    blocked_email: "{{ email }} blockiert",
    unblocked_email: "{{ email }} entsperrt",
    removed_from_allowlist: "{{ email }} von der Erlaubtliste entfernt",
    added_to_allowlist: "{{ email }} zur Erlaubtliste hinzugefügt",
    no_content: "Kein Inhalt",
    unblocked_count_senders: "{{ count }} Absender entsperrt",
    unblocked_count_senders_one: "{{ count }} Absender entsperrt",
    removed_count_from_allowlist: "{{ count }} von der Erlaubtliste entfernt",
    failed_to_add_label: "Versuchen Sie es erneut.",
    failed_to_remove_label: "Versuchen Sie es erneut.",
    failed_to_move_email:
      "Diese E-Mail wurde nicht verschoben. Versuchen Sie es erneut. Die E-Mail ist an ihrem bisherigen Ort sicher.",
    failed_to_add_labels: "Versuchen Sie es erneut.",
    failed_to_remove_labels: "Versuchen Sie es erneut.",
    add_note_placeholder: "Notiz hinzufügen...",
    add_private_note_placeholder: "Private Notiz hinzufügen...",
    search_anything: "Alles durchsuchen...",
    add_recipient: "Empfänger hinzufügen",
    enter_folder_name: "Ordnernamen eingeben",
    search_labels: "Labels suchen",
    enter_label_name: "Label-Namen eingeben",
    leaving_aster_mail: "Aster Mail verlassen",
    link_dialog_title: "Diesen Link öffnen?",
    unsubscribe_dialog_title: "Abmeldeseite öffnen?",
    unsubscribe_dialog_body:
      "Diese Seite wird vom Absender betrieben. Wenn Sie sie öffnen, erfährt der Absender, dass Ihre Adresse aktiv ist, und die Seite fragt eventuell nach einer Bestätigung, bevor Sie abgemeldet werden.",
    unsubscribe_dialog_open: "Seite öffnen",
    link_dialog_body:
      "Dieser Link öffnet eine Webseite außerhalb von Aster Mail.",
    link_dialog_lockdown_title: "Links öffnen sich im Blockierungsmodus nicht",
    link_dialog_lockdown_body:
      "Der Blockierungsmodus hält Links geschlossen, damit die Website Ihre IP-Adresse nicht sieht. Sie können die Adresse stattdessen kopieren.",
    link_dialog_mail_title: "E-Mail-App öffnen?",
    link_dialog_mail_body:
      "Dieser Link erstellt in der E-Mail-App Ihres Geräts eine neue Nachricht an diese Adresse.",
    link_dialog_blocked_title: "Dieser Link kann nicht geöffnet werden",
    link_dialog_blocked_body:
      "Aster Mail öffnet diese Art von Link nicht, da sie Code ausführen oder ihr Ziel verbergen kann.",
    link_dialog_show_full: "Vollständige Adresse anzeigen",
    link_dialog_copy: "Link kopieren",
    link_dialog_warnings_label: "Vor dem Öffnen prüfen",
    link_dialog_warning_http:
      "Diese Webseite nutzt keine sichere Verbindung. Andere im Netzwerk können sehen oder ändern, was Sie senden.",
    link_dialog_warning_lookalike:
      "Diese Adresse kann auch als {{host}} erscheinen. Sie mischt Buchstaben aus verschiedenen Alphabeten und kann so wie eine andere Website aussehen.",
    link_dialog_warning_mismatch:
      "Der Linktext zeigt {{shown}}, aber der Link öffnet {{site}}.",
    link_dialog_warning_ip:
      "Dieser Link verwendet eine numerische Adresse statt eines Website-Namens. Dadurch ist schwerer zu erkennen, wer die Seite betreibt.",
    link_dialog_full_address: "Vollständige Adresse",
    unlock_aster_mail: "Aster Mail entsperren",
    aster_mail_locked: "Aster Mail ist gesperrt",
    merge_contacts: "Kontakte zusammenführen",
    contact_sync: "Kontakt-Synchronisierung",
    sync_confirm_title: "Kontakte synchronisieren",
    sync_confirm_message:
      "Ihre mobilen Kontakte mit Aster synchronisieren? Neue Kontakte von Ihrem Gerät werden importiert.",
    sync_button: "Synchronisieren",
    server_url: "Server-URL",
    from_label: "Von:",
    to_label: "An:",
    cc_label: "Cc:",
    bcc_label: "Bcc:",
    received_on_label: "Empfangen an:",
    date_label: "Datum:",
    subject_label: "Betreff:",
    send_at_label: "Senden um:",
    received: "Empfangen",
    remove_from_contacts: "Aus Kontakten entfernen",
    messages_from_sender: "Nachrichten von diesem Absender",
    app_lock: "App-Sperre",
    app_locked: "Aster Mail ist gesperrt",
    wrong_pin: "Falsche PIN",
    app_lock_locked_out: "Zu viele falsche Versuche",
    app_lock_server_unreachable:
      "Aster Mail kann deine PIN gerade nicht prüfen. Prüfe deine Verbindung oder entsperre mit deinem Passwort.",
    app_lock_unlock_with_password: "Mit Passwort entsperren",
    app_lock_use_pin: "Stattdessen PIN verwenden",
    app_lock_enter_password: "Passwort eingeben",
    app_lock_wrong_password: "Falsches Passwort. Versuche es erneut.",
    app_lock_try_again_later:
      "Zu viele Versuche. Warte einen Moment und versuche es dann erneut.",
    app_lock_pin_reset:
      "Die App-Sperre wurde auf diesem Gerät deaktiviert. Wenn du dich anmelden musst, verwende dein Passwort und lege dann in den Einstellungen eine neue PIN fest.",
    app_lock_attempts_remaining: "Noch {{count}} Versuche",
    app_lock_try_again_in: "Erneut versuchen in {{s}}s",
    duress_confirm_title: "Sind Sie sicher?",
    duress_confirm_subtitle: "Lokale Daten löschen",
    duress_confirm_desc:
      "Dadurch werden alle auf diesem Gerät gespeicherten E-Mails, Schlüssel und Sitzungsdaten gelöscht und Sie werden abgemeldet.",
    duress_confirm_detail:
      "Ihr Konto und Ihre verschlüsselten Daten bleiben sicher auf den Servern von Aster. Sie können sich jederzeit wieder anmelden.",
    duress_confirm_proceed: "Lokale Daten löschen",
    push_notifications: "Push-Benachrichtigungen",
    enabled: "Aktiviert",
    haptic_feedback: "Haptisches Feedback",
    offline_queue: "Offline-Warteschlange",
    pending_actions: "Ausstehende Aktionen",
    create_new_label: "Neues Label erstellen",
    subtotal: "Zwischensumme",
    shipping: "Versand",
    tax: "Steuer",
    discount: "Rabatt",
    copy_source: "Quelltext kopieren",
    forwarded_message: "Weitergeleitete Nachricht",
    forwarded_message_header: "---------- Weitergeleitete Nachricht ---------",
    display_name_example: "Max Mustermann",
    blocked_content_count: "Blockierte Inhalte ({{count}})",
    pick_snooze_time: "Zurückstellzeit wählen",
    time_label: "Zeit:",
    select_date: "Datum auswählen",
    choose_specific_expiration: "Einen bestimmten Ablaufzeitpunkt wählen",
    choose_specific_time: "Eine bestimmte Zeit wählen",
    to_me: "an mich",
    decrypting: "Entschlüsseln...",
    tracking_pixels: "Tracking-Pixel",
    fonts: "Schriftarten",
    stylesheets: "Stylesheets",
    font: "Schriftart",
    stylesheet: "Stylesheet",
    tracking_pixel: "Tracking-Pixel",
    image_blocked: "Bild blockiert",
    tracking_pixel_blocked: "Tracking-Pixel blockiert",
    tracking_pixels_count: "{{count}} Tracking-Pixel",
    tracking_pixels_count_one: "{{count}} Tracking-Pixel",
    me: "ich",
    notification_banner_message:
      "Aktivieren Sie Desktop-Benachrichtigungen, um bei neuen E-Mails benachrichtigt zu werden",
    notification_banner_allow: "Erlauben",
    subscriptions: "Abonnements",
    unsubscribed_count: "Abbestellt ({{count}})",
    one_click_unsubscribe: "Ein-Klick-Abbestellung unterstützt",
    no_unsubscribed_senders: "Keine abgemeldeten Absender",
    total: "Gesamt",
    learn_more: "Mehr erfahren",
    buy_more_storage: "Mehr Speicher kaufen",
    save_failed:
      "Ihre Änderungen wurden nicht gespeichert. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut. Die frühere Version ist weiterhin vorhanden.",
    block: "Blockieren",
    valid_image_error:
      "Diese Datei ist kein unterstütztes Bildformat. Verwenden Sie eine JPEG-, PNG- oder WebP-Datei.",
    offline_features_limited:
      "Sie sind gerade offline. Einige Funktionen sind erst wieder verfügbar, wenn Sie verbunden sind.",
    action_cannot_be_undone: "Dies lässt sich nicht rückgängig machen.",
    discard_changes_title: "Änderungen verwerfen?",
    discard_changes_message:
      "Ihre Änderungen wurden nicht gespeichert. Wenn Sie jetzt schließen, gehen sie verloren.",
    state_province: "Bundesland / Kanton",
    keyboard_shortcut_label: "Tastenkürzel: {shortcut}",
    something_went_wrong_try_again:
      "Etwas ist schiefgelaufen. Versuchen Sie es in einem Moment erneut.",
    spam_emails_moved_to_trash:
      "{{count}} Spam-E-Mail(s) in den Papierkorb verschoben",
    dns_propagation_note: "DNS-Änderungen können bis zu 48 Stunden dauern",
    failed_to_snooze_conversations: "Versuchen Sie es erneut.",
    failed_to_load_custom_fields: "Versuchen Sie es erneut.",
    select_contact_hint:
      "Wählen Sie einen Kontakt aus der Liste, um Details anzuzeigen",
    failed_to_delete_account:
      "Ihr Konto konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    failed_to_update_folder_encryption:
      "Die Einstellung für die Ordnersperre wurde nicht geändert. Versuchen Sie es erneut. Der Ordner bleibt unverändert.",
    failed_to_create_label: "Versuchen Sie es erneut.",
    failed_to_create_folder_error: "Versuchen Sie es erneut.",
    folder_plan_limit_reached:
      "Sie haben das Ordnerlimit Ihres aktuellen Tarifs erreicht. Aktualisieren Sie ihn, um mehr zu erstellen.",
    failed_to_send_verification:
      "Die Bestätigungs-E-Mail konnte nicht gesendet werden. Versuchen Sie es in einem Moment erneut.",
    session_expired_login: "Diese Sitzung ist beendet. Bitte melden Sie sich zu Ihrer Sicherheit erneut an.",
    session_expired_refresh:
      "Ihre Sitzung ist beendet. Aktualisieren Sie die Seite, um sich erneut anzumelden. Ihre Daten sind sicher.",
    email_in_locked_folder:
      "Diese E-Mail befindet sich in einem von Ihnen gesperrten Ordner. Um sie zu öffnen, entsperren Sie den Ordner.",
    cannot_remove_vault_password:
      "Ihr Tresor-Ordner braucht stets sein eigenes Passwort, dieser Schutz lässt sich nicht entfernen.",
    failed_to_load_snoozed_emails:
      "Ihre zurückgestellten E-Mails wurden nicht geladen. Versuchen Sie es erneut. Sie sind auf dem Server sicher.",
    failed_to_load_scheduled_emails:
      "Ihre geplanten E-Mails wurden nicht geladen. Versuchen Sie es erneut. Sie werden weiterhin wie geplant gesendet.",
    failed_to_retrieve_key:
      "Ihr aktueller Schlüssel konnte nicht vom Server abgerufen werden. Versuchen Sie es erneut.",
    delete_account_error:
      "Ihr Konto konnte nicht gelöscht werden. Versuchen Sie es in einem Moment erneut. Wenn das Problem weiterhin besteht, wenden Sie sich an hello@aster.me.",
    encrypted_in_transit_stored:
      "Während der Übertragung verschlüsselt und verschlüsselt gespeichert.",
    encrypted_in_transit_from_aster:
      "Diese Nachricht stammt von Aster, daher kannte Aster beim Senden ihren Inhalt. Sie ist bei der Übertragung geschützt, aber nicht Ende-zu-Ende-verschlüsselt.",
    message_end_to_end_encrypted:
      "Diese Nachricht ist Ende-zu-Ende-verschlüsselt.",
    files_end_to_end_encrypted:
      "Diese Dateien sind Ende-zu-Ende-verschlüsselt.",
    files_protected_in_transit:
      "Diese Dateien wurden beim Transport geschützt und verschlüsselt.",
    file_unverified_desc:
      "Aster kann nicht bestätigen, dass diese Datei seit dem Import unverändert ist.",
    files_outside_encrypted_label: "Nicht Teil der verschlüsselten Nachricht",
    files_outside_encrypted:
      "Diese Dateien sind nicht Teil der verschlüsselten Nachricht. Öffnen Sie sie nur, wenn Sie dem Absender vertrauen.",
    failed_to_send_external_email:
      "Diese E-Mail wurde nicht über Ihr verknüpftes externes Konto gesendet. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_queue_offline:
      "Diese E-Mail konnte nicht für den späteren Versand eingereiht werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    password_needs_outside_recipients_only:
      "Der Passwortschutz funktioniert nur, wenn alle Empfänger einen anderen E-Mail-Anbieter nutzen. Um Aster-Nutzer einzubeziehen, deaktivieren Sie den Passwortschutz oder senden Sie ihnen eine separate Nachricht.",
    duplicate_send_blocked:
      "Diese Nachricht wurde gerade gesendet. Prüfen Sie Ihren Ordner „Gesendet“, bevor Sie sie erneut senden.",
    empty_body_error:
      "Fügen Sie vor dem Senden einen Betreff oder Nachrichtentext hinzu.",
    subject_too_long:
      "Ihr Betreff überschreitet die Grenze von 998 Zeichen. Verwenden Sie einen kürzeren Betreff.",
    conversation_moved_to_trash_toast:
      "Konversation in den Papierkorb verschoben",
    failed_to_undo_trash:
      "Das konnte nicht rückgängig gemacht werden. Verschieben Sie es manuell zurück.",
    undo_failed: "Versuchen Sie es erneut.",
    failed_to_mark_as_unread: "Versuchen Sie es erneut.",
    n_conversations_moved_to_trash:
      "{{ count }} Konversationen in den Papierkorb verschoben",
    n_conversations_moved_to_trash_one:
      "{{count}} Unterhaltung in den Papierkorb verschoben",
    n_conversations_moved_to_trash_other:
      "{{count}} Unterhaltungen in den Papierkorb verschoben",
    n_conversations_marked_as_spam:
      "{{ count }} Konversationen als Spam markiert",
    n_conversations_marked_as_spam_one:
      "{{ count }} Konversation als Spam markiert",
    failed_to_copy_to_clipboard: "Versuchen Sie es erneut.",
    notification_banner_no_thanks: "Nein danke",
    locked_data_banner_message:
      "Einige Ihrer älteren verschlüsselten Daten sind gesperrt.",
    locked_data_banner_action: "Daten wiederherstellen",
    locked_data_banner_dismiss: "Schließen",
    saved_contact_keys_title:
      "Aster Mail kann Ihre gespeicherten Kontaktschlüssel nicht öffnen",
    saved_contact_keys_body:
      "Die für Ihre Kontakte gespeicherten Schlüssel befinden sich noch auf diesem Gerät, lassen sich mit dieser Anmeldung aber nicht öffnen. Bis dahin wird kein Kontakt als verifiziert angezeigt, und Sie können keine Nachrichten an Aster-Kontakte senden.",
    saved_contact_keys_start_over_note:
      "Wenn Sie neu beginnen, werden die gespeicherten Schlüssel von diesem Gerät gelöscht, und Sie müssen Ihre Kontakte erneut verifizieren.",
    saved_contact_keys_keep: "Schlüssel behalten",
    saved_contact_keys_start_over: "Neu beginnen",
    saved_contact_keys_account:
      "Diese gespeicherten Schlüssel gehören zu {{email}}.",
    saved_contact_keys_retry_note:
      "Wenn Sie die Schlüssel behalten, versucht Aster Mail es beim nächsten Öffnen erneut.",
    saved_contact_keys_not_you_note:
      "Wenn Sie Ihr Passwort nicht zurückgesetzt haben, behalten Sie die gespeicherten Schlüssel. Wenn Sie sich von diesem Konto abmelden, werden sie von diesem Gerät gelöscht.",
    saved_contact_keys_remove_note:
      "Um diese Schlüssel nicht mehr zu verwenden, entfernen Sie dieses Konto von diesem Gerät. Dabei werden die gespeicherten Schlüssel gelöscht.",
    external_account_health_banner_reauth:
      "{{email}} wird nicht mehr synchronisiert. Melden Sie sich erneut an, um fortzufahren.",
    external_account_health_banner_failing:
      "{{email}} wurde seit über einem Tag nicht synchronisiert.",
    external_account_health_banner_multiple:
      "Einige externe Konten werden nicht mehr synchronisiert.",
    external_account_health_banner_action: "Prüfen",
    external_account_health_banner_dismiss: "Schließen",
    locked_mail_after_reset:
      "Diese E-Mail wurde mit den Schlüsseln verschlüsselt, die Sie vor dem Zurücksetzen Ihres Passworts hatten. Um sie zu lesen, stellen Sie Ihre älteren Daten mit Ihrem alten Passwort oder einem alten Wiederherstellungscode wieder her.",
    recover_data_title: "Daten wiederherstellen",
    recover_data_description:
      "Um Daten von vor einer Passwortänderung oder -zurücksetzung zu entsperren, geben Sie das Passwort ein, das Sie damals verwendet haben.",
    recover_data_button: "Wiederherstellen",
    recover_data_success: "Ihre älteren Daten sind entsperrt.",
    recover_data_no_match:
      "Mit diesem Passwort wurden keine Daten entsperrt. Versuchen Sie ein anderes früheres Passwort.",
    recover_data_current_password:
      "Das ist dein aktuelles Passwort. Gib ein Passwort ein, das du vor deiner letzten Passwortänderung verwendet hast.",
    recover_data_unrecoverable_note:
      "Die Wiederherstellung funktioniert nur für Daten, die durch eine Passwortänderung oder ein Zurücksetzen gesperrt wurden. Wenn du dein Passwort nie geändert oder zurückgesetzt hast, lassen sich gesperrte Elemente nicht wiederherstellen. Du kannst den Absender bitten, sie erneut zu senden.",
    recover_data_code_description:
      "Um E-Mails aus der Zeit vor einer Passwortzurücksetzung zu entsperren, geben Sie einen der Wiederherstellungscodes ein, die Sie vor der Zurücksetzung gespeichert haben.",
    recover_data_code_no_match:
      "Dieser Code hat keine Daten entsperrt. Geben Sie einen Code ein, den Sie vor der Zurücksetzung gespeichert haben.",
    recover_data_partial:
      "Ein Teil Ihrer früheren E-Mails ist entsperrt. Um den Rest zu entsperren, geben Sie Ihr vorheriges Passwort ein.",
    recover_data_password_partial:
      "Ein Teil Ihrer älteren Daten ist entsperrt. Um den Rest zu entsperren, versuchen Sie ein anderes früheres Passwort, einen Wiederherstellungscode oder eine Schlüsseldatei.",
    recover_data_rate_limited:
      "Zu viele Versuche. Warten Sie 30 Minuten und versuchen Sie es dann erneut.",
    recover_data_failed:
      "Einige Daten konnten nicht entsperrt werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    recover_data_key_file_label: "Schlüsseldatei",
    recover_data_key_file_description:
      "Um ältere E-Mails mit einem aus Aster exportierten privaten Schlüssel zu entsperren, wählen Sie die .asc-Datei aus. Um auch PGP-verschlüsselte E-Mails zu entsperren, geben Sie das Passwort ein, das Ihr Konto beim Export des Schlüssels hatte.",
    recover_data_choose_file: "Datei auswählen",
    recover_data_key_file_password: "Passwort beim Export (optional)",
    recover_data_key_file_invalid:
      "Diese Datei ist kein exportierter privater Schlüssel. Wählen Sie die .asc-Datei aus, die Sie aus Aster heruntergeladen haben.",
    recover_data_key_file_wrong_password:
      "Dieses Passwort entsperrt die Schlüsseldatei nicht. Geben Sie das Passwort ein, das Ihr Konto beim Export des Schlüssels hatte.",
    recover_data_key_file_already:
      "Dieser Schlüssel ist bereits in Ihrem Konto.",
    recover_data_key_file_success: "Ihre Schlüsseldatei wurde importiert.",
    recover_data_key_file_success_locked:
      "Ihre Schlüsseldatei wurde importiert. Um auch PGP-verschlüsselte E-Mails zu entsperren, importieren Sie sie erneut mit dem Passwort, das Ihr Konto beim Export des Schlüssels hatte.",
    payment_past_due_message:
      "Ihre letzte Zahlung war nicht erfolgreich. Aktualisieren Sie Ihre Zahlungsmethode, um Ihren Tarif zu behalten.",
    payment_past_due_message_days:
      "Ihre letzte Zahlung war nicht erfolgreich. Aktualisieren Sie Ihre Zahlungsmethode innerhalb von {{days}} Tagen, um Ihren Tarif zu behalten.",
    payment_past_due_action: "Zahlung aktualisieren",
    pay_now: "Jetzt bezahlen",
    payment_past_due_pay_message:
      "Deine letzte Zahlung ist fehlgeschlagen. Bezahle jetzt, um {{plan}} zu behalten.",
    payment_past_due_pay_message_days:
      "Deine letzte Zahlung ist fehlgeschlagen. Bezahle innerhalb von {{days}} Tagen, um {{plan}} zu behalten.",
    ghost_label: "Ghost",
    ghost_mode_tooltip:
      "Über Ghost-Modus gesendet. Ihre echte Adresse wurde verborgen.",
    bounced_label: "Zurückgewiesen",
    failed_label: "Fehlgeschlagen",
    scheduled_label: "Geplant",
    error_label: "Fehler",
    message_source: "Nachrichtenquelle",
    message_not_found: "Nachricht nicht gefunden",
    reply_label: "Antworten",
    forward_label: "Weiterleiten",
    carbon_copy: "Kopie (CC)",
    blind_carbon_copy: "Blindkopie (BCC)",
    terms_of_service: "Nutzungsbedingungen",
    privacy_policy: "Datenschutzrichtlinie",
    invite_encrypted_email:
      "Laden Sie Freunde ein, verschlüsselte E-Mail auszuprobieren",
    password_set: "Passwort gesetzt",
    sending_as: "Senden als",
    auto_expire_after: "Automatisch ablaufen nach",
    n_days: "{{count}} Tage",
    change_password_label: "Passwort ändern",
    set_password_label: "Passwort festlegen",
    require_password_expiry:
      "Ein Passwort zum Anzeigen dieser E-Mail nach Ablauf verlangen.",
    enter_password_optional: "Passwort eingeben (optional)",
    developer_label: "Entwickler",
    developer_mode_enabled: "Entwicklermodus aktiviert",
    developer_mode_disabled: "Entwicklermodus deaktiviert",
    taps_to_developer_mode: "{{count}} Tippen bis zum Entwicklermodus",
    service_workers_unregistered: "Service Worker abgemeldet",
    disable_developer_mode: "Entwicklermodus deaktivieren",
    storage_keys: "Speicherschlüssel",
    no_contacts_found_device: "Keine Kontakte auf dem Gerät gefunden",
    no_new_contacts_imported: "Keine neuen Kontakte importiert",
    sender_blocked: "Absender blockiert",
    snooze_label: "Zurückstellen",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Soziale Links",
    attachments_label: "Anhänge",
    custom_fields_label: "Benutzerdefinierte Felder",
    contact_1: "Kontakt 1",
    contact_2: "Kontakt 2",
    phone_colon: "Telefon:",
    address_colon: "Adresse:",
    icon_label: "Symbol",
    color_label: "Farbe",
    icon_optional: "Symbol (optional)",
    label_preview: "Labelvorschau",
    verify_setup: "Einrichtung überprüfen",
    share_aster_mail_label: "Aster Mail teilen",
    more_actions: "Weitere Aktionen",
    compose_email_label: "E-Mail verfassen",
    open_menu_label: "Menü öffnen",
    edit_contact: "Kontakt bearbeiten",
    new_contact: "Neuer Kontakt",
    contact_needs_identity:
      "Füge einen Namen, eine E-Mail-Adresse oder eine Telefonnummer hinzu",
    empty: "Leer",
    send_email: "E-Mail senden",
    folder_preview: "Ordnervorschau",
    rename_label: "Label umbenennen",
    rename_label_description:
      "Geben Sie einen neuen Namen für dieses Label ein",
    change_label_color: "Labelfarbe ändern",
    change_label_icon: "Label-Symbol ändern",
    select_an_icon: "Symbol auswählen",
    delete_label: "Label löschen",
    label_permanently_deleted_warning:
      "Dadurch wird das Label von jeder E-Mail entfernt, die es trägt. Dies lässt sich nicht rückgängig machen. Die E-Mails selbst bleiben in Ihrem Konto.",
    confirm_delete_label: "Möchten Sie das Label wirklich löschen",
    add_another_email_count: "Weitere E-Mail hinzufügen ({{current}}/{{max}})",
    n_messages_count: "{{count}} Nachrichten",
    n_messages_count_one: "{{count}} Nachricht",
    n_messages_count_other: "{{count}} Nachrichten",
    unable_to_decrypt: "Diese Nachricht konnte nicht geöffnet werden",
    decrypt_session_expired_message:
      "Diese Nachricht konnte auf diesem Gerät nicht geöffnet werden. Das passiert oft, wenn Ihre Sitzung beendet ist. Ihre Nachricht und Ihre Schlüssel auf dem Server bleiben unverändert.",
    decrypt_try_sign_out:
      "Um Ihre Schlüssel neu zu laden, melden Sie sich ab und erneut an. Wenn sich die Nachricht weiterhin nicht öffnen lässt, wenden Sie sich an hello@aster.me.",
    n_of_n_contacts: "{{ filtered }} von {{ total }}",
    contact_groups: "Gruppen",
    new_group: "Neue Gruppe",
    create_contact_group: "Gruppe erstellen",
    rename_contact_group: "Gruppe umbenennen",
    delete_contact_group: "Gruppe löschen",
    contact_group_name: "Gruppenname",
    enter_contact_group_name: "Geben Sie einen Gruppennamen ein",
    manage_contact_groups: "Gruppen verwalten",
    no_contact_groups_yet: "Noch keine Gruppen",
    contact_group_name_too_long:
      "Gruppennamen dürfen bis zu {{ max }} Zeichen lang sein.",
    contact_group_already_exists:
      "Eine Gruppe mit diesem Namen gibt es bereits.",
    contact_group_limit_reached:
      "Sie können bis zu {{ max }} Gruppen erstellen.",
    failed_to_fetch_contact_groups:
      "Die Gruppen wurden nicht geladen. Versuchen Sie es erneut.",
    failed_to_save_contact_group:
      "Die Gruppe wurde nicht gespeichert. Versuchen Sie es erneut.",
    failed_to_create_contact_group:
      "Die Gruppe wurde nicht erstellt. Versuchen Sie es erneut.",
    failed_to_update_contact_groups:
      "Die Gruppenzugehörigkeit wurde nicht aktualisiert.",
    contacts_added_to_group: "{{count}} Kontakte zur Gruppe hinzugefügt",
    contacts_added_to_group_one: "{{count}} Kontakt zur Gruppe hinzugefügt",
    contacts_added_to_group_other: "{{count}} Kontakte zur Gruppe hinzugefügt",
    contacts_removed_from_group: "{{count}} Kontakte aus der Gruppe entfernt",
    contacts_removed_from_group_one:
      "{{count}} Kontakt aus der Gruppe entfernt",
    contacts_removed_from_group_other:
      "{{count}} Kontakte aus der Gruppe entfernt",
    contact_count_other: "{{count}} Kontakte",
    contact_count_one: "{{count}} Kontakt",
    no_contacts_match: 'Keine Kontakte stimmen mit "{{ query }}" überein',
    add_contacts_quick_email_hint:
      "Fügen Sie Kontakte hinzu, um Personen, mit denen Sie häufig schreiben, eine E-Mail zu senden",
    no_contacts_yet: "Noch keine Kontakte",
    export_filtered_count: "Gefilterte exportieren ({{ count }})",
    export_all_contacts: "Alle Kontakte exportieren",
    job_title_at_company: "{{ job_title }} bei {{ company }}",
    check_spam_folder_note:
      "E-Mail nicht erhalten? Überprüfen Sie Ihren Spam-Ordner. Der Link läuft in 24 Stunden ab.",
    recovery_email_label: "Wiederherstellungs-E-Mail",
    sender_type_ghost: "Ghost",
    sender_type_external: "Extern",
    sender_type_domain: "Domain",
    sender_type_alias: "Alias",
    sender_group_ghost: "Ghost",
    sender_search_or_type: "Suchen oder neue Adresse eingeben",
    sender_group_new_address: "Neue Adresse",
    sender_invalid_typed_address:
      "Geben Sie eine gültige Adresse auf {{domain}} ein",
    sender_group_external: "Externe Konten",
    sender_group_custom_domains: "Eigene Domains",
    sender_group_aliases: "Aliase",
    sender_group_primary: "Primär",
    hide_real_address_expiry:
      "Echte Adresse ausblenden (läuft in {{days}}T ab)",
    create_ghost_alias: "Ghost-Alias erstellen",
    new_email_body: "Sie haben eine neue E-Mail",
    new_emails_body_one: "Sie haben {{count}} neue E-Mail",
    new_emails_body: "Sie haben {{count}} neue E-Mails",
    new_emails_body_other: "Sie haben {{count}} neue E-Mails",
    settings_disabled_suspended:
      "Einstellungen sind deaktiviert, solange Ihr Konto gesperrt ist. Um Einspruch einzulegen oder weitere Details zu erhalten, wenden Sie sich an hello@aster.me.",
    suspended_alert:
      "Dieses Konto wurde auf eine Weise verwendet, die gegen die {terms} verstößt.",
    suspended_alert_terms: "Nutzungsbedingungen von Aster",
    suspended_since_with_deletion:
      "Dieses Konto ist seit dem {date} nicht mehr verfügbar. Ab dem {deletion_date} kann es zur Löschung vorgesehen werden.",
    suspended_since: "Dieses Konto ist seit dem {date} nicht mehr verfügbar.",
    suspended_reason_bulk_email:
      "Von diesem Konto wurden unerwünschte Massen-E-Mails gesendet.",
    suspended_reason_impersonation:
      "Dieses Konto wurde verwendet, um sich als eine andere Person oder ein Unternehmen auszugeben oder andere zu täuschen.",
    suspended_reason_too_many_accounts:
      "Dieses Konto überschreitet die Anzahl der Konten, die eine Person haben darf.",
    suspended_title: "Dieses Konto ist gesperrt",
    suspended_appeal_hint:
      "Wenn Sie glauben, dass es sich um einen Fehler handelt, können Sie Einspruch einlegen. Aster prüft jeden Einspruch und antwortet per E-Mail.",
    suspended_download_hint:
      "Sie können weiterhin eine Kopie Ihrer Daten herunterladen. Ihre E-Mails werden nur auf diesem Gerät entschlüsselt, sodass niemand sonst den Export lesen kann.",
    suspended_download: "Ihre Daten herunterladen",
    suspended_start_appeal: "Einspruch einlegen",
    suspended_limited_access:
      "Solange dieses Konto gesperrt ist, können Sie Einspruch einlegen, Ihre Daten herunterladen oder sich abmelden.",
    submitting: "Wird gesendet...",
    no_folders_available: "Keine Ordner verfügbar",
    select_destination_folder: "Zielordner auswählen",
    snooze_until: "Schlummern bis",
    count_emails: "{{count}} E-Mails",
    no_senders_with_multiple_emails: "Keine Absender mit mehreren E-Mails",
    snoozing_emails: "E-Mails werden geschlummert...",
    emails_will_reappear: "{{count}} E-Mail(s) erscheinen wieder {{time}}",
    emails_snoozed: "E-Mails geschlummert",
    signed_out_inactivity:
      "Zum Schutz Ihres Kontos wurden Sie nach einer Zeit der Inaktivität abgemeldet. Melden Sie sich erneut an, um fortzufahren.",
    session_expired_sign_in: "Diese Sitzung ist beendet. Bitte melden Sie sich zu Ihrer Sicherheit erneut an.",
    press_shortcut_to_send: "⌘+Enter zum Senden drücken",
    secured_by_aster_mail: "Gesichert durch",
    cc_bcc_label: "Cc/Bcc",
    user_agent_label: "User-Agent",
    screen_label: "Bildschirm",
    viewport_label: "Anzeigebereich",
    platform_label: "Plattform",
    user_id_label: "Benutzer-ID",
    ctrl_click_to_open: "Strg+Klick zum Öffnen",
    n_items: "{{ count }} Elemente",
    n_items_one: "{{ count }} Element",
    n_images: "{{ count }} Bilder",
    view_blocked_content_details: "Details zu blockierten Inhalten anzeigen",
    estimated_delivery: "Voraussichtliche Lieferung",
    tracking_number: "Sendungsnummer",
    track_package: "Sendung verfolgen",
    shipment_update: "Sendungsaktualisierung",
    auth_fail_banner_title: "Der Absender konnte nicht bestätigt werden.",
    auth_fail_banner_body:
      "Aster konnte nicht bestätigen, dass diese E-Mail von der angezeigten Adresse stammt, sie könnte gefälscht sein. Bevor Sie Links oder Anhänge öffnen, überprüfen Sie den Absender über einen anderen Kanal. Ihr Konto ist nicht betroffen.",
    not_phishing: "Kein Phishing",
    show_details: "Details anzeigen",
    hide_details: "Details ausblenden",
    n_lines: "{{ count }} Zeilen",
    n_lines_one: "{{ count }} Zeile",
    check_out_aster_mail:
      "Entdecken Sie Aster Mail, eine bessere Art, Ihre E-Mails zu verwalten.",
    share_on_social: "In sozialen Netzwerken teilen",
    copy_invite_link: "Einladungslink kopieren",
    send_invite_via_email: "Einladung per E-Mail senden",
    continue_label: "Weiter",
    all_done: "Alles erledigt",
    this_contact: "diesen Kontakt",
    delete_contacts_confirm:
      "Diesen Kontakt endgültig löschen? Dies lässt sich nicht rückgängig machen.",
    delete_contact_confirm:
      "Diesen Kontakt endgültig löschen? Dies lässt sich nicht rückgängig machen.",
    unlock_vault_to_view: "Entsperren Sie Ihren Tresor, um Kontakte anzuzeigen",
    vault_locked: "Tresor gesperrt",
    one_day: "1 Tag",
    n_hours: "{{ count }} Stunden",
    unknown_label: "Unbekannt",
    dont_show_warning_again: "Diese Warnung nicht mehr anzeigen",
    external_link_warning:
      "Sie verlassen gleich Aster und öffnen eine externe Seite. Öffnen Sie diesen Link nur, wenn Sie dem Ziel vertrauen.",
    and_word: "und",
    legal_agree_prefix: "Mit der Erstellung eines Kontos stimmen Sie unseren",
    delete_confirm_phrase: "mein konto löschen",
    name_section: "Name",
    notes_section: "Notizen",
    social_section: "Soziales",
    address_section: "Adresse",
    birthday_section: "Geburtstag",
    work_section: "Arbeit",
    phone_section: "Telefon",
    email_section: "E-Mail",
    call: "Anrufen",
    selected_count: "{{ count }} ausgewählt",
    load_more: "Mehr laden",
    no_email_history: "Noch kein E-Mail-Verlauf mit diesem Kontakt",
    communication_history: "Kommunikationsverlauf",
    edit_label: "Label bearbeiten",
    edit_folder: "Ordner bearbeiten",
    ghost_mode_description:
      "Antworten Sie von einem Wegwerf-Alias. Ihre echte Adresse bleibt verborgen.",
    ghost_mode_title: "Ghost-Modus",
    disabled: "Deaktiviert",
    allow_sender: "Zur Erlaubnisliste hinzufügen",
    remove_from_allowlist_action: "Aus Erlaubnisliste entfernen",
    failed_to_allow_sender:
      "Dieser Absender wurde nicht zu Ihrer Erlaubnisliste hinzugefügt. Versuchen Sie es erneut.",
    account_limit_reached:
      "Sie haben das Kontolimit für dieses Netzwerk erreicht. Falls das nicht stimmt, wenden Sie sich an hello@aster.me.",
    account_suspended: "Ihr Konto ist gesperrt.",
    action_undone: "Aktion rückgängig gemacht",
    add_display_name_placeholder: "Anzeigenamen hinzufügen",
    adding_file_would_exceed_limit:
      'Durch das Hinzufügen von "{{name}}" würden Ihre Anhänge die {{size}}-Grenze überschreiten. Entfernen Sie zuerst eine Datei oder senden Sie sie in einer separaten E-Mail.',
    advanced_toolbar: "Erweitert",
    alias_avatar_removed: "Alias-Avatar entfernt",
    alias_avatar_updated: "Alias-Avatar aktualisiert",
    alias_avatars_locked:
      "Benutzerdefinierte Avatare sind in kostenpflichtigen Tarifen verfügbar. Führen Sie ein Upgrade durch, um sie zu aktivieren.",
    alias_display_name_updated: "Anzeigename aktualisiert",
    all_short: "Alle",
    and_n_more: "Und {{count}} weitere...",
    auth_fail_tooltip_dkim:
      "Die Signatur des Absenders fehlt oder stimmt nicht überein, daher kann Aster nicht bestätigen, dass die Nachricht bei der Übertragung nicht verändert wurde.",
    auth_fail_tooltip_dmarc:
      "Die eigene Richtlinie dieser Domain besagt, dass Nachrichten wie diese abgelehnt werden sollen.",
    auth_fail_tooltip_intro:
      "Diese Nachricht hat folgende Absenderprüfungen nicht bestanden:",
    auth_fail_tooltip_spf:
      "Der Server, der diese Nachricht gesendet hat, ist kein genehmigter Absender für die Domain in der Von-Zeile.",
    back_to_inbox: "Zurück zum Posteingang",
    blocked_items_count: "{{count}} Elemente",
    change_alias_avatar: "Profilbild ändern",
    click_to_add_value: "Zum Hinzufügen klicken...",
    contacts_deleted: "{{ count }} Kontakt(e) gelöscht",
    contacts_starred: "{{ count }} Kontakt(e) mit Stern markiert",
    contacts_unstarred: "{{ count }} Kontakt(e) Stern entfernt",
    conversations_starred_bulk: "{{count}} Unterhaltung(en) mit Stern markiert",
    conversations_unstarred_bulk: "{{count}} Unterhaltung(en) Stern entfernt",
    conversations_moved_to_inbox_bulk:
      "{{count}} Unterhaltung(en) in den Posteingang verschoben",
    conversations_marked_as_not_spam_bulk:
      "{{count}} Unterhaltung(en) als kein Spam markiert",
    bulk_action_partially_applied:
      "{{count}} von {{total}} Unterhaltungen aktualisiert. Der Rest wurde nicht geändert.",
    bulk_action_truncated:
      "Dieser Durchlauf hat die ersten {{count}} Nachrichten erfasst. Führe die Aktion erneut aus, um den Rest zu erfassen.",
    bulk_action_continues_in_background:
      "Die übrigen Nachrichten werden weiterhin im Hintergrund aktualisiert.",
    custom_fields: "Benutzerdefinierte Felder",
    device_revoked:
      "Dieses Gerät wurde von Ihrem Konto entfernt und Sie wurden abgemeldet. Falls Sie das nicht waren, ändern Sie sofort Ihr Passwort unter astermail.org/security.",
    display_name_too_long:
      "Dieser Anzeigename überschreitet das Längenlimit. Verwenden Sie einen kürzeren Namen.",
    draft_category: "Entwurf",
    edit_display_name: "Anzeigenamen bearbeiten",
    alias_note_updated: "Notiz aktualisiert",
    alias_websites_updated: "Webseiten aktualisiert",
    failed_update_alias_websites:
      "Webseiten konnten nicht gespeichert werden. Versuchen Sie es erneut.",
    alias_website_invalid:
      "Das sieht nicht wie eine gültige Webadresse aus. Versuchen Sie etwas wie example.com.",
    alias_websites_limit_reached:
      "Sie können bis zu 10 Webseiten pro Alias speichern.",
    add_alias_website: "Webseite hinzufügen",
    add_alias_website_placeholder:
      "Webseite hinzufügen, auf der Sie sich registriert haben",
    alias_add_details: "Details hinzufügen",
    alias_websites_count: "{{count}} Websites",
    remove_alias_website: "Webseite entfernen",
    failed_update_alias_note: "Versuchen Sie es erneut.",
    alias_note_too_long:
      "Diese Notiz überschreitet das Längenlimit. Verwenden Sie eine kürzere Notiz.",
    add_alias_note_placeholder: "Notiz hinzufügen",
    edit_alias_note: "Notiz bearbeiten",
    failed_save_profile_color: "Versuchen Sie es erneut.",
    failed_to_change_folder_password:
      "Das Ordnerpasswort wurde nicht geändert. Versuchen Sie es erneut. Das alte Passwort funktioniert weiterhin.",
    failed_to_read_named_file:
      '"{{name}}" konnte nicht gelesen werden. Versuchen Sie es mit einer anderen Datei.',
    failed_to_remove_folder_password:
      "Das Ordnerpasswort konnte nicht entfernt werden. Versuchen Sie es erneut. Der Ordner bleibt gesperrt.",
    failed_to_set_folder_password:
      "Das Ordnerpasswort wurde nicht gespeichert. Versuchen Sie es erneut. Der Ordnerinhalt ist unverändert.",
    failed_update_alias_avatar: "Versuchen Sie es erneut.",
    failed_update_alias_display_name: "Versuchen Sie es erneut.",
    file_already_attached: '"{{name}}" ist bereits an diese E-Mail angehängt.',
    metadata_not_removed:
      "Verborgene Metadaten konnten aus {{names}} nicht entfernt werden. Die Datei wurde unverändert angehängt.",
    file_exceeds_max_size:
      '"{{name}}" überschreitet das {{size}}-Limit pro Datei. Verwenden Sie eine kleinere Datei oder teilen Sie stattdessen einen Link.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" überschreitet das Limit von {{size}} pro Datei in Ihrem Tarif. Ein Upgrade erhöht es auf {{max_size}}.',
    folder_fallback: "Ordner",
    health_check_failed: "Versuchen Sie es erneut.",
    image_load_failed:
      "Dieses Bild wurde nicht geladen. Versuchen Sie, die Seite zu aktualisieren.",
    image_processing_failed:
      "Dieses Bild konnte nicht vorbereitet werden. Versuchen Sie es mit einer anderen Datei.",
    images_count: "{{count}} Bilder",
    import_n_contacts: "{{count}} Kontakte importieren",
    import_one_contact: "1 Kontakt importieren",
    label_fallback: "Label",
    label_system_archive: "Archiv",
    label_system_drafts: "Entwürfe",
    label_system_inbox: "Posteingang",
    label_system_sent: "Gesendet",
    label_system_spam: "Spam",
    label_system_trash: "Papierkorb",
    marking_as_read_count:
      "{{completed}} von {{total}} werden als gelesen markiert...",
    message_will_be_sent_shortly: "Ihre Nachricht wird in Kürze gesendet",
    more_aliases: "{{count}} weitere Aliase",
    n_contacts_imported: "{{ count }} Kontakte importiert",
    n_contacts_imported_one: "{{ count }} Kontakt importiert",
    n_more: "+{{count}} weitere",
    n_more_recipients: "+{{count}} weitere",
    no_custom_fields_yet: "Noch keine benutzerdefinierten Felder definiert",
    not_now: "Nicht jetzt",
    on_separator: "am",
    onboarding_checklist_domain_heading: "Eigene Domain verwenden",
    onboarding_checklist_domain_badge: "Optional",
    onboarding_checklist_domain_get: "Eigene Domain kaufen",
    onboarding_checklist_domain_existing: "Vorhandene Domain verwenden",
    onboarding_checklist_hide_forever: "Anleitungsliste dauerhaft ausblenden",
    onboarding_checklist_shortcuts: "Tastaturkurzbefehle",
    onboarding_checklist_open: "Anleitungsliste anzeigen",
    onboarding_checklist_close: "Anleitungsliste schließen",
    onboarding_checklist_task_done: "Erledigt",
    onboarding_checklist_first_email: "Erste E-Mail senden",
    recovery_reminder_title: "Richten Sie einen Weg zurück in Ihr Konto ein",
    recovery_reminder_body:
      "Aster verschlüsselt Ihre E-Mails mit Ihrem Passwort, deshalb kann es niemand für Sie zurücksetzen. Fügen Sie eine Wiederherstellungs-E-Mail hinzu, um den Zugang zu behalten.",
    recovery_reminder_action: "Wiederherstellungsadresse hinzufügen",
    recovery_reminder_later: "Später",
    recovery_reminder_dont_show_again: "Nicht mehr anzeigen",
    recovery_email_reminder: "Erinnerung an Wiederherstellungs-E-Mail",
    recovery_email_reminder_description:
      "Zeigt auf Ihren Geräten eine Erinnerung an, bis Sie eine Wiederherstellungs-E-Mail hinzufügen.",
    two_factor_prompt_banner:
      "Schützen Sie Ihr Konto mit der Zwei-Faktor-Authentifizierung.",
    two_factor_prompt_action: "Aktivieren",
    two_factor_prompt_later: "Nicht jetzt",
    plan_prompt_title: "Sie nutzen den kostenlosen Tarif",
    recovery_codes_reminder_title: "Sichere deine Wiederherstellungscodes",
    recovery_codes_reminder_body:
      "Aster verschlüsselt deine Mail mit deinem Passwort, deshalb kann es niemand für dich zurücksetzen. Wiederherstellungscodes sind der einzige Weg zurück zu deiner verschlüsselten Mail.",
    recovery_codes_reminder_action: "Wiederherstellungscodes holen",
    recovery_codes_low_reminder_title:
      "Deine Wiederherstellungscodes gehen zur Neige",
    recovery_codes_low_reminder_body:
      "Jeder Code funktioniert einmal, und du hast noch {{count}} übrig. Hole neue Codes, damit du nicht ausgesperrt wirst.",
    recovery_codes_low_reminder_action: "Neue Codes holen",
    recovery_codes_refresh_title: "Hol dir neue Wiederherstellungscodes",
    recovery_codes_refresh_body:
      "Deine Wiederherstellungscodes sind veraltet. Hol dir neue Codes und bewahre sie sicher auf. Sobald du die neuen Codes hast, funktionieren die alten nicht mehr.",
    recovery_phrase_migrate_title: "Zu Wiederherstellungscodes wechseln",
    recovery_phrase_migrate_body:
      "Wiederherstellungsphrasen werden abgeschafft. Hole dir jetzt Wiederherstellungscodes, damit du dein Konto weiterhin wiederherstellen kannst.",
    recovery_phrase_migrate_action: "Codes holen",
    plan_prompt_body:
      "Bezahlte Tarife bieten mehr Speicher, eigene Domains und unbegrenzte Aliase.",
    plan_prompt_action: "Tarife ansehen",
    plan_prompt_dismiss: "Ausblenden",
    onboarding_checklist_import_mail: "Alte E-Mails importieren",
    onboarding_checklist_install_app: "App installieren",
    onboarding_checklist_recovery_method:
      "Wiederherstellungsmethode hinzufügen",
    onboarding_checklist_title: "Erste Schritte",
    one_email: "1 E-Mail",
    pending_deletion_cancelling: "Wird abgebrochen...",
    family_2fa_title: "Zwei-Faktor-Authentifizierung erforderlich",
    family_2fa_body:
      "Ihr Familientarif erfordert die Zwei-Faktor-Authentifizierung. Aktivieren Sie sie, um dieses Konto weiter zu nutzen.",
    family_2fa_action: "Zwei-Faktor-Authentifizierung aktivieren",
    family_2fa_sign_out: "Abmelden",
    pending_deletion_days:
      "Ihr Konto wird in {{days}} Tagen gelöscht. Brechen Sie die Löschung ab, um Ihr Konto zu behalten und wieder auf Ihre E-Mails zugreifen zu können.",
    pending_deletion_body:
      "Ihr Konto ist zur Löschung vorgemerkt. Brechen Sie die Löschung ab, um Ihr Konto zu behalten und wieder auf Ihre E-Mails zuzugreifen.",
    pending_deletion_sign_out: "Abmelden",
    pending_deletion_error:
      "Ihr Konto konnte nicht wiederhergestellt werden. Versuchen Sie es erneut.",
    pending_deletion_keep: "Mein Konto behalten",
    pending_deletion_title: "Konto zur Löschung vorgemerkt",
    permission_denied:
      "Sie haben keine Berechtigung dafür. Falls das nicht stimmt, wenden Sie sich an Ihren Administrator.",
    pin_preferred_sender: "Als bevorzugten Absender anheften",
    press_enter: "Eingabe",
    press_enter_to_view_all: "Eingabe drücken, um alle Ergebnisse anzuzeigen",
    print_bcc: "Bcc:",
    print_cc: "Cc:",
    print_date: "Datum:",
    print_email_title: "E-Mail",
    print_from: "Von:",
    print_no_subject: "(Kein Betreff)",
    print_to: "An:",
    profile: "Profil",
    recovery_email_removed: "Wiederherstellungs-E-Mail entfernt.",
    recovery_email_hidden: "In diesem Konto gespeichert",
    recovery_email_delivery_description:
      "Damit Sie Nachrichten zum Zurücksetzen des Passworts und zum Konto an diese Adresse erhalten, muss Aster Mail eine lesbare Kopie davon auf dem Server speichern.",
    recovery_email_delivery_allow: "Wiederherstellungs-E-Mails erlauben",
    recovery_email_delivery_allowed:
      "Wiederherstellungs-E-Mails sind für diese Adresse aktiviert.",
    recovery_email_delivery_failed:
      "Wiederherstellungs-E-Mails konnten nicht aktiviert werden. Versuchen Sie es erneut.",
    recovery_pdf_account: "Konto:",
    recovery_pdf_code_used_once:
      "Jeder Code funktioniert nur einmal.",
    recovery_pdf_footer: "Aster Mail - Ende-zu-Ende-verschlüsselte E-Mail",
    recovery_pdf_generated: "Generiert:",
    recovery_pdf_important_warning: "Wichtig",
    recovery_pdf_keep_safe: "BEWAHREN SIE DIESES DOKUMENT SICHER AUF",
    recovery_pdf_no_digital: "NICHT digital speichern oder mit jemandem teilen",
    recovery_pdf_store_secure:
      "Bewahren Sie dieses Dokument an einem sicheren Ort auf (Safe, Schließfach)",
    recovery_pdf_title: "Aster Wiederherstellungscodes",
    recovery_pdf_unrecoverable:
      "Ohne diese Codes kann niemand Sie zurück in Ihr Konto bringen, wenn Sie Ihr Passwort vergessen, und Ihre verschlüsselten E-Mails würden endgültig verloren gehen.",
    recovery_pdf_used: "Verwendet",
    recovery_pdf_your_codes: "Ihre Wiederherstellungscodes",
    recovery_text_code_used_on: "Code {{ number }} verwendet am: ____________",
    recovery_text_keep_safe: "BEWAHREN SIE DIESE DATEI SICHER AUF",
    recovery_text_mark_used: "Codes als verwendet markieren:",
    recovery_text_no_share: "NICHT mit jemandem teilen",
    recovery_text_store_secure:
      "Bewahren Sie diese Datei an einem sicheren Ort auf",
    recovery_text_title: "Aster WIEDERHERSTELLUNGSCODES",
    recovery_text_unrecoverable:
      "Ohne diese Codes kann niemand Sie zurück in Ihr Konto bringen, wenn Sie Ihr Passwort vergessen.",
    recovery_text_your_codes: "IHRE WIEDERHERSTELLUNGSCODES:",
    remove_alias_avatar: "Profilbild entfernen",
    remove_recovery_email: "Wiederherstellungs-E-Mail entfernen",
    step_up_description:
      "Bestätigen Sie zu Ihrer Sicherheit Ihr Passwort, um fortzufahren.",
    step_up_error:
      "Falsches Passwort oder falscher Bestätigungscode. Versuchen Sie es erneut.",
    step_up_key_needs_browser:
      "Die Desktop-App kann keine Sicherheitsschlüssel oder Passkeys verwenden. Um diese Änderung vorzunehmen, öffne Aster in deinem Browser.",
    step_up_security_key_hint:
      "Nach Eingabe Ihres Passworts werden Sie gebeten, sich mit Ihrem Sicherheitsschlüssel zu verifizieren.",
    security_key_add_step_up_hint:
      "Bestätigen Sie nach Eingabe Ihres Passworts mit einem Sicherheitsschlüssel, der bereits zu Ihrem Konto gehört. Den neuen Schlüssel fügen Sie im nächsten Schritt hinzu.",
    security_key_add_ready:
      "Schließen Sie den Sicherheitsschlüssel an, den Sie hinzufügen möchten, und wählen Sie dann Weiter.",
    security_key_confirmation_expired:
      "Ihre Bestätigung ist abgelaufen. Bestätigen Sie Ihr Passwort erneut, um fortzufahren.",
    security_key_error_canceled:
      "Die Anfrage an den Sicherheitsschlüssel wurde abgebrochen. Versuchen Sie es erneut, wenn Sie bereit sind.",
    security_key_error_timed_out:
      "Die Zeit für die Anfrage an den Sicherheitsschlüssel ist abgelaufen. Versuchen Sie es erneut und berühren Sie den Schlüssel, wenn Ihr Browser Sie dazu auffordert.",
    security_key_error_already_registered:
      "Dieser Sicherheitsschlüssel gehört bereits zu Ihrem Konto. Verwenden Sie einen anderen Schlüssel.",
    security_key_error_not_supported:
      "Sicherheitsschlüssel sind in diesem Browser oder auf dieser Seite nicht verfügbar. Versuchen Sie es mit einem anderen Browser.",
    security_key_error_needs_pin:
      "Dieser Sicherheitsschlüssel kann die Anfrage nicht abschließen. Wenn der Schlüssel keine PIN hat, richten Sie eine ein und versuchen Sie es erneut.",
    security_key_error_not_recognized:
      "Aster konnte keinen Sicherheitsschlüssel bestätigen, der bereits zu Ihrem Konto gehört. Schließen Sie einen bereits hinzugefügten Schlüssel an, nicht den neuen, und versuchen Sie es erneut.",
    security_key_error_failed:
      "Beim Sicherheitsschlüssel ist ein Fehler aufgetreten. Versuchen Sie es erneut.",
    save_recovery_codes_dialog: "Wiederherstellungscodes speichern",
    save_recovery_codes_title: "Aster Mail Wiederherstellungscodes",
    scanning_mailbox: "Postfach wird durchsucht...",
    scheduled_category: "Geplant",
    search_failed_try_again:
      "Die Suche wurde nicht abgeschlossen. Versuchen Sie es in einem Moment erneut.",
    search_load_failed_try_again:
      "Ihre E-Mails konnten für die Suche nicht geladen werden. Versuchen Sie es erneut. Ihre E-Mails sind sicher.",
    select_label: "Auswählen",
    select_none: "Keine",
    select_read: "Gelesen",
    select_starred: "Markiert",
    select_unread: "Ungelesen",
    select_unstarred: "Nicht markiert",
    sender_invalid: "Absendersignatur stimmte nicht überein",
    sender_invalid_desc:
      "Diese Nachricht ist signiert, aber die Signatur stimmt nicht mit der vom Absender veröffentlichten Identität überein. Sie könnte geändert oder von jemand anderem gesendet worden sein. Bevor Sie auf etwas Wichtiges reagieren, bestätigen Sie es über einen anderen Kanal.",
    sender_invalid_short: "Signatur stimmt nicht überein",
    sender_no_keys:
      "Die Identität dieses Absenders konnte nicht geprüft werden",
    sender_no_keys_desc:
      "Die Identität dieses Absenders konnte nicht nachgeschlagen werden, daher kann Aster nicht bestätigen, dass die Nachricht von ihm stammt. Gehen Sie mit vertraulichen Inhalten darin vorsichtig um.",
    sender_unsigned: "Absender hat diese E-Mail nicht signiert",
    sender_unsigned_desc:
      "Diese Nachricht ist nicht signiert, daher kann Aster nicht bestätigen, dass sie von diesem Absender stammt. Gehen Sie mit vertraulichen Inhalten darin vorsichtig um.",
    sender_signed: "Signiert",
    sender_signed_desc:
      "Diese Nachricht ist mit dem veröffentlichten Schlüssel des Absenders signiert. Aster kann nicht bestätigen, dass die Signatur Betreff, Absendername, Empfänger oder Datum umfasst.",
    sender_verified: "Absender verifiziert",
    sender_verified_desc:
      "Die Signatur in dieser Nachricht stimmt mit dem veröffentlichten Schlüssel des Absenders überein.",
    sending_in_seconds: "Wird in {{seconds}} Sekunden gesendet...",
    sending_in_one_second: "Wird in 1 Sekunde gesendet...",
    simple_toolbar: "Einfach",
    star_selected: "Stern",
    stop: "Stoppen",
    switch_to_advanced: "Zu erweitert wechseln",
    switch_to_simple: "Zu einfach wechseln",
    time_days_short: "T",
    time_hours_short: "Std",
    time_minutes_short: "Min",
    time_seconds_short: "Sek",
    to_recipient: "an",
    trash_empty_failed:
      "Der Papierkorb konnte nicht geleert werden. Versuchen Sie es in einem Moment erneut. Es wurde nichts entfernt.",
    uncategorized: "Nicht kategorisiert",
    unknown_error: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    unknown_merchant: "Unbekannter Händler",
    unsaved_changes_title: "Änderungen verwerfen?",
    unsaved_changes_body:
      "Die eingegebenen Angaben sind nicht gespeichert. Wenn Sie das Formular jetzt schließen, gehen sie verloren.",
    unknown_sender: "Unbekannt",
    unlock_with_biometry: "Mit {{name}} entsperren",
    unpin_preferred_sender: "Anheftung als bevorzugter Absender aufheben",
    use_biometry_to_unlock: "{{name}} zum Entsperren verwenden",
    wkd_encrypted_description:
      "Mit dem veröffentlichten öffentlichen Schlüssel des Empfängers verschlüsselt.",
    x_of_y: "{{ current }} von {{ total }}",
    yourname_placeholder: "ihrname",
    or: "oder",
    help: "Hilfe",
    go_to_inbox: "Zum Posteingang",
    removing: "Wird entfernt...",
    upgrade_tooltip: "Mehr Speicher, Aliasse und eigene Domains erhalten",
    dns_host_leave_blank: "Leer lassen",
    dns_host_provider_hint:
      "{{provider}} verwendet dieses Format für das Hostfeld. Kopieren Sie es genau so.",
    dns_host_zone_hint:
      "Dieser Hostname ist relativ zu {{zone}}, der Domain, in der Sie Ihre DNS-Einträge verwalten.",
    dns_full_record_name: "Vollständiger Name des Eintrags",
    purchase_congrats_title: "Herzlichen Glückwunsch",
    recipient_key_outdated: "Der Schlüssel des Empfängers ist veraltet",
    recipient_key_outdated_desc:
      "Der veröffentlichte Schlüssel dieses Empfängers ist abgelaufen oder ungültig, daher ist keine Ende-zu-Ende-Verschlüsselung möglich. Die Nachricht wird nur auf dem Transportweg geschützt.",
    post_quantum_unavailable_title:
      "Ohne post-quantensichere Verschlüsselung senden?",
    post_quantum_send_anyway: "Trotzdem senden",
    key_trust_change_title: "Verschlüsselungsschlüssel geändert",
    key_trust_change_message:
      "Der Verschlüsselungsschlüssel von {{recipients}} hat sich seit der letzten Abfrage geändert. Prüfen Sie den neuen Fingerabdruck über einen anderen Kanal mit der Empfängerin oder dem Empfänger, bevor Sie senden.",
    key_trust_change_detail: "{{email}}: vorher {{prior}}, jetzt {{current}}.",
    key_trust_unreadable_message:
      "Der gespeicherte Verschlüsselungsschlüssel von {{recipients}} kann auf diesem Gerät nicht gelesen werden. Prüfen Sie den aktuellen Fingerabdruck über einen anderen Kanal mit der Empfängerin oder dem Empfänger, bevor Sie senden.",
    key_trust_unreadable_detail: "{{email}}: jetzt {{current}}.",
    key_trust_own_message:
      "Der Verschlüsselungsschlüssel für Ihre Adresse {{recipients}} hat sich geändert. Wenn Sie Ihre Schlüssel nicht zurückgesetzt oder kein neues Gerät eingerichtet haben, vertrauen Sie dem neuen Schlüssel nicht.",
    key_trust_change_confirm: "Neuem Schlüssel vertrauen",
    key_trust_missing_title: "Verschlüsselungsschlüssel nicht gefunden",
    key_trust_missing_message:
      "Für {{recipients}} war auf diesem Gerät ein Verschlüsselungsschlüssel gespeichert, aber jetzt ist kein Schlüssel verfügbar. Wenn Sie fortfahren, wird diese Nachricht ohne Ende-zu-Ende-Verschlüsselung gesendet. Klären Sie das über einen anderen Kanal mit der Empfängerin oder dem Empfänger, bevor Sie senden.",
    key_trust_missing_detail: "{{email}}: war {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: Der gespeicherte Schlüssel kann nicht gelesen werden.",
    key_trust_missing_confirm: "Ohne Verschlüsselung senden",
    key_trust_external_title: "Ohne Ende-zu-Ende-Verschlüsselung senden?",
    key_trust_external_message:
      "Auf diesem Gerät ist für {{recipients}} ein Eintrag zur Ende-zu-Ende-Verschlüsselung gespeichert, aber der Server meldet jetzt eine Adresse außerhalb von Aster. Wenn Sie fortfahren, wird diese Nachricht ohne Ende-zu-Ende-Verschlüsselung gesendet und der Server kann sie lesen. Klären Sie das über einen anderen Kanal mit der Empfängerin oder dem Empfänger, bevor Sie senden.",
    key_trust_account_key_detail:
      "{{email}} Kontoschlüssel: vorher {{prior}}, jetzt {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} Identitätsschlüssel: vorher {{prior}}, jetzt {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} Kontoschlüssel: jetzt {{current}}, bisher nicht bestätigt.",
    key_trust_identity_key_new_detail:
      "{{email}} Identitätsschlüssel: jetzt {{current}}, bisher nicht bestätigt.",
    key_trust_unconfirmed_title: "Verschlüsselungsschlüssel nicht bestätigt",
    key_trust_unconfirmed_message:
      "Dieses Gerät hat den Verschlüsselungsschlüssel für {{recipients}} nicht bestätigt. Vergleichen Sie den Fingerabdruck auf anderem Weg mit der Person, bevor Sie fortfahren.",
    key_trust_unconfirmed_detail:
      "Aktueller Fingerabdruck für {{email}}: {{current}}.",
    key_trust_undated_detail:
      "Das Signaturdatum des neuen Schlüssels für {{email}} lässt sich nicht bestätigen, ein zuvor von Ihnen gespeicherter Schlüssel hatte jedoch eines.",
    key_trust_unconfirmed_confirm: "Schlüssel vertrauen",
    post_quantum_downgrade_title:
      "Ohne die erwarteten post-quantensicheren Schlüssel senden?",
    post_quantum_downgrade_message:
      "{{recipients}} veröffentlicht post-quantensichere Schlüssel, aber Aster hat für diese Nachricht keinen gefunden, der sich bestätigen lässt. Das kann an einem Serverproblem liegen oder an einer Manipulation der Schlüsselabfrage. Um den post-quantensicheren Schutz zu behalten, brechen Sie ab und versuchen Sie es später erneut.",
    post_quantum_unverified_message:
      "Aster konnte die post-quantensicheren Schlüssel für {{recipients}} nicht bestätigen, daher kann diese Nachricht nur die normale Ende-zu-Ende-Verschlüsselung verwenden. Versuchen Sie es gleich noch einmal oder bitten Sie die Person, Aster zu öffnen, damit ihre Schlüssel neu veröffentlicht werden.",
    post_quantum_unavailable_message:
      "{{recipients}} hat noch keine post-quantensicheren Schlüssel veröffentlicht, daher kann diese Nachricht nur die normale Ende-zu-Ende-Verschlüsselung verwenden. Bitten Sie die Person, Aster zu öffnen oder ihre App zu aktualisieren.",
    too_many_attachments:
      "Eine E-Mail kann {{count}} Anhänge enthalten. Senden Sie den Rest in einer separaten E-Mail.",
    more_folders_one: "{{count}} weiterer Ordner",
    more_folders_other: "{{count}} weitere Ordner",
    more_labels_one: "{{count}} weiteres Label",
    more_labels_other: "{{count}} weitere Labels",
    more_aliases_one: "{{count}} weiterer Alias",
    more_aliases_other: "{{count}} weitere Aliasse",
    in_x_minutes_one: "In {{count}} Minute",
    in_x_minutes_other: "In {{count}} Minuten",
    minutes_remaining_one: "Noch {{count}} Minute",
    minutes_remaining_other: "Noch {{count}} Minuten",
    hours_remaining_one: "Noch {{count}} Stunde",
    hours_remaining_other: "Noch {{count}} Stunden",
    days_remaining_one: "Noch {{count}} Tag",
    days_remaining_other: "Noch {{count}} Tage",
    weeks_remaining_one: "Noch {{count}} Woche",
    weeks_remaining_other: "Noch {{count}} Wochen",
    minutes_ago_long_one: "vor {{count}} Minute",
    minutes_ago_long_other: "vor {{count}} Minuten",
    hours_ago_long_one: "vor {{count}} Stunde",
    hours_ago_long_other: "vor {{count}} Stunden",
    days_ago_long_one: "vor {{count}} Tag",
    days_ago_long_other: "vor {{count}} Tage",
    weeks_ago_long_one: "vor {{count}} Woche",
    weeks_ago_long_other: "vor {{count}} Wochen",
    months_ago_long_one: "vor {{count}} Monat",
    months_ago_long_other: "vor {{count}} Monate",
    emails_marked_as_read_one: "{{count}} E-Mail als gelesen markiert",
    emails_marked_as_read_other: "{{count}} E-Mails als gelesen markiert",
    emails_archived_one: "{{count}} E-Mail archiviert",
    emails_archived_other: "{{count}} E-Mails archiviert",
    emails_moved_to_trash_one: "{{count}} E-Mail in den Papierkorb verschoben",
    emails_moved_to_trash_other:
      "{{count}} E-Mails in den Papierkorb verschoben",
    emails_starred_one: "{{count}} E-Mail mit Stern markiert",
    emails_starred_other: "{{count}} E-Mails mit Stern markiert",
    emails_unstarred_one: "{{count}} E-Mail ohne Stern",
    emails_unstarred_other: "{{count}} E-Mails ohne Stern",
    emails_permanently_deleted_one: "{{count}} E-Mail endgültig gelöscht",
    emails_permanently_deleted_other: "{{count}} E-Mails endgültig gelöscht",
    emails_snoozed_until_one: "{{count}} E-Mail zurückgestellt bis {{time}}",
    emails_snoozed_until_other: "{{count}} E-Mails zurückgestellt bis {{time}}",
    emails_added_to_folder_one: "{{count}} E-Mail zu {{folder}} hinzugefügt",
    emails_added_to_folder_other: "{{count}} E-Mails zu {{folder}} hinzugefügt",
    emails_will_reappear_one: "{{count}} E-Mail erscheint {{time}} wieder",
    emails_will_reappear_other: "{{count}} E-Mails erscheinen {{time}} wieder",
    drafts_deleted_one: "{{count}} Entwurf endgültig gelöscht",
    drafts_deleted_other: "{{count}} Entwürfe endgültig gelöscht",
    spam_emails_moved_to_trash_one:
      "{{count}} Spam-E-Mail in den Papierkorb verschoben",
    spam_emails_moved_to_trash_other:
      "{{count}} Spam-E-Mails in den Papierkorb verschoben",
    spam_emails_permanently_deleted_one:
      "{{count}} Spam-E-Mail endgültig gelöscht",
    spam_emails_permanently_deleted_other:
      "{{count}} Spam-E-Mails endgültig gelöscht",
    newsletters_archived_one: "{{count}} Newsletter archiviert",
    newsletters_archived_other: "{{count}} Newsletter archiviert",
    conversations_marked_as_spam_bulk_one:
      "{{count}} Unterhaltung als Spam markiert",
    conversations_restored_bulk_one: "{{count}} Unterhaltung wiederhergestellt",
    conversations_snoozed_bulk_one: "{{count}} Unterhaltung zurückgestellt",
    conversations_marked_as_read_bulk_one:
      "{{count}} Unterhaltung als gelesen markiert",
    conversations_marked_as_unread_bulk_one:
      "{{count}} Unterhaltung als ungelesen markiert",
    conversations_starred_bulk_one: "{{count}} Unterhaltung mit Stern markiert",
    conversations_unstarred_bulk_one: "{{count}} Unterhaltung ohne Stern",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} Unterhaltung in den Posteingang verschoben",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} Unterhaltung als kein Spam markiert",
    conversations_removed_from_folder_one:
      "{{count}} Unterhaltung aus {{folder}} entfernt",
    conversations_moved_to_folder_one:
      "{{count}} Unterhaltung nach {{folder}} verschoben",
    conversations_removed_label_one:
      "{{count}} Unterhaltung: Label {{label}} entfernt",
    conversations_added_label_one:
      "{{count}} Unterhaltung: Label {{label}} hinzugefügt",
    conversations_marked_as_spam_bulk_other:
      "{{count}} Unterhaltungen als Spam markiert",
    conversations_restored_bulk_other:
      "{{count}} Unterhaltungen wiederhergestellt",
    conversations_snoozed_bulk_other: "{{count}} Unterhaltungen zurückgestellt",
    conversations_marked_as_read_bulk_other:
      "{{count}} Unterhaltungen als gelesen markiert",
    conversations_marked_as_unread_bulk_other:
      "{{count}} Unterhaltungen als ungelesen markiert",
    conversations_starred_bulk_other:
      "{{count}} Unterhaltungen mit Stern markiert",
    conversations_unstarred_bulk_other: "{{count}} Unterhaltungen ohne Stern",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} Unterhaltungen in den Posteingang verschoben",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} Unterhaltungen als kein Spam markiert",
    conversations_removed_from_folder_other:
      "{{count}} Unterhaltungen aus {{folder}} entfernt",
    conversations_moved_to_folder_other:
      "{{count}} Unterhaltungen nach {{folder}} verschoben",
    conversations_removed_label_other:
      "{{count}} Unterhaltungen: Label {{label}} entfernt",
    conversations_added_label_other:
      "{{count}} Unterhaltungen: Label {{label}} hinzugefügt",
    contacts_deleted_one: "{{count}} Kontakt gelöscht",
    contacts_deleted_other: "{{count}} Kontakte gelöscht",
    contacts_starred_one: "{{count}} Kontakt mit Stern markiert",
    contacts_starred_other: "{{count}} Kontakte mit Stern markiert",
    contacts_unstarred_one: "Stern von {{count}} Kontakt entfernt",
    contacts_unstarred_other: "Stern von {{count}} Kontakten entfernt",
    taps_to_developer_mode_one: "Noch {{count}} Tippen bis zum Entwicklermodus",
    taps_to_developer_mode_other:
      "Noch {{count}} Mal tippen bis zum Entwicklermodus",
    delete_contacts_confirmation_one:
      "{{count}} Kontakt löschen? Dies lässt sich nicht rückgängig machen.",
    delete_contacts_confirmation_other:
      "{{count}} Kontakte löschen? Dies lässt sich nicht rückgängig machen.",
    sender_count_one: "{{count}} Absender",
    sender_count_other: "{{count}} Absender",
    email_count_one: "{{count}} E-Mail",
    email_count_other: "{{count}} E-Mails",
    file_count_one: "{{count}} Datei",
    file_count_other: "{{count}} Dateien",
    emails_from_senders_archived_one:
      "{{count}} E-Mail von {{senders}} archiviert",
    emails_from_senders_archived_other:
      "{{count}} E-Mails von {{senders}} archiviert",
    emails_from_senders_deleted_one:
      "{{count}} E-Mail von {{senders}} gelöscht",
    emails_from_senders_deleted_other:
      "{{count}} E-Mails von {{senders}} gelöscht",
    app_lock_attempts_remaining_one: "Noch {{count}} Versuch",
    app_lock_attempts_remaining_other: "Noch {{count}} Versuche",
    sender_count: "{{count}} Absender",
    email_count: "{{count}} E-Mails",
    file_count: "{{count}} Dateien",
    images_count_one: "{{count}} Bild",
    images_count_other: "{{count}} Bilder",
    contact_count: "{{count}} Kontakte",
    tray_show: "Aster Mail anzeigen",
    tray_quit: "Beenden",
    tray_troubleshooting: "Anzeigeprobleme (leeres oder schwarzes Fenster)",
    tray_compat_on:
      "Kompatibilitätsmodus verwenden und neu starten (bleibt aktiv)",
    tray_compat_off:
      "Hardwarebeschleunigung verwenden und neu starten (Standard)",
    tray_display_reset: "Anzeige-Cache leeren und neu starten",
    push_new_message: "Sie haben eine neue Nachricht",
    new_reaction_body: "Sie haben eine neue Reaktion",
    too_many_recipients_in_field:
      "Die Felder An, Cc und Bcc können jeweils bis zu {{max}} Adressen enthalten. Um diese Nachricht zu senden, verschieben Sie einige Adressen in eine zweite Nachricht.",
    too_many_recipients_in_message:
      "Eine Nachricht kann über An, Cc und Bcc hinweg bis zu {{max}} Adressen enthalten. Teilen Sie die Liste auf kleinere Nachrichten auf.",
    credit_balance_changed:
      "Ihr Guthaben hat sich geändert, während die Kasse geöffnet war. Schließen Sie die Kasse und beginnen Sie erneut, um Ihr aktuelles Guthaben anzuwenden.",
    add_group: "Gruppe hinzufügen",
    add_new_group: "Neue Gruppe",
    add_to_group: "Zur Gruppe hinzufügen",
    added_to_group: "Zur Gruppe hinzugefügt",
    bulk_create_hint:
      "Tragen Sie pro Zeile einen Kontakt ein. Um eine E-Mail-Adresse mit einem Namen zu speichern, setzen Sie die Adresse in spitze Klammern.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} bereit zum Erstellen",
    change_history: "Änderungsverlauf",
    change_photo: "Foto ändern",
    checking_for_keys: "Schlüssel werden gesucht…",
    clear_selection: "Auswahl aufheben",
    compose_to_selection: "An Auswahl schreiben",
    contact_change_undone: "Änderung rückgängig gemacht",
    contact_encryption_info:
      "Wenn ein Kontakt einen verifizierten öffentlichen Schlüssel veröffentlicht, verschlüsselt Aster Ihre E-Mails an ihn automatisch.",
    contact_moved_to_trash: "Kontakt in den Papierkorb verschoben",
    contact_restored: "Kontakt wiederhergestellt",
    contacts_created: "{{count}} Kontakte erstellt",
    contacts_created_one: "{{count}} Kontakt erstellt",
    contacts_exported: "Kontakte exportiert",
    contacts_in_trash_notice:
      "Kontakte im Papierkorb werden nach 30 Tagen endgültig gelöscht.",
    contacts_merged: "Kontakte zusammengeführt",
    contacts_moved_to_trash: "Kontakte in den Papierkorb verschoben",
    contacts_updated_stat: "Aktualisiert",
    create_contact: "Kontakt erstellen",
    create_multiple_contacts: "Mehrere Kontakte erstellen",
    delete_contacts: "Kontakte löschen",
    delete_group: "Gruppe löschen",
    delete_group_confirmation:
      "Wenn Sie „{{name}}“ löschen, wird die Gruppe entfernt. Die enthaltenen Kontakte bleiben in Ihrem Adressbuch.",
    deselect_contact: "Kontakt abwählen",
    discard: "Verwerfen",
    discard_new_contact_message:
      "Der begonnene Kontakt ist noch nicht gespeichert. Wenn Sie jetzt einen anderen Kontakt öffnen, geht er verloren.",
    duplicates_found: "Duplikate gefunden",
    email_group: "An Gruppe schreiben",
    export_selection_vcf: "Als vCard exportieren",
    export_selection_csv: "Als CSV exportieren",
    export_selection: "Auswahl exportieren",
    failed_to_add_to_group:
      "Der Kontakt konnte nicht zur Gruppe hinzugefügt werden.",
    failed_to_delete_group: "Die Gruppe konnte nicht gelöscht werden.",
    failed_to_load_groups: "Ihre Gruppen konnten nicht geladen werden.",
    failed_to_move_to_trash:
      "Der Kontakt konnte nicht in den Papierkorb verschoben werden.",
    failed_to_remove_from_group:
      "Der Kontakt konnte nicht aus der Gruppe entfernt werden.",
    frequent_contacts: "Häufig",
    frequent_contacts_hint:
      "Hier erscheinen die Kontakte, denen Sie am häufigsten schreiben.",
    group_contact_count: "{{count}} Kontakte",
    group_contact_count_one: "{{count}} Kontakt",
    group_member_count: "{{count}} Mitglieder",
    group_member_count_one: "{{count}} Mitglied",
    group_created: "Gruppe erstellt",
    group_deleted: "Gruppe gelöscht",
    open_group_label: "Gruppe {{name}} öffnen, {{count}}",
    add_members: "Mitglieder hinzufügen",
    add_members_count: "{{count}} hinzufügen",
    add_members_title: "Mitglieder zu {{name}} hinzufügen",
    add_members_none_left: "Alle Kontakte sind bereits in dieser Gruppe.",
    edit_group: "Gruppe bearbeiten",
    group_empty_add_hint:
      "Wähle Mitglieder hinzufügen, um Kontakte zu dieser Gruppe hinzuzufügen.",
    group_members_label: "Mitglieder von {{name}}",
    group_empty_hint:
      "Um diese Gruppe zu füllen, wählen Sie im Tab „Kontakte“ Kontakte aus und tippen Sie auf „Zur Gruppe hinzufügen“.",
    group_empty_title: "Keine Kontakte in dieser Gruppe",
    group_modal_description:
      "Erstellen Sie Gruppen, um mehreren Kontakten gleichzeitig zu schreiben.",
    group_name: "Gruppenname",
    groups: "Gruppen",
    import_add_to_group: "Importierte Kontakte zu einer Gruppe hinzufügen",
    import_clear_all: "Alle entfernen",
    import_no_group: "Keine Gruppe",
    import_search_placeholder: "Kontakte zum Importieren suchen",
    import_select_all: "Alle auswählen",
    import_selected_count: "{{selected}} von {{total}} ausgewählt",
    manage_contacts: "Kontakte verwalten",
    merge: "Zusammenführen",
    merge_and_fix: "Zusammenführen und korrigieren",
    merge_contacts_hint:
      "Wählen Sie die Angaben aus, die erhalten bleiben. Die anderen Kontakte wandern in den Papierkorb.",
    merge_keeps_this: "Behalten",
    merged_contact_preview: "Zusammengeführter Kontakt",
    no_contact_changes: "Noch keine Änderungen",
    no_contact_details:
      "Dieser Kontakt hat noch keine Angaben. Wählen Sie „Bearbeiten“, um welche hinzuzufügen.",
    no_contacts_in_trash: "Der Papierkorb ist leer",
    no_duplicates_found: "Keine Duplikate zu korrigieren",
    no_email: "Keine E-Mail-Adresse",
    no_frequent_contacts: "Noch keine häufigen Kontakte",
    no_groups_match: "Keine Gruppen passen zu Ihrer Suche",
    no_groups_yet: "Noch keine Gruppen",
    no_other_contacts: "Keine weiteren Kontakte",
    no_published_key: "Kein veröffentlichter Schlüssel",
    security_center: "Sicherheitscenter",
    open_contacts: "Kontakte öffnen",
    other_contacts: "Weitere",
    other_contacts_hint:
      "Hier erscheinen Adressen aus Ihren E-Mails, die noch keinen Namen haben.",
    preview_contact: "Kontakt ansehen",
    print_contacts: "Kontakte drucken",
    remove_from_group: "Aus Gruppe entfernen",
    removed_from_group: "Aus Gruppe entfernt",
    review_duplicates: "Duplikate prüfen",
    review: "Prüfen",
    add_to_favorites: "Zu Favoriten hinzufügen",
    remove_from_favorites: "Aus Favoriten entfernen",
    duplicates_found_hint:
      "Führen Sie sie zusammen, damit jede Person nur einen Kontakt hat.",
    search_groups: "Gruppen durchsuchen",
    select_contact: "Kontakt auswählen",
    share_contact: "Kontakt teilen",
    share_contact_via_email: "An eine neue E-Mail anhängen",
    share_contact_device: "Mit einer anderen App teilen",
    some_contacts_not_created: "Einige Kontakte konnten nicht erstellt werden.",
    trash_days_left: "Noch {{count}} Tage",
    trash_days_left_one: "Noch {{count}} Tag",
    undo_change: "Änderung rückgängig machen",
    biometry_fingerprint: "Fingerabdruck",
    biometry_face_recognition: "Gesichtserkennung",
    biometry_iris: "Iris",
    biometry_generic: "Biometrie",
    share_via: "Teilen über",
    zip_archive: "ZIP-Archiv",
  },
  settings: {
    referral_load_failed:
      "Deine Einladungsdetails konnten nicht geladen werden.",
    sandbox_off_by_setting_notice:
      "Dieses Fenster läuft ohne Sandbox, weil eine Umgebungsvariable sie ausgeschaltet hat.",
    sandbox_off_notice:
      "Dieses Fenster läuft ohne Sandbox. Um die Sandbox einzuschalten, installieren Sie bubblewrap und starten Sie Aster Mail dann neu.",
    bill_thanks_title: "Danke für Ihre Unterstützung",
    bill_thanks_body:
      "Ihre Unterstützung hilft einem kleinen Team, Aster weiterzuentwickeln.",
    bill_thanks_free_title: "Danke, dass Sie Aster nutzen",
    bill_thanks_free_body:
      "Ein kleines Team entwickelt Aster mit Sorgfalt. Führen Sie ein Upgrade durch, wann immer Sie mehr Speicher, Aliasse oder eigene Domains brauchen.",
    bill_attachments: "Anhänge",
    bill_dedicated_support: "Persönlicher Support",
    bill_early_access: "Früher Zugang zu neuen Funktionen",
    bill_encrypted_export: "Verschlüsselter Export",
    bill_external_accounts: "Externe Konten",
    bill_key_rotation: "Schlüsselrotation",
    bill_members: "Mitglieder",
    bill_priority_support: "Bevorzugter Support",
    bill_protected_folders: "Geschützte Ordner",
    bill_receipt_tracking: "Belegverfolgung",
    bill_shared_aliases: "Geteilte Aliasse",
    bill_shared_storage: "Geteilter Speicher",
    bill_tracker_protection: "Tracker-Schutz",
    bill_action_required: "Aktion erforderlich",
    bill_add_funds: "Guthaben hinzufügen",
    bill_add_funds_body:
      "Guthaben bezahlt Verlängerungen und Zusatzoptionen, bevor Ihre Karte belastet wird.",
    bill_add_more_storage: "Mehr Speicher hinzufügen",
    bill_aliases: "Aliasse",
    bill_all_good: "Alles in Ordnung",
    bill_almost_at_limit: "Fast am Limit",
    bill_almost_full: "Fast voll",
    bill_billed_monthly: "Monatliche Abrechnung. Jederzeit kündbar.",
    bill_billed_yearly: "{{total}} einmal jährlich abgerechnet",
    bill_bonus: "+{{amount}} Bonus",
    bill_buy: "Kaufen",
    bill_cancels_on: "Endet am {{date}}",
    bill_compare_plans: "Tarife vergleichen",
    bill_credits: "Guthaben",
    bill_current_plan: "Aktueller Tarif",
    bill_custom_domains: "Eigene Domains",
    bill_family: "Familie",
    bill_history: "Abrechnungsverlauf",
    bill_individual: "Einzelperson",
    bill_limit_reached: "Limit erreicht",
    bill_manage_plan: "Tarif verwalten",
    bill_of: "{{used}} von {{limit}}",
    bill_paid_until_crypto: "Bezahlt bis {{date}}",
    bill_pay_monthly: "Monatlich zahlen",
    bill_pay_with_card: "Mit Karte zahlen",
    bill_pay_with_crypto: "Mit Krypto zahlen",
    bill_pay_yearly: "Jährlich zahlen",
    bill_payment: "Zahlungsmethode",
    bill_payment_subtitle: "Karten und Rechnungsdaten",
    bill_plans: "Tarife",
    bill_recent_transactions: "Letzte Transaktionen",
    bill_recommended: "Empfohlen",
    bill_renew_with_crypto: "Mit Krypto verlängern",
    bill_renews_on: "Verlängert sich am {{date}}",
    bill_save_percent: "{{percent}} % sparen",
    bill_status_active: "Aktiv",
    bill_status_canceled: "Gekündigt",
    bill_status_ends: "Endet {{date}}",
    bill_status_payment_needed: "Zahlung erforderlich",
    bill_top_up: "Aufladen",
    bill_top_ups_unavailable: "Aufladen ist derzeit nicht möglich.",
    bill_up_to: "Bis zu {{count}}",
    bill_update_payment: "Aktualisieren",
    bill_upgrade: "Upgrade",
    bill_use_credits_renewals: "Guthaben für Verlängerungen verwenden",
    bill_use_credits_renewals_body:
      "Ihr Guthaben wird verwendet, bevor Ihre Karte belastet wird.",
    alias_sent_mail_label: "Gesendete Nachrichten",
    alias_sent_mail_desc:
      "Sehen Sie sich die Nachrichten an, die Sie von dieser Adresse gesendet haben.",
    purge_locked_folder_on_delete: "Inhalt geschützter Ordner vernichten",
    purge_locked_folder_on_delete_description:
      "Wählt beim Löschen eines passwortgeschützten Ordners die endgültige Vernichtung der enthaltenen E-Mails vor",
    settings_view_mode: "Einstellungsansicht",
    settings_view_mode_description:
      "Einstellungen als ganze Seite oder Popup-Fenster öffnen",
    quick_settings: "Einstellungen",
    see_all_settings: "Alle Einstellungen anzeigen",
    quick_inbox_list: "Posteingangsliste",
    quick_layout: "Layout",
    quick_pane_hidden: "Ausgeblendet",
    quick_more_appearance: "Weitere Designs",
    quick_preview_text: "Vorschautext",
    quick_sender_pictures: "Absenderbilder",
    quick_inbox_categories: "Posteingangskategorien",
    quick_manage_categories: "Kategorien verwalten",
    quick_categories_turned_on: "Posteingangskategorien aktiviert",
    quick_categories_turned_off: "Posteingangskategorien deaktiviert",
    sender_pictures: "Absenderbilder",
    date_headers: "Gruppenüberschriften",
    date_headers_description:
      "Gruppiert E-Mails unter Überschriften wie Heute und Letzte Woche oder, bei Sortierung nach Absender, unter jedem Absender. Jede Gruppe lässt sich über ihre Überschrift einklappen.",
    sender_pictures_description:
      "Zeigt das Foto oder die Initialen des Absenders neben jeder Nachricht im Posteingang an.",
    sender_logos: "Firmenlogos",
    sender_logos_description:
      "Zeigt Logos von Unternehmen an, die Ihnen schreiben. Aster Mail lädt jedes Logo über seinen Server anhand der Domain des Absenders.",
    fam_welcome_step1_title: "Willkommen bei Ihrem Familientarif",
    fam_welcome_step1_desc:
      "Jedes Familienmitglied erhält ein eigenes privates, verschlüsseltes Postfach, getrennt von Ihrem.",
    fam_welcome_step1_point1:
      "Jedes Mitglied erhält eine eigene @{{domain}}-Adresse",
    fam_welcome_step1_point2:
      "Mitglieder können die E-Mails der anderen nicht sehen",
    fam_welcome_step1_point3:
      "Post-Quanten-Verschlüsselung zwischen Aster-Konten",
    fam_welcome_step2_title: "Ein Speicherpool, den Sie steuern",
    fam_welcome_step2_desc:
      "Ihr Tarif enthält einen gemeinsamen Speicherpool. Legen Sie fest, wie viel jedes Mitglied erhält, und passen Sie es jederzeit an.",
    fam_welcome_step2_point1:
      "Weisen Sie jedem Mitglied beim Einladen Speicher zu",
    fam_welcome_step2_point2:
      "Verschieben Sie Speicher zwischen Mitgliedern per Schieberegler",
    fam_welcome_step2_point3:
      "Mitglieder sehen nur ihre eigene Nutzung - sonst nichts",
    fam_welcome_step3_title: "Sicherheit für die ganze Familie",
    fam_welcome_step3_desc:
      "Legen Sie Richtlinien fest, die für jedes Mitglied gelten: 2FA erzwingen, Sitzungen begrenzen und den Zugriff steuern.",
    fam_welcome_step3_point1:
      "Zwei-Faktor-Authentifizierung für alle Mitglieder verlangen",
    fam_welcome_step3_point2:
      "Sitzungs-Timeouts und Gerätelimits für alle festlegen",
    fam_welcome_step3_point3:
      "Aktivitätsprotokolle und Compliance auf einen Blick einsehen",
    fam_welcome_summary: "{{count}} Mitglieder, {{storage}}",
    fam_welcome_setup: "Familie einrichten",
    fam_welcome_step_aria: "Schritt {{number}}: {{title}}",
    account_recovery_title: "Kontowiederherstellung",
    account_recovery_desc:
      "Methoden, mit denen Sie wieder in Ihr Konto gelangen und Ihre verschlüsselten Daten entsperren, falls Sie Ihr Passwort vergessen.",
    recovery_status_protected: "Vollständige Wiederherstellung gesichert",
    recovery_status_protected_desc:
      "Sie haben eine Methode zur Datenwiederherstellung. Wenn Sie Ihr Passwort vergessen, gehen Ihre verschlüsselten E-Mails nicht verloren.",
    recovery_status_at_risk:
      "Gefährdet: keine Offline-Wiederherstellungsmethode",
    recovery_status_at_risk_desc:
      "Ohne Wiederherstellungscodes sperrt ein vergessenes Passwort Ihre verschlüsselten E-Mails dauerhaft.",
    recovery_codes_row: "Wiederherstellungscodes",
    recovery_codes_row_desc:
      "Einmalcodes, die Ihr Konto und alle verschlüsselten Daten wiederherstellen.",
    recovery_codes_generate: "Codes anfordern",
    recovery_codes_regenerate: "Neue Codes anfordern",
    recovery_codes_regenerate_warning:
      "Ihre aktuellen Codes werden ungültig, sobald Sie neue anfordern.",
    recovery_codes_show: "Codes anzeigen",
    recovery_codes_get_new_title: "Neue Wiederherstellungscodes anfordern?",
    recovery_codes_confirm_title: "Bestätigen Sie, dass Sie es sind",
    recovery_codes_confirm_desc:
      "Geben Sie Ihr Passwort ein, um Ihre Wiederherstellungscodes zu sehen.",
    recovery_codes_title: "Ihre Wiederherstellungscodes",
    recovery_codes_status:
      "Erstellt am {{date}}. Noch {{remaining}} von {{total}}.",
    recovery_codes_short_notice:
      "Ihre Wiederherstellungscodes haben ein älteres, kürzeres Format. Sie funktionieren weiterhin. Für stärkeren Schutz können Sie neue Codes anfordern, wann es Ihnen passt.",
    recovery_codes_mismatch_notice:
      "Ihre gespeicherten Wiederherstellungscodes passen nicht zu diesem Konto, daher kann Ihre Wiederherstellungssicherung nicht aktualisiert werden. Fordern Sie neue Codes an, um das zu beheben. Bis dahin ändert sich nichts.",
    recovery_codes_unconfirmed_notice:
      "Ihre neuen Wiederherstellungscodes sind nicht bestätigt. Verlassen Sie sich daher auf keine gespeicherte Kopie. Fordern Sie neue Codes an und geben Sie Ihr Passwort ein, um den Vorgang abzuschließen.",
    recovery_codes_low:
      "Ihre Wiederherstellungscodes gehen zur Neige. Fordern Sie neue Codes an, damit Sie nicht ausgesperrt werden.",
    recovery_codes_used: "Verwendet",
    recovery_codes_unavailable:
      "Ihre Codes sind auf diesem Gerät nicht gespeichert. Fordern Sie neue Codes an, um sie zu sehen.",
    recovery_method_active: "Aktiv",
    recovery_method_not_set: "Nicht eingerichtet",
    recovery_codes_saved_confirm:
      "Speichern Sie die neuen Codes vor dem Schließen. Sie werden nur einmal angezeigt.",
    recovery_codes_saved_checkbox:
      "Ich habe meine Wiederherstellungscodes an einem sicheren Ort gespeichert.",
    recovery_codes_backup_ahead:
      "Ihre Wiederherstellungscodes konnten nicht gespeichert werden, weil dieses Gerät eine neuere Wiederherstellungssicherung hat als der Server. Wenden Sie sich an den Support.",
    recovery_codes_archived_pending:
      "Deine Wiederherstellungscodes konnten nicht gespeichert werden, weil sich ältere Schlüssel deines Kontos während des Speicherns geändert haben. Versuche es erneut.",
    recovery_codes_archived_rate_limited:
      "Dein Konto hat das Limit für Versuche mit Wiederherstellungscodes erreicht. Warte 30 Minuten und versuche es dann erneut.",
    recovery_codes_archived_kept:
      "Deine aktuellen Wiederherstellungscodes können einige ältere Schlüssel deines Kontos nicht öffnen. Um weiterhin auf ältere E-Mails zuzugreifen, stelle diese Schlüssel mit den Codes wieder her, die du früher gespeichert hast, und erstelle dann neue Codes.",
    recovery_codes_save_failed:
      "Ihre Wiederherstellungscodes konnten nicht auf dem Server gespeichert werden. Versuchen Sie es erneut.",
    recovery_codes_required_save_desc:
      "Speichern Sie diese neuen Codes an einem sicheren Ort. Sie funktionieren erst, wenn Sie im nächsten Schritt Ihr Passwort bestätigen. Bis dahin funktionieren Ihre aktuellen Codes weiter.",
    recovery_codes_required_verify_desc:
      "Geben Sie Ihr Passwort ein, um Ihre neuen Codes zu aktivieren. Danach funktionieren Ihre bisherigen Codes nicht mehr.",
    recovery_codes_required_action: "Codes ersetzen",
    recovery_codes_required_done:
      "Ihre neuen Wiederherstellungscodes sind aktiv.",
    recovery_codes_already_replaced:
      "Ihre Wiederherstellungscodes wurden bereits auf einem anderen Gerät ersetzt.",
    legacy_phrase_row: "Wiederherstellungsphrase (älteres Verfahren)",
    legacy_phrase_row_desc:
      "Ihre bestehende Wiederherstellungsphrase bleibt gültig. Künftig werden stattdessen Wiederherstellungscodes verwendet.",
    recovery_email_row_moved_hint:
      "Die Einstellungen zur Wiederherstellungs-E-Mail befinden sich jetzt unter Sicherheit > Kontowiederherstellung",
    phrase_wrap_save_failed:
      "Ihre Wiederherstellungsphrase konnte nicht auf dem Server gespeichert werden. Versuchen Sie es erneut.",
    smtp_tokens: "SMTP, IMAP, POP3 & JMAP",
    smtp_tokens_description:
      "Verbinden Sie einen beliebigen E-Mail-Client oder eine beliebige App. Nutzen Sie die Aster Bridge-App oben für vollen Zugriff über IMAP, POP3, SMTP und JMAP (Ihre E-Mails werden auf Ihrem Gerät entschlüsselt), oder erstellen Sie unten reine Versand-SMTP-Zugangsdaten für Apps und Skripte, die nur von Ihren verifizierten Adressen auf eigenen Domains senden müssen.",
    smtp_tokens_popover_description:
      "Ein SMTP-Token ist ein reines Versandpasswort, das an eine Ihrer verifizierten Adressen auf eigenen Domains gebunden ist. Verwenden Sie es, um E-Mails von automatisierten Systemen, Skripten oder Drittanbieterdiensten über Standard-SMTP zu senden.",
    smtp_tokens_empty: "Noch keine SMTP-Token.",
    smtp_tokens_upgrade_title: "Aus Ihren eigenen Apps senden",
    smtp_tokens_upgrade_description:
      "Erstellen Sie reine Versand-SMTP-Zugangsdaten für Ihre verifizierten eigenen Domains. Verfügbar ab Star.",
    smtp_tokens_upgrade_cta: "Upgrade auf Star",
    smtp_tokens_no_domain_title:
      "Fügen Sie zuerst eine verifizierte eigene Domain hinzu",
    smtp_tokens_no_domain_description:
      "SMTP-Token können nur an eine verifizierte Adresse auf einer eigenen Domain gebunden werden. Fügen Sie eine eigene Domain hinzu und verifizieren Sie sie, um zu beginnen.",
    smtp_tokens_add_domain_cta: "Eigene Domain hinzufügen",
    smtp_token_generate: "Token erstellen",
    smtp_token_create_title: "SMTP-Token erstellen",
    smtp_token_create_description:
      "Benennen Sie diesen Token und wählen Sie die verifizierte Adresse, von der er E-Mails senden darf.",
    smtp_token_name_label: "Name",
    smtp_token_name_placeholder: "z. B. Newsletter-Versand",
    smtp_token_address_label: "Senden von",
    smtp_token_address_hint:
      "E-Mails, die mit diesem Token gesendet werden, erscheinen, als kämen sie von dieser Adresse.",
    smtp_token_create_failed:
      "Der Token konnte nicht erstellt werden. Versuchen Sie es erneut.",
    smtp_token_error_forbidden:
      "Für diese Adresse konnte kein Token erstellt werden. Prüfen Sie, ob Ihr Tarif SMTP-Token umfasst, ob Sie Ihr Token-Limit noch nicht erreicht haben, ob die Adresse aktiviert ist und ob ihre Domain verifiziert ist.",
    smtp_token_error_plan_required:
      "SMTP-Token erfordern einen kostenpflichtigen Tarif. Um einen Token zu erstellen, erweitern Sie Ihren Tarif.",
    smtp_token_error_limit_reached:
      "Sie haben Ihr Token-Limit erreicht. Um einen weiteren Token zu erstellen, widerrufen Sie einen, den Sie nicht mehr verwenden.",
    smtp_token_error_unavailable:
      "SMTP-Token sind für dieses Konto nicht verfügbar. Wenn Sie Hilfe benötigen, wenden Sie sich an den Support.",
    smtp_token_error_address_disabled:
      "Diese Adresse ist deaktiviert. Um einen Token für sie zu erstellen, aktivieren Sie zuerst die Adresse.",
    smtp_token_error_address_unverified:
      "Diese Adresse kann nicht für SMTP-Token verwendet werden. Prüfen Sie, ob sie zu einer aktiven und verifizierten eigenen Domain gehört.",
    smtp_token_error_conflict:
      "Für diese Adresse besteht bereits ein aktiver Token. Widerrufen Sie ihn zuerst, um einen neuen zu erstellen.",
    smtp_token_ready_title: "Token erstellt",
    smtp_token_ready_description:
      "Kopieren Sie diese Einstellungen jetzt in Ihren Mail-Client oder Ihre App. Das Passwort wird nur einmal angezeigt und kann nicht erneut abgerufen werden.",
    smtp_token_host: "Host",
    smtp_token_port: "Port",
    smtp_token_security: "Sicherheit",
    smtp_token_username: "Benutzername",
    smtp_token_password: "Passwort",
    smtp_token_copy_all: "Alle kopieren",
    smtp_token_last_used: "Zuletzt verwendet",
    smtp_token_never_used: "Nie",
    smtp_token_details_title: "Einrichtungsdetails",
    smtp_token_details_description:
      "Verwende diese Einstellungen, um dein E-Mail-Programm oder deine App zu verbinden.",
    smtp_token_password_hidden: "Verborgen",
    smtp_token_password_hidden_note:
      "Das Passwort wird nur einmal angezeigt, wenn du das Token erstellst, und kann nicht erneut angezeigt werden. Wenn du es nicht mehr hast, widerrufe dieses Token und erstelle ein neues.",
    smtp_token_rename_title: "Token umbenennen",
    smtp_token_rename_description:
      "Das Umbenennen ändert weder das Passwort noch die Einstellungen in deinen Apps.",
    smtp_token_renamed_toast: "Token umbenannt",
    smtp_token_rename_failed:
      "Das Token konnte nicht umbenannt werden. Versuche es erneut.",
    smtp_token_rename_unavailable:
      "Das Umbenennen ist noch nicht verfügbar. Versuche es später erneut.",
    smtp_token_rename_invalid: "Gib einen Namen mit höchstens 64 Zeichen ein.",
    smtp_token_revoke_title: "Token widerrufen?",
    smtp_token_revoke_message:
      "Dadurch wird {{ name }} dauerhaft widerrufen. Jede App, die ihn verwendet, kann dann keine E-Mails mehr senden.",
    smtp_token_revoked_toast: "SMTP-Token widerrufen",
    smtp_token_revoke_failed_toast:
      "Der SMTP-Token konnte nicht widerrufen werden. Versuchen Sie es erneut.",
    smtp_token_not_e2e_title:
      "Mit SMTP-Token gesendete Nachrichten sind nicht Ende-zu-Ende-verschlüsselt",
    smtp_token_not_e2e_body:
      "E-Mails, die über einen SMTP-Token gesendet werden, sind während der Übertragung durch TLS geschützt und werden mit Zero-Access-Verschlüsselung auf unseren Servern gespeichert, sind jedoch nicht Ende-zu-Ende-verschlüsselt. Aster kann keine Ende-zu-Ende-Verschlüsselung auf E-Mails anwenden, die außerhalb der Aster-Apps entstehen. Verwenden Sie SMTP-Token nur für automatisierte oder transaktionale E-Mails, bei denen keine Ende-zu-Ende-Verschlüsselung erforderlich ist.",
    fam_org_sec_member_notice:
      "Diese Sicherheitsregeln werden vom Planinhaber festgelegt und gelten für Ihr Konto.",
    fam_org_sec_saved: "Sicherheitseinstellungen aktualisiert",
    fam_org_sec_unsaved: "Sie haben ungespeicherte Änderungen",
    fam_org_sec_discard: "Verwerfen",
    fam_org_sec_apply: "Änderungen übernehmen",
    fam_org_sec_confirm_title: "Sicherheitseinstellungen übernehmen?",
    fam_org_sec_confirm_desc:
      "Diese Änderungen gelten sofort für alle Mitglieder.",
    fam_org_sec_confirm_on: "Ein",
    fam_org_sec_confirm_off: "Aus",
    fam_org_sec_confirm_cancel: "Abbrechen",
    fam_org_sec_confirm_apply: "Übernehmen",
    fam_org_event_group_member_added: "Gruppenmitglied hinzugefügt",
    fam_org_event_group_member_removed: "Gruppenmitglied entfernt",
    fam_org_captcha_required:
      "Um eine Einladung zu senden, schließen Sie das Captcha ab.",
    fam_org_left_title: "Sie haben den Familientarif verlassen",
    fam_org_left_desc:
      "Ihr Konto bleibt aktiv. Sie können jederzeit mit einer neuen Einladung wieder beitreten.",
    fam_org_invite_summary:
      "Dieses Mitglied erhält {{member}}. {{free}} Ihres {{pool}}-Familienpools bleiben für alle anderen übrig.",
    fam_org_invite_summary_over:
      "{{member}} übersteigt Ihren Familienpool. Nur {{avail}} ist verfügbar, wählen Sie daher einen kleineren Wert.",
    fam_org_action_failed: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    fam_org_invite_exists:
      "Für diese E-Mail-Adresse liegt bereits eine ausstehende Einladung vor.",
    plan_desc_ghost_aliases:
      "Senden Sie von einer zufälligen Adresse, die Ihre Identität verbirgt",
    plan_desc_advanced_aliases:
      "Avatare, Absender-Pinning und Regeln pro Alias",
    plan_desc_catch_all: "Empfangen Sie Mails an jede Adresse Ihrer Domain",
    plan_desc_apps: "Verbinden Sie jede Mail-App über Aster Bridge",
    plan_desc_vanguard: "Zusätzlicher Schutz vor Phishing und Trackern",
    plan_desc_smart_folders: "Ordner, die sich nach Ihren Regeln selbst füllen",
    plan_desc_folder_lock:
      "Sperren Sie private Ordner mit einem zweiten Passwort",
    plan_desc_external_accounts: "Lesen Sie Ihre anderen Postfächer in Aster",
    plan_desc_alias_directory: "Neue Aliase entstehen, sobald Mail eintrifft",
    plan_desc_multi_accounts:
      "Bleiben Sie in mehreren Konten gleichzeitig angemeldet",
    plan_desc_instant_alias_delete: "Aliase ohne 30-tägige Wartezeit entfernen",
    plan_desc_encrypted_exports:
      "Laden Sie Ihre Mails als verschlüsseltes Archiv herunter",
    plan_desc_support_dedicated:
      "Live-Chat mit einer Ansprechperson, die Ihr Konto kennt",
    plan_desc_early_access: "Neue Funktionen vor allen anderen ausprobieren",
    plan_feat_storage_50: "50 GB verschlüsselter Speicher",
    plan_feat_storage_500: "500 GB verschlüsselter Speicher",
    plan_feat_storage_5tb: "5 TB verschlüsselter Speicher",
    plan_feat_aliases_15: "15 E-Mail-Aliase",
    plan_feat_aliases_unlimited: "Unbegrenzte E-Mail-Aliase",
    plan_feat_domains_5: "5 eigene Domains",
    plan_feat_domains_30: "30 eigene Domains",
    plan_feat_domains_unlimited: "Unbegrenzte eigene Domains",
    plan_feat_attachments_50: "50 MB Anhänge",
    plan_feat_attachments_100: "100 MB Anhänge",
    plan_feat_attachments_250: "250 MB Anhänge",
    plan_feat_mail_rules_unlimited: "Unbegrenzte E-Mail-Regeln",
    plan_feat_e2ee: "Ende-zu-Ende-Verschlüsselung",
    plan_feat_zero_knowledge: "Zero-Access-Architektur",
    plan_feat_tracker: "Tracker- und Remote-Bild-Blockierung",
    plan_feat_advanced_aliases: "Erweiterte Aliasse",
    plan_feat_catch_all: "Catch-all-E-Mail-Adresse",
    plan_feat_auto_forward: "Auto-Weiterleitung und Abwesenheitsantwort",
    plan_feat_priority_support: "Prioritätssupport",
    plan_feat_imap_smtp:
      "Ihr bevorzugtes Mailprogramm nutzen (per Aster Bridge)",
    plan_feat_folder_lock: "Ordnersperre",
    plan_feat_smart_folders: "Smart Folders",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Lesebestätigungen",
    fam_org_invite_pool_title: "Familienspeicher-Pool",
    fam_org_invite_alloc: "Zugewiesen",
    fam_org_invite_this_member: "Dieses Mitglied",
    fam_org_invite_available: "Verfügbar",
    fam_org_invite_over: "Über dem Pool-Limit",
    app_lock_attempts_remaining: "Noch {{count}} Versuche",
    app_lock_choose_mode: "Sperrtyp auswählen",
    app_lock_mode_numeric: "Numerische PIN",
    app_lock_mode_numeric_desc: "Einen Zahlencode verwenden",
    app_lock_mode_text: "Text-Passphrase",
    app_lock_mode_text_desc: "Eine eigene Passphrase verwenden",
    app_lock_set_passphrase: "Passphrase festlegen",
    app_lock_confirm_passphrase: "Passphrase bestätigen",
    app_lock_text_placeholder: "Passphrase eingeben",
    app_lock_passphrase_mismatch:
      "Die Passphrasen stimmen nicht überein. Versuchen Sie es erneut.",
    app_lock_passphrase_too_short:
      "Die Passphrase muss mindestens 4 Zeichen lang sein",
    duress_pin: "Notfall-PIN",
    duress_pin_description:
      "Eine verborgene PIN, die lokale Daten löscht, statt zu entsperren",
    duress_pin_setup: "Einrichten",
    duress_pin_change: "Notfall-PIN ändern",
    duress_pin_remove: "Entfernen",
    duress_pin_verify_identity: "Identität bestätigen",
    duress_pin_verify_identity_desc:
      "Geben Sie Ihr Kontopasswort ein, um eine Notfall-PIN einzurichten.",
    duress_pin_verify_identity_totp_desc:
      "Geben Sie Ihr Kontopasswort und den Code der Zwei-Faktor-Authentifizierung ein.",
    duress_pin_password_label: "Kontopasswort",
    duress_pin_totp_label: "Code der Zwei-Faktor-Authentifizierung",
    duress_pin_set: "Notfall-PIN festlegen",
    duress_pin_confirm: "Notfall-PIN bestätigen",
    duress_pin_enabled_toast: "Notfall-PIN festgelegt",
    duress_pin_disabled_toast: "Notfall-PIN entfernt",
    duress_pin_cleared_length_change:
      "Ihre Notfall-PIN wurde entfernt, weil sich das Sperrformat geändert hat. Richten Sie sie erneut ein.",
    duress_pin_changed_toast: "Notfall-PIN aktualisiert",
    duress_pin_matches_regular:
      "Die Notfall-PIN darf nicht mit Ihrer normalen PIN übereinstimmen",
    duress_pin_enter_to_remove:
      "Geben Sie Ihre Notfall-PIN ein, um sie zu entfernen",
    duress_pin_invalid_credentials: "Passwort oder Zwei-Faktor-Code ist falsch",
    duress_pin_how_it_works: "So funktioniert Ihre Notfall-PIN",
    duress_pin_how_it_works_body:
      "Wenn Sie diese PIN auf dem Sperrbildschirm eingeben, löscht Aster Mail sofort alle lokal gespeicherten Daten von diesem Gerät und meldet Sie ab. Ihr Konto wird nicht gelöscht. Ihre verschlüsselten E-Mails und Daten bleiben auf den Servern von Aster, und Sie können sie durch erneutes Anmelden wiederherstellen.",
    duress_pin_confirm_setup: "Notfall-PIN einrichten",
    inbox_categories: "Posteingangs-Kategorien",
    inbox_categories_short: "Sortieren Sie Ihren Posteingang in Tabs",
    inbox_categories_description:
      "Sortiert Ihren Posteingang in Tabs wie Angebote, Soziale Netzwerke und Benachrichtigungen. Die Sortierung erfolgt privat auf Ihrem Gerät - Kategorien werden niemals an den Server gesendet.",
    categories_title: "Kategorien",
    categories_description:
      "Wählen Sie, welche Kategorie-Tabs in Ihrem Posteingang erscheinen, und erstellen Sie eigene. Die gesamte Sortierung erfolgt lokal auf Ihrem Gerät.",
    category_forums: "Diskussionen",
    category_finance: "Finanzen",
    category_travel: "Reisen",
    category_shopping: "Shopping",
    category_info_primary:
      "Alles, was zu keiner anderen Kategorie passt. Immer aktiv.",
    category_info_promotions: "Marketing-E-Mails, Angebote und Aktionen.",
    category_info_social:
      "Benachrichtigungen von sozialen Netzwerken und Communities.",
    category_info_updates:
      "Belege, Bestätigungen und Servicebenachrichtigungen.",
    category_info_forums:
      "Nachrichten von Mailinglisten, Foren und Diskussionsgruppen.",
    category_info_finance:
      "Kontoauszüge, Rechnungen und Hinweise von Banken und Finanzdienstleistern.",
    category_info_travel:
      "Buchungen, Reisepläne und Bestätigungen von Fluggesellschaften, Hotels und Fahrdiensten.",
    category_info_shopping:
      "Bestellbestätigungen, Versandaktualisierungen und Lieferhinweise.",
    category_info_custom:
      "E-Mails, die Ihren eigenen Regeln für diese Kategorie entsprechen.",
    muted_categories: "Stummgeschaltete Kategorien",
    muted_categories_description:
      "Aktivieren Sie eine Kategorie, um ihre Benachrichtigungen stummzuschalten. Stummgeschaltete Kategorien empfangen weiterhin E-Mails und erscheinen in Ihrem Posteingang.",
    muted_categories_empty:
      "Aktivieren Sie Posteingangskategorien, um zu wählen, welche Sie stummschalten.",
    learn_from_moves: "Aus Ihren Verschiebungen lernen",
    learn_from_moves_description:
      "Wenn Sie eine E-Mail in eine Kategorie verschieben, können Sie festlegen, dass künftige E-Mails dieses Absenders ebenfalls dort landen. Ihre Auswahl bleibt verschlüsselt und wird nie mit uns geteilt.",
    forget_learned_senders: "Gelernte Absender vergessen ({{count}})",
    forget_learned_senders_one: "Gelernte Absender vergessen ({{count}})",
    forget_learned_senders_title: "Gelernte Absender vergessen?",
    forget_learned_senders_description:
      "E-Mails dieser Absender werden wieder automatisch sortiert. E-Mails, die Sie selbst verschoben haben, bleiben, wo sie sind.",
    forget_learned_senders_confirm: "Vergessen",
    custom_categories_title: "Eigene Kategorien",
    custom_categories_tutorial:
      "Erstellen Sie Ihre eigene Kategorie. Ordnen Sie E-Mails nach Absenderdomain oder einem Betreff-Stichwort zu.",
    custom_category_locked_badge: "Gesperrt",
    add_category: "Kategorie hinzufügen",
    no_custom_categories: "Noch keine eigenen Kategorien.",
    category_name_required: "Geben Sie einen Namen für diese Kategorie ein.",
    category_rule_required:
      "Fügen Sie mindestens eine Domain oder ein Stichwort zum Abgleich hinzu.",
    template_name_required: "Geben Sie einen Namen für diese Vorlage ein.",
    template_content_required: "Fügen Sie Inhalt für diese Vorlage hinzu.",
    category_domains_invalid:
      "Ungültige Domains: {{list}}. Verwenden Sie eine echte Domain wie example.com.",
    category_keywords_invalid:
      "Ungültige Stichwörter: {{list}}. Verwenden Sie nur normale Wörter.",
    category_expand: "Erweitern",
    category_collapse: "Einklappen",
    delete_category_title: "Kategorie löschen?",
    delete_category_description:
      "Dadurch wird „{{name}}“ endgültig gelöscht. Dies lässt sich nicht rückgängig machen.",
    custom_categories_locked:
      "Sortiere E-Mails in Kategorien, die du selbst erstellst.",
    custom_categories_limit_reached:
      "Sie haben das Limit für benutzerdefinierte Kategorien Ihres Tarifs erreicht. Führen Sie ein Upgrade durch, um mehr zu erhalten.",
    edit_custom_category: "Kategorie bearbeiten",
    new_custom_category: "Neue Kategorie",
    category_name: "Name",
    category_name_placeholder: "z. B. Newsletter",
    category_icon: "Symbol",
    category_color: "Farbe",
    category_color_accent: "Akzent",
    category_color_blue: "Blau",
    category_color_green: "Grün",
    category_color_amber: "Bernstein",
    category_color_violet: "Violett",
    category_color_teal: "Petrol",
    category_color_cyan: "Cyan",
    category_color_rose: "Rosé",
    category_color_pink: "Pink",
    category_color_slate: "Schiefer",
    category_match_domains: "Absenderdomains abgleichen",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Kommagetrennte Liste von Absenderdomains. E-Mails von diesen Domains landen in dieser Kategorie.",
    category_match_keywords: "Betreff-Stichwörter abgleichen",
    category_match_keywords_placeholder: "Newsletter, Digest",
    category_match_keywords_help:
      "Kommagetrennte Wörter. Wenn eines davon in der Betreffzeile vorkommt, landet die E-Mail in dieser Kategorie.",
    category_tutorial_text:
      "Tipp: Eine eigene Kategorie passt, wenn die Absenderdomain oder der Betreff eines Ihrer Stichwörter enthält. Eigene Kategorien werden vor den integrierten geprüft und haben daher immer Vorrang.",
    html_content_section_title: "HTML-Inhalt",
    html_rendering_mode_label: "HTML-Darstellung blockieren",
    html_rendering_mode_description:
      "Zeigt eingehende E-Mails als reinen Text an, um Tracking, Layout-Spoofing und visuelles Phishing zu verhindern",
    prefer_plain_text_label: "Reinen Text bevorzugen",
    prefer_plain_text_description:
      "Wenn der Absender eine Version als reinen Text mitschickt, wird sie statt der HTML-Version geöffnet. E-Mails ohne diese Version werden normal angezeigt.",
    plain_text_compose_label: "Als reinen Text verfassen",
    plain_text_compose_description:
      "Neue Nachrichten, Antworten und Weiterleitungen beginnen als reiner Text. Sie können jede Nachricht weiterhin über die Symbolleiste umstellen.",
    family_plan_title: "Familientarif",
    family_plan_subtitle:
      "Verwalten Sie die Mitglieder und den Speicher Ihrer Familiengruppe",
    family_members: "Mitglieder",
    family_storage_pool: "Speicher-Pool",
    family_storage_allocated: "{{used}} von {{total}} zugewiesen",
    family_invite_member: "Mitglied einladen",
    family_invite_link: "Einladungslink kopieren",
    family_invite_by_email: "Per E-Mail einladen",
    family_invite_email_placeholder: "mitglied@beispiel.de",
    family_invite_storage: "Speicher für dieses Mitglied",
    family_invite_send: "Einladung senden",
    family_invite_copy_link: "Link kopieren",
    family_invite_sent: "Einladung gesendet",
    family_invite_link_copied: "Einladungslink kopiert",
    family_invite_expires: "Läuft am {{date}} ab",
    family_invite_pending: "Ausstehend",
    family_invite_revoke: "Widerrufen",
    family_invitations_heading: "Einladungen zum Familientarif",
    family_invitation_message:
      "{{ name }} hat Sie zum Tarif {{ plan }} eingeladen",
    family_invitation_accept: "Annehmen",
    family_invitation_decline: "Ablehnen",
    family_invitation_join: "Tarif beitreten",
    family_invitation_joined: "Sie sind dem Tarif {{ plan }} beigetreten",
    family_invitation_declined: "Einladung abgelehnt",
    family_invitation_changed:
      "Diese Einladung hat sich geändert. Prüfen Sie sie und versuchen Sie es dann erneut.",
    family_invitation_retry:
      "Aster ist nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es dann erneut.",
    family_invitation_gone:
      "Diese Einladung ist abgelaufen, wurde zurückgezogen oder bereits verwendet. Bitten Sie den Tarifinhaber um eine neue.",
    family_invitation_full:
      "In diesem Tarif ist kein Platz mehr frei. Bitten Sie {{ name }}, Platz zu schaffen, und versuchen Sie es dann erneut.",
    family_invitation_unavailable:
      "Sie können diesem Tarif derzeit nicht beitreten. Fragen Sie {{ name }} nach Einzelheiten.",
    family_invitation_other_family:
      "Sie gehören bereits zu einem Familientarif von {{ name }}. Verlassen Sie diesen Tarif zuerst, um die Einladung anzunehmen.",
    family_invitation_own_family:
      "Sie besitzen bereits einen Familientarif. Übertragen oder kündigen Sie ihn zuerst, um die Einladung anzunehmen.",
    family_invitation_not_eligible:
      "Ein gemeinsames Postfach kann keinem Familientarif beitreten. Verwenden Sie Ihr persönliches Konto, um die Einladung anzunehmen.",
    family_invitation_other_account_title:
      "Diese Einladung gilt für ein anderes Konto",
    family_invitation_other_account:
      "Sie sind als {{ email }} angemeldet. Wechseln Sie zum eingeladenen Konto, um beizutreten.",
    family_invitation_switch: "Zu {{ email }} wechseln",
    family_invitation_use_another: "Anderes Konto verwenden",
    family_invitation_already_member:
      "Sie gehören bereits zu diesem Familientarif",
    family_invitation_signed_out:
      "Melden Sie sich an oder erstellen Sie ein Konto, um beizutreten. Sobald Sie angemeldet sind, werden Sie dem Tarif hinzugefügt.",
    family_invitation_confirm_title: "Dem Tarif {{ plan }} beitreten?",
    family_invitation_ends_card:
      "Ihr Tarif {{ plan }} endet mit dem Beitritt und wird nicht mehr berechnet. Die verbleibende Zeit wird nicht erstattet.",
    family_invitation_ends_app_store:
      "Ihr Tarif {{ plan }} endet mit dem Beitritt. Ihr App Store-Abo wird dadurch nicht gekündigt. Kündigen Sie es im App Store, um weitere Abbuchungen zu vermeiden.",
    family_invitation_ends_google_play:
      "Ihr Tarif {{ plan }} endet mit dem Beitritt. Ihr Google Play-Abo wird dadurch nicht gekündigt. Kündigen Sie es in Google Play, um weitere Abbuchungen zu vermeiden.",
    family_invitation_ends_prepaid:
      "Ihr Tarif {{ plan }} endet mit dem Beitritt. Die verbleibende bezahlte Zeit verfällt und wird nicht erstattet.",
    family_invitation_ends_lifetime:
      "Ihr lebenslanger Tarif {{ plan }} endet mit dem Beitritt und wird nicht erstattet.",
    family_invitation_shares_address:
      "{{ name }} sieht dann Ihre Hauptadresse {{ email }}.",
    family_invitation_open_link:
      "Dieser Link funktioniert einmal. Wenn Sie beitreten, wird er für {{ email }} verwendet.",
    family_invitation_two_factor:
      "Diese Familie verlangt die Zwei-Faktor-Authentifizierung. Falls sie bei Ihnen deaktiviert ist, aktivieren Sie sie nach dem Beitritt.",
    family_invitation_info_title: "Was der Beitritt bedeutet",
    family_invitation_info_features:
      "Sie erhalten die Funktionen des Tarifs in Ihrem eigenen Konto, und der Tarifinhaber bezahlt dafür.",
    family_invitation_info_visible:
      "Der Tarifinhaber sieht Ihre Hauptadresse, das Datum Ihres Beitritts, wie viel Speicherplatz Sie nutzen und ob die Zwei-Faktor-Authentifizierung aktiviert ist. Andere Mitglieder sehen dasselbe, mit Ausnahme der Zwei-Faktor-Authentifizierung.",
    family_invitation_info_private:
      "Der Tarifinhaber kann weder Ihre E-Mails lesen noch Ihr Passwort sehen.",
    family_invitation_info_rules:
      "Der Tarifinhaber kann Sicherheitsregeln festlegen und bestimmen, wie lange Spam und Papierkorb aufbewahrt werden.",
    family_invitation_info_paid_plan:
      "Wenn Sie bereits für einen Tarif bezahlen, endet er mit dem Beitritt, und die verbleibende Zeit wird nicht erstattet. Wenn Sie das Abo über den App Store oder Google Play abgeschlossen haben, kündigen Sie es auch dort, da der Beitritt es nicht kündigt.",
    family_invitation_storage: "Enthält {{ size }} Speicherplatz für Sie",
    family_invitation_storage_shared: "Enthält gemeinsamen Speicherplatz",
    family_invite_self:
      "Sie können sich nicht selbst einladen. Geben Sie die Adresse einer anderen Person ein.",
    family_invite_member_exists:
      "Diese Person gehört bereits zu Ihrem Familientarif.",
    family_join_benefits_heading: "Das erhalten Sie",
    family_join_benefit_private_inbox:
      "Ihr eigenes privates, verschlüsseltes Postfach",
    family_join_benefit_separate: "Getrennt von anderen Familienmitgliedern",
    family_join_benefit_e2e: "Ende-zu-Ende-verschlüsselte E-Mail",
    family_join_benefit_no_tracking: "Keine Werbung, kein Tracking",
    family_join_signed_in_as: "Angemeldet als {{ email }}",
    family_member_owner: "Inhaber",
    family_member_member: "Mitglied",
    family_member_grace: "Übergangsfrist",
    family_member_storage: "{{used}} von {{limit}} verwendet",
    family_remove_member: "Mitglied entfernen",
    family_remove_confirm_title: "{{name}} entfernen?",
    family_remove_confirm_body:
      "{{name}} hat noch 30 Tage Zugriff, bevor der Tarif auf Kostenlos zurückgesetzt wird. E-Mails und Daten bleiben erhalten.",
    family_remove_confirm_action: "Mitglied entfernen",
    family_transfer_admin: "Admin übertragen",
    family_transfer_confirm_title: "Admin an {{name}} übertragen?",
    family_transfer_confirm_body:
      "{{name}} wird zum Gruppeninhaber und verwaltet die Abrechnung. Sie werden zu einem normalen Mitglied.",
    family_transfer_confirm_action: "Admin übertragen",
    family_leave: "Familientarif verlassen",
    family_leave_confirm_title: "Familientarif verlassen?",
    family_leave_confirm_body:
      "Sie haben noch 30 Tage Zugriff, bevor Ihr Tarif auf Kostenlos zurückgesetzt wird. Ihre E-Mails und Daten bleiben erhalten.",
    family_leave_confirm_action: "Verlassen",
    family_join_title: "Einem Familientarif bei Aster Mail beitreten",
    family_join_create_account: "Konto erstellen & beitreten",
    family_join_login: "Anmelden & beitreten",
    invite_title_named: "{{ name }} hat Sie zu Aster Mail eingeladen",
    invite_title_generic: "Sie wurden zu Aster Mail eingeladen",
    invite_subtitle:
      "Aster Mail ist eine Zero-Access-E-Mail mit Ende-zu-Ende-Verschlüsselung. Wir speichern Ihre E-Mails verschlüsselt mit Schlüsseln, die nur Sie besitzen.",
    invite_discount_line:
      "Registrieren Sie sich jetzt und erhalten Sie {{ percent }} % Rabatt auf Ihren ersten Tarif.",
    invite_benefits_heading: "Das erhalten Sie",
    invite_benefit_zero_access:
      "Zero-access, Ende-zu-Ende-verschlüsselte E-Mail",
    invite_benefit_no_ads: "Keine Werbung, kein Tracking",
    invite_benefit_open_source: "Open Source, jeder kann den Code prüfen",
    invite_cta_create_account: "{{ percent }}% Rabatt sichern",
    invite_cta_sign_in: "Schon ein Konto? Anmelden",
    invite_not_found_title: "Dieser Einladungslink ist nicht verfügbar",
    invite_not_found_body:
      "Die Einladung ist möglicherweise abgelaufen, oder der Link ist falsch. Sie können trotzdem ein kostenloses Aster Mail-Konto erstellen.",
    invite_not_found_cta_register: "Konto erstellen",
    invite_not_found_cta_sign_in: "Anmelden",
    family_join_invalid_title: "Diese Einladung ist nicht verfügbar",
    family_join_terms_prefix: "Mit dem Beitritt akzeptieren Sie unsere",
    family_join_terms_link: "Nutzungsbedingungen",
    family_join_terms_and: "und",
    family_join_privacy_link: "Datenschutzrichtlinie",
    family_plan_grace:
      "Dieser Tarif befindet sich in einer Übergangsfrist und endet am {{date}}.",
    family_storage_edit: "Speicher bearbeiten",
    family_storage_save: "Speichern",
    family_seats_used: "{{used}} von {{max}} Plätzen belegt",
    plan_type_individual: "Einzelperson",
    plan_type_family: "Familie",
    family_duo_tagline: "2 Mitglieder - Paare & Partner",
    family_plan_tagline: "Bis zu 6 Mitglieder",
    family_shared_aliases: "Gemeinsame Familien-Aliase",
    family_feat_members_2: "2 Mitglieder, getrennte Konten",
    family_feat_members_6: "Bis zu 6 Mitglieder, getrennte Konten",
    family_feat_everything_nova: "Alles aus Nova, für jedes Mitglied",
    family_feat_everything_supernova: "Alles aus Supernova, für jedes Mitglied",
    family_feat_pool_1tb:
      "1 TB gemeinsamer Speicher, privat pro Mitglied zugeteilt",
    family_feat_pool_3tb:
      "3 TB gemeinsamer Speicher, privat pro Mitglied zugeteilt",
    family_feat_invite: "Einladung per Link oder E-Mail",
    family_feat_domain_sharing: "Domain-Freigabe für alle Mitglieder",
    family_feat_security_policies: "Sicherheitsrichtlinien (2FA-Pflicht)",
    family_feat_admin_transfer: "Übertragung der Administratorrolle",
    family_feat_org_groups: "Gruppen und Verteilerlisten",
    family_feat_activity_log: "Aktivitätsprotokoll und Audit-Trail",
    family_feat_org_filters: "Organisationsweite E-Mail-Filter",
    family_feat_retention: "Richtlinien zur Datenaufbewahrung",
    family_feat_storage_controls: "Speicherkontrolle pro Mitglied",
    family_admin_controls: "Admin-Speichersteuerung pro Mitglied",
    family_tab_overview: "Übersicht",
    family_tab_members: "Mitglieder",
    family_tab_groups: "Gruppen",
    family_tab_activity: "Aktivität",
    family_tab_filters: "Filter",
    family_tab_domains: "Domains",
    family_tab_security: "Sicherheit",
    family_tab_retention: "Aufbewahrung",
    family_groups_empty: "Noch keine Gruppen.",
    family_groups_create: "Erstellen",
    family_groups_name_placeholder: "Gruppenname",
    family_groups_email_prefix_placeholder: "E-Mail-Präfix (optional)",
    family_groups_no_members: "Noch keine Mitglieder.",
    family_groups_add_member: "Mitglied hinzufügen",
    family_groups_created: "Gruppe erstellt",
    family_groups_deleted: "Gruppe gelöscht",
    family_groups_member_added: "Mitglied hinzugefügt",
    family_groups_member_removed: "Mitglied entfernt",
    family_groups_load_failed:
      "Gruppen konnten nicht geladen werden. Versuchen Sie es erneut.",
    family_groups_create_failed:
      "Die Gruppe konnte nicht erstellt werden. Versuchen Sie es erneut.",
    family_groups_delete_failed:
      "Die Gruppe konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    family_activity_events: "{{count}} Ereignisse",
    family_activity_events_plural: "{{count}} Ereignisse",
    family_activity_all_events: "Alle Ereignisse",
    family_activity_empty: "Noch keine Aktivität.",
    family_activity_load_more: "Mehr laden",
    family_activity_load_failed:
      "Aktivität konnte nicht geladen werden. Versuchen Sie es erneut.",
    family_filters_subtitle:
      "Filter gelten für die Posteingänge aller Familienmitglieder.",
    family_filters_new: "Neuer Filter",
    family_filters_name_placeholder: "Filtername",
    family_filters_value_placeholder: "Wert (Domain, E-Mail, Stichwort)",
    family_filters_field_from: "Absender (von)",
    family_filters_field_to: "Empfänger (an)",
    family_filters_field_domain: "Domain",
    family_filters_field_subject: "Betreff",
    family_filters_action_trash: "In den Papierkorb verschieben",
    family_filters_action_block: "Blockieren",
    family_filters_action_archive: "Archivieren",
    family_filters_action_mark_read: "Als gelesen markieren",
    family_filters_create: "Filter erstellen",
    family_filters_empty: "Noch keine Organisationsfilter.",
    family_filters_created: "Filter erstellt",
    family_filters_deleted: "Filter gelöscht",
    family_filters_load_failed:
      "Filter konnten nicht geladen werden. Versuchen Sie es erneut.",
    family_filters_create_failed:
      "Der Filter konnte nicht erstellt werden. Versuchen Sie es erneut.",
    family_domains_subtitle:
      "Teilen Sie eigene Domains, damit Familienmitglieder darauf Aliase erstellen können.",
    family_domains_empty:
      "Keine eigenen Domains gefunden. Mitglieder können Domains in den Einstellungen für Aliase & Domains hinzufügen.",
    family_domains_share: "Teilen",
    family_domains_shared: "Domain geteilt",
    family_domains_share_failed:
      "Die Domain konnte nicht geteilt werden. Versuchen Sie es erneut.",
    family_domains_load_failed:
      "Domains konnten nicht geladen werden. Versuchen Sie es erneut.",
    family_domains_select_member: "Mitglied auswählen...",
    family_security_require_2fa: "2FA erforderlich",
    family_security_require_2fa_hint:
      "Alle Mitglieder müssen 2FA aktivieren, um auf ihre Konten zuzugreifen",
    family_security_allow_imap: "IMAP/SMTP-Zugriff erlauben",
    family_security_allow_imap_hint:
      "Mitglieder können über Aster Bridge E-Mail-Clients von Drittanbietern verbinden",
    family_security_block_forwarding: "Externe Weiterleitung blockieren",
    family_security_block_forwarding_hint:
      "Verhindert, dass Mitglieder Mails automatisch außerhalb der Familie weiterleiten",
    family_security_grace_label: "Übergangsfrist für neue Mitglieder",
    family_security_grace_hint:
      "Tage, bevor 2FA nach dem Beitritt erzwungen wird",
    family_security_max_sessions: "Maximale aktive Sitzungen pro Mitglied",
    family_security_max_sessions_hint:
      "Begrenzt gleichzeitige Geräte-Anmeldungen. Leer lassen für kein Limit.",
    family_security_session_timeout: "Automatische Abmeldung nach",
    family_security_session_timeout_hint:
      "Meldet Mitglieder nach N Stunden Inaktivität ab.",
    family_security_save: "Sicherheitsrichtlinie speichern",
    family_security_saved: "Sicherheitsrichtlinie gespeichert",
    family_security_save_failed:
      "Die Sicherheitsrichtlinie konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    family_security_load_failed:
      "Sicherheitseinstellungen konnten nicht geladen werden. Versuchen Sie es erneut.",
    family_security_compliance: "Mitglieder-Compliance",
    family_security_warning_2fa:
      "{{count}} Mitglieder haben die Zwei-Faktor-Authentifizierung nicht aktiviert",
    family_security_warning_2fa_plural:
      "{{count}} Mitglieder haben 2FA nicht aktiviert",
    family_retention_subtitle:
      "Alte Nachrichten nach einer festgelegten Anzahl von Tagen automatisch löschen. Leer lassen, um sie dauerhaft zu behalten.",
    family_retention_trash: "Papierkorb",
    family_retention_trash_hint: "Mails im Papierkorb automatisch löschen",
    family_retention_spam: "Spam",
    family_retention_spam_hint: "Spam automatisch löschen (Standard 30 Tage)",
    family_retention_sent: "Gesendet",
    family_retention_sent_hint: "Gesendete Mails automatisch löschen",
    family_retention_all_mail: "Alle Nachrichten",
    family_retention_all_mail_hint: "Hartes Limit für alle Nachrichten",
    family_retention_enforce: "Für alle Mitglieder erzwingen",
    family_retention_enforce_hint:
      "Diese Richtlinien auf jedes Konto in dieser Familie anwenden",
    family_retention_save: "Aufbewahrungsrichtlinie speichern",
    family_retention_saved: "Aufbewahrungsrichtlinie gespeichert",
    family_retention_save_failed:
      "Die Aufbewahrungsrichtlinie konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    family_retention_load_failed:
      "Aufbewahrungseinstellungen konnten nicht geladen werden. Versuchen Sie es erneut.",
    family_per_member: "Pro Mitglied",
    family_seat_upgrade_msg:
      "Alle {{count}} Plätze belegt. Wechseln Sie zum Familientarif für bis zu 6 Mitglieder.",
    family_billing_section: "Abrechnung",
    family_billing_empty: "Noch kein Abrechnungsverlauf.",
    family_billing_view_all: "Gesamte Abrechnung anzeigen",
    family_setting_up: "Ihr Familientarif wird eingerichtet...",
    family_storage_updated: "Speicher aktualisiert",
    family_plan_billing_notice:
      "Sie nutzen den Tarif {{plan_name}}. Verwalten Sie Mitglieder, Speicher und Einstellungen im Tab Familie.",
    go_to_family_settings: "Zu den Familieneinstellungen",
    category_advanced_aliases: "Erweiterte Aliase",
    feature_extra_alias_domains: "Zusätzliche Alias-Domains",
    feature_alias_sender_pinning: "Absender-Bindung",
    feature_per_alias_rules: "Regeln pro Alias (blockieren & filtern)",
    feature_alias_stats_restore: "Alias-Statistiken & Wiederherstellung",
    feature_soft_delete_restore: "Soft-Delete & Wiederherstellung",
    feature_alias_directory: "Verzeichnis-Autoerstellung",
    feature_instant_alias_delete: "Sofortiges Löschen von Aliassen",
    feature_reverse_alias: "Aus Alias antworten",
    first_addon_discount_applied:
      "Ihre ersten {{months}} Monate sind {{percent}} % günstiger",
    first_addon_discount_applied_singular:
      "Ihr erster Monat ist {{percent}} % günstiger",
    credits_will_be_applied:
      "{{amount}} Guthaben wird beim Bezahlvorgang angerechnet",
    minimize_sidebar: "Seitenleiste minimieren",
    minimize_sidebar_description:
      "Klappt die Seitenleiste auf Symbole zusammen, um Platz zu sparen",
    create_alias_display_name_label: "Anzeigename (optional)",
    create_alias_display_name_placeholder: "Wird als Absendername angezeigt",
    create_alias_note_label: "Notiz (optional)",
    create_alias_note_placeholder: "Nur Sie können dies sehen",
    alias_availability_on_save:
      "Die Verfügbarkeit wird beim Speichern geprüft.",
    alias_decrypt_failed_title:
      "Dieser Alias konnte nicht entschlüsselt werden",
    alias_decrypt_failed_hint:
      "Die Details sind auf diesem Gerät nicht verfügbar. Melden Sie sich erneut an oder stellen Sie Ihre Schlüssel wieder her, um das Problem zu beheben.",
    alias_orphaned_title: "Dieser Alias empfängt weiterhin E-Mails",
    alias_orphaned_hint:
      "Seine Bezeichnung wurde mit Ihrem vorherigen Passwort verschlüsselt, daher kann dieses Gerät sie nicht lesen. Wenn Sie die Adresse noch wissen, können Sie die Bezeichnung wiederherstellen. E-Mails an diese Adresse kommen weiterhin an, und die vollständige Adresse steht in der Kopfzeile jeder Nachricht, die darüber zugestellt wird.",
    alias_restore_action: "Alias wiederherstellen",
    alias_restore_prompt:
      "Geben Sie die Adresse ein. Aster gleicht sie mit diesem Alias ab, bevor die Bezeichnung wiederhergestellt wird.",
    alias_restore_placeholder: "Adresse",
    alias_restore_confirm: "Wiederherstellen",
    alias_restore_mismatch:
      "Diese Adresse passt nicht zu diesem Alias. Sehen Sie in der Kopfzeile einer zugestellten Nachricht nach.",
    alias_restore_failed:
      "Der Alias konnte nicht wiederhergestellt werden. Versuchen Sie es erneut.",
    recently_deleted_load_failed:
      "Ihre kürzlich gelöschten Aliase konnten nicht geladen werden. Versuchen Sie es erneut.",
    ghost_aliases_info:
      "Ghost-Aliase sind temporär und laufen automatisch ab, sodass Sie sie nicht aufräumen müssen. Nutzen Sie sie für einmalige Anmeldungen oder überall dort, wo Sie keine dauerhafte Adresse möchten.",
    recently_deleted_aliases_title: "Kürzlich gelöscht",
    recently_deleted_aliases_description:
      "Stellen Sie einen Alias wieder her, den Sie gelöscht haben. Gelöschte Aliase werden für begrenzte Zeit aufbewahrt.",
    recently_deleted_aliases_empty: "Keine kürzlich gelöschten Aliase",
    alias_deleted_at: "Gelöscht {{ date }}",
    restore_alias_action: "Wiederherstellen",
    alias_restored: "Alias wiederhergestellt",
    failed_restore_alias:
      "Dieser Alias konnte nicht wiederhergestellt werden. Versuchen Sie es erneut.",
    recently_deleted_empty_trash: "Papierkorb leeren",
    delete_alias_permanently_action: "Endgültig löschen",
    purge_alias_confirm_title: "Alias endgültig löschen?",
    purge_alias_confirm_message:
      "{{ address }} endgültig löschen? Dies kann nicht rückgängig gemacht werden. Die Adresse bleibt für Ihr Konto reserviert, sodass niemand sonst sie jemals beanspruchen kann.",
    alias_purged: "Alias endgültig gelöscht",
    failed_purge_alias:
      "Dieser Alias konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    empty_trash_confirm_title: "Zuletzt gelöschte leeren?",
    empty_trash_confirm_message:
      "Alle {{ count }} Aliase in „Zuletzt gelöscht“ endgültig löschen? Dies kann nicht rückgängig gemacht werden. Die Adressen bleiben für Ihr Konto reserviert, sodass niemand sonst sie beanspruchen kann.",
    empty_trash_confirm_message_one:
      "{{ count }} Alias in „Zuletzt gelöscht“ endgültig löschen? Dies kann nicht rückgängig gemacht werden. Die Adresse bleibt für Ihr Konto reserviert, sodass niemand sonst sie beanspruchen kann.",
    trash_emptied: "Zuletzt gelöschte geleert",
    failed_empty_trash:
      "„Zuletzt gelöscht“ konnte nicht geleert werden. Versuchen Sie es erneut.",
    recently_deleted_directories_title: "Zuletzt gelöscht",
    recently_deleted_directories_description:
      "Stellen Sie ein gelöschtes Verzeichnis wieder her. Gelöschte Verzeichnisse empfangen keine neuen E-Mails, bis sie wiederhergestellt werden.",
    directory_restored: "Verzeichnis wiederhergestellt",
    failed_restore_directory:
      "Dieses Verzeichnis konnte nicht wiederhergestellt werden. Versuchen Sie es erneut.",
    purge_directory_confirm_title: "Verzeichnis endgültig löschen?",
    purge_directory_confirm_message:
      "{{ key }}@{{ domain }} endgültig löschen? Das kann nicht rückgängig gemacht werden. Das Verzeichnis bleibt für Ihr Konto reserviert, sodass niemand sonst es je beanspruchen kann.",
    directory_purged: "Verzeichnis endgültig gelöscht",
    failed_purge_directory:
      "Dieses Verzeichnis konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    empty_directory_trash_confirm_message:
      "Alle {{ count }} Verzeichnisse in „Zuletzt gelöscht“ endgültig löschen? Das kann nicht rückgängig gemacht werden. Die Verzeichnisse bleiben für Ihr Konto reserviert, sodass niemand sonst sie beanspruchen kann.",
    empty_directory_trash_confirm_message_one:
      "{{ count }} Verzeichnis in „Zuletzt gelöscht“ endgültig löschen? Das kann nicht rückgängig gemacht werden. Das Verzeichnis bleibt für Ihr Konto reserviert, sodass niemand sonst es beanspruchen kann.",
    alias_stats_title: "Statistik",
    alias_stats_received: "{{ count }} empfangen",
    alias_stats_forwarded: "{{ count }} weitergeleitet",
    alias_stats_blocked: "{{ count }} blockiert",
    alias_stats_replied: "{{ count }} beantwortet",
    alias_stats_created: "Erstellt am {{ date }}",
    alias_generate_random: "Zufälligen Alias generieren",
    alias_pin: "Alias anheften",
    alias_unpin: "Alias lösen",
    alias_pinned_toast: "Alias angeheftet",
    alias_unpinned_toast: "Alias gelöst",
    alias_advanced: "Erweitert",
    alias_advanced_hide: "Erweitert ausblenden",
    alias_advanced_show: "Erweiterte Einstellungen",
    alias_details_title: "Details",
    alias_display_name_label: "Anzeigename",
    alias_note_label: "Notiz",
    alias_details_description:
      "Benennen Sie diesen Alias und notieren Sie, wo Sie ihn nutzen.",
    alias_display_name_desc:
      "Wird als Absendername angezeigt, wenn Sie von diesem Alias schreiben.",
    alias_note_desc: "Eine private Notiz, wofür dieser Alias gedacht ist.",
    alias_websites_desc:
      "Websites, bei denen Sie sich mit diesem Alias angemeldet haben.",
    alias_watch_label: "Vor unerwarteten Absendern warnen",
    alias_watch_desc:
      "Zeigt einen Hinweis, wenn ein Absender nicht zu den Websites oben passt. Am besten für einen Alias, den Sie nur für wenige Websites verwenden.",
    alias_stats_description: "Wie viel Post dieser Alias verarbeitet hat.",
    alias_usage_used_of: "{{ used }} von {{ max }} Aliassen belegt",
    domain_usage_used_of: "{{ used }} von {{ max }} Domains belegt",
    directory_usage_used_of: "{{ used }} von {{ max }} Verzeichnissen belegt",
    alias_directory_name_label: "Verzeichnisname",
    alias_format_characters: "Buchstaben und Zahlen",
    alias_usage_unlock: "Unbegrenzt holen",
    alias_usage_nudge:
      "Bezahlte Tarife enthalten unbegrenzte Aliasse, eigene Domains, Alias-Regeln und Absender-Bindung.",
    alias_sender_pin_mode_label: "Modus",
    alias_feature_locked_stats:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um die Aktivität dieses Alias zu sehen.",
    alias_feature_locked_delivery_log:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um blockierte E-Mails zu sehen.",
    alias_paid_badge: "Bezahlt",
    alias_field_display_name_label: "Anzeigename",
    alias_field_note_label: "Notiz",
    alias_field_websites_label: "Websites",
    alias_sender_pinning_title: "Absender-Bindung",
    alias_sender_pinning_info:
      "Legen Sie fest, wer E-Mails an diesen Alias senden darf. Mit Aus kann jeder Sie erreichen. An ersten Absender binden akzeptiert nur E-Mails von der Person, die diesem Alias zuerst schreibt, was sich für einmalige Anmeldungen eignet. Erlaubnisliste akzeptiert nur E-Mails von Personen, die Sie hinzufügen.",
    alias_sender_pinning_description:
      "Steuere, welche Absender diesen Alias erreichen dürfen.",
    alias_sender_pin_mode_off: "Aus",
    alias_sender_pin_mode_off_hint: "Mails von allen akzeptieren.",
    alias_sender_pin_mode_lock_first: "An ersten Absender binden",
    alias_sender_pin_mode_lock_first_hint:
      "Nachdem der erste Absender an diesen Alias geschrieben hat, wird nur noch dieser Absender akzeptiert.",
    alias_sender_pin_mode_allowlist: "Erlaubnisliste",
    alias_sender_pin_mode_allowlist_hint:
      "Nur die unten hinzugefügten Absender werden akzeptiert.",
    alias_sender_add: "Absender hinzufügen",
    alias_sender_add_from_contacts: "Aus Kontakten hinzufügen",
    alias_sender_pick_title: "Absender aus Kontakten hinzufügen",
    alias_sender_pick_description:
      "Wähle aus, wer an diese Adresse senden darf. Jeder ausgewählte Kontakt kommt auf die Erlaubnisliste und lässt sich jederzeit wieder entfernen.",
    alias_sender_pick_select_all: "Alle auswählen",
    alias_sender_pick_selected: "{{count}} ausgewählt",
    alias_sender_pick_selected_one: "{{count}} ausgewählt",
    alias_sender_pick_already_added: "Bereits hinzugefügt",
    alias_sender_pick_blocked: "Blockiert",
    alias_sender_pick_no_contacts_title: "Keine Kontakte mit E-Mail-Adresse",
    alias_sender_pick_no_contacts_description:
      "Kontakte, die du mit einer E-Mail-Adresse speicherst, erscheinen hier.",
    alias_sender_pick_all_added:
      "Alle deine Kontakte stehen bereits auf dieser Liste.",
    alias_sender_pick_limit:
      "Du kannst bis zu {{count}} Absender auf einmal hinzufügen.",
    alias_sender_pick_submit: "Absender hinzufügen",
    alias_sender_pick_submit_count: "{{count}} Absender hinzufügen",
    alias_sender_pick_submit_count_one: "{{count}} Absender hinzufügen",
    alias_sender_pick_added: "{{count}} Absender hinzugefügt",
    alias_sender_pick_added_one: "{{count}} Absender hinzugefügt",
    alias_sender_pick_partial:
      "{{added}} von {{total}} Absendern hinzugefügt. Der Rest bleibt ausgewählt, damit du es erneut versuchen kannst.",
    alias_sender_pick_address_count: "{{count}} Adressen",
    alias_sender_pick_address_count_one: "{{count}} Adresse",
    alias_sender_email_placeholder: "absender@beispiel.de",
    alias_sender_list_empty: "Noch keine gebundenen Absender.",
    alias_sender_unknown: "Gebundener Absender",
    alias_sender_added: "Absender hinzugefügt",
    alias_sender_removed: "Absender entfernt",
    alias_sender_add_failed:
      "Dieser Absender konnte nicht hinzugefügt werden. Versuchen Sie es erneut.",
    alias_sender_invalid: "Geben Sie eine gültige E-Mail-Adresse ein.",
    alias_pin_mode_updated: "Absender-Bindung aktualisiert",
    alias_toggle_failed:
      "Der Alias konnte nicht aktualisiert werden. Versuchen Sie es erneut.",
    alias_enabled_toast: "Alias aktiviert",
    alias_disabled_toast: "Alias deaktiviert",
    alias_delete_failed:
      "Der Alias konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    domain_address_delete_failed:
      "Die Adresse konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    domain_delete_failed:
      "Die Domain konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    aliases_load_failed:
      "Ihre Aliase konnten nicht geladen werden. Versuchen Sie es erneut.",
    alias_rules_title: "Regeln",
    alias_rules_info:
      "Regeln verarbeiten E-Mails, bevor sie Ihren Posteingang erreichen. Je nach Absender oder Betreff kann eine Regel eine Nachricht blockieren, in den Papierkorb verschieben oder mit einem Label versehen.",
    alias_rules_description:
      "Führt Aktionen für eingehende E-Mails aus, die Ihren Bedingungen entsprechen.",
    alias_rules_empty: "Noch keine Regeln.",
    alias_rule_add: "Regel hinzufügen",
    alias_rule_save: "Regel speichern",
    alias_rule_added: "Regel hinzugefügt",
    alias_rule_removed: "Regel entfernt",
    alias_rule_updated: "Regel aktualisiert",
    alias_rule_save_failed:
      "Diese Regel konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    alias_rule_when: "Wenn",
    alias_rule_then: "Dann",
    alias_rule_add_condition: "Bedingung hinzufügen",
    alias_rule_field_all: "Beliebiges Feld",
    alias_rule_field_from: "Von",
    alias_rule_field_to: "An",
    alias_rule_field_subject: "Betreff",
    alias_rule_op_contains: "enthält",
    alias_rule_op_equals: "ist gleich",
    alias_rule_op_starts_with: "beginnt mit",
    alias_rule_op_ends_with: "endet mit",
    alias_rule_op_matches_regex: "entspricht Regex",
    alias_rule_value_placeholder: "Wert",
    alias_rule_action_block: "Blockieren",
    alias_rule_action_to_trash: "In den Papierkorb verschieben",
    alias_rule_action_label: "Label anwenden",
    alias_rule_action_banner: "Banner anzeigen",
    alias_rule_action_subject_mask: "Betreff maskieren",
    alias_rule_action_auto_reply: "Automatische Antwort",
    alias_rule_action_label_placeholder: "Label",
    alias_rule_action_banner_placeholder: "Bannertext",
    alias_rule_action_subject_mask_placeholder: "Ersatzbetreff",
    alias_rule_action_auto_reply_placeholder:
      "Nachricht für automatische Antwort",
    alias_rule_needs_action: "Wählen Sie mindestens eine Aktion.",
    alias_contacts_title: "Reverse-Kontakte",
    alias_contacts_info:
      "Um jemandem von diesem Alias aus zu schreiben, fügen Sie die Person hier hinzu. Sie sieht Ihren Alias als Absender, sodass Ihre echte Adresse privat bleibt. Sie können einzelne Kontakte blockieren, ohne die übrigen zu beeinflussen.",
    alias_contacts_description:
      "Verfolge Absender über einen Reverse-Alias pro Kontakt und blockiere sie einzeln.",
    alias_contacts_empty: "Noch keine Kontakte.",
    alias_contact_add: "Kontakt hinzufügen",
    alias_contact_email_placeholder: "kontakt@beispiel.de",
    alias_contact_unknown: "Kontakt",
    alias_contact_added: "Kontakt hinzugefügt",
    alias_contact_removed: "Kontakt entfernt",
    alias_contact_add_failed:
      "Dieser Kontakt konnte nicht hinzugefügt werden. Versuchen Sie es erneut.",
    alias_contact_block: "Blockieren",
    alias_contact_unblock: "Entsperren",
    alias_contact_blocked: "Blockiert",
    alias_delivery_log_title: "Protokoll blockierter Mails",
    alias_delivery_log_info:
      "E-Mails, die blockiert wurden, bevor sie Ihren Posteingang erreichten. Einträge werden 30 Tage aufbewahrt.",
    alias_delivery_log_empty:
      "Keine blockierten E-Mails in den letzten 30 Tagen.",
    alias_delivery_log_reason_sender_pin: "Durch Absenderfilter blockiert",
    alias_delivery_log_reason_alias_rule: "Durch Regel verworfen",
    alias_delivery_log_reason_alias_disabled: "Alias war deaktiviert",
    alias_delivery_log_reason_unknown: "Blockiert",
    alias_delivery_log_from: "Von {{sender}}",
    alias_delivery_title: "Zustellung",
    alias_delivery_folder: "Zustellen an",
    alias_delivery_folder_desc:
      "E-Mails an diesen Alias landen in dem Ordner, den Sie auswählen. Standard ist der Posteingang.",
    alias_delivery_folder_info:
      "E-Mails an diesen Alias landen ohne Regel im gewählten Ordner. Wenn eine Regel auf die Nachricht zutrifft, hat der Ordner der Regel Vorrang.",
    alias_delivery_folder_error:
      "Diese Einstellung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    alias_delivery_folder_missing: "Gelöschter Ordner",
    alias_delivery_label: "Label",
    alias_delivery_label_desc:
      "Jeder Nachricht an diesen Alias ein Label zuweisen.",
    alias_delivery_label_info:
      "E-Mails an diesen Alias werden automatisch mit einem Label versehen, ganz ohne Regel. Das Label wird angewendet, egal wo die Nachricht landet.",
    alias_delivery_label_none: "Kein Label",
    alias_delivery_label_missing: "Gelöschtes Label",
    alias_apply_existing: "Auf vorhandene E-Mails anwenden",
    alias_apply_existing_desc:
      "Sortieren Sie E-Mails, die dieser Alias bereits erhalten hat, in den gewählten Ordner und das gewählte Label ein.",
    alias_apply_existing_cancel: "Stoppen",
    alias_apply_existing_started:
      "Ihre Zustelleinstellungen werden auf vorhandene E-Mails angewendet. Der Vorgang läuft im Hintergrund.",
    alias_apply_existing_failed:
      "Das Anwenden dieser Einstellungen konnte nicht gestartet werden. Versuchen Sie es erneut.",
    alias_apply_existing_cancel_failed:
      "Dieser Vorgang konnte nicht gestoppt werden. Versuchen Sie es erneut.",
    alias_apply_existing_queued: "In Warteschlange ...",
    alias_apply_existing_progress:
      "Wird angewendet: {{scanned}} geprüft, {{applied}} aktualisiert",
    alias_apply_existing_progress_total:
      "Wird angewendet: {{scanned}} von {{total}} geprüft, {{applied}} aktualisiert",
    alias_apply_existing_done:
      "Fertig: {{scanned}} geprüft, {{applied}} aktualisiert",
    alias_apply_existing_canceled: "Gestoppt: {{applied}} aktualisiert",
    alias_apply_existing_error:
      "Diese Einstellungen konnten nicht auf vorhandene E-Mails angewendet werden. Versuchen Sie es erneut.",
    alias_apply_existing_unavailable:
      "E-Mails, die bereits in Ihrem Konto sind, können nicht in den Spam-Ordner verschoben werden.",
    alias_apply_existing_confirm_folder_label:
      "E-Mails, die dieser Alias bereits erhalten hat, werden nach {{folder}} verschoben und erhalten das Label {{label}}. E-Mails im Papierkorb und im Spam bleiben, wo sie sind.",
    alias_apply_existing_confirm_folder:
      "E-Mails, die dieser Alias bereits erhalten hat, werden nach {{folder}} verschoben. E-Mails im Papierkorb und im Spam bleiben, wo sie sind.",
    alias_apply_existing_confirm_label:
      "E-Mails, die dieser Alias bereits erhalten hat, erhalten das Label {{label}}. E-Mails im Papierkorb und im Spam bleiben, wo sie sind.",
    alias_delivery_label_error:
      "Diese Einstellung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    alias_delivery_rule_note:
      'Die Regel "{{ rule }}" verschiebt E-Mails dieses Alias bereits nach {{ target }}.',
    alias_delivery_rule_conflict:
      'Die Regel "{{ rule }}" verschiebt E-Mails dieses Alias nach {{ rule_target }}, sie landen also nicht in {{ target }}.',
    alias_delivery_label_rule_note:
      'Die Regel "{{ rule }}" versieht E-Mails dieses Alias bereits mit {{ target }}.',
    alias_delivery_label_rule_conflict:
      'Die Regel "{{ rule }}" versieht E-Mails dieses Alias mit {{ rule_target }}, nicht mit {{ target }}.',
    alias_relay_title: "Zustellung",
    alias_relay_description:
      "Wählen Sie, wie Mails an diesen Alias zugestellt werden.",
    alias_relay_mode_native: "Nativ",
    alias_relay_mode_native_hint:
      "E-Mails bleiben in Ihrem verschlüsselten Aster-Postfach.",
    alias_relay_mode_relay: "Relay",
    alias_relay_mode_relay_hint:
      "Leiten Sie E-Mails an eine externe Adresse weiter, die Sie kontrollieren.",
    alias_relay_not_private_warning:
      "Das Weiterleiten an eine externe Adresse ist nicht Ende-zu-Ende-privat. Der Zielanbieter kann weitergeleitete E-Mails lesen.",
    alias_relay_destinations_title: "Weiterleiten an",
    alias_relay_destination_empty: "Noch keine Ziele.",
    alias_relay_destination_unknown: "Ziel",
    alias_relay_destination_placeholder: "sie@extern.de",
    alias_relay_destination_add: "Ziel hinzufügen",
    alias_relay_destination_added: "Ziel hinzugefügt",
    alias_relay_destination_removed: "Ziel entfernt",
    alias_relay_destination_add_failed:
      "Dieses Ziel konnte nicht hinzugefügt werden. Versuchen Sie es erneut.",
    alias_relay_pgp_key: "Öffentlicher PGP-Schlüssel (optional)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Tracker entfernen",
    alias_relay_keep_copy: "Eine Kopie in diesem Postfach behalten",
    alias_relay_mode_updated: "Zustellungsmodus aktualisiert",
    alias_directories_title: "Verzeichnisse",
    alias_directories_info:
      "Wählen Sie ein Stichwort, und E-Mails an irgendetwas.stichwort@{{domain}} erstellen automatisch einen neuen Alias, ohne dass Sie die App öffnen müssen. So melden Sie sich bei Diensten an, ohne sich jedes Mal eine neue Adresse auszudenken.",
    alias_directories_description:
      "E-Mails an irgendetwas.<key>@{{domain}} erstellen automatisch einen Alias für Sie.",
    alias_directories_empty: "Noch keine Verzeichnisse.",
    alias_directory_key_label: "Verzeichnis-Schlüssel",
    alias_directory_key_placeholder: "einkaufen",
    alias_directory_create: "Verzeichnis erstellen",
    alias_directory_created: "Verzeichnis erstellt",
    alias_directory_available: "Dieses Verzeichnis ist verfügbar.",
    alias_directory_not_available: "Dieses Verzeichnis ist bereits vergeben.",
    alias_directory_removed: "Verzeichnis entfernt",
    alias_directory_separator_hint:
      "Ein Punkt, Schrägstrich, Pluszeichen oder Rautezeichen funktioniert vor dem Verzeichnisnamen.",
    alias_bulk_enabled: "Ausgewählte Aliase sind aktiviert.",
    alias_bulk_disabled: "Ausgewählte Aliase sind deaktiviert.",
    alias_bulk_update_partial_failed:
      "{{count}} von {{total}} Aliassen wurden nicht aktualisiert.",
    alias_bulk_update_partial_failed_one:
      "{{count}} von {{total}} Aliassen wurde nicht aktualisiert.",
    alias_bulk_delete_partial_failed:
      "{{count}} von {{total}} Aliassen wurden nicht gelöscht. Sie können einen Alias 30 Tage nach der Erstellung löschen.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} von {{total}} Aliassen wurde nicht gelöscht. Sie können einen Alias 30 Tage nach der Erstellung löschen.",
    alias_directory_create_failed:
      "Dieses Verzeichnis konnte nicht erstellt werden. Versuchen Sie es erneut.",
    alias_directory_auto_create: "Aliase automatisch erstellen",
    alias_directory_pattern_hint:
      "Senden Sie an irgendetwas.{{ key }}@{{ domain }}, um einen neuen Alias zu erstellen.",
    alias_directory_color: "Farbe",
    alias_directory_updated: "Verzeichnis aktualisiert",
    alias_feature_locked_directories:
      "Jede Adresse in einem Verzeichnis wird zum Alias, sobald sie zum ersten Mal E-Mails empfängt.",
    alias_feature_locked_rules:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um Alias-Regeln zu nutzen.",
    alias_feature_locked_relay:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um externes Relay zu nutzen.",
    alias_feature_locked_contacts:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um Reverse-Alias-Kontakte zu nutzen.",
    alias_feature_locked_sender_pinning:
      "Führen Sie ein Upgrade Ihres Tarifs durch, um die Absender-Bindung zu nutzen.",
    requires_plan: "Erfordert {{plan}}",
    alias_domain_group_extra: "Zusätzliche Domains",
    alias_domain_requires_plan:
      "Diese Domain ist ab dem {{plan}}-Tarif verfügbar.",
    alias_feature_locked_view_plans: "Tarife ansehen",
    alias_feature_locked_upgrade_plan: "Tarif upgraden",
    alias_feature_locked_upgrade_cta: "Upgraden",
    feature_requires_upgrade:
      "Diese Funktion erfordert ein erweitertes Abonnement.",
    alias_rule_cancel: "Abbrechen",
    alias_rule_close: "Regel-Editor schließen",
    alias_rule_field_label: "Feld",
    alias_rule_operator_label: "Bedingung",
    alias_rule_value_label: "Wert",
    alias_rule_new_title: "Neue Regel",
    alias_rule_edit_title: "Regel bearbeiten",
    alias_rule_save_changes: "Änderungen speichern",
    alias_rule_needs_condition: "Fügen Sie mindestens eine Bedingung hinzu.",
    alias_rule_match_all_emails: "Alle E-Mails abgleichen",
    alias_tab_aliases: "Aliase",
    alias_tab_domains: "Domains",
    alias_tab_directories: "Verzeichnisse",
    alias_tab_ghost: "Ghost-Aliase",
    alias_tab_sending: "Senden",
    sending_blocks_title: "Senden",
    sending_blocks_description:
      "Lege fest, welche Adressen E-Mails senden dürfen. Wenn du das Senden für eine Adresse deaktivierst, empfängt sie weiterhin E-Mails.",
    sending_blocks_search_placeholder: "Adressen suchen",
    sending_blocks_empty: "Du hast noch keine Aliasse oder Domain-Adressen.",
    sending_blocks_sending_allowed: "Senden erlaubt",
    sending_blocks_toggle_label: "Senden von {{ email }} erlauben",
    sending_blocks_update_failed:
      "Das Senden für diese Adresse konnte nicht aktualisiert werden. Versuche es erneut.",
    encryption_pq_heading: "Post-Quanten-Schutz",
    encryption_pq_detail:
      "Wenn beide Aster-Konten kompatible Schlüssel haben, kombiniert die App die klassische Schlüsselvereinbarung mit ML-KEM-768 und leitet mit HKDF-SHA-256 ein gemeinsames Geheimnis ab. Das hilft, Nachrichten vor künftigen Quantenangriffen zu schützen.",
    encryption_pq_compatibility:
      "Standard-OpenPGP bleibt für kompatible Empfänger außerhalb von Aster verfügbar. Post-Quanten-Schutz erfordert kompatible Empfängerschlüssel.",
    export_private_key_confirm:
      "Ich verstehe die Risiken und bewahre meinen privaten Schlüssel sicher auf.",
    ghost_aliases_send_explanation:
      "Erstelle unter Verfassen eine temporäre Absenderadresse, damit deine Hauptadresse privat bleibt.",
    ghost_aliases_receive_explanation:
      "Antworten und laufende Unterhaltungen sind erlaubt. Für reine Eingangs-E-Mails verwende stattdessen normale Aliasse.",
    ghost_aliases_policy_explanation:
      "Du bist für die Aliasse verantwortlich, die du erstellst. Aster kann Missbrauch untersuchen und Konten gemäß seinen Bedingungen einschränken.",
    sending_blocks_primary_always_enabled:
      "Das Senden ist für deine Hauptadresse immer aktiviert.",
    sending_blocks_primary_label: "Primäre Adresse",
    sending_blocks_all_disabled:
      "Das Senden ist für alle Adressen deaktiviert, daher kannst du keine E-Mails senden. Aktiviere das Senden für mindestens eine Adresse, um E-Mails zu senden.",
    alias_tab_preferences: "Einstellungen",
    alias_search_placeholder: "Aliase durchsuchen...",
    alias_filter_all: "Alle",
    alias_filter_enabled: "Aktiviert",
    alias_filter_disabled: "Deaktiviert",
    alias_filter_hidden: "Ausgeblendet",
    alias_sort_label: "Sortieren",
    alias_sort_newest: "Neueste zuerst",
    alias_sort_oldest: "Älteste zuerst",
    alias_sort_az: "Adresse A–Z",
    alias_sort_za: "Adresse Z–A",
    alias_sort_recent: "Zuletzt empfangen",
    alias_last_received: "Zuletzt empfangen {{time}}",
    alias_never_received: "Noch keine E-Mails empfangen",
    alias_bulk_edit: "Massenbearbeitung",
    alias_bulk_selected: "{{count}} ausgewählt",
    alias_bulk_enable: "Aktivieren",
    alias_bulk_disable: "Deaktivieren",
    alias_bulk_delete: "Löschen",
    alias_bulk_select_all: "Alle auswählen",
    alias_format_words: "Wörter",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Trennzeichen",
    alias_export_csv: "CSV exportieren",
    alias_export_title: "Aliase exportieren",
    alias_export_description:
      "Wählen Sie aus, was enthalten sein soll. Die Datei wird in Ihrem Browser erstellt und niemals an unsere Server gesendet.",
    alias_export_format_csv: "CSV (Tabelle)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Prüfen Sie, was Sie herunterladen.",
    alias_export_source_aliases: "Aliase",
    alias_export_source_domain_addresses: "Adressen eigener Domains",
    alias_export_source_directories: "Verzeichnisse",
    alias_export_source_ghost: "Ghost-Aliase",
    alias_export_source_count: "{{count}} Einträge",
    alias_export_source_count_one: "{{count}} Eintrag",
    alias_export_choose_columns: "Spalten wählen ({{count}} ausgewählt)",
    alias_export_hide_columns: "Spalten ausblenden",
    alias_export_include_label: "Einbeziehen",
    alias_export_columns_button: "Spalten",
    alias_export_format_label: "Dateiformat",
    alias_export_column_address: "Adresse",
    alias_export_column_display_name: "Anzeigename",
    alias_export_column_note: "Notiz",
    alias_export_column_websites: "Webseiten",
    alias_export_column_enabled: "Aktiviert",
    alias_export_column_created_at: "Erstellt",
    alias_export_column_directory: "Verzeichnis",
    alias_export_column_domain: "Domain",
    alias_export_column_auto_create: "Automatisch erstellen",
    alias_export_column_color: "Farbe",
    alias_export_column_expires_at: "Läuft ab",
    alias_export_warning_title: "Diese Datei ist nicht verschlüsselt",
    alias_export_warning_body:
      "Wer sie öffnet, kann jeden Alias, jede Notiz und jede Webseite darin lesen. Bewahren Sie sie in Ihrem Passwortmanager oder auf einem verschlüsselten Laufwerk auf.",
    alias_export_summary: "{{count}} Einträge in {{files}}.",
    alias_export_download: "Herunterladen",
    alias_export_incomplete:
      "Nur {{loaded}} von {{total}} Aliasen wurden geladen. Laden Sie Ihre Aliase neu und versuchen Sie es erneut, damit die Sicherung vollständig ist.",
    alias_export_undecryptable:
      "{{count}} Aliase konnten nicht entschlüsselt werden und sind nicht enthalten.",
    alias_export_undecryptable_one:
      "{{count}} Alias konnte nicht entschlüsselt werden und ist nicht enthalten.",
    alias_export_undecryptable_ghost:
      "{{count}} Ghost-Aliase konnten nicht entschlüsselt werden und sind nicht enthalten.",
    alias_export_undecryptable_ghost_one:
      "{{count}} Ghost-Alias konnte nicht entschlüsselt werden und ist nicht enthalten.",
    alias_export_load_failed:
      "Verzeichnisse oder Ghost-Aliase konnten nicht geladen werden.",
    alias_export_failed:
      "Ihre Aliase konnten nicht exportiert werden. Es wurde nichts heruntergeladen.",
    alias_import_csv: "Aliase importieren",
    alias_import_progress: "Importiere {{current}} von {{total}}...",
    alias_import_done: "{{count}} Aliase importiert.",
    alias_import_done_one: "{{count}} Alias importiert.",
    alias_import_skipped:
      "{{skipped}} übersprungen (nicht unterstützte Domain).",
    alias_import_title: "Aliase importieren",
    alias_import_drop_hint:
      "Legen Sie eine CSV-, Text- oder JSON-Datei hier ab oder wählen Sie eine Datei",
    alias_import_choose_file: "Datei auswählen",
    alias_import_preview_title: "Vorschau",
    alias_import_will_import: "Wird importiert",
    alias_import_already_exists: "Existiert bereits",
    alias_import_unsupported_domain: "Nicht unterstützte Domain",
    alias_import_skip_existing: "Vorhandene überspringen",
    alias_import_update_existing: "Erneut aktivieren, falls deaktiviert",
    alias_import_confirm: "{{count}} Aliase importieren",
    alias_import_confirm_one: "{{count}} Alias importieren",
    alias_import_summary_created: "{{count}} importiert",
    alias_import_summary_re_enabled: "{{count}} wieder aktiviert",
    alias_import_summary_skipped: "{{count}} existierten bereits",
    alias_import_summary_skipped_one: "{{count}} existierte bereits",
    alias_import_summary_invalid: "{{count}} ungültig",
    alias_import_summary_unselected: "{{count}} nicht ausgewählt",
    alias_import_summary_failed: "{{count}} fehlgeschlagen",
    alias_import_failed_hint:
      "Eine Adresse kann nicht importiert werden, wenn sie bereits verwendet wird, auch in einem anderen Aster Mail-Konto, wenn sie früher verwendet wurde oder wenn das Alias-Limit deines Tarifs erreicht ist.",
    alias_import_error_no_aliases:
      "In dieser Datei wurden keine importierbaren Aliase gefunden.",
    alias_import_protonpass_encrypted_error:
      "Dieser Proton Pass-Export ist verschlüsselt. Verwenden Sie in Proton Pass 'Ohne Verschlüsselung exportieren' und importieren Sie dann erneut.",
    alias_import_target_domain: "Importieren nach",
    alias_import_invalid: "Ungültig",
    alias_import_col_address: "Adresse",
    alias_import_col_status: "Status",
    alias_pref_section: "Einstellungen",
    alias_pref_default_domain: "Standard-Domain",
    alias_pref_default_domain_desc:
      "Domain, die beim Erstellen neuer Aliase verwendet wird.",
    alias_pref_sender_format: "Anzeigeformat des Absenders",
    alias_pref_sender_format_desc:
      "Wie Absendernamen erscheinen, wenn E-Mails an Ihren Alias weitergeleitet werden.",
    alias_pref_sender_via: "Name via E-Mail",
    alias_pref_sender_at: "Name - E-Mail bei Domain",
    alias_pref_readable_reverse: "Absender in Reverse-Aliasen einbeziehen",
    alias_pref_readable_reverse_desc:
      "Neue Reverse-Aliase verwenden die Adresse des Absenders, sodass Sie auf einen Blick erkennen, wer Ihnen schreibt.",
    alias_pref_always_expand: "Alias-Details immer anzeigen",
    alias_pref_always_expand_desc:
      "Zeigt das vollständige Alias-Einstellungsfeld standardmäßig an, anstatt es hinter dem Zahnradsymbol zu verbergen.",
    alias_pref_unsubscribe_action: "Aktion der Abmelden-Schaltfläche",
    alias_pref_unsubscribe_action_desc:
      "Was passiert, wenn Sie in einer weitergeleiteten E-Mail auf die Abmelden-Schaltfläche klicken.",
    alias_pref_unsubscribe_preserve: "Ursprüngliche Richtlinie verwenden",
    alias_pref_unsubscribe_disable_alias: "Alias deaktivieren",
    alias_pref_unsubscribe_block_contact: "Absender blockieren",
    alias_pref_disabled_response: "Antwort auf blockierte Mails",
    alias_pref_disabled_response_desc:
      "Was passiert, wenn Ihnen ein blockierter Absender schreibt oder jemand an einen deaktivierten Alias oder eine deaktivierte Adresse schreibt.",
    alias_pref_disabled_ignore: "Stillschweigend ignorieren",
    alias_pref_disabled_reject: "Ablehnen (Bounce)",
    alias_pref_delete_action: "Beim Löschen eines Alias",
    alias_pref_delete_action_desc:
      "Wählen Sie, ob gelöschte Aliase in den Papierkorb wandern (30 Tage wiederherstellbar) oder sofort entfernt werden.",
    alias_pref_sender_format_info:
      "Wie der Name des Absenders in weitergeleiteten E-Mails erscheint.",
    alias_pref_readable_reverse_info:
      "Wenn aktiviert, enthalten Reverse-Alias-Adressen die E-Mail des Absenders, sodass Sie auf einen Blick sehen, wer schreibt.",
    alias_pref_always_expand_info:
      "Zeigt das vollständige Einstellungsfeld jedes Alias automatisch an, statt es hinter dem Zahnradsymbol zu verbergen.",
    alias_pref_unsubscribe_action_info:
      "Was passiert, wenn Sie in einer weitergeleiteten E-Mail auf die Abmelden-Schaltfläche klicken.",
    alias_pref_disabled_response_info:
      "Wenn Sie Ignorieren wählen, erfährt der Absender nichts. E-Mails von blockierten Absendern folgen Ihrer Blockierungseinstellung, etwa dem Verschieben in den Spam, und E-Mails an einen deaktivierten Alias oder eine deaktivierte Adresse werden verworfen. Wenn Sie Ablehnen wählen, wird die E-Mail abgewiesen und der Absender erhält eine Nachricht, dass sie nicht zugestellt wurde.",
    alias_pref_delete_action_info:
      "Beim Verschieben in den Papierkorb bleiben gelöschte Aliase 30 Tage wiederherstellbar. Sofort löschen entfernt sie dauerhaft.",
    alias_pref_delete_trash: "In den Papierkorb verschieben",
    alias_pref_delete_immediate: "Sofort löschen",
    alias_activity_title: "Aktivität (letzte 14 Tage)",
    alias_activity_received: "{{count}} empfangen",
    alias_activity_forwarded: "{{count}} weitergeleitet",
    alias_activity_blocked: "{{count}} blockiert",
    alias_activity_empty: "Noch keine Aktivität",
    alias_transfer: "Alias übertragen",
    alias_transfer_title: "Alias übertragen",
    alias_transfer_warning:
      "Nach der Übertragung haben Sie keinen Zugriff mehr auf diesen Alias.",
    alias_transfer_recipient_label: "E-Mail des Empfängers",
    alias_transfer_recipient_placeholder: "benutzer@astermail.org",
    alias_transfer_confirm: "Übertragen",
    alias_transfer_success: "Alias übertragen.",
    low_network_mode_section_title: "Leistung",
    low_network_mode_label: "Sparsamer Netzwerkmodus",
    low_network_mode_description:
      "Überspringt Profilbilder, Favicons, externe Bilder und das Vorladen von E-Mails und zeigt alle E-Mails als reinen Text an. Nützlich bei langsamen oder getakteten Verbindungen.",
    low_network_mode_active_banner: "Sparsamer Netzwerkmodus aktiv",
    info_saved_images_title: "Was sind gespeicherte Bilder?",
    info_saved_images_description:
      "Wenn du eine Nachricht öffnest, speichert Aster eine verschlüsselte Kopie ihrer Bilder auf diesem Gerät, damit beim erneuten Öffnen keine Verbindung zum Absender entsteht. Das Löschen gibt Speicherplatz auf diesem Gerät frei und löscht keine E-Mails. Die Bilder werden beim nächsten Öffnen einer Nachricht, die sie enthält, erneut geladen.",
    info_low_network_mode_title: "Was bewirkt der sparsame Netzwerkmodus?",
    info_low_network_mode_description:
      "Blockiert alle nicht wesentlichen Netzwerkanfragen, damit Aster bei langsamen oder getakteten Verbindungen nutzbar bleibt. Schaltet Profilbilder, Absenderlogos, Domain-Favicons, externe Bilder in E-Mails, das Vorladen von E-Mails, eigene Schriftarten, Anhangsvorschauen und Benachrichtigungstöne aus. Alle E-Mails werden als reiner Text angezeigt, und E-Mail-Threads sind auf 4 Nachrichten begrenzt. Der Modus für schwache Netzwerke schaltet sich bei 2G- oder Save-Data-Verbindungen automatisch ein. Sie können ihn auch einschalten, indem Sie ?low_bandwidth=1 an die URL anhängen.",
    fam_org_tab_overview: "Übersicht",
    fam_org_tab_members: "Mitglieder",
    fam_org_tab_groups: "Gruppen",
    fam_org_tab_activity: "Aktivität",
    fam_org_tab_filters: "Filter",
    fam_org_tab_domains: "Domains",
    fam_org_tab_security: "Sicherheit",
    fam_org_tab_retention: "Datenaufbewahrung",
    fam_org_groups_name_placeholder: "Gruppenname",
    fam_org_groups_prefix_placeholder: "Präfix",
    fam_org_groups_domain_placeholder: "Domain auswählen",
    fam_org_groups_create: "Erstellen",
    fam_org_groups_info_title: "Organisationsgruppen",
    fam_org_groups_info_desc:
      "Eine Gruppe fasst mehrere Mitglieder unter einer gemeinsamen Adresse zusammen. E-Mails an die Gruppenadresse werden an jedes Mitglied darin zugestellt, was sich gut für gemeinsame Postfächer wie family@ oder parents@ eignet. Das E-Mail-Präfix ist optional.",
    fam_org_groups_prefix_hint:
      "Geben Sie ein Präfix ein, um eine Gruppen-E-Mail-Adresse zuzuweisen",
    fam_org_groups_address_preview: "Gruppenadresse: ",
    fam_org_groups_address_in_use:
      "Diese Adresse wird bereits von einem Alias oder einer anderen Gruppe verwendet",
    fam_org_groups_empty_title: "Noch keine Gruppen",
    fam_org_groups_empty_desc:
      "Erstellen Sie eine Gruppe, um E-Mails an mehrere Familienmitglieder gleichzeitig weiterzuleiten.",
    fam_org_groups_has_email_title: "Hat eine E-Mail-Adresse",
    fam_org_member_groups_empty_title: "Noch keine Gruppen",
    fam_org_member_groups_empty_desc:
      "Sie wurden noch keiner Gruppe hinzugefügt.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Gruppe löschen",
    fam_org_groups_no_members: "Keine Mitglieder.",
    fam_org_groups_add_someone: "Jemanden hinzufügen",
    fam_org_groups_remove: "Entfernen",
    fam_org_groups_remove_from_group: "Aus Gruppe entfernen",
    fam_org_groups_select_member: "Mitglied auswählen...",
    fam_org_groups_add: "Hinzufügen",
    fam_org_groups_cancel: "Abbrechen",
    fam_org_groups_add_member: "Mitglied hinzufügen",
    fam_org_groups_delete_title: "Gruppe löschen?",
    fam_org_groups_delete_body:
      "Dadurch wird die Gruppe dauerhaft gelöscht und alle ihre Mitglieder werden entfernt. Dies lässt sich nicht rückgängig machen.",
    fam_org_groups_delete_confirm: "Gruppe löschen",
    fam_org_groups_created: "Gruppe erstellt",
    fam_org_groups_deleted: "Gruppe gelöscht",
    fam_org_groups_member_added: "Mitglied hinzugefügt",
    fam_org_groups_member_removed: "Mitglied entfernt",
    fam_org_groups_load_failed: "Gruppen konnten nicht geladen werden",
    fam_org_groups_members_load_failed:
      "Mitglieder konnten nicht geladen werden",
    fam_org_groups_create_failed: "Gruppe konnte nicht erstellt werden",
    fam_org_groups_delete_failed: "Gruppe konnte nicht gelöscht werden",
    fam_org_groups_remove_failed: "Mitglied konnte nicht entfernt werden",
    fam_org_groups_add_failed: "Mitglied konnte nicht hinzugefügt werden",
    fam_org_groups_search_placeholder: "Mitglieder suchen...",
    fam_org_groups_no_available: "Keine verfügbaren Mitglieder zum Hinzufügen",
    fam_org_event_member_joined: "Mitglied beigetreten",
    fam_org_event_member_removed: "Mitglied entfernt",
    fam_org_event_member_left: "Mitglied ausgetreten",
    fam_org_event_admin_transferred: "Administrator übertragen",
    fam_org_event_group_created: "Gruppe erstellt",
    fam_org_event_group_deleted: "Gruppe gelöscht",
    fam_org_event_filter_created: "Filter erstellt",
    fam_org_event_domain_shared: "Domain geteilt",
    fam_org_event_retention_updated: "Aufbewahrung aktualisiert",
    fam_org_event_security_policy_updated: "Sicherheit aktualisiert",
    fam_org_event_invite_sent: "Einladung gesendet",
    fam_org_event_invite_revoked: "Einladung widerrufen",
    fam_org_event_storage_updated: "Speicher aktualisiert",
    fam_org_event_security_notify_sent: "2FA-Erinnerung gesendet",
    fam_org_activity_someone: "Jemand",
    fam_org_activity_member_joined: "{{target}} ist der Familie beigetreten",
    fam_org_activity_member_joined_generic: "Ein Mitglied ist beigetreten",
    fam_org_activity_member_removed: "{{actor}} hat {{target}} entfernt",
    fam_org_activity_member_removed_generic:
      "{{actor}} hat ein Mitglied entfernt",
    fam_org_activity_member_left: "{{target}} hat die Familie verlassen",
    fam_org_activity_member_left_generic: "Ein Mitglied ist ausgetreten",
    fam_org_activity_admin_transferred:
      "{{actor}} hat die Administratorrolle an {{target}} übertragen",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} hat die Administratorrolle übertragen",
    fam_org_activity_group_created: "{{actor}} hat eine Gruppe erstellt",
    fam_org_activity_group_deleted: "{{actor}} hat eine Gruppe gelöscht",
    fam_org_activity_filter_created: "{{actor}} hat einen Filter erstellt",
    fam_org_activity_domain_shared:
      "{{actor}} hat eine Domain mit {{target}} geteilt",
    fam_org_activity_domain_shared_generic: "{{actor}} hat eine Domain geteilt",
    fam_org_activity_retention_updated:
      "{{actor}} hat die Aufbewahrungsrichtlinie aktualisiert",
    fam_org_activity_security_policy_updated:
      "{{actor}} hat die Sicherheitsrichtlinie aktualisiert",
    fam_org_activity_security_notify_sent:
      "{{actor}} hat den Mitgliedern eine 2FA-Erinnerung gesendet",
    fam_org_activity_invite_sent: "{{actor}} hat {{target}} eingeladen",
    fam_org_activity_invite_sent_generic:
      "{{actor}} hat eine Einladung gesendet",
    fam_org_activity_invite_revoked:
      "{{actor}} hat die Einladung für {{target}} widerrufen",
    fam_org_activity_invite_revoked_generic:
      "{{actor}} hat eine Einladung widerrufen",
    fam_org_activity_storage_updated:
      "{{actor}} hat den Speicher für {{target}} aktualisiert",
    fam_org_activity_storage_updated_generic:
      "{{actor}} hat den Speicher aktualisiert",
    fam_org_activity_events: "{{count}} Ereignisse",
    fam_org_activity_events_plural: "{{count}} Ereignisse",
    fam_org_activity_search_placeholder: "Aktivität durchsuchen...",
    fam_org_activity_all_events: "Alle Ereignisse",
    fam_org_activity_empty_title: "Noch keine Aktivität",
    fam_org_activity_empty_desc:
      "Beitritte von Mitgliedern, Sicherheitsänderungen und administrative Aktionen werden hier angezeigt.",
    fam_org_activity_cat_member_joins: "Mitgliederbeitritte",
    fam_org_activity_cat_security_changes: "Sicherheitsänderungen",
    fam_org_activity_cat_filter_updates: "Filteraktualisierungen",
    fam_org_activity_cat_domain_sharing: "Domain-Freigabe",
    fam_org_activity_cat_storage_changes: "Speicheränderungen",
    fam_org_activity_cat_invite_activity: "Einladungsaktivität",
    fam_org_activity_load_more: "Mehr laden",
    fam_org_activity_load_failed: "Aktivität konnte nicht geladen werden",
    fam_org_filter_field_from: "Absender",
    fam_org_filter_field_to: "Empfänger",
    fam_org_filter_field_domain: "Domain",
    fam_org_filter_field_subject: "Betreff",
    fam_org_filter_field_ip: "Absender-IP",
    fam_org_filter_action_trash: "In den Papierkorb verschieben",
    fam_org_filter_action_block: "Blockieren",
    fam_org_filter_action_archive: "Archivieren",
    fam_org_filter_action_tag: "Markieren",
    fam_org_filter_action_redirect: "Weiterleiten",
    fam_org_filter_disable: "Filter deaktivieren",
    fam_org_filter_enable: "Filter aktivieren",
    fam_org_filter_delete: "Filter löschen",
    fam_org_filters_heading: "Organisationsweite Filter",
    fam_org_filters_info_title: "Organisationsweite Filter",
    fam_org_filters_info_desc:
      "Regeln für die eingehenden E-Mails Ihrer Familie. Aster Mail speichert diese Regeln, wendet sie aber nicht auf Nachrichten an.",
    fam_org_filters_new: "Neuer Filter",
    fam_org_filters_subtitle:
      "Aster Mail speichert diese Filter, wendet sie aber nicht auf Nachrichten an.",
    fam_org_filters_modal_title: "Neuer organisationsweiter Filter",
    fam_org_filters_modal_desc:
      "Aster Mail speichert diesen Filter, wendet ihn aber nicht auf Nachrichten an.",
    fam_org_filters_name_label: "Filtername",
    fam_org_filters_name_placeholder: "z. B. Spam-Domain blockieren",
    fam_org_filters_condition_label: "Bedingung",
    fam_org_filters_condition_info_title: "Bedingung",
    fam_org_filters_condition_info_desc:
      "Wählen Sie aus, welcher Teil einer eingehenden E-Mail abgeglichen werden soll (Absender, Empfänger, Betreff, Domain oder Absender-IP) und nach welchem Wert gesucht werden soll. Aster Mail speichert diesen Filter, wendet ihn aber nicht auf Nachrichten an.",
    fam_org_filters_field_from_option: "Absender (Von)",
    fam_org_filters_field_to_option: "Empfänger (An)",
    fam_org_filters_field_domain_option: "Domain",
    fam_org_filters_field_subject_option: "Betreff",
    fam_org_filters_field_ip_option: "Absender-IP",
    fam_org_filters_value_placeholder: "Wert, Domain, Stichwort...",
    fam_org_filters_action_label: "Aktion",
    fam_org_filters_action_info_title: "Aktion",
    fam_org_filters_action_info_desc:
      "Was mit E-Mails geschehen soll, die der Bedingung entsprechen: in den Papierkorb verschieben, den Absender blockieren, archivieren, markieren oder an eine andere Adresse weiterleiten. Aster Mail speichert diesen Filter, wendet ihn aber nicht auf Nachrichten an.",
    fam_org_filters_action_trash_option: "In den Papierkorb verschieben",
    fam_org_filters_action_block_option: "Absender blockieren",
    fam_org_filters_action_archive_option: "Archivieren",
    fam_org_filters_action_tag_option: "Markieren",
    fam_org_filters_action_redirect_option: "Weiterleiten",
    fam_org_filters_cancel: "Abbrechen",
    fam_org_filters_create: "Filter erstellen",
    fam_org_filters_empty_title: "Keine organisationsweiten Filter",
    fam_org_filters_empty_desc:
      "Filter, die Sie für Ihren Familientarif speichern, werden hier angezeigt.",
    fam_org_filters_created: "Filter erstellt",
    fam_org_filters_deleted: "Filter gelöscht",
    fam_org_filters_load_failed: "Filter konnten nicht geladen werden",
    fam_org_filters_create_failed: "Filter konnte nicht erstellt werden",
    fam_org_filters_update_failed: "Filter konnte nicht aktualisiert werden",
    fam_org_filters_delete_failed: "Filter konnte nicht gelöscht werden",
    fam_org_domains_subtitle:
      "Teilen Sie benutzerdefinierte Domains, damit Familienmitglieder darauf Aliase erstellen können.",
    fam_org_domains_loading: "Wird geladen...",
    fam_org_domains_empty_title:
      "Keine benutzerdefinierten Domains in dieser Familie",
    fam_org_domains_empty_desc:
      "Mit benutzerdefinierten Domains können Familienmitglieder von ihren eigenen @yourdomain.com-Adressen senden.",
    fam_org_domains_add_domain: "Domain hinzufügen",
    fam_org_domains_verified: "Verifiziert",
    fam_org_domains_unverified: "Nicht verifiziert",
    fam_org_domains_owned_by: "Im Besitz von {{name}}",
    fam_org_domains_share: "Teilen",
    fam_org_domains_share_enabled_title: "Mit Mitgliedern teilen",
    fam_org_domains_share_disabled_title:
      "Verifiziere zuerst DKIM, um das Teilen zu aktivieren",
    fam_org_domains_add_member_placeholder: "Mitglied hinzufügen...",
    fam_org_domains_add_btn: "Hinzufügen",
    fam_org_domains_done: "Fertig",
    fam_org_domains_shared_with: "Derzeit geteilt mit",
    fam_org_domains_revoke: "Widerrufen",
    fam_org_domains_shared: "Domain geteilt",
    fam_org_domains_revoked: "Domain-Freigabe widerrufen",
    fam_org_domains_share_failed: "Domain konnte nicht geteilt werden",
    fam_org_domains_revoke_failed:
      "Domain-Freigabe konnte nicht widerrufen werden",
    fam_org_domains_load_failed: "Domains konnten nicht geladen werden",
    fam_org_2fa_banner:
      "{{count}} Mitglieder haben die Zwei-Faktor-Authentifizierung nicht aktiviert",
    fam_org_2fa_banner_plural: "{{count}} Mitglieder haben 2FA nicht aktiviert",
    fam_org_2fa_send_reminder: "Erinnerung senden",
    fam_org_2fa_sending: "Wird gesendet...",
    fam_org_2fa_reminder_sent: "Erinnerung gesendet",
    fam_org_2fa_reminder_sent_toast:
      "Erinnerung an {{count}} Mitglieder gesendet",
    fam_org_2fa_reminder_sent_toast_one:
      "Erinnerung an {{count}} Mitglied gesendet",
    fam_org_2fa_reminder_rate_limited:
      "Es wurde kürzlich bereits eine Erinnerung gesendet. Sie können in 24 Stunden eine weitere senden.",
    fam_org_2fa_reminder_failed: "Erinnerung konnte nicht gesendet werden",
    fam_org_2fa_dismiss: "Schließen",
    fam_org_2fa_summary:
      "{{withCount}} von {{total}} Mitgliedern haben 2FA aktiviert",
    fam_org_sec_require_2fa: "Zwei-Faktor-Authentifizierung erforderlich",
    fam_org_sec_require_2fa_desc:
      "Alle Mitglieder müssen 2FA aktivieren, um auf ihre Konten zuzugreifen",
    fam_org_sec_require_2fa_info_title:
      "Zwei-Faktor-Authentifizierung erforderlich",
    fam_org_sec_require_2fa_info_desc:
      "Mitglieder werden aufgefordert, die Zwei-Faktor-Authentifizierung einzurichten, und können erst dann auf ihr Postfach zugreifen. Für jeden Familientarif dringend empfohlen.",
    fam_org_sec_active: "Aktiv",
    fam_org_sec_grace: "Karenzzeit für neue Mitglieder",
    fam_org_sec_grace_desc:
      "Tage bis zur Durchsetzung von 2FA nach dem Beitritt",
    fam_org_sec_grace_info_title: "Karenzzeit für neue Mitglieder",
    fam_org_sec_grace_info_desc:
      "Wie viele Tage ein neu beigetretenes Mitglied sein Konto nutzen kann, bevor 2FA verpflichtend wird. Auf 0 setzen, um es sofort beim Beitritt zu verlangen.",
    fam_org_sec_days: "Tage",
    fam_org_sec_max_sessions: "Maximale aktive Sitzungen pro Mitglied",
    fam_org_sec_max_sessions_desc:
      "Begrenze gleichzeitige Geräteanmeldungen. Leer lassen für keine Begrenzung.",
    fam_org_sec_max_sessions_info_title:
      "Maximale aktive Sitzungen pro Mitglied",
    fam_org_sec_max_sessions_info_desc:
      "Die maximale Anzahl an Geräten oder Browsern, auf denen ein Mitglied gleichzeitig angemeldet sein kann. Wird das Limit überschritten, wird die älteste Sitzung abgemeldet.",
    fam_org_sec_no_limit: "Keine Begrenzung",
    fam_org_sec_sessions: "Sitzungen",
    fam_org_sec_auto_signout: "Automatische Abmeldung nach",
    fam_org_sec_auto_signout_desc:
      "Mitglieder nach N Stunden Inaktivität abmelden.",
    fam_org_sec_auto_signout_info_title: "Automatische Abmeldung nach",
    fam_org_sec_auto_signout_info_desc:
      "Meldet Mitglieder automatisch nach so vielen Stunden ohne Aktivität ab, sodass sie sich erneut anmelden müssen. Leer lassen, damit niemals ein Timeout erfolgt.",
    fam_org_sec_never: "Nie",
    fam_org_sec_hours: "Stunden",
    fam_org_sec_saving: "Wird gespeichert...",
    fam_org_sec_loading: "Wird geladen...",
    fam_org_sec_compliance: "Mitglieder-Compliance",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Kein 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} aktive Sitzungen",
    fam_org_sec_session_count_plural: "{{count}} aktive Sitzungen",
    fam_org_sec_no_sessions: "Keine aktiven Sitzungen",
    fam_org_sec_last_seen: "zuletzt gesehen {{time}}",
    fam_org_sec_never_signed_in: "Nie angemeldet",
    fam_org_sec_load_failed:
      "Sicherheitseinstellungen konnten nicht geladen werden",
    fam_org_sec_save_failed: "Änderungen konnten nicht gespeichert werden",
    fam_org_ret_intro:
      "Legen Sie fest, wie viele Tage E-Mails im Papierkorb und im Spam-Ordner bleiben, bevor sie endgültig gelöscht werden. Wenn Sie ein Feld leer lassen, legt der Familientarif keine Frist fest. Die Fristen gelten nur, wenn „Für alle Mitglieder durchsetzen“ aktiviert ist.",
    fam_org_ret_loading: "Wird geladen...",
    fam_org_ret_trash: "Papierkorb",
    fam_org_ret_trash_hint: "Gelöschte E-Mails automatisch entfernen",
    fam_org_ret_trash_info:
      "Nachrichten werden so viele Tage nach dem Verschieben in den Papierkorb dauerhaft entfernt.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint: "Spam automatisch löschen (Standard 30 Tage)",
    fam_org_ret_spam_info:
      "Nachrichten im Spam-Ordner werden nach dieser Anzahl an Tagen entfernt. Die meisten Anbieter verwenden standardmäßig 30.",
    fam_org_ret_sent: "Gesendet",
    fam_org_ret_sent_hint: "Gespeichert, aber nicht durchgesetzt",
    fam_org_ret_sent_info:
      "Aster Mail speichert diese Frist, löscht deswegen aber keine gesendeten E-Mails.",
    fam_org_ret_all_mail: "Alle E-Mails",
    fam_org_ret_all_mail_hint: "Gespeichert, aber nicht durchgesetzt",
    fam_org_ret_all_mail_info:
      "Aster Mail speichert diese Frist, löscht deswegen aber keine E-Mails.",
    fam_org_ret_off: "Aus",
    fam_org_ret_days: "Tage",
    fam_org_ret_enforce: "Für alle Mitglieder durchsetzen",
    fam_org_ret_enforce_info_title: "Für alle Mitglieder durchsetzen",
    fam_org_ret_enforce_info_desc:
      "Wenn diese Einstellung aktiviert ist, gelten die Fristen für Papierkorb und Spam für Ihr Konto, und Aster Mail bittet die Mitglieder, sie anzunehmen. Die Fristen beginnen 7 Tage, nachdem ein Mitglied sie angenommen hat. Wenn sie deaktiviert ist, speichert Aster Mail die Fristen, wendet sie aber auf kein Konto an.",
    fam_org_ret_enforce_on_desc:
      "Aktiviert. Die Fristen für Papierkorb und Spam gelten für Ihr Konto und für Mitglieder, die sie annehmen.",
    fam_org_ret_enforce_off_desc:
      "Deaktiviert. Aster Mail speichert diese Fristen, wendet sie aber auf kein Konto an.",
    fam_org_ret_saving: "Wird gespeichert...",
    fam_org_ret_confirm_title: "Aufbewahrung für alle Mitglieder durchsetzen?",
    fam_org_ret_confirm_body:
      "E-Mails im Papierkorb und im Spam-Ordner, die älter als diese Fristen sind, werden endgültig aus Ihrem Konto gelöscht. Wenn jemand Ihrem Familientarif beitritt, bittet Aster Mail diese Person, die Fristen anzunehmen, die dann 7 Tage später für ihr Konto beginnen. Gelöschte E-Mails können Sie nicht wiederherstellen.",
    fam_org_ret_confirm_cancel: "Abbrechen",
    fam_org_ret_confirm_action: "Für alle Mitglieder durchsetzen",
    fam_org_ret_load_failed:
      "Aufbewahrungseinstellungen konnten nicht geladen werden",
    fam_org_ret_save_failed: "Änderungen konnten nicht gespeichert werden",
    controlled_by_family_admin:
      "Wird von einem Familienadministrator verwaltet",
    fam_consent_title: "Mitgliederzustimmung erforderlich",
    fam_consent_body:
      "Diese Änderung gilt für Ihren gesamten Familientarif. Eine Zustimmungsanfrage wird an {{count}} Mitglied(er) gesendet. Die Änderung tritt erst in Kraft, wenn alle Mitglieder zugestimmt haben.",
    fam_consent_cancel: "Abbrechen",
    fam_consent_send: "Zustimmungsanfrage senden",
    fam_consent_sent_toast: "Zustimmungsanfrage an alle Mitglieder gesendet",
    fam_consent_send_failed: "Zustimmungsanfrage konnte nicht gesendet werden",
    fam_consent_banner:
      "Änderungen deines Familienadministrators warten auf deine Zustimmung: {{count}}",
    fam_consent_member_title: "Zustimmungsanfragen des Administrators",
    fam_consent_member_from: "Angefragt von {{name}}",
    fam_consent_member_accept: "Annehmen",
    fam_consent_member_decline: "Ablehnen",
    fam_consent_member_accepted_toast: "Änderung angenommen",
    fam_consent_member_declined_toast: "Änderung abgelehnt",
    family_rule_join:
      "Dieser Familientarif löscht alte E-Mails im Papierkorb und im Spam-Ordner endgültig. Wenn Sie beitreten, akzeptieren Sie diese Fristen für Ihr Konto.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Keine Frist durch den Familientarif festgelegt",
    family_rule_changed:
      "Die Löschregel der Familie hat sich geändert. Prüfen Sie die neuen Fristen, bevor Sie fortfahren.",
    family_rule_claim_title: "Löschregel der Familie prüfen",
    family_rule_claim_body:
      "Dieser Familientarif löscht alte E-Mails im Papierkorb und im Spam-Ordner endgültig. Wenn Sie fortfahren, akzeptieren Sie diese Fristen für Ihr neues Konto.",
    family_rule_claim_accept: "Akzeptieren und fortfahren",
    fam_rule_question_title: "Löschregel Ihres Familientarifs",
    fam_rule_question_body:
      "Ihr Familienadministrator hat Fristen für E-Mails im Papierkorb und im Spam-Ordner festgelegt. Wenn Sie annehmen, werden E-Mails, die älter als diese Fristen sind, ab 7 Tage nach Ihrer Annahme endgültig aus Ihrem Konto gelöscht. Das gilt auch für bereits vorhandene E-Mails.",
    fam_rule_question_earlier:
      "Die Fristen, die Sie früher angenommen haben, gelten noch 7 Tage, nachdem Sie die neuen angenommen haben.",
    fam_rule_question_decline:
      "Wenn Sie ablehnen, gelten nur Ihre eigenen Fristen. Diese können kürzer sein als die der Familie, und dann werden E-Mails früher gelöscht.",
    fam_rule_accepted_toast: "Löschregel angenommen",
    fam_rule_declined_toast:
      "Löschregel abgelehnt. Es gelten Ihre eigenen Fristen.",
    fam_rule_wait_title: "Löschregel gilt ab {{date}}",
    fam_rule_wait_body:
      "Sie haben diese Fristen angenommen. Ab dem {{date}} werden ältere E-Mails im Papierkorb und im Spam-Ordner nach dieser Regel endgültig aus Ihrem Konto gelöscht.",
    fam_rule_wait_note:
      "Wenn Sie abbrechen, beginnt diese Regel nicht, und die Fristen, die heute für Ihr Konto gelten, bleiben bestehen. Sie können kürzer sein als die Fristen der Familie, und dann werden E-Mails früher gelöscht.",
    fam_rule_decline_waiting:
      "Wenn Sie ablehnen, beginnt die früher angenommene Regel nicht, und die Fristen, die heute für Ihr Konto gelten, bleiben bestehen. Sie können kürzer sein als die Fristen der Familie, und dann werden E-Mails früher gelöscht.",
    fam_rule_wait_cancel: "Regel abbrechen",
    fam_rule_canceled_toast: "Löschregel abgebrochen",
    fam_rule_decline_keeps:
      "Wenn Sie ablehnen, bleiben die Fristen bestehen, die Sie früher angenommen haben.",
    fam_rule_decline_legacy:
      "Für Ihr Konto gelten bereits Fristen aus dem Familientarif. Wenn Sie ablehnen, gelten stattdessen Ihre eigenen Fristen. Diese können kürzer sein als die der Familie, und dann werden E-Mails früher gelöscht.",
    fam_rule_declined_earlier_toast:
      "Löschregel abgelehnt. Die Fristen, die Sie früher angenommen haben, bleiben bestehen.",
    fam_consent_retention_warning:
      "Wenn diese Änderung angewendet wird, werden E-Mails im Papierkorb und im Spam-Ordner, die älter als die neuen Fristen sind, endgültig aus Ihrem Konto gelöscht. Das gilt auch für bereits vorhandene E-Mails. Die Löschung beginnt 7 Tage nach Anwendung der Änderung.",
    fam_consent_retention_binds:
      "Wenn diese Änderung angewendet wird, gelten die Fristen der Familie für Papierkorb und Spam für Sie, auch wenn Sie sie früher abgelehnt haben. E-Mails, die älter als diese Fristen sind, werden dann endgültig aus Ihrem Konto gelöscht.",
    fam_consent_not_enforced:
      "{{name}}: Diese Einstellung wird gespeichert, aber von Aster Mail nicht durchgesetzt.",
    fam_consent_filter_not_enforced:
      "Dieser Filter wird gespeichert, aber von Aster Mail nicht auf eingehende E-Mails angewendet.",
    fam_consent_unknown_title: "Angeforderte Änderung an Ihrem Familientarif",
    fam_consent_unreadable:
      "Aster Mail kann die Details dieser Änderung nicht anzeigen, daher können Sie sie nicht annehmen. Sie können sie ablehnen.",
    fam_consent_filter_type: "Typ",
    fam_consent_filter_allow: "Zulassen",
    fam_consent_filter_scope: "Gilt für",
    fam_consent_filter_scope_all: "Alle in der Familie",
    fam_consent_filter_scope_members: "Nur Mitglieder",
    fam_consent_answer_failed:
      "Ihre Antwort konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    fam_consent_change: "{{name}}: von {{old}} zu {{new}}",
    fam_consent_note: "Hinweis des Administrators: {{note}}",
    fam_consent_withdrawn:
      "Diese Anfrage wurde zurückgezogen. Sie müssen nicht antworten.",
    fam_consent_changed:
      "Diese Anfrage hat sich geändert. Prüfen Sie sie und antworten Sie erneut.",
    fam_consent_gone:
      "Diese Anfrage ist bereits abgeschlossen oder abgelaufen.",
    fam_consent_imap: "IMAP- und SMTP-Zugriff",
    fam_consent_forwarding: "Weiterleitung an externe Adressen blockieren",
    fam_ret_member_answers:
      "Antworten der Mitglieder: {{accepted}} angenommen, {{waiting}} ausstehend, {{declined}} abgelehnt",
    fam_ret_save_withdraws:
      "Wenn Sie hier eine Änderung speichern, wird jede offene Zustimmungsanfrage zu diesen Fristen zurückgezogen.",
    fam_org_event_consent_request_cancelled: "Zustimmungsanfrage zurückgezogen",
    fam_org_activity_consent_request_cancelled:
      "Eine Zustimmungsanfrage wurde nach einer Aktion von {{actor}} zurückgezogen",
    fam_ret_unsaved_consent:
      "Änderungen erfordern die Zustimmung der Mitglieder vor dem Speichern",
    fam_ret_request_consent: "Zustimmung anfordern",
    fam_consent_retention_desc:
      "Datenspeicherrichtlinie aktualisieren, die alle Mitgliedskonten betrifft",
    fam_consent_filter_create_desc:
      "Eine organisationsweite Filterregel für alle Mitglieder hinzufügen",
    fam_consent_filter_enable_desc:
      "Eine organisationsweite Filterregel für alle Mitglieder aktivieren",
    fam_consent_security_desc:
      "Sicherheitsrichtlinie aktualisieren, die alle Mitgliedskonten betrifft",
    fam_org_member_storage_updated: "Speicher aktualisiert",
    fam_org_member_save: "Speichern",
    fam_org_member_cancel: "Abbrechen",
    fam_org_member_no_2fa: "Kein 2FA",
    fam_org_member_last_seen: "Zuletzt gesehen {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB im Pool verbleibend",
    fam_org_time_never_seen: "Nie gesehen",
    fam_org_time_just_now: "gerade eben",
    fam_org_time_minutes: "vor {{count}} Minuten",
    fam_org_time_hour: "vor {{count}} Stunde",
    fam_org_time_hours: "vor {{count}} Stunden",
    fam_org_time_yesterday: "Gestern",
    fam_org_time_days: "vor {{count}} Tagen",
    fam_org_time_month: "vor {{count}} Monat",
    fam_org_time_months: "vor {{count}} Monaten",
    fam_org_time_year: "vor {{count}} Jahr",
    fam_org_time_years: "vor {{count}} Jahren",
    fam_org_time_today: "heute",
    fam_org_time_one_day_ago: "vor 1 Tag",
    fam_org_grace_banner:
      "Ihr Familientarif läuft am {{date}} ab. Verlängern Sie ihn, um den Zugriff zu behalten.",
    fam_org_grace_banner_expired:
      "Ihr Familientarif ist am {{date}} abgelaufen. Verlängern Sie ihn, um den Zugriff wiederherzustellen.",
    fam_org_grace_banner_soon:
      "Ihr Familientarif läuft bald ab. Verlängern Sie ihn, um den Zugriff zu behalten.",
    fam_org_cancelled_banner:
      "Ihr Familientarif wurde gekündigt. Mitglieder verlieren den Zugriff.",
    fam_org_manage_billing: "Abrechnung verwalten",
    fam_org_heading: "Familie",
    fam_org_status_active: "Aktiv",
    fam_org_status_expiring: "Läuft ab",
    fam_org_status_expired: "Abgelaufen",
    fam_org_status_cancelled: "Gekündigt",
    fam_org_members_count:
      "{{used}} von {{max}} Plätzen belegt, {{count}} Plätze verfügbar",
    fam_org_members_count_plural:
      "{{used}} von {{max}} Plätzen belegt, {{seats}} Plätze verfügbar",
    fam_seats_breakdown:
      "{{members}} Mitglieder, {{invites}} Einladungen, {{reserved}} reservierte Adressen",
    fam_org_setting_up: "Ihr Familientarif wird eingerichtet...",
    fam_org_refresh: "Aktualisieren",
    fam_org_checklist_title: "Erste Schritte mit Ihrem Familientarif",
    fam_org_checklist_subscribe: "Familientarif abonnieren",
    fam_org_checklist_invite: "Laden Sie Ihr erstes Mitglied ein",
    fam_org_checklist_security: "Sicherheitseinstellungen überprüfen",
    fam_org_back_to_family: "Familie",
    fam_org_section_people: "Personen",
    fam_org_section_controls: "Verwaltung",
    fam_org_meter_seats: "Plätze",
    fam_org_meter_assigned: "Zugewiesener Speicher",
    fam_org_unassigned_value: "{{size}} nicht zugewiesen",
    fam_org_you_manage: "Du verwaltest diesen Tarif",
    fam_org_you_are_member: "Du bist Mitglied dieses Tarifs",
    fam_org_leave_desc: "Dein Konto aus diesem Familientarif entfernen",
    fam_org_invite_title: "Jemanden einladen",
    fam_org_row_members_desc: "Personen einladen und ihren Speicher verwalten",
    fam_org_row_kids_desc: "Adressen für Kinder erstellen",
    fam_org_row_shared_desc: "Postfächer, die mehrere Mitglieder nutzen können",
    fam_org_row_groups_desc: "Adressen, die an mehrere Mitglieder zustellen",
    fam_org_row_filters_desc: "Regeln für die E-Mails aller Mitglieder",
    fam_org_row_domains_desc:
      "Eigene Domains, die mit Mitgliedern geteilt werden",
    fam_org_row_security_desc: "Anforderungen für Zwei-Faktor und Anmeldung",
    fam_org_row_retention_desc:
      "Wie lange die E-Mails der Familie aufbewahrt werden",
    fam_org_row_activity_desc: "Letzte Änderungen im Familientarif",
    fam_org_n_members: "{{count}} Mitglieder",
    fam_org_n_members_one: "{{count}} Mitglied",
    fam_org_n_members_other: "{{count}} Mitglieder",
    fam_org_n_invites: "{{count}} Einladungen",
    fam_org_n_invites_one: "{{count}} Einladung",
    fam_org_n_invites_other: "{{count}} Einladungen",
    fam_org_n_reserved: "{{count}} reservierte Adressen",
    fam_org_n_reserved_one: "{{count}} reservierte Adresse",
    fam_org_n_reserved_other: "{{count}} reservierte Adressen",
    fam_org_assigned_of_total: "{{used}} von {{total}} zugewiesen",
    fam_org_stat_members: "Mitglieder",
    fam_org_stat_storage_used: "Belegter Speicher",
    fam_org_stat_unassigned: "Nicht zugewiesen",
    fam_org_stat_seats_available: "{{count}} Plätze verfügbar",
    fam_org_stat_seats_available_plural: "{{count}} Plätze verfügbar",
    fam_org_stat_pending: "{{count}} ausstehend",
    fam_org_stat_of_total: "von insgesamt {{total}}",
    fam_org_preview_more: "+{{count}} weitere",
    fam_org_preview_owner: "Eigentümer",
    fam_org_preview_manage: "Verwalten",
    fam_org_summary_security: "Sicherheit",
    fam_org_summary_checking: "Konformität wird geprüft...",
    fam_org_summary_all_2fa: "Alle Mitglieder haben 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} haben 2FA",
    fam_org_seats_full_notice:
      "Alle 2 Plätze belegt. Upgraden Sie auf den Familientarif für bis zu 6 Mitglieder.",
    fam_org_upgrade: "Upgraden",
    fam_org_manage_billing_plan: "Abrechnung und Tarifänderungen verwalten",
    fam_org_no_members_title: "Noch keine Mitglieder",
    fam_org_no_members_desc:
      "Laden Sie jemanden ein, um diesen Familientarif zu teilen",
    fam_org_members_info_title: "Mitglieder",
    fam_org_members_info_desc:
      "Alle in Ihrem Familientarif. Jedes Mitglied erhält ein eigenes, separates, verschlüsseltes Konto. Als Eigentümer können Sie Personen einladen, den Speicherplatz jedes Mitglieds festlegen, die Eigentümerschaft übertragen oder Mitglieder entfernen.",
    fam_org_add_member: "Mitglied hinzufügen",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Widerrufen Sie zuerst den vorhandenen Link",
    fam_org_storage_used_label: "{{size}} belegt",
    fam_org_storage_remaining_label: "{{size}} verbleibend",
    fam_org_invite_cancel: "Abbrechen",
    fam_org_invite_allocated: "{{count}} GB zugewiesen",
    fam_org_invite_sent_ago: "gesendet {{time}}",
    fam_org_wizard_welcome: "Willkommen bei Ihrem Familientarif",
    fam_org_wizard_setup_desc: "Einrichtungsassistent für den Familientarif",
    fam_org_wizard_storage_summary:
      "{{storage}} gemeinsamer Speicher - bis zu {{count}} Mitglieder",
    fam_org_wizard_feat_members: "Mitglieder",
    fam_org_wizard_feat_members_desc:
      "Laden Sie bis zu {{count}} Personen ein, legen Sie den Speicher pro Mitglied fest",
    fam_org_wizard_feat_security: "Sicherheit",
    fam_org_wizard_feat_security_desc:
      "2FA erfordern, Sitzungen begrenzen, Weiterleitung blockieren",
    fam_org_wizard_feat_groups: "Gruppen",
    fam_org_wizard_feat_groups_desc:
      "E-Mails an mehrere Mitglieder gleichzeitig weiterleiten",
    fam_org_wizard_feat_filters: "Filter",
    fam_org_wizard_feat_filters_desc:
      "Organisationsweite Regeln zum Blockieren, Archivieren und Markieren",
    fam_org_wizard_feat_domains: "Domains",
    fam_org_wizard_feat_domains_desc:
      "Benutzerdefinierte Domains mit Mitgliedern teilen",
    fam_org_wizard_feat_retention: "Aufbewahrung",
    fam_org_wizard_feat_retention_desc:
      "Papierkorb, Spam und alte E-Mails automatisch löschen",
    fam_org_wizard_not_now: "Nicht jetzt",
    fam_org_wizard_get_started: "Loslegen",
    fam_org_wizard_invite_title: "Laden Sie Ihr erstes Mitglied ein",
    fam_org_wizard_invite_desc:
      "Sie erhalten eine E-Mail mit einem Link zum Beitreten.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Speicher für dieses Mitglied",
    fam_org_wizard_pool_remaining: "{{count}} GB im Pool verbleibend",
    fam_org_wizard_back: "Zurück",
    fam_org_wizard_skip: "Vorerst überspringen",
    fam_org_wizard_send_invite: "Einladung senden",
    fam_org_wizard_done_title_sent:
      "Einladung gesendet. Erkunden Sie Ihren Tarif.",
    fam_org_wizard_done_title: "Erkunden Sie Ihren Familientarif",
    fam_org_wizard_done_desc_sent:
      "Einladung an {{email}} gesendet. Sie haben 7 Tage Zeit, um anzunehmen.",
    fam_org_wizard_done_desc:
      "Hier ist alles, was Sie über die Tabs oben konfigurieren können.",
    fam_org_wizard_invite_sent_to: "Einladung an {{email}} gesendet",
    fam_org_wizard_grid_security: "Sicherheit",
    fam_org_wizard_grid_security_desc:
      "2FA erfordern und Sitzungslimits für alle Mitglieder festlegen",
    fam_org_wizard_grid_groups: "Gruppen",
    fam_org_wizard_grid_groups_desc:
      "Gemeinsame Postfächer erstellen, die an mehrere Mitglieder weiterleiten",
    fam_org_wizard_grid_filters: "Filter",
    fam_org_wizard_grid_filters_desc:
      "Absender blockieren und Regeln auf alle Mitgliederpostfächer anwenden",
    fam_org_wizard_grid_domains: "Domains",
    fam_org_wizard_grid_domains_desc:
      "Eine benutzerdefinierte Domain teilen, damit Mitglieder von ihr senden können",
    fam_org_wizard_grid_retention: "Aufbewahrung",
    fam_org_wizard_grid_retention_desc:
      "Zeitpläne zum automatischen Löschen von Papierkorb, Spam und gesendeten E-Mails festlegen",
    fam_org_wizard_grid_activity: "Aktivitätsprotokoll",
    fam_org_wizard_grid_activity_desc:
      "Jede Admin-Aktion sehen: Einladungen, Entfernungen, Richtlinienänderungen",
    fam_org_wizard_done: "Fertig",
    fam_org_plan_upgraded: "Tarif aktualisiert",
    fam_org_invalid_email: "Geben Sie eine gültige E-Mail-Adresse ein",
    fam_org_invalid_storage: "Geben Sie mindestens 1 GB Speicher ein",
    fam_org_invite_revoked_toast: "Einladung widerrufen",
    fam_org_member_removed_toast: "Mitglied entfernt",
    fam_org_admin_transferred_toast: "Admin übertragen",
    title: "Einstellungen",
    general: "Allgemein",
    account: "Konto",
    appearance: "Erscheinungsbild",
    security: "Sicherheit",
    security_description: "Datenschutz- und Sicherheitseinstellungen",
    notifications: "Benachrichtigungen",
    notifications_denied_help:
      "Benachrichtigungen werden von Ihrem Browser blockiert. Aktivieren Sie sie in den Website-Einstellungen Ihres Browsers, um sie einzuschalten.",
    preferences: "Einstellungen",
    compose: "Verfassen",
    templates: "Vorlagen",
    feedback: "Rückmeldung",
    feedback_description: "Teilen Sie uns mit, wie wir uns verbessern können",
    language: "Sprache",
    language_description: "Wählen Sie Ihre bevorzugte Sprache",
    theme: "Design",
    theme_description: "Wählen Sie Ihr bevorzugtes Farbschema",
    theme_light: "Hell",
    theme_dark: "Dunkel",
    theme_system: "System",
    color_theme: "Akzentfarbe",
    color_theme_description:
      "Wählen Sie eine vordefinierte Farbpalette für die App",
    color_theme_default: "Standard",
    color_theme_purple: "Lila",
    color_theme_green: "Grün",
    color_theme_rose: "Rosé",
    color_theme_orange: "Orange",
    color_theme_teal: "Türkis",
    color_theme_indigo: "Indigo",
    color_theme_amber: "Bernstein",
    color_theme_cyan: "Cyan",
    color_theme_slate: "Schiefer",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Limette",
    color_theme_fuchsia: "Fuchsia",
    color_theme_emerald: "Smaragd",
    color_theme_pink: "Pink",
    color_theme_black: "Schwarz",
    custom_theme_title: "Eigenes Design",
    fonts_title: "Schriftarten",
    fonts_description:
      "Wählen Sie die Schriftarten für die App, Ihre E-Mails und das Schreiben",
    fill_all_icons: "Alle Symbole ausfüllen",
    fill_all_icons_description:
      "Verwenden Sie in der gesamten App ausgefüllte Symbole.",
    senders_title: "Absender",
    addons_and_payments_title: "Add-ons und Zahlungen",
    your_referrals_title: "Ihre Empfehlungen",
    name_and_photo_title: "Name und Foto",
    reading_messages_title: "Nachrichten lesen",
    export_contents_title: "Enthaltene Daten",
    custom_theme_description: "Erstellen Sie Ihre eigene Farbpalette",
    custom_theme_colors_title: "Designfarben",
    custom_theme_color_label: "Basisfarbe",
    language_format_title: "Sprache & Format",
    custom_theme_active: "Derzeit aktiv",
    custom_theme_inactive:
      "Wählen Sie eine Farbe, um Ihr eigenes Design anzuwenden",
    custom_theme_role_accent: "Akzent",
    custom_theme_role_accent_hover: "Akzent (Hover)",
    custom_theme_role_background: "Hintergrund",
    custom_theme_role_background_secondary: "Hintergrund (sekundär)",
    custom_theme_role_sidebar: "Seitenleiste",
    custom_theme_role_text: "Text",
    custom_theme_role_text_secondary: "Text (sekundär)",
    custom_theme_role_border: "Rahmen",
    custom_theme_reset_role: "Auf automatisch zurücksetzen",
    custom_theme_reset_all: "Alle auf automatisch zurücksetzen",
    font_choice_title: "Schriftart",
    font_choice_description:
      "Wählen Sie die Schriftart, die in der gesamten App verwendet wird",
    font_option_default: "Aster Standard",
    font_option_system: "System-UI",
    writing_font_title: "Schriftart beim Schreiben",
    writing_font_description:
      "Schriftart, die du beim Schreiben siehst. Sie ändert nicht, was Empfänger sehen.",
    email_font_choice_title: "Schriftart für E-Mails",
    email_font_choice_description: "Schriftart zum Lesen von E-Mails",
    email_font_option_match_app: "Wie App-Schriftart",
    email_address: "E-Mail-Adresse",
    email_address_description: "Ihre primäre E-Mail-Adresse",
    display_name: "Anzeigename",
    display_name_description: "Name, der Empfängern angezeigt wird",
    signature: "Signatur",
    signature_description: "E-Mail-Signatureinstellungen",
    signature_disabled: "Deaktiviert",
    signature_enabled: "Aktiviert",
    signature_custom: "Benutzerdefiniert",
    custom_signature: "Benutzerdefinierte Signatur",
    time_zone: "Zeitzone",
    time_zone_description:
      "Zeitzone, in der E-Mail-Zeiten auf all Ihren Geräten angezeigt werden",
    time_zone_auto: "Automatisch (Zeitzone des Geräts)",
    time_zone_search_placeholder: "Nach Stadt oder Region suchen",
    time_zone_no_results: "Keine passenden Zeitzonen",
    time_zone_show_all: "Alle Zeitzonen anzeigen",
    date_format: "Datumsformat",
    date_format_description: "Wie Daten angezeigt werden",
    calendar_invitations: "Kalendereinladungen",
    calendar_invitations_description:
      "Lege fest, wann eine Einladung zu deinem Kalender hinzugefügt wird",
    calendar_invitations_when_responding: "Wenn du antwortest",
    calendar_invitations_on_open: "Wenn du die Einladung öffnest",
    week_starts_on: "Erster Wochentag",
    week_starts_on_description:
      "Wähle den Tag, mit dem die Woche in Datumsauswahlen und in Aster Calendar beginnt",
    density: "Dichte",
    density_description: "Abstände der Elemente anpassen",
    density_comfortable: "Komfortabel",
    density_compact: "Kompakt",
    auto_save_drafts: "Entwürfe automatisch speichern",
    desktop_notifications: "Desktop-Benachrichtigungen",
    email_notifications: "E-Mail-Benachrichtigungen",
    email_notifications_description: "E-Mail-Zusammenfassungen erhalten",
    sound: "Ton",
    sound_description: "Ton bei neuen E-Mails abspielen",
    two_factor_auth: "Zwei-Faktor-Authentifizierung",
    two_factor_auth_description: "Eine zusätzliche Sicherheitsebene hinzufügen",
    encryption_keys: "Verschlüsselungsschlüssel",
    encryption_keys_description:
      "Ihre Verschlüsselungsschlüssel werden sicher im Speicher aufbewahrt",
    end_to_end_encryption: "Ende-zu-Ende-Verschlüsselung",
    always_on: "Immer aktiv",
    your_encryption_key: "OpenPGP-Schlüssel",
    key_fingerprint: "Bestätigungscode",
    external_key_title: "Eigener OpenPGP-Schlüssel",
    external_key_description:
      "Importieren Sie einen Schlüssel, den Sie bereits in anderen Apps verwenden. Aster Mail liest damit E-Mails, die mit diesem Schlüssel verschlüsselt sind, und wenn Sie ihn veröffentlichen, finden ihn auch Personen außerhalb von Aster.",
    external_key_none: "Sie haben keinen Schlüssel importiert.",
    external_key_import: "Schlüssel importieren",
    external_key_import_title: "OpenPGP-Schlüssel importieren",
    external_key_import_description:
      "Wählen Sie die Datei mit Ihrem privaten Schlüssel. Aster Mail verschlüsselt den Schlüssel mit Ihren Kontoschlüsseln, bevor er dieses Gerät verlässt.",
    external_key_file_label: "Schlüsseldatei",
    external_key_choose_file: "Datei auswählen",
    external_key_passphrase_label: "Passphrase des Schlüssels",
    external_key_passphrase_hint:
      "Wenn Ihr Schlüssel eine Passphrase hat, geben Sie sie hier ein. Aster Mail speichert sie nicht.",
    external_key_check: "Weiter",
    external_key_review_title: "Schlüssel prüfen",
    external_key_review_description:
      "Prüfen Sie diese Angaben, bevor Sie den Schlüssel importieren.",
    external_key_algorithm: "Algorithmus",
    external_key_expiry: "Läuft ab",
    external_key_never_expires: "Läuft nie ab",
    external_key_expires_on: "Läuft am {{date}} ab",
    external_key_expires_soon:
      "Dieser Schlüssel läuft am {{date}} ab. Damit Sie weiter verschlüsselte E-Mails empfangen, verlängern Sie die Gültigkeit in der App, in der Sie den Schlüssel erstellt haben, und ersetzen Sie ihn dann hier.",
    external_key_expires_soon_short: "Läuft bald ab",
    external_key_warning_rsa_2048:
      "Dieser Schlüssel verwendet RSA mit 2048 Bit und liegt damit unter den aktuellen Empfehlungen. Erstellen Sie nach Möglichkeit einen stärkeren Schlüssel.",
    external_key_changes_title:
      "Aster Mail nimmt diese Änderungen am Schlüssel vor:",
    external_key_change_preferences:
      "Aktualisiert die Algorithmuseinstellungen, damit Absender starke Verschlüsselung verwenden.",
    external_key_change_user_id: "Fügt {{address}} zum Schlüssel hinzu.",
    external_key_change_attributes: "Entfernt Fotos, die am Schlüssel hängen.",
    external_key_change_certifications: "Entfernt Signaturen anderer Personen.",
    external_key_change_user_ids_removed:
      "Entfernt abgelaufene oder widerrufene Identitäten.",
    external_key_change_subkeys_removed: "Entfernt ungültige Unterschlüssel.",
    external_key_replace_warning:
      "Beim Ersetzen wird Ihr aktueller Schlüssel gelöscht. E-Mails, die mit dem alten Schlüssel verschlüsselt sind, können Sie dann auf keinem Gerät mehr lesen.",
    external_key_imported: "Schlüssel importiert",
    external_key_your_key: "Importierter Schlüssel",
    external_key_published: "Veröffentlicht",
    external_key_not_published: "Nicht veröffentlicht",
    external_key_publish_label: "Für externe Absender veröffentlichen",
    external_key_publish_description:
      "Personen außerhalb von Aster, die nach {{address}} suchen, finden diesen Schlüssel und verschlüsseln damit E-Mails an Sie.",
    external_key_stop_publishing: "Veröffentlichung beenden",
    external_key_published_toast: "Schlüssel veröffentlicht",
    external_key_unpublished_toast: "Schlüssel nicht mehr veröffentlicht",
    external_key_replace: "Schlüssel ersetzen",
    external_key_delete: "Schlüssel löschen",
    external_key_delete_title: "Importierten Schlüssel löschen?",
    external_key_delete_message:
      "E-Mails, die externe Absender mit diesem Schlüssel verschlüsselt haben, können Sie dann auf keinem Gerät mehr lesen. Das lässt sich nicht rückgängig machen.",
    external_key_deleted_toast: "Schlüssel gelöscht",
    external_key_devices_not_ready:
      "Einige Ihrer Geräte können diesen Schlüssel noch nicht verwenden. Aktualisieren Sie Aster Mail auf diesen Geräten und versuchen Sie es dann erneut.",
    external_key_device_row: "{{platform}}, zuletzt aktiv am {{date}}",
    external_key_needs_reimport:
      "Aster Mail kann Ihren importierten Schlüssel auf diesem Gerät nicht öffnen. Damit Sie damit verschlüsselte E-Mails weiter lesen können, importieren Sie den Schlüssel erneut.",
    external_key_needs_upgrade:
      "Um einen eigenen Schlüssel zu importieren, ändern Sie zuerst Ihr Passwort. Dabei wird Ihr Konto auf das Schlüsselformat umgestellt, das diese Funktion benötigt.",
    external_key_open_password_settings: "Passworteinstellungen öffnen",
    external_key_export_public: "Öffentlichen Schlüssel exportieren",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Desktop-App",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Anderes Gerät",
    external_key_uid_mismatch:
      "Dieser Schlüssel enthält {{address}} nicht und ist daher nicht veröffentlicht. Um ihn zu veröffentlichen, fügen Sie in der App, mit der Sie den Schlüssel erstellt haben, eine Benutzer-ID mit dieser Adresse hinzu und importieren Sie den Schlüssel dann erneut.",
    external_key_error_unreadable:
      "Aster Mail kann diese Datei nicht lesen. Wählen Sie eine Datei mit einem privaten OpenPGP-Schlüssel.",
    external_key_error_read_file:
      "Aster Mail kann diese Datei nicht öffnen. Versuchen Sie es erneut.",
    external_key_error_not_private:
      "Diese Datei enthält einen öffentlichen Schlüssel. Wählen Sie die Datei mit Ihrem privaten Schlüssel.",
    external_key_error_unsupported_version:
      "Aster Mail unterstützt diese Schlüsselversion nicht. Verwenden Sie einen Schlüssel der Version 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail unterstützt RSA- und Curve25519-Schlüssel. Dieser Schlüssel verwendet einen anderen Algorithmus.",
    external_key_error_weak_rsa:
      "Dieser RSA-Schlüssel ist kürzer als 2048 Bit. Verwenden Sie einen stärkeren Schlüssel.",
    external_key_error_stub_key:
      "Dieser Schlüssel enthält nicht alle privaten Teile. Wenn Sie ihn auf einer Smartcard aufbewahren, exportieren Sie stattdessen eine vollständige Kopie.",
    external_key_error_passphrase_required:
      "Dieser Schlüssel hat eine Passphrase. Geben Sie sie ein, um fortzufahren.",
    external_key_error_wrong_passphrase: "Die Passphrase ist falsch.",
    external_key_error_expired:
      "Dieser Schlüssel ist abgelaufen. Verlängern Sie die Gültigkeit in der App, in der Sie ihn erstellt haben, und importieren Sie ihn dann erneut.",
    external_key_error_revoked:
      "Dieser Schlüssel ist widerrufen und kann nicht importiert werden.",
    external_key_revocation_saved:
      "Widerruf gespeichert. Dein Schlüssel wird nicht mehr veröffentlicht.",
    external_key_error_invalid_signature:
      "Dieser Schlüssel hat eine ungültige Eigensignatur.",
    external_key_error_weak_signature:
      "Dieser Schlüssel ist mit einem schwachen Hash-Algorithmus signiert. Signieren Sie ihn erneut mit SHA-256 oder stärker.",
    external_key_error_no_encryption_subkey:
      "Dieser Schlüssel hat keinen Unterschlüssel, der E-Mails verschlüsseln kann.",
    external_key_error_fingerprint_changed:
      "Aster Mail kann diesen Schlüssel nicht vorbereiten, ohne seinen Fingerabdruck zu ändern. Versuchen Sie einen anderen Schlüssel.",
    external_key_error_exists:
      "Sie haben bereits einen importierten Schlüssel. Um einen anderen zu verwenden, ersetzen Sie ihn.",
    external_key_error_generic:
      "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    key_publish_step_up_title: "Passwort bestätigen",
    key_publish_step_up_renewal_description:
      "Ihr Verschlüsselungsschlüssel wurde erneuert. Geben Sie Ihr Passwort ein, um den neuen Schlüssel zu veröffentlichen, damit andere Ihnen verschlüsselte E-Mails senden können.",
    key_publish_step_up_external_description:
      "Geben Sie Ihr Passwort ein, um Ihren Schlüssel zu veröffentlichen, damit andere ihn finden können.",
    key_publish_step_up_repair_description:
      "Gib dein Passwort ein, um den Identitätsschlüssel deines Kontos zu aktualisieren und die Schlüsselaktualisierung abzuschließen.",
    protection_change_step_up_description:
      "Bestätige dein Passwort, um diese Änderung vorzunehmen.",
    key_publish_step_up_confirm: "Schlüssel veröffentlichen",
    external_key_error_step_up:
      "Bestätigen Sie Ihr Passwort und versuchen Sie es erneut, um Ihren Schlüssel zu veröffentlichen.",
    external_key_error_file_too_large:
      "Diese Datei ist größer als 1 MB. Wählen Sie die Datei, die nur Ihren Schlüssel enthält.",
    external_key_error_rsa_too_large:
      "Dieser RSA-Schlüssel ist länger als 4096 Bit. Aster Mail unterstützt RSA-Schlüssel mit bis zu 4096 Bit.",
    external_key_error_invalid_key_material:
      "Der private Teil dieses Schlüssels passt nicht zu seinem öffentlichen Teil, die Datei ist möglicherweise beschädigt. Exportieren Sie eine neue Kopie des Schlüssels und versuchen Sie es erneut.",
    external_key_error_no_user_id:
      "Dieser Schlüssel hat keine gültige Benutzer-ID. Fügen Sie in der App, mit der Sie den Schlüssel erstellt haben, eine hinzu und importieren Sie ihn dann erneut.",
    external_key_error_aster_key:
      "Diesen Schlüssel hat Aster Mail für Ihr Konto erstellt. Importieren Sie einen Schlüssel, den Sie in einer anderen App erstellt haben.",
    external_key_error_bad_challenge:
      "Die Bestätigungsanfrage ist abgelaufen. Versuchen Sie es erneut.",
    external_key_error_bad_signature:
      "Aster Mail konnte nicht bestätigen, dass dieser Schlüssel Ihnen gehört. Prüfen Sie, ob Sie die richtige Schlüsseldatei gewählt haben, und versuchen Sie es dann erneut.",
    external_key_error_not_available:
      "Das Importieren eines eigenen Schlüssels ist für Ihr Konto nicht verfügbar.",
    external_key_error_account_changed:
      "Sie haben das Konto gewechselt, während der Schlüssel gespeichert wurde. Wechseln Sie zurück zum gewünschten Konto und versuchen Sie es dann erneut.",
    external_key_error_key_changed:
      "Ihr importierter Schlüssel wurde auf einem anderen Gerät geändert. Schließen Sie dieses Fenster und versuchen Sie es erneut.",
    external_key_error_stop_publishing:
      "Aster Mail konnte die Veröffentlichung Ihres Schlüssels nicht beenden. Versuchen Sie es erneut.",
    external_key_revocation_confirm_title: "Widerrufenen Schlüssel speichern?",
    external_key_revocation_confirm_message:
      "Diese Datei widerruft Ihren importierten Schlüssel. Wenn Sie sie speichern, veröffentlicht Aster Mail den Schlüssel nicht mehr, und andere können damit keine neuen E-Mails an Sie verschlüsseln. Bereits empfangene E-Mails können Sie weiterhin lesen.",
    external_key_revocation_confirm: "Widerruf speichern",
    external_key_loading: "Schlüsseleinstellungen werden geladen",
    external_key_expired_short: "Abgelaufen",
    info_fingerprint_title: "Was ist dieser Code?",
    info_fingerprint_description:
      "Ein kurzer Code, der aus Ihrem Verschlüsselungsschlüssel erstellt wird. Wenn die Person, der Sie schreiben, diesen Code mit dem Code auf ihrer Seite vergleicht und er übereinstimmt, können Sie beide sicher sein, dass Ihre Nachrichten privat sind und nicht verändert wurden.",
    info_active_key_title: "Aktiver Schlüssel",
    info_active_key_description:
      "Aster verwendet diesen Schlüssel, um deine E-Mails zu verschlüsseln und zu signieren. Frühere Schlüssel bleiben gespeichert, damit du ältere Nachrichten weiterhin lesen kannst.",
    copy_fingerprint: "Bestätigungscode kopieren",
    copy_public_key: "Öffentlichen Schlüssel kopieren",
    view_public_key: "Öffentlichen Schlüssel anzeigen",
    failed_download_codes:
      "Wiederherstellungscodes konnten nicht heruntergeladen werden. Versuchen Sie es erneut.",
    export_keys: "Schlüssel & Wiederherstellungscodes exportieren",
    recovery_codes: "Wiederherstellungscodes",
    changes_saved_automatically: "Änderungen werden automatisch gespeichert",
    reset: "Zurücksetzen",
    behavior: "Verhalten",
    behavior_description: "Anpassen, wie die App sich verhält",
    developer: "Entwickler",
    developer_description: "Entwicklungswerkzeuge und Debug-Informationen",
    updates: "Aktualisierungen",
    updates_description:
      "Auf App-Updates pruefen und automatische Updates konfigurieren",
    updates_check_now: "Nach Updates suchen",
    updates_checking: "Suche nach Updates...",
    updates_up_to_date: "Sie verwenden die neueste Version",
    updates_check_failed:
      "Es konnte nicht nach Updates gesucht werden. Versuchen Sie es in einem Moment erneut.",
    updates_install_failed:
      "Das Update konnte nicht installiert werden. Versuchen Sie es erneut oder laden Sie die neueste Version unter astermail.org/download herunter.",
    updates_available: "Update verfuegbar: {{version}}",
    updates_current_version: "Aktuelle Version: {{version}}",
    updates_install_and_restart: "Installieren und neu starten",
    updates_installing: "Update wird heruntergeladen... {{percent}}%",
    updates_downloading: "Update wird heruntergeladen...",
    updates_last_checked: "Zuletzt geprueft {{when}}",
    updates_never_checked: "Nie geprueft",
    updates_auto_label: "Automatisch nach Updates suchen",
    updates_auto_description:
      "Aster Mail sucht nach neuen Versionen und benachrichtigt Sie, sobald eine zur Installation bereit ist.",
    updates_release_notes: "Versionshinweise",
    updates_banner_title: "Aster Mail {{version}} ist verfuegbar",
    updates_banner_action: "Jetzt installieren",
    updates_unsupported:
      "Updates werden von Ihrem Betriebssystem oder Browser verwaltet",
    updates_dismiss: "Spaeter",
    updates_card_preparing: "Update wird vorbereitet",
    updates_card_preparing_detail: "Download wird gestartet",
    updates_card_downloading: "Aster Mail {{version}} wird heruntergeladen",
    updates_card_size: "{{downloaded}} von {{total}}",
    updates_card_installing: "Update wird installiert",
    updates_card_installing_detail: "Aster Mail startet gleich neu.",
    updates_card_failed: "Das Update konnte nicht installiert werden",
    updates_card_failed_detail:
      "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    updates_card_available_detail:
      "Aster Mail startet neu, um die Installation abzuschließen.",
    updates_time_left_moment: "Fast fertig",
    updates_time_left_seconds: "Noch etwa {{seconds}} Sek.",
    updates_time_left_minutes: "Noch etwa {{minutes}} Min.",
    updates_try_again: "Erneut versuchen",
    updates_whats_new: "Neuerungen",
    billing: "Abrechnung",
    billing_description: "Abonnement und Zahlungsmethoden verwalten",
    undo_send: "Senden rückgängig machen",
    blocked: "Blockiert",
    blocked_description: "Blockierte Absender verwalten",
    accessibility: "Barrierefreiheit",
    encryption: "Verschlüsselung",
    privacy_and_security: "Datenschutz und Sicherheit",
    addresses: "Aliase und Domains",
    reading_page: "Lesen",
    writing_page: "Schreiben",
    nav_mail: "E-Mail",
    nav_app: "App",
    conversations: "Unterhaltungen",
    message_list: "Nachrichtenliste",
    reactions: "Reaktionen",
    spam_and_blocking: "Spam und Blockierung",
    spam_and_trash: "Spam und Papierkorb",
    keep_reading_pane_open: "Lesebereich geöffnet lassen",
    keep_reading_pane_open_description:
      "Den Lesebereich anzeigen, auch wenn keine Nachricht ausgewählt ist.",
    organize_mail: "E-Mails organisieren",
    plan_and_storage: "Tarif und Speicher",
    import_and_export: "Import und Export",
    hint_security: "Passwort, Anmeldung und Geräte",
    hint_addresses: "Weitere E-Mail-Adressen für dein Konto",
    hint_plan: "Upgrade, Abrechnung und Speicherplatz",
    hint_reading: "Posteingang, Unterhaltungen und Wischgesten",
    hint_writing: "Signatur, Vorlagen und Senden rückgängig machen",
    hint_organize: "Regeln, Weiterleitung und Abwesenheitsnotiz",
    hint_spam: "Spam und blockierte Absender",
    hint_import_and_export: "E-Mails übernehmen oder eine Kopie speichern",
    hint_notifications: "Hinweise und Töne",
    hint_appearance: "Design, Sprache und Textgröße",
    hint_help: "Support kontaktieren und App-Infos",
    more_options: "Weitere Optionen",
    more_options_hint: "Einstellungen, die du selten ändern musst",
    your_devices: "Deine Geräte",
    plan_tab: "Tarif",
    aliases_and_domains: "Aliase und Domains",
    ghost_aliases: "Ghost-Aliase",
    snooze: "Zurückstellen",
    mail_management: "E-Mail-Verwaltung",
    change_appearance: "Erscheinungsbild von Aster ändern",
    security_settings: "Sicherheitseinstellungen",
    login_alerts_sessions_title: "Anmeldebenachrichtigungen & Sitzungen",
    manage_security_description:
      "Kontosicherheit und Authentifizierungseinstellungen verwalten",
    session_timeout: "Sitzungs-Timeout",
    session_timeout_disabled: "Sitzungs-Timeout ist deaktiviert",
    timeout_duration: "Timeout-Dauer",
    timeout_logout_description:
      "Nach dieser Inaktivitätsdauer werden Sie abgemeldet und müssen sich erneut anmelden.",
    login_alerts: "Anmeldewarnungen",
    external_link_warnings: "Externe Link-Warnungen",
    unsubscribe_confirm: "Abmeldebestätigung",
    unsubscribe_confirm_enabled:
      "Vor dem Öffnen der Abmeldeseite eines Absenders nachfragen",
    unsubscribe_confirm_disabled: "Abmeldeseiten öffnen sich ohne Bestätigung",
    external_link_warning_enabled:
      "Warnung anzeigen, bevor externe Links in E-Mails geöffnet werden",
    ipfs_attachment_storage: "IPFS-Anhangspeicher",
    ipfs_enabled_description:
      "Anhänge werden im privaten IPFS-Speicher von Aster gespeichert",
    ipfs_disabled_description:
      "Anhänge im privaten IPFS-Speicher von Aster speichern",
    forward_secrecy: "Vorwärtsgeheimnis",
    forward_secrecy_disable_title: "Forward Secrecy deaktivieren?",
    forward_secrecy_disable_message:
      "Neue Nachrichten verwenden keine rotierenden Schlüssel mehr. Ein später offengelegter Schlüssel kann dann mehr Ihrer E-Mails entschlüsseln. Sie können die Funktion jederzeit wieder aktivieren.",
    login_alerts_disable_title: "Anmeldewarnungen deaktivieren?",
    login_alerts_disable_message:
      "Sie erhalten keine E-Mail mehr, wenn sich ein neues Gerät bei Ihrem Konto anmeldet.",
    turn_off_action: "Deaktivieren",
    forward_secrecy_enabled_description: "Schlüssel rotieren {{frequency}}",
    forward_secrecy_disabled_description:
      "Verschlüsselungsschlüssel für erhöhte Sicherheit automatisch rotieren",
    forward_secrecy_setup_failed:
      "Forward Secrecy konnte nicht aktiviert werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    current_key_status: "Aktueller Schlüsselstatus",
    age: "Alter",
    fingerprint: "Fingerabdruck",
    pgp_key_checking: "PGP-Schlüssel wird gesucht...",
    pgp_key_found: "PGP-Schlüssel gefunden",
    pgp_key_not_found: "Kein PGP-Schlüssel hinterlegt",
    pgp_key_discovered_via: "Gefunden über {source}",
    key_rotation_interval: "Schlüsselrotationsintervall",
    key_history_limit: "Schlüsselverlaufslimit",
    key_history_description:
      "Alte Schlüssel werden aufbewahrt, um ältere E-Mails zu entschlüsseln. Auf unbegrenzt setzen für den vollständigen Verlauf.",
    rotate_keys_now: "Schlüssel jetzt rotieren",
    rotate_keys_description:
      "Verschlüsselungsschlüssel manuell rotieren. Ältere E-Mails bleiben lesbar.",
    rotate_keys_button: "Rotieren",
    password: "Passwort",
    change_password: "Passwort ändern",
    change_password_description: "Kontopasswort ändern",
    password_last_updated: "Zuletzt aktualisiert am {{date}}.",
    current_password: "Aktuelles Passwort",
    new_password: "Neues Passwort",
    confirm_new_password: "Neues Passwort bestätigen",
    enter_current_password: "Aktuelles Passwort eingeben",
    enter_new_password: "Neues Passwort eingeben",
    confirm_new_password_placeholder: "Neues Passwort bestätigen",
    passwords_do_not_match: "Passwörter stimmen nicht überein",
    password_min_length: "Passwort muss mindestens 8 Zeichen lang sein",
    password_max_length: "Passwort muss weniger als 128 Zeichen lang sein",
    user_not_found: "Benutzer nicht gefunden",
    current_password_incorrect: "Aktuelles Passwort ist falsch",
    failed_change_password:
      "Ihr Passwort konnte nicht geändert werden. Versuchen Sie es erneut.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}}-Abonnent",
    plan_badge_thanks: "Vielen Dank, dass Sie {{plan}}-Abonnent sind.",
    alias_reencrypt_failed:
      "Einer Ihrer Aliase konnte nicht sicher neu verschlüsselt werden, daher wurde Ihr Passwort nicht geändert. Entfernen Sie den betroffenen Alias und versuchen Sie es erneut, oder wenden Sie sich an den Support.",
    contact_reencrypt_failed:
      "Einer Ihrer Kontakte konnte nicht sicher neu verschlüsselt werden, daher wurde Ihr Passwort nicht geändert. Entfernen Sie den betroffenen Kontakt und versuchen Sie es erneut, oder wenden Sie sich an den Support.",
    password_change_client_upgrade_required:
      "Diese Version von Aster Mail kann Ihr Passwort nicht ändern. Aktualisieren Sie auf die neueste Version und versuchen Sie es dann erneut.",
    password_change_reencryption_incomplete:
      "Einige Ihrer Aliase wurden nicht vollständig neu verschlüsselt, daher wurde Ihr Passwort nicht geändert. Versuchen Sie es erneut und wenden Sie sich an den Support, wenn das weiterhin auftritt.",
    password_change_fingerprint_mismatch:
      "Diese Sitzung wurde in einem anderen Netzwerk oder Browser gestartet, daher hat Aster Mail Ihr Passwort nicht geändert. Um es zu ändern, melden Sie sich ab, melden Sie sich wieder an und versuchen Sie es erneut.",
    password_change_identity_continuity_required:
      "Aster Mail hat Ihr Passwort nicht geändert, weil die Änderung Verschlüsselungsschlüssel entfernen würde, die Ihre älteren Nachrichten benötigen. Um es erneut zu versuchen, melden Sie sich ab, melden Sie sich wieder an und ändern Sie Ihr Passwort.",
    password_change_data_not_carried:
      "Aster Mail hat dein Passwort nicht geändert, weil sich einige deiner verschlüsselten Daten nicht übernehmen ließen. Es ist nichts verloren gegangen. Melde dich ab, melde dich wieder an und ändere dein Passwort erneut.",
    password_change_vault_changed:
      "Deine Verschlüsselungsschlüssel wurden auf einem anderen Gerät geändert, während du dein Passwort geändert hast. Aster Mail hat dein Passwort deshalb nicht geändert. Versuche es erneut.",
    password_change_code_hint:
      "Optional. Auf einem bestätigten Guard-Gerät wird die Änderung mit einem Code aus deiner Authentifizierungs-App sofort übernommen, statt zurückgehalten zu werden.",
    password_change_vault_out_of_date:
      "Ihr Passwort wurde auf einem anderen Gerät geändert, daher ist diese Sitzung nicht mehr aktuell. Um Ihr Passwort zu ändern, melden Sie sich ab und mit Ihrem aktuellen Passwort wieder an.",
    update_password: "Passwort aktualisieren",
    updating: "Aktualisieren...",
    password_change_encrypted_data_warning:
      "Ihre Labels, Signaturen und Vorlagen werden bei einer Passwortänderung neu verschlüsselt. Wenn die Verbindung dabei abbricht, können diese Daten nicht wiederhergestellt werden.",
    password_change_background_reencrypt_failed:
      "Ihr Passwort wurde geändert, aber ein Teil Ihrer gesendeten Nachrichten und Einstellungen wurde nicht fertig neu verschlüsselt. Wenden Sie sich an den Support, wenn Nachrichten oder Einstellungen unlesbar wirken.",
    previous_password: "Vorheriges Passwort",
    password_change_sent_mail_locked:
      "Ihr Passwort wurde geändert. {{count}} gesendete E-Mails waren mit einem früheren Passwort verschlüsselt und wurden nicht aktualisiert. Wählen Sie zum Entsperren Daten wiederherstellen im Banner oben in Ihrem Posteingang.",
    password_changed_signing_out: "Passwort geändert. Sie werden abgemeldet...",
    password_changed_success: "Passwort geändert",
    session_security: "Sitzungssicherheit",
    browsers_and_devices: "Browser und Geräte",
    session_privacy_description:
      "Zum Schutz Ihrer Privatsphäre verfolgen wir keine Sitzungsdetails oder Geräteinformationen",
    sign_out_everywhere: "Überall sonst abmelden",
    signing_out: "Abmelden...",
    sign_out_description:
      "Dies meldet Sie von allen anderen Geräten und Browsern ab",
    sign_out_everywhere_confirm:
      "Überall sonst abmelden? Dadurch werden alle anderen aktiven Sitzungen beendet.",
    sign_out_everywhere_success: "Von {{count}} anderen Sitzung(en) abgemeldet",
    failed_sign_out:
      "Andere Sitzungen konnten nicht abgemeldet werden. Versuchen Sie es erneut.",
    active_now: "Gerade aktiv",
    minutes_ago: "vor {{count}} Minuten",
    minutes_ago_one: "vor {{count}} Minute",
    hours_ago: "vor {{count}} Stunden",
    hours_ago_one: "vor {{count}} Stunde",
    days_ago: "vor {{count}} Tagen",
    days_ago_one: "vor {{count}} Tag",
    this_device: "Dieses Gerät",
    signed_in_date: "Angemeldet am {{date}}",
    sign_out: "Abmelden",
    sign_out_all_other: "Alle anderen Sitzungen abmelden",
    sign_out_device_confirm:
      "{{device}} abmelden? Für eine erneute Anmeldung wird Ihr Passwort benötigt.",
    sign_out_session_confirm: "Diese Sitzung abmelden?",
    no_active_sessions: "Keine aktiven Sitzungen gefunden",
    failed_load_sessions:
      "Sitzungen konnten nicht geladen werden. Versuchen Sie es erneut.",
    failed_load_security_status:
      "Ihre Sicherheitseinstellungen konnten nicht geladen werden. Versuchen Sie es erneut.",
    load_more_sessions: "{{count}} weitere Sitzungen laden",
    load_more_sessions_one: "{{count}} weitere Sitzung laden",
    two_fa_enabled: "Aktiviert ({{count}} Backup-Codes verbleibend)",
    two_fa_enabled_one: "Aktiviert ({{count}} Backup-Code verbleibend)",
    notifications_enabled: "Benachrichtigungen aktiviert",
    notifications_blocked: "Benachrichtigungen blockiert",
    notifications_not_supported: "Nicht unterstützt",
    permission_required: "Berechtigung erforderlich",
    notifications_enabled_description:
      "Sie erhalten Desktop-Benachrichtigungen für neue E-Mails",
    notifications_blocked_description:
      "Aktivieren Sie Benachrichtigungen in Ihren Browsereinstellungen",
    notifications_unsupported_description:
      "Ihr Browser unterstützt keine Benachrichtigungen",
    permission_required_description:
      "Berechtigung erteilen, um Benachrichtigungen zu erhalten",
    channels: "Kanäle",
    desktop: "Desktop",
    show_desktop_notifications: "Desktop-Benachrichtigungen anzeigen",
    blocked_by_browser: "Vom Browser blockiert",
    blocked_by_os: "In den Systemeinstellungen für Mitteilungen aktivieren",
    open_system_notification_settings: "Einstellungen öffnen",
    sound_new_notifications: "Ton bei neuen Benachrichtigungen abspielen",
    badge_count_setting: "Ungelesen-Kennzeichen",
    badge_count_setting_description:
      "Anzahl ungelesener Nachrichten auf dem App-Symbol anzeigen",
    push: "Push",
    events: "Ereignisse",
    new_emails: "Neue E-Mails",
    new_email_description: "Wenn Sie eine neue E-Mail erhalten",
    replies: "Antworten",
    replies_description: "Wenn jemand auf Ihre E-Mail antwortet",
    toast_position: "Benachrichtigungsposition",
    toast_position_description:
      "Wo Benachrichtigungen auf dem Bildschirm erscheinen",
    toast_position_top: "Oben",
    toast_position_top_right: "Oben rechts",
    toast_position_middle: "Mitte",
    toast_position_bottom_right: "Unten rechts",
    toast_position_top_left: "Oben links",
    toast_position_bottom_left: "Unten links",
    toast_duration: "Benachrichtigungsdauer",
    toast_duration_description:
      "Wie lange Benachrichtigungen auf dem Bildschirm bleiben",
    toast_duration_default: "Standard (2 s)",
    toast_duration_long: "Lang (5 s)",
    toast_duration_longer: "Länger (10 s)",
    toast_duration_longest: "Am längsten (20 s)",
    notification_content: "Inhalt der Benachrichtigung",
    notification_content_description:
      "Legen Sie fest, was Benachrichtigungen über neue E-Mails verraten",
    notification_content_full: "Absender und Betreff",
    notification_content_sender: "Nur Absender",
    notification_content_hidden: "Weder Absender noch Betreff",
    send_test_notification: "Testbenachrichtigung senden",
    test_notification_blocked:
      "Aktivieren Sie Desktop-Benachrichtigungen, um sie zu testen.",
    quiet_hours: "Ruhezeiten",
    enable_quiet_hours: "Ruhezeiten aktivieren",
    from: "Von",
    to: "Bis",
    behavior_shortcuts: "Verhalten & Tastenkürzel",
    mark_as_read: "Als gelesen markieren",
    mark_as_read_description: "Wann E-Mails als gelesen markiert werden",
    emails_per_page: "E-Mails pro Seite",
    emails_per_page_description:
      "Anzahl der pro Seite angezeigten E-Mails im Posteingang, Archiv und anderen Ordnern",
    continuous_scrolling: "Endloses Scrollen",
    continuous_scrolling_description:
      "Lädt beim Scrollen weitere E-Mails, statt sie seitenweise anzuzeigen",
    immediately: "Sofort",
    after_1_second: "Nach 1 Sekunde",
    after_3_seconds: "Nach 3 Sekunden",
    never_manual: "Nie (nur manuell)",
    auto_advance: "Nach Archivieren oder Löschen",
    reactions_enabled: "Reaktionen",
    reactions_enabled_description:
      "Erlaubt Emoji-Reaktionen auf Nachrichten und zeigt Reaktionen anderer an",
    auto_advance_description:
      "Welche E-Mail nach dem Archivieren oder Löschen geöffnet wird",
    auto_advance_next: "Zur nächsten E-Mail",
    auto_advance_previous: "Zur vorherigen E-Mail",
    auto_advance_back: "Zurück zur E-Mail-Liste",
    reading_pane_position: "Position des Lesebereichs",
    reading_pane_description: "Wo die E-Mail-Vorschau angezeigt wird",
    right_side: "Rechte Seite",
    bottom: "Unten",
    hidden_click_to_open: "Ausgeblendet (klicken zum Öffnen)",
    default_reply: "Standard-Antwort",
    default_reply_description: "Standardaktion beim Beantworten von E-Mails",
    reply_to_sender: "Dem Absender antworten",
    reply_to_all: "Allen antworten",
    force_dark_mode_emails: "Dunkelmodus für E-Mails erzwingen",
    force_dark_mode_emails_description:
      "E-Mail-Inhalte im Dunkelmodus rendern, solange Aster das dunkle Design nutzt, und das ursprüngliche Styling der E-Mail überschreiben",
    translation: "Übersetzung",
    translate_incoming: "Eingehende Mail übersetzen",
    translate_incoming_description:
      "Nachrichten in anderen Sprachen auf Ihrem Gerät übersetzen.",
    translate_incoming_info:
      "Die Übersetzung läuft vollständig auf Ihrem Gerät mit selbst gehosteten Modellen. Nichts, was Sie lesen, wird jemals an einen Übersetzungsdienst gesendet.",
    translate_off: "Aus",
    translate_ask: "Jedes Mal fragen",
    translate_always: "Immer übersetzen",
    translate_my_languages: "Sprachen, die Sie lesen",
    translate_my_languages_description:
      "Sprachen, die Sie bereits lesen. Im Modus „Jedes Mal fragen“ bietet Aster nicht an, diese zu übersetzen. Damit eine Sprache auch im Modus „Immer übersetzen“ unangetastet bleibt, fügen Sie sie zu „Nie übersetzen“ hinzu.",
    translate_never_languages: "Nie übersetzen",
    translate_never_languages_description:
      "Mail in diesen Sprachen in keinem Modus übersetzen.",
    translate_add_language: "Sprache hinzufügen",
    translate_auto_detected: "Automatisch von Ihrem Gerät erkannt",
    translate_confirm_title: "Übersetzung aktivieren?",
    translate_confirm_description:
      "Aster übersetzt E-Mails auf Ihrem Gerät, sodass nichts, was Sie lesen, an einen Übersetzungsdienst gesendet wird. Wenn Sie zum ersten Mal aus einer Sprache übersetzen, lädt Aster ein Sprachpaket von 20 bis 55 MB herunter und behält es auf diesem Gerät. Sie können Pakete jederzeit entfernen.",
    translate_confirm_enable: "Aktivieren",
    translation_packs: "Heruntergeladene Sprachpakete",
    translation_packs_description:
      "Sprachpakete werden auf diesem Gerät gespeichert. Entfernen Sie ein Paket, um Speicherplatz freizugeben. Aster lädt es beim nächsten Übersetzen dieser Sprache erneut herunter.",
    translation_packs_empty:
      "Sie haben noch keine Sprachpakete heruntergeladen.",
    translation_packs_total: "{{size}} auf diesem Gerät belegt",
    translation_packs_remove: "Entfernen",
    translation_packs_remove_all: "Alle entfernen",
    translation_packs_unavailable:
      "Dieser Browser kann keine Sprachpakete speichern, daher lädt Aster sie bei jeder Übersetzung erneut herunter.",

    block_external_content: "Externe Inhalte blockieren",
    block_external_content_description:
      "Externe Inhalte blockieren, bis Sie sie laden möchten",
    blocking_mode: "Blockierungsmodus",
    trackers_only: "Nur Tracker",
    images_only: "Nur Bilder",
    images_and_trackers: "Bilder & Tracker",
    enable_undo_send: "Senden rückgängig machen aktivieren",
    sent_mail: "Gesendete E-Mails",
    save_sent_copies: "Gesendete E-Mails speichern",
    save_sent_copies_description:
      "Speichere eine Kopie jeder gesendeten Nachricht im Ordner „Gesendet“. Wenn diese Option deaktiviert ist, behält Aster Mail nach der Zustellung keine Kopie.",
    save_sent_copies_failed:
      "Die Einstellung für gesendete E-Mails konnte nicht geändert werden. Versuche es erneut.",
    undo_send_delay_description:
      "Senden von E-Mails verzögern, damit Sie es bei Bedarf rückgängig machen können",
    cancellation_period: "Stornierungszeitraum",
    cancellation_period_description:
      "Zeitfenster zum Abbrechen einer gesendeten E-Mail ({{min}}-{{max}} Sekunden)",
    protected_folders: "Geschützte Ordner",
    protected_folders_description:
      "Konfigurieren Sie das Verhalten passwortgeschützter Ordner",
    folder_lock_mode: "Ordner-Sperrmodus",
    lock_mode_session: "Für Sitzung entsperrt",
    lock_mode_on_leave: "Beim Verlassen sperren",
    auto_save_recipients_to_contacts:
      "Letzte Empfänger automatisch als Kontakte speichern",
    auto_save_recipients_to_contacts_description:
      "E-Mail-Adressen, an die Sie senden, automatisch als Kontakte hinzufügen",
    confirmations: "Bestätigungen",
    confirm_actions_description: "Vor diesen Aktionen um Bestätigung bitten",
    confirm_delete: "Löschen bestätigen",
    confirm_archive: "Archivieren bestätigen",
    confirm_archive_description: "Vor dem Archivieren von E-Mails bestätigen",
    confirm_spam: "Spam bestätigen",
    advanced: "Erweitert",
    advanced_description: "Einstellungen für fortgeschrittene Benutzer",
    developer_mode: "Entwicklermodus",
    developer_mode_description:
      "Entwickler-Tab mit Build-Infos, Krypto-Status und Debug-Tools anzeigen",
    launch_at_login: "Aster Mail bei der Anmeldung öffnen",
    launch_at_login_description:
      "Aster Mail startet, wenn du dich an deinem Computer anmeldest, damit neue E-Mails ankommen, ohne dass du die App zuerst öffnest.",
    start_minimized: "Minimiert starten",
    start_minimized_description:
      "Wenn Aster Mail bei der Anmeldung startet, läuft es ohne Fenster im Hintergrund. Klicke zum Öffnen auf das Symbol im Infobereich oder in der Menüleiste.",
    launch_at_login_move_to_applications:
      "Damit Aster Mail bei der Anmeldung startet, bewege es zuerst in den Ordner „Programme“.",
    launch_at_login_reason:
      "Aster Mail bei der Anmeldung öffnen, damit neue E-Mails im Hintergrund ankommen.",
    close_to_tray: "Beim Schliessen des Fensters weiterlaufen",
    close_to_tray_description:
      "Aster Mail bleibt im Infobereich, damit neue Mail weiterhin ankommt. Schalte dies aus, um beim Schliessen des Fensters zu beenden.",
    hide_dock_on_close: "Beim Schließen des Fensters aus dem Dock ausblenden",
    hide_dock_on_close_description:
      "Wenn du das Fenster schließt, verschwindet Aster Mail aus dem Dock und dem App-Umschalter und läuft in der Menüleiste weiter. Klicke auf das Symbol in der Menüleiste, um es wieder zu öffnen.",
    download_location: "Speicherort für Downloads",
    download_location_description:
      "Wähle den Ordner, in dem heruntergeladene Dateien gespeichert werden.",
    download_location_change: "Ändern",
    download_location_reset: "Zurücksetzen",
    download_location_changed:
      "Downloads werden jetzt im gewählten Ordner gespeichert.",
    download_location_reset_done:
      "Downloads werden jetzt im Ordner „Downloads“ gespeichert.",
    download_location_unwritable:
      "In diesem Ordner kannst du keine Downloads speichern. Wähle einen anderen Ordner.",
    download_location_unavailable:
      "Dieser Ordner ist nicht verfügbar. Bis er wieder verfügbar ist, werden Downloads im Ordner „Downloads“ gespeichert.",
    time_format: "Zeitformat",
    time_format_description: "Wählen Sie, wie die Uhrzeit angezeigt wird",
    twelve_hours: "12 Stunden",
    twenty_four_hours: "24 Stunden",
    email_view_mode: "E-Mail-Ansichtsmodus",
    popup: "Pop-up-Fenster",
    split_view: "Geteilte Ansicht",
    split_view_description: "Zeigt E-Mail-Liste und Vorschau nebeneinander",
    full_page: "Ganze Seite",
    build_info: "Build-Informationen",
    release: "Version",
    build: "Build",
    environment: "Umgebung",
    platform: "Plattform",
    crypto_status: "Kryptographischer Status",
    vault: "Tresor",
    loaded: "Geladen",
    not_loaded: "Nicht geladen",
    passphrase: "Passwort",
    cached: "Zwischengespeichert",
    not_cached: "Nicht zwischengespeichert",
    key_age: "Schlüsselalter",
    wkd: "WKD",
    published: "Veröffentlicht",
    not_published: "Nicht veröffentlicht",
    keyserver: "Schlüsselserver",
    session_account: "Sitzung & Konto",
    user_id: "Benutzer-ID",
    session_duration: "Sitzungsdauer",
    user_agent: "User-Agent",
    email_statistics: "E-Mail-Statistiken",
    total_emails: "E-Mails insgesamt",
    archived: "Archiviert",
    custom_folders: "Benutzerdefinierte Ordner",
    storage: "Speicher",
    performance: "Leistung",
    page_load: "Seitenladezeit",
    dom_ready: "DOM bereit",
    js_heap: "JS-Heap",
    screen: "Bildschirm",
    viewport: "Ansichtsfenster",
    network: "Netzwerk",
    status: "Status",
    online: "Online",
    connection: "Verbindung",
    speed: "Geschwindigkeit",
    latency: "Latenz",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Aktionen",
    export_debug_report: "Debug-Bericht exportieren",
    refresh_crypto_status: "Krypto-Status aktualisieren",
    force_reload: "Neuladen erzwingen",
    unregister_service_workers: "Service Worker abmelden",
    clear_cache_reload: "Gesamten Cache leeren & neu laden",
    clear_cache_confirm_message:
      "Dadurch werden zwischengespeicherte Daten auf diesem Gerät gelöscht und Aster Mail wird neu geladen. Sie müssen sich möglicherweise erneut anmelden.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Spielt Aster-Töne ab, wenn du E-Mails sendest oder das Senden rückgängig machst, eine Nachricht beginnst, Dateien anhängst, E-Mails archivierst oder verschiebst und wenn ein Fehler auftritt.",
    notification_sound: "Benachrichtigungston",
    current_plan: "Aktueller Tarif",
    free: "Kostenlos",
    available_plans: "Verfügbare Pläne",
    current: "Aktuell",
    manage_payment: "Zahlung verwalten",
    reactivate: "Reaktivieren",
    manage_plan: "Tarif verwalten",
    manage_plan_description: "Änderungen an Ihrem Abonnement vornehmen",
    cancel_plan_warning:
      "Sie behalten Premium-Funktionen bis zum Ende dieses Abrechnungszeitraums, danach wechselt Ihr Tarif auf Frei. Ihre Mails, Kontakte und Einstellungen bleiben Ihnen erhalten.",
    cancel_plan: "Plan kündigen",
    billing_history: "Abrechnungsverlauf",
    billing_status_active: "Aktiv",
    billing_status_renews: "Verlängert sich am {{date}}",
    billing_status_pauses: "Pausiert ab {{date}}",
    billing_status_lifetime: "Lebenslang",
    billing_lifetime_note:
      "Dieser Tarif verlängert sich nie, und Sie zahlen nie wieder dafür. Um ihn zu ändern, wenden Sie sich an den Aster-Support.",
    billing_status_ending: "Endet am {{date}}",
    billing_status_attention: "Zahlung erfordert Aufmerksamkeit",
    billing_member_since: "Mitglied seit {{date}}",
    billing_keep_title: "Tarif behalten",
    billing_payment_method: "Zahlungsmethode",
    billing_switch_yearly_subtitle:
      "{{monthly}}/Monat, {{yearly}} pro Jahr abgerechnet",
    billing_save_amount: "{{amount}} sparen",
    billing_term_heading: "Abrechnungszeitraum",
    billing_pay_yearly: "Jährlich zahlen",
    billing_pay_monthly: "Monatlich zahlen",
    billing_billed_yearly_total: "{{amount}} pro Jahr abgerechnet",
    billing_billed_monthly: "Monatliche Abrechnung",
    billing_save_percent: "{{percent}} % sparen",
    billing_select_plan_hint: "Wähle einen Tarif, um fortzufahren",
    billing_addon_active: "Aktiv",
    billing_addon_ending: "Läuft aus",
    billing_addon_ends: "Endet am {{date}}",
    billing_add_storage_summary: "{{size}} Speicher hinzufügen",
    billing_storage_status_ok: "Ausreichend Speicherplatz",
    billing_storage_status_near: "Fast voll",
    billing_storage_status_full: "Handlung erforderlich",
    billing_storage_status_full_tip:
      "Sie haben das Limit Ihres Tarifs erreicht. Führen Sie ein Upgrade durch, um mehr hinzuzufügen.",
    billing_storage_status_near_tip:
      "Sie haben das Limit Ihres Tarifs fast erreicht.",
    billing_upgrade_note: "Jederzeit kündbar. Deine E-Mails bleiben bei dir.",
    billing_thanks_title: "Danke, dass du Aster unterstützt",
    billing_thanks_body:
      "Deine Unterstützung hilft einem kleinen Team, Aster weiterzuentwickeln.",
    billing_thanks_free_title: "Danke, dass du Aster nutzt",
    billing_thanks_free_body:
      "Ein kleines Team entwickelt Aster mit Sorgfalt. Führe jederzeit ein Upgrade durch, wenn du mehr Speicher, Aliasse oder eigene Domains brauchst.",
    billing_addons_subtitle: "Mehr Speicher, gleicher Tarif",
    billing_support_subtitle: "Schreib dem Team eine Nachricht",
    billing_upsell_title: "Mehr mit {{name}}",
    billing_upsell_price: "Ab {{price}} pro Monat, jährliche Abrechnung",
    billing_advantages_title_paid: "Was dein Tarif enthält",
    billing_advantages_title_free: "Was du mit {{name}} bekommst",
    billing_see_all_features: "Alle Funktionen von {{name}} ansehen",
    billing_compare_all_plans_subtitle:
      "Einzel- und Familientarife, monatlich oder jährlich",
    billing_usage_upgrade_hint: "Upgrade für mehr Platz",
    usage_in_use: "{{current}} in Verwendung",
    billing_credits_subtitle: "Guthaben und Aufladungen",
    billing_academic_subtitle: "Mit einer Hochschul-E-Mail sparen",
    billing_history_empty:
      "Noch keine Rechnungen. Deine Zahlungen erscheinen hier nach der ersten Abbuchung.",
    billing_invoice_count: "{{count}} Rechnungen",
    billing_invoice_count_one: "{{count}} Rechnung",
    billing_invoice_count_other: "{{count}} Rechnungen",
    billing_addons_active_count: "{{count}} aktiv",
    billing_addons_active_count_one: "{{count}} aktiv",
    billing_addons_active_count_other: "{{count}} aktiv",
    academic_status_none: "Nicht beantragt",
    academic_status_pending: "Wartet auf Bestätigung",
    academic_status_verified: "Bestätigt",
    billing_plan_heading: "Tarif",
    billing_hide_plans: "Tarife ausblenden",
    billing_cancel_notice_title: "Ihr Tarif wird gekündigt",
    billing_cancel_notice_body:
      "Ihr Tarif endet am {{date}}. Danach wechselt Ihr Konto zum kostenlosen Tarif.",
    billing_renewals_heading: "Verlängerungen",
    billing_amount: "Betrag",
    billing_desc_payment_failed: "Zahlung fehlgeschlagen",
    billing_desc_refund_processed: "Rückerstattung verarbeitet",
    billing_desc_payment_disputed: "Zahlung angefochten: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, Laufzeit {{months}} Monate, bezahlt mit {{currency}} auf {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, Laufzeit {{months}} Monate, gutgeschrieben in {{currency}} auf {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, Laufzeit {{months}} Monate, im Voraus mit Krypto bezahlt",
    credit_desc_applied_invoice: "Auf eine Rechnung angewendet",
    credit_desc_applied_storage: "Auf ein Speicher-Add-on angewendet",
    credit_desc_applied_subscription_checkout: "Auf einen Abo-Kauf angewendet",
    credit_desc_applied_subscription_payment: "Auf eine Abo-Zahlung angewendet",
    credit_desc_returned_checkout_not_started:
      "Erstattet, weil der Bezahlvorgang nicht starten konnte",
    credit_desc_returned_checkout_incomplete:
      "Erstattet, weil der Bezahlvorgang nicht abgeschlossen wurde",
    credit_desc_returned_payment_failed:
      "Erstattet, weil die verzögerte Zahlung fehlgeschlagen ist",
    credit_desc_reversed_invoice_voided:
      "Storniert, weil die Rechnung annulliert wurde",
    credit_desc_reversed_refunded:
      "Storniert, weil der Kauf erstattet oder angefochten wurde",
    credit_desc_referral_commission:
      "Empfehlungsprovision für das Abo einer befreundeten Person",
    credit_desc_reversal_crypto_overpayment:
      "Stornierung eines Krypto-Überzahlungsguthabens",
    credit_desc_reversal_prepaid_residual:
      "Stornierung eines Guthabens aus einem Tarifwechsel",
    credit_desc_unused_prepaid:
      "Ungenutzte vorausbezahlte Zeit aus Ihrem vorherigen Tarif",
    credit_desc_purchased: "{{amount}} an Guthaben gekauft",
    credit_desc_referral_reversed: "Empfehlungsprovision storniert: {{reason}}",
    credit_desc_install_bonus: "Installationsbonus für die Desktop-App",
    credit_desc_crypto_overpayment:
      "Krypto-Überzahlungsguthaben in {{currency}} auf {{chain}}",
    storage_limit_exceeded: "Ihr Speicher ist voll.",
    storage_limit_description:
      "Neue Mails sind pausiert, bis Sie Speicherplatz freigeben. Um wieder Mails zu empfangen, löschen Sie einige E-Mails oder führen Sie ein Upgrade Ihres Tarifs durch. Ihre bestehenden Mails sind sicher.",
    cancel_subscription: "Abonnement kündigen",
    cancel_subscription_description:
      "Ihr Abonnement bleibt bis zum Ende des aktuellen Abrechnungszeitraums aktiv. Danach wird Ihr Konto auf den kostenlosen Plan umgestellt.",
    keep_plan: "Plan behalten",
    cancelling: "Wird gekündigt...",
    continue_to_checkout: "Weiter zur Kasse",
    redirect_payment_description:
      "Sie werden zu unserem sicheren Zahlungsanbieter weitergeleitet, um Ihren Kauf abzuschließen.",
    billing_unavailable:
      "Zahlungen sind vorübergehend nicht verfügbar. Versuchen Sie es in einigen Minuten erneut.",
    checkout_rate_limited:
      "Zu viele Versuche. Warten Sie eine Minute und versuchen Sie es erneut.",
    checkout_already_active:
      "Sie haben bereits ein aktives Abonnement. Aktualisieren Sie die Seite, um es zu sehen.",
    checkout_session_mismatch:
      "Ihre Sitzung wurde in einem anderen Netzwerk oder Browser gestartet. Melden Sie sich ab, wieder an und versuchen Sie es erneut.",
    checkout_family_group_member:
      "Sie gehören bereits zu einer Familiengruppe. Verlassen Sie sie, bevor Sie eine neue erstellen.",
    checkout_family_plan_active:
      "Ihr Familientarif ist bereits aktiv. Aktualisieren Sie die Seite, um ihn zu sehen.",
    checkout_crypto_open_invoice_limit:
      "Sie haben zu viele offene Krypto-Rechnungen. Schließen Sie eine ab oder stornieren Sie sie und versuchen Sie es erneut.",
    checkout_crypto_active_card:
      "Kündigen Sie Ihr Kartenabo, bevor Sie mit Krypto bezahlen.",
    checkout_unpaid_subscription:
      "Ihre letzte Rechnung ist offen. Begleichen Sie sie unter Einstellungen, Abrechnung, und versuchen Sie es erneut.",
    checkout_pending_cancellation:
      "Ihr Abo ist zur Kündigung vorgemerkt. Aktivieren Sie die Verlängerung wieder, bevor Sie den Tarif wechseln.",
    checkout_duplicate_subscription:
      "Sie haben dieses Abo bereits. Aktualisieren Sie die Seite, um es zu sehen.",
    checkout_provider_unreachable:
      "Unser Zahlungsanbieter antwortet nicht. Warten Sie eine Minute und versuchen Sie es erneut. Es wurde nichts abgebucht.",
    checkout_sca_required:
      "Ihre Bank muss diese Zahlung bestätigen. Folgen Sie der Aufforderung Ihrer Bank und versuchen Sie es erneut.",
    checkout_card_declined:
      "Ihre Bank hat die Karte abgelehnt. Verwenden Sie eine andere Karte oder wenden Sie sich an Ihre Bank.",
    checkout_collection_failed:
      "Die Zahlung konnte nicht eingezogen werden. Aktualisieren Sie Ihre Zahlungsmethode unter Einstellungen, Abrechnung, und versuchen Sie es erneut.",
    plan_not_available:
      "Dieser Tarif ist derzeit nicht zum Kauf verfügbar. Wählen Sie einen anderen Tarif oder schauen Sie später wieder vorbei.",
    failed_checkout:
      "Der Checkout konnte nicht geöffnet werden. Versuchen Sie es erneut. Ihre Abrechnung ist unverändert.",
    failed_billing_portal:
      "Das Abrechnungsportal konnte nicht geöffnet werden. Versuchen Sie es erneut. Ihr Tarif ist unverändert.",
    subscription_cancelled:
      "Abonnement gekündigt. Es bleibt bis zum Ende des Abrechnungszeitraums aktiv.",
    failed_cancel_subscription:
      "Ihr Abonnement konnte nicht gekündigt werden. Versuchen Sie es erneut. Ihr Tarif ist weiterhin aktiv.",
    subscription_reactivated: "Abonnement reaktiviert",
    failed_reactivate:
      "Ihr Tarif konnte nicht reaktiviert werden. Versuchen Sie es erneut.",
    payment_failed_warning:
      "Die letzte Belastung Ihrer Zahlungsmethode ist nicht durchgegangen. Um Ihren Tarif zu behalten, aktualisieren Sie sie unter Einstellungen, Abrechnung. Ihre Mails sind nicht betroffen.",
    daily: "Täglich",
    weekly: "Wöchentlich",
    biweekly: "Zweiwöchentlich",
    monthly: "Monatlich",
    unlimited: "Unbegrenzt",
    test_notification: "Testbenachrichtigung",
    test_notification_body: "Dies ist eine Testbenachrichtigung von Aster Mail",
    five_minutes: "5 Minuten",
    fifteen_minutes: "15 Minuten",
    thirty_minutes: "30 Minuten",
    one_hour: "1 Stunde",
    two_hours: "2 Stunden",
    four_hours: "4 Stunden",
    eight_hours: "8 Stunden",
    five_keys: "5 Schlüssel",
    ten_keys: "10 Schlüssel",
    twenty_five_keys: "25 Schlüssel",
    auto_lock_after: "Nach {{duration}} Inaktivität automatisch sperren",
    hours: "{{count}} Stunden",
    hours_one: "{{count}} Stunde",
    days: "{{count}} Tage",
    days_one: "{{count}} Tag",
    downgrade: "Herabstufen",
    upgrade_to: "Upgrade auf {{name}}",
    get_plan: "{{name}} holen",
    save_percent: "{{percent}} % sparen",
    downgrade_to: "Downgrade auf {{name}}",
    payment: "Zahlung",
    cancels: "Endet",
    renews: "Verlängert sich",
    your_feedback: "Feedback senden",
    feedback_placeholder:
      "Beschreiben Sie Ihre Idee oder das Problem, das Sie gefunden haben",
    feedback_not_encrypted:
      "Feedback ist nicht Ende-zu-Ende-verschlüsselt. Geben Sie daher keine Passwörter, Wiederherstellungscodes oder andere private Informationen an.",
    feedback_support_notice:
      "Dieses Formular ist für Feedback, Ideen und Fehlerberichte gedacht. Bei Fragen oder für Hilfe mit Ihrem Konto senden Sie stattdessen eine E-Mail an das Support-Team unter {{ email }}.",
    feedback_intro:
      "Teilen Sie eine Idee, melden Sie einen Fehler oder sagen Sie dem Aster-Team Ihre Meinung. Feedback erstellt keine Supportanfrage. Wenn Sie Hilfe oder eine Antwort benötigen, kontaktieren Sie den Support.",
    support_intro:
      "Wenn Sie Hilfe zu Ihrem Konto, zur Abrechnung oder bei einem Problem benötigen, das Sie nicht selbst lösen können, schreiben Sie dem Support-Team eine E-Mail.",
    support_email_label: "Support per E-Mail",
    support_help_label: "Hilfecenter",
    support_help_desc:
      "Finden Sie Anleitungen und Antworten auf häufige Fragen.",
    support_status_label: "Dienststatus",
    support_status_desc: "Prüfen Sie, ob bei Aster eine Störung vorliegt.",
    support_security_label: "Sicherheitsproblem melden",
    sending: "Senden...",
    send_feedback_button: "Feedback senden",
    thank_you_feedback: "Vielen Dank für Ihr Feedback!",
    feedback_category_general: "Feedback",
    feedback_category_idea: "Idee",
    feedback_category_bug: "Fehler",
    please_log_in_feedback: "Um Feedback zu senden, melden Sie sich an.",
    other_ways_to_reach: "Support kontaktieren",
    reset_to_defaults: "Auf Standard zurücksetzen",
    section_reset: "Abschnitt auf Standard zurückgesetzt",
    reset_all_confirm: "Alle Einstellungen auf Standard zurücksetzen?",
    reset_section_confirm: "Diesen Abschnitt zurücksetzen?",
    reset_all_type_confirm:
      "Dadurch werden alle Ihre Einstellungen zurückgesetzt. Geben Sie zur Bestätigung RESET ein.",
    type_to_confirm: "Geben Sie {{text}} zur Bestätigung ein.",
    confirm_reset: "Zurücksetzen bestätigen",
    delete_account_title: "Konto löschen",
    delete_account_description:
      "Alle Ihre E-Mails, Ordner, Kontakte und Verschlüsselungsschlüssel werden dauerhaft gelöscht. Sie können keine mit diesem Konto verknüpften Daten wiederherstellen.",
    type_delete_confirm: "Zur Bestätigung der Löschung geben Sie ein",
    type_to_confirm_placeholder: "Zur Bestätigung eingeben",
    enter_password_confirm: "Geben Sie Ihr Passwort zur Bestätigung ein:",
    verifying_credentials: "Anmeldedaten werden überprüft...",
    failed_verify_credentials:
      "Falsches Passwort. Versuchen Sie es erneut. Ihr Konto bleibt unverändert.",
    deleting_account: "Konto wird gelöscht...",
    failed_delete_account:
      "Ihr Konto konnte nicht gelöscht werden. Prüfen Sie Ihr Passwort und versuchen Sie es erneut. Ihr Konto bleibt unverändert.",
    "connection.title": "Verbindung",
    "connection.description":
      "Wählen Sie, wie Sie sich mit den Aster-Diensten verbinden",
    "connection.title_info":
      "Aster unterstützt mehrere Routen zu seinen Servern. Die gewählte Route bestimmt, wer Ihre IP-Adresse sieht und wie Anfragen zu uns gelangen. Ihre Nachrichten bleiben in jedem Fall Ende-zu-Ende-verschlüsselt.",
    "connection.direct": "Direkt",
    "connection.direct_description":
      "Ihr Gerät verbindet sich direkt mit den Aster-Servern. Dies ist die schnellste Option, aber Aster kann Ihre IP-Adresse sehen.",
    "connection.tor": "Tor",
    "connection.tor_description": "Datenverkehr über das Tor-Netzwerk leiten",
    "connection.tor_snowflake": "Tor mit Snowflake",
    "connection.tor_snowflake_description":
      "Snowflake-Brücken für Zensurresistenz verwenden",
    "connection.cdn_relay": "CDN-Relay",
    "connection.cdn_relay_description":
      "Anfragen laufen über ein Relay, das Aster bei Cloudflare betreibt, bevor sie die Aster-Server erreichen. Für Ihr Netzwerk sieht der Datenverkehr wie normaler CDN-Verkehr aus, was dort helfen kann, wo Aster blockiert ist. Aster sieht Ihre IP-Adresse weiterhin. Um sie vor Aster zu verbergen, verwenden Sie Tor.",
    "connection.status_connected": "Verbunden",
    "connection.status_connecting": "Verbindung wird hergestellt...",
    "connection.status_error":
      "Verbindung verloren. Ein erneuter Versuch erfolgt automatisch.",
    "connection.status_disconnected": "Getrennt",
    "connection.tor_unavailable_fallback":
      "Tor ist in Aster Mail nicht verfügbar, daher verbinden Sie sich jetzt direkt. Um Tor zu nutzen, öffnen Sie Aster Mail im Tor Browser.",
    "connection.relay_unavailable_fallback":
      "Das CDN-Relay ist unter dieser Adresse nicht verfügbar, daher verbinden Sie sich jetzt direkt.",
    "connection.tor_blocked":
      "Tor ist ausgeschaltet, daher hat Aster diese Anfrage blockiert, damit Ihr Datenverkehr nicht offengelegt wird. Um sie zuzulassen, schalten Sie Tor ein.",
    "connection.tor_blocked_connecting":
      "Tor verbindet sich noch, daher hat Aster diese Anfrage blockiert, damit Ihr Datenverkehr nicht offengelegt wird. Warten Sie, bis Tor verbunden ist, und versuchen Sie es dann erneut.",
    "connection.requires_native_app":
      "Verfügbar in den Desktop- und mobilen Apps",
    "connection.requires_desktop_app": "Verfügbar in der Desktop-App",
    "connection.coming_soon": "Demnächst verfügbar",
    domain_ownership_verification: "Domainbesitz-Überprüfung",
    txt_record: "TXT-Eintrag",
    mail_routing: "E-Mail-Routing",
    mx_record: "MX-Eintrag",
    sender_policy_framework: "Sender Policy Framework",
    spf_record: "SPF-Eintrag (TXT)",
    email_signing: "E-Mail-Signierung",
    dkim_record: "DKIM-Eintrag (TXT)",
    email_authentication_policy: "E-Mail-Authentifizierungsrichtlinie",
    dmarc_record: "DMARC-Eintrag (TXT)",
    tls_reporting: "TLS-Berichte",
    tlsrpt_record: "TLS-RPT-Eintrag",
    tlsrpt_description:
      "Empfangende Server schicken dir eine tägliche Zusammenfassung, wenn die verschlüsselte Zustellung an deine Domain fehlschlägt. So erkennst du Probleme, bevor deine Nutzer sie bemerken.",
    dns_instruction_set_tlsrpt_host:
      "Kopieren Sie den unten angezeigten Hostnamen in das Hostfeld",
    dns_instruction_set_tlsrpt_value:
      "Fugen Sie den TLS-RPT-Wert exakt wie angezeigt ein",
    optional_step: "Optional",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX von Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "PST-, MBOX- oder EML-Dateien",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOX- oder EML-Export",
    any_email_import: "Beliebige E-Mail",
    any_email_import_description: "MBOX-, EML-, CSV-, PST-Dateien",
    search_history: "Suchverlauf",
    folders_limit: "Ordner",
    onboarding_compose_title: "Schreiben Sie Ihre erste Nachricht",
    onboarding_search_title: "Alles finden, ganz privat",
    delete_imported_emails_confirm: "Importierte E-Mails löschen?",
    import_delete_warning:
      "Dadurch werden die mit diesem Import übernommenen Nachrichten dauerhaft gelöscht. Das lässt sich nicht rückgängig machen.",
    all_emails_filter: "Alle E-Mails",
    choose_label_color: "Label-Farbe wählen",
    hex_color_value: "Hex-Farbwert",
    fetch_imap_folders: "IMAP-Ordner abrufen",
    imap_folder_selection: "IMAP-Ordnerauswahl",
    fetch_folders_instruction:
      'Klicken Sie auf "Ordner abrufen", um verfügbare IMAP-Ordner zu laden.',
    test_incoming_connection: "Eingehende E-Mail-Verbindung testen",
    test_smtp_connection: "SMTP-Verbindung testen",
    show_sync_error_details: "Sync-Fehlerdetails anzeigen",
    disable_two_factor_auth: "Zwei-Faktor-Authentifizierung deaktivieren",
    disable_2fa_description:
      "Geben Sie Ihren Authenticator-Code und Ihr Passwort ein, um 2FA zu deaktivieren. Dies macht Ihr Konto weniger sicher.",
    authenticator_code: "Authenticator-Code",
    disabling: "Wird deaktiviert...",
    disable_2fa: "2FA deaktivieren",
    setup_two_factor_auth: "Zwei-Faktor-Authentifizierung einrichten",
    view_guide: "Anleitung ansehen",
    two_factor_guide_title: "So funktioniert die Zwei-Faktor-Authentifizierung",
    two_factor_guide_step_app:
      "Öffnen Sie die Authenticator-App Ihrer Wahl auf Ihrem Telefon.",
    two_factor_guide_step_scan:
      "Scannen Sie den QR-Code mit der App, oder geben Sie den geheimen Schlüssel manuell ein, falls Sie nicht scannen können.",
    two_factor_guide_step_code:
      "Geben Sie den von der App generierten 6-stelligen Code unten ein, um die Einrichtung abzuschließen.",
    verify_2fa_setup:
      "Geben Sie den 6-stelligen Code aus Ihrer Authentifizierungs-App ein, um die Einrichtung zu überprüfen",
    two_factor_auth_enabled: "Zwei-Faktor-Authentifizierung aktiviert",
    backup_code_security_note:
      "Jeder Backup-Code kann nur einmal verwendet werden. Bewahren Sie sie sicher auf.",
    delete_alias_confirmation:
      "Diesen Alias löschen? Dies lässt sich nicht rückgängig machen.",
    alias_too_new_title: "Dieser Alias kann noch nicht gelöscht werden",
    alias_too_new_message:
      "Neue Aliase bleiben 30 Tage aktiv. Sie können diesen ab {{date}} löschen oder ein Upgrade auf Supernova durchführen, um Aliase sofort zu löschen.",
    ghost_alias_too_new_title: "Dieser Ghost-Alias kann noch nicht ablaufen",
    ghost_alias_too_new_message:
      "Neue Ghost-Aliase bleiben 30 Tage aktiv. Sie können diesen ab {{date}} ablaufen lassen oder ein Upgrade auf Supernova durchführen, um Ghost-Aliase sofort ablaufen zu lassen.",
    delete_signature_confirmation:
      "Diese Signatur löschen? Dies lässt sich nicht rückgängig machen.",
    delete_domain_confirmation:
      "Diese Domain löschen? Dies lässt sich nicht rückgängig machen.",
    delete_address_confirmation:
      "Diese Adresse löschen? Dies lässt sich nicht rückgängig machen.",
    colorblind_protanopia: "Protanopie",
    enable_undo_send_label: "Senden rückgängig machen aktivieren",
    cancellation_period_label: "Stornierungszeitraum in Sekunden",
    delete_your_account: "Ihr Konto löschen",
    delete_account_grace_note:
      "Nach Ihrer Bestätigung wird Ihr Konto in 30 Tagen gelöscht. Um die Löschung abzubrechen, melden Sie sich vorher erneut an.",
    import_choose_file_step:
      'Klicken Sie oben neben Ihrem Anbieter auf "{{button}}", um Ihre Dateien hochzuladen',
    auto_discover_keys_title: "Empfängerschlüssel automatisch erkennen",
    encrypt_by_default_title: "Standardmäßig verschlüsseln",
    encrypt_by_default_description:
      "Automatisch verschlüsseln, wenn ein Empfänger einen verifizierten Schlüssel veröffentlicht",
    require_encryption_title: "Verschlüsselung erforderlich",
    require_encryption_description:
      "Unverschlüsseltes Senden an Empfänger mit bekannten Schlüsseln verhindern",
    show_encryption_indicators_title: "Verschlüsselungsindikatoren anzeigen",
    show_encryption_indicators_description:
      "Schloss-Symbole bei verschlüsselten Nachrichten anzeigen",
    publish_keys_wkd_title: "Schlüssel auf WKD veröffentlichen",
    alias_pgp_title: "PGP mit Aliassen verwenden",
    alias_pgp_description:
      "Wenn diese Option deaktiviert ist, enthalten E-Mails, die Sie von einem Alias senden, keine PGP-Signatur und keine Schlüsseldetails, die sie mit Ihrem Konto verknüpfen.",
    publish_keys_wkd_description:
      "Den Schlüssel Ihrer primären Adresse über das Web Key Directory auffindbar machen.",
    publish_keys_wkd_not_covered:
      "WKD veröffentlicht keine Schlüssel für Aliase oder Adressen eigener Domains. Nicht abgedeckt: {{addresses}}",
    publish_to_keyservers_title: "Auf Schlüsselservern veröffentlichen",
    publish_to_keyservers_description:
      "Ihre Schlüssel auf öffentlichen Schlüsselservern auffindbar machen",
    info_forward_secrecy_title: "Was ist Forward Secrecy?",
    info_forward_secrecy_description:
      "Ihre Verschlüsselungsschlüssel rotieren automatisch nach Zeitplan. Das begrenzt, wie viele neue E-Mails ein einzelner kompromittierter Schlüssel entschlüsseln kann. Damit Ihre E-Mails auf allen Ihren Geräten lesbar bleiben, speichert Ihr Konto Ihre bisherigen Schlüssel und Kopien Ihrer Nachrichten, geschützt durch Ihr Passwort. Wer Ihr Passwort erhält, kann daher weiterhin Ihre bisherigen E-Mails lesen.",
    info_key_rotation_interval_title: "Schlüsselrotationsintervall",
    info_key_rotation_interval_description:
      "Wie oft Ihr Verschlüsselungsschlüssel rotiert wird. Häufigere Rotation ist sicherer, verursacht aber etwas mehr Aufwand. Eine Woche passt für die meisten.",
    info_key_history_limit_title: "Schlüsselverlaufslimit",
    info_key_history_limit_description:
      "Wie viele alte Schlüssel Aster behält, damit Sie ältere E-Mails noch entschlüsseln können. Wenn Sie den Wert zu niedrig einstellen, können Nachrichten von vor der letzten Rotation unlesbar werden.",
    info_wkd_title: "Was ist WKD?",
    info_wkd_description:
      "Ein Standard, mit dem E-Mail-Apps wie Thunderbird oder Proton Ihren öffentlichen Schlüssel automatisch finden. Kontakte können Ihnen verschlüsselte Mails senden, ohne manuellen Schlüsselaustausch.",
    info_keyservers_title: "Was sind Schlüsselserver?",
    info_keyservers_description:
      "Öffentliche Verzeichnisse, in denen PGP-Schlüssel per E-Mail-Adresse durchsucht werden können. Wenn Sie Ihren Schlüssel hier veröffentlichen, kann ihn jeder finden. Bei den meisten Schlüsselservern lässt sich ein Schlüssel nach der Veröffentlichung nicht vollständig entfernen.",
    keyserver_urls_title: "Schlüsselserver-URLs",
    keyserver_urls_description:
      "Weitere Schlüsselserver zum Durchsuchen und Veröffentlichen, zusätzlich zu den Standardservern (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Hinzufügen",
    keyserver_remove: "Entfernen",
    keyserver_defaults_label: "Standard-Schlüsselserver",
    keyserver_custom_label: "Benutzerdefinierte Schlüsselserver",
    keyserver_invalid_url: "Gültige HTTPS-URL eingeben",
    keyserver_saved: "Schlüsselserver-Liste gespeichert",
    keyserver_publication_status: "Veröffentlichungsstatus",
    keyserver_status_published: "Veröffentlicht",
    keyserver_status_not_published: "Nicht veröffentlicht",
    keyserver_status_awaiting: "Bestätigung ausstehend",
    keyserver_status_failed: "Fehlgeschlagen",
    keyserver_tip_published:
      "Ihr öffentlicher Schlüssel ist auf Schlüsselservern gelistet. Wer Ihre Adresse nachschlägt, kann ihn finden und E-Mails an Sie verschlüsseln.",
    keyserver_tip_not_published:
      "Ihr öffentlicher Schlüssel ist noch auf keinem Schlüsselserver gelistet. Niemand kann ihn durch Suchen finden. Veröffentlichen Sie ihn nur, wenn andere ihn über eine Schlüsselsuche finden und E-Mails an Sie verschlüsseln sollen.",
    keyserver_tip_awaiting:
      "Ein Schlüsselserver hat eine Bestätigungs-E-Mail gesendet. Öffnen und bestätigen Sie sie, um die Veröffentlichung Ihres Schlüssels abzuschließen.",
    keyserver_tip_failed:
      "Ihr Schlüssel wurde nicht veröffentlicht. Versuchen Sie es in ein paar Minuten erneut.",
    keyserver_awaiting_hint:
      "Ihr Schlüssel wurde hochgeladen. Prüfen Sie Ihr Postfach auf eine Bestätigungs-E-Mail von keys.openpgp.org und klicken Sie den Link, um die Veröffentlichung abzuschließen.",
    keyserver_failed_hint:
      "Der Schlüsselserver hat Ihren Schlüssel abgelehnt. Versuchen Sie es erneut.",
    keyserver_publish_btn: "Schlüssel veröffentlichen",
    keyserver_republish_btn: "Erneut veröffentlichen",
    keyserver_permanent_warning:
      "Einmal veröffentlichte Schlüssel können von den meisten Schlüsselservern nicht vollständig entfernt werden.",
    keyserver_addresses_title: "Zu veröffentlichende Adressen",
    keyserver_addresses_hint:
      "Wählen Sie die Adressen aus, die mit Ihrem öffentlichen Schlüssel aufgeführt werden sollen. Jeder kann sehen, dass die ausgewählten Adressen denselben Schlüssel verwenden. Der Schlüsselserver sendet eine Bestätigungs-E-Mail an jede Adresse.",
    keyserver_key_update_failed:
      "Die ausgewählten Adressen konnten Ihrem Schlüssel nicht hinzugefügt werden. Versuchen Sie es erneut.",
    keyserver_add_custom_label: "Benutzerdefinierten Server hinzufügen",
    info_require_encryption_title: "Verschlüsselung erforderlich",
    info_require_encryption_description:
      "Sendet nur E-Mails, die Ende-zu-Ende verschlüsselt werden können. Wenn ein Empfänger keinen PGP-Schlüssel hat, wird die Nachricht nicht gesendet.",
    info_storage_format_title: "Speicherformat",
    info_storage_format_description:
      "Aster Server speichert Ihre verschlüsselten E-Mails im Standardspeicher von Aster. Privates IPFS speichert sie in einem inhaltsadressierten Speicher, der ebenfalls auf den Servern von Aster läuft. In beiden Fällen können nur Ihre Schlüssel sie entschlüsseln.",
    info_block_fonts_title: "Warum externe Schriften blockieren?",
    info_block_fonts_description:
      "E-Mails können Schriften von externen Servern laden. Dabei sieht der Server des Absenders Ihre IP-Adresse und wann Sie die E-Mail geöffnet haben, ähnlich wie ein Tracking-Pixel.",
    info_block_css_title: "Warum externe Stylesheets blockieren?",
    info_block_css_description:
      "Externe CSS-Dateien in E-Mails wirken wie versteckte Tracker. Das Laden teilt dem Server des Absenders Ihre IP, wann Sie die E-Mail geöffnet haben und welches Gerät Sie nutzen.",
    info_strip_exif_title: "Was sind Bildmetadaten?",
    info_strip_exif_description:
      "Mit Smartphones und Kameras aufgenommene Fotos enthalten versteckte Daten wie GPS-Koordinaten, Gerätemodell, Zeitstempel und Objektivdaten. Wenn Sie ein Bild senden, werden diese Daten mitgesendet. Aster entfernt sie vor dem Hochladen, damit Empfänger nur die Pixel sehen.",
    info_spy_pixels_title: "Was sind Spy-Pixel?",
    info_spy_pixels_description:
      "Unsichtbare 1x1-Bilder in E-Mails. Beim Laden sieht der Absender Ihre IP, wann Sie die Nachricht geöffnet haben und Ihren Gerätetyp. Aster entfernt sie, bevor sie laden können.",
    info_folder_lock_mode_title: "Ordnersperrmodus",
    info_folder_lock_mode_description:
      "Sitzung sperrt den Ordner beim Schließen der App. Bei Verlassen sperrt er sofort beim Navigieren weg, sodass Sie jedes Mal Ihr Passwort benötigen.",
    info_block_remote_images_title: "Warum externe Bilder blockieren?",
    info_block_remote_images_description:
      "Wenn eine E-Mail Bilder von externen Servern lädt, kann der Absender Ihre IP-Adresse und den Zeitpunkt des Öffnens sehen. Das Blockieren schützt diese Information.",
    info_remote_image_loading_title: "Bildladeoptionen",
    info_remote_image_loading_description:
      "Nie: immer blockieren. Fragen: jedes Mal eine Eingabeaufforderung zeigen. Immer: ohne Nachfrage laden. Dies steuert Ausnahmen Ihrer Bildblockierung.",
    info_tracking_protection_title: "Tracking-Schutz",
    info_tracking_protection_description:
      "Verhindert, dass E-Mails beim Öffnen Informationen an den Absender zurückmelden. Absender verwenden Tracking-Pixel, Schriften und CSS, um zu erfassen, wer ihre E-Mails wann geöffnet hat.",
    info_block_tracking_links_title: "Was sind Tracking-Links?",
    info_block_tracking_links_description:
      "Werbe-E-Mails hängen versteckte Kennzeichen an ihre Links, etwa utm_source, fbclid und gclid. Diese verraten dem Absender, aus welcher Kampagne Sie kommen und dass Sie geklickt haben. Aster entfernt sie aus jedem Link einer Nachricht, sodass der Link weiterhin dieselbe Seite öffnet, ohne etwas zu melden.",
    info_two_factor_auth_title: "Zwei-Faktor-Authentifizierung",
    info_two_factor_auth_description:
      "Fügt eine zweite Sicherheitsebene beim Anmelden hinzu. Nach Ihrem Passwort geben Sie einen 6-stelligen Code aus Ihrer Authenticator-App ein.",
    info_session_timeout_title: "Sitzungs-Timeout",
    info_session_timeout_description:
      "Meldet Sie nach einer Inaktivitätsperiode automatisch ab. Nützlich auf gemeinsam genutzten Computern oder wenn Sie Schutz beim Weggehen wünschen.",
    info_login_alerts_title: "Anmeldewarnungen",
    info_login_alerts_description:
      "Sendet Ihnen eine E-Mail, wenn sich jemand von einem neuen Gerät oder Ort bei Ihrem Konto anmeldet. So erkennen Sie unbefugten Zugriff frühzeitig.",
    info_external_link_warnings_title: "Warnungen bei externen Links",
    info_external_link_warnings_description:
      "Zeigt eine Warnung, bevor ein Link außerhalb von Aster geöffnet wird. Hilft, Phishing-Versuche zu erkennen, bevor Sie durchklicken.",
    info_auto_discover_keys_title: "Schlüssel automatisch entdecken",
    info_auto_discover_keys_description:
      "Sucht beim Schreiben einer Nachricht über WKD, DANE, Autocrypt und öffentliche Keyserver nach den öffentlichen Schlüsseln Ihrer Empfänger. Wenn du signierte E-Mails von außerhalb von Aster öffnest, wird auch der Schlüssel des Absenders gesucht, um die Signatur zu prüfen, außer im Blockierungsmodus.",
    info_encrypt_by_default_title: "Standardmäßig verschlüsseln",
    info_encrypt_by_default_description:
      "Verschlüsselt ausgehende E-Mails automatisch, wenn der Schlüssel eines Empfängers über WKD oder DANE von dessen eigener Domain oder über Autocrypt stammt. Einen Schlüssel, der nur auf einem öffentlichen Keyserver liegt, kann Aster nicht verifizieren. Um ihn zu verwenden, klicken Sie in der Nachricht auf das Schloss.",
    info_show_encryption_indicators_title: "Verschlüsselungsindikatoren",
    info_show_encryption_indicators_description:
      "Zeigt an E-Mails ein Schloss-Symbol, das angibt, ob eine Nachricht verschlüsselt, signiert oder keines von beidem ist. So sehen Sie auf einen Blick, was geschützt ist.",
    info_force_dark_mode_title: "Dunkelmodus für E-Mails erzwingen",
    info_force_dark_mode_description:
      "Schreibt E-Mail-Stile auf dunklen Hintergrund und hellen Text um, solange Aster das dunkle Design nutzt. Nützlich, wenn helle E-Mails Ihre Augen belasten.",
    info_undo_send_title: "Senden rückgängig machen",
    info_undo_send_description:
      "Gibt Ihnen ein kurzes Zeitfenster zum Abbrechen einer E-Mail nach dem Senden. Nichts wird gesendet, bis der Timer abläuft.",
    info_spam_sensitivity_title: "Spam-Empfindlichkeit",
    info_spam_sensitivity_description:
      "Hoch fängt mehr Spam ab, kann aber gelegentlich echte E-Mails markieren. Niedrig lässt mehr durch und erzeugt weniger Fehlalarme. Mittel eignet sich für die meisten.",
    info_conversation_grouping_title: "Konversationsgruppierung",
    info_conversation_grouping_description:
      "Gruppiert E-Mails mit demselben Betreff in einem Thread. Erleichtert das Verfolgen einer Konversation.",
    one_click_unsubscribe_supported: "Ein-Klick-Abmeldung unterstützt",
    open_unsubscribe_page: "Abmeldeseite öffnen",
    font_size: "Textgröße",
    vision: "Sehen",
    color_vision: "Farbsehen",
    reading: "Lesen",
    motion_layout: "Bewegung & Layout",
    high_contrast: "Hoher Kontrast",
    reduce_transparency: "Transparenz reduzieren",
    reduce_transparency_description:
      "Unschärfe-Effekte entfernen und Overlay-Deckkraft erhöhen",
    underline_links: "Links unterstreichen",
    underline_links_description:
      "Links für einfachere Erkennung immer unterstreichen",
    dyslexia_friendly_font: "Legasthenie-freundliche Schrift",
    dyslexia_friendly_font_description:
      "OpenDyslexic verwenden, eine für Lesbarkeit entworfene Schriftart",
    text_spacing: "Textabstand",
    text_spacing_description:
      "Zeilenhöhe, Zeichenabstand und Wortabstand vergrößern",
    reduce_motion: "Bewegung reduzieren",
    reduce_motion_description: "Animationen und Übergänge minimieren",
    compact_mode: "Kompaktmodus",
    compact_mode_description: "Mehr Inhalte mit weniger Abstand anzeigen",
    enable_shortcuts_description: "Tastenkürzel in der gesamten App verwenden",
    font_size_small: "Klein",
    font_size_default: "Standard",
    font_size_large: "Groß",
    font_size_extra_large: "Sehr groß",
    colorblind_none: "Keine",
    colorblind_deuteranopia: "Deuteranopie",
    colorblind_tritanopia: "Tritanopie",
    colorblind_achromatopsia: "Graustufen",
    create_email_alias: "E-Mail-Alias erstellen",
    email_aliases: "E-Mail-Aliasse",
    custom_domains_label: "Benutzerdefinierte Domains",
    standard_aliases: "Standard",
    create_alias: "Alias erstellen",
    alias_address: "Alias-Adresse",
    generate_random: "Zufällig generieren",
    alias_copied: "Alias in die Zwischenablage kopiert",
    address_copied: "Adresse in die Zwischenablage kopiert",
    set_as_primary: "Als primäre Adresse festlegen",
    primary_badge: "Primär",
    primary_address_label: "Primäre Adresse",
    change_address: "Adresse ändern",
    address_change_title: "Adresse ändern",
    address_change_intro_lead:
      "Lesen Sie, was sich ändert, bevor Sie fortfahren.",
    address_change_keep_old_title: "Sie behalten {{email}}",
    address_change_keep_old_body:
      "Nachrichten an diese Adresse landen weiterhin in Ihrem Posteingang, und Sie können sich damit weiterhin auf allen Geräten anmelden.",
    address_change_no_limit_title: "Ihre alte Adresse bleibt Ihre",
    address_change_no_limit_body:
      "Sie zählt nicht zu Ihrem Alias-Limit, niemand sonst kann sie übernehmen, und sie lässt sich nicht löschen.",
    address_change_once_title: "Eine Änderung alle 30 Tage",
    address_change_once_body:
      "Nach dieser Änderung können Sie sie am {{date}} erneut ändern.",
    address_change_effect_alias_title: "{{email}} ist dann kein Alias mehr",
    address_change_effect_alias_body:
      "Regeln, Weiterleitungen, Signaturen und Reverse-Aliase, die Sie für diesen Alias eingerichtet haben, werden entfernt. Nachrichten an diese Adresse kommen weiterhin an, jetzt als Ihre primäre Adresse.",
    address_change_permanent_title: "Sie können das nicht rückgängig machen",
    address_change_permanent_body:
      "{{email}} kann nicht wieder Ihre primäre Adresse werden.",
    address_change_pick_title: "Wählen Sie Ihre neue Adresse",
    address_change_use_alias: "Einen Ihrer Aliase verwenden",
    address_change_alias_placeholder: "Alias auswählen",
    address_change_alias_search: "Aliase durchsuchen",
    address_change_alias_no_results: "Keine Aliase entsprechen Ihrer Suche.",
    address_change_use_new: "Neue Adresse wählen",
    address_change_name_rule:
      "Verwenden Sie 3 bis 40 Buchstaben, Ziffern oder Punkte. Ein Punkt darf nicht am Anfang oder Ende stehen, und Punkte dürfen sich nicht wiederholen.",
    address_change_name_placeholder: "ihrname",
    primary_address_info:
      "Mit den Tarifen Supernova und Family können Sie Ihre Adresse alle 30 Tage einmal ändern. Ihre alte Adresse bleibt Ihre: Sie empfängt weiterhin Nachrichten, und Sie können sich weiterhin damit anmelden.",
    primary_address_info_new_domain:
      "Wenn Sie sich vor dem Start von aster.me registriert haben, können Sie Ihre Adresse in jedem Tarif einmal kostenlos zu aster.me ändern. Mit den Tarifen Supernova und Family können Sie Ihre Adresse alle 30 Tage einmal ändern. Ihre alte Adresse bleibt Ihre: Sie empfängt weiterhin Nachrichten, und Sie können sich weiterhin damit anmelden.",
    address_change_checking: "Verfügbarkeit wird geprüft",
    address_change_available: "{{email}} ist verfügbar",
    address_change_unavailable: "{{email}} ist nicht verfügbar",
    address_change_same_as_current: "Das ist bereits Ihre Adresse",
    address_change_check_failed:
      "Diese Adresse konnte nicht geprüft werden. Versuchen Sie es gleich noch einmal.",
    address_change_review_title: "Änderung prüfen",
    address_change_from: "Jetzt",
    address_change_to: "Danach",
    address_change_effect_sending:
      "Nachrichten, die Sie senden, kommen von {{email}}.",
    address_change_effect_key:
      "Ihr Verschlüsselungsschlüssel bleibt gleich und erhält {{email}} als zweite Identität.",
    address_change_effect_signed_in: "Sie bleiben überall angemeldet.",
    address_change_effect_final:
      "Die Änderung ist endgültig. Geben Sie zum Fortfahren Ihre neue Adresse ein.",
    address_change_type_to_confirm: "Geben Sie {{email}} ein, um zu bestätigen",
    address_change_password_title: "Bestätigen Sie, dass Sie es sind",
    address_change_password_body: "Geben Sie zum Fortfahren Ihr Passwort ein.",
    address_change_code_resent: "Neuer Code gesendet.",
    address_change_code_title: "Bestätigungscode eingeben",
    address_change_code_inbox_tab:
      "„Zum Posteingang“ öffnet ihn in einem neuen Tab und lässt dieses Fenster offen.",
    address_change_resume: "Adressänderung abschließen",
    address_change_code_body:
      "Prüfen Sie {{email}} auf einen 6-stelligen Code. Er läuft in 15 Minuten ab.",
    address_change_code_label: "Bestätigungscode",
    address_change_done_title: "Ihre Adresse ist jetzt {{email}}",
    address_change_done_body:
      "{{email}} empfängt weiterhin E-Mails, und Sie können sich weiterhin damit anmelden.",
    address_change_done_partial:
      "Ihre Adresse wurde geändert, aber Ihr Verschlüsselungsschlüssel wurde nicht fertig aktualisiert. Bis dahin steht Ihre neue Adresse nicht auf Ihrem Schlüssel.",
    address_change_updating_key:
      "Ihr Verschlüsselungsschlüssel wird aktualisiert",
    address_change_failed:
      "Ihre Adresse konnte nicht geändert werden. Versuchen Sie es erneut.",
    address_change_code_too_many:
      "Zu viele falsche Codes. Um einen neuen Code zu erhalten, starte die Änderung erneut.",
    address_change_code_expired:
      "Dieser Code ist abgelaufen. Um einen neuen zu erhalten, starte die Änderung erneut.",
    address_change_taken_now:
      "Diese Adresse wurde bereits vergeben. Wahle eine andere.",
    address_change_code_invalid: "Dieser Code ist nicht korrekt.",
    address_change_locked_plan:
      "Das Ändern Ihrer Adresse ist in Supernova und Family enthalten.",
    address_change_locked_cooldown:
      "Sie können Ihre Adresse am {{date}} wieder ändern.",
    address_change_locked_cooldown_unknown:
      "Sie haben Ihre Adresse in den letzten 30 Tagen geändert und können sie deshalb noch nicht erneut ändern.",
    address_change_once_unknown:
      "Nach dieser Änderung können Sie sie in 30 Tagen erneut ändern.",
    address_change_free_title: "Ihr Wechsel zu aster.me ist kostenlos",
    address_change_free_body:
      "Das ist einmal möglich, in jedem Tarif. Für spätere Änderungen gilt das Limit Ihres Tarifs.",
    address_change_free_info:
      "Sie können Ihre Adresse in jedem Tarif einmal kostenlos zu aster.me ändern. Ihre alte Adresse bleibt Ihre: Sie empfängt weiterhin Nachrichten, und Sie können sich weiterhin damit anmelden.",
    address_change_password_wrong: "Dieses Passwort ist nicht korrekt.",
    address_change_not_eligible: "Sie können Ihre Adresse gerade nicht ändern.",
    address_change_too_many_requests:
      "Sie haben zu viele Adressänderungen gestartet. Versuchen Sie es in einer Stunde erneut.",
    address_change_resend_too_soon:
      "Warten Sie einen Moment, bevor Sie einen neuen Code anfordern.",
    address_change_send_failed:
      "Der Code konnte nicht gesendet werden. Versuchen Sie es in ein paar Minuten erneut.",
    address_change_invalid_address:
      "Diese Adresse ist nicht gültig. Wählen Sie eine andere.",
    address_change_locked_account_kind:
      "Nur persönliche Konten können ihre Adresse ändern.",
    address_change_locked_custom_domain:
      "Adressen auf Ihrer eigenen Domain lassen sich hier nicht ändern.",
    address_change_locked_unavailable:
      "Das Ändern Ihrer Adresse ist gerade nicht verfügbar.",
    address_change_eligibility_failed:
      "Es konnte nicht geprüft werden, ob Sie Ihre Adresse ändern können.",
    address_change_domain_label: "Domain",
    primary_address_set: "Primäre Adresse aktualisiert",
    primary_address_reset: "Auf Standardadresse zurücksetzen",
    also_receives_at: "Empfängt auch an {{email}}",
    alias_grace_days: "{{days}}T verbleibend",
    domain_grace_days: "{{days}}T verbleibend",
    domain_grace_upgrade_hint: "Upgraden Sie, um diese Domain aktiv zu halten",
    domain_shared_by: "Geteilt von {{owner}}",
    domain_shared_hint:
      "Diese Domain gehört einem anderen Mitglied Ihres Familientarifs. Nur der Eigentümer kann ihre Einstellungen ändern.",
    domain_shared_label: "Geteilt",
    alias_reserved: "Reserviert",
    alias_original_label: "Ursprüngliche Adresse",
    alias_original_hint:
      "Sie zählt nicht zu deinem Alias-Limit und bleibt aktiv, damit du weiterhin E-Mails erhältst.",
    alias_grace_upgrade_hint: "Upgraden Sie, um diesen Alias aktiv zu halten",
    alias_reserved_upgrade_hint:
      "Upgraden Sie, um diesen Alias zu reaktivieren",
    invalid_address: "Geben Sie eine gültige E-Mail-Adresse ein.",
    alias_already_taken:
      "Dieser Alias wird bereits verwendet. Versuchen Sie einen anderen.",
    alias_create_failed:
      "Dieser Alias konnte nicht erstellt werden. Versuchen Sie es erneut. Ihre anderen Aliase sind unverändert.",
    alias_generate_failed:
      "Es konnte kein Alias generiert werden. Versuchen Sie es erneut.",
    alias_invalid:
      "Dieser Alias ist nicht gültig. Verwenden Sie nur Buchstaben, Zahlen, Punkte, Unterstriche und Bindestriche.",
    domain_not_available:
      "Diese Domain ist derzeit nicht verfügbar. Versuchen Sie eine andere.",
    failed_create_address:
      "Diese Adresse konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    domain_limit_reached: "Domain-Limit erreicht",
    add_custom_domain: "Benutzerdefinierte Domain hinzufügen",
    domain_name_label: "Domainname",
    invalid_domain: "Geben Sie eine gültige Domain ein.",
    failed_add_domain:
      "Diese Domain konnte nicht hinzugefügt werden. Versuchen Sie es erneut. Ihre anderen Domains sind unverändert.",
    configure_dns_for: "DNS für {{domain}} konfigurieren",
    dns_instruction_add_txt:
      "Fügen Sie einen neuen TXT-Eintrag mit dem unten angezeigten Host und Wert hinzu",
    dns_instruction_set_priority:
      "Legen Sie die Priorität und den Mailserver wie unten angezeigt fest",
    dns_instruction_save: "Speichern Sie Ihre Änderungen",
    dns_instruction_add_txt_settings:
      "Fügen Sie einen neuen TXT-Eintrag in Ihren DNS-Einstellungen hinzu",
    dns_instruction_merge_spf:
      "Wenn Sie bereits einen SPF-Eintrag haben, fügen Sie die include:-Direktive zu Ihrem bestehenden Eintrag hinzu",
    dns_instruction_set_dmarc_host:
      "Kopieren Sie den unten angezeigten Hostnamen in das Hostfeld",
    dns_instruction_set_dmarc_value:
      "Setzen Sie den Wert auf die unten angezeigte DMARC-Richtlinie",
    edit_external_account: "Externes Konto bearbeiten",
    add_external_account: "Externes Konto hinzufügen",
    edit_account: "Konto bearbeiten",
    save_account: "Konto speichern",
    update_account_button: "Konto aktualisieren",
    security_manual: "Manuell",
    security_auto: "Automatisch",
    security_implicit: "Implizit",
    security_none_warning:
      "Ohne Verschlüsselung können dein Passwort und deine E-Mails ungeschützt zwischen Aster und deinem anderen Anbieter übertragen werden.",
    security_none: "Keine",
    email_required: "Geben Sie eine E-Mail-Adresse ein.",
    valid_email_required:
      "Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.",
    incoming_server_required: "Geben Sie den Posteingangsserver ein.",
    private_address_error:
      "Geben Sie einen öffentlichen Mailserver ein, keine lokale oder private Adresse. Verwenden Sie den öffentlichen Hostnamen, den Ihr Anbieter Ihnen genannt hat.",
    username_required: "Geben Sie einen Benutzernamen für dieses Konto ein.",
    password_required: "Geben Sie ein Passwort für dieses Konto ein.",
    connection_timeout_error:
      "Geben Sie ein Zeitlimit zwischen 5 und 120 Sekunden ein.",
    fill_server_first:
      "Um die Verbindung zu testen, geben Sie zuerst Server, Benutzername und Passwort ein.",
    fill_smtp_first:
      "Um den Postausgangsserver zu testen, geben Sie zuerst seine Daten ein.",
    fill_connection_first:
      "Um die Verbindung zu testen, geben Sie zuerst die Verbindungsdaten ein.",
    connection_test_failed:
      "Der Verbindungstest ist fehlgeschlagen. Prüfen Sie Server, Port und Passwort unten. Ihre gespeicherte Verbindung bleibt unverändert.",
    account_updated: "Konto aktualisiert",
    account_added: "Konto hinzugefügt",
    account_settings_not_saved:
      "Konto gespeichert, aber die Synchronisierungs- und erweiterten Einstellungen wurden nicht gespeichert",
    failed_update_account:
      "Dieses Konto konnte nicht aktualisiert werden. Versuchen Sie es erneut. Ihre vorherigen Einstellungen sind weiterhin aktiv.",
    failed_add_account:
      "Dieses Konto konnte nicht hinzugefügt werden. Versuchen Sie es erneut.",
    switch_failed:
      "Das Konto konnte nicht gewechselt werden. Versuchen Sie es erneut.",
    unexpected_error: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    failed_sync:
      "Die Synchronisierung wurde nicht abgeschlossen. Aster Mail versucht es automatisch erneut, und Ihre E-Mails auf beiden Seiten sind sicher.",
    failed_delete_emails_external:
      "Diese E-Mails konnten nicht aus Ihrem verknüpften Konto entfernt werden. Versuchen Sie es erneut.",
    failed_fetch_folders_external:
      "Die Ordner aus Ihrem verknüpften Konto konnten nicht geladen werden. Versuchen Sie es erneut.",
    external_sign_in_rejected:
      "Der Mailserver hat diesen Benutzernamen und dieses Passwort nicht akzeptiert. Prüfen Sie beide erneut. Wenn Ihr Anbieter ein App-Passwort verlangt, geben Sie stattdessen dieses ein.",
    external_mailbox_access_off:
      "Ihr E-Mail-Anbieter hat die Anmeldung akzeptiert, das Postfach aber nicht geöffnet. Um dieses Konto zu verwenden, aktivieren Sie den IMAP-Zugriff in den Einstellungen Ihres E-Mail-Kontos und versuchen Sie es dann erneut.",
    external_server_unreachable:
      "Aster Mail konnte keine Verbindung zu diesem Mailserver herstellen. Prüfen Sie Servername, Port und Sicherheitseinstellung und versuchen Sie es dann erneut.",
    external_reconnect_required:
      "Ihr Anbieter akzeptiert die gespeicherte Anmeldung für dieses Konto nicht mehr. Um es weiter zu verwenden, verbinden Sie das Konto erneut.",
    external_message_rejected:
      "Der Mailserver dieses Kontos hat das Senden dieser Nachricht abgelehnt.",
    external_send_reconnect_required:
      "Um von diesem Konto zu senden, verbinden Sie es erneut und erlauben Sie Aster Mail, E-Mails zu senden.",
    external_provider_not_ready:
      "Dein Anbieter hat die Anmeldung akzeptiert, das Postfach für Aster Mail aber noch nicht geöffnet. Warte ein paar Minuten und versuche es dann erneut.",
    oauth_folder_picker_title: "Ordner für die Synchronisierung auswählen",
    oauth_folder_picker_description:
      "Aster Mail kopiert nur E-Mails aus den Ordnern, die Sie auswählen. Der Posteingang ist bereits ausgewählt.",
    oauth_folder_picker_load_failed:
      "Die Ordner dieses Kontos konnten nicht geladen werden.",
    oauth_folder_picker_none_selected:
      "Wählen Sie mindestens einen Ordner aus.",
    oauth_folder_picker_start: "Synchronisierung starten",
    show_password_toggle: "Passwort anzeigen",
    hide_password_toggle: "Passwort ausblenden",
    hide_smtp_password: "SMTP-Passwort ausblenden",
    show_smtp_password: "SMTP-Passwort anzeigen",
    please_enter_password: "Geben Sie Ihr Passwort ein, um fortzufahren.",
    please_enter_2fa_code:
      "Geben Sie den aktuellen Code aus Ihrer Authenticator-App ein.",
    invalid_2fa_code:
      "Dieser Code stimmt nicht. Geben Sie den aktuellen Code aus Ihrer Authenticator-App ein.",
    incorrect_password_error:
      "Falsches Passwort. Versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    failed_verify_password: "Falsches Passwort. Versuchen Sie es erneut.",
    type_regenerate: "Geben Sie regenerate ein",
    client_side_encryption: "Clientseitige Verschlüsselung",
    client_side_encryption_description:
      "Die gesamte Verschlüsselung erfolgt in Ihrem Browser, bevor Daten Ihr Gerät verlassen",
    zero_knowledge_storage: "Zero-Access-Speicher",
    zero_knowledge_storage_description:
      "Deine gespeicherten E-Mails sind mit Schlüsseln verschlüsselt, die nur du besitzt.",
    email_content_attachments: "E-Mail-Inhalte & Anhänge",
    folder_names_structure: "Ordnernamen & Struktur",
    drafts_signatures: "Entwürfe & Signaturen",
    contact_information_label: "Kontaktinformationen",
    auto_discover_keys_description:
      "Beim Schreiben Empfängerschlüssel über WKD, DANE und Keyserver suchen",
    key_published_wkd: "Schlüssel auf WKD veröffentlicht",
    key_removed_wkd: "Schlüssel von WKD entfernt",
    failed_publish_wkd:
      "Ihr öffentlicher Schlüssel konnte nicht im öffentlichen Verzeichnis veröffentlicht werden. Versuchen Sie es erneut. Ihre Schlüssel sind unverändert.",
    failed_remove_wkd:
      "Ihr Schlüssel konnte nicht aus dem öffentlichen Verzeichnis entfernt werden. Versuchen Sie es erneut.",
    key_published_keyserver: "Schlüssel auf Schlüsselserver veröffentlicht",
    keyserver_publish_unconfirmed:
      "Veröffentlichungsanfrage gesendet, aber der Status konnte nicht bestätigt werden.",
    keys_cannot_remove_keyservers:
      "Sobald ein Schlüssel auf einem öffentlichen Keyserver liegt, kann er nicht mehr entfernt werden. Überlegen Sie sich das gut, bevor Sie ihn veröffentlichen.",
    copied_to_clipboard: "In die Zwischenablage kopiert",
    category_storage_limits: "Speicher & Limits",
    category_email_features: "E-Mail-Funktionen",
    category_organization: "Organisation",
    category_security_plans: "Sicherheit",
    category_privacy: "Datenschutz",
    category_import_export: "Import und Export",
    category_support: "Hilfe",
    category_apps_integrations: "Apps & Integrationen",
    feature_secure_storage: "Sicherer Speicher",
    feature_max_attachment: "Maximale Anhangsgröße",
    feature_daily_send_limit: "Tägliches Sendelimit",
    feature_email_retention: "E-Mail-Aufbewahrung",
    feature_e2e_encryption: "Ende-zu-Ende-Verschlüsselung",
    feature_zero_knowledge: "Zero-Access-Architektur",
    feature_email_aliases: "E-Mail-Aliasse",
    feature_custom_domains: "Benutzerdefinierte Domains",
    feature_scheduled_sending: "Geplantes Senden",
    feature_undo_send: "Senden rückgängig machen",
    feature_read_receipts: "Lesebestätigungen",
    feature_email_templates: "E-Mail-Vorlagen",
    feature_auto_responder: "Automatische Antwort",
    feature_smart_folders: "Intelligente Ordner",
    feature_advanced_search: "Erweiterte Suche",
    feature_contacts: "Kontakte",
    feature_contact_groups: "Kontaktgruppen",
    feature_two_factor: "Zwei-Faktor-Authentifizierung",
    feature_recovery_codes: "Wiederherstellungscodes",
    feature_password_folders: "Passwortgeschützte Ordner",
    feature_session_management: "Sitzungsverwaltung",
    feature_login_notifications: "Anmeldebenachrichtigungen",
    feature_encrypted_exports: "Verschlüsselte Exporte",
    feature_hardware_key: "Hardware-Schlüssel-Unterstützung",
    feature_no_ads: "Keine Werbung",
    feature_no_tracking: "Kein Tracking",
    feature_anonymous_signup: "Anonyme Registrierung",
    feature_tor_support: "Tor-Unterstützung",
    feature_link_tracking: "Linktracking-Schutz",
    feature_remote_image_blocking: "Blockierung externer Bilder",
    feature_import_gmail: "Import von Gmail",
    feature_import_outlook: "Import von Outlook",
    feature_export_emails: "E-Mails exportieren",
    feature_export_contacts: "Kontakte exportieren",
    feature_help_center: "Zugang zum Hilfecenter",
    feature_community_forum: "Community-Forum",
    feature_email_support: "E-Mail-Support",
    feature_priority_support: "Prioritäts-Support",
    feature_response_time: "Antwortzeit",
    feature_web_app: "Web-App",
    feature_android_app: "Android-App",
    feature_desktop_app: "Desktop-App",
    feature_browser_extension: "Browser-Erweiterung",
    feature_caldav: "Aster Calendar",
    feature_labels: "Labels",
    feature_mbox_import: "MBOX-Import",
    feature_two_factor_auth: "Zwei-Faktor-Authentifizierung",
    feature_password_protected_folders: "Passwortgeschützte Ordner",
    feature_link_tracking_protection: "Linktracking-Schutz",
    feature_ios_app: "iOS-App",
    feature_imap_smtp: "IMAP/SMTP-Zugang",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "API-Zugang",
    feature_100_emails: "100 E-Mails",
    feature_200_emails: "200 E-Mails",
    feature_500_emails: "500 E-Mails",
    feature_10_seconds: "10 Sekunden",
    feature_30_seconds: "30 Sekunden",
    feature_60_seconds: "60 Sekunden",
    feature_30_days: "30 Tage",
    feature_1_year: "1 Jahr",
    feature_48_hours: "48 Stunden",
    feature_24_hours: "24 Stunden",
    plan_personal: "Persönlich",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Kostenlos",
    per_month: "/Monat",
    for_life: "auf Lebenszeit",
    back_to_plans: "Zurück zu den Plänen",
    compare_all_features: "Alle Funktionen vergleichen",
    continue_with_plan: "Weiter mit {{plan}}",
    select_your_plan: "Wählen Sie Ihren Plan",
    plan_features: "{{plan}}-Funktionen",
    all_plans_include_privacy:
      "Alle Pläne beinhalten unsere grundlegenden Datenschutz- und Sicherheitsfunktionen.",
    upgrade_downgrade_anytime:
      "Jederzeit in Ihren Einstellungen upgraden oder downgraden.",
    features: "Funktionen",
    protect_folder: "Ordner schützen",
    unlock_folder: "Ordner entsperren",
    change_folder_password: "Passwort ändern",
    remove_folder_password: "Passwort entfernen",
    folder_password: "Ordner-Passwort",
    set_password: "Passwort festlegen",
    unlock_button: "Entsperren",
    update_password_button: "Passwort aktualisieren",
    remove_protection: "Schutz entfernen",
    submit: "Absenden",
    enter_strong_password: "Geben Sie ein sicheres Passwort ein",
    re_enter_password: "Passwort erneut eingeben",
    keep_saved_password:
      "Leer lassen, um das gespeicherte Passwort zu behalten",
    enter_your_password: "Geben Sie Ihr Passwort ein",
    enter_current_password_folder: "Aktuelles Passwort eingeben",
    enter_new_password_folder: "Neues Passwort eingeben",
    re_enter_new_password: "Neues Passwort erneut eingeben",
    enter_password_to_confirm: "Passwort zur Bestätigung eingeben",
    password_min_8: "Verwenden Sie mindestens 8 Zeichen.",
    passwords_do_not_match_folder:
      "Die Passwörter stimmen nicht überein. Geben Sie sie erneut ein.",
    choose_stronger_password:
      "Dieses Passwort ist schwach. Verwenden Sie ein längeres oder vielfältigeres Passwort.",
    enter_password_required: "Geben Sie Ihr Passwort ein, um fortzufahren.",
    new_password_min_8: "Verwenden Sie mindestens 8 Zeichen.",
    new_passwords_do_not_match:
      "Die Passwörter stimmen nicht überein. Geben Sie sie erneut ein.",
    no_password_recovery_title:
      "Dieses Passwort lässt sich nicht wiederherstellen.",
    no_password_recovery_desc:
      "Wenn Sie dieses Passwort vergessen, kann niemand diesen Ordner für Sie wiederherstellen. Bewahren Sie es an einem sicheren Ort auf.",
    folder_protected_desc:
      "Dieser Ordner ist geschützt. Geben Sie Ihr Passwort ein, um auf seinen Inhalt zuzugreifen.",
    remove_protection_warning_title: "Passwort dieses Ordners entfernen",
    remove_protection_warning_desc:
      "Danach kann jede an Ihrem Konto angemeldete Person diesen Ordner ohne gesondertes Passwort lesen. Achten Sie darauf, dass Ihr Konto selbst gut geschützt ist.",
    password_strength_label: "Passwortstärke",
    all_emails_conversations: "Alle E-Mails und Unterhaltungen",
    drafts_templates: "Entwürfe und Vorlagen",
    custom_folders_labels: "Benutzerdefinierte Ordner und Labels",
    contacts_address_book: "Kontakte und Adressbuch",
    account_preferences_settings: "Kontoeinstellungen und Präferenzen",
    encryption_keys_security: "Verschlüsselungsschlüssel und Sicherheitsdaten",
    delete_confirmation_word: "LÖSCHEN",
    type_delete_placeholder: "{word} hier eingeben",
    enter_your_password_placeholder: "Geben Sie Ihr Passwort ein",
    all_info_permanently_deleted: "Alle Ihre Daten werden dauerhaft gelöscht.",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    color_vision_description:
      "Farbfilter anwenden, um die Benutzeroberfläche an Farbsehschwächen anzupassen",
    reading_description: "Schrift und Abstände für bessere Lesbarkeit anpassen",
    motion_layout_description: "Animationen und Oberflächendichte steuern",
    manage_encryption_description:
      "Verschlüsselungsschlüssel und Kontowiederherstellung verwalten",
    password_required_title: "Passwort erforderlich",
    enter_password_view_settings:
      "Geben Sie Ihr Passwort ein, um die Verschlüsselungseinstellungen anzuzeigen",
    created_date: "Erstellt am {{date}}",
    export_public_key_label: "Öffentlichen Schlüssel exportieren",
    export_private_key_label: "Privaten Schlüssel exportieren",
    export_private_key_warning:
      "Bewahre die Datei sicher auf und teile sie nie. Wer sie hat, kann deine E-Mails lesen.",
    export_two_factor_hint:
      "Dein Konto verwendet die Zwei-Faktor-Authentifizierung. Gib den aktuellen Code aus deiner Authenticator-App ein, um fortzufahren.",
    two_fa_code_label: "2FA-Code",
    codes_remaining_count: "{{remaining}} von {{total}} verbleibend",
    codes_used_count: "{{used}} verwendet",
    running_low_warning:
      "Ihre Wiederherstellungscodes gehen zur Neige. Erstellen Sie einen neuen Satz und bewahren Sie ihn an einem sicheren Ort auf.",
    download_pdf: "PDF herunterladen",
    regenerate_codes_label: "Codes neu generieren",
    regenerate_codes_warning:
      "Ihre aktuellen Wiederherstellungscodes funktionieren nicht mehr, sobald Sie neue erstellen. Bewahren Sie die neuen Codes an einem sicheren Ort auf, bevor Sie dieses Fenster schließen. Geben Sie",
    end_to_end_encrypted: "Ende-zu-Ende-verschlüsselt",
    all_data_protected:
      "Deine gespeicherten E-Mails sind mit Schlüsseln verschlüsselt, die nur du besitzt. Aster kann Zustelldaten wie Adressen und Zeitpunkte sehen.",
    pgp_compatible: "PGP-kompatibel",
    emails_decrypted: "E-Mails entschlüsselt",
    last_decryption: "Letzte Entschlüsselung",
    encryption_behavior: "Verschlüsselungsverhalten",
    control_encryption_description:
      "Steuern Sie, wie Verschlüsselung auf Ihre E-Mails angewendet wird",
    encryption_title: "Verschlüsselung",
    alias_limit_all_used:
      "Sie haben {{used}} von {{count}} Aliasnamen in Ihrem aktuellen Plan verwendet.",
    alias_forwards_description:
      "Erstellen Sie eine neue Adresse, die an Ihren Posteingang weiterleitet.",
    address_label: "Adresse",
    display_name_sender_note:
      "Wird als Absendername angezeigt, wenn Sie von diesem Alias antworten.",
    aliases_description:
      "Erstellen Sie alternative E-Mail-Adressen, die an Ihren Hauptposteingang weiterleiten. Verwenden Sie sie zum Schutz Ihrer Privatsphäre oder zur Organisation eingehender E-Mails.",
    twin_address_reserved: "Für Sie reserviert",
    twin_address_available: "Für Sie verfügbar",
    twin_address_reserved_multiple:
      "Auf {{ count }} Domains für Sie reserviert",
    twin_address_create: "Alias erstellen",
    twin_address_dismiss: "Verwerfen",
    custom_domain_addresses_note:
      "Sie können auch Adressen auf Ihren verifizierten benutzerdefinierten Domains erstellen.",
    alias_taken_try_different:
      "Dieser Alias ist bereits vergeben. Versuchen Sie einen anderen Namen.",
    upgrade_plan_more_aliases:
      "Upgraden Sie Ihren Plan, um mehr Aliasse zu erstellen und weitere Funktionen zu erhalten.",
    upgrade_plan_more_domains:
      "Upgraden Sie Ihren Plan, um mehr Domains hinzuzufügen und weitere Funktionen zu erhalten.",
    custom_domains_not_available: "Benutzerdefinierte Domains nicht verfügbar",
    no_aliases_yet:
      "Noch keine zusätzlichen Aliasse. Erstellen Sie einen zum Schutz Ihrer Privatsphäre.",
    no_domains_yet: "Noch keine benutzerdefinierten Domains",
    continue_setup: "Einrichtung fortsetzen",
    verified_count: "{{count}}/5 verifiziert",
    domain_receives_mail_send_pending:
      "Empfängt E-Mails. Schließen Sie die Einrichtung ab, um davon zu senden.",
    used_count: "{{current}} / {{max}} verwendet",
    domains_usage_tip:
      "Sie nutzen {{current}} von {{max}} Domains in Ihrem Tarif.",
    domains_app_what_you_can_do: "Das können Sie tun",
    domains_app_know_heading: "Gut zu wissen",
    domains_app_know_middleman_title: "Aster kümmert sich für Sie um den Registrar",
    domains_app_know_middleman_desc:
      "Aster registriert und verwaltet Ihre Domain über NameSilo, einen von der ICANN akkreditierten Registrar. Sie haben nur mit Aster zu tun und brauchen nie ein separates Konto bei einem Registrar.",
    domains_app_know_privacy_title: "Ihre Daten bleiben privat",
    domains_app_know_privacy_desc:
      "Aster hält Ihre Kontaktdaten aus dem öffentlichen WHOIS heraus, sofern die Registry es zulässt. Einige wenige Endungen verlangen öffentliche Daten, und Aster kann sie dort nicht verbergen.",
    domains_app_know_accurate_title: "Registrierungsdaten müssen korrekt sein",
    domains_app_know_accurate_desc:
      "Die ICANN-Regeln verlangen für jede Domain korrekte Kontaktdaten. Eine Domain mit falschen Angaben kann gesperrt werden.",
    domains_app_know_transfer_title: "Neue Domains sind 60 Tage lang an den Registrar gebunden",
    domains_app_know_transfer_desc:
      "Nach den ICANN-Regeln ist jede neu registrierte oder übertragene Domain 60 Tage lang für Transfers gesperrt. Danach können Sie die Domain zu einem anderen Registrar umziehen.",
    domains_app_know_renew_title: "Verlängerungen halten Ihre Adressen in Betrieb",
    domains_app_know_renew_desc:
      "Sie sehen den Verlängerungspreis, bevor Sie bezahlen. Wenn eine Domain abläuft, funktionieren ihre Website und ihre E-Mail-Adressen nicht mehr. Aktivieren Sie daher die automatische Verlängerung oder verlängern Sie die Domain selbst.",
    domains_app_know_refund_title: "Registrierungen sind endgültig",
    domains_app_know_refund_desc:
      "Prüfen Sie den Namen, bevor Sie bezahlen. Wenn die Domain nicht mehr verfügbar ist, bevor Aster sie registriert, erhalten Sie Ihr Geld automatisch zurück.",
    domains_app_info_dns:
      "DNS-Einträge sind öffentliche Einstellungen, die dem Internet mitteilen, wohin Ihre E-Mails zugestellt werden und wie sich prüfen lässt, ob sie von Ihnen stammen. MX-Einträge sind für den Empfang von E-Mails zuständig. SPF, DKIM und DMARC helfen anderen Servern, E-Mails von Ihrer Domain zu vertrauen.",
    domains_app_info_whois:
      "WHOIS ist ein öffentliches Verzeichnis, das zeigt, wer eine Domain registriert hat. Aster hält Ihre Daten heraus, sofern die Registry es zulässt.",
    domains_app_info_icann:
      "Die ICANN ist die gemeinnützige Organisation, die die Regeln für Domainnamen festlegt. Jeder Registrar muss sie einhalten.",
    domains_app_info_lock:
      "Eine Registrar-Sperre verhindert, dass eine Domain zu einem anderen Registrar umzieht. Die ICANN schreibt sie für die ersten 60 Tage nach einer neuen Registrierung oder einem Transfer vor.",
    domains_app_terms: "Nutzungsbedingungen",
    domains_app_moved_note:
      "Ihre aktuellen Domains wurden automatisch zu Aster Domains übernommen. Es hat sich nichts geändert, dies ist nur eine neue Oberfläche für dieselben Domains.",
    domain_action_hide_records: "DNS-Einträge ausblenden",
    domain_action_manage_dns: "DNS-Einträge bearbeiten",
    domain_action_registration: "Verlängerung und Registrierung",
    domains_app_process_heading: "So funktioniert es",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Suchen Sie einen Namen, übertragen Sie eine Domain zu Aster oder verbinden Sie Ihre eigene.",
    domains_app_step_register_title: "Bezahlen und registrieren",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "DNS einrichten",
    domains_app_step_dns_desc: "Aster fügt Ihre E-Mail-Einträge hinzu und prüft sie.",
    domains_app_step_address_title: "Adressen hinzufügen",
    domains_app_step_address_desc:
      "Erstellen Sie Adressen auf der Domain und verwenden Sie sie in Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Sehen Sie sich zuerst den Preis an und aktivieren Sie dann die automatische Verlängerung.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Registrieren Sie Domains, verwalten Sie Ihr DNS und erledigen Sie alles über Aster als Ihren DNS-Anbieter.",
    domains_app_register_title: "Neue Domains registrieren",
    domains_app_register_desc:
      "Suchen Sie eine Domain und kaufen Sie sie. Aster richtet die DNS-Einträge für Ihre E-Mails ein.",
    domains_app_transfer_title: "Domains zu Aster übertragen",
    domains_app_transfer_desc:
      "Ziehen Sie mit einer Domain, die Ihnen bereits gehört, zu Aster um und verwalten Sie sie an einem Ort.",
    domains_app_dns_title: "DNS verwalten",
    domains_app_dns_desc:
      "Bearbeiten Sie Einträge, prüfen Sie Ihre E-Mail-Einrichtung und steuern Sie Verlängerungen, ohne Aster zu verlassen.",
    domains_app_connect_title: "Eigene Domain verbinden",
    domains_app_connect_desc:
      "Behalten Sie Ihren Registrar und verwenden Sie die Domain für Adressen in Aster Mail.",
    domains_app_more_note:
      "Möglicherweise erweitern wir Aster Domains um weitere Dienste. Einige davon könnten mit Ihrem Aster-Konto kostenlos sein.",
    domains_app_open: "Aster Domains öffnen",
    domains_app_path_heading: "Was trifft auf Sie zu?",
    domains_app_path_own_title: "Ich habe bereits eine Domain",
    domains_app_path_own_desc:
      "Lassen Sie sie bei Ihrem aktuellen Registrar. Aster zeigt Ihnen die DNS-Einträge, die Sie dort hinzufügen müssen, und prüft sie dann für Sie.",
    domains_app_manage_cta: "Meine Domains verwalten",
    domains_app_path_own_cta: "Meine Domain hinzufügen",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Suchen Sie einen Namen und kaufen Sie ihn bei Aster. Wir richten alle DNS-Einträge für Sie ein, sodass Sie nichts kopieren müssen.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Weitere Informationen",
    app_version_tip:
      "Dies ist Ihre aktuelle Versionsnummer. Sie zeigt, welche Version von {{product}} Sie verwenden. Geben Sie sie an, wenn Sie den Support kontaktieren, damit wir Ihre Meldung der richtigen Version zuordnen können. In den Einstellungen sehen Sie, ob ein Update verfügbar ist.",
    alias_usage_remaining: "Noch {{count}} Aliase in Ihrem Tarif",
    alias_usage_remaining_one: "Noch {{count}} Alias in Ihrem Tarif",
    alias_usage_remaining_other: "Noch {{count}} Aliase in Ihrem Tarif",
    alias_cap_upsell_benefit:
      "{{plan}} bietet Ihnen {{aliases}} Aliase für {{price}} pro Monat.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} bietet Ihnen unbegrenzte Aliase für {{price}} pro Monat.",
    alias_cap_upsell_alternative:
      "{{plan}} hebt das Alias-Limit auf, wenn Sie mehr brauchen.",
    alias_cap_upsell_title: "Mehr Aliasse erhalten",
    alias_cap_upsell_cta: "Auf {{plan}} upgraden",
    special_offer_button: "Sonderangebot",
    special_offer_title: "Private E-Mails zum halben Preis",
    special_offer_subtitle: "50 % Rabatt auf die ersten 12 Monate",
    special_offer_terms:
      "{{percent}} % Rabatt auf die ersten {{months}} Monate",
    special_offer_price_period: "pro Monat",
    special_offer_save_badge: "{{percent}} % sparen",
    special_offer_unavailable:
      "Dieses Angebot ist nicht mehr verfügbar. Sie können weiterhin zum regulären Preis upgraden.",
    special_offer_checkout_error:
      "Der Bezahlvorgang konnte nicht gestartet werden. Versuchen Sie es erneut.",
    special_offer_was_price: "Vorher {{price}} pro Monat",
    special_offer_original_price: "Ursprünglicher Preis: {{price}}",
    special_offer_cta: "{{percent}} % Rabatt sichern",
    special_offer_feature_aliases: "Unbegrenzte Aliase",
    special_offer_feature_vanguard: "Erweiterte Sicherheit mit Vanguard",
    special_offer_feature_storage: "500 GB verschlüsselter Speicher",
    special_offer_why_body:
      "Aster ist ein unabhängiges Unternehmen mit einem kleinen Team, und Ihre Unterstützung bedeutet uns viel. Abonnements halten den Dienst am Laufen und ermöglichen es uns, Aster jeden Tag mit Sorgfalt weiterzuentwickeln. Mit diesem Angebot fällt Ihnen der Einstieg leichter.",
    special_offer_why_label: "Warum dieses Angebot?",
    special_offer_feature_vanguard_body:
      "App-Sperre und erweiterter Datenschutz.",
    special_offer_feature_domains_body:
      "Senden Sie von Adressen auf Ihren eigenen Domains.",
    special_offer_feature_domains: "Bis zu 30 eigene Domains",
    special_offer_feature_storage_body:
      "Platz für E-Mails und Dateien aus vielen Jahren.",
    special_offer_feature_aliases_body:
      "Geben Sie jeder Website eine eigene Adresse.",
    special_offer_fine_print:
      "Sie zahlen {{offer_price}} pro Monat für die ersten {{months}} Monate. Danach verlängert sich Ihr Tarif für {{price}} pro Monat, bis Sie ihn in den Einstellungen kündigen.",
    special_offer_dismiss: "Dieses Angebot nicht mehr anzeigen",
    special_offer_dismissed_toast: "Wir zeigen Ihnen das nicht mehr an.",
    special_offer_success_title: "Danke. Sie nutzen jetzt Nova.",
    special_offer_success_body:
      "Danke für Ihr Abonnement. Ihre Unterstützung bedeutet uns sehr viel.",
    special_offer_hero_duration: "für {{months}} Monate",
    special_offer_price_period_year: "pro Jahr",
    special_offer_hero_duration_year: "für das erste Jahr",
    special_offer_fine_print_year:
      "Sie zahlen {{offer_price}} für das erste Jahr. Danach verlängert sich Ihr Tarif für {{price}} pro Jahr, bis Sie ihn in den Einstellungen kündigen.",
    special_offer_billing_period: "Abrechnungszeitraum",
    special_offer_black_friday_title:
      "Black Friday: {{percent}} % Rabatt für {{months}} Monate",
    special_offer_black_friday_body:
      "Sichern Sie sich {{percent}} % Rabatt auf jeden Jahrestarif oder jeden Monatstarif außer Star für die ersten {{months}} Monate.",
    holiday_offer_hero_off: "RABATT",
    holiday_offer_hero_first_months: "für Ihre ersten {{months}} Monate",
    holiday_offer_title:
      "Feiertagsangebot: {{percent}} % Rabatt für {{months}} Monate",
    holiday_offer_body:
      "Sichern Sie sich {{percent}} % Rabatt für die ersten {{months}} Monate auf jeden Jahrestarif oder jeden Monatstarif außer Star.",
    holiday_offer_mode_label: "Für wen das Angebot ist",
    holiday_offer_for_me: "Für mich",
    holiday_offer_as_gift: "Als Geschenk",
    holiday_gift_choose_plan: "Tarif zum Verschenken auswählen",
    holiday_gift_for_term: "für {{term}}",
    gift_term_1_month: "1 Monat",
    gift_term_3_months: "3 Monate",
    gift_term_6_months: "6 Monate",
    gift_term_1_year: "1 Jahr",
    gift_length_label: "Laufzeit des Geschenks",
    gift_star_min_term: "Ab 3 Monaten verfügbar",
    gift_button_hide: "Geschenk-Schaltfläche ausblenden",
    gift_button_dont_show: "Geschenk-Schaltfläche nicht mehr anzeigen",
    gift_button_hidden_toast: "Die Geschenk-Schaltfläche ist ausgeblendet.",
    gift_error_limit_reached:
      "Sie haben die maximale Anzahl an Geschenken für dieses Angebot gekauft.",
    gift_error_checkouts_open:
      "Sie haben mehrere nicht abgeschlossene Geschenkkäufe. Versuchen Sie es später erneut.",
    gift_error_unavailable: "Geschenke sind derzeit nicht verfügbar.",
    gift_error_already_redeemed: "Dieses Geschenk wurde bereits eingelöst.",
    gift_error_void: "Dieses Geschenk ist nicht mehr gültig.",
    gift_error_not_found:
      "Dieser Geschenklink ist ungültig. Prüfen Sie, ob Sie den ganzen Link kopiert haben.",
    gift_error_own_purchase:
      "Sie können ein selbst gekauftes Geschenk nicht einlösen. Senden Sie den Link an die beschenkte Person.",
    gift_error_recipient_has_plan:
      "Dieses Konto hat bereits einen kostenpflichtigen Tarif. Melden Sie sich mit einem Konto im kostenlosen Tarif an, um das Geschenk zu nutzen.",
    gift_error_generic: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    gift_status_ready: "Bereit zum Senden",
    gift_status_redeemed: "Eingelöst",
    gift_status_void: "Nicht mehr gültig",
    gift_link_copied: "Geschenklink kopiert",
    gift_row_title: "{{plan}} für {{term}}",
    gift_copy_link: "Link kopieren",
    gift_buy_unavailable: "Geschenke sind derzeit nicht im Angebot.",
    gift_purchase_received:
      "Vielen Dank für Ihren Kauf. Ihr Geschenklink erscheint hier in Kürze.",
    gift_purchase_cancelled:
      "Bezahlvorgang abgebrochen. Ihnen wurde nichts berechnet.",
    gift_back_to_mail: "Zurück zu Mail",
    gift_page_title: "Geschenke",
    gift_page_body:
      "Senden Sie jeden Link an die Person, für die er bestimmt ist. Sie meldet sich an oder erstellt ein Konto, um ihn einzulösen.",
    gift_pending:
      "Ihre Zahlung wird bestätigt. Ihr Geschenklink erscheint hier in Kürze.",
    gift_buy_title: "Geschenk machen",
    gift_redeem_unavailable_title: "Dieses Geschenk ist nicht verfügbar",
    gift_redeemed_title: "Sie haben jetzt {{plan}}",
    gift_redeemed_body: "Ihr Geschenk gilt für {{term}}.",
    gift_open_mail: "Aster Mail öffnen",
    gift_redeem_title: "Sie haben Aster {{plan}} geschenkt bekommen",
    gift_redeem_body:
      "Jemand hat Ihnen {{term}} Aster {{plan}} geschenkt. Melden Sie sich zum Einlösen mit einem Konto im kostenlosen Tarif an.",
    gift_redeem_cta: "Geschenk einlösen",
    gift_redeem_fine_print:
      "Das Geschenk gilt für das Konto, mit dem Sie angemeldet sind.",
    gift_create_account: "Konto erstellen",
    gift_sign_in: "Anmelden",
    gift_billing_entry_title: "Aster verschenken",
    gift_billing_entry_body:
      "Kaufen Sie Aster für eine andere Person und senden Sie ihr einen Link zum Einlösen.",
    gift_billing_entry_cta: "Geschenk machen",
    gift_hero_line: "Aster für {{percent}} % weniger verschenken",
    gift_modal_title: "Aster verschenken",
    gift_page_headline: "Aster für {{percent}} % weniger verschenken",
    gift_recipient_benefit:
      "Sie erhalten ein privates, verschlüsseltes Postfach und einen Kalender ohne Werbung.",
    gift_offer_ends_on: "Angebot endet am {{date}}",
    gift_features_title: "Das bekommen sie mit {{plan}}",
    gift_cta_full: "{{term}} {{plan}} für {{price}} verschenken",
    gift_how_it_works: "Einmal zahlen. Das Geschenk verlängert sich nie.",
    gift_page_lead:
      "Schenken Sie Freunden oder Familienmitgliedern privates E-Mail und einen privaten Kalender, geschützt durch Ende-zu-Ende-Verschlüsselung. Wählen Sie einen Tarif und eine Laufzeit, zahlen Sie einmal und senden Sie den Geschenklink. Aster hat keine Werbung und keine Investoren, daher hilft jedes Geschenk, die weitere Entwicklung zu finanzieren.",
    gift_history_title: "Deine Geschenke",
    special_offer_ends_in: "Endet in {{time}}",
    special_offer_not_on_star_monthly: "Für Star monatlich nicht verfügbar",
    special_offer_renews_at:
      "Verlängert sich nach {{months}} Monaten zu {{price}}",
    special_offer_prices_in_usd:
      "Die Preise sind in US-Dollar (USD) angegeben, der Währung, in der Sie bezahlen.",
    special_offer_success_title_plan: "Danke. Sie nutzen jetzt {{plan}}.",
    special_offer_choose_plan: "Tarif auswählen",
    plan_billing_terms:
      "Abonnements verlängern sich automatisch zum Standardpreis, bis Sie kündigen. Sie können jederzeit in den Einstellungen kündigen.",
    upgrade_offer_note:
      "Ihr Rabatt von {{percent}} % wird beim Bezahlvorgang angewendet.",
    dns_records_for_domain: "DNS-Einträge für diese Domain:",
    add_dns_records_description:
      "Fügen Sie diese DNS-Einträge bei Ihrem Domain-Registrar hinzu, um den Besitz zu verifizieren und E-Mail zu aktivieren:",
    domains_description:
      "Fügen Sie Ihre eigene Domain hinzu, um Adressen zu erstellen und E-Mails von Ihrer Domain zu senden. Verifizierte Domains erscheinen in der Alias-Domainauswahl.",
    domains_page_description:
      "Verwenden Sie Ihre eigene Domain mit Aster Mail. Fügen Sie eine Domain hinzu, die Sie bereits besitzen, oder kaufen Sie eine neue und Aster Mail richtet das DNS für Sie ein. Verifizierte Domains erscheinen in der Alias-Domainauswahl.",
    domains_yours_title: "Ihre Domains",
    domains_empty_desc:
      "Mit einer eigenen Domain kann Ihre E-Mail-Adresse so aussehen: ich@example.com.",
    domains_choice_own_desc:
      "Sie bleibt dort, wo Sie sie gekauft haben. Aster zeigt Ihnen Schritt für Schritt, was Sie ändern müssen.",
    domains_choice_buy_desc:
      "Suchen Sie nach einem Namen und kaufen Sie ihn hier. Aster richtet die Domain für Sie ein.",
    domains_add_title: "Weitere Domain hinzufügen",
    domains_status_ready: "Einsatzbereit",
    domains_status_setup: "Einrichtung nicht abgeschlossen",
    domains_status_checking: "Einrichtung wird geprüft",
    domains_status_attention:
      "Aktion erforderlich. Einige DNS-Einträge fehlen.",
    domains_status_suspended:
      "Gesperrt. Wenden Sie sich an den Support, um sie wiederherzustellen.",
    domains_load_failed:
      "Ihre Domains wurden nicht geladen. Sie sind weiterhin in Ihrem Konto.",
    add_or_buy_domain: "Domain hinzufügen oder kaufen",
    add_domain_you_own: "Eigene Domain hinzufügen",
    buy_new_domain: "Neue Domain kaufen",
    search_domains_placeholder: "Ihre Domains durchsuchen",
    no_matching_domains: "Keine Domains entsprechen Ihrer Suche.",
    domains_send_receive_description:
      "Fügen Sie Ihre eigene Domain hinzu, um E-Mails zu senden und zu empfangen. Sie benötigen Zugriff auf die DNS-Einstellungen Ihrer Domain, um die Verifizierung abzuschließen.",
    dns_propagation_close_note:
      "DNS-Änderungen können bis zu 48 Stunden dauern. Sie können diesen Assistenten schließen und später verifizieren.",
    configure_dns_description:
      "Folgen Sie jedem Schritt, um Ihre Domain einzurichten. Aster überprüft die Einträge direkt über DNS.",
    domain_input_description:
      "Geben Sie Ihren Domainnamen ein. Nach dem Hinzufügen führt Aster Sie durch die DNS-Einrichtung.",
    domain_limit_all_used:
      "Sie haben alle {{count}} Domains Ihres aktuellen Plans verwendet.",
    domain_limit_all_used_one:
      "Dein aktueller Tarif enthält 1 Domain, und du nutzt sie bereits.",
    domain_without_www_note: "Geben Sie Ihre Domain ohne www oder https:// ein",
    catch_all_label: "Catch-All",
    bimi_adj_added_title: "Titel hinzugefügt.",
    bimi_adj_converted_inline_styles: "Inline-Stile in Attribute umgewandelt.",
    bimi_adj_derived_view_box: "viewBox hinzugefügt.",
    bimi_adj_removed_doctype: "Dokumenttyp-Deklaration entfernt.",
    bimi_adj_removed_editor_data: "Editordaten entfernt.",
    bimi_adj_removed_metadata: "Metadaten entfernt.",
    bimi_adj_removed_position: "Positionsversatz entfernt.",
    bimi_adj_removed_size: "Feste Breite und Höhe entfernt.",
    bimi_adj_removed_unsupported_attributes:
      "Nicht unterstützte Attribute entfernt.",
    bimi_adj_set_tiny_ps_profile: "SVG-Profil auf Tiny PS gesetzt.",
    bimi_adjustments_title:
      "Aster hat Ihre Datei angepasst, damit sie die Anforderungen erfüllt:",
    bimi_auto_checking:
      "Aster sucht automatisch nach dem Eintrag, solange diese Seite geöffnet ist.",
    bimi_check_again: "Erneut prüfen",
    bimi_checking: "Wird geprüft",
    bimi_choose_file: "Datei auswählen",
    bimi_dmarc_invalid:
      "Ihr DMARC-Eintrag kann nicht gelesen werden. Ersetzen Sie ihn durch einen gültigen Eintrag.",
    bimi_dmarc_missing:
      "Fügen Sie einen DMARC-Eintrag mit p=quarantine oder p=reject hinzu.",
    bimi_dmarc_not_enforced:
      "Ändern Sie Ihre DMARC-Richtlinie in p=quarantine oder p=reject.",
    bimi_dmarc_organization_not_enforced:
      "Die DMARC-Richtlinie Ihrer übergeordneten Domain muss ebenfalls quarantine oder reject sein.",
    bimi_dmarc_partial:
      "Entfernen Sie das pct-Tag aus Ihrem DMARC-Eintrag oder setzen Sie es auf 100.",
    bimi_dmarc_ready: "Ihre DMARC-Richtlinie ist quarantine oder reject.",
    bimi_dmarc_subdomain_policy_none:
      "Ändern Sie das sp-Tag in Ihrem DMARC-Eintrag in quarantine oder reject.",
    bimi_drop_here: "Ziehen Sie Ihr SVG-Logo hierher.",
    bimi_err_doctype_entities:
      "Die Datei deklariert benutzerdefinierte Entitäten, die nicht zulässig sind.",
    bimi_err_empty: "Das Bild ist leer.",
    bimi_err_external_reference:
      "Die Datei verweist auf eine externe Ressource, was nicht zulässig ist.",
    bimi_err_invalid_reference:
      "Die Datei enthält einen fehlerhaften internen Verweis.",
    bimi_err_invalid_value:
      "Die Datei enthält einen nicht zulässigen Attributwert.",
    bimi_err_malformed: "Die Datei ist keine gültige SVG-Datei.",
    bimi_err_missing_view_box:
      "Das Bild hat keine viewBox. Exportieren Sie es mit einer viewBox.",
    bimi_err_not_square:
      "Das Logo ist nicht quadratisch. Legen Sie Breite und Höhe gleich fest.",
    bimi_err_not_svg: "Die Datei ist kein SVG-Bild.",
    bimi_err_not_utf8: "Die Datei ist keine SVG-Textdatei.",
    bimi_err_raster_image:
      "Die Datei enthält eine eingebettete Bitmap-Grafik. Verwenden Sie ausschließlich Vektorformen.",
    bimi_err_script_content:
      "Die Datei enthält ein Skript, was nicht zulässig ist.",
    bimi_err_text_not_outlined:
      "Das Logo enthält Text. Wandeln Sie Text vor dem Export in Pfade um.",
    bimi_err_too_complex:
      "Das Bild ist zu komplex. Vereinfachen Sie es und exportieren Sie es erneut.",
    bimi_err_too_large: "Die Datei ist zu groß.",
    bimi_err_unsupported_element: "Die Datei enthält nicht zulässige Elemente.",
    bimi_err_unsupported_style:
      "Die Datei verwendet nicht zulässige Stile oder Effekte, etwa Filter, Masken oder Stylesheets.",
    bimi_error_domain_not_active:
      "Schließen Sie die Einrichtung dieser Domain ab, bevor Sie ein Logo veröffentlichen.",
    bimi_error_file_too_large: "Die Datei ist größer als 64 KB.",
    bimi_error_logo_required:
      "Laden Sie vor dem Veröffentlichen ein Logo hoch.",
    bimi_error_not_svg_file: "Wählen Sie eine SVG-Datei aus.",
    bimi_error_throttled:
      "Warten Sie einen Moment und versuchen Sie es dann erneut.",
    bimi_errors_title:
      "Diese Datei kann nicht als Markenlogo verwendet werden:",
    bimi_last_checked: "Zuletzt geprüft: {time}",
    bimi_logo_public_note:
      "Ihr Logo ist öffentlich. Alle, die Ihre E-Mails erhalten, können es sehen.",
    bimi_logo_ready: "Ihr Logo erfüllt die Anforderungen.",
    bimi_managed_note:
      "Ihre Domain wurde über Aster gekauft, daher wird der DNS-Eintrag automatisch für Sie hinzugefügt.",
    bimi_preview_alt: "Vorschau Ihres Markenlogos",
    bimi_preview_dark: "Dunkel",
    bimi_preview_inbox_subject: "Ihr neuestes Update",
    bimi_preview_inbox_title: "So sieht es im Posteingang aus",
    bimi_preview_light: "Hell",
    bimi_publish: "Logo veröffentlichen",
    bimi_publishing: "Wird veröffentlicht",
    bimi_record_conflict:
      "Für diese Domain existiert bereits ein anderer BIMI-Eintrag. Entfernen Sie ihn, damit nur dieser Eintrag bestehen bleibt.",
    bimi_record_external:
      "Der vorhandene BIMI-Eintrag verweist auf einen anderen Host. Ersetzen Sie ihn durch diesen Eintrag, um das Hosting von Aster zu nutzen.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "Der Eintrag ist noch nicht sichtbar. DNS-Änderungen können bis zu 48 Stunden dauern.",
    bimi_record_removed:
      "Aster findet diesen Eintrag nicht mehr. Fügen Sie ihn bei Ihrem DNS-Anbieter erneut hinzu.",
    bimi_record_published: "Der Eintrag ist veröffentlicht.",
    bimi_record_title: "Fügen Sie diesen Eintrag bei Ihrem DNS-Anbieter hinzu",
    bimi_record_type: "Typ",
    bimi_copy_field: "{field} kopieren",
    bimi_record_value: "Wert",
    bimi_replace_logo: "Logo ersetzen",
    bimi_req_auth_fail:
      "Verifizieren Sie zuerst die SPF- und DKIM-Einträge für diese Domain.",
    bimi_req_auth_ok: "SPF und DKIM sind verifiziert.",
    bimi_req_auth_title: "E-Mail-Authentifizierung",
    bimi_req_dmarc_title: "DMARC-Durchsetzung",
    bimi_req_not_checked: "Noch nicht geprüft.",
    bimi_requirements_title: "Voraussetzungen",
    bimi_row_attention:
      "Ihr Logo ist veröffentlicht, aber eine Voraussetzung ist nicht mehr erfüllt.",
    bimi_row_draft:
      "Ihr Logo ist bereit. Veröffentlichen Sie es, um es zu verwenden.",
    bimi_row_external:
      "Diese Domain hat einen BIMI-Eintrag, der auf einen anderen Host verweist.",
    bimi_row_inactive:
      "Schließen Sie die Einrichtung dieser Domain ab, um ein Markenlogo hinzuzufügen.",
    bimi_row_live: "Ihr Logo ist veröffentlicht.",
    bimi_row_off:
      "Zeigen Sie Ihr Logo neben Ihren E-Mails in Posteingängen an, die Markenlogos unterstützen.",
    bimi_row_pending:
      "Fügen Sie den DNS-Eintrag hinzu und prüfen Sie dann erneut.",
    bimi_row_pending_managed:
      "Ihr DNS-Eintrag wird veröffentlicht. Dies kann einige Minuten dauern.",
    bimi_rule_safe: "Keine Skripte oder externen Links",
    bimi_rule_size: "Höchstens 32 KB, nachdem Aster die Datei optimiert hat",
    bimi_rule_square: "Quadratisch, mit gleicher Breite und Höhe",
    bimi_rule_svg: "SVG-Datei",
    bimi_rule_vector: "Nur Vektorformen, Text in Pfade umgewandelt",
    bimi_rules_title: "Dateianforderungen",
    bimi_set_up: "Einrichten",
    bimi_state_attention: "Handlungsbedarf",
    bimi_state_draft: "Nicht veröffentlicht",
    bimi_state_external: "Extern verwaltet",
    bimi_state_live: "Aktiv",
    bimi_state_pending: "Warten auf DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Schritt {current} von {total}",
    bimi_step_publish: "Veröffentlichen",
    bimi_title: "Markenlogo",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Einrichten",
    mta_sts_state_locked: "Bezahlte Tarife",
    mta_sts_state_retiring: "Wird deaktiviert",
    mta_sts_state_pending_dns: "Warten auf DNS",
    mta_sts_state_pending_certificate: "Zertifikat wird ausgestellt",
    mta_sts_state_live: "Aktiv",
    mta_sts_state_attention: "Prüfung erforderlich",
    mta_sts_row_off:
      "Verschlüsselte Verbindungen für E-Mails an diese Domain verlangen.",
    mta_sts_row_locked:
      "Gehostetes MTA-STS ist in Nova, Supernova, Duo und Family enthalten.",
    mta_sts_row_retiring:
      "Ihre Richtlinie wird deaktiviert. Absender verlangen keine Verschlüsselung mehr, sobald ihre zwischengespeicherte Kopie abläuft.",
    mta_sts_row_pending_dns:
      "Fügen Sie die DNS-Einträge aus den MTA-STS-Einstellungen hinzu.",
    mta_sts_row_pending_dns_managed:
      "Aster fügt die DNS-Einträge für Sie hinzu. Das kann einige Minuten dauern.",
    mta_sts_row_pending_certificate:
      "Ihre DNS-Einträge sind vorhanden. Aster stellt ein Zertifikat aus.",
    mta_sts_row_live: "Absender können Ihre Richtlinie finden und verwenden.",
    mta_sts_row_attention:
      "Etwas hat sich geändert. Öffnen Sie die MTA-STS-Einstellungen, um es zu prüfen.",
    mta_sts_row_inactive:
      "Verifizieren Sie zuerst diese Domain, um MTA-STS einzurichten.",
    mta_sts_attention_plan:
      "Ihr Tarif enthält kein gehostetes MTA-STS. Wechseln Sie zu einem höheren Tarif, um Ihre Richtlinie zu behalten.",
    mta_sts_attention_domain:
      "Diese Domain ist nicht verifiziert, daher stellt Aster Ihre Richtlinie nicht bereit. Verifizieren Sie die Domain, um sie wieder bereitzustellen.",
    mta_sts_attention_certificate:
      "Aster konnte kein Zertifikat für Ihren Richtlinien-Host ausstellen. Prüfen Sie, ob der CNAME-Eintrag dem angezeigten Wert entspricht, und prüfen Sie dann erneut.",
    mta_sts_attention_records:
      "Mindestens ein DNS-Eintrag fehlt oder stimmt nicht überein. Passen Sie die Einträge an die angezeigten Werte an.",
    mta_sts_record_policy_host: "Richtlinien-Host",
    mta_sts_record_policy_id: "Richtlinien-ID",
    mta_sts_record_tls_reporting: "TLS-Berichte",
    mta_sts_record_optional: "Optional",
    mta_sts_status_ok: "Gefunden",
    mta_sts_status_missing: "Noch nicht gefunden",
    mta_sts_status_wrong: "Stimmt nicht überein",
    mta_sts_status_stale: "Alte ID",
    mta_sts_status_multiple: "Mehr als ein Eintrag",
    mta_sts_error_throttled:
      "Sie nehmen zu schnell Änderungen vor. Warten Sie einige Minuten und versuchen Sie es dann erneut.",
    mta_sts_error_registrar:
      "Aster konnte die DNS-Einträge bei Ihrem Registrar nicht aktualisieren. Versuchen Sie es später erneut.",
    mta_sts_error_record_conflict:
      "Diese Domain hat bereits einen anderen MTA-STS-Eintrag. Entfernen Sie ihn und versuchen Sie es dann erneut.",
    mta_sts_error_domain_in_use:
      "MTA-STS ist für diese Domain bereits in einem anderen Konto eingerichtet.",
    mta_sts_error_capacity:
      "Aster kann gerade keine neuen MTA-STS-Richtlinien einrichten. Versuchen Sie es später erneut.",
    mta_sts_error_not_verified:
      "Verifizieren Sie diese Domain, bevor Sie MTA-STS aktivieren.",
    mta_sts_error_unsupported:
      "Diese Domain kann gehostetes MTA-STS nicht verwenden.",
    mta_sts_error_not_enabled: "MTA-STS ist für diese Domain nicht aktiviert.",
    mta_sts_locked_description:
      "Mit gehostetem MTA-STS stellen andere Mailserver E-Mails an Ihre Domain nur über verschlüsselte Verbindungen zu. Es ist in Nova, Supernova, Duo und Family enthalten.",
    mta_sts_intro:
      "MTA-STS weist andere Mailserver an, E-Mails an Ihre Domain nur über verschlüsselte, verifizierte Verbindungen zuzustellen. Aster hostet die Richtliniendatei und ihr Zertifikat für Sie.",
    mta_sts_mode_label: "Modus",
    mta_sts_mode_testing: "Test",
    mta_sts_mode_testing_description:
      "Absender melden Verbindungsprobleme, stellen E-Mails aber weiterhin zu, wenn keine sichere Verbindung zustande kommt. Beginnen Sie mit diesem Modus.",
    mta_sts_mode_enforce: "Erzwingen",
    mta_sts_mode_enforce_description:
      "Absender stellen E-Mails nur zu, wenn sie eine sichere Verbindung herstellen können.",
    mta_sts_turn_on: "Aktivieren",
    mta_sts_turning_on: "Wird aktiviert",
    mta_sts_save_mode: "Modus speichern",
    mta_sts_records_title: "DNS-Einträge",
    mta_sts_records_description:
      "Fügen Sie diese Einträge bei Ihrem DNS-Anbieter hinzu. Aster prüft sie automatisch.",
    mta_sts_records_managed:
      "Aster verwaltet das DNS dieser Domain und fügt diese Einträge für Sie hinzu.",
    mta_sts_tls_reporting_description:
      "Der TLS-Berichtseintrag ist optional. Damit bitten Sie Absender, Verbindungsprobleme an Aster zu melden.",
    mta_sts_certificate_pending:
      "Aster stellt ein Zertifikat für Ihren Richtlinien-Host aus. Das dauert meist einige Minuten.",
    mta_sts_live_message: "Ihre Richtlinie ist unter {url} aktiv.",
    mta_sts_policy_preview: "Richtliniendatei",
    mta_sts_retiring_message:
      "MTA-STS wird deaktiviert. Absender erhalten bis {date} eine Richtlinie mit dem Modus none, danach stellt Aster sie nicht mehr bereit. Aktivieren Sie MTA-STS erneut, um es zu behalten.",
    mta_sts_turn_off: "MTA-STS deaktivieren",
    mta_sts_turn_off_description:
      "Absender verlangen keine verschlüsselten Verbindungen mehr, sobald ihre zwischengespeicherte Richtlinie abläuft.",
    mta_sts_turn_off_title: "MTA-STS deaktivieren?",
    mta_sts_turn_off_body:
      "Aster stellt 8 Tage lang eine Richtlinie mit dem Modus none bereit, damit Absender ihre Kopie aktualisieren, und beendet dann die Bereitstellung. Danach können Sie die DNS-Einträge entfernen.",
    mta_sts_turn_off_confirm: "Deaktivieren",
    mta_sts_check_again: "Erneut prüfen",
    mta_sts_checking: "Wird geprüft",
    mta_sts_last_checked: "Zuletzt geprüft: {date}",
    mta_sts_plan_feature: "Gehostetes MTA-STS",
    mta_sts_plan_feature_description:
      "Aster hostet eine MTA-STS-Richtlinie für Ihre eigenen Domains, damit Absender E-Mails nur über verschlüsselte Verbindungen an Sie zustellen.",
    bimi_turn_off: "Deaktivieren",
    bimi_turn_off_body:
      "Ihr Logo wird sofort nicht mehr gehostet, und Posteingänge zeigen stattdessen ein Standardsymbol an.",
    bimi_turn_off_confirm: "Deaktivieren",
    bimi_turn_off_description:
      "Ihr Logo wird in Posteingängen nicht mehr angezeigt.",
    bimi_turn_off_remove_record:
      "Entfernen Sie den TXT-Eintrag default._bimi bei Ihrem DNS-Anbieter.",
    bimi_turn_off_title: "Markenlogo deaktivieren?",
    bimi_uploading: "Wird hochgeladen",
    bimi_verified_mark_note:
      "Einige Posteingänge zeigen Markenlogos nur für Domains mit einem Verified Mark Certificate an.",
    catch_all_description: "E-Mails an jede Adresse dieser Domain empfangen",
    use_exact_host:
      "Verwenden Sie den exakten unten angezeigten Host/Namen (einschließlich des Selektor-Präfix)",
    verification_description:
      "Beweisen Sie, dass Sie diese Domain besitzen, indem Sie einen TXT-Eintrag hinzufügen. Dies ist erforderlich, bevor andere Einträge überprüft werden.",
    mx_description:
      "Leiten Sie eingehende E-Mails an die Mailserver von Aster weiter. Ohne diesen Eintrag können Sie keine E-Mails auf Ihrer benutzerdefinierten Domain empfangen.",
    spf_description:
      "Autorisieren Sie Aster, E-Mails im Namen Ihrer Domain zu senden. Dies verhindert, dass Ihre E-Mails als Spam markiert werden.",
    dkim_description:
      "Fügen Sie eine kryptographische Signatur hinzu, um zu bestätigen, dass von Ihrer Domain gesendete E-Mails authentisch sind und nicht manipuliert wurden.",
    dmarc_description:
      "Definieren Sie, wie empfangende Server E-Mails behandeln sollen, die SPF- oder DKIM-Prüfungen nicht bestehen. Dies schützt Ihre Domain vor Spoofing.",
    verification_help:
      'Die meisten Registrare haben einen DNS- oder Zonen-Editor-Bereich. Suchen Sie nach Optionen wie "Eintrag hinzufügen" oder "DNS verwalten". Wählen Sie TXT als Eintragstyp.',
    mx_help:
      "MX-Einträge teilen anderen Mailservern mit, wohin E-Mails für Ihre Domain zugestellt werden sollen. Die Prioritätsnummer legt die Reihenfolge fest, in der Server versucht werden, wobei niedrigere Nummern zuerst an der Reihe sind.",
    spf_help:
      "SPF-Einträge sind TXT-Einträge, die angeben, welche Mailserver berechtigt sind, E-Mails für Ihre Domain zu senden. Es sollte nur ein SPF-Eintrag pro Domain existieren.",
    dkim_help:
      "DKIM verwendet kryptographische Ed25519-Signaturen. Jede über Aster gesendete E-Mail wird mit einem privaten Schlüssel signiert, und empfangende Server überprüfen die Signatur anhand dieses öffentlichen Schlüssels in Ihrem DNS.",
    dmarc_help:
      'DMARC baut auf SPF und DKIM auf, um Ihnen die Kontrolle darüber zu geben, wie nicht authentifizierte E-Mails behandelt werden. Die "Quarantäne"-Richtlinie weist Empfänger an, verdächtige E-Mails als Spam zu kennzeichnen.',
    host_required: "Geben Sie den {{label}}-Host ein.",
    host_invalid_characters:
      "Der {{label}}-Servername enthält ungültige Zeichen. Geben Sie nur den Hostnamen ein, zum Beispiel mail.example.com.",
    host_private_address:
      "Geben Sie einen öffentlichen Mailserver ein, keine lokale oder private Adresse. Verwenden Sie den öffentlichen Hostnamen, den Ihr Anbieter Ihnen genannt hat.",
    incoming_server_invalid:
      "Dies ist keine gültige Serveradresse. Geben Sie nur den Hostnamen ein, zum Beispiel imap.example.com.",
    incoming_port_error: "Geben Sie eine Portnummer zwischen 1 und 65535 ein.",
    incoming_mail_server: "Eingangs-Mailserver",
    smtp_server: "SMTP-Server",
    smtp_server_required: "Geben Sie den SMTP-Server-Host ein.",
    smtp_server_invalid:
      "Dies ist kein gültiger Postausgangsserver. Geben Sie nur den Hostnamen ein, zum Beispiel smtp.example.com.",
    smtp_private_address_error:
      "Geben Sie einen öffentlichen Mailserver ein, keine lokale oder private Adresse. Verwenden Sie den öffentlichen Hostnamen, den Ihr Anbieter Ihnen genannt hat.",
    smtp_port_error: "Geben Sie eine Portnummer zwischen 1 und 65535 ein.",
    smtp_username_required: "Geben Sie den SMTP-Benutzernamen ein.",
    smtp_password_required: "Geben Sie das SMTP-Passwort ein.",
    label_color_invalid:
      "Diese Farbe ist nicht verfügbar. Wählen Sie eine aus der Palette.",
    smtp_test_failed:
      "Der Test des Postausgangsservers ist fehlgeschlagen. Prüfen Sie Server, Port und Passwort unten.",
    deleted_emails_count: "{{count}} E-Mail(s) gelöscht",
    edit_external_account_description:
      "Aktualisieren Sie Ihre externen Kontoeinstellungen. Um Ihre Anmeldedaten zu ändern, geben Sie sie erneut ein.",
    add_external_account_description:
      "Verbinden Sie ein externes POP3- oder IMAP-Konto, um E-Mails zu importieren.",
    account_info: "Kontoinformationen",
    incoming_mail: "Eingehende E-Mail",
    protocol: "Protokoll",
    server_host: "Server-Host",
    port: "Port",
    username: "Benutzername",
    use_tls: "TLS verwenden",
    outgoing_mail_smtp: "Ausgehende E-Mail (SMTP)",
    same_as_incoming: "Wie eingehend",
    smtp_server_host: "SMTP-Server-Host",
    smtp_username: "SMTP-Benutzername",
    smtp_password: "SMTP-Passwort",
    label: "Label",
    label_name: "Label-Name",
    label_color: "Label-Farbe",
    label_name_placeholder: "z.B. Arbeits-Mail",
    sync_settings: "Synchronisierungseinstellungen",
    sync_frequency: "Synchronisierungshäufigkeit",
    imap_folders: "IMAP-Ordner",
    fetch_folders: "Ordner abrufen",
    msgs: "Nachr.",
    new: "neu",
    showing_folders: "{{shown}} von {{total}} Ordnern angezeigt",
    no_folders_found: "Keine Ordner gefunden.",
    advanced_settings: "Erweiterte Einstellungen",
    tls_method: "TLS-Methode",
    connection_timeout: "Verbindungs-Timeout (Sekunden)",
    test_connection: "Verbindung testen",
    test_smtp: "SMTP testen",
    syncing: "Synchronisieren...",
    syncing_progress: "Synchronisierung ({{processed}}/{{total}})",
    fetching_emails: "E-Mails werden abgerufen...",
    sync_failed:
      "Die Synchronisierung wurde nicht abgeschlossen. Aster Mail versucht es automatisch erneut, und Ihre E-Mails auf beiden Seiten sind sicher.",
    not_synced: "Nicht synchronisiert",
    sync_failed_detail:
      "Die letzte Synchronisierung um {{time}} wurde nicht abgeschlossen. Versuchen Sie es erneut oder prüfen Sie Ihr Konto-Passwort.",
    external_accounts: "Externe Konten",
    external_accounts_description:
      "Verbinden Sie externe E-Mail-Konten, um E-Mails von anderen Anbietern zu importieren und zu senden.",
    add_account: "Konto hinzufügen",
    remove_account: "Konto entfernen",
    no_external_accounts: "Keine externen Konten",
    no_external_accounts_description:
      "Verbinden Sie ein externes E-Mail-Konto, um E-Mails von anderen Anbietern zu importieren und zu senden",
    external_account_count: "{{count}} externes/externe Konto/Konten",
    external_account_health_summary: "Synchronisierungsstatus",
    external_account_health_ok: "In Ordnung",
    external_account_health_failing: "Fehlerhaft",
    external_account_health_reauth: "Anmeldung nötig",
    email_count: "{{count}} E-Mail(s)",
    purge_confirm_message:
      "Dies wird alle {{count}} importierten E-Mail(s) von {{email}} dauerhaft löschen. Diese Aktion kann nicht rückgängig gemacht werden.",
    this_account: "dieses Konto",
    storage_limit_reached: "Speicherlimit erreicht",
    auto_forward_title: "Automatische Weiterleitung",
    forwarding_conditions_newer:
      "Diese Regel verwendet Filter, die diese Version der App nicht unterstützt. Um die Filter zu ändern, lade die App neu oder aktualisiere sie.",
    forwarding_conditions_unreadable:
      "Diese Bedingungen können nicht gelesen werden, daher leitet diese Regel keine E-Mails weiter. Bearbeite oder entferne die Regel.",
    forwarding_unreadable_badge: "Leitet nicht weiter",
    forwarding_addresses_changed:
      "Diese Regel leitet auch an Adressen weiter, die hier nicht angezeigt werden. Lade die App neu und bearbeite die Regel dann noch einmal.",
    forwarding_failed_badge: "Wird nicht zugestellt",
    forwarding_failed_encryption:
      "Verschlüsselung erforderlich ist aktiviert, aber für {{ address }} gibt es keinen PGP-Schlüssel. Nachrichten werden deshalb nicht weitergeleitet. Deaktivieren Sie Verschlüsselung erforderlich in den Verschlüsselungseinstellungen oder fügen Sie den öffentlichen Schlüssel des Empfängers hinzu.",
    forwarding_failed_generic:
      "Die letzte Weiterleitung an {{ address }} ist fehlgeschlagen: {{ error }}",
    forwarding_failed_count: "Nicht weitergeleitete Nachrichten: {{ count }}",
    forwarding_pending_verification: "Bestätigung ausstehend",
    resend_verification_email: "Bestätigungs-E-Mail erneut senden",
    forwarding_awaiting_verification:
      "Geben Sie den an {{ addresses }} gesendeten Code ein, um die Weiterleitung zu starten.",
    forwarding_verification_sent:
      "Bestätigungs-E-Mail an {{ address }} gesendet. Die Weiterleitung startet nach der Bestätigung.",
    forwarding_verification_resent:
      "Bestätigungs-E-Mail erneut an {{ address }} gesendet",
    forwarding_confirmed_success:
      "Ziel bestätigt. Die Weiterleitung ist jetzt aktiv.",
    forwarding_confirmed_failed:
      "Dieser Bestätigungslink ist ungültig oder abgelaufen. Senden Sie über die Regel einen neuen.",
    forwarding_enter_code: "Bestätigungscode für {{ address }}",
    forwarding_code_placeholder: "8-stelliger Code",
    forwarding_confirm_code: "Bestätigen",
    forwarding_resend_code: "Code erneut senden",
    forwarding_code_confirmed:
      "{{ address }} ist bestätigt. Die Weiterleitung dorthin ist jetzt aktiv.",
    forwarding_code_invalid:
      "Dieser Code ist falsch. Prüfe die Bestätigungs-E-Mail und versuche es erneut.",
    forwarding_code_expired:
      "Dieser Code ist abgelaufen. Sende die Bestätigungs-E-Mail erneut, um einen neuen Code zu erhalten.",
    forwarding_code_attempts_exhausted:
      "Zu viele falsche Codes. Sende die Bestätigungs-E-Mail erneut, um einen neuen Code zu erhalten.",
    forwarding_send_failed:
      "Die Bestätigungs-E-Mail an {{ address }} konnte nicht gesendet werden. Sende sie erneut.",
    forwarding_send_rejected:
      "Der Mailserver von {{ address }} hat die Bestätigungs-E-Mail abgelehnt. Prüfe die Adresse und sende sie erneut.",
    auto_forward_description:
      "Leiten Sie eingehende E-Mails automatisch basierend auf Bedingungen an andere Adressen weiter. Die Server von Aster prüfen eingehende E-Mails beim Eintreffen. Bedingungen können auch den Nachrichtentext und Angaben zu Anhängen umfassen. Bei dieser Prüfung wird der Inhalt Ihrer E-Mails weder gespeichert noch protokolliert, und der Inhalt von Ende-zu-Ende-verschlüsselten E-Mails kann nicht gelesen werden.",
    add_rule: "Regel hinzufügen",
    edit_forwarding_rule: "Weiterleitungsregel bearbeiten",
    create_forwarding_rule: "Weiterleitungsregel erstellen",
    no_forwarding_rules: "Keine Weiterleitungsregeln",
    create_rule_description:
      "Erstellen Sie eine Regel, um Ihre E-Mails automatisch an andere Adressen weiterzuleiten",
    try_different_search: "Versuchen Sie einen anderen Suchbegriff",
    allowlist_title: "Erlaubnisliste",
    allowlist_description:
      "E-Mails von erlaubten Absendern werden niemals als Spam markiert.",
    add_to_allowlist: "Zur Erlaubnisliste hinzufügen",
    allowlist_popup_description:
      "E-Mails von diesem Absender oder dieser Domain werden niemals als Spam markiert und erreichen immer Ihren Posteingang.",
    entire_domain: "Gesamte Domain",
    unreadable_entry_title: "Unlesbarer Eintrag",
    unreadable_entry_hint:
      "Dieses Gerät kann diesen Eintrag nicht lesen. Er gilt weiterhin, bis Sie ihn löschen.",
    unreadable_entries_notice:
      "Einige Einträge können auf diesem Gerät nicht gelesen werden und werden deshalb hier nicht angezeigt.",
    external_accounts_limit_reached:
      "Sie können bis zu {{count}} Konten verbinden. Um ein weiteres hinzuzufügen, entfernen Sie zuerst eines.",
    ext_v2_smtp_verify_failed:
      "Der SMTP-Server hat die Anmeldung abgelehnt. Prüfen Sie Server, Port, Benutzername und Passwort und versuchen Sie es erneut.",
    ext_v2_send_only_credentials_invalid:
      "Einige Versandangaben sind ungültig. Prüfen Sie jedes Feld und versuchen Sie es erneut.",
    ext_v2_mode_invalid: "Dieser Kontotyp wird nicht unterstützt.",
    ext_v2_mode_unavailable:
      "Dieser Kontotyp ist für Ihr Konto nicht verfügbar.",
    ext_v2_from_not_verified:
      "Von diesem Konto können Sie nur mit der bestätigten Adresse senden.",
    ext_v2_account_paused_send:
      "Dieses Konto ist pausiert, daher können Sie nicht davon senden. Um es fortzusetzen, führen Sie ein Upgrade durch oder entfernen Sie ein anderes Konto.",
    ext_v2_account_changed:
      "Dieses Konto wurde während der Bearbeitung geändert. Laden Sie die Seite neu und versuchen Sie es erneut.",
    ext_v2_test_throttled:
      "Zu viele Verbindungstests. Warten Sie einige Minuten und versuchen Sie es erneut.",
    ext_v2_send_only_limit_reached:
      "Sie haben das Limit Ihres Tarifs für Nur-Senden-Konten erreicht.",
    ext_v2_sync_limit_reached:
      "Sie haben das Limit Ihres Tarifs für synchronisierte Konten erreicht.",
    ext_v2_protocol_tooltip_smtp: "Sendet über den SMTP-Server des Kontos",
    ext_v2_send_only_badge: "Nur senden",
    ext_v2_send_only_tooltip:
      "Aster Mail sendet von dieser Adresse, ruft aber keine E-Mails davon ab.",
    ext_v2_plan_paused_badge: "Pausiert",
    ext_v2_plan_paused_tooltip:
      "Dieses Konto überschreitet das Limit Ihres Tarifs und ist daher pausiert. Um es fortzusetzen, führen Sie ein Upgrade durch.",
    ext_v2_sync_limit_footer:
      "Sie haben das Limit für synchronisierte Konten erreicht. Nur-Senden-Konten können Sie weiterhin hinzufügen.",
    ext_v2_send_only_limit_footer:
      "Sie haben das Limit für Nur-Senden-Konten erreicht. Synchronisierte Konten können Sie weiterhin hinzufügen.",
    ext_v2_mode_chooser_title: "Konto hinzufügen",
    ext_v2_mode_chooser_description:
      "Wählen Sie, wie Aster Mail mit diesem Konto arbeitet.",
    ext_v2_mode_sync_title: "E-Mails synchronisieren",
    ext_v2_mode_sync_description:
      "Aster Mail ruft E-Mails von diesem Konto ab und kann darüber senden.",
    ext_v2_mode_send_only_title: "Nur senden",
    ext_v2_mode_send_only_description:
      "Senden Sie über den SMTP-Server der Adresse. Aster Mail ruft niemals E-Mails davon ab.",
    ext_v2_upgrade_badge: "Upgrade",
    ext_v2_send_only_add_title: "Nur-Senden-Konto hinzufügen",
    ext_v2_send_only_edit_title: "Nur-Senden-Konto bearbeiten",
    ext_v2_send_only_description:
      "Geben Sie die SMTP-Daten Ihres E-Mail-Anbieters ein. Aster Mail verschlüsselt Ihr Passwort und ruft niemals E-Mails von diesem Konto ab.",
    ext_v2_from_address: "Absenderadresse",
    ext_v2_from_name: "Anzeigename",
    ext_v2_send_only_verify_note:
      "Beim Speichern meldet sich Aster Mail beim SMTP-Server an, um diese Angaben zu prüfen.",
    ext_v2_send_only_verifying: "Wird überprüft...",
    ext_v2_field_host_invalid: "Geben Sie einen gültigen SMTP-Servernamen ein.",
    ext_v2_field_port_invalid: "Verwenden Sie Port 465, 587 oder 2525.",
    ext_v2_field_username_invalid:
      "Geben Sie einen gültigen Benutzernamen ein.",
    ext_v2_field_password_invalid: "Geben Sie ein gültiges Passwort ein.",
    ext_v2_field_from_address_invalid:
      "Geben Sie eine gültige E-Mail-Adresse ein.",
    ext_v2_field_from_name_invalid:
      "Der Anzeigename muss in eine Zeile passen und darf höchstens 128 Zeichen lang sein.",
    ext_v2_usage_send_only_accounts: "Nur-Senden-Konten",
    ext_v2_oauth_limit_reason:
      "Sie haben das Limit Ihres Tarifs für externe Konten erreicht.",
    ext_v2_upgrade_send_only_note:
      "Führen Sie ein Upgrade durch, um weitere Nur-Senden-Konten hinzuzufügen.",
    ext_v2_plan_free_import: "1, nur Import",
    ext_v2_plan_tip_external_accounts:
      "Holen Sie E-Mails aus Ihren anderen E-Mail-Konten über IMAP oder POP3 in Aster Mail. Im Free-Tarif importiert Aster Mail E-Mails von einem Konto in eine Richtung.",
    ext_v2_plan_f_send_only_accounts: "Nur-Senden-Konten",
    ext_v2_plan_tip_send_only_accounts:
      "Senden Sie über den SMTP-Server einer anderen Adresse. Aster Mail ruft von diesen Konten niemals E-Mails ab.",
    ext_v2_plan_f_two_way_sync: "Synchronisierung in beide Richtungen",
    ext_v2_plan_tip_two_way_sync:
      "Wenn Sie in Aster Mail E-Mails lesen, markieren, verschieben oder löschen, geschieht dasselbe im anderen Konto.",
    ext_v2_plan_f_instant_sync: "Sofortige Synchronisierung",
    ext_v2_plan_tip_instant_sync:
      "Neue E-Mails aus Ihren anderen Konten kommen an, sobald sie zugestellt werden, nicht nach Zeitplan.",
    ext_v2_plan_f_source_cleanup: "Aus der Quelle löschen",
    ext_v2_plan_tip_source_cleanup:
      "Sobald E-Mails sicher in Aster Mail sind, werden ältere Kopien aus dem anderen Konto entfernt.",
    ext_v2_plan_f_catch_all_send: "Von jeder Catch-All-Adresse senden",
    ext_v2_plan_tip_catch_all_send:
      "Senden und antworten Sie von jeder Adresse einer benutzerdefinierten Domain mit aktiviertem Catch-All.",
    ext_v2_plan_f_custom_domain_primary: "Eigene Domain als Hauptadresse",
    ext_v2_plan_tip_custom_domain_primary:
      "Machen Sie eine Adresse Ihrer eigenen Domain zur Hauptadresse Ihres Kontos.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} externe Konten mit Synchronisierung in beide Richtungen",
    ext_v2_plan_desc_external_accounts:
      "Synchronisierung in beide Richtungen, sofortige Zustellung und Bereinigung alter E-Mails an der Quelle",
    ext_v2_plan_synced_accounts_suffix:
      "externe Konten mit Synchronisierung in beide Richtungen",
    ext_v2_rule_field_source: "Empfangen über",
    ext_v2_rule_source_aster: "Aster-Adresse",
    ext_v2_notify_sources_title: "Quellen",
    ext_v2_notify_sources_description:
      "Wählen Sie, welche Quellen Sie über neue E-Mails benachrichtigen.",
    ext_v2_notify_source_all: "Alle neuen E-Mails",
    ext_v2_notify_source_none: "Keine",
    ext_v2_notify_source_save_failed:
      "Die Benachrichtigungseinstellung wurde nicht gespeichert. Versuchen Sie es erneut.",
    ext_v2_source_removed: "Entfernte Quelle",
    ext_v2_source_device: "Import vom Gerät",
    ext_v2_source_forwarding: "Weitergeleitete E-Mails",
    ext_v2_protocol_tooltip_oauth:
      "Durch Anmeldung bei Ihrem Anbieter verbunden. Aster Mail sieht Ihr Passwort nie.",
    ext_v2_all_limits_footer:
      "Sie haben das Limit für synchronisierte und Nur-Senden-Konten erreicht. Um ein weiteres hinzuzufügen, entfernen Sie eines oder führen Sie ein Upgrade durch.",
    ext_v2_usage_synced_accounts: "Synchronisierte Konten",
    ext_v2_usage_over_limit_note:
      "Konten über dem Limit deines Tarifs sind pausiert. Um sie fortzusetzen, führe ein Upgrade durch oder entferne ein Konto.",
    ext_v2_label_description:
      "Aster Mail versieht E-Mails von diesem Konto mit diesem Label.",
    ext_v2_folders_inbox_note:
      "Der Posteingang wird immer synchronisiert. Wählen Sie weitere Ordner aus, die Sie synchronisieren möchten.",
    ext_v2_tls_description: "Verschlüssle die Verbindung zum Server.",
    ext_v2_smtp_same_description:
      "Melden Sie sich beim Postausgangsserver mit dem Benutzernamen und Passwort für eingehende E-Mails an.",
    ext_v2_folders_selected: "{{selected}} von {{total}} ausgewählt",
    ext_v2_sync_frequency_description:
      "Wie oft Aster Mail dieses Konto auf neue E-Mails prüft.",
    ext_v2_advanced_description:
      "Verschlüsselungsmethode und Verbindungs-Timeout.",
    ext_v2_tls_method_description:
      "Wie die Verbindung zum Server verschlüsselt wird.",
    ext_v2_timeout_description:
      "Sekunden, die auf den Server gewartet wird, bevor die Verbindung fehlschlägt.",
    ext_v2_two_way_needs_imap:
      "Die Synchronisierung in beide Richtungen funktioniert nur mit IMAP-Konten und Konten, die per Anmeldung verbunden sind.",
    ext_v2_two_way_unverified:
      "Um die Synchronisierung in beide Richtungen zu aktivieren, testen Sie zuerst die Verbindung zu diesem Konto.",
    ext_v2_two_way_needs_folders:
      "Um die Synchronisierung in beide Richtungen zu aktivieren, wählen Sie zuerst die zu synchronisierenden Ordner aus.",
    ext_v2_cleanup_needs_two_way:
      "Um E-Mails auf dem Server zu bereinigen, aktivieren Sie zuerst die Synchronisierung in beide Richtungen.",
    ext_v2_two_way_title: "Synchronisierung in beide Richtungen",
    ext_v2_two_way_label: "Änderungen an dieses Konto zurückübertragen",
    ext_v2_two_way_description:
      "Wenn Sie in Aster E-Mails lesen, markieren, verschieben oder löschen, geschieht dieselbe Änderung in {{email}}.",
    ext_v2_two_way_on:
      "Die Synchronisierung in beide Richtungen ist aktiviert.",
    ext_v2_two_way_off:
      "Die Synchronisierung in beide Richtungen ist deaktiviert.",
    ext_v2_two_way_confirm_title:
      "Synchronisierung in beide Richtungen aktivieren?",
    ext_v2_two_way_confirm_message:
      "Wenn du in Aster E-Mails liest, markierst, verschiebst oder löschst, passiert dieselbe Änderung in {{email}}. Nachrichten, die du in Aster löschst, werden auch in {{email}} in den Papierkorb verschoben.",
    ext_v2_two_way_confirm_action: "Aktivieren",
    ext_v2_two_way_matching:
      "Aster gleicht vorhandene E-Mails mit {{email}} ab. Bisher wurden {{count}} Nachrichten zugeordnet.",
    ext_v2_two_way_pending:
      "{{count}} Änderungen warten auf die Synchronisierung.",
    ext_v2_two_way_failing:
      "{{count}} Änderungen haben {{email}} nicht erreicht. Aster versucht es automatisch erneut.",
    ext_v2_two_way_up_to_date: "Alle Änderungen sind synchronisiert.",
    ext_v2_two_way_paused_no_trash:
      "Die Synchronisierung in beide Richtungen ist pausiert, weil Aster in {{email}} keinen Papierkorb findet.",
    ext_v2_cleanup_title: "Bereinigung auf dem Server",
    ext_v2_cleanup_description:
      "Verschiebt ältere E-Mails in {{email}} in den Papierkorb, nachdem Aster sie gespeichert hat. Markierte E-Mails bleiben, wo sie sind.",
    ext_v2_cleanup_label: "E-Mails in den Papierkorb verschieben nach",
    ext_v2_cleanup_never: "Nie",
    ext_v2_cleanup_days: "{{count}} Tagen",
    ext_v2_cleanup_review_title: "Erste Bereinigung prüfen",
    ext_v2_cleanup_review_description:
      "Bevor Aster etwas verschiebt, prüfen Sie, was die erste Bereinigung umfasst.",
    ext_v2_cleanup_preview: "Prüfen",
    ext_v2_cleanup_summary_count:
      "{{count}} Nachrichten werden in {{email}} in den Papierkorb verschoben.",
    ext_v2_cleanup_summary_none:
      "Noch sind keine Nachrichten alt genug zum Verschieben. Die Bereinigung startet, sobald welche alt genug sind.",
    ext_v2_cleanup_summary_oldest: "Älteste Nachricht: {{date}}",
    ext_v2_cleanup_summary_folders: "Ordner: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} markierte Nachrichten bleiben, wo sie sind.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} Nachrichten bleiben, wo sie sind, weil Aster sie nicht zuverlässig zuordnen kann.",
    ext_v2_cleanup_confirm: "Bereinigung aktivieren",
    ext_v2_cleanup_active:
      "E-Mails, die älter als {{count}} Tage sind, werden in {{email}} in den Papierkorb verschoben, nachdem Aster sie gespeichert hat.",
    ext_v2_cleanup_confirmed: "Die Bereinigung auf dem Server ist aktiviert.",
    ext_v2_cleanup_saved: "Bereinigungseinstellung gespeichert.",
    ext_v2_cleanup_paused_plan:
      "Die Bereinigung ist pausiert, weil Ihr Tarif sie nicht umfasst.",
    ext_v2_cleanup_paused_no_trash:
      "Die Bereinigung ist pausiert, weil Aster in {{email}} keinen Papierkorb findet.",
    ext_v2_cleanup_history: "Bereinigungsverlauf",
    ext_v2_cleanup_history_empty:
      "Bisher wurden keine Bereinigungen ausgeführt.",
    ext_v2_cleanup_run_moved:
      "{{moved}} von {{eligible}} Nachrichten verschoben",
    ext_v2_cleanup_run_skipped: "{{count}} übersprungen",
    ext_v2_cleanup_run_in_progress: "Läuft",
    ext_v2_forwarding_title: "Weiterleitungsadresse",
    ext_v2_forwarding_description:
      "Empfangen Sie E-Mails von {{email}}, ohne das Passwort des Kontos weiterzugeben. An diese Adresse gesendete E-Mails erhalten das Label {{label}}.",
    ext_v2_forwarding_step_copy: "Kopieren Sie die Adresse oben.",
    ext_v2_forwarding_step_add:
      "Leiten Sie E-Mails in den Einstellungen von {{email}} an diese Adresse weiter.",
    ext_v2_forwarding_step_confirm:
      "Wenn {{email}} eine Bestätigungsnachricht sendet, kommt sie in Aster mit dem Label {{label}} an.",
    ext_v2_forwarding_create: "Adresse erstellen",
    ext_v2_forwarding_created: "Weiterleitungsadresse erstellt.",
    ext_v2_forwarding_last_received: "Letzte Nachricht empfangen: {{date}}",
    ext_v2_forwarding_never_received: "Noch keine E-Mails empfangen",
    ext_v2_forwarding_hidden:
      "Diese Adresse kann auf diesem Gerät nicht angezeigt werden. Ersetzen Sie sie, um eine neue zu erhalten.",
    ext_v2_forwarding_replace: "Ersetzen",
    ext_v2_forwarding_replace_title: "Weiterleitungsadresse ersetzen?",
    ext_v2_forwarding_replace_message:
      "Aster erstellt eine neue Adresse und nimmt an der alten keine E-Mails mehr an. Aktualisieren Sie anschließend die Weiterleitungseinstellung in {{email}}.",
    ext_v2_forwarding_replaced: "Weiterleitungsadresse ersetzt.",
    ext_v2_forwarding_remove: "Entfernen",
    ext_v2_forwarding_remove_title: "Weiterleitungsadresse entfernen?",
    ext_v2_forwarding_remove_message:
      "Aster nimmt an dieser Adresse keine E-Mails mehr an. Bereits empfangene E-Mails bleiben in Aster.",
    ext_v2_forwarding_removed: "Weiterleitungsadresse entfernt.",
    ext_v2_forwarding_limit:
      "Sie haben das Limit Ihres Tarifs für Weiterleitungsadressen erreicht.",
    no_allowed_senders: "Keine erlaubten Absender",
    add_senders_allowlist_hint:
      "Fügen Sie Absender oder Domains hinzu, damit deren E-Mails immer Ihren Posteingang erreichen",
    allowed_senders_count: "{{count}} erlaubte(r) Absender",
    added_on_date: "Hinzugefügt am {{date}}",
    enter_domain_placeholder: "Domain eingeben (z. B. firma.de)",
    enter_email_placeholder: "E-Mail-Adresse eingeben...",
    remove_count: "Entfernen ({{count}})",
    select_import_source: "Wählen Sie aus, woher Ihre E-Mails stammen",
    back_to_providers: "← Zurück zu Anbietern",
    drop_files_here: "Dateien hier ablegen",
    drag_drop_files: "Dateien hierher ziehen und ablegen",
    supported_import_formats: "Unterstützt MBOX-, EML-, CSV- und PST-Dateien",
    import_file_attachments_note:
      "In den kostenpflichtigen Tarifen werden beim Dateiimport Ihre Nachrichten mit ihren Anhängen übernommen. Im kostenlosen Tarif werden Ihre Nachrichten ohne Anhänge übernommen.",
    browse_files: "Dateien durchsuchen",
    importing_emails_progress: "E-Mails werden importiert...",
    emails_of_total: "{{current}} von {{total}} E-Mails",
    cancel_import: "Import abbrechen",
    emails_imported_count: "{{count}} E-Mails importiert",
    emails_imported_count_one: "{{count}} E-Mail importiert",
    duplicates_skipped: "{{count}} Duplikate übersprungen",
    duplicates_skipped_one: "{{count}} Duplikat übersprungen",
    import_attachments_filled:
      "Anhänge zu {{count}} bereits importierten Nachrichten hinzugefügt",
    import_attachments_filled_one:
      "Anhänge zu {{count}} bereits importierten Nachricht hinzugefügt",
    import_attachment_daily_limit:
      "Sie haben das heutige Limit für importierte Anhänge erreicht, daher wurden einige Nachrichten ohne Anhänge importiert. Um sie hinzuzufügen, importieren Sie dieselbe Datei morgen erneut.",
    import_review_attachments_free:
      "{{count}} Nachrichten haben Anhänge. Im kostenlosen Tarif werden diese Nachrichten ohne Anhänge übernommen. Um die Anhänge zu behalten, führen Sie vor dem Import ein Upgrade durch.",
    import_review_attachments_free_one:
      "{{count}} Nachricht hat Anhänge. Im kostenlosen Tarif wird sie ohne Anhänge übernommen. Um die Anhänge zu behalten, führen Sie vor dem Import ein Upgrade durch.",
    import_attachments_skipped_free:
      "{{count}} Nachrichten wurden ohne Anhänge übernommen, da Dateiimporte im kostenlosen Tarif keine Anhänge enthalten. Um sie hinzuzufügen, führen Sie ein Upgrade durch und importieren Sie dieselben Dateien erneut. Ihre Nachrichten werden dabei nicht doppelt angelegt.",
    import_attachments_skipped_free_one:
      "{{count}} Nachricht wurde ohne Anhänge übernommen, da Dateiimporte im kostenlosen Tarif keine Anhänge enthalten. Um sie hinzuzufügen, führen Sie ein Upgrade durch und importieren Sie dieselben Dateien erneut. Ihre Nachrichten werden dabei nicht doppelt angelegt.",
    import_attachments_skipped_retry:
      "{{count}} Nachrichten wurden ohne Anhänge übernommen. Um sie hinzuzufügen, importieren Sie dieselben Dateien später erneut. Ihre Nachrichten werden dabei nicht doppelt angelegt.",
    import_attachments_skipped_retry_one:
      "{{count}} Nachricht wurde ohne Anhänge übernommen. Um sie hinzuzufügen, importieren Sie dieselben Dateien später erneut. Ihre Nachrichten werden dabei nicht doppelt angelegt.",
    import_review_ready: "{{count}} E-Mails sind bereit zum Import.",
    import_review_ready_one: "{{count}} E-Mail ist bereit zum Import.",
    import_review_trash_found:
      "{{count}} davon lagen in Ihrem alten Konto im Papierkorb. Wählen Sie, wohin sie verschoben werden.",
    import_review_trash_found_one:
      "{{count}} davon lag in Ihrem alten Konto im Papierkorb. Wählen Sie, wohin sie verschoben wird.",
    import_review_trash_label: "Nachrichten aus dem Papierkorb",
    import_trash_mode_archive: "Ins Archiv verschieben",
    import_trash_mode_archive_hint:
      "Hält sie aus dem Posteingang heraus, ohne sie zu löschen.",
    import_trash_mode_trash: "Im Papierkorb lassen",
    import_trash_mode_trash_hint:
      "Aster löscht Nachrichten im Papierkorb nach 30 Tagen endgültig.",
    import_trash_mode_skip: "Nicht importieren",
    import_trash_mode_skip_hint: "Lässt sie bei diesem Import aus.",
    import_review_spam_note:
      "{{count}} E-Mails aus dem Spam-Ordner landen in Ihrem Spam-Ordner.",
    import_review_spam_note_one:
      "{{count}} E-Mail aus dem Spam-Ordner landet in Ihrem Spam-Ordner.",
    import_review_start: "Import starten",
    import_trash_archived:
      "{{count}} E-Mails aus Ihrem alten Papierkorb sind im Archiv",
    import_trash_archived_one:
      "{{count}} E-Mail aus Ihrem alten Papierkorb ist im Archiv",
    import_trash_kept:
      "{{count}} E-Mails sind im Papierkorb und werden nach 30 Tagen endgültig gelöscht",
    import_trash_kept_one:
      "{{count}} E-Mail ist im Papierkorb und wird nach 30 Tagen endgültig gelöscht",
    import_trash_skipped:
      "{{count}} E-Mails aus Ihrem alten Papierkorb übersprungen",
    import_trash_skipped_one:
      "{{count}} E-Mail aus Ihrem alten Papierkorb übersprungen",
    import_drafts_chats_skipped: "{{count}} Entwürfe und Chats übersprungen",
    import_drafts_chats_skipped_one: "{{count}} Entwurf oder Chat übersprungen",
    import_invalid_skipped:
      "{{count}} Nachrichten ohne Absender oder Inhalt übersprungen",
    import_invalid_skipped_one:
      "{{count}} Nachricht ohne Absender oder Inhalt übersprungen",
    import_too_large_skipped:
      "{{count}} E-Mails überschreiten das {{limit}}-MB-Limit und wurden nicht importiert",
    import_too_large_skipped_one:
      "{{count}} E-Mail überschreitet das {{limit}}-MB-Limit und wurde nicht importiert",
    import_folder_hint:
      "E-Mails nicht gefunden? Prüfen Sie die Spam- und Gesendet-Ordner - importierte E-Mails können dort einsortiert sein.",
    n_failed_count: "{{count}} fehlgeschlagen",
    import_failure_read_failed:
      "{{count}} konnten nicht aus der Datei gelesen werden",
    import_failure_prepare_failed:
      "{{count}} konnten nicht für den Import vorbereitet werden",
    import_failure_server_rejected:
      "{{count}} wurden vom Server nicht akzeptiert",
    import_failure_upload_failed:
      "{{count}} konnten nicht hochgeladen werden. Prüfe deine Verbindung.",
    import_reason_too_large: "Zu groß für den Import",
    import_reason_unreadable_encoding:
      "Die Textkodierung konnte nicht gelesen werden",
    import_reason_missing_sender: "Keine Absenderadresse",
    import_reason_empty_message: "Kein Betreff, Text oder Anhang",
    import_reason_unsupported_file: "Keine E-Mail-Datei",
    import_reason_unrecognized_format: "Dateiformat nicht erkannt",
    import_reason_no_messages: "Keine Nachrichten in der Datei gefunden",
    import_reason_parse_failed: "Konnte nicht als E-Mail gelesen werden",
    import_reason_read_failed: "Die Datei konnte nicht geöffnet werden",
    import_reason_duplicate: "Bereits in deinem Postfach",
    import_reason_draft_skipped: "Entwurf oder Chat, nicht importiert",
    import_reason_trash_skipped: "Im Papierkorb, nicht importiert",
    import_reason_encryption_failed: "Konnte nicht verschlüsselt werden",
    import_reason_upload_failed: "Hochladen fehlgeschlagen",
    import_reason_server_rejected: "Vom Server abgelehnt",
    import_reason_unconfirmed:
      "Hochladen nicht bestätigt. Importiere die Datei erneut.",
    import_reason_storage_full: "Dein Speicher ist voll",
    import_reason_cancelled: "Import abgebrochen",
    import_skipped_list_title: "Nicht importiert ({{count}})",
    import_download_report: "Liste herunterladen",
    import_report_file: "Datei",
    import_report_message: "Nachricht",
    import_report_reason: "Grund",
    import_report_message_number: "Nachricht {{number}}",
    import_retry_failed: "Fehlgeschlagene erneut versuchen",
    import_folders_skipped:
      "{{count}} Ordner konnte nicht erstellt werden, daher liegen seine Nachrichten im Posteingang.",
    import_folders_skipped_one:
      "{{count}} Ordner konnte nicht erstellt werden, daher liegen seine Nachrichten im Posteingang.",
    import_folders_skipped_other:
      "{{count}} Ordner konnten nicht erstellt werden, daher liegen ihre Nachrichten im Posteingang.",
    import_folders_skipped_plural:
      "{{count}} Ordner konnten nicht erstellt werden, daher liegen ihre Nachrichten im Posteingang.",
    import_labels_created: "{{count}} Labels erstellt",
    import_labels_created_one: "{{count}} Label erstellt",
    import_labels_skipped:
      "{{count}} Labels konnten nicht erstellt werden, daher werden ihre Nachrichten ohne sie importiert.",
    import_labels_skipped_one:
      "{{count}} Label konnte nicht erstellt werden, daher werden seine Nachrichten ohne es importiert.",
    storage_quota_reached:
      "Ihr Speicher ist voll. Um Platz für weitere Importe zu schaffen, upgraden Sie Ihren Tarif oder löschen Sie einige E-Mails.",
    no_emails_in_file:
      "In den ausgewählten Dateien wurden keine E-Mails gefunden. Stellen Sie sicher, dass jede Datei in einem unterstützten Format vorliegt (MBOX, EML, CSV oder PST).",
    import_failed:
      "Der Import wurde nicht abgeschlossen. Versuchen Sie es erneut. Ihre vorhandenen Daten sind unverändert.",
    failed_to_parse_file:
      "Diese Datei konnte nicht gelesen werden. Versuchen Sie es mit einer anderen Datei.",
    plan_storage_value: "{{value}} Speicher",
    plan_aliases_count: "{{count}} Aliase",
    plan_domains_count: "{{count}} Domain(s)",
    forwarding_rules_count: "{{count}} Weiterleitungsregel(n)",
    keeps_copy: "Behält Kopie",
    vacation_reply_title: "Abwesenheitsantwort",
    vacation_reply_description:
      "Richten Sie eine automatische Antwort für eingehende E-Mails ein, wenn Sie abwesend sind. Sie verwendet nur Absender- und Empfänger-Metadaten und greift nicht auf E-Mail-Inhalte zu.",
    vacation_reply_subject: "Betreff",
    vacation_reply_body: "Nachricht",
    vacation_reply_start_date: "Startdatum",
    vacation_reply_end_date: "Enddatum",
    vacation_reply_external_only: "Nur an externe Absender antworten",
    vacation_reply_enabled: "Abwesenheitsantwort aktiv",
    vacation_reply_starts_on: "Abwesenheitsantwort beginnt am {{date}}",
    vacation_reply_ended_on: "Abwesenheitsantwort endete am {{date}}",
    vacation_reply_disabled: "Abwesenheitsantwort pausiert",
    vacation_reply_save: "Speichern",
    vacation_reply_delete: "Löschen",
    vacation_reply_delete_title: "Abwesenheitsnotiz löschen?",
    vacation_reply_delete_message:
      "Ihre Abwesenheitsnotiz und ihr Zeitplan werden entfernt.",
    delete_forwarding_rule_title: "Weiterleitungsregel entfernen?",
    delete_forwarding_rule_message:
      "E-Mails, die dieser Regel entsprechen, werden nicht mehr weitergeleitet.",
    vacation_reply_empty: "Keine Abwesenheitsantwort konfiguriert",
    vacation_reply_saved: "Abwesenheitsantwort gespeichert",
    vacation_reply_deleted: "Abwesenheitsantwort gelöscht",
    vacation_reply_toggled_on: "Abwesenheitsantwort aktiviert",
    vacation_reply_toggled_off: "Abwesenheitsantwort deaktiviert",
    blocked_senders_title: "Blockierte Absender",
    blocked_senders_description:
      "E-Mails von blockierten Absendern werden automatisch aus Ihrem Posteingang gefiltert.",
    block_sender_popup_description:
      "E-Mails von diesem Absender werden automatisch aus Ihrem Posteingang gefiltert.",
    no_blocked_senders: "Keine blockierten Absender",
    block_senders_hint:
      "Blockieren Sie Absender über das Profilmenü, um deren E-Mails aus Ihrem Posteingang zu filtern",
    blocked_senders_count: "{{count}} blockierter/blockierte Absender",
    blocked_date: "Blockiert am {{date}}",
    block_dialog_title_sender: "{{sender}} blockieren?",
    block_dialog_title_domain: "{{domain}} blockieren?",
    block_mode_block: "Vollständig blockieren",
    block_mode_block_description:
      "Nachrichten von diesem Absender werden nicht zugestellt. Sie erscheinen in keinem Ordner, auch nicht im Spam.",
    block_mode_spam: "In den Spam verschieben",
    block_mode_spam_description:
      "Nachrichten von diesem Absender landen in deinem Spam-Ordner.",
    block_move_existing:
      "Vorhandene Nachrichten von diesem Absender auch in den Papierkorb verschieben",
    block_move_existing_count:
      "Auch {{count}} vorhandene Nachrichten von diesem Absender in den Papierkorb verschieben",
    block_move_existing_count_one:
      "Auch {{count}} vorhandene Nachricht von diesem Absender in den Papierkorb verschieben",
    block_restore_hint_days:
      "Du kannst sie {{count}} Tage lang aus dem Papierkorb wiederherstellen.",
    block_restore_hint_days_one:
      "Du kannst sie {{count}} Tag lang aus dem Papierkorb wiederherstellen.",
    block_restore_hint: "Du kannst sie aus dem Papierkorb wiederherstellen.",
    block_also_report: "Auch als Spam melden",
    blocked_senders_mode_description:
      "E-Mails von blockierten Absendern und Domains werden dir nicht zugestellt oder landen im Spam, je nach der Option, die du für jeden Eintrag wählst. Wenn du eine Domain blockierst, werden auch ihre Subdomains blockiert.",
    block_default_mode: "Standard für neue Blockierungen",
    blocked_mode_block_label: "Vollständig blockiert",
    blocked_mode_spam_label: "In den Spam verschoben",
    block_mode_label: "Blockieroption",
    unblock_new_mail_only:
      "Das Aufheben der Blockierung gilt nur für neue E-Mails.",
    block_moved_to_trash: "{{count}} Nachrichten in den Papierkorb verschoben",
    block_moved_to_trash_one:
      "{{count}} Nachricht in den Papierkorb verschoben",
    block_move_partial:
      "Einige vorhandene Nachrichten konnten nicht in den Papierkorb verschoben werden. Versuche es später erneut.",
    block_system_sender_refused:
      "Du kannst Systemnachrichten von Aster nicht blockieren.",
    block_mode_updated: "Blockieroption aktualisiert",
    snooze_description:
      "Stellen Sie unerwünschte Abonnements zurück. Aster filtert zurückgestellte Absender automatisch aus Ihrem Posteingang.",
    active_count: "Aktiv ({{count}})",
    snoozed_count: "Zurückgestellt ({{count}})",
    snooze_count: "Zurückstellen ({{count}})",
    scan_inbox: "Posteingang scannen",
    scanning_progress: "Scannen ({{processed}}/{{total}})",
    no_snoozed_senders: "Keine zurückgestellten Absender",
    no_subscriptions_detected: "Keine Abonnements erkannt",
    delete_selected_subscriptions: "Löschen ({{count}})",
    delete_subscriptions_title: "{{count}} Abonnements löschen?",
    delete_subscriptions_title_one: "{{count}} Abonnement löschen?",
    delete_subscriptions_body:
      "Gelöschte Einträge kannst du nicht wiederherstellen. Wenn dir ein Absender erneut schreibt, erscheint er wieder in dieser Liste.",
    bulk_unsubscribe_pages_note:
      "Absender, die eine Website nutzen, werden danach aufgelistet, damit du sie einzeln abschließen kannst.",
    bulk_unsubscribe_position: "{{current}} von {{total}}",
    bulk_unsubscribe_pages_title: "Auf jeder Website abschließen",
    bulk_unsubscribe_pages_body:
      "Diese Absender nehmen keine automatischen Anfragen an. Öffne die Seite, melde dich dort ab und markiere den Absender dann als erledigt.",
    bulk_unsubscribe_mark_done: "Als erledigt markieren",
    bulk_unsubscribe_summary_title: "Ergebnis der Abmeldung",
    bulk_unsubscribe_summary_automatic: "Automatisch abgemeldet",
    bulk_unsubscribe_summary_website: "Auf der Website abgemeldet",
    bulk_unsubscribe_summary_skipped: "Übersprungen",
    bulk_unsubscribe_summary_failed: "Abmeldung nicht möglich",
    bulk_unsubscribe_summary_note:
      "Übersprungene Absender und Absender, bei denen die Abmeldung nicht möglich war, bleiben in deiner Liste „Aktiv“.",
    subscriptions_deleted: "{{count}} Abonnements gelöscht",
    subscriptions_deleted_one: "{{count}} Abonnement gelöscht",
    delete_subscriptions_failed:
      "Die ausgewählten Abonnements konnten nicht gelöscht werden. Versuchen Sie es erneut.",
    snoozed_appear_here: "Absender, die Sie zurückstellen, erscheinen hier",
    scan_inbox_description:
      "Um Newsletter und Marketing-E-Mails zu erkennen, klicken Sie auf Posteingang scannen",
    emails_count: "{{count}} E-Mails",
    newsletter: "Newsletter",
    social: "Sozial",
    transactional: "Transaktional",
    other: "Sonstiges",
    email_signature_title: "E-Mail-Signatur",
    email_signature_description:
      "Erstellen und verwalten Sie Ihre E-Mail-Signaturen. Alle Signaturen sind Ende-zu-Ende-verschlüsselt.",
    signature_mode: "Signaturmodus",
    signature_off: "Aus",
    signature_auto: "Automatisch",
    signature_manual: "Manuell",
    signature_auto_description:
      "Ihre Standardsignatur wird automatisch zu neuen E-Mails hinzugefügt.",
    signature_manual_description:
      "Sie können beim Schreiben einer E-Mail manuell eine Signatur einfügen.",
    your_signatures: "Ihre Signaturen ({{count}})",
    add_signature: "Signatur hinzufügen",
    signature_name: "Signaturname",
    signature_name_placeholder: "z.B. Arbeit, Persönlich, Formell",
    signature_content: "Signaturinhalt",
    update_signature: "Signatur aktualisieren",
    create_signature: "Signatur erstellen",
    no_signatures_yet: "Noch keine Signaturen",
    no_signatures_description:
      "Erstellen Sie Ihre erste Signatur, um Ihre E-Mails zu personalisieren.",
    default_badge: "Standard",
    signature_placement: "Signaturplatzierung",
    signature_placement_description:
      "Wählen Sie, wo Ihre Signatur in Antworten erscheint",
    below_quoted_text: "Unter dem zitierten Text",
    below_quoted_description: "Signatur erscheint nach der zitierten Nachricht",
    above_quoted_text: "Über dem zitierten Text",
    above_quoted_description: "Signatur erscheint vor der zitierten Nachricht",
    signature_other_addresses: "Alle anderen Adressen",
    signature_used_for_other: "Wird für alle anderen Adressen verwendet",
    signature_used_by: "Verwendet von {{addresses}}",
    signature_used_by_name: "Verwendet von {{name}}",
    signature_not_used: "Wird nicht automatisch verwendet",
    signature_default_help:
      "Um dies zu ändern, aktivieren Sie es für eine andere Signatur",
    signature_primary_address: "Primäre Adresse",
    signature_address_off: "Deaktiviert",
    signature_moves_from: "Wird beim Speichern von {{name}} hierher verschoben",
    signature_duplicate: "Duplizieren",
    signature_copy_name: "{{name}} (Kopie)",
    signature_stays_in_list: "Die zugehörige Signatur bleibt in Ihrer Liste.",
    signatures_stay_with_addresses:
      "Signaturen bleiben bei denselben E-Mail-Adressen.",
    address_change_effect_alias_body_keeps_signatures:
      "Regeln, Weiterleitungen und Reverse-Aliase, die Sie für diesen Alias eingerichtet haben, werden entfernt. Nachrichten an diese Adresse kommen weiterhin an, jetzt als Ihre primäre Adresse.",
    signature_alias: "Anwenden auf",
    signature_placement_inherit: "Globale Einstellung verwenden",
    signature_alias_conflict_error:
      "Eine andere Signatur verwendet bereits diesen Alias. Wählen Sie einen anderen Alias.",
    email_templates_title: "E-Mail-Vorlagen",
    email_templates_description:
      "Erstellen und verwalten Sie wiederverwendbare E-Mail-Vorlagen. Alle Vorlagen sind Ende-zu-Ende-verschlüsselt.",
    your_templates: "Ihre Vorlagen ({{count}})",
    add_template: "Vorlage hinzufügen",
    template_name: "Vorlagenname",
    template_name_placeholder: "z.B. Besprechungsanfrage",
    category: "Kategorie",
    category_placeholder: "z.B. Arbeit, Persönlich",
    template_content: "Vorlageninhalt",
    template_content_placeholder:
      "Hallo [Name],\n\nich möchte gerne eine Besprechung vereinbaren...\n\nMit freundlichen Grüßen",
    placeholders_hint:
      "Verwenden Sie Platzhalter wie [Name] und [Datum], um jede E-Mail anzupassen.",
    update_template: "Vorlage aktualisieren",
    create_template: "Vorlage erstellen",
    no_templates_yet: "Noch keine Vorlagen",
    no_templates_description:
      "Erstellen Sie Ihre erste Vorlage, um das Verfassen von E-Mails zu beschleunigen.",
    spam_filtering_title: "Spam-Filterung",
    spam_sensitivity: "Spam-Empfindlichkeit",
    auto_delete_spam_after: "Spam automatisch löschen nach",
    auto_delete_trash_after: "Papierkorb automatisch löschen nach",
    auto_delete_trash_description:
      "Nachrichten werden diese Zeit nach dem Verschieben in den Papierkorb dauerhaft gelöscht.",
    save_changes: "Änderungen speichern",
    spam_low: "Niedrig",
    spam_low_description: "Nur offensichtlicher Spam wird gefiltert",
    spam_medium: "Mittel",
    spam_medium_description: "Ausgewogene Filterung",
    spam_high: "Hoch",
    spam_high_description:
      "Aggressive Filterung, kann einige legitime E-Mails erfassen",
    retention_7_days: "7 Tage",
    retention_14_days: "14 Tage",
    retention_30_days: "30 Tage",
    retention_60_days: "60 Tage",
    retention_90_days: "90 Tage",
    retention_days_count: "{{ days }} Tage",
    retention_180_days: "180 Tage",
    retention_365_days: "365 Tage",
    retention_never: "Nie (für immer aufbewahren)",
    import_emails_title: "E-Mails importieren",
    import_add_another: "Weiteres Konto hinzufügen",
    import_choose_source: "Quelle auswählen",
    import_emails_description:
      "Übernehmen Sie Ihre E-Mails aus Gmail, Outlook oder anderen E-Mail-Diensten. Hochgeladene Dateien werden auf Ihrem Gerät verschlüsselt, und E-Mails aus einem verbundenen Konto werden von den Servern von Aster verschlüsselt, bevor sie gespeichert werden.",
    import_emails_button: "E-Mails importieren",
    recent_imports: "Letzte Importe",
    status_pending: "Ausstehend",
    status_in_progress: "In Bearbeitung",
    status_completed: "Abgeschlossen",
    status_failed: "Fehlgeschlagen",
    status_active_attention_tip:
      "Aster kann einige DNS-Einträge dieser Domain nicht finden. Prüfen Sie, ob sie noch vorhanden sind, und verifizieren Sie sie dann erneut.",
    status_active_tip:
      "Ihre Domain ist eingerichtet und kann E-Mails senden und empfangen.",
    status_pending_tip:
      "Ausstehend, weil Aster Ihre DNS-Einträge noch nicht gefunden hat. Fügen Sie sie bei Ihrem DNS-Anbieter hinzu und verifizieren Sie sie dann.",
    status_verifying_tip:
      "Aster prüft Ihre DNS-Einträge. Das kann nach dem Hinzufügen einige Minuten dauern.",
    status_dns_pending_tip:
      "Ausstehend, weil einige DNS-Einträge fehlen oder noch nicht überall übernommen wurden. DNS-Änderungen können bis zu 48 Stunden dauern.",
    status_suspended_tip:
      "Diese Domain ist gesperrt. Wenden Sie sich an den Support, um sie wiederherzustellen.",
    status_failed_tip:
      "Aster konnte diese Domain nicht verifizieren. Prüfen Sie, ob Ihre DNS-Einträge übereinstimmen, und verifizieren Sie sie dann erneut.",
    status_cancelled: "Abgebrochen",
    status_interrupted: "Unterbrochen",
    import_interrupted_hint:
      "Um den Rest hinzuzufügen, importieren Sie dieselbe Datei erneut. Aster Mail überspringt Nachrichten, die bereits in Ihrem Postfach sind.",
    import_interrupted_error:
      "Dieser Import wurde vor dem Abschluss beendet. Um den Rest hinzuzufügen, importieren Sie dieselbe Datei erneut. Aster Mail überspringt Nachrichten, die bereits in Ihrem Postfach sind.",
    just_now: "Gerade eben",
    source_import: "{{source}}-Import",
    imported_skipped: "{{imported}} importiert{{skipped}}",
    export_import_settings_title: "Einstellungen exportieren & importieren",
    export_import_settings_description:
      "Sichern Sie Ihre Einstellungen oder übertragen Sie sie auf ein anderes Konto",
    export_settings: "Einstellungen exportieren",
    import_settings_button: "Einstellungen importieren",
    invalid_settings_format:
      "Diese Datei entspricht nicht dem erwarteten Einstellungsformat. Versuchen Sie einen anderen Export. Ihre aktuellen Einstellungen bleiben unverändert.",
    settings_imported: "Einstellungen importiert",
    rule_name_optional: "Regelname (optional)",
    rule_name_placeholder: "z.B. Arbeits-E-Mails, Newsletter-Backup...",
    conditions: "Bedingungen",
    value_placeholder: "Wert...",
    add_condition: "Bedingung hinzufügen",
    forward_to: "Weiterleiten an",
    email_address_input_placeholder: "E-Mail-Adresse eingeben...",
    add_another_address: "Weitere Adresse hinzufügen",
    keep_copy_inbox: "Kopie in meinem Posteingang behalten",
    save_rule: "Regel speichern",
    all_emails_option: "Alle E-Mails",
    from_option: "Von",
    to_option: "An",
    subject_option: "Betreff",
    contains_option: "enthält",
    equals_option: "gleicht",
    starts_with_option: "beginnt mit",
    ends_with_option: "endet mit",
    matches_regex_option: "entspricht Regex",
    account_diagnostics: "Kontodiagnose",
    connection_status: "Verbindungsstatus",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Zuletzt geprüft: {{time}}",
    error_details: "Fehlerdetails",
    consecutive_failures: "{{count}} Fehlschläge in Folge",
    server_capabilities: "Serverfähigkeiten",
    tls_information: "TLS-Informationen",
    run_health_check: "Integritätsprüfung durchführen",
    connection_failed:
      "Es konnte keine Verbindung hergestellt werden. Prüfen Sie Ihre Einstellungen und versuchen Sie es erneut.",
    removed_forwarding_rule: 'Weiterleitungsregel "{{ name }}" entfernt',
    removed_forwarding_rules_count: "{{ count }} Weiterleitungsregeln entfernt",
    removed_forwarding_rules_count_one:
      "{{ count }} Weiterleitungsregel entfernt",
    customize_toolbar: "Symbolleiste anpassen",
    customize_toolbar_description:
      "Wählen Sie, welche Aktionen in der unteren Symbolleiste erscheinen.",
    toolbar_dots_hint:
      "Das Drei-Punkte-Menü erscheint immer mit allen Optionen.",
    toolbar_section_quick_actions: "Schnellaktionen",
    toolbar_section_organize: "Organisieren",
    haptic_feedback_title: "Haptisches Feedback",
    haptic_feedback_label: "Bei wichtigen Aktionen vibrieren",
    swipe_actions: "Wischgesten",
    swipe_left: "Nach links wischen",
    swipe_right: "Nach rechts wischen",
    swipe_none: "Keine",
    swipe_toggle_read: "Als gelesen oder ungelesen markieren",
    swipe_actions_description:
      "Wählen Sie, was passiert, wenn Sie E-Mails nach links oder rechts wischen.",
    badges_title: "Abzeichen",
    badges_description: "Zeigen Sie Ihre verdienten Abzeichen.",
    badges_description_full:
      "Auf Ihrem Konto verdiente Abzeichen werden in Ihrem Profil und optional in E-Mails angezeigt.",
    auto_save_drafts_description:
      "Entwürfe beim Verfassen automatisch speichern",
    desktop_notifications_description:
      "Benachrichtigungen für neue E-Mails erhalten",
    no_encryption_key: "Kein Verschlüsselungsschlüssel",
    encryption_key_load_failed:
      "Ihr Verschlüsselungsschlüssel konnte nicht geladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    no_encryption_key_description:
      "Ihr Verschlüsselungsschlüssel wird automatisch generiert",
    undo_send_description:
      "Legen Sie eine Verzögerung vor dem Versand fest, damit Sie das Senden rückgängig machen können",
    encryption_banner_title:
      "Nur Sie können Ihre privaten Schlüssel entsperren",
    encryption_banner_subtitle:
      "Aster speichert Ihre E-Mails verschlüsselt, daher können wir sie nicht lesen. E-Mails zwischen Aster-Nutzern werden zudem auf Ihrem Gerät verschlüsselt, bevor sie gesendet werden.",
    encryption_banner_you: "Sie",
    encryption_banner_recipient: "Empfänger",
    login_alerts_description:
      "Bei neuen Anmeldungen in Ihrem Konto benachrichtigt werden",
    recent_sign_ins: "Letzte Anmeldungen",
    no_sign_in_history: "Noch keine Anmeldehistorie",
    external_link_warning_disabled:
      "Links werden ohne Bestätigung direkt geöffnet",
    storage_format_title: "Speicherformat",
    storage_format_description:
      "Wählen Sie, wo Ihre verschlüsselten Dateien und statischen Inhalte gespeichert werden.",
    storage_format_aster_server: "Aster-Server",
    storage_format_decentralized_ipfs: "Privates IPFS",
    storage_format_ipfs_confirm_title: "Zu IPFS-Speicher wechseln",
    storage_format_ipfs_confirm_description:
      "Sind Sie sicher, dass Sie zu Ende-zu-Ende-verschlüsseltem IPFS wechseln möchten?",
    session_expired_sign_in:
      "Ihre Sitzung ist abgelaufen. Melden Sie sich erneut an.",
    two_fa_add_security: "Zusätzliche Sicherheitsebene mit 2FA hinzufügen",
    basics_section_title: "Passwort und zweistufige Verifizierung",
    two_step_verification: "Zweistufige Verifizierung",
    two_step_verification_description:
      "Wir empfehlen, zusätzlich zu Ihrem Passwort einen Bestätigungscode zu verlangen.",
    authenticator_app: "Authenticator-App",
    enable_2fa: "2FA aktivieren",
    notifications_configure:
      "Konfigurieren Sie, wie und wann Sie Benachrichtigungen erhalten",
    push_subscribe_failed:
      "Mitteilungen sind aktiviert, aber die Zustellung im Hintergrund konnte nicht eingerichtet werden. Sie erhalten Mitteilungen nur, solange Aster Mail geöffnet ist.",
    push_notifications_description:
      "Push-Benachrichtigungen auf dem Mobilgerät erhalten",
    choose_notification_events:
      "Wählen Sie, welche Ereignisse Benachrichtigungen auslösen",
    mute_notifications_description:
      "Benachrichtigungen zu festgelegten Zeiten stumm schalten",
    quiet_hours_schedule: "Zeitplan",
    quiet_hours_schedule_description:
      "Legen Sie die Start- und Endzeiten für die Ruhezeiten fest",
    conversation_grouping: "Konversationsgruppierung",
    conversation_grouping_description:
      "E-Mails in derselben Konversation zusammenfassen",
    conversation_grouping_confirm_title:
      "Konversationsgruppierung deaktivieren?",
    conversation_grouping_confirm_description:
      "Jede E-Mail wird als einzelnes Element in Ihrem Posteingang angezeigt, statt mit ihren Antworten gruppiert zu werden. Dadurch lassen sich Verläufe schwerer verfolgen.",
    show_message_size: "Nachrichtengröße anzeigen",
    relative_dates: "Relative Datumsangaben",
    relative_dates_description:
      "Bei neuen Nachrichten Heute und Gestern statt des Datums anzeigen",
    info_relative_dates_title: "Relative Datumsangaben",
    info_relative_dates_description:
      "Wenn diese Option aktiviert ist, werden Nachrichten von heute und gestern als Heute und Gestern angezeigt. Schalten Sie sie aus, um Datum und Uhrzeit des Sendens oder Empfangs immer anzuzeigen: in der Nachrichtenliste, in der Nachricht selbst und im Ausdruck.",
    emoji_skin_tone: "Emoji-Hautton",
    emoji_skin_tone_description:
      "Hautton für Personen- und Hand-Emojis in Reaktionen und in der Emoji-Auswahl",
    info_emoji_skin_tone_title: "Emoji-Hautton",
    info_emoji_skin_tone_description:
      "Wähle den Hautton für Personen- und Hand-Emojis. Deine Auswahl gilt für die Emoji-Auswahl und für die Reaktionen, die du sendest, und wird mit allen deinen Geräten synchronisiert. Emojis ohne Hauttöne bleiben unverändert.",
    compose_from_selected_alias: "Aus ausgewähltem Alias verfassen",
    compose_from_selected_alias_description:
      "Neue Nachrichten verwenden den Alias, den Sie in der Seitenleiste geöffnet haben, als Absender",
    info_compose_from_selected_alias_title: "Aus ausgewähltem Alias verfassen",
    info_compose_from_selected_alias_description:
      "Wenn diese Option aktiviert ist, wird eine neue Nachricht, die Sie bei geöffnetem Alias in der Seitenleiste beginnen, von diesem Alias gesendet. Antworten, Weiterleitungen und Entwürfe behalten ihren Absender, und Sie können die Absenderadresse vor dem Senden weiterhin ändern.",
    show_alias_indicators: "Alias-Kennzeichnung anzeigen",
    show_alias_indicators_description:
      "Nachrichten kennzeichnen, die über einen Ihrer Aliasse eingegangen sind",
    show_message_size_description:
      "Die Größe jeder E-Mail in der Posteingangsliste anzeigen",
    blocking_mode_description:
      "Wählen Sie, welche externen Inhalte blockiert werden",
    folder_lock_mode_description:
      "Wählen Sie, wann geschützte Ordner gesperrt werden",
    auto_save_recipients: "Letzte Empfänger automatisch speichern",
    auto_save_recipients_description:
      "E-Mail-Adressen, an die Sie senden, automatisch für schnelleres Verfassen merken",
    disable_recent_recipients_title: "Letzte Empfänger deaktivieren?",
    disable_recent_recipients_description:
      "Dadurch werden alle gespeicherten letzten Empfänger dauerhaft gelöscht. Dies lässt sich nicht rückgängig machen.",
    disable_and_clear: "Deaktivieren & Daten löschen",
    confirm_delete_description:
      "Vor dem Verschieben von E-Mails in den Papierkorb bestätigen",
    confirm_permanent_delete: "Endgültiges Löschen bestätigen",
    confirm_permanent_delete_description:
      "Vor dem endgültigen Löschen von E-Mails bestätigen",
    confirm_spam_description:
      "Vor dem Markieren von E-Mails als Spam bestätigen",
    default_email_app: "Standard-E-Mail-App",
    default_email_app_description:
      "mailto:-Links in Aster Mail statt in Ihrer Standard-E-Mail-App öffnen",
    default_email_app_desktop_description:
      "E-Mail-Links aus deinem Browser und anderen Apps in Aster Mail öffnen",
    default_email_app_confirm_in_settings:
      "Wähle zum Abschluss im geöffneten Fenster der Systemeinstellungen Aster Mail als E-Mail-App aus.",
    default_email_app_change_in_settings:
      "Wähle im geöffneten Fenster der Systemeinstellungen eine andere E-Mail-App aus, damit E-Mail-Links nicht mehr in Aster Mail geöffnet werden.",
    email_view_description:
      "Wählen Sie, wie E-Mails beim Anklicken geöffnet werden",
    popup_description:
      "Öffnet sich in einem verschiebbaren Popup, das in der Größe angepasst werden kann",
    close_popup_on_outside_click: "Popup durch Klicken außerhalb schließen",
    close_popup_on_outside_click_description:
      "Wenn E-Mails in einem Popup geöffnet werden, schließt ein Klick außerhalb des Popups es",
    open_popup_maximized: "Popup im Vollbild öffnen",
    open_popup_maximized_description:
      "Wenn E-Mails in einem Popup geöffnet werden, füllt das Popup den Bildschirm",
    full_page_description:
      "Öffnet E-Mail in Vollbreitenansicht ohne Posteingangsliste",
    thread_count_position: "Position des Thread-Zähler-Badges",
    thread_count_position_description:
      "Wählen Sie, wo das Thread-Zähler-Badge relativ zum Absendernamen erscheint",
    thread_count_left: "Links vom Absender",
    thread_count_right: "Rechts vom Absender",
    compose_window_mode: "Verfassen-Fenster-Modus",
    compose_window_mode_description:
      "Wählen Sie, wie das Verfassen-Fenster standardmäßig öffnet",
    compose_mode_default: "Standard - schwebendes Popup",
    compose_mode_fullscreen: "Immer Vollbild",
    compose_mode_minimized: "Minimiert starten",
    default_sender_group: "Senden",
    default_sender_group_description:
      "Wählen Sie, von welcher Ihrer Adressen neue Nachrichten ausgehen.",
    default_sender_title: "Standardabsender",
    default_sender_description:
      "Neue Nachrichten starten mit dieser Adresse. Antworten verwenden die Adresse, an die die Nachricht gesendet wurde.",
    default_sender_no_addresses: "Keine weiteren Adressen",
    default_sender_summary:
      "Wird verwendet, wenn Sie eine neue Nachricht beginnen.",
    default_sender_info_title: "So wird Ihre Absenderadresse ausgewählt",
    default_sender_info_description:
      "Neue Nachrichten beginnen mit der Adresse, die Sie hier auswählen. Beim Schreiben können Sie sie im Feld „Von“ noch ändern. Wenn Sie antworten, verwendet Aster die Adresse, an die die Nachricht gesendet wurde. So kommt Ihre Antwort von der Adresse, an die der Absender geschrieben hat.",
    display_address_title: "Anzeigeadresse",
    display_address_description:
      "Zeigen Sie einen Alias oder eine Domain-Adresse in Ihrem Konto an.",
    display_address_info:
      "Wählen Sie den Alias oder die Domain-Adresse, die Ihr Konto anzeigt. Sie melden sich weiterhin mit Ihrer Aster-Adresse an. Verfügbar mit Supernova und Family.",
    display_address_no_addresses:
      "Fügen Sie einen Alias oder eine Adresse einer eigenen Domain hinzu, um eine Anzeigeadresse zu wählen.",
    display_address_locked_description: "Verfügbar mit Supernova und Family.",
    display_address_owner_only:
      "Nur die Inhaberin oder der Inhaber des Family-Tarifs kann eine Anzeigeadresse auswählen.",
    compose_defaults_title: "Standardformatierung",
    compose_defaults_description:
      "Legen Sie fest, wie neue Nachrichten, Antworten und Weiterleitungen aussehen, wenn Sie mit dem Schreiben beginnen.",
    compose_default_font_size: "Standardschriftgröße",
    compose_default_font_size_description:
      "Neue Nachrichten beginnen mit dieser Größe. Sie können die Größe beim Schreiben jederzeit ändern.",
    compose_default_font_color: "Standardtextfarbe",
    compose_default_font_color_description:
      "Neue Nachrichten beginnen in dieser Farbe. Wählen Sie den Designstandard, um dem Design der App zu folgen.",
    compose_default_font_color_picker_label:
      "Wählen Sie eine Standardtextfarbe",
    compose_default_font_color_theme: "Designstandard",
    compose_default_font_color_reset: "Designstandard verwenden",
    compose_spellcheck: "Rechtschreibung prüfen",
    compose_spellcheck_description:
      "Unterstreicht falsch geschriebene Wörter in Betreff und Nachricht während der Eingabe.",
    reply_defaults_title: "Antworten",
    reply_defaults_description:
      "Legen Sie fest, womit eine neue Antwort beginnt.",
    reply_include_quoted: "Zitierten Text einfügen",
    reply_include_quoted_description:
      "Jede Antwort beginnt mit der zitierten Originalnachricht unter Ihrem Text.",
    reply_prefix_subject: "Aw: zum Betreff hinzufügen",
    reply_prefix_subject_description:
      "Stellen Sie Aw: vor den ursprünglichen Betreff, wenn Sie antworten.",
    change_plan: "Tarif wechseln",
    change_plan_description:
      "Upgrade oder Downgrade Ihres Abonnements über das Abrechnungsportal",
    checkout_welcome: "Willkommen bei Aster. Ihr Abonnement ist aktiv.",
    grace_period_remaining:
      "Sie haben {{days}} Tage Zeit, Ihre Zahlungsmethode zu aktualisieren, bevor Ihr Tarif auf Frei wechselt.",
    update_payment_method: "Zahlungsmethode aktualisieren",
    payment_past_due_pay_body:
      "Bezahle die offene Rechnung, um {{plan}} zu behalten. Du kannst mit jeder Karte bezahlen, und deine E-Mails sind nicht betroffen.",
    payment_past_due_pay_body_days:
      "Bezahle die offene Rechnung innerhalb von {{days}} Tagen, um {{plan}} zu behalten. Danach wechselt dein Tarif zu Free. Du kannst mit jeder Karte bezahlen, und deine E-Mails sind nicht betroffen.",
    currency: "Währung",
    select_currency: "Währung auswählen",
    prices_in_usd_note:
      "Preise in USD angegeben. Der endgültige Betrag wird an der Kasse ermittelt.",
    prices_converted_note:
      "Die Preise werden aus US-Dollar umgerechnet und sind ungefähre Angaben. Den genauen Betrag inklusive Umrechnungsgebühr sehen Sie beim Bezahlvorgang.",
    switch_to_yearly: "Zu jährlich wechseln",
    switch_to_monthly: "Zu monatlich wechseln",
    switch_billing_confirm: "Abrechnungszeitraum wechseln",
    switch_billing_description:
      "Ihr Abrechnungszeitraum wird sofort umgestellt. Eine anteilige Gutschrift oder Belastung wird auf Ihre nächste Rechnung angewendet.",
    switch_billing_savings:
      "Der Wechsel zur jährlichen Abrechnung spart Ihnen {{amount}} pro Jahr.",
    plan_change_confirm_title: "Planwechsel bestätigen",
    plan_change_confirm_description:
      "Upgrade auf {{plan}}. Ihre verbleibende Planzeit wird als Guthaben angerechnet.",
    plan_change_confirm_switch_description:
      "Wechsel zu {{plan}}. Die nicht genutzte Zeit Ihres Tarifs wird auf den neuen Tarif angerechnet.",
    plan_change_credit: "Guthaben aus aktuellem Plan",
    yearly_switch_description:
      "Ihr Tarif wechselt jetzt zur jährlichen Abrechnung. Sie zahlen heute den Jahrespreis abzüglich einer Gutschrift für den ungenutzten Teil dieses Monats.",
    yearly_switch_credit: "Gutschrift für den Rest dieses Monats",
    yearly_switch_discount_ends:
      "Ihr aktueller Rabatt gilt nicht für die jährliche Abrechnung, daher ist er im obigen Betrag nicht enthalten.",
    yearly_switch_preview_failed:
      "Der heute fällige Betrag konnte nicht geladen werden. Schließen Sie dieses Fenster und versuchen Sie es erneut.",
    plan_change_due_today: "Heute fällig",
    plan_change_preview_failed:
      "Die Preisaufstellung konnte nicht geladen werden. Versuchen Sie es erneut.",
    plan_change_confirm_button: "Bestätigen und bezahlen",
    plan_change_confirming: "Wird verarbeitet...",
    promo_error_invalid:
      "Dieser Aktionscode ist ungültig. Überprüfen Sie den Code und versuchen Sie es erneut.",
    promo_error_expired:
      "Dieser Aktionscode ist abgelaufen oder nicht mehr verfügbar.",
    promo_error_not_for_plan: "Dieser Aktionscode gilt nicht für diesen Plan.",
    promo_error_not_for_plan_change:
      "Dieser Aktionscode kann bei einem Planwechsel nicht verwendet werden.",
    promo_error_discount_active:
      "Für Ihr Abonnement gilt bereits ein Rabatt, daher können Sie keinen weiteren Aktionscode hinzufügen.",
    promo_error_same_plan:
      "Sie haben diesen Plan bereits. Aktionscodes gelten, wenn Sie zu einem anderen Plan wechseln.",
    promo_error_not_upgrade:
      "Aktionscodes gelten, wenn Sie auf einen höheren Plan upgraden.",
    promo_error_card_only: "Dieser Aktionscode gilt nur für Kartenzahlungen.",
    promo_error_with_credits:
      "Sie können einen Aktionscode und Kontoguthaben nicht für dieselbe Zahlung verwenden.",
    promo_error_not_for_addon: "Aktionscodes gelten nicht für Add-ons.",
    promo_error_generic:
      "Ihr Aktionscode konnte nicht überprüft werden. Versuchen Sie es gleich noch einmal.",
    plan_change_discount_amount: "{{amount}} Rabatt",
    plan_change_discount_once: "{{discount}} auf diese Zahlung",
    plan_change_discount_forever: "{{discount}} auf jede Zahlung",
    plan_change_discount_months: "{{discount}} für {{count}} Monate",
    plan_change_discount_months_one: "{{discount}} für {{count}} Monat",
    plan_change_discount_months_other: "{{discount}} für {{count}} Monate",
    plan_change_discount_label: "Aktionscode {{code}}",
    plan_change_price_before_discount: "Preis vor Rabatt",
    plan_change_promo_applied:
      "{{code}} ist angewendet. Sie sparen heute {{amount}}.",
    plan_change_promo_remove: "Entfernen",
    billing_switched: "Abrechnungszeitraum gewechselt",
    failed_switch_billing:
      "Ihr Abrechnungszeitraum konnte nicht gewechselt werden. Versuchen Sie es erneut. Ihr aktueller Zeitraum ist weiterhin aktiv.",
    current_billing_interval: "Abgerechnet {{interval}}",
    switching_billing: "Wechseln...",
    failed_get_auth_data:
      "Ihre Anmeldeinformationen konnten nicht geladen werden. Versuchen Sie es erneut.",
    billing_banner_title: "Mehr mit Aster",
    billing_banner_subtitle:
      "Erweitern Sie Ihren Tarif oder erwerben Sie zusätzlichen Speicher, um Ihre Privatsphäre zu schützen.",
    billing_banner_cta: "Optionen erkunden",
    storage_addons: "Zusätzlicher Speicher",
    storage_addons_monthly_note:
      "Add-ons verlängern sich monatlich und werden getrennt von Ihrem Tarif abgerechnet. Wenn Sie mit Krypto zahlen, wählen Sie die Vorauszahlungsdauer.",
    storage_addons_yearly_note:
      "Add-ons verlängern sich jährlich und werden getrennt von Ihrem Tarif abgerechnet. Wenn Sie mit Krypto zahlen, wählen Sie die Vorauszahlungsdauer.",
    storage_addon_supernova_nudge:
      "Wenn Sie mehr als 1 TB benötigen, ist Supernova mit 5 TB Speicherplatz eine Option.",
    storage_addon_add_size: "{{size}} hinzufügen",
    storage_addon_usage_near:
      "Ihr Speicher ist fast voll. Fügen Sie mehr Speicherplatz hinzu, um weiterhin E-Mails zu empfangen.",
    storage_addon_usage_full:
      "Ihr Speicher ist voll. Fügen Sie mehr Speicherplatz hinzu, um weiterhin E-Mails zu empfangen.",
    bill_addon_summary: "{size} zusätzlicher Speicher",
    bill_addon_pick_size: "Wählen Sie aus, wie viel Sie hinzufügen möchten",
    storage_addons_description:
      "Um mehr Platz zu erhalten, fügen Sie Ihrem Konto verschlüsselten Speicher hinzu.",
    per_month_short: "/Mo.",
    add_storage: "Speicher hinzufügen",
    popular: "Beliebt",
    storage_purchase_coming_soon: "Speicher-Zusätze sind bald verfügbar.",
    best_value: "Bestes Angebot",
    purchase_addon: "Zusatz kaufen",
    addon_purchased: "Speicher-Zusatz gekauft.",
    cancel_addon: "Abbrechen",
    addon_cancelled: "Speicher-Zusatz gekündigt.",
    active_addons: "Ihre aktiven Zusätze",
    no_active_addons: "Keine aktiven Speicher-Zusätze.",
    confirm_cancel_addon: "Speicher-Zusatz kündigen",
    confirm_cancel_addon_description:
      "Diesen Speicher-Zusatz kündigen? Ihr zusätzlicher Speicher bleibt bis zum Ende des aktuellen Abrechnungszeitraums verfügbar.",
    addon_purchase_failed:
      "Der Kauf der Zusatzoption konnte nicht gestartet werden. Versuchen Sie es erneut. Ihre Abrechnung ist unverändert.",
    addon_cancel_failed:
      "Ihre Speicher-Zusatzoption konnte nicht gekündigt werden. Versuchen Sie es erneut. Ihre Zusatzoption ist weiterhin aktiv.",
    addon_purchase_success: "Weiterleitung zur Kasse...",
    addon_checkout_opened: "Schließen Sie Ihren Kauf im neuen Tab ab.",
    plan_recommended: "Empfohlen",
    plan_top_tier_title: "Sie haben den höchsten Tarif",
    plan_top_tier_note:
      "{{plan}} bietet den größten Speicher aller Tarife. Wenn Sie mehr Platz brauchen, können Sie zusätzlichen Speicher hinzufügen.",
    plan_add_storage_link: "Mehr Speicher hinzufügen",
    plan_current_title: "Sie nutzen {{plan}}",
    plan_current_note:
      "Sie haben {{percent}} % Ihres Speichers belegt und haben noch reichlich Platz.",
    plan_storage_tight_note:
      "Sie haben {{percent}} % Ihres Speichers belegt. {{plan}} bietet Ihnen mehr Platz.",
    per_year_short: "/Jahr",
    save_yearly: "{{amount}} sparen",
    plan_most_popular: "Am beliebtesten",
    plan_billed_monthly: "Monatliche Abrechnung",
    billing_monthly: "Monatlich",
    billing_yearly: "Jährlich",
    subscribe: "Abonnieren",
    free_plan_includes: "3 Aliase, 1 eigene Domain",
    upgrade_for_more: "Upgrade für mehr Speicher, Aliase und Funktionen",
    free_upgrade_title: "Mehr erreichen mit {{plan}}",
    free_upgrade_price_note: "Tarife beginnen bei {{price}} pro Monat.",
    upgrade_for_more_short: "Upgrade für mehr",
    plans_coming_soon: "Tarif-Abonnements sind bald verfügbar.",
    free_plan_description:
      "Bezahlte Tarife bieten mehr Speicher, mehr Aliasse und eigene Domains.",
    free_plan_banner_title: "Sie nutzen den kostenlosen Tarif",
    plan_f_storage: "{{value}} verschlüsselter Speicher",
    plan_f_attachments: "Bis zu {{value}} Anhänge",
    plan_f_aliases: "{{value}} E-Mail-Aliase",
    plan_f_domains: "{{value}} eigene Domains",
    plan_f_send_limit: "{{value}} tägliche E-Mails",
    plan_f_templates: "{{value}} E-Mail-Vorlagen",
    plan_f_read_receipts: "Lesebestätigungen",
    plan_tip_attachments:
      "Die Gesamtgröße aller Anhänge einer Nachricht. Eine einzelne Datei darf bis zu 50 MB groß sein.",
    plan_tip_signed_in_accounts:
      "Wie viele Aster-Konten Sie gleichzeitig auf demselben Gerät angemeldet halten können. Jedes Konto bleibt ein eigenes Abonnement; beim Wechseln wird das Passwort des jeweiligen Kontos abgefragt.",
    plan_tip_send_limit:
      "Zählt Adressen außerhalb von Aster und wird täglich um 00:00 UTC zurückgesetzt. Neue Konten starten niedriger und erreichen das volle Limit in der ersten Woche.",
    plan_tip_ghost_aliases:
      "Senden Sie E-Mails von einer zufälligen Adresse, damit Empfänger sie nie zu Ihrer echten Identität zurückverfolgen können.",
    plan_tip_smart_folders:
      "Organisieren Sie E-Mails automatisch in Ordnern basierend auf von Ihnen definierten Regeln.",
    plan_tip_folder_lock:
      "Sperren Sie sensible Ordner mit einem separaten Passwort für eine zusätzliche Sicherheitsebene.",
    plan_tip_sender_pinning:
      "Binden Sie einen Alias an bestimmte Absender: Nur diese erreichen Sie darüber.",
    plan_tip_alias_rules:
      "Blockieren Sie E-Mails pro Alias nach Absender oder Betreff, oder verschieben Sie sie in den Papierkorb.",
    plan_tip_reverse_alias:
      "Antworten Sie auf jede E-Mail, ohne Ihre echte Adresse preiszugeben.",
    plan_tip_alias_directory:
      "E-Mails an beliebig.schlüssel@{{domain}} erstellen automatisch einen neuen Alias.",
    plan_tip_instant_alias_delete:
      "Aliase sofort löschen und Ghost-Aliase sofort ablaufen lassen. Supernova überspringt die 30-tägige Wartezeit.",
    plan_tip_zero_knowledge:
      "Wir können Ihre gespeicherten E-Mails nicht lesen, auch nicht unter Zwang. Ihre Schlüssel werden mit Ihrem Passwort verschlüsselt, bevor sie gespeichert werden, daher sehen wir sie nie unverschlüsselt.",
    plan_tip_tracker_protection:
      "Unsichtbare Tracking-Pixel werden entfernt, bevor E-Mails Ihren Posteingang erreichen.",
    plan_tip_key_rotation:
      "Rotieren Sie Ihre Verschlüsselungsschlüssel automatisch in regelmäßigen Abständen für stärkere Sicherheit.",
    plan_tip_imap_smtp:
      "Verbinden Sie Apple Mail, Thunderbird, Outlook oder einen anderen IMAP-Client. Möglich mit der Begleit-App Aster Bridge auf Ihrem Gerät.",
    plan_tip_external_accounts:
      "Verknüpfen und synchronisieren Sie E-Mails von externen Anbietern wie Gmail oder Outlook direkt in Aster per IMAP oder POP3.",
    plan_tip_carddav:
      "Synchronisieren Sie Ihre Kontakte mit Kontakte unter macOS und iOS, DAVx5 unter Android oder einem anderen CardDAV-Client. Möglich mit der Begleit-App Aster Bridge auf Ihrem Gerät.",
    plan_tip_alias_avatars:
      "Legen Sie einzigartige Profilbilder für jeden Alias und jede Adresse auf eigener Domain fest.",
    plan_f_custom_themes: "Eigene Designs",
    plan_f_smart_folders: "Intelligente Ordner",
    plan_f_imap_smtp: "IMAP- & SMTP-Zugang",
    plan_f_imap_smtp_bridge:
      "Zugriff über Ihr Mailprogramm (IMAP und SMTP) per Aster Bridge",
    plan_f_bridge_hint:
      "Läuft über die Begleit-App Aster Bridge auf Ihrem Gerät.",
    plan_f_external_accounts: "Externe Konten (IMAP & POP3)",
    plan_f_signed_in_accounts: "Angemeldete Konten",
    plan_f_caldav: "Kalendersynchronisierung zwischen Ihren Geräten",
    plan_f_encrypted_exports: "Verschlüsselte Exporte",
    plan_f_hardware_keys: "Hardware-Sicherheitsschlüssel",
    plan_f_api_access: "API-Zugang",
    plan_f_support_email: "E-Mail-Support",
    plan_f_support_priority: "Prioritäts-Support",
    plan_f_support_dedicated: "Dedizierter Live-Support",
    plan_f_ghost_aliases: "{{value}} Ghost-Aliase/Monat",
    plan_f_signatures: "{{value}} HTML-Signaturen",
    plan_f_unlimited_folders: "Unbegrenzte Ordner & Labels",
    plan_f_unlimited_filters: "Unbegrenzte benutzerdefinierte Filter",
    plan_f_vacation_reply: "Automatische Abwesenheitsantwort",
    plan_f_catch_all: "Catch-All-E-Mail-Adresse",
    plan_f_auto_forwarding: "Automatische Weiterleitung",
    plan_f_subscription_manager: "Abonnement-Manager",
    plan_f_carddav_import: "CardDAV-Kontaktimport",
    plan_f_contact_merge: "Kontakt-Zusammenführungsassistent",
    plan_f_encrypted_export: "Verschlüsselter Export",
    plan_f_password_folders: "Passwortgeschützte Ordner",
    plan_f_custom_key_rotation:
      "Benutzerdefinierte Schlüsselrotationsintervalle",
    plan_f_multi_accounts: "{{value}} Multi-Konten",
    feature_linked_accounts: "Verknüpfte Konten",
    plan_f_receipt_tracking: "Quittungs- & Sendungsverfolgung",
    plan_f_early_access: "Frühzeitiger Zugang zu neuen Funktionen",
    plan_f_unlimited_contacts: "Unbegrenzte Kontakte",
    plan_f_unlimited_snoozed: "Unbegrenzte zurückgestellte E-Mails",
    plan_f_unlimited_scheduled: "Unbegrenzte geplante Sendungen",
    plan_f_auto_delete_spam: "Spam & Papierkorb automatisch löschen",
    plan_f_quiet_hours: "Ruhezeiten",
    storage_approaching_title: "Der Speicher füllt sich.",
    storage_approaching_description:
      "Sie haben über 75 % Ihres Speichers belegt. Damit Ihnen der Platz nicht ausgeht, löschen Sie einige alte E-Mails oder führen Sie ein Upgrade Ihres Tarifs durch.",
    storage_warning_title: "Ihr Speicher geht zur Neige.",
    storage_warning_description:
      "Sie haben über 90 % Ihres Speichers belegt. Um weiterhin Mails zu empfangen, löschen Sie einige E-Mails oder führen Sie ein Upgrade Ihres Tarifs durch.",
    storage_overview_description:
      "Sehen Sie sich an, was Ihren Speicher belegt, und entfernen Sie, was Sie nicht brauchen.",
    storage_promo_title: "Bei zusätzlichem Speicher sparen",
    storage_promo_body:
      "Erhalten Sie {{percent}} % Rabatt auf Ihre ersten {{months}} Monate zusätzlichen Speicher.",
    storage_promo_body_singular:
      "Erhalten Sie {{percent}} % Rabatt auf Ihren ersten Monat zusätzlichen Speicher.",
    storage_promo_note: "Der Rabatt gilt nur für Ihr erstes Speicher-Add-on.",
    storage_select_option_first:
      "Um mehr Speicher zu kaufen, wähle zuerst eine Option aus.",
    storage_promo_cta: "Add-ons ansehen",
    storage_used_of_total: "{{used}} von {{total}} belegt",
    storage_hero_title: "Aster-Speicher",
    inbox_footer_legal: "Rechtliches",
    inbox_footer_terms: "Bedingungen",
    inbox_footer_privacy: "Datenschutz",
    inbox_footer_other_device_activity:
      "Letzte Aktivität auf einem anderen Gerät: {{time}}",
    inbox_footer_only_this_device: "Nur dieses Gerät ist angemeldet",
    storage_nudge_almost_title: "Speicher fast voll",
    storage_nudge_critical_title: "Ihr Speicher ist fast aufgebraucht",
    storage_nudge_full_title: "Ihr Speicher ist voll",
    storage_nudge_offer: "{{size}} mehr für {{price}} pro Monat",
    storage_nudge_offer_generic:
      "Wechseln Sie zu einem größeren Tarif, um mehr Speicher zu erhalten",
    storage_nudge_body:
      "Wenn Ihr Speicher voll ist, können Sie keine E-Mails mehr senden oder importieren.",
    storage_nudge_full_body:
      "Sie können erst wieder E-Mails senden oder importieren, wenn Sie Speicherplatz freigeben. Ihre vorhandenen E-Mails sind sicher.",
    storage_nudge_free_up: "Speicher freigeben",
    storage_nudge_get_storage: "Speicher erweitern",
    storage_free_space: "{{size}} frei, {{percent}} Ihres Speichers belegt",
    storage_breakdown_title: "Was Ihren Speicher belegt",
    storage_breakdown_empty: "Ihr Speicher ist noch leer.",
    storage_col_category: "Kategorie",
    storage_col_items: "Elemente",
    storage_items_count: "{{count}} Elemente",
    storage_items_count_one: "{{count}} Element",
    storage_col_size: "Größe",
    storage_col_share: "Anteil",
    storage_capacity_title: "Kapazität",
    storage_included_with_plan: "In Ihrem Tarif enthalten",
    storage_from_addons: "Aus Add-ons",
    storage_family_allocation: "Dein Familienanteil",
    storage_member_allocation_title: "Speicherzuteilung der Familie",
    storage_manage_family: "Familie verwalten",
    storage_unassigned: "{{size}} nicht zugeteilt",
    storage_family_plan_shared: "Dein Tarif umfasst {{size}} für deine gesamte Familie.",
    storage_total_capacity: "Gesamtkapazität",
    storage_available: "Verfügbar",
    storage_folders_title: "Größte Ordner",
    storage_folders_desc:
      "Die Größe jedes Blocks entspricht dem Speicherplatz, den der Ordner belegt. Wählen Sie einen Block aus, um die Details zu sehen.",
    storage_folders_empty: "Noch belegt kein Ordner Speicher.",
    storage_folder_share: "{{percent}} des belegten Speichers",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "Durchschnittlich {{size}} pro E-Mail",
    storage_other_folders: "Andere Ordner",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Kann geleert werden",
    storage_insight_reclaimable_hint: "Papierkorb und Spam",
    storage_insight_largest: "Größte Kategorie",
    storage_insight_average: "Durchschnittliche Elementgröße",
    storage_insight_items: "Elemente insgesamt",
    storage_status_healthy: "Viel Platz frei",
    storage_status_filling: "Wird langsam voll",
    storage_status_critical: "Fast voll",
    storage_status_full: "Speicher voll",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Jedes Quadrat entspricht 1 % Ihres Speichers.",
    storage_cleanup_done: "Speicher freigegeben",
    storage_cleanup_failed:
      "Speicher konnte nicht freigegeben werden. Versuchen Sie es erneut.",
    storage_cleanup_confirm:
      "Dadurch werden {{count}} Elemente endgültig gelöscht und {{size}} freigegeben. Das lässt sich nicht rückgängig machen.",
    storage_locked_title: "Ihr Speicher ist voll.",
    storage_locked_description:
      "Neue Mails sind pausiert, bis Sie Speicherplatz freigeben. Um wieder Mails zu empfangen, löschen Sie einige E-Mails oder führen Sie ein Upgrade Ihres Tarifs durch. Ihre bestehenden Mails sind sicher.",
    storage_locked_bounce_warning:
      "Eingehende Mails werden in {{days}} Tagen abgewiesen, sofern Sie keinen Speicherplatz freigeben. Um weiterhin Mails zu empfangen, löschen Sie einige E-Mails oder führen Sie ein Upgrade Ihres Tarifs durch.",
    storage_full:
      "Ihr Speicher ist voll. Um Platz zu schaffen, erweitern Sie Ihren Tarif oder entfernen Sie einige Mails.",
    plan_limit_reached:
      "Sie haben das Limit Ihres aktuellen Tarifs erreicht. Führen Sie ein Upgrade durch oder entfernen Sie einige Einträge, um Platz zu schaffen.",
    upgrade_to_unlock: "Upgrade für mehr",
    usage_overview: "Nutzungsübersicht",
    usage_overview_description:
      "Verfolgen Sie Ihre aktuelle Nutzung der Tarif-Funktionen.",
    usage_aliases: "E-Mail-Aliase",
    usage_domains: "Eigene Domains",
    usage_templates: "E-Mail-Vorlagen",
    usage_signatures: "Signaturen",
    usage_ghost_aliases: "Ghost-Aliase diesen Monat",
    usage_storage: "Speicher",
    usage_linked_accounts: "Angemeldete Konten",
    upgrade_linked_accounts_note:
      "Ihre Konten sind nicht betroffen. Dieses Limit gibt an, wie viele Konten dieses Gerät gleichzeitig angemeldet hält.",
    upgrade_linked_accounts_link: "So funktionieren mehrere Konten",
    usage_of: "{{current}} von {{limit}}",
    usage_unlimited: "Unbegrenzt",
    usage_at_limit: "Am Limit",
    usage_loading: "Nutzungsdaten werden geladen...",
    promo_code: "Aktionscode",
    promo_code_placeholder: "Aktionscode eingeben",
    apply_promo: "Einlösen",
    promo_applied: "Aktionscode eingelöst",
    promo_invalid:
      "Dieser Aktionscode ist nicht gültig. Prüfen Sie den Code und versuchen Sie es erneut.",
    promo_expired: "Dieser Aktionscode ist nicht mehr aktiv.",
    promo_already_used:
      "Sie haben diesen Aktionscode bereits auf Ihrem Konto eingelöst.",
    promo_discount_percent: "{{value}}% Rabatt",
    promo_discount_fixed: "{{value}} $ Rabatt",
    promo_validating: "Überprüfung...",
    promo_applying: "Wird eingelöst...",
    promo_apply: "Einlösen",
    checkout_title: "Kauf abschließen",
    checkout_term_title: "Laufzeit des Abonnements",
    checkout_term_save: "Spare {{amount}}",
    checkout_term_per_month: "{{amount}}/Monat",
    checkout_term_crypto_only: "Nur Krypto",
    billing_onion_card_notice:
      "Um mit Karte zu bezahlen, melden Sie sich auf app.astermail.org an. Auf dieser Adresse bezahlen Sie mit Kryptowährung.",
    checkout_card_term_unavailable:
      "Die 2-Jahres-Laufzeit ist bei Zahlung mit Krypto verfügbar.",
    checkout_term_total: "{{amount}} insgesamt",
    checkout_method_description: "Wählen Sie aus, wie Sie bezahlen möchten.",
    checkout_method_card_note: "Verlängert sich automatisch, bis Sie kündigen.",
    checkout_method_crypto_note:
      "Zahle einmal für die gewählte Laufzeit. Nichts verlängert sich automatisch.",
    checkout_method_title: "Zahlungsmethode",
    checkout_description: "Geben Sie Ihre Zahlungsdaten ein, um zu abonnieren.",
    autorenew_notice:
      "Ihr Abonnement verlängert sich automatisch zu {amount}, bis Sie es kündigen. Um die nächste Abbuchung zu vermeiden, kündigen Sie es vor dem Verlängerungsdatum in den Einstellungen.",
    autorenew_notice_short:
      "Ihr Tarif verlängert sich automatisch, wenn Sie mit Karte bezahlen. Um die nächste Abbuchung zu vermeiden, kündigen Sie ihn vor dem Verlängerungsdatum in den Einstellungen.",
    payment_complete: "Zahlung abgeschlossen",
    payment_success: "Zahlung erfolgreich",
    payment_failed:
      "Ihre Zahlungsmethode konnte nicht belastet werden. Versuchen Sie es erneut oder aktualisieren Sie Ihre Zahlungsmethode unter Einstellungen > Abrechnung.",
    payment_activation_pending:
      "Ihre Zahlung war erfolgreich, aber Ihr Tarif ist noch nicht aktiv. Aktualisieren Sie die Seite in einem Moment. Bleibt der Tarif inaktiv, wenden Sie sich an den Support.",
    payment_details: "Zahlungsdetails",
    processing_payment: "Zahlung wird verarbeitet...",
    subscribe_now: "Jetzt abonnieren",
    stripe_secure_notice:
      "Gesichert durch Stripe. Ihre Zahlungsdaten sind verschlüsselt.",
    preparing_checkout: "Kasse wird vorbereitet...",
    stripe_not_configured: "Zahlungssystem ist nicht konfiguriert.",
    try_again: "Erneut versuchen",
    view_all_features: "Alle Funktionen anzeigen",
    plan_everything_in: "Alles aus {{plan}}, plus",
    compare_features_show: "Funktionen nach Tarif vergleichen",
    compare_features_hide: "Vergleich ausblenden",
    plan_compare_included: "Enthalten",
    plan_compare_not_included: "Nicht enthalten",
    compare_plans: "Alle Tarife vergleichen",
    feature: "Funktion",
    manage_payment_methods: "Zahlungsmethoden verwalten",
    payment_methods_title: "Zahlungsmethoden",
    payment_methods_description: "Gespeicherte Zahlungsmethoden verwalten",
    add_payment_method: "Zahlungsmethode hinzufügen",
    default_card: "Standard",
    card_expires: "Läuft ab",
    adding_card: "Wird hinzugefügt...",
    card_added: "Zahlungsmethode hinzugefügt",
    payment_retry_succeeded:
      "Ihre Zahlung war erfolgreich. Ihr Tarif bleibt aktiv.",
    payment_retry_failed:
      "Ihre Bank hat die Karte abgelehnt. Versuchen Sie eine andere Zahlungsmethode.",
    card_removed: "Zahlungsmethode entfernt",
    default_updated: "Standard-Zahlungsmethode aktualisiert",
    payment_settled:
      "Standard-Zahlungsmethode aktualisiert. Ihr offener Betrag ist bezahlt.",
    payment_still_due:
      "Ihre Karte ist gespeichert, aber Ihr offener Betrag wurde nicht bezahlt. Versuchen Sie es mit einer anderen Karte, um Ihren Tarif zu behalten.",
    no_payment_methods: "Keine Zahlungsmethoden gespeichert",
    save_card: "Karte speichern",
    cancel_reason_title: "Bevor Sie gehen",
    cancel_reason_description:
      "Warum haben Sie sich für die Kündigung entschieden? Freiwillig, hilft uns aber weiter.",
    cancel_reason_too_expensive: "Zu teuer",
    cancel_reason_not_using: "Ich nutze es zu wenig",
    cancel_reason_missing_feature: "Eine benötigte Funktion fehlt",
    cancel_reason_switched_provider: "Zu einem anderen Anbieter gewechselt",
    cancel_reason_bugs: "Zu viele Fehler oder Probleme",
    cancel_reason_privacy_trust: "Bedenken bei Datenschutz oder Vertrauen",
    cancel_reason_just_testing: "Ich habe es nur ausprobiert",
    cancel_reason_other: "Ein anderer Grund",
    cancel_reason_delivery_problems: "Probleme bei der E-Mail-Zustellung",
    cancel_reason_payment_issue: "Probleme bei Zahlung oder Abrechnung",
    cancel_reason_no_auto_renew: "Ich möchte keine automatische Verlängerung",
    cancel_reason_duplicate_account: "Ich habe ein anderes Aster-Konto",
    cancel_reason_placeholder_delivery_problems:
      "Welche Nachrichten wurden nicht gesendet oder kamen nicht an?",
    cancel_reason_placeholder_payment_issue:
      "Was ist bei der Zahlung schiefgelaufen?",
    cancel_reason_placeholder_no_auto_renew: "Wie würden Sie lieber bezahlen?",
    cancel_reason_placeholder_duplicate_account:
      "Warum behalten Sie das andere Konto?",
    cancel_reason_text_placeholder: "Möchten Sie etwas ergänzen? (optional)",
    cancel_reason_placeholder_too_expensive:
      "Welcher Preis wäre für Sie fair gewesen?",
    cancel_reason_placeholder_not_using:
      "Was hätte es zu einem festen Teil Ihres Alltags gemacht?",
    cancel_reason_placeholder_missing_feature: "Welche Funktion brauchen Sie?",
    cancel_reason_placeholder_switched_provider:
      "Zu welchem Dienst sind Sie gewechselt, und was hat überzeugt?",
    cancel_reason_placeholder_bugs:
      "Welches Problem hat Sie am meisten gestört?",
    cancel_reason_placeholder_privacy_trust:
      "Was hat diese Bedenken ausgelöst?",
    cancel_reason_placeholder_just_testing: "Was wollten Sie herausfinden?",
    cancel_reason_placeholder_other:
      "Warum haben Sie sich für die Kündigung entschieden?",
    cancel_not_cancellable:
      "Dieses Abo lässt sich nicht in der App kündigen. Wenden Sie sich an den Support.",
    cancel_failed:
      "Ihr Tarif wurde nicht gekündigt. An Ihrer Abrechnung ändert sich nichts, Sie können es erneut versuchen.",
    cancel_reason_continue: "Weiter",
    cancel_impact_title: "Was sich bei einer Kündigung ändert",
    cancel_impact_description: "Ihr Tarif bleibt bis {{date}} aktiv. Danach:",
    cancel_impact_description_nodate:
      "Wenn Ihr aktueller Abrechnungszeitraum endet:",
    cancel_impact_loading: "Änderungen für Ihr Konto werden geprüft...",
    cancel_impact_unavailable:
      "Die Details konnten nicht geladen werden. Sie können trotzdem kündigen.",
    cancel_impact_storage: "Der Speicher sinkt von {{current}} auf {{after}}.",
    cancel_impact_storage_over:
      "Sie nutzen {{used}} und liegen damit über diesem Limit. Solange Sie darüber liegen, werden eingehende E-Mails abgewiesen, nach 7 Tagen endgültig.",
    cancel_impact_aliases:
      "{{count}} Aliase empfangen {{days}} Tage später keine E-Mails mehr.",
    cancel_impact_aliases_one:
      "{{count}} Alias empfängt {{days}} Tage später keine E-Mails mehr.",
    cancel_impact_domains: "{{count}} eigene Domains werden gesperrt.",
    cancel_impact_domains_one: "{{count}} eigene Domain wird gesperrt.",
    cancel_impact_catch_all: "Catch-all-Adressierung wird deaktiviert.",
    cancel_impact_templates: "{{count}} E-Mail-Vorlagen werden deaktiviert.",
    cancel_impact_templates_one: "{{count}} E-Mail-Vorlage wird deaktiviert.",
    cancel_impact_signatures: "{{count}} Signaturen werden deaktiviert.",
    cancel_impact_signatures_one: "{{count}} Signatur wird deaktiviert.",
    cancel_impact_family:
      "{{count}} Familienmitglieder wechseln in eine Kulanzfrist von {{days}} Tagen.",
    cancel_impact_family_one:
      "{{count}} Familienmitglied wechselt in eine Kulanzfrist von {{days}} Tagen.",
    cancel_impact_family_addresses:
      "{{count}} reservierte Familienadressen werden freigegeben.",
    cancel_impact_family_addresses_one:
      "{{count}} reservierte Familienadresse wird freigegeben.",
    cancel_impact_features:
      "{{count}} kostenpflichtige Funktionen werden abgeschaltet.",
    cancel_impact_features_one:
      "{{count}} kostenpflichtige Funktion wird abgeschaltet.",
    cancel_impact_reactivate_hint:
      "Nichts wird gelöscht. Ein erneutes Abo stellt Deaktiviertes wieder her, im Rahmen der Limits Ihres neuen Tarifs.",
    cancel_impact_continue: "Weiter zur Kündigung",
    cancel_offer_yearly_title: "Stattdessen jährlich zahlen",
    cancel_offer_yearly_description:
      "Sie können Ihren Tarif behalten und mit jährlicher Abrechnung weniger zahlen.",
    cancel_offer_both_title: "Möglichkeiten, weniger zu zahlen",
    cancel_offer_both_description:
      "Sie können Ihren aktuellen Tarif jährlich bezahlen oder zu einem günstigeren Tarif wechseln und Ihr Konto behalten.",
    cancel_offer_yearly_body:
      "Behalten Sie {{plan}} für {{price}} pro Monat bei jährlicher Abrechnung. Sie sparen {{amount}} pro Jahr gegenüber monatlicher Abrechnung.",
    cancel_offer_yearly_heading: "{{plan}}, jährlich abgerechnet",
    cancel_offer_per_month: "pro Monat",
    cancel_offer_yearly_billed:
      "Einmal jährlich {{total}}. Sie sparen {{amount}} gegenüber monatlicher Abrechnung.",
    cancel_offer_downgrade_detail:
      "Ihre E-Mails, Aliasse und Einstellungen bleiben erhalten.",
    cancel_offer_save_badge: "{{amount}} sparen",
    cancel_offer_title: "Stattdessen ein kleinerer Tarif",
    cancel_offer_description:
      "Sie können zu einem günstigeren Tarif wechseln und Ihr Konto behalten.",
    cancel_offer_body:
      "{{plan}} kostet {{price}} pro Monat. Ihre E-Mails, Aliasse und Einstellungen bleiben erhalten.",
    cancel_offer_switch: "Zu {{plan}} wechseln",
    cancel_offer_hint:
      "Alles, was über die Grenzen des kleineren Tarifs hinausgeht, wird genauso deaktiviert wie bei einer Kündigung.",
    cancel_offer_continue: "Mit der Kündigung fortfahren",
    cancel_now: "Abo kündigen",
    cancel_see_options: "Möglichkeiten zum Behalten ansehen",
    public_cancel_title: "Vertrag kündigen",
    public_cancel_description:
      "Um ein Abo ohne Anmeldung zu kündigen, gib die Adresse des Kontos ein. Du erhältst eine E-Mail mit einem Bestätigungslink.",
    public_cancel_address_label: "Aster Mail-Adresse",
    public_cancel_submit: "Kündigungslink senden",
    public_cancel_done_title: "Prüfe deinen Posteingang",
    public_cancel_done_body:
      "Wenn diese Adresse ein Abo hat, das hier gekündigt werden kann, geht ein Bestätigungslink an ihren Posteingang und an ihre Wiederherstellungs-E-Mail. Öffne den Link innerhalb von 24 Stunden, um die Kündigung abzuschließen.",
    public_cancel_store_note:
      "Wenn Sie über Google Play oder den App Store abonniert haben, kündigen Sie in den Abo-Einstellungen des jeweiligen Stores.",
    public_cancel_invalid: "Geben Sie eine gültige Adresse ein.",
    public_cancel_error:
      "Ihre Anfrage wurde nicht übermittelt. Versuchen Sie es erneut.",
    public_cancel_rate_limited:
      "Zu viele Anfragen. Versuchen Sie es später erneut.",
    public_cancel_sign_in: "Stattdessen anmelden",
    public_cancel_reason_label: "Grund für die Kündigung (optional)",
    public_cancel_confirm_title: "Kündigung bestätigen",
    public_cancel_ends_on: "Dein {{plan}}-Abo endet am {{date}}.",
    public_cancel_ends_period:
      "Dein {{plan}}-Abo endet zum Ende des aktuellen Abrechnungszeitraums.",
    public_cancel_confirm_note:
      "Bis dahin behältst du alle Funktionen, und es wird nichts mehr abgebucht.",
    public_cancel_confirm_button: "Jetzt kündigen",
    public_cancel_keep: "Abo behalten",
    public_cancel_alternatives:
      "Um dein Abo stattdessen zu pausieren oder günstiger zu wechseln, melde dich an und öffne Abrechnung.",
    public_cancel_confirmed_title: "Dein Abo ist gekündigt",
    public_cancel_confirmed_note:
      "Eine Bestätigung ist unterwegs in deinen Posteingang. Um dein Abo doch zu behalten, melde dich an, öffne Abrechnung und klicke auf Reaktivieren.",
    public_cancel_already_title: "Dieses Abo ist bereits gekündigt",
    public_cancel_link_invalid_title: "Dieser Link funktioniert nicht mehr",
    public_cancel_link_invalid_body:
      "Kündigungslinks funktionieren einmal und laufen nach 24 Stunden ab. Gib deine Adresse erneut ein, um einen neuen Link zu erhalten.",
    public_cancel_request_again: "Neuen Link anfordern",
    pause_offer_title: "Pausieren Sie stattdessen Ihren Tarif",
    pause_offer_description:
      "Legen Sie bis zu 3 Monate Pause ein, ohne etwas zu verlieren.",
    pause_offer_body:
      "Sie behalten {{plan}} bis zum {{date}}. Während der Pause zahlen Sie nichts, Ihr Konto nutzt die Limits des kostenlosen Tarifs und Ihre Adressen empfangen weiterhin E-Mails. Es wird nichts gelöscht.",
    pause_offer_length_label: "Dauer der Pause",
    pause_length_1: "1 Monat",
    pause_length_2: "2 Monate",
    pause_length_3: "3 Monate",
    pause_offer_resume_on:
      "Die Abrechnung wird am {{date}} automatisch fortgesetzt.",
    pause_offer_action: "Stattdessen pausieren",
    pause_offer_scheduled_toast:
      "Ihre Pause ist geplant. Die Abrechnung wird am {{date}} fortgesetzt.",
    pause_offer_failed:
      "Ihr Tarif konnte nicht pausiert werden. Versuchen Sie es erneut.",
    save_offer_title: "Stattdessen ein niedrigerer Preis",
    save_offer_description:
      "Sie können Ihren Tarif behalten und eine Zeit lang weniger zahlen.",
    save_offer_body:
      "Behalten Sie {{plan}} mit {{percent}} % Rabatt für die nächsten {{count}} Monatszahlungen. Ihre E-Mails, Adressen und Einstellungen bleiben unverändert.",
    save_offer_body_one:
      "Behalten Sie {{plan}} mit {{percent}} % Rabatt für Ihre nächste Monatszahlung. Ihre E-Mails, Adressen und Einstellungen bleiben unverändert.",
    save_offer_action: "Tarif mit {{percent}} % Rabatt behalten",
    save_offer_hint:
      "Nach Ablauf des Rabatts verlängert sich Ihr Tarif zum regulären Preis. Dieses Angebot gilt einmal pro Konto.",
    save_offer_applied_toast:
      "Ihr Rabatt ist aktiv. Sie zahlen für die nächsten {{count}} Monatszahlungen {{percent}} % weniger.",
    save_offer_applied_toast_one:
      "Ihr Rabatt ist aktiv. Sie zahlen für Ihre nächste Monatszahlung {{percent}} % weniger.",
    save_offer_failed:
      "Der Rabatt konnte nicht angewendet werden. Versuchen Sie es erneut.",
    pause_cancel_note:
      "Ihr Tarif ist pausiert. Die Kündigung gilt daher sofort, und die Abrechnung wird nicht fortgesetzt.",
    pause_scheduled_title: "Pause geplant",
    pause_scheduled_body:
      "Ihr Tarif wird am {{start}} pausiert, und die Abrechnung wird am {{end}} fortgesetzt. Bis dahin ändert sich nichts.",
    pause_active_title: "Pausiert bis {{date}}",
    pause_active_body:
      "Während der Pause zahlen Sie nichts, und Ihr Konto nutzt die Limits des kostenlosen Tarifs. Ihre E-Mails, Adressen und Einstellungen bleiben unverändert.",
    pause_resume_action: "Fortsetzen",
    pause_cancel_scheduled_action: "Pause abbrechen",
    pause_resumed_toast: "Ihr Tarif ist wieder aktiv.",
    pause_schedule_cleared_toast:
      "Ihre Pause wurde abgebrochen, und Ihr Tarif verlängert sich wie gewohnt.",
    pause_resume_failed:
      "Ihr Tarif konnte nicht fortgesetzt werden. Versuchen Sie es erneut.",
    cancel_final_title: "Kündigung bestätigen",
    cancel_final_description:
      "Ihr {{plan}}-Tarif wird gekündigt und endet am {{date}}. Bis dahin haben Sie vollen Zugriff.",
    cancel_final_description_nodate:
      "Ihr {{plan}}-Tarif wird zum Ende des aktuellen Abrechnungszeitraums gekündigt. Bis dahin haben Sie vollen Zugriff.",
    cancel_final_confirm: "Plan kündigen",
    cancel_confirm_title: "Abonnement kündigen",
    cancel_confirm_description:
      "Ihr Abonnement kündigen? Ihr Tarif bleibt bis zum Ende des aktuellen Abrechnungszeitraums aktiv.",
    cancel_enter_password:
      "Geben Sie Ihr Passwort zur Bestätigung der Kündigung ein:",
    cancel_password_placeholder: "Passwort eingeben",
    cancel_confirm_button: "Abonnement kündigen",
    cancel_password_required:
      "Ihr Passwort bestätigt, dass Sie kündigen möchten.",
    cancel_password_error:
      "Ihr Tarif konnte nicht gekündigt werden. Prüfen Sie Ihr Passwort und versuchen Sie es erneut. Ihr Tarif und Ihre Abrechnung bleiben unverändert.",
    credits: "Guthaben",
    credits_description:
      "Verdienen Sie Guthaben durch Empfehlungen, Aktionscodes und Geschenkkarten. Guthaben kann für Ihre Tarifverlängerungen verwendet werden.",
    credit_balance: "Guthabenstand",
    use_credits_for_renewals: "Guthaben für Verlängerungen verwenden",
    use_credits_for_renewals_description:
      "Wenden Sie Ihr Guthaben automatisch auf Tarif- und Zusatzverlängerungen an. Wenn Ihr Guthaben den vollen Betrag nicht abdeckt, wird der Rest über Ihre Zahlungsmethode abgerechnet.",
    credits_toggle_updated: "Guthaben-Einstellungen aktualisiert",
    credits_toggle_failed:
      "Diese Einstellung konnte nicht gespeichert werden. Versuchen Sie es erneut. Der vorherige Wert ist weiterhin aktiv.",
    credits_earn_first: "Verdienen Sie Guthaben, um dies zu aktivieren",
    recent_transactions: "Letzte Transaktionen",
    view_all_transactions: "Alle anzeigen",
    no_credits_yet:
      "Noch kein Guthaben. Verdienen Sie Guthaben durch Empfehlungen oder Geschenkkarten.",
    credit_type_referral_reward: "Empfehlung",
    credit_type_referral_commission: "Provision",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Aktion",
    credit_type_renewal_deduction: "Verlängerung",
    credit_type_reversal: "Stornierung",
    credit_type_purchase: "Kauf",
    top_up_credits: "Aufladen",
    top_up_credits_description:
      "Laden Sie Ihr Konto auf. Das Guthaben wird automatisch auf Verlängerungen angerechnet.",
    credit_packages_loading: "Pakete werden geladen...",
    credit_packages_failed: "Die Guthabenpakete konnten nicht geladen werden.",
    credit_package_bonus: "+{{ bonus }} Bonus",
    credit_package_total: "{{ total }} insgesamt",
    buy_credits: "Guthaben kaufen",
    buy_credits_crypto: "Mit Kryptowährung bezahlen",
    buying_credits: "Weiterleitung...",
    credit_purchase_error:
      "Der Bezahlvorgang konnte nicht gestartet werden. Versuchen Sie es erneut.",
    credit_pay_card: "Karte",
    credit_pay_crypto: "Kryptowährung",
    credits_added_to_account: "Das Guthaben wurde Ihrem Konto gutgeschrieben.",
    in_credits: "Guthaben",
    credit_transactions: "Guthaben-Transaktionen",
    referral_program: "Empfehlungsprogramm",
    referral_program_description:
      "Laden Sie einen Freund zu Aster Mail ein. Sie beide erhalten {{ amount }} zusätzlichen Speicher, sobald er sein Konto nutzt.",
    your_referral_link: "Ihr Empfehlungslink",
    copy_link: "Link kopieren",
    link_copied: "Link in die Zwischenablage kopiert",
    total_referrals: "Empfehlungen gesamt",
    pending_referrals: "Ausstehend",
    completed_referrals: "Abgeschlossen",
    credits_earned: "Verdientes Guthaben",
    referral_not_eligible: "Empfehlungen sind derzeit nicht verfügbar.",
    referral_not_eligible_description: "Versuchen Sie es später erneut.",
    referral_loading: "Empfehlungsdaten werden geladen...",
    referral_history: "Empfehlungsverlauf",
    no_referrals_yet:
      "Noch keine Einladungen. Teilen Sie Ihren Link, um zu beginnen.",
    referral_status_pending: "Ausstehend",
    referral_status_completed: "Abgeschlossen",
    referral_reward_info:
      "Sie und Ihr Freund erhalten jeweils {{ amount }} zusätzlichen Speicher. Der Speicher kommt an, sobald er sein Konto ein paar Tage genutzt hat, und bleibt auf Ihrem Konto, solange er Aster Mail weiter nutzt.",
    referral_commission_info:
      "Sie verdienen {{ percent }}% jeder Zahlung Ihrer Empfehlungen, solange diese abonniert bleiben.",
    referral_max_credits: "Maximale Einnahmen: {{ value }} pro Jahr",
    referral_gauge_earned_label: "Verdient",
    total_earned: "Gesamt verdient",
    affiliate_program: "Partnerprogramm",
    partner_headline: "Verdienen Sie 20 bis 30 Prozent an jedem Verkauf",
    partner_description:
      "Wenn Sie eine Testseite, einen Blog, einen Kanal oder eine Agentur betreiben, können Sie sich für eine Provision in Geld statt Kontoguthaben bewerben. Sie erhalten sie auf jede Webzahlung eines von Ihnen geworbenen Abonnenten, solange das Abo besteht.",
    partner_apply: "Für mehr Provision bewerben",
    partner_contact_higher: "Nach höheren Sätzen fragen",
    partner_contact: "Kontakt aufnehmen",
    partner_contact_subject: "Partnerprogramm",
    partner_pending_title: "Ihre Bewerbung wird geprüft",
    partner_pending_description:
      "Sie haben sich am {{ date }} beworben. Wir antworten per E-Mail an die Adresse in Ihrer Bewerbung.",
    partner_apply_title: "Für das Partnerprogramm bewerben",
    partner_apply_description:
      "Erzählen Sie uns von Ihrem Unternehmen und wie Sie Aster vorstellen möchten.",
    partner_field_company: "Unternehmen",
    partner_field_website: "Website",
    partner_field_contact_name: "Ihr Name",
    partner_field_contact_email: "E-Mail-Adresse",
    partner_field_site_type: "Was Sie betreiben",
    partner_field_audience: "Besucher oder Follower pro Monat",
    partner_field_commission: "Provisionssatz",
    partner_field_plan: "Wie Sie Aster bewerben möchten",
    partner_company_placeholder: "Beispiel Reviews",
    partner_contact_name_placeholder: "Robin Weber",
    partner_plan_placeholder:
      "Ich nehme Aster in meinen Ratgeber zu privaten E-Mail-Diensten auf und stelle es in einem Video vor.",
    partner_site_type_review_site: "Test- oder Vergleichsseite",
    partner_site_type_blog: "Blog oder Publikation",
    partner_site_type_video: "Video- oder Social-Media-Kanal",
    partner_site_type_agency: "Agentur oder Beratung",
    partner_site_type_other: "Etwas anderes",
    partner_audience_under_10k: "Unter 10.000",
    partner_audience_10k_100k: "10.000 bis 100.000",
    partner_audience_100k_1m: "100.000 bis 1 Million",
    partner_audience_over_1m: "Über 1 Million",
    partner_commission_20: "20 Prozent",
    partner_commission_30: "30 Prozent",
    partner_commission_higher: "Mehr als 30 Prozent",
    partner_choose: "Option auswählen",
    partner_higher_rate_hint:
      "Nennen Sie in Ihrem Plan den gewünschten Satz und die Zielgruppe, die Sie erreichen.",
    device_type_desktop: "Desktop",
    device_type_mobile: "Mobilgerät",
    device_type_web: "Webbrowser",
    partner_plan_hint:
      "Nennen Sie die Seiten, Listen oder Videos, in denen Aster erscheinen würde.",
    partner_apply_note:
      "Wir verwenden diese Angaben nur zur Prüfung Ihrer Bewerbung. Die Provision ist auf 5.000 $ pro Kalendermonat begrenzt, und Partner müssen überall, wo sie Aster bewerben, offenlegen, dass sie eine Provision erhalten.",
    partner_send: "Bewerbung senden",
    partner_sent: "Bewerbung gesendet",
    partner_error_company: "Geben Sie den Namen Ihres Unternehmens ein.",
    partner_error_website:
      "Geben Sie eine vollständige Webadresse ein, zum Beispiel example.com.",
    partner_error_contact_name: "Geben Sie Ihren Namen ein.",
    partner_error_choice: "Wählen Sie eine Option aus.",
    partner_error_plan: "Beschreiben Sie Ihren Plan mit mindestens 20 Zeichen.",
    partner_error_rate_limited:
      "Sie haben das heutige Limit für Bewerbungen erreicht. Versuchen Sie es morgen erneut.",
    partner_error_send:
      "Ihre Bewerbung wurde nicht gesendet. Versuchen Sie es erneut oder schreiben Sie an hello@aster.me.",
    affiliate_status_title: "Affiliate-Partnerstatus",
    affiliate_status_description:
      "Sie nehmen am Aster Mail Affiliate-Programm teil und verdienen {{ percent }} % Provision auf jede Zahlung, die von Ihnen geworbene Abonnenten leisten, solange sie abonniert bleiben.",
    affiliate_commission_rate: "Provisionssatz",
    affiliate_total_earned: "Gesamt verdient",
    affiliate_amount_owed: "Geschuldeter Betrag",
    affiliate_paid_out: "Ausgezahlt",
    affiliate_brand_badge: "Marken-Partner",
    affiliate_your_link_label: "Ihr Affiliate-Link",
    affiliate_lifetime_cap: "Monatliches Verdienstlimit: {{ value }}",
    affiliate_cap_resets_in: "Zurücksetzung in {{ days }} Tagen",
    affiliate_info_hint_cap_title: "Monatliches Verdienstlimit",
    affiliate_info_hint_cap:
      "Affiliate-Provisionen sind auf {{ value }} pro Kalendermonat begrenzt. Sobald Sie das Limit erreichen, fallen keine weiteren Provisionen an, bis es zu Beginn des nächsten Monats automatisch zurückgesetzt wird, in {{ days }} Tagen.",
    affiliate_info_hint_paid_out_title: "Ausgezahlt",
    affiliate_info_hint_paid_out:
      "Der Gesamtbetrag, der Ihnen bereits über alle abgeschlossenen Auszahlungsanfragen hinweg ausgezahlt wurde. Dieser Wert wird nicht monatlich zurückgesetzt.",
    affiliate_info_hint_owed_title: "Offener Betrag",
    affiliate_info_hint_owed:
      "Ihr aktuelles nicht ausgezahltes Provisionsguthaben. Dies ist der Betrag, den Sie als nächste Auszahlung anfordern können, und er sammelt sich an, bis Sie eine Auszahlung anfordern.",
    affiliate_info_title: "Programmbedingungen",
    affiliate_info_step_commission:
      "Die Provision wird zu einem Satz von {{ percent }} % des vom Abonnenten gezahlten Betrags berechnet, vor anfallenden Steuern und Gebühren. Sie ist wiederkehrend: Sie verdienen Provision auf jede Verlängerungszahlung eines von Ihnen geworbenen Abonnenten, solange dieser abonniert bleibt, nicht nur auf die erste Zahlung.",
    affiliate_info_step_cap:
      "Die Gesamteinnahmen sind auf {{ value }} pro Kalendermonat und Markenpartner begrenzt. Das Limit wird automatisch zu Beginn jedes Monats zurückgesetzt, und nach Erreichen des monatlichen Limits fällt keine weitere Provision an.",
    affiliate_info_step_payout:
      "Für eine Auszahlungsanfrage ist ein Mindestguthaben von 5 $ erforderlich. Auszahlungsanfragen werden manuell von unserem Team geprüft und nach Genehmigung in der Regel innerhalb von 3-5 Werktagen bearbeitet.",
    affiliate_info_step_disclosure:
      "Markenpartner sind verpflichtet, ihre Affiliate-Beziehung zu Aster Mail überall dort, wo das Programm beworben wird, gemäß den geltenden Vorschriften zur Werbekennzeichnung klar offenzulegen.",
    affiliate_info_step_tax:
      "Sie sind allein dafür verantwortlich, alle auf Affiliate-Einnahmen anfallenden Steuern in Ihrer Rechtsordnung zu melden und abzuführen.",
    affiliate_info_step_tax_reporting:
      "Wenn Ihre gesamten Provisionseinnahmen in einem Kalenderjahr $2.000 oder mehr erreichen, sind wir verpflichtet, Ihre Einnahmen der zuständigen Steuerbehörde zu melden. Dafür benötigen wir ein ausgefülltes W-9-Formular (für US-Personen) oder W-8BEN-Formular (für Nicht-US-Personen) in unserer Akte, und weitere Auszahlungen werden pausiert, bis wir es erhalten haben. Wird kein gültiges Formular vorgelegt, kann das Steuerrecht von uns verlangen, einen Teil zukünftiger Auszahlungen einzubehalten. Wir werden Sie direkt kontaktieren, falls dies auf Sie zutrifft.",
    affiliate_info_step_account_binding:
      "Der Affiliate- und Markenpartner-Status ist ausschließlich an ein einziges Aster Mail-Konto gebunden. Er kann nicht gewährt, übertragen oder auf mehrere Konten derselben Person oder Organisation dupliziert werden.",
    affiliate_info_footer_note:
      "Diese Bedingungen gelten ab Ihrem Beitrittsdatum und können regelmäßig aktualisiert werden. Wenn wir eine wesentliche Änderung vornehmen, die sich auf Ihre Provisionsrate, Ihre monatliche Obergrenze oder die Auszahlungsbedingungen auswirkt, benachrichtigen wir Sie direkt (in der App oder per E-Mail), bevor sie in Kraft tritt. Die fortgesetzte Teilnahme nach dieser Benachrichtigung gilt als Zustimmung zu der Änderung.",
    affiliate_payout_processing_note:
      "Auszahlungen werden manuell geprüft und in der Regel innerhalb von 3-5 Werktagen bearbeitet.",
    affiliate_payout_email_subject: "Partnerauszahlungsanfrage",
    affiliate_payout_instructions:
      "Fordern Sie unten Ihre Auszahlung an. Wir öffnen für Sie eine vorausgefüllte E-Mail an hello@aster.me.",
    affiliate_copy_template: "Auszahlung anfordern",
    affiliate_template_copied: "Auszahlungsanfrage erstellt",
    affiliate_payout_email_body:
      "Hallo,\n\nich möchte meine Partnerauszahlung anfordern.\n\nAnfrage-ID: {{ request_id }}\nProvisionssatz: {{ commission_percent }}%\nGesamt verdient: {{ total_earned }}\nBereits ausgezahlt: {{ total_paid_out }}\nGeschuldeter Betrag: {{ outstanding }}\n\nBitte teilen Sie mir die nächsten Schritte mit.\n\nDanke",
    affiliate_nothing_owed:
      "Sie haben derzeit keine ausstehende Auszahlung zu beantragen.",
    affiliate_payout_request_failed:
      "Die Auszahlungsanfrage konnte nicht erstellt werden. Versuchen Sie es erneut.",
    affiliate_email_link_button: "E-Mail-Link",
    affiliate_payout_amount_label: "Anzuforderender Betrag",
    affiliate_payout_amount_max: "Max.",
    affiliate_payout_amount_invalid: "Geben Sie einen gültigen Betrag ein.",
    affiliate_payout_amount_exceeds:
      "Dieser Betrag übersteigt Ihr ausstehendes Guthaben.",
    affiliate_payout_amount_below_minimum:
      "Der Mindestauszahlungsbetrag beträgt 5 $.",
    affiliate_learn_more_irs_confirm_title: "Aster Mail verlassen?",
    affiliate_learn_more_irs_confirm:
      "Sie werden gleich die Website der IRS (irs.gov) in einem neuen Tab öffnen.",
    affiliate_payout_history_title: "Auszahlungsverlauf",
    affiliate_payout_history_empty: "Noch keine Auszahlungsanfragen.",
    affiliate_payout_status_pending: "Ausstehend",
    affiliate_payout_status_accepted: "Ausgezahlt",
    affiliate_payout_status_rejected: "Abgelehnt",
    affiliate_payout_requested_on: "Angefordert am {{ date }}",
    billing_address: "Rechnungsadresse",
    billing_address_description:
      "Fügen Sie Ihre Rechnungsdaten hinzu, damit sie auf Rechnungen erscheinen.",
    company_name: "Firmenname",
    vat_number: "USt-IdNr.",
    address_line1: "Adresszeile 1",
    address_line2: "Adresszeile 2",
    city: "Stadt",
    state_province: "Bundesland / Kanton",
    postal_code: "Postleitzahl",
    country: "Land",
    save_address: "Adresse speichern",
    address_saved: "Rechnungsadresse gespeichert",
    address_save_failed:
      "Ihre Rechnungsadresse konnte nicht gespeichert werden. Versuchen Sie es erneut. Ihre vorherige Adresse bleibt gespeichert.",
    saving: "Wird gespeichert...",
    redeem: "Einlösen",
    redeeming: "Wird eingelöst...",
    data_export: "Ihre Daten exportieren",
    data_export_description:
      "Laden Sie eine Kopie all Ihrer Daten herunter, einschließlich E-Mails, Kontakte und Einstellungen.",
    request_export: "Export anfordern",
    requesting_export: "Wird angefordert...",
    export_requested:
      "Export angefordert. Sie erhalten eine E-Mail, wenn er bereit ist.",
    export_ready: "Ihr Export steht zum Download bereit.",
    export_processing: "Export wird vorbereitet...",
    download_export: "Herunterladen",
    export_failed:
      "Ihr Export konnte nicht gestartet werden. Versuchen Sie es erneut. Ihre E-Mails sind unverändert.",
    biennial: "2 Jahre",
    all_star_features: "Alles in Star, plus:",
    all_nova_features: "Alles in Nova, plus:",
    too_many_requests:
      "Sie machen das zu schnell. Warten Sie einen Moment und versuchen Sie es erneut.",
    failed_send_feedback:
      "Ihr Feedback konnte nicht gesendet werden. Versuchen Sie es erneut.",
    delete_account_permanent:
      "Dies ist endgültig und lässt sich nicht rückgängig machen",
    error_deleting_account:
      "Ihr Konto konnte nicht gelöscht werden. Versuchen Sie es in einem Moment erneut. Wenn das Problem weiterhin besteht, wenden Sie sich an hello@aster.me.",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "MBOX- oder EML-Export",
    icloud_import: "iCloud Mail",
    icloud_import_description: "MBOX- oder EML-Export",
    manual_import: "Manueller Import",
    manual_import_description: "MBOX-, EML- oder PST-Dateien hochladen",
    mbox_import: "MBOX",
    eml_import: "EML",
    onboarding_compose_description:
      "Wählen Sie „Verfassen“, um eine E-Mail zu schreiben, oder drücken Sie C. Aster verschlüsselt die Nachricht auf Ihrem Gerät, bevor sie versendet wird.",
    onboarding_search_description:
      "Wählen Sie das Suchfeld oder drücken Sie /. Sie können die Ergebnisse nach Absender, Datum oder Anhängen eingrenzen.",
    delete_signature_title: "Signatur löschen",
    delete_signature_message:
      "Diese Signatur löschen? Dies lässt sich nicht rückgängig machen.",
    delete_template_title: "Vorlage löschen",
    delete_template_message:
      "Diese Vorlage löschen? Dies lässt sich nicht rückgängig machen.",
    high_contrast_description:
      "Kontrast zwischen Text und Hintergründen erhöhen",
    dns_instruction_login:
      "Melden Sie sich bei Ihrem Domain-Registrar oder DNS-Anbieter an",
    dns_instruction_navigate: "Öffnen Sie die DNS-Verwaltung Ihrer Domain",
    dns_instruction_save_wait:
      "Speichern Sie Ihre Änderungen und warten Sie auf die Propagierung",
    dns_instruction_add_mx:
      "Fügen Sie einen neuen MX-Eintrag in Ihren DNS-Einstellungen hinzu",
    dns_instruction_set_spf:
      "Setzen Sie den Wert auf den unten angezeigten SPF-Eintrag",
    dns_instruction_set_dkim:
      "Setzen Sie den Wert auf den unten angezeigten DKIM-Schlüssel",
    failed_retrieve_auth:
      "Ihre Anmeldedaten konnten nicht geladen werden. Versuchen Sie es erneut.",
    failed_export_private_key:
      "Ihr Schlüssel konnte nicht exportiert werden. Versuchen Sie es erneut. Ihr Schlüssel ist unverändert.",
    failed_publish_keyserver:
      "Ihr öffentlicher Schlüssel konnte nicht auf dem Schlüsselserver veröffentlicht werden. Versuchen Sie es erneut.",
    mailto_unregister_manual:
      "Um zu verhindern, dass Aster Mail mailto-Links öffnet, entfernen Sie den Handler in den Browsereinstellungen.",
    failed_save_setting:
      "Diese Einstellung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    enter_current_password_required: "Geben Sie Ihr aktuelles Passwort ein.",
    choose_stronger_new_password:
      "Dieses Passwort ist schwach. Verwenden Sie ein längeres oder vielfältigeres Passwort.",
    enter_password_confirm_required:
      "Geben Sie Ihr Passwort ein, um fortzufahren.",
    password_label: "Passwort",
    two_factor_code_label: "Zwei-Faktor-Code",
    type_delete_to_confirm: "Geben Sie {word} zur Bestätigung ein",
    deleting_label: "Wird gelöscht...",
    delete_account_button: "Konto löschen",
    font_size_description:
      "Ändert die Größe von E-Mail-Text und einem Teil des Texts in der App. Um alles zu vergrößern, verwenden Sie den Zoom Ihres Browsers.",
    font_size_reset: "Zurücksetzen",
    font_size_decrease: "Kleinerer Text",
    font_size_increase: "Größerer Text",
    font_size_description_desktop:
      "Ändert die Größe von E-Mail-Text und einem Teil des Texts in der App. Um alles zu vergrößern, ändern Sie unter „Erscheinungsbild“ die Option „Größe der Oberfläche“.",
    interface_zoom: "Größe der Oberfläche",
    interface_zoom_description:
      "Vergrößert oder verkleinert Text, Symbole und Abstände in der gesamten App.",
    interface_zoom_shortcut:
      "Um die Größe mit der Tastatur zu ändern, drücken Sie Strg+Plus oder Strg+Minus. Zum Zurücksetzen drücken Sie Strg+0.",
    interface_zoom_shortcut_mac:
      "Um die Größe mit der Tastatur zu ändern, drücken Sie Befehlstaste+Plus oder Befehlstaste+Minus. Zum Zurücksetzen drücken Sie Befehlstaste+0.",
    vision_description:
      "Einstellungen für verbesserte Sichtbarkeit und Kontrast",
    keyboard_shortcuts_description:
      "Tastenkürzel für häufige Aktionen verwenden",
    verify_identity_export:
      "Bestätigen Sie Ihre Identität, um Ihren privaten Schlüssel zu exportieren",
    pgp_compatible_description:
      "Senden Sie verschlüsselte E-Mails an jeden, der PGP nutzt.",
    alias_is_available: "Dieser Alias ist verfügbar.",
    alias_not_available: "Dieser Alias ist nicht verfügbar.",
    checking_availability: "Verfügbarkeit wird geprüft...",
    add_first_domain:
      "Fügen Sie Ihre erste eigene Domain hinzu, um zu beginnen",
    domain_promo_title: "Verwenden Sie Ihre eigene Domain",
    domain_promo_subtitle:
      "Verknüpfen Sie Ihre Domain, um E-Mails mit Ihrer eigenen personalisierten Adresse zu senden und zu empfangen",
    domain_purchase_banner_title: "Ihre eigene E-Mail-Domain",
    domain_purchase_banner_subtitle:
      "Suchen, kaufen und in Sekunden E-Mails empfangen. DNS wird automatisch eingerichtet.",
    domain_purchase_banner_cta: "Domain kaufen",
    domain_purchase_title: "Domain kaufen",
    domain_purchase_search_placeholder: "Nach einem Domainnamen suchen",
    domain_purchase_per_year: "{{price}}/Jahr",
    domain_purchase_term_total: "{{price}} insgesamt",
    domain_purchase_how_heading: "So funktioniert es",
    domain_purchase_spec_heading: "Domaindetails",
    domain_purchase_spec_registrar_value: "NameSilo, ICANN-akkreditiert",
    domain_purchase_spec_transfer: "Transfersperre",
    domain_purchase_spec_transfer_value:
      "60 Tage nach der Registrierung, gemäß ICANN-Regeln",
    domain_purchase_spec_records: "DNS-Einträge, die du hinzufügen kannst",
    domain_purchase_spec_setup: "Einrichtungszeit",
    domain_purchase_spec_setup_value: "Etwa eine Minute nach der Zahlung",
    domain_purchase_after_heading: "Nach der Zahlung",
    domain_purchase_how_search_title: "Namen suchen",
    domain_purchase_how_search_desc:
      "Aster prüft jede angebotene Endung und zeigt für jede den Preis im ersten Jahr und den Verlängerungspreis.",
    domain_purchase_how_pay_title: "Sicher bezahlen",
    domain_purchase_how_pay_desc:
      "Wählen Sie 1 bis 3 Jahre und bezahlen Sie auf einer Stripe-Checkout-Seite. Den Verlängerungspreis sehen Sie vor der Zahlung.",
    domain_purchase_how_live_title: "Loslegen",
    domain_purchase_how_live_desc:
      "Aster registriert die Domain, fügt die DNS-Einträge für E-Mail hinzu und macht sie in etwa einer Minute für neue Adressen bereit.",
    domain_purchase_faq_heading: "Häufige Fragen",
    domain_purchase_faq_registrar_q: "Wo wird die Domain registriert?",
    domain_purchase_faq_registrar_a:
      "Aster registriert sie für Sie über NameSilo, einen ICANN-akkreditierten Registrar. Um sie später zu einem anderen Registrar zu übertragen, wenden Sie sich an den Support. ICANN sperrt neue Registrierungen für die ersten 60 Tage.",
    domain_purchase_faq_renew_q: "Wie funktioniert die Verlängerung?",
    domain_purchase_faq_renew_a:
      "Bei aktiver automatischer Verlängerung sendet Aster Ihnen den Preis per E-Mail und belastet dann Ihre gespeicherte Karte 30 Tage vor Ablauf der Domain. Sie können sie ausschalten und die Domain selbst verlängern.",
    domain_purchase_faq_web_q: "Kann ich die Domain für eine Website nutzen?",
    domain_purchase_faq_web_a:
      "Ja. In der DNS-Verwaltung können Sie die Domain auf eine Website verweisen oder beliebige andere Einträge hinzufügen.",
    domain_purchase_faq_refund_q: "Kann ich eine Erstattung erhalten?",
    domain_purchase_faq_refund_a:
      "Registrierungen sind endgültig, sobald die Domain angelegt ist. Wird die Domain nicht verfügbar, bevor Aster sie registriert, wird Ihre Zahlung automatisch erstattet.",
    domain_purchase_faq_own_q: "Sie haben bereits eine Domain?",
    domain_purchase_faq_own_a:
      "Fügen Sie sie in den Einstellungen unter Domains hinzu. Aster zeigt Ihnen die DNS-Einträge, die Sie bei Ihrem aktuellen Registrar eintragen.",
    domain_purchase_taken: "Vergeben",
    domain_purchase_unchecked: "Nicht geprüft",
    domain_purchase_unchecked_hint:
      "Diese Domain konnte gerade nicht geprüft werden. Versuchen Sie es später erneut.",
    domain_purchase_no_results: "Keine verfügbaren Domains gefunden",
    domain_purchase_renews_at: "Verlängerung: {{price}}/Jahr",
    domain_purchase_years: "Registrierungszeitraum",
    domain_purchase_search_hint:
      "Geben Sie einen Namen oder eine vollständige Domain ein, zum Beispiel ihrname.de.",
    domain_purchase_status_available: "Verfügbar",
    domain_purchase_taken_note:
      "Diese Domain ist bereits registriert. Probieren Sie eine der Endungen unten.",
    domain_purchase_not_offered: "Nicht im Angebot",
    domain_purchase_tld_not_offered:
      "Aster verkauft keine .{{tld}}-Domains. Probieren Sie eine der Endungen unten.",
    domain_purchase_first_year: "Erstes Jahr",
    domain_purchase_first_year_then: "Erstes Jahr, danach {{price}} pro Jahr",
    domain_purchase_per_year_note: "Pro Jahr",
    domain_purchase_col_domain: "Domain",
    domain_purchase_col_renewal: "Verlängerung",
    domain_purchase_select: "Auswählen",
    domain_purchase_select_domain: "{{domain}} auswählen",
    domain_purchase_other_endings: "Weitere Endungen",
    domain_purchase_no_results_hint:
      "Versuchen Sie ein anderes Wort oder einen kürzeren Namen.",
    domain_purchase_included_privacy_desc:
      "Ihr Name und Ihre Kontaktdaten erscheinen nicht im öffentlichen WHOIS-Eintrag, sofern die Registry das erlaubt.",
    domain_purchase_included_dns_desc:
      "Aster legt alle DNS-Einträge für E-Mail für Sie an.",
    domain_purchase_included_addresses_title: "Adressen auf Ihrer Domain",
    domain_purchase_included_addresses_desc:
      "Erstellen Sie Adressen auf der Domain. Sie zählen zum Adresslimit Ihres Tarifs.",
    domain_purchase_renewal_heading: "Verlängerung",
    domain_purchase_included_renewal_desc:
      "Verlängern Sie automatisch oder selbst, bevor die Domain abläuft.",
    domain_purchase_renews_on:
      "Läuft am {{date}} ab. Wird automatisch für {{price}} pro Jahr verlängert.",
    domain_purchase_expires_on_many:
      "Diese Domains laufen am {{date}} ab. Um sie zu behalten, verlängere sie vorher für insgesamt {{price}} pro Jahr.",
    domain_purchase_expires_on:
      "Läuft am {{date}} ab. Um die Domain zu behalten, verlängern Sie sie vorher für {{price}} pro Jahr.",
    domain_purchase_card_note:
      "Sie bezahlen auf einer sicheren Stripe-Zahlungsseite.",
    domain_purchase_one_year: "1 Jahr",
    domain_purchase_n_years: "{{count}} Jahre",
    domain_purchase_pay_with: "Bezahlen mit",
    domain_purchase_pay_card: "Karte",
    domain_purchase_buy: "Für {{price}} kaufen",
    domain_purchase_error:
      "Der Kauf konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
    domain_purchase_error_taken:
      "Diese Domain wurde gerade vergeben. Bitte wählen Sie eine andere.",
    domain_purchase_error_item_taken:
      "{{domain}} wurde gerade vergeben. Entfernen Sie die Domain aus der Bestellung und versuchen Sie es erneut.",
    domain_purchase_error_order_not_allowed:
      "Diese Bestellung ist für Ihr Konto derzeit nicht möglich. Wählen Sie weniger Domains oder eine kürzere Laufzeit, oder wenden Sie sich an den Support.",
    domain_purchase_error_limit:
      "Sie haben das Domain-Limit Ihres Tarifs erreicht. Führen Sie ein Upgrade durch, um weitere hinzuzufügen.",
    domain_purchase_error_slow_down:
      "Zu viele Domain-Bestellungen gleichzeitig. Schließen Sie die laufenden ab oder warten Sie kurz.",
    domain_purchase_setting_up_label: "Bitte warten, wir richten alles ein",
    domain_purchase_agree_label:
      "Ich stimme den {{aster}}, den {{registrar}} und den {{icann}} zu.",
    domain_purchase_agree_details:
      "Aster registriert {{domain}} für Sie über NameSilo, einen ICANN-akkreditierten Registrar. Registrierungen sind endgültig, sobald die Domain erstellt wurde.",
    domain_purchase_agree_required:
      "Akzeptieren Sie die Bedingungen, um fortzufahren.",
    domain_purchase_detail_renewal: "Verlängerung",
    domain_purchase_detail_term: "Registrierung",
    domain_purchase_detail_term_value: "1 bis 3 Jahre",
    domain_purchase_detail_email: "E-Mail",
    domain_purchase_detail_email_value: "Bereit für Aster Mail",
    domain_purchase_taken_short: "Bereits von jemand anderem registriert",
    domain_purchase_unchecked_short: "Versuchen Sie es gleich noch einmal",
    domain_purchase_progress_title: "{{domain}} wird eingerichtet",
    domain_purchase_step_payment: "Zahlung eingegangen",
    domain_purchase_step_registering: "Ihre Domain wird reserviert",
    domain_purchase_step_dns: "DNS-Einträge werden eingerichtet",
    domain_purchase_step_activating: "Ihre Postfächer werden vorbereitet",
    domain_purchase_step_done: "Domain aktiv",
    domain_purchase_done_note:
      "Sie können jetzt Adressen auf dieser Domain erstellen.",
    domain_purchase_slow_note:
      "Dauert länger als üblich. Wir schließen die Einrichtung im Hintergrund ab und benachrichtigen Sie per E-Mail.",
    domain_purchase_refunded:
      "Diese Domain war nicht mehr verfügbar, bevor wir sie registrieren konnten. Ihre Zahlung wurde erstattet.",
    domain_purchase_try_instead:
      "Versuchen Sie stattdessen eine dieser Alternativen",
    domain_purchase_empty_subtitle:
      "Geben Sie ein Wort, einen Namen oder eine vollständige Domain ein. Wir prüfen jede Endung, die wir anbieten, und zeigen Ihnen, was verfügbar ist.",
    domain_purchase_empty_included:
      "Jede Domain enthält eingerichtetes DNS, unbegrenzte Adressen und WHOIS-Datenschutz, sofern die Registry das erlaubt.",
    domain_purchase_terms_inline:
      "Domains werden über NameSilo registriert. Mit dem Kauf akzeptieren Sie die {{aster}}, {{registrar}} und {{icann}}. Registrierungen sind endgültig, sobald die Domain erstellt wurde.",
    domain_purchase_empty_title:
      "Geben Sie einen Namen ein, um die Suche zu starten",
    domain_purchase_search_failed:
      "Die Suche konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
    domain_purchase_search_rate_limited:
      "Zu viele Suchanfragen. Versuchen Sie es in einer Minute erneut.",
    domain_purchase_retry: "Erneut versuchen",
    domain_purchase_step_choose: "Namen wählen",
    domain_purchase_step_checkout: "Bezahlen",
    domain_purchase_step_activate: "Loslegen",
    domain_purchase_steps_label: "Kaufschritte",
    domain_dns_checked: "Einträge geprüft",
    domain_dns_records_load_failed:
      "Die Einträge für diese Domain konnten nicht geladen werden.",
    domain_dns_record_found: "Gefunden",
    domain_dns_record_missing: "Noch nicht gefunden",
    domain_dns_check_records: "Einträge prüfen",
    domain_dns_filter_placeholder: "Domains filtern",
    domain_dns_preview_title: "Einträge, die Aster für dich anlegt",
    domain_dns_preview_desc:
      "Wenn du eine Domain kaufst, legt Aster diese Einträge an, damit deine E-Mail sofort funktioniert. Daneben kannst du Einträge für eine Website oder andere Dienste hinzufügen.",
    domain_dns_preview_mx:
      "Stellt E-Mails an deine Domain in deinen Aster-Posteingang zu.",
    domain_dns_preview_spf:
      "Legt fest, welche Server E-Mails von deiner Domain senden dürfen.",
    domain_dns_preview_dkim:
      "Signiert ausgehende E-Mails, damit andere Anbieter sie prüfen können.",
    domain_dns_preview_dmarc:
      "Sagt anderen Anbietern, was mit gefälschten E-Mails deiner Domain geschehen soll.",
    domain_settings_defaults_title: "In jeder Domain enthalten",
    domain_settings_registrar: "Registrar",
    domain_settings_registrar_desc:
      "NameSilo, ein ICANN-akkreditierter Registrar. Für einen Domaintransfer wende dich an den Support.",
    domain_settings_payments: "Zahlungen",
    domain_dns_connect_domain: "Eigene Domain verbinden",
    domain_dns_empty_desc:
      "Kaufe eine Domain oder verbinde eine eigene, um ihre DNS-Einträge hier zu verwalten.",
    domain_dns_empty_title: "Noch keine Domains",
    domain_dns_filter_empty: "Keine Domain entspricht deinem Filter.",
    domain_dns_connected_desc:
      "Diese Domains nutzen einen anderen DNS-Anbieter. Füge die Einträge dort hinzu und prüfe sie dann hier.",
    domain_dns_connected_title: "Verbundene Domains",
    domain_dns_status_ready: "Alle Einträge gefunden",
    domain_dns_status_partial: "{{found}} von {{total}} Einträgen gefunden",
    domain_dns_show_records: "Einträge anzeigen",
    domain_dns_hide_records: "Einträge ausblenden",
    domain_dns_expires_soon:
      "Läuft am {{date}} ab und wird nicht automatisch verlängert. Verlängere sie, um die Domain zu behalten.",
    domain_purchase_intro_title: "Finden Sie Ihre E-Mail-Domain",
    domain_purchase_intro_sub:
      "Beantworten Sie zwei Fragen, um zu sehen, welche Domains verfügbar sind.",
    domain_purchase_intro_name_q:
      "Welchen Namen möchten Sie? Ihr Unternehmen, Ihr Projekt oder Ihr eigener Name.",
    domain_purchase_intro_name_ph:
      "Geben Sie einen Namen ein, z. B. hafenkaffee oder alexcarter",
    domain_purchase_intro_tld_q: "Haben Sie eine Lieblingsendung?",
    domain_purchase_intro_cta: "Verfügbare Domains anzeigen",
    domain_purchase_intro_skip: "Überspringen und suchen",
    domain_purchase_intro_replay: "Geführten Start erneut anzeigen",
    domain_purchase_intro_examples: "Oder mit einem Beispiel starten",
    domain_purchase_intro_tld_title: "Wählen Sie jetzt eine Endung",
    domain_purchase_intro_tld_sub:
      "Die Endung bestimmt den Preis und den Charakter Ihrer Adresse. Wenn Sie unsicher sind, lassen Sie Alle ausgewählt, um alles zu sehen, was passt.",
    domain_purchase_results_for: "Ergebnisse für {{name}}",
    domain_purchase_results_for_sub:
      "Wählen Sie eine Domain. Der Kauf dauert etwa eine Minute, und Ihre neue Adresse kann E-Mails empfangen, sobald Sie fertig sind.",
    domain_purchase_change_name: "Namen ändern",
    domain_purchase_purchased_desc:
      "Domains, die Sie über Aster kaufen, erscheinen hier und funktionieren automatisch als eigene Domains. Namen wählen, bezahlen und sofort loslegen.",
    domain_purchase_filter_price: "Maximaler Preis",
    domain_purchase_filter_price_any: "Beliebiger Preis",
    domain_purchase_more_suggestions: "Weitere Ideen generieren",
    domain_purchase_sort_by: "Sortieren nach",
    domain_purchase_results_heading: "Ergebnisse",
    domain_purchase_total_results: "{{count}} Ergebnisse insgesamt",
    domain_purchase_total_results_one: "{{count}} Ergebnis insgesamt",
    domain_purchase_save_percent: "{{percent}} % sparen",
    domain_purchase_cart: "Warenkorb",
    domain_purchase_add_to_cart_short: "In den Warenkorb",
    domain_purchase_cart_empty: "Dein Warenkorb ist leer",
    domain_purchase_cart_empty_hint:
      "Suche nach einem Namen und wähle In den Warenkorb.",
    domain_purchase_cart_first_year: "Summe für das erste Jahr",
    domain_purchase_nav_pricing: "Preise",
    domain_purchase_nav_connect: "Domain verbinden",
    domain_purchase_nav_search: "Nach einer Domain suchen",
    domain_purchase_pricing_filter: "Endungen filtern",
    domain_purchase_pricing_empty: "Keine Endung passt zu Ihrer Suche.",
    domain_purchase_sample_prices:
      "Beispielpreise für {{name}}. Suche nach deiner Domain, um ihren Preis zu sehen.",
    domain_transfer_in_support: "Support zum Domaintransfer kontaktieren",
    domain_transfer_in_subject: "Domain zu Aster übertragen",
    domain_purchase_prices_failed:
      "Die Preise wurden nicht geladen. Versuche es später erneut.",
    domain_purchase_withdrawal_notice:
      "Aster startet die Registrierung, sobald Sie bezahlen. Nach der Registrierung können Sie nicht mehr von der Bestellung zurücktreten und erhalten keine Rückerstattung.",
    domain_purchase_auto_renew_consent:
      "Sie ermächtigen Aster, Ihre Karte bei jeder Verlängerung jährlich mit {{price}} zu belasten. Sie können die automatische Verlängerung jederzeit unter Meine Domains ausschalten.",
    domain_purchase_cart_aria: "Warenkorb, {{count}} Domains",
    domain_purchase_cart_aria_one: "Warenkorb, {{count}} Domain",
    domain_purchase_add_to_cart: "{{domain}} zum Warenkorb hinzufügen",
    domain_purchase_remove_from_cart: "{{domain}} aus dem Warenkorb entfernen",
    domain_purchase_checkout: "Zur Kasse",
    domain_purchase_one_domain: "1 Domain",
    domain_purchase_n_domains: "{{count}} Domains",
    domain_purchase_cart_full: "Dein Warenkorb fasst bis zu {{count}} Domains.",
    domain_purchase_search_button: "Suchen",
    domain_purchase_popular_endings: "Beliebte Endungen",
    domain_purchase_pricing_heading: "Domainpreise",
    domain_purchase_col_ending: "Endung",
    domain_purchase_col_register: "Registrierung",
    domain_purchase_placeholder_tld: "Nach einer {{tld}}-Domain suchen",
    domain_purchase_order_summary: "Bestellübersicht",
    domain_purchase_summary_whois: "WHOIS-Datenschutz",
    domain_purchase_summary_dns: "Automatische DNS-Einrichtung",
    domain_purchase_summary_included: "Inbegriffen",
    domain_purchase_summary_not_available: "Nicht verfügbar",
    domain_purchase_total_today: "Heute fällig",
    domain_purchase_secure_checkout: "Sichere Zahlung über Stripe",
    domain_purchase_my_domains: "Meine Domains",
    domain_purchase_nav_group: "Domains",
    domain_purchase_nav_dns: "DNS-Verwaltung",
    domain_purchase_dns_desc:
      "Bearbeiten Sie die DNS-Einträge der Domains, die Sie über Aster gekauft haben.",
    domain_purchase_dns_empty_desc:
      "Wenn Sie eine Domain kaufen, können Sie ihre DNS-Einträge hier verwalten.",
    domain_purchase_settings_renewal_title: "Verlängerung",
    domain_purchase_settings_renewal_desc:
      "Wähle, welche Domains vor dem Ablauf automatisch verlängert werden.",
    domain_purchase_settings_addresses_title: "Adressen und Versand",
    domain_purchase_settings_addresses_desc:
      "Erstelle Adressen, richte eine Catch-all-Adresse ein und prüfe den DNS-Status in den Einstellungen.",
    domain_purchase_orders_error:
      "Deine Domains konnten nicht geladen werden. Versuche es erneut.",
    domain_purchase_hero_title: "Finden Sie eine Domain für Ihre E-Mail",
    domain_purchase_hero_title_accent: "Domain",
    domain_purchase_tld_kind_generic:
      "Allgemeine Endung. Jeder kann sie registrieren.",
    domain_purchase_tld_kind_https:
      "Allgemeine Endung. Websites darauf müssen HTTPS verwenden, E-Mail funktioniert wie gewohnt.",
    domain_purchase_tld_kind_country_open:
      "Ländercode für {{country}}, weltweit für alle offen.",
    domain_purchase_tld_kind_country_local:
      "Ländercode für {{country}}. Die Registry kann eine lokale Adresse oder Präsenz verlangen.",
    domain_purchase_tld_info_label: "Über .{{tld}}",
    domain_purchase_hero_sub:
      "Suchen Sie nach einem Namen, und Aster richtet die Domain für Ihre E-Mail ein.",
    domain_purchase_buy_action: "Kaufen",
    domain_purchase_buy_domain: "{{domain}} kaufen",
    domain_purchase_included_heading:
      "Alles, was in Ihrer Domain enthalten ist",
    domain_purchase_renew: "Verlängern",
    domain_purchase_manage: "Verwalten",
    domain_purchase_manage_description:
      "Prüfen Sie diese Registrierung und verlängern Sie sie, bevor sie abläuft.",
    domain_purchase_manage_status: "Status",
    domain_purchase_manage_status_active: "Aktiv",
    domain_purchase_manage_status_expiring: "Läuft bald ab",
    domain_purchase_manage_registered: "Registriert",
    domain_purchase_manage_expires: "Läuft ab",
    domain_purchase_manage_term: "Laufzeit",
    domain_purchase_manage_paid: "Bezahlt",
    domain_purchase_manage_auto_renew_note:
      "Diese Domain wird nicht automatisch verlängert. Um sie zu behalten, verlängern Sie sie vor dem Ablaufdatum.",
    domain_purchase_auto_renew_label: "Automatisch verlängern",
    domain_purchase_auto_renew_hint:
      "Aster belastet Ihre Karte einmal im Jahr und schickt Ihnen den Preis 15 Tage vor jeder Abbuchung per E-Mail. Sie können die automatische Verlängerung jederzeit unter Meine Domains ausschalten.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster belastet Ihre gespeicherte Karte 30 Tage vor dem Ablaufdatum und schickt Ihnen den Preis 15 Tage vorher per E-Mail.",
    domain_purchase_manage_auto_renew_error:
      "Die automatische Verlängerung konnte nicht geändert werden. Versuchen Sie es erneut.",
    domain_purchase_manage_dns: "DNS verwalten",
    domain_purchase_manage_support_note:
      "Wenden Sie sich bei Fragen zur Abrechnung oder zu einer Rückerstattung an den Support.",
    domain_purchase_manage_support_subject: "Hilfe zu {{domain}}",
    domain_manage_tab_registration: "Registrierung",
    domain_manage_summary_renews:
      "Aktiv bis {{date}}. Verlängert sich automatisch.",
    domain_manage_summary_expires:
      "Aktiv bis {{date}}. Verlängere sie vorher, um sie zu behalten.",
    domain_manage_summary_lapsed: "Abgelaufen am {{date}}.",
    domain_manage_dns_note:
      "Füge Einträge für deine Website, Bestätigungen und andere Dienste hinzu. Änderungen werden meist innerhalb einer Stunde wirksam.",
    domain_manage_dns_unavailable:
      "Aster hostet das DNS dieser Domain nicht. Verwalte ihre Einträge dort, wo du sie registriert hast.",
    domain_manage_open_mail_setup: "Mail-Einrichtung öffnen",
    domain_manage_renew_title: "Jetzt verlängern",
    domain_manage_renew_hint:
      "Bezahle die nächste Laufzeit jetzt, statt auf das Verlängerungsdatum zu warten.",
    domain_manage_details_title: "Details",
    domain_manage_renewal_title: "Verlängerung",
    domain_manage_help_title: "Transfer und Support",
    domain_manage_support_hint:
      "Schreib unserem Team zu Abrechnung, Transfers oder DNS für diese Domain.",
    domain_manage_back_to_list: "Zurück zu Meine Domains",
    domain_manage_missing_title: "Domain nicht gefunden",
    domain_manage_missing_desc:
      "Diese Domain gehört nicht zu deinem Konto oder konnte nicht geladen werden. Geh zurück zur Liste und versuche es erneut.",
    domain_manage_dns_unavailable_title: "DNS wird nicht hier verwaltet",
    domain_transfer_button: "Übertragen",
    domain_transfer_title: "Domain übertragen",
    domain_transfer_hint:
      "Übertrage diese Domain zu einem anderen Registrar. Der Support sendet den Transfercode an deinen Aster-Posteingang.",
    domain_transfer_message:
      "Um {{domain}} zu einem anderen Registrar zu übertragen, benötigen Sie einen Transfercode. Wenn Sie fortfahren, öffnet Aster eine E-Mail an den Support. Der Support bestätigt, dass die Anfrage von diesem Konto stammt, und sendet den Code dann an Ihren Aster-Posteingang. Transfers dauern in der Regel 5 bis 7 Tage, nachdem Sie sie beim neuen Registrar gestartet haben.",
    domain_transfer_locked_message:
      "Registrare erlauben keine Transfers innerhalb von {{count}} Tagen nach der Registrierung. Sie können ab {{date}} einen Transfer für {{domain}} anfordern.",
    domain_transfer_confirm: "An den Support schreiben",
    domain_transfer_email_subject: "Transferanfrage für {{domain}}",
    domain_transfer_email_body:
      "Ich möchte {{domain}} zu einem anderen Registrar übertragen. Senden Sie den Transfercode an diese Adresse.\n\nBestell-ID: {{order_id}}\nNeuer Registrar:",
    purchased_dns_title: "DNS-Einträge",
    purchased_dns_lock_frozen:
      "Die Bearbeitung ist für diese Domain pausiert. Wenden Sie sich für weitere Informationen an den Support.",
    purchased_dns_lock_payment:
      "Die Bearbeitung ist deaktiviert, weil die Zahlung für diese Domain rückgängig gemacht wurde.",
    purchased_dns_lock_lapsed:
      "Die Bearbeitung ist deaktiviert, weil diese Domain abgelaufen ist. Verlängern Sie sie, um Änderungen vorzunehmen.",
    purchased_dns_lock_suspended:
      "Die Bearbeitung ist deaktiviert, weil diese Domain gesperrt ist.",
    purchased_dns_lock_editing_off:
      "Sie können diese Einträge ansehen, aber die Bearbeitung ist derzeit nicht verfügbar.",
    purchased_dns_no_zone:
      "Aster verwaltet keine DNS-Einträge für diese Domain. Wenden Sie sich an den Support, um sie zu ändern.",
    purchased_dns_unlock_title: "Identität bestätigen",
    purchased_dns_add: "Eintrag hinzufügen",
    purchased_dns_add_title: "Eintrag hinzufügen",
    purchased_dns_edit_title: "Eintrag bearbeiten",
    purchased_dns_added: "Eintrag hinzugefügt",
    purchased_dns_updated: "Eintrag aktualisiert",
    purchased_dns_deleted: "Eintrag gelöscht",
    purchased_dns_delete_title: "Eintrag löschen?",
    purchased_dns_delete_message:
      "Der {{type}}-Eintrag für {{name}} wird kurz nach dem Löschen nicht mehr aufgelöst.",
    purchased_dns_edit_record: "{{type}}-Eintrag für {{name}} bearbeiten",
    purchased_dns_copy_record:
      "Wert des {{type}}-Eintrags für {{name}} kopieren",
    purchased_dns_mail_group_tip:
      "Aster verwaltet diese Einträge, damit Ihre E-Mail weiter funktioniert. Sie können sie nicht bearbeiten oder löschen.",
    purchased_dns_empty: "Sie haben noch keine Einträge hinzugefügt.",
    purchased_dns_limit_reached:
      "Diese Domain hat die maximale Anzahl von {{count}} Einträgen. Löschen Sie einen, um einen weiteren hinzuzufügen.",
    purchased_dns_col_type: "Typ",
    purchased_dns_col_name: "Name",
    purchased_dns_col_content: "Inhalt",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Aktionen",
    purchased_dns_host_hint:
      "Verwenden Sie @ für die Domain selbst oder geben Sie eine Subdomain wie www ein.",
    purchased_dns_field_ipv4: "IPv4-Adresse",
    purchased_dns_field_ipv6: "IPv6-Adresse",
    purchased_dns_field_target: "Ziel",
    purchased_dns_field_content: "Inhalt",
    purchased_dns_field_mail_server: "Mailserver",
    purchased_dns_field_caa_value: "Wert",
    purchased_dns_field_priority: "Priorität",
    purchased_dns_field_weight: "Gewichtung",
    purchased_dns_field_port: "Port",
    purchased_dns_field_flags: "Flags",
    purchased_dns_field_tag: "Tag",
    purchased_dns_ttl_one_hour: "1 Stunde",
    purchased_dns_ttl_hours: "{{count}} Stunden",
    purchased_dns_ttl_one_day: "1 Tag",
    purchased_dns_ttl_days: "{{count}} Tage",
    purchased_dns_error_required: "Füllen Sie dieses Feld aus.",
    purchased_dns_error_host:
      "Geben Sie einen gültigen Namen ein. Verwenden Sie Buchstaben, Ziffern, Bindestriche und Unterstriche, mit bis zu 63 Zeichen pro Label.",
    purchased_dns_error_protected_host:
      "Dieser Name ist für Aster Mail-Einträge reserviert.",
    purchased_dns_error_apex_mx:
      "Mail-Einträge für die Domain selbst werden von Aster verwaltet. Fügen Sie MX-Einträge stattdessen für eine Subdomain hinzu.",
    purchased_dns_error_apex_cname:
      "Ein CNAME-Eintrag kann nicht die Domain selbst verwenden. Verwenden Sie stattdessen einen A- oder AAAA-Eintrag.",
    purchased_dns_error_apex_spf:
      "Aster veröffentlicht bereits einen SPF-Eintrag für diese Domain, und eine Domain kann nur einen haben.",
    purchased_dns_error_value:
      "Prüfen Sie den Wert und versuchen Sie es erneut.",
    purchased_dns_error_ip: "Geben Sie eine gültige IP-Adresse ein.",
    purchased_dns_error_ipv4:
      "Geben Sie eine gültige IPv4-Adresse ein, z. B. 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Geben Sie eine gültige IPv6-Adresse ein, z. B. 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Geben Sie eine öffentliche IP-Adresse ein. Private, lokale und reservierte Adressen sind aus dem Internet nicht erreichbar.",
    purchased_dns_error_target:
      "Geben Sie einen gültigen Hostnamen ein, z. B. example.com.",
    purchased_dns_error_cname_self:
      "Ein CNAME-Eintrag kann nicht auf seinen eigenen Namen verweisen.",
    purchased_dns_error_cname_conflict:
      "Ein Name mit einem CNAME-Eintrag kann keine anderen Einträge haben. Entfernen Sie zuerst die anderen Einträge oder wählen Sie einen anderen Namen.",
    purchased_dns_error_txt_length:
      "TXT-Inhalte können bis zu 2.048 Zeichen enthalten.",
    purchased_dns_error_txt_chars:
      "TXT-Inhalte dürfen nur druckbare Standardzeichen enthalten, ohne Anführungszeichen oder umgekehrte Schrägstriche.",
    purchased_dns_error_ttl: "Wählen Sie eine TTL aus der Liste.",
    purchased_dns_error_priority:
      "Geben Sie eine Priorität von 0 bis 65535 ein.",
    purchased_dns_error_weight:
      "Geben Sie eine Gewichtung von 0 bis 65535 ein.",
    purchased_dns_error_port: "Geben Sie einen Port von 1 bis 65535 ein.",
    purchased_dns_error_srv_host:
      "Ein SRV-Name beginnt mit Dienst und Protokoll, z. B. _sip._tcp.",
    purchased_dns_error_caa_flags: "Wählen Sie 0 oder 128 für die Flags.",
    purchased_dns_error_caa_tag:
      "Wählen Sie issue, issuewild oder iodef als Tag.",
    purchased_dns_error_caa_value:
      "Geben Sie einen Wert mit bis zu 255 Zeichen ein, ohne Anführungszeichen oder umgekehrte Schrägstriche.",
    purchased_dns_error_duplicate: "Dieser Eintrag ist bereits vorhanden.",
    purchased_dns_error_too_many:
      "Diese Domain hat die maximale Anzahl an Einträgen. Löschen Sie einen, um einen weiteren hinzuzufügen.",
    purchased_dns_error_protected_record:
      "Aster verwaltet diesen Eintrag, daher können Sie ihn nicht ändern.",
    purchased_dns_error_type_change:
      "Der Typ eines Eintrags kann nicht geändert werden. Löschen Sie ihn und fügen Sie stattdessen einen neuen Eintrag hinzu.",
    purchased_dns_error_locked:
      "Die Bearbeitung ist für diese Domain deaktiviert.",
    purchased_dns_error_busy: "Der Registrar ist ausgelastet.",
    purchased_dns_error_not_found: "Dieser Eintrag existiert nicht mehr.",
    purchased_dns_error_rate_limited: "Sie nehmen zu schnell Änderungen vor.",
    purchased_dns_error_retry_in:
      "{{message}} Versuchen Sie es in {{count}} Sekunden erneut.",
    purchased_dns_error_retry_in_one:
      "{{message}} Versuchen Sie es in {{count}} Sekunde erneut.",
    purchased_dns_ttl_seconds: "{{count}} Sekunden",
    purchased_dns_filter_placeholder: "Einträge filtern",
    purchased_dns_filter_no_results: "Keine Einträge entsprechen Ihrem Filter.",
    purchased_dns_keep_editing: "Weiter bearbeiten",
    purchased_dns_error_unlock_failed:
      "Die Bearbeitung konnte nicht aktiviert werden. Versuchen Sie es erneut.",
    purchased_dns_error_generic:
      "Ihre Änderung konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    purchased_dns_load_failed:
      "DNS-Einträge konnten nicht geladen werden. Versuche es noch einmal.",
    purchased_dns_records_count: "{{count}} Einträge",
    purchased_dns_records_filtered: "{{shown}} von {{count}}",
    purchased_dns_records_count_one: "{{count}} Eintrag",
    purchased_dns_managed: "Von Aster Mail verwaltet",
    domain_purchase_exact_match: "Exakter Treffer",
    domain_purchase_included_with: "Inklusive:",
    domain_purchase_done_next: "Weitere Optionen",
    domain_purchase_done_eyebrow: "Kauf abgeschlossen",
    domain_purchase_done_renews: "Registriert bis {{date}}",
    domain_purchase_done_address_hint:
      "Senden und empfangen Sie E-Mails unter du@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Verbinden Sie Ihre Domain mit einer Website oder fügen Sie weitere Einträge hinzu.",
    domain_purchase_done_registration: "Registrierung anzeigen",
    domain_purchase_done_registration_hint:
      "Verlängerung, automatische Verlängerung und Transfer prüfen.",
    purchased_dns_unlock_description:
      "Bestätigen Sie Ihre Identität, um Änderungen an Ihren DNS-Einträgen zu speichern. Sie werden 15 Minuten lang nicht erneut gefragt.",
    domain_purchase_filter_all: "Alle",
    domain_purchase_filter_available: "Verfügbar",
    domain_purchase_filter_taken: "Vergeben",
    domain_purchase_sort_label: "Sortieren",
    domain_purchase_sort_relevance: "Relevanz",
    domain_purchase_sort_price_low: "Preis: aufsteigend",
    domain_purchase_sort_price_high: "Preis: absteigend",
    domain_purchase_sort_az: "Name: A bis Z",
    domain_purchase_sort_discount: "Größter Rabatt",
    domain_purchase_show_more: "Weitere Ergebnisse anzeigen",
    domain_purchase_results_count: "{{count}} Ergebnisse",
    domain_purchase_discount_tooltip:
      "Aktionspreis für das erste Jahr von unserem Registrar. Danach Verlängerung für {{price}} pro Jahr.",
    domain_purchase_purchased_info:
      "Hier finden Sie Domains, die Sie über Aster gekauft haben. Wir registrieren sie für Sie mit WHOIS Datenschutz, sofern die Registry das erlaubt, richten alle Mail DNS Einträge automatisch ein, und Sie können sofort Adressen darauf erstellen. Jede Domain wird nur mit Ihrer Zustimmung verlängert. Wenn Sie eine Domain später zu einem anderen Registrar umziehen möchten, übernimmt unser Support den Transfer. ICANN sperrt neue Registrierungen für die ersten 60 Tage.",
    domain_purchase_dont_have: "Keine eigene Domain? Kaufen Sie hier eine.",
    domain_purchase_sort_price: "Niedrigster Preis",
    domain_purchase_leave_title: "Aster Mail verlassen?",
    domain_purchase_leave_message:
      "Dieser Link öffnet {{host}} in einem neuen Tab.",
    domain_purchase_purchased_label: "Gekaufte Domains",
    domain_purchase_purchased_empty: "Noch keine gekauften Domains",
    domain_purchase_renewal_empty_desc:
      "Nach dem Kauf einer Domain können Sie hier die automatische Verlängerung aktivieren, damit sie nie abläuft.",
    domain_purchase_purchased_expires: "Läuft ab am {{date}}",
    domain_purchase_purchased_in_progress: "Wird eingerichtet...",
    domain_purchase_purchased_awaiting: "Zahlung ausstehend",
    domain_purchase_awaiting_note:
      "Wir haben Ihre Zahlung noch nicht erhalten. Schließen Sie den Bezahlvorgang ab, um Ihre Bestellung abzuschließen, oder schließen Sie dieses Fenster und zahlen Sie später unter Gekaufte Domains.",
    domain_purchase_done_warmup:
      "Es kann bis zu einer Stunde dauern, bis sich das DNS Ihrer Domain im Internet verbreitet, und große E-Mail-Anbieter behandeln neue Domains anfangs vorsichtig. Die Zustellbarkeit verbessert sich, je mehr Verlauf Ihre Domain aufbaut.",
    domain_purchase_create_first_address: "Erste Adresse erstellen",
    domain_purchase_progress_note:
      "Wir bereiten {{domain}} vor. Das dauert in der Regel etwa eine Minute.",
    domain_purchase_complete_cta: "Kauf abschließen",
    domain_purchase_open_checkout: "Kasse erneut öffnen",
    domain_purchase_cancel_payment_title: "Diese Zahlung abbrechen?",
    domain_purchase_cancel_payment_message:
      "Möchten Sie diese Zahlung für die eigene Domain wirklich abbrechen?",
    domain_purchase_cancel_payment_confirm: "Zahlung abbrechen",
    domain_purchase_cancel_payment_keep: "Zahlung behalten",
    domain_purchase_purchased_lapsed: "Abgelaufen - erneut kaufen",
    domain_purchase_error_paused:
      "Domain-Käufe sind für ein paar Minuten pausiert. Versuchen Sie es gleich noch einmal.",
    domain_purchase_error_not_allowed:
      "Diese Domain ist derzeit für Ihr Konto nicht verfügbar. Wählen Sie einen anderen Namen oder wenden Sie sich an den Support.",
    domain_purchase_order_expired:
      "Diese Bestellung ist abgelaufen, bevor sie bezahlt wurde. Starten Sie einen neuen Kauf, um die Domain zu erhalten.",
    domain_purchase_order_lapsed:
      "Diese Domain hat ihr Ablaufdatum erreicht und ist nicht mehr aktiv. Kaufen Sie sie erneut, um sie zurückzuholen.",
    domain_purchase_terms_notice:
      "Aster registriert die Domain in Ihrem Auftrag über unseren Registrar-Partner, und der Verlängerungspreis wird Ihnen immer vor der Zahlung angezeigt. Sollten Sie eine Domain einmal auslaufen lassen, kann der Registrar für die Wiederherstellung eine Gebühr erheben.",
    domain_purchase_terms_aster: "Aster Nutzungsbedingungen",
    domain_purchase_terms_registrar: "NameSilo Geschäftsbedingungen",
    domain_purchase_terms_icann:
      "ICANN-Rechte und -Pflichten für Domaininhaber",
    domain_purchase_detail_privacy_title: "Standardmäßig privat",
    domain_purchase_detail_public_whois_title: "Öffentlicher WHOIS-Eintrag",
    domain_purchase_whois_public_notice:
      "Die Registry für .{{tld}} erlaubt keinen WHOIS-Datenschutz. Aster registriert die Domain mit den Kontaktdaten des Unternehmens, sodass Ihre persönlichen Daten nicht veröffentlicht werden.",
    domain_purchase_detail_setup_title: "Null Einrichtung",
    domain_purchase_detail_instant_title: "In Sekunden bereit",
    domain_purchase_detail_ownership_title: "Gehört Ihnen",
    domain_promo_cta: "Domain verknüpfen",
    verification_failed_retry:
      "Überprüfung fehlgeschlagen. Versuchen Sie es erneut.",
    set_host_root:
      "Setzen Sie den Host auf @. Geben Sie nicht Ihren Domainnamen ein, da Ihr Anbieter ihn automatisch hinzufügt.",
    import_existing_mail: "Vorhandene E-Mails importieren",
    import_existing_mail_off:
      "Nur E-Mails, die nach dem Hinzufügen des Kontos eintreffen, werden übernommen.",
    import_existing_mail_on:
      "E-Mails, die bereits im Konto sind, werden ebenfalls importiert.",
    allow_sender: "Absender erlauben",
    sender_added_to_allowlist: "Absender zur Erlaubnisliste hinzugefügt",
    vacation_reply_edit: "Abwesenheitsantwort bearbeiten",
    vacation_reply_setup: "Abwesenheitsantwort einrichten",
    show_badges_in_signature: "Abzeichen in E-Mails anzeigen",
    show_badges_in_signature_description:
      "Zeigen Sie Ihre Abzeichen im Signaturbereich ausgehender E-Mails an.",
    signature_off_description:
      "Signaturen werden Ihren E-Mails nicht hinzugefügt.",
    signature_content_placeholder:
      "Mit freundlichen Grüßen,\nIhr Name\nihre@email.com",
    signature_name_required: "Geben Sie einen Namen für diese Signatur ein.",
    signature_content_required: "Fügen Sie Inhalt für diese Signatur hinzu.",
    signature_image_too_large:
      "Dieses Bild ist zu groß für Ihre Signatur. Wählen Sie ein kleineres Bild.",
    signature_too_large:
      "Ihre Signatur ist zu groß zum Speichern. Entfernen Sie ein Bild oder kürzen Sie den Text.",
    signature_image_invalid:
      "Es können nur PNG-, JPEG-, GIF- und WebP-Bilder hinzugefügt werden.",
    signature_image_failed:
      "Dieses Bild konnte nicht hinzugefügt werden. Versuchen Sie es mit einer anderen Datei.",
    signature_divider_limit:
      "Eine Signatur kann bis zu {{count}} Trennlinien enthalten.",
    plain_text_hint:
      "Nur Klartext. Verwenden Sie Zeilenumbrüche zur Formatierung.",
    spam_filtering_description:
      "Konfigurieren Sie, wie Spam erkannt und verwaltet wird.",
    spam_delete_hint:
      "Spam-E-Mails, die älter als dieser Zeitraum sind, werden dauerhaft gelöscht",
    import_how_it_works: "So funktioniert es",
    regroup_conversations_title: "Konversationen",
    regroup_conversations_label: "Importierte Konversationen neu gruppieren",
    regroup_conversations_description:
      "Wenn Antworten aus importierten E-Mails als einzelne Nachrichten erscheinen, prüft Aster Ihre E-Mails erneut und ordnet jede Antwort ihrer Konversation zu.",
    regroup_conversations_button: "Neu gruppieren",
    regroup_conversations_done:
      "Ihre Konversationen sind auf dem neuesten Stand.",
    regroup_conversations_failed:
      "Ihre Konversationen konnten nicht neu gruppiert werden. Versuchen Sie es gleich noch einmal.",
    import_oauth_title: "Konto verbinden",
    import_oauth_description:
      "Verbinden Sie ein Konto, um alle E-Mails daraus zu importieren, einschließlich archivierter und gesendeter Nachrichten sowie Labels. Gmail wird mit einem App-Passwort verbunden, Outlook über Ihre Kontoanmeldung. Bei großen Postfächern kann der Import einige Tage dauern.",
    import_labels_title: "Nachrichten mit mehreren Labels",
    import_labels_description:
      "Wenn Ihr anderes Konto Labels verwendet, kann eine Nachricht mehrere haben. Aster legt jede Nachricht in einem Ordner ab und fügt für jedes ihrer Labels ein Aster-Label hinzu, damit Sie sie unter jedem ihrer Labels finden.",
    import_manual_title: "Manueller Import",
    import_manual_step_1:
      "Exportieren Sie Ihre E-Mails von Ihrem aktuellen Anbieter als MBOX-, EML- oder PST-Dateien",
    import_manual_step_2:
      "Für Gmail verwenden Sie Google Takeout. Für Outlook exportieren Sie als PST oder MBOX",
    import_manual_step_3:
      'Wählen Sie oben Ihren Anbieter und klicken Sie auf "Manuell", um Ihre Dateien hochzuladen',
    import_manual_step_4:
      "Ihre E-Mails werden auf Ihrem Gerät verschlüsselt, bevor sie gespeichert werden",
    import_oauth_button: "OAuth",
    import_manual_button: "Manuell",
    import_oauth_coming_soon: "Demnächst verfügbar",
    connected_accounts_title: "Verbundene Konten",
    connected_accounts_fallback_name: "Verbundenes Konto",
    connected_accounts_none: "Keine verbundenen Konten",
    connected_accounts_last_sync: "Letzte Synchronisierung: {{ time }}",
    connected_accounts_never_synced: "Noch nie synchronisiert",
    connected_accounts_emails: "{{ count }} E-Mails",
    connected_accounts_emails_one: "{{ count }} E-Mail",
    connected_accounts_syncing: "Synchronisierung...",
    connected_accounts_sync_now: "Jetzt synchronisieren",
    connected_accounts_disconnect: "Trennen",
    connected_accounts_error:
      "Dieses verknüpfte Konto hat Probleme beim Synchronisieren. Aster Mail versucht es automatisch erneut.",
    connected_accounts_app_password_needed:
      "Anmeldung fehlgeschlagen. Dieses Konto benötigt ein App-Passwort, nicht Ihr normales Passwort.",
    connected_accounts_password_reauth_needed:
      "Anmeldung fehlgeschlagen. Bearbeiten Sie das Konto, um das Passwort zu aktualisieren.",
    connected_accounts_reauth_needed:
      "Um weiter zu synchronisieren, klicken Sie auf Erneut verbinden und melden Sie sich erneut an.",
    connected_accounts_reconnect: "Erneut verbinden",
    connected_accounts_enabled: "Aktiviert",
    connected_accounts_disabled: "Deaktiviert",
    oauth_import_success: "{{ provider }}-Konto verbunden",
    oauth_import_error:
      "Ihr Konto konnte nicht verbunden werden: {{reason}}. Versuchen Sie es erneut oder wählen Sie einen anderen Anbieter.",
    oauth_import_loading: "Verbindung zu {{ provider }} wird hergestellt...",
    and_logic_hint:
      "Mehrere Bedingungen verwenden UND-Logik, d.h. alle müssen zutreffen",
    feature_locked:
      "Dies gehört zum {{plan}}-Tarif. Führen Sie ein Upgrade durch, um es zu aktivieren.",
    available_on_plan: "Verfügbar ab {{plan}} und höher",
    vacation_reply_locked:
      "Mit Abwesenheitsantworten können Sie automatische Antworten senden, wenn Sie nicht da sind",
    catch_all_locked:
      "Catch-All empfängt E-Mails, die an beliebige Adressen Ihrer Domain gesendet werden",
    auto_forward_locked:
      "Eingehende E-Mails automatisch an eine andere Adresse weiterleiten",
    subscription_manager_locked:
      "Newsletter-Abonnements verwalten und Massenabmeldungen durchführen",
    quiet_hours_locked:
      "Schalte Benachrichtigungen zu den Zeiten stumm, die du wählst.",
    folder_lock_locked:
      "Sensible Ordner mit einem zusätzlichen Passwort schützen",
    key_rotation_locked:
      "Benutzerdefinierte Intervalle für die automatische Rotation von Verschlüsselungsschlüsseln festlegen",
    receipt_tracking_locked:
      "Kaufdetails aus Quittungs-E-Mails automatisch extrahieren",
    carddav_locked: "Kontakte von CardDAV-kompatiblen Diensten importieren",
    contact_merge_locked: "Doppelte Kontakte zusammenführen",
    encrypted_export_locked:
      "Exportieren Sie Ihre Daten mit Ende-zu-Ende-Verschlüsselung",
    mail_section: "E-Mail",
    about: "Über",
    scan_qr_code_description:
      "Scannen Sie den QR-Code mit Ihrer bevorzugten Authenticator-App",
    cant_scan_enter_manually:
      "Können Sie nicht scannen? Geben Sie diesen Code manuell ein:",
    save_backup_codes_description:
      "Speichern Sie diese Backup-Codes an einem sicheren Ort. Sie können sie verwenden, um auf Ihr Konto zuzugreifen, wenn Sie Ihr Authenticator-Gerät verlieren.",
    two_factor_other_devices_signed_out:
      "Aster hat Sie auf Ihren anderen Geräten abgemeldet. Um sie wieder zu nutzen, melden Sie sich an und geben Sie einen Code aus Ihrer Authenticator-App ein.",
    copy_all_codes: "Alle Codes kopieren",
    backup_codes: "Backup-Codes",
    regenerate_backup_codes: "Backup-Codes neu erstellen",
    regenerate_backup_codes_description:
      "Ersetzt Ihre verbleibenden Codes durch 10 neue Einmal-Backup-Codes.",
    backup_codes_regenerated: "Neue Backup-Codes erstellt",
    authenticator_or_backup_code: "Authenticator- oder Backup-Code",
    disable_2fa_code_hint:
      "Geben Sie einen 6-stelligen Authenticator-Code ein oder einen Ihrer Backup-Codes, falls Sie Ihren Authenticator nicht mehr haben.",
    no_subscriptions_found: "Keine Abonnements gefunden",
    all_clear: "Alles erledigt",
    scanning: "Wird gescannt...",
    unsubscribing: "Wird abgemeldet...",
    could_not_unsubscribe: "{{ count }} konnten nicht abgemeldet werden",
    some_messages_not_archived: "Einige Nachrichten wurden nicht archiviert",
    opened_in_browser:
      "{{ count }} archiviert - manuelle Bestätigung kann erforderlich sein",
    senders_unsubscribed: "{{ count }} Absender abgemeldet",
    senders_unsubscribed_one: "{{ count }} Absender abgemeldet",
    bulk_unsubscribe: "Massenabmeldung",
    rotate_keys: "Schlüssel rotieren",
    key_rotation_prune_warning:
      "Bei dieser Rotation werden Ihre {{count}} ältesten Schlüssel entfernt. E-Mails, die nur mit diesen Schlüsseln verschlüsselt sind, können Sie danach nicht mehr öffnen. Dies kann nicht rückgängig gemacht werden.",
    key_rotation_prune_warning_one:
      "Bei dieser Rotation wird Ihr ältester Schlüssel entfernt. E-Mails, die nur mit diesem Schlüssel verschlüsselt sind, können Sie danach nicht mehr öffnen. Dies kann nicht rückgängig gemacht werden.",
    key_rotation_history_kept:
      "Ihr Konto behält Ihre bisherigen Schlüssel, sodass Ihre vorhandenen E-Mails lesbar bleiben.",
    rotating: "Wird rotiert...",
    rotate_keys_description_required:
      "Ihre Verschlüsselungsschlüssel müssen rotiert werden. Geben Sie Ihr Passwort ein, um neue Schlüssel zu generieren.",
    rotate_keys_description_manual:
      "Geben Sie Ihr Passwort ein, um Ihre Verschlüsselungsschlüssel zu rotieren.",
    current_key_age: "Aktuelles Schlüsselalter",
    encryption_keys_updated:
      "Ihre Verschlüsselungsschlüssel wurden aktualisiert",
    keys_rotated_successfully: "Schlüssel rotiert",
    forward_secrecy_protection: "Forward-Secrecy-Schutz",
    key_rotation_required: "Schlüsselrotation erforderlich",
    rotate_encryption_keys: "Verschlüsselungsschlüssel rotieren",
    add_security_key: "Sicherheitsschlüssel hinzufügen",
    addon_limit_one_active:
      "Sie haben bereits ein aktives Speicher-Add-on. Kündigen Sie es, bevor Sie ein neues erwerben.",
    alias_local_part_placeholder: "mein-alias",
    allowlist_tab: "Zulassungsliste",
    attachments_suffix: "Anhänge",
    auto_delete_spam_description:
      "Spam-E-Mails, die älter als dieser Zeitraum sind, werden dauerhaft gelöscht.",
    auto_forward_tab_label: "Automatische Weiterleitung",
    billing_postal: "Postleitzahl",
    billing_postal_placeholder: "12345",
    trusted_image_domains_label: "Vertrauenswürdige Bilddomains",
    trusted_image_domains_description:
      "Bilder werden in verifizierten E-Mails von diesen Domains automatisch geladen.",
    trusted_image_domains_empty:
      "Du vertraust noch keiner Domain. Öffne eine E-Mail mit ausgeblendeten Bildern, um eine hinzuzufügen.",
    trusted_image_domains_full:
      "Du kannst bis zu {{max}} Domains vertrauen. Entferne eine in den Einstellungen, um eine weitere hinzuzufügen.",
    trusted_image_domains_remove: "{{domain}} entfernen",
    block_remote_css_description:
      "Verhindern, dass E-Mails Stylesheets von externen Servern laden",
    block_remote_css_label: "Externes CSS blockieren",
    strip_exif_on_compose_label: "Bildmetadaten entfernen",
    strip_exif_on_compose_description:
      "EXIF- und andere Metadaten aus Bildern entfernen, bevor sie gesendet werden, um Ihren Standort und Geräteinformationen zu schützen",
    error_reports_title: "Fehlerberichte",
    send_error_reports_label: "Fehlerberichte senden",
    send_error_reports_description:
      "Wenn etwas fehlschlägt, sendet Aster Mail einen kurzen Bericht mit einem Fehlercode, dem Namen der Funktion, dem Bereich der App, in dem Sie waren, der App-Version und Ihrer Plattform. Berichte enthalten nie Ihre Nachrichten, Kontakte, E-Mail-Adressen oder Passwörter.",
    account_protection_title: "Kontoschutz",
    account_protection_weak: "Schwach",
    account_protection_fair: "Ausreichend",
    account_protection_partial: "Teilweise",
    account_protection_strong: "Stark",
    account_protection_hint_weak:
      "Ihr Konto ist gefährdet. Aktivieren Sie jetzt weitere Schutzoptionen.",
    account_protection_hint_fair: "Ihr Konto benötigt mehr Schutz.",
    account_protection_hint_partial:
      "Aktivieren Sie mehr Optionen für stärkeren Schutz.",
    account_protection_hint_strong: "Ihr Konto ist gut geschützt.",
    account_security_percent_title:
      "Ihre Kontosicherheit liegt bei {{percent}}%",
    account_security_review_subtitle:
      "Überprüfen Sie regelmäßig Ihre Sicherheitseinstellungen und aktualisieren Sie Ihr Passwort.",
    account_security_dismiss: "Verwerfen",
    account_security_review_cta: "Sicherheit prüfen",
    account_security_dont_show_again: "Nicht mehr anzeigen",
    account_security_hide_title: "Sicherheitswert ausblenden?",
    account_security_hide_message:
      "Der Sicherheitswert wird in deinen Sicherheitseinstellungen nicht mehr angezeigt.",
    protection_breakdown_title: "Schutzübersicht",
    protection_turned_on: "{{name}} ist aktiviert.",
    security_center_recommended: "Empfohlene Aktionen",
    security_center_protected: "Geschützt",
    security_center_all_clear: "Alle Schutzfunktionen sind aktiviert.",
    security_center_met_of_total:
      "{{met}} von {{total}} Schutzfunktionen aktiv",
    security_center_account: "Ihr Konto",
    security_center_protection_score: "Schutzbewertung",
    security_center_encryption_title: "Ende-zu-Ende-Verschlüsselung",
    security_center_encryption_detail:
      "Ihre E-Mails, Kontakte und Dateien werden auf Ihrem Gerät verschlüsselt, bevor sie Aster erreichen.",
    security_center_identity_key: "Identitätsschlüssel",
    criterion_two_factor: "Zwei-Faktor-Authentifizierung",
    criterion_recovery_email: "Verifizierte Wiederherstellungs-E-Mail",
    criterion_auto_lock: "Automatische Sperre",
    criterion_login_alerts: "Anmeldewarnungen",
    criterion_forward_secrecy: "Forward Secrecy",
    action_recommended: "Aktion empfohlen",
    two_step_verification_enabled_description:
      "Ihr Konto erfordert zusätzlich zum Passwort einen Bestätigungscode.",
    two_step_verification_security_key_description:
      "Aktiviert mit einem Sicherheitsschlüssel oder Passkey. Sie bestätigen jede Anmeldung zusätzlich zum Passwort mit Ihrem Schlüssel.",
    two_step_verification_both_description:
      "Aktiviert mit einer Authentifizierungs-App und einem Sicherheitsschlüssel. Sie bestätigen jede Anmeldung zusätzlich zum Passwort mit einem Code oder Ihrem Schlüssel.",
    two_step_verification_recommendation:
      "Aktivieren Sie die zweistufige Verifizierung, damit Ihr Konto auch bei gestohlenem Passwort sicher bleibt.",
    no_passkeys_recommendation:
      "Fügen Sie einen Passkey hinzu, um sich schneller und sicherer mit Biometrie oder PIN Ihres Geräts anzumelden.",
    password_weak_recommendation:
      "Ihr Passwort könnte stärker sein. Erwägen Sie, es durch ein längeres und einzigartigeres zu ersetzen.",
    login_alerts_off_recommendation:
      "Aktivieren Sie Anmeldebenachrichtigungen, um informiert zu werden, wenn sich ein neues Gerät bei Ihrem Konto anmeldet.",
    block_remote_fonts_description:
      "Verhindern, dass E-Mails Schriftarten von externen Servern laden",
    block_remote_fonts_label: "Externe Schriftarten blockieren",
    block_remote_images_description:
      "Verhindern, dass E-Mails Bilder von externen Servern laden",
    block_remote_images_label: "Externe Bilder blockieren",
    block_spy_pixels: "Spionage-Pixel blockieren",
    block_spy_pixels_description:
      "Unsichtbare Tracking-Pixel blockieren, die Absender benachrichtigen, wenn Sie eine E-Mail öffnen",
    block_tracking_links: "Tracking-Links bereinigen",
    block_tracking_links_description:
      "Tracking-Parameter aus Links in E-Mails entfernen",
    blocked_tab: "Blockiert",
    browser_on_os: "{{ browser }} auf {{ os }}",
    card_cvc: "Sicherheitscode",
    card_expiry: "Ablaufdatum",
    card_number: "Kartennummer",
    cardholder_name: "Name auf der Karte",
    cardholder_name_placeholder: "Vollständiger Name",
    cashapp_redirect_notice:
      "Sie werden zu Cash App weitergeleitet, um diese Zahlung zu genehmigen. Kehren Sie nach der Genehmigung hierher zurück, um abzuschließen.",
    catch_all_disabled: "Catch-All ausgeschaltet",
    catch_all_enabled_toast: "Catch-All eingeschaltet",
    checkout_billing_email: "Rechnungs-E-Mail",
    checkout_billing_postal: "Postleitzahl",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "Ablaufdatum",
    checkout_card_number: "Kartennummer",
    checkout_cardholder_name: "Karteninhaber",
    checkout_iban: "IBAN",
    checkout_method_card: "Karte",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Krypto",
    checkout_method_sepa: "SEPA",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_pay_now: "Jetzt bezahlen",
    composing_and_replies: "Verfassen & Antworten",
    confirm_remove_key: "Diesen Sicherheitsschlüssel entfernen?",
    connect_modal_description:
      "Melden Sie sich bei {{ provider }} an, um Ihre E-Mails in Aster zu importieren. Die Server von Aster laden Ihre Nachrichten von {{ provider }} herunter und verschlüsseln sie, bevor sie gespeichert werden.",
    connect_modal_privacy_note:
      "Aster fordert nur den E-Mail-Zugriff an, der für den Import Ihres Posteingangs nötig ist, und durchsucht oder verkauft Ihre Nachrichten nie.",
    connect_modal_title: "{{ provider }} mit Aster verbinden",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Mit Google anmelden",
    connect_sign_in_microsoft: "Mit Microsoft anmelden",
    connect_sign_in_yahoo: "Mit Yahoo anmelden",
    connected_accounts_no_new_emails: "Keine neuen E-Mails zum Synchronisieren",
    "connection.tor_warning":
      "Aller Datenverkehr wird über das Tor-Netzwerk geleitet. Langsamere Leistung ist zu erwarten.",
    conversation_order: "Unterhaltungsreihenfolge",
    conversation_order_description:
      "Reihenfolge der Nachrichten in einem Unterhaltungs-Thread",
    credit_task_earned: "Erhalten",
    credit_task_ios_hint_coming: "Demnächst verfügbar",
    credit_task_ios_title: "Aster-App für iOS herunterladen",
    credit_task_refer_cta: "Einladen",
    credit_task_refer_hint:
      "Verdienen Sie einen Prozentsatz jeder Zahlung Ihres Freundes, sobald dieser abonniert.",
    credit_task_refer_title: "Einen Freund zu Aster einladen",
    credit_type_install_android: "Android-Installation",
    credit_type_install_desktop: "Desktop-Installation",
    credit_type_install_ios: "iOS-Installation",
    credit_type_refunded: "Erstattet",
    credit_type_spent: "Ausgegeben",
    credit_type_clawback: "Rückforderung",
    credit_type_admin_removal: "Entfernung",
    credit_type_crypto_overpayment: "Überzahlung",
    credit_type_crypto_overpayment_reversal: "Überzahlungsstorno",
    credit_type_prepaid_switch_residual: "Tarifwechsel",
    credit_type_prepaid_switch_residual_reversal:
      "Stornierung des Tarifwechsels",
    credits_balance_label: "Verfügbares Guthaben",
    credits_balance_note:
      "Guthaben wird automatisch auf Käufe und Verlängerungen bei kostenpflichtigen Tarifen angewendet.",
    credits_shop_plans: "Tarife ansehen",
    credits_subtitle:
      "Verdienen Sie Aster-Guthaben durch das Abschließen verschiedener Aufgaben.",
    credits_title: "Guthaben",
    crypto_cancelled_toast: "Krypto-Zahlung abgebrochen.",
    crypto_modal_confirm: "Weiter zur Zahlung",
    crypto_price_unavailable:
      "Für diesen Tarif ist kein Krypto-Preis verfügbar. Wenden Sie sich an den Support.",
    crypto_charged_in_usd: "Abrechnung in USD.",
    crypto_native_continue: "Weiter",
    crypto_native_choose_method: "Zahlungsart wählen",
    crypto_native_loading_coins: "Zahlungsoptionen werden geladen ...",
    crypto_native_on_chain: "auf {{chain}}",
    crypto_native_recommended: "Empfohlen",
    crypto_native_resume_selected: "Ausgewählt",
    crypto_native_status_underpaid: "Teilweise bezahlt",
    crypto_native_what_happens: "Zahlungsfortschritt",
    crypto_native_stripe_option: "Mit Stablecoin bezahlen",
    crypto_native_stripe_desc:
      "USDC und andere Stablecoins über unseren Zahlungsdienstleister",
    crypto_native_too_many_open:
      "Sie haben zu viele offene Krypto-Rechnungen. Schließen Sie zuerst eine ab oder brechen Sie sie ab.",
    crypto_native_daily_limit:
      "Sie haben heute zu viele Krypto-Rechnungen erstellt. Versuchen Sie es später erneut.",
    crypto_native_invoice_title: "Mit {{coin}} bezahlen",
    crypto_native_awaiting_body:
      "Senden Sie den exakten Betrag an die Adresse unten. Diese Seite wird automatisch aktualisiert.",
    crypto_native_received_title: "Zahlung erhalten",
    crypto_native_received_body:
      "Der vollständige Betrag ist eingegangen und wird verarbeitet. Eine weitere Zahlung ist nicht nötig.",
    crypto_native_send_exactly: "Senden Sie exakt",
    crypto_native_send_remaining: "Senden Sie den Restbetrag",
    crypto_native_to_address: "An diese Adresse",
    crypto_native_open_wallet: "In Wallet öffnen",
    crypto_native_status_processing: "Wird verarbeitet",
    crypto_native_hint_processing:
      "Diese Zahlung wird verarbeitet. Die Seite aktualisiert sich von selbst, Sie müssen nichts tun.",
    crypto_native_copy_invoice_ref: "Rechnungsreferenz kopieren",
    crypto_native_no_wallet_handler:
      "Keine Wallet-App geöffnet. Kopieren Sie die Adresse und fügen Sie sie stattdessen in Ihre Wallet ein.",
    crypto_native_copied: "In die Zwischenablage kopiert",
    crypto_native_network_warning:
      "Senden Sie ausschließlich {{coin}} über das {{chain}}-Netzwerk. Das Senden eines anderen Assets oder die Nutzung eines anderen Netzwerks führt zum Verlust der Gelder.",
    crypto_native_usd_value_label: "Fälliger Betrag",
    crypto_native_usd_total_label: "Rechnungsbetrag",
    crypto_native_rate_locked:
      "Ihr Kurs ist bis zum Ablauf dieser Rechnung festgeschrieben.",
    crypto_native_expires_in: "Läuft ab in {{time}}",
    crypto_native_status_awaiting: "Warten auf Zahlung",
    crypto_native_status_detected: "Zahlung erkannt",
    crypto_native_status_confirming:
      "Wird bestätigt ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Wird bestätigt",
    crypto_native_status_credited: "Zahlung erhalten",
    crypto_native_underpaid_body:
      "Wir haben {{received}} von {{expected}} {{coin}} erhalten. Senden Sie die restlichen {{remaining}} {{coin}} an dieselbe Adresse, um diese Rechnung abzuschließen.",
    crypto_native_manual_review: "In Prüfung",
    crypto_native_manual_review_body:
      "Ihre Zahlung muss manuell geprüft werden. Wir schreiben Ihrem Konto den Betrag in Kürze gut.",
    crypto_native_transaction: "Transaktion",
    crypto_native_refund_notice:
      "Wenn Sie mehr als den fälligen Betrag senden, geht der Mehrbetrag als US-Dollar auf Ihr Aster-Kontoguthaben.",
    crypto_native_cancel_invoice: "Diese Rechnung stornieren",
    crypto_native_cancel_failed:
      "Diese Rechnung konnte nicht storniert werden. Versuchen Sie es erneut.",
    crypto_native_cancel_has_payment:
      "Für diese Rechnung ist bereits eine Zahlung eingegangen, sie kann daher nicht mehr storniert werden.",
    crypto_native_paid_title: "Zahlung abgeschlossen",
    crypto_native_paid_body: "Ihr Tarif ist jetzt aktiv. Vielen Dank.",
    crypto_native_paid_body_addon:
      "Ihr Speicher-Add-on ist jetzt aktiv. Vielen Dank.",
    crypto_native_go_to_inbox: "Zum Posteingang",
    crypto_native_view_billing: "Zurück zur Abrechnung",
    crypto_native_invoice_cancelled: "Rechnung storniert",
    crypto_native_expired_title: "Diese Rechnung ist abgelaufen",
    crypto_native_expired_body:
      "Kurse ändern sich, daher ist dieses Zahlungsfenster geschlossen. Starten Sie eine neue Zahlung, um fortzufahren.",
    crypto_native_cancelled_body:
      "Diese Zahlung wurde abgebrochen. Es wurde nichts berechnet. Sie können jederzeit eine neue Zahlung starten.",
    crypto_native_start_new_payment: "Neue Zahlung starten",
    crypto_native_check_now: "Jetzt prüfen",
    crypto_native_checking: "Wird geprüft",
    crypto_native_check_no_change:
      "Wir haben Ihre Zahlung noch nicht gesehen, beobachten aber weiter.",
    crypto_native_check_updated: "Zahlungsstatus aktualisiert: {{status}}",
    crypto_native_check_failed:
      "Das Netzwerk war nicht erreichbar. Ihre Zahlung ist davon nicht betroffen. Versuchen Sie es in einem Moment erneut.",
    crypto_native_last_checked: "Zuletzt geprüft um {{time}}",
    crypto_native_copy_amount: "Betrag kopieren",
    crypto_native_copy_address: "Adresse kopieren",
    crypto_native_verify_address:
      "Vergleichen Sie die Adresse auf dem Bildschirm Ihrer Wallet vor dem Senden mit der hier angezeigten. Nur diese Adresse wird für Ihre Bestellung überwacht.",
    crypto_native_fee_headroom:
      "Wenn Ihre Wallet die Netzwerkgebühr vom eingegebenen Betrag abzieht, geben Sie etwas mehr an, damit der volle Betrag ankommt.",
    crypto_native_network_only:
      "Senden Sie nur {{coin}} über das {{chain}}-Netzwerk",
    crypto_native_tip_unrecoverable:
      "Über ein anderes Netzwerk gesendete Gelder können nicht wiederhergestellt werden.",
    crypto_native_tip_check_address:
      "Prüfen Sie die Adresse in Ihrer Wallet, bevor Sie senden.",
    crypto_native_tip_fee:
      "Wenn Ihre Wallet die Gebühr vom Betrag abzieht, senden Sie etwas mehr.",
    crypto_native_expired_do_not_send:
      "Senden Sie nichts an die Adresse dieser Rechnung. Jetzt gesendete Gelder müssen manuell geprüft werden, bevor sie gutgeschrieben werden können.",
    crypto_native_not_found: "Wir konnten diese Rechnung nicht finden",
    crypto_native_unavailable: "Zahlung konnte nicht geladen werden",
    crypto_native_unavailable_body:
      "Der Server war nicht erreichbar. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut. Ihre Zahlung ist davon nicht betroffen.",
    crypto_native_pending_banner: "Sie haben eine laufende Krypto-Zahlung",
    crypto_native_pending_banner_action: "Zahlung fortsetzen",
    crypto_native_pending_banner_multi:
      "Sie haben {{count}} laufende Krypto-Zahlungen",
    crypto_native_back_hint:
      "Diese Rechnung ist noch offen. Sie können sie jederzeit unter Abrechnung fortsetzen.",
    crypto_native_scan_hint: "Mit Ihrer Wallet-App scannen",
    crypto_native_scan_hint_address_only:
      "Mit Ihrer Wallet-App scannen, dann {{amount}} manuell eingeben",
    crypto_native_network_label: "Netzwerk",
    crypto_native_confirmations_label: "Bestätigungen",
    crypto_native_confirmations_value: "{{current}} von {{required}}",
    crypto_native_received_label: "Bisher erhalten",
    crypto_native_invoice_ref_label: "Rechnung",
    crypto_native_paying_with_label: "Zahlung mit",
    crypto_native_cancel_confirm_title: "Diese Rechnung stornieren?",
    crypto_native_cancel_confirm_body:
      "Die Zahlungsadresse wird nicht mehr überwacht. Senden Sie nach dem Stornieren keine Gelder mehr an sie. Sie können jederzeit eine neue Zahlung starten.",
    crypto_native_hint_awaiting:
      "Wir prüfen das Netzwerk automatisch auf Ihre Transaktion.",
    crypto_native_hint_detected:
      "Ihre Transaktion hat das Netzwerk erreicht und wartet auf die Aufnahme in einen Block.",
    crypto_native_hint_confirming:
      "Warten auf Netzwerkbestätigungen. Ihr Tarif wird aktiv, sobald sie abgeschlossen sind.",
    crypto_native_hint_confirming_addon:
      "Warten auf Netzwerkbestätigungen. Ihr Speicher-Add-on wird nach deren Abschluss aktiviert.",
    crypto_native_hint_credited: "Bestätigt. Ihr Tarif ist aktiv.",
    crypto_native_hint_credited_addon:
      "Bestätigt. Ihr Speicher-Add-on ist aktiv.",
    crypto_native_time_remaining: "Verbleibende Zeit",
    crypto_native_expiring_soon:
      "Weniger als 5 Minuten übrig. Läuft dieses Fenster ab, bevor Ihre Zahlung eintrifft, können Sie eine neue Zahlung zum aktuellen Kurs starten.",
    crypto_native_hint_underpaid:
      "Senden Sie den oben angezeigten Restbetrag an dieselbe Adresse, um diese Zahlung abzuschließen.",
    crypto_native_hint_manual_review:
      "Unser Team prüft diese Zahlung. Sie müssen nichts weiter tun.",
    crypto_native_connection_lost:
      "Verbindung verloren. Es wird automatisch erneut versucht.",
    crypto_native_coins_unavailable:
      "Die Krypto-Zahlungsoptionen konnten nicht geladen werden.",
    crypto_native_copy_tx_hash: "Transaktions-Hash kopieren",
    crypto_native_expiry_progress:
      "Verbleibende Zeit, bis diese Rechnung abläuft",
    crypto_native_confirmations_progress: "Netzwerkbestätigungen",
    crypto_modal_price: "{{amount}}",
    crypto_summary_plan: "Tarif",
    crypto_summary_addon: "Add-on",
    crypto_summary_length: "Laufzeit",
    crypto_modal_title: "Mit Krypto bezahlen",
    crypto_no_renew_notice: "Krypto-Käufe verlängern sich nicht automatisch.",
    special_offer_crypto_one_payment:
      "Der Rabatt von {{percent}} % gilt nur für diese Zahlung. Spätere Krypto-Zahlungen erfolgen zum regulären Preis. Wählen Sie 12 Monate, um den Rabatt ein ganzes Jahr lang zu erhalten.",
    crypto_paid_until: "Bezahlt bis {{date}} (Krypto)",
    card_declined_title: "Ihre letzte Kartenzahlung war nicht erfolgreich",
    card_declined_insufficient_funds:
      "Ihre Bank hat die Zahlung abgelehnt, weil das Konto nicht genug Guthaben hatte. Versuchen Sie es mit einer anderen Karte oder bezahlen Sie unten mit Krypto.",
    card_declined_expired_card:
      "Ihre Karte ist abgelaufen. Verwenden Sie eine Karte mit gültigem Ablaufdatum oder bezahlen Sie unten mit Krypto.",
    card_declined_card_details:
      "Eine der Kartenangaben stimmt nicht. Prüfen Sie Nummer, Ablaufdatum und Prüfziffer oder bezahlen Sie unten mit Krypto.",
    card_declined_card_not_supported:
      "Ihre Bank unterstützt diese Zahlung nicht. Viele Prepaid-Karten lassen sich nicht für ein Abo verwenden. Versuchen Sie eine Debit- oder Kreditkarte oder bezahlen Sie unten mit Krypto.",
    card_declined_contact_bank:
      "Ihre Bank hat die Zahlung ohne Angabe eines Grundes abgelehnt. Wenden Sie sich an Ihre Bank oder bezahlen Sie unten mit Krypto.",
    card_declined_authentication_required:
      "Ihre Bank hat Sie gebeten, die Zahlung zu bestätigen, und sie wurde nicht bestätigt. Versuchen Sie es erneut und bestätigen Sie die Zahlung, wenn Ihre Bank danach fragt, oder bezahlen Sie unten mit Krypto.",
    card_declined_try_again:
      "Ihre Bank konnte die Zahlung zu diesem Zeitpunkt nicht verarbeiten. Warten Sie einige Minuten und versuchen Sie es erneut, oder bezahlen Sie unten mit Krypto.",
    card_declined_limit_exceeded:
      "Die Zahlung hat das Ausgabenlimit Ihrer Karte überschritten. Bitten Sie Ihre Bank, das Limit zu erhöhen, verwenden Sie eine andere Karte oder bezahlen Sie unten mit Krypto.",
    checkout_decline_insufficient_funds:
      "Ihre Bank hat die Zahlung abgelehnt, weil das Konto nicht gedeckt ist. Es wurde nichts abgebucht. Verwenden Sie eine andere Karte oder Zahlungsmethode.",
    checkout_decline_expired_card:
      "Diese Karte ist abgelaufen. Es wurde nichts abgebucht. Geben Sie eine gültige Karte ein oder wählen Sie eine andere Zahlungsmethode.",
    checkout_decline_card_details:
      "Einige Kartendaten stimmen nicht mit den Angaben Ihrer Bank überein. Prüfen Sie Kartennummer, Ablaufdatum, Sicherheitscode und Postleitzahl und versuchen Sie es erneut.",
    checkout_decline_card_not_supported:
      "Ihre Bank erlaubt diese Karte nicht für Abonnements, und viele Prepaidkarten werden nicht unterstützt. Es wurde nichts abgebucht. Verwenden Sie eine Debit- oder Kreditkarte oder eine andere Zahlungsmethode.",
    checkout_decline_contact_bank:
      "Ihre Bank hat die Zahlung abgelehnt. Es wurde nichts abgebucht. Verwenden Sie eine andere Karte oder Zahlungsmethode, oder bitten Sie Ihre Bank, die Zahlung freizugeben, und versuchen Sie es erneut.",
    checkout_decline_try_again:
      "Ihre Bank konnte die Zahlung gerade nicht verarbeiten. Es wurde nichts abgebucht. Warten Sie einen Moment und versuchen Sie es dann erneut.",
    checkout_decline_limit_exceeded:
      "Diese Zahlung überschreitet das Ausgabenlimit Ihrer Karte. Es wurde nichts abgebucht. Bitten Sie Ihre Bank, das Limit zu erhöhen, oder verwenden Sie eine andere Karte oder Zahlungsmethode.",
    checkout_decline_switch_card: "Stattdessen mit Karte bezahlen",
    checkout_decline_switch_wallet:
      "Stattdessen mit Apple Pay oder Google Pay bezahlen",
    checkout_decline_switch_cashapp: "Stattdessen mit Cash App bezahlen",
    checkout_decline_switch_crypto: "Stattdessen mit Krypto bezahlen",
    checkout_too_many_attempts:
      "Ihre Bank hat mehrere Versuche abgelehnt, daher sind Zahlungen für diesen Checkout pausiert. Es wurde nichts abgebucht. Schließen Sie den Checkout und versuchen Sie es später erneut, oder bezahlen Sie mit Krypto.",
    crypto_pay_button: "Mit Krypto bezahlen",
    crypto_pay_now: "Mit Krypto bezahlen",
    crypto_renew_link: "Mit Krypto verlängern",
    crypto_select_term:
      "Wählen Sie eine Laufzeit. Sie zahlen einmalig in USDC, und Ihr Tarif bleibt bis zum Ende der Laufzeit aktiv. Er verlängert sich nicht automatisch.",
    crypto_success_toast: "Krypto-Zahlung erhalten. Ihr Tarif ist aktiv.",
    crypto_term_12mo: "1 Jahr",
    crypto_term_1mo: "1 Monat",
    crypto_term_24mo: "2 Jahre",
    crypto_term_3mo: "3 Monate",
    crypto_term_6mo: "6 Monate",
    custom_domains_suffix: "benutzerdefinierte Domains",
    delete_domain_cooldown:
      "Nachdem Sie diese Domain gelöscht haben, können Sie sie 30 Tage lang nicht erneut hinzufügen.",
    delete_domain_title: "{{domain}} löschen?",
    delete_domain_warning:
      "Alle Adressen auf dieser Domain hören sofort nach dem Entfernen auf, E-Mails zu empfangen. Dies kann nicht rückgängig gemacht werden.",
    desktop_bridge_description_short:
      "Laden Sie Aster Bridge für Ihren Computer herunter.",
    desktop_bridge_description:
      "Verwenden Sie Aster mit Thunderbird, Apple Mail, Outlook oder einem anderen IMAP/JMAP-Client. Aster Bridge läuft auf Ihrem Computer, entschlüsselt dort Ihre E-Mails und gibt sie an Ihren Mail-Client weiter.",
    desktop_bridge_install_hint:
      "Aster Bridge muss installiert sein und ausgeführt werden. Laden Sie es unter Einstellungen > Import und Export > Bridge herunter.",
    desktop_bridge_not_opened:
      "Aster Bridge wurde nicht geöffnet. Prüfen Sie, ob es installiert ist und ausgeführt wird, oder laden Sie es unter Einstellungen > Import und Export > Bridge herunter.",
    desktop_bridge_opening: "Aster Bridge wird geöffnet...",
    desktop_bridge_set_up: "{{ client }} einrichten",
    bridge: "Bridge",
    bridge_description:
      "Verbinden Sie Aster mit jedem IMAP- oder SMTP-Mailprogramm",
    bridge_download_windows: "Für Windows herunterladen",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Laden Sie das Installationsprogramm herunter und führen Sie Aster Bridge auf Ihrem Windows-Computer aus.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "AppImage-, .deb- und .rpm-Pakete für alle großen Distributionen verfügbar.",
    bridge_linux_cta: "AppImage herunterladen",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Weitere Formate",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc:
      "Für verwaltete Installationen per Gruppenrichtlinie",
    bridge_format_appimage_desc: "Läuft auf den meisten Distributionen",
    bridge_format_deb_desc: "Debian, Ubuntu und Derivate",
    bridge_format_rpm_desc: "Fedora, RHEL und openSUSE",
    bridge_format_pacman_desc: "Arch Linux und Derivate",
    bridge_download_started: "Download gestartet",
    bridge_download_failed:
      "Der Download wurde nicht gestartet. Versuchen Sie es erneut.",
    bridge_support_help_desc:
      "Einrichtungsanleitungen und Antworten auf häufige Fragen",
    bridge_support_discord_desc: "Frage das Team und andere Aster-Nutzer",
    bridge_support_reddit_desc: "Ankündigungen verfolgen und mitdiskutieren",
    bridge_support_github_desc: "Quellcode lesen und ein Problem melden",
    bridge_all_platforms: "Alle Plattformen",
    bridge_upgrade_headline:
      "Nutze dein liebstes E-Mail-Programm mit {{ plan }}",
    bridge_upgrade_benefit_clients:
      "Und fast jedes andere E-Mail-Programm. Wenn es IMAP und SMTP unterstützt, funktioniert es mit Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Läuft lokal, damit Ihre E-Mails verschlüsselt bleiben",
    bridge_upgrade_benefit_platforms: "Verfügbar für Windows, macOS und Linux",
    bridge_upgrade_benefit_cli: "Enthält eine Befehlszeilenversion für Server",
    bridge_cli_download_windows: "Windows-Archiv herunterladen",
    bridge_cli_download_macos: "macOS-Archiv herunterladen",
    bridge_cli_download_linux: "Linux-Archiv herunterladen",
    bridge_cli_install_hint:
      "Laden Sie das Archiv für Ihre Plattform herunter, entpacken Sie es und verschieben Sie die Binärdatei in Ihren PATH.",
    bridge_cli_install_hint_windows:
      "Laden Sie das Archiv herunter, entpacken Sie es und fügen Sie den Ordner Ihrem PATH hinzu.",
    bridge_cli_copy_command: "Installationsbefehle kopieren",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge ist in Star und allen höheren Tarifen enthalten.",
    bridge_cli_docs_link: "Zur Befehlszeilen-Anleitung",
    bridge_cli_name: "Befehlszeile",
    bridge_cli_desc:
      "Führt dieselben Server ohne Fenster aus, auf einem Server oder über SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Laden Sie das universelle DMG für Macs mit Apple Silicon und Intel herunter.",
    bridge_macos_cta: "Für macOS herunterladen",
    bridge_coming_soon: "Demnächst verfügbar",
    bridge_info_link: "Mehr erfahren",
    bridge_popover_description:
      "Eine schlanke App, die auf Ihrem Computer läuft. Sie entschlüsselt Ihre E-Mails lokal und stellt sie über die Standards IMAP und SMTP bereit, sodass sich jeder Mail-Client verbinden kann.",
    bridge_installations: "Verbundene Installationen",
    bridge_installations_description:
      "Jeder Eintrag ist eine Bridge-App, die mit Ihrem Konto gekoppelt ist. Durch das Widerrufen wird die Verbindung zu allen Mail-Clients getrennt, die diese Installation verwenden.",
    bridge_installations_empty: "Keine Bridge-Installationen verbunden.",
    bridge_revoke_title: "Installation widerrufen?",
    bridge_revoke_message:
      "Dadurch wird {{ name }} und alle Mail-Clients, die es verwenden, getrennt. Sie können die Verbindung wiederherstellen, indem Sie Bridge erneut koppeln.",
    bridge_revoke_all_message:
      "Dadurch werden alle Bridge-Installationen und alle Mail-Clients, die sie verwenden, getrennt.",
    bridge_active_now: "Gerade aktiv",
    bridge_support_title: "Brauchen Sie Hilfe?",
    bridge_support_description:
      "Holen Sie sich Hilfe beim Einrichten von Aster Bridge mit Ihrem Mail-Client.",
    bridge_support_help: "Hilfezentrum",
    bridge_support_discord: "Discord-Community",
    bridge_support_x: "Auf X folgen",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Desktop-E-Mail-Client",
    desktop_bridge_upgrade_cta: "Auf Star upgraden",
    desktop_bridge_upgrade_description:
      "Verbinden Sie Apple Mail, Thunderbird oder Outlook über Aster Bridge mit Aster. Verfügbar ab Star und höher.",
    desktop_bridge_upgrade_title: "Lieblings-Mail-Client verwenden",
    dev_active_count: "{{count}} aktiv",
    dev_checking: "Wird geprüft...",
    dev_databases_count_one: "{{count}} Datenbank",
    dev_databases_count_other: "{{count}} Datenbanken",
    dev_days_ago: "vor {{count}}T",
    dev_encryption_label: "Verschlüsselung",
    dev_hours_ago: "vor {{count}}h",
    dev_key_exchange_label: "Schlüsselaustausch",
    dev_keys_count: "{{count}} Schlüssel",
    dev_keys_count_one: "{{count}} Schlüssel",
    dev_less_than_one_hour: "< 1 Stunde",
    dev_loaded_ago: "geladen {{time}}",
    dev_minutes_ago: "vor {{count}}m",
    dev_none: "Keine",
    dev_none_registered: "Keine registriert",
    dev_password_kdf_label: "Passwort-KDF",
    dev_seconds_ago: "vor {{count}}s",
    dev_signatures_label: "Signaturen",
    dev_unavailable: "Nicht verfügbar",
    dev_unknown: "Unbekannt",
    dev_unregistered: "Nicht registriert",
    dev_unsupported: "Nicht unterstützt",
    disconnect_button: "Trennen",
    disconnect_confirm:
      "Dieses Konto trennen? Synchronisierte E-Mails von diesem Konto bleiben in Ihrem Posteingang, es sei denn, Sie löschen sie.",
    disconnect_delete_messages_label:
      "Importierte Nachrichten ebenfalls löschen",
    disconnect_delete_messages_label_count:
      "Auch die {{ count }} importierten E-Mails löschen",
    disconnect_delete_messages_label_count_one:
      "Auch die {{ count }} importierte E-Mail löschen",
    disconnect_success: "Konto getrennt",
    disconnect_deleted_success: "Konto getrennt, {{ count }} E-Mails gelöscht",
    disconnect_deleted_success_one:
      "Konto getrennt, {{ count }} E-Mail gelöscht",
    disconnect_title: "Konto trennen",
    discount_first_month: "Erster Monat",
    discount_first_year: "Erstes Jahr",
    dkim_rotated:
      "DKIM-Schlüssel rotiert. Fügen Sie den neuen DNS-Eintrag unten bei Ihrem Registrar hinzu.",
    dkim_rotated_warning_body:
      "Die Rotation ändert den Selektor, daher unterscheidet sich der unten stehende Hostname von Ihrem alten DKIM-Eintrag. Erstellen Sie einen neuen TXT-Eintrag an diesem Host. Bearbeiten Sie den alten Eintrag nicht. Lassen Sie den alten Eintrag bestehen, bis die Verifizierung erfolgreich ist, dann können Sie ihn entfernen.",
    dkim_rotated_warning_title: "Als neuen DNS-Eintrag hinzufügen",
    domain_pending_hint:
      "Um Ihre DNS-Einträge zu konfigurieren und Ihre Domain zu verifizieren, klicken Sie auf Einrichtung fortsetzen.",
    domain_placeholder: "beispiel.de",
    downgrade_scheduled: "Downgrade zum Ende des aktuellen Zeitraums geplant",
    email_aliases_suffix: "E-Mail-Aliase",
    email_label: "E-Mail:",
    encrypted_storage_suffix: "verschlüsselter Speicher",
    error_tip_dkim:
      "Der Signatureintrag ist lang. Achten Sie darauf, den gesamten Wert einzufügen, ohne ihn abzuschneiden.",
    error_tip_dmarc:
      "Einige DNS-Anbieter fügen Ihre Domain automatisch hinzu. Geben Sie als Host nur _dmarc ein, nicht _dmarc.ihredomain.de.",
    error_tip_mx:
      "Der MX-Eintrag benötigt Priorität 10 und sollte auf den oben angezeigten Mailserver zeigen.",
    error_tip_spf:
      "Wenn bereits ein SPF-Eintrag vorhanden ist, führen Sie ihn mit dem oben stehenden zusammen. Zwei SPF-Einträge heben sich gegenseitig auf.",
    error_tip_txt:
      "Der TXT-Eintrag benötigt den exakten oben angezeigten Wert. DNS-Änderungen können einige Minuten zum Weitergeben benötigen.",
    export: "Exportieren",
    export_cancel: "Export abbrechen",
    export_cancelled_partial_saved:
      "Export abgebrochen. Teildatei unter {{ location }} gespeichert.",
    export_complete_bytes: "Gesamtgröße: {{ bytes }}",
    export_complete_errors:
      "{{ count }} Nachricht(en) konnten nicht exportiert werden.",
    export_complete_skipped_undecryptable:
      "{{ count }} Nachricht(en) konnten nicht entschlüsselt werden und fehlen in diesem Archiv.",
    export_complete_skipped_attachments:
      "{{ count }} Anhang/Anhänge konnten nicht entschlüsselt werden und fehlen in diesem Archiv.",
    export_complete_changed_attachments:
      "{{ count }} Anhänge stimmen nicht mit den Dateien überein, die mit den zugehörigen Nachrichten gesendet wurden. Sie sind trotzdem in diesem Archiv enthalten.",
    export_complete_errors_in_mbox_hint:
      "Ein Fehlerprotokoll wurde am Ende der Postfachdatei angehängt.",
    export_complete_location: "Gespeichert unter: {{ location }}",
    export_complete_summary:
      "{{ count }} von {{ total }} Nachrichten exportiert.",
    export_description:
      "Laden Sie Ihr Postfach als Standard-MBOX-Datei oder als Ordner einzelner .EML-Nachrichten herunter.",
    export_destination_chosen: "Speichern unter: {{ location }}",
    export_destination_fallback_notice:
      "Ihr Browser kann nicht direkt auf die Festplatte speichern. Daher wird der Export nach Abschluss als einzelne Datei heruntergeladen.",
    export_destination_pick_file: "Dateispeicherort wählen",
    export_destination_pick_folder: "Ordner wählen",
    export_error_no_messages_match:
      "Keine Nachrichten passen zu Ihrer Auswahl.",
    export_error_no_vault:
      "Ihr Verschlüsselungs-Tresor ist gesperrt. Um zu exportieren, melden Sie sich erneut an.",
    export_error_write_partial:
      "Der Export wurde vorzeitig beendet. Ihre Datei enthält die bisher exportierten Nachrichten.",
    export_error_write_fatal:
      "In das gewählte Ziel konnte nicht geschrieben werden, daher wurde der Export gestoppt.",
    export_format_eml_hint:
      "Eine .eml-Datei pro Nachricht in einem Ordner Ihrer Wahl. Jede Datei ist eine standardkonforme RFC-5322-Nachricht mit eingebetteten Anhängen.",
    export_format_eml_name: "Einzelne .EML-Dateien",
    export_format_mbox_hint:
      "Eine Postfachdatei, die in Thunderbird, mutt, Apple Mail und den meisten Desktop-Clients geöffnet werden kann.",
    export_format_mbox_name: "MBOX (einzelne Datei)",
    export_progress_bytes_written: "{{ bytes }} geschrieben",
    export_progress_working: "Ihr Export wird erstellt.",
    export_progress_current_folder: "Aktueller Ordner: {{ folder }}",
    export_progress_eta: "Noch ca. {{ duration }}",
    export_progress_messages: "{{ processed }} von {{ total }} Nachrichten",
    export_rate_limited_paused: "Kurz pausiert, um Serverlimits einzuhalten.",
    export_reauth_failed: "Falsches Passwort. Versuchen Sie es erneut.",
    export_step_verify_title: "Bestätigen Sie, dass Sie es sind",
    export_verify_description:
      "Bestätigen Sie Ihr Kontopasswort, um den Export vorzubereiten.",
    export_verify_submit: "Bestätigen",
    export_security_section_title: "Verifizierung erforderlich",
    export_security_password_row_title: "Kontopasswort & 2FA",
    export_security_password_row_body:
      "Sie bestätigen vor jedem Export Ihr Passwort und, falls 2FA aktiviert ist, Ihren Authenticator-Code.",
    export_security_vault_row_title: "Passwortprüfung auf diesem Gerät",
    export_security_vault_row_body:
      "Aster Mail prüft Ihr Passwort auf diesem Gerät, bevor Ihre E-Mails für den Export entschlüsselt werden.",
    export_security_vault_row_help:
      "Diese Prüfung findet nur auf diesem Gerät statt. Sie verwendet dasselbe Passwort, mit dem Sie sich anmelden und das hier auch Ihre Verschlüsselungsschlüssel entsperrt.",
    export_security_required_badge: "Erforderlich",
    export_security_password_required_tip:
      "Du kannst diesen Schritt nicht überspringen. Jeder Export fragt nach deinem Passwort und bei aktivierter 2FA auch nach deinem Authenticator-Code.",
    export_security_vault_required_tip:
      "Du kannst diese Prüfung nicht überspringen. Der Export bleibt gesperrt, bis dein Passwort auf diesem Gerät übereinstimmt.",
    domain_empty_address_prefix: "du",
    plan_features_see_other_plans: "Funktionen anderer Tarife ansehen",
    export_reauth_prompt:
      "Geben Sie Ihr Kontopasswort ein, um Ihre Daten zu exportieren.",
    export_reauth_submit: "Autorisieren",
    export_scope_contacts_body:
      "Adressbuch als vCard 4.0 exportiert (importierbar in Apple, Google, Thunderbird usw.) plus vollständiges JSON.",
    export_scope_mail_help:
      "MBOX bündelt alle Nachrichten in einer Datei; .EML speichert jede Nachricht einzeln. Beide Formate funktionieren mit den meisten Desktop-Mail-Clients.",
    export_scope_contacts_title: "Kontakte",
    export_scope_date_range: "Zeitraum",
    export_scope_date_from: "Von",
    export_scope_date_to: "Bis",
    export_scope_empty_warning:
      "Keine Nachrichten passen zur aktuellen Auswahl.",
    export_scope_folders_label: "Ordner",
    export_scope_labels_label: "Labels",
    export_scope_mail_body:
      "Alle Ihre Nachrichten und Anhänge im Standardformat MBOX oder .eml.",
    export_scope_mail_title: "E-Mails",
    export_scope_preset_all: "Gesamtes Konto",
    export_scope_preset_custom: "Benutzerdefinierte Auswahl",
    export_scope_settings_body:
      "Aliase, Signaturen, Vorlagen, E-Mail-Regeln, blockierte und erlaubte Absender, Ordner und andere Kontodaten.",
    export_scope_contacts_help:
      "vCard 4.0 ist das universelle Kontaktformat, das die meisten Apps direkt importieren. Die zusätzliche JSON-Datei bewahrt Felder, die vCard nicht speichern kann.",
    export_scope_settings_title: "Einstellungen & Regeln",
    export_start_button: "Export starten",
    export_step_complete_title: "Export abgeschlossen",
    export_step_incomplete_title: "Export nicht abgeschlossen",
    export_incomplete_summary:
      "{{ count }} von {{ total }} Nachrichten wurden exportiert, bevor der Export gestoppt wurde.",
    export_progress_messages_unknown_total:
      "{{ processed }} Nachrichten exportiert",
    export_complete_summary_unknown_total:
      "{{ count }} Nachrichten wurden exportiert.",
    export_incomplete_summary_unknown_total:
      "{{ count }} Nachrichten wurden exportiert, bevor der Export gestoppt wurde.",
    export_incomplete_partial_saved:
      "Ihre Datei enthält die bisher exportierten Nachrichten.",
    export_complete_data_only: "Ihr Export ist fertig.",
    export_step_destination_title: "Ziel wählen",
    export_step_format_title: "Format wählen",
    export_step_progress_title: "Wird exportiert",
    export_step_reauth_title: "Passwort bestätigen",
    export_step_scope_title: "Was exportieren",
    export_title: "E-Mails exportieren",
    export_warning_body:
      "Die exportierte Datei enthält Ihre Nachrichten in unverschlüsselter Form. Alles, was Dateien auf diesem Computer liest, einschließlich Cloud-Synchronisierung (OneDrive, iCloud, Dropbox), kann sie lesen. Speichern Sie sie an einem Ort, der nicht synchronisiert wird.",
    export_warning_confirm: "Ich verstehe, weiter",
    export_warning_title: "Bevor Sie fortfahren",
    external_accounts_tab: "Externe Konten",
    f_auto_forward: "Automatische Weiterleitung & Urlaubsantwort",
    f_e2ee: "Ende-zu-Ende-Verschlüsselung",
    f_folder_lock: "Ordnersperre",
    f_tracker_protection_long: "Tracker- und Remote-Bild-Blockierung",
    f_zero_knowledge: "Zero-Access-Architektur",
    failed_create_import_job:
      "Ihr Import konnte nicht gestartet werden. Versuchen Sie es erneut. Ihre vorhandenen E-Mails sind sicher.",
    failed_to_load_allowlist:
      "Ihre Erlaubnisliste konnte nicht geladen werden. Versuchen Sie es erneut.",
    failed_to_load_blocklist:
      "Ihre Sperrliste konnte nicht geladen werden. Versuchen Sie es erneut.",
    feature_tracker_protection: "Tracker-Schutz",
    ghost_alias_active: "Aktiv",
    ghost_alias_expire_now: "Ablaufen lassen",
    ghost_alias_max_extension_toast:
      "Dieser Ghost-Alias hat bereits seine maximale Lebensdauer von 90 Tagen erreicht und kann nicht weiter verlängert werden.",
    ghost_alias_expire_confirm_title: "Diesen Ghost-Alias ablaufen lassen?",
    ghost_alias_expire_confirm_message_named:
      "Nach dem Ablauf können Sie {{address}} nicht wiederherstellen. Die Karenzzeit läuft bis zum {{date}}.",
    delete_aliases_confirmation_count:
      "{{count}} Aliasse löschen? Dies kann nicht rückgängig gemacht werden.",
    delete_alias_confirmation_named:
      "{{address}} löschen? Dies kann nicht rückgängig gemacht werden.",
    delete_address_confirmation_named:
      "{{address}} löschen? Dies kann nicht rückgängig gemacht werden.",
    alias_directory_delete_title: "Verzeichnis löschen",
    alias_directory_delete_message:
      "Das Verzeichnis {{address}} löschen? E-Mails an neue Adressen dieses Musters kommen nicht mehr an. Aliasse, die dieses Verzeichnis bereits erstellt hat, funktionieren weiterhin.",
    ghost_alias_expire_confirm_message:
      "Nach dem Ablauf können Sie diesen Alias nicht wiederherstellen. Die Karenzzeit läuft bis zum {{date}}.",
    ghost_alias_expired_grace: "Abgelaufen (Kulanzzeit)",
    ghost_alias_expires_in: "Läuft in {{ days }} Tagen ab",
    ghost_alias_extend: "Verlängern",
    ghost_alias_grace_until: "Kulanzzeit bis {{ date }}",
    ghost_aliases_description:
      "Einwegaliase, die über den Ghost-Modus erstellt wurden. Ihre echte Adresse bleibt verborgen.",
    ghost_aliases_empty:
      "Noch keine Ghost-Aliase. Verwenden Sie den Ghost-Modus beim Verfassen, um einen zu erstellen.",
    ghost_aliases_compose_cta: "Mit Ghost-Modus verfassen",
    ghost_aliases_this_month: "{{ count }} diesen Monat",
    ghost_aliases_usage_tip: "{{current}} von {{max}} Ghost-Aliassen verwendet",
    ghost_aliases_title: "Ghost-Aliase",
    images_section_title: "Bilder",
    import_delete_confirm_description:
      "Dadurch werden alle E-Mails gelöscht, die mit diesem Import importiert wurden. Sie können sie später erneut importieren, ohne dass welche übersprungen werden. Dies kann nicht rückgängig gemacht werden.",
    import_delete_confirm_title: "Diesen Import löschen?",
    import_folder_prep_status:
      "Ordner werden vorbereitet... ({{ done }}/{{ total }})",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "PST",
    import_stage_cancel: "Abbrechen",
    import_stage_importing_emails: "E-Mails werden importiert",
    import_stage_setting_up_folders: "Ordner werden eingerichtet",
    import_status_cancelled: "Abgebrochen",
    import_status_completed: "Abgeschlossen",
    import_status_failed: "Fehlgeschlagen",
    import_status_pending: "Ausstehend",
    import_status_processing: "Wird verarbeitet",
    instructions_for_provider: "Anweisungen für {{ provider }}",
    invoice_status_disputed: "Angefochten",
    invoice_status_draft: "Entwurf",
    invoice_status_failed: "Fehlgeschlagen",
    invoice_status_open: "Offen",
    invoice_status_paid: "Bezahlt",
    invoice_status_pending: "Ausstehend",
    invoice_status_refunded: "Erstattet",
    invoice_status_reversed: "Rückgängig gemacht",
    invoice_status_uncollectible: "Uneinbringlich",
    invoice_status_void: "Storniert",
    invoice_status_voided: "Storniert",
    key_name_placeholder: "z.B. YubiKey 5, MacBook Touch ID",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "Zwischengespeichert",
    key_source_dane: "DANE",
    key_source_keyserver: "Öffentlicher Schlüsselserver",
    key_source_unknown: "Unbekannt",
    key_source_aster: "Aster Mail",
    key_source_wkd: "Web Key Directory",
    last_used: "Zuletzt verwendet",
    mail_rules_suffix: "E-Mail-Regeln",
    n_minutes: "{{ count }} Minuten",
    n_skipped: "{{ count }} übersprungen",
    name_your_key: "Benennen Sie Ihren Sicherheitsschlüssel",
    navigation_panel: "Navigationsbereich",
    need_help_link: "Hilfe benötigt?",
    never_used: "Nie verwendet",
    newest_first: "Neueste zuerst",
    no_security_keys: "Keine Sicherheitsschlüssel registriert",
    security_keys_desktop_note:
      "Sicherheitsschlüssel können in der Aster-Web-App unter app.astermail.org hinzugefügt werden. Vorhandene Schlüssel können Sie hier weiterhin ansehen und entfernen.",
    passkeys_desktop_note:
      "Passkeys können in der Aster-Web-App unter app.astermail.org hinzugefügt werden. Vorhandene Passkeys können Sie hier weiterhin ansehen und entfernen.",
    passkeys_open_in_browser: "Im Browser öffnen",
    app_lock_pin: "PIN-Sperre",
    app_lock_pin_description:
      "Fragt nach einer PIN, bevor Aster Mail in diesem Browser angezeigt wird. Die Sperre verbirgt deine E-Mails vor anderen Personen, die dieses Gerät nutzen, verschlüsselt aber nicht die hier gespeicherten Daten.",
    app_lock_choose_digits: "PIN-Länge wählen",
    app_lock_digits_4: "4 Stellen",
    app_lock_digits_6: "6 Stellen",
    app_lock_digits_8: "8 Stellen",
    app_lock_set_pin: "PIN festlegen",
    app_lock_confirm_pin: "PIN bestätigen",
    app_lock_pin_mismatch:
      "PINs stimmen nicht überein. Bitte erneut versuchen.",
    app_lock_enabled_toast: "App-Sperre aktiviert",
    app_lock_disabled_toast: "App-Sperre deaktiviert",
    app_lock_change_pin: "PIN ändern",
    app_lock_enter_to_disable: "PIN eingeben, um die Sperre zu deaktivieren",
    app_lock_enter_to_change: "Aktuelle PIN eingeben, um fortzufahren",
    app_lock_wrong_pin: "Falsche PIN",
    app_lock_locked_out_for:
      "Zu viele Versuche. Versuchen Sie es in {{s}} s erneut.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Erweiterter Schutz für Journalisten, Aktivisten und besonders gefährdete Konten.",
    vanguard_info:
      "Aster Vanguard bietet zusätzlichen Schutz für Journalisten, Aktivisten, Anwälte und alle mit erhöhtem Risiko. Enthalten sind eine PIN-App-Sperre und der Blockierungsmodus.",
    vanguard_active: "Vanguard Aktiv",
    vanguard_learn_more: "Mehr erfahren",
    vanguard_enable: "Vanguard aktivieren",
    vanguard_disable: "Vanguard deaktivieren",
    vanguard_requires_nova: "Erfordert Nova-Plan oder höher",
    vanguard_upgrade_cta: "Auf Nova upgraden",
    vanguard_what_you_get: "Was Sie erhalten:",
    vanguard_feature_app_lock: "PIN-App-Sperre",
    vanguard_feature_app_lock_desc:
      "Sperren Sie die App mit einer PIN, wenn Sie den Platz verlassen",
    vanguard_feature_enhanced_monitoring: "Erweitertes Sicherheitsmonitoring",
    vanguard_feature_enhanced_monitoring_desc:
      "Zusätzliche Schutzmaßnahmen für Ihr Konto",
    vanguard_confirm_disable_title: "Aster Vanguard deaktivieren?",
    vanguard_confirm_disable_desc:
      "Ihre PIN-App-Sperre wird entfernt und die übrigen Vanguard-Schutzfunktionen werden ausgeschaltet. Sie können Vanguard jederzeit wieder einschalten.",
    vanguard_enabled_toast: "Aster Vanguard aktiviert",
    vanguard_disabled_toast: "Aster Vanguard deaktiviert",
    lockdown_title: "Blockierungsmodus",
    lockdown_description:
      "Blockiert externe Inhalte, blendet Benachrichtigungsvorschauen aus, pausiert die Echtzeitsynchronisierung und verhindert das Öffnen von Links. Links können Sie weiterhin kopieren.",
    lockdown_active: "Blockierungsmodus aktiv",
    lockdown_enable: "Blockierungsmodus aktivieren",
    lockdown_disable: "Blockierungsmodus deaktivieren",
    lockdown_enabled_toast: "Blockierungsmodus aktiviert",
    lockdown_disabled_toast: "Blockierungsmodus deaktiviert",
    lockdown_confirm_disable_title: "Blockierungsmodus deaktivieren?",
    lockdown_confirm_disable_desc:
      "Externe Inhalte, Links und Benachrichtigungsvorschauen funktionieren wieder. Sie können den Blockierungsmodus jederzeit wieder einschalten.",
    lockdown_notification_generic: "Neue Nachricht",
    lockdown_content_blocked_note: "Blockierungsmodus aktiv",
    lockdown_link_warning_title: "Externer Link wird geöffnet",
    lockdown_link_warning_body:
      "Dadurch wird Ihre IP-Adresse offengelegt gegenüber:",
    lockdown_info:
      "Der Blockierungsmodus verhindert, dass E-Mails beim Lesen andere Server kontaktieren. Externe Bilder, Schriften und Stile werden nicht geladen, Benachrichtigungen zeigen keine Inhalte und die Echtzeitsynchronisierung ist pausiert. Links öffnen sich nicht, Sie können sie aber kopieren.",
    lockdown_badge: "Blockierung",
    lockdown_must_disable_first:
      "Um Vanguard auszuschalten, schalten Sie zuerst den Blockierungsmodus aus.",
    oauth_folders_error:
      "Die Einrichtung Ihrer Ordner konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
    oauth_folders_partial:
      "{{count}} Ordner wurden nicht vollständig eingerichtet, der Rest ist bereit.",
    oauth_folders_partial_one:
      "{{count}} Ordner wurde nicht vollständig eingerichtet, der Rest ist bereit.",
    oauth_folders_ready: "Ordner synchronisiert",
    oauth_reason_account_creation_failed:
      "Die Einrichtung Ihres verknüpften Kontos konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
    oauth_reason_email_not_found:
      "Ihre E-Mail-Adresse konnte beim Anbieter nicht abgerufen werden. Versuchen Sie es erneut. Wenn es weiterhin fehlschlägt, verwenden Sie stattdessen die manuelle IMAP-Option.",
    oauth_reason_session_expired:
      "Die Anmeldesitzung ist abgelaufen. Versuchen Sie es erneut.",
    oauth_reason_wrong_account:
      "Die Verbindung wurde von einem anderen Aster Mail-Konto gestartet. Melden Sie sich mit diesem Konto an und versuchen Sie es erneut.",
    oauth_reason_encryption_error:
      "Die Verbindung konnte nicht gesichert werden. Versuchen Sie es erneut. Wenn das Problem weiterhin besteht, wenden Sie sich an hello@aster.me.",
    oauth_reason_expired_state:
      "Der Verbindungslink ist abgelaufen. Beginnen Sie von vorn, um die Verbindung erneut herzustellen.",
    oauth_reason_internal_error:
      "Auf dem Server ist ein Fehler aufgetreten. Versuchen Sie es gleich noch einmal.",
    oauth_reason_invalid_provider:
      "Dieser Anbieter wird nicht erkannt. Wählen Sie einen unterstützten Anbieter aus der Liste.",
    oauth_reason_invalid_state:
      "Die Verbindungssitzung ist nicht mehr gültig. Beginnen Sie von vorn, um die Verbindung erneut herzustellen.",
    oauth_reason_missing_code:
      "Die Anmeldung wurde beim Anbieter nicht abgeschlossen. Versuchen Sie es erneut.",
    oauth_reason_missing_state:
      "Die Verbindungsanfrage konnte nicht überprüft werden. Beginnen Sie von vorn und versuchen Sie es erneut.",
    oauth_reason_provider_denied:
      "Der andere Anbieter hat die Verbindung nicht akzeptiert. Versuchen Sie erneut, eine Verbindung herzustellen, oder prüfen Sie das Konto bei diesem Anbieter.",
    oauth_reason_provider_not_configured:
      "Dieser Anbieter ist in Aster noch nicht eingerichtet. Wenn Sie Hilfe benötigen, wenden Sie sich an hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "Die Verbindung wurde nicht abgeschlossen. Versuchen Sie es erneut. Ihre anderen Konten sind unverändert.",
    oauth_reason_unknown: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    oauth_setting_up_folders: "Ordner werden eingerichtet...",
    oldest_first: "Älteste zuerst",
    or_pay_with_card: "Oder mit Karte bezahlen",
    finish_plan_setup_title:
      "Schließen Sie die Einrichtung Ihres {{plan}}-Tarifs ab",
    finish_plan_setup_message:
      "Sie haben den Checkout vor der Zahlung geschlossen. Ihr Konto bleibt im kostenlosen Tarif, bis Sie den Vorgang abschließen.",
    finish_plan_setup_action: "Einrichtung abschließen",
    yearly_switch_title:
      "Wechseln Sie zur Jahreszahlung und sparen Sie {{amount}} pro Jahr",
    yearly_switch_body:
      "Sie zahlen derzeit {{monthly}} pro Monat. Im Jahrestarif entspricht das {{yearly_monthly}} pro Monat, und Ihre nächste Rechnung wird um den bereits bezahlten Zeitraum angepasst.",
    yearly_switch_action: "Jährlich zahlen",
    win_back_offer_title: "Ihr {{discount}} wartet auf Sie",
    win_back_offer_expires_today:
      "Heute ist der letzte Tag, um ihn einzulösen.",
    win_back_offer_expires_tomorrow: "Er endet morgen.",
    win_back_offer_expires_in: "Er endet in {{days}} Tagen.",
    win_back_offer_auto_applied:
      "Der Rabatt liegt bereits auf Ihrem Konto, der Checkout zieht ihn für Sie ab. Code {{code}}.",
    win_back_offer_action: "Tarif wählen",
    payment_processing_delayed:
      "Ihre Zahlung wird bearbeitet. Die Aktivierung kann einen Moment dauern.",
    pdf: "PDF",
    per_two_years: "/2J",
    plan_f_alias_avatars: "Benutzerdefinierte Alias- und Domain-Avatare",
    plan_f_mail_rules: "{{value}} E-Mail-Filter und -Regeln",
    plan_f_tracker_protection: "Tracker-Schutz",
    promo_forever: "Für die gesamte Laufzeit des Abonnements gültig",
    promo_once_reverts:
      "Gilt nur für Ihren {{period}}, dann wird auf {{price}}{{interval}} zurückgesetzt",
    promo_then_reverts:
      "Dann nach {{months}} Monaten auf {{price}}{{interval}} zurückgesetzt",
    provider_cf_add_mx:
      "Klicken Sie auf Eintrag hinzufügen, wählen Sie MX, setzen Sie Priorität und fügen Sie die unten stehenden Werte ein",
    provider_cf_add_record:
      "Klicken Sie auf Eintrag hinzufügen, wählen Sie TXT und fügen Sie die unten stehenden Werte ein",
    provider_cf_add_txt_record:
      "Klicken Sie auf Eintrag hinzufügen, wählen Sie TXT und fügen Sie die unten stehenden Werte ein",
    provider_cf_login: "Melden Sie sich beim Cloudflare-Dashboard an",
    provider_cf_save: "Klicken Sie auf Speichern",
    provider_cf_select_domain:
      "Wählen Sie Ihre Domain, dann gehen Sie zu DNS > Einträge",
    provider_gd_add_mx:
      "Klicken Sie auf Hinzufügen, wählen Sie MX, setzen Sie Priorität und geben Sie die unten stehenden Werte ein",
    provider_gd_add_record:
      "Klicken Sie auf Hinzufügen, wählen Sie TXT und geben Sie die unten stehenden Werte ein",
    provider_gd_add_txt:
      "Klicken Sie auf Hinzufügen, wählen Sie TXT und geben Sie die unten stehenden Werte ein",
    provider_gd_login: "Melden Sie sich bei Ihrem GoDaddy-Konto an",
    provider_gd_manage_dns:
      "Gehen Sie zu Meine Produkte > Ihre Domain > DNS > Verwalten",
    provider_gd_save: "Klicken Sie auf Speichern",
    provider_nc_add_mx:
      "Klicken Sie auf Neuen Eintrag hinzufügen, wählen Sie MX, setzen Sie Priorität und geben Sie die unten stehenden Werte ein",
    provider_nc_add_record:
      "Klicken Sie auf Neuen Eintrag hinzufügen, wählen Sie TXT und geben Sie die unten stehenden Werte ein",
    provider_nc_add_txt:
      "Klicken Sie auf Neuen Eintrag hinzufügen, wählen Sie TXT und geben Sie die unten stehenden Werte ein",
    provider_nc_advanced_dns:
      "Gehen Sie zu Domainliste > Ihre Domain > Erweiterte DNS",
    provider_nc_login: "Melden Sie sich bei Ihrem Namecheap-Konto an",
    provider_nc_save: "Klicken Sie auf Alle Änderungen speichern",
    reading_and_conversations: "Lesen & Unterhaltungen",
    record_not_detected:
      "Dieser DNS-Eintrag wurde noch nicht gefunden. Änderungen können einige Minuten brauchen, bis sie sich verbreiten. Sehen Sie also bald noch einmal nach.",
    academic_discount_title: "Rabatt für Studierende und Journalisten",
    academic_discount_description:
      "30 % Rabatt auf Einzelpläne für verifizierte Studierende und Journalisten.",
    academic_intro:
      "Verifizieren Sie Ihre Hochschul-E-Mail-Adresse und erhalten Sie einen persönlichen 30 %-Rabattcode für die Tarife Star, Nova und Supernova.",
    academic_email_placeholder: "name@universitaet.edu",
    academic_send_verification: "Verifizierung senden",
    academic_sending: "Wird gesendet...",
    academic_verification_sent:
      "Verifizierungs-E-Mail gesendet. Prüfen Sie Ihr Hochschul-Postfach.",
    academic_pending_title: "Verifizierung ausstehend",
    academic_pending_description:
      "Wir haben einen Verifizierungslink an Ihre Hochschul-E-Mail gesendet. Der Link läuft in 24 Stunden ab.",
    academic_resend: "E-Mail erneut senden",
    academic_resend_cooldown: "Erneut senden in {{ seconds }} s",
    academic_code_ready_title: "Ihr Rabattcode",
    academic_use_at_checkout:
      "Der Code wird beim Bezahlen automatisch angewendet. Sie können ihn auch manuell eingeben.",
    academic_terms:
      "30 % Rabatt für 12 Monate auf Einzelpläne. Einlösbar innerhalb von 90 Tagen.",
    academic_verified_toast:
      "Hochschul-E-Mail verifiziert. Ihr Rabattcode ist bereit.",
    academic_failed_toast:
      "Deine E-Mail-Adresse konnte nicht verifiziert werden. Der Link ist möglicherweise abgelaufen. Fordere einen neuen an.",
    academic_invalid_email:
      "Verwenden Sie eine Hochschul-E-Mail-Adresse, etwa eine mit der Endung .edu oder .ac.uk. Wenn Ihre Universität eine andere Domain nutzt, wenden Sie sich an den Support.",
    academic_email_in_use:
      "Diese Hochschul-E-Mail wird bereits für einen Rabatt verwendet.",
    academic_request_failed:
      "Die Verifizierungs-E-Mail konnte nicht gesendet werden. Versuchen Sie es erneut.",
    academic_copy_failed: "Der Code konnte nicht kopiert werden.",
    academic_captcha_required: "Schließen Sie die Captcha-Prüfung ab.",
    academic_captcha_unavailable:
      "Aster Mail kann Ihre Anfrage gerade nicht überprüfen. Versuchen Sie es später erneut, oder fordern Sie den Rabatt im Web an.",
    academic_too_many_attempts:
      "Sie haben zu viele Bestätigungsanfragen gesendet. Versuchen Sie es später erneut.",
    academic_no_pending_request:
      "Ihre Bestätigungsanfrage ist nicht mehr offen. Geben Sie Ihre akademische E-Mail-Adresse erneut ein.",
    academic_journalist_hint:
      "Sie sind Journalist? Wenden Sie sich mit Ihrem Presseausweis an den Support, um Ihren Code zu erhalten.",
    refer_a_friend: "Freund einladen",
    referral_email_body:
      "Hallo,\n\nich nutze Aster Mail seit einer Weile und bin sehr zufrieden. Ihre E-Mails werden verschlüsselt mit Schlüsseln gespeichert, die nur Sie besitzen, sodass die Betreiber Ihr Postfach nicht lesen können.\n\nWenn Sie es ausprobieren möchten, hier ist mein Einladungslink:\n\n{{ referral_link }}\n\nWir erhalten beide {{ amount }} zusätzlichen Speicher, sobald Sie damit anfangen, Sie haben also auch etwas davon.\n\nViele Grüße",
    referral_email_subject: "Probieren Sie Aster Mail aus",
    referral_how_it_works: "So funktioniert es",
    referral_loading_contacts: "Kontakte werden geladen...",
    referral_no_contacts:
      "Keine Kontakte gefunden. Fügen Sie zuerst Kontakte hinzu.",
    referral_rewards: "Belohnungen",
    referral_step_earn:
      "Sie erhalten jeweils {{ amount }} zusätzlichen Speicher, bis zu {{ max }}.",
    referral_step_share:
      "Teilen Sie Ihren Einladungslink mit Freunden, Familie oder Kollegen.",
    referral_step_signup:
      "Sie erstellen ein Konto über Ihren Link und beginnen, es zu nutzen.",
    registered: "Registriert",
    remote_image_loading: "Laden externer Bilder",
    remote_image_loading_description:
      "Steuern, wann externe Bilder in E-Mails geladen werden",
    remote_images_always: "Immer laden",
    remote_images_ask: "Vor dem Laden fragen",
    remote_images_never: "Nie laden",
    image_cache_label: "Geladene Bilder auf diesem Gerät behalten",
    image_cache_description:
      "Speichert geladene Bilder verschlüsselt auf diesem Gerät, damit beim erneuten Öffnen einer Nachricht nichts an den Absender gesendet wird.",
    image_prefetch_label: "Bilder beim Eintreffen von E-Mails laden",
    image_prefetch_description:
      "Lädt Bilder über Aster, sobald neue E-Mails dieses Gerät erreichen, damit Absender nicht erkennen, wann Sie sie öffnen.",
    image_prefetch_unavailable:
      "Verfügbar, wenn externe Bilder automatisch geladen werden und gespeicherte Bilder aktiviert sind.",
    image_cache_clear_label: "Gespeicherte Bilder",
    image_cache_clear_description:
      "Entfernt alle auf diesem Gerät gespeicherten Bilder.",
    image_cache_clear_button: "Löschen",
    image_cache_cleared: "Gespeicherte Bilder gelöscht",
    remove_key: "Schlüssel entfernen",
    rotate_dkim_description:
      "Generieren Sie einen neuen DKIM-Signierschlüssel. Dies erstellt einen neuen DNS-Eintrag mit einem neuen Hostnamen, den Sie bei Ihrem Registrar veröffentlichen müssen.",
    rotate_dkim_key: "DKIM-Schlüssel rotieren",
    rotate_label: "Rotieren",
    rotate_dkim_description_managed:
      "Erstellen Sie einen neuen DKIM-Signaturschlüssel. Aster Mail aktualisiert den DNS-Eintrag für Sie.",
    rotate_dkim_confirm_title: "DKIM-Schlüssel rotieren?",
    rotate_dkim_confirm_managed:
      "Aster Mail erstellt einen neuen DKIM-Schlüssel für {{domain}} und aktualisiert den DNS-Eintrag für Sie. Sie müssen nichts ändern.",
    rotate_dkim_confirm_manual:
      "Aster Mail erstellt einen neuen DKIM-Schlüssel für {{domain}} und signiert Ihre E-Mails sofort damit. Fügen Sie den neuen TXT-Eintrag bei Ihrem DNS-Anbieter hinzu. Bis er veröffentlicht ist, können DKIM-Prüfungen für Ihre gesendeten E-Mails fehlschlagen.",
    dkim_rotated_auto_published:
      "DKIM-Schlüssel rotiert. Aster Mail hat den DNS-Eintrag für Sie aktualisiert.",
    security_key_registered: "Sicherheitsschlüssel registriert",
    security_key_removed: "Sicherheitsschlüssel entfernt",
    security_keys: "Sicherheitsschlüssel",
    security_keys_description:
      "Hardware-Sicherheitsschlüssel oder Passkeys zum Anmelden verwenden",
    select_color: "Farbe {{name}} auswählen",
    send_referral_to_contacts: "Alle Kontakte per E-Mail einladen",
    show_signature_separator: "Signatur-Trennzeichen",
    show_signature_separator_description:
      "Fuegt eine '--'-Trennzeile ueber der Signatur in ausgehenden E-Mails ein.",
    show_aster_branding: "Aster-Mail-Wasserzeichen",
    show_aster_branding_description:
      '"Gesichert durch Aster Mail" am Ende ausgehender E-Mails anzeigen.',
    show_aster_branding_free_note:
      "Upgraden Sie auf einen kostenpflichtigen Tarif, um das Wasserzeichen zu entfernen.",
    sidebar_width: "Seitenleistenbreite",
    sidebar_width_description:
      "Die Breite der Navigationsseitenleiste anpassen.",
    smtp_host_placeholder: "smtp.beispiel.de",
    spam_filter_enabled: "Spam-Filterung aktivieren",
    spam_filter_enabled_description:
      "Spam automatisch erkennen und in den Spam-Ordner filtern. Deaktivieren Sie dies, wenn Sie Spam lieber manuell verwalten möchten.",
    spam_settings_load_failed:
      "Ihre Spam-Einstellungen wurden nicht geladen, daher passen diese Werte möglicherweise nicht zu Ihrem Konto.",
    dev_mode_needs_unlock:
      "Entsperren Sie Ihren Tresor, um den Entwicklermodus zu ändern.",
    translate_languages_keep_one:
      "Behalten Sie mindestens eine Sprache für die Übersetzung.",
    spam_sensitivity_description:
      "Steuern Sie, wie aggressiv der Spam-Filter verdächtige E-Mails abfängt.",
    status_active: "Aktiv",
    status_dns_pending: "DNS ausstehend",
    status_suspended: "Gesperrt",
    status_verifying: "Wird verifiziert",
    stop_sync_description:
      "Synchronisierung stoppen? Bereits importierte E-Mails bleiben in Ihrem Postfach.",
    stop_sync_title: "Synchronisierung stoppen?",
    storage_format_ipfs_hint:
      "Privates IPFS speichert Ihre verschlüsselten Dateien anhand ihres Inhalts-Hashes auf den eigenen Servern von Aster. Es ist nicht mit dem öffentlichen IPFS-Netzwerk verbunden, und nur Ihre Schlüssel können Ihre Dateien entschlüsseln.",
    subscription_activated: "Abonnement aktiviert.",
    switch_billing_loss:
      "Der Wechsel zur monatlichen Abrechnung kostet Sie zusätzlich {{amount}} pro Jahr.",
    sync_15_min: "15 Min.",
    sync_1_hour: "1 Stunde",
    sync_2_hours: "2 Stunden",
    sync_30_min: "30 Min.",
    sync_5_min: "5 Min.",
    sync_6_hours: "6 Stunden",
    sync_progress_count: "{{ processed }} von {{ total }} E-Mails importiert",
    sync_progress_preparing: "Import wird vorbereitet...",
    sync_checking_new: "Suche nach neuen E-Mails…",
    sync_result_imported: "{{ count }} neue E-Mails importiert",
    sync_result_imported_one: "{{ count }} neue E-Mail importiert",
    sync_result_up_to_date: "Auf dem neuesten Stand. Keine neuen E-Mails.",
    sync_stopped: "Synchronisierung gestoppt",
    purging_progress:
      "Importierte E-Mails werden gelöscht… {{ current }} von {{ total }}",
    purging_simple: "Importierte E-Mails werden gelöscht…",
    time_format_12h: "12-Stunden (1:30 PM)",
    time_format_24h: "24-Stunden (13:30)",
    tracking_protection_enabled: "Tracking-Schutz aktivieren",
    tracking_protection_enabled_description:
      "In E-Mails eingebettete Tracking-Elemente blockieren, um Ihre Privatsphäre zu schützen",
    tracking_protection_title: "Tracking-Schutz",
    trusted_2fa_description:
      "Geräte, die Sie als vertrauenswürdig markiert haben, überspringen die 2FA-Abfrage für 30 Tage. Eine Passwortänderung macht sofort alle vertrauenswürdigen Geräte ungültig.",
    trusted_2fa_empty: "Keine vertrauenswürdigen Geräte.",
    trusted_2fa_expires: "Läuft ab {{when}}",
    trusted_2fa_last_used: "Zuletzt verwendet {{when}}",
    trusted_2fa_revoke: "Widerrufen",
    trusted_2fa_revoke_all: "Alle vertrauenswürdigen Geräte widerrufen",
    trusted_2fa_revoke_confirm:
      "Dieses Gerat benotigt bei der nachsten Anmeldung einen Bestatigungscode.",
    trusted_2fa_revoke_all_confirm:
      "Alle vertrauenswurdigen Gerate benotigen bei der nachsten Anmeldung einen Bestatigungscode.",
    trusted_2fa_revoked_all_toast: "Alle vertrauenswürdigen Geräte widerrufen",
    trusted_2fa_revoked_toast: "Vertrauenswürdiges Gerät widerrufen",
    trusted_2fa_title: "Vertrauenswürdige 2FA-Geräte",
    trusted_devices: "Vertrauenswürdige Geräte",
    trusted_devices_created: "Gekoppelt",
    trusted_devices_description:
      "Desktop- und Mobilgeräte, die Sie mit Ihrem Konto gekoppelt haben. Das Widerrufen eines Geräts meldet es ab und löscht seinen lokalen Tresorschlüssel.",
    trusted_devices_empty: "Noch keine gekoppelten Geräte.",
    trusted_devices_last_seen: "Zuletzt gesehen",
    trusted_devices_never: "Nie",
    trusted_devices_revoke: "Widerrufen",
    trusted_devices_revoke_all: "Alle widerrufen",
    trusted_devices_revoke_all_confirm: "Alle Geräte widerrufen?",
    trusted_devices_revoked_all_toast: "Alle Geräte widerrufen",
    trusted_devices_revoke_confirm: "{{ name }} widerrufen?",
    two_factor_auth_disabled: "Zwei-Faktor-Authentifizierung wurde deaktiviert",
    upgrade: "Upgraden",
    upgrade_buy_storage: "Speicher kaufen",
    upgrade_generic_resource: "Tarif-Limit",
    upgrade_inline_card_description:
      "Um Platz zu schaffen, führen Sie ein Upgrade Ihres Tarifs durch oder entfernen Sie einige Elemente.",
    upgrade_inline_card_title: "Sie haben Ihr Tarif-Limit erreicht",
    upgrade_modal_description_generic:
      "Sie haben ein Limit Ihres aktuellen Tarifs erreicht. Führen Sie ein Upgrade durch, um mehr zu erhalten.",
    upgrade_modal_description_specific:
      "Sie haben das {{resource}}-Limit des {{plan}}-Tarifs erreicht. Führen Sie ein Upgrade durch, um mehr zu erhalten.",
    upgrade_headroom_title: "Mehr {{resource}} erhalten",
    upgrade_headroom_subtitle:
      "Du nutzt {{current}} von {{max}} {{resource}} im Tarif {{plan}}. Führe ein Upgrade durch, um das Limit zu erhöhen.",
    upgrade_modal_title: "Sie haben Ihr Tariflimit erreicht",
    plan_picker_limit_subtitle:
      "Sie haben das Limit für {{resource}} in {{plan}} erreicht.",
    plan_picker_generic_subtitle: "Sie haben ein Limit Ihres Tarifs erreicht.",
    plan_picker_storage_subtitle:
      "Neue E-Mails sind pausiert, bis Sie Speicherplatz freigeben oder upgraden.",
    plan_picker_family_link: "Familientarife ansehen",
    plan_picker_individual_link: "Einzeltarife ansehen",
    plan_required_for_aliases:
      "Tarif {{plan}} erforderlich für mehr E-Mail-Aliasse",
    plan_required_for_domains:
      "Tarif {{plan}} erforderlich für mehr eigene Domains",
    plan_required_for_templates:
      "Tarif {{plan}} erforderlich für mehr E-Mail-Vorlagen",
    plan_required_for_signatures:
      "Tarif {{plan}} erforderlich für mehr Signaturen",
    plan_required_for_filters:
      "Tarif {{plan}} erforderlich für mehr eigene Filter",
    plan_required_for_categories:
      "Tarif {{plan}} erforderlich für eigene Kategorien",
    plan_required_for_linked_accounts:
      "Tarif {{plan}} erforderlich für mehr angemeldete Konten",
    plan_required_for_synced_accounts:
      "Tarif {{plan}} erforderlich für mehr synchronisierte Konten",
    plan_required_for_send_only_accounts:
      "Tarif {{plan}} erforderlich für mehr Nur-Senden-Konten",
    plan_required_for_folders: "Tarif {{plan}} erforderlich für mehr Ordner",
    plan_required_for_storage:
      "Tarif {{plan}} erforderlich für mehr Speicherplatz",
    plan_required_for_advanced_aliases:
      "Tarif {{plan}} erforderlich für erweiterte Alias-Einstellungen",
    plan_required_for_alias_photos:
      "Tarif {{plan}} erforderlich für Alias-Fotos",
    plan_required_for_alias_rules:
      "Tarif {{plan}} erforderlich für Alias-Regeln",
    plan_required_for_external_relay:
      "Tarif {{plan}} erforderlich für externe Weiterleitung",
    plan_required_for_auto_delete:
      "Tarif {{plan}} erforderlich für automatisches Leeren von Spam und Papierkorb",
    plan_required_for_auto_forwarding:
      "Tarif {{plan}} erforderlich für automatische Weiterleitung",
    plan_required_for_catch_all:
      "Tarif {{plan}} erforderlich für Catch-all-Adressen",
    plan_required_for_priority_support:
      "Tarif {{plan}} erforderlich für bevorzugten Support",
    plan_required_for_quiet_hours: "Tarif {{plan}} erforderlich für Ruhezeiten",
    plan_required_for_remove_branding:
      "Tarif {{plan}} erforderlich, um das Aster-Branding zu entfernen",
    plan_required_for_vacation_reply:
      "Tarif {{plan}} erforderlich für Abwesenheitsnotizen",
    plan_required_for_directories:
      "Tarif {{plan}} erforderlich für Alias-Verzeichnisse",
    plan_required_for_contact_merge:
      "Tarif {{plan}} erforderlich zum Zusammenführen doppelter Kontakte",
    plan_required_for_key_rotation:
      "Tarif {{plan}} erforderlich für eigene Schlüsselrotation",
    plan_required_for_encrypted_export:
      "Tarif {{plan}} erforderlich für verschlüsselten Export",
    plan_required_for_mta_sts:
      "Tarif {{plan}} erforderlich für MTA-STS-Hosting",
    plan_required_for_locked_folders:
      "Tarif {{plan}} erforderlich für passwortgeschützte Ordner",
    plan_required_for_dedicated_support:
      "Tarif {{plan}} erforderlich für persönlichen Support",
    plan_required_for_early_access:
      "Tarif {{plan}} erforderlich für frühen Zugang",
    plan_required_for_receipt_tracking:
      "Tarif {{plan}} erforderlich für Beleg- und Sendungsverfolgung",
    plan_required_for_primary_renames:
      "Tarif {{plan}} erforderlich, um Ihre Hauptadresse zu ändern",
    plan_required_for_display_address:
      "{{plan}}-Tarif für eine Anzeigeadresse erforderlich",
    plan_required_for_sender_pinning:
      "Tarif {{plan}} erforderlich für Absenderbindung",
    plan_required_for_reverse_contacts:
      "Tarif {{plan}} erforderlich für mehr Rückkontakte",
    upgrade_perk_aliases: "Mehr Aliase und benutzerdefinierte Domains",
    upgrade_perk_domains: "Erweiterte Filter, Signaturen und Vorlagen",
    upgrade_perk_features: "Urlaubsantworten, geplantes Senden und mehr",
    upgrade_perk_storage: "Mehr Speicher für jahrelange E-Mails",
    upgrade_view_plans: "Tarife ansehen",
    usage_filters: "Benutzerdefinierte Filter",
    usage_custom_categories: "Benutzerdefinierte Kategorien",
    username_placeholder: "nutzer@beispiel.de",
    vacation_n_replies_sent: "{{count}} Antworten gesendet",
    vacation_one_reply_sent: "1 Antwort gesendet",
    vacation_reply_count_one: "{{count}} Antwort gesendet",
    vacation_reply_count_other: "{{count}} Antworten gesendet",
    vacation_reply_last: "Zuletzt: {{date}}",
    vacation_reply_tab_label: "Urlaubsantwort",
    verify_all_records: "Alle Einträge verifizieren",
    view_dns_records: "DNS-Einträge anzeigen",
    search_placeholder: "Einstellungen durchsuchen...",
    theme_sync_across_devices: "Design auf allen Geräten synchronisieren",
    theme_sync_across_devices_description:
      "Schalten Sie dies aus, um auf diesem Gerät ein eigenes Design zu behalten.",
    hide_scrollbars: "Bildlaufleisten ausblenden",
    hide_scrollbars_description:
      "Blendet Bildlaufleisten auf allen Ihren Geräten aus. Sie können weiterhin durch Listen und Nachrichten scrollen.",
    setup_2fa: "Einrichten",
    product_updates: "Produktneuigkeiten",
    product_updates_description:
      "Erhalten Sie eine Nachricht, wenn Aster ein wichtiges Update veröffentlicht",
    product_updates_info:
      "Sicherheits- und Richtlinienhinweise kommen immer an, auch wenn dies ausgeschaltet ist. Aster erfasst nicht, ob Sie diese Nachrichten öffnen oder darin klicken.",
    product_updates_turned_off:
      "Produktneuigkeiten sind ausgeschaltet. Sie können sie hier wieder einschalten.",
    product_updates_save_failed:
      "Ihre Einstellung für Produktneuigkeiten wurde nicht gespeichert. Versuchen Sie es erneut.",
    special_offers: "Sonderangebote",
    special_offers_description:
      "Gelegentlich vergünstigte Tarifangebote in der App anzeigen. Wenn dies ausgeschaltet ist, sehen Sie keine Angebote und werden in den Angebotsergebnissen nicht mitgezählt.",
    special_offers_save_failed:
      "Ihre Einstellung für Sonderangebote wurde nicht gespeichert. Versuchen Sie es erneut.",
    criterion_passkey: "Passkey registriert",
    criterion_recovery_codes: "Wiederherstellungscodes gespeichert",
    criterion_read_receipts_off: "Lesebestätigungen aus",
    send_read_receipts_label: "Lesebestätigungen senden",
    send_read_receipts_description:
      "Absender erfahren, wann Sie ihre Nachrichten öffnen.",
    alias_captcha_required:
      "Lösen Sie das Captcha, um einen Alias zu erstellen.",
    attach_public_key_title: "Öffentlichen Schlüssel an jede E-Mail anhängen",
    attach_public_key_description:
      "Fügt deinen öffentlichen PGP-Schlüssel als .asc-Datei hinzu, wenn du einen Schlüssel für die Absenderadresse hast. Geplante E-Mails enthalten ihn nicht.",
    obscure_subject_title: "Betreff bei verschlüsselter Mail ausblenden",
    obscure_subject_description:
      "Ersetzt den sichtbaren Betreff durch drei Punkte, wenn eine Nachricht verschlüsselt ist, und überträgt den echten Betreff im verschlüsselten Teil",
    info_obscure_subject_title: "Betreff bei verschlüsselter Mail ausblenden",
    info_obscure_subject_description:
      "Betreffzeilen werden normalerweise unverschlüsselt übertragen, sodass jeder, der die Nachricht weiterleitet, sie lesen kann. Ist diese Option aktiv, verlässt eine verschlüsselte Nachricht Ihr Postfach mit drei Punkten anstelle des Betreffs, und der echte Betreff ist im verschlüsselten Teil geschützt. Empfänger, deren Mailprogramm geschützte Kopfzeilen unterstützt, sehen den echten Betreff. Alle anderen sehen drei Punkte in der Liste und finden den Betreff oben in der Nachricht. Aktivieren Sie die Option nur, wenn Sie diesen Kompromiss akzeptieren.",
    browse_folder: "Ordner auswählen",
    money_back_guarantee: "30 Tage Geld-zurück-Garantie",
    plan_every_plan_includes:
      "Jeder Tarif enthält Ende-zu-Ende-Verschlüsselung, Zero-Access-Speicher und Open-Source-Apps.",
    cancel_anytime: "Jederzeit kündbar",
    billed_annually: "jährliche Abrechnung",
    save_annually_hint: "Sparen Sie 20 % im Jahresabo",
    billing_checkout_cancelled:
      "Bezahlvorgang abgebrochen. Es wurde nichts abgebucht. Sie können es jederzeit in den Einstellungen erneut versuchen.",
    upgrade_resume_title: "Schließen Sie Ihr Upgrade ab",
    upgrade_resume_description:
      "Sie haben den Bezahlvorgang vor der Zahlung verlassen. Machen Sie dort weiter, wo Sie aufgehört haben.",
    referral_your_discount: "Ihr Rabatt",
    referral_discount_active: "Aktiv",
    referral_discount_redeemed: "Eingelöst",
    referral_discount_expired: "Abgelaufen",
    referral_discount_auto_apply:
      "Wird beim Bezahlen automatisch angewendet. Sie müssen ihn nicht eingeben.",
    referral_discount_expires: "Läuft am {{ date }} ab",
    invite_storage_line:
      "Sie beide erhalten {{ amount }} zusätzlichen Speicher",
    invite_storage_note:
      "Erstellen Sie Ihr kostenloses Konto über diesen Link. Der Speicher landet auf beiden Konten, sobald Sie Ihres nutzen.",
    invite_discount_note:
      "Dazu {{ percent }}% Rabatt, falls Sie später auf einen kostenpflichtigen Tarif wechseln.",
    invite_cta_create_account_storage: "Kostenloses Konto erstellen",
    invite_friends: "Freunde einladen",
    invite_sidebar_earned: "{{ amount }} erhalten",
    referral_storage_headline:
      "Erhalten Sie {{ amount }} Speicher für jeden Freund, der beitritt",
    referral_storage_subhead:
      "Ihr Freund erhält ebenfalls {{ amount }}. Der Speicher kommt an, sobald er sein Konto nutzt, bis zu {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} erhalten",
    referral_active_referrals: "Aktiv",
    referral_share_button: "Einladung teilen",
    referral_show_qr: "QR-Code anzeigen",
    referral_hide_qr: "QR-Code ausblenden",
    referral_qr_hint:
      "Richten Sie eine Handykamera auf diesen Code, um die Einladung zu öffnen.",
    referral_qr_alt: "QR-Code für Ihren Aster Mail Einladungslink",
    referral_share_title: "Komm zu mir auf Aster Mail",
    referral_share_message:
      "Ich nutze Aster Mail für Ende-zu-Ende-verschlüsselte E-Mails. Registrieren Sie sich über meinen Link, dann erhalten wir beide {{ amount }} zusätzlichen Speicher.",
    referral_shared: "Einladung geteilt",
    referral_message_copied: "Einladungstext kopiert",
    referral_bonus_gauge_label: "Erhaltener Speicher",
    referral_bonus_max: "Maximum: {{ value }}",
    referral_status_active: "Aktiv",
    referral_email_all_contacts_hint:
      "Sendet eine Nachricht an jeden Kontakt in Ihrem Adressbuch.",
    referral_claim_title: "Wurden Sie eingeladen?",
    referral_claim_description:
      "Geben Sie den Code aus Ihrer Einladung ein, dann erhalten Sie beide {{ amount }} zusätzlichen Speicher. Sie haben bis zum {{ date }} Zeit, ihn hinzuzufügen.",
    referral_claim_placeholder: "Einladungscode",
    referral_claim_button: "Code hinzufügen",
    referral_claim_success:
      "Einladung hinzugefügt. Ihr Speicher kommt an, sobald Sie Aster Mail ein paar Tage genutzt haben.",
    referral_claim_invalid: "Dieser Einladungscode ist ungültig.",
    referral_commission_headline:
      "Verdienen Sie {{ percent }} % an jeder Zahlung Ihrer Freunde",
    referral_commission_subhead:
      "Teilen Sie Ihren Link. Sobald ein Freund ein Abo abschließt, erhalten Sie einen Anteil an jeder seiner Zahlungen, solange das Abo besteht.",
    referral_step_earn_commission:
      "Sobald sie ein Abo abschließen, erhalten Sie {{ percent }} % von jeder ihrer Zahlungen.",
    referral_share_message_plain:
      "Ich nutze Aster Mail für Ende-zu-Ende-verschlüsselte E-Mails. Registrieren Sie sich über meinen Link.",
    referral_email_body_plain:
      "Hallo,\n\nich nutze Aster Mail seit einer Weile und bin sehr zufrieden. Ihre E-Mails werden verschlüsselt mit Schlüsseln gespeichert, die nur Sie besitzen, sodass die Betreiber Ihr Postfach nicht lesen können.\n\nWenn Sie es ausprobieren möchten, hier ist mein Einladungslink:\n\n{{ referral_link }}\n\nViele Grüße",
    referral_claim_window_closed:
      "Der Zeitraum, in dem sich ein Einladungscode zu diesem Konto hinzufügen lässt, ist abgelaufen.",
    referral_claim_already:
      "Für dieses Konto liegt bereits eine Einladung vor.",
    referral_claim_self:
      "Sie können Ihren eigenen Einladungscode nicht verwenden.",
    domain_purchase_not_released:
      "Domain-Käufe sind noch nicht verfügbar. Sie kommen in einem zukünftigen Update.",
    domain_step_ownership_title:
      "Weisen Sie nach, dass Ihnen diese Domain gehört",
    domain_step_mx_title: "E-Mails an Ihre Domain empfangen",
    domain_step_spf_title: "Aster erlauben, für Sie E-Mails zu senden",
    domain_step_dkim_title: "Ausgehende Mail signieren",
    domain_step_dmarc_title: "Verhindern, dass andere sich als Sie ausgeben",
    domain_step_tlsrpt_title: "Berichte zu Verschlüsselungsfehlern erhalten",
    domain_health_ok_title: "{{domain}} funktioniert",
    domain_connect_field_type: "Typ",
    domain_connect_host_blank: "Leer lassen oder @ eingeben",
    domain_connect_at_hint:
      "@ steht für {{domain}} selbst. Wenn dein DNS-Anbieter @ nicht akzeptiert, lass dieses Feld leer.",
    domain_connect_status_found: "Gefunden",
    domain_connect_record_found: "Eintrag gefunden",
    domain_connect_moving_next: "Weiter zum nächsten Schritt",
    domain_connect_not_found_title: "Noch nicht gefunden",
    domain_connect_not_found_body:
      "DNS-Änderungen können einige Minuten dauern. Prüfen Sie es gleich noch einmal.",
    domain_connect_progress:
      "{{verified}} von {{total}} Einträgen verifiziert.",
    domain_connect_using_domain: "Aster verwendet {{domain}}",
    domain_connect_howto_signin:
      "Melden Sie sich dort an, wo Sie das DNS Ihrer Domain verwalten. Das ist meist der Anbieter, bei dem Sie die Domain gekauft haben.",
    domain_connect_howto_open:
      "Öffnen Sie die DNS-Einstellungen und fügen Sie einen neuen Eintrag hinzu.",
    domain_connect_howto_fill:
      "Wählen Sie {{type}} als Eintragstyp und kopieren Sie Hostname und Wert von oben in die passenden Felder.",
    domain_connect_howto_fill_mx:
      "Wählen Sie MX als Eintragstyp und kopieren Sie Hostname, Priorität und Mailserver von oben in die passenden Felder.",
    domain_connect_howto_save:
      "Speichern Sie den Eintrag und klicken Sie dann auf Jetzt prüfen.",
    domain_connect_ownership_description:
      "Fügen Sie diesen TXT-Eintrag hinzu, damit Aster bestätigen kann, dass die Domain Ihnen gehört. Die anderen Einträge werden geprüft, sobald dieser gefunden wurde.",
    domain_connect_status_missing: "Noch nicht gefunden",
    domain_connect_status_checking: "Wird geprüft",
    domain_connect_status_waiting: "Noch nicht geprüft",
    domain_connect_how_to: "So fügen Sie ihn hinzu",
    domain_connect_intro:
      "Verwenden Sie eine eigene Domain für Ihre E-Mail-Adressen. Danach fügen Sie einige DNS-Einträge hinzu, und Aster prüft sie für Sie.",
    domain_connect_no_domain: "Sie haben keine Domain?",
    domain_connect_buy_link: "Bei Aster kaufen",
    domain_connect_title: "{{domain}} verbinden",
    domain_connect_done_title: "{{domain}} ist verbunden",
    domain_connect_done_body:
      "Ihre Domain ist bereit. Sie können jetzt Adressen mit ihr erstellen.",
    domain_connect_saved_note: "Alle erforderlichen Einträge sind vorhanden.",
    domain_connect_finish_later: "Später fertigstellen",
    domain_connect_check_now: "Jetzt prüfen",
    domain_health_ok_body:
      "Sie können mit dieser Domain E-Mails senden und empfangen, und Ihre Nachrichten sind signiert, damit sie im Posteingang landen.",
    domain_health_warning_title:
      "E-Mail funktioniert, landet aber möglicherweise im Spam",
    domain_health_warning_body:
      "Sie empfangen E-Mails auf dieser Domain. Erledigen Sie die Punkte unten, damit auch Ihre gesendeten Nachrichten als vertrauenswürdig gelten.",
    domain_health_critical_title: "Sie empfangen keine E-Mails",
    domain_health_critical_body:
      "An diese Domain gesendete Mail erreicht Aster nicht. Beheben Sie den Punkt unten, dann läuft die Zustellung binnen Minuten wieder.",
    domain_health_unknown_title: "Ihr DNS konnte nicht gelesen werden",
    domain_health_unknown_body:
      "Meist wurden die Einträge kürzlich geändert und haben sich noch nicht verbreitet. Aster prüft weiter.",
    domain_health_recheck: "Jetzt prüfen",
    domain_health_checking: "Wird geprüft",
    domain_health_last_checked: "Zuletzt geprüft um {{when}}",
    domain_health_auto_checking:
      "Wird automatisch alle paar Sekunden erneut geprüft",
    domain_check_mx_label: "E-Mail-Empfang",
    domain_check_spf_label: "Sendeberechtigung",
    domain_check_dkim_label: "Nachrichtensignatur",
    domain_check_dmarc_label: "Schutz vor Identitätsfälschung",
    domain_check_mx_pass:
      "An diese Domain gesendete E-Mails kommen in Ihrem Aster-Posteingang an.",
    domain_check_spf_pass:
      "Andere Anbieter akzeptieren Mail, die Aster für Sie sendet.",
    domain_check_dkim_pass:
      "Ihre ausgehende Mail ist signiert und gilt daher nicht als gefälscht.",
    domain_check_dmarc_pass:
      "Niemand sonst kann E-Mails im Namen Ihrer Domain senden.",
    domain_check_unknown:
      "Dieser Eintrag konnte noch nicht gelesen werden. Wird weiter geprüft.",
    domain_check_generic_failure:
      "Dieser Eintrag ist noch nicht korrekt eingerichtet. Fügen Sie den Eintrag unten hinzu.",
    domain_reason_mx_missing:
      "Noch kann Ihnen niemand schreiben. Ihre Domain hat keine Mailroute, daher kommen Nachrichten an den Absender zurück.",
    domain_reason_mx_points_elsewhere:
      "Mail geht an Ihren alten Anbieter, nicht an Aster. Entfernen Sie die alten MX-Einträge, damit Nachrichten in diesem Postfach ankommen.",
    domain_reason_mx_shared:
      "Ein Teil Ihrer E-Mails geht möglicherweise an {{detail}} statt an Aster, weil dieser MX-Eintrag die gleiche oder eine höhere Priorität hat. Entfernen Sie ihn, damit alle E-Mails in diesem Postfach ankommen.",
    domain_reason_spf_missing:
      "Ihre gesendete Mail kann abgelehnt oder als Spam markiert werden, weil anderen Anbietern nichts sagt, dass Aster für Sie senden darf.",
    domain_reason_spf_missing_include:
      "Ihre Domain hat bereits einen SPF-Eintrag, in dem Aster jedoch fehlt. Ergänzen Sie Aster, sonst kann Ihre gesendete Mail abgelehnt werden.",
    domain_reason_spf_duplicate_records:
      "Sie haben mehr als einen SPF-Eintrag. Anbieter ignorieren dann alle, fassen Sie sie also zu einem Eintrag zusammen.",
    domain_reason_dkim_missing_or_stale:
      "Ihre ausgehende Mail ist unsigniert und wirkt dadurch gefälscht. Fügen Sie den Signatureintrag hinzu, damit Ihrer Mail vertraut wird.",
    domain_hint_dkim_truncated:
      "Ihr DKIM-Eintrag ist abgeschnitten. Das passiert, wenn ein DNS-Anbieter Werte auf 255 Zeichen begrenzt. Fügen Sie den vollständigen Wert ein oder verwenden Sie einen kürzeren Schlüssel.",
    domain_hint_dkim_quoted:
      "Ihr DKIM-Eintrag enthält Anführungszeichen. Entfernen Sie sie und fügen Sie den Wert in einer Zeile ein.",
    domain_hint_dkim_other_key:
      "Ihr DKIM-Eintrag enthält einen anderen Schlüssel. Ersetzen Sie seinen Wert durch den hier angezeigten.",
    domain_reason_dmarc_missing:
      "Jeder kann E-Mails im Namen Ihrer Domain senden. Fügen Sie diesen Eintrag hinzu, sobald die beiden oben funktionieren.",
    domain_fix_show_record: "Hinzuzufügenden Eintrag anzeigen",
    domain_fix_hide_record: "Eintrag ausblenden",
    domain_provider_detected: "Ihr DNS wird von {{provider}} verwaltet",
    domain_provider_open: "{{provider}} öffnen",
    crypto_rate_notice:
      "Wenn Sie eine Währung wählen, sichern wir einen Wechselkurs und zeigen Ihnen den genauen Betrag, den Sie senden müssen. Der Kurs gilt in allen Netzwerken 60 Minuten. Es wird nichts abgebucht, bevor Sie die Zahlung selbst senden.",
    crypto_exchange_warning:
      "Zahlen Sie aus einer Wallet, die Ihnen gehört. Wenn Sie Geld von einer Börse oder einem Tauschdienst senden, kommt die Zahlung von einer Adresse, die nicht Ihre ist, und der Zahlungsdienstleister kann sie Ihrer Bestellung nicht zuordnen. Schließen Sie die Zahlung innerhalb der auf der Checkout-Seite angezeigten Zeit ab.",
    crypto_energy_toggle: "Energieverbrauch dieser Netzwerke",
    crypto_energy_btc:
      "Bitcoin: geschätzt 700 bis 1.400 kWh pro Transaktion. Quelle: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: geschätzt 0,01 bis 0,05 kWh pro Transaktion; Netzwerke, die darauf abrechnen, etwa Base, brauchen noch weniger. Quelle: Ethereum Foundation, unter Berufung auf CCRI, 2026.",
    crypto_energy_l2:
      "Netzwerke, die Transaktionen bündeln und gemeinsam auf Ethereum abrechnen, etwa Base, verbrauchen deutlich weniger als eine Transaktion im Ethereum-Mainnet. Uns liegt keine Primärquelle vor, für die wir mit einer einzelnen Zahl einstehen würden, daher veröffentlichen wir keine.",
    crypto_energy_xmr:
      "Monero: Proof of Work, geschürft auf Allzweckprozessoren. Wir haben keine aktuelle Zahl gefunden, für die wir einstehen würden, daher veröffentlichen wir keine.",
    crypto_energy_caveat:
      "Das sind Schätzungen Dritter und keine eigenen Messungen, und Zahlen pro Transaktion sind umstritten. Wir machen keine Umweltaussage zu einer Zahlungsmethode.",
    crypto_native_rate_label: "Wechselkurs",
    crypto_native_last_checked_label: "Zuletzt geprüft",
    crypto_native_rate_value: "Verwendeter Kurs: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Wählen Sie eine Münze, um Ihren Wechselkurs festzulegen. Die Zahlung senden Sie danach selbst aus Ihrer eigenen Wallet.",
    feature_1000_emails: "1.000 E-Mails",
    fam_kids_tab: "Kinder",
    fam_kids_title: "Reservierte Adressen für Kinder",
    fam_kids_subtitle:
      "Reservieren Sie jetzt eine Adresse für Ihr Kind, das die Einrichtung später mit einem eigenen Passwort abschließt.",
    fam_kids_seats_used: "{{used}} von {{max}} Familienplätzen belegt",
    fam_kids_reserve_btn: "Adresse reservieren",
    fam_kids_seats_full:
      "Ihre Familiengruppe ist voll. Geben Sie einen Platz frei, um eine weitere Adresse zu reservieren.",
    fam_kids_empty: "Noch keine reservierten Adressen.",
    fam_kids_username_label: "Adresse",
    fam_kids_username_ph: "Benutzername des Kindes",
    fam_kids_info_title: "Reservierte Kinderadressen",
    fam_kids_info_desc:
      "Die Adresse ist für Ihr Kind reserviert und für alle anderen gesperrt. Später schließen Ihr Kind oder Sie die Einrichtung mit einem privaten Passwort ab. Dadurch entsteht ein echtes Zero-Access-Konto, das automatisch Ihrer Familie beitritt.",
    fam_kids_nickname_label: "Spitzname (optional)",
    fam_kids_nickname_ph: "zum Beispiel Jonas",
    fam_kids_storage_label: "Speicher für diese Adresse",
    fam_kids_checking: "Verfügbarkeit wird geprüft ...",
    fam_kids_available: "Verfügbar",
    fam_kids_taken: "Bereits vergeben",
    fam_kids_reserved_taken: "Bereits reserviert",
    fam_kids_invalid: "Kein gültiger Benutzername",
    fam_kids_consent_label:
      "Ich bestätige, dass ich Elternteil oder gesetzliche Vertretung dieses Kindes bin, und willige in die Erstellung eines Kontos ein.",
    fam_kids_consent_required:
      "Bestätigen Sie die Zustimmung der Eltern, um fortzufahren.",
    fam_kids_link_hint:
      "Wer den Link hat, kann diese Adresse einrichten. Teilen Sie ihn nur mit Ihrem Kind und erzeugen Sie ihn neu, wenn er nach außen gelangt.",
    fam_kids_create: "Reservieren",
    fam_kids_creating: "Wird reserviert ...",
    fam_kids_cancel: "Abbrechen",
    fam_kids_created: "Adresse reserviert, Link kopiert",
    fam_kids_address_reserved: "Adresse reserviert",
    fam_kids_create_failed:
      "Diese Adresse konnte nicht reserviert werden. Versuchen Sie es erneut.",
    fam_kids_copy_link: "Einrichtungslink kopieren",
    fam_kids_link_copied: "Einrichtungslink kopiert",
    fam_kids_regenerate: "Link neu erzeugen",
    fam_kids_regenerated: "Neuer Link erzeugt",
    fam_kids_setup_now: "Jetzt einrichten",
    fam_kids_release: "Freigeben",
    fam_kids_released: "Reservierung freigegeben",
    fam_kids_release_confirm:
      "Diese reservierte Adresse freigeben? Sie steht dann wieder allen zur Verfügung.",
    fam_kids_status_reserved: "Reserviert",
    fam_kids_status_claimed: "Aktiv",
    fam_kids_claimed_active: "Konto eingerichtet und Ihrer Familie beigetreten",
    fam_kids_load_failed:
      "Reservierungen konnten nicht geladen werden. Versuchen Sie es erneut.",
    fam_kids_claim_setup_for: "{{address}} wird eingerichtet",
    fam_kids_claim_intro:
      "Wählen Sie ein Passwort, um die Einrichtung dieser Familienadresse abzuschließen.",
    fam_kids_claim_invalid_title: "Dieser Link ist nicht mehr gültig",
    fam_kids_claim_invalid_body:
      "Dieser Link ist abgelaufen, wurde bereits verwendet oder zurückgezogen. Bitten Sie die Familienverwaltung um einen neuen Link.",
    fam_kids_claim_signed_in_title:
      "Sie sind in einem anderen Konto angemeldet",
    fam_kids_claim_signed_in_body:
      "Dieser Link richtet ein neues Kinderkonto ein. Öffnen Sie ihn in einem privaten oder Inkognito-Fenster oder kopieren Sie ihn, um ihn auf dem Gerät Ihres Kindes zu verwenden.",
    fam_kids_release_modal_title: "Diese Adresse freigeben?",
    fam_kids_release_modal_body:
      "{{address}} steht dann wieder allen zur Registrierung offen. Das lässt sich nicht rückgängig machen.",
    fam_kids_release_btn: "Freigeben",
    fam_org_event_address_reserved: "Adresse reserviert",
    fam_org_event_reservation_released: "Reservierung freigegeben",
    fam_org_event_shared_mailbox_created: "Gemeinsames Postfach erstellt",
    fam_org_event_shared_mailbox_deleted: "Gemeinsames Postfach gelöscht",
    fam_org_event_shared_mailbox_grant_added:
      "Zugriff auf gemeinsames Postfach gewährt",
    fam_org_event_shared_mailbox_grant_revoked:
      "Zugriff auf gemeinsames Postfach entzogen",
    fam_org_event_shared_mailbox_rotated:
      "Schlüssel des gemeinsamen Postfachs erneuert",
    fam_org_event_consent_request_created: "Zustimmung angefragt",
    fam_org_event_consent_declined: "Zustimmung abgelehnt",
    fam_org_event_consent_all_accepted: "Zustimmung abgeschlossen",
    fam_org_activity_address_reserved:
      "{{actor}} hat eine Adresse für ein Kind reserviert",
    fam_org_activity_reservation_released:
      "{{actor}} hat eine reservierte Adresse freigegeben",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} hat ein gemeinsames Postfach erstellt",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} hat ein gemeinsames Postfach gelöscht",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} hat Zugriff auf ein gemeinsames Postfach gewährt",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} hat den Zugriff auf ein gemeinsames Postfach entzogen",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} hat die Schlüssel eines gemeinsamen Postfachs erneuert",
    fam_org_activity_group_member_added:
      "{{actor}} hat {{target}} zu einer Gruppe hinzugefügt",
    fam_org_activity_group_member_added_generic:
      "{{actor}} hat jemanden zu einer Gruppe hinzugefügt",
    fam_org_activity_group_member_removed:
      "{{actor}} hat {{target}} aus einer Gruppe entfernt",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} hat jemanden aus einer Gruppe entfernt",
    fam_org_activity_consent_request_created:
      "{{actor}} hat um Zustimmung gebeten",
    fam_org_activity_consent_declined:
      "{{actor}} hat eine Zustimmungsanfrage abgelehnt",
    fam_org_activity_consent_all_accepted:
      "Alle haben der Zustimmungsanfrage zugestimmt",
    sign_out_everywhere_success_one:
      "Von {{count}} weiteren Sitzung abgemeldet",
    sign_out_everywhere_success_other:
      "Von {{count}} weiteren Sitzungen abgemeldet",
    deleted_emails_count_one: "{{count}} E-Mail gelöscht",
    deleted_emails_count_other: "{{count}} E-Mails gelöscht",
    external_account_count_one: "{{count}} externes Konto",
    external_account_count_other: "{{count}} externe Konten",
    email_count_one: "{{count}} E-Mail",
    email_count_other: "{{count}} E-Mails",
    allowed_senders_count_one: "{{count}} zugelassener Absender",
    allowed_senders_count_other: "{{count}} zugelassene Absender",
    blocked_senders_count_one: "{{count}} blockierter Absender",
    blocked_senders_count_other: "{{count}} blockierte Absender",
    plan_domains_count_one: "{{count}} Domain",
    plan_domains_count_other: "{{count}} Domains",
    forwarding_rules_count_one: "{{count}} Weiterleitungsregel",
    forwarding_rules_count_other: "{{count}} Weiterleitungsregeln",
    export_complete_errors_one:
      "{{count}} Nachricht konnte nicht exportiert werden.",
    export_complete_errors_other:
      "{{count}} Nachrichten konnten nicht exportiert werden.",
    export_complete_skipped_undecryptable_one:
      "{{count}} Nachricht konnte nicht entschlüsselt werden und fehlt in diesem Archiv.",
    export_complete_skipped_undecryptable_other:
      "{{count}} Nachrichten konnten nicht entschlüsselt werden und fehlen in diesem Archiv.",
    export_complete_skipped_attachments_one:
      "{{count}} Anhang konnte nicht entschlüsselt werden und fehlt in diesem Archiv.",
    export_complete_changed_attachments_one:
      "{{count}} Anhang stimmt nicht mit den Dateien überein, die mit der zugehörigen Nachricht gesendet wurden. Er ist trotzdem in diesem Archiv enthalten.",
    export_complete_skipped_attachments_other:
      "{{count}} Anhänge konnten nicht entschlüsselt werden und fehlen in diesem Archiv.",
    export_complete_changed_attachments_other:
      "{{count}} Anhänge stimmen nicht mit den Dateien überein, die mit den zugehörigen Nachrichten gesendet wurden. Sie sind trotzdem in diesem Archiv enthalten.",
    fam_consent_body_one:
      "Diese Änderung gilt für Ihren gesamten Familientarif. Aster sendet eine Zustimmungsanfrage an {{count}} Mitglied. Die Änderung wird erst wirksam, wenn alle Mitglieder zugestimmt haben.",
    fam_consent_body_other:
      "Diese Änderung gilt für Ihren gesamten Familientarif. Aster sendet eine Zustimmungsanfrage an {{count}} Mitglieder. Die Änderung wird erst wirksam, wenn alle Mitglieder zugestimmt haben.",
    purge_confirm_message_one:
      "Dadurch wird {{count}} aus {{email}} importierte E-Mail endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    purge_confirm_message_other:
      "Dadurch werden alle {{count}} aus {{email}} importierten E-Mails endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    alias_export_summary_one: "{{count}} Eintrag in {{files}}.",
    alias_export_summary_other: "{{count}} Einträge in {{files}}.",
    app_lock_attempts_remaining_one: "Noch {{count}} Versuch",
    app_lock_attempts_remaining_other: "Noch {{count}} Versuche",
    vacation_reply_count: "{{count}} Antworten gesendet",
    vacation_n_replies_sent_one: "{{count}} Antwort gesendet",
    vacation_n_replies_sent_other: "{{count}} Antworten gesendet",
    dev_databases_count: "{{count}} Datenbanken",
    fam_org_activity_events_one: "{{count}} Ereignis",
    fam_org_activity_events_other: "{{count}} Ereignisse",
    family_activity_events_one: "{{count}} Ereignis",
    family_activity_events_other: "{{count}} Ereignisse",
    fam_org_2fa_banner_one:
      "{{count}} Mitglied hat die Zwei-Faktor-Authentifizierung nicht aktiviert",
    fam_org_2fa_banner_other:
      "{{count}} Mitglieder haben die Zwei-Faktor-Authentifizierung nicht aktiviert",
    family_security_warning_2fa_one:
      "{{count}} Mitglied hat die Zwei-Faktor-Authentifizierung nicht aktiviert",
    family_security_warning_2fa_other:
      "{{count}} Mitglieder haben die Zwei-Faktor-Authentifizierung nicht aktiviert",
    fam_org_sec_session_count_one: "{{count}} aktive Sitzung",
    fam_org_sec_session_count_other: "{{count}} aktive Sitzungen",
    fam_org_stat_seats_available_one: "{{count}} Platz verfügbar",
    fam_org_stat_seats_available_other: "{{count}} Plätze verfügbar",
    fam_org_members_count_one:
      "{{used}} von {{max}} Plätzen belegt, {{count}} Platz verfügbar",
    fam_org_members_count_other:
      "{{used}} von {{max}} Plätzen belegt, {{count}} Plätze verfügbar",
    account_enabled_tooltip: "Dieses Konto wird synchronisiert.",
    account_pause_tooltip: "Synchronisierung pausieren",
    account_paused_tooltip:
      "Die Synchronisierung für dieses Konto ist pausiert.",
    account_resume_tooltip: "Synchronisierung fortsetzen",
    app_password_create_link: "App-Passwort erstellen",
    app_password_required: "App-Passwort erforderlich",
    category_info_newsletters:
      "Übersichten und Verteiler, die Sie abonniert haben.",
    category_info_transactions:
      "Bestellungen, Zahlungen und Belege von Shops und Diensten.",
    category_newsletters: "Newsletter",
    category_transactions: "Einkäufe",
    checkout_abandon_confirm: "Zahlung abbrechen",
    checkout_abandon_keep: "Weiter bezahlen",
    checkout_abandon_message:
      "Ihre Rechnung wird storniert und nichts wird abgebucht. Sie können jederzeit neu beginnen.",
    checkout_abandon_title: "Diese Zahlung abbrechen?",
    checkout_add_promo: "Gutscheincode hinzufügen",
    checkout_amount_due: "Fälliger Betrag",
    checkout_offer_switch_term:
      "Wechseln Sie zu {{term}} und erhalten Sie {{percent}} % Rabatt",
    checkout_offer_switch_crypto:
      "Zahlen Sie mit Krypto und erhalten Sie {{percent}} % Rabatt",
    checkout_offer_switch_card:
      "Zahlen Sie mit Karte und erhalten Sie {{percent}} % Rabatt",
    checkout_offer_renewal:
      "{{offer_price}} pro Monat für {{months}} Monate, danach {{price}} pro Monat",
    checkout_card_details: "Kartendaten",
    checkout_full_features_title: "Funktionen von {{plan}}",
    checkout_leave_warning:
      "Eine Zahlung läuft gerade. Wenn Sie die Seite jetzt verlassen, wird Ihre Zahlung nicht abgeschlossen.",
    checkout_pay_amount: "{{amount}} bezahlen",
    checkout_review_title: "Prüfen und bezahlen",
    checkout_what_you_get: "Das erhalten Sie",
    credits_method_card_note:
      "Das Guthaben wird gutgeschrieben, sobald die Zahlung durch ist.",
    credits_method_crypto_note:
      "Einmalig in Krypto bezahlen. Das Guthaben wird gutgeschrieben, sobald die Zahlung on chain bestätigt ist.",
    edit_account_tooltip: "Konto bearbeiten",
    gmail_app_password_notice:
      "Dieser Anbieter verlangt ein App-Passwort. Ihr normales Kontopasswort funktioniert nicht.",
    gmail_sync_continue: "Weiter",
    gmail_sync_intro:
      "Aster importiert alle Ihre E-Mails, einschließlich archivierter und gesendeter Nachrichten sowie Labels. Erstellen Sie zum Verbinden ein App-Passwort und fügen Sie es in Aster ein.",
    gmail_sync_note_unavailable:
      "Wenn Sie keine App-Passwörter sehen, aktivieren Sie die Bestätigung in zwei Schritten und sehen Sie noch einmal nach. App-Passwörter sind nicht verfügbar für Konten, die nur Sicherheitsschlüssel verwenden, Konten im Erweiterten Sicherheitsprogramm und manche Arbeits- oder Schulkonten.",
    gmail_sync_open_google: "Kontoeinstellungen öffnen",
    gmail_sync_setup_button: "Anleitung anzeigen",
    gmail_sync_step_1:
      "Aktivieren Sie die Bestätigung in zwei Schritten für Ihr Konto, falls sie noch nicht aktiv ist.",
    gmail_sync_step_2: "Erstellen Sie ein App-Passwort und kopieren Sie es.",
    gmail_sync_step_3:
      "Aktivieren Sie in Ihren Postfacheinstellungen „In IMAP anzeigen“ für „Alle Nachrichten“, „Gesendet“ und Ihre Labels, und setzen Sie die Ordnergrößenbeschränkung auf „Nicht beschränken“.",
    gmail_sync_step_4:
      "Geben Sie Ihre E-Mail-Adresse ein und fügen Sie das App-Passwort in Aster ein.",
    gmail_sync_title: "App-Passwort erstellen",
    gmail_wizard_app_password_error_body:
      "Ihr normales Kontopasswort funktioniert hier nicht. Aktivieren Sie die Bestätigung in zwei Schritten, erstellen Sie ein App-Passwort und fügen Sie es oben ein.",
    gmail_wizard_app_password_error_title:
      "Dieses Passwort wurde nicht akzeptiert",
    gmail_wizard_connect: "Postfach verbinden",
    gmail_wizard_password_label: "App-Passwort",
    gmail_wizard_progress: "Schritt {{current}} von {{total}}",
    gmail_wizard_reveal_password: "App-Passwort anzeigen",
    gmail_wizard_step_1_action: "Bestätigung in zwei Schritten öffnen",
    gmail_wizard_step_1_body:
      "Ihr Konto braucht die Bestätigung in zwei Schritten, bevor es App-Passwörter erstellen kann. Wenn sie schon aktiv ist, fahren Sie mit dem nächsten Schritt fort.",
    gmail_wizard_step_1_title: "Bestätigung in zwei Schritten aktivieren",
    gmail_wizard_step_2_body:
      "Geben Sie auf der Seite „App-Passwörter“ einen Namen wie Aster ein und klicken Sie auf „Erstellen“. Kopieren Sie das angezeigte 16-stellige Passwort, denn es erscheint nur einmal.",
    gmail_wizard_step_2_title: "App-Passwort erstellen",
    gmail_wizard_step_3_body:
      "Ihre Postfacheinstellungen legen fest, welche E-Mails Aster importieren kann. Aktivieren Sie auf dem Tab „Labels“ die Option „In IMAP anzeigen“ für „Alle Nachrichten“, „Gesendet“ und jedes Ihrer Labels. Setzen Sie auf dem Tab „Weiterleitung & POP/IMAP“ die Ordnergrößenbeschränkung auf „Nicht beschränken“, und klicken Sie auf „Änderungen speichern“.",
    gmail_wizard_step_3_title: "Alle E-Mails verfügbar machen",
    gmail_wizard_step_4_body:
      "Verwenden Sie die Adresse des Kontos, für das Sie das App-Passwort erstellt haben.",
    gmail_wizard_step_3_labels_action: "Label-Einstellungen öffnen",
    gmail_wizard_step_3_imap_action: "IMAP-Einstellungen öffnen",
    gmail_wizard_step_5_title: "App-Passwort einfügen",
    gmail_wizard_step_5_body:
      "Fügen Sie das App-Passwort unten ein, mit oder ohne Leerzeichen. Aster speichert es verschlüsselt und nutzt es nur, um dieses Postfach zu synchronisieren.",
    gmail_wizard_import_note:
      "Aster importiert alle Ihre E-Mails, einschließlich archivierter und gesendeter Nachrichten sowie Labels. Große Postfächer können einige Tage dauern, und Sie können Aster während des Imports weiter nutzen.",
    gmail_wizard_step_4_title: "E-Mail-Adresse eingeben",
    gmail_wizard_title: "Postfach verbinden",
    last_sync_tooltip: "Wann dieses Konto zuletzt synchronisiert wurde",
    not_synced_tooltip: "Dieses Konto wurde noch nicht synchronisiert.",
    offer_modal_action: "Angebot sichern",
    offer_modal_badge: "{{percent}} % Rabatt",
    new_domain_title: "Willkommen bei aster.me",
    new_domain_keep_title: "Ihre Adresse funktioniert weiter",
    new_domain_move_title: "Kostenlos zu aster.me wechseln",
    new_domain_move_action: "Adresse ändern",
    new_domain_cx_title: "aster.cx bleibt Ihnen erhalten",
    new_domain_terms_title: "Aktualisierte Nutzungsbedingungen",
    new_domain_terms_action: "Bedingungen lesen",
    new_domain_support_title: "Den Umzug unterstützen",
    offer_modal_dismiss: "Nicht jetzt",
    new_domain_intro:
      "aster.me ist die neue Hauptdomain von Aster Mail. Sie können sich bei mail.aster.me oder app.astermail.org anmelden und sehen dasselbe Postfach.",
    new_domain_keep_body:
      "Für {{address}} ändert sich nichts. Sie können damit weiterhin E-Mails senden und empfangen und müssen weder Ihre Kontakte informieren noch Ihre Konten aktualisieren.",
    new_domain_move_body:
      "Ihr Name ist für Sie reserviert. Sie können Ihre primäre Adresse in jedem Tarif einmal in {{address}} ändern und behalten Ihre alte Adresse.",
    new_domain_move_body_any:
      "Sie können Ihre primäre Adresse in jedem Tarif einmal in einen verfügbaren Namen auf aster.me ändern und behalten Ihre alte Adresse.",
    new_domain_cx_body:
      "Ihr Konto kann aster.cx weiterhin uneingeschränkt nutzen. Neue Konten benötigen für aster.cx-Aliasse einen kostenpflichtigen Tarif.",
    new_domain_terms_body:
      "Mit unserer neuen Website aktualisieren wir auch unsere Nutzungsbedingungen. Die aktualisierten Bedingungen gelten für alle Produkte und Domains von Aster, einschließlich aster.me.",
    new_domain_support_body:
      "Aster hat {{amount}} in diese Domain investiert. Wenn Sie Aster unterstützen möchten, wählen Sie einen kostenpflichtigen Tarif.",
    new_domain_support_paid:
      "Aster hat {{amount}} in diese Domain investiert. Ihr kostenpflichtiger Tarif unterstützt diese Arbeit. Vielen Dank.",
    offer_modal_fine_print:
      "Der Code {{code}} gilt an der Kasse. Eine Verwendung pro Konto.",
    offer_modal_first_year_note:
      "Jährliche Abrechnung. Für das erste Jahr zahlen Sie {{first}}. Nach Ablauf des Rabatts verlängert sich Ihr Tarif für {{price}} pro Jahr, bis Sie kündigen.",
    offer_modal_price_note: "Der Rabatt gilt an der Kasse.",
    offer_modal_subtitle: "Wechseln Sie günstiger zu {{plan}}.",
    offer_modal_title: "Sparen Sie {{percent}} % bei Ihrem Tarif",
    offer_upgrade_description:
      "Wählen Sie einen Tarif, um Ihren Rabatt einzulösen.",
    offer_upgrade_title: "Ihr Angebot wartet",
    plan_cat_advanced_aliases: "Erweiterte Aliasse",
    plan_cat_contacts: "Kontakte",
    plan_cat_general: "Allgemein",
    plan_cat_mail: "Mail",
    plan_cat_security: "Sicherheit",
    plan_cat_subscriptions: "Abos",
    plan_cat_support: "Support",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Alias-Massenaktionen",
    plan_f_alias_csv: "Alias-CSV-Export",
    plan_f_alias_import: "Alias-Import",
    plan_f_alias_no_cooldown: "Keine Alias-Wartezeit",
    plan_f_alias_pin: "Angeheftete Aliasse",
    plan_f_alias_transfer: "Alias-Übertragung",
    plan_f_allowlist: "Absender-Zulassungsliste",
    plan_f_biometric: "Biometrische Entsperrung",
    plan_f_blocked_senders: "Blockierte Absender",
    plan_f_contact_import: "Kontaktimport",
    plan_f_contact_sync: "Kontaktsynchronisierung (CardDAV)",
    plan_f_contacts: "Verschlüsselte Kontakte",
    plan_f_cross_platform: "Apps für Web, Desktop, Android und iOS",
    plan_f_custom_categories: "Eigene Posteingangskategorien",
    plan_f_email_export: "E-Mail-Export",
    plan_f_email_import: "E-Mail-Import",
    plan_f_expiration: "Ablaufende E-Mails",
    plan_f_folder_auto_clean: "Automatische Ordnerbereinigung",
    plan_f_folders: "Ordner und Labels",
    plan_f_sort_folders: "Ordner von A bis Z sortieren",
    plan_f_key_management: "Schlüsselverwaltung",
    plan_f_link_warnings: "Warnungen bei verdächtigen Links",
    plan_f_one_click_unsub: "Abmelden mit einem Klick",
    plan_f_password_emails: "Passwortgeschützte E-Mails",
    plan_f_pgp: "PGP-Verschlüsselung",
    plan_f_phishing: "Phishing-Schutz",
    plan_f_quick_alias_reply: "Schnelle Alias-Antwort",
    plan_f_scheduled_send: "Geplanter Versand",
    plan_f_snooze: "E-Mails zurückstellen",
    plan_f_sub_categories: "Abo-Kategorien",
    plan_f_sub_scanner: "Abo-Scanner",
    plan_f_vanguard_app_lock: "App-Sperre",
    plan_f_vanguard_lockdown_mode: "Lockdown-Modus",
    plan_f_wkd: "Web Key Directory",
    plan_tip_alias_bulk:
      "Aktivieren, deaktivieren oder löschen Sie viele Aliasse auf einmal.",
    plan_tip_alias_csv:
      "Exportiere jeden Alias mit Regeln und Status als CSV-Datei.",
    plan_tip_alias_import:
      "Übernimm Aliasse in einem Schritt von einem anderen Anbieter.",
    plan_tip_alias_no_cooldown:
      "Erstellen Sie Aliasse nacheinander, ohne dazwischen zu warten.",
    plan_tip_alias_pin:
      "Halten Sie die Aliase, die Sie am häufigsten nutzen, oben in der Liste.",
    plan_tip_alias_transfer:
      "Verschieben Sie einen Alias in ein anderes Aster-Konto, das Ihnen gehört.",
    plan_tip_allowlist:
      "Lassen Sie bestimmte Absender durch, auch wenn ein Filter sie sonst stoppen würde.",
    plan_tip_contact_sync:
      "Synchronisieren Sie Kontakte mit Kontakte unter macOS und iOS, mit DAVx5 unter Android oder mit jedem CardDAV-Client. Erfordert die Begleit-App Aster Bridge auf Ihrem Gerät.",
    plan_tip_custom_categories:
      "Erstellen Sie eigene Posteingangs-Tabs und legen Sie fest, was in welchem landet.",
    plan_tip_email_export:
      "Laden Sie Ihre E-Mails als Standardarchiv herunter, das Sie überall öffnen können.",
    plan_tip_email_import:
      "Übertragen Sie E-Mails per IMAP von einem anderen Anbieter, samt Ordnerstruktur.",
    plan_tip_expiration:
      "Legen Sie ein Datum fest, ab dem sich eine E-Mail aus der Ansicht der Empfänger löscht.",
    plan_tip_extra_alias_domains:
      "Erstellen Sie Aliasse auf weiteren Aster-Domains, nicht nur auf astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Erstellen Sie Aliasse auf weiteren Aster-Domains, nicht nur auf aster.me und astermail.org.",
    plan_tip_folder_auto_clean:
      "Löschen Sie pro Ordner alles, was älter ist als der von Ihnen festgelegte Zeitraum.",
    plan_tip_sub_scanner:
      "Finden Sie jeden Newsletter und Dienst, den Sie abonniert haben, und melden Sie sich an einer Stelle ab.",
    plan_tip_vanguard_app_lock:
      "Verlange bei jedem Öffnen von Aster den Gerätecode oder Biometrie.",
    plan_tip_vanguard_lockdown_mode:
      "Blockieren Sie externe Inhalte, externe Links und neue Absender, bis Sie dies wieder deaktivieren.",
    plan_tip_wkd:
      "Veröffentlichen Sie Ihren öffentlichen Schlüssel auf Ihrer eigenen Domain, damit jeder ihn finden und Ihnen verschlüsselt schreiben kann.",
    protocol_desc_imap:
      "Ruft neue E-Mails und Ordner ab. Änderungen werden nicht abgeglichen.",
    protocol_desc_pop3: "Ruft neue E-Mails nur aus Ihrem Posteingang ab.",
    protocol_tooltip_imap:
      "Aster ruft neue E-Mails und Ordner von diesem Konto ab. Änderungen wie Löschungen werden in keine Richtung übernommen.",
    protocol_tooltip_jmap:
      "JMAP ist ein modernes Sync-Protokoll, das nur wenige Anbieter unterstützen.",
    protocol_tooltip_pop3:
      "Aster ruft neue E-Mails nur aus dem Posteingang dieses Kontos ab. Änderungen wie Löschungen werden in keine Richtung übernommen.",
    remove_account_tooltip: "Konto entfernen",
    show_reply_buttons: "Antwortschaltflächen anzeigen",
    show_reply_buttons_description:
      "Zeigt die Schaltflächen „Antworten“ und „Weiterleiten“ unter jeder Nachricht. Du kannst weiterhin über das Nachrichtenmenü oder mit Tastenkürzeln antworten.",
    show_inbox_footer: "Fußzeile der Mailliste anzeigen",
    show_inbox_footer_description:
      "Zeigt Speichernutzung, rechtliche Links und letzte Geräteaktivität unter deiner Mailliste.",
    show_side_panel: "Seitenleiste anzeigen",
    show_side_panel_description:
      "Behalten Sie Kontakte und andere Werkzeuge in einer Leiste neben Ihren E-Mails.",
    stripe_secure_short: "Abgesichert durch Stripe",
    sync_now_tooltip: "Jetzt synchronisieren",
    upgrade_external_accounts_note:
      "Führe ein Upgrade durch, um mehr externe Konten zu verbinden.",
    usage_external_accounts: "Externe Konten",
    sidebar_layout: "Seitenleisten-Layout",
    reset_sidebar_layout: "Layout zurücksetzen",
    sidebar_mail_section_description:
      "Der Posteingang wird immer in der Seitenleiste angezeigt.",
    sidebar_show_all_folders: "Alle Ordner anzeigen",
    sidebar_show_all_folders_description:
      "Zeigt alle Ordner in der Seitenleiste an, nicht nur die ersten fünf.",
    sidebar_spam_unread_count: "Ungelesen-Zähler bei Spam anzeigen",
    sidebar_spam_unread_count_description:
      "Zeigt, wie viele Nachrichten im Spam ungelesen sind, damit echte E-Mails dort nicht unbemerkt bleiben.",
    sidebar_label_unread_count: "Ungelesen-Zähler bei Labels anzeigen",
    sidebar_label_unread_count_description:
      "Zeigt, wie viele Unterhaltungen mit dem jeweiligen Label ungelesen sind.",
    sidebar_move_section_up: "{{name}} nach oben verschieben",
    sidebar_move_section_down: "{{name}} nach unten verschieben",
    screener_tab: "Screener",
    screener_title: "Screener",
    screener_description:
      "E-Mails von Personen, von denen Sie noch nichts gehört haben, zurückhalten, bis Sie entscheiden.",
    screener_hold: "E-Mails von neuen Absendern zurückhalten",
    screener_hold_description:
      "Alle, die schon in Ihrem Postfach sind, erreichen Sie weiterhin.",
    screener_scope: "E-Mails prüfen an",
    screener_scope_description:
      "Aliasse mit Absenderbindung werden übersprungen, weil die Bindung schon festlegt, wer sie erreicht.",
    screener_scope_all: "Alle Adressen",
    screener_scope_some: "Nur bestimmte Adressen",
    screener_scope_pinned:
      "Die Absenderbindung legt schon fest, wer diesen Alias erreicht",
    screener_scope_none:
      "Wählen Sie mindestens eine Adresse oder prüfen Sie alle.",
    screener_undecided: "Wenn Sie nicht entscheiden",
    screener_undecided_description:
      "Was mit E-Mails von Absendern passiert, über die Sie nie entscheiden.",
    screener_undecided_keep: "Weiter warten",
    screener_undecided_30: "Nach 30 Tagen löschen",
    screener_undecided_90: "Nach 90 Tagen löschen",
    screener_notify: "Bei neuen Absendern benachrichtigen",
    screener_notify_description:
      "Erhalten Sie eine Benachrichtigung, wenn jemand Neues wartet.",
    screener_bypass_title: "Ohne Nachfrage durchlassen",
    screener_bypass_description:
      "E-Mails dieser Personen umgehen den Screener.",
    screener_bypass_contacts: "Personen in Ihren Kontakten",
    screener_bypass_contacts_description:
      "Wird auf Ihrem Gerät geprüft. Ihre Kontakte verlassen es nie.",
    screener_bypass_sent_to: "Personen, denen Sie geschrieben haben",
    screener_bypass_replies: "Antworten auf Ihre E-Mails",
    screener_bypass_allowlist: "Absender auf Ihrer Erlaubnisliste",
    screener_decisions_title: "Ihre Entscheidungen",
    screener_decisions_description:
      "Ändern Sie Ihre Meinung über alle, die Sie zugelassen oder blockiert haben.",
    screener_decisions_search: "Absender suchen...",
    screener_decisions_empty: "Sie haben noch über niemanden entschieden.",
    screener_decisions_no_match: "Keine Absender passen zu Ihrer Suche.",
    screener_decision_let_in: "Zugelassen",
    screener_decision_block: "Vollständig blockiert",
    screener_decision_spam: "In den Spam",
    screener_decision_label: "Entscheidung für {{email}}",
    screener_decisions_more: "Mehr anzeigen",
    screener_decisions_failed:
      "Ihre Entscheidungen konnten nicht geladen werden.",
    screener_decision_changed: "Entscheidung aktualisiert",
    screener_footer:
      "Zugelassene Absender durchlaufen weiterhin den Spamfilter. Blockierte Absender erscheinen auch unter Blockiert.",
    screener_settings_failed:
      "Screener-Einstellungen konnten nicht geladen werden.",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Teilen Sie Ihren Link und erhalten Sie Prämien",
    hint_other_mail_apps:
      "Aster Mail in Apps wie Thunderbird und Apple Mail verwenden",
    sidebar_layout_description:
      "Ziehe die Einträge in eine beliebige Reihenfolge. Schalte aus, was du nicht brauchst.",
    sidebar_more_description:
      "Einträge unter „Mehr“ bleiben verborgen, bis du den Bereich öffnest.",
    sidebar_moved:
      "{{name}} auf Position {{position}} von {{total}} verschoben",
    sidebar_drag_handle: "Ziehen, um {{name}} zu verschieben",
    category_muted_toast:
      "{{name}} stummgeschaltet. Du erhältst dafür keine Benachrichtigungen.",
    category_unmuted_toast:
      "Stummschaltung für {{name}} aufgehoben. Du erhältst wieder Benachrichtigungen.",
  },
  mail: {
    move_to_to_field: "In „An“ verschieben",
    move_to_cc_field: "In „Cc“ verschieben",
    move_to_bcc_field: "In „Bcc“ verschieben",
    recipient_options: "Optionen für {email}",
    edit_recipient_address: "Empfängeradresse bearbeiten",
    remove_recipient: "{email} entfernen",
    resize_reading_pane: "Größe des Lesebereichs ändern",
    image_size_prompt_title: "Größe der Bilder in dieser Nachricht verringern?",
    image_size_prompt_description:
      "Kleinere Bilder werden schneller gesendet und bleiben innerhalb der Größenlimits anderer E-Mail-Anbieter. Die Originalgröße behält jedes Detail.",
    image_size_reduce: "Bildgröße verringern",
    image_size_original: "Originalgröße behalten",
    link_menu_open: "Link öffnen",
    link_menu_copy: "Link kopieren",
    image_viewer_title: "Bild",
    image_menu_view: "Bild anzeigen",
    image_menu_copy_link: "Linkadresse kopieren",
    image_menu_copy: "Bild kopieren",
    image_menu_save: "Bild speichern",
    image_copied: "Bild in die Zwischenablage kopiert",
    image_copy_failed:
      "Das Bild konnte nicht kopiert werden. Versuchen Sie es erneut.",
    image_save_failed:
      "Das Bild konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    alias_view_sent: "Gesendete Nachrichten anzeigen",
    alias_direction_label: "Nachrichtenrichtung",
    alias_direction_all: "Alle",
    alias_direction_received: "Empfangen",
    alias_direction_sent: "Gesendet",
    alias_sent_indexing: "Ältere gesendete Nachrichten werden noch indexiert.",
    sender_identity_rotated:
      "Die Verschlüsselungsidentität dieses Absenders hat sich seit Ihrem letzten Nachrichtenaustausch geändert. Wenn Sie das nicht erwartet haben, bestätigen Sie es auf einem anderen Weg mit dieser Person.",
    sender_identity_downgraded:
      "Die Nachrichten dieses Absenders sind nicht mehr durch Post-Quanten-Verschlüsselung geschützt. Wenn Sie das nicht erwartet haben, bestätigen Sie es auf einem anderen Weg mit dieser Person.",
    accept_handshake_change: "Änderung akzeptieren",
    accept_handshake_change_failed:
      "Die Änderung konnte nicht gespeichert werden. Wählen Sie „Änderung akzeptieren“, um es erneut zu versuchen.",
    recipient_handshake_lowered:
      "{{email}} verwendet jetzt eine ältere Verschlüsselungsversion. Das passiert, wenn die Person eine App wie Aster Bridge hinzufügt. Ihre Nachrichten bleiben Ende-zu-Ende-verschlüsselt und behalten den Post-Quanten-Schutz. Wenn Sie das nicht erwartet haben, bestätigen Sie es auf einem anderen Weg mit dieser Person.",
    recipient_handshake_unsigned:
      "Aster konnte die Kontosignatur der Schlüssel von {{email}} nicht überprüfen. Bestätigen Sie die Identität dieser Person auf einem anderen Weg, bevor Sie vertrauliche Inhalte senden.",
    recipient_handshake_older_opening:
      "Eine Nachricht von {{email}} verwendet eine ältere Verschlüsselungsversion. Das passiert, wenn die Person aus einer App wie Aster Bridge sendet. Nachrichten zwischen Ihnen bleiben Ende-zu-Ende-verschlüsselt und behalten den Post-Quanten-Schutz. Wenn Sie das nicht erwartet haben, bestätigen Sie es auf einem anderen Weg mit dieser Person.",
    recipient_lane_key_missing:
      "Aster findet den aktuellen Wiederherstellungsschlüssel für {{email}} nicht. Ihre Nachrichten an diese Person enthalten deshalb keine Wiederherstellungskopie. Sie bleiben Ende-zu-Ende-verschlüsselt. Wenn Sie das nicht erwartet haben, klären Sie es auf einem anderen Weg mit dieser Person.",
    recipient_identity_downgraded:
      "Nachrichten an {{email}} sind nicht mehr durch Post-Quanten-Verschlüsselung geschützt. Wenn Sie das nicht erwartet haben, bestätigen Sie es auf einem anderen Weg mit dieser Person.",
    sender_identity_unreadable:
      "Der gespeicherte Verschlüsselungsschlüssel dieses Absenders kann auf diesem Gerät nicht gelesen werden, daher lässt sich diese Nachricht nicht verifizieren. Bestätigen Sie den Schlüssel auf anderem Weg mit dieser Person und wählen Sie dann „Neuem Schlüssel vertrauen“.",
    repeated_delivery:
      "Diese Nachricht ist mehr als einmal eingegangen. Wenn Sie keine zweite Kopie erwartet haben, lassen Sie sie sich vom Absender auf anderem Weg bestätigen.",
    sender_identity_unverified:
      "Es lässt sich nicht verifizieren, dass diese Nachricht von diesem Absender stammt. Wenn Sie sie nicht erwartet haben, bestätigen Sie sie auf anderem Weg mit dieser Person.",
    sender_identity_mismatch:
      "Diese Nachricht wurde mit einem Schlüssel verschlüsselt, der nicht zum veröffentlichten Schlüssel dieses Absenders passt. Vertrauen Sie ihr erst, wenn Sie den Schlüssel auf anderem Weg mit dieser Person bestätigt haben.",
    recipient_identity_changed:
      "Der Verschlüsselungsschlüssel von {{email}} hat sich geändert. Wenn Sie das nicht erwartet haben, bestätigen Sie die Änderung auf einem anderen Weg mit dieser Person, bevor Sie vertrauliche Inhalte senden.",
    message_password_requirements:
      "Verwenden Sie mindestens 12 Zeichen mit einer Zahl, einem Sonderzeichen oder Groß- und Kleinbuchstaben.",
    recipient_identity_unconfirmed:
      "Dieses Gerät hat den Verschlüsselungsschlüssel für {{email}} noch nicht bestätigt. Sie können ihn jederzeit bestätigen.",
    recipient_identity_untrusted:
      "Der Verschlüsselungsschlüssel für {{email}} hat sich geändert, und der neue Schlüssel kann nicht bestätigt werden. Um an diese Adresse zu senden, bestätigen Sie die Änderung auf anderem Weg und wählen Sie dann „Neuem Schlüssel vertrauen“.",
    recipient_identity_retired:
      "Der für {{email}} angebotene Verschlüsselungsschlüssel ist ein älterer, bereits ersetzter Schlüssel und kann nicht als vertrauenswürdig eingestuft werden. Um an diese Adresse zu senden, bestätigen Sie den aktuellen Schlüssel auf anderem Weg mit dieser Person.",
    sender_identity_retired:
      "Der Verschlüsselungsschlüssel dieses Absenders ist ein älterer, bereits ersetzter Schlüssel und kann nicht als vertrauenswürdig eingestuft werden. Bestätigen Sie den aktuellen Schlüssel auf anderem Weg mit dieser Person.",
    trust_new_key: "Neuem Schlüssel vertrauen",
    trust_new_key_failed:
      "Der Verschlüsselungsschlüssel hat sich geändert oder konnte nicht geprüft werden, daher wurde ihm nicht vertraut. Versuche es erneut, um den aktuellen Schlüssel zu prüfen.",
    load_all_thread_messages: "Alle Nachrichten laden",
    move_to_category: "In Kategorie verschieben",
    menu_applies_to_selection: "Gilt für {count} ausgewählte",
    menu_applies_to_all: "Gilt für alle {count} Nachrichten",
    menu_applies_to_all_one: "Gilt für {count} Nachricht",
    moved_to_category: "In Kategorie verschoben",
    drop_to_move_here: "Zum Verschieben hier ablegen",
    tab_new_count: "neu",
    tab_unread_count: "{{count}} ungelesen",
    category_empty_primary_title: "Nichts im Posteingang",
    category_empty_primary_desc:
      "Ihre persönlichen Nachrichten und Unterhaltungen werden hier angezeigt.",
    category_empty_promotions_title: "Keine Deals",
    category_empty_promotions_desc:
      "Deals, Rabatte und Marketing-E-Mails erscheinen hier, getrennt vom Rest Ihrer E-Mails.",
    category_empty_social_title: "Keine sozialen Updates",
    category_empty_social_desc:
      "Nachrichten von sozialen Netzwerken und Communitys erscheinen hier.",
    category_empty_updates_title: "Keine Benachrichtigungen",
    category_empty_updates_desc:
      "Belege, Bestätigungen und Rechnungen erscheinen hier.",
    category_empty_forums_title: "Keine Diskussionen",
    category_empty_forums_desc:
      "Nachrichten von Mailinglisten und Diskussionsgruppen erscheinen hier.",
    category_empty_finance_title: "Keine Finanz-E-Mails",
    category_empty_finance_desc:
      "Kontoauszüge, Rechnungen und Hinweise von Banken und Finanzdienstleistern erscheinen hier.",
    category_empty_travel_title: "Keine Reise-E-Mails",
    category_empty_travel_desc:
      "Buchungen, Reisepläne und Bestätigungen erscheinen hier.",
    category_empty_shopping_title: "Keine Shopping-E-Mails",
    category_empty_shopping_desc:
      "Bestellbestätigungen und Versandaktualisierungen erscheinen hier.",
    category_empty_newsletters_title: "Keine Newsletter",
    category_empty_newsletters_desc:
      "Übersichten und Verteiler, die Sie abonniert haben, erscheinen hier.",
    category_empty_transactions_title: "Keine Einkäufe",
    category_empty_transactions_desc:
      "Bestellungen, Zahlungen und Belege von Shops und Diensten erscheinen hier.",
    filter_empty_title: "Keine Nachrichten entsprechen diesem Filter",
    filter_empty_clear: "Filter löschen",
    category_empty_custom_desc:
      "E-Mails, die den Regeln dieser Kategorie entsprechen, erscheinen hier.",
    block_sender_on_alias: "Absender für Alias blockieren",
    block_sender_on_alias_success: "{{sender}} für {{alias}} blockiert",
    block_sender_on_alias_failed:
      "Dieser Absender konnte nicht blockiert werden. Versuchen Sie es erneut.",
    block_sender_on_alias_tooltip:
      "Diesen Absender daran hindern, {{alias}} zu erreichen",
    encrypted_message_unavailable:
      "Diese Nachricht konnte nicht entschlüsselt werden. Der Absender hat möglicherweise einen veralteten Schlüssel verwendet.",
    pgp_password_protected_title: "Passwortgeschützte Nachricht",
    pgp_password_protected_description:
      "Der Absender hat diese Nachricht mit einem Passwort verschlüsselt. Geben Sie das Passwort ein, das Ihnen mitgeteilt wurde, um sie zu lesen.",
    pgp_password_placeholder: "Passwort",
    pgp_password_decrypt: "Entschlüsseln",
    pgp_password_decrypting: "Wird entschlüsselt...",
    pgp_password_incorrect:
      "Das Passwort hat nicht funktioniert. Bitte beim Absender nachfragen und erneut versuchen.",
    inbox: "Posteingang",
    sent: "Gesendet",
    drafts: "Entwürfe",
    starred: "Markiert",
    archive: "Archiv",
    archive_action: "Archivieren",
    spam: "Spam",
    trash: "Papierkorb",
    scheduled: "Geplant",
    snoozed: "Zurückgestellt",
    all_mail: "Alle E-Mails",
    compose: "Verfassen",
    primary: "Primär",
    social: "Sozial",
    promotions: "Aktionen",
    updates: "Aktualisierungen",
    forums: "Foren",
    purchases: "Einkäufe",
    all: "Alle",
    reply: "Antworten",
    reply_all: "Allen antworten",
    react: "Reagieren",
    you_reacted_with: "Sie haben mit {{emoji}} reagiert",
    reaction_sent: "Reaktion gesendet",
    reacted_with: "{{name}} hat mit {{emoji}} reagiert",
    forward: "Weiterleiten",
    to: "An",
    cc: "Cc",
    bcc: "Bcc",
    subject: "Betreff",
    from: "Von",
    date: "Datum",
    attachments: "Anhänge",
    translation_offer: "Diese Nachricht ist auf {{language}}.",
    translation_translate: "Übersetzen",
    translation_translate_to: "Auf {{language}} übersetzen",
    translation_message_language: "Sprache der Nachricht",
    translation_offer_download:
      "Diese Nachricht ist auf {{language}}. Beim Übersetzen wird ein Sprachpaket heruntergeladen.",
    translation_translate_download: "Übersetzen ({{size}} Download)",
    translation_in_progress: "Wird auf Ihrem Gerät übersetzt…",
    translation_translated_from:
      "Auf Ihrem Gerät aus dem {{language}} übersetzt.",
    translation_limited_quality:
      "Die Übersetzungsqualität kann für diese Sprache geringer sein.",
    translation_show_original: "Original anzeigen",
    translation_show_translation: "Übersetzung anzeigen",
    translation_showing_original: "Originalnachricht wird angezeigt.",
    translation_unavailable: "Diese Nachricht konnte nicht übersetzt werden.",

    no_subject: "(Kein Betreff)",
    no_messages: "Keine Nachrichten",
    select_message_to_read: "Wählen Sie eine Nachricht zum Lesen aus",
    unread: "Ungelesen",
    mark_as_read: "Als gelesen markieren",
    mark_as_unread: "Als ungelesen markieren",
    find_emails_from: "E-Mails von {{sender}} suchen",
    move_to: "Verschieben nach",
    label: "Label",
    send: "Senden",
    discard: "Verwerfen",
    save_draft: "Entwurf speichern",
    back: "Zurück",
    archiving: "Archivieren...",
    mark_as_spam: "Als Spam markieren",
    marking_as_spam: "Als Spam markieren...",
    move_to_trash: "In den Papierkorb verschieben",
    moving_to_trash: "In den Papierkorb verschieben...",
    delete_permanently: "Endgültig löschen",
    deleting_permanently: "Endgültig löschen...",
    sending_in: "Senden in",
    press_to_undo: "zum Rückgängigmachen",
    tap_undo_to_cancel: "Tippen Sie auf Rückgängig, um abzubrechen",
    cancel_sending: "E-Mail-Versand abbrechen",
    send_immediately: "E-Mail sofort senden",
    new_message: "Neue Nachricht",
    expand_compose: "Verfassen-Fenster erweitern",
    minimize_compose: "Verfassen-Fenster minimieren",
    resize_compose: "Größe des Verfassen-Fensters ändern",
    resize_image: "Bildgröße ändern",
    image_options: "Bildoptionen",
    image_size_small: "Klein",
    image_size_best_fit: "Optimal",
    image_size_actual: "Originalgröße",
    image_edit_alt_text: "Alternativtext bearbeiten",
    image_alt_text_label: "Alternativtext",
    close_compose: "Verfassen-Fenster schließen",
    enter_fullscreen: "Vollbild aktivieren",
    exit_fullscreen: "Vollbild beenden",
    draft: "Entwurf",
    to_label: "An",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Verschlüsselt",
    snooze: "Zurückstellen",
    unsnooze: "Zurückstellung aufheben",
    pin: "Anheften",
    pin_to_top: "Nach oben anheften",
    unpin: "Loslösen",
    mute: "Stummschalten",
    print: "Drucken",
    view_source: "Quelltext anzeigen",
    show_plain_text: "Als reinen Text anzeigen",
    show_original: "Original anzeigen",
    share: "Teilen",
    removing_returns_to_sent:
      "Wenn du sie aus dem Ordner entfernst, erscheint sie wieder unter „Gesendet“.",
    move_to_folder: "In Ordner verschieben",
    apply_label: "Label anwenden",
    select: "Auswählen",
    selected: "ausgewählt",
    mark_all_read: "Alle als gelesen markieren",
    empty_trash: "Papierkorb leeren",
    empty_spam: "Spam leeren",
    report_phishing: "Phishing melden",
    not_spam: "Kein Spam",
    not_spam_reports_domains:
      "Dadurch werden die Absenderdomain und die Linkdomains der Nachricht sowie ein Hash der Absenderadresse an Aster gemeldet.",
    pending_send_failed: "Diese Nachricht konnte nicht gesendet werden.",
    pending_send_offline:
      "Warten auf eine Verbindung. Diese Nachricht wird gesendet, sobald Sie wieder online sind.",
    offline_saved_copy:
      "Sie sind offline. Das ist die auf diesem Gerät gespeicherte Kopie.",
    send_failed_title: "Diese Nachricht wurde nicht zugestellt.",
    send_failed_help:
      "Prüfen Sie die Adresse und senden Sie die Nachricht erneut.",
    spam_reasons_title: "Diese Nachricht wurde in den Spam-Ordner verschoben",
    spam_reason_content_analysis:
      "Der Inhalt dieser Nachricht sieht nach Spam aus",
    spam_reason_spf_fail: "Der Absender hat die SPF-Prüfung nicht bestanden",
    spam_reason_dkim_fail:
      "Die Nachricht hat die DKIM-Signaturprüfung nicht bestanden",
    spam_reason_dmarc_fail:
      "Die Domain des Absenders hat die DMARC-Authentifizierung nicht bestanden",
    spam_reason_missing_headers: "Der Nachricht fehlen Standard-E-Mail-Header",
    spam_reason_reply_to_mismatch:
      "Die Antwortadresse stimmt nicht mit dem Absender überein",
    spam_reason_future_dated:
      "Die Nachricht ist auf ein zukünftiges Datum datiert",
    spam_reason_phishing_url:
      "Sie enthält einen Link von einer Phishing-Sperrliste",
    spam_reason_phishing_domain:
      "Sie verlinkt auf eine mit Phishing in Verbindung stehende Domain",
    spam_reason_user_spam_learning:
      "Sie haben zuvor Spam von der Domain dieses Absenders gemeldet",
    spam_reason_global_domain_reputation:
      "Die Domain des Absenders hat einen schlechten Ruf",
    spam_reason_auth_hard_fail:
      "Der Absender konnte nicht authentifiziert werden",
    spam_reason_sender_marked_spam:
      "Sie haben diesen Absender als Spam markiert",
    block_sender: "Absender blockieren",
    block_sender_spam_warning:
      "Neue E-Mails dieses Absenders landen im Spam. Sie können ihn später über Ihre Sperrliste wieder entsperren.",
    block_sender_confirm_message:
      "{{email}} blockieren? Sie werden keine E-Mails mehr von diesem Absender erhalten.",
    unblock_sender: "Absender entsperren",
    unsubscribe: "Abmelden",
    copy_code: "Code kopieren",
    copy_code_value: "Code {{code}} kopieren",
    code_card_title: "Ihr Code",
    code_card_caption: "Aster hat diesen Code auf Ihrem Gerät gefunden.",
    copy_subject: "Betreff kopieren",
    code_copied: "Code kopiert",
    subject_copied: "Betreff kopiert",
    edit_draft: "Entwurf bearbeiten",
    max_composers_warning:
      "Sie können bis zu drei Fenster zum Verfassen gleichzeitig geöffnet haben. Um ein neues zu öffnen, schließen Sie eines. Ihre Entwürfe sind gespeichert.",
    schedule: "Planen",
    scheduling: "Planen",
    saved: "Gespeichert",
    write_message: "Schreiben Sie Ihre Nachricht...",
    show_quoted_text: "Zitierten Text anzeigen",
    hide_quoted_text: "Zitierten Text ausblenden",
    remove_quoted_text: "Zitierten Text entfernen",
    edit_quoted_text: "Zitierten Text bearbeiten",
    quoted_text_removed: "Zitierter Text entfernt",
    restore_quoted_text: "Wiederherstellen",
    quote_withheld:
      "Der ursprüngliche Text ist nicht enthalten, weil er aus einer verschlüsselten Nachricht stammt.",
    reply_without_quote:
      "Der ursprüngliche Text ist in dieser Antwort nicht enthalten.",
    include_quoted_text: "Text einfügen",
    quote_withheld_with_attachments:
      "Der ursprüngliche Text und die Anhänge sind nicht enthalten, weil sie aus einer verschlüsselten Nachricht stammen. Anhänge: {{names}}",
    include_text_and_attachments: "Text und Anhänge einfügen",
    quote_check_recipients:
      "Der ursprüngliche Text stammt aus einer verschlüsselten Nachricht. Überprüfe die Empfänger, bevor du ihn sendest.",
    confirm_quote_recipients: "Empfänger bestätigen",
    quote_choice_title: "Ursprünglichen Text einfügen?",
    quote_choice_body:
      "Dieser Text stammt aus einer verschlüsselten Nachricht. Wenn du ihn einfügst, können ihn alle lesen, an die du ihn sendest.",
    quote_choice_body_with_attachments:
      "Dieser Text und diese Anhänge stammen aus einer verschlüsselten Nachricht. Wenn du sie einfügst, können sie alle lesen, an die du sie sendest. Anhänge: {{names}}",
    leave_out_quoted_text: "Weglassen",
    attach_encrypted_title: "Diese Nachricht anhängen?",
    attach_encrypted_body:
      "Diese Nachricht war beim Empfang verschlüsselt. Die angehängte Kopie ist entschlüsselt, sodass alle, an die du sie sendest, sie lesen können.",
    attach_message_action: "Anhängen",
    show_forwarded: "Weitergeleitetes anzeigen",
    hide_forwarded: "Weitergeleitetes ausblenden",
    delete_this_draft: "Diesen Entwurf löschen?",
    all_emails: "Alle E-Mails",
    unread_only: "Nur ungelesene",
    read_only: "Nur gelesene",
    with_attachments: "Mit Anhängen",
    filter: "Filter",
    views: "Ansichten",
    quick_actions: "Schnellaktionen",
    archive_all_read_emails: "Alle gelesenen E-Mails archivieren",
    delete_emails_older_than_30_days: "E-Mails älter als 30 Tage löschen",
    sender_actions: "Absender-Aktionen",
    archive_all_from_sender: "Alle vom Absender archivieren...",
    delete_all_from_sender: "Alle vom Absender löschen...",
    move_all_from_sender: "Alle vom Absender verschieben nach...",
    smart_actions: "Intelligente Aktionen",
    snooze_similar_emails: "Ähnliche E-Mails zurückstellen",
    bulk_unsubscribe: "Massenabmeldung",
    archive_all_newsletters: "Alle Newsletter archivieren",
    scanning_for_newsletters: "Newsletter werden gesucht...",
    archiving_newsletters: "Newsletter werden archiviert...",
    mark_all_read_confirm_title: "Alle als gelesen markieren?",
    mark_all_read_confirm_message:
      "Dadurch werden alle ungelesenen E-Mails in Ihrem Posteingang als gelesen markiert.",
    archive_all_read_confirm_title: "Alle gelesenen E-Mails archivieren?",
    archive_all_read_confirm_message:
      "Dadurch werden alle gelesenen E-Mails in Ihrem Posteingang archiviert. Sie können dies direkt danach rückgängig machen.",
    delete_old_confirm_title: "E-Mails älter als 30 Tage löschen?",
    delete_old_confirm_message:
      "Dadurch werden alle E-Mails, die älter als 30 Tage sind, in den Papierkorb verschoben. Sie können dies direkt danach rückgängig machen.",
    delete_all: "Alle löschen",
    trash_subtitle: "Gelöschte E-Mails erscheinen hier",
    compose_email: "E-Mail verfassen",
    one_hour_option: "1 Stunde",
    twenty_four_hours_option: "24 Stunden",
    seven_days_option: "7 Tage",
    thirty_days_option: "30 Tage",
    search_messages: "Ihre Nachrichten durchsuchen...",
    search_by_sender: "Nach Absender suchen",
    filter_by_attachments: "Nach Anhängen filtern",
    filter_by_status: "Nach Status filtern",
    search_by_recipient: "Nach Empfänger suchen",
    search_in_subject: "Im Betreff suchen",
    searching: "Suchen...",
    empty_trash_button: "Papierkorb leeren",
    empty_spam_button: "Spam leeren",
    archived_label: "Archiviert",
    write_reply: "Schreiben Sie Ihre Antwort...",
    trash_messages_confirmation:
      "Die ausgewählten Nachrichten werden in den Papierkorb verschoben und lassen sich von dort wiederherstellen.",
    delete_messages_title: "Nachrichten löschen",
    delete_messages_confirmation:
      "Dadurch werden die ausgewählten Nachrichten endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    confirm_bulk_action_title: "Massenaktion bestätigen",
    bulk_action_index_not_ready:
      "Dieser Tab wird noch indexiert. Versuchen Sie es gleich erneut.",
    bulk_action_index_building:
      "Dieser Tab wird noch indexiert. Ihre Aktion startet, sobald der Index bereit ist.",
    bulk_action_index_capped:
      "Dieser Tab enthält zu viele Konversationen für eine Aktualisierung auf einmal. Wählen Sie Konversationen aus und versuchen Sie es erneut.",
    archive_messages_confirmation: "Die ausgewählten Nachrichten archivieren?",
    spam_email_sender_message:
      "Diese Nachricht wird in den Spam-Ordner verschoben, zusammen mit weiteren Nachrichten dieses Absenders in dieser Ansicht. Neue Nachrichten dieses Absenders landen ebenfalls im Spam-Ordner.",
    mark_spam_title: "Als Spam markieren?",
    mark_spam_confirmation: "Die ausgewählten Nachrichten als Spam markieren?",
    archive_email_title: "E-Mail archivieren?",
    delete_email_confirmation:
      "Dadurch wird die E-Mail endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    empty_trash_confirmation:
      "Dadurch wird alles im Papierkorb endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    empty_tag_subtitle: "E-Mails mit diesem Label erscheinen hier",
    self_destructs_in: "Selbstzerstörung in {{time}}",
    expires_in_time: "Läuft in {{time}} ab",
    cancel_scheduled_confirmation:
      "Dadurch wird die geplante E-Mail abgebrochen und Ihr Text gelöscht. Um sie als Entwurf zu behalten, öffnen Sie die E-Mail und wählen Sie stattdessen „Bearbeiten“.",
    shipping_label_created: "Label erstellt",
    shipping_shipped: "Versendet",
    shipping_in_transit: "In Zustellung",
    shipping_out_for_delivery: "Zustellung läuft",
    shipping_delivered: "Zugestellt",
    shipping_delivery_exception: "Zustellungsproblem",
    shipping_status_unknown: "Status unbekannt",
    bold: "Fett",
    italic: "Kursiv",
    underline: "Unterstrichen",
    strikethrough: "Durchgestrichen",
    blockquote: "Blockzitat",
    horizontal_rule: "Horizontale Linie",
    bullet_list: "Aufzählung",
    numbered_list: "Nummerierte Liste",
    insert_link: "Link einfügen",
    insert_image: "Bild einfügen",
    attach_file: "Datei anhängen",
    text_alignment: "Textausrichtung",
    text_formatting: "Textformatierung",
    align_left: "Linksbündig",
    align_center: "Zentriert",
    align_right: "Rechtsbündig",
    add_file: "Datei hinzufügen",
    drop_to_attach: "Zum Anhängen hier ablegen",
    attaching_original_files: "Originaldateien werden angehängt",
    compose_total_size: "Gesamtgröße",
    display_text_placeholder: "Anzeigetext",
    url_placeholder: "https://beispiel.de",
    schedule_send: "Senden planen",
    insert_template: "Vorlage einfügen",
    insert_signature: "Signatur einfügen",
    no_signature: "Keine Signatur",
    self_destruct: "Selbstzerstörung",
    self_destruct_after: "Selbstzerstörung nach",
    self_destruct_tooltip:
      "Diese E-Mail wird nach Ablauf des Timers dauerhaft gelöscht",
    search_history: "Suchverlauf",
    search_error:
      "Die Suche konnte nicht abgeschlossen werden. Versuchen Sie es erneut.",
    delete_draft_confirmation:
      "Dadurch werden der Entwurf und alle nicht gespeicherten Änderungen endgültig gelöscht.",
    plain_text_warning:
      "Beim Wechsel zu reinem Text wird die gesamte Formatierung dieses Entwurfs entfernt und kann nicht wiederhergestellt werden. Ihre anderen Entwürfe sind nicht betroffen.",
    remove_formatting: "Formatierung entfernen",
    font_color: "Schriftfarbe",
    highlight_color: "Hervorhebungsfarbe",
    remove_highlight: "Hervorhebung entfernen",
    write_message_placeholder: "Nachricht schreiben",
    enter_password_placeholder: "Passwort eingeben...",
    folder: "Ordner",
    empty_inbox_title: "Ihr Posteingang ist leer",
    empty_inbox_subtitle: "Neue Nachrichten erscheinen hier",
    empty_all_title: "Hier ist noch keine Mail",
    empty_all_subtitle:
      "Hier erscheint alles aus Ihrem Konto, außer Spam und Papierkorb",
    empty_sent_title: "Keine gesendeten Nachrichten",
    empty_sent_subtitle: "Nachrichten, die Sie senden, erscheinen hier",
    empty_drafts_title: "Keine Entwürfe",
    empty_drafts_subtitle: "Entwürfe, an denen Sie arbeiten, erscheinen hier",
    empty_starred_title: "Keine markierten Nachrichten",
    empty_archive_title: "Nichts archiviert",
    empty_spam_title: "Kein Spam",
    empty_spam_subtitle: "Als Spam markierte Nachrichten erscheinen hier",
    empty_trash_title: "Papierkorb ist leer",
    empty_folder_title: "Dieser Ordner ist leer",
    empty_tag_title: "Keine E-Mails mit diesem Label",
    empty_folder_named_title: "{{name}} ist leer",
    empty_tag_named_title: "Keine E-Mails mit dem Label {{name}}",
    empty_alias_named_title: "Keine E-Mails für {{name}}",
    empty_default_subtitle: "Hier gibt es noch nichts anzuzeigen",
    add_label: "Label hinzufügen",
    later_today_snooze: "Später heute (4 Stunden)",
    tomorrow_snooze: "Morgen (9 Uhr)",
    this_weekend_snooze: "Dieses Wochenende",
    next_week_snooze: "Nächste Woche",
    next_month_snooze: "Nächsten Monat",
    pick_date_time: "Datum & Uhrzeit wählen",
    restore: "Wiederherstellen",
    move_to_inbox: "In den Posteingang verschieben",
    report_spam: "Spam melden",
    clear_selection: "Auswahl aufheben",
    archive_email_question: "E-Mail archivieren?",
    move_to_trash_question: "In den Papierkorb verschieben?",
    trash_email_message: "Diese E-Mail wird in Ihren Papierkorb verschoben.",
    toggle_filters: "Filter umschalten",
    save_search: "Diese Suche speichern",
    clear_search_data: "Suchdaten löschen",
    cancel_scheduled_email: "Geplante E-Mail abbrechen",
    cancel_scheduled_emails: "Geplante E-Mails abbrechen",
    cancel_scheduled_emails_body:
      "Dadurch werden die geplanten E-Mails abgebrochen und Ihre Texte gelöscht.",
    older_emails: "Ältere E-Mails",
    email_content: "E-Mail-Inhalt",
    remove_attachment: "Anhang entfernen",
    keep_scheduled: "Geplant lassen",
    cancelling: "Wird abgebrochen...",
    cancel_email: "E-Mail abbrechen",
    go_to_inbox: "Zum Posteingang",
    go_to_sent: "Zu Gesendet",
    go_to_drafts: "Zu Entwürfe",
    go_to_starred: "Zu Markiert",
    go_to_archive: "Zum Archiv",
    go_to_trash: "Zum Papierkorb",
    go_to_spam: "Zu Spam",
    go_to_scheduled: "Zu Geplant",
    go_to_all_mail: "Zu Alle E-Mails",
    view_inbox: "Posteingang anzeigen",
    view_sent: "Gesendete E-Mails anzeigen",
    view_drafts: "Entwürfe anzeigen",
    view_starred: "Markierte E-Mails anzeigen",
    view_archived: "Archivierte E-Mails anzeigen",
    view_deleted: "Gelöschte E-Mails anzeigen",
    view_spam: "Spam-E-Mails anzeigen",
    view_scheduled: "Geplante E-Mails anzeigen",
    view_all_mail: "Alle E-Mails anzeigen",
    start_new_message: "Eine neue Nachricht verfassen",
    mark_all_unread_as_read: "Alle ungelesenen E-Mails als gelesen markieren",
    move_read_to_archive: "Alle gelesenen E-Mails ins Archiv verschieben",
    move_old_to_trash: "Alte E-Mails in den Papierkorb verschieben",
    star_all_unread: "Alle ungelesenen E-Mails markieren",
    add_star_unread: "Stern zu allen ungelesenen Nachrichten hinzufügen",
    remove_all_stars: "Alle Sterne entfernen",
    unstar_all: "Alle markierten E-Mails entmarkieren",
    permanently_delete_trash: "Alle Elemente im Papierkorb endgültig löschen",
    move_spam_to_trash: "Alle Spam-E-Mails in den Papierkorb verschieben",
    check_new_emails: "Nach neuen E-Mails suchen",
    switch_to_light: "Zum hellen Modus wechseln",
    switch_to_dark: "Zum dunklen Modus wechseln",
    toggle_theme: "Zwischen hellem und dunklem Design wechseln",
    open_settings: "Einstellungen öffnen",
    configure_preferences: "Ihre Einstellungen konfigurieren",
    view_keyboard_shortcuts: "Alle Tastenkürzel anzeigen",
    log_out_label: "Abmelden",
    log_out_account: "Von Ihrem Konto abmelden",
    category_navigation: "Navigation",
    category_mail: "E-Mail",
    category_view: "Ansicht",
    sort_relevance: "Relevanz",
    sort_newest: "Neueste zuerst",
    sort_oldest: "Älteste zuerst",
    sort_sender: "Absendername",
    filter_today: "Heute",
    filter_yesterday: "Gestern",
    filter_this_week: "Diese Woche",
    filter_last_week: "Letzte Woche",
    filter_this_month: "Diesen Monat",
    filter_has_attachment: "Hat Anhang",
    filter_last_month: "Letzten Monat",
    date_group_today: "Heute",
    date_group_yesterday: "Gestern",
    date_group_this_week: "Diese Woche",
    date_group_last_week: "Letzte Woche",
    date_group_this_month: "Dieser Monat",
    date_group_last_month: "Letzter Monat",
    date_group_older: "Älter",
    sender_group_unknown: "Unbekannter Absender",
    filter_unread: "Ungelesen",
    filter_starred: "Markiert",
    filter_attachments: "Anhänge",
    mark_read_title: "Als gelesen markieren",
    mark_unread_title: "Als ungelesen markieren",
    star_title: "Markieren",
    unstar_title: "Markierung entfernen",
    has_attachments_search: "Hat Anhänge",
    has_pdf_search: "Hat PDF-Dateien",
    unread_emails_search: "Ungelesene E-Mails",
    starred_emails_search: "Markierte E-Mails",
    in_sent_folder: "Im Gesendet-Ordner",
    after_date_search: "Nach Datum",
    search_exact_match: "Exakte Übereinstimmung",
    from_today_search: "Von heute",
    exclude_sender: "Absender ausschließen",
    please_enter_name: "Geben Sie einen Namen ein",
    contact: "Kontakt",
    emails: "E-Mails",
    recent_searches: "Letzte Suchen",
    saved_searches: "Gespeicherte Suchen",
    result_cache: "Ergebnis-Cache",
    query: "Abfrage",
    enter_search_name: "Geben Sie einen Namen für diese Suche ein...",
    no_results_for: "Keine Ergebnisse für “{{query}}”",
    search_operators: "Suchoperatoren",
    has_attachments: "Hat Anhänge",
    search_in: "Suchen in",
    from_date: "Ab Datum",
    to_date: "Bis Datum",
    no_results_found: "Keine Ergebnisse gefunden",
    search_filters_active:
      "Filter sind aktiv. Entfernen Sie sie, um mehr Ergebnisse zu sehen.",
    clear_filters: "Filter entfernen",
    chip_date_range: "{{ from }} bis {{ to }}",
    view_all_results: "Alle Ergebnisse für “{{query}}” anzeigen",
    folders: "Ordner",
    showing_results: "{{shown}} von {{total}} Ergebnissen angezeigt",
    indexing: "Indizierung",
    active_filters: "Aktive Filter:",
    quick_filters: "Schnellfilter:",
    larger_than_search: "Größer als 5 MB",
    navigate: "Navigieren",
    load_more_results: "Mehr Ergebnisse laden ({{remaining}} verbleibend)",
    contacts: "Kontakte",
    scheduled_for: "Geplant für",
    scheduled_send_failed_sending_disabled:
      "Diese geplante Nachricht wurde nicht gesendet, weil das Senden für ihre Absenderadresse deaktiviert ist. Aktiviere das Senden für diese Adresse in den Einstellungen und plane die Nachricht erneut.",
    scheduled_send_failed:
      "Diese Nachricht konnte nicht gesendet werden. Wählen Sie eine neue Sendezeit, um es erneut zu versuchen.",
    spam_email_message: "Diese E-Mail wird in Ihren Spam-Ordner verschoben.",
    delete_permanently_question: "Endgültig löschen?",
    empty_spam_folder_question: "Spam-Ordner leeren?",
    empty_spam_description:
      "Dadurch werden alle {{count}} Nachrichten im Spam endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    empty_spam_description_one:
      "Dadurch wird {{count}} Nachricht im Spam endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    empty_trash_question: "Papierkorb leeren?",
    empty_trash_description:
      "Dadurch werden alle {{count}} Nachrichten im Papierkorb endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    empty_trash_description_one:
      "Dadurch wird {{count}} Nachricht im Papierkorb endgültig gelöscht. Dies kann nicht rückgängig gemacht werden.",
    folder_not_found_title: "Dieser Ordner wurde nicht gefunden",
    folder_not_found_subtitle:
      "Dieser Ordner wurde möglicherweise gelöscht oder hat nie existiert. Wählen Sie einen anderen Ordner in der Seitenleiste.",
    tag_not_found_title: "Dieses Label wurde nicht gefunden",
    folder_locked_title: "Dieser Ordner ist gesperrt.",
    shortcut_next_email: "Nächste E-Mail",
    shortcut_previous_email: "Vorherige E-Mail",
    shortcut_open_email: "E-Mail öffnen",
    shortcut_close_back: "Schließen / zurück zur Liste",
    shortcut_delete_trash: "Löschen / Papierkorb",
    shortcut_star_unstar: "Markieren / Markierung entfernen",
    shortcut_compose_new: "Neue E-Mail verfassen",
    shortcut_search: "Suchen",
    shortcut_command_palette: "Befehlspalette",
    shortcut_show_shortcuts: "Tastenkürzel anzeigen",
    shortcut_section_writing: "Beim Schreiben",
    shortcut_focus_to: "Zum Feld „An“ wechseln",
    shortcut_focus_from: "Zum Feld „Von“ wechseln",
    shortcut_focus_subject: "Zum Betreff wechseln",
    shortcut_add_cc: "Cc-Empfänger hinzufügen",
    shortcut_add_bcc: "Bcc-Empfänger hinzufügen",
    shortcut_next_field: "Nächstes Feld",
    shortcut_previous_field: "Vorheriges Feld",
    shortcut_indent: "Einzug vergrößern",
    shortcut_outdent: "Einzug verkleinern",
    shortcut_paste_plain: "Als reinen Text einfügen",
    shortcut_redo: "Wiederholen",
    important: "Wichtig",
    sent_by_me: "Von mir gesendet",
    most_recent: "Neueste",
    end_of_results: "Ende der Ergebnisse",
    open_in_new_window: "In neuem Fenster öffnen",
    add_password: "Passwort hinzufügen",
    require_password_to_view: "Passwort zum Anzeigen erforderlich",
    pick_expiration: "Ablauf wählen",
    set_expiration: "Ablauf festlegen",
    password_description:
      "Empfänger benötigen dieses Passwort, um die E-Mail anzuzeigen",
    no_password: "Kein Passwort",
    replying_to: "Antwort an {{name}}",
    reply_sent_successfully: "Antwort gesendet",
    successfully_unsubscribed: "Abgemeldet",
    unsubscribe_failed:
      "Abmelden nicht möglich. Versuchen Sie es später erneut.",
    unsubscribe_on_website: "Melden Sie sich auf der Website des Absenders ab.",
    unsubscribe_not_confirmed:
      "Der Absender hat nicht bestätigt. Melden Sie sich auf seiner Website ab.",
    unsubscribe_use_email_link: "Verwenden Sie den Abmeldelink in der E-Mail.",
    unsubscribe_some_need_website:
      "Bei einigen Absendern müssen Sie sich auf deren Website abmelden.",
    open_page: "Seite öffnen",
    stop_receiving_from: "Keine E-Mails mehr erhalten von",
    send_email: "E-Mail senden",
    order_number: "Bestellung #{{id}}",
    items: "Artikel",
    more_items_count: "+{{count}} weitere Artikel",
    more_items_count_one: "+{{count}} weiterer Artikel",
    card_ending_in: "Karte endet auf {{last_four}}",
    purchase_extraction_privacy:
      "Lokal aus Ihrer E-Mail extrahiert, und es wird nichts an unsere Server gesendet.",
    receipt_from: "Beleg von {{merchant}}",
    receipt_number: "Beleg Nr. {{id}}",
    receipt_review_looks_right: "Stimmt so",
    receipt_review_not_right: "Stimmt nicht?",
    receipt_review_title: "Angaben korrigieren",
    receipt_review_hide: "Diese Karte ausblenden",
    receipt_review_saved:
      "Belegdetails aktualisiert. Künftige Belege dieses Absenders verwenden den korrigierten Namen.",
    receipt_review_thanks: "Danke für Ihr Feedback",
    view_receipt: "Beleg anzeigen",
    view_order: "Bestellung anzeigen",
    receipt_payment: "Zahlung",
    order_from: "Bestellung von {{merchant}}",
    package_from: "Paket von {{carrier}}",
    order_details: "Bestelldetails",
    ordered_on: "Bestellt am {{date}}",
    merchant: "Händler",
    merchant_placeholder: "Name des Geschäfts oder Unternehmens",
    add_subject_placeholder: "Betreff hinzufügen",
    order_number_label: "Bestellnummer",
    show_details: "Details anzeigen",
    hide_details: "Details ausblenden",
    tracking_number: "Sendungsnummer",
    delivered_on: "Zugestellt am {{date}}",
    expected_by: "Erwartet bis {{date}}",
    shipped_on: "Versendet am {{date}}",
    shipment_update: "Sendungsupdate",
    track_package: "Paket verfolgen",
    external_content_blocked: "Externer Inhalt blockiert ({{message}})",
    message_deleted: "Diese Nachricht wurde gelöscht",
    unknown_recipient: "(unbekannter Empfänger)",
    lines_count: "{{count}} Zeilen",
    lines_count_one: "{{count}} Zeile",
    message_label: "Nachricht",
    messages_label: "Nachrichten",
    star: "Markieren",
    unstar: "Markierung entfernen",
    mark_unread: "Als ungelesen markieren",
    mark_read: "Als gelesen markieren",
    verified_sender: "Verifizierte Domain",
    verified_sender_desc:
      "Die Server von Aster haben geprüft, dass dem Absender {{domain}} gehört.",
    sender_warning_title: "Absenderadresse prüfen",
    sender_warning_address_in_name:
      "Der Absendername zeigt {{claimed}}, aber diese Nachricht stammt von {{address}}.",
    sender_warning_lookalike_name:
      "Der Absendername ist so geschrieben, dass er wie {{claimed}} aussieht, aber diese Nachricht stammt von {{address}}.",
    sender_warning_brand_name:
      "Der Absendername nennt {{claimed}}, aber diese Nachricht stammt von {{address}}. Diese Adresse ist nicht als Adresse von {{claimed}} bekannt.",
    sender_warning_home_brand_name:
      "Diese Nachricht stammt nicht von Aster, sondern von {{address}}. Aster fragt nie per E-Mail nach deinem Passwort oder deiner Wiederherstellungsphrase.",
    sender_warning_lookalike_domain:
      "Die Domain {{domain}} sieht aus wie {{claimed}}, ist aber eine andere Domain.",
    sender_contact_notice:
      "Dieser Absender hat denselben Namen wie dein Kontakt {{name}}, verwendet aber eine andere Adresse.",
    sender_reply_to_notice:
      "Antworten auf diese Nachricht gehen an {{address}}. Diese Adresse gehört zu einer anderen Domain als der Absender.",
    email_auth_unverified: "Nicht bestätigt",
    email_auth_unverified_desc:
      "Aster konnte nicht bestätigen, dass {{domain}} diese Nachricht gesendet hat. Prüfe, ob du den Absender kennst, bevor du Links oder Anhänge öffnest.",
    email_auth_label: "Absenderauthentifizierung: {{verdict}}",
    email_auth_partial: "Prüfergebnisse unklar",
    email_auth_partial_desc:
      "Einige Prüfungen lieferten ungewöhnliche Ergebnisse für {{domain}}. Bei Links und Anhängen ist Vorsicht geboten.",
    email_auth_failed: "Authentifizierung fehlgeschlagen",
    email_auth_failed_desc:
      "Diese Nachricht hat die Prüfungen nicht bestanden, die bestätigen, dass sie von {{domain}} gesendet wurde. Sie könnte gefälscht sein.",
    email_auth_source: "Von Aster beim Eingang der Nachricht geprüft.",
    email_auth_details_label: "Authentifizierung:",
    email_auth_status_pass: "Bestanden",
    email_auth_status_fail: "Nicht bestanden",
    email_auth_status_none: "Nicht verwendet",
    email_auth_status_missing: "Nicht geprüft",
    mailed_by_label: "Versendet von:",
    signed_by_label: "Signiert von:",
    reply_to_label: "Antwort an:",
    authentication_section: "Authentifizierung",
    reply_to_other_domain:
      "Antworten gehen an eine andere Domain als die des Absenders.",
    mailing_list_label: "Mailingliste:",
    list_unsubscribe_available: "Abmeldelink enthalten",
    email_auth_summary_authenticated:
      "Die Prüfungen bestätigen, dass {{domain}} diese Nachricht gesendet hat.",
    email_auth_summary_unverified:
      "Die Prüfungen konnten nicht bestätigen, dass {{domain}} diese Nachricht gesendet hat.",
    email_auth_summary_unavailable:
      "Für diese Nachricht sind keine Authentifizierungsergebnisse verfügbar.",
    email_auth_spf_pass:
      "Der sendende Server darf E-Mails für diese Domain versenden.",
    email_auth_spf_fail:
      "Der sendende Server darf keine E-Mails für diese Domain versenden.",
    email_auth_dkim_pass:
      "Die Signatur ist gültig, die Nachricht wurde nach dem Signieren also nicht verändert.",
    email_auth_dkim_fail:
      "Die Signatur ist ungültig, oder die Nachricht wurde nach dem Signieren verändert.",
    email_auth_dmarc_pass:
      "Die Nachricht erfüllt die Richtlinie der Absenderdomain.",
    email_auth_dmarc_fail:
      "Die Nachricht erfüllt die Richtlinie der Absenderdomain nicht. Der Absender ist möglicherweise nicht der, der er vorgibt zu sein.",
    email_auth_check_none: "Die Absenderdomain nutzt diese Prüfung nicht.",
    email_auth_check_missing:
      "Für diese Prüfung wurde kein Ergebnis aufgezeichnet.",
    email_auth_check_other:
      "Die Prüfung ergab ein ungewöhnliches Ergebnis: {{value}}.",
    header_help_received:
      "Ein Server, über den diese Nachricht zu dir gelangt ist. Der oberste ist der neueste.",
    header_help_return_path:
      "Wohin Unzustellbarkeitsmeldungen gehen. SPF prüft die Domain dieser Adresse.",
    header_help_authentication_results:
      "Die Ergebnisse von SPF, DKIM und DMARC, geschrieben vom prüfenden Server.",
    header_help_received_spf:
      "Das SPF-Ergebnis: ob der sendende Server E-Mails für die Domain versenden darf.",
    header_help_dkim_signature:
      "Eine Signatur der sendenden Domain, mit der Änderungen an der Nachricht erkennbar sind.",
    header_help_arc:
      "Bewahrt die ursprünglichen Prüfergebnisse, wenn eine Weiterleitung oder Mailingliste die Nachricht weitergibt.",
    header_help_message_id:
      "Eine eindeutige Kennung, die der Absender dieser Nachricht gegeben hat.",
    header_help_list_unsubscribe:
      "So meldest du dich von dieser Mailingliste ab.",
    header_help_spam: "Urteil und Punktzahl des Spamfilters.",
    header_added_before_aster:
      "Vor dem Eingang bei Aster hinzugefügt - nicht überprüft",
    headers_formatted: "Formatiert",
    headers_raw: "Roh",
    headers_view_label: "Ansicht der Header",
    copy_message_id: "Nachrichten-ID kopieren",
    hide_source: "Quelltext ausblenden",
    view_dark_mode: "Im Dunkelmodus anzeigen",
    exit_dark_mode: "Dunkelmodus beenden",
    view_all_dark_mode: "Alle im Dunkelmodus anzeigen",
    exit_all_dark_mode: "Alle aus Dunkelmodus",
    sent_label: "Gesendet",
    scheduled_label: "Geplant",
    trashed_label: "Im Papierkorb",
    spam_label: "Spam",
    spam_tip_general: "Diese Nachricht befindet sich in Ihrem Spam-Ordner.",
    spam_tip_moved:
      "Diese Nachricht wurde nach dem Eingang in den Spam-Ordner verschoben.",
    spam_tip_sender:
      "Sie haben festgelegt, dass Nachrichten von diesem Absender im Spam-Ordner landen.",
    spam_tip_rule:
      "Eine Ihrer Regeln oder Adresseinstellungen hat diese Nachricht in den Spam-Ordner verschoben.",
    spam_tip_filter:
      "Der Spamfilter hat diese Nachricht als wahrscheinlichen Spam eingestuft.",
    spam_tip_filter_unconfirmed:
      "Der Spamfilter hat diese Nachricht markiert, und sie hat die Prüfungen nicht bestanden, die den Absender bestätigen.",
    spam_tip_caution:
      "Öffnen Sie keine Links oder Anhänge und geben Sie keine persönlichen Daten weiter, es sei denn, Sie vertrauen dem Absender.",
    attachment_chips_more: "+{{count}} weitere",
    page_of_total: "Seite {{current}} von {{total}}",
    page_jump_newest: "Neueste",
    page_jump_oldest: "Älteste",
    page_jump_go_to: "Gehe zu Seite",
    page_jump_input: "Seitenzahl",
    page_jump_invalid: "Geben Sie eine Seite von 1 bis {{total}} ein",
    total_pages_label: "{{count}} Seiten",
    total_pages_label_one: "{{count}} Seite",
    loading_preview: "Vorschau wird geladen…",
    preview_failed:
      "Die Vorschau konnte nicht geladen werden. Öffnen Sie die E-Mail, um sie anzuzeigen.",
    pdf_preview_failed:
      "Diese PDF kann hier nicht angezeigt werden. Lade sie herunter, um sie zu öffnen.",
    pdf_password_title: "Diese PDF ist passwortgeschützt",
    pdf_password_description:
      "Gib das Passwort ein, um diese PDF anzuzeigen. Das Passwort bleibt auf diesem Gerät.",
    pdf_password_label: "PDF-Passwort",
    pdf_password_incorrect: "Das Passwort ist falsch. Versuche es noch einmal.",
    pdf_password_submit: "Öffnen",
    pdf_password_protected: "Passwortgeschützt",
    move_n_conversations: "{{ count }} Konversationen verschieben",
    move_n_conversations_one: "{{count}} Konversation verschieben",
    move_n_conversations_other: "{{count}} Konversationen verschieben",
    view_message: "Nachricht anzeigen",
    open_full_view: "In Vollansicht öffnen",
    blocking: "Wird blockiert...",
    block: "Blockieren",
    unsubscribe_title: "Abbestellen",
    unsubscribe_from_sender_title: "Von {{name}} abmelden?",
    unsubscribe_from_list_title: "Von dieser Liste abmelden?",
    unsubscribe_one_click_body:
      "Aster Mail sendet die Abmeldeanfrage für dich.",
    unsubscribe_mailto_body: "Aster Mail sendet eine Abmelde-E-Mail für dich.",
    unsubscribe_link_body:
      "Dieser Absender bearbeitet Abmeldungen auf seiner Website.",
    unsubscribe_senders_title: "Von {{count}} Absendern abmelden?",
    unsubscribe_senders_title_one: "Von {{count}} Absender abmelden?",
    unsubscribe_bulk_body:
      "Aster Mail sendet jedem Absender, der das unterstützt, eine Abmeldeanfrage.",
    unsubscribe_confirm_message: "Diese Mailingliste abbestellen?",
    manual_unsubscribe_link: "Link zum manuellen Abbestellen:",
    archive_subtitle:
      "Archivieren Sie E-Mails, um Ihren Posteingang aufgeräumt zu halten",
    empty_starred_subtitle:
      "Markieren Sie wichtige E-Mails, um sie schnell wiederzufinden",
    empty_snoozed_title: "Keine zurückgestellten E-Mails",
    empty_snoozed_subtitle: "E-Mails, die Sie zurückstellen, erscheinen hier",
    empty_scheduled_title: "Nichts geplant",
    empty_scheduled_subtitle:
      "E-Mails, die Sie für später planen, erscheinen hier",
    empty_alias_title: "Noch keine E-Mails für diese Alias-Adresse",
    empty_alias_subtitle:
      "E-Mails an oder von dieser Alias-Adresse erscheinen hier",
    list_loading: "Wird geladen",
    list_offline_waiting:
      "Sie sind offline. Ihre E-Mails werden geladen, sobald Sie wieder verbunden sind.",
    list_load_failed_title: "Ihre E-Mails wurden nicht geladen",
    empty_folder_subtitle:
      "Verschieben Sie E-Mails hierher, um sie zu organisieren",
    archive_email_message:
      "Diese E-Mail wird in Ihren Archiv-Ordner verschoben.",
    try_search_operators: "Verfeinern Sie Ihre Suche mit Suchoperatoren",
    search_by_sender_subject_content:
      "Nach Absender, Betreff oder Inhalt suchen",
    tag_not_found_subtitle:
      "Dieses Label wurde möglicherweise gelöscht oder hat nie existiert. Wählen Sie ein anderes Label in der Seitenleiste.",
    enter_password_to_access:
      'Um "{{folder}}" zu öffnen, geben Sie Ihr Passwort ein.',
    use_arrows_to_navigate:
      "Verwenden Sie die Pfeile oben, um zwischen Seiten zu navigieren",
    add_link_to_selection: 'Link zu "{{text}}" hinzufügen',
    advanced_search: "Erweitert",
    select_all_in_folder_unknown:
      "Alle Unterhaltungen in {{ folder }} auswählen",
    all_in_folder_selected_unknown:
      "Alle Unterhaltungen in {{ folder }} sind ausgewählt.",
    all_in_folder_selected: "Alle {{ count }} Unterhaltungen sind ausgewählt.",
    all_in_folder_selected_one: "{{ count }} Unterhaltung ist ausgewählt.",
    all_on_page_selected:
      "Alle {{ count }} Unterhaltungen auf dieser Seite sind ausgewählt.",
    all_on_page_selected_one:
      "{{ count }} Unterhaltung auf dieser Seite ist ausgewählt.",
    attachment_singular: "Anhang",
    load_attachments: "Anhänge laden",
    bounced: "Zurückgewiesen",
    copy_headers: "Kopieren",
    create_filter: "Filter erstellen",
    delivered: "Zugestellt",
    download_file_named: "{{ filename }} herunterladen",
    download_headers: "Herunterladen",
    email_is_clean: "In dieser E-Mail wurden keine Tracking-Elemente erkannt.",
    encryption_label: "Verschlüsselung:",
    format_label: "Format:",
    format_html: "HTML",
    format_plain_text: "Nur-Text",
    format_html_and_plain_text: "HTML und Nur-Text",
    filter_after: "Nach: {{ value }}",
    filter_before: "Vor: {{ value }}",
    filter_date: "Datum: {{ value }}",
    filter_filename: "Dateiname: {{ value }}",
    filter_folder: "Ordner: {{ value }}",
    filter_from: "Von: {{ value }}",
    filter_has_type: "Hat {{ type }}",
    filter_id: "ID: {{ value }}",
    filter_in: "In: {{ value }}",
    filter_label: "Label: {{ value }}",
    filter_larger: "Größer: {{ value }}",
    filter_no_attachments: "Keine Anhänge",
    filter_no_type: "Kein {{ type }}",
    filter_not_prefix: "Nicht ",
    filter_not_starred: "Nicht markiert",
    filter_read: "Gelesen",
    filter_size: "Größe: {{ value }}",
    filter_smaller: "Kleiner: {{ value }}",
    filter_subject: "Betreff: {{ value }}",
    filter_to: "An: {{ value }}",
    filter_contact: "Kontakt: {{ value }}",
    filter_type_archive: "Archiv",
    filter_type_audio: "Audio",
    filter_type_document: "Dokument",
    filter_type_image: "Bild",
    filter_type_pdf: "PDF",
    filter_type_spreadsheet: "Tabellenkalkulation",
    filter_type_video: "Video",
    folder_item_count: "{{count}} Elemente",
    folder_item_count_singular: "{{count}} Element",
    font: "Schrift",
    fonts: "Schriften",
    forward_subject_prefix: "Wt:",
    forward_as_attachment: "Als Anhang weiterleiten",
    forward_as_attachment_failed:
      "Diese E-Mail konnte nicht angehängt werden. Versuche es erneut.",
    priority: "Priorität",
    priority_high: "Hoch",
    priority_normal: "Normal",
    priority_low: "Niedrig",
    high_priority: "Hohe Priorität",
    low_priority: "Niedrige Priorität",
    edit_subject: "Betreff bearbeiten",
    reset_subject: "Betreff zurücksetzen",
    field_not_editable: "Dieses Feld kann nicht bearbeitet werden",
    forwarded_count: "{{ count }} weitergeleitet",
    forwarded_count_k: "{{ count }}k weitergeleitet",
    headers_copied: "Kopfzeilen kopiert",
    hide_headers: "Kopfzeilen ausblenden",
    image: "Bild",
    images: "Bilder",
    indexing_messages: "Nachrichten werden indiziert...",
    message_download_status:
      "Status des Nachrichten-Downloads: {{done}} von {{total}}",
    message_download_count: "Heruntergeladene Nachrichten: {{done}}",
    estimated_time_remaining: "Geschätzte verbleibende Zeit: {{duration}}",
    download_paused: "Download pausiert",
    pause_download_action: "Pausieren",
    resume_download_action: "Fortsetzen",
    search_index_title: "E-Mails werden indexiert",
    search_index_paused_title: "Indexierung pausiert",
    search_index_progress: "{{done}} von {{total}} indexiert",
    search_index_progress_unknown: "{{done}} indexiert",
    search_index_why:
      "Ihre E-Mails sind Ende-zu-Ende-verschlüsselt, daher kann nur Ihr Gerät sie durchsuchen. Aster lädt Ihre Nachrichtenliste herunter und entschlüsselt Absender, Betreff und Datum in einen privaten Index, der in diesem Browser bleibt. Der Index wird für jeden Browser und jedes Gerät, auf dem Sie sich anmelden, einmal erstellt und danach im Hintergrund aktualisiert, wenn E-Mails eintreffen, sich ändern oder gelöscht werden. Treffer erscheinen bereits während des Vorgangs, und Sie können ihn jederzeit pausieren.",
    search_index_why_content:
      "Die Inhaltssuche ist aktiviert, daher wird auch der Nachrichtentext indexiert. Das dauert länger und belegt mehr Speicher auf diesem Gerät.",
    search_index_resume: "Fortsetzen",
    search_searching_title: "Ihre E-Mails werden durchsucht",
    search_index_preparing: "Ihr privater Index wird vorbereitet",
    search_index_eta_under_minute: "Weniger als eine Minute verbleibend",
    search_index_eta_minutes: "Noch etwa {{value}} Minuten",
    search_index_eta_minutes_one: "Noch etwa {{value}} Minute",
    search_index_eta_hours: "Noch etwa {{value}} Stunden",
    search_index_eta_hours_one: "Noch etwa {{value}} Stunde",
    search_index_live_hint: "Treffer erscheinen, sobald sie gefunden werden.",
    search_searching_more: "Weitere E-Mails werden durchsucht",
    search_index_why_label: "Warum die Suche einen Index benötigt",
    insert_link_title: "Link einfügen",
    last_forwarded: "Zuletzt: {{ date }}",
    link_text_optional: "Linktext (optional)",
    links_cleaned: "Links bereinigt",
    load_external_content: "Externe Inhalte laden",
    external_content_hidden: "Externe Inhalte sind ausgeblendet",
    show_external_content: "Inhalte anzeigen",
    trackers_blocked_count: "Blockierte Tracker: {{count}}",
    trackers_stay_blocked:
      "Tracker bleiben auch beim Anzeigen von Inhalten blockiert.",
    always_load_images_from: "Bilder von {{domain}} immer laden",
    image_loading_settings: "Bildeinstellungen",
    location_label: "Ort:",
    message_details: "Nachrichtendetails",
    message_headers: "Nachrichtenkopfzeilen",
    message_id_label: "Nachrichten-ID:",
    more_folders_count: "+{{count}} weitere Ordner",
    n_blocked: "{{count}} blockiert",
    n_messages: "{{ count }} Nachrichten",
    no_emails_match_query: "Keine E-Mails passen zu „{{query}}“",
    showing_results_for: "Ergebnisse für „{{corrected}}“ werden angezeigt",
    search_instead_for: "Stattdessen nach „{{original}}“ suchen",
    no_raw_headers: "Rohe Kopfzeilen sind für diese Nachricht nicht verfügbar.",
    notification_mention: "{{ sender }} hat Sie erwähnt",
    notification_new_email: "Neue E-Mail von {{ sender }}",
    notification_reply: "{{ sender }} hat geantwortet",
    op_after_date: "Nach Datum (JJJJ-MM-TT)",
    op_before_date: "Vor Datum (JJJJ-MM-TT)",
    op_exclude_sender: "Absender ausschließen",
    op_from_last_month: "Aus letztem Monat",
    op_from_last_week: "Aus letzter Woche",
    op_from_this_month: "Aus diesem Monat",
    op_from_this_week: "Aus dieser Woche",
    op_from_today: "Von heute",
    op_from_yesterday: "Von gestern",
    op_has_archive: "Hat Archiv-Anhänge",
    op_has_attachments: "Hat Anhänge",
    op_has_audio: "Hat Audio-Anhänge",
    op_has_document: "Hat Dokument-Anhänge",
    op_has_image: "Hat Bild-Anhänge",
    op_has_pdf: "Hat PDF-Anhänge",
    op_has_spreadsheet: "Hat Tabellen-Anhänge",
    op_has_video: "Hat Video-Anhänge",
    op_in_drafts: "In Entwürfen",
    chip_any_time: "Jederzeit",
    chip_last_7_days: "Letzte 7 Tage",
    chip_last_30_days: "Letzte 30 Tage",
    chip_last_6_months: "Letzte 6 Monate",
    chip_last_year: "Letztes Jahr",
    chip_older_than_year: "Älter als ein Jahr",
    chip_custom_range: "Eigener Zeitraum",
    chip_has_attachment: "Hat Anhang",
    chip_attachment_image: "Bild",
    chip_attachment_document: "Dokument",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Ungelesen",
    chip_name_or_email: "Name oder E-Mail",
    chip_no_people: "Keine passenden Personen",
    chip_advanced_search: "Erweiterte Suche",
    chip_everywhere: "Überall",
    chip_everywhere_hint: "Einschließlich Spam und Papierkorb",
    spam_trash_hidden_notice:
      "Einige Nachrichten in Spam und Papierkorb entsprechen Ihrer Suche.",
    search_index_partial:
      "Deine E-Mails sind auf diesem Gerät noch nicht vollständig indexiert, daher fehlen in diesen Ergebnissen möglicherweise einige Nachrichten.",
    search_index_incomplete:
      "Ein Teil Ihres Suchindex konnte auf diesem Gerät nicht gelesen werden, daher fehlen in diesen Ergebnissen möglicherweise einige Nachrichten.",
    view_spam_trash_messages: "Nachrichten ansehen",
    search_scope_anywhere: "E-Mails, Spam & Papierkorb",
    op_in_anywhere: "Überall, einschließlich Spam und Papierkorb",
    op_in_inbox: "Im Posteingang",
    op_in_sent: "Im Gesendet-Ordner",
    op_in_trash: "Im Papierkorb",
    op_larger_than: "Größer als (z.B. 5mb)",
    op_read_emails: "Gelesene E-Mails",
    op_search_by_folder: "Nach Ordner suchen",
    op_search_by_label: "Nach Label suchen",
    op_search_by_message_id: "Nach Nachrichten-ID suchen",
    op_search_by_recipient: "Nach Empfänger suchen",
    op_search_by_sender: "Nach Absender suchen",
    op_search_filename: "Anhang-Dateiname suchen",
    op_search_in_subject: "Im Betreff suchen",
    op_size_range: "Größenbereich (z.B. 1mb-10mb)",
    op_smaller_than: "Kleiner als (z.B. 1mb)",
    op_starred_emails: "Markierte E-Mails",
    op_unread_emails: "Ungelesene E-Mails",
    op_without_attachments: "Ohne Anhänge",
    keep_subscription: "Abo behalten",
    open_unsubscribe_page: "Abmeldeseite öffnen",
    param_removed_from_n_links: "{{param}} aus {{count}} Link(s) entfernt",
    reply_quote_header: "Am {{ date }} schrieb {{ name }}:",
    reply_subject_prefix: "Aw:",
    reply_from_mismatch_title: "Von einer anderen Adresse antworten?",
    reply_from_mismatch_message:
      "Diese E-Mail wurde an {{ received }} empfangen, Ihre Antwort wird aber von {{ selected }} gesendet. Eine Antwort von einer anderen Adresse kann diese dem Absender offenlegen, und die Antwort kann abgelehnt werden.",
    reply_from_mismatch_use_received: "Empfangsadresse verwenden",
    sending_disabled_badge: "Senden deaktiviert",
    shake_feedback_prompt: "Funktioniert etwas nicht? Teilen Sie es uns mit.",
    shake_feedback_send: "Feedback senden",
    shake_feedback_dismiss: "Nein, danke",
    reply_from_mismatch_banner:
      "Diese E-Mail ging an {{ received }}, aber deine Antwort wird von {{ selected }} gesendet.",
    reply_from_mismatch_banner_switch: "Von {{ received }} senden",
    reply_from_mismatch_send_anyway: "Trotzdem senden",
    reply_from_unknown_title: "Absenderadresse prüfen",
    reply_from_unknown_message:
      "Aster kann nicht feststellen, welche Ihrer Adressen diese E-Mail empfangen hat. Ihre Antwort wird von {{ selected }} gesendet. Um von einer anderen Adresse zu senden, brechen Sie ab und wählen Sie sie zuerst aus.",
    search_date_within: "Datum innerhalb",
    search_does_not_have: "Hat nicht",
    search_from_placeholder: "name@beispiel.com",
    search_has_words: "Hat die Wörter",
    search_section_message: "Nachricht",
    search_section_filters: "Filter",
    search_message_content: "Nachrichteninhalt durchsuchen",
    search_message_content_help: "Über die Suche im Nachrichteninhalt",
    search_message_content_help_body:
      "Ihre Nachrichten sind Ende-zu-Ende-verschlüsselt, daher müssen sie auf diesem Gerät heruntergeladen und indiziert werden, bevor ihr Text durchsucht werden kann. Dies kann erheblichen Speicherplatz beanspruchen. Der Index verlässt dieses Gerät nie und wird beim Abmelden entfernt.",
    search_placeholder_hint: "E-Mails, Kontakte und Ordner durchsuchen",
    search_scope_all: "Alle E-Mails",
    search_scope_label: "Suche",
    search_size_greater: "größer als",
    search_size_label: "Größe",
    search_size_less: "kleiner als",
    search_size_op: "Größenvergleich",
    search_size_unit: "Größeneinheit",
    search_to_placeholder: "name@beispiel.com",
    search_subject_placeholder: "Wörter im Betreff",
    search_has_words_placeholder: "Wörter irgendwo in der Nachricht",
    search_does_not_have_placeholder: "Auszuschließende Wörter",
    search_within_1_day: "1 Tag",
    search_within_1_month: "1 Monat",
    search_within_1_week: "1 Woche",
    search_within_1_year: "1 Jahr",
    search_within_2_weeks: "2 Wochen",
    search_within_3_days: "3 Tage",
    search_within_3_months: "3 Monate",
    search_within_6_months: "6 Monate",
    search_within_any: "Jederzeit",
    searching_message_content: "Nachrichteninhalt durchsuchen",
    search_taking_too_long: "Die Suche dauert zu lange",
    search_refine_terms:
      "Versuchen Sie, Ihre Suche mit spezifischeren Begriffen einzugrenzen.",
    refine_your_search_action: "Suche eingrenzen",
    turn_off_indexing_action: "Indizierung ausschalten",
    select_all_in_folder:
      "Alle {{ count }} Unterhaltungen in {{ folder }} auswählen",
    select_all_in_folder_one:
      "{{ count }} Unterhaltung in {{ folder }} auswählen",
    show_headers: "Vollständige Kopfzeilen anzeigen",
    show_trimmed_content: "Gekürzten Inhalt anzeigen",
    size_label: "Größe:",
    spam_auto_delete_notice:
      "Nachrichten im Spam-Ordner werden nach {{ days }} Tagen gelöscht.",
    trash_auto_delete_notice_family:
      "Nachrichten werden {{ days }} Tage nach dem Verschieben in den Papierkorb gelöscht, wie vom Familienadministrator festgelegt.",
    spam_auto_delete_notice_family:
      "Nachrichten im Spam-Ordner werden nach {{ days }} Tagen gelöscht, wie vom Familienadministrator festgelegt.",
    spy_pixels_blocked: "Spionage-Pixel blockiert",
    stylesheet: "Stylesheet",
    to_recipients_prefix: "an {{ recipients }}",
    received_on_prefix: "empfangen an {{ address }}",
    received_via_alias: "zugestellt an Ihren Alias {{ address }}",
    alias_sender_leaked_title:
      "Diese Adresse wurde möglicherweise weitergegeben oder verkauft",
    alias_sender_unexpected:
      "{{ domain }} gehört nicht zu den Websites, die Sie für {{ address }} gespeichert haben.",
    alias_sender_ghost:
      "{{ domain }} hat an Ihren Ghost-Alias {{ address }} geschrieben, aber Sie haben in dieser Unterhaltung nichts geschrieben.",
    alias_sender_disable: "Diese Adresse deaktivieren",
    alias_sender_approve: "Dieser Absender ist in Ordnung",
    exact_sent: "Gesendet: {{ date }}",
    exact_received: "Empfangen: {{ date }}",
    forwarded_via: "über {{ address }}",
    forwarded_by_label: "Weitergeleitet von",
    new_reaction: "Neue Reaktion",
    tracker: "Tracker",
    trackers: "Tracker",
    tracking_protection: "Tracking-Schutz",
    trash_auto_delete_notice:
      "Nachrichten werden {{ days }} Tage nach dem Verschieben in den Papierkorb gelöscht.",
    try_adjusting_filters:
      "Passen Sie Ihre Filter an oder suchen Sie nach etwas anderem",
    url_label: "URL",
    official_sender: "Offizielle Aster-Adresse",
    official_sender_desc:
      "Diese Nachricht stammt von einer offiziellen Aster-Adresse. Aster fragt Sie niemals per E-Mail nach Ihrem Passwort oder Ihrer Wiederherstellungsphrase.",
    system_sender_no_replies:
      "Diese Adresse versendet automatische Nachrichten und kann keine Antworten empfangen.",
    zero_access_encrypted: "Ende-zu-Ende-verschlüsselt",
    sort_by: "Sortieren nach",
    sort_date: "Datum",
    sort_field_sender: "Absender",
    sort_field_subject: "Betreff",
    sort_field_size: "Größe",
    sort_a_to_z: "A bis Z",
    sort_z_to_a: "Z bis A",
    sort_largest_first: "Größte zuerst",
    sort_smallest_first: "Kleinste zuerst",
    sort_waiting_for_index:
      "Verfügbar, sobald die Suche fertig indexiert hat ({{percent}} %)",
    sort_not_with_categories: "Nicht verfügbar mit Posteingangskategorien",
    sort_only_by_date_here: "Hier nur nach Datum sortiert",
    list_load_more_failed: "Weitere E-Mails konnten nicht geladen werden.",
    newest_first: "Neueste zuerst",
    oldest_first: "Älteste zuerst",
    archive_conversation_count:
      "Konversation archivieren ({{count}} Nachrichten)",
    move_conversation_to_trash_count:
      "Konversation in den Papierkorb verschieben ({{count}} Nachrichten)",
    translation_unsupported: "{{language}} wird noch nicht unterstützt.",
    translation_unsupported_info_title: "Warum das nicht übersetzt wurde",
    translation_unavailable_info_title: "Warum das nicht übersetzt wurde",
    translation_unsupported_info_body:
      "Die Übersetzung läuft vollständig auf Ihrem Gerät und funktioniert deshalb nur mit den Sprachpaketen, die Aster mitliefert. Für {{language}} gibt es noch kein Paket, und es wurde nichts an einen Server gesendet.",
    translation_unsupported_info_body_list:
      "Die Übersetzung läuft vollständig auf Ihrem Gerät und funktioniert deshalb nur mit den Sprachpaketen, die Aster mitliefert. Für {{language}} gibt es noch kein Paket. Derzeit verfügbar: {{languages}}. Es wurde nichts an einen Server gesendet.",
    translation_unavailable_info_body:
      "Der Übersetzer auf dem Gerät konnte diese Nachricht nicht fertigstellen. Das kann passieren, wenn das Sprachpaket noch heruntergeladen wird, die Nachricht mehrere Sprachen mischt oder überwiegend aus Namen, Zahlen und Links besteht. Es wurde nichts an einen Server gesendet.",
    more_folders_count_one: "+{{count}} weiterer Ordner",
    more_folders_count_other: "+{{count}} weitere Ordner",
    more_messages_count: "{{count}} weitere Nachrichten",
    more_messages_count_one: "{{count}} weitere Nachricht",
    more_messages_count_other: "{{count}} weitere Nachrichten",
    reply_to_name: "Antwort an {{name}}",
    reply_all_to_name: "Antwort an {{name}} und alle",
    forward_message_heading: "Nachricht weiterleiten",
    param_removed_from_n_links_one: "{{param}} aus {{count}} Link entfernt",
    param_removed_from_n_links_other: "{{param}} aus {{count}} Links entfernt",
    bulk_archive_title: "{{count}} E-Mails archivieren?",
    bulk_archive_title_one: "1 E-Mail archivieren?",
    bulk_archive_title_other: "{{count}} E-Mails archivieren?",
    bulk_delete_title: "{{count}} E-Mails endgültig löschen?",
    bulk_delete_title_one: "1 E-Mail endgültig löschen?",
    bulk_delete_title_other: "{{count}} E-Mails endgültig löschen?",
    bulk_spam_title: "{{count}} E-Mails als Spam melden?",
    bulk_spam_title_one: "1 E-Mail als Spam melden?",
    bulk_spam_title_other: "{{count}} E-Mails als Spam melden?",
    bulk_trash_title: "{{count}} E-Mails in den Papierkorb verschieben?",
    bulk_trash_title_one: "1 E-Mail in den Papierkorb verschieben?",
    bulk_trash_title_other: "{{count}} E-Mails in den Papierkorb verschieben?",
    confirm_bulk_action_count_description:
      "Das betrifft alle {{count}} E-Mails.",
    confirm_bulk_action_count_description_one: "Das betrifft 1 E-Mail.",
    confirm_bulk_action_count_description_other:
      "Das betrifft alle {{count}} E-Mails.",
    confirm_bulk_action_scope_description:
      "Das betrifft alle {{count}} E-Mails in {{scope}}.",
    confirm_bulk_action_scope_description_one:
      "Das betrifft die 1 E-Mail in {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Das betrifft alle {{count}} E-Mails in {{scope}}.",
    remove_from_folder: "Aus Ordner entfernen",
    remove_label: "Label entfernen",
    sender_rule_confirm: "Regel erstellen",
    sender_rule_created:
      "Neue Mail von diesem Absender landet jetzt in {{category}}.",
    sender_rule_name: "{{sender}} nach {{category}}",
    sender_rule_offer:
      "Sie verschieben E-Mails von {{sender}} immer wieder nach {{category}}. Soll das automatisch passieren?",
    category_future_prompt_one:
      "In {{category}} verschoben. Auch künftige Nachrichten von {{sender}} hierhin verschieben?",
    category_future_prompt_many:
      "In {{category}} verschoben. Auch künftige Nachrichten von diesen {{count}} Absendern hierhin verschieben?",
    category_future_done_one:
      "Künftige Nachrichten von {{sender}} landen in {{category}}.",
    category_future_done_many:
      "Künftige Nachrichten von diesen {{count}} Absendern landen in {{category}}.",
    screener_everyone_at: "alle bei @{{domain}}",
    screener_result_let_in:
      "{{who}} zugelassen. {{count}} E-Mails nach {{place}} verschoben.",
    screener_result_let_in_one:
      "{{who}} zugelassen. {{count}} E-Mail nach {{place}} verschoben.",
    screener_result_blocked:
      "{{who}} blockiert. {{count}} E-Mails in den Papierkorb verschoben.",
    screener_result_blocked_one:
      "{{who}} blockiert. {{count}} E-Mail in den Papierkorb verschoben.",
    screener_result_spam:
      "{{who}} als Spam markiert. {{count}} E-Mails nach Spam verschoben.",
    screener_result_spam_one:
      "{{who}} als Spam markiert. {{count}} E-Mail nach Spam verschoben.",
    screener_sender_gone:
      "Dieser Absender wurde bereits auf einem anderen Gerät bearbeitet.",
    screener_undo_failed:
      "Rückgängig machen fehlgeschlagen. Versuchen Sie es erneut.",
    screener_banner_title: "{{count}} neue Absender warten",
    screener_banner_title_one: "{{count}} neuer Absender wartet",
    screener_banner_body:
      "Ihre E-Mails werden zurückgehalten, bis Sie entscheiden. Der älteste wartet seit {{count}} Tagen.",
    screener_banner_body_one:
      "Ihre E-Mails werden zurückgehalten, bis Sie entscheiden. Der älteste wartet seit {{count}} Tag.",
    screener_banner_body_today:
      "Ihre E-Mails werden zurückgehalten, bis Sie entscheiden. Der älteste kam heute an.",
    screener_review: "Absender prüfen",
    screener_title: "Neue Absender",
    screener_subtitle:
      "{{count}} warten, älteste zuerst. Absender erfahren nie, wie Sie entscheiden.",
    screener_subtitle_one:
      "{{count}} wartet. Absender erfahren nie, wie Sie entscheiden.",
    screener_back_to_inbox: "Zurück zum Posteingang",
    screener_let_in: "Zulassen",
    screener_block: "Blockieren",
    screener_let_in_options: "Optionen zum Zulassen von {{name}}",
    screener_block_options: "Optionen zum Blockieren von {{name}}",
    screener_menu_who: "Wer",
    screener_menu_deliver_to: "Zustellen an",
    screener_menu_their_mail: "Ihre E-Mails",
    screener_only_address: "Nur {{address}}",
    screener_everyone_at_domain: "Alle bei @{{domain}}",
    screener_block_completely: "Vollständig blockieren",
    screener_block_completely_hint:
      "Wartende E-Mails kommen in den Papierkorb. Künftige E-Mails werden nicht zugestellt.",
    screener_block_spam: "Als Spam markieren",
    screener_block_spam_hint: "Wartende und künftige E-Mails landen im Spam.",
    screener_waiting_days: "Wartet seit {{count}} Tagen",
    screener_waiting_days_one: "Wartet seit {{count}} Tag",
    screener_waiting_today: "Heute eingegangen",
    screener_show_all: "Alle {{count}} E-Mails anzeigen",
    screener_show_fewer: "Weniger anzeigen",
    screener_more_hidden:
      "{{count}} weitere E-Mails können hier nicht angezeigt werden.",
    screener_more_hidden_one:
      "{{count}} weitere E-Mail kann hier nicht angezeigt werden.",
    screener_no_preview: "Diese E-Mail kann hier nicht angezeigt werden.",
    screener_read_only:
      "Als reiner Text angezeigt. Links und Bilder bleiben aus, bis Sie den Absender zulassen.",
    screener_empty_title: "Niemand wartet",
    screener_empty_body:
      "Neue Absender erscheinen hier und in Ihrem Posteingang.",
    screener_off_title: "Der Screener ist aus",
    screener_off_body:
      "Schalten Sie ihn ein, um E-Mails von Personen zurückzuhalten, von denen Sie noch nichts gehört haben.",
    screener_open_settings: "Screener-Einstellungen",
    screener_load_failed: "Neue Absender konnten nicht geladen werden.",
    screener_shortcut_let_in: "Zulassen",
    screener_shortcut_block: "Blockieren",
    screener_shortcut_move: "Weiter oder zurück",
    screener_shortcut_undo: "Rückgängig",
    screener_deciding: "Ihre Auswahl wird gespeichert",
    screener_more_choices: "Weitere Optionen für {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad und Android",
    mail_desktop_platforms: "Windows, Mac und Linux",
    download_apps_sync_note:
      "Ihre E-Mails, Kontakte und Einstellungen bleiben auf jedem Gerät synchron, auf dem Sie sich anmelden.",
    custom_domain_later_note:
      "Sie können später in den Einstellungen eine Domain hinzufügen.",
    notifications_private_note:
      "In den Einstellungen können Sie jederzeit festlegen, welche Mitteilungen Sie erhalten.",
    turn_on_notifications: "Mitteilungen aktivieren",
    recovery_codes_only_way:
      "Aster kann Ihr Passwort nicht sehen und Ihre E-Mails nicht lesen. Wenn Sie Ihr Passwort vergessen, brauchen Sie diese Codes, um Ihr Konto wiederherzustellen.",
    password_requirements: "Passwortanforderungen",
    account_chooser_title: "Konto auswählen",
    account_chooser_body:
      "Diese Adresse gehört zu keinem Konto, das auf diesem Gerät angemeldet ist. Wähle ein Konto aus, um fortzufahren.",
    account_chooser_signed_out_body:
      "Wähle ein auf diesem Gerät gespeichertes Konto aus, um fortzufahren.",
    account_chooser_empty: "Auf diesem Gerät ist kein Konto angemeldet.",
    passkey_verification: "Mit Passkey verifizieren",
    use_passkey_or_key:
      "Verwenden Sie den Passkey auf diesem Gerät, in Ihrem Passwortmanager oder auf Ihrem Sicherheitsschlüssel",
    use_passkey_instead: "Stattdessen Passkey verwenden",
    sign_in: "Anmelden",
    sign_out: "Abmelden",
    sign_up: "Registrieren",
    your_accounts: "Ihre Konten",
    greeting: "Hallo, {{name}}",
    greeting_morning: "Guten Morgen",
    greeting_afternoon: "Guten Tag",
    greeting_evening: "Guten Abend",
    greeting_comma: ",",
    greeting_night: "Noch wach",
    manage_account: "Aster-Konto verwalten",
    sign_out_all: "Von allen Konten abmelden",
    session_expired_tag: "Sitzung abgelaufen",
    default_account: "Standard",
    change_photo: "Foto ändern",
    add_another_account: "Weiteres Konto hinzufügen",
    resubscribe_to_aster: "Aster erneut abonnieren",
    switch_to_account: "Zu diesem Konto wechseln",
    remove_account: "Von diesem Gerät entfernen",
    account_limit_for_plan:
      "Ihr Tarif erlaubt bis zu {{max}} angemeldete Konten. Führen Sie ein Upgrade durch, um weitere hinzuzufügen.",
    email: "E-Mail",
    password: "Passwort",
    confirm_password: "Passwort bestätigen",
    forgot_password: "Passwort vergessen?",
    reset_password: "Passwort zurücksetzen",
    remember_me: "Angemeldet bleiben",
    create_account: "Konto erstellen",
    already_have_account: "Haben Sie bereits ein Konto?",
    dont_have_account: "Haben Sie noch kein Konto?",
    terms_of_service: "Nutzungsbedingungen",
    privacy_policy: "Datenschutzrichtlinie",
    username: "Benutzername",
    sign_in_to_aster: "Bei Aster anmelden",
    signing_in: "Anmelden...",
    keep_signed_in: "Angemeldet bleiben",
    back_to_inbox: "Zurück zum Posteingang",
    back_to_link_device: "Zurück zu „Gerät verknüpfen“",
    enter_password_placeholder: "Geben Sie Ihr Passwort ein",
    authenticating: "Authentifizierung...",
    fetching_auth_data: "Authentifizierungsdaten werden abgerufen...",
    verifying_credentials: "Zugangsdaten werden überprüft...",
    sign_in_enhanced_unavailable:
      "Aster Mail konnte den erweiterten Anmeldeschutz für dieses Konto nicht verwenden, daher sind Sie noch nicht angemeldet. Wenn Sie Ihr Passwort auf einem anderen Gerät geändert haben, melden Sie sich erneut an, um mit dem Standardschutz fortzufahren.",
    sign_in_older_method_requested:
      "Der Server hat dieses Gerät aufgefordert, für Ihr Konto die ältere Anmeldemethode zu verwenden, daher sind Sie noch nicht angemeldet. Das sollte nur passieren, wenn Sie Ihr Passwort auf einem anderen Gerät geändert haben. Wenn Sie es geändert haben, melden Sie sich erneut an, um fortzufahren. Wenn nicht, melden Sie sich auf diesem Gerät nicht an und wenden Sie sich an den Support.",
    sign_in_standard_protection:
      "Der erweiterte Anmeldeschutz ist derzeit nicht verfügbar. Sie wurden mit dem Standardschutz angemeldet.",
    sign_in_enhanced_required:
      "Aster Mail konnte den erweiterten Anmeldeschutz nicht verwenden, daher sind Sie nicht angemeldet. Dieses Gerät meldet sich bei diesem Konto nur mit erweitertem Schutz an. Versuchen Sie es in einigen Minuten erneut.",
    checkout_link_expired:
      "Dieser Anmeldelink ist abgelaufen. Melden Sie sich mit Ihrem Benutzernamen und Passwort an.",
    decrypting_vault: "Ihr Schlüsseltresor wird entschlüsselt...",
    getting_user_info: "Benutzerinformationen werden abgerufen...",
    checkout_confirm_title: "Anmeldung abschließen",
    checkout_confirm_description:
      "Ihr Kauf ist abgeschlossen. Fahren Sie als {{email}} fort, um Ihr Postfach zu öffnen.",
    checkout_confirm_description_crypto:
      "Ihr Konto ist bereit. Fahren Sie als {{email}} fort, um die Zahlung abzuschließen.",
    enter_backup_code: "Backup-Code eingeben",
    backup_code_length_error:
      "Ein Backup-Code ist 12 Zeichen lang (8 bei älteren Codes). Prüfen Sie den Code und versuchen Sie es erneut.",
    two_fa_temporarily_locked:
      "Zu viele Fehlversuche. Die Zwei-Faktor-Prüfung ist für etwa 15 Minuten gesperrt.",
    two_fa_code_already_used:
      "Dieser Code wurde gerade verwendet. Warten Sie, bis Ihre Authenticator-App einen neuen Code anzeigt, und versuchen Sie es erneut.",
    too_many_2fa_attempts:
      "Zu viele 2FA-Versuche. Warten Sie einige Minuten und versuchen Sie es dann erneut.",
    sign_in_session_expired:
      "Ihre Anmeldesitzung ist abgelaufen. Gehen Sie zurück und melden Sie sich erneut an.",
    backup_codes_remaining_after_login: "{{count}} Backup-Codes übrig",
    backup_codes_remaining_after_login_one: "{{count}} Backup-Code übrig",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Stattdessen Authentifizierungs-App verwenden",
    recovery_code_in_backup_field:
      "Das ist ein Wiederherstellungscode, kein Backup-Code. Um ihn zu verwenden, setzen Sie Ihr Passwort mit Ihrem Wiederherstellungscode zurück.",
    reset_with_recovery_code: "Mit Wiederherstellungscode zurücksetzen",
    no_backup_codes_title: "Ohne Passkey anmelden",
    no_backup_codes_description:
      "Backup-Codes gibt es nur zusammen mit einer Authentifizierungs-App, und dieses Konto verwendet keine. Um sich ohne Passkey anzumelden, setzen Sie Ihr Passwort mit einem Ihrer Wiederherstellungscodes zurück. Ihre E-Mails, Kontakte und Einstellungen bleiben erhalten, und Sie können danach einen neuen Passkey hinzufügen.",
    try_passkey_again: "Passkey erneut versuchen",
    two_factor_auth_title: "Zwei-Faktor-Authentifizierung",
    use_backup_code_instead: "Stattdessen einen Backup-Code verwenden",
    recovery_codes_warning:
      "Ohne Wiederherstellungscodes kann niemand Ihren Zugang zu diesem Konto wiederherstellen, falls Sie Ihr Passwort vergessen, und Ihre verschlüsselten Daten wären für immer verloren. Trotzdem ohne Speichern fortfahren?",
    create_aster_account: "Erstellen Sie Ihr Aster-Konto",
    create_your_free_account: "Erstellen Sie Ihr kostenloses Konto",
    one_account_all_services:
      "Ein Konto für alle Aster-Dienste. Kostenlos, sicher und privat.",
    create_free_account: "Kostenloses Konto erstellen",
    sign_in_existing: "Bei bestehendem Konto anmelden",
    your_new_aster_address: "Ihre neue Aster Mail-Adresse",
    profile_color: "Profilfarbe",
    secure_your_account: "Sichern Sie Ihr Konto",
    setting_up_account: "Ihr Konto wird eingerichtet",
    save_recovery_codes: "Speichern Sie Ihre Wiederherstellungscodes",
    store_codes_safely:
      "Bewahren Sie diese an einem sicheren Ort auf, etwa in einem Passwort-Manager oder als Ausdruck. Jeder Code funktioniert einmal.",
    download_key: "Schlüssel herunterladen",
    download_as_text: "Als Text herunterladen",
    recovery_download_failed:
      "Die Datei konnte nicht heruntergeladen werden. Versuchen Sie es erneut.",
    add_backup_email: "Backup-E-Mail hinzufügen",
    skip_for_now: "Vorerst überspringen",
    create_your_account: "Konto erstellen",
    welcome_workspace_subtitle:
      "Willkommen bei Aster. Wählen Sie einen Benutzernamen, um zu beginnen.",
    username_placeholder: "Benutzername",
    switch_domain: "Domain wechseln",
    sign_in_domain_hint:
      "Wählen Sie die Domain Ihrer Adresse. Wenn Sie unsicher sind, funktionieren beide.",
    terms_footer_continue:
      "Indem Sie fortfahren, bestätigen Sie, dass Sie Folgendes gelesen haben und akzeptieren:",
    terms_footer_next:
      "Indem Sie oben auf Weiter klicken, bestätigen Sie, dass Sie Folgendes gelesen haben und akzeptieren:",
    create_a_password: "Passwort erstellen",
    recommend_strong_password:
      "Verwenden Sie mindestens 12 Zeichen mit Groß- und Kleinbuchstaben und einer Zahl",
    downloading: "Wird heruntergeladen...",
    copy_key: "Schlüssel kopieren",
    copy_codes: "Codes kopieren",
    copy_codes_to_clipboard: "In Zwischenablage kopieren",
    password_recovery_email: "E-Mail-Adresse zur Passwort-Wiederherstellung",
    recovery_email_step_desc:
      "Fügen Sie eine E-Mail-Adresse hinzu, damit Sie wieder in Ihr Konto kommen, falls Sie Ihre Wiederherstellungscodes verlieren.",
    download_apps_title: "Mobile- und Desktop-Apps herunterladen",
    download_apps_desc: "Nehmen Sie Ihr Postfach auf jedes Gerät mit.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc:
      "Verschlüsselte E-Mails auf dem Smartphone lesen und senden.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Die Desktop-App für Windows, macOS und Linux.",
    notifications_step_title: "Browser-Benachrichtigungen aktivieren",
    notifications_step_desc:
      "Werde benachrichtigt, wenn neue E-Mails eintreffen, auch wenn dieser Tab im Hintergrund ist.",
    notifications_turned_on: "Benachrichtigungen sind aktiviert",
    notifications_blocked_hint:
      "Benachrichtigungen sind blockiert. Um sie zu aktivieren, erlauben Sie Benachrichtigungen für diese Website in Ihren Browsereinstellungen.",
    notifications_sample_body:
      "Sie erhalten eine Benachrichtigung wie diese, wenn neue E-Mails eintreffen.",
    notification_preview_title: "Neue Nachricht",
    notification_preview_body:
      "Sie haben eine neue Nachricht in Ihrem Posteingang.",
    turn_on: "Aktivieren",
    addresses_step_title: "Adressen für verschiedene Zwecke erstellen",
    addresses_step_desc:
      "Fügen Sie zusätzliche Adressen für Arbeit, Newsletter oder Einkäufe hinzu. Alle landen im selben Posteingang.",
    address_n: "Adresse {{n}}",
    address_must_begin_end_alphanumeric:
      "Die E-Mail-Adresse muss mit einem Buchstaben oder einer Zahl beginnen und enden.",
    addresses_step_check_failed:
      "Die Sicherheitsprüfung wurde nicht abgeschlossen. Versuchen Sie es erneut oder überspringen Sie diesen Schritt.",
    custom_domain_step_title:
      "Personalisieren Sie Ihre Adresse mit einer eigenen Domain",
    custom_domain_step_desc:
      "Senden und empfangen Sie E-Mails über eine Adresse auf einer Domain, die Ihnen gehört.",
    custom_domain_own: "Eine Domain einrichten, die Sie bereits besitzen",
    custom_domain_own_desc:
      "Verbinden Sie in wenigen Minuten eine Domain von einem beliebigen Registrar.",
    custom_domain_new: "Neue Domain kaufen",
    custom_domain_new_desc:
      "Suchen und kaufen Sie eine Domain, ohne Aster zu verlassen.",
    recovery_email_required_gate_title:
      "E-Mail-Adresse zur Wiederherstellung erforderlich",
    recovery_email_required_gate_desc:
      "Für die Erstellung eines weiteren Kontos ist eine Wiederherstellungs-E-Mail erforderlich. Dies schützt alle Ihre Konten.",
    username_min_length: "Verwenden Sie mindestens 3 Zeichen",
    username_max_length: "Verwenden Sie weniger als 40 Zeichen.",
    username_not_available:
      "Dieser Nutzername ist nicht verfügbar. Versuchen Sie einen anderen.",
    password_req_length: "Mindestens 8 Zeichen",
    password_req_uppercase: "Ein Großbuchstabe",
    password_req_lowercase: "Ein Kleinbuchstabe",
    password_req_number: "Eine Zahl",
    passwords_do_not_match_register:
      "Die Passwörter stimmen nicht überein. Geben Sie sie erneut ein.",
    registration_failed:
      "Die Registrierung wurde nicht abgeschlossen, und es wurde kein Konto erstellt. Beginnen Sie von vorn und versuchen Sie es erneut.",
    recovery_codes_copied: "Wiederherstellungscodes kopiert",
    recovery_code_copied: "Wiederherstellungscode kopiert",
    continue_without_download: "Ohne Herunterladen fortfahren",
    please_enter_valid_email:
      "Geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.",
    recovery_email_conflict:
      "Diese Adresse schützt bereits die maximal möglichen 20 Aster-Konten. Verwenden Sie eine andere Adresse.",
    no_ads_no_tracking: "Keine Werbung, kein Tracking",
    use_8_characters: "Verwenden Sie mindestens 8 Zeichen",
    try_12_characters: "Versuchen Sie 12+ Zeichen für bessere Sicherheit",
    mix_case: "Mischen Sie Groß- und Kleinbuchstaben",
    add_numbers: "Fügen Sie einige Zahlen hinzu",
    password_weak: "Schwach",
    password_fair: "Mittel",
    password_good: "Gut",
    password_strong: "Stark",
    please_enter_email_address: "Geben Sie Ihre E-Mail-Adresse ein.",
    invalid_recovery_code:
      "Dieser Code passt nicht zu diesem Konto. Gleichen Sie ihn mit Ihrer gespeicherten Liste ab und geben Sie ihn erneut ein. Leerzeichen und Großschreibung spielen keine Rolle.",
    recovery_locked_out:
      "Für dieses Konto gab es zu viele Wiederherstellungsversuche. Sie können es in {{time}} erneut versuchen. Keiner Ihrer Codes wurde verwendet, Sie haben also weiterhin alle.",
    invalid_backup_code:
      "Dieser Backup-Code stimmt nicht. Jeder Code funktioniert nur einmal, probieren Sie daher den nächsten unbenutzten Code aus Ihrer Liste.",
    new_password_placeholder: "Neues Passwort",
    confirm_password_placeholder: "Passwort bestätigen",
    email_address_placeholder: "E-Mail-Adresse",
    recovery_failed:
      "Die Wiederherstellung Ihres Kontos konnte nicht abgeschlossen werden. Beginnen Sie von vorn und versuchen Sie es erneut. Ihr Konto bleibt unverändert.",
    add_special_characters: "Fügen Sie Sonderzeichen hinzu (!@#$%)",
    verifying_recovery_code: "Wiederherstellungscode wird überprüft...",
    recovering_account_data: "Kontodaten werden wiederhergestellt...",
    saving_new_credentials: "Neue Zugangsdaten werden gespeichert...",
    recover_your_account: "Stellen Sie Ihr Konto wieder her",
    enter_email_associated:
      "Geben Sie die Adresse des Kontos ein, das Sie wiederherstellen möchten.",
    back_to_sign_in: "Zurück zur Anmeldung",
    email_me_reset_link: "Reset-Link per E-Mail senden",
    reset_link_sent_title: "Prüfen Sie Ihre E-Mails",
    resend_reset_link: "Link erneut senden",
    reset_link_sent_desc:
      "Wenn dieses Konto eine bestätigte Wiederherstellungs-E-Mail hat, hat Aster einen Link zum Zurücksetzen dorthin gesendet. Der Link läuft in 30 Minuten ab. Wenn Sie die E-Mail nicht sehen, prüfen Sie Ihren Spam-Ordner.",
    sending_reset_link: "Reset-Link wird gesendet...",
    reset_your_password: "Passwort zurücksetzen",
    reset_choose_new_password: "Wählen Sie ein neues Passwort für Ihr Konto.",
    reset_current_password: "Aktuelles Passwort",
    reset_current_password_keeps_keys:
      "Gib dein aktuelles Passwort ein, damit deine Verschlüsselungsschlüssel gleich bleiben und deine E-Mails lesbar bleiben. Wenn du es nicht kennst, verwende stattdessen einen Wiederherstellungscode.",
    reset_current_password_required:
      "Gib dein aktuelles Passwort ein oder verwende stattdessen einen Wiederherstellungscode.",
    reset_legacy_login_salt:
      "Um deine bisherigen E-Mails mit deinem aktuellen Passwort zu behalten, öffne diesen Link zum Zurücksetzen auf einem Gerät, das du schon mit Aster verwendet hast. Wenn das nicht möglich ist, verwende stattdessen einen Wiederherstellungscode.",
    reset_lost_everything:
      "Ich habe mein Passwort und meine Wiederherstellungscodes verloren",
    reset_remember_password: "Ich kenne mein Passwort",
    reset_lost_everything_warning:
      "Ohne dein Passwort oder einen Wiederherstellungscode kann Aster deine Verschlüsselungsschlüssel nicht entsperren. Beim Zurücksetzen werden neue Schlüssel erstellt, und deine vorhandenen E-Mails werden unlesbar, sofern du nicht später dein vorheriges Passwort oder einen Wiederherstellungscode findest.",
    reset_lost_everything_confirm:
      "Ich verstehe, dass meine vorhandenen E-Mails unlesbar werden",
    reset_lost_everything_confirm_required:
      "Um ohne dein Passwort zurückzusetzen, bestätige, dass deine vorhandenen E-Mails unlesbar werden.",
    reset_current_password_optional: "Aktuelles Passwort (optional)",
    reset_current_password_hint:
      "Wenn Sie Ihr aktuelles Passwort noch kennen, geben Sie es hier ein. Ihre früheren E-Mails sind dann sofort nach der Anmeldung verfügbar. Lassen Sie das Feld leer, können Sie Ihre früheren E-Mails später mit einem Wiederherstellungscode entsperren.",
    reset_unlocking_earlier_mail: "Ihre früheren E-Mails werden entsperrt...",
    reset_use_recovery_code:
      "Stattdessen einen Wiederherstellungscode verwenden",
    reset_new_codes_desc:
      "Bewahren Sie diese Codes an einem sicheren Ort auf. Behalten Sie auch Ihre alten Codes, denn einer davon kann Ihre früheren E-Mails nach der Anmeldung entsperren.",
    reset_invalid_or_expired:
      "Dieser Link zum Zurücksetzen ist ungültig oder abgelaufen. Fordern Sie einen neuen an.",
    request_new_reset_link: "Neuen Reset-Link anfordern",
    set_new_password: "Neues Passwort festlegen",
    resetting_password: "Passwort wird zurückgesetzt...",
    enter_recovery_code: "Wiederherstellungscode eingeben",
    enter_recovery_code_desc:
      "Gib einen der Wiederherstellungscodes ein, die du beim Erstellen deines Kontos gespeichert hast.",
    create_new_password: "Neues Passwort erstellen",
    choose_strong_password: "Wählen Sie ein sicheres Passwort für Ihr Konto",
    recovering_your_account: "Ihr Konto wird wiederhergestellt",
    please_dont_close:
      "Lassen Sie dieses Fenster geöffnet, während Aster Ihr Konto wiederherstellt.",
    save_new_recovery_codes: "Speichern Sie Ihre neuen Wiederherstellungscodes",
    old_codes_invalidated:
      "Ihre alten Wiederherstellungscodes funktionieren nicht mehr. Bewahren Sie den neuen Satz an einem sicheren Ort auf, bevor Sie dieses Fenster schließen.",
    n_recovery_codes: "{{count}} Wiederherstellungscodes",
    import_mail_step_title: "Nehmen Sie Ihre E-Mails mit",
    import_mail_step_desc:
      "Übertragen Sie Nachrichten aus einem anderen Konto zu Aster. Hochgeladene Dateien werden auf Ihrem Gerät verschlüsselt, und E-Mails aus einem verbundenen Konto werden von den Servern von Aster verschlüsselt, bevor sie gespeichert werden.",
    import_mail_skip: "Mit leerem Posteingang starten",
    import_mail_privacy_note:
      "Sie können auch später in den Einstellungen importieren.",
    recovery_code_already_used:
      "Dieser Code wurde bereits verwendet. Jeder Code funktioniert einmal, geben Sie daher einen anderen aus Ihrer gespeicherten Liste ein.",
    recovery_code_replaced:
      "Dieser Code stammt aus einem älteren Satz, den Sie ersetzt haben. Geben Sie einen Code aus Ihrer neuesten gespeicherten Liste ein.",
    try_another_way: "Anders versuchen",
    recovery_email_label: "Aster-Adresse",
    recovery_domain_hint: "Wähle die Domain, die zu deinem Konto passt.",
    recovery_code_label: "Wiederherstellungscode",
    recovery_code_hint:
      "Jeder Code funktioniert einmal. Codes sehen so aus: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Andere Adresse verwenden",
    change_account_desc: "Stelle ein anderes Aster-Konto wieder her.",
    support_step_title: "Support kontaktieren",
    support_step_desc:
      "Aster kann deine verschlüsselten Daten nicht lesen. Ohne Wiederherstellungscode oder Wiederherstellungs-E-Mail kann sie niemand entsperren. Der Support prüft dein Konto und hilft dir bei den nächsten Schritten.",
    support_email_action: "Support anschreiben",
    support_help_center: "Hilfe-Center öffnen",
    other_ways_title: "Wiederherstellungsmethode wählen",
    other_ways_desc:
      "Wählen Sie, wie Sie wieder Zugriff auf Ihr Konto erhalten.",
    other_way_code_title: "Wiederherstellungscode verwenden",
    other_way_code_desc: "Geben Sie einen Ihrer gespeicherten Codes ein.",
    other_way_email_title: "Mit Wiederherstellungs-E-Mail zurücksetzen",
    other_way_email_desc:
      "Aster sendet einen Link an Ihre Wiederherstellungs-E-Mail, damit Sie ein neues Passwort wählen können.",
    other_way_none_title: "Ich habe nichts davon",
    other_way_none_desc:
      "Kontaktiere den Support. Wir helfen dir bei den nächsten Schritten.",
    reset_account_title: "Mit Wiederherstellungs-E-Mail zurücksetzen",
    reset_account_desc:
      "Aster sendet einen Link an Ihre Wiederherstellungs-E-Mail. Öffnen Sie ihn, um ein neues Passwort zu wählen. Ihre früheren E-Mails bleiben verschlüsselt, bis Sie sie mit einem Wiederherstellungscode oder Ihrem vorherigen Passwort entsperren.",
    send_reset_link: "Link zum Zurücksetzen senden",
    print_codes: "Drucken",
    codes_copied: "Codes kopiert.",
    i_saved_these_codes: "Ich habe diese Codes gespeichert",
    recovered_account_address:
      "Ihre Kontoadresse lautet {{address}}. Verwenden Sie diese Adresse zum Anmelden.",
    review_security_title: "Sicherheit überprüfen",
    review_security_desc:
      "Ihr Passwort wurde geändert und Ihr Konto wurde wiederhergestellt.",
    review_devices_signed_out: "Andere Geräte wurden abgemeldet.",
    review_two_step_off: "Bestätigung in zwei Schritten ist deaktiviert.",
    review_turn_on: "Aktivieren",
    review_recovery_email_kept:
      "Ihre Wiederherstellungs-E-Mail ist weiterhin festgelegt.",
    review_no_recovery_email: "Keine Wiederherstellungs-E-Mail.",
    review_add: "Hinzufügen",
    recovery_previous_password_placeholder: "Vorheriges Passwort eingeben",
    recovery_previous_password_body:
      "Deine Verschlüsselungsschlüssel sind noch mit dem Passwort geschützt, das du vor dieser Zurücksetzung verwendet hast. Damit deine E-Mails lesbar bleiben, gib dieses vorherige Passwort ein. Deine Schlüssel bleiben gleich und werden ab jetzt mit deinem neuen Passwort geschützt.",
    recovery_previous_password_required:
      "Gib dein vorheriges Passwort ein oder wähle Ich weiß es nicht mehr.",
    recovery_previous_password_incorrect:
      "Dieses Passwort entsperrt deine Verschlüsselungsschlüssel nicht. Prüfe es und versuche es erneut.",
    recovery_previous_password_forgot: "Ich weiß es nicht mehr",
    recovery_previous_password_use: "Vorheriges Passwort eingeben",
    recovery_previous_password_skipped_warning:
      "Dein Passwort wird zurückgesetzt und deine Verschlüsselungsschlüssel bleiben erhalten, sind aber weiterhin mit deinem vorherigen Passwort gesperrt. Deine E-Mails sind erst lesbar, wenn du dieses Passwort über das Banner Daten wiederherstellen eingibst.",
    review_keys_left_locked:
      "Deine Verschlüsselungsschlüssel bleiben erhalten, sind aber noch mit deinem vorherigen Passwort gesperrt. Um deine E-Mails zu lesen, wähle im Banner Daten wiederherstellen und gib dieses Passwort ein.",
    review_codes_left: "Noch {{count}} Wiederherstellungscodes übrig.",
    review_codes_left_one: "Noch {{count}} Wiederherstellungscode übrig.",
    review_codes_left_other: "Noch {{count}} Wiederherstellungscodes übrig.",
    password_reset_successful: "Ihr Passwort wurde zurückgesetzt",
    account_recovered_sign_in:
      "Melden Sie sich mit Ihrem neuen Passwort an. Danach können Sie Ihre früheren E-Mails mit einem Wiederherstellungscode oder Ihrem vorherigen Passwort entsperren.",
    check_your_inbox: "Überprüfen Sie Ihren Posteingang",
    generating_encryption_keys: "Verschlüsselungsschlüssel werden generiert...",
    creating_identity_keypair: "Identitätsschlüsselpaar wird erstellt...",
    creating_signed_prekey: "Signierter Vorschlüssel wird erstellt...",
    generating_recovery_codes: "Wiederherstellungscodes werden generiert...",
    encrypting_key_vault: "Schlüsseltresor wird verschlüsselt...",
    creating_recovery_backup: "Wiederherstellungs-Backup wird erstellt...",
    preparing_pgp_key: "PGP-Schlüssel wird vorbereitet...",
    creating_your_account: "Ihr Konto wird erstellt...",
    setup_taking_longer:
      "Das dauert länger als üblich. Lassen Sie diese Seite geöffnet, während Ihr Konto eingerichtet wird.",
    by_continuing: "Durch Fortfahren stimmen Sie unseren",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Anzeigename (optional)",
    compare_all_features: "Alle Funktionen vergleichen",
    encryption_keys_local:
      "Ihre privaten Schlüssel werden auf diesem Gerät mit Ihrem Passwort verschlüsselt, bevor sie gespeichert werden, daher kann Aster sie nicht lesen.",
    optional_backup_email_desc:
      "Fügen Sie eine Wiederherstellungs-E-Mail von einem anderen Anbieter hinzu. Dies ist optional, wird aber zur Kontowiederherstellung empfohlen.",
    verification_email_sent_to_desc:
      "Wir haben einen Bestätigungslink an {{email}} gesendet. Klicken Sie auf den Link zur Bestätigung.",
    waiting_for_verification: "Warten auf Bestätigung...",
    resend_verification_email: "Bestätigungs-E-Mail erneut senden",
    resend_in_seconds: "Erneut senden in {{seconds}}s",
    skip_verification: "Bestätigung überspringen",
    enter_credentials:
      "Geben Sie Ihre Anmeldedaten ein, um auf Ihr Konto zuzugreifen",
    backup_code_description:
      "Geben Sie einen Ihrer Backup-Codes ein, um sich anzumelden",
    backup_code_single_use:
      "Jeder Backup-Code kann nur einmal verwendet werden",
    enter_2fa_code:
      "Geben Sie den 6-stelligen Code aus Ihrer Authenticator-App ein",
    create_strong_password:
      "Erstellen Sie ein sicheres Passwort zum Schutz Ihres Kontos",
    recovery_email_required_notice:
      "Eine Wiederherstellungs-E-Mail ist erforderlich, um Spam zu verhindern.",
    username_alphanumeric:
      "Verwenden Sie Buchstaben, Zahlen und Punkte. Punkte dürfen nicht am Anfang, am Ende oder doppelt stehen.",
    password_max_length_register: "Verwenden Sie weniger als 128 Zeichen.",
    password_invalid_chars: "Verwenden Sie nur übliche Tastaturzeichen.",
    password_error_length:
      "Verwenden Sie mindestens 8 Zeichen für Ihr Passwort.",
    password_error_length_register:
      "Verwenden Sie mindestens 12 Zeichen für Ihr Passwort.",
    complete_captcha_first:
      "Schließen Sie die Sicherheitsprüfung ab, um fortzufahren.",
    password_error_uppercase: "Verwenden Sie mindestens einen Großbuchstaben.",
    password_error_lowercase: "Verwenden Sie mindestens einen Kleinbuchstaben.",
    password_error_number: "Verwenden Sie mindestens eine Ziffer.",
    password_hint_length: "Verwenden Sie mindestens 12 Zeichen",
    password_hint_case: "Fügen Sie Groß- und Kleinbuchstaben hinzu",
    password_hint_number: "Fügen Sie mindestens eine Ziffer hinzu",
    password_hint_confirm: "Geben Sie es zur Bestätigung noch einmal ein",
    password_hint_good: "Ihr Passwort ist gut",
    password_rule_length: "Mindestens 12 Zeichen",
    password_rule_case: "Groß- und Kleinbuchstaben",
    password_rule_number: "Mindestens eine Ziffer",
    passwords_match: "Passwörter stimmen überein",
    download_codes_pdf: "Als PDF herunterladen",
    abuse_flagged_message:
      "Unser Sicherheitssystem hat neue Registrierungen aus diesem Netzwerk vorerst gestoppt. Wenn Sie glauben, dass es sich um einen Fehler handelt, wenden Sie sich an hello@aster.me.",
    abuse_blocked_device:
      "Mit diesem Gerät wurde bereits die maximale Anzahl an Aster-Konten erstellt. Falls dies fehlerhaft erscheint, wenden Sie sich an hello@aster.me und geben Sie Ihre Referenznummer an.",
    abuse_blocked_network:
      "Unser Sicherheitssystem hat neue Registrierungen aus diesem Netzwerk vorerst angehalten. Versuchen Sie es später erneut, wechseln Sie in ein anderes Netzwerk oder schalten Sie Ihr VPN aus. Wenn Sie glauben, dass es sich um einen Fehler handelt, wenden Sie sich an hello@aster.me.",
    abuse_blocked_proof:
      "Ihr Browser hat die Sicherheitsprüfung nicht abgeschlossen. Aktualisieren Sie die App oder laden Sie die Seite neu und versuchen Sie es dann erneut. Wenn das weiterhin passiert, wenden Sie sich an hello@aster.me.",
    abuse_blocked_risk:
      "Unser Sicherheitssystem konnte diese Registrierung nicht bestätigen. Für eine Überprüfung wenden Sie sich an hello@aster.me und geben Sie Ihre Referenznummer an.",
    abuse_block_reference: "Referenz: {{reference}}",
    install_limit_title: "Sie haben das Kontolimit auf diesem Gerät erreicht",
    install_limit_body:
      "Auf jedem Gerät lässt sich eine festgelegte Anzahl kostenloser Konten erstellen, und dieses Gerät hat sie erreicht. Um fortzufahren, melden Sie sich bei einem bestehenden Konto an oder erweitern Sie eines Ihrer Konten, um weitere hinzuzufügen.",
    install_limit_sign_in: "Anmelden",
    install_limit_upgrade: "Erweitern",
    setup_address_title: "Wählen Sie Ihre Adresse",
    setup_address_available: "Diese Adresse ist verfügbar",
    setup_address_taken: "Diese Adresse ist vergeben",
    setup_alias_available: "Dieser Alias ist verfügbar",
    setup_alias_taken: "Dieser Alias ist vergeben",
    setup_name_label: "Anzeigename",
    setup_source_title: "Möchten Sie Ihre alten E-Mails importieren?",
    setup_source_question: "Sie können Ihre alten E-Mails zu Aster mitnehmen.",
    setup_source_other: "Andere",
    setup_source_new: "Ich möchte neu anfangen",
    setup_source_old_placeholder: "name@example.com",
    setup_source_old_address: "Ihre bisherige E-Mail-Adresse",
    setup_source_private: "Dies wird auf Ihrem Gerät geprüft.",
    setup_guide_skip: "Ich kenne mich aus",
    setup_guide_show: "Schritt für Schritt zeigen",
    setup_guide_open: "{{provider}} öffnen",
    setup_guide_next: "Weiter",
    setup_guide_step: "Schritt {{current}} von {{total}}",
    setup_guide_two_title: "Bestätigung in zwei Schritten aktivieren",
    setup_guide_two_body: "Google verlangt das, bevor Aster Ihre E-Mails kopieren darf. Ist sie schon aktiviert, wählen Sie „Weiter“.",
    setup_guide_sign_in: "Melden Sie sich bei {{provider}} an",
    setup_guide_two_select: "Wählen Sie „Bestätigung in zwei Schritten aktivieren“",
    setup_guide_two_return: "Folgen Sie den Schritten und kommen Sie dann hierher zurück",
    setup_guide_code_title: "Code von {{provider}} holen",
    setup_guide_code_body: "Der Code heißt App-Passwort. Damit kann Aster Ihre E-Mails ohne Ihr echtes Passwort kopieren.",
    setup_guide_gmail_create: "Geben Sie Aster als App-Namen ein und wählen Sie „Erstellen“",
    setup_guide_yahoo_create: "Wählen Sie unter „Externe Verbindungen“ die Option „App-Passwort erstellen“",
    setup_guide_yahoo_generate: "Geben Sie Aster ein und wählen Sie „Passwort generieren“",
    setup_guide_icloud_open: "Wählen Sie „App-spezifische Passwörter“",
    setup_guide_icloud_generate: "Wählen Sie „App-spezifisches Passwort erstellen“ und geben Sie Aster ein",
    setup_guide_copy: "Kopieren Sie den Code",
    setup_guide_example: "Er sieht so aus: „{{example}}“",
    setup_guide_missing: "Nicht gefunden? Ihr Konto erlaubt möglicherweise keine App-Passwörter. Sie können stattdessen eine E-Mail-Datei verwenden.",
    setup_guide_export_title: "E-Mails von {{provider}} herunterladen",
    setup_guide_export_body: "Für diesen Teil brauchen Sie einen Computer.",
    setup_guide_proton_get: "Laden Sie das Export-Tool von Proton Mail herunter und öffnen Sie es",
    setup_guide_proton_run: "Melden Sie sich an, tippen Sie B und drücken Sie die Eingabetaste, dann tippen Sie yes und drücken Sie sie erneut",
    setup_guide_proton_files: "Importieren Sie danach die EML-Dateien auf diesem Computer in Aster",
    setup_guide_proton_button: "Export-Tool holen",
    setup_guide_other_find: "Suchen Sie in den Einstellungen Ihres alten Postfachs nach „Exportieren“ oder „Herunterladen“",
    setup_guide_other_format: "Wenn Sie ein Format wählen können, nehmen Sie MBOX oder EML",
    setup_guide_other_choose: "Wählen Sie die Datei hier aus, sobald der Download fertig ist",
    setup_guide_outlook_body: "Melden Sie sich bei Microsoft an und wählen Sie „Akzeptieren“. Aster kopiert dann Ihre alten E-Mails.",
    setup_bring_title: "Alte E-Mails übertragen",
    setup_bring_old_provider: "Ihr bisheriger Anbieter",
    setup_bring_sign_in: "Mit {{provider}} anmelden",
    setup_bring_sign_in_body: "Kopieren Sie Ihre alten E-Mails von {{provider}} zu Aster.",
    setup_bring_file: "E-Mail-Datei wählen",
    setup_bring_file_body: "Laden Sie einen E-Mail-Export (MBOX- oder EML-Datei) von {{provider}} hoch.",
    setup_bring_started: "Ihr Import wurde gestartet. Er läuft im Hintergrund.",
    setup_bring_storage: "Sie haben {{total}} GB an E-Mails. Die neuesten 10 GB kommen zuerst. Mit einem Upgrade übertragen Sie auch die restlichen {{rest}} GB.",
    setup_bring_see_plans: "Tarife ansehen",
    setup_bring_not_now: "Jetzt nicht",
    setup_bring_change: "Anderen Anbieter wählen",
    setup_import_progress: "{{done}} von {{total}} E-Mails werden importiert",
    setup_bring_email: "Ihre {{provider}}-Adresse",
    setup_bring_password_hint: "Ihr übliches Passwort funktioniert hier nicht.",
    setup_bring_connect: "{{provider}} verbinden",
    setup_bring_limit:
      "Ihr Tarif enthält kein weiteres verbundenes Konto. Sie können stattdessen eine Maildatei auswählen.",
    setup_bring_sign_in_failed: "Ihr Konto konnte nicht verbunden werden. Versuchen Sie es erneut.",
    setup_bring_password_refused:
      "Dieses Passwort wurde nicht akzeptiert. Erstellen Sie ein App-Passwort und fügen Sie es hier ein.",
    setup_bring_failed: "Die Verbindung ist fehlgeschlagen. Prüfen Sie Ihre Adresse und Ihr App-Passwort und versuchen Sie es noch einmal.",
    setup_bring_popup: "Ihr Browser hat das Anmeldefenster blockiert. Erlauben Sie Pop-ups und versuchen Sie es noch einmal.",
    setup_import_starting: "Ihr Import wird gestartet",
    setup_import_done: "Ihr Import ist abgeschlossen",
    setup_mode_title: "Welche E-Mails möchten Sie aus {{provider}}?",
    setup_mode_all: "Alle E-Mails",
    setup_mode_all_tip: "Ihre alten E-Mails und alle neuen.",
    setup_mode_new: "Nur neue E-Mails",
    setup_mode_new_tip: "E-Mails, die ab jetzt eingehen.",
    setup_mode_done: "{{provider}} ist verbunden",
    setup_import_failed: "Der Import wurde angehalten. Verbinden Sie sich erneut, um ihn neu zu starten.",
    setup_mail_title: "Richten Sie Ihr Postfach ein",
    setup_stage_keys: "Ihre Verschlüsselungsschlüssel werden erstellt",
    setup_stage_lock: "Ihre Schlüssel werden mit Ihrem Passwort geschützt",
    setup_stage_inbox: "Ihr Posteingang wird eingerichtet",
    setup_mail_subtitle: "Dies sind unsere empfohlenen Einstellungen. Ändern Sie, was Sie möchten.",
    setup_mail_images: "Externe Bilder blockieren",
    setup_mail_images_tip: "Absender erfahren nicht, wann Sie ihre E-Mail öffnen.",
    setup_mail_notify: "Benachrichtigungen",
    setup_mail_notify_tip: "Erfahren Sie, wenn neue E-Mails eintreffen.",
    setup_mail_conversation: "Konversationsansicht",
    setup_mail_conversation_tip: "Antworten bleiben bei der ersten E-Mail gruppiert.",
    setup_mail_undo: "Senden rückgängig",
    setup_mail_undo_tip: "Fehler nach dem Senden abfangen.",
    setup_mail_seconds: "{{count}} Sek.",
    setup_mail_signature: "Signatur",
    setup_mail_signature_tip: "Fügen Sie jeder gesendeten E-Mail eine Signatur hinzu.",
    setup_mail_two_factor: "Anmeldung in zwei Schritten",
    setup_mail_two_factor_tip: "Fragt beim Anmelden nach einem Code.",
    setup_mail_two_factor_now: "Jetzt einrichten",
    setup_alias_title: "Ihre Aliasse",
    setup_alias_count: "{{used}} von {{limit}} verwendet",
    setup_alias_help: "Ein Alias ist eine separate Adresse für Shops und Websites.",
    setup_alias_own: "Eigenen erstellen",
    setup_alias_remove_failed: "Der Alias konnte nicht entfernt werden. Entfernen Sie ihn später in den Einstellungen.",
    setup_mail_later: "Sie können dies jederzeit in den Einstellungen ändern.",
    setup_mail_continue: "Diese Einstellungen verwenden",
    onboarding_address_label: "Ihre Aster-Adresse",
    onboarding_address_subtitle:
      "Wählen Sie Ihre Adresse. Ein Aster-Konto für alle Aster-Dienste.",
    install_limit_sign_in_desc: "Verwende ein Konto, das du bereits hast.",
    install_limit_upgrade_desc:
      "Mit einem kostenpflichtigen Tarif kannst du auf diesem Gerät weitere Konten erstellen. Melde dich an und wähle dann einen Tarif.",
    sign_up_temporarily_unavailable:
      "Die Registrierung ist vorübergehend nicht verfügbar. Versuchen Sie es in ein paar Minuten erneut.",
    account_created_sign_in_pending:
      "Ihr Konto ist bereit, aber Sie sind noch nicht angemeldet. Speichern Sie Ihre Wiederherstellungscodes und fahren Sie dann fort, um sich anzumelden.",
    contact_support: "den Support kontaktieren",
    click_eye_reveal:
      "Klicken Sie auf das Augensymbol, um die Codes anzuzeigen",
    please_enter_recovery_email:
      "Geben Sie eine Wiederherstellungs-E-Mail ein. Damit erhalten Sie wieder Zugriff auf Ihr Konto, falls Sie Ihr Passwort vergessen.",
    failed_save_recovery_email:
      "Ihre Wiederherstellungs-E-Mail konnte nicht gespeichert werden. Versuchen Sie es erneut. Ihre aktuelle Wiederherstellungseinrichtung ist unverändert.",
    recovery_phrase_title: "Speichern Sie Ihre Wiederherstellungsphrase",
    recovery_phrase_desc:
      "Diese 12 Wörter sind der einzige Weg, Ihr Konto und alle verschlüsselten E-Mails vollständig wiederherzustellen, falls Sie Ihr Passwort einmal vergessen. Schreiben Sie sie der Reihe nach auf und bewahren Sie sie an einem sicheren Ort offline auf.",
    recovery_phrase_copied: "Wiederherstellungsphrase kopiert",
    recovery_phrase_reveal:
      "Klicken Sie zuerst auf das Augensymbol, um Ihre Phrase anzuzeigen",
    recovery_phrase_saved_checkbox:
      "Ich habe meine Wiederherstellungsphrase an einem sicheren Ort gespeichert",
    recovery_phrase_skip_warning:
      "Ohne Ihre Wiederherstellungsphrase sind Ihre verschlüsselten E-Mails und Aliase unwiederbringlich verloren, wenn Sie Ihr Passwort vergessen. Ohne Speichern fortfahren?",
    recovery_phrase_confirm_title:
      "Bestätigen Sie Ihre Wiederherstellungsphrase",
    recovery_phrase_confirm_desc:
      "Wählen Sie die richtigen Wörter aus, um zu bestätigen, dass Sie Ihre Phrase gespeichert haben.",
    recovery_phrase_confirm_word_prompt: "Wort Nr. {n}",
    recovery_phrase_confirm_error:
      "Ein oder mehrere Wörter stimmen nicht überein. Prüfen Sie Ihre gespeicherte Phrase und versuchen Sie es erneut.",
    recovery_phrase_skip_check:
      "Ich habe sie gespeichert, diese Prüfung überspringen",
    forgot_method_full_restore: "Vollständige Wiederherstellung",
    forgot_method_access_only: "Nur Zugriff",
    forgot_method_phrase_title: "Meine Wiederherstellungsphrase verwenden",
    forgot_method_phrase_desc:
      "Geben Sie Ihre Phrase aus 12 Wörtern ein. Alle E-Mails, Aliase und Einstellungen werden wiederhergestellt.",
    forgot_method_code_title: "Einen Wiederherstellungscode verwenden",
    forgot_method_code_desc:
      "Geben Sie einen Ihrer ASTER-Wiederherstellungscodes ein. Alle E-Mails, Aliase und Einstellungen werden wiederhergestellt.",
    forgot_method_email_title: "Zurücksetzungslink per E-Mail senden",
    forgot_method_email_desc:
      "Erhalten Sie wieder Zugriff auf Ihr Konto. Verschlüsselte E-Mails aus der Zeit vor dem Zurücksetzen bleiben unlesbar, es sei denn, Sie finden später Ihre Phrase oder einen Code wieder.",
    phrase_recovery_failed:
      "Diese Phrase passt nicht zu diesem Konto. Prüfen Sie die Wörter und die E-Mail-Adresse.",
    reset_second_factor_title: "Bestätige, dass du es bist",
    reset_second_factor_description:
      "Dieses Konto verwendet die Zwei-Faktor-Authentifizierung. Bestätige einen zweiten Faktor, bevor du das Passwort zurücksetzt.",
    reset_second_factor_backup_description:
      "Gib einen deiner Backup-Codes ein, um fortzufahren.",
    reset_second_factor_key_description:
      "Verwende den Sicherheitsschlüssel oder Passkey, der für dieses Konto registriert ist, um fortzufahren.",
    reset_second_factor_use_key:
      "Stattdessen einen Sicherheitsschlüssel verwenden",
    reset_second_factor_use_key_button: "Mit Sicherheitsschlüssel fortfahren",
    please_enter_recovery_code:
      "Geben Sie einen Ihrer Wiederherstellungscodes ein.",
    recovery_code_retired:
      "Dieser Wiederherstellungscode stammt aus einem älteren Satz, der nicht mehr gilt. Geben Sie einen Code aus Ihrem neuesten Satz ein.",
    recovery_backup_older:
      "Dieser Wiederherstellungscode öffnet eine Sicherung, die älter als Ihre Kontoschlüssel ist. Geben Sie einen Code aus Ihrem neuesten Satz ein.",
    recovery_codes_start_with_aster:
      "Ein Wiederherstellungscode sieht so aus: ASTER-XXXX-XXXX-XXXX-XXXX. Prüfen Sie den Code und geben Sie ihn erneut ein.",
    recovery_session_expired:
      "Diese Wiederherstellungssitzung ist beendet. Starten Sie die Wiederherstellung erneut. Ihr Konto bleibt unverändert.",
    recovery_code_incomplete:
      "In diesem Code fehlen Zeichen. Geben Sie den vollständigen Code so ein, wie er in Ihrer gespeicherten Liste steht.",
    recovery_already_finished:
      "Diese Wiederherstellung ist bereits abgeschlossen, möglicherweise in einem anderen Fenster. Melden Sie sich mit Ihrem neuen Passwort an oder geben Sie einen anderen Wiederherstellungscode ein.",
    recovery_enter_address: "Geben Sie Ihre Aster-Adresse ein.",
    recovery_password_changed: "Ihr neues Passwort ist festgelegt.",
    recovery_codes_lost_body:
      "Diese Seite wurde neu geladen, daher können Ihre neuen Wiederherstellungscodes nicht mehr angezeigt werden. Erstellen Sie nach der Anmeldung in Ihren Sicherheitseinstellungen neue Wiederherstellungscodes.",
    generating_new_encryption_keys:
      "Neue Verschlüsselungsschlüssel werden generiert...",
    creating_new_recovery_codes:
      "Neue Wiederherstellungscodes werden erstellt...",
    encrypting_vault_new_password:
      "Tresor wird mit neuem Passwort verschlüsselt...",
    creating_new_recovery_backup:
      "Neues Wiederherstellungs-Backup wird erstellt...",
    recovery_email_verified: "Wiederherstellungs-E-Mail bestätigt",
    recovery_email_verified_desc:
      "Ihre Wiederherstellungs-E-Mail ist bestätigt und mit Ihrem Konto verknüpft.",
    verification_failed: "Ihre E-Mail-Adresse konnte nicht bestätigt werden.",
    verification_failed_desc:
      "Dieser Link ist abgelaufen oder nicht mehr gültig. Senden Sie über Ihre Kontoeinstellungen eine neue Bestätigungs-E-Mail.",
    go_to_inbox: "Zum Posteingang",
    end_to_end_encrypted: "Ende-zu-Ende-verschlüsselt",
    browser_login_sign_in_password: "Stattdessen mit Passwort anmelden",
    log_in: "Anmelden",
    welcome_subtitle:
      "Moderne E-Mail, verschlüsselt für Sie und unlesbar für alle anderen.",
    browser_login_generate_new: "Neuen Code generieren",
    browser_login_expires_in: "Läuft ab in ",
    browser_login_desc:
      "Öffnen Sie Aster Mail in Ihrem Browser, gehen Sie zu den Einstellungen und geben Sie diesen Code ein, um Ihr Telefon zu verknüpfen.",
    browser_login_title: "Mit Browser anmelden",
    backup_email_placeholder: "backup@email.com",
    close_this_tab: "Diesen Tab schließen",
    device_code_copy: "Code kopieren",
    device_code_expired: "Dieser Code ist abgelaufen.",
    device_code_expired_description:
      "Dieser Code ist abgelaufen. Rufen Sie in Ihrer Desktop-App einen neuen ab.",
    device_code_expires_in: "Läuft ab in",
    device_code_get_new: "Neuen Code holen",
    device_code_for_account:
      "Um dich bei {{email}} anzumelden, bestätige diesen Code mit diesem Konto. Wenn du ihn mit einem anderen Konto bestätigst, wirst du stattdessen bei jenem Konto angemeldet.",
    device_code_any_account:
      "Mit diesem Code wirst du bei dem Konto angemeldet, mit dem du ihn bestätigst.",
    device_code_instruction:
      "Geben Sie diesen Code unter app.astermail.org/link-device ein, um Ihr Konto zu verknüpfen.",
    device_code_open_browser: "Browser öffnen",
    device_code_title: "Dieses Gerät verknüpfen",
    device_code_waiting: "Warten auf Bestätigung",
    email_copied: "E-Mail-Adresse kopiert",
    last_updated: "Zuletzt aktualisiert: {{date}}",
    link_device_cancel: "Abbrechen",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_confirm_button: "Gerät verknüpfen",
    link_device_confirm_prompt:
      "Möchten Sie dieses Gerät mit Ihrem Konto verknüpfen?",
    link_device_confirming: "Gerät wird verknüpft...",
    link_device_desktop: "Neues Gerät",
    link_device_extension: "Browsererweiterung",
    link_device_extension_grant_notice:
      "Durch das Verknüpfen erhält Aster Companion auf {{device}} Zugriff auf die Adressen und Aliase von {{email}}, damit es sie auf Websites eintragen und neue Aliase erstellen kann.",
    device_fingerprint: "Gerätefingerabdruck",
    device_fingerprint_copy: "Gerätefingerabdruck kopieren",
    link_device_grant_notice:
      "Durch das Verknüpfen erhält die App auf {{device}} vollen Zugriff auf {{email}}, einschließlich Ihrer E-Mails und Ihrer Verschlüsselungsschlüssel.",
    link_device_own_device_warning:
      "Fahren Sie nur fort, wenn Sie diesen Vorgang selbst in einer Aster-App auf Ihrem eigenen Gerät gestartet haben. Wenn Sie diesen Code von jemand anderem erhalten haben, verknüpfen Sie das Gerät nicht.",
    link_device_fingerprint_enter:
      "Geben Sie den Gerätefingerabdruck ein, der in der App angezeigt wird, die Sie verknüpfen. Manche Apps nennen ihn Bestätigungscode.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Das stimmt nicht mit dem Gerät für diesen Verknüpfungscode überein. Vergleichen Sie jedes Zeichen mit der App, die Sie verknüpfen, und versuchen Sie es erneut. Wenn es weiterhin nicht übereinstimmt, verknüpfen Sie das Gerät nicht.",
    link_device_fingerprint_link_mismatch:
      "Der Link, über den diese Seite geöffnet wurde, gehört zu einem anderen Gerät als dieser Verknüpfungscode, daher können Sie das Gerät hier nicht verknüpfen. Fordern Sie in der App, die Sie verknüpfen, einen neuen Code an und versuchen Sie es erneut.",
    link_device_update_required:
      "Aktualisiere Aster auf dem Gerät, das du verknüpfen möchtest, und versuche es erneut.",
    link_device_update_desktop:
      "Wenn die App ihn nicht anzeigt, wählen Sie in der App „Dieses Gerät überprüfen“. Wenn die App diese Option nicht hat, aktualisieren Sie die App und versuchen Sie es erneut.",
    device_code_fingerprint_required_hint:
      "Ihr Browser fragt nach diesem Gerätefingerabdruck, bevor er das Gerät verknüpft.",
    device_code_verify_toggle: "Dieses Gerät überprüfen",
    link_device_fingerprint_hint:
      "Gib den Prüfcode ein, den dein neues Gerät anzeigt. Wähle in der Desktop-App „Dieses Gerät überprüfen“, um ihn anzuzeigen.",
    link_device_fingerprint_incomplete:
      "Gib den vollständigen Prüfcode von deinem neuen Gerät ein, um das Gerät zu verknüpfen.",
    device_code_fingerprint_hint:
      "Gib diesen Code auf dem Gerät ein, auf dem du bereits angemeldet bist, um dieses Gerät zu verknüpfen.",
    link_device_change_account: "Konto wechseln",
    link_device_choose_account: "Konto auswählen",
    link_device_choose_account_description: "Um ein neues Gerät zu verknüpfen",
    link_device_choose_account_note:
      "Ihre Schlüssel bleiben verschlüsselt, während sie zwischen Ihren Geräten übertragen werden.",
    link_device_use_another_account: "Anderes Konto verwenden",
    link_device_use_this_account: "Dieses Konto verwenden",
    link_device_other_accounts: "Zu einem anderen Konto wechseln",
    link_device_enter_code:
      "Geben Sie den Verknüpfungscode ein, der in der App angezeigt wird, die Sie verknüpfen.",
    link_device_expired_code:
      "Dieser Code ist abgelaufen oder stimmte nicht überein. Verwenden Sie den aktuellen Code aus der App, die Sie verknüpfen.",
    link_device_failed:
      "Das Gerät konnte nicht verknüpft werden. Beginnen Sie von vorn und versuchen Sie es erneut. Ihr Konto bleibt unverändert.",
    link_device_invalid_code:
      "Ein Verknüpfungscode ist 8 Zeichen lang. Prüfen Sie den Code und versuchen Sie es erneut.",
    hub_accounts_or_password: "Oder mit Passwort anmelden",
    hub_account_password_required: "Passwort erforderlich",
    hub_account_link_failed:
      "Zum Fortfahren mit diesem Konto das zugehörige Passwort eingeben.",
    link_device_success: "Gerät verknüpft",
    link_device_success_description:
      "Ihr Gerät ist nun verknüpft. Sie können diesen Tab schließen.",
    link_device_title: "Gerät verknüpfen",
    link_keys_locked_title: "Ihr Schlüsselbund ist gesperrt",
    link_keys_locked_description:
      "Aster Mail speichert die Schlüssel dieses Geräts im Schlüsselbund Ihres Systems und kann ihn nicht öffnen. Entsperren Sie den Schlüsselbund und versuchen Sie es erneut.",
    link_device_again: "Dieses Gerät erneut verknüpfen",
    link_keys_no_keyring_title: "Kein Schlüsselbund verfügbar",
    link_keys_no_keyring_description:
      "Aster Mail benötigt einen System-Schlüsselbund, um die Schlüssel dieses Geräts zu schützen, kann aber nicht darin speichern. Richten Sie einen Schlüsselbund ein, entsperren Sie ihn und versuchen Sie es erneut. Unter Linux eignen sich GNOME Keyring, KWallet oder KeePassXC mit aktiviertem Secret Service.",
    link_keys_failed_title: "Die Schlüssel dieses Geräts sind nicht bereit",
    link_keys_failed_description:
      "Aster Mail kann die Schlüssel zum Verknüpfen dieses Geräts nicht vorbereiten. Versuchen Sie es erneut. Wenn das weiterhin passiert, wenden Sie sich mit der Referenz unten an den Support.",
    link_code_offline_title: "Aster Mail ist nicht erreichbar",
    link_code_offline_description:
      "Dieses Gerät kann keine Verbindung herstellen, um einen Code zu erhalten. Prüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.",
    link_code_rate_limited_title: "Zu viele Versuche",
    link_code_rate_limited_description:
      "Warten Sie eine Minute und versuchen Sie es dann erneut.",
    link_code_failed_title: "Kein Verknüpfungscode verfügbar",
    link_code_failed_description:
      "Aster Mail kann gerade keinen Code für dieses Gerät erstellen. Versuchen Sie es erneut. Wenn das weiterhin passiert, wenden Sie sich mit der Referenz unten an den Support.",
    link_device_try_again:
      "Das hat nicht funktioniert. Beginnen Sie von vorn und versuchen Sie es erneut.",
    link_device_verify_button: "Weiter",
    pair_device_cancel: "Abbrechen",
    pair_device_failed:
      "Das Koppeln konnte nicht abgeschlossen werden. Beginnen Sie in Ihrer Desktop-App von vorn. Ihr Konto bleibt unverändert.",
    plan_continue_as_free: "Kostenlos fortfahren",
    academic_offer_sent:
      "Verifizierungslink an {{ email }} gesendet. Nach dem Klick erscheint Ihr Rabattcode in den Einstellungen unter Abrechnung.",
    academic_offer_headline: "Studierend oder Journalist?",
    academic_offer_subline:
      "12 Monate lang 30 % Rabatt auf Star, Nova und Supernova. Studierende: Geben Sie Ihre Hochschul-E-Mail ein, und wir senden Ihnen einen Verifizierungslink.",
    academic_offer_cta: "Verifizierungslink senden",
    academic_offer_not_now: "Nicht jetzt",
    academic_offer_journalist_link: "Ich bin Journalist",
    academic_offer_student_link: "Ich bin Studierender",
    academic_offer_sent_title: "Prüfen Sie Ihr Postfach",
    academic_offer_continue: "Weiter",
    academic_offer_j_step1: "Konto fertig einrichten",
    academic_offer_j_step2:
      "E-Mail an hello@aster.me mit Presseausweis, Team-Seite oder Byline-Links",
    academic_offer_j_step3:
      "Ihr 30 %-Code erscheint in den Einstellungen unter Abrechnung",
    plan_footer_reassurance:
      "Alle Tarife beinhalten Zero-Access-Verschlüsselung, keine Werbung und eine 30-tägige Geld-zurück-Garantie. Jederzeit änderbar oder kündbar.",
    plan_duo_description:
      "Gemeinsamer verschlüsselter Speicher und eine Rechnung für zwei Personen.",
    plan_family_description:
      "Gemeinsamer verschlüsselter Speicher und eine Rechnung für bis zu 6 Personen.",
    plan_starter_description:
      "Mehr Speicher und Aliasse für den täglichen persönlichen Gebrauch.",
    plan_pro_description:
      "Großzügiger Speicher und Aliasse für anspruchsvolle Nutzer.",
    plan_loading: "Tarife werden geladen...",
    plan_nova_description:
      "Mehr Speicher, benutzerdefinierte Domains und unbegrenzte Aliase.",
    plan_recommended: "Empfohlen",
    plan_select: "Wählen",
    plan_selection_subtitle:
      "Wählen Sie den Tarif, der zu Ihnen passt. Jederzeit änderbar oder kündbar.",
    plan_selection_title: "Tarif wählen",
    plan_star_description:
      "Mehr Speicher, mehr Aliase und bis zu 5 benutzerdefinierte Domains.",
    plan_supernova_description:
      "Maximaler Speicher, unbegrenzte Möglichkeiten und persönlicher Support.",
    plan_view_full_features: "Vollständige Funktionsliste ansehen",
    passkey_sign_in: "Mit Passkey anmelden",
    trust_this_device_30_days: "Diesem Gerät 30 Tage vertrauen",
    use_another_method: "Eine andere Verifizierungsmethode verwenden",
    username_taken_during_signup:
      "Diese Adresse wurde vergeben, während Sie sich registriert haben. Wählen Sie einen anderen Benutzernamen, um fortzufahren.",
    username_check_rate_limited:
      "Sie haben zu viele Adressen geprüft. Versuchen Sie es später noch einmal.",
    username_in_use:
      "Dieser Nutzername ist bereits vergeben. Versuchen Sie einen anderen.",
    verification_success_desc:
      "Ihre Wiederherstellungs-E-Mail wurde verifiziert. Sie können diesen Tab schließen und zum anderen Fenster zurückkehren.",
    verification_success_title: "E-Mail verifiziert",
    webauthn_not_supported:
      "Dieser Browser unterstützt keine Sicherheitsschlüssel. Versuchen Sie einen anderen Browser oder melden Sie sich mit Ihrem Passwort an.",
    remove_photo: "Foto entfernen",
    captcha_load_failed:
      "Die Sicherheitsprüfung konnte nicht geladen werden. Prüfen Sie Ihre Verbindung oder einen Contentblocker und versuchen Sie es erneut.",
    academic_verified_signin_note:
      "Studierendenstatus bestätigt. Melden Sie sich an, und Ihr Rabatt von 30 % wird beim Bezahlen angewendet.",
    academic_failed_signin_note:
      "Dieser Bestätigungslink ist abgelaufen oder wurde bereits verwendet. Melden Sie sich an und fordern Sie in den Abrechnungseinstellungen einen neuen an.",
    link_device_upgrade_required_toast:
      "Für ein Bridge-Gerät ist mindestens der Star-Tarif erforderlich. Führen Sie ein Upgrade durch, um fortzufahren.",
    link_device_upgrade_title: "Upgraden, um dieses Gerät zu verknüpfen",
    link_device_upgrade_description:
      "Für die Verbindung einer Desktop-Bridge mit Ihrem Konto ist mindestens der Star-Tarif erforderlich. Wählen Sie unten einen Tarif, und Ihr Gerät wird nach dem Bezahlen verknüpft.",
    link_device_already_linked:
      "Dieses Gerät ist bereits mit einem anderen Konto verknüpft. Heben Sie die Verknüpfung dort auf und versuchen Sie es erneut.",
    link_device_rate_limited:
      "Zu viele Versuche. Warten Sie etwa eine Minute und versuchen Sie es erneut.",
    link_device_account_suspended:
      "Dieses Konto ist gesperrt, daher lassen sich derzeit keine neuen Geräte verknüpfen. Um das zu klären, wenden Sie sich an den Support.",
    link_device_step_up_canceled:
      "Sie haben die Identitätsprüfung geschlossen, daher ist das Gerät noch nicht verknüpft. Wählen Sie zum Verknüpfen erneut „Gerät verknüpfen“.",
    plan_academic_discount_note:
      "Ihr Rabatt von 30 % wird beim Bezahlen automatisch angewendet, sobald Ihre E-Mail bestätigt ist.",
    plan_referral_discount_note:
      "Ihr Empfehlungsrabatt wird beim Bezahlen automatisch angewendet.",
    plan_referral_discount_percent_note:
      "Ihr Empfehlungsrabatt von {{percent}} % ist unten bereits berücksichtigt.",
    academic_verified_title: "Sie sind bestätigt",
    academic_verified_body:
      "Ihr Studierendenrabatt von 30 % ist bestätigt. Ihre Tarife werden geöffnet...",
    academic_verified_continue: "Tarif auswählen",
    academic_offer_sending_title: "Bestätigungslink wird gesendet",
    academic_offer_sending_body:
      "Ein Bestätigungslink für 30 % Rabatt geht an {{ email }}.",
    offer_welcome_badge_student: "30 % Studierendenrabatt",
    offer_welcome_badge_journalist: "30 % Rabatt für Journalisten",
    offer_welcome_headline: "Sichern Sie sich 30 % Rabatt",
    offer_welcome_subline_student:
      "Erstellen Sie Ihr kostenloses Konto und bestätigen Sie Ihre Studierenden-E-Mail, um 12 Monate lang 30 % Rabatt auf jeden kostenpflichtigen Tarif zu erhalten.",
    offer_welcome_subline_journalist:
      "Erstellen Sie Ihr kostenloses Konto und weisen Sie Ihren Presseausweis nach, um 12 Monate lang 30 % Rabatt auf jeden kostenpflichtigen Tarif zu erhalten.",
  },
  passkeys: {
    window_prompt_title: "In einem neuen Fenster fortfahren",
    window_prompt_message:
      "Dieser Browser kann Ihren Passkey auf dieser Seite nicht verwenden. Fahren Sie zum Abschließen in einem Aster Mail-Fenster unter app.astermail.org fort.",
    relay_title: "Mit Passkey bestätigen",
    relay_body:
      "{{app}} bittet Sie, mit Ihrem Passkey oder Sicherheitsschlüssel zu bestätigen. Fahren Sie nur fort, wenn Sie dies in {{app}} gestartet haben.",
    relay_unavailable:
      "Um Ihren Passkey zu verwenden, öffnen Sie dieses Fenster aus einer Aster-App. Sie können dieses Fenster schließen.",
    relay_done: "Sie können dieses Fenster schließen.",
    passkey_setup_cancelled: "Passkey-Einrichtung abgebrochen.",
    security_key_not_found:
      "Die Authentifizierung wurde abgebrochen, oder auf diesem Gerät ist kein Authentifikator verfügbar.",
    no_platform_authenticator:
      "Windows Hello ist auf diesem Gerät nicht eingerichtet. Gehen Sie zu Windows-Einstellungen > Konten > Anmeldeoptionen, um eine PIN, einen Fingerabdruck oder die Gesichtserkennung hinzuzufügen.",
    saved_to_password_manager:
      "Passkey in Ihrem Passwort-Manager gespeichert. Um stattdessen Windows Hello zu verwenden, schließen Sie den Dialog des Passwort-Managers, wenn er erscheint.",
    passkey_hint:
      "Verwendet Windows Hello, Face ID oder Touch ID. Falls sich Ihr Passwort-Manager öffnet, können Sie den Passkey dort speichern oder die Erweiterung pausieren, um Windows Hello direkt zu verwenden.",
    security_key_hint:
      "Fügt einen zweiten Faktor über Windows Hello, einen YubiKey oder Ihren Passwort-Manager hinzu.",
    section_title: "Passkeys und Sicherheitsschlüssel",
    section_description:
      "Mit Passkeys melden Sie sich schnell und sicher per Biometrie oder Gerätecode an. Sicherheitsschlüssel nutzen die Authentifizierung Ihres Geräts als zweiten Faktor.",
    add_passkey: "Passkey hinzufügen",
    add_security_key: "Sicherheitsschlüssel hinzufügen",
    no_passkeys: "Keine Passkeys oder Sicherheitsschlüssel registriert",
    passkey_badge: "Passkey",
    security_key_badge: "Sicherheitsschlüssel",
    registered: "Hinzugefügt",
    last_used: "Zuletzt verwendet",
    never_used: "Noch nie verwendet",
    remove: "Entfernen",
    delete_passkey_title: "Passkey löschen?",
    delete_passkey_description:
      '"{{name}}" wird aus Ihrem Konto entfernt. Sie können sich damit nicht mehr anmelden.',
    delete_security_key_title: "Sicherheitsschlüssel löschen?",
    other_devices_signed_out:
      "Aster hat Sie auf Ihren anderen Geräten abgemeldet. Um sie wieder zu nutzen, melden Sie sich an und bestätigen Sie mit Ihrem Sicherheitsschlüssel.",
    remove_last_key_step_up_title: "Letzten Sicherheitsschlüssel entfernen?",
    remove_last_key_step_up_description:
      "Das ist der letzte zweite Faktor Ihres Kontos. Geben Sie Ihr Passwort ein, um ihn zu entfernen.",
    delete_security_key_description:
      '"{{name}}" wird aus Ihrem Konto entfernt. Er kann nicht mehr als zweiter Faktor verwendet werden.',
    removed: "Passkey entfernt",
    register_success: "Passkey registriert",
    registering: "Wird registriert…",
    not_supported:
      "Ihr Browser unterstützt keine Passkeys. Verwenden Sie einen aktuellen Browser wie Chrome, Safari oder Firefox.",
    sign_in_with_passkey: "Mit Passkey anmelden",
    authenticating: "Authentifizierung…",
    vault_needs_password:
      "Geben Sie Ihr Passwort ein, um Ihren Tresor zum ersten Mal zu entschlüsseln.",
    unnamed_passkey: "Passkey",
    unnamed_security_key: "Sicherheitsschlüssel",
    rename: "Umbenennen",
    rename_saved: "Name aktualisiert",
    rename_unavailable:
      "Der Name wurde nicht geändert, weil das Umbenennen derzeit nicht verfügbar ist. Versuchen Sie es später erneut.",
    name_not_saved:
      "Der Schlüssel wurde hinzugefügt, aber sein Name wurde nicht gespeichert. Sie können ihn später benennen, sobald das Umbenennen verfügbar ist.",
  },
  errors: {
    sending_limited: "Das Senden ist eingeschränkt",
    sending_limited_body:
      "Wir haben das Senden für dieses Konto eingeschränkt, während wir ungewöhnliche Aktivitäten prüfen. Du kannst weiterhin alle deine E-Mails lesen, durchsuchen und exportieren.",
    sending_limited_body_verify:
      "Wir haben das Senden für dieses Konto eingeschränkt, während wir ungewöhnliche Aktivitäten prüfen. Du kannst weiterhin alle deine E-Mails lesen, durchsuchen und exportieren. Mit dem Wechsel zu einem kostenpflichtigen Tarif wird dein Konto verifiziert und das Senden wieder eingeschaltet.",
    sending_limited_verify_action: "Zum Verifizieren erweitern",
    alias_removed_for_safety: "Aus Sicherheitsgründen entfernt",
    alias_removed_for_safety_body:
      "Dieser Alias wurde entfernt, weil er den Eindruck erweckte, dass sich damit jemand als eine andere Person ausgeben könnte.",
    alias_sending_disabled:
      "Das Senden von diesem Alias ist ausgeschaltet. Um von ihm zu senden, schalte das Senden zuerst ein.",
    auth_salt_collision:
      "Die Anmeldung wurde abgebrochen, weil der Server einen unsicheren Wert gesendet hat. Es wurde nichts entsperrt. Kontaktieren Sie den Support, bevor Sie es erneut versuchen.",
    legacy_login_salt_new_device:
      "Um ein Sicherheitsupdate für Ihr Konto abzuschließen, melden Sie sich auf einem Gerät an, das Sie bereits mit Aster verwendet haben. Falls das nicht möglich ist, setzen Sie Ihr Passwort mit Ihrem Wiederherstellungsschlüssel zurück.",
    upload_too_large:
      "Der Upload ist zu groß. Entfernen oder verkleinern Sie eine Datei, um fortzufahren.",
    failed_remove_reaction:
      "Die Reaktion konnte nicht entfernt werden. Versuchen Sie es erneut.",
    cannot_react_own_message:
      "Sie können nicht auf Ihre eigene Nachricht reagieren.",
    cannot_react_draft:
      "Sie können nicht auf einen Entwurf oder eine geplante Nachricht reagieren.",
    cannot_react_spam_or_trash:
      "Sie können nicht auf Nachrichten in Spam oder Papierkorb reagieren.",
    cannot_react_reply_to:
      "Sie können nicht auf eine Nachricht mit einer Antwortadresse reagieren.",
    cannot_react_too_many_recipients:
      "Sie können nicht auf eine Nachricht mit mehr als 20 Empfängern reagieren.",
    cannot_react_bcc:
      "Sie können nicht auf eine Nachricht reagieren, bei der Sie in BCC waren.",
    cannot_react_too_many_emojis:
      "Diese Nachricht hat bereits die maximale Anzahl an Reaktionen.",
    cannot_react_limit:
      "Sie können einer Nachricht höchstens zwei Reaktionen hinzufügen. Um eine weitere hinzuzufügen, entfernen Sie eine Ihrer Reaktionen.",
    cannot_react_no_recipient:
      "Diese Nachricht hat keinen Absender, an den die Reaktion gesendet werden kann.",
    cannot_react_require_encryption:
      "Solange „Verschlüsselung erforderlich“ aktiviert ist, kannst du nicht auf Nachrichten von Personen außerhalb von Aster reagieren.",
    failed_send_reaction:
      "Die Reaktion konnte nicht gesendet werden. Versuchen Sie es erneut.",
    reactions_disabled: "Reaktionen sind in Ihren Einstellungen deaktiviert.",
    pending_email_verification:
      "Prüfen Sie Ihre E-Mails und klicken Sie auf den Bestätigungslink, um dieses Konto zu aktivieren.",
    generic: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    network:
      "Der Server konnte nicht erreicht werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    unauthorized:
      "Sie haben keine Berechtigung dafür. Wenn Sie glauben, dass es sich um einen Fehler handelt, wenden Sie sich an Ihren Administrator.",
    not_found:
      "Das wurde nicht gefunden. Es wurde möglicherweise verschoben oder entfernt.",
    validation:
      "Prüfen Sie die hervorgehobenen Felder und versuchen Sie es erneut.",
    server:
      "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie es gleich noch einmal.",
    timeout:
      "Die Anfrage hat das Zeitlimit überschritten. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    rate_limit:
      "Sie tun das zu häufig. Warten Sie einen Moment und versuchen Sie es erneut.",
    invalid_credentials:
      "E-Mail-Adresse oder Passwort falsch. Versuchen Sie es erneut oder setzen Sie Ihr Passwort unter astermail.org/reset zurück.",
    invalid_credentials_new_domain:
      "E-Mail-Adresse oder Passwort falsch. Wenn Sie noch nicht zu @aster.me gewechselt haben, melden Sie sich mit Ihrer Adresse bei @astermail.org oder @aster.cx an.",
    try_again: "Versuchen Sie es erneut.",
    enter_password: "Geben Sie Ihr Passwort ein, um fortzufahren.",
    password_too_long:
      "Dieses Passwort ist zu lang. Verwenden Sie ein kürzeres.",
    account_not_found:
      "Ein Konto mit diesem Namen wurde nicht gefunden. Prüfen Sie die Schreibweise oder setzen Sie Ihr Passwort unter astermail.org/reset zurück.",
    login_failed:
      "Sie konnten nicht angemeldet werden. Versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    send_limit_reached:
      "Sie haben Ihr tägliches Sendelimit erreicht. Versuchen Sie es in {{time}} erneut. Ihr Entwurf ist gespeichert.",
    ip_blocked:
      "Zu viele fehlgeschlagene Anmeldeversuche. Warten Sie {{time}} und versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    session_expired: "Diese Sitzung ist beendet. Bitte melden Sie sich zu Ihrer Sicherheit erneut an.",
    sign_in_domain_unsupported:
      "Melden Sie sich mit der astermail.org- oder aster.cx-Adresse an, mit der Sie sich registriert haben. Adressen auf Ihrer eigenen Domain führen zum selben Konto.",
    sign_in_domain_unsupported_new_domain:
      "Melden Sie sich mit der aster.me-, astermail.org- oder aster.cx-Adresse an, mit der Sie sich registriert haben. Adressen auf Ihrer eigenen Domain führen zum selben Konto.",
    invalid_username: "Geben Sie einen Benutzernamen mit 3 bis 40 Zeichen ein.",
    decrypt_failed:
      "Dieses Passwort hat Ihre Schlüssel auf diesem Gerät nicht entsperrt. Versuchen Sie es erneut. Falls es weiterhin fehlschlägt, verwenden Sie einen Wiederherstellungscode unter astermail.org/reset. Ihre Daten auf dem Server bleiben unverändert.",
    an_error_occurred: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    failed_to_block_sender:
      "Dieser Absender konnte nicht blockiert werden. Versuchen Sie es erneut.",
    failed_to_snooze:
      "Diese E-Mail konnte nicht zurückgestellt werden. Versuchen Sie es erneut. Sie befindet sich weiterhin in Ihrem Posteingang.",
    ghost_alias_not_found:
      "Der Ghost-Alias für diesen Thread wurde nicht gefunden.",
    failed_to_resolve_ghost_alias:
      "Der Ghost-Alias für diesen Thread konnte nicht geladen werden. Versuchen Sie es erneut.",
    ghost_alias_rate_limit:
      "Sie haben alle Ihre Ghost-Aliase für diesen Monat verbraucht. Um weitere zu erhalten, erweitern Sie Ihren Tarif oder warten Sie auf die monatliche Zurücksetzung.",
    ghost_alias_already_exists:
      "Dieses Ghost-Alias besteht bereits auf Ihrem Konto.",
    failed_to_create_ghost_alias:
      "Dieser Ghost-Alias konnte nicht gespeichert werden. Versuchen Sie es erneut. Ihre anderen Aliase sind unverändert.",
    ghost_expiry_extend_only:
      "Sie können den Ablauf eines Ghost-Alias nur verlängern, nicht verkürzen.",
    ghost_expiry_update_failed:
      "Der Ablauf konnte nicht aktualisiert werden. Versuchen Sie es erneut.",
    failed_to_activate_ghost_mode:
      "Ghost Mode konnte nicht eingeschaltet werden. Versuchen Sie es erneut.",
    wrong_vault_password:
      "Dieses Passwort hat Ihre Schlüssel auf diesem Gerät nicht entsperrt. Versuchen Sie es erneut. Wenn es weiterhin fehlschlägt, verwenden Sie einen Wiederherstellungscode unter astermail.org/reset. Ihre Daten auf dem Server bleiben unverändert.",
    vault_tampered:
      "Die verschlüsselten Daten auf diesem Gerät stimmen nicht mit dem überein, was Aster erwartet hat, was auf eine Manipulation hinweisen kann. Um das zu prüfen, gehen Sie zu Einstellungen > Datenschutz und Sicherheit. Wenn die Warnung erneut erscheint, wenden Sie sich an hello@aster.me. Ihre Daten auf dem Server sind unverändert.",
    vault_version_drift:
      "Aster aktualisiert Ihren verschlüsselten Speicher von einer älteren Version. Ihre Daten sind sicher, und das geschieht nur einmal.",
    vault_missing_key:
      "Der Geräteschlüssel zum Lesen dieses Speichers wurde nicht gefunden. Um dieses Gerät erneut zu verknüpfen, melden Sie sich ab und wieder an. Ihre Daten auf dem Server sind unverändert.",
    wrong_folder_password:
      "Falsches Ordnerpasswort. Versuchen Sie es erneut. Der Ordner bleibt gesperrt.",
    folder_password_wait:
      "Zu viele Versuche mit dem Ordnerpasswort. Warten Sie {{time}} und versuchen Sie es erneut.",
    wrong_external_account_password:
      "Das Passwort für Ihr externes Konto stimmte nicht. Prüfen Sie es in den Einstellungen und versuchen Sie es dann erneut. Ihre gespeicherte Verbindung bleibt unverändert.",
    decrypt_wrong_key:
      "Auf diesem Gerät fehlt der passende Schlüssel, um diese E-Mail zu lesen. Melden Sie sich ab und wieder an. Ihre E-Mail ist auf dem Server sicher.",
    decrypt_corrupt_ciphertext:
      "Diese E-Mail liegt auf dem Server, wurde aber beim Herunterladen beschädigt. Aktualisieren Sie und versuchen Sie es erneut. Falls es weiterhin fehlschlägt, wenden Sie sich an hello@aster.me.",
    decrypt_sender_error:
      "Der Absender hat diese E-Mail in einem Format verschlüsselt, das Aster nicht lesen kann. Bitten Sie ihn, sie erneut zu senden. Ihre anderen E-Mails sind nicht betroffen.",
    metadata_undecryptable_change:
      "Dieses Gerät kann die Details dieser Nachricht nicht öffnen, daher wird Ihre Änderung nicht gespeichert. Um Ihre Schlüssel neu zu laden, melden Sie sich ab und wieder an. Ihre Nachricht auf dem Server bleibt unverändert.",
    no_unsubscribe_method:
      "Dieser Absender hat keinen Abmelde-Header mitgeschickt. Um sich abzumelden, verwenden Sie den Link in der E-Mail oder markieren Sie sie als Spam.",
    invalid_unsubscribe_address:
      "Die Abmeldeadresse dieses Absenders ist ungültig. Um sich abzumelden, verwenden Sie den Link in der E-Mail.",
    tor_unsupported_platform:
      "Tor ist in Aster Mail nicht verfügbar. Um Tor zu nutzen, öffnen Sie Aster Mail im Tor Browser.",
    tor_native_only:
      "Tor ist in Aster Mail nicht verfügbar. Um Tor zu nutzen, öffnen Sie Aster Mail im Tor Browser.",
    tor_plugin_missing:
      "Tor ist in Aster Mail nicht verfügbar. Um Tor zu nutzen, öffnen Sie Aster Mail im Tor Browser.",
    cdn_relay_misconfigured:
      "Das CDN-Relay ist für diesen Build nicht konfiguriert. Wechseln Sie in den Einstellungen zu einer direkten Verbindung. Wenn Sie Hilfe benötigen, wenden Sie sich an hello@aster.me.",
    device_repair_required:
      "Der Schlüssel dieses Geräts fehlt. Koppeln Sie das Gerät erneut über Ihre Desktop-App. Ihr Konto und Ihre Daten bleiben unverändert.",
    device_challenge_mismatch:
      "Die Identitätsprüfung dieses Geräts stimmte nicht überein, was auf eine Manipulation hindeuten kann. Ein erneutes Koppeln über die Desktop-App hilft, und bei wiederkehrender Warnung steht hello@aster.me bereit.",
    metadata_migration_stalled:
      "Die Aktualisierung Ihres lokalen Speichers konnte nach mehreren Versuchen nicht abgeschlossen werden. Prüfen Sie Ihre Verbindung und öffnen Sie Aster erneut. Ihre E-Mails auf dem Server sind sicher.",
    account_already_added:
      "Dieses Konto ist bereits auf diesem Gerät angemeldet. Wechseln Sie stattdessen über das Kontomenü zu ihm.",
    client_upgrade_required:
      "Aktualisieren Sie Aster Mail auf die neueste Version, um Ihr Konto weiter zu verwenden.",
    address_consecutive_dots:
      "Eine Adresse darf keine zwei Punkte hintereinander enthalten.",
    address_numeric_only: "Eine Adresse darf nicht nur aus Ziffern bestehen.",
    address_empty: "Geben Sie den Teil der Adresse vor dem @ ein.",
    address_invalid_chars:
      "Verwenden Sie nur Buchstaben, Zahlen, Punkte, Unterstriche und Bindestriche.",
    address_too_long: "Verwenden Sie höchstens 64 Zeichen.",
    address_too_short: "Geben Sie mindestens ein Zeichen ein.",
    alias_consecutive_dots:
      "Ein Alias darf keine zwei Punkte hintereinander enthalten.",
    alias_numeric_only: "Ein Alias-Name darf nicht nur aus Ziffern bestehen.",
    alias_empty: "Geben Sie einen Alias-Namen ein.",
    alias_invalid_chars:
      "Verwenden Sie nur Buchstaben, Zahlen, Punkte, Unterstriche und Bindestriche.",
    alias_not_available:
      "Dieser Alias ist vergeben. Versuchen Sie einen anderen.",
    alias_too_long: "Verwenden Sie höchstens 64 Zeichen.",
    alias_too_short: "Verwenden Sie mindestens 3 Zeichen.",
    all_emails_rejected:
      "Alle {{count}} E-Mails in dieser Datei wurden übersprungen, weil bei jeder der Absender oder der Inhalt fehlte. Es wurde nichts importiert. Prüfen Sie den Quellexport und versuchen Sie es erneut.",
    auth_required: "Melden Sie sich an, um fortzufahren.",
    authentication_cancelled: "Authentifizierung abgebrochen",
    authentication_failed:
      "Sie konnten nicht angemeldet werden. Versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    authentication_failed_webauthn:
      "Die Anmeldung mit Ihrem Passkey ist fehlgeschlagen. Versuchen Sie es erneut oder verwenden Sie eine andere Verifizierungsmethode.",
    passkey_sign_in_not_found:
      "Die Anmeldung mit Passkey wurde abgebrochen oder für dieses Konto wurde kein Passkey gefunden. Versuchen Sie es erneut oder verwenden Sie eine andere Verifizierungsmethode.",
    passkey_sign_in_timed_out:
      "Die Anmeldung mit Passkey hat zu lange gedauert. Versuchen Sie es erneut und bestätigen Sie auf Ihrem Gerät, wenn Sie dazu aufgefordert werden.",
    passkey_sign_in_not_supported:
      "Dieser Browser kann auf dieser Seite keine Passkeys verwenden. Versuchen Sie einen anderen Browser oder verwenden Sie eine andere Verifizierungsmethode.",
    cannot_send_no_keys:
      "Die erforderliche Verschlüsselung ist eingeschaltet, und Aster hat keinen Schlüssel für {{recipients}}. Um zu senden, bitten Sie sie, einen Schlüssel zu teilen, oder schalten Sie die erforderliche Verschlüsselung in den Einstellungen aus. Ihr Entwurf ist gespeichert.",
    sender_address_refused:
      "Aster konnte diese Nachricht nicht von der Adresse im Feld „Von“ senden. Wähle eine andere Adresse, um sie zu senden. Dein Entwurf ist gespeichert.",
    cannot_send_no_recipient_keys:
      "Die erforderliche Verschlüsselung ist eingeschaltet, und keiner Ihrer Empfänger hat einen hinterlegten Schlüssel. Um zu senden, bitten Sie sie, einen zu teilen, oder schalten Sie die erforderliche Verschlüsselung in den Einstellungen aus. Ihr Entwurf ist gespeichert.",
    recipient_keys_unavailable:
      "Für {{recipients}} ist kein Verschlüsselungsschlüssel verfügbar. Prüfen Sie, ob die Adresse stimmt, und versuchen Sie es dann erneut. Ihr Entwurf ist gespeichert.",
    recipient_not_on_aster:
      "Kein Aster Mail-Konto verwendet {{recipients}}. Prüfen Sie die Schreibweise und versuchen Sie es dann erneut. Ihr Entwurf ist gespeichert.",
    cannot_send_no_recovery_key:
      "Aster kann diese Nachricht noch nicht senden, weil dem Konto des Empfängers die Schlüssel zum Lesen fehlen. Bitten Sie ihn, Aster auf einem beliebigen Gerät zu öffnen oder die App zu aktualisieren, um die Schlüssel zu erneuern, und versuchen Sie es dann erneut. Ihr Entwurf ist gespeichert.",
    message_password_too_weak:
      "Das Nachrichtenpasswort ist zu schwach, daher wurde die Nachricht nicht gesendet. Verwenden Sie mindestens 12 Zeichen mit einer Zahl, einem Sonderzeichen oder Groß- und Kleinbuchstaben.",
    recipient_key_untrusted:
      "Der Verschlüsselungsschlüssel eines Empfängers hat sich geändert, daher wurde die Nachricht nicht gesendet. Bestätigen Sie die Änderung auf anderem Weg und wählen Sie dann „Neuem Schlüssel vertrauen“.",
    recipient_key_unconfirmed:
      "Dieses Gerät hat den Verschlüsselungsschlüssel eines Empfängers nicht bestätigt, daher wurde die Nachricht nicht gesendet. Um sie zu senden, versuchen Sie es erneut, vergleichen Sie den Fingerabdruck auf anderem Weg mit der Person und wählen Sie dann „Schlüssel vertrauen“.",
    recipient_handshake_weaker:
      "Die Verschlüsselungsschlüssel eines Empfängers bieten jetzt weniger Schutz als zuvor, daher wurde die Nachricht nicht gesendet. Bitten Sie die Person, Aster zu öffnen oder ihre App zu aktualisieren, und versuchen Sie es dann erneut.",
    sent_copy_files_pending:
      "Deine Nachricht wurde gesendet, aber die Anhänge sind noch nicht in „Gesendet“. Öffne Aster Mail später erneut, um das Speichern abzuschließen.",
    sent_copy_files_failed:
      "Deine Nachricht wurde gesendet, aber die Anhänge konnten nicht in „Gesendet“ gespeichert werden.",
    sent_copy_keys_missing:
      "Für dein Konto sind keine Verschlüsselungsschlüssel veröffentlicht. Daher lässt sich die Kopie dieser Nachricht in „Gesendet“ auf deinen anderen Geräten möglicherweise nicht öffnen.",
    recipient_lane_key_refused:
      "Der veröffentlichte Verschlüsselungsschlüssel eines Empfängers hat die Prüfung nicht bestanden, daher wurde die Nachricht nicht gesendet. Erneutes Senden funktioniert erst, wenn die Person Aster öffnet und neue Schlüssel veröffentlicht. Dein Entwurf ist gespeichert.",
    recipient_key_unchecked:
      "Die Sicherheitsnummer eines Empfängers muss erneut verglichen werden, daher wurde die Nachricht nicht gesendet. Öffnen Sie den Kontakt, wählen Sie die Sicherheitsnummer und vergleichen Sie die Nummern. Ihr Entwurf ist gespeichert.",
    recipient_verification_unreadable:
      "Die gespeicherte Bestätigung der Sicherheitsnummer eines Empfängers kann auf diesem Gerät nicht gelesen werden, daher wurde die Nachricht nicht gesendet. Öffne den Kontakt, wähle die Sicherheitsnummer und entferne die Bestätigung. Dein Entwurf ist gespeichert.",
    recipient_key_unreadable:
      "Der gespeicherte Verschlüsselungsschlüssel eines Empfängers kann auf diesem Gerät nicht gelesen werden, daher wurde die Nachricht nicht gesendet. Bestätigen Sie den Schlüssel auf anderem Weg und wählen Sie dann „Neuem Schlüssel vertrauen“.",
    conversation_state_unconfirmed:
      "Der aktuelle Verschlüsselungsstatus dieser Unterhaltung konnte nicht bestätigt werden, daher wurde die Nachricht nicht gesendet. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    conversation_state_storage_failed:
      "Der Verschlüsselungsstatus dieser Unterhaltung konnte auf diesem Gerät nicht gelesen oder gespeichert werden, daher wurde die Nachricht nicht gesendet. Senden Sie sie erneut. Ihr Entwurf ist gespeichert.",
    conversation_state_busy:
      "Ein anderes Fenster oder Gerät hat diese Unterhaltung während des Sendens aktualisiert, daher wurde die Nachricht nicht gesendet. Senden Sie sie erneut. Ihr Entwurf ist gespeichert.",
    recipient_bundle_unreadable:
      "Die veröffentlichten Verschlüsselungsschlüssel eines Empfängers konnten nicht gelesen werden, daher wurde die Nachricht nicht gesendet. Versuchen Sie es später erneut. Ihr Entwurf ist gespeichert.",
    conversation_state_missing:
      "Der Verschlüsselungsstatus dieser Unterhaltung fehlt auf dem Server, daher wurde die Nachricht nicht gesendet. Melden Sie sich ab und wieder an, um ihn wiederherzustellen. Ihr Entwurf ist gespeichert.",
    key_trust_check_failed:
      "Die Verschlüsselungsschlüssel der Empfänger konnten nicht geprüft werden, daher wurde die Nachricht nicht gesendet. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    recipient_classification_unavailable:
      "Es konnte nicht bestätigt werden, wie die Nachricht an {{recipients}} zugestellt wird. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    conflict:
      "Dies wurde zuerst an anderer Stelle geändert. Aktualisieren Sie, um die neueste Version zu sehen.",
    connection_failed:
      "Der Server konnte nicht erreicht werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    daily_limit_reached:
      "Sie haben Ihr tägliches Sendelimit erreicht. Versuchen Sie es in {{time}} erneut. Ihr Entwurf ist gespeichert.",
    that_provider: "diesem Anbieter",
    too_many_recipients:
      "Diese Nachricht hat zu viele Empfänger. Ihr Konto kann an {{max}} gleichzeitig senden, und dieses Limit steigt im Lauf Ihrer ersten Woche. Senden Sie sie in kleineren Gruppen. Ihr Entwurf ist gespeichert.",
    recipient_concentration:
      "Sie haben das stündliche Limit für den Versand an Adressen bei {{domain}} erreicht. So viele Nachrichten auf einmal an einen einzelnen Anbieter zu senden, führt zur Sperrung unserer Mailserver. Versuchen Sie es in {{time}} erneut. Ihr Entwurf ist gespeichert.",
    domain_empty: "Geben Sie einen Domain-Namen ein.",
    domain_invalid_chars:
      "Diese Domain enthält unzulässige Zeichen. Prüfen Sie die Schreibweise und versuchen Sie es erneut.",
    domain_invalid_format: "Geben Sie eine gültige Domain ein.",
    domain_www_prefix: "Geben Sie Ihre Domain ohne www ein.",
    domain_invalid_label:
      "Ein Teil dieser Domain ist zu lang oder zu kurz. Prüfen Sie die Domain und versuchen Sie es erneut.",
    domain_reserved:
      "astermail.org und aster.cx können hier nicht verwendet werden. Verwenden Sie eine andere Domain, die Ihnen gehört.",
    domain_reserved_new_domain:
      "aster.me, astermail.org und aster.cx können hier nicht verwendet werden. Verwenden Sie eine andere Domain, die Ihnen gehört.",
    domain_too_long: "Diese Domain ist zu lang. Verwenden Sie eine kürzere.",
    email_skipped_size:
      "E-Mail {{number}} wurde übersprungen, da sie das {{limit}}-MB-Limit überschreitet. Ihr Import wird fortgesetzt.",
    emails_skipped_invalid:
      "Wir haben {{count}} E-Mails übersprungen, die keinen Absender oder Inhalt hatten. Der Rest wurde importiert.",
    encryption_keys_not_loaded:
      "Ihre privaten Schlüssel sind auf diesem Gerät gesperrt. Geben Sie Ihr Passwort ein, um sie zu entsperren. Ihre Schlüssel auf dem Server sind unverändert.",
    encryption_keys_unavailable:
      "Ihre privaten Schlüssel sind auf diesem Gerät gesperrt. Geben Sie Ihr Passwort ein, um sie zu entsperren. Ihre Schlüssel auf dem Server sind unverändert.",
    crypto_module_unavailable:
      "Die Verschlüsselung konnte auf diesem Gerät nicht geladen werden. Laden Sie die Seite neu. Wenn es weiterhin passiert, prüfen Sie Ihre Verbindung.",
    ratchet_key_generation_failed:
      "Die Verschlüsselungsschlüssel konnten auf diesem Gerät nicht erstellt werden, daher wurde Ihr Konto nicht angelegt. Versuchen Sie es erneut und laden Sie die Seite neu, wenn es weiter passiert.",
    failed_decrypt_draft:
      "Dieser Entwurf konnte auf diesem Gerät nicht geöffnet werden. Melden Sie sich ab und wieder an und versuchen Sie es dann erneut.",
    failed_encrypt_draft:
      "Dieser Entwurf konnte auf diesem Gerät nicht sicher gespeichert werden. Versuchen Sie es erneut. Ihr eingegebener Text befindet sich weiterhin im Editor.",
    failed_encrypt_envelope:
      "Diese E-Mail konnte nicht für den Versand gesichert werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    pgp_attachments_too_large:
      "Die Anhänge sind zu groß, um sie mit dem PGP-Schlüssel des Empfängers zu verschlüsseln. Um diese E-Mail zu senden, halten Sie die Anhänge insgesamt unter {{size}}. Ihr Entwurf ist gespeichert.",
    failed_pgp_encrypt:
      "Diese E-Mail konnte nicht mit dem PGP-Schlüssel des Empfängers verschlüsselt werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_parse_csv:
      "Diese CSV-Datei konnte nicht gelesen werden: {{error}}. Prüfen Sie die Datei und versuchen Sie es erneut.",
    failed_parse_email:
      "E-Mail {{number}} konnte nicht gelesen werden: {{error}}. Ihr Import wird fortgesetzt.",
    failed_parse_eml:
      "Diese EML-Datei konnte nicht gelesen werden: {{error}}. Prüfen Sie die Datei und versuchen Sie es erneut.",
    failed_parse_pst:
      "Eine Nachricht in dieser PST-Datei konnte nicht gelesen werden: {{error}}. Exportieren Sie stattdessen aus Outlook als MBOX.",
    failed_parse_pst_file:
      "Diese PST-Datei konnte nicht gelesen werden: {{error}}. Exportieren Sie aus Ihrem E-Mail-Programm als MBOX und versuchen Sie es erneut.",
    failed_queue_email:
      "Diese E-Mail konnte nicht in die Warteschlange für den Versand gestellt werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_queue_forward:
      "Diese Weiterleitung konnte nicht in die Warteschlange für den Versand gestellt werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_queue_reply:
      "Diese Antwort konnte nicht in die Warteschlange für den Versand gestellt werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_send:
      "Diese E-Mail konnte nicht gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    send_unconfirmed:
      "Aster konnte nicht bestätigen, dass diese E-Mail gesendet wurde. Prüfen Sie „Gesendet“, bevor Sie es erneut versuchen. Ihr Entwurf ist gespeichert.",
    scheduled_unverifiable:
      "Diese geplante E-Mail kann nicht überprüft werden. Sie können sie nur abbrechen.",
    scheduled_may_have_sent:
      "Diese geplante E-Mail wurde nicht abgebrochen, da sie möglicherweise bereits gesendet wurde. Prüfen Sie „Gesendet“.",
    attachments_too_large:
      "Diese Anhänge ergeben zusammen mehr als {{size}}, das Limit für eine Nachricht in Ihrem Tarif. Um sie zu senden, entfernen oder verkleinern Sie eine Datei. Ihr Entwurf ist gespeichert.",
    too_many_attachments:
      "Diese Nachricht hat mehr als {{max}} Anhänge, das Limit für eine Nachricht. Um sie zu senden, entfernen Sie einige Anhänge. Ihr Entwurf ist gespeichert.",
    failed_send_email:
      "Diese E-Mail konnte nicht gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_send_external:
      "Diese E-Mail konnte nicht über Ihr verknüpftes externes Konto gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_list_snoozed:
      "Ihre zurückgestellten E-Mails konnten nicht geladen werden. Versuchen Sie es erneut. Sie sind auf dem Server sicher.",
    failed_to_queue_email:
      "Diese E-Mail konnte nicht in die Warteschlange für den Versand gestellt werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_send_external_queued:
      "Diese E-Mail konnte nicht über Ihr verknüpftes externes Konto gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_send_queued:
      "Diese E-Mail konnte nicht gesendet werden. Versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    failed_to_snooze_email:
      "Diese E-Mail konnte nicht zurückgestellt werden. Versuchen Sie es erneut. Sie befindet sich weiterhin in Ihrem Posteingang.",
    failed_to_snooze_emails:
      "Diese E-Mails konnten nicht zurückgestellt werden. Versuchen Sie es erneut.",
    failed_to_unsnooze_email:
      "Diese E-Mail konnte nicht in Ihren Posteingang zurückgeholt werden. Versuchen Sie es erneut.",
    file_too_large:
      "Diese Datei ist {{size}} MB groß und überschreitet damit das Limit von {{limit}} MB. Versuchen Sie es mit einer kleineren Datei.",
    health_check_failed: "Versuchen Sie es erneut.",
    incorrect_password:
      "Falsches Passwort. Versuchen Sie es erneut. Ihr Konto ist nicht gesperrt.",
    internal_error:
      "Auf unserer Seite ist etwas schiefgelaufen. Versuchen Sie es gleich noch einmal.",
    invalid_request:
      "Diese Anfrage konnte nicht verarbeitet werden. Laden Sie die Seite neu und versuchen Sie es erneut.",
    saved_accounts_unavailable:
      "Aster kann Ihre gespeicherten Konten derzeit nicht lesen. Sie sind weiterhin auf diesem Gerät.",
    session_identity_mismatch:
      "Auf diesem Gerät war ein anderes Konto angemeldet, deshalb hat Aster Sie abgemeldet, damit die Konten getrennt bleiben. Melden Sie sich erneut an. Ihre Daten sind unverändert.",
    vault_rolled_back:
      "Dieses Gerät hat eine neuere Kopie deiner Verschlüsselungsschlüssel als die vom Server gesendete, daher hat Aster Mail die ältere Kopie nicht verwendet. Melde dich erneut an. Wenn das weiterhin passiert, wende dich an den Support.",
    key_material_unavailable:
      "Ihre privaten Schlüssel sind auf diesem Gerät gesperrt. Geben Sie Ihr Passwort ein, um sie zu entsperren. Ihre Schlüssel auf dem Server sind unverändert.",
    max_accounts:
      "Sie können mit bis zu {{max}} Konten gleichzeitig angemeldet sein. Um ein weiteres hinzuzufügen, entfernen Sie eines.",
    no_active_account:
      "Auf diesem Gerät wurde kein angemeldetes Konto gefunden. Melden Sie sich an, um fortzufahren.",
    no_authenticated_account:
      "Auf diesem Gerät wurde kein angemeldetes Konto gefunden. Melden Sie sich an, um fortzufahren.",
    no_data_in_csv:
      "Diese CSV-Datei enthält keine Zeilen. Versuchen Sie eine andere Datei.",
    no_emails_in_mbox:
      "Diese MBOX-Datei enthält keine lesbaren E-Mails. Versuchen Sie einen anderen Export.",
    no_emails_in_pst:
      "Diese PST-Datei enthält keine lesbaren E-Mails. Versuchen Sie einen anderen Export.",
    no_keys_available:
      "Ihre privaten Schlüssel sind auf diesem Gerät gesperrt. Geben Sie Ihr Passwort ein, um sie zu entsperren. Ihre Schlüssel auf dem Server sind unverändert.",
    no_permission:
      "Sie haben keine Berechtigung dafür. Wenn Sie glauben, dass es sich um einen Fehler handelt, wenden Sie sich an Ihren Administrator.",
    no_recipients: "Fügen Sie vor dem Senden mindestens einen Empfänger hinzu.",
    no_valid_emails_csv:
      "In dieser CSV-Datei wurden keine verwendbaren E-Mails gefunden. Die Datei benötigt Spalten wie from, to, subject, body und date. Prüfen Sie die Kopfzeilen und versuchen Sie es erneut.",
    pst_conversion_required:
      "Aster kann PST-Dateien nicht direkt lesen. Um zu importieren, exportieren Sie Ihre E-Mails aus Outlook als MBOX oder als einzelne EML-Dateien.",
    rate_limited:
      "Sie tun das zu häufig. Warten Sie einen Moment und versuchen Sie es erneut.",
    registration_cancelled: "Registrierung abgebrochen",
    registration_failed:
      "Die Registrierung wurde nicht abgeschlossen, und es wurde kein Konto erstellt. Beginnen Sie von vorn und versuchen Sie es erneut.",
    request_timeout:
      "Die Anfrage hat das Zeitlimit überschritten. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    row_skipped:
      "Zeile {{number}} wurde übersprungen, da erforderliche Felder fehlten. Ihr Import wird fortgesetzt.",
    session_expired_login: "Diese Sitzung ist beendet. Bitte melden Sie sich zu Ihrer Sicherheit erneut an.",
    session_expired_reenter:
      "Ihre Sitzung ist beendet. Geben Sie Ihr Passwort ein, um fortzufahren. Ihre Arbeit ist gespeichert.",
    session_expired_send:
      "Ihre Sitzung endete, bevor diese E-Mail gesendet werden konnte. Melden Sie sich erneut an, um sie zu senden. Ihr Entwurf ist gespeichert.",
    send_verification_required:
      "Schließen Sie die Überprüfung ab, um diese E-Mail zu senden. Ihr Entwurf ist gespeichert.",
    storage_compromised:
      "Die verschlüsselten Daten auf diesem Gerät stimmen nicht mit dem überein, was Aster erwartet hat, was auf eine Manipulation hinweisen kann. Melden Sie sich ab und wieder an. Wenn die Warnung erneut erscheint, wenden Sie sich sofort an hello@aster.me. Ihre Daten auf dem Server sind unverändert.",
    unexpected_error: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    unexpected_health_check_error:
      "Bei der Diagnose ist ein Fehler aufgetreten. Versuchen Sie es erneut.",
    unknown_error: "Etwas ist schiefgelaufen. Versuchen Sie es erneut.",
    unrecognized_format:
      "Aster kann {{name}} nicht lesen. Unterstützte Formate sind MBOX, EML, CSV und PST. Speichern Sie die Datei in einem dieser Formate und versuchen Sie es erneut.",
    version_conflict:
      "Dies wurde zuerst an anderer Stelle geändert. Aktualisieren Sie, um die neueste Version zu sehen.",
    post_quantum_unavailable:
      "Aster schützt Nachrichten zwischen Aster-Konten mit post-quantensicherer Verschlüsselung, und {{recipients}} hat noch keine post-quantensicheren Schlüssel veröffentlicht. Bitten Sie die Person, Aster zu öffnen oder ihre App zu aktualisieren, und versuchen Sie es erneut. Ihr Entwurf ist gespeichert.",
    post_quantum_unverified:
      "Aster schützt Nachrichten zwischen Aster-Konten mit post-quantensicherer Verschlüsselung und konnte die post-quantensicheren Schlüssel für {{recipients}} nicht bestätigen. Versuchen Sie es gleich noch einmal oder bitten Sie die Person, Aster zu öffnen. Ihr Entwurf ist gespeichert.",
    post_quantum_downgraded:
      "{{recipients}} veröffentlicht post-quantensichere Schlüssel, aber Aster hat für diese Nachricht keinen gefunden, der sich bestätigen lässt. Das kann an einem Serverproblem liegen oder an einer Manipulation der Schlüsselabfrage. Versuchen Sie es später erneut. Ihr Entwurf ist gespeichert.",
    load_failed: "Das konnte nicht geladen werden. Versuchen Sie es erneut.",
    data_integrity_failed:
      "Diese Daten haben die Integritätsprüfung nicht bestanden und wurden nicht geladen.",
    note_too_large:
      "Diese Notiz ist zu lang. Kürzen Sie sie und versuchen Sie es erneut.",
    number_out_of_range:
      "Geben Sie eine ganze Zahl von {{min}} bis {{max}} ein.",
    invalid_date: "Geben Sie ein gültiges Datum ein.",
  },
  folder_retention: {
    title: "Ordner automatisch aufräumen",
    subtitle:
      "Entfernen Sie alte E-Mails automatisch aus einem Ordner. Markierte und angeheftete E-Mails bleiben immer erhalten.",
    add: "Automatisches Aufräumen hinzufügen",
    empty_title: "Noch keine Ordner mit automatischem Aufräumen",
    empty_description:
      "Wählen Sie einen Ordner und eine Aufbewahrungsdauer, damit er automatisch aufgeräumt bleibt.",
    edit_title: "Ordner automatisch aufräumen",
    folder: "Ordner",
    select_folder: "Ordner auswählen",
    no_folders:
      "Erstellen Sie zuerst einen eigenen Ordner, um das automatische Aufräumen zu nutzen.",
    retention_period: "E-Mails löschen, die älter sind als",
    days_suffix: "Tage",
    mode: "Beim Aufräumen",
    mode_trash: "In den Papierkorb verschieben",
    mode_trash_hint: "Rund 30 Tage lang wiederherstellbar",
    mode_permanent: "Endgültig löschen",
    mode_permanent_hint: "Kann nicht rückgängig gemacht werden",
    mode_archive: "Ins Archiv verschieben",
    mode_archive_hint:
      "Aus dem Posteingang entfernt, bleibt erhalten und wiederherstellbar",
    enabled: "Aktiviert",
    preview_some:
      "Beim nächsten Durchlauf werden etwa {{count}} E-Mails aufgeräumt.",
    preview_some_one:
      "Beim nächsten Durchlauf wird etwa {{count}} E-Mail aufgeräumt.",
    preview_none: "Derzeit passt keine E-Mail zu dieser Regel.",
    keeps_note: "Markierte und angeheftete E-Mails bleiben immer erhalten.",
    save: "Speichern",
    cancel: "Abbrechen",
    delete: "Löschen",
    remove: "Entfernen",
    permanent_confirm:
      "E-Mails in diesem Ordner, die älter als {{days}} Tage sind, endgültig löschen? Das kann nicht rückgängig gemacht werden.",
    summary_older_than: "Älter als {{days}} Tage",
    summary_trash: "in den Papierkorb",
    summary_permanent: "endgültig",
    summary_archive: "ins Archiv",
    card_badge: "Automatisch aufräumen",
    disabled_badge: "Aus",
    upgrade_title:
      "Ordner automatisch aufräumen ist eine kostenpflichtige Funktion",
    upgrade_body:
      "Wechseln Sie zu Star oder höher, um Ordner automatisch aufzuräumen.",
    save_failed:
      "Die Regel zum automatischen Aufräumen konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    load_failed:
      "Die Regeln zum automatischen Aufräumen konnten nicht geladen werden. Versuchen Sie es erneut.",
    deleted_toast: "Regel zum automatischen Aufräumen entfernt.",
    saved_toast: "Regel zum automatischen Aufräumen gespeichert.",
  },
  mail_rules: {
    expr_empty_expression: "Geben Sie einen Ausdruck ein, bevor Sie speichern.",
    expr_unterminated_string:
      "Bei einem Wert fehlt das schließende Anführungszeichen.",
    expr_unexpected_char: 'Das Zeichen "{{value}}" ist hier nicht erlaubt.',
    expr_unexpected_token:
      '"{{value}}" wird hier nicht erwartet. Prüfen Sie die Schreibweise, die Anführungszeichen und die Klammern.',
    expr_expected_rparen: "Eine schließende Klammer fehlt.",
    expr_expected_field:
      "Geben Sie hier einen Feldnamen ein, etwa from.address, subject oder has_attachment.",
    expr_unknown_field:
      '"{{value}}" ist kein verwendbares Feld. Versuchen Sie from.address, subject, body, has_attachment, spam_score oder date_received.',
    expr_too_many_sources:
      "Diese Regel kann höchstens {{value}} Quellen enthalten.",
    expr_expected_operator:
      "Geben Sie hier einen Operator ein, etwa is, contains, ends_with oder greater_than.",
    expr_expected_string:
      'Gib einen Wert in Anführungszeichen ein, etwa "example.com".',
    expr_expected_number: "Geben Sie hier eine Zahl ein.",
    expr_invalid_number: "Diese Zahl ist nicht gültig.",
    expr_expected_is: 'An dieser Stelle wurde das Wort "is" erwartet.',
    expr_expected_bool_value: "Geben Sie hier true oder false ein.",
    expr_expected_bool_value_got:
      'Geben Sie hier true oder false ein, nicht "{{value}}".',
    expr_expected_auth_value:
      "Geben Sie hier pass, fail, none oder missing ein.",
    expr_expected_auth_value_got:
      'Geben Sie hier pass, fail, none oder missing ein, nicht "{{value}}".',
    expr_expected_numeric_op:
      "Geben Sie hier einen Zahlenvergleich ein, etwa >, <, = oder equals.",
    expr_expected_date_op:
      "Geben Sie hier older_than_days oder newer_than_days ein.",
    expr_expected_date_op_got:
      'Geben Sie hier older_than_days oder newer_than_days ein, nicht "{{value}}".',
    expr_bad_address_op:
      'Der Operator "{{value}}" funktioniert nicht bei Adressfeldern. Versuchen Sie is, contains, starts_with, ends_with, matches_domain oder matches_regex.',
    expr_bad_text_op:
      'Der Operator "{{value}}" funktioniert nicht bei Textfeldern. Versuchen Sie is, contains, starts_with, ends_with, is_empty oder matches_regex.',
    expr_bad_attachment_op:
      'Der Operator "{{value}}" funktioniert nicht bei Anhangsnamen. Versuchen Sie contains, ends_with oder matches_regex.',
    expr_unhandled_field: "Dieses Feld kann hier nicht verwendet werden.",
    expr_misplaced_case_flag:
      "case_sensitive darf nur auf einen Textwert in Anführungszeichen folgen.",
    expr_internal_error:
      "Dieser Ausdruck konnte nicht gelesen werden. Prüfen Sie die Syntax und versuchen Sie es erneut.",
    expr_server_rejected:
      "Dieser Teil des Ausdrucks kann nicht gespeichert werden. Prüfen Sie die Syntax und versuchen Sie es erneut.",
    expr_line_col: "(Zeile {{line}}, Spalte {{col}})",
    editor_description:
      "Benennen Sie Ihre Regel und legen Sie fest, was sie tut.",
    editor_server_notice:
      "Regeln laufen auf den Servern von Aster, daher kann Aster ihre Bedingungen und Aktionen lesen.",
    drag_handle: "Ziehgriff",
    no_labels: "Keine Labels",
    no_labels_create_hint:
      "Noch keine Labels. Erstellen Sie eines in der Seitenleiste.",
    action_apply_label: "Label anwenden",
    action_apply_labels: "Labels anwenden",
    alias_delivery_conflict:
      "Der Alias {{ alias }} liefert an {{ alias_target }}, aber diese Regel sendet an {{ rule_target }}, und die Regel hat Vorrang.",
    alias_label_conflict:
      "Der Alias {{ alias }} versieht seine Mails mit {{ alias_target }}, diese Regel fügt zusätzlich {{ rule_target }} hinzu.",
    action_auto_reply: "Automatisch antworten",
    action_categorize: "Kategorisieren",
    action_delete: "Löschen",
    action_forward: "Weiterleiten",
    action_mark_as: "Markieren als",
    action_move_to: "Verschieben nach",
    action_notify: "Benachrichtigen",
    action_pin: "Anheften",
    action_skip_inbox: "Posteingang überspringen",
    action_snooze: "Zurückstellen",
    action_star: "Mit Stern markieren",
    add_action: "Aktion hinzufügen",
    add_condition: "Bedingung hinzufügen",
    and_label: "UND",
    applied_count: "Auf {{count}} Nachrichten angewendet",
    applied_count_one: "Auf {{count}} Nachricht angewendet",
    apply_to_existing: "Jetzt auf vorhandene E-Mails anwenden",
    apply_to_existing_started:
      "Diese Regel wird auf Ihre vorhandenen E-Mails angewendet. Der Vorgang läuft im Hintergrund.",
    apply_to_existing_failed:
      "Die Anwendung dieser Regel konnte nicht gestartet werden. Versuchen Sie es erneut.",
    apply_to_existing_cancel: "Anwendung stoppen",
    apply_to_existing_cancel_failed:
      "Dieser Lauf konnte nicht gestoppt werden. Versuchen Sie es erneut.",
    apply_to_existing_queued: "In Warteschlange...",
    apply_to_existing_progress:
      "Wird angewendet: {{scanned}} geprüft, {{applied}} aktualisiert",
    apply_to_existing_progress_total:
      "Wird angewendet: {{scanned}} von {{total}} geprüft, {{applied}} aktualisiert",
    apply_to_existing_done:
      "Fertig: {{scanned}} geprüft, {{applied}} aktualisiert",
    apply_to_existing_done_encrypted:
      "Fertig: {{scanned}} geprüft, {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachrichten übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_done_encrypted_one:
      "Fertig: {{scanned}} geprüft, {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachricht übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_done_encrypted_other:
      "Fertig: {{scanned}} geprüft, {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachrichten übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_canceled: "Gestoppt: {{applied}} aktualisiert",
    apply_to_existing_canceled_encrypted:
      "Gestoppt: {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachrichten übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_canceled_encrypted_one:
      "Gestoppt: {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachricht übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_canceled_encrypted_other:
      "Gestoppt: {{applied}} aktualisiert. Diese Regel hat {{count}} verschlüsselte Nachrichten übersprungen, weil nur Ihr Gerät sie lesen kann.",
    apply_to_existing_error:
      "Anwenden auf vorhandene Mail fehlgeschlagen. Bitte erneut versuchen.",
    local_apply_running:
      "Verschlüsselte Nachrichten werden auf diesem Gerät geprüft: {{checked}} von {{total}}, {{applied}} aktualisiert",
    local_apply_done:
      "Auf diesem Gerät geprüfte verschlüsselte Nachrichten: {{checked}}, {{applied}} aktualisiert.",
    local_apply_unreadable:
      "Nicht entschlüsselbare Nachrichten: {{unreadable}}.",
    local_apply_stopped:
      "Prüfung verschlüsselter Nachrichten gestoppt: {{checked}} geprüft, {{applied}} aktualisiert.",
    local_apply_failed:
      "Einige verschlüsselte Nachrichten konnten nicht aktualisiert werden. Bitte erneut versuchen.",
    local_apply_unsupported:
      "Diese Regel nutzt Bedingungen, die nur der Server prüfen kann. Verschlüsselte Nachrichten kann sie daher nicht sortieren.",
    at_limit_upgrade:
      "Sie haben das Regelimit Ihres Tarifs erreicht. Ein Upgrade ermöglicht mehr.",
    auth_fail: "fehlgeschlagen",
    auth_missing: "fehlend",
    auth_none: "keiner",
    auth_pass: "bestanden",
    cancel: "Abbrechen",
    cannot_render_visual:
      "Diese Regel hat verschachtelte Bedingungen, die der visuelle Editor nicht anzeigen kann. Um sie zu bearbeiten, verwenden Sie die Ausdrucksansicht.",
    category_forums: "Diskussionen",
    category_important: "Wichtig",
    category_primary: "Primär",
    category_promotions: "Angebote",
    category_social: "Soziale Netzwerke",
    category_updates: "Benachrichtigungen",
    coming_soon: "Demnächst verfügbar",
    create_rule: "Regel erstellen",
    delete: "Löschen",
    delete_rule_body:
      "Eingehende E-Mails werden nicht mehr durch diese Regel gefiltert.",
    delete_rule_title: "Regel löschen?",
    do_this: "Das tun",
    edit_rule: "Regel bearbeiten",
    empty_cta: "Regel erstellen",
    empty_description:
      "Erstellen Sie Ihre erste Regel, um eingehende E-Mails automatisch zu organisieren.",
    empty_title: "Noch keine Regeln",
    expression_parse_error:
      "Dieser Ausdruck ist nicht gültig. Prüfen Sie die Syntax und versuchen Sie es erneut.",
    expression_placeholder:
      'from.address is "alice@example.com" and subject contains "quittung"',
    field_any_recipient: "Beliebiger Empfänger",
    field_attachment_name: "Anhangsname",
    field_attachment_size: "Anhangsgröße",
    field_bcc: "Bcc",
    field_body: "Inhalt",
    field_cc: "Cc",
    field_date_received: "Empfangsdatum",
    field_dkim_result: "DKIM-Ergebnis",
    field_dmarc_result: "DMARC-Ergebnis",
    field_from: "Von",
    field_has_attachment: "Hat Anhang",
    field_has_calendar_invite: "Hat Kalendereinladung",
    field_has_list_id: "Hat List-ID",
    field_header: "Kopfzeile",
    field_is_auto_submitted: "Automatisch gesendet",
    field_is_forward: "Ist Weiterleitung",
    field_is_reply: "Ist Antwort",
    field_list_id: "List-ID",
    field_recipient_count: "Empfängeranzahl",
    field_reply_to: "Antwort an",
    field_section_attachments: "Anhänge",
    field_section_authentication: "Authentifizierung",
    field_section_content: "Inhalt",
    field_section_properties: "Eigenschaften",
    field_section_recipient: "Empfänger / Absender",
    field_spam_score: "Spam-Bewertung",
    field_spf_result: "SPF-Ergebnis",
    field_subject: "Betreff",
    field_to: "An/Cc/Bcc",
    field_total_size: "Gesamtgröße",
    forward_to_placeholder: "alice@beispiel.com",
    header_name_placeholder: "Kopfzeilenname",
    hint_actions_required:
      "Fügen Sie mindestens eine Aktion hinzu, bevor Sie diese Regel speichern.",
    hint_categorize_required: "Wählen Sie eine Kategorie.",
    hint_move_to_required: "Wählen Sie einen Zielordner.",
    hint_labels_required: "Wählen Sie mindestens ein Label.",
    name_label: "Name",
    editor_mode_label: "Editormodus",
    apply_existing_on_create: "Auch auf vorhandene E-Mails anwenden",
    create_from_message: "Regel aus dieser Nachricht erstellen",
    search_placeholder: "Regeln durchsuchen",
    no_search_results: "Keine Regeln entsprechen Ihrer Suche.",
    status_off: "Aus",
    move_up: "Nach oben",
    move_down: "Nach unten",
    edit_rule_named: "Regel {{name}} bearbeiten",
    toggle_rule_named: "Regel {{name}} ein- oder ausschalten",
    more_actions_named: "Weitere Aktionen für {{name}}",
    limit_notice: "Ihr Tarif umfasst bis zu {{limit}} Regeln.",
    copy_name: "{{name}} (Kopie)",
    rule_duplicated: "Regel dupliziert",
    duplicate_failed:
      "Die Regel konnte nicht dupliziert werden. Versuchen Sie es erneut.",
    rule_created: "Regel erstellt",
    rule_deleted: "Regel {{name}} gelöscht",
    delete_failed:
      "Die Regel konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    toggle_failed:
      "Die Regel konnte nicht aktualisiert werden. Versuchen Sie es erneut.",
    toggle_from_script:
      "Diese Regel stammt aus einem Skript. Um sie ein- oder auszuschalten, bearbeiten Sie das Skript.",
    summary_when: "Wenn",
    summary_then: "Dann",
    summary_and: "und",
    summary_or: "oder",
    summary_not: "nicht {{condition}}",
    summary_quoted: "„{{value}}“",
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: nein",
    summary_header_field: "Header {{name}}",
    summary_missing_value: "(kein Wert)",
    summary_older_than_days: "Älter als {{formatted}} Tage",
    summary_older_than_days_one: "Älter als {{formatted}} Tag",
    summary_newer_than_days: "In den letzten {{formatted}} Tagen empfangen",
    summary_newer_than_days_one: "Am letzten {{formatted}} Tag empfangen",
    summary_no_conditions: "Keine Bedingungen",
    summary_no_actions: "Keine Aktionen",
    summary_move_to: "In {{folder}} verschieben",
    summary_apply_labels: "Labels {{labels}} hinzufügen",
    summary_mark_read: "Als gelesen markieren",
    summary_mark_unread: "Als ungelesen markieren",
    summary_forward: "An {{address}} weiterleiten",
    summary_categorize: "Als {{category}} kategorisieren",
    summary_notify_on: "Benachrichtigen",
    summary_notify_off: "Nicht benachrichtigen",
    hint_condition_incomplete:
      "Füllen Sie jede Bedingung aus, bevor Sie diese Regel speichern.",
    hint_conditions_required:
      "Fügen Sie mindestens eine Bedingung hinzu, bevor Sie diese Regel speichern.",
    hint_forward_required:
      "Geben Sie die E-Mail-Adresse ein, an die weitergeleitet werden soll.",
    untitled_rule_name: "Unbenannte Regel",
    hint_name_required: "Geben Sie einen Namen für diese Regel ein.",
    hint_snooze_required: "Wählen Sie ein Datum zum Zurückstellen.",
    last_action_required:
      "Fügen Sie mindestens eine Aktion hinzu, bevor Sie diese Regel speichern.",
    last_condition_required:
      "Fügen Sie mindestens eine Bedingung hinzu, bevor Sie diese Regel speichern.",
    load_failed:
      "Ihre Regeln konnten nicht geladen werden. Versuchen Sie es erneut. Ihre gespeicherten Regeln sind sicher.",
    match_all: "alle Bedingungen",
    match_any: "eine beliebige Bedingung",
    match_case: "Groß-/Kleinschreibung beachten",
    menu_delete: "Löschen",
    menu_disable: "Deaktivieren",
    menu_duplicate: "Duplizieren",
    menu_enable: "Aktivieren",
    menu_run_on_existing: "Auf vorhandene E-Mails anwenden",
    more_actions: "Weitere Aktionen",
    new_rule: "Neue Regel",
    none: "Keine",
    notify_off: "aus",
    notify_on: "an",
    op_contains: "enthält",
    op_does_not_contain: "enthält nicht",
    op_ends_with: "endet mit",
    op_equals: "ist gleich",
    op_greater_than: "größer als",
    op_is: "ist",
    op_is_empty: "ist leer",
    op_is_not: "ist nicht",
    op_less_than: "kleiner als",
    op_matches_domain: "entspricht Domain",
    op_does_not_match_domain: "entspricht nicht Domain",
    op_matches_regex: "entspricht Regex",
    op_newer_than_days: "neuer als (Tage)",
    op_no: "nein",
    op_older_than_days: "älter als (Tage)",
    op_starts_with: "beginnt mit",
    op_yes: "ja",
    or_label: "ODER",
    pick_a_field: "Feld auswählen",
    pick_an_action: "Aktion auswählen",
    pick_folder: "Ordner auswählen",
    pick_labels: "Labels auswählen",
    pin_label: "Anheften",
    read: "Gelesen",
    regex_backreference:
      "Rückverweise wie \\1 werden nicht unterstützt. Formulieren Sie das Muster ohne sie.",
    regex_lookaround:
      "Lookahead und Lookbehind werden nicht unterstützt. Formulieren Sie das Muster ohne sie.",
    regex_empty: "Ein Regex-Muster wird vor dem Speichern benötigt.",
    regex_invalid:
      "Dieses Regex-Muster ist nicht gültig. Prüfen Sie die Syntax und versuchen Sie es erneut.",
    regex_too_complex:
      "Dieses Regex-Muster ist zu komplex zum Speichern. Verwende weniger Wiederholungen oder Alternativen und versuche es erneut.",
    regex_invalid_reason: "Dieses Regex-Muster ist ungültig: {{reason}}",
    regex_too_long:
      "Dieser reguläre Ausdruck ist zu lang. Kürzen Sie ihn und versuchen Sie es erneut.",
    remove_action: "Aktion entfernen",
    reorder_failed:
      "Die neue Reihenfolge konnte nicht gespeichert werden. Versuchen Sie es erneut. Ihre Regeln laufen weiterhin in der vorherigen Reihenfolge.",
    rule_delete_failed:
      "Diese Regel konnte nicht gelöscht werden. Versuchen Sie es erneut. Die Regel ist weiterhin aktiv.",
    snooze_needs_future:
      "Wählen Sie ein Datum und eine Uhrzeit in der Zukunft.",
    rule_color: "Farbe",
    rule_limit_body:
      "Sie haben das Limit für E-Mail-Regeln in Ihrem Tarif erreicht. Um weitere hinzuzufügen, führen Sie ein Upgrade durch.",
    rule_limit_reached: "Regel-Limit erreicht",
    rule_name_placeholder: "Regelname",
    save_failed:
      "Diese Regel konnte nicht gespeichert werden. Versuchen Sie es erneut. Die vorherige Version ist weiterhin aktiv.",
    save_rule: "Regel speichern",
    snooze_1_day: "1 Tag",
    snooze_1_hour: "1 Stunde",
    snooze_1_week: "1 Woche",
    snooze_3_days: "3 Tage",
    snooze_custom: "Benutzerdefiniertes Datum",
    subtitle: "Eingehende E-Mails automatisch organisieren.",
    tab_expression: "Ausdruck",
    tab_visual: "Visuell",
    template_placeholder: "Vorlage",
    title: "E-Mail-Regeln",
    unread: "Ungelesen",
    value_placeholder: "Wert",
    value_unit_bytes: "B",
    value_unit_days: "Tage",
    value_unit_gb: "GB",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    when_mail_matches: "Wenn E-Mail zutrifft",
    your_rules: "Ihre Regeln ({{count}})",
    templates_button: "Vorlagen",
    templates_title: "Regelvorlagen",
    templates_subtitle:
      "Starten Sie mit einer fertigen Regel und passen Sie sie vor dem Speichern an.",
    templates_search_placeholder: "Vorlagen suchen",
    templates_empty: "Keine Vorlage passt zu Ihrer Suche.",
    templates_use: "Vorlage verwenden",
    templates_customize: "Benötigt eine Angabe von Ihnen",
    templates_category_organize: "Ordnen",
    templates_category_cleanup: "Aufräumen",
    templates_category_priority: "Priorität",
    templates_category_security: "Sicherheit",
    tpl_folder_auto_clean_name: "Ordner automatisch aufräumen",
    tpl_folder_auto_clean_desc:
      "Entfernt E-Mails automatisch aus einem Ordner, sobald sie älter sind als die von Ihnen gewählte Anzahl an Tagen. Markierte und angeheftete E-Mails bleiben immer erhalten.",
    tpl_newsletters_name: "Newsletter sortieren",
    tpl_newsletters_desc:
      "Wenn eine Nachricht von einer Mailingliste kommt (sie trägt einen List-Id-Header), legen Sie sie in der Kategorie Newsletter ab.",
    tpl_social_name: "Benachrichtigungen sozialer Netzwerke gruppieren",
    tpl_social_desc:
      "Wenn der Absender Facebook, LinkedIn, X/Twitter oder Instagram ist, verschieben Sie die Nachricht in die Kategorie Soziale Netzwerke.",
    tpl_promotions_name: "Angebote erkennen",
    tpl_promotions_desc:
      "Wenn der Betreff Sale, Rabatt, Gutschein oder „% Rabatt“ enthält, verschieben Sie die Nachricht in die Kategorie Angebote.",
    tpl_calendar_name: "Kalendereinladungen sammeln",
    tpl_calendar_desc:
      "Wenn eine Nachricht eine Kalendereinladung (.ics) enthält, legen Sie sie in der Kategorie Benachrichtigungen ab.",
    tpl_large_attachments_name: "Große Anhänge kennzeichnen",
    tpl_large_attachments_desc:
      "Wenn eine Nachricht einen Anhang über 10 MB hat, verschieben Sie sie in einen Ordner Ihrer Wahl. Wählen Sie den Ordner vor dem Speichern.",
    tpl_no_reply_name: "Automatische Mails ordnen",
    tpl_no_reply_desc:
      "Wenn eine Nachricht maschinell erzeugt wurde (sie trägt einen Auto-Submitted-Header, etwa von no-reply-Absendern), legen Sie sie unter Benachrichtigungen ab.",
    tpl_receipts_name: "Belege archivieren",
    tpl_receipts_desc:
      "Wenn der Betreff Beleg, Rechnung oder Bestellbestätigung enthält, überspringen Sie den Posteingang und legen Sie die Nachricht unter Benachrichtigungen ab.",
    tpl_vip_sender_name: "Wichtigen Absender markieren",
    tpl_vip_sender_desc:
      "Wenn E-Mails von einem gewählten Absender eintreffen, markieren Sie sie und senden Sie eine Benachrichtigung. Geben Sie die Absenderadresse vor dem Speichern ein.",
    tpl_keyword_star_name: "Nach Stichwort markieren",
    tpl_keyword_star_desc:
      "Wenn der Betreff ein von Ihnen gewähltes Wort enthält, markieren Sie die Nachricht. Geben Sie das Stichwort vor dem Speichern ein.",
    tpl_auth_failures_name: "Verdächtige Mails zurückhalten",
    tpl_auth_failures_desc:
      "Wenn eine Nachricht ihre SPF-, DKIM- oder DMARC-Prüfungen nicht besteht (ein häufiges Zeichen für Spoofing), halten Sie sie aus dem Posteingang fern und markieren Sie sie als gelesen.",
    script_title: "Sieve-Skript",
    script_subtitle:
      "Filtern Sie neue E-Mails mit einem Sieve-Skript, das Sie schreiben oder importieren.",
    script_card_description:
      "Filtert neue E-Mails mit Ihrem Skript. Wählen Sie es aus, um es anzusehen oder zu bearbeiten.",
    script_load_failed:
      "Ihr Skript konnte nicht geladen werden. Wählen Sie es aus, um es erneut zu versuchen.",
    script_rule_name: "Sieve-Skript {{number}}",
    script_turn_on: "Skript einschalten",
    script_import: "Datei importieren",
    script_export: "Exportieren",
    script_export_this: "Dieses Skript",
    script_export_rules: "Andere E-Mail-Regeln als Sieve",
    script_line: "Zeile {{line}}: {{message}}",
    script_effects_title: "Das macht dieses Skript",
    script_effect_folders: "Verschiebt E-Mails in: {{folders}}",
    script_effect_create: "Erstellt beim Speichern diese Ordner: {{folders}}",
    script_effect_trash: "Verschiebt verworfene E-Mails in den Papierkorb",
    script_effect_read: "Markiert E-Mails als gelesen",
    script_effect_star: "Markiert E-Mails mit einem Stern",
    script_no_effect:
      "Dieses Skript lässt alle E-Mails im Posteingang, daher gibt es nichts zu speichern.",
    script_warning_late_flag:
      "Diese Markierung folgt erst nach dem Ablegen der Nachricht und hat daher keine Wirkung.",
    script_warning_unreachable: "Dieser Teil wird nie ausgeführt.",
    script_warning_no_effect: "Dieser Teil hat keine Wirkung.",
    script_notes_title: "Über das Filtern mit Skripten",
    script_note_aster:
      "Skripte filtern neue E-Mails von außerhalb von Aster. Nachrichten von anderen Aster-Adressen werden nicht gefiltert.",
    script_note_spam:
      "Als Spam markierte E-Mails bleiben im Spam-Ordner, auch wenn Ihr Skript sie in einen anderen Ordner verschiebt.",
    script_note_other_rules:
      "Ihre anderen E-Mail-Regeln werden weiterhin ausgeführt.",
    script_over_limit:
      "Dieses Skript benötigt {{needed}} E-Mail-Regeln, in Ihrem Tarif sind noch {{available}} verfügbar. Kürzen Sie das Skript oder führen Sie ein Upgrade durch.",
    script_out_of_date:
      "Die aktiven Filter stimmen nicht mit diesem Skript überein. Speichern Sie das Skript, um sie zu aktualisieren.",
    script_unreadable:
      "Der Text Ihres Skripts kann nicht angezeigt werden, seine Filter funktionieren aber weiterhin. Um es zu ersetzen, geben Sie ein neues Skript ein und speichern Sie es. Um es zu entfernen, wählen Sie „Löschen“.",
    script_saved: "Skript gespeichert.",
    script_save_failed:
      "Das Skript konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    script_changed:
      "Dieses Skript wurde an anderer Stelle geändert. Um jene Version durch Ihre zu ersetzen, speichern Sie erneut.",
    script_changed_elsewhere:
      "Dieses Skript wurde an anderer Stelle geändert. Versuchen Sie es erneut.",
    script_too_many_saves:
      "Sie haben zu oft gespeichert. Warten Sie eine Minute und versuchen Sie es dann erneut.",
    script_folder_failed:
      "Der Ordner „{{name}}“ konnte nicht erstellt werden. Versuchen Sie es erneut.",
    script_deleted: "Skript gelöscht.",
    script_delete_failed:
      "Das Skript konnte nicht gelöscht werden. Versuchen Sie es erneut.",
    script_delete_title: "Skript löschen?",
    script_delete_message:
      "Neue E-Mails werden nicht mehr mit diesem Skript gefiltert. Diese Aktion kann nicht rückgängig gemacht werden.",
    script_import_failed:
      "Diese Datei konnte nicht gelesen werden. Wählen Sie eine Textdatei mit einem Sieve-Skript aus.",
    script_replace_title: "Skript ersetzen?",
    script_replace_message: "Die importierte Datei ersetzt den Text im Editor.",
    script_replace_confirm: "Ersetzen",
    script_skipped_title: "Einige Regeln können nicht exportiert werden",
    script_skipped_message:
      "Diese Regeln fehlen in der Datei. Alle anderen Regeln sind enthalten.",
    script_skipped_all: "Keine Ihrer Regeln kann als Sieve exportiert werden.",
    script_skipped_off: "{{name}} (ausgeschaltet)",
    script_skipped_unsupported: "{{name}} (keine Entsprechung in Sieve)",
    script_folder_suggestion: "Meinten Sie „{{name}}“?",
    script_problem_too_large:
      "Das Skript ist zu groß. Das Limit liegt bei 32 KB.",
    script_problem_character:
      "Diese Zeile enthält ein nicht erlaubtes Zeichen.",
    script_problem_unexpected:
      "Der Text in dieser Zeile ist hier nicht gültig.",
    script_problem_unclosed_text:
      "Ein schließendes Anführungszeichen oder ein Punkt fehlt.",
    script_problem_unclosed_comment: "Ein Kommentar ist nicht geschlossen.",
    script_problem_semicolon: "Ein Semikolon fehlt.",
    script_problem_unclosed_block: "Eine schließende Klammer fehlt.",
    script_problem_nesting: "Die Bedingungen sind zu tief verschachtelt.",
    script_problem_text_length: "Der Text ist zu lang.",
    script_problem_list_length: "Die Liste hat zu viele Einträge.",
    script_problem_number: "Die Zahl ist ungültig.",
    script_problem_require_first:
      "Verschieben Sie „require“ an den Anfang des Skripts.",
    script_problem_extension:
      "Die Erweiterung „{{name}}“ wird nicht unterstützt.",
    script_problem_not_required:
      "Fügen Sie dafür „{{name}}“ zu „require“ am Anfang des Skripts hinzu.",
    script_problem_command: "Der Befehl „{{name}}“ wird nicht unterstützt.",
    script_problem_test: "Der Test „{{name}}“ wird nicht unterstützt.",
    script_problem_option: "Die Option „{{name}}“ wird nicht unterstützt.",
    script_problem_arguments: "„{{name}}“ ist nicht richtig geschrieben.",
    script_problem_comparison:
      "Der Vergleich „{{name}}“ wird nicht unterstützt.",
    script_problem_header_name: "Der Headername „{{name}}“ ist ungültig.",
    script_problem_address_header:
      "Der Header „{{name}}“ kann nicht mit „address“ verwendet werden.",
    script_problem_flag: "Die Markierung „{{name}}“ wird nicht unterstützt.",
    script_problem_wildcards: "Das Muster enthält zu viele Platzhalter.",
    script_problem_folder_missing: "Der Ordner „{{name}}“ ist nicht vorhanden.",
    script_problem_folder_ambiguous:
      "Mehrere Ordner passen zu „{{name}}“. Benennen Sie einen davon um.",
    script_problem_folder_label:
      "„{{name}}“ ist ein Label. Skripte können E-Mails nur in Ordner verschieben.",
    script_problem_folder_closed:
      "Skripte können keine E-Mails nach „{{name}}“ verschieben.",
    script_problem_two_folders:
      "Dieselbe Nachricht kann an zwei Orten landen. Fügen Sie nach dem ersten „stop;“ ein.",
    script_problem_discards_all:
      "Dieses Skript verwirft alle E-Mails. Fügen Sie vor „discard“ eine Bedingung ein.",
    script_problem_complex:
      "Das Skript ist zu komplex. Kürzen Sie es oder verwenden Sie weniger Bedingungen.",
    script_problem_rule_count:
      "Das Skript hat zu viele Aktionen. Kürzen Sie es.",
  },
  badges: {
    title: "Abzeichen",
    description: "Persönliche Akzente, die Sie gesammelt haben.",
    active_badge: "Aktives Abzeichen",
    none: "Keine",
    show_on_profile: "Im Profil anzeigen",
    show_in_signature: "In der Signatur anzeigen",
    empty_state: "Sie haben noch keine Abzeichen gefunden.",
    claim_failed:
      "Dieses Abzeichen konnte nicht gespeichert werden. Versuchen Sie es erneut.",
    granted_at: "Erhalten {date}",
    not_earned: "Noch nicht erhalten",
    show_in_signature_description:
      "Ihr aktives Abzeichen in ausgehende E-Mail-Signaturen einbeziehen.",
    show_on_profile_description:
      "Ihr aktives Abzeichen anderen Aster-Nutzern anzeigen.",
  },
  secure_view: {
    preview: "Vorschau",
    preview_attachment: "Vorschau von {{name}}",
    download_attachment: "{{name}} herunterladen",
    text_preview_truncated:
      "Diese Vorschau zeigt das erste MB. Lade die Datei herunter, um alles zu sehen.",
    media_unsupported:
      "Dein Browser kann diese Datei nicht abspielen. Lade sie herunter, um sie zu öffnen.",
    expires_on: "Läuft am {{date}} ab",
    powered_by_prefix: "Sicher gesendet via",
    title: "Sichere Nachricht",
    from: "Von",
    expires: "Läuft ab",
    expired: "Diese sichere Nachricht ist abgelaufen und nicht mehr verfügbar.",
    password_prompt:
      "Diese Nachricht ist geschützt. Geben Sie das Passwort ein, um sie anzuzeigen.",
    password_label: "Passwort",
    view_button: "Nachricht anzeigen",
    unlocking: "Wird entsperrt...",
    wrong_password: "Falsches Passwort. Versuchen Sie es erneut.",
    locked: "Zu viele Versuche. Versuchen Sie es später erneut.",
    decrypt_failed: "Diese Nachricht konnte nicht entschlüsselt werden.",
    loading: "Wird geladen...",
    not_found: "Diese sichere Nachricht wurde nicht gefunden.",
    attachments: "Anhänge",
    download: "Herunterladen",
    deleted:
      "Diese sichere Nachricht wurde gelöscht und ist nicht mehr verfügbar.",
    reply_label: "Antwort senden",
    reply_placeholder: "Antwort schreiben...",
    reply_button: "Antwort senden",
    reply_sending: "Wird gesendet...",
    reply_sent: "Ihre Antwort wurde gesendet.",
    reply_failed:
      "Ihre Antwort konnte nicht gesendet werden. Versuchen Sie es erneut.",
    reply_not_encrypted_notice:
      "Diese Antwort ist nicht Ende-zu-Ende-verschlüsselt. Geben Sie keine Passwörter oder anderen privaten Informationen an.",
    reply_limit_reached: "Diese Nachricht hat das Antwortlimit erreicht.",
    delete_button: "Nachricht löschen",
    delete_confirm_prompt:
      "Diese Nachricht löschen? Dies kann nicht rückgängig gemacht werden.",
    delete_confirm_yes: "Löschen",
    delete_confirm_no: "Abbrechen",
    delete_failed:
      "Diese Nachricht konnte nicht gelöscht werden. Versuchen Sie es erneut.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Geteilte Postfächer",
    create: "Erstellen",
    created: "Geteiltes Postfach erstellt",
    create_failed:
      "Das geteilte Postfach konnte nicht erstellt werden. Versuchen Sie es erneut.",
    create_hint:
      "{{count}}/{{max}} geteilte Postfächer. Alle mit Zugriff lesen und senden über dieselbe Adresse.",
    limit_reached: "Ihr Tarif erlaubt bis zu {{max}} geteilte Postfächer.",
    address_placeholder: "familie",
    empty_title: "Noch keine geteilten Postfächer",
    empty_desc:
      "Erstellen Sie eine Adresse wie familie@{{domain}}, die Ihre ganze Familie lesen und zum Senden nutzen kann, ohne zusätzliches Passwort.",
    frozen: "Eingefroren",
    rotation_needed: "Zugriff aktualisieren",
    rotation_explainer:
      "Jemand hat den Zugriff auf dieses Postfach verloren. Erneuere die Schlüssel, damit entfernte Mitglieder neue Mails nicht mehr öffnen können.",
    rotate: "Schlüssel erneuern",
    rotated: "Postfach-Schlüssel erneuert",
    rotate_conflict:
      "Die Mitgliederliste hat sich geändert, während Sie die Schlüssel erneuert haben. Aster hat die Liste aktualisiert. Versuchen Sie erneut, die Schlüssel zu erneuern.",
    grant_revoked_open_mailbox:
      "Zugriff entfernt. Öffne das Postfach, um die Erneuerung der Schlüssel abzuschließen.",
    rotated_open_mailbox:
      "Postfachpasswort erneuert. Öffne das Postfach, um die Erneuerung der Schlüssel abzuschließen.",
    revoke_rotation_pending:
      "Zugriff entfernt, aber die Schlüssel konnten nicht erneuert werden. Um den Vorgang abzuschließen, tippen Sie auf Schlüssel erneuern. Bis dahin behält das Mitglied Zugriff.",
    created_grant_pending:
      "Postfach erstellt, aber Aster konnte Ihren Zugriff nicht einrichten. Um es zu nutzen, öffnen Sie die Postfachzeile und erteilen Sie sich selbst Zugriff.",
    load_failed_retry:
      "Geteilte Postfächer konnten nicht geladen werden. Tippen Sie, um es erneut zu versuchen.",
    open: "Öffnen",
    grant_added: "Zugriff gewährt",
    grant_revoked: "Zugriff entfernt",
    has_access: "Hat Zugriff",
    give_access: "Zugriff geben",
    always_has_access: "Inhaber",
    members_heading: "Wer dieses Postfach nutzen kann",
    storage_line: "{{used}} von {{total}} belegt",
    deleted: "Geteiltes Postfach gelöscht",
    delete_confirm_button: "Postfach löschen",
    delete_confirm_message:
      "{{address}} löschen? Die Adresse empfängt keine Mails mehr und kann nicht erneut registriert werden.",
    delete_confirm_title: "Geteiltes Postfach löschen",
    access_unavailable: "Dieses geteilte Postfach ist nicht mehr verfügbar",
    member_key_untrusted:
      "Der Verschlüsselungsschlüssel eines Mitglieds hat sich geändert oder konnte nicht geprüft werden, daher wurde sein Zugriff nicht aktualisiert. Bestätigen Sie den neuen Schlüssel auf anderem Weg, wählen Sie in einer Unterhaltung mit dem Mitglied Neuem Schlüssel vertrauen und versuchen Sie es dann erneut.",
    member_key_unconfirmed:
      "Dieses Gerät hat den Verschlüsselungsschlüssel eines Mitglieds nicht bestätigt, daher wurde der Zugriff nicht aktualisiert. Um fortzufahren, versuchen Sie es erneut, vergleichen Sie den Fingerabdruck auf anderem Weg mit der Person und wählen Sie dann „Schlüssel vertrauen“.",
    granter_key_unconfirmed:
      "Dieses geteilte Postfach wurde nicht geöffnet, weil sich der Verschlüsselungsschlüssel des Mitglieds, das es freigegeben hat, vor der Prüfung geändert hat. Versuchen Sie es erneut und vergleichen Sie den neuen Fingerabdruck auf anderem Weg mit der Person, bevor Sie annehmen.",
    granter_prompt_title: "Geteiltes Postfach annehmen?",
    granter_prompt_message:
      "{{granter}} hat {{mailbox}} mit Ihnen geteilt. Nehmen Sie es nur an, wenn Sie dieses Postfach von dieser Person erwarten.",
    granter_prompt_fingerprint:
      "Fingerabdruck des Verschlüsselungsschlüssels von {{granter}}",
    granter_prompt_scope:
      "Vergleichen Sie diesen Fingerabdruck vor dem Annehmen auf anderem Weg mit der Person, zum Beispiel persönlich oder telefonisch. Wenn Sie annehmen, kann dieser Schlüssel auf diesem Gerät Postfächer öffnen, die diese Person mit Ihnen teilt. Wie Ihre E-Mails an diese Person verschlüsselt werden, ändert sich dadurch nicht.",
    granter_prompt_accept: "Annehmen",
    granter_prompt_decline: "Ablehnen",
    granter_declined:
      "Das geteilte Postfach bleibt geschlossen. Sie können es später in den Einstellungen öffnen.",
    shared_by: "Geteilt von {{email}}",
    awaiting_confirmation: "Prüfung nötig",
    granter_changed_title: "Verschlüsselungsschlüssel geändert",
    granter_changed_message:
      "Der Verschlüsselungsschlüssel von {{granter}}, der {{mailbox}} mit Ihnen geteilt hat, hat sich geändert, seit Sie ihn angenommen haben. Das passiert, wenn das Konto zurückgesetzt wird, kann aber auch bedeuten, dass jemand anderes versucht, dieses Postfach zu öffnen. Nehmen Sie den neuen Schlüssel erst an, nachdem Sie ihn auf anderem Weg mit der Person bestätigt haben.",
    granter_previous_fingerprint: "Bisheriger Fingerabdruck",
    granter_new_fingerprint: "Neuer Fingerabdruck",
    granter_changed_accept: "Neuen Schlüssel annehmen",
    granter_address_warning:
      "Diese Adresse enthält versteckte oder ungewöhnliche Zeichen. Sie werden hier nicht angezeigt. Prüfen Sie die Adresse daher sorgfältig, bevor Sie annehmen.",
    granter_access_unverified:
      "Dieses geteilte Postfach konnte auf diesem Gerät nicht überprüft werden und bleibt daher geschlossen. Versuchen Sie es später erneut oder bitten Sie das Mitglied, es erneut zu teilen.",
    access_unverified_tag: "Nicht überprüft",
    unknown_member_access:
      "Jemand, der kein aktives Mitglied Ihres Familientarifs ist, hat Zugriff auf dieses Postfach, daher wurden die Schlüssel nicht erneuert. Wenden Sie sich an den Aster-Support.",
    renew_confirm_message:
      "Sie und die hier aufgeführten Personen erhalten die neuen Schlüssel für {{address}}. Um jemanden auszuschließen, brechen Sie ab und entfernen Sie zuerst den Zugriff dieser Person.",
  },
  found_us: {
    banner_message:
      "Wie haben Sie von Aster Mail erfahren? Nur eine Frage, und sie ist freiwillig.",
    banner_answer: "Antworten",
    banner_dismiss: "Schließen",
    remind_later: "Nächste Woche erinnern",
    dont_ask: "Nicht mehr fragen",
    modal_title: "Wie haben Sie von Aster Mail erfahren?",
    modal_subtitle:
      "Wählen Sie die passendste Antwort. Zu wissen, was Sie hergeführt hat, hilft einem kleinen Team, mehr Menschen zu erreichen, denen Privatsphäre wichtig ist.",
    source_reddit: "Reddit",
    source_youtube: "Ein YouTube-Video oder ein YouTube-Kanal",
    source_friend: "Freunde, Familie oder Kollegen",
    source_invite_link: "Ein Einladungslink, den Ihnen jemand geschickt hat",
    source_search_engine: "Eine Websuche",
    source_comparison_site: "Eine Website, die E-Mail-Dienste vergleicht",
    source_privacy_directory:
      "Ein Ratgeber oder Verzeichnis zum Thema Datenschutz",
    source_article: "Ein Artikel, Blog oder Newsletter",
    source_app_store: "Google Play, der App Store oder F-Droid",
    source_github: "GitHub",
    source_social_media:
      "Mastodon, Bluesky, X oder ein anderes soziales Netzwerk",
    source_short_video: "Ein kurzes Video auf TikTok oder Instagram",
    source_forum: "Ein Forum, ein Discord-Server oder ein Gruppenchat",
    source_ai_assistant: "Ein KI-Assistent oder Chatbot",
    source_other: "Woanders",
    other_label: "Wo haben Sie von Aster Mail erfahren?",
    other_placeholder: "Zum Beispiel ein Podcast",
    char_count: "{{used}} von {{max}}",
    pick_one_error:
      "Wählen Sie eine Option, um Ihre Antwort zu senden, oder wählen Sie Überspringen.",
    other_required_error:
      "Sagen Sie uns, wo Sie davon erfahren haben, oder wählen Sie eine andere Option.",
    privacy_note:
      "Ihre Antwort wird getrennt gespeichert, ohne Verbindung zu Ihrem Konto oder Ihrer Adresse, sodass sie nicht auf Sie zurückgeführt werden kann.",
    skip: "Überspringen",
    send: "Senden",
    thanks: "Danke, dass Sie es uns verraten haben.",
    send_failed:
      "Ihre Antwort wurde nicht gesendet. Versuchen Sie es gleich noch einmal.",
  },
  review_prompt: {
    banner_message:
      "Sie können Aster Mail auf Trustpilot bewerten. Bewertungen sind öffentlich, und Sie sehen diesen Hinweis nur einmal.",
    banner_open: "Trustpilot öffnen",
    banner_dismiss: "Nein, danke",
    opens_in_new_tab: "Öffnet Trustpilot in einem neuen Tab",
  },
  survey: {
    banner_message:
      "Nehmen Sie an einer einmaligen Umfrage teil, um Aster zu verbessern. Sie dauert etwa eine Minute, und Ihre Antworten bleiben privat und werden nie weitergegeben.",
    banner_take: "Umfrage starten",
    banner_dismiss: "Ausblenden",
    remind_tomorrow: "Morgen erinnern",
    dismiss_forever: "Nicht mehr fragen",
    modal_title: "Aster Mail Umfrage",
    modal_subtitle:
      "Nur einmalig, etwa eine Minute. Offene Fragen sind optional.",
    q_source: "Wo haben Sie zum ersten Mal von Aster Mail gehört?",
    source_reddit: "Reddit",
    source_youtube: "YouTube oder Content-Creator",
    source_tiktok_instagram: "TikTok oder Instagram",
    source_friend: "Freunde oder Mundpropaganda",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Ein Privacy-Verzeichnis (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Suchmaschine",
    q_signup_reason:
      "Wonach haben Sie bei der Registrierung hauptsächlich gesucht?",
    signup_e2ee: "Ende-zu-Ende-Verschlüsselung",
    signup_leave_big_tech: "Weg von Big Tech",
    signup_open_source: "Open Source",
    signup_specific_feature: "Eine bestimmte Funktion",
    signup_price: "Preis",
    signup_curiosity: "Neugier",
    q_stood_out:
      "Was hat Aster gegenüber anderen Optionen am meisten ausgezeichnet?",
    stood_openpgp: "Standard-OpenPGP, Schlüssel funktionieren überall",
    stood_post_quantum: "Post-Quanten-Verschlüsselung",
    stood_open_source: "Open Source (AGPL)",
    stood_germany: "Gehostet in Deutschland",
    stood_price: "Preis",
    stood_ui: "Die Oberfläche / Anpassbarkeit",
    q_upgrade_blocker:
      "Was hält Sie davon ab, auf einen kostenpflichtigen Tarif zu wechseln?",
    q_upgrade_trigger:
      "Was hat Sie letztlich zum Upgrade auf einen kostenpflichtigen Tarif bewegt?",
    trigger_storage: "Speicherplatz war voll",
    trigger_feature: "Ich wollte eine bestimmte Funktion",
    trigger_support_mission: "Die Mission / das Projekt unterstützen",
    trigger_switched_fully: "Komplett von einem anderen Anbieter gewechselt",
    q_plan_reason: "Warum haben Sie sich für den {{plan}}-Tarif entschieden?",
    q_cancel_reason: "Was würde Sie dazu bringen, Ihren Tarif zu kündigen?",
    q_hesitation:
      "Was hat Sie vor dem Kauf eines Tarifs am meisten zögern lassen?",
    hesitation_price: "Der Preis",
    hesitation_trust: "Ich war mir nicht sicher, ob ich vertrauen kann",
    hesitation_missing_feature: "Eine fehlende Funktion",
    hesitation_longevity:
      "Ich war unsicher, ob es Aster langfristig geben wird",
    hesitation_none: "Kein wirkliches Zögern",
    option_other: "Sonstiges",
    other_placeholder: "Erzähl uns mehr",
    open_placeholder: "Ihre Antwort",
    optional_label: "optional",
    required_error: "Beantworten Sie diese Frage.",
    submit: "Absenden",
    submit_failed:
      "Die Umfrage konnte nicht gesendet werden. Versuchen Sie es erneut.",
    submitted_thanks:
      "Vielen Dank. Ihr Feedback hilft, Aster Mail zu verbessern, und wir lesen jede Antwort.",
  },
  calendar: {
    change_not_saved: "Diese Änderung wurde nicht gespeichert.",
    panel_open_calendar: "Kalender öffnen",
    panel_load_failed: "Dein Kalender konnte nicht geladen werden.",
    panel_try_again: "Erneut versuchen",
    panel_signed_out: "Melde dich an, um deinen Kalender zu sehen.",
    panel_keys_loading:
      "Dein Kalender erscheint, sobald dein Konto entsperrt ist.",
    panel_locked: "Entsperre Aster Mail, um deinen Kalender zu sehen.",
    panel_no_calendars:
      "Du hast noch keine Kalender. Öffne Aster Calendar, um einen zu erstellen.",
    panel_no_calendars_title: "Noch keine Kalender",
    panel_no_calendars_hint:
      "Erstelle einen Kalender in Aster Calendar, um deine Termine hier zu sehen.",
    panel_unavailable: "Aster Calendar ist gerade nicht verfügbar.",
    panel_refresh_failed:
      "Dein Kalender konnte nicht aktualisiert werden. Du siehst gespeicherte Termine.",
    panel_up_next: "Als Nächstes",
    panel_up_next_now: "Jetzt",
    panel_up_next_in_minutes: "In {count} Min.",
    panel_up_next_empty: "Keine Termine in den nächsten 7 Tagen",
    panel_no_events: "Keine Termine",
    panel_previous_month: "Vorheriger Monat",
    panel_next_month: "Nächster Monat",
    panel_open_event: "In Kalender öffnen",
    panel_previous_day: "Vorheriger Tag",
    panel_next_day: "Nächster Tag",
    panel_show_month: "Monat einblenden",
    panel_hide_month: "Monat ausblenden",
    panel_empty_day:
      "Nichts geplant. Klicke auf eine Uhrzeit, um einen Termin hinzuzufügen.",
    panel_upcoming: "Demnächst",
    birthday_title: "Geburtstag von {{name}}",
    panel_save_failed:
      "Der Termin konnte nicht gespeichert werden. Versuche es erneut.",
    panel_show_less: "Weniger anzeigen",
    panel_timeline_hint:
      "Tagesansicht. Klicke auf eine Uhrzeit oder ziehe darüber, um einen Termin hinzuzufügen.",
    invite_yes: "Ja",
    invite_maybe: "Vielleicht",
    invite_no: "Nein",
    invite_status_going: "Sie nehmen teil",
    invite_status_maybe: "Sie nehmen vielleicht teil",
    invite_status_declined: "Sie nehmen nicht teil",
    invite_change_response: "Ändern",
    invite_added_toast: "Zu Ihrem Kalender hinzugefügt",
    invite_declined_toast: "Sie haben diese Einladung abgelehnt",
    invite_save_failed: "Speichern in Ihrem Kalender nicht möglich",
    invite_saved_locally: "In Ihrem verschlüsselten Kalender gespeichert",
    calendar: "Kalender",
    month: "Monat",
    week: "Woche",
    day: "Tag",
    agenda: "Agenda",
    today: "Heute",
    previous_period: "Zurück",
    next_period: "Weiter",
    search_events: "Termine suchen",
    only_you_can_read_calendar:
      "Nur Sie können Ihren Kalender lesen. Termine werden auf Ihrem Gerät verschlüsselt, bevor sie es verlassen.",
    all_day: "Ganztägig",
    more_events: "+{{count}} weitere",
    no_upcoming_events: "Keine Termine",
    no_upcoming_events_hint: "Termine, die Sie erstellen, erscheinen hier.",
    new_event: "Neuer Termin",
    edit_event: "Termin bearbeiten",
    delete_event: "Termin löschen",
    delete_event_confirmation:
      "„{{title}}“ löschen? Das lässt sich nicht rückgängig machen.",
    event_title: "Titel",
    event_title_placeholder: "Titel hinzufügen",
    starts: "Beginn",
    ends: "Ende",
    location: "Ort",
    location_placeholder: "Ort hinzufügen",
    description: "Beschreibung",
    description_placeholder: "Notizen hinzufügen",
    reminder: "Erinnerung",
    reminder_none: "Keine Erinnerung",
    reminder_at_start: "Zur Startzeit",
    reminder_minutes_before: "{{count}} Minuten vorher",
    title_required: "Fügen Sie einen Titel für diesen Termin hinzu",
    invalid_dates: "Geben Sie eine gültige Start- und Endzeit ein",
    end_before_start: "Die Endzeit liegt vor der Startzeit",
    weekday_sun: "So",
    weekday_mon: "Mo",
    weekday_tue: "Di",
    weekday_wed: "Mi",
    weekday_thu: "Do",
    weekday_fri: "Fr",
    weekday_sat: "Sa",
    calendar_navigation: "Kalendernavigation",
    aster_calendar: "Aster Kalender",
    back_to_mail: "Zurück zu Mail",
    my_calendars: "Meine Kalender",
    attendee_accepted: "Nimmt teil",
    attendee_declined: "Abgelehnt",
    attendee_pending: "Wartet auf Antwort",
    attendee_tentative: "Vielleicht",
    invite_body_canceled: "{{organizer}} hat {{title}} abgesagt.",
    invite_body_footer:
      "Um aus einer anderen Kalender-App zu antworten, öffne die angehängte Datei invite.ics.",
    invite_body_intro: "{{organizer}} lädt dich zu {{title}} ein.",
    invite_body_organizer: "Organisator: {{organizer}}",
    invite_body_reply:
      "{{name}} hat auf {{title}} mit {{response}} geantwortet.",
    invite_body_updated: "{{organizer}} hat {{title}} aktualisiert.",
    invite_body_when: "Wann: {{when}}",
    invite_body_where: "Wo: {{where}}",
    invite_canceled_subject: "Abgesagt: {{title}} @ {{range}}",
    invite_card_add: "Zum Kalender hinzufügen",
    invite_card_cancel: "Abgesagter Termin",
    invite_card_canceled_chip: "Abgesagt",
    invite_card_mark_canceled: "Als abgesagt markieren",
    invite_card_guests: "Gäste",
    invite_card_in_calendar: "In deinem Kalender",
    invite_card_loading: "Einladung wird gelesen...",
    invite_card_organizer_label: "Organisator: {{name}}",
    invite_card_organizer_self: "Du organisierst diesen Termin.",
    invite_card_remove_canceled: "Abgesagten Termin entfernen",
    invite_card_removed_toast: "Termin aus deinem Kalender entfernt.",
    invite_card_reply: "Antwort auf deine Einladung",
    invite_card_reply_no_event: "Dieser Termin ist nicht in deinem Kalender.",
    invite_card_reply_recorded:
      "Diese Antwort ist jetzt in deinem Termin eingetragen.",
    invite_card_reply_unchanged:
      "Diese Antwort hat deinen Termin nicht geändert.",
    invite_card_reply_unmatched:
      "Diese Antwort stammt nicht von einem Gast dieses Termins, daher wurde dein Termin nicht geändert.",
    invite_card_request: "Einladung",
    invite_card_unverified_sender:
      "Aster kann nicht bestätigen, dass diese Einladung von {{email}} stammt. Prüfe, ob du dem Absender vertraust, bevor du sie zu deinem Kalender hinzufügst oder ihre Links öffnest.",
    invite_card_update: "Aktualisierte Einladung",
    invite_card_update_unmatched:
      "Diese Nachricht stammt nicht vom Organisator dieses Termins, daher wurde dein Termin nicht geändert.",
    invite_card_you: "Du",
    invite_card_reply_sent: "Deine Antwort wurde an den Organisator gesendet.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Einladung: {{title}} @ {{range}}",
    invite_updated_subject: "Aktualisierte Einladung: {{title}} @ {{range}}",
    invite_your_response: "Deine Antwort",
    untitled_event: "(Kein Titel)",
    invite_card_join: "Meeting beitreten",
    invite_card_calendar_failed:
      "Deine Antwort wurde gesendet, aber Aster konnte diesen Termin nicht zu deinem Kalender hinzufügen.",
    invite_card_reply_send_failed:
      "Deine Antwort wurde nicht gesendet. Versuche es erneut.",
    invite_card_reply_address_unavailable:
      "Aster hat deine Antwort nicht gesendet, weil die Adresse, an die diese Einladung ging, keine E-Mails senden kann. Um zu antworten, aktiviere diese Adresse wieder.",
    invite_card_organizer_mismatch:
      "{{sender}} hat diese Einladung gesendet, aber als Organisator ist {{organizer}} angegeben. Wenn du das nicht erwartest, frag beim Organisator nach, bevor du antwortest.",
    invite_card_reply_confirm:
      "Deine Antwort geht an {{organizer}}, nicht an den Absender {{sender}}. Sende sie nur, wenn du diesem Organisator vertraust.",
    invite_card_reply_from: "Du antwortest von {{address}}.",
    invite_card_reply_from_confirm:
      "Aster kann nicht erkennen, welche deiner Adressen diese Einladung erhalten hat. {{organizer}} sieht, dass deine Antwort von {{address}} kommt.",
    invite_card_reply_confirm_send: "Antwort senden",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Kontowiederherstellung",
    actions: "Aktionen",
    active_sessions: "Aktive Sitzungen",
    add_ons: "Add-ons",
    advanced: "Erweitert",
    allowlist: "Zulassungsliste",
    animations: "Animationen",
    app_lock: "App-Sperre",
    auto_archive: "Automatisch archivieren",
    auto_forward: "Automatisch weiterleiten",
    auto_label: "Automatisch beschriften",
    auto_clean: "Automatisch aufräumen",
    auto_logout: "Automatisch abmelden",
    auto_update: "Automatisch aktualisieren",
    badge: "Kennzeichen",
    badge_count: "Kennzeichenzähler",
    block: "Blockieren",
    bug_report: "Fehlerbericht",
    build_info: "Versionsinformationen",
    changelog: "Neuerungen",
    checkup: "Prüfung",
    children: "Kinder",
    code: "Code",
    composing_and_replies: "Verfassen und Antworten",
    configuration: "Konfiguration",
    confirmations: "Bestätigungen",
    connect_apple_mail: "Apple Mail verbinden",
    contact_support: "Support kontaktieren",
    content_protection: "Inhaltsschutz",
    control: "Steuerung",
    create: "Erstellen",
    create_ghost_alias: "Ghost-Alias erstellen",
    credits: "Guthaben",
    crypto: "Krypto",
    custom: "Benutzerdefiniert",
    custom_domain: "Eigene Domain",
    dns_records: "DNS-Einträge",
    danger_zone: "Gefahrenbereich",
    dark_mode: "Dunkler Modus",
    desktop: "Desktop",
    device: "Gerät",
    directories: "Verzeichnisse",
    display: "Anzeige",
    domains: "Domains",
    download: "Herunterladen",
    duration: "Dauer",
    duress_pin: "Notfall-PIN",
    edit: "Bearbeiten",
    email: "E-Mail",
    email_forwarding: "E-Mail-Weiterleitung",
    email_summary: "E-Mail-Zusammenfassung",
    events: "Ereignisse",
    export: "Exportieren",
    external_accounts: "Externe Konten",
    features: "Funktionen",
    format: "Format",
    forward: "Weiterleiten",
    generate: "Erzeugen",
    ghost_aliases: "Ghost-Aliase",
    gmail: "Gmail",
    hardware_keys: "Sicherheitsschlüssel",
    imap: "IMAP",
    invite: "Einladen",
    invoices: "Rechnungen",
    key_rotation: "Schlüsselwechsel",
    keyboard: "Tastatur",
    keyboard_shortcuts: "Tastaturkürzel",
    keys: "Schlüssel",
    language: "Sprache",
    language_and_format: "Sprache und Format",
    layout: "Layout",
    links: "Links",
    logs: "Protokolle",
    manage: "Verwalten",
    members: "Mitglieder",
    motion_and_layout: "Bewegung und Layout",
    navigation_panel: "Navigationsbereich",
    notification_sound: "Benachrichtigungston",
    outlook: "Outlook",
    passkeys: "Passkeys",
    password: "Passwort",
    password_protected_folders: "Passwortgeschützte Ordner",
    payment: "Zahlung",
    payment_method: "Zahlungsmethode",
    performance: "Leistung",
    plan: "Tarif",
    position: "Position",
    profile: "Profil",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Ruhezeiten",
    reading: "Lesen",
    reading_and_conversations: "Lesen und Konversationen",
    reading_pane: "Lesebereich",
    recovery: "Wiederherstellung",
    referral_code: "Empfehlungscode",
    rename_hardware_key: "Sicherheitsschlüssel umbenennen",
    revoke_smtp_token: "SMTP-Token widerrufen",
    revoke_device: "Gerät widerrufen",
    smtp_settings: "SMTP-Einstellungen",
    security: "Sicherheit",
    sending: "Senden",
    session: "Sitzung",
    sessions: "Sitzungen",
    settings: "Einstellungen",
    setup: "Einrichtung",
    sound: "Ton",
    spam: "Spam",
    stats: "Statistiken",
    storage: "Speicher",
    storage_add_on: "Speicher-Add-on",
    subscriptions: "Abonnements",
    support: "Support",
    swipe: "Wischen",
    test: "Test",
    text: "Text",
    theme: "Design",
    threading: "Konversationen",
    tokens: "Token",
    tracking_protection: "Tracking-Schutz",
    translation: "Übersetzung",
    undo_send: "Senden rückgängig machen",
    vacation_reply: "Abwesenheitsnotiz",
    vanguard: "Vanguard",
    vision: "Sehen",
  },
  guard: {
    step_up_title: "Bestätige deine Identität",
    step_up_description:
      "Gib dein Passwort ein, um die Guard-Einstellungen zu ändern.",
    step_up_confirm: "Weiter",
    step_up_use_passkey: "Stattdessen einen Passkey verwenden",
    sign_in_waiting_title: "Diese Anmeldung bestätigen",
    sign_in_waiting_description:
      "Öffne Aster Mail auf einem Gerät, auf dem du bereits angemeldet bist, und bestätige diese Anfrage.",
    sign_in_number_label: "Deine Zahl",
    sign_in_match_number:
      "Wenn dein anderes Gerät danach fragt, gib diese Zahl ein, um zu bestätigen.",
    sign_in_starting: "Anfrage wird gestartet…",
    sign_in_completing:
      "Deine Anmeldung ist bestätigt, und Aster meldet dich jetzt an…",
    sign_in_paused:
      "Es gab zu viele Versuche, deshalb ist die Anfrage pausiert. Sie geht gleich weiter.",
    sign_in_denied: "Diese Anmeldung wurde auf deinem anderen Gerät abgelehnt.",
    sign_in_expired:
      "Melde dich erneut an, um eine neue Anfrage an deine Geräte zu senden.",
    sign_in_error:
      "Aster konnte diese Anfrage nicht abschließen. Melde dich erneut an, um es noch einmal zu versuchen.",
    sign_in_denied_title: "Anmeldung abgelehnt",
    sign_in_expired_title: "Anfrage abgelaufen",
    sign_in_error_title: "Anmeldung nicht abgeschlossen",
    sign_in_use_code: "Stattdessen einen Guard-Code verwenden",
    sign_in_code_label: "Guard-Code",
    sign_in_code_hint:
      "Öffne auf deinem anderen Gerät Einstellungen > Guard, um einen 5-stelligen Code zu sehen.",
    sign_in_code_submit: "Weiter",
    sign_in_code_wrong:
      "Dieser Code hat nicht funktioniert. Prüfe dein anderes Gerät und versuche es erneut.",
    sign_in_use_rescue: "Rettungscode verwenden",
    sign_in_rescue_label: "Rettungscode",
    sign_in_rescue_hint:
      "Gib deinen ganzen Rettungscode ein, alle fünf Gruppen zusammen. Dein Konto öffnet sich nach einer Wartezeit von 72 Stunden, und deine Geräte können das stoppen.",
    sign_in_rescue_submit: "Rettung starten",
    sign_in_rescue_invalid:
      "Dieser Rettungscode hat nicht funktioniert. Prüfe ihn und versuche es erneut.",
    sign_in_rescue_incomplete:
      "Das ist nur ein Teil deines Rettungscodes. Er ist ein einziger Code mit 25 Zeichen, also gib alle fünf Gruppen zusammen ein.",
    sign_in_rescue_not_allowed:
      "Mit dieser Anmeldung kann keine Rettung gestartet werden. Gehe zurück, melde dich mit deinem Passwort an und versuche es erneut.",
    sign_in_rescue_paused:
      "Zu viele Versuche. Warte 15 Minuten und gib deinen Rettungscode dann erneut ein.",
    sign_in_rescue_in_progress:
      "Für dieses Konto läuft bereits eine Rettung. In deinen E-Mails siehst du, wann sie abgeschlossen ist.",
    sign_in_rescue_failed:
      "Die Rettung konnte nicht gestartet werden. Prüfe deine Verbindung und versuche es erneut.",
    sign_in_rescue_only:
      "Keines deiner Geräte kann diese Anmeldung bestätigen. Gib deinen Rettungscode ein, um wieder Zugang zu erhalten.",
    sign_in_code_or_rescue:
      "Keines deiner Geräte kann diese Anmeldung bestätigen. Gib einen Code aus Aster Guard auf einem deiner Geräte ein oder verwende deinen Rettungscode.",
    sign_in_no_approver_title: "Bestätige deine Identität",
    setup_on_phone:
      "Um Aster Guard zu aktivieren, öffne die Aster Mail App auf deinem Smartphone und gehe zu Einstellungen > Aster Guard. Dein Smartphone bestätigt dann neue Anmeldungen.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Um Aster Guard zu aktivieren, öffne die Aster Mail App auf deinem Smartphone und gehe zu Einstellungen > Aster Guard. Hier lässt es sich nicht aktivieren.",
    error_phone_device_required:
      "Um diese Einstellung zu aktivieren, füge zuerst dein Smartphone in der Aster Mail App zu Aster Guard hinzu.",
    error_no_approver:
      "Keines deiner Aster Guard-Geräte kann dies bestätigen. Melde dich ab, melde dich wieder an und verwende deinen Rettungscode.",
    sign_in_no_method:
      "Kein Gerät kann diese Anmeldung bestätigen, und dein Konto hat keinen Rettungscode. Setze dein Passwort mit deinem Wiederherstellungsschlüssel zurück, um wieder Zugang zu erhalten.",
    sign_in_on_hold:
      "Die Anmeldung ist für dieses Konto pausiert, weil mehrere Anfragen unbeantwortet blieben. Versuche es in etwa einer Stunde erneut.",
    sign_in_rescue_started:
      "Rettung gestartet. Du kannst dich nach dem {{date}} anmelden. Bis dahin kann jedes deiner angemeldeten Geräte sie stoppen.",
    sign_in_back: "Zurück zur Anmeldung",
    link_device_needs_approver:
      "Guard ist für dieses Konto aktiviert, daher muss ein Gerät mit Guard neue Geräte bestätigen. Öffne Aster auf einem Gerät, das du mit Guard eingerichtet hast, und versuche es erneut.",
    link_device_keys_changed:
      "Die Geräteschlüssel haben sich während der Verknüpfung geändert. Beginne mit einem neuen Code von vorn.",
    link_device_replace_old:
      "Dieses Gerät ist bereits mit älteren Schlüsseln mit deinem Konto verknüpft. Um es erneut zu verknüpfen, widerrufe zuerst die alte Verknüpfung.",
    link_device_replace_button: "Alte Verknüpfung widerrufen und fortfahren",
    link_device_replace_failed:
      "Die alte Verknüpfung konnte nicht widerrufen werden. Widerrufe sie unter Einstellungen > Datenschutz und Sicherheit > Vertrauenswürdige Geräte und versuche es dann erneut.",
    link_device_replace_held:
      "Aster Guard hält das Entfernen der alten Verknüpfung zum Schutz deines Kontos zurück. Verknüpfe dieses Gerät erneut, wenn die Wartezeit vorbei ist.",
    link_device_not_allowed:
      "Dieses Gerät ist bereits mit älteren Schlüsseln mit deinem Konto verknüpft. Widerrufe es unter Einstellungen > Datenschutz und Sicherheit > Vertrauenswürdige Geräte und verknüpfe es dann erneut.",
    mail_app_activates_at:
      "Dein Konto hat dieses Gerät bestätigt. Es wird am {{date}} aktiviert und meldet sich dann an. Lass Aster geöffnet.",
    mail_app_activation_title: "Warten auf die Aktivierung dieses Geräts",
    approve_title: "Meldest du dich gerade an?",
    approve_description:
      "Ein neues Gerät versucht, sich bei deinem Konto anzumelden. Bestätige es nur, wenn du diese Anmeldung gestartet hast.",
    approve_device_label: "Gerät",
    approve_location_label: "Standort",
    approve_time_label: "Zeit",
    approve_device: "{{browser}} unter {{os}}",
    approve_unknown_device: "Unbekanntes Gerät",
    approve_device_named: "Name: „{{name}}“",
    approve_number_label:
      "Gib die Zahl ein, die auf dem neuen Gerät angezeigt wird",
    approve_confirm: "Bestätigen",
    approve_deny: "Ablehnen",
    approve_wrong_number:
      "Diese Zahl stimmt nicht überein. Prüfe das neue Gerät und versuche es erneut.",
    approve_request_ended:
      "Diese Anmeldeanfrage ist beendet. Starte die Anmeldung auf dem neuen Gerät erneut.",
    approve_number_rejected:
      "Diese Zahl stimmt nicht überein, deshalb hat Guard diese Anmeldung abgelehnt. Starte die Anmeldung auf dem neuen Gerät erneut.",
    approve_unlock_first:
      "Entsperre zuerst Aster auf diesem Gerät, um zu bestätigen.",
    approve_keys_changed:
      "Die Schlüssel des neuen Geräts haben sich geändert, daher kann Aster es nicht bestätigen. Starte auf diesem Gerät eine neue Anmeldung.",
    approve_error:
      "Aster konnte deine Antwort nicht senden. Versuche es erneut.",
    approve_approved: "Neues Gerät bestätigt",
    approve_denied: "Anmeldung abgelehnt",
    push_sign_in:
      "Ein neues Gerät möchte sich bei deinem Konto anmelden. Öffne Aster Mail, um es zu prüfen.",
    push_activity:
      "Dein Konto hat neue Aster Guard-Aktivität. Öffne Aster Mail, um sie zu prüfen.",
    push_ended: "Eine Anmeldeanfrage für dein Konto wurde beendet.",
    switch_account_title: "Anmeldeanfrage für ein anderes Konto",
    switch_account_message:
      "Für {{email}} wartet eine Anmeldeanfrage. Wechsle zu diesem Konto, um sie zu prüfen.",
    switch_account_confirm: "Konto wechseln",
    link_device_step_up_failed:
      "Aster Guard konnte deine Identität für diese Freigabe nicht bestätigen. Versuche es erneut.",
    code_title: "Guard-Code",
    code_description:
      "Wenn ein neues Gerät nach einem Guard-Code fragt, gib diesen Code auf dem Gerät ein. Er ändert sich alle 30 Sekunden.",
    code_copy: "Kopieren",
    code_copied: "Guard-Code kopiert",
    code_unavailable:
      "Dieses Gerät hat keinen Guard-Code. Um hier einen anzuzeigen, bestätige dieses Gerät von einem Gerät, das bereits Aster Guard hat.",
    code_seconds_left: "Ändert sich in {{seconds}} s",
    setup_step_counter: "Schritt {{step}} von 3",
    setup_choose_title: "Wähle deinen Schutz",
    setup_choose_description:
      "Aster Guard fragt ein vertrauenswürdiges Gerät, bevor wichtige Kontoänderungen wirksam werden. Du kannst diese Einstellungen später ändern.",
    setup_new_device_approval: "Neue Geräte bestätigen",
    setup_new_device_approval_description:
      "Ein neues Gerät kann sich erst anmelden, nachdem du es auf einem Gerät bestätigt hast, das du bereits nutzt.",
    setup_approve_mail_apps: "Mail-Apps bestätigen",
    setup_approve_mail_apps_description:
      "Neue Bridge-Verbindungen und SMTP-Token funktionieren erst, nachdem du sie bestätigt hast.",
    setup_hold_changes: "Sensible Änderungen zurückhalten",
    setup_hold_changes_description:
      "Sensible Änderungen warten, bevor sie wirksam werden. So hast du Zeit, Änderungen abzubrechen, die du nicht vorgenommen hast.",
    setup_scope_forwarding: "Weiterleitung und Mail-Regeln",
    setup_scope_recovery_password: "Wiederherstellungsoptionen und Passwort",
    setup_scope_security_export: "Sicherheitseinstellungen und Datenexporte",
    setup_recovery_wait: "Wartezeit für die Kontowiederherstellung hinzufügen",
    setup_recovery_wait_description:
      "Die Kontowiederherstellung wartet 72 Stunden, und deine bestätigten Geräte können sie stoppen.",
    setup_rescue_title: "Rettungscode speichern",
    setup_rescue_description:
      "Wenn du alle bestätigten Geräte verlierst, kannst du mit diesem Code Aster Guard nach einer Wartezeit von 72 Stunden deaktivieren. Bewahre ihn sicher auf, denn Aster kann ihn nicht erneut anzeigen.",
    setup_rescue_copied: "Rettungscode kopiert",
    setup_rescue_file_heading: "Aster Guard-Rettungscode",
    setup_rescue_one_code:
      "Das ist ein einziger Code, nicht fünf einzelne Codes. Wenn du ihn verwendest, gib alle 25 Zeichen ein.",
    setup_rescue_saved: "Ich habe meinen Rettungscode sicher gespeichert",
    setup_rescue_confirm_label:
      "Gib zur Bestätigung, dass du ihn gespeichert hast, die letzten 5 Zeichen deines Rettungscodes ein",
    setup_confirm_title: "Aster Guard aktivieren",
    setup_confirm_description:
      "Bestätige zum Abschluss deine Identität. Dieses Gerät wird dein erstes bestätigtes Gerät.",
    setup_confirm_button: "Aktivieren",
    setup_already_on: "Aster Guard ist für dieses Konto bereits aktiviert.",
    setup_error:
      "Aster Guard konnte nicht aktiviert werden. Versuche es erneut.",
    setup_wrong_credentials:
      "Das Passwort oder der Code ist falsch. Versuche es erneut.",
    setup_code_used:
      "Dieser Code wurde bereits verwendet. Warte auf einen neuen Code und versuche es dann erneut.",
    setup_locked:
      "Zu viele Versuche. Warte ein paar Minuten und versuche es dann erneut.",
    setup_done_title: "Aster Guard ist aktiviert",
    setup_done_description:
      "Wenn du dich auf einem neuen Gerät anmeldest, bestätige es hier oder gib den Guard-Code unten ein.",
    section_title: "Aster Guard",
    section_description:
      "Bestätige neue Geräte und halte sensible Änderungen von einem vertrauenswürdigen Gerät aus zurück.",
    section_set_up: "Einrichten",
    section_off: "Aus",
    section_on: "Ein",
    switches_error:
      "Aster konnte die Guard-Einstellungen nicht ändern. Versuche es erneut.",
    switches_joined: "Dieser Browser kann jetzt Anmeldungen bestätigen.",
    switches_paused_until:
      "Bestätigungsanfragen sind wegen wiederholt abgelehnter Anfragen bis {{time}} pausiert.",
    switches_recovery_wait_pending:
      "Die Wartezeit schützt die Kontowiederherstellung, sobald die Wartefrist abgelaufen ist.",
    switches_no_rescue_code:
      "Dein Konto hat keinen Rettungscode. Ohne ihn kommst du nicht mehr hinein, wenn du alle bestätigenden Geräte verlierst.",
    switches_single_approver:
      "Nur ein Gerät kann Anmeldungen bestätigen. Wenn du es verlierst, brauchst du deinen Rettungscode, um wieder hineinzukommen. Damit du den Zugriff auf dein Konto behältst, füge ein zweites bestätigendes Gerät hinzu und bewahre deinen Rettungscode an einem sicheren Ort auf.",
    rescue_row_title: "Rettungscode",
    rescue_row_body:
      "Erstelle einen neuen Code, wenn du deinen verloren hast oder glaubst, dass jemand anderes ihn gesehen hat.",
    rescue_rotate_button: "Neuen Code erstellen",
    rescue_rotate_title: "Neuen Rettungscode erstellen",
    rescue_rotate_description:
      "Sobald dein neuer Code gilt, funktioniert dein alter Code nicht mehr. Bewahre den neuen Code sicher auf, denn Aster kann ihn nicht erneut anzeigen.",
    rescue_rotate_confirm: "Diesen Code verwenden",
    rescue_rotate_applied: "Dein neuer Rettungscode ist aktiv.",
    rescue_rotate_held: "Dein neuer Rettungscode gilt ab {{time}}.",
    rescue_rotate_error:
      "Der neue Rettungscode konnte nicht erstellt werden. Versuche es erneut.",
    switches_not_an_approver:
      "Dieser Browser kann keine Anmeldungen bestätigen und Guard nicht ändern. Füge ihn als bestätigendes Gerät hinzu, um hier Änderungen vorzunehmen.",
    switches_locked_reason: "Nur ein freigebendes Gerät kann dies ändern.",
    section_info_title: "Über Aster Guard",
    section_info_description:
      "Aster Guard lässt jede neue Anmeldung von einem Gerät bestätigen, dem du bereits vertraust, und hält riskante Änderungen zurück, damit du sie stoppen kannst. Nur ein Gerät, das Anmeldungen bestätigt, kann diese Einstellungen ändern. Wenn die Schalter ausgegraut sind, ist dieser Browser noch kein bestätigendes Gerät. Füge ihn über ein vertrauenswürdiges Gerät hinzu.",
    switches_add_this_browser: "Diesen Browser hinzufügen",
    switches_join_waiting:
      "Gib auf einem Gerät, das bereits Anmeldungen bestätigt, diese Zahl ein:",
    switches_join_failed:
      "Dieser Browser wurde nicht hinzugefügt. Versuche es erneut.",
    switches_turning_off_at: "Wird um {{time}} deaktiviert",
    devices_title: "Bestätigende Geräte",
    devices_this_device: "Dieses Gerät",
    devices_added_at: "Hinzugefügt {{time}}",
    devices_remove: "Entfernen",
    devices_remove_title: "Dieses Gerät entfernen?",
    devices_remove_this_device:
      "Dieses Gerät bestätigt dann keine Anmeldungen mehr und kann die Guard-Einstellungen nicht mehr ändern.",
    devices_remove_held: "Dieses Gerät wird um {{time}} entfernt.",
    devices_remove_error:
      "Aster konnte das Gerät nicht entfernen. Versuche es erneut.",
    devices_removed: "Gerät entfernt",
    held_title: "Wartet auf Bestätigung",
    held_applies_at: "Wirksam {{time}} ({{left}})",
    held_skip: "Jetzt bestätigen",
    held_cancelled: "Die Änderung wurde abgebrochen.",
    held_skipped: "Die Änderung wurde angewendet.",
    held_error:
      "Aster konnte diese Änderung nicht aktualisieren. Versuche es erneut.",
    held_already_ended:
      "Diese Änderung ist bereits beendet, daher gab es nichts abzubrechen.",
    held_stale:
      "Aster konnte diese Änderung nicht anwenden, weil sich dein Konto seit der Anfrage geändert hat.",
    held_toast: "Zurückgehalten bis {{time}}",
    held_toast_confirm:
      "Bestätige diese Änderung auf diesem Gerät, um sie sofort anzuwenden. Sonst wird sie am {{time}} angewendet.",
    held_view: "Ansehen",
    held_kind_forwarding_change: "Änderung der Weiterleitung",
    held_kind_mail_rule_change: "Änderung einer Mail-Regel",
    held_kind_mail_app_activation: "Neue Mail-App",
    held_kind_guard_device_remove: "Entfernen eines bestätigenden Geräts",
    held_kind_recovery_email_change: "Änderung der Wiederherstellungs-E-Mail",
    held_kind_recovery_phone_change: "Änderung der Wiederherstellungsnummer",
    held_kind_password_change: "Passwortänderung",
    held_kind_second_factor_off: "Zwei-Faktor-Authentifizierung deaktiviert",
    held_kind_data_export: "Datenexport",
    held_kind_pgp_export: "PGP-Schlüsselexport",
    held_kind_guard_switches_off: "Guard-Schutz deaktiviert",
    held_kind_account_recovery: "Kontowiederherstellung",
    held_kind_rescue: "Guard-Rettung",
    held_kind_rescue_code_rotation: "Neuer Rettungscode",
    held_kind_unknown: "Kontoänderung",
    not_me: "Das war ich nicht",
    panic_title: "Konto absichern",
    panic_description:
      "Guard meldet alle Sitzungen und Geräte ab, die nicht vor diesem bestätigt wurden, entfernt neuere bestätigende Geräte, bricht zurückgehaltene Änderungen ab und pausiert Anmeldeanfragen für eine Stunde.",
    panic_confirm: "Konto absichern",
    panic_done_title: "Dein Konto ist abgesichert",
    panic_done_info_title: "Was passiert ist",
    panic_done_info_description:
      "Du hast Aster Guard mitgeteilt, dass jemand anderes dein Konto nutzen könnte. Um diese Person auszusperren, hat Guard alle Sitzungen abgemeldet, die nicht vor diesem Gerät bestätigt wurden, später hinzugefügte Bestätiger entfernt und alle zurückgehaltenen Änderungen abgebrochen. Deine E-Mails, Kontakte und Einstellungen bleiben unverändert. Ändere als Nächstes dein Passwort, denn wer eingedrungen ist, kennt es vielleicht.",
    panic_done_description:
      "Guard hat dein Konto gesichert, und das hier hat sich geändert.",
    panic_signed_out_sessions: "Abgemeldete Sitzungen: {{count}}",
    panic_removed_devices: "Entfernte Geräte: {{count}}",
    panic_cancelled_changes: "Abgebrochene Änderungen: {{count}}",
    panic_change_password: "Passwort ändern",
    panic_password_later:
      "Verwende zum Ändern deines Passworts ein Gerät, das seit mindestens 7 Tagen Anmeldungen bestätigt.",
    panic_error: "Aster konnte dein Konto nicht absichern. Versuche es erneut.",
    panic_needs_approver:
      "Öffne dazu Aster Mail auf einem deiner bestätigenden Geräte.",
    recovery_held_title: "Die Wiederherstellung wird zurückgehalten",
    recovery_held_body:
      "Guard hält die Kontowiederherstellung 72 Stunden lang zurück. Dein neues Passwort wird {{time}} wirksam, sofern kein bestätigendes Gerät das stoppt.",
    rescue_waiting_title: "Rettung läuft",
    rescue_applied_title: "Rettung abgeschlossen",
    rescue_applied_body:
      "Aster Guard ist deaktiviert. Melde dich mit deinem Passwort an und richte Guard erneut ein, um dein Konto zu schützen.",
    rescue_sign_in: "Anmelden",
    rescue_stopped_title: "Rettung gestoppt",
    rescue_stopped_body:
      "Ein Gerät, das bei deinem Konto angemeldet ist, hat diese Rettung gestoppt, daher bleibt Aster Guard aktiv.",
    veto_title: "Eine Rettung stoppen",
    veto_working: "Rettung wird gestoppt…",
    veto_done_title: "Rettung gestoppt",
    veto_done_body:
      "Die Rettung ist gestoppt und Aster Guard bleibt aktiviert. Ändere dein Passwort, um dein Konto zu schützen.",
    veto_invalid: "Dieser Link ist abgelaufen oder wurde bereits verwendet.",
    veto_error:
      "Die Rettung konnte nicht gestoppt werden. Versuche es erneut oder melde dich auf einem bestätigten Gerät an, um sie zu stoppen.",
    veto_sign_in: "Zur Anmeldung",
    veto_prompt:
      "Wenn Sie nicht angefordert haben, Aster Guard auszuschalten oder Ihr Konto wiederherzustellen, stoppen Sie die Anfrage jetzt. Aster Guard bleibt aktiv.",
    veto_confirm: "Anfrage stoppen",
    rescue_banner:
      "Jemand hat eine Rettung gestartet, die Aster Guard deaktiviert.",
    rescue_banner_stop: "Rettung stoppen",
    rescue_banner_stopped:
      "Du hast die Rettung gestoppt, und Aster Guard bleibt aktiv. Wenn du sie nicht gestartet hast, ändere sofort dein Passwort.",
    rescue_banner_error:
      "Die Rettung konnte nicht gestoppt werden. Versuche es erneut.",
    criterion_guard: "Bestätigung neuer Geräte mit Aster Guard",
    criterion_guard_turning_off: "Wird deaktiviert",
    approve_request_label: "Details der Anmeldeanfrage",
    approve_expires_in: "Läuft ab in {{time}}",
    approve_expired_chip: "Abgelaufen",
    approve_approved_body:
      "Das neue Gerät kann die Anmeldung jetzt abschließen.",
    approve_denied_body:
      "Das neue Gerät kann sich nicht anmelden. Wenn du dich nicht anmelden wolltest, ändere dein Passwort, um dein Konto zu schützen.",
    approve_unknown_location: "Unbekannter Standort",
    held_empty_title: "Nichts wird zurückgehalten",
    held_empty_body:
      "Wenn Guard eine sensible Änderung zurückhält, erscheint sie hier, damit du sie abbrechen kannst.",
    held_count: "Zurückgehalten: {{count}}",
    held_status_chip: "Zurückgehalten",
    held_urgent_chip: "Erfordert Aufmerksamkeit",
    held_urgent_body:
      "Wenn du das nicht veranlasst hast, brich es jetzt ab und sichere dein Konto.",
    held_progress_label: "Wartezeit",
    setup_hold_scopes_title: "Zurückzuhaltende Änderungen",
    sign_in_waiting_chip: "Warten auf Bestätigung",
    panic_will_sign_out:
      "Meldet alle neueren oder nicht bestätigten Sitzungen ab",
    panic_will_remove_devices:
      "Entfernt Bestätiger, die nach diesem Gerät hinzukamen",
    panic_will_cancel_changes: "Bricht alle zurückgehaltenen Änderungen ab",
    section_protections_count: "{{on}} von {{total}} Schutzfunktionen aktiv",
    section_on_description:
      "Ihre bestätigten Geräte schützen Anmeldungen und sensible Änderungen.",
    intro_title: "Aster Guard",
    intro_lead:
      "Mit Aster Guard bestätigen deine eigenen Geräte jede neue Anmeldung, und riskante Änderungen warten, damit du sie stoppen kannst.",
    intro_approve_title: "Neue Anmeldungen bestätigen",
    intro_approve_body:
      "Gib die Zahl vom neuen Gerät auf einem vertrauenswürdigen Telefon ein.",
    intro_hold_title: "Riskante Änderungen zurückhalten",
    intro_hold_body:
      "Änderungen an Passwort, Wiederherstellung und Weiterleitung warten, bis du sie auf einem vertrauenswürdigen Gerät bestätigst, damit du sie stoppen kannst.",
    intro_rescue_title: "Einen Rettungscode aufbewahren",
    intro_rescue_body:
      "Wenn du alle Geräte verlierst, bringt dich dein Rettungscode zurück ins Konto, und niemand bei Aster kann Guard für dich ausschalten.",
    intro_note:
      "Aster Guard ist in jedem Tarif kostenlos, und die Einrichtung dauert etwa eine Minute.",
    intro_start: "Aster Guard einrichten",
    intro_not_now: "Nicht jetzt",
    section_header_on: "Aster Guard ist an",
    section_header_off: "Aster Guard ist aus",
    section_header_on_description:
      "Neue Anmeldungen brauchen die Bestätigung eines deiner Geräte.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Schutzfunktionen",
    section_off_description:
      "Aster Guard ist aus. Richten Sie es ein, um neue Geräte von einem vertrauenswürdigen Gerät aus zu bestätigen.",
    setup_scope_forwarding_description:
      "Neue Weiterleitungsadressen und Änderungen an E-Mail-Regeln warten, bevor sie gelten.",
    setup_scope_recovery_password_description:
      "Passwortänderungen und neue Wiederherstellungs-E-Mails oder Telefonnummern warten, bevor sie gelten.",
    setup_scope_security_export_description:
      "Das Deaktivieren der Zwei-Faktor-Authentifizierung und der Export Ihrer Daten oder Schlüssel warten, bevor sie gelten.",
    panic_sessions_label: "Sitzungen abgemeldet",
    panic_sessions_label_one: "Sitzung abgemeldet",
    panic_sessions_label_other: "Sitzungen abgemeldet",
    panic_devices_label: "Geräte entfernt",
    panic_devices_label_one: "Gerät entfernt",
    panic_devices_label_other: "Geräte entfernt",
    panic_changes_label: "Änderungen abgebrochen",
    panic_changes_label_one: "Änderung abgebrochen",
    panic_changes_label_other: "Änderungen abgebrochen",
    error_paused:
      "Aster Guard hat diese Anfrage nach zu vielen Versuchen pausiert. Du kannst es um {{time}} erneut versuchen.",
    error_paused_soon:
      "Aster Guard hat diese Anfrage nach zu vielen Versuchen pausiert. Versuche es gleich erneut.",
    error_too_many:
      "Für dieses Konto gibt es gerade zu viele Anmeldeanfragen. Du kannst es um {{time}} erneut versuchen.",
    error_too_many_soon:
      "Für dieses Konto gibt es gerade zu viele Anfragen. Warte einen Moment und versuche es dann erneut.",
    error_request_gone:
      "Diese Anfrage ist abgelaufen oder wurde bereits auf einem anderen Gerät beantwortet.",
    error_device_required:
      "Das kann nur ein bestätigtes Gerät. Verwende ein Gerät, das du für Aster Guard bestätigt hast.",
    error_not_allowed:
      "Dieses Gerät kann das nicht tun. Verwende ein anderes bestätigtes Gerät.",
    error_disabled:
      "Aster Guard ist für dieses Konto deaktiviert, daher gibt es nichts zu bestätigen.",
    error_request_conflict:
      "Ein anderes Gerät hat diese Anfrage gleichzeitig geändert. Lade die Seite neu und versuche es erneut.",
    error_last_device:
      "Dies ist das einzige für Aster Guard bestätigte Gerät, daher kannst du es weder entfernen noch abmelden. Bestätige zuerst ein anderes Gerät oder deaktiviere Aster Guard.",
    error_backup_device_required:
      "Um Aster Guard zu aktivieren, melde dich zuerst auf einem zweiten Gerät bei Aster an, zum Beispiel auf deinem Smartphone oder einem anderen Computer.",
    step_phone_title: "Mit dem Smartphone aktivieren",
    step_phone_body:
      "Öffne Aster Mail und gehe zu Einstellungen > Aster Guard.",
    step_device_title: "Zweites Gerät hinzufügen",
    step_device_body:
      "Melde dich auf einem anderen Smartphone oder Computer an, damit du ein Ersatzgerät hast.",
    error_device_pending: "Dieses Gerät kann ab {{time}} Anfragen bestätigen.",
    error_device_pending_soon:
      "Dieses Gerät ist noch nicht bestätigt. In wenigen Minuten kann es Anfragen bestätigen.",
    error_held:
      "Aster Guard hält diese Änderung zum Schutz deines Kontos zurück. Sie gilt ab {{time}}, sofern du sie nicht abbrichst.",
    error_held_soon:
      "Aster Guard hält diese Änderung zum Schutz deines Kontos zurück. Sie gilt bald, sofern du sie nicht abbrichst.",
    error_upgrade:
      "Diese Version von Aster Mail ist veraltet. Aktualisiere die App und versuche es dann erneut.",
    error_action_invalid:
      "Aster Guard konnte die Signatur dieses Geräts nicht prüfen. Lade die Seite neu und versuche es erneut.",
    error_step_up: "Bestätige deine Identität erneut, um fortzufahren.",
    step_up_password_wrong: "Das Passwort ist falsch.",
    step_up_password_wrong_held:
      "Das Passwort ist falsch. Solange eine Passwortänderung zurückgehalten wird, gib dein aktuelles Passwort ein, nicht das neue.",
    step_up_code_wrong:
      "Der Authentifizierungscode ist falsch. Gib den aktuellen Code aus deiner Authentifizierungs-App ein.",
    step_up_code_required:
      "Gib den 6-stelligen Code aus deiner Authentifizierungs-App ein.",
    step_up_key_failed:
      "Dein Sicherheitsschlüssel konnte nicht überprüft werden. Versuche es erneut.",
    step_up_attempts_left:
      "Du hast noch {{count}} Versuche, bevor dein Konto für 15 Minuten gesperrt wird.",
    step_up_attempts_left_one:
      "Du hast noch 1 Versuch, bevor dein Konto für 15 Minuten gesperrt wird.",
    step_up_attempts_left_other:
      "Du hast noch {{count}} Versuche, bevor dein Konto für 15 Minuten gesperrt wird.",
    step_up_locked:
      "Zu viele falsche Versuche, daher ist dein Konto gesperrt. Du kannst es um {{time}} erneut versuchen.",
    step_up_locked_soon:
      "Zu viele falsche Versuche. Warte einen Moment und versuche es dann erneut.",
    step_up_description_password_held:
      "Eine Passwortänderung wird zurückgehalten. Gib zur Bestätigung dein aktuelles Passwort ein, nicht das neue. Wenn du eine Authentifizierungs-App verwendest, gib auch deren Code ein.",
    error_device_keys:
      "Die Aster Guard-Schlüssel dieses Geräts sind ungültig. Entferne das Gerät aus Aster Guard und füge es dann erneut hinzu.",
    error_device_unknown:
      "Aster Guard erkennt dieses Gerät nicht. Füge es in den Aster Guard-Einstellungen erneut hinzu.",
    error_veto_invalid:
      "Du kannst diese Rettung nicht mehr stoppen, weil sie bereits abgeschlossen oder gestoppt wurde.",
    error_offline:
      "Du bist offline. Prüfe deine Verbindung und versuche es erneut.",
    sign_in_where_to_approve:
      "Die Anfrage erscheint in Aster Mail auf deinen bestätigten Geräten, zum Beispiel auf deinem Smartphone. Öffne dort Aster Mail, um sie zu bestätigen.",
    sign_in_paused_until:
      "Es gab zu viele Versuche, daher ist diese Anfrage bis {{time}} pausiert.",
    sign_in_again: "Erneut anmelden",
    sign_in_on_hold_title: "Anmeldung pausiert",
    sign_in_on_hold_until:
      "Die Anmeldung ist für dieses Konto pausiert, weil mehrere Anfragen unbeantwortet blieben. Du kannst es um {{time}} erneut versuchen.",
    switches_join_denied:
      "Dein anderes Gerät hat die Anfrage zum Hinzufügen dieses Browsers abgelehnt.",
    switches_join_expired:
      "Die Anfrage zum Hinzufügen dieses Browsers ist abgelaufen. Versuche es erneut und bestätige sie auf deinem anderen Gerät.",
    setup_who_for:
      "Aster Guard ist für Konten mit hohem Risiko gedacht. Nach der Einrichtung muss jede neue Anmeldung von einem bestätigten Gerät genehmigt werden, und das Deaktivieren von Aster Guard dauert 24 Stunden.",
    setup_only_device_warning:
      "Dieser Browser wird dein einziges bestätigtes Gerät. Wenn du keinen Zugriff mehr darauf hast, brauchst du deinen Rettungscode, um dich anzumelden.",
    setup_carry_device_tip:
      "Bestätige nach der Einrichtung ein Gerät, das du immer dabeihast, zum Beispiel dein Smartphone.",
    intro_hold_timing_body:
      "Passwort- und Sicherheitsänderungen warten 24 Stunden, Weiterleitungen und E-Mail-Regeln 1 Stunde und Wiederherstellungsänderungen 72 Stunden, damit du sie stoppen kannst.",
    setup_progress_keys:
      "Schritt 1 von 3: Schlüssel für dieses Gerät werden erstellt",
    setup_progress_server:
      "Schritt 2 von 3: Aster Guard wird für dein Konto aktiviert",
    setup_progress_device:
      "Schritt 3 von 3: Dieses Gerät wird als bestätigt gespeichert",
    setup_retry: "Erneut versuchen",
  },
  settings_keywords: {
    date_headers:
      "datum, überschriften, gruppieren, abschnitte, heute, gestern, woche, monat, älter, einklappen, absender, von",
    theme_dark: "Dunkel, dunkler Modus, Dark Mode, Nachtmodus, Design",
    theme_light: "Hell, heller Modus, Light Mode, Design",
    theme_system: "System, Systemdesign, automatisches Design, wie Gerät",
    theme_sync_across_devices:
      "Design synchronisieren, Design pro Gerät, Gerätedesign, getrenntes Design",
    hide_scrollbars:
      "Bildlaufleisten, Scrollbalken, Bildlaufleisten ausblenden, Scrollen",
    custom_theme_colors_title:
      "Designfarben, Farbschema, Lila, Grün, Rosa, Orange, Petrol, Indigo, Bernstein, Cyan, Schiefer, Aster Blau, Blau, Limette, Fuchsia, Magenta, Smaragd, Pink, Schwarz, Dunkel, OLED, Akzentfarbe",
    custom_theme_title:
      "eigenes Design, eigene Farbe, Farbpalette, Grundfarbe, eigene Palette, Starplan, Premium Design",
    fonts_title: "Schriftarten, Schrift, Typografie, Lesbarkeit",
    fill_all_icons: "ausgefüllte Symbole, Symbolstil, Icons",
    font_choice_title:
      "Schriftart, Schrift ändern, Schriftfamilie, Typografie, Starplan",
    writing_font_title: "Schreibschriftart, Editor, Verfassen",
    email_font_choice_title:
      "E-Mail-Schriftart, Monospace, Festbreitenschrift, Nachrichtenschrift, Leseschrift, Courier",
    density: "Dichte, Layoutdichte, kompakt, komfortabel, gemütlich",
    settings_search_language: "Sprache, Gebietsschema, Region",
    date_format: "Datumsformat, TT.MM.JJJJ, MM/TT/JJJJ, Datumsanzeige",
    time_format: "Zeitformat, 12 Stunden, 24 Stunden, Uhr, Uhrzeit",
    time_zone: "Zeitzone, UTC, Region, Ortszeit",
    alias_display_name_label:
      "Anzeigename, Namen ändern, Benutzername, Profilbild, Avatar, Foto ändern",
    common_recovery_email_label:
      "Wiederherstellungs-E-Mail, Ersatz-E-Mail, E-Mail zum Zurücksetzen, Passwort vergessen",
    session_timeout:
      "Sitzungs-Timeout, automatisch abmelden, Auto-Logout, Inaktivität, Zeitüberschreitung",
    timeout_duration:
      "Sitzungsdauer, abmelden nach, Leerlaufzeit, Inaktivitätsdauer",
    key_rotation_interval:
      "Schlüssel automatisch rotieren, Rotationsplan, Schlüsselalter, Rotationsintervall",
    key_history_limit:
      "alte Schlüssel, frühere Schlüssel behalten, Schlüsselarchiv, Anzahl der Schlüssel",
    common_delete_account:
      "Konto löschen, Konto schließen, Konto entfernen, Account löschen",
    font_size: "Textgröße, Schriftgröße, größerer Text, Zoom",
    reduce_motion: "Bewegung reduzieren, Animationen, Übergänge",
    high_contrast: "Hoher Kontrast, Kontrast, Sichtbarkeit, Barrierefreiheit",
    common_change_password_label:
      "Passwort ändern, Passwort zurücksetzen, Passwort aktualisieren, Kennwort ändern",
    criterion_two_factor:
      "Zwei-Faktor-Authentifizierung, 2FA, TOTP, Authenticator-App, OTP, Google Authenticator, zweiter Faktor",
    settings_search_passkeys:
      "Passkeys, FIDO, WebAuthn, biometrisch, Face ID, Touch ID, Fingerabdruck, Hardware-Sicherheitsschlüssel, YubiKey, FIDO2, Sicherheitsschlüssel, USB-Schlüssel, Passkey umbenennen",
    backup_codes:
      "Backup-Codes, Wiederherstellungscodes, Einmalcodes, Ersatzcodes",
    settings_search_account_recovery:
      "Kontowiederherstellung, Konto wiederherstellen, Passwort vergessen, Wiederherstellungsmethoden",
    feature_recovery_codes:
      "Wiederherstellungscodes, Codes neu erzeugen, Backup-Codes, Wiederherstellungsphrase, Einmalcodes",
    settings_search_active_sessions:
      "Aktive Sitzungen, alle Geräte abmelden, überall abmelden, Anmeldeverlauf",
    link_device:
      "Gerät hinzufügen, Gerät koppeln, auf anderem Gerät anmelden, Gerätecode",
    account_security_review_cta:
      "Sicherheit prüfen, Sicherheitscheck, Schutzbewertung, Kontoschutz",
    export_public_key_label:
      "Öffentlichen Schlüssel exportieren, öffentlichen Schlüssel herunterladen, öffentlichen Schlüssel teilen, Schlüsselalgorithmus, ECC, Curve25519, RSA",
    export_private_key_label:
      "Privaten Schlüssel exportieren, privaten Schlüssel herunterladen, privaten Schlüssel sichern, Schlüssel importieren, Schlüssel hochladen, Schlüssel wiederherstellen",
    rotate_keys_now:
      "Schlüssel jetzt rotieren, Verschlüsselungsschlüssel wechseln, Schlüsselrotation, neuer Schlüssel, Schlüssel neu erzeugen",
    feature_recovery_codes_encryption:
      "Wiederherstellungscodes, Codes neu erzeugen, Backup-Codes",
    storage_format_title: "Speicherformat, IPFS, dezentral, dezentralisiert",
    attach_public_key_title:
      "öffentlichen Schlüssel anhängen, Schlüssel teilen, PGP-Schlüsseldatei, asc",
    obscure_subject_title:
      "Betreff verbergen, verschlüsselter Betreff, geschützte Header, Betreff ausblenden",
    trusted_devices: "Vertrauenswürdige Geräte, gemerkte Geräte, Geräteliste",
    trusted_devices_revoke:
      "Widerrufen, Gerät widerrufen, Gerät entfernen, Vertrauen entziehen",
    sign_out_all_other:
      "Alle anderen Sitzungen abmelden, Gerät abmelden, andere Geräte abmelden, überall abmelden",
    create_alias:
      "Alias erstellen, neuer Alias, Alias hinzufügen, maskierte E-Mail",
    settings_search_custom_domain:
      "Eigene Domain, Domain hinzufügen, Domain einrichten, benutzerdefinierte Domain",
    domain_purchase_banner_cta:
      "Domain kaufen, Domain registrieren, Domain suchen, neue Domain",
    verify_all_records:
      "Alle Einträge prüfen, Domain verifizieren, Domainverifizierung, DNS einrichten",
    settings_search_dns_records: "DNS-Einträge, MX-Eintrag, DKIM, SPF, DMARC",
    common_delete_alias: "Alias löschen, Alias entfernen, Alias deaktivieren",
    current_plan: "Aktueller Tarif, Tarif, Abo, Abonnement, Stufe",
    manage_plan:
      "Tarif verwalten, Tarif upgraden, Upgrade, Tarif wechseln, Pro, Star, Supernova",
    cancel_subscription:
      "Abo kündigen, kündigen, Abonnement beenden, Downgrade",
    settings_search_payment_method:
      "Zahlungsmethode, Kreditkarte, Karte hinzufügen, Karte aktualisieren",
    billing_history: "Rechnungsverlauf, Rechnungen, Belege, frühere Zahlungen",
    settings_search_storage_add_on:
      "Speicher-Add-on, Speicher kaufen, zusätzlicher Speicher, mehr Platz",
    your_referral_link:
      "Empfehlungslink, Empfehlungscode, Einladungscode, Code teilen",
    copy_link: "Link kopieren, Freund einladen, weiterempfehlen, teilen",
    gmail_import:
      "Gmail, aus Gmail importieren, Google-Import, von Gmail umziehen",
    outlook_import:
      "Outlook, aus Outlook importieren, Microsoft-Import, von Outlook umziehen",
    manual_import:
      "Manueller Import, aus IMAP importieren, IMAP-Import, POP3-Import, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, Bridge herunterladen, Installationsprogramm, Desktop-Bridge, Thunderbird, Apple Mail, Mac Mail",
    bridge_cli_name:
      "Befehlszeile, Kommandozeile, CLI, Terminal, headless, SSH, Server, aster-bridge",
    smtp_tokens:
      "SMTP-Einstellungen, SMTP-Server, SMTP-Port, ausgehende Mail, IMAP-Einstellungen, IMAP-Server, IMAP-Port, eingehende Mail, POP3, JMAP",
    settings_search_connect_apple_mail:
      "Apple Mail verbinden, Apple Mail einrichten, Mac Mail",
    common_push_notifications:
      "Push-Benachrichtigungen, Benachrichtigungen aktivieren, Benachrichtigungen deaktivieren",
    ext_v2_notify_sources_title:
      "Benachrichtigungsquellen, externe Konten, verbundene Konten, Kontobenachrichtigungen",
    notification_sound:
      "Benachrichtigungston, Ton bei neuer Mail, Audio, Signalton, Ton abspielen, stummschalten",
    iconic_sounds:
      "Aster-Töne, Soundeffekte, Audio, Signalton, Sendeton, Senden rückgängig",
    badge_count_setting:
      "Ungelesen-Badge, Kennzeichen, App-Symbol-Badge, Anzahl ungelesen, Zähler",
    toast_position:
      "Benachrichtigungsposition, Popup-Position, oben rechts, unten rechts, oben links, unten links",
    add_signature: "Signatur hinzufügen, neue Signatur, Signatur erstellen",
    signature_mode:
      "Signaturmodus, Signatur bearbeiten, HTML-Signatur, Rich Text, Nur-Text-Signatur, automatisch, manuell",
    create_template: "Vorlage erstellen, neue Vorlage, Vorlage hinzufügen",
    email_templates_title:
      "E-Mail-Vorlagen, Vorlagen verwalten, Vorlage bearbeiten, Vorlage löschen",
    settings_search_reading_pane:
      "Lesebereich, Vorschaubereich, geteilte Ansicht",
    settings_view_mode:
      "Einstellungsansicht, Einstellungen als Popup, Einstellungen Vollbild, Einstellungsfenster, Einstellungen öffnen",
    feature_undo_send:
      "Senden rückgängig, Senden zurücknehmen, E-Mail zurückrufen",
    family_filters_action_mark_read:
      "Als gelesen markieren, gelesen, ungelesen",
    auto_advance:
      "Nach Archivieren oder Löschen, automatisch weiter, nächste E-Mail, nächste öffnen, automatisch öffnen",
    swipe_actions: "Wischaktionen, Wischgeste, wischen",
    alias_pref_unsubscribe_block_contact:
      "Absender blockieren, Sperrliste, Absender sperren",
    settings_search_allowlist:
      "Zulassungsliste, Whitelist, sichere Absender, vertrauenswürdige Absender",
    mail_rules_create_rule:
      "Regel erstellen, Regel hinzufügen, neuer Filter, Filter erstellen, Filter, E-Mail-Filter, Mails organisieren",
    settings_search_auto_label:
      "Automatisches Label, Auto-Label, E-Mail taggen, automatisch beschriften",
    settings_search_auto_archive:
      "Automatisch archivieren, Auto-Archiv, automatische Archivierung",
    mail_move_to_folder: "In Ordner verschieben, Ordner, organisieren",
    smtp_token_generate:
      "Token erzeugen, SMTP-Token, SMTP-Passwort, App-Passwort, Token erstellen, Token widerrufen, Token löschen",
    your_feedback:
      "Feedback senden, Rückmeldung, Fehler melden, Fehlerbericht, Funktionswunsch, Funktion vorschlagen",
    other_ways_to_reach:
      "Support kontaktieren, Hilfe erhalten, Support-Ticket, Kontakt",
    developer_mode: "Entwicklermodus, Dev-Modus, Debug-Modus",
    network: "Netzwerk, Anfrageprotokolle, API-Logs, Verbindung",
    updates_check_now: "Nach Updates suchen, jetzt aktualisieren, neue Version",
    settings_search_auto_update:
      "Automatische Updates, automatisch aktualisieren, Auto-Update",
    updates_release_notes:
      "Versionshinweise, Änderungsprotokoll, Changelog, Neuigkeiten",
    storage_member_allocation_title:
      "Familienspeicher, Speicher zuteilen, Speicher pro Mitglied",
    family_invite_member:
      "Mitglied einladen, Familienmitglied einladen, Mitglied hinzufügen",
    fam_org_tab_members:
      "Mitglieder, Familienmitglieder verwalten, Familienmitglieder",
    fam_kids_tab: "Kinder, Kinderkonten, Kinderkonto",
    email_view_mode:
      "E-Mail-Ansicht, Popup, geteilte Ansicht, ganze Seite, E-Mail öffnen, Leselayout",
    close_popup_on_outside_click:
      "Popup durch Klick außerhalb schließen, außerhalb klicken, Popup schließen, ausblenden",
    open_popup_maximized: "Popup, Vollbild, maximieren, groß öffnen",
    compose_window_mode:
      "Verfassen-Fenster, schwebendes Popup, Vollbild verfassen, minimiert verfassen, Layout beim Schreiben",
    reduce_transparency:
      "Transparenz reduzieren, Transparenz, Unschärfe, deckend",
    underline_links: "Links unterstreichen, Links, unterstreichen",
    dyslexia_friendly_font:
      "Legasthenie-freundliche Schrift, Legasthenie, Dyslexie, OpenDyslexic, gut lesbare Schrift",
    text_spacing: "Textabstand, Buchstabenabstand, Zeilenhöhe, Abstand",
    compact_mode: "Kompaktmodus, Dichte, Abstand, mehr Inhalt",
    common_enable_shortcuts:
      "Tastenkürzel aktivieren, Tastaturkürzel, Hotkeys, Tastenbelegung, Tastaturnavigation, Screenreader, Barrierefreiheit",
    common_keyboard_shortcuts:
      "Tastenkürzel, Liste der Tastenkürzel, Hotkey-Liste, alle Kürzel anzeigen",
    low_network_mode_label:
      "Modus für schwaches Netz, Netzwerk, Leistung, langsame Verbindung, getaktet, Datensparmodus, Nur-Text, Bandbreite, offline",
    primary_address_label: "Hauptadresse, primäre Adresse, E-Mail-Adresse",
    change_address: "Adresse ändern, umbenennen, neue Adresse, E-Mail ändern",
    common_inactivity_window:
      "Inaktivitätszeitraum, automatisch abmelden, Sitzungs-Timeout, Inaktivität",
    common_reset_all_settings:
      "Alle Einstellungen zurücksetzen, Standardwerte, Standard wiederherstellen, Werkseinstellungen",
    settings_search_quiet_hours:
      "Ruhezeiten, Nicht stören, DND, Stille, Zeitplan, stumme Stunden",
    toast_duration:
      "Benachrichtigungsdauer, Popup-Dauer, Anzeigedauer, wie lange",
    notification_content:
      "Datenschutz, Absender ausblenden, Betreff ausblenden, Benachrichtigungsvorschau, Sperrbildschirm, Inhalt",
    new_emails:
      "Neue E-Mails, bei neuer Mail benachrichtigen, Hinweis bei eingehender Mail",
    replies: "Antworten, Benachrichtigung bei Antworten",
    send_test_notification:
      "Testbenachrichtigung senden, Testbenachrichtigung, Benachrichtigung testen",
    muted_categories:
      "Stummgeschaltete Kategorien, Kategorie stummschalten, Angebote, Newsletter, Soziale Netzwerke, Benachrichtigungen, Käufe, Diskussionen, Finanzen, Reisen, Shopping, Werbung, Updates",
    translate_incoming:
      "Eingehende Mails übersetzen, Übersetzung, übersetzen, Sprache, Bergamot",
    translate_my_languages:
      "Sprachen die du liest, bekannte Sprachen, nicht übersetzen",
    translate_never_languages:
      "Nie übersetzen, Übersetzung überspringen, Sprache ausschließen",
    translation_packs:
      "Heruntergeladene Sprachpakete, Sprachpaket, herunterladen, Speicher, offline, Modelle entfernen",
    conversation_grouping:
      "Konversationen gruppieren, Thread, Threadansicht, E-Mails gruppieren, nach Thread gruppieren, Konversationsansicht",
    conversation_order:
      "Reihenfolge der Konversation, älteste zuerst, neueste zuerst, Thread-Reihenfolge",
    thread_count_position:
      "Position der Thread-Anzahl, Thread-Zähler, Badge-Position",
    reading_pane_position:
      "Position des Lesebereichs, Vorschaubereich, rechts, unten, ausgeblendet",
    force_dark_mode_emails:
      "Dunkelmodus für E-Mails erzwingen, dunkle E-Mails, E-Mail invertieren, Dark Mode E-Mail",
    sidebar_width: "Seitenleistenbreite, Größe der Seitenleiste, Panelbreite",
    minimize_sidebar:
      "Seitenleiste minimieren, Seitenleiste einklappen, Seitenleiste ausblenden",
    show_reply_buttons:
      "Antworten-Schaltfläche, Weiterleiten-Schaltfläche, Antworten ausblenden, weniger Unordnung",
    show_inbox_footer:
      "Fußzeile, Speicherleiste, Fußzeile ausblenden, untere Leiste",
    show_side_panel:
      "Seitenbereich anzeigen, Kontaktleiste, Seitenbereich, Seitenbereich deaktivieren",
    reset_sidebar_layout:
      "Seitenleiste zurücksetzen, Standard-Seitenleiste, Seitenleiste wiederherstellen",
    sidebar_layout:
      "Seitenleisten-Layout, Seitenleiste neu anordnen, Ordner ausblenden, Labels ausblenden, Aliase ausblenden, Reihenfolge der Seitenleiste, linkes Panel",
    default_reply: "Standardantwort, allen antworten, Absender antworten",
    auto_save_recipients_to_contacts:
      "Empfänger automatisch speichern, Kontakte automatisch speichern, letzte Empfänger, Adressbuch",
    reactions_enabled: "Reaktionen, Emoji-Reaktionen, Daumen hoch",
    emoji_skin_tone:
      "Emoji-Hautton, Emoji, Hautton, Hautfarbe, Reaktionen, Hand",
    purge_locked_folder_on_delete:
      "Inhalt geschützter Ordner löschen, Ordner leeren, Mails vernichten, geschützten Ordner löschen, endgültig löschen",
    protected_folders:
      "Geschützte Ordner, Ordnerpasswort, Ordner sperren, Ordnersperre, entsperren",
    folder_lock_mode:
      "Ordnersperrmodus, beim Verlassen sperren, für Sitzung entsperrt",
    cancellation_period:
      "Widerrufsfrist, Verzögerung für Rückgängig, Rückgängig-Zeitfenster, Sekunden, Sendeverzögerung, verzögert senden, geplantes Senden",
    confirm_delete:
      "Löschen bestätigen, Löschbestätigung, vor dem Löschen fragen",
    confirm_permanent_delete:
      "endgültiges Löschen bestätigen, vor dem endgültigen Löschen fragen",
    confirm_archive:
      "Archivieren bestätigen, Archivbestätigung, vor dem Archivieren fragen",
    confirm_spam: "Spam bestätigen, Spam-Bestätigung, vor Spam fragen",
    spam_filter_enabled:
      "Spamfilter aktivieren, Spamfilter, Junk-Filter, Junk-Mail, Spam-Einstellungen, Spam-Empfindlichkeit, niedrig mittel hoch",
    tracking_protection_enabled:
      "Tracking-Schutz aktivieren, Tracker blockieren, Datenschutz",
    block_spy_pixels:
      "Spionagepixel blockieren, Tracking-Pixel, Spy-Pixel, 1x1-Pixel, Öffnungstracking",
    block_tracking_links:
      "Tracking-Links bereinigen, UTM, Link-Tracking, Parameter entfernen",
    remote_image_loading:
      "Externe Bilder laden, externe Bilder blockieren, Bilder laden, Remote-Bilder, vor dem Laden fragen",
    block_remote_fonts_label:
      "Externe Schriftarten blockieren, externe Schriften, Webfonts",
    block_remote_css_label:
      "Externes CSS blockieren, externe Stylesheets, externe Stile",
    image_cache_label: "Bildcache, gespeicherte Bilder, Bilder behalten",
    image_prefetch_label:
      "Bilder vorab laden, Bilder beim Empfang laden, Lesebestätigung, Öffnungs-Tracking",
    image_cache_clear_label: "Gespeicherte Bilder löschen, Bildcache leeren",
    strip_exif_on_compose_label:
      "Bildmetadaten entfernen, EXIF, Metadaten entfernen, Bild-Datenschutz",
    send_error_reports_label:
      "Fehlerberichte senden, Telemetrie, Diagnose, Absturzberichte",
    prefer_plain_text_label:
      "Nur-Text bevorzugen, Textversion, Textalternative, Multipart",
    html_rendering_mode_label:
      "HTML-Darstellung blockieren, nur Text, HTML deaktivieren",
    settings_search_app_lock: "App-Sperre, PIN-Sperre, App sperren, PIN-Code",
    settings_search_duress_pin:
      "Notfall-PIN, Panik-PIN, falsche PIN, Zwang, Nötigung",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, erweiterter Schutz, Lockdown, Sperrmodus",
    info_login_alerts_title:
      "Anmeldewarnungen, Benachrichtigung bei neuer Anmeldung, Anmeldehinweise",
    external_link_warnings:
      "Warnungen bei externen Links, Link-Warnung, verdächtige Links, Links bestätigen",
    unsubscribe_confirm:
      "abmelden, Abmeldung bestätigen, Newsletter, Mailinglisten",
    settings_search_vacation_reply:
      "Abwesenheitsnotiz, automatische Antwort, Autoresponder, Urlaubsantwort, nicht im Büro",
    auto_forward_tab_label:
      "Automatische Weiterleitung, Weiterleitung, E-Mail weiterleiten, alle Mails weiterleiten, Mails umleiten",
    settings_search_external_accounts:
      "Externe Konten, verbundene Konten, Gmail-Synchronisierung, Mails abrufen, anderes Postfach",
    export_title:
      "E-Mails exportieren, Mails herunterladen, E-Mails sichern, mbox, eml, Kontakte exportieren, Abo-Verwaltung, abmelden, Newsletter, Mailinglisten",
    folder_retention_add:
      "Automatische Bereinigung hinzufügen, Ordner automatisch bereinigen, Aufbewahrung, automatisch löschen, alte E-Mails löschen, älter als",
    inbox_categories:
      "Posteingangskategorien, Tabs, Kategorie-Tabs, Posteingang sortieren, Allgemein, Angebote, Newsletter, Soziale Netzwerke, Benachrichtigungen, Käufe, Diskussionen, Finanzen, Reisen, Shopping, Werbung",
    learn_from_category_moves:
      "lernen, gelernte Absender, Kategorie merken, automatisch sortieren, Absenderkategorie, vergessen, gelernte Absender löschen, gelernte Kategorien zurücksetzen",
    custom_categories_title:
      "Eigene Kategorien, Kategorie hinzufügen, neue Kategorie, eigener Tab",
    settings_search_ghost_aliases:
      "Ghost-Aliase, Ghost-Modus, ablaufender Alias, temporäre E-Mail, Wegwerfadresse, anonyme Adresse, maskierte E-Mail, E-Mail verbergen, Einweg-E-Mail",
    ghost_aliases_compose_cta:
      "Mit Ghost-Modus verfassen, Ghost verfassen, anonym senden",
    settings_search_directories:
      "Verzeichnisse, Verzeichnisschlüssel, Aliase automatisch erstellen, Wildcard-Alias, Catch-all-Verzeichnis",
    catch_all_label:
      "Catch-all, Sammeladresse, Catch-all-Adresse, Platzhalter, beliebige Adresse",
    settings_search_credits:
      "Guthaben, Guthabenstand, aufladen, Empfehlungsguthaben, Transaktionen, Guthaben für Verlängerung",
    settings_search_build_info:
      "Build-Info, Version, Release, Build-Nummer, Umgebung, Plattform",
    crypto_status:
      "Kryptografischer Status, Tresor, Fingerabdruck, Schlüsselalter, WKD, Keyserver, KDF",
    email_statistics:
      "E-Mail-Statistik, E-Mails gesamt, belegter Speicher, Anzahl ungelesen",
    service_worker: "Service Worker, SW, Cache, PWA, offline",
    vision: "Sehen, Sichtbarkeit, Kontrast, Sehkraft, Sehschwäche",
    reading: "Lesen, Lesbarkeit, Text, Lesekomfort",
    motion_layout: "Bewegung und Layout, Animation, Bewegung, Layout, Dichte",
    low_network_mode_section_title:
      "Leistung, Geschwindigkeit, langsam, schnell, Daten",
    display_name:
      "Anzeigename, Name, vollständiger Name, dein Name, Absendername, Profil",
    badges_show_on_profile: "Im Profil anzeigen, Abzeichen, Badge, Profil",
    badges_show_in_signature:
      "In Signatur anzeigen, Abzeichen, Badge, Signatur",
    badges_active_badge:
      "Aktives Abzeichen, Badge, Auszeichnung, Abzeichen wählen",
    common_recovery_email:
      "Wiederherstellungs-E-Mail-Adresse, Wiederherstellungs-E-Mail, Ersatz-E-Mail, Passwort vergessen",
    recovery_email_reminder:
      "Erinnerung Wiederherstellungs-E-Mail, Wiederherstellungserinnerung, Erinnerung ausblenden, nicht mehr anzeigen",
    auth_profile_color: "Profilfarbe, Avatarfarbe, Farbe der Initialen",
    alias_delivery_folder:
      "Zustellen an, Ordner, Ziel, Alias-Mails weiterleiten",
    alias_delivery_label: "Label, Tag, Alias-Label, Markierung",
    alias_apply_existing:
      "Auf vorhandene Mails anwenden, vorhandene Mails, alte Mails sortieren, auf alte Nachrichten anwenden",
    alias_note_label: "Notiz, Memo, Kommentar, Beschreibung",
    alias_watch_label:
      "warnung, hinweis, unerwarteter absender, geleakte adresse, verkaufte adresse, spam",
    common_websites:
      "Websites, Webseiten, Seiten, Anmeldungen, verwendete Domains",
    alias_sent_mail_label: "Gesendete Mails, vom Alias gesendet, ausgehend",
    alias_rules_title: "Regeln, Alias-Regeln, Filter, Alias-Filter",
    alias_sender_pin_mode_label:
      "Modus, Absender festlegen, Absenderbindung, erlaubte Absender, Absender sperren",
    alias_pref_section:
      "Einstellungen, Alias-Einstellungen, Alias-Standards, Alias-Optionen",
    alias_pref_default_domain:
      "Standarddomain, Alias-Domain, Domain für neue Aliase",
    alias_pref_sender_format:
      "Anzeigeformat des Absenders, Absenderformat, Von-Name, weitergeleiteter Absender, Anzeigeformat",
    alias_pref_readable_reverse:
      "Absender in Reverse-Aliasen, Reverse-Alias, Antwort-Alias, Absenderadresse",
    alias_pref_unsubscribe_action:
      "Aktion der Abmelden-Schaltfläche, abmelden, Abmelde-Button, Newsletter",
    alias_pref_disabled_response:
      "Antwort auf blockierte Mails, Bounce, zurückweisen, ablehnen, blockierte Mail, deaktivierter Alias",
    alias_pref_delete_action:
      "Beim Löschen eines Alias, Alias löschen, Alias entfernen, Alias-Papierkorb",
    sending_blocks_title:
      "Alias-Versand, von Alias senden, Senden deaktivieren, Senden blockieren, nur empfangen",
    email_aliases:
      "E-Mail-Aliase, Alias, Aliase, alternative Adresse, maskierte E-Mail, Weiterleitungsadresse",
    alias_directories_title:
      "Verzeichnisse, Verzeichnis, automatisch erstellen, Platzhalter, Catch-all-Alias",
    allowlist_title:
      "Zulassungsliste, Whitelist, sichere Absender, vertrauenswürdige Absender, nie Spam",
    interface_zoom:
      "Größe der Oberfläche, Zoom, Skalierung, UI-Größe, größer, kleiner",
    theme:
      "Design, Dark Mode, dunkler Modus, heller Modus, Nachtmodus, Farbschema, Erscheinungsbild",
    language_format_title:
      "Sprache und Format, Sprache, Gebietsschema, Region, Datumsformat, Zeitformat",
    language:
      "Sprache, Gebietsschema, Übersetzung, Sprache der Oberfläche, Region",
    week_starts_on:
      "Erster Wochentag, Wochenbeginn, Montag, Sonntag, Samstag, Kalender",
    auto_forward_title:
      "Automatische Weiterleitung, Weiterleitung, E-Mail weiterleiten, Mails umleiten",
    message_list: "Nachrichtenliste, Posteingang, Liste",
    keep_reading_pane_open: "Lesebereich offen lassen, Vorschau immer anzeigen",
    reactions: "Reaktionen, Emoji, reagieren",
    reading_and_conversations:
      "Lesen und Konversationen, Lesen, Konversationen, Threads, Posteingangsanzeige",
    calendar_invitations:
      "Kalender, Einladung, Besprechung, Termin, automatisch hinzufügen",
    mark_as_read:
      "Als gelesen markieren, Lesestatus, ungelesen, gelesen markieren, Lesebestätigung, Verzögerung",
    emails_per_page:
      "E-Mails pro Seite, Seitengröße, pro Seite, Seitenumbruch, Ergebnisse, Listenlänge",
    continuous_scrolling:
      "endloses scrollen, unendliches scrollen, fortlaufende liste, seiten, seitenumbruch, mehr laden",
    relative_dates:
      "Relative Datumsangaben, relativ, heute, gestern, Zeitstempel, Datum, Uhrzeit",
    show_alias_indicators:
      "Alias-Hinweise anzeigen, Alias, Hinweis, Badge, zugestellt an",
    sender_pictures:
      "Absenderbilder, Avatar, Bild, Foto, Initialen, Absenderbild, Profil",
    sender_logos:
      "Firmenlogos, Firma, Logo, Logos, Favicon, Marke, Markensymbol, Unternehmenssymbol",
    translation: "Übersetzung, übersetzen, Sprache, Fremdsprache",
    navigation_panel:
      "Navigationsbereich, Seitenleiste, Navigation, linkes Panel, Ordner",
    composing_and_replies:
      "Verfassen und Antworten, verfassen, schreiben, antworten, Antworten",
    compose_from_selected_alias:
      "Vom ausgewählten Alias verfassen, Alias, Von, Absender, verfassen, neue Nachricht",
    undo_send:
      "Senden rückgängig, Senden zurücknehmen, E-Mail zurückrufen, verzögert senden, Senden abbrechen",
    enable_undo_send:
      "Senden rückgängig aktivieren, Senden zurücknehmen, E-Mail zurückrufen, verzögert senden, Senden abbrechen",
    sent_mail:
      "Gesendet, Kopien gesendeter E-Mails, gesendete E-Mails speichern",
    save_sent_copies:
      "Gesendet, Kopien gesendeter E-Mails, gesendete E-Mails speichern",
    confirmations:
      "Bestätigungen, bestätigen, vorher fragen, Nachfrage, bist du sicher",
    spam_filtering_title: "Spamfilter, Spam, Junk, Filter, Spamfilterung",
    spam_sensitivity:
      "Spam-Empfindlichkeit, Spam-Stufe, Junk-Empfindlichkeit, aggressiv, niedrig, mittel, hoch",
    auto_delete_spam_after:
      "Spam automatisch löschen nach, Spam löschen, Spam leeren, Junk bereinigen, Spam-Aufbewahrung",
    mail_trash: "Papierkorb, Mülleimer, gelöschte Elemente, Abfall",
    auto_delete_trash_after:
      "Papierkorb automatisch leeren nach, Papierkorb leeren, Papierkorb löschen, Aufbewahrung im Papierkorb",
    advanced: "Erweitert, Desktop-App, Autostart, Start",
    default_email_app:
      "Standard-E-Mail-App, mailto, Standard-Mail-App, Standardprogramm, Standard-Client",
    launch_at_login:
      "Aster Mail bei Anmeldung öffnen, Autostart, beim Hochfahren starten, beim Login öffnen",
    start_minimized:
      "Minimiert starten, minimiert, im Hintergrund, beim Start ausgeblendet, Infobereich",
    close_to_tray:
      "Beim Schließen weiterlaufen, Infobereich, Taskleiste, im Hintergrund, weiter ausführen, schließen",
    hide_dock_on_close:
      "Beim Schließen aus dem Dock ausblenden, Dock, Menüleiste, App-Umschalter, App ausblenden",
    download_location:
      "Download, Downloads, Ordner, Speicherort, speichern unter, Downloadpfad, Anhänge",
    sidebar_show_all_folders:
      "Ordner, alle Ordner anzeigen, weitere Ordner, Ordner erweitern, Seitenleiste",
    sidebar_spam_unread_count:
      "spam, junk, ungelesen, zähler, anzahl, seitenleiste",
    sidebar_label_unread_count:
      "labels, tags, etiketten, ungelesen, zähler, anzahl, seitenleiste",
    haptic_feedback_label:
      "Bei wichtigen Aktionen vibrieren, Haptik, Vibration, vibrieren",
    customize_toolbar:
      "Symbolleiste anpassen, Symbolleiste, Aktionen, Schaltflächen, Schnellaktionen",
    academic_discount_title:
      "Rabatt für Studierende und Journalisten, Student, Journalist, Bildung, akademisch, Rabatt, Schule",
    change_plan: "Tarif ändern, Upgrade, Downgrade, Tarif wechseln, Abonnement",
    billing_payment_method:
      "Zahlungsmethode, Kreditkarte, Karte, Zahlung, Karte aktualisieren, PayPal",
    switch_to_yearly:
      "Zu jährlich wechseln, jährlich, Jahresabo, Abrechnungszeitraum, Geld sparen",
    switch_to_monthly:
      "Zu monatlich wechseln, monatlich, Abrechnungszeitraum, monatliche Abrechnung",
    cancel_plan:
      "Tarif kündigen, kündigen, Abo kündigen, Downgrade, nicht mehr zahlen",
    use_credits_for_renewals:
      "Guthaben für Verlängerungen nutzen, Guthaben, verlängern, Verlängerung, Guthabenstand",
    recent_transactions:
      "Letzte Transaktionen, Transaktionen, Verlauf, Guthabenverlauf, Zahlungen",
    credits: "Guthaben, Guthabenstand, aufladen, Kontostand",
    billing_renewals_heading:
      "Verlängerungen, Verlängerung, verlängern, automatische Verlängerung, nächste Zahlung",
    billing_plan_heading: "Tarif, Abo, Abonnement, aktueller Tarif, Stufe",
    fam_org_manage_billing:
      "Abrechnung verwalten, Familienabrechnung, Familienzahlung, Familientarif",
    family_leave:
      "Familientarif verlassen, Familie verlassen, aus Familie austreten, mich entfernen",
    fam_org_add_member:
      "Mitglied hinzufügen, einladen, Familienmitglied, Platz",
    fam_org_filters_new: "Neuer Filter, Familienfilter, Organisationsfilter",
    fam_org_sec_require_2fa:
      "Zwei-Faktor-Authentifizierung erzwingen, 2FA erforderlich, 2FA erzwingen, Familiensicherheit",
    fam_org_sec_grace:
      "Schonfrist für neue Mitglieder, Schonfrist, neue Mitglieder, Einrichtungszeit",
    fam_org_sec_max_sessions:
      "Max. aktive Sitzungen pro Mitglied, Sitzungslimit, maximale Sitzungen, Geräte pro Mitglied",
    fam_org_sec_auto_signout:
      "Automatisch abmelden nach, automatische Abmeldung, Sitzungs-Timeout, Inaktivität",
    referral_program:
      "Empfehlungsprogramm, Empfehlung, weiterempfehlen, Freunde einladen, Code teilen",
    add_storage:
      "Speicher hinzufügen, Speicher kaufen, zusätzlicher Speicher, mehr Platz, Speicher-Add-on",
    storage: "Speicher, Speicherplatz, Kontingent, Festplatte, Nutzung",
    available_plans: "Verfügbare Tarife, Tarife, Preise, Upgrade, Stufen",
    compare_plans:
      "Alle Tarife vergleichen, Tarife vergleichen, Preise, Tarifleistungen, Upgrade",
    common_contact_support:
      "Support kontaktieren, Support, Hilfe, Kontakt, Frage zur Abrechnung",
    blocked_senders_title:
      "Blockierte Absender, blockieren, Sperrliste, Blacklist, Absender sperren, blockierte Adressen",
    bridge_installations:
      "Verbundene Installationen, Bridge-Geräte, Installationen, gekoppelt, Bridge widerrufen",
    bridge_support_title:
      "Brauchst du Hilfe, Bridge-Hilfe, Einrichtungshilfe, Fehlerbehebung",
    categories_title: "Kategorien, Tabs, Posteingangs-Tabs, Sortierung",
    default_sender_group: "Senden, Absenderadresse, Absender, Von-Adresse",
    compose_defaults_title:
      "Standardformatierung, Formatierung, Standardformat, Schreibstil",
    plain_text_compose_label:
      "Als Nur-Text verfassen, Nur-Text, Rich Text, HTML, Format, verfassen",
    compose_default_font_size:
      "Standard-Schriftgröße, Schriftgröße, Textgröße, verfassen, Standardschrift",
    compose_default_font_color:
      "Standard-Textfarbe, Schriftfarbe, Textfarbe, verfassen, Standardfarbe",
    compose_spellcheck:
      "rechtschreibung, rechtschreibprüfung, rote unterstreichung, tippfehler, spelling",
    reply_include_quoted:
      "Zitierten Text einfügen, Zitat, zitierter Text, Originalnachricht, Antwort",
    reply_prefix_subject:
      "Re: zum Betreff hinzufügen, Re, AW, Betreffpräfix, Antwortbetreff",
    default_sender_title:
      "Standardabsender, Absenderadresse, senden als, Alias, Identität",
    display_address_title:
      "Anzeigeadresse, angezeigte Adresse, Kontoadresse, eigene Domain, Alias",
    build_info: "Build-Info, Version, Build, Release, Build-Nummer",
    session_account: "Sitzung und Konto, Sitzung, Konto-ID, Debug-Sitzung",
    performance:
      "Leistung, Speicher, Arbeitsspeicher, Geschwindigkeit, Metriken",
    actions: "Aktionen, Entwickleraktionen, Cache leeren, zurücksetzen, Debug",
    alias_tab_domains: "Domains, eigene Domain, benutzerdefinierte Domain",
    domain_purchase_purchased_label:
      "Gekaufte Domains, erworbene Domains, registrierte Domains",
    encryption_behavior:
      "Verschlüsselungsverhalten, Verschlüsselung, PGP, OpenPGP, E2EE, Ende-zu-Ende",
    auto_discover_keys_title:
      "Empfängerschlüssel automatisch finden, WKD, DANE, Keyserver, Schlüsselsuche, Empfängerschlüssel",
    encrypt_by_default_title:
      "Standardmäßig verschlüsseln, immer verschlüsseln, PGP, automatisch verschlüsseln",
    require_encryption_title:
      "Verschlüsselung erzwingen, Verschlüsselung erforderlich, Unverschlüsseltes blockieren, PGP erzwingen",
    show_encryption_indicators_title:
      "Verschlüsselungshinweise anzeigen, Schloss-Symbol, Verschlüsselt-Badge, Hinweis",
    publish_keys_wkd_title:
      "Schlüssel in WKD veröffentlichen, WKD, Web Key Directory, Schlüssel veröffentlichen, öffentlicher Schlüssel",
    alias_pgp_title:
      "Alias, PGP, Signatur, Signieren, öffentlicher Schlüssel, Schlüsselfreigabe",
    keyserver_addresses_title:
      "Zu veröffentlichende Adressen, Keyserver, Adressen veröffentlichen, Adressen des öffentlichen Schlüssels",
    key_fingerprint: "Bestätigungscode, Fingerabdruck, Prüfcode, Schlüssel-ID",
    external_key_algorithm: "Algorithmus, RSA, ECC, Curve25519",
    external_key_expiry:
      "Läuft ab, Ablauf, Ablaufdatum, Gültigkeit des Schlüssels",
    external_key_title:
      "Eigener OpenPGP-Schlüssel, PGP, OpenPGP, GPG, Schlüssel importieren, eigener Schlüssel, externer Schlüssel, privater Schlüssel",
    external_key_your_key:
      "Importierter Schlüssel, PGP-Schlüssel, eigener Schlüssel",
    external_key_publish_label:
      "Für externe Absender veröffentlichen, Schlüssel veröffentlichen, externe Absender, WKD, öffentlicher Schlüssel",
    encryption_keys:
      "Verschlüsselungsschlüssel, Schlüssel, PGP-Schlüssel, Schlüsselpaar",
    your_encryption_key:
      "OpenPGP-Schlüssel, PGP-Schlüssel, OpenPGP, öffentlicher Schlüssel, Fingerabdruck",
    export_step_scope_title:
      "Was exportiert wird, Exportumfang, Daten auswählen",
    export_scope_settings_title:
      "Einstellungen und Regeln, Einstellungen exportieren, Regeln exportieren, Einstellungen sichern",
    export_security_section_title:
      "Bestätigung erforderlich, Verifizierung, Identität bestätigen, Exportsicherheit",
    export_security_password_row_title:
      "Kontopasswort und 2FA, Passwort, 2FA, Export bestätigen",
    support_email_label: "E-Mail-Support, Kontakt, Hilfe, Support-Adresse",
    support_help_label:
      "Hilfecenter, FAQ, Anleitungen, Dokumentation, Wissensdatenbank",
    support_status_label:
      "Dienststatus, Status, Ausfall, Störung, Verfügbarkeit",
    support_security_label:
      "Sicherheitsproblem melden, Sicherheitsbericht, Sicherheitslücke, Bug Bounty, verantwortungsvolle Offenlegung",
    folder_retention_title:
      "Ordner automatisch bereinigen, Aufbewahrung, automatisch löschen, Ordner aufräumen, alte E-Mails löschen",
    mail_rules_templates_button:
      "Vorlagen, Regelvorlagen, vordefinierte Regeln, Beispiele",
    ghost_aliases_title:
      "Ghost-Aliase, Ghost-Modus, Wegwerfadresse, temporäre E-Mail, Einweg-E-Mail",
    import_emails_title:
      "E-Mails importieren, Import, umziehen, Mails übertragen, E-Mails übernehmen",
    connected_accounts_title:
      "Verbundene Konten, verknüpfte Konten, externes Postfach",
    recent_imports:
      "Letzte Importe, Importverlauf, frühere Importe, Importstatus",
    import_how_it_works:
      "So funktioniert es, Hilfe zum Import, wie der Import funktioniert",
    regroup_conversations_title:
      "neu gruppieren, Konversationen, Verläufe, Antworten gruppieren",
    regroup_conversations_label:
      "neu gruppieren, Konversationen zusammenführen, importierte E-Mails",
    mail_rules_title:
      "Mail-Regeln, Filter, Regeln, E-Mail-Regeln, organisieren, Automatisierung",
    notifications:
      "Benachrichtigungen, Hinweise, Mitteilungen, benachrichtigen",
    desktop:
      "Desktop, Desktop-Benachrichtigungen, Browser-Benachrichtigungen, Systemhinweise",
    mail_rules_script:
      "Sieve, Filterskript, Filter importieren, Filter exportieren",
    push: "Push, Push-Benachrichtigungen, mobile Benachrichtigungen, Hinweise auf dem Handy",
    events: "Ereignisse, Benachrichtigungsereignisse, worüber benachrichtigen",
    product_updates:
      "Produktneuigkeiten, Neuigkeiten, Ankündigungen, Versionshinweise, Produktnews",
    special_offers:
      "Sonderangebote, Angebote, Deals, Rabatte, Aktionen, Marketing",
    quiet_hours:
      "Ruhezeiten, Nicht stören, DND, Stille, Zeitplan, stumme Stunden",
    enable_quiet_hours:
      "Ruhezeiten aktivieren, Nicht stören, DND, Stille, stummschalten",
    referral_your_discount: "Dein Rabatt, Rabatt, Empfehlungsrabatt, Ersparnis",
    affiliate_program:
      "Partnerprogramm, Affiliate, Partner, Provision, verdienen",
    referral_claim_title:
      "Wurdest du eingeladen, Einladungscode, Empfehlung einlösen, Code einlösen",
    send_referral_to_contacts:
      "Allen Kontakten schreiben, Kontakte anschreiben, Kontakte einladen, Empfehlung teilen",
    referral_how_it_works:
      "So funktioniert es, wie Empfehlungen funktionieren, Hilfe zu Empfehlungen",
    referral_rewards:
      "Prämien, Belohnungen, Bonus, kostenloser Speicher, verdienen",
    referral_history:
      "Empfehlungsverlauf, eingeladene Freunde, frühere Empfehlungen",
    account_recovery_title:
      "Kontowiederherstellung, Wiederherstellung, Konto wiederherstellen, Passwort vergessen, Wiederherstellungsmethoden",
    common_recover_data_title:
      "Daten wiederherstellen, gesperrte Daten, alte Mails entsperren",
    app_lock_pin:
      "PIN-App-Sperre, PIN, App-Sperre, App sperren, PIN-Code, Code",
    basics_section_title: "Grundlagen, Passwort, Kontosicherheit",
    duress_pin: "Notfall-PIN, Panik-PIN, falsche PIN, Zwang, Nötigung",
    security_keys:
      "Sicherheitsschlüssel, YubiKey, FIDO, WebAuthn, Passkey, Hardwareschlüssel",
    password:
      "Passwort, Kennwort, Passwort ändern, Passwort zurücksetzen, Passphrase",
    browsers_and_devices:
      "Browser und Geräte, Sitzungen, Geräte, Browser, angemeldet, abmelden",
    trusted_2fa_title:
      "Vertrauenswürdige 2FA-Geräte, vertrauenswürdige Geräte, Gerät merken, 2FA überspringen",
    authenticator_app:
      "2FA-Authenticator, 2FA, zwei Faktoren, OTP, TOTP, Authenticator, MFA",
    login_alerts_sessions_title:
      "Anmeldewarnungen und Sitzungen, Anmeldewarnungen, Sitzungen, Anmeldehinweise",
    recent_sign_ins: "Letzte Anmeldungen, Anmeldeverlauf, Login-Verlauf",
    forward_secrecy:
      "Forward Secrecy, Folgenlosigkeit, Ratchet, Schlüsselrotation, PFS",
    tracking_protection_title:
      "Tracking-Schutz, Tracker, Tracking, Spionagepixel, Datenschutz",
    images_section_title: "Bilder, externe Bilder, Fotos, Bilder laden",
    trusted_image_domains_label:
      "vertrauenswürdige Domains, Bilder immer laden, erlaubte Domains, Bildausnahmen",
    block_remote_images_label:
      "Externe Bilder blockieren, externe Bilder, Bilder laden, Bilder blockieren",
    html_content_section_title:
      "HTML-Inhalt, HTML, formatierter Inhalt, Stile, Schriftarten",
    error_reports_title:
      "Fehlerberichte, Absturzberichte, Telemetrie, Diagnose",
    vanguard_title:
      "Aster Vanguard, Vanguard, Lockdown, Sperrmodus, erweiterter Schutz",
    email_signature_title: "E-Mail-Signatur, Signatur, Grußformel, Fußzeile",
    show_badges_in_signature:
      "Abzeichen in E-Mails anzeigen, Badge, Signatur-Abzeichen, Abzeichen",
    signature_placement:
      "Position der Signatur, Signaturposition, über dem Zitat, unter dem Zitat, Platzierung",
    show_signature_separator:
      "Signaturtrenner, Trennlinie, Striche, Signaturlinie, Trennzeichen",
    show_aster_branding:
      "Aster Mail Wasserzeichen, Wasserzeichen, Branding, gesendet mit Aster, Fußzeile",
    sound: "Ton, Sound, Audio, Signalton, Lautstärke",
    storage_breakdown_title:
      "Was deinen Speicher belegt, Speichernutzung, was Platz belegt, Aufschlüsselung",
    storage_capacity_title:
      "Kapazität, Kontingent, Speicherlimit, Speicherplatz",
    desktop_bridge_upgrade_title:
      "Lieblings-Mailprogramm nutzen, Bridge, Mailprogramm, E-Mail-Client, IMAP, SMTP, Desktop-Client",
    desktop_bridge_title:
      "Desktop-Mailprogramm, Bridge, Mailprogramm, E-Mail-Client, IMAP, SMTP, Desktop-Client",
    updates: "Updates, Aktualisierungen, neue Version, App aktualisieren",
    updates_auto_label:
      "Automatisch nach Updates suchen, automatische Updates, automatisch aktualisieren",
    vacation_reply_title:
      "Abwesenheitsnotiz, automatische Antwort, Autoresponder, Urlaubsantwort, nicht im Büro, Urlaub",
    build: "Build, Version, Build-Nummer, Release",
    auth_privacy_policy:
      "Datenschutzerklärung, Datenschutzrichtlinie, Datenschutz, Rechtliches",
    auth_terms_of_service: "Nutzungsbedingungen, AGB, Bedingungen, Rechtliches",
    screener_title:
      "Screener, neue Absender, unbekannte Absender, Erstabsender, Absender prüfen",
    screener_hold: "E-Mails zurückhalten, Quarantäne, Absender freigeben",
    screener_scope: "Aliasse, Adressen, welche Adressen",
    screener_undecided: "automatisch löschen, ablaufen, aufräumen",
    screener_notify: "Benachrichtigung neuer Absender, Hinweis",
    screener_bypass_title: "Screener überspringen, vertrauenswürdig, Ausnahmen",
    screener_bypass_contacts: "Adressbuch, bekannte Personen",
    screener_bypass_sent_to: "gesendete E-Mails, ausgehend",
    screener_bypass_replies: "Antwort, Unterhaltung, Thread",
    screener_bypass_allowlist: "Whitelist, sichere Absender",
    screener_decisions_title:
      "zulassen, blockierte Absender, Entscheidung ändern",
  },
  plan_pricing: {
    title: "Ein Tarif für alle Aster-Dienste",
    subtitle:
      "Jeder Tarif enthält Ende-zu-Ende-verschlüsselte E-Mail und Kalender, und für jeden kostenpflichtigen Tarif gilt eine 30-tägige Geld-zurück-Garantie.",
    tabs_label: "Tarifart",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Abrechnungszeitraum",
    monthly: "Monatlich",
    annual: "Jährlich",
    save_note: "Bei jährlicher Zahlung bis zu {{ percent }} % sparen",
    most_popular: "Am beliebtesten",
    free_no_card: "Dauerhaft kostenlos. Keine Karte nötig.",
    per_month_annual: "pro Monat, {{ amount }} jährlich abgerechnet",
    per_month_monthly: "pro Monat, monatlich abgerechnet",
    save_per_year: "Sie sparen {{ amount }} im Jahr",
    save_if_annual: "Bei jährlicher Zahlung {{ amount }} sparen",
    cta_free: "Kostenlos starten",
    cta_plan: "{{ plan }} wählen",
    card_guarantee: "30 Tage Geld-zurück-Garantie",
    apps_label: "Enthaltene Apps",
    list_first: "{{ plan }} enthält:",
    list_next: "Alles aus {{ plan }}, dazu:",
    up_to: "Bis zu {{ number }}",
    unlimited: "Unbegrenzt",
    storage: "verschlüsselter Speicher",
    shared_storage: "gemeinsamer Speicher",
    accounts: "getrennte Konten",
    alias_one: "E-Mail-Alias",
    aliases: "E-Mail-Aliasse",
    domain_one: "eigene Domain",
    domains: "eigene Domains",
    external_account_one: "verbundenes E-Mail-Konto",
    external_accounts: "verbundene E-Mail-Konten",
    folders: "Ordner, Labels und E-Mail-Regeln",
    attachments: "Anhänge",
    calendar_one_booking: "Kalender und 1 Buchungsseite",
    calendar_bookings: "Kalender und {{ booking }} Buchungsseiten",
    privacy: "Ende-zu-Ende-Verschlüsselung und Tracker-Blockierung",
    bridge: "Ihre Aster-E-Mails in anderen E-Mail-Programmen nutzen",
    vanguard: "App-Sperre von Aster Vanguard und Lockdown-Modus",
    display_address: "Domain oder Alias als Hauptadresse",
    family_aliases: "Geteilte Familien-Aliasse",
    notes_line:
      "Preise in US-Dollar. Für Ihren ersten kostenpflichtigen Tarif gilt eine 30-tägige Geld-zurück-Garantie, und Sie können jederzeit kündigen.",
    compare_all: "Alle Funktionen vergleichen",
    discounts_line:
      "Wer studiert oder journalistisch arbeitet, erhält nach der Verifizierung 12 Monate lang 30 % Rabatt auf Star, Nova und Supernova.",
    discounts_link: "Berechtigung prüfen",
    shared_line:
      "Möchten Sie einen Tarif teilen, wählen Sie Duo für zwei Personen oder Family für bis zu sechs.",
    shared_link: "Duo und Family vergleichen",
  },
};
