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
export const pl = {
  common: {
    get_help: "Uzyskaj pomoc",
    error_page_body: "Spróbuj ponownie. Jeśli problem się powtarza, sprawdź naszą stronę stanu usług.",
    error_page_missing: "Nie znaleziono strony",
    safety_number_compare: "Porównaj numery bezpieczeństwa",
    safety_number_section_title: "Szyfrowanie",
    safety_number: "Numer bezpieczeństwa",
    safety_number_not_verified: "Niezweryfikowany",
    safety_number_verified: "Zweryfikowany",
    safety_number_status_changed: "Zmieniony",
    safety_number_changed: "Numer bezpieczeństwa się zmienił",
    safety_number_description:
      "Aby mieć pewność, że tylko {{name}} może czytać Twoją zaszyfrowaną pocztę, porównaj te cyfry z cyframi na urządzeniu {{name}}, osobiście lub podczas rozmowy.",
    safety_number_changed_description:
      "Klucze szyfrowania {{name}} się zmieniły. Twoja poczta nadal jest zaszyfrowana. Aby mieć pewność, że nikt inny nie ma kluczy {{name}}, ponownie porównaj numery bezpieczeństwa.",
    safety_number_unavailable:
      "Numer bezpieczeństwa jest teraz niedostępny. Spróbuj ponownie później.",
    safety_number_copy: "Kopiuj numer",
    safety_number_mark_verified: "Oznacz jako zweryfikowany",
    safety_number_clear: "Usuń weryfikację",
    safety_number_record_unreadable:
      "Nie można odczytać zapisanej weryfikacji tego kontaktu na tym urządzeniu. Usuń ją, a potem ponownie porównaj numer bezpieczeństwa.",
    safety_number_save_failed:
      "Weryfikacja nie została zapisana. Spróbuj ponownie.",
    safety_number_check_again: "Sprawdź ponownie",
    safety_number_unchecked_description:
      "Aster nie może potwierdzić klucza szyfrowania użytkownika {{name}} na podstawie wcześniejszego sprawdzenia. Aby {{name}} pozostał zweryfikowany, porównaj ponownie numery bezpieczeństwa.",
    safety_number_unchecked_send_title:
      "Najpierw porównać numery bezpieczeństwa?",
    safety_number_unchecked_send_description:
      "Aster nie może potwierdzić klucza szyfrowania użytkownika {{name}} na podstawie wcześniejszego sprawdzenia. Jeśli wyślesz tę wiadomość bez porównania, {{name}} pozostanie niezweryfikowany, a Aster zapyta ponownie następnym razem.",
    safety_number_send_once: "Wyślij tę wiadomość",
    safety_number_unbound_remove:
      "Aster nie może powiązać obecnego klucza szyfrowania {{name}} z kontem, więc nie możesz go zweryfikować. Aby nie pojawiała się prośba o porównanie, usuń weryfikację.",
    safety_number_unbound:
      "Nie możesz jeszcze zweryfikować tego numeru bezpieczeństwa, ponieważ klucze szyfrowania tego kontaktu nie pasują do jego konta. Wyślij mu wiadomość, a potem spróbuj ponownie.",
    couldnt_load: "Nie udało się wczytać.",
    try_again_action: "Spróbuj ponownie",
    merge_primary_label: "Główny",
    merge_make_primary: "Ustaw jako główny",
    merge_primary_description:
      "Główny kontakt zachowuje swoje dane i otrzymuje wszystkie adresy e-mail. Pozostałe kontakty trafiają do kosza.",
    add_group: "Dodaj grupę",
    add_new_group: "Nowa grupa",
    add_to_group: "Dodaj do grupy",
    added_to_group: "Dodano do grupy",
    bulk_create_hint:
      "Dodaj jeden kontakt w każdym wierszu. Aby zapisać adres e-mail razem z nazwą, wpisz adres w nawiasach ostrych.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "Gotowe do utworzenia: {{count}}",
    change_history: "Historia zmian",
    change_photo: "Zmień zdjęcie",
    clear_selection: "Wyczyść zaznaczenie",
    compose_to_selection: "Napisz do zaznaczonych",
    contact_change_undone: "Cofnięto zmianę",
    contacts_created: "Utworzone kontakty: {{count}}",
    contacts_created_one: "Utworzono {{count}} kontakt",
    contacts_exported: "Wyeksportowano kontakty",
    contacts_merged: "Scalono kontakty",
    contacts_updated_stat: "Zaktualizowane",
    create_contact: "Utwórz kontakt",
    create_multiple_contacts: "Utwórz wiele kontaktów",
    delete_contacts: "Usuń kontakty",
    delete_group: "Usuń grupę",
    deselect_contact: "Odznacz kontakt",
    discard: "Odrzuć",
    duplicates_found: "Znaleziono duplikaty",
    email_group: "Napisz do grupy",
    export_selection_vcf: "Eksportuj jako vCard",
    failed_to_add_to_group: "Nie udało się dodać kontaktu do grupy.",
    failed_to_delete_group: "Nie udało się usunąć grupy.",
    failed_to_load_groups: "Nie udało się wczytać twoich grup.",
    failed_to_move_to_trash: "Nie udało się przenieść kontaktu do kosza.",
    failed_to_remove_from_group: "Nie udało się usunąć kontaktu z grupy.",
    frequent_contacts: "Częste",
    frequent_contacts_hint:
      "Kontakty, do których piszesz najczęściej, pojawiają się tutaj.",
    group_contact_count: "Kontakty: {{count}}",
    group_contact_count_one: "{{count}} kontakt",
    group_member_count: "Członkowie: {{count}}",
    group_member_count_one: "{{count}} członek",
    group_created: "Utworzono grupę",
    group_deleted: "Usunięto grupę",
    open_group_label: "Otwórz grupę {{name}}, {{count}}",
    add_members: "Dodaj członków",
    add_members_count: "Dodaj ({{count}})",
    add_members_title: "Dodaj członków do grupy {{name}}",
    add_members_none_left: "Wszystkie kontakty są już w tej grupie.",
    edit_group: "Edytuj grupę",
    group_empty_add_hint:
      "Aby dodać kontakty do tej grupy, wybierz Dodaj członków.",
    group_members_label: "Członkowie grupy {{name}}",
    group_empty_title: "Brak kontaktów w tej grupie",
    group_name: "Nazwa grupy",
    groups: "Grupy",
    import_add_to_group: "Dodaj zaimportowane kontakty do grupy",
    import_clear_all: "Wyczyść wszystko",
    import_no_group: "Bez grupy",
    import_search_placeholder: "Szukaj kontaktów do zaimportowania",
    import_select_all: "Zaznacz wszystko",
    import_selected_count: "Zaznaczono {{selected}} z {{total}}",
    manage_contacts: "Zarządzaj kontaktami",
    merge: "Scal",
    merge_and_fix: "Scal i popraw",
    merge_keeps_this: "Zachowane",
    merged_contact_preview: "Scalony kontakt",
    no_contacts_in_trash: "Kosz jest pusty",
    no_duplicates_found: "Brak duplikatów do poprawienia",
    no_email: "Brak adresu e-mail",
    no_frequent_contacts: "Na razie brak częstych kontaktów",
    no_groups_match: "Żadna grupa nie pasuje do wyszukiwania",
    no_other_contacts: "Brak innych kontaktów",
    no_published_key: "Brak opublikowanego klucza",
    security_center: "Centrum bezpieczeństwa",
    open_contacts: "Otwórz Kontakty",
    other_contacts: "Inne",
    other_contacts_hint:
      "Adresy zapisane z twoich wiadomości, które nie mają jeszcze nazwy, pojawiają się tutaj.",
    preview_contact: "Podgląd kontaktu",
    print_contacts: "Drukuj kontakty",
    remove_from_group: "Usuń z grupy",
    removed_from_group: "Usunięto z grupy",
    review_duplicates: "Przejrzyj duplikaty",
    review: "Przejrzyj",
    add_to_favorites: "Dodaj do ulubionych",
    remove_from_favorites: "Usuń z ulubionych",
    duplicates_found_hint: "Scal je, aby każda osoba miała jeden kontakt.",
    search_groups: "Szukaj grup",
    select_contact: "Zaznacz kontakt",
    share_contact: "Udostępnij kontakt",
    some_contacts_not_created: "Nie udało się utworzyć części kontaktów.",
    trash_days_left: "Pozostało dni: {{count}}",
    trash_days_left_one: "Pozostał {{count}} dzień",
    undo_change: "Cofnij zmianę",
    delete_folder_account_password: "Hasło konta",
    delete_folder_step_up_hint:
      "Ten folder jest chroniony hasłem. Wpisz hasło konta, aby go usunąć.",
    delete_folder_totp_code: "Kod uwierzytelniania dwuskładnikowego",
    delete_folder_purge_option: "Trwale usuń wiadomości w środku",
    delete_folder_purge_warning:
      "Trwale usunięte wiadomości znikają na każdym urządzeniu i nie da się ich odzyskać.",
    delete_folder_purge_acknowledge:
      "Rozumiem, że tych wiadomości nie da się odzyskać.",
    delete_folder_purged_items:
      "Folder usunięty, a {count} wiadomości trwale skasowanych.",
    delete_folder_purged_items_one:
      "Folder usunięty, a {count} wiadomość trwale skasowana.",
    delete_folder_purged_items_few:
      "Folder usunięty, a {count} wiadomości trwale skasowane.",
    delete_folder_deleted_no_purge:
      "Folder usunięty. Wiadomości w środku pozostają na koncie.",
    delete_folder_password_required: "Wpisz hasło konta.",
    delete_folder_totp_required: "Wpisz kod uwierzytelniania dwuskładnikowego.",
    mail_key_upgrade_title: "Aktualizowanie zapisanej poczty",
    mail_key_upgrade_running:
      "Aster Mail ponownie szyfruje zapisane wiadomości przy użyciu bieżących kluczy. Nie zamykaj tego okna do zakończenia.",
    mail_key_upgrade_progress: "Sprawdzone wiadomości: {count}",
    mail_key_upgrade_progress_one: "Sprawdzone wiadomości: {count}",
    mail_key_upgrade_failed:
      "Aster Mail nie może dokończyć aktualizacji zapisanych wiadomości. Twoja poczta nie została zmieniona. Sprawdź połączenie i spróbuj ponownie.",
    mail_key_upgrade_retry: "Spróbuj ponownie",
    mail_key_upgrade_done_title:
      "Niektórych starszych wiadomości nie można otworzyć",
    mail_key_upgrade_skipped:
      "Nie udało się jeszcze zaktualizować wiadomości: {count}.",
    mail_key_upgrade_skipped_one:
      "Nie udało się jeszcze zaktualizować wiadomości: {count}.",
    mail_key_upgrade_unreadable:
      "Bieżące klucze nie mogą otworzyć starszych wiadomości ({count}). Reszta poczty działa jak zwykle i nic nie zostało usunięte. Aby otworzyć te wiadomości, odzyskaj dane za pomocą kodu odzyskiwania, poprzedniego hasła lub pliku klucza.",
    mail_key_upgrade_unreadable_one:
      "Bieżące klucze nie mogą otworzyć {count} starszej wiadomości. Reszta poczty działa jak zwykle i nic nie zostało usunięte. Aby otworzyć tę wiadomość, odzyskaj dane za pomocą kodu odzyskiwania, poprzedniego hasła lub pliku klucza.",
    mail_key_upgrade_unreadable_info_title:
      "Dlaczego niektóre wiadomości są zablokowane",
    mail_key_upgrade_unreadable_info:
      "Aster Mail szyfruje pocztę kluczami należącymi do Twojego konta. Po zmianie hasła lub odzyskaniu konta starsze wiadomości mogą nadal wymagać wcześniejszego klucza. Gdy odzyskasz dane, ten klucz zostanie ponownie dodany. Jeśli możesz otworzyć wszystkie wiadomości, możesz zamknąć to okno.",
    delete_folder_verification_failed:
      "Sprawdź hasło i kod, a potem spróbuj ponownie.",
    qr_code: "Kod QR",
    profile_picture_removed: "Zdjęcie profilowe usunięte",
    failed_remove_profile_picture:
      "Nie udało się usunąć zdjęcia profilowego. Spróbuj ponownie.",
    remove_photo: "Usuń zdjęcie",
    profile_picture_title: "Zmień zdjęcie profilowe",
    profile_picture_gallery: "Wybierz z galerii",
    profile_picture_gallery_hint: "Wybierz jedno z teł Aster",
    profile_picture_upload: "Prześlij z urządzenia",
    profile_picture_upload_hint: "JPEG, PNG lub WebP, do 5 MB",
    profile_picture_gallery_failed:
      "Nie udało się wczytać galerii. Sprawdź połączenie i spróbuj ponownie.",
    profile_picture_categories: "Kategorie galerii",
    profile_picture_cat_all: "Wszystko",
    profile_picture_cat_space: "Kosmos",
    profile_picture_cat_night_sky: "Nocne niebo",
    profile_picture_cat_water: "Woda",
    profile_picture_cat_planets: "Planety",
    profile_picture_cat_landscapes: "Krajobrazy",
    profile_picture_cat_forest: "Las",
    profile_picture_cat_cities: "Miasta",
    profile_picture_cat_aurora: "Zorza",
    profile_picture_cat_mountains: "Góry",
    profile_picture_cat_ocean: "Ocean",
    profile_picture_cat_desert: "Pustynia",
    profile_picture_credit: "Zdjęcie: {{credit}}. Przycięte i przeskalowane.",
    toggle_alias: "Włącz lub wyłącz ten alias",
    enter_passphrase: "Wprowadź swoje hasło",
    app_name: "Aster Mail",
    loading_stuck: "To trwa dłużej niż zwykle",
    boot_failed_title: "Nie udało się wczytać Aster Mail",
    boot_failed_text: "Sprawdź połączenie i spróbuj ponownie.",
    boot_clear_cache: "Wyczyść pamięć podręczną i wczytaj ponownie",
    reload_page: "Odśwież",
    loading: "Ładowanie...",
    save: "Zapisz",
    cancel: "Anuluj",
    delete: "Usuń",
    edit: "Edytuj",
    create: "Utwórz",
    search: "Szukaj",
    close: "Zamknij",
    confirm: "Potwierdź",
    contact_support: "Skontaktuj się z pomocą",
    back: "Wstecz",
    next: "Dalej",
    previous: "Poprzedni",
    done: "Gotowe",
    yes: "Tak",
    no: "Nie",
    ok: "OK",
    retry: "Ponów",
    refresh: "Odśwież",
    copy: "Kopiuj",
    copied: "Skopiowano",
    inactive: "Nieaktywny",
    download: "Pobierz",
    upload: "Prześlij",
    unsupported_image_type:
      "Ten typ pliku nie jest obsługiwany. Zapisz obraz jako PNG, JPEG, WebP lub GIF i spróbuj ponownie.",
    csv_too_large:
      "Ten plik CSV ma ponad 10 000 wierszy. Aby zaimportować je wszystkie, podziel plik na mniejsze części i zaimportuj każdą z nich osobno.",
    export: "Eksportuj",
    import: "Importuj",
    select_all: "Zaznacz wszystko",
    deselect_all: "Odznacz wszystko",
    no_results: "Nie znaleziono wyników",
    show_more: "Pokaż więcej",
    show_less: "Pokaż mniej",
    contacts: "Kontakty",
    send_feedback_to_aster: "Wyślij opinię do Aster",
    folders: "Foldery",
    add_to_folders: "Dodaj do folderów",
    more: "Więcej",
    less: "Mniej",
    mail: "Poczta",
    labels: "Etykiety",
    no_folders_yet: "Brak folderów",
    no_labels_yet: "Brak etykiet",
    label_unable_to_decrypt: "Nie można odszyfrować",
    aliases: "Aliasy",
    no_aliases_yet: "Brak aliasów",
    storage_used: "Wykorzystane miejsce",
    storage_under_one_percent: "< 1%",
    upgrade: "Ulepsz",
    of: "z",
    page: "Strona",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aplikacje Aster",
    app_name_mail: "Poczta",
    app_name_calendar: "Kalendarz",
    app_current_tip: "{{app}} (Bieżąca)",
    app_description_mail: "Poczta szyfrowana end-to-end",
    app_you_are_here: "Jesteś tutaj",
    app_description_calendar: "Kalendarz szyfrowany end-to-end",
    app_description_domains: "Kupuj domeny i zarządzaj nimi",
    aster_account: "Moje konto Aster",
    signs_in_as: "Adres Aster: {{email}}",
    workspace_title: "Obszar roboczy {{name}} | Aster Mail",
    create_folder: "Utwórz folder",
    create_label: "Utwórz etykietę",
    more_folders: "{{count}} więcej folderów",
    more_labels: "{{count}} więcej etykiet",
    saved: "Zapisano",
    settings_not_saved: "Nie zapisano",
    saving: "Zapisywanie...",
    searching: "Wyszukiwanie...",
    update: "Aktualizuj",
    add: "Dodaj",
    resend: "Wyślij ponownie",
    verified: "Zweryfikowano",
    not_verified: "Nie zweryfikowano",
    reset_all_settings: "Zresetuj wszystkie ustawienia",
    restore_defaults_description:
      "Przywróć wszystkie preferencje do wartości domyślnych",
    reset_confirm_message:
      "Zresetować wszystkie ustawienia? Wszystkie preferencje zostaną przywrócone do wartości domyślnych.",
    all_settings_reset: "Wszystkie ustawienia przywrócone do domyślnych",
    delete_account: "Usuń konto",
    erase_all_data: "Usuń trwale całą zawartość i dane",
    display_name_visible:
      "Nazwa widoczna dla innych osób w Twoim obszarze roboczym",
    inactivity_window: "Okres nieaktywności",
    inactivity_window_description:
      "Bezpłatne konta nieaktywne przez tyle miesięcy zostaną trwale usunięte. Ostrzeżenia trafiają do skrzynki Aster i na adres do odzyskiwania.",
    inactivity_window_info_title: "Jak działa zasada nieaktywności",
    inactivity_window_info_description:
      "Jeśli na Twoim koncie nie będzie żadnej aktywności przez ustawiony okres, zostanie ono trwale usunięte wraz ze wszystkimi danymi. Aktywność obejmuje logowanie z dowolnego klienta: przeglądarki, aplikacji na komputer, aplikacji mobilnej lub Bridge. Wiadomości z ostrzeżeniem otrzymasz, gdy okres braku aktywności wyniesie {{first}}, {{second}} i {{final}}. Trafią one zarówno do skrzynki Aster, jak i na adres e-mail do odzyskiwania. Ta zasada nie dotyczy płatnych subskrybentów.",
    inactivity_window_step_up_description:
      "Ze względów bezpieczeństwa potwierdź hasło, aby zmienić okres nieaktywności.",
    inactivity_window_months: "{{n}} miesięcy",
    inactivity_window_saved: "Zaktualizowano okres nieaktywności",
    recovery_email: "Adres e-mail do odzyskiwania",
    recovery_email_description:
      "To jest adres e-mail używany do odzyskiwania konta",
    recovery_email_modal_description:
      "Ten adres e-mail zostanie użyty do odzyskania konta w przypadku utraty dostępu.",
    recovery_email_readable_notice:
      "Aby wysyłać na ten adres wiadomości weryfikacyjne i wiadomości resetowania hasła, Aster Mail przechowuje jego czytelną kopię na serwerze.",
    enter_recovery_email: "Wprowadź e-mail do odzyskiwania",
    enter_valid_email: "Wprowadź prawidłowy adres e-mail",
    failed_to_save:
      "Zmiany nie zostały zapisane. Sprawdź połączenie i spróbuj ponownie. Wcześniejsza wersja jest nadal dostępna.",
    verification_sent:
      "E-mail weryfikacyjny wysłany na {{email}}. Sprawdź skrzynkę odbiorczą i kliknij link, aby zweryfikować.",
    verification_email_sent: "E-mail weryfikacyjny wysłany",
    failed_verification_email:
      "Nie udało się wysłać e-maila weryfikacyjnego. Spróbuj ponownie za chwilę. Konto pozostaje bez zmian.",
    profile_picture_updated: "Zdjęcie profilowe zaktualizowane",
    failed_save_profile_picture:
      "Nowe zdjęcie profilowe nie zostało zapisane. Spróbuj ponownie. Nadal wyświetla się poprzednie zdjęcie.",
    failed_upload_image: "Spróbuj ponownie.",
    valid_image_error:
      "Ten plik nie jest obsługiwanym obrazem. Użyj pliku JPEG, PNG lub WebP.",
    image_size_error:
      "Ten obraz przekracza limit 5 MB. Użyj mniejszego lub skompresowanego obrazu.",
    recovery_conflict:
      "Ten adres chroni już maksymalną liczbę 20 kont Aster. Użyj innego adresu.",
    copied_to_clipboard: "Skopiowano do schowka",
    address_copied_to_clipboard: "Skopiowano adres do schowka",
    offline: "Brak połączenia",
    offline_features_limited:
      "Jesteś teraz offline. Niektóre funkcje nie będą działać do czasu ponownego połączenia.",
    back_online: "Ponownie online",
    dont_ask_again: "Nie pytaj ponownie",
    enable: "Włącz",
    test: "Testuj",
    preview: "Podgląd",
    general: "Ogólne",
    name: "Nazwa",
    description: "Opis",
    color: "Kolor",
    rename: "Zmień nazwę",
    remove: "Usuń",
    apply: "Zastosuj",
    manage: "Zarządzaj",
    undo: "Cofnij",
    undo_all: "Cofnij wszystkie ({count})",
    send_now: "Wyślij teraz",
    create_subfolder: "Utwórz podfolder",
    mute_notifications: "Wycisz powiadomienia",
    unmute_notifications: "Wyłącz wyciszenie",
    notifications_muted: "Powiadomienia wyciszone",
    remove_lock: "Usuń blokadę",
    lock: "Zablokuj",
    folder_password_settings: "Ustawienia hasła",
    lock_all_folders: "Zablokuj wszystkie chronione foldery",
    lock_all_folders_description:
      "Blokuje wszystkie chronione foldery, które są teraz odblokowane",
    folder_locked_notice: "Folder zablokowany",
    folders_locked_notice: "Chronione foldery zablokowane",
    change_color: "Zmień kolor",
    delete_folder: "Usuń folder",
    edit_reschedule: "Edytuj i przełóż",
    reschedule: "Zmień termin",
    send_time_updated: "Zaktualizowano czas wysyłki",
    cancel_scheduled: "Anuluj zaplanowane",
    unlock_folder: "Odblokuj folder",
    lock_folder: "Zablokuj folder",
    extra_protection_layer: "Hasło folderu",
    lock_folder_description:
      "Do otwarcia folderu potrzebne będzie to hasło. Wiadomości w nim są szyfrowane tak samo jak reszta poczty.",
    unlock_folder_description:
      "Spowoduje to usunięcie hasła folderu. Wiadomości w nim zachowają to samo szyfrowanie.",
    lock_extra_security: "Hasło możesz usunąć w dowolnej chwili.",
    rename_folder: "Zmień nazwę folderu",
    rename_folder_description: "Wprowadź nową nazwę tego folderu",
    folder_name: "Nazwa folderu",
    move_folder: "Przenieś folder",
    move_folder_description: "Wybierz nowy folder nadrzędny",
    select_parent_folder: "Wybierz folder nadrzędny",
    top_level_no_parent: "Poziom główny (bez nadrzędnego)",
    parent_folder: "Folder nadrzędny",
    create_sublabel: "Utwórz etykietę podrzędną",
    move_label: "Przenieś etykietę",
    move_label_description: "Wybierz nową etykietę nadrzędną dla tej etykiety",
    select_parent_label: "Wybierz etykietę nadrzędną",
    parent_label: "Etykieta nadrzędna",
    no_parent_label: "Poziom główny (bez etykiety nadrzędnej)",
    failed_to_move_label:
      "Ta etykieta nie została przeniesiona. Spróbuj ponownie.",
    label_delete_keeps_sublabels:
      "Etykiety podrzędne nie są usuwane. Przechodzą o jeden poziom wyżej.",
    move_up: "Przenieś w górę",
    hide_from_sidebar: "Ukryj na pasku bocznym",
    show_in_sidebar: "Pokaż na pasku bocznym",
    hidden_from_sidebar: "Ukryty na pasku bocznym",
    alias_hidden_from_sidebar_toast: "Alias ukryty na pasku bocznym",
    alias_shown_in_sidebar_toast: "Alias widoczny na pasku bocznym",
    aliases_all_hidden_from_sidebar:
      "Wszystkie Twoje aliasy są ukryte na pasku bocznym.",
    labels_sorted_a_to_z: "Etykiety posortowane od A do Z",
    move_down: "Przenieś w dół",
    sort_a_to_z: "Sortuj od A do Z",
    folders_sorted_a_to_z: "Foldery posortowane od A do Z",
    move_to: "Przenieś do",
    change_folder_color: "Zmień kolor folderu",
    select_a_color: "Wybierz kolor",
    delete_folder_warning:
      "Folder zostanie usunięty. Tej operacji nie można cofnąć. Wiadomości z tego folderu pozostaną na koncie, ale nie będą już do niego przypisane.",
    delete_folder_subfolders:
      " Podfoldery zostaną przeniesione na najwyższy poziom.",
    delete_folder_confirm: "Czy na pewno chcesz usunąć folder",
    collapse_all: "Zwiń wszystko",
    expand_all: "Rozwiń wszystko",
    unsubscribed_successfully: "Pomyślnie zrezygnowano z subskrypcji",
    unsubscribe_error_manual:
      "Nie udało się automatycznie zrezygnować z subskrypcji. Aby zrezygnować na stronie nadawcy, wybierz Otwórz link.",
    one_click_unsubscribe_available: "Dostępna rezygnacja jednym kliknięciem",
    email_unsubscribe_available: "Dostępna rezygnacja przez e-mail",
    unsubscribe_link_available: "Dostępny link rezygnacji",
    folder_name_too_long:
      "Nazwy folderów mogą mieć maksymalnie {{max}} znaków. Użyj krótszej nazwy.",
    folder_already_exists: "Masz już folder o tej nazwie. Wybierz inną nazwę.",
    label_name_too_long:
      "Nazwy etykiet mogą mieć maksymalnie {{max}} znaków. Użyj krótszej nazwy.",
    label_already_exists: "Masz już etykietę o tej nazwie. Wybierz inną nazwę.",
    saved_at_time: "Zapisano o {{ time }}",
    saved_on_date: "Zapisano {{ date }}",
    now: "Teraz",
    new_message: "Nowa wiadomość",
    expand: "Rozwiń",
    collapse: "Zwiń",
    minimize: "Minimalizuj",
    fullscreen: "Pełny ekran",
    exit_fullscreen: "Wyjdź z pełnego ekranu",
    delete_draft: "Usuń szkic",
    remove_formatting: "Usuń formatowanie",
    remove_formatting_warning:
      "Przełączenie na zwykły tekst usuwa całe formatowanie z tej wersji roboczej i nie można go przywrócić. Inne wersje robocze pozostają bez zmian.",
    seconds: "sekundy",
    password_protected: "Chronione hasłem",
    open_menu: "Otwórz menu",
    collapse_sidebar: "Zwiń pasek boczny",
    expand_sidebar: "Rozwiń pasek boczny",
    close_menu: "Zamknij menu",
    keyboard_shortcuts: "Skróty klawiszowe",
    skip_to_content: "Przejdź do treści głównej",
    main_navigation: "Nawigacja główna",
    enable_shortcuts: "Włącz skróty",
    shortcuts_disabled_message:
      "Skróty klawiszowe są wyłączone. Aby z nich korzystać, włącz je w Ustawienia > Wygląd > Dostępność.",
    navigation: "Nawigacja",
    actions: "Akcje",
    global: "Globalne",
    search_emojis: "Szukaj emoji...",
    skin_tone: "Odcień skóry",
    skin_tone_default: "Domyślny",
    skin_tone_light: "Jasny",
    skin_tone_medium_light: "Średnio jasny",
    skin_tone_medium: "Średni",
    skin_tone_medium_dark: "Średnio ciemny",
    skin_tone_dark: "Ciemny",
    wrap: "Zawiń",
    unwrap: "Rozwiń",
    source_copied_to_clipboard: "Źródło skopiowane do schowka",
    phone: "Telefon",
    company: "Firma",
    street: "Ulica",
    city: "Miasto",
    state: "Województwo",
    country: "Kraj",
    birthday: "Urodziny",
    birthday_month: "Miesiąc",
    birthday_day: "Dzień",
    birthday_year_optional: "Rok (opcjonalnie)",
    notes: "Notatki",
    hide_notes: "Ukryj notatki",
    sender_note_load_failed: "Nie udało się wczytać notatki.",
    sender_note_save_failed: "Nie udało się zapisać notatki.",
    favorite: "Ulubiony",
    favorited: "Dodano do ulubionych",
    added_to_favorites: "Dodano do ulubionych",
    removed_from_favorites: "Usunięto z ulubionych",
    favorites: "Ulubione",
    has_email: "Ma e-mail",
    has_phone: "Ma telefon",
    has_company: "Ma firmę",
    recently_added: "Ostatnio dodane",
    sort: "Sortuj",
    delete_contact: "Usuń kontakt",
    delete_selected_contacts: "Usuń zaznaczone kontakty",
    search_contacts: "Szukaj kontaktów...",
    later_today: "Później dzisiaj",
    tomorrow: "Jutro",
    this_weekend: "W ten weekend",
    next_week: "W przyszłym tygodniu",
    next_month: "W przyszłym miesiącu",
    tomorrow_morning: "Jutro rano",
    in_one_hour: "Za godzinę",
    tonight: "Dziś wieczorem",
    tomorrow_afternoon: "Jutro po południu",
    monday_morning: "W poniedziałek rano",
    search_senders: "Szukaj nadawców...",
    no_senders_found: "Nie znaleziono nadawców",
    no_emails_to_process: "Brak e-maili do przetworzenia",
    archive_emails_from_sender: "Archiwizuj e-maile od nadawcy",
    delete_emails_from_sender: "Usuń e-maile od nadawcy",
    move_emails_from_sender: "Przenieś e-maile od nadawcy",
    compose_new_email: "Napisz nowy e-mail",
    refresh_inbox: "Odśwież skrzynkę odbiorczą",
    inbox_refreshed: "Skrzynka odbiorcza odświeżona",
    upgrade_plan: "Ulepsz plan",
    alias_limit_reached: "Osiągnięto limit aliasów",
    delete_alias: "Usuń alias",
    delete_domain: "Usuń domenę",
    delete_address: "Usuń adres",
    copy_address: "Kopiuj adres",
    copy_value: "Kopiuj wartość",
    enter_password_prompt: "Wprowadź hasło",
    two_fa_code_placeholder: "6-cyfrowy kod 2FA",
    export_private_key: "Eksportuj klucz prywatny",
    regenerate_recovery_codes: "Wygeneruj ponownie kody odzyskiwania",
    search_index: "Indeks wyszukiwania",
    deleting: "Usuwanie...",
    search_forwarding_rules: "Szukaj reguł przekierowania...",
    search_allowlist: "Szukaj na liście dozwolonych...",
    search_blocked_senders: "Szukaj zablokowanych nadawców...",
    enter_email_to_block: "Wprowadź adres e-mail do zablokowania...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Weryfikowanie...",
    continue: "Kontynuuj",
    processing: "Przetwarzanie...",
    action_cannot_be_undone: "Tej operacji nie można cofnąć.",
    discard_changes_title: "Odrzucić zmiany?",
    discard_changes_message:
      "Zmiany nie zostały zapisane. Jeśli teraz zamkniesz, utracisz je.",
    select_placeholder: "Wybierz...",
    processing_count: "Przetwarzanie {{completed}} z {{total}}...",
    add_to_contacts: "Dodaj do kontaktów",
    work: "Praca",
    personal: "Osobiste",
    family: "Rodzina",
    other: "Inne",
    basic: "Podstawowe",
    details: "Szczegóły",
    address: "Adres",
    social: "Społeczności",
    photo: "Zdjęcie",
    files: "Pliki",
    fields: "Pola",
    first_name: "Imię",
    last_name: "Nazwisko",
    email: "E-mail",
    job_title: "Stanowisko",
    postal_code: "Kod pocztowy",
    website: "Strona internetowa",
    first_name_placeholder: "Jan",
    last_name_placeholder: "Kowalski",
    middle_name: "Drugie imię",
    title: "Tytuł",
    name_suffix: "Sufiks nazwiska",
    phonetic_first_name: "Fonetyczne imię",
    phonetic_middle_name: "Fonetyczne drugie imię",
    phonetic_last_name: "Fonetyczne nazwisko",
    nickname: "Pseudonim",
    role: "Stanowisko",
    department: "Dział",
    comment: "Komentarz",
    pronouns: "Zaimki",
    dates: "Daty",
    related_people: "Powiązane osoby",
    related_person: "Powiązana osoba",
    event: "Wydarzenie",
    instant_messenger: "Komunikator",
    social_networks: "Sieci społecznościowe",
    websites: "Strony internetowe",
    instant_messengers: "Komunikatory",
    add_more: "Dodaj kolejny",
    hide: "Ukryj",
    username: "Nazwa użytkownika",
    identity: "Tożsamość",
    communication: "Komunikacja",
    web_security: "Sieć i bezpieczeństwo",
    type_home: "Domowy",
    type_work: "Służbowy",
    type_other: "Inny",
    type_personal: "Osobisty",
    type_custom: "Niestandardowy",
    custom_label: "Etykieta",
    share_as_text: "Udostępnij jako tekst",
    share_as_vcard: "Udostępnij jako vCard",
    importing_progress: "Importowanie {{current}} z {{total}}",
    entry_type: "Typ",
    add_address: "Dodaj adres",
    type_mobile: "Komórkowy",
    type_fax: "Faks",
    type_pager: "Pager",
    type_anniversary: "Rocznica",
    type_graduation: "Ukończenie szkoły",
    type_wedding: "Ślub",
    type_assistant: "Asystent",
    type_manager: "Menedżer",
    type_spouse: "Małżonek",
    type_partner: "Partner",
    type_child: "Dziecko",
    type_parent: "Rodzic",
    type_sibling: "Rodzeństwo",
    type_friend: "Przyjaciel",
    type_relative: "Krewny",
    type_mother: "Matka",
    type_father: "Ojciec",
    type_brother: "Brat",
    type_sister: "Siostra",
    relations: "Relacje",
    add_relation: "Dodaj relację",
    remove_relation: "Usuń relację",
    relation_type: "Typ relacji",
    social_link_placeholder: "Link lub nazwa użytkownika",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Prywatny",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@example.com",
    phone_placeholder: "+48 123 456 789",
    company_placeholder: "Firma Sp. z o.o.",
    job_title_placeholder: "Inżynier oprogramowania",
    notes_placeholder: "Dodaj notatki o tym kontakcie...",
    address_placeholder: "ul. Główna 123",
    city_placeholder: "Warszawa",
    state_placeholder: "Mazowieckie",
    postal_code_placeholder: "00-001",
    country_placeholder: "Polska",
    website_placeholder: "https://example.com",
    delete_contact_confirmation:
      "Usunąć {{name}}? Tej operacji nie można cofnąć.",
    delete_contacts_confirmation:
      "Czy na pewno chcesz usunąć {{count}} kontakt(ów)? Tej operacji nie można cofnąć.",
    add_new_field_type: "Dodaj nowy typ pola",
    field_name_placeholder: "Nazwa pola...",
    skip: "Pomiń",
    password_strength_weak: "Słabe",
    password_strength_fair: "Średnie",
    password_strength_strong: "Silne",
    password_strength_very_secure: "Bardzo bezpieczne",
    password_strength_very_secure_tip:
      "Twoje hasło jest na tyle długie i unikalne, że trudno je odgadnąć.",
    selected: "zaznaczono",
    are_you_sure: "Czy na pewno?",
    go_back: "Wróć",
    continue_anyway: "Kontynuuj mimo to",
    set_as_default: "Ustaw jako domyślne",
    billing_alert_body:
      "Twoja płatność się nie powiodła. Dostęp wkrótce zostanie ograniczony.",
    billing_alert_body_days:
      "Twoja płatność się nie powiodła. Dostęp zostanie ograniczony za {{days}} dni.",
    billing_alert_action: "Zapłać",
    billing_confirm_body:
      "Twój bank wymaga zatwierdzenia następnej płatności. Zatwierdź ją, aby Twój plan pozostał aktywny.",
    billing_confirm_action: "Zatwierdź płatność",
    dismiss: "Odrzuć",
    web_sandbox_off_title:
      "Treści internetowe działają bez piaskownicy systemowej",
    web_sandbox_off_body:
      "Na tym komputerze Aster Mail nie może uruchomić piaskownicy bubblewrap, więc treści internetowe działają bez niej. Aby ją ponownie włączyć, zainstaluj pakiet bubblewrap, zezwól na nieuprzywilejowane przestrzenie nazw użytkowników i uruchom ponownie Aster Mail.",
    load_content: "Załaduj",
    open_link: "Otwórz link",
    zoom_in: "Powiększ",
    zoom_out: "Pomniejsz",
    zoom_to_fit: "Dopasuj do okna",
    no_icon: "Brak ikony",
    icon_group_essentials: "Podstawowe",
    icon_group_mail: "Poczta",
    icon_group_money: "Pieniądze",
    icon_group_work: "Praca",
    icon_group_school: "Szkoła",
    color_red: "Czerwony",
    color_orange: "Pomarańczowy",
    color_amber: "Bursztynowy",
    color_yellow: "Żółty",
    color_lime: "Limonkowy",
    color_green: "Zielony",
    color_emerald: "Szmaragdowy",
    color_teal: "Morski",
    color_cyan: "Cyjan",
    color_sky: "Błękitny",
    color_blue: "Niebieski",
    color_indigo: "Indygo",
    color_violet: "Fioletowy",
    color_purple: "Purpurowy",
    color_fuchsia: "Fuksja",
    color_pink: "Różowy",
    color_rose: "Różany",
    color_custom: "Własny kolor",
    color_brightness: "Jasność",
    color_hex: "Kolor szesnastkowy",
    color_hex_invalid: "Wpisz kolor szesnastkowy, np. #3b82f6",
    tag_icon_tag: "Etykieta",
    tag_icon_folder: "Folder",
    tag_icon_star: "Gwiazdka",
    tag_icon_bookmark: "Zakładka",
    tag_icon_flag: "Flaga",
    tag_icon_check: "Znacznik",
    tag_icon_bell: "Dzwonek",
    tag_icon_heart: "Serce",
    tag_icon_sparkles: "Iskry",
    tag_icon_fire: "Ogień",
    tag_icon_bolt: "Błyskawica",
    tag_icon_clock: "Zegar",
    tag_icon_info: "Informacje",
    tag_icon_warning: "Ostrzeżenie",
    tag_icon_envelope: "Koperta",
    tag_icon_at: "Małpa",
    tag_icon_chat: "Czat",
    tag_icon_send: "Wyślij",
    tag_icon_draft: "Wersja robocza",
    tag_icon_document: "Dokument",
    tag_icon_archive: "Archiwum",
    tag_icon_trash: "Kosz",
    tag_icon_shield: "Tarcza",
    tag_icon_lock: "Kłódka",
    tag_icon_eye_slash: "Ukryte",
    tag_icon_currency: "Waluta",
    tag_icon_money: "Pieniądze",
    tag_icon_bank: "Bank",
    tag_icon_card: "Karta",
    tag_icon_wallet: "Portfel",
    tag_icon_receipt: "Paragon",
    tag_icon_chart: "Wykres",
    tag_icon_cart: "Koszyk",
    tag_icon_gift: "Prezent",
    tag_icon_ticket: "Bilet",
    tag_icon_crypto: "Krypto",
    tag_icon_briefcase: "Teczka",
    tag_icon_building: "Budynek",
    tag_icon_user: "Osoba",
    tag_icon_users: "Osoby",
    tag_icon_calendar: "Kalendarz",
    tag_icon_clipboard: "Schowek",
    tag_icon_presentation: "Prezentacja",
    tag_icon_trophy: "Puchar",
    tag_icon_code: "Kod",
    tag_icon_key: "Klucz",
    tag_icon_link: "Łącze",
    tag_icon_graduation: "Biret",
    tag_icon_book: "Książka",
    tag_icon_pencil: "Ołówek",
    tag_icon_calculator: "Kalkulator",
    tag_icon_beaker: "Zlewka",
    tag_icon_language: "Język",
    pronouns_placeholder: "ona/jej, on/jego",
    tag_icon_package: "Paczka",
    tag_icon_home: "Dom",
    tag_icon_truck: "Ciężarówka",
    tag_icon_map_pin: "Pinezka mapy",
    tag_icon_camera: "Aparat",
    tag_icon_music: "Muzyka",
    tag_icon_cloud: "Chmura",
    tag_icon_sun: "Słońce",
    tag_icon_moon: "Księżyc",
    tag_icon_globe: "Globus",
    tag_icon_phone: "Telefon",
    tag_icon_news: "Wiadomości",
    tag_icon_bulb: "Żarówka",
    tag_icon_tools: "Narzędzia",
    tag_icon_ban: "Zablokowane",
    icon_group_everyday: "Codzienne",
    random: "Losowe",
    custom: "Niestandardowe",
    standard: "Standardowe",
    host: "Host",
    value: "Wartość",
    priority: "Priorytet",
    instructions: "Instrukcje",
    tip: "Wskazówka",
    step_x_of_y: "Krok {{current}} z {{total}}",
    not_detected: "Nie wykryto",
    navigate: "Nawiguj",
    commands_count: "{{count}} poleceń",
    commands_count_one: "{{count}} polecenie",
    commands_count_few: "{{count}} polecenia",
    no_commands_found: "Nie znaleziono poleceń",
    type_command_or_search: "Wpisz polecenie lub szukaj...",
    failed_to_load_emails:
      "Skrzynka odbiorcza się nie załadowała. Pociągnij w dół, aby odświeżyć, lub spróbuj ponownie. Poczta na serwerze jest bezpieczna.",
    no_emails_match_criteria: "Żadne e-maile nie pasują do tych kryteriów",
    failed_to_update_emails:
      "Te zmiany nie zostały zapisane. Spróbuj ponownie. Same wiadomości są bez zmian.",
    failed_to_archive_emails:
      "Archiwizowanie nie zostało ukończone. Spróbuj ponownie. Wiadomości nadal są w skrzynce odbiorczej.",
    failed_to_unarchive_emails:
      "Przenoszenie do skrzynki odbiorczej nie zostało ukończone. Spróbuj ponownie. Wiadomości nadal są w archiwum.",
    keyboard_shortcut_label: "Skrót klawiaturowy: {shortcut}",
    something_went_wrong_try_again:
      "Coś poszło nie tak. Spróbuj ponownie za chwilę.",
    something_went_wrong: "Wystąpił błąd.",
    unexpected_error_refresh:
      "Coś poszło nie tak. Odśwież stronę, aby kontynuować.",
    unsupported_browser: "Przeglądarka nie jest obsługiwana.",
    unsupported_browser_detail: "Spróbuj innej przeglądarki.",
    try_again: "Spróbuj ponownie",
    view_status: "Zobacz status",
    error_details: "Szczegóły błędu",
    unable_to_display_email:
      "Nie udało się wyświetlić tej wiadomości w tej chwili.",
    email_render_error:
      "Nie udało się wyświetlić tej wiadomości na tym urządzeniu. Otwórz ją ponownie lub wyświetl źródło. Skrzynka odbiorcza jest bez zmian.",
    unable_to_load_composer: "Edytor się nie załadował.",
    composer_load_error:
      "Edytor się nie załadował. Zamknij to okno i otwórz je ponownie. Wersja robocza jest zapisana.",
    enter_field_value: "Wprowadź {{field}}...",
    no_matching_labels: "Brak pasujących etykiet",
    and: "i",
    emails_marked_as_read: "{{count}} e-mail(i) oznaczonych jako przeczytane",
    emails_archived: "{{count}} e-mail(i) zarchiwizowanych",
    emails_moved_to_trash: "{{count}} e-mail(i) przeniesionych do kosza",
    emails_starred: "{{count}} e-mail(i) oznaczonych gwiazdką",
    emails_unstarred: "{{count}} e-mail(i) odznaczonych z gwiazdki",
    emails_permanently_deleted: "{{count}} e-mail(i) trwale usuniętych",
    drafts_deleted: "{{count}} szkic(ów) trwale usuniętych",
    spam_emails_moved_to_trash:
      "{{count}} wiadomości spam przeniesiono do kosza",
    trash_already_empty: "Kosz jest już pusty",
    remaining: "pozostało",
    creating: "Tworzenie...",
    adding: "Dodawanie...",
    checking: "Sprawdzanie...",
    host_name: "Nazwa hosta",
    dns_required: "Wymagane",
    dns_recommended: "Zalecane",
    dns_required_tip:
      "Ten rekord jest potrzebny, aby poczta w Twojej domenie działała. Dodaj go u swojego dostawcy DNS, a następnie zweryfikuj.",
    dns_recommended_tip:
      "Opcjonalny. Ten rekord poprawia dostarczanie i bezpieczeństwo, ale poczta działa też bez niego.",
    dns_check_txt_tip:
      "Potwierdza, że domena należy do Ciebie. Aster szuka tego rekordu, aby to sprawdzić.",
    dns_check_mx_tip:
      "Kieruje pocztę przychodzącą dla Twojej domeny do Aster. Bez niego nie możesz odbierać poczty.",
    dns_check_spf_tip:
      "Zawiera listę serwerów, które mogą wysyłać pocztę z Twojej domeny, dzięki czemu rzadziej trafia ona do spamu.",
    dns_check_dkim_tip:
      "Dodaje podpis do wysyłanej poczty, aby odbiorcy mogli sprawdzić, że nie została zmieniona.",
    dns_check_dmarc_tip:
      "Informuje odbiorców, co zrobić z pocztą, która nie przejdzie kontroli SPF lub DKIM.",
    dns_status_verified: "Zweryfikowano",
    dns_status_warning: "Jeszcze nie skonfigurowano",
    dns_status_failed: "Brak rekordu",
    dns_status_verified_note: "Aster znalazł ten rekord i jest on poprawny.",
    dns_status_warning_note:
      "Aster nie znalazł jeszcze tego rekordu. Dodaj go u swojego dostawcy DNS, a następnie zweryfikuj.",
    dns_status_failed_note:
      "Ten rekord wcześniej działał, ale teraz Aster nie może go znaleźć. Dodaj go ponownie u swojego dostawcy DNS.",
    dns_caveat_mx_replaces_existing:
      "To zastapi istniejace rekordy MX. Usun rekordy MX poprzedniego dostawcy poczty, inaczej nowa poczta nie dotrze do Aster.",
    dns_caveat_spf_single_record_other_senders:
      "Domena może mieć tylko jeden rekord TXT zaczynający się od v=spf1. Jeśli już go masz, dodaj do niego {{include}} zamiast tworzyć drugi.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Dodaj to na koncu, gdy SPF i DKIM sa juz zweryfikowane. Zbyt wczesna publikacja moze wyslac twoja wlasna poczte do spamu.",
    dns_caveat_dkim_long_value:
      "Ta wartość ma ponad 255 znaków. Niektórzy dostawcy DNS, na przykład Shopify, nie przyjmują tak długich wartości. Jeśli Twój ją odrzuci, użyj krótszego klucza.",
    dkim_short_key_button: "Użyj krótszego klucza",
    dkim_short_key_confirm:
      "Aster zastąpi klucz DKIM tej domeny kluczem 1024-bitowym, który mieści się w 255 znakach. Zmieni się nazwa i wartość rekordu, więc dodaj nowy rekord u dostawcy DNS i usuń stary.",
    dkim_short_key_confirm_button: "Zastąp klucz",
    dkim_short_key_working: "Zastępowanie klucza",
    dkim_short_key_done:
      "Utworzono nowy klucz DKIM. Dodaj nowy rekord u dostawcy DNS.",
    dkim_short_key_done_auto:
      "Utworzono nowy klucz DKIM i opublikowano go w Twoim DNS.",
    dkim_short_key_wait: "Odczekaj kilka sekund i spróbuj ponownie.",
    dns_propagation_note: "Propagacja zmian DNS może potrwać do 48 godzin",
    post: "Opublikuj",
    link_copied: "Link skopiowany do schowka",
    invite_sent: "Zaproszenie wysłane",
    sent_copy_missing:
      "E-mail wysłany, ale nie udało się zapisać kopii w folderze Wysłane.",
    email_sent: "E-mail wysłany.",
    undo_send_already_sent: "Nie udało się cofnąć. Już wysłano.",
    undo_send_failed: "Nie udało się cofnąć. Spróbuj ponownie.",
    draft_saved_as_copy:
      "Ta wersja robocza zmieniła się w innym miejscu, więc Twój tekst zapisano jako nową wersję roboczą.",
    draft_held_for_account:
      "Ta wersja robocza należy do innego konta. Przełącz się z powrotem na to konto, aby ją zapisać.",
    undo_send_other_account:
      "Aby cofnąć tę wiadomość, przełącz się z powrotem na konto, z którego została wysłana.",
    scheduled_edit_other_account:
      "Aby edytować tę zaplanowaną wiadomość, przełącz się z powrotem na konto, które ją zaplanowało.",
    undo_send_held_for_account:
      "Wiadomość nie została wysłana. Otworzy się ponownie po powrocie na konto, na którym została napisana.",
    send_now_other_account:
      "Aby wysłać tę wiadomość teraz, przełącz się z powrotem na konto, na którym została napisana.",
    draft_account_unknown:
      "Aster nie może ustalić, do którego konta należy ta wersja robocza, więc nie została zapisana. Skopiuj wiadomość przed jej zamknięciem.",
    send_reopened_on_switch:
      "Wiadomość nie została wysłana, ponieważ przełączono konto. Otwarto ją ponownie, aby można ją było sprawdzić i wysłać.",
    send_lost_on_switch:
      "Wysyłana wiadomość została anulowana podczas przełączania konta, a Aster nie mógł jej ponownie otworzyć.",
    undo_send_opens_in_mailbox:
      "Twoja wiadomość nie została wysłana. Aster otworzy ją ponownie, gdy tylko będzie to możliwe.",
    send_kept_as_draft:
      "Twoja wiadomość nie została wysłana, ponieważ konto jest nadal przełączane. Pozostaje otwarta jako wersja robocza, więc możesz ją wysłać za chwilę.",
    held_send_attachments_missing:
      "Wiadomość została ponownie otwarta, ale nie udało się zachować załączników. Dodaj je ponownie przed wysłaniem.",
    undo_send_account_unknown:
      "Wiadomość nie została wysłana. Aster nie może ustalić, do którego konta należy, więc nie można jej ponownie otworzyć.",
    undo_send_failed_offline: "Nie udało się cofnąć. Sprawdź połączenie.",
    undo_send_too_late:
      "Ta wiadomość została już wysłana i nie można jej wycofać.",
    email_sent_successfully: "E-mail wysłany pomyślnie",
    scheduled_email_cancelled: "Zaplanowany e-mail anulowany",
    scheduled_cancel_draft_failed:
      "Nie udało się zapisać wersji roboczej, więc ten e-mail nadal jest zaplanowany. Spróbuj ponownie.",
    scheduled_discard_warning:
      "Nie można zapisać wersji roboczej tego e-maila. Jeśli anulujesz go bez zapisywania, nie odzyskasz jego treści.",
    scheduled_cancel_without_saving: "Anuluj bez zapisywania",
    scheduled_cancel_failed:
      "Nie anulowano tej zaplanowanej wiadomości. Spróbuj ponownie.",
    scheduled_cancel_partial:
      "Nie anulowano niektórych zaplanowanych wiadomości. Spróbuj ponownie.",
    email_snoozed: "E-mail odłożony",
    email_unsnoozed: "E-mail przywrócony z odłożenia",
    failed_to_snooze:
      "Ta wiadomość nie została odłożona. Spróbuj ponownie. Nadal jest w skrzynce odbiorczej.",
    failed_to_unsnooze:
      "Ta wiadomość nie wróciła do skrzynki odbiorczej. Spróbuj ponownie.",
    conversation_moved_to_trash: "Rozmowa przeniesiona do kosza",
    conversation_archived: "Rozmowa zarchiwizowana",
    conversation_marked_as_spam: "Rozmowa oznaczona jako spam",
    failed_to_mark_as_spam:
      "Ta wiadomość nie została przeniesiona do spamu. Spróbuj ponownie.",
    failed_to_snooze_conversations:
      "Te wątki nie zostały odłożone. Spróbuj ponownie.",
    marked_as_read_toast: "Oznaczono jako przeczytane",
    marked_as_unread_toast: "Oznaczono jako nieprzeczytane",
    email_permanently_deleted: "E-mail trwale usunięty",
    pinned_toast: "Przypięto",
    unpinned_toast: "Odpięto",
    starred_toast: "Oznaczono gwiazdką",
    unstarred_toast: "Odznaczono gwiazdkę",
    restored_from_trash: "Przywrócono z kosza",
    marked_as_not_spam: "Oznaczono jako nie spam",
    moved_to_inbox_toast: "Przeniesiono do skrzynki odbiorczej",
    copied_successfully: "Skopiowano pomyślnie",
    unlock: "Odblokuj",
    regenerate: "Wygeneruj ponownie",
    recipient: "Odbiorca",
    sending_soon: "Wysyłanie wkrótce...",
    in_x_minutes: "Za {{count}} minut(ę)",
    never: "Nigdy",
    just_now: "Właśnie teraz",
    today: "Dziś",
    yesterday: "Wczoraj",
    today_at_time: "Dziś o {{time}}",
    yesterday_at_time: "Wczoraj o {{time}}",
    tomorrow_at_time: "Jutro o {{time}}",
    date_at_time: "{{date}} o {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "Czas odłożenia tej wiadomości się zakończył.",
    minutes_remaining: "Pozostało {{count}} min",
    hours_remaining: "Pozostało {{count}} godz.",
    days_remaining: "Pozostało {{count}} dni",
    weeks_remaining: "Pozostało {{count}} tyg.",
    minutes_ago_short: "{{count}} min temu",
    hours_ago_short: "{{count}} godz. temu",
    days_ago_short: "{{count}} d temu",
    weeks_ago_short: "{{count}} tyg. temu",
    months_ago_short: "{{count}} mies. temu",
    years_ago_short: "{{count}} l. temu",
    x_days_ago: "{{count}} dni temu",
    minutes_ago_long: "{{count}} minut(y) temu",
    hours_ago_long: "{{count}} godzin(y) temu",
    days_ago_long: "{{count}} dni temu",
    weeks_ago_long: "{{count}} tygodni(e) temu",
    months_ago_long: "{{count}} miesięcy temu",
    active: "Aktywne",
    paused: "Wstrzymane",
    unnamed_contact: "Kontakt bez nazwy",
    unnamed: "Bez nazwy",
    same_email: "Ten sam e-mail",
    same_phone: "Ten sam telefon",
    unknown: "Nieznany",
    text_type: "Tekst",
    date_type: "Data",
    number_type: "Liczba",
    phone_type: "Telefon",
    email_type: "E-mail",
    failed_to_fetch_contacts:
      "Kontakty się nie wczytały. Spróbuj ponownie. Zapisane kontakty są bezpieczne.",
    failed_to_delete_contact:
      "Ten kontakt nie został usunięty. Spróbuj ponownie.",
    contact_deleted: "Kontakt usunięty",
    contact_saved: "Kontakt zapisany",
    contact_created: "Kontakt utworzony",
    failed_to_create_contact: "Spróbuj ponownie.",
    failed_to_save_contact:
      "Zmiany w tym kontakcie nie zostały zapisane. Spróbuj ponownie. Wcześniejsza wersja nadal jest dostępna.",
    failed_to_delete_contacts:
      "Te kontakty nie zostały usunięte. Spróbuj ponownie.",
    failed_to_update_favorites:
      "Ulubione nie zostały zaktualizowane. Spróbuj ponownie.",
    failed_to_read_file: "Nie udało się odczytać tego pliku. Spróbuj z innym.",
    import_failed:
      "Import nie został ukończony. Spróbuj ponownie. Istniejące dane są bez zmian.",
    scan_failed: "Spróbuj ponownie.",
    failed_to_load_custom_fields:
      "Te pola niestandardowe się nie wczytały. Spróbuj ponownie.",
    failed_to_create_field:
      "To pole niestandardowe nie zostało zapisane. Spróbuj ponownie.",
    delete_custom_field_title: "Usunąć pole niestandardowe?",
    delete_custom_field_message:
      "Usunięcie tego pola usuwa też jego wartości ze wszystkich kontaktów. Tej operacji nie można cofnąć.",
    failed_to_delete_field:
      "To pole niestandardowe nie zostało usunięte. Spróbuj ponownie.",
    failed_to_save_value:
      "Zmiana nie została zapisana. Spróbuj ponownie. Poprzednia wartość nadal obowiązuje.",
    never_synced: "Nigdy nie zsynchronizowano",
    last_sync_successful: "Ostatnia synchronizacja udana",
    last_sync_failed:
      "Ostatnia synchronizacja nie została zakończona. Aster ponowi próbę automatycznie.",
    failed_to_forward:
      "Przekazanie nie zostało wysłane. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_schedule:
      "Harmonogram nie został zapisany. Spróbuj ponownie. Szkic jest bezpieczny.",
    sync_failed:
      "Synchronizacja nie została zakończona. Aster ponowi próbę automatycznie. Poczta po obu stronach jest bezpieczna.",
    clearing: "Czyszczenie...",
    clear: "Wyczyść",
    clear_all: "Wyczyść wszystko",
    loading_more: "Ładowanie więcej...",
    verify: "Zweryfikuj",
    add_domain: "Dodaj domenę",
    removed_from_folder: "Usunięto z {{folder}}",
    moved_to_folder: "Przeniesiono do {{folder}}",
    removed_label: "Usunięto etykietę {{label}}",
    added_label: "Dodano etykietę {{label}}",
    spam_emails_permanently_deleted:
      "{{count}} spam e-mail(i) trwale usuniętych",
    trash_emptied: "Kosz opróżniony",
    spam_empty_failed:
      "Nie udało się opróżnić folderu Spam. Spróbuj ponownie za chwilę. Nic nie zostało usunięte.",
    conversations_marked_as_spam_bulk:
      "{{count}} rozmów(y) oznaczonych jako spam",
    conversations_restored_bulk: "{{count}} rozmów(y) przywróconych",
    failed_to_restore_conversations:
      "Te wątki nie zostały przywrócone. Spróbuj ponownie.",
    conversations_snoozed_bulk: "{{count}} rozmów(y) odłożonych",
    conversations_marked_as_read_bulk:
      "{{count}} rozmów(y) oznaczonych jako przeczytane",
    conversations_marked_as_unread_bulk:
      "{{count}} rozmów(y) oznaczonych jako nieprzeczytane",
    conversations_removed_from_folder:
      "{{count}} rozmów(y) usuniętych z {{folder}}",
    conversations_moved_to_folder:
      "{{count}} rozmów(y) przeniesionych do {{folder}}",
    conversations_removed_label:
      "{{count}} rozmów(y): usunięto etykietę {{label}}",
    conversations_added_label: "{{count}} rozmów(y): dodano etykietę {{label}}",
    already_in_folder: "Już w {{folder}}",
    cannot_move_from_view: "Nie możesz przenosić wiadomości z tego widoku.",
    already_has_label: "Już oznaczono etykietą {{label}}",
    contact_details: "Szczegóły kontaktu",
    history: "Historia",
    all_mail: "Cała poczta",
    import_contacts: "Importuj kontakty",
    import_contacts_short: "Importuj",
    import_choose_file_desc:
      "Wybierz plik do importu kontaktów. Obsługiwane formaty: vCard (.vcf) i CSV.",
    click_to_select_file: "Kliknij, aby wybrać plik",
    or_drag_and_drop: "lub przeciągnij i upuść",
    map_csv_columns: "Przypisz kolumny CSV do pól kontaktów:",
    import_complete: "Import zakończony",
    contacts_imported_desc: "Twoje kontakty zostały zaimportowane",
    importing: "Importowanie...",
    imported: "Zaimportowano",
    skipped: "Pominięto",
    failed: "Niepowodzenie",
    disable: "Wyłącz",
    sync: "Synchronizuj",
    unknown_time: "nieznany czas",
    relationship: "Relacja",
    no_contact_selected: "Nie wybrano kontaktu",
    select_contact_hint: "Wybierz kontakt z listy, aby zobaczyć szczegóły",
    export_all: "Eksportuj wszystko",
    no_contacts: "Brak kontaktów",
    failed_to_load_contacts: "Nie wczytano kontaktów.",
    mass_email_limited: "Dodano tylko pierwsze {{count}} adresów.",
    add_contacts_hint: "Dodaj kontakty, aby rozpocząć",
    add_contact: "Dodaj kontakt",
    file_too_large:
      "Ten plik ma {{size}} MB, co przekracza limit. Warto wybrać mniejszy.",
    delete_failed: "Spróbuj ponownie.",
    download_failed: "Pobieranie nie zostało ukończone. Spróbuj ponownie.",
    download_complete: "Pobieranie zakończone",
    downloaded_file: "Pobrano {{file_name}}",
    open_file: "Otwórz",
    show_in_folder: "Pokaż w folderze",
    show_in_finder: "Pokaż w Finderze",
    download_open_failed:
      "Nie można otworzyć tego pliku. Mógł zostać przeniesiony lub usunięty.",
    download_reveal_failed:
      "Nie można pokazać tego pliku. Mógł zostać przeniesiony lub usunięty.",
    attachment_locked:
      "Nie można otworzyć tego załącznika, ponieważ jego klucz szyfrowania nie jest dostępny na tym urządzeniu.",
    attachment_content_mismatch:
      "Ten załącznik nie pasuje do wiadomości, z którą został dostarczony, dlatego nie został otwarty.",
    attach_public_key: "Dołącz klucz publiczny",
    no_public_key_for_address: "Brak klucza publicznego dla tego adresu",
    public_key_not_attached:
      "Klucz publiczny nie jest dostępny dla tego adresu, więc nie został dołączony",
    scheduled_no_public_key:
      "Zaplanowane wiadomości nie zawierają Twojego klucza publicznego",
    scheduled_no_priority: "Zaplanowane wiadomości nie zawierają priorytetu",
    scheduled_no_attachments:
      "Zaplanowane wiadomości nie mogą jeszcze zawierać załączników. Wyślij teraz lub usuń pliki, aby zaplanować.",
    scheduled_connected_account:
      "Wysyłanie zaplanowane nie jest dostępne dla połączonych kont. Wyślij tę wiadomość teraz albo wybierz adres Aster.",
    connected_account_no_protection:
      "Z połączonych kont nie można wysyłać wiadomości zaszyfrowanych, chronionych hasłem ani wygasających. Aby wysłać tę wiadomość, wybierz adres Aster lub wyłącz te opcje.",
    message_expiry_passed:
      "Czas wygaśnięcia tej wiadomości już minął. Wybierz nowy lub go usuń, a następnie wyślij ponownie.",
    draft_options_need_upgrade:
      "Twój plan nie obejmuje wygasania ani hasła ustawionych w tej wersji roboczej. Przed wysłaniem zmień plan na wyższy albo usuń te opcje.",
    reply_password_unsupported:
      "Szybkie odpowiedzi nie obsługują hasła wiadomości. Aby zachować hasło, otwórz tę odpowiedź z wersji roboczych. Aby wysłać ją tutaj, usuń hasło.",
    message_changed_before_send:
      "Twoja wiadomość zmieniła się przed wysłaniem i nie została wysłana. Sprawdź ją i spróbuj ponownie.",
    quick_reply_options_unsupported:
      "Szybkie odpowiedzi nie obsługują hasła ani wygasania wiadomości. Aby je zachować, otwórz tę odpowiedź z wersji roboczych i wyślij ją stamtąd.",
    quick_reply_schedule_unsupported:
      "Szybkich odpowiedzi nie można zaplanować. Aby zachować zaplanowaną godzinę, otwórz tę odpowiedź z wersji roboczych i wyślij ją stamtąd.",
    draft_options_missing:
      "Hasło lub wygasanie tej wersji roboczej nie jest już ustawione. Wersja robocza została zmieniona na innym urządzeniu lub w starszej wersji aplikacji. Sprawdź te opcje przed wysłaniem.",
    draft_options_send_title: "Wysłać bez tych opcji?",
    draft_options_send_both:
      "Ta wersja robocza została zapisana z hasłem i datą wygaśnięcia, ale nie ma ich w tej kopii. Aby je zachować, anuluj i ustaw je ponownie.",
    draft_options_send_password:
      "Ta wersja robocza została zapisana z hasłem, ale nie ma go w tej kopii. Aby je zachować, anuluj i ustaw je ponownie.",
    draft_options_send_expiry:
      "Ta wersja robocza została zapisana z datą wygaśnięcia, ale nie ma jej w tej kopii. Aby ją zachować, anuluj i ustaw ją ponownie.",
    draft_options_send_confirm: "Wyślij bez opcji",
    draft_files_missing:
      "Nie udało się wczytać lub zapisać niektórych plików z tej wersji roboczej. Przed wysłaniem sprawdź, czy potrzebne pliki są załączone.",
    draft_files_missing_named:
      "Nie udało się wczytać lub zapisać tych plików: {{names}}. Przed wysłaniem sprawdź, czy potrzebne pliki są załączone.",
    draft_files_missing_count:
      "Liczba plików, których nie udało się wczytać lub zapisać: {{count}}. Przed wysłaniem sprawdź, czy potrzebne pliki są załączone.",
    draft_files_send_title: "Wysłać bez brakujących plików?",
    draft_files_options_send_title: "Wysłać bez tych opcji i plików?",
    draft_files_send_confirm: "Wyślij bez nich",
    draft_origin_notice: "Aster Mail nie może potwierdzić, że ta wersja robocza została napisana przez Ciebie. Przed wysłaniem sprawdź odbiorców, treść i pliki.",
    draft_origin_send_title: "Wysłać tę wersję roboczą?",
    draft_origin_send_message: "Aster Mail nie może potwierdzić, że ta wersja robocza została napisana przez Ciebie. Wyślij ją tylko wtedy, gdy rozpoznajesz treść i każdy adres na tej liście.",
    draft_origin_send_confirm: "Wyślij wersję roboczą",
    draft_origin_label: "Niepotwierdzone",
    scheduled_no_expiry:
      "Zaplanowane wiadomości nie obsługują jeszcze wygasania. Wyślij teraz albo usuń wygasanie, aby zaplanować wiadomość.",
    scheduled_too_far_ahead:
      "Zaplanowane e-maile można wysłać najwyżej 28 dni naprzód. Wybierz wcześniejszy termin.",
    scheduled_requires_encryption:
      "Masz włączone wymagane szyfrowanie, a zaplanowane e-maile do adresów zewnętrznych nie są szyfrowane end-to-end. Wyślij tę wiadomość teraz lub wyłącz wymagane szyfrowanie w Ustawieniach.",
    scheduled_no_pgp:
      "Zaplanowane e-maile do adresów zewnętrznych nie mogą jeszcze używać szyfrowania PGP. Wyślij tę wiadomość teraz, aby ją zaszyfrować.",
    expiry_no_pgp:
      "Wygasające e-maile do adresów zewnętrznych nie mogą używać szyfrowania PGP. Aby zaszyfrować tę wiadomość za pomocą PGP, usuń datę wygaśnięcia.",
    offline_password_protected_unavailable:
      "Nie możesz dodać do kolejki e-maili chronionych hasłem, gdy jesteś offline. Gdy znów połączysz się z internetem, wyślij wiadomość.",
    offline_settings_unavailable:
      "Nie udało się wczytać Twoich ustawień, więc wiadomość nie została wysłana. Gdy znów połączysz się z internetem, spróbuj ponownie.",
    cannot_send_key_changed_offline:
      "Klucz szyfrowania odbiorcy zmienił się, gdy ta wiadomość czekała na wysłanie, więc nie została wysłana.",
    failed_to_merge_contacts:
      "Scalanie nie zostało ukończone. Spróbuj ponownie. Oryginalne kontakty są bez zmian.",
    enter_valid_emails: "Wprowadź prawidłowe adresy e-mail",
    enter_contact_details: "Wprowadź dane kontaktu",
    select_valid_image: "Wybierz obraz JPEG, PNG, WebP lub GIF",
    image_too_large:
      "Ten obraz przekracza limit 10 MB. Użyj mniejszego lub skompresowanego obrazu.",
    failed_to_upload_photo: "Spróbuj ponownie.",
    contact_photo: "Zdjęcie kontaktu",
    failed_to_delete_account: "Nie udało się usunąć konta. Spróbuj ponownie.",
    no_emails_older_than_30_days: "Brak e-maili starszych niż 30 dni",
    no_newsletters_found: "Nie znaleziono newsletterów do zarchiwizowania",
    newsletters_archived: "{{count}} newsletter(ów) zarchiwizowanych",
    reported_as_phishing: "Zgłoszono jako phishing",
    pinned_to_top: "Przypięto na górze",
    emails_snoozed_until: "{{count}} e-mail(i) odłożonych do {{time}}",
    emails_from_senders_archived:
      "Zarchiwizowano {{count}} wiadomości od {{senders}}",
    emails_from_senders_deleted: "Usunięto {{count}} wiadomości od {{senders}}",
    emails_added_to_folder: "{{count}} e-mail(i) dodanych do {{folder}}",
    failed_to_snooze_emails:
      "Te wiadomości nie zostały odłożone. Spróbuj ponownie. Nadal są w skrzynce odbiorczej.",
    failed_to_copy: "Spróbuj ponownie.",
    error_copied_to_clipboard: "Błąd skopiowany do schowka",
    failed_to_update_contact:
      "Zmiany kontaktu nie zostały zapisane. Spróbuj ponownie. Wcześniejsza wersja nadal jest dostępna.",
    failed_to_block_sender:
      "Nie udało się zablokować tego nadawcy. Spróbuj ponownie.",
    failed_to_rename_folder:
      "Nazwa tego folderu nie została zmieniona. Spróbuj ponownie. Folder i jego wiadomości są bez zmian.",
    failed_to_change_folder_color:
      "Kolor folderu nie został zaktualizowany. Spróbuj ponownie.",
    failed_to_delete_folder:
      "Ten folder nie został usunięty. Spróbuj ponownie. Wiadomości w nim są bezpieczne.",
    failed_to_move_folder: "Spróbuj ponownie.",
    failed_to_update_folder_encryption:
      "Ustawienie blokady folderu się nie zmieniło. Spróbuj ponownie. Folder pozostaje bez zmian.",
    failed_to_rename_label: "Spróbuj ponownie.",
    failed_to_change_label_color:
      "Kolor etykiety nie został zaktualizowany. Spróbuj ponownie.",
    failed_to_change_label_icon:
      "Ikona etykiety nie została zaktualizowana. Spróbuj ponownie.",
    failed_to_delete_label:
      "Ta etykieta nie została usunięta. Spróbuj ponownie. Twoje wiadomości są bez zmian.",
    failed_to_create_label: "Spróbuj ponownie.",
    failed_to_create_folder_error: "Spróbuj ponownie.",
    folder_plan_limit_reached:
      "Osiągnięto limit folderów w bieżącym planie. Ulepsz plan, aby utworzyć więcej.",
    authenticate_to_send: "Uwierzytelnij się, aby wysłać e-mail",
    send_authentication_failed:
      "Uwierzytelnianie nie zostało ukończone, więc ta wiadomość nie została wysłana.",
    failed_to_send_reply:
      "Ta odpowiedź nie została wysłana. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_delete_draft: "Spróbuj ponownie.",
    failed_to_update_rule:
      "Ta reguła nie została zapisana. Spróbuj ponownie. Wcześniejsza wersja nadal działa.",
    failed_to_send_verification:
      "Nie udało się wysłać e-maila weryfikacyjnego. Spróbuj ponownie za chwilę.",
    failed_to_load_email: "Ta wiadomość się nie załadowała.",
    failed_to_decrypt_email:
      "Nie udało się otworzyć tej wiadomości na tym urządzeniu. Odśwież stronę. Jeśli problem się powtarza, wyloguj się i zaloguj ponownie.",
    failed_to_disable_2fa:
      "Nie udało się wyłączyć weryfikacji dwuetapowej. Spróbuj ponownie. Twoje konto nadal jest chronione.",
    removed_from_contacts: "Usunięto z kontaktów",
    added_to_contacts: "Dodano do kontaktów",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Brak przeczytanych e-maili do zarchiwizowania",
    no_unread_emails: "Brak nieprzeczytanych e-maili",
    email_copied: "E-mail skopiowany",
    message_id_copied: "ID wiadomości skopiowany",
    draft_deleted: "Szkic trwale usunięty",
    no_recipients: "Brak odbiorców",
    sync_complete: "Synchronizacja zakończona",
    sync_timeout:
      "Synchronizacja trwa dłużej niż oczekiwano i może jeszcze trwać.",
    session_expired_login: "Ta sesja dobiegła końca. Dla bezpieczeństwa zaloguj się ponownie.",
    session_expired_refresh:
      "Sesja się zakończyła. Odśwież stronę, aby zalogować się ponownie. Dane są bezpieczne.",
    email_in_locked_folder:
      "Ta wiadomość znajduje się w zablokowanym folderze. Aby ją otworzyć, odblokuj folder.",
    no_vault_available:
      "Klucze prywatne nie są załadowane na tym urządzeniu. Aby je odblokować, zaloguj się ponownie. Klucze na serwerze pozostają nietknięte.",
    offline_action_queued:
      "Jesteś offline. Ta czynność została dodana do kolejki i zostanie wykonana po ponownym połączeniu.",
    failed_to_update: "Spróbuj ponownie.",
    failed_to_fetch_tags: "Spróbuj ponownie.",
    failed_to_fetch_folders: "Spróbuj ponownie.",
    failed_to_unlock_folder:
      "Nie udało się odblokować tego folderu. Sprawdź hasło i spróbuj ponownie. Zawartość folderu jest bezpieczna.",
    incorrect_password:
      "Nieprawidłowe hasło. Spróbuj ponownie. Twoje konto nie jest zablokowane.",
    folder_no_password_protection:
      "Ten folder nie ma obecnie hasła, więc nie ma czego zmieniać.",
    password_already_set:
      "Ten folder ma już hasło. Aby je zaktualizować, użyj opcji Zmień hasło.",
    folder_must_be_unlocked:
      "Aby zmienić to ustawienie, najpierw odblokuj folder.",
    cannot_remove_vault_password:
      "Folder Sejf zawsze potrzebuje własnego hasła, a tej ochrony nie można usunąć.",
    failed_to_load_snoozed_emails:
      "Odłożone wiadomości się nie wczytały. Spróbuj ponownie. Są bezpieczne na serwerze.",
    unexpected_error: "Coś poszło nie tak. Spróbuj ponownie.",
    failed_to_load_drafts:
      "Szkice się nie wczytały. Spróbuj ponownie. Zapisane szkice są bezpieczne.",
    failed_to_load_scheduled_emails:
      "Zaplanowane wiadomości się nie wczytały. Spróbuj ponownie. Nadal są zaplanowane do wysłania.",
    value_too_long:
      "Ta wartość przekracza limit długości. Użyj krótszej wartości.",
    please_enter_valid_domain:
      "To nie jest prawidłowa domena. Wpisz domenę w formacie example.com.",
    please_enter_valid_email:
      "To nie jest prawidłowy adres e-mail. Wpisz adres w formacie nazwa@example.com.",
    email_local_part_too_long:
      "Część przed znakiem @ jest za długa. Użyj krótszego adresu.",
    forwarding_rule_updated: "Reguła przekierowania zaktualizowana",
    forwarding_rule_created: "Reguła przekierowania utworzona",
    email_sent_via_external: "E-mail wysłany przez konto zewnętrzne.",
    encryption_keys_rotated: "Klucze szyfrowania zostały wymienione",
    failed_to_retrieve_key:
      "Nie udało się pobrać bieżącego klucza z serwera. Spróbuj ponownie.",
    sending: "Wysyłanie...",
    in_one_minute: "Za 1 min",
    marketing: "Wiadomości marketingowe",
    operation: "Operacje",
    folder_label: "Folder",
    please_enter_valid_url:
      "To nie jest prawidłowy adres internetowy. Wpisz pełny link, na przykład https://example.com.",
    contact_import_hint:
      "Wystarczy nazwa firmy lub numer telefonu. Przed importem możesz sprawdzić każdy kontakt.",
    contact_import_auto: "Automatycznie",
    contact_import_skips:
      "Nie rozpoznano danych kontaktowych w rekordach {{records}}. Sprawdź przypisanie pól lub dodaj nazwę firmy albo numer telefonu.",
    csv_file_empty:
      "Ten plik CSV nie ma żadnych wierszy. Spróbuj z innym plikiem.",
    label_name_cannot_be_empty: "Wpisz nazwę tej etykiety.",
    folder_name_cannot_be_empty: "Wpisz nazwę tego folderu.",
    please_enter_password: "Wpisz hasło, aby kontynuować.",
    rotation_failed:
      "Odświeżanie kluczy nie zostało ukończone. Sprawdź hasło i spróbuj ponownie. Stare klucze nadal działają, a dane są bezpieczne.",
    delete_account_error:
      "Nie udało się usunąć konta. Spróbuj ponownie za chwilę. Jeśli problem będzie się powtarzał, napisz na hello@aster.me.",
    encryption_vault_not_available:
      "Klucze prywatne są zablokowane na tym urządzeniu. Aby je odblokować, zaloguj się ponownie. Klucze na serwerze pozostają bez zmian.",
    email_data_missing:
      "Nie udało się załadować treści tej wiadomości. Otwórz ją ponownie ze skrzynki odbiorczej. Skrzynka pozostaje bez zmian.",
    message_temporarily_unavailable:
      "Ta wiadomość jest chwilowo niedostępna. Spróbuj ponownie za chwilę.",
    show_older_messages: "Pokaż starsze wiadomości",
    attachment_temporarily_unavailable:
      "Ten załącznik jest chwilowo niedostępny. Spróbuj ponownie za chwilę.",
    unavailable_try_again: "Spróbuj ponownie",
    later: "Później",
    welcome_to_aster: "Witamy w Aster Mail",
    purchase_thank_you:
      "Dziękujemy za zakup. Twoja subskrypcja jest teraz aktywna.",
    view_billing_settings: "Zobacz ustawienia rozliczeń",
    welcome_description:
      "Ten przewodnik zajmie około minuty i pokaże cztery funkcje, które pomogą Ci zacząć.",
    organize_with_folders: "Porządkuj folderami",
    organize_folders_description:
      "Przeciągnij wiadomość na folder, aby ją zarchiwizować, albo zaznacz kilka i przenieś je razem. Aby dodać folder, kliknij + obok Folderów.",
    customize_settings_description:
      "W Ustawieniach dodasz alias, podłączysz własną domenę i włączysz uwierzytelnianie dwuskładnikowe.",
    youre_ready: "Wszystko gotowe",
    youre_ready_description:
      "Twoja poczta jest przechowywana w postaci zaszyfrowanej, a klucze masz tylko Ty. Naciśnij ? w dowolnej chwili, aby zobaczyć wszystkie skróty klawiszowe.",
    skip_tour: "Pomiń przewodnik",
    get_started: "Rozpocznij",
    step: "Krok",
    protected_in_transit: "Chronione w tranzycie",
    encryption_available: "Szyfrowanie dostępne",
    encryption_available_desc:
      "Ten odbiorca ma klucz na publicznym serwerze kluczy, którego Aster nie może zweryfikować. Aby zaszyfrować tę wiadomość end-to-end, kliknij kłódkę.",
    click_to_encrypt: "Kliknij, aby zaszyfrować tę wiadomość end-to-end",
    click_to_disable_encryption:
      "Zaszyfrowane - kliknij, aby wyłączyć dla tej wiadomości",
    encryption_on_click_to_turn_off:
      "Szyfrowanie jest włączone dla tej wiadomości. Kliknij, aby je wyłączyć.",
    encryption_status_unknown: "Status szyfrowania niedostępny",
    encryption_status_unknown_desc:
      "Nie udało się sprawdzić kluczy tego odbiorcy. Spróbuj ponownie, aby sprawdzić, czy tę wiadomość można zaszyfrować end-to-end.",
    end_to_end_encrypted_label: "Szyfrowanie end-to-end",
    encrypted_in_transit_stored:
      "Szyfrowane podczas przesyłania i przechowywane w formie zaszyfrowanej.",
    encrypted_in_transit_from_aster:
      "Ta wiadomość pochodzi od firmy Aster, więc firma znała jej treść w chwili wysyłki. Jest chroniona w tranzycie, ale nie jest szyfrowana end-to-end.",
    only_you_and_sender: "Tylko Ty i nadawca możecie to przeczytać.",
    only_you_and_sender_details_from_server:
      "Tylko Ty i nadawca możecie to przeczytać. Nazwa nadawcy, odbiorcy i data pochodzą z serwera i nie są objęte szyfrowaniem end-to-end.",
    encrypted_to_you_unconfirmed_sender:
      "Ta wiadomość została zaszyfrowana Twoim kluczem publicznym. Tożsamość nadawcy nie jest potwierdzona.",
    only_you_can_read_contacts:
      "Tylko Ty możesz czytać swoje kontakty. Aster nie ma dostępu do tych danych.",
    failed_to_send_email:
      "Ta wiadomość nie została wysłana. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_send_external_email:
      "Ta wiadomość nie została wysłana przez połączone konto zewnętrzne. Spróbuj ponownie. Szkic jest zapisany.",
    external_account_token_missing:
      "Połączone konto zewnętrzne wymaga ponownego połączenia, zanim będzie można przez nie wysyłać. Aby połączyć je ponownie, przejdź do Ustawienia > Import i eksport > Konta zewnętrzne.",
    failed_to_send_via_external:
      "Nie udało się wysłać przez połączone konto zewnętrzne. Spróbuj ponownie. Szkic jest zapisany.",
    offline_change_failed:
      "Nie udało się zapisać zmiany wprowadzonej w trybie offline.",
    storage_key_saved_chats_pending:
      "Nie udało się przenieść części zapisanych danych czatu na nowy klucz, dlatego Aster Mail nadal akceptuje starszy klucz. Aster Mail ponawia próby.",
    storage_key_saved_items_pending:
      "Niektórych zapisanych elementów nie udało się jeszcze zaktualizować, więc starszy klucz pozostaje w użyciu. Kolejne próby są podejmowane codziennie.",
    storage_key_update_pending:
      "Aster Mail nie mógł dokończyć aktualizacji klucza, który chroni zapisane dane. Zmiany nadal są zapisywane, a Aster Mail ponawia próby w tle.",
    offline_send_failed:
      "Nie udało się wysłać wiadomości napisanej w trybie offline.",
    offline_send_in_drafts:
      "E-maile do adresów zewnętrznych nie mogą jednocześnie wygasać i używać szyfrowania PGP. Ta wiadomość wróciła do Szkiców. Przed wysłaniem sprawdź czas wygaśnięcia i wybór szyfrowania.",
    offline_send_expired_in_drafts:
      "Czas wygaśnięcia tej wiadomości minął. Wiadomość wróciła do Szkiców. Przed wysłaniem wybierz nowy czas wygaśnięcia lub go usuń.",
    offline_email_queued:
      "Jesteś offline. Ta wiadomość zostanie wysłana po ponownym połączeniu.",
    failed_to_queue_offline:
      "Nie udało się dodać tej wiadomości do kolejki wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    password_needs_outside_recipients_only:
      "Ochrona hasłem działa tylko wtedy, gdy wszyscy odbiorcy korzystają z innego dostawcy poczty. Aby uwzględnić użytkowników Aster, wyłącz ochronę hasłem lub wyślij im osobną wiadomość.",
    failed_to_schedule_email:
      "Harmonogram nie został zapisany. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_restore_draft:
      "Nie udało się przywrócić tej wersji roboczej. Spróbuj otworzyć ją ponownie. Inne wersje robocze pozostają nienaruszone.",
    failed_to_undo_spam:
      "Nie udało się tego cofnąć. Przenieś wiadomość z powrotem ręcznie.",
    conversation_moved_to_trash_toast: "Rozmowa przeniesiona do kosza",
    failed_to_undo_trash:
      "Nie udało się tego cofnąć. Przenieś wiadomość z powrotem ręcznie.",
    message_archived: "Wiadomość zarchiwizowana",
    message_moved_to_trash: "Wiadomość przeniesiona do kosza",
    message_marked_as_spam: "Wiadomość oznaczona jako spam",
    undo_failed: "Spróbuj ponownie.",
    expired: "Wygasło",
    expires_in: "Wygasa za ",
    report_phishing: "Zgłoś phishing",
    suspicious: "Podejrzane",
    dangerous: "Niebezpieczne",
    click_to_edit: "Kliknij, aby edytować",
    write_your_message: "Napisz swoją wiadomość...",
    write_your_reply: "Napisz swoją odpowiedź...",
    switch_to_rich_text: "Przełącz na tekst sformatowany",
    switch_to_plain_text: "Przełącz na zwykły tekst",
    plain_text_label: "Zwykły tekst",
    font_size_label: "Rozmiar czcionki",
    font_family_label: "Czcionka",
    font_family_default: "Domyślna czcionka",
    font_family_monospace: "Stała szerokość",
    table_insert: "Wstaw tabelę",
    table_options: "Opcje tabeli",
    table_rows: "Wiersze",
    table_columns: "Kolumny",
    table_show_borders: "Pokaż obramowanie",
    table_insert_row_above: "Wstaw wiersz powyżej",
    table_insert_row_below: "Wstaw wiersz poniżej",
    table_insert_column_before: "Wstaw kolumnę przed",
    table_insert_column_after: "Wstaw kolumnę po",
    table_delete_row: "Usuń wiersz",
    table_delete_column: "Usuń kolumnę",
    table_delete: "Usuń tabelę",
    table_add_row: "Dodaj wiersz",
    table_remove_row: "Odejmij wiersz",
    table_add_column: "Dodaj kolumnę",
    table_remove_column: "Odejmij kolumnę",
    table_insert_confirm: "Wstaw",
    enter_url_display_text: "Wprowadź URL i opcjonalny tekst wyświetlany",
    emoji: "Emotikony",
    recipients: "Odbiorcy",
    encrypted_attachment: "Zaszyfrowany załącznik",
    forward_attachments_changed:
      "Niektóre załączniki nie odpowiadają plikom wysłanym z oryginalną wiadomością, dlatego nie zostały dołączone do tej wiadomości.",
    forward_attachments_locked:
      "Brakuje kluczy szyfrowania niektórych załączników, więc nie zostały dołączone do tej wiadomości.",
    forward_attachments_unavailable:
      "Nie można dodać niektórych załączników do tej wiadomości.",
    image: "Obraz",
    system_email_tip: "To jest wiadomość systemowa od Aster",
    chip_folder_tip: "Folder: {{folder}}",
    chip_label_tip: "Etykieta: {{label}}",
    chip_domain_tip: "Wysłano na adres w domenie {{domain}}",
    system: "Systemowy",
    failed_to_permanently_delete:
      "Te elementy nie zostały usunięte. Spróbuj ponownie.",
    failed_to_delete_emails:
      "Te wiadomości nie zostały usunięte. Spróbuj ponownie.",
    failed_to_mark_as_read:
      "Te wiadomości są nadal oznaczone jako nieprzeczytane. Spróbuj ponownie.",
    failed_to_mark_as_unread:
      "Te wiadomości są nadal oznaczone jako przeczytane. Spróbuj ponownie.",
    n_conversations_archived: "{{ count }} rozmów zarchiwizowanych",
    n_conversations_archived_one: "{{count}} rozmowę zarchiwizowano",
    n_conversations_archived_other: "{{count}} rozmowy zarchiwizowano",
    n_conversations_moved_to_trash:
      "{{ count }} konwersacji przeniesiono do kosza",
    n_conversations_moved_to_trash_one:
      "{{count}} rozmowę przeniesiono do kosza",
    n_conversations_moved_to_trash_other:
      "{{count}} rozmowy przeniesiono do kosza",
    n_conversations_marked_as_spam: "{{ count }} rozmów oznaczonych jako spam",
    n_conversations_marked_as_spam_one:
      "{{ count }} rozmowa oznaczona jako spam",
    n_conversations_marked_as_spam_few:
      "{{ count }} rozmowy oznaczone jako spam",
    external_only: "Tylko zewnętrzne",
    all_accounts: "Wszystkie konta",
    failed_to_rotate_keys:
      "Odświeżanie kluczy nie zostało ukończone. Spróbuj ponownie. Stare klucze nadal działają, a Twoje dane są bezpieczne.",
    rotation_plan_required:
      "Twój plan nie obejmuje niestandardowej rotacji kluczy. Zmień plan, aby rotować klucze.",
    rotation_keys_rejected:
      "Aster nie mógł przyjąć nowych kluczy. Załaduj aplikację ponownie i spróbuj jeszcze raz.",
    rotation_server_unavailable:
      "Nie można połączyć się z Aster. Sprawdź połączenie i spróbuj ponownie.",
    rotation_key_generation_failed:
      "Twoje urządzenie nie mogło utworzyć nowych kluczy. Zamknij inne karty i spróbuj ponownie.",
    rotation_identity_out_of_date:
      "Klucz tożsamości Twojego konta jest nieaktualny, więc odświeżanie kluczy nie zostało ukończone. Zaktualizuj aplikację Aster na swoich urządzeniach i spróbuj ponownie. Jeśli nadal nie działa, skontaktuj się z pomocą techniczną.",
    read: "Przeczytane",
    or_conjunction: "lub",
    press_label: "Naciśnij",
    anywhere_to_open_shortcuts: "gdziekolwiek, aby otworzyć to okno",
    showing_shortcuts_for: "Wyświetlanie skrótów dla",
    emoji_smileys: "Buźki",
    emoji_gestures: "Gesty",
    emoji_symbols: "Symbole",
    emoji_animals: "Zwierzęta",
    emoji_food: "Jedzenie",
    emoji_travel: "Podróże",
    emoji_objects: "Obiekty",
    emoji_activities: "Aktywności",
    emoji_flags: "Flagi",
    no_emojis_found: "Nie znaleziono emoji",
    emoji_recent: "Ostatnio używane",
    item_copied: "{{ label }} skopiowano",
    copied_item: "Skopiowano {{ label }}",
    blocked_email: "Zablokowano {{ email }}",
    unblocked_email: "Odblokowano {{ email }}",
    removed_from_allowlist: "Usunięto {{ email }} z listy dozwolonych",
    added_to_allowlist: "Dodano {{ email }} do listy dozwolonych",
    no_content: "Brak treści",
    unblocked_count_senders: "Odblokowano {{ count }} nadawców",
    unblocked_count_senders_one: "Odblokowano {{ count }} nadawcę",
    removed_count_from_allowlist: "Usunięto {{ count }} z listy dozwolonych",
    failed_to_add_label: "Spróbuj ponownie.",
    failed_to_remove_label: "Spróbuj ponownie.",
    failed_to_move_email:
      "Ta wiadomość nie została przeniesiona. Spróbuj ponownie. Wiadomość jest bezpieczna w poprzednim miejscu.",
    failed_to_add_labels: "Spróbuj ponownie.",
    failed_to_remove_labels:
      "Te etykiety nie zostały usunięte. Spróbuj ponownie.",
    failed_to_copy_to_clipboard:
      "Nic nie zostało skopiowane do schowka. Spróbuj ponownie.",
    add_note_placeholder: "Dodaj notatkę...",
    add_private_note_placeholder: "Dodaj prywatną notatkę...",
    search_anything: "Szukaj czegokolwiek...",
    add_recipient: "Dodaj odbiorcę",
    enter_folder_name: "Wprowadź nazwę folderu",
    search_labels: "Szukaj etykiet",
    enter_label_name: "Wprowadź nazwę etykiety",
    leaving_aster_mail: "Opuszczanie Aster Mail",
    link_dialog_title: "Otworzyć ten link?",
    unsubscribe_dialog_title: "Otworzyć stronę rezygnacji z subskrypcji?",
    unsubscribe_dialog_body:
      "Tę stronę prowadzi nadawca. Jej otwarcie informuje nadawcę, że Twój adres jest aktywny, a strona może poprosić o potwierdzenie przed wypisaniem.",
    unsubscribe_dialog_open: "Otwórz stronę",
    link_dialog_body: "Ten link otwiera stronę internetową poza Aster Mail.",
    link_dialog_lockdown_title: "Linki nie otwierają się w trybie blokady",
    link_dialog_lockdown_body:
      "Tryb blokady nie otwiera linków, aby strona nie zobaczyła Twojego adresu IP. Zamiast tego możesz skopiować adres.",
    link_dialog_mail_title: "Otworzyć aplikację pocztową?",
    link_dialog_mail_body:
      "Ten link tworzy nową wiadomość na ten adres w aplikacji pocztowej na urządzeniu.",
    link_dialog_blocked_title: "Nie można otworzyć tego linku",
    link_dialog_blocked_body:
      "Aster Mail nie otwiera tego typu linków, ponieważ mogą uruchamiać kod lub ukrywać miejsce docelowe.",
    link_dialog_show_full: "Pokaż pełny adres",
    link_dialog_copy: "Kopiuj link",
    link_dialog_warnings_label: "Sprawdź przed otwarciem",
    link_dialog_warning_http:
      "Ta strona nie używa bezpiecznego połączenia, więc inne osoby w sieci mogą zobaczyć lub zmienić wysyłane dane.",
    link_dialog_warning_lookalike:
      "Ten adres może też wyglądać jak {{host}}. Łączy litery z różnych alfabetów, przez co może przypominać inną witrynę.",
    link_dialog_warning_mismatch:
      "Tekst linku pokazuje {{shown}}, ale link otwiera {{site}}.",
    link_dialog_warning_ip:
      "Ten link używa adresu liczbowego zamiast nazwy witryny, więc trudniej ustalić, kto prowadzi stronę.",
    link_dialog_full_address: "Pełny adres",
    unlock_aster_mail: "Odblokuj Aster Mail",
    aster_mail_locked: "Aster Mail jest zablokowany",
    merge_contacts: "Scal kontakty",
    contact_sync: "Synchronizacja kontaktów",
    sync_confirm_title: "Synchronizuj kontakty",
    sync_confirm_message:
      "Zsynchronizować kontakty z telefonu z Aster? Nowe kontakty z urządzenia zostaną zaimportowane.",
    sync_button: "Synchronizuj",
    server_url: "URL serwera",
    from_label: "Od:",
    to_label: "Do:",
    cc_label: "DW:",
    bcc_label: "UDW:",
    received_on_label: "Odebrano na:",
    date_label: "Data:",
    subject_label: "Temat:",
    send_at_label: "Wyślij o:",
    received: "Odebrano",
    remove_from_contacts: "Usuń z kontaktów",
    messages_from_sender: "Wiadomości od tego nadawcy",
    app_lock: "Blokada aplikacji",
    app_locked: "Aster Mail jest zablokowany",
    wrong_pin: "Nieprawidłowy PIN",
    app_lock_locked_out: "Zbyt wiele nieprawidłowych prób",
    app_lock_server_unreachable:
      "Aster Mail nie może teraz sprawdzić Twojego kodu PIN. Sprawdź połączenie lub odblokuj hasłem.",
    app_lock_unlock_with_password: "Odblokuj hasłem",
    app_lock_use_pin: "Użyj kodu PIN",
    app_lock_enter_password: "Wpisz hasło",
    app_lock_wrong_password: "Nieprawidłowe hasło. Spróbuj ponownie.",
    app_lock_try_again_later:
      "Zbyt wiele prób. Poczekaj chwilę i spróbuj ponownie.",
    app_lock_pin_reset:
      "Blokada aplikacji na tym urządzeniu została wyłączona. Jeśli pojawi się prośba o zalogowanie, użyj hasła, a następnie ustaw nowy kod PIN w Ustawieniach.",
    app_lock_attempts_remaining: "Pozostały {{count}} próby",
    app_lock_try_again_in: "Spróbuj ponownie za {{s}}s",
    duress_confirm_title: "Czy na pewno?",
    duress_confirm_subtitle: "Wymaż dane lokalne",
    duress_confirm_desc:
      "Spowoduje to wymazanie z tego urządzenia wszystkich zapisanych lokalnie wiadomości, kluczy i danych sesji oraz wylogowanie.",
    duress_confirm_detail:
      "Twoje konto i zaszyfrowane dane pozostają bezpieczne na serwerach Aster. Możesz zalogować się ponownie w dowolnej chwili.",
    duress_confirm_proceed: "Wymaż dane lokalne",
    push_notifications: "Powiadomienia push",
    enabled: "Włączone",
    haptic_feedback: "Wibracja zwrotna",
    offline_queue: "Kolejka offline",
    pending_actions: "Oczekujące akcje",
    create_new_label: "Utwórz nową etykietę",
    subtotal: "Suma częściowa",
    shipping: "Wysyłka",
    tax: "Podatek",
    discount: "Rabat",
    copy_source: "Kopiuj źródło",
    forwarded_message: "Przekazana wiadomość",
    forwarded_message_header: "---------- Przekazana wiadomość ---------",
    display_name_example: "Jan Kowalski",
    blocked_content_count: "Zablokowana treść ({{count}})",
    pick_snooze_time: "Wybierz czas odłożenia",
    time_label: "Czas:",
    select_date: "Wybierz datę",
    choose_specific_expiration: "Wybierz konkretny termin wygaśnięcia",
    choose_specific_time: "Wybierz konkretny czas",
    to_me: "do mnie",
    decrypting: "Odszyfrowywanie...",
    tracking_pixels: "piksele śledzące",
    fonts: "czcionki",
    stylesheets: "arkusze stylów",
    font: "Czcionka",
    stylesheet: "Arkusz stylów",
    tracking_pixel: "Piksel śledzący",
    image_blocked: "Obraz zablokowany",
    tracking_pixel_blocked: "Piksel śledzący zablokowany",
    tracking_pixels_count: "{{count}} piksele śledzące",
    tracking_pixels_count_one: "{{count}} piksel śledzący",
    tracking_pixels_count_few: "{{count}} piksele śledzące",
    tracking_pixels_count_many: "{{count}} pikseli śledzących",
    tracking_pixels_count_other: "{{count}} piksela śledzącego",
    me: "ja",
    notification_banner_message:
      "Włącz powiadomienia na pulpicie, aby otrzymywać alerty o nowych e-mailach",
    notification_banner_allow: "Zezwól",
    subscriptions: "Subskrypcje",
    unsubscribed_count: "Wypisane ({{count}})",
    one_click_unsubscribe: "Obsługiwane wypisanie jednym kliknięciem",
    no_unsubscribed_senders: "Brak wypisanych nadawców",
    total: "Razem",
    learn_more: "Dowiedz się więcej",
    buy_more_storage: "Kup więcej miejsca",
    save_failed:
      "Zmiany nie zostały zapisane. Sprawdź połączenie i spróbuj ponownie. Wcześniejsza wersja jest nadal dostępna.",
    block: "Zablokuj",
    state_province: "Województwo / Region",
    message_end_to_end_encrypted: "Ta wiadomość jest szyfrowana end-to-end.",
    files_end_to_end_encrypted: "Te pliki są szyfrowane end-to-end.",
    files_protected_in_transit:
      "Te pliki były chronione i szyfrowane podczas przesyłania.",
    file_unverified_desc:
      "Aster nie może potwierdzić, że ten plik nie zmienił się od czasu importu.",
    files_outside_encrypted_label: "Poza zaszyfrowaną wiadomością",
    files_outside_encrypted:
      "Te pliki nie są częścią zaszyfrowanej wiadomości. Otwieraj je tylko wtedy, gdy ufasz nadawcy.",
    duplicate_send_blocked:
      "Ta wiadomość została właśnie wysłana. Sprawdź folder Wysłane, zanim wyślesz ją ponownie.",
    empty_body_error: "Przed wysłaniem dodaj temat lub treść wiadomości.",
    subject_too_long:
      "Temat przekracza limit 998 znaków. Użyj krótszego tematu.",
    notification_banner_no_thanks: "Nie, dziękuję",
    locked_data_banner_message:
      "Część Twoich starszych zaszyfrowanych danych jest zablokowana.",
    locked_data_banner_action: "Odzyskaj dane",
    locked_data_banner_dismiss: "Zamknij",
    saved_contact_keys_title:
      "Aster Mail nie może otworzyć zapisanych kluczy kontaktów",
    saved_contact_keys_body:
      "Klucze zapisane dla Twoich kontaktów są nadal na tym urządzeniu, ale to logowanie nie pozwala ich otworzyć. Dopóki się nie otworzą, żaden kontakt nie jest oznaczony jako zweryfikowany i nie możesz wysyłać wiadomości do kontaktów Aster.",
    saved_contact_keys_start_over_note:
      "Jeśli zaczniesz od nowa, zapisane klucze zostaną usunięte z tego urządzenia i trzeba będzie ponownie zweryfikować kontakty.",
    saved_contact_keys_keep: "Zachowaj klucze",
    saved_contact_keys_start_over: "Zacznij od nowa",
    saved_contact_keys_account: "Te zapisane klucze należą do {{email}}.",
    saved_contact_keys_retry_note:
      "Jeśli je zachowasz, Aster Mail spróbuje ponownie przy następnym otwarciu.",
    saved_contact_keys_not_you_note:
      "Jeśli nie resetowałeś hasła, zachowaj zapisane klucze. Wylogowanie się z tego konta usuwa je z tego urządzenia.",
    saved_contact_keys_remove_note:
      "Aby przestać używać tych kluczy, usuń to konto z tego urządzenia. Usunięcie konta usuwa jego zapisane klucze.",
    external_account_health_banner_reauth:
      "Konto {{email}} przestało się synchronizować. Zaloguj się ponownie, aby wznowić.",
    external_account_health_banner_failing:
      "Konto {{email}} nie synchronizuje się od ponad doby.",
    external_account_health_banner_multiple:
      "Niektóre konta zewnętrzne przestały się synchronizować.",
    external_account_health_banner_action: "Sprawdź",
    external_account_health_banner_dismiss: "Zamknij",
    locked_mail_after_reset:
      "Ten e-mail został zaszyfrowany kluczami sprzed zresetowania hasła. Aby go odczytać, odzyskaj starsze dane za pomocą starego hasła lub starego kodu odzyskiwania.",
    recover_data_title: "Odzyskaj dane",
    recover_data_description:
      "Aby odblokować dane sprzed zmiany lub zresetowania hasła, wpisz hasło używane w tamtym czasie.",
    recover_data_button: "Odzyskaj",
    recover_data_success: "Twoje starsze dane zostały odblokowane.",
    recover_data_no_match:
      "To hasło nie odblokowało żadnych danych. Spróbuj innego wcześniejszego hasła.",
    recover_data_current_password:
      "To jest Twoje obecne hasło. Wpisz hasło, którego używałeś przed ostatnią zmianą hasła.",
    recover_data_unrecoverable_note:
      "Odzyskiwanie działa tylko w przypadku danych zablokowanych przez zmianę lub zresetowanie hasła. Jeśli nigdy nie zmieniałeś ani nie resetowałeś hasła, zablokowanych elementów nie da się odzyskać i możesz poprosić nadawcę o ponowne wysłanie.",
    recover_data_code_description:
      "Aby odblokować pocztę sprzed resetowania hasła, wpisz jeden z kodów odzyskiwania zapisanych przed resetowaniem.",
    recover_data_code_no_match:
      "Ten kod nie odblokował żadnych danych. Wpisz kod zapisany przed resetowaniem.",
    recover_data_partial:
      "Część wcześniejszej poczty jest odblokowana. Aby odblokować resztę, wpisz poprzednie hasło.",
    recover_data_password_partial:
      "Część starszych danych jest odblokowana. Aby odblokować resztę, spróbuj innego poprzedniego hasła, kodu odzyskiwania lub pliku klucza.",
    recover_data_rate_limited:
      "Zbyt wiele prób. Odczekaj 30 minut i spróbuj ponownie.",
    recover_data_failed:
      "Nie udało się odblokować części danych. Sprawdź połączenie i spróbuj ponownie.",
    recover_data_key_file_label: "Plik klucza",
    recover_data_key_file_description:
      "Aby odblokować starsze wiadomości kluczem prywatnym wyeksportowanym z Aster, wybierz plik .asc. Aby odblokować także wiadomości zaszyfrowane PGP, wpisz hasło, które miało Twoje konto w chwili eksportu klucza.",
    recover_data_choose_file: "Wybierz plik",
    recover_data_key_file_password: "Hasło przy eksporcie (opcjonalnie)",
    recover_data_key_file_invalid:
      "Ten plik nie jest wyeksportowanym kluczem prywatnym. Wybierz plik .asc pobrany z Aster.",
    recover_data_key_file_wrong_password:
      "To hasło nie odblokowuje tego pliku klucza. Wpisz hasło, które miało Twoje konto w chwili eksportu klucza.",
    recover_data_key_file_already: "Ten klucz jest już na Twoim koncie.",
    recover_data_key_file_success: "Plik klucza został zaimportowany.",
    recover_data_key_file_success_locked:
      "Plik klucza został zaimportowany. Aby odblokować także wiadomości zaszyfrowane PGP, zaimportuj go ponownie z hasłem, które miało Twoje konto w chwili eksportu klucza.",
    payment_past_due_message:
      "Ostatnia płatność nie powiodła się. Zaktualizuj metodę płatności, aby zachować swój plan.",
    payment_past_due_message_days:
      "Ostatnia płatność nie powiodła się. Zaktualizuj metodę płatności w ciągu {{days}} dni, aby zachować swój plan.",
    payment_past_due_action: "Zaktualizuj płatność",
    pay_now: "Zapłać teraz",
    payment_past_due_pay_message:
      "Twoja ostatnia płatność nie powiodła się. Zapłać teraz, aby zachować {{plan}}.",
    payment_past_due_pay_message_days:
      "Twoja ostatnia płatność nie powiodła się. Zapłać w ciągu {{days}} dni, aby zachować {{plan}}.",
    ghost_label: "Duch",
    ghost_mode_tooltip:
      "Wysłano w trybie duchowym. Twój prawdziwy adres został ukryty.",
    bounced_label: "Odbita",
    failed_label: "Niepowodzenie",
    scheduled_label: "Zaplanowane",
    error_label: "Błąd",
    message_source: "Źródło wiadomości",
    message_not_found: "Nie znaleziono wiadomości",
    reply_label: "Odpowiedz",
    forward_label: "Przekaż dalej",
    carbon_copy: "Kopia",
    blind_carbon_copy: "Ukryta kopia",
    terms_of_service: "Regulamin",
    privacy_policy: "Polityka prywatności",
    invite_encrypted_email:
      "Zaproś znajomych, aby wypróbowali szyfrowaną pocztę",
    password_set: "Hasło ustawione",
    sending_as: "Wysyłanie jako",
    auto_expire_after: "Automatyczne wygaśnięcie po",
    n_days: "{{count}} dni",
    change_password_label: "Zmień hasło",
    set_password_label: "Ustaw hasło",
    require_password_expiry:
      "Wymagaj hasła do wyświetlenia tego e-maila po jego wygaśnięciu.",
    enter_password_optional: "Wprowadź hasło (opcjonalnie)",
    developer_label: "Deweloper",
    developer_mode_enabled: "Tryb dewelopera włączony",
    developer_mode_disabled: "Tryb dewelopera wyłączony",
    taps_to_developer_mode: "{{count}} kliknięć do trybu dewelopera",
    service_workers_unregistered: "Service workery wyrejestrowane",
    disable_developer_mode: "Wyłącz tryb dewelopera",
    storage_keys: "Klucze magazynu",
    no_contacts_found_device: "Nie znaleziono kontaktów na urządzeniu",
    no_new_contacts_imported: "Nie zaimportowano nowych kontaktów",
    sender_blocked: "Nadawca zablokowany",
    snooze_label: "Odłóż",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Linki społecznościowe",
    attachments_label: "Załączniki",
    custom_fields_label: "Pola niestandardowe",
    contact_1: "Kontakt 1",
    contact_2: "Kontakt 2",
    phone_colon: "Telefon:",
    address_colon: "Adres:",
    icon_label: "Ikona",
    color_label: "Kolor",
    icon_optional: "Ikona (opcjonalnie)",
    label_preview: "Podgląd etykiety",
    verify_setup: "Zweryfikuj konfigurację",
    share_aster_mail_label: "Udostępnij Aster Mail",
    more_actions: "Więcej akcji",
    compose_email_label: "Napisz e-mail",
    open_menu_label: "Otwórz menu",
    edit_contact: "Edytuj kontakt",
    new_contact: "Nowy kontakt",
    contact_needs_identity: "Dodaj imię, adres e-mail lub numer telefonu",
    empty: "Pusty",
    disabled: "Wyłączone",
    ghost_mode_title: "Tryb Ghost",
    ghost_mode_description:
      "Odpowiedz z jednorazowego aliasu. Twój prawdziwy adres pozostaje ukryty.",
    edit_folder: "Edytuj folder",
    edit_label: "Edytuj etykietę",
    communication_history: "Historia komunikacji",
    no_email_history: "Brak historii e-maili z tym kontaktem",
    load_more: "Załaduj więcej",
    selected_count: "Zaznaczono {{ count }}",
    call: "Zadzwoń",
    email_section: "E-mail",
    phone_section: "Telefon",
    work_section: "Praca",
    birthday_section: "Urodziny",
    address_section: "Adres",
    social_section: "Media społecznościowe",
    notes_section: "Notatki",
    name_section: "Imię i nazwisko",
    delete_confirm_phrase: "usuń moje konto",
    legal_agree_prefix: "Tworząc konto, akceptujesz nasze",
    and_word: "oraz",
    external_link_warning:
      "Za chwilę opuścisz Aster i przejdziesz do zewnętrznej strony. Otwórz ten link tylko wtedy, gdy ufasz tej witrynie.",
    dont_show_warning_again: "Nie pokazuj więcej tego ostrzeżenia",
    unknown_label: "Nieznany",
    n_hours: "{{ count }} godzin",
    one_day: "1 dzień",
    vault_locked: "Sejf zablokowany",
    unlock_vault_to_view: "Odblokuj sejf, aby zobaczyć kontakty",
    delete_contact_confirm:
      "Trwale usunąć ten kontakt? Tej operacji nie można cofnąć.",
    delete_contacts_confirm:
      "Trwale usunąć ten kontakt? Tej operacji nie można cofnąć.",
    this_contact: "ten kontakt",
    all_done: "Gotowe",
    continue_label: "Kontynuuj",
    send_invite_via_email: "Wyślij zaproszenie e-mailem",
    copy_invite_link: "Skopiuj link zapraszający",
    share_on_social: "Udostępnij w mediach społecznościowych",
    check_out_aster_mail:
      "Sprawdź Aster Mail, lepszy sposób zarządzania pocztą e-mail.",
    n_lines: "{{ count }} wierszy",
    n_lines_one: "{{ count }} wiersz",
    n_lines_few: "{{ count }} wiersze",
    hide_details: "Ukryj szczegóły",
    show_details: "Pokaż szczegóły",
    not_phishing: "To nie phishing",
    auth_fail_banner_title: "Nie udało się potwierdzić nadawcy.",
    auth_fail_banner_body:
      "Aster nie mógł potwierdzić, że ta wiadomość pochodzi z widocznego adresu, więc może być sfałszowana. Zanim otworzysz linki lub załączniki, potwierdź nadawcę innym kanałem. Nie ma to wpływu na Twoje konto.",
    shipment_update: "Aktualizacja przesyłki",
    track_package: "Śledź paczkę",
    tracking_number: "Numer śledzenia",
    estimated_delivery: "Przewidywana dostawa",
    view_blocked_content_details: "Zobacz szczegóły zablokowanej zawartości",
    n_images: "{{ count }} obrazów",
    n_items: "{{ count }} elementów",
    n_items_one: "{{ count }} element",
    n_items_few: "{{ count }} elementy",
    ctrl_click_to_open: "Ctrl+kliknięcie, aby otworzyć",
    user_id_label: "Identyfikator użytkownika",
    platform_label: "Platforma",
    viewport_label: "Obszar widoku",
    screen_label: "Ekran",
    user_agent_label: "User agent",
    cc_bcc_label: "DW/UDW",
    secured_by_aster_mail: "Zabezpieczone przez",
    press_shortcut_to_send: "Naciśnij ⌘+Enter, aby wysłać",
    session_expired_sign_in: "Ta sesja dobiegła końca. Dla bezpieczeństwa zaloguj się ponownie.",
    signed_out_inactivity:
      "Ze względu na bezpieczeństwo konta nastąpiło wylogowanie po okresie bezczynności. Zaloguj się ponownie, aby kontynuować.",
    emails_snoozed: "E-maile uśpione",
    emails_will_reappear: "{{count}} e-mail(i) pojawi się ponownie {{time}}",
    snoozing_emails: "Usypianie e-maili...",
    no_senders_with_multiple_emails: "Brak nadawców z wieloma e-mailami",
    count_emails: "{{count}} e-maili",
    snooze_until: "Uśpij do",
    select_destination_folder: "Wybierz folder docelowy",
    no_folders_available: "Brak dostępnych folderów",
    submitting: "Wysyłanie...",
    suspended_alert: "To konto było używane w sposób niezgodny z {terms}.",
    suspended_alert_terms: "Warunkami korzystania z usługi Aster",
    suspended_since_with_deletion:
      "To konto jest niedostępne od {date}. Od {deletion_date} może zostać zakwalifikowane do usunięcia.",
    suspended_since: "To konto jest niedostępne od {date}.",
    suspended_reason_bulk_email:
      "Z tego konta wysyłano niezamówione masowe wiadomości e-mail.",
    suspended_reason_impersonation:
      "To konto było używane do podszywania się pod osobę lub firmę albo do wprowadzania innych w błąd.",
    suspended_reason_too_many_accounts:
      "To konto przekracza liczbę kont, które może mieć jedna osoba.",
    suspended_title: "To konto jest zawieszone",
    suspended_appeal_hint:
      "Jeśli uważasz, że to pomyłka, możesz złożyć odwołanie. Aster rozpatruje każde odwołanie i odpowiada e-mailem.",
    suspended_download_hint:
      "Nadal możesz pobrać kopię swoich danych. Twoja poczta jest odszyfrowywana tylko na tym urządzeniu, więc nikt inny nie może odczytać eksportu.",
    suspended_download: "Pobierz swoje dane",
    suspended_start_appeal: "Złóż odwołanie",
    suspended_limited_access:
      "Dopóki to konto jest zawieszone, możesz złożyć odwołanie, pobrać swoje dane lub się wylogować.",
    settings_disabled_suspended:
      "Ustawienia są wyłączone, gdy konto jest zawieszone. Aby się odwołać lub uzyskać więcej informacji, napisz na hello@aster.me.",
    new_email_body: "Masz nowy e-mail",
    new_emails_body_one: "Masz {{count}} nowy e-mail",
    new_emails_body: "Masz {{count}} nowe e-maile",
    new_emails_body_other: "Masz {{count}} nowe e-maile",
    create_ghost_alias: "Utwórz alias Ghost",
    hide_real_address_expiry:
      "Ukryj swój prawdziwy adres (wygasa po {{days}} d)",
    sender_group_primary: "Główny",
    sender_group_aliases: "Aliasy",
    sender_group_custom_domains: "Domeny niestandardowe",
    sender_group_external: "Konta zewnętrzne",
    sender_group_ghost: "Ghost",
    sender_search_or_type: "Wyszukaj lub wpisz nowy adres",
    sender_group_new_address: "Nowy adres",
    sender_invalid_typed_address: "Wpisz prawidłowy adres w domenie {{domain}}",
    sender_type_alias: "Alias",
    sender_type_domain: "Domena",
    sender_type_external: "Zewnętrzny",
    sender_type_ghost: "Ghost",
    recovery_email_label: "Adres do odzyskiwania",
    check_spam_folder_note:
      "Nie dostałeś e-maila? Sprawdź folder Spam. Link wygasa po 24 godzinach.",
    job_title_at_company: "{{ job_title }} w {{ company }}",
    export_all_contacts: "Eksportuj wszystkie kontakty",
    export_filtered_count: "Eksportuj przefiltrowane ({{ count }})",
    no_contacts_yet: "Brak kontaktów",
    add_contacts_quick_email_hint:
      "Dodaj kontakty, aby szybko pisać do osób, z którymi często korespondujesz",
    no_contacts_match: 'Brak kontaktów pasujących do "{{ query }}"',
    contact_count_one: "{{count}} kontakt",
    contact_count_other: "{{count}} kontakty",
    n_of_n_contacts: "{{ filtered }} z {{ total }}",
    contact_groups: "Grupy",
    new_group: "Nowa grupa",
    create_contact_group: "Utwórz grupę",
    rename_contact_group: "Zmień nazwę grupy",
    delete_contact_group: "Usuń grupę",
    contact_group_name: "Nazwa grupy",
    enter_contact_group_name: "Wpisz nazwę grupy",
    manage_contact_groups: "Zarządzaj grupami",
    no_contact_groups_yet: "Nie ma jeszcze grup",
    contact_group_name_too_long:
      "Nazwa grupy może mieć maksymalnie {{ max }} znaków.",
    contact_group_already_exists: "Grupa o tej nazwie już istnieje.",
    contact_group_limit_reached: "Możesz utworzyć maksymalnie {{ max }} grup.",
    failed_to_fetch_contact_groups:
      "Nie udało się wczytać grup. Spróbuj ponownie.",
    failed_to_save_contact_group:
      "Nie udało się zapisać grupy. Spróbuj ponownie.",
    failed_to_create_contact_group:
      "Nie udało się utworzyć grupy. Spróbuj ponownie.",
    failed_to_update_contact_groups:
      "Nie udało się zaktualizować członkostwa w grupie.",
    contacts_added_to_group: "Dodano {{count}} kontaktów do grupy",
    contacts_added_to_group_one: "Dodano {{count}} kontakt do grupy",
    contacts_added_to_group_other: "Dodano {{count}} kontaktów do grupy",
    contacts_removed_from_group: "Usunięto {{count}} kontaktów z grupy",
    contacts_removed_from_group_one: "Usunięto {{count}} kontakt z grupy",
    contacts_removed_from_group_other: "Usunięto {{count}} kontaktów z grupy",
    send_email: "Wyślij e-mail",
    folder_preview: "Podgląd folderu",
    rename_label: "Zmień nazwę etykiety",
    rename_label_description: "Wprowadź nową nazwę tej etykiety",
    change_label_color: "Zmień kolor etykiety",
    change_label_icon: "Zmień ikonę etykiety",
    select_an_icon: "Wybierz ikonę",
    delete_label: "Usuń etykietę",
    label_permanently_deleted_warning:
      "Etykieta zostanie usunięta ze wszystkich wiadomości, które ją mają. Tej operacji nie można cofnąć. Same wiadomości pozostaną na koncie.",
    confirm_delete_label: "Czy na pewno chcesz usunąć etykietę",
    add_another_email_count: "Dodaj kolejny e-mail ({{current}}/{{max}})",
    n_messages_count: "{{count}} wiadomości",
    n_messages_count_one: "{{count}} wiadomość",
    n_messages_count_few: "{{count}} wiadomości",
    n_messages_count_many: "{{count}} wiadomości",
    n_messages_count_other: "{{count}} wiadomości",
    unable_to_decrypt: "Nie udało się otworzyć tej wiadomości",
    decrypt_session_expired_message:
      "Nie udało się otworzyć tej wiadomości na tym urządzeniu. Zwykle dzieje się tak, gdy sesja się zakończyła. Wiadomość i klucze na serwerze pozostają bez zmian.",
    decrypt_try_sign_out:
      "Aby ponownie wczytać klucze, wyloguj się i zaloguj ponownie. Jeśli wiadomość nadal się nie otwiera, napisz na hello@aster.me.",
    allow_sender: "Dodaj do listy dozwolonych",
    remove_from_allowlist_action: "Usuń z listy dozwolonych",
    failed_to_allow_sender:
      "Ten nadawca nie został dodany do listy dozwolonych. Spróbuj ponownie.",
    press_enter: "Enter",
    press_enter_to_view_all: "Naciśnij Enter, aby wyświetlić wszystkie wyniki",
    stop: "Zatrzymaj",
    more_aliases: "{{count}} więcej aliasów",
    profile: "Profil",
    sending_in_seconds: "Wysyłanie za {{seconds}} sekund(y)...",
    sending_in_one_second: "Wysyłanie za 1 sekundę...",
    message_will_be_sent_shortly: "Twoja wiadomość zostanie wkrótce wysłana",
    remove_recovery_email: "Usuń e-mail odzyskiwania",
    step_up_description:
      "Ze względów bezpieczeństwa potwierdź hasło, aby kontynuować.",
    step_up_error:
      "Nieprawidłowe hasło lub kod weryfikacyjny. Spróbuj ponownie.",
    step_up_key_needs_browser:
      "Aplikacja komputerowa nie może używać kluczy bezpieczeństwa ani kluczy dostępu. Aby wprowadzić tę zmianę, otwórz Aster w przeglądarce.",
    step_up_security_key_hint:
      "Po wpisaniu hasła zostaniesz poproszony o weryfikację kluczem bezpieczeństwa.",
    security_key_add_step_up_hint:
      "Po wpisaniu hasła potwierdź tożsamość kluczem bezpieczeństwa, który jest już na Twoim koncie. Nowy klucz dodasz w następnym kroku.",
    security_key_add_ready:
      "Podłącz klucz bezpieczeństwa, który chcesz dodać, a następnie wybierz Kontynuuj.",
    security_key_confirmation_expired:
      "Potwierdzenie wygasło. Potwierdź hasło ponownie, aby kontynuować.",
    security_key_error_canceled:
      "Żądanie klucza bezpieczeństwa zostało anulowane. Spróbuj ponownie w dogodnej chwili.",
    security_key_error_timed_out:
      "Upłynął czas żądania klucza bezpieczeństwa. Spróbuj ponownie i dotknij klucza, gdy przeglądarka o to poprosi.",
    security_key_error_already_registered:
      "Ten klucz bezpieczeństwa jest już na Twoim koncie. Użyj innego klucza.",
    security_key_error_not_supported:
      "Klucze bezpieczeństwa nie są dostępne w tej przeglądarce lub na tej stronie. Spróbuj w innej przeglądarce.",
    security_key_error_needs_pin:
      "Ten klucz bezpieczeństwa nie może ukończyć żądania. Jeśli klucz nie ma kodu PIN, ustaw go i spróbuj ponownie.",
    security_key_error_not_recognized:
      "Aster nie mógł zweryfikować klucza bezpieczeństwa, który jest już na Twoim koncie. Podłącz klucz, który został już dodany, a nie nowy, i spróbuj ponownie.",
    security_key_error_failed:
      "Wystąpił problem z kluczem bezpieczeństwa. Spróbuj ponownie.",
    recovery_email_removed: "E-mail odzyskiwania został usunięty",
    recovery_email_hidden: "Zapisano na tym koncie",
    recovery_email_delivery_description:
      "Aby otrzymywać na ten adres wiadomości o resetowaniu hasła i koncie, Aster Mail musi przechowywać jego czytelną kopię na serwerze.",
    recovery_email_delivery_allow: "Zezwól na wiadomości odzyskiwania",
    recovery_email_delivery_allowed:
      "Wiadomości odzyskiwania są włączone dla tego adresu.",
    recovery_email_delivery_failed:
      "Nie udało się włączyć wiadomości odzyskiwania. Spróbuj ponownie.",
    failed_save_profile_color:
      "Wybrany kolor nie został zapisany. Spróbuj ponownie.",
    image_load_failed: "Ten obraz się nie załadował. Spróbuj odświeżyć stronę.",
    image_processing_failed:
      "Nie udało się przetworzyć tego obrazu. Spróbuj z innym plikiem.",
    alias_avatar_updated: "Avatar aliasu został zaktualizowany",
    alias_avatar_removed: "Avatar aliasu został usunięty",
    failed_update_alias_avatar:
      "Awatar aliasu nie został zaktualizowany. Spróbuj ponownie.",
    alias_display_name_updated: "Nazwa wyświetlana została zaktualizowana",
    failed_update_alias_display_name:
      "Nazwa wyświetlana nie została zaktualizowana. Spróbuj ponownie.",
    display_name_too_long:
      "Ta nazwa wyświetlana przekracza limit długości. Użyj krótszej nazwy.",
    add_display_name_placeholder: "Dodaj nazwę wyświetlaną",
    edit_display_name: "Edytuj nazwę wyświetlaną",
    alias_note_updated: "Notatka zaktualizowana",
    alias_websites_updated: "Zaktualizowano strony",
    failed_update_alias_websites:
      "Nie udało się zapisać stron. Spróbuj ponownie.",
    alias_website_invalid:
      "To nie wygląda na prawidłowy adres strony. Spróbuj np. example.com.",
    alias_websites_limit_reached: "Możesz zapisać do 10 stron na alias.",
    add_alias_website: "Dodaj stronę",
    add_alias_website_placeholder: "Dodaj stronę, na której się zarejestrowano",
    alias_add_details: "Dodaj szczegóły",
    alias_websites_count: "{{count}} stron",
    remove_alias_website: "Usuń stronę",
    failed_update_alias_note: "Spróbuj ponownie.",
    alias_note_too_long:
      "Ta notatka przekracza limit długości. Użyj krótszej notatki.",
    add_alias_note_placeholder: "Dodaj notatkę",
    edit_alias_note: "Edytuj notatkę",
    change_alias_avatar: "Zmień zdjęcie profilowe",
    remove_alias_avatar: "Usuń zdjęcie profilowe",
    alias_avatars_locked:
      "Niestandardowe avatary są dostępne w planach płatnych. Uaktualnij plan, aby je włączyć.",
    not_now: "Nie teraz",
    scanning_mailbox: "Skanowanie skrzynki pocztowej...",
    marking_as_read_count:
      "Oznaczanie {{completed}} z {{total}} jako przeczytane...",
    trash_empty_failed:
      "Nie udało się opróżnić Kosza. Spróbuj ponownie za chwilę. Nic nie zostało usunięte.",
    conversations_starred_bulk: "{{count}} wątek(ów) oznaczono gwiazdką",
    conversations_unstarred_bulk: "Usunięto gwiazdkę z {{count}} wątek(ów)",
    conversations_moved_to_inbox_bulk:
      "Przeniesiono {{count}} wątek(ów) do skrzynki odbiorczej",
    conversations_marked_as_not_spam_bulk:
      "Oznaczono {{count}} wątek(ów) jako nie spam",
    bulk_action_partially_applied:
      "Zaktualizowano {{count}} z {{total}} wątków. Reszta nie została zmieniona.",
    bulk_action_truncated:
      "Ta operacja objęła pierwsze {{count}} wiadomości. Uruchom ją ponownie, aby objąć resztę.",
    bulk_action_continues_in_background:
      "Pozostałe wiadomości są nadal aktualizowane w tle.",
    select_none: "Brak",
    select_read: "Przeczytane",
    select_unread: "Nieprzeczytane",
    select_starred: "Oznaczone gwiazdką",
    select_unstarred: "Bez gwiazdki",
    select_label: "Wybierz",
    simple_toolbar: "Proste",
    advanced_toolbar: "Zaawansowane",
    switch_to_simple: "Przełącz na widok prosty",
    switch_to_advanced: "Przełącz na widok zaawansowany",
    star_selected: "Oznacz gwiazdką",
    all_short: "Wszystkie",
    search_failed_try_again:
      "Wyszukiwanie nie zostało ukończone. Spróbuj jeszcze raz za chwilę.",
    search_load_failed_try_again:
      "Nie udało się wczytać wiadomości do wyszukiwania. Spróbuj ponownie. Twoja poczta jest bezpieczna.",
    failed_to_set_folder_password:
      "Hasło folderu nie zostało zapisane. Spróbuj ponownie. Zawartość folderu jest bez zmian.",
    failed_to_change_folder_password:
      "Hasło folderu się nie zmieniło. Spróbuj ponownie. Stare hasło nadal działa.",
    failed_to_remove_folder_password:
      "Nie udało się usunąć hasła folderu. Spróbuj ponownie. Folder pozostaje zablokowany.",
    wkd_encrypted_description:
      "Zaszyfrowano przy użyciu opublikowanego klucza publicznego odbiorcy.",
    sender_verified: "Nadawca zweryfikowany",
    sender_verified_desc:
      "Podpis w tej wiadomości jest zgodny z opublikowanym kluczem nadawcy.",
    sender_invalid: "Podpis nadawcy nie pasuje",
    sender_invalid_desc:
      "Ta wiadomość jest podpisana, ale podpis nie odpowiada tożsamości publikowanej przez nadawcę. Mogła zostać zmodyfikowana lub wysłana przez kogoś innego. Zanim podejmiesz działania w ważnej sprawie, potwierdź ją innym kanałem.",
    sender_invalid_short: "Niezgodny podpis",
    sender_no_keys: "Nie udało się zweryfikować tożsamości nadawcy",
    sender_no_keys_desc:
      "Nie udało się znaleźć tożsamości nadawcy, więc Aster nie może potwierdzić, że wiadomość pochodzi od tej osoby. Zachowaj ostrożność wobec poufnych treści w tej wiadomości.",
    sender_unsigned: "Nadawca nie podpisał tej wiadomości",
    sender_unsigned_desc:
      "Ta wiadomość nie jest podpisana, więc Aster nie może potwierdzić, że pochodzi od tego nadawcy. Zachowaj ostrożność wobec poufnych treści w tej wiadomości.",
    sender_signed: "Podpisana",
    sender_signed_desc:
      "Ta wiadomość jest podpisana opublikowanym kluczem nadawcy. Aster nie może potwierdzić, że podpis obejmuje temat, nazwę nadawcy, odbiorców ani datę.",
    action_undone: "Cofnięto działanie",
    device_revoked:
      "To urządzenie zostało usunięte z Twojego konta i nastąpiło wylogowanie. Jeśli to nie Ty, zmień hasło natychmiast na astermail.org/security.",
    pending_deletion_title: "Konto zaplanowane do usunięcia",
    pending_deletion_days:
      "Twoje konto zostanie usunięte za {{days}} dni. Anuluj usunięcie, aby zachować konto i przywrócić dostęp do poczty.",
    pending_deletion_body:
      "Twoje konto jest zaplanowane do usunięcia. Anuluj usuwanie, aby zachować konto i odzyskać dostęp do poczty.",
    pending_deletion_sign_out: "Wyloguj się",
    pending_deletion_error: "Nie udało się przywrócić konta. Spróbuj ponownie.",
    pending_deletion_keep: "Zachowaj moje konto",
    pending_deletion_cancelling: "Anulowanie...",
    family_2fa_title: "Wymagane uwierzytelnianie dwuskładnikowe",
    family_2fa_body:
      "Twój plan rodzinny wymaga uwierzytelniania dwuskładnikowego. Włącz je, aby nadal korzystać z tego konta.",
    family_2fa_action: "Włącz uwierzytelnianie dwuskładnikowe",
    family_2fa_sign_out: "Wyloguj się",
    pin_preferred_sender: "Przypnij jako preferowanego nadawcę",
    unpin_preferred_sender: "Odepnij preferowanego nadawcę",
    n_more_recipients: "+{{count}} więcej",
    file_exceeds_max_size:
      '"{{name}}" przekracza limit {{size}} dla pojedynczego pliku. Użyj mniejszego pliku lub udostępnij link.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" przekracza limit {{size}} na plik w Twoim planie. Wyższy plan zwiększa go do {{max_size}}.',
    adding_file_would_exceed_limit:
      'Dodanie "{{name}}" spowoduje przekroczenie limitu {{size}} dla załączników. Najpierw usuń plik lub wyślij go w oddzielnej wiadomości.',
    file_already_attached:
      'Plik "{{name}}" jest już dołączony do tej wiadomości.',
    metadata_not_removed:
      "Nie udało się usunąć ukrytych metadanych z {{names}}. Plik został załączony bez zmian.",
    failed_to_read_named_file:
      'Nie udało się odczytać "{{name}}". Spróbuj z innym plikiem.',
    unknown_error: "Coś poszło nie tak. Spróbuj ponownie.",
    unsaved_changes_title: "Odrzucić zmiany?",
    unsaved_changes_body:
      "Wprowadzone dane nie są zapisane. Jeśli teraz zamkniesz formularz, utracisz je.",
    unknown_sender: "Nieznany",
    unknown_merchant: "Nieznany sprzedawca",
    uncategorized: "Bez kategorii",
    draft_category: "Wersja robocza",
    scheduled_category: "Zaplanowane",
    account_suspended: "Twoje konto jest zawieszone.",
    account_limit_reached:
      "Osiągnięto limit kont dla tej sieci. Jeśli to wygląda na błąd, napisz na hello@aster.me.",
    health_check_failed: "Diagnostyka nie została ukończona. Spróbuj ponownie.",
    print_from: "Od:",
    print_to: "Do:",
    print_cc: "DW:",
    print_bcc: "UDW:",
    print_date: "Data:",
    print_no_subject: "(Brak tematu)",
    print_email_title: "E-mail",
    save_recovery_codes_title: "Kody odzyskiwania Aster Mail",
    save_recovery_codes_dialog: "Zapisz kody odzyskiwania",
    recovery_pdf_title: "Kody odzyskiwania Aster",
    recovery_pdf_keep_safe: "PRZECHOWUJ TEN DOKUMENT W BEZPIECZNYM MIEJSCU",
    recovery_pdf_account: "Konto:",
    recovery_pdf_generated: "Wygenerowano:",
    recovery_pdf_important_warning: "Ważne",
    recovery_pdf_code_used_once:
      "Każdego kodu można użyć tylko raz.",
    recovery_pdf_store_secure:
      "Przechowuj ten dokument w bezpiecznym miejscu (sejf, skrytka bankowa)",
    recovery_pdf_no_digital:
      "NIE przechowuj w formie cyfrowej ani nie udostępniaj nikomu",
    recovery_pdf_unrecoverable:
      "Bez tych kodów nikt nie będzie w stanie przywrócić dostępu do konta, jeśli zapomnisz hasła, a zaszyfrowana poczta zostanie bezpowrotnie utracona.",
    recovery_pdf_your_codes: "Twoje kody odzyskiwania",
    recovery_pdf_used: "Użyty",
    recovery_pdf_footer: "Aster Mail - szyfrowanie end-to-end",
    recovery_text_title: "KODY ODZYSKIWANIA Aster",
    recovery_text_keep_safe: "PRZECHOWUJ TEN PLIK W BEZPIECZNYM MIEJSCU",
    recovery_text_store_secure: "Przechowuj ten plik w bezpiecznym miejscu",
    recovery_text_no_share: "Nie udostępniaj nikomu",
    recovery_text_unrecoverable:
      "Bez tych kodów nikt nie będzie w stanie przywrócić dostępu do konta, jeśli zapomnisz hasła.",
    recovery_text_your_codes: "TWOJE KODY ODZYSKIWANIA:",
    recovery_text_mark_used: "Oznacz kody jako użyte:",
    recovery_text_code_used_on: "Kod {{ number }} użyty dnia: ____________",
    custom_fields: "Pola niestandardowe",
    click_to_add_value: "Kliknij, aby dodać wartość...",
    no_custom_fields_yet:
      "Nie zdefiniowano jeszcze żadnych pól niestandardowych",
    and_n_more: "I {{count}} więcej...",
    import_one_contact: "Importuj 1 kontakt",
    import_n_contacts: "Importuj {{count}} kontaktów",
    one_email: "1 wiadomość",
    use_biometry_to_unlock: "Użyj {{name}}, aby odblokować",
    unlock_with_biometry: "Odblokuj za pomocą {{name}}",
    images_count: "{{count}} obrazy",
    blocked_items_count: "{{count}} elementów",
    n_more: "+{{count}} więcej",
    x_of_y: "{{ current }} z {{ total }}",
    back_to_inbox: "Wróć do skrzynki odbiorczej",
    to_recipient: "do",
    on_separator: "dnia",
    time_days_short: "d",
    time_hours_short: "g",
    time_minutes_short: "min",
    time_seconds_short: "s",
    folder_fallback: "folder",
    label_fallback: "etykieta",
    permission_denied:
      "Nie masz uprawnień do wykonania tej czynności. Jeśli to wygląda na błąd, skontaktuj się z administratorem.",
    n_contacts_imported: "Zaimportowano {{ count }} kontaktów",
    n_contacts_imported_one: "Zaimportowano {{ count }} kontakt",
    n_contacts_imported_few: "Zaimportowano {{ count }} kontakty",
    yourname_placeholder: "twojanazwa",
    contacts_deleted: "Usunięto {{ count }} kontakt(ów)",
    contacts_starred: "Oznaczono gwiazdką {{ count }} kontakt(ów)",
    contacts_unstarred: "Usunięto gwiazdkę z {{ count }} kontakt(ów)",
    auth_fail_tooltip_intro:
      "Ta wiadomość nie przeszła następujących kontroli nadawcy:",
    auth_fail_tooltip_spf:
      "Serwer, który wysłał tę wiadomość, nie jest zatwierdzonym nadawcą dla domeny w wierszu Od.",
    auth_fail_tooltip_dkim:
      "Brakuje podpisu nadawcy lub jest on niezgodny, więc Aster nie może potwierdzić, że wiadomość nie została zmieniona w drodze.",
    auth_fail_tooltip_dmarc:
      "Polityka tej domeny nakazuje odrzucenie takich wiadomości.",
    label_system_inbox: "Skrzynka odbiorcza",
    label_system_sent: "Wysłane",
    label_system_drafts: "Wersje robocze",
    label_system_trash: "Kosz",
    label_system_spam: "Spam",
    label_system_archive: "Archiwum",
    onboarding_checklist_title: "Pierwsze kroki",
    onboarding_checklist_install_app: "Zainstaluj aplikację",
    onboarding_checklist_import_mail: "Zaimportuj starą pocztę",
    onboarding_checklist_recovery_method: "Dodaj metodę odzyskiwania",
    onboarding_checklist_domain_heading: "Użyj własnej domeny",
    onboarding_checklist_domain_badge: "Opcjonalne",
    onboarding_checklist_domain_get: "Kup własną domenę",
    onboarding_checklist_domain_existing: "Użyj domeny, którą już masz",
    onboarding_checklist_hide_forever: "Ukryj listę samouczków na stałe",
    onboarding_checklist_shortcuts: "Skróty klawiszowe",
    onboarding_checklist_open: "Pokaż listę samouczków",
    onboarding_checklist_close: "Zamknij listę samouczków",
    onboarding_checklist_task_done: "Ukończono",
    onboarding_checklist_first_email: "Wyślij pierwszą wiadomość",
    recovery_reminder_title: "Dodaj sposób na powrót do konta",
    recovery_reminder_body:
      "Aster szyfruje Twoją pocztę Twoim hasłem, więc nikt nie zresetuje go za Ciebie. Dodaj adres do odzyskiwania, aby zachować dostęp.",
    recovery_reminder_action: "Dodaj adres do odzyskiwania",
    recovery_reminder_later: "Później",
    recovery_reminder_dont_show_again: "Nie pokazuj ponownie",
    recovery_email_reminder: "Przypomnienie o e-mailu odzyskiwania",
    recovery_email_reminder_description:
      "Wyświetla przypomnienie na Twoich urządzeniach, dopóki nie dodasz e-maila odzyskiwania.",
    two_factor_prompt_banner:
      "Chroń swoje konto za pomocą uwierzytelniania dwuskładnikowego.",
    two_factor_prompt_action: "Włącz",
    two_factor_prompt_later: "Nie teraz",
    recovery_codes_reminder_title: "Zapisz kody odzyskiwania",
    recovery_codes_reminder_body:
      "Aster szyfruje Twoją pocztę Twoim hasłem, więc nikt nie zresetuje go za Ciebie. Kody odzyskiwania to jedyna droga powrotu do zaszyfrowanej poczty.",
    recovery_codes_reminder_action: "Pobierz kody odzyskiwania",
    recovery_codes_low_reminder_title: "Zostało Ci mało kodów odzyskiwania",
    recovery_codes_low_reminder_body:
      "Każdy kod działa raz, a zostało Ci {{count}}. Pobierz nowe kody, aby nie stracić dostępu.",
    recovery_codes_low_reminder_body_one:
      "Każdy kod działa raz, a został Ci {{count}}. Pobierz nowe kody, aby nie stracić dostępu.",
    recovery_codes_low_reminder_body_few:
      "Każdy kod działa raz, a zostały Ci {{count}}. Pobierz nowe kody, aby nie stracić dostępu.",
    recovery_codes_low_reminder_action: "Pobierz nowe kody",
    recovery_codes_refresh_title: "Pobierz nowe kody odzyskiwania",
    recovery_codes_refresh_body:
      "Twoje kody odzyskiwania są nieaktualne. Pobierz nowe kody i zapisz je w bezpiecznym miejscu. Gdy otrzymasz nowe kody, stare przestaną działać.",
    recovery_phrase_migrate_title: "Przejdź na kody odzyskiwania",
    recovery_phrase_migrate_body:
      "Frazy odzyskiwania zostaną wycofane. Pobierz teraz kody odzyskiwania, aby nadal móc odzyskać konto.",
    recovery_phrase_migrate_action: "Pobierz kody",
    plan_prompt_title: "Korzystasz z planu darmowego",
    plan_prompt_body:
      "Plany płatne dają więcej miejsca, własne domeny i nieograniczone aliasy.",
    plan_prompt_action: "Zobacz plany",
    plan_prompt_dismiss: "Odrzuć",
    change_icon: "Zmień ikonę",
    more_information: "Więcej informacji",
    or: "lub",
    help: "Pomoc",
    go_to_inbox: "Przejdź do skrzynki odbiorczej",
    removing: "Usuwanie...",
    upgrade_tooltip: "Zyskaj więcej miejsca, aliasów i własnych domen",
    dns_host_leave_blank: "Pozostaw puste",
    dns_host_provider_hint:
      "{{provider}} używa tego formatu w polu hosta. Skopiuj go dokładnie tak, jak podano.",
    dns_host_zone_hint:
      "Ta nazwa hosta jest względna wobec {{zone}}, czyli domeny, w której zarządzasz rekordami DNS.",
    dns_full_record_name: "Pełna nazwa rekordu",
    purchase_congrats_title: "Gratulacje",
    recipient_key_outdated: "Klucz odbiorcy jest nieaktualny",
    recipient_key_outdated_desc:
      "Opublikowany klucz tego odbiorcy wygasł lub jest nieprawidłowy, więc wiadomości nie da się zaszyfrować end-to-end. Zostanie wysłana chroniona tylko w tranzycie.",
    post_quantum_unavailable_title: "Wysłać bez szyfrowania postkwantowego?",
    post_quantum_send_anyway: "Wyślij mimo to",
    key_trust_change_title: "Klucz szyfrowania się zmienił",
    key_trust_change_message:
      "Klucz szyfrowania dla {{recipients}} zmienił się od ostatniego sprawdzenia. Przed wysłaniem potwierdź nowy odcisk klucza z odbiorcą innym kanałem.",
    key_trust_change_detail: "{{email}}: było {{prior}}, jest {{current}}.",
    key_trust_unreadable_message:
      "Zapisanego klucza szyfrowania dla {{recipients}} nie można odczytać na tym urządzeniu. Przed wysłaniem potwierdź bieżący odcisk klucza z odbiorcą innym kanałem.",
    key_trust_unreadable_detail: "{{email}}: jest {{current}}.",
    key_trust_own_message:
      "Klucz szyfrowania Twojego adresu {{recipients}} zmienił się. Jeśli nie resetowałeś kluczy ani nie konfigurowałeś nowego urządzenia, nie ufaj nowemu kluczowi.",
    key_trust_change_confirm: "Zaufaj nowemu kluczowi",
    key_trust_missing_title: "Nie znaleziono klucza szyfrowania",
    key_trust_missing_message:
      "Na tym urządzeniu był zapisany klucz szyfrowania dla {{recipients}}, ale teraz żaden klucz nie jest dostępny. Jeśli kontynuujesz, ta wiadomość zostanie wysłana bez szyfrowania end-to-end. Przed wysłaniem potwierdź to z odbiorcą innym kanałem.",
    key_trust_missing_detail: "{{email}}: było {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: zapisanego klucza nie można odczytać.",
    key_trust_missing_confirm: "Wyślij bez szyfrowania",
    key_trust_external_title: "Wysłać bez szyfrowania end-to-end?",
    key_trust_external_message:
      "Na tym urządzeniu jest zapis szyfrowania end-to-end dla {{recipients}}, ale serwer zgłasza teraz adres spoza Aster. Jeśli kontynuujesz, ta wiadomość zostanie wysłana bez szyfrowania end-to-end, a serwer będzie mógł ją odczytać. Przed wysłaniem potwierdź to z odbiorcą innym kanałem.",
    key_trust_account_key_detail:
      "{{email}} klucz konta: wcześniej {{prior}}, teraz {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} klucz tożsamości: wcześniej {{prior}}, teraz {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} klucz konta: teraz {{current}}, wcześniej niepotwierdzony.",
    key_trust_identity_key_new_detail:
      "{{email}} klucz tożsamości: teraz {{current}}, wcześniej niepotwierdzony.",
    key_trust_unconfirmed_title: "Klucz szyfrowania niepotwierdzony",
    key_trust_unconfirmed_message:
      "To urządzenie nie potwierdziło klucza szyfrowania dla {{recipients}}. Zanim przejdziesz dalej, porównaj odcisk klucza z tą osobą w inny sposób.",
    key_trust_unconfirmed_detail:
      "Bieżący odcisk klucza dla {{email}}: {{current}}.",
    key_trust_undated_detail:
      "Nie można potwierdzić daty podpisania nowego klucza dla {{email}}, ale klucz zapisany przez Ciebie wcześniej miał taką datę.",
    key_trust_unconfirmed_confirm: "Zaufaj kluczowi",
    post_quantum_downgrade_title:
      "Wysłać bez oczekiwanych kluczy postkwantowych?",
    post_quantum_downgrade_message:
      "{{recipients}} publikuje klucze postkwantowe, ale Aster nie znalazł żadnego, który może potwierdzić dla tej wiadomości. Przyczyną może być problem serwera albo manipulacja przy pobieraniu kluczy. Aby zachować ochronę postkwantową, anuluj i spróbuj ponownie później.",
    post_quantum_unverified_message:
      "Aster nie mógł potwierdzić kluczy postkwantowych odbiorcy {{recipients}}, więc ta wiadomość może użyć tylko standardowego szyfrowania end-to-end. Spróbuj ponownie za chwilę albo poproś tę osobę o otwarcie Aster, aby ponownie opublikować klucze.",
    post_quantum_unavailable_message:
      "{{recipients}} nie opublikował jeszcze kluczy postkwantowych, więc ta wiadomość może użyć tylko standardowego szyfrowania end-to-end. Poproś tę osobę o otwarcie Aster lub zaktualizowanie aplikacji.",
    too_many_attachments:
      "Jedna wiadomość może zawierać {{count}} załączników. Resztę wyślij w osobnej wiadomości.",
    more_folders_one: "jeszcze {{count}} folder",
    more_folders_few: "jeszcze {{count}} foldery",
    more_folders_many: "jeszcze {{count}} folderów",
    more_folders_other: "jeszcze {{count}} folderu",
    more_labels_one: "jeszcze {{count}} etykieta",
    more_labels_few: "jeszcze {{count}} etykiety",
    more_labels_many: "jeszcze {{count}} etykiet",
    more_labels_other: "jeszcze {{count}} etykiety",
    more_aliases_one: "jeszcze {{count}} alias",
    more_aliases_few: "jeszcze {{count}} aliasy",
    more_aliases_many: "jeszcze {{count}} aliasów",
    more_aliases_other: "jeszcze {{count}} aliasu",
    in_x_minutes_one: "Za {{count}} minutę",
    in_x_minutes_few: "Za {{count}} minuty",
    in_x_minutes_many: "Za {{count}} minut",
    in_x_minutes_other: "Za {{count}} minuty",
    minutes_remaining_one: "Pozostała {{count}} minuta",
    minutes_remaining_few: "Pozostały {{count}} minuty",
    minutes_remaining_many: "Pozostało {{count}} minut",
    minutes_remaining_other: "Pozostało {{count}} minuty",
    hours_remaining_one: "Pozostała {{count}} godzina",
    hours_remaining_few: "Pozostały {{count}} godziny",
    hours_remaining_many: "Pozostało {{count}} godzin",
    hours_remaining_other: "Pozostało {{count}} godziny",
    days_remaining_one: "Pozostała {{count}} dzień",
    days_remaining_few: "Pozostały {{count}} dni",
    days_remaining_many: "Pozostało {{count}} dni",
    days_remaining_other: "Pozostało {{count}} dnia",
    weeks_remaining_one: "Pozostała {{count}} tydzień",
    weeks_remaining_few: "Pozostały {{count}} tygodnie",
    weeks_remaining_many: "Pozostało {{count}} tygodni",
    weeks_remaining_other: "Pozostało {{count}} tygodnia",
    minutes_ago_long_one: "{{count}} minuta temu",
    minutes_ago_long_few: "{{count}} minuty temu",
    minutes_ago_long_many: "{{count}} minut temu",
    minutes_ago_long_other: "{{count}} minuty temu",
    hours_ago_long_one: "{{count}} godzina temu",
    hours_ago_long_few: "{{count}} godziny temu",
    hours_ago_long_many: "{{count}} godzin temu",
    hours_ago_long_other: "{{count}} godziny temu",
    days_ago_long_one: "{{count}} dzień temu",
    days_ago_long_few: "{{count}} dni temu",
    days_ago_long_many: "{{count}} dni temu",
    days_ago_long_other: "{{count}} dnia temu",
    weeks_ago_long_one: "{{count}} tydzień temu",
    weeks_ago_long_few: "{{count}} tygodnie temu",
    weeks_ago_long_many: "{{count}} tygodni temu",
    weeks_ago_long_other: "{{count}} tygodnia temu",
    months_ago_long_one: "{{count}} miesiąc temu",
    months_ago_long_few: "{{count}} miesiące temu",
    months_ago_long_many: "{{count}} miesięcy temu",
    months_ago_long_other: "{{count}} miesiąca temu",
    emails_marked_as_read_one: "{{count}} wiadomość oznaczono jako przeczytaną",
    emails_marked_as_read_few:
      "{{count}} wiadomości oznaczono jako przeczytane",
    emails_marked_as_read_many:
      "{{count}} wiadomości oznaczono jako przeczytane",
    emails_marked_as_read_other:
      "{{count}} wiadomości oznaczono jako przeczytane",
    emails_archived_one: "{{count}} wiadomość zarchiwizowano",
    emails_archived_few: "{{count}} wiadomości zarchiwizowano",
    emails_archived_many: "{{count}} wiadomości zarchiwizowano",
    emails_archived_other: "{{count}} wiadomości zarchiwizowano",
    emails_moved_to_trash_one: "{{count}} wiadomość przeniesiono do kosza",
    emails_moved_to_trash_few: "{{count}} wiadomości przeniesiono do kosza",
    emails_moved_to_trash_many: "{{count}} wiadomości przeniesiono do kosza",
    emails_moved_to_trash_other: "{{count}} wiadomości przeniesiono do kosza",
    emails_starred_one: "{{count}} wiadomość oznaczono gwiazdką",
    emails_starred_few: "{{count}} wiadomości oznaczono gwiazdką",
    emails_starred_many: "{{count}} wiadomości oznaczono gwiazdką",
    emails_starred_other: "{{count}} wiadomości oznaczono gwiazdką",
    emails_unstarred_one: "{{count}} wiadomość bez gwiazdki",
    emails_unstarred_few: "{{count}} wiadomości bez gwiazdki",
    emails_unstarred_many: "{{count}} wiadomości bez gwiazdki",
    emails_unstarred_other: "{{count}} wiadomości bez gwiazdki",
    emails_permanently_deleted_one: "{{count}} wiadomość usunięto trwale",
    emails_permanently_deleted_few: "{{count}} wiadomości usunięto trwale",
    emails_permanently_deleted_many: "{{count}} wiadomości usunięto trwale",
    emails_permanently_deleted_other: "{{count}} wiadomości usunięto trwale",
    emails_snoozed_until_one: "{{count}} wiadomość odłożono do {{time}}",
    emails_snoozed_until_few: "{{count}} wiadomości odłożono do {{time}}",
    emails_snoozed_until_many: "{{count}} wiadomości odłożono do {{time}}",
    emails_snoozed_until_other: "{{count}} wiadomości odłożono do {{time}}",
    emails_added_to_folder_one: "{{count}} wiadomość dodano do {{folder}}",
    emails_added_to_folder_few: "{{count}} wiadomości dodano do {{folder}}",
    emails_added_to_folder_many: "{{count}} wiadomości dodano do {{folder}}",
    emails_added_to_folder_other: "{{count}} wiadomości dodano do {{folder}}",
    emails_will_reappear_one:
      "{{count}} wiadomość pojawi się ponownie {{time}}",
    emails_will_reappear_few:
      "{{count}} wiadomości pojawią się ponownie {{time}}",
    emails_will_reappear_many:
      "{{count}} wiadomości pojawią się ponownie {{time}}",
    emails_will_reappear_other:
      "{{count}} wiadomości pojawią się ponownie {{time}}",
    drafts_deleted_one: "{{count}} wersję roboczą usunięto trwale",
    drafts_deleted_few: "{{count}} wersje robocze usunięto trwale",
    drafts_deleted_many: "{{count}} wersji roboczych usunięto trwale",
    drafts_deleted_other: "{{count}} wersji roboczej usunięto trwale",
    spam_emails_moved_to_trash_one:
      "{{count}} wiadomość spam przeniesiono do kosza",
    spam_emails_moved_to_trash_few:
      "{{count}} wiadomości spam przeniesiono do kosza",
    spam_emails_moved_to_trash_many:
      "{{count}} wiadomości spam przeniesiono do kosza",
    spam_emails_moved_to_trash_other:
      "{{count}} wiadomości spam przeniesiono do kosza",
    spam_emails_permanently_deleted_one:
      "{{count}} wiadomość spam usunięto trwale",
    spam_emails_permanently_deleted_few:
      "{{count}} wiadomości spam usunięto trwale",
    spam_emails_permanently_deleted_many:
      "{{count}} wiadomości spam usunięto trwale",
    spam_emails_permanently_deleted_other:
      "{{count}} wiadomości spam usunięto trwale",
    newsletters_archived_one: "{{count}} newsletter zarchiwizowano",
    newsletters_archived_few: "{{count}} newslettery zarchiwizowano",
    newsletters_archived_many: "{{count}} newsletterów zarchiwizowano",
    newsletters_archived_other: "{{count}} newslettera zarchiwizowano",
    conversations_marked_as_spam_bulk_one:
      "{{count}} rozmowę oznaczono jako spam",
    conversations_restored_bulk_one: "{{count}} rozmowę przywrócono",
    conversations_snoozed_bulk_one: "{{count}} rozmowę odłożono",
    conversations_marked_as_read_bulk_one:
      "{{count}} rozmowę oznaczono jako przeczytane",
    conversations_marked_as_unread_bulk_one:
      "{{count}} rozmowę oznaczono jako nieprzeczytane",
    conversations_starred_bulk_one: "{{count}} rozmowę oznaczono gwiazdką",
    conversations_unstarred_bulk_one: "{{count}} rozmowę bez gwiazdki",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} rozmowę przeniesiono do odebranych",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} rozmowę oznaczono jako nie spam",
    conversations_removed_from_folder_one:
      "{{count}} rozmowę usunięto z {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} rozmowę przeniesiono do {{folder}}",
    conversations_removed_label_one:
      "{{count}} rozmowę: usunięto etykietę {{label}}",
    conversations_added_label_one:
      "{{count}} rozmowę: dodano etykietę {{label}}",
    conversations_marked_as_spam_bulk_few:
      "{{count}} rozmowy oznaczono jako spam",
    conversations_restored_bulk_few: "{{count}} rozmowy przywrócono",
    conversations_snoozed_bulk_few: "{{count}} rozmowy odłożono",
    conversations_marked_as_read_bulk_few:
      "{{count}} rozmowy oznaczono jako przeczytane",
    conversations_marked_as_unread_bulk_few:
      "{{count}} rozmowy oznaczono jako nieprzeczytane",
    conversations_starred_bulk_few: "{{count}} rozmowy oznaczono gwiazdką",
    conversations_unstarred_bulk_few: "{{count}} rozmowy bez gwiazdki",
    conversations_moved_to_inbox_bulk_few:
      "{{count}} rozmowy przeniesiono do odebranych",
    conversations_marked_as_not_spam_bulk_few:
      "{{count}} rozmowy oznaczono jako nie spam",
    conversations_removed_from_folder_few:
      "{{count}} rozmowy usunięto z {{folder}}",
    conversations_moved_to_folder_few:
      "{{count}} rozmowy przeniesiono do {{folder}}",
    conversations_removed_label_few:
      "{{count}} rozmowy: usunięto etykietę {{label}}",
    conversations_added_label_few:
      "{{count}} rozmowy: dodano etykietę {{label}}",
    conversations_marked_as_spam_bulk_many:
      "{{count}} rozmów oznaczono jako spam",
    conversations_restored_bulk_many: "{{count}} rozmów przywrócono",
    conversations_snoozed_bulk_many: "{{count}} rozmów odłożono",
    conversations_marked_as_read_bulk_many:
      "{{count}} rozmów oznaczono jako przeczytane",
    conversations_marked_as_unread_bulk_many:
      "{{count}} rozmów oznaczono jako nieprzeczytane",
    conversations_starred_bulk_many: "{{count}} rozmów oznaczono gwiazdką",
    conversations_unstarred_bulk_many: "{{count}} rozmów bez gwiazdki",
    conversations_moved_to_inbox_bulk_many:
      "{{count}} rozmów przeniesiono do odebranych",
    conversations_marked_as_not_spam_bulk_many:
      "{{count}} rozmów oznaczono jako nie spam",
    conversations_removed_from_folder_many:
      "{{count}} rozmów usunięto z {{folder}}",
    conversations_moved_to_folder_many:
      "{{count}} rozmów przeniesiono do {{folder}}",
    conversations_removed_label_many:
      "{{count}} rozmów: usunięto etykietę {{label}}",
    conversations_added_label_many:
      "{{count}} rozmów: dodano etykietę {{label}}",
    conversations_marked_as_spam_bulk_other:
      "{{count}} rozmowy oznaczono jako spam",
    conversations_restored_bulk_other: "{{count}} rozmowy przywrócono",
    conversations_snoozed_bulk_other: "{{count}} rozmowy odłożono",
    conversations_marked_as_read_bulk_other:
      "{{count}} rozmowy oznaczono jako przeczytane",
    conversations_marked_as_unread_bulk_other:
      "{{count}} rozmowy oznaczono jako nieprzeczytane",
    conversations_starred_bulk_other: "{{count}} rozmowy oznaczono gwiazdką",
    conversations_unstarred_bulk_other: "{{count}} rozmowy bez gwiazdki",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} rozmowy przeniesiono do odebranych",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} rozmowy oznaczono jako nie spam",
    conversations_removed_from_folder_other:
      "{{count}} rozmowy usunięto z {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} rozmowy przeniesiono do {{folder}}",
    conversations_removed_label_other:
      "{{count}} rozmowy: usunięto etykietę {{label}}",
    conversations_added_label_other:
      "{{count}} rozmowy: dodano etykietę {{label}}",
    contacts_deleted_one: "Usunięto {{count}} kontakt",
    contacts_deleted_few: "Usunięto {{count}} kontakty",
    contacts_deleted_many: "Usunięto {{count}} kontaktów",
    contacts_deleted_other: "Usunięto {{count}} kontakty",
    contacts_starred_one: "Oznaczono gwiazdką {{count}} kontakt",
    contacts_starred_few: "Oznaczono gwiazdką {{count}} kontakty",
    contacts_starred_many: "Oznaczono gwiazdką {{count}} kontaktów",
    contacts_starred_other: "Oznaczono gwiazdką {{count}} kontakty",
    contacts_unstarred_one: "Usunięto gwiazdkę z {{count}} kontaktu",
    contacts_unstarred_few: "Usunięto gwiazdkę z {{count}} kontaktów",
    contacts_unstarred_many: "Usunięto gwiazdkę z {{count}} kontaktów",
    contacts_unstarred_other: "Usunięto gwiazdkę z {{count}} kontaktów",
    taps_to_developer_mode_one:
      "Jeszcze {{count}} dotknięcie do trybu programisty",
    taps_to_developer_mode_few:
      "Jeszcze {{count}} dotknięcia do trybu programisty",
    taps_to_developer_mode_many:
      "Jeszcze {{count}} dotknięć do trybu programisty",
    taps_to_developer_mode_other:
      "Jeszcze {{count}} dotknięcia do trybu programisty",
    delete_contacts_confirmation_one:
      "Usunąć {{count}} kontakt? Tej operacji nie można cofnąć.",
    delete_contacts_confirmation_few:
      "Usunąć {{count}} kontakty? Tej operacji nie można cofnąć.",
    delete_contacts_confirmation_many:
      "Usunąć {{count}} kontaktów? Tej operacji nie można cofnąć.",
    delete_contacts_confirmation_other:
      "Usunąć {{count}} kontaktu? Tej operacji nie można cofnąć.",
    sender_count_one: "{{count}} nadawcy",
    sender_count_few: "{{count}} nadawców",
    sender_count_many: "{{count}} nadawców",
    sender_count_other: "{{count}} nadawców",
    email_count_one: "{{count}} wiadomość",
    email_count_few: "{{count}} wiadomości",
    email_count_many: "{{count}} wiadomości",
    email_count_other: "{{count}} wiadomości",
    file_count_one: "{{count}} plik",
    file_count_few: "{{count}} pliki",
    file_count_many: "{{count}} plików",
    file_count_other: "{{count}} pliki",
    emails_from_senders_archived_one:
      "Zarchiwizowano {{count}} wiadomość od {{senders}}",
    emails_from_senders_archived_few:
      "Zarchiwizowano {{count}} wiadomości od {{senders}}",
    emails_from_senders_archived_many:
      "Zarchiwizowano {{count}} wiadomości od {{senders}}",
    emails_from_senders_archived_other:
      "Zarchiwizowano {{count}} wiadomości od {{senders}}",
    emails_from_senders_deleted_one:
      "Usunięto {{count}} wiadomość od {{senders}}",
    emails_from_senders_deleted_few:
      "Usunięto {{count}} wiadomości od {{senders}}",
    emails_from_senders_deleted_many:
      "Usunięto {{count}} wiadomości od {{senders}}",
    emails_from_senders_deleted_other:
      "Usunięto {{count}} wiadomości od {{senders}}",
    app_lock_attempts_remaining_one: "Pozostała {{count}} próba",
    app_lock_attempts_remaining_few: "Pozostały {{count}} próby",
    app_lock_attempts_remaining_many: "Pozostało {{count}} prób",
    app_lock_attempts_remaining_other: "Pozostały {{count}} próby",
    sender_count: "{{count}} nadawców",
    email_count: "{{count}} wiadomości",
    file_count: "{{count}} pliki",
    images_count_one: "{{count}} obraz",
    images_count_few: "{{count}} obrazy",
    images_count_many: "{{count}} obrazów",
    images_count_other: "{{count}} obrazy",
    contact_count_few: "{{count}} kontakty",
    contact_count_many: "{{count}} kontaktów",
    contact_count: "{{count}} kontakty",
    tray_show: "Pokaż Aster Mail",
    tray_quit: "Zakończ",
    tray_troubleshooting: "Problemy z wyświetlaniem (puste lub czarne okno)",
    tray_compat_on:
      "Użyj trybu zgodności i uruchom ponownie (pozostaje włączony)",
    tray_compat_off:
      "Użyj akceleracji sprzętowej i uruchom ponownie (domyślnie)",
    tray_display_reset: "Wyczyść pamięć podręczną obrazu i uruchom ponownie",
    push_new_message: "Masz nową wiadomość",
    new_reaction_body: "Masz nową reakcję",
    too_many_recipients_in_field:
      "Limit adresów w każdym z pól Do, DW i UDW wynosi {{max}}. Aby wysłać tę wiadomość, przenieś część adresów do drugiej.",
    too_many_recipients_in_message:
      "Jedna wiadomość może mieć maksymalnie {{max}} adresów w polach Do, DW i UDW. Podziel listę na mniejsze wiadomości.",
    credit_balance_changed:
      "Saldo środków zmieniło się, gdy płatność była otwarta. Zamknij płatność i zacznij od nowa, aby zastosować obecne saldo.",
    checking_for_keys: "Szukanie kluczy",
    contact_encryption_info:
      "Gdy kontakt opublikuje zweryfikowany klucz publiczny, Aster automatycznie szyfruje wysyłane do niego wiadomości.",
    contact_moved_to_trash: "Kontakt przeniesiony do kosza",
    contact_restored: "Kontakt przywrócony",
    contacts_in_trash_notice:
      "Kontakty w koszu są trwale usuwane po 30 dniach.",
    contacts_moved_to_trash: "Kontakty przeniesione do kosza",
    delete_group_confirmation:
      "Usunięcie grupy „{{name}}” kasuje samą grupę. Kontakty, które do niej należą, zostają w książce adresowej.",
    discard_new_contact_message:
      "Rozpoczęty kontakt nie został jeszcze zapisany. Jeśli teraz otworzysz inny kontakt, stracisz go.",
    export_selection_csv: "Eksportuj jako CSV",
    export_selection: "Eksportuj zaznaczenie",
    group_empty_hint:
      "Aby wypełnić tę grupę, zaznacz kontakty na karcie Kontakty i wybierz Dodaj do grupy.",
    group_modal_description: "Twórz grupy, aby pisać do wielu kontaktów naraz.",
    merge_contacts_hint:
      "Wybierz dane, które chcesz zachować. Pozostałe kontakty trafiają do kosza.",
    no_contact_changes: "Na razie brak zmian",
    no_contact_details:
      "Ten kontakt nie ma jeszcze żadnych danych. Wybierz Edytuj, aby je dodać.",
    no_groups_yet: "Na razie brak grup",
    share_contact_via_email: "Dołącz do nowej wiadomości",
    share_contact_device: "Udostępnij w innej aplikacji",
    biometry_fingerprint: "odcisku palca",
    biometry_face_recognition: "rozpoznawania twarzy",
    biometry_iris: "tęczówki",
    biometry_generic: "biometrii",
    share_via: "Udostępnij przez",
    zip_archive: "Archiwum ZIP",
  },
  settings: {
    referral_load_failed: "Nie udało się wczytać szczegółów zaproszenia.",
    sandbox_off_by_setting_notice:
      "To okno działa bez piaskownicy, ponieważ wyłączyła ją zmienna środowiskowa.",
    sandbox_off_notice:
      "To okno działa bez piaskownicy. Aby ją włączyć, zainstaluj bubblewrap, a następnie uruchom ponownie Aster Mail.",
    bill_thanks_title: "Dziękujemy za wspieranie Aster",
    bill_thanks_body: "Twoje wsparcie pomaga małemu zespołowi rozwijać Aster.",
    bill_thanks_free_title: "Dziękujemy, że korzystasz z Aster",
    bill_thanks_free_body:
      "Mały zespół z troską tworzy Aster. Przejdź na wyższy plan, gdy potrzebujesz więcej miejsca, aliasów lub własnych domen.",
    bill_attachments: "Załączniki",
    bill_dedicated_support: "Dedykowane wsparcie",
    bill_early_access: "Wczesny dostęp do nowych funkcji",
    bill_encrypted_export: "Zaszyfrowany eksport",
    bill_external_accounts: "Konta zewnętrzne",
    bill_key_rotation: "Rotacja kluczy",
    bill_members: "Członkowie",
    bill_priority_support: "Priorytetowe wsparcie",
    bill_protected_folders: "Chronione foldery",
    bill_receipt_tracking: "Śledzenie paragonów",
    bill_shared_aliases: "Współdzielone aliasy",
    bill_shared_storage: "Współdzielone miejsce",
    bill_tracker_protection: "Ochrona przed trackerami",
    bill_action_required: "Wymagane działanie",
    bill_add_funds: "Dodaj środki",
    bill_add_funds_body:
      "Środki pokrywają odnowienia i dodatki, zanim obciążymy Twoją kartę.",
    bill_add_more_storage: "Dodaj więcej miejsca",
    bill_aliases: "Aliasy",
    bill_all_good: "Wszystko w porządku",
    bill_almost_at_limit: "Blisko limitu",
    bill_almost_full: "Prawie pełne",
    bill_billed_monthly: "Rozliczane co miesiąc. Anuluj w dowolnym momencie.",
    bill_billed_yearly: "{{total}} rozliczane raz w roku",
    bill_bonus: "+{{amount}} bonusu",
    bill_buy: "Kup",
    bill_cancels_on: "Kończy się {{date}}",
    bill_compare_plans: "Porównaj plany",
    bill_credits: "Środki",
    bill_current_plan: "Obecny plan",
    bill_custom_domains: "Własne domeny",
    bill_family: "Rodzina",
    bill_history: "Historia rozliczeń",
    bill_individual: "Indywidualny",
    bill_limit_reached: "Osiągnięto limit",
    bill_manage_plan: "Zarządzaj planem",
    bill_of: "{{used}} z {{limit}}",
    bill_paid_until_crypto: "Opłacone do {{date}}",
    bill_pay_monthly: "Płać miesięcznie",
    bill_pay_with_card: "Zapłać kartą",
    bill_pay_with_crypto: "Zapłać kryptowalutą",
    bill_pay_yearly: "Płać rocznie",
    bill_payment: "Metoda płatności",
    bill_payment_subtitle: "Karty i dane rozliczeniowe",
    bill_plans: "Plany",
    bill_recent_transactions: "Ostatnie transakcje",
    bill_recommended: "Polecany",
    bill_renew_with_crypto: "Odnów kryptowalutą",
    bill_renews_on: "Odnowienie {{date}}",
    bill_save_percent: "Oszczędź {{percent}}%",
    bill_status_active: "Aktywny",
    bill_status_canceled: "Anulowany",
    bill_status_ends: "Koniec {{date}}",
    bill_status_payment_needed: "Wymagana płatność",
    bill_top_up: "Doładuj",
    bill_top_ups_unavailable: "Doładowania są obecnie niedostępne.",
    bill_up_to: "Do {{count}}",
    bill_update_payment: "Aktualizuj",
    bill_upgrade: "Ulepsz",
    bill_use_credits_renewals: "Używaj środków do odnowień",
    bill_use_credits_renewals_body:
      "Twoje saldo jest wykorzystywane, zanim obciążymy Twoją kartę.",
    alias_sent_mail_label: "Wysłane wiadomości",
    alias_sent_mail_desc: "Zobacz wiadomości wysłane z tego adresu.",
    account_enabled_tooltip: "To konto się synchronizuje.",
    account_pause_tooltip: "Wstrzymaj synchronizację",
    account_paused_tooltip: "Synchronizacja tego konta jest wstrzymana.",
    account_resume_tooltip: "Wznów synchronizację",
    app_password_create_link: "Utwórz hasło do aplikacji",
    app_password_required: "Wymagane hasło do aplikacji",
    category_newsletters: "Newslettery",
    edit_account_tooltip: "Edytuj konto",
    gmail_sync_continue: "Dalej",
    gmail_sync_open_google: "Otwórz ustawienia konta",
    gmail_sync_step_1:
      "Włącz weryfikację dwuetapową na swoim koncie, jeśli jeszcze nie jest włączona.",
    gmail_sync_step_3:
      "W ustawieniach poczty zaznacz „Pokaż w IMAP” dla „Wszystkie”, „Wysłane” i swoich etykiet, a limity rozmiaru folderów ustaw na „Nie ograniczaj”.",
    gmail_sync_title: "Utwórz hasło do aplikacji",
    gmail_wizard_connect: "Połącz skrzynkę",
    gmail_wizard_password_label: "Hasło do aplikacji",
    gmail_wizard_progress: "Krok {{current}} z {{total}}",
    gmail_wizard_reveal_password: "Pokaż hasło do aplikacji",
    gmail_wizard_step_1_action: "Otwórz weryfikację dwuetapową",
    gmail_wizard_step_2_title: "Utwórz hasło do aplikacji",
    gmail_wizard_step_3_title: "Udostępnij całą pocztę",
    gmail_wizard_step_4_title: "Wpisz adres e-mail",
    gmail_wizard_title: "Połącz swoją skrzynkę",
    remove_account_tooltip: "Usuń konto",
    show_reply_buttons: "Pokaż przyciski odpowiedzi",
    show_reply_buttons_description:
      "Pokazuje przyciski Odpowiedz i Przekaż pod każdą wiadomością. Nadal możesz odpowiadać z menu wiadomości lub za pomocą skrótów klawiszowych.",
    show_inbox_footer: "Pokaż stopkę listy wiadomości",
    show_inbox_footer_description:
      "Pokazuje użycie miejsca, linki prawne i ostatnią aktywność urządzeń pod listą wiadomości.",
    show_side_panel: "Pokaż panel boczny",
    sync_now_tooltip: "Synchronizuj teraz",
    purge_locked_folder_on_delete: "Usuwanie zawartości chronionych folderów",
    purge_locked_folder_on_delete_description:
      "Zaznacza z góry trwałe usunięcie wiadomości przy kasowaniu folderu chronionego hasłem",
    settings_view_mode: "Widok ustawień",
    settings_view_mode_description:
      "Otwieraj ustawienia jako pełną stronę lub okno podręczne",
    quick_settings: "Ustawienia",
    see_all_settings: "Zobacz wszystkie ustawienia",
    quick_inbox_list: "Lista skrzynki odbiorczej",
    quick_layout: "Układ",
    quick_pane_hidden: "Ukryte",
    quick_more_appearance: "Więcej motywów",
    quick_preview_text: "Tekst podglądu",
    quick_sender_pictures: "Zdjęcia nadawców",
    quick_inbox_categories: "Kategorie skrzynki odbiorczej",
    quick_manage_categories: "Zarządzaj kategoriami",
    quick_categories_turned_on: "Włączono kategorie skrzynki odbiorczej",
    quick_categories_turned_off: "Wyłączono kategorie skrzynki odbiorczej",
    sender_pictures: "Zdjęcia nadawców",
    date_headers: "Nagłówki grup",
    date_headers_description:
      "Grupuje wiadomości pod nagłówkami takimi jak Dzisiaj i Zeszły tydzień lub, przy sortowaniu według nadawcy, pod każdym nadawcą. Każdą grupę można zwinąć jej nagłówkiem.",
    sender_pictures_description:
      "Pokazuje zdjęcie lub inicjały nadawcy obok każdej wiadomości w skrzynce odbiorczej.",
    sender_logos: "Logo firm",
    sender_logos_description:
      "Pokazuj logo firm, które do Ciebie piszą. Aster Mail pobiera każde logo przez swój serwer na podstawie domeny nadawcy.",
    fam_welcome_step1_title: "Witaj w planie rodzinnym",
    fam_welcome_step1_desc:
      "Każda osoba w Twojej rodzinie ma własną prywatną, szyfrowaną skrzynkę, oddzieloną od Twojej.",
    fam_welcome_step1_point1:
      "Każdy członek otrzymuje własny adres @{{domain}}",
    fam_welcome_step1_point2: "Członkowie nie widzą nawzajem swoich wiadomości",
    fam_welcome_step1_point3: "Szyfrowanie postkwantowe między kontami Aster",
    fam_welcome_step2_title: "Jedna pula pamięci pod Twoją kontrolą",
    fam_welcome_step2_desc:
      "Twój plan zawiera wspólną pulę pamięci. Zdecyduj, ile otrzyma każdy członek, i zmieniaj to w dowolnym momencie.",
    fam_welcome_step2_point1:
      "Przydziel pamięć każdemu członkowi podczas zapraszania",
    fam_welcome_step2_point2:
      "Przenoś pamięć między członkami za pomocą suwaka",
    fam_welcome_step2_point3:
      "Członkowie widzą tylko własne zużycie - nic więcej",
    fam_welcome_step3_title: "Bezpieczeństwo dla całej rodziny",
    fam_welcome_step3_desc:
      "Ustaw zasady obowiązujące każdego członka: wymuś 2FA, ogranicz sesje i kontroluj dostęp.",
    fam_welcome_step3_point1:
      "Wymagaj uwierzytelniania dwuskładnikowego od wszystkich członków",
    fam_welcome_step3_point2:
      "Ustaw limity czasu sesji i liczby urządzeń dla całej rodziny",
    fam_welcome_step3_point3:
      "Przeglądaj dzienniki aktywności i zgodność jednym rzutem oka",
    fam_welcome_summary: "{{count}} członków, {{storage}}",
    fam_welcome_setup: "Skonfiguruj rodzinę",
    fam_welcome_step_aria: "Krok {{number}}: {{title}}",
    account_recovery_title: "Odzyskiwanie konta",
    account_recovery_desc:
      "Metody, które pozwolą Ci wrócić do konta i odblokować zaszyfrowane dane, jeśli zapomnisz hasła.",
    recovery_status_protected: "Pełne przywracanie zabezpieczone",
    recovery_status_protected_desc:
      "Masz metodę odzyskiwania danych. Jeśli zapomnisz hasła, nie stracisz zaszyfrowanej poczty.",
    recovery_status_at_risk: "Zagrożenie: brak metody odzyskiwania offline",
    recovery_status_at_risk_desc:
      "Bez kodów odzyskiwania zapomnienie hasła trwale zablokuje dostęp do zaszyfrowanej poczty.",
    recovery_codes_row: "Kody odzyskiwania",
    recovery_codes_row_desc:
      "Jednorazowe kody, które przywracają konto i wszystkie zaszyfrowane dane.",
    recovery_codes_generate: "Pobierz kody",
    recovery_codes_regenerate: "Pobierz nowe kody",
    recovery_codes_regenerate_warning:
      "Obecne kody przestają działać, gdy tylko pobierzesz nowe.",
    recovery_codes_show: "Pokaż kody",
    recovery_codes_get_new_title: "Pobrać nowe kody odzyskiwania?",
    recovery_codes_confirm_title: "Potwierdź swoją tożsamość",
    recovery_codes_confirm_desc: "Wpisz hasło, aby zobaczyć kody odzyskiwania.",
    recovery_codes_title: "Twoje kody odzyskiwania",
    recovery_codes_status:
      "Utworzono {{date}}. Pozostało {{remaining}} z {{total}}.",
    recovery_codes_short_notice:
      "Twoje kody odzyskiwania mają starszy, krótszy format. Nadal działają. Aby zwiększyć ochronę, pobierz nowe kody w dogodnym dla Ciebie momencie.",
    recovery_codes_mismatch_notice:
      "Zapisane kody odzyskiwania nie pasują do tego konta, więc nie można zaktualizować kopii zapasowej do odzyskiwania. Aby to naprawić, uzyskaj nowe kody. Do tego czasu nic się nie zmieni.",
    recovery_codes_unconfirmed_notice:
      "Nowe kody odzyskiwania nie zostały potwierdzone, więc nie polegaj na żadnej zapisanej kopii. Wygeneruj nowe kody i wpisz hasło, aby dokończyć.",
    recovery_codes_low:
      "Zostało Ci mało kodów odzyskiwania. Pobierz nowe kody, aby nie stracić dostępu.",
    recovery_codes_used: "Użyty",
    recovery_codes_unavailable:
      "Twoje kody nie są zapisane na tym urządzeniu. Pobierz nowe kody, aby je zobaczyć.",
    recovery_method_active: "Aktywne",
    recovery_method_not_set: "Nie ustawiono",
    recovery_codes_saved_confirm:
      "Zapisz nowe kody przed zamknięciem. Są wyświetlane tylko raz.",
    recovery_codes_saved_checkbox:
      "Moje kody odzyskiwania są zapisane w bezpiecznym miejscu.",
    recovery_codes_backup_ahead:
      "Nie udało się zapisać kodów odzyskiwania, ponieważ to urządzenie ma nowszą kopię zapasową odzyskiwania niż serwer. Skontaktuj się z pomocą techniczną.",
    recovery_codes_archived_pending:
      "Nie udało się zapisać kodów odzyskiwania, ponieważ starsze klucze na Twoim koncie zmieniły się podczas zapisywania. Spróbuj ponownie.",
    recovery_codes_archived_rate_limited:
      "Twoje konto osiągnęło limit prób z kodami odzyskiwania. Odczekaj 30 minut, a następnie spróbuj ponownie.",
    recovery_codes_archived_kept:
      "Twoje obecne kody odzyskiwania nie otwierają niektórych starszych kluczy na Twoim koncie. Aby zachować dostęp do starszej poczty, przywróć te klucze kodami zapisanymi wcześniej, a następnie utwórz nowe kody.",
    recovery_codes_save_failed:
      "Nie udało się zapisać kodów odzyskiwania na serwerze. Spróbuj ponownie.",
    recovery_codes_required_save_desc:
      "Zapisz te nowe kody w bezpiecznym miejscu. Nie działają, dopóki nie potwierdzisz hasła w następnym kroku. Do tego czasu obecne kody nadal działają.",
    recovery_codes_required_verify_desc:
      "Aby zacząć korzystać z nowych kodów, wpisz hasło. Potem poprzednie kody przestają działać.",
    recovery_codes_required_action: "Zastąp kody",
    recovery_codes_required_done: "Nowe kody odzyskiwania są aktywne.",
    recovery_codes_already_replaced:
      "Kody odzyskiwania zostały już zastąpione na innym urządzeniu.",
    legacy_phrase_row: "Fraza odzyskiwania (starsza)",
    legacy_phrase_row_desc:
      "Twoja dotychczasowa fraza odzyskiwania pozostaje ważna. Od teraz używane są kody odzyskiwania.",
    recovery_email_row_moved_hint:
      "Ustawienia e-maila odzyskiwania przeniesiono do Bezpieczeństwo > Odzyskiwanie konta",
    phrase_wrap_save_failed:
      "Nie udało się zapisać frazy odzyskiwania na serwerze. Spróbuj ponownie.",
    smtp_tokens: "SMTP, IMAP, POP3 i JMAP",
    smtp_tokens_description:
      "Połącz dowolny klient poczty lub aplikację. Aby mieć pełny dostęp przez IMAP, POP3, SMTP i JMAP, użyj aplikacji Aster Bridge powyżej (poczta jest odszyfrowywana na Twoim urządzeniu) albo wygeneruj poniżej dane SMTP tylko do wysyłania dla aplikacji i skryptów, które muszą jedynie wysyłać pocztę z Twoich zweryfikowanych adresów w domenach niestandardowych.",
    smtp_tokens_popover_description:
      "Token SMTP to hasło tylko do wysyłania powiązane z jednym z Twoich zweryfikowanych adresów w domenie niestandardowej. Używaj go do wysyłania poczty z systemów zautomatyzowanych, skryptów lub usług zewnętrznych przez standardowy protokół SMTP.",
    smtp_tokens_empty: "Brak tokenów SMTP.",
    smtp_tokens_upgrade_title: "Wysyłaj z własnych aplikacji",
    smtp_tokens_upgrade_description:
      "Generuj dane uwierzytelniające SMTP tylko do wysyłania dla swoich zweryfikowanych domen niestandardowych. Dostępne w planie Star i wyższych.",
    smtp_tokens_upgrade_cta: "Ulepsz do Star",
    smtp_tokens_no_domain_title:
      "Najpierw dodaj zweryfikowaną domenę niestandardową",
    smtp_tokens_no_domain_description:
      "Tokeny SMTP można powiązać wyłącznie ze zweryfikowanym adresem w domenie niestandardowej. Dodaj i zweryfikuj domenę niestandardową, aby rozpocząć.",
    smtp_tokens_add_domain_cta: "Dodaj domenę niestandardową",
    smtp_token_generate: "Generuj token",
    smtp_token_create_title: "Generuj token SMTP",
    smtp_token_create_description:
      "Nazwij ten token i wybierz zweryfikowany adres, z którego może wysyłać pocztę.",
    smtp_token_name_label: "Nazwa",
    smtp_token_name_placeholder: "np. Nadawca newslettera",
    smtp_token_address_label: "Wysyłaj z",
    smtp_token_address_hint:
      "Poczta wysłana za pomocą tego tokenu będzie wyglądać, jakby pochodziła z tego adresu.",
    smtp_token_create_failed:
      "Nie udało się utworzyć tokenu. Spróbuj ponownie.",
    smtp_token_error_forbidden:
      "Nie udało się utworzyć tokenu dla tego adresu. Sprawdź, czy Twój plan obejmuje tokeny SMTP, czy limit tokenów nie został osiągnięty, czy adres jest włączony i czy jego domena jest zweryfikowana.",
    smtp_token_error_plan_required:
      "Tokeny SMTP wymagają planu płatnego. Aby utworzyć token, ulepsz plan.",
    smtp_token_error_limit_reached:
      "Osiągnięto limit tokenów. Aby utworzyć kolejny, unieważnij token, którego już nie używasz.",
    smtp_token_error_unavailable:
      "Tokeny SMTP nie są dostępne dla tego konta. Jeśli potrzebujesz pomocy, skontaktuj się z pomocą techniczną.",
    smtp_token_error_address_disabled:
      "Ten adres jest wyłączony. Aby utworzyć dla niego token, najpierw włącz adres.",
    smtp_token_error_address_unverified:
      "Tego adresu nie można użyć z tokenami SMTP. Sprawdź, czy należy do aktywnej i zweryfikowanej domeny własnej.",
    smtp_token_error_conflict:
      "Dla tego adresu istnieje już aktywny token. Najpierw go unieważnij, aby wygenerować nowy.",
    smtp_token_ready_title: "Token utworzony",
    smtp_token_ready_description:
      "Skopiuj teraz te ustawienia do swojego klienta poczty lub aplikacji. Hasło jest wyświetlane tylko raz i nie można go ponownie odzyskać.",
    smtp_token_host: "Host",
    smtp_token_port: "Port",
    smtp_token_security: "Zabezpieczenia",
    smtp_token_username: "Nazwa użytkownika",
    smtp_token_password: "Hasło",
    smtp_token_copy_all: "Kopiuj wszystko",
    smtp_token_last_used: "Ostatnio użyty",
    smtp_token_never_used: "Nigdy",
    smtp_token_details_title: "Szczegóły konfiguracji",
    smtp_token_details_description:
      "Użyj tych ustawień, aby połączyć swojego klienta poczty lub aplikację.",
    smtp_token_password_hidden: "Ukryte",
    smtp_token_password_hidden_note:
      "Hasło pojawia się tylko raz, gdy generujesz token, i nie można go wyświetlić ponownie. Jeśli już go nie masz, unieważnij ten token i wygeneruj nowy.",
    smtp_token_rename_title: "Zmień nazwę tokena",
    smtp_token_rename_description:
      "Zmiana nazwy nie zmienia hasła ani ustawień w Twoich aplikacjach.",
    smtp_token_renamed_toast: "Zmieniono nazwę tokena",
    smtp_token_rename_failed:
      "Nie udało się zmienić nazwy tokena. Spróbuj ponownie.",
    smtp_token_rename_unavailable:
      "Zmiana nazwy nie jest jeszcze dostępna. Spróbuj ponownie później.",
    smtp_token_rename_invalid: "Wpisz nazwę o długości do 64 znaków.",
    smtp_token_revoke_title: "Unieważnić token?",
    smtp_token_revoke_message:
      "Spowoduje to trwałe unieważnienie {{ name }}. Każda aplikacja, która go używa, nie będzie już mogła wysyłać poczty.",
    smtp_token_revoked_toast: "Token SMTP unieważniony",
    smtp_token_revoke_failed_toast:
      "Nie udało się unieważnić tokenu SMTP. Spróbuj ponownie.",
    smtp_token_not_e2e_title:
      "Wiadomości wysyłane za pomocą tokenów SMTP nie są szyfrowane end-to-end",
    smtp_token_not_e2e_body:
      "Poczta wysłana przez token SMTP jest chroniona protokołem TLS podczas przesyłania i przechowywana z szyfrowaniem bez dostępu na naszych serwerach, ale nie jest szyfrowana end-to-end. Aster nie może zastosować szyfrowania end-to-end do poczty pochodzącej spoza aplikacji Aster. Używaj tokenów SMTP wyłącznie do poczty zautomatyzowanej lub transakcyjnej, gdzie szyfrowanie end-to-end nie jest wymagane.",
    fam_org_sec_member_notice:
      "Te zasady bezpieczeństwa są ustawiane przez właściciela planu i dotyczą Twojego konta.",
    fam_org_sec_saved: "Ustawienia bezpieczeństwa zaktualizowane",
    fam_org_sec_unsaved: "Masz niezapisane zmiany",
    fam_org_sec_discard: "Odrzuć",
    fam_org_sec_apply: "Zastosuj zmiany",
    fam_org_sec_confirm_title: "Zastosować ustawienia bezpieczeństwa?",
    fam_org_sec_confirm_desc:
      "Te zmiany zostaną natychmiast zastosowane do wszystkich członków.",
    fam_org_sec_confirm_on: "Włączone",
    fam_org_sec_confirm_off: "Wyłączone",
    fam_org_sec_confirm_cancel: "Anuluj",
    fam_org_sec_confirm_apply: "Zastosuj",
    fam_org_event_group_member_added: "Dodano członka grupy",
    fam_org_event_group_member_removed: "Usunięto członka grupy",
    fam_org_captcha_required: "Aby wysłać zaproszenie, ukończ captcha.",
    fam_org_left_title: "Opuściłeś plan rodzinny",
    fam_org_left_desc:
      "Twoje konto jest nadal aktywne. Możesz dołączyć ponownie w dowolnej chwili z nowym zaproszeniem.",
    fam_org_invite_summary:
      "Ten członek otrzyma {{member}}. Z Twojej puli rodzinnej {{pool}} pozostanie {{free}} dla pozostałych.",
    fam_org_invite_summary_over:
      "{{member}} przekracza pojemność puli rodzinnej. Dostępne jest tylko {{avail}}, więc wybierz mniejszą wartość.",
    fam_org_action_failed: "Coś poszło nie tak. Spróbuj ponownie.",
    fam_org_invite_exists:
      "Dla tego adresu e-mail istnieje już oczekujące zaproszenie.",
    plan_desc_ghost_aliases:
      "Wysyłaj z losowego adresu, który ukrywa twoją tożsamość",
    plan_desc_advanced_aliases:
      "Awatary, przypinanie nadawców i reguły dla aliasów",
    plan_desc_catch_all:
      "Odbieraj pocztę wysłaną na dowolny adres w twojej domenie",
    plan_desc_apps: "Podłącz dowolną aplikację pocztową przez Aster Bridge",
    plan_desc_vanguard: "Dodatkowa ochrona przed phishingiem i śledzeniem",
    plan_desc_smart_folders:
      "Foldery, które same wypełniają się według twoich reguł",
    plan_desc_folder_lock: "Zablokuj prywatne foldery drugim hasłem",
    plan_desc_external_accounts: "Czytaj swoje inne skrzynki w Aster",
    plan_desc_alias_directory: "Nowe aliasy powstają wraz z nadejściem poczty",
    plan_desc_multi_accounts:
      "Pozostań zalogowany na kilku kontach jednocześnie",
    plan_desc_instant_alias_delete: "Usuwaj aliasy bez czekania 30 dni",
    plan_desc_encrypted_exports:
      "Pobierz swoją pocztę jako zaszyfrowane archiwum",
    plan_desc_support_dedicated: "Czat na żywo z osobą, która zna twoje konto",
    plan_desc_early_access: "Wypróbuj nowe funkcje przed innymi",
    plan_feat_storage_50: "50 GB zaszyfrowanej przestrzeni",
    plan_feat_storage_500: "500 GB zaszyfrowanej przestrzeni",
    plan_feat_storage_5tb: "5 TB zaszyfrowanej przestrzeni",
    plan_feat_aliases_15: "15 aliasów e-mail",
    plan_feat_aliases_unlimited: "Nieograniczone aliasy e-mail",
    plan_feat_domains_5: "5 własnych domen",
    plan_feat_domains_30: "30 własnych domen",
    plan_feat_domains_unlimited: "Nieograniczone własne domeny",
    plan_feat_attachments_50: "Załączniki do 50 MB",
    plan_feat_attachments_100: "Załączniki do 100 MB",
    plan_feat_attachments_250: "Załączniki do 250 MB",
    plan_feat_mail_rules_unlimited: "Nieograniczone reguły poczty",
    plan_feat_e2ee: "Szyfrowanie end-to-end",
    plan_feat_zero_knowledge: "Architektura zero-access",
    plan_feat_tracker: "Blokowanie trackerów i zdalnych obrazów",
    plan_feat_advanced_aliases: "Zaawansowane aliasy",
    plan_feat_catch_all: "Adres catch-all",
    plan_feat_auto_forward: "Automatyczne przekazywanie i odpowiedź wakacyjna",
    plan_feat_priority_support: "Wsparcie priorytetowe",
    plan_feat_imap_smtp:
      "Użyj ulubionej aplikacji pocztowej (przez Aster Bridge)",
    plan_feat_folder_lock: "Blokada folderów",
    plan_feat_smart_folders: "Inteligentne foldery",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Potwierdzenia odczytu",
    fam_org_invite_pool_title: "Wspólna przestrzeń rodzinna",
    fam_org_invite_alloc: "Przydzielone",
    fam_org_invite_this_member: "Ten członek",
    fam_org_invite_available: "Dostępne",
    fam_org_invite_over: "Przekroczono limit puli",
    app_lock_attempts_remaining: "Pozostały {{count}} próby",
    app_lock_choose_mode: "Wybierz typ blokady",
    app_lock_mode_numeric: "Kod PIN",
    app_lock_mode_numeric_desc: "Użyj kodu liczbowego",
    app_lock_mode_text: "Hasło tekstowe",
    app_lock_mode_text_desc: "Użyj własnego hasła",
    app_lock_set_passphrase: "Ustaw hasło",
    app_lock_confirm_passphrase: "Potwierdź hasło",
    app_lock_text_placeholder: "Wprowadź hasło",
    app_lock_passphrase_mismatch: "Hasła nie są zgodne. Spróbuj ponownie.",
    app_lock_passphrase_too_short: "Hasło musi mieć co najmniej 4 znaki",
    duress_pin: "PIN awaryjny",
    duress_pin_description:
      "Ukryty PIN, który zamiast odblokować, wymazuje dane lokalne",
    duress_pin_setup: "Skonfiguruj",
    duress_pin_change: "Zmień PIN awaryjny",
    duress_pin_remove: "Usuń",
    duress_pin_verify_identity: "Potwierdź tożsamość",
    duress_pin_verify_identity_desc:
      "Wpisz hasło konta, aby skonfigurować PIN awaryjny.",
    duress_pin_verify_identity_totp_desc:
      "Wpisz hasło konta i kod uwierzytelniania dwuskładnikowego.",
    duress_pin_password_label: "Hasło konta",
    duress_pin_totp_label: "Kod uwierzytelniania dwuskładnikowego",
    duress_pin_set: "Ustaw PIN awaryjny",
    duress_pin_confirm: "Potwierdź PIN awaryjny",
    duress_pin_enabled_toast: "Ustawiono PIN awaryjny",
    duress_pin_disabled_toast: "Usunięto PIN awaryjny",
    duress_pin_cleared_length_change:
      "PIN awaryjny został usunięty, ponieważ zmienił się format blokady. Ustaw go ponownie.",
    duress_pin_changed_toast: "Zaktualizowano PIN awaryjny",
    duress_pin_matches_regular:
      "PIN awaryjny nie może być taki sam jak zwykły PIN",
    duress_pin_enter_to_remove: "Wpisz PIN awaryjny, aby go usunąć",
    duress_pin_invalid_credentials:
      "Nieprawidłowe hasło lub kod uwierzytelniania",
    duress_pin_how_it_works: "Jak działa PIN awaryjny",
    duress_pin_how_it_works_body:
      "Jeśli wpiszesz ten PIN na ekranie blokady, Aster Mail natychmiast wymaże wszystkie dane zapisane na tym urządzeniu i Cię wyloguje. Konto nie zostanie usunięte. Zaszyfrowana poczta i dane pozostaną na serwerach Aster, a możesz je przywrócić, logując się ponownie.",
    duress_pin_confirm_setup: "Skonfiguruj PIN awaryjny",
    inbox_categories: "Kategorie skrzynki",
    inbox_categories_short: "Posortuj skrzynkę na karty",
    inbox_categories_description:
      "Sortuje Twoją skrzynkę na karty takie jak Promocje, Społecznościowe i Powiadomienia. Sortowanie odbywa się prywatnie na Twoim urządzeniu - kategorie nigdy nie są wysyłane na serwer.",
    categories_title: "Kategorie",
    categories_description:
      "Wybierz, które karty kategorii pojawiają się w Twojej skrzynce, i utwórz własne. Całe sortowanie odbywa się lokalnie na Twoim urządzeniu.",
    category_forums: "Dyskusje",
    category_finance: "Finanse",
    category_travel: "Podróże",
    category_shopping: "Zakupy",
    category_info_primary:
      "Wszystko, co nie pasuje do innej kategorii. Zawsze włączona.",
    category_info_promotions: "Wiadomości marketingowe, oferty i promocje.",
    category_info_social:
      "Powiadomienia z sieci społecznościowych i społeczności.",
    category_info_updates:
      "Paragony, potwierdzenia i powiadomienia o usługach.",
    category_info_forums:
      "Wiadomości z list mailingowych, forów i grup dyskusyjnych.",
    category_info_finance:
      "Wyciągi, faktury i alerty z banków i instytucji finansowych.",
    category_info_travel:
      "Rezerwacje, plany podróży i potwierdzenia od linii lotniczych, hoteli i przewozów.",
    category_info_shopping:
      "Potwierdzenia zamówień, aktualizacje wysyłki i powiadomienia o dostawie.",
    category_info_custom:
      "Wiadomości pasujące do Twoich własnych reguł dla tej kategorii.",
    muted_categories: "Wyciszone kategorie",
    muted_categories_description:
      "Włącz kategorię, aby wyciszyć jej powiadomienia. Wyciszone kategorie nadal odbierają pocztę i pojawiają się w skrzynce odbiorczej.",
    muted_categories_empty:
      "Włącz kategorie skrzynki odbiorczej, aby wybrać, które wyciszyć.",
    learn_from_moves: "Ucz się z Twoich przeniesień",
    learn_from_moves_description:
      "Gdy przenosisz wiadomość do kategorii, możesz zdecydować, aby przyszłe wiadomości od tego nadawcy również tam trafiały. Twoje wybory pozostają zaszyfrowane i nigdy nie są nam udostępniane.",
    forget_learned_senders: "Zapomnij zapamiętanych nadawców ({{count}})",
    forget_learned_senders_one: "Zapomnij zapamiętanych nadawców ({{count}})",
    forget_learned_senders_title: "Zapomnieć zapamiętanych nadawców?",
    forget_learned_senders_description:
      "Wiadomości od tych nadawców znów są sortowane automatycznie. Wiadomości przeniesione przez Ciebie zostają tam, gdzie je umieszczono.",
    forget_learned_senders_confirm: "Zapomnij",
    custom_categories_title: "Kategorie niestandardowe",
    custom_categories_tutorial:
      "Utwórz własną kategorię. Dopasuj wiadomości według domeny nadawcy lub słowa kluczowego w temacie.",
    custom_category_locked_badge: "Zablokowane",
    add_category: "Dodaj kategorię",
    no_custom_categories: "Brak kategorii niestandardowych.",
    category_name_required: "Podaj nazwę tej kategorii.",
    category_rule_required:
      "Dodaj co najmniej jedną domenę lub słowo kluczowe do dopasowania.",
    template_name_required: "Podaj nazwę tego szablonu.",
    template_content_required: "Dodaj treść do tego szablonu.",
    category_domains_invalid:
      "Nieprawidłowe domeny: {{list}}. Użyj prawdziwej domeny, np. example.com.",
    category_keywords_invalid:
      "Nieprawidłowe słowa kluczowe: {{list}}. Używaj tylko zwykłych słów.",
    category_expand: "Rozwiń",
    category_collapse: "Zwiń",
    delete_category_title: "Usunąć kategorię?",
    delete_category_description:
      "Kategoria „{{name}}” zostanie trwale usunięta. Tej operacji nie można cofnąć.",
    custom_categories_locked:
      "Sortuj pocztę w kategoriach, które sam tworzysz.",
    custom_categories_limit_reached:
      "Osiągnięto limit niestandardowych kategorii w Twoim planie. Ulepsz plan, aby dodać więcej.",
    edit_custom_category: "Edytuj kategorię",
    new_custom_category: "Nowa kategoria",
    category_name: "Nazwa",
    category_name_placeholder: "np. Newslettery",
    category_icon: "Ikona",
    category_color: "Kolor",
    category_color_accent: "Akcent",
    category_color_blue: "Niebieski",
    category_color_green: "Zielony",
    category_color_amber: "Bursztynowy",
    category_color_violet: "Fioletowy",
    category_color_teal: "Morski",
    category_color_cyan: "Cyjan",
    category_color_rose: "Różany",
    category_color_pink: "Różowy",
    category_color_slate: "Grafitowy",
    category_match_domains: "Dopasuj domeny nadawcy",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Lista domen nadawcy oddzielona przecinkami. Wiadomości z tych domen trafią do tej kategorii.",
    category_match_keywords: "Dopasuj słowa kluczowe w temacie",
    category_match_keywords_placeholder: "newsletter, podsumowanie",
    category_match_keywords_help:
      "Słowa oddzielone przecinkami. Jeśli którekolwiek pojawi się w temacie, wiadomość trafi do tej kategorii.",
    category_tutorial_text:
      "Wskazówka: kategoria niestandardowa pasuje, gdy domena nadawcy lub temat zawiera którekolwiek z Twoich słów kluczowych. Kategorie niestandardowe są sprawdzane przed wbudowanymi, więc zawsze mają pierwszeństwo.",
    html_content_section_title: "Treść HTML",
    html_rendering_mode_label: "Blokuj renderowanie HTML",
    html_rendering_mode_description:
      "Wyświetlaj przychodzące wiadomości jako zwykły tekst, aby zapobiec śledzeniu, podszywaniu się pod układ i wizualnemu phishingowi",
    prefer_plain_text_label: "Preferuj zwykły tekst",
    prefer_plain_text_description:
      "Gdy nadawca dołącza wersję w zwykłym tekście, otwiera się ona zamiast wersji HTML. Wiadomości bez takiej wersji są wyświetlane normalnie.",
    plain_text_compose_label: "Twórz w zwykłym tekście",
    plain_text_compose_description:
      "Nowe wiadomości, odpowiedzi i przekazania zaczynają się jako zwykły tekst. Każdą wiadomość możesz nadal przełączyć na pasku narzędzi.",
    family_plan_title: "Plan rodzinny",
    family_plan_subtitle: "Zarządzaj członkami grupy rodzinnej i pamięcią",
    family_members: "Członkowie",
    family_storage_pool: "Pula pamięci",
    family_storage_allocated: "Przydzielono {{used}} z {{total}}",
    family_invite_member: "Zaproś członka",
    family_invite_link: "Kopiuj link zaproszenia",
    family_invite_by_email: "Zaproś przez e-mail",
    family_invite_email_placeholder: "czlonek@example.com",
    family_invite_storage: "Pamięć dla tego członka",
    family_invite_send: "Wyślij zaproszenie",
    family_invite_copy_link: "Kopiuj link",
    family_invite_sent: "Zaproszenie wysłane",
    family_invite_link_copied: "Link zaproszenia skopiowany",
    family_invite_expires: "Wygasa {{date}}",
    family_invite_pending: "Oczekujące",
    family_invite_revoke: "Cofnij",
    family_invitations_heading: "Zaproszenia do planu rodzinnego",
    family_invitation_message: "{{ name }} zaprasza Cię do planu {{ plan }}",
    family_invitation_accept: "Zaakceptuj",
    family_invitation_decline: "Odrzuć",
    family_invitation_join: "Dołącz do planu",
    family_invitation_joined: "Dołączono do planu {{ plan }}",
    family_invitation_declined: "Zaproszenie odrzucone",
    family_invitation_changed:
      "To zaproszenie się zmieniło. Sprawdź je i spróbuj ponownie.",
    family_invitation_retry:
      "Nie udało się połączyć z Aster. Sprawdź połączenie i spróbuj ponownie.",
    family_invitation_gone:
      "To zaproszenie wygasło, zostało anulowane lub już wykorzystane. Poproś właściciela planu o nowe.",
    family_invitation_full:
      "W tym planie nie ma już miejsca. Poproś właściciela ({{ name }}) o zwolnienie miejsca i spróbuj ponownie.",
    family_invitation_unavailable:
      "Nie możesz teraz dołączyć do tego planu. O szczegóły zapytaj właściciela: {{ name }}.",
    family_invitation_other_family:
      "Należysz już do planu rodzinnego, którego właścicielem jest {{ name }}. Aby przyjąć to zaproszenie, najpierw opuść tamten plan.",
    family_invitation_own_family:
      "Masz już własny plan rodzinny. Aby przyjąć to zaproszenie, najpierw przekaż lub anuluj swój plan.",
    family_invitation_not_eligible:
      "Wspólna skrzynka nie może dołączyć do planu rodzinnego. Aby przyjąć to zaproszenie, użyj konta osobistego.",
    family_invitation_other_account_title:
      "To zaproszenie jest dla innego konta",
    family_invitation_other_account:
      "Zalogowano jako {{ email }}. Aby dołączyć, przełącz się na zaproszone konto.",
    family_invitation_switch: "Przełącz na {{ email }}",
    family_invitation_use_another: "Użyj innego konta",
    family_invitation_already_member: "Należysz już do tego planu rodzinnego",
    family_invitation_signed_out:
      "Aby dołączyć, zaloguj się lub utwórz konto. Dodamy Cię do planu od razu po zalogowaniu.",
    family_invitation_confirm_title: "Dołączyć do planu {{ plan }}?",
    family_invitation_ends_card:
      "Twój plan {{ plan }} kończy się z chwilą dołączenia i nie pobierzemy za niego kolejnych opłat. Pozostały czas nie podlega zwrotowi.",
    family_invitation_ends_app_store:
      "Twój plan {{ plan }} kończy się z chwilą dołączenia. Subskrypcja w App Store nie zostanie anulowana, więc anuluj ją w App Store, aby uniknąć kolejnych opłat.",
    family_invitation_ends_google_play:
      "Twój plan {{ plan }} kończy się z chwilą dołączenia. Subskrypcja w Google Play nie zostanie anulowana, więc anuluj ją w Google Play, aby uniknąć kolejnych opłat.",
    family_invitation_ends_prepaid:
      "Twój plan {{ plan }} kończy się z chwilą dołączenia. Pozostały opłacony czas przepada i nie podlega zwrotowi.",
    family_invitation_ends_lifetime:
      "Twój dożywotni plan {{ plan }} kończy się z chwilą dołączenia i nie podlega zwrotowi.",
    family_invitation_shares_address:
      "{{ name }} zobaczy Twój główny adres: {{ email }}.",
    family_invitation_open_link:
      "Ten link działa raz. Jeśli dołączysz, zostanie wykorzystany dla konta {{ email }}.",
    family_invitation_two_factor:
      "Ta rodzina wymaga uwierzytelniania dwuskładnikowego. Jeśli masz je wyłączone, włącz je po dołączeniu.",
    family_invitation_info_title: "Co oznacza dołączenie",
    family_invitation_info_features:
      "Otrzymujesz funkcje planu na własnym koncie, a płaci za nie właściciel planu.",
    family_invitation_info_visible:
      "Właściciel planu widzi Twój główny adres, datę dołączenia, ilość używanego miejsca i to, czy uwierzytelnianie dwuskładnikowe jest włączone. Inni członkowie widzą to samo, z wyjątkiem uwierzytelniania dwuskładnikowego.",
    family_invitation_info_private:
      "Właściciel planu nie może czytać Twojej poczty ani zobaczyć Twojego hasła.",
    family_invitation_info_rules:
      "Właściciel planu może ustalać zasady bezpieczeństwa i wybierać, jak długo przechowywane są spam i kosz.",
    family_invitation_info_paid_plan:
      "Jeśli już płacisz za plan, kończy się on z chwilą dołączenia, a pozostały czas nie podlega zwrotowi. Jeśli subskrybujesz przez App Store lub Google Play, anuluj subskrypcję również tam, ponieważ dołączenie jej nie anuluje.",
    family_invitation_storage: "Obejmuje {{ size }} miejsca dla Ciebie",
    family_invitation_storage_shared: "Obejmuje wspólne miejsce",
    family_invite_self: "Nie możesz zaprosić siebie. Wpisz adres innej osoby.",
    family_invite_member_exists:
      "Ta osoba należy już do Twojego planu rodzinnego.",
    family_join_benefits_heading: "Co otrzymujesz",
    family_join_benefit_private_inbox:
      "Twoja własna prywatna, szyfrowana skrzynka odbiorcza",
    family_join_benefit_separate: "Oddzielona od innych członków rodziny",
    family_join_benefit_e2e: "Poczta szyfrowana end-to-end",
    family_join_benefit_no_tracking: "Bez reklam, bez śledzenia",
    family_join_signed_in_as: "Zalogowano jako {{ email }}",
    family_member_owner: "Właściciel",
    family_member_member: "Członek",
    family_member_grace: "Okres karencji",
    family_member_storage: "Wykorzystano {{used}} z {{limit}}",
    family_remove_member: "Usuń członka",
    family_remove_confirm_title: "Usunąć {{name}}?",
    family_remove_confirm_body:
      "{{name}} będzie mieć 30 dni dostępu, zanim plan zostanie przywrócony do Darmowego. Ich poczta i dane pozostają przy nich.",
    family_remove_confirm_action: "Usuń członka",
    family_transfer_admin: "Przekaż uprawnienia administratora",
    family_transfer_confirm_title:
      "Przekazać uprawnienia administratora do {{name}}?",
    family_transfer_confirm_body:
      "{{name}} zostanie właścicielem grupy i będzie zarządzać rozliczeniami. Ty staniesz się zwykłym członkiem.",
    family_transfer_confirm_action: "Przekaż uprawnienia",
    family_leave: "Opuść plan rodzinny",
    family_leave_confirm_title: "Opuścić plan rodzinny?",
    family_leave_confirm_body:
      "Będziesz mieć 30 dni dostępu, zanim Twój plan zostanie przywrócony do Darmowego. Twoja poczta i dane pozostają przy Tobie.",
    family_leave_confirm_action: "Opuść",
    family_join_title: "Dołącz do planu rodzinnego w Aster Mail",
    family_join_create_account: "Utwórz konto i dołącz",
    family_join_login: "Zaloguj się i dołącz",
    invite_title_named: "{{ name }} zaprosił(a) Cię do Aster Mail",
    invite_title_generic: "Zostałeś zaproszony do Aster Mail",
    invite_subtitle:
      "Aster Mail to poczta z zerowym dostępem i szyfrowaniem end-to-end. Przechowujemy Twoją pocztę zaszyfrowaną kluczami, które masz tylko Ty.",
    invite_discount_line:
      "Zarejestruj się teraz i zyskaj {{ percent }}% zniżki na pierwszy plan.",
    invite_benefits_heading: "Co otrzymujesz",
    invite_benefit_zero_access:
      "Poczta z zerowym dostępem i szyfrowaniem end-to-end",
    invite_benefit_no_ads: "Bez reklam, bez śledzenia",
    invite_benefit_open_source: "Otwarty kod, który każdy może sprawdzić",
    invite_cta_create_account: "Odbierz {{ percent }}% zniżki",
    invite_cta_sign_in: "Masz już konto? Zaloguj się",
    invite_not_found_title: "Ten link zaproszenia jest niedostępny",
    invite_not_found_body:
      "Mógł wygasnąć lub być nieprawidłowy. Nadal możesz utworzyć bezpłatne konto Aster Mail.",
    invite_not_found_cta_register: "Utwórz konto",
    invite_not_found_cta_sign_in: "Zaloguj się",
    family_join_invalid_title: "To zaproszenie jest niedostępne",
    family_join_terms_prefix: "Dołączając, akceptujesz nasze",
    family_join_terms_link: "Warunki korzystania z usługi",
    family_join_terms_and: "oraz",
    family_join_privacy_link: "Politykę prywatności",
    family_plan_grace:
      "Ten plan jest w okresie karencji i zakończy się {{date}}.",
    family_storage_edit: "Edytuj pamięć",
    family_storage_save: "Zapisz",
    family_seats_used: "Wykorzystano {{used}} z {{max}} miejsc",
    plan_type_individual: "Indywidualny",
    plan_type_family: "Rodzinny",
    family_duo_tagline: "2 członków - pary i partnerzy",
    family_plan_tagline: "Do 6 członków",
    family_shared_aliases: "Wspólne aliasy rodzinne",
    family_feat_members_2: "2 członków, osobne konta",
    family_feat_members_6: "Do 6 członków, osobne konta",
    family_feat_everything_nova: "Wszystko z Nova dla każdego członka",
    family_feat_everything_supernova:
      "Wszystko z Supernova dla każdego członka",
    family_feat_pool_1tb:
      "1 TB wspólnej przestrzeni, przydzielanej prywatnie każdemu członkowi",
    family_feat_pool_3tb:
      "3 TB wspólnej przestrzeni, przydzielanej prywatnie każdemu członkowi",
    family_feat_invite: "Zaproszenie linkiem lub e-mailem",
    family_feat_domain_sharing: "Współdzielenie domen między członkami",
    family_feat_security_policies: "Zasady bezpieczeństwa (wymagane 2FA)",
    family_feat_admin_transfer: "Przekazanie roli administratora",
    family_feat_org_groups: "Grupy i listy dystrybucyjne",
    family_feat_activity_log: "Dziennik aktywności i ścieżka audytu",
    family_feat_org_filters: "Filtry poczty dla całej organizacji",
    family_feat_retention: "Zasady przechowywania danych",
    family_feat_storage_controls: "Kontrola miejsca dla każdego członka",
    family_admin_controls:
      "Administracyjna kontrola pamięci dla każdego członka",
    family_tab_overview: "Przegląd",
    family_tab_members: "Członkowie",
    family_tab_groups: "Grupy",
    family_tab_activity: "Aktywność",
    family_tab_filters: "Filtry",
    family_tab_domains: "Domeny",
    family_tab_security: "Bezpieczeństwo",
    family_tab_retention: "Przechowywanie",
    family_groups_empty: "Brak grup.",
    family_groups_create: "Utwórz",
    family_groups_name_placeholder: "Nazwa grupy",
    family_groups_email_prefix_placeholder: "Prefiks e-mail (opcjonalnie)",
    family_groups_no_members: "Brak członków.",
    family_groups_add_member: "Dodaj członka",
    family_groups_created: "Grupa utworzona",
    family_groups_deleted: "Grupa usunięta",
    family_groups_member_added: "Członek dodany",
    family_groups_member_removed: "Członek usunięty",
    family_groups_load_failed:
      "Nie udało się załadować grup. Spróbuj ponownie.",
    family_groups_create_failed:
      "Nie udało się utworzyć grupy. Spróbuj ponownie.",
    family_groups_delete_failed:
      "Nie udało się usunąć grupy. Spróbuj ponownie.",
    family_activity_events: "{{count}} zdarzenia",
    family_activity_events_plural: "{{count}} zdarzeń",
    family_activity_all_events: "Wszystkie zdarzenia",
    family_activity_empty: "Brak aktywności.",
    family_activity_load_more: "Załaduj więcej",
    family_activity_load_failed:
      "Nie udało się załadować aktywności. Spróbuj ponownie.",
    family_filters_subtitle:
      "Filtry mają zastosowanie do skrzynek wszystkich członków rodziny.",
    family_filters_new: "Nowy filtr",
    family_filters_name_placeholder: "Nazwa filtra",
    family_filters_value_placeholder:
      "Wartość (domena, e-mail, słowo kluczowe)",
    family_filters_field_from: "Nadawca (od)",
    family_filters_field_to: "Odbiorca (do)",
    family_filters_field_domain: "Domena",
    family_filters_field_subject: "Temat",
    family_filters_action_trash: "Przenieś do kosza",
    family_filters_action_block: "Blokuj",
    family_filters_action_archive: "Archiwizuj",
    family_filters_action_mark_read: "Oznacz jako przeczytane",
    family_filters_create: "Utwórz filtr",
    family_filters_empty: "Brak filtrów organizacji.",
    family_filters_created: "Filtr utworzony",
    family_filters_deleted: "Filtr usunięty",
    family_filters_load_failed:
      "Nie udało się załadować filtrów. Spróbuj ponownie.",
    family_filters_create_failed:
      "Nie udało się utworzyć filtra. Spróbuj ponownie.",
    family_domains_subtitle:
      "Udostępniaj domeny niestandardowe, aby członkowie rodziny mogli tworzyć na nich aliasy.",
    family_domains_empty:
      "Nie znaleziono domen niestandardowych. Członkowie mogą dodawać domeny w ustawieniach Aliasy i domeny.",
    family_domains_share: "Udostępnij",
    family_domains_shared: "Domena udostępniona",
    family_domains_share_failed:
      "Nie udało się udostępnić domeny. Spróbuj ponownie.",
    family_domains_load_failed:
      "Nie udało się załadować domen. Spróbuj ponownie.",
    family_domains_select_member: "Wybierz członka...",
    family_security_require_2fa: "Wymagaj uwierzytelniania dwuskładnikowego",
    family_security_require_2fa_hint:
      "Wszyscy członkowie muszą włączyć 2FA, aby uzyskać dostęp do swoich kont",
    family_security_allow_imap: "Zezwól na dostęp IMAP/SMTP",
    family_security_allow_imap_hint:
      "Członkowie mogą łączyć zewnętrzne klienty poczty przez Aster Bridge",
    family_security_block_forwarding: "Blokuj przekazywanie zewnętrzne",
    family_security_block_forwarding_hint:
      "Uniemożliwia członkom automatyczne przekazywanie poczty poza rodzinę",
    family_security_grace_label: "Okres karencji dla nowych członków",
    family_security_grace_hint:
      "Liczba dni przed wymuszeniem 2FA po dołączeniu",
    family_security_max_sessions: "Maks. liczba aktywnych sesji na członka",
    family_security_max_sessions_hint:
      "Ogranicz jednoczesne logowania urządzeń. Pozostaw puste, aby nie ustawiać limitu.",
    family_security_session_timeout: "Automatyczne wylogowanie po",
    family_security_session_timeout_hint:
      "Wylogowuj członków po N godzinach bezczynności.",
    family_security_save: "Zapisz politykę bezpieczeństwa",
    family_security_saved: "Polityka bezpieczeństwa zapisana",
    family_security_save_failed:
      "Nie udało się zapisać polityki bezpieczeństwa. Spróbuj ponownie.",
    family_security_load_failed:
      "Nie udało się załadować ustawień bezpieczeństwa. Spróbuj ponownie.",
    family_security_compliance: "Zgodność członków",
    family_security_warning_2fa:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    family_security_warning_2fa_plural: "{{count}} członków nie włączyło 2FA",
    family_retention_subtitle:
      "Automatycznie usuwaj stare wiadomości po określonej liczbie dni. Pozostaw puste, aby przechowywać na zawsze.",
    family_retention_trash: "Kosz",
    family_retention_trash_hint: "Automatyczne usuwanie poczty z kosza",
    family_retention_spam: "Spam",
    family_retention_spam_hint:
      "Automatyczne usuwanie spamu (domyślnie 30 dni)",
    family_retention_sent: "Wysłane",
    family_retention_sent_hint: "Automatyczne usuwanie wysłanej poczty",
    family_retention_all_mail: "Cała poczta",
    family_retention_all_mail_hint: "Twardy limit dla wszystkich wiadomości",
    family_retention_enforce: "Wymuś na wszystkich członkach",
    family_retention_enforce_hint:
      "Zastosuj te zasady do każdego konta w tej rodzinie",
    family_retention_save: "Zapisz politykę przechowywania",
    family_retention_saved: "Polityka przechowywania zapisana",
    family_retention_save_failed:
      "Nie udało się zapisać polityki przechowywania. Spróbuj ponownie.",
    family_retention_load_failed:
      "Nie udało się załadować ustawień przechowywania. Spróbuj ponownie.",
    family_per_member: "Na członka",
    family_seat_upgrade_msg:
      "Wykorzystano wszystkie {{count}} miejsc. Przejdź na plan Rodzinny, aby mieć do 6 członków.",
    family_billing_section: "Rozliczenia",
    family_billing_empty: "Brak historii rozliczeń.",
    family_billing_view_all: "Wyświetl wszystkie rozliczenia",
    family_setting_up: "Konfigurowanie Twojego planu rodzinnego...",
    family_storage_updated: "Pamięć zaktualizowana",
    family_plan_billing_notice:
      "Korzystasz z planu {{plan_name}}. Zarządzaj członkami, pamięcią i ustawieniami na karcie Rodzina.",
    go_to_family_settings: "Przejdź do ustawień rodziny",
    category_advanced_aliases: "Zaawansowane aliasy",
    feature_extra_alias_domains: "Dodatkowe domeny aliasów",
    feature_alias_sender_pinning: "Przypinanie nadawców",
    feature_per_alias_rules: "Reguły dla aliasów (blokowanie i filtrowanie)",
    feature_alias_stats_restore: "Statystyki aliasów i przywracanie",
    feature_soft_delete_restore: "Miękkie usuwanie i przywracanie",
    feature_alias_directory: "Automatyczne tworzenie z katalogu",
    feature_instant_alias_delete: "Natychmiastowe usuwanie aliasów",
    feature_reverse_alias: "Odpowiadanie z aliasu",
    first_addon_discount_applied:
      "Pierwsze {{months}} miesiące taniej o {{percent}}%",
    first_addon_discount_applied_singular:
      "Pierwszy miesiąc taniej o {{percent}}%",
    credits_will_be_applied:
      "Środki w wysokości {{amount}} zostaną naliczone przy płatności",
    minimize_sidebar: "Zminimalizuj pasek boczny",
    minimize_sidebar_description:
      "Zwiń pasek boczny do ikon, aby zaoszczędzić miejsce",
    create_alias_display_name_label: "Nazwa wyświetlana (opcjonalnie)",
    create_alias_display_name_placeholder: "Wyświetlana jako nazwa nadawcy",
    create_alias_note_label: "Notatka (opcjonalnie)",
    create_alias_note_placeholder: "Tylko Ty możesz to zobaczyć",
    alias_availability_on_save:
      "Dostępność jest sprawdzana podczas zapisywania.",
    alias_decrypt_failed_title: "Nie udało się odszyfrować tego aliasu",
    alias_decrypt_failed_hint:
      "Jego szczegóły nie są dostępne na tym urządzeniu. Aby to naprawić, zaloguj się ponownie lub przywróć klucze.",
    alias_orphaned_title: "Ten alias nadal odbiera pocztę",
    alias_orphaned_hint:
      "Jego etykieta została zaszyfrowana poprzednim hasłem, więc to urządzenie nie może jej odczytać. Jeśli pamiętasz adres, możesz odzyskać etykietę. Poczta wysłana na ten adres nadal przychodzi, a pełny adres znajdziesz w nagłówku każdej dostarczonej wiadomości.",
    alias_restore_action: "Odzyskaj ten alias",
    alias_restore_prompt:
      "Wpisz adres. Aster porówna go z tym aliasem przed odzyskaniem etykiety.",
    alias_restore_placeholder: "Adres",
    alias_restore_confirm: "Odzyskaj",
    alias_restore_mismatch:
      "Ten adres nie pasuje do tego aliasu. Sprawdź nagłówek dostarczonej wiadomości.",
    alias_restore_failed: "Nie udało się przywrócić aliasu. Spróbuj ponownie.",
    recently_deleted_load_failed:
      "Nie udało się wczytać ostatnio usuniętych aliasów. Spróbuj ponownie.",
    ghost_aliases_info:
      "Aliasy widmo są tymczasowe i wygasają automatycznie, więc nie musisz ich usuwać. Używaj ich do jednorazowych rejestracji lub wszędzie tam, gdzie nie chcesz stałego adresu.",
    recently_deleted_aliases_title: "Ostatnio usunięte",
    recently_deleted_aliases_description:
      "Przywróć usunięty alias. Usunięte aliasy są przechowywane przez ograniczony czas.",
    recently_deleted_aliases_empty: "Brak ostatnio usuniętych aliasów",
    alias_deleted_at: "Usunięto {{ date }}",
    restore_alias_action: "Przywróć",
    alias_restored: "Alias przywrócony",
    failed_restore_alias:
      "Nie udało się przywrócić tego aliasu. Spróbuj ponownie.",
    recently_deleted_empty_trash: "Opróżnij kosz",
    delete_alias_permanently_action: "Usuń trwale",
    purge_alias_confirm_title: "Usunąć alias trwale?",
    purge_alias_confirm_message:
      "Trwale usunąć {{ address }}? Tej operacji nie można cofnąć. Adres pozostaje zarezerwowany dla Twojego konta, więc nikt inny nigdy nie będzie mógł go przejąć.",
    alias_purged: "Alias usunięty trwale",
    failed_purge_alias: "Nie udało się usunąć tego aliasu. Spróbuj ponownie.",
    empty_trash_confirm_title: "Opróżnić Ostatnio usunięte?",
    empty_trash_confirm_message:
      "Trwale usunąć wszystkie {{ count }} aliasów w Ostatnio usuniętych? Tej operacji nie można cofnąć. Adresy pozostają zarezerwowane dla Twojego konta, więc nikt inny nie będzie mógł ich przejąć.",
    empty_trash_confirm_message_one:
      "Trwale usunąć {{ count }} alias w Ostatnio usuniętych? Tej operacji nie można cofnąć. Adres pozostaje zarezerwowany dla Twojego konta, więc nikt inny nie będzie mógł go przejąć.",
    empty_trash_confirm_message_few:
      "Trwale usunąć wszystkie {{ count }} aliasy w Ostatnio usuniętych? Tej operacji nie można cofnąć. Adresy pozostają zarezerwowane dla Twojego konta, więc nikt inny nie będzie mógł ich przejąć.",
    trash_emptied: "Ostatnio usunięte opróżnione",
    failed_empty_trash:
      "Nie udało się opróżnić Ostatnio usuniętych. Spróbuj ponownie.",
    recently_deleted_directories_title: "Ostatnio usunięte",
    recently_deleted_directories_description:
      "Przywróć usunięty katalog. Usunięte katalogi nie odbierają nowej poczty, dopóki nie zostaną przywrócone.",
    directory_restored: "Katalog przywrócony",
    failed_restore_directory:
      "Nie udało się przywrócić tego katalogu. Spróbuj ponownie.",
    purge_directory_confirm_title: "Usunąć katalog trwale?",
    purge_directory_confirm_message:
      "Trwale usunąć {{ key }}@{{ domain }}? Tej operacji nie można cofnąć. Katalog pozostaje zarezerwowany dla Twojego konta, więc nikt inny nigdy go nie przejmie.",
    directory_purged: "Katalog trwale usunięty",
    failed_purge_directory:
      "Nie udało się usunąć tego katalogu. Spróbuj ponownie.",
    empty_directory_trash_confirm_message:
      "Trwale usunąć wszystkie katalogi ({{ count }}) z Ostatnio usuniętych? Tej operacji nie można cofnąć. Katalogi pozostają zarezerwowane dla Twojego konta, więc nikt inny ich nie przejmie.",
    empty_directory_trash_confirm_message_one:
      "Trwale usunąć katalog ({{ count }}) z Ostatnio usuniętych? Tej operacji nie można cofnąć. Katalog pozostaje zarezerwowany dla Twojego konta, więc nikt inny go nie przejmie.",
    alias_stats_title: "Statystyki",
    alias_stats_received: "Odebrano: {{ count }}",
    alias_stats_forwarded: "Przekazano: {{ count }}",
    alias_stats_blocked: "Zablokowano: {{ count }}",
    alias_stats_replied: "Odpowiedziano: {{ count }}",
    alias_stats_created: "Utworzono {{ date }}",
    alias_generate_random: "Wygeneruj losowy alias",
    alias_pin: "Przypnij alias",
    alias_unpin: "Odepnij alias",
    alias_pinned_toast: "Alias przypięty",
    alias_unpinned_toast: "Alias odpięty",
    alias_advanced: "Zaawansowane",
    alias_advanced_hide: "Ukryj zaawansowane",
    alias_advanced_show: "Ustawienia zaawansowane",
    alias_details_title: "Szczegóły",
    alias_display_name_label: "Nazwa wyświetlana",
    alias_note_label: "Notatka",
    alias_details_description: "Nazwij ten alias i zapisz, gdzie go używasz.",
    alias_display_name_desc:
      "Wyświetlana jako nazwa nadawcy, gdy piszesz z tego aliasu.",
    alias_note_desc: "Prywatna notatka o przeznaczeniu tego aliasu.",
    alias_websites_desc: "Witryny, na których zarejestrowano ten alias.",
    alias_watch_label: "Ostrzegaj o nieoczekiwanych nadawcach",
    alias_watch_desc:
      "Pokazuje informację, gdy nadawca nie pasuje do powyższych witryn. Najlepsze dla aliasu używanego tylko w kilku witrynach.",
    alias_stats_description: "Ile poczty obsłużył ten alias.",
    alias_usage_used_of: "Użyto {{ used }} z {{ max }} aliasów",
    domain_usage_used_of: "Użyte domeny: {{ used }} z {{ max }}",
    directory_usage_used_of: "Użyte katalogi: {{ used }} z {{ max }}",
    alias_directory_name_label: "Nazwa katalogu",
    alias_format_characters: "Litery i cyfry",
    alias_usage_unlock: "Zdobądź bez limitu",
    alias_usage_nudge:
      "Plany płatne obejmują nielimitowane aliasy, własne domeny, reguły aliasów i przypinanie nadawców.",
    alias_sender_pin_mode_label: "Tryb",
    alias_feature_locked_stats:
      "Ulepsz plan, aby zobaczyć aktywność tego aliasu.",
    alias_feature_locked_delivery_log:
      "Ulepsz plan, aby zobaczyć, co zostało zablokowane.",
    alias_paid_badge: "Płatne",
    alias_field_display_name_label: "Nazwa wyświetlana",
    alias_field_note_label: "Notatka",
    alias_field_websites_label: "Strony internetowe",
    alias_sender_pinning_title: "Przypinanie nadawców",
    alias_sender_pinning_info:
      "Wybierz, kto może wysyłać pocztę na ten alias. Przy opcji Wyłączone każdy może się z Tobą skontaktować. Zablokuj do pierwszego nadawcy akceptuje pocztę tylko od osoby, która jako pierwsza napisze na ten alias, co sprawdza się przy jednorazowych rejestracjach. Lista dozwolonych akceptuje pocztę tylko od dodanych przez Ciebie osób.",
    alias_sender_pinning_description:
      "Kontroluj, którzy nadawcy mogą dotrzeć do tego aliasu.",
    alias_sender_pin_mode_off: "Wyłączone",
    alias_sender_pin_mode_off_hint: "Akceptuj pocztę od każdego.",
    alias_sender_pin_mode_lock_first: "Zablokuj do pierwszego nadawcy",
    alias_sender_pin_mode_lock_first_hint:
      "Gdy pierwszy nadawca napisze na ten alias, akceptowany jest tylko on.",
    alias_sender_pin_mode_allowlist: "Lista dozwolonych",
    alias_sender_pin_mode_allowlist_hint:
      "Akceptowani są tylko nadawcy, których dodasz poniżej.",
    alias_sender_add: "Dodaj nadawcę",
    alias_sender_add_from_contacts: "Dodaj z kontaktów",
    alias_sender_pick_title: "Dodaj nadawców z kontaktów",
    alias_sender_pick_description:
      "Wybierz, kto może pisać na ten adres. Każdy wybrany kontakt trafia na listę dozwolonych i możesz go usunąć w dowolnym momencie.",
    alias_sender_pick_select_all: "Zaznacz wszystko",
    alias_sender_pick_selected: "Zaznaczono: {{count}}",
    alias_sender_pick_selected_one: "Zaznaczono: {{count}}",
    alias_sender_pick_already_added: "Już dodano",
    alias_sender_pick_blocked: "Zablokowano",
    alias_sender_pick_no_contacts_title: "Brak kontaktów z adresem e-mail",
    alias_sender_pick_no_contacts_description:
      "Tutaj pojawią się kontakty zapisane z adresem e-mail.",
    alias_sender_pick_all_added:
      "Wszystkie Twoje kontakty są już na tej liście.",
    alias_sender_pick_limit:
      "Możesz dodać naraz maksymalnie {{count}} nadawców.",
    alias_sender_pick_submit: "Dodaj nadawców",
    alias_sender_pick_submit_count: "Dodaj nadawców ({{count}})",
    alias_sender_pick_submit_count_one: "Dodaj nadawców ({{count}})",
    alias_sender_pick_added: "Dodano nadawców: {{count}}",
    alias_sender_pick_added_one: "Dodano nadawców: {{count}}",
    alias_sender_pick_partial:
      "Dodano nadawców: {{added}} z {{total}}. Pozostali są nadal zaznaczeni, więc możesz spróbować ponownie.",
    alias_sender_pick_address_count: "Adresy: {{count}}",
    alias_sender_pick_address_count_one: "Adresy: {{count}}",
    alias_sender_email_placeholder: "nadawca@example.com",
    alias_sender_list_empty: "Brak przypiętych nadawców.",
    alias_sender_unknown: "Przypięty nadawca",
    alias_sender_added: "Nadawca dodany",
    alias_sender_removed: "Nadawca usunięty",
    alias_sender_add_failed:
      "Nie udało się dodać tego nadawcy. Spróbuj ponownie.",
    alias_sender_invalid: "Wprowadź prawidłowy adres e-mail.",
    alias_pin_mode_updated: "Przypinanie nadawców zaktualizowane",
    alias_toggle_failed:
      "Nie udało się zaktualizować aliasu. Spróbuj ponownie.",
    alias_enabled_toast: "Alias włączony",
    alias_disabled_toast: "Alias wyłączony",
    alias_delete_failed: "Nie udało się usunąć aliasu. Spróbuj ponownie.",
    domain_address_delete_failed:
      "Nie udało się usunąć adresu. Spróbuj ponownie.",
    domain_delete_failed: "Nie udało się usunąć domeny. Spróbuj ponownie.",
    aliases_load_failed:
      "Nie udało się załadować Twoich aliasów. Spróbuj ponownie.",
    alias_rules_title: "Reguły",
    alias_rules_info:
      "Reguły obsługują pocztę, zanim trafi do Twojej skrzynki. Na podstawie nadawcy lub tematu reguła może zablokować wiadomość, przenieść ją do kosza lub nadać jej etykietę.",
    alias_rules_description:
      "Wykonuj akcje na przychodzącej poczcie, która spełnia Twoje warunki.",
    alias_rules_empty: "Brak reguł.",
    alias_rule_add: "Dodaj regułę",
    alias_rule_save: "Zapisz regułę",
    alias_rule_added: "Reguła dodana",
    alias_rule_removed: "Reguła usunięta",
    alias_rule_updated: "Reguła zaktualizowana",
    alias_rule_save_failed:
      "Nie udało się zapisać tej reguły. Spróbuj ponownie.",
    alias_rule_when: "Gdy",
    alias_rule_then: "Wtedy",
    alias_rule_add_condition: "Dodaj warunek",
    alias_rule_field_all: "Dowolne pole",
    alias_rule_field_from: "Od",
    alias_rule_field_to: "Do",
    alias_rule_field_subject: "Temat",
    alias_rule_op_contains: "zawiera",
    alias_rule_op_equals: "równa się",
    alias_rule_op_starts_with: "zaczyna się od",
    alias_rule_op_ends_with: "kończy się na",
    alias_rule_op_matches_regex: "pasuje do wyrażenia regularnego",
    alias_rule_value_placeholder: "wartość",
    alias_rule_action_block: "Blokuj",
    alias_rule_action_to_trash: "Przenieś do kosza",
    alias_rule_action_label: "Zastosuj etykietę",
    alias_rule_action_banner: "Pokaż baner",
    alias_rule_action_subject_mask: "Maskuj temat",
    alias_rule_action_auto_reply: "Automatyczna odpowiedź",
    alias_rule_action_label_placeholder: "etykieta",
    alias_rule_action_banner_placeholder: "tekst banera",
    alias_rule_action_subject_mask_placeholder: "zastępczy temat",
    alias_rule_action_auto_reply_placeholder: "treść automatycznej odpowiedzi",
    alias_rule_needs_action: "Wybierz co najmniej jedną akcję.",
    alias_contacts_title: "Kontakty odwrotne",
    alias_contacts_info:
      "Aby wysyłać wiadomości do kogoś z tego aliasu, dodaj tę osobę tutaj. Zobaczy ona Twój alias jako nadawcę, więc Twój prawdziwy adres pozostanie prywatny. Możesz blokować poszczególne kontakty bez wpływu na pozostałe.",
    alias_contacts_description:
      "Śledź nadawców za pomocą odwrotnego aliasu dla każdego kontaktu i blokuj ich pojedynczo.",
    alias_contacts_empty: "Brak kontaktów.",
    alias_contact_add: "Dodaj kontakt",
    alias_contact_email_placeholder: "kontakt@example.com",
    alias_contact_unknown: "Kontakt",
    alias_contact_added: "Kontakt dodany",
    alias_contact_removed: "Kontakt usunięty",
    alias_contact_add_failed:
      "Nie udało się dodać tego kontaktu. Spróbuj ponownie.",
    alias_contact_block: "Blokuj",
    alias_contact_unblock: "Odblokuj",
    alias_contact_blocked: "Zablokowany",
    alias_delivery_log_title: "Dziennik zablokowanej poczty",
    alias_delivery_log_info:
      "Wiadomości zablokowane, zanim dotarły do Twojej skrzynki. Wpisy są przechowywane przez 30 dni.",
    alias_delivery_log_empty:
      "Brak zablokowanych wiadomości w ciągu ostatnich 30 dni.",
    alias_delivery_log_reason_sender_pin: "Zablokowane przez filtr nadawcy",
    alias_delivery_log_reason_alias_rule: "Odrzucone przez regułę",
    alias_delivery_log_reason_alias_disabled: "Alias był wyłączony",
    alias_delivery_log_reason_unknown: "Zablokowane",
    alias_delivery_log_from: "Od {{sender}}",
    alias_delivery_title: "Dostarczanie",
    alias_delivery_folder: "Dostarczaj do",
    alias_delivery_folder_desc:
      "Poczta wysłana na ten alias trafia do wybranego przez Ciebie folderu. Domyślnie jest to skrzynka odbiorcza.",
    alias_delivery_folder_info:
      "Poczta wysłana na ten alias trafia do wybranego folderu, bez potrzeby tworzenia reguły. Jeśli do wiadomości pasuje reguła poczty, pierwszeństwo ma folder z tej reguły.",
    alias_delivery_folder_error:
      "Nie udało się zapisać tego ustawienia. Spróbuj ponownie.",
    alias_delivery_folder_missing: "Usunięty folder",
    alias_delivery_label: "Etykieta",
    alias_delivery_label_desc:
      "Nadaj etykietę każdej wiadomości przychodzącej na ten alias.",
    alias_delivery_label_info:
      "Poczta wysłana na ten alias jest automatycznie oznaczana etykietą, bez potrzeby tworzenia reguły. Etykieta jest nadawana niezależnie od tego, gdzie trafi wiadomość.",
    alias_delivery_label_none: "Brak etykiety",
    alias_delivery_label_missing: "Usunięta etykieta",
    alias_apply_existing: "Uruchom na istniejącej poczcie",
    alias_apply_existing_desc:
      "Przenieś pocztę już odebraną przez ten alias do wybranego folderu i etykiety.",
    alias_apply_existing_cancel: "Zatrzymaj",
    alias_apply_existing_started:
      "Trwa stosowanie ustawień dostarczania do istniejącej poczty. Działa w tle.",
    alias_apply_existing_failed:
      "Nie udało się rozpocząć stosowania tych ustawień. Spróbuj ponownie.",
    alias_apply_existing_cancel_failed:
      "Nie udało się zatrzymać tej operacji. Spróbuj ponownie.",
    alias_apply_existing_queued: "W kolejce...",
    alias_apply_existing_progress:
      "Stosowanie: przeskanowano {{scanned}}, zaktualizowano {{applied}}",
    alias_apply_existing_progress_total:
      "Stosowanie: przeskanowano {{scanned}} z {{total}}, zaktualizowano {{applied}}",
    alias_apply_existing_done:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}",
    alias_apply_existing_canceled: "Zatrzymano: zaktualizowano {{applied}}",
    alias_apply_existing_error:
      "Nie udało się zastosować tych ustawień do istniejącej poczty. Spróbuj ponownie.",
    alias_apply_existing_unavailable:
      "Poczty, która już jest na Twoim koncie, nie można przenieść do folderu Spam.",
    alias_apply_existing_confirm_folder_label:
      "Poczta, którą ten alias już otrzymał, zostanie przeniesiona do {{folder}} i otrzyma etykietę {{label}}. Poczta w koszu i spamie pozostanie na miejscu.",
    alias_apply_existing_confirm_folder:
      "Poczta, którą ten alias już otrzymał, zostanie przeniesiona do {{folder}}. Poczta w koszu i spamie pozostanie na miejscu.",
    alias_apply_existing_confirm_label:
      "Poczta, którą ten alias już otrzymał, otrzyma etykietę {{label}}. Poczta w koszu i spamie pozostanie na miejscu.",
    alias_delivery_label_error:
      "Nie udało się zapisać tego ustawienia. Spróbuj ponownie.",
    alias_delivery_rule_note:
      'Reguła "{{ rule }}" już przenosi pocztę tego aliasu do {{ target }}.',
    alias_delivery_rule_conflict:
      'Reguła "{{ rule }}" przenosi pocztę tego aliasu do {{ rule_target }}, więc nie trafi ona do {{ target }}.',
    alias_delivery_label_rule_note:
      'Reguła "{{ rule }}" już oznacza pocztę tego aliasu etykietą {{ target }}.',
    alias_delivery_label_rule_conflict:
      'Reguła "{{ rule }}" oznacza pocztę tego aliasu etykietą {{ rule_target }}, a nie {{ target }}.',
    alias_relay_title: "Dostarczanie",
    alias_relay_description: "Wybierz sposób dostarczania poczty na ten alias.",
    alias_relay_mode_native: "Natywny",
    alias_relay_mode_native_hint:
      "Poczta pozostaje wewnątrz Twojej szyfrowanej skrzynki Aster.",
    alias_relay_mode_relay: "Przekazywanie",
    alias_relay_mode_relay_hint:
      "Przekazuj pocztę na zewnętrzny adres, który kontrolujesz.",
    alias_relay_not_private_warning:
      "Przekazywanie na adres zewnętrzny nie jest prywatne na zasadzie E2E. Dostawca docelowy może odczytać przekazywaną pocztę.",
    alias_relay_destinations_title: "Przekaż do",
    alias_relay_destination_empty: "Brak miejsc docelowych.",
    alias_relay_destination_unknown: "Miejsce docelowe",
    alias_relay_destination_placeholder: "ty@external.com",
    alias_relay_destination_add: "Dodaj miejsce docelowe",
    alias_relay_destination_added: "Miejsce docelowe dodane",
    alias_relay_destination_removed: "Miejsce docelowe usunięte",
    alias_relay_destination_add_failed:
      "Nie udało się dodać tego miejsca docelowego. Spróbuj ponownie.",
    alias_relay_pgp_key: "Klucz publiczny PGP (opcjonalnie)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Usuwaj śledzące elementy",
    alias_relay_keep_copy: "Zachowaj kopię w tej skrzynce",
    alias_relay_mode_updated: "Tryb dostarczania zaktualizowany",
    alias_directories_title: "Katalogi",
    alias_directories_info:
      "Wybierz słowo kluczowe, a poczta wysłana na cokolwiek.slowokluczowe@{{domain}} automatycznie utworzy nowy alias, bez otwierania aplikacji. Używaj tego do rejestracji w serwisach bez wymyślania za każdym razem nowego adresu.",
    alias_directories_description:
      "Poczta na cokolwiek.<klucz>@{{domain}} automatycznie utworzy dla Ciebie alias.",
    alias_directories_empty: "Brak katalogów.",
    alias_directory_key_label: "Klucz katalogu",
    alias_directory_key_placeholder: "zakupy",
    alias_directory_create: "Utwórz katalog",
    alias_directory_created: "Katalog utworzony",
    alias_directory_available: "Ten katalog jest dostępny.",
    alias_directory_not_available: "Ten katalog jest już zajęty.",
    alias_directory_removed: "Katalog usunięty",
    alias_directory_separator_hint:
      "Przed nazwą katalogu możesz użyć kropki, ukośnika, znaku plus lub krzyżyka.",
    alias_bulk_enabled: "Wybrane aliasy są włączone.",
    alias_bulk_disabled: "Wybrane aliasy są wyłączone.",
    alias_bulk_update_partial_failed:
      "Nie zaktualizowano {{count}} z {{total}} aliasów.",
    alias_bulk_update_partial_failed_one:
      "Nie zaktualizowano {{count}} z {{total}} aliasów.",
    alias_bulk_delete_partial_failed:
      "Nie usunięto {{count}} z {{total}} aliasów. Alias możesz usunąć 30 dni po jego utworzeniu.",
    alias_bulk_delete_partial_failed_one:
      "Nie usunięto {{count}} z {{total}} aliasów. Alias możesz usunąć 30 dni po jego utworzeniu.",
    alias_directory_create_failed:
      "Nie udało się utworzyć tego katalogu. Spróbuj ponownie.",
    alias_directory_auto_create: "Automatyczne tworzenie aliasów",
    alias_directory_pattern_hint:
      "Wyślij na cokolwiek.{{ key }}@{{ domain }}, aby utworzyć nowy alias.",
    alias_directory_color: "Kolor",
    alias_directory_updated: "Katalog zaktualizowany",
    alias_feature_locked_directories:
      "Każdy adres w katalogu staje się aliasem, gdy po raz pierwszy otrzyma wiadomość.",
    alias_feature_locked_rules:
      "Przejdź na wyższy plan, aby korzystać z reguł aliasów.",
    alias_feature_locked_relay:
      "Przejdź na wyższy plan, aby korzystać z przekazywania zewnętrznego.",
    alias_feature_locked_contacts:
      "Przejdź na wyższy plan, aby korzystać z kontaktów odwrotnych aliasów.",
    alias_feature_locked_sender_pinning:
      "Przejdź na wyższy plan, aby korzystać z przypinania nadawców.",
    requires_plan: "Wymaga {{plan}}",
    alias_domain_group_extra: "Dodatkowe domeny",
    alias_domain_requires_plan:
      "Ta domena jest dostępna w planie {{plan}} i wyższych.",
    alias_feature_locked_view_plans: "Zobacz plany",
    alias_feature_locked_upgrade_plan: "Zmień plan na wyższy",
    alias_feature_locked_upgrade_cta: "Ulepsz",
    feature_requires_upgrade: "Ta funkcja wymaga wyższego planu.",
    alias_rule_cancel: "Anuluj",
    alias_rule_close: "Zamknij kreator reguł",
    alias_rule_field_label: "Pole",
    alias_rule_operator_label: "Warunek",
    alias_rule_value_label: "Wartość",
    alias_rule_new_title: "Nowa reguła",
    alias_rule_edit_title: "Edytuj regułę",
    alias_rule_save_changes: "Zapisz zmiany",
    alias_rule_needs_condition: "Dodaj co najmniej jeden warunek.",
    alias_rule_match_all_emails: "Dopasuj wszystkie wiadomości",
    alias_tab_aliases: "Aliasy",
    alias_tab_domains: "Domeny",
    alias_tab_directories: "Katalogi",
    alias_tab_ghost: "Aliasy widmo",
    alias_tab_sending: "Wysyłanie",
    sending_blocks_title: "Wysyłanie",
    sending_blocks_description:
      "Wybierz, które adresy mogą wysyłać pocztę. Gdy wyłączysz wysyłanie dla adresu, nadal będzie odbierać pocztę.",
    sending_blocks_search_placeholder: "Szukaj adresów",
    sending_blocks_empty: "Nie masz jeszcze aliasów ani adresów domeny.",
    sending_blocks_sending_allowed: "Wysyłanie dozwolone",
    sending_blocks_toggle_label: "Zezwól na wysyłanie z {{ email }}",
    sending_blocks_update_failed:
      "Nie udało się zaktualizować wysyłania dla tego adresu. Spróbuj ponownie.",
    encryption_pq_heading: "Ochrona postkwantowa",
    encryption_pq_detail:
      "Gdy oba konta Aster mają zgodne klucze, aplikacja łączy klasyczne uzgadnianie kluczy z ML-KEM-768 i wyprowadza wspólny sekret za pomocą HKDF-SHA-256. Pomaga to chronić wiadomości przed przyszłymi atakami kwantowymi.",
    encryption_pq_compatibility:
      "Standardowy OpenPGP pozostaje dostępny dla zgodnych odbiorców spoza Aster. Ochrona postkwantowa wymaga zgodnych kluczy odbiorcy.",
    export_private_key_confirm:
      "Rozumiem ryzyko i będę chronić swój klucz prywatny.",
    ghost_aliases_send_explanation:
      "Utwórz tymczasowy adres nadawcy w oknie Napisz, aby zachować prywatność adresu głównego.",
    ghost_aliases_receive_explanation:
      "Odpowiedzi i dalsze rozmowy są dozwolone. Do poczty wyłącznie przychodzącej używaj zwykłych aliasów.",
    ghost_aliases_policy_explanation:
      "Odpowiadasz za utworzone przez siebie aliasy. Aster może badać nadużycia i ograniczać konta zgodnie ze swoimi warunkami.",
    sending_blocks_primary_always_enabled:
      "Wysyłanie jest zawsze włączone dla Twojego adresu głównego.",
    sending_blocks_primary_label: "Adres główny",
    sending_blocks_all_disabled:
      "Wysyłanie jest wyłączone dla wszystkich adresów, więc nie możesz wysyłać poczty. Aby wysyłać pocztę, włącz wysyłanie dla co najmniej jednego adresu.",
    alias_tab_preferences: "Preferencje",
    alias_search_placeholder: "Szukaj aliasów...",
    alias_filter_all: "Wszystkie",
    alias_filter_enabled: "Włączone",
    alias_filter_disabled: "Wyłączone",
    alias_filter_hidden: "Ukryte",
    alias_sort_label: "Sortuj",
    alias_sort_newest: "Najnowsze najpierw",
    alias_sort_oldest: "Najstarsze najpierw",
    alias_sort_az: "Adres A–Z",
    alias_sort_za: "Adres Z–A",
    alias_sort_recent: "Ostatnio odebrane",
    alias_last_received: "Ostatnio odebrane {{time}}",
    alias_never_received: "Nie odebrano jeszcze żadnej poczty",
    alias_bulk_edit: "Edycja zbiorcza",
    alias_bulk_selected: "Wybrano: {{count}}",
    alias_bulk_enable: "Włącz",
    alias_bulk_disable: "Wyłącz",
    alias_bulk_delete: "Usuń",
    alias_bulk_select_all: "Zaznacz wszystkie",
    alias_format_words: "Słowa",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Separator",
    alias_export_csv: "Eksportuj CSV",
    alias_export_title: "Eksportuj aliasy",
    alias_export_description:
      "Wybierz, co ma zostać uwzględnione. Plik powstaje w Twojej przeglądarce i nigdy nie jest wysyłany na nasze serwery.",
    alias_export_format_csv: "CSV (arkusz kalkulacyjny)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Sprawdź, co zamierzasz pobrać.",
    alias_export_source_aliases: "Aliasy",
    alias_export_source_domain_addresses: "Adresy własnej domeny",
    alias_export_source_directories: "Katalogi",
    alias_export_source_ghost: "Aliasy ghost",
    alias_export_source_count: "{{count}} wpisów",
    alias_export_source_count_one: "{{count}} wpis",
    alias_export_source_count_few: "{{count}} wpisy",
    alias_export_choose_columns: "Wybierz kolumny (zaznaczono {{count}})",
    alias_export_hide_columns: "Ukryj kolumny",
    alias_export_include_label: "Uwzględnij",
    alias_export_columns_button: "Kolumny",
    alias_export_format_label: "Format pliku",
    alias_export_column_address: "Adres",
    alias_export_column_display_name: "Nazwa wyświetlana",
    alias_export_column_note: "Notatka",
    alias_export_column_websites: "Strony",
    alias_export_column_enabled: "Włączony",
    alias_export_column_created_at: "Utworzono",
    alias_export_column_directory: "Katalog",
    alias_export_column_domain: "Domena",
    alias_export_column_auto_create: "Tworzenie automatyczne",
    alias_export_column_color: "Kolor",
    alias_export_column_expires_at: "Wygasa",
    alias_export_warning_title: "Ten plik nie jest zaszyfrowany",
    alias_export_warning_body:
      "Każdy, kto go otworzy, zobaczy wszystkie aliasy, notatki i strony. Przechowuj go w menedżerze haseł lub na zaszyfrowanym dysku.",
    alias_export_summary: "{{count}} wpisy w {{files}}.",
    alias_export_download: "Pobierz",
    alias_export_incomplete:
      "Załadowano tylko {{loaded}} z {{total}} aliasów. Odśwież listę aliasów i spróbuj ponownie, aby kopia była kompletna.",
    alias_export_undecryptable:
      "{{count}} aliasów nie udało się odszyfrować i nie zostały uwzględnione.",
    alias_export_undecryptable_one:
      "{{count}} aliasu nie udało się odszyfrować i nie został uwzględniony.",
    alias_export_undecryptable_ghost:
      "{{count}} aliasów ghost nie udało się odszyfrować i nie zostały uwzględnione.",
    alias_export_undecryptable_ghost_one:
      "{{count}} aliasu ghost nie udało się odszyfrować i nie został uwzględniony.",
    alias_export_load_failed:
      "Nie udało się wczytać katalogów ani aliasów widmo.",
    alias_export_failed:
      "Nie udało się wyeksportować aliasów. Nic nie zostało pobrane.",
    alias_import_csv: "Importuj aliasy",
    alias_import_progress: "Importowanie {{current}} z {{total}}...",
    alias_import_done: "Zaimportowano {{count}} aliasów.",
    alias_import_done_one: "Zaimportowano {{count}} alias.",
    alias_import_done_few: "Zaimportowano {{count}} aliasy.",
    alias_import_skipped: "Pominięto {{skipped}} (nieobsługiwana domena).",
    alias_import_title: "Importuj aliasy",
    alias_import_drop_hint:
      "Upuść tutaj plik CSV, listę tekstową lub eksport JSON albo wybierz plik",
    alias_import_choose_file: "Wybierz plik",
    alias_import_preview_title: "Podgląd",
    alias_import_will_import: "Zostanie zaimportowane",
    alias_import_already_exists: "Już istnieje",
    alias_import_unsupported_domain: "Nieobsługiwana domena",
    alias_import_skip_existing: "Pomiń istniejące",
    alias_import_update_existing: "Włącz ponownie, jeśli wyłączone",
    alias_import_confirm: "Importuj {{count}} aliasów",
    alias_import_confirm_one: "Importuj {{count}} alias",
    alias_import_confirm_few: "Importuj {{count}} aliasy",
    alias_import_summary_created: "Zaimportowano: {{count}}",
    alias_import_summary_re_enabled: "Włączono ponownie: {{count}}",
    alias_import_summary_skipped: "Już istniało: {{count}}",
    alias_import_summary_invalid: "Nieprawidłowe: {{count}}",
    alias_import_summary_unselected: "Niezaznaczone: {{count}}",
    alias_import_summary_failed: "Nie powiodło się: {{count}}",
    alias_import_failed_hint:
      "Adresu nie można zaimportować, jeśli jest już używany, także na innym koncie Aster Mail, jeśli był używany wcześniej lub jeśli osiągnięto limit aliasów w Twoim planie.",
    alias_import_error_no_aliases:
      "Nie znaleziono aliasów do zaimportowania w tym pliku.",
    alias_import_protonpass_encrypted_error:
      "Ten eksport Proton Pass jest zaszyfrowany. Użyj opcji 'Eksportuj bez szyfrowania' w Proton Pass, a następnie zaimportuj ponownie.",
    alias_import_target_domain: "Importuj do",
    alias_import_invalid: "Nieprawidłowy",
    alias_import_col_address: "Adres",
    alias_import_col_status: "Stan",
    alias_pref_section: "Preferencje",
    alias_pref_default_domain: "Domena domyślna",
    alias_pref_default_domain_desc:
      "Domena używana podczas tworzenia nowych aliasów.",
    alias_pref_sender_format: "Format wyświetlania nadawcy",
    alias_pref_sender_format_desc:
      "Sposób wyświetlania nazw nadawców, gdy poczta jest przekazywana na Twój alias.",
    alias_pref_sender_via: "Nazwa przez e-mail",
    alias_pref_sender_at: "Nazwa - e-mail w domenie",
    alias_pref_readable_reverse: "Uwzględnij nadawcę w aliasach odwrotnych",
    alias_pref_readable_reverse_desc:
      "Nowe aliasy odwrotne będą używać adresu nadawcy, dzięki czemu od razu zobaczysz, kto pisze.",
    alias_pref_always_expand: "Zawsze pokazuj szczegóły aliasu",
    alias_pref_always_expand_desc:
      "Domyślnie pokazuj pełny panel ustawień aliasu zamiast ukrywać go za ikoną koła zębatego.",
    alias_pref_unsubscribe_action:
      "Działanie przycisku rezygnacji z subskrypcji",
    alias_pref_unsubscribe_action_desc:
      "Co się dzieje po kliknięciu przycisku rezygnacji z subskrypcji w przekazanej wiadomości.",
    alias_pref_unsubscribe_preserve: "Użyj oryginalnej zasady",
    alias_pref_unsubscribe_disable_alias: "Wyłącz alias",
    alias_pref_unsubscribe_block_contact: "Blokuj nadawcę",
    alias_pref_disabled_response: "Odpowiedź na zablokowaną pocztę",
    alias_pref_disabled_response_desc:
      "Co się dzieje, gdy pisze do Ciebie zablokowany nadawca lub gdy ktoś pisze na wyłączony alias albo adres.",
    alias_pref_disabled_ignore: "Po cichu ignoruj",
    alias_pref_disabled_reject: "Odrzuć (odbicie)",
    alias_pref_delete_action: "Podczas usuwania aliasu",
    alias_pref_delete_action_desc:
      "Wybierz, czy usunięte aliasy trafiają do kosza (możliwe do odzyskania przez 30 dni), czy są usuwane natychmiast.",
    alias_pref_sender_format_info:
      "Jak nazwa nadawcy pojawia się w przekazywanych wiadomościach.",
    alias_pref_readable_reverse_info:
      "Gdy włączone, adresy aliasów odwrotnych zawierają e-mail nadawcy, dzięki czemu od razu wiesz, kto pisze.",
    alias_pref_always_expand_info:
      "Automatycznie pokazuje pełny panel ustawień każdego aliasu zamiast ukrywać go za ikoną koła zębatego.",
    alias_pref_unsubscribe_action_info:
      "Co się dzieje po kliknięciu przycisku rezygnacji w przekazanej wiadomości.",
    alias_pref_disabled_response_info:
      "Jeśli wybierzesz ignorowanie, nadawca nie dostanie żadnej informacji. Poczta od zablokowanego nadawcy jest obsługiwana zgodnie z ustawieniem blokady, na przykład trafia do spamu, a poczta wysłana na wyłączony alias lub adres jest usuwana. Jeśli wybierzesz odrzucanie, poczta zostanie odrzucona, a nadawca otrzyma powiadomienie, że nie została dostarczona.",
    alias_pref_delete_action_info:
      "Przeniesienie do kosza pozwala odzyskać usunięte aliasy przez 30 dni. Usunięcie natychmiast kasuje je na stałe.",
    alias_pref_delete_trash: "Przenieś do kosza",
    alias_pref_delete_immediate: "Usuń natychmiast",
    alias_activity_title: "Aktywność (ostatnie 14 dni)",
    alias_activity_received: "Odebrano: {{count}}",
    alias_activity_forwarded: "Przekazano: {{count}}",
    alias_activity_blocked: "Zablokowano: {{count}}",
    alias_activity_empty: "Brak aktywności",
    alias_transfer: "Przenieś alias",
    alias_transfer_title: "Przenieś alias",
    alias_transfer_warning:
      "Po przeniesieniu nie będziesz już mieć dostępu do tego aliasu.",
    alias_transfer_recipient_label: "E-mail odbiorcy",
    alias_transfer_recipient_placeholder: "uzytkownik@astermail.org",
    alias_transfer_confirm: "Przenieś",
    alias_transfer_success: "Alias przeniesiony.",
    low_network_mode_section_title: "Wydajność",
    low_network_mode_label: "Tryb niskiej przepustowości",
    low_network_mode_description:
      "Pomija zdjęcia profilowe, favicony, obrazy zewnętrzne i wstępne ładowanie wiadomości oraz wyświetla wszystkie wiadomości jako zwykły tekst. Przydatne przy wolnych lub taryfowych połączeniach.",
    low_network_mode_active_banner: "Tryb niskiej przepustowości aktywny",
    info_saved_images_title: "Czym są zapisane obrazy?",
    info_saved_images_description:
      "Gdy otwierasz wiadomość, Aster przechowuje zaszyfrowaną kopię jej obrazów na tym urządzeniu, aby ponowne otwarcie nie łączyło się z nadawcą. Wyczyszczenie ich zwalnia miejsce na tym urządzeniu i nie usuwa żadnej poczty. Obrazy zostaną pobrane ponownie przy następnym otwarciu wiadomości, która je zawiera.",
    info_low_network_mode_title: "Co robi tryb niskiej przepustowości?",
    info_low_network_mode_description:
      "Blokuje wszystkie nieistotne żądania sieciowe, aby Aster działał przy wolnych lub taryfowych połączeniach. Wyłącza zdjęcia profilowe, logotypy nadawców, favicony domen, obrazy zewnętrzne w wiadomościach, wstępne ładowanie wiadomości, czcionki niestandardowe, podgląd załączników i dźwięki powiadomień. Wszystkie wiadomości są wyświetlane jako zwykły tekst, a wątki są ograniczone do 4 wiadomości. Tryb niskiej przepustowości włącza się automatycznie przy połączeniach 2G lub Save-Data. Możesz go też włączyć, dodając ?low_bandwidth=1 do adresu URL.",
    fam_org_tab_overview: "Przegląd",
    fam_org_tab_members: "Członkowie",
    fam_org_tab_groups: "Grupy",
    fam_org_tab_activity: "Aktywność",
    fam_org_tab_filters: "Filtry",
    fam_org_tab_domains: "Domeny",
    fam_org_tab_security: "Bezpieczeństwo",
    fam_org_tab_retention: "Przechowywanie danych",
    fam_org_groups_name_placeholder: "Nazwa grupy",
    fam_org_groups_prefix_placeholder: "Prefiks",
    fam_org_groups_domain_placeholder: "Wybierz domenę",
    fam_org_groups_create: "Utwórz",
    fam_org_groups_info_title: "Grupy organizacji",
    fam_org_groups_info_desc:
      "Grupa łączy kilku członków pod jednym wspólnym adresem. Poczta wysłana na adres grupy jest dostarczana do każdego jej członka, co sprawdza się przy wspólnych skrzynkach, takich jak family@ czy parents@. Prefiks adresu e-mail jest opcjonalny.",
    fam_org_groups_prefix_hint:
      "Wpisz prefiks, aby przypisać grupowy adres e-mail",
    fam_org_groups_address_preview: "Adres grupy: ",
    fam_org_groups_address_in_use:
      "Ten adres jest już używany przez alias lub inną grupę",
    fam_org_groups_empty_title: "Brak grup",
    fam_org_groups_empty_desc:
      "Utwórz grupę, aby kierować pocztę do wielu członków rodziny jednocześnie.",
    fam_org_groups_has_email_title: "Ma adres e-mail",
    fam_org_member_groups_empty_title: "Brak grup",
    fam_org_member_groups_empty_desc:
      "Nie zostałeś jeszcze dodany do żadnej grupy.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Usuń grupę",
    fam_org_groups_no_members: "Brak członków.",
    fam_org_groups_add_someone: "Dodaj kogoś",
    fam_org_groups_remove: "Usuń",
    fam_org_groups_remove_from_group: "Usuń z grupy",
    fam_org_groups_select_member: "Wybierz członka...",
    fam_org_groups_add: "Dodaj",
    fam_org_groups_cancel: "Anuluj",
    fam_org_groups_add_member: "Dodaj członka",
    fam_org_groups_delete_title: "Usunąć grupę?",
    fam_org_groups_delete_body:
      "Spowoduje to trwałe usunięcie grupy i usunięcie z niej wszystkich członków. Tej operacji nie można cofnąć.",
    fam_org_groups_delete_confirm: "Usuń grupę",
    fam_org_groups_created: "Utworzono grupę",
    fam_org_groups_deleted: "Usunięto grupę",
    fam_org_groups_member_added: "Dodano członka",
    fam_org_groups_member_removed: "Usunięto członka",
    fam_org_groups_load_failed: "Nie udało się załadować grup",
    fam_org_groups_members_load_failed: "Nie udało się załadować członków",
    fam_org_groups_create_failed: "Nie udało się utworzyć grupy",
    fam_org_groups_delete_failed: "Nie udało się usunąć grupy",
    fam_org_groups_remove_failed: "Nie udało się usunąć członka",
    fam_org_groups_add_failed: "Nie udało się dodać członka",
    fam_org_groups_search_placeholder: "Szukaj członków...",
    fam_org_groups_no_available: "Brak dostępnych członków do dodania",
    fam_org_event_member_joined: "Członek dołączył",
    fam_org_event_member_removed: "Usunięto członka",
    fam_org_event_member_left: "Członek opuścił",
    fam_org_event_admin_transferred: "Przekazano uprawnienia administratora",
    fam_org_event_group_created: "Utworzono grupę",
    fam_org_event_group_deleted: "Usunięto grupę",
    fam_org_event_filter_created: "Utworzono filtr",
    fam_org_event_domain_shared: "Udostępniono domenę",
    fam_org_event_retention_updated: "Zaktualizowano przechowywanie",
    fam_org_event_security_policy_updated: "Zaktualizowano bezpieczeństwo",
    fam_org_event_invite_sent: "Wysłano zaproszenie",
    fam_org_event_invite_revoked: "Cofnięto zaproszenie",
    fam_org_event_storage_updated: "Zaktualizowano pamięć",
    fam_org_event_security_notify_sent: "Wysłano przypomnienie o 2FA",
    fam_org_activity_someone: "Ktoś",
    fam_org_activity_member_joined: "{{target}} dołączył do rodziny",
    fam_org_activity_member_joined_generic: "Członek dołączył",
    fam_org_activity_member_removed: "{{actor}} usunął {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} usunął członka",
    fam_org_activity_member_left: "{{target}} opuścił rodzinę",
    fam_org_activity_member_left_generic: "Członek opuścił rodzinę",
    fam_org_activity_admin_transferred:
      "{{actor}} przekazał uprawnienia administratora użytkownikowi {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} przekazał uprawnienia administratora",
    fam_org_activity_group_created: "{{actor}} utworzył grupę",
    fam_org_activity_group_deleted: "{{actor}} usunął grupę",
    fam_org_activity_filter_created: "{{actor}} utworzył filtr",
    fam_org_activity_domain_shared:
      "{{actor}} udostępnił domenę użytkownikowi {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} udostępnił domenę",
    fam_org_activity_retention_updated:
      "{{actor}} zaktualizował zasady przechowywania",
    fam_org_activity_security_policy_updated:
      "{{actor}} zaktualizował zasady bezpieczeństwa",
    fam_org_activity_security_notify_sent:
      "{{actor}} wysłał członkom przypomnienie o 2FA",
    fam_org_activity_invite_sent: "{{actor}} zaprosił {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} wysłał zaproszenie",
    fam_org_activity_invite_revoked:
      "{{actor}} cofnął zaproszenie dla {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} cofnął zaproszenie",
    fam_org_activity_storage_updated:
      "{{actor}} zaktualizował pamięć dla {{target}}",
    fam_org_activity_storage_updated_generic: "{{actor}} zaktualizował pamięć",
    fam_org_activity_events: "{{count}} zdarzenia",
    fam_org_activity_events_plural: "{{count}} zdarzeń",
    fam_org_activity_search_placeholder: "Szukaj aktywności...",
    fam_org_activity_all_events: "Wszystkie zdarzenia",
    fam_org_activity_empty_title: "Brak aktywności",
    fam_org_activity_empty_desc:
      "Tutaj pojawią się dołączenia członków, zmiany bezpieczeństwa i działania administracyjne.",
    fam_org_activity_cat_member_joins: "Dołączenia członków",
    fam_org_activity_cat_security_changes: "Zmiany bezpieczeństwa",
    fam_org_activity_cat_filter_updates: "Aktualizacje filtrów",
    fam_org_activity_cat_domain_sharing: "Udostępnianie domen",
    fam_org_activity_cat_storage_changes: "Zmiany pamięci",
    fam_org_activity_cat_invite_activity: "Aktywność zaproszeń",
    fam_org_activity_load_more: "Wczytaj więcej",
    fam_org_activity_load_failed: "Nie udało się załadować aktywności",
    fam_org_filter_field_from: "Nadawca",
    fam_org_filter_field_to: "Odbiorca",
    fam_org_filter_field_domain: "Domena",
    fam_org_filter_field_subject: "Temat",
    fam_org_filter_field_ip: "Adres IP nadawcy",
    fam_org_filter_action_trash: "Przenieś do Kosza",
    fam_org_filter_action_block: "Zablokuj",
    fam_org_filter_action_archive: "Archiwizuj",
    fam_org_filter_action_tag: "Oznacz",
    fam_org_filter_action_redirect: "Przekieruj",
    fam_org_filter_disable: "Wyłącz filtr",
    fam_org_filter_enable: "Włącz filtr",
    fam_org_filter_delete: "Usuń filtr",
    fam_org_filters_heading: "Filtry obejmujące całą organizację",
    fam_org_filters_info_title: "Filtry obejmujące całą organizację",
    fam_org_filters_info_desc:
      "Reguły dla poczty przychodzącej Twojej rodziny. Aster Mail zapisuje te reguły, ale nie stosuje ich do wiadomości.",
    fam_org_filters_new: "Nowy filtr",
    fam_org_filters_subtitle:
      "Aster Mail zapisuje te filtry, ale nie stosuje ich do wiadomości.",
    fam_org_filters_modal_title: "Nowy filtr obejmujący całą organizację",
    fam_org_filters_modal_desc:
      "Aster Mail zapisuje ten filtr, ale nie stosuje go do wiadomości.",
    fam_org_filters_name_label: "Nazwa filtra",
    fam_org_filters_name_placeholder: "np. Blokuj domenę spamu",
    fam_org_filters_condition_label: "Warunek",
    fam_org_filters_condition_info_title: "Warunek",
    fam_org_filters_condition_info_desc:
      "Wybierz, którą część przychodzącej wiadomości dopasować (nadawca, odbiorca, temat, domena lub adres IP nadawcy) oraz wartość, której szukać. Aster Mail zapisuje ten filtr, ale nie stosuje go do wiadomości.",
    fam_org_filters_field_from_option: "Nadawca (od)",
    fam_org_filters_field_to_option: "Odbiorca (do)",
    fam_org_filters_field_domain_option: "Domena",
    fam_org_filters_field_subject_option: "Temat",
    fam_org_filters_field_ip_option: "Adres IP nadawcy",
    fam_org_filters_value_placeholder: "wartość, domena, słowo kluczowe...",
    fam_org_filters_action_label: "Działanie",
    fam_org_filters_action_info_title: "Działanie",
    fam_org_filters_action_info_desc:
      "Co zrobić z pocztą pasującą do warunku: przenieść ją do Kosza, zablokować nadawcę, zarchiwizować, oznaczyć lub przekierować na inny adres. Aster Mail zapisuje ten filtr, ale nie stosuje go do wiadomości.",
    fam_org_filters_action_trash_option: "Przenieś do Kosza",
    fam_org_filters_action_block_option: "Zablokuj nadawcę",
    fam_org_filters_action_archive_option: "Archiwizuj",
    fam_org_filters_action_tag_option: "Oznacz",
    fam_org_filters_action_redirect_option: "Przekieruj",
    fam_org_filters_cancel: "Anuluj",
    fam_org_filters_create: "Utwórz filtr",
    fam_org_filters_empty_title: "Brak filtrów obejmujących całą organizację",
    fam_org_filters_empty_desc:
      "Tutaj pojawiają się filtry zapisane dla Twojego planu rodzinnego.",
    fam_org_filters_created: "Utworzono filtr",
    fam_org_filters_deleted: "Usunięto filtr",
    fam_org_filters_load_failed: "Nie udało się załadować filtrów",
    fam_org_filters_create_failed: "Nie udało się utworzyć filtra",
    fam_org_filters_update_failed: "Nie udało się zaktualizować filtra",
    fam_org_filters_delete_failed: "Nie udało się usunąć filtra",
    fam_org_domains_subtitle:
      "Udostępniaj domeny niestandardowe, aby członkowie rodziny mogli tworzyć na nich aliasy.",
    fam_org_domains_loading: "Ładowanie...",
    fam_org_domains_empty_title: "Brak domen niestandardowych w tej rodzinie",
    fam_org_domains_empty_desc:
      "Domeny niestandardowe pozwalają członkom rodziny wysyłać pocztę z własnych adresów @yourdomain.com.",
    fam_org_domains_add_domain: "Dodaj domenę",
    fam_org_domains_verified: "Zweryfikowana",
    fam_org_domains_unverified: "Niezweryfikowana",
    fam_org_domains_owned_by: "Należy do {{name}}",
    fam_org_domains_share: "Udostępnij",
    fam_org_domains_share_enabled_title: "Udostępnij członkom",
    fam_org_domains_share_disabled_title:
      "Najpierw zweryfikuj DKIM, aby włączyć udostępnianie",
    fam_org_domains_add_member_placeholder: "Dodaj członka...",
    fam_org_domains_add_btn: "Dodaj",
    fam_org_domains_done: "Gotowe",
    fam_org_domains_shared_with: "Obecnie udostępnione",
    fam_org_domains_revoke: "Cofnij",
    fam_org_domains_shared: "Udostępniono domenę",
    fam_org_domains_revoked: "Cofnięto udostępnienie domeny",
    fam_org_domains_share_failed: "Nie udało się udostępnić domeny",
    fam_org_domains_revoke_failed: "Nie udało się cofnąć udostępnienia domeny",
    fam_org_domains_load_failed: "Nie udało się załadować domen",
    fam_org_2fa_banner:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    fam_org_2fa_banner_plural: "{{count}} członków nie włączyło 2FA",
    fam_org_2fa_send_reminder: "Wyślij przypomnienie",
    fam_org_2fa_sending: "Wysyłanie...",
    fam_org_2fa_reminder_sent: "Wysłano przypomnienie",
    fam_org_2fa_reminder_sent_toast:
      "Wysłano przypomnienie do {{count}} członków",
    fam_org_2fa_reminder_sent_toast_one:
      "Wysłano przypomnienie do {{count}} członka",
    fam_org_2fa_reminder_rate_limited:
      "Przypomnienie zostało już niedawno wysłane. Kolejne możesz wysłać za 24 godziny.",
    fam_org_2fa_reminder_failed: "Nie udało się wysłać przypomnienia",
    fam_org_2fa_dismiss: "Odrzuć",
    fam_org_2fa_summary: "{{withCount}} z {{total}} członków ma włączone 2FA",
    fam_org_sec_require_2fa: "Wymagaj uwierzytelniania dwuskładnikowego",
    fam_org_sec_require_2fa_desc:
      "Wszyscy członkowie muszą włączyć 2FA, aby uzyskać dostęp do swoich kont",
    fam_org_sec_require_2fa_info_title:
      "Wymagaj uwierzytelniania dwuskładnikowego",
    fam_org_sec_require_2fa_info_desc:
      "Członkowie zostaną poproszeni o skonfigurowanie uwierzytelniania dwuskładnikowego i nie będą mogli uzyskać dostępu do swojej skrzynki, dopóki tego nie zrobią. Zdecydowanie zalecane dla każdego planu rodzinnego.",
    fam_org_sec_active: "Aktywne",
    fam_org_sec_grace: "Okres karencji dla nowych członków",
    fam_org_sec_grace_desc: "Liczba dni przed wymuszeniem 2FA po dołączeniu",
    fam_org_sec_grace_info_title: "Okres karencji dla nowych członków",
    fam_org_sec_grace_info_desc:
      "Ile dni nowo dołączony członek może korzystać ze swojego konta, zanim 2FA stanie się obowiązkowe. Ustaw na 0, aby wymagać go natychmiast po dołączeniu.",
    fam_org_sec_days: "dni",
    fam_org_sec_max_sessions: "Maks. aktywnych sesji na członka",
    fam_org_sec_max_sessions_desc:
      "Ogranicz jednoczesne logowania urządzeń. Pozostaw puste, aby nie ustawiać limitu.",
    fam_org_sec_max_sessions_info_title: "Maks. aktywnych sesji na członka",
    fam_org_sec_max_sessions_info_desc:
      "Maksymalna liczba urządzeń lub przeglądarek, na których członek może być zalogowany jednocześnie. Po przekroczeniu limitu najstarsza sesja zostaje wylogowana.",
    fam_org_sec_no_limit: "Bez limitu",
    fam_org_sec_sessions: "sesji",
    fam_org_sec_auto_signout: "Automatyczne wylogowanie po",
    fam_org_sec_auto_signout_desc:
      "Wylogowuj członków po N godzinach bezczynności.",
    fam_org_sec_auto_signout_info_title: "Automatyczne wylogowanie po",
    fam_org_sec_auto_signout_info_desc:
      "Automatycznie wylogowuj członków po tylu godzinach bez aktywności, wymagając ponownego zalogowania. Pozostaw puste, aby nigdy nie wygasać.",
    fam_org_sec_never: "Nigdy",
    fam_org_sec_hours: "godzin",
    fam_org_sec_saving: "Zapisywanie...",
    fam_org_sec_loading: "Ładowanie...",
    fam_org_sec_compliance: "Zgodność członków",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Brak 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} aktywne sesje",
    fam_org_sec_session_count_plural: "{{count}} aktywnych sesji",
    fam_org_sec_no_sessions: "Brak aktywnych sesji",
    fam_org_sec_last_seen: "ostatnio widziany {{time}}",
    fam_org_sec_never_signed_in: "Nigdy nie zalogowany",
    fam_org_sec_load_failed: "Nie udało się załadować ustawień bezpieczeństwa",
    fam_org_sec_save_failed: "Nie udało się zapisać zmian",
    fam_org_ret_intro:
      "Ustaw, ile dni wiadomości pozostają w Koszu i Spamie, zanim zostaną trwale usunięte. Jeśli zostawisz puste pole, plan rodzinny nie ustawia limitu. Limity obowiązują tylko wtedy, gdy opcja „Wymuszaj na wszystkich członkach” jest włączona.",
    fam_org_ret_loading: "Ładowanie...",
    fam_org_ret_trash: "Kosz",
    fam_org_ret_trash_hint: "Automatycznie usuwaj pocztę z kosza",
    fam_org_ret_trash_info:
      "Wiadomości są trwale usuwane po upływie podanej liczby dni od przeniesienia do Kosza.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint: "Automatycznie usuwaj spam (domyślnie 30 dni)",
    fam_org_ret_spam_info:
      "Wiadomości w folderze Spam są usuwane po podanej liczbie dni. Większość dostawców domyślnie ustawia 30.",
    fam_org_ret_sent: "Wysłane",
    fam_org_ret_sent_hint: "Zapisywane, ale nieegzekwowane",
    fam_org_ret_sent_info:
      "Aster Mail zapisuje ten limit, ale nie usuwa z jego powodu wysłanych wiadomości.",
    fam_org_ret_all_mail: "Cała poczta",
    fam_org_ret_all_mail_hint: "Zapisywane, ale nieegzekwowane",
    fam_org_ret_all_mail_info:
      "Aster Mail zapisuje ten limit, ale nie usuwa z jego powodu żadnych wiadomości.",
    fam_org_ret_off: "Wyłączone",
    fam_org_ret_days: "dni",
    fam_org_ret_enforce: "Wymuszaj na wszystkich członkach",
    fam_org_ret_enforce_info_title: "Wymuszaj na wszystkich członkach",
    fam_org_ret_enforce_info_desc:
      "Gdy to ustawienie jest włączone, limity Kosza i Spamu obowiązują na Twoim koncie, a Aster Mail prosi członków o ich zaakceptowanie. Limity zaczynają obowiązywać 7 dni po zaakceptowaniu ich przez członka. Gdy jest wyłączone, Aster Mail zapisuje limity, ale nie stosuje ich na żadnym koncie.",
    fam_org_ret_enforce_on_desc:
      "Włączone. Limity Kosza i Spamu obowiązują na Twoim koncie i u członków, którzy je zaakceptują.",
    fam_org_ret_enforce_off_desc:
      "Wyłączone. Aster Mail zapisuje te limity, ale nie stosuje ich na żadnym koncie.",
    fam_org_ret_saving: "Zapisywanie...",
    fam_org_ret_confirm_title:
      "Wymusić przechowywanie na wszystkich członkach?",
    fam_org_ret_confirm_body:
      "Wiadomości w Koszu i Spamie starsze niż te limity są trwale usuwane z Twojego konta. Gdy ktoś dołącza do Twojego planu rodzinnego, Aster Mail prosi tę osobę o zaakceptowanie limitów, które zaczynają obowiązywać na jej koncie 7 dni później. Usuniętych wiadomości nie można odzyskać.",
    fam_org_ret_confirm_cancel: "Anuluj",
    fam_org_ret_confirm_action: "Wymuszaj na wszystkich członkach",
    fam_org_ret_load_failed: "Nie udało się załadować ustawień przechowywania",
    fam_org_ret_save_failed: "Nie udało się zapisać zmian",
    controlled_by_family_admin: "Kontrolowane przez administratora rodziny",
    fam_consent_title: "Wymagana zgoda członków",
    fam_consent_body:
      "Ta zmiana dotyczy całego planu rodzinnego. Prośba o zgodę zostanie wysłana do {{count}} członka(-ów). Zmiana wejdzie w życie dopiero po zaakceptowaniu przez wszystkich członków.",
    fam_consent_cancel: "Anuluj",
    fam_consent_send: "Wyślij prośbę o zgodę",
    fam_consent_sent_toast: "Prośba o zgodę wysłana do wszystkich członków",
    fam_consent_send_failed: "Nie udało się wysłać prośby o zgodę",
    fam_consent_banner:
      "Zmiany od administratora rodziny czekają na Twoją zgodę: {{count}}",
    fam_consent_member_title: "Prośby o zgodę od administratora",
    fam_consent_member_from: "Żądanie od {{name}}",
    fam_consent_member_accept: "Zaakceptuj",
    fam_consent_member_decline: "Odrzuć",
    fam_consent_member_accepted_toast: "Zmiana zaakceptowana",
    fam_consent_member_declined_toast: "Zmiana odrzucona",
    family_rule_join:
      "Ten plan rodzinny trwale usuwa stare wiadomości z Kosza i Spamu. Jeśli dołączysz, akceptujesz te limity dla swojego konta.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Plan rodzinny nie ustala limitu",
    family_rule_changed:
      "Reguła usuwania w rodzinie zmieniła się. Sprawdź nowe limity, zanim przejdziesz dalej.",
    family_rule_claim_title: "Sprawdź regułę usuwania w rodzinie",
    family_rule_claim_body:
      "Ten plan rodzinny trwale usuwa stare wiadomości z Kosza i Spamu. Jeśli przejdziesz dalej, akceptujesz te limity dla swojego nowego konta.",
    family_rule_claim_accept: "Zaakceptuj i kontynuuj",
    fam_rule_question_title: "Reguła usuwania z Twojego planu rodzinnego",
    fam_rule_question_body:
      "Administrator Twojej rodziny ustawił limity dla wiadomości w Koszu i Spamie. Jeśli zaakceptujesz, wiadomości starsze niż te limity są trwale usuwane z Twojego konta, począwszy od 7 dni po akceptacji. Dotyczy to też wiadomości, które już masz.",
    fam_rule_question_earlier:
      "Limity zaakceptowane wcześniej obowiązują jeszcze przez 7 dni od zaakceptowania nowych.",
    fam_rule_question_decline:
      "Jeśli odmówisz, obowiązują tylko Twoje własne limity. Mogą być krótsze niż limity rodziny, a wtedy wiadomości są usuwane wcześniej.",
    fam_rule_accepted_toast: "Reguła usuwania zaakceptowana",
    fam_rule_declined_toast:
      "Odrzucono regułę usuwania. Obowiązują Twoje własne limity.",
    fam_rule_wait_title: "Reguła usuwania zacznie obowiązywać {{date}}",
    fam_rule_wait_body:
      "Te limity zostały przez Ciebie zaakceptowane. Od {{date}} starsze wiadomości w Koszu i Spamie są trwale usuwane z Twojego konta zgodnie z tą regułą.",
    fam_rule_wait_note:
      "Jeśli anulujesz, ta reguła nie zacznie obowiązywać, a limity stosowane dziś na Twoim koncie pozostaną bez zmian. Mogą być krótsze niż limity rodziny, a wtedy wiadomości są usuwane wcześniej.",
    fam_rule_decline_waiting:
      "Jeśli odrzucisz, zaakceptowana wcześniej reguła nie zacznie obowiązywać, a limity stosowane dziś na Twoim koncie pozostaną bez zmian. Mogą być krótsze niż limity rodziny, a wtedy wiadomości są usuwane wcześniej.",
    fam_rule_wait_cancel: "Anuluj regułę",
    fam_rule_canceled_toast: "Anulowano regułę usuwania",
    fam_rule_decline_keeps:
      "Jeśli odrzucisz, nadal obowiązują limity zaakceptowane przez Ciebie wcześniej.",
    fam_rule_decline_legacy:
      "Twoje konto już podlega limitom planu rodzinnego. Jeśli odrzucisz, obowiązują Twoje własne limity. Mogą być krótsze niż limity rodziny, a wtedy wiadomości są usuwane wcześniej.",
    fam_rule_declined_earlier_toast:
      "Odrzucono regułę usuwania. Nadal obowiązują limity zaakceptowane przez Ciebie wcześniej.",
    fam_consent_retention_warning:
      "Jeśli ta zmiana zostanie zastosowana, wiadomości w Koszu i Spamie starsze niż nowe limity są trwale usuwane z Twojego konta, także te, które już masz. Usuwanie zaczyna się 7 dni po zastosowaniu zmiany.",
    fam_consent_retention_binds:
      "Jeśli ta zmiana zostanie zastosowana, limity rodziny dla Kosza i Spamu będą obowiązywać na Twoim koncie, nawet jeśli wcześniej zostały przez Ciebie odrzucone. Wiadomości starsze niż te limity są wtedy trwale usuwane z Twojego konta.",
    fam_consent_not_enforced:
      "{{name}}: to ustawienie jest zapisywane, ale Aster Mail go nie egzekwuje.",
    fam_consent_filter_not_enforced:
      "Ten filtr jest zapisywany, ale Aster Mail nie stosuje go do wiadomości przychodzących.",
    fam_consent_unknown_title: "Prośba o zmianę w Twoim planie rodzinnym",
    fam_consent_unreadable:
      "Aster Mail nie może pokazać szczegółów tej zmiany, więc nie możesz jej zaakceptować. Możesz ją odrzucić.",
    fam_consent_filter_type: "Typ",
    fam_consent_filter_allow: "Zezwalaj",
    fam_consent_filter_scope: "Dotyczy",
    fam_consent_filter_scope_all: "Wszyscy w rodzinie",
    fam_consent_filter_scope_members: "Tylko członkowie",
    fam_consent_answer_failed:
      "Nie udało się zapisać odpowiedzi. Spróbuj ponownie.",
    fam_consent_change: "{{name}}: z {{old}} na {{new}}",
    fam_consent_note: "Uwaga od administratora: {{note}}",
    fam_consent_withdrawn: "Ta prośba została wycofana. Nie musisz odpowiadać.",
    fam_consent_changed:
      "Ta prośba się zmieniła. Sprawdź ją i odpowiedz ponownie.",
    fam_consent_gone: "Ta prośba została już rozpatrzona lub wygasła.",
    fam_consent_imap: "Dostęp przez IMAP i SMTP",
    fam_consent_forwarding: "Blokuj przekazywanie na adresy zewnętrzne",
    fam_ret_member_answers:
      "Odpowiedzi członków: zaakceptowano: {{accepted}}, oczekuje: {{waiting}}, odrzucono: {{declined}}",
    fam_ret_save_withdraws:
      "Zapisanie zmiany w tym miejscu wycofuje każdą otwartą prośbę o zgodę dotyczącą tych limitów.",
    fam_org_event_consent_request_cancelled: "Prośba o zgodę wycofana",
    fam_org_activity_consent_request_cancelled:
      "Prośba o zgodę została wycofana po działaniu użytkownika {{actor}}",
    fam_ret_unsaved_consent: "Zmiany wymagają zgody członków przed zapisaniem",
    fam_ret_request_consent: "Poproś o zgodę",
    fam_consent_retention_desc:
      "Zaktualizuj zasady przechowywania danych dotyczące wszystkich kont członków",
    fam_consent_filter_create_desc:
      "Dodaj regułę filtra dla wszystkich członków organizacji",
    fam_consent_filter_enable_desc:
      "Włącz regułę filtra dla wszystkich członków organizacji",
    fam_consent_security_desc:
      "Zaktualizuj zasady bezpieczeństwa dotyczące wszystkich kont członków",
    fam_org_member_storage_updated: "Zaktualizowano pamięć",
    fam_org_member_save: "Zapisz",
    fam_org_member_cancel: "Anuluj",
    fam_org_member_no_2fa: "Brak 2FA",
    fam_org_member_last_seen: "Ostatnio widziany {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB pozostało w puli",
    fam_org_time_never_seen: "Nigdy nie widziano",
    fam_org_time_just_now: "przed chwilą",
    fam_org_time_minutes: "{{count}} minut temu",
    fam_org_time_hour: "{{count}} godzinę temu",
    fam_org_time_hours: "{{count}} godzin temu",
    fam_org_time_yesterday: "Wczoraj",
    fam_org_time_days: "{{count}} dni temu",
    fam_org_time_month: "{{count}} miesiąc temu",
    fam_org_time_months: "{{count}} miesięcy temu",
    fam_org_time_year: "{{count}} rok temu",
    fam_org_time_years: "{{count}} lat temu",
    fam_org_time_today: "dzisiaj",
    fam_org_time_one_day_ago: "1 dzień temu",
    fam_org_grace_banner:
      "Twój plan rodzinny wygasa {{date}}. Odnów go, aby zachować dostęp.",
    fam_org_grace_banner_expired:
      "Twój plan rodzinny wygasł {{date}}. Odnów go, aby przywrócić dostęp.",
    fam_org_grace_banner_soon:
      "Twój plan rodzinny wkrótce wygasa. Odnów go, aby zachować dostęp.",
    fam_org_cancelled_banner:
      "Twój plan rodzinny został anulowany. Członkowie utracą dostęp.",
    fam_org_manage_billing: "Zarządzaj płatnościami",
    fam_org_heading: "Rodzina",
    fam_org_status_active: "Aktywny",
    fam_org_status_expiring: "Wygasa",
    fam_org_status_expired: "Wygasł",
    fam_org_status_cancelled: "Anulowany",
    fam_org_members_count:
      "Wykorzystano {{used}} z {{max}} miejsc, {{count}} dostępne miejsca",
    fam_org_members_count_plural:
      "zajęte miejsca: {{used}} z {{max}}, dostępne: {{seats}}",
    fam_seats_breakdown:
      "{{members}} osób, {{invites}} zaproszeń, {{reserved}} zarezerwowanych adresów",
    fam_org_setting_up: "Konfigurowanie planu rodzinnego...",
    fam_org_refresh: "Odśwież",
    fam_org_checklist_title: "Rozpocznij korzystanie z planu rodzinnego",
    fam_org_checklist_subscribe: "Wykup plan rodzinny",
    fam_org_checklist_invite: "Zaproś pierwszego członka",
    fam_org_checklist_security: "Przejrzyj ustawienia zabezpieczeń",
    fam_org_back_to_family: "Rodzina",
    fam_org_section_people: "Osoby",
    fam_org_section_controls: "Ustawienia",
    fam_org_meter_seats: "Miejsca",
    fam_org_meter_assigned: "Przydzielone miejsce",
    fam_org_unassigned_value: "{{size}} nieprzydzielone",
    fam_org_you_manage: "Zarządzasz tym planem",
    fam_org_you_are_member: "Jesteś członkiem tego planu",
    fam_org_leave_desc: "Usuń swoje konto z tego planu rodzinnego",
    fam_org_invite_title: "Zaproś kogoś",
    fam_org_row_members_desc: "Zapraszaj osoby i zarządzaj ich miejscem",
    fam_org_row_kids_desc: "Twórz adresy dla dzieci",
    fam_org_row_shared_desc:
      "Skrzynki, z których może korzystać kilku członków",
    fam_org_row_groups_desc: "Adresy dostarczające do kilku członków",
    fam_org_row_filters_desc: "Reguły obejmujące pocztę każdego członka",
    fam_org_row_domains_desc: "Własne domeny udostępnione członkom",
    fam_org_row_security_desc:
      "Wymagania dotyczące weryfikacji dwuetapowej i logowania",
    fam_org_row_retention_desc: "Jak długo przechowywana jest poczta rodziny",
    fam_org_row_activity_desc: "Ostatnie zmiany w planie rodzinnym",
    fam_org_n_members: "Członkowie: {{count}}",
    fam_org_n_members_one: "{{count}} członek",
    fam_org_n_members_other: "Członkowie: {{count}}",
    fam_org_n_invites: "Zaproszenia: {{count}}",
    fam_org_n_invites_one: "{{count}} zaproszenie",
    fam_org_n_invites_other: "Zaproszenia: {{count}}",
    fam_org_n_reserved: "Zarezerwowane adresy: {{count}}",
    fam_org_n_reserved_one: "{{count}} zarezerwowany adres",
    fam_org_n_reserved_other: "Zarezerwowane adresy: {{count}}",
    fam_org_assigned_of_total: "Przydzielono {{used}} z {{total}}",
    fam_org_stat_members: "Członkowie",
    fam_org_stat_storage_used: "Wykorzystana przestrzeń",
    fam_org_stat_unassigned: "Nieprzydzielone",
    fam_org_stat_seats_available: "{{count}} dostępne miejsca",
    fam_org_stat_seats_available_plural: "{{count}} miejsc dostępnych",
    fam_org_stat_pending: "{{count}} oczekujących",
    fam_org_stat_of_total: "z {{total}} łącznie",
    fam_org_preview_more: "+{{count}} więcej",
    fam_org_preview_owner: "Właściciel",
    fam_org_preview_manage: "Zarządzaj",
    fam_org_summary_security: "Bezpieczeństwo",
    fam_org_summary_checking: "Sprawdzanie zgodności...",
    fam_org_summary_all_2fa: "Wszyscy członkowie mają 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} ma 2FA",
    fam_org_seats_full_notice:
      "Wszystkie 2 miejsca zajęte. Przejdź na plan Rodzinny, aby pomieścić do 6 członków.",
    fam_org_upgrade: "Ulepsz",
    fam_org_manage_billing_plan: "Zarządzaj płatnościami i zmianami planu",
    fam_org_no_members_title: "Brak członków",
    fam_org_no_members_desc:
      "Zaproś kogoś do współdzielenia tego planu rodzinnego",
    fam_org_members_info_title: "Członkowie",
    fam_org_members_info_desc:
      "Wszyscy w Twoim planie rodzinnym. Każdy członek otrzymuje własne, oddzielne i zaszyfrowane konto. Jako właściciel możesz zapraszać osoby, ustawiać przydział przestrzeni dla każdego członka, przenosić własność lub usuwać członków.",
    fam_org_add_member: "Dodaj członka",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Najpierw unieważnij istniejący link",
    fam_org_storage_used_label: "{{size}} wykorzystano",
    fam_org_storage_remaining_label: "{{size}} pozostało",
    fam_org_invite_cancel: "Anuluj",
    fam_org_invite_allocated: "{{count}} GB przydzielone",
    fam_org_invite_sent_ago: "wysłano {{time}}",
    fam_org_wizard_welcome: "Witaj w planie rodzinnym",
    fam_org_wizard_setup_desc: "Kreator konfiguracji planu rodzinnego",
    fam_org_wizard_storage_summary:
      "{{storage}} współdzielonej przestrzeni - do {{count}} członków",
    fam_org_wizard_feat_members: "Członkowie",
    fam_org_wizard_feat_members_desc:
      "Zaproś do {{count}} osób, ustaw przestrzeń dla każdego członka",
    fam_org_wizard_feat_security: "Bezpieczeństwo",
    fam_org_wizard_feat_security_desc:
      "Wymagaj 2FA, ograniczaj sesje, blokuj przekazywanie",
    fam_org_wizard_feat_groups: "Grupy",
    fam_org_wizard_feat_groups_desc:
      "Kieruj e-maile do wielu członków jednocześnie",
    fam_org_wizard_feat_filters: "Filtry",
    fam_org_wizard_feat_filters_desc:
      "Reguły blokowania, archiwizacji i tagowania dla całej organizacji",
    fam_org_wizard_feat_domains: "Domeny",
    fam_org_wizard_feat_domains_desc:
      "Współdziel niestandardowe domeny między członkami",
    fam_org_wizard_feat_retention: "Przechowywanie",
    fam_org_wizard_feat_retention_desc:
      "Automatycznie usuwaj kosz, spam i starą pocztę",
    fam_org_wizard_not_now: "Nie teraz",
    fam_org_wizard_get_started: "Rozpocznij",
    fam_org_wizard_invite_title: "Zaproś pierwszego członka",
    fam_org_wizard_invite_desc: "Otrzymają e-mail z linkiem do dołączenia.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Przestrzeń dla tego członka",
    fam_org_wizard_pool_remaining: "{{count}} GB pozostało w puli",
    fam_org_wizard_back: "Wstecz",
    fam_org_wizard_skip: "Pomiń na razie",
    fam_org_wizard_send_invite: "Wyślij zaproszenie",
    fam_org_wizard_done_title_sent: "Zaproszenie wysłane. Poznaj swój plan.",
    fam_org_wizard_done_title: "Poznaj swój plan rodzinny",
    fam_org_wizard_done_desc_sent:
      "Zaproszenie wysłane do {{email}}. Mają 7 dni na akceptację.",
    fam_org_wizard_done_desc:
      "Oto wszystko, co możesz skonfigurować z kart powyżej.",
    fam_org_wizard_invite_sent_to: "Zaproszenie wysłane do {{email}}",
    fam_org_wizard_grid_security: "Bezpieczeństwo",
    fam_org_wizard_grid_security_desc:
      "Wymagaj 2FA i ustaw limity sesji dla wszystkich członków",
    fam_org_wizard_grid_groups: "Grupy",
    fam_org_wizard_grid_groups_desc:
      "Twórz współdzielone skrzynki, które kierują pocztę do wielu członków",
    fam_org_wizard_grid_filters: "Filtry",
    fam_org_wizard_grid_filters_desc:
      "Blokuj nadawców i stosuj reguły we wszystkich skrzynkach członków",
    fam_org_wizard_grid_domains: "Domeny",
    fam_org_wizard_grid_domains_desc:
      "Współdziel niestandardową domenę, aby członkowie mogli z niej wysyłać",
    fam_org_wizard_grid_retention: "Przechowywanie",
    fam_org_wizard_grid_retention_desc:
      "Ustaw harmonogramy automatycznego usuwania kosza, spamu i wysłanej poczty",
    fam_org_wizard_grid_activity: "Dziennik aktywności",
    fam_org_wizard_grid_activity_desc:
      "Zobacz każde działanie administratora: zaproszenia, usunięcia, zmiany zasad",
    fam_org_wizard_done: "Gotowe",
    fam_org_plan_upgraded: "Plan ulepszony",
    fam_org_invalid_email: "Wprowadź prawidłowy adres e-mail",
    fam_org_invalid_storage: "Wprowadź co najmniej 1 GB miejsca",
    fam_org_invite_revoked_toast: "Zaproszenie unieważnione",
    fam_org_member_removed_toast: "Członek usunięty",
    fam_org_admin_transferred_toast: "Uprawnienia administratora przeniesione",
    title: "Ustawienia",
    general: "Ogólne",
    account: "Konto",
    appearance: "Wygląd",
    security: "Bezpieczeństwo",
    security_description: "Preferencje prywatności i bezpieczeństwa",
    notifications: "Powiadomienia",
    notifications_denied_help:
      "Przeglądarka blokuje powiadomienia. Włącz je w ustawieniach witryny w przeglądarce.",
    preferences: "Preferencje",
    compose: "Redagowanie",
    templates: "Szablony",
    feedback: "Opinia",
    feedback_description: "Daj nam znać, jak możemy się poprawić",
    language: "Język",
    language_description: "Wybierz preferowany język",
    theme: "Motyw",
    theme_description: "Wybierz preferowany schemat kolorów",
    theme_light: "Jasny",
    theme_dark: "Ciemny",
    theme_system: "Systemowy",
    color_theme: "Motyw kolorystyczny",
    color_theme_description: "Wybierz gotową paletę kolorów dla aplikacji",
    color_theme_default: "Domyślny",
    color_theme_purple: "Fioletowy",
    color_theme_green: "Zielony",
    color_theme_rose: "Różowy",
    color_theme_orange: "Pomarańczowy",
    color_theme_teal: "Morski",
    color_theme_indigo: "Indygo",
    color_theme_amber: "Bursztynowy",
    color_theme_cyan: "Cyjan",
    color_theme_slate: "Łupkowy",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Limonkowy",
    color_theme_fuchsia: "Fuksja",
    custom_theme_title: "Motyw niestandardowy",
    fonts_title: "Czcionki",
    fonts_description:
      "Wybierz czcionki widoczne w aplikacji, w wiadomościach i podczas pisania",
    fill_all_icons: "Wypełnij wszystkie ikony",
    fill_all_icons_description: "Używaj wypełnionych ikon w całej aplikacji.",
    senders_title: "Nadawcy",
    addons_and_payments_title: "Dodatki i płatności",
    your_referrals_title: "Twoje polecenia",
    name_and_photo_title: "Imię i zdjęcie",
    reading_messages_title: "Czytanie wiadomości",
    export_contents_title: "Co zawiera eksport",
    custom_theme_description: "Stwórz własną paletę kolorów",
    custom_theme_colors_title: "Kolory motywu",
    custom_theme_color_label: "Kolor bazowy",
    language_format_title: "Język i format",
    custom_theme_active: "Obecnie zastosowany",
    custom_theme_inactive: "Wybierz kolor, aby zastosować własny motyw",
    custom_theme_role_accent: "Akcent",
    custom_theme_role_accent_hover: "Akcent (najechanie)",
    custom_theme_role_background: "Tło",
    custom_theme_role_background_secondary: "Tło (drugorzędne)",
    custom_theme_role_sidebar: "Pasek boczny",
    custom_theme_role_text: "Tekst",
    custom_theme_role_text_secondary: "Tekst (drugorzędny)",
    custom_theme_role_border: "Obramowanie",
    custom_theme_reset_role: "Przywróć automatyczny",
    custom_theme_reset_all: "Przywróć wszystko do automatycznego",
    font_choice_title: "Czcionka",
    font_choice_description: "Wybierz czcionkę używaną w całej aplikacji",
    font_option_default: "Domyślna Aster",
    font_option_system: "Czcionka systemowa",
    writing_font_title: "Czcionka pisania",
    writing_font_description:
      "Czcionka widoczna podczas pisania wiadomości. Nie zmienia tego, co widzą odbiorcy.",
    email_font_choice_title: "Czcionka wiadomości",
    email_font_choice_description:
      "Czcionka używana podczas czytania wiadomości",
    email_font_option_match_app: "Taka jak w aplikacji",
    email_address: "Adres e-mail",
    email_address_description: "Twój główny adres e-mail",
    display_name: "Nazwa wyświetlana",
    display_name_description: "Nazwa widoczna dla odbiorców",
    signature: "Podpis",
    signature_description: "Ustawienia podpisu e-mail",
    signature_disabled: "Wyłączony",
    signature_enabled: "Włączony",
    signature_custom: "Niestandardowy",
    custom_signature: "Niestandardowy podpis",
    time_zone: "Strefa czasowa",
    time_zone_description:
      "Strefa czasowa używana do wyświetlania godzin wiadomości na wszystkich Twoich urządzeniach",
    time_zone_auto: "Automatycznie (strefa urządzenia)",
    time_zone_search_placeholder: "Szukaj miasta lub regionu",
    time_zone_no_results: "Brak pasujących stref czasowych",
    time_zone_show_all: "Pokaż wszystkie strefy czasowe",
    date_format: "Format daty",
    date_format_description: "Sposób wyświetlania dat",
    calendar_invitations: "Zaproszenia do kalendarza",
    calendar_invitations_description:
      "Wybierz, kiedy zaproszenie jest dodawane do kalendarza",
    calendar_invitations_when_responding: "Gdy odpowiesz",
    calendar_invitations_on_open: "Gdy otworzysz zaproszenie",
    week_starts_on: "Pierwszy dzień tygodnia",
    week_starts_on_description:
      "Wybierz dzień, od którego zaczyna się tydzień w selektorach dat i w Aster Calendar",
    density: "Gęstość",
    density_description: "Dostosuj odstępy między elementami",
    density_comfortable: "Wygodna",
    density_compact: "Zwarta",
    auto_save_drafts: "Automatyczne zapisywanie szkiców",
    auto_save_drafts_description:
      "Automatycznie zapisuj szkice podczas pisania",
    desktop_notifications: "Powiadomienia na pulpicie",
    desktop_notifications_description:
      "Otrzymuj powiadomienia o nowych e-mailach",
    email_notifications: "Powiadomienia e-mail",
    email_notifications_description: "Otrzymuj podsumowania e-mail",
    sound: "Dźwięk",
    sound_description: "Odtwarzaj dźwięk przy nowych e-mailach",
    two_factor_auth: "Uwierzytelnianie dwuskładnikowe",
    two_factor_auth_description: "Dodaj dodatkową warstwę zabezpieczeń",
    encryption_keys: "Klucze szyfrowania",
    encryption_keys_description:
      "Twoje klucze szyfrowania są bezpiecznie przechowywane w pamięci",
    end_to_end_encryption: "Szyfrowanie end-to-end",
    always_on: "Zawsze włączone",
    your_encryption_key: "Twój klucz OpenPGP",
    key_fingerprint: "Kod weryfikacyjny",
    external_key_title: "Twój własny klucz OpenPGP",
    external_key_description:
      "Zaimportuj klucz, którego używasz już w innych aplikacjach. Aster Mail używa go do odczytywania poczty zaszyfrowanej tym kluczem, a gdy go opublikujesz, osoby spoza Aster mogą go znaleźć.",
    external_key_none: "Nie zaimportowano żadnego klucza.",
    external_key_import: "Importuj klucz",
    external_key_import_title: "Zaimportuj swój klucz OpenPGP",
    external_key_import_description:
      "Wybierz plik z kluczem prywatnym. Aster Mail szyfruje klucz kluczami Twojego konta, zanim opuści to urządzenie.",
    external_key_file_label: "Plik klucza",
    external_key_choose_file: "Wybierz plik",
    external_key_passphrase_label: "Hasło klucza",
    external_key_passphrase_hint:
      "Jeśli Twój klucz ma hasło, wpisz je tutaj. Aster Mail go nie przechowuje.",
    external_key_check: "Dalej",
    external_key_review_title: "Sprawdź swój klucz",
    external_key_review_description:
      "Sprawdź te dane przed zaimportowaniem klucza.",
    external_key_algorithm: "Algorytm",
    external_key_expiry: "Wygasa",
    external_key_never_expires: "Nigdy nie wygasa",
    external_key_expires_on: "Wygasa {{date}}",
    external_key_expires_soon:
      "Ten klucz wygasa {{date}}. Aby nadal otrzymywać zaszyfrowaną pocztę, przedłuż jego ważność w aplikacji, w której go utworzono, a następnie zastąp go tutaj.",
    external_key_expires_soon_short: "Wkrótce wygasa",
    external_key_warning_rsa_2048:
      "Ten klucz używa RSA 2048 bitów, co jest poniżej obecnych zaleceń. Rozważ utworzenie silniejszego klucza.",
    external_key_changes_title:
      "Aster Mail wprowadza w kluczu następujące zmiany:",
    external_key_change_preferences:
      "Aktualizuje preferencje algorytmów, aby nadawcy używali silnego szyfrowania.",
    external_key_change_user_id: "Dodaje {{address}} do klucza.",
    external_key_change_attributes: "Usuwa zdjęcia dołączone do klucza.",
    external_key_change_certifications: "Usuwa podpisy innych osób.",
    external_key_change_user_ids_removed:
      "Usuwa wygasłe lub unieważnione tożsamości.",
    external_key_change_subkeys_removed: "Usuwa nieprawidłowe podklucze.",
    external_key_replace_warning:
      "Zastąpienie klucza usuwa obecny klucz. Poczty zaszyfrowanej starym kluczem nie da się odczytać na żadnym urządzeniu.",
    external_key_imported: "Zaimportowano klucz",
    external_key_your_key: "Zaimportowany klucz",
    external_key_published: "Opublikowany",
    external_key_not_published: "Nieopublikowany",
    external_key_publish_label: "Publikuj dla nadawców zewnętrznych",
    external_key_publish_description:
      "Osoby spoza Aster, które wyszukują {{address}}, znajdują ten klucz i używają go do szyfrowania wysyłanej do Ciebie poczty.",
    external_key_stop_publishing: "Zatrzymaj publikowanie",
    external_key_published_toast: "Klucz opublikowany",
    external_key_unpublished_toast: "Klucz nie jest już opublikowany",
    external_key_replace: "Zastąp klucz",
    external_key_delete: "Usuń klucz",
    external_key_delete_title: "Usunąć zaimportowany klucz?",
    external_key_delete_message:
      "Poczty, którą nadawcy zewnętrzni zaszyfrowali tym kluczem, nie da się odczytać na żadnym urządzeniu. Tej operacji nie można cofnąć.",
    external_key_deleted_toast: "Klucz usunięty",
    external_key_devices_not_ready:
      "Niektóre z Twoich urządzeń nie mogą jeszcze używać tego klucza. Zaktualizuj Aster Mail na tych urządzeniach i spróbuj ponownie.",
    external_key_device_row: "{{platform}}, ostatnia aktywność {{date}}",
    external_key_needs_reimport:
      "Aster Mail nie może otworzyć zaimportowanego klucza na tym urządzeniu. Aby nadal czytać pocztę zaszyfrowaną tym kluczem, zaimportuj go ponownie.",
    external_key_needs_upgrade:
      "Aby zaimportować własny klucz, najpierw zmień hasło. Zmiana hasła przenosi konto na format klucza wymagany przez tę funkcję.",
    external_key_open_password_settings: "Otwórz ustawienia hasła",
    external_key_export_public: "Eksportuj klucz publiczny",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Aplikacja na komputer",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Inne urządzenie",
    external_key_uid_mismatch:
      "Ten klucz nie zawiera adresu {{address}}, więc nie jest opublikowany. Aby go opublikować, dodaj identyfikator użytkownika z tym adresem w aplikacji, w której utworzono klucz, a następnie zaimportuj klucz ponownie.",
    external_key_error_unreadable:
      "Aster Mail nie może odczytać tego pliku. Wybierz plik zawierający prywatny klucz OpenPGP.",
    external_key_error_read_file:
      "Aster Mail nie może otworzyć tego pliku. Spróbuj ponownie.",
    external_key_error_not_private:
      "Ten plik zawiera klucz publiczny. Wybierz plik z kluczem prywatnym.",
    external_key_error_unsupported_version:
      "Aster Mail nie obsługuje tej wersji klucza. Użyj klucza w wersji 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail obsługuje klucze RSA i Curve25519. Ten klucz używa innego algorytmu.",
    external_key_error_weak_rsa:
      "Ten klucz RSA ma mniej niż 2048 bitów. Użyj silniejszego klucza.",
    external_key_error_stub_key:
      "Ten klucz nie zawiera wszystkich części prywatnych. Jeśli przechowujesz go na karcie inteligentnej, wyeksportuj pełną kopię.",
    external_key_error_passphrase_required:
      "Ten klucz ma hasło. Wpisz je, aby kontynuować.",
    external_key_error_wrong_passphrase: "Hasło jest nieprawidłowe.",
    external_key_error_expired:
      "Ten klucz wygasł. Przedłuż jego ważność w aplikacji, w której go utworzono, a następnie zaimportuj go ponownie.",
    external_key_error_revoked:
      "Ten klucz jest unieważniony, więc nie można go zaimportować.",
    external_key_revocation_saved:
      "Unieważnienie zapisane. Twój klucz nie jest już publikowany.",
    external_key_error_invalid_signature:
      "Ten klucz ma nieprawidłowy podpis własny.",
    external_key_error_weak_signature:
      "Ten klucz jest podpisany słabym algorytmem skrótu. Podpisz go ponownie przy użyciu SHA-256 lub silniejszego.",
    external_key_error_no_encryption_subkey:
      "Ten klucz nie ma podklucza, który może szyfrować pocztę.",
    external_key_error_fingerprint_changed:
      "Aster Mail nie może przygotować tego klucza bez zmiany jego odcisku. Spróbuj innego klucza.",
    external_key_error_exists:
      "Masz już zaimportowany klucz. Aby użyć innego, zastąp go.",
    external_key_error_generic: "Coś poszło nie tak. Spróbuj ponownie.",
    key_publish_step_up_title: "Potwierdź hasło",
    key_publish_step_up_renewal_description:
      "Twój klucz szyfrowania został odnowiony. Aby opublikować nowy klucz i umożliwić innym wysyłanie Ci zaszyfrowanej poczty, wpisz hasło.",
    key_publish_step_up_external_description:
      "Aby opublikować klucz i umożliwić innym jego znalezienie, wpisz hasło.",
    key_publish_step_up_repair_description:
      "Aby zaktualizować klucz tożsamości konta i dokończyć odświeżanie kluczy, wpisz hasło.",
    protection_change_step_up_description:
      "Aby wprowadzić tę zmianę, potwierdź hasło.",
    key_publish_step_up_confirm: "Opublikuj klucz",
    external_key_error_step_up:
      "Aby opublikować klucz, potwierdź hasło i spróbuj ponownie.",
    external_key_error_file_too_large:
      "Ten plik jest większy niż 1 MB. Wybierz plik, który zawiera tylko Twój klucz.",
    external_key_error_rsa_too_large:
      "Ten klucz RSA jest dłuższy niż 4096 bitów. Aster Mail obsługuje klucze RSA o długości do 4096 bitów.",
    external_key_error_invalid_key_material:
      "Prywatna część tego klucza nie pasuje do części publicznej, więc plik może być uszkodzony. Wyeksportuj nową kopię klucza i spróbuj ponownie.",
    external_key_error_no_user_id:
      "Ten klucz nie ma prawidłowego identyfikatora użytkownika. Dodaj go w aplikacji, w której utworzono klucz, a następnie zaimportuj klucz ponownie.",
    external_key_error_aster_key:
      "Ten klucz został utworzony przez Aster Mail dla Twojego konta. Zaimportuj klucz utworzony w innej aplikacji.",
    external_key_error_bad_challenge:
      "Żądanie weryfikacji wygasło. Spróbuj ponownie.",
    external_key_error_bad_signature:
      "Aster Mail nie może potwierdzić, że ten klucz należy do Ciebie. Sprawdź, czy wybrano właściwy plik klucza, a następnie spróbuj ponownie.",
    external_key_error_not_available:
      "Importowanie własnego klucza nie jest dostępne dla Twojego konta.",
    external_key_error_account_changed:
      "Konto zostało przełączone podczas zapisywania klucza. Wróć do konta, którego chcesz używać, a następnie spróbuj ponownie.",
    external_key_error_key_changed:
      "Zaimportowany klucz został zmieniony na innym urządzeniu. Zamknij to okno i spróbuj ponownie.",
    external_key_error_stop_publishing:
      "Aster Mail nie może zatrzymać publikowania Twojego klucza. Spróbuj ponownie.",
    external_key_revocation_confirm_title: "Zapisać unieważniony klucz?",
    external_key_revocation_confirm_message:
      "Ten plik unieważnia zaimportowany klucz. Po zapisaniu Aster Mail przestaje publikować klucz i nikt nie może go użyć do szyfrowania nowych wiadomości do Ciebie. Nadal możesz czytać wiadomości, które już otrzymano.",
    external_key_revocation_confirm: "Zapisz unieważnienie",
    external_key_loading: "Wczytywanie ustawień klucza",
    external_key_expired_short: "Wygasł",
    info_fingerprint_title: "Czym jest ten kod?",
    info_fingerprint_description:
      "Krótki kod utworzony na podstawie Twojego klucza szyfrującego. Jeśli osoba, z którą korespondujesz, porówna ten kod ze swoim i się zgadza, oboje możecie mieć pewność, że Wasze wiadomości są prywatne i nie zostały zmienione.",
    info_active_key_title: "Aktywny klucz",
    info_active_key_description:
      "Aster używa tego klucza do szyfrowania i podpisywania poczty. Poprzednie klucze pozostają zapisane, więc nadal możesz czytać starsze wiadomości.",
    copy_fingerprint: "Kopiuj kod weryfikacyjny",
    copy_public_key: "Kopiuj klucz publiczny",
    view_public_key: "Pokaż klucz publiczny",
    failed_download_codes:
      "Nie udało się pobrać kodów odzyskiwania. Spróbuj ponownie.",
    export_keys: "Eksportuj klucze i kody odzyskiwania",
    recovery_codes: "Kody odzyskiwania",
    changes_saved_automatically: "Zmiany są zapisywane automatycznie",
    reset: "Resetuj",
    behavior: "Zachowanie",
    behavior_description: "Dostosuj sposób działania aplikacji",
    developer: "Deweloper",
    developer_description: "Narzędzia deweloperskie i informacje debugowania",
    updates: "Aktualizacje",
    updates_description:
      "Sprawdź aktualizacje aplikacji i skonfiguruj automatyczne aktualizacje",
    updates_check_now: "Sprawdź aktualizacje",
    updates_checking: "Sprawdzanie aktualizacji...",
    updates_up_to_date: "Masz najnowszą wersję",
    updates_check_failed:
      "Nie udało się sprawdzić aktualizacji. Spróbuj ponownie za chwilę.",
    updates_install_failed:
      "Nie udało się zainstalować aktualizacji. Spróbuj ponownie lub pobierz najnowszą wersję ze strony astermail.org/download.",
    updates_available: "Dostępna aktualizacja: {{version}}",
    updates_current_version: "Bieżąca wersja: {{version}}",
    updates_install_and_restart: "Zainstaluj i uruchom ponownie",
    updates_installing: "Pobieranie aktualizacji... {{percent}}%",
    updates_downloading: "Pobieranie aktualizacji...",
    updates_last_checked: "Ostatnie sprawdzenie: {{when}}",
    updates_never_checked: "Nigdy nie sprawdzano",
    updates_auto_label: "Automatycznie sprawdzaj aktualizacje",
    updates_auto_description:
      "Aster Mail szuka nowych wersji i informuje Cię, gdy któraś jest gotowa do instalacji.",
    updates_release_notes: "Informacje o wydaniu",
    updates_banner_title: "Aster Mail {{version}} jest dostępny",
    updates_banner_action: "Zainstaluj teraz",
    updates_unsupported:
      "Aktualizacjami zarządza system operacyjny lub przeglądarka",
    updates_dismiss: "Później",
    updates_card_preparing: "Przygotowywanie aktualizacji",
    updates_card_preparing_detail: "Rozpoczynanie pobierania",
    updates_card_downloading: "Pobieranie Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} z {{total}}",
    updates_card_installing: "Instalowanie aktualizacji",
    updates_card_installing_detail:
      "Aster Mail za chwilę uruchomi się ponownie.",
    updates_card_failed: "Nie udało się zainstalować aktualizacji",
    updates_card_failed_detail: "Sprawdź połączenie i spróbuj ponownie.",
    updates_card_available_detail:
      "Aster Mail uruchomi się ponownie, aby dokończyć instalację.",
    updates_time_left_moment: "Prawie gotowe",
    updates_time_left_seconds: "Pozostało około {{seconds}} s",
    updates_time_left_minutes: "Pozostało około {{minutes}} min",
    updates_try_again: "Spróbuj ponownie",
    updates_whats_new: "Co nowego",
    billing: "Rozliczenia",
    billing_description: "Zarządzaj subskrypcją i metodami płatności",
    undo_send: "Cofnij wysyłanie",
    undo_send_description:
      "Ustaw opóźnienie przed wysłaniem e-maila, aby móc cofnąć wysyłanie",
    blocked: "Zablokowani",
    blocked_description: "Zarządzaj zablokowanymi nadawcami",
    accessibility: "Dostępność",
    encryption: "Szyfrowanie",
    privacy_and_security: "Prywatność i bezpieczeństwo",
    addresses: "Aliasy i domeny",
    reading_page: "Czytanie",
    writing_page: "Pisanie",
    nav_mail: "Poczta",
    nav_app: "Aplikacja",
    conversations: "Konwersacje",
    message_list: "Lista wiadomości",
    reactions: "Reakcje",
    spam_and_blocking: "Spam i blokowanie",
    spam_and_trash: "Spam i kosz",
    keep_reading_pane_open: "Pozostaw okienko odczytu otwarte",
    keep_reading_pane_open_description:
      "Pokazuj okienko odczytu, gdy nie wybrano żadnej wiadomości.",
    organize_mail: "Porządkowanie poczty",
    plan_and_storage: "Plan i miejsce",
    import_and_export: "Import i eksport",
    hint_security: "Hasło, logowanie i urządzenia",
    hint_addresses: "Dodatkowe adresy e-mail dla Twojego konta",
    hint_plan: "Zmiana planu, płatności i miejsce na dane",
    hint_reading: "Lista wiadomości, konwersacje i gesty przesunięcia",
    hint_writing: "Podpis, szablony i cofanie wysłania",
    hint_organize: "Reguły, przekazywanie i autoodpowiedź",
    hint_spam: "Spam i zablokowani nadawcy",
    hint_import_and_export: "Przenieś pocztę tutaj lub zapisz kopię",
    hint_notifications: "Alerty i dźwięki",
    hint_appearance: "Motyw, język i rozmiar tekstu",
    hint_help: "Kontakt z pomocą i informacje o aplikacji",
    more_options: "Więcej opcji",
    more_options_hint: "Ustawienia, które rzadko trzeba zmieniać",
    your_devices: "Twoje urządzenia",
    plan_tab: "Plan",
    aliases_and_domains: "Aliasy i domeny",
    ghost_aliases: "Aliasy Ghost",
    snooze: "Odkładanie",
    mail_management: "Zarządzanie pocztą",
    change_appearance: "Zmień wygląd Aster",
    security_settings: "Ustawienia bezpieczeństwa",
    login_alerts_sessions_title: "Alerty logowania i sesje",
    manage_security_description:
      "Zarządzaj bezpieczeństwem konta i preferencjami uwierzytelniania",
    session_timeout: "Limit czasu sesji",
    session_timeout_disabled: "Limit czasu sesji jest wyłączony",
    timeout_duration: "Czas trwania limitu",
    timeout_logout_description:
      "Po tym okresie nieaktywności nastąpi wylogowanie i konieczne będzie ponowne zalogowanie.",
    login_alerts: "Alerty logowania",
    login_alerts_description:
      "Otrzymuj powiadomienia o nowych logowaniach na Twoje konto",
    recent_sign_ins: "Ostatnie logowania",
    no_sign_in_history: "Brak historii logowania",
    external_link_warnings: "Ostrzeżenia o linkach zewnętrznych",
    unsubscribe_confirm: "Potwierdzanie rezygnacji z subskrypcji",
    unsubscribe_confirm_enabled:
      "Pytaj przed otwarciem strony rezygnacji z subskrypcji nadawcy",
    unsubscribe_confirm_disabled:
      "Strony rezygnacji z subskrypcji otwierają się bez potwierdzenia",
    external_link_warning_enabled:
      "Pokaż ostrzeżenie przed otwarciem linków zewnętrznych w e-mailach",
    external_link_warning_disabled:
      "Linki otwierają się bezpośrednio bez potwierdzenia",
    ipfs_attachment_storage: "Przechowywanie załączników IPFS",
    ipfs_enabled_description:
      "Załączniki są przechowywane w prywatnym magazynie IPFS Aster",
    ipfs_disabled_description:
      "Przechowuj załączniki w prywatnym magazynie IPFS Aster",
    forward_secrecy: "Tajemnica przekazywania",
    forward_secrecy_disable_title: "Wyłączyć utajnianie z wyprzedzeniem?",
    forward_secrecy_disable_message:
      "Nowe wiadomości przestają używać rotacyjnych kluczy, więc klucz ujawniony później może odszyfrować więcej Twojej poczty. Możesz włączyć tę funkcję ponownie w dowolnym momencie.",
    login_alerts_disable_title: "Wyłączyć alerty logowania?",
    login_alerts_disable_message:
      "Przestajesz otrzymywać wiadomość e-mail, gdy nowe urządzenie loguje się do Twojego konta.",
    turn_off_action: "Wyłącz",
    forward_secrecy_enabled_description: "Klucze rotują {{frequency}}",
    forward_secrecy_disabled_description:
      "Automatycznie rotuj klucze szyfrowania dla zwiększonego bezpieczeństwa",
    forward_secrecy_setup_failed:
      "Nie udało się włączyć utajniania z wyprzedzeniem. Sprawdź połączenie i spróbuj ponownie.",
    current_key_status: "Aktualny status klucza",
    age: "Wiek",
    fingerprint: "Odcisk",
    pgp_key_checking: "Sprawdzanie klucza PGP...",
    pgp_key_found: "Znaleziono klucz PGP",
    pgp_key_not_found: "Brak zapisanego klucza PGP",
    pgp_key_discovered_via: "Znaleziono przez {source}",
    key_rotation_interval: "Interwał rotacji kluczy",
    key_history_limit: "Limit historii kluczy",
    key_history_description:
      "Stare klucze są przechowywane do odszyfrowywania starszych e-maili. Ustaw na nieograniczony dla pełnej historii.",
    rotate_keys_now: "Zrotuj klucze teraz",
    rotate_keys_description:
      "Ręcznie zrotuj klucze szyfrowania. Starsze e-maile pozostaną czytelne.",
    rotate_keys_button: "Zmień",
    password: "Hasło",
    change_password: "Zmień hasło",
    change_password_description: "Zmień hasło do konta",
    password_last_updated: "Ostatnia aktualizacja {{date}}.",
    current_password: "Aktualne hasło",
    new_password: "Nowe hasło",
    confirm_new_password: "Potwierdź nowe hasło",
    enter_current_password: "Wprowadź aktualne hasło",
    enter_new_password: "Wprowadź nowe hasło",
    confirm_new_password_placeholder: "Potwierdź nowe hasło",
    passwords_do_not_match: "Hasła nie są zgodne",
    password_min_length: "Hasło musi mieć co najmniej 8 znaków",
    password_max_length: "Hasło musi mieć mniej niż 128 znaków",
    user_not_found: "Nie znaleziono użytkownika",
    session_expired_sign_in: "Sesja wygasła. Zaloguj się ponownie.",
    current_password_incorrect: "Aktualne hasło jest nieprawidłowe",
    failed_change_password: "Nie udało się zmienić hasła. Spróbuj ponownie.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Subskrybent {{plan}}",
    plan_badge_thanks: "Dziękujemy za subskrypcję {{plan}}.",
    alias_reencrypt_failed:
      "Nie udało się bezpiecznie ponownie zaszyfrować jednego z aliasów, więc hasło nie zostało zmienione. Usuń problematyczny alias i spróbuj ponownie lub skontaktuj się z pomocą techniczną.",
    contact_reencrypt_failed:
      "Nie udało się bezpiecznie ponownie zaszyfrować jednego z kontaktów, więc hasło nie zostało zmienione. Usuń problematyczny kontakt i spróbuj ponownie lub skontaktuj się z pomocą techniczną.",
    password_change_client_upgrade_required:
      "Ta wersja Aster Mail nie może zmienić Twojego hasła. Zaktualizuj do najnowszej wersji, a następnie spróbuj ponownie.",
    password_change_reencryption_incomplete:
      "Część Twoich aliasów nie została w pełni ponownie zaszyfrowana, więc Twoje hasło nie zostało zmienione. Spróbuj ponownie, a jeśli problem się powtarza, skontaktuj się z pomocą techniczną.",
    password_change_fingerprint_mismatch:
      "Ta sesja rozpoczęła się w innej sieci lub przeglądarce, więc Aster Mail nie zmienił Twojego hasła. Aby je zmienić, wyloguj się, zaloguj ponownie i spróbuj jeszcze raz.",
    password_change_identity_continuity_required:
      "Aster Mail nie zmienił Twojego hasła, ponieważ zmiana usunęłaby klucze szyfrowania potrzebne Twoim starszym wiadomościom. Aby spróbować ponownie, wyloguj się, zaloguj ponownie i zmień hasło.",
    password_change_data_not_carried:
      "Aster Mail nie zmienił hasła, ponieważ nie udało się przenieść części Twoich zaszyfrowanych danych. Nic nie zostało utracone. Aby spróbować ponownie, wyloguj się, zaloguj ponownie i zmień hasło.",
    password_change_vault_changed:
      "Twoje klucze szyfrowania zmieniły się na innym urządzeniu podczas zmiany hasła, więc Aster Mail nie zmienił hasła. Spróbuj ponownie.",
    password_change_code_hint:
      "Opcjonalnie. Na zatwierdzonym urządzeniu Guard kod z aplikacji uwierzytelniającej od razu wprowadza zmianę zamiast ją wstrzymywać.",
    password_change_vault_out_of_date:
      "Twoje hasło zostało zmienione na innym urządzeniu, więc ta sesja jest nieaktualna. Aby zmienić hasło, wyloguj się i zaloguj ponownie, używając obecnego hasła.",
    update_password: "Zaktualizuj hasło",
    updating: "Aktualizowanie...",
    password_change_encrypted_data_warning:
      "Twoje etykiety, podpisy i szablony są ponownie szyfrowane przy zmianie hasła. Jeśli połączenie zostanie przerwane w trakcie, tych danych nie będzie można odzyskać.",
    password_change_background_reencrypt_failed:
      "Twoje hasło zostało zmienione, ale część wysłanych wiadomości i ustawień nie została ponownie zaszyfrowana. Skontaktuj się z pomocą techniczną, jeśli coś wygląda na nieczytelne.",
    previous_password: "Poprzednie hasło",
    password_change_sent_mail_locked:
      "Hasło zostało zmienione. Wysłane e-maile ({{count}}) były zaszyfrowane wcześniejszym hasłem i nie zostały zaktualizowane. Aby je odblokować, wybierz Odzyskaj dane na banerze u góry skrzynki odbiorczej.",
    password_changed_signing_out: "Hasło zmienione. Wylogowywanie...",
    password_changed_success: "Zmieniono hasło",
    session_security: "Bezpieczeństwo sesji",
    browsers_and_devices: "Przeglądarki i urządzenia",
    session_privacy_description:
      "Ze względu na Twoją prywatność nie śledzimy szczegółów sesji ani informacji o urządzeniu",
    sign_out_everywhere: "Wyloguj się wszędzie",
    signing_out: "Wylogowywanie...",
    sign_out_description:
      "Spowoduje to wylogowanie ze wszystkich innych urządzeń i przeglądarek",
    sign_out_everywhere_confirm:
      "Wylogować się ze wszystkich innych miejsc? Spowoduje to zakończenie wszystkich innych aktywnych sesji.",
    sign_out_everywhere_success: "Wylogowano z {{count}} innej sesji (sesji)",
    failed_sign_out: "Nie udało się wylogować innych sesji. Spróbuj ponownie.",
    active_now: "Aktywna teraz",
    minutes_ago: "{{count}} minut temu",
    minutes_ago_one: "{{count}} minutę temu",
    minutes_ago_few: "{{count}} minuty temu",
    hours_ago: "{{count}} godzin temu",
    hours_ago_one: "{{count}} godzinę temu",
    hours_ago_few: "{{count}} godziny temu",
    days_ago: "{{count}} dni temu",
    days_ago_one: "{{count}} dzień temu",
    this_device: "To urządzenie",
    signed_in_date: "Zalogowano {{date}}",
    sign_out: "Wyloguj",
    sign_out_all_other: "Wyloguj wszystkie inne sesje",
    sign_out_device_confirm:
      "Wylogować {{device}}? Ponowne zalogowanie będzie wymagać Twojego hasła.",
    sign_out_session_confirm: "Wylogować tę sesję?",
    no_active_sessions: "Nie znaleziono aktywnych sesji",
    failed_load_sessions: "Nie udało się załadować sesji. Spróbuj ponownie.",
    failed_load_security_status:
      "Nie udało się wczytać ustawień zabezpieczeń. Spróbuj ponownie.",
    load_more_sessions: "Załaduj {{count}} więcej sesji",
    load_more_sessions_one: "Załaduj jeszcze {{count}} sesję",
    two_fa_enabled: "Włączone ({{count}} kodów zapasowych pozostało)",
    two_fa_enabled_one: "Włączone ({{count}} kod zapasowy pozostał)",
    two_fa_enabled_few: "Włączone ({{count}} kody zapasowe pozostały)",
    two_fa_add_security: "Dodaj dodatkową warstwę zabezpieczeń z 2FA",
    basics_section_title: "Hasło i weryfikacja dwuetapowa",
    two_step_verification: "Weryfikacja dwuetapowa",
    two_step_verification_description:
      "Zalecamy wymaganie kodu weryfikacyjnego oprócz hasła.",
    authenticator_app: "Aplikacja uwierzytelniająca 2FA",
    enable_2fa: "Włącz 2FA",
    setup_2fa: "Skonfiguruj",
    notifications_configure:
      "Skonfiguruj, jak i kiedy otrzymujesz powiadomienia",
    notifications_enabled: "Powiadomienia włączone",
    notifications_blocked: "Powiadomienia zablokowane",
    notifications_not_supported: "Nieobsługiwane",
    permission_required: "Wymagane pozwolenie",
    notifications_enabled_description:
      "Będziesz otrzymywać powiadomienia na pulpicie o nowych e-mailach",
    notifications_blocked_description:
      "Włącz powiadomienia w ustawieniach przeglądarki",
    notifications_unsupported_description:
      "Twoja przeglądarka nie obsługuje powiadomień",
    permission_required_description:
      "Udziel pozwolenia na otrzymywanie powiadomień",
    channels: "Kanały",
    desktop: "Pulpit",
    show_desktop_notifications: "Pokaż powiadomienia na pulpicie",
    blocked_by_browser: "Zablokowane przez przeglądarkę",
    blocked_by_os: "Włącz je w ustawieniach powiadomień systemu",
    open_system_notification_settings: "Otwórz Ustawienia",
    sound_new_notifications: "Odtwarzaj dźwięk dla nowych powiadomień",
    badge_count_setting: "Plakietka nieprzeczytanych",
    badge_count_setting_description:
      "Pokaż liczbę nieprzeczytanych na ikonie aplikacji",
    push: "Powiadomienia push",
    push_subscribe_failed:
      "Powiadomienia są włączone, ale nie udało się skonfigurować dostarczania w tle. Powiadomienia otrzymujesz tylko wtedy, gdy Aster Mail jest otwarty.",
    push_notifications_description:
      "Otrzymuj powiadomienia push na urządzeniu mobilnym",
    events: "Zdarzenia",
    new_emails: "Nowe e-maile",
    new_email_description: "Gdy otrzymasz nowy e-mail",
    replies: "Odpowiedzi",
    replies_description: "Gdy ktoś odpowie na Twój e-mail",
    toast_position: "Pozycja powiadomień",
    toast_position_description: "Gdzie na ekranie pojawiają się powiadomienia",
    toast_position_top: "Góra",
    toast_position_top_right: "Prawy górny róg",
    toast_position_middle: "Na środku",
    toast_position_bottom_right: "Prawy dolny róg",
    toast_position_top_left: "Lewy górny róg",
    toast_position_bottom_left: "Lewy dolny róg",
    toast_duration: "Czas wyświetlania powiadomień",
    toast_duration_description: "Jak długo powiadomienia pozostają na ekranie",
    toast_duration_default: "Domyślny (2 s)",
    toast_duration_long: "Długi (5 s)",
    toast_duration_longer: "Dłuższy (10 s)",
    toast_duration_longest: "Najdłuższy (20 s)",
    notification_content: "Treść powiadomienia",
    notification_content_description:
      "Wybierz, co ujawniają powiadomienia o nowych e-mailach",
    notification_content_full: "Nadawca i temat",
    notification_content_sender: "Tylko nadawca",
    notification_content_hidden: "Bez nadawcy i tematu",
    send_test_notification: "Wyślij powiadomienie testowe",
    test_notification_blocked:
      "Włącz powiadomienia na pulpicie, aby je przetestować.",
    quiet_hours: "Godziny ciszy",
    enable_quiet_hours: "Włącz godziny ciszy",
    mute_notifications_description:
      "Wycisz powiadomienia w określonych godzinach",
    from: "Od",
    to: "Do",
    behavior_shortcuts: "Zachowanie i skróty",
    mark_as_read: "Oznacz jako przeczytane",
    mark_as_read_description: "Kiedy oznaczać e-maile jako przeczytane",
    emails_per_page: "Wiadomości na stronę",
    emails_per_page_description:
      "Liczba wiadomości wyświetlanych na stronie w Odebranych, Archiwum i innych folderach",
    continuous_scrolling: "Ciągłe przewijanie",
    continuous_scrolling_description:
      "Wczytuje kolejne wiadomości podczas przewijania zamiast pokazywać je na stronach",
    immediately: "Natychmiast",
    after_1_second: "Po 1 sekundzie",
    after_3_seconds: "Po 3 sekundach",
    never_manual: "Nigdy (tylko ręcznie)",
    auto_advance: "Po archiwizacji lub usunięciu",
    reactions_enabled: "Reakcje",
    reactions_enabled_description:
      "Pozwala reagować na wiadomości emoji i widzieć reakcje innych",
    auto_advance_description:
      "Która wiadomość otworzy się po zarchiwizowaniu lub usunięciu czytanej",
    auto_advance_next: "Przejdź do następnej wiadomości",
    auto_advance_previous: "Przejdź do poprzedniej wiadomości",
    auto_advance_back: "Wróć do listy wiadomości",
    reading_pane_position: "Pozycja panelu odczytu",
    reading_pane_description: "Gdzie wyświetlać podgląd e-maila",
    right_side: "Po prawej stronie",
    bottom: "Na dole",
    hidden_click_to_open: "Ukryty (kliknij, aby otworzyć)",
    default_reply: "Domyślna odpowiedź",
    default_reply_description: "Domyślna akcja przy odpowiadaniu na e-maile",
    reply_to_sender: "Odpowiedz nadawcy",
    reply_to_all: "Odpowiedz wszystkim",
    force_dark_mode_emails: "Wymuś tryb ciemny dla e-maili",
    force_dark_mode_emails_description:
      "Renderuj treść e-maili w trybie ciemnym, gdy Aster używa ciemnego motywu, nadpisując oryginalny styl",
    translation: "Tłumaczenie",
    translate_incoming: "Tłumacz przychodzącą pocztę",
    translate_incoming_description:
      "Tłumacz wiadomości w innych językach na swoim urządzeniu.",
    translate_incoming_info:
      "Tłumaczenie odbywa się w całości na Twoim urządzeniu przy użyciu samodzielnie hostowanych modeli. Nic, co czytasz, nie jest nigdy wysyłane do usługi tłumaczeniowej.",
    translate_off: "Wyłączone",
    translate_ask: "Pytaj za każdym razem",
    translate_always: "Zawsze tłumacz",
    translate_my_languages: "Języki, które czytasz",
    translate_my_languages_description:
      "Języki, które już znasz. W trybie „Pytaj za każdym razem” Aster nie zaproponuje ich tłumaczenia. Aby język pozostał nietknięty także w trybie „Zawsze tłumacz”, dodaj go do „Nigdy nie tłumacz”.",
    translate_never_languages: "Nigdy nie tłumacz",
    translate_never_languages_description:
      "Nigdy nie tłumacz poczty w tych językach, w żadnym trybie.",
    translate_add_language: "Dodaj język",
    translate_auto_detected: "Wykryto automatycznie na Twoim urządzeniu",
    translate_confirm_title: "Włączyć tłumaczenie?",
    translate_confirm_description:
      "Aster tłumaczy pocztę na Twoim urządzeniu, więc nic, co czytasz, nie jest wysyłane do usługi tłumaczeniowej. Przy pierwszym tłumaczeniu z danego języka Aster pobiera pakiet językowy o rozmiarze od 20 do 55 MB i zachowuje go na tym urządzeniu. Pakiety możesz usunąć w dowolnej chwili.",
    translate_confirm_enable: "Włącz",
    translation_packs: "Pobrane pakiety językowe",
    translation_packs_description:
      "Pakiety językowe są przechowywane na tym urządzeniu. Usuń pakiet, aby zwolnić miejsce. Aster pobierze go ponownie przy następnym tłumaczeniu tego języka.",
    translation_packs_empty: "Nie pobrano jeszcze żadnych pakietów językowych.",
    translation_packs_total: "{{size}} zajęte na tym urządzeniu",
    translation_packs_remove: "Usuń",
    translation_packs_remove_all: "Usuń wszystkie",
    translation_packs_unavailable:
      "Ta przeglądarka nie może przechowywać pakietów językowych, więc Aster pobiera je przy każdym tłumaczeniu.",

    block_external_content: "Blokuj treści zewnętrzne",
    block_external_content_description:
      "Blokuj treści zewnętrzne, dopóki nie zdecydujesz się je załadować",
    blocking_mode: "Tryb blokowania",
    blocking_mode_description: "Wybierz, jakie treści zewnętrzne blokować",
    trackers_only: "Tylko trackery",
    images_only: "Tylko obrazy",
    images_and_trackers: "Obrazy i trackery",
    enable_undo_send: "Włącz cofanie wysyłania",
    sent_mail: "Wysłane wiadomości",
    save_sent_copies: "Zapisuj wysłane wiadomości",
    save_sent_copies_description:
      "Zachowuj kopię każdej wysłanej wiadomości w folderze Wysłane. Gdy ta opcja jest wyłączona, Aster Mail nie przechowuje kopii wiadomości po ich dostarczeniu.",
    save_sent_copies_failed:
      "Nie udało się zaktualizować ustawienia wysłanych wiadomości. Spróbuj ponownie.",
    undo_send_delay_description:
      "Opóźnij wysyłanie e-maili, abyś mógł cofnąć, jeśli zajdzie potrzeba",
    cancellation_period: "Okres anulowania",
    cancellation_period_description:
      "Okno czasowe na anulowanie wysłanego e-maila ({{min}}-{{max}} sekund)",
    protected_folders: "Chronione foldery",
    protected_folders_description:
      "Skonfiguruj zachowanie folderów chronionych hasłem",
    folder_lock_mode: "Tryb blokady folderu",
    folder_lock_mode_description:
      "Wybierz, kiedy chronione foldery powinny się blokować",
    lock_mode_session: "Odblokowany na sesję",
    lock_mode_on_leave: "Blokuj przy opuszczeniu",
    auto_save_recipients_to_contacts:
      "Automatycznie zapisuj ostatnich odbiorców w kontaktach",
    auto_save_recipients_to_contacts_description:
      "Automatycznie dodawaj adresy e-mail, do których wysyłasz, jako kontakty",
    confirmations: "Potwierdzenia",
    confirm_actions_description: "Pytaj o potwierdzenie przed tymi akcjami",
    confirm_delete: "Potwierdź usunięcie",
    confirm_delete_description:
      "Potwierdź przed przeniesieniem e-maili do kosza",
    confirm_permanent_delete: "Potwierdź trwałe usunięcie",
    confirm_permanent_delete_description:
      "Potwierdź przed trwałym usunięciem e-maili",
    confirm_archive: "Potwierdź archiwizację",
    confirm_archive_description: "Potwierdź przed zarchiwizowaniem e-maili",
    confirm_spam: "Potwierdź spam",
    confirm_spam_description: "Potwierdź przed oznaczeniem e-maili jako spam",
    advanced: "Zaawansowane",
    advanced_description: "Ustawienia dla zaawansowanych użytkowników",
    developer_mode: "Tryb deweloperski",
    developer_mode_description:
      "Pokaż kartę Deweloper z informacjami o kompilacji, statusem kryptografii i narzędziami debugowania",
    launch_at_login: "Otwieraj Aster Mail po zalogowaniu",
    launch_at_login_description:
      "Aster Mail uruchamia się po zalogowaniu do komputera, więc nowa poczta dociera bez wcześniejszego otwierania aplikacji.",
    start_minimized: "Uruchamiaj zminimalizowany",
    start_minimized_description:
      "Gdy Aster Mail otwiera się po zalogowaniu, działa w tle bez okna. Aby go otworzyć, kliknij jego ikonę w obszarze powiadomień lub na pasku menu.",
    launch_at_login_move_to_applications:
      "Aby otwierać Aster Mail po zalogowaniu, najpierw przenieś go do folderu Aplikacje.",
    launch_at_login_reason:
      "Otwórz Aster Mail po zalogowaniu, aby nowa poczta docierała w tle.",
    close_to_tray: "Działaj dalej po zamknięciu okna",
    close_to_tray_description:
      "Aster Mail pozostaje w obszarze powiadomień, więc nowa poczta nadal przychodzi. Wyłącz tę opcję, aby zamykać program razem z oknem.",
    hide_dock_on_close: "Ukrywaj w Docku po zamknięciu okna",
    hide_dock_on_close_description:
      "Po zamknięciu okna Aster Mail znika z Docka i przełącznika aplikacji, ale nadal działa na pasku menu. Aby otworzyć go ponownie, kliknij jego ikonę na pasku menu.",
    download_location: "Lokalizacja pobierania",
    download_location_description:
      "Wybierz folder, w którym zapisywane są pobrane pliki.",
    download_location_change: "Zmień",
    download_location_reset: "Resetuj",
    download_location_changed:
      "Pobrane pliki są teraz zapisywane w wybranym folderze.",
    download_location_reset_done:
      "Pobrane pliki są teraz zapisywane w folderze Pobrane.",
    download_location_unwritable:
      "Nie możesz zapisywać pobranych plików w tym folderze. Wybierz inny folder.",
    download_location_unavailable:
      "Ten folder jest niedostępny, więc do czasu jego powrotu pobrane pliki są zapisywane w folderze Pobrane.",
    time_format: "Format czasu",
    time_format_description: "Wybierz sposób wyświetlania czasu",
    twelve_hours: "12 godzin",
    twenty_four_hours: "24 godziny",
    email_view_mode: "Tryb wyświetlania e-maili",
    email_view_description: "Wybierz, jak e-maile otwierają się po kliknięciu",
    popup: "Okno wyskakujące",
    popup_description: "Otwiera się w przesuwanym oknie, które można zmieniać",
    close_popup_on_outside_click: "Zamykaj okno po kliknięciu poza nim",
    close_popup_on_outside_click_description:
      "Gdy e-maile otwierają się w wyskakującym oknie, kliknięcie w dowolnym miejscu poza nim je zamyka",
    open_popup_maximized: "Otwieraj okno na pełnym ekranie",
    open_popup_maximized_description:
      "Gdy e-maile otwierają się w wyskakującym oknie, okno wypełnia cały ekran",
    split_view: "Widok podzielony",
    split_view_description: "Pokazuje listę e-maili i podgląd obok siebie",
    full_page: "Pełna strona",
    full_page_description:
      "Otwiera e-mail w widoku pełnej szerokości bez listy skrzynki",
    thread_count_position: "Pozycja odznaki liczby wątków",
    thread_count_position_description:
      "Wybierz, gdzie pojawia się odznaka liczby wątków względem nazwy nadawcy",
    thread_count_left: "Po lewej stronie nadawcy",
    thread_count_right: "Po prawej stronie nadawcy",
    compose_window_mode: "Tryb okna tworzenia",
    compose_window_mode_description:
      "Wybierz, jak domyślnie otwiera się okno tworzenia",
    compose_mode_default: "Domyślnie - pływające okno",
    compose_mode_fullscreen: "Zawsze pełny ekran",
    compose_mode_minimized: "Zacznij zminimalizowany",
    default_sender_group: "Wysyłanie",
    default_sender_group_description:
      "Wybierz, z którego adresu wychodzą nowe wiadomości.",
    default_sender_title: "Domyślny nadawca",
    default_sender_description:
      "Nowe wiadomości wychodzą z tego adresu. Odpowiedzi używają adresu, na który wiadomość przyszła.",
    default_sender_no_addresses: "Brak innych adresów",
    default_sender_summary: "Używany, gdy zaczynasz nową wiadomość.",
    default_sender_info_title: "Jak wybierany jest Twój adres nadawcy",
    default_sender_info_description:
      "Nowe wiadomości wychodzą z adresu wybranego tutaj. Podczas pisania możesz go jeszcze zmienić w polu Od. Gdy odpowiadasz, Aster używa adresu, na który wysłano wiadomość, więc odpowiedź wychodzi z adresu, na który napisał nadawca.",
    display_address_title: "Adres wyświetlany",
    display_address_description: "Pokazuj na koncie alias lub adres z domeny.",
    display_address_info:
      "Wybierz alias lub adres z domeny, który pokazuje Twoje konto. Nadal logujesz się adresem Aster. Dostępne w planach Supernova i Family.",
    display_address_no_addresses:
      "Dodaj alias lub adres z własnej domeny, aby wybrać adres wyświetlany.",
    display_address_locked_description:
      "Dostępne w planach Supernova i Family.",
    display_address_owner_only:
      "Tylko właściciel planu Family może wybrać adres wyświetlany.",
    compose_defaults_title: "Domyślne formatowanie",
    compose_defaults_description:
      "Wybierz, jak wyglądają nowe wiadomości, odpowiedzi i przekazania, gdy zaczynasz pisać.",
    compose_default_font_size: "Domyślny rozmiar czcionki",
    compose_default_font_size_description:
      "Nowe wiadomości zaczynają się od tego rozmiaru. Rozmiar możesz zmienić także podczas pisania.",
    compose_default_font_color: "Domyślny kolor tekstu",
    compose_default_font_color_description:
      "Nowe wiadomości zaczynają się od tego koloru. Wybierz ustawienie domyślne motywu, aby dopasować kolor do motywu aplikacji.",
    compose_default_font_color_picker_label: "Wybierz domyślny kolor tekstu",
    compose_default_font_color_theme: "Domyślne dla motywu",
    compose_default_font_color_reset: "Użyj ustawienia domyślnego motywu",
    compose_spellcheck: "Sprawdzanie pisowni",
    compose_spellcheck_description:
      "Podkreśla błędnie napisane słowa w temacie i treści podczas pisania.",
    reply_defaults_title: "Odpowiedzi",
    reply_defaults_description: "Wybierz, od czego zaczyna się nowa odpowiedź.",
    reply_include_quoted: "Dołącz cytowany tekst",
    reply_include_quoted_description:
      "Każda odpowiedź zaczyna się od oryginalnej wiadomości cytowanej pod Twoim tekstem.",
    reply_prefix_subject: "Dodaj Odp: do tematu",
    reply_prefix_subject_description:
      "Umieszcza Odp: przed oryginalnym tematem, gdy odpowiadasz.",
    build_info: "Informacje o kompilacji",
    release: "Wydanie",
    build: "Kompilacja",
    environment: "Środowisko",
    platform: "Platforma",
    crypto_status: "Status kryptografii",
    vault: "Sejf",
    loaded: "Załadowany",
    not_loaded: "Nie załadowany",
    passphrase: "Hasło",
    cached: "W pamięci podręcznej",
    not_cached: "Nie w pamięci podręcznej",
    key_age: "Wiek klucza",
    wkd: "WKD",
    published: "Opublikowany",
    not_published: "Nie opublikowany",
    keyserver: "Serwer kluczy",
    session_account: "Sesja i konto",
    user_id: "ID użytkownika",
    session_duration: "Czas trwania sesji",
    user_agent: "Agent użytkownika",
    email_statistics: "Statystyki e-mail",
    total_emails: "Łączna liczba e-maili",
    archived: "Zarchiwizowane",
    custom_folders: "Niestandardowe foldery",
    storage: "Magazyn",
    performance: "Wydajność",
    page_load: "Ładowanie strony",
    dom_ready: "DOM gotowy",
    js_heap: "Sterta JS",
    screen: "Ekran",
    viewport: "Widok",
    network:
      "Nie udało się skontaktować z serwerem. Warto sprawdzić połączenie i spróbować ponownie.",
    status: "Stan",
    online: "Połączony",
    connection: "Połączenie",
    speed: "Szybkość",
    latency: "Opóźnienie",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Akcje",
    export_debug_report: "Eksportuj raport debugowania",
    refresh_crypto_status: "Odśwież status kryptografii",
    force_reload: "Wymuś przeładowanie",
    unregister_service_workers: "Wyrejestruj Service Workers",
    clear_cache_reload: "Wyczyść całą pamięć podręczną i przeładuj",
    clear_cache_confirm_message:
      "To wyczyści dane w pamięci podręcznej na tym urządzeniu i przeładuje Aster Mail. Możliwe, że trzeba będzie zalogować się ponownie.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Odtwarza dźwięki Aster, gdy wysyłasz pocztę lub cofasz wysłanie, zaczynasz wiadomość, dołączasz pliki, archiwizujesz lub przenosisz pocztę i widzisz błąd.",
    notification_sound: "Dźwięk powiadomień",
    current_plan: "Aktualny plan",
    free: "Darmowy",
    available_plans: "Dostępne plany",
    current: "Aktualny",
    manage_payment: "Zarządzaj płatnością",
    reactivate: "Reaktywuj",
    manage_plan: "Zarządzaj planem",
    manage_plan_description: "Zmień swoją subskrypcję",
    cancel_plan_warning:
      "Funkcje premium pozostają do końca tego okresu rozliczeniowego, po czym plan przechodzi na Bezpłatny. Poczta, kontakty i ustawienia pozostają na koncie.",
    cancel_plan: "Anuluj plan",
    billing_history: "Historia rozliczeń",
    billing_status_active: "Aktywny",
    billing_status_renews: "Odnawia się {{date}}",
    billing_status_pauses: "Wstrzymanie od {{date}}",
    billing_status_lifetime: "Dożywotni",
    billing_lifetime_note:
      "Ten plan nigdy się nie odnawia i nie płacisz za niego ponownie. Aby go zmienić, skontaktuj się z pomocą Aster.",
    billing_status_ending: "Kończy się {{date}}",
    billing_status_attention: "Płatność wymaga uwagi",
    billing_member_since: "Członek od {{date}}",
    billing_keep_title: "Zachowaj swój plan",
    billing_payment_method: "Metoda płatności",
    billing_switch_yearly_subtitle:
      "{{monthly}}/mies., {{yearly}} rozliczane rocznie",
    billing_save_amount: "Oszczędź {{amount}}",
    billing_term_heading: "Okres rozliczeniowy",
    billing_pay_yearly: "Płać rocznie",
    billing_pay_monthly: "Płać miesięcznie",
    billing_billed_yearly_total: "Rozliczane {{amount}} rocznie",
    billing_billed_monthly: "Rozliczane co miesiąc",
    billing_save_percent: "Oszczędź {{percent}}%",
    billing_select_plan_hint: "Wybierz plan, aby kontynuować",
    billing_addon_active: "Aktywny",
    billing_addon_ending: "Wygasa",
    billing_addon_ends: "Kończy się {{date}}",
    billing_add_storage_summary: "Dodaj {{size}} miejsca",
    billing_storage_status_ok: "Dużo wolnego miejsca",
    billing_storage_status_near: "Prawie pełne",
    billing_storage_status_full: "Wymagane działanie",
    billing_storage_status_full_tip:
      "Osiągnięto limit Twojego planu. Przejdź na wyższy plan, aby dodać więcej.",
    billing_storage_status_near_tip:
      "Zbliżasz się do limitu swojego planu.",
    billing_upgrade_note:
      "Anuluj w dowolnym momencie. Twoja poczta zostaje z tobą.",
    billing_thanks_title: "Dziękujemy za wspieranie Aster",
    billing_thanks_body:
      "Twoje wsparcie pomaga małemu zespołowi rozwijać Aster.",
    billing_thanks_free_title: "Dziękujemy za korzystanie z Aster",
    billing_thanks_free_body:
      "Mały zespół z troską tworzy Aster. Ulepsz plan, gdy potrzebujesz więcej miejsca, aliasów lub własnych domen.",
    billing_addons_subtitle: "Więcej miejsca, ten sam plan",
    billing_support_subtitle: "Wyślij wiadomość do zespołu",
    billing_upsell_title: "Więcej z planem {{name}}",
    billing_upsell_price: "Od {{price}} miesięcznie, płatne rocznie",
    billing_advantages_title_paid: "Co zawiera Twój plan",
    billing_advantages_title_free: "Co otrzymujesz z {{name}}",
    billing_see_all_features: "Zobacz wszystkie funkcje {{name}}",
    billing_compare_all_plans_subtitle:
      "Plany indywidualne i rodzinne, miesięczne lub roczne",
    billing_usage_upgrade_hint: "Ulepsz, aby mieć więcej miejsca",
    usage_in_use: "{{current}} w użyciu",
    billing_credits_subtitle: "Saldo i doładowania",
    billing_academic_subtitle: "Oszczędzaj z e-mailem uczelnianym",
    billing_history_empty:
      "Brak faktur. Twoje płatności pojawią się tutaj po pierwszym obciążeniu.",
    billing_invoice_count: "{{count}} faktur",
    billing_invoice_count_one: "{{count}} faktura",
    billing_invoice_count_other: "{{count}} faktur",
    billing_addons_active_count: "{{count}} aktywnych",
    billing_addons_active_count_one: "{{count}} aktywny",
    billing_addons_active_count_other: "{{count}} aktywnych",
    academic_status_none: "Nie złożono",
    academic_status_pending: "Oczekuje na weryfikację",
    academic_status_verified: "Zweryfikowano",
    billing_plan_heading: "Plan",
    billing_hide_plans: "Ukryj plany",
    billing_cancel_notice_title: "Twój plan zostanie anulowany",
    billing_cancel_notice_body:
      "Twój plan kończy się {{date}}. Następnie Twoje konto przejdzie na plan darmowy.",
    billing_renewals_heading: "Odnowienia",
    billing_amount: "Kwota",
    billing_desc_payment_failed: "Płatność nie powiodła się",
    billing_desc_refund_processed: "Zwrot został przetworzony",
    billing_desc_payment_disputed: "Płatność zakwestionowana: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, okres {{months}} mies., opłacone w {{currency}} w sieci {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, okres {{months}} mies., zaksięgowane w {{currency}} w sieci {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, okres {{months}} mies., opłacone z góry kryptowalutą",
    credit_desc_applied_invoice: "Zastosowano do faktury",
    credit_desc_applied_storage: "Zastosowano do dodatku pamięci",
    credit_desc_applied_subscription_checkout:
      "Zastosowano do zakupu subskrypcji",
    credit_desc_applied_subscription_payment:
      "Zastosowano do płatności za subskrypcję",
    credit_desc_returned_checkout_not_started:
      "Zwrócono, ponieważ nie udało się rozpocząć płatności",
    credit_desc_returned_checkout_incomplete:
      "Zwrócono, ponieważ płatność nie została ukończona",
    credit_desc_returned_payment_failed:
      "Zwrócono, ponieważ odroczona płatność się nie powiodła",
    credit_desc_reversed_invoice_voided:
      "Wycofano, ponieważ faktura została anulowana",
    credit_desc_reversed_refunded:
      "Wycofano, ponieważ zakup został zwrócony lub zakwestionowany",
    credit_desc_referral_commission:
      "Prowizja polecająca za subskrypcję znajomego",
    credit_desc_reversal_crypto_overpayment:
      "Wycofanie środków za nadpłatę w kryptowalucie",
    credit_desc_reversal_prepaid_residual:
      "Wycofanie środków za zmianę przedpłaconego planu",
    credit_desc_unused_prepaid:
      "Niewykorzystany opłacony czas z poprzedniego planu",
    credit_desc_purchased: "Zakup środków o wartości {{amount}}",
    credit_desc_referral_reversed: "Wycofano prowizję polecającą: {{reason}}",
    credit_desc_install_bonus: "Bonus instalacyjny za aplikację na komputer",
    credit_desc_crypto_overpayment:
      "Środki za nadpłatę w {{currency}} w sieci {{chain}}",
    storage_limit_exceeded: "Pamięć jest pełna.",
    storage_limit_description:
      "Nowa poczta jest wstrzymana do czasu zwolnienia miejsca. Aby znów otrzymywać pocztę, usuń część wiadomości lub ulepsz plan. Istniejąca poczta jest bezpieczna.",
    cancel_subscription: "Anuluj subskrypcję",
    cancel_subscription_description:
      "Twoja subskrypcja pozostanie aktywna do końca bieżącego okresu rozliczeniowego. Następnie konto zostanie przeniesione na plan darmowy.",
    keep_plan: "Zachowaj plan",
    cancelling: "Anulowanie...",
    continue_to_checkout: "Przejdź do płatności",
    redirect_payment_description:
      "Zostaniesz przekierowany do naszego bezpiecznego dostawcy płatności, aby dokończyć zakup.",
    billing_unavailable:
      "Płatności są chwilowo niedostępne. Spróbuj ponownie za kilka minut.",
    checkout_rate_limited:
      "Zbyt wiele prób. Odczekaj minutę i spróbuj ponownie.",
    checkout_already_active:
      "Masz już aktywną subskrypcję. Odśwież stronę, aby ją zobaczyć.",
    checkout_session_mismatch:
      "Twoja sesja rozpoczęła się w innej sieci lub przeglądarce. Wyloguj się, zaloguj ponownie i spróbuj jeszcze raz.",
    checkout_family_group_member:
      "Należysz już do grupy rodzinnej. Opuść ją, zanim utworzysz nową.",
    checkout_family_plan_active:
      "Twój plan rodzinny jest już aktywny. Odśwież stronę, aby go zobaczyć.",
    checkout_crypto_open_invoice_limit:
      "Masz zbyt wiele otwartych faktur kryptowalutowych. Zakończ lub anuluj jedną z nich i spróbuj ponownie.",
    checkout_crypto_active_card:
      "Anuluj subskrypcję opłacaną kartą, zanim zapłacisz kryptowalutą.",
    checkout_unpaid_subscription:
      "Twoja ostatnia faktura jest nieopłacona. Ureguluj ją w Ustawieniach, Rozliczenia, i spróbuj ponownie.",
    checkout_pending_cancellation:
      "Twoja subskrypcja ma zostać anulowana. Włącz odnawianie z powrotem, zanim zmienisz plan.",
    checkout_duplicate_subscription:
      "Masz już tę subskrypcję. Odśwież stronę, aby ją zobaczyć.",
    checkout_provider_unreachable:
      "Nasz dostawca płatności nie odpowiada. Odczekaj minutę i spróbuj ponownie. Nic nie zostało pobrane.",
    checkout_sca_required:
      "Twój bank musi potwierdzić tę płatność. Postępuj zgodnie ze wskazówkami banku i spróbuj ponownie.",
    checkout_card_declined:
      "Twój bank odrzucił kartę. Użyj innej karty lub skontaktuj się z bankiem.",
    checkout_collection_failed:
      "Nie udało się pobrać płatności. Zaktualizuj metodę płatności w Ustawieniach, Rozliczenia, i spróbuj ponownie.",
    plan_not_available:
      "Ten plan nie jest obecnie dostępny do zakupu. Wybierz inny plan lub sprawdź ponownie później.",
    failed_checkout:
      "Nie udało się otworzyć płatności. Spróbuj ponownie. Rozliczenia są bez zmian.",
    failed_billing_portal:
      "Nie udało się otworzyć portalu rozliczeń. Spróbuj ponownie. Twój plan jest bez zmian.",
    subscription_cancelled:
      "Subskrypcja anulowana. Pozostanie aktywna do końca okresu rozliczeniowego.",
    failed_cancel_subscription:
      "Nie udało się anulować subskrypcji. Spróbuj ponownie. Twój plan jest nadal aktywny.",
    subscription_reactivated: "Subskrypcja reaktywowana",
    failed_reactivate:
      "Nie udało się ponownie aktywować planu. Spróbuj ponownie.",
    daily: "Codziennie",
    weekly: "Tygodniowo",
    biweekly: "Co dwa tygodnie",
    monthly: "Miesięcznie",
    unlimited: "Nieograniczony",
    test_notification: "Testowe powiadomienie",
    test_notification_body: "To jest testowe powiadomienie z Aster Mail",
    five_minutes: "5 minut",
    fifteen_minutes: "15 minut",
    thirty_minutes: "30 minut",
    one_hour: "1 godzina",
    two_hours: "2 godziny",
    four_hours: "4 godziny",
    eight_hours: "8 godzin",
    five_keys: "5 kluczy",
    ten_keys: "10 kluczy",
    twenty_five_keys: "25 kluczy",
    auto_lock_after: "Automatycznie zablokuj po {{duration}} nieaktywności",
    hours: "{{count}} godzin",
    hours_one: "{{count}} godzina",
    hours_few: "{{count}} godziny",
    days: "{{count}} dni",
    days_one: "{{count}} dzień",
    failed_get_auth_data:
      "Nie udało się wczytać danych logowania. Spróbuj ponownie.",
    downgrade: "Obniż plan",
    upgrade_to: "Ulepsz do {{name}}",
    get_plan: "Wybierz {{name}}",
    save_percent: "Oszczędź {{percent}}%",
    downgrade_to: "Obniż do {{name}}",
    payment: "Płatność",
    cancels: "Anuluje się",
    renews: "Odnawia się",
    your_feedback: "Wyślij opinię",
    feedback_placeholder: "Opisz swój pomysł lub problem, który zauważyłeś",
    feedback_not_encrypted:
      "Opinie nie są szyfrowane metodą end-to-end, więc nie podawaj haseł, kodów odzyskiwania ani innych prywatnych informacji.",
    feedback_support_notice:
      "Ten formularz służy do przesyłania opinii, pomysłów i zgłoszeń błędów. W razie pytań lub potrzeby pomocy z kontem napisz zamiast tego do zespołu pomocy technicznej na adres {{ email }}.",
    feedback_intro:
      "Podziel się pomysłem, zgłoś błąd lub powiedz zespołowi Aster, co myślisz. Opinia nie tworzy zgłoszenia do pomocy technicznej, więc aby uzyskać pomoc lub odpowiedź, skontaktuj się z pomocą techniczną.",
    support_intro:
      "Jeśli potrzebujesz pomocy z kontem, płatnościami lub problemem, którego nie możesz rozwiązać, napisz do zespołu pomocy technicznej.",
    support_email_label: "Napisz do pomocy technicznej",
    support_help_label: "Centrum pomocy",
    support_help_desc: "Znajdź poradniki i odpowiedzi na częste pytania.",
    support_status_label: "Stan usługi",
    support_status_desc: "Sprawdź, czy Aster ma awarię.",
    support_security_label: "Zgłoś problem z bezpieczeństwem",
    sending: "Wysyłanie...",
    send_feedback_button: "Wyślij opinię",
    thank_you_feedback: "Dziękujemy za Twoją opinię!",
    feedback_category_general: "Opinia",
    feedback_category_idea: "Pomysł",
    feedback_category_bug: "Błąd",
    too_many_requests:
      "Robisz to zbyt szybko. Odczekaj chwilę i spróbuj ponownie.",
    please_log_in_feedback: "Aby wysłać opinię, zaloguj się.",
    failed_send_feedback: "Nie udało się wysłać opinii. Spróbuj ponownie.",
    other_ways_to_reach: "Skontaktuj się z pomocą techniczną",
    reset_to_defaults: "Przywróć domyślne",
    section_reset: "Sekcja przywrócona do domyślnych",
    reset_all_confirm: "Zresetować wszystkie ustawienia do domyślnych?",
    reset_section_confirm: "Zresetować tę sekcję?",
    reset_all_type_confirm:
      "Spowoduje to zresetowanie wszystkich preferencji. Wpisz RESET, aby potwierdzić.",
    type_to_confirm: "Wpisz {{text}}, aby potwierdzić.",
    confirm_reset: "Potwierdź reset",
    delete_account_title: "Usuń konto",
    delete_account_permanent: "Ta akcja jest nieodwracalna",
    delete_account_description:
      "Wszystkie Twoje e-maile, foldery, kontakty i klucze szyfrowania zostaną trwale usunięte. Nie będziesz mógł odzyskać żadnych danych powiązanych z tym kontem.",
    type_delete_confirm: "Aby potwierdzić usunięcie, wpisz",
    type_to_confirm_placeholder: "Wpisz, aby potwierdzić",
    enter_password_confirm: "Wprowadź hasło, aby potwierdzić:",
    verifying_credentials: "Weryfikowanie poświadczeń...",
    failed_verify_credentials:
      "Nieprawidłowe hasło. Spróbuj ponownie. Twoje konto jest bez zmian.",
    deleting_account: "Usuwanie konta...",
    failed_delete_account:
      "Nie udało się usunąć konta. Sprawdź hasło i spróbuj ponownie. Konto pozostaje bez zmian.",
    error_deleting_account:
      "Nie udało się usunąć konta. Spróbuj ponownie za chwilę. Jeśli problem będzie się powtarzał, napisz na hello@aster.me.",
    "connection.title": "Połączenie",
    "connection.description": "Wybierz sposób połączenia z usługami Aster",
    "connection.title_info":
      "Aster obsługuje więcej niż jedną trasę do swoich serwerów. Wybrana trasa decyduje o tym, kto widzi Twój adres IP i jak żądania docierają do nas. Twoje wiadomości pozostają szyfrowane end-to-end w obu przypadkach.",
    "connection.direct": "Bezpośrednie",
    "connection.direct_description":
      "Twoje urządzenie łączy się bezpośrednio z serwerami Aster. To najszybsza opcja, ale Aster widzi Twój adres IP.",
    "connection.tor": "Tor",
    "connection.tor_description": "Kieruj ruch przez sieć Tor",
    "connection.tor_snowflake": "Tor ze Snowflake",
    "connection.tor_snowflake_description":
      "Użyj mostów Snowflake dla odporności na cenzurę",
    "connection.cdn_relay": "Przekaźnik CDN",
    "connection.cdn_relay_description":
      "Żądania przechodzą przez przekaźnik, który Aster prowadzi w Cloudflare, zanim dotrą do serwerów Aster. Dla Twojej sieci ruch wygląda jak zwykły ruch CDN, co może pomóc tam, gdzie Aster jest blokowany. Aster nadal widzi Twój adres IP. Aby ukryć go przed Aster, użyj Tor.",
    "connection.status_connected": "Połączono",
    "connection.status_connecting": "Łączenie...",
    "connection.status_error":
      "Utracono połączenie. Trwa automatyczne ponawianie.",
    "connection.status_disconnected": "Rozłączono",
    "connection.tor_unavailable_fallback":
      "Tor nie jest dostępny w Aster Mail, więc łączysz się teraz bezpośrednio. Aby korzystać z Tor, otwórz Aster Mail w Tor Browser.",
    "connection.relay_unavailable_fallback":
      "Przekaźnik CDN nie jest dostępny pod tym adresem, więc łączysz się teraz bezpośrednio.",
    "connection.tor_blocked":
      "Tor jest wyłączony, więc Aster zablokował to żądanie, aby ruch nie wyciekł. Aby je przepuścić, włącz Tora.",
    "connection.tor_blocked_connecting":
      "Tor wciąż się łączy, więc Aster zablokował to żądanie, aby ruch nie wyciekł. Poczekaj, aż Tor się połączy, a potem spróbuj ponownie.",
    "connection.requires_native_app":
      "Dostępne w aplikacjach desktopowej i mobilnej",
    "connection.requires_desktop_app": "Dostępne w aplikacji desktopowej",
    "connection.coming_soon": "Wkrótce",
    "connection.tor_warning":
      "Cały ruch będzie kierowany przez sieć Tor. Spodziewaj się wolniejszego działania.",
    domain_ownership_verification: "Weryfikacja własności domeny",
    txt_record: "Rekord TXT",
    mail_routing: "Routing poczty",
    mx_record: "Rekord MX",
    sender_policy_framework: "Zasady nadawcy (SPF)",
    spf_record: "Rekord SPF (TXT)",
    email_signing: "Podpisywanie e-maili",
    dkim_record: "Rekord DKIM (TXT)",
    email_authentication_policy: "Polityka uwierzytelniania e-maili",
    dmarc_record: "Rekord DMARC (TXT)",
    tls_reporting: "Raporty TLS",
    tlsrpt_record: "Rekord TLS-RPT",
    tlsrpt_description:
      "Serwery odbiorcze wysyłają Ci codzienne podsumowanie, gdy szyfrowane doręczenie do Twojej domeny się nie powiedzie, dzięki czemu zauważysz problemy przed użytkownikami.",
    dns_instruction_set_tlsrpt_host:
      "Skopiuj nazwę hosta podaną poniżej do pola hosta",
    dns_instruction_set_tlsrpt_value:
      "Wklej wartosc TLS-RPT dokladnie tak, jak pokazano",
    optional_step: "Opcjonalne",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX z Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "Pliki PST, MBOX lub EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Eksport MBOX lub EML",
    any_email_import: "Dowolna poczta",
    any_email_import_description: "Pliki MBOX, EML, CSV, PST",
    search_history: "Historia wyszukiwania",
    folders_limit: "Foldery",
    onboarding_compose_title: "Napisz pierwszą wiadomość",
    onboarding_compose_description:
      "Wybierz Napisz, aby utworzyć wiadomość, lub naciśnij C. Aster szyfruje wiadomość na Twoim urządzeniu przed wysłaniem.",
    onboarding_search_title: "Znajdź wszystko, prywatnie",
    onboarding_search_description:
      "Wybierz pole wyszukiwania lub naciśnij /. Możesz zawężać wyniki według nadawcy, daty lub załączników.",
    delete_imported_emails_confirm: "Usunąć zaimportowane e-maile?",
    import_delete_warning:
      "Ta operacja trwale usuwa wiadomości dodane przez ten import. Nie można jej cofnąć.",
    all_emails_filter: "Wszystkie e-maile",
    choose_label_color: "Wybierz kolor etykiety",
    hex_color_value: "Wartość koloru hex",
    fetch_imap_folders: "Pobierz foldery IMAP",
    imap_folder_selection: "Wybór folderów IMAP",
    fetch_folders_instruction:
      'Kliknij "Pobierz foldery", aby załadować dostępne foldery IMAP.',
    test_incoming_connection: "Testuj połączenie poczty przychodzącej",
    test_smtp_connection: "Testuj połączenie SMTP",
    show_sync_error_details: "Pokaż szczegóły błędu synchronizacji",
    disable_two_factor_auth: "Wyłącz uwierzytelnianie dwuskładnikowe",
    disable_2fa_description:
      "Wprowadź kod uwierzytelniający i hasło, aby wyłączyć 2FA. Spowoduje to obniżenie poziomu bezpieczeństwa Twojego konta.",
    authenticator_code: "Kod uwierzytelniający",
    disabling: "Wyłączanie...",
    disable_2fa: "Wyłącz 2FA",
    setup_two_factor_auth: "Skonfiguruj uwierzytelnianie dwuskładnikowe",
    view_guide: "Zobacz przewodnik",
    two_factor_guide_title: "Jak działa uwierzytelnianie dwuskładnikowe",
    two_factor_guide_step_app:
      "Otwórz wybraną aplikację uwierzytelniającą na telefonie.",
    two_factor_guide_step_scan:
      "Zeskanuj kod QR aplikacją lub wpisz klucz tajny ręcznie, jeśli nie możesz skanować.",
    two_factor_guide_step_code:
      "Wpisz poniżej 6-cyfrowy kod wygenerowany przez aplikację, aby zakończyć konfigurację.",
    verify_2fa_setup:
      "Wprowadź 6-cyfrowy kod z aplikacji uwierzytelniającej, aby zweryfikować konfigurację",
    two_factor_auth_enabled: "Uwierzytelnianie dwuskładnikowe włączone",
    backup_code_security_note:
      "Każdy kod zapasowy może być użyty tylko raz. Przechowuj je bezpiecznie.",
    delete_alias_confirmation:
      "Usunąć ten alias? Tej operacji nie można cofnąć.",
    alias_too_new_title: "Tego aliasu nie można jeszcze usunąć",
    alias_too_new_message:
      "Nowe aliasy pozostają aktywne przez 30 dni. Ten alias możesz usunąć od {{date}} albo przejść na Supernova, aby usuwać aliasy od razu.",
    ghost_alias_too_new_title: "Ten alias Ghost nie może jeszcze wygasnąć",
    ghost_alias_too_new_message:
      "Nowe aliasy Ghost pozostają aktywne przez 30 dni. Ten alias możesz wygasić od {{date}} albo przejść na Supernova, aby wygaszać aliasy Ghost od razu.",
    delete_signature_confirmation:
      "Usunąć ten podpis? Tej operacji nie można cofnąć.",
    delete_domain_confirmation:
      "Usunąć tę domenę? Tej operacji nie można cofnąć.",
    delete_address_confirmation:
      "Usunąć ten adres? Tej operacji nie można cofnąć.",
    colorblind_protanopia: "Protanopia (czerwono-zielona)",
    enable_undo_send_label: "Włącz cofanie wysyłania",
    cancellation_period_label: "Okres anulowania w sekundach",
    delete_your_account: "Usuń swoje konto",
    delete_account_grace_note:
      "Po potwierdzeniu Twoje konto zostanie usunięte za 30 dni. Aby anulować, zaloguj się ponownie przed tym terminem.",
    import_choose_file_step:
      'Kliknij "{{button}}" obok swojego dostawcy powyżej, aby przesłać pliki',
    auto_discover_keys_title: "Automatyczne wykrywanie kluczy odbiorców",
    encrypt_by_default_title: "Szyfruj domyślnie",
    encrypt_by_default_description:
      "Szyfruj automatycznie, gdy odbiorca opublikuje zweryfikowany klucz",
    require_encryption_title: "Wymagaj szyfrowania",
    require_encryption_description:
      "Zapobiegaj wysyłaniu nieszyfrowanych wiadomości do odbiorców ze znanymi kluczami",
    show_encryption_indicators_title: "Pokaż wskaźniki szyfrowania",
    show_encryption_indicators_description:
      "Wyświetlaj ikony kłódki na zaszyfrowanych wiadomościach",
    publish_keys_wkd_title: "Publikuj klucze w WKD",
    alias_pgp_title: "Używaj PGP z aliasami",
    alias_pgp_description:
      "Gdy ta opcja jest wyłączona, poczta wysyłana z aliasu nie zawiera podpisu PGP ani danych klucza, które łączą ją z Twoim kontem.",
    publish_keys_wkd_description:
      "Udostępnij klucz swojego adresu głównego przez Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD nie publikuje kluczy aliasów ani adresów własnej domeny. Nieobjęte: {{addresses}}",
    publish_to_keyservers_title: "Publikuj na serwerach kluczy",
    publish_to_keyservers_description:
      "Udostępnij swoje klucze na publicznych serwerach kluczy",
    info_forward_secrecy_title: "Czym jest utajnianie z wyprzedzeniem?",
    info_forward_secrecy_description:
      "Twoje klucze szyfrowania są automatycznie rotowane według harmonogramu, co ogranicza, ile nowej poczty może odblokować pojedynczy wyciekły klucz. Aby Twoja poczta była czytelna na wszystkich Twoich urządzeniach, Twoje konto przechowuje Twoje poprzednie klucze i kopie wiadomości chronione Twoim hasłem, więc każdy, kto zdobędzie Twoje hasło, nadal może przeczytać Twoją wcześniejszą pocztę.",
    info_key_rotation_interval_title: "Interwał rotacji kluczy",
    info_key_rotation_interval_description:
      "Jak często zmienia się Twój klucz szyfrowania. Częstsza zmiana jest bezpieczniejsza, ale nieco zwiększa obciążenie. Tydzień sprawdza się u większości osób.",
    info_key_history_limit_title: "Limit historii kluczy",
    info_key_history_limit_description:
      "Ile starych kluczy Aster przechowuje, aby odszyfrować starsze e-maile. Zbyt nisko ustawiony limit może sprawić, że starsze wiadomości staną się nieczytelne.",
    info_wkd_title: "Czym jest WKD?",
    info_wkd_description:
      "Standard pozwalający aplikacjom e-mail jak Thunderbird czy Proton automatycznie znaleźć Twój klucz publiczny. Kontakty mogą wysyłać Ci zaszyfrowane maile bez ręcznej wymiany kluczy.",
    info_keyservers_title: "Czym są serwery kluczy?",
    info_keyservers_description:
      "Publiczne katalogi, w których klucze PGP można wyszukiwać po adresie e-mail. Publikacja w nich pozwala każdemu znaleźć Twój klucz. Większość serwerów kluczy nie pozwala całkowicie usunąć klucza po jego opublikowaniu.",
    keyserver_urls_title: "Adresy URL serwerów kluczy",
    keyserver_urls_description:
      "Dodatkowe serwery kluczy do przeszukiwania i publikowania, poza domyślnymi (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Dodaj",
    keyserver_remove: "Usuń",
    keyserver_defaults_label: "Domyślne serwery kluczy",
    keyserver_custom_label: "Niestandardowe serwery kluczy",
    keyserver_invalid_url: "Wpisz prawidłowy adres URL HTTPS",
    keyserver_saved: "Lista serwerów kluczy zapisana",
    keyserver_publication_status: "Status publikacji",
    keyserver_status_published: "Opublikowano",
    keyserver_status_not_published: "Nie opublikowano",
    keyserver_status_awaiting: "Oczekuje na potwierdzenie",
    keyserver_status_failed: "Nie udało się",
    keyserver_tip_published:
      "Twój klucz publiczny jest dostępny na serwerach kluczy. Osoby, które wyszukają Twój adres, mogą go znaleźć i szyfrować wysyłane do Ciebie wiadomości.",
    keyserver_tip_not_published:
      "Twojego klucza publicznego nie ma jeszcze na żadnym serwerze kluczy. Nikt nie znajdzie go przez wyszukiwanie, więc opublikuj go tylko wtedy, gdy chcesz, aby inni mogli go wyszukać i szyfrować wysyłane do Ciebie wiadomości.",
    keyserver_tip_awaiting:
      "Serwer kluczy wysłał wiadomość z prośbą o potwierdzenie. Otwórz ją i potwierdź, aby dokończyć publikowanie klucza.",
    keyserver_tip_failed:
      "Nie udało się opublikować klucza. Spróbuj ponownie za kilka minut.",
    keyserver_awaiting_hint:
      "Twój klucz został przesłany. Sprawdź skrzynkę odbiorczą w poszukiwaniu wiadomości potwierdzającej od keys.openpgp.org i kliknij link, aby zakończyć publikowanie.",
    keyserver_failed_hint:
      "Serwer kluczy odrzucił Twój klucz. Spróbuj opublikować ponownie.",
    keyserver_publish_btn: "Opublikuj klucz",
    keyserver_republish_btn: "Opublikuj ponownie",
    keyserver_permanent_warning:
      "Raz opublikowane klucze nie mogą być całkowicie usunięte z większości serwerów.",
    keyserver_addresses_title: "Adresy do opublikowania",
    keyserver_addresses_hint:
      "Wybierz adresy, które mają być widoczne przy Twoim kluczu publicznym. Każdy może zobaczyć, że wybrane adresy korzystają z jednego klucza. Serwer kluczy wysyła wiadomość z potwierdzeniem na każdy adres.",
    keyserver_key_update_failed:
      "Nie udało się dodać wybranych adresów do klucza. Spróbuj ponownie.",
    keyserver_add_custom_label: "Dodaj niestandardowy serwer",
    info_require_encryption_title: "Wymagaj szyfrowania",
    info_require_encryption_description:
      "Wysyła tylko e-maile, które można zaszyfrować end-to-end. Jeśli odbiorca nie ma klucza PGP, wiadomość nie zostanie wysłana.",
    info_storage_format_title: "Format przechowywania",
    info_storage_format_description:
      "Aster Server przechowuje Twoje zaszyfrowane e-maile w standardowym magazynie Aster. Prywatny IPFS przechowuje je w magazynie adresowanym treścią, który również działa na serwerach Aster. W obu przypadkach tylko Twoje klucze mogą je odszyfrować.",
    info_block_fonts_title: "Dlaczego blokować zdalne czcionki?",
    info_block_fonts_description:
      "E-maile mogą ładować czcionki z zewnętrznych serwerów. Serwer nadawcy widzi wtedy Twoje IP i kiedy otworzyłeś wiadomość, podobnie jak piksel śledzący.",
    info_block_css_title: "Dlaczego blokować zdalne arkusze stylów?",
    info_block_css_description:
      "Pliki CSS w e-mailach działają jak ukryte trackery. Ich ładowanie ujawnia serwerowi nadawcy Twoje IP, czas otwarcia i typ urządzenia.",
    info_strip_exif_title: "Czym są metadane obrazu?",
    info_strip_exif_description:
      "Zdjęcia wykonane telefonami i aparatami zawierają ukryte dane, takie jak współrzędne GPS, model urządzenia, znacznik czasu i dane obiektywu. Gdy wysyłasz obraz, te dane trafiają razem z nim. Aster usuwa je przed przesłaniem, aby odbiorcy widzieli tylko piksele.",
    info_spy_pixels_title: "Czym są piksele szpiegowskie?",
    info_spy_pixels_description:
      "Niewidoczne obrazy 1x1 w e-mailach. Po załadowaniu nadawca widzi Twoje IP, kiedy otworzyłeś wiadomość i typ urządzenia. Aster usuwa je zanim zdążą się załadować.",
    info_folder_lock_mode_title: "Tryb blokowania folderu",
    info_folder_lock_mode_description:
      "Sesja blokuje folder przy zamknięciu aplikacji. Przy wyjściu blokuje go natychmiast po nawigacji, wymagając hasła przy każdym powrocie.",
    info_block_remote_images_title: "Dlaczego blokować zdalne obrazy?",
    info_block_remote_images_description:
      "Gdy e-mail ładuje obrazy z zewnętrznych serwerów, nadawca może zobaczyć Twój adres IP i kiedy go otworzyłeś. Blokowanie chroni te informacje.",
    info_remote_image_loading_title: "Opcje ładowania obrazów",
    info_remote_image_loading_description:
      "Nigdy: zawsze blokuj. Pytaj: pokazuj monit za każdym razem. Zawsze: ładuj bez pytania. Zarządza wyjątkami od blokowania obrazów.",
    info_tracking_protection_title: "Ochrona przed śledzeniem",
    info_tracking_protection_description:
      "Uniemożliwia e-mailom informowanie nadawcy o ich otwarciu. Nadawcy używają pikseli śledzących, czcionek i CSS, aby rejestrować, kto i kiedy otworzył ich e-maile.",
    info_block_tracking_links_title: "Czym są linki śledzące?",
    info_block_tracking_links_description:
      "Wiadomości marketingowe dodają do swoich linków ukryte znaczniki, takie jak utm_source, fbclid i gclid. Mówią one nadawcy, z jakiej kampanii przychodzisz, i potwierdzają, że kliknięto link. Aster usuwa je z każdego linku w wiadomości, więc link nadal otwiera tę samą stronę, ale niczego nie zgłasza.",
    info_two_factor_auth_title: "Uwierzytelnianie dwuskładnikowe",
    info_two_factor_auth_description:
      "Dodaje drugą warstwę zabezpieczeń przy logowaniu. Po haśle wprowadzasz 6-cyfrowy kod z aplikacji uwierzytelniającej.",
    info_session_timeout_title: "Limit czasu sesji",
    info_session_timeout_description:
      "Automatycznie wylogowuje po okresie bezczynności. Przydatne na współdzielonych komputerach lub gdy chcesz ochrony gdy odchodzisz.",
    info_login_alerts_title: "Powiadomienia o logowaniu",
    info_login_alerts_description:
      "Wysyła e-mail za każdym razem, gdy ktoś zaloguje się na Twoje konto z nowego urządzenia lub miejsca. Dzięki temu wcześnie wykryjesz nieautoryzowany dostęp.",
    info_external_link_warnings_title: "Ostrzeżenia o zewnętrznych linkach",
    info_external_link_warnings_description:
      "Wyświetla ostrzeżenie przed otwarciem linku prowadzącego poza Aster. Pomaga wykryć próby phishingu zanim klikniesz.",
    info_auto_discover_keys_title: "Automatyczne odkrywanie kluczy",
    info_auto_discover_keys_description:
      "Podczas pisania wiadomości wyszukuje klucze publiczne odbiorców przez WKD, DANE, Autocrypt i publiczne serwery kluczy. Gdy otwierasz podpisaną wiadomość spoza Aster, klucz nadawcy jest również wyszukiwany w celu sprawdzenia podpisu, z wyjątkiem trybu blokady.",
    info_encrypt_by_default_title: "Szyfruj domyślnie",
    info_encrypt_by_default_description:
      "Automatycznie szyfruje wychodzące e-maile, gdy klucz odbiorcy pochodzi z jego własnej domeny przez WKD lub DANE albo z Autocrypt. Aster nie może zweryfikować klucza, który jest tylko na publicznym serwerze kluczy. Aby go użyć, kliknij kłódkę w wiadomości.",
    info_show_encryption_indicators_title: "Wskaźniki szyfrowania",
    info_show_encryption_indicators_description:
      "Wyświetla ikonę kłódki przy e-mailach, wskazując, czy wiadomość jest zaszyfrowana, podpisana, czy żadne z tych, dzięki czemu od razu widzisz, co jest chronione.",
    info_force_dark_mode_title: "Tryb ciemny dla e-maili",
    info_force_dark_mode_description:
      "Gdy Aster używa ciemnego motywu, przepisuje style e-maili na ciemne tło i jasny tekst. Przydatne gdy jasne białe e-maile męczą Twoje oczy.",
    info_undo_send_title: "Cofnij wysyłanie",
    info_undo_send_description:
      "Daje Ci chwilę na anulowanie e-maila po jego wysłaniu. Nic nie zostanie wysłane, dopóki licznik nie dobiegnie końca.",
    info_spam_sensitivity_title: "Czułość na spam",
    info_spam_sensitivity_description:
      "Wysoka wychwytuje więcej spamu, ale czasem może oznaczyć prawdziwe e-maile. Niska przepuszcza więcej wiadomości przy mniejszej liczbie fałszywych alarmów. Średnia sprawdza się u większości osób.",
    info_conversation_grouping_title: "Grupowanie konwersacji",
    info_conversation_grouping_description:
      "Grupuje e-maile z tym samym tematem w jeden wątek. Ułatwia śledzenie rozmowy.",
    one_click_unsubscribe_supported: "Obsługiwane wypisanie jednym kliknięciem",
    open_unsubscribe_page: "Otwórz stronę wypisania",
    font_size: "Rozmiar tekstu",
    vision: "Wzrok",
    color_vision: "Widzenie kolorów",
    reading: "Czytanie",
    motion_layout: "Ruch i układ",
    high_contrast: "Wysoki kontrast",
    high_contrast_description: "Zwiększ kontrast między tekstem a tłem",
    reduce_transparency: "Zmniejsz przezroczystość",
    reduce_transparency_description:
      "Usuń efekty rozmycia i zwiększ krycie nakładek",
    underline_links: "Podkreśl linki",
    underline_links_description:
      "Zawsze podkreślaj linki dla łatwiejszej identyfikacji",
    dyslexia_friendly_font: "Czcionka przyjazna dla dyslektyków",
    dyslexia_friendly_font_description:
      "Użyj OpenDyslexic, kroju pisma zaprojektowanego dla czytelności",
    text_spacing: "Odstępy tekstu",
    text_spacing_description:
      "Zwiększ wysokość linii, odstępy między literami i wyrazami",
    reduce_motion: "Zmniejsz ruch",
    reduce_motion_description: "Minimalizuj animacje i przejścia",
    compact_mode: "Tryb kompaktowy",
    compact_mode_description: "Wyświetlaj więcej treści z mniejszymi odstępami",
    enable_shortcuts_description:
      "Używaj skrótów klawiszowych w całej aplikacji",
    font_size_small: "Mały",
    font_size_default: "Domyślny",
    font_size_large: "Duży",
    font_size_extra_large: "Bardzo duży",
    colorblind_none: "Brak",
    colorblind_deuteranopia: "Deuteranopia (zielono-czerwona)",
    colorblind_tritanopia: "Tritanopia (niebiesko-żółta)",
    colorblind_achromatopsia: "Skala szarości",
    create_email_alias: "Utwórz alias e-mail",
    email_aliases: "Aliasy e-mail",
    custom_domains_label: "Domeny niestandardowe",
    standard_aliases: "Standardowe",
    create_alias: "Utwórz alias",
    alias_address: "Adres aliasu",
    generate_random: "Generuj losowo",
    alias_copied: "Alias skopiowany do schowka",
    address_copied: "Adres skopiowany do schowka",
    set_as_primary: "Ustaw jako adres główny",
    primary_badge: "Główny",
    primary_address_label: "Adres główny",
    change_address: "Zmień adres",
    address_change_title: "Zmień swój adres",
    address_change_intro_lead:
      "Przeczytaj, co się zmieni, przed kontynuowaniem.",
    address_change_keep_old_title: "Zachowujesz {{email}}",
    address_change_keep_old_body:
      "Wiadomości wysłane na ten adres nadal trafiają do Twojej skrzynki, a Ty nadal możesz się nim logować na każdym urządzeniu.",
    address_change_no_limit_title: "Twój stary adres nadal należy do Ciebie",
    address_change_no_limit_body:
      "Nie wlicza się do limitu aliasów, nikt inny nie może go przejąć i nie można go usunąć.",
    address_change_once_title: "Jedna zmiana na 30 dni",
    address_change_once_body: "Po tej zmianie kolejną wykonasz {{date}}.",
    address_change_effect_alias_title: "{{email}} przestaje być aliasem",
    address_change_effect_alias_body:
      "Reguły, przekierowania, podpisy i aliasy odwrotne ustawione dla tego aliasu zostają usunięte. Wiadomości wysyłane na ten adres nadal docierają, teraz jako Twój adres główny.",
    address_change_permanent_title: "Nie możesz tego cofnąć",
    address_change_permanent_body:
      "{{email}} nie może ponownie zostać Twoim adresem głównym.",
    address_change_pick_title: "Wybierz nowy adres",
    address_change_use_alias: "Użyj jednego ze swoich aliasów",
    address_change_alias_placeholder: "Wybierz alias",
    address_change_alias_search: "Szukaj aliasów",
    address_change_alias_no_results: "Żaden alias nie pasuje do wyszukiwania.",
    address_change_use_new: "Wybierz nowy adres",
    address_change_name_rule:
      "Użyj od 3 do 40 liter, cyfr lub kropek. Kropka nie może zaczynać ani kończyć adresu, a kropki nie mogą się powtarzać.",
    address_change_name_placeholder: "twojanazwa",
    primary_address_info:
      "Plany Supernova i Family pozwalają zmieniać adres raz na 30 dni. Twój stary adres nadal należy do Ciebie: wciąż odbiera pocztę i nadal służy do logowania.",
    primary_address_info_new_domain:
      "Jeśli Twoje konto powstało przed uruchomieniem aster.me, możesz raz bezpłatnie zmienić adres na aster.me, w dowolnym planie. Plany Supernova i Family pozwalają zmieniać adres raz na 30 dni. Twój stary adres nadal należy do Ciebie: wciąż odbiera pocztę i nadal służy do logowania.",
    address_change_checking: "Sprawdzanie dostępności",
    address_change_available: "{{email}} jest dostępny",
    address_change_unavailable: "{{email}} jest niedostępny",
    address_change_same_as_current: "To już jest Twój adres",
    address_change_check_failed:
      "Nie udało się sprawdzić tego adresu. Spróbuj ponownie za chwilę.",
    address_change_review_title: "Sprawdź zmianę",
    address_change_from: "Teraz",
    address_change_to: "Po zmianie",
    address_change_effect_sending:
      "Wiadomości, które wysyłasz, pochodzą z {{email}}.",
    address_change_effect_key:
      "Twój klucz szyfrowania pozostaje ten sam i zyskuje {{email}} jako drugą tożsamość.",
    address_change_effect_signed_in: "Pozostajesz zalogowany wszędzie.",
    address_change_effect_final:
      "Zmiana jest ostateczna. Aby kontynuować, wpisz nowy adres.",
    address_change_type_to_confirm: "Wpisz {{email}}, aby potwierdzić",
    address_change_password_title: "Potwierdź, że to Ty",
    address_change_password_body: "Aby kontynuować, wprowadź hasło.",
    address_change_code_resent: "Wysłano nowy kod.",
    address_change_code_title: "Wprowadź kod potwierdzający",
    address_change_code_inbox_tab:
      "Przejście do skrzynki otwiera ją w nowej karcie, a to okno pozostaje otwarte.",
    address_change_resume: "Dokończ zmianę adresu",
    address_change_code_body:
      "Sprawdź {{email}} i znajdź 6-cyfrowy kod. Wygasa po 15 minutach.",
    address_change_code_label: "Kod potwierdzający",
    address_change_done_title: "Twój adres to teraz {{email}}",
    address_change_done_body:
      "{{email}} nadal odbiera pocztę i nadal Cię loguje.",
    address_change_done_partial:
      "Twój adres został zmieniony, ale klucz szyfrowania nie zakończył aktualizacji. Do tego czasu nowy adres nie znajduje się na kluczu.",
    address_change_updating_key: "Aktualizowanie klucza szyfrowania",
    address_change_failed: "Nie udało się zmienić adresu. Spróbuj ponownie.",
    address_change_code_too_many:
      "Zbyt wiele błędnych kodów. Aby otrzymać nowy kod, rozpocznij zmianę od nowa.",
    address_change_code_expired:
      "Ten kod wygasł. Aby otrzymać nowy, rozpocznij zmianę od nowa.",
    address_change_taken_now: "Ten adres zostal wlasnie zajety. Wybierz inny.",
    address_change_code_invalid: "Ten kod jest nieprawidłowy.",
    address_change_locked_plan:
      "Zmiana adresu to funkcja planów Supernova i Family.",
    address_change_locked_cooldown: "Adres możesz zmienić ponownie {{date}}.",
    address_change_locked_cooldown_unknown:
      "Adres zmieniono w ciągu ostatnich 30 dni, więc nie możesz go jeszcze zmienić ponownie.",
    address_change_once_unknown: "Po tej zmianie kolejną wykonasz za 30 dni.",
    address_change_free_title: "Twoje przejście na aster.me jest bezpłatne",
    address_change_free_body:
      "Możesz to zrobić raz, w dowolnym planie. Późniejsze zmiany podlegają limitowi Twojego planu.",
    address_change_free_info:
      "Możesz raz bezpłatnie zmienić adres na aster.me, w dowolnym planie. Twój stary adres nadal należy do Ciebie: wciąż odbiera pocztę i nadal służy do logowania.",
    address_change_password_wrong: "To hasło jest nieprawidłowe.",
    address_change_not_eligible: "Teraz nie możesz zmienić swojego adresu.",
    address_change_too_many_requests:
      "Rozpoczęto zbyt wiele zmian adresu. Spróbuj ponownie za godzinę.",
    address_change_resend_too_soon:
      "Odczekaj chwilę, zanim poprosisz o kolejny kod.",
    address_change_send_failed:
      "Nie udało się wysłać kodu. Spróbuj ponownie za kilka minut.",
    address_change_invalid_address:
      "Ten adres jest nieprawidłowy. Wybierz inny.",
    address_change_locked_account_kind:
      "Adres mogą zmienić tylko konta osobiste.",
    address_change_locked_custom_domain:
      "Adresów w Twojej własnej domenie nie można zmienić w tym miejscu.",
    address_change_locked_unavailable: "Zmiana adresu jest teraz niedostępna.",
    address_change_eligibility_failed:
      "Nie udało się sprawdzić, czy możesz zmienić swój adres.",
    address_change_domain_label: "Domena",
    primary_address_set: "Zaktualizowano adres główny",
    primary_address_reset: "Przywróć domyślny adres",
    also_receives_at: "Odbiera również na {{email}}",
    alias_grace_days: "{{days}}d pozostało",
    domain_grace_days: "{{days}}d pozostało",
    domain_grace_upgrade_hint: "Ulepsz plan, aby zachować tę domenę aktywną",
    domain_shared_by: "Udostępniona przez {{owner}}",
    domain_shared_hint:
      "Ta domena należy do innego członka Twojego planu Rodzinnego. Tylko właściciel może zmienić jej ustawienia.",
    domain_shared_label: "Udostępniona",
    alias_reserved: "Zarezerwowany",
    alias_original_label: "Pierwotny adres",
    alias_original_hint:
      "Nie wlicza się do limitu aliasów i pozostaje włączony, aby nadal docierała do niego poczta.",
    alias_grace_upgrade_hint: "Ulepsz plan, aby zachować ten alias aktywnym",
    alias_reserved_upgrade_hint:
      "Ulepsz plan, aby ponownie aktywować ten alias",
    invalid_address: "Wpisz prawidłowy adres e-mail.",
    alias_already_taken: "Ten alias jest już używany. Wybierz inny.",
    alias_create_failed:
      "Nie udało się utworzyć tego aliasu. Spróbuj ponownie. Pozostałe aliasy są bez zmian.",
    alias_generate_failed:
      "Nie udało się wygenerować aliasu. Spróbuj ponownie.",
    alias_invalid:
      "Ten alias jest nieprawidłowy. Używaj tylko liter, cyfr, kropek, podkreśleń i myślników.",
    domain_not_available: "Ta domena nie jest obecnie dostępna. Wybierz inną.",
    failed_create_address:
      "Nie udało się zapisać tego adresu. Spróbuj ponownie.",
    domain_limit_reached: "Osiągnięto limit domen",
    add_custom_domain: "Dodaj domenę niestandardową",
    domain_name_label: "Nazwa domeny",
    invalid_domain: "Wpisz prawidłową domenę.",
    failed_add_domain:
      "Nie udało się dodać tej domeny. Spróbuj ponownie. Pozostałe domeny są bez zmian.",
    configure_dns_for: "Skonfiguruj DNS dla {{domain}}",
    dns_instruction_login:
      "Zaloguj się do rejestratora domeny lub dostawcy DNS",
    dns_instruction_navigate: "Przejdź do zarządzania DNS dla swojej domeny",
    dns_instruction_add_txt:
      "Dodaj nowy rekord TXT z hostem i wartością podanymi poniżej",
    dns_instruction_save_wait: "Zapisz zmiany i poczekaj na propagację",
    dns_instruction_add_mx: "Dodaj nowy rekord MX w ustawieniach DNS",
    dns_instruction_set_priority:
      "Ustaw priorytet i serwer pocztowy jak podano poniżej",
    dns_instruction_save: "Zapisz zmiany",
    dns_instruction_add_txt_settings:
      "Dodaj nowy rekord TXT w ustawieniach DNS",
    dns_instruction_set_spf: "Ustaw wartość na rekord SPF podany poniżej",
    dns_instruction_merge_spf:
      "Jeśli masz już rekord SPF, dodaj dyrektywę include: do istniejącego rekordu",
    dns_instruction_set_dkim: "Ustaw wartość na klucz DKIM podany poniżej",
    dns_instruction_set_dmarc_host:
      "Skopiuj nazwę hosta podaną poniżej do pola hosta",
    dns_instruction_set_dmarc_value:
      "Ustaw wartość na politykę DMARC podaną poniżej",
    edit_external_account: "Edytuj konto zewnętrzne",
    add_external_account: "Dodaj konto zewnętrzne",
    edit_account: "Edytuj konto",
    save_account: "Zapisz konto",
    update_account_button: "Zaktualizuj konto",
    security_manual: "Ręczne",
    security_auto: "Automatyczne",
    security_implicit: "Niejawne",
    security_none_warning:
      "Bez szyfrowania Twoje hasło i poczta mogą być przesyłane bez ochrony między Aster a innym dostawcą.",
    security_none: "Brak",
    email_required: "Wpisz adres e-mail.",
    valid_email_required:
      "Wpisz prawidłowy adres e-mail, na przykład nazwa@example.com.",
    incoming_server_required: "Wpisz serwer poczty przychodzącej.",
    private_address_error:
      "Wpisz publiczny serwer pocztowy, a nie adres lokalny ani prywatny. Użyj publicznej nazwy hosta podanej przez dostawcę.",
    username_required: "Wpisz nazwę użytkownika dla tego konta.",
    password_required: "Wpisz hasło dla tego konta.",
    connection_timeout_error: "Wpisz limit czasu od 5 do 120 sekund.",
    fill_server_first:
      "Aby przetestować połączenie, najpierw wpisz serwer, nazwę użytkownika i hasło.",
    fill_smtp_first:
      "Aby przetestować serwer wychodzący, najpierw wpisz jego dane.",
    fill_connection_first:
      "Aby przetestować połączenie, najpierw wpisz dane połączenia.",
    connection_test_failed:
      "Test połączenia nie powiódł się. Sprawdź serwer, port i hasło poniżej. Zapisane połączenie pozostaje bez zmian.",
    account_updated: "Konto zaktualizowane",
    account_added: "Konto dodane",
    account_settings_not_saved:
      "Konto zapisane, ale ustawienia synchronizacji i zaawansowane nie zostały zapisane",
    failed_update_account:
      "Nie udało się zaktualizować tego konta. Spróbuj ponownie. Wcześniejsze ustawienia nadal obowiązują.",
    failed_add_account: "Nie udało się dodać tego konta. Spróbuj ponownie.",
    switch_failed: "Nie udało się przełączyć konta. Spróbuj ponownie.",
    unexpected_error: "Coś poszło nie tak. Spróbuj ponownie.",
    failed_sync:
      "Synchronizacja nie została zakończona. Aster Mail automatycznie spróbuje ponownie, a poczta po obu stronach jest bezpieczna.",
    failed_delete_emails_external:
      "Nie udało się usunąć tych wiadomości z połączonego konta. Spróbuj ponownie.",
    failed_fetch_folders_external:
      "Nie udało się wczytać folderów z połączonego konta. Spróbuj ponownie.",
    external_sign_in_rejected:
      "Serwer poczty nie zaakceptował tej nazwy użytkownika i hasła. Sprawdź je ponownie. Jeśli dostawca wymaga hasła do aplikacji, wpisz je zamiast zwykłego hasła.",
    external_mailbox_access_off:
      "Dostawca poczty zaakceptował logowanie, ale nie otworzył skrzynki. Aby korzystać z tego konta, włącz dostęp IMAP w ustawieniach konta pocztowego, a następnie spróbuj ponownie.",
    external_server_unreachable:
      "Aster Mail nie może połączyć się z tym serwerem poczty. Sprawdź nazwę serwera, port i ustawienie zabezpieczeń, a potem spróbuj ponownie.",
    external_reconnect_required:
      "Dostawca nie akceptuje już zapisanego logowania do tego konta. Aby dalej z niego korzystać, połącz konto ponownie.",
    external_message_rejected:
      "Serwer poczty tego konta odmówił wysłania tej wiadomości.",
    external_send_reconnect_required:
      "Aby wysyłać z tego konta, połącz je ponownie i zezwól Aster Mail na wysyłanie poczty.",
    external_provider_not_ready:
      "Twój dostawca zaakceptował logowanie, ale nie otworzył jeszcze skrzynki pocztowej dla Aster Mail. Poczekaj kilka minut i spróbuj ponownie.",
    oauth_folder_picker_title: "Wybierz foldery do synchronizacji",
    oauth_folder_picker_description:
      "Aster Mail kopiuje wiadomości tylko z wybranych folderów. Skrzynka odbiorcza jest już zaznaczona.",
    oauth_folder_picker_load_failed:
      "Nie udało się wczytać folderów tego konta.",
    oauth_folder_picker_none_selected: "Wybierz co najmniej jeden folder.",
    oauth_folder_picker_start: "Rozpocznij synchronizację",
    show_password_toggle: "Pokaż hasło",
    hide_password_toggle: "Ukryj hasło",
    hide_smtp_password: "Ukryj hasło SMTP",
    show_smtp_password: "Pokaż hasło SMTP",
    please_enter_password: "Wpisz hasło, aby kontynuować.",
    please_enter_2fa_code: "Wpisz aktualny kod z aplikacji uwierzytelniającej.",
    invalid_2fa_code:
      "Ten kod nie pasuje. Wpisz aktualny kod z aplikacji uwierzytelniającej.",
    incorrect_password_error:
      "Nieprawidłowe hasło. Spróbuj ponownie. Twoje konto nie jest zablokowane.",
    failed_retrieve_auth:
      "Nie udało się wczytać danych logowania. Spróbuj ponownie.",
    failed_verify_password: "Nieprawidłowe hasło. Spróbuj ponownie.",
    failed_export_private_key:
      "Nie udało się wyeksportować klucza. Spróbuj ponownie. Twój klucz jest bez zmian.",
    type_regenerate: "Wpisz regenerate",
    client_side_encryption: "Szyfrowanie po stronie klienta",
    client_side_encryption_description:
      "Całe szyfrowanie odbywa się w Twojej przeglądarce, zanim dane opuszczą urządzenie",
    zero_knowledge_storage: "Magazyn zero-access",
    zero_knowledge_storage_description:
      "Przechowywana poczta jest szyfrowana kluczami, które masz tylko Ty.",
    email_content_attachments: "Treść e-maili i załączniki",
    folder_names_structure: "Nazwy folderów i struktura",
    drafts_signatures: "Szkice i podpisy",
    contact_information_label: "Informacje kontaktowe",
    auto_discover_keys_description:
      "Podczas pisania wyszukuj klucze odbiorców przez WKD, DANE i serwery kluczy",
    key_published_wkd: "Klucz opublikowany w WKD",
    key_removed_wkd: "Klucz usunięty z WKD",
    failed_publish_wkd:
      "Nie udało się opublikować klucza publicznego w publicznym katalogu. Spróbuj ponownie. Twoje klucze są bez zmian.",
    failed_remove_wkd:
      "Nie udało się usunąć klucza z publicznego katalogu. Spróbuj ponownie.",
    key_published_keyserver: "Klucz opublikowany na serwerze kluczy",
    keyserver_publish_unconfirmed:
      "Wysłano żądanie publikacji, ale nie udało się potwierdzić jego stanu.",
    failed_publish_keyserver:
      "Nie udało się opublikować klucza publicznego na serwerze kluczy. Spróbuj ponownie.",
    mailto_unregister_manual:
      "Aby Aster Mail przestał otwierać odnośniki mailto, usuń procedurę obsługi w ustawieniach przeglądarki.",
    failed_save_setting:
      "Nie udało się zapisać tego ustawienia. Spróbuj ponownie.",
    keys_cannot_remove_keyservers:
      "Klucza opublikowanego na publicznym serwerze kluczy nie można usunąć. Przemyśl to dokładnie przed publikacją.",
    copied_to_clipboard: "Skopiowano do schowka",
    category_storage_limits: "Magazyn i limity",
    category_email_features: "Funkcje e-mail",
    category_organization: "Organizacja",
    category_security_plans: "Bezpieczeństwo",
    category_privacy: "Prywatność",
    category_import_export: "Import i eksport",
    category_support: "Wsparcie",
    category_apps_integrations: "Aplikacje i integracje",
    feature_secure_storage: "Bezpieczny magazyn",
    feature_max_attachment: "Maks. rozmiar załącznika",
    feature_daily_send_limit: "Dzienny limit wysyłania",
    feature_email_retention: "Przechowywanie e-maili",
    feature_e2e_encryption: "Szyfrowanie end-to-end",
    feature_zero_knowledge: "Architektura zero-access",
    feature_email_aliases: "Aliasy e-mail",
    feature_custom_domains: "Domeny niestandardowe",
    feature_scheduled_sending: "Planowane wysyłanie",
    feature_undo_send: "Cofnij wysyłanie",
    feature_read_receipts: "Potwierdzenia odczytu",
    feature_email_templates: "Szablony e-mail",
    feature_auto_responder: "Automatyczna odpowiedź",
    feature_smart_folders: "Inteligentne foldery",
    feature_advanced_search: "Zaawansowane wyszukiwanie",
    feature_contacts: "Kontakty",
    feature_contact_groups: "Grupy kontaktów",
    feature_two_factor: "Uwierzytelnianie dwuskładnikowe",
    feature_recovery_codes: "Kody odzyskiwania",
    feature_password_folders: "Foldery chronione hasłem",
    feature_session_management: "Zarządzanie sesjami",
    feature_login_notifications: "Powiadomienia o logowaniu",
    feature_encrypted_exports: "Zaszyfrowane eksporty",
    feature_hardware_key: "Obsługa klucza sprzętowego",
    feature_no_ads: "Bez reklam",
    feature_no_tracking: "Bez śledzenia",
    feature_anonymous_signup: "Anonimowa rejestracja",
    feature_tor_support: "Obsługa Tor",
    feature_link_tracking: "Ochrona przed śledzeniem linków",
    feature_remote_image_blocking: "Blokowanie zdalnych obrazów",
    feature_import_gmail: "Import z Gmail",
    feature_import_outlook: "Import z Outlook",
    feature_export_emails: "Eksport e-maili",
    feature_export_contacts: "Eksport kontaktów",
    feature_help_center: "Dostęp do centrum pomocy",
    feature_community_forum: "Forum społeczności",
    feature_email_support: "Wsparcie przez e-mail",
    feature_priority_support: "Wsparcie priorytetowe",
    feature_response_time: "Czas odpowiedzi",
    feature_web_app: "Aplikacja webowa",
    feature_android_app: "Aplikacja na Androida",
    feature_desktop_app: "Aplikacja desktopowa",
    feature_browser_extension: "Rozszerzenie przeglądarki",
    feature_caldav: "Aster Calendar",
    feature_labels: "Etykiety",
    feature_mbox_import: "Import MBOX",
    feature_two_factor_auth: "Uwierzytelnianie dwuskładnikowe",
    feature_password_protected_folders: "Foldery chronione hasłem",
    feature_link_tracking_protection: "Ochrona przed śledzeniem linków",
    feature_ios_app: "Aplikacja na iOS",
    feature_imap_smtp: "Dostęp IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Dostęp API",
    feature_100_emails: "100 e-maili",
    feature_200_emails: "200 e-maili",
    feature_500_emails: "500 e-maili",
    feature_10_seconds: "10 sekund",
    feature_30_seconds: "30 sekund",
    feature_60_seconds: "60 sekund",
    feature_30_days: "30 dni",
    feature_1_year: "1 rok",
    feature_48_hours: "48 godzin",
    feature_24_hours: "24 godziny",
    plan_personal: "Osobisty",
    plan_starter: "Startowy",
    plan_pro: "Pro",
    plan_free: "Darmowy",
    per_month: "/miesiąc",
    for_life: "na zawsze",
    back_to_plans: "Powrót do planów",
    compare_all_features: "Porównaj wszystkie funkcje",
    continue_with_plan: "Kontynuuj z {{plan}}",
    select_your_plan: "Wybierz swój plan",
    plan_features: "Funkcje {{plan}}",
    all_plans_include_privacy:
      "Wszystkie plany zawierają nasze podstawowe funkcje prywatności i bezpieczeństwa.",
    upgrade_downgrade_anytime:
      "Ulepsz lub obniż plan w dowolnym momencie w ustawieniach.",
    features: "Funkcje",
    protect_folder: "Chroń folder",
    unlock_folder: "Odblokuj folder",
    change_folder_password: "Zmień hasło",
    remove_folder_password: "Usuń hasło",
    folder_password: "Hasło folderu",
    set_password: "Ustaw hasło",
    unlock_button: "Odblokuj",
    update_password_button: "Zaktualizuj hasło",
    remove_protection: "Usuń ochronę",
    submit: "Wyślij",
    enter_strong_password: "Wprowadź silne hasło",
    re_enter_password: "Wprowadź ponownie hasło",
    keep_saved_password: "Pozostaw puste, aby zachować zapisane hasło",
    enter_your_password: "Wprowadź hasło",
    enter_current_password_folder: "Wprowadź aktualne hasło",
    enter_new_password_folder: "Wprowadź nowe hasło",
    re_enter_new_password: "Wprowadź ponownie nowe hasło",
    enter_password_to_confirm: "Wprowadź hasło, aby potwierdzić",
    password_min_8: "Użyj co najmniej 8 znaków.",
    passwords_do_not_match_folder:
      "Hasła nie pasują do siebie. Wpisz je ponownie.",
    choose_stronger_password:
      "To hasło jest słabe. Użyj dłuższego lub bardziej zróżnicowanego hasła.",
    enter_password_required: "Wpisz hasło, aby kontynuować.",
    enter_current_password_required: "Wpisz aktualne hasło.",
    new_password_min_8: "Użyj co najmniej 8 znaków.",
    new_passwords_do_not_match:
      "Hasła nie pasują do siebie. Wpisz je ponownie.",
    choose_stronger_new_password:
      "To hasło jest słabe. Użyj dłuższego lub bardziej zróżnicowanego hasła.",
    enter_password_confirm_required: "Wpisz hasło, aby kontynuować.",
    no_password_recovery_title: "Tego hasła nie można odzyskać.",
    no_password_recovery_desc:
      "Jeśli zapomnisz to hasło, nikt nie odzyska tego folderu za Ciebie. Przechowuj je w bezpiecznym miejscu.",
    folder_protected_desc:
      "Ten folder jest chroniony. Wprowadź hasło, aby uzyskać dostęp do jego zawartości.",
    remove_protection_warning_title: "Usuń hasło tego folderu",
    remove_protection_warning_desc:
      "Po tej zmianie każdy zalogowany na Twoim koncie będzie mógł czytać ten folder bez oddzielnego hasła. Upewnij się, że samo konto jest dobrze zabezpieczone.",
    password_strength_label: "Siła hasła",
    all_emails_conversations: "Wszystkie e-maile i rozmowy",
    drafts_templates: "Szkice i szablony",
    custom_folders_labels: "Niestandardowe foldery i etykiety",
    contacts_address_book: "Kontakty i książka adresowa",
    account_preferences_settings: "Preferencje konta i ustawienia",
    encryption_keys_security: "Klucze szyfrowania i dane bezpieczeństwa",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Wpisz {word} tutaj",
    enter_your_password_placeholder: "Wprowadź hasło",
    macos: "macOS",
    windows_linux: "Windows / Linux",
    font_size_description:
      "Zmienia rozmiar tekstu wiadomości e-mail i części tekstu w aplikacji. Aby powiększyć wszystko, użyj powiększenia w przeglądarce.",
    font_size_reset: "Resetuj",
    font_size_decrease: "Mniejszy tekst",
    font_size_increase: "Większy tekst",
    font_size_description_desktop:
      "Zmienia rozmiar tekstu wiadomości e-mail i części tekstu w aplikacji. Aby powiększyć wszystko, zmień Rozmiar interfejsu w sekcji Wygląd.",
    interface_zoom: "Rozmiar interfejsu",
    interface_zoom_description:
      "Powiększa lub zmniejsza tekst, ikony i odstępy w całej aplikacji.",
    interface_zoom_shortcut:
      "Aby zmienić rozmiar za pomocą klawiatury, naciśnij Ctrl+Plus lub Ctrl+Minus. Aby przywrócić domyślny rozmiar, naciśnij Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Aby zmienić rozmiar za pomocą klawiatury, naciśnij Command+Plus lub Command+Minus. Aby przywrócić domyślny rozmiar, naciśnij Command+0.",
    vision_description: "Ustawienia poprawy widoczności i kontrastu",
    color_vision_description:
      "Zastosuj filtry kolorów, aby dostosować interfejs do zaburzeń widzenia kolorów",
    reading_description: "Dostosuj czcionkę i odstępy, aby poprawić czytelność",
    motion_layout_description: "Kontroluj animacje i gęstość interfejsu",
    keyboard_shortcuts_description:
      "Użyj skrótów klawiszowych do typowych akcji",
    manage_encryption_description:
      "Zarządzaj kluczami szyfrowania i odzyskiwaniem konta",
    password_required_title: "Wymagane hasło",
    enter_password_view_settings:
      "Wprowadź hasło, aby wyświetlić ustawienia szyfrowania",
    created_date: "Utworzono {{date}}",
    export_public_key_label: "Eksportuj klucz publiczny",
    export_private_key_label: "Eksportuj klucz prywatny",
    export_private_key_warning:
      "Przechowuj plik w bezpiecznym miejscu i nigdy go nie udostępniaj. Każdy, kto go ma, może czytać twoją pocztę.",
    export_two_factor_hint:
      "Twoje konto używa uwierzytelniania dwuskładnikowego. Wpisz aktualny kod z aplikacji uwierzytelniającej, aby kontynuować.",
    verify_identity_export:
      "Zweryfikuj swoją tożsamość, aby wyeksportować klucz prywatny",
    two_fa_code_label: "Kod 2FA",
    codes_remaining_count: "{{remaining}} z {{total}} pozostało",
    codes_used_count: "{{used}} użytych",
    running_low_warning:
      "Kończą Ci się kody odzyskiwania. Wygeneruj nowy zestaw i przechowuj go w bezpiecznym miejscu.",
    download_pdf: "Pobierz PDF",
    regenerate_codes_label: "Wygeneruj ponownie kody",
    regenerate_codes_warning:
      "Obecne kody odzyskiwania przestają działać w chwili wygenerowania nowych. Zapisz nowy zestaw w bezpiecznym miejscu, zanim zamkniesz to okno. Wpisz",
    end_to_end_encrypted: "Szyfrowane end-to-end",
    all_data_protected:
      "Przechowywana poczta jest szyfrowana kluczami, które masz tylko Ty. Aster widzi dane o dostarczaniu, takie jak adresy i godziny.",
    pgp_compatible: "Kompatybilne z PGP",
    pgp_compatible_description:
      "Wysyłaj szyfrowane e-maile do każdego, kto używa PGP.",
    emails_decrypted: "Odszyfrowane e-maile",
    last_decryption: "Ostatnie odszyfrowanie",
    encryption_behavior: "Zachowanie szyfrowania",
    control_encryption_description:
      "Kontroluj sposób stosowania szyfrowania do e-maili",
    encryption_title: "Szyfrowanie",
    alias_limit_all_used:
      "Użyto {{used}} z {{count}} aliasów w bieżącym planie.",
    alias_forwards_description:
      "Utwórz nowy adres, który przekierowuje do Twojej skrzynki.",
    address_label: "Adres",
    display_name_sender_note:
      "Wyświetlana jako nazwa nadawcy, gdy odpowiadasz z tego aliasu.",
    aliases_description:
      "Utwórz alternatywne adresy e-mail, które przekierowują do Twojej głównej skrzynki. Użyj ich do ochrony prywatności lub organizowania poczty przychodzącej.",
    twin_address_reserved: "Zarezerwowany dla Ciebie",
    twin_address_available: "Dostępny dla Ciebie",
    twin_address_reserved_multiple:
      "Zarezerwowany dla Ciebie w {{ count }} domenach",
    twin_address_create: "Utwórz alias",
    twin_address_dismiss: "Odrzuć",
    custom_domain_addresses_note:
      "Możesz również tworzyć adresy na zweryfikowanych domenach niestandardowych.",
    alias_taken_try_different:
      "Ten alias jest już zajęty. Spróbuj innej nazwy.",
    upgrade_plan_more_aliases:
      "Ulepsz swój plan, aby tworzyć więcej aliasów i zyskać więcej funkcji.",
    upgrade_plan_more_domains:
      "Ulepsz swój plan, aby dodać więcej domen i zyskać więcej funkcji.",
    custom_domains_not_available: "Domeny niestandardowe niedostępne",
    no_aliases_yet:
      "Brak dodatkowych aliasów. Utwórz jeden, aby chronić swoją prywatność.",
    no_domains_yet: "Brak domen niestandardowych",
    add_first_domain: "Dodaj swoją pierwszą domenę własną, aby rozpocząć",
    continue_setup: "Kontynuuj konfigurację",
    verified_count: "{{count}}/5 zweryfikowanych",
    domain_receives_mail_send_pending:
      "Odbiera pocztę. Aby z niej wysyłać, dokończ konfigurację.",
    used_count: "{{current}} / {{max}} wykorzystanych",
    domains_usage_tip:
      "Wykorzystano {{current}} z {{max}} domen w Twoim planie.",
    domains_app_what_you_can_do: "Co możesz zrobić",
    domains_app_know_heading: "Warto wiedzieć",
    domains_app_know_middleman_title: "Aster zajmuje się rejestratorem za Ciebie",
    domains_app_know_middleman_desc:
      "Aster rejestruje Twoją domenę i zarządza nią przez NameSilo, rejestratora akredytowanego przez ICANN. Masz do czynienia tylko z Aster i nigdy nie potrzebujesz osobnego konta u rejestratora.",
    domains_app_know_privacy_title: "Twoje dane pozostają prywatne",
    domains_app_know_privacy_desc:
      "Aster nie ujawnia Twoich danych kontaktowych w publicznym WHOIS, jeśli rejestr na to pozwala. Kilka rozszerzeń wymaga publicznych danych i tam Aster nie może ich ukryć.",
    domains_app_know_accurate_title: "Dane rejestracyjne muszą być prawdziwe",
    domains_app_know_accurate_desc:
      "Zasady ICANN wymagają prawdziwych danych kontaktowych dla każdej domeny. Domena z fałszywymi danymi może zostać zawieszona.",
    domains_app_know_transfer_title: "Nowe domeny są zablokowane przez 60 dni",
    domains_app_know_transfer_desc:
      "Zasady ICANN blokują każdą nową rejestrację i każdy transfer na 60 dni. Po tym czasie możesz przenieść domenę do innego rejestratora.",
    domains_app_know_renew_title: "Dzięki odnowieniom Twoje adresy działają",
    domains_app_know_renew_desc:
      "Cenę odnowienia widzisz przed zapłatą. Jeśli domena wygaśnie, jej strona internetowa i adresy e-mail przestaną działać, dlatego włącz automatyczne odnawianie lub odnów ją samodzielnie.",
    domains_app_know_refund_title: "Rejestracje są ostateczne",
    domains_app_know_refund_desc:
      "Sprawdź nazwę przed zapłatą. Jeśli domena stanie się niedostępna, zanim Aster ją zarejestruje, automatycznie otrzymasz zwrot pieniędzy.",
    domains_app_info_dns:
      "Rekordy DNS to publiczne ustawienia, które wskazują w internecie, gdzie dostarczać Twoją pocztę i jak sprawdzić, że pochodzi od Ciebie. Rekordy MX służą do odbierania poczty. SPF, DKIM i DMARC pomagają innym serwerom ufać poczcie z Twojej domeny.",
    domains_app_info_whois:
      "WHOIS to publiczny katalog, który podaje, kto zarejestrował domenę. Aster nie ujawnia w nim Twoich danych, jeśli rejestr na to pozwala.",
    domains_app_info_icann:
      "ICANN to organizacja non-profit, która ustala zasady dotyczące nazw domen. Każdy rejestrator musi ich przestrzegać.",
    domains_app_info_lock:
      "Blokada rejestratora uniemożliwia przeniesienie domeny do innego rejestratora. ICANN wymaga jej przez pierwsze 60 dni po nowej rejestracji lub transferze.",
    domains_app_terms: "Warunki korzystania z usługi",
    domains_app_moved_note:
      "Twoje obecne domeny zostały automatycznie przeniesione do Aster Domains. Nic się nie zmieniło, to nowy interfejs dla tych samych domen.",
    domain_action_hide_records: "Ukryj rekordy DNS",
    domain_action_manage_dns: "Edytuj rekordy DNS",
    domain_action_registration: "Odnowienie i rejestracja",
    domains_app_process_heading: "Jak to działa",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Wyszukaj nazwę, przenieś domenę lub podłącz własną.",
    domains_app_step_register_title: "Zapłać i zarejestruj",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "Skonfiguruj DNS",
    domains_app_step_dns_desc: "Aster dodaje i sprawdza Twoje rekordy poczty.",
    domains_app_step_address_title: "Dodaj adresy",
    domains_app_step_address_desc:
      "Utwórz adresy w domenie i używaj ich w Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Najpierw sprawdź cenę, a następnie włącz automatyczne odnawianie.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Rejestruj domeny, zarządzaj DNS i prowadź wszystko w Aster jako swoim dostawcy DNS.",
    domains_app_register_title: "Rejestruj nowe domeny",
    domains_app_register_desc:
      "Wyszukaj domenę i kup ją. Aster skonfiguruje za Ciebie rekordy DNS poczty.",
    domains_app_transfer_title: "Przenoś domeny",
    domains_app_transfer_desc:
      "Przenieś do Aster domenę, którą już masz, i zarządzaj nią w jednym miejscu.",
    domains_app_dns_title: "Zarządzaj DNS",
    domains_app_dns_desc:
      "Edytuj rekordy, sprawdzaj konfigurację poczty i kontroluj odnowienia bez opuszczania Aster.",
    domains_app_connect_title: "Podłącz domenę, którą już masz",
    domains_app_connect_desc:
      "Zostań u swojego rejestratora i używaj domeny z adresami Aster Mail.",
    domains_app_more_note:
      "Możemy dodać do Aster Domains kolejne usługi, a niektóre z nich mogą być bezpłatne z kontem Aster.",
    domains_app_open: "Otwórz Aster Domains",
    domains_app_path_heading: "Co pasuje do Ciebie?",
    domains_app_path_own_title: "Mam już domenę",
    domains_app_path_own_desc:
      "Pozostaw ją u obecnego rejestratora. Aster pokaże rekordy DNS, które trzeba tam dodać, a następnie sprawdzi je za Ciebie.",
    domains_app_manage_cta: "Zarządzaj moimi domenami",
    domains_app_path_own_cta: "Dodaj moją domenę",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Wyszukaj nazwę i kup ją w Aster. Skonfigurujemy za Ciebie wszystkie rekordy DNS, więc nie musisz niczego kopiować.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Dowiedz się więcej",
    app_version_tip:
      "To numer Twojej obecnej wersji. Informuje, z którego wydania {{product}} korzystasz. Podaj go, gdy kontaktujesz się z pomocą techniczną, abyśmy mogli powiązać zgłoszenie z właściwym wydaniem, i sprawdź w Ustawieniach, czy jest dostępna aktualizacja.",
    alias_usage_remaining: "W Twoim planie zostało {{count}} aliasów",
    alias_usage_remaining_one: "W Twoim planie został {{count}} alias",
    alias_usage_remaining_other: "W Twoim planie zostało {{count}} aliasów",
    alias_cap_upsell_benefit:
      "{{plan}} daje Ci {{aliases}} aliasów za {{price}} miesięcznie.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} daje Ci nieograniczone aliasy za {{price}} miesięcznie.",
    alias_cap_upsell_alternative:
      "{{plan}} znosi limit aliasów, jeśli potrzebujesz więcej.",
    alias_cap_upsell_title: "Zyskaj więcej aliasów",
    alias_cap_upsell_cta: "Przejdź na {{plan}}",
    special_offer_button: "Oferta specjalna",
    special_offer_title: "Prywatna poczta o połowę taniej",
    special_offer_subtitle: "50% zniżki przez pierwsze 12 miesięcy",
    special_offer_terms: "{{percent}}% zniżki przez pierwsze {{months}} mies.",
    special_offer_price_period: "miesięcznie",
    special_offer_save_badge: "Oszczędź {{percent}}%",
    special_offer_unavailable:
      "Ta oferta nie jest już dostępna. Nadal możesz przejść na wyższy plan w standardowej cenie.",
    special_offer_checkout_error:
      "Nie udało się rozpocząć płatności. Spróbuj ponownie.",
    special_offer_was_price: "Wcześniej {{price}} miesięcznie",
    special_offer_original_price: "Cena regularna: {{price}}",
    special_offer_cta: "Odbierz {{percent}}% zniżki",
    special_offer_feature_aliases: "Nieograniczone aliasy",
    special_offer_feature_vanguard: "Zaawansowane zabezpieczenia z Vanguard",
    special_offer_feature_storage: "500 GB zaszyfrowanej przestrzeni",
    special_offer_why_body:
      "Aster to niezależna firma z małym zespołem, a Twoje wsparcie wiele dla nas znaczy. Subskrypcje utrzymują działanie usługi i pozwalają nam każdego dnia starannie rozwijać Aster. Dzięki tej ofercie łatwiej zacząć.",
    special_offer_why_label: "Dlaczego ta oferta?",
    special_offer_feature_vanguard_body:
      "Blokada aplikacji i zaawansowana ochrona prywatności.",
    special_offer_feature_domains_body:
      "Wysyłaj z adresów we własnych domenach.",
    special_offer_feature_domains: "Do 30 własnych domen",
    special_offer_feature_storage_body:
      "Miejsce na pocztę i pliki z wielu lat.",
    special_offer_feature_aliases_body: "Każda witryna dostaje własny adres.",
    special_offer_fine_print:
      "Przez pierwsze {{months}} miesięcy płacisz {{offer_price}} miesięcznie. Potem plan odnawia się za {{price}} miesięcznie, dopóki nie anulujesz go w Ustawieniach.",
    special_offer_dismiss: "Nie pokazuj więcej tej oferty",
    special_offer_dismissed_toast: "Nie pokażemy tego ponownie.",
    special_offer_success_title: "Dziękujemy. Masz teraz plan Nova.",
    special_offer_success_body:
      "Dziękujemy za subskrypcję. Twoje wsparcie wiele dla nas znaczy.",
    special_offer_hero_duration: "przez {{months}} miesięcy",
    special_offer_price_period_year: "rocznie",
    special_offer_hero_duration_year: "przez pierwszy rok",
    special_offer_fine_print_year:
      "Za pierwszy rok płacisz {{offer_price}}. Potem plan odnawia się za {{price}} rocznie, dopóki nie anulujesz go w Ustawieniach.",
    special_offer_billing_period: "Okres rozliczeniowy",
    special_offer_black_friday_title:
      "Black Friday: {{percent}}% zniżki przez {{months}} miesięcy",
    special_offer_black_friday_body:
      "Wybierz dowolny plan roczny lub dowolny plan miesięczny poza Star i otrzymaj {{percent}}% zniżki przez pierwsze {{months}} miesięcy.",
    holiday_offer_hero_off: "ZNIŻKI",
    holiday_offer_hero_first_months: "przez pierwsze {{months}} mies.",
    holiday_offer_title:
      "Oferta świąteczna: {{percent}}% zniżki przez {{months}} mies.",
    holiday_offer_body:
      "Uzyskaj {{percent}}% zniżki na pierwsze {{months}} mies. dowolnego planu rocznego lub dowolnego planu miesięcznego z wyjątkiem Star.",
    holiday_offer_mode_label: "Dla kogo jest oferta",
    holiday_offer_for_me: "Dla mnie",
    holiday_offer_as_gift: "W prezencie",
    holiday_gift_choose_plan: "Wybierz plan do podarowania",
    holiday_gift_for_term: "na {{term}}",
    gift_term_1_month: "1 miesiąc",
    gift_term_3_months: "3 miesiące",
    gift_term_6_months: "6 miesięcy",
    gift_term_1_year: "1 rok",
    gift_length_label: "Długość prezentu",
    gift_star_min_term: "Dostępne od 3 miesięcy",
    gift_button_hide: "Ukryj przycisk prezentu",
    gift_button_dont_show: "Nie pokazuj więcej przycisku prezentu",
    gift_button_hidden_toast: "Przycisk prezentu jest ukryty.",
    gift_error_limit_reached:
      "Kupiono już maksymalną liczbę prezentów w tej ofercie.",
    gift_error_checkouts_open:
      "Masz kilka niedokończonych zakupów prezentów. Spróbuj ponownie później.",
    gift_error_unavailable: "Prezenty są obecnie niedostępne.",
    gift_error_already_redeemed: "Ten prezent został już wykorzystany.",
    gift_error_void: "Ten prezent nie jest już ważny.",
    gift_error_not_found:
      "Ten link z prezentem jest nieprawidłowy. Sprawdź, czy skopiowano cały link.",
    gift_error_own_purchase:
      "Nie możesz wykorzystać prezentu, który kupiono z Twojego konta. Wyślij link osobie, dla której jest przeznaczony.",
    gift_error_recipient_has_plan:
      "To konto ma już płatny plan. Aby użyć tego prezentu, zaloguj się na konto z planem bezpłatnym.",
    gift_error_generic: "Coś poszło nie tak. Spróbuj ponownie.",
    gift_status_ready: "Gotowy do wysłania",
    gift_status_redeemed: "Wykorzystany",
    gift_status_void: "Nieważny",
    gift_link_copied: "Skopiowano link z prezentem",
    gift_row_title: "{{plan}} na {{term}}",
    gift_copy_link: "Kopiuj link",
    gift_buy_unavailable: "Prezenty nie są obecnie w sprzedaży.",
    gift_purchase_received:
      "Dziękujemy za zakup. Link z prezentem pojawi się tutaj za chwilę.",
    gift_purchase_cancelled: "Anulowano płatność. Nie pobrano żadnej opłaty.",
    gift_back_to_mail: "Wróć do Mail",
    gift_page_title: "Prezenty",
    gift_page_body:
      "Wyślij każdy link osobie, dla której jest przeznaczony. Aby go zrealizować, loguje się lub tworzy konto.",
    gift_pending:
      "Trwa potwierdzanie płatności. Link z prezentem pojawi się tutaj wkrótce.",
    gift_buy_title: "Podaruj prezent",
    gift_redeem_unavailable_title: "Ten prezent jest niedostępny",
    gift_redeemed_title: "Masz teraz {{plan}}",
    gift_redeemed_body: "Prezent obejmuje okres: {{term}}.",
    gift_open_mail: "Otwórz Aster Mail",
    gift_redeem_title: "Otrzymano w prezencie Aster {{plan}}",
    gift_redeem_body:
      "Ktoś podarował Ci {{term}} Aster {{plan}}. Aby zrealizować prezent, zaloguj się na konto z planem bezpłatnym.",
    gift_redeem_cta: "Wykorzystaj prezent",
    gift_redeem_fine_print:
      "Prezent zostanie przypisany do konta, na które się zalogowano.",
    gift_create_account: "Utwórz konto",
    gift_sign_in: "Zaloguj się",
    gift_billing_entry_title: "Podaruj Aster",
    gift_billing_entry_body:
      "Kup Aster dla kogoś i wyślij link do realizacji prezentu.",
    gift_billing_entry_cta: "Podaruj prezent",
    gift_hero_line: "Podaruj Aster {{percent}}% taniej",
    gift_modal_title: "Podaruj komuś Aster",
    gift_page_headline: "Podaruj Aster {{percent}}% taniej",
    gift_recipient_benefit:
      "Otrzyma prywatną, szyfrowaną skrzynkę i kalendarz bez reklam.",
    gift_offer_ends_on: "Oferta kończy się {{date}}",
    gift_features_title: "Co daje {{plan}}",
    gift_cta_full: "Podaruj {{plan}} na {{term}} za {{price}}",
    gift_how_it_works: "Płacisz raz. Prezent nigdy się nie odnawia.",
    gift_page_lead:
      "Podaruj przyjacielowi lub bliskiej osobie prywatną pocztę i prywatny kalendarz chronione szyfrowaniem end-to-end. Wybierz plan i okres, zapłać raz i wyślij link do prezentu. Aster nie ma reklam ani inwestorów, więc każdy prezent pomaga finansować dalszy rozwój.",
    gift_history_title: "Twoje prezenty",
    special_offer_ends_in: "Kończy się za {{time}}",
    special_offer_not_on_star_monthly: "Niedostępne w planie Star miesięcznym",
    special_offer_renews_at:
      "Po {{months}} miesiącach odnawia się w cenie {{price}}",
    special_offer_prices_in_usd:
      "Ceny są podane w dolarach amerykańskich (USD), czyli w walucie, w której płacisz.",
    special_offer_success_title_plan: "Dziękujemy. Masz teraz plan {{plan}}.",
    special_offer_choose_plan: "Wybierz plan",
    plan_billing_terms:
      "Subskrypcje odnawiają się automatycznie w cenie standardowej, dopóki ich nie anulujesz. Możesz anulować w dowolnym momencie w Ustawieniach.",
    upgrade_offer_note:
      "Zniżka {{percent}}% zostanie naliczona przy płatności.",
    dns_records_for_domain: "Rekordy DNS dla tej domeny:",
    add_dns_records_description:
      "Dodaj te rekordy DNS u rejestratora domeny, aby zweryfikować własność i włączyć pocztę:",
    domains_description:
      "Dodaj własną domenę, aby tworzyć adresy i wysyłać e-maile z Twojej domeny. Zweryfikowane domeny pojawiają się w selektorze domen aliasów.",
    domains_page_description:
      "Używaj własnej domeny z Aster Mail. Dodaj domenę, którą już posiadasz, lub kup nową, a Aster Mail skonfiguruje DNS za Ciebie. Zweryfikowane domeny pojawiają się w selektorze domen aliasów.",
    domains_yours_title: "Twoje domeny",
    domains_empty_desc:
      "Z własną domeną Twój adres e-mail może wyglądać tak: ja@example.com.",
    domains_choice_own_desc:
      "Zostaw ją tam, gdzie ją kupiono. Aster pokaże Ci krok po kroku, co zmienić.",
    domains_choice_buy_desc:
      "Wyszukaj nazwę i kup ją tutaj. Aster skonfiguruje ją za Ciebie.",
    domains_add_title: "Dodaj kolejną domenę",
    domains_status_ready: "Gotowa do użycia",
    domains_status_setup: "Konfiguracja nie jest ukończona",
    domains_status_checking: "Sprawdzanie konfiguracji",
    domains_status_attention: "Wymaga uwagi. Brakuje niektórych rekordów DNS.",
    domains_status_suspended:
      "Zawieszona. Skontaktuj się z pomocą techniczną, aby ją przywrócić.",
    domains_load_failed:
      "Nie udało się wczytać Twoich domen. Nadal są na Twoim koncie.",
    add_or_buy_domain: "Dodaj lub kup domenę",
    add_domain_you_own: "Dodaj posiadaną domenę",
    buy_new_domain: "Kup nową domenę",
    search_domains_placeholder: "Szukaj w swoich domenach",
    no_matching_domains: "Żadna domena nie pasuje do wyszukiwania.",
    domains_send_receive_description:
      "Dodaj własną domenę, aby wysyłać i odbierać e-maile. Będziesz potrzebować dostępu do ustawień DNS domeny, aby ukończyć weryfikację.",
    verification_failed_retry:
      "Weryfikacja nie powiodła się. Spróbuj ponownie.",
    dns_propagation_close_note:
      "Propagacja zmian DNS może potrwać do 48 godzin. Możesz zamknąć ten kreator i zweryfikować później.",
    configure_dns_description:
      "Wykonaj każdy krok, aby skonfigurować domenę. Aster weryfikuje rekordy bezpośrednio przez DNS.",
    domain_input_description:
      "Wpisz nazwę domeny. Po jej dodaniu Aster przeprowadzi Cię przez konfigurację DNS.",
    domain_limit_all_used:
      "Wykorzystano wszystkie {{count}} domen w aktualnym planie.",
    domain_limit_all_used_one:
      "Twój obecny plan obejmuje 1 domenę i już z niej korzystasz.",
    domain_without_www_note: "Wprowadź domenę bez www lub https://",
    catch_all_label: "Adres zbiorczy",
    bimi_adj_added_title: "Dodano tytuł.",
    bimi_adj_converted_inline_styles:
      "Przekształcono style wbudowane w atrybuty.",
    bimi_adj_derived_view_box: "Dodano viewBox.",
    bimi_adj_removed_doctype: "Usunięto deklarację typu dokumentu.",
    bimi_adj_removed_editor_data: "Usunięto dane edytora.",
    bimi_adj_removed_metadata: "Usunięto metadane.",
    bimi_adj_removed_position: "Usunięto przesunięcie pozycji.",
    bimi_adj_removed_size: "Usunięto stałą szerokość i wysokość.",
    bimi_adj_removed_unsupported_attributes:
      "Usunięto nieobsługiwane atrybuty.",
    bimi_adj_set_tiny_ps_profile: "Ustawiono profil SVG na Tiny PS.",
    bimi_adjustments_title: "Aster dostosował plik do wymagań:",
    bimi_auto_checking:
      "Aster automatycznie sprawdza rekord, dopóki ta strona jest otwarta.",
    bimi_check_again: "Sprawdź ponownie",
    bimi_checking: "Sprawdzanie",
    bimi_choose_file: "Wybierz plik",
    bimi_dmarc_invalid:
      "Nie można odczytać rekordu DMARC. Zastąp go prawidłowym rekordem.",
    bimi_dmarc_missing: "Dodaj rekord DMARC z p=quarantine lub p=reject.",
    bimi_dmarc_not_enforced: "Zmień zasadę DMARC na p=quarantine lub p=reject.",
    bimi_dmarc_organization_not_enforced:
      "Zasada DMARC domeny nadrzędnej również musi mieć wartość quarantine lub reject.",
    bimi_dmarc_partial: "Usuń tag pct z rekordu DMARC lub ustaw go na 100.",
    bimi_dmarc_ready: "Twoja zasada DMARC to quarantine lub reject.",
    bimi_dmarc_subdomain_policy_none:
      "Zmień tag sp w rekordzie DMARC na quarantine lub reject.",
    bimi_drop_here: "Przeciągnij tutaj logo w formacie SVG.",
    bimi_err_doctype_entities:
      "Plik deklaruje niestandardowe encje, które są niedozwolone.",
    bimi_err_empty: "Obraz jest pusty.",
    bimi_err_external_reference:
      "Plik odwołuje się do zasobu zewnętrznego, co jest niedozwolone.",
    bimi_err_invalid_reference:
      "Plik zawiera nieprawidłowe odwołanie wewnętrzne.",
    bimi_err_invalid_value: "Plik zawiera niedozwoloną wartość atrybutu.",
    bimi_err_malformed: "Plik nie jest prawidłowym plikiem SVG.",
    bimi_err_missing_view_box:
      "Obraz nie ma atrybutu viewBox. Wyeksportuj go z atrybutem viewBox.",
    bimi_err_not_square:
      "Logo nie jest kwadratowe. Ustaw równą szerokość i wysokość.",
    bimi_err_not_svg: "Plik nie jest obrazem SVG.",
    bimi_err_not_utf8: "Plik nie jest tekstowym plikiem SVG.",
    bimi_err_raster_image:
      "Plik zawiera osadzony obraz bitmapowy. Używaj tylko kształtów wektorowych.",
    bimi_err_script_content: "Plik zawiera skrypt, który jest niedozwolony.",
    bimi_err_text_not_outlined:
      "Logo zawiera tekst. Przed eksportem przekształć tekst w krzywe.",
    bimi_err_too_complex:
      "Obraz jest zbyt złożony. Uprość go i wyeksportuj ponownie.",
    bimi_err_too_large: "Plik jest za duży.",
    bimi_err_unsupported_element: "Plik zawiera niedozwolone elementy.",
    bimi_err_unsupported_style:
      "Plik używa niedozwolonych stylów lub efektów, takich jak filtry, maski lub arkusze stylów.",
    bimi_error_domain_not_active:
      "Dokończ konfigurację tej domeny, zanim opublikujesz logo.",
    bimi_error_file_too_large: "Plik jest większy niż 64 KB.",
    bimi_error_logo_required: "Prześlij logo przed opublikowaniem.",
    bimi_error_not_svg_file: "Wybierz plik SVG.",
    bimi_error_throttled: "Poczekaj chwilę i spróbuj ponownie.",
    bimi_errors_title: "Tego pliku nie można użyć jako logo marki:",
    bimi_last_checked: "Ostatnio sprawdzono: {time}",
    bimi_logo_public_note:
      "Twoje logo jest publiczne. Każdy, kto otrzyma od Ciebie wiadomość, może je zobaczyć.",
    bimi_logo_ready: "Twoje logo spełnia wymagania.",
    bimi_managed_note:
      "Twoja domena została kupiona w Aster, więc rekord DNS zostanie dodany automatycznie.",
    bimi_preview_alt: "Podgląd logo marki",
    bimi_preview_dark: "Ciemny",
    bimi_preview_inbox_subject: "Najnowsze informacje",
    bimi_preview_inbox_title: "Jak wygląda w skrzynce odbiorczej",
    bimi_preview_light: "Jasny",
    bimi_publish: "Opublikuj logo",
    bimi_publishing: "Publikowanie",
    bimi_record_conflict:
      "Dla tej domeny istnieje inny rekord BIMI. Usuń go, aby pozostał tylko ten rekord.",
    bimi_record_external:
      "Istniejący rekord BIMI wskazuje na inny host. Zastąp go tym rekordem, aby korzystać z hostingu Aster.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "Rekord nie jest jeszcze widoczny. Zmiany DNS mogą potrwać do 48 godzin.",
    bimi_record_removed:
      "Aster nie może już znaleźć tego rekordu. Dodaj go ponownie u swojego dostawcy DNS.",
    bimi_record_published: "Rekord został opublikowany.",
    bimi_record_title: "Dodaj ten rekord u swojego dostawcy DNS",
    bimi_record_type: "Typ",
    bimi_copy_field: "Kopiuj {field}",
    bimi_record_value: "Wartość",
    bimi_replace_logo: "Zastąp logo",
    bimi_req_auth_fail:
      "Najpierw zweryfikuj rekordy SPF i DKIM dla tej domeny.",
    bimi_req_auth_ok: "SPF i DKIM są zweryfikowane.",
    bimi_req_auth_title: "Uwierzytelnianie poczty",
    bimi_req_dmarc_title: "Egzekwowanie DMARC",
    bimi_req_not_checked: "Jeszcze nie sprawdzono.",
    bimi_requirements_title: "Wymagania",
    bimi_row_attention:
      "Twoje logo zostało opublikowane, ale jedno z wymagań nie jest już spełnione.",
    bimi_row_draft:
      "Twoje logo jest gotowe. Opublikuj je, aby zacząć go używać.",
    bimi_row_external: "Ta domena ma rekord BIMI, który wskazuje na inny host.",
    bimi_row_inactive: "Dokończ konfigurację tej domeny, aby dodać logo marki.",
    bimi_row_live: "Twoje logo zostało opublikowane.",
    bimi_row_off:
      "Wyświetlaj swoje logo obok wiadomości w skrzynkach, które obsługują logo marek.",
    bimi_row_pending: "Dodaj rekord DNS, a następnie sprawdź ponownie.",
    bimi_row_pending_managed:
      "Twój rekord DNS jest publikowany. Może to potrwać kilka minut.",
    bimi_rule_safe: "Bez skryptów i linków zewnętrznych",
    bimi_rule_size: "Maksymalnie 32 KB po optymalizacji przez Aster",
    bimi_rule_square: "Kwadrat o równej szerokości i wysokości",
    bimi_rule_svg: "Plik SVG",
    bimi_rule_vector: "Tylko kształty wektorowe, tekst zamieniony na krzywe",
    bimi_rules_title: "Wymagania dotyczące pliku",
    bimi_set_up: "Skonfiguruj",
    bimi_state_attention: "Wymaga uwagi",
    bimi_state_draft: "Nieopublikowane",
    bimi_state_external: "Zarządzane gdzie indziej",
    bimi_state_live: "Aktywne",
    bimi_state_pending: "Oczekiwanie na DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Krok {current} z {total}",
    bimi_step_publish: "Publikacja",
    bimi_title: "Logo marki",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Skonfiguruj",
    mta_sts_state_locked: "Plany płatne",
    mta_sts_state_retiring: "Wyłączanie",
    mta_sts_state_pending_dns: "Oczekiwanie na DNS",
    mta_sts_state_pending_certificate: "Wystawianie certyfikatu",
    mta_sts_state_live: "Aktywne",
    mta_sts_state_attention: "Wymaga uwagi",
    mta_sts_row_off:
      "Wymagaj szyfrowanych połączeń dla poczty wysyłanej do tej domeny.",
    mta_sts_row_locked:
      "Hostowane MTA-STS jest dostępne w planach Nova, Supernova, Duo i Family.",
    mta_sts_row_retiring:
      "Twoja zasada jest wyłączana. Nadawcy przestają wymagać szyfrowania, gdy wygaśnie ich kopia w pamięci podręcznej.",
    mta_sts_row_pending_dns:
      "Dodaj rekordy DNS widoczne w ustawieniach MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "Aster dodaje rekordy DNS za Ciebie. Może to potrwać kilka minut.",
    mta_sts_row_pending_certificate:
      "Twoje rekordy DNS są gotowe. Aster wystawia certyfikat.",
    mta_sts_row_live: "Nadawcy mogą znaleźć Twoją zasadę i z niej korzystać.",
    mta_sts_row_attention:
      "Coś się zmieniło. Otwórz ustawienia MTA-STS, aby to sprawdzić.",
    mta_sts_row_inactive:
      "Aby skonfigurować MTA-STS, najpierw zweryfikuj tę domenę.",
    mta_sts_attention_plan:
      "Twój plan nie obejmuje hostowanego MTA-STS. Aby zachować zasadę, zmień plan na wyższy.",
    mta_sts_attention_domain:
      "Ta domena nie jest zweryfikowana, więc Aster nie udostępnia Twojej zasady. Aby udostępnić ją ponownie, zweryfikuj domenę.",
    mta_sts_attention_certificate:
      "Aster nie mógł wystawić certyfikatu dla hosta zasady. Sprawdź, czy rekord CNAME odpowiada podanej wartości, a następnie sprawdź ponownie.",
    mta_sts_attention_records:
      "Brakuje co najmniej jednego rekordu DNS lub rekordy nie są zgodne. Zaktualizuj je zgodnie z podanymi wartościami.",
    mta_sts_record_policy_host: "Host zasady",
    mta_sts_record_policy_id: "ID zasady",
    mta_sts_record_tls_reporting: "Raporty TLS",
    mta_sts_record_optional: "Opcjonalne",
    mta_sts_status_ok: "Znaleziono",
    mta_sts_status_missing: "Jeszcze nie znaleziono",
    mta_sts_status_wrong: "Niezgodny",
    mta_sts_status_stale: "Stary ID",
    mta_sts_status_multiple: "Więcej niż jeden rekord",
    mta_sts_error_throttled:
      "Wprowadzasz zmiany zbyt szybko. Poczekaj kilka minut i spróbuj ponownie.",
    mta_sts_error_registrar:
      "Aster nie mógł zaktualizować rekordów DNS u Twojego rejestratora. Spróbuj ponownie później.",
    mta_sts_error_record_conflict:
      "Ta domena ma już inny rekord MTA-STS. Usuń go i spróbuj ponownie.",
    mta_sts_error_domain_in_use:
      "MTA-STS jest już skonfigurowane dla tej domeny na innym koncie.",
    mta_sts_error_capacity:
      "Aster nie może teraz skonfigurować nowych zasad MTA-STS. Spróbuj ponownie później.",
    mta_sts_error_not_verified: "Zweryfikuj tę domenę, zanim włączysz MTA-STS.",
    mta_sts_error_unsupported:
      "Ta domena nie może korzystać z hostowanego MTA-STS.",
    mta_sts_error_not_enabled: "MTA-STS nie jest włączone dla tej domeny.",
    mta_sts_locked_description:
      "Hostowane MTA-STS informuje inne serwery poczty, że mają dostarczać pocztę do Twojej domeny wyłącznie przez szyfrowane połączenia. Jest dostępne w planach Nova, Supernova, Duo i Family.",
    mta_sts_intro:
      "MTA-STS informuje inne serwery poczty, że mają dostarczać pocztę do Twojej domeny wyłącznie przez szyfrowane, zweryfikowane połączenia. Aster hostuje za Ciebie plik zasady i jego certyfikat.",
    mta_sts_mode_label: "Tryb",
    mta_sts_mode_testing: "Testowy",
    mta_sts_mode_testing_description:
      "Nadawcy zgłaszają problemy z połączeniem, ale nadal dostarczają pocztę, gdy bezpieczne połączenie się nie powiedzie. Zacznij od tego trybu.",
    mta_sts_mode_enforce: "Wymuszający",
    mta_sts_mode_enforce_description:
      "Nadawcy nie dostarczają poczty, jeśli nie mogą połączyć się bezpiecznie.",
    mta_sts_turn_on: "Włącz",
    mta_sts_turning_on: "Włączanie",
    mta_sts_save_mode: "Zapisz tryb",
    mta_sts_records_title: "Rekordy DNS",
    mta_sts_records_description:
      "Dodaj te rekordy u swojego dostawcy DNS. Aster sprawdza je automatycznie.",
    mta_sts_records_managed:
      "Aster zarządza DNS tej domeny i dodaje te rekordy za Ciebie.",
    mta_sts_tls_reporting_description:
      "Rekord raportów TLS jest opcjonalny. Prosi nadawców o zgłaszanie problemów z połączeniem do Aster.",
    mta_sts_certificate_pending:
      "Aster wystawia certyfikat dla hosta zasady. Zwykle trwa to kilka minut.",
    mta_sts_live_message: "Twoja zasada jest aktywna pod adresem {url}.",
    mta_sts_policy_preview: "Plik zasady",
    mta_sts_retiring_message:
      "MTA-STS jest wyłączane. Do {date} nadawcy otrzymują zasadę z trybem none, a potem Aster przestaje ją udostępniać. Aby zachować MTA-STS, włącz je ponownie.",
    mta_sts_turn_off: "Wyłącz MTA-STS",
    mta_sts_turn_off_description:
      "Nadawcy przestają wymagać szyfrowanych połączeń, gdy wygaśnie zasada w ich pamięci podręcznej.",
    mta_sts_turn_off_title: "Wyłączyć MTA-STS?",
    mta_sts_turn_off_body:
      "Aster przez 8 dni udostępnia zasadę z trybem none, aby nadawcy zaktualizowali swoją kopię, a potem przestaje ją udostępniać. Następnie możesz usunąć rekordy DNS.",
    mta_sts_turn_off_confirm: "Wyłącz",
    mta_sts_check_again: "Sprawdź ponownie",
    mta_sts_checking: "Sprawdzanie",
    mta_sts_last_checked: "Ostatnie sprawdzenie: {date}",
    mta_sts_plan_feature: "Hostowane MTA-STS",
    mta_sts_plan_feature_description:
      "Aster hostuje zasadę MTA-STS dla Twoich domen niestandardowych, dzięki czemu nadawcy dostarczają Ci pocztę wyłącznie przez szyfrowane połączenia.",
    bimi_turn_off: "Wyłącz",
    bimi_turn_off_body:
      "Twoje logo od razu przestanie być hostowane, a skrzynki odbiorcze będą wyświetlać zamiast niego domyślną ikonę.",
    bimi_turn_off_confirm: "Wyłącz",
    bimi_turn_off_description:
      "Twoje logo przestanie być wyświetlane w skrzynkach odbiorczych.",
    bimi_turn_off_remove_record:
      "Usuń rekord TXT default._bimi u swojego dostawcy DNS.",
    bimi_turn_off_title: "Wyłączyć logo marki?",
    bimi_uploading: "Przesyłanie",
    bimi_verified_mark_note:
      "Niektóre skrzynki wyświetlają logo marek tylko dla domen z certyfikatem zweryfikowanego znaku (VMC).",
    catch_all_description:
      "Odbieraj e-maile wysyłane na dowolny adres w tej domenie",
    set_host_root:
      "Ustaw host na @. Nie wpisuj nazwy domeny, ponieważ dostawca doda ją automatycznie.",
    use_exact_host:
      "Użyj dokładnego hosta/nazwy podanego poniżej (zawiera prefiks selektora)",
    verification_description:
      "Udowodnij, że jesteś właścicielem tej domeny, dodając rekord TXT. Jest to wymagane, zanim inne rekordy zostaną sprawdzone.",
    mx_description:
      "Kieruj przychodzące e-maile na serwery pocztowe Aster. Bez tego rekordu nie możesz odbierać e-maili na swojej domenie niestandardowej.",
    spf_description:
      "Autoryzuj Aster do wysyłania e-maili w imieniu Twojej domeny. Zapobiega to oznaczaniu Twoich e-maili jako spam.",
    dkim_description:
      "Dodaj podpis kryptograficzny, aby potwierdzić, że e-maile wysyłane z Twojej domeny są autentyczne i nie zostały zmodyfikowane.",
    dmarc_description:
      "Określ, jak serwery odbierające powinny obsługiwać e-maile, które nie przejdą kontroli SPF lub DKIM. Chroni to Twoją domenę przed spoofingiem.",
    verification_help:
      'Większość rejestratorów ma sekcję DNS lub Edytor Stref. Szukaj opcji takich jak "Dodaj rekord" lub "Zarządzaj DNS". Wybierz TXT jako typ rekordu.',
    mx_help:
      "Rekordy MX informują inne serwery pocztowe, gdzie dostarczać e-maile dla Twojej domeny. Numer priorytetu określa kolejność, w jakiej serwery są sprawdzane, zaczynając od niższych numerów.",
    spf_help:
      "Rekordy SPF to rekordy TXT określające, które serwery pocztowe są uprawnione do wysyłania e-maili dla Twojej domeny. Na domenę powinien istnieć tylko jeden rekord SPF.",
    dkim_help:
      "DKIM używa podpisów kryptograficznych Ed25519. Każdy e-mail wysłany przez Aster będzie podpisany kluczem prywatnym, a serwery odbierające weryfikują podpis przy użyciu tego klucza publicznego w Twoim DNS.",
    dmarc_help:
      'DMARC opiera się na SPF i DKIM, aby dać Ci kontrolę nad sposobem obsługi nieuwierzytelnionych e-maili. Polityka "quarantine" informuje odbiorców, aby oznaczali podejrzane e-maile jako spam.',
    host_required: "Wpisz host {{label}}.",
    host_invalid_characters:
      "Nazwa serwera {{label}} zawiera nieprawidłowe znaki. Wpisz samą nazwę hosta, na przykład mail.example.com.",
    host_private_address:
      "Wpisz publiczny serwer pocztowy, a nie adres lokalny ani prywatny. Użyj publicznej nazwy hosta podanej przez dostawcę.",
    incoming_server_invalid:
      "To nie jest prawidłowy adres serwera. Wpisz samą nazwę hosta, na przykład imap.example.com.",
    incoming_port_error: "Wpisz numer portu od 1 do 65535.",
    incoming_mail_server: "Serwer poczty przychodzącej",
    smtp_server: "Serwer SMTP",
    smtp_server_required: "Wpisz host serwera SMTP.",
    smtp_server_invalid:
      "To nie jest prawidłowy serwer wychodzący. Wpisz samą nazwę hosta, na przykład smtp.example.com.",
    smtp_private_address_error:
      "Wpisz publiczny serwer pocztowy, a nie adres lokalny ani prywatny. Użyj publicznej nazwy hosta podanej przez dostawcę.",
    smtp_port_error: "Wpisz numer portu od 1 do 65535.",
    smtp_username_required: "Wpisz nazwę użytkownika SMTP.",
    smtp_password_required: "Wpisz hasło SMTP.",
    label_color_invalid: "Ten kolor jest niedostępny. Wybierz kolor z palety.",
    smtp_test_failed:
      "Test serwera wychodzącego nie powiódł się. Sprawdź serwer, port i hasło poniżej.",
    deleted_emails_count: "Usunięto {{count}} e-mail(i)",
    edit_external_account_description:
      "Zaktualizuj ustawienia konta zewnętrznego. Aby zmienić poświadczenia, wpisz je ponownie.",
    add_external_account_description:
      "Połącz zewnętrzne konto POP3 lub IMAP, aby importować e-maile.",
    account_info: "Informacje o koncie",
    incoming_mail: "Poczta przychodząca",
    protocol: "Protokół",
    server_host: "Host serwera",
    port: "Port",
    username: "Nazwa użytkownika",
    use_tls: "Użyj TLS",
    outgoing_mail_smtp: "Poczta wychodząca (SMTP)",
    same_as_incoming: "Takie same jak przychodzące",
    smtp_server_host: "Host serwera SMTP",
    smtp_username: "Nazwa użytkownika SMTP",
    smtp_password: "Hasło SMTP",
    label: "Etykieta",
    label_name: "Nazwa etykiety",
    label_color: "Kolor etykiety",
    label_name_placeholder: "np. Poczta służbowa",
    sync_settings: "Ustawienia synchronizacji",
    sync_frequency: "Częstotliwość synchronizacji",
    imap_folders: "Foldery IMAP",
    fetch_folders: "Pobierz foldery",
    msgs: "wiad.",
    new: "nowe",
    showing_folders: "Wyświetlanie {{shown}} z {{total}} folderów",
    no_folders_found: "Nie znaleziono folderów.",
    advanced_settings: "Ustawienia zaawansowane",
    tls_method: "Metoda TLS",
    connection_timeout: "Limit czasu połączenia (sekundy)",
    import_existing_mail: "Importuj istniejące wiadomości",
    import_existing_mail_off:
      "Pobierane są tylko wiadomości, które dotrą po dodaniu konta.",
    import_existing_mail_on:
      "Wiadomości, które już są na koncie, również zostaną zaimportowane.",
    test_connection: "Testuj połączenie",
    test_smtp: "Testuj SMTP",
    syncing: "Synchronizowanie...",
    syncing_progress: "Synchronizowanie ({{processed}}/{{total}})",
    fetching_emails: "Pobieranie e-maili...",
    sync_failed:
      "Synchronizacja nie została zakończona. Aster Mail automatycznie spróbuje ponownie, a poczta po obu stronach jest bezpieczna.",
    not_synced: "Nie zsynchronizowano",
    sync_failed_detail:
      "Ostatnia synchronizacja o {{time}} nie została zakończona. Spróbuj ponownie lub sprawdź hasło konta.",
    external_accounts: "Konta zewnętrzne",
    external_accounts_description:
      "Połącz zewnętrzne konta e-mail, aby importować i wysyłać e-maile od innych dostawców.",
    add_account: "Dodaj konto",
    remove_account: "Usuń konto",
    no_external_accounts: "Brak kont zewnętrznych",
    no_external_accounts_description:
      "Połącz zewnętrzne konto e-mail, aby importować i wysyłać e-maile od innych dostawców",
    external_account_count: "{{count}} kont(o) zewnętrznych",
    external_account_health_summary: "Stan synchronizacji",
    external_account_health_ok: "Sprawne",
    external_account_health_failing: "Błędy",
    external_account_health_reauth: "Wymagane logowanie",
    email_count: "{{count}} e-mail(i)",
    purge_confirm_message:
      "Spowoduje to trwałe usunięcie wszystkich {{count}} zaimportowanych e-mail(i) z {{email}}. Tej operacji nie można cofnąć.",
    this_account: "tego konta",
    storage_limit_reached: "Osiągnięto limit miejsca",
    auto_forward_title: "Automatyczne przekierowanie",
    forwarding_conditions_newer:
      "Ta reguła używa filtrów, których ta wersja aplikacji nie obsługuje. Aby zmienić filtry, odśwież lub zaktualizuj aplikację.",
    forwarding_conditions_unreadable:
      "Nie można odczytać tych warunków, więc ta reguła nie przekazuje poczty. Edytuj lub usuń regułę.",
    forwarding_unreadable_badge: "Nie przekazuje",
    forwarding_addresses_changed:
      "Ta reguła przekazuje też wiadomości na adresy, których tu nie widać. Odśwież aplikację, a następnie ponownie edytuj regułę.",
    forwarding_failed_badge: "Nie dostarcza",
    forwarding_failed_encryption:
      "Opcja Wymagaj szyfrowania jest włączona, ale {{ address }} nie ma klucza PGP, więc wiadomości nie są przekazywane. Wyłącz Wymagaj szyfrowania w ustawieniach szyfrowania lub dodaj klucz publiczny odbiorcy.",
    forwarding_failed_generic:
      "Ostatnie przekazanie na {{ address }} nie powiodło się: {{ error }}",
    forwarding_failed_count: "Nieprzekazane wiadomości: {{ count }}",
    forwarding_pending_verification: "Oczekuje na weryfikację",
    resend_verification_email: "Wyślij ponownie e-mail weryfikacyjny",
    forwarding_awaiting_verification:
      "Wpisz kod wysłany na {{ addresses }}, aby rozpocząć przekazywanie.",
    forwarding_verification_sent:
      "E-mail weryfikacyjny wysłany na {{ address }}. Przekazywanie ruszy po potwierdzeniu.",
    forwarding_verification_resent:
      "E-mail weryfikacyjny wysłany ponownie na {{ address }}",
    forwarding_confirmed_success:
      "Adres zweryfikowany. Przekazywanie jest już aktywne.",
    forwarding_confirmed_failed:
      "Ten link weryfikacyjny jest nieprawidłowy lub wygasł. Wyślij nowy z poziomu reguły.",
    forwarding_enter_code: "Kod potwierdzenia dla {{ address }}",
    forwarding_code_placeholder: "Kod 8-cyfrowy",
    forwarding_confirm_code: "Potwierdź",
    forwarding_resend_code: "Wyślij kod ponownie",
    forwarding_code_confirmed:
      "Adres {{ address }} jest potwierdzony. Przekazywanie na ten adres jest już aktywne.",
    forwarding_code_invalid:
      "Ten kod jest nieprawidłowy. Sprawdź e-mail z potwierdzeniem i spróbuj ponownie.",
    forwarding_code_expired:
      "Ten kod wygasł. Wyślij ponownie e-mail z potwierdzeniem, aby otrzymać nowy kod.",
    forwarding_code_attempts_exhausted:
      "Zbyt wiele nieprawidłowych kodów. Wyślij ponownie e-mail z potwierdzeniem, aby otrzymać nowy kod.",
    forwarding_send_failed:
      "Nie udało się wysłać e-maila z potwierdzeniem na {{ address }}. Wyślij go ponownie.",
    forwarding_send_rejected:
      "Serwer pocztowy {{ address }} odrzucił e-mail z potwierdzeniem. Sprawdź adres i wyślij go ponownie.",
    auto_forward_description:
      "Automatycznie przekierowuj przychodzące e-maile na inne adresy na podstawie warunków. Serwery Aster sprawdzają przychodzące e-maile w chwili ich otrzymania, a warunki mogą obejmować treść wiadomości i szczegóły załączników. To sprawdzanie nie zapisuje treści Twoich e-maili ani nie umieszcza jej w dziennikach i nie może odczytać treści e-maili zaszyfrowanych metodą end-to-end.",
    add_rule: "Dodaj regułę",
    edit_forwarding_rule: "Edytuj regułę przekierowania",
    create_forwarding_rule: "Utwórz regułę przekierowania",
    no_forwarding_rules: "Brak reguł przekierowania",
    create_rule_description:
      "Utwórz regułę, aby automatycznie przekierowywać e-maile na inne adresy",
    try_different_search: "Spróbuj innego terminu wyszukiwania",
    allowlist_title: "Lista dozwolonych",
    allowlist_description:
      "E-maile od dozwolonych nadawców nigdy nie zostaną oznaczone jako spam.",
    add_to_allowlist: "Dodaj do listy dozwolonych",
    entire_domain: "Cała domena",
    unreadable_entry_title: "Nieczytelny wpis",
    unreadable_entry_hint:
      "To urządzenie nie może odczytać tego wpisu. Obowiązuje, dopóki go nie usuniesz.",
    unreadable_entries_notice:
      "Niektórych wpisów nie można odczytać na tym urządzeniu, więc nie są tutaj pokazywane.",
    external_accounts_limit_reached:
      "Możesz połączyć maksymalnie {{count}} kont. Aby dodać kolejne, najpierw usuń jedno.",
    ext_v2_smtp_verify_failed:
      "Serwer SMTP odrzucił logowanie. Sprawdź serwer, port, nazwę użytkownika i hasło, a następnie spróbuj ponownie.",
    ext_v2_send_only_credentials_invalid:
      "Niektóre dane wysyłania są nieprawidłowe. Sprawdź każde pole i spróbuj ponownie.",
    ext_v2_mode_invalid: "Ten typ konta nie jest obsługiwany.",
    ext_v2_mode_unavailable:
      "Ten typ konta nie jest dostępny dla Twojego konta.",
    ext_v2_from_not_verified:
      "Z tego konta możesz wysyłać tylko z jego zweryfikowanego adresu.",
    ext_v2_account_paused_send:
      "To konto jest wstrzymane, więc nie możesz z niego wysyłać. Aby je wznowić, zmień plan lub usuń inne konto.",
    ext_v2_account_changed:
      "To konto zmieniło się podczas edycji. Odśwież stronę i spróbuj ponownie.",
    ext_v2_test_throttled:
      "Zbyt wiele testów połączenia. Odczekaj kilka minut i spróbuj ponownie.",
    ext_v2_send_only_limit_reached:
      "Osiągnięto limit kont tylko do wysyłania w Twoim planie.",
    ext_v2_sync_limit_reached:
      "Osiągnięto limit kont synchronizowanych w Twoim planie.",
    ext_v2_protocol_tooltip_smtp: "Wysyła przez serwer SMTP konta",
    ext_v2_send_only_badge: "Tylko wysyłanie",
    ext_v2_send_only_tooltip:
      "Aster Mail wysyła z tego adresu, ale nie pobiera jego poczty.",
    ext_v2_plan_paused_badge: "Wstrzymane",
    ext_v2_plan_paused_tooltip:
      "To konto przekracza limit Twojego planu, dlatego jest wstrzymane. Aby je wznowić, zmień plan.",
    ext_v2_sync_limit_footer:
      "Osiągnięto limit kont synchronizowanych. Nadal możesz dodawać konta tylko do wysyłania.",
    ext_v2_send_only_limit_footer:
      "Osiągnięto limit kont tylko do wysyłania. Nadal możesz dodawać konta synchronizowane.",
    ext_v2_mode_chooser_title: "Dodaj konto",
    ext_v2_mode_chooser_description:
      "Wybierz, jak Aster Mail ma współpracować z tym kontem.",
    ext_v2_mode_sync_title: "Synchronizuj pocztę",
    ext_v2_mode_sync_description:
      "Aster Mail pobiera pocztę z konta i może z niego wysyłać.",
    ext_v2_mode_send_only_title: "Tylko wysyłanie",
    ext_v2_mode_send_only_description:
      "Wysyłaj z adresu przez jego serwer SMTP. Aster Mail nigdy nie pobiera jego poczty.",
    ext_v2_upgrade_badge: "Zmień plan",
    ext_v2_send_only_add_title: "Dodaj konto tylko do wysyłania",
    ext_v2_send_only_edit_title: "Edytuj konto tylko do wysyłania",
    ext_v2_send_only_description:
      "Wprowadź dane SMTP od swojego dostawcy poczty. Aster Mail szyfruje Twoje hasło i nigdy nie pobiera poczty z tego konta.",
    ext_v2_from_address: "Adres nadawcy",
    ext_v2_from_name: "Nazwa wyświetlana",
    ext_v2_send_only_verify_note:
      "Podczas zapisywania Aster Mail loguje się do serwera SMTP, aby sprawdzić te dane.",
    ext_v2_send_only_verifying: "Weryfikowanie...",
    ext_v2_field_host_invalid: "Wprowadź prawidłową nazwę serwera SMTP.",
    ext_v2_field_port_invalid: "Użyj portu 465, 587 lub 2525.",
    ext_v2_field_username_invalid: "Wprowadź prawidłową nazwę użytkownika.",
    ext_v2_field_password_invalid: "Wprowadź prawidłowe hasło.",
    ext_v2_field_from_address_invalid: "Wprowadź prawidłowy adres e-mail.",
    ext_v2_field_from_name_invalid:
      "Nazwa wyświetlana musi mieścić się w jednym wierszu i mieć maksymalnie 128 znaków.",
    ext_v2_usage_send_only_accounts: "Konta tylko do wysyłania",
    ext_v2_oauth_limit_reason:
      "Osiągnięto limit kont zewnętrznych w Twoim planie.",
    ext_v2_upgrade_send_only_note:
      "Zmień plan, aby dodać więcej kont tylko do wysyłania.",
    ext_v2_plan_free_import: "1, tylko import",
    ext_v2_plan_tip_external_accounts:
      "Przenoś pocztę z innych kont e-mail do Aster Mail przez IMAP lub POP3. W planie Free Aster Mail importuje pocztę z jednego konta w jedną stronę.",
    ext_v2_plan_f_send_only_accounts: "Konta tylko do wysyłania",
    ext_v2_plan_tip_send_only_accounts:
      "Wysyłaj z innego adresu przez jego serwer SMTP. Aster Mail nigdy nie pobiera poczty z tych kont.",
    ext_v2_plan_f_two_way_sync: "Synchronizacja dwukierunkowa",
    ext_v2_plan_tip_two_way_sync:
      "Gdy czytasz, oznaczasz gwiazdką, przenosisz lub usuwasz wiadomości w Aster Mail, ta sama zmiana zachodzi na drugim koncie.",
    ext_v2_plan_f_instant_sync: "Natychmiastowa synchronizacja",
    ext_v2_plan_tip_instant_sync:
      "Nowa poczta z innych kont pojawia się zaraz po dostarczeniu, a nie według harmonogramu.",
    ext_v2_plan_f_source_cleanup: "Usuwanie ze źródła",
    ext_v2_plan_tip_source_cleanup:
      "Gdy poczta jest już bezpiecznie w Aster Mail, starsze kopie są usuwane z drugiego konta.",
    ext_v2_plan_f_catch_all_send: "Wysyłanie z dowolnego adresu catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Wysyłaj i odpowiadaj z dowolnego adresu w domenie niestandardowej z włączonym catch-all.",
    ext_v2_plan_f_custom_domain_primary: "Własna domena jako adres główny",
    ext_v2_plan_tip_custom_domain_primary:
      "Ustaw adres we własnej domenie jako adres główny konta.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} kont zewnętrznych z synchronizacją dwukierunkową",
    ext_v2_plan_desc_external_accounts:
      "Synchronizacja dwukierunkowa, natychmiastowe dostarczanie i usuwanie starej poczty ze źródła",
    ext_v2_plan_synced_accounts_suffix:
      "kont zewnętrznych z synchronizacją dwukierunkową",
    ext_v2_rule_field_source: "Odebrano przez",
    ext_v2_rule_source_aster: "Adres Aster",
    ext_v2_notify_sources_title: "Źródła",
    ext_v2_notify_sources_description:
      "Wybierz źródła, które powiadamiają Cię o nowej poczcie.",
    ext_v2_notify_source_all: "Cała nowa poczta",
    ext_v2_notify_source_none: "Brak",
    ext_v2_notify_source_save_failed:
      "Ustawienie powiadomień nie zostało zapisane. Spróbuj ponownie.",
    ext_v2_source_removed: "Usunięte źródło",
    ext_v2_source_device: "Import z urządzenia",
    ext_v2_source_forwarding: "Poczta przekierowana",
    ext_v2_protocol_tooltip_oauth:
      "Połączono przez zalogowanie u dostawcy. Aster Mail nigdy nie widzi Twojego hasła.",
    ext_v2_all_limits_footer:
      "Osiągnięto limit kont synchronizowanych i kont tylko do wysyłania. Aby dodać kolejne, usuń jedno lub zmień plan.",
    ext_v2_usage_synced_accounts: "Konta synchronizowane",
    ext_v2_usage_over_limit_note:
      "Konta ponad limit planu są wstrzymane. Aby je wznowić, zmień plan lub usuń konto.",
    ext_v2_label_description:
      "Aster Mail dodaje tę etykietę do poczty z tego konta.",
    ext_v2_folders_inbox_note:
      "Skrzynka odbiorcza jest zawsze synchronizowana. Wybierz inne foldery, które chcesz synchronizować.",
    ext_v2_tls_description: "Szyfruj połączenie z serwerem.",
    ext_v2_smtp_same_description:
      "Logowanie do serwera wychodzącego przy użyciu nazwy użytkownika i hasła poczty przychodzącej.",
    ext_v2_folders_selected: "Wybrano {{selected}} z {{total}}",
    ext_v2_sync_frequency_description:
      "Jak często Aster Mail sprawdza nową pocztę na tym koncie.",
    ext_v2_advanced_description: "Metoda szyfrowania i limit czasu połączenia.",
    ext_v2_tls_method_description: "Sposób szyfrowania połączenia z serwerem.",
    ext_v2_timeout_description:
      "Liczba sekund oczekiwania na serwer, zanim połączenie się nie powiedzie.",
    ext_v2_two_way_needs_imap:
      "Synchronizacja dwukierunkowa działa tylko z kontami IMAP i kontami połączonymi przez logowanie.",
    ext_v2_two_way_unverified:
      "Aby włączyć synchronizację dwukierunkową, najpierw przetestuj połączenie z tym kontem.",
    ext_v2_two_way_needs_folders:
      "Aby włączyć synchronizację dwukierunkową, najpierw wybierz foldery do synchronizacji.",
    ext_v2_cleanup_needs_two_way:
      "Aby czyścić pocztę na serwerze, najpierw włącz synchronizację dwukierunkową.",
    ext_v2_two_way_title: "Synchronizacja dwukierunkowa",
    ext_v2_two_way_label: "Przesyłaj zmiany z powrotem na to konto",
    ext_v2_two_way_description:
      "Gdy czytasz, oznaczasz flagą, przenosisz lub usuwasz wiadomości w Aster, ta sama zmiana zachodzi na koncie {{email}}.",
    ext_v2_two_way_on: "Synchronizacja dwukierunkowa jest włączona.",
    ext_v2_two_way_off: "Synchronizacja dwukierunkowa jest wyłączona.",
    ext_v2_two_way_confirm_title: "Włączyć synchronizację dwukierunkową?",
    ext_v2_two_way_confirm_message:
      "Gdy czytasz, oznaczasz, przenosisz lub usuwasz pocztę w Aster, ta sama zmiana następuje w {{email}}. Wiadomości usunięte w Aster trafiają też do kosza w {{email}}.",
    ext_v2_two_way_confirm_action: "Włącz",
    ext_v2_two_way_matching:
      "Aster dopasowuje istniejące wiadomości do konta {{email}}. Dopasowano do tej pory: {{count}}.",
    ext_v2_two_way_pending: "Zmiany oczekujące na synchronizację: {{count}}.",
    ext_v2_two_way_failing:
      "Zmiany, które nie dotarły na konto {{email}}: {{count}}. Aster automatycznie spróbuje ponownie.",
    ext_v2_two_way_up_to_date: "Wszystkie zmiany są zsynchronizowane.",
    ext_v2_two_way_paused_no_trash:
      "Synchronizacja dwukierunkowa jest wstrzymana, ponieważ Aster nie może znaleźć folderu Kosz na koncie {{email}}.",
    ext_v2_cleanup_title: "Czyszczenie serwera",
    ext_v2_cleanup_description:
      "Przenosi starsze wiadomości do Kosza na koncie {{email}} po zapisaniu ich w Aster. Wiadomości oznaczone flagą pozostają na miejscu.",
    ext_v2_cleanup_label: "Przenoś wiadomości do Kosza po",
    ext_v2_cleanup_never: "Nigdy",
    ext_v2_cleanup_days: "{{count}} dniach",
    ext_v2_cleanup_review_title: "Sprawdź pierwsze czyszczenie",
    ext_v2_cleanup_review_description:
      "Zanim Aster cokolwiek przeniesie, sprawdź, co obejmie pierwsze czyszczenie.",
    ext_v2_cleanup_preview: "Sprawdź",
    ext_v2_cleanup_summary_count:
      "Wiadomości do przeniesienia do Kosza na koncie {{email}}: {{count}}.",
    ext_v2_cleanup_summary_none:
      "Żadna wiadomość nie jest jeszcze wystarczająco stara, aby ją przenieść. Czyszczenie rozpocznie się, gdy takie się pojawią.",
    ext_v2_cleanup_summary_oldest: "Najstarsza wiadomość: {{date}}",
    ext_v2_cleanup_summary_folders: "Foldery: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "Wiadomości oznaczone flagą, które pozostaną na miejscu: {{count}}.",
    ext_v2_cleanup_skipped_no_id:
      "Wiadomości, które pozostaną na miejscu, bo Aster nie może ich wiarygodnie dopasować: {{count}}.",
    ext_v2_cleanup_confirm: "Włącz czyszczenie",
    ext_v2_cleanup_active:
      "Wiadomości starsze niż {{count}} dni są przenoszone do Kosza na koncie {{email}} po zapisaniu ich w Aster.",
    ext_v2_cleanup_confirmed: "Czyszczenie serwera jest włączone.",
    ext_v2_cleanup_saved: "Zapisano ustawienie czyszczenia.",
    ext_v2_cleanup_paused_plan:
      "Czyszczenie jest wstrzymane, ponieważ Twój plan go nie obejmuje.",
    ext_v2_cleanup_paused_no_trash:
      "Czyszczenie jest wstrzymane, ponieważ Aster nie może znaleźć folderu Kosz na koncie {{email}}.",
    ext_v2_cleanup_history: "Historia czyszczenia",
    ext_v2_cleanup_history_empty:
      "Nie przeprowadzono jeszcze żadnego czyszczenia.",
    ext_v2_cleanup_run_moved:
      "Przeniesiono {{moved}} z {{eligible}} wiadomości",
    ext_v2_cleanup_run_skipped: "Pominięto: {{count}}",
    ext_v2_cleanup_run_in_progress: "W toku",
    ext_v2_forwarding_title: "Adres przekierowania",
    ext_v2_forwarding_description:
      "Odbieraj pocztę z konta {{email}} bez udostępniania jego hasła. Poczta wysłana na ten adres otrzymuje etykietę {{label}}.",
    ext_v2_forwarding_step_copy: "Skopiuj adres powyżej.",
    ext_v2_forwarding_step_add:
      "W ustawieniach konta {{email}} przekieruj pocztę na ten adres.",
    ext_v2_forwarding_step_confirm:
      "Jeśli {{email}} wyśle wiadomość z potwierdzeniem, trafi ona do Aster z etykietą {{label}}.",
    ext_v2_forwarding_create: "Utwórz adres",
    ext_v2_forwarding_created: "Utworzono adres przekierowania.",
    ext_v2_forwarding_last_received: "Ostatnia wiadomość odebrana: {{date}}",
    ext_v2_forwarding_never_received: "Nie odebrano jeszcze żadnej poczty",
    ext_v2_forwarding_hidden:
      "Tego adresu nie można wyświetlić na tym urządzeniu. Zastąp go, aby uzyskać nowy.",
    ext_v2_forwarding_replace: "Zastąp",
    ext_v2_forwarding_replace_title: "Zastąpić adres przekierowania?",
    ext_v2_forwarding_replace_message:
      "Aster utworzy nowy adres i przestanie przyjmować pocztę na stary. Następnie zaktualizuj ustawienie przekierowania na koncie {{email}}.",
    ext_v2_forwarding_replaced: "Zastąpiono adres przekierowania.",
    ext_v2_forwarding_remove: "Usuń",
    ext_v2_forwarding_remove_title: "Usunąć adres przekierowania?",
    ext_v2_forwarding_remove_message:
      "Aster przestanie przyjmować pocztę na ten adres. Poczta, którą już otrzymano, pozostanie w Aster.",
    ext_v2_forwarding_removed: "Usunięto adres przekierowania.",
    ext_v2_forwarding_limit:
      "Osiągnięto limit adresów przekierowania w Twoim planie.",
    no_allowed_senders: "Brak dozwolonych nadawców",
    add_senders_allowlist_hint:
      "Dodaj nadawców lub domeny, aby ich e-maile zawsze trafiały do skrzynki odbiorczej",
    allowed_senders_count: "{{count}} dozwolonych nadawców",
    added_on_date: "Dodano {{date}}",
    enter_domain_placeholder: "Wprowadź domenę (np. firma.pl)",
    enter_email_placeholder: "Wprowadź adres e-mail...",
    remove_count: "Usuń ({{count}})",
    select_import_source: "Wybierz źródło importu e-maili",
    back_to_providers: "← Wróć do dostawców",
    drop_files_here: "Upuść pliki tutaj",
    drag_drop_files: "Przeciągnij i upuść pliki tutaj",
    supported_import_formats: "Obsługiwane formaty: MBOX, EML, CSV i PST",
    import_file_attachments_note:
      "W płatnych planach import z pliku przenosi wiadomości razem z załącznikami. W planie darmowym import z pliku przenosi wiadomości bez załączników.",
    browse_files: "Przeglądaj pliki",
    importing_emails_progress: "Importowanie e-maili...",
    emails_of_total: "{{current}} z {{total}} e-maili",
    cancel_import: "Anuluj import",
    emails_imported_count: "Zaimportowano {{count}} e-maili",
    emails_imported_count_one: "Zaimportowano {{count}} e-mail",
    emails_imported_count_few: "Zaimportowano {{count}} e-maile",
    duplicates_skipped: "Pominięto {{count}} duplikatów",
    duplicates_skipped_one: "Pominięto {{count}} duplikat",
    import_attachments_filled:
      "Dodano załączniki do wcześniej zaimportowanych wiadomości: {{count}}",
    import_attachments_filled_one:
      "Dodano załączniki do {{count}} wcześniej zaimportowanej wiadomości",
    import_attachment_daily_limit:
      "Osiągnięto dzisiejszy limit importowanych załączników, więc niektóre wiadomości zaimportowano bez nich. Aby je dodać, zaimportuj ten sam plik jutro.",
    import_review_attachments_free:
      "Wiadomości z załącznikami: {{count}}. W planie darmowym te wiadomości zostaną zaimportowane bez załączników. Aby zachować załączniki, przejdź na wyższy plan przed importem.",
    import_review_attachments_free_one:
      "{{count}} wiadomość ma załączniki. W planie darmowym zostanie zaimportowana bez załączników. Aby zachować załączniki, przejdź na wyższy plan przed importem.",
    import_attachments_skipped_free:
      "Wiadomości zaimportowane bez załączników: {{count}}. Import z pliku w planie darmowym nie obejmuje załączników. Aby je dodać, przejdź na wyższy plan, a następnie zaimportuj te same pliki ponownie. Wiadomości nie zostaną zduplikowane.",
    import_attachments_skipped_free_one:
      "{{count}} wiadomość zaimportowano bez załączników, ponieważ import z pliku w planie darmowym ich nie obejmuje. Aby je dodać, przejdź na wyższy plan, a następnie zaimportuj te same pliki ponownie. Wiadomości nie zostaną zduplikowane.",
    import_attachments_skipped_retry:
      "Wiadomości zaimportowane bez załączników: {{count}}. Aby je dodać, zaimportuj później te same pliki ponownie. Wiadomości nie zostaną zduplikowane.",
    import_attachments_skipped_retry_one:
      "{{count}} wiadomość zaimportowano bez załączników. Aby je dodać, zaimportuj później te same pliki ponownie. Wiadomości nie zostaną zduplikowane.",
    duplicates_skipped_few: "Pominięto {{count}} duplikaty",
    import_review_ready: "Wiadomości gotowe do importu: {{count}}.",
    import_review_ready_one: "{{count}} wiadomość jest gotowa do importu.",
    import_review_trash_found:
      "{{count}} z nich było w koszu na starym koncie. Wybierz, gdzie je umieścić.",
    import_review_trash_found_one:
      "{{count}} z nich była w koszu na starym koncie. Wybierz, gdzie ją umieścić.",
    import_review_trash_label: "Wiadomości z kosza",
    import_trash_mode_archive: "Przenieś do archiwum",
    import_trash_mode_archive_hint:
      "Trzyma je poza skrzynką odbiorczą bez usuwania.",
    import_trash_mode_trash: "Zostaw w koszu",
    import_trash_mode_trash_hint:
      "Aster trwale usuwa wiadomości z kosza po 30 dniach.",
    import_trash_mode_skip: "Nie importuj",
    import_trash_mode_skip_hint: "Pomija je w tym imporcie.",
    import_review_spam_note:
      "Wiadomości ze spamu ({{count}}) trafią do folderu spam.",
    import_review_spam_note_one:
      "{{count}} wiadomość ze spamu trafi do folderu spam.",
    import_review_start: "Rozpocznij import",
    import_trash_archived: "Wiadomości ze starego kosza w archiwum: {{count}}",
    import_trash_archived_one:
      "{{count}} wiadomość ze starego kosza jest w archiwum",
    import_trash_kept:
      "Wiadomości w koszu, usuwane trwale po 30 dniach: {{count}}",
    import_trash_kept_one:
      "{{count}} wiadomość jest w koszu i zostanie trwale usunięta po 30 dniach",
    import_trash_skipped: "Pominięte wiadomości ze starego kosza: {{count}}",
    import_trash_skipped_one: "Pominięto {{count}} wiadomość ze starego kosza",
    import_drafts_chats_skipped:
      "Pominięto {{count}} wersji roboczych i czatów",
    import_drafts_chats_skipped_one:
      "Pominięto {{count}} wersję roboczą lub czat",
    import_drafts_chats_skipped_few:
      "Pominięto {{count}} wersje robocze i czaty",
    import_invalid_skipped:
      "Pominięto {{count}} wiadomości bez nadawcy lub treści",
    import_invalid_skipped_one:
      "Pominięto {{count}} wiadomość bez nadawcy lub treści",
    import_invalid_skipped_few:
      "Pominięto {{count}} wiadomości bez nadawcy lub treści",
    import_too_large_skipped:
      "Pominięto {{count}} wiadomości większych niż limit {{limit}} MB",
    import_too_large_skipped_one:
      "Pominięto {{count}} wiadomość większą niż limit {{limit}} MB",
    import_too_large_skipped_few:
      "Pominięto {{count}} wiadomości większe niż limit {{limit}} MB",
    import_folder_hint:
      "Nie możesz znaleźć niektórych e-maili? Sprawdź foldery Spam i Wysłane - zaimportowane e-maile mogą być tam posortowane.",
    n_failed_count: "{{count}} niepowodzeń",
    import_failure_read_failed: "Nie udało się odczytać z pliku: {{count}}",
    import_failure_prepare_failed:
      "Nie udało się przygotować do importu: {{count}}",
    import_failure_server_rejected: "Serwer nie przyjął: {{count}}",
    import_failure_upload_failed:
      "Nie udało się przesłać: {{count}}. Sprawdź połączenie.",
    import_reason_too_large: "Za duży do zaimportowania",
    import_reason_unreadable_encoding: "Nie można odczytać kodowania tekstu",
    import_reason_missing_sender: "Brak adresu nadawcy",
    import_reason_empty_message: "Brak tematu, treści i załączników",
    import_reason_unsupported_file: "To nie jest plik wiadomości",
    import_reason_unrecognized_format: "Nierozpoznany format pliku",
    import_reason_no_messages: "Nie znaleziono wiadomości w pliku",
    import_reason_parse_failed: "Nie można odczytać jako wiadomości",
    import_reason_read_failed: "Nie można otworzyć pliku",
    import_reason_duplicate: "Już jest w Twojej skrzynce",
    import_reason_draft_skipped: "Wersja robocza lub czat, nie zaimportowano",
    import_reason_trash_skipped: "W koszu, nie zaimportowano",
    import_reason_encryption_failed: "Nie można zaszyfrować",
    import_reason_upload_failed: "Przesyłanie nie powiodło się",
    import_reason_server_rejected: "Odrzucone przez serwer",
    import_reason_unconfirmed:
      "Przesyłanie niepotwierdzone. Zaimportuj plik ponownie.",
    import_reason_storage_full: "Twoja przestrzeń jest pełna",
    import_reason_cancelled: "Import anulowany",
    import_skipped_list_title: "Nie zaimportowano ({{count}})",
    import_download_report: "Pobierz listę",
    import_report_file: "Plik",
    import_report_message: "Wiadomość",
    import_report_reason: "Powód",
    import_report_message_number: "Wiadomość {{number}}",
    import_retry_failed: "Ponów nieudane",
    import_folders_skipped:
      "Nie udało się utworzyć {{count}} folderu, więc jego wiadomości są w skrzynce odbiorczej.",
    import_folders_skipped_one:
      "Nie udało się utworzyć {{count}} folderu, więc jego wiadomości są w skrzynce odbiorczej.",
    import_folders_skipped_other:
      "Nie udało się utworzyć folderów: {{count}}. Ich wiadomości są w skrzynce odbiorczej.",
    import_folders_skipped_plural:
      "Nie udało się utworzyć folderów: {{count}}. Ich wiadomości są w skrzynce odbiorczej.",
    import_labels_created: "Utworzone etykiety: {{count}}",
    import_labels_created_one: "Utworzone etykiety: {{count}}",
    import_labels_skipped:
      "Nie udało się utworzyć etykiet: {{count}}. Ich wiadomości są importowane bez nich.",
    import_labels_skipped_one:
      "Nie udało się utworzyć etykiet: {{count}}. Ich wiadomości są importowane bez nich.",
    storage_quota_reached:
      "Pamięć jest pełna. Aby zrobić miejsce na kolejne importy, ulepsz plan lub usuń część wiadomości.",
    no_emails_in_file:
      "Nie znaleziono wiadomości w wybranych plikach. Upewnij się, że każdy plik ma obsługiwany format (MBOX, EML, CSV lub PST).",
    import_failed:
      "Import nie został ukończony. Spróbuj ponownie. Istniejące dane są bez zmian.",
    failed_to_parse_file:
      "Nie udało się odczytać tego pliku. Spróbuj innego pliku.",
    plan_storage_value: "{{value}} miejsca",
    plan_aliases_count: "{{count}} aliasów",
    plan_domains_count: "{{count}} domen",
    forwarding_rules_count: "{{count}} reguł(a) przekierowania",
    keeps_copy: "Zachowuje kopię",
    vacation_reply_title: "Odpowiedź automatyczna",
    vacation_reply_description:
      "Ustaw automatyczną odpowiedź na przychodzące wiadomości na czas nieobecności. Korzysta tylko z metadanych nadawcy i odbiorcy i nie uzyskuje dostępu do treści wiadomości.",
    vacation_reply_subject: "Temat",
    vacation_reply_body: "Wiadomość",
    vacation_reply_start_date: "Data rozpoczęcia",
    vacation_reply_end_date: "Data zakończenia",
    vacation_reply_external_only: "Odpowiadaj tylko zewnętrznym nadawcom",
    vacation_reply_enabled: "Odpowiedź automatyczna aktywna",
    vacation_reply_starts_on: "Odpowiedź automatyczna zacznie działać {{date}}",
    vacation_reply_ended_on: "Odpowiedź automatyczna zakończyła się {{date}}",
    vacation_reply_disabled: "Odpowiedź automatyczna wstrzymana",
    vacation_reply_save: "Zapisz",
    vacation_reply_delete: "Usuń",
    vacation_reply_delete_title: "Usunąć odpowiedź urlopową?",
    vacation_reply_delete_message:
      "Odpowiedź urlopowa i jej harmonogram zostaną usunięte.",
    delete_forwarding_rule_title: "Usunąć regułę przekazywania?",
    delete_forwarding_rule_message:
      "Poczta pasująca do tej reguły nie będzie już przekazywana.",
    vacation_reply_empty: "Nie skonfigurowano odpowiedzi automatycznej",
    vacation_reply_saved: "Odpowiedź automatyczna zapisana",
    vacation_reply_deleted: "Odpowiedź automatyczna usunięta",
    vacation_reply_toggled_on: "Odpowiedź automatyczna włączona",
    vacation_reply_toggled_off: "Odpowiedź automatyczna wyłączona",
    blocked_senders_title: "Zablokowani nadawcy",
    blocked_senders_description:
      "E-maile od zablokowanych nadawców są automatycznie filtrowane ze skrzynki odbiorczej.",
    no_blocked_senders: "Brak zablokowanych nadawców",
    block_senders_hint:
      "Blokuj nadawców z menu profilu, aby filtrować ich e-maile ze skrzynki odbiorczej",
    blocked_senders_count: "{{count}} zablokowanych nadawc(ów)",
    blocked_date: "Zablokowano {{date}}",
    block_dialog_title_sender: "Zablokować {{sender}}?",
    block_dialog_title_domain: "Zablokować {{domain}}?",
    block_mode_block: "Zablokuj całkowicie",
    block_mode_block_description:
      "Wiadomości od tego nadawcy nie są dostarczane. Nie pojawiają się w żadnym folderze, nawet w Spamie.",
    block_mode_spam: "Wysyłaj do Spamu",
    block_mode_spam_description:
      "Wiadomości od tego nadawcy trafiają do folderu Spam.",
    block_move_existing:
      "Przenieś też istniejące wiadomości od tego nadawcy do Kosza",
    block_move_existing_count:
      "Przenieś też {{count}} istniejących wiadomości od tego nadawcy do Kosza",
    block_move_existing_count_one:
      "Przenieś też {{count}} istniejącą wiadomość od tego nadawcy do Kosza",
    block_restore_hint_days:
      "Możesz je przywrócić z Kosza przez {{count}} dni.",
    block_restore_hint_days_one:
      "Możesz je przywrócić z Kosza przez {{count}} dzień.",
    block_restore_hint: "Możesz je przywrócić z Kosza.",
    block_also_report: "Zgłoś też jako spam",
    blocked_senders_mode_description:
      "Poczta od zablokowanych nadawców i domen nie jest do Ciebie dostarczana albo trafia do Spamu, zależnie od opcji wybranej dla każdego z nich. Zablokowanie domeny blokuje też jej subdomeny.",
    block_default_mode: "Domyślnie dla nowych blokad",
    blocked_mode_block_label: "Zablokowany całkowicie",
    blocked_mode_spam_label: "Wysyłany do Spamu",
    block_mode_label: "Opcja blokowania",
    unblock_new_mail_only: "Odblokowanie dotyczy tylko nowej poczty.",
    block_moved_to_trash: "Przeniesiono {{count}} wiadomości do Kosza",
    block_moved_to_trash_one: "Przeniesiono {{count}} wiadomość do Kosza",
    block_move_partial:
      "Nie udało się przenieść niektórych istniejących wiadomości do Kosza. Spróbuj ponownie później.",
    block_system_sender_refused:
      "Nie możesz blokować wiadomości systemowych Aster.",
    block_mode_updated: "Zaktualizowano opcję blokowania",
    snooze_description:
      "Odłóż niechciane subskrypcje. Aster automatycznie odfiltrowuje odłożonych nadawców ze skrzynki odbiorczej.",
    active_count: "Aktywne ({{count}})",
    snoozed_count: "Odłożone ({{count}})",
    snooze_count: "Odkładanie ({{count}})",
    scan_inbox: "Skanuj skrzynkę",
    scanning_progress: "Skanowanie ({{processed}}/{{total}})",
    no_snoozed_senders: "Brak odłożonych nadawców",
    no_subscriptions_detected: "Nie wykryto subskrypcji",
    delete_selected_subscriptions: "Usuń ({{count}})",
    delete_subscriptions_title: "Usunąć {{count}} subskrypcji?",
    delete_subscriptions_title_one: "Usunąć {{count}} subskrypcję?",
    delete_subscriptions_title_few: "Usunąć {{count}} subskrypcje?",
    delete_subscriptions_title_many: "Usunąć {{count}} subskrypcji?",
    delete_subscriptions_body:
      "Usuniętych wpisów nie można przywrócić. Jeśli nadawca napisze do Ciebie ponownie, znów pojawi się na tej liście.",
    bulk_unsubscribe_pages_note:
      "Nadawcy, którzy korzystają ze strony internetowej, pojawią się potem, aby można było zakończyć ich po kolei.",
    bulk_unsubscribe_position: "{{current}} z {{total}}",
    bulk_unsubscribe_pages_title: "Dokończ na każdej stronie",
    bulk_unsubscribe_pages_body:
      "Ci nadawcy nie przyjmują automatycznych próśb. Otwórz stronę, wypisz się tam, a potem oznacz jako gotowe.",
    bulk_unsubscribe_mark_done: "Oznacz jako gotowe",
    bulk_unsubscribe_summary_title: "Wyniki wypisywania",
    bulk_unsubscribe_summary_automatic: "Wypisano automatycznie",
    bulk_unsubscribe_summary_website: "Wypisano na stronie",
    bulk_unsubscribe_summary_skipped: "Pominięto",
    bulk_unsubscribe_summary_failed: "Nie udało się wypisać",
    bulk_unsubscribe_summary_note:
      "Pominięci nadawcy i ci, z których nie udało się wypisać, pozostają na liście Aktywne.",
    subscriptions_deleted: "Usunięto {{count}} subskrypcji",
    subscriptions_deleted_one: "Usunięto {{count}} subskrypcję",
    subscriptions_deleted_few: "Usunięto {{count}} subskrypcje",
    subscriptions_deleted_many: "Usunięto {{count}} subskrypcji",
    delete_subscriptions_failed:
      "Nie udało się usunąć wybranych subskrypcji. Spróbuj ponownie.",
    snoozed_appear_here: "Tutaj pojawiają się nadawcy, których odłożysz",
    scan_inbox_description:
      "Aby wykryć newslettery i e-maile marketingowe, kliknij Skanuj skrzynkę",
    emails_count: "{{count}} e-maili",
    newsletter: "Biuletyn",
    social: "Społeczności",
    transactional: "Transakcyjne",
    other: "Inne",
    email_signature_title: "Podpis e-mail",
    email_signature_description:
      "Twórz i zarządzaj podpisami e-mail. Wszystkie podpisy są szyfrowane end-to-end.",
    signature_mode: "Tryb podpisu",
    signature_off: "Wyłączony",
    signature_auto: "Automatyczny",
    signature_manual: "Ręczny",
    signature_off_description: "Podpisy nie są dodawane do e-maili.",
    signature_auto_description:
      "Twój domyślny podpis jest automatycznie dodawany do nowych e-maili.",
    signature_manual_description:
      "Możesz ręcznie wstawić podpis podczas pisania e-maila.",
    your_signatures: "Twoje podpisy ({{count}})",
    add_signature: "Dodaj podpis",
    signature_name: "Nazwa podpisu",
    signature_name_placeholder: "np. Służbowy, Osobisty, Formalny",
    signature_content: "Treść podpisu",
    signature_content_placeholder: "Z poważaniem,\nTwoje Imię\ntwoj@email.com",
    signature_name_required: "Podaj nazwę tego podpisu.",
    signature_content_required: "Dodaj treść do tego podpisu.",
    signature_image_too_large:
      "Ten obraz jest za duży, aby dodać go do podpisu. Wybierz mniejszy obraz.",
    signature_too_large:
      "Podpis jest za duży, aby go zapisać. Usuń obraz lub skróć tekst.",
    signature_image_invalid:
      "Można dodawać tylko obrazy PNG, JPEG, GIF i WebP.",
    signature_image_failed:
      "Nie udało się dodać tego obrazu. Spróbuj innego pliku.",
    signature_divider_limit:
      "Podpis może zawierać maksymalnie {{count}} separatorów.",
    plain_text_hint: "Tylko zwykły tekst. Użyj nowych linii do formatowania.",
    update_signature: "Zaktualizuj podpis",
    create_signature: "Utwórz podpis",
    no_signatures_yet: "Brak podpisów",
    no_signatures_description:
      "Utwórz swój pierwszy podpis, aby spersonalizować e-maile.",
    default_badge: "Domyślny",
    signature_placement: "Umiejscowienie podpisu",
    signature_placement_description:
      "Wybierz, gdzie podpis pojawia się w odpowiedziach",
    below_quoted_text: "Pod cytowanym tekstem",
    below_quoted_description: "Podpis pojawia się po cytowanej wiadomości",
    above_quoted_text: "Nad cytowanym tekstem",
    above_quoted_description: "Podpis pojawia się przed cytowaną wiadomością",
    signature_other_addresses: "Wszystkie pozostałe adresy",
    signature_used_for_other: "Używany dla wszystkich pozostałych adresów",
    signature_used_by: "Używany przez {{addresses}}",
    signature_used_by_name: "Używany przez {{name}}",
    signature_not_used: "Nie jest używany automatycznie",
    signature_default_help: "Aby to zmienić, włącz tę opcję w innym podpisie",
    signature_primary_address: "Adres główny",
    signature_address_off: "Wyłączony",
    signature_moves_from:
      "Po zapisaniu zostanie przeniesiony tutaj z podpisu {{name}}",
    signature_duplicate: "Duplikuj",
    signature_copy_name: "{{name}} (kopia)",
    signature_stays_in_list: "Jego podpis pozostaje na Twojej liście.",
    signatures_stay_with_addresses:
      "Podpisy pozostają przy tych samych adresach e-mail.",
    address_change_effect_alias_body_keeps_signatures:
      "Reguły, przekierowania i aliasy odwrotne ustawione dla tego aliasu zostają usunięte. Wiadomości wysyłane na ten adres nadal docierają, teraz jako Twój adres główny.",
    signature_alias: "Zastosuj do",
    signature_placement_inherit: "Użyj ustawienia globalnego",
    signature_alias_conflict_error:
      "Inny podpis już używa tego aliasu. Wybierz inny alias.",
    email_templates_title: "Szablony e-mail",
    email_templates_description:
      "Twórz i zarządzaj wielokrotnego użytku szablonami e-mail. Wszystkie szablony są szyfrowane end-to-end.",
    your_templates: "Twoje szablony ({{count}})",
    add_template: "Dodaj szablon",
    template_name: "Nazwa szablonu",
    template_name_placeholder: "np. Prośba o spotkanie",
    category: "Kategoria",
    category_placeholder: "np. Praca, Osobiste",
    template_content: "Treść szablonu",
    template_content_placeholder:
      "Witaj [Imię],\n\nChciałbym umówić się na spotkanie...\n\nZ poważaniem",
    placeholders_hint:
      "Używaj symboli zastępczych, takich jak [Imię] i [Data], aby dostosować każdy e-mail.",
    update_template: "Zaktualizuj szablon",
    create_template: "Utwórz szablon",
    no_templates_yet: "Brak szablonów",
    no_templates_description:
      "Utwórz swój pierwszy szablon, aby przyspieszyć redagowanie e-maili.",
    spam_filtering_title: "Filtrowanie spamu",
    spam_filtering_description:
      "Skonfiguruj sposób wykrywania i zarządzania spamem.",
    spam_sensitivity: "Czułość filtra spamu",
    auto_delete_spam_after: "Automatycznie usuwaj spam po",
    auto_delete_trash_after: "Automatycznie usuwaj kosz po",
    auto_delete_trash_description:
      "Wiadomości są trwale usuwane po upływie tego czasu od przeniesienia ich do Kosza.",
    spam_delete_hint: "Spam starszy niż ten okres zostanie trwale usunięty",
    save_changes: "Zapisz zmiany",
    spam_low: "Niska",
    spam_low_description: "Filtrowany jest tylko oczywisty spam",
    spam_medium: "Średnia",
    spam_medium_description: "Zrównoważone filtrowanie",
    spam_high: "Wysoka",
    spam_high_description:
      "Agresywne filtrowanie, może przechwytywać niektóre prawidłowe e-maile",
    retention_7_days: "7 dni",
    retention_14_days: "14 dni",
    retention_30_days: "30 dni",
    retention_60_days: "60 dni",
    retention_90_days: "90 dni",
    retention_days_count: "{{ days }} dni",
    retention_180_days: "180 dni",
    retention_365_days: "365 dni",
    retention_never: "Nigdy (przechowuj na zawsze)",
    import_emails_title: "Importuj e-maile",
    import_add_another: "Dodaj kolejne konto",
    import_choose_source: "Wybierz źródło",
    import_emails_description:
      "Przenieś e-maile z Gmail, Outlook lub innych usług pocztowych. Przesyłane pliki są szyfrowane na Twoim urządzeniu, a poczta z połączonego konta jest szyfrowana przez serwery Aster przed zapisaniem.",
    import_emails_button: "Importuj e-maile",
    recent_imports: "Ostatnie importy",
    status_pending: "Oczekujący",
    status_in_progress: "W trakcie",
    status_completed: "Zakończony",
    status_failed: "Niepowodzenie",
    status_active_attention_tip:
      "Aster nie może znaleźć niektórych rekordów DNS tej domeny. Sprawdź, czy nadal istnieją, a następnie zweryfikuj je ponownie.",
    status_active_tip:
      "Twoja domena jest skonfigurowana i gotowa do wysyłania i odbierania poczty.",
    status_pending_tip:
      "Oczekuje, ponieważ Aster nie znalazł jeszcze Twoich rekordów DNS. Dodaj je u swojego dostawcy DNS, a następnie zweryfikuj.",
    status_verifying_tip:
      "Aster sprawdza Twoje rekordy DNS. Po ich dodaniu może to potrwać kilka minut.",
    status_dns_pending_tip:
      "Oczekuje, ponieważ brakuje niektórych rekordów DNS lub nie zostały jeszcze rozpropagowane. Zmiany DNS mogą potrwać do 48 godzin.",
    status_suspended_tip:
      "Ta domena jest zawieszona. Skontaktuj się z pomocą techniczną, aby ją przywrócić.",
    status_failed_tip:
      "Aster nie mógł zweryfikować tej domeny. Sprawdź, czy rekordy DNS się zgadzają, a następnie zweryfikuj ponownie.",
    status_cancelled: "Anulowany",
    status_interrupted: "Przerwany",
    import_interrupted_hint:
      "Aby dodać resztę, zaimportuj ten sam plik ponownie. Aster Mail pominie wiadomości, które już są w Twojej skrzynce.",
    import_interrupted_error:
      "Ten import zatrzymał się przed zakończeniem. Aby dodać resztę, zaimportuj ten sam plik ponownie. Aster Mail pominie wiadomości, które już są w Twojej skrzynce.",
    just_now: "Właśnie teraz",
    source_import: "Import {{source}}",
    imported_skipped: "{{imported}} zaimportowanych{{skipped}}",
    export_import_settings_title: "Eksport i import ustawień",
    export_import_settings_description:
      "Utwórz kopię zapasową ustawień lub przenieś je na inne konto",
    export_settings: "Eksportuj ustawienia",
    import_settings_button: "Importuj ustawienia",
    invalid_settings_format:
      "Ten plik nie pasuje do oczekiwanego formatu ustawień. Spróbuj innego eksportu. Bieżące ustawienia pozostają bez zmian.",
    settings_imported: "Ustawienia zaimportowane",
    rule_name_optional: "Nazwa reguły (opcjonalnie)",
    rule_name_placeholder:
      "np. E-maile służbowe, Kopia zapasowa newslettera...",
    conditions: "Warunki",
    value_placeholder: "Wartość...",
    add_condition: "Dodaj warunek",
    and_logic_hint: "Wiele warunków używa logiki AND, wszystkie muszą pasować",
    forward_to: "Przekieruj do",
    email_address_input_placeholder: "Wprowadź adres e-mail...",
    add_another_address: "Dodaj kolejny adres",
    keep_copy_inbox: "Zachowaj kopię w skrzynce odbiorczej",
    save_rule: "Zapisz regułę",
    all_emails_option: "Wszystkie e-maile",
    from_option: "Od",
    to_option: "Do",
    subject_option: "Temat",
    contains_option: "zawiera",
    equals_option: "równa się",
    starts_with_option: "zaczyna się od",
    ends_with_option: "kończy się na",
    matches_regex_option: "pasuje do wyrażenia regularnego",
    account_diagnostics: "Diagnostyka konta",
    connection_status: "Status połączenia",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Ostatnio sprawdzono: {{time}}",
    error_details: "Szczegóły błędu",
    consecutive_failures: "{{count}} niepowodzeń z rzędu",
    server_capabilities: "Możliwości serwera",
    tls_information: "Informacje TLS",
    run_health_check: "Uruchom diagnostykę",
    connection_failed:
      "Nie udało się połączyć. Sprawdź ustawienia i spróbuj ponownie.",
    removed_forwarding_rule: 'Usunięto regułę przekierowania "{{ name }}"',
    removed_forwarding_rules_count: "Usunięto {{ count }} reguł przekierowania",
    removed_forwarding_rules_count_one:
      "Usunięto {{ count }} regułę przekierowania",
    removed_forwarding_rules_count_few:
      "Usunięto {{ count }} reguły przekierowania",
    customize_toolbar: "Dostosuj pasek narzędzi",
    customize_toolbar_description:
      "Wybierz, które akcje pojawiają się na dolnym pasku narzędzi.",
    toolbar_dots_hint: "Menu z trzema kropkami zawsze zawiera wszystkie opcje.",
    toolbar_section_quick_actions: "Szybkie akcje",
    toolbar_section_organize: "Organizuj",
    haptic_feedback_title: "Informacja zwrotna dotykowa",
    haptic_feedback_label: "Wibruj przy ważnych działaniach",
    swipe_actions: "Gesty przesuwania",
    swipe_left: "Przesuń w lewo",
    swipe_right: "Przesuń w prawo",
    swipe_none: "Brak",
    swipe_toggle_read: "Oznacz jako przeczytane lub nieprzeczytane",
    swipe_actions_description:
      "Wybierz, co się stanie po przesunięciu e-maila w lewo lub w prawo.",
    badges_title: "Odznaki",
    badges_description: "Pokaż zdobyte odznaki.",
    badges_description_full:
      "Odznaki zdobyte na Twoim koncie są wyświetlane w profilu i opcjonalnie w e-mailach.",
    no_encryption_key: "Brak klucza szyfrowania",
    encryption_key_load_failed:
      "Nie udało się załadować klucza szyfrującego. Sprawdź połączenie i spróbuj ponownie.",
    no_encryption_key_description:
      "Twój klucz szyfrowania zostanie wygenerowany automatycznie",
    encryption_banner_title: "Tylko Ty możesz odblokować swoje klucze prywatne",
    encryption_banner_subtitle:
      "Aster przechowuje Twoją pocztę w postaci zaszyfrowanej, więc nie możemy jej odczytać. Poczta między użytkownikami Aster jest też szyfrowana na Twoim urządzeniu przed wysłaniem.",
    encryption_banner_you: "Ty",
    encryption_banner_recipient: "Odbiorca",
    storage_format_title: "Format przechowywania",
    storage_format_description:
      "Wybierz, gdzie są przechowywane Twoje zaszyfrowane pliki i treści statyczne.",
    storage_format_aster_server: "Serwer Aster",
    storage_format_decentralized_ipfs: "Prywatny IPFS",
    storage_format_ipfs_confirm_title: "Przełącz na magazyn IPFS",
    storage_format_ipfs_confirm_description:
      "Czy na pewno chcesz przełączyć na szyfrowany end-to-end magazyn IPFS?",
    choose_notification_events:
      "Wybierz, które zdarzenia wywołują powiadomienia",
    quiet_hours_schedule: "Harmonogram",
    quiet_hours_schedule_description:
      "Ustaw godziny rozpoczęcia i zakończenia godzin ciszy",
    conversation_grouping: "Grupowanie konwersacji",
    conversation_grouping_description:
      "Grupuj e-maile z tej samej konwersacji razem",
    conversation_grouping_confirm_title: "Wyłączyć grupowanie konwersacji?",
    conversation_grouping_confirm_description:
      "Każdy e-mail będzie wyświetlany w skrzynce jako osobny element, a nie razem z odpowiedziami. Może to utrudnić śledzenie wątków.",
    show_message_size: "Pokaż rozmiar wiadomości",
    relative_dates: "Daty względne",
    relative_dates_description:
      "Pokazuj Dzisiaj i Wczoraj przy najnowszych wiadomościach zamiast daty",
    info_relative_dates_title: "Daty względne",
    info_relative_dates_description:
      "Gdy ta opcja jest włączona, wiadomości z dzisiaj i wczoraj są oznaczane jako Dzisiaj i Wczoraj. Wyłącz ją, aby zawsze widzieć datę i godzinę wysłania lub odebrania wiadomości: na liście wiadomości, w samej wiadomości i na wydruku.",
    emoji_skin_tone: "Odcień skóry emoji",
    emoji_skin_tone_description:
      "Odcień skóry dla emoji osób i dłoni w reakcjach i selektorze emoji",
    info_emoji_skin_tone_title: "Odcień skóry emoji",
    info_emoji_skin_tone_description:
      "Wybierz odcień skóry dla emoji osób i dłoni. Wybór dotyczy selektora emoji i wysyłanych reakcji oraz synchronizuje się na wszystkich Twoich urządzeniach. Emoji bez odcieni skóry pozostają bez zmian.",
    compose_from_selected_alias: "Pisz z wybranego aliasu",
    compose_from_selected_alias_description:
      "Nowe wiadomości używają jako nadawcy aliasu otwartego na pasku bocznym",
    info_compose_from_selected_alias_title: "Pisz z wybranego aliasu",
    info_compose_from_selected_alias_description:
      "Gdy ta opcja jest włączona, nowa wiadomość rozpoczęta przy otwartym aliasie na pasku bocznym jest wysyłana z tego aliasu. Odpowiedzi, przekazania i wersje robocze zachowują swojego nadawcę, a adres Od nadal możesz zmienić przed wysłaniem.",
    show_alias_indicators: "Pokaż wskaźniki aliasów",
    show_alias_indicators_description:
      "Oznaczaj wiadomości, które dotarły przez jeden z Twoich aliasów",
    show_message_size_description:
      "Wyświetlaj rozmiar każdego e-maila na liście w skrzynce",
    auto_save_recipients: "Automatycznie zapisuj ostatnich odbiorców",
    auto_save_recipients_description:
      "Automatycznie zapamiętuj adresy e-mail osób, do których wysyłasz wiadomości, aby szybciej tworzyć nowe e-maile",
    disable_recent_recipients_title: "Wyłączyć ostatnich odbiorców?",
    disable_recent_recipients_description:
      "Spowoduje to trwałe usunięcie wszystkich zapisanych ostatnich odbiorców. Tej operacji nie można cofnąć.",
    disable_and_clear: "Wyłącz i wyczyść dane",
    default_email_app: "Domyślna aplikacja e-mail",
    default_email_app_description:
      "Otwieraj linki mailto: w Aster Mail zamiast domyślnej aplikacji e-mail",
    default_email_app_desktop_description:
      "Otwieraj w Aster Mail linki e-mail z przeglądarki i innych aplikacji",
    default_email_app_confirm_in_settings:
      "Aby dokończyć, wybierz Aster Mail jako aplikację e-mail w otwartym oknie ustawień systemu.",
    default_email_app_change_in_settings:
      "Aby linki e-mail nie otwierały się już w Aster Mail, wybierz inną aplikację e-mail w otwartym oknie ustawień systemu.",
    change_plan: "Zmień plan",
    change_plan_description:
      "Ulepsz lub obniż subskrypcję przez portal rozliczeniowy",
    checkout_welcome: "Witamy w Aster. Twoja subskrypcja jest aktywna.",
    payment_failed_warning:
      "Ostatnia płatność Twoją metodą płatności nie powiodła się. Aby zachować plan, zaktualizuj ją w sekcji Ustawienia > Rozliczenia. Nie ma to wpływu na Twoją pocztę.",
    grace_period_remaining:
      "Pozostało {{days}} dni na aktualizację metody płatności, zanim plan przejdzie na Bezpłatny.",
    update_payment_method: "Zaktualizuj metodę płatności",
    payment_past_due_pay_body:
      "Opłać zaległą fakturę, aby zachować {{plan}}. Możesz zapłacić dowolną kartą, a Twoja poczta działa bez zmian.",
    payment_past_due_pay_body_days:
      "Opłać zaległą fakturę w ciągu {{days}} dni, aby zachować {{plan}}. Potem Twój plan zmieni się na Free. Możesz zapłacić dowolną kartą, a Twoja poczta działa bez zmian.",
    currency: "Waluta",
    select_currency: "Wybierz walutę",
    prices_in_usd_note:
      "Ceny podane w USD. Ostateczna kwota ustalana przy kasie.",
    prices_converted_note:
      "Ceny są przeliczane z dolarów amerykańskich i są orientacyjne. Dokładną kwotę, wraz z opłatą za przewalutowanie, zobaczysz przy płatności.",
    switch_to_yearly: "Przełącz na roczny",
    switch_to_monthly: "Przełącz na miesięczny",
    switch_billing_confirm: "Zmień cykl rozliczeniowy",
    switch_billing_description:
      "Twój cykl rozliczeniowy zostanie zmieniony natychmiast. Proporcjonalny kredyt lub obciążenie zostaną zastosowane na następnej fakturze.",
    switch_billing_savings:
      "Przejście na rozliczanie roczne pozwala zaoszczędzić {{amount}} rocznie.",
    plan_change_confirm_title: "Potwierdzenie zmiany planu",
    plan_change_confirm_description:
      "Ulepszenie do {{plan}}. Pozostaly czas biezacego planu zostanie zaliczony jako kredyt.",
    plan_change_confirm_switch_description:
      "Zmiana planu na {{plan}}. Niewykorzystany czas obecnego planu zostanie zaliczony na poczet nowego.",
    plan_change_credit: "Środki z obecnego planu",
    yearly_switch_description:
      "Twój plan przechodzi teraz na rozliczenie roczne. Dziś płacisz cenę roczną pomniejszoną o kredyt za niewykorzystaną część tego miesiąca.",
    yearly_switch_credit: "Kredyt za resztę tego miesiąca",
    yearly_switch_discount_ends:
      "Twoja obecna zniżka nie przechodzi na rozliczenie roczne, więc powyższa kwota jej nie uwzględnia.",
    yearly_switch_preview_failed:
      "Nie udało się wczytać dzisiejszej kwoty. Zamknij to okno i spróbuj ponownie.",
    plan_change_due_today: "Do zaplaty dzis",
    plan_change_preview_failed:
      "Nie udało się załadować podziału ceny. Spróbuj ponownie.",
    plan_change_confirm_button: "Potwierdź i zapłać",
    plan_change_confirming: "Przetwarzanie...",
    promo_error_invalid:
      "Ten kod promocyjny jest nieprawidłowy. Sprawdź kod i spróbuj ponownie.",
    promo_error_expired: "Ten kod promocyjny wygasł lub nie jest już dostępny.",
    promo_error_not_for_plan: "Ten kod promocyjny nie dotyczy tego planu.",
    promo_error_not_for_plan_change:
      "Tego kodu promocyjnego nie można użyć przy zmianie planu.",
    promo_error_discount_active:
      "Twoja subskrypcja ma już zniżkę, więc nie możesz dodać kolejnego kodu promocyjnego.",
    promo_error_same_plan:
      "Masz już ten plan. Kody promocyjne działają, gdy przechodzisz na inny plan.",
    promo_error_not_upgrade:
      "Kody promocyjne działają, gdy przechodzisz na wyższy plan.",
    promo_error_card_only:
      "Ten kod promocyjny działa tylko przy płatności kartą.",
    promo_error_with_credits:
      "Nie możesz użyć kodu promocyjnego i środków na koncie w tej samej płatności.",
    promo_error_not_for_addon:
      "Kodów promocyjnych nie można używać do dodatków.",
    promo_error_generic:
      "Nie udało się sprawdzić kodu promocyjnego. Spróbuj ponownie za chwilę.",
    plan_change_discount_amount: "{{amount}} zniżki",
    plan_change_discount_once: "{{discount}} na tę płatność",
    plan_change_discount_forever: "{{discount}} na każdą płatność",
    plan_change_discount_months: "{{discount}} przez {{count}} mies.",
    plan_change_discount_months_one: "{{discount}} przez {{count}} miesiąc",
    plan_change_discount_months_other: "{{discount}} przez {{count}} mies.",
    plan_change_discount_label: "Kod promocyjny {{code}}",
    plan_change_price_before_discount: "Cena przed zniżką",
    plan_change_promo_applied:
      "Zastosowano kod {{code}}. Dziś oszczędzasz {{amount}}.",
    plan_change_promo_remove: "Usuń",
    billing_switched: "Cykl rozliczeniowy zmieniony",
    failed_switch_billing:
      "Nie udało się zmienić cyklu rozliczeniowego. Spróbuj ponownie. Obecny cykl nadal obowiązuje.",
    current_billing_interval: "Rozliczanie {{interval}}",
    switching_billing: "Przełączanie...",
    billing_banner_title: "Zyskaj więcej z Aster",
    billing_banner_subtitle:
      "Ulepsz swój plan lub kup dodatkowe miejsce, aby chronić swoją prywatność.",
    billing_banner_cta: "Poznaj opcje",
    storage_addons: "Dodatkowe miejsce",
    storage_addons_monthly_note:
      "Dodatki odnawiają się co miesiąc i są rozliczane oddzielnie od planu. Płacąc kryptowalutą, wybierasz okres przedpłaty.",
    storage_addons_yearly_note:
      "Dodatki odnawiają się co roku i są rozliczane oddzielnie od planu. Jeśli płacisz kryptowalutą, wybierasz okres przedpłaty.",
    storage_addon_supernova_nudge:
      "Jeśli potrzebujesz więcej niż 1 TB, rozważ plan Supernova, który obejmuje 5 TB miejsca.",
    storage_addon_add_size: "Dodaj {{size}}",
    storage_addon_usage_near:
      "Twoja przestrzeń dyskowa jest prawie pełna. Dodaj więcej miejsca, aby nadal otrzymywać pocztę.",
    storage_addon_usage_full:
      "Twoja przestrzeń dyskowa jest pełna. Dodaj więcej miejsca, aby nadal otrzymywać pocztę.",
    bill_addon_summary: "{size} dodatkowej przestrzeni",
    bill_addon_pick_size: "Wybierz, ile chcesz dodać",
    storage_addons_description:
      "Aby zyskać więcej miejsca, dodaj do konta szyfrowaną przestrzeń.",
    per_month_short: "/mies.",
    add_storage: "Dodaj miejsce",
    popular: "Popularne",
    best_value: "Najlepsza oferta",
    storage_purchase_coming_soon: "Dodatki miejsca już wkrótce.",
    purchase_addon: "Kup dodatek",
    addon_purchased: "Dodatek miejsca zakupiony.",
    cancel_addon: "Anuluj",
    addon_cancelled: "Dodatek miejsca anulowany.",
    active_addons: "Twoje aktywne dodatki",
    no_active_addons: "Brak aktywnych dodatków miejsca.",
    confirm_cancel_addon: "Anuluj dodatek miejsca",
    confirm_cancel_addon_description:
      "Anulować ten dodatek miejsca? Dodatkowe miejsce pozostanie dostępne do końca bieżącego okresu rozliczeniowego.",
    addon_purchase_failed:
      "Nie udało się rozpocząć zakupu dodatku. Spróbuj ponownie. Rozliczenia są bez zmian.",
    addon_cancel_failed:
      "Nie udało się anulować dodatku pamięci. Spróbuj ponownie. Dodatek jest nadal aktywny.",
    addon_purchase_success: "Przekierowywanie do kasy...",
    addon_checkout_opened: "Dokończ zakup w nowej karcie.",
    plan_recommended: "Rekomendowane",
    plan_top_tier_title: "Masz najwyższy plan",
    plan_top_tier_note:
      "{{plan}} zawiera najwięcej miejsca ze wszystkich planów. Jeśli potrzebujesz więcej miejsca, możesz dodać dodatkową przestrzeń.",
    plan_add_storage_link: "Dodaj więcej miejsca",
    plan_current_title: "Masz plan {{plan}}",
    plan_current_note:
      "Wykorzystano {{percent}}% miejsca, więc masz go jeszcze sporo.",
    plan_storage_tight_note:
      "Wykorzystano {{percent}}% miejsca. {{plan}} daje więcej przestrzeni.",
    per_year_short: "/rok",
    save_yearly: "Oszczędź {{amount}}",
    plan_most_popular: "Najpopularniejszy",
    plan_billed_monthly: "Płatność co miesiąc",
    billing_monthly: "Miesięcznie",
    billing_yearly: "Rocznie",
    subscribe: "Subskrybuj",
    free_plan_includes: "3 aliasy, 1 własna domena",
    upgrade_for_more:
      "Ulepsz plan, aby zyskać więcej miejsca, aliasów i funkcji",
    free_upgrade_title: "Zyskaj więcej dzięki {{plan}}",
    free_upgrade_price_note: "Plany zaczynają się od {{price}} miesięcznie.",
    upgrade_for_more_short: "Ulepsz, aby zyskać więcej",
    plans_coming_soon: "Subskrypcje planów już wkrótce.",
    free_plan_description:
      "Płatne plany dają więcej miejsca, więcej aliasów i własne domeny.",
    free_plan_banner_title: "Korzystasz z darmowego planu",
    plan_f_storage: "{{value}} szyfrowanego miejsca",
    plan_f_attachments: "Załączniki do {{value}}",
    plan_f_aliases: "{{value}} aliasów e-mail",
    plan_f_domains: "{{value}} domen własnych",
    plan_f_send_limit: "{{value}} e-maili dziennie",
    plan_f_templates: "{{value}} szablonów e-mail",
    plan_f_read_receipts: "Potwierdzenia przeczytania",
    plan_tip_attachments:
      "Łączny rozmiar wszystkich załączników w jednej wiadomości. Pojedynczy plik może mieć do 50 MB.",
    plan_tip_signed_in_accounts:
      "Ile kont Aster możesz mieć jednocześnie zalogowanych na tym samym urządzeniu. Każde konto zachowuje własną subskrypcję, a przełączanie wymaga hasła do danego konta.",
    plan_tip_send_limit:
      "Liczy adresy spoza Aster i zeruje się codziennie o 00:00 UTC. Nowe konta zaczynają od niższego limitu i osiągają pełny w pierwszym tygodniu.",
    plan_tip_ghost_aliases:
      "Wysyłaj wiadomości z losowego adresu, dzięki czemu odbiorcy nie powiążą ich z twoją prawdziwą tożsamością.",
    plan_tip_smart_folders:
      "Automatycznie porządkuj wiadomości w folderach według reguł, które określisz.",
    plan_tip_folder_lock:
      "Zabezpiecz wrażliwe foldery osobnym hasłem, aby zyskać dodatkową warstwę ochrony.",
    plan_tip_sender_pinning:
      "Przypisz alias do wybranych nadawców: tylko oni mogą się z tobą przez niego skontaktować.",
    plan_tip_alias_rules:
      "Blokuj wiadomości lub przenoś je do kosza dla każdego aliasu na podstawie nadawcy albo tematu.",
    plan_tip_reverse_alias:
      "Odpowiadaj na każdą wiadomość bez ujawniania swojego prawdziwego adresu.",
    plan_tip_alias_directory:
      "Wiadomość wysłana na cokolwiek.klucz@{{domain}} automatycznie tworzy nowy alias.",
    plan_tip_instant_alias_delete:
      "Usuwaj aliasy i wygaszaj aliasy Ghost od razu. W planie Supernova nie musisz czekać 30 dni.",
    plan_tip_zero_knowledge:
      "Nie możemy odczytać Twojej przechowywanej poczty, nawet pod przymusem. Twoje klucze są szyfrowane Twoim hasłem przed zapisaniem, więc nigdy nie widzimy ich w postaci niezaszyfrowanej.",
    plan_tip_tracker_protection:
      "Niewidoczne piksele śledzące są usuwane, zanim wiadomość trafi do twojej skrzynki.",
    plan_tip_key_rotation:
      "Automatycznie wymieniaj klucze szyfrowania w regularnych odstępach, aby zwiększyć bezpieczeństwo.",
    plan_tip_imap_smtp:
      "Podłącz Apple Mail, Thunderbird, Outlook lub dowolnego klienta IMAP. Działa dzięki aplikacji Aster Bridge uruchomionej na twoim urządzeniu.",
    plan_tip_external_accounts:
      "Podłącz i synchronizuj pocztę z zewnętrznych usług, takich jak Gmail czy Outlook, bezpośrednio w Aster przez IMAP lub POP3.",
    plan_tip_carddav:
      "Synchronizuj kontakty z aplikacją Kontakty w macOS i iOS, DAVx5 w Androidzie lub dowolnym klientem CardDAV. Działa dzięki aplikacji Aster Bridge uruchomionej na twoim urządzeniu.",
    plan_tip_alias_avatars:
      "Ustaw osobne zdjęcie profilowe dla każdego aliasu i adresu we własnej domenie.",
    plan_f_custom_themes: "Niestandardowe motywy",
    plan_f_smart_folders: "Inteligentne foldery",
    plan_f_imap_smtp: "Dostęp IMAP i SMTP",
    plan_f_imap_smtp_bridge:
      "Dostęp z aplikacji pocztowej (IMAP i SMTP) przez Aster Bridge",
    plan_f_bridge_hint:
      "Działa przez aplikację towarzyszącą Aster Bridge na Twoim urządzeniu.",
    plan_f_external_accounts: "Konta zewnętrzne (IMAP & POP3)",
    plan_f_caldav: "Synchronizacja kalendarza między urządzeniami",
    plan_f_encrypted_exports: "Szyfrowane eksporty",
    plan_f_hardware_keys: "Sprzętowe klucze bezpieczeństwa",
    plan_f_api_access: "Dostęp do API",
    plan_f_support_email: "Wsparcie e-mailowe",
    plan_f_support_priority: "Wsparcie priorytetowe",
    plan_f_support_dedicated: "Dedykowane wsparcie na żywo",
    plan_f_ghost_aliases: "{{value}} aliasów duchów/miesiąc",
    plan_f_signatures: "{{value}} podpisów HTML",
    plan_f_unlimited_folders: "Nieograniczone foldery i etykiety",
    plan_f_unlimited_filters: "Nieograniczone filtry niestandardowe",
    plan_f_vacation_reply: "Automatyczna odpowiedź urlopowa",
    plan_f_catch_all: "Adres zbiorczy",
    plan_f_auto_forwarding: "Automatyczne przekierowanie",
    plan_f_subscription_manager: "Menedżer subskrypcji",
    plan_f_carddav_import: "Import kontaktów CardDAV",
    plan_f_contact_merge: "Kreator scalania kontaktów",
    plan_f_encrypted_export: "Szyfrowany eksport",
    plan_f_password_folders: "Foldery chronione hasłem",
    plan_f_custom_key_rotation: "Własne interwały rotacji kluczy",
    plan_f_multi_accounts: "{{value}} wielokont",
    feature_linked_accounts: "Powiązane konta",
    plan_f_receipt_tracking: "Śledzenie paragonów i przesyłek",
    plan_f_early_access: "Wczesny dostęp do nowych funkcji",
    plan_f_unlimited_contacts: "Nieograniczone kontakty",
    plan_f_unlimited_snoozed: "Nieograniczone odłożone e-maile",
    plan_f_unlimited_scheduled: "Nieograniczone zaplanowane wysyłki",
    plan_f_auto_delete_spam: "Automatyczne usuwanie spamu i kosza",
    plan_f_quiet_hours: "Godziny ciszy",
    storage_approaching_title: "Pamięć się zapełnia.",
    storage_approaching_description:
      "Wykorzystano ponad 75% miejsca. Usuń stare wiadomości lub zmień plan na wyższy, zanim miejsce się skończy.",
    storage_warning_title: "Mało wolnej pamięci.",
    storage_warning_description:
      "Wykorzystano ponad 90% miejsca. Usuń część wiadomości lub zmień plan na wyższy, aby nadal otrzymywać nową pocztę.",
    storage_overview_description:
      "Sprawdź, co zajmuje miejsce, i usuń to, czego nie potrzebujesz.",
    storage_promo_title: "Oszczędzaj na dodatkowym miejscu",
    storage_promo_body:
      "Zyskaj {{percent}}% zniżki na pierwsze {{months}} miesiące dodatkowego miejsca.",
    storage_promo_body_singular:
      "Zyskaj {{percent}}% zniżki na pierwszy miesiąc dodatkowego miejsca.",
    storage_promo_note: "Zniżka dotyczy tylko pierwszego dodatku pojemności.",
    storage_select_option_first:
      "Aby kupić więcej miejsca, najpierw wybierz opcję.",
    storage_promo_cta: "Zobacz dodatki",
    storage_used_of_total: "Wykorzystano {{used}} z {{total}}",
    storage_hero_title: "Miejsce w Aster",
    inbox_footer_legal: "Informacje prawne",
    inbox_footer_terms: "Warunki",
    inbox_footer_privacy: "Prywatność",
    inbox_footer_other_device_activity:
      "Ostatnia aktywność na innym urządzeniu: {{time}}",
    inbox_footer_only_this_device: "Zalogowano tylko na tym urządzeniu",
    storage_nudge_almost_title: "Miejsce na dane jest prawie pełne",
    storage_nudge_critical_title: "Prawie skończyło Ci się miejsce",
    storage_nudge_full_title: "Miejsce na dane jest pełne",
    storage_nudge_offer: "Dodaj {{size}} za {{price}} miesięcznie",
    storage_nudge_offer_generic: "Ulepsz plan, aby zyskać więcej miejsca",
    storage_nudge_body:
      "Gdy miejsce się zapełni, nie wyślesz ani nie zaimportujesz poczty.",
    storage_nudge_full_body:
      "Nie możesz wysyłać ani importować poczty, dopóki nie zwolnisz miejsca. Istniejąca poczta jest bezpieczna.",
    storage_nudge_free_up: "Zwolnij miejsce",
    storage_nudge_get_storage: "Dodaj miejsce",
    storage_free_space: "Wolne: {{size}}, wykorzystano {{percent}} miejsca",
    storage_breakdown_title: "Co zajmuje miejsce",
    storage_breakdown_empty: "Nic jeszcze nie zajmuje miejsca.",
    storage_col_category: "Kategoria",
    storage_col_items: "Elementy",
    storage_items_count: "{{count}} elementów",
    storage_items_count_one: "{{count}} element",
    storage_col_size: "Rozmiar",
    storage_col_share: "Udział",
    storage_capacity_title: "Pojemność",
    storage_included_with_plan: "W ramach planu",
    storage_from_addons: "Z dodatków",
    storage_family_allocation: "Twój przydział rodzinny",
    storage_member_allocation_title: "Przydział miejsca w rodzinie",
    storage_manage_family: "Zarządzaj rodziną",
    storage_unassigned: "{{size}} nieprzydzielone",
    storage_family_plan_shared: "Twój plan obejmuje {{size}}, współdzielone z całą rodziną.",
    storage_total_capacity: "Łączna pojemność",
    storage_available: "Dostępne",
    storage_folders_title: "Największe foldery",
    storage_folders_desc:
      "Rozmiar każdego bloku odpowiada miejscu zajmowanemu przez folder. Wybierz blok, aby zobaczyć szczegóły.",
    storage_folders_empty: "Żaden folder nie zajmuje jeszcze miejsca.",
    storage_folder_share: "{{percent}} zajętego miejsca",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "Średnio {{size}} na wiadomość",
    storage_other_folders: "Inne foldery",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Można wyczyścić",
    storage_insight_reclaimable_hint: "Kosz i spam",
    storage_insight_largest: "Największa kategoria",
    storage_insight_average: "Średni rozmiar elementu",
    storage_insight_items: "Łączna liczba elementów",
    storage_status_healthy: "Dużo wolnego miejsca",
    storage_status_filling: "Zapełnia się",
    storage_status_critical: "Prawie pełna",
    storage_status_full: "Pamięć pełna",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Każdy kwadrat to 1% Twojego miejsca.",
    storage_cleanup_done: "Zwolniono miejsce",
    storage_cleanup_failed: "Nie udało się zwolnić miejsca. Spróbuj ponownie.",
    storage_cleanup_confirm:
      "Spowoduje to trwałe usunięcie elementów: {{count}} i zwolnienie {{size}}. Nie można tego cofnąć.",
    storage_locked_title: "Pamięć jest pełna.",
    storage_locked_description:
      "Nowa poczta jest wstrzymana do czasu zwolnienia miejsca. Aby znów otrzymywać pocztę, usuń część wiadomości lub ulepsz plan. Istniejąca poczta jest bezpieczna.",
    storage_locked_bounce_warning:
      "Poczta przychodząca będzie odrzucana za {{days}} dni, jeśli nie zwolnisz miejsca. Usuń część wiadomości lub zmień plan na wyższy, aby nadal ją otrzymywać.",
    storage_full:
      "Pamięć jest pełna. Aby zrobić miejsce, ulepsz plan lub usuń część wiadomości.",
    plan_limit_reached:
      "Osiągnięto limit bieżącego planu. Zmień plan na wyższy lub usuń część elementów, aby zwolnić miejsce.",
    upgrade_to_unlock: "Ulepsz, aby zyskać więcej",
    usage_overview: "Przegląd użycia",
    usage_overview_description: "Śledź bieżące wykorzystanie funkcji planu.",
    usage_aliases: "Aliasy e-mail",
    usage_domains: "Domeny własne",
    usage_templates: "Szablony e-mail",
    usage_signatures: "Podpisy",
    usage_ghost_aliases: "Aliasy Ghost w tym miesiącu",
    usage_storage: "Miejsce",
    usage_linked_accounts: "Zalogowane konta",
    upgrade_linked_accounts_note:
      "Nie ma to wpływu na Twoje konta. Ten limit określa, ile kont to urządzenie może jednocześnie utrzymywać zalogowanych.",
    upgrade_linked_accounts_link: "Sprawdź, jak działają liczne konta",
    usage_of: "{{current}} z {{limit}}",
    usage_unlimited: "Bez limitu",
    usage_at_limit: "Osiągnięto limit",
    usage_loading: "Ładowanie danych użycia...",
    promo_code: "Kod promocyjny",
    promo_code_placeholder: "Wprowadź kod promocyjny",
    apply_promo: "Zastosuj",
    promo_applied: "Kod promocyjny zastosowany",
    promo_invalid:
      "Ten kod promocyjny jest nieprawidłowy. Sprawdź kod i spróbuj ponownie.",
    promo_expired: "Ten kod promocyjny nie jest już aktywny.",
    promo_already_used: "Ten kod promocyjny został już użyty na tym koncie.",
    promo_discount_percent: "{{value}}% zniżki",
    promo_discount_fixed: "{{value}}$ zniżki",
    promo_validating: "Weryfikowanie...",
    promo_applying: "Stosowanie...",
    promo_apply: "Zastosuj",
    checkout_title: "Dokończ zakup",
    checkout_term_title: "Długość subskrypcji",
    checkout_term_save: "Oszczędzasz {{amount}}",
    checkout_term_per_month: "{{amount}}/miesiąc",
    checkout_term_crypto_only: "Tylko kryptowaluty",
    billing_onion_card_notice:
      "Aby zapłacić kartą, zaloguj się na app.astermail.org. Pod tym adresem płacisz kryptowalutą.",
    checkout_card_term_unavailable:
      "Okres 2-letni jest dostępny przy płatności kryptowalutami.",
    checkout_term_total: "{{amount}} łącznie",
    checkout_method_description: "Wybierz sposób płatności.",
    checkout_method_card_note:
      "Odnawia się automatycznie, dopóki nie anulujesz.",
    checkout_method_crypto_note:
      "Płacisz raz za wybrany okres. Nic nie odnawia się automatycznie.",
    checkout_method_title: "Metoda płatności",
    checkout_description: "Wprowadź dane płatności, aby subskrybować.",
    autorenew_notice:
      "Subskrypcja odnawia się automatycznie za {amount}, dopóki jej nie anulujesz. Aby uniknąć kolejnej opłaty, anuluj ją w Ustawieniach przed datą odnowienia.",
    autorenew_notice_short:
      "Przy płatności kartą plan odnawia się automatycznie. Aby uniknąć kolejnej opłaty, anuluj go w Ustawieniach przed datą odnowienia.",
    payment_complete: "Płatność zakończona",
    payment_success: "Płatność zakończona pomyślnie",
    payment_failed:
      "Nie udało się obciążyć metody płatności. Spróbuj ponownie lub zaktualizuj metodę płatności w Ustawienia > Rozliczenia.",
    payment_activation_pending:
      "Płatność została zrealizowana, ale twój plan nie jest jeszcze aktywny. Odśwież stronę za chwilę. Jeśli nadal jest nieaktywny, skontaktuj się z pomocą techniczną.",
    payment_details: "Szczegóły płatności",
    processing_payment: "Przetwarzanie płatności...",
    subscribe_now: "Subskrybuj teraz",
    stripe_secure_notice:
      "Zabezpieczone przez Stripe. Dane płatności są szyfrowane.",
    preparing_checkout: "Przygotowywanie kasy...",
    stripe_not_configured: "System płatności nie jest skonfigurowany.",
    try_again: "Spróbuj ponownie",
    view_all_features: "Zobacz wszystkie funkcje",
    plan_everything_in: "Wszystko z {{plan}}, a także",
    compare_features_show: "Porównaj funkcje według planu",
    compare_features_hide: "Ukryj porównanie",
    plan_compare_included: "W zestawie",
    plan_compare_not_included: "Brak w zestawie",
    compare_plans: "Porównaj wszystkie plany",
    feature: "Funkcja",
    manage_payment_methods: "Zarządzaj metodami płatności",
    payment_methods_title: "Metody płatności",
    payment_methods_description: "Zarządzaj zapisanymi metodami płatności",
    add_payment_method: "Dodaj metodę płatności",
    default_card: "Domyślna",
    card_expires: "Wygasa",
    adding_card: "Dodawanie...",
    card_added: "Metoda płatności dodana",
    payment_retry_succeeded:
      "Płatność została zrealizowana. Twój plan pozostaje aktywny.",
    payment_retry_failed:
      "Bank odrzucił tę kartę. Wypróbuj inną metodę płatności.",
    card_removed: "Metoda płatności usunięta",
    default_updated: "Domyślna metoda płatności zaktualizowana",
    payment_settled:
      "Domyślna metoda płatności zaktualizowana. Zaległa należność została opłacona.",
    payment_still_due:
      "Twoja karta została zapisana, ale zaległa należność nie została opłacona. Wypróbuj inną kartę, aby zachować swój plan.",
    no_payment_methods: "Brak zapisanych metod płatności",
    save_card: "Zapisz kartę",
    cancel_reason_title: "Zanim odejdziesz",
    cancel_reason_description:
      "Co skłoniło Cię do rezygnacji? To opcjonalne i pomaga nam się poprawiać.",
    cancel_reason_too_expensive: "Zbyt drogo",
    cancel_reason_not_using: "Za rzadko z tego korzystam",
    cancel_reason_missing_feature: "Brakuje funkcji, której potrzebuję",
    cancel_reason_switched_provider: "Przeszedłem do innego dostawcy",
    cancel_reason_bugs: "Zbyt wiele błędów lub problemów",
    cancel_reason_privacy_trust: "Obawy o prywatność lub zaufanie",
    cancel_reason_just_testing: "Tylko testowałem",
    cancel_reason_other: "Inny powód",
    cancel_reason_delivery_problems: "Problemy z dostarczaniem e-maili",
    cancel_reason_payment_issue: "Problemy z płatnością lub rozliczeniami",
    cancel_reason_no_auto_renew: "Nie chcę automatycznego odnawiania",
    cancel_reason_duplicate_account: "Mam inne konto Aster",
    cancel_reason_placeholder_delivery_problems:
      "Które wiadomości nie zostały wysłane lub nie dotarły?",
    cancel_reason_placeholder_payment_issue: "Co poszło nie tak z płatnością?",
    cancel_reason_placeholder_no_auto_renew: "Jak wolisz płacić?",
    cancel_reason_placeholder_duplicate_account:
      "Dlaczego zostajesz przy innym koncie?",
    cancel_reason_text_placeholder: "Chcesz coś dodać? (opcjonalnie)",
    cancel_reason_placeholder_too_expensive:
      "Jaka cena wydałaby się odpowiednia?",
    cancel_reason_placeholder_not_using:
      "Co sprawiłoby, że korzystasz z tego na co dzień?",
    cancel_reason_placeholder_missing_feature: "Której funkcji potrzebujesz?",
    cancel_reason_placeholder_switched_provider:
      "Do jakiej usługi przechodzisz i co przeważyło?",
    cancel_reason_placeholder_bugs: "Który problem przeszkadzał najbardziej?",
    cancel_reason_placeholder_privacy_trust: "Co wzbudziło te obawy?",
    cancel_reason_placeholder_just_testing: "Co chcesz sprawdzić?",
    cancel_reason_placeholder_other: "Co przesądziło o rezygnacji?",
    cancel_not_cancellable:
      "Tej subskrypcji nie można anulować w aplikacji. Skontaktuj się z pomocą techniczną.",
    cancel_failed:
      "Plan nie został anulowany. Rozliczenia się nie zmieniły, więc możesz spróbować ponownie.",
    cancel_reason_continue: "Dalej",
    cancel_impact_title: "Co się zmieni po anulowaniu",
    cancel_impact_description:
      "Twój plan pozostaje aktywny do {{date}}. Potem:",
    cancel_impact_description_nodate:
      "Gdy zakończy się bieżący okres rozliczeniowy:",
    cancel_impact_loading: "Sprawdzanie, co zmieni się na Twoim koncie...",
    cancel_impact_unavailable:
      "Nie udało się wczytać szczegółów. Nadal możesz anulować.",
    cancel_impact_storage: "Przestrzeń spada z {{current}} do {{after}}.",
    cancel_impact_storage_over:
      "Używasz {{used}}, czyli powyżej tego limitu. Dopóki go przekraczasz, poczta przychodząca jest odrzucana, a po 7 dniach odrzucana na stałe.",
    cancel_impact_aliases:
      "{{count}} aliasów przestaje odbierać pocztę {{days}} dni później.",
    cancel_impact_aliases_one:
      "{{count}} alias przestaje odbierać pocztę {{days}} dni później.",
    cancel_impact_aliases_few:
      "{{count}} aliasy przestają odbierać pocztę {{days}} dni później.",
    cancel_impact_domains: "{{count}} własnych domen zostaje zawieszonych.",
    cancel_impact_domains_one: "{{count}} własna domena zostaje zawieszona.",
    cancel_impact_domains_few: "{{count}} własne domeny zostają zawieszone.",
    cancel_impact_catch_all: "Adresowanie catch-all zostaje wyłączone.",
    cancel_impact_templates:
      "{{count}} szablonów wiadomości zostaje wyłączonych.",
    cancel_impact_templates_one:
      "{{count}} szablon wiadomości zostaje wyłączony.",
    cancel_impact_templates_few:
      "{{count}} szablony wiadomości zostają wyłączone.",
    cancel_impact_signatures: "{{count}} podpisów zostaje wyłączonych.",
    cancel_impact_signatures_one: "{{count}} podpis zostaje wyłączony.",
    cancel_impact_signatures_few: "{{count}} podpisy zostają wyłączone.",
    cancel_impact_family:
      "{{count}} członków rodziny przechodzi w {{days}}-dniowy okres karencji.",
    cancel_impact_family_one:
      "{{count}} członek rodziny przechodzi w {{days}}-dniowy okres karencji.",
    cancel_impact_family_addresses:
      "{{count}} zarezerwowanych adresów rodzinnych zostaje zwolnionych.",
    cancel_impact_family_addresses_one:
      "{{count}} zarezerwowany adres rodzinny zostaje zwolniony.",
    cancel_impact_family_addresses_few:
      "{{count}} zarezerwowane adresy rodzinne zostają zwolnione.",
    cancel_impact_features: "{{count}} płatnych funkcji zostaje wyłączonych.",
    cancel_impact_features_one: "{{count}} płatna funkcja zostaje wyłączona.",
    cancel_impact_features_few: "{{count}} płatne funkcje zostają wyłączone.",
    cancel_impact_reactivate_hint:
      "Nic nie jest usuwane. Ponowna subskrypcja przywraca wyłączone elementy, w granicach nowego planu.",
    cancel_impact_continue: "Przejdź do anulowania",
    cancel_offer_yearly_title: "Zamiast tego płać rocznie",
    cancel_offer_yearly_description:
      "Możesz zachować swój plan i płacić mniej przy rozliczeniu rocznym.",
    cancel_offer_both_title: "Sposoby, by płacić mniej",
    cancel_offer_both_description:
      "Możesz płacić rocznie za obecny plan albo przejść na tańszy plan i zachować swoje konto.",
    cancel_offer_yearly_body:
      "Zachowaj {{plan}} za {{price}} miesięcznie przy rozliczeniu rocznym. Oszczędzasz {{amount}} rocznie w porównaniu z rozliczeniem miesięcznym.",
    cancel_offer_yearly_heading: "{{plan}}, rozliczenie roczne",
    cancel_offer_per_month: "miesięcznie",
    cancel_offer_yearly_billed:
      "{{total}} płatne raz w roku. Oszczędzasz {{amount}} w porównaniu z rozliczeniem miesięcznym.",
    cancel_offer_downgrade_detail:
      "Twoja poczta, aliasy i ustawienia pozostają bez zmian.",
    cancel_offer_save_badge: "Oszczędź {{amount}}",
    cancel_offer_title: "Zamiast tego mniejszy plan",
    cancel_offer_description:
      "Możesz przejść na tańszy plan i zachować swoje konto.",
    cancel_offer_body:
      "{{plan}} kosztuje {{price}} miesięcznie. Twoja poczta, aliasy i ustawienia pozostają na miejscu.",
    cancel_offer_switch: "Przejdź na {{plan}}",
    cancel_offer_hint:
      "Wszystko powyżej limitów mniejszego planu zostanie wyłączone tak samo jak przy anulowaniu.",
    cancel_offer_continue: "Kontynuuj anulowanie",
    cancel_now: "Anuluj subskrypcję",
    cancel_see_options: "Zobacz opcje zachowania planu",
    public_cancel_title: "Anuluj plan",
    public_cancel_description:
      "Aby anulować plan bez logowania, wpisz adres konta. Otrzymasz e-mail z linkiem potwierdzającym.",
    public_cancel_address_label: "Adres Aster Mail",
    public_cancel_submit: "Wyślij link do anulowania",
    public_cancel_done_title: "Sprawdź skrzynkę odbiorczą",
    public_cancel_done_body:
      "Jeśli ten adres ma plan, który można tu anulować, link potwierdzający trafi do jego skrzynki i na e-mail odzyskiwania. Otwórz link w ciągu 24 godzin, aby dokończyć anulowanie.",
    public_cancel_store_note:
      "Jeśli subskrypcja została kupiona przez Google Play lub App Store, anuluj ją w ustawieniach subskrypcji tego sklepu.",
    public_cancel_invalid: "Wpisz prawidłowy adres.",
    public_cancel_error: "Nie udało się wysłać prośby. Spróbuj ponownie.",
    public_cancel_rate_limited: "Zbyt wiele prób. Spróbuj później.",
    public_cancel_sign_in: "Zaloguj się",
    public_cancel_reason_label: "Powód anulowania (opcjonalnie)",
    public_cancel_confirm_title: "Potwierdź anulowanie",
    public_cancel_ends_on: "Twój plan {{plan}} kończy się {{date}}.",
    public_cancel_ends_period:
      "Twój plan {{plan}} kończy się z końcem bieżącego okresu rozliczeniowego.",
    public_cancel_confirm_note:
      "Do tego czasu zachowujesz wszystkie funkcje i nie zostaniesz ponownie obciążony.",
    public_cancel_confirm_button: "Anuluj mój plan",
    public_cancel_keep: "Zachowaj plan",
    public_cancel_alternatives:
      "Aby wstrzymać plan lub przejść na niższą cenę, zaloguj się i otwórz Rozliczenia.",
    public_cancel_confirmed_title: "Twój plan jest anulowany",
    public_cancel_confirmed_note:
      "Potwierdzenie jest w drodze do Twojej skrzynki. Aby jednak zachować plan, zaloguj się, otwórz Rozliczenia i kliknij Aktywuj ponownie.",
    public_cancel_already_title: "Ten plan jest już anulowany",
    public_cancel_link_invalid_title: "Ten link już nie działa",
    public_cancel_link_invalid_body:
      "Linki do anulowania działają raz i wygasają po 24 godzinach. Aby otrzymać nowy link, wpisz adres ponownie.",
    public_cancel_request_again: "Uzyskaj nowy link",
    pause_offer_title: "Zamiast tego wstrzymaj plan",
    pause_offer_description: "Zrób przerwę do 3 miesięcy i niczego nie trać.",
    pause_offer_body:
      "Plan {{plan}} masz do {{date}}. Podczas wstrzymania nie płacisz, Twoje konto korzysta z limitów planu darmowego, a Twoje adresy nadal odbierają pocztę. Nic nie zostaje usunięte.",
    pause_offer_length_label: "Długość wstrzymania",
    pause_length_1: "1 miesiąc",
    pause_length_2: "2 miesiące",
    pause_length_3: "3 miesiące",
    pause_offer_resume_on: "Płatności wznowią się automatycznie {{date}}.",
    pause_offer_action: "Wstrzymaj zamiast tego",
    pause_offer_scheduled_toast:
      "Wstrzymanie zostało zaplanowane. Płatności wznowią się {{date}}.",
    pause_offer_failed: "Nie udało się wstrzymać planu. Spróbuj ponownie.",
    save_offer_title: "Niższa cena zamiast rezygnacji",
    save_offer_description:
      "Możesz zachować plan i przez jakiś czas płacić mniej.",
    save_offer_body:
      "Zachowaj {{plan}} z rabatem {{percent}}% na kolejnych {{count}} płatności miesięcznych. Poczta, adresy i ustawienia pozostają bez zmian.",
    save_offer_body_one:
      "Zachowaj {{plan}} z rabatem {{percent}}% na następną płatność miesięczną. Poczta, adresy i ustawienia pozostają bez zmian.",
    save_offer_body_few:
      "Zachowaj {{plan}} z rabatem {{percent}}% na kolejne {{count}} płatności miesięczne. Poczta, adresy i ustawienia pozostają bez zmian.",
    save_offer_action: "Zachowaj plan z rabatem {{percent}}%",
    save_offer_hint:
      "Po zakończeniu rabatu plan odnawia się w normalnej cenie. Ta oferta jest dostępna raz na konto.",
    save_offer_applied_toast:
      "Rabat jest aktywny. Przez kolejnych {{count}} płatności miesięcznych płacisz o {{percent}}% mniej.",
    save_offer_applied_toast_one:
      "Rabat jest aktywny. Za następną płatność miesięczną płacisz o {{percent}}% mniej.",
    save_offer_applied_toast_few:
      "Rabat jest aktywny. Przez kolejne {{count}} płatności miesięczne płacisz o {{percent}}% mniej.",
    save_offer_failed: "Nie udało się zastosować rabatu. Spróbuj ponownie.",
    pause_cancel_note:
      "Twój plan jest wstrzymany, więc anulowanie działa od razu, a płatności nie zostaną wznowione.",
    pause_scheduled_title: "Wstrzymanie zaplanowane",
    pause_scheduled_body:
      "Twój plan zostanie wstrzymany {{start}}, a płatności wznowią się {{end}}. Do tego czasu nic się nie zmienia.",
    pause_active_title: "Wstrzymany do {{date}}",
    pause_active_body:
      "Podczas wstrzymania nie płacisz, a Twoje konto korzysta z limitów planu darmowego. Poczta, adresy i ustawienia pozostają bez zmian.",
    pause_resume_action: "Wznów",
    pause_cancel_scheduled_action: "Anuluj wstrzymanie",
    pause_resumed_toast: "Twój plan znowu jest aktywny.",
    pause_schedule_cleared_toast:
      "Wstrzymanie zostało anulowane, a plan odnowi się jak zwykle.",
    pause_resume_failed: "Nie udało się wznowić planu. Spróbuj ponownie.",
    cancel_final_title: "Potwierdź anulowanie",
    cancel_final_description:
      "Twój plan {{plan}} zostanie anulowany i kończy się {{date}}. Do tego czasu zachowujesz pełny dostęp.",
    cancel_final_description_nodate:
      "Twój plan {{plan}} zostanie anulowany z końcem bieżącego okresu rozliczeniowego. Do tego czasu zachowujesz pełny dostęp.",
    cancel_final_confirm: "Anuluj mój plan",
    cancel_confirm_title: "Anuluj subskrypcję",
    cancel_confirm_description:
      "Anulować subskrypcję? Plan pozostanie aktywny do końca bieżącego okresu rozliczeniowego.",
    cancel_enter_password: "Wprowadź hasło, aby potwierdzić anulowanie:",
    cancel_password_placeholder: "Wprowadź hasło",
    cancel_confirm_button: "Anuluj subskrypcję",
    cancel_password_required: "Hasło potwierdza, że chcesz anulować.",
    cancel_password_error:
      "Nie udało się anulować planu. Sprawdź hasło i spróbuj ponownie. Plan i rozliczenia pozostają bez zmian.",
    credits: "Kredyty",
    credits_description:
      "Zdobywaj kredyty przez polecenia, kody promocyjne i karty podarunkowe. Kredyty mogą być użyte do odnowienia planu.",
    credit_balance: "Saldo kredytów",
    use_credits_for_renewals: "Użyj kredytów do odnowień",
    use_credits_for_renewals_description:
      "Automatycznie stosuj saldo kredytów do odnowień planu i dodatków. Jeśli saldo nie pokrywa pełnej kwoty, reszta zostanie pobrana z metody płatności.",
    credits_toggle_updated: "Ustawienia kredytów zaktualizowane",
    credits_toggle_failed:
      "Nie udało się zapisać tego ustawienia. Spróbuj ponownie. Poprzednia wartość nadal obowiązuje.",
    credits_earn_first: "Zdobądź kredyty, aby to włączyć",
    recent_transactions: "Ostatnie transakcje",
    view_all_transactions: "Zobacz wszystkie",
    no_credits_yet:
      "Brak kredytów. Zdobywaj kredyty przez polecenia lub karty podarunkowe.",
    credit_type_referral_reward: "Polecenie",
    credit_type_referral_commission: "Prowizja",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promocja",
    credit_type_renewal_deduction: "Odnowienie",
    credit_type_reversal: "Cofnięcie",
    credit_type_purchase: "Zakup",
    top_up_credits: "Doładuj",
    checkout_abandon_confirm: "Anuluj płatność",
    checkout_abandon_keep: "Kontynuuj płatność",
    checkout_abandon_message:
      "Faktura zostaje anulowana i nic nie zostaje pobrane. Możesz zacząć od nowa w dowolnej chwili.",
    checkout_abandon_title: "Anulować tę płatność?",
    checkout_add_promo: "Dodaj kod promocyjny",
    checkout_amount_due: "Kwota do zapłaty",
    checkout_offer_switch_term:
      "Przełącz na {{term}}, aby dostać {{percent}}% zniżki",
    checkout_offer_switch_crypto:
      "Zapłać kryptowalutą, aby dostać {{percent}}% zniżki",
    checkout_offer_switch_card: "Zapłać kartą, aby dostać {{percent}}% zniżki",
    checkout_offer_renewal:
      "{{offer_price}} miesięcznie przez {{months}} mies., potem {{price}} miesięcznie",
    checkout_card_details: "Dane karty",
    checkout_full_features_title: "Funkcje planu {{plan}}",
    checkout_leave_warning:
      "Masz płatność w toku. Jeśli teraz wyjdziesz, płatność nie zostanie dokończona.",
    checkout_pay_amount: "Zapłać {{amount}}",
    checkout_review_title: "Sprawdź i zapłać",
    checkout_what_you_get: "Co otrzymujesz",
    credits_method_card_note:
      "Środki są dodawane, gdy tylko płatność zostanie zatwierdzona.",
    credits_method_crypto_note:
      "Zapłać jednorazowo kryptowalutą. Środki są dodawane po potwierdzeniu płatności w łańcuchu bloków.",
    offer_modal_action: "Skorzystaj z oferty",
    offer_modal_badge: "{{percent}}% taniej",
    new_domain_title: "Witamy w aster.me",
    new_domain_keep_title: "Twój adres nadal działa",
    new_domain_move_title: "Przejdź na aster.me za darmo",
    new_domain_move_action: "Zmień adres",
    new_domain_cx_title: "aster.cx pozostaje Twoje",
    new_domain_terms_title: "Zaktualizowany regulamin",
    new_domain_terms_action: "Przeczytaj regulamin",
    new_domain_support_title: "Wesprzyj tę zmianę",
    offer_modal_dismiss: "Nie teraz",
    new_domain_intro:
      "aster.me to nowa główna domena Aster Mail. Możesz zalogować się na mail.aster.me lub app.astermail.org i zobaczyć tę samą skrzynkę.",
    new_domain_keep_body:
      "Dla {{address}} nic się nie zmienia. Możesz nadal używać tego adresu do wysyłania i odbierania poczty. Nie musisz informować kontaktów ani aktualizować kont.",
    new_domain_move_body:
      "Twoja nazwa jest dla Ciebie zarezerwowana. Możesz raz, w dowolnym planie, zmienić adres główny na {{address}} i zachować stary adres.",
    new_domain_move_body_any:
      "Możesz raz, w dowolnym planie, zmienić adres główny na dostępną nazwę w aster.me i zachować stary adres.",
    new_domain_cx_body:
      "Twoje konto zachowuje pełny dostęp do aster.cx. Na nowych kontach aliasy aster.cx wymagają płatnego planu.",
    new_domain_terms_body:
      "Wraz z nową stroną internetową aktualizujemy nasz regulamin. Zaktualizowany regulamin obejmuje wszystkie produkty i domeny Aster, w tym aster.me.",
    new_domain_support_body:
      "Aster zainwestował {{amount}} w tę domenę. Jeśli chcesz wesprzeć Aster, wybierz płatny plan.",
    new_domain_support_paid:
      "Aster zainwestował {{amount}} w tę domenę. Twój płatny plan wspiera tę pracę. Dziękujemy.",
    offer_modal_fine_print:
      "Kod {{code}} jest naliczany przy płatności. Jedno użycie na konto.",
    offer_modal_first_year_note:
      "Płatność roczna. Za pierwszy rok płacisz {{first}}. Po zakończeniu rabatu plan odnawia się za {{price}} rocznie, dopóki go nie anulujesz.",
    offer_modal_price_note: "Rabat jest naliczany przy płatności.",
    offer_modal_subtitle: "Przejdź na plan {{plan}} w niższej cenie.",
    offer_modal_title: "Zaoszczędź {{percent}}% na swoim planie",
    offer_upgrade_description: "Wybierz plan, aby wykorzystać rabat.",
    offer_upgrade_title: "Twoja oferta czeka",
    plan_cat_advanced_aliases: "Zaawansowane aliasy",
    plan_cat_contacts: "Kontakty",
    plan_cat_general: "Ogólne",
    plan_cat_mail: "Poczta",
    plan_cat_security: "Bezpieczeństwo",
    plan_cat_subscriptions: "Subskrypcje",
    plan_cat_support: "Pomoc",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Działania zbiorcze na aliasach",
    plan_f_alias_csv: "Eksport aliasów do CSV",
    plan_f_alias_import: "Import aliasów",
    plan_f_alias_no_cooldown: "Brak przerwy między aliasami",
    plan_f_alias_pin: "Przypięte aliasy",
    plan_f_alias_transfer: "Przenoszenie aliasów",
    plan_f_allowlist: "Lista dozwolonych nadawców",
    plan_f_biometric: "Odblokowanie biometryczne",
    plan_f_blocked_senders: "Zablokowani nadawcy",
    plan_f_contact_import: "Import kontaktów",
    plan_f_contact_sync: "Synchronizacja kontaktów (CardDAV)",
    plan_f_contacts: "Zaszyfrowane kontakty",
    plan_f_cross_platform:
      "Aplikacje na przeglądarkę, komputer, Androida i iOS",
    plan_f_custom_categories: "Własne kategorie skrzynki odbiorczej",
    plan_f_email_export: "Eksport poczty",
    plan_f_email_import: "Import poczty",
    plan_f_expiration: "Wiadomości z terminem ważności",
    plan_f_folder_auto_clean: "Automatyczne czyszczenie folderów",
    plan_f_folders: "Foldery i etykiety",
    plan_f_sort_folders: "Sortowanie folderów od A do Z",
    plan_f_key_management: "Zarządzanie kluczami",
    plan_f_link_warnings: "Ostrzeżenia o podejrzanych linkach",
    plan_f_one_click_unsub: "Rezygnacja z subskrypcji jednym kliknięciem",
    plan_f_password_emails: "Wiadomości chronione hasłem",
    plan_f_pgp: "Szyfrowanie PGP",
    plan_f_phishing: "Ochrona przed phishingiem",
    plan_f_quick_alias_reply: "Szybka odpowiedź z aliasu",
    plan_f_scheduled_send: "Wysyłka zaplanowana",
    plan_f_snooze: "Odkładanie wiadomości",
    plan_f_sub_categories: "Kategorie subskrypcji",
    plan_f_sub_scanner: "Skaner subskrypcji",
    plan_f_vanguard_app_lock: "Blokada aplikacji",
    plan_f_vanguard_lockdown_mode: "Tryb izolacji",
    plan_f_wkd: "Web Key Directory",
    plan_tip_alias_bulk: "Włącz, wyłącz lub usuń wiele aliasów naraz.",
    plan_tip_alias_csv:
      "Wyeksportuj wszystkie aliasy wraz z ich regułami i stanem do pliku CSV.",
    plan_tip_alias_import: "Przenieś aliasy od innego dostawcy w jednym kroku.",
    plan_tip_alias_no_cooldown:
      "Twórz aliasy jeden po drugim, bez czekania między nimi.",
    plan_tip_alias_pin: "Trzymaj najczęściej używane aliasy na górze listy.",
    plan_tip_alias_transfer:
      "Przenieś alias na inne konto Aster, które należy do ciebie.",
    plan_tip_allowlist:
      "Przepuszczaj wskazanych nadawców, nawet gdy filtr by ich zatrzymał.",
    plan_tip_contact_sync:
      "Synchronizuj kontakty z aplikacją Kontakty w macOS i iOS, z DAVx5 w Androidzie lub z dowolnym klientem CardDAV. Wymaga aplikacji towarzyszącej Aster Bridge na Twoim urządzeniu.",
    plan_tip_custom_categories:
      "Twórz własne karty skrzynki odbiorczej i decyduj, co trafia do każdej z nich.",
    plan_tip_email_export:
      "Pobierz swoją pocztę jako standardowe archiwum, które otworzysz wszędzie.",
    plan_tip_email_import:
      "Przenieś pocztę od innego dostawcy przez IMAP, z zachowaniem folderów.",
    plan_tip_expiration:
      "Ustaw datę, po której wiadomość znika z widoku odbiorcy.",
    plan_tip_extra_alias_domains:
      "Twórz aliasy w kolejnych domenach Aster, nie tylko w astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Twórz aliasy w kolejnych domenach Aster, nie tylko w aster.me i astermail.org.",
    plan_tip_folder_auto_clean:
      "Usuwaj wszystko starsze niż ustawiony okres, folder po folderze.",
    plan_tip_sub_scanner:
      "Znajdź każdy newsletter i usługę, które subskrybujesz, i zrezygnuj z nich w jednym miejscu.",
    plan_tip_vanguard_app_lock:
      "Wymagaj kodu urządzenia lub biometrii przy każdym otwarciu Astera.",
    plan_tip_vanguard_lockdown_mode:
      "Blokuj zdalną treść, linki zewnętrzne i nowych nadawców, dopóki tego nie wyłączysz.",
    plan_tip_wkd:
      "Opublikuj klucz publiczny we własnej domenie, aby każdy mógł go znaleźć i napisać do ciebie z szyfrowaniem.",
    stripe_secure_short: "Zabezpieczone przez Stripe",
    upgrade_external_accounts_note:
      "Zmień plan, aby podłączyć więcej kont zewnętrznych.",
    usage_external_accounts: "Konta zewnętrzne",
    top_up_credits_description:
      "Doładuj konto. Środki są automatycznie zaliczane na poczet odnowień planu.",
    credit_packages_loading: "Wczytywanie pakietów...",
    credit_packages_failed: "Nie udało się wczytać pakietów kredytów.",
    credit_package_bonus: "+{{ bonus }} bonusu",
    credit_package_total: "Łącznie {{ total }}",
    buy_credits: "Kup środki",
    buy_credits_crypto: "Zapłać kryptowalutą",
    buying_credits: "Przekierowywanie...",
    credit_purchase_error:
      "Nie udało się rozpocząć płatności. Spróbuj ponownie.",
    credit_pay_card: "Karta",
    credit_pay_crypto: "Kryptowaluta",
    credits_added_to_account: "Środki zostały dodane do Twojego konta.",
    in_credits: "środków",
    credit_transactions: "Transakcje kredytowe",
    referral_program: "Program poleceń",
    referral_program_description:
      "Zaproś znajomego do Aster Mail. Oboje otrzymacie {{ amount }} dodatkowego miejsca, gdy zacznie korzystać ze swojego konta.",
    your_referral_link: "Twój link polecający",
    copy_link: "Kopiuj link",
    link_copied: "Link skopiowany do schowka",
    total_referrals: "Łącznie poleceń",
    pending_referrals: "Oczekujące",
    completed_referrals: "Zrealizowane",
    credits_earned: "Zdobyte kredyty",
    referral_not_eligible: "Polecenia nie są obecnie dostępne.",
    referral_not_eligible_description: "Spróbuj ponownie później.",
    referral_loading: "Ładowanie informacji o poleceniach...",
    referral_history: "Historia poleceń",
    no_referrals_yet: "Brak zaproszeń. Udostępnij swój link, aby zacząć.",
    referral_status_pending: "Oczekujące",
    referral_status_completed: "Zrealizowane",
    referral_reward_info:
      "Ty i Twój znajomy otrzymujecie po {{ amount }} dodatkowego miejsca. Miejsce pojawia się, gdy znajomy korzysta z konta od kilku dni, i zostaje na Twoim koncie tak długo, jak długo używa Aster Mail.",
    referral_commission_info:
      "Zarabiasz {{ percent }}% z każdej płatności Twoich poleceń, dopóki są subskrybentami.",
    referral_max_credits: "Maksymalne zarobki: {{ value }} rocznie",
    referral_gauge_earned_label: "Zarobione",
    total_earned: "Łącznie zarobione",
    affiliate_program: "Program partnerski",
    partner_headline: "Zarabiaj od 20 do 30% na każdej sprzedaży",
    partner_description:
      "Jeśli prowadzisz serwis z recenzjami, blog, kanał lub agencję, złóż wniosek o prowizję pieniężną zamiast środków na koncie. Otrzymujesz ją od każdej płatności internetowej poleconego subskrybenta, dopóki utrzymuje subskrypcję.",
    partner_apply: "Złóż wniosek o wyższą prowizję",
    partner_contact_higher: "Zapytaj o wyższe stawki",
    partner_contact: "Skontaktuj się z nami",
    partner_contact_subject: "Program partnerski",
    partner_pending_title: "Twój wniosek jest rozpatrywany",
    partner_pending_description:
      "Wniosek złożono {{ date }}. Odpowiadamy e-mailem na adres podany we wniosku.",
    partner_apply_title: "Dołącz do programu partnerskiego",
    partner_apply_description:
      "Opowiedz nam o swojej firmie i o tym, jak chcesz przedstawić Aster.",
    partner_field_company: "Firma",
    partner_field_website: "Strona internetowa",
    partner_field_contact_name: "Imię i nazwisko",
    partner_field_contact_email: "Adres e-mail",
    partner_field_site_type: "Co prowadzisz",
    partner_field_audience: "Odwiedzający lub obserwujący miesięcznie",
    partner_field_commission: "Stawka prowizji",
    partner_field_plan: "Jak chcesz promować Aster",
    partner_company_placeholder: "Przykładowe Recenzje",
    partner_contact_name_placeholder: "Alex Nowak",
    partner_plan_placeholder:
      "Dodam Aster do mojego przewodnika po prywatnej poczcie i zrecenzuję go w filmie.",
    partner_site_type_review_site: "Serwis z recenzjami lub porównaniami",
    partner_site_type_blog: "Blog lub publikacja",
    partner_site_type_video: "Kanał wideo lub społecznościowy",
    partner_site_type_agency: "Agencja lub firma doradcza",
    partner_site_type_other: "Coś innego",
    partner_audience_under_10k: "Poniżej 10 000",
    partner_audience_10k_100k: "Od 10 000 do 100 000",
    partner_audience_100k_1m: "Od 100 000 do 1 miliona",
    partner_audience_over_1m: "Ponad 1 milion",
    partner_commission_20: "20%",
    partner_commission_30: "30%",
    partner_commission_higher: "Ponad 30%",
    partner_choose: "Wybierz opcję",
    partner_higher_rate_hint:
      "W planie podaj oczekiwaną stawkę i grupę odbiorców, do której możesz dotrzeć.",
    device_type_desktop: "Komputer",
    device_type_mobile: "Telefon",
    device_type_web: "Przeglądarka",
    partner_plan_hint:
      "Wymień strony, listy lub filmy, w których pojawi się Aster.",
    partner_apply_note:
      "Te dane wykorzystujemy tylko do rozpatrzenia wniosku. Prowizja jest ograniczona do 5000 USD w miesiącu kalendarzowym, a partnerzy muszą informować, że ją otrzymują, wszędzie tam, gdzie promują Aster.",
    partner_send: "Wyślij wniosek",
    partner_sent: "Wniosek wysłany",
    partner_error_company: "Wpisz nazwę firmy.",
    partner_error_website: "Wpisz pełny adres strony, na przykład example.com.",
    partner_error_contact_name: "Wpisz imię i nazwisko.",
    partner_error_choice: "Wybierz opcję.",
    partner_error_plan: "Opisz swój plan, używając co najmniej 20 znaków.",
    partner_error_rate_limited:
      "Osiągnięto dzisiejszy limit wniosków. Spróbuj ponownie jutro.",
    partner_error_send:
      "Wniosek nie został wysłany. Spróbuj ponownie lub napisz na hello@aster.me.",
    affiliate_status_title: "Status partnera afiliacyjnego",
    affiliate_status_description:
      "Bierzesz udział w Programie Afiliacyjnym Aster Mail i zarabiasz {{ percent }}% prowizji od każdej płatności dokonanej przez poleconych przez Ciebie subskrybentów, dopóki pozostają subskrybentami.",
    affiliate_commission_rate: "Stawka prowizji",
    affiliate_total_earned: "Łącznie zarobione",
    affiliate_amount_owed: "Kwota do wypłaty",
    affiliate_paid_out: "Wypłacono",
    affiliate_brand_badge: "Afiliant marki",
    affiliate_your_link_label: "Twój link afiliacyjny",
    affiliate_lifetime_cap: "Miesięczny limit zarobków: {{ value }}",
    affiliate_cap_resets_in: "Reset za {{ days }} dni",
    affiliate_info_hint_cap_title: "Miesięczny limit zarobków",
    affiliate_info_hint_cap:
      "Prowizje afiliacyjne są ograniczone do {{ value }} na miesiąc kalendarzowy. Po osiągnięciu limitu żadna dodatkowa prowizja nie jest naliczana, dopóki nie zostanie automatycznie zresetowana na początku kolejnego miesiąca, za {{ days }} dni.",
    affiliate_info_hint_paid_out_title: "Wypłacono",
    affiliate_info_hint_paid_out:
      "Łączna kwota prowizji, która została Ci już wypłacona w ramach wszystkich zrealizowanych wniosków o wypłatę. Ta wartość nie jest resetowana co miesiąc.",
    affiliate_info_hint_owed_title: "Kwota należna",
    affiliate_info_hint_owed:
      "Twoje aktualne niewypłacone saldo prowizji. To kwota dostępna do zlecenia jako następna wypłata, która narasta aż do momentu złożenia wniosku.",
    affiliate_info_title: "Warunki programu",
    affiliate_info_step_commission:
      "Prowizja naliczana jest w wysokości {{ percent }}% kwoty zapłaconej przez subskrybenta, przed odliczeniem obowiązujących podatków i opłat. Ma ona charakter cykliczny: otrzymujesz prowizję od każdej płatności odnowieniowej poleconego subskrybenta, dopóki pozostaje on subskrybentem, a nie tylko od jego pierwszej płatności.",
    affiliate_info_step_cap:
      "Łączne zarobki są ograniczone do {{ value }} na miesiąc kalendarzowy na afiliata marki. Limit resetuje się automatycznie na początku każdego miesiąca, a po jego osiągnięciu nie jest naliczana dodatkowa prowizja.",
    affiliate_info_step_payout:
      "Aby zażądać wypłaty, wymagane jest minimalne saldo do wypłaty w wysokości 5 USD. Wnioski o wypłatę są sprawdzane ręcznie przez nasz zespół i po zatwierdzeniu zazwyczaj realizowane w ciągu 3-5 dni roboczych.",
    affiliate_info_step_disclosure:
      "Afiliaci marki są zobowiązani do wyraźnego ujawniania swojego związku afiliacyjnego z Aster Mail wszędzie tam, gdzie promują program, zgodnie z obowiązującymi przepisami dotyczącymi ujawniania treści reklamowych.",
    affiliate_info_step_tax:
      "Ponosisz wyłączną odpowiedzialność za zgłoszenie i odprowadzenie wszelkich podatków należnych od zarobków afiliacyjnych w Twojej jurysdykcji.",
    affiliate_info_step_tax_reporting:
      "Jeśli Twoje łączne zarobki z tytułu prowizji osiągną $2000 lub więcej w danym roku kalendarzowym, jesteśmy zobowiązani zgłosić Twoje zarobki do odpowiedniego organu podatkowego. W tym celu będziemy potrzebować wypełnionego formularza W-9 (dla osób z USA) lub W-8BEN (dla osób spoza USA) w naszej dokumentacji, a kolejne wypłaty zostaną wstrzymane do czasu jego otrzymania. Jeśli nie zostanie dostarczony ważny formularz, przepisy podatkowe mogą wymagać od nas potrącenia części przyszłych wypłat. Skontaktujemy się z Tobą bezpośrednio, jeśli dotyczy to Ciebie.",
    affiliate_info_step_account_binding:
      "Status afiliata i partnera marki jest powiązany wyłącznie z jednym kontem Aster Mail. Nie może zostać przyznany, przeniesiony ani zduplikowany na wielu kontach należących do tej samej osoby lub podmiotu.",
    affiliate_info_footer_note:
      "Niniejsze warunki obowiązują od dnia przystąpienia do programu i mogą być okresowo aktualizowane. Jeśli wprowadzimy istotną zmianę wpływającą na stawkę prowizji, miesięczny limit lub warunki wypłaty, poinformujemy Cię o tym bezpośrednio (w aplikacji lub e-mailem) przed jej wejściem w życie. Dalszy udział w programie po takim powiadomieniu oznacza akceptację zmiany.",
    affiliate_payout_processing_note:
      "Wypłaty są weryfikowane ręcznie i zwykle przetwarzane w ciągu 3-5 dni roboczych.",
    affiliate_payout_email_subject: "Prośba o wypłatę partnerską",
    affiliate_payout_instructions:
      "Poproś o wypłatę poniżej. Otworzymy dla Ciebie gotowy e-mail do hello@aster.me.",
    affiliate_copy_template: "Poproś o wypłatę",
    affiliate_template_copied: "Utworzono prośbę o wypłatę",
    affiliate_payout_email_body:
      "Cześć,\n\nChciałbym poprosić o wypłatę z programu partnerskiego.\n\nID zgłoszenia: {{ request_id }}\nStawka prowizji: {{ commission_percent }}%\nŁącznie zarobione: {{ total_earned }}\nJuż wypłacono: {{ total_paid_out }}\nKwota do wypłaty: {{ outstanding }}\n\nProszę o informację o kolejnych krokach.\n\nDziękuję",
    affiliate_nothing_owed:
      "Nie masz jeszcze żadnej zaległej wypłaty do zażądania.",
    affiliate_payout_request_failed:
      "Nie udało się utworzyć prośby o wypłatę. Spróbuj ponownie.",
    affiliate_email_link_button: "Wyślij link e-mailem",
    affiliate_payout_amount_label: "Kwota do wypłaty",
    affiliate_payout_amount_max: "Maks.",
    affiliate_payout_amount_invalid: "Wprowadź prawidłową kwotę do zażądania.",
    affiliate_payout_amount_exceeds:
      "Ta kwota przekracza Twoje dostępne saldo.",
    affiliate_payout_amount_below_minimum:
      "Minimalna kwota wypłaty wynosi 5 USD.",
    affiliate_learn_more_irs_confirm_title: "Opuścić Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "Zaraz przejdziesz do witryny IRS (irs.gov) w nowej karcie.",
    affiliate_payout_history_title: "Historia wypłat",
    affiliate_payout_history_empty: "Brak dotychczasowych próśb o wypłatę.",
    affiliate_payout_status_pending: "Oczekująca",
    affiliate_payout_status_accepted: "Wypłacona",
    affiliate_payout_status_rejected: "Odrzucona",
    affiliate_payout_requested_on: "Zażądano {{ date }}",
    billing_address: "Adres rozliczeniowy",
    billing_address_description:
      "Dodaj dane rozliczeniowe, aby pojawiały się na fakturach.",
    company_name: "Nazwa firmy",
    vat_number: "Numer NIP",
    address_line1: "Adres linia 1",
    address_line2: "Adres linia 2",
    city: "Miasto",
    state_province: "Województwo / Region",
    postal_code: "Kod pocztowy",
    country: "Kraj",
    save_address: "Zapisz adres",
    address_saved: "Adres rozliczeniowy zapisany",
    address_save_failed:
      "Nie udało się zapisać adresu rozliczeniowego. Spróbuj ponownie. Poprzedni adres nadal jest zapisany.",
    saving: "Zapisywanie...",
    redeem: "Zrealizuj",
    redeeming: "Realizowanie...",
    data_export: "Eksportuj swoje dane",
    data_export_description:
      "Pobierz kopię wszystkich swoich danych, w tym e-maili, kontaktów i ustawień.",
    request_export: "Zażądaj eksportu",
    requesting_export: "Żądanie...",
    export_requested: "Eksport zamówiony. Otrzymasz e-mail, gdy będzie gotowy.",
    export_ready: "Twój eksport jest gotowy do pobrania.",
    export_processing: "Eksport jest przygotowywany...",
    download_export: "Pobierz",
    export_failed:
      "Nie udało się rozpocząć eksportu. Spróbuj ponownie. Twoja poczta jest bez zmian.",
    biennial: "2-letni",
    all_star_features: "Wszystko ze Star, plus:",
    all_nova_features: "Wszystko z Nova, plus:",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "Eksport MBOX lub EML",
    icloud_import: "iCloud Mail",
    icloud_import_description: "Eksport MBOX lub EML",
    manual_import: "Import ręczny",
    manual_import_description: "Prześlij pliki MBOX, EML lub PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Usuń podpis",
    delete_signature_message:
      "Usunąć ten podpis? Tej operacji nie można cofnąć.",
    delete_template_title: "Usuń szablon",
    delete_template_message:
      "Usunąć ten szablon? Tej operacji nie można cofnąć.",
    all_info_permanently_deleted:
      "Wszystkie Twoje dane zostaną trwale usunięte.",
    password_label: "Hasło",
    two_factor_code_label: "Kod dwuskładnikowy",
    type_delete_to_confirm: "Wpisz {word}, aby potwierdzić",
    deleting_label: "Usuwanie...",
    delete_account_button: "Usuń konto",
    alias_is_available: "Ten alias jest dostępny.",
    alias_not_available: "Ten alias jest zajęty. Warto wybrać inny.",
    checking_availability: "Sprawdzanie dostępności...",
    domain_promo_title: "Używaj własnej domeny",
    domain_promo_subtitle:
      "Połącz swoją domenę, aby wysyłać i odbierać e-maile z własnym spersonalizowanym adresem",
    domain_purchase_banner_title: "Zdobądź własną domenę e-mail",
    domain_purchase_banner_subtitle:
      "Wyszukaj, kup i zacznij odbierać pocztę w kilka sekund. DNS konfiguruje się automatycznie.",
    domain_purchase_banner_cta: "Kup domenę",
    domain_purchase_title: "Kup domenę",
    domain_purchase_search_placeholder: "Wyszukaj nazwę domeny",
    domain_purchase_per_year: "{{price}}/rok",
    domain_purchase_term_total: "{{price}} łącznie",
    domain_purchase_how_heading: "Jak to działa",
    domain_purchase_spec_heading: "Szczegóły domeny",
    domain_purchase_spec_registrar_value: "NameSilo, akredytacja ICANN",
    domain_purchase_spec_transfer: "Blokada transferu",
    domain_purchase_spec_transfer_value:
      "60 dni po rejestracji, zgodnie z zasadami ICANN",
    domain_purchase_spec_records: "Rekordy DNS, które możesz dodać",
    domain_purchase_spec_setup: "Czas konfiguracji",
    domain_purchase_spec_setup_value: "Około minuty po płatności",
    domain_purchase_after_heading: "Po dokonaniu płatności",
    domain_purchase_how_search_title: "Wyszukaj nazwę",
    domain_purchase_how_search_desc:
      "Aster sprawdza każde oferowane rozszerzenie i pokazuje cenę za pierwszy rok oraz cenę odnowienia każdego z nich.",
    domain_purchase_how_pay_title: "Zapłać bezpiecznie",
    domain_purchase_how_pay_desc:
      "Wybierz od 1 do 3 lat i zapłać na stronie płatności Stripe. Cenę odnowienia widzisz przed zapłatą.",
    domain_purchase_how_live_title: "Zacznij korzystać",
    domain_purchase_how_live_desc:
      "Aster rejestruje domenę, dodaje rekordy DNS poczty i przygotowuje ją na nowe adresy w około minutę.",
    domain_purchase_faq_heading: "Częste pytania",
    domain_purchase_faq_registrar_q: "Gdzie jest rejestrowana domena?",
    domain_purchase_faq_registrar_a:
      "Aster rejestruje ją dla Ciebie przez NameSilo, rejestratora akredytowanego przez ICANN. Aby później przenieść ją do innego rejestratora, skontaktuj się z pomocą techniczną. ICANN blokuje nowe rejestracje przez pierwsze 60 dni.",
    domain_purchase_faq_renew_q: "Jak działa odnowienie?",
    domain_purchase_faq_renew_a:
      "Przy włączonym automatycznym odnowieniu Aster wysyła Ci cenę e-mailem, a potem obciąża zapisaną kartę 30 dni przed wygaśnięciem domeny. Możesz je wyłączyć i odnowić domenę samodzielnie.",
    domain_purchase_faq_web_q: "Czy mogę użyć domeny do strony internetowej?",
    domain_purchase_faq_web_a:
      "Tak. W zarządzaniu DNS możesz skierować domenę na stronę internetową lub dodać dowolne inne rekordy.",
    domain_purchase_faq_refund_q: "Czy mogę otrzymać zwrot pieniędzy?",
    domain_purchase_faq_refund_a:
      "Rejestracje są ostateczne po utworzeniu domeny. Jeśli domena stanie się niedostępna, zanim Aster ją zarejestruje, płatność zostanie zwrócona automatycznie.",
    domain_purchase_faq_own_q: "Masz już domenę?",
    domain_purchase_faq_own_a:
      "Dodaj ją w Ustawieniach, w sekcji Domeny. Aster pokaże Ci rekordy DNS do dodania u obecnego rejestratora.",
    domain_purchase_taken: "Zajęta",
    domain_purchase_unchecked: "Nie sprawdzono",
    domain_purchase_unchecked_hint:
      "Nie można teraz sprawdzić tej domeny. Spróbuj ponownie później.",
    domain_purchase_no_results: "Nie znaleziono dostępnych domen",
    domain_purchase_renews_at: "Odnowienie za {{price}}/rok",
    domain_purchase_years: "Okres rejestracji",
    domain_purchase_search_hint:
      "Wpisz nazwę lub pełną domenę, na przykład twojanazwa.pl.",
    domain_purchase_status_available: "Dostępna",
    domain_purchase_taken_note:
      "Ta domena jest już zarejestrowana. Wypróbuj jedną z końcówek poniżej.",
    domain_purchase_not_offered: "Niedostępna w ofercie",
    domain_purchase_tld_not_offered:
      "Aster nie sprzedaje domen .{{tld}}. Wypróbuj jedną z końcówek poniżej.",
    domain_purchase_first_year: "Pierwszy rok",
    domain_purchase_first_year_then: "Pierwszy rok, potem {{price}} rocznie",
    domain_purchase_per_year_note: "Rocznie",
    domain_purchase_col_domain: "Domena",
    domain_purchase_col_renewal: "Odnowienie",
    domain_purchase_select: "Wybierz",
    domain_purchase_select_domain: "Wybierz {{domain}}",
    domain_purchase_other_endings: "Więcej rozszerzeń",
    domain_purchase_no_results_hint: "Spróbuj innego słowa lub krótszej nazwy.",
    domain_purchase_included_privacy_desc:
      "Twoje imię, nazwisko i dane kontaktowe nie trafiają do publicznego rekordu WHOIS, jeśli rejestr na to pozwala.",
    domain_purchase_included_dns_desc:
      "Aster dodaje za Ciebie wszystkie rekordy DNS poczty.",
    domain_purchase_included_addresses_title: "Adresy w Twojej domenie",
    domain_purchase_included_addresses_desc:
      "Twórz adresy w domenie. Wliczają się do limitu adresów w Twoim planie.",
    domain_purchase_renewal_heading: "Odnowienie",
    domain_purchase_included_renewal_desc:
      "Odnawiaj automatycznie albo odnów domenę samodzielnie przed jej wygaśnięciem.",
    domain_purchase_renews_on:
      "Wygasa {{date}}. Odnawia się automatycznie za {{price}} rocznie.",
    domain_purchase_expires_on_many:
      "Te domeny wygasają {{date}}. Aby je zachować, odnów je wcześniej za łącznie {{price}} rocznie.",
    domain_purchase_expires_on:
      "Wygasa {{date}}. Aby zachować domenę, odnów ją przed tym dniem za {{price}} rocznie.",
    domain_purchase_card_note:
      "Płacisz na bezpiecznej stronie płatności Stripe.",
    domain_purchase_one_year: "1 rok",
    domain_purchase_n_years: "{{count}} lata",
    domain_purchase_pay_with: "Zapłać przez",
    domain_purchase_pay_card: "Karta",
    domain_purchase_buy: "Kup za {{price}}",
    domain_purchase_error: "Nie udało się dokończyć zakupu. Spróbuj ponownie.",
    domain_purchase_error_taken:
      "Ta domena została właśnie zajęta. Wybierz inną.",
    domain_purchase_error_item_taken:
      "Domena {{domain}} została właśnie zajęta. Usuń ją z zamówienia i spróbuj ponownie.",
    domain_purchase_error_order_not_allowed:
      "To zamówienie nie jest obecnie dostępne na Twoim koncie. Wybierz mniej domen lub krótszy okres albo skontaktuj się z pomocą techniczną.",
    domain_purchase_error_limit:
      "Osiągnięto limit domen w Twoim planie. Przejdź na wyższy plan, aby dodać więcej.",
    domain_purchase_error_slow_down:
      "Zbyt wiele zamówień domen naraz. Dokończ trwające lub poczekaj na ich zakończenie.",
    domain_purchase_setting_up_label: "Proszę czekać, konfigurujemy wszystko",
    domain_purchase_agree_label:
      "Akceptuję {{aster}}, {{registrar}} oraz {{icann}}.",
    domain_purchase_agree_details:
      "Aster rejestruje {{domain}} w Twoim imieniu przez NameSilo, rejestratora akredytowanego przez ICANN. Rejestracja jest ostateczna po utworzeniu domeny.",
    domain_purchase_agree_required: "Zaakceptuj warunki, aby kontynuować.",
    domain_purchase_detail_renewal: "Odnowienie",
    domain_purchase_detail_term: "Rejestracja",
    domain_purchase_detail_term_value: "Od 1 do 3 lat",
    domain_purchase_detail_email: "E-mail",
    domain_purchase_detail_email_value: "Gotowa na Aster Mail",
    domain_purchase_taken_short: "Zarejestrowana przez kogoś innego",
    domain_purchase_unchecked_short: "Spróbuj ponownie za chwilę",
    domain_purchase_progress_title: "Konfigurowanie {{domain}}",
    domain_purchase_step_payment: "Płatność otrzymana",
    domain_purchase_step_registering: "Rezerwujemy Twoją domenę",
    domain_purchase_step_dns: "Konfigurujemy rekordy DNS",
    domain_purchase_step_activating: "Przygotowujemy Twoje skrzynki",
    domain_purchase_step_done: "Domena aktywna",
    domain_purchase_done_note: "Możesz teraz tworzyć adresy w tej domenie.",
    domain_purchase_slow_note:
      "Trwa to dłużej niż zwykle. Dokończymy w tle i powiadomimy Cię e-mailem.",
    domain_purchase_refunded:
      "Ta domena przestała być dostępna, zanim zdążyliśmy ją zarejestrować. Płatność została zwrócona.",
    domain_purchase_try_instead: "Wypróbuj jedną z tych propozycji",
    domain_purchase_empty_subtitle:
      "Wpisz słowo, nazwę lub pełną domenę. Sprawdzamy każdą sprzedawaną końcówkę i pokazujemy, co jest dostępne.",
    domain_purchase_empty_included:
      "Każda domena zawiera skonfigurowany DNS, nieograniczoną liczbę adresów i prywatność WHOIS, jeśli rejestr na to pozwala.",
    domain_purchase_terms_inline:
      "Domeny są rejestrowane przez NameSilo. Dokonując zakupu, akceptujesz {{aster}}, {{registrar}} oraz {{icann}}. Rejestracja jest ostateczna po utworzeniu domeny.",
    domain_purchase_empty_title: "Wpisz nazwę, aby rozpocząć wyszukiwanie",
    domain_purchase_search_failed:
      "Nie udało się ukończyć wyszukiwania. Spróbuj ponownie.",
    domain_purchase_search_rate_limited:
      "Zbyt wiele wyszukiwań. Spróbuj ponownie za minutę.",
    domain_purchase_retry: "Spróbuj ponownie",
    domain_purchase_step_choose: "Wybierz nazwę",
    domain_purchase_step_checkout: "Płatność",
    domain_purchase_step_activate: "Uruchomienie",
    domain_purchase_steps_label: "Etapy zakupu",
    domain_dns_checked: "Rekordy sprawdzone",
    domain_dns_records_load_failed:
      "Nie udało się wczytać rekordów tej domeny.",
    domain_dns_record_found: "Znaleziono",
    domain_dns_record_missing: "Jeszcze nie znaleziono",
    domain_dns_check_records: "Sprawdź rekordy",
    domain_dns_filter_placeholder: "Filtruj domeny",
    domain_dns_preview_title: "Rekordy dodawane przez Aster",
    domain_dns_preview_desc:
      "Gdy kupisz domenę, Aster tworzy te rekordy, aby poczta działała od razu. Obok możesz dodać rekordy dla strony internetowej lub innych usług.",
    domain_dns_preview_mx:
      "Dostarcza pocztę wysłaną na Twoją domenę do skrzynki Aster.",
    domain_dns_preview_spf:
      "Określa serwery, które mogą wysyłać pocztę z Twojej domeny.",
    domain_dns_preview_dkim:
      "Podpisuje wychodzącą pocztę, aby inni dostawcy mogli ją zweryfikować.",
    domain_dns_preview_dmarc:
      "Mówi innym dostawcom, co robić z pocztą podszywającą się pod Twoją domenę.",
    domain_settings_defaults_title: "W cenie każdej domeny",
    domain_settings_registrar: "Rejestrator",
    domain_settings_registrar_desc:
      "NameSilo, rejestrator akredytowany przez ICANN. Aby przenieść domenę, skontaktuj się z pomocą techniczną.",
    domain_settings_payments: "Płatności",
    domain_dns_connect_domain: "Połącz własną domenę",
    domain_dns_empty_desc:
      "Kup domenę lub połącz własną, aby zarządzać tutaj jej rekordami DNS.",
    domain_dns_empty_title: "Brak domen",
    domain_dns_filter_empty: "Żadna domena nie pasuje do filtra.",
    domain_dns_connected_desc:
      "Te domeny korzystają z innego dostawcy DNS. Dodaj tam te rekordy, a potem sprawdź je tutaj.",
    domain_dns_connected_title: "Połączone domeny",
    domain_dns_status_ready: "Znaleziono wszystkie rekordy",
    domain_dns_status_partial: "Znaleziono {{found}} z {{total}} rekordów",
    domain_dns_show_records: "Pokaż rekordy",
    domain_dns_hide_records: "Ukryj rekordy",
    domain_dns_expires_soon:
      "Wygasa {{date}} i nie odnowi się automatycznie. Odnów ją, aby zachować domenę.",
    domain_purchase_intro_title: "Znajdź swoją domenę e-mail",
    domain_purchase_intro_sub:
      "Odpowiedz na dwa pytania, aby zobaczyć, które domeny są dostępne.",
    domain_purchase_intro_name_q:
      "Jaką nazwę chcesz? Twoja firma, Twój projekt albo po prostu Ty.",
    domain_purchase_intro_name_ph:
      "Wpisz nazwę, np. kawiarniaport albo alexcarter",
    domain_purchase_intro_tld_q: "Masz ulubioną końcówkę?",
    domain_purchase_intro_cta: "Pokaż dostępne domeny",
    domain_purchase_intro_skip: "Pomiń i wyszukaj",
    domain_purchase_intro_replay: "Pokaż ponownie start z przewodnikiem",
    domain_purchase_intro_examples: "Albo zacznij od przykładu",
    domain_purchase_intro_tld_title: "Teraz wybierz końcówkę",
    domain_purchase_intro_tld_sub:
      "Końcówka zmienia cenę i charakter Twojego adresu. Jeśli nie masz pewności, zostaw Wszystkie, aby zobaczyć wszystko, co pasuje.",
    domain_purchase_results_for: "Wyniki dla {{name}}",
    domain_purchase_results_for_sub:
      "Wybierz domenę. Płatność zajmuje około minuty, a nowy adres może odbierać pocztę od razu po jej zakończeniu.",
    domain_purchase_change_name: "Zmień nazwę",
    domain_purchase_purchased_desc:
      "Domeny kupione przez Aster pojawiają się tutaj i automatycznie działają jak domeny własne. Wybierz nazwę, zapłać i korzystaj od razu.",
    domain_purchase_filter_price: "Maksymalna cena",
    domain_purchase_filter_price_any: "Dowolna cena",
    domain_purchase_more_suggestions: "Wygeneruj więcej pomysłów",
    domain_purchase_sort_by: "Sortuj według",
    domain_purchase_results_heading: "Wyniki",
    domain_purchase_total_results: "Łącznie wyników: {{count}}",
    domain_purchase_total_results_one: "Łącznie wyników: {{count}}",
    domain_purchase_save_percent: "Oszczędzasz {{percent}}%",
    domain_purchase_cart: "Koszyk",
    domain_purchase_add_to_cart_short: "Dodaj do koszyka",
    domain_purchase_cart_empty: "Twój koszyk jest pusty",
    domain_purchase_cart_empty_hint:
      "Wyszukaj nazwę i wybierz Dodaj do koszyka.",
    domain_purchase_cart_first_year: "Suma za pierwszy rok",
    domain_purchase_nav_pricing: "Cennik",
    domain_purchase_nav_connect: "Połącz domenę",
    domain_purchase_nav_search: "Wyszukaj domenę",
    domain_purchase_pricing_filter: "Filtruj końcówki",
    domain_purchase_pricing_empty: "Żadna końcówka nie pasuje do wyszukiwania.",
    domain_purchase_sample_prices:
      "Przykładowe ceny dla {{name}}. Wyszukaj swoją domenę, aby zobaczyć jej cenę.",
    domain_transfer_in_support:
      "Zapytaj pomoc techniczną o przeniesienie domeny",
    domain_transfer_in_subject: "Przeniesienie domeny do Aster",
    domain_purchase_prices_failed:
      "Nie udało się wczytać cen. Spróbuj ponownie później.",
    domain_purchase_withdrawal_notice:
      "Aster rozpoczyna rejestrację zaraz po płatności. Po zarejestrowaniu domeny nie możesz odstąpić od zamówienia ani otrzymać zwrotu.",
    domain_purchase_auto_renew_consent:
      "Upoważniasz Aster do obciążania Twojej karty kwotą {{price}} co roku przy odnowieniu domeny. Automatyczne odnawianie możesz w każdej chwili wyłączyć w Moich domenach.",
    domain_purchase_cart_aria: "Koszyk, domeny: {{count}}",
    domain_purchase_cart_aria_one: "Koszyk, domeny: {{count}}",
    domain_purchase_add_to_cart: "Dodaj {{domain}} do koszyka",
    domain_purchase_remove_from_cart: "Usuń {{domain}} z koszyka",
    domain_purchase_checkout: "Przejdź do kasy",
    domain_purchase_one_domain: "1 domena",
    domain_purchase_n_domains: "Domeny: {{count}}",
    domain_purchase_cart_full: "Koszyk mieści maksymalnie {{count}} domen.",
    domain_purchase_search_button: "Szukaj",
    domain_purchase_popular_endings: "Popularne końcówki",
    domain_purchase_pricing_heading: "Ceny domen",
    domain_purchase_col_ending: "Końcówka",
    domain_purchase_col_register: "Rejestracja",
    domain_purchase_placeholder_tld: "Wyszukaj domenę {{tld}}",
    domain_purchase_order_summary: "Podsumowanie zamówienia",
    domain_purchase_summary_whois: "Prywatność WHOIS",
    domain_purchase_summary_dns: "Automatyczna konfiguracja DNS",
    domain_purchase_summary_included: "W zestawie",
    domain_purchase_summary_not_available: "Niedostępne",
    domain_purchase_total_today: "Razem dzisiaj",
    domain_purchase_secure_checkout: "Bezpieczna płatność przez Stripe",
    domain_purchase_my_domains: "Moje domeny",
    domain_purchase_nav_group: "Domeny",
    domain_purchase_nav_dns: "Zarządzanie DNS",
    domain_purchase_dns_desc: "Edytuj rekordy DNS domen kupionych przez Aster.",
    domain_purchase_dns_empty_desc:
      "Gdy kupisz domenę, możesz tutaj zarządzać jej rekordami DNS.",
    domain_purchase_settings_renewal_title: "Odnawianie",
    domain_purchase_settings_renewal_desc:
      "Wybierz domeny, które mają się odnawiać automatycznie przed wygaśnięciem.",
    domain_purchase_settings_addresses_title: "Adresy i wysyłanie",
    domain_purchase_settings_addresses_desc:
      "Twórz adresy, skonfiguruj adres catch-all i sprawdź stan DNS w Ustawieniach.",
    domain_purchase_orders_error:
      "Nie udało się wczytać domen. Spróbuj ponownie.",
    domain_purchase_hero_title: "Znajdź domenę dla swojej poczty",
    domain_purchase_hero_title_accent: "domenę",
    domain_purchase_tld_kind_generic:
      "Rozszerzenie ogólne. Każdy może je zarejestrować.",
    domain_purchase_tld_kind_https:
      "Rozszerzenie ogólne. Strony muszą używać HTTPS, a poczta działa normalnie.",
    domain_purchase_tld_kind_country_open:
      "Kod kraju {{country}}, otwarty dla wszystkich na świecie.",
    domain_purchase_tld_kind_country_local:
      "Kod kraju {{country}}. Rejestr może wymagać lokalnego adresu lub obecności.",
    domain_purchase_tld_info_label: "Informacje o .{{tld}}",
    domain_purchase_hero_sub:
      "Wyszukaj nazwę, a Aster skonfiguruje domenę dla Twojej poczty.",
    domain_purchase_buy_action: "Kup",
    domain_purchase_buy_domain: "Kup {{domain}}",
    domain_purchase_included_heading: "Wszystko, co otrzymujesz razem z domeną",
    domain_purchase_renew: "Odnów",
    domain_purchase_manage: "Zarządzaj",
    domain_purchase_manage_description:
      "Sprawdź tę rejestrację i odnów ją przed wygaśnięciem.",
    domain_purchase_manage_status: "Status",
    domain_purchase_manage_status_active: "Aktywna",
    domain_purchase_manage_status_expiring: "Wkrótce wygasa",
    domain_purchase_manage_registered: "Zarejestrowano",
    domain_purchase_manage_expires: "Wygasa",
    domain_purchase_manage_term: "Okres",
    domain_purchase_manage_paid: "Zapłacono",
    domain_purchase_manage_auto_renew_note:
      "Ta domena nie odnawia się automatycznie. Aby ją zachować, odnów ją przed datą wygaśnięcia.",
    domain_purchase_auto_renew_label: "Odnawiaj automatycznie",
    domain_purchase_auto_renew_hint:
      "Aster obciąża Twoją kartę raz w roku i wysyła Ci cenę e-mailem 15 dni przed każdym obciążeniem. Automatyczne odnawianie możesz w każdej chwili wyłączyć w Moich domenach.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster obciąża zapisaną kartę 30 dni przed datą wygaśnięcia i wysyła Ci cenę e-mailem 15 dni wcześniej.",
    domain_purchase_manage_auto_renew_error:
      "Nie udało się zmienić automatycznego odnawiania. Spróbuj ponownie.",
    domain_purchase_manage_dns: "Zarządzaj DNS",
    domain_purchase_manage_support_note:
      "W sprawie rozliczeń lub zwrotu pieniędzy skontaktuj się z pomocą.",
    domain_purchase_manage_support_subject: "Pomoc z {{domain}}",
    domain_manage_tab_registration: "Rejestracja",
    domain_manage_summary_renews:
      "Aktywna do {{date}}. Odnawia się automatycznie.",
    domain_manage_summary_expires:
      "Aktywna do {{date}}. Odnów ją wcześniej, aby ją zachować.",
    domain_manage_summary_lapsed: "Wygasła {{date}}.",
    domain_manage_dns_note:
      "Dodaj rekordy dla witryny, weryfikacji i innych usług. Zmiany zwykle działają w ciągu godziny.",
    domain_manage_dns_unavailable:
      "Aster nie hostuje DNS tej domeny, więc zarządzaj jej rekordami tam, gdzie ją zarejestrowano.",
    domain_manage_open_mail_setup: "Otwórz konfigurację poczty",
    domain_manage_renew_title: "Odnów teraz",
    domain_manage_renew_hint:
      "Zapłać za kolejny okres teraz, zamiast czekać na datę odnowienia.",
    domain_manage_details_title: "Szczegóły",
    domain_manage_renewal_title: "Odnowienie",
    domain_manage_help_title: "Transfer i pomoc",
    domain_manage_support_hint:
      "Napisz do naszego zespołu w sprawie płatności, transferu lub DNS tej domeny.",
    domain_manage_back_to_list: "Wróć do Moich domen",
    domain_manage_missing_title: "Nie znaleziono domeny",
    domain_manage_missing_desc:
      "Tej domeny nie ma na Twoim koncie lub nie udało się jej wczytać. Wróć do listy i spróbuj ponownie.",
    domain_manage_dns_unavailable_title: "DNS nie jest tutaj zarządzany",
    domain_transfer_button: "Przenieś",
    domain_transfer_title: "Przenieś domenę",
    domain_transfer_hint:
      "Przenieś tę domenę do innego rejestratora. Pomoc techniczna wyśle kod transferu do Twojej skrzynki Aster.",
    domain_transfer_message:
      "Aby przenieść {{domain}} do innego rejestratora, potrzebujesz kodu transferu. Gdy przejdziesz dalej, Aster otworzy wiadomość e-mail do zespołu pomocy. Zespół pomocy potwierdzi, że prośba pochodzi z tego konta, a następnie wyśle kod do Twojej skrzynki odbiorczej Aster. Transfer trwa zwykle od 5 do 7 dni od rozpoczęcia go u nowego rejestratora.",
    domain_transfer_locked_message:
      "Rejestratorzy nie zezwalają na transfer w ciągu {{count}} dni od rejestracji. Możesz poprosić o transfer {{domain}} od {{date}}.",
    domain_transfer_confirm: "Napisz do zespołu pomocy",
    domain_transfer_email_subject: "Prośba o transfer {{domain}}",
    domain_transfer_email_body:
      "Chcę przenieść {{domain}} do innego rejestratora. Wyślij kod transferu na ten adres.\n\nID zamówienia: {{order_id}}\nNowy rejestrator:",
    purchased_dns_title: "Rekordy DNS",
    purchased_dns_lock_frozen:
      "Edycja tej domeny jest wstrzymana. Aby dowiedzieć się więcej, skontaktuj się z pomocą.",
    purchased_dns_lock_payment:
      "Edycja jest wyłączona, ponieważ płatność za tę domenę została cofnięta.",
    purchased_dns_lock_lapsed:
      "Edycja jest wyłączona, ponieważ ta domena wygasła. Odnów ją, aby wprowadzić zmiany.",
    purchased_dns_lock_suspended:
      "Edycja jest wyłączona, ponieważ ta domena jest zawieszona.",
    purchased_dns_lock_editing_off:
      "Możesz przeglądać te rekordy, ale edycja jest obecnie niedostępna.",
    purchased_dns_no_zone:
      "Aster nie zarządza rekordami DNS tej domeny. Aby je zmienić, skontaktuj się z pomocą techniczną.",
    purchased_dns_unlock_title: "Potwierdź swoją tożsamość",
    purchased_dns_add: "Dodaj rekord",
    purchased_dns_add_title: "Dodaj rekord",
    purchased_dns_edit_title: "Edytuj rekord",
    purchased_dns_added: "Dodano rekord",
    purchased_dns_updated: "Zaktualizowano rekord",
    purchased_dns_deleted: "Usunięto rekord",
    purchased_dns_delete_title: "Usunąć rekord?",
    purchased_dns_delete_message:
      "Rekord {{type}} dla {{name}} przestanie być rozwiązywany wkrótce po usunięciu.",
    purchased_dns_edit_record: "Edytuj rekord {{type}} dla {{name}}",
    purchased_dns_copy_record: "Kopiuj wartość rekordu {{type}} dla {{name}}",
    purchased_dns_mail_group_tip:
      "Aster zarządza tymi rekordami, aby Twoja poczta działała. Nie możesz ich edytować ani usuwać.",
    purchased_dns_empty: "Nie dodano jeszcze żadnych rekordów.",
    purchased_dns_limit_reached:
      "Ta domena ma maksymalną liczbę rekordów ({{count}}). Usuń jeden, aby dodać kolejny.",
    purchased_dns_col_type: "Typ",
    purchased_dns_col_name: "Nazwa",
    purchased_dns_col_content: "Zawartość",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Działania",
    purchased_dns_host_hint:
      "Użyj @ dla samej domeny lub wpisz subdomenę, np. www.",
    purchased_dns_field_ipv4: "Adres IPv4",
    purchased_dns_field_ipv6: "Adres IPv6",
    purchased_dns_field_target: "Cel",
    purchased_dns_field_content: "Zawartość",
    purchased_dns_field_mail_server: "Serwer poczty",
    purchased_dns_field_caa_value: "Wartość",
    purchased_dns_field_priority: "Priorytet",
    purchased_dns_field_weight: "Waga",
    purchased_dns_field_port: "Port",
    purchased_dns_field_flags: "Flagi",
    purchased_dns_field_tag: "Tag",
    purchased_dns_ttl_one_hour: "1 godzina",
    purchased_dns_ttl_hours: "{{count}} godz.",
    purchased_dns_ttl_one_day: "1 dzień",
    purchased_dns_ttl_days: "{{count}} dni",
    purchased_dns_error_required: "Wypełnij to pole.",
    purchased_dns_error_host:
      "Wpisz prawidłową nazwę. Użyj liter, cyfr, łączników i podkreśleń, maksymalnie 63 znaki na etykietę.",
    purchased_dns_error_protected_host:
      "Ta nazwa jest zarezerwowana dla rekordów Aster Mail.",
    purchased_dns_error_apex_mx:
      "Rekordami poczty dla samej domeny zarządza Aster. Zamiast tego dodaj rekordy MX w subdomenie.",
    purchased_dns_error_apex_cname:
      "Rekord CNAME nie może używać samej domeny. Zamiast tego użyj rekordu A lub AAAA.",
    purchased_dns_error_apex_spf:
      "Aster publikuje już rekord SPF dla tej domeny, a domena może mieć tylko jeden.",
    purchased_dns_error_value: "Sprawdź wartość i spróbuj ponownie.",
    purchased_dns_error_ip: "Wpisz prawidłowy adres IP.",
    purchased_dns_error_ipv4: "Wpisz prawidłowy adres IPv4, np. 203.0.113.10.",
    purchased_dns_error_ipv6: "Wpisz prawidłowy adres IPv6, np. 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Wpisz publiczny adres IP. Adresy prywatne, lokalne i zarezerwowane nie są osiągalne z internetu.",
    purchased_dns_error_target:
      "Wpisz prawidłową nazwę hosta, np. example.com.",
    purchased_dns_error_cname_self:
      "Rekord CNAME nie może wskazywać na własną nazwę.",
    purchased_dns_error_cname_conflict:
      "Nazwa z rekordem CNAME nie może mieć innych rekordów. Najpierw usuń pozostałe rekordy lub wybierz inną nazwę.",
    purchased_dns_error_txt_length:
      "Zawartość TXT może mieć maksymalnie 2048 znaków.",
    purchased_dns_error_txt_chars:
      "Zawartość TXT może zawierać tylko standardowe znaki drukowalne, bez cudzysłowów i ukośników odwrotnych.",
    purchased_dns_error_ttl: "Wybierz TTL z listy.",
    purchased_dns_error_priority: "Wpisz priorytet od 0 do 65535.",
    purchased_dns_error_weight: "Wpisz wagę od 0 do 65535.",
    purchased_dns_error_port: "Wpisz port od 1 do 65535.",
    purchased_dns_error_srv_host:
      "Nazwa SRV zaczyna się od usługi i protokołu, np. _sip._tcp.",
    purchased_dns_error_caa_flags: "Wybierz 0 lub 128 jako flagi.",
    purchased_dns_error_caa_tag: "Wybierz issue, issuewild lub iodef jako tag.",
    purchased_dns_error_caa_value:
      "Wpisz wartość zawierającą maksymalnie 255 znaków, bez cudzysłowów i ukośników odwrotnych.",
    purchased_dns_error_duplicate: "Ten rekord już istnieje.",
    purchased_dns_error_too_many:
      "Ta domena ma maksymalną liczbę rekordów. Usuń jeden, aby dodać kolejny.",
    purchased_dns_error_protected_record:
      "Tym rekordem zarządza Aster, więc nie możesz go zmienić.",
    purchased_dns_error_type_change:
      "Nie można zmienić typu rekordu. Usuń go i dodaj nowy rekord.",
    purchased_dns_error_locked: "Edycja tej domeny jest wyłączona.",
    purchased_dns_error_busy: "Rejestrator jest zajęty.",
    purchased_dns_error_not_found: "Ten rekord już nie istnieje.",
    purchased_dns_error_rate_limited: "Wprowadzasz zmiany zbyt szybko.",
    purchased_dns_error_retry_in:
      "{{message}} Spróbuj ponownie za {{count}} s.",
    purchased_dns_error_retry_in_one:
      "{{message}} Spróbuj ponownie za {{count}} s.",
    purchased_dns_ttl_seconds: "{{count}} s",
    purchased_dns_filter_placeholder: "Filtruj rekordy",
    purchased_dns_filter_no_results: "Żaden rekord nie pasuje do filtru.",
    purchased_dns_keep_editing: "Kontynuuj edycję",
    purchased_dns_error_unlock_failed:
      "Nie udało się włączyć edycji. Spróbuj ponownie.",
    purchased_dns_error_generic:
      "Nie udało się zapisać zmiany. Spróbuj ponownie.",
    purchased_dns_load_failed:
      "Nie udało się wczytać rekordów DNS. Spróbuj ponownie.",
    purchased_dns_records_count: "Rekordy: {{count}}",
    purchased_dns_records_filtered: "{{shown}} z {{count}}",
    purchased_dns_records_count_one: "{{count}} rekord",
    purchased_dns_managed: "Zarządzane przez Aster Mail",
    domain_purchase_exact_match: "Dokładne dopasowanie",
    domain_purchase_included_with: "W zestawie:",
    domain_purchase_done_next: "Więcej opcji",
    domain_purchase_done_eyebrow: "Zakup zakończony",
    domain_purchase_done_renews: "Zarejestrowana do {{date}}",
    domain_purchase_done_address_hint:
      "Wysyłaj i odbieraj pocztę na adres ty@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Skieruj domenę na stronę internetową lub dodaj inne rekordy.",
    domain_purchase_done_registration: "Zobacz rejestrację",
    domain_purchase_done_registration_hint:
      "Sprawdź odnowienie, automatyczne odnawianie i opcje transferu.",
    purchased_dns_unlock_description:
      "Aby zapisać zmiany w rekordach DNS, potwierdź swoją tożsamość. Przez 15 minut nie zobaczysz ponownie tej prośby.",
    domain_purchase_filter_all: "Wszystkie",
    domain_purchase_filter_available: "Dostępne",
    domain_purchase_filter_taken: "Zajęte",
    domain_purchase_sort_label: "Sortuj",
    domain_purchase_sort_relevance: "Trafność",
    domain_purchase_sort_price_low: "Cena: od najniższej",
    domain_purchase_sort_price_high: "Cena: od najwyższej",
    domain_purchase_sort_az: "Nazwa: od A do Z",
    domain_purchase_sort_discount: "Największy rabat",
    domain_purchase_show_more: "Pokaż więcej wyników",
    domain_purchase_results_count: "{{count}} wyników",
    domain_purchase_discount_tooltip:
      "Promocyjna cena za pierwszy rok od naszego rejestratora. Potem odnowienie za {{price}} rocznie.",
    domain_purchase_purchased_info:
      "To domeny kupione przez Aster. Rejestrujemy je dla Ciebie z prywatnością WHOIS, jeśli rejestr na to pozwala, automatycznie konfigurujemy cały DNS poczty i od razu możesz tworzyć na nich adresy. Każda domena odnawia się tylko za Twoją zgodą. Jeśli później zechcesz przenieść domenę do innego rejestratora, nasz zespół pomocy zajmie się transferem. ICANN blokuje nowe rejestracje przez pierwsze 60 dni.",
    domain_purchase_dont_have: "Nie masz domeny? Kup ją tutaj.",
    domain_purchase_sort_price: "Najniższa cena",
    domain_purchase_leave_title: "Opuścić Aster Mail?",
    domain_purchase_leave_message: "Ten link otworzy {{host}} w nowej karcie.",
    domain_purchase_purchased_label: "Kupione domeny",
    domain_purchase_purchased_empty: "Brak kupionych domen",
    domain_purchase_renewal_empty_desc:
      "Po zakupie domeny możesz tutaj włączyć automatyczne odnawianie, aby nigdy nie wygasła.",
    domain_purchase_purchased_expires: "Wygasa {{date}}",
    domain_purchase_purchased_in_progress: "Konfigurowanie...",
    domain_purchase_purchased_awaiting: "Oczekiwanie na płatność",
    domain_purchase_awaiting_note:
      "Nie otrzymaliśmy jeszcze Twojej płatności. Dokończ płatność, aby sfinalizować zamówienie, albo zamknij to okno i zapłać później w sekcji Kupione domeny.",
    domain_purchase_done_warmup:
      "Propagacja DNS Twojej domeny w internecie może potrwać do godziny, a duzi dostawcy poczty początkowo ostrożnie traktują nowe domeny. Dostarczalność poprawia się w miarę budowania historii domeny.",
    domain_purchase_create_first_address: "Utwórz pierwszy adres",
    domain_purchase_progress_note:
      "Przygotowujemy {{domain}}. Zwykle trwa to około minuty.",
    domain_purchase_complete_cta: "Dokończ zakup",
    domain_purchase_open_checkout: "Otwórz płatność ponownie",
    domain_purchase_cancel_payment_title: "Anulować tę płatność?",
    domain_purchase_cancel_payment_message:
      "Czy na pewno chcesz anulować tę płatność za domenę własną?",
    domain_purchase_cancel_payment_confirm: "Anuluj płatność",
    domain_purchase_cancel_payment_keep: "Zachowaj płatność",
    domain_purchase_purchased_lapsed: "Wygasła - kup ponownie",
    domain_purchase_error_paused:
      "Zakupy domen są wstrzymane na kilka minut. Spróbuj ponownie za chwilę.",
    domain_purchase_error_not_allowed:
      "Ta domena nie jest teraz dostępna na Twoim koncie. Wybierz inną nazwę lub napisz do pomocy technicznej.",
    domain_purchase_order_expired:
      "To zamówienie wygasło przed opłaceniem. Rozpocznij nowy zakup, aby zdobyć domenę.",
    domain_purchase_order_lapsed:
      "Ta domena osiągnęła datę wygaśnięcia i nie jest już aktywna. Kup ją ponownie, aby ją odzyskać.",
    domain_purchase_terms_notice:
      "Aster rejestruje domenę w Twoim imieniu za pośrednictwem naszego partnerskiego rejestratora, a cena odnowienia jest zawsze widoczna przed zapłatą. Jeśli kiedykolwiek pozwolisz domenie wygasnąć, rejestrator może pobrać opłatę za jej odzyskanie.",
    domain_purchase_terms_aster: "Warunki korzystania z Aster",
    domain_purchase_terms_registrar: "Regulamin NameSilo",
    domain_purchase_terms_icann: "Prawa i obowiązki abonenta ICANN",
    domain_purchase_detail_privacy_title: "Domyślnie prywatna",
    domain_purchase_detail_public_whois_title: "Publiczne dane WHOIS",
    domain_purchase_whois_public_notice:
      "Rejestr domen .{{tld}} nie pozwala na prywatność WHOIS. Aster rejestruje domenę z danymi kontaktowymi firmy, więc Twoje dane osobowe nie są publikowane.",
    domain_purchase_detail_setup_title: "Zero konfiguracji",
    domain_purchase_detail_instant_title: "Gotowa w kilka sekund",
    domain_purchase_detail_ownership_title: "Należy do Ciebie",
    domain_promo_cta: "Połącz swoją domenę",
    allowlist_popup_description:
      "E-maile od tego nadawcy lub domeny nigdy nie będą oznaczane jako spam i zawsze trafią do skrzynki odbiorczej.",
    allow_sender: "Zezwól na nadawcę",
    sender_added_to_allowlist: "Nadawca dodany do listy dozwolonych",
    block_sender_popup_description:
      "E-maile od tego nadawcy będą automatycznie filtrowane ze skrzynki odbiorczej.",
    vacation_reply_edit: "Edytuj odpowiedź urlopową",
    vacation_reply_setup: "Ustaw odpowiedź urlopową",
    show_badges_in_signature: "Pokaż odznaki w e-mailach",
    show_badges_in_signature_description:
      "Wyświetlaj swoje odznaki w obszarze podpisu w wychodzących e-mailach.",
    import_how_it_works: "Jak to działa",
    regroup_conversations_title: "Wątki",
    regroup_conversations_label: "Pogrupuj ponownie zaimportowane wątki",
    regroup_conversations_description:
      "Jeśli odpowiedzi z zaimportowanej poczty pojawiają się jako osobne wiadomości, Aster ponownie sprawdza pocztę i łączy każdą odpowiedź z jej wątkiem.",
    regroup_conversations_button: "Pogrupuj ponownie",
    regroup_conversations_done: "Wątki są aktualne.",
    regroup_conversations_failed:
      "Nie udało się ponownie pogrupować wątków. Spróbuj ponownie za chwilę.",
    import_oauth_title: "Połącz konto",
    import_oauth_description:
      "Połącz konto, aby zaimportować całą jego pocztę, w tym wiadomości zarchiwizowane, wysłane i etykiety. Gmail łączy się za pomocą hasła do aplikacji, a Outlook przez zalogowanie na konto. Import dużych skrzynek może potrwać kilka dni.",
    import_labels_title: "Wiadomości z kilkoma etykietami",
    import_labels_description:
      "Jeśli Twoje drugie konto używa etykiet, jedna wiadomość może mieć ich kilka. Aster umieszcza każdą wiadomość w jednym folderze i dodaje etykietę Aster dla każdej z jej etykiet, aby można ją było znaleźć pod każdą z nich.",
    import_manual_title: "Import ręczny",
    import_manual_step_1:
      "Wyeksportuj e-maile z dotychczasowego dostawcy jako pliki MBOX, EML lub PST",
    import_manual_step_2:
      "Dla Gmaila użyj Google Takeout. Dla Outlooka eksportuj jako PST lub MBOX",
    import_manual_step_3:
      'Wybierz swojego dostawcę powyżej i kliknij "Ręcznie", aby przesłać pliki',
    import_manual_step_4:
      "Twoje e-maile są szyfrowane na Twoim urządzeniu przed zapisaniem",
    import_oauth_button: "OAuth",
    import_manual_button: "Ręcznie",
    import_oauth_coming_soon: "Wkrótce",
    connected_accounts_title: "Połączone konta",
    connected_accounts_fallback_name: "Połączone konto",
    connected_accounts_none: "Brak połączonych kont",
    connected_accounts_last_sync: "Ostatnia synchronizacja: {{ time }}",
    connected_accounts_never_synced: "Nigdy nie synchronizowano",
    connected_accounts_emails: "{{ count }} e-maili",
    connected_accounts_emails_one: "{{ count }} e-mail",
    connected_accounts_emails_few: "{{ count }} e-maile",
    connected_accounts_syncing: "Synchronizowanie...",
    connected_accounts_sync_now: "Synchronizuj teraz",
    connected_accounts_disconnect: "Rozłącz",
    connected_accounts_error:
      "To połączone konto ma problemy z synchronizacją. Aster Mail automatycznie spróbuje ponownie.",
    connected_accounts_app_password_needed:
      "Logowanie nie powiodło się. To konto wymaga hasła do aplikacji, a nie zwykłego hasła.",
    connected_accounts_password_reauth_needed:
      "Logowanie nie powiodło się. Edytuj konto, aby zaktualizować hasło.",
    connected_accounts_reauth_needed:
      "Aby kontynuować synchronizację, kliknij Połącz ponownie i zaloguj się jeszcze raz.",
    connected_accounts_reconnect: "Połącz ponownie",
    connected_accounts_enabled: "Włączone",
    connected_accounts_disabled: "Wyłączone",
    oauth_import_success: "Konto {{ provider }} połączone",
    oauth_import_error:
      "Nie udało się połączyć konta: {{reason}}. Spróbuj ponownie lub wybierz innego dostawcę.",
    oauth_import_loading: "Łączenie z {{ provider }}...",
    feature_locked: "To funkcja planu {{plan}}. Ulepsz plan, aby ją włączyć.",
    available_on_plan: "Dostępne w planie {{plan}} i wyższych",
    vacation_reply_locked:
      "Odpowiedzi urlopowe pozwalają wysyłać automatyczne odpowiedzi, gdy jesteś nieobecny",
    catch_all_locked:
      "Adres zbiorczy odbiera e-maile wysłane na dowolny adres w Twojej domenie",
    auto_forward_locked:
      "Automatycznie przekierowuj przychodzące e-maile na inny adres",
    subscription_manager_locked:
      "Zarządzaj subskrypcjami biuletynów i masowo się wypisuj",
    quiet_hours_locked: "Wycisz powiadomienia w wybranych godzinach.",
    carddav_locked: "Importuj kontakty z usług kompatybilnych z CardDAV",
    contact_merge_locked: "Scalaj zduplikowane kontakty",
    encrypted_export_locked: "Eksportuj dane z szyfrowaniem end-to-end",
    folder_lock_locked: "Chroń wrażliwe foldery dodatkowym hasłem",
    key_rotation_locked:
      "Ustaw własne interwały automatycznej rotacji kluczy szyfrowania",
    receipt_tracking_locked:
      "Automatycznie wyodrębniaj szczegóły zakupów z e-maili z paragonami",
    mail_section: "Poczta",
    about: "O aplikacji",
    scan_qr_code_description:
      "Zeskanuj kod QR wybraną aplikacją uwierzytelniającą",
    cant_scan_enter_manually:
      "Nie możesz zeskanować? Wprowadź ten kod ręcznie:",
    save_backup_codes_description:
      "Zapisz te kody zapasowe w bezpiecznym miejscu. Możesz ich użyć, aby uzyskać dostęp do konta w przypadku utraty urządzenia uwierzytelniającego.",
    two_factor_other_devices_signed_out:
      "Aster wylogował Cię na innych urządzeniach. Aby ich znowu użyć, zaloguj się i wprowadź kod z aplikacji uwierzytelniającej.",
    copy_all_codes: "Kopiuj wszystkie kody",
    backup_codes: "Kody zapasowe",
    regenerate_backup_codes: "Wygeneruj nowe kody zapasowe",
    regenerate_backup_codes_description:
      "Zastępuje pozostałe kody 10 nowymi jednorazowymi kodami zapasowymi.",
    backup_codes_regenerated: "Wygenerowano nowe kody zapasowe",
    authenticator_or_backup_code: "Kod z aplikacji lub kod zapasowy",
    disable_2fa_code_hint:
      "Wpisz 6-cyfrowy kod z aplikacji uwierzytelniającej lub jeden z kodów zapasowych, jeśli nie masz już dostępu do aplikacji.",
    rotate_encryption_keys: "Rotuj klucze szyfrowania",
    key_rotation_required: "Wymagana rotacja kluczy",
    forward_secrecy_protection: "Ochrona forward secrecy",
    keys_rotated_successfully: "Klucze zrotowane",
    encryption_keys_updated: "Twoje klucze szyfrowania zostały zaktualizowane",
    current_key_age: "Wiek bieżącego klucza",
    rotate_keys_description_manual:
      "Wprowadź hasło, aby zrotować klucze szyfrowania.",
    rotate_keys_description_required:
      "Twoje klucze szyfrowania wymagają rotacji. Wprowadź hasło, aby wygenerować nowe klucze.",
    rotating: "Rotowanie...",
    rotate_keys: "Rotuj klucze",
    key_rotation_prune_warning:
      "Ta rotacja usunie Twoje najstarsze klucze (liczba: {{count}}). Potem nie otworzysz wiadomości zaszyfrowanych wyłącznie tymi kluczami. Tej operacji nie można cofnąć.",
    key_rotation_prune_warning_one:
      "Ta rotacja usunie Twój najstarszy klucz. Potem nie otworzysz wiadomości zaszyfrowanych wyłącznie tym kluczem. Tej operacji nie można cofnąć.",
    key_rotation_history_kept:
      "Twoje konto zachowuje poprzednie klucze, więc poczta, którą już masz, pozostaje czytelna.",
    bulk_unsubscribe: "Masowa rezygnacja",
    senders_unsubscribed: "Zrezygnowano z {{ count }} nadawców",
    senders_unsubscribed_one: "Zrezygnowano z {{ count }} nadawcy",
    opened_in_browser:
      "{{ count }} zarchiwizowane - może być wymagane ręczne potwierdzenie",
    could_not_unsubscribe: "{{ count }} nie udało się zrezygnować",
    some_messages_not_archived:
      "Niektóre wiadomości nie zostały zarchiwizowane",
    unsubscribing: "Rezygnowanie...",
    scanning: "Skanowanie...",
    all_clear: "Wszystko czyste",
    no_subscriptions_found: "Nie znaleziono subskrypcji",
    trusted_devices: "Zaufane urządzenia",
    trusted_devices_description:
      "Aplikacje na komputer i urządzenia mobilne sparowane z Twoim kontem. Odwołanie urządzenia wylogowuje je i usuwa jego lokalny klucz sejfu.",
    trusted_devices_empty: "Brak sparowanych urządzeń.",
    trusted_devices_revoke: "Odwołaj",
    trusted_devices_never: "Nigdy",
    trusted_devices_created: "Sparowano",
    trusted_devices_last_seen: "Ostatnio widziano",
    trusted_devices_revoke_confirm: "Odwołać urządzenie {{ name }}?",
    trusted_devices_revoke_all: "Odwołaj wszystkie",
    trusted_devices_revoke_all_confirm:
      "Czy odwołać wszystkie zaufane urządzenia?",
    trusted_devices_revoked_all_toast: "Odwołano wszystkie urządzenia",
    bridge: "Bridge",
    bridge_description: "Połącz Aster z dowolnym klientem poczty IMAP lub SMTP",
    bridge_download_windows: "Pobierz dla Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Pobierz instalator i uruchom Aster Bridge na komputerze z Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Pakiety AppImage, .deb i .rpm dostępne dla wszystkich głównych dystrybucji.",
    bridge_linux_cta: "Pobierz AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Inne formaty",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Do instalacji zarządzanych zasadami grupy",
    bridge_format_appimage_desc: "Działa w większości dystrybucji",
    bridge_format_deb_desc: "Debian, Ubuntu i pochodne",
    bridge_format_rpm_desc: "Fedora, RHEL i openSUSE",
    bridge_format_pacman_desc: "Arch Linux i pochodne",
    bridge_download_started: "Pobieranie rozpoczęte",
    bridge_download_failed: "Pobieranie nie rozpoczęło się. Spróbuj ponownie.",
    bridge_support_help_desc:
      "Przewodniki konfiguracji i odpowiedzi na częste pytania",
    bridge_support_discord_desc: "Zapytaj zespół i innych użytkowników Aster",
    bridge_support_reddit_desc: "Śledź ogłoszenia i dołącz do dyskusji",
    bridge_support_github_desc: "Przejrzyj kod źródłowy i zgłoś problem",
    bridge_all_platforms: "Wszystkie platformy",
    bridge_upgrade_headline:
      "Korzystaj z ulubionego klienta poczty z {{ plan }}",
    bridge_upgrade_benefit_clients:
      "A także prawie każda inna aplikacja pocztowa. Jeśli obsługuje IMAP i SMTP, działa z Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Działa lokalnie, więc poczta pozostaje zaszyfrowana",
    bridge_upgrade_benefit_platforms:
      "Dostępne w systemach Windows, macOS i Linux",
    bridge_upgrade_benefit_cli: "Zawiera wersję wiersza poleceń dla serwerów",
    bridge_cli_download_windows: "Pobierz archiwum dla Windows",
    bridge_cli_download_macos: "Pobierz archiwum dla macOS",
    bridge_cli_download_linux: "Pobierz archiwum dla Linuksa",
    bridge_cli_install_hint:
      "Pobierz archiwum dla swojej platformy, rozpakuj je i przenieś plik binarny do zmiennej PATH.",
    bridge_cli_install_hint_windows:
      "Pobierz archiwum, rozpakuj je i dodaj folder do zmiennej PATH.",
    bridge_cli_copy_command: "Kopiuj polecenia instalacji",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge jest dostępny w planie Star i we wszystkich wyższych planach.",
    bridge_cli_docs_link: "Przeczytaj przewodnik wiersza poleceń",
    bridge_cli_name: "Wiersz poleceń",
    bridge_cli_desc:
      "Uruchamia te same serwery bez okna, na serwerze lub przez SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Pobierz uniwersalny plik DMG dla komputerów Mac z Apple silicon i Intel.",
    bridge_macos_cta: "Pobierz dla macOS",
    bridge_coming_soon: "Wkrótce",
    bridge_info_link: "Dowiedz się więcej",
    bridge_popover_description:
      "Lekka aplikacja działająca na Twoim komputerze. Odszyfrowuje pocztę lokalnie i udostępnia ją przez standardowe IMAP i SMTP, dzięki czemu może się z nią połączyć dowolny klient poczty.",
    bridge_installations: "Podłączone instalacje",
    bridge_installations_description:
      "Każdy wpis to aplikacja Bridge sparowana z Twoim kontem. Cofnięcie uprawnienia rozłącza wszystkich klientów poczty korzystających z tej instalacji.",
    bridge_installations_empty: "Brak podłączonych instalacji Bridge.",
    bridge_revoke_title: "Cofnąć instalację?",
    bridge_revoke_message:
      "Spowoduje to rozłączenie {{ name }} i wszystkich klientów poczty, które go używają. Możesz ponownie połączyć się, parując Bridge.",
    bridge_revoke_all_message:
      "Spowoduje to rozłączenie wszystkich instalacji Bridge i klientów poczty, które ich używają.",
    bridge_active_now: "Aktywny teraz",
    bridge_support_title: "Potrzebujesz pomocy?",
    bridge_support_description:
      "Uzyskaj pomoc przy konfiguracji Aster Bridge z klientem poczty.",
    bridge_support_help: "Centrum pomocy",
    bridge_support_discord: "Społeczność Discord",
    bridge_support_x: "Obserwuj na X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Desktopowy klient pocztowy",
    desktop_bridge_description_short: "Pobierz Aster Bridge na swój komputer.",
    desktop_bridge_description:
      "Używaj Astera z Thunderbirdem, Apple Mail, Outlookiem lub dowolnym klientem IMAP/JMAP. Aster Bridge działa na Twoim komputerze, tam odszyfrowuje pocztę i przekazuje ją do klienta poczty.",
    desktop_bridge_set_up: "Skonfiguruj {{ client }}",
    desktop_bridge_install_hint:
      "Aster Bridge musi być zainstalowany i uruchomiony. Pobierz go w sekcji Ustawienia > Import i eksport > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge się nie otworzył. Sprawdź, czy jest zainstalowany i uruchomiony, lub pobierz go w sekcji Ustawienia > Import i eksport > Bridge.",
    desktop_bridge_opening: "Otwieranie Aster Bridge...",
    desktop_bridge_upgrade_title: "Użyj ulubionego klienta pocztowego",
    desktop_bridge_upgrade_description:
      "Podłącz Apple Mail, Thunderbirda lub Outlooka do Astera za pomocą Aster Bridge. Dostępne w planie Star i wyższych.",
    desktop_bridge_upgrade_cta: "Uaktualnij do Star",
    security_keys: "Klucze bezpieczeństwa",
    security_keys_description:
      "Używaj sprzętowych kluczy bezpieczeństwa lub kluczy dostępu do logowania",
    add_security_key: "Dodaj klucz bezpieczeństwa",
    no_security_keys: "Nie zarejestrowano kluczy bezpieczeństwa",
    security_keys_desktop_note:
      "Klucze bezpieczeństwa dodasz w aplikacji internetowej Aster na app.astermail.org. Tutaj możesz przeglądać i usuwać istniejące.",
    passkeys_desktop_note:
      "Klucze dostępu dodasz w aplikacji internetowej Aster na app.astermail.org. Tutaj możesz przeglądać i usuwać istniejące.",
    passkeys_open_in_browser: "Otwórz w przeglądarce",
    app_lock_pin: "Blokada PIN",
    app_lock_pin_description:
      "Prosi o kod PIN przed wyświetleniem Aster Mail w tej przeglądarce. Ukrywa pocztę przed innymi osobami korzystającymi z tego urządzenia, ale nie szyfruje przechowywanych tu danych.",
    app_lock_choose_digits: "Wybierz długość kodu PIN",
    app_lock_digits_4: "4 cyfry",
    app_lock_digits_6: "6 cyfr",
    app_lock_digits_8: "8 cyfr",
    app_lock_set_pin: "Ustaw PIN",
    app_lock_confirm_pin: "Potwierdź PIN",
    app_lock_pin_mismatch: "Kody PIN nie pasują. Spróbuj ponownie.",
    app_lock_enabled_toast: "Blokada aplikacji włączona",
    app_lock_disabled_toast: "Blokada aplikacji wyłączona",
    app_lock_change_pin: "Zmień PIN",
    app_lock_enter_to_disable: "Wprowadź kod PIN, aby wyłączyć blokadę",
    app_lock_enter_to_change: "Wprowadź bieżący kod PIN, aby kontynuować",
    app_lock_wrong_pin: "Nieprawidłowy PIN",
    app_lock_locked_out_for: "Zbyt wiele prób. Spróbuj ponownie za {{s}} s.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Zaawansowana ochrona dla dziennikarzy, aktywistów i kont wysokiego ryzyka.",
    vanguard_info:
      "Aster Vanguard dodaje ochronę dla dziennikarzy, aktywistów, prawników i wszystkich bardziej narażonych osób. Obejmuje blokadę aplikacji PIN i tryb blokady.",
    vanguard_active: "Vanguard aktywny",
    vanguard_learn_more: "Dowiedz się więcej",
    vanguard_enable: "Włącz Vanguard",
    vanguard_disable: "Wyłącz Vanguard",
    vanguard_requires_nova: "Wymaga planu Nova lub wyższego",
    vanguard_upgrade_cta: "Przejdź na Nova",
    vanguard_what_you_get: "Co otrzymasz:",
    vanguard_feature_app_lock: "Blokada aplikacji PIN",
    vanguard_feature_app_lock_desc:
      "Zablokuj aplikację kodem PIN, gdy odchodzisz",
    vanguard_feature_enhanced_monitoring:
      "Rozszerzone monitorowanie bezpieczeństwa",
    vanguard_feature_enhanced_monitoring_desc:
      "Dodatkowe zabezpieczenia dla Twojego konta",
    vanguard_confirm_disable_title: "Wyłączyć Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "Blokada aplikacji PIN zostanie usunięta, a pozostałe zabezpieczenia Vanguard zostaną wyłączone. Możesz ponownie włączyć Vanguard w dowolnym momencie.",
    vanguard_enabled_toast: "Aster Vanguard włączony",
    vanguard_disabled_toast: "Aster Vanguard wyłączony",
    lockdown_title: "Tryb blokady",
    lockdown_description:
      "Blokuje treści zewnętrzne, ukrywa podglądy powiadomień, wstrzymuje synchronizację w czasie rzeczywistym i nie pozwala otwierać linków. Nadal możesz kopiować linki.",
    lockdown_active: "Tryb blokady aktywny",
    lockdown_enable: "Włącz tryb blokady",
    lockdown_disable: "Wyłącz tryb blokady",
    lockdown_enabled_toast: "Włączono tryb blokady",
    lockdown_disabled_toast: "Wyłączono tryb blokady",
    lockdown_confirm_disable_title: "Wyłączyć tryb blokady?",
    lockdown_confirm_disable_desc:
      "Treści zewnętrzne, linki i podglądy powiadomień znów działają. Możesz ponownie włączyć tryb blokady w dowolnym momencie.",
    lockdown_notification_generic: "Nowa wiadomość",
    lockdown_content_blocked_note: "Tryb blokady aktywny",
    lockdown_link_warning_title: "Otwieranie linku zewnętrznego",
    lockdown_link_warning_body: "Spowoduje to ujawnienie Twojego adresu IP:",
    lockdown_info:
      "Tryb blokady nie pozwala czytanym wiadomościom łączyć się z innymi serwerami. Zewnętrzne obrazy, czcionki i style się nie ładują, powiadomienia nie pokazują treści, a synchronizacja w czasie rzeczywistym jest wstrzymana. Linki się nie otwierają, ale możesz je skopiować.",
    lockdown_badge: "Blokada",
    lockdown_must_disable_first:
      "Aby wyłączyć Vanguard, najpierw wyłącz tryb blokady.",
    security_key_registered: "Klucz bezpieczeństwa został zarejestrowany",
    security_key_removed: "Klucz bezpieczeństwa został usunięty",
    name_your_key: "Nadaj nazwę kluczowi bezpieczeństwa",
    key_name_placeholder: "np. YubiKey 5, MacBook Touch ID",
    registered: "Zarejestrowano",
    last_used: "Ostatnio używany",
    never_used: "Nigdy nie używany",
    remove_key: "Usuń klucz",
    confirm_remove_key: "Usunąć ten klucz bezpieczeństwa?",
    storage_format_ipfs_hint:
      "Prywatny IPFS przechowuje Twoje zaszyfrowane pliki według skrótu ich zawartości na własnych serwerach Aster. Nie jest połączony z publiczną siecią IPFS, a tylko Twoje klucze mogą odszyfrować Twoje pliki.",
    trusted_2fa_title: "Zaufane urządzenia 2FA",
    trusted_2fa_description:
      "Urządzenia oznaczone jako zaufane pomijają monit 2FA przez 30 dni. Zmiana hasła natychmiast unieważnia wszystkie zaufane urządzenia.",
    trusted_2fa_empty: "Brak zaufanych urządzeń.",
    trusted_2fa_revoke: "Odwołaj",
    trusted_2fa_revoke_all: "Odwołaj wszystkie zaufane urządzenia",
    trusted_2fa_revoke_confirm:
      "To urzadzenie bedzie wymagac kodu weryfikacyjnego przy nastepnym logowaniu.",
    trusted_2fa_revoke_all_confirm:
      "Wszystkie zaufane urzadzenia beda wymagac kodu weryfikacyjnego przy nastepnym logowaniu.",
    trusted_2fa_revoked_toast: "Zaufane urządzenie zostało odwołane",
    trusted_2fa_revoked_all_toast:
      "Wszystkie zaufane urządzenia zostały odwołane",
    trusted_2fa_last_used: "Ostatnio używane {{when}}",
    trusted_2fa_expires: "Wygasa {{when}}",
    reading_and_conversations: "Czytanie i wątki",
    composing_and_replies: "Pisanie i odpowiedzi",
    conversation_order: "Kolejność wątku",
    conversation_order_description: "Kolejność wiadomości w wątku konwersacji",
    oldest_first: "Od najstarszych",
    newest_first: "Od najnowszych",
    images_section_title: "Obrazy",
    block_remote_images_label: "Blokuj zdalne obrazy",
    block_remote_images_description:
      "Zapobiegaj ładowaniu przez wiadomości e-mail obrazów przechowywanych na zewnętrznych serwerach",
    remote_image_loading: "Ładowanie zdalnych obrazów",
    remote_image_loading_description:
      "Kontroluj, kiedy zdalne obrazy są ładowane w wiadomościach e-mail",
    remote_images_always: "Zawsze ładuj",
    remote_images_ask: "Pytaj przed załadowaniem",
    remote_images_never: "Nigdy nie ładuj",
    image_cache_label: "Zachowuj wczytane obrazy na tym urządzeniu",
    image_cache_description:
      "Zapisuje wczytane obrazy w postaci zaszyfrowanej na tym urządzeniu, dzięki czemu ponowne otwarcie wiadomości nic nie wysyła do nadawcy.",
    image_prefetch_label: "Wczytuj obrazy po nadejściu poczty",
    image_prefetch_description:
      "Pobiera obrazy przez Aster, gdy tylko nowa poczta dotrze na to urządzenie, dzięki czemu nadawcy nie wiedzą, kiedy ją otwierasz.",
    image_prefetch_unavailable:
      "Dostępne, gdy obrazy zdalne wczytują się automatycznie, a zapisywanie obrazów jest włączone.",
    image_cache_clear_label: "Zapisane obrazy",
    image_cache_clear_description:
      "Usuwa wszystkie obrazy zapisane na tym urządzeniu.",
    image_cache_clear_button: "Wyczyść",
    image_cache_cleared: "Zapisane obrazy wyczyszczone",
    tracking_protection_title: "Ochrona przed śledzeniem",
    tracking_protection_enabled: "Włącz ochronę przed śledzeniem",
    tracking_protection_enabled_description:
      "Blokuj elementy śledzące osadzone w wiadomościach e-mail, aby chronić swoją prywatność",
    block_spy_pixels: "Blokuj piksele szpiegowskie",
    block_spy_pixels_description:
      "Blokuj niewidoczne piksele śledzące, które powiadamiają nadawców o otwarciu wiadomości",
    block_tracking_links: "Czyść linki śledzące",
    block_tracking_links_description:
      "Usuń parametry śledzące z linków w wiadomościach e-mail",
    block_remote_fonts_label: "Blokuj zdalne czcionki",
    block_remote_fonts_description:
      "Zapobiegaj ładowaniu przez wiadomości e-mail czcionek z zewnętrznych serwerów",
    block_remote_css_label: "Blokuj zdalne CSS",
    trusted_image_domains_label: "Zaufane domeny obrazów",
    trusted_image_domains_description:
      "Obrazy ładują się automatycznie w zweryfikowanych wiadomościach z tych domen.",
    trusted_image_domains_empty:
      "Nie masz zaufanych domen. Aby dodać domenę, otwórz wiadomość z ukrytymi obrazami.",
    trusted_image_domains_full:
      "Liczba zaufanych domen jest ograniczona do {{max}}. Aby dodać kolejną, usuń jedną w ustawieniach.",
    trusted_image_domains_remove: "Usuń {{domain}}",
    block_remote_css_description:
      "Zapobiegaj ładowaniu przez wiadomości e-mail arkuszy stylów z zewnętrznych serwerów",
    strip_exif_on_compose_label: "Usuń metadane obrazów",
    strip_exif_on_compose_description:
      "Usuń metadane EXIF i inne z obrazów przed wysłaniem, aby chronić lokalizację i informacje o urządzeniu",
    error_reports_title: "Raporty błędów",
    send_error_reports_label: "Wysyłaj raporty błędów",
    send_error_reports_description:
      "Gdy coś się nie powiedzie, Aster Mail wysyła krótki raport z kodem błędu, nazwą funkcji, używaną sekcją aplikacji, wersją aplikacji i Twoją platformą. Raporty nigdy nie zawierają Twoich wiadomości, kontaktów, adresów e-mail ani haseł.",
    account_protection_title: "Ochrona konta",
    account_protection_weak: "Słaba",
    account_protection_fair: "Wystarczająca",
    account_protection_partial: "Częściowa",
    account_protection_strong: "Silna",
    account_protection_hint_weak:
      "Twoje konto jest zagrożone. Włącz teraz więcej opcji ochrony.",
    account_protection_hint_fair: "Twoje konto potrzebuje więcej ochrony.",
    account_protection_hint_partial:
      "Włącz więcej opcji dla silniejszej ochrony.",
    account_protection_hint_strong: "Twoje konto jest dobrze chronione.",
    account_security_percent_title:
      "Bezpieczeństwo Twojego konta wynosi {{percent}}%",
    account_security_review_subtitle:
      "Regularnie sprawdzaj ustawienia zabezpieczeń konta i aktualizuj hasło.",
    account_security_dismiss: "Odrzuć",
    account_security_review_cta: "Sprawdź zabezpieczenia",
    account_security_dont_show_again: "Nie pokazuj ponownie",
    account_security_hide_title: "Ukryć wynik bezpieczeństwa?",
    account_security_hide_message:
      "Wynik bezpieczeństwa nie będzie już widoczny w ustawieniach bezpieczeństwa.",
    protection_breakdown_title: "Szczegóły ochrony",
    protection_turned_on: "{{name}}: włączono.",
    security_center_recommended: "Zalecane działania",
    security_center_protected: "Chronione",
    security_center_all_clear: "Wszystkie zabezpieczenia są włączone.",
    security_center_met_of_total:
      "Włączone zabezpieczenia: {{met}} z {{total}}",
    security_center_account: "Twoje konto",
    security_center_protection_score: "Wynik ochrony",
    security_center_encryption_title: "Szyfrowanie end-to-end",
    security_center_encryption_detail:
      "Twoja poczta, kontakty i pliki są szyfrowane na urządzeniu, zanim trafią do Aster.",
    security_center_identity_key: "Klucz tożsamości",
    criterion_two_factor: "Uwierzytelnianie dwuskładnikowe",
    criterion_recovery_email: "Zweryfikowany e-mail odzyskiwania",
    criterion_auto_lock: "Automatyczne blokowanie",
    criterion_login_alerts: "Alerty logowania",
    criterion_forward_secrecy: "Utajnianie z wyprzedzeniem",
    action_recommended: "Zalecana czynność",
    two_step_verification_enabled_description:
      "Twoje konto wymaga kodu weryfikacyjnego oprócz hasła.",
    two_step_verification_security_key_description:
      "Włączona przy użyciu klucza bezpieczeństwa lub klucza dostępu. Każde logowanie potwierdzasz kluczem oprócz hasła.",
    two_step_verification_both_description:
      "Włączona przy użyciu aplikacji uwierzytelniającej i klucza bezpieczeństwa. Każde logowanie potwierdzasz kodem lub kluczem oprócz hasła.",
    two_step_verification_recommendation:
      "Włącz weryfikację dwuetapową, aby chronić konto nawet w razie kradzieży hasła.",
    no_passkeys_recommendation:
      "Dodaj klucz dostępu, aby logować się szybciej i bezpieczniej za pomocą biometrii lub kodu PIN urządzenia.",
    password_weak_recommendation:
      "Twoje hasło mogłoby być silniejsze. Rozważ zmianę na dłuższe i bardziej unikalne.",
    login_alerts_off_recommendation:
      "Włącz alerty logowania, aby otrzymywać powiadomienia, gdy nowe urządzenie zaloguje się na Twoje konto.",
    or_pay_with_card: "Lub zapłać kartą",
    cardholder_name_placeholder: "Imię i nazwisko",
    billing_postal_placeholder: "00-000",
    card_declined_title: "Ostatnia płatność kartą nie powiodła się",
    card_declined_insufficient_funds:
      "Bank odrzucił płatność, ponieważ na koncie zabrakło środków. Spróbuj innej karty lub zapłać kryptowalutą poniżej.",
    card_declined_expired_card:
      "Twoja karta straciła ważność. Użyj karty z aktualną datą ważności lub zapłać kryptowalutą poniżej.",
    card_declined_card_details:
      "Jedna z danych karty się nie zgadza. Sprawdź numer, datę ważności i kod bezpieczeństwa lub zapłać kryptowalutą poniżej.",
    card_declined_card_not_supported:
      "Twój bank nie obsługuje tej płatności. Wielu kart przedpłaconych nie da się użyć do subskrypcji. Spróbuj karty debetowej lub kredytowej albo zapłać kryptowalutą poniżej.",
    card_declined_contact_bank:
      "Bank odrzucił płatność bez podania przyczyny. Skontaktuj się z bankiem lub zapłać kryptowalutą poniżej.",
    card_declined_authentication_required:
      "Twój bank poprosił o zatwierdzenie płatności, ale nie została zatwierdzona. Spróbuj ponownie i zatwierdź ją, gdy bank o to poprosi, lub zapłać kryptowalutą poniżej.",
    card_declined_try_again:
      "Twój bank nie mógł wtedy przetworzyć płatności. Odczekaj kilka minut i spróbuj ponownie lub zapłać kryptowalutą poniżej.",
    card_declined_limit_exceeded:
      "Płatność przekroczyła limit wydatków na Twojej karcie. Poproś bank o podniesienie limitu, użyj innej karty lub zapłać kryptowalutą poniżej.",
    checkout_decline_insufficient_funds:
      "Bank odrzucił płatność, ponieważ na koncie brakuje środków. Nic nie zostało pobrane. Spróbuj innej karty lub metody płatności.",
    checkout_decline_expired_card:
      "Ta karta wygasła. Nic nie zostało pobrane. Podaj ważną kartę lub wybierz inną metodę płatności.",
    checkout_decline_card_details:
      "Niektóre dane karty nie zgadzają się z danymi w banku. Sprawdź numer karty, datę ważności, kod bezpieczeństwa i kod pocztowy, a potem spróbuj ponownie.",
    checkout_decline_card_not_supported:
      "Twój bank nie pozwala używać tej karty do subskrypcji, a wiele kart przedpłaconych nie jest obsługiwanych. Nic nie zostało pobrane. Spróbuj karty debetowej lub kredytowej albo innej metody płatności.",
    checkout_decline_contact_bank:
      "Bank odrzucił płatność. Nic nie zostało pobrane. Spróbuj innej karty lub metody płatności albo poproś bank o zatwierdzenie płatności i spróbuj ponownie.",
    checkout_decline_try_again:
      "Bank nie mógł teraz przetworzyć płatności. Nic nie zostało pobrane. Odczekaj chwilę i spróbuj ponownie.",
    checkout_decline_limit_exceeded:
      "Ta płatność przekracza limit wydatków na Twojej karcie. Nic nie zostało pobrane. Poproś bank o podniesienie limitu lub spróbuj innej karty albo metody płatności.",
    checkout_decline_switch_card: "Zapłać kartą",
    checkout_decline_switch_wallet: "Zapłać przez Apple Pay lub Google Pay",
    checkout_decline_switch_cashapp: "Zapłać przez Cash App",
    checkout_decline_switch_crypto: "Zapłać kryptowalutą",
    checkout_too_many_attempts:
      "Bank odrzucił kilka prób, więc płatności w tym zamówieniu są wstrzymane. Nic nie zostało pobrane. Zamknij okno płatności i spróbuj później albo zapłać kryptowalutą.",
    crypto_pay_button: "Zapłać kryptowalutą",
    crypto_summary_plan: "Plan",
    crypto_summary_addon: "Dodatek",
    crypto_summary_length: "Okres",
    crypto_modal_title: "Zapłać kryptowalutą",
    crypto_term_1mo: "1 miesiąc",
    crypto_term_3mo: "3 miesiące",
    crypto_term_6mo: "6 miesięcy",
    crypto_term_12mo: "1 rok",
    crypto_term_24mo: "2 lata",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "Przejdź do płatności",
    crypto_price_unavailable:
      "Cena w kryptowalutach jest niedostępna dla tego planu. Skontaktuj się z pomocą techniczną.",
    crypto_charged_in_usd: "Rozliczenie w USD.",
    crypto_native_continue: "Kontynuuj",
    crypto_native_choose_method: "Wybierz sposób płatności",
    crypto_native_loading_coins: "Wczytywanie opcji płatności...",
    crypto_native_on_chain: "w sieci {{chain}}",
    crypto_native_recommended: "Zalecane",
    crypto_native_resume_selected: "Wybrane",
    crypto_native_status_underpaid: "Częściowo opłacone",
    crypto_native_what_happens: "Postęp płatności",
    crypto_native_stripe_option: "Zapłać stablecoinem",
    crypto_native_stripe_desc:
      "USDC i inne stablecoiny przez naszego operatora płatności",
    crypto_native_too_many_open:
      "Masz zbyt wiele niedokończonych faktur kryptowalutowych. Najpierw dokończ lub anuluj jedną.",
    crypto_native_daily_limit:
      "Utworzono dziś zbyt wiele faktur kryptowalutowych. Spróbuj ponownie później.",
    crypto_native_invoice_title: "Zapłać w {{coin}}",
    crypto_native_awaiting_body:
      "Wyślij dokładną kwotę na poniższy adres. Ta strona odświeży się automatycznie.",
    crypto_native_received_title: "Płatność otrzymana",
    crypto_native_received_body:
      "Otrzymaliśmy pełną kwotę i trwa jej przetwarzanie. Kolejna płatność nie jest potrzebna.",
    crypto_native_send_exactly: "Wyślij dokładnie",
    crypto_native_send_remaining: "Wyślij pozostałą kwotę",
    crypto_native_to_address: "Na ten adres",
    crypto_native_open_wallet: "Otwórz w portfelu",
    crypto_native_status_processing: "Przetwarzanie",
    crypto_native_hint_processing:
      "Ta płatność jest przetwarzana. Strona odświeża się sama, nie musisz nic robić.",
    crypto_native_copy_invoice_ref: "Kopiuj numer referencyjny faktury",
    crypto_native_no_wallet_handler:
      "Nie otworzyła się żadna aplikacja portfela. Skopiuj adres i wklej go w swoim portfelu.",
    crypto_native_copied: "Skopiowano do schowka",
    crypto_native_network_warning:
      "Wysyłaj wyłącznie {{coin}} w sieci {{chain}}. Wysłanie innego aktywa lub użycie innej sieci spowoduje utratę środków.",
    crypto_native_usd_value_label: "Kwota do zapłaty",
    crypto_native_usd_total_label: "Łączna kwota faktury",
    crypto_native_rate_locked:
      "Twój kurs jest zablokowany do wygaśnięcia tej faktury.",
    crypto_native_expires_in: "Wygasa za {{time}}",
    crypto_native_status_awaiting: "Oczekiwanie na płatność",
    crypto_native_status_detected: "Wykryto płatność",
    crypto_native_status_confirming: "Potwierdzanie ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Potwierdzanie",
    crypto_native_status_credited: "Płatność otrzymana",
    crypto_native_underpaid_body:
      "Otrzymaliśmy {{received}} z {{expected}} {{coin}}. Wyślij pozostałe {{remaining}} {{coin}} na ten sam adres, aby zakończyć tę fakturę.",
    crypto_native_manual_review: "W trakcie weryfikacji",
    crypto_native_manual_review_body:
      "Twoja płatność wymaga ręcznej weryfikacji. Wkrótce zasilimy Twoje konto.",
    crypto_native_transaction: "Transakcja",
    crypto_native_refund_notice:
      "Jeśli wyślesz więcej niż należna kwota, nadwyżka trafi na saldo Twojego konta Aster w dolarach amerykańskich.",
    crypto_native_cancel_invoice: "Anuluj tę fakturę",
    crypto_native_cancel_failed:
      "Nie udało się anulować tej faktury. Spróbuj ponownie.",
    crypto_native_cancel_has_payment:
      "Ta faktura otrzymała już płatność, więc nie można jej anulować.",
    crypto_native_paid_title: "Płatność zakończona",
    crypto_native_paid_body: "Twój plan jest już aktywny. Dziękujemy.",
    crypto_native_paid_body_addon:
      "Dodatek pojemności jest już aktywny. Dziękujemy.",
    crypto_native_go_to_inbox: "Przejdź do skrzynki odbiorczej",
    crypto_native_view_billing: "Wróć do rozliczeń",
    crypto_native_invoice_cancelled: "Faktura anulowana",
    crypto_native_expired_title: "Ta faktura wygasła",
    crypto_native_expired_body:
      "Kursy się zmieniają, więc to okno płatności zostało zamknięte. Rozpocznij nową płatność, aby kontynuować.",
    crypto_native_cancelled_body:
      "Ta płatność została anulowana. Nic nie zostało pobrane. Możesz rozpocząć nową płatność w dowolnej chwili.",
    crypto_native_start_new_payment: "Rozpocznij nową płatność",
    crypto_native_check_now: "Sprawdź teraz",
    crypto_native_checking: "Sprawdzanie",
    crypto_native_check_no_change:
      "Nie widzimy jeszcze Twojej płatności, ale nadal ją śledzimy.",
    crypto_native_check_updated: "Zaktualizowano status płatności: {{status}}",
    crypto_native_check_failed:
      "Nie udało się połączyć z siecią. Nie ma to wpływu na Twoją płatność. Spróbuj ponownie za chwilę.",
    crypto_native_last_checked: "Ostatnie sprawdzenie o {{time}}",
    crypto_native_copy_amount: "Kopiuj kwotę",
    crypto_native_copy_address: "Kopiuj adres",
    crypto_native_verify_address:
      "Przed wysłaniem porównaj adres na ekranie portfela z adresem pokazanym tutaj. Tylko ten adres jest monitorowany dla Twojego zamówienia.",
    crypto_native_fee_headroom:
      "Jeśli Twój portfel pobiera opłatę sieciową z wpisanej kwoty, dodaj trochę więcej, aby dotarła pełna kwota.",
    crypto_native_network_only: "Wysyłaj tylko {{coin}} w sieci {{chain}}",
    crypto_native_tip_unrecoverable:
      "Środków wysłanych w innej sieci nie da się odzyskać.",
    crypto_native_tip_check_address:
      "Sprawdź adres w portfelu przed wysłaniem.",
    crypto_native_tip_fee:
      "Jeśli portfel odejmuje opłatę od kwoty, wyślij trochę więcej.",
    crypto_native_expired_do_not_send:
      "Nie wysyłaj środków na adres z tej faktury. Środki wysłane teraz wymagają ręcznej weryfikacji, zanim będą mogły zostać zaksięgowane.",
    crypto_native_not_found: "Nie znaleźliśmy tej faktury",
    crypto_native_unavailable: "Nie udało się wczytać płatności",
    crypto_native_unavailable_body:
      "Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie. Twoja płatność nie została naruszona.",
    crypto_native_pending_banner: "Masz płatność kryptowalutową w toku",
    crypto_native_pending_banner_action: "Wznów płatność",
    crypto_native_pending_banner_multi:
      "Masz {{count}} płatności kryptowalutowych w toku",
    crypto_native_back_hint:
      "Ta faktura jest nadal otwarta. Możesz do niej wrócić w Rozliczeniach w dowolnej chwili.",
    crypto_native_scan_hint: "Zeskanuj aplikacją portfela",
    crypto_native_scan_hint_address_only:
      "Zeskanuj aplikacją portfela, a następnie wpisz {{amount}} ręcznie",
    crypto_native_network_label: "Sieć",
    crypto_native_confirmations_label: "Potwierdzenia",
    crypto_native_confirmations_value: "{{current}} z {{required}}",
    crypto_native_received_label: "Otrzymano dotychczas",
    crypto_native_invoice_ref_label: "Faktura",
    crypto_native_paying_with_label: "Płatność w",
    crypto_native_cancel_confirm_title: "Anulować tę fakturę?",
    crypto_native_cancel_confirm_body:
      "Adres płatności przestanie być monitorowany. Po anulowaniu nie wysyłaj na niego środków. Nową płatność możesz rozpocząć w dowolnej chwili.",
    crypto_native_hint_awaiting:
      "Automatycznie sprawdzamy sieć w poszukiwaniu Twojej transakcji.",
    crypto_native_hint_detected:
      "Twoja transakcja dotarła do sieci i czeka na dodanie do bloku.",
    crypto_native_hint_confirming:
      "Czekamy na potwierdzenia sieci. Twój plan aktywuje się po ich zakończeniu.",
    crypto_native_hint_confirming_addon:
      "Czekamy na potwierdzenia sieci. Dodatek pojemności aktywuje się po ich zakończeniu.",
    crypto_native_hint_credited: "Potwierdzono. Twój plan jest aktywny.",
    crypto_native_hint_credited_addon:
      "Potwierdzono. Dodatek pojemności jest aktywny.",
    crypto_native_time_remaining: "Pozostały czas",
    crypto_native_expiring_soon:
      "Zostało mniej niż 5 minut. Jeśli to okno zamknie się przed dotarciem płatności, możesz rozpocząć nową po aktualnym kursie.",
    crypto_native_hint_underpaid:
      "Wyślij pozostałą kwotę pokazaną powyżej na ten sam adres, aby dokończyć tę płatność.",
    crypto_native_hint_manual_review:
      "Nasz zespół sprawdza tę płatność. Nie musisz nic więcej robić.",
    crypto_native_connection_lost:
      "Utracono połączenie. Trwa automatyczne ponawianie.",
    crypto_native_coins_unavailable:
      "Nie udało się wczytać opcji płatności kryptowalutami.",
    crypto_native_copy_tx_hash: "Kopiuj hash transakcji",
    crypto_native_expiry_progress: "Czas pozostały do wygaśnięcia tej faktury",
    crypto_native_confirmations_progress: "Potwierdzenia sieci",
    crypto_paid_until: "Opłacono do {{date}} (kryptowaluta)",
    crypto_no_renew_notice:
      "Zakupy kryptowalutą nie odnawiają się automatycznie.",
    special_offer_crypto_one_payment:
      "Rabat {{percent}}% obejmuje tylko tę płatność. Kolejne płatności kryptowalutą są w normalnej cenie. Aby mieć rabat przez cały rok, wybierz 12 miesięcy.",
    crypto_renew_link: "Odnów kryptowalutą",
    crypto_success_toast: "Płatność kryptowalutą otrzymana. Plan jest aktywny.",
    crypto_cancelled_toast: "Płatność kryptowalutą anulowana.",
    switch_billing_loss:
      "Przejście na rozliczanie miesięczne kosztuje Cię o {{amount}} więcej rocznie.",
    upgrade: "Uaktualnij",
    downgrade_scheduled:
      "Obniżenie planu zaplanowane na koniec bieżącego okresu",
    subscription_activated: "Subskrypcja aktywowana.",
    addon_limit_one_active:
      "Jednocześnie może być aktywny tylko jeden dodatek.",
    plan_f_tracker_protection: "Ochrona przed śledzeniem",
    plan_f_mail_rules: "{{value}} filtrów i reguł pocztowych",
    plan_f_alias_avatars: "Niestandardowe avatary aliasów i domen",
    encrypted_storage_suffix: "zaszyfrowanego miejsca",
    email_aliases_suffix: "aliasów e-mail",
    custom_domains_suffix: "własnych domen",
    attachments_suffix: "załączników",
    mail_rules_suffix: "reguł pocztowych",
    f_e2ee: "Szyfrowanie end-to-end",
    f_zero_knowledge: "Architektura zerowego dostępu",
    f_tracker_protection_long: "Blokowanie trackerów i zdalnych obrazów",
    f_auto_forward: "Automatyczne przekazywanie i odpowiedź urlopowa",
    f_folder_lock: "Blokowanie folderów",
    usage_filters: "Filtry niestandardowe",
    usage_custom_categories: "Kategorie niestandardowe",
    upgrade_headroom_title: "Więcej: {{resource}}",
    upgrade_headroom_subtitle:
      "Używasz {{current}} z {{max}} ({{resource}}) w planie {{plan}}. Przejdź na wyższy plan, aby zwiększyć limit.",
    upgrade_modal_title: "Osiągnięto limit planu",
    plan_picker_limit_subtitle:
      "Osiągnięto limit {{resource}} w planie {{plan}}.",
    plan_picker_generic_subtitle: "Osiągnięto limit Twojego planu.",
    plan_picker_storage_subtitle:
      "Nowa poczta jest wstrzymana, dopóki nie zwolnisz miejsca lub nie zmienisz planu.",
    plan_picker_family_link: "Zobacz plany rodzinne",
    plan_picker_individual_link: "Zobacz plany indywidualne",
    plan_required_for_aliases:
      "Wymagany plan {{plan}}, aby mieć więcej aliasów e-mail",
    plan_required_for_domains:
      "Wymagany plan {{plan}}, aby mieć więcej własnych domen",
    plan_required_for_templates:
      "Wymagany plan {{plan}}, aby mieć więcej szablonów e-mail",
    plan_required_for_signatures:
      "Wymagany plan {{plan}}, aby mieć więcej podpisów",
    plan_required_for_filters:
      "Wymagany plan {{plan}}, aby mieć więcej własnych filtrów",
    plan_required_for_categories:
      "Wymagany plan {{plan}} do własnych kategorii",
    plan_required_for_linked_accounts:
      "Wymagany plan {{plan}}, aby mieć więcej zalogowanych kont",
    plan_required_for_synced_accounts:
      "Wymagany plan {{plan}}, aby mieć więcej synchronizowanych kont",
    plan_required_for_send_only_accounts:
      "Wymagany plan {{plan}}, aby mieć więcej kont tylko do wysyłania",
    plan_required_for_folders:
      "Wymagany plan {{plan}}, aby mieć więcej folderów",
    plan_required_for_storage:
      "Wymagany plan {{plan}}, aby mieć więcej miejsca",
    plan_required_for_advanced_aliases:
      "Wymagany plan {{plan}} do zaawansowanych ustawień aliasów",
    plan_required_for_alias_photos: "Wymagany plan {{plan}} do zdjęć aliasów",
    plan_required_for_alias_rules: "Wymagany plan {{plan}} do reguł aliasów",
    plan_required_for_external_relay:
      "Wymagany plan {{plan}} do zewnętrznego przekazywania",
    plan_required_for_auto_delete:
      "Wymagany plan {{plan}} do automatycznego czyszczenia spamu i kosza",
    plan_required_for_auto_forwarding:
      "Wymagany plan {{plan}} do automatycznego przekazywania",
    plan_required_for_catch_all: "Wymagany plan {{plan}} do adresów catch-all",
    plan_required_for_priority_support:
      "Wymagany plan {{plan}} do priorytetowej pomocy",
    plan_required_for_quiet_hours: "Wymagany plan {{plan}} do godzin ciszy",
    plan_required_for_remove_branding:
      "Wymagany plan {{plan}} do usunięcia oznaczenia Aster",
    plan_required_for_vacation_reply:
      "Wymagany plan {{plan}} do odpowiedzi podczas nieobecności",
    plan_required_for_directories:
      "Wymagany plan {{plan}} do katalogów aliasów",
    plan_required_for_contact_merge:
      "Wymagany plan {{plan}} do scalania zduplikowanych kontaktów",
    plan_required_for_key_rotation:
      "Wymagany plan {{plan}} do własnej rotacji kluczy",
    plan_required_for_encrypted_export:
      "Wymagany plan {{plan}} do szyfrowanego eksportu",
    plan_required_for_mta_sts: "Wymagany plan {{plan}} do hostingu MTA-STS",
    plan_required_for_locked_folders:
      "Wymagany plan {{plan}} do folderów chronionych hasłem",
    plan_required_for_dedicated_support:
      "Wymagany plan {{plan}} do dedykowanej pomocy",
    plan_required_for_early_access:
      "Wymagany plan {{plan}} do wczesnego dostępu",
    plan_required_for_receipt_tracking:
      "Wymagany plan {{plan}} do śledzenia paragonów i przesyłek",
    plan_required_for_primary_renames:
      "Wymagany plan {{plan}} do zmiany adresu głównego",
    plan_required_for_display_address:
      "Plan {{plan}} jest wymagany do wyboru adresu wyświetlanego",
    plan_required_for_sender_pinning:
      "Wymagany plan {{plan}} do przypinania nadawców",
    plan_required_for_reverse_contacts:
      "Wymagany plan {{plan}}, aby mieć więcej kontaktów zwrotnych",
    upgrade_modal_description_specific:
      "Osiągnięto limit {{resource}} w planie {{plan}}. Uaktualnij plan, aby zyskać więcej.",
    upgrade_modal_description_generic:
      "Osiągnięto limit w bieżącym planie. Uaktualnij plan, aby zyskać więcej.",
    upgrade_generic_resource: "Limit planu",
    upgrade_perk_storage: "Więcej miejsca na lata wiadomości",
    upgrade_perk_aliases: "Więcej aliasów i własnych domen",
    upgrade_perk_domains: "Zaawansowane filtry, podpisy i szablony",
    upgrade_perk_features:
      "Odpowiedzi urlopowe, zaplanowane wysyłanie i więcej",
    upgrade_view_plans: "Zobacz plany",
    upgrade_buy_storage: "Kup miejsce",
    upgrade_inline_card_title: "Osiągnięto limit planu",
    upgrade_inline_card_description:
      "Aby zwolnić miejsce, uaktualnij plan lub usuń część elementów.",
    promo_then_reverts:
      "Następnie wraca do {{price}}{{interval}} po {{months}} miesiącach",
    promo_once_reverts:
      "Dotyczy tylko {{period}}, następnie wraca do {{price}}{{interval}}",
    promo_forever: "Obowiązuje przez cały czas trwania subskrypcji",
    discount_first_year: "Pierwszy rok",
    discount_first_month: "Pierwszy miesiąc",
    finish_plan_setup_title: "Dokończ konfigurację planu {{plan}}",
    finish_plan_setup_message:
      "Zamykasz stronę płatności przed jej opłaceniem. Twoje konto pozostaje w planie darmowym, dopóki nie dokończysz konfiguracji.",
    finish_plan_setup_action: "Dokończ konfigurację",
    yearly_switch_title:
      "Przejdź na plan roczny i zaoszczędź {{amount}} rocznie",
    yearly_switch_body:
      "Teraz płacisz {{monthly}} miesięcznie. W planie rocznym to {{yearly_monthly}} miesięcznie, a następna faktura zostanie skorygowana o już opłacony okres.",
    yearly_switch_action: "Przejdź na plan roczny",
    win_back_offer_title: "Twoje {{discount}} czeka",
    win_back_offer_expires_today: "Dziś ostatni dzień, by z niego skorzystać.",
    win_back_offer_expires_tomorrow: "Kończy się jutro.",
    win_back_offer_expires_in: "Kończy się za {{days}} dni.",
    win_back_offer_auto_applied:
      "Rabat jest już na Twoim koncie, więc płatność zastosuje go za Ciebie. Kod {{code}}.",
    win_back_offer_action: "Wybierz plan",
    payment_processing_delayed:
      "Twoja płatność jest przetwarzana. Aktywacja może chwilę potrwać.",
    card_number: "Numer karty",
    card_expiry: "Data ważności",
    card_cvc: "Kod zabezpieczający",
    cardholder_name: "Imię i nazwisko na karcie",
    billing_postal: "Kod pocztowy",
    checkout_method_card: "Karta",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_method_sepa: "SEPA",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Kryptowaluta",
    crypto_pay_now: "Zapłać kryptowalutą",
    crypto_select_term:
      "Wybierz okres. Płacisz jednorazowo w USDC, a Twój plan pozostaje aktywny do końca okresu. Nie odnawia się automatycznie.",
    cashapp_redirect_notice:
      "Zostaniesz przekierowany(-a) do Cash App, aby zatwierdzić tę płatność. Po zatwierdzeniu wróć tutaj, aby zakończyć.",
    checkout_card_number: "Numer karty",
    checkout_card_expiry: "Data ważności",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "Imię i nazwisko posiadacza karty",
    checkout_iban: "IBAN",
    checkout_billing_email: "E-mail do faktury",
    checkout_billing_postal: "Kod pocztowy",
    checkout_pay_now: "Zapłać teraz",
    credit_type_install_android: "Instalacja na Androidzie",
    credit_type_install_desktop: "Instalacja na komputerze",
    credit_type_install_ios: "Instalacja na iOS",
    credit_type_refunded: "Zwrócono",
    credit_type_spent: "Wydano",
    credit_type_clawback: "Wycofanie",
    credit_type_admin_removal: "Usunięcie",
    credit_type_crypto_overpayment: "Nadpłata",
    credit_type_crypto_overpayment_reversal: "Cofnięcie nadpłaty",
    credit_type_prepaid_switch_residual: "Zmiana planu",
    credit_type_prepaid_switch_residual_reversal: "Wycofanie zmiany planu",
    academic_discount_title: "Zniżka dla studentów i dziennikarzy",
    academic_discount_description:
      "30% zniżki na plany indywidualne dla zweryfikowanych studentów i dziennikarzy.",
    academic_intro:
      "Zweryfikuj swój akademicki adres e-mail, aby otrzymać osobisty kod zniżkowy 30% na plany Star, Nova i Supernova.",
    academic_email_placeholder: "ty@uczelnia.edu",
    academic_send_verification: "Wyślij weryfikację",
    academic_sending: "Wysyłanie...",
    academic_verification_sent:
      "Wysłano e-mail weryfikacyjny. Sprawdź swoją akademicką skrzynkę.",
    academic_pending_title: "Weryfikacja w toku",
    academic_pending_description:
      "Wysłaliśmy link weryfikacyjny na Twój akademicki adres e-mail. Link wygaśnie za 24 godziny.",
    academic_resend: "Wyślij ponownie",
    academic_resend_cooldown: "Wyślij ponownie za {{ seconds }} s",
    academic_code_ready_title: "Twój kod zniżkowy",
    academic_use_at_checkout:
      "Kod jest stosowany automatycznie przy płatności. Możesz też wpisać go ręcznie.",
    academic_terms:
      "30% zniżki przez 12 miesięcy na plany indywidualne. Wykorzystaj w ciągu 90 dni.",
    academic_verified_toast:
      "Akademicki e-mail zweryfikowany. Twój kod zniżkowy jest gotowy.",
    academic_failed_toast:
      "Nie udało się zweryfikować adresu e-mail. Link mógł wygasnąć. Poproś o nowy.",
    academic_invalid_email:
      "Użyj akademickiego adresu e-mail, na przykład kończącego się na .edu lub .edu.pl. Jeśli Twoja uczelnia używa innej domeny, skontaktuj się z pomocą techniczną.",
    academic_email_in_use: "Ten akademicki e-mail jest już używany do zniżki.",
    academic_request_failed:
      "Nie udało się wysłać e-maila weryfikacyjnego. Spróbuj ponownie.",
    academic_copy_failed: "Nie udało się skopiować kodu.",
    academic_captcha_required: "Ukończ weryfikację captcha.",
    academic_captcha_unavailable:
      "Aster Mail nie może teraz zweryfikować Twojej prośby. Spróbuj ponownie później lub poproś o zniżkę w wersji internetowej.",
    academic_too_many_attempts:
      "Wysłano zbyt wiele próśb o weryfikację. Spróbuj ponownie później.",
    academic_no_pending_request:
      "Twoja prośba o weryfikację nie jest już aktywna. Wpisz ponownie swój akademicki adres e-mail.",
    academic_journalist_hint:
      "Dziennikarz? Skontaktuj się z pomocą, podając legitymację prasową, aby otrzymać kod.",
    refer_a_friend: "Poleć znajomemu",
    referral_how_it_works: "Jak to działa",
    referral_step_share:
      "Udostępnij link z zaproszeniem znajomym, rodzinie lub współpracownikom.",
    referral_step_signup:
      "Zakładają konto z Twojego linku i zaczynają z niego korzystać.",
    referral_step_earn:
      "Każde z Was otrzyma {{ amount }} dodatkowego miejsca, maksymalnie {{ max }}.",
    referral_rewards: "Nagrody",
    credits_title: "Kredyty",
    credits_subtitle: "Zdobywaj kredyty Astera, wykonując różne zadania.",
    credits_balance_label: "Dostępne saldo",
    credits_balance_note:
      "Kredyt jest automatycznie stosowany przy zakupach i odnowieniach w planach płatnych.",
    credits_shop_plans: "Przeglądaj plany",
    credit_task_refer_title: "Poleć znajomemu Astera",
    credit_task_refer_hint:
      "Zarabiaj procent z każdej płatności znajomego po jego subskrypcji.",
    credit_task_refer_cta: "Zaproś",
    credit_task_ios_title: "Pobierz aplikację Aster na iOS",
    credit_task_ios_hint_coming: "Wkrótce",
    credit_task_earned: "Zdobyte",
    send_referral_to_contacts: "Wyślij e-mail do wszystkich kontaktów",
    referral_email_subject: "Wypróbuj Aster Mail",
    referral_email_body:
      "Cześć,\n\nkorzystam z Aster Mail od jakiegoś czasu i bardzo mi się podoba. Poczta jest przechowywana zaszyfrowana kluczami, które masz tylko Ty, więc osoby prowadzące usługę nie przeczytają Twojej skrzynki.\n\nJeśli chcesz spróbować, oto mój link z zaproszeniem:\n\n{{ referral_link }}\n\nOboje dostaniemy {{ amount }} dodatkowego miejsca, gdy zaczniesz z niego korzystać, więc Ty też na tym zyskujesz.\n\nPozdrawiam",
    referral_no_contacts: "Nie znaleziono kontaktów. Najpierw dodaj kontakty.",
    referral_loading_contacts: "Ładowanie kontaktów...",
    two_factor_auth_disabled:
      "Uwierzytelnianie dwuskładnikowe zostało wyłączone",
    feature_tracker_protection: "Ochrona przed śledzeniem",
    domain_pending_hint:
      "Aby skonfigurować rekordy DNS i zweryfikować domenę, kliknij Kontynuuj konfigurację.",
    failed_to_load_allowlist:
      "Nie udało się wczytać listy dozwolonych. Spróbuj ponownie.",
    failed_to_load_blocklist:
      "Nie udało się wczytać listy zablokowanych. Spróbuj ponownie.",
    show_signature_separator: "Separator podpisu",
    show_signature_separator_description:
      "Dodaj linię separatora '--' nad podpisem w wychodzących wiadomościach.",
    show_aster_branding: "Znak wodny Aster Mail",
    show_aster_branding_description:
      'Wyświetlaj "Zabezpieczono przez Aster Mail" na dole wychodzących wiadomości.',
    show_aster_branding_free_note:
      "Uaktualnij do płatnego planu, aby usunąć znak wodny.",
    spam_filter_enabled: "Włącz filtrowanie spamu",
    spam_filter_enabled_description:
      "Automatycznie wykrywaj i filtruj spam do folderu ze spamem. Wyłącz, jeśli wolisz ręcznie zarządzać spamem.",
    spam_settings_load_failed:
      "Ustawienia spamu nie zostały wczytane, więc te wartości mogą nie odpowiadać Twojemu kontu.",
    dev_mode_needs_unlock: "Odblokuj sejf, aby zmienić tryb programisty.",
    translate_languages_keep_one:
      "Zachowaj co najmniej jeden język do tłumaczenia.",
    spam_sensitivity_description:
      "Kontroluj agresywność filtra spamu w przechwytywaniu podejrzanych wiadomości.",
    auto_delete_spam_description:
      "Wiadomości spam starsze niż ta wartość zostaną trwale usunięte.",
    connected_accounts_no_new_emails:
      "Brak nowych wiadomości do synchronizacji",
    sync_progress_count:
      "Zaimportowano {{ processed }} z {{ total }} wiadomości",
    sync_progress_preparing: "Przygotowywanie importu...",
    sync_checking_new: "Sprawdzanie nowej poczty…",
    sync_result_imported: "Zaimportowano nowych wiadomości: {{ count }}",
    sync_result_imported_one: "Zaimportowano {{ count }} nową wiadomość",
    sync_result_up_to_date: "Wszystko aktualne. Brak nowych wiadomości.",
    sync_stopped: "Synchronizacja zatrzymana",
    purging_progress:
      "Usuwanie zaimportowanych wiadomości… {{ current }} z {{ total }}",
    purging_simple: "Usuwanie zaimportowanych wiadomości…",
    disconnect_title: "Rozłącz konto",
    disconnect_confirm:
      "Rozłączyć to konto? Zsynchronizowane wiadomości z tego konta pozostaną w skrzynce odbiorczej, chyba że zdecydujesz się je usunąć.",
    disconnect_button: "Rozłącz",
    disconnect_delete_messages_label: "Usuń również zaimportowane wiadomości",
    disconnect_delete_messages_label_count:
      "Usuń również {{ count }} zaimportowanych wiadomości",
    disconnect_delete_messages_label_count_one:
      "Usuń również {{ count }} zaimportowaną wiadomość",
    disconnect_delete_messages_label_count_few:
      "Usuń również {{ count }} zaimportowane wiadomości",
    disconnect_success: "Konto rozłączone",
    disconnect_deleted_success:
      "Konto rozłączone, usunięto wiadomości: {{ count }}",
    disconnect_deleted_success_one:
      "Konto rozłączone, usunięto {{ count }} wiadomość",
    stop_sync_title: "Zatrzymać synchronizację?",
    stop_sync_description:
      "Zatrzymać synchronizację? Już zaimportowane wiadomości pozostaną w skrzynce.",
    connect_modal_title: "Połącz {{ provider }} z Asterem",
    connect_modal_description:
      "Zaloguj się do {{ provider }}, aby zaimportować pocztę do Aster. Serwery Aster pobierają wiadomości z {{ provider }} i szyfrują je przed zapisaniem.",
    connect_modal_privacy_note:
      "Aster prosi tylko o dostęp do poczty potrzebny do zaimportowania skrzynki odbiorczej i nigdy nie skanuje ani nie sprzedaje Twoich wiadomości.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Zaloguj się przez Google",
    connect_sign_in_microsoft: "Zaloguj się przez Microsoft",
    connect_sign_in_yahoo: "Zaloguj się przez Yahoo",
    oauth_reason_provider_denied:
      "Drugi dostawca nie zaakceptował połączenia. Spróbuj połączyć się ponownie lub sprawdź konto u tego dostawcy.",
    oauth_reason_missing_code:
      "Logowanie po stronie dostawcy nie zostało ukończone. Spróbuj ponownie.",
    oauth_reason_missing_state:
      "Nie udało się zweryfikować żądania połączenia. Zacznij od nowa i spróbuj ponownie.",
    oauth_reason_internal_error:
      "Wystąpił błąd serwera. Spróbuj ponownie za chwilę.",
    oauth_reason_invalid_state:
      "Sesja połączenia jest już nieważna. Zacznij od nowa, aby połączyć się ponownie.",
    oauth_reason_expired_state:
      "Link do połączenia wygasł. Zacznij od nowa, aby połączyć się ponownie.",
    oauth_reason_invalid_provider:
      "Ten dostawca nie został rozpoznany. Wybierz obsługiwanego dostawcę z listy.",
    oauth_reason_provider_not_configured:
      "Ten dostawca nie jest jeszcze skonfigurowany w Asterze. Aby uzyskać pomoc, napisz na hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "Połączenie nie zostało ukończone. Spróbuj ponownie. Pozostałe konta są bez zmian.",
    oauth_reason_encryption_error:
      "Nie udało się zabezpieczyć połączenia. Spróbuj ponownie. Jeśli problem będzie się powtarzał, napisz na hello@aster.me.",
    oauth_reason_account_creation_failed:
      "Nie udało się dokończyć konfiguracji połączonego konta. Spróbuj ponownie.",
    oauth_reason_email_not_found:
      "Nie udało się pobrać Twojego adresu e-mail od dostawcy. Spróbuj ponownie. Jeśli błąd się powtarza, użyj ręcznej opcji IMAP.",
    oauth_reason_session_expired: "Sesja logowania wygasła. Spróbuj ponownie.",
    oauth_reason_wrong_account:
      "Połączenie zostało rozpoczęte z innego konta Aster Mail. Zaloguj się na to konto i spróbuj ponownie.",
    oauth_reason_unknown: "Coś poszło nie tak. Spróbuj ponownie.",
    oauth_setting_up_folders: "Konfigurowanie folderów...",
    oauth_folders_ready: "Foldery zsynchronizowane",
    oauth_folders_error:
      "Nie udało się dokończyć konfiguracji folderów. Spróbuj ponownie.",
    oauth_folders_partial:
      "{{count}} folderów nie zostało skonfigurowanych; reszta jest gotowa do użycia.",
    oauth_folders_partial_one:
      "{{count}} folder nie został skonfigurowany; reszta jest gotowa do użycia.",
    oauth_folders_partial_few:
      "{{count}} foldery nie zostały skonfigurowane; reszta jest gotowa do użycia.",
    import_stage_setting_up_folders: "Konfigurowanie folderów",
    import_stage_importing_emails: "Importowanie wiadomości",
    import_stage_cancel: "Anuluj",
    instructions_for_provider: "Instrukcje dla {{ provider }}",
    record_not_detected:
      "Nie udało się jeszcze znaleźć tego rekordu DNS. Rozpropagowanie zmian może potrwać kilka minut, więc sprawdź ponownie za chwilę.",
    error_tip_txt:
      "Rekord TXT musi zawierać dokładnie wartość pokazaną powyżej. Rozprzestrzenienie się zmian DNS może potrwać kilka minut.",
    error_tip_mx:
      "Rekord MX musi mieć priorytet 10 i wskazywać na serwer pocztowy pokazany powyżej.",
    error_tip_spf:
      "Jeśli rekord SPF już istnieje, połącz go z pokazanym powyżej. Dwa rekordy SPF wzajemnie się znoszą.",
    error_tip_dkim:
      "Rekord podpisywania jest długi. Upewnij się, że wklejasz całą wartość bez skracania.",
    error_tip_dmarc:
      "Niektórzy dostawcy DNS sami dodają Twoją domenę. Tylko _dmarc jako host, nie _dmarc.twojadomeda.com, jest prawidłowe.",
    verify_all_records: "Zweryfikuj wszystkie rekordy",
    need_help_link: "Potrzebujesz pomocy?",
    catch_all_enabled_toast: "Przechwytywanie wszystkich włączone",
    catch_all_disabled: "Przechwytywanie wszystkich wyłączone",
    rotate_dkim_key: "Rotuj klucz DKIM",
    rotate_dkim_description:
      "Wygeneruj nowy klucz podpisywania DKIM. Tworzy to nowy rekord DNS pod nową nazwą hosta, który musisz opublikować u swojego rejestratora.",
    rotate_label: "Obróć",
    rotate_dkim_description_managed:
      "Wygeneruj nowy klucz podpisywania DKIM. Aster Mail zaktualizuje rekord DNS za Ciebie.",
    rotate_dkim_confirm_title: "Obrócić klucz DKIM?",
    rotate_dkim_confirm_managed:
      "Aster Mail tworzy nowy klucz DKIM dla {{domain}} i aktualizuje za Ciebie jego rekord DNS. Nie musisz niczego zmieniać.",
    rotate_dkim_confirm_manual:
      "Aster Mail tworzy nowy klucz DKIM dla {{domain}} i od razu podpisuje nim Twoją pocztę. Dodaj nowy rekord TXT u swojego dostawcy DNS. Dopóki go nie opublikujesz, kontrole DKIM wysyłanej przez Ciebie poczty mogą kończyć się niepowodzeniem.",
    dkim_rotated_auto_published:
      "Klucz DKIM został obrócony. Aster Mail zaktualizował za Ciebie rekord DNS.",
    dkim_rotated:
      "Klucz DKIM obrócony. Dodaj nowy rekord DNS poniżej u swojego rejestratora.",
    dkim_rotated_warning_title: "Dodaj to jako nowy rekord DNS",
    dkim_rotated_warning_body:
      "Rotacja zmienia selektor, więc nazwa hosta poniżej różni się od starego rekordu DKIM. Utwórz nowy rekord TXT pod tym hostem. Nie edytuj starego rekordu. Pozostaw stary rekord na miejscu, dopóki weryfikacja się nie powiedzie, a następnie możesz go usunąć.",
    view_dns_records: "Zobacz rekordy DNS",
    delete_domain_title: "Usunąć {{domain}}?",
    delete_domain_warning:
      "Każdy adres w tej domenie przestanie odbierać pocztę natychmiast po jej usunięciu. Tego nie można cofnąć.",
    delete_domain_cooldown:
      "Po usunięciu tej domeny nie możesz jej dodać ponownie przez 30 dni.",
    provider_cf_login: "Zaloguj się do panelu Cloudflare",
    provider_cf_select_domain:
      "Wybierz domenę, a następnie przejdź do DNS > Rekordy",
    provider_cf_add_record:
      "Kliknij Dodaj rekord, wybierz TXT i wklej wartości poniżej",
    provider_cf_save: "Kliknij Zapisz",
    provider_cf_add_mx:
      "Kliknij Dodaj rekord, wybierz MX, ustaw priorytet i wklej wartości poniżej",
    provider_cf_add_txt_record:
      "Kliknij Dodaj rekord, wybierz TXT i wklej wartości poniżej",
    provider_gd_login: "Zaloguj się na konto GoDaddy",
    provider_gd_manage_dns:
      "Przejdź do Moje produkty > Twoja domena > DNS > Zarządzaj",
    provider_gd_add_record:
      "Kliknij Dodaj, wybierz TXT i wprowadź wartości poniżej",
    provider_gd_save: "Kliknij Zapisz",
    provider_gd_add_mx:
      "Kliknij Dodaj, wybierz MX, ustaw priorytet i wprowadź wartości poniżej",
    provider_gd_add_txt:
      "Kliknij Dodaj, wybierz TXT i wprowadź wartości poniżej",
    provider_nc_login: "Zaloguj się na konto Namecheap",
    provider_nc_advanced_dns:
      "Przejdź do Lista domen > Twoja domena > Zaawansowany DNS",
    provider_nc_add_record:
      "Kliknij Dodaj nowy rekord, wybierz TXT i wprowadź wartości poniżej",
    provider_nc_save: "Kliknij Zapisz wszystkie zmiany",
    provider_nc_add_mx:
      "Kliknij Dodaj nowy rekord, wybierz MX, ustaw priorytet i wprowadź wartości poniżej",
    provider_nc_add_txt:
      "Kliknij Dodaj nowy rekord, wybierz TXT i wprowadź wartości poniżej",
    vacation_reply_count_one: "Wysłano {{count}} odpowiedź",
    vacation_reply_count_other: "Wysłano {{count}} odpowiedzi",
    vacation_reply_last: "Ostatnio: {{date}}",
    dev_unknown: "Nieznany",
    dev_unavailable: "Niedostępny",
    dev_unsupported: "Nieobsługiwany",
    dev_none_registered: "Brak zarejestrowanych",
    dev_unregistered: "Niezarejestrowany",
    dev_checking: "Sprawdzanie...",
    dev_none: "Brak",
    dev_less_than_one_hour: "< 1 godz.",
    dev_loaded_ago: "załadowano {{time}} temu",
    dev_active_count: "{{count}} aktywnych",
    dev_databases_count_one: "{{count}} baza danych",
    dev_databases_count_other: "{{count}} bazy danych",
    dev_keys_count: "{{count}} kluczy",
    dev_keys_count_one: "{{count}} klucz",
    dev_keys_count_few: "{{count}} klucze",
    dev_seconds_ago: "{{count}} s temu",
    dev_minutes_ago: "{{count}} min temu",
    dev_hours_ago: "{{count}} godz. temu",
    dev_days_ago: "{{count}} dni temu",
    dev_encryption_label: "Szyfrowanie",
    dev_key_exchange_label: "Wymiana kluczy",
    dev_signatures_label: "Podpisy",
    dev_password_kdf_label: "KDF hasła",
    select_color: "Wybierz kolor {{name}}",
    failed_create_import_job:
      "Nie udało się rozpocząć importu. Spróbuj ponownie. Istniejące wiadomości są bezpieczne.",
    alias_local_part_placeholder: "mójalias",
    username_placeholder: "uzytkownik@przyklad.com",
    smtp_host_placeholder: "smtp.przyklad.com",
    domain_placeholder: "przyklad.com",
    ghost_aliases_title: "Aliasy-duchy",
    ghost_aliases_this_month: "{{ count }} w tym miesiącu",
    ghost_aliases_usage_tip: "Użyte aliasy widmo: {{current}} z {{max}}",
    ghost_aliases_description:
      "Jednorazowe aliasy tworzone przez Tryb ducha. Twój prawdziwy adres pozostaje ukryty.",
    ghost_aliases_empty:
      "Brak aliasów-duchów. Użyj Trybu ducha podczas pisania, aby utworzyć jeden.",
    ghost_aliases_compose_cta: "Utwórz wiadomość w Trybie ducha",
    ghost_alias_active: "Aktywny",
    ghost_alias_expires_in: "Wygasa za {{ days }} dni",
    ghost_alias_extend: "Przedłuż",
    ghost_alias_expire_now: "Wygaś teraz",
    ghost_alias_expire_confirm_title: "Wygasić ten alias widmo?",
    ghost_alias_expire_confirm_message_named:
      "Po wygaśnięciu {{address}} nie można go odzyskać. Okres karencji trwa do {{date}}.",
    delete_aliases_confirmation_count:
      "Usunąć aliasy w liczbie {{count}}? Tej operacji nie można cofnąć.",
    delete_alias_confirmation_named:
      "Usunąć {{address}}? Tej operacji nie można cofnąć.",
    delete_address_confirmation_named:
      "Usunąć {{address}}? Tej operacji nie można cofnąć.",
    alias_directory_delete_title: "Usuń katalog",
    alias_directory_delete_message:
      "Usunąć katalog {{address}}? Poczta na nowe adresy w tym wzorcu przestanie przychodzić. Aliasy utworzone już przez ten katalog działają dalej.",
    ghost_alias_expire_confirm_message:
      "Po wygaśnięciu tego aliasu nie można go odzyskać. Okres karencji trwa do {{date}}.",
    ghost_alias_max_extension_toast:
      "Ten alias-duch osiągnął już maksymalny czas życia wynoszący 90 dni i nie można go dalej przedłużyć.",
    ghost_alias_expired_grace: "Wygasł (okres tolerancji)",
    ghost_alias_grace_until: "Okres tolerancji do {{ date }}",
    external_accounts_tab: "Konta zewnętrzne",
    blocked_tab: "Zablokowani",
    allowlist_tab: "Dozwolone",
    auto_forward_tab_label: "Automatyczne przekazywanie",
    vacation_reply_tab_label: "Odpowiedź urlopowa",
    per_two_years: "/2 lata",
    browser_on_os: "{{ browser }} na {{ os }}",
    n_skipped: "{{ count }} pominięto",
    sync_5_min: "5 min",
    sync_15_min: "15 min",
    sync_30_min: "30 min",
    sync_1_hour: "1 godz.",
    sync_2_hours: "2 godz.",
    sync_6_hours: "6 godz.",
    n_minutes: "{{ count }} minut",
    email_label: "E-mail:",
    time_format_12h: "12-godzinny (1:30 PM)",
    time_format_24h: "24-godzinny (13:30)",
    vacation_n_replies_sent: "Wysłano {{count}} odpowiedzi",
    vacation_one_reply_sent: "Wysłano 1 odpowiedź",
    status_active: "Aktywny",
    status_verifying: "Weryfikowanie",
    status_dns_pending: "DNS oczekuje",
    status_suspended: "Zawieszony",
    key_source_wkd: "Katalog kluczy WWW",
    key_source_keyserver: "Publiczny serwer kluczy",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    key_source_cached: "Z pamięci podręcznej",
    key_source_unknown: "Nieznany",
    key_source_aster: "Aster Mail",
    invoice_status_disputed: "Zakwestionowano",
    invoice_status_draft: "Wersja robocza",
    invoice_status_failed: "Nieudana",
    invoice_status_open: "Otwarta",
    invoice_status_paid: "Opłacona",
    invoice_status_pending: "Oczekuje",
    invoice_status_refunded: "Zwrócono",
    invoice_status_reversed: "Cofnięto",
    invoice_status_uncollectible: "Nieściągalna",
    invoice_status_void: "Unieważniona",
    invoice_status_voided: "Unieważniono",
    pdf: "PDF",
    import_status_completed: "Ukończono",
    import_status_failed: "Nieudany",
    import_status_processing: "Przetwarzanie",
    import_status_pending: "Oczekuje",
    import_status_cancelled: "Anulowany",
    import_delete_confirm_title: "Usunąć ten import?",
    import_delete_confirm_description:
      "Spowoduje to usunięcie wszystkich wiadomości zaimportowanych przez to zadanie. Możesz je później zaimportować ponownie i żadna nie zostanie pominięta. Tej operacji nie można cofnąć.",
    import_source_gmail: "Gmail",
    import_source_outlook: "Outlook",
    import_source_mbox: "MBOX",
    import_source_pst: "PST",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    navigation_panel: "Panel nawigacji",
    sidebar_width: "Szerokość paska bocznego",
    sidebar_width_description: "Dostosuj szerokość paska nawigacji.",
    import_folder_prep_status:
      "Przygotowywanie folderów... ({{ done }}/{{ total }})",
    export: "Eksportuj",
    export_title: "Eksportuj wiadomości e-mail",
    export_description:
      "Pobierz skrzynkę pocztową jako standardowy plik MBOX lub folder z pojedynczymi wiadomościami .EML.",
    export_start_button: "Rozpocznij eksport",
    export_step_reauth_title: "Potwierdź hasło",
    export_reauth_prompt: "Aby wyeksportować dane, wpisz hasło do konta.",
    export_reauth_submit: "Autoryzuj",
    export_reauth_failed: "Nieprawidłowe hasło. Spróbuj ponownie.",
    export_step_verify_title: "Potwierdź tożsamość",
    export_verify_description:
      "Aby przygotować eksport, potwierdź hasło do konta.",
    export_verify_submit: "Zweryfikuj",
    export_security_section_title: "Wymagana weryfikacja",
    export_security_password_row_title: "Hasło konta i 2FA",
    export_security_password_row_body:
      "Przed każdym eksportem potwierdzisz swoje hasło oraz kod uwierzytelniający, jeśli 2FA jest włączone.",
    export_security_vault_row_title: "Sprawdzanie hasła na tym urządzeniu",
    export_security_vault_row_body:
      "Aster Mail sprawdza Twoje hasło na tym urządzeniu przed odszyfrowaniem poczty do eksportu.",
    export_security_vault_row_help:
      "To sprawdzenie odbywa się tylko na tym urządzeniu. Używa tego samego hasła, którym się logujesz i które odblokowuje tu również Twoje klucze szyfrowania.",
    export_security_required_badge: "Wymagane",
    export_security_password_required_tip:
      "Nie można pominąć tego kroku. Każdy eksport wymaga hasła oraz kodu z aplikacji uwierzytelniającej, jeśli włączone jest 2FA.",
    export_security_vault_required_tip:
      "Nie można pominąć tego sprawdzenia. Eksport pozostaje zablokowany, dopóki hasło nie zostanie potwierdzone na tym urządzeniu.",
    domain_empty_address_prefix: "ty",
    plan_features_see_other_plans: "Zobacz funkcje innych planów",
    export_warning_title: "Zanim przejdziesz dalej",
    export_warning_body:
      "Wyeksportowany plik zawiera Twoje wiadomości w postaci niezaszyfrowanej. Wszystko, co może czytać pliki na tym komputerze, w tym synchronizacja w chmurze (OneDrive, iCloud, Dropbox), może go odczytać. Zapisz go w miejscu, które nie jest synchronizowane.",
    export_warning_confirm: "Rozumiem, kontynuuj",
    export_step_scope_title: "Co eksportować",
    export_scope_mail_title: "Poczta",
    export_scope_mail_body:
      "Wszystkie wiadomości i załączniki w standardowym formacie MBOX lub .eml.",
    export_scope_mail_help:
      "MBOX łączy wszystkie wiadomości w jeden plik; .EML zapisuje każdą wiadomość osobno. Oba formaty działają z większością klientów pocztowych na komputery.",
    export_scope_contacts_title: "Kontakty",
    export_scope_contacts_body:
      "Książka adresowa eksportowana jako vCard 4.0 (możliwa do importu do Apple, Google, Thunderbirda itp.) oraz pełny JSON.",
    export_scope_contacts_help:
      "vCard 4.0 to uniwersalny format kontaktów importowany bezpośrednio przez większość aplikacji. Dodatkowy plik JSON zachowuje pola, których vCard nie obsługuje.",
    export_scope_settings_title: "Ustawienia i reguły",
    export_scope_settings_body:
      "Aliasy, podpisy, szablony, reguły pocztowe, zablokowani i dozwoleni nadawcy, foldery i inne dane konta.",
    export_scope_preset_all: "Całe konto",
    export_scope_preset_custom: "Niestandardowy wybór",
    export_scope_folders_label: "Foldery",
    export_scope_labels_label: "Etykiety",
    export_scope_date_range: "Zakres dat",
    export_scope_date_from: "Od",
    export_scope_date_to: "Do",
    export_scope_empty_warning:
      "Brak wiadomości pasujących do bieżącego wyboru.",
    export_step_format_title: "Wybierz format",
    export_format_mbox_name: "MBOX (pojedynczy plik)",
    export_format_mbox_hint:
      "Jeden plik skrzynki pocztowej otwierany w Thunderbirdzie, mutt, Apple Mail i większości klientów desktopowych.",
    export_format_eml_name: "Pojedyncze pliki .EML",
    export_format_eml_hint:
      "Jeden plik .eml na wiadomość w wybranym folderze. Każdy plik to zgodna ze standardami wiadomość RFC 5322 z dołączonymi załącznikami.",
    export_step_destination_title: "Wybierz miejsce docelowe",
    export_destination_pick_file: "Wybierz lokalizację pliku",
    export_destination_pick_folder: "Wybierz folder",
    export_destination_fallback_notice:
      "Twoja przeglądarka nie może zapisywać bezpośrednio na dysku, więc po zakończeniu eksport zostanie pobrany jako pojedynczy plik.",
    export_destination_chosen: "Zapisywanie do: {{ location }}",
    export_step_progress_title: "Eksportowanie",
    export_progress_messages: "{{ processed }} z {{ total }} wiadomości",
    export_progress_current_folder: "Bieżący folder: {{ folder }}",
    export_progress_bytes_written: "Zapisano {{ bytes }}",
    export_progress_working: "Przygotowujemy Twój eksport.",
    export_progress_eta: "Pozostało ok. {{ duration }}",
    export_cancel: "Anuluj eksport",
    export_cancelled_partial_saved:
      "Eksport anulowany. Częściowy plik zachowany w {{ location }}.",
    export_step_complete_title: "Eksport ukończony",
    export_step_incomplete_title: "Eksport nie został ukończony",
    export_incomplete_summary:
      "Wyeksportowano {{ count }} z {{ total }} wiadomości, zanim eksport się zatrzymał.",
    export_progress_messages_unknown_total:
      "Wyeksportowano {{ processed }} wiadomości",
    export_complete_summary_unknown_total:
      "Wyeksportowano {{ count }} wiadomości.",
    export_incomplete_summary_unknown_total:
      "Wyeksportowano {{ count }} wiadomości, zanim eksport się zatrzymał.",
    export_incomplete_partial_saved:
      "Twój plik zawiera wiadomości wyeksportowane do tej pory.",
    export_complete_data_only: "Twój eksport jest gotowy.",
    export_complete_summary:
      "Wyeksportowano {{ count }} z {{ total }} wiadomości.",
    export_complete_errors:
      "{{ count }} wiadomości nie udało się wyeksportować.",
    export_complete_bytes: "Łączny rozmiar: {{ bytes }}",
    export_complete_location: "Zapisano do: {{ location }}",
    export_complete_skipped_undecryptable:
      "Nie udało się odszyfrować {{ count }} wiadomości, więc nie ma ich w tym archiwum.",
    export_complete_skipped_attachments:
      "Nie udało się odszyfrować {{ count }} załączników, więc nie ma ich w tym archiwum.",
    export_complete_changed_attachments:
      "Liczba załączników, które nie odpowiadają plikom wysłanym z wiadomościami, ale znajdują się w tym archiwum: {{ count }}.",
    export_complete_errors_in_mbox_hint:
      "Dziennik błędów został dołączony na końcu pliku skrzynki pocztowej.",
    export_error_write_partial:
      "Eksport zatrzymał się przed końcem. Twój plik zawiera wiadomości wyeksportowane do tej pory.",
    export_error_write_fatal:
      "Nie udało się zapisać w wybranym miejscu docelowym, więc eksport został zatrzymany.",
    export_error_no_vault:
      "Twój sejf szyfrowania jest zablokowany. Aby wyeksportować dane, zaloguj się ponownie.",
    export_error_no_messages_match:
      "Brak wiadomości pasujących do Twojego wyboru.",
    export_rate_limited_paused:
      "Krótka przerwa, aby przestrzegać limitów serwera.",
    plan_f_signed_in_accounts: "Zalogowane konta",
    search_placeholder: "Szukaj w ustawieniach...",
    theme_sync_across_devices: "Synchronizuj motyw między urządzeniami",
    theme_sync_across_devices_description:
      "Wyłącz, aby na tym urządzeniu zachować osobny motyw.",
    hide_scrollbars: "Ukryj paski przewijania",
    hide_scrollbars_description:
      "Ukrywa paski przewijania na wszystkich Twoich urządzeniach. Nadal możesz przewijać listy i wiadomości.",
    product_updates: "Nowości w produkcie",
    product_updates_description:
      "Otrzymuj wiadomość, gdy Aster wyda ważną aktualizację",
    product_updates_info:
      "Ogłoszenia dotyczące bezpieczeństwa i zasad docierają zawsze, nawet gdy ta opcja jest wyłączona. Aster nie zapisuje, czy otwierasz te wiadomości ani czy w nie klikasz.",
    product_updates_turned_off:
      "Nowości w produkcie są wyłączone. Możesz je tu włączyć ponownie.",
    product_updates_save_failed:
      "Nie zapisano ustawienia nowości w produkcie. Spróbuj ponownie.",
    special_offers: "Oferty specjalne",
    special_offers_description:
      "Pokazuj w aplikacji okazjonalne oferty planów ze zniżką. Gdy ta opcja jest wyłączona, nie widzisz ofert, a Twoje konto nie jest uwzględniane w wynikach ofert.",
    special_offers_save_failed:
      "Nie zapisano ustawienia ofert specjalnych. Spróbuj ponownie.",
    criterion_passkey: "Zarejestrowano klucz dostępu",
    criterion_recovery_codes: "Kody odzyskiwania zapisane",
    criterion_read_receipts_off: "Potwierdzenia odczytu wyłączone",
    send_read_receipts_label: "Wysyłaj potwierdzenia odczytu",
    send_read_receipts_description:
      "Nadawcy dowiedzą się, kiedy otwierasz ich wiadomości.",
    alias_captcha_required: "Aby utworzyć alias, rozwiąż captcha.",
    attach_public_key_title: "Dołączaj klucz publiczny do każdej wiadomości",
    attach_public_key_description:
      "Dodaje Twój klucz publiczny PGP jako plik .asc, gdy masz klucz dla adresu nadawcy. Zaplanowane wiadomości go nie zawierają.",
    obscure_subject_title: "Ukryj temat w zaszyfrowanej poczcie",
    obscure_subject_description:
      "Zastępuje widoczny temat trzema kropkami, gdy wiadomość jest zaszyfrowana, a prawdziwy temat przenosi w zaszyfrowanej części",
    info_obscure_subject_title: "Ukryj temat w zaszyfrowanej poczcie",
    info_obscure_subject_description:
      "Tematy zwykle podróżują niezaszyfrowane, więc może je odczytać każdy, przez kogo przechodzi wiadomość. Po włączeniu tej opcji zaszyfrowana wiadomość wychodzi z trzema kropkami zamiast tematu, a prawdziwy temat jest chroniony w zaszyfrowanej części. Odbiorcy, których program pocztowy obsługuje chronione nagłówki, zobaczą prawdziwy temat. Pozostali zobaczą trzy kropki na liście i znajdą temat na górze wiadomości, więc włącz to tylko wtedy, gdy akceptujesz ten kompromis.",
    browse_folder: "Wybierz folder",
    money_back_guarantee: "30-dniowa gwarancja zwrotu pieniędzy",
    plan_every_plan_includes:
      "Każdy plan obejmuje szyfrowanie end-to-end, przechowywanie z zerowym dostępem i aplikacje open source.",
    cancel_anytime: "Anuluj w dowolnym momencie",
    billed_annually: "rozliczane rocznie",
    save_annually_hint: "Oszczędź 20% przy planie rocznym",
    billing_checkout_cancelled:
      "Płatność anulowana. Nic nie zostało pobrane. Możesz spróbować ponownie w dowolnej chwili w Ustawieniach.",
    upgrade_resume_title: "Dokończ ulepszenie planu",
    upgrade_resume_description:
      "Zakup nie został opłacony. Dokończ go od miejsca, w którym przerwano.",
    referral_your_discount: "Twoja zniżka",
    referral_discount_active: "Aktywna",
    referral_discount_redeemed: "Wykorzystana",
    referral_discount_expired: "Wygasła",
    referral_discount_auto_apply:
      "Stosowana automatycznie przy płatności. Nie musisz jej wpisywać.",
    referral_discount_expires: "Wygasa {{ date }}",
    invite_storage_line: "Oboje otrzymacie {{ amount }} dodatkowego miejsca",
    invite_storage_note:
      "Załóż bezpłatne konto z tego linku. Miejsce trafi na oba konta, gdy zaczniesz korzystać ze swojego.",
    invite_discount_note:
      "Do tego {{ percent }}% zniżki, jeśli kiedyś przejdziesz na plan płatny.",
    invite_cta_create_account_storage: "Załóż bezpłatne konto",
    invite_friends: "Zaproś znajomych",
    invite_sidebar_earned: "zdobyto {{ amount }}",
    referral_storage_headline:
      "Zdobądź {{ amount }} miejsca za każdego znajomego, który dołączy",
    referral_storage_subhead:
      "Twój znajomy również otrzyma {{ amount }}. Miejsce pojawia się, gdy zacznie korzystać z konta, maksymalnie {{ max }}.",
    referral_storage_earned_badge: "zdobyto {{ amount }}",
    referral_active_referrals: "Aktywne",
    referral_share_button: "Udostępnij zaproszenie",
    referral_show_qr: "Pokaż kod QR",
    referral_hide_qr: "Ukryj kod QR",
    referral_qr_hint:
      "Skieruj aparat telefonu na ten kod, aby otworzyć zaproszenie.",
    referral_qr_alt: "Kod QR Twojego linku z zaproszeniem do Aster Mail",
    referral_share_title: "Dołącz do mnie w Aster Mail",
    referral_share_message:
      "Korzystam z Aster Mail, żeby mieć pocztę szyfrowaną end-to-end. Dołącz przez mój link, a oboje dostaniemy {{ amount }} dodatkowego miejsca.",
    referral_shared: "Zaproszenie udostępnione",
    referral_message_copied: "Skopiowano treść zaproszenia",
    referral_bonus_gauge_label: "Zdobyte miejsce",
    referral_bonus_max: "Maksymalnie: {{ value }}",
    referral_status_active: "Aktywne",
    referral_email_all_contacts_hint:
      "Wysyła jedną wiadomość do każdego kontaktu z książki adresowej.",
    referral_claim_title: "Masz zaproszenie?",
    referral_claim_description:
      "Wpisz kod z zaproszenia, a oboje otrzymacie {{ amount }} dodatkowego miejsca. Masz czas do {{ date }}, aby go dodać.",
    referral_claim_placeholder: "Kod zaproszenia",
    referral_claim_button: "Dodaj kod",
    referral_claim_success:
      "Zaproszenie dodane. Miejsce pojawi się, gdy pokorzystasz z Aster Mail przez kilka dni.",
    referral_claim_invalid: "Ten kod zaproszenia jest nieprawidłowy.",
    referral_commission_headline:
      "Zarabiaj {{ percent }}% z każdej płatności znajomych",
    referral_commission_subhead:
      "Udostępnij swój link. Gdy znajomy wykupi subskrypcję, otrzymujesz część każdej jego płatności, dopóki pozostaje subskrybentem.",
    referral_step_earn_commission:
      "Gdy wykupią subskrypcję, otrzymujesz {{ percent }}% z każdej ich płatności.",
    referral_share_message_plain:
      "Używam Aster Mail do poczty szyfrowanej end-to-end. Dołącz przez mój link.",
    referral_email_body_plain:
      "Cześć,\n\nkorzystam z Aster Mail od jakiegoś czasu i bardzo mi się podoba. Poczta jest przechowywana zaszyfrowana kluczami, które masz tylko Ty, więc osoby prowadzące usługę nie przeczytają Twojej skrzynki.\n\nJeśli chcesz spróbować, oto mój link z zaproszeniem:\n\n{{ referral_link }}\n\nPozdrawiam",
    referral_claim_window_closed:
      "Czas na dodanie kodu zaproszenia do tego konta minął.",
    referral_claim_already: "To konto ma już przypisane zaproszenie.",
    referral_claim_self: "Nie możesz użyć własnego kodu zaproszenia.",
    domain_purchase_not_released:
      "Zakup domen nie jest jeszcze dostępny. Pojawi się w jednej z przyszłych aktualizacji.",
    domain_step_ownership_title: "Potwierdź, że domena należy do Ciebie",
    domain_step_mx_title: "Odbieraj pocztę na swojej domenie",
    domain_step_spf_title: "Zezwól Aster na wysyłanie poczty w Twoim imieniu",
    domain_step_dkim_title: "Podpisuj wysyłaną pocztę",
    domain_step_dmarc_title: "Uniemożliw innym podszywanie się pod Ciebie",
    domain_step_tlsrpt_title: "Otrzymuj raporty o błędach szyfrowania",
    domain_health_ok_title: "{{domain}} działa",
    domain_connect_field_type: "Typ",
    domain_connect_host_blank: "Pozostaw puste lub wpisz @",
    domain_connect_at_hint:
      "@ oznacza samą domenę {{domain}}. Jeśli Twój dostawca DNS nie akceptuje @, zostaw to pole puste.",
    domain_connect_status_found: "Znaleziono",
    domain_connect_record_found: "Znaleziono rekord",
    domain_connect_moving_next: "Przechodzenie do następnego kroku",
    domain_connect_not_found_title: "Jeszcze nie znaleziono",
    domain_connect_not_found_body:
      "Zmiany DNS mogą pojawić się dopiero po kilku minutach. Sprawdź ponownie za chwilę.",
    domain_connect_progress: "Zweryfikowane rekordy: {{verified}} z {{total}}.",
    domain_connect_using_domain: "Aster użyje {{domain}}",
    domain_connect_howto_signin:
      "Zaloguj się tam, gdzie zarządzasz DNS swojej domeny. Zwykle jest to firma, w której kupiono domenę.",
    domain_connect_howto_open: "Otwórz ustawienia DNS i dodaj nowy rekord.",
    domain_connect_howto_fill:
      "Wybierz {{type}} jako typ rekordu, a następnie skopiuj nazwę hosta i wartość z góry do odpowiednich pól.",
    domain_connect_howto_fill_mx:
      "Wybierz MX jako typ rekordu, a następnie skopiuj nazwę hosta, priorytet i serwer poczty z góry do odpowiednich pól.",
    domain_connect_howto_save:
      "Zapisz rekord, a następnie kliknij Sprawdź teraz.",
    domain_connect_ownership_description:
      "Dodaj ten rekord TXT, aby Aster mógł potwierdzić, że domena należy do Ciebie. Pozostałe rekordy są sprawdzane po znalezieniu tego.",
    domain_connect_status_missing: "Jeszcze nie znaleziono",
    domain_connect_status_checking: "Sprawdzanie",
    domain_connect_status_waiting: "Jeszcze nie sprawdzono",
    domain_connect_how_to: "Jak go dodać",
    domain_connect_intro:
      "Użyj własnej domeny dla swoich adresów e-mail. Następnie dodasz kilka rekordów DNS, a Aster je sprawdzi.",
    domain_connect_no_domain: "Nie masz domeny?",
    domain_connect_buy_link: "Kup ją w Aster",
    domain_connect_title: "Połącz {{domain}}",
    domain_connect_done_title: "Domena {{domain}} jest połączona",
    domain_connect_done_body:
      "Twoja domena jest gotowa. Możesz teraz tworzyć adresy, które jej używają.",
    domain_connect_saved_note: "Wszystkie wymagane rekordy są na miejscu.",
    domain_connect_finish_later: "Dokończ później",
    domain_connect_check_now: "Sprawdź teraz",
    domain_health_ok_body:
      "Możesz wysyłać i odbierać pocztę w tej domenie, a Twoje wiadomości są podpisywane, więc trafiają do skrzynki odbiorczej.",
    domain_health_warning_title:
      "Poczta działa, ale wiadomości mogą trafiać do spamu",
    domain_health_warning_body:
      "Odbierasz pocztę w tej domenie. Wykonaj poniższe kroki, aby wysyłane wiadomości też były zaufane.",
    domain_health_critical_title: "Nie odbierasz poczty",
    domain_health_critical_body:
      "Poczta wysyłana na tę domenę nie dociera do Aster. Napraw punkt poniżej, a dostarczanie wróci w ciągu kilku minut.",
    domain_health_unknown_title: "Nie udało się odczytać Twojego DNS",
    domain_health_unknown_body:
      "Zwykle oznacza to, że rekordy zostały niedawno zmienione i jeszcze się nie rozpropagowały. Aster sprawdza je dalej.",
    domain_health_recheck: "Sprawdź teraz",
    domain_health_checking: "Sprawdzanie",
    domain_health_last_checked: "Ostatnie sprawdzenie o {{when}}",
    domain_health_auto_checking:
      "Automatyczne ponowne sprawdzanie co kilka sekund",
    domain_check_mx_label: "Odbieranie poczty",
    domain_check_spf_label: "Zezwolenie na wysyłanie",
    domain_check_dkim_label: "Podpisywanie wiadomości",
    domain_check_dmarc_label: "Ochrona przed podszywaniem",
    domain_check_mx_pass:
      "Poczta wysyłana na tę domenę trafia do Twojej skrzynki w Aster.",
    domain_check_spf_pass:
      "Inni dostawcy akceptują pocztę wysyłaną przez Aster w Twoim imieniu.",
    domain_check_dkim_pass:
      "Wysyłana poczta jest podpisana, więc nie jest traktowana jako sfałszowana.",
    domain_check_dmarc_pass:
      "Nikt inny nie może wysyłać poczty, podszywając się pod Twoją domenę.",
    domain_check_unknown:
      "Nie udało się jeszcze odczytać tego rekordu. Nadal sprawdzamy.",
    domain_check_generic_failure:
      "Ten rekord nie jest jeszcze poprawnie skonfigurowany. Dodaj poniższy rekord, aby to naprawić.",
    domain_reason_mx_missing:
      "Nikt nie może jeszcze do Ciebie napisać. Twoja domena nie ma trasy poczty, więc wiadomości wracają do nadawcy.",
    domain_reason_mx_points_elsewhere:
      "Poczta trafia do poprzedniego dostawcy, a nie do Aster. Usuń stare rekordy MX, aby wiadomości docierały do tej skrzynki.",
    domain_reason_mx_shared:
      "Część Twojej poczty może trafiać do {{detail}} zamiast do Aster, ponieważ ten rekord MX ma taki sam lub wyższy priorytet. Usuń go, aby cała poczta docierała do tej skrzynki.",
    domain_reason_spf_missing:
      "Wysyłana poczta może być odrzucana lub oznaczana jako spam, bo nic nie informuje innych dostawców, że Aster może wysyłać w Twoim imieniu.",
    domain_reason_spf_missing_include:
      "Twoja domena ma już rekord SPF, ale nie zawiera Aster. Dodaj Aster, bo inaczej wysyłana poczta może być odrzucana.",
    domain_reason_spf_duplicate_records:
      "Masz więcej niż jeden rekord SPF. Dostawcy ignorują je wszystkie, więc scal je w jeden rekord.",
    domain_reason_dkim_missing_or_stale:
      "Wysyłana poczta nie jest podpisana, więc wygląda na sfałszowaną. Dodaj rekord podpisu, aby była zaufana.",
    domain_hint_dkim_truncated:
      "Twój rekord DKIM jest ucięty, co zdarza się, gdy dostawca DNS ogranicza wartości do 255 znaków. Wklej całą wartość lub użyj krótszego klucza.",
    domain_hint_dkim_quoted:
      "Twój rekord DKIM zawiera cudzysłowy. Usuń je i wklej wartość w jednym wierszu.",
    domain_hint_dkim_other_key:
      "Twój rekord DKIM zawiera inny klucz. Zastąp jego wartość tą widoczną tutaj.",
    domain_reason_dmarc_missing:
      "Każdy może wysyłać pocztę, podszywając się pod Twoją domenę. Dodaj ten rekord, gdy dwa powyższe będą działać.",
    domain_fix_show_record: "Pokaż rekord do dodania",
    domain_fix_hide_record: "Ukryj rekord",
    domain_provider_detected: "Twoim DNS zarządza {{provider}}",
    domain_provider_open: "Otwórz {{provider}}",
    crypto_rate_notice:
      "Gdy wybierzesz walutę, blokujemy kurs wymiany i pokazujemy dokładną kwotę do wysłania. Kurs obowiązuje przez 60 minut we wszystkich sieciach. Nic nie zostanie pobrane, dopóki sam nie wyślesz płatności.",
    crypto_exchange_warning:
      "Płać z portfela, który kontrolujesz. Jeśli wyślesz środki z giełdy lub serwisu wymiany, płatność przyjdzie z adresu, który nie należy do Ciebie, a operator nie powiąże jej z Twoim zamówieniem. Dokończ płatność w czasie podanym na stronie płatności.",
    crypto_energy_toggle: "Zużycie energii przez te sieci",
    crypto_energy_btc:
      "Bitcoin: szacunkowo od 700 do 1400 kWh na transakcję. Źródło: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: szacunkowo od 0,01 do 0,05 kWh na transakcję, a sieci rozliczające się na nim, takie jak Base, zużywają jeszcze mniej. Źródło: Ethereum Foundation, powołując się na CCRI, 2026.",
    crypto_energy_l2:
      "Sieci, które grupują transakcje i rozliczają je razem w Ethereum, na przykład Base, zużywają wyraźnie mniej niż transakcja w głównej sieci Ethereum. Nie mamy źródła pierwotnego, za którym byśmy stali, aby podać jedną liczbę, więc jej nie publikujemy.",
    crypto_energy_xmr:
      "Monero: proof of work, wydobywane na procesorach ogólnego przeznaczenia. Nie znaleźliśmy aktualnej liczby, za którą byśmy stali, więc jej nie publikujemy.",
    crypto_energy_caveat:
      "To szacunki podmiotów zewnętrznych, a nie nasze pomiary, a wartości na transakcję bywają kwestionowane. Nie formułujemy żadnych deklaracji środowiskowych o metodach płatności.",
    crypto_native_rate_label: "Kurs wymiany",
    crypto_native_last_checked_label: "Ostatnie sprawdzenie",
    crypto_native_rate_value: "Zastosowany kurs: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Wybierz walutę, aby zablokować kurs wymiany. Płatność wysyłasz następnie samodzielnie ze swojego portfela.",
    feature_1000_emails: "1000 wiadomości",
    fam_kids_tab: "Dzieci",
    fam_kids_title: "Zarezerwowane adresy dla dzieci",
    fam_kids_subtitle:
      "Zarezerwuj teraz adres dla dziecka, a ono dokończy konfigurację później własnym hasłem.",
    fam_kids_seats_used: "Wykorzystano {{used}} z {{max}} miejsc w rodzinie",
    fam_kids_reserve_btn: "Zarezerwuj adres",
    fam_kids_seats_full:
      "Twoja grupa rodzinna jest pełna. Zwolnij miejsce, aby zarezerwować kolejny adres.",
    fam_kids_empty: "Nie ma jeszcze zarezerwowanych adresów.",
    fam_kids_username_label: "Adres",
    fam_kids_username_ph: "jego nazwa użytkownika",
    fam_kids_info_title: "Zarezerwowane adresy dla dzieci",
    fam_kids_info_desc:
      "Adres jest zarezerwowany dla Twojego dziecka i niedostępny dla innych. Później dziecko lub Ty dokończycie konfigurację, ustawiając prywatne hasło. Powstanie wtedy prawdziwe konto z zerowym dostępem, które automatycznie dołączy do rodziny.",
    fam_kids_nickname_label: "Pseudonim (opcjonalnie)",
    fam_kids_nickname_ph: "na przykład Jasiu",
    fam_kids_storage_label: "Miejsce dla tego adresu",
    fam_kids_checking: "Sprawdzanie dostępności...",
    fam_kids_available: "Dostępny",
    fam_kids_taken: "Już zajęty",
    fam_kids_reserved_taken: "Już zarezerwowany",
    fam_kids_invalid: "To nie jest prawidłowa nazwa użytkownika",
    fam_kids_consent_label:
      "Potwierdzam, że jestem rodzicem lub opiekunem prawnym tego dziecka i wyrażam zgodę na utworzenie dla niego konta.",
    fam_kids_consent_required: "Potwierdź zgodę rodzica, aby kontynuować.",
    fam_kids_link_hint:
      "Każdy, kto ma ten link, może skonfigurować adres. Udostępnij go tylko dziecku, a jeśli wycieknie, wygeneruj nowy.",
    fam_kids_create: "Zarezerwuj",
    fam_kids_creating: "Rezerwowanie...",
    fam_kids_cancel: "Anuluj",
    fam_kids_created: "Adres zarezerwowany, link skopiowany",
    fam_kids_address_reserved: "Adres zarezerwowany",
    fam_kids_create_failed:
      "Nie udało się zarezerwować tego adresu. Spróbuj ponownie.",
    fam_kids_copy_link: "Kopiuj link konfiguracji",
    fam_kids_link_copied: "Skopiowano link konfiguracji",
    fam_kids_regenerate: "Wygeneruj nowy link",
    fam_kids_regenerated: "Wygenerowano nowy link",
    fam_kids_setup_now: "Skonfiguruj teraz",
    fam_kids_release: "Zwolnij",
    fam_kids_released: "Rezerwacja zwolniona",
    fam_kids_release_confirm:
      "Zwolnić ten zarezerwowany adres? Znowu będzie dostępny dla wszystkich.",
    fam_kids_status_reserved: "Zarezerwowany",
    fam_kids_status_claimed: "Aktywny",
    fam_kids_claimed_active: "Konto skonfigurowane i dołączone do rodziny",
    fam_kids_load_failed: "Nie udało się wczytać rezerwacji. Spróbuj ponownie.",
    fam_kids_claim_setup_for: "Konfigurowanie {{address}}",
    fam_kids_claim_intro:
      "Wybierz hasło, aby dokończyć konfigurację tego adresu rodzinnego.",
    fam_kids_claim_invalid_title: "Ten link nie jest już ważny",
    fam_kids_claim_invalid_body:
      "Ten link wygasł, został już użyty albo wycofany. Poproś właściciela rodziny o nowy.",
    fam_kids_claim_signed_in_title: "Masz zalogowane inne konto",
    fam_kids_claim_signed_in_body:
      "Ten link tworzy nowe konto dziecka. Otwórz go w oknie prywatnym lub incognito albo skopiuj i użyj na urządzeniu dziecka.",
    fam_kids_release_modal_title: "Zwolnić ten adres?",
    fam_kids_release_modal_body:
      "Adres {{address}} znów będzie dostępny do rejestracji dla każdego. Tej operacji nie można cofnąć.",
    fam_kids_release_btn: "Zwolnij",
    fam_org_event_address_reserved: "Adres zarezerwowany",
    fam_org_event_reservation_released: "Rezerwacja zwolniona",
    fam_org_event_shared_mailbox_created: "Utworzono wspólną skrzynkę",
    fam_org_event_shared_mailbox_deleted: "Usunięto wspólną skrzynkę",
    fam_org_event_shared_mailbox_grant_added:
      "Przyznano dostęp do wspólnej skrzynki",
    fam_org_event_shared_mailbox_grant_revoked:
      "Cofnięto dostęp do wspólnej skrzynki",
    fam_org_event_shared_mailbox_rotated: "Wymieniono klucze wspólnej skrzynki",
    fam_org_event_consent_request_created: "Poproszono o zgodę",
    fam_org_event_consent_declined: "Odmówiono zgody",
    fam_org_event_consent_all_accepted: "Zgoda zakończona",
    fam_org_activity_address_reserved:
      "{{actor}} zarezerwował(a) adres dla dziecka",
    fam_org_activity_reservation_released:
      "{{actor}} zwolnił(a) zarezerwowany adres",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} utworzył(a) wspólną skrzynkę",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} usunął(-ęła) wspólną skrzynkę",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} przyznał(a) dostęp do wspólnej skrzynki",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} cofnął(-ęła) dostęp do wspólnej skrzynki",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} wymienił(a) klucze wspólnej skrzynki",
    fam_org_activity_group_member_added:
      "{{actor}} dodał(a) {{target}} do grupy",
    fam_org_activity_group_member_added_generic:
      "{{actor}} dodał(a) osobę do grupy",
    fam_org_activity_group_member_removed:
      "{{actor}} usunął(-ęła) {{target}} z grupy",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} usunął(-ęła) osobę z grupy",
    fam_org_activity_consent_request_created: "{{actor}} poprosił(a) o zgodę",
    fam_org_activity_consent_declined: "{{actor}} odrzucił(a) prośbę o zgodę",
    fam_org_activity_consent_all_accepted:
      "Wszyscy zaakceptowali prośbę o zgodę",
    color_theme_pink: "Różowy",
    color_theme_emerald: "Szmaragdowy",
    color_theme_black: "Czarny",
    sign_out_everywhere_success_one: "Wylogowano z {{count}} innej sesji",
    sign_out_everywhere_success_few: "Wylogowano z {{count}} innych sesji",
    sign_out_everywhere_success_many: "Wylogowano z {{count}} innych sesji",
    sign_out_everywhere_success_other: "Wylogowano z {{count}} innych sesji",
    deleted_emails_count_one: "Usunięto {{count}} wiadomość",
    deleted_emails_count_few: "Usunięto {{count}} wiadomości",
    deleted_emails_count_many: "Usunięto {{count}} wiadomości",
    deleted_emails_count_other: "Usunięto {{count}} wiadomości",
    external_account_count_one: "{{count}} konto zewnętrzne",
    external_account_count_few: "{{count}} konta zewnętrzne",
    external_account_count_many: "{{count}} kont zewnętrznych",
    external_account_count_other: "{{count}} konta zewnętrzne",
    email_count_one: "{{count}} wiadomość",
    email_count_few: "{{count}} wiadomości",
    email_count_many: "{{count}} wiadomości",
    email_count_other: "{{count}} wiadomości",
    allowed_senders_count_one: "{{count}} dozwolony nadawca",
    allowed_senders_count_few: "{{count}} dozwoleni nadawcy",
    allowed_senders_count_many: "{{count}} dozwolonych nadawców",
    allowed_senders_count_other: "{{count}} dozwoleni nadawcy",
    blocked_senders_count_one: "{{count}} zablokowany nadawca",
    blocked_senders_count_few: "{{count}} zablokowani nadawcy",
    blocked_senders_count_many: "{{count}} zablokowanych nadawców",
    blocked_senders_count_other: "{{count}} zablokowani nadawcy",
    plan_domains_count_one: "{{count}} domena",
    plan_domains_count_few: "{{count}} domeny",
    plan_domains_count_many: "{{count}} domen",
    plan_domains_count_other: "{{count}} domeny",
    forwarding_rules_count_one: "{{count}} reguła przekierowania",
    forwarding_rules_count_few: "{{count}} reguły przekierowania",
    forwarding_rules_count_many: "{{count}} reguł przekierowania",
    forwarding_rules_count_other: "{{count}} reguły przekierowania",
    export_complete_errors_one:
      "Nie udało się wyeksportować {{count}} wiadomości.",
    export_complete_errors_few:
      "Nie udało się wyeksportować {{count}} wiadomości.",
    export_complete_errors_many:
      "Nie udało się wyeksportować {{count}} wiadomości.",
    export_complete_errors_other:
      "Nie udało się wyeksportować {{count}} wiadomości.",
    export_complete_skipped_undecryptable_one:
      "Nie udało się odszyfrować {{count}} wiadomości i pominięto ją w tym archiwum.",
    export_complete_skipped_undecryptable_few:
      "Nie udało się odszyfrować {{count}} wiadomości i pominięto je w tym archiwum.",
    export_complete_skipped_undecryptable_many:
      "Nie udało się odszyfrować {{count}} wiadomości i pominięto je w tym archiwum.",
    export_complete_skipped_undecryptable_other:
      "Nie udało się odszyfrować {{count}} wiadomości i pominięto je w tym archiwum.",
    export_complete_skipped_attachments_one:
      "Nie udało się odszyfrować {{count}} załącznika i pominięto go w tym archiwum.",
    export_complete_changed_attachments_one:
      "{{count}} załącznik nie odpowiada plikom wysłanym z wiadomością, ale znajduje się w tym archiwum.",
    export_complete_skipped_attachments_few:
      "Nie udało się odszyfrować {{count}} załączników i pominięto je w tym archiwum.",
    export_complete_changed_attachments_few:
      "{{count}} załączniki nie odpowiadają plikom wysłanym z wiadomościami, ale znajdują się w tym archiwum.",
    export_complete_skipped_attachments_many:
      "Nie udało się odszyfrować {{count}} załączników i pominięto je w tym archiwum.",
    export_complete_changed_attachments_many:
      "{{count}} załączników nie odpowiada plikom wysłanym z wiadomościami, ale znajdują się w tym archiwum.",
    export_complete_skipped_attachments_other:
      "Nie udało się odszyfrować {{count}} załączników i pominięto je w tym archiwum.",
    export_complete_changed_attachments_other:
      "{{count}} załącznika nie odpowiada plikom wysłanym z wiadomościami, ale znajdują się w tym archiwum.",
    fam_consent_body_one:
      "Ta zmiana dotyczy całego planu rodzinnego. Aster wyśle prośbę o zgodę do {{count}} członka. Zmiana zacznie obowiązywać dopiero po akceptacji przez wszystkich członków.",
    fam_consent_body_few:
      "Ta zmiana dotyczy całego planu rodzinnego. Aster wyśle prośbę o zgodę do {{count}} członków. Zmiana zacznie obowiązywać dopiero po akceptacji przez wszystkich członków.",
    fam_consent_body_many:
      "Ta zmiana dotyczy całego planu rodzinnego. Aster wyśle prośbę o zgodę do {{count}} członków. Zmiana zacznie obowiązywać dopiero po akceptacji przez wszystkich członków.",
    fam_consent_body_other:
      "Ta zmiana dotyczy całego planu rodzinnego. Aster wyśle prośbę o zgodę do {{count}} członka. Zmiana zacznie obowiązywać dopiero po akceptacji przez wszystkich członków.",
    purge_confirm_message_one:
      "Spowoduje to trwałe usunięcie {{count}} zaimportowanej wiadomości z {{email}}. Tej operacji nie można cofnąć.",
    purge_confirm_message_few:
      "Spowoduje to trwałe usunięcie {{count}} zaimportowanych wiadomości z {{email}}. Tej operacji nie można cofnąć.",
    purge_confirm_message_many:
      "Spowoduje to trwałe usunięcie {{count}} zaimportowanych wiadomości z {{email}}. Tej operacji nie można cofnąć.",
    purge_confirm_message_other:
      "Spowoduje to trwałe usunięcie {{count}} zaimportowanych wiadomości z {{email}}. Tej operacji nie można cofnąć.",
    alias_export_summary_one: "{{count}} wpis w {{files}}.",
    alias_export_summary_few: "{{count}} wpisy w {{files}}.",
    alias_export_summary_many: "{{count}} wpisów w {{files}}.",
    alias_export_summary_other: "{{count}} wpisy w {{files}}.",
    app_lock_attempts_remaining_one: "Pozostała {{count}} próba",
    app_lock_attempts_remaining_few: "Pozostały {{count}} próby",
    app_lock_attempts_remaining_many: "Pozostało {{count}} prób",
    app_lock_attempts_remaining_other: "Pozostały {{count}} próby",
    vacation_reply_count_few: "Wysłano {{count}} odpowiedzi",
    vacation_reply_count_many: "Wysłano {{count}} odpowiedzi",
    vacation_reply_count: "Wysłano {{count}} odpowiedzi",
    vacation_n_replies_sent_one: "Wysłano {{count}} odpowiedź",
    vacation_n_replies_sent_few: "Wysłano {{count}} odpowiedzi",
    vacation_n_replies_sent_many: "Wysłano {{count}} odpowiedzi",
    vacation_n_replies_sent_other: "Wysłano {{count}} odpowiedzi",
    dev_databases_count_few: "{{count}} bazy danych",
    dev_databases_count_many: "{{count}} baz danych",
    dev_databases_count: "{{count}} bazy danych",
    fam_org_activity_events_one: "{{count}} zdarzenie",
    fam_org_activity_events_few: "{{count}} zdarzenia",
    fam_org_activity_events_many: "{{count}} zdarzeń",
    fam_org_activity_events_other: "{{count}} zdarzenia",
    family_activity_events_one: "{{count}} zdarzenie",
    family_activity_events_few: "{{count}} zdarzenia",
    family_activity_events_many: "{{count}} zdarzeń",
    family_activity_events_other: "{{count}} zdarzenia",
    fam_org_2fa_banner_one:
      "{{count}} członek nie włączył uwierzytelniania dwuskładnikowego",
    fam_org_2fa_banner_few:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    fam_org_2fa_banner_many:
      "{{count}} członków nie włączyło uwierzytelniania dwuskładnikowego",
    fam_org_2fa_banner_other:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    family_security_warning_2fa_one:
      "{{count}} członek nie włączył uwierzytelniania dwuskładnikowego",
    family_security_warning_2fa_few:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    family_security_warning_2fa_many:
      "{{count}} członków nie włączyło uwierzytelniania dwuskładnikowego",
    family_security_warning_2fa_other:
      "{{count}} członkowie nie włączyli uwierzytelniania dwuskładnikowego",
    fam_org_sec_session_count_one: "{{count}} aktywna sesja",
    fam_org_sec_session_count_few: "{{count}} aktywne sesje",
    fam_org_sec_session_count_many: "{{count}} aktywnych sesji",
    fam_org_sec_session_count_other: "{{count}} aktywne sesje",
    fam_org_stat_seats_available_one: "{{count}} dostępne miejsce",
    fam_org_stat_seats_available_few: "{{count}} dostępne miejsca",
    fam_org_stat_seats_available_many: "{{count}} dostępnych miejsc",
    fam_org_stat_seats_available_other: "{{count}} dostępne miejsca",
    fam_org_members_count_one:
      "Wykorzystano {{used}} z {{max}} miejsc, {{count}} dostępne miejsce",
    fam_org_members_count_few:
      "Wykorzystano {{used}} z {{max}} miejsc, {{count}} dostępne miejsca",
    fam_org_members_count_many:
      "Wykorzystano {{used}} z {{max}} miejsc, {{count}} dostępnych miejsc",
    fam_org_members_count_other:
      "Wykorzystano {{used}} z {{max}} miejsc, {{count}} dostępne miejsca",
    category_info_newsletters:
      "Aktualności i listy mailingowe, które subskrybujesz.",
    category_info_transactions:
      "Zamówienia, płatności i potwierdzenia ze sklepów i serwisów.",
    category_transactions: "Zakupy",
    gmail_app_password_notice:
      "Ten dostawca wymaga hasła do aplikacji. Zwykłe hasło do konta nie zadziała.",
    gmail_sync_intro:
      "Aster importuje całą Twoją pocztę, w tym wiadomości zarchiwizowane, wysłane i etykiety. Aby się połączyć, utwórz hasło do aplikacji i wklej je w Asterze.",
    gmail_sync_note_unavailable:
      "Jeśli nie widzisz haseł do aplikacji, włącz weryfikację dwuetapową i sprawdź ponownie. Hasła do aplikacji nie są dostępne dla kont, które używają wyłącznie kluczy bezpieczeństwa, kont objętych Programem ochrony zaawansowanej ani niektórych kont służbowych i szkolnych.",
    gmail_sync_setup_button: "Pokaż kroki",
    gmail_sync_step_2: "Utwórz hasło do aplikacji i skopiuj je.",
    gmail_sync_step_4:
      "Wpisz swój adres e-mail i wklej hasło do aplikacji w Asterze.",
    gmail_wizard_app_password_error_body:
      "Zwykłe hasło do konta tutaj nie zadziała. Włącz weryfikację dwuetapową, utwórz hasło do aplikacji, a następnie wklej je powyżej.",
    gmail_wizard_app_password_error_title: "To hasło nie zostało przyjęte",
    gmail_wizard_step_1_body:
      "Aby utworzyć hasło do aplikacji, konto musi mieć włączoną weryfikację dwuetapową. Jeśli jest już włączona, przejdź do następnego kroku.",
    gmail_wizard_step_1_title: "Włącz weryfikację dwuetapową",
    gmail_wizard_step_2_body:
      "Na stronie „Hasła do aplikacji” wpisz nazwę, na przykład Aster, i kliknij „Utwórz”. Skopiuj wyświetlone 16-znakowe hasło, bo pojawia się tylko raz.",
    gmail_wizard_step_3_body:
      "Ustawienia poczty decydują o tym, które wiadomości Aster może zaimportować. Na karcie „Etykiety” zaznacz „Pokaż w IMAP” dla „Wszystkie”, „Wysłane” i każdej swojej etykiety. Na karcie „Przekazywanie i POP/IMAP” ustaw limity rozmiaru folderów na „Nie ograniczaj” i kliknij „Zapisz zmiany”.",
    gmail_wizard_step_4_body:
      "Użyj adresu konta, dla którego utworzono hasło do aplikacji.",
    gmail_wizard_step_3_labels_action: "Otwórz ustawienia etykiet",
    gmail_wizard_step_3_imap_action: "Otwórz ustawienia IMAP",
    gmail_wizard_step_5_title: "Wklej hasło do aplikacji",
    gmail_wizard_step_5_body:
      "Wklej poniżej hasło do aplikacji, ze spacjami lub bez. Aster przechowuje je zaszyfrowane i używa go wyłącznie do synchronizacji tej skrzynki.",
    gmail_wizard_import_note:
      "Aster importuje całą Twoją pocztę, w tym wiadomości zarchiwizowane, wysłane i etykiety. Import dużych skrzynek może potrwać kilka dni, a w tym czasie możesz nadal korzystać z Astera.",
    last_sync_tooltip: "Kiedy to konto ostatnio się zsynchronizowało",
    not_synced_tooltip: "To konto jeszcze się nie zsynchronizowało.",
    protocol_desc_imap:
      "Pobiera nowe wiadomości i foldery. Zmiany nie są odzwierciedlane.",
    protocol_desc_pop3: "Pobiera nowe wiadomości tylko ze skrzynki odbiorczej.",
    protocol_tooltip_imap:
      "Aster pobiera nowe wiadomości i foldery z tego konta. Zmiany, takie jak usunięcia, nie są odzwierciedlane w żadną stronę.",
    protocol_tooltip_jmap:
      "JMAP to nowoczesny protokół synchronizacji, który obsługuje niewielu dostawców.",
    protocol_tooltip_pop3:
      "Aster pobiera nowe wiadomości tylko ze skrzynki odbiorczej tego konta. Zmiany, takie jak usunięcia, nie są odzwierciedlane w żadną stronę.",
    show_side_panel_description:
      "Trzymaj kontakty i inne narzędzia w panelu obok wiadomości.",
    sidebar_layout: "Układ paska bocznego",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Udostępnij link i zdobywaj nagrody",
    hint_other_mail_apps:
      "Używaj Aster Mail w aplikacjach takich jak Thunderbird i Apple Mail",
    sidebar_layout_description:
      "Przeciągaj elementy w dowolnej kolejności. Wyłącz te, których nie używasz.",
    sidebar_more_description:
      "Elementy w sekcji Więcej pozostają ukryte, dopóki jej nie otworzysz.",
    sidebar_moved: "{{name}}: przeniesiono na pozycję {{position}} z {{total}}",
    sidebar_drag_handle: "Przeciągnij, aby przenieść: {{name}}",
    category_muted_toast:
      "{{name}}: wyciszono. Nie będziesz otrzymywać powiadomień.",
    category_unmuted_toast:
      "{{name}}: wyłączono wyciszenie. Znowu będziesz otrzymywać powiadomienia.",
    reset_sidebar_layout: "Przywróć układ",
    sidebar_mail_section_description:
      "Skrzynka odbiorcza jest zawsze widoczna na pasku bocznym.",
    sidebar_show_all_folders: "Pokaż wszystkie foldery",
    sidebar_show_all_folders_description:
      "Pokazuje wszystkie foldery na pasku bocznym, a nie tylko pierwsze pięć.",
    sidebar_spam_unread_count:
      "Pokazuj liczbę nieprzeczytanych w folderze Spam",
    sidebar_spam_unread_count_description:
      "Pokazuje, ile wiadomości w folderze Spam jest nieprzeczytanych, aby prawdziwa poczta, która tam trafi, nie umknęła uwadze.",
    sidebar_label_unread_count:
      "Pokazuj liczbę nieprzeczytanych przy etykietach",
    sidebar_label_unread_count_description:
      "Pokazuje, ile rozmów z każdą etykietą jest nieprzeczytanych.",
    sidebar_move_section_up: "Przenieś {{name}} w górę",
    sidebar_move_section_down: "Przenieś {{name}} w dół",
    screener_tab: "Filtr nadawców",
    screener_title: "Filtr nadawców",
    screener_description:
      "Wstrzymuj wiadomości od osób, które jeszcze do Ciebie nie pisały, dopóki nie zdecydujesz.",
    screener_hold: "Wstrzymuj wiadomości od nowych nadawców",
    screener_hold_description:
      "Osoby, które już są w Twojej skrzynce, nadal do Ciebie docierają.",
    screener_scope: "Filtruj wiadomości wysłane na",
    screener_scope_description:
      "Aliasy z przypiętymi nadawcami są pomijane, bo przypięcie już decyduje, kto do nich dociera.",
    screener_scope_all: "Wszystkie adresy",
    screener_scope_some: "Tylko niektóre adresy",
    screener_scope_pinned:
      "Przypięci nadawcy już decydują, kto dociera do tego aliasu",
    screener_scope_none:
      "Wybierz co najmniej jeden adres albo filtruj wszystkie.",
    screener_undecided: "Jeśli nie zdecydujesz",
    screener_undecided_description:
      "Co dzieje się z wiadomościami od nadawców, o których nigdy nie zdecydujesz.",
    screener_undecided_keep: "Czekaj dalej",
    screener_undecided_30: "Usuń po 30 dniach",
    screener_undecided_90: "Usuń po 90 dniach",
    screener_notify: "Powiadamiaj o nowych nadawcach",
    screener_notify_description: "Otrzymuj powiadomienie, gdy czeka ktoś nowy.",
    screener_bypass_title: "Przepuszczaj bez pytania",
    screener_bypass_description: "Wiadomości od tych osób omijają filtr.",
    screener_bypass_contacts: "Osoby z Twoich kontaktów",
    screener_bypass_contacts_description:
      "Sprawdzane na Twoim urządzeniu. Twoje kontakty nigdy go nie opuszczają.",
    screener_bypass_sent_to: "Osoby, do których piszesz",
    screener_bypass_replies: "Odpowiedzi na wysłane przez Ciebie wiadomości",
    screener_bypass_allowlist: "Nadawcy z Twojej listy dozwolonych",
    screener_decisions_title: "Twoje decyzje",
    screener_decisions_description:
      "Zmień zdanie o każdym wpuszczonym lub zablokowanym nadawcy.",
    screener_decisions_search: "Szukaj nadawców...",
    screener_decisions_empty: "Nie podjęto jeszcze żadnej decyzji.",
    screener_decisions_no_match: "Żaden nadawca nie pasuje do wyszukiwania.",
    screener_decision_let_in: "Wpuszczony",
    screener_decision_block: "Zablokowany całkowicie",
    screener_decision_spam: "Do Spamu",
    screener_decision_label: "Decyzja dla {{email}}",
    screener_decisions_more: "Pokaż więcej",
    screener_decisions_failed: "Nie udało się wczytać Twoich decyzji.",
    screener_decision_changed: "Decyzja zaktualizowana",
    screener_footer:
      "Wpuszczeni nadawcy nadal przechodzą przez filtr spamu. Zablokowani pojawiają się też w zakładce Zablokowani.",
    screener_settings_failed: "Nie udało się wczytać ustawień filtra.",
  },
  mail: {
    move_to_to_field: "Przenieś do Do",
    move_to_cc_field: "Przenieś do DW",
    move_to_bcc_field: "Przenieś do UDW",
    recipient_options: "Opcje dla {email}",
    edit_recipient_address: "Edytuj adres odbiorcy",
    remove_recipient: "Usuń {email}",
    resize_reading_pane: "Zmień rozmiar panelu odczytu",
    image_size_prompt_title: "Zmniejszyć rozmiar obrazów w tej wiadomości?",
    image_size_prompt_description:
      "Mniejsze obrazy wysyłają się szybciej i mieszczą się w limitach rozmiaru innych dostawców poczty. Oryginalny rozmiar zachowuje wszystkie szczegóły.",
    image_size_reduce: "Zmniejsz rozmiar obrazów",
    image_size_original: "Zachowaj oryginalny rozmiar",
    link_menu_open: "Otwórz link",
    link_menu_copy: "Kopiuj link",
    image_viewer_title: "Obraz",
    image_menu_view: "Wyświetl obraz",
    image_menu_copy_link: "Kopiuj adres linku",
    image_menu_copy: "Kopiuj obraz",
    image_menu_save: "Zapisz obraz",
    image_copied: "Obraz skopiowany do schowka",
    image_copy_failed: "Nie udało się skopiować obrazu. Spróbuj ponownie.",
    image_save_failed: "Nie udało się zapisać obrazu. Spróbuj ponownie.",
    alias_view_sent: "Pokaż wysłane wiadomości",
    alias_direction_label: "Kierunek poczty",
    alias_direction_all: "Wszystkie",
    alias_direction_received: "Odebrane",
    alias_direction_sent: "Wysłane",
    alias_sent_indexing: "Starsze wysłane wiadomości są jeszcze indeksowane.",
    bulk_archive_title: "Zarchiwizować wiadomości: {{count}}?",
    bulk_archive_title_one: "Zarchiwizować 1 wiadomość?",
    bulk_archive_title_other: "Zarchiwizować wiadomości: {{count}}?",
    bulk_delete_title: "Trwale usunąć wiadomości: {{count}}?",
    bulk_delete_title_one: "Trwale usunąć 1 wiadomość?",
    bulk_delete_title_other: "Trwale usunąć wiadomości: {{count}}?",
    bulk_spam_title: "Zgłosić jako spam wiadomości: {{count}}?",
    bulk_spam_title_one: "Zgłosić 1 wiadomość jako spam?",
    bulk_spam_title_other: "Zgłosić jako spam wiadomości: {{count}}?",
    bulk_trash_title: "Przenieść do kosza wiadomości: {{count}}?",
    bulk_trash_title_one: "Przenieść 1 wiadomość do kosza?",
    bulk_trash_title_other: "Przenieść do kosza wiadomości: {{count}}?",
    sender_rule_confirm: "Utwórz regułę",
    sender_rule_name: "{{sender}} do {{category}}",
    sender_identity_rotated:
      "Tożsamość szyfrowania tego nadawcy zmieniła się od czasu ostatniej wymiany wiadomości. Jeśli tego nie oczekujesz, potwierdź to z tą osobą w inny sposób.",
    sender_identity_downgraded:
      "Wiadomości tego nadawcy nie mają już ochrony postkwantowej. Jeśli tego nie oczekujesz, potwierdź to z tą osobą w inny sposób.",
    accept_handshake_change: "Zaakceptuj zmianę",
    accept_handshake_change_failed:
      "Nie udało się zapisać zmiany. Aby spróbować ponownie, wybierz Zaakceptuj zmianę.",
    recipient_handshake_lowered:
      "{{email}} używa teraz starszej wersji szyfrowania. Dzieje się tak, gdy ta osoba doda aplikację, taką jak Aster Bridge. Twoje wiadomości nadal są szyfrowane end-to-end i zachowują ochronę postkwantową. Jeśli się tego nie spodziewasz, potwierdź to z tą osobą w inny sposób.",
    recipient_handshake_unsigned:
      "Aster nie może zweryfikować podpisu konta na kluczach {{email}}. Zanim wyślesz coś poufnego, potwierdź tożsamość tej osoby w inny sposób.",
    recipient_handshake_older_opening:
      "Wiadomość od {{email}} użyła starszej wersji szyfrowania. Dzieje się tak, gdy ta osoba wysyła z aplikacji, takiej jak Aster Bridge. Wiadomości między wami nadal są szyfrowane end-to-end i zachowują ochronę postkwantową. Jeśli się tego nie spodziewasz, potwierdź to z tą osobą w inny sposób.",
    recipient_lane_key_missing:
      "Aster nie może znaleźć aktualnego klucza odzyskiwania dla {{email}}, więc Twoje wiadomości do tej osoby nie zawierają kopii odzyskiwania. Pozostają zaszyfrowane end-to-end. Jeśli się tego nie spodziewasz, potwierdź to z tą osobą w inny sposób.",
    recipient_identity_downgraded:
      "Wiadomości do {{email}} nie mają już ochrony postkwantowej. Jeśli tego nie oczekujesz, potwierdź to z tą osobą w inny sposób.",
    sender_identity_unreadable:
      "Zapisanego klucza szyfrowania tego nadawcy nie można odczytać na tym urządzeniu, więc tej wiadomości nie można zweryfikować. Aby ponownie weryfikować wiadomości od tej osoby, potwierdź z nią klucz w inny sposób, a następnie wybierz Zaufaj nowemu kluczowi.",
    repeated_delivery:
      "Ta wiadomość dotarła więcej niż raz. Jeśli nie spodziewasz się drugiej kopii, potwierdź ją u nadawcy w inny sposób.",
    sender_identity_unverified:
      "Nie można zweryfikować, że ta wiadomość pochodzi od tego nadawcy. Jeśli się jej nie spodziewałeś, potwierdź ją z tą osobą w inny sposób.",
    sender_identity_mismatch:
      "Ta wiadomość została zaszyfrowana kluczem, który nie pasuje do klucza opublikowanego przez tego nadawcę. Nie ufaj jej, dopóki nie potwierdzisz klucza z tą osobą w inny sposób.",
    recipient_identity_changed:
      "Klucz szyfrowania dla {{email}} zmienił się. Jeśli tego nie oczekujesz, potwierdź zmianę z tą osobą w inny sposób, zanim wyślesz poufne informacje.",
    message_password_requirements:
      "Użyj co najmniej 12 znaków, w tym cyfry, symbolu lub wielkich i małych liter.",
    recipient_identity_unconfirmed:
      "To urządzenie nie potwierdziło jeszcze klucza szyfrowania dla {{email}}. Możesz go potwierdzić w dowolnym momencie.",
    recipient_identity_untrusted:
      "Klucz szyfrowania dla {{email}} zmienił się i nie można potwierdzić nowego klucza. Aby wysłać wiadomość na ten adres, potwierdź zmianę z tą osobą w inny sposób, a następnie wybierz Zaufaj nowemu kluczowi.",
    recipient_identity_retired:
      "Klucz szyfrowania oferowany dla {{email}} to starszy klucz, który został zastąpiony, więc nie można mu zaufać. Aby wysłać wiadomość na ten adres, potwierdź aktualny klucz w inny sposób.",
    sender_identity_retired:
      "Klucz szyfrowania tego nadawcy to starszy klucz, który został zastąpiony, więc nie można mu zaufać. Potwierdź aktualny klucz w inny sposób.",
    trust_new_key: "Zaufaj nowemu kluczowi",
    trust_new_key_failed:
      "Klucz szyfrowania zmienił się lub nie można go było sprawdzić, więc nie został uznany za zaufany. Aby przejrzeć bieżący klucz, spróbuj ponownie.",
    load_all_thread_messages: "Załaduj wszystkie wiadomości",
    move_to_category: "Przenieś do kategorii",
    menu_applies_to_selection: "Dotyczy {count} zaznaczonych",
    menu_applies_to_all: "Dotyczy wszystkich {count} wiadomości",
    menu_applies_to_all_one: "Dotyczy {count} wiadomości",
    moved_to_category: "Przeniesiono do kategorii",
    drop_to_move_here: "Upuść tutaj, aby przenieść",
    tab_new_count: "nowe",
    tab_unread_count: "{{count}} nieprzeczytanych",
    category_empty_primary_title: "Nic w Odebranych",
    category_empty_primary_desc:
      "Twoje osobiste wiadomości i rozmowy pojawią się tutaj.",
    category_empty_promotions_title: "Brak ofert",
    category_empty_promotions_desc:
      "Promocje, wyprzedaże i e-maile marketingowe pojawią się tutaj, z dala od reszty poczty.",
    category_empty_social_title: "Brak aktualności ze społeczności",
    category_empty_social_desc:
      "Wiadomości z sieci społecznościowych i społeczności pojawią się tutaj.",
    category_empty_updates_title: "Brak powiadomień",
    category_empty_updates_desc:
      "Rachunki, potwierdzenia i faktury pojawią się tutaj.",
    category_empty_forums_title: "Brak dyskusji",
    category_empty_forums_desc:
      "Wiadomości z list mailingowych i grup dyskusyjnych pojawią się tutaj.",
    category_empty_finance_title: "Brak wiadomości finansowych",
    category_empty_finance_desc:
      "Wyciągi, faktury i alerty z banków i instytucji finansowych pojawią się tutaj.",
    category_empty_travel_title: "Brak wiadomości o podróżach",
    category_empty_travel_desc:
      "Rezerwacje, plany podróży i potwierdzenia pojawią się tutaj.",
    category_empty_shopping_title: "Brak wiadomości zakupowych",
    category_empty_shopping_desc:
      "Potwierdzenia zamówień i aktualizacje wysyłki pojawią się tutaj.",
    category_empty_newsletters_title: "Brak newsletterów",
    category_empty_newsletters_desc:
      "Tutaj pojawiają się newslettery i listy mailingowe, które subskrybujesz.",
    category_empty_transactions_title: "Brak transakcji",
    category_empty_transactions_desc:
      "Tutaj pojawiają się zamówienia, płatności i potwierdzenia ze sklepów i serwisów.",
    filter_empty_title: "Żadna wiadomość nie pasuje do tego filtra",
    filter_empty_clear: "Wyczyść filtr",
    category_empty_custom_desc:
      "Wiadomości pasujące do reguł tej kategorii pojawią się tutaj.",
    block_sender_on_alias: "Blokuj nadawcę na aliasie",
    block_sender_on_alias_success: "{{sender}} zablokowany na {{alias}}",
    block_sender_on_alias_failed:
      "Nie udało się zablokować tego nadawcy. Spróbuj ponownie.",
    block_sender_on_alias_tooltip: "Zablokuj temu nadawcy dostęp do {{alias}}",
    encrypted_message_unavailable:
      "Nie udało się odszyfrować tej wiadomości. Nadawca mógł użyć nieaktualnego klucza.",
    pgp_password_protected_title: "Wiadomość chroniona hasłem",
    pgp_password_protected_description:
      "Nadawca zaszyfrował tę wiadomość hasłem. Wpisz hasło, które ci przekazał, aby ją odczytać.",
    pgp_password_placeholder: "Hasło",
    pgp_password_decrypt: "Odszyfruj",
    pgp_password_decrypting: "Odszyfrowywanie...",
    pgp_password_incorrect:
      "To hasło nie zadziałało. Sprawdź je u nadawcy i spróbuj ponownie.",
    inbox: "Skrzynka odbiorcza",
    sent: "Wysłane",
    drafts: "Szkice",
    starred: "Oznaczone gwiazdką",
    archive: "Archiwum",
    archive_action: "Archiwizuj",
    spam: "Spam",
    trash: "Kosz",
    scheduled: "Zaplanowane",
    snoozed: "Odłożone",
    all_mail: "Cała poczta",
    compose: "Napisz",
    primary: "Główne",
    social: "Społeczności",
    promotions: "Promocje",
    updates: "Aktualizacje",
    forums: "Fora",
    purchases: "Zakupy",
    all: "Wszystko",
    reply: "Odpowiedz",
    reply_all: "Odpowiedz wszystkim",
    react: "Zareaguj",
    you_reacted_with: "Zareagowałeś {{emoji}}",
    reaction_sent: "Reakcja wysłana",
    reacted_with: "{{name}} zareagował(a) {{emoji}}",
    forward: "Przekaż dalej",
    to: "Do",
    cc: "DW",
    bcc: "UDW",
    subject: "Temat",
    from: "Od",
    date: "Data",
    attachments: "Załączniki",
    translation_offer: "Ta wiadomość jest w języku {{language}}.",
    translation_translate: "Przetłumacz",
    translation_translate_to: "Przetłumacz na: {{language}}",
    translation_message_language: "Język wiadomości",
    translation_offer_download:
      "Ta wiadomość jest w języku {{language}}. Tłumaczenie pobierze pakiet językowy.",
    translation_translate_download: "Przetłumacz (pobieranie {{size}})",
    translation_in_progress: "Tłumaczenie na Twoim urządzeniu…",
    translation_translated_from:
      "Przetłumaczono z języka {{language}} na Twoim urządzeniu.",
    translation_limited_quality:
      "Jakość tłumaczenia dla tego języka może być niższa.",
    translation_show_original: "Pokaż oryginał",
    translation_show_translation: "Pokaż tłumaczenie",
    translation_showing_original: "Wyświetlanie oryginalnej wiadomości.",
    translation_unavailable: "Nie udało się przetłumaczyć tej wiadomości.",

    no_subject: "(Brak tematu)",
    no_messages: "Brak wiadomości",
    select_message_to_read: "Wybierz wiadomość do przeczytania",
    unread: "Nieprzeczytane",
    mark_as_read: "Oznacz jako przeczytane",
    mark_as_unread: "Oznacz jako nieprzeczytane",
    find_emails_from: "Znajdź e-maile od {{sender}}",
    move_to: "Przenieś do",
    label: "Etykieta",
    send: "Wyślij",
    discard: "Odrzuć",
    save_draft: "Zapisz szkic",
    back: "Wstecz",
    archiving: "Archiwizowanie...",
    mark_as_spam: "Oznacz jako spam",
    marking_as_spam: "Oznaczanie jako spam...",
    move_to_trash: "Przenieś do kosza",
    moving_to_trash: "Przenoszenie do kosza...",
    delete_permanently: "Usuń trwale",
    deleting_permanently: "Trwałe usuwanie...",
    sending_in: "Wysyłanie za",
    press_to_undo: "aby cofnąć",
    tap_undo_to_cancel: "Dotknij cofnij, aby anulować",
    cancel_sending: "Anuluj wysyłanie e-maila",
    send_immediately: "Wyślij e-mail natychmiast",
    new_message: "Nowa wiadomość",
    expand_compose: "Rozwiń okno redagowania",
    minimize_compose: "Minimalizuj okno redagowania",
    resize_compose: "Zmień rozmiar okna redagowania",
    resize_image: "Zmień rozmiar obrazu",
    image_options: "Opcje obrazu",
    image_size_small: "Mały",
    image_size_best_fit: "Dopasowany",
    image_size_actual: "Rozmiar oryginalny",
    image_edit_alt_text: "Edytuj tekst alternatywny",
    image_alt_text_label: "Tekst alternatywny",
    close_compose: "Zamknij okno redagowania",
    enter_fullscreen: "Wejdź w pełny ekran",
    exit_fullscreen: "Wyjdź z pełnego ekranu",
    draft: "Szkic",
    to_label: "Do",
    cc_label: "Cc",
    bcc_label: "Udw",
    encrypted: "Zaszyfrowane",
    snooze: "Odłóż",
    unsnooze: "Przywróć z odłożenia",
    pin: "Przypnij",
    pin_to_top: "Przypnij na górze",
    unpin: "Odepnij",
    mute: "Wycisz",
    print: "Drukuj",
    view_source: "Wyświetl źródło",
    show_plain_text: "Pokaż jako zwykły tekst",
    show_original: "Pokaż oryginał",
    share: "Udostępnij",
    removing_returns_to_sent:
      "Po usunięciu z folderu wiadomość wróci do Wysłanych.",
    move_to_folder: "Przenieś do folderu",
    apply_label: "Zastosuj etykietę",
    select: "Zaznacz",
    selected: "zaznaczono",
    mark_all_read: "Oznacz wszystkie jako przeczytane",
    empty_trash: "Opróżnij kosz",
    empty_spam: "Opróżnij spam",
    report_phishing: "Zgłoś phishing",
    not_spam: "Nie spam",
    not_spam_reports_domains:
      "Spowoduje to zgłoszenie do Aster domeny nadawcy, domen linków z wiadomości i skrótu (hash) adresu nadawcy.",
    pending_send_failed: "Nie udało się wysłać tej wiadomości.",
    pending_send_offline:
      "Oczekiwanie na połączenie. Ta wiadomość zostanie wysłana, gdy wrócisz do trybu online.",
    offline_saved_copy:
      "Jesteś offline. To jest kopia zapisana na tym urządzeniu.",
    send_failed_title: "Ta wiadomość nie została dostarczona.",
    send_failed_help: "Sprawdź adres, a następnie wyślij wiadomość ponownie.",
    spam_reasons_title: "Ta wiadomość została przeniesiona do spamu",
    spam_reason_content_analysis: "Treść tej wiadomości wygląda na spam",
    spam_reason_spf_fail: "Nadawca nie przeszedł weryfikacji SPF",
    spam_reason_dkim_fail: "Wiadomość nie przeszła weryfikacji podpisu DKIM",
    spam_reason_dmarc_fail:
      "Domena nadawcy nie przeszła uwierzytelniania DMARC",
    spam_reason_missing_headers:
      "W wiadomości brakuje standardowych nagłówków e-mail",
    spam_reason_reply_to_mismatch: "Adres odpowiedzi nie zgadza się z nadawcą",
    spam_reason_future_dated: "Wiadomość ma datę z przyszłości",
    spam_reason_phishing_url:
      "Zawiera link znajdujący się na liście blokowanych stron phishingowych",
    spam_reason_phishing_domain: "Prowadzi do domeny powiązanej z phishingiem",
    spam_reason_user_spam_learning:
      "Wcześniej zgłoszono spam z domeny tego nadawcy",
    spam_reason_global_domain_reputation: "Domena nadawcy ma złą reputację",
    spam_reason_auth_hard_fail: "Nie udało się uwierzytelnić nadawcy",
    spam_reason_sender_marked_spam:
      "Ten nadawca został oznaczony przez Ciebie jako spam",
    block_sender: "Zablokuj nadawcę",
    block_sender_spam_warning:
      "Nowe wiadomości od tego nadawcy będą trafiać do spamu. Możesz go później odblokować na liście zablokowanych.",
    block_sender_confirm_message:
      "Zablokować {{email}}? Nie będziesz już otrzymywać od nich e-maili.",
    unblock_sender: "Odblokuj nadawcę",
    unsubscribe: "Wypisz się",
    copy_code: "Kopiuj kod",
    copy_code_value: "Kopiuj kod {{code}}",
    code_card_title: "Twój kod",
    code_card_caption: "Aster znalazł ten kod na Twoim urządzeniu.",
    copy_subject: "Kopiuj temat",
    code_copied: "Skopiowano kod",
    subject_copied: "Skopiowano temat",
    unsubscribe_confirm_message: "Wypisać się z tej listy mailingowej?",
    max_composers_warning:
      "Jednocześnie możesz mieć otwarte maksymalnie trzy okna tworzenia wiadomości. Aby otworzyć nowe, zamknij jedno z nich. Wersje robocze są zapisane.",
    edit_draft: "Edytuj szkic",
    schedule: "Zaplanuj",
    scheduling: "Planowanie",
    saved: "Zapisano",
    write_message: "Napisz swoją wiadomość...",
    show_quoted_text: "Pokaż cytowany tekst",
    hide_quoted_text: "Ukryj cytowany tekst",
    remove_quoted_text: "Usuń cytowany tekst",
    edit_quoted_text: "Edytuj cytowany tekst",
    quoted_text_removed: "Cytowany tekst usunięty",
    restore_quoted_text: "Przywróć",
    quote_withheld:
      "Oryginalny tekst nie został dołączony, ponieważ pochodzi z zaszyfrowanej wiadomości.",
    reply_without_quote:
      "Oryginalny tekst nie został dołączony do tej odpowiedzi.",
    include_quoted_text: "Dołącz tekst",
    quote_withheld_with_attachments:
      "Oryginalny tekst i załączniki nie zostały dołączone, ponieważ pochodzą z zaszyfrowanej wiadomości. Załączniki: {{names}}",
    include_text_and_attachments: "Dołącz tekst i załączniki",
    quote_check_recipients:
      "Oryginalny tekst pochodzi z zaszyfrowanej wiadomości. Sprawdź odbiorców przed jego wysłaniem.",
    confirm_quote_recipients: "Potwierdź odbiorców",
    quote_choice_title: "Dołączyć oryginalny tekst?",
    quote_choice_body:
      "Ten tekst pochodzi z zaszyfrowanej wiadomości. Jeśli go dołączysz, przeczyta go każdy, do kogo go wyślesz.",
    quote_choice_body_with_attachments:
      "Ten tekst i te załączniki pochodzą z zaszyfrowanej wiadomości. Jeśli je dołączysz, przeczyta je każdy, do kogo je wyślesz. Załączniki: {{names}}",
    leave_out_quoted_text: "Pomiń",
    attach_encrypted_title: "Załączyć tę wiadomość?",
    attach_encrypted_body:
      "Ta wiadomość była zaszyfrowana w chwili odebrania. Załączona kopia jest odszyfrowana, więc przeczyta ją każdy, do kogo ją wyślesz.",
    attach_message_action: "Załącz",
    show_forwarded: "Pokaż przekazane",
    hide_forwarded: "Ukryj przekazane",
    delete_this_draft: "Usunąć ten szkic?",
    all_emails: "Wszystkie e-maile",
    unread_only: "Tylko nieprzeczytane",
    read_only: "Tylko przeczytane",
    with_attachments: "Z załącznikami",
    filter: "Filtruj",
    views: "Widoki",
    quick_actions: "Szybkie akcje",
    archive_all_read_emails: "Archiwizuj wszystkie przeczytane e-maile",
    delete_emails_older_than_30_days: "Usuń e-maile starsze niż 30 dni",
    sender_actions: "Akcje nadawcy",
    archive_all_from_sender: "Archiwizuj wszystkie od nadawcy...",
    delete_all_from_sender: "Usuń wszystkie od nadawcy...",
    move_all_from_sender: "Przenieś wszystkie od nadawcy do...",
    smart_actions: "Inteligentne akcje",
    snooze_similar_emails: "Odłóż podobne e-maile",
    bulk_unsubscribe: "Masowe wypisanie",
    archive_all_newsletters: "Archiwizuj wszystkie newslettery",
    scanning_for_newsletters: "Wyszukiwanie newsletterów...",
    archiving_newsletters: "Archiwizowanie newsletterów...",
    mark_all_read_confirm_title: "Oznaczyć wszystkie jako przeczytane?",
    mark_all_read_confirm_message:
      "Wszystkie nieprzeczytane wiadomości w skrzynce odbiorczej zostaną oznaczone jako przeczytane.",
    archive_all_read_confirm_title:
      "Zarchiwizować wszystkie przeczytane wiadomości?",
    archive_all_read_confirm_message:
      "Wszystkie przeczytane wiadomości w skrzynce odbiorczej zostaną zarchiwizowane. Możesz to cofnąć zaraz potem.",
    delete_old_confirm_title: "Usunąć wiadomości starsze niż 30 dni?",
    delete_old_confirm_message:
      "Wszystkie wiadomości starsze niż 30 dni zostaną przeniesione do kosza. Możesz to cofnąć zaraz potem.",
    delete_all: "Usuń wszystkie",
    archive_subtitle: "Archiwizuj e-maile, aby utrzymać porządek w skrzynce",
    trash_subtitle: "Usunięte e-maile pojawią się tutaj",
    compose_email: "Napisz e-mail",
    one_hour_option: "1 godzina",
    twenty_four_hours_option: "24 godziny",
    seven_days_option: "7 dni",
    thirty_days_option: "30 dni",
    search_messages: "Szukaj wiadomości...",
    search_by_sender: "Szukaj po nadawcy",
    filter_by_attachments: "Filtruj po załącznikach",
    filter_by_status: "Filtruj po statusie",
    search_by_recipient: "Szukaj po odbiorcy",
    search_in_subject: "Szukaj w temacie",
    searching: "Wyszukiwanie...",
    empty_trash_button: "Opróżnij kosz",
    empty_spam_button: "Opróżnij spam",
    archived_label: "Zarchiwizowane",
    write_reply: "Napisz odpowiedź...",
    trash_messages_confirmation:
      "Wybrane wiadomości zostaną przeniesione do Kosza i możesz je stamtąd przywrócić.",
    delete_messages_title: "Usuń wiadomości",
    delete_messages_confirmation:
      "Wybrane wiadomości zostaną trwale usunięte. Tej operacji nie można cofnąć.",
    confirm_bulk_action_scope_description_one:
      "Dotyczy to wiadomości w {{scope}}.",
    confirm_bulk_action_count_description_one: "Dotyczy to 1 wiadomości.",
    remove_from_folder: "Usuń z folderu",
    remove_label: "Usuń etykietę",
    confirm_bulk_action_title: "Potwierdź akcję zbiorczą",
    bulk_action_index_not_ready:
      "Ta karta jest nadal indeksowana. Spróbuj ponownie za chwilę.",
    bulk_action_index_building:
      "Ta karta jest wciąż indeksowana. Akcja rozpocznie się, gdy indeks będzie gotowy.",
    bulk_action_index_capped:
      "Ta karta zawiera zbyt wiele konwersacji, aby zaktualizować je naraz. Wybierz konwersacje i spróbuj ponownie.",
    archive_messages_confirmation: "Zarchiwizować zaznaczone wiadomości?",
    spam_email_sender_message:
      "Ta wiadomość zostanie przeniesiona do folderu Spam razem z innymi wiadomościami tego nadawcy w tym widoku. Nowe wiadomości od tego nadawcy również trafią do folderu Spam.",
    mark_spam_title: "Oznaczyć jako spam?",
    mark_spam_confirmation: "Oznaczyć zaznaczone wiadomości jako spam?",
    archive_email_title: "Zarchiwizować e-mail?",
    delete_email_confirmation:
      "Ta wiadomość zostanie trwale usunięta. Tej operacji nie można cofnąć.",
    empty_trash_confirmation:
      "Cała zawartość kosza zostanie trwale usunięta. Tej operacji nie można cofnąć.",
    empty_tag_subtitle: "E-maile oznaczone tą etykietą pojawią się tutaj",
    self_destructs_in: "Samozniszczenie za {{time}}",
    expires_in_time: "Wygasa za {{time}}",
    cancel_scheduled_confirmation:
      "Zaplanowana wiadomość zostanie anulowana, a jej treść usunięta. Aby zachować ją jako wersję roboczą, otwórz wiadomość i wybierz Edytuj.",
    shipping_label_created: "Etykieta utworzona",
    shipping_shipped: "Wysłano",
    shipping_in_transit: "W transporcie",
    shipping_out_for_delivery: "W doręczeniu",
    shipping_delivered: "Dostarczono",
    shipping_delivery_exception: "Wyjątek dostawy",
    shipping_status_unknown: "Status nieznany",
    bold: "Pogrubienie",
    italic: "Kursywa",
    underline: "Podkreślenie",
    strikethrough: "Przekreślenie",
    blockquote: "Cytat blokowy",
    horizontal_rule: "Linia pozioma",
    bullet_list: "Lista punktowana",
    numbered_list: "Lista numerowana",
    insert_link: "Wstaw link",
    insert_image: "Wstaw obraz",
    attach_file: "Załącz plik",
    text_alignment: "Wyrównanie tekstu",
    text_formatting: "Formatowanie tekstu",
    align_left: "Wyrównaj do lewej",
    align_center: "Wyrównaj do środka",
    align_right: "Wyrównaj do prawej",
    add_file: "Dodaj plik",
    drop_to_attach: "Upuść tutaj, aby załączyć",
    attaching_original_files: "Dołączanie oryginalnych plików",
    compose_total_size: "Rozmiar całkowity",
    display_text_placeholder: "Tekst wyświetlany",
    url_placeholder: "https://example.com",
    schedule_send: "Zaplanuj wysłanie",
    insert_template: "Wstaw szablon",
    insert_signature: "Wstaw podpis",
    no_signature: "Bez podpisu",
    self_destruct: "Samozniszczenie",
    self_destruct_after: "Samozniszczenie po",
    self_destruct_tooltip:
      "Ten e-mail zostanie trwale usunięty po upływie czasu",
    search_history: "Historia wyszukiwania",
    search_error: "Nie udało się ukończyć wyszukiwania. Spróbuj ponownie.",
    delete_draft_confirmation:
      "Ta wersja robocza i wszystkie niezapisane zmiany zostaną trwale usunięte.",
    plain_text_warning:
      "Przełączenie na zwykły tekst usuwa całe formatowanie z tej wersji roboczej i nie można go przywrócić. Inne wersje robocze pozostają bez zmian.",
    remove_formatting: "Usuń formatowanie",
    font_color: "Kolor czcionki",
    highlight_color: "Kolor podświetlenia",
    remove_highlight: "Usuń podświetlenie",
    write_message_placeholder: "Napisz wiadomość",
    enter_password_placeholder: "Wprowadź hasło...",
    folder: "Folder",
    empty_inbox_title: "Twoja skrzynka odbiorcza jest pusta",
    empty_inbox_subtitle: "Nowe wiadomości pojawią się tutaj",
    empty_all_title: "Nie ma tu jeszcze wiadomości",
    empty_all_subtitle:
      "Tu pojawia się wszystko z Twojego konta, oprócz spamu i kosza",
    empty_sent_title: "Brak wysłanych wiadomości",
    empty_sent_subtitle: "Wiadomości, które wyślesz, pojawią się tutaj",
    empty_drafts_title: "Brak szkiców",
    empty_drafts_subtitle: "Szkice, nad którymi pracujesz, pojawią się tutaj",
    empty_starred_title: "Brak wiadomości z gwiazdką",
    empty_starred_subtitle:
      "Oznacz ważne e-maile gwiazdką, aby szybko je znaleźć",
    empty_archive_title: "Nic nie zarchiwizowano",
    empty_spam_title: "Brak spamu",
    empty_spam_subtitle: "Tutaj pojawiają się wiadomości oznaczone jako spam",
    empty_trash_title: "Kosz jest pusty",
    empty_folder_title: "Ten folder jest pusty",
    empty_folder_subtitle: "Przenieś tutaj e-maile, aby je uporządkować",
    empty_tag_title: "Brak e-maili z tą etykietą",
    empty_folder_named_title: "Folder {{name}} jest pusty",
    empty_tag_named_title: "Brak e-maili z etykietą {{name}}",
    empty_alias_named_title: "Brak e-maili dla {{name}}",
    empty_default_subtitle: "Nie ma tu jeszcze nic do wyświetlenia",
    add_label: "Dodaj etykietę",
    later_today_snooze: "Później dzisiaj (4 godziny)",
    tomorrow_snooze: "Jutro (9:00)",
    this_weekend_snooze: "W ten weekend",
    next_week_snooze: "W przyszłym tygodniu",
    next_month_snooze: "W przyszłym miesiącu",
    pick_date_time: "Wybierz datę i czas",
    restore: "Przywróć",
    move_to_inbox: "Przenieś do skrzynki odbiorczej",
    report_spam: "Zgłoś spam",
    clear_selection: "Wyczyść zaznaczenie",
    archive_email_question: "Zarchiwizować e-mail?",
    move_to_trash_question: "Przenieść do kosza?",
    archive_email_message:
      "Ten e-mail zostanie przeniesiony do folderu Archiwum.",
    trash_email_message: "Ten e-mail zostanie przeniesiony do folderu Kosz.",
    toggle_filters: "Przełącz filtry",
    save_search: "Zapisz to wyszukiwanie",
    clear_search_data: "Wyczyść dane wyszukiwania",
    cancel_scheduled_email: "Anuluj zaplanowany e-mail",
    cancel_scheduled_emails: "Anuluj zaplanowane e-maile",
    cancel_scheduled_emails_body:
      "Zaplanowane wiadomości zostaną anulowane, a ich treść usunięta.",
    older_emails: "Starsze e-maile",
    email_content: "Treść e-maila",
    remove_attachment: "Usuń załącznik",
    keep_scheduled: "Zachowaj zaplanowany",
    cancelling: "Anulowanie...",
    cancel_email: "Anuluj e-mail",
    go_to_inbox: "Przejdź do skrzynki odbiorczej",
    go_to_sent: "Przejdź do wysłanych",
    go_to_drafts: "Przejdź do szkiców",
    go_to_starred: "Przejdź do oznaczonych gwiazdką",
    go_to_archive: "Przejdź do archiwum",
    go_to_trash: "Przejdź do kosza",
    go_to_spam: "Przejdź do spamu",
    go_to_scheduled: "Przejdź do zaplanowanych",
    go_to_all_mail: "Przejdź do wszystkich wiadomości",
    view_inbox: "Wyświetl skrzynkę odbiorczą",
    view_sent: "Wyświetl wysłane e-maile",
    view_drafts: "Wyświetl szkice e-maili",
    view_starred: "Wyświetl e-maile z gwiazdką",
    view_archived: "Wyświetl zarchiwizowane e-maile",
    view_deleted: "Wyświetl usunięte e-maile",
    view_spam: "Wyświetl spam",
    view_scheduled: "Wyświetl zaplanowane e-maile",
    view_all_mail: "Wyświetl wszystkie e-maile",
    start_new_message: "Zacznij pisać nową wiadomość",
    mark_all_unread_as_read:
      "Oznacz wszystkie nieprzeczytane e-maile jako przeczytane",
    move_read_to_archive: "Przenieś wszystkie przeczytane e-maile do archiwum",
    move_old_to_trash: "Przenieś stare e-maile do kosza",
    star_all_unread: "Oznacz gwiazdką wszystkie nieprzeczytane e-maile",
    add_star_unread: "Dodaj gwiazdkę do wszystkich nieprzeczytanych wiadomości",
    remove_all_stars: "Usuń wszystkie gwiazdki",
    unstar_all: "Usuń gwiazdkę ze wszystkich oznaczonych e-maili",
    permanently_delete_trash: "Trwale usuń wszystkie elementy z kosza",
    move_spam_to_trash: "Przenieś wszystkie spam e-maile do kosza",
    check_new_emails: "Sprawdź nowe e-maile",
    switch_to_light: "Przełącz na tryb jasny",
    switch_to_dark: "Przełącz na tryb ciemny",
    toggle_theme: "Przełącz między jasnym a ciemnym motywem",
    open_settings: "Otwórz ustawienia",
    configure_preferences: "Skonfiguruj preferencje",
    view_keyboard_shortcuts: "Wyświetl wszystkie skróty klawiszowe",
    log_out_label: "Wyloguj się",
    log_out_account: "Wyloguj się z konta",
    category_navigation: "Nawigacja",
    category_mail: "Poczta",
    category_view: "Widok",
    sort_relevance: "Trafność",
    sort_newest: "Najnowsze",
    sort_oldest: "Najstarsze",
    sort_sender: "Nazwa nadawcy",
    filter_today: "Dzisiaj",
    filter_yesterday: "Wczoraj",
    filter_this_week: "Ten tydzień",
    filter_last_week: "Ostatni tydzień",
    filter_this_month: "Ten miesiąc",
    filter_last_month: "Ostatni miesiąc",
    date_group_today: "Dzisiaj",
    date_group_yesterday: "Wczoraj",
    date_group_this_week: "Ten tydzień",
    date_group_last_week: "Zeszły tydzień",
    date_group_this_month: "Ten miesiąc",
    date_group_last_month: "Zeszły miesiąc",
    date_group_older: "Starsze",
    sender_group_unknown: "Nieznany nadawca",
    filter_has_attachment: "Ma załącznik",
    filter_unread: "Nieprzeczytane",
    filter_starred: "Z gwiazdką",
    filter_attachments: "Załączniki",
    mark_read_title: "Oznacz jako przeczytane",
    mark_unread_title: "Oznacz jako nieprzeczytane",
    star_title: "Gwiazdka",
    unstar_title: "Usuń gwiazdkę",
    has_attachments_search: "Ma załączniki",
    has_pdf_search: "Ma pliki PDF",
    unread_emails_search: "Nieprzeczytane e-maile",
    starred_emails_search: "E-maile z gwiazdką",
    in_sent_folder: "W folderze wysłanych",
    after_date_search: "Po dacie",
    search_exact_match: "Dokładne dopasowanie",
    from_today_search: "Z dzisiaj",
    exclude_sender: "Wyklucz nadawcę",
    please_enter_name: "Wprowadź nazwę",
    contact: "Kontakt",
    emails: "E-maile",
    recent_searches: "Ostatnie wyszukiwania",
    saved_searches: "Zapisane wyszukiwania",
    result_cache: "Pamięć podręczna wyników",
    query: "Zapytanie",
    enter_search_name: "Wprowadź nazwę dla tego wyszukiwania...",
    no_results_for: "Brak wyników dla “{{query}}”",
    try_search_operators: "Spróbuj zawęzić wyszukiwanie za pomocą operatorów",
    search_operators: "Operatory wyszukiwania",
    search_by_sender_subject_content: "Szukaj po nadawcy, temacie lub treści",
    has_attachments: "Ma załączniki",
    search_in: "Szukaj w",
    from_date: "Od daty",
    to_date: "Do daty",
    no_results_found: "Nie znaleziono wyników",
    search_filters_active:
      "Filtry są aktywne. Wyczyść je, aby zobaczyć więcej wyników.",
    clear_filters: "Wyczyść filtry",
    chip_date_range: "Od {{ from }} do {{ to }}",
    view_all_results: "Wyświetl wszystkie wyniki dla “{{query}}”",
    folders: "Foldery",
    showing_results: "Wyświetlanie {{shown}} z {{total}} wyników",
    indexing: "Indeksowanie",
    active_filters: "Aktywne filtry:",
    quick_filters: "Szybkie filtry:",
    larger_than_search: "Większe niż 5 MB",
    navigate: "Nawiguj",
    load_more_results: "Załaduj więcej wyników ({{remaining}} pozostało)",
    contacts: "Kontakty",
    scheduled_for: "Zaplanowane na",
    scheduled_send_failed_sending_disabled:
      "Ta zaplanowana wiadomość nie została wysłana, ponieważ wysyłanie jest wyłączone dla jej adresu nadawcy. Aby ją wysłać, włącz wysyłanie dla tego adresu w Ustawieniach i zaplanuj ją ponownie.",
    scheduled_send_failed:
      "Nie udało się wysłać tej wiadomości. Wybierz nową godzinę wysyłki, aby spróbować ponownie.",
    spam_email_message: "Ten e-mail zostanie przeniesiony do folderu Spam.",
    delete_permanently_question: "Usunąć trwale?",
    empty_spam_folder_question: "Opróżnić folder spam?",
    empty_spam_description:
      "Wszystkie {{count}} wiadomości w folderze spam zostaną trwale usunięte i tej operacji nie można cofnąć.",
    empty_spam_description_one:
      "Wiadomość w folderze spam zostanie trwale usunięta i tej operacji nie można cofnąć.",
    empty_trash_question: "Opróżnić kosz?",
    empty_trash_description:
      "Wszystkie {{count}} wiadomości w koszu zostaną trwale usunięte i tej operacji nie można cofnąć.",
    empty_trash_description_one:
      "Wiadomość w koszu zostanie trwale usunięta i tej operacji nie można cofnąć.",
    folder_not_found_title: "Nie udało się znaleźć tego folderu",
    folder_not_found_subtitle:
      "Ten folder mógł zostać usunięty lub nigdy nie istniał. Wybierz inny folder z paska bocznego.",
    tag_not_found_title: "Nie udało się znaleźć tej etykiety",
    tag_not_found_subtitle:
      "Ta etykieta mogła zostać usunięta lub nigdy nie istniała. Wybierz inną etykietę z paska bocznego.",
    folder_locked_title: "Ten folder jest zablokowany.",
    enter_password_to_access: 'Aby otworzyć "{{folder}}", wpisz hasło.',
    shortcut_next_email: "Następny e-mail",
    shortcut_previous_email: "Poprzedni e-mail",
    shortcut_open_email: "Otwórz e-mail",
    shortcut_close_back: "Zamknij / wróć do listy",
    shortcut_delete_trash: "Usuń / do kosza",
    shortcut_star_unstar: "Gwiazdka / usuń gwiazdkę",
    shortcut_compose_new: "Napisz nowy e-mail",
    shortcut_search: "Szukaj",
    shortcut_command_palette: "Paleta poleceń",
    shortcut_show_shortcuts: "Pokaż skróty",
    shortcut_section_writing: "Podczas pisania",
    shortcut_focus_to: "Przejdź do pola Do",
    shortcut_focus_from: "Przejdź do pola Od",
    shortcut_focus_subject: "Przejdź do tematu",
    shortcut_add_cc: "Dodaj odbiorców DW",
    shortcut_add_bcc: "Dodaj odbiorców UDW",
    shortcut_next_field: "Następne pole",
    shortcut_previous_field: "Poprzednie pole",
    shortcut_indent: "Zwiększ wcięcie",
    shortcut_outdent: "Zmniejsz wcięcie",
    shortcut_paste_plain: "Wklej jako zwykły tekst",
    shortcut_redo: "Ponów",
    important: "Ważne",
    sent_by_me: "Wysłane przeze mnie",
    most_recent: "Najnowsze",
    use_arrows_to_navigate:
      "Użyj strzałek powyżej, aby nawigować między stronami",
    end_of_results: "Koniec wyników",
    open_in_new_window: "Otwórz w nowym oknie",
    add_password: "Dodaj hasło",
    require_password_to_view: "Wymagaj hasła do wyświetlenia",
    pick_expiration: "Wybierz wygaśnięcie",
    set_expiration: "Ustaw wygaśnięcie",
    password_description:
      "Odbiorcy będą potrzebować tego hasła, aby wyświetlić wiadomość",
    no_password: "Brak hasła",
    replying_to: "Odpowiadanie do {{name}}",
    reply_sent_successfully: "Odpowiedź wysłana",
    successfully_unsubscribed: "Wypisano",
    unsubscribe_failed: "Nie udało się wypisać. Spróbuj ponownie później.",
    unsubscribe_on_website:
      "Wypisz się od tego nadawcy na jego stronie internetowej.",
    unsubscribe_not_confirmed:
      "Nadawca nie potwierdził. Wypisz się na jego stronie internetowej.",
    unsubscribe_use_email_link: "Użyj linku do wypisania się w wiadomości.",
    unsubscribe_some_need_website:
      "U niektórych nadawców musisz wypisać się na ich stronie internetowej.",
    open_page: "Otwórz stronę",
    stop_receiving_from: "Przestań otrzymywać e-maile od",
    send_email: "Wyślij e-mail",
    order_number: "Zamówienie #{{id}}",
    items: "Produkty",
    more_items_count: "+{{count}} więcej produktów",
    more_items_count_one: "+{{count}} produkt więcej",
    card_ending_in: "Karta kończąca się na {{last_four}}",
    purchase_extraction_privacy:
      "Wyodrębnione lokalnie z Twojego e-maila, a nic nie jest wysyłane na nasze serwery.",
    receipt_from: "Paragon od {{merchant}}",
    receipt_number: "Paragon nr {{id}}",
    receipt_review_looks_right: "Zgadza się",
    receipt_review_not_right: "Coś się nie zgadza?",
    receipt_review_title: "Popraw dane",
    receipt_review_hide: "Ukryj tę kartę",
    receipt_review_saved:
      "Zaktualizowano szczegóły paragonu. Kolejne paragony od tego nadawcy będą używać poprawionej nazwy.",
    receipt_review_thanks: "Dziękujemy za opinię",
    view_receipt: "Zobacz paragon",
    view_order: "Zobacz zamówienie",
    receipt_payment: "Płatność",
    order_from: "Zamówienie od {{merchant}}",
    package_from: "Paczka od {{carrier}}",
    order_details: "Szczegóły zamówienia",
    ordered_on: "Zamówiono {{date}}",
    merchant: "Sprzedawca",
    merchant_placeholder: "Nazwa sklepu lub firmy",
    add_subject_placeholder: "Dodaj temat",
    order_number_label: "Numer zamówienia",
    show_details: "Pokaż szczegóły",
    hide_details: "Ukryj szczegóły",
    tracking_number: "Numer przesyłki",
    delivered_on: "Dostarczono {{date}}",
    expected_by: "Spodziewana do {{date}}",
    shipped_on: "Wysłano {{date}}",
    shipment_update: "Aktualizacja przesyłki",
    track_package: "Śledź paczkę",
    external_content_blocked: "Treść zewnętrzna zablokowana ({{message}})",
    message_deleted: "Ta wiadomość została usunięta",
    unknown_recipient: "(nieznany odbiorca)",
    lines_count: "{{count}} linii",
    lines_count_one: "{{count}} linia",
    lines_count_few: "{{count}} linie",
    message_label: "wiadomość",
    messages_label: "wiadomości",
    star: "Gwiazdka",
    unstar: "Usuń gwiazdkę",
    mark_unread: "Oznacz jako nieprzeczytane",
    mark_read: "Oznacz jako przeczytane",
    verified_sender: "Zweryfikowana domena",
    verified_sender_desc:
      "Serwery Aster sprawdziły, że nadawca jest właścicielem domeny {{domain}}.",
    sender_warning_title: "Sprawdź adres nadawcy",
    sender_warning_address_in_name:
      "Nazwa nadawcy pokazuje {{claimed}}, ale ta wiadomość pochodzi z adresu {{address}}.",
    sender_warning_lookalike_name:
      "Nazwa nadawcy jest zapisana tak, aby wyglądała jak {{claimed}}, ale ta wiadomość pochodzi z adresu {{address}}.",
    sender_warning_brand_name:
      "Nazwa nadawcy wymienia {{claimed}}, ale ta wiadomość pochodzi z adresu {{address}}, który nie jest znanym adresem {{claimed}}.",
    sender_warning_home_brand_name:
      "Ta wiadomość nie pochodzi od Aster. Wysłano ją z adresu {{address}}. Aster nigdy nie prosi w wiadomości e-mail o hasło ani frazę odzyskiwania.",
    sender_warning_lookalike_domain:
      "Domena {{domain}} wygląda jak {{claimed}}, ale jest to inna domena.",
    sender_contact_notice:
      "Ten nadawca ma taką samą nazwę jak Twój kontakt {{name}}, ale używa innego adresu.",
    sender_reply_to_notice:
      "Odpowiedzi na tę wiadomość trafiają na adres {{address}}, który należy do innej domeny niż nadawca.",
    email_auth_unverified: "Niezweryfikowany",
    email_auth_unverified_desc:
      "Aster nie mógł potwierdzić, że domena {{domain}} wysłała tę wiadomość. Zanim otworzysz linki lub załączniki, sprawdź, czy znasz nadawcę.",
    email_auth_label: "Uwierzytelnienie nadawcy: {{verdict}}",
    email_auth_partial: "Niejednoznaczne kontrole",
    email_auth_partial_desc:
      "Niektóre kontrole dały nietypowe wyniki dla domeny {{domain}}. Warto zachować ostrożność przy linkach i załącznikach.",
    email_auth_failed: "Uwierzytelnianie nie powiodło się",
    email_auth_failed_desc:
      "Ta wiadomość nie przeszła kontroli potwierdzających, że wysłała ją domena {{domain}}. Może być sfałszowana.",
    email_auth_source: "Sprawdzone przez Aster po nadejściu wiadomości.",
    email_auth_details_label: "Uwierzytelnianie:",
    email_auth_status_pass: "Pozytywny",
    email_auth_status_fail: "Negatywny",
    email_auth_status_none: "Nieużywany",
    email_auth_status_missing: "Niesprawdzony",
    mailed_by_label: "Wysłane przez:",
    signed_by_label: "Podpisane przez:",
    reply_to_label: "Odpowiedz do:",
    authentication_section: "Uwierzytelnianie",
    reply_to_other_domain:
      "Odpowiedzi trafią do innej domeny niż domena nadawcy.",
    mailing_list_label: "Lista mailingowa:",
    list_unsubscribe_available: "Zawiera link do wypisania się",
    email_auth_summary_authenticated:
      "Kontrole potwierdziły, że {{domain}} wysłała tę wiadomość.",
    email_auth_summary_unverified:
      "Kontrole nie potwierdziły, że {{domain}} wysłała tę wiadomość.",
    email_auth_summary_unavailable:
      "Wyniki uwierzytelniania nie są dostępne dla tej wiadomości.",
    email_auth_spf_pass:
      "Serwer wysyłający może wysyłać pocztę w imieniu tej domeny.",
    email_auth_spf_fail:
      "Serwer wysyłający nie może wysyłać poczty w imieniu tej domeny.",
    email_auth_dkim_pass:
      "Podpis jest prawidłowy, więc wiadomość nie została zmieniona po podpisaniu.",
    email_auth_dkim_fail:
      "Podpis jest nieprawidłowy albo wiadomość została zmieniona po podpisaniu.",
    email_auth_dmarc_pass: "Wiadomość spełnia zasady domeny nadawcy.",
    email_auth_dmarc_fail:
      "Wiadomość nie spełnia zasad domeny nadawcy. Nadawca może nie być tym, za kogo się podaje.",
    email_auth_check_none: "Domena nadawcy nie używa tej kontroli.",
    email_auth_check_missing: "Nie zapisano wyniku tej kontroli.",
    email_auth_check_other: "Kontrola dała nietypowy wynik: {{value}}.",
    header_help_received:
      "Serwer, przez który przeszła ta wiadomość w drodze do Ciebie. Najwyższy jest najnowszy.",
    header_help_return_path:
      "Adres, na który trafiają zwroty. SPF sprawdza domenę tego adresu.",
    header_help_authentication_results:
      "Wyniki SPF, DKIM i DMARC zapisane przez serwer, który je sprawdził.",
    header_help_received_spf:
      "Wynik SPF: czy serwer wysyłający może wysyłać pocztę w imieniu domeny.",
    header_help_dkim_signature:
      "Podpis dodany przez domenę wysyłającą, dzięki któremu można wykryć zmiany w wiadomości.",
    header_help_arc:
      "Zachowuje pierwotne wyniki kontroli, gdy przekierowanie lub lista mailingowa przekazuje wiadomość dalej.",
    header_help_message_id:
      "Unikalny identyfikator nadany tej wiadomości przez nadawcę.",
    header_help_list_unsubscribe: "Jak wypisać się z tej listy mailingowej.",
    header_help_spam: "Werdykt i wynik filtra antyspamowego.",
    header_added_before_aster:
      "Dodano przed dotarciem do Aster - niezweryfikowane",
    headers_formatted: "Sformatowane",
    headers_raw: "Surowe",
    headers_view_label: "Widok nagłówków",
    copy_message_id: "Kopiuj ID wiadomości",
    hide_source: "Ukryj źródło",
    view_dark_mode: "Wyświetl w trybie ciemnym",
    exit_dark_mode: "Wyjdź z trybu ciemnego",
    view_all_dark_mode: "Wyświetl wszystko w trybie ciemnym",
    exit_all_dark_mode: "Wyjdź z trybu ciemnego dla wszystkich",
    sent_label: "Wysłane",
    scheduled_label: "Zaplanowane",
    trashed_label: "Usunięte",
    spam_label: "Spam",
    spam_tip_general: "Ta wiadomość znajduje się w folderze Spam.",
    spam_tip_moved:
      "Ta wiadomość została przeniesiona do folderu Spam po dostarczeniu.",
    spam_tip_sender:
      "Wiadomości od tego nadawcy trafiają do folderu Spam zgodnie z Twoim wyborem.",
    spam_tip_rule:
      "Jedna z Twoich reguł lub ustawień adresu przeniosła tę wiadomość do folderu Spam.",
    spam_tip_filter:
      "Filtr spamu oznaczył tę wiadomość jako prawdopodobny spam.",
    spam_tip_filter_unconfirmed:
      "Filtr spamu oznaczył tę wiadomość, a ponadto nie przeszła ona kontroli potwierdzających nadawcę.",
    spam_tip_caution:
      "Nie otwieraj linków ani załączników i nie udostępniaj danych osobowych, chyba że ufasz nadawcy.",
    attachment_chips_more: "+{{count}} więcej",
    page_of_total: "Strona {{current}} z {{total}}",
    page_jump_newest: "Najnowsze",
    page_jump_oldest: "Najstarsze",
    page_jump_go_to: "Przejdź do strony",
    page_jump_input: "Numer strony",
    page_jump_invalid: "Wprowadź stronę od 1 do {{total}}",
    total_pages_label: "{{count}} stron",
    total_pages_label_one: "{{count}} strona",
    total_pages_label_few: "{{count}} strony",
    loading_preview: "Ładowanie podglądu…",
    preview_failed:
      "Nie udało się wczytać podglądu. Aby go zobaczyć, otwórz wiadomość.",
    pdf_preview_failed:
      "Tego pliku PDF nie można tu wyświetlić. Aby go otworzyć, pobierz go.",
    pdf_password_title: "Ten plik PDF jest chroniony hasłem",
    pdf_password_description:
      "Aby wyświetlić ten plik PDF, wpisz jego hasło. Hasło pozostaje na tym urządzeniu.",
    pdf_password_label: "Hasło do pliku PDF",
    pdf_password_incorrect: "To hasło jest nieprawidłowe. Spróbuj ponownie.",
    pdf_password_submit: "Otwórz",
    pdf_password_protected: "Chroniony hasłem",
    move_n_conversations: "Przenieś {{ count }} konwersacji",
    move_n_conversations_one: "Przenieś {{count}} konwersację",
    move_n_conversations_other: "Przenieś {{count}} konwersacji",
    view_message: "Wyświetl wiadomość",
    open_full_view: "Otwórz w pełnym widoku",
    blocking: "Blokowanie...",
    block: "Zablokuj",
    unsubscribe_title: "Wypisz się",
    unsubscribe_from_sender_title: "Wypisać się z {{name}}?",
    unsubscribe_from_list_title: "Wypisać się z tej listy?",
    unsubscribe_one_click_body:
      "Aster Mail wyśle prośbę o wypisanie za Ciebie.",
    unsubscribe_mailto_body:
      "Aster Mail wyśle e-mail z prośbą o wypisanie za Ciebie.",
    unsubscribe_link_body:
      "Ten nadawca obsługuje wypisywanie na swojej stronie internetowej.",
    unsubscribe_senders_title: "Wypisać się od {{count}} nadawców?",
    unsubscribe_senders_title_one: "Wypisać się od {{count}} nadawcy?",
    unsubscribe_senders_title_few: "Wypisać się od {{count}} nadawców?",
    unsubscribe_senders_title_many: "Wypisać się od {{count}} nadawców?",
    unsubscribe_bulk_body:
      "Aster Mail wyśle prośbę o wypisanie do każdego nadawcy, który ją przyjmuje.",
    manual_unsubscribe_link: "Ręczny link do wypisania:",
    empty_snoozed_title: "Brak odłożonych wiadomości",
    empty_snoozed_subtitle:
      "Tutaj pojawiają się odłożone przez Ciebie wiadomości",
    empty_scheduled_title: "Nic nie zaplanowano",
    empty_scheduled_subtitle:
      "Tutaj pojawiają się e-maile zaplanowane do późniejszej wysyłki",
    empty_alias_title: "Brak poczty dla tego aliasu",
    empty_alias_subtitle:
      "Tutaj pojawia się poczta wysłana na ten alias lub z niego",
    list_loading: "Ładowanie",
    list_offline_waiting:
      "Jesteś offline. Poczta załaduje się po ponownym połączeniu.",
    list_load_failed_title: "Nie udało się wczytać poczty",
    all_on_page_selected: "Wybrano wszystkie {{count}} rozmów na tej stronie.",
    all_on_page_selected_one: "Wybrano {{count}} rozmowę na tej stronie.",
    all_on_page_selected_few:
      "Wybrano wszystkie {{count}} rozmowy na tej stronie.",
    select_all_in_folder: "Wybierz wszystkie {{count}} rozmów w {{folder}}",
    select_all_in_folder_one: "Wybierz {{count}} rozmowę w {{folder}}",
    select_all_in_folder_few:
      "Wybierz wszystkie {{count}} rozmowy w {{folder}}",
    select_all_in_folder_unknown: "Wybierz wszystkie rozmowy w {{folder}}",
    all_in_folder_selected_unknown: "Wybrano wszystkie rozmowy w {{folder}}.",
    all_in_folder_selected: "Wybrano wszystkie {{count}} rozmów.",
    all_in_folder_selected_one: "Wybrano {{count}} rozmowę.",
    all_in_folder_selected_few: "Wybrano wszystkie {{count}} rozmowy.",
    reply_subject_prefix: "Odp:",
    reply_from_mismatch_title: "Odpowiedzieć z innego adresu?",
    reply_from_mismatch_message:
      "Ta wiadomość została odebrana na {{ received }}, ale odpowiedź zostanie wysłana z {{ selected }}. Odpowiedź z innego adresu może ujawnić go nadawcy i zostać odrzucona.",
    reply_from_mismatch_use_received: "Użyj adresu odbioru",
    sending_disabled_badge: "Wysyłanie wyłączone",
    shake_feedback_prompt: "Coś nie działa? Daj nam znać.",
    shake_feedback_send: "Wyślij opinię",
    shake_feedback_dismiss: "Nie, dziękuję",
    reply_from_mismatch_banner:
      "Ta wiadomość dotarła na {{ received }}, ale odpowiedź zostanie wysłana z {{ selected }}.",
    reply_from_mismatch_banner_switch: "Wyślij z {{ received }}",
    reply_from_mismatch_send_anyway: "Wyślij mimo to",
    reply_from_unknown_title: "Sprawdź adres nadawcy",
    reply_from_unknown_message:
      "Aster nie może ustalić, który z Twoich adresów otrzymał tę wiadomość. Odpowiedź zostanie wysłana z adresu {{ selected }}. Aby wysłać z innego adresu, anuluj i najpierw go wybierz.",
    forward_subject_prefix: "PD:",
    forward_as_attachment: "Przekaż jako załącznik",
    forward_as_attachment_failed:
      "Nie udało się załączyć tej wiadomości. Spróbuj ponownie.",
    priority: "Priorytet",
    priority_high: "Wysoki",
    priority_normal: "Normalny",
    priority_low: "Niski",
    high_priority: "Wysoki priorytet",
    low_priority: "Niski priorytet",
    edit_subject: "Edytuj temat",
    reset_subject: "Resetuj temat",
    field_not_editable: "Nie możesz edytować tego pola",
    reply_quote_header: "Dnia {{ date }} {{ name }} napisał(-a):",
    download_file_named: "Pobierz {{ filename }}",
    to_recipients_prefix: "do {{ recipients }}",
    received_on_prefix: "odebrano na {{ address }}",
    received_via_alias: "dostarczono na alias {{ address }}",
    alias_sender_leaked_title: "Ten adres mógł wyciec lub zostać sprzedany",
    alias_sender_unexpected:
      "{{ domain }} nie należy do witryn zapisanych dla {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} pisze na Twój alias-duch {{ address }}, ale w tej rozmowie nic nie wysłano z Twojej strony.",
    alias_sender_disable: "Wyłącz ten adres",
    alias_sender_approve: "Ten nadawca jest w porządku",
    exact_sent: "Wysłano: {{ date }}",
    exact_received: "Odebrano: {{ date }}",
    forwarded_via: "przez {{ address }}",
    forwarded_by_label: "Przekazane przez",
    new_reaction: "Nowa reakcja",
    load_external_content: "Załaduj zewnętrzną zawartość",
    external_content_hidden: "Zawartość zewnętrzna jest ukryta",
    show_external_content: "Pokaż zawartość",
    trackers_blocked_count: "Zablokowane elementy śledzące: {{count}}",
    trackers_stay_blocked:
      "Elementy śledzące pozostają zablokowane po wyświetleniu zawartości.",
    always_load_images_from: "Zawsze ładuj obrazy z {{domain}}",
    image_loading_settings: "Ustawienia obrazów",
    image: "obraz",
    images: "obrazy",
    tracker: "tracker",
    trackers: "trackery",
    font: "czcionka",
    fonts: "czcionki",
    stylesheet: "arkusz stylów",
    trash_auto_delete_notice:
      "Wiadomości są usuwane {{ days }} dni po przeniesieniu do Kosza.",
    spam_auto_delete_notice:
      "Wiadomości w folderze Spam są usuwane po {{ days }} dniach.",
    trash_auto_delete_notice_family:
      "Wiadomości są usuwane {{ days }} dni po przeniesieniu do Kosza, zgodnie z ustawieniem administratora rodziny.",
    spam_auto_delete_notice_family:
      "Wiadomości w folderze Spam są usuwane po {{ days }} dniach, zgodnie z ustawieniem administratora rodziny.",
    insert_link_title: "Wstaw link",
    add_link_to_selection: 'Dodaj link do "{{text}}"',
    url_label: "URL",
    link_text_optional: "Tekst linku (opcjonalnie)",
    advanced_search: "Zaawansowane",
    search_scope_label: "Szukaj",
    search_scope_all: "Cała poczta",
    search_from_placeholder: "imie@przyklad.com",
    search_to_placeholder: "imie@przyklad.com",
    search_subject_placeholder: "Słowa w temacie",
    search_has_words_placeholder: "Słowa w dowolnym miejscu wiadomości",
    search_does_not_have_placeholder: "Słowa do wykluczenia",
    search_has_words: "Zawiera słowa",
    search_section_message: "Wiadomość",
    search_section_filters: "Filtry",
    search_does_not_have: "Nie zawiera",
    search_size_label: "Rozmiar",
    search_size_op: "Operator rozmiaru",
    search_size_unit: "Jednostka rozmiaru",
    search_size_greater: "większy niż",
    search_size_less: "mniejszy niż",
    search_date_within: "Data w ciągu",
    search_within_any: "Dowolnego czasu",
    search_within_1_day: "1 dnia",
    search_within_3_days: "3 dni",
    search_within_1_week: "1 tygodnia",
    search_within_2_weeks: "2 tygodni",
    search_within_1_month: "1 miesiąca",
    search_within_3_months: "3 miesięcy",
    search_within_6_months: "6 miesięcy",
    search_within_1_year: "1 roku",
    search_message_content: "Szukaj w treści wiadomości",
    create_filter: "Utwórz filtr",
    search_placeholder_hint: "Szukaj w poczcie, kontaktach i folderach",
    try_adjusting_filters: "Spróbuj dostosować filtry lub wyszukaj coś innego",
    no_emails_match_query: 'Brak wiadomości pasujących do "{{query}}"',
    showing_results_for: 'Wyniki dla "{{corrected}}"',
    search_instead_for: 'Zamiast tego szukaj "{{original}}"',
    more_folders_count: "+{{count}} więcej folderów",
    folder_item_count: "{{count}} elementów",
    folder_item_count_singular: "{{count}} element",
    indexing_messages: "Indeksowanie wiadomości...",
    message_download_status: "Stan pobierania wiadomości: {{done}} z {{total}}",
    message_download_count: "Pobrane wiadomości: {{done}}",
    estimated_time_remaining: "Szacowany pozostały czas: {{duration}}",
    download_paused: "Pobieranie wstrzymane",
    pause_download_action: "Wstrzymaj",
    resume_download_action: "Wznów",
    search_index_title: "Indeksowanie poczty",
    search_index_paused_title: "Indeksowanie wstrzymane",
    search_index_progress: "Zaindeksowano {{done}} z {{total}}",
    search_index_progress_unknown: "Zaindeksowano: {{done}}",
    search_index_why:
      "Twoja poczta jest szyfrowana end-to-end, więc tylko Twoje urządzenie może ją przeszukiwać. Aster pobiera listę wiadomości i odszyfrowuje nadawcę, temat i datę do prywatnego indeksu przechowywanego w tej przeglądarce. Indeks jest tworzony raz dla każdej przeglądarki lub urządzenia, na którym się logujesz, a potem aktualizowany w tle, gdy poczta przychodzi, zmienia się lub jest usuwana. Wyniki pojawiają się w trakcie, a indeksowanie możesz wstrzymać w dowolnej chwili.",
    search_index_why_content:
      "Wyszukiwanie w treści jest włączone, więc indeksowany jest też tekst wiadomości. Trwa to dłużej i zajmuje więcej miejsca na tym urządzeniu.",
    search_index_resume: "Wznów",
    search_searching_title: "Przeszukiwanie poczty",
    search_index_preparing: "Przygotowywanie prywatnego indeksu",
    search_index_eta_under_minute: "Zostało mniej niż minutę",
    search_index_eta_minutes: "Zostało około {{value}} minut",
    search_index_eta_minutes_one: "Została około {{value}} minuta",
    search_index_eta_minutes_few: "Zostały około {{value}} minuty",
    search_index_eta_hours: "Zostało około {{value}} godzin",
    search_index_eta_hours_one: "Została około {{value}} godzina",
    search_index_eta_hours_few: "Zostały około {{value}} godziny",
    search_index_live_hint: "Dopasowania pojawiają się od razu po znalezieniu.",
    search_searching_more: "Przeszukiwanie kolejnych wiadomości",
    search_index_why_label: "Dlaczego wyszukiwanie wymaga indeksu",
    searching_message_content: "Szukaj w treści wiadomości",
    search_taking_too_long: "Wyszukiwanie trwa zbyt długo",
    search_refine_terms:
      "Spróbuj zawęzić wyszukiwanie, używając bardziej szczegółowych słów.",
    refine_your_search_action: "Zawęź wyszukiwanie",
    turn_off_indexing_action: "Wyłącz indeksowanie",
    search_message_content_help: "O wyszukiwaniu w treści wiadomości",
    search_message_content_help_body:
      "Twoje wiadomości są szyfrowane end-to-end, dlatego muszą zostać pobrane i zaindeksowane na tym urządzeniu, zanim będzie można przeszukać ich tekst. Może to zużyć znaczną ilość miejsca. Indeks nigdy nie opuszcza tego urządzenia i jest usuwany po wylogowaniu.",
    op_search_by_sender: "Szukaj według nadawcy",
    op_search_by_recipient: "Szukaj według odbiorcy",
    op_search_in_subject: "Szukaj w temacie",
    op_has_attachments: "Ma załączniki",
    op_has_pdf: "Ma załączniki PDF",
    op_has_image: "Ma załączniki graficzne",
    op_has_document: "Ma załączniki dokumentów",
    op_has_spreadsheet: "Ma załączniki arkuszy kalkulacyjnych",
    op_has_video: "Ma załączniki wideo",
    op_has_audio: "Ma załączniki audio",
    op_has_archive: "Ma załączniki archiwów",
    op_unread_emails: "Nieprzeczytane wiadomości",
    op_starred_emails: "Wiadomości z gwiazdką",
    op_read_emails: "Przeczytane wiadomości",
    op_in_inbox: "W skrzynce odbiorczej",
    op_in_sent: "W folderze Wysłane",
    op_in_trash: "W koszu",
    op_in_drafts: "W wersjach roboczych",
    chip_any_time: "Dowolny czas",
    chip_last_7_days: "Ostatnie 7 dni",
    chip_last_30_days: "Ostatnie 30 dni",
    chip_last_6_months: "Ostatnie 6 miesięcy",
    chip_last_year: "Ostatni rok",
    chip_older_than_year: "Starsze niż rok",
    chip_custom_range: "Własny zakres",
    chip_has_attachment: "Ma załącznik",
    chip_attachment_image: "Obraz",
    chip_attachment_document: "Dokument",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Wideo",
    chip_is_unread: "Nieprzeczytane",
    chip_name_or_email: "Nazwa lub e-mail",
    chip_no_people: "Brak pasujących osób",
    chip_advanced_search: "Wyszukiwanie zaawansowane",
    chip_everywhere: "Wszędzie",
    chip_everywhere_hint: "Łącznie ze Spamem i Koszem",
    spam_trash_hidden_notice:
      "Niektóre wiadomości w Spamie i Koszu odpowiadają Twojemu zapytaniu.",
    search_index_partial:
      "Twoja poczta nie jest jeszcze w pełni zindeksowana na tym urządzeniu, więc w tych wynikach może brakować niektórych wiadomości.",
    search_index_incomplete:
      "Nie udało się odczytać części indeksu wyszukiwania na tym urządzeniu, więc w tych wynikach może brakować niektórych wiadomości.",
    view_spam_trash_messages: "Zobacz wiadomości",
    search_scope_anywhere: "Poczta, spam i kosz",
    op_in_anywhere: "Wszędzie, w tym spam i kosz",
    op_before_date: "Przed datą (RRRR-MM-DD)",
    op_after_date: "Po dacie (RRRR-MM-DD)",
    op_from_today: "Od dzisiaj",
    op_from_yesterday: "Od wczoraj",
    op_from_this_week: "Z tego tygodnia",
    op_from_last_week: "Z zeszłego tygodnia",
    op_from_this_month: "Z tego miesiąca",
    op_from_last_month: "Z zeszłego miesiąca",
    op_larger_than: "Większy niż (np. 5mb)",
    op_smaller_than: "Mniejszy niż (np. 1mb)",
    op_size_range: "Zakres rozmiaru (np. 1mb-10mb)",
    op_search_filename: "Szukaj nazwy pliku załącznika",
    op_search_by_label: "Szukaj według etykiety",
    op_search_by_folder: "Szukaj według folderu",
    op_search_by_message_id: "Szukaj według ID wiadomości",
    op_exclude_sender: "Wyklucz nadawcę",
    op_without_attachments: "Bez załączników",
    keep_subscription: "Zachowaj subskrypcję",
    open_unsubscribe_page: "Otwórz stronę wypisania",
    tracking_protection: "Ochrona przed śledzeniem",
    spy_pixels_blocked: "Piksele szpiegowskie zablokowane",
    links_cleaned: "Linki wyczyszczone",
    email_is_clean: "W tej wiadomości nie wykryto elementów śledzących.",
    param_removed_from_n_links: "Usunięto {{param}} z {{count}} link(ów)",
    n_blocked: "{{count}} zablokowanych",
    official_sender: "Oficjalny adres Aster",
    official_sender_desc:
      "Ta wiadomość pochodzi z oficjalnego adresu Aster. Aster nigdy nie poprosi Cię e-mailem o hasło ani frazę odzyskiwania.",
    system_sender_no_replies:
      "Ten adres wysyła wiadomości automatyczne i nie może odbierać odpowiedzi.",
    message_details: "Szczegóły wiadomości",
    message_headers: "Nagłówki wiadomości",
    message_id_label: "ID wiadomości:",
    size_label: "Rozmiar:",
    encryption_label: "Szyfrowanie:",
    format_label: "Format:",
    format_html: "HTML",
    format_plain_text: "Zwykły tekst",
    format_html_and_plain_text: "HTML i zwykły tekst",
    location_label: "Lokalizacja:",
    zero_access_encrypted: "Zaszyfrowane end-to-end",
    download_headers: "Pobierz",
    copy_headers: "Kopiuj",
    headers_copied: "Nagłówki skopiowane",
    no_raw_headers: "Surowe nagłówki nie są dostępne dla tej wiadomości.",
    show_headers: "Pokaż pełne nagłówki",
    hide_headers: "Ukryj nagłówki",
    show_trimmed_content: "Pokaż skróconą zawartość",
    bounced: "Odrzucona",
    delivered: "Dostarczona",
    n_messages: "{{ count }} wiadomości",
    attachment_singular: "Załącznik",
    load_attachments: "Załaduj załączniki",
    forwarded_count: "Przekazano {{ count }}",
    forwarded_count_k: "Przekazano {{ count }}k",
    last_forwarded: "Ostatnio: {{ date }}",
    notification_new_email: "Nowa wiadomość od {{ sender }}",
    notification_reply: "{{ sender }} odpowiedział(-a)",
    notification_mention: "{{ sender }} wspomniał(-a) o Tobie",
    filter_not_prefix: "Nie ",
    filter_from: "Od: {{ value }}",
    filter_to: "Do: {{ value }}",
    filter_contact: "Kontakt: {{ value }}",
    filter_subject: "Temat: {{ value }}",
    filter_no_attachments: "Bez załączników",
    filter_has_type: "Ma {{ type }}",
    filter_no_type: "Brak {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Obraz",
    filter_type_document: "Dokument",
    filter_type_spreadsheet: "Arkusz kalkulacyjny",
    filter_type_video: "Wideo",
    filter_type_audio: "Dźwięk",
    filter_type_archive: "Archiwum",
    filter_read: "Przeczytane",
    filter_not_starred: "Bez gwiazdki",
    filter_in: "W: {{ value }}",
    filter_before: "Przed: {{ value }}",
    filter_after: "Po: {{ value }}",
    filter_date: "Data: {{ value }}",
    filter_label: "Etykieta: {{ value }}",
    filter_folder: "Folder: {{ value }}",
    filter_filename: "Nazwa pliku: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Większy: {{ value }}",
    filter_smaller: "Mniejszy: {{ value }}",
    filter_size: "Rozmiar: {{ value }}",
    sort_by: "Sortuj według",
    sort_date: "Data",
    sort_field_sender: "Nadawca",
    sort_field_subject: "Temat",
    sort_field_size: "Rozmiar",
    sort_a_to_z: "Od A do Z",
    sort_z_to_a: "Od Z do A",
    sort_largest_first: "Największe najpierw",
    sort_smallest_first: "Najmniejsze najpierw",
    sort_waiting_for_index:
      "Dostępne po zakończeniu indeksowania wyszukiwania ({{percent}}%)",
    sort_not_with_categories:
      "Niedostępne przy kategoriach skrzynki odbiorczej",
    sort_only_by_date_here: "Tutaj tylko według daty",
    list_load_more_failed: "Nie udało się wczytać kolejnych wiadomości.",
    newest_first: "Najpierw najnowsze",
    oldest_first: "Najpierw najstarsze",
    archive_conversation_count: "Archiwizuj rozmowę ({{count}} wiadomości)",
    move_conversation_to_trash_count:
      "Przenieś rozmowę do kosza ({{count}} wiadomości)",
    translation_unsupported: "{{language}} nie jest jeszcze obsługiwany.",
    translation_unsupported_info_title:
      "Dlaczego to nie zostało przetłumaczone",
    translation_unavailable_info_title:
      "Dlaczego to nie zostało przetłumaczone",
    translation_unsupported_info_body:
      "Tłumaczenie odbywa się w całości na Twoim urządzeniu, więc działa tylko z pakietami językowymi dostarczanymi przez Aster. Pakietu dla języka {{language}} jeszcze nie ma, a nic nie zostało wysłane na serwer.",
    translation_unsupported_info_body_list:
      "Tłumaczenie odbywa się w całości na Twoim urządzeniu, więc działa tylko z pakietami językowymi dostarczanymi przez Aster. Pakietu dla języka {{language}} jeszcze nie ma. Dostępne teraz: {{languages}}. Nic nie zostało wysłane na serwer.",
    translation_unavailable_info_body:
      "Tłumacz na urządzeniu nie zdołał dokończyć tej wiadomości. Może się tak zdarzyć, gdy pakiet językowy wciąż się pobiera, wiadomość łączy kilka języków albo składa się głównie z nazw, liczb i linków. Nic nie zostało wysłane na serwer.",
    more_folders_count_one: "+{{count}} folder",
    more_folders_count_few: "+{{count}} foldery",
    more_folders_count_many: "+{{count}} folderów",
    more_folders_count_other: "+{{count}} folderu",
    more_messages_count: "{{count}} wiadomości więcej",
    more_messages_count_one: "{{count}} wiadomość więcej",
    more_messages_count_few: "{{count}} wiadomości więcej",
    more_messages_count_many: "{{count}} wiadomości więcej",
    more_messages_count_other: "{{count}} wiadomości więcej",
    reply_to_name: "Odpowiedź do {{name}}",
    reply_all_to_name: "Odpowiedź do {{name}} i wszystkich",
    forward_message_heading: "Przekaż wiadomość",
    param_removed_from_n_links_one: "Usunięto {{param}} z {{count}} linku",
    param_removed_from_n_links_few: "Usunięto {{param}} z {{count}} linków",
    param_removed_from_n_links_many: "Usunięto {{param}} z {{count}} linków",
    param_removed_from_n_links_other: "Usunięto {{param}} z {{count}} linków",
    confirm_bulk_action_count_description:
      "Dotyczy to wszystkich wiadomości: {{count}}.",
    confirm_bulk_action_count_description_other:
      "Dotyczy to wszystkich wiadomości: {{count}}.",
    confirm_bulk_action_scope_description:
      "Dotyczy to wszystkich wiadomości w {{scope}}: {{count}}.",
    confirm_bulk_action_scope_description_other:
      "Dotyczy to wszystkich wiadomości w {{scope}}: {{count}}.",
    sender_rule_created:
      "Nowe wiadomości od tego nadawcy trafiają teraz do {{category}}.",
    sender_rule_offer:
      "Często przenosisz wiadomości od {{sender}} do {{category}}. Robić to automatycznie?",
    category_future_prompt_one:
      "Przeniesiono do kategorii {{category}}. Zrobić to samo z przyszłymi wiadomościami od {{sender}}?",
    category_future_prompt_many:
      "Przeniesiono do kategorii {{category}}. Zrobić to samo z przyszłymi wiadomościami od tych nadawców ({{count}})?",
    category_future_done_one:
      "Przyszłe wiadomości od {{sender}} będą trafiać do kategorii {{category}}.",
    category_future_done_many:
      "Przyszłe wiadomości od tych nadawców ({{count}}) będą trafiać do kategorii {{category}}.",
    screener_everyone_at: "wszyscy z @{{domain}}",
    screener_result_let_in:
      "Wpuszczono: {{who}}. Przeniesiono {{count}} e-maili do: {{place}}.",
    screener_result_let_in_one:
      "Wpuszczono: {{who}}. Przeniesiono {{count}} e-mail do: {{place}}.",
    screener_result_blocked:
      "Zablokowano: {{who}}. Przeniesiono {{count}} e-maili do Kosza.",
    screener_result_blocked_one:
      "Zablokowano: {{who}}. Przeniesiono {{count}} e-mail do Kosza.",
    screener_result_spam:
      "Wysłano do Spamu: {{who}}. Przeniesiono {{count}} e-maili do Spamu.",
    screener_result_spam_one:
      "Wysłano do Spamu: {{who}}. Przeniesiono {{count}} e-mail do Spamu.",
    screener_sender_gone:
      "Ten nadawca został już obsłużony na innym urządzeniu.",
    screener_undo_failed: "Nie udało się cofnąć. Spróbuj ponownie.",
    screener_result_let_in_few:
      "Wpuszczono: {{who}}. Przeniesiono {{count}} e-maile do: {{place}}.",
    screener_result_blocked_few:
      "Zablokowano: {{who}}. Przeniesiono {{count}} e-maile do Kosza.",
    screener_result_spam_few:
      "Wysłano do Spamu: {{who}}. Przeniesiono {{count}} e-maile do Spamu.",
    screener_banner_title: "Czeka {{count}} nowych nadawców",
    screener_banner_title_one: "Czeka {{count}} nowy nadawca",
    screener_banner_body:
      "Ich wiadomości są wstrzymane do Twojej decyzji. Najstarsza czeka {{count}} dni.",
    screener_banner_body_one:
      "Ich wiadomości są wstrzymane do Twojej decyzji. Najstarsza czeka {{count}} dzień.",
    screener_banner_body_today:
      "Ich wiadomości są wstrzymane do Twojej decyzji. Najstarsza przyszła dzisiaj.",
    screener_review: "Przejrzyj nadawców",
    screener_banner_title_few: "Czeka {{count}} nowych nadawców",
    screener_banner_body_few:
      "Ich wiadomości są wstrzymane do Twojej decyzji. Najstarsza czeka {{count}} dni.",
    screener_title: "Nowi nadawcy",
    screener_subtitle:
      "Czeka: {{count}}, od najstarszych. Nadawcy nigdy nie dowiedzą się, co postanowisz.",
    screener_subtitle_one:
      "Czeka: {{count}}. Nadawcy nigdy nie dowiedzą się, co postanowisz.",
    screener_back_to_inbox: "Wróć do skrzynki odbiorczej",
    screener_let_in: "Wpuść",
    screener_block: "Zablokuj",
    screener_let_in_options: "Opcje wpuszczenia: {{name}}",
    screener_block_options: "Opcje blokowania: {{name}}",
    screener_menu_who: "Kto",
    screener_menu_deliver_to: "Dostarczaj do",
    screener_menu_their_mail: "Ich wiadomości",
    screener_only_address: "Tylko {{address}}",
    screener_everyone_at_domain: "Wszyscy z @{{domain}}",
    screener_block_completely: "Zablokuj całkowicie",
    screener_block_completely_hint:
      "Oczekujące wiadomości trafią do Kosza. Kolejne nie będą dostarczane.",
    screener_block_spam: "Wysyłaj do Spamu",
    screener_block_spam_hint:
      "Oczekujące i kolejne wiadomości trafią do Spamu.",
    screener_waiting_days: "Czeka {{count}} dni",
    screener_waiting_days_one: "Czeka {{count}} dzień",
    screener_waiting_today: "Przyszło dzisiaj",
    screener_show_all: "Pokaż wszystkie e-maile ({{count}})",
    screener_show_fewer: "Pokaż mniej",
    screener_more_hidden:
      "Kolejnych e-maili ({{count}}) nie da się tu pokazać.",
    screener_more_hidden_one: "Kolejnego e-maila nie da się tu pokazać.",
    screener_no_preview: "Tego e-maila nie da się tu pokazać.",
    screener_read_only:
      "Pokazano jako zwykły tekst. Linki i obrazy pozostaną wyłączone, dopóki nie wpuścisz nadawcy.",
    screener_empty_title: "Nikt nie czeka",
    screener_empty_body:
      "Nowi nadawcy pojawią się tutaj i w skrzynce odbiorczej.",
    screener_off_title: "Filtr nadawców jest wyłączony",
    screener_off_body:
      "Włącz go, aby wstrzymywać wiadomości od osób, które jeszcze do Ciebie nie pisały.",
    screener_open_settings: "Ustawienia filtra",
    screener_load_failed: "Nie udało się wczytać nowych nadawców.",
    screener_shortcut_let_in: "Wpuść",
    screener_shortcut_block: "Zablokuj",
    screener_shortcut_move: "Następny lub poprzedni",
    screener_shortcut_undo: "Cofnij",
    screener_deciding: "Zapisywanie wyboru",
    screener_more_choices: "Więcej opcji: {{name}}",
    screener_waiting_days_few: "Czeka {{count}} dni",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad i Android",
    mail_desktop_platforms: "Windows, Mac i Linux",
    download_apps_sync_note:
      "Twoja poczta, kontakty i ustawienia są synchronizowane na każdym urządzeniu, na którym się zalogujesz.",
    custom_domain_later_note: "Domenę możesz dodać później w Ustawieniach.",
    notifications_private_note:
      "W Ustawieniach możesz w każdej chwili wybrać, jakie powiadomienia otrzymujesz.",
    turn_on_notifications: "Włącz powiadomienia",
    recovery_codes_only_way:
      "Aster nie widzi Twojego hasła ani nie może czytać Twojej poczty. Jeśli zapomnisz hasła, te kody będą potrzebne do odzyskania konta.",
    password_requirements: "Wymagania dotyczące hasła",
    account_chooser_title: "Wybierz konto",
    account_chooser_body:
      "Ten adres nie odpowiada żadnemu kontu zalogowanemu na tym urządzeniu. Wybierz konto, aby kontynuować.",
    account_chooser_signed_out_body:
      "Aby kontynuować, wybierz konto zapisane na tym urządzeniu.",
    account_chooser_empty: "Na tym urządzeniu nie jest zalogowane żadne konto.",
    passkey_verification: "Zweryfikuj za pomocą klucza dostępu",
    use_passkey_or_key:
      "Użyj klucza dostępu na tym urządzeniu, w menedżerze haseł lub na kluczu bezpieczeństwa",
    use_passkey_instead: "Użyj zamiast tego klucza dostępu",
    sign_in: "Zaloguj się",
    sign_out: "Wyloguj się",
    sign_up: "Zarejestruj się",
    your_accounts: "Twoje konta",
    greeting: "Cześć, {{name}}",
    greeting_morning: "Dzień dobry",
    greeting_afternoon: "Dobre popołudnie",
    greeting_evening: "Dobry wieczór",
    greeting_comma: ",",
    greeting_night: "Późna pora",
    manage_account: "Zarządzaj kontem Aster",
    sign_out_all: "Wyloguj ze wszystkich kont",
    session_expired_tag: "Sesja wygasła",
    default_account: "Domyślne",
    change_photo: "Zmień zdjęcie",
    add_another_account: "Dodaj kolejne konto",
    resubscribe_to_aster: "Wznów subskrypcję Aster",
    switch_to_account: "Przełącz na to konto",
    remove_account: "Usuń z tego urządzenia",
    account_limit_for_plan:
      "Twój plan pozwala na maksymalnie {{max}} zalogowanych kont. Zaktualizuj plan, aby dodać więcej.",
    email: "E-mail",
    password: "Hasło",
    confirm_password: "Potwierdź hasło",
    forgot_password: "Zapomniałeś hasła?",
    reset_password: "Zresetuj hasło",
    remember_me: "Zapamiętaj mnie",
    create_account: "Utwórz konto",
    already_have_account: "Masz już konto?",
    dont_have_account: "Nie masz konta?",
    terms_of_service: "Warunki korzystania z usługi",
    privacy_policy: "Polityka prywatności",
    username: "Nazwa użytkownika",
    sign_in_to_aster: "Zaloguj się do Aster",
    enter_credentials: "Wprowadź dane logowania, aby uzyskać dostęp do konta",
    signing_in: "Logowanie...",
    keep_signed_in: "Pozostań zalogowany",
    back_to_inbox: "Powrót do skrzynki",
    back_to_link_device: "Powrót do Połącz urządzenie",
    enter_password_placeholder: "Wprowadź hasło",
    authenticating: "Uwierzytelnianie...",
    fetching_auth_data: "Pobieranie danych uwierzytelniania...",
    verifying_credentials: "Weryfikowanie poświadczeń...",
    sign_in_enhanced_unavailable:
      "Aster Mail nie mógł użyć rozszerzonej ochrony logowania dla tego konta, więc nie zalogowano Cię jeszcze. Jeśli zmieniono hasło na innym urządzeniu, zaloguj się ponownie, aby kontynuować ze standardową ochroną.",
    sign_in_older_method_requested:
      "Serwer poprosił to urządzenie o użycie starszej metody logowania do Twojego konta, więc nie jesteś jeszcze zalogowany. Nie powinno się to zdarzyć, chyba że zmieniłeś hasło na innym urządzeniu. Jeśli je zmieniłeś, zaloguj się ponownie, aby kontynuować. Jeśli nie, nie loguj się na tym urządzeniu i skontaktuj się z pomocą techniczną.",
    sign_in_standard_protection:
      "Rozszerzona ochrona logowania jest teraz niedostępna, więc zalogowano Cię ze standardową ochroną.",
    sign_in_enhanced_required:
      "Aster Mail nie mógł użyć rozszerzonej ochrony logowania, więc nie jesteś zalogowany. To urządzenie loguje się do tego konta tylko z rozszerzoną ochroną. Spróbuj ponownie za kilka minut.",
    checkout_link_expired:
      "Ten link logowania wygasł. Zaloguj się, podając nazwę użytkownika i hasło.",
    decrypting_vault: "Odszyfrowywanie sejfu kluczy...",
    getting_user_info: "Pobieranie informacji o użytkowniku...",
    checkout_confirm_title: "Dokończ logowanie",
    checkout_confirm_description:
      "Zakup został zakończony. Aby otworzyć skrzynkę pocztową, kontynuuj jako {{email}}.",
    checkout_confirm_description_crypto:
      "Twoje konto jest gotowe. Aby dokończyć płatność, kontynuuj jako {{email}}.",
    enter_backup_code: "Wprowadź kod zapasowy",
    backup_code_length_error:
      "Kod zapasowy ma 12 znaków (8 w przypadku starszych kodów). Sprawdź kod i spróbuj ponownie.",
    two_fa_temporarily_locked:
      "Zbyt wiele nieudanych prób. Weryfikacja dwuetapowa jest zablokowana na około 15 minut.",
    two_fa_code_already_used:
      "Ten kod został właśnie użyty. Poczekaj, aż aplikacja uwierzytelniająca wyświetli nowy kod, i spróbuj ponownie.",
    too_many_2fa_attempts:
      "Zbyt wiele prób 2FA. Odczekaj kilka minut i spróbuj ponownie.",
    sign_in_session_expired:
      "Sesja logowania wygasła. Wróć i zaloguj się ponownie.",
    backup_codes_remaining_after_login: "Pozostało {{count}} kodów zapasowych",
    backup_codes_remaining_after_login_one: "Pozostał {{count}} kod zapasowy",
    backup_codes_remaining_after_login_few: "Pozostały {{count}} kody zapasowe",
    backup_code_description:
      "Wprowadź jeden z kodów zapasowych, aby się zalogować",
    backup_code_single_use: "Każdy kod zapasowy może być użyty tylko raz",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Użyj zamiast tego aplikacji uwierzytelniającej",
    recovery_code_in_backup_field:
      "To jest kod odzyskiwania, a nie kod zapasowy. Aby go użyć, zresetuj hasło za pomocą kodu odzyskiwania.",
    reset_with_recovery_code: "Zresetuj kodem odzyskiwania",
    no_backup_codes_title: "Zaloguj się bez klucza dostępu",
    no_backup_codes_description:
      "Kody zapasowe są dostępne tylko z aplikacją uwierzytelniającą, a to konto jej nie używa. Aby zalogować się bez klucza dostępu, zresetuj hasło za pomocą jednego z kodów odzyskiwania. Twoja poczta, kontakty i ustawienia pozostaną bez zmian, a potem możesz dodać nowy klucz dostępu.",
    try_passkey_again: "Spróbuj ponownie kluczem dostępu",
    two_factor_auth_title: "Uwierzytelnianie dwuskładnikowe",
    enter_2fa_code: "Wprowadź 6-cyfrowy kod z aplikacji uwierzytelniającej",
    use_backup_code_instead: "Użyj zamiast tego kodu zapasowego",
    recovery_codes_warning:
      "Bez kodów odzyskiwania nikt nie odzyska dostępu do tego konta, jeśli hasło zostanie zapomniane, a zaszyfrowane dane zostaną utracone na zawsze. Kontynuować bez ich zapisania?",
    create_aster_account: "Utwórz konto Aster",
    create_your_free_account: "Utwórz darmowe konto",
    one_account_all_services:
      "Jedno konto dla wszystkich usług Aster. Darmowe, bezpieczne i prywatne.",
    create_free_account: "Utwórz darmowe konto",
    sign_in_existing: "Zaloguj się na istniejące konto",
    your_new_aster_address: "Twój nowy adres Aster Mail",
    profile_color: "Kolor profilu",
    secure_your_account: "Zabezpiecz swoje konto",
    create_strong_password: "Utwórz silne hasło, aby chronić konto",
    setting_up_account: "Konfigurowanie konta",
    save_recovery_codes: "Zapisz kody odzyskiwania",
    store_codes_safely:
      "Przechowuj je w bezpiecznym miejscu, na przykład w menedżerze haseł lub na wydruku. Każdy kod działa raz.",
    download_key: "Pobierz klucz",
    download_as_text: "Pobierz jako tekst",
    recovery_download_failed: "Nie udało się pobrać pliku. Spróbuj ponownie.",
    add_backup_email: "Dodaj zapasowy adres e-mail",
    skip_for_now: "Pomiń na razie",
    create_your_account: "Utwórz konto",
    welcome_workspace_subtitle:
      "Witamy w Aster. Wybierz nazwę użytkownika, aby zacząć.",
    username_placeholder: "Nazwa",
    switch_domain: "Zmień domenę",
    sign_in_domain_hint:
      "Wybierz domenę swojego adresu. Jeśli nie masz pewności, obie zadziałają.",
    terms_footer_continue:
      "Kontynuując, potwierdzasz, że masz przeczytane i akceptujesz następujące dokumenty Aster:",
    terms_footer_next:
      "Klikając Dalej powyżej, potwierdzasz, że masz przeczytane i akceptujesz następujące dokumenty Aster:",
    create_a_password: "Utwórz hasło",
    recommend_strong_password:
      "Użyj co najmniej 12 znaków, w tym wielkich i małych liter oraz cyfry",
    downloading: "Pobieranie...",
    copy_key: "Kopiuj klucz",
    copy_codes: "Kopiuj kody",
    copy_codes_to_clipboard: "Kopiuj do schowka",
    password_recovery_email: "E-mail do odzyskiwania hasła",
    recovery_email_step_desc:
      "Dodaj adres e-mail, aby odzyskać dostęp do konta, jeśli zgubisz kody odzyskiwania.",
    download_apps_title: "Pobierz aplikacje mobilne i na komputer",
    download_apps_desc: "Miej swoją skrzynkę przy sobie na każdym urządzeniu.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Czytaj i wysyłaj zaszyfrowane wiadomości na telefonie.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "Aplikacja na komputer dla Windows, macOS i Linux.",
    notifications_step_title: "Włącz powiadomienia przeglądarki",
    notifications_step_desc:
      "Otrzymuj powiadomienia o nowej poczcie, nawet gdy ta karta jest w tle.",
    notifications_turned_on: "Powiadomienia są włączone",
    notifications_blocked_hint:
      "Powiadomienia są zablokowane. Aby je włączyć, zezwól na powiadomienia dla tej witryny w ustawieniach przeglądarki.",
    notifications_sample_body:
      "Otrzymasz takie powiadomienie, gdy przyjdzie nowa poczta.",
    notification_preview_title: "Nowa wiadomość",
    notification_preview_body: "Masz nową wiadomość w skrzynce odbiorczej.",
    turn_on: "Włącz",
    addresses_step_title: "Utwórz adresy do różnych celów",
    addresses_step_desc:
      "Dodaj dodatkowe adresy do pracy, newsletterów lub zakupów. Wszystkie trafiają do tej samej skrzynki.",
    address_n: "Adres {{n}}",
    address_must_begin_end_alphanumeric:
      "Adres e-mail musi zaczynać się i kończyć literą lub cyfrą.",
    addresses_step_check_failed:
      "Weryfikacja bezpieczeństwa nie została ukończona. Spróbuj ponownie lub pomiń ten krok.",
    custom_domain_step_title: "Spersonalizuj swój adres własną domeną",
    custom_domain_step_desc:
      "Wysyłaj i odbieraj pocztę z adresu w domenie, która należy do Ciebie.",
    custom_domain_own: "Skonfiguruj domenę, którą już masz",
    custom_domain_own_desc:
      "Podłącz domenę od dowolnego rejestratora w kilka minut.",
    custom_domain_new: "Kup nową domenę",
    custom_domain_new_desc: "Wyszukaj i kup domenę bez opuszczania Aster.",
    recovery_email_required_gate_title: "Wymagany adres e-mail do odzyskiwania",
    recovery_email_required_gate_desc:
      "Do utworzenia dodatkowego konta wymagany jest adres e-mail do odzyskiwania. Pomaga to chronić wszystkie Twoje konta.",
    username_min_length: "Użyj co najmniej 3 znaków",
    username_max_length: "Użyj mniej niż 40 znaków.",
    username_alphanumeric:
      "Używaj liter, cyfr i kropek. Kropka nie może być na początku, na końcu ani podwojona.",
    username_not_available:
      "Ta nazwa użytkownika jest niedostępna. Wybierz inną.",
    password_req_length: "Co najmniej 8 znaków",
    password_req_uppercase: "Jedna wielka litera",
    password_req_lowercase: "Jedna mała litera",
    password_req_number: "Jedna cyfra",
    password_max_length_register: "Użyj mniej niż 128 znaków.",
    password_invalid_chars: "Używaj tylko standardowych znaków klawiatury.",
    password_error_length: "Użyj co najmniej 8 znaków w haśle.",
    password_error_length_register: "Użyj co najmniej 12 znaków w haśle.",
    complete_captcha_first: "Ukończ weryfikację zabezpieczeń, aby kontynuować.",
    password_error_uppercase: "Dodaj co najmniej jedną wielką literę.",
    password_error_lowercase: "Dodaj co najmniej jedną małą literę.",
    password_error_number: "Dodaj co najmniej jedną cyfrę.",
    password_hint_length: "Użyj co najmniej 12 znaków",
    password_hint_case: "Dodaj wielkie i małe litery",
    password_hint_number: "Dodaj co najmniej jedną cyfrę",
    password_hint_confirm: "Wpisz je jeszcze raz, aby potwierdzić",
    password_hint_good: "Hasło jest w porządku",
    password_rule_length: "Co najmniej 12 znaków",
    password_rule_case: "Wielkie i małe litery",
    password_rule_number: "Co najmniej jedna cyfra",
    passwords_match: "Hasła są zgodne",
    download_codes_pdf: "Pobierz jako PDF",
    passwords_do_not_match_register:
      "Hasła nie pasują do siebie. Wpisz je ponownie.",
    registration_failed:
      "Rejestracja nie została zakończona i konto nie zostało utworzone. Zacznij od nowa i spróbuj ponownie.",
    recovery_codes_copied: "Kody odzyskiwania skopiowane",
    recovery_code_copied: "Kod odzyskiwania skopiowany",
    click_eye_reveal: "Kliknij ikonę oka, aby najpierw odsłonić kody",
    continue_without_download: "Kontynuuj bez pobierania",
    please_enter_recovery_email:
      "Wpisz adres e-mail do odzyskiwania. Dzięki niemu odzyskasz dostęp do konta, jeśli zapomnisz hasła.",
    please_enter_valid_email:
      "Wpisz prawidłowy adres e-mail, na przykład nazwa@example.com.",
    recovery_email_conflict:
      "Ten adres chroni już maksymalną liczbę 20 kont Aster. Użyj innego adresu.",
    failed_save_recovery_email:
      "Nie udało się zapisać adresu e-mail do odzyskiwania. Spróbuj ponownie. Obecne ustawienia odzyskiwania są bez zmian.",
    recovery_phrase_title: "Zapisz swoją frazę odzyskiwania",
    recovery_phrase_desc:
      "Te 12 słów to jedyny sposób na pełne przywrócenie konta i całej zaszyfrowanej poczty, jeśli kiedykolwiek zapomnisz hasła. Zapisz je w kolejności i przechowuj w bezpiecznym miejscu offline.",
    recovery_phrase_copied: "Fraza odzyskiwania skopiowana",
    recovery_phrase_reveal: "Kliknij ikonę oka, aby najpierw odsłonić frazę",
    recovery_phrase_saved_checkbox:
      "Fraza odzyskiwania została przeze mnie zapisana w bezpiecznym miejscu",
    recovery_phrase_skip_warning:
      "Bez frazy odzyskiwania zapomnienie hasła oznacza bezpowrotną utratę zaszyfrowanej poczty i aliasów. Kontynuować bez jej zapisania?",
    recovery_phrase_confirm_title: "Potwierdź swoją frazę odzyskiwania",
    recovery_phrase_confirm_desc:
      "Wybierz właściwe słowa, aby potwierdzić, że fraza została zapisana.",
    recovery_phrase_confirm_word_prompt: "Słowo nr {n}",
    recovery_phrase_confirm_error:
      "Co najmniej jedno słowo się nie zgadza. Sprawdź zapisaną frazę i spróbuj ponownie.",
    recovery_phrase_skip_check: "Mam ją zapisaną, pomiń to sprawdzenie",
    forgot_method_full_restore: "Pełne przywracanie",
    forgot_method_access_only: "Tylko dostęp",
    forgot_method_phrase_title: "Użyj mojej frazy odzyskiwania",
    forgot_method_phrase_desc:
      "Wprowadź swoją frazę złożoną z 12 słów. Cała poczta, aliasy i ustawienia zostaną przywrócone.",
    forgot_method_code_title: "Użyj kodu odzyskiwania",
    forgot_method_code_desc:
      "Wprowadź jeden ze swoich kodów odzyskiwania ASTER. Cała poczta, aliasy i ustawienia zostaną przywrócone.",
    forgot_method_email_title: "Wyślij mi link do resetu e-mailem",
    forgot_method_email_desc:
      "Odzyskaj dostęp do konta. Zaszyfrowanej poczty sprzed resetu nie da się ponownie odczytać, chyba że później odnajdziesz frazę lub kod.",
    phrase_recovery_failed:
      "Ta fraza nie pasuje do tego konta. Sprawdź słowa i adres e-mail.",
    reset_second_factor_title: "Potwierdź, że to Ty",
    reset_second_factor_description:
      "To konto używa uwierzytelniania dwuskładnikowego. Zweryfikuj drugi składnik przed zresetowaniem hasła.",
    reset_second_factor_backup_description:
      "Wpisz jeden ze swoich kodów zapasowych, aby kontynuować.",
    reset_second_factor_key_description:
      "Użyj klucza bezpieczeństwa lub klucza dostępu zarejestrowanego na tym koncie, aby kontynuować.",
    reset_second_factor_use_key: "Użyj zamiast tego klucza bezpieczeństwa",
    reset_second_factor_use_key_button: "Kontynuuj z kluczem bezpieczeństwa",
    no_ads_no_tracking: "Bez reklam, bez śledzenia",
    use_8_characters: "Użyj co najmniej 8 znaków",
    try_12_characters: "Wypróbuj 12+ znaków dla lepszego bezpieczeństwa",
    mix_case: "Mieszaj wielkie i małe litery",
    add_numbers: "Dodaj kilka cyfr",
    password_weak: "Słabe",
    password_fair: "Średnie",
    password_good: "Dobre",
    password_strong: "Silne",
    please_enter_email_address: "Wpisz swój adres e-mail.",
    please_enter_recovery_code: "Wpisz jeden z kodów odzyskiwania.",
    invalid_recovery_code:
      "Ten kod nie pasuje do tego konta. Porównaj go z zapisaną listą i wpisz ponownie. Spacje i wielkość liter nie mają znaczenia.",
    recovery_locked_out:
      "To konto miało zbyt wiele prób odzyskiwania. Możesz spróbować ponownie za {{time}}. Żaden z Twoich kodów nie został użyty, więc nadal masz je wszystkie.",
    invalid_backup_code:
      "Ten kod zapasowy nie pasuje. Każdy kod działa tylko raz, więc wypróbuj następny nieużyty kod z listy.",
    new_password_placeholder: "Nowe hasło",
    confirm_password_placeholder: "Potwierdź hasło",
    email_address_placeholder: "Adres e-mail",
    recovery_failed:
      "Nie udało się dokończyć odzyskiwania konta. Zacznij od nowa i spróbuj ponownie. Konto pozostaje bez zmian.",
    add_special_characters: "Dodaj znaki specjalne (!@#$%)",
    recovery_code_retired:
      "Ten kod odzyskiwania pochodzi ze starszego zestawu, który już nie działa. Wpisz kod z najnowszego zestawu.",
    recovery_backup_older:
      "Ten kod odzyskiwania otwiera kopię zapasową starszą niż klucze Twojego konta. Wpisz kod z najnowszego zestawu.",
    recovery_codes_start_with_aster:
      "Kod odzyskiwania wygląda tak: ASTER-XXXX-XXXX-XXXX-XXXX. Sprawdź kod i wpisz go ponownie.",
    verifying_recovery_code: "Weryfikowanie kodu odzyskiwania...",
    recovery_session_expired:
      "Ta sesja odzyskiwania się zakończyła. Rozpocznij odzyskiwanie od nowa. Konto pozostaje bez zmian.",
    recovery_code_incomplete:
      "W tym kodzie brakuje znaków. Wpisz cały kod dokładnie tak, jak w zapisanej liście.",
    recovery_already_finished:
      "To odzyskiwanie zostało już zakończone, być może w innym oknie. Zaloguj się nowym hasłem lub wpisz inny kod odzyskiwania.",
    recovery_enter_address: "Wpisz swój adres Aster.",
    recovery_password_changed: "Nowe hasło zostało ustawione.",
    recovery_codes_lost_body:
      "Ta strona została ponownie załadowana, więc nowych kodów odzyskiwania nie można już wyświetlić. Po zalogowaniu utwórz nowy zestaw kodów odzyskiwania w ustawieniach zabezpieczeń.",
    recovering_account_data: "Odzyskiwanie danych konta...",
    generating_new_encryption_keys: "Generowanie nowych kluczy szyfrowania...",
    creating_new_recovery_codes: "Tworzenie nowych kodów odzyskiwania...",
    encrypting_vault_new_password: "Szyfrowanie sejfu nowym hasłem...",
    creating_new_recovery_backup:
      "Tworzenie nowej kopii zapasowej odzyskiwania...",
    saving_new_credentials: "Zapisywanie nowych poświadczeń...",
    recover_your_account: "Odzyskaj swoje konto",
    enter_email_associated: "Wpisz adres konta, które chcesz odzyskać.",
    back_to_sign_in: "Powrót do logowania",
    email_me_reset_link: "Wyślij mi link resetujący e-mailem",
    reset_link_sent_title: "Sprawdź pocztę",
    resend_reset_link: "Wyślij link ponownie",
    reset_link_sent_desc:
      "Jeśli to konto ma zweryfikowany adres odzyskiwania, Aster wysłał na niego link do resetowania. Link wygasa po 30 minutach. Jeśli nie widzisz wiadomości, sprawdź folder ze spamem.",
    sending_reset_link: "Wysyłanie linku resetującego...",
    reset_your_password: "Zresetuj swoje hasło",
    reset_choose_new_password: "Wybierz nowe hasło do swojego konta.",
    reset_current_password: "Obecne hasło",
    reset_current_password_keeps_keys:
      "Wpisz obecne hasło, aby klucze szyfrowania pozostały takie same, a poczta czytelna. Jeśli go nie znasz, użyj kodu odzyskiwania.",
    reset_current_password_required:
      "Wpisz obecne hasło lub użyj kodu odzyskiwania.",
    reset_legacy_login_salt:
      "Aby zachować wcześniejszą pocztę przy użyciu obecnego hasła, otwórz ten link resetowania na urządzeniu, którego używałeś już z Aster. Jeśli nie możesz, użyj kodu odzyskiwania.",
    reset_lost_everything: "Zgubiłem hasło i kody odzyskiwania",
    reset_remember_password: "Pamiętam hasło",
    reset_lost_everything_warning:
      "Bez hasła lub kodu odzyskiwania Aster nie może odblokować Twoich kluczy szyfrowania. Reset tworzy nowe klucze, a istniejąca poczta stanie się nieczytelna, chyba że później odnajdziesz poprzednie hasło lub kod odzyskiwania.",
    reset_lost_everything_confirm:
      "Rozumiem, że moja istniejąca poczta stanie się nieczytelna",
    reset_lost_everything_confirm_required:
      "Aby zresetować bez hasła, potwierdź, że rozumiesz, iż istniejąca poczta stanie się nieczytelna.",
    reset_current_password_optional: "Obecne hasło (opcjonalnie)",
    reset_current_password_hint:
      "Jeśli pamiętasz obecne hasło, wpisz je tutaj, a wcześniejsza poczta będzie dostępna od razu po zalogowaniu. Jeśli zostawisz to pole puste, możesz później odblokować wcześniejszą pocztę kodem odzyskiwania.",
    reset_unlocking_earlier_mail: "Odblokowywanie wcześniejszej poczty...",
    reset_use_recovery_code: "Użyj kodu odzyskiwania",
    reset_new_codes_desc:
      "Zapisz te kody w bezpiecznym miejscu. Zachowaj też stare kody, ponieważ jeden z nich może odblokować wcześniejszą pocztę po zalogowaniu.",
    reset_invalid_or_expired:
      "Ten link resetujący jest nieprawidłowy lub wygasł. Poproś o nowy.",
    request_new_reset_link: "Poproś o nowy link resetujący",
    set_new_password: "Ustaw nowe hasło",
    resetting_password: "Resetowanie hasła...",
    enter_recovery_code: "Wprowadź kod odzyskiwania",
    enter_recovery_code_desc:
      "Wpisz jeden z kodów odzyskiwania zapisanych podczas tworzenia konta.",
    create_new_password: "Utwórz nowe hasło",
    choose_strong_password: "Wybierz silne hasło dla swojego konta",
    recovering_your_account: "Odzyskiwanie konta",
    please_dont_close:
      "Nie zamykaj tego okna, dopóki Aster odzyskuje Twoje konto.",
    save_new_recovery_codes: "Zapisz nowe kody odzyskiwania",
    old_codes_invalidated:
      "Stare kody odzyskiwania już nie działają. Zapisz nowy zestaw w bezpiecznym miejscu, zanim zamkniesz to okno.",
    n_recovery_codes: "{{count}} kodów odzyskiwania",
    recovery_code_already_used:
      "Ten kod został już użyty. Każdy kod działa raz, więc wpisz inny kod z zapisanej listy.",
    recovery_code_replaced:
      "Ten kod pochodzi ze starszego zestawu, który został zastąpiony. Wpisz kod z najnowszej zapisanej listy.",
    try_another_way: "Spróbuj inaczej",
    recovery_email_label: "Adres Aster",
    recovery_domain_hint: "Wybierz domenę pasującą do Twojego konta.",
    recovery_code_label: "Kod odzyskiwania",
    recovery_code_hint:
      "Każdy kod działa raz. Kody wyglądają tak: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Użyj innego adresu",
    change_account_desc: "Odzyskaj inne konto Aster.",
    support_step_title: "Skontaktuj się z pomocą",
    support_step_desc:
      "Aster nie odczytuje Twoich zaszyfrowanych danych, więc nikt ich nie odblokuje bez kodu odzyskiwania ani adresu odzyskiwania. Pomoc techniczna sprawdzi konto i podpowie, co dalej.",
    support_email_action: "Napisz do pomocy",
    support_help_center: "Otwórz centrum pomocy",
    other_ways_title: "Wybierz metodę odzyskiwania",
    other_ways_desc: "Wybierz, jak chcesz odzyskać dostęp do konta.",
    other_way_code_title: "Użyj kodu odzyskiwania",
    other_way_code_desc: "Wpisz jeden z zapisanych kodów.",
    other_way_email_title: "Zresetuj przy użyciu adresu odzyskiwania",
    other_way_email_desc:
      "Aster wysyła link na Twój adres odzyskiwania, aby można było wybrać nowe hasło.",
    other_way_none_title: "Nie mam żadnej z tych opcji",
    other_way_none_desc: "Skontaktuj się z pomocą, a podpowiemy, co dalej.",
    reset_account_title: "Zresetuj przy użyciu adresu odzyskiwania",
    reset_account_desc:
      "Aster wysyła link na Twój adres odzyskiwania. Otwórz go, aby wybrać nowe hasło. Twoja wcześniejsza poczta pozostaje zaszyfrowana, dopóki nie odblokujesz jej kodem odzyskiwania lub poprzednim hasłem.",
    send_reset_link: "Wyślij link resetujący",
    print_codes: "Drukuj",
    codes_copied: "Skopiowano kody.",
    i_saved_these_codes: "Zapisałem te kody",
    recovered_account_address:
      "Adres Twojego konta to {{address}}. Użyj tego adresu, aby się zalogować.",
    review_security_title: "Sprawdź zabezpieczenia",
    review_security_desc: "Hasło zostało zmienione, a konto odzyskane.",
    review_devices_signed_out: "Inne urządzenia zostały wylogowane.",
    review_two_step_off: "Weryfikacja dwuetapowa jest wyłączona.",
    review_turn_on: "Włącz",
    review_recovery_email_kept: "Adres odzyskiwania jest nadal ustawiony.",
    review_no_recovery_email: "Brak adresu odzyskiwania.",
    review_add: "Dodaj",
    recovery_previous_password_placeholder: "Wpisz poprzednie hasło",
    recovery_previous_password_body:
      "Twoje klucze szyfrowania są nadal chronione hasłem używanym przed tym resetem. Aby Twoja poczta pozostała czytelna, wpisz to poprzednie hasło. Klucze pozostają takie same i od teraz chroni je nowe hasło.",
    recovery_previous_password_required:
      "Wpisz poprzednie hasło lub wybierz Nie pamiętam go.",
    recovery_previous_password_incorrect:
      "To hasło nie odblokowuje Twoich kluczy szyfrowania. Sprawdź je i spróbuj ponownie.",
    recovery_previous_password_forgot: "Nie pamiętam go",
    recovery_previous_password_use: "Wpisz moje poprzednie hasło",
    recovery_previous_password_skipped_warning:
      "Hasło zostanie zresetowane, a klucze szyfrowania zachowane, ale pozostaną zablokowane poprzednim hasłem. Poczty nie da się odczytać, dopóki nie wpiszesz tego hasła w banerze Odzyskaj dane.",
    review_keys_left_locked:
      "Klucze szyfrowania zostały zachowane, ale nadal są zablokowane poprzednim hasłem. Aby odczytać pocztę, wybierz Odzyskaj dane w banerze i wpisz to hasło.",
    review_codes_left: "Pozostało kodów odzyskiwania: {{count}}.",
    review_codes_left_one: "Pozostał {{count}} kod odzyskiwania.",
    review_codes_left_few: "Pozostały {{count}} kody odzyskiwania.",
    review_codes_left_many: "Pozostało {{count}} kodów odzyskiwania.",
    review_codes_left_other: "Pozostało {{count}} kodu odzyskiwania.",
    import_mail_step_title: "Zabierz pocztę ze sobą",
    import_mail_step_desc:
      "Przenieś wiadomości z innego konta do Aster. Przesyłane pliki są szyfrowane na Twoim urządzeniu, a poczta z połączonego konta jest szyfrowana przez serwery Aster przed zapisaniem.",
    import_mail_skip: "Zacznij z pustą skrzynką",
    import_mail_privacy_note: "Możesz też zaimportować później w Ustawieniach.",
    password_reset_successful: "Twoje hasło zostało zresetowane",
    account_recovered_sign_in:
      "Zaloguj się nowym hasłem. Potem możesz odblokować wcześniejszą pocztę za pomocą kodu odzyskiwania lub poprzedniego hasła.",
    check_your_inbox: "Sprawdź skrzynkę odbiorczą",
    generating_encryption_keys: "Generowanie kluczy szyfrowania...",
    creating_identity_keypair: "Tworzenie pary kluczy tożsamości...",
    creating_signed_prekey: "Tworzenie podpisanego klucza wstępnego...",
    generating_recovery_codes: "Generowanie kodów odzyskiwania...",
    encrypting_key_vault: "Szyfrowanie sejfu kluczy...",
    creating_recovery_backup: "Tworzenie kopii zapasowej odzyskiwania...",
    preparing_pgp_key: "Przygotowywanie klucza PGP...",
    creating_your_account: "Tworzenie konta...",
    setup_taking_longer:
      "Trwa to dłużej niż zwykle. Nie zamykaj tej strony, dopóki konfiguracja konta się nie zakończy.",
    by_continuing: "Kontynuując, zgadzasz się z naszymi",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Nazwa wyświetlana (opcjonalnie)",
    compare_all_features: "Porównaj wszystkie funkcje",
    encryption_keys_local:
      "Twoje klucze prywatne są szyfrowane hasłem na tym urządzeniu przed zapisaniem, więc Aster nie może ich odczytać.",
    optional_backup_email_desc:
      "Dodaj adres e-mail do odzyskiwania od innego dostawcy. Jest to opcjonalne, ale zalecane w celu odzyskania konta.",
    verification_email_sent_to_desc:
      "Wysłaliśmy link weryfikacyjny na {{email}}. Kliknij link, aby zweryfikować.",
    waiting_for_verification: "Oczekiwanie na weryfikację...",
    resend_verification_email: "Wyślij ponownie e-mail weryfikacyjny",
    resend_in_seconds: "Wyślij ponownie za {{seconds}}s",
    skip_verification: "Pomiń weryfikację",
    recovery_email_required_notice:
      "Adres e-mail do odzyskiwania jest wymagany, aby zapobiegać spamowi.",
    abuse_flagged_message:
      "Nasz system bezpieczeństwa tymczasowo wstrzymał nowe rejestracje z tej sieci. Jeśli uważasz, że to pomyłka, napisz na hello@aster.me.",
    abuse_blocked_device:
      "Na tym urządzeniu utworzono już maksymalną liczbę kont Aster. Jeśli to pomyłka, napisz na hello@aster.me i podaj swój numer referencyjny.",
    abuse_blocked_network:
      "Nasz system bezpieczeństwa tymczasowo wstrzymał nowe rejestracje z tej sieci. Spróbuj ponownie później, przełącz się na inną sieć lub wyłącz VPN. Jeśli uważasz, że to pomyłka, napisz na hello@aster.me.",
    abuse_blocked_proof:
      "Przeglądarka nie ukończyła kontroli bezpieczeństwa. Zaktualizuj aplikację lub odśwież stronę, a potem spróbuj ponownie. Jeśli to się powtarza, napisz na hello@aster.me.",
    abuse_blocked_risk:
      "Nasz system bezpieczeństwa nie mógł zweryfikować tej rejestracji. Aby zgłosić ją do sprawdzenia, napisz na hello@aster.me i podaj swój numer referencyjny.",
    abuse_block_reference: "Numer referencyjny: {{reference}}",
    install_limit_title: "Osiągnięto limit kont na tym urządzeniu",
    install_limit_body:
      "Na każdym urządzeniu można utworzyć określoną liczbę bezpłatnych kont, a to urządzenie osiągnęło ten limit. Aby kontynuować, zaloguj się na konto, które już masz, lub ulepsz plan jednego ze swoich kont, aby dodać kolejne.",
    install_limit_sign_in: "Zaloguj się",
    install_limit_upgrade: "Ulepsz",
    setup_address_title: "Wybierz swój adres",
    setup_address_available: "Ten adres jest dostępny",
    setup_address_taken: "Ten adres jest zajęty",
    setup_alias_available: "Ten alias jest dostępny",
    setup_alias_taken: "Ten alias jest zajęty",
    setup_name_label: "Nazwa wyświetlana",
    setup_source_title: "Czy chcesz zaimportować stare wiadomości?",
    setup_source_question: "Możesz zabrać swoją starą pocztę do Aster.",
    setup_source_other: "Inne",
    setup_source_new: "Chcę zacząć od nowa",
    setup_source_old_placeholder: "nazwa@example.com",
    setup_source_old_address: "Twój poprzedni adres e-mail",
    setup_source_private: "Sprawdzamy to na Twoim urządzeniu.",
    setup_guide_skip: "Wiem, jak to zrobić",
    setup_guide_show: "Pokaż mi, jak to zrobić",
    setup_guide_open: "Otwórz {{provider}}",
    setup_guide_next: "Dalej",
    setup_guide_step: "Krok {{current}} z {{total}}",
    setup_guide_two_title: "Włącz weryfikację dwuetapową",
    setup_guide_two_body: "Google wymaga jej, zanim pozwoli Aster skopiować Twoją pocztę. Jeśli jest już włączona, wybierz Dalej.",
    setup_guide_sign_in: "Zaloguj się do {{provider}}",
    setup_guide_two_select: "Wybierz Włącz weryfikację dwuetapową",
    setup_guide_two_return: "Wykonaj kolejne kroki i wróć tutaj",
    setup_guide_code_title: "Pobierz kod z {{provider}}",
    setup_guide_code_body: "Ten kod to hasło do aplikacji. Dzięki niemu Aster skopiuje Twoją pocztę bez Twojego prawdziwego hasła.",
    setup_guide_gmail_create: "Wpisz Aster jako nazwę aplikacji i wybierz Utwórz",
    setup_guide_yahoo_create: "W sekcji Połączenia zewnętrzne wybierz Utwórz hasło aplikacji",
    setup_guide_yahoo_generate: "Wpisz Aster i wybierz Wygeneruj hasło",
    setup_guide_icloud_open: "Wybierz Hasła do aplikacji",
    setup_guide_icloud_generate: "Wybierz Wygeneruj hasło do aplikacji i wpisz Aster",
    setup_guide_copy: "Skopiuj kod",
    setup_guide_example: "Wygląda tak: „{{example}}”",
    setup_guide_missing: "Nie możesz tego znaleźć? Twoje konto może nie zezwalać na hasła do aplikacji. Możesz użyć pliku z pocztą.",
    setup_guide_export_title: "Pobierz pocztę z {{provider}}",
    setup_guide_export_body: "Do tej części potrzebujesz komputera.",
    setup_guide_proton_get: "Pobierz narzędzie eksportu Proton Mail i otwórz je",
    setup_guide_proton_run: "Zaloguj się, wpisz B i naciśnij Enter, a potem wpisz yes i naciśnij Enter",
    setup_guide_proton_files: "Po zakończeniu zaimportuj pliki EML w Aster na tym komputerze",
    setup_guide_proton_button: "Pobierz narzędzie",
    setup_guide_other_find: "W ustawieniach starej poczty poszukaj opcji Eksportuj lub Pobierz",
    setup_guide_other_format: "Jeśli możesz wybrać format, wybierz MBOX lub EML",
    setup_guide_other_choose: "Po zakończeniu pobierania wybierz plik tutaj",
    setup_guide_outlook_body: "Zaloguj się do Microsoft i wybierz Akceptuj. Aster skopiuje Twoje stare e-maile.",
    setup_bring_title: "Przenieś starą pocztę",
    setup_bring_old_provider: "poprzedni dostawca",
    setup_bring_sign_in: "Zaloguj się przez {{provider}}",
    setup_bring_sign_in_body: "Skopiuj stare wiadomości z {{provider}} do Aster.",
    setup_bring_file: "Wybierz plik z pocztą",
    setup_bring_file_body: "Prześlij eksport poczty (plik MBOX lub EML) od {{provider}}.",
    setup_bring_started: "Import się rozpoczął. Będzie działać w tle.",
    setup_bring_storage: "Masz {{total}} GB poczty. Najpierw przeniesiemy 10 GB najnowszych wiadomości. Przejdź na wyższy plan, aby przenieść pozostałe {{rest}} GB.",
    setup_bring_see_plans: "Zobacz plany",
    setup_bring_not_now: "Nie teraz",
    setup_bring_change: "Wybierz innego dostawcę",
    setup_import_progress: "Importowanie {{done}} z {{total}} wiadomości",
    setup_bring_email: "Twój adres {{provider}}",
    setup_bring_password_hint: "Twoje zwykłe hasło tutaj nie zadziała.",
    setup_bring_connect: "Połącz {{provider}}",
    setup_bring_limit:
      "Twój plan nie obejmuje kolejnego połączonego konta. Zamiast tego możesz wybrać plik poczty.",
    setup_bring_sign_in_failed: "Nie udało się połączyć konta. Spróbuj ponownie.",
    setup_bring_password_refused:
      "To hasło nie zostało przyjęte. Utwórz hasło aplikacji i wklej je tutaj.",
    setup_bring_failed: "Nie udało się połączyć. Sprawdź adres i hasło aplikacji, a potem spróbuj ponownie.",
    setup_bring_popup: "Przeglądarka zablokowała okno logowania. Zezwól na wyskakujące okna i spróbuj ponownie.",
    setup_import_starting: "Rozpoczynanie importu",
    setup_import_done: "Import został zakończony",
    setup_mode_title: "Które wiadomości chcesz z {{provider}}?",
    setup_mode_all: "Wszystkie wiadomości",
    setup_mode_all_tip: "Stare wiadomości i wszystkie nowe.",
    setup_mode_new: "Tylko nowe wiadomości",
    setup_mode_new_tip: "Wiadomości, które przyjdą od teraz.",
    setup_mode_done: "Połączono z {{provider}}",
    setup_import_failed: "Import został zatrzymany. Połącz się ponownie, aby go wznowić.",
    setup_mail_title: "Skonfiguruj pocztę",
    setup_stage_keys: "Tworzenie kluczy szyfrowania",
    setup_stage_lock: "Zabezpieczanie kluczy Twoim hasłem",
    setup_stage_inbox: "Konfigurowanie skrzynki odbiorczej",
    setup_mail_subtitle: "To nasze zalecane ustawienia. Zmień dowolne z nich.",
    setup_mail_images: "Blokuj obrazy zdalne",
    setup_mail_images_tip: "Nadawcy nie wiedzą, kiedy otwierasz ich wiadomość.",
    setup_mail_notify: "Powiadomienia",
    setup_mail_notify_tip: "Dowiedz się, gdy przyjdzie nowa poczta.",
    setup_mail_conversation: "Widok konwersacji",
    setup_mail_conversation_tip: "Odpowiedzi są grupowane z pierwszą wiadomością.",
    setup_mail_undo: "Cofnij wysłanie",
    setup_mail_undo_tip: "Popraw błąd po wysłaniu.",
    setup_mail_seconds: "{{count}} s",
    setup_mail_signature: "Podpis",
    setup_mail_signature_tip: "Dodaj podpis na końcu każdej wysyłanej wiadomości.",
    setup_mail_two_factor: "Logowanie dwuetapowe",
    setup_mail_two_factor_tip: "Prosi o kod przy logowaniu.",
    setup_mail_two_factor_now: "Skonfiguruj teraz",
    setup_alias_title: "Twoje aliasy",
    setup_alias_count: "Wykorzystano {{used}} z {{limit}}",
    setup_alias_help: "Alias to osobny adres dla sklepów i stron.",
    setup_alias_own: "Utwórz własny",
    setup_alias_remove_failed: "Nie udało się usunąć aliasu. Usuń go później w Ustawieniach.",
    setup_mail_later: "Możesz to w każdej chwili zmienić w Ustawieniach.",
    setup_mail_continue: "Użyj tych ustawień",
    onboarding_address_label: "Twój adres Aster",
    onboarding_address_subtitle:
      "Wybierz swój adres. Jedno konto Aster do wszystkich usług Aster.",
    install_limit_sign_in_desc: "Użyj konta, które już masz.",
    install_limit_upgrade_desc:
      "Płatne plany pozwalają utworzyć więcej kont na tym urządzeniu. Zaloguj się, a potem wybierz plan.",
    sign_up_temporarily_unavailable:
      "Rejestracja jest tymczasowo niedostępna. Spróbuj ponownie za kilka minut.",
    account_created_sign_in_pending:
      "Twoje konto jest gotowe, ale nie jesteś jeszcze zalogowany. Zapisz kody odzyskiwania, a potem kontynuuj, aby się zalogować.",
    contact_support: "skontaktować się z pomocą techniczną",
    recovery_email_verified: "Zapasowy e-mail zweryfikowany",
    recovery_email_verified_desc:
      "Twój adres e-mail do odzyskiwania jest zweryfikowany i powiązany z kontem.",
    verification_failed: "Nie udało się zweryfikować adresu e-mail.",
    verification_failed_desc:
      "Ten link wygasł lub jest już nieważny. Wyślij nowy e-mail weryfikacyjny z ustawień konta.",
    go_to_inbox: "Przejdź do skrzynki",
    end_to_end_encrypted: "Szyfrowanie end-to-end",
    browser_login_title: "Zaloguj się w przeglądarce",
    browser_login_desc:
      "Otwórz Aster Mail w przeglądarce, przejdź do Ustawień i wprowadź ten kod, aby połączyć telefon.",
    browser_login_expires_in: "Wygasa za ",
    browser_login_generate_new: "Wygeneruj nowy kod",
    browser_login_sign_in_password: "Zaloguj się hasłem",
    log_in: "Zaloguj się",
    welcome_subtitle:
      "Nowoczesny e-mail, zaszyfrowany dla Ciebie i nieczytelny dla wszystkich innych.",
    email_copied: "E-mail skopiowany",
    pair_device_cancel: "Anuluj",
    pair_device_failed:
      "Nie udało się dokończyć parowania. Zacznij od nowa w aplikacji desktopowej. Twoje konto nie zostało zmienione.",
    device_code_title: "Połącz to urządzenie",
    device_code_for_account:
      "Aby zalogować się na {{email}}, zatwierdź ten kod z tego konta. Jeśli zatwierdzisz go z innego konta, zalogujesz się na tamto konto.",
    device_code_any_account:
      "Ten kod loguje Cię na konto, z którego go zatwierdzisz.",
    device_code_instruction:
      "Wprowadź ten kod na app.astermail.org/link-device, aby połączyć konto.",
    device_code_copy: "Kopiuj kod",
    device_code_open_browser: "Otwórz przeglądarkę",
    device_code_expired: "Ten kod wygasł.",
    device_code_expired_description:
      "Ten kod wygasł. Uzyskaj nowy z aplikacji desktopowej.",
    device_code_get_new: "Uzyskaj nowy kod",
    device_code_waiting: "Oczekiwanie na potwierdzenie",
    device_code_expires_in: "Wygasa za",
    link_device_title: "Połącz urządzenie",
    link_device_enter_code:
      "Wprowadź kod łączenia wyświetlony w aplikacji, którą łączysz.",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "Kontynuuj",
    link_device_confirm_prompt: "Czy chcesz połączyć to urządzenie z kontem?",
    link_device_confirm_button: "Połącz urządzenie",
    link_device_confirming: "Łączenie urządzenia...",
    link_device_cancel: "Anuluj",
    link_device_desktop: "Nowe urządzenie",
    link_device_extension: "Rozszerzenie przeglądarki",
    link_device_extension_grant_notice:
      "Połączenie daje Aster Companion na urządzeniu {{device}} dostęp do adresów i aliasów konta {{email}}, aby mógł wpisywać je na stronach i tworzyć nowe aliasy.",
    device_fingerprint: "Odcisk urządzenia",
    device_fingerprint_copy: "Kopiuj odcisk urządzenia",
    link_device_grant_notice:
      "Połączenie daje aplikacji na urządzeniu {{device}} pełny dostęp do konta {{email}}, w tym do poczty i kluczy szyfrowania.",
    link_device_own_device_warning:
      "Kontynuuj tylko wtedy, gdy ten proces został rozpoczęty przez Ciebie w aplikacji Aster na własnym urządzeniu. Jeśli ten kod pochodzi od innej osoby, nie łącz urządzenia.",
    link_device_fingerprint_enter:
      "Wprowadź odcisk urządzenia wyświetlony w aplikacji, którą łączysz. Niektóre aplikacje nazywają go kodem weryfikacyjnym.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "To nie zgadza się z urządzeniem dla tego kodu łączenia. Porównaj każdy znak z aplikacją, którą łączysz, i spróbuj ponownie. Jeśli nadal się nie zgadza, nie łącz urządzenia.",
    link_device_fingerprint_link_mismatch:
      "Link, który otworzył tę stronę, należy do innego urządzenia niż ten kod łączenia, więc nie możesz tutaj połączyć urządzenia. Uzyskaj nowy kod w aplikacji, którą łączysz, i spróbuj ponownie.",
    link_device_update_required:
      "Zaktualizuj Aster na urządzeniu, które chcesz połączyć, i spróbuj ponownie.",
    link_device_update_desktop:
      "Jeśli aplikacja go nie pokazuje, wybierz w niej Zweryfikuj to urządzenie. Jeśli aplikacja nie ma tej opcji, zaktualizuj ją i spróbuj ponownie.",
    device_code_fingerprint_required_hint:
      "Przeglądarka prosi o ten odcisk urządzenia, zanim połączy urządzenie.",
    device_code_verify_toggle: "Zweryfikuj to urządzenie",
    link_device_fingerprint_hint:
      "Wpisz kod weryfikacyjny widoczny na nowym urządzeniu. W aplikacji na komputer wybierz Zweryfikuj to urządzenie, aby go wyświetlić.",
    link_device_fingerprint_incomplete:
      "Aby połączyć urządzenie, wpisz pełny kod weryfikacyjny z nowego urządzenia.",
    device_code_fingerprint_hint:
      "Aby połączyć to urządzenie, wpisz ten kod na urządzeniu, na którym już się zalogowano.",
    link_device_change_account: "Zmień konto",
    link_device_choose_account: "Wybierz konto",
    link_device_choose_account_description: "Aby połączyć nowe urządzenie",
    link_device_choose_account_note:
      "Twoje klucze szyfrowania pozostają zaszyfrowane podczas przesyłania między Twoimi urządzeniami.",
    link_device_use_another_account: "Użyj innego konta",
    link_device_use_this_account: "Użyj tego konta",
    link_device_other_accounts: "Przełącz na inne konto",
    hub_accounts_or_password: "Lub zaloguj się hasłem",
    hub_account_password_required: "Wymagane hasło",
    hub_account_link_failed:
      "Aby kontynuować na tym koncie, wprowadź jego hasło.",
    link_device_success: "Urządzenie połączone",
    link_device_success_description:
      "Twoje urządzenie jest teraz połączone. Możesz zamknąć tę kartę.",
    link_device_invalid_code:
      "Kod połączenia ma 8 znaków. Sprawdź kod i spróbuj ponownie.",
    link_device_expired_code:
      "Ten kod wygasł lub nie pasuje. Użyj aktualnego kodu z aplikacji, którą łączysz.",
    link_device_failed:
      "Nie udało się połączyć urządzenia. Zacznij od nowa i spróbuj ponownie. Twoje konto nie zostało zmienione.",
    link_keys_locked_title: "Twój pęk kluczy jest zablokowany",
    link_keys_locked_description:
      "Aster Mail przechowuje klucze tego urządzenia w systemowym pęku kluczy i nie może go otworzyć. Odblokuj pęk kluczy i spróbuj ponownie.",
    link_device_again: "Połącz to urządzenie ponownie",
    link_keys_no_keyring_title: "Brak dostępnego pęku kluczy",
    link_keys_no_keyring_description:
      "Aster Mail potrzebuje systemowego pęku kluczy, aby chronić klucze tego urządzenia, i nie może w nim zapisać danych. Upewnij się, że pęk kluczy jest skonfigurowany i odblokowany, a następnie spróbuj ponownie. W systemie Linux użyj GNOME Keyring, KWallet lub KeePassXC z włączoną usługą Secret Service.",
    link_keys_failed_title: "Klucze tego urządzenia nie są gotowe",
    link_keys_failed_description:
      "Aster Mail nie może przygotować kluczy potrzebnych do połączenia tego urządzenia. Spróbuj ponownie, a jeśli problem się powtarza, skontaktuj się z pomocą techniczną i podaj poniższy identyfikator.",
    link_code_offline_title: "Brak połączenia z Aster Mail",
    link_code_offline_description:
      "To urządzenie nie może się połączyć, aby pobrać kod połączenia. Sprawdź połączenie z internetem i spróbuj ponownie.",
    link_code_rate_limited_title: "Zbyt wiele prób",
    link_code_rate_limited_description: "Odczekaj minutę i spróbuj ponownie.",
    link_code_failed_title: "Nie można uzyskać kodu połączenia",
    link_code_failed_description:
      "Aster Mail nie może teraz utworzyć kodu dla tego urządzenia. Spróbuj ponownie, a jeśli problem się powtarza, skontaktuj się z pomocą techniczną i podaj poniższy identyfikator.",
    link_device_try_again:
      "To nie zadziałało. Zacznij od nowa i spróbuj ponownie.",
    trust_this_device_30_days: "Ufaj temu urządzeniu przez 30 dni",
    passkey_sign_in: "Zaloguj się kluczem dostępu",
    use_another_method: "Użyj innej metody weryfikacji",
    webauthn_not_supported:
      "Ta przeglądarka nie obsługuje kluczy bezpieczeństwa. Spróbuj z inną przeglądarką lub zaloguj się hasłem.",
    username_taken_during_signup:
      "Ten adres został zajęty podczas rejestracji. Wybierz inną nazwę użytkownika, aby kontynuować.",
    username_check_rate_limited:
      "Sprawdzono zbyt wiele adresów. Spróbuj ponownie później.",
    username_in_use: "Ta nazwa użytkownika jest już zajęta. Spróbuj innej.",
    plan_selection_title: "Wybierz plan",
    plan_selection_subtitle:
      "Wybierz plan, który Ci odpowiada. Możesz zmienić lub anulować w dowolnym momencie.",
    plan_continue_as_free: "Kontynuuj jako Free",
    academic_offer_sent:
      "Link weryfikacyjny wysłany na {{ email }}. Po kliknięciu kod pojawi się w Ustawieniach, w sekcji Rozliczenia.",
    academic_offer_headline: "Student lub dziennikarz?",
    academic_offer_subline:
      "30% zniżki na Star, Nova i Supernova przez rok. Studenci: podaj uczelniany e-mail, a wyślemy link weryfikacyjny.",
    academic_offer_cta: "Wyślij link weryfikacyjny",
    academic_offer_not_now: "Nie teraz",
    academic_offer_journalist_link: "Jestem dziennikarzem",
    academic_offer_student_link: "Jestem studentem",
    academic_offer_sent_title: "Sprawdź skrzynkę",
    academic_offer_continue: "Kontynuuj",
    academic_offer_j_step1: "Dokończ zakładanie konta",
    academic_offer_j_step2:
      "Napisz na hello@aster.me, załączając legitymację prasową, stronę redakcji lub linki do artykułów",
    academic_offer_j_step3:
      "Twój kod 30% pojawi się w Ustawieniach, w sekcji Rozliczenia",
    plan_star_description:
      "Więcej miejsca, więcej aliasów i do 5 własnych domen.",
    plan_nova_description:
      "Więcej miejsca, własne domeny i nieograniczone aliasy.",
    plan_supernova_description:
      "Maksymalne miejsce, wszystko bez limitu i dedykowane wsparcie.",
    plan_duo_description:
      "Współdzielona szyfrowana przestrzeń i jeden rachunek dla dwóch osób.",
    plan_family_description:
      "Współdzielona szyfrowana przestrzeń i jeden rachunek dla maksymalnie 6 osób.",
    plan_starter_description:
      "Więcej miejsca i aliasów do codziennego użytku osobistego.",
    plan_pro_description:
      "Duża przestrzeń i aliasy dla zaawansowanych użytkowników.",
    plan_view_full_features: "Zobacz pełną listę funkcji",
    plan_footer_reassurance:
      "Wszystkie plany obejmują szyfrowanie z zerowym dostępem, brak reklam i 30-dniową gwarancję zwrotu pieniędzy. Zmień lub anuluj w dowolnym momencie.",
    plan_recommended: "Polecany",
    plan_select: "Wybierz",
    plan_loading: "Ładowanie planów...",
    verification_success_title: "E-mail zweryfikowany",
    verification_success_desc:
      "Twój e-mail odzyskiwania został zweryfikowany. Możesz zamknąć tę kartę i wrócić do innego okna.",
    close_this_tab: "Zamknij tę kartę",
    last_updated: "Ostatnia aktualizacja: {{date}}",
    backup_email_placeholder: "zapasowy@email.com",
    remove_photo: "Usuń zdjęcie",
    captcha_load_failed:
      "Nie udało się załadować kontroli bezpieczeństwa. Sprawdź połączenie lub blokadę treści i spróbuj ponownie.",
    academic_verified_signin_note:
      "Status studenta zweryfikowany. Zaloguj się, a zniżka 30% zostanie naliczona przy płatności.",
    academic_failed_signin_note:
      "Ten link weryfikacyjny wygasł lub został już użyty. Zaloguj się i poproś o nowy w ustawieniach Płatności.",
    link_device_upgrade_required_toast:
      "Powiązanie urządzenia Bridge wymaga planu Star lub wyższego. Ulepsz plan, aby kontynuować.",
    link_device_upgrade_title: "Ulepsz plan, aby powiązać to urządzenie",
    link_device_upgrade_description:
      "Połączenie Bridge na komputerze z Twoim kontem wymaga planu Star lub wyższego. Wybierz plan poniżej, a urządzenie zostanie powiązane po płatności.",
    link_device_already_linked:
      "To urządzenie jest już powiązane z innym kontem. Najpierw usuń tam powiązanie i spróbuj ponownie.",
    link_device_rate_limited:
      "Zbyt wiele prób. Odczekaj około minuty i spróbuj ponownie.",
    link_device_account_suspended:
      "To konto jest zawieszone, więc nie można teraz powiązać nowych urządzeń. Aby rozwiązać ten problem, skontaktuj się z pomocą techniczną.",
    link_device_step_up_canceled:
      "Zamknięto weryfikację tożsamości, więc urządzenie nie jest jeszcze połączone. Aby je połączyć, ponownie wybierz Połącz urządzenie.",
    plan_academic_discount_note:
      "Zniżka 30% zostanie zastosowana automatycznie przy płatności, gdy Twój e-mail zostanie zweryfikowany.",
    plan_referral_discount_note:
      "Zniżka za polecenie zostanie zastosowana automatycznie przy płatności.",
    plan_referral_discount_percent_note:
      "Twoja zniżka za polecenie {{percent}}% jest już uwzględniona poniżej.",
    academic_verified_title: "Zweryfikowano",
    academic_verified_body:
      "Twoja zniżka studencka 30% jest potwierdzona. Otwieramy plany...",
    academic_verified_continue: "Wybierz plan",
    academic_offer_sending_title: "Wysyłamy link weryfikacyjny",
    academic_offer_sending_body:
      "Wysyłamy link weryfikacyjny do zniżki 30% na adres {{ email }}.",
    offer_welcome_badge_student: "30% zniżki dla studentów",
    offer_welcome_badge_journalist: "30% zniżki dla dziennikarzy",
    offer_welcome_headline: "Odbierz 30% zniżki",
    offer_welcome_subline_student:
      "Załóż darmowe konto, a następnie zweryfikuj studencki e-mail, aby przez 12 miesięcy otrzymać 30% zniżki na dowolny płatny plan.",
    offer_welcome_subline_journalist:
      "Załóż darmowe konto, a następnie zweryfikuj akredytację prasową, aby przez 12 miesięcy otrzymać 30% zniżki na dowolny płatny plan.",
  },
  passkeys: {
    window_prompt_title: "Kontynuuj w nowym oknie",
    window_prompt_message:
      "Ta przeglądarka nie może użyć Twojego klucza dostępu na tej stronie. Aby zakończyć, kontynuuj w oknie Aster Mail pod adresem app.astermail.org.",
    relay_title: "Potwierdź kluczem dostępu",
    relay_body:
      "{{app}} prosi o potwierdzenie kluczem dostępu lub kluczem bezpieczeństwa. Kontynuuj tylko wtedy, gdy ta czynność została rozpoczęta przez Ciebie w {{app}}.",
    relay_unavailable:
      "Aby użyć klucza dostępu, otwórz to okno z aplikacji Aster. Możesz zamknąć to okno.",
    relay_done: "Możesz zamknąć to okno.",
    passkey_setup_cancelled: "Konfiguracja klucza dostępu anulowana.",
    security_key_not_found:
      "Uwierzytelnianie zostało anulowane albo na tym urządzeniu nie ma dostępnego uwierzytelniacza.",
    no_platform_authenticator:
      "Windows Hello nie jest skonfigurowane na tym urządzeniu. Przejdź do Ustawień systemu Windows > Konta > Opcje logowania, aby dodać PIN, odcisk palca lub rozpoznawanie twarzy.",
    saved_to_password_manager:
      "Klucz dostępu zapisany w Twoim menedżerze haseł. Aby zamiast tego użyć Windows Hello, zamknij okno menedżera haseł, gdy się pojawi.",
    passkey_hint:
      "Używa Windows Hello, Face ID lub Touch ID. Jeśli otworzy się Twój menedżer haseł, możesz tam zapisać klucz lub wstrzymać rozszerzenie, aby użyć Windows Hello bezpośrednio.",
    security_key_hint:
      "Dodaje drugi składnik uwierzytelnienia za pomocą Windows Hello, YubiKey lub menedżera haseł.",
    section_title: "Klucze dostępu i klucze bezpieczeństwa",
    section_description:
      "Klucze dostępu pozwalają logować się szybko i bezpiecznie za pomocą biometrii lub kodu PIN urządzenia. Klucze bezpieczeństwa używają uwierzytelniania urządzenia jako drugiego składnika.",
    add_passkey: "Dodaj klucz dostępu",
    add_security_key: "Dodaj klucz bezpieczeństwa",
    no_passkeys: "Nie zarejestrowano kluczy dostępu ani kluczy bezpieczeństwa",
    passkey_badge: "Klucz dostępu",
    security_key_badge: "Klucz bezpieczeństwa",
    registered: "Dodano",
    last_used: "Ostatnio użyty",
    never_used: "Nigdy nie użyty",
    remove: "Usuń",
    delete_passkey_title: "Usunąć klucz dostępu?",
    delete_passkey_description:
      '"{{name}}" zostanie usunięty z Twojego konta. Nie będzie już można logować się za jego pomocą.',
    delete_security_key_title: "Usunąć klucz bezpieczeństwa?",
    other_devices_signed_out:
      "Aster wylogował Cię na innych urządzeniach. Aby ich znowu użyć, zaloguj się i potwierdź kluczem bezpieczeństwa.",
    remove_last_key_step_up_title: "Usunąć ostatni klucz bezpieczeństwa?",
    remove_last_key_step_up_description:
      "To ostatni drugi składnik logowania na Twoim koncie. Aby go usunąć, wprowadź hasło.",
    delete_security_key_description:
      '"{{name}}" zostanie usunięty z Twojego konta. Nie będzie już działać jako drugi składnik.',
    removed: "Usunięto klucz dostępu",
    register_success: "Zarejestrowano klucz dostępu",
    registering: "Rejestrowanie…",
    not_supported:
      "Twoja przeglądarka nie obsługuje kluczy dostępu. Użyj nowszej przeglądarki, na przykład Chrome, Safari lub Firefox.",
    sign_in_with_passkey: "Zaloguj się kluczem dostępu",
    authenticating: "Uwierzytelnianie…",
    vault_needs_password:
      "Wpisz hasło, aby po raz pierwszy odszyfrować swój sejf.",
    unnamed_passkey: "Klucz dostępu",
    unnamed_security_key: "Klucz bezpieczeństwa",
    rename: "Zmień nazwę",
    rename_saved: "Nazwa zaktualizowana",
    rename_unavailable:
      "Nazwa nie została zmieniona, ponieważ zmiana nazwy jest obecnie niedostępna. Spróbuj ponownie później.",
    name_not_saved:
      "Klucz został dodany, ale jego nazwa nie została zapisana. Możesz nadać mu nazwę później, gdy zmiana nazwy będzie dostępna.",
  },
  errors: {
    sending_limited: "Wysyłanie jest ograniczone",
    sending_limited_body:
      "Ograniczyliśmy wysyłanie z tego konta na czas sprawdzania nietypowej aktywności. Nadal możesz czytać, przeszukiwać i eksportować całą swoją pocztę.",
    sending_limited_body_verify:
      "Ograniczyliśmy wysyłanie z tego konta na czas sprawdzania nietypowej aktywności. Nadal możesz czytać, przeszukiwać i eksportować całą swoją pocztę. Przejście na płatny plan weryfikuje konto i ponownie włącza wysyłanie.",
    sending_limited_verify_action: "Ulepsz, aby zweryfikować",
    alias_removed_for_safety: "Usunięto ze względów bezpieczeństwa",
    alias_removed_for_safety_body:
      "Ten alias został usunięty, ponieważ wyglądało na to, że można go użyć do podszywania się pod inną osobę.",
    alias_sending_disabled:
      "Wysyłanie z tego aliasu jest wyłączone. Aby z niego wysyłać, najpierw włącz wysyłanie.",
    auth_salt_collision:
      "Logowanie zostało przerwane, ponieważ serwer wysłał niebezpieczną wartość, więc nic nie zostało odblokowane. Skontaktuj się z pomocą, zanim spróbujesz ponownie.",
    legacy_login_salt_new_device:
      "Aby dokończyć aktualizację zabezpieczeń konta, zaloguj się na urządzeniu, na którym używasz już Aster. Jeśli to niemożliwe, zresetuj hasło za pomocą klucza odzyskiwania.",
    upload_too_large:
      "Przesyłane dane są za duże. Aby kontynuować, usuń plik lub zmniejsz jego rozmiar i spróbuj ponownie.",
    failed_remove_reaction: "Nie udało się usunąć reakcji. Spróbuj ponownie.",
    cannot_react_own_message: "Nie możesz zareagować na własną wiadomość.",
    cannot_react_draft:
      "Nie możesz zareagować na wersję roboczą ani zaplanowaną wiadomość.",
    cannot_react_spam_or_trash:
      "Nie możesz reagować na wiadomości w Spamie lub Koszu.",
    cannot_react_reply_to:
      "Nie możesz zareagować na wiadomość z adresem odpowiedzi.",
    cannot_react_too_many_recipients:
      "Nie możesz zareagować na wiadomość z ponad 20 odbiorcami.",
    cannot_react_bcc: "Nie możesz zareagować na wiadomość otrzymaną w UDW.",
    cannot_react_too_many_emojis:
      "Ta wiadomość ma już maksymalną liczbę reakcji.",
    cannot_react_limit:
      "Do wiadomości możesz dodać maksymalnie dwie reakcje. Aby dodać kolejną, usuń jedną ze swoich.",
    cannot_react_no_recipient:
      "Ta wiadomość nie ma nadawcy, do którego można wysłać reakcję.",
    cannot_react_require_encryption:
      "Gdy opcja Wymagaj szyfrowania jest włączona, nie możesz reagować na wiadomości od osób spoza Aster.",
    failed_send_reaction: "Nie udało się wysłać reakcji. Spróbuj ponownie.",
    reactions_disabled: "Reakcje są wyłączone w Twoich ustawieniach.",
    pending_email_verification:
      "Sprawdź swoją pocztę i kliknij link weryfikacyjny, aby aktywować to konto.",
    generic: "Coś poszło nie tak. Spróbuj ponownie.",
    network:
      "Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.",
    unauthorized:
      "Nie masz uprawnień do tej operacji. Jeśli uważasz, że to pomyłka, skontaktuj się z administratorem.",
    not_found:
      "Nie udało się tego znaleźć. Mogło zostać przeniesione lub usunięte.",
    validation: "Sprawdź wyróżnione pola i spróbuj ponownie.",
    server: "Coś poszło nie tak po naszej stronie. Spróbuj ponownie za chwilę.",
    timeout:
      "Upłynął limit czasu żądania. Sprawdź połączenie i spróbuj ponownie.",
    rate_limit: "Robisz to zbyt często. Odczekaj chwilę i spróbuj ponownie.",
    invalid_credentials:
      "Nieprawidłowy adres e-mail lub hasło. Spróbuj ponownie lub zresetuj hasło na astermail.org/reset.",
    invalid_credentials_new_domain:
      "Nieprawidłowy adres e-mail lub hasło. Jeśli nie masz jeszcze adresu @aster.me jako głównego, zaloguj się adresem @astermail.org lub @aster.cx.",
    session_expired: "Ta sesja dobiegła końca. Dla bezpieczeństwa zaloguj się ponownie.",
    try_again: "Spróbuj ponownie.",
    sign_in_domain_unsupported:
      "Zaloguj się adresem astermail.org lub aster.cx, którym się rejestrowałeś. Adresy w Twojej własnej domenie prowadzą do tego samego konta.",
    sign_in_domain_unsupported_new_domain:
      "Zaloguj się adresem aster.me, astermail.org lub aster.cx, którym się rejestrowałeś. Adresy w Twojej własnej domenie prowadzą do tego samego konta.",
    invalid_username: "Wpisz nazwę użytkownika o długości od 3 do 40 znaków.",
    enter_password: "Aby kontynuować, wpisz hasło.",
    password_too_long: "To hasło jest za długie. Użyj krótszego.",
    account_not_found:
      "Nie znaleziono konta o tej nazwie. Sprawdź pisownię lub zresetuj hasło na astermail.org/reset.",
    login_failed:
      "Nie udało się Cię zalogować. Spróbuj ponownie. Twoje konto nie jest zablokowane.",
    decrypt_failed:
      "To hasło nie odblokowało kluczy na tym urządzeniu. Spróbuj ponownie. Jeśli to nadal nie działa, użyj kodu odzyskiwania na astermail.org/reset. Dane na serwerze pozostają bez zmian.",
    send_limit_reached:
      "Osiągnięto dzienny limit wysyłania. Spróbuj ponownie za {{time}}. Wersja robocza jest zapisana.",
    ip_blocked:
      "Zbyt wiele nieudanych prób logowania. Odczekaj {{time}} i spróbuj ponownie. Konto nie jest zablokowane.",
    an_error_occurred: "Coś poszło nie tak. Spróbuj ponownie.",
    failed_to_block_sender:
      "Nie udało się zablokować tego nadawcy. Spróbuj ponownie.",
    failed_to_snooze:
      "Nie udało się odłożyć tej wiadomości. Spróbuj ponownie. Nadal jest w skrzynce odbiorczej.",
    ghost_alias_not_found: "Nie udało się znaleźć aliasu widmo dla tego wątku.",
    failed_to_resolve_ghost_alias:
      "Nie udało się wczytać aliasu widmo dla tego wątku. Spróbuj ponownie.",
    ghost_alias_rate_limit:
      "Wykorzystano wszystkie aliasy ghost na ten miesiąc. Aby utworzyć więcej, zmień plan na wyższy lub poczekaj do odnowienia limitu w przyszłym miesiącu.",
    ghost_alias_already_exists: "Ten ghost alias już istnieje na koncie.",
    failed_to_create_ghost_alias:
      "Nie udało się zapisać tego aliasu ghost. Spróbuj ponownie. Pozostałe aliasy są bez zmian.",
    ghost_expiry_extend_only:
      "Czas wygaśnięcia aliasu ghost możesz tylko przedłużyć, nie skrócić.",
    ghost_expiry_update_failed:
      "Nie udało się zaktualizować czasu wygaśnięcia. Spróbuj ponownie.",
    failed_to_activate_ghost_mode:
      "Nie udało się włączyć Ghost Mode. Spróbuj ponownie.",
    wrong_vault_password:
      "To hasło nie odblokowało Twoich kluczy na tym urządzeniu. Spróbuj ponownie. Jeśli nadal się nie udaje, użyj kodu odzyskiwania na astermail.org/reset. Twoje dane na serwerze pozostają bez zmian.",
    vault_tampered:
      "Zaszyfrowane dane na tym urządzeniu nie zgadzają się z tym, czego oczekuje Aster, co może wskazywać na ingerencję. Aby to sprawdzić, przejdź do Ustawienia > Prywatność i bezpieczeństwo. Jeśli ostrzeżenie powróci, napisz na hello@aster.me. Twoje dane na serwerze pozostają bez zmian.",
    vault_version_drift:
      "Aster aktualizuje Twoją zaszyfrowaną pamięć ze starszej wersji. Twoje dane są bezpieczne, a ta operacja wykona się tylko raz.",
    vault_missing_key:
      "Nie udało się znaleźć klucza urządzenia potrzebnego do odczytu tej pamięci. Aby ponownie powiązać to urządzenie, wyloguj się i zaloguj ponownie. Twoje dane na serwerze pozostają bez zmian.",
    wrong_folder_password:
      "Nieprawidłowe hasło folderu. Spróbuj ponownie. Folder pozostaje zablokowany.",
    folder_password_wait:
      "Zbyt wiele prób podania hasła folderu. Odczekaj {{time}} i spróbuj ponownie.",
    wrong_external_account_password:
      "Hasło do konta zewnętrznego nie pasuje. Sprawdź je w Ustawieniach i spróbuj ponownie. Zapisane połączenie pozostaje bez zmian.",
    decrypt_wrong_key:
      "To urządzenie nie ma odpowiedniego klucza, aby odczytać tę wiadomość. Wyloguj się i zaloguj ponownie. Twoja wiadomość jest bezpieczna na serwerze.",
    decrypt_corrupt_ciphertext:
      "Ta wiadomość jest na serwerze, ale została uszkodzona podczas pobierania. Odśwież i spróbuj ponownie. Jeśli problem się powtarza, napisz na hello@aster.me.",
    decrypt_sender_error:
      "Nadawca zaszyfrował tę wiadomość w formacie, którego Aster nie może odczytać. Poproś nadawcę o ponowne wysłanie. Pozostałe wiadomości nie są dotknięte.",
    metadata_undecryptable_change:
      "To urządzenie nie może otworzyć szczegółów tej wiadomości, więc Twoja zmiana nie zostaje zapisana. Aby ponownie wczytać klucze, wyloguj się i zaloguj ponownie. Twoja wiadomość na serwerze pozostaje bez zmian.",
    no_unsubscribe_method:
      "Ten nadawca nie dołączył nagłówka rezygnacji z subskrypcji. Aby się wypisać, użyj linku w wiadomości lub oznacz ją jako spam.",
    invalid_unsubscribe_address:
      "Adres rezygnacji od tego nadawcy jest nieprawidłowy. Aby się wypisać, użyj linku w wiadomości.",
    tor_unsupported_platform:
      "Tor nie jest dostępny w Aster Mail. Aby korzystać z Tor, otwórz Aster Mail w Tor Browser.",
    tor_native_only:
      "Tor nie jest dostępny w Aster Mail. Aby korzystać z Tor, otwórz Aster Mail w Tor Browser.",
    tor_plugin_missing:
      "Tor nie jest dostępny w Aster Mail. Aby korzystać z Tor, otwórz Aster Mail w Tor Browser.",
    cdn_relay_misconfigured:
      "Przekaźnik CDN nie jest skonfigurowany w tej kompilacji. Przełącz się na połączenie bezpośrednie w Ustawieniach. Jeśli potrzebujesz pomocy, napisz na hello@aster.me.",
    device_repair_required:
      "Brakuje klucza tego urządzenia. Sparuj urządzenie ponownie z aplikacji na komputer. Twoje konto i dane pozostają bez zmian.",
    device_challenge_mismatch:
      "Weryfikacja tożsamości tego urządzenia nie zgadza się, co może wskazywać na ingerencję. Sparuj urządzenie ponownie z aplikacji na komputer, a jeśli ostrzeżenie powróci, napisz na hello@aster.me.",
    metadata_migration_stalled:
      "Nie udało się dokończyć aktualizacji lokalnej pamięci mimo kilku prób. Sprawdź połączenie i ponownie otwórz Aster. Twoja poczta na serwerze jest bezpieczna.",
    failed_to_queue_email:
      "Nie udało się dodać tej wiadomości do kolejki wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_send_queued:
      "Nie udało się wysłać tej wiadomości. Spróbuj ponownie. Szkic jest zapisany.",
    failed_to_send_external_queued:
      "Nie udało się wysłać tej wiadomości przez połączone konto zewnętrzne. Spróbuj ponownie. Szkic jest zapisany.",
    authentication_failed:
      "Nie udało się Cię zalogować. Spróbuj ponownie. Twoje konto nie jest zablokowane.",
    failed_to_snooze_email:
      "Nie udało się odłożyć tej wiadomości. Spróbuj ponownie. Nadal jest w skrzynce odbiorczej.",
    failed_to_snooze_emails:
      "Nie udało się odłożyć tych wiadomości. Spróbuj ponownie.",
    failed_to_unsnooze_email:
      "Nie udało się przywrócić tej wiadomości do skrzynki odbiorczej. Spróbuj ponownie.",
    failed_to_list_snoozed:
      "Nie udało się wczytać odłożonych wiadomości. Spróbuj ponownie. Są bezpieczne na serwerze.",
    auth_required: "Zaloguj się, aby kontynuować.",
    no_permission:
      "Nie masz uprawnień do tej operacji. Jeśli uważasz, że to pomyłka, skontaktuj się z administratorem.",
    invalid_request:
      "Nie udało się przetworzyć tego żądania. Odśwież stronę i spróbuj ponownie.",
    conflict:
      "Ten element został najpierw zmieniony w innym miejscu. Odśwież, aby zobaczyć najnowszą wersję.",
    rate_limited: "Robisz to zbyt często. Odczekaj chwilę i spróbuj ponownie.",
    internal_error:
      "Coś poszło nie tak po naszej stronie. Spróbuj ponownie za chwilę.",
    connection_failed:
      "Nie udało się połączyć z serwerem. Sprawdź połączenie i spróbuj ponownie.",
    request_timeout:
      "Upłynął limit czasu żądania. Sprawdź połączenie i spróbuj ponownie.",
    unexpected_error: "Coś poszło nie tak. Spróbuj ponownie.",
    encryption_keys_not_loaded:
      "Twoje prywatne klucze są zablokowane na tym urządzeniu. Aby je odblokować, wpisz hasło. Klucze na serwerze pozostają bez zmian.",
    session_expired_reenter:
      "Twoja sesja się zakończyła. Aby kontynuować, wpisz hasło. Twoja praca jest zapisana.",
    encryption_keys_unavailable:
      "Twoje prywatne klucze są zablokowane na tym urządzeniu. Aby je odblokować, wpisz hasło. Klucze na serwerze pozostają bez zmian.",
    crypto_module_unavailable:
      "Nie udało się wczytać szyfrowania na tym urządzeniu. Odśwież stronę. Jeśli to się powtarza, sprawdź połączenie.",
    ratchet_key_generation_failed:
      "Nie udało się utworzyć kluczy szyfrowania na tym urządzeniu, więc konto nie zostało utworzone. Spróbuj ponownie, a jeśli to się powtarza, odśwież stronę.",
    session_expired_send:
      "Sesja zakończyła się przed wysłaniem tej wiadomości. Aby ją wysłać, zaloguj się ponownie. Wersja robocza jest zapisana.",
    send_verification_required:
      "Ukończ weryfikację, aby wysłać tę wiadomość. Wersja robocza została zapisana.",
    failed_encrypt_envelope:
      "Nie udało się zabezpieczyć tej wiadomości do wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    pgp_attachments_too_large:
      "Załączniki są zbyt duże, aby zaszyfrować je kluczem PGP odbiorcy. Aby wysłać tę wiadomość, ogranicz łączny rozmiar załączników do mniej niż {{size}}. Szkic jest zapisany.",
    failed_pgp_encrypt:
      "Nie udało się zaszyfrować tej wiadomości kluczem PGP odbiorcy. Spróbuj ponownie. Szkic jest zapisany.",
    no_authenticated_account:
      "Na tym urządzeniu nie znaleziono zalogowanego konta. Zaloguj się, aby kontynuować.",
    daily_limit_reached:
      "Osiągnięto dzienny limit wysyłania. Spróbuj ponownie za {{time}}. Wersja robocza jest zapisana.",
    that_provider: "tej domenie",
    too_many_recipients:
      "Ta wiadomość ma zbyt wielu odbiorców. Twoje konto może wysyłać do {{max}} odbiorców naraz, a ten limit rośnie w ciągu pierwszego tygodnia. Wyślij ją w mniejszych partiach. Wersja robocza jest zapisana.",
    recipient_concentration:
      "Osiągnięto godzinowy limit wysyłania na adresy w domenie {{domain}}. Wysyłanie tak wielu wiadomości naraz do jednego dostawcy powoduje blokowanie naszych serwerów pocztowych. Spróbuj ponownie za {{time}}. Wersja robocza jest zapisana.",
    attachments_too_large:
      "Te załączniki mają łącznie ponad {{size}}, czyli więcej niż limit jednej wiadomości w Twoim planie. Aby ją wysłać, usuń lub zmniejsz plik. Wersja robocza jest zapisana.",
    too_many_attachments:
      "Ta wiadomość ma ponad {{max}} załączników, czyli więcej niż limit jednej wiadomości. Aby ją wysłać, usuń część załączników. Wersja robocza jest zapisana.",
    failed_send_email:
      "Nie udało się wysłać tej wiadomości. Spróbuj ponownie. Szkic jest zapisany.",
    cannot_send_no_keys:
      "Obowiązkowe szyfrowanie jest włączone, a Aster nie ma klucza dla {{recipients}}. Aby wysłać wiadomość, poproś o udostępnienie klucza lub wyłącz obowiązkowe szyfrowanie w Ustawieniach. Wersja robocza jest zapisana.",
    sender_address_refused:
      "Aster nie mógł wysłać tej wiadomości z adresu w polu Od. Aby ją wysłać, wybierz inny adres. Wersja robocza jest zapisana.",
    cannot_send_no_recipient_keys:
      "Obowiązkowe szyfrowanie jest włączone, a żaden z odbiorców nie ma zapisanego klucza. Aby wysłać wiadomość, poproś ich o udostępnienie klucza lub wyłącz obowiązkowe szyfrowanie w Ustawieniach. Wersja robocza jest zapisana.",
    recipient_keys_unavailable:
      "Brak klucza szyfrowania dla {{recipients}}. Sprawdź, czy adres jest poprawny, a następnie spróbuj ponownie. Wersja robocza jest zapisana.",
    recipient_not_on_aster:
      "Żadne konto Aster Mail nie używa adresu {{recipients}}. Sprawdź pisownię, a następnie spróbuj ponownie. Wersja robocza jest zapisana.",
    cannot_send_no_recovery_key:
      "Aster nie może jeszcze wysłać tej wiadomości, ponieważ konto odbiorcy nie ma kluczy do jej odczytania. Poproś go o otwarcie Aster na dowolnym urządzeniu lub o aktualizację aplikacji, aby odświeżyć klucze, a potem spróbuj ponownie. Wersja robocza jest zapisana.",
    message_password_too_weak:
      "Hasło wiadomości jest zbyt słabe, więc wiadomość nie została wysłana. Użyj co najmniej 12 znaków, w tym cyfry, symbolu lub wielkich i małych liter.",
    recipient_key_untrusted:
      "Klucz szyfrowania odbiorcy zmienił się, więc wiadomość nie została wysłana. Aby ją wysłać, potwierdź zmianę z tą osobą w inny sposób, a następnie wybierz Zaufaj nowemu kluczowi.",
    recipient_key_unconfirmed:
      "To urządzenie nie potwierdziło klucza szyfrowania odbiorcy, więc wiadomość nie została wysłana. Aby ją wysłać, spróbuj ponownie, porównaj odcisk klucza z tą osobą w inny sposób, a następnie wybierz Zaufaj kluczowi.",
    recipient_handshake_weaker:
      "Klucze szyfrowania odbiorcy zapewniają teraz słabszą ochronę niż wcześniej, więc wiadomość nie została wysłana. Poproś tę osobę o otwarcie Aster lub aktualizację aplikacji, a następnie spróbuj ponownie.",
    sent_copy_files_pending:
      "Wiadomość została wysłana, ale jej załączników nie ma jeszcze w folderze Wysłane. Otwórz ponownie Aster Mail później, aby dokończyć zapisywanie.",
    sent_copy_files_failed:
      "Wiadomość została wysłana, ale nie udało się zapisać jej załączników w folderze Wysłane.",
    sent_copy_keys_missing:
      "Twoje konto nie ma opublikowanych kluczy szyfrowania, więc kopia tej wiadomości w folderze Wysłane może nie otworzyć się na innych urządzeniach.",
    recipient_lane_key_refused:
      "Opublikowany klucz szyfrowania odbiorcy nie przeszedł weryfikacji, więc wiadomość nie została wysłana. Ponowne wysłanie nie zadziała, dopóki odbiorca nie otworzy Aster i nie opublikuje nowych kluczy. Wersja robocza została zapisana.",
    recipient_key_unchecked:
      "Numer bezpieczeństwa odbiorcy trzeba porównać ponownie, więc wiadomość nie została wysłana. Otwórz kontakt, wybierz numer bezpieczeństwa i porównaj numery. Wersja robocza jest zapisana.",
    recipient_verification_unreadable:
      "Nie można odczytać zapisanej weryfikacji numeru bezpieczeństwa odbiorcy na tym urządzeniu, więc wiadomość nie została wysłana. Otwórz kontakt, wybierz numer bezpieczeństwa, a potem usuń weryfikację. Wersja robocza została zapisana.",
    recipient_key_unreadable:
      "Zapisanego klucza szyfrowania odbiorcy nie można odczytać na tym urządzeniu, więc wiadomość nie została wysłana. Aby ją wysłać, potwierdź klucz z tą osobą w inny sposób, a następnie wybierz Zaufaj nowemu kluczowi.",
    conversation_state_unconfirmed:
      "Nie udało się potwierdzić najnowszego stanu szyfrowania tej rozmowy, więc wiadomość nie została wysłana. Sprawdź połączenie i spróbuj ponownie. Wersja robocza została zapisana.",
    conversation_state_storage_failed:
      "Nie udało się odczytać lub zapisać stanu szyfrowania tej rozmowy na tym urządzeniu, więc wiadomość nie została wysłana. Wyślij ją ponownie. Wersja robocza została zapisana.",
    conversation_state_busy:
      "Inne okno lub urządzenie zaktualizowało tę rozmowę podczas wysyłania, więc wiadomość nie została wysłana. Wyślij ją ponownie. Wersja robocza została zapisana.",
    recipient_bundle_unreadable:
      "Nie udało się odczytać opublikowanych kluczy szyfrowania odbiorcy, więc wiadomość nie została wysłana. Spróbuj ponownie później. Wersja robocza została zapisana.",
    conversation_state_missing:
      "Na serwerze brakuje stanu szyfrowania tej rozmowy, więc wiadomość nie została wysłana. Wyloguj się i zaloguj ponownie, aby go przywrócić. Wersja robocza została zapisana.",
    key_trust_check_failed:
      "Nie udało się sprawdzić kluczy szyfrowania odbiorców, więc wiadomość nie została wysłana. Sprawdź połączenie i spróbuj ponownie.",
    recipient_classification_unavailable:
      "Nie udało się potwierdzić sposobu dostarczenia wiadomości do {{recipients}}. Sprawdź połączenie i spróbuj ponownie.",
    failed_send_external:
      "Nie udało się wysłać tej wiadomości przez połączone konto zewnętrzne. Spróbuj ponownie. Szkic jest zapisany.",
    failed_queue_email:
      "Nie udało się dodać tej wiadomości do kolejki wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    no_active_account:
      "Na tym urządzeniu nie znaleziono zalogowanego konta. Zaloguj się, aby kontynuować.",
    failed_queue_reply:
      "Nie udało się dodać tej odpowiedzi do kolejki wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    no_recipients: "Przed wysłaniem dodaj co najmniej jednego odbiorcę.",
    failed_queue_forward:
      "Nie udało się dodać tego przekazania do kolejki wysyłki. Spróbuj ponownie. Szkic jest zapisany.",
    failed_send:
      "Nie udało się wysłać tej wiadomości. Spróbuj ponownie. Szkic jest zapisany.",
    send_unconfirmed:
      "Aster nie może potwierdzić, że ta wiadomość została wysłana. Zanim spróbujesz ponownie, sprawdź folder Wysłane. Szkic jest zapisany.",
    scheduled_unverifiable:
      "Nie można zweryfikować tej zaplanowanej wiadomości, więc możesz ją tylko anulować.",
    scheduled_may_have_sent:
      "Ten zaplanowany e-mail nie został anulowany, ponieważ mógł już zostać wysłany. Sprawdź folder Wysłane.",
    incorrect_password:
      "Nieprawidłowe hasło. Spróbuj ponownie. Twoje konto nie jest zablokowane.",
    no_keys_available:
      "Twoje prywatne klucze są zablokowane na tym urządzeniu. Aby je odblokować, wpisz hasło. Klucze na serwerze pozostają bez zmian.",
    session_expired_login: "Ta sesja dobiegła końca. Dla bezpieczeństwa zaloguj się ponownie.",
    saved_accounts_unavailable:
      "Aster nie może teraz odczytać zapisanych kont. Nadal są na tym urządzeniu.",
    session_identity_mismatch:
      "To urządzenie było zalogowane na inne konto, więc Aster Cię wylogował, aby konta pozostały oddzielone. Zaloguj się ponownie. Twoje dane pozostają bez zmian.",
    vault_rolled_back:
      "To urządzenie ma nowszą kopię Twoich kluczy szyfrowania niż ta wysłana przez serwer, więc Aster Mail nie użył starszej kopii. Zaloguj się ponownie. Jeśli problem będzie się powtarzał, skontaktuj się z pomocą techniczną.",
    key_material_unavailable:
      "Twoje prywatne klucze są zablokowane na tym urządzeniu. Aby je odblokować, wpisz hasło. Klucze na serwerze pozostają bez zmian.",
    storage_compromised:
      "Zaszyfrowane dane na tym urządzeniu nie odpowiadają temu, czego oczekuje Aster, co może wskazywać na manipulację. Wyloguj się i zaloguj ponownie. Jeśli ostrzeżenie się powtórzy, natychmiast skontaktuj się z hello@aster.me. Twoje dane na serwerze pozostają bez zmian.",
    registration_failed:
      "Rejestracja nie została ukończona i konto nie zostało utworzone. Zacznij od nowa i spróbuj ponownie.",
    registration_cancelled: "Rejestracja anulowana",
    authentication_failed_webauthn:
      "Nie udało się zalogować kluczem dostępu. Spróbuj ponownie lub użyj innej metody weryfikacji.",
    passkey_sign_in_not_found:
      "Logowanie kluczem dostępu zostało anulowane albo nie znaleziono klucza dostępu dla tego konta. Spróbuj ponownie lub użyj innej metody weryfikacji.",
    passkey_sign_in_timed_out:
      "Upłynął limit czasu logowania kluczem dostępu. Spróbuj ponownie i potwierdź na urządzeniu, gdy pojawi się prośba.",
    passkey_sign_in_not_supported:
      "Ta przeglądarka nie może używać kluczy dostępu na tej stronie. Spróbuj innej przeglądarki lub użyj innej metody weryfikacji.",
    authentication_cancelled: "Uwierzytelnianie anulowane",
    alias_empty: "Wpisz nazwę aliasu.",
    alias_too_short: "Użyj co najmniej 3 znaków.",
    alias_too_long: "Użyj maksymalnie 64 znaków.",
    alias_consecutive_dots: "Alias nie może zawierać dwóch kropek z rzędu.",
    alias_numeric_only: "Nazwa aliasu nie może składać się wyłącznie z cyfr.",
    alias_not_available: "Ten alias jest zajęty. Spróbuj innego.",
    alias_invalid_chars:
      "Używaj tylko liter, cyfr, kropek, podkreśleń i myślników.",
    domain_empty: "Wpisz nazwę domeny.",
    domain_too_long: "Ta domena jest za długa. Użyj krótszej.",
    domain_reserved:
      "Nie możesz tu użyć astermail.org ani aster.cx. Użyj innej domeny, którą posiadasz.",
    domain_reserved_new_domain:
      "Nie możesz tu użyć aster.me, astermail.org ani aster.cx. Użyj innej domeny, którą posiadasz.",
    domain_invalid_format: "Wpisz prawidłową domenę.",
    domain_www_prefix: "Wpisz swoją domenę bez www.",
    domain_invalid_label:
      "Jedna część tej domeny jest za długa lub za krótka. Sprawdź domenę i spróbuj ponownie.",
    domain_invalid_chars:
      "Ta domena zawiera niedozwolone znaki. Sprawdź pisownię i spróbuj ponownie.",
    address_empty: "Wpisz część adresu przed znakiem @.",
    address_too_short: "Wpisz co najmniej jeden znak.",
    address_too_long: "Użyj maksymalnie 64 znaków.",
    address_invalid_chars:
      "Używaj tylko liter, cyfr, kropek, podkreśleń i myślników.",
    address_consecutive_dots: "Adres nie może zawierać dwóch kropek z rzędu.",
    address_numeric_only: "Adres nie może składać się wyłącznie z cyfr.",
    max_accounts:
      "Jednocześnie możesz korzystać z maksymalnie {{max}} zalogowanych kont. Aby dodać kolejne, usuń jedno z nich.",
    account_already_added:
      "To konto jest już zalogowane na tym urządzeniu. Przełącz się na nie z menu kont.",
    client_upgrade_required:
      "Aby nadal korzystać z konta, zaktualizuj Aster Mail do najnowszej wersji.",
    failed_encrypt_draft:
      "Nie udało się bezpiecznie zapisać szkicu na tym urządzeniu. Spróbuj ponownie. Wpisany tekst nadal jest w edytorze.",
    failed_decrypt_draft:
      "Nie udało się otworzyć tej wersji roboczej na tym urządzeniu. Wyloguj się, zaloguj ponownie i spróbuj jeszcze raz.",
    version_conflict:
      "Ten element został najpierw zmieniony w innym miejscu. Odśwież, aby zobaczyć najnowszą wersję.",
    file_too_large:
      "Ten plik ma {{size}} MB, co przekracza limit {{limit}} MB. Użyj mniejszego pliku.",
    no_emails_in_mbox:
      "Ten plik MBOX nie zawiera czytelnych wiadomości. Użyj innego eksportu.",
    no_emails_in_pst:
      "Ten plik PST nie zawiera czytelnych wiadomości. Użyj innego eksportu.",
    no_data_in_csv:
      "Ten plik CSV nie zawiera żadnych wierszy. Użyj innego pliku.",
    email_skipped_size:
      "Wiadomość {{number}} została pominięta, ponieważ przekracza limit {{limit}} MB. Import pozostałych jest kontynuowany.",
    failed_parse_email:
      "Wiadomość {{number}} nie mogła zostać odczytana: {{error}}. Import pozostałych jest kontynuowany.",
    failed_parse_pst:
      "Nie udało się odczytać wiadomości z tego pliku PST: {{error}}. Zamiast tego wyeksportuj dane z Outlooka jako MBOX.",
    pst_conversion_required:
      "Aster nie może bezpośrednio odczytywać plików PST. Aby zaimportować wiadomości, wyeksportuj je z Outlooka jako MBOX lub jako pojedyncze pliki EML.",
    failed_parse_pst_file:
      "Nie udało się odczytać tego pliku PST: {{error}}. Wyeksportuj dane z klienta pocztowego jako MBOX i spróbuj ponownie.",
    no_valid_emails_csv:
      "W tym pliku CSV nie znaleziono nadających się do użycia e-maili. Plik musi zawierać kolumny takie jak from, to, subject, body i date. Sprawdź nagłówki i spróbuj ponownie.",
    failed_parse_csv:
      "Nie udało się odczytać tego pliku CSV: {{error}}. Sprawdź plik i spróbuj ponownie.",
    failed_parse_eml:
      "Nie udało się odczytać tego pliku EML: {{error}}. Sprawdź plik i spróbuj ponownie.",
    row_skipped:
      "Wiersz {{number}} został pominięty z powodu brakujących wymaganych pól. Import pozostałych jest kontynuowany.",
    emails_skipped_invalid:
      "Pominięto {{count}} wiadomości bez nadawcy lub treści. Pozostałe zostały zaimportowane.",
    unrecognized_format:
      "Aster nie może odczytać {{name}}. Obsługiwane formaty to MBOX, EML, CSV i PST. Zapisz plik w jednym z nich i spróbuj ponownie.",
    unknown_error: "Coś poszło nie tak. Spróbuj ponownie.",
    health_check_failed: "Diagnostyka nie została ukończona. Spróbuj ponownie.",
    unexpected_health_check_error:
      "Podczas diagnostyki wystąpił błąd. Spróbuj ponownie.",
    all_emails_rejected:
      "Pominięto wszystkie e-maile ({{count}}) w tym pliku, ponieważ w każdym brakowało nadawcy lub treści, więc niczego nie zaimportowano. Sprawdź eksport źródłowy i spróbuj ponownie.",
    post_quantum_unavailable:
      "Aster chroni wiadomości między kontami Aster szyfrowaniem postkwantowym, a {{recipients}} nie opublikował jeszcze kluczy postkwantowych. Poproś tę osobę o otwarcie Aster lub zaktualizowanie aplikacji i spróbuj ponownie. Twoja wersja robocza jest zapisana.",
    post_quantum_unverified:
      "Aster chroni wiadomości między kontami Aster szyfrowaniem postkwantowym, ale nie mógł potwierdzić kluczy postkwantowych odbiorcy {{recipients}}. Spróbuj ponownie za chwilę albo poproś tę osobę o otwarcie Aster. Twoja wersja robocza jest zapisana.",
    post_quantum_downgraded:
      "{{recipients}} publikuje klucze postkwantowe, ale Aster nie znalazł żadnego, który może potwierdzić dla tej wiadomości. Przyczyną może być problem serwera albo manipulacja przy pobieraniu kluczy. Spróbuj ponownie później. Twoja wersja robocza jest zapisana.",
    load_failed: "Nie udało się wczytać. Spróbuj ponownie.",
    data_integrity_failed:
      "Te dane nie przeszły kontroli integralności, więc nie zostały wczytane.",
    note_too_large: "Ta notatka jest za długa. Skróć ją i spróbuj ponownie.",
    number_out_of_range: "Wpisz liczbę całkowitą od {{min}} do {{max}}.",
    invalid_date: "Wpisz prawidłową datę.",
  },
  folder_retention: {
    title: "Automatyczne czyszczenie folderów",
    subtitle:
      "Automatycznie usuwaj stare wiadomości z folderu. Wiadomości oznaczone gwiazdką i przypięte zawsze pozostają.",
    add: "Dodaj automatyczne czyszczenie",
    empty_title: "Nie ma jeszcze folderów z automatycznym czyszczeniem",
    empty_description:
      "Wybierz folder i okres przechowywania, aby utrzymywał porządek automatycznie.",
    edit_title: "Automatyczne czyszczenie folderu",
    folder: "Folder",
    select_folder: "Wybierz folder",
    no_folders:
      "Najpierw utwórz własny folder, aby użyć automatycznego czyszczenia.",
    retention_period: "Usuwaj wiadomości starsze niż",
    days_suffix: "dni",
    mode: "Podczas czyszczenia",
    mode_trash: "Przenieś do kosza",
    mode_trash_hint: "Można odzyskać przez około 30 dni",
    mode_permanent: "Usuń trwale",
    mode_permanent_hint: "Nie można tego cofnąć",
    mode_archive: "Przenieś do archiwum",
    mode_archive_hint:
      "Znika ze skrzynki odbiorczej, ale zostaje zachowana i można ją odzyskać",
    enabled: "Włączone",
    preview_some:
      "Przy następnym uruchomieniu zostanie wyczyszczonych około {{count}} wiadomości.",
    preview_some_one:
      "Przy następnym uruchomieniu zostanie wyczyszczona {{count}} wiadomość.",
    preview_none: "Obecnie żadna wiadomość nie pasuje do tej reguły.",
    keeps_note: "Wiadomości oznaczone gwiazdką i przypięte zawsze pozostają.",
    save: "Zapisz",
    cancel: "Anuluj",
    delete: "Usuń",
    remove: "Usuń",
    permanent_confirm:
      "Trwale usunąć wiadomości starsze niż {{days}} dni w tym folderze? Nie można tego cofnąć.",
    summary_older_than: "Starsze niż {{days}} dni",
    summary_trash: "do kosza",
    summary_permanent: "trwale",
    summary_archive: "do archiwum",
    card_badge: "Automatyczne czyszczenie",
    disabled_badge: "Wyłączone",
    upgrade_title: "Automatyczne czyszczenie folderów to funkcja płatna",
    upgrade_body:
      "Przejdź na plan Star lub wyższy, aby czyścić foldery automatycznie.",
    save_failed:
      "Nie udało się zapisać reguły automatycznego czyszczenia. Spróbuj ponownie.",
    load_failed:
      "Nie udało się wczytać reguł automatycznego czyszczenia. Spróbuj ponownie.",
    deleted_toast: "Usunięto regułę automatycznego czyszczenia.",
    saved_toast: "Zapisano regułę automatycznego czyszczenia.",
  },
  mail_rules: {
    expr_empty_expression: "Wpisz wyrażenie przed zapisaniem.",
    expr_unterminated_string:
      "W jednej z wartości brakuje cudzysłowu zamykającego.",
    expr_unexpected_char: 'Znak "{{value}}" nie jest tutaj dozwolony.',
    expr_unexpected_token:
      '"{{value}}" nie pasuje w tym miejscu. Sprawdź pisownię, cudzysłowy i nawiasy.',
    expr_expected_rparen: "Brakuje nawiasu zamykającego.",
    expr_expected_field:
      "Wpisz tutaj nazwę pola, na przykład from.address, subject lub has_attachment.",
    expr_unknown_field:
      '"{{value}}" nie jest polem, którego możesz użyć. Spróbuj from.address, subject, body, has_attachment, spam_score lub date_received.',
    expr_too_many_sources:
      "Ta reguła może zawierać maksymalnie {{value}} źródeł.",
    expr_expected_operator:
      "Wpisz tutaj operator, na przykład is, contains, ends_with lub greater_than.",
    expr_expected_string:
      'Wpisz wartość w cudzysłowie, na przykład "example.com".',
    expr_expected_number: "Wpisz tutaj liczbę.",
    expr_invalid_number: "Ta liczba jest nieprawidłowa.",
    expr_expected_is: 'Oczekiwano tutaj słowa "is".',
    expr_expected_bool_value: "Wpisz tutaj true lub false.",
    expr_expected_bool_value_got:
      'Wpisz tutaj true lub false, a nie "{{value}}".',
    expr_expected_auth_value: "Wpisz tutaj pass, fail, none lub missing.",
    expr_expected_auth_value_got:
      'Wpisz tutaj pass, fail, none lub missing, a nie "{{value}}".',
    expr_expected_numeric_op:
      "Wpisz tutaj porównanie liczbowe, na przykład >, <, = lub equals.",
    expr_expected_date_op: "Wpisz tutaj older_than_days lub newer_than_days.",
    expr_expected_date_op_got:
      'Wpisz tutaj older_than_days lub newer_than_days, a nie "{{value}}".',
    expr_bad_address_op:
      'Operator "{{value}}" nie działa na polach adresu. Spróbuj is, contains, starts_with, ends_with, matches_domain lub matches_regex.',
    expr_bad_text_op:
      'Operator "{{value}}" nie działa na polach tekstowych. Spróbuj is, contains, starts_with, ends_with, is_empty lub matches_regex.',
    expr_bad_attachment_op:
      'Operator "{{value}}" nie działa na nazwach załączników. Spróbuj contains, ends_with lub matches_regex.',
    expr_unhandled_field: "Tego pola nie można tutaj użyć.",
    expr_misplaced_case_flag:
      "case_sensitive może występować tylko po wartości tekstowej w cudzysłowie.",
    expr_internal_error:
      "Nie udało się odczytać tego wyrażenia. Sprawdź składnię i spróbuj ponownie.",
    expr_server_rejected:
      "Nie można zapisać tej części wyrażenia. Sprawdź składnię i spróbuj ponownie.",
    expr_line_col: "(wiersz {{line}}, kolumna {{col}})",
    editor_description: "Nazwij regułę i określ, co ma robić.",
    editor_server_notice:
      "Reguły działają na serwerach Aster, więc Aster może odczytać ich warunki i akcje.",
    drag_handle: "Uchwyt przeciągania",
    no_labels: "Brak etykiet",
    no_labels_create_hint: "Brak etykiet. Utwórz jedną w pasku bocznym.",
    title: "Reguły pocztowe",
    subtitle: "Automatycznie organizuj przychodzącą pocztę.",
    new_rule: "Nowa reguła",
    at_limit_upgrade:
      "Osiągnięto limit reguł pocztowych planu. Uaktualnij, aby dodać więcej.",
    rule_limit_reached: "Osiągnięto limit reguł pocztowych",
    rule_limit_body:
      "Osiągnięto limit reguł pocztowych planu. Uaktualnij, aby dodać więcej.",
    edit_rule: "Edytuj regułę",
    create_rule: "Utwórz regułę",
    save_rule: "Zapisz regułę",
    cancel: "Anuluj",
    delete: "Usuń",
    rule_name_placeholder: "Nazwa reguły",
    rule_color: "Kolor",
    when_mail_matches: "Gdy poczta spełnia",
    match_all: "wszystkie warunki",
    match_any: "dowolny warunek",
    do_this: "Wykonaj to",
    add_condition: "Dodaj warunek",
    apply_to_existing: "Zastosuj do istniejącej poczty teraz",
    apply_to_existing_started:
      "Ta reguła jest stosowana do istniejącej poczty. Działa w tle.",
    apply_to_existing_failed:
      "Nie udało się rozpocząć stosowania tej reguły. Spróbuj ponownie.",
    apply_to_existing_cancel: "Zatrzymaj stosowanie",
    apply_to_existing_cancel_failed:
      "Nie udało się zatrzymać tego przebiegu. Spróbuj ponownie.",
    apply_to_existing_queued: "W kolejce...",
    apply_to_existing_progress:
      "Stosowanie: przeskanowano {{scanned}}, zaktualizowano {{applied}}",
    apply_to_existing_progress_total:
      "Stosowanie: przeskanowano {{scanned}} z {{total}}, zaktualizowano {{applied}}",
    apply_to_existing_done:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}",
    apply_to_existing_done_encrypted:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_done_encrypted_one:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowaną wiadomość, ponieważ tylko Twoje urządzenie może ją odczytać.",
    apply_to_existing_done_encrypted_few:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowane wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_done_encrypted_many:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_done_encrypted_other:
      "Gotowe: przeskanowano {{scanned}}, zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_canceled: "Zatrzymano: zaktualizowano {{applied}}",
    apply_to_existing_canceled_encrypted:
      "Zatrzymano: zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_canceled_encrypted_one:
      "Zatrzymano: zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowaną wiadomość, ponieważ tylko Twoje urządzenie może ją odczytać.",
    apply_to_existing_canceled_encrypted_few:
      "Zatrzymano: zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowane wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_canceled_encrypted_many:
      "Zatrzymano: zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_canceled_encrypted_other:
      "Zatrzymano: zaktualizowano {{applied}}. Ta reguła pominęła {{count}} zaszyfrowanych wiadomości, ponieważ tylko Twoje urządzenie może je odczytać.",
    apply_to_existing_error:
      "Zastosowanie do istniejacej poczty nie udalo sie. Spróbuj ponownie.",
    local_apply_running:
      "Sprawdzanie zaszyfrowanych wiadomości na tym urządzeniu: {{checked}} z {{total}}, zaktualizowano: {{applied}}",
    local_apply_done:
      "Zaszyfrowane wiadomości sprawdzone na tym urządzeniu: {{checked}}, zaktualizowano: {{applied}}.",
    local_apply_unreadable:
      "Wiadomości, których nie udało się odszyfrować: {{unreadable}}.",
    local_apply_stopped:
      "Zatrzymano sprawdzanie zaszyfrowanych wiadomości: sprawdzono {{checked}}, zaktualizowano: {{applied}}.",
    local_apply_failed:
      "Nie udało się zaktualizować niektórych zaszyfrowanych wiadomości. Spróbuj ponownie.",
    local_apply_unsupported:
      "Ta reguła używa warunków, które może sprawdzić tylko serwer, więc nie może sortować zaszyfrowanych wiadomości.",
    empty_title: "Brak reguł",
    empty_description:
      "Utwórz pierwszą regułę, aby automatycznie organizować przychodzącą pocztę.",
    empty_cta: "Utwórz regułę",
    applied_count: "Zastosowano do {{count}} wiadomości",
    applied_count_one: "Zastosowano do {{count}} wiadomości",
    field_from: "Od",
    field_to: "Do/DW/UDW",
    field_subject: "Temat",
    field_body: "Treść",
    field_has_attachment: "Ma załącznik",
    op_is: "jest",
    op_contains: "zawiera",
    op_is_not: "nie jest",
    op_starts_with: "zaczyna się od",
    op_yes: "tak",
    op_no: "nie",
    action_move_to: "Przenieś do",
    action_apply_label: "Zastosuj etykietę",
    action_apply_labels: "Zastosuj etykiety",
    alias_delivery_conflict:
      "Alias {{ alias }} dostarcza do {{ alias_target }}, ale ta reguła kieruje wiadomości do {{ rule_target }}, a reguła ma pierwszeństwo.",
    alias_label_conflict:
      "Alias {{ alias }} oznacza pocztę etykietą {{ alias_target }}, a ta reguła dodaje jeszcze {{ rule_target }}.",
    action_mark_as: "Oznacz jako",
    action_star: "Oznacz gwiazdką",
    action_skip_inbox: "Pomiń skrzynkę odbiorczą",
    action_delete: "Usuń",
    action_forward: "Przekaż dalej",
    action_auto_reply: "Automatyczna odpowiedź",
    action_pin: "Przypnij",
    action_snooze: "Odłóż",
    action_categorize: "Kategoryzuj",
    action_notify: "Powiadom",
    field_reply_to: "Odpowiedz do",
    field_cc: "DW",
    field_bcc: "UDW",
    field_any_recipient: "Dowolny odbiorca",
    field_header: "Nagłówek",
    field_list_id: "ID listy",
    field_attachment_name: "Nazwa załącznika",
    field_is_reply: "Jest odpowiedzią",
    field_is_forward: "Jest przekazaną",
    field_is_auto_submitted: "Automatycznie przesłana",
    field_has_calendar_invite: "Ma zaproszenie kalendarzowe",
    field_has_list_id: "Ma ID listy",
    field_attachment_size: "Rozmiar załącznika",
    field_total_size: "Łączny rozmiar",
    field_recipient_count: "Liczba odbiorców",
    field_spam_score: "Ocena spamu",
    field_date_received: "Data otrzymania",
    field_dkim_result: "Wynik DKIM",
    field_spf_result: "Wynik SPF",
    field_dmarc_result: "Wynik DMARC",
    op_does_not_contain: "nie zawiera",
    op_ends_with: "kończy się na",
    op_is_empty: "jest puste",
    op_matches_regex: "pasuje do wyrażenia regularnego",
    op_matches_domain: "pasuje do domeny",
    op_does_not_match_domain: "nie pasuje do domeny",
    op_greater_than: "większy niż",
    op_less_than: "mniejszy niż",
    op_equals: "równa się",
    op_older_than_days: "starszy niż (dni)",
    op_newer_than_days: "nowszy niż (dni)",
    regex_backreference:
      "Odwołania wsteczne takie jak \\1 nie są obsługiwane. Zapisz wzorzec bez nich.",
    regex_lookaround:
      "Lookahead i lookbehind nie są obsługiwane. Zapisz wzorzec bez nich.",
    regex_invalid:
      "Ten wzorzec regex jest nieprawidłowy. Sprawdź składnię i spróbuj ponownie.",
    regex_empty:
      "Przed zapisaniem wymagany jest wzorzec wyrażenia regularnego.",
    regex_too_complex:
      "Ten wzorzec regex jest zbyt złożony, aby go zapisać. Użyj mniej powtórzeń lub alternatyw i spróbuj ponownie.",
    regex_invalid_reason: "Ten wzorzec regex jest nieprawidłowy: {{reason}}",
    regex_too_long:
      "To wyrażenie regularne jest za długie. Skróć je i spróbuj ponownie.",
    last_condition_required:
      "Przed zapisaniem reguły dodaj co najmniej jeden warunek.",
    last_action_required:
      "Przed zapisaniem reguły dodaj co najmniej jedną akcję.",
    read: "Przeczytane",
    unread: "Nieprzeczytane",
    none: "Brak",
    delete_rule_title: "Usunąć regułę?",
    delete_rule_body:
      "Przychodząca poczta nie będzie już filtrowana przez tę regułę.",
    menu_enable: "Włącz",
    menu_disable: "Wyłącz",
    menu_duplicate: "Duplikuj",
    menu_delete: "Usuń",
    menu_run_on_existing: "Uruchom na istniejącej poczcie",
    and_label: "I",
    or_label: "LUB",
    value_placeholder: "Wartość",
    pick_folder: "Wybierz folder",
    pick_labels: "Wybierz etykiety",
    load_failed:
      "Nie udało się wczytać reguł. Spróbuj ponownie. Zapisane reguły są bezpieczne.",
    save_failed:
      "Nie udało się zapisać tej reguły. Spróbuj ponownie. Wcześniejsza wersja nadal działa.",
    reorder_failed:
      "Nie udało się zapisać nowej kolejności. Spróbuj ponownie. Reguły nadal działają w poprzedniej kolejności.",
    rule_delete_failed:
      "Nie udało się usunąć tej reguły. Spróbuj ponownie. Reguła nadal działa.",
    snooze_needs_future: "Wybierz przyszłą datę i godzinę.",
    match_case: "Uwzględnij wielkość liter",
    header_name_placeholder: "Nazwa nagłówka",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "dni",
    auth_pass: "pomyślnie",
    auth_fail: "niepomyślnie",
    auth_none: "brak",
    auth_missing: "brakujący",
    category_primary: "Podstawowe",
    category_important: "Ważne",
    category_promotions: "Promocje",
    category_social: "Społecznościowe",
    category_updates: "Powiadomienia",
    category_forums: "Dyskusje",
    template_placeholder: "Szablon",
    forward_to_placeholder: "alicja@przyklad.com",
    snooze_1_hour: "1 godzina",
    snooze_1_day: "1 dzień",
    snooze_3_days: "3 dni",
    snooze_1_week: "1 tydzień",
    snooze_custom: "Niestandardowa data",
    notify_on: "włączone",
    notify_off: "wyłączone",
    pin_label: "Przypnij",
    add_action: "Dodaj akcję",
    more_actions: "Więcej akcji",
    coming_soon: "Wkrótce",
    untitled_rule_name: "Reguła bez nazwy",
    hint_name_required: "Wpisz nazwę tej reguły.",
    hint_conditions_required:
      "Przed zapisaniem reguły dodaj co najmniej jeden warunek.",
    hint_actions_required:
      "Przed zapisaniem reguły dodaj co najmniej jedną akcję.",
    hint_condition_incomplete:
      "Przed zapisaniem reguły uzupełnij wszystkie warunki.",
    hint_forward_required:
      "Wpisz adres e-mail, na który chcesz przekazywać wiadomości.",
    hint_snooze_required: "Wybierz datę odłożenia.",
    hint_categorize_required: "Wybierz kategorię.",
    hint_move_to_required: "Wybierz folder docelowy.",
    hint_labels_required: "Wybierz co najmniej jedną etykietę.",
    name_label: "Nazwa",
    editor_mode_label: "Tryb edytora",
    apply_existing_on_create: "Zastosuj także do poczty, którą już masz",
    create_from_message: "Utwórz regułę z tej wiadomości",
    search_placeholder: "Szukaj reguł",
    no_search_results: "Żadna reguła nie pasuje do wyszukiwania.",
    status_off: "Wyłączona",
    move_up: "Przenieś wyżej",
    move_down: "Przenieś niżej",
    edit_rule_named: "Edytuj regułę {{name}}",
    toggle_rule_named: "Włącz lub wyłącz regułę {{name}}",
    more_actions_named: "Więcej działań dla {{name}}",
    limit_notice: "Twój plan obejmuje do {{limit}} reguł.",
    copy_name: "{{name}} (kopia)",
    rule_duplicated: "Zduplikowano regułę",
    duplicate_failed: "Nie udało się zduplikować reguły. Spróbuj ponownie.",
    rule_created: "Reguła utworzona",
    rule_deleted: "Usunięto regułę {{name}}",
    delete_failed: "Nie udało się usunąć reguły. Spróbuj ponownie.",
    toggle_failed: "Nie udało się zaktualizować reguły. Spróbuj ponownie.",
    toggle_from_script:
      "Ta reguła pochodzi ze skryptu. Aby ją włączyć lub wyłączyć, edytuj skrypt.",
    summary_when: "Gdy",
    summary_then: "Wtedy",
    summary_and: "i",
    summary_or: "lub",
    summary_not: "nie {{condition}}",
    summary_quoted: "„{{value}}”",
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: nie",
    summary_header_field: "Nagłówek {{name}}",
    summary_missing_value: "(brak wartości)",
    summary_older_than_days: "Starsze niż {{formatted}} dni",
    summary_older_than_days_one: "Starsze niż {{formatted}} dzień",
    summary_newer_than_days: "Otrzymane w ciągu ostatnich {{formatted}} dni",
    summary_newer_than_days_one:
      "Otrzymane w ciągu ostatniego {{formatted}} dnia",
    summary_no_conditions: "Brak warunków",
    summary_no_actions: "Brak działań",
    summary_move_to: "Przenieś do {{folder}}",
    summary_apply_labels: "Dodaj etykiety {{labels}}",
    summary_mark_read: "Oznacz jako przeczytane",
    summary_mark_unread: "Oznacz jako nieprzeczytane",
    summary_forward: "Przekaż do {{address}}",
    summary_categorize: "Kategoryzuj jako {{category}}",
    summary_notify_on: "Powiadom mnie",
    summary_notify_off: "Nie powiadamiaj mnie",
    remove_action: "Usuń akcję",
    field_section_recipient: "Odbiorca / Nadawca",
    field_section_content: "Treść",
    field_section_attachments: "Załączniki",
    field_section_properties: "Właściwości",
    field_section_authentication: "Uwierzytelnianie",
    your_rules: "Twoje reguły ({{count}})",
    pick_an_action: "Wybierz akcję",
    pick_a_field: "Wybierz pole",
    tab_visual: "Wizualny",
    tab_expression: "Wyrażenie",
    expression_placeholder:
      'from.address is "alicja@przyklad.com" and subject contains "paragon"',
    expression_parse_error:
      "To wyrażenie jest nieprawidłowe. Sprawdź składnię i spróbuj ponownie.",
    cannot_render_visual:
      "Ta reguła zawiera zagnieżdżone warunki, których edytor wizualny nie może wyświetlić. Aby ją edytować, użyj widoku Wyrażenie.",
    templates_button: "Szablony",
    templates_title: "Szablony reguł",
    templates_subtitle:
      "Zacznij od gotowej reguły i dostosuj ją przed zapisaniem.",
    templates_search_placeholder: "Szukaj szablonów",
    templates_empty: "Żaden szablon nie pasuje do wyszukiwania.",
    templates_use: "Użyj szablonu",
    templates_customize: "Wymaga uzupełnienia",
    templates_category_organize: "Porządkowanie",
    templates_category_cleanup: "Czyszczenie",
    templates_category_priority: "Priorytet",
    templates_category_security: "Bezpieczeństwo",
    tpl_folder_auto_clean_name: "Automatyczne czyszczenie folderów",
    tpl_folder_auto_clean_desc:
      "Automatycznie usuwa wiadomości z folderu, gdy są starsze niż wybrana liczba dni. Wiadomości oznaczone gwiazdką i przypięte zawsze pozostają.",
    tpl_newsletters_name: "Sortuj newslettery",
    tpl_newsletters_desc:
      "Gdy wiadomość pochodzi z listy mailingowej (ma nagłówek List-Id), umieść ją w kategorii Newslettery.",
    tpl_social_name: "Grupuj powiadomienia społecznościowe",
    tpl_social_desc:
      "Gdy nadawcą jest Facebook, LinkedIn, X/Twitter lub Instagram, przenieś wiadomość do kategorii Społecznościowe.",
    tpl_promotions_name: "Wyłapuj promocje",
    tpl_promotions_desc:
      "Gdy temat zawiera wyprzedaż, zniżkę, kupon lub „% rabatu”, przenieś wiadomość do kategorii Promocje.",
    tpl_calendar_name: "Zbieraj zaproszenia kalendarza",
    tpl_calendar_desc:
      "Gdy wiadomość zawiera zaproszenie kalendarza (.ics), umieść ją w kategorii Powiadomienia.",
    tpl_large_attachments_name: "Oznaczaj duże załączniki",
    tpl_large_attachments_desc:
      "Gdy wiadomość ma załącznik większy niż 10 MB, przenieś ją do wybranego folderu. Wybierz folder przed zapisaniem.",
    tpl_no_reply_name: "Uporządkuj pocztę automatyczną",
    tpl_no_reply_desc:
      "Gdy wiadomość jest generowana automatycznie (ma nagłówek Auto-Submitted, na przykład od nadawców no-reply), umieść ją w Powiadomieniach.",
    tpl_receipts_name: "Archiwizuj potwierdzenia",
    tpl_receipts_desc:
      "Gdy temat wspomina o paragonie, fakturze lub potwierdzeniu zamówienia, pomiń skrzynkę odbiorczą i umieść wiadomość w Powiadomieniach.",
    tpl_vip_sender_name: "Oznacz ważnego nadawcę gwiazdką",
    tpl_vip_sender_desc:
      "Gdy przyjdzie wiadomość od wybranego nadawcy, oznacz ją gwiazdką i wyślij powiadomienie. Wpisz adres nadawcy przed zapisaniem.",
    tpl_keyword_star_name: "Oznacz gwiazdką według słowa kluczowego",
    tpl_keyword_star_desc:
      "Gdy temat zawiera wybrane słowo, oznacz wiadomość gwiazdką. Wpisz słowo kluczowe przed zapisaniem.",
    tpl_auth_failures_name: "Zatrzymuj podejrzaną pocztę",
    tpl_auth_failures_desc:
      "Gdy wiadomość nie przejdzie kontroli SPF, DKIM lub DMARC (częsty znak podszywania się), trzymaj ją poza skrzynką odbiorczą i oznacz jako przeczytaną.",
    script_title: "Skrypt Sieve",
    script_subtitle:
      "Filtruj nową pocztę za pomocą skryptu Sieve, który napiszesz lub zaimportujesz.",
    script_card_description:
      "Filtruje nową pocztę za pomocą Twojego skryptu. Wybierz, aby go wyświetlić lub edytować.",
    script_load_failed:
      "Nie udało się wczytać skryptu. Wybierz, aby spróbować ponownie.",
    script_rule_name: "Skrypt Sieve {{number}}",
    script_turn_on: "Włącz skrypt",
    script_import: "Importuj plik",
    script_export: "Eksportuj",
    script_export_this: "Ten skrypt",
    script_export_rules: "Inne reguły pocztowe jako Sieve",
    script_line: "Wiersz {{line}}: {{message}}",
    script_effects_title: "Co robi ten skrypt",
    script_effect_folders: "Przenosi pocztę do: {{folders}}",
    script_effect_create: "Tworzy te foldery przy zapisywaniu: {{folders}}",
    script_effect_trash: "Przenosi odrzuconą pocztę do kosza",
    script_effect_read: "Oznacza pocztę jako przeczytaną",
    script_effect_star: "Oznacza pocztę gwiazdką",
    script_no_effect:
      "Ten skrypt pozostawia całą pocztę w skrzynce odbiorczej, więc nie ma czego zapisywać.",
    script_warning_late_flag:
      "Ta flaga występuje po umieszczeniu wiadomości w folderze, więc nie działa.",
    script_warning_unreachable: "Ta część nigdy się nie wykonuje.",
    script_warning_no_effect: "Ta część nie ma żadnego skutku.",
    script_notes_title: "Informacje o filtrowaniu za pomocą skryptów",
    script_note_aster:
      "Skrypty filtrują nową pocztę spoza Aster. Wiadomości z innych adresów Aster nie są filtrowane.",
    script_note_spam:
      "Poczta oznaczona jako spam pozostaje w folderze Spam, nawet jeśli skrypt przenosi ją do innego folderu.",
    script_note_other_rules: "Pozostałe reguły pocztowe nadal działają.",
    script_over_limit:
      "Ten skrypt wymaga reguł pocztowych: {{needed}}. W Twoim planie pozostało: {{available}}. Skróć skrypt lub uaktualnij plan.",
    script_out_of_date:
      "Aktywne filtry nie odpowiadają temu skryptowi. Aby je zaktualizować, zapisz skrypt.",
    script_unreadable:
      "Nie można wyświetlić tekstu skryptu, ale jego filtry nadal działają. Aby go zastąpić, wprowadź nowy skrypt i zapisz. Aby go usunąć, wybierz Usuń.",
    script_saved: "Zapisano skrypt.",
    script_save_failed: "Nie udało się zapisać skryptu. Spróbuj ponownie.",
    script_changed:
      "Ten skrypt zmieniono w innym miejscu. Aby zastąpić tamtą wersję swoją, zapisz ponownie.",
    script_changed_elsewhere:
      "Ten skrypt zmieniono w innym miejscu. Spróbuj ponownie.",
    script_too_many_saves:
      "Zapisano zbyt wiele razy. Odczekaj minutę i spróbuj ponownie.",
    script_folder_failed:
      "Nie udało się utworzyć folderu „{{name}}”. Spróbuj ponownie.",
    script_deleted: "Usunięto skrypt.",
    script_delete_failed: "Nie udało się usunąć skryptu. Spróbuj ponownie.",
    script_delete_title: "Usunąć skrypt?",
    script_delete_message:
      "Ten skrypt nie będzie już filtrować nowej poczty. Tej czynności nie można cofnąć.",
    script_import_failed:
      "Nie udało się odczytać tego pliku. Wybierz plik tekstowy zawierający skrypt Sieve.",
    script_replace_title: "Zastąpić skrypt?",
    script_replace_message: "Zaimportowany plik zastąpi tekst w edytorze.",
    script_replace_confirm: "Zastąp",
    script_skipped_title: "Niektórych reguł nie można wyeksportować",
    script_skipped_message:
      "Tych reguł nie będzie w pliku. Wszystkie inne są uwzględnione.",
    script_skipped_all:
      "Żadnej z Twoich reguł nie można wyeksportować jako Sieve.",
    script_skipped_off: "{{name}} (wyłączona)",
    script_skipped_unsupported: "{{name}} (brak odpowiednika w Sieve)",
    script_folder_suggestion: "Czy chodziło o „{{name}}”?",
    script_problem_too_large: "Skrypt jest za duży. Limit wynosi 32 KB.",
    script_problem_character: "Ten wiersz zawiera niedozwolony znak.",
    script_problem_unexpected: "Tekst w tym wierszu jest tutaj nieprawidłowy.",
    script_problem_unclosed_text: "Brakuje cudzysłowu zamykającego lub kropki.",
    script_problem_unclosed_comment: "Komentarz nie jest zamknięty.",
    script_problem_semicolon: "Brakuje średnika.",
    script_problem_unclosed_block: "Brakuje zamykającego nawiasu klamrowego.",
    script_problem_nesting: "Warunki są zbyt głęboko zagnieżdżone.",
    script_problem_text_length: "Tekst jest za długi.",
    script_problem_list_length: "Lista zawiera zbyt wiele pozycji.",
    script_problem_number: "Liczba jest nieprawidłowa.",
    script_problem_require_first: "Przenieś „require” na początek skryptu.",
    script_problem_extension: "Rozszerzenie „{{name}}” nie jest obsługiwane.",
    script_problem_not_required:
      "Aby tego użyć, dodaj „{{name}}” do „require” na początku skryptu.",
    script_problem_command: "Polecenie „{{name}}” nie jest obsługiwane.",
    script_problem_test: "Test „{{name}}” nie jest obsługiwany.",
    script_problem_option: "Opcja „{{name}}” nie jest obsługiwana.",
    script_problem_arguments: "„{{name}}” zapisano nieprawidłowo.",
    script_problem_comparison: "Porównanie „{{name}}” nie jest obsługiwane.",
    script_problem_header_name: "Nazwa nagłówka „{{name}}” jest nieprawidłowa.",
    script_problem_address_header:
      "Nagłówka „{{name}}” nie można użyć z „address”.",
    script_problem_flag: "Flaga „{{name}}” nie jest obsługiwana.",
    script_problem_wildcards:
      "Wzorzec zawiera zbyt wiele symboli wieloznacznych.",
    script_problem_folder_missing: "Folder „{{name}}” nie istnieje.",
    script_problem_folder_ambiguous:
      "Więcej niż jeden folder pasuje do „{{name}}”. Zmień nazwę jednego z nich.",
    script_problem_folder_label:
      "„{{name}}” to etykieta. Skrypty mogą przenosić pocztę tylko do folderów.",
    script_problem_folder_closed:
      "Skrypty nie mogą przenosić poczty do „{{name}}”.",
    script_problem_two_folders:
      "Ta sama wiadomość może trafić w dwa miejsca. Dodaj „stop;” po pierwszym.",
    script_problem_discards_all:
      "Ten skrypt odrzuca całą pocztę. Dodaj warunek przed „discard”.",
    script_problem_complex:
      "Skrypt jest zbyt złożony. Skróć go lub użyj mniejszej liczby warunków.",
    script_problem_rule_count: "Skrypt zawiera zbyt wiele działań. Skróć go.",
  },
  badges: {
    title: "Odznaki",
    description: "Osobiste akcenty, które zebrałeś.",
    active_badge: "Aktywna odznaka",
    none: "Brak",
    show_on_profile: "Pokaż w profilu",
    show_in_signature: "Pokaż w podpisie",
    empty_state: "Nie znalazłeś jeszcze żadnych odznak.",
    claim_failed: "Nie udało się zapisać tej odznaki. Spróbuj ponownie.",
    not_earned: "Jeszcze nie zdobyto",
    show_on_profile_description:
      "Wyświetlaj aktywną odznakę innym użytkownikom Astera.",
    show_in_signature_description:
      "Dołącz aktywną odznakę do podpisów wychodzących wiadomości.",
    granted_at: "Zdobyto {date}",
  },
  secure_view: {
    preview: "Podgląd",
    preview_attachment: "Podgląd pliku {{name}}",
    download_attachment: "Pobierz {{name}}",
    text_preview_truncated:
      "Ten podgląd pokazuje pierwszy 1 MB. Pobierz plik, aby zobaczyć całość.",
    media_unsupported:
      "Twoja przeglądarka nie może odtworzyć tego pliku. Pobierz go, aby go otworzyć.",
    expires_on: "Wygasa {{date}}",
    powered_by_prefix: "Wysłano bezpiecznie przez",
    title: "Bezpieczna wiadomość",
    from: "Od",
    expires: "Wygasa",
    expired: "Ta bezpieczna wiadomość wygasła i nie jest już dostępna.",
    password_prompt:
      "Ta wiadomość jest chroniona. Wprowadź hasło, aby ją wyświetlić.",
    password_label: "Hasło",
    view_button: "Wyświetl wiadomość",
    unlocking: "Odblokowywanie...",
    wrong_password: "Nieprawidłowe hasło. Spróbuj ponownie.",
    locked: "Zbyt wiele prób. Spróbuj ponownie później.",
    decrypt_failed: "Nie udało się odszyfrować tej wiadomości.",
    loading: "Ładowanie...",
    not_found: "Nie można znaleźć tej bezpiecznej wiadomości.",
    attachments: "Załączniki",
    download: "Pobierz",
    deleted:
      "Ta bezpieczna wiadomość została usunięta i nie jest już dostępna.",
    reply_label: "Wyślij odpowiedź",
    reply_placeholder: "Napisz odpowiedź...",
    reply_button: "Wyślij odpowiedź",
    reply_sending: "Wysyłanie...",
    reply_sent: "Twoja odpowiedź została wysłana.",
    reply_failed: "Nie udało się wysłać odpowiedzi. Spróbuj ponownie.",
    reply_not_encrypted_notice:
      "Ta odpowiedź nie jest szyfrowana end-to-end. Nie podawaj haseł ani innych prywatnych informacji.",
    reply_limit_reached: "Ta wiadomość osiągnęła limit odpowiedzi.",
    delete_button: "Usuń wiadomość",
    delete_confirm_prompt:
      "Usunąć tę wiadomość? Tej czynności nie można cofnąć.",
    delete_confirm_yes: "Usuń",
    delete_confirm_no: "Anuluj",
    delete_failed: "Nie udało się usunąć tej wiadomości. Spróbuj ponownie.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Wspólne skrzynki",
    create: "Utwórz",
    created: "Wspólna skrzynka utworzona",
    create_failed:
      "Nie udało się utworzyć wspólnej skrzynki. Spróbuj ponownie.",
    create_hint:
      "{{count}}/{{max}} wspólnych skrzynek. Każdy z dostępem czyta i wysyła z tego samego adresu.",
    limit_reached:
      "Twój plan pozwala na maksymalnie {{max}} wspólnych skrzynek.",
    address_placeholder: "rodzina",
    empty_title: "Brak wspólnych skrzynek",
    empty_desc:
      "Utwórz adres taki jak rodzina@{{domain}}, z którego cała rodzina może czytać i wysyłać wiadomości bez dodatkowego hasła.",
    frozen: "Zamrożona",
    rotation_needed: "Zaktualizuj dostęp",
    rotation_explainer:
      "Ktoś stracił dostęp do tej skrzynki. Odnów jej klucze, aby usunięci członkowie nie mogli otwierać nowej poczty.",
    rotate: "Odnów klucze",
    rotated: "Klucze skrzynki odnowione",
    rotate_conflict:
      "Lista członków zmieniła się podczas odnawiania kluczy. Aster odświeżył listę. Spróbuj ponownie odnowić klucze.",
    grant_revoked_open_mailbox:
      "Dostęp usunięty. Aby dokończyć odnawianie kluczy, otwórz skrzynkę.",
    rotated_open_mailbox:
      "Hasło skrzynki odnowione. Aby dokończyć odnawianie kluczy, otwórz skrzynkę.",
    revoke_rotation_pending:
      "Dostęp usunięty, ale nie udało się odnowić kluczy. Aby dokończyć, dotknij Odnów klucze. Do tego czasu członek zachowuje dostęp.",
    created_grant_pending:
      "Skrzynka utworzona, ale Aster nie zdołał skonfigurować Twojego dostępu. Aby z niej korzystać, otwórz wiersz skrzynki i przyznaj sobie dostęp.",
    load_failed_retry:
      "Nie udało się wczytać wspólnych skrzynek. Dotknij, aby spróbować ponownie.",
    open: "Otwórz",
    grant_added: "Dostęp przyznany",
    grant_revoked: "Dostęp odebrany",
    has_access: "Ma dostęp",
    give_access: "Przyznaj dostęp",
    always_has_access: "Właściciel",
    members_heading: "Kto może korzystać z tej skrzynki",
    storage_line: "{{used}} z {{total}} zajęte",
    deleted: "Wspólna skrzynka usunięta",
    delete_confirm_button: "Usuń skrzynkę",
    delete_confirm_message:
      "Usunąć {{address}}? Adres przestanie odbierać pocztę i nie będzie mógł zostać ponownie zarejestrowany.",
    delete_confirm_title: "Usuń wspólną skrzynkę",
    access_unavailable: "Ta wspólna skrzynka nie jest już dostępna",
    member_key_untrusted:
      "Klucz szyfrowania członka zmienił się lub nie można go było sprawdzić, więc jego dostęp nie został zaktualizowany. Aby kontynuować, potwierdź nowy klucz z tą osobą w inny sposób, wybierz Zaufaj nowemu kluczowi w rozmowie z nią i spróbuj ponownie.",
    member_key_unconfirmed:
      "To urządzenie nie potwierdziło klucza szyfrowania członka, więc jego dostęp nie został zaktualizowany. Aby kontynuować, spróbuj ponownie, porównaj odcisk klucza z tą osobą w inny sposób, a następnie wybierz Zaufaj kluczowi.",
    granter_key_unconfirmed:
      "Ta wspólna skrzynka pocztowa nie została otwarta, ponieważ klucz szyfrowania członka, który ją udostępnił, zmienił się, zanim można go było sprawdzić. Spróbuj ponownie i przed zaakceptowaniem porównaj nowy odcisk palca z tą osobą w inny sposób.",
    granter_prompt_title: "Zaakceptować wspólną skrzynkę pocztową?",
    granter_prompt_message:
      "{{granter}} udostępnia Ci skrzynkę {{mailbox}}. Zaakceptuj tylko wtedy, gdy spodziewasz się tej skrzynki od tej osoby.",
    granter_prompt_fingerprint: "Odcisk palca klucza szyfrowania {{granter}}",
    granter_prompt_scope:
      "Przed zaakceptowaniem porównaj ten odcisk palca z tą osobą w inny sposób, na przykład osobiście lub telefonicznie. Po zaakceptowaniu ten klucz może otwierać na tym urządzeniu skrzynki, które ta osoba Ci udostępnia. Nie zmienia to sposobu szyfrowania Twojej poczty do tej osoby.",
    granter_prompt_accept: "Akceptuj",
    granter_prompt_decline: "Odrzuć",
    granter_declined:
      "Wspólna skrzynka pocztowa pozostaje zamknięta. Możesz ją otworzyć później w Ustawieniach.",
    shared_by: "Udostępnia: {{email}}",
    awaiting_confirmation: "Wymaga sprawdzenia",
    granter_changed_title: "Klucz szyfrowania się zmienił",
    granter_changed_message:
      "Klucz szyfrowania osoby {{granter}}, która udostępniła Ci skrzynkę {{mailbox}}, zmienił się od czasu, gdy go zaakceptowano. Dzieje się tak po zresetowaniu konta, ale może też oznaczać, że ktoś inny próbuje otworzyć tę skrzynkę. Zaakceptuj nowy klucz dopiero po potwierdzeniu go z tą osobą w inny sposób.",
    granter_previous_fingerprint: "Poprzedni odcisk",
    granter_new_fingerprint: "Nowy odcisk",
    granter_changed_accept: "Zaakceptuj nowy klucz",
    granter_address_warning:
      "Ten adres zawiera ukryte lub nietypowe znaki. Nie są tu wyświetlane, więc przed zaakceptowaniem dokładnie sprawdź adres.",
    granter_access_unverified:
      "Nie udało się zweryfikować tej wspólnej skrzynki na tym urządzeniu, więc pozostaje zamknięta. Spróbuj ponownie później lub poproś członka, który ją udostępnił, o ponowne udostępnienie.",
    access_unverified_tag: "Niezweryfikowana",
    unknown_member_access:
      "Osoba, która nie jest aktywnym członkiem Twojego planu rodzinnego, ma dostęp do tej skrzynki, więc jej klucze nie zostały odnowione. Skontaktuj się z pomocą techniczną Aster.",
    renew_confirm_message:
      "Ty i wymienione tu osoby otrzymacie nowe klucze do {{address}}. Aby kogoś pominąć, anuluj i najpierw usuń dostęp tej osoby.",
  },
  found_us: {
    banner_message:
      "Skąd po raz pierwszy dowiedziałeś się o Aster Mail? To jedno pytanie i nie musisz odpowiadać.",
    banner_answer: "Odpowiedz",
    banner_dismiss: "Zamknij",
    remind_later: "Przypomnij za tydzień",
    dont_ask: "Nie pytaj ponownie",
    modal_title: "Skąd po raz pierwszy dowiedziałeś się o Aster Mail?",
    modal_subtitle:
      "Wybierz najlepiej pasującą odpowiedź. Wiedza o tym, co cię tu przyprowadziło, pomaga małemu zespołowi dotrzeć do większej liczby osób, którym zależy na prywatności.",
    source_reddit: "Reddit",
    source_youtube: "Film lub twórca na YouTube",
    source_friend: "Znajomy, ktoś z rodziny lub współpracownik",
    source_invite_link: "Link z zaproszeniem, który ktoś ci wysłał",
    source_search_engine: "Wyszukiwanie w internecie",
    source_comparison_site: "Strona porównująca usługi poczty",
    source_privacy_directory: "Poradnik lub katalog o prywatności",
    source_article: "Artykuł, blog lub newsletter",
    source_app_store: "Google Play, App Store lub F-Droid",
    source_github: "GitHub",
    source_social_media:
      "Mastodon, Bluesky, X lub inna aplikacja społecznościowa",
    source_short_video: "Krótki film na TikToku lub Instagramie",
    source_forum: "Forum, serwer Discord lub czat grupowy",
    source_ai_assistant: "Asystent AI lub chatbot",
    source_other: "Gdzie indziej",
    other_label: "Skąd dowiedziałeś się o Aster Mail?",
    other_placeholder: "Na przykład podcast",
    char_count: "{{used}} z {{max}}",
    pick_one_error: "Wybierz opcję, aby wysłać odpowiedź, albo wybierz Pomiń.",
    other_required_error:
      "Napisz, skąd się o nas dowiedziałeś, albo wybierz inną opcję.",
    privacy_note:
      "Twoja odpowiedź jest zapisywana osobno, bez powiązania z kontem ani adresem, więc nie da się jej połączyć z tobą.",
    skip: "Pomiń",
    send: "Wyślij",
    thanks: "Dziękujemy, że nam powiedziałeś.",
    send_failed: "Nie udało się wysłać odpowiedzi. Spróbuj ponownie za chwilę.",
  },
  review_prompt: {
    banner_message:
      "Możesz ocenić Aster Mail w serwisie Trustpilot. Opinie są publiczne, a ten komunikat zobaczysz tylko raz.",
    banner_open: "Otwórz Trustpilot",
    banner_dismiss: "Nie, dziękuję",
    opens_in_new_tab: "Otwiera Trustpilot w nowej karcie",
  },
  survey: {
    banner_message:
      "Wypełnij jednorazową ankietę i pomóż ulepszyć Aster. Zajmie to około minuty, a Twoje odpowiedzi pozostaną prywatne i nigdy nie zostaną udostępnione.",
    banner_take: "Wypełnij ankietę",
    banner_dismiss: "Odrzuć",
    remind_tomorrow: "Przypomnij jutro",
    dismiss_forever: "Nie pytaj więcej",
    modal_title: "Ankieta Aster Mail",
    modal_subtitle: "Tylko raz, około minuty. Pytania otwarte są opcjonalne.",
    q_source: "Gdzie po raz pierwszy usłyszałeś o Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube lub twórca treści",
    source_tiktok_instagram: "TikTok lub Instagram",
    source_friend: "Znajomy lub polecenie",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Katalog prywatności (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Wyszukiwarka",
    q_signup_reason: "Czego głównie szukałeś podczas rejestracji?",
    signup_e2ee: "Szyfrowanie end-to-end",
    signup_leave_big_tech: "Odejście od Big Tech",
    signup_open_source: "Otwarte źródło",
    signup_specific_feature: "Konkretna funkcja",
    signup_price: "Cena",
    signup_curiosity: "Ciekawość",
    q_stood_out: "Co najbardziej wyróżniło Aster na tle innych opcji?",
    stood_openpgp: "Standardowy OpenPGP, klucze działają wszędzie",
    stood_post_quantum: "Szyfrowanie postkwantowe",
    stood_open_source: "Otwarte źródło (AGPL)",
    stood_germany: "Hosting w Niemczech",
    stood_price: "Cena",
    stood_ui: "Interfejs / personalizacja",
    q_upgrade_blocker: "Co powstrzymuje Cię przed przejściem na płatny plan?",
    q_upgrade_trigger:
      "Co ostatecznie skłoniło Cię do wykupienia płatnego planu?",
    trigger_storage: "Zabrakło mi miejsca",
    trigger_feature: "Chciałem konkretną funkcję",
    trigger_support_mission: "Wsparcie misji / projektu",
    trigger_switched_fully: "Całkowicie przeniosłem się od innego dostawcy",
    q_plan_reason: "Dlaczego wybrałeś plan {{plan}}?",
    q_cancel_reason: "Co skłoniłoby Cię do anulowania planu?",
    q_hesitation: "Jakie było Twoje największe wahanie przed zakupem planu?",
    hesitation_price: "Cena",
    hesitation_trust: "Nie byłem pewien, czy mogę zaufać",
    hesitation_missing_feature: "Brakująca funkcja",
    hesitation_longevity: "Zastanawiałem się, czy Aster przetrwa",
    hesitation_none: "Brak prawdziwych wahań",
    option_other: "Inne",
    other_placeholder: "Powiedz nam więcej",
    open_placeholder: "Twoja odpowiedź",
    optional_label: "opcjonalne",
    required_error: "Odpowiedz na to pytanie",
    submit: "Wyślij",
    submit_failed: "Nie udało się wysłać ankiety. Spróbuj ponownie.",
    submitted_thanks:
      "Dziękujemy. Twoja opinia pomaga ulepszać Aster Mail, a my czytamy każdą odpowiedź.",
  },
  calendar: {
    change_not_saved: "Ta zmiana nie została zapisana.",
    panel_open_calendar: "Otwórz Kalendarz",
    panel_load_failed: "Nie udało się wczytać kalendarza.",
    panel_try_again: "Spróbuj ponownie",
    panel_signed_out: "Aby zobaczyć kalendarz, zaloguj się.",
    panel_keys_loading: "Kalendarz pojawi się po odblokowaniu konta.",
    panel_locked: "Aby zobaczyć kalendarz, odblokuj Aster Mail.",
    panel_no_calendars:
      "Nie masz jeszcze żadnych kalendarzy. Aby utworzyć kalendarz, otwórz Aster Calendar.",
    panel_no_calendars_title: "Nie masz jeszcze kalendarzy",
    panel_no_calendars_hint:
      "Aby zobaczyć tutaj swój plan, utwórz kalendarz w Aster Calendar.",
    panel_unavailable: "Aster Calendar jest teraz niedostępny.",
    panel_refresh_failed:
      "Nie udało się odświeżyć kalendarza. Widzisz zapisane wydarzenia.",
    panel_up_next: "Następne",
    panel_up_next_now: "Teraz",
    panel_up_next_in_minutes: "Za {count} min",
    panel_up_next_empty: "Brak wydarzeń w ciągu najbliższych 7 dni",
    panel_no_events: "Brak wydarzeń",
    panel_previous_month: "Poprzedni miesiąc",
    panel_next_month: "Następny miesiąc",
    panel_open_event: "Otwórz w Kalendarzu",
    panel_previous_day: "Poprzedni dzień",
    panel_next_day: "Następny dzień",
    panel_show_month: "Pokaż miesiąc",
    panel_hide_month: "Ukryj miesiąc",
    panel_empty_day:
      "Brak zaplanowanych wydarzeń. Aby dodać wydarzenie, kliknij godzinę.",
    panel_upcoming: "Nadchodzące",
    birthday_title: "Urodziny: {{name}}",
    panel_save_failed: "Nie udało się zapisać wydarzenia. Spróbuj ponownie.",
    panel_show_less: "Pokaż mniej",
    panel_timeline_hint:
      "Oś czasu dnia. Aby dodać wydarzenie, kliknij godzinę lub przeciągnij.",
    invite_yes: "Tak",
    invite_maybe: "Może",
    invite_no: "Nie",
    invite_status_going: "Wybierasz się",
    invite_status_maybe: "Może się wybierzesz",
    invite_status_declined: "Nie wybierasz się",
    invite_change_response: "Zmień",
    invite_added_toast: "Dodano do Twojego kalendarza",
    invite_declined_toast: "Odrzucono to zaproszenie",
    invite_save_failed: "Nie udało się zapisać w Twoim kalendarzu",
    invite_saved_locally: "Zapisano w Twoim zaszyfrowanym kalendarzu",
    calendar: "Kalendarz",
    month: "Miesiąc",
    week: "Tydzień",
    day: "Dzień",
    agenda: "Agenda",
    today: "Dzisiaj",
    previous_period: "Poprzedni",
    next_period: "Następny",
    search_events: "Szukaj wydarzeń",
    only_you_can_read_calendar:
      "Tylko Ty możesz odczytać swój kalendarz. Wydarzenia są szyfrowane na Twoim urządzeniu, zanim je opuszczą.",
    all_day: "Cały dzień",
    more_events: "+{{count}} więcej",
    no_upcoming_events: "Brak wydarzeń",
    no_upcoming_events_hint: "Utworzone wydarzenia pojawią się tutaj.",
    new_event: "Nowe wydarzenie",
    edit_event: "Edytuj wydarzenie",
    delete_event: "Usuń wydarzenie",
    delete_event_confirmation:
      "Usunąć „{{title}}”? Tej operacji nie można cofnąć.",
    event_title: "Tytuł",
    event_title_placeholder: "Dodaj tytuł",
    starts: "Początek",
    ends: "Koniec",
    location: "Lokalizacja",
    location_placeholder: "Dodaj lokalizację",
    description: "Opis",
    description_placeholder: "Dodaj notatki",
    reminder: "Przypomnienie",
    reminder_none: "Bez przypomnienia",
    reminder_at_start: "O godzinie rozpoczęcia",
    reminder_minutes_before: "{{count}} minut wcześniej",
    title_required: "Dodaj tytuł tego wydarzenia",
    invalid_dates: "Podaj prawidłową godzinę rozpoczęcia i zakończenia",
    end_before_start: "Godzina zakończenia jest wcześniejsza niż rozpoczęcia",
    weekday_sun: "nd",
    weekday_mon: "pn",
    weekday_tue: "wt",
    weekday_wed: "śr",
    weekday_thu: "cz",
    weekday_fri: "pt",
    weekday_sat: "sb",
    calendar_navigation: "Nawigacja po kalendarzu",
    aster_calendar: "Aster Kalendarz",
    back_to_mail: "Powrót do Mail",
    my_calendars: "Moje kalendarze",
    attendee_accepted: "Bierze udział",
    attendee_declined: "Odrzucono",
    attendee_pending: "Czeka na odpowiedź",
    attendee_tentative: "Może",
    invite_body_canceled: "{{organizer}} odwołał(a) {{title}}.",
    invite_body_footer:
      "Aby odpowiedzieć z innej aplikacji kalendarza, otwórz załączony plik invite.ics.",
    invite_body_intro: "{{organizer}} zaprasza Cię na {{title}}.",
    invite_body_organizer: "Organizator: {{organizer}}",
    invite_body_reply: "{{name}} odpowiedział(a) {{response}} na {{title}}.",
    invite_body_updated: "{{organizer}} zaktualizował(a) {{title}}.",
    invite_body_when: "Kiedy: {{when}}",
    invite_body_where: "Gdzie: {{where}}",
    invite_canceled_subject: "Odwołano: {{title}} @ {{range}}",
    invite_card_add: "Dodaj do kalendarza",
    invite_card_cancel: "Odwołane wydarzenie",
    invite_card_canceled_chip: "Odwołane",
    invite_card_mark_canceled: "Oznacz jako odwołane",
    invite_card_guests: "Goście",
    invite_card_in_calendar: "W Twoim kalendarzu",
    invite_card_loading: "Odczytywanie zaproszenia...",
    invite_card_organizer_label: "Organizator: {{name}}",
    invite_card_organizer_self: "Organizujesz to wydarzenie.",
    invite_card_remove_canceled: "Usuń odwołane wydarzenie",
    invite_card_removed_toast: "Wydarzenie usunięto z Twojego kalendarza.",
    invite_card_reply: "Odpowiedź na Twoje zaproszenie",
    invite_card_reply_no_event: "Tego wydarzenia nie ma w Twoim kalendarzu.",
    invite_card_reply_recorded:
      "Ta odpowiedź jest teraz zapisana w Twoim wydarzeniu.",
    invite_card_reply_unchanged:
      "Ta odpowiedź nie zmieniła Twojego wydarzenia.",
    invite_card_reply_unmatched:
      "Ta odpowiedź nie pochodzi od gościa tego wydarzenia, więc Twoje wydarzenie się nie zmieniło.",
    invite_card_request: "Zaproszenie",
    invite_card_unverified_sender:
      "Aster nie może potwierdzić, że to zaproszenie pochodzi od {{email}}. Zanim dodasz je do kalendarza lub otworzysz jego linki, upewnij się, że ufasz nadawcy.",
    invite_card_update: "Zaktualizowane zaproszenie",
    invite_card_update_unmatched:
      "Ta wiadomość nie pochodzi od organizatora tego wydarzenia, więc Twoje wydarzenie się nie zmieniło.",
    invite_card_you: "Ty",
    invite_card_reply_sent: "Twoja odpowiedź trafiła do organizatora.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Zaproszenie: {{title}} @ {{range}}",
    invite_updated_subject: "Zaktualizowane zaproszenie: {{title}} @ {{range}}",
    invite_your_response: "Twoja odpowiedź",
    untitled_event: "(Bez tytułu)",
    invite_card_join: "Dołącz do spotkania",
    invite_card_calendar_failed:
      "Twoja odpowiedź została wysłana, ale Aster nie mógł dodać tego wydarzenia do Twojego kalendarza.",
    invite_card_reply_send_failed:
      "Nie udało się wysłać odpowiedzi. Spróbuj ponownie.",
    invite_card_reply_address_unavailable:
      "Aster nie wysłał odpowiedzi, ponieważ adres, na który dotarło to zaproszenie, nie może wysyłać poczty. Aby odpowiedzieć, włącz ponownie ten adres.",
    invite_card_organizer_mismatch:
      "To zaproszenie pochodzi od {{sender}}, ale jako organizatora wskazuje {{organizer}}. Jeśli się tego nie spodziewasz, skontaktuj się z organizatorem, zanim odpowiesz.",
    invite_card_reply_confirm:
      "Twoja odpowiedź trafi do {{organizer}}, a nie do nadawcy, {{sender}}. Wyślij ją tylko wtedy, gdy ufasz temu organizatorowi.",
    invite_card_reply_from: "Odpowiadasz z adresu {{address}}.",
    invite_card_reply_from_confirm:
      "Aster nie może ustalić, który z Twoich adresów otrzymał to zaproszenie. {{organizer}} zobaczy, że Twoja odpowiedź pochodzi z adresu {{address}}.",
    invite_card_reply_confirm_send: "Wyślij odpowiedź",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Odzyskiwanie konta",
    actions: "Akcje",
    active_sessions: "Aktywne sesje",
    add_ons: "Dodatki",
    advanced: "Zaawansowane",
    allowlist: "Lista dozwolonych",
    animations: "Animacje",
    app_lock: "Blokada aplikacji",
    auto_archive: "Automatyczne archiwizowanie",
    auto_forward: "Automatyczne przekazywanie",
    auto_label: "Automatyczna etykieta",
    auto_clean: "Automatyczne czyszczenie",
    auto_logout: "Automatyczne wylogowanie",
    auto_update: "Automatyczna aktualizacja",
    badge: "Plakietka",
    badge_count: "Licznik plakietki",
    block: "Zablokuj",
    bug_report: "Zgłoszenie błędu",
    build_info: "Informacje o wersji",
    changelog: "Nowości",
    checkup: "Przegląd",
    children: "Dzieci",
    code: "Kod",
    composing_and_replies: "Pisanie i odpowiedzi",
    configuration: "Konfiguracja",
    confirmations: "Potwierdzenia",
    connect_apple_mail: "Połącz Apple Mail",
    contact_support: "Skontaktuj się z pomocą",
    content_protection: "Ochrona treści",
    control: "Sterowanie",
    create: "Utwórz",
    create_ghost_alias: "Utwórz alias ghost",
    credits: "Środki",
    crypto: "Krypto",
    custom: "Niestandardowe",
    custom_domain: "Własna domena",
    dns_records: "Rekordy DNS",
    danger_zone: "Strefa ryzyka",
    dark_mode: "Tryb ciemny",
    desktop: "Komputer",
    device: "Urządzenie",
    directories: "Katalogi",
    display: "Wyświetlanie",
    domains: "Domeny",
    download: "Pobierz",
    duration: "Czas trwania",
    duress_pin: "PIN awaryjny",
    edit: "Edytuj",
    email: "E-mail",
    email_forwarding: "Przekazywanie poczty",
    email_summary: "Podsumowanie e-mailem",
    events: "Zdarzenia",
    export: "Eksportuj",
    external_accounts: "Konta zewnętrzne",
    features: "Funkcje",
    format: "Format",
    forward: "Przekaż",
    generate: "Wygeneruj",
    ghost_aliases: "Aliasy ghost",
    gmail: "Gmail",
    hardware_keys: "Klucze bezpieczeństwa",
    imap: "IMAP",
    invite: "Zaproś",
    invoices: "Faktury",
    key_rotation: "Rotacja kluczy",
    keyboard: "Klawiatura",
    keyboard_shortcuts: "Skróty klawiszowe",
    keys: "Klucze",
    language: "Język",
    language_and_format: "Język i format",
    layout: "Układ",
    links: "Linki",
    logs: "Dzienniki",
    manage: "Zarządzaj",
    members: "Członkowie",
    motion_and_layout: "Ruch i układ",
    navigation_panel: "Panel nawigacji",
    notification_sound: "Dźwięk powiadomień",
    outlook: "Outlook",
    passkeys: "Klucze dostępu",
    password: "Hasło",
    password_protected_folders: "Foldery chronione hasłem",
    payment: "Płatność",
    payment_method: "Metoda płatności",
    performance: "Wydajność",
    plan: "Plan",
    position: "Pozycja",
    profile: "Profil",
    proton: "Proton",
    push: "Powiadomienia push",
    quiet_hours: "Godziny ciszy",
    reading: "Czytanie",
    reading_and_conversations: "Czytanie i rozmowy",
    reading_pane: "Okienko czytania",
    recovery: "Odzyskiwanie",
    referral_code: "Kod polecający",
    rename_hardware_key: "Zmień nazwę klucza bezpieczeństwa",
    revoke_smtp_token: "Unieważnij token SMTP",
    revoke_device: "Unieważnij urządzenie",
    smtp_settings: "Ustawienia SMTP",
    security: "Bezpieczeństwo",
    sending: "Wysyłanie",
    session: "Sesja",
    sessions: "Sesje",
    settings: "Ustawienia",
    setup: "Konfiguracja",
    sound: "Dźwięk",
    spam: "Spam",
    stats: "Statystyki",
    storage: "Przestrzeń",
    storage_add_on: "Dodatek przestrzeni",
    subscriptions: "Subskrypcje",
    support: "Pomoc",
    swipe: "Przesunięcie",
    test: "Test",
    text: "Tekst",
    theme: "Motyw",
    threading: "Wątki",
    tokens: "Tokeny",
    tracking_protection: "Ochrona przed śledzeniem",
    translation: "Tłumaczenie",
    undo_send: "Cofnij wysyłkę",
    vacation_reply: "Odpowiedź urlopowa",
    vanguard: "Vanguard",
    vision: "Wzrok",
  },
  guard: {
    step_up_title: "Potwierdź, że to Ty",
    step_up_description: "Aby zmienić ustawienia Guard, wpisz hasło.",
    step_up_confirm: "Dalej",
    step_up_use_passkey: "Użyj klucza dostępu",
    sign_in_waiting_title: "Zatwierdź to logowanie",
    sign_in_waiting_description:
      "Otwórz Aster Mail na urządzeniu, na którym już się zalogowano, i zatwierdź tę prośbę.",
    sign_in_number_label: "Twoja liczba",
    sign_in_match_number:
      "Gdy drugie urządzenie o to poprosi, wpisz tę liczbę, aby zatwierdzić.",
    sign_in_starting: "Rozpoczynanie prośby…",
    sign_in_completing:
      "Twoje logowanie zostało zatwierdzone i Aster właśnie Cię loguje…",
    sign_in_paused:
      "Było zbyt wiele prób, więc ta prośba jest wstrzymana. Za chwilę zostanie wznowiona.",
    sign_in_denied: "To logowanie zostało odrzucone na drugim urządzeniu.",
    sign_in_expired:
      "Zaloguj się ponownie, aby wysłać nową prośbę na swoje urządzenia.",
    sign_in_error:
      "Aster nie może dokończyć tej prośby. Aby spróbować ponownie, zaloguj się jeszcze raz.",
    sign_in_denied_title: "Logowanie odrzucone",
    sign_in_expired_title: "Prośba wygasła",
    sign_in_error_title: "Logowanie nie zostało ukończone",
    sign_in_use_code: "Użyj kodu Guard",
    sign_in_code_label: "Kod Guard",
    sign_in_code_hint:
      "Na drugim urządzeniu otwórz Ustawienia > Guard, aby zobaczyć 5-znakowy kod.",
    sign_in_code_submit: "Dalej",
    sign_in_code_wrong:
      "Ten kod nie zadziałał. Sprawdź drugie urządzenie i spróbuj ponownie.",
    sign_in_use_rescue: "Użyj kodu ratunkowego",
    sign_in_rescue_label: "Kod ratunkowy",
    sign_in_rescue_hint:
      "Wpisz cały kod ratunkowy, wszystkie pięć grup razem. Konto otworzy się po 72 godzinach oczekiwania, a Twoje urządzenia mogą to zatrzymać.",
    sign_in_rescue_submit: "Rozpocznij odzyskiwanie",
    sign_in_rescue_invalid:
      "Ten kod ratunkowy nie zadziałał. Sprawdź go i spróbuj ponownie.",
    sign_in_rescue_incomplete:
      "To tylko część kodu ratunkowego. To jeden kod składający się z 25 znaków, więc wpisz wszystkie pięć grup razem.",
    sign_in_rescue_not_allowed:
      "Z tego logowania nie można rozpocząć odzyskiwania. Wróć, zaloguj się hasłem i spróbuj ponownie.",
    sign_in_rescue_paused:
      "Zbyt wiele prób. Odczekaj 15 minut, a potem ponownie wpisz kod ratunkowy.",
    sign_in_rescue_in_progress:
      "Dla tego konta trwa już odzyskiwanie. Sprawdź pocztę, aby zobaczyć, kiedy się zakończy.",
    sign_in_rescue_failed:
      "Nie udało się rozpocząć odzyskiwania. Sprawdź połączenie i spróbuj ponownie.",
    sign_in_rescue_only:
      "Żadne z Twoich urządzeń nie może zatwierdzić tego logowania, więc wpisz kod ratunkowy, aby odzyskać dostęp.",
    sign_in_code_or_rescue:
      "Żadne z Twoich urządzeń nie może zatwierdzić tego logowania. Wpisz kod z Aster Guard na jednym z urządzeń lub użyj kodu ratunkowego.",
    sign_in_no_approver_title: "Potwierdź, że to Ty",
    setup_on_phone:
      "Aby włączyć Aster Guard, otwórz aplikację Aster Mail na telefonie i przejdź do Ustawienia > Aster Guard. Telefon będzie wtedy zatwierdzać nowe logowania.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Aby włączyć Aster Guard, otwórz aplikację Aster Mail na telefonie i przejdź do Ustawienia > Aster Guard. Nie możesz włączyć tej funkcji tutaj.",
    error_phone_device_required:
      "Aby włączyć to ustawienie, najpierw dodaj telefon do Aster Guard w aplikacji Aster Mail.",
    error_no_approver:
      "Żadne z Twoich urządzeń Aster Guard nie może tego zatwierdzić. Wyloguj się, zaloguj ponownie i użyj kodu ratunkowego.",
    sign_in_no_method:
      "Żadne urządzenie nie może zatwierdzić tego logowania, a Twoje konto nie ma kodu ratunkowego. Aby odzyskać dostęp, zresetuj hasło kluczem odzyskiwania.",
    sign_in_on_hold:
      "Logowanie na tym koncie jest wstrzymane, ponieważ kilka próśb pozostało bez odpowiedzi. Spróbuj ponownie za około godzinę.",
    sign_in_rescue_started:
      "Odzyskiwanie rozpoczęte. Zalogujesz się po {{date}}. Do tego czasu każde zalogowane urządzenie może je zatrzymać.",
    sign_in_back: "Wróć do logowania",
    link_device_needs_approver:
      "Na tym koncie włączono Guard, więc nowe urządzenia musi zatwierdzić urządzenie z Guard. Otwórz Aster na urządzeniu skonfigurowanym z Guard i spróbuj ponownie.",
    link_device_keys_changed:
      "Klucze urządzenia zmieniły się podczas łączenia. Zacznij od nowa z nowym kodem.",
    link_device_replace_old:
      "To urządzenie jest już połączone z Twoim kontem przy użyciu starszych kluczy. Aby połączyć je ponownie, najpierw odwołaj stare połączenie.",
    link_device_replace_button: "Odwołaj stare połączenie i kontynuuj",
    link_device_replace_failed:
      "Nie udało się odwołać starego połączenia. Odwołaj je w Ustawienia > Prywatność i bezpieczeństwo > Zaufane urządzenia, a następnie spróbuj ponownie.",
    link_device_replace_held:
      "Aster Guard wstrzymuje usunięcie starego połączenia, aby chronić Twoje konto. Po zakończeniu wstrzymania połącz to urządzenie ponownie.",
    link_device_not_allowed:
      "To urządzenie jest już połączone z Twoim kontem przy użyciu starszych kluczy. Odwołaj je w Ustawienia > Prywatność i bezpieczeństwo > Zaufane urządzenia, a następnie połącz je ponownie.",
    mail_app_activates_at:
      "Twoje konto zatwierdziło to urządzenie. Włączy się {{date}} i wtedy się zaloguje. Nie zamykaj Aster.",
    mail_app_activation_title: "Oczekiwanie na włączenie tego urządzenia",
    approve_title: "Czy to Ty się logujesz?",
    approve_description:
      "Nowe urządzenie próbuje zalogować się na Twoje konto. Zatwierdź tylko wtedy, gdy to Ty rozpocząłeś to logowanie.",
    approve_device_label: "Urządzenie",
    approve_location_label: "Lokalizacja",
    approve_time_label: "Czas",
    approve_device: "{{browser}} w systemie {{os}}",
    approve_unknown_device: "Nieznane urządzenie",
    approve_device_named: "Nazwa: „{{name}}”",
    approve_number_label: "Wpisz liczbę widoczną na nowym urządzeniu",
    approve_confirm: "Zatwierdź",
    approve_deny: "Odrzuć",
    approve_wrong_number:
      "Liczba się nie zgadza. Sprawdź nowe urządzenie i spróbuj ponownie.",
    approve_request_ended:
      "Ta prośba o logowanie wygasła. Aby się zalogować, zacznij od nowa na nowym urządzeniu.",
    approve_number_rejected:
      "Ten numer się nie zgadza, więc Guard odrzucił to logowanie. Aby się zalogować, zacznij od nowa na nowym urządzeniu.",
    approve_unlock_first:
      "Aby zatwierdzić, najpierw odblokuj Aster na tym urządzeniu.",
    approve_keys_changed:
      "Klucze nowego urządzenia się zmieniły, więc Aster nie może go zatwierdzić. Rozpocznij nowe logowanie na tym urządzeniu.",
    approve_error: "Aster nie może wysłać odpowiedzi. Spróbuj ponownie.",
    approve_approved: "Nowe urządzenie zatwierdzone",
    approve_denied: "Logowanie odrzucone",
    push_sign_in:
      "Nowe urządzenie chce zalogować się na Twoje konto. Otwórz Aster Mail, aby to sprawdzić.",
    push_activity:
      "Na Twoim koncie jest nowa aktywność Aster Guard. Otwórz Aster Mail, aby ją sprawdzić.",
    push_ended: "Prośba o logowanie na Twoje konto została zakończona.",
    switch_account_title: "Prośba o logowanie na inne konto",
    switch_account_message:
      "Na {{email}} czeka prośba o logowanie. Przełącz się na to konto, aby ją sprawdzić.",
    switch_account_confirm: "Przełącz konto",
    link_device_step_up_failed:
      "Aster Guard nie mógł potwierdzić Twojej tożsamości dla tego zatwierdzenia. Spróbuj ponownie.",
    code_title: "Kod Guard",
    code_description:
      "Jeśli nowe urządzenie poprosi o kod Guard, wpisz na nim ten kod. Zmienia się co 30 sekund.",
    code_copy: "Kopiuj",
    code_copied: "Skopiowano kod Guard",
    code_unavailable:
      "To urządzenie nie ma kodu Guard. Aby go tu wyświetlić, zatwierdź to urządzenie z urządzenia, które już ma Aster Guard.",
    code_seconds_left: "Zmiana za {{seconds}} s",
    setup_step_counter: "Krok {{step}} z 3",
    setup_choose_title: "Wybierz ochronę",
    setup_choose_description:
      "Aster Guard prosi zaufane urządzenie o potwierdzenie, zanim ważne zmiany konta zaczną obowiązywać. Te ustawienia możesz później zmienić.",
    setup_new_device_approval: "Zatwierdzaj nowe urządzenia",
    setup_new_device_approval_description:
      "Nowe urządzenie może się zalogować dopiero po zatwierdzeniu go na urządzeniu, którego już używasz.",
    setup_approve_mail_apps: "Zatwierdzaj aplikacje pocztowe",
    setup_approve_mail_apps_description:
      "Nowe połączenia Bridge i tokeny SMTP działają dopiero po Twoim zatwierdzeniu.",
    setup_hold_changes: "Wstrzymuj ważne zmiany",
    setup_hold_changes_description:
      "Ważne zmiany czekają przed zastosowaniem, więc masz czas anulować każdą zmianę, której nie wprowadzono przez Ciebie.",
    setup_scope_forwarding: "Przekazywanie i reguły poczty",
    setup_scope_recovery_password: "Opcje odzyskiwania i hasło",
    setup_scope_security_export: "Ustawienia bezpieczeństwa i eksport danych",
    setup_recovery_wait: "Dodaj oczekiwanie do odzyskiwania konta",
    setup_recovery_wait_description:
      "Odzyskiwanie konta czeka 72 godziny, a zatwierdzone urządzenia mogą je zatrzymać.",
    setup_rescue_title: "Zapisz kod ratunkowy",
    setup_rescue_description:
      "Jeśli stracisz wszystkie zatwierdzone urządzenia, możesz użyć tego kodu, aby wyłączyć Aster Guard po 72 godzinach oczekiwania. Przechowuj go w bezpiecznym miejscu, ponieważ Aster nie może pokazać go ponownie.",
    setup_rescue_copied: "Skopiowano kod ratunkowy",
    setup_rescue_file_heading: "Kod ratunkowy Aster Guard",
    setup_rescue_one_code:
      "To jeden kod, a nie pięć osobnych kodów. Gdy go używasz, wpisz wszystkie 25 znaków.",
    setup_rescue_saved: "Zapisałem kod ratunkowy w bezpiecznym miejscu",
    setup_rescue_confirm_label:
      "Aby potwierdzić, że go zapisano, wpisz ostatnie 5 znaków kodu ratunkowego",
    setup_confirm_title: "Włącz Aster Guard",
    setup_confirm_description:
      "Aby zakończyć, potwierdź swoją tożsamość. To urządzenie stanie się Twoim pierwszym zatwierdzonym urządzeniem.",
    setup_confirm_button: "Włącz",
    setup_already_on: "Aster Guard jest już włączony na tym koncie.",
    setup_error: "Nie można włączyć Aster Guard. Spróbuj ponownie.",
    setup_wrong_credentials:
      "Hasło lub kod są nieprawidłowe. Spróbuj ponownie.",
    setup_code_used:
      "Ten kod został już użyty. Poczekaj na nowy kod i spróbuj ponownie.",
    setup_locked: "Zbyt wiele prób. Odczekaj kilka minut i spróbuj ponownie.",
    setup_done_title: "Aster Guard jest włączony",
    setup_done_description:
      "Gdy zalogujesz się na nowym urządzeniu, zatwierdź je tutaj lub wpisz poniższy kod Guard.",
    section_title: "Aster Guard",
    section_description:
      "Zatwierdzaj nowe urządzenia i wstrzymuj ważne zmiany z zaufanego urządzenia.",
    section_set_up: "Skonfiguruj",
    section_off: "Wyłączony",
    section_on: "Włączony",
    switches_error: "Aster nie może zmienić ustawień Guard. Spróbuj ponownie.",
    switches_joined: "Ta przeglądarka może teraz zatwierdzać logowania.",
    switches_paused_until:
      "Prośby o zatwierdzenie są wstrzymane do {{time}} z powodu powtarzających się odrzuconych prób.",
    switches_recovery_wait_pending:
      "Oczekiwanie przy odzyskiwaniu zacznie chronić konto po zakończeniu okresu oczekiwania.",
    switches_no_rescue_code:
      "Twoje konto nie ma kodu ratunkowego. Bez niego nie odzyskasz dostępu, jeśli stracisz wszystkie zatwierdzające urządzenia.",
    switches_single_approver:
      "Tylko jedno urządzenie może zatwierdzać logowania. Jeśli je zgubisz, do odzyskania dostępu będziesz potrzebować kodu ratunkowego. Aby zachować dostęp do konta, dodaj drugie zatwierdzające urządzenie i przechowuj kod ratunkowy w bezpiecznym miejscu.",
    rescue_row_title: "Kod ratunkowy",
    rescue_row_body:
      "Utwórz nowy kod, jeśli zgubiłeś swój lub uważasz, że ktoś inny go widział.",
    rescue_rotate_button: "Utwórz nowy kod",
    rescue_rotate_title: "Utwórz nowy kod ratunkowy",
    rescue_rotate_description:
      "Gdy nowy kod zacznie obowiązywać, stary przestanie działać. Przechowuj nowy kod w bezpiecznym miejscu, ponieważ Aster nie może pokazać go ponownie.",
    rescue_rotate_confirm: "Użyj tego kodu",
    rescue_rotate_applied: "Twój nowy kod ratunkowy jest aktywny.",
    rescue_rotate_held:
      "Twój nowy kod ratunkowy zacznie obowiązywać o {{time}}.",
    rescue_rotate_error:
      "Nie udało się utworzyć nowego kodu ratunkowego. Spróbuj ponownie.",
    switches_not_an_approver:
      "Ta przeglądarka nie może zatwierdzać logowań ani zmieniać Guard. Dodaj ją jako urządzenie zatwierdzające, aby wprowadzać tu zmiany.",
    switches_locked_reason: "Tylko urządzenie zatwierdzające może to zmienić.",
    section_info_title: "Informacje o Aster Guard",
    section_info_description:
      "Aster Guard prosi zaufane urządzenie o zatwierdzenie każdego nowego logowania i wstrzymuje ryzykowne zmiany, abyś mógł je zatrzymać. Te ustawienia może zmienić tylko urządzenie, które zatwierdza logowania. Jeśli przełączniki są wyszarzone, ta przeglądarka nie jest jeszcze urządzeniem zatwierdzającym, więc dodaj ją z zaufanego urządzenia.",
    switches_add_this_browser: "Dodaj tę przeglądarkę",
    switches_join_waiting:
      "Na urządzeniu, które już zatwierdza logowania, wpisz tę liczbę:",
    switches_join_failed: "Nie dodano tej przeglądarki. Spróbuj ponownie.",
    switches_turning_off_at: "Wyłączenie {{time}}",
    devices_title: "Urządzenia zatwierdzające",
    devices_this_device: "To urządzenie",
    devices_added_at: "Dodano {{time}}",
    devices_remove: "Usuń",
    devices_remove_title: "Usunąć to urządzenie?",
    devices_remove_this_device:
      "To urządzenie przestanie zatwierdzać logowania i nie będzie już mogło zmieniać ustawień Guard.",
    devices_remove_held: "To urządzenie zostanie usunięte {{time}}.",
    devices_remove_error: "Aster nie może usunąć urządzenia. Spróbuj ponownie.",
    devices_removed: "Usunięto urządzenie",
    held_title: "Czeka na potwierdzenie",
    held_applies_at: "Zacznie obowiązywać {{time}} ({{left}})",
    held_skip: "Potwierdź teraz",
    held_cancelled: "Zmiana została anulowana.",
    held_skipped: "Zmiana została zastosowana.",
    held_error: "Aster nie może zaktualizować tej zmiany. Spróbuj ponownie.",
    held_already_ended:
      "Ta zmiana już się zakończyła, więc nie było czego anulować.",
    held_stale:
      "Aster nie może zastosować tej zmiany, ponieważ konto zmieniło się po jej zgłoszeniu.",
    held_toast: "Wstrzymane do {{time}}",
    held_toast_confirm:
      "Potwierdź tę zmianę na tym urządzeniu, aby zastosować ją teraz. W przeciwnym razie zostanie zastosowana {{time}}.",
    held_view: "Pokaż",
    held_kind_forwarding_change: "Zmiana przekazywania",
    held_kind_mail_rule_change: "Zmiana reguły poczty",
    held_kind_mail_app_activation: "Nowa aplikacja pocztowa",
    held_kind_guard_device_remove: "Usunięcie urządzenia zatwierdzającego",
    held_kind_recovery_email_change: "Zmiana adresu e-mail do odzyskiwania",
    held_kind_recovery_phone_change: "Zmiana telefonu do odzyskiwania",
    held_kind_password_change: "Zmiana hasła",
    held_kind_second_factor_off: "Wyłączono uwierzytelnianie dwuskładnikowe",
    held_kind_data_export: "Eksport danych",
    held_kind_pgp_export: "Eksport klucza PGP",
    held_kind_guard_switches_off: "Wyłączono ochronę Guard",
    held_kind_account_recovery: "Odzyskiwanie konta",
    held_kind_rescue: "Odzyskiwanie Guard",
    held_kind_rescue_code_rotation: "Nowy kod ratunkowy",
    held_kind_unknown: "Zmiana konta",
    not_me: "To nie byłem ja",
    panic_title: "Zabezpiecz konto",
    panic_description:
      "Guard wyloguje wszystkie sesje i urządzenia, które nie zostały zatwierdzone przed tym urządzeniem, usunie nowsze urządzenia zatwierdzające, anuluje wstrzymane zmiany i wstrzyma prośby o logowanie na godzinę.",
    panic_confirm: "Zabezpiecz konto",
    panic_done_title: "Twoje konto jest zabezpieczone",
    panic_done_info_title: "Co się stało",
    panic_done_info_description:
      "Zgłosiłeś Aster Guard, że ktoś inny może używać Twojego konta. Aby go odciąć, Guard wylogował każdą sesję niezatwierdzoną przed tym urządzeniem, usunął zatwierdzające urządzenia dodane później i anulował każdą wstrzymaną zmianę. Poczta, kontakty i ustawienia pozostają bez zmian. Teraz zmień hasło, ponieważ osoba, która weszła, może je znać.",
    panic_done_description: "Guard zabezpieczył Twoje konto, a oto co zmienił.",
    panic_signed_out_sessions: "Wylogowane sesje: {{count}}",
    panic_removed_devices: "Usunięte urządzenia: {{count}}",
    panic_cancelled_changes: "Anulowane zmiany: {{count}}",
    panic_change_password: "Zmień hasło",
    panic_password_later:
      "Aby zmienić hasło, użyj urządzenia, które zatwierdza logowania od co najmniej 7 dni.",
    panic_error: "Aster nie może zabezpieczyć konta. Spróbuj ponownie.",
    panic_needs_approver:
      "Aby tego użyć, otwórz Aster Mail na jednym z urządzeń zatwierdzających.",
    recovery_held_title: "Odzyskiwanie jest wstrzymane",
    recovery_held_body:
      "Guard wstrzymuje odzyskiwanie konta na 72 godziny. Nowe hasło zacznie obowiązywać {{time}}, chyba że urządzenie zatwierdzające to zatrzyma.",
    rescue_waiting_title: "Trwa odzyskiwanie",
    rescue_applied_title: "Odzyskiwanie zakończone",
    rescue_applied_body:
      "Aster Guard jest wyłączony. Zaloguj się hasłem, a potem ponownie skonfiguruj Guard, aby chronić konto.",
    rescue_sign_in: "Zaloguj się",
    rescue_stopped_title: "Odzyskiwanie zatrzymane",
    rescue_stopped_body:
      "Urządzenie zalogowane na Twoje konto zatrzymało to odzyskiwanie, więc Aster Guard pozostaje włączony.",
    veto_title: "Zatrzymaj odzyskiwanie",
    veto_working: "Zatrzymywanie odzyskiwania…",
    veto_done_title: "Odzyskiwanie zatrzymane",
    veto_done_body:
      "Odzyskiwanie zostało zatrzymane, a Aster Guard pozostaje włączony. Aby chronić konto, zmień hasło.",
    veto_invalid: "Ten link wygasł lub został już użyty.",
    veto_error:
      "Nie można zatrzymać odzyskiwania. Spróbuj ponownie lub zaloguj się na zatwierdzonym urządzeniu, aby je zatrzymać.",
    veto_sign_in: "Przejdź do logowania",
    veto_prompt:
      "Jeśli nie prosiłeś o wyłączenie Aster Guard ani o odzyskanie konta, zatrzymaj teraz to żądanie. Aster Guard pozostanie włączony.",
    veto_confirm: "Zatrzymaj żądanie",
    rescue_banner: "Ktoś rozpoczął odzyskiwanie, które wyłączy Aster Guard.",
    rescue_banner_stop: "Zatrzymaj odzyskiwanie",
    rescue_banner_stopped:
      "Zatrzymałeś odzyskiwanie, a Aster Guard pozostaje włączony. Jeśli to nie Ty je rozpocząłeś, natychmiast zmień hasło.",
    rescue_banner_error: "Nie można zatrzymać odzyskiwania. Spróbuj ponownie.",
    criterion_guard: "Zatwierdzanie nowych urządzeń z Aster Guard",
    criterion_guard_turning_off: "Wyłączanie",
    approve_request_label: "Szczegóły prośby o logowanie",
    approve_expires_in: "Wygasa za {{time}}",
    approve_expired_chip: "Wygasło",
    approve_approved_body: "Nowe urządzenie może teraz dokończyć logowanie.",
    approve_denied_body:
      "Nowe urządzenie nie może się zalogować. Jeśli to nie Ty próbowałeś się zalogować, zmień hasło, aby chronić swoje konto.",
    approve_unknown_location: "Nieznana lokalizacja",
    held_empty_title: "Nic nie jest wstrzymane",
    held_empty_body:
      "Gdy Guard wstrzyma ważną zmianę, pojawi się ona tutaj i możesz ją anulować.",
    held_count: "Wstrzymane: {{count}}",
    held_status_chip: "Wstrzymane",
    held_urgent_chip: "Wymaga uwagi",
    held_urgent_body: "Jeśli to nie Ty, anuluj teraz i zabezpiecz konto.",
    held_progress_label: "Okres oczekiwania",
    setup_hold_scopes_title: "Zmiany do wstrzymania",
    sign_in_waiting_chip: "Oczekiwanie na zatwierdzenie",
    panic_will_sign_out: "Wylogowuje każdą nowszą lub niezatwierdzoną sesję",
    panic_will_remove_devices: "Usuwa zatwierdzające dodane po tym urządzeniu",
    panic_will_cancel_changes: "Anuluje każdą wstrzymaną zmianę",
    section_protections_count: "Włączone zabezpieczenia: {{on}} z {{total}}",
    section_on_description:
      "Twoje zatwierdzone urządzenia chronią logowania i ważne zmiany.",
    intro_title: "Aster Guard",
    intro_lead:
      "Dzięki Aster Guard Twoje własne urządzenia zatwierdzają każde nowe logowanie, a ryzykowne zmiany czekają, abyś mógł je zatrzymać.",
    intro_approve_title: "Zatwierdzaj nowe logowania",
    intro_approve_body:
      "Wpisz liczbę z nowego urządzenia na zaufanym telefonie.",
    intro_hold_title: "Wstrzymuj ryzykowne zmiany",
    intro_hold_body:
      "Zmiany hasła, odzyskiwania i przekazywania czekają, aż potwierdzisz je na zaufanym urządzeniu, więc możesz je zatrzymać.",
    intro_rescue_title: "Zachowaj kod ratunkowy",
    intro_rescue_body:
      "Jeśli stracisz wszystkie urządzenia, kod ratunkowy pozwoli Ci wrócić na konto, a nikt w Aster nie może wyłączyć Guard za Ciebie.",
    intro_note:
      "Aster Guard jest bezpłatny w każdym planie, a konfiguracja zajmuje około minuty.",
    intro_start: "Skonfiguruj Aster Guard",
    intro_not_now: "Nie teraz",
    section_header_on: "Aster Guard jest włączony",
    section_header_off: "Aster Guard jest wyłączony",
    section_header_on_description:
      "Nowe logowania wymagają zatwierdzenia na jednym z Twoich urządzeń.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Ochrona",
    section_off_description:
      "Aster Guard jest wyłączony. Skonfiguruj go, aby zatwierdzać nowe urządzenia z zaufanego urządzenia.",
    setup_scope_forwarding_description:
      "Nowe adresy przekierowania i zmiany reguł poczty czekają, zanim zaczną obowiązywać.",
    setup_scope_recovery_password_description:
      "Zmiany hasła oraz nowe adresy e-mail lub numery telefonu do odzyskiwania czekają, zanim zaczną obowiązywać.",
    setup_scope_security_export_description:
      "Wyłączenie uwierzytelniania dwuskładnikowego i eksport danych lub kluczy czekają, zanim zaczną obowiązywać.",
    panic_sessions_label: "wylogowanych sesji",
    panic_sessions_label_one: "sesja wylogowana",
    panic_sessions_label_few: "wylogowane sesje",
    panic_sessions_label_many: "wylogowanych sesji",
    panic_sessions_label_other: "wylogowanych sesji",
    panic_devices_label: "usuniętych urządzeń",
    panic_devices_label_one: "urządzenie usunięte",
    panic_devices_label_few: "usunięte urządzenia",
    panic_devices_label_many: "usuniętych urządzeń",
    panic_devices_label_other: "usuniętych urządzeń",
    panic_changes_label: "anulowanych zmian",
    panic_changes_label_one: "zmiana anulowana",
    panic_changes_label_few: "anulowane zmiany",
    panic_changes_label_many: "anulowanych zmian",
    panic_changes_label_other: "anulowanych zmian",
    error_paused:
      "Aster Guard wstrzymał to żądanie po zbyt wielu próbach. Możesz spróbować ponownie o {{time}}.",
    error_paused_soon:
      "Aster Guard wstrzymał to żądanie po zbyt wielu próbach. Spróbuj ponownie za chwilę.",
    error_too_many:
      "To konto ma teraz zbyt wiele żądań logowania. Możesz spróbować ponownie o {{time}}.",
    error_too_many_soon:
      "To konto ma teraz zbyt wiele żądań. Zaczekaj chwilę i spróbuj ponownie.",
    error_request_gone:
      "To żądanie wygasło lub zostało już obsłużone na innym urządzeniu.",
    error_device_required:
      "Tylko zatwierdzone urządzenie może to zrobić. Użyj urządzenia zatwierdzonego w Aster Guard.",
    error_not_allowed:
      "To urządzenie nie może tego zrobić. Użyj innego zatwierdzonego urządzenia.",
    error_disabled:
      "Aster Guard jest wyłączony na tym koncie, więc nie ma nic do zatwierdzenia.",
    error_request_conflict:
      "Inne urządzenie zmieniło to żądanie w tym samym czasie. Odśwież stronę i spróbuj ponownie.",
    error_last_device:
      "To jedyne urządzenie zatwierdzone w Aster Guard, więc nie możesz go usunąć ani wylogować. Najpierw zatwierdź inne urządzenie lub wyłącz Aster Guard.",
    error_backup_device_required:
      "Aby włączyć Aster Guard, najpierw zaloguj się do Aster na drugim urządzeniu, na przykład na telefonie lub innym komputerze.",
    step_phone_title: "Włącz na telefonie",
    step_phone_body: "Otwórz Aster Mail i przejdź do Ustawienia > Aster Guard.",
    step_device_title: "Dodaj drugie urządzenie",
    step_device_body:
      "Zaloguj się na innym telefonie lub komputerze, aby mieć urządzenie zapasowe.",
    error_device_pending:
      "To urządzenie będzie mogło zatwierdzać żądania od {{time}}.",
    error_device_pending_soon:
      "To urządzenie nie jest jeszcze zatwierdzone. Za kilka minut będzie mogło zatwierdzać żądania.",
    error_held:
      "Aster Guard wstrzymuje tę zmianę, aby chronić Twoje konto. Zacznie obowiązywać o {{time}}, chyba że ją anulujesz.",
    error_held_soon:
      "Aster Guard wstrzymuje tę zmianę, aby chronić Twoje konto. Wkrótce zacznie obowiązywać, chyba że ją anulujesz.",
    error_upgrade:
      "Ta wersja Aster Mail jest nieaktualna. Zaktualizuj aplikację i spróbuj ponownie.",
    error_action_invalid:
      "Aster Guard nie mógł zweryfikować podpisu tego urządzenia. Odśwież stronę i spróbuj ponownie.",
    error_step_up: "Aby kontynuować, ponownie potwierdź swoją tożsamość.",
    step_up_password_wrong: "Hasło jest nieprawidłowe.",
    step_up_password_wrong_held:
      "Hasło jest nieprawidłowe. Dopóki zmiana hasła jest wstrzymana, wpisz obecne hasło, a nie nowe.",
    step_up_code_wrong:
      "Kod uwierzytelniający jest nieprawidłowy. Wpisz aktualny kod z aplikacji uwierzytelniającej.",
    step_up_code_required:
      "Wpisz 6-cyfrowy kod z aplikacji uwierzytelniającej.",
    step_up_key_failed:
      "Nie udało się zweryfikować klucza bezpieczeństwa. Spróbuj ponownie.",
    step_up_attempts_left:
      "Pozostałe próby przed zablokowaniem konta na 15 minut: {{count}}.",
    step_up_attempts_left_one:
      "Pozostała 1 próba przed zablokowaniem konta na 15 minut.",
    step_up_attempts_left_other:
      "Pozostałe próby przed zablokowaniem konta na 15 minut: {{count}}.",
    step_up_locked:
      "Zbyt wiele nieprawidłowych prób, więc konto jest zablokowane. Możesz spróbować ponownie o {{time}}.",
    step_up_locked_soon:
      "Zbyt wiele nieprawidłowych prób. Zaczekaj chwilę i spróbuj ponownie.",
    step_up_description_password_held:
      "Zmiana hasła jest wstrzymana. Aby potwierdzić tożsamość, wpisz obecne hasło, a nie nowe. Jeśli używasz aplikacji uwierzytelniającej, wpisz też jej kod.",
    error_device_keys:
      "Klucze Aster Guard tego urządzenia są nieprawidłowe. Usuń to urządzenie z Aster Guard i dodaj je ponownie.",
    error_device_unknown:
      "Aster Guard nie rozpoznaje tego urządzenia. Dodaj je ponownie w ustawieniach Aster Guard.",
    error_veto_invalid:
      "Nie możesz już zatrzymać tego odzyskiwania, ponieważ zostało zakończone lub już zatrzymane.",
    error_offline: "Jesteś offline. Sprawdź połączenie i spróbuj ponownie.",
    sign_in_where_to_approve:
      "Żądanie pojawia się w Aster Mail na Twoich zatwierdzonych urządzeniach, na przykład na telefonie. Otwórz tam Aster Mail, aby je zatwierdzić.",
    sign_in_paused_until:
      "Było zbyt wiele prób, więc to żądanie jest wstrzymane do {{time}}.",
    sign_in_again: "Zaloguj się ponownie",
    sign_in_on_hold_title: "Logowanie wstrzymane",
    sign_in_on_hold_until:
      "Logowanie na tym koncie jest wstrzymane, ponieważ kilka żądań pozostało bez odpowiedzi. Możesz spróbować ponownie o {{time}}.",
    switches_join_denied:
      "Twoje drugie urządzenie odrzuciło żądanie dodania tej przeglądarki.",
    switches_join_expired:
      "Żądanie dodania tej przeglądarki wygasło. Spróbuj ponownie i zatwierdź je na drugim urządzeniu.",
    setup_who_for:
      "Aster Guard jest przeznaczony dla kont wysokiego ryzyka. Po konfiguracji każde nowe logowanie wymaga zatwierdzenia na zatwierdzonym urządzeniu, a wyłączenie Aster Guard trwa 24 godziny.",
    setup_only_device_warning:
      "Ta przeglądarka stanie się Twoim jedynym zatwierdzonym urządzeniem. Jeśli stracisz do niej dostęp, do zalogowania będziesz potrzebować kodu ratunkowego.",
    setup_carry_device_tip:
      "Po konfiguracji zatwierdź urządzenie, które zawsze masz przy sobie, na przykład telefon.",
    intro_hold_timing_body:
      "Zmiany hasła i zabezpieczeń czekają 24 godziny, przekazywanie i reguły poczty 1 godzinę, a zmiany odzyskiwania 72 godziny, aby można je było zatrzymać.",
    setup_progress_keys: "Krok 1 z 3: tworzenie kluczy tego urządzenia",
    setup_progress_server: "Krok 2 z 3: włączanie Aster Guard na Twoim koncie",
    setup_progress_device:
      "Krok 3 z 3: zapisywanie tego urządzenia jako zatwierdzonego",
    setup_retry: "Spróbuj ponownie",
  },
  settings_keywords: {
    date_headers:
      "data, nagłówki, grupowanie, sekcje, dzisiaj, wczoraj, tydzień, miesiąc, starsze, zwiń, nadawca, od",
    theme_dark: "tryb ciemny, tryb nocny, ciemny motyw, motyw",
    theme_light: "tryb jasny, jasny motyw, motyw",
    theme_system:
      "motyw systemowy, motyw automatyczny, zgodnie z urządzeniem, ustawienia systemu",
    theme_sync_across_devices:
      "synchronizacja motywu, motyw na urządzenie, motyw urządzenia, osobny motyw",
    hide_scrollbars:
      "paski przewijania, ukryj paski przewijania, przewijanie, scroll",
    custom_theme_colors_title:
      "motyw kolorystyczny, fioletowy, zielony, różany, pomarańczowy, morski, indygo, bursztynowy, cyjan, łupkowy, aster niebieski, niebieski, limonkowy, fuksja, magenta, szmaragdowy, różowy, czarny, ciemny, oled, kolor akcentu",
    custom_theme_title:
      "własny kolor, paleta, kolor bazowy, własna paleta, starplan, motyw premium",
    fonts_title: "czcionki, fonty, krój pisma, typografia",
    fill_all_icons: "wypełnione ikony, styl ikon",
    font_choice_title:
      "zmiana czcionki, krój pisma, rodzina czcionek, czcionka, starplan",
    writing_font_title: "czcionka edytora, pisanie",
    email_font_choice_title:
      "monospace, mono, czcionka wiadomości, czcionka do czytania, czcionka e-maili, courier",
    density: "gęstość układu, kompaktowy, wygodny, przestronny",
    settings_search_language: "język, ustawienia regionalne, region",
    date_format: "format daty, dd/mm/rrrr, mm/dd/rrrr, styl daty",
    time_format: "12 godzin, 24 godziny, zegar, format czasu",
    time_zone: "strefa czasowa, utc, region, czas lokalny",
    alias_display_name_label:
      "zmień nazwę, nazwa użytkownika, pseudonim, zdjęcie profilowe, awatar, obrazek, zmień zdjęcie",
    common_recovery_email_label:
      "e-mail odzyskiwania, zapasowy e-mail, e-mail do resetu, nie pamiętam hasła",
    session_timeout:
      "automatyczne wylogowanie, auto wylogowanie, limit bezczynności, wyloguj automatycznie",
    timeout_duration:
      "długość sesji, wyloguj po, czas bezczynności, okres nieaktywności",
    key_rotation_interval:
      "automatyczna rotacja kluczy, harmonogram rotacji, wiek klucza, częstotliwość rotacji",
    key_history_limit:
      "stare klucze, zachowaj poprzednie klucze, archiwum kluczy, liczba kluczy",
    common_delete_account: "usuń konto, zamknij konto, likwidacja konta",
    font_size: "rozmiar czcionki, większy tekst, powiększenie, rozmiar tekstu",
    reduce_motion: "ogranicz ruch, animacje, przejścia",
    high_contrast: "kontrast, wysoki kontrast, widoczność, dostępność",
    common_change_password_label:
      "zmień hasło, resetuj hasło, aktualizuj hasło",
    criterion_two_factor:
      "2FA, totp, aplikacja uwierzytelniająca, otp, google authenticator, dwuskładnikowe, weryfikacja dwuetapowa",
    settings_search_passkeys:
      "klucze dostępu, passkey, FIDO, webauthn, biometria, face id, touch id, odcisk palca, klucz sprzętowy, YubiKey, fido2, klucz bezpieczeństwa, klucz usb, zmień nazwę klucza",
    backup_codes: "kody zapasowe, kody odzyskiwania, kody jednorazowe",
    settings_search_account_recovery:
      "przywróć konto, nie pamiętam hasła, metody odzyskiwania, odzyskiwanie konta",
    feature_recovery_codes:
      "wygeneruj kody ponownie, kody zapasowe, fraza odzyskiwania, kody jednorazowe, kody odzyskiwania",
    settings_search_active_sessions:
      "aktywne sesje, wyloguj wszystkie urządzenia, wyloguj wszędzie, historia logowań",
    link_device:
      "dodaj urządzenie, sparuj urządzenie, zaloguj się na innym urządzeniu, kod urządzenia",
    account_security_review_cta:
      "kontrola bezpieczeństwa, wynik ochrony, ochrona konta, sprawdź bezpieczeństwo",
    export_public_key_label:
      "pobierz klucz publiczny, udostępnij klucz publiczny, algorytm klucza, ecc, curve25519, rsa, algorytm",
    export_private_key_label:
      "pobierz klucz prywatny, kopia klucza prywatnego, importuj klucz, prześlij klucz, przywróć klucz",
    rotate_keys_now:
      "rotacja klucza szyfrowania, rotacja kluczy, nowy klucz, wygeneruj klucz ponownie",
    feature_recovery_codes_encryption:
      "wygeneruj kody ponownie, kody zapasowe, kody odzyskiwania",
    storage_format_title: "format przechowywania, ipfs, zdecentralizowany",
    attach_public_key_title:
      "dołącz klucz publiczny, udostępnij mój klucz, plik klucza pgp, asc",
    obscure_subject_title:
      "ukryj temat, chronione nagłówki, zaszyfrowany temat, szyfrowanie tematu",
    trusted_devices:
      "zaufane urządzenia, zapamiętane urządzenia, lista urządzeń",
    trusted_devices_revoke:
      "odwołaj urządzenie, usuń urządzenie, cofnij zaufanie",
    sign_out_all_other:
      "wyloguj urządzenie, wyloguj inne urządzenia, wyloguj wszędzie",
    create_alias: "nowy alias, dodaj alias, utwórz alias, maskowany e-mail",
    settings_search_custom_domain:
      "własna domena, dodaj domenę, konfiguracja domeny",
    domain_purchase_banner_cta:
      "kup domenę, zarejestruj domenę, wyszukaj domenę, nowa domena",
    verify_all_records:
      "weryfikacja domeny, zweryfikuj domenę, konfiguracja DNS, sprawdź rekordy",
    settings_search_dns_records: "rekordy DNS, rekord mx, DKIM, SPF, dmarc",
    common_delete_alias: "usuń alias, dezaktywuj alias, skasuj alias",
    current_plan: "plan, subskrypcja, pakiet, obecny plan",
    manage_plan: "ulepsz plan, ulepszenie, zmień plan, pro, star, supernova",
    cancel_subscription: "anuluj, anuluj subskrypcję, obniż plan, rezygnacja",
    settings_search_payment_method:
      "metoda płatności, karta kredytowa, dodaj kartę, zaktualizuj kartę",
    billing_history:
      "faktury, paragony, wcześniejsze płatności, historia rozliczeń",
    settings_search_storage_add_on:
      "kup miejsce, dodatkowe miejsce, więcej przestrzeni, dodatek pamięci",
    your_referral_link:
      "kod polecający, kod zaproszenia, udostępnij kod, link polecający",
    copy_link: "zaproś znajomego, poleć, udostępnij, kopiuj link",
    gmail_import: "import z gmaila, import google, przenieś z gmaila",
    outlook_import: "import z outlooka, import microsoft, przenieś z outlooka",
    manual_import:
      "import przez IMAP, import IMAP, import pop3, migracja IMAP, mbox, eml, proton, protonmail, import ręczny",
    bridge_app_name:
      "pobierz Bridge, instalator, Bridge na komputer, thunderbird, apple mail, mac mail",
    bridge_cli_name:
      "cli, wiersz poleceń, terminal, headless, ssh, serwer, aster-bridge",
    smtp_tokens:
      "ustawienia SMTP, serwer SMTP, port SMTP, poczta wychodząca, ustawienia IMAP, serwer IMAP, port IMAP, poczta przychodząca, pop3, jmap",
    settings_search_connect_apple_mail:
      "konfiguracja apple mail, mac mail, połącz apple mail",
    common_push_notifications:
      "powiadomienia push, włącz powiadomienia, wyłącz powiadomienia",
    ext_v2_notify_sources_title:
      "źródła powiadomień, konta zewnętrzne, połączone konta, powiadomienia konta",
    notification_sound:
      "dźwięk nowej wiadomości, dźwięk, dzwonek, odtwarzaj dźwięk, wycisz, dźwięk powiadomień",
    iconic_sounds:
      "efekty dźwiękowe, dźwięk, dzwonek, dźwięk wysyłania, cofnij wysłanie, dźwięki aster",
    badge_count_setting:
      "licznik na ikonie, plakietka ikony aplikacji, liczba nieprzeczytanych, plakietka",
    toast_position:
      "pozycja powiadomień, pozycja okienka, prawy górny róg, prawy dolny róg, lewy górny róg, lewy dolny róg",
    add_signature: "nowy podpis, utwórz podpis, dodaj podpis",
    signature_mode:
      "edytuj podpis, tryb podpisu, podpis html, tekst sformatowany, podpis zwykłym tekstem, automatyczny, ręczny",
    create_template: "nowy szablon, dodaj szablon, utwórz szablon",
    email_templates_title:
      "zarządzaj szablonami, edytuj szablon, usuń szablon, szablony e-maili",
    settings_search_reading_pane:
      "panel odczytu, panel podglądu, widok podzielony",
    settings_view_mode:
      "ustawienia w okienku, ustawienia na pełnym ekranie, okno ustawień, otwórz ustawienia",
    feature_undo_send: "cofnij wysłanie, wycofaj e-mail, odwołaj wiadomość",
    family_filters_action_mark_read:
      "oznacz jako przeczytane, przeczytane, nieprzeczytane",
    auto_advance:
      "automatyczne przejście, następny e-mail, otwórz następny, otwórz automatycznie",
    swipe_actions: "akcje przesunięcia, gest przesunięcia, przesuwanie",
    alias_pref_unsubscribe_block_contact:
      "zablokuj nadawcę, lista zablokowanych, banuj nadawcę",
    settings_search_allowlist:
      "lista dozwolonych, biała lista, bezpieczni nadawcy, zaufani nadawcy",
    mail_rules_create_rule:
      "dodaj regułę, nowy filtr, utwórz filtr, filtr, filtry, filtr poczty, porządkuj pocztę",
    settings_search_auto_label:
      "automatyczna etykieta, oznaczanie e-maili, etykietowanie",
    settings_search_auto_archive: "automatyczna archiwizacja, auto archiwum",
    mail_move_to_folder: "przenieś do folderu, folder, porządkuj",
    smtp_token_generate:
      "token SMTP, hasło SMTP, hasło aplikacji, utwórz token, odwołaj token SMTP, usuń token",
    your_feedback:
      "opinia, zgłoś błąd, raport błędu, prześlij błąd, prośba o funkcję, zaproponuj funkcję",
    other_ways_to_reach:
      "uzyskaj pomoc, zgłoszenie do pomocy, kontakt z nami, wsparcie",
    developer_mode: "tryb deweloperski, tryb programisty, tryb debugowania",
    network: "sieć, logi żądań, logi api, łączność",
    updates_check_now: "sprawdź aktualizacje, aktualizuj teraz, nowa wersja",
    settings_search_auto_update:
      "automatyczne aktualizacje, aktualizuj automatycznie",
    updates_release_notes: "informacje o wersji, lista zmian, co nowego",
    storage_member_allocation_title:
      "pamięć rodzinna, przydziel miejsce, miejsce dla członka",
    family_invite_member: "zaproś członka rodziny, dodaj członka, zaproś osobę",
    fam_org_tab_members:
      "zarządzaj członkami rodziny, członkowie rodziny, członkowie",
    fam_kids_tab: "konta dzieci, konto dziecka, dzieci",
    email_view_mode:
      "okienko, widok podzielony, pełna strona, otwórz e-mail, układ odczytu",
    close_popup_on_outside_click:
      "okienko, kliknij poza, zamknij okienko, odrzuć",
    open_popup_maximized: "okienko, pełny ekran, maksymalizuj",
    compose_window_mode:
      "pływające okienko, pisanie na pełnym ekranie, zminimalizowane pisanie, układ okna pisania",
    reduce_transparency: "przezroczystość, rozmycie, nieprzezroczysty",
    underline_links: "linki, podkreślenie, podkreślaj linki",
    dyslexia_friendly_font: "dysleksja, opendyslexic, czytelna czcionka",
    text_spacing: "odstęp liter, wysokość wiersza, odstępy, interlinia",
    compact_mode: "tryb kompaktowy, gęstość, odstępy, więcej treści",
    common_enable_shortcuts:
      "skróty klawiszowe, skróty, przypisania klawiszy, nawigacja klawiaturą, czytnik ekranu, dostępność",
    common_keyboard_shortcuts:
      "lista skrótów, lista skrótów klawiszowych, pokaż wszystkie skróty",
    low_network_mode_label:
      "sieć, wydajność, wolne połączenie, połączenie taryfowe, oszczędzanie danych, zwykły tekst, przepustowość, offline",
    primary_address_label: "adres e-mail, główny adres, adres podstawowy",
    change_address: "zmień nazwę, nowy adres, zmień e-mail, zmień adres",
    common_inactivity_window:
      "automatyczne wylogowanie, limit sesji, bezczynność",
    common_reset_all_settings:
      "domyślne, przywróć domyślne, ustawienia fabryczne, resetuj ustawienia",
    settings_search_quiet_hours:
      "nie przeszkadzać, cisza, harmonogram, godziny ciszy, wycisz",
    toast_duration: "czas powiadomienia, czas wyświetlania okienka, jak długo",
    notification_content:
      "prywatność, ukryj nadawcę, ukryj temat, podgląd powiadomienia, ekran blokady, treść",
    new_emails:
      "powiadom o nowej poczcie, alert poczty przychodzącej, nowe e-maile",
    replies: "odpowiedzi, powiadomienia o odpowiedziach",
    send_test_notification:
      "powiadomienie testowe, wypróbuj powiadomienie, test powiadomień",
    muted_categories:
      "wycisz kategorię, wyciszone kategorie, oferty, newslettery, społeczności, powiadomienia, zakupy, dyskusje, finanse, podróże, sklepy, promocje, aktualizacje",
    translate_incoming:
      "tłumaczenie, tłumacz, język, bergamot, tłumacz przychodzące",
    translate_my_languages: "znane języki, nie tłumacz, języki, które czytasz",
    translate_never_languages:
      "nigdy nie tłumacz, pomiń tłumaczenie, wyklucz język",
    translation_packs:
      "pakiet językowy, pobierz, miejsce, offline, usuń modele",
    conversation_grouping:
      "wątek, widok wątków, grupuj e-maile, grupuj w wątki, widok konwersacji, wątkowanie",
    conversation_order:
      "najstarsze najpierw, najnowsze najpierw, kolejność wątku",
    thread_count_position:
      "liczba wiadomości w wątku, pozycja plakietki, licznik wątku",
    reading_pane_position:
      "panel podglądu, po prawej, na dole, ukryty, pozycja panelu odczytu",
    force_dark_mode_emails:
      "ciemne e-maile, odwróć kolory e-maila, tryb ciemny w e-mailach",
    sidebar_width:
      "rozmiar paska bocznego, szerokość panelu, szerokość paska bocznego",
    minimize_sidebar:
      "zwiń pasek boczny, ukryj pasek boczny, minimalizuj pasek",
    show_reply_buttons:
      "przycisk odpowiedz, przycisk przekaż, ukryj odpowiedz, mniej bałaganu",
    show_inbox_footer: "stopka, pasek miejsca, ukryj stopkę, dolny pasek",
    show_side_panel: "pasek kontaktów, panel boczny, wyłącz panel boczny",
    reset_sidebar_layout:
      "zresetuj pasek boczny, domyślny pasek boczny, przywróć pasek boczny",
    sidebar_layout:
      "zmień kolejność paska bocznego, ukryj foldery, ukryj etykiety, ukryj aliasy, ukryj elementy paska, kolejność paska bocznego, lewy panel",
    default_reply: "odpowiedz wszystkim, odpowiedz nadawcy, domyślna odpowiedź",
    auto_save_recipients_to_contacts:
      "automatyczny zapis kontaktów, ostatni odbiorcy, zapisuj kontakty automatycznie, książka adresowa",
    reactions_enabled: "reakcje, reakcje emoji, kciuk w górę",
    emoji_skin_tone: "emoji, odcień skóry, reakcje, dłoń, kolor",
    purge_locked_folder_on_delete:
      "wyczyść folder, zniszcz pocztę, usuń chroniony folder, trwałe usunięcie",
    protected_folders:
      "hasło folderu, zablokuj folder, tryb blokady folderu, odblokuj, chronione foldery",
    folder_lock_mode: "blokuj po wyjściu, odblokowany na sesję, tryb blokady",
    cancellation_period:
      "opóźnienie cofnięcia wysłania, czas na cofnięcie, sekundy, opóźnienie wysyłki, opóźnij wysłanie, zaplanowane wysłanie",
    confirm_delete: "potwierdzenie usunięcia, pytaj przed usunięciem",
    confirm_permanent_delete:
      "potwierdzenie trwałego usunięcia, pytaj przed trwałym usunięciem",
    confirm_archive: "potwierdzenie archiwizacji, pytaj przed archiwizacją",
    confirm_spam: "potwierdzenie spamu, pytaj przed oznaczeniem jako spam",
    spam_filter_enabled:
      "filtr spamu, filtr niechcianej poczty, niechciana poczta, ustawienia spamu, czułość spamu, niski średni wysoki",
    tracking_protection_enabled:
      "blokowanie trackerów, ochrona prywatności, ochrona przed śledzeniem",
    block_spy_pixels:
      "piksel śledzący, piksel szpiegujący, piksel 1x1, śledzenie otwarć",
    block_tracking_links: "utm, śledzenie linków, usuń parametry, czyste linki",
    remote_image_loading:
      "blokuj zdalne obrazy, ładuj obrazy, zewnętrzne obrazy, pytaj przed załadowaniem",
    block_remote_fonts_label:
      "zewnętrzne czcionki, czcionki internetowe, blokuj czcionki",
    block_remote_css_label:
      "zewnętrzne arkusze stylów, zdalne style, blokuj CSS",
    image_cache_label:
      "pamięć podręczna obrazów, zapisane obrazy, zachowaj obrazy",
    image_prefetch_label:
      "wstępne ładowanie obrazów, ładuj obrazy po odebraniu, śledzenie otwarć",
    image_cache_clear_label:
      "wyczyść zapisane obrazy, usuń pamięć podręczną obrazów",
    strip_exif_on_compose_label:
      "exif, usuwanie metadanych, prywatność zdjęć, metadane obrazów",
    send_error_reports_label:
      "telemetria, diagnostyka, raporty awarii, raporty błędów",
    prefer_plain_text_label:
      "wersja tekstowa, alternatywa tekstowa, multipart, zwykły tekst",
    html_rendering_mode_label: "tylko zwykły tekst, wyłącz html, blokuj html",
    settings_search_app_lock:
      "blokada PIN, zablokuj aplikację, kod PIN, blokada aplikacji",
    settings_search_duress_pin:
      "PIN paniki, fałszywy PIN, przymus, PIN awaryjny",
    plan_feat_vanguard: "Vanguard, zaawansowana ochrona, blokada, tryb blokady",
    info_login_alerts_title:
      "powiadomienie o nowym logowaniu, alerty logowania, ostrzeżenia o logowaniu",
    external_link_warnings:
      "ostrzeżenie o linku, podejrzane linki, potwierdzaj linki, linki zewnętrzne",
    unsubscribe_confirm: "wypisz się, potwierdź wypisanie, listy mailingowe",
    settings_search_vacation_reply:
      "automatyczna odpowiedź, poza biurem, nieobecność, wiadomość o nieobecności, autoresponder, urlop",
    auto_forward_tab_label:
      "przekazywanie, automatyczne przekazywanie, przekierowanie poczty, przekaż e-mail, przekazuj całą pocztę",
    settings_search_external_accounts:
      "połączone konta, synchronizacja gmaila, pobieranie poczty, inna skrzynka",
    export_title:
      "pobierz pocztę, kopia zapasowa e-maili, mbox, eml, eksport kontaktów, takeout, menedżer subskrypcji, wypisz się, newslettery, listy mailingowe",
    folder_retention_add:
      "automatyczne czyszczenie folderu, okres przechowywania, automatyczne usuwanie, wyczyść folder, usuń stare e-maile, wygasanie e-maili, starsze niż",
    inbox_categories:
      "karty, karty kategorii, sortowanie skrzynki, główne, oferty, newslettery, społeczności, powiadomienia, zakupy, dyskusje, finanse, podróże, sklepy, promocje",
    learn_from_category_moves:
      "nauka, zapamiętani nadawcy, zapamiętaj kategorię, automatyczne sortowanie, kategoria nadawcy, zapomnij, wyczyść zapamiętanych nadawców, resetuj zapamiętane kategorie",
    custom_categories_title:
      "dodaj kategorię, nowa kategoria, własna karta, własne kategorie",
    settings_search_ghost_aliases:
      "tryb ducha, wygasający alias, tymczasowy e-mail, jednorazowy adres, utwórz alias ducha, anonimowy adres, maskowany e-mail, ukryj e-mail, anonimowy e-mail",
    ghost_aliases_compose_cta: "pisanie w trybie ducha, anonimowe wysyłanie",
    settings_search_directories:
      "katalogi, klucz katalogu, automatyczne tworzenie aliasów, alias wieloznaczny, katalog catch-all",
    catch_all_label:
      "adres catch-all, catch-all, wieloznaczny, dowolny adres, adres zbiorczy",
    settings_search_credits:
      "saldo kredytów, doładowanie, kredyty za polecenia, transakcje, kredyty na odnowienia, kredyty",
    settings_search_build_info:
      "wersja, wydanie, numer kompilacji, środowisko, platforma",
    crypto_status:
      "sejf, odcisk klucza, wiek klucza, WKD, serwer kluczy, kdf, status kryptograficzny",
    email_statistics:
      "liczba e-maili, użyte miejsce, liczba nieprzeczytanych, statystyki",
    service_worker: "sw, pamięć podręczna, pwa, offline, service worker",
    vision: "wzrok, widoczność, kontrast, słaby wzrok",
    reading: "czytanie, czytelność, tekst, komfort czytania",
    motion_layout: "animacja, ruch, układ, gęstość",
    low_network_mode_section_title: "szybkość, wolno, szybko, wydajność, dane",
    display_name:
      "nazwa, imię i nazwisko, twoja nazwa, nazwa nadawcy, profil, nazwa wyświetlana",
    badges_show_on_profile: "odznaka, profil, wyróżnik, pokaż w profilu",
    badges_show_in_signature: "odznaka, podpis, wyróżnik",
    badges_active_badge: "odznaka, wyróżnik, nagroda, wybierz odznakę",
    common_recovery_email:
      "e-mail odzyskiwania, zapasowy e-mail, e-mail do resetu, nie pamiętam hasła",
    recovery_email_reminder:
      "przypomnienie o e-mailu odzyskiwania, przypomnienie odzyskiwania, ukryj przypomnienie, nie pokazuj ponownie",
    auth_profile_color: "kolor awatara, kolor profilu, kolor inicjałów",
    alias_delivery_folder:
      "dostarczaj do, folder, miejsce docelowe, kierowanie poczty aliasu",
    alias_delivery_label: "etykieta, tag, etykieta aliasu",
    alias_apply_existing:
      "istniejąca poczta, sortuj starą pocztę, zastosuj do starych wiadomości",
    alias_note_label: "notatka, memo, komentarz, opis",
    alias_watch_label:
      "ostrzeżenie, alert, nieoczekiwany nadawca, wyciek adresu, sprzedany adres, spam",
    common_websites: "strony internetowe, witryny, rejestracje, używane domeny",
    alias_sent_mail_label: "wysłana poczta, wysłane z aliasu, wychodzące",
    alias_rules_title: "reguły aliasu, filtry, filtr aliasu, reguły",
    alias_sender_pin_mode_label:
      "przypnij nadawcę, przypinanie nadawcy, dozwoleni nadawcy, zablokuj nadawcę, tryb",
    alias_pref_section:
      "preferencje aliasów, domyślne aliasów, opcje aliasów, preferencje",
    alias_pref_default_domain:
      "domena aliasu, domyślna domena, domena nowego aliasu",
    alias_pref_sender_format:
      "format nadawcy, nazwa nadawcy, przekazany nadawca, format wyświetlania",
    alias_pref_readable_reverse:
      "alias zwrotny, alias odpowiedzi, adres nadawcy",
    alias_pref_unsubscribe_action:
      "wypisz się, przycisk wypisania, newsletter, rezygnacja z subskrypcji",
    alias_pref_disabled_response:
      "odbicie, odrzuć, zablokowana poczta, wyłączony alias, zwrot",
    alias_pref_delete_action: "usuń alias, skasuj alias, kosz aliasów",
    sending_blocks_title:
      "wysyłanie z aliasu, wyłącz wysyłanie, blokuj wysyłanie, tylko odbiór",
    email_aliases:
      "alias, aliasy, alternatywny adres, maskowany e-mail, adres przekierowania",
    alias_directories_title:
      "katalog, automatyczne tworzenie, wieloznaczny, alias catch-all, katalogi",
    allowlist_title:
      "lista dozwolonych, biała lista, bezpieczni nadawcy, zaufani nadawcy, nigdy spam",
    interface_zoom:
      "powiększenie, skala, rozmiar interfejsu, skalowanie interfejsu, większy, mniejszy",
    theme:
      "tryb ciemny, tryb jasny, tryb nocny, schemat kolorów, wygląd, motyw",
    language_format_title:
      "język, ustawienia regionalne, region, format daty, format czasu",
    language:
      "ustawienia regionalne, tłumaczenie, język interfejsu, region, język",
    week_starts_on:
      "początek tygodnia, poniedziałek, niedziela, sobota, pierwszy dzień, kalendarz",
    auto_forward_title:
      "przekazywanie, przekaż e-mail, przekierowanie poczty, automatyczne przekazywanie",
    message_list: "lista wiadomości, skrzynka odbiorcza, lista",
    keep_reading_pane_open:
      "okienko odczytu zawsze otwarte, podgląd zawsze widoczny",
    reactions: "reakcje, emoji, reagowanie",
    reading_and_conversations: "czytanie, konwersacje, wątki, wygląd skrzynki",
    calendar_invitations:
      "kalendarz, zaproszenie, spotkanie, wydarzenie, dodawaj automatycznie",
    mark_as_read:
      "stan przeczytania, nieprzeczytane, oznacz jako przeczytane, potwierdzenie odczytu, opóźnienie",
    emails_per_page:
      "rozmiar strony, na stronę, stronicowanie, wyniki, długość listy",
    continuous_scrolling:
      "nieskończone przewijanie, ciągłe przewijanie, ciągła lista, strony, stronicowanie, wczytaj więcej",
    relative_dates: "względne, dzisiaj, wczoraj, znacznik czasu, data, godzina",
    show_alias_indicators: "alias, wskaźnik, plakietka, dostarczono do",
    sender_pictures:
      "awatar, obrazek, zdjęcie, inicjały, obraz nadawcy, profil",
    sender_logos: "firma, logo, loga, favicon, marka, ikona marki, ikona firmy",
    translation: "tłumacz, tłumaczenie, język, obcy",
    navigation_panel: "pasek boczny, nawigacja, lewy panel, foldery",
    composing_and_replies: "pisanie, napisz, odpowiedz, odpowiedzi",
    compose_from_selected_alias: "alias, od, nadawca, pisanie, nowa wiadomość",
    undo_send:
      "cofnij wysłanie, wycofaj e-mail, opóźnij wysłanie, anuluj wysłanie",
    enable_undo_send:
      "cofnij wysłanie, wycofaj e-mail, opóźnij wysłanie, anuluj wysłanie",
    sent_mail: "wysłane, kopie wysłanych, zapisuj wysłane",
    save_sent_copies: "wysłane, kopie wysłanych, zapisuj wysłane",
    confirmations: "potwierdź, pytaj przed, monit, czy na pewno, potwierdzenia",
    spam_filtering_title: "spam, niechciana poczta, filtr, filtr spamu",
    spam_sensitivity:
      "poziom spamu, czułość filtra, agresywny, niski, średni, wysoki",
    auto_delete_spam_after:
      "usuń spam, opróżnij spam, wyczyść niechcianą pocztę, przechowywanie spamu",
    mail_trash: "kosz, usunięte elementy, śmieci",
    auto_delete_trash_after:
      "opróżnij kosz, usuń kosz, wyczyść kosz, przechowywanie w koszu",
    advanced: "zaawansowane, aplikacja na komputer, uruchamianie",
    default_email_app:
      "mailto, domyślna aplikacja poczty, domyślny klient, obsługa linków",
    launch_at_login:
      "uruchamianie, autostart, uruchom przy starcie, otwórz po zalogowaniu",
    start_minimized: "zminimalizowane, w tle, ukryte przy starcie, zasobnik",
    close_to_tray:
      "zasobnik, zasobnik systemowy, w tle, działaj dalej, zamknij",
    hide_dock_on_close:
      "dock, pasek menu, przełącznik aplikacji, ukryj aplikację",
    download_location:
      "pobieranie, pobrane, folder, lokalizacja zapisu, zapisz w, ścieżka pobierania, załączniki",
    sidebar_show_all_folders:
      "foldery, pokaż wszystkie foldery, więcej folderów, rozwiń foldery, pasek boczny",
    sidebar_spam_unread_count:
      "spam, niechciane, nieprzeczytane, licznik, pasek boczny",
    sidebar_label_unread_count:
      "etykiety, tagi, nieprzeczytane, licznik, pasek boczny",
    haptic_feedback_label: "haptyka, wibracje, wibruj",
    customize_toolbar:
      "pasek narzędzi, akcje, przyciski, szybkie akcje, dostosuj pasek",
    academic_discount_title:
      "student, dziennikarz, edukacja, akademicki, zniżka, szkoła",
    change_plan: "ulepsz, obniż plan, zmień plan, przełącz plan, subskrypcja",
    billing_payment_method:
      "karta kredytowa, karta, płatność, zaktualizuj kartę, paypal, metoda płatności",
    switch_to_yearly: "rocznie, roczny, okres rozliczeniowy, oszczędzaj",
    switch_to_monthly:
      "miesięcznie, miesięczny, okres rozliczeniowy, płatność miesięczna",
    cancel_plan: "anuluj, anuluj subskrypcję, obniż plan, przestań płacić",
    use_credits_for_renewals: "kredyty, odnów, odnowienie, saldo kredytów",
    recent_transactions: "transakcje, historia, historia kredytów, płatności",
    credits: "saldo kredytów, doładowanie, kredyty, saldo",
    billing_renewals_heading:
      "odnowienie, odnów, automatyczne odnowienie, następna płatność",
    billing_plan_heading: "plan, subskrypcja, obecny plan, pakiet",
    fam_org_manage_billing:
      "rozliczenia rodziny, płatność rodzinna, plan rodzinny, zarządzaj rozliczeniami",
    family_leave:
      "opuść rodzinę, wyjdź z rodziny, usuń mnie, opuść plan rodzinny",
    fam_org_add_member: "dodaj członka, zaproś, członek rodziny, miejsce",
    fam_org_filters_new: "filtr rodzinny, filtr organizacji, nowy filtr",
    fam_org_sec_require_2fa:
      "wymagaj 2FA, wymuś weryfikację dwuetapową, bezpieczeństwo rodziny",
    fam_org_sec_grace: "okres karencji, nowi członkowie, czas na konfigurację",
    fam_org_sec_max_sessions:
      "limit sesji, maksymalna liczba sesji, urządzenia na członka",
    fam_org_sec_auto_signout:
      "automatyczne wylogowanie, limit sesji, bezczynność",
    referral_program:
      "polecenie, poleć, zaproś znajomych, udostępnij kod, program poleceń",
    add_storage:
      "kup miejsce, dodatkowe miejsce, więcej przestrzeni, dodatek pamięci",
    storage: "miejsce, przestrzeń, limit, dysk, użycie, pamięć",
    available_plans: "plany, cennik, ulepszenie, pakiety",
    compare_plans: "porównaj plany, cennik, funkcje planów, ulepszenie",
    common_contact_support:
      "pomoc techniczna, pomoc, kontakt, pytanie o rozliczenia, wsparcie",
    blocked_senders_title:
      "blokuj, lista zablokowanych, czarna lista, banuj nadawcę, zablokowane adresy",
    bridge_installations:
      "urządzenia Bridge, instalacje, sparowane, odwołaj Bridge",
    bridge_support_title:
      "pomoc Bridge, pomoc w konfiguracji, rozwiązywanie problemów",
    categories_title: "kategorie, karty, karty skrzynki, sortowanie",
    default_sender_group: "wysyłanie, adres nadawcy, nadawca",
    compose_defaults_title: "formatowanie, domyślny format, styl pisania",
    plain_text_compose_label:
      "zwykły tekst, tekst sformatowany, html, format, pisanie",
    compose_default_font_size:
      "rozmiar czcionki, rozmiar tekstu, pisanie, domyślna czcionka",
    compose_default_font_color:
      "kolor czcionki, kolor tekstu, pisanie, domyślny kolor",
    compose_spellcheck:
      "pisownia, sprawdzanie pisowni, czerwone podkreślenie, literówki, spelling",
    reply_include_quoted:
      "cytat, cytowany tekst, oryginalna wiadomość, odpowiedź",
    reply_prefix_subject: "re, prefiks tematu, temat odpowiedzi, dodaj Re:",
    default_sender_title:
      "domyślny nadawca, adres nadawcy, wyślij jako, alias, tożsamość",
    display_address_title:
      "adres wyświetlany, adres konta, własna domena, alias",
    build_info: "wersja, kompilacja, wydanie, numer kompilacji",
    session_account: "sesja, identyfikator konta, sesja debugowania",
    performance: "wydajność, pamięć, szybkość, metryki",
    actions:
      "akcje deweloperskie, wyczyść pamięć podręczną, resetuj, debugowanie",
    alias_tab_domains: "domeny, własna domena, niestandardowa domena",
    domain_purchase_purchased_label:
      "kupione domeny, zakupione domeny, zarejestrowane domeny",
    encryption_behavior:
      "szyfrowanie, PGP, OpenPGP, e2ee, szyfrowanie end-to-end",
    auto_discover_keys_title:
      "WKD, DANE, serwer kluczy, wyszukiwanie klucza, klucze odbiorców",
    encrypt_by_default_title: "zawsze szyfruj, PGP, szyfruj automatycznie",
    require_encryption_title:
      "wymagaj szyfrowania, blokuj nieszyfrowane, wymuś PGP",
    show_encryption_indicators_title:
      "ikona kłódki, plakietka szyfrowania, wskaźnik szyfrowania",
    publish_keys_wkd_title:
      "WKD, web key directory, opublikuj klucz, klucz publiczny",
    alias_pgp_title:
      "alias, PGP, podpis, podpisywanie, klucz publiczny, udostępnianie klucza",
    keyserver_addresses_title:
      "serwer kluczy, publikowane adresy, adresy klucza publicznego",
    key_fingerprint: "odcisk klucza, kod weryfikacyjny, identyfikator klucza",
    external_key_algorithm: "algorytm, rsa, ecc, curve25519",
    external_key_expiry: "wygaśnięcie, data ważności, wygasa, ważność klucza",
    external_key_title:
      "PGP, OpenPGP, gpg, importuj klucz, własny klucz, klucz zewnętrzny, klucz prywatny",
    external_key_your_key: "zaimportowany klucz, klucz PGP, własny klucz",
    external_key_publish_label:
      "opublikuj klucz, zewnętrzni nadawcy, WKD, klucz publiczny",
    encryption_keys: "klucze, klucze szyfrowania, klucze PGP, para kluczy",
    your_encryption_key: "klucz PGP, OpenPGP, klucz publiczny, odcisk klucza",
    export_step_scope_title: "zakres eksportu, co eksportować, wybierz dane",
    export_scope_settings_title:
      "eksport ustawień, eksport reguł, kopia ustawień",
    export_security_section_title:
      "weryfikacja, potwierdź tożsamość, bezpieczeństwo eksportu",
    export_security_password_row_title: "hasło, 2FA, weryfikacja eksportu",
    support_email_label: "pomoc e-mailowa, kontakt, pomoc, adres pomocy",
    support_help_label:
      "centrum pomocy, faq, poradniki, dokumentacja, baza wiedzy",
    support_status_label: "status, awaria, przestój, status usługi, dostępność",
    support_security_label:
      "zgłoszenie bezpieczeństwa, podatność, bug bounty, odpowiedzialne ujawnianie",
    folder_retention_title:
      "automatyczne czyszczenie folderu, okres przechowywania, automatyczne usuwanie, wyczyść folder, usuń stare e-maile",
    mail_rules_templates_button:
      "szablony reguł, gotowe reguły, przykłady, szablony",
    ghost_aliases_title:
      "tryb ducha, jednorazowy adres, tymczasowy e-mail, jednorazowy",
    import_emails_title:
      "import, migracja, przenieś pocztę, przenoszenie e-maili",
    connected_accounts_title:
      "połączone konta, powiązane konta, zewnętrzna skrzynka",
    mail_rules_script: "sieve, skrypt filtrów, import filtrów, eksport filtrów",
    recent_imports: "historia importu, wcześniejsze importy, status importu",
    import_how_it_works: "pomoc importu, jak działa import",
    regroup_conversations_title:
      "pogrupuj ponownie, konwersacje, wątki, grupuj odpowiedzi",
    regroup_conversations_label:
      "pogrupuj ponownie, scal konwersacje, zaimportowana poczta",
    mail_rules_title:
      "filtry, reguły, reguły poczty, porządkowanie, automatyzacja",
    notifications: "powiadomienia, alerty, powiadamiaj",
    desktop:
      "powiadomienia na pulpicie, powiadomienia przeglądarki, alerty systemowe",
    push: "powiadomienia push, powiadomienia mobilne, alerty na telefonie",
    events: "zdarzenia, zdarzenia powiadomień, o czym powiadamiać",
    product_updates:
      "nowości, ogłoszenia, informacje o wersji, wiadomości o produkcie",
    special_offers: "oferty, okazje, zniżki, promocje, marketing",
    quiet_hours: "nie przeszkadzać, cisza, harmonogram, godziny ciszy, wycisz",
    enable_quiet_hours: "nie przeszkadzać, cisza, wycisz, godziny ciszy",
    referral_your_discount: "zniżka, zniżka za polecenie, oszczędności",
    affiliate_program: "program partnerski, partner, prowizja, zarabiaj",
    referral_claim_title: "kod zaproszenia, odbierz polecenie, zrealizuj kod",
    send_referral_to_contacts:
      "wyślij do kontaktów, zaproś kontakty, udostępnij polecenie",
    referral_how_it_works: "jak działają polecenia, pomoc dotycząca poleceń",
    referral_rewards: "nagrody, bonus, darmowe miejsce, zarabiaj",
    referral_history:
      "historia poleceń, zaproszeni znajomi, wcześniejsze polecenia",
    account_recovery_title:
      "odzyskiwanie, przywróć konto, nie pamiętam hasła, metody odzyskiwania",
    common_recover_data_title:
      "odzyskaj dane, zablokowane dane, odblokuj starą pocztę",
    app_lock_pin:
      "PIN, blokada aplikacji, zablokuj aplikację, kod PIN, kod dostępu",
    basics_section_title: "podstawy, hasło, bezpieczeństwo konta",
    duress_pin: "PIN paniki, fałszywy PIN, przymus, PIN awaryjny",
    security_keys:
      "YubiKey, FIDO, webauthn, klucz dostępu, klucz sprzętowy, klucz bezpieczeństwa",
    password: "hasło, zmień hasło, resetuj hasło, fraza hasła",
    browsers_and_devices:
      "sesje, urządzenia, przeglądarki, zalogowane, wyloguj",
    trusted_2fa_title: "zaufane urządzenia, zapamiętaj urządzenie, pomiń 2FA",
    authenticator_app:
      "2FA, dwuskładnikowe, otp, totp, aplikacja uwierzytelniająca, mfa",
    login_alerts_sessions_title:
      "alerty logowania, sesje, powiadomienia o logowaniu",
    recent_sign_ins: "historia logowań, ostatnie logowania, logowania",
    forward_secrecy:
      "poufność przekazywania, forward secrecy, ratchet, rotacja kluczy, pfs",
    tracking_protection_title:
      "tracker, śledzenie, piksel szpiegujący, prywatność, ochrona przed śledzeniem",
    images_section_title: "obrazy, zdalne obrazy, zdjęcia, ładuj obrazy",
    trusted_image_domains_label:
      "zaufane domeny, zawsze ładuj obrazy, dozwolone domeny, wyjątki dla obrazów",
    block_remote_images_label:
      "zdalne obrazy, ładuj obrazy, zewnętrzne obrazy, blokuj obrazy",
    html_content_section_title: "html, bogata treść, style, czcionki",
    error_reports_title:
      "raporty awarii, telemetria, diagnostyka, raporty błędów",
    vanguard_title: "Vanguard, blokada, zaawansowana ochrona, tryb blokady",
    email_signature_title: "podpis, zakończenie, stopka, podpis e-mail",
    show_badges_in_signature: "odznaka, odznaka w podpisie, wyróżnik",
    signature_placement:
      "pozycja podpisu, nad cytatem, pod cytatem, umiejscowienie",
    show_signature_separator: "separator, myślniki, linia podpisu, ogranicznik",
    show_aster_branding: "znak wodny, branding, wysłano z Aster, stopka",
    sound: "dźwięk, audio, dzwonek, głośność",
    storage_breakdown_title:
      "wykorzystanie miejsca, co zajmuje miejsce, podział",
    storage_capacity_title: "pojemność, limit, limit miejsca, przestrzeń",
    desktop_bridge_upgrade_title:
      "Bridge, klient poczty, IMAP, SMTP, program pocztowy",
    desktop_bridge_title: "Bridge, klient poczty, IMAP, SMTP, program pocztowy",
    updates: "aktualizacje, nowa wersja, aktualizuj aplikację",
    updates_auto_label:
      "automatyczna aktualizacja, automatyczne aktualizacje, aktualizuj automatycznie",
    vacation_reply_title:
      "automatyczna odpowiedź, poza biurem, nieobecność, wiadomość o nieobecności, autoresponder, urlop",
    build: "wersja, kompilacja, numer kompilacji, wydanie",
    auth_privacy_policy:
      "polityka prywatności, zasady danych, informacje prawne",
    auth_terms_of_service:
      "warunki, warunki korzystania, regulamin, informacje prawne",
    screener_title:
      "filtr nadawców, nowi nadawcy, nieznani nadawcy, pierwsza wiadomość",
    screener_hold:
      "wstrzymywanie wiadomości, kwarantanna, zatwierdzanie nadawców",
    screener_scope: "aliasy, adresy, które adresy",
    screener_undecided: "automatyczne usuwanie, wygasanie, porządki",
    screener_notify: "powiadomienie o nowym nadawcy, alert",
    screener_bypass_title: "pomiń filtr, zaufani, wyjątki",
    screener_bypass_contacts: "książka adresowa, znajomi",
    screener_bypass_sent_to: "wysłane, wychodzące",
    screener_bypass_replies: "odpowiedź, rozmowa, wątek",
    screener_bypass_allowlist: "biała lista, bezpieczni nadawcy",
    screener_decisions_title: "wpuść, zablokowani nadawcy, zmień decyzję",
  },
  plan_pricing: {
    title: "Jeden plan na całe Aster",
    subtitle:
      "Każdy plan obejmuje pocztę i kalendarz z szyfrowaniem end-to-end, a każdy płatny plan ma 30-dniową gwarancję zwrotu pieniędzy.",
    tabs_label: "Rodzaj planu",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Okres rozliczeniowy",
    monthly: "Miesięcznie",
    annual: "Rocznie",
    save_note: "Oszczędzaj do {{ percent }}%, płacąc co rok",
    most_popular: "Najpopularniejszy",
    free_no_card: "Za darmo na zawsze. Karta nie jest potrzebna.",
    per_month_annual: "miesięcznie, {{ amount }} rozliczane co rok",
    per_month_monthly: "miesięcznie, rozliczane co miesiąc",
    save_per_year: "Oszczędzasz {{ amount }} rocznie",
    save_if_annual: "Oszczędź {{ amount }} przy rozliczeniu rocznym",
    cta_free: "Zacznij za darmo",
    cta_plan: "Wybierz {{ plan }}",
    card_guarantee: "30-dniowa gwarancja zwrotu pieniędzy",
    apps_label: "Dołączone aplikacje",
    list_first: "{{ plan }} obejmuje:",
    list_next: "Wszystko z planu {{ plan }}, a do tego:",
    up_to: "Do {{ number }}",
    unlimited: "Bez limitu",
    storage: "szyfrowanego miejsca",
    shared_storage: "wspólnego miejsca",
    accounts: "osobne konta",
    alias_one: "alias e-mail",
    aliases: "aliasów e-mail",
    domain_one: "własna domena",
    domains: "własnych domen",
    external_account_one: "podłączone konto pocztowe",
    external_accounts: "podłączonych kont pocztowych",
    folders: "foldery, etykiety i reguły poczty",
    attachments: "na załączniki",
    calendar_one_booking: "kalendarze i 1 strona rezerwacji",
    calendar_bookings: "kalendarzy i strony rezerwacji: {{ booking }}",
    privacy: "Szyfrowanie end-to-end i blokowanie elementów śledzących",
    bridge: "Korzystaj z poczty Aster w innych aplikacjach pocztowych",
    vanguard: "Blokada aplikacji Aster Vanguard i tryb Lockdown",
    display_address: "Domena lub alias jako adres główny",
    family_aliases: "Wspólne aliasy rodzinne",
    notes_line:
      "Ceny są w dolarach amerykańskich. Pierwszy płatny plan ma 30-dniową gwarancję zwrotu pieniędzy, a subskrypcję możesz anulować w każdej chwili.",
    compare_all: "Porównaj wszystkie funkcje",
    discounts_line:
      "Studenci i dziennikarze po weryfikacji otrzymują 30% zniżki na Star, Nova i Supernova przez 12 miesięcy.",
    discounts_link: "Sprawdź, czy się kwalifikujesz",
    shared_line:
      "Aby dzielić plan, wybierz Duo dla dwóch osób lub Family dla maksymalnie sześciu.",
    shared_link: "Porównaj Duo i Family",
  },
};
