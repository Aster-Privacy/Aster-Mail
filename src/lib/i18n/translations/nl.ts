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
export const nl = {
  common: {
    get_help: "Hulp krijgen",
    error_page_body: "Probeer het opnieuw. Blijft het gebeuren, bekijk dan onze statuspagina.",
    error_page_missing: "Pagina niet gevonden",
    safety_number_compare: "Veiligheidsnummers vergelijken",
    safety_number_section_title: "Versleuteling",
    safety_number: "Veiligheidsnummer",
    safety_number_not_verified: "Niet geverifieerd",
    safety_number_verified: "Geverifieerd",
    safety_number_status_changed: "Gewijzigd",
    safety_number_changed: "Veiligheidsnummer gewijzigd",
    safety_number_description:
      "Om zeker te weten dat alleen {{name}} je versleutelde mail kan lezen, vergelijk je deze cijfers met die op het apparaat van {{name}}, persoonlijk of tijdens een gesprek.",
    safety_number_changed_description:
      "De versleutelingssleutels van {{name}} zijn gewijzigd. Je mail is nog steeds versleuteld. Om zeker te weten dat niemand anders de sleutels van {{name}} heeft, vergelijk je de veiligheidsnummers opnieuw.",
    safety_number_unavailable:
      "Het veiligheidsnummer is nu niet beschikbaar. Probeer het later opnieuw.",
    safety_number_copy: "Nummer kopiëren",
    safety_number_mark_verified: "Markeren als geverifieerd",
    safety_number_clear: "Verificatie verwijderen",
    safety_number_record_unreadable:
      "De opgeslagen verificatie voor dit contact kan niet worden gelezen op dit apparaat. Verwijder deze en vergelijk het veiligheidsnummer opnieuw.",
    safety_number_save_failed:
      "De verificatie is niet opgeslagen. Probeer het opnieuw.",
    safety_number_check_again: "Opnieuw controleren",
    safety_number_unchecked_description:
      "Aster kan de versleutelingssleutel van {{name}} niet bevestigen op basis van je eerdere controle. Vergelijk de veiligheidsnummers opnieuw om {{name}} als geverifieerd te houden.",
    safety_number_unchecked_send_title: "Eerst veiligheidsnummers vergelijken?",
    safety_number_unchecked_send_description:
      "Aster kan de versleutelingssleutel van {{name}} niet bevestigen op basis van je eerdere controle. Als je dit bericht verstuurt zonder te vergelijken, blijft {{name}} niet geverifieerd en vraagt Aster het de volgende keer opnieuw.",
    safety_number_send_once: "Dit bericht versturen",
    safety_number_unbound_remove:
      "Aster kan de huidige versleutelingssleutel van {{name}} niet aan het account koppelen, dus je kunt hem niet verifiëren. Verwijder de verificatie om niet meer te worden gevraagd om te vergelijken.",
    safety_number_unbound:
      "Je kunt dit veiligheidsnummer nog niet verifiëren, omdat de versleutelingssleutels van dit contact niet overeenkomen met zijn account. Stuur een bericht en probeer het daarna opnieuw.",
    couldnt_load: "Laden mislukt.",
    try_again_action: "Opnieuw proberen",
    merge_primary_label: "Primair",
    merge_make_primary: "Primair maken",
    merge_primary_description:
      "Het primaire contact houdt zijn gegevens en krijgt alle e-mailadressen. De andere contacten gaan naar de prullenmand.",
    add_group: "Groep toevoegen",
    add_new_group: "Nieuwe groep",
    add_to_group: "Aan groep toevoegen",
    added_to_group: "Toegevoegd aan groep",
    bulk_create_hint:
      "Voeg één contact per regel toe. Als je een e-mailadres bij een naam wilt bewaren, zet je het adres tussen punthaken.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} klaar om aan te maken",
    change_history: "Wijzigingsgeschiedenis",
    change_photo: "Foto wijzigen",
    clear_selection: "Selectie wissen",
    contact_change_undone: "Wijziging ongedaan gemaakt",
    contact_restored: "Contact hersteld",
    contacts_created: "{{count}} contacten aangemaakt",
    contacts_created_one: "{{count}} contact aangemaakt",
    contacts_exported: "Contacten geëxporteerd",
    contacts_merged: "Contacten samengevoegd",
    contacts_updated_stat: "Bijgewerkt",
    create_contact: "Contact aanmaken",
    create_multiple_contacts: "Meerdere contacten aanmaken",
    delete_contacts: "Contacten verwijderen",
    delete_group: "Groep verwijderen",
    duplicates_found: "Dubbele contacten gevonden",
    export_selection_vcf: "Exporteren als vCard",
    failed_to_delete_group: "De groep kon niet worden verwijderd.",
    failed_to_load_groups: "Je groepen konden niet worden geladen.",
    frequent_contacts: "Vaak gebruikt",
    frequent_contacts_hint:
      "De contacten die je het vaakst mailt, verschijnen hier.",
    group_contact_count: "{{count}} contacten",
    group_contact_count_one: "{{count}} contact",
    group_member_count: "{{count}} leden",
    group_member_count_one: "{{count}} lid",
    group_created: "Groep aangemaakt",
    group_deleted: "Groep verwijderd",
    open_group_label: "Groep {{name}} openen, {{count}}",
    add_members: "Leden toevoegen",
    add_members_count: "{{count}} toevoegen",
    add_members_title: "Leden toevoegen aan {{name}}",
    add_members_none_left: "Alle contacten zitten al in deze groep.",
    edit_group: "Groep bewerken",
    group_empty_add_hint:
      "Kies Leden toevoegen om contacten aan deze groep toe te voegen.",
    group_members_label: "Leden van {{name}}",
    group_empty_title: "Geen contacten in deze groep",
    group_name: "Groepsnaam",
    groups: "Groepen",
    import_add_to_group: "Geïmporteerde contacten aan een groep toevoegen",
    import_clear_all: "Alles wissen",
    import_no_group: "Geen groep",
    import_select_all: "Alles selecteren",
    import_selected_count: "{{selected}} van {{total}} geselecteerd",
    manage_contacts: "Contacten beheren",
    merge: "Samenvoegen",
    merge_and_fix: "Samenvoegen en corrigeren",
    merged_contact_preview: "Samengevoegd contact",
    no_contact_changes: "Nog geen wijzigingen",
    no_duplicates_found: "Geen dubbele contacten om te corrigeren",
    no_email: "Geen e-mailadres",
    no_frequent_contacts: "Nog geen frequente contacten",
    no_groups_match: "Geen groepen komen overeen met je zoekopdracht",
    no_groups_yet: "Nog geen groepen",
    no_other_contacts: "Geen andere contacten",
    no_published_key: "Geen gepubliceerde sleutel",
    security_center: "Beveiligingscentrum",
    open_contacts: "Contacten openen",
    other_contacts: "Overig",
    other_contacts_hint:
      "Adressen die uit je berichten zijn bewaard en nog geen naam hebben, verschijnen hier.",
    print_contacts: "Contacten afdrukken",
    remove_from_group: "Uit groep verwijderen",
    removed_from_group: "Uit groep verwijderd",
    review_duplicates: "Dubbele contacten bekijken",
    review: "Bekijken",
    add_to_favorites: "Toevoegen aan favorieten",
    remove_from_favorites: "Verwijderen uit favorieten",
    duplicates_found_hint:
      "Voeg ze samen zodat elke persoon één contact heeft.",
    search_groups: "Groepen zoeken",
    select_contact: "Contact selecteren",
    share_contact: "Contact delen",
    some_contacts_not_created:
      "Sommige contacten konden niet worden aangemaakt.",
    trash_days_left: "Nog {{count}} dagen",
    trash_days_left_one: "Nog {{count}} dag",
    undo_change: "Wijziging ongedaan maken",
    delete_folder_account_password: "Accountwachtwoord",
    delete_folder_step_up_hint:
      "Deze map is beveiligd met een wachtwoord. Voer je accountwachtwoord in om de map te verwijderen.",
    delete_folder_totp_code: "Tweestapsverificatiecode",
    delete_folder_purge_option: "De e-mails erin definitief vernietigen",
    delete_folder_purge_warning:
      "Vernietigde e-mails worden op elk apparaat verwijderd en kunnen niet worden hersteld.",
    delete_folder_purge_acknowledge:
      "Ik begrijp dat deze e-mails niet kunnen worden hersteld.",
    delete_folder_purged_items:
      "Map verwijderd en {count} berichten definitief vernietigd.",
    delete_folder_purged_items_one:
      "Map verwijderd en {count} bericht definitief vernietigd.",
    delete_folder_deleted_no_purge:
      "Map verwijderd. De e-mails erin blijven in je account.",
    delete_folder_password_required: "Voer je accountwachtwoord in.",
    delete_folder_totp_required: "Voer je tweestapsverificatiecode in.",
    mail_key_upgrade_title: "Je opgeslagen e-mail wordt bijgewerkt",
    mail_key_upgrade_running:
      "Aster Mail versleutelt je opgeslagen berichten opnieuw met je huidige sleutels. Houd dit venster open tot het klaar is.",
    mail_key_upgrade_progress: "{count} berichten gecontroleerd",
    mail_key_upgrade_progress_one: "{count} bericht gecontroleerd",
    mail_key_upgrade_failed:
      "Aster Mail kon het bijwerken van je opgeslagen berichten niet voltooien. Je e-mail is niet gewijzigd. Controleer je verbinding en probeer het opnieuw.",
    mail_key_upgrade_retry: "Opnieuw proberen",
    mail_key_upgrade_done_title:
      "Sommige oudere berichten kunnen niet worden geopend",
    mail_key_upgrade_skipped:
      "{count} berichten konden nog niet worden bijgewerkt.",
    mail_key_upgrade_skipped_one:
      "{count} bericht kon nog niet worden bijgewerkt.",
    mail_key_upgrade_unreadable:
      "Je huidige sleutels kunnen {count} oudere berichten niet openen. De rest van je mail werkt zoals gewoonlijk en er is niets verwijderd. Om deze berichten te openen, herstel je je gegevens met een herstelcode, een vorig wachtwoord of een sleutelbestand.",
    mail_key_upgrade_unreadable_one:
      "Je huidige sleutels kunnen {count} ouder bericht niet openen. De rest van je mail werkt zoals gewoonlijk en er is niets verwijderd. Om dit bericht te openen, herstel je je gegevens met een herstelcode, een vorig wachtwoord of een sleutelbestand.",
    mail_key_upgrade_unreadable_info_title:
      "Waarom sommige berichten vergrendeld zijn",
    mail_key_upgrade_unreadable_info:
      "Aster Mail versleutelt je mail met sleutels die bij je account horen. Na een wachtwoordwijziging of accountherstel kan voor oudere berichten nog een eerdere sleutel nodig zijn. Als je je gegevens herstelt, wordt die sleutel weer toegevoegd. Als je al je berichten kunt openen, kun je dit venster sluiten.",
    delete_folder_verification_failed:
      "Controleer je wachtwoord en code en probeer het opnieuw.",
    qr_code: "QR-code",
    profile_picture_removed: "Profielfoto verwijderd",
    failed_remove_profile_picture:
      "Je profielfoto kon niet worden verwijderd. Probeer het opnieuw.",
    remove_photo: "Foto verwijderen",
    profile_picture_title: "Profielfoto wijzigen",
    profile_picture_gallery: "Kiezen uit galerij",
    profile_picture_gallery_hint: "Kies een van de Aster-achtergronden",
    profile_picture_upload: "Uploaden vanaf apparaat",
    profile_picture_upload_hint: "JPEG, PNG of WebP, maximaal 5 MB",
    profile_picture_gallery_failed:
      "De galerij is niet geladen. Controleer je verbinding en probeer het opnieuw.",
    profile_picture_categories: "Galeriecategorieën",
    profile_picture_cat_all: "Alles",
    profile_picture_cat_space: "Ruimte",
    profile_picture_cat_night_sky: "Nachtelijke hemel",
    profile_picture_cat_water: "Water",
    profile_picture_cat_planets: "Planeten",
    profile_picture_cat_landscapes: "Landschappen",
    profile_picture_cat_forest: "Bos",
    profile_picture_cat_cities: "Steden",
    profile_picture_cat_aurora: "Poollicht",
    profile_picture_cat_mountains: "Bergen",
    profile_picture_cat_ocean: "Oceaan",
    profile_picture_cat_desert: "Woestijn",
    profile_picture_credit: "Foto: {{credit}}. Bijgesneden en geschaald.",
    toggle_alias: "Deze alias in- of uitschakelen",
    enter_passphrase: "Voer je wachtwoordzin in",
    app_name: "Aster Mail",
    loading_stuck: "Dit duurt langer dan gebruikelijk",
    boot_failed_title: "Aster Mail kan niet worden geladen",
    boot_failed_text: "Controleer je verbinding en probeer het opnieuw.",
    boot_clear_cache: "Cache wissen en opnieuw laden",
    reload_page: "Herladen",
    loading: "Laden...",
    save: "Opslaan",
    cancel: "Annuleren",
    delete: "Verwijderen",
    edit: "Bewerken",
    create: "Aanmaken",
    search: "Zoeken",
    close: "Sluiten",
    confirm: "Bevestigen",
    contact_support: "Contact opnemen met support",
    back: "Terug",
    next: "Volgende",
    previous: "Vorige",
    done: "Klaar",
    yes: "Ja",
    no: "Nee",
    ok: "OK",
    retry: "Opnieuw proberen",
    refresh: "Vernieuwen",
    copy: "Kopiëren",
    copied: "Gekopieerd",
    inactive: "Inactief",
    download: "Downloaden",
    upload: "Uploaden",
    unsupported_image_type:
      "Dit bestandstype wordt niet ondersteund. Sla de afbeelding op als PNG, JPEG, WebP of GIF en probeer het opnieuw.",
    csv_too_large:
      "Deze CSV heeft meer dan 10.000 rijen. Splits het bestand in kleinere bestanden en importeer ze afzonderlijk om alle rijen te importeren.",
    export: "Exporteren",
    import: "Importeren",
    select_all: "Alles selecteren",
    deselect_all: "Alles deselecteren",
    no_results: "Geen resultaten gevonden",
    show_more: "Meer tonen",
    show_less: "Minder tonen",
    contacts: "Contacten",
    send_feedback_to_aster: "Feedback naar Aster sturen",
    folders: "Mappen",
    add_to_folders: "Aan mappen toevoegen",
    more: "Meer",
    less: "Minder",
    mail: "E-mail",
    labels: "Labels",
    no_folders_yet: "Nog geen mappen",
    no_labels_yet: "Nog geen labels",
    label_unable_to_decrypt: "Kan niet worden ontsleuteld",
    aliases: "Aliassen",
    no_aliases_yet: "Nog geen aliassen",
    storage_used: "Opslag gebruikt",
    storage_under_one_percent: "<1%",
    upgrade: "Upgraden",
    of: "van",
    page: "Pagina",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Aster-apps",
    app_name_mail: "Mail",
    app_name_calendar: "Agenda",
    app_current_tip: "{{app}} (Huidig)",
    app_description_mail: "End-to-end versleutelde e-mail",
    app_you_are_here: "Je bent hier",
    app_description_calendar: "End-to-end versleutelde agenda",
    app_description_domains: "Koop en beheer je domeinen",
    aster_account: "Mijn Aster-account",
    signs_in_as: "Aster-adres: {{email}}",
    workspace_title: "Werkruimte van {{name}} | Aster Mail",
    create_folder: "Map aanmaken",
    create_label: "Label aanmaken",
    more_folders: "{{count}} meer mappen",
    more_labels: "{{count}} meer labels",
    saved: "Opgeslagen",
    settings_not_saved: "Niet opgeslagen",
    saving: "Opslaan...",
    searching: "Zoeken...",
    update: "Bijwerken",
    add: "Toevoegen",
    resend: "Opnieuw verzenden",
    verified: "Geverifieerd",
    not_verified: "Niet geverifieerd",
    reset_all_settings: "Alle instellingen resetten",
    restore_defaults_description:
      "Alle voorkeuren herstellen naar standaardwaarden",
    reset_confirm_message:
      "Alle instellingen resetten? Hiermee worden al je voorkeuren teruggezet naar de standaardwaarden.",
    all_settings_reset: "Alle instellingen naar standaard hersteld",
    delete_account: "Account verwijderen",
    erase_all_data: "Wis al je inhoud en gegevens permanent",
    display_name_visible: "De naam die anderen in je werkruimte zien",
    inactivity_window: "Inactiviteitsperiode",
    inactivity_window_description:
      "Gratis accounts die dit aantal maanden inactief zijn, worden definitief verwijderd. Waarschuwingen gaan naar je Aster-inbox en je herstel-e-mailadres.",
    inactivity_window_info_title: "Hoe het inactiviteitsbeleid werkt",
    inactivity_window_info_description:
      "Als je account gedurende de ingestelde periode geen activiteit heeft, wordt het samen met al je gegevens definitief verwijderd. Activiteit omvat inloggen vanaf elke client: web, desktop, mobiel of Bridge. Je ontvangt waarschuwingsmails na {{first}}, {{second}} en {{final}} zonder activiteit, zowel in je Aster-inbox als op je herstel-e-mailadres. Betalende abonnees zijn uitgezonderd van dit beleid.",
    inactivity_window_step_up_description:
      "Bevestig voor je veiligheid je wachtwoord om de inactiviteitsperiode te wijzigen.",
    inactivity_window_months: "{{n}} maanden",
    inactivity_window_saved: "Inactiviteitsperiode bijgewerkt",
    recovery_email: "Herstel-e-mailadres",
    recovery_email_description:
      "Dit is het e-mailadres dat wordt gebruikt om je account te herstellen",
    recovery_email_modal_description:
      "Dit e-mailadres wordt gebruikt om je account te herstellen als je de toegang verliest.",
    recovery_email_readable_notice:
      "Om verificatie- en wachtwoordherstelberichten naar dit adres te sturen, bewaart Aster Mail een leesbare kopie ervan op de server.",
    enter_recovery_email: "Voer herstel-e-mailadres in",
    enter_valid_email: "Voer een geldig e-mailadres in",
    failed_to_save:
      "Je wijzigingen zijn niet opgeslagen. Controleer je verbinding en probeer het opnieuw. De eerdere versie is er nog.",
    verification_sent:
      "Verificatie-e-mail verzonden naar {{email}}. Controleer je inbox en klik op de link om te verifiëren.",
    verification_email_sent: "Verificatie-e-mail verzonden",
    failed_verification_email:
      "De verificatie-e-mail kon niet worden verzonden. Probeer het zo opnieuw. Je account is ongewijzigd.",
    profile_picture_updated: "Profielfoto bijgewerkt",
    failed_save_profile_picture:
      "Je nieuwe profielfoto is niet opgeslagen. Probeer het opnieuw. De oude foto wordt nog steeds weergegeven.",
    failed_upload_image: "Probeer het opnieuw.",
    valid_image_error:
      "Dit bestand is geen ondersteunde afbeelding. Gebruik een JPEG-, PNG- of WebP-bestand.",
    image_size_error:
      "Deze afbeelding is groter dan de limiet van 5 MB. Gebruik een kleinere of gecomprimeerde afbeelding.",
    recovery_conflict:
      "Dit adres beschermt al het maximum van 20 Aster-accounts. Gebruik een ander adres.",
    copied_to_clipboard: "Naar klembord gekopieerd",
    address_copied_to_clipboard: "Adres naar klembord gekopieerd",
    offline: "Offline",
    back_online: "Weer online",
    dont_ask_again: "Niet meer vragen",
    enable: "Inschakelen",
    test: "Testen",
    preview: "Voorbeeld",
    general: "Algemeen",
    name: "Naam",
    description: "Beschrijving",
    color: "Kleur",
    rename: "Hernoemen",
    remove: "Verwijderen",
    apply: "Toepassen",
    manage: "Beheren",
    undo: "Ongedaan maken",
    undo_all: "Alle {count} ongedaan maken",
    send_now: "Nu verzenden",
    create_subfolder: "Submap maken",
    mute_notifications: "Meldingen dempen",
    unmute_notifications: "Dempen opheffen",
    notifications_muted: "Meldingen gedempt",
    remove_lock: "Vergrendeling verwijderen",
    lock: "Vergrendelen",
    folder_password_settings: "Wachtwoordinstellingen",
    lock_all_folders: "Alle beveiligde mappen vergrendelen",
    lock_all_folders_description:
      "Vergrendelt alle beveiligde mappen die nu ontgrendeld zijn",
    folder_locked_notice: "Map vergrendeld",
    folders_locked_notice: "Beveiligde mappen vergrendeld",
    change_color: "Kleur wijzigen",
    delete_folder: "Map verwijderen",
    edit_reschedule: "Bewerken en opnieuw plannen",
    reschedule: "Opnieuw plannen",
    send_time_updated: "Verzendtijd bijgewerkt",
    cancel_scheduled: "Geplande verzending annuleren",
    unlock_folder: "Map ontgrendelen",
    lock_folder: "Map vergrendelen",
    extra_protection_layer: "Mapwachtwoord",
    lock_folder_description:
      "Je hebt dit wachtwoord nodig om de map te openen. De e-mail erin heeft dezelfde versleuteling als je overige e-mail.",
    unlock_folder_description:
      "Hiermee verwijder je het mapwachtwoord. De e-mail erin houdt dezelfde versleuteling.",
    lock_extra_security: "Je kunt het wachtwoord op elk moment verwijderen.",
    rename_folder: "Map hernoemen",
    rename_folder_description: "Voer een nieuwe naam in voor deze map",
    folder_name: "Mapnaam",
    move_folder: "Map verplaatsen",
    move_folder_description: "Kies een nieuwe bovenliggende map",
    select_parent_folder: "Selecteer bovenliggende map",
    top_level_no_parent: "Hoogste niveau (geen bovenliggend)",
    parent_folder: "Bovenliggende map",
    create_sublabel: "Sublabel maken",
    move_label: "Label verplaatsen",
    move_label_description: "Kies een nieuw bovenliggend label voor dit label",
    select_parent_label: "Selecteer bovenliggend label",
    parent_label: "Bovenliggend label",
    no_parent_label: "Hoogste niveau (geen bovenliggend label)",
    failed_to_move_label: "Dit label is niet verplaatst. Probeer het opnieuw.",
    label_delete_keeps_sublabels:
      "Sublabels worden niet verwijderd. Ze schuiven één niveau omhoog.",
    move_up: "Omhoog",
    hide_from_sidebar: "Verbergen in zijbalk",
    show_in_sidebar: "Tonen in zijbalk",
    hidden_from_sidebar: "Verborgen in zijbalk",
    alias_hidden_from_sidebar_toast: "Alias verborgen in de zijbalk",
    alias_shown_in_sidebar_toast: "Alias getoond in de zijbalk",
    aliases_all_hidden_from_sidebar:
      "Al je aliassen zijn verborgen in de zijbalk.",
    labels_sorted_a_to_z: "Labels gesorteerd van A tot Z",
    move_down: "Omlaag",
    sort_a_to_z: "Sorteren van A tot Z",
    folders_sorted_a_to_z: "Mappen gesorteerd van A tot Z",
    move_to: "Verplaatsen naar",
    change_folder_color: "Mapkleur wijzigen",
    select_a_color: "Kies een kleur",
    delete_folder_warning:
      "Hiermee wordt de map verwijderd. Je kunt dit niet ongedaan maken. De e-mails erin blijven in je account, maar staan niet langer in deze map.",
    delete_folder_subfolders:
      " Submappen worden naar het hoogste niveau verplaatst.",
    delete_folder_confirm: "Weet je zeker dat je de map wilt verwijderen",
    collapse_all: "Alles inklappen",
    expand_all: "Alles uitklappen",
    unsubscribed_successfully: "Afgemeld",
    unsubscribe_error_manual:
      "Uitschrijven is niet gelukt. Selecteer Link openen om je uit te schrijven op de site van de afzender.",
    one_click_unsubscribe_available: "Afmelden met één klik mogelijk",
    email_unsubscribe_available: "Afmelden per e-mail mogelijk",
    unsubscribe_link_available: "Afmeldlink beschikbaar",
    folder_name_too_long:
      "Mapnamen mogen maximaal {{max}} tekens bevatten. Gebruik een kortere naam.",
    folder_already_exists:
      "Je hebt al een map met deze naam. Kies een andere naam.",
    label_name_too_long:
      "Labelnamen mogen maximaal {{max}} tekens bevatten. Gebruik een kortere naam.",
    label_already_exists:
      "Je hebt al een label met deze naam. Kies een andere naam.",
    saved_at_time: "Opgeslagen om {{ time }}",
    saved_on_date: "Opgeslagen op {{ date }}",
    now: "Nu",
    new_message: "Nieuw bericht",
    expand: "Uitvouwen",
    collapse: "Inklappen",
    minimize: "Minimaliseren",
    fullscreen: "Volledig scherm",
    exit_fullscreen: "Volledig scherm sluiten",
    delete_draft: "Concept verwijderen",
    remove_formatting: "Opmaak verwijderen",
    remove_formatting_warning:
      "Als je overschakelt naar platte tekst, wordt alle opmaak uit dit concept verwijderd en kun je die niet herstellen. Je andere concepten worden niet beïnvloed.",
    seconds: "seconden",
    password_protected: "Wachtwoordbeveiligd",
    open_menu: "Menu openen",
    collapse_sidebar: "Zijbalk inklappen",
    expand_sidebar: "Zijbalk uitklappen",
    close_menu: "Menu sluiten",
    keyboard_shortcuts: "Sneltoetsen",
    skip_to_content: "Naar hoofdinhoud gaan",
    main_navigation: "Hoofdnavigatie",
    enable_shortcuts: "Sneltoetsen inschakelen",
    shortcuts_disabled_message:
      "Sneltoetsen zijn uitgeschakeld. Schakel ze in via Instellingen > Uiterlijk > Toegankelijkheid om ze te gebruiken.",
    navigation: "Navigatie",
    actions: "Acties",
    global: "Globaal",
    search_emojis: "Emoji's zoeken...",
    skin_tone: "Huidskleur",
    skin_tone_default: "Standaard",
    skin_tone_light: "Licht",
    skin_tone_medium_light: "Middellicht",
    skin_tone_medium: "Middel",
    skin_tone_medium_dark: "Middeldonker",
    skin_tone_dark: "Donker",
    wrap: "Omwikkelen",
    unwrap: "Uitvouwen",
    source_copied_to_clipboard: "Bron naar klembord gekopieerd",
    phone: "Telefoon",
    company: "Bedrijf",
    street: "Straat",
    city: "Stad",
    state: "Provincie",
    country: "Land",
    birthday: "Verjaardag",
    birthday_month: "Maand",
    birthday_day: "Dag",
    birthday_year_optional: "Jaar (optioneel)",
    notes: "Notities",
    hide_notes: "Notities verbergen",
    sender_note_load_failed: "Je notitie is niet geladen.",
    sender_note_save_failed: "Je notitie is niet opgeslagen.",
    favorite: "Favoriet",
    favorited: "Favoriet",
    added_to_favorites: "Toegevoegd aan favorieten",
    removed_from_favorites: "Verwijderd uit favorieten",
    favorites: "Favorieten",
    has_email: "Heeft e-mail",
    has_phone: "Heeft telefoon",
    has_company: "Heeft bedrijf",
    recently_added: "Recent toegevoegd",
    sort: "Sorteren",
    delete_contact: "Contact verwijderen",
    delete_selected_contacts: "Geselecteerde contacten verwijderen",
    search_contacts: "Contacten zoeken...",
    later_today: "Later vandaag",
    tomorrow: "Morgen",
    this_weekend: "Dit weekend",
    next_week: "Volgende week",
    next_month: "Volgende maand",
    tomorrow_morning: "Morgenochtend",
    in_one_hour: "Over een uur",
    tonight: "Vanavond",
    tomorrow_afternoon: "Morgenmiddag",
    monday_morning: "Maandagochtend",
    search_senders: "Afzenders zoeken...",
    no_senders_found: "Geen afzenders gevonden",
    no_emails_to_process: "Geen e-mails om te verwerken",
    archive_emails_from_sender: "E-mails van afzender archiveren",
    delete_emails_from_sender: "E-mails van afzender verwijderen",
    move_emails_from_sender: "E-mails van afzender verplaatsen",
    compose_new_email: "Nieuwe e-mail opstellen",
    refresh_inbox: "Inbox vernieuwen",
    inbox_refreshed: "Inbox vernieuwd",
    upgrade_plan: "Abonnement upgraden",
    alias_limit_reached: "Aliaslimiet bereikt",
    delete_alias: "Alias verwijderen",
    delete_domain: "Domein verwijderen",
    delete_address: "Adres verwijderen",
    copy_address: "Adres kopiëren",
    copy_value: "Waarde kopiëren",
    enter_password_prompt: "Voer wachtwoord in",
    two_fa_code_placeholder: "6-cijferige 2FA-code",
    export_private_key: "Privésleutel exporteren",
    regenerate_recovery_codes: "Herstelcodes opnieuw genereren",
    search_index: "Zoekindex",
    deleting: "Verwijderen...",
    search_forwarding_rules: "Doorstuurregels zoeken...",
    search_allowlist: "Toelatingslijst zoeken...",
    search_blocked_senders: "Geblokkeerde afzenders zoeken...",
    enter_email_to_block: "Voer e-mailadres in om te blokkeren...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Verifiëren...",
    continue: "Doorgaan",
    processing: "Verwerken...",
    action_cannot_be_undone: "Dit kan niet ongedaan worden gemaakt.",
    discard_changes_title: "Wijzigingen negeren?",
    discard_changes_message:
      "Je wijzigingen zijn niet opgeslagen. Als je nu sluit, ben je ze kwijt.",
    select_placeholder: "Selecteer...",
    processing_count: "Verwerken {{completed}} van {{total}}...",
    add_to_contacts: "Toevoegen aan contacten",
    work: "Werk",
    personal: "Persoonlijk",
    family: "Familie",
    other: "Anders",
    basic: "Basis",
    details: "Details",
    address: "Adres",
    social: "Sociaal",
    photo: "Foto",
    files: "Bestanden",
    fields: "Velden",
    first_name: "Voornaam",
    last_name: "Achternaam",
    email: "E-mail",
    job_title: "Functietitel",
    postal_code: "Postcode",
    website: "Website",
    first_name_placeholder: "Jan",
    last_name_placeholder: "Jansen",
    middle_name: "Tweede naam",
    title: "Titel",
    name_suffix: "Achtervoegsel",
    phonetic_first_name: "Fonetische voornaam",
    phonetic_middle_name: "Fonetische tweede naam",
    phonetic_last_name: "Fonetische achternaam",
    nickname: "Bijnaam",
    role: "Functie",
    department: "Afdeling",
    comment: "Opmerking",
    pronouns: "Voornaamwoorden",
    dates: "Datums",
    related_people: "Gerelateerde personen",
    related_person: "Gerelateerde persoon",
    event: "Gebeurtenis",
    instant_messenger: "Chatdienst",
    social_networks: "Sociale netwerken",
    websites: "Websites",
    instant_messengers: "Instant messengers",
    add_more: "Nog een toevoegen",
    hide: "Verbergen",
    username: "Gebruikersnaam",
    identity: "Identiteit",
    communication: "Communicatie",
    web_security: "Web & beveiliging",
    type_home: "Thuis",
    type_work: "Werk",
    type_other: "Overig",
    type_personal: "Persoonlijk",
    type_custom: "Aangepast",
    custom_label: "Label",
    share_as_text: "Delen als tekst",
    share_as_vcard: "Delen als vCard",
    importing_progress: "{{current}} van {{total}} importeren",
    entry_type: "Type",
    add_address: "Adres toevoegen",
    type_mobile: "Mobiel",
    type_fax: "Fax",
    type_pager: "Pager",
    type_anniversary: "Jubileum",
    type_graduation: "Diploma-uitreiking",
    type_wedding: "Bruiloft",
    type_assistant: "Assistent",
    type_manager: "Manager",
    type_spouse: "Partner",
    type_partner: "Partner",
    type_child: "Kind",
    type_parent: "Ouder",
    type_sibling: "Broer of zus",
    type_friend: "Vriend",
    type_relative: "Familielid",
    type_mother: "Moeder",
    type_father: "Vader",
    type_brother: "Broer",
    type_sister: "Zus",
    relations: "Relaties",
    add_relation: "Relatie toevoegen",
    remove_relation: "Relatie verwijderen",
    relation_type: "Type relatie",
    social_link_placeholder: "Link of gebruikersnaam",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Privé",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@voorbeeld.nl",
    phone_placeholder: "+31 6 12345678",
    company_placeholder: "Bedrijf B.V.",
    job_title_placeholder: "Software-ingenieur",
    notes_placeholder: "Notities over dit contact toevoegen...",
    address_placeholder: "Hoofdstraat 123",
    city_placeholder: "Amsterdam",
    state_placeholder: "Noord-Holland",
    postal_code_placeholder: "1012 AB",
    country_placeholder: "Nederland",
    website_placeholder: "https://voorbeeld.nl",
    delete_contact_confirmation:
      "{{name}} verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_contacts_confirmation:
      "Weet je zeker dat je {{count}} contact(en) wilt verwijderen? Deze actie kan niet ongedaan worden gemaakt.",
    add_new_field_type: "Nieuw veldtype toevoegen",
    field_name_placeholder: "Veldnaam...",
    skip: "Overslaan",
    password_strength_weak: "Zwak",
    password_strength_fair: "Redelijk",
    password_strength_strong: "Sterk",
    password_strength_very_secure: "Zeer veilig",
    password_strength_very_secure_tip:
      "Je wachtwoord is lang en uniek genoeg om niet te worden geraden.",
    selected: "geselecteerd",
    are_you_sure: "Weet je het zeker?",
    go_back: "Ga terug",
    continue_anyway: "Toch doorgaan",
    set_as_default: "Als standaard instellen",
    billing_alert_body:
      "Je betaling is niet gelukt. Je toegang wordt binnenkort beperkt.",
    billing_alert_body_days:
      "Je betaling is niet gelukt. Je toegang wordt over {{days}} dagen beperkt.",
    billing_alert_action: "Betalen",
    billing_confirm_body:
      "Je bank vraagt je om je volgende betaling goed te keuren. Keur deze goed om je abonnement actief te houden.",
    billing_confirm_action: "Betaling goedkeuren",
    dismiss: "Negeren",
    web_sandbox_off_title: "Webinhoud draait zonder de systeemsandbox",
    web_sandbox_off_body:
      "Op deze computer kan Aster Mail de bubblewrap-sandbox niet starten, dus webinhoud draait zonder sandbox. Installeer het pakket bubblewrap, sta niet-geprivilegieerde gebruikersnaamruimten toe en start Aster Mail opnieuw om de sandbox weer in te schakelen.",
    load_content: "Laden",
    open_link: "Link openen",
    zoom_in: "Inzoomen",
    zoom_out: "Uitzoomen",
    zoom_to_fit: "Passend maken",
    no_icon: "Geen pictogram",
    icon_group_essentials: "Basis",
    icon_group_mail: "Mail",
    icon_group_money: "Geld",
    icon_group_work: "Werk",
    icon_group_school: "School",
    color_red: "Rood",
    color_orange: "Oranje",
    color_amber: "Amber",
    color_yellow: "Geel",
    color_lime: "Limoen",
    color_green: "Groen",
    color_emerald: "Smaragd",
    color_teal: "Turkoois",
    color_cyan: "Cyaan",
    color_sky: "Hemelsblauw",
    color_blue: "Blauw",
    color_indigo: "Indigo",
    color_violet: "Violet",
    color_purple: "Paars",
    color_fuchsia: "Fuchsia",
    color_pink: "Roze",
    color_rose: "Oudroze",
    color_custom: "Aangepaste kleur",
    color_brightness: "Helderheid",
    color_hex: "Hexkleur",
    color_hex_invalid: "Voer een hexkleur in, zoals #3b82f6",
    tag_icon_tag: "Label",
    tag_icon_folder: "Map",
    tag_icon_star: "Ster",
    tag_icon_bookmark: "Bladwijzer",
    tag_icon_flag: "Vlag",
    tag_icon_check: "Vinkje",
    tag_icon_bell: "Bel",
    tag_icon_heart: "Hart",
    tag_icon_sparkles: "Sprankels",
    tag_icon_fire: "Vuur",
    tag_icon_bolt: "Bliksem",
    tag_icon_clock: "Klok",
    tag_icon_info: "Info",
    tag_icon_warning: "Waarschuwing",
    tag_icon_envelope: "Envelop",
    tag_icon_at: "At-teken",
    tag_icon_chat: "Chat",
    tag_icon_send: "Verzenden",
    tag_icon_draft: "Concept",
    tag_icon_document: "Document",
    tag_icon_archive: "Archief",
    tag_icon_trash: "Prullenbak",
    tag_icon_shield: "Schild",
    tag_icon_lock: "Slot",
    tag_icon_eye_slash: "Verborgen",
    tag_icon_currency: "Valuta",
    tag_icon_money: "Geld",
    tag_icon_bank: "Bank",
    tag_icon_card: "Kaart",
    tag_icon_wallet: "Portemonnee",
    tag_icon_receipt: "Bon",
    tag_icon_chart: "Grafiek",
    tag_icon_cart: "Winkelwagen",
    tag_icon_gift: "Cadeau",
    tag_icon_ticket: "Ticket",
    tag_icon_crypto: "Crypto",
    tag_icon_briefcase: "Aktetas",
    tag_icon_building: "Gebouw",
    tag_icon_user: "Persoon",
    tag_icon_users: "Personen",
    tag_icon_calendar: "Agenda",
    tag_icon_clipboard: "Klembord",
    tag_icon_presentation: "Presentatie",
    tag_icon_trophy: "Trofee",
    tag_icon_code: "Code",
    tag_icon_key: "Sleutel",
    tag_icon_link: "Koppeling",
    tag_icon_graduation: "Afstudeerhoed",
    tag_icon_book: "Boek",
    tag_icon_pencil: "Potlood",
    tag_icon_calculator: "Rekenmachine",
    tag_icon_beaker: "Bekerglas",
    tag_icon_language: "Taal",
    pronouns_placeholder: "zij/haar, hij/hem, die/hen",
    tag_icon_package: "Pakket",
    tag_icon_home: "Home",
    tag_icon_truck: "Vrachtwagen",
    tag_icon_map_pin: "Kaartspeld",
    tag_icon_camera: "Camera",
    tag_icon_music: "Muziek",
    tag_icon_cloud: "Wolk",
    tag_icon_sun: "Zon",
    tag_icon_moon: "Maan",
    tag_icon_globe: "Globe",
    tag_icon_phone: "Telefoon",
    tag_icon_news: "Nieuws",
    tag_icon_bulb: "Gloeilamp",
    tag_icon_tools: "Gereedschap",
    tag_icon_ban: "Geblokkeerd",
    icon_group_everyday: "Dagelijks",
    random: "Willekeurig",
    custom: "Aangepast",
    standard: "Standaard",
    host: "Host",
    value: "Waarde",
    priority: "Prioriteit",
    instructions: "Instructies",
    tip: "Tip",
    step_x_of_y: "Stap {{current}} van {{total}}",
    not_detected: "Niet gedetecteerd",
    navigate: "Navigeren",
    commands_count: "{{count}} opdrachten",
    commands_count_one: "{{count}} opdracht",
    no_commands_found: "Geen opdrachten gevonden",
    type_command_or_search: "Typ een opdracht of zoek...",
    failed_to_load_emails:
      "Je inbox is niet geladen. Trek omlaag om te vernieuwen of probeer het opnieuw. Je e-mail op de server is veilig.",
    no_emails_match_criteria: "Geen e-mails voldoen aan deze criteria",
    failed_to_update_emails:
      "Deze wijzigingen zijn niet opgeslagen. Probeer het opnieuw. De e-mails zelf zijn ongewijzigd.",
    failed_to_archive_emails:
      "Archiveren is niet voltooid. Probeer het opnieuw. De e-mails staan nog in je Postvak IN.",
    failed_to_unarchive_emails:
      "Verplaatsen naar Postvak IN is niet voltooid. Probeer het opnieuw. De e-mails staan nog in het archief.",
    something_went_wrong: "Er is een fout opgetreden.",
    unexpected_error_refresh:
      "Er is iets misgegaan. Vernieuw de pagina om verder te gaan.",
    unsupported_browser: "Browser niet ondersteund.",
    unsupported_browser_detail: "Probeer een andere browser.",
    try_again: "Opnieuw proberen",
    view_status: "Status bekijken",
    error_details: "Foutdetails",
    unable_to_display_email: "Deze e-mail kan nu niet worden weergegeven.",
    email_render_error:
      "Deze e-mail kan op dit apparaat niet worden weergegeven. Open de e-mail opnieuw of bekijk de onbewerkte bron. Je inbox is niet beïnvloed.",
    unable_to_load_composer: "De opsteller is niet geladen.",
    composer_load_error:
      "De opsteller is niet geladen. Sluit dit venster en open het opnieuw. Je concept is opgeslagen.",
    enter_field_value: "Voer {{field}} in...",
    no_matching_labels: "Geen overeenkomende labels",
    and: "en",
    emails_marked_as_read: "{{count}} e-mail(s) als gelezen gemarkeerd",
    emails_archived: "{{count}} e-mail(s) gearchiveerd",
    emails_moved_to_trash: "{{count}} e-mail(s) naar prullenbak verplaatst",
    emails_starred: "{{count}} e-mail(s) met ster gemarkeerd",
    emails_unstarred: "{{count}} e-mail(s) ster verwijderd",
    emails_permanently_deleted: "{{count}} e-mail(s) permanent verwijderd",
    drafts_deleted: "{{count}} concept(en) permanent verwijderd",
    trash_already_empty: "Prullenbak is al leeg",
    remaining: "resterend",
    creating: "Aanmaken...",
    adding: "Toevoegen...",
    checking: "Controleren...",
    host_name: "Hostnaam",
    dns_required: "Vereist",
    dns_recommended: "Aanbevolen",
    dns_required_tip:
      "Je domein heeft dit record nodig om e-mail te laten werken. Voeg het toe bij je DNS-provider en verifieer het daarna.",
    dns_recommended_tip:
      "Optioneel. Dit record verbetert de bezorging en beveiliging, maar e-mail werkt ook zonder.",
    dns_check_txt_tip:
      "Bewijst dat het domein van jou is. Aster zoekt dit record om dat te bevestigen.",
    dns_check_mx_tip:
      "Stuurt inkomende e-mail voor je domein naar Aster. Zonder dit record kun je geen e-mail ontvangen.",
    dns_check_spf_tip:
      "Vermeldt de servers die e-mail voor je domein mogen verzenden, zodat die minder snel in de spam belandt.",
    dns_check_dkim_tip:
      "Voegt een handtekening toe aan je uitgaande e-mail, zodat ontvangers kunnen zien dat die niet is gewijzigd.",
    dns_check_dmarc_tip:
      "Vertelt ontvangers wat ze moeten doen met e-mail die niet door de SPF- of DKIM-controle komt.",
    dns_status_verified: "Geverifieerd",
    dns_status_warning: "Nog niet ingesteld",
    dns_status_failed: "Record ontbreekt",
    dns_status_verified_note: "Aster heeft dit record gevonden en het klopt.",
    dns_status_warning_note:
      "Aster heeft dit record nog niet gevonden. Voeg het toe bij je DNS-provider en verifieer het daarna.",
    dns_status_failed_note:
      "Dit record werkte eerder, maar Aster kan het nu niet vinden. Voeg het opnieuw toe bij je DNS-provider.",
    dns_caveat_mx_replaces_existing:
      "Dit vervangt bestaande MX-records. Verwijder de MX-records van je vorige mailprovider, anders bereikt nieuwe post Aster niet.",
    dns_caveat_spf_single_record_other_senders:
      "Je domein mag maar één TXT-record hebben dat met v=spf1 begint. Heb je er al een, voeg dan {{include}} daaraan toe in plaats van een tweede record te maken.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Voeg dit als laatste toe, zodra SPF en DKIM geverifieerd zijn. Te vroeg publiceren kan je eigen mail naar spam sturen.",
    dns_caveat_dkim_long_value:
      "Deze waarde is langer dan 255 tekens. Sommige DNS-hosts, zoals Shopify, accepteren zulke lange waarden niet. Als de jouwe hem weigert, gebruik dan een kortere sleutel.",
    dkim_short_key_button: "Kortere sleutel gebruiken",
    dkim_short_key_confirm:
      "Aster vervangt de DKIM-sleutel van dit domein door een 1024-bits sleutel die in 255 tekens past. De naam en de waarde van het record veranderen, dus voeg het nieuwe record toe bij je DNS-host en verwijder het oude.",
    dkim_short_key_confirm_button: "Sleutel vervangen",
    dkim_short_key_working: "Sleutel wordt vervangen",
    dkim_short_key_done:
      "Nieuwe DKIM-sleutel gemaakt. Voeg het nieuwe record toe bij je DNS-host.",
    dkim_short_key_done_auto:
      "Nieuwe DKIM-sleutel gemaakt en gepubliceerd in je DNS.",
    dkim_short_key_wait: "Wacht een paar seconden en probeer het opnieuw.",
    post: "Plaatsen",
    link_copied: "Link naar klembord gekopieerd",
    invite_sent: "Uitnodiging verzonden",
    sent_copy_missing:
      "E-mail verzonden, maar er kon geen kopie in de map Verzonden worden opgeslagen.",
    email_sent: "E-mail verzonden.",
    undo_send_already_sent: "Ongedaan maken mislukt. Al verzonden.",
    undo_send_failed: "Ongedaan maken mislukt. Probeer het opnieuw.",
    draft_saved_as_copy:
      "Dit concept is ergens anders gewijzigd, dus je tekst is als nieuw concept opgeslagen.",
    draft_held_for_account:
      "Dit concept hoort bij een ander account. Schakel terug naar dat account om het op te slaan.",
    undo_send_other_account:
      "Schakel terug naar het account dat dit bericht heeft verzonden om het ongedaan te maken.",
    scheduled_edit_other_account:
      "Als je dit ingeplande bericht wilt bewerken, schakel je terug naar het account dat het heeft ingepland.",
    undo_send_held_for_account:
      "Het bericht is niet verzonden. Het wordt opnieuw geopend wanneer je terugschakelt naar het account dat het heeft geschreven.",
    send_now_other_account:
      "Schakel terug naar het account dat dit bericht heeft geschreven om het nu te verzenden.",
    draft_account_unknown:
      "Aster kan niet bepalen bij welk account dit concept hoort, dus het is niet opgeslagen. Kopieer je bericht voordat je het sluit.",
    send_reopened_on_switch:
      "Je bericht is niet verzonden omdat je van account bent gewisseld. Het is opnieuw geopend zodat je het kunt controleren en verzenden.",
    send_lost_on_switch:
      "Een bericht dat je aan het verzenden was, is geannuleerd toen je van account wisselde, en Aster kon het niet opnieuw openen.",
    undo_send_opens_in_mailbox:
      "Je bericht is niet verzonden. Aster opent het opnieuw zodra dat kan.",
    send_kept_as_draft:
      "Je bericht is niet verzonden omdat je account nog wordt gewisseld. Het blijft open als concept, zodat je het zo meteen kunt verzenden.",
    held_send_attachments_missing:
      "Je bericht is weer geopend, maar de bijlagen konden niet worden bewaard. Voeg ze opnieuw toe voordat je het verzendt.",
    undo_send_account_unknown:
      "Je bericht is niet verzonden. Aster kan niet bepalen bij welk account het hoort, dus het kon niet opnieuw worden geopend.",
    undo_send_failed_offline:
      "Ongedaan maken mislukt. Controleer je verbinding.",
    undo_send_too_late:
      "Dit bericht is al verzonden en kan niet worden teruggehaald.",
    email_sent_successfully: "E-mail succesvol verzonden",
    scheduled_email_cancelled: "Geplande e-mail geannuleerd",
    scheduled_cancel_draft_failed:
      "Er kon geen concept worden opgeslagen, dus deze e-mail is nog gepland. Probeer het opnieuw.",
    scheduled_discard_warning:
      "Er kan geen concept van deze e-mail worden opgeslagen. Als je zonder opslaan annuleert, kun je de tekst niet terughalen.",
    scheduled_cancel_without_saving: "Annuleren zonder opslaan",
    scheduled_cancel_failed:
      "Deze ingeplande e-mail is niet geannuleerd. Probeer het opnieuw.",
    scheduled_cancel_partial:
      "Sommige ingeplande e-mails zijn niet geannuleerd. Probeer het opnieuw.",
    email_snoozed: "E-mail uitgesteld",
    email_unsnoozed: "E-mail uitstel opgeheven",
    failed_to_snooze:
      "Deze e-mail is niet uitgesteld. Probeer het opnieuw. Hij staat nog in je Postvak IN.",
    failed_to_unsnooze:
      "Deze e-mail is niet teruggezet in je Postvak IN. Probeer het opnieuw.",
    conversation_moved_to_trash: "Gesprek naar prullenbak verplaatst",
    conversation_archived: "Gesprek gearchiveerd",
    conversation_marked_as_spam: "Gesprek als spam gemarkeerd",
    failed_to_mark_as_spam: "Probeer het opnieuw.",
    failed_to_snooze_conversations:
      "Deze gesprekken zijn niet uitgesteld. Probeer het opnieuw.",
    marked_as_read_toast: "Als gelezen gemarkeerd",
    marked_as_unread_toast: "Als ongelezen gemarkeerd",
    email_permanently_deleted: "E-mail permanent verwijderd",
    pinned_toast: "Vastgepind",
    unpinned_toast: "Losgemaakt",
    starred_toast: "Met ster gemarkeerd",
    unstarred_toast: "Ster verwijderd",
    restored_from_trash: "Hersteld uit prullenbak",
    marked_as_not_spam: "Als geen spam gemarkeerd",
    moved_to_inbox_toast: "Naar inbox verplaatst",
    copied_successfully: "Succesvol gekopieerd",
    unlock: "Ontgrendelen",
    regenerate: "Opnieuw genereren",
    recipient: "Ontvanger",
    sending_soon: "Wordt binnenkort verzonden...",
    in_x_minutes: "Over {{count}} minu(u)t(en)",
    never: "Nooit",
    just_now: "Zojuist",
    today: "Vandaag",
    yesterday: "Gisteren",
    today_at_time: "Vandaag om {{time}}",
    yesterday_at_time: "Gisteren om {{time}}",
    tomorrow_at_time: "Morgen om {{time}}",
    date_at_time: "{{date}} om {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "De snooze op deze e-mail is afgelopen.",
    minutes_remaining: "Nog {{count}} min",
    hours_remaining: "Nog {{count}} uur",
    days_remaining: "Nog {{count}} dagen",
    weeks_remaining: "Nog {{count}} weken",
    minutes_ago_short: "{{count}} min geleden",
    hours_ago_short: "{{count}} uur geleden",
    days_ago_short: "{{count}} d geleden",
    weeks_ago_short: "{{count}} w geleden",
    months_ago_short: "{{count}} mnd geleden",
    years_ago_short: "{{count}} jr geleden",
    x_days_ago: "{{count}} dagen geleden",
    minutes_ago_long: "{{count}} minuten geleden",
    hours_ago_long: "{{count}} uur geleden",
    days_ago_long: "{{count}} dagen geleden",
    weeks_ago_long: "{{count}} weken geleden",
    months_ago_long: "{{count}} maanden geleden",
    active: "Actief",
    paused: "Gepauzeerd",
    unnamed_contact: "Naamloos contact",
    unnamed: "Naamloos",
    same_email: "Zelfde e-mail",
    same_phone: "Zelfde telefoon",
    unknown: "Onbekend",
    text_type: "Tekst",
    date_type: "Datum",
    number_type: "Nummer",
    phone_type: "Telefoon",
    email_type: "E-mail",
    failed_to_fetch_contacts:
      "Je contacten zijn niet geladen. Probeer het opnieuw. Je opgeslagen contacten zijn veilig.",
    failed_to_delete_contact: "Probeer het opnieuw.",
    contact_deleted: "Contact verwijderd",
    contact_saved: "Contact opgeslagen",
    contact_created: "Contact aangemaakt",
    failed_to_create_contact: "Probeer het opnieuw.",
    failed_to_save_contact:
      "Je wijzigingen aan dit contact zijn niet opgeslagen. Probeer het opnieuw. De eerdere versie is er nog.",
    failed_to_delete_contacts: "Probeer het opnieuw.",
    failed_to_update_favorites: "Probeer het opnieuw.",
    failed_to_read_file:
      "Dit bestand kon niet worden gelezen. Probeer een ander bestand.",
    import_failed:
      "Het importeren is niet voltooid. Probeer het opnieuw. Je bestaande gegevens zijn ongewijzigd.",
    scan_failed: "Probeer het opnieuw.",
    failed_to_load_custom_fields: "Probeer het opnieuw.",
    failed_to_create_field: "Probeer het opnieuw.",
    delete_custom_field_title: "Aangepast veld verwijderen?",
    delete_custom_field_message:
      "Als je dit veld verwijdert, worden ook de waarden ervan bij alle contacten verwijderd. Dit kun je niet ongedaan maken.",
    failed_to_delete_field:
      "Dit aangepaste veld is niet verwijderd. Probeer het opnieuw.",
    failed_to_save_value:
      "Je wijziging is niet opgeslagen. Probeer het opnieuw. De vorige waarde is er nog.",
    never_synced: "Nooit gesynchroniseerd",
    last_sync_successful: "Laatste synchronisatie succesvol",
    last_sync_failed:
      "De laatste synchronisatie is niet voltooid. Aster probeert het automatisch opnieuw.",
    failed_to_forward:
      "Het doorsturen is niet gelukt. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_schedule:
      "De planning is niet opgeslagen. Probeer het opnieuw. Je concept is veilig.",
    sync_failed:
      "De synchronisatie is niet voltooid. Aster probeert het automatisch opnieuw. Je e-mail aan beide kanten is veilig.",
    clearing: "Wissen...",
    clear: "Wissen",
    clear_all: "Alles wissen",
    loading_more: "Meer laden...",
    verify: "Verifiëren",
    add_domain: "Domein toevoegen",
    removed_from_folder: "Verwijderd uit {{folder}}",
    moved_to_folder: "Verplaatst naar {{folder}}",
    removed_label: "Label {{label}} verwijderd",
    added_label: "Label {{label}} toegevoegd",
    spam_emails_permanently_deleted:
      "{{count}} spam-e-mail(s) permanent verwijderd",
    trash_emptied: "Prullenbak geleegd",
    spam_empty_failed:
      "Spam kon niet worden geleegd. Probeer het zo opnieuw. Er is niets verwijderd.",
    conversations_marked_as_spam_bulk:
      "{{count}} gesprek(ken) als spam gemarkeerd",
    conversations_restored_bulk: "{{count}} gesprek(ken) hersteld",
    failed_to_restore_conversations:
      "Deze gesprekken zijn niet hersteld. Probeer het opnieuw.",
    conversations_snoozed_bulk: "{{count}} gesprek(ken) uitgesteld",
    conversations_marked_as_read_bulk:
      "{{count}} gesprek(ken) als gelezen gemarkeerd",
    conversations_marked_as_unread_bulk:
      "{{count}} gesprek(ken) als ongelezen gemarkeerd",
    conversations_removed_from_folder:
      "{{count}} gesprek(ken) verwijderd uit {{folder}}",
    conversations_moved_to_folder:
      "{{count}} gesprek(ken) verplaatst naar {{folder}}",
    conversations_removed_label:
      "{{count}} gesprek(ken): label {{label}} verwijderd",
    conversations_added_label:
      "{{count}} gesprek(ken): label {{label}} toegevoegd",
    already_in_folder: "Al in {{folder}}",
    cannot_move_from_view:
      "Je kunt geen berichten verplaatsen vanuit deze weergave.",
    already_has_label: "Al gelabeld als {{label}}",
    contact_details: "Contactgegevens",
    history: "Geschiedenis",
    all_mail: "Alle e-mail",
    import_contacts: "Contacten importeren",
    import_contacts_short: "Importeren",
    import_choose_file_desc:
      "Kies een bestand om contacten uit te importeren. Ondersteunde formaten: vCard (.vcf) en CSV.",
    click_to_select_file: "Klik om bestand te selecteren",
    or_drag_and_drop: "of sleep en laat los",
    map_csv_columns: "Koppel CSV-kolommen aan contactvelden:",
    import_complete: "Import voltooid",
    contacts_imported_desc: "Je contacten zijn geïmporteerd",
    importing: "Importeren...",
    imported: "Geïmporteerd",
    skipped: "Overgeslagen",
    failed: "Mislukt",
    disable: "Uitschakelen",
    sync: "Synchroniseren",
    unknown_time: "onbekende tijd",
    relationship: "Relatie",
    no_contact_selected: "Geen contact geselecteerd",
    export_all: "Alles exporteren",
    no_contacts: "Geen contacten",
    failed_to_load_contacts: "De contacten zijn niet geladen.",
    mass_email_limited: "Alleen de eerste {{count}} adressen zijn toegevoegd.",
    add_contacts_hint: "Voeg contacten toe om te beginnen",
    add_contact: "Contact toevoegen",
    file_too_large: "Bestand moet kleiner zijn dan {{size}}",
    delete_failed: "Probeer het opnieuw.",
    download_failed: "Probeer het opnieuw.",
    download_complete: "Download voltooid",
    downloaded_file: "{{file_name}} gedownload",
    open_file: "Openen",
    show_in_folder: "Tonen in map",
    show_in_finder: "Toon in Finder",
    download_open_failed:
      "Dit bestand kan niet worden geopend. Het is mogelijk verplaatst of verwijderd.",
    download_reveal_failed:
      "Dit bestand kan niet worden getoond. Het is mogelijk verplaatst of verwijderd.",
    attachment_locked:
      "Deze bijlage kan niet worden geopend omdat de versleutelingssleutel niet beschikbaar is op dit apparaat.",
    attachment_content_mismatch:
      "Deze bijlage komt niet overeen met het bericht waarmee ze is ontvangen en is daarom niet geopend.",
    attach_public_key: "Openbare sleutel bijvoegen",
    no_public_key_for_address: "Geen openbare sleutel voor dit adres",
    public_key_not_attached:
      "Je openbare sleutel is niet beschikbaar voor dit adres en is daarom niet bijgevoegd",
    scheduled_no_public_key:
      "Geplande e-mails bevatten je openbare sleutel niet",
    scheduled_no_priority: "Geplande e-mails bevatten geen prioriteit",
    scheduled_no_attachments:
      "Geplande e-mails kunnen nog geen bijlagen bevatten. Verstuur nu of verwijder de bestanden om te plannen.",
    scheduled_connected_account:
      "Gepland verzenden is niet beschikbaar voor gekoppelde accounts. Verstuur dit bericht nu of kies een Aster-adres.",
    connected_account_no_protection:
      "Gekoppelde accounts kunnen geen versleutelde, met een wachtwoord beveiligde of verlopende e-mails verzenden. Als je dit bericht wilt verzenden, kies je een Aster-adres of schakel je deze opties uit.",
    message_expiry_passed:
      "De vervaltijd van dit bericht is verstreken. Kies een nieuwe tijd of verwijder deze en verstuur het bericht opnieuw.",
    draft_options_need_upgrade:
      "Je abonnement bevat de vervaldatum of het wachtwoord van dit concept niet. Upgrade je abonnement of verwijder deze opties voordat je het verstuurt.",
    reply_password_unsupported:
      "Snelle antwoorden ondersteunen geen berichtwachtwoord. Open dit antwoord vanuit Concepten om het wachtwoord te behouden. Verwijder het wachtwoord om het hier te versturen.",
    message_changed_before_send:
      "Je bericht is gewijzigd voordat het werd verstuurd en is niet verstuurd. Controleer het en probeer het opnieuw.",
    quick_reply_options_unsupported:
      "Snelle antwoorden ondersteunen geen berichtwachtwoord of vervaldatum. Open dit antwoord vanuit Concepten en verstuur het daar om ze te behouden.",
    quick_reply_schedule_unsupported:
      "Snelle antwoorden kunnen niet worden gepland. Open dit antwoord vanuit Concepten en verstuur het daar om de geplande tijd te behouden.",
    draft_options_missing:
      "Het wachtwoord of de vervaldatum van dit concept is niet meer ingesteld. Het concept is gewijzigd op een ander apparaat of in een oudere versie van de app. Controleer deze opties voordat je het verstuurt.",
    draft_options_send_title: "Verzenden zonder deze opties?",
    draft_options_send_both:
      "Dit concept is opgeslagen met een wachtwoord en een vervaldatum, maar die staan niet in deze kopie. Als je ze wilt behouden, annuleer je en stel je ze opnieuw in.",
    draft_options_send_password:
      "Dit concept is opgeslagen met een wachtwoord, maar dat staat niet in deze kopie. Als je het wilt behouden, annuleer je en stel je het opnieuw in.",
    draft_options_send_expiry:
      "Dit concept is opgeslagen met een vervaldatum, maar die staat niet in deze kopie. Als je die wilt behouden, annuleer je en stel je die opnieuw in.",
    draft_options_send_confirm: "Verzenden zonder opties",
    draft_files_missing:
      "Sommige bestanden uit dit concept konden niet worden geladen of opgeslagen. Controleer voordat je verzendt of de bestanden die je nodig hebt zijn bijgevoegd.",
    draft_files_missing_named:
      "Deze bestanden konden niet worden geladen of opgeslagen: {{names}}. Controleer voordat je verzendt of de bestanden die je nodig hebt zijn bijgevoegd.",
    draft_files_missing_count:
      "Aantal bestanden dat niet kon worden geladen of opgeslagen: {{count}}. Controleer voordat je verzendt of de bestanden die je nodig hebt zijn bijgevoegd.",
    draft_files_send_title: "Verzenden zonder de ontbrekende bestanden?",
    draft_files_options_send_title:
      "Verzenden zonder deze opties en bestanden?",
    draft_files_send_confirm: "Zonder deze verzenden",
    draft_origin_notice: "Aster Mail kan niet bevestigen dat jij dit concept hebt geschreven. Controleer de ontvangers, het bericht en eventuele bestanden voordat je het verstuurt.",
    draft_origin_send_title: "Dit concept versturen?",
    draft_origin_send_message: "Aster Mail kan niet bevestigen dat jij dit concept hebt geschreven. Verstuur het alleen als je het bericht en elk adres hier herkent.",
    draft_origin_send_confirm: "Concept versturen",
    draft_origin_label: "Niet bevestigd",
    scheduled_no_expiry:
      "Geplande e-mails kunnen nog geen vervaldatum hebben. Verstuur nu of verwijder de vervaldatum om te plannen.",
    scheduled_too_far_ahead:
      "Geplande e-mails kunnen maximaal 28 dagen vooruit worden verstuurd. Kies een eerder tijdstip.",
    scheduled_requires_encryption:
      "Je hebt verplichte versleuteling ingeschakeld, en geplande e-mails naar externe adressen zijn niet end-to-end versleuteld. Verstuur dit bericht nu of schakel verplichte versleuteling uit in Instellingen.",
    scheduled_no_pgp:
      "Geplande e-mails naar externe adressen kunnen nog geen PGP-versleuteling gebruiken. Verstuur dit bericht nu om het te versleutelen.",
    expiry_no_pgp:
      "Verlopende e-mails naar externe adressen kunnen geen PGP-versleuteling gebruiken. Verwijder de vervaldatum om dit bericht met PGP te versleutelen.",
    offline_password_protected_unavailable:
      "Je kunt met een wachtwoord beveiligde e-mails niet offline in de wachtrij zetten. Verstuur het bericht zodra je weer verbinding hebt.",
    offline_settings_unavailable:
      "Je instellingen konden niet worden geladen, dus het bericht is niet verstuurd. Probeer het opnieuw zodra je weer verbinding hebt.",
    cannot_send_key_changed_offline:
      "De versleutelingssleutel van een ontvanger is gewijzigd terwijl dit bericht wachtte op verzending, dus het is niet verstuurd.",
    failed_to_merge_contacts:
      "Het samenvoegen is niet voltooid. Probeer het opnieuw. Je oorspronkelijke contacten zijn ongewijzigd.",
    enter_valid_emails: "Voer geldige e-mailadressen in",
    enter_contact_details: "Voer contactgegevens in",
    select_valid_image: "Selecteer een JPEG-, PNG-, WebP- of GIF-afbeelding",
    image_too_large:
      "Deze afbeelding is groter dan de limiet van 10 MB. Gebruik een kleinere of gecomprimeerde afbeelding.",
    failed_to_upload_photo: "Probeer het opnieuw.",
    contact_photo: "Contactfoto",
    no_emails_older_than_30_days: "Geen e-mails ouder dan 30 dagen",
    no_newsletters_found: "Geen nieuwsbrieven gevonden om te archiveren",
    newsletters_archived: "{{count}} nieuwsbrie(f)(ven) gearchiveerd",
    reported_as_phishing: "Als phishing gemeld",
    pinned_to_top: "Bovenaan vastgepind",
    emails_snoozed_until: "{{count}} e-mail(s) uitgesteld tot {{time}}",
    emails_from_senders_archived:
      "{{count}} e-mails van {{senders}} gearchiveerd",
    emails_from_senders_deleted: "{{count}} e-mails van {{senders}} verwijderd",
    emails_added_to_folder: "{{count}} e-mail(s) toegevoegd aan {{folder}}",
    failed_to_snooze_emails:
      "Deze e-mails zijn niet uitgesteld. Probeer het opnieuw. Ze staan nog in je Postvak IN.",
    failed_to_copy: "Probeer het opnieuw.",
    error_copied_to_clipboard: "Fout naar klembord gekopieerd",
    failed_to_update_contact:
      "Je contactwijzigingen zijn niet opgeslagen. Probeer het opnieuw. De eerdere versie is er nog.",
    failed_to_block_sender:
      "Deze afzender kon niet worden geblokkeerd. Probeer het opnieuw.",
    failed_to_rename_folder:
      "Deze map is niet hernoemd. Probeer het opnieuw. De map en de e-mails erin zijn ongewijzigd.",
    failed_to_change_folder_color: "Probeer het opnieuw.",
    failed_to_delete_folder:
      "Deze map is niet verwijderd. Probeer het opnieuw. Je e-mails erin zijn veilig.",
    failed_to_move_folder: "Probeer het opnieuw.",
    failed_to_update_folder_encryption:
      "De vergrendelingsinstelling van de map is niet gewijzigd. Probeer het opnieuw. De map blijft zoals hij was.",
    failed_to_rename_label: "Probeer het opnieuw.",
    failed_to_change_label_color: "Probeer het opnieuw.",
    failed_to_change_label_icon: "Probeer het opnieuw.",
    failed_to_delete_label:
      "Dit label is niet verwijderd. Probeer het opnieuw. Je e-mails zijn niet getroffen.",
    failed_to_create_label: "Probeer het opnieuw.",
    failed_to_create_folder_error: "Probeer het opnieuw.",
    folder_plan_limit_reached:
      "Je hebt de maplimiet van je huidige abonnement bereikt. Upgrade om meer mappen aan te maken.",
    authenticate_to_send: "Authenticeer om e-mail te verzenden",
    send_authentication_failed:
      "De verificatie is niet voltooid, dus deze e-mail is niet verzonden.",
    failed_to_send_reply:
      "Dit antwoord is niet verzonden. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_delete_draft: "Probeer het opnieuw.",
    failed_to_update_rule:
      "Deze regel is niet opgeslagen. Probeer het opnieuw. De eerdere versie is nog actief.",
    failed_to_send_verification:
      "De verificatie-e-mail kon niet worden verzonden. Probeer het zo opnieuw.",
    failed_to_load_email: "Deze e-mail is niet geladen.",
    failed_to_decrypt_email:
      "Deze e-mail kon op dit apparaat niet worden geopend. Vernieuw de pagina. Als het blijft mislukken, meld je dan af en weer aan.",
    failed_to_disable_2fa:
      "Tweestapsverificatie kon niet worden uitgeschakeld. Probeer het opnieuw. Je account is nog steeds beschermd.",
    removed_from_contacts: "Verwijderd uit contacten",
    added_to_contacts: "Toegevoegd aan contacten",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Geen gelezen e-mails om te archiveren",
    no_unread_emails: "Geen ongelezen e-mails",
    email_copied: "E-mail gekopieerd",
    message_id_copied: "Bericht-ID gekopieerd",
    draft_deleted: "Concept permanent verwijderd",
    no_recipients: "Geen ontvangers",
    sync_complete: "Synchronisatie voltooid",
    sync_timeout:
      "De synchronisatie duurt langer dan verwacht en is mogelijk nog bezig.",
    session_expired_login: "Deze sessie is beëindigd. Meld je voor je veiligheid opnieuw aan.",
    session_expired_refresh:
      "Je sessie is beëindigd. Vernieuw de pagina om je opnieuw aan te melden. Je gegevens zijn veilig.",
    email_in_locked_folder:
      "Deze e-mail staat in een map die je hebt vergrendeld. Ontgrendel de map om de e-mail te openen.",
    no_vault_available:
      "Je privésleutels zijn niet geladen op dit apparaat. Meld je opnieuw aan om ze te ontgrendelen. Je sleutels op de server zijn onaangeroerd.",
    offline_action_queued:
      "Je bent offline. Deze actie staat in de wachtrij en wordt voltooid zodra je weer verbinding hebt.",
    failed_to_update: "Probeer het opnieuw.",
    failed_to_fetch_tags: "Probeer het opnieuw.",
    failed_to_fetch_folders: "Probeer het opnieuw.",
    failed_to_unlock_folder:
      "Deze map kon niet worden ontgrendeld. Controleer je wachtwoord en probeer het opnieuw. De inhoud van de map is veilig.",
    incorrect_password:
      "Onjuist wachtwoord. Probeer het opnieuw. Je account is niet vergrendeld.",
    folder_no_password_protection:
      "Deze map heeft op dit moment geen wachtwoord, dus er is niets te wijzigen.",
    password_already_set:
      "Deze map heeft al een wachtwoord. Gebruik Wachtwoord wijzigen om het bij te werken.",
    folder_must_be_unlocked:
      "Ontgrendel eerst de map om deze instelling te wijzigen.",
    failed_to_load_snoozed_emails:
      "Je uitgestelde e-mails zijn niet geladen. Probeer het opnieuw. Ze staan veilig op de server.",
    unexpected_error: "Er is iets misgegaan. Probeer het opnieuw.",
    failed_to_load_drafts:
      "Je concepten zijn niet geladen. Probeer het opnieuw. Je opgeslagen concepten zijn veilig.",
    failed_to_load_scheduled_emails:
      "Je geplande e-mails zijn niet geladen. Probeer het opnieuw. Ze staan nog steeds gepland voor verzending.",
    value_too_long: "Deze waarde is te lang. Gebruik een kortere waarde.",
    please_enter_valid_domain:
      "Dit is geen geldig domein. Voer een domein in zoals example.com.",
    please_enter_valid_email:
      "Dit is geen geldig e-mailadres. Voer een adres in zoals naam@example.com.",
    email_local_part_too_long:
      "Het gedeelte voor de @ is te lang. Gebruik een korter adres.",
    forwarding_rule_updated: "Doorstuurregel bijgewerkt",
    forwarding_rule_created: "Doorstuurregel aangemaakt",
    email_sent_via_external: "E-mail verzonden via extern account.",
    encryption_keys_rotated: "Versleutelingssleutels geroteerd",
    failed_to_retrieve_key:
      "Je huidige sleutel kon niet van de server worden opgehaald. Probeer het opnieuw.",
    sending: "Verzenden...",
    in_one_minute: "Over 1 min",
    marketing: "Marketing",
    operation: "Operatie",
    folder_label: "Map",
    please_enter_valid_url:
      "Dit is geen geldig webadres. Voer een volledige link in zoals https://example.com.",
    contact_import_hint:
      "Een bedrijfsnaam of telefoonnummer is genoeg. Je kunt elk contact voor het importeren controleren.",
    contact_import_auto: "Automatisch",
    contact_import_skips:
      "Geen contactgegevens herkend in de volgende vermeldingen: {{records}}. Controleer de velden of voeg een bedrijfsnaam of telefoonnummer toe.",
    csv_file_empty: "Deze CSV bevat geen rijen. Probeer een ander bestand.",
    label_name_cannot_be_empty: "Voer een naam in voor dit label.",
    folder_name_cannot_be_empty: "Voer een naam in voor deze map.",
    please_enter_password: "Voer je wachtwoord in om door te gaan.",
    rotation_failed:
      "De sleutelvernieuwing is niet voltooid. Controleer je wachtwoord en probeer het opnieuw. Je oude sleutels werken nog en je gegevens zijn veilig.",
    encryption_vault_not_available:
      "Je privésleutels zijn op dit apparaat vergrendeld. Meld je opnieuw aan om ze te ontgrendelen. Je sleutels op de server zijn ongewijzigd.",
    email_data_missing:
      "De inhoud van deze e-mail kon niet worden geladen. Open de e-mail opnieuw vanuit je inbox. Je inbox is ongewijzigd.",
    message_temporarily_unavailable:
      "Dit bericht is tijdelijk niet beschikbaar. Probeer het zo meteen opnieuw.",
    show_older_messages: "Oudere berichten weergeven",
    attachment_temporarily_unavailable:
      "Deze bijlage is tijdelijk niet beschikbaar. Probeer het zo meteen opnieuw.",
    unavailable_try_again: "Opnieuw proberen",
    later: "Later",
    welcome_to_aster: "Welkom bij Aster Mail",
    purchase_thank_you: "Bedankt voor je aankoop. Je abonnement is nu actief.",
    view_billing_settings: "Factuurinstellingen bekijken",
    welcome_description:
      "Deze rondleiding duurt ongeveer een minuut en laat vier functies zien die je helpen om aan de slag te gaan.",
    organize_with_folders: "Ordenen met mappen",
    organize_folders_description:
      "Sleep een bericht naar een map om het op te bergen, of selecteer er meerdere en verplaats ze samen. Klik op de + naast Mappen om een map toe te voegen.",
    customize_settings_description:
      "In Instellingen voeg je een alias toe, koppel je een eigen domein en schakel je tweestapsverificatie in.",
    youre_ready: "Je bent klaar",
    youre_ready_description:
      "Je e-mail wordt versleuteld opgeslagen en alleen jij hebt de sleutels. Druk op elk moment op ? om alle sneltoetsen te zien.",
    skip_tour: "Rondleiding overslaan",
    get_started: "Aan de slag",
    step: "Stap",
    protected_in_transit: "Beschermd tijdens verzending",
    encryption_available: "Versleuteling beschikbaar",
    encryption_available_desc:
      "Deze ontvanger heeft een sleutel op een openbare keyserver die Aster niet kan verifiëren. Klik op het hangslot om dit bericht end-to-end te versleutelen.",
    click_to_encrypt: "Klik om dit bericht end-to-end te versleutelen",
    click_to_disable_encryption:
      "Versleuteld - klik om dit uit te zetten voor dit bericht",
    encryption_on_click_to_turn_off:
      "Versleuteling staat aan voor dit bericht. Klik om dit uit te zetten.",
    encryption_status_unknown: "Versleutelingsstatus niet beschikbaar",
    encryption_status_unknown_desc:
      "De sleutels van deze ontvanger konden niet worden gecontroleerd. Probeer het opnieuw om te zien of dit bericht end-to-end kan worden versleuteld.",
    end_to_end_encrypted_label: "End-to-end versleuteld",
    only_you_and_sender: "Alleen jij en de afzender kunnen dit lezen.",
    only_you_and_sender_details_from_server:
      "Alleen jij en de afzender kunnen dit lezen. De naam van de afzender, de ontvangers en de datum komen van de server en vallen niet onder end-to-end-versleuteling.",
    encrypted_to_you_unconfirmed_sender:
      "Dit bericht is versleuteld met je openbare sleutel. De identiteit van de afzender is niet bevestigd.",
    only_you_can_read_contacts:
      "Alleen jij kunt je contacten lezen. Aster ziet deze gegevens niet.",
    failed_to_send_email:
      "Deze e-mail is niet verzonden. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_send_external_email:
      "Deze e-mail is niet verzonden via je gekoppelde externe account. Probeer het opnieuw. Je concept is opgeslagen.",
    external_account_token_missing:
      "Je gekoppelde externe account moet opnieuw worden verbonden voordat je erdoor kunt verzenden. Ga naar Instellingen > Importeren en exporteren > Externe accounts om het opnieuw te verbinden.",
    failed_to_send_via_external:
      "Verzenden via je gekoppelde externe account is niet gelukt. Probeer het opnieuw. Je concept is opgeslagen.",
    offline_change_failed:
      "Een wijziging die je offline hebt gemaakt, kon niet worden opgeslagen.",
    storage_key_saved_chats_pending:
      "Sommige opgeslagen chatgegevens konden niet naar je nieuwe sleutel worden overgezet, dus Aster Mail accepteert je oudere sleutel nog. Aster Mail blijft het proberen.",
    storage_key_saved_items_pending:
      "Sommige opgeslagen items konden nog niet worden bijgewerkt, dus blijft een oudere sleutel in gebruik. Er wordt dagelijks opnieuw geprobeerd.",
    storage_key_update_pending:
      "Aster Mail kon het bijwerken van de sleutel die je opgeslagen gegevens beschermt niet voltooien. Je wijzigingen worden nog steeds opgeslagen en Aster Mail blijft het op de achtergrond proberen.",
    offline_send_failed:
      "Een e-mail die je offline hebt geschreven, kon niet worden verzonden.",
    offline_send_in_drafts:
      "E-mails naar externe adressen kunnen niet tegelijk verlopen en PGP-versleuteling gebruiken. Deze e-mail staat weer in Concepten. Controleer de vervaltijd en je versleutelingskeuze voordat je de e-mail verzendt.",
    offline_send_expired_in_drafts:
      "De vervaltijd van deze e-mail is verstreken. De e-mail staat weer in Concepten. Kies een nieuwe vervaltijd of verwijder deze voordat je de e-mail verzendt.",
    offline_email_queued:
      "Je bent offline. Deze e-mail wordt verzonden zodra je weer verbinding hebt.",
    password_needs_outside_recipients_only:
      "Wachtwoordbeveiliging werkt alleen als alle ontvangers een andere e-mailprovider gebruiken. Als je Aster-gebruikers wilt toevoegen, schakel je de wachtwoordbeveiliging uit of stuur je hun een apart bericht.",
    failed_to_schedule_email:
      "De planning is niet opgeslagen. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_restore_draft:
      "Dit concept kon niet worden hersteld. Probeer het opnieuw te openen. Je andere concepten zijn niet beïnvloed.",
    failed_to_undo_spam:
      "Dat kon niet ongedaan worden gemaakt. Zet het handmatig terug.",
    conversation_moved_to_trash_toast: "Gesprek naar prullenbak verplaatst",
    failed_to_undo_trash:
      "Dat kon niet ongedaan worden gemaakt. Zet het handmatig terug.",
    message_archived: "Bericht gearchiveerd",
    message_moved_to_trash: "Bericht naar prullenbak verplaatst",
    message_marked_as_spam: "Bericht als spam gemarkeerd",
    undo_failed: "Probeer het opnieuw.",
    expired: "Verlopen",
    expires_in: "Verloopt over ",
    report_phishing: "Phishing melden",
    suspicious: "Verdacht",
    dangerous: "Gevaarlijk",
    click_to_edit: "Klik om te bewerken",
    write_your_message: "Schrijf je bericht...",
    write_your_reply: "Schrijf je antwoord...",
    switch_to_rich_text: "Overschakelen naar rich text",
    switch_to_plain_text: "Overschakelen naar platte tekst",
    plain_text_label: "Platte tekst",
    font_size_label: "Lettergrootte",
    font_family_label: "Lettertype",
    font_family_default: "Standaardlettertype",
    font_family_monospace: "Monospace",
    table_insert: "Tabel invoegen",
    table_options: "Tabelopties",
    table_rows: "Rijen",
    table_columns: "Kolommen",
    table_show_borders: "Randen tonen",
    table_insert_row_above: "Rij erboven invoegen",
    table_insert_row_below: "Rij eronder invoegen",
    table_insert_column_before: "Kolom ervoor invoegen",
    table_insert_column_after: "Kolom erna invoegen",
    table_delete_row: "Rij verwijderen",
    table_delete_column: "Kolom verwijderen",
    table_delete: "Tabel verwijderen",
    table_add_row: "Een rij toevoegen",
    table_remove_row: "Een rij weghalen",
    table_add_column: "Een kolom toevoegen",
    table_remove_column: "Een kolom weghalen",
    table_insert_confirm: "Invoegen",
    enter_url_display_text: "Voer een URL en optionele weergavetekst in",
    emoji: "Emoji",
    recipients: "Ontvangers",
    encrypted_attachment: "Versleutelde bijlage",
    forward_attachments_changed:
      "Sommige bijlagen komen niet overeen met de bestanden die met het oorspronkelijke bericht zijn verzonden en zijn daarom niet in dit bericht opgenomen.",
    forward_attachments_locked:
      "Bij sommige bijlagen ontbreekt de versleutelingssleutel, daarom zijn ze niet opgenomen in dit bericht.",
    forward_attachments_unavailable:
      "Sommige bijlagen konden niet aan dit bericht worden toegevoegd.",
    image: "Afbeelding",
    system_email_tip: "Dit is een systeembericht van Aster",
    chip_folder_tip: "Map: {{folder}}",
    chip_label_tip: "Label: {{label}}",
    chip_domain_tip: "Verzonden naar een adres op {{domain}}",
    system: "Systeem",
    failed_to_permanently_delete: "Probeer het opnieuw.",
    failed_to_delete_emails: "Probeer het opnieuw.",
    failed_to_mark_as_read:
      "Deze e-mails zijn nog steeds als ongelezen gemarkeerd. Probeer het opnieuw.",
    failed_to_mark_as_unread:
      "Deze e-mails zijn nog steeds als gelezen gemarkeerd. Probeer het opnieuw.",
    n_conversations_archived: "{{ count }} gesprekken gearchiveerd",
    n_conversations_archived_one: "{{count}} gesprek gearchiveerd",
    n_conversations_archived_other: "{{count}} gesprekken gearchiveerd",
    external_only: "Alleen extern",
    all_accounts: "Alle accounts",
    failed_to_rotate_keys:
      "Het vernieuwen van de sleutels is niet voltooid. Probeer het opnieuw. Je oude sleutels werken nog en je gegevens zijn veilig.",
    rotation_plan_required:
      "Je abonnement bevat geen aangepaste sleutelrotatie. Upgrade je abonnement om je sleutels te roteren.",
    rotation_keys_rejected:
      "Aster kon de nieuwe sleutels niet accepteren. Laad de app opnieuw en probeer het nog eens.",
    rotation_server_unavailable:
      "Aster is niet bereikbaar. Controleer je verbinding en probeer het opnieuw.",
    rotation_key_generation_failed:
      "Je apparaat kon de nieuwe sleutels niet maken. Sluit andere tabbladen en probeer het opnieuw.",
    rotation_identity_out_of_date:
      "De identiteitssleutel van je account is verouderd, waardoor het vernieuwen van sleutels niet is voltooid. Werk de Aster-app op je apparaten bij en probeer het opnieuw. Werkt het nog steeds niet, neem dan contact op met support.",
    read: "Gelezen",
    or_conjunction: "of",
    press_label: "Druk op",
    anywhere_to_open_shortcuts: "waar dan ook om dit venster te openen",
    showing_shortcuts_for: "Sneltoetsen weergeven voor",
    emoji_smileys: "Smileys",
    emoji_gestures: "Gebaren",
    emoji_symbols: "Symbolen",
    emoji_animals: "Dieren",
    emoji_food: "Eten",
    emoji_travel: "Reizen",
    emoji_objects: "Objecten",
    emoji_activities: "Activiteiten",
    emoji_flags: "Vlaggen",
    no_emojis_found: "Geen emoji's gevonden",
    emoji_recent: "Recent gebruikt",
    item_copied: "{{ label }} gekopieerd",
    copied_item: "{{ label }} gekopieerd",
    blocked_email: "{{ email }} geblokkeerd",
    unblocked_email: "{{ email }} gedeblokkeerd",
    removed_from_allowlist: "{{ email }} van toelatingslijst verwijderd",
    added_to_allowlist: "{{ email }} aan toelatingslijst toegevoegd",
    no_content: "Geen inhoud",
    unblocked_count_senders: "{{ count }} afzenders gedeblokkeerd",
    unblocked_count_senders_one: "{{ count }} afzender gedeblokkeerd",
    removed_count_from_allowlist: "{{ count }} van toelatingslijst verwijderd",
    failed_to_add_label: "Probeer het opnieuw.",
    failed_to_remove_label: "Probeer het opnieuw.",
    failed_to_move_email:
      "Deze e-mail is niet verplaatst. Probeer het opnieuw. De e-mail staat veilig op zijn oude plek.",
    failed_to_add_labels: "Probeer het opnieuw.",
    failed_to_remove_labels: "Probeer het opnieuw.",
    failed_to_copy_to_clipboard:
      "Er is niets naar je klembord gekopieerd. Probeer het opnieuw.",
    add_note_placeholder: "Notitie toevoegen...",
    add_private_note_placeholder: "Privénotitie toevoegen...",
    search_anything: "Zoek naar alles...",
    add_recipient: "Ontvanger toevoegen",
    enter_folder_name: "Voer mapnaam in",
    search_labels: "Labels zoeken",
    enter_label_name: "Voer labelnaam in",
    leaving_aster_mail: "Aster Mail verlaten",
    link_dialog_title: "Deze link openen?",
    unsubscribe_dialog_title: "Afmeldpagina openen?",
    unsubscribe_dialog_body:
      "Deze pagina is van de afzender. Als je hem opent, weet de afzender dat je adres actief is, en de pagina vraagt je mogelijk om te bevestigen voordat je wordt afgemeld.",
    unsubscribe_dialog_open: "Pagina openen",
    link_dialog_body: "Deze link opent een webpagina buiten Aster Mail.",
    link_dialog_lockdown_title:
      "Links worden niet geopend in de blokkeringsmodus",
    link_dialog_lockdown_body:
      "De blokkeringsmodus houdt links gesloten zodat de site je IP-adres niet ziet. Je kunt het adres in plaats daarvan kopiëren.",
    link_dialog_mail_title: "Je e-mailapp openen?",
    link_dialog_mail_body:
      "Deze link maakt in de e-mailapp van je apparaat een nieuw bericht aan dit adres.",
    link_dialog_blocked_title: "Deze link kan niet worden geopend",
    link_dialog_blocked_body:
      "Aster Mail opent dit type link niet, omdat het code kan uitvoeren of kan verbergen waar het naartoe leidt.",
    link_dialog_show_full: "Volledig adres tonen",
    link_dialog_copy: "Link kopiëren",
    link_dialog_warnings_label: "Controleer dit voordat je opent",
    link_dialog_warning_http:
      "Deze webpagina gebruikt geen beveiligde verbinding, dus anderen op het netwerk kunnen zien of wijzigen wat je verstuurt.",
    link_dialog_warning_lookalike:
      "Dit adres kan ook verschijnen als {{host}}. Het mengt letters uit verschillende alfabetten, waardoor het op een andere website kan lijken.",
    link_dialog_warning_mismatch:
      "De linktekst toont {{shown}}, maar de link opent {{site}}.",
    link_dialog_warning_ip:
      "Deze link gebruikt een numeriek adres in plaats van een websitenaam, dus het is lastiger te zien wie de pagina beheert.",
    link_dialog_full_address: "Volledig adres",
    unlock_aster_mail: "Aster Mail ontgrendelen",
    aster_mail_locked: "Aster Mail is vergrendeld",
    merge_contacts: "Contacten samenvoegen",
    contact_sync: "Contactsynchronisatie",
    sync_confirm_title: "Contacten synchroniseren",
    sync_confirm_message:
      "Je mobiele contacten synchroniseren met Aster? Nieuwe contacten van je apparaat worden geïmporteerd.",
    sync_button: "Synchroniseren",
    server_url: "Server-URL",
    from_label: "Van:",
    to_label: "Aan:",
    cc_label: "Cc:",
    bcc_label: "Bcc:",
    received_on_label: "Ontvangen op:",
    date_label: "Datum:",
    subject_label: "Onderwerp:",
    send_at_label: "Verzenden om:",
    received: "Ontvangen",
    remove_from_contacts: "Verwijderen uit contacten",
    messages_from_sender: "Berichten van deze afzender",
    app_lock: "App-vergrendeling",
    app_locked: "Aster Mail is vergrendeld",
    wrong_pin: "Onjuiste PIN",
    app_lock_locked_out: "Te veel onjuiste pogingen",
    app_lock_server_unreachable:
      "Aster Mail kan je pincode nu niet controleren. Controleer je verbinding of ontgrendel met je wachtwoord.",
    app_lock_unlock_with_password: "Ontgrendelen met wachtwoord",
    app_lock_use_pin: "Pincode gebruiken",
    app_lock_enter_password: "Voer je wachtwoord in",
    app_lock_wrong_password: "Onjuist wachtwoord. Probeer het opnieuw.",
    app_lock_try_again_later:
      "Te veel pogingen. Wacht even en probeer het dan opnieuw.",
    app_lock_pin_reset:
      "De app-vergrendeling is op dit apparaat uitgeschakeld. Als je moet inloggen, gebruik dan je wachtwoord en stel daarna een nieuwe pincode in via Instellingen.",
    app_lock_attempts_remaining: "Nog {{count}} pogingen",
    app_lock_try_again_in: "Probeer opnieuw over {{s}}s",
    duress_confirm_title: "Weet je het zeker?",
    duress_confirm_subtitle: "Lokale gegevens wissen",
    duress_confirm_desc:
      "Hiermee wis je alle lokaal opgeslagen e-mail, sleutels en sessiegegevens van dit apparaat en word je afgemeld.",
    duress_confirm_detail:
      "Je account en versleutelde gegevens blijven veilig op de servers van Aster. Je kunt je altijd weer aanmelden.",
    duress_confirm_proceed: "Lokale gegevens wissen",
    push_notifications: "Pushmeldingen",
    enabled: "Ingeschakeld",
    haptic_feedback: "Haptische feedback",
    offline_queue: "Offline-wachtrij",
    pending_actions: "Wachtende acties",
    create_new_label: "Nieuw label aanmaken",
    subtotal: "Subtotaal",
    shipping: "Verzending",
    tax: "Belasting",
    discount: "Korting",
    copy_source: "Bron kopiëren",
    forwarded_message: "Doorgestuurd bericht",
    forwarded_message_header: "---------- Doorgestuurd bericht ---------",
    display_name_example: "Jan Jansen",
    blocked_content_count: "Geblokkeerde inhoud ({{count}})",
    pick_snooze_time: "Uitsteltijd kiezen",
    time_label: "Tijd:",
    select_date: "Datum selecteren",
    choose_specific_expiration: "Kies een specifieke vervaldatum",
    choose_specific_time: "Kies een specifiek tijdstip",
    to_me: "aan mij",
    decrypting: "Ontsleutelen...",
    tracking_pixels: "trackingpixels",
    fonts: "lettertypen",
    stylesheets: "stijlbladen",
    font: "Lettertype",
    stylesheet: "Stijlblad",
    tracking_pixel: "Trackingpixel",
    image_blocked: "Afbeelding geblokkeerd",
    tracking_pixel_blocked: "Trackingpixel geblokkeerd",
    tracking_pixels_count: "{{count}} trackingpixels",
    tracking_pixels_count_one: "{{count}} trackingpixel",
    me: "mij",
    notification_banner_message:
      "Schakel bureaubladmeldingen in om meldingen te krijgen voor nieuwe e-mails",
    notification_banner_allow: "Toestaan",
    subscriptions: "Abonnementen",
    unsubscribed_count: "Uitgeschreven ({{count}})",
    one_click_unsubscribe: "Uitschrijven met één klik ondersteund",
    no_unsubscribed_senders: "Geen uitgeschreven afzenders",
    total: "Totaal",
    learn_more: "Meer informatie",
    buy_more_storage: "Meer opslag kopen",
    save_failed:
      "Je wijzigingen zijn niet opgeslagen. Controleer je verbinding en probeer het opnieuw. De eerdere versie is er nog.",
    block: "Blokkeren",
    offline_features_limited:
      "Je bent op dit moment offline. Sommige functies werken niet totdat je weer verbinding hebt.",
    state_province: "Provincie / Staat",
    keyboard_shortcut_label: "Sneltoets: {shortcut}",
    something_went_wrong_try_again:
      "Er is iets misgegaan. Probeer het zo opnieuw.",
    spam_emails_moved_to_trash:
      "{{count}} spam-e-mail(s) naar prullenbak verplaatst",
    dns_propagation_note:
      "DNS-wijzigingen kunnen tot 48 uur duren om te verspreiden",
    select_contact_hint:
      "Selecteer een contact uit de lijst om de details te bekijken",
    failed_to_delete_account:
      "Je account kon niet worden verwijderd. Probeer het opnieuw.",
    cannot_remove_vault_password:
      "Je Vault-map heeft altijd zijn eigen wachtwoord nodig, en deze beveiliging kan niet worden verwijderd.",
    delete_account_error:
      "Je account kon niet worden verwijderd. Probeer het zo opnieuw. Als het probleem aanhoudt, neem dan contact op met hello@aster.me.",
    encrypted_in_transit_stored:
      "Versleuteld tijdens verzending en opgeslagen als versleuteld.",
    encrypted_in_transit_from_aster:
      "Dit bericht komt van Aster, dus Aster kende de inhoud bij het verzenden. Het is beschermd tijdens verzending, maar niet end-to-end versleuteld.",
    message_end_to_end_encrypted: "Dit bericht is end-to-end versleuteld.",
    files_end_to_end_encrypted: "Deze bestanden zijn end-to-end versleuteld.",
    files_protected_in_transit:
      "Deze bestanden waren beveiligd en versleuteld tijdens het transport.",
    file_unverified_desc:
      "Aster kan niet bevestigen dat dit bestand ongewijzigd is sinds je het hebt geïmporteerd.",
    files_outside_encrypted_label: "Niet in het versleutelde bericht",
    files_outside_encrypted:
      "Deze bestanden maken geen deel uit van het versleutelde bericht. Open ze alleen als je de afzender vertrouwt.",
    failed_to_queue_offline:
      "Deze e-mail kon niet in de wachtrij worden gezet om later te verzenden. Probeer het opnieuw. Je concept is opgeslagen.",
    duplicate_send_blocked:
      "Dit bericht is net verzonden. Bekijk je map Verzonden voordat je het opnieuw verstuurt.",
    empty_body_error:
      "Voeg een onderwerp of berichttekst toe voordat je verzendt.",
    subject_too_long:
      "Je onderwerp overschrijdt de limiet van 998 tekens. Gebruik een korter onderwerp.",
    n_conversations_moved_to_trash:
      "{{ count }} gesprekken naar prullenbak verplaatst",
    n_conversations_moved_to_trash_one:
      "{{count}} gesprek naar de prullenbak verplaatst",
    n_conversations_moved_to_trash_other:
      "{{count}} gesprekken naar de prullenbak verplaatst",
    n_conversations_marked_as_spam:
      "{{ count }} gesprekken als spam gemarkeerd",
    n_conversations_marked_as_spam_one:
      "{{ count }} gesprek als spam gemarkeerd",
    notification_banner_no_thanks: "Nee, bedankt",
    locked_data_banner_message:
      "Een deel van je oudere versleutelde gegevens is vergrendeld.",
    locked_data_banner_action: "Gegevens herstellen",
    locked_data_banner_dismiss: "Sluiten",
    saved_contact_keys_title:
      "Aster Mail kan je opgeslagen contactsleutels niet openen",
    saved_contact_keys_body:
      "De sleutels die voor je contacten zijn opgeslagen, staan nog op dit apparaat, maar kunnen met deze aanmelding niet worden geopend. Tot ze opengaan, wordt geen enkel contact als geverifieerd weergegeven en kun je geen berichten naar Aster-contacten sturen.",
    saved_contact_keys_start_over_note:
      "Als je opnieuw begint, worden de opgeslagen sleutels van dit apparaat verwijderd en moet je je contacten opnieuw verifiëren.",
    saved_contact_keys_keep: "Sleutels bewaren",
    saved_contact_keys_start_over: "Opnieuw beginnen",
    saved_contact_keys_account: "Deze bewaarde sleutels horen bij {{email}}.",
    saved_contact_keys_retry_note:
      "Als je ze bewaart, probeert Aster Mail het opnieuw wanneer je de app weer opent.",
    saved_contact_keys_not_you_note:
      "Als je je wachtwoord niet opnieuw hebt ingesteld, bewaar dan de sleutels. Als je je afmeldt bij dit account, worden ze van dit apparaat verwijderd.",
    saved_contact_keys_remove_note:
      "Verwijder dit account van dit apparaat om deze sleutels niet meer te gebruiken. Als je het account verwijdert, worden de bewaarde sleutels verwijderd.",
    external_account_health_banner_reauth:
      "{{email}} synchroniseert niet meer. Log opnieuw in om verder te gaan.",
    external_account_health_banner_failing:
      "{{email}} is al meer dan een dag niet gesynchroniseerd.",
    external_account_health_banner_multiple:
      "Sommige externe accounts synchroniseren niet meer.",
    external_account_health_banner_action: "Bekijken",
    external_account_health_banner_dismiss: "Sluiten",
    locked_mail_after_reset:
      "Deze e-mail is versleuteld met de sleutels die je had voordat je je wachtwoord opnieuw instelde. Herstel je oudere gegevens met je oude wachtwoord of een oude herstelcode om hem te lezen.",
    recover_data_title: "Gegevens herstellen",
    recover_data_description:
      "Voer het wachtwoord in dat je toen gebruikte om gegevens van vóór een wachtwoordwijziging of -reset te ontgrendelen.",
    recover_data_button: "Herstellen",
    recover_data_success: "Je oudere gegevens zijn ontgrendeld.",
    recover_data_no_match:
      "Met dat wachtwoord zijn geen gegevens ontgrendeld. Probeer een ander eerder wachtwoord.",
    recover_data_current_password:
      "Dat is je huidige wachtwoord. Voer een wachtwoord in dat je gebruikte vóór je laatste wachtwoordwijziging.",
    recover_data_unrecoverable_note:
      "Herstel werkt alleen voor gegevens die zijn vergrendeld door een wachtwoordwijziging of -reset. Als je je wachtwoord nooit hebt gewijzigd of gereset, kunnen vergrendelde items niet worden hersteld en kun je de afzender vragen ze opnieuw te sturen.",
    recover_data_code_description:
      "Om e-mail van vóór een wachtwoordherstel te ontgrendelen, voer je een van de herstelcodes in die je vóór het herstel hebt opgeslagen.",
    recover_data_code_no_match:
      "Die code heeft geen gegevens ontgrendeld. Voer een code in die je vóór het herstel hebt opgeslagen.",
    recover_data_partial:
      "Een deel van je eerdere e-mail is ontgrendeld. Voer je vorige wachtwoord in om de rest te ontgrendelen.",
    recover_data_password_partial:
      "Een deel van je oudere gegevens is ontgrendeld. Probeer een ander vorig wachtwoord, een herstelcode of een sleutelbestand om de rest te ontgrendelen.",
    recover_data_rate_limited:
      "Te veel pogingen. Wacht 30 minuten en probeer het dan opnieuw.",
    recover_data_failed:
      "Sommige gegevens konden niet worden ontgrendeld. Controleer je verbinding en probeer het opnieuw.",
    recover_data_key_file_label: "Sleutelbestand",
    recover_data_key_file_description:
      "Kies het .asc-bestand om oudere e-mail te ontgrendelen met een privésleutel die je uit Aster hebt geëxporteerd. Voer het wachtwoord in dat je account had toen je de sleutel exporteerde om ook met PGP versleutelde e-mail te ontgrendelen.",
    recover_data_choose_file: "Bestand kiezen",
    recover_data_key_file_password: "Wachtwoord bij export (optioneel)",
    recover_data_key_file_invalid:
      "Dit bestand is geen geëxporteerde privésleutel. Kies het .asc-bestand dat je uit Aster hebt gedownload.",
    recover_data_key_file_wrong_password:
      "Dat wachtwoord ontgrendelt dit sleutelbestand niet. Voer het wachtwoord in dat je account had toen je de sleutel exporteerde.",
    recover_data_key_file_already: "Deze sleutel staat al in je account.",
    recover_data_key_file_success: "Je sleutelbestand is geïmporteerd.",
    recover_data_key_file_success_locked:
      "Je sleutelbestand is geïmporteerd. Importeer het opnieuw met het wachtwoord dat je account had toen je de sleutel exporteerde om ook met PGP versleutelde e-mail te ontgrendelen.",
    payment_past_due_message:
      "Je laatste betaling is niet gelukt. Werk je betaalmethode bij om je abonnement te behouden.",
    payment_past_due_message_days:
      "Je laatste betaling is niet gelukt. Werk je betaalmethode binnen {{days}} dagen bij om je abonnement te behouden.",
    payment_past_due_action: "Betaling bijwerken",
    pay_now: "Nu betalen",
    payment_past_due_pay_message:
      "Je laatste betaling is niet gelukt. Betaal nu om {{plan}} te houden.",
    payment_past_due_pay_message_days:
      "Je laatste betaling is niet gelukt. Betaal binnen {{days}} dagen om {{plan}} te houden.",
    ghost_label: "Ghost",
    ghost_mode_tooltip:
      "Verzonden via Ghost-modus. Je echte adres was verborgen.",
    bounced_label: "Geweigerd",
    failed_label: "Mislukt",
    scheduled_label: "Gepland",
    error_label: "Fout",
    message_source: "Berichtbron",
    message_not_found: "Bericht niet gevonden",
    reply_label: "Beantwoorden",
    forward_label: "Doorsturen",
    carbon_copy: "CC",
    blind_carbon_copy: "BCC",
    terms_of_service: "Servicevoorwaarden",
    privacy_policy: "Privacybeleid",
    invite_encrypted_email:
      "Nodig vrienden uit om versleutelde e-mail te proberen",
    password_set: "Wachtwoord ingesteld",
    sending_as: "Verzenden als",
    auto_expire_after: "Automatisch verlopen na",
    n_days: "{{count}} dagen",
    change_password_label: "Wachtwoord wijzigen",
    set_password_label: "Wachtwoord instellen",
    require_password_expiry:
      "Vereist een wachtwoord om deze e-mail te bekijken nadat deze is verlopen.",
    enter_password_optional: "Wachtwoord invoeren (optioneel)",
    developer_label: "Ontwikkelaar",
    developer_mode_enabled: "Ontwikkelaarsmodus ingeschakeld",
    developer_mode_disabled: "Ontwikkelaarsmodus uitgeschakeld",
    taps_to_developer_mode: "{{count}} tik(ken) tot ontwikkelaarsmodus",
    service_workers_unregistered: "Service workers uitgeschreven",
    disable_developer_mode: "Ontwikkelaarsmodus uitschakelen",
    storage_keys: "Opslagsleutels",
    no_contacts_found_device: "Geen contacten gevonden op apparaat",
    no_new_contacts_imported: "Geen nieuwe contacten geïmporteerd",
    sender_blocked: "Afzender geblokkeerd",
    snooze_label: "Uitstellen",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Sociale links",
    attachments_label: "Bijlagen",
    custom_fields_label: "Aangepaste velden",
    contact_1: "Contact 1",
    contact_2: "Contact 2",
    phone_colon: "Telefoon:",
    address_colon: "Adres:",
    icon_label: "Icoon",
    color_label: "Kleur",
    icon_optional: "Pictogram (optioneel)",
    label_preview: "Labelvoorbeeld",
    verify_setup: "Configuratie verifiëren",
    share_aster_mail_label: "Aster Mail delen",
    more_actions: "Meer acties",
    compose_email_label: "E-mail opstellen",
    open_menu_label: "Menu openen",
    edit_contact: "Contact bewerken",
    new_contact: "Nieuw contact",
    contact_needs_identity: "Voeg een naam, e-mailadres of telefoonnummer toe",
    empty: "Leeg",
    disabled: "Uitgeschakeld",
    ghost_mode_title: "Ghostmodus",
    ghost_mode_description:
      "Antwoord vanaf een wegwerpalias. Je echte adres blijft verborgen.",
    edit_folder: "Map bewerken",
    edit_label: "Label bewerken",
    communication_history: "Communicatiegeschiedenis",
    no_email_history: "Nog geen e-mailgeschiedenis met dit contact",
    load_more: "Meer laden",
    selected_count: "{{ count }} geselecteerd",
    call: "Bellen",
    email_section: "E-mail",
    phone_section: "Telefoon",
    work_section: "Werk",
    birthday_section: "Verjaardag",
    address_section: "Adres",
    social_section: "Sociaal",
    notes_section: "Notities",
    name_section: "Naam",
    delete_confirm_phrase: "verwijder mijn account",
    legal_agree_prefix: "Door een account aan te maken ga je akkoord met onze",
    and_word: "en",
    external_link_warning:
      "Je staat op het punt Aster te verlaten voor een externe site. Open deze link alleen als je de bestemming vertrouwt.",
    dont_show_warning_again: "Deze waarschuwing niet meer tonen",
    unknown_label: "Onbekend",
    n_hours: "{{ count }} uur",
    one_day: "1 dag",
    vault_locked: "Vault vergrendeld",
    unlock_vault_to_view: "Ontgrendel je vault om contacten te bekijken",
    delete_contact_confirm:
      "Dit contact definitief verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_contacts_confirm:
      "Dit contact definitief verwijderen? Dit kan niet ongedaan worden gemaakt.",
    this_contact: "dit contact",
    all_done: "Helemaal klaar",
    continue_label: "Doorgaan",
    send_invite_via_email: "Uitnodiging per e-mail verzenden",
    copy_invite_link: "Uitnodigingslink kopiëren",
    share_on_social: "Delen op sociale media",
    check_out_aster_mail:
      "Bekijk Aster Mail, een betere manier om je e-mail te beheren.",
    n_lines: "{{ count }} regels",
    n_lines_one: "{{ count }} regel",
    hide_details: "Details verbergen",
    show_details: "Details tonen",
    not_phishing: "Geen phishing",
    auth_fail_banner_title: "De afzender kon niet worden bevestigd.",
    auth_fail_banner_body:
      "Aster kon niet bevestigen dat deze e-mail afkomstig is van het getoonde adres, en de e-mail kan vervalst zijn. Verifieer de afzender via een ander kanaal voordat je links of bijlagen opent. Je account is niet beïnvloed.",
    shipment_update: "Zendingsupdate",
    track_package: "Pakket volgen",
    tracking_number: "Volgnummer",
    estimated_delivery: "Verwachte levering",
    view_blocked_content_details: "Details van geblokkeerde inhoud bekijken",
    n_images: "{{ count }} afbeeldingen",
    n_items: "{{ count }} items",
    n_items_one: "{{ count }} item",
    ctrl_click_to_open: "Ctrl+klik om te openen",
    user_id_label: "Gebruikers-ID",
    platform_label: "Platform",
    viewport_label: "Weergavegebied",
    screen_label: "Scherm",
    user_agent_label: "User-agent",
    cc_bcc_label: "Cc/Bcc",
    secured_by_aster_mail: "Beveiligd door",
    press_shortcut_to_send: "Druk op ⌘+Enter om te verzenden",
    session_expired_sign_in: "Deze sessie is beëindigd. Meld je voor je veiligheid opnieuw aan.",
    signed_out_inactivity:
      "Je bent afgemeld na een periode van inactiviteit om je account te beschermen. Meld je opnieuw aan om verder te gaan.",
    emails_snoozed: "E-mails uitgesteld",
    emails_will_reappear: "{{count}} e-mail(s) verschijnen weer {{time}}",
    snoozing_emails: "E-mails uitstellen...",
    no_senders_with_multiple_emails: "Geen afzenders met meerdere e-mails",
    count_emails: "{{count}} e-mails",
    snooze_until: "Uitstellen tot",
    select_destination_folder: "Selecteer doelmap",
    no_folders_available: "Geen mappen beschikbaar",
    submitting: "Verzenden...",
    suspended_alert:
      "Dit account is gebruikt op een manier die in strijd is met de {terms}.",
    suspended_alert_terms: "Servicevoorwaarden van Aster",
    suspended_since_with_deletion:
      "Dit account is sinds {date} niet meer beschikbaar. Vanaf {deletion_date} kan het in aanmerking komen voor verwijdering.",
    suspended_since: "Dit account is sinds {date} niet meer beschikbaar.",
    suspended_reason_bulk_email:
      "Dit account heeft ongevraagde bulkmail verstuurd.",
    suspended_reason_impersonation:
      "Dit account is gebruikt om zich voor te doen als een persoon of bedrijf, of om anderen te misleiden.",
    suspended_reason_too_many_accounts:
      "Dit account overschrijdt het aantal accounts dat één persoon mag hebben.",
    suspended_title: "Dit account is opgeschort",
    suspended_appeal_hint:
      "Als je denkt dat dit een vergissing is, kun je bezwaar maken. Aster beoordeelt elk bezwaar en antwoordt per e-mail.",
    suspended_download_hint:
      "Je kunt nog steeds een kopie van je gegevens downloaden. Je e-mail wordt alleen op dit apparaat ontsleuteld, dus niemand anders kan de export lezen.",
    suspended_download: "Je gegevens downloaden",
    suspended_start_appeal: "Bezwaar maken",
    suspended_limited_access:
      "Zolang dit account is opgeschort, kun je bezwaar maken, je gegevens downloaden of uitloggen.",
    settings_disabled_suspended:
      "Instellingen zijn uitgeschakeld zolang je account is opgeschort. Neem contact op met hello@aster.me om bezwaar te maken of meer informatie te krijgen.",
    new_email_body: "Je hebt een nieuwe e-mail",
    new_emails_body_one: "Je hebt {{count}} nieuwe e-mail",
    new_emails_body: "Je hebt {{count}} nieuwe e-mails",
    new_emails_body_other: "Je hebt {{count}} nieuwe e-mails",
    create_ghost_alias: "Ghost-alias aanmaken",
    hide_real_address_expiry: "Verberg je echte adres ({{days}}d verloopt)",
    sender_group_primary: "Primair",
    sender_group_aliases: "Aliassen",
    sender_group_custom_domains: "Aangepaste domeinen",
    sender_group_external: "Externe accounts",
    sender_group_ghost: "Ghost",
    sender_search_or_type: "Zoek of typ een nieuw adres",
    sender_group_new_address: "Nieuw adres",
    sender_invalid_typed_address: "Voer een geldig adres op {{domain}} in",
    sender_type_alias: "Alias",
    sender_type_domain: "Domein",
    sender_type_external: "Extern",
    sender_type_ghost: "Ghost",
    recovery_email_label: "Herstel-e-mailadres",
    check_spam_folder_note:
      "Geen e-mail ontvangen? Controleer je spammap. De link verloopt over 24 uur.",
    job_title_at_company: "{{ job_title }} bij {{ company }}",
    export_all_contacts: "Alle contacten exporteren",
    export_filtered_count: "Gefilterd exporteren ({{ count }})",
    no_contacts_yet: "Nog geen contacten",
    add_contacts_quick_email_hint:
      "Voeg contacten toe om de mensen te e-mailen naar wie je vaak berichten stuurt",
    no_contacts_match: 'Geen contacten komen overeen met "{{ query }}"',
    contact_count_one: "{{count}} contact",
    contact_count_other: "{{count}} contacten",
    n_of_n_contacts: "{{ filtered }} van {{ total }}",
    contact_groups: "Groepen",
    new_group: "Nieuwe groep",
    create_contact_group: "Groep maken",
    rename_contact_group: "Groepsnaam wijzigen",
    delete_contact_group: "Groep verwijderen",
    contact_group_name: "Groepsnaam",
    enter_contact_group_name: "Voer een groepsnaam in",
    manage_contact_groups: "Groepen beheren",
    no_contact_groups_yet: "Nog geen groepen",
    contact_group_name_too_long:
      "Groepsnamen mogen maximaal {{ max }} tekens bevatten.",
    contact_group_already_exists: "Er bestaat al een groep met deze naam.",
    contact_group_limit_reached: "Je kunt maximaal {{ max }} groepen maken.",
    failed_to_fetch_contact_groups:
      "De groepen zijn niet geladen. Probeer het opnieuw.",
    failed_to_save_contact_group:
      "De groep is niet opgeslagen. Probeer het opnieuw.",
    failed_to_create_contact_group:
      "De groep is niet gemaakt. Probeer het opnieuw.",
    failed_to_update_contact_groups:
      "Het groepslidmaatschap is niet bijgewerkt.",
    contacts_added_to_group: "{{count}} contacten toegevoegd aan de groep",
    contacts_added_to_group_one: "{{count}} contact toegevoegd aan de groep",
    contacts_added_to_group_other:
      "{{count}} contacten toegevoegd aan de groep",
    contacts_removed_from_group: "{{count}} contacten verwijderd uit de groep",
    contacts_removed_from_group_one:
      "{{count}} contact verwijderd uit de groep",
    contacts_removed_from_group_other:
      "{{count}} contacten verwijderd uit de groep",
    send_email: "E-mail verzenden",
    folder_preview: "Mapvoorbeeld",
    rename_label: "Label hernoemen",
    rename_label_description: "Voer een nieuwe naam in voor dit label",
    change_label_color: "Labelkleur wijzigen",
    change_label_icon: "Labelpictogram wijzigen",
    select_an_icon: "Selecteer een pictogram",
    delete_label: "Label verwijderen",
    label_permanently_deleted_warning:
      "Hiermee wordt het label verwijderd van elke e-mail die het heeft. Je kunt dit niet ongedaan maken. De e-mails zelf blijven in je account.",
    confirm_delete_label: "Weet je zeker dat je het label wilt verwijderen",
    add_another_email_count: "Nog een e-mail toevoegen ({{current}}/{{max}})",
    n_messages_count: "{{count}} berichten",
    n_messages_count_one: "{{count}} bericht",
    n_messages_count_other: "{{count}} berichten",
    unable_to_decrypt: "Dit bericht kon niet worden geopend",
    decrypt_session_expired_message:
      "Dit bericht kon op dit apparaat niet worden geopend. Dit gebeurt vaak als je sessie is beëindigd. Je bericht en sleutels op de server zijn ongewijzigd.",
    decrypt_try_sign_out:
      "Meld je af en weer aan om je sleutels opnieuw te laden. Als het bericht nog steeds niet opent, neem dan contact op met hello@aster.me.",
    allow_sender: "Toevoegen aan toelatingslijst",
    remove_from_allowlist_action: "Verwijderen uit toelatingslijst",
    failed_to_allow_sender:
      "Deze afzender is niet toegevoegd aan je toelatingslijst. Probeer het opnieuw.",
    account_limit_reached:
      "Je hebt de accountlimiet voor dit netwerk bereikt. Als dit niet klopt, neem dan contact op met hello@aster.me.",
    account_suspended: "Je account is opgeschort.",
    action_undone: "Actie ongedaan gemaakt",
    add_display_name_placeholder: "Weergavenaam toevoegen",
    adding_file_would_exceed_limit:
      'Het toevoegen van "{{name}}" zou je bijlagen boven de limiet van {{size}} brengen. Verwijder eerst een bestand of stuur het in een apart e-mailbericht.',
    advanced_toolbar: "Geavanceerd",
    alias_avatar_removed: "Alias-avatar verwijderd",
    alias_avatar_updated: "Alias-avatar bijgewerkt",
    alias_avatars_locked:
      "Aangepaste avatars zijn beschikbaar bij betaalde abonnementen. Upgrade om ze in te schakelen.",
    alias_display_name_updated: "Weergavenaam bijgewerkt",
    all_short: "Alles",
    and_n_more: "En {{count}} meer...",
    auth_fail_tooltip_dkim:
      "De handtekening van de afzender ontbreekt of komt niet overeen, dus Aster kan niet bevestigen dat het bericht onderweg niet is gewijzigd.",
    auth_fail_tooltip_dmarc:
      "Het eigen beleid van dit domein geeft aan dat berichten als dit geweigerd moeten worden.",
    auth_fail_tooltip_intro:
      "Dit bericht heeft de volgende afzendercontroles niet doorstaan:",
    auth_fail_tooltip_spf:
      "De server die dit heeft verzonden, is geen goedgekeurde afzender voor het domein in de Van-regel.",
    blocked_items_count: "{{count}} geblokkeerde items",
    change_alias_avatar: "Profielfoto wijzigen",
    change_icon: "Pictogram wijzigen",
    click_to_add_value: "Klik om waarde toe te voegen",
    contacts_deleted: "{{count}} contacten verwijderd",
    contacts_starred: "{{count}} contacten met ster gemarkeerd",
    contacts_unstarred: "Ster verwijderd van {{count}} contacten",
    conversations_starred_bulk: "{{count}} gesprekken met ster gemarkeerd",
    conversations_unstarred_bulk: "Ster verwijderd van {{count}} gesprekken",
    conversations_moved_to_inbox_bulk:
      "{{count}} gesprek(ken) verplaatst naar Postvak IN",
    conversations_marked_as_not_spam_bulk:
      "{{count}} gesprek(ken) gemarkeerd als geen spam",
    bulk_action_partially_applied:
      "{{count}} van {{total}} gesprekken bijgewerkt. De rest is niet gewijzigd.",
    bulk_action_truncated:
      "Deze actie verwerkte de eerste {{count}} berichten. Voer de actie opnieuw uit voor de rest.",
    bulk_action_continues_in_background:
      "De overige berichten worden nog op de achtergrond bijgewerkt.",
    custom_fields: "Aangepaste velden",
    device_revoked:
      "Dit apparaat is uit je account verwijderd en je bent uitgelogd. Was jij dit niet, wijzig dan meteen je wachtwoord via astermail.org/security.",
    display_name_too_long:
      "Deze weergavenaam is te lang. Gebruik een kortere naam.",
    draft_category: "Concepten",
    edit_display_name: "Weergavenaam bewerken",
    alias_note_updated: "Notitie bijgewerkt",
    alias_websites_updated: "Websites bijgewerkt",
    failed_update_alias_websites:
      "Websites konden niet worden opgeslagen. Probeer het opnieuw.",
    alias_website_invalid:
      "Dit lijkt geen geldig webadres. Probeer iets als example.com.",
    alias_websites_limit_reached:
      "Je kunt maximaal 10 websites per alias opslaan.",
    add_alias_website: "Website toevoegen",
    add_alias_website_placeholder:
      "Voeg een website toe waar je je hebt aangemeld",
    alias_add_details: "Details toevoegen",
    alias_websites_count: "{{count}} websites",
    remove_alias_website: "Website verwijderen",
    failed_update_alias_note: "Probeer het opnieuw.",
    alias_note_too_long:
      "Deze notitie is te lang. Gebruik een kortere notitie.",
    add_alias_note_placeholder: "Notitie toevoegen",
    edit_alias_note: "Notitie bewerken",
    failed_save_profile_color: "Probeer het opnieuw.",
    failed_to_change_folder_password:
      "Het mapwachtwoord is niet gewijzigd. Probeer het opnieuw. Het oude wachtwoord werkt nog.",
    failed_to_read_named_file:
      '"{{name}}" kon niet worden gelezen. Probeer een ander bestand.',
    failed_to_remove_folder_password:
      "Het mapwachtwoord kon niet worden verwijderd. Probeer het opnieuw. De map blijft vergrendeld.",
    failed_to_set_folder_password:
      "Het mapwachtwoord is niet opgeslagen. Probeer het opnieuw. De inhoud van de map is ongewijzigd.",
    failed_update_alias_avatar: "Probeer het opnieuw.",
    failed_update_alias_display_name: "Probeer het opnieuw.",
    file_already_attached: '"{{name}}" is al aan deze e-mail toegevoegd.',
    metadata_not_removed:
      "Verborgen metagegevens konden niet uit {{names}} worden verwijderd. Het bestand is ongewijzigd bijgevoegd.",
    file_exceeds_max_size:
      '"{{name}}" overschrijdt de limiet van {{size}} per bestand. Gebruik een kleiner bestand of deel in plaats daarvan een link.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" overschrijdt de limiet van {{size}} per bestand in je abonnement. Upgraden verhoogt dit naar {{max_size}}.',
    folder_fallback: "Map",
    image_load_failed: "Deze afbeelding is niet geladen. Vernieuw de pagina.",
    image_processing_failed:
      "Deze afbeelding kon niet worden voorbereid. Probeer een ander bestand.",
    images_count: "{{count}} afbeeldingen",
    import_n_contacts: "{{count}} contacten importeren",
    import_one_contact: "1 contact importeren",
    label_fallback: "Label",
    label_system_archive: "Archief",
    label_system_drafts: "Concepten",
    label_system_inbox: "Postvak IN",
    label_system_sent: "Verzonden",
    label_system_spam: "Spam",
    label_system_trash: "Prullenbak",
    marking_as_read_count:
      "{{completed}} van {{total}} gemarkeerd als gelezen...",
    message_will_be_sent_shortly: "Bericht wordt binnenkort verzonden",
    more_aliases: "{{count}} meer aliassen",
    more_information: "Meer informatie",
    n_contacts_imported: "{{count}} contacten geimporteerd",
    n_contacts_imported_one: "{{count}} contact geimporteerd",
    n_more: "{{count}} meer",
    n_more_recipients: "{{count}} meer ontvangers",
    no_custom_fields_yet: "Nog geen aangepaste velden",
    not_now: "Niet nu",
    on_separator: "op",
    onboarding_checklist_domain_heading: "Gebruik een eigen domein",
    onboarding_checklist_domain_badge: "Optioneel",
    onboarding_checklist_domain_get: "Koop een eigen domein",
    onboarding_checklist_domain_existing: "Gebruik een domein dat je al hebt",
    onboarding_checklist_hide_forever: "Verberg de tutoriallijst permanent",
    onboarding_checklist_shortcuts: "Toetscombinaties",
    onboarding_checklist_open: "Toon de tutoriallijst",
    onboarding_checklist_close: "Sluit de tutoriallijst",
    onboarding_checklist_task_done: "Voltooid",
    onboarding_checklist_first_email: "Stuur je eerste e-mail",
    recovery_reminder_title:
      "Voeg een manier toe om terug in je account te komen",
    recovery_reminder_body:
      "Aster versleutelt je mail met je wachtwoord, dus niemand kan het voor je herstellen. Voeg een herstel-e-mailadres toe om toegang te houden.",
    recovery_reminder_action: "Herstel-e-mailadres toevoegen",
    recovery_reminder_later: "Later",
    recovery_reminder_dont_show_again: "Niet meer tonen",
    recovery_email_reminder: "Herinnering voor herstel-e-mail",
    recovery_email_reminder_description:
      "Toont een herinnering op je apparaten totdat je een herstel-e-mail toevoegt.",
    two_factor_prompt_banner:
      "Bescherm je account met tweefactorauthenticatie.",
    two_factor_prompt_action: "Inschakelen",
    two_factor_prompt_later: "Niet nu",
    recovery_codes_reminder_title: "Bewaar je herstelcodes",
    recovery_codes_reminder_body:
      "Aster versleutelt je mail met je wachtwoord, dus niemand kan het voor je herstellen. Herstelcodes zijn de enige weg terug naar je versleutelde mail.",
    recovery_codes_reminder_action: "Herstelcodes ophalen",
    recovery_codes_low_reminder_title: "Je hebt nog maar weinig herstelcodes",
    recovery_codes_low_reminder_body:
      "Elke code werkt één keer en je hebt er nog {{count}}. Haal nieuwe codes op zodat je niet buitengesloten raakt.",
    recovery_codes_low_reminder_action: "Nieuwe codes ophalen",
    recovery_codes_refresh_title: "Haal nieuwe herstelcodes op",
    recovery_codes_refresh_body:
      "Je herstelcodes zijn verouderd. Haal nieuwe codes op en bewaar ze op een veilige plek. Zodra je de nieuwe codes hebt, werken de oude niet meer.",
    recovery_phrase_migrate_title: "Overstappen op herstelcodes",
    recovery_phrase_migrate_body:
      "Herstelzinnen verdwijnen. Haal nu herstelcodes op zodat je je account nog kunt herstellen.",
    recovery_phrase_migrate_action: "Codes ophalen",
    plan_prompt_title: "Je gebruikt het gratis abonnement",
    plan_prompt_body:
      "Betaalde abonnementen geven meer opslag, eigen domeinen en onbeperkte aliassen.",
    plan_prompt_action: "Abonnementen bekijken",
    plan_prompt_dismiss: "Sluiten",
    onboarding_checklist_import_mail: "Importeer je e-mail",
    onboarding_checklist_install_app: "Installeer de app",
    onboarding_checklist_recovery_method: "Stel een herstelmethode in",
    onboarding_checklist_title: "Aan de slag",
    one_email: "1 e-mail",
    pending_deletion_cancelling: "Verwijdering annuleren...",
    family_2fa_title: "Tweefactorauthenticatie vereist",
    family_2fa_body:
      "Je gezinsabonnement vereist tweefactorauthenticatie. Schakel deze in om dit account te blijven gebruiken.",
    family_2fa_action: "Tweefactorauthenticatie inschakelen",
    family_2fa_sign_out: "Afmelden",
    pending_deletion_days:
      "Je account wordt over {{days}} dagen verwijderd. Annuleer de verwijdering om je account te behouden en weer toegang te krijgen tot je e-mail.",
    pending_deletion_body:
      "Je account staat gepland voor verwijdering. Annuleer de verwijdering om je account te behouden en weer toegang tot je e-mail te krijgen.",
    pending_deletion_sign_out: "Afmelden",
    pending_deletion_error:
      "Je account kon niet worden hersteld. Probeer het opnieuw.",
    pending_deletion_keep: "Account behouden",
    pending_deletion_title: "Account staat gepland voor verwijdering",
    permission_denied:
      "Je hebt geen toestemming om dat te doen. Als dit niet klopt, neem dan contact op met je beheerder.",
    pin_preferred_sender: "Voorkeursverzender vastpinnen",
    press_enter: "Enter",
    press_enter_to_view_all: "Druk op Enter om alle resultaten te bekijken",
    print_bcc: "Bcc:",
    print_cc: "Cc:",
    print_date: "Datum:",
    print_email_title: "E-mail afdrukken",
    print_from: "Van:",
    print_no_subject: "(Geen onderwerp)",
    print_to: "Aan:",
    profile: "Profiel",
    recovery_email_removed: "Herstele-mailadres verwijderd",
    recovery_email_hidden: "Opgeslagen in dit account",
    recovery_email_delivery_description:
      "Om berichten over wachtwoordherstel en je account op dit adres te ontvangen, moet Aster Mail er een leesbare kopie van op de server bewaren.",
    recovery_email_delivery_allow: "Herstelmail toestaan",
    recovery_email_delivery_allowed: "Herstelmail staat aan voor dit adres.",
    recovery_email_delivery_failed:
      "Herstelmail kon niet worden ingeschakeld. Probeer het opnieuw.",
    recovery_pdf_account: "Account:",
    recovery_pdf_code_used_once: "Elke code werkt één keer.",
    recovery_pdf_footer: "Aster Mail - End-to-end versleutelde e-mail",
    recovery_pdf_generated: "Aangemaakt op:",
    recovery_pdf_important_warning: "Belangrijk",
    recovery_pdf_keep_safe:
      "Bewaar dit veilig - je hebt het nodig als je je wachtwoord vergeet",
    recovery_pdf_no_digital:
      "Sla dit niet digitaal op als je niet zeker bent van de beveiliging",
    recovery_pdf_store_secure: "Bewaar op een veilige, offline locatie",
    recovery_pdf_title: "Herstelcodes voor Aster",
    recovery_pdf_unrecoverable:
      "Zonder deze codes kan niemand je weer toegang tot je account geven als je je wachtwoord vergeet, en is je versleutelde e-mail voorgoed verloren.",
    recovery_pdf_used: "Gebruikt op:",
    recovery_pdf_your_codes: "Je herstelcodes",
    recovery_text_code_used_on: "Code {{number}} gebruikt op: ____________",
    recovery_text_keep_safe: "Bewaar deze codes op een veilige plek",
    recovery_text_mark_used:
      "Markeer elke code als gebruikt nadat je hem hebt gebruikt",
    recovery_text_no_share: "Deel deze codes nooit met anderen",
    recovery_text_store_secure: "Bewaar offline op een veilige locatie",
    recovery_text_title: "Herstelcodes voor Aster",
    recovery_text_unrecoverable: "Verloren codes kunnen niet worden hersteld",
    recovery_text_your_codes: "Je herstelcodes:",
    remove_alias_avatar: "Profielfoto verwijderen",
    remove_recovery_email: "Herstele-mailadres verwijderen",
    step_up_description:
      "Bevestig voor je veiligheid je wachtwoord om door te gaan.",
    step_up_error:
      "Onjuist wachtwoord of verificatiecode. Probeer het opnieuw.",
    step_up_key_needs_browser:
      "De desktop-app kan geen beveiligingssleutels of passkeys gebruiken. Open Aster in je browser om deze wijziging aan te brengen.",
    step_up_security_key_hint:
      "Na het invoeren van je wachtwoord word je gevraagd te verifiëren met je beveiligingssleutel.",
    security_key_add_step_up_hint:
      "Nadat je je wachtwoord hebt ingevoerd, verifieer je met een beveiligingssleutel die al aan je account is gekoppeld. De nieuwe sleutel voeg je toe in de volgende stap.",
    security_key_add_ready:
      "Sluit de beveiligingssleutel aan die je wilt toevoegen en selecteer vervolgens Doorgaan.",
    security_key_confirmation_expired:
      "Je bevestiging is verlopen. Bevestig je wachtwoord opnieuw om door te gaan.",
    security_key_error_canceled:
      "Het verzoek aan de beveiligingssleutel is geannuleerd. Probeer het opnieuw wanneer je klaar bent.",
    security_key_error_timed_out:
      "Het verzoek aan de beveiligingssleutel is verlopen. Probeer het opnieuw en raak je sleutel aan wanneer je browser daarom vraagt.",
    security_key_error_already_registered:
      "Deze beveiligingssleutel is al aan je account gekoppeld. Gebruik een andere sleutel.",
    security_key_error_not_supported:
      "Beveiligingssleutels zijn niet beschikbaar in deze browser of op deze pagina. Probeer een andere browser.",
    security_key_error_needs_pin:
      "Deze beveiligingssleutel kan het verzoek niet voltooien. Als de sleutel geen pincode heeft, stel er dan een in en probeer het opnieuw.",
    security_key_error_not_recognized:
      "Aster kon geen beveiligingssleutel verifiëren die al aan je account is gekoppeld. Sluit een sleutel aan die je al hebt toegevoegd, niet de nieuwe, en probeer het opnieuw.",
    security_key_error_failed:
      "Er is iets misgegaan met de beveiligingssleutel. Probeer het opnieuw.",
    save_recovery_codes_dialog: "Herstelcodes opslaan",
    save_recovery_codes_title: "Herstelcodes voor Aster Mail",
    scanning_mailbox: "Postvak scannen...",
    scheduled_category: "Gepland",
    search_failed_try_again: "Zoeken is niet voltooid. Probeer het zo opnieuw.",
    search_load_failed_try_again:
      "Je e-mails konden niet worden geladen om te zoeken. Probeer het opnieuw. Je e-mail is veilig.",
    select_label: "Label",
    select_none: "Geen",
    select_read: "Gelezen",
    select_starred: "Met ster",
    select_unread: "Ongelezen",
    select_unstarred: "Zonder ster",
    sender_invalid: "Ongeldige afzender",
    sender_invalid_desc:
      "Dit bericht is ondertekend, maar de handtekening komt niet overeen met de identiteit die de afzender publiceert. Het is mogelijk gewijzigd of door iemand anders verzonden. Bevestig iets belangrijks eerst via een ander kanaal voordat je ernaar handelt.",
    sender_invalid_short: "Handtekening komt niet overeen",
    sender_no_keys:
      "De identiteit van deze afzender kon niet worden gecontroleerd",
    sender_no_keys_desc:
      "De identiteit van deze afzender kon niet worden opgezocht, dus Aster kan niet bevestigen dat het bericht van deze afzender komt. Wees voorzichtig met gevoelige inhoud.",
    sender_unsigned: "Niet ondertekend",
    sender_unsigned_desc:
      "Dit bericht is niet ondertekend, dus Aster kan niet bevestigen dat het van deze afzender komt. Wees voorzichtig met gevoelige inhoud.",
    sender_signed: "Ondertekend",
    sender_signed_desc:
      "Dit bericht is ondertekend met de gepubliceerde sleutel van de afzender. Aster kan niet bevestigen dat de handtekening het onderwerp, de naam van de afzender, de ontvangers of de datum omvat.",
    sender_verified: "Afzender geverifieerd",
    sender_verified_desc:
      "Dit bericht is digitaal ondertekend en de handtekening is geverifieerd.",
    sending_in_seconds: "Verzenden over {{seconds}} seconden...",
    sending_in_one_second: "Verzenden over 1 seconde...",
    simple_toolbar: "Eenvoudig",
    star_selected: "Ster",
    stop: "Stoppen",
    switch_to_advanced: "Overschakelen naar geavanceerde werkbalk",
    switch_to_simple: "Overschakelen naar eenvoudige werkbalk",
    time_days_short: "d",
    time_hours_short: "u",
    time_minutes_short: "min",
    time_seconds_short: "s",
    to_recipient: "Aan",
    trash_empty_failed:
      "De prullenbak kon niet worden geleegd. Probeer het zo opnieuw. Er is niets verwijderd.",
    uncategorized: "Ongecategoriseerd",
    unknown_merchant: "Onbekende handelaar",
    unsaved_changes_title: "Wijzigingen verwijderen?",
    unsaved_changes_body:
      "De gegevens die je hebt ingevuld zijn niet opgeslagen. Als je dit formulier nu sluit, ben je ze kwijt.",
    unknown_sender: "Onbekende afzender",
    unlock_with_biometry: "Ontgrendelen met {{name}}",
    unpin_preferred_sender: "Voorkeursverzender losmaken",
    use_biometry_to_unlock: "Gebruik {{name}} om te ontgrendelen",
    wkd_encrypted_description:
      "Dit bericht is versleuteld met de WKD-sleutel van de ontvanger",
    x_of_y: "{{current}} van {{total}}",
    yourname_placeholder: "Je naam",
    back_to_inbox: "Terug naar inbox",
    health_check_failed: "Probeer het opnieuw.",
    unknown_error: "Er is iets misgegaan. Probeer het opnieuw.",
    or: "of",
    help: "Help",
    go_to_inbox: "Naar inbox",
    removing: "Verwijderen...",
    upgrade_tooltip: "Krijg meer opslag, aliassen en eigen domeinen",
    dns_host_leave_blank: "Laat leeg",
    dns_host_provider_hint:
      "{{provider}} gebruikt deze notatie voor het hostveld. Neem het exact zo over.",
    dns_host_zone_hint:
      "Deze hostnaam is relatief ten opzichte van {{zone}}, het domein waar je je DNS-records beheert.",
    dns_full_record_name: "Volledige recordnaam",
    purchase_congrats_title: "Gefeliciteerd",
    recipient_key_outdated: "De sleutel van de ontvanger is verouderd",
    recipient_key_outdated_desc:
      "De gepubliceerde sleutel van deze ontvanger is verlopen of ongeldig, dus het bericht kan niet end-to-end worden versleuteld. Het wordt alleen tijdens verzending beschermd.",
    post_quantum_unavailable_title:
      "Verzenden zonder post-quantumversleuteling?",
    post_quantum_send_anyway: "Toch verzenden",
    key_trust_change_title: "Versleutelingssleutel gewijzigd",
    key_trust_change_message:
      "De versleutelingssleutel van {{recipients}} is sinds de vorige opvraging gewijzigd. Controleer de nieuwe vingerafdruk via een ander kanaal bij de ontvanger voordat je verzendt.",
    key_trust_change_detail: "{{email}}: was {{prior}}, nu {{current}}.",
    key_trust_unreadable_message:
      "De opgeslagen versleutelingssleutel van {{recipients}} kan op dit apparaat niet worden gelezen. Controleer de huidige vingerafdruk via een ander kanaal bij de ontvanger voordat je verzendt.",
    key_trust_unreadable_detail: "{{email}}: nu {{current}}.",
    key_trust_own_message:
      "De versleutelingssleutel voor je adres {{recipients}} is gewijzigd. Als je je sleutels niet hebt hersteld of geen nieuw apparaat hebt ingesteld, vertrouw de nieuwe sleutel dan niet.",
    key_trust_change_confirm: "Nieuwe sleutel vertrouwen",
    key_trust_missing_title: "Versleutelingssleutel niet gevonden",
    key_trust_missing_message:
      "Op dit apparaat was een versleutelingssleutel voor {{recipients}} opgeslagen, maar er is nu geen sleutel beschikbaar. Als je doorgaat, wordt dit bericht zonder end-to-end-versleuteling verzonden. Controleer dit via een ander kanaal bij de ontvanger voordat je verzendt.",
    key_trust_missing_detail: "{{email}}: was {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: de opgeslagen sleutel kan niet worden gelezen.",
    key_trust_missing_confirm: "Zonder versleuteling verzenden",
    key_trust_external_title: "Verzenden zonder end-to-end-versleuteling?",
    key_trust_external_message:
      "Dit apparaat heeft een record voor end-to-end-versleuteling voor {{recipients}}, maar de server meldt nu een adres buiten Aster. Als je doorgaat, wordt dit bericht zonder end-to-end-versleuteling verzonden en kan de server het lezen. Controleer dit via een ander kanaal bij de ontvanger voordat je verzendt.",
    key_trust_account_key_detail:
      "{{email}} accountsleutel: was {{prior}}, nu {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} identiteitssleutel: was {{prior}}, nu {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} accountsleutel: nu {{current}}, niet eerder bevestigd.",
    key_trust_identity_key_new_detail:
      "{{email}} identiteitssleutel: nu {{current}}, niet eerder bevestigd.",
    key_trust_unconfirmed_title: "Versleutelingssleutel niet bevestigd",
    key_trust_unconfirmed_message:
      "Dit apparaat heeft de versleutelingssleutel van {{recipients}} niet bevestigd. Vergelijk de vingerafdruk op een andere manier met deze persoon voordat je doorgaat.",
    key_trust_unconfirmed_detail:
      "Huidige vingerafdruk van {{email}}: {{current}}.",
    key_trust_undated_detail:
      "De ondertekeningsdatum van de nieuwe sleutel van {{email}} kan niet worden bevestigd, maar een sleutel die je eerder hebt opgeslagen had er wel een.",
    key_trust_unconfirmed_confirm: "Sleutel vertrouwen",
    post_quantum_downgrade_title:
      "Verzenden zonder de verwachte post-quantumsleutels?",
    post_quantum_downgrade_message:
      "{{recipients}} publiceert post-quantumsleutels, maar Aster heeft er geen gevonden die voor dit bericht te bevestigen is. Dit kan door een serverprobleem komen of door manipulatie van de sleutelopvraging. Annuleer en probeer het later opnieuw om de post-quantumbescherming te behouden.",
    post_quantum_unverified_message:
      "Aster kon de post-quantumsleutels van {{recipients}} niet bevestigen, dus dit bericht kan alleen standaard end-to-endversleuteling gebruiken. Probeer het zo opnieuw of vraag of diegene Aster opent om de sleutels opnieuw te publiceren.",
    post_quantum_unavailable_message:
      "{{recipients}} heeft nog geen post-quantumsleutels gepubliceerd, dus dit bericht kan alleen standaard end-to-endversleuteling gebruiken. Vraag of diegene Aster opent of de app bijwerkt om post-quantumbeveiliging weer aan te zetten.",
    too_many_attachments:
      "Eén e-mail kan {{count}} bijlagen bevatten. Stuur de rest in een aparte e-mail.",
    more_folders_one: "nog {{count}} map",
    more_folders_other: "nog {{count}} mappen",
    more_labels_one: "nog {{count}} label",
    more_labels_other: "nog {{count}} labels",
    more_aliases_one: "nog {{count}} alias",
    more_aliases_other: "nog {{count}} aliassen",
    in_x_minutes_one: "Over {{count}} minuut",
    in_x_minutes_other: "Over {{count}} minuten",
    minutes_remaining_one: "Nog {{count}} minuut",
    minutes_remaining_other: "Nog {{count}} minuten",
    hours_remaining_one: "Nog {{count}} uur",
    hours_remaining_other: "Nog {{count}} uur",
    days_remaining_one: "Nog {{count}} dag",
    days_remaining_other: "Nog {{count}} dagen",
    weeks_remaining_one: "Nog {{count}} week",
    weeks_remaining_other: "Nog {{count}} weken",
    minutes_ago_long_one: "{{count}} minuut geleden",
    minutes_ago_long_other: "{{count}} minuten geleden",
    hours_ago_long_one: "{{count}} uur geleden",
    hours_ago_long_other: "{{count}} uur geleden",
    days_ago_long_one: "{{count}} dag geleden",
    days_ago_long_other: "{{count}} dagen geleden",
    weeks_ago_long_one: "{{count}} week geleden",
    weeks_ago_long_other: "{{count}} weken geleden",
    months_ago_long_one: "{{count}} maand geleden",
    months_ago_long_other: "{{count}} maanden geleden",
    emails_marked_as_read_one: "{{count}} e-mail gemarkeerd als gelezen",
    emails_marked_as_read_other: "{{count}} e-mails gemarkeerd als gelezen",
    emails_archived_one: "{{count}} e-mail gearchiveerd",
    emails_archived_other: "{{count}} e-mails gearchiveerd",
    emails_moved_to_trash_one: "{{count}} e-mail naar de prullenbak verplaatst",
    emails_moved_to_trash_other:
      "{{count}} e-mails naar de prullenbak verplaatst",
    emails_starred_one: "{{count}} e-mail met ster gemarkeerd",
    emails_starred_other: "{{count}} e-mails met ster gemarkeerd",
    emails_unstarred_one: "{{count}} e-mail zonder ster",
    emails_unstarred_other: "{{count}} e-mails zonder ster",
    emails_permanently_deleted_one: "{{count}} e-mail definitief verwijderd",
    emails_permanently_deleted_other: "{{count}} e-mails definitief verwijderd",
    emails_snoozed_until_one: "{{count}} e-mail uitgesteld tot {{time}}",
    emails_snoozed_until_other: "{{count}} e-mails uitgesteld tot {{time}}",
    emails_added_to_folder_one: "{{count}} e-mail toegevoegd aan {{folder}}",
    emails_added_to_folder_other: "{{count}} e-mails toegevoegd aan {{folder}}",
    emails_will_reappear_one: "{{count}} e-mail verschijnt {{time}} weer",
    emails_will_reappear_other: "{{count}} e-mails verschijnen {{time}} weer",
    drafts_deleted_one: "{{count}} concept definitief verwijderd",
    drafts_deleted_other: "{{count}} concepten definitief verwijderd",
    spam_emails_moved_to_trash_one:
      "{{count}} spam-e-mail naar de prullenbak verplaatst",
    spam_emails_moved_to_trash_other:
      "{{count}} spam-e-mails naar de prullenbak verplaatst",
    spam_emails_permanently_deleted_one:
      "{{count}} spam-e-mail definitief verwijderd",
    spam_emails_permanently_deleted_other:
      "{{count}} spam-e-mails definitief verwijderd",
    newsletters_archived_one: "{{count}} nieuwsbrief gearchiveerd",
    newsletters_archived_other: "{{count}} nieuwsbrieven gearchiveerd",
    conversations_marked_as_spam_bulk_one:
      "{{count}} gesprek gemarkeerd als spam",
    conversations_restored_bulk_one: "{{count}} gesprek hersteld",
    conversations_snoozed_bulk_one: "{{count}} gesprek uitgesteld",
    conversations_marked_as_read_bulk_one:
      "{{count}} gesprek gemarkeerd als gelezen",
    conversations_marked_as_unread_bulk_one:
      "{{count}} gesprek gemarkeerd als ongelezen",
    conversations_starred_bulk_one: "{{count}} gesprek met ster gemarkeerd",
    conversations_unstarred_bulk_one: "{{count}} gesprek zonder ster",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} gesprek naar postvak in verplaatst",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} gesprek gemarkeerd als geen spam",
    conversations_removed_from_folder_one:
      "{{count}} gesprek verwijderd uit {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} gesprek verplaatst naar {{folder}}",
    conversations_removed_label_one:
      "{{count}} gesprek: label {{label}} verwijderd",
    conversations_added_label_one:
      "{{count}} gesprek: label {{label}} toegevoegd",
    conversations_marked_as_spam_bulk_other:
      "{{count}} gesprekken gemarkeerd als spam",
    conversations_restored_bulk_other: "{{count}} gesprekken hersteld",
    conversations_snoozed_bulk_other: "{{count}} gesprekken uitgesteld",
    conversations_marked_as_read_bulk_other:
      "{{count}} gesprekken gemarkeerd als gelezen",
    conversations_marked_as_unread_bulk_other:
      "{{count}} gesprekken gemarkeerd als ongelezen",
    conversations_starred_bulk_other:
      "{{count}} gesprekken met ster gemarkeerd",
    conversations_unstarred_bulk_other: "{{count}} gesprekken zonder ster",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} gesprekken naar postvak in verplaatst",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} gesprekken gemarkeerd als geen spam",
    conversations_removed_from_folder_other:
      "{{count}} gesprekken verwijderd uit {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} gesprekken verplaatst naar {{folder}}",
    conversations_removed_label_other:
      "{{count}} gesprekken: label {{label}} verwijderd",
    conversations_added_label_other:
      "{{count}} gesprekken: label {{label}} toegevoegd",
    contacts_deleted_one: "{{count}} contact verwijderd",
    contacts_deleted_other: "{{count}} contacten verwijderd",
    contacts_starred_one: "{{count}} contact met ster gemarkeerd",
    contacts_starred_other: "{{count}} contacten met ster gemarkeerd",
    contacts_unstarred_one: "Ster verwijderd van {{count}} contact",
    contacts_unstarred_other: "Ster verwijderd van {{count}} contacten",
    taps_to_developer_mode_one: "Nog {{count}} tik tot ontwikkelaarsmodus",
    taps_to_developer_mode_other: "Nog {{count}} tikken tot ontwikkelaarsmodus",
    delete_contacts_confirmation_one:
      "{{count}} contact verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_contacts_confirmation_other:
      "{{count}} contacten verwijderen? Dit kan niet ongedaan worden gemaakt.",
    sender_count_one: "{{count}} afzender",
    sender_count_other: "{{count}} afzenders",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    file_count_one: "{{count}} bestand",
    file_count_other: "{{count}} bestanden",
    emails_from_senders_archived_one:
      "{{count}} e-mail van {{senders}} gearchiveerd",
    emails_from_senders_archived_other:
      "{{count}} e-mails van {{senders}} gearchiveerd",
    emails_from_senders_deleted_one:
      "{{count}} e-mail van {{senders}} verwijderd",
    emails_from_senders_deleted_other:
      "{{count}} e-mails van {{senders}} verwijderd",
    app_lock_attempts_remaining_one: "Nog {{count}} poging",
    app_lock_attempts_remaining_other: "Nog {{count}} pogingen",
    sender_count: "{{count}} afzenders",
    email_count: "{{count}} e-mails",
    file_count: "{{count}} bestanden",
    images_count_one: "{{count}} afbeelding",
    images_count_other: "{{count}} afbeeldingen",
    contact_count: "{{count}} contacten",
    tray_show: "Aster Mail tonen",
    tray_quit: "Stop",
    tray_troubleshooting: "Weergaveproblemen (leeg of zwart venster)",
    tray_compat_on:
      "Compatibiliteitsmodus gebruiken en opnieuw starten (blijft aan)",
    tray_compat_off:
      "Hardwareversnelling gebruiken en opnieuw starten (standaard)",
    tray_display_reset: "Weergavecache wissen en opnieuw starten",
    push_new_message: "Je hebt een nieuw bericht",
    new_reaction_body: "Je hebt een nieuwe reactie",
    too_many_recipients_in_field:
      "De velden Aan, Cc en Bcc kunnen elk maximaal {{max}} adressen bevatten. Verplaats een deel van de adressen naar een tweede bericht om dit bericht te verzenden.",
    too_many_recipients_in_message:
      "Eén bericht kan maximaal {{max}} adressen bevatten in Aan, Cc en Bcc samen. Splits de lijst op in kleinere berichten.",
    credit_balance_changed:
      "Je kredietsaldo is gewijzigd terwijl het afrekenen openstond. Sluit het afrekenen en begin opnieuw om het saldo van dit moment toe te passen.",
    checking_for_keys: "Sleutels zoeken",
    compose_to_selection: "Selectie mailen",
    contact_encryption_info:
      "Zodra een contact een geverifieerde openbare sleutel publiceert, versleutelt Aster automatisch de berichten die je verstuurt.",
    contact_moved_to_trash: "Contact naar de prullenmand verplaatst",
    contacts_in_trash_notice:
      "Contacten in de prullenmand worden na 30 dagen definitief verwijderd.",
    contacts_moved_to_trash: "Contacten naar de prullenmand verplaatst",
    delete_group_confirmation:
      "Als je “{{name}}” verwijdert, verdwijnt de groep. De contacten erin blijven in je adresboek staan.",
    deselect_contact: "Contact deselecteren",
    discard: "Weggooien",
    discard_new_contact_message:
      "Het contact waaraan je begon, is nog niet bewaard. Als je nu een ander contact opent, ben je het kwijt.",
    email_group: "Groep mailen",
    export_selection_csv: "Exporteren als CSV",
    export_selection: "Selectie exporteren",
    failed_to_add_to_group:
      "Het contact kon niet aan de groep worden toegevoegd.",
    failed_to_move_to_trash:
      "Het contact kon niet naar de prullenmand worden verplaatst.",
    failed_to_remove_from_group:
      "Het contact kon niet uit de groep worden verwijderd.",
    group_empty_hint:
      "Als je deze groep wilt vullen, selecteer je contacten op het tabblad Contacten en kies je Aan groep toevoegen.",
    group_modal_description:
      "Maak groepen om meerdere contacten tegelijk te mailen.",
    import_search_placeholder: "Contacten zoeken om te importeren",
    merge_contacts_hint:
      "Kies welke gegevens je bewaart. De andere contacten gaan naar de prullenmand.",
    merge_keeps_this: "Bewaard",
    no_contact_details:
      "Dit contact heeft nog geen gegevens. Kies Bewerken om ze toe te voegen.",
    no_contacts_in_trash: "De prullenmand is leeg",
    preview_contact: "Contactvoorbeeld",
    share_contact_via_email: "Aan een nieuwe e-mail toevoegen",
    share_contact_device: "Delen met een andere app",
    biometry_fingerprint: "vingerafdruk",
    biometry_face_recognition: "gezichtsherkenning",
    biometry_iris: "iris",
    biometry_generic: "biometrie",
    share_via: "Delen via",
    zip_archive: "ZIP-archief",
  },
  settings: {
    referral_load_failed: "Je uitnodigingsgegevens konden niet worden geladen.",
    sandbox_off_by_setting_notice:
      "Dit venster draait zonder sandbox omdat een omgevingsvariabele die heeft uitgeschakeld.",
    sandbox_off_notice:
      "Dit venster draait zonder sandbox. Installeer bubblewrap en start Aster Mail opnieuw om de sandbox in te schakelen.",
    bill_thanks_title: "Bedankt dat je Aster steunt",
    bill_thanks_body: "Met je steun kan een klein team Aster blijven bouwen.",
    bill_thanks_free_title: "Bedankt dat je Aster gebruikt",
    bill_thanks_free_body:
      "Een klein team bouwt Aster met zorg. Upgrade wanneer je meer opslag, aliassen of eigen domeinen nodig hebt.",
    bill_attachments: "Bijlagen",
    bill_dedicated_support: "Persoonlijke ondersteuning",
    bill_early_access: "Vroege toegang tot nieuwe functies",
    bill_encrypted_export: "Versleutelde export",
    bill_external_accounts: "Externe accounts",
    bill_key_rotation: "Sleutelrotatie",
    bill_members: "Leden",
    bill_priority_support: "Prioriteitsondersteuning",
    bill_protected_folders: "Beveiligde mappen",
    bill_receipt_tracking: "Bonnetjes bijhouden",
    bill_shared_aliases: "Gedeelde aliassen",
    bill_shared_storage: "Gedeelde opslag",
    bill_tracker_protection: "Trackerbescherming",
    bill_action_required: "Actie vereist",
    bill_add_funds: "Tegoed toevoegen",
    bill_add_funds_body:
      "Tegoed betaalt verlengingen en extra's voordat je kaart wordt belast.",
    bill_add_more_storage: "Meer opslag toevoegen",
    bill_aliases: "Aliassen",
    bill_all_good: "Alles in orde",
    bill_almost_at_limit: "Bijna aan de limiet",
    bill_almost_full: "Bijna vol",
    bill_billed_monthly: "Maandelijks gefactureerd. Altijd opzegbaar.",
    bill_billed_yearly: "{{total}} eenmaal per jaar gefactureerd",
    bill_bonus: "+{{amount}} bonus",
    bill_buy: "Kopen",
    bill_cancels_on: "Eindigt op {{date}}",
    bill_compare_plans: "Abonnementen vergelijken",
    bill_credits: "Tegoed",
    bill_current_plan: "Huidig abonnement",
    bill_custom_domains: "Eigen domeinen",
    bill_family: "Gezin",
    bill_history: "Factuurgeschiedenis",
    bill_individual: "Individueel",
    bill_limit_reached: "Limiet bereikt",
    bill_manage_plan: "Abonnement beheren",
    bill_of: "{{used}} van {{limit}}",
    bill_paid_until_crypto: "Betaald tot {{date}}",
    bill_pay_monthly: "Maandelijks betalen",
    bill_pay_with_card: "Betalen met kaart",
    bill_pay_with_crypto: "Betalen met crypto",
    bill_pay_yearly: "Jaarlijks betalen",
    bill_payment: "Betaalmethode",
    bill_payment_subtitle: "Kaarten en factuurgegevens",
    bill_plans: "Abonnementen",
    bill_recent_transactions: "Recente transacties",
    bill_recommended: "Aanbevolen",
    bill_renew_with_crypto: "Verlengen met crypto",
    bill_renews_on: "Verlengt op {{date}}",
    bill_save_percent: "Bespaar {{percent}}%",
    bill_status_active: "Actief",
    bill_status_canceled: "Opgezegd",
    bill_status_ends: "Eindigt {{date}}",
    bill_status_payment_needed: "Betaling vereist",
    bill_top_up: "Opwaarderen",
    bill_top_ups_unavailable: "Opwaarderen is op dit moment niet mogelijk.",
    bill_up_to: "Maximaal {{count}}",
    bill_update_payment: "Bijwerken",
    bill_upgrade: "Upgraden",
    bill_use_credits_renewals: "Tegoed gebruiken voor verlengingen",
    bill_use_credits_renewals_body:
      "Je saldo wordt gebruikt voordat je kaart wordt belast.",
    alias_sent_mail_label: "Verzonden e-mail",
    alias_sent_mail_desc:
      "Bekijk de berichten die je vanaf dit adres hebt verzonden.",
    account_enabled_tooltip: "Dit account synchroniseert.",
    app_password_required: "App-wachtwoord vereist",
    category_newsletters: "Nieuwsbrieven",
    category_transactions: "Aankopen",
    edit_account_tooltip: "Account bewerken",
    gmail_sync_continue: "Doorgaan",
    gmail_sync_open_google: "Accountinstellingen openen",
    gmail_sync_step_4:
      "Vul je e-mailadres in en plak het app-wachtwoord in Aster.",
    gmail_wizard_password_label: "App-wachtwoord",
    gmail_wizard_progress: "Stap {{current}} van {{total}}",
    gmail_wizard_reveal_password: "App-wachtwoord tonen",
    gmail_wizard_step_1_action: "Verificatie in twee stappen openen",
    gmail_wizard_step_4_title: "Vul je e-mailadres in",
    not_synced_tooltip: "Dit account is nog niet gesynchroniseerd.",
    remove_account_tooltip: "Account verwijderen",
    show_reply_buttons: "Antwoordknoppen tonen",
    show_reply_buttons_description:
      "Toont de knoppen Beantwoorden en Doorsturen onder elk bericht. Je kunt nog steeds antwoorden via het berichtmenu of met sneltoetsen.",
    show_inbox_footer: "Voettekst van de maillijst tonen",
    show_inbox_footer_description:
      "Toont opslaggebruik, juridische links en recente apparaatactiviteit onder je maillijst.",
    show_side_panel: "Zijpaneel tonen",
    sync_now_tooltip: "Nu synchroniseren",
    purge_locked_folder_on_delete: "Inhoud van beveiligde mappen vernietigen",
    purge_locked_folder_on_delete_description:
      "Selecteert vooraf het definitief vernietigen van de e-mails wanneer je een met een wachtwoord beveiligde map verwijdert",
    settings_view_mode: "Instellingenweergave",
    settings_view_mode_description:
      "Instellingen openen als volledige pagina of pop-upvenster",
    quick_settings: "Instellingen",
    see_all_settings: "Alle instellingen bekijken",
    quick_inbox_list: "Postvaklijst",
    quick_layout: "Lay-out",
    quick_pane_hidden: "Verborgen",
    quick_more_appearance: "Meer thema's",
    quick_preview_text: "Voorbeeldtekst",
    quick_sender_pictures: "Afzenderafbeeldingen",
    quick_inbox_categories: "Inboxcategorieën",
    quick_manage_categories: "Categorieën beheren",
    quick_categories_turned_on: "Inboxcategorieën ingeschakeld",
    quick_categories_turned_off: "Inboxcategorieën uitgeschakeld",
    sender_pictures: "Afzenderafbeeldingen",
    date_headers: "Groepskoppen",
    date_headers_description:
      "Groepeert e-mails onder kopjes zoals Vandaag en Vorige week of, bij sorteren op afzender, onder elke afzender. Elke groep kan via het kopje worden ingeklapt.",
    sender_pictures_description:
      "Toont de foto of initialen van de afzender naast elk bericht in je Postvak IN.",
    sender_logos: "Bedrijfslogo's",
    sender_logos_description:
      "Toon logo's van bedrijven die je mailen. Aster Mail haalt elk logo op via de eigen server met het domein van de afzender.",
    fam_welcome_step1_title: "Welkom bij je familieabonnement",
    fam_welcome_step1_desc:
      "Iedereen in je familie krijgt een eigen, privé en versleutelde inbox, gescheiden van de jouwe.",
    fam_welcome_step1_point1: "Elk lid krijgt een eigen @{{domain}}-adres",
    fam_welcome_step1_point2: "Leden kunnen elkaars e-mail niet zien",
    fam_welcome_step1_point3: "Post-kwantumversleuteling tussen Aster-accounts",
    fam_welcome_step2_title: "Eén opslagpool, jij bepaalt",
    fam_welcome_step2_desc:
      "Je abonnement bevat een gedeelde opslagpool. Bepaal hoeveel elk lid krijgt en pas het op elk moment aan.",
    fam_welcome_step2_point1:
      "Wijs opslag toe aan elk lid wanneer je het uitnodigt",
    fam_welcome_step2_point2:
      "Verschuif opslag tussen leden met een schuifregelaar",
    fam_welcome_step2_point3:
      "Leden zien alleen hun eigen gebruik - verder niets",
    fam_welcome_step3_title: "Veiligheid voor de hele familie",
    fam_welcome_step3_desc:
      "Stel beleid in dat voor elk lid geldt: verplicht 2FA, beperk sessies en beheer toegang.",
    fam_welcome_step3_point1:
      "Verplicht tweefactorauthenticatie voor alle leden",
    fam_welcome_step3_point2:
      "Stel sessietime-outs en apparaatlimieten in voor iedereen",
    fam_welcome_step3_point3:
      "Bekijk activiteitslogboeken en naleving in één oogopslag",
    fam_welcome_summary: "{{count}} leden, {{storage}}",
    fam_welcome_setup: "Familie instellen",
    fam_welcome_step_aria: "Stap {{number}}: {{title}}",
    smtp_tokens: "SMTP, IMAP, POP3 & JMAP",
    smtp_tokens_description:
      "Verbind elke e-mailclient of app. Gebruik de Aster Bridge-app hierboven voor volledige toegang via IMAP, POP3, SMTP en JMAP (je e-mail wordt op je apparaat ontsleuteld), of maak hieronder alleen-verzenden SMTP-inloggegevens aan voor apps en scripts die alleen hoeven te verzenden vanaf je geverifieerde adressen op eigen domeinen.",
    smtp_tokens_popover_description:
      "Een SMTP-token is een alleen-verzenden wachtwoord dat is gekoppeld aan een van je geverifieerde adressen op een eigen domein. Gebruik het om e-mail te verzenden vanuit geautomatiseerde systemen, scripts of diensten van derden via standaard-SMTP.",
    smtp_tokens_empty: "Nog geen SMTP-tokens.",
    smtp_tokens_upgrade_title: "Verzenden vanuit je eigen apps",
    smtp_tokens_upgrade_description:
      "Genereer alleen-verzenden SMTP-inloggegevens voor je geverifieerde eigen domeinen. Beschikbaar vanaf Star.",
    smtp_tokens_upgrade_cta: "Upgraden naar Star",
    smtp_tokens_no_domain_title: "Voeg eerst een geverifieerd eigen domein toe",
    smtp_tokens_no_domain_description:
      "SMTP-tokens kunnen alleen worden gekoppeld aan een geverifieerd adres op een eigen domein. Voeg een eigen domein toe en verifieer het om te beginnen.",
    smtp_tokens_add_domain_cta: "Een eigen domein toevoegen",
    smtp_token_generate: "Token genereren",
    smtp_token_create_title: "SMTP-token genereren",
    smtp_token_create_description:
      "Geef deze token een naam en kies het geverifieerde adres waarvandaan deze e-mail mag verzenden.",
    smtp_token_name_label: "Naam",
    smtp_token_name_placeholder: "bijv. Nieuwsbriefverzender",
    smtp_token_address_label: "Verzenden vanaf",
    smtp_token_address_hint:
      "E-mail die met deze token wordt verzonden, lijkt afkomstig van dit adres.",
    smtp_token_create_failed:
      "De token kon niet worden aangemaakt. Probeer het opnieuw.",
    smtp_token_error_forbidden:
      "Er kon geen token voor dit adres worden gemaakt. Controleer of je abonnement SMTP-tokens bevat, of je je tokenlimiet nog niet hebt bereikt, of het adres is ingeschakeld en of het domein is geverifieerd.",
    smtp_token_error_plan_required:
      "SMTP-tokens vereisen een betaald abonnement. Upgrade je abonnement om een token te maken.",
    smtp_token_error_limit_reached:
      "Je hebt je tokenlimiet bereikt. Trek een token in dat je niet meer gebruikt om een nieuw token te maken.",
    smtp_token_error_unavailable:
      "SMTP-tokens zijn niet beschikbaar voor dit account. Neem contact op met support als je hulp nodig hebt.",
    smtp_token_error_address_disabled:
      "Dit adres is uitgeschakeld. Schakel het adres eerst in om er een token voor te maken.",
    smtp_token_error_address_unverified:
      "Dit adres kan niet worden gebruikt voor SMTP-tokens. Controleer of het bij een actief en geverifieerd eigen domein hoort.",
    smtp_token_error_conflict:
      "Er bestaat al een actieve token voor dit adres. Trek deze eerst in om een nieuwe te genereren.",
    smtp_token_ready_title: "Token aangemaakt",
    smtp_token_ready_description:
      "Kopieer deze instellingen nu naar je mailclient of app. Het wachtwoord wordt slechts eenmaal getoond en kan niet opnieuw worden opgehaald.",
    smtp_token_host: "Host",
    smtp_token_port: "Poort",
    smtp_token_security: "Beveiliging",
    smtp_token_username: "Gebruikersnaam",
    smtp_token_password: "Wachtwoord",
    smtp_token_copy_all: "Alles kopiëren",
    smtp_token_last_used: "Laatst gebruikt",
    smtp_token_never_used: "Nooit",
    smtp_token_details_title: "Configuratiegegevens",
    smtp_token_details_description:
      "Gebruik deze instellingen om je e-mailprogramma of app te verbinden.",
    smtp_token_password_hidden: "Verborgen",
    smtp_token_password_hidden_note:
      "Het wachtwoord verschijnt maar één keer, wanneer je het token genereert, en kan niet opnieuw worden getoond. Als je het niet meer hebt, trek je dit token in en genereer je een nieuw token.",
    smtp_token_rename_title: "Token hernoemen",
    smtp_token_rename_description:
      "Hernoemen verandert het wachtwoord en de instellingen in je apps niet.",
    smtp_token_renamed_toast: "Token hernoemd",
    smtp_token_rename_failed:
      "Het token kan niet worden hernoemd. Probeer het opnieuw.",
    smtp_token_rename_unavailable:
      "Hernoemen is nog niet beschikbaar. Probeer het later opnieuw.",
    smtp_token_rename_invalid: "Voer een naam in van maximaal 64 tekens.",
    smtp_token_revoke_title: "Token intrekken?",
    smtp_token_revoke_message:
      "Hiermee wordt {{ name }} permanent ingetrokken. Elke app die deze gebruikt, kan dan geen e-mail meer verzenden.",
    smtp_token_revoked_toast: "SMTP-token ingetrokken",
    smtp_token_revoke_failed_toast:
      "SMTP-token kon niet worden ingetrokken. Probeer het opnieuw.",
    smtp_token_not_e2e_title:
      "Berichten die met SMTP-tokens worden verzonden, zijn niet end-to-end versleuteld",
    smtp_token_not_e2e_body:
      "E-mail die via een SMTP-token wordt verzonden, wordt onderweg beschermd met TLS en op onze servers opgeslagen met zero-access-versleuteling, maar is niet end-to-end versleuteld. Aster kan geen end-to-end-versleuteling toepassen op e-mail die buiten de Aster-apps ontstaat. Gebruik SMTP-tokens alleen voor geautomatiseerde of transactionele e-mail waarbij end-to-end-versleuteling niet vereist is.",
    fam_org_sec_member_notice:
      "Deze beveiligingsregels worden ingesteld door de planeigenaar en zijn van toepassing op je account.",
    fam_org_sec_saved: "Beveiligingsinstellingen bijgewerkt",
    fam_org_sec_unsaved: "Je hebt niet-opgeslagen wijzigingen",
    fam_org_sec_discard: "Verwerpen",
    fam_org_sec_apply: "Wijzigingen toepassen",
    fam_org_sec_confirm_title: "Beveiligingsinstellingen toepassen?",
    fam_org_sec_confirm_desc:
      "Deze wijzigingen worden onmiddellijk op alle leden toegepast.",
    fam_org_sec_confirm_on: "Aan",
    fam_org_sec_confirm_off: "Uit",
    fam_org_sec_confirm_cancel: "Annuleren",
    fam_org_sec_confirm_apply: "Toepassen",
    fam_org_event_group_member_added: "Groepslid toegevoegd",
    fam_org_event_group_member_removed: "Groepslid verwijderd",
    fam_org_captcha_required:
      "Voltooi de captcha om een uitnodiging te versturen.",
    fam_org_left_title: "Je hebt het gezinsabonnement verlaten",
    fam_org_left_desc:
      "Je account blijft actief. Je kunt op elk moment opnieuw deelnemen met een nieuwe uitnodiging.",
    fam_org_invite_summary:
      "Dit lid krijgt {{member}}. Er blijft {{free}} van je {{pool}} gezinspool over voor de rest.",
    fam_org_invite_summary_over:
      "{{member}} is meer dan je gezinspool aankan. Er is slechts {{avail}} beschikbaar, dus kies een kleinere hoeveelheid.",
    fam_org_action_failed: "Er is iets misgegaan. Probeer het opnieuw.",
    fam_org_invite_exists:
      "Er is al een openstaande uitnodiging voor dit e-mailadres.",
    plan_desc_ghost_aliases:
      "Verstuur vanaf een willekeurig adres dat je identiteit verbergt",
    plan_desc_advanced_aliases:
      "Avatars, afzenders vastzetten en regels per alias",
    plan_desc_catch_all:
      "Ontvang mail die naar elk adres op je domein wordt gestuurd",
    plan_desc_apps: "Koppel elke mail-app via Aster Bridge",
    plan_desc_vanguard: "Extra bescherming tegen phishing en trackers",
    plan_desc_smart_folders:
      "Mappen die zichzelf vullen op basis van je regels",
    plan_desc_folder_lock: "Vergrendel privémappen met een tweede wachtwoord",
    plan_desc_external_accounts: "Lees je andere mailboxen binnen Aster",
    plan_desc_alias_directory:
      "Nieuwe aliassen ontstaan zodra er mail binnenkomt",
    plan_desc_multi_accounts: "Blijf tegelijk op meerdere accounts ingelogd",
    plan_desc_instant_alias_delete:
      "Verwijder aliassen zonder de wachttijd van 30 dagen",
    plan_desc_encrypted_exports: "Download je mail als een versleuteld archief",
    plan_desc_support_dedicated:
      "Livechat met een contactpersoon die je account kent",
    plan_desc_early_access: "Probeer nieuwe functies eerder dan anderen",
    plan_feat_storage_50: "50 GB versleutelde opslag",
    plan_feat_storage_500: "500 GB versleutelde opslag",
    plan_feat_storage_5tb: "5 TB versleutelde opslag",
    plan_feat_aliases_15: "15 e-mailaliassen",
    plan_feat_aliases_unlimited: "Onbeperkt e-mailaliassen",
    plan_feat_domains_5: "5 eigen domeinen",
    plan_feat_domains_30: "30 eigen domeinen",
    plan_feat_domains_unlimited: "Onbeperkt eigen domeinen",
    plan_feat_attachments_50: "Bijlagen tot 50 MB",
    plan_feat_attachments_100: "Bijlagen tot 100 MB",
    plan_feat_attachments_250: "Bijlagen tot 250 MB",
    plan_feat_mail_rules_unlimited: "Onbeperkt e-mailregels",
    plan_feat_e2ee: "End-to-end-versleuteling",
    plan_feat_zero_knowledge: "Zero-access-architectuur",
    plan_feat_tracker: "Tracker- en remote-afbeeldingsblokkering",
    plan_feat_advanced_aliases: "Geavanceerde aliassen",
    plan_feat_catch_all: "Catch-all e-mailadres",
    plan_feat_auto_forward: "Automatisch doorsturen en vakantieantwoord",
    plan_feat_priority_support: "Prioriteitsondersteuning",
    plan_feat_imap_smtp: "Gebruik je favoriete mailapp (via Aster Bridge)",
    plan_feat_folder_lock: "Mapvergrendeling",
    plan_feat_smart_folders: "Slimme mappen",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Leesbevestigingen",
    fam_org_invite_pool_title: "Gedeelde gezinsopslag",
    fam_org_invite_alloc: "Toegewezen",
    fam_org_invite_this_member: "Dit lid",
    fam_org_invite_available: "Beschikbaar",
    fam_org_invite_over: "Boven de poollimiet",
    app_lock_attempts_remaining: "Nog {{count}} pogingen",
    app_lock_choose_mode: "Kies vergrendelingstype",
    app_lock_mode_numeric: "Numerieke pincode",
    app_lock_mode_numeric_desc: "Gebruik een cijfercode",
    app_lock_mode_text: "Tekstwachtwoordzin",
    app_lock_mode_text_desc: "Gebruik een aangepaste wachtwoordzin",
    app_lock_set_passphrase: "Wachtwoordzin instellen",
    app_lock_confirm_passphrase: "Wachtwoordzin bevestigen",
    app_lock_text_placeholder: "Voer wachtwoordzin in",
    app_lock_passphrase_mismatch:
      "Wachtwoordzinnen komen niet overeen. Probeer het opnieuw.",
    app_lock_passphrase_too_short:
      "Wachtwoordzin moet minstens 4 tekens bevatten",
    duress_pin: "Noodpincode",
    duress_pin_description:
      "Een verborgen pincode die lokale gegevens wist in plaats van te ontgrendelen",
    duress_pin_setup: "Instellen",
    duress_pin_change: "Noodpincode wijzigen",
    duress_pin_remove: "Verwijderen",
    duress_pin_verify_identity: "Bevestig je identiteit",
    duress_pin_verify_identity_desc:
      "Voer je accountwachtwoord in om een noodpincode in te stellen.",
    duress_pin_verify_identity_totp_desc:
      "Voer je accountwachtwoord en tweefactorcode in.",
    duress_pin_password_label: "Accountwachtwoord",
    duress_pin_totp_label: "Tweefactorcode",
    duress_pin_set: "Noodpincode instellen",
    duress_pin_confirm: "Bevestig de noodpincode",
    duress_pin_enabled_toast: "Noodpincode ingesteld",
    duress_pin_disabled_toast: "Noodpincode verwijderd",
    duress_pin_cleared_length_change:
      "Je noodpincode is verwijderd omdat de vergrendelingsindeling is gewijzigd. Stel hem opnieuw in.",
    duress_pin_changed_toast: "Noodpincode bijgewerkt",
    duress_pin_matches_regular:
      "De noodpincode mag niet gelijk zijn aan je gewone pincode",
    duress_pin_enter_to_remove: "Voer je noodpincode in om deze te verwijderen",
    duress_pin_invalid_credentials: "Wachtwoord of verificatiecode klopt niet",
    duress_pin_how_it_works: "Hoe je noodpincode werkt",
    duress_pin_how_it_works_body:
      "Als je deze pincode op het vergrendelscherm invoert, wist Aster Mail meteen alle lokaal opgeslagen gegevens van dit apparaat en word je afgemeld. Je account wordt niet verwijderd. Je versleutelde e-mail en gegevens blijven op de servers van Aster, en je kunt ze herstellen door je opnieuw aan te melden.",
    duress_pin_confirm_setup: "Noodpincode instellen",
    inbox_categories: "Inboxcategorieën",
    inbox_categories_short: "Sorteer je inbox in tabbladen",
    inbox_categories_description:
      "Sorteert je inbox in tabbladen zoals Aanbiedingen, Sociaal en Meldingen. Het sorteren gebeurt privé op je apparaat - categorieën worden nooit naar de server gestuurd.",
    categories_title: "Categorieën",
    categories_description:
      "Kies welke categorietabbladen in je inbox verschijnen en maak je eigen categorieën. Alle sortering gebeurt lokaal op je apparaat.",
    category_forums: "Discussies",
    category_finance: "Financiën",
    category_travel: "Reizen",
    category_shopping: "Winkelen",
    category_info_primary:
      "Alles wat niet bij een andere categorie past. Altijd actief.",
    category_info_promotions: "Marketingmails, aanbiedingen en deals.",
    category_info_social: "Meldingen van sociale netwerken en communities.",
    category_info_updates: "Bonnetjes, bevestigingen en servicemeldingen.",
    category_info_forums:
      "Berichten van mailinglijsten, forums en discussiegroepen.",
    category_info_finance:
      "Afschriften, facturen en meldingen van banken en financiële diensten.",
    category_info_travel:
      "Boekingen, reisschema's en bevestigingen van luchtvaartmaatschappijen, hotels en ritservices.",
    category_info_shopping:
      "Bestelbevestigingen, verzendupdates en bezorgmeldingen.",
    category_info_custom:
      "E-mails die overeenkomen met je eigen regels voor deze categorie.",
    muted_categories: "Gedempte categorieën",
    muted_categories_description:
      "Schakel een categorie in om de meldingen ervan te dempen. Gedempte categorieën ontvangen nog steeds e-mail en verschijnen in je inbox.",
    muted_categories_empty:
      "Schakel inboxcategorieën in om te kiezen welke je dempt.",
    learn_from_moves: "Leren van je verplaatsingen",
    learn_from_moves_description:
      "Als je een e-mail naar een categorie verplaatst, kun je kiezen of toekomstige e-mail van die afzender daar ook heen gaat. Je keuzes blijven versleuteld en worden nooit met ons gedeeld.",
    forget_learned_senders: "Geleerde afzenders vergeten ({{count}})",
    forget_learned_senders_one: "Geleerde afzenders vergeten ({{count}})",
    forget_learned_senders_title: "Geleerde afzenders vergeten?",
    forget_learned_senders_description:
      "E-mail van deze afzenders wordt weer automatisch gesorteerd. E-mail die je zelf hebt verplaatst, blijft waar je hem neerzette.",
    forget_learned_senders_confirm: "Vergeten",
    custom_categories_title: "Aangepaste categorieën",
    custom_categories_tutorial:
      "Maak je eigen categorie. Match e-mails op afzenderdomein of een trefwoord in het onderwerp.",
    custom_category_locked_badge: "Vergrendeld",
    add_category: "Categorie toevoegen",
    no_custom_categories: "Nog geen aangepaste categorieën.",
    category_name_required: "Voer een naam in voor deze categorie.",
    category_rule_required:
      "Voeg minstens één domein of trefwoord toe om op te matchen.",
    template_name_required: "Voer een naam in voor dit sjabloon.",
    template_content_required: "Voeg inhoud toe aan dit sjabloon.",
    category_domains_invalid:
      "Ongeldige domeinen: {{list}}. Gebruik een echt domein zoals example.com.",
    category_keywords_invalid:
      "Ongeldige trefwoorden: {{list}}. Gebruik alleen gewone woorden.",
    category_expand: "Uitklappen",
    category_collapse: "Inklappen",
    delete_category_title: "Categorie verwijderen?",
    delete_category_description:
      "Hiermee wordt “{{name}}” definitief verwijderd. Je kunt dit niet ongedaan maken.",
    custom_categories_locked: "Sorteer mail in categorieën die je zelf maakt.",
    custom_categories_limit_reached:
      "Je hebt de limiet voor aangepaste categorieën van je abonnement bereikt. Upgrade voor meer.",
    edit_custom_category: "Categorie bewerken",
    new_custom_category: "Nieuwe categorie",
    category_name: "Naam",
    category_name_placeholder: "bijv. Nieuwsbrieven",
    category_icon: "Pictogram",
    category_color: "Kleur",
    category_color_accent: "Accent",
    category_color_blue: "Blauw",
    category_color_green: "Groen",
    category_color_amber: "Amber",
    category_color_violet: "Violet",
    category_color_teal: "Turkoois",
    category_color_cyan: "Cyaan",
    category_color_rose: "Roze",
    category_color_pink: "Roze",
    category_color_slate: "Leisteen",
    category_match_domains: "Match afzenderdomeinen",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Kommagescheiden lijst van afzenderdomeinen. E-mails van deze domeinen gaan naar deze categorie.",
    category_match_keywords: "Match onderwerp-trefwoorden",
    category_match_keywords_placeholder: "nieuwsbrief, samenvatting",
    category_match_keywords_help:
      "Kommagescheiden woorden. Als er één in de onderwerpregel voorkomt, gaat de e-mail naar deze categorie.",
    category_tutorial_text:
      "Tip: een aangepaste categorie matcht als het afzenderdomein of het onderwerp een van je trefwoorden bevat. Aangepaste categorieën worden gecontroleerd vóór ingebouwde categorieën en krijgen dus altijd voorrang.",
    html_content_section_title: "HTML-inhoud",
    html_rendering_mode_label: "HTML-weergave blokkeren",
    html_rendering_mode_description:
      "Toon inkomende e-mails als platte tekst om tracking, layoutvervalsing en visuele phishing te voorkomen",
    prefer_plain_text_label: "Voorkeur voor platte tekst",
    prefer_plain_text_description:
      "Als de afzender een versie in platte tekst meestuurt, wordt die geopend in plaats van de HTML-versie. E-mails zonder die versie worden normaal weergegeven.",
    plain_text_compose_label: "Opstellen in platte tekst",
    plain_text_compose_description:
      "Nieuwe berichten, antwoorden en doorgestuurde berichten beginnen in platte tekst. Je kunt elk bericht nog via de werkbalk omzetten.",
    family_plan_title: "Gezinsabonnement",
    family_plan_subtitle: "Beheer je gezinsleden en opslag",
    family_members: "Leden",
    family_storage_pool: "Opslagpool",
    family_storage_allocated: "{{used}} van {{total}} toegewezen",
    family_invite_member: "Lid uitnodigen",
    family_invite_link: "Uitnodigingslink kopiëren",
    family_invite_by_email: "Uitnodigen per e-mail",
    family_invite_email_placeholder: "lid@voorbeeld.com",
    family_invite_storage: "Opslag voor dit lid",
    family_invite_send: "Uitnodiging versturen",
    family_invite_copy_link: "Link kopiëren",
    family_invite_sent: "Uitnodiging verzonden",
    family_invite_link_copied: "Uitnodigingslink gekopieerd",
    family_invite_expires: "Verloopt op {{date}}",
    family_invite_pending: "In afwachting",
    family_invite_revoke: "Intrekken",
    family_invitations_heading: "Uitnodigingen voor een gezinsabonnement",
    family_invitation_message:
      "{{ name }} heeft je uitgenodigd voor het {{ plan }}-abonnement",
    family_invitation_accept: "Accepteren",
    family_invitation_decline: "Weigeren",
    family_invitation_join: "Deelnemen",
    family_invitation_joined: "Je neemt nu deel aan het {{ plan }}-abonnement",
    family_invitation_declined: "Uitnodiging geweigerd",
    family_invitation_changed:
      "Deze uitnodiging is gewijzigd. Bekijk de uitnodiging en probeer het opnieuw.",
    family_invitation_retry:
      "We kunnen Aster niet bereiken. Controleer je verbinding en probeer het opnieuw.",
    family_invitation_gone:
      "Deze uitnodiging is verlopen, ingetrokken of al gebruikt. Vraag de eigenaar van het abonnement om een nieuwe.",
    family_invitation_full:
      "Er is geen plaats meer in dit abonnement. Vraag {{ name }} om ruimte te maken en probeer het opnieuw.",
    family_invitation_unavailable:
      "Je kunt nu niet deelnemen aan dit abonnement. Vraag {{ name }} om meer informatie.",
    family_invitation_other_family:
      "Je zit al in een gezinsabonnement van {{ name }}. Verlaat eerst dat abonnement om deze uitnodiging te accepteren.",
    family_invitation_own_family:
      "Je hebt al een eigen gezinsabonnement. Draag je abonnement eerst over of zeg het op om deze uitnodiging te accepteren.",
    family_invitation_not_eligible:
      "Een gedeelde mailbox kan niet deelnemen aan een gezinsabonnement. Gebruik je persoonlijke account om deze uitnodiging te accepteren.",
    family_invitation_other_account_title:
      "Deze uitnodiging is voor een ander account",
    family_invitation_other_account:
      "Je bent ingelogd als {{ email }}. Schakel over naar het uitgenodigde account om deel te nemen.",
    family_invitation_switch: "Overschakelen naar {{ email }}",
    family_invitation_use_another: "Een ander account gebruiken",
    family_invitation_already_member: "Je zit al in dit gezinsabonnement",
    family_invitation_signed_out:
      "Log in of maak een account aan om deel te nemen. Je wordt aan het abonnement toegevoegd zodra je bent ingelogd.",
    family_invitation_confirm_title: "Deelnemen aan het {{ plan }}-abonnement?",
    family_invitation_ends_card:
      "Je {{ plan }}-abonnement eindigt zodra je deelneemt en wordt niet meer in rekening gebracht. De resterende tijd wordt niet terugbetaald.",
    family_invitation_ends_app_store:
      "Je {{ plan }}-abonnement eindigt zodra je deelneemt. Je App Store-abonnement wordt niet opgezegd. Zeg het op in de App Store om verdere kosten te voorkomen.",
    family_invitation_ends_google_play:
      "Je {{ plan }}-abonnement eindigt zodra je deelneemt. Je Google Play-abonnement wordt niet opgezegd. Zeg het op in Google Play om verdere kosten te voorkomen.",
    family_invitation_ends_prepaid:
      "Je {{ plan }}-abonnement eindigt zodra je deelneemt. De resterende vooruitbetaalde tijd vervalt en wordt niet terugbetaald.",
    family_invitation_ends_lifetime:
      "Je levenslange {{ plan }}-abonnement eindigt zodra je deelneemt en wordt niet terugbetaald.",
    family_invitation_shares_address:
      "{{ name }} ziet dan je hoofdadres, {{ email }}.",
    family_invitation_open_link:
      "Deze link werkt één keer. Als je deelneemt, wordt de link gebruikt voor {{ email }}.",
    family_invitation_two_factor:
      "Dit gezin vereist tweestapsverificatie. Als die bij jou uitstaat, zet je die aan nadat je deelneemt.",
    family_invitation_info_title: "Wat deelnemen betekent",
    family_invitation_info_features:
      "Je krijgt de functies van het abonnement in je eigen account, en de eigenaar van het abonnement betaalt ervoor.",
    family_invitation_info_visible:
      "De eigenaar van het abonnement ziet je hoofdadres, wanneer je bent gaan deelnemen, hoeveel opslag je gebruikt en of tweefactorauthenticatie aanstaat. Andere leden zien hetzelfde, behalve tweefactorauthenticatie.",
    family_invitation_info_private:
      "De eigenaar van het abonnement kan je e-mail niet lezen en je wachtwoord niet zien.",
    family_invitation_info_rules:
      "De eigenaar van het abonnement kan beveiligingsregels instellen en kiezen hoelang spam en prullenbak worden bewaard.",
    family_invitation_info_paid_plan:
      "Als je al voor een abonnement betaalt, eindigt dat zodra je deelneemt, en de resterende tijd wordt niet terugbetaald. Als je je via de App Store of Google Play hebt geabonneerd, zeg het abonnement dan ook daar op, want deelnemen zegt het niet op.",
    family_invitation_storage: "Inclusief {{ size }} opslag voor jou",
    family_invitation_storage_shared: "Inclusief gedeelde opslag",
    family_invite_self:
      "Je kunt jezelf niet uitnodigen. Voer het adres van iemand anders in.",
    family_invite_member_exists: "Deze persoon zit al in je gezinsabonnement.",
    family_join_benefits_heading: "Wat je krijgt",
    family_join_benefit_private_inbox: "Je eigen privé, versleutelde inbox",
    family_join_benefit_separate: "Gescheiden van andere gezinsleden",
    family_join_benefit_e2e: "End-to-end versleutelde e-mail",
    family_join_benefit_no_tracking: "Geen advertenties, geen tracking",
    family_join_signed_in_as: "Aangemeld als {{ email }}",
    family_member_owner: "Eigenaar",
    family_member_member: "Lid",
    family_member_grace: "Respijtperiode",
    family_member_storage: "{{used}} van {{limit}} gebruikt",
    family_remove_member: "Lid verwijderen",
    family_remove_confirm_title: "{{name}} verwijderen?",
    family_remove_confirm_body:
      "{{name}} heeft 30 dagen toegang voordat het abonnement terugvalt naar Gratis. Hun e-mail en gegevens blijven bij hen.",
    family_remove_confirm_action: "Lid verwijderen",
    family_transfer_admin: "Beheerder overdragen",
    family_transfer_confirm_title: "Beheerder overdragen aan {{name}}?",
    family_transfer_confirm_body:
      "{{name}} wordt de groepseigenaar en beheert de facturering. Jij wordt een gewoon lid.",
    family_transfer_confirm_action: "Beheerder overdragen",
    family_leave: "Gezinsabonnement verlaten",
    family_leave_confirm_title: "Gezinsabonnement verlaten?",
    family_leave_confirm_body:
      "Je hebt 30 dagen toegang voordat je abonnement terugvalt naar Gratis. Je e-mail en gegevens blijven bij jou.",
    family_leave_confirm_action: "Verlaten",
    family_join_title: "Word lid van een gezinsabonnement op Aster Mail",
    family_join_create_account: "Account aanmaken en lid worden",
    family_join_login: "Aanmelden en lid worden",
    invite_title_named: "{{ name }} heeft je uitgenodigd voor Aster Mail",
    invite_title_generic: "Je bent uitgenodigd voor Aster Mail",
    invite_subtitle:
      "Aster Mail is zero-access, end-to-end versleutelde e-mail. We slaan je e-mail versleuteld op met sleutels die alleen jij hebt.",
    invite_discount_line:
      "Meld je nu aan en krijg {{ percent }}% korting op je eerste abonnement.",
    invite_benefits_heading: "Dit krijg je",
    invite_benefit_zero_access: "Zero-access, end-to-end versleutelde e-mail",
    invite_benefit_no_ads: "Geen advertenties, geen tracking",
    invite_benefit_open_source: "Open source, iedereen kan de code bekijken",
    invite_cta_create_account: "Claim mijn {{ percent }}% korting",
    invite_cta_sign_in: "Heb je al een account? Inloggen",
    invite_not_found_title: "Deze uitnodigingslink is niet beschikbaar",
    invite_not_found_body:
      "Mogelijk is de link verlopen of onjuist. Je kunt nog steeds een gratis Aster Mail-account aanmaken.",
    invite_not_found_cta_register: "Maak je account aan",
    invite_not_found_cta_sign_in: "Inloggen",
    family_join_invalid_title: "Deze uitnodiging is niet beschikbaar",
    family_join_terms_prefix: "Door lid te worden ga je akkoord met onze",
    family_join_terms_link: "Servicevoorwaarden",
    family_join_terms_and: "en",
    family_join_privacy_link: "Privacybeleid",
    family_plan_grace:
      "Dit abonnement bevindt zich in een respijtperiode en eindigt op {{date}}.",
    family_storage_edit: "Opslag bewerken",
    family_storage_save: "Opslaan",
    family_seats_used: "{{used}} van {{max}} plaatsen gebruikt",
    plan_type_individual: "Individueel",
    plan_type_family: "Gezin",
    family_duo_tagline: "2 leden - koppels en partners",
    family_plan_tagline: "Tot 6 leden",
    family_shared_aliases: "Gedeelde gezinsaliassen",
    family_feat_members_2: "2 leden, aparte accounts",
    family_feat_members_6: "Tot 6 leden, aparte accounts",
    family_feat_everything_nova: "Alles uit Nova, voor elk lid",
    family_feat_everything_supernova: "Alles uit Supernova, voor elk lid",
    family_feat_pool_1tb: "1 TB gedeelde opslag, privé toegewezen per lid",
    family_feat_pool_3tb: "3 TB gedeelde opslag, privé toegewezen per lid",
    family_feat_invite: "Uitnodigen via link of e-mail",
    family_feat_domain_sharing: "Domeinen delen tussen leden",
    family_feat_security_policies: "Beveiligingsbeleid (2FA verplicht)",
    family_feat_admin_transfer: "Overdracht van de beheerdersrol",
    family_feat_org_groups: "Groepen en distributielijsten",
    family_feat_activity_log: "Activiteitenlogboek en audittrail",
    family_feat_org_filters: "E-mailfilters voor de hele organisatie",
    family_feat_retention: "Beleid voor gegevensbewaring",
    family_feat_storage_controls: "Opslagbeheer per lid",
    family_admin_controls: "Beheerderscontrole over opslag per lid",
    family_tab_overview: "Overzicht",
    family_tab_members: "Leden",
    family_tab_groups: "Groepen",
    family_tab_activity: "Activiteit",
    family_tab_filters: "Filters",
    family_tab_domains: "Domeinen",
    family_tab_security: "Beveiliging",
    family_tab_retention: "Bewaring",
    family_groups_empty: "Nog geen groepen.",
    family_groups_create: "Aanmaken",
    family_groups_name_placeholder: "Groepsnaam",
    family_groups_email_prefix_placeholder: "E-mailvoorvoegsel (optioneel)",
    family_groups_no_members: "Nog geen leden.",
    family_groups_add_member: "Lid toevoegen",
    family_groups_created: "Groep aangemaakt",
    family_groups_deleted: "Groep verwijderd",
    family_groups_member_added: "Lid toegevoegd",
    family_groups_member_removed: "Lid verwijderd",
    family_groups_load_failed:
      "Groepen konden niet worden geladen. Probeer het opnieuw.",
    family_groups_create_failed:
      "De groep kon niet worden aangemaakt. Probeer het opnieuw.",
    family_groups_delete_failed:
      "De groep kon niet worden verwijderd. Probeer het opnieuw.",
    family_activity_events: "{{count}} gebeurtenissen",
    family_activity_events_plural: "{{count}} gebeurtenissen",
    family_activity_all_events: "Alle gebeurtenissen",
    family_activity_empty: "Nog geen activiteit.",
    family_activity_load_more: "Meer laden",
    family_activity_load_failed:
      "Activiteit kon niet worden geladen. Probeer het opnieuw.",
    family_filters_subtitle:
      "Filters gelden voor de inboxen van alle gezinsleden.",
    family_filters_new: "Nieuw filter",
    family_filters_name_placeholder: "Filternaam",
    family_filters_value_placeholder: "Waarde (domein, e-mail, trefwoord)",
    family_filters_field_from: "Afzender (van)",
    family_filters_field_to: "Ontvanger (aan)",
    family_filters_field_domain: "Domein",
    family_filters_field_subject: "Onderwerp",
    family_filters_action_trash: "Naar prullenbak verplaatsen",
    family_filters_action_block: "Blokkeren",
    family_filters_action_archive: "Archiveren",
    family_filters_action_mark_read: "Markeren als gelezen",
    family_filters_create: "Filter aanmaken",
    family_filters_empty: "Nog geen organisatiefilters.",
    family_filters_created: "Filter aangemaakt",
    family_filters_deleted: "Filter verwijderd",
    family_filters_load_failed:
      "Filters konden niet worden geladen. Probeer het opnieuw.",
    family_filters_create_failed:
      "Het filter kon niet worden aangemaakt. Probeer het opnieuw.",
    family_domains_subtitle:
      "Deel aangepaste domeinen zodat gezinsleden er aliassen op kunnen aanmaken.",
    family_domains_empty:
      "Geen aangepaste domeinen gevonden. Leden kunnen domeinen toevoegen in de instellingen voor Aliassen en domeinen.",
    family_domains_share: "Delen",
    family_domains_shared: "Domein gedeeld",
    family_domains_share_failed:
      "Het domein kon niet worden gedeeld. Probeer het opnieuw.",
    family_domains_load_failed:
      "Domeinen konden niet worden geladen. Probeer het opnieuw.",
    family_domains_select_member: "Lid selecteren...",
    family_security_require_2fa: "Tweefactorauthenticatie vereisen",
    family_security_require_2fa_hint:
      "Alle leden moeten 2FA inschakelen om toegang te krijgen tot hun account",
    family_security_allow_imap: "IMAP/SMTP-toegang toestaan",
    family_security_allow_imap_hint:
      "Leden kunnen externe e-mailclients verbinden via Aster Bridge",
    family_security_block_forwarding: "Externe doorsturen blokkeren",
    family_security_block_forwarding_hint:
      "Voorkom dat leden e-mail automatisch buiten het gezin doorsturen",
    family_security_grace_label: "Respijtperiode voor nieuwe leden",
    family_security_grace_hint:
      "Aantal dagen voordat 2FA wordt afgedwongen na deelname",
    family_security_max_sessions: "Maximaal aantal actieve sessies per lid",
    family_security_max_sessions_hint:
      "Beperk gelijktijdige aanmeldingen op apparaten. Laat leeg voor geen limiet.",
    family_security_session_timeout: "Automatisch afmelden na",
    family_security_session_timeout_hint:
      "Leden afmelden na N uur inactiviteit.",
    family_security_save: "Beveiligingsbeleid opslaan",
    family_security_saved: "Beveiligingsbeleid opgeslagen",
    family_security_save_failed:
      "Het beveiligingsbeleid kon niet worden opgeslagen. Probeer het opnieuw.",
    family_security_load_failed:
      "Beveiligingsinstellingen konden niet worden geladen. Probeer het opnieuw.",
    family_security_compliance: "Naleving door leden",
    family_security_warning_2fa:
      "{{count}} leden hebben tweefactorauthenticatie niet ingeschakeld",
    family_security_warning_2fa_plural:
      "{{count}} leden hebben 2FA niet ingeschakeld",
    family_retention_subtitle:
      "Verwijder oude berichten automatisch na een ingesteld aantal dagen. Laat leeg om ze voor altijd te bewaren.",
    family_retention_trash: "Prullenbak",
    family_retention_trash_hint: "Verwijderde e-mail automatisch wissen",
    family_retention_spam: "Spam",
    family_retention_spam_hint: "Spam automatisch wissen (standaard 30 dagen)",
    family_retention_sent: "Verzonden",
    family_retention_sent_hint: "Verzonden e-mail automatisch wissen",
    family_retention_all_mail: "Alle e-mail",
    family_retention_all_mail_hint: "Harde limiet op alle berichten",
    family_retention_enforce: "Afdwingen bij alle leden",
    family_retention_enforce_hint:
      "Pas dit beleid toe op elk account in dit gezin",
    family_retention_save: "Bewaarbeleid opslaan",
    family_retention_saved: "Bewaarbeleid opgeslagen",
    family_retention_save_failed:
      "Het bewaarbeleid kon niet worden opgeslagen. Probeer het opnieuw.",
    family_retention_load_failed:
      "Bewaarinstellingen konden niet worden geladen. Probeer het opnieuw.",
    family_per_member: "Per lid",
    family_seat_upgrade_msg:
      "Alle {{count}} plaatsen zijn gebruikt. Upgrade naar het Gezinsabonnement voor maximaal 6 leden.",
    family_billing_section: "Facturering",
    family_billing_empty: "Nog geen factuurgeschiedenis.",
    family_billing_view_all: "Alle facturering bekijken",
    family_setting_up: "Je gezinsabonnement wordt ingesteld...",
    family_storage_updated: "Opslag bijgewerkt",
    family_plan_billing_notice:
      "Je hebt het {{plan_name}}-abonnement. Beheer leden, opslag en instellingen op het tabblad Gezin.",
    go_to_family_settings: "Ga naar Gezinsinstellingen",
    category_advanced_aliases: "Geavanceerde aliassen",
    feature_extra_alias_domains: "Extra aliasdomeinen",
    feature_alias_sender_pinning: "Afzender vastzetten",
    feature_per_alias_rules: "Regels per alias (blokkeren en filteren)",
    feature_alias_stats_restore: "Aliasstatistieken en herstel",
    feature_soft_delete_restore: "Zacht verwijderen en herstellen",
    feature_alias_directory: "Automatisch aanmaken via directory",
    feature_instant_alias_delete: "Aliassen direct verwijderen",
    feature_reverse_alias: "Antwoorden vanaf alias",
    first_addon_discount_applied:
      "Je eerste {{months}} maanden zijn {{percent}}% goedkoper",
    first_addon_discount_applied_singular:
      "Je eerste maand is {{percent}}% goedkoper",
    credits_will_be_applied:
      "{{amount}} aan tegoed wordt toegepast bij het afrekenen",
    minimize_sidebar: "Zijbalk minimaliseren",
    minimize_sidebar_description:
      "Klap de zijbalk in tot pictogrammen om ruimte te besparen",
    create_alias_display_name_label: "Weergavenaam (optioneel)",
    create_alias_display_name_placeholder: "Wordt getoond als de afzendernaam",
    create_alias_note_label: "Notitie (optioneel)",
    create_alias_note_placeholder: "Alleen jij kunt dit zien",
    alias_availability_on_save:
      "De beschikbaarheid wordt gecontroleerd wanneer je opslaat.",
    alias_decrypt_failed_title: "Deze alias kon niet worden ontsleuteld",
    alias_decrypt_failed_hint:
      "De details zijn niet beschikbaar op dit apparaat. Log opnieuw in of herstel je sleutels om dit op te lossen.",
    alias_orphaned_title: "Deze alias ontvangt nog steeds e-mail",
    alias_orphaned_hint:
      "Het label is versleuteld met je vorige wachtwoord, dus dit apparaat kan het niet lezen. Als je het adres nog weet, kun je het label herstellen. E-mail naar dit adres komt nog steeds aan en je ziet het volledige adres in de header van elk bericht dat via de alias binnenkomt.",
    alias_restore_action: "Deze alias herstellen",
    alias_restore_prompt:
      "Voer het adres in. Aster vergelijkt het met deze alias voordat het label wordt hersteld.",
    alias_restore_placeholder: "Adres",
    alias_restore_confirm: "Herstellen",
    alias_restore_mismatch:
      "Dit adres komt niet overeen met deze alias. Kijk in de header van een bezorgd bericht.",
    alias_restore_failed: "Kan de alias niet herstellen. Probeer het opnieuw.",
    recently_deleted_load_failed:
      "Kan je onlangs verwijderde aliassen niet laden. Probeer het opnieuw.",
    ghost_aliases_info:
      "Ghost-aliassen zijn tijdelijk en verlopen automatisch, dus je hoeft ze niet op te ruimen. Gebruik ze voor eenmalige aanmeldingen of overal waar je geen vast adres wilt.",
    recently_deleted_aliases_title: "Onlangs verwijderd",
    recently_deleted_aliases_description:
      "Herstel een alias die je hebt verwijderd. Verwijderde aliassen worden beperkte tijd bewaard.",
    recently_deleted_aliases_empty: "Geen onlangs verwijderde aliassen",
    alias_deleted_at: "Verwijderd op {{ date }}",
    restore_alias_action: "Herstellen",
    alias_restored: "Alias hersteld",
    failed_restore_alias:
      "Kan deze alias niet herstellen. Probeer het opnieuw.",
    recently_deleted_empty_trash: "Prullenbak legen",
    delete_alias_permanently_action: "Permanent verwijderen",
    purge_alias_confirm_title: "Alias permanent verwijderen?",
    purge_alias_confirm_message:
      "{{ address }} permanent verwijderen? Dit kan niet ongedaan worden gemaakt. Het adres blijft gereserveerd voor je account, zodat niemand anders het ooit kan claimen.",
    alias_purged: "Alias permanent verwijderd",
    failed_purge_alias: "Kan deze alias niet verwijderen. Probeer het opnieuw.",
    empty_trash_confirm_title: "Onlangs verwijderd legen?",
    empty_trash_confirm_message:
      "Alle {{ count }} aliassen in Onlangs verwijderd permanent verwijderen? Dit kan niet ongedaan worden gemaakt. De adressen blijven gereserveerd voor je account, zodat niemand anders ze kan claimen.",
    empty_trash_confirm_message_one:
      "{{ count }} alias in Onlangs verwijderd permanent verwijderen? Dit kan niet ongedaan worden gemaakt. Het adres blijft gereserveerd voor je account, zodat niemand anders het kan claimen.",
    trash_emptied: "Onlangs verwijderd geleegd",
    failed_empty_trash:
      "Kan Onlangs verwijderd niet legen. Probeer het opnieuw.",
    recently_deleted_directories_title: "Onlangs verwijderd",
    recently_deleted_directories_description:
      "Herstel een directory die je hebt verwijderd. Verwijderde directories ontvangen geen nieuwe e-mail totdat ze zijn hersteld.",
    directory_restored: "Directory hersteld",
    failed_restore_directory:
      "Kan deze directory niet herstellen. Probeer het opnieuw.",
    purge_directory_confirm_title: "Directory definitief verwijderen?",
    purge_directory_confirm_message:
      "{{ key }}@{{ domain }} definitief verwijderen? Dit kan niet ongedaan worden gemaakt. De directory blijft gereserveerd voor je account, zodat niemand anders deze ooit kan claimen.",
    directory_purged: "Directory definitief verwijderd",
    failed_purge_directory:
      "Kan deze directory niet verwijderen. Probeer het opnieuw.",
    empty_directory_trash_confirm_message:
      "Alle {{ count }} directories in Onlangs verwijderd definitief verwijderen? Dit kan niet ongedaan worden gemaakt. De directories blijven gereserveerd voor je account, zodat niemand anders ze kan claimen.",
    empty_directory_trash_confirm_message_one:
      "{{ count }} directory in Onlangs verwijderd definitief verwijderen? Dit kan niet ongedaan worden gemaakt. De directory blijft gereserveerd voor je account, zodat niemand anders die kan claimen.",
    alias_stats_title: "Statistieken",
    alias_stats_received: "{{ count }} ontvangen",
    alias_stats_forwarded: "{{ count }} doorgestuurd",
    alias_stats_blocked: "{{ count }} geblokkeerd",
    alias_stats_replied: "{{ count }} beantwoord",
    alias_stats_created: "Aangemaakt op {{ date }}",
    alias_generate_random: "Willekeurige alias genereren",
    alias_pin: "Alias vastzetten",
    alias_unpin: "Alias losmaken",
    alias_pinned_toast: "Alias vastgezet",
    alias_unpinned_toast: "Alias losgemaakt",
    alias_advanced: "Geavanceerd",
    alias_advanced_hide: "Geavanceerd verbergen",
    alias_advanced_show: "Geavanceerde instellingen",
    alias_details_title: "Details",
    alias_display_name_label: "Weergavenaam",
    alias_note_label: "Notitie",
    alias_details_description:
      "Geef deze alias een naam en noteer waar je hem gebruikt.",
    alias_display_name_desc:
      "Wordt getoond als afzendernaam wanneer je vanaf deze alias schrijft.",
    alias_note_desc: "Een privénotitie waarvoor deze alias bedoeld is.",
    alias_websites_desc: "Sites waarvoor je je met deze alias hebt aangemeld.",
    alias_watch_label: "Waarschuw me voor onverwachte afzenders",
    alias_watch_desc:
      "Toont een melding als een afzender niet bij de websites hierboven hoort. Het meest geschikt voor een alias die je maar voor een paar sites gebruikt.",
    alias_stats_description: "Hoeveel post deze alias heeft verwerkt.",
    alias_usage_used_of: "{{ used }} van {{ max }} aliassen gebruikt",
    domain_usage_used_of: "{{ used }} van {{ max }} domeinen gebruikt",
    directory_usage_used_of: "{{ used }} van {{ max }} directory's gebruikt",
    alias_directory_name_label: "Directorynaam",
    alias_format_characters: "Letters en cijfers",
    alias_usage_unlock: "Onbeperkt krijgen",
    alias_usage_nudge:
      "Betaalde abonnementen bevatten onbeperkte aliassen, eigen domeinen, aliasregels en afzendervastzetting.",
    alias_sender_pin_mode_label: "Modus",
    alias_feature_locked_stats:
      "Upgrade je abonnement om de activiteit van deze alias te zien.",
    alias_feature_locked_delivery_log:
      "Upgrade je abonnement om te zien wat er is geblokkeerd.",
    alias_paid_badge: "Betaald",
    alias_field_display_name_label: "Weergavenaam",
    alias_field_note_label: "Notitie",
    alias_field_websites_label: "Websites",
    alias_sender_pinning_title: "Afzender vastzetten",
    alias_sender_pinning_info:
      "Kies wie e-mail naar deze alias mag sturen. Met Uit kan iedereen je bereiken. Vergrendelen op eerste afzender accepteert alleen e-mail van degene die deze alias als eerste e-mailt, wat goed past bij eenmalige aanmeldingen. Toegestane lijst accepteert alleen e-mail van personen die je toevoegt.",
    alias_sender_pinning_description:
      "Bepaal welke afzenders deze alias mogen bereiken.",
    alias_sender_pin_mode_off: "Uit",
    alias_sender_pin_mode_off_hint: "Accepteer e-mail van iedereen.",
    alias_sender_pin_mode_lock_first: "Vergrendelen op eerste afzender",
    alias_sender_pin_mode_lock_first_hint:
      "Nadat de eerste afzender deze alias heeft gemaild, wordt alleen die afzender geaccepteerd.",
    alias_sender_pin_mode_allowlist: "Toegestane lijst",
    alias_sender_pin_mode_allowlist_hint:
      "Alleen de afzenders die je hieronder toevoegt worden geaccepteerd.",
    alias_sender_add: "Afzender toevoegen",
    alias_sender_add_from_contacts: "Toevoegen uit contacten",
    alias_sender_pick_title: "Afzenders uit contacten toevoegen",
    alias_sender_pick_description:
      "Kies wie naar dit adres mag sturen. Elk gekozen contact komt op de toegestane lijst en je kunt het altijd weer verwijderen.",
    alias_sender_pick_select_all: "Alles selecteren",
    alias_sender_pick_selected: "{{count}} geselecteerd",
    alias_sender_pick_selected_one: "{{count}} geselecteerd",
    alias_sender_pick_already_added: "Al toegevoegd",
    alias_sender_pick_blocked: "Geblokkeerd",
    alias_sender_pick_no_contacts_title: "Geen contacten met een e-mailadres",
    alias_sender_pick_no_contacts_description:
      "Contacten die je met een e-mailadres opslaat, verschijnen hier.",
    alias_sender_pick_all_added: "Al je contacten staan al op deze lijst.",
    alias_sender_pick_limit:
      "Je kunt maximaal {{count}} afzenders tegelijk toevoegen.",
    alias_sender_pick_submit: "Afzenders toevoegen",
    alias_sender_pick_submit_count: "{{count}} afzenders toevoegen",
    alias_sender_pick_submit_count_one: "{{count}} afzender toevoegen",
    alias_sender_pick_added: "{{count}} afzenders toegevoegd",
    alias_sender_pick_added_one: "{{count}} afzender toegevoegd",
    alias_sender_pick_partial:
      "{{added}} van {{total}} afzenders toegevoegd. De rest blijft geselecteerd, zodat je het opnieuw kunt proberen.",
    alias_sender_pick_address_count: "{{count}} adressen",
    alias_sender_pick_address_count_one: "{{count}} adres",
    alias_sender_email_placeholder: "afzender@voorbeeld.com",
    alias_sender_list_empty: "Nog geen vastgezette afzenders.",
    alias_sender_unknown: "Vastgezette afzender",
    alias_sender_added: "Afzender toegevoegd",
    alias_sender_removed: "Afzender verwijderd",
    alias_sender_add_failed:
      "Kan deze afzender niet toevoegen. Probeer het opnieuw.",
    alias_sender_invalid: "Voer een geldig e-mailadres in.",
    alias_pin_mode_updated: "Afzender vastzetten bijgewerkt",
    alias_toggle_failed: "Kan de alias niet bijwerken. Probeer het opnieuw.",
    alias_enabled_toast: "Alias ingeschakeld",
    alias_disabled_toast: "Alias uitgeschakeld",
    alias_delete_failed: "Kan de alias niet verwijderen. Probeer het opnieuw.",
    domain_address_delete_failed:
      "Kan het adres niet verwijderen. Probeer het opnieuw.",
    domain_delete_failed:
      "Kan het domein niet verwijderen. Probeer het opnieuw.",
    aliases_load_failed: "Kan je aliassen niet laden. Probeer het opnieuw.",
    alias_rules_title: "Regels",
    alias_rules_info:
      "Regels verwerken e-mail voordat die je inbox bereikt. Op basis van de afzender of het onderwerp kan een regel een bericht blokkeren, naar de prullenbak verplaatsen of een label toepassen.",
    alias_rules_description:
      "Voer acties uit op inkomende e-mail die aan je voorwaarden voldoet.",
    alias_rules_empty: "Nog geen regels.",
    alias_rule_add: "Regel toevoegen",
    alias_rule_save: "Regel opslaan",
    alias_rule_added: "Regel toegevoegd",
    alias_rule_removed: "Regel verwijderd",
    alias_rule_updated: "Regel bijgewerkt",
    alias_rule_save_failed: "Kan deze regel niet opslaan. Probeer het opnieuw.",
    alias_rule_when: "Wanneer",
    alias_rule_then: "Dan",
    alias_rule_add_condition: "Voorwaarde toevoegen",
    alias_rule_field_all: "Elk veld",
    alias_rule_field_from: "Van",
    alias_rule_field_to: "Aan",
    alias_rule_field_subject: "Onderwerp",
    alias_rule_op_contains: "bevat",
    alias_rule_op_equals: "is gelijk aan",
    alias_rule_op_starts_with: "begint met",
    alias_rule_op_ends_with: "eindigt op",
    alias_rule_op_matches_regex: "komt overeen met regex",
    alias_rule_value_placeholder: "waarde",
    alias_rule_action_block: "Blokkeren",
    alias_rule_action_to_trash: "Naar prullenbak verplaatsen",
    alias_rule_action_label: "Label toepassen",
    alias_rule_action_banner: "Banner tonen",
    alias_rule_action_subject_mask: "Onderwerp maskeren",
    alias_rule_action_auto_reply: "Automatisch antwoorden",
    alias_rule_action_label_placeholder: "label",
    alias_rule_action_banner_placeholder: "bannertekst",
    alias_rule_action_subject_mask_placeholder: "vervangend onderwerp",
    alias_rule_action_auto_reply_placeholder:
      "bericht voor automatisch antwoord",
    alias_rule_needs_action: "Kies minstens één actie.",
    alias_contacts_title: "Omgekeerde contacten",
    alias_contacts_info:
      "Voeg hier iemand toe om die persoon vanaf deze alias te e-mailen. Diegene ziet je alias als afzender, zodat je echte adres privé blijft. Je kunt afzonderlijke contacten blokkeren zonder dat dit invloed heeft op de rest.",
    alias_contacts_description:
      "Volg afzenders achter een omgekeerde alias per contact en blokkeer ze afzonderlijk.",
    alias_contacts_empty: "Nog geen contacten.",
    alias_contact_add: "Contact toevoegen",
    alias_contact_email_placeholder: "contact@voorbeeld.com",
    alias_contact_unknown: "Contact",
    alias_contact_added: "Contact toegevoegd",
    alias_contact_removed: "Contact verwijderd",
    alias_contact_add_failed:
      "Kan dit contact niet toevoegen. Probeer het opnieuw.",
    alias_contact_block: "Blokkeren",
    alias_contact_unblock: "Deblokkeren",
    alias_contact_blocked: "Geblokkeerd",
    alias_delivery_log_title: "Logboek geblokkeerde e-mail",
    alias_delivery_log_info:
      "E-mails die zijn geblokkeerd voordat ze je inbox bereikten. Items worden 30 dagen bewaard.",
    alias_delivery_log_empty:
      "Geen geblokkeerde e-mails in de afgelopen 30 dagen.",
    alias_delivery_log_reason_sender_pin: "Geblokkeerd door afzenderfilter",
    alias_delivery_log_reason_alias_rule: "Verwijderd door regel",
    alias_delivery_log_reason_alias_disabled: "Alias was uitgeschakeld",
    alias_delivery_log_reason_unknown: "Geblokkeerd",
    alias_delivery_log_from: "Van {{sender}}",
    alias_delivery_title: "Bezorging",
    alias_delivery_folder: "Bezorgen in",
    alias_delivery_folder_desc:
      "Mail die naar deze alias wordt gestuurd, komt terecht in de map die je kiest. Postvak IN is de standaard.",
    alias_delivery_folder_info:
      "E-mail aan deze alias gaat zonder regel naar de map die je kiest. Als een e-mailregel overeenkomt met het bericht, heeft de map van die regel voorrang.",
    alias_delivery_folder_error:
      "Kan deze instelling niet opslaan. Probeer het opnieuw.",
    alias_delivery_folder_missing: "Verwijderde map",
    alias_delivery_label: "Label",
    alias_delivery_label_desc:
      "Geef elk bericht dat op deze alias binnenkomt een label.",
    alias_delivery_label_info:
      "E-mail aan deze alias krijgt zonder regel automatisch een label. Het label wordt toegepast, ongeacht waar het bericht terechtkomt.",
    alias_delivery_label_none: "Geen label",
    alias_delivery_label_missing: "Verwijderd label",
    alias_apply_existing: "Uitvoeren op bestaande e-mail",
    alias_apply_existing_desc:
      "Verplaats e-mail die dit alias al heeft ontvangen naar de map en het label die je hebt gekozen.",
    alias_apply_existing_cancel: "Stoppen",
    alias_apply_existing_started:
      "Je bezorginstellingen worden toegepast op bestaande e-mail. Dit gebeurt op de achtergrond.",
    alias_apply_existing_failed:
      "Kan het toepassen van deze instellingen niet starten. Probeer het opnieuw.",
    alias_apply_existing_cancel_failed:
      "Kan deze bewerking niet stoppen. Probeer het opnieuw.",
    alias_apply_existing_queued: "In wachtrij...",
    alias_apply_existing_progress:
      "Bezig: {{scanned}} gescand, {{applied}} bijgewerkt",
    alias_apply_existing_progress_total:
      "Bezig: {{scanned}} van {{total}} gescand, {{applied}} bijgewerkt",
    alias_apply_existing_done:
      "Klaar: {{scanned}} gescand, {{applied}} bijgewerkt",
    alias_apply_existing_canceled: "Gestopt: {{applied}} bijgewerkt",
    alias_apply_existing_error:
      "Kan deze instellingen niet toepassen op bestaande e-mail. Probeer het opnieuw.",
    alias_apply_existing_unavailable:
      "E-mail die al in je account staat, kan niet naar Spam worden verplaatst.",
    alias_apply_existing_confirm_folder_label:
      "E-mail die deze alias al heeft ontvangen, wordt verplaatst naar {{folder}} en krijgt het label {{label}}. E-mail in de prullenbak en spam blijft waar hij is.",
    alias_apply_existing_confirm_folder:
      "E-mail die deze alias al heeft ontvangen, wordt verplaatst naar {{folder}}. E-mail in de prullenbak en spam blijft waar hij is.",
    alias_apply_existing_confirm_label:
      "E-mail die deze alias al heeft ontvangen, krijgt het label {{label}}. E-mail in de prullenbak en spam blijft waar hij is.",
    alias_delivery_label_error:
      "Kan deze instelling niet opslaan. Probeer het opnieuw.",
    alias_delivery_rule_note:
      'Regel "{{ rule }}" verplaatst post voor deze alias al naar {{ target }}.',
    alias_delivery_rule_conflict:
      'Regel "{{ rule }}" verplaatst post voor deze alias naar {{ rule_target }}, dus die komt niet in {{ target }}.',
    alias_delivery_label_rule_note:
      'Regel "{{ rule }}" labelt post voor deze alias al met {{ target }}.',
    alias_delivery_label_rule_conflict:
      'Regel "{{ rule }}" labelt post voor deze alias met {{ rule_target }}, niet met {{ target }}.',
    alias_relay_title: "Bezorging",
    alias_relay_description: "Kies hoe e-mail naar deze alias wordt bezorgd.",
    alias_relay_mode_native: "Native",
    alias_relay_mode_native_hint:
      "E-mail blijft binnen je versleutelde Aster-mailbox.",
    alias_relay_mode_relay: "Relay",
    alias_relay_mode_relay_hint:
      "Stuur e-mail door naar een extern adres dat je beheert.",
    alias_relay_not_private_warning:
      "Doorsturen naar een extern adres is niet end-to-end privé. De provider van de bestemming kan doorgestuurde e-mail lezen.",
    alias_relay_destinations_title: "Doorsturen naar",
    alias_relay_destination_empty: "Nog geen bestemmingen.",
    alias_relay_destination_unknown: "Bestemming",
    alias_relay_destination_placeholder: "jij@extern.com",
    alias_relay_destination_add: "Bestemming toevoegen",
    alias_relay_destination_added: "Bestemming toegevoegd",
    alias_relay_destination_removed: "Bestemming verwijderd",
    alias_relay_destination_add_failed:
      "Kan deze bestemming niet toevoegen. Probeer het opnieuw.",
    alias_relay_pgp_key: "PGP publieke sleutel (optioneel)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Trackers verwijderen",
    alias_relay_keep_copy: "Bewaar een kopie in deze mailbox",
    alias_relay_mode_updated: "Bezorgmodus bijgewerkt",
    alias_directories_title: "Directory's",
    alias_directories_info:
      "Kies een trefwoord, en e-mail naar iets.trefwoord@{{domain}} maakt automatisch een nieuwe alias aan, zonder dat je de app hoeft te openen. Gebruik dit om je aan te melden bij diensten zonder telkens een nieuw adres te bedenken.",
    alias_directories_description:
      "E-mail naar iets.<sleutel>@{{domain}} maakt automatisch een alias voor je aan.",
    alias_directories_empty: "Nog geen directory's.",
    alias_directory_key_label: "Directorysleutel",
    alias_directory_key_placeholder: "winkelen",
    alias_directory_create: "Directory aanmaken",
    alias_directory_created: "Directory aangemaakt",
    alias_directory_available: "Deze directory is beschikbaar.",
    alias_directory_not_available: "Deze directory is al in gebruik.",
    alias_directory_removed: "Directory verwijderd",
    alias_directory_separator_hint:
      "Een punt, schuine streep, plusteken of hekje werkt allemaal voor de directorynaam.",
    alias_bulk_enabled: "Geselecteerde aliassen staan aan.",
    alias_bulk_disabled: "Geselecteerde aliassen staan uit.",
    alias_bulk_update_partial_failed:
      "{{count}} van {{total}} aliassen zijn niet bijgewerkt.",
    alias_bulk_update_partial_failed_one:
      "{{count}} van {{total}} aliassen is niet bijgewerkt.",
    alias_bulk_delete_partial_failed:
      "{{count}} van {{total}} aliassen zijn niet verwijderd. Je kunt een alias 30 dagen na het aanmaken verwijderen.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} van {{total}} aliassen is niet verwijderd. Je kunt een alias 30 dagen na het aanmaken verwijderen.",
    alias_directory_create_failed:
      "Kan deze directory niet aanmaken. Probeer het opnieuw.",
    alias_directory_auto_create: "Aliassen automatisch aanmaken",
    alias_directory_pattern_hint:
      "Stuur naar iets.{{ key }}@{{ domain }} om een nieuwe alias aan te maken.",
    alias_directory_color: "Kleur",
    alias_directory_updated: "Directory bijgewerkt",
    alias_feature_locked_directories:
      "Elk adres in een map wordt een alias zodra het voor het eerst mail ontvangt.",
    alias_feature_locked_rules:
      "Upgrade je abonnement om aliasregels te gebruiken.",
    alias_feature_locked_relay:
      "Upgrade je abonnement om externe relay te gebruiken.",
    alias_feature_locked_contacts:
      "Upgrade je abonnement om contacten met omgekeerde alias te gebruiken.",
    alias_feature_locked_sender_pinning:
      "Upgrade je abonnement om afzender vastzetten te gebruiken.",
    requires_plan: "Vereist {{plan}}",
    alias_domain_group_extra: "Extra domeinen",
    alias_domain_requires_plan:
      "Dit domein is beschikbaar vanaf het {{plan}}-abonnement.",
    alias_feature_locked_view_plans: "Abonnementen bekijken",
    alias_feature_locked_upgrade_plan: "Abonnement upgraden",
    alias_feature_locked_upgrade_cta: "Upgraden",
    feature_requires_upgrade: "Deze functie vereist een betaald abonnement.",
    alias_rule_cancel: "Annuleren",
    alias_rule_close: "Regelbouwer sluiten",
    alias_rule_field_label: "Veld",
    alias_rule_operator_label: "Voorwaarde",
    alias_rule_value_label: "Waarde",
    alias_rule_new_title: "Nieuwe regel",
    alias_rule_edit_title: "Regel bewerken",
    alias_rule_save_changes: "Wijzigingen opslaan",
    alias_rule_needs_condition: "Voeg minstens één voorwaarde toe.",
    alias_rule_match_all_emails: "Alle e-mails matchen",
    alias_tab_aliases: "Aliassen",
    alias_tab_domains: "Domeinen",
    alias_tab_directories: "Directory's",
    alias_tab_ghost: "Ghost-aliassen",
    alias_tab_sending: "Verzenden",
    sending_blocks_title: "Verzenden",
    sending_blocks_description:
      "Kies welke adressen e-mail mogen versturen. Als je versturen voor een adres uitschakelt, ontvangt het nog steeds e-mail.",
    sending_blocks_search_placeholder: "Adressen zoeken",
    sending_blocks_empty: "Je hebt nog geen aliassen of domeinadressen.",
    sending_blocks_sending_allowed: "Verzenden toegestaan",
    sending_blocks_toggle_label: "Verzenden vanaf {{ email }} toestaan",
    sending_blocks_update_failed:
      "Kan versturen voor dit adres niet bijwerken. Probeer het opnieuw.",
    encryption_pq_heading: "Post-kwantumbescherming",
    encryption_pq_detail:
      "Als beide Aster-accounts compatibele sleutels hebben, combineert de app klassieke sleuteluitwisseling met ML-KEM-768 en leidt een gedeeld geheim af met HKDF-SHA-256. Dit helpt berichten te beschermen tegen toekomstige kwantumaanvallen.",
    encryption_pq_compatibility:
      "Standaard OpenPGP blijft beschikbaar voor compatibele ontvangers buiten Aster. Post-kwantumbescherming vereist compatibele sleutels van de ontvanger.",
    export_private_key_confirm:
      "Ik begrijp de risico's en houd mijn privésleutel veilig.",
    ghost_aliases_send_explanation:
      "Maak een tijdelijk verzendadres aan in Opstellen om je hoofdadres privé te houden.",
    ghost_aliases_receive_explanation:
      "Antwoorden en doorlopende gesprekken zijn toegestaan. Gebruik voor alleen inkomende mail gewone aliassen.",
    ghost_aliases_policy_explanation:
      "Je bent verantwoordelijk voor de aliassen die je aanmaakt. Aster kan misbruik onderzoeken en accounts beperken volgens de voorwaarden.",
    sending_blocks_primary_always_enabled:
      "Verzenden is altijd ingeschakeld voor je hoofdadres.",
    sending_blocks_primary_label: "Primair adres",
    sending_blocks_all_disabled:
      "Versturen staat uit voor elk adres, dus je kunt geen e-mail versturen. Schakel versturen in voor minstens één adres om e-mail te versturen.",
    alias_tab_preferences: "Voorkeuren",
    alias_search_placeholder: "Aliassen zoeken...",
    alias_filter_all: "Alle",
    alias_filter_enabled: "Ingeschakeld",
    alias_filter_disabled: "Uitgeschakeld",
    alias_filter_hidden: "Verborgen",
    alias_sort_label: "Sorteren",
    alias_sort_newest: "Nieuwste eerst",
    alias_sort_oldest: "Oudste eerst",
    alias_sort_az: "Adres A–Z",
    alias_sort_za: "Adres Z–A",
    alias_sort_recent: "Laatst ontvangen",
    alias_last_received: "Laatst ontvangen {{time}}",
    alias_never_received: "Nog geen e-mail ontvangen",
    alias_bulk_edit: "Bulkbewerking",
    alias_bulk_selected: "{{count}} geselecteerd",
    alias_bulk_enable: "Inschakelen",
    alias_bulk_disable: "Uitschakelen",
    alias_bulk_delete: "Verwijderen",
    alias_bulk_select_all: "Alles selecteren",
    alias_format_words: "Woorden",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Scheidingsteken",
    alias_export_csv: "CSV exporteren",
    alias_export_title: "Aliassen exporteren",
    alias_export_description:
      "Kies wat je wilt opnemen. Het bestand wordt in je browser gemaakt en nooit naar onze servers verzonden.",
    alias_export_format_csv: "CSV (spreadsheet)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Controleer wat je gaat downloaden.",
    alias_export_source_aliases: "Aliassen",
    alias_export_source_domain_addresses: "Adressen van eigen domein",
    alias_export_source_directories: "Directory's",
    alias_export_source_ghost: "Ghost-aliassen",
    alias_export_source_count: "{{count}} items",
    alias_export_source_count_one: "{{count}} item",
    alias_export_choose_columns: "Kolommen kiezen ({{count}} geselecteerd)",
    alias_export_hide_columns: "Kolommen verbergen",
    alias_export_include_label: "Opnemen",
    alias_export_columns_button: "Kolommen",
    alias_export_format_label: "Bestandsindeling",
    alias_export_column_address: "Adres",
    alias_export_column_display_name: "Weergavenaam",
    alias_export_column_note: "Notitie",
    alias_export_column_websites: "Websites",
    alias_export_column_enabled: "Ingeschakeld",
    alias_export_column_created_at: "Aangemaakt",
    alias_export_column_directory: "Map",
    alias_export_column_domain: "Domein",
    alias_export_column_auto_create: "Automatisch aanmaken",
    alias_export_column_color: "Kleur",
    alias_export_column_expires_at: "Verloopt",
    alias_export_warning_title: "Dit bestand is niet versleuteld",
    alias_export_warning_body:
      "Iedereen die het opent kan elke alias, notitie en website erin lezen. Bewaar het in je wachtwoordmanager of op een versleutelde schijf.",
    alias_export_summary: "{{count}} vermeldingen verdeeld over {{files}}.",
    alias_export_download: "Downloaden",
    alias_export_incomplete:
      "Slechts {{loaded}} van {{total}} aliassen zijn geladen. Laad je aliassen opnieuw en probeer het nogmaals zodat de back-up compleet is.",
    alias_export_undecryptable:
      "{{count}} aliassen konden niet worden ontsleuteld en zijn niet opgenomen.",
    alias_export_undecryptable_one:
      "{{count}} alias kon niet worden ontsleuteld en is niet opgenomen.",
    alias_export_undecryptable_ghost:
      "{{count}} ghost-aliassen konden niet worden ontsleuteld en zijn niet opgenomen.",
    alias_export_undecryptable_ghost_one:
      "{{count}} ghost-alias kon niet worden ontsleuteld en is niet opgenomen.",
    alias_export_load_failed: "Kan directory's of ghost-aliassen niet laden.",
    alias_export_failed:
      "Kan je aliassen niet exporteren. Er is niets gedownload.",
    alias_import_csv: "Aliassen importeren",
    alias_import_progress: "{{current}} van {{total}} importeren...",
    alias_import_done: "{{count}} aliassen geïmporteerd.",
    alias_import_done_one: "{{count}} alias geïmporteerd.",
    alias_import_skipped: "{{skipped}} overgeslagen (niet-ondersteund domein).",
    alias_import_title: "Aliassen importeren",
    alias_import_drop_hint:
      "Sleep hier een CSV, tekstlijst of JSON-export, of kies een bestand",
    alias_import_choose_file: "Bestand kiezen",
    alias_import_preview_title: "Voorbeeld",
    alias_import_will_import: "Wordt geïmporteerd",
    alias_import_already_exists: "Bestaat al",
    alias_import_unsupported_domain: "Niet-ondersteund domein",
    alias_import_skip_existing: "Bestaande overslaan",
    alias_import_update_existing: "Opnieuw inschakelen indien uitgeschakeld",
    alias_import_confirm: "{{count}} aliassen importeren",
    alias_import_confirm_one: "{{count}} alias importeren",
    alias_import_summary_created: "{{count}} geïmporteerd",
    alias_import_summary_re_enabled: "{{count}} opnieuw ingeschakeld",
    alias_import_summary_skipped: "{{count}} bestonden al",
    alias_import_summary_skipped_one: "{{count}} bestond al",
    alias_import_summary_invalid: "{{count}} ongeldig",
    alias_import_summary_unselected: "{{count}} niet geselecteerd",
    alias_import_summary_failed: "{{count}} mislukt",
    alias_import_failed_hint:
      "Een adres kan niet worden geïmporteerd als het al in gebruik is, ook in een ander Aster Mail-account, als het eerder is gebruikt of als je de aliaslimiet van je abonnement hebt bereikt.",
    alias_import_error_no_aliases:
      "Geen importeerbare aliassen gevonden in dit bestand.",
    alias_import_protonpass_encrypted_error:
      "Deze Proton Pass-export is versleuteld. Gebruik 'Exporteren zonder versleuteling' in Proton Pass en importeer opnieuw.",
    alias_import_target_domain: "Importeren naar",
    alias_import_invalid: "Ongeldig",
    alias_import_col_address: "Adres",
    alias_import_col_status: "Status",
    alias_pref_section: "Voorkeuren",
    alias_pref_default_domain: "Standaarddomein",
    alias_pref_default_domain_desc:
      "Domein dat wordt gebruikt bij het aanmaken van nieuwe aliassen.",
    alias_pref_sender_format: "Weergaveformaat afzender",
    alias_pref_sender_format_desc:
      "Hoe afzendernamen verschijnen wanneer e-mail wordt doorgestuurd naar je alias.",
    alias_pref_sender_via: "Naam via e-mail",
    alias_pref_sender_at: "Naam - e-mail op domein",
    alias_pref_readable_reverse: "Afzender opnemen in omgekeerde aliassen",
    alias_pref_readable_reverse_desc:
      "Nieuwe omgekeerde aliassen gebruiken het adres van de afzender, zodat je in één oogopslag ziet wie er e-mailt.",
    alias_pref_always_expand: "Aliasdetails altijd tonen",
    alias_pref_always_expand_desc:
      "Toon het volledige paneel met aliasinstellingen standaard in plaats van het achter het tandwielpictogram te verbergen.",
    alias_pref_unsubscribe_action: "Actie van afmeldknop",
    alias_pref_unsubscribe_action_desc:
      "Wat er gebeurt wanneer je op de afmeldknop in een doorgestuurde e-mail klikt.",
    alias_pref_unsubscribe_preserve: "Oorspronkelijk beleid gebruiken",
    alias_pref_unsubscribe_disable_alias: "Alias uitschakelen",
    alias_pref_unsubscribe_block_contact: "Afzender blokkeren",
    alias_pref_disabled_response: "Reactie op geblokkeerde e-mail",
    alias_pref_disabled_response_desc:
      "Wat er gebeurt als een geblokkeerde afzender je mailt, of als iemand mailt naar een uitgeschakelde alias of een uitgeschakeld adres.",
    alias_pref_disabled_ignore: "Stilzwijgend negeren",
    alias_pref_disabled_reject: "Weigeren (bounce)",
    alias_pref_delete_action: "Bij het verwijderen van een alias",
    alias_pref_delete_action_desc:
      "Kies of verwijderde aliassen naar de prullenbak gaan (30 dagen herstelbaar) of meteen worden verwijderd.",
    alias_pref_sender_format_info:
      "Hoe de naam van de afzender verschijnt in doorgestuurde e-mails.",
    alias_pref_readable_reverse_info:
      "Indien ingeschakeld bevatten omgekeerde aliasadressen het e-mailadres van de afzender, zodat je in één oogopslag ziet wie er schrijft.",
    alias_pref_always_expand_info:
      "Toont automatisch het volledige instellingenpaneel van elke alias in plaats van het achter het tandwielicoon te verbergen.",
    alias_pref_unsubscribe_action_info:
      "Wat er gebeurt wanneer je op de afmeldknop klikt in een doorgestuurde e-mail.",
    alias_pref_disabled_response_info:
      "Als je kiest voor negeren, krijgt de afzender niets te horen. Mail van een geblokkeerde afzender volgt je blokkeerinstelling, zoals verplaatsen naar Spam, en mail naar een uitgeschakelde alias of een uitgeschakeld adres wordt verwijderd. Als je kiest voor weigeren, wordt de mail geweigerd en krijgt de afzender een melding dat die niet is afgeleverd.",
    alias_pref_delete_action_info:
      "Naar prullenbak verplaatsen houdt verwijderde aliassen 30 dagen herstelbaar. Direct verwijderen verwijdert ze permanent.",
    alias_pref_delete_trash: "Naar prullenbak verplaatsen",
    alias_pref_delete_immediate: "Meteen verwijderen",
    alias_activity_title: "Activiteit (laatste 14 dagen)",
    alias_activity_received: "{{count}} ontvangen",
    alias_activity_forwarded: "{{count}} doorgestuurd",
    alias_activity_blocked: "{{count}} geblokkeerd",
    alias_activity_empty: "Nog geen activiteit",
    alias_transfer: "Alias overdragen",
    alias_transfer_title: "Alias overdragen",
    alias_transfer_warning:
      "Na overdracht heb je geen toegang meer tot deze alias.",
    alias_transfer_recipient_label: "E-mail van ontvanger",
    alias_transfer_recipient_placeholder: "gebruiker@astermail.org",
    alias_transfer_confirm: "Overdragen",
    alias_transfer_success: "Alias overgedragen.",
    low_network_mode_section_title: "Prestaties",
    low_network_mode_label: "Modus voor laag netwerkverbruik",
    low_network_mode_description:
      "Slaat profielfoto's, favicons, externe afbeeldingen en het vooraf laden van e-mail over, en toont alle e-mails als platte tekst. Handig bij trage of beperkte verbindingen.",
    low_network_mode_active_banner: "Modus voor laag netwerkverbruik actief",
    info_saved_images_title: "Wat zijn opgeslagen afbeeldingen?",
    info_saved_images_description:
      "Wanneer je een bericht opent, bewaart Aster een versleutelde kopie van de afbeeldingen op dit apparaat, zodat het opnieuw openen geen contact maakt met de afzender. Wissen maakt ruimte vrij op dit apparaat en verwijdert geen e-mail. De afbeeldingen worden opnieuw gedownload wanneer je een bericht opent dat ze bevat.",
    info_low_network_mode_title: "Wat doet de modus voor laag netwerkverbruik?",
    info_low_network_mode_description:
      "Blokkeert alle niet-essentiële netwerkverzoeken om Aster bruikbaar te houden bij trage of beperkte verbindingen. Schakelt profielfoto's, afzenderlogo's, domeinfavicons, externe afbeeldingen in e-mails, het vooraf laden van e-mail, aangepaste lettertypen, voorbeelden van bijlagen en meldingsgeluiden uit. Alle e-mails worden als platte tekst weergegeven en e-mailgesprekken zijn beperkt tot 4 berichten. De modus voor traag netwerk wordt automatisch ingeschakeld bij 2G- of Save-Data-verbindingen. Je kunt hem ook inschakelen door ?low_bandwidth=1 aan de URL toe te voegen.",
    fam_org_tab_overview: "Overzicht",
    fam_org_tab_members: "Leden",
    fam_org_tab_groups: "Groepen",
    fam_org_tab_activity: "Activiteit",
    fam_org_tab_filters: "Filters",
    fam_org_tab_domains: "Domeinen",
    fam_org_tab_security: "Beveiliging",
    fam_org_tab_retention: "Gegevensbewaring",
    fam_org_groups_name_placeholder: "Groepsnaam",
    fam_org_groups_prefix_placeholder: "Voorvoegsel",
    fam_org_groups_domain_placeholder: "Domein selecteren",
    fam_org_groups_create: "Aanmaken",
    fam_org_groups_info_title: "Organisatiegroepen",
    fam_org_groups_info_desc:
      "Een groep bundelt meerdere leden onder één gedeeld adres. E-mail naar het adres van de groep wordt aan ieder lid erin bezorgd, wat goed werkt voor gedeelde postvakken zoals family@ of parents@. Het e-mailvoorvoegsel is optioneel.",
    fam_org_groups_prefix_hint:
      "Typ een voorvoegsel om een groeps-e-mailadres toe te wijzen",
    fam_org_groups_address_preview: "Groepsadres: ",
    fam_org_groups_address_in_use:
      "Dat adres wordt al gebruikt door een alias of een andere groep",
    fam_org_groups_empty_title: "Nog geen groepen",
    fam_org_groups_empty_desc:
      "Maak een groep aan om e-mail in één keer naar meerdere gezinsleden te sturen.",
    fam_org_groups_has_email_title: "Heeft e-mailadres",
    fam_org_member_groups_empty_title: "Nog geen groepen",
    fam_org_member_groups_empty_desc:
      "Je bent nog niet toegevoegd aan een groep.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Groep verwijderen",
    fam_org_groups_no_members: "Geen leden.",
    fam_org_groups_add_someone: "Iemand toevoegen",
    fam_org_groups_remove: "Verwijderen",
    fam_org_groups_remove_from_group: "Uit groep verwijderen",
    fam_org_groups_select_member: "Lid selecteren...",
    fam_org_groups_add: "Toevoegen",
    fam_org_groups_cancel: "Annuleren",
    fam_org_groups_add_member: "Lid toevoegen",
    fam_org_groups_delete_title: "Groep verwijderen?",
    fam_org_groups_delete_body:
      "Hiermee wordt de groep permanent verwijderd en worden alle leden eruit gehaald. Dit kan niet ongedaan worden gemaakt.",
    fam_org_groups_delete_confirm: "Groep verwijderen",
    fam_org_groups_created: "Groep aangemaakt",
    fam_org_groups_deleted: "Groep verwijderd",
    fam_org_groups_member_added: "Lid toegevoegd",
    fam_org_groups_member_removed: "Lid verwijderd",
    fam_org_groups_load_failed: "Groepen konden niet worden geladen",
    fam_org_groups_members_load_failed: "Leden konden niet worden geladen",
    fam_org_groups_create_failed: "De groep kon niet worden aangemaakt",
    fam_org_groups_delete_failed: "De groep kon niet worden verwijderd",
    fam_org_groups_remove_failed: "Het lid kon niet worden verwijderd",
    fam_org_groups_add_failed: "Het lid kon niet worden toegevoegd",
    fam_org_groups_search_placeholder: "Leden zoeken...",
    fam_org_groups_no_available: "Geen beschikbare leden om toe te voegen",
    fam_org_event_member_joined: "Lid toegetreden",
    fam_org_event_member_removed: "Lid verwijderd",
    fam_org_event_member_left: "Lid vertrokken",
    fam_org_event_admin_transferred: "Beheer overgedragen",
    fam_org_event_group_created: "Groep aangemaakt",
    fam_org_event_group_deleted: "Groep verwijderd",
    fam_org_event_filter_created: "Filter aangemaakt",
    fam_org_event_domain_shared: "Domein gedeeld",
    fam_org_event_retention_updated: "Bewaarbeleid bijgewerkt",
    fam_org_event_security_policy_updated: "Beveiliging bijgewerkt",
    fam_org_event_invite_sent: "Uitnodiging verzonden",
    fam_org_event_invite_revoked: "Uitnodiging ingetrokken",
    fam_org_event_storage_updated: "Opslag bijgewerkt",
    fam_org_event_security_notify_sent: "2FA-herinnering verzonden",
    fam_org_activity_someone: "Iemand",
    fam_org_activity_member_joined: "{{target}} is tot het gezin toegetreden",
    fam_org_activity_member_joined_generic: "Een lid is toegetreden",
    fam_org_activity_member_removed: "{{actor}} heeft {{target}} verwijderd",
    fam_org_activity_member_removed_generic:
      "{{actor}} heeft een lid verwijderd",
    fam_org_activity_member_left: "{{target}} heeft het gezin verlaten",
    fam_org_activity_member_left_generic: "Een lid is vertrokken",
    fam_org_activity_admin_transferred:
      "{{actor}} heeft het beheer overgedragen aan {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} heeft het beheer overgedragen",
    fam_org_activity_group_created: "{{actor}} heeft een groep aangemaakt",
    fam_org_activity_group_deleted: "{{actor}} heeft een groep verwijderd",
    fam_org_activity_filter_created: "{{actor}} heeft een filter aangemaakt",
    fam_org_activity_domain_shared:
      "{{actor}} heeft een domein gedeeld met {{target}}",
    fam_org_activity_domain_shared_generic:
      "{{actor}} heeft een domein gedeeld",
    fam_org_activity_retention_updated:
      "{{actor}} heeft het bewaarbeleid bijgewerkt",
    fam_org_activity_security_policy_updated:
      "{{actor}} heeft het beveiligingsbeleid bijgewerkt",
    fam_org_activity_security_notify_sent:
      "{{actor}} heeft een 2FA-herinnering naar leden gestuurd",
    fam_org_activity_invite_sent: "{{actor}} heeft {{target}} uitgenodigd",
    fam_org_activity_invite_sent_generic:
      "{{actor}} heeft een uitnodiging verzonden",
    fam_org_activity_invite_revoked:
      "{{actor}} heeft de uitnodiging voor {{target}} ingetrokken",
    fam_org_activity_invite_revoked_generic:
      "{{actor}} heeft een uitnodiging ingetrokken",
    fam_org_activity_storage_updated:
      "{{actor}} heeft de opslag voor {{target}} bijgewerkt",
    fam_org_activity_storage_updated_generic:
      "{{actor}} heeft de opslag bijgewerkt",
    fam_org_activity_events: "{{count}} gebeurtenissen",
    fam_org_activity_events_plural: "{{count}} gebeurtenissen",
    fam_org_activity_search_placeholder: "Activiteit zoeken...",
    fam_org_activity_all_events: "Alle gebeurtenissen",
    fam_org_activity_empty_title: "Nog geen activiteit",
    fam_org_activity_empty_desc:
      "Toetredende leden, beveiligingswijzigingen en beheeracties verschijnen hier.",
    fam_org_activity_cat_member_joins: "Toetredende leden",
    fam_org_activity_cat_security_changes: "Beveiligingswijzigingen",
    fam_org_activity_cat_filter_updates: "Filterupdates",
    fam_org_activity_cat_domain_sharing: "Domeindeling",
    fam_org_activity_cat_storage_changes: "Opslagwijzigingen",
    fam_org_activity_cat_invite_activity: "Uitnodigingsactiviteit",
    fam_org_activity_load_more: "Meer laden",
    fam_org_activity_load_failed: "Activiteit kon niet worden geladen",
    fam_org_filter_field_from: "Afzender",
    fam_org_filter_field_to: "Ontvanger",
    fam_org_filter_field_domain: "Domein",
    fam_org_filter_field_subject: "Onderwerp",
    fam_org_filter_field_ip: "Afzender-IP",
    fam_org_filter_action_trash: "Naar prullenbak verplaatsen",
    fam_org_filter_action_block: "Blokkeren",
    fam_org_filter_action_archive: "Archiveren",
    fam_org_filter_action_tag: "Label toevoegen",
    fam_org_filter_action_redirect: "Omleiden",
    fam_org_filter_disable: "Filter uitschakelen",
    fam_org_filter_enable: "Filter inschakelen",
    fam_org_filter_delete: "Filter verwijderen",
    fam_org_filters_heading: "Organisatiebrede filters",
    fam_org_filters_info_title: "Organisatiebrede filters",
    fam_org_filters_info_desc:
      "Regels voor de inkomende e-mail van je gezin. Aster Mail slaat deze regels op, maar past ze niet toe op berichten.",
    fam_org_filters_new: "Nieuw filter",
    fam_org_filters_subtitle:
      "Aster Mail slaat deze filters op, maar past ze niet toe op berichten.",
    fam_org_filters_modal_title: "Nieuw organisatiebreed filter",
    fam_org_filters_modal_desc:
      "Aster Mail slaat dit filter op, maar past het niet toe op berichten.",
    fam_org_filters_name_label: "Filternaam",
    fam_org_filters_name_placeholder: "bijv. Spamdomein blokkeren",
    fam_org_filters_condition_label: "Voorwaarde",
    fam_org_filters_condition_info_title: "Voorwaarde",
    fam_org_filters_condition_info_desc:
      "Kies welk deel van een inkomende e-mail moet overeenkomen (afzender, ontvanger, onderwerp, domein of afzender-IP) en de waarde om naar te zoeken. Aster Mail slaat dit filter op, maar past het niet toe op berichten.",
    fam_org_filters_field_from_option: "Afzender (van)",
    fam_org_filters_field_to_option: "Ontvanger (aan)",
    fam_org_filters_field_domain_option: "Domein",
    fam_org_filters_field_subject_option: "Onderwerp",
    fam_org_filters_field_ip_option: "Afzender-IP",
    fam_org_filters_value_placeholder: "waarde, domein, trefwoord...",
    fam_org_filters_action_label: "Actie",
    fam_org_filters_action_info_title: "Actie",
    fam_org_filters_action_info_desc:
      "Wat te doen met e-mail die aan de voorwaarde voldoet: naar de prullenbak verplaatsen, de afzender blokkeren, archiveren, labelen of omleiden naar een ander adres. Aster Mail slaat dit filter op, maar past het niet toe op berichten.",
    fam_org_filters_action_trash_option: "Naar prullenbak verplaatsen",
    fam_org_filters_action_block_option: "Afzender blokkeren",
    fam_org_filters_action_archive_option: "Archiveren",
    fam_org_filters_action_tag_option: "Label toevoegen",
    fam_org_filters_action_redirect_option: "Omleiden",
    fam_org_filters_cancel: "Annuleren",
    fam_org_filters_create: "Filter aanmaken",
    fam_org_filters_empty_title: "Geen organisatiebrede filters",
    fam_org_filters_empty_desc:
      "Filters die je voor je gezinsabonnement opslaat, verschijnen hier.",
    fam_org_filters_created: "Filter aangemaakt",
    fam_org_filters_deleted: "Filter verwijderd",
    fam_org_filters_load_failed: "Filters konden niet worden geladen",
    fam_org_filters_create_failed: "Het filter kon niet worden aangemaakt",
    fam_org_filters_update_failed: "Het filter kon niet worden bijgewerkt",
    fam_org_filters_delete_failed: "Het filter kon niet worden verwijderd",
    fam_org_domains_subtitle:
      "Deel aangepaste domeinen zodat gezinsleden er aliassen op kunnen aanmaken.",
    fam_org_domains_loading: "Laden...",
    fam_org_domains_empty_title: "Geen aangepaste domeinen in dit gezin",
    fam_org_domains_empty_desc:
      "Met aangepaste domeinen kunnen gezinsleden verzenden vanaf hun eigen @yourdomain.com-adressen.",
    fam_org_domains_add_domain: "Een domein toevoegen",
    fam_org_domains_verified: "Geverifieerd",
    fam_org_domains_unverified: "Niet geverifieerd",
    fam_org_domains_owned_by: "Eigendom van {{name}}",
    fam_org_domains_share: "Delen",
    fam_org_domains_share_enabled_title: "Delen met leden",
    fam_org_domains_share_disabled_title:
      "Verifieer eerst DKIM om delen in te schakelen",
    fam_org_domains_add_member_placeholder: "Een lid toevoegen...",
    fam_org_domains_add_btn: "Toevoegen",
    fam_org_domains_done: "Klaar",
    fam_org_domains_shared_with: "Momenteel gedeeld met",
    fam_org_domains_revoke: "Intrekken",
    fam_org_domains_shared: "Domein gedeeld",
    fam_org_domains_revoked: "Domeindeling ingetrokken",
    fam_org_domains_share_failed: "Het domein kon niet worden gedeeld",
    fam_org_domains_revoke_failed:
      "De domeindeling kon niet worden ingetrokken",
    fam_org_domains_load_failed: "Domeinen konden niet worden geladen",
    fam_org_2fa_banner:
      "{{count}} leden hebben tweefactorauthenticatie niet ingeschakeld",
    fam_org_2fa_banner_plural: "{{count}} leden hebben 2FA niet ingeschakeld",
    fam_org_2fa_send_reminder: "Herinnering verzenden",
    fam_org_2fa_sending: "Verzenden...",
    fam_org_2fa_reminder_sent: "Herinnering verzonden",
    fam_org_2fa_reminder_sent_toast:
      "Herinnering verzonden naar {{count}} leden",
    fam_org_2fa_reminder_sent_toast_one:
      "Herinnering verzonden naar {{count}} lid",
    fam_org_2fa_reminder_rate_limited:
      "Er is onlangs al een herinnering verzonden. Je kunt over 24 uur een nieuwe sturen.",
    fam_org_2fa_reminder_failed: "De herinnering kon niet worden verzonden",
    fam_org_2fa_dismiss: "Sluiten",
    fam_org_2fa_summary:
      "{{withCount}} van {{total}} leden hebben 2FA ingeschakeld",
    fam_org_sec_require_2fa: "Tweefactorauthenticatie verplichten",
    fam_org_sec_require_2fa_desc:
      "Alle leden moeten 2FA inschakelen om toegang te krijgen tot hun account",
    fam_org_sec_require_2fa_info_title: "Tweefactorauthenticatie verplichten",
    fam_org_sec_require_2fa_info_desc:
      "Leden worden gevraagd tweefactorauthenticatie in te stellen en hebben geen toegang tot hun postvak totdat ze dat doen. Sterk aanbevolen voor elk gezinsabonnement.",
    fam_org_sec_active: "Actief",
    fam_org_sec_grace: "Respijtperiode voor nieuwe leden",
    fam_org_sec_grace_desc:
      "Aantal dagen voordat 2FA wordt afgedwongen na toetreding",
    fam_org_sec_grace_info_title: "Respijtperiode voor nieuwe leden",
    fam_org_sec_grace_info_desc:
      "Hoeveel dagen een nieuw toegetreden lid het account kan gebruiken voordat 2FA verplicht wordt. Zet op 0 om het meteen bij toetreding te vereisen.",
    fam_org_sec_days: "dagen",
    fam_org_sec_max_sessions: "Maximaal aantal actieve sessies per lid",
    fam_org_sec_max_sessions_desc:
      "Beperk gelijktijdige aanmeldingen op apparaten. Laat leeg voor geen limiet.",
    fam_org_sec_max_sessions_info_title:
      "Maximaal aantal actieve sessies per lid",
    fam_org_sec_max_sessions_info_desc:
      "Het maximale aantal apparaten of browsers waarop een lid tegelijk aangemeld kan zijn. Wanneer de limiet wordt overschreden, wordt de oudste sessie afgemeld.",
    fam_org_sec_no_limit: "Geen limiet",
    fam_org_sec_sessions: "sessies",
    fam_org_sec_auto_signout: "Automatisch afmelden na",
    fam_org_sec_auto_signout_desc: "Meld leden af na N uur inactiviteit.",
    fam_org_sec_auto_signout_info_title: "Automatisch afmelden na",
    fam_org_sec_auto_signout_info_desc:
      "Meld leden automatisch af na dit aantal uur zonder activiteit, zodat ze zich opnieuw moeten aanmelden. Laat leeg om nooit te verlopen.",
    fam_org_sec_never: "Nooit",
    fam_org_sec_hours: "uur",
    fam_org_sec_saving: "Opslaan...",
    fam_org_sec_loading: "Laden...",
    fam_org_sec_compliance: "Naleving door leden",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Geen 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} actieve sessies",
    fam_org_sec_session_count_plural: "{{count}} actieve sessies",
    fam_org_sec_no_sessions: "Geen actieve sessies",
    fam_org_sec_last_seen: "laatst gezien {{time}}",
    fam_org_sec_never_signed_in: "Nooit aangemeld",
    fam_org_sec_load_failed:
      "Beveiligingsinstellingen konden niet worden geladen",
    fam_org_sec_save_failed: "Wijzigingen konden niet worden opgeslagen",
    fam_org_ret_intro:
      "Stel in hoeveel dagen e-mail in Prullenbak en Spam blijft voordat die definitief wordt verwijderd. Als je een veld leeg laat, stelt het gezinsabonnement geen limiet in. De limieten gelden alleen als 'Afdwingen voor alle leden' aanstaat.",
    fam_org_ret_loading: "Laden...",
    fam_org_ret_trash: "Prullenbak",
    fam_org_ret_trash_hint: "Verwijderde mail automatisch wissen",
    fam_org_ret_trash_info:
      "Berichten worden permanent verwijderd dit aantal dagen nadat ze naar de prullenbak zijn verplaatst.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint: "Spam automatisch verwijderen (standaard 30 dagen)",
    fam_org_ret_spam_info:
      "Berichten in Spam worden na dit aantal dagen gewist. De meeste providers hanteren standaard 30.",
    fam_org_ret_sent: "Verzonden",
    fam_org_ret_sent_hint: "Opgeslagen, maar niet afgedwongen",
    fam_org_ret_sent_info:
      "Aster Mail slaat deze limiet op, maar verwijdert daardoor geen verzonden e-mail.",
    fam_org_ret_all_mail: "Alle mail",
    fam_org_ret_all_mail_hint: "Opgeslagen, maar niet afgedwongen",
    fam_org_ret_all_mail_info:
      "Aster Mail slaat deze limiet op, maar verwijdert daardoor geen e-mail.",
    fam_org_ret_off: "Uit",
    fam_org_ret_days: "dagen",
    fam_org_ret_enforce: "Afdwingen voor alle leden",
    fam_org_ret_enforce_info_title: "Afdwingen voor alle leden",
    fam_org_ret_enforce_info_desc:
      "Als deze instelling aanstaat, gelden de limieten voor Prullenbak en Spam voor je account en vraagt Aster Mail leden om ze te accepteren. De limieten gaan 7 dagen nadat een lid ze accepteert in. Als de instelling uitstaat, slaat Aster Mail de limieten op, maar past ze op geen enkel account toe.",
    fam_org_ret_enforce_on_desc:
      "Aan. De limieten voor Prullenbak en Spam gelden voor je account en voor leden die ze accepteren.",
    fam_org_ret_enforce_off_desc:
      "Uit. Aster Mail slaat deze limieten op, maar past ze op geen enkel account toe.",
    fam_org_ret_saving: "Opslaan...",
    fam_org_ret_confirm_title: "Bewaarbeleid voor alle leden afdwingen?",
    fam_org_ret_confirm_body:
      "E-mail in Prullenbak en Spam die ouder is dan deze limieten wordt definitief uit je account verwijderd. Als iemand lid wordt van je gezinsabonnement, vraagt Aster Mail die persoon om de limieten te accepteren, die 7 dagen later voor diens account ingaan. Je kunt verwijderde e-mail niet herstellen.",
    fam_org_ret_confirm_cancel: "Annuleren",
    fam_org_ret_confirm_action: "Afdwingen voor alle leden",
    fam_org_ret_load_failed: "Bewaarinstellingen konden niet worden geladen",
    fam_org_ret_save_failed: "Wijzigingen konden niet worden opgeslagen",
    controlled_by_family_admin: "Beheerd door een familiebeheerder",
    fam_consent_title: "Toestemming van leden vereist",
    fam_consent_body:
      "Deze wijziging geldt voor je hele gezinsabonnement. Er wordt een toestemmingsverzoek gestuurd aan {{count}} lid/leden. De wijziging treedt pas in werking als alle leden hebben ingestemd.",
    fam_consent_cancel: "Annuleren",
    fam_consent_send: "Toestemmingsverzoek versturen",
    fam_consent_sent_toast: "Toestemmingsverzoek verstuurd aan alle leden",
    fam_consent_send_failed: "Toestemmingsverzoek kon niet worden verstuurd",
    fam_consent_banner:
      "Wijzigingen van je gezinsbeheerder wachten op je goedkeuring: {{count}}",
    fam_consent_member_title: "Toestemmingsverzoeken van beheerder",
    fam_consent_member_from: "Gevraagd door {{name}}",
    fam_consent_member_accept: "Accepteren",
    fam_consent_member_decline: "Weigeren",
    fam_consent_member_accepted_toast: "Wijziging geaccepteerd",
    fam_consent_member_declined_toast: "Wijziging geweigerd",
    family_rule_join:
      "Dit gezinsabonnement verwijdert oude mail definitief uit Prullenbak en Spam. Als je deelneemt, accepteer je deze limieten voor je account.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Geen limiet ingesteld door het gezinsabonnement",
    family_rule_changed:
      "De verwijderregel van het gezin is gewijzigd. Bekijk de nieuwe limieten voordat je doorgaat.",
    family_rule_claim_title: "Bekijk de verwijderregel van het gezin",
    family_rule_claim_body:
      "Dit gezinsabonnement verwijdert oude mail definitief uit Prullenbak en Spam. Als je doorgaat, accepteer je deze limieten voor je nieuwe account.",
    family_rule_claim_accept: "Accepteren en doorgaan",
    fam_rule_question_title: "Verwijderregel van je gezinsabonnement",
    fam_rule_question_body:
      "Je gezinsbeheerder heeft limieten ingesteld voor e-mail in Prullenbak en Spam. Als je accepteert, wordt e-mail die ouder is dan deze limieten definitief uit je account verwijderd, vanaf 7 dagen nadat je hebt geaccepteerd. Dit geldt ook voor e-mail die je al hebt.",
    fam_rule_question_earlier:
      "De limieten die je eerder hebt geaccepteerd, gelden tot 7 dagen nadat je de nieuwe accepteert.",
    fam_rule_question_decline:
      "Als je weigert, gelden alleen je eigen limieten. Die kunnen korter zijn dan die van het gezin, en dan wordt mail eerder verwijderd.",
    fam_rule_accepted_toast: "Verwijderregel geaccepteerd",
    fam_rule_declined_toast:
      "Verwijderregel geweigerd. Je eigen limieten gelden.",
    fam_rule_wait_title: "Verwijderregel gaat in op {{date}}",
    fam_rule_wait_body:
      "Je hebt deze limieten geaccepteerd. Vanaf {{date}} wordt oudere e-mail in Prullenbak en Spam volgens deze regel definitief uit je account verwijderd.",
    fam_rule_wait_note:
      "Als je annuleert, gaat deze regel niet in en blijven de limieten gelden die vandaag voor je account gelden. Die kunnen korter zijn dan de limieten van het gezin, en dan wordt e-mail eerder verwijderd.",
    fam_rule_decline_waiting:
      "Als je weigert, gaat de regel die je eerder hebt geaccepteerd niet in en blijven de limieten gelden die vandaag voor je account gelden. Die kunnen korter zijn dan de limieten van het gezin, en dan wordt e-mail eerder verwijderd.",
    fam_rule_wait_cancel: "Regel annuleren",
    fam_rule_canceled_toast: "Verwijderregel geannuleerd",
    fam_rule_decline_keeps:
      "Als je weigert, blijven de limieten gelden die je eerder hebt geaccepteerd.",
    fam_rule_decline_legacy:
      "Voor je account gelden al limieten van het gezinsabonnement. Als je weigert, gelden in plaats daarvan je eigen limieten. Die kunnen korter zijn dan die van het gezin, en dan wordt e-mail eerder verwijderd.",
    fam_rule_declined_earlier_toast:
      "Verwijderregel geweigerd. De limieten die je eerder hebt geaccepteerd, blijven gelden.",
    fam_consent_retention_warning:
      "Als deze wijziging wordt toegepast, wordt e-mail in Prullenbak en Spam die ouder is dan de nieuwe limieten definitief uit je account verwijderd, ook e-mail die je al hebt. Het verwijderen begint 7 dagen nadat de wijziging is toegepast.",
    fam_consent_retention_binds:
      "Als deze wijziging wordt toegepast, gelden de limieten van het gezin voor Prullenbak en Spam voor jou, ook als je ze eerder hebt geweigerd. E-mail die ouder is dan die limieten wordt dan definitief uit je account verwijderd.",
    fam_consent_not_enforced:
      "{{name}}: deze instelling wordt opgeslagen, maar Aster Mail dwingt die niet af.",
    fam_consent_filter_not_enforced:
      "Dit filter wordt opgeslagen, maar Aster Mail past het niet toe op inkomende e-mail.",
    fam_consent_unknown_title: "Gevraagde wijziging van je gezinsabonnement",
    fam_consent_unreadable:
      "Aster Mail kan de details van deze wijziging niet tonen, dus je kunt die niet accepteren. Je kunt de wijziging wel weigeren.",
    fam_consent_filter_type: "Type",
    fam_consent_filter_allow: "Toestaan",
    fam_consent_filter_scope: "Geldt voor",
    fam_consent_filter_scope_all: "Iedereen in het gezin",
    fam_consent_filter_scope_members: "Alleen leden",
    fam_consent_answer_failed:
      "Je antwoord kan niet worden opgeslagen. Probeer het opnieuw.",
    fam_consent_change: "{{name}}: van {{old}} naar {{new}}",
    fam_consent_note: "Opmerking van de beheerder: {{note}}",
    fam_consent_withdrawn:
      "Dit verzoek is ingetrokken. Je hoeft niet te antwoorden.",
    fam_consent_changed:
      "Dit verzoek is gewijzigd. Bekijk het en antwoord opnieuw.",
    fam_consent_gone: "Dit verzoek is al afgehandeld of verlopen.",
    fam_consent_imap: "IMAP- en SMTP-toegang",
    fam_consent_forwarding: "Doorsturen naar externe adressen blokkeren",
    fam_ret_member_answers:
      "Antwoorden van leden: {{accepted}} geaccepteerd, {{waiting}} in afwachting, {{declined}} geweigerd",
    fam_ret_save_withdraws:
      "Als je hier een wijziging opslaat, wordt elk open toestemmingsverzoek voor deze limieten ingetrokken.",
    fam_org_event_consent_request_cancelled: "Toestemmingsverzoek ingetrokken",
    fam_org_activity_consent_request_cancelled:
      "Een toestemmingsverzoek is ingetrokken na een actie van {{actor}}",
    fam_ret_unsaved_consent:
      "Wijzigingen vereisen toestemming van leden vóór opslaan",
    fam_ret_request_consent: "Toestemming aanvragen",
    fam_consent_retention_desc:
      "Gegevensretentiebeleid bijwerken dat alle ledenaccounts betreft",
    fam_consent_filter_create_desc:
      "Een filterregel voor alle leden van de organisatie toevoegen",
    fam_consent_filter_enable_desc:
      "Een filterregel voor alle leden van de organisatie inschakelen",
    fam_consent_security_desc:
      "Beveiligingsbeleid bijwerken dat alle ledenaccounts betreft",
    fam_org_member_storage_updated: "Opslag bijgewerkt",
    fam_org_member_save: "Opslaan",
    fam_org_member_cancel: "Annuleren",
    fam_org_member_no_2fa: "Geen 2FA",
    fam_org_member_last_seen: "Laatst gezien {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB resterend in pool",
    fam_org_time_never_seen: "Nooit gezien",
    fam_org_time_just_now: "zojuist",
    fam_org_time_minutes: "{{count}} minuten geleden",
    fam_org_time_hour: "{{count}} uur geleden",
    fam_org_time_hours: "{{count}} uur geleden",
    fam_org_time_yesterday: "Gisteren",
    fam_org_time_days: "{{count}} dagen geleden",
    fam_org_time_month: "{{count}} maand geleden",
    fam_org_time_months: "{{count}} maanden geleden",
    fam_org_time_year: "{{count}} jaar geleden",
    fam_org_time_years: "{{count}} jaar geleden",
    fam_org_time_today: "vandaag",
    fam_org_time_one_day_ago: "1 dag geleden",
    fam_org_grace_banner:
      "Je gezinsabonnement verloopt op {{date}}. Verleng het om toegang te behouden.",
    fam_org_grace_banner_expired:
      "Je gezinsabonnement is op {{date}} verlopen. Verleng het om je toegang te herstellen.",
    fam_org_grace_banner_soon:
      "Je gezinsabonnement verloopt binnenkort. Verleng het om toegang te behouden.",
    fam_org_cancelled_banner:
      "Je gezinsabonnement is geannuleerd. Leden verliezen hun toegang.",
    fam_org_manage_billing: "Facturering beheren",
    fam_org_heading: "Gezin",
    fam_org_status_active: "Actief",
    fam_org_status_expiring: "Verloopt binnenkort",
    fam_org_status_expired: "Verlopen",
    fam_org_status_cancelled: "Geannuleerd",
    fam_org_members_count:
      "{{used}} van {{max}} plekken gebruikt, {{count}} plekken beschikbaar",
    fam_org_members_count_plural:
      "{{used}} van {{max}} plaatsen bezet, {{seats}} plaatsen beschikbaar",
    fam_seats_breakdown:
      "{{members}} leden, {{invites}} uitnodigingen, {{reserved}} gereserveerde adressen",
    fam_org_setting_up: "Je gezinsabonnement wordt ingesteld...",
    fam_org_refresh: "Vernieuwen",
    fam_org_checklist_title: "Aan de slag met je gezinsabonnement",
    fam_org_checklist_subscribe: "Neem een gezinsabonnement",
    fam_org_checklist_invite: "Nodig je eerste lid uit",
    fam_org_checklist_security: "Beveiligingsinstellingen bekijken",
    fam_org_back_to_family: "Gezin",
    fam_org_section_people: "Personen",
    fam_org_section_controls: "Beheer",
    fam_org_meter_seats: "Plaatsen",
    fam_org_meter_assigned: "Toegewezen opslag",
    fam_org_unassigned_value: "{{size}} niet toegewezen",
    fam_org_you_manage: "Jij beheert dit abonnement",
    fam_org_you_are_member: "Je bent lid van dit abonnement",
    fam_org_leave_desc: "Je account uit dit gezinsabonnement verwijderen",
    fam_org_invite_title: "Iemand uitnodigen",
    fam_org_row_members_desc: "Nodig mensen uit en beheer hun opslag",
    fam_org_row_kids_desc: "Maak adressen voor kinderen",
    fam_org_row_shared_desc: "Postvakken die meerdere leden kunnen gebruiken",
    fam_org_row_groups_desc: "Adressen die bij meerdere leden bezorgen",
    fam_org_row_filters_desc: "Regels voor de mail van elk lid",
    fam_org_row_domains_desc: "Eigen domeinen die met leden worden gedeeld",
    fam_org_row_security_desc:
      "Vereisten voor tweestapsverificatie en inloggen",
    fam_org_row_retention_desc: "Hoe lang de mail van het gezin wordt bewaard",
    fam_org_row_activity_desc: "Recente wijzigingen in het gezinsabonnement",
    fam_org_n_members: "{{count}} leden",
    fam_org_n_members_one: "{{count}} lid",
    fam_org_n_members_other: "{{count}} leden",
    fam_org_n_invites: "{{count}} uitnodigingen",
    fam_org_n_invites_one: "{{count}} uitnodiging",
    fam_org_n_invites_other: "{{count}} uitnodigingen",
    fam_org_n_reserved: "{{count}} gereserveerde adressen",
    fam_org_n_reserved_one: "{{count}} gereserveerd adres",
    fam_org_n_reserved_other: "{{count}} gereserveerde adressen",
    fam_org_assigned_of_total: "{{used}} van {{total}} toegewezen",
    fam_org_stat_members: "Leden",
    fam_org_stat_storage_used: "Gebruikte opslag",
    fam_org_stat_unassigned: "Niet toegewezen",
    fam_org_stat_seats_available: "{{count}} plekken beschikbaar",
    fam_org_stat_seats_available_plural: "{{count}} plaatsen beschikbaar",
    fam_org_stat_pending: "{{count}} in behandeling",
    fam_org_stat_of_total: "van {{total}} totaal",
    fam_org_preview_more: "+{{count}} meer",
    fam_org_preview_owner: "Eigenaar",
    fam_org_preview_manage: "Beheren",
    fam_org_summary_security: "Beveiliging",
    fam_org_summary_checking: "Naleving controleren...",
    fam_org_summary_all_2fa: "Alle leden hebben 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} hebben 2FA",
    fam_org_seats_full_notice:
      "Alle 2 plaatsen zijn in gebruik. Upgrade naar het Gezinsabonnement voor maximaal 6 leden.",
    fam_org_upgrade: "Upgraden",
    fam_org_manage_billing_plan:
      "Facturering en abonnementswijzigingen beheren",
    fam_org_no_members_title: "Nog geen leden",
    fam_org_no_members_desc:
      "Nodig iemand uit om dit gezinsabonnement te delen",
    fam_org_members_info_title: "Leden",
    fam_org_members_info_desc:
      "Iedereen in je gezinsabonnement. Elk lid krijgt een eigen, afzonderlijk versleuteld account. Als eigenaar kun je mensen uitnodigen, de opslagtoewijzing per lid instellen, het eigenaarschap overdragen of leden verwijderen.",
    fam_org_add_member: "Lid toevoegen",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Trek eerst de bestaande link in",
    fam_org_storage_used_label: "{{size}} gebruikt",
    fam_org_storage_remaining_label: "{{size}} resterend",
    fam_org_invite_cancel: "Annuleren",
    fam_org_invite_allocated: "{{count}} GB toegewezen",
    fam_org_invite_sent_ago: "verzonden {{time}}",
    fam_org_wizard_welcome: "Welkom bij je gezinsabonnement",
    fam_org_wizard_setup_desc: "Installatiewizard voor gezinsabonnement",
    fam_org_wizard_storage_summary:
      "{{storage}} gedeelde opslag - tot {{count}} leden",
    fam_org_wizard_feat_members: "Leden",
    fam_org_wizard_feat_members_desc:
      "Nodig tot {{count}} mensen uit, stel opslag per lid in",
    fam_org_wizard_feat_security: "Beveiliging",
    fam_org_wizard_feat_security_desc:
      "Vereis 2FA, beperk sessies, blokkeer doorsturen",
    fam_org_wizard_feat_groups: "Groepen",
    fam_org_wizard_feat_groups_desc:
      "Stuur e-mail naar meerdere leden tegelijk",
    fam_org_wizard_feat_filters: "Filters",
    fam_org_wizard_feat_filters_desc:
      "Organisatiebrede blokkeer-, archiveer- en labelregels",
    fam_org_wizard_feat_domains: "Domeinen",
    fam_org_wizard_feat_domains_desc: "Deel aangepaste domeinen tussen leden",
    fam_org_wizard_feat_retention: "Bewaartermijn",
    fam_org_wizard_feat_retention_desc:
      "Verwijder prullenbak, spam en oude mail automatisch",
    fam_org_wizard_not_now: "Niet nu",
    fam_org_wizard_get_started: "Aan de slag",
    fam_org_wizard_invite_title: "Nodig je eerste lid uit",
    fam_org_wizard_invite_desc:
      "Ze ontvangen een e-mail met een link om deel te nemen.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Opslag voor dit lid",
    fam_org_wizard_pool_remaining: "{{count}} GB resterend in pool",
    fam_org_wizard_back: "Terug",
    fam_org_wizard_skip: "Voorlopig overslaan",
    fam_org_wizard_send_invite: "Uitnodiging verzenden",
    fam_org_wizard_done_title_sent:
      "Uitnodiging verzonden. Verken je abonnement.",
    fam_org_wizard_done_title: "Verken je gezinsabonnement",
    fam_org_wizard_done_desc_sent:
      "Uitnodiging verzonden naar {{email}}. Ze hebben 7 dagen om te accepteren.",
    fam_org_wizard_done_desc:
      "Hier is alles wat je via de tabbladen hierboven kunt instellen.",
    fam_org_wizard_invite_sent_to: "Uitnodiging verzonden naar {{email}}",
    fam_org_wizard_grid_security: "Beveiliging",
    fam_org_wizard_grid_security_desc:
      "Vereis 2FA en stel sessielimieten in voor alle leden",
    fam_org_wizard_grid_groups: "Groepen",
    fam_org_wizard_grid_groups_desc:
      "Maak gedeelde postvakken die naar meerdere leden routeren",
    fam_org_wizard_grid_filters: "Filters",
    fam_org_wizard_grid_filters_desc:
      "Blokkeer afzenders en pas regels toe op alle postvakken van leden",
    fam_org_wizard_grid_domains: "Domeinen",
    fam_org_wizard_grid_domains_desc:
      "Deel een aangepast domein zodat leden ervan kunnen verzenden",
    fam_org_wizard_grid_retention: "Bewaartermijn",
    fam_org_wizard_grid_retention_desc:
      "Stel schema's voor automatisch verwijderen in voor prullenbak, spam en verzonden mail",
    fam_org_wizard_grid_activity: "Activiteitenlogboek",
    fam_org_wizard_grid_activity_desc:
      "Bekijk elke beheerdersactie: uitnodigingen, verwijderingen, beleidswijzigingen",
    fam_org_wizard_done: "Klaar",
    fam_org_plan_upgraded: "Abonnement geüpgraded",
    fam_org_invalid_email: "Voer een geldig e-mailadres in",
    fam_org_invalid_storage: "Voer een opslagruimte van minstens 1 GB in",
    fam_org_invite_revoked_toast: "Uitnodiging ingetrokken",
    fam_org_member_removed_toast: "Lid verwijderd",
    fam_org_admin_transferred_toast: "Beheerder overgedragen",
    title: "Instellingen",
    account_recovery_title: "Accountherstel",
    account_recovery_desc:
      "Methoden waarmee je weer toegang krijgt tot je account en je versleutelde gegevens ontgrendelt als je je wachtwoord vergeet.",
    recovery_status_protected: "Volledig herstel beschermd",
    recovery_status_protected_desc:
      "Je hebt een methode voor gegevensherstel. Als je je wachtwoord vergeet, verlies je je versleutelde e-mail niet.",
    recovery_status_at_risk: "Risico: geen offline herstelmethode",
    recovery_status_at_risk_desc:
      "Zonder herstelcodes wordt je versleutelde e-mail permanent vergrendeld als je je wachtwoord vergeet.",
    recovery_codes_row: "Herstelcodes",
    recovery_codes_row_desc:
      "Zes eenmalige codes die je account en alle versleutelde gegevens herstellen.",
    recovery_codes_generate: "Codes genereren",
    recovery_codes_regenerate: "Codes opnieuw genereren",
    recovery_codes_regenerate_warning:
      "Je huidige codes werken niet meer zodra je nieuwe ophaalt.",
    recovery_codes_show: "Codes tonen",
    recovery_codes_get_new_title: "Nieuwe herstelcodes ophalen?",
    recovery_codes_confirm_title: "Bevestig dat jij het bent",
    recovery_codes_confirm_desc:
      "Voer je wachtwoord in om je herstelcodes te zien.",
    recovery_codes_title: "Je herstelcodes",
    recovery_codes_status:
      "Aangemaakt op {{date}}. Nog {{remaining}} van {{total}} over.",
    recovery_codes_short_notice:
      "Je herstelcodes hebben een ouder, korter formaat. Ze werken nog steeds. Haal voor betere bescherming nieuwe codes op wanneer het jou uitkomt.",
    recovery_codes_mismatch_notice:
      "Je opgeslagen herstelcodes komen niet overeen met dit account, waardoor je herstelback-up niet kan worden bijgewerkt. Haal nieuwe codes op om dit te verhelpen. Tot die tijd verandert er niets.",
    recovery_codes_unconfirmed_notice:
      "Je nieuwe herstelcodes zijn niet bevestigd, dus vertrouw niet op een opgeslagen kopie. Vraag nieuwe codes aan en voer je wachtwoord in om af te ronden.",
    recovery_codes_low:
      "Je hebt nog maar weinig herstelcodes. Haal nieuwe codes op zodat je niet buitengesloten raakt.",
    recovery_codes_used: "Gebruikt",
    recovery_codes_unavailable:
      "Je codes staan niet op dit apparaat. Haal nieuwe codes op om ze te zien.",
    recovery_method_active: "Actief",
    recovery_method_not_set: "Niet ingesteld",
    recovery_codes_saved_confirm:
      "Sla de nieuwe codes op voordat je dit venster sluit. Ze worden maar één keer getoond.",
    recovery_codes_saved_checkbox:
      "Ik heb mijn herstelcodes op een veilige plek opgeslagen.",
    recovery_codes_backup_ahead:
      "Je herstelcodes konden niet worden opgeslagen, omdat dit apparaat een nieuwere herstelback-up heeft dan de server. Neem contact op met support.",
    recovery_codes_archived_pending:
      "Je herstelcodes konden niet worden opgeslagen, omdat oudere sleutels van je account tijdens het opslaan zijn gewijzigd. Probeer het opnieuw.",
    recovery_codes_archived_rate_limited:
      "Je account heeft de limiet voor pogingen met herstelcodes bereikt. Wacht 30 minuten en probeer het dan opnieuw.",
    recovery_codes_archived_kept:
      "Je huidige herstelcodes kunnen sommige oudere sleutels van je account niet openen. Als je toegang tot oudere e-mail wilt houden, herstel je die sleutels met de codes die je eerder hebt bewaard en maak je daarna nieuwe codes.",
    recovery_codes_save_failed:
      "Je herstelcodes konden niet op de server worden opgeslagen. Probeer het opnieuw.",
    recovery_codes_required_save_desc:
      "Bewaar deze nieuwe codes op een veilige plek. Ze werken pas nadat je in de volgende stap je wachtwoord hebt bevestigd. Tot die tijd blijven je huidige codes werken.",
    recovery_codes_required_verify_desc:
      "Voer je wachtwoord in om je nieuwe codes te gaan gebruiken. Daarna werken je vorige codes niet meer.",
    recovery_codes_required_action: "Codes vervangen",
    recovery_codes_required_done: "Je nieuwe herstelcodes zijn actief.",
    recovery_codes_already_replaced:
      "Je herstelcodes zijn al vervangen op een ander apparaat.",
    legacy_phrase_row: "Herstelzin (verouderd)",
    legacy_phrase_row_desc:
      "Je bestaande herstelzin blijft geldig. Voortaan worden herstelcodes gebruikt.",
    recovery_email_row_moved_hint:
      "De instellingen voor het herstel-e-mailadres zijn verplaatst naar Beveiliging > Accountherstel",
    phrase_wrap_save_failed:
      "Je herstelzin kon niet op de server worden opgeslagen. Probeer het opnieuw.",
    general: "Algemeen",
    account: "Account",
    appearance: "Uiterlijk",
    security: "Beveiliging",
    security_description: "Privacy- en beveiligingsvoorkeuren",
    notifications: "Meldingen",
    notifications_denied_help:
      "Meldingen worden geblokkeerd door je browser. Schakel ze in via de site-instellingen van je browser om ze aan te zetten.",
    preferences: "Voorkeuren",
    compose: "Opstellen",
    templates: "Sjablonen",
    feedback: "Feedback",
    feedback_description: "Laat ons weten hoe we kunnen verbeteren",
    language: "Taal",
    language_description: "Kies je voorkeurstaal",
    theme: "Thema",
    theme_description: "Selecteer je voorkeurskleurenschema",
    theme_light: "Licht",
    theme_dark: "Donker",
    theme_system: "Systeem",
    color_theme: "Kleurthema",
    color_theme_description:
      "Kies een vooraf ingesteld kleurenpalet voor de app",
    color_theme_default: "Standaard",
    color_theme_purple: "Paars",
    color_theme_green: "Groen",
    color_theme_rose: "Roze",
    color_theme_orange: "Oranje",
    color_theme_teal: "Turquoise",
    color_theme_indigo: "Indigo",
    color_theme_amber: "Amber",
    color_theme_cyan: "Cyaan",
    color_theme_slate: "Leisteen",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Limoen",
    color_theme_fuchsia: "Fuchsia",
    custom_theme_title: "Aangepast thema",
    fonts_title: "Lettertypen",
    fonts_description:
      "Kies de lettertypen die je ziet in de app, in je e-mail en tijdens het schrijven",
    fill_all_icons: "Alle pictogrammen vullen",
    fill_all_icons_description: "Gebruik gevulde pictogrammen in de hele app.",
    senders_title: "Afzenders",
    addons_and_payments_title: "Add-ons en betalingen",
    your_referrals_title: "Jouw verwijzingen",
    name_and_photo_title: "Naam en foto",
    reading_messages_title: "Berichten lezen",
    export_contents_title: "Wat is inbegrepen",
    custom_theme_description: "Stel je eigen kleurenpalet samen",
    custom_theme_colors_title: "Themakleuren",
    custom_theme_color_label: "Basiskleur",
    language_format_title: "Taal & notatie",
    custom_theme_active: "Momenteel toegepast",
    custom_theme_inactive:
      "Kies een kleur om je aangepaste thema toe te passen",
    custom_theme_role_accent: "Accentkleur",
    custom_theme_role_accent_hover: "Accentkleur (bij aanwijzen)",
    custom_theme_role_background: "Achtergrond",
    custom_theme_role_background_secondary: "Achtergrond (secundair)",
    custom_theme_role_sidebar: "Zijbalk",
    custom_theme_role_text: "Tekst",
    custom_theme_role_text_secondary: "Tekst (secundair)",
    custom_theme_role_border: "Rand",
    custom_theme_reset_role: "Terugzetten naar automatisch",
    custom_theme_reset_all: "Alles terugzetten naar automatisch",
    font_choice_title: "Lettertype",
    font_choice_description:
      "Kies het lettertype dat in de hele app wordt gebruikt",
    font_option_default: "Aster-standaard",
    font_option_system: "Systeeminterface",
    writing_font_title: "Schrijflettertype",
    writing_font_description:
      "Lettertype dat je ziet tijdens het schrijven. Het verandert niet wat ontvangers zien.",
    email_font_choice_title: "Lettertype voor e-mails",
    email_font_choice_description: "Lettertype voor het lezen van e-mails",
    email_font_option_match_app: "Zelfde als app",
    email_address: "E-mailadres",
    email_address_description: "Je primaire e-mailadres",
    display_name: "Weergavenaam",
    display_name_description: "Naam getoond aan ontvangers",
    signature: "Handtekening",
    signature_description: "Instellingen voor e-mailhandtekening",
    signature_disabled: "Uitgeschakeld",
    signature_enabled: "Ingeschakeld",
    signature_custom: "Aangepast",
    custom_signature: "Aangepaste handtekening",
    time_zone: "Tijdzone",
    time_zone_description:
      "Tijdzone waarin e-mailtijden op al je apparaten worden weergegeven",
    time_zone_auto: "Automatisch (tijdzone van apparaat)",
    time_zone_search_placeholder: "Zoek een stad of regio",
    time_zone_no_results: "Geen overeenkomende tijdzones",
    time_zone_show_all: "Alle tijdzones tonen",
    date_format: "Datumnotatie",
    date_format_description: "Hoe datums worden weergegeven",
    calendar_invitations: "Agenda-uitnodigingen",
    calendar_invitations_description:
      "Kies wanneer een uitnodiging aan je agenda wordt toegevoegd",
    calendar_invitations_when_responding: "Wanneer je reageert",
    calendar_invitations_on_open: "Wanneer je de uitnodiging opent",
    week_starts_on: "Eerste dag van de week",
    week_starts_on_description:
      "Kies de dag waarmee de week begint in datumkiezers en in Aster Calendar",
    density: "Dichtheid",
    density_description: "Pas de afstand tussen items aan",
    density_comfortable: "Comfortabel",
    density_compact: "Compact",
    auto_save_drafts: "Concepten automatisch opslaan",
    desktop_notifications: "Bureaubladmeldingen",
    desktop_notifications_description: "Ontvang meldingen voor nieuwe e-mails",
    email_notifications: "E-mailmeldingen",
    email_notifications_description: "Ontvang e-mailoverzichten",
    sound: "Geluid",
    sound_description: "Geluid afspelen bij nieuwe e-mails",
    two_factor_auth: "Tweefactorauthenticatie",
    two_factor_auth_description: "Voeg een extra beveiligingslaag toe",
    encryption_keys: "Versleutelingssleutels",
    encryption_keys_description:
      "Je versleutelingssleutels worden veilig in het geheugen opgeslagen",
    end_to_end_encryption: "End-to-end-versleuteling",
    always_on: "Altijd aan",
    your_encryption_key: "Je OpenPGP-sleutel",
    key_fingerprint: "Verificatiecode",
    external_key_title: "Je eigen OpenPGP-sleutel",
    external_key_description:
      "Importeer een sleutel die je al in andere apps gebruikt. Aster Mail gebruikt hem om e-mail te lezen die met die sleutel is versleuteld, en als je hem publiceert, kunnen mensen buiten Aster hem vinden.",
    external_key_none: "Je hebt geen sleutel geïmporteerd.",
    external_key_import: "Sleutel importeren",
    external_key_import_title: "Je OpenPGP-sleutel importeren",
    external_key_import_description:
      "Kies het bestand met je privésleutel. Aster Mail versleutelt de sleutel met je accountsleutels voordat hij dit apparaat verlaat.",
    external_key_file_label: "Sleutelbestand",
    external_key_choose_file: "Bestand kiezen",
    external_key_passphrase_label: "Wachtwoordzin van de sleutel",
    external_key_passphrase_hint:
      "Als je sleutel een wachtwoordzin heeft, voer je die hier in. Aster Mail slaat hem niet op.",
    external_key_check: "Doorgaan",
    external_key_review_title: "Je sleutel controleren",
    external_key_review_description:
      "Controleer deze gegevens voordat je de sleutel importeert.",
    external_key_algorithm: "Algoritme",
    external_key_expiry: "Verloopt",
    external_key_never_expires: "Verloopt nooit",
    external_key_expires_on: "Verloopt op {{date}}",
    external_key_expires_soon:
      "Deze sleutel verloopt op {{date}}. Verleng de geldigheid in de app waarin je de sleutel hebt gemaakt en vervang hem daarna hier, zodat je versleutelde e-mail blijft ontvangen.",
    external_key_expires_soon_short: "Verloopt binnenkort",
    external_key_warning_rsa_2048:
      "Deze sleutel gebruikt RSA met 2048 bits, wat onder de huidige aanbevelingen ligt. Overweeg een sterkere sleutel te maken.",
    external_key_changes_title:
      "Aster Mail brengt deze wijzigingen aan in de sleutel:",
    external_key_change_preferences:
      "Werkt de algoritmevoorkeuren bij zodat afzenders sterke versleuteling gebruiken.",
    external_key_change_user_id: "Voegt {{address}} toe aan de sleutel.",
    external_key_change_attributes:
      "Verwijdert foto's die aan de sleutel zijn gekoppeld.",
    external_key_change_certifications:
      "Verwijdert handtekeningen van andere mensen.",
    external_key_change_user_ids_removed:
      "Verwijdert verlopen of ingetrokken identiteiten.",
    external_key_change_subkeys_removed: "Verwijdert ongeldige subsleutels.",
    external_key_replace_warning:
      "Als je de sleutel vervangt, wordt je huidige sleutel verwijderd. E-mail die met de oude sleutel is versleuteld, kun je dan op geen enkel apparaat meer lezen.",
    external_key_imported: "Sleutel geïmporteerd",
    external_key_your_key: "Geïmporteerde sleutel",
    external_key_published: "Gepubliceerd",
    external_key_not_published: "Niet gepubliceerd",
    external_key_publish_label: "Publiceren voor externe afzenders",
    external_key_publish_description:
      "Mensen buiten Aster die {{address}} opzoeken, vinden deze sleutel en gebruiken hem om e-mail aan jou te versleutelen.",
    external_key_stop_publishing: "Publiceren stoppen",
    external_key_published_toast: "Sleutel gepubliceerd",
    external_key_unpublished_toast: "Sleutel niet meer gepubliceerd",
    external_key_replace: "Sleutel vervangen",
    external_key_delete: "Sleutel verwijderen",
    external_key_delete_title: "Je geïmporteerde sleutel verwijderen?",
    external_key_delete_message:
      "E-mail die externe afzenders met deze sleutel hebben versleuteld, kun je dan op geen enkel apparaat meer lezen. Je kunt dit niet ongedaan maken.",
    external_key_deleted_toast: "Sleutel verwijderd",
    external_key_devices_not_ready:
      "Sommige van je apparaten kunnen deze sleutel nog niet gebruiken. Werk Aster Mail op deze apparaten bij en probeer het opnieuw.",
    external_key_device_row: "{{platform}}, laatst actief op {{date}}",
    external_key_needs_reimport:
      "Aster Mail kan je geïmporteerde sleutel op dit apparaat niet openen. Importeer de sleutel opnieuw om e-mail te blijven lezen die ermee is versleuteld.",
    external_key_needs_upgrade:
      "Wijzig eerst je wachtwoord om je eigen sleutel te importeren. Daarmee zet je je account over op het sleutelformaat dat deze functie nodig heeft.",
    external_key_open_password_settings: "Wachtwoordinstellingen openen",
    external_key_export_public: "Publieke sleutel exporteren",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "Desktop-app",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Ander apparaat",
    external_key_uid_mismatch:
      "Deze sleutel bevat {{address}} niet en is daarom niet gepubliceerd. Voeg om hem te publiceren een gebruikers-ID met dit adres toe in de app waarin je de sleutel hebt gemaakt en importeer de sleutel daarna opnieuw.",
    external_key_error_unreadable:
      "Aster Mail kan dit bestand niet lezen. Kies een bestand met een OpenPGP-privésleutel.",
    external_key_error_read_file:
      "Aster Mail kan dit bestand niet openen. Probeer het opnieuw.",
    external_key_error_not_private:
      "Dit bestand bevat een openbare sleutel. Kies het bestand met je privésleutel.",
    external_key_error_unsupported_version:
      "Aster Mail ondersteunt deze sleutelversie niet. Gebruik een sleutel van versie 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail ondersteunt RSA- en Curve25519-sleutels. Deze sleutel gebruikt een ander algoritme.",
    external_key_error_weak_rsa:
      "Deze RSA-sleutel is korter dan 2048 bits. Gebruik een sterkere sleutel.",
    external_key_error_stub_key:
      "Deze sleutel bevat niet al zijn privéonderdelen. Als je hem op een smartcard bewaart, exporteer dan een volledige kopie.",
    external_key_error_passphrase_required:
      "Deze sleutel heeft een wachtwoordzin. Voer die in om door te gaan.",
    external_key_error_wrong_passphrase: "De wachtwoordzin is onjuist.",
    external_key_error_expired:
      "Deze sleutel is verlopen. Verleng de geldigheid in de app waarin je hem hebt gemaakt en importeer hem daarna opnieuw.",
    external_key_error_revoked:
      "Deze sleutel is ingetrokken, dus je kunt hem niet importeren.",
    external_key_revocation_saved:
      "Intrekking opgeslagen. Je sleutel wordt niet meer gepubliceerd.",
    external_key_error_invalid_signature:
      "Deze sleutel heeft een ongeldige eigen handtekening.",
    external_key_error_weak_signature:
      "Deze sleutel is ondertekend met een zwak hash-algoritme. Onderteken hem opnieuw met SHA-256 of sterker.",
    external_key_error_no_encryption_subkey:
      "Deze sleutel heeft geen subsleutel die e-mail kan versleutelen.",
    external_key_error_fingerprint_changed:
      "Aster Mail kan deze sleutel niet voorbereiden zonder de vingerafdruk te wijzigen. Probeer een andere sleutel.",
    external_key_error_exists:
      "Je hebt al een geïmporteerde sleutel. Vervang hem om een andere te gebruiken.",
    external_key_error_generic: "Er is iets misgegaan. Probeer het opnieuw.",
    key_publish_step_up_title: "Bevestig je wachtwoord",
    key_publish_step_up_renewal_description:
      "Je versleutelingssleutel is vernieuwd. Voer je wachtwoord in om de nieuwe sleutel te publiceren, zodat anderen je versleutelde e-mail kunnen sturen.",
    key_publish_step_up_external_description:
      "Voer je wachtwoord in om je sleutel te publiceren, zodat anderen hem kunnen vinden.",
    key_publish_step_up_repair_description:
      "Voer je wachtwoord in om de identiteitssleutel van je account bij te werken en het vernieuwen van sleutels te voltooien.",
    protection_change_step_up_description:
      "Bevestig je wachtwoord om deze wijziging door te voeren.",
    key_publish_step_up_confirm: "Sleutel publiceren",
    external_key_error_step_up:
      "Bevestig je wachtwoord en probeer het opnieuw om je sleutel te publiceren.",
    external_key_error_file_too_large:
      "Dit bestand is groter dan 1 MB. Kies het bestand dat alleen je sleutel bevat.",
    external_key_error_rsa_too_large:
      "Deze RSA-sleutel is langer dan 4096 bits. Aster Mail ondersteunt RSA-sleutels tot 4096 bits.",
    external_key_error_invalid_key_material:
      "Het privégedeelte van deze sleutel komt niet overeen met het openbare gedeelte, dus het bestand is mogelijk beschadigd. Exporteer een nieuwe kopie van de sleutel en probeer het opnieuw.",
    external_key_error_no_user_id:
      "Deze sleutel heeft geen geldige gebruikers-ID. Voeg er een toe in de app waarin je de sleutel hebt gemaakt en importeer hem daarna opnieuw.",
    external_key_error_aster_key:
      "Deze sleutel is door Aster Mail voor je account gemaakt. Importeer een sleutel die je in een andere app hebt gemaakt.",
    external_key_error_bad_challenge:
      "Het verificatieverzoek is verlopen. Probeer het opnieuw.",
    external_key_error_bad_signature:
      "Aster Mail kan niet bevestigen dat deze sleutel van jou is. Controleer of je het juiste sleutelbestand hebt gekozen en probeer het daarna opnieuw.",
    external_key_error_not_available:
      "Een eigen sleutel importeren is niet beschikbaar voor je account.",
    external_key_error_account_changed:
      "Je bent van account gewisseld terwijl de sleutel werd opgeslagen. Ga terug naar het account dat je wilt gebruiken en probeer het daarna opnieuw.",
    external_key_error_key_changed:
      "Je geïmporteerde sleutel is op een ander apparaat gewijzigd. Sluit dit venster en probeer het opnieuw.",
    external_key_error_stop_publishing:
      "Aster Mail kan het publiceren van je sleutel niet stoppen. Probeer het opnieuw.",
    external_key_revocation_confirm_title: "Ingetrokken sleutel opslaan?",
    external_key_revocation_confirm_message:
      "Dit bestand trekt je geïmporteerde sleutel in. Als je het opslaat, publiceert Aster Mail de sleutel niet meer en kunnen anderen hem niet meer gebruiken om nieuwe e-mail aan jou te versleutelen. Je kunt e-mail die je al hebt ontvangen nog steeds lezen.",
    external_key_revocation_confirm: "Intrekking opslaan",
    external_key_loading: "Sleutelinstellingen laden",
    external_key_expired_short: "Verlopen",
    info_fingerprint_title: "Wat is deze code?",
    info_fingerprint_description:
      "Een korte code die is gemaakt op basis van je versleutelingssleutel. Als iemand met wie je mailt deze code vergelijkt met die van hen en ze komen overeen, kunnen jullie er beiden zeker van zijn dat jullie berichten privé zijn en niet zijn gemanipuleerd.",
    info_active_key_title: "Actieve sleutel",
    info_active_key_description:
      "Aster gebruikt deze sleutel om je e-mail te versleutelen en te ondertekenen. Eerdere sleutels blijven bewaard, zodat je oudere berichten kunt blijven lezen.",
    copy_fingerprint: "Verificatiecode kopiëren",
    copy_public_key: "Openbare sleutel kopiëren",
    view_public_key: "Openbare sleutel weergeven",
    failed_download_codes:
      "Herstelcodes konden niet worden gedownload. Probeer het opnieuw.",
    export_keys: "Sleutels & herstelcodes exporteren",
    recovery_codes: "Herstelcodes",
    changes_saved_automatically: "Wijzigingen worden automatisch opgeslagen",
    reset: "Resetten",
    behavior: "Gedrag",
    behavior_description: "Pas aan hoe de app zich gedraagt",
    developer: "Ontwikkelaar",
    developer_description: "Ontwikkeltools en foutopsporingsinformatie",
    updates: "Updates",
    updates_description:
      "Controleer op app-updates en stel automatische updates in",
    updates_check_now: "Controleren op updates",
    updates_checking: "Controleren op updates...",
    updates_up_to_date: "Je hebt de nieuwste versie",
    updates_check_failed:
      "Zoeken naar updates is mislukt. Probeer het zo opnieuw.",
    updates_install_failed:
      "De update kon niet worden geïnstalleerd. Probeer het opnieuw of download de nieuwste versie via astermail.org/download.",
    updates_available: "Update beschikbaar: {{version}}",
    updates_current_version: "Huidige versie: {{version}}",
    updates_install_and_restart: "Installeren en opnieuw starten",
    updates_installing: "Update downloaden... {{percent}}%",
    updates_downloading: "Update downloaden...",
    updates_last_checked: "Laatst gecontroleerd: {{when}}",
    updates_never_checked: "Nooit gecontroleerd",
    updates_auto_label: "Automatisch controleren op updates",
    updates_auto_description:
      "Aster Mail zoekt naar nieuwe versies en laat het je weten zodra er een klaarstaat om te installeren.",
    updates_release_notes: "Releaseopmerkingen",
    updates_banner_title: "Aster Mail {{version}} is beschikbaar",
    updates_banner_action: "Nu installeren",
    updates_unsupported:
      "Updates worden beheerd door je besturingssysteem of browser",
    updates_dismiss: "Later",
    updates_card_preparing: "Update voorbereiden",
    updates_card_preparing_detail: "Download starten",
    updates_card_downloading: "Aster Mail {{version}} downloaden",
    updates_card_size: "{{downloaded}} van {{total}}",
    updates_card_installing: "Update installeren",
    updates_card_installing_detail: "Aster Mail start zo opnieuw op.",
    updates_card_failed: "De update kon niet worden geïnstalleerd",
    updates_card_failed_detail:
      "Controleer je verbinding en probeer het opnieuw.",
    updates_card_available_detail:
      "Aster Mail start opnieuw op om de installatie te voltooien.",
    updates_time_left_moment: "Bijna klaar",
    updates_time_left_seconds: "Nog ongeveer {{seconds}} sec",
    updates_time_left_minutes: "Nog ongeveer {{minutes}} min",
    updates_try_again: "Opnieuw proberen",
    updates_whats_new: "Wat is er nieuw",
    billing: "Facturering",
    billing_description: "Beheer je abonnement en betaalmethoden",
    undo_send: "Verzenden ongedaan maken",
    blocked: "Geblokkeerd",
    blocked_description: "Beheer geblokkeerde afzenders",
    accessibility: "Toegankelijkheid",
    encryption: "Versleuteling",
    privacy_and_security: "Privacy en beveiliging",
    addresses: "Aliassen en domeinen",
    reading_page: "Lezen",
    writing_page: "Schrijven",
    nav_mail: "E-mail",
    nav_app: "App",
    conversations: "Gesprekken",
    message_list: "Berichtenlijst",
    reactions: "Reacties",
    spam_and_blocking: "Spam en blokkeren",
    spam_and_trash: "Spam en prullenbak",
    keep_reading_pane_open: "Leesvenster open houden",
    keep_reading_pane_open_description:
      "Houd het leesvenster zichtbaar als er geen bericht is geselecteerd.",
    organize_mail: "E-mail ordenen",
    plan_and_storage: "Abonnement en opslag",
    import_and_export: "Importeren en exporteren",
    hint_security: "Wachtwoord, inloggen en apparaten",
    hint_addresses: "Meer e-mailadressen voor je account",
    hint_plan: "Upgraden, facturering en opslagruimte",
    hint_reading: "Inbox, gesprekken en veegacties",
    hint_writing: "Handtekening, sjablonen en verzenden ongedaan maken",
    hint_organize: "Regels, doorsturen en afwezigheidsbericht",
    hint_spam: "Spam en geblokkeerde afzenders",
    hint_import_and_export: "Haal je e-mail hierheen of bewaar een kopie",
    hint_notifications: "Meldingen en geluiden",
    hint_appearance: "Thema, taal en tekstgrootte",
    hint_help: "Contact met support en app-info",
    more_options: "Meer opties",
    more_options_hint: "Instellingen die je zelden hoeft te wijzigen",
    your_devices: "Je apparaten",
    plan_tab: "Abonnement",
    aliases_and_domains: "Aliassen en domeinen",
    ghost_aliases: "Ghost-aliassen",
    snooze: "Uitstellen",
    mail_management: "E-mailbeheer",
    change_appearance: "Verander het uiterlijk van Aster",
    security_settings: "Beveiligingsinstellingen",
    login_alerts_sessions_title: "Inlogwaarschuwingen en sessies",
    manage_security_description:
      "Beheer je accountbeveiliging en authenticatievoorkeuren",
    session_timeout: "Sessietime-out",
    session_timeout_disabled: "Sessietime-out is uitgeschakeld",
    timeout_duration: "Time-outduur",
    timeout_logout_description:
      "Je wordt uitgelogd na deze periode van inactiviteit. Je moet opnieuw inloggen.",
    login_alerts: "Inlogwaarschuwingen",
    external_link_warnings: "Waarschuwingen voor externe links",
    unsubscribe_confirm: "Afmeldbevestiging",
    unsubscribe_confirm_enabled:
      "Bevestigen voordat de afmeldpagina van een afzender wordt geopend",
    unsubscribe_confirm_disabled: "Afmeldpagina's openen zonder bevestiging",
    external_link_warning_enabled:
      "Toon waarschuwing voordat externe links in e-mails worden geopend",
    ipfs_attachment_storage: "IPFS-bijlageopslag",
    ipfs_enabled_description:
      "Bijlagen worden opgeslagen in de privé-IPFS-opslag van Aster",
    ipfs_disabled_description:
      "Sla bijlagen op in de privé-IPFS-opslag van Aster",
    forward_secrecy: "Forward secrecy",
    forward_secrecy_disable_title: "Forward secrecy uitschakelen?",
    forward_secrecy_disable_message:
      "Nieuwe berichten gebruiken geen roterende sleutels meer, dus een sleutel die later uitlekt kan meer van je e-mail openen. Je kunt dit altijd weer inschakelen.",
    login_alerts_disable_title: "Inlogmeldingen uitschakelen?",
    login_alerts_disable_message:
      "Je ontvangt geen e-mail meer wanneer een nieuw apparaat zich aanmeldt bij je account.",
    turn_off_action: "Uitschakelen",
    forward_secrecy_enabled_description: "Sleutels roteren {{frequency}}",
    forward_secrecy_disabled_description:
      "Roteer automatisch versleutelingssleutels voor verbeterde beveiliging",
    forward_secrecy_setup_failed:
      "Forward secrecy kon niet worden ingeschakeld. Controleer je verbinding en probeer het opnieuw.",
    current_key_status: "Huidige sleutelstatus",
    age: "Leeftijd",
    fingerprint: "Vingerafdruk",
    pgp_key_checking: "Zoeken naar een PGP-sleutel...",
    pgp_key_found: "PGP-sleutel gevonden",
    pgp_key_not_found: "Geen PGP-sleutel bekend",
    pgp_key_discovered_via: "Gevonden via {source}",
    key_rotation_interval: "Sleutelrotatie-interval",
    key_history_limit: "Sleutelgeschiedenislimiet",
    key_history_description:
      "Oude sleutels worden bewaard om oudere e-mails te ontsleutelen. Stel in op onbeperkt voor volledige geschiedenis.",
    rotate_keys_now: "Sleutels nu roteren",
    rotate_keys_description:
      "Roteer handmatig je versleutelingssleutels. Oude e-mails blijven leesbaar.",
    rotate_keys_button: "Roteren",
    password: "Wachtwoord",
    change_password: "Wachtwoord wijzigen",
    change_password_description: "Wijzig je accountwachtwoord",
    password_last_updated: "Laatst bijgewerkt op {{date}}.",
    current_password: "Huidig wachtwoord",
    new_password: "Nieuw wachtwoord",
    confirm_new_password: "Bevestig nieuw wachtwoord",
    enter_current_password: "Voer huidig wachtwoord in",
    enter_new_password: "Voer nieuw wachtwoord in",
    confirm_new_password_placeholder: "Bevestig nieuw wachtwoord",
    passwords_do_not_match: "Wachtwoorden komen niet overeen",
    password_min_length: "Wachtwoord moet minimaal 8 tekens bevatten",
    password_max_length: "Wachtwoord mag maximaal 128 tekens bevatten",
    user_not_found: "Gebruiker niet gevonden",
    session_expired_sign_in: "Je sessie is verlopen. Meld je opnieuw aan.",
    current_password_incorrect: "Huidig wachtwoord is onjuist",
    failed_change_password:
      "Je wachtwoord kon niet worden gewijzigd. Probeer het opnieuw.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "{{plan}}-abonnee",
    plan_badge_thanks: "Bedankt dat je {{plan}}-abonnee bent.",
    alias_reencrypt_failed:
      "Een van je aliassen kon niet veilig opnieuw worden versleuteld, dus je wachtwoord is niet gewijzigd. Verwijder de betreffende alias en probeer het opnieuw, of neem contact op met support.",
    contact_reencrypt_failed:
      "Een van je contacten kon niet veilig opnieuw worden versleuteld, dus je wachtwoord is niet gewijzigd. Verwijder het betreffende contact en probeer het opnieuw, of neem contact op met support.",
    password_change_client_upgrade_required:
      "Deze versie van Aster Mail kan je wachtwoord niet wijzigen. Werk bij naar de nieuwste versie en probeer het opnieuw.",
    password_change_reencryption_incomplete:
      "Sommige van je aliassen zijn niet volledig opnieuw versleuteld, dus je wachtwoord is niet gewijzigd. Probeer het opnieuw en neem contact op met de ondersteuning als dit blijft gebeuren.",
    password_change_fingerprint_mismatch:
      "Deze sessie is gestart op een ander netwerk of een andere browser, dus Aster Mail heeft je wachtwoord niet gewijzigd. Om het te wijzigen, meld je je af, meld je je opnieuw aan en probeer je het opnieuw.",
    password_change_identity_continuity_required:
      "Aster Mail heeft je wachtwoord niet gewijzigd, omdat de wijziging versleutelingssleutels zou verwijderen die je oudere berichten nodig hebben. Om het opnieuw te proberen, meld je je af, meld je je opnieuw aan en wijzig je je wachtwoord.",
    password_change_data_not_carried:
      "Aster Mail heeft je wachtwoord niet gewijzigd, omdat een deel van je versleutelde gegevens niet kon worden overgezet. Er is niets verloren gegaan. Meld je af, meld je opnieuw aan en wijzig je wachtwoord om het opnieuw te proberen.",
    password_change_vault_changed:
      "Je versleutelingssleutels zijn op een ander apparaat gewijzigd terwijl je je wachtwoord wijzigde, dus Aster Mail heeft het niet gewijzigd. Probeer het opnieuw.",
    password_change_code_hint:
      "Optioneel. Op een goedgekeurd Guard-apparaat voert een code uit je authenticator-app de wijziging meteen door in plaats van deze vast te houden.",
    password_change_vault_out_of_date:
      "Je wachtwoord is op een ander apparaat gewijzigd, dus deze sessie is niet meer actueel. Om je wachtwoord te wijzigen, meld je je af en meld je je opnieuw aan met je huidige wachtwoord.",
    update_password: "Wachtwoord bijwerken",
    updating: "Bijwerken...",
    password_change_encrypted_data_warning:
      "Je labels, handtekeningen en sjablonen worden opnieuw versleuteld bij een wachtwoordwijziging. Als je verbinding tijdens dit proces wegvalt, kunnen die gegevens niet worden hersteld.",
    password_change_background_reencrypt_failed:
      "Je wachtwoord is gewijzigd, maar een deel van je verzonden berichten en instellingen is niet opnieuw versleuteld. Neem contact op met de klantenservice als berichten of instellingen onleesbaar lijken.",
    previous_password: "Vorig wachtwoord",
    password_change_sent_mail_locked:
      "Je wachtwoord is gewijzigd. {{count}} verzonden e-mails waren versleuteld met een eerder wachtwoord en zijn niet bijgewerkt. Selecteer Gegevens herstellen in de banner boven je inbox om ze te ontgrendelen.",
    password_changed_signing_out: "Wachtwoord gewijzigd. Je wordt uitgelogd...",
    password_changed_success: "Wachtwoord gewijzigd",
    session_security: "Sessiebeveiliging",
    browsers_and_devices: "Browsers en apparaten",
    session_privacy_description:
      "Voor je privacy houden we geen sessiegegevens of apparaatinformatie bij",
    sign_out_everywhere: "Overal anders uitloggen",
    signing_out: "Uitloggen...",
    sign_out_description:
      "Dit logt je uit op alle andere apparaten en browsers",
    sign_out_everywhere_confirm:
      "Overal elders uitloggen? Dit beëindigt alle andere actieve sessies.",
    sign_out_everywhere_success: "Uitgelogd bij {{count}} andere sessie(s)",
    failed_sign_out:
      "Andere sessies konden niet worden uitgelogd. Probeer het opnieuw.",
    active_now: "Nu actief",
    minutes_ago: "{{count}} minuten geleden",
    minutes_ago_one: "{{count}} minuut geleden",
    hours_ago: "{{count}} uur geleden",
    hours_ago_one: "{{count}} uur geleden",
    days_ago: "{{count}} dagen geleden",
    days_ago_one: "{{count}} dag geleden",
    this_device: "Dit apparaat",
    signed_in_date: "Ingelogd op {{date}}",
    sign_out: "Uitloggen",
    sign_out_all_other: "Alle andere sessies uitloggen",
    sign_out_device_confirm:
      "{{device}} uitloggen? Je wachtwoord is nodig om weer in te loggen.",
    sign_out_session_confirm: "Deze sessie uitloggen?",
    no_active_sessions: "Geen actieve sessies gevonden",
    failed_load_sessions:
      "Sessies konden niet worden geladen. Probeer het opnieuw.",
    failed_load_security_status:
      "Je beveiligingsinstellingen zijn niet geladen. Probeer het opnieuw.",
    load_more_sessions: "{{count}} meer sessies laden",
    load_more_sessions_one: "{{count}} meer sessie laden",
    two_fa_enabled: "Ingeschakeld ({{count}} reservecodes resterend)",
    two_fa_enabled_one: "Ingeschakeld ({{count}} reservecode resterend)",
    two_fa_add_security: "Voeg een extra beveiligingslaag toe met 2FA",
    basics_section_title: "Wachtwoord en tweestapsverificatie",
    two_step_verification: "Tweestapsverificatie",
    two_step_verification_description:
      "We raden aan om naast je wachtwoord ook een verificatiecode te vereisen.",
    authenticator_app: "2FA-authenticator",
    enable_2fa: "2FA inschakelen",
    setup_2fa: "Instellen",
    notifications_configure: "Configureer hoe en wanneer je meldingen ontvangt",
    notifications_enabled: "Meldingen ingeschakeld",
    notifications_blocked: "Meldingen geblokkeerd",
    notifications_not_supported: "Niet ondersteund",
    permission_required: "Toestemming vereist",
    notifications_enabled_description:
      "Je ontvangt bureaubladmeldingen voor nieuwe e-mails",
    notifications_blocked_description:
      "Schakel meldingen in via je browserinstellingen",
    notifications_unsupported_description:
      "Je browser ondersteunt geen meldingen",
    permission_required_description:
      "Geef toestemming om meldingen te ontvangen",
    channels: "Kanalen",
    desktop: "Bureaublad",
    show_desktop_notifications: "Bureaubladmeldingen tonen",
    blocked_by_browser: "Geblokkeerd door browser",
    blocked_by_os: "Zet ze aan in de systeeminstellingen voor meldingen",
    open_system_notification_settings: "Instellingen openen",
    sound_new_notifications: "Geluid afspelen bij nieuwe meldingen",
    badge_count_setting: "Badge voor ongelezen",
    badge_count_setting_description:
      "Toon het aantal ongelezen berichten op het app-symbool",
    push: "Push",
    push_subscribe_failed:
      "Meldingen staan aan, maar bezorging op de achtergrond kon niet worden ingesteld. Je krijgt alleen meldingen terwijl Aster Mail geopend is.",
    push_notifications_description: "Ontvang pushmeldingen op mobiel",
    events: "Gebeurtenissen",
    new_emails: "Nieuwe e-mails",
    new_email_description: "Wanneer je een nieuwe e-mail ontvangt",
    replies: "Antwoorden",
    replies_description: "Wanneer iemand op je e-mail antwoordt",
    toast_position: "Meldingspositie",
    toast_position_description:
      "Waar meldingspop-ups op het scherm verschijnen",
    toast_position_top: "Boven",
    toast_position_top_right: "Rechtsboven",
    toast_position_middle: "Midden",
    toast_position_bottom_right: "Rechtsonder",
    toast_position_top_left: "Linksboven",
    toast_position_bottom_left: "Linksonder",
    toast_duration: "Meldingsduur",
    toast_duration_description: "Hoe lang meldingen op het scherm blijven",
    toast_duration_default: "Standaard (2 s)",
    toast_duration_long: "Lang (5 s)",
    toast_duration_longer: "Langer (10 s)",
    toast_duration_longest: "Langst (20 s)",
    notification_content: "Inhoud van melding",
    notification_content_description:
      "Kies wat meldingen van nieuwe e-mails laten zien",
    notification_content_full: "Afzender en onderwerp",
    notification_content_sender: "Alleen afzender",
    notification_content_hidden: "Geen afzender of onderwerp",
    send_test_notification: "Testmelding versturen",
    test_notification_blocked: "Zet bureaubladmeldingen aan om ze te testen.",
    quiet_hours: "Stille uren",
    enable_quiet_hours: "Stille uren inschakelen",
    from: "Van",
    to: "Tot",
    behavior_shortcuts: "Gedrag & sneltoetsen",
    mark_as_read: "Als gelezen markeren",
    mark_as_read_description: "Wanneer e-mails als gelezen worden gemarkeerd",
    emails_per_page: "E-mails per pagina",
    emails_per_page_description:
      "Aantal e-mails per pagina in Postvak IN, Archief en andere mappen",
    continuous_scrolling: "Doorlopend scrollen",
    continuous_scrolling_description:
      "Laadt meer e-mails terwijl je scrolt, in plaats van ze per pagina te tonen",
    immediately: "Direct",
    after_1_second: "Na 1 seconde",
    after_3_seconds: "Na 3 seconden",
    never_manual: "Nooit (alleen handmatig)",
    auto_advance: "Na archiveren of verwijderen",
    reactions_enabled: "Reacties",
    reactions_enabled_description:
      "Sta emoji-reacties op berichten toe en toon reacties van anderen",
    auto_advance_description:
      "Welke e-mail wordt geopend na het archiveren of verwijderen van de huidige",
    auto_advance_next: "Naar volgende e-mail",
    auto_advance_previous: "Naar vorige e-mail",
    auto_advance_back: "Terug naar e-maillijst",
    reading_pane_position: "Positie leesvenster",
    reading_pane_description: "Waar het e-mailvoorbeeld wordt weergegeven",
    right_side: "Rechterzijde",
    bottom: "Onderkant",
    hidden_click_to_open: "Verborgen (klik om te openen)",
    default_reply: "Standaard antwoord",
    reply_to_sender: "Antwoorden aan afzender",
    reply_to_all: "Allen antwoorden",
    force_dark_mode_emails: "Donkere modus voor e-mails forceren",
    force_dark_mode_emails_description:
      "E-mailinhoud in donkere modus weergeven zolang Aster het donkere thema gebruikt, waarbij de oorspronkelijke stijl wordt overschreven",
    translation: "Vertaling",
    translate_incoming: "Inkomende e-mail vertalen",
    translate_incoming_description:
      "Vertaal berichten in andere talen op je apparaat.",
    translate_incoming_info:
      "De vertaling gebeurt volledig op je apparaat met zelf gehoste modellen. Niets van wat je leest wordt ooit naar een vertaaldienst gestuurd.",
    translate_off: "Uit",
    translate_ask: "Elke keer vragen",
    translate_always: "Altijd vertalen",
    translate_my_languages: "Talen die je leest",
    translate_my_languages_description:
      "Talen die je al leest. In de modus 'Elke keer vragen' biedt Aster niet aan om deze te vertalen. Om een taal ook in de modus 'Altijd vertalen' ongewijzigd te laten, voeg je die toe aan 'Nooit vertalen'.",
    translate_never_languages: "Nooit vertalen",
    translate_never_languages_description:
      "E-mail in deze talen in geen enkele modus vertalen.",
    translate_add_language: "Taal toevoegen",
    translate_auto_detected: "Automatisch gedetecteerd op je apparaat",
    translate_confirm_title: "Vertaling inschakelen?",
    translate_confirm_description:
      "Aster vertaalt e-mail op je apparaat, dus niets wat je leest wordt naar een vertaaldienst gestuurd. De eerste keer dat je vanuit een taal vertaalt, downloadt Aster een taalpakket van 20 tot 55 MB en bewaart het op dit apparaat. Je kunt pakketten op elk moment verwijderen.",
    translate_confirm_enable: "Inschakelen",
    translation_packs: "Gedownloade taalpakketten",
    translation_packs_description:
      "Taalpakketten worden op dit apparaat opgeslagen. Verwijder een pakket om ruimte vrij te maken. Aster downloadt het opnieuw wanneer je die taal weer vertaalt.",
    translation_packs_empty: "Je hebt nog geen taalpakketten gedownload.",
    translation_packs_total: "{{size}} gebruikt op dit apparaat",
    translation_packs_remove: "Verwijderen",
    translation_packs_remove_all: "Alles verwijderen",
    translation_packs_unavailable:
      "Deze browser kan geen taalpakketten opslaan, dus Aster downloadt ze elke keer dat je vertaalt.",

    block_external_content: "Externe inhoud blokkeren",
    block_external_content_description:
      "Blokkeer externe inhoud totdat je ervoor kiest om deze te laden",
    blocking_mode: "Blokkeringsmodus",
    blocking_mode_description: "Kies welke externe inhoud je wilt blokkeren",
    trackers_only: "Alleen trackers",
    images_only: "Alleen afbeeldingen",
    images_and_trackers: "Afbeeldingen & trackers",
    enable_undo_send: "Verzenden ongedaan maken inschakelen",
    sent_mail: "Verzonden e-mail",
    save_sent_copies: "Verzonden e-mail bewaren",
    save_sent_copies_description:
      "Bewaar een kopie van elk bericht dat je verstuurt in de map Verzonden. Als deze optie uit staat, bewaart Aster Mail na bezorging geen kopie van berichten.",
    save_sent_copies_failed:
      "Kan de instelling voor verzonden e-mail niet bijwerken. Probeer het opnieuw.",
    undo_send_delay_description:
      "Vertraag het verzenden van e-mails zodat je kunt annuleren indien nodig",
    cancellation_period: "Annuleringsperiode",
    cancellation_period_description:
      "Tijdsvenster om een verzonden e-mail te annuleren ({{min}}-{{max}} seconden)",
    protected_folders: "Beveiligde mappen",
    protected_folders_description:
      "Configureer hoe wachtwoordbeveiligde mappen zich gedragen",
    folder_lock_mode: "Mapvergrendelingsmodus",
    lock_mode_session: "Ontgrendeld voor sessie",
    lock_mode_on_leave: "Vergrendelen bij verlaten",
    auto_save_recipients_to_contacts:
      "Recente ontvangers automatisch opslaan als contacten",
    auto_save_recipients_to_contacts_description:
      "E-mailadressen waarnaar je verzendt automatisch als contacten toevoegen",
    confirmations: "Bevestigingen",
    confirm_actions_description: "Vraag om bevestiging voor deze acties",
    confirm_delete: "Verwijderen bevestigen",
    confirm_archive: "Archiveren bevestigen",
    confirm_archive_description: "Bevestig voor het archiveren van e-mails",
    confirm_spam: "Spam bevestigen",
    confirm_spam_description: "Bevestig voor het markeren van e-mails als spam",
    advanced: "Geavanceerd",
    advanced_description: "Instellingen voor gevorderde gebruikers",
    developer_mode: "Ontwikkelaarsmodus",
    developer_mode_description:
      "Toon het tabblad Ontwikkelaar met build-info, cryptostatus en foutopsporingstools",
    launch_at_login: "Aster Mail openen bij het inloggen",
    launch_at_login_description:
      "Aster Mail start wanneer je inlogt op je computer, zodat nieuwe e-mail binnenkomt zonder dat je de app eerst opent.",
    start_minimized: "Geminimaliseerd starten",
    start_minimized_description:
      "Wanneer Aster Mail bij het inloggen opent, blijft het zonder venster op de achtergrond. Klik op het pictogram in het systeemvak of de menubalk om het te openen.",
    launch_at_login_move_to_applications:
      "Verplaats Aster Mail eerst naar de map Apps om het bij het inloggen te openen.",
    launch_at_login_reason:
      "Open Aster Mail bij het inloggen zodat nieuwe e-mail op de achtergrond binnenkomt.",
    close_to_tray: "Blijven draaien als je het venster sluit",
    close_to_tray_description:
      "Aster Mail blijft in het meldingengebied staan, zodat nieuwe e-mail binnen blijft komen. Zet dit uit om af te sluiten als je het venster sluit.",
    hide_dock_on_close: "Verbergen uit het Dock als je het venster sluit",
    hide_dock_on_close_description:
      "Als je het venster sluit, verdwijnt Aster Mail uit het Dock en de appkiezer en blijft het actief in de menubalk. Klik op het symbool in de menubalk om het weer te openen.",
    download_location: "Downloadlocatie",
    download_location_description:
      "Kies de map waarin je gedownloade bestanden worden opgeslagen.",
    download_location_change: "Wijzigen",
    download_location_reset: "Herstellen",
    download_location_changed:
      "Downloads worden nu opgeslagen in de map die je hebt gekozen.",
    download_location_reset_done:
      "Downloads worden nu opgeslagen in je map Downloads.",
    download_location_unwritable:
      "Je kunt geen downloads opslaan in deze map. Kies een andere map.",
    download_location_unavailable:
      "Deze map is niet beschikbaar. Totdat hij terug is, worden downloads opgeslagen in je map Downloads.",
    time_format: "Tijdnotatie",
    time_format_description: "Kies hoe de tijd wordt weergegeven",
    twelve_hours: "12 uur",
    twenty_four_hours: "24 uur",
    email_view_mode: "E-mailweergavemodus",
    popup: "Pop-up",
    split_view: "Gesplitste weergave",
    split_view_description: "Toont e-maillijst en voorbeeld naast elkaar",
    full_page: "Volledige pagina",
    build_info: "Build-informatie",
    release: "Release",
    build: "Build",
    environment: "Omgeving",
    platform: "Platform",
    crypto_status: "Cryptografische status",
    vault: "Kluis",
    loaded: "Geladen",
    not_loaded: "Niet geladen",
    passphrase: "Wachtwoord",
    cached: "In cache",
    not_cached: "Niet in cache",
    key_age: "Sleutelleeftijd",
    wkd: "WKD",
    published: "Gepubliceerd",
    not_published: "Niet gepubliceerd",
    keyserver: "Sleutelserver",
    session_account: "Sessie & account",
    user_id: "Gebruikers-ID",
    session_duration: "Sessieduur",
    user_agent: "User Agent",
    email_statistics: "E-mailstatistieken",
    total_emails: "Totaal e-mails",
    archived: "Gearchiveerd",
    custom_folders: "Aangepaste mappen",
    storage: "Opslag",
    performance: "Prestaties",
    page_load: "Paginalaadtijd",
    dom_ready: "DOM gereed",
    js_heap: "JS Heap",
    screen: "Scherm",
    viewport: "Viewport",
    network:
      "We konden de server niet bereiken. Je verbinding controleren en het opnieuw proberen lost dit meestal op.",
    status: "Status",
    online: "Online",
    connection: "Verbinding",
    speed: "Snelheid",
    latency: "Latentie",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Acties",
    export_debug_report: "Foutopsporingsrapport exporteren",
    refresh_crypto_status: "Cryptostatus vernieuwen",
    force_reload: "Geforceerd herladen",
    unregister_service_workers: "Service Workers uitschrijven",
    clear_cache_reload: "Alle cache wissen & herladen",
    clear_cache_confirm_message:
      "Hiermee wis je de gegevens in de cache op dit apparaat en wordt Aster Mail opnieuw geladen. Mogelijk moet je opnieuw inloggen.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Speelt Aster-geluiden af wanneer je e-mail verzendt of verzenden ongedaan maakt, een bericht begint, bestanden bijvoegt, e-mail archiveert of verplaatst en een fout ziet.",
    notification_sound: "Meldingsgeluid",
    current_plan: "Huidig abonnement",
    free: "Gratis",
    available_plans: "Beschikbare abonnementen",
    current: "Huidig",
    manage_payment: "Betaling beheren",
    reactivate: "Heractiveren",
    manage_plan: "Abonnement beheren",
    manage_plan_description: "Wijzigingen aanbrengen aan je abonnement",
    cancel_plan_warning:
      "Je behoudt de premiumfuncties tot het einde van deze factureringsperiode, en daarna gaat je abonnement over op Gratis. Je post, contacten en instellingen blijven bij jou.",
    cancel_plan: "Abonnement annuleren",
    billing_history: "Factureringsgeschiedenis",
    billing_status_active: "Actief",
    billing_status_renews: "Verlengt op {{date}}",
    billing_status_pauses: "Pauzeert op {{date}}",
    billing_status_lifetime: "Levenslang",
    billing_lifetime_note:
      "Dit abonnement wordt nooit verlengd en je betaalt er nooit meer voor. Neem contact op met Aster-support om het te wijzigen.",
    billing_status_ending: "Eindigt op {{date}}",
    billing_status_attention: "Betaling vereist aandacht",
    billing_member_since: "Lid sinds {{date}}",
    billing_keep_title: "Je abonnement behouden",
    billing_payment_method: "Betaalmethode",
    billing_switch_yearly_subtitle:
      "{{monthly}}/maand, {{yearly}} per jaar gefactureerd",
    billing_save_amount: "Bespaar {{amount}}",
    billing_term_heading: "Factureringsperiode",
    billing_pay_yearly: "Jaarlijks betalen",
    billing_pay_monthly: "Maandelijks betalen",
    billing_billed_yearly_total: "{{amount}} per jaar gefactureerd",
    billing_billed_monthly: "Elke maand gefactureerd",
    billing_save_percent: "Bespaar {{percent}}%",
    billing_select_plan_hint: "Kies een abonnement om door te gaan",
    billing_addon_active: "Actief",
    billing_addon_ending: "Loopt af",
    billing_addon_ends: "Eindigt op {{date}}",
    billing_add_storage_summary: "{{size}} opslag toevoegen",
    billing_storage_status_ok: "Ruim voldoende ruimte",
    billing_storage_status_near: "Bijna vol",
    billing_storage_status_full: "Actie vereist",
    billing_storage_status_full_tip:
      "Je hebt de limiet van je abonnement bereikt. Upgrade om meer toe te voegen.",
    billing_storage_status_near_tip:
      "Je zit dicht bij de limiet van je abonnement.",
    billing_upgrade_note: "Altijd opzegbaar. Je e-mail blijft van jou.",
    billing_thanks_title: "Bedankt dat je Aster steunt",
    billing_thanks_body:
      "Met je steun kan een klein team Aster blijven bouwen.",
    billing_thanks_free_title: "Bedankt dat je Aster gebruikt",
    billing_thanks_free_body:
      "Een klein team bouwt Aster met zorg. Upgrade wanneer je meer opslag, aliassen of eigen domeinen nodig hebt.",
    billing_addons_subtitle: "Meer ruimte, zelfde abonnement",
    billing_support_subtitle: "Stuur het team een bericht",
    billing_upsell_title: "Haal meer uit {{name}}",
    billing_upsell_price: "Vanaf {{price}} per maand, jaarlijks gefactureerd",
    billing_advantages_title_paid: "Wat je abonnement bevat",
    billing_advantages_title_free: "Wat je krijgt met {{name}}",
    billing_see_all_features: "Alle functies van {{name}} bekijken",
    billing_compare_all_plans_subtitle:
      "Individuele en gezinsabonnementen, maandelijks of jaarlijks",
    billing_usage_upgrade_hint: "Upgrade voor meer ruimte",
    usage_in_use: "{{current}} in gebruik",
    billing_credits_subtitle: "Saldo en opwaarderingen",
    billing_academic_subtitle: "Bespaar met een school-e-mailadres",
    billing_history_empty:
      "Nog geen facturen. Je betalingen verschijnen hier na de eerste afschrijving.",
    billing_invoice_count: "{{count}} facturen",
    billing_invoice_count_one: "{{count}} factuur",
    billing_invoice_count_other: "{{count}} facturen",
    billing_addons_active_count: "{{count}} actief",
    billing_addons_active_count_one: "{{count}} actief",
    billing_addons_active_count_other: "{{count}} actief",
    academic_status_none: "Niet aangevraagd",
    academic_status_pending: "Wacht op verificatie",
    academic_status_verified: "Geverifieerd",
    billing_plan_heading: "Abonnement",
    billing_hide_plans: "Abonnementen verbergen",
    billing_cancel_notice_title: "Je abonnement wordt opgezegd",
    billing_cancel_notice_body:
      "Je abonnement eindigt op {{date}}. Daarna gaat je account over naar het gratis abonnement.",
    billing_renewals_heading: "Verlengingen",
    billing_amount: "Bedrag",
    billing_desc_payment_failed: "Betaling mislukt",
    billing_desc_refund_processed: "Terugbetaling verwerkt",
    billing_desc_payment_disputed: "Betaling betwist: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, looptijd van {{months}} maanden, betaald met {{currency}} op {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, looptijd van {{months}} maanden, bijgeschreven in {{currency}} op {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, looptijd van {{months}} maanden, vooruitbetaald met crypto",
    credit_desc_applied_invoice: "Toegepast op een factuur",
    credit_desc_applied_storage: "Toegepast op een opslaguitbreiding",
    credit_desc_applied_subscription_checkout:
      "Toegepast op een abonnementsaankoop",
    credit_desc_applied_subscription_payment:
      "Toegepast op een abonnementsbetaling",
    credit_desc_returned_checkout_not_started:
      "Terugbetaald omdat het afrekenen niet kon starten",
    credit_desc_returned_checkout_incomplete:
      "Terugbetaald omdat het afrekenen niet is voltooid",
    credit_desc_returned_payment_failed:
      "Terugbetaald omdat de uitgestelde betaling is mislukt",
    credit_desc_reversed_invoice_voided:
      "Teruggedraaid omdat de factuur is geannuleerd",
    credit_desc_reversed_refunded:
      "Teruggedraaid omdat de aankoop is terugbetaald of betwist",
    credit_desc_referral_commission:
      "Verwijzingscommissie voor het abonnement van een vriend",
    credit_desc_reversal_crypto_overpayment:
      "Terugdraaiing van een tegoed voor te veel betaalde crypto",
    credit_desc_reversal_prepaid_residual:
      "Terugdraaiing van een tegoed voor een vooruitbetaalde planwissel",
    credit_desc_unused_prepaid:
      "Ongebruikte vooruitbetaalde tijd van je vorige abonnement",
    credit_desc_purchased: "{{amount}} aan tegoed gekocht",
    credit_desc_referral_reversed:
      "Verwijzingscommissie teruggedraaid: {{reason}}",
    credit_desc_install_bonus: "Installatiebonus voor de desktop-app",
    credit_desc_crypto_overpayment:
      "Tegoed voor te veel betaalde {{currency}} op {{chain}}",
    storage_limit_exceeded: "Je opslag is vol.",
    storage_limit_description:
      "Nieuwe e-mail is gepauzeerd tot je ruimte vrijmaakt. Verwijder wat e-mails of upgrade je abonnement om weer e-mail te ontvangen. Je bestaande e-mail is veilig.",
    cancel_subscription: "Abonnement annuleren",
    cancel_subscription_description:
      "Je abonnement blijft actief tot het einde van de huidige factureringsperiode. Daarna wordt je account overgezet naar het gratis abonnement.",
    keep_plan: "Abonnement behouden",
    cancelling: "Annuleren...",
    continue_to_checkout: "Doorgaan naar afrekenen",
    redirect_payment_description:
      "Je wordt doorgestuurd naar onze beveiligde betalingsprovider om je aankoop te voltooien.",
    billing_unavailable:
      "Betalingen zijn tijdelijk niet beschikbaar. Probeer het over een paar minuten opnieuw.",
    checkout_rate_limited:
      "Te veel pogingen. Wacht een minuut en probeer het opnieuw.",
    checkout_already_active:
      "Je hebt al een actief abonnement. Vernieuw de pagina om het te zien.",
    checkout_session_mismatch:
      "Je sessie is op een ander netwerk of in een andere browser gestart. Log uit, log weer in en probeer het opnieuw.",
    checkout_family_group_member:
      "Je hoort al bij een gezinsgroep. Verlaat die groep voordat je een nieuwe maakt.",
    checkout_family_plan_active:
      "Je gezinsabonnement is al actief. Vernieuw de pagina om het te zien.",
    checkout_crypto_open_invoice_limit:
      "Je hebt te veel openstaande cryptofacturen. Rond er een af of annuleer er een en probeer het opnieuw.",
    checkout_crypto_active_card:
      "Zeg je kaartabonnement op voordat je met crypto betaalt.",
    checkout_unpaid_subscription:
      "Je laatste factuur is niet betaald. Betaal die in Instellingen, Facturering, en probeer het opnieuw.",
    checkout_pending_cancellation:
      "Je abonnement staat ingesteld om op te zeggen. Zet verlenging weer aan voordat je van abonnement wisselt.",
    checkout_duplicate_subscription:
      "Je hebt dit abonnement al. Vernieuw de pagina om het te zien.",
    checkout_provider_unreachable:
      "Onze betalingsprovider reageert niet. Wacht een minuut en probeer het opnieuw. Er is niets afgeschreven.",
    checkout_sca_required:
      "Je bank moet deze betaling bevestigen. Volg de instructies van je bank en probeer het opnieuw.",
    checkout_card_declined:
      "Je bank heeft de kaart geweigerd. Gebruik een andere kaart of neem contact op met je bank.",
    checkout_collection_failed:
      "De betaling kon niet worden geïnd. Werk je betaalmethode bij in Instellingen, Facturering, en probeer het opnieuw.",
    plan_not_available:
      "Dit abonnement is op dit moment niet te koop. Kies een ander abonnement of kom later terug.",
    failed_checkout:
      "De betaalpagina kon niet worden geopend. Probeer het opnieuw. Je facturering is ongewijzigd.",
    failed_billing_portal:
      "Het factureringsportaal kon niet worden geopend. Probeer het opnieuw. Je abonnement is ongewijzigd.",
    subscription_cancelled:
      "Abonnement geannuleerd. Het blijft actief tot het einde van de factureringsperiode.",
    failed_cancel_subscription:
      "Je abonnement kon niet worden opgezegd. Probeer het opnieuw. Je abonnement is nog actief.",
    subscription_reactivated: "Abonnement geheractiveerd",
    failed_reactivate:
      "Je abonnement kon niet opnieuw worden geactiveerd. Probeer het opnieuw.",
    daily: "Dagelijks",
    weekly: "Wekelijks",
    biweekly: "Tweewekelijks",
    monthly: "Maandelijks",
    unlimited: "Onbeperkt",
    test_notification: "Testmelding",
    test_notification_body: "Dit is een testmelding van Aster Mail",
    five_minutes: "5 minuten",
    fifteen_minutes: "15 minuten",
    thirty_minutes: "30 minuten",
    one_hour: "1 uur",
    two_hours: "2 uur",
    four_hours: "4 uur",
    eight_hours: "8 uur",
    five_keys: "5 sleutels",
    ten_keys: "10 sleutels",
    twenty_five_keys: "25 sleutels",
    auto_lock_after: "Automatisch vergrendelen na {{duration}} inactiviteit",
    hours: "{{count}} uur",
    hours_one: "{{count}} uur",
    days: "{{count}} dagen",
    days_one: "{{count}} dag",
    failed_get_auth_data:
      "Je aanmeldgegevens konden niet worden geladen. Probeer het opnieuw.",
    downgrade: "Downgraden",
    upgrade: "Upgraden",
    export: "Exporteren",
    upgrade_to: "Upgraden naar {{name}}",
    get_plan: "Kies {{name}}",
    save_percent: "Bespaar {{percent}}%",
    downgrade_to: "Downgraden naar {{name}}",
    payment: "Betaling",
    cancels: "Annuleert",
    renews: "Verlengt",
    your_feedback: "Feedback versturen",
    feedback_placeholder:
      "Beschrijf je idee of het probleem dat je hebt gevonden",
    feedback_not_encrypted:
      "Feedback is niet end-to-end versleuteld, dus voeg geen wachtwoorden, herstelcodes of andere privégegevens toe.",
    feedback_support_notice:
      "Dit formulier is bedoeld voor feedback, ideeën en bugmeldingen. Stuur voor vragen of hulp met je account in plaats daarvan een e-mail naar het supportteam via {{ email }}.",
    feedback_intro:
      "Deel een idee, meld een bug of laat het Aster-team weten wat je ervan vindt. Feedback opent geen supportverzoek. Neem voor hulp of een antwoord contact op met support.",
    support_intro:
      "Stuur het supportteam een e-mail voor hulp met je account, facturering of een probleem dat je niet zelf kunt oplossen.",
    support_email_label: "Support mailen",
    support_help_label: "Helpcentrum",
    support_help_desc:
      "Vind handleidingen en antwoorden op veelgestelde vragen.",
    support_status_label: "Servicestatus",
    support_status_desc: "Controleer of Aster een storing heeft.",
    support_security_label: "Beveiligingsprobleem melden",
    sending: "Verzenden...",
    send_feedback_button: "Feedback verzenden",
    thank_you_feedback: "Bedankt voor je feedback!",
    feedback_category_general: "Feedback",
    feedback_category_idea: "Idee",
    feedback_category_bug: "Bug",
    too_many_requests:
      "Je doet dat te snel. Wacht even en probeer het opnieuw.",
    please_log_in_feedback: "Meld je aan om feedback te verzenden.",
    failed_send_feedback:
      "Je feedback kon niet worden verzonden. Probeer het opnieuw.",
    other_ways_to_reach: "Contact opnemen met support",
    reset_to_defaults: "Standaardinstellingen herstellen",
    section_reset: "Sectie naar standaard hersteld",
    reset_all_confirm: "Alle instellingen naar standaard herstellen?",
    reset_section_confirm: "Deze sectie resetten?",
    reset_all_type_confirm:
      "Dit herstelt al je voorkeuren. Typ RESET om te bevestigen.",
    type_to_confirm: "Typ {{text}} om te bevestigen.",
    confirm_reset: "Reset bevestigen",
    delete_account_title: "Account verwijderen",
    delete_account_description:
      "Al je e-mails, mappen, contacten en versleutelingssleutels worden permanent verwijderd. Je kunt geen gegevens herstellen die aan dit account zijn gekoppeld.",
    type_delete_confirm: "Typ om verwijdering te bevestigen",
    type_to_confirm_placeholder: "Typ om te bevestigen",
    enter_password_confirm: "Voer je wachtwoord in om te bevestigen:",
    verifying_credentials: "Inloggegevens verifiëren...",
    failed_verify_credentials:
      "Onjuist wachtwoord. Probeer het opnieuw. Je account is ongewijzigd.",
    deleting_account: "Account verwijderen...",
    failed_delete_account:
      "Je account kon niet worden verwijderd. Controleer je wachtwoord en probeer het opnieuw. Je account is ongewijzigd.",
    "connection.title": "Verbinding",
    "connection.description": "Kies hoe je verbinding maakt met Aster-diensten",
    "connection.title_info":
      "Aster ondersteunt meerdere routes naar zijn servers. De route die je kiest bepaalt wie je IP-adres kan zien en hoe verzoeken ons bereiken. Je berichten blijven in beide gevallen end-to-end versleuteld.",
    "connection.direct": "Direct",
    "connection.direct_description":
      "Je apparaat maakt rechtstreeks verbinding met de Aster-servers. Dit is de snelste optie, maar Aster kan je IP-adres zien.",
    "connection.tor": "Tor",
    "connection.tor_description": "Routeer verkeer via het Tor-netwerk",
    "connection.tor_snowflake": "Tor met Snowflake",
    "connection.tor_snowflake_description":
      "Gebruik Snowflake-bridges voor censuurbestendigheid",
    "connection.cdn_relay": "CDN-relay",
    "connection.cdn_relay_description":
      "Verzoeken gaan via een relay die Aster op Cloudflare beheert voordat ze de servers van Aster bereiken. Voor je netwerk ziet het verkeer eruit als gewoon CDN-verkeer, wat kan helpen waar Aster geblokkeerd is. Aster ziet je IP-adres nog steeds. Gebruik Tor om het voor Aster te verbergen.",
    "connection.status_connected": "Verbonden",
    "connection.status_connecting": "Verbinden...",
    "connection.status_error":
      "Verbinding verbroken. Er wordt automatisch opnieuw verbinding gemaakt.",
    "connection.status_disconnected": "Niet verbonden",
    "connection.tor_unavailable_fallback":
      "Tor is niet beschikbaar in Aster Mail, dus je maakt nu rechtstreeks verbinding. Open Aster Mail in Tor Browser om Tor te gebruiken.",
    "connection.relay_unavailable_fallback":
      "CDN-relay is niet beschikbaar op dit adres, dus je maakt nu rechtstreeks verbinding.",
    "connection.tor_blocked":
      "Tor staat uit, dus Aster heeft dit verzoek geblokkeerd om te voorkomen dat je verkeer weglekt. Schakel Tor in om het door te laten.",
    "connection.tor_blocked_connecting":
      "Tor maakt nog verbinding, dus Aster heeft dit verzoek geblokkeerd om te voorkomen dat je verkeer weglekt. Wacht tot Tor verbonden is en probeer het dan opnieuw.",
    "connection.requires_native_app":
      "Beschikbaar in de desktop- en mobiele apps",
    "connection.requires_desktop_app": "Beschikbaar in de desktop-app",
    "connection.coming_soon": "Binnenkort beschikbaar",
    "connection.tor_warning":
      "Al het verkeer wordt via het Tor-netwerk gerouteerd. Verwacht langzamere prestaties.",
    domain_ownership_verification: "Domeineigendomsverificatie",
    txt_record: "TXT-record",
    mail_routing: "E-mailroutering",
    mx_record: "MX-record",
    sender_policy_framework: "Afzenderbeleidskader",
    spf_record: "SPF-record (TXT)",
    email_signing: "E-mailondertekening",
    dkim_record: "DKIM-record (TXT)",
    email_authentication_policy: "E-mailauthenticatiebeleid",
    dmarc_record: "DMARC-record (TXT)",
    tls_reporting: "TLS-rapportage",
    tlsrpt_record: "TLS-RPT-record",
    tlsrpt_description:
      "Ontvangende servers sturen je een dagelijks overzicht als versleutelde bezorging naar je domein mislukt, zodat je problemen ziet voordat je gebruikers ze merken.",
    dns_instruction_set_tlsrpt_host:
      "Kopieer de hostnaam hieronder naar het hostveld",
    dns_instruction_set_tlsrpt_value:
      "Plak de TLS-RPT-waarde exact zoals weergegeven",
    optional_step: "Optioneel",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX van Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "PST-, MBOX- of EML-bestanden",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "MBOX- of EML-export",
    any_email_import: "Elke e-mail",
    any_email_import_description: "MBOX-, EML-, CSV-, PST-bestanden",
    search_history: "Zoekgeschiedenis",
    folders_limit: "Mappen",
    onboarding_compose_title: "Schrijf je eerste bericht",
    onboarding_search_title: "Vind alles, privé",
    delete_imported_emails_confirm: "Geïmporteerde e-mails verwijderen?",
    import_delete_warning:
      "Hiermee verwijder je de berichten uit deze import definitief. Je kunt dit niet ongedaan maken.",
    all_emails_filter: "Alle e-mails",
    choose_label_color: "Kies labelkleur",
    hex_color_value: "Hex-kleurwaarde",
    fetch_imap_folders: "IMAP-mappen ophalen",
    imap_folder_selection: "IMAP-mapselectie",
    fetch_folders_instruction:
      'Klik op "Mappen ophalen" om beschikbare IMAP-mappen te laden.',
    test_incoming_connection: "Inkomende e-mailverbinding testen",
    test_smtp_connection: "SMTP-verbinding testen",
    show_sync_error_details: "Synchronisatiefoutdetails tonen",
    disable_two_factor_auth: "Tweefactorauthenticatie uitschakelen",
    disable_2fa_description:
      "Voer je authenticatorcode en wachtwoord in om 2FA uit te schakelen. Hierdoor wordt je account minder veilig.",
    authenticator_code: "Authenticatorcode",
    disabling: "Uitschakelen...",
    disable_2fa: "2FA uitschakelen",
    setup_two_factor_auth: "Tweefactorauthenticatie instellen",
    view_guide: "Handleiding bekijken",
    two_factor_guide_title: "Hoe tweefactorauthenticatie werkt",
    two_factor_guide_step_app:
      "Open de authenticator-app van je keuze op je telefoon.",
    two_factor_guide_step_scan:
      "Scan de QR-code met de app, of voer de geheime sleutel handmatig in als scannen niet lukt.",
    two_factor_guide_step_code:
      "Voer hieronder de 6-cijferige code in die de app genereert om de installatie te voltooien.",
    verify_2fa_setup:
      "Voer de 6-cijferige code van je authenticator-app in om de instelling te verifiëren",
    two_factor_auth_enabled: "Tweefactorauthenticatie ingeschakeld",
    backup_code_security_note:
      "Elke reservecode kan slechts één keer worden gebruikt. Bewaar ze veilig.",
    delete_alias_confirmation:
      "Deze alias verwijderen? Dit kan niet ongedaan worden gemaakt.",
    alias_too_new_title: "Deze alias kan nog niet worden verwijderd",
    alias_too_new_message:
      "Nieuwe aliassen blijven 30 dagen actief. Je kunt deze vanaf {{date}} verwijderen, of upgrade naar Supernova om aliassen meteen te verwijderen.",
    ghost_alias_too_new_title: "Deze ghost-alias kan nog niet verlopen",
    ghost_alias_too_new_message:
      "Nieuwe ghost-aliassen blijven 30 dagen actief. Je kunt deze vanaf {{date}} laten verlopen, of upgrade naar Supernova om ghost-aliassen meteen te laten verlopen.",
    delete_signature_confirmation:
      "Deze handtekening verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_domain_confirmation:
      "Dit domein verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_address_confirmation:
      "Dit adres verwijderen? Dit kan niet ongedaan worden gemaakt.",
    colorblind_protanopia: "Protanopie",
    enable_undo_send_label: "Verzenden ongedaan maken inschakelen",
    cancellation_period_label: "Annuleringsperiode in seconden",
    delete_your_account: "Verwijder je account",
    delete_account_grace_note:
      "Na je bevestiging wordt je account over 30 dagen verwijderd. Log vóór die tijd opnieuw in om dit te annuleren.",
    import_choose_file_step:
      'Klik hierboven naast je provider op "{{button}}" om je bestanden te uploaden',
    auto_discover_keys_title: "Ontvangersleutels automatisch ontdekken",
    encrypt_by_default_title: "Standaard versleutelen",
    encrypt_by_default_description:
      "Automatisch versleutelen wanneer een ontvanger een geverifieerde sleutel publiceert",
    require_encryption_title: "Versleuteling vereisen",
    require_encryption_description:
      "Voorkom onversleuteld verzenden naar ontvangers met bekende sleutels",
    show_encryption_indicators_title: "Versleutelingsindicatoren tonen",
    show_encryption_indicators_description:
      "Slotpictogrammen weergeven op versleutelde berichten",
    publish_keys_wkd_title: "Sleutels publiceren naar WKD",
    alias_pgp_title: "PGP gebruiken met aliassen",
    alias_pgp_description:
      "Als dit uit staat, bevat mail die je vanaf een alias verstuurt geen PGP-handtekening of sleutelgegevens die hem aan je account koppelen.",
    publish_keys_wkd_description:
      "Maak de sleutel van je primaire adres vindbaar via Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD publiceert geen sleutels voor aliassen of adressen van een eigen domein. Niet gedekt: {{addresses}}",
    publish_to_keyservers_title: "Publiceren naar sleutelservers",
    publish_to_keyservers_description:
      "Maak je sleutels vindbaar op openbare sleutelservers",
    info_forward_secrecy_title: "Wat is forward secrecy?",
    info_forward_secrecy_description:
      "Je versleutelingssleutels worden automatisch volgens een schema gewisseld. Zo kan één uitgelekte sleutel maar een beperkt deel van je nieuwe e-mail ontgrendelen. Om je e-mail op al je apparaten leesbaar te houden, bewaart je account je eerdere sleutels en kopieën van je berichten, beschermd met je wachtwoord. Wie je wachtwoord krijgt, kan je eerdere e-mail dus nog steeds lezen.",
    info_key_rotation_interval_title: "Sleutelrotatie-interval",
    info_key_rotation_interval_description:
      "Hoe vaak je versleutelingssleutel wordt gewisseld. Vaker wisselen is veiliger, maar vraagt iets meer overhead. Een week werkt goed voor de meeste mensen.",
    info_key_history_limit_title: "Sleutelgeschiedenislimiet",
    info_key_history_limit_description:
      "Hoeveel oude sleutels Aster bewaart zodat je oudere e-mails nog kunt ontsleutelen. Te laag instellen kan oudere berichten onleesbaar maken.",
    info_wkd_title: "Wat is WKD?",
    info_wkd_description:
      "Een standaard waarmee e-mailapps zoals Thunderbird of Proton automatisch je openbare sleutel vinden. Contacten kunnen versleutelde mail sturen zonder handmatige sleuteluitwisseling.",
    info_keyservers_title: "Wat zijn sleutelservers?",
    info_keyservers_description:
      "Openbare directory's waarin PGP-sleutels op e-mailadres doorzoekbaar zijn. Als je hier publiceert, kan iedereen je sleutel vinden. Bij de meeste sleutelservers kun je een sleutel na publicatie niet volledig verwijderen.",
    keyserver_urls_title: "Sleutelserver-URLs",
    keyserver_urls_description:
      "Extra sleutelservers om in te zoeken en naar te publiceren, naast de standaardservers (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Toevoegen",
    keyserver_remove: "Verwijderen",
    keyserver_defaults_label: "Standaard sleutelservers",
    keyserver_custom_label: "Aangepaste sleutelservers",
    keyserver_invalid_url: "Voer een geldige HTTPS-URL in",
    keyserver_saved: "Sleutelserverlijst opgeslagen",
    keyserver_publication_status: "Publicatiestatus",
    keyserver_status_published: "Gepubliceerd",
    keyserver_status_not_published: "Niet gepubliceerd",
    keyserver_status_awaiting: "Wacht op bevestiging",
    keyserver_status_failed: "Mislukt",
    keyserver_tip_published:
      "Je openbare sleutel staat op sleutelservers. Mensen die je adres opzoeken, kunnen hem vinden en e-mail aan jou versleutelen.",
    keyserver_tip_not_published:
      "Je openbare sleutel staat nog op geen enkele sleutelserver. Niemand kan hem vinden door te zoeken, dus publiceer hem alleen als je wilt dat mensen hem kunnen opzoeken om e-mail aan jou te versleutelen.",
    keyserver_tip_awaiting:
      "Een sleutelserver heeft een bevestigingsmail gestuurd. Open de mail en bevestig om het publiceren van je sleutel te voltooien.",
    keyserver_tip_failed:
      "Je sleutel is niet gepubliceerd. Probeer het over een paar minuten opnieuw.",
    keyserver_awaiting_hint:
      "Je sleutel is geüpload. Controleer je inbox op een bevestigingsmail van keys.openpgp.org en klik op de link om het publiceren af te ronden.",
    keyserver_failed_hint:
      "De keyserver heeft je sleutel geweigerd. Probeer opnieuw te publiceren.",
    keyserver_publish_btn: "Sleutel publiceren",
    keyserver_republish_btn: "Sleutel opnieuw publiceren",
    keyserver_permanent_warning:
      "Eenmaal gepubliceerde sleutels kunnen bij de meeste servers niet volledig worden verwijderd.",
    keyserver_addresses_title: "Te publiceren adressen",
    keyserver_addresses_hint:
      "Selecteer de adressen die je bij je openbare sleutel wilt vermelden. Iedereen kan zien dat de geselecteerde adressen dezelfde sleutel delen. De sleutelserver stuurt een bevestigingsmail naar elk adres.",
    keyserver_key_update_failed:
      "De geselecteerde adressen konden niet aan je sleutel worden toegevoegd. Probeer het opnieuw.",
    keyserver_add_custom_label: "Aangepaste server toevoegen",
    info_require_encryption_title: "Versleuteling vereisen",
    info_require_encryption_description:
      "Verstuurt alleen e-mails die end-to-end versleuteld kunnen worden. Als een ontvanger geen PGP-sleutel heeft, wordt het bericht niet verzonden.",
    info_storage_format_title: "Over opslagformaat",
    info_storage_format_description:
      "Aster Server bewaart je versleutelde e-mails in de standaardopslag van Aster. Privé-IPFS bewaart ze in inhoudsgeadresseerde opslag die ook op de servers van Aster draait. In beide gevallen kunnen alleen je sleutels ze ontsleutelen.",
    info_block_fonts_title: "Waarom externe lettertypen blokkeren?",
    info_block_fonts_description:
      "E-mails kunnen lettertypen van externe servers laden. Daarbij ziet de server van de afzender je IP-adres en wanneer je de e-mail opende, net als een trackingpixel.",
    info_block_css_title: "Waarom externe stylesheets blokkeren?",
    info_block_css_description:
      "Externe CSS-bestanden in e-mails werken als verborgen trackers. Ze vertellen de server van de afzender je IP, wanneer je opende en welk apparaat je gebruikt.",
    info_strip_exif_title: "Wat zijn afbeeldingsmetadata?",
    info_strip_exif_description:
      "Foto's van telefoons en camera's bevatten verborgen gegevens, zoals GPS-coördinaten, apparaatmodel, tijdstempel en lensgegevens. Als je een afbeelding verstuurt, gaan deze gegevens mee. Aster verwijdert ze vóór het uploaden, zodat ontvangers alleen de pixels zien.",
    info_spy_pixels_title: "Wat zijn spionagepixels?",
    info_spy_pixels_description:
      "Onzichtbare 1x1-afbeeldingen in e-mails. Bij het laden ziet de afzender je IP, wanneer je het bericht opende en je apparaattype. Aster verwijdert ze voordat ze kunnen laden.",
    info_folder_lock_mode_title: "Mapvergrendelingsmodus",
    info_folder_lock_mode_description:
      "Sessie vergrendelt de map bij het sluiten van de app. Bij verlaten vergrendelt het direct bij wegnavigeren, zodat je elke keer je wachtwoord nodig hebt.",
    info_block_remote_images_title: "Waarom externe afbeeldingen blokkeren?",
    info_block_remote_images_description:
      "Wanneer een e-mail afbeeldingen laadt van externe servers, kan de afzender je IP-adres en het tijdstip van openen zien. Blokkeren beschermt deze informatie.",
    info_remote_image_loading_title: "Afbeeldingsladingopties",
    info_remote_image_loading_description:
      "Nooit: altijd blokkeren. Vragen: elke keer een melding tonen. Altijd: laden zonder vragen. Dit beheert uitzonderingen op je afbeeldingsblokkering.",
    info_tracking_protection_title: "Trackingbeveiliging",
    info_tracking_protection_description:
      "Voorkomt dat e-mails aan de afzender doorgeven dat je ze opent. Afzenders gebruiken trackingpixels, lettertypen en CSS om bij te houden wie hun e-mails heeft geopend en wanneer.",
    info_block_tracking_links_title: "Wat zijn trackinglinks?",
    info_block_tracking_links_description:
      "Marketingmails voegen verborgen labels toe aan hun links, zoals utm_source, fbclid en gclid. Die labels vertellen de afzender uit welke campagne je komt en bevestigen dat je hebt geklikt. Aster haalt ze uit elke link in een bericht, zodat de link dezelfde pagina opent zonder iets terug te melden.",
    info_two_factor_auth_title: "Tweefactorauthenticatie",
    info_two_factor_auth_description:
      "Voegt een tweede beveiligingslaag toe bij het inloggen. Na je wachtwoord voer je een 6-cijferige code in vanuit je authenticator-app.",
    info_session_timeout_title: "Sessie-time-out",
    info_session_timeout_description:
      "Logt je automatisch uit na een periode van inactiviteit. Handig op gedeelde computers of als je bescherming wilt wanneer je wegloopt.",
    info_login_alerts_title: "Inlogwaarschuwingen",
    info_login_alerts_description:
      "Stuurt je een e-mail wanneer er op je account wordt ingelogd vanaf een nieuw apparaat of een nieuwe locatie. Zo ontdek je onbevoegde toegang vroegtijdig.",
    info_external_link_warnings_title: "Externe linkwaarschuwingen",
    info_external_link_warnings_description:
      "Toont een waarschuwing voordat een link buiten Aster wordt geopend. Helpt phishingpogingen te herkennen voordat je doorklikt.",
    info_auto_discover_keys_title: "Sleutels automatisch ontdekken",
    info_auto_discover_keys_description:
      "Zoekt tijdens het schrijven van een bericht de openbare sleutels van je ontvangers via WKD, DANE, Autocrypt en openbare keyservers. Als je ondertekende e-mail van buiten Aster opent, wordt ook de sleutel van de afzender opgezocht om de handtekening te controleren, behalve in de vergrendelingsmodus.",
    info_encrypt_by_default_title: "Standaard versleutelen",
    info_encrypt_by_default_description:
      "Versleutelt uitgaande e-mails automatisch wanneer de sleutel van een ontvanger via WKD of DANE van diens eigen domein komt, of via Autocrypt. Aster kan een sleutel die alleen op een openbare keyserver staat niet verifiëren. Klik op het hangslot in het bericht om zo'n sleutel te gebruiken.",
    info_show_encryption_indicators_title: "Versleutelingsindicatoren",
    info_show_encryption_indicators_description:
      "Toont een slotpictogram bij e-mails dat aangeeft of een bericht versleuteld, ondertekend of geen van beide is, zodat je in één oogopslag ziet wat beschermd is.",
    info_force_dark_mode_title: "Donkere modus afdwingen voor e-mails",
    info_force_dark_mode_description:
      "Herschrijft e-mailstijlen voor een donkere achtergrond en lichte tekst zolang Aster het donkere thema gebruikt. Handig als helderwitte e-mails zwaar zijn voor je ogen.",
    info_undo_send_title: "Verzenden ongedaan maken",
    info_undo_send_description:
      "Geeft je kort de tijd om een e-mail te annuleren nadat je die hebt verzonden. Er wordt niets verzonden totdat de timer is afgelopen.",
    info_spam_sensitivity_title: "Spamgevoeligheid",
    info_spam_sensitivity_description:
      "Hoog vangt meer spam, maar kan af en toe echte e-mails markeren. Laag laat meer door, met minder onterechte markeringen. Medium werkt voor de meeste mensen goed.",
    info_conversation_grouping_title: "Gesprekgroepering",
    info_conversation_grouping_description:
      "Groepeert e-mails met hetzelfde onderwerp in één thread. Maakt het gemakkelijker een gesprek te volgen.",
    one_click_unsubscribe_supported: "Uitschrijven met één klik ondersteund",
    open_unsubscribe_page: "Uitschrijfpagina openen",
    font_size: "Tekstgrootte",
    vision: "Zicht",
    color_vision: "Kleurenzicht",
    reading: "Lezen",
    motion_layout: "Beweging & lay-out",
    high_contrast: "Hoog contrast",
    reduce_transparency: "Transparantie verminderen",
    reduce_transparency_description:
      "Verwijder vervagingseffecten en verhoog de dekking van overlays",
    underline_links: "Links onderstrepen",
    underline_links_description:
      "Links altijd onderstrepen voor eenvoudigere herkenning",
    dyslexia_friendly_font: "Dyslexievriendelijk lettertype",
    dyslexia_friendly_font_description:
      "Gebruik OpenDyslexic, een lettertype ontworpen voor leesbaarheid",
    text_spacing: "Tekstafstand",
    text_spacing_description:
      "Vergroot regelhoogte, letterafstand en woordafstand",
    reduce_motion: "Beweging verminderen",
    reduce_motion_description: "Minimaliseer animaties en overgangen",
    compact_mode: "Compacte modus",
    compact_mode_description: "Toon meer inhoud met minder ruimte",
    enable_shortcuts_description: "Gebruik sneltoetsen in de hele app",
    font_size_small: "Klein",
    font_size_default: "Standaard",
    font_size_large: "Groot",
    font_size_extra_large: "Extra groot",
    colorblind_none: "Geen",
    colorblind_deuteranopia: "Deuteranopie",
    colorblind_tritanopia: "Tritanopie",
    colorblind_achromatopsia: "Grijstinten",
    create_email_alias: "E-mailalias aanmaken",
    email_aliases: "E-mailaliassen",
    custom_domains_label: "Aangepaste domeinen",
    standard_aliases: "Standaard",
    create_alias: "Alias aanmaken",
    alias_address: "Aliasadres",
    generate_random: "Willekeurig genereren",
    alias_copied: "Alias naar klembord gekopieerd",
    address_copied: "Adres naar klembord gekopieerd",
    set_as_primary: "Instellen als primair adres",
    primary_badge: "Primair",
    primary_address_label: "Primair adres",
    change_address: "Adres wijzigen",
    address_change_title: "Wijzig je adres",
    address_change_intro_lead: "Lees wat er verandert voordat je doorgaat.",
    address_change_keep_old_title: "Je houdt {{email}}",
    address_change_keep_old_body:
      "Berichten aan dat adres komen nog steeds in je inbox, en je kunt er op al je apparaten mee inloggen.",
    address_change_no_limit_title: "Je oude adres blijft van jou",
    address_change_no_limit_body:
      "Het telt niet mee voor je aliaslimiet, niemand anders kan het claimen en het kan niet worden verwijderd.",
    address_change_once_title: "Eén wijziging per 30 dagen",
    address_change_once_body:
      "Na deze wijziging kun je het op {{date}} opnieuw wijzigen.",
    address_change_effect_alias_title: "{{email}} is dan geen alias meer",
    address_change_effect_alias_body:
      "Regels, doorsturen, handtekeningen en omgekeerde aliassen die je voor dit alias hebt ingesteld, worden verwijderd. Berichten aan dit adres blijven binnenkomen, nu als je primaire adres.",
    address_change_permanent_title: "Je kunt dit niet ongedaan maken",
    address_change_permanent_body:
      "{{email}} kan niet opnieuw je primaire adres worden.",
    address_change_pick_title: "Kies je nieuwe adres",
    address_change_use_alias: "Een van je aliassen gebruiken",
    address_change_alias_placeholder: "Kies een alias",
    address_change_alias_search: "Aliassen zoeken",
    address_change_alias_no_results:
      "Geen aliassen komen overeen met je zoekopdracht.",
    address_change_use_new: "Een nieuw adres kiezen",
    address_change_name_rule:
      "Gebruik 3 tot 40 letters, cijfers of punten. Een punt mag niet aan het begin of eind staan en punten mogen zich niet herhalen.",
    address_change_name_placeholder: "jouwnaam",
    primary_address_info:
      "Met een Supernova- of Family-abonnement kun je je adres eens per 30 dagen wijzigen. Je oude adres blijft van jou: het ontvangt nog steeds mail en je logt er nog steeds mee in.",
    primary_address_info_new_domain:
      "Als je je vóór de lancering van aster.me hebt geregistreerd, kun je je adres bij elk abonnement één keer gratis wijzigen naar aster.me. Met een Supernova- of Family-abonnement kun je je adres eens per 30 dagen wijzigen. Je oude adres blijft van jou: het ontvangt nog steeds mail en je logt er nog steeds mee in.",
    address_change_checking: "Beschikbaarheid controleren",
    address_change_available: "{{email}} is beschikbaar",
    address_change_unavailable: "{{email}} is niet beschikbaar",
    address_change_same_as_current: "Dat is al je adres",
    address_change_check_failed:
      "Kan dit adres niet controleren. Probeer het zo meteen opnieuw.",
    address_change_review_title: "Controleer de wijziging",
    address_change_from: "Nu",
    address_change_to: "Daarna",
    address_change_effect_sending:
      "Berichten die je verstuurt komen van {{email}}.",
    address_change_effect_key:
      "Je encryptiesleutel blijft hetzelfde en krijgt {{email}} als tweede identiteit.",
    address_change_effect_signed_in: "Je blijft overal ingelogd.",
    address_change_effect_final:
      "De wijziging is definitief. Typ je nieuwe adres om door te gaan.",
    address_change_type_to_confirm: "Typ {{email}} om te bevestigen",
    address_change_password_title: "Bevestig dat jij het bent",
    address_change_password_body: "Voer je wachtwoord in om door te gaan.",
    address_change_code_resent: "Nieuwe code verzonden.",
    address_change_code_title: "Voer je bevestigingscode in",
    address_change_code_inbox_tab:
      "Ga naar inbox opent je inbox in een nieuw tabblad en houdt dit venster open.",
    address_change_resume: "Adreswijziging afronden",
    address_change_code_body:
      "Zoek in {{email}} naar een code van 6 cijfers. Die verloopt over 15 minuten.",
    address_change_code_label: "Bevestigingscode",
    address_change_done_title: "Je adres is nu {{email}}",
    address_change_done_body:
      "{{email}} blijft e-mail ontvangen en laat je nog steeds inloggen.",
    address_change_done_partial:
      "Je adres is gewijzigd, maar je versleutelingssleutel is niet volledig bijgewerkt. Tot die tijd staat je nieuwe adres niet op je sleutel.",
    address_change_updating_key: "Je encryptiesleutel wordt bijgewerkt",
    address_change_failed: "Kan je adres niet wijzigen. Probeer het opnieuw.",
    address_change_code_too_many:
      "Te veel onjuiste codes. Start de wijziging opnieuw om een nieuwe code te krijgen.",
    address_change_code_expired:
      "Die code is verlopen. Start de wijziging opnieuw om een nieuwe te krijgen.",
    address_change_taken_now:
      "Iemand anders heeft dat adres al. Kies een ander adres.",
    address_change_code_invalid: "Die code klopt niet.",
    address_change_locked_plan:
      "Je adres wijzigen is een functie van Supernova en Family.",
    address_change_locked_cooldown:
      "Je kunt je adres weer wijzigen op {{date}}.",
    address_change_locked_cooldown_unknown:
      "Je hebt je adres in de afgelopen 30 dagen gewijzigd, dus je kunt het nog niet opnieuw wijzigen.",
    address_change_once_unknown:
      "Na deze wijziging kun je het over 30 dagen opnieuw wijzigen.",
    address_change_free_title: "Je overstap naar aster.me is gratis",
    address_change_free_body:
      "Je kunt dit één keer doen, bij elk abonnement. Voor latere wijzigingen geldt de limiet van je abonnement.",
    address_change_free_info:
      "Je kunt je adres bij elk abonnement één keer gratis wijzigen naar aster.me. Je oude adres blijft van jou: het ontvangt nog steeds mail en je logt er nog steeds mee in.",
    address_change_password_wrong: "Dat wachtwoord is niet juist.",
    address_change_not_eligible: "Je kunt je adres nu niet wijzigen.",
    address_change_too_many_requests:
      "Je hebt te veel adreswijzigingen gestart. Probeer het over een uur opnieuw.",
    address_change_resend_too_soon:
      "Wacht even voordat je een nieuwe code aanvraagt.",
    address_change_send_failed:
      "Kan de code niet verzenden. Probeer het over een paar minuten opnieuw.",
    address_change_invalid_address:
      "Dat adres is niet geldig. Kies een ander adres.",
    address_change_locked_account_kind:
      "Alleen persoonlijke accounts kunnen hun adres wijzigen.",
    address_change_locked_custom_domain:
      "Adressen op je eigen domein kun je hier niet wijzigen.",
    address_change_locked_unavailable:
      "Je adres wijzigen is nu niet beschikbaar.",
    address_change_eligibility_failed:
      "Kan niet controleren of je je adres kunt wijzigen.",
    address_change_domain_label: "Domein",
    primary_address_set: "Primair adres bijgewerkt",
    primary_address_reset: "Terugzetten naar je standaardadres",
    also_receives_at: "Ontvangt ook op {{email}}",
    alias_grace_days: "{{days}}d resterend",
    domain_grace_days: "{{days}}d resterend",
    domain_grace_upgrade_hint: "Upgrade om dit domein actief te houden",
    domain_shared_by: "Gedeeld door {{owner}}",
    domain_shared_hint:
      "Dit domein hoort bij een ander lid van je Familie-abonnement. Alleen de eigenaar kan de instellingen wijzigen.",
    domain_shared_label: "Gedeeld",
    alias_reserved: "Gereserveerd",
    alias_original_label: "Oorspronkelijk adres",
    alias_original_hint:
      "Het telt niet mee voor je aliaslimiet en blijft aan, zodat je e-mail blijft ontvangen.",
    alias_grace_upgrade_hint: "Upgrade om deze alias actief te houden",
    alias_reserved_upgrade_hint: "Upgrade om deze alias te heractiveren",
    invalid_address: "Voer een geldig e-mailadres in.",
    alias_already_taken: "Deze alias is al in gebruik. Probeer een andere.",
    alias_create_failed:
      "Kan deze alias niet aanmaken. Probeer het opnieuw. Je andere aliassen zijn ongewijzigd.",
    alias_generate_failed: "Kan geen alias genereren. Probeer het opnieuw.",
    alias_invalid:
      "Deze alias is niet geldig. Gebruik alleen letters, cijfers, punten, underscores en koppeltekens.",
    domain_not_available:
      "Dit domein is op dit moment niet beschikbaar. Probeer een ander.",
    failed_create_address: "Kan dit adres niet opslaan. Probeer het opnieuw.",
    domain_limit_reached: "Domeinlimiet bereikt",
    add_custom_domain: "Aangepast domein toevoegen",
    domain_name_label: "Domeinnaam",
    invalid_domain: "Voer een geldig domein in.",
    failed_add_domain:
      "Kan dit domein niet toevoegen. Probeer het opnieuw. Je andere domeinen zijn ongewijzigd.",
    configure_dns_for: "DNS configureren voor {{domain}}",
    dns_instruction_login: "Log in bij je domeinregistrar of DNS-provider",
    dns_instruction_navigate: "Ga naar het DNS-beheer van je domein",
    dns_instruction_add_txt:
      "Voeg een nieuw TXT-record toe met de host en waarde hieronder",
    dns_instruction_save_wait: "Sla je wijzigingen op en wacht op propagatie",
    dns_instruction_set_priority:
      "Stel de prioriteit en mailserver in zoals hieronder weergegeven",
    dns_instruction_save: "Sla je wijzigingen op",
    dns_instruction_add_txt_settings:
      "Voeg een nieuw TXT-record toe in je DNS-instellingen",
    dns_instruction_set_spf: "Stel de waarde in op het onderstaande SPF-record",
    dns_instruction_merge_spf:
      "Als je al een SPF-record hebt, voeg dan de include:-richtlijn toe aan je bestaande record",
    dns_instruction_set_dmarc_host:
      "Kopieer de hostnaam hieronder naar het hostveld",
    dns_instruction_set_dmarc_value:
      "Stel de waarde in op het onderstaande DMARC-beleid",
    edit_external_account: "Extern account bewerken",
    add_external_account: "Extern account toevoegen",
    edit_account: "Account bewerken",
    save_account: "Account opslaan",
    update_account_button: "Account bijwerken",
    security_manual: "Handmatig",
    security_auto: "Automatisch",
    security_implicit: "Impliciet",
    security_none_warning:
      "Zonder versleuteling kunnen je wachtwoord en e-mail onbeschermd tussen Aster en je andere provider worden verzonden.",
    security_none: "Geen",
    email_required: "Voer een e-mailadres in.",
    valid_email_required:
      "Voer een geldig e-mailadres in, zoals naam@example.com.",
    incoming_server_required: "Voer de server voor inkomende e-mail in.",
    private_address_error:
      "Voer een openbare mailserver in, geen lokaal of privéadres. Gebruik de openbare hostnaam die je van je provider hebt gekregen.",
    username_required: "Voer een gebruikersnaam in voor dit account.",
    password_required: "Voer een wachtwoord in voor dit account.",
    connection_timeout_error: "Voer een time-out in tussen 5 en 120 seconden.",
    fill_server_first:
      "Voer eerst de server, gebruikersnaam en het wachtwoord in om de verbinding te testen.",
    fill_smtp_first:
      "Voer eerst de gegevens van de uitgaande server in om deze te testen.",
    fill_connection_first:
      "Voer eerst de verbindingsgegevens in om de verbinding te testen.",
    connection_test_failed:
      "De verbindingstest is mislukt. Controleer hieronder de server, poort en het wachtwoord. Je opgeslagen verbinding is ongewijzigd.",
    account_updated: "Account bijgewerkt",
    account_added: "Account toegevoegd",
    account_settings_not_saved:
      "Account opgeslagen, maar de synchronisatie- en geavanceerde instellingen zijn niet opgeslagen",
    failed_update_account:
      "Kan dit account niet bijwerken. Probeer het opnieuw. Je eerdere instellingen zijn nog actief.",
    failed_add_account: "Kan dit account niet toevoegen. Probeer het opnieuw.",
    switch_failed: "Kan niet van account wisselen. Probeer het opnieuw.",
    unexpected_error: "Er is iets misgegaan. Probeer het opnieuw.",
    failed_sync:
      "De synchronisatie is niet voltooid. Aster Mail probeert het automatisch opnieuw, en je e-mail aan beide kanten is veilig.",
    failed_delete_emails_external:
      "Kan deze e-mails niet verwijderen uit je gekoppelde account. Probeer het opnieuw.",
    failed_fetch_folders_external:
      "Kan de mappen van je gekoppelde account niet laden. Probeer het opnieuw.",
    external_sign_in_rejected:
      "De mailserver heeft deze gebruikersnaam en dit wachtwoord niet geaccepteerd. Controleer ze opnieuw. Als je provider een app-wachtwoord vereist, voer je dat in.",
    external_mailbox_access_off:
      "Je e-mailprovider heeft de aanmelding geaccepteerd, maar de mailbox niet geopend. Zet IMAP-toegang aan in de instellingen van je e-mailaccount om dit account te gebruiken, en probeer het daarna opnieuw.",
    external_server_unreachable:
      "Aster Mail kan geen verbinding maken met deze mailserver. Controleer de servernaam, de poort en de beveiligingsinstelling en probeer het opnieuw.",
    external_reconnect_required:
      "Je provider accepteert de opgeslagen aanmelding voor dit account niet meer. Als je het account wilt blijven gebruiken, koppel je het opnieuw.",
    external_message_rejected:
      "De mailserver van dit account heeft geweigerd dit bericht te verzenden.",
    external_send_reconnect_required:
      "Als je vanaf dit account wilt verzenden, koppel je het opnieuw en geef je Aster Mail toestemming om e-mail te verzenden.",
    external_provider_not_ready:
      "Je provider heeft de aanmelding geaccepteerd, maar heeft de mailbox nog niet geopend voor Aster Mail. Wacht een paar minuten en probeer het daarna opnieuw.",
    oauth_folder_picker_title: "Kies mappen om te synchroniseren",
    oauth_folder_picker_description:
      "Aster Mail kopieert alleen e-mail uit de mappen die je selecteert. Postvak IN is al geselecteerd.",
    oauth_folder_picker_load_failed:
      "De mappen van dit account kunnen niet worden geladen.",
    oauth_folder_picker_none_selected: "Selecteer ten minste één map.",
    oauth_folder_picker_start: "Synchronisatie starten",
    show_password_toggle: "Wachtwoord tonen",
    hide_password_toggle: "Wachtwoord verbergen",
    hide_smtp_password: "SMTP-wachtwoord verbergen",
    show_smtp_password: "SMTP-wachtwoord tonen",
    please_enter_password: "Voer je wachtwoord in om door te gaan.",
    please_enter_2fa_code: "Voer de huidige code uit je authenticator-app in.",
    invalid_2fa_code:
      "Die code komt niet overeen. Voer de huidige code uit je authenticator-app in.",
    incorrect_password_error:
      "Onjuist wachtwoord. Probeer het opnieuw. Je account is niet vergrendeld.",
    failed_retrieve_auth:
      "Kan je aanmeldgegevens niet laden. Probeer het opnieuw.",
    failed_verify_password: "Onjuist wachtwoord. Probeer het opnieuw.",
    failed_export_private_key:
      "Kan je sleutel niet exporteren. Probeer het opnieuw. Je sleutel is ongewijzigd.",
    type_regenerate: "Typ regenerate",
    client_side_encryption: "Clientzijde-versleuteling",
    client_side_encryption_description:
      "Alle versleuteling vindt plaats in je browser voordat gegevens je apparaat verlaten",
    zero_knowledge_storage: "Zero-access-opslag",
    zero_knowledge_storage_description:
      "Je opgeslagen e-mail is versleuteld met sleutels die alleen jij hebt.",
    email_content_attachments: "E-mailinhoud & bijlagen",
    folder_names_structure: "Mapnamen & structuur",
    drafts_signatures: "Concepten & handtekeningen",
    contact_information_label: "Contactinformatie",
    auto_discover_keys_description:
      "Tijdens het schrijven sleutels van ontvangers zoeken via WKD, DANE en keyservers",
    key_published_wkd: "Sleutel gepubliceerd naar WKD",
    key_removed_wkd: "Sleutel verwijderd van WKD",
    failed_publish_wkd:
      "Kan je openbare sleutel niet publiceren in de openbare map. Probeer het opnieuw. Je sleutels zijn ongewijzigd.",
    failed_remove_wkd:
      "Kan je sleutel niet verwijderen uit de openbare map. Probeer het opnieuw.",
    key_published_keyserver: "Sleutel gepubliceerd naar sleutelserver",
    keyserver_publish_unconfirmed:
      "Publicatieverzoek verzonden, maar de status kon niet worden bevestigd.",
    failed_publish_keyserver:
      "Kan je openbare sleutel niet publiceren op de sleutelserver. Probeer het opnieuw.",
    mailto_unregister_manual:
      "Om te voorkomen dat Aster Mail mailto-links opent, verwijder je de handler in je browserinstellingen.",
    failed_save_setting:
      "Kan deze instelling niet opslaan. Probeer het opnieuw.",
    keys_cannot_remove_keyservers:
      "Zodra een sleutel op een openbare keyserver staat, kan hij niet meer worden verwijderd. Denk hier goed over na voordat je publiceert.",
    copied_to_clipboard: "Naar klembord gekopieerd",
    category_storage_limits: "Opslag & limieten",
    category_email_features: "E-mailfuncties",
    category_organization: "Organisatie",
    category_security_plans: "Beveiliging",
    category_privacy: "Privacy",
    category_import_export: "Importeren & exporteren",
    category_support: "Ondersteuning",
    category_apps_integrations: "Apps & integraties",
    feature_secure_storage: "Veilige opslag",
    feature_max_attachment: "Maximale bijlagegrootte",
    feature_daily_send_limit: "Dagelijkse verzendlimiet",
    feature_email_retention: "E-mailretentie",
    feature_e2e_encryption: "End-to-end-versleuteling",
    feature_zero_knowledge: "Zero-access-architectuur",
    feature_email_aliases: "E-mailaliassen",
    feature_custom_domains: "Aangepaste domeinen",
    feature_scheduled_sending: "Gepland verzenden",
    feature_undo_send: "Verzenden ongedaan maken",
    feature_read_receipts: "Leesbevestigingen",
    feature_email_templates: "E-mailsjablonen",
    feature_auto_responder: "Automatisch antwoord",
    feature_smart_folders: "Slimme mappen",
    feature_advanced_search: "Geavanceerd zoeken",
    feature_contacts: "Contacten",
    feature_contact_groups: "Contactgroepen",
    feature_two_factor: "Tweefactorauthenticatie",
    feature_recovery_codes: "Herstelcodes",
    feature_password_folders: "Wachtwoordbeveiligde mappen",
    feature_session_management: "Sessiebeheer",
    feature_login_notifications: "Inlogmeldingen",
    feature_encrypted_exports: "Versleutelde exports",
    feature_hardware_key: "Hardwaresleutelondersteuning",
    feature_no_ads: "Geen advertenties",
    feature_no_tracking: "Geen tracking",
    feature_anonymous_signup: "Anonieme registratie",
    feature_tor_support: "Tor-ondersteuning",
    feature_link_tracking: "Linktrackeringsbescherming",
    feature_remote_image_blocking: "Externe afbeeldingen blokkeren",
    feature_import_gmail: "Importeren vanuit Gmail",
    feature_import_outlook: "Importeren vanuit Outlook",
    feature_export_emails: "E-mails exporteren",
    feature_export_contacts: "Contacten exporteren",
    feature_help_center: "Toegang tot helpcentrum",
    feature_community_forum: "Communityforum",
    feature_email_support: "E-mailondersteuning",
    feature_priority_support: "Prioriteitsondersteuning",
    feature_response_time: "Reactietijd",
    feature_web_app: "Webapp",
    feature_android_app: "Android-app",
    feature_desktop_app: "Desktop-app",
    feature_browser_extension: "Browserextensie",
    feature_caldav: "Aster Calendar",
    feature_labels: "Labels",
    feature_mbox_import: "MBOX-import",
    feature_two_factor_auth: "Tweefactorauthenticatie",
    feature_password_protected_folders: "Wachtwoordbeveiligde mappen",
    feature_link_tracking_protection: "Linktrackeringsbescherming",
    feature_ios_app: "iOS-app",
    feature_imap_smtp: "IMAP/SMTP-toegang",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "API-toegang",
    feature_100_emails: "100 e-mails",
    feature_200_emails: "200 e-mails",
    feature_500_emails: "500 e-mails",
    feature_10_seconds: "10 seconden",
    feature_30_seconds: "30 seconden",
    feature_60_seconds: "60 seconden",
    feature_30_days: "30 dagen",
    feature_1_year: "1 jaar",
    feature_48_hours: "48 uur",
    feature_24_hours: "24 uur",
    plan_personal: "Persoonlijk",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Gratis",
    per_month: "/maand",
    for_life: "voor het leven",
    back_to_plans: "Terug naar abonnementen",
    compare_all_features: "Alle functies vergelijken",
    continue_with_plan: "Doorgaan met {{plan}}",
    select_your_plan: "Selecteer je abonnement",
    plan_features: "{{plan}}-functies",
    all_plans_include_privacy:
      "Alle abonnementen bevatten onze kern privacy- en beveiligingsfuncties.",
    upgrade_downgrade_anytime:
      "Upgrade of downgrade op elk moment via je instellingen.",
    features: "Functies",
    protect_folder: "Map beveiligen",
    unlock_folder: "Map ontgrendelen",
    change_folder_password: "Wachtwoord wijzigen",
    remove_folder_password: "Wachtwoord verwijderen",
    folder_password: "Mapwachtwoord",
    set_password: "Wachtwoord instellen",
    unlock_button: "Ontgrendelen",
    update_password_button: "Wachtwoord bijwerken",
    remove_protection: "Beveiliging verwijderen",
    submit: "Indienen",
    enter_strong_password: "Voer een sterk wachtwoord in",
    re_enter_password: "Voer je wachtwoord opnieuw in",
    keep_saved_password: "Laat leeg om het opgeslagen wachtwoord te behouden",
    enter_your_password: "Voer je wachtwoord in",
    enter_current_password_folder: "Voer huidig wachtwoord in",
    enter_new_password_folder: "Voer nieuw wachtwoord in",
    re_enter_new_password: "Voer nieuw wachtwoord opnieuw in",
    enter_password_to_confirm: "Voer je wachtwoord in om te bevestigen",
    password_min_8: "Gebruik minstens 8 tekens.",
    passwords_do_not_match_folder:
      "De wachtwoorden komen niet overeen. Voer ze opnieuw in.",
    choose_stronger_password:
      "Dit wachtwoord is zwak. Gebruik een langer of gevarieerder wachtwoord.",
    enter_password_required: "Voer je wachtwoord in om door te gaan.",
    enter_current_password_required: "Voer je huidige wachtwoord in.",
    new_password_min_8: "Gebruik minstens 8 tekens.",
    new_passwords_do_not_match:
      "De wachtwoorden komen niet overeen. Voer ze opnieuw in.",
    choose_stronger_new_password:
      "Dit wachtwoord is zwak. Gebruik een langer of gevarieerder wachtwoord.",
    enter_password_confirm_required: "Voer je wachtwoord in om door te gaan.",
    no_password_recovery_title: "Dit wachtwoord kan niet worden hersteld.",
    no_password_recovery_desc:
      "Als je dit wachtwoord vergeet, kan niemand deze map voor je herstellen. Bewaar het op een veilige plek.",
    folder_protected_desc:
      "Deze map is beveiligd. Voer je wachtwoord in om de inhoud te bekijken.",
    remove_protection_warning_title: "Wachtwoord van deze map verwijderen",
    remove_protection_warning_desc:
      "Hierna kan iedereen die bij je account is aangemeld deze map lezen zonder apart wachtwoord. Zorg ervoor dat je account zelf goed beveiligd is.",
    password_strength_label: "Wachtwoordsterkte",
    all_emails_conversations: "Alle e-mails en gesprekken",
    drafts_templates: "Concepten en sjablonen",
    custom_folders_labels: "Aangepaste mappen en labels",
    contacts_address_book: "Contacten en adresboek",
    account_preferences_settings: "Accountvoorkeuren en instellingen",
    encryption_keys_security: "Versleutelingssleutels en beveiligingsgegevens",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Typ hier {word}",
    enter_your_password_placeholder: "Voer je wachtwoord in",
    all_info_permanently_deleted:
      "Al je informatie wordt permanent verwijderd.",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    color_vision_description:
      "Pas kleurfilters toe om de interface aan te passen voor kleurenzichtafwijkingen",
    motion_layout_description: "Beheer animaties en interfacedichtheid",
    manage_encryption_description:
      "Beheer je versleutelingssleutels en accountherstel",
    password_required_title: "Wachtwoord vereist",
    enter_password_view_settings:
      "Voer je wachtwoord in om versleutelingsinstellingen te bekijken",
    created_date: "Aangemaakt {{date}}",
    export_public_key_label: "Publieke sleutel exporteren",
    export_private_key_label: "Privésleutel exporteren",
    export_private_key_warning:
      "Bewaar het bestand op een veilige plek en deel het nooit. Iedereen die het heeft, kan je e-mail lezen.",
    export_two_factor_hint:
      "Je account gebruikt tweestapsverificatie. Voer de huidige code uit je authenticator-app in om door te gaan.",
    two_fa_code_label: "2FA-code",
    codes_remaining_count: "{{remaining}} van {{total}} resterend",
    codes_used_count: "{{used}} gebruikt",
    running_low_warning:
      "Je hebt bijna geen herstelcodes meer. Genereer een nieuwe set en bewaar die op een veilige plek.",
    download_pdf: "PDF downloaden",
    regenerate_codes_label: "Codes opnieuw genereren",
    regenerate_codes_warning:
      "Je huidige herstelcodes werken niet meer zodra je nieuwe genereert. Bewaar de nieuwe set op een veilige plek voordat je dit venster sluit. Typ",
    end_to_end_encrypted: "End-to-end versleuteld",
    all_data_protected:
      "Je opgeslagen e-mail is versleuteld met sleutels die alleen jij hebt. Aster kan bezorggegevens zoals adressen en tijden zien.",
    pgp_compatible: "PGP-compatibel",
    emails_decrypted: "E-mails ontsleuteld",
    last_decryption: "Laatste ontsleuteling",
    encryption_behavior: "Versleutelingsgedrag",
    control_encryption_description:
      "Bepaal hoe versleuteling wordt toegepast op je e-mails",
    encryption_title: "Versleuteling",
    alias_limit_all_used:
      "Je hebt {{used}} van {{count}} aliassen van je huidige abonnement gebruikt.",
    alias_forwards_description:
      "Maak een nieuw adres aan dat doorstuurt naar je inbox.",
    address_label: "Adres",
    display_name_sender_note:
      "Wordt getoond als afzendernaam wanneer je antwoordt vanuit deze alias.",
    aliases_description:
      "Maak alternatieve e-mailadressen aan die doorsturen naar je hoofdinbox. Gebruik ze om je privacy te beschermen of inkomende e-mail te organiseren.",
    twin_address_reserved: "Voor je gereserveerd",
    twin_address_available: "Voor je beschikbaar",
    twin_address_reserved_multiple:
      "Op {{ count }} domeinen voor je gereserveerd",
    twin_address_create: "Alias aanmaken",
    twin_address_dismiss: "Sluiten",
    custom_domain_addresses_note:
      "Je kunt ook adressen aanmaken op je geverifieerde aangepaste domeinen.",
    alias_taken_try_different:
      "Deze alias is al in gebruik. Probeer een andere naam.",
    upgrade_plan_more_aliases:
      "Upgrade je abonnement om meer aliassen aan te maken en meer functies te krijgen.",
    upgrade_plan_more_domains:
      "Upgrade je abonnement om meer domeinen toe te voegen en meer functies te krijgen.",
    custom_domains_not_available: "Aangepaste domeinen niet beschikbaar",
    no_aliases_yet:
      "Nog geen extra aliassen. Maak er een aan om je privacy te beschermen.",
    no_domains_yet: "Nog geen aangepaste domeinen",
    add_first_domain: "Voeg je eerste aangepaste domein toe om te beginnen",
    continue_setup: "Doorgaan met instellen",
    verified_count: "{{count}}/5 geverifieerd",
    domain_receives_mail_send_pending:
      "Ontvangt e-mail. Rond de installatie af om vanaf dit domein te verzenden.",
    used_count: "{{current}} / {{max}} gebruikt",
    domains_usage_tip:
      "Je gebruikt {{current}} van de {{max}} domeinen in je abonnement.",
    domains_app_what_you_can_do: "Wat je kunt doen",
    domains_app_know_heading: "Goed om te weten",
    domains_app_know_middleman_title: "Aster regelt de registrar voor je",
    domains_app_know_middleman_desc:
      "Aster registreert en beheert je domein via NameSilo, een door ICANN geaccrediteerde registrar. Je hebt alleen met Aster te maken en hebt nooit een apart account bij een registrar nodig.",
    domains_app_know_privacy_title: "Je gegevens blijven privé",
    domains_app_know_privacy_desc:
      "Aster houdt je contactgegevens buiten de openbare WHOIS als het register dat toestaat. Voor een paar extensies zijn openbare gegevens verplicht en daar kan Aster ze niet verbergen.",
    domains_app_know_accurate_title: "Registratiegegevens moeten kloppen",
    domains_app_know_accurate_desc:
      "Volgens de regels van ICANN zijn voor elk domein juiste contactgegevens verplicht. Een domein met onjuiste gegevens kan worden opgeschort.",
    domains_app_know_transfer_title: "Nieuwe domeinen zijn 60 dagen vergrendeld",
    domains_app_know_transfer_desc:
      "Volgens de regels van ICANN wordt elke nieuwe registratie en verhuizing 60 dagen vergrendeld. Daarna kun je het domein naar een andere registrar verhuizen.",
    domains_app_know_renew_title: "Met verlengingen blijven je adressen werken",
    domains_app_know_renew_desc:
      "Je ziet de verlengingsprijs voordat je betaalt. Als een domein verloopt, werken de website en e-mailadressen ervan niet meer. Schakel daarom automatische verlenging in of verleng het domein zelf.",
    domains_app_know_refund_title: "Registraties zijn definitief",
    domains_app_know_refund_desc:
      "Controleer de naam voordat je betaalt. Als het domein niet meer beschikbaar is voordat Aster het registreert, krijg je je geld automatisch terug.",
    domains_app_info_dns:
      "DNS-records zijn openbare instellingen die het internet vertellen waar je e-mail moet worden bezorgd en hoe kan worden gecontroleerd of die van jou komt. MX-records zorgen voor het ontvangen van e-mail. SPF, DKIM en DMARC helpen andere servers om e-mail van je domein te vertrouwen.",
    domains_app_info_whois:
      "WHOIS is een openbare lijst waarin staat wie een domein heeft geregistreerd. Aster houdt je gegevens daarbuiten als het register dat toestaat.",
    domains_app_info_icann:
      "ICANN is de non-profitorganisatie die de regels voor domeinnamen vaststelt. Elke registrar moet zich eraan houden.",
    domains_app_info_lock:
      "Een registrarvergrendeling voorkomt dat een domein naar een andere registrar wordt verhuisd. ICANN verplicht dit voor de eerste 60 dagen na een nieuwe registratie of verhuizing.",
    domains_app_terms: "Servicevoorwaarden",
    domains_app_moved_note:
      "Je huidige domeinen zijn automatisch overgezet naar Aster Domains. Er is niets veranderd, dit is een nieuwe interface voor dezelfde domeinen.",
    domain_action_hide_records: "DNS-records verbergen",
    domain_action_manage_dns: "DNS-records bewerken",
    domain_action_registration: "Verlenging en registratie",
    domains_app_process_heading: "Hoe het werkt",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Zoek een naam, verhuis een domein naar Aster of koppel je eigen domein.",
    domains_app_step_register_title: "Betalen en registreren",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "DNS instellen",
    domains_app_step_dns_desc: "Aster voegt je e-mailrecords toe en controleert ze.",
    domains_app_step_address_title: "Adressen toevoegen",
    domains_app_step_address_desc:
      "Maak adressen op het domein en gebruik ze in Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Bekijk eerst de prijs en schakel daarna automatische verlenging in.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Registreer domeinen, beheer je DNS en regel alles via Aster als je DNS-provider.",
    domains_app_register_title: "Nieuwe domeinen registreren",
    domains_app_register_desc:
      "Zoek een domein en koop het. Aster stelt de DNS-records voor je e-mail in.",
    domains_app_transfer_title: "Domeinen naar Aster verhuizen",
    domains_app_transfer_desc:
      "Verhuis een domein dat je al hebt naar Aster en beheer het op één plek.",
    domains_app_dns_title: "Je DNS beheren",
    domains_app_dns_desc:
      "Bewerk records, controleer je e-mailinstellingen en beheer verlengingen zonder Aster te verlaten.",
    domains_app_connect_title: "Een eigen domein koppelen",
    domains_app_connect_desc:
      "Behoud je registrar en gebruik het domein voor adressen in Aster Mail.",
    domains_app_more_note:
      "Mogelijk voegen we meer diensten toe aan Aster Domains. Sommige daarvan zijn misschien gratis met je Aster-account.",
    domains_app_open: "Aster Domains openen",
    domains_app_path_heading: "Wat geldt voor jou?",
    domains_app_path_own_title: "Ik heb al een domein",
    domains_app_path_own_desc:
      "Laat het bij je huidige registrar. Aster toont je de DNS-records die je daar moet toevoegen en controleert ze daarna voor je.",
    domains_app_manage_cta: "Mijn domeinen beheren",
    domains_app_path_own_cta: "Mijn domein toevoegen",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Zoek een naam en koop die bij Aster. We stellen alle DNS-records voor je in, dus je hoeft niets te kopiëren.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Meer informatie",
    app_version_tip:
      "Dit is je huidige versienummer. Het geeft aan welke versie van {{product}} je gebruikt. Vermeld het als je contact opneemt met support, zodat we je melding aan de juiste versie kunnen koppelen. Kijk in Instellingen of er een update beschikbaar is.",
    alias_usage_remaining: "Je hebt nog {{count}} aliassen in je abonnement",
    alias_usage_remaining_one: "Je hebt nog {{count}} alias in je abonnement",
    alias_usage_remaining_other:
      "Je hebt nog {{count}} aliassen in je abonnement",
    alias_cap_upsell_benefit:
      "{{plan}} geeft je {{aliases}} aliassen voor {{price}} per maand.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} geeft je onbeperkt aliassen voor {{price}} per maand.",
    alias_cap_upsell_alternative:
      "{{plan}} heft de aliaslimiet op als je er meer nodig hebt.",
    alias_cap_upsell_title: "Meer aliassen krijgen",
    alias_cap_upsell_cta: "Upgraden naar {{plan}}",
    special_offer_button: "Speciale aanbieding",
    special_offer_title: "Privé-e-mail voor de helft van de prijs",
    special_offer_subtitle: "50% korting op je eerste 12 maanden",
    special_offer_terms: "{{percent}}% korting op je eerste {{months}} maanden",
    special_offer_price_period: "per maand",
    special_offer_save_badge: "Bespaar {{percent}}%",
    special_offer_unavailable:
      "Deze aanbieding is niet meer beschikbaar. Je kunt nog steeds upgraden tegen de normale prijs.",
    special_offer_checkout_error:
      "Kan het afrekenen niet starten. Probeer het opnieuw.",
    special_offer_was_price: "Was {{price}} per maand",
    special_offer_original_price: "Oorspronkelijke prijs: {{price}}",
    special_offer_cta: "Claim {{percent}}% korting",
    special_offer_feature_aliases: "Onbeperkte aliassen",
    special_offer_feature_vanguard: "Extra beveiliging met Vanguard",
    special_offer_feature_storage: "500 GB versleutelde opslag",
    special_offer_why_body:
      "Aster is een onafhankelijk bedrijf met een klein team, en je steun betekent veel voor ons. Abonnementen houden de dienst draaiende en stellen ons in staat Aster elke dag met zorg verder te ontwikkelen. Met deze aanbieding is beginnen makkelijker.",
    special_offer_why_label: "Waarom deze aanbieding?",
    special_offer_feature_vanguard_body:
      "App-vergrendeling en geavanceerde privacybescherming.",
    special_offer_feature_domains_body:
      "Verstuur vanaf adressen op je eigen domeinen.",
    special_offer_feature_domains: "Tot 30 eigen domeinen",
    special_offer_feature_storage_body:
      "Ruimte voor jaren aan mail en bestanden.",
    special_offer_feature_aliases_body: "Geef elke site een eigen adres.",
    special_offer_fine_print:
      "Je betaalt {{offer_price}} per maand voor de eerste {{months}} maanden. Daarna wordt je abonnement verlengd voor {{price}} per maand totdat je het opzegt in Instellingen.",
    special_offer_dismiss: "Deze aanbieding niet meer tonen",
    special_offer_dismissed_toast: "We laten dit niet meer zien.",
    special_offer_success_title: "Bedankt. Je hebt nu Nova.",
    special_offer_success_body:
      "Bedankt voor je abonnement. Je steun betekent veel voor ons.",
    special_offer_hero_duration: "voor {{months}} maanden",
    special_offer_price_period_year: "per jaar",
    special_offer_hero_duration_year: "voor het eerste jaar",
    special_offer_fine_print_year:
      "Je betaalt {{offer_price}} voor het eerste jaar. Daarna wordt je abonnement verlengd voor {{price}} per jaar totdat je het opzegt in Instellingen.",
    special_offer_billing_period: "Factuurperiode",
    special_offer_black_friday_title:
      "Black Friday: {{percent}}% korting gedurende {{months}} maanden",
    special_offer_black_friday_body:
      "Krijg {{percent}}% korting op elk jaarabonnement, of elk maandabonnement behalve Star, voor je eerste {{months}} maanden.",
    holiday_offer_hero_off: "KORTING",
    holiday_offer_hero_first_months: "voor je eerste {{months}} maanden",
    holiday_offer_title:
      "Feestdagenaanbieding: {{percent}}% korting voor {{months}} maanden",
    holiday_offer_body:
      "Krijg {{percent}}% korting op je eerste {{months}} maanden van elk jaarabonnement, of elk maandabonnement behalve Star.",
    holiday_offer_mode_label: "Voor wie de aanbieding is",
    holiday_offer_for_me: "Voor mij",
    holiday_offer_as_gift: "Als cadeau",
    holiday_gift_choose_plan: "Kies een abonnement om te geven",
    holiday_gift_for_term: "voor {{term}}",
    gift_term_1_month: "1 maand",
    gift_term_3_months: "3 maanden",
    gift_term_6_months: "6 maanden",
    gift_term_1_year: "1 jaar",
    gift_length_label: "Duur van het cadeau",
    gift_star_min_term: "Beschikbaar vanaf 3 maanden",
    gift_button_hide: "Cadeauknop verbergen",
    gift_button_dont_show: "Cadeauknop niet meer tonen",
    gift_button_hidden_toast: "De cadeauknop is verborgen.",
    gift_error_limit_reached:
      "Je hebt het maximale aantal cadeaus voor deze aanbieding gekocht.",
    gift_error_checkouts_open:
      "Je hebt meerdere onvoltooide cadeau-aankopen. Probeer het later opnieuw.",
    gift_error_unavailable: "Cadeaus zijn momenteel niet beschikbaar.",
    gift_error_already_redeemed: "Dit cadeau is al ingewisseld.",
    gift_error_void: "Dit cadeau is niet meer geldig.",
    gift_error_not_found:
      "Deze cadeaulink is ongeldig. Controleer of je de hele link hebt gekopieerd.",
    gift_error_own_purchase:
      "Je kunt een cadeau dat je zelf hebt gekocht niet inwisselen. Stuur de link naar de persoon voor wie het is.",
    gift_error_recipient_has_plan:
      "Dit account heeft al een betaald abonnement. Log in met een account op het gratis abonnement om dit cadeau te gebruiken.",
    gift_error_generic: "Er is iets misgegaan. Probeer het opnieuw.",
    gift_status_ready: "Klaar om te versturen",
    gift_status_redeemed: "Ingewisseld",
    gift_status_void: "Niet meer geldig",
    gift_link_copied: "Cadeaulink gekopieerd",
    gift_row_title: "{{plan}} voor {{term}}",
    gift_copy_link: "Link kopiëren",
    gift_buy_unavailable: "Cadeaus zijn momenteel niet te koop.",
    gift_purchase_received:
      "Bedankt voor je aankoop. Je cadeaulink verschijnt hier zo.",
    gift_purchase_cancelled:
      "Afrekenen geannuleerd. Er is niets in rekening gebracht.",
    gift_back_to_mail: "Terug naar Mail",
    gift_page_title: "Cadeaus",
    gift_page_body:
      "Stuur elke link naar de persoon voor wie hij bedoeld is. Die meldt zich aan of maakt een account om hem in te wisselen.",
    gift_pending:
      "Je betaling wordt bevestigd. Je cadeaulink verschijnt hier binnenkort.",
    gift_buy_title: "Een cadeau geven",
    gift_redeem_unavailable_title: "Dit cadeau is niet beschikbaar",
    gift_redeemed_title: "Je hebt nu {{plan}}",
    gift_redeemed_body: "Je cadeau geldt voor {{term}}.",
    gift_open_mail: "Aster Mail openen",
    gift_redeem_title: "Je hebt Aster {{plan}} cadeau gekregen",
    gift_redeem_body:
      "Iemand heeft je {{term}} Aster {{plan}} gegeven. Meld je aan met een account met het gratis abonnement om het in te wisselen.",
    gift_redeem_cta: "Cadeau inwisselen",
    gift_redeem_fine_print:
      "Het cadeau geldt voor het account waarmee je bent ingelogd.",
    gift_create_account: "Account aanmaken",
    gift_sign_in: "Inloggen",
    gift_billing_entry_title: "Geef Aster cadeau",
    gift_billing_entry_body:
      "Koop Aster voor iemand en stuur een link om het in te wisselen.",
    gift_billing_entry_cta: "Een cadeau geven",
    gift_hero_line: "Geef Aster cadeau voor {{percent}}% minder",
    gift_modal_title: "Geef iemand Aster",
    gift_page_headline: "Geef Aster cadeau voor {{percent}}% minder",
    gift_recipient_benefit:
      "Ze krijgen een privé, versleutelde inbox en agenda zonder advertenties.",
    gift_offer_ends_on: "Aanbieding eindigt op {{date}}",
    gift_features_title: "Wat ze krijgen met {{plan}}",
    gift_cta_full: "Geef {{term}} {{plan}} voor {{price}}",
    gift_how_it_works: "Eén keer betalen. Het cadeau wordt nooit verlengd.",
    gift_page_lead:
      "Geef een vriend of familielid privé-e-mail en een privéagenda, beveiligd met end-to-end-versleuteling. Kies een abonnement en een looptijd, betaal één keer en stuur de cadeaulink. Aster heeft geen advertenties en geen investeerders, dus elk cadeau helpt te financieren wat er komt.",
    gift_history_title: "Jouw cadeaus",
    special_offer_ends_in: "Eindigt over {{time}}",
    special_offer_not_on_star_monthly: "Niet beschikbaar voor Star maandelijks",
    special_offer_renews_at:
      "Wordt na {{months}} maanden verlengd voor {{price}}",
    special_offer_prices_in_usd:
      "Prijzen zijn in Amerikaanse dollars (USD), de valuta waarin je betaalt.",
    special_offer_success_title_plan: "Bedankt. Je hebt nu {{plan}}.",
    special_offer_choose_plan: "Kies een abonnement",
    plan_billing_terms:
      "Abonnementen worden automatisch verlengd tegen het standaardtarief totdat je opzegt. Je kunt op elk moment opzeggen in Instellingen.",
    upgrade_offer_note:
      "Je korting van {{percent}}% wordt bij het afrekenen toegepast.",
    dns_records_for_domain: "DNS-records voor dit domein:",
    add_dns_records_description:
      "Voeg deze DNS-records toe bij je domeinregistrar om eigendom te verifiëren en e-mail in te schakelen:",
    domains_description:
      "Voeg je eigen domein toe om adressen aan te maken en e-mail te verzenden vanaf je domein. Geverifieerde domeinen verschijnen in de alias-domeinkiezer.",
    domains_page_description:
      "Gebruik je eigen domein met Aster Mail. Voeg een domein toe dat je al bezit, of koop een nieuw domein en Aster Mail stelt de DNS voor je in. Geverifieerde domeinen verschijnen in de alias-domeinkiezer.",
    domains_yours_title: "Je domeinen",
    domains_empty_desc:
      "Met een eigen domein kan je e-mailadres eruitzien als jij@example.com.",
    domains_choice_own_desc:
      "Laat het staan waar je het hebt gekocht. Aster laat je stap voor stap zien wat je moet wijzigen.",
    domains_choice_buy_desc:
      "Zoek een naam en koop die hier. Aster stelt het domein voor je in.",
    domains_add_title: "Nog een domein toevoegen",
    domains_status_ready: "Klaar voor gebruik",
    domains_status_setup: "Instellen is niet voltooid",
    domains_status_checking: "Instellingen worden gecontroleerd",
    domains_status_attention: "Aandacht nodig. Er ontbreken DNS-records.",
    domains_status_suspended:
      "Opgeschort. Neem contact op met support om het te herstellen.",
    domains_load_failed:
      "Je domeinen zijn niet geladen. Ze staan nog in je account.",
    add_or_buy_domain: "Domein toevoegen of kopen",
    add_domain_you_own: "Een eigen domein toevoegen",
    buy_new_domain: "Een nieuw domein kopen",
    search_domains_placeholder: "Je domeinen doorzoeken",
    no_matching_domains: "Geen domeinen komen overeen met je zoekopdracht.",
    domains_send_receive_description:
      "Voeg je eigen domein toe om e-mail te verzenden en ontvangen. Je hebt toegang nodig tot de DNS-instellingen van je domein om de verificatie te voltooien.",
    verification_failed_retry: "Verificatie mislukt. Probeer het opnieuw.",
    dns_propagation_close_note:
      "DNS-wijzigingen kunnen tot 48 uur duren. Je kunt deze wizard sluiten en later verifiëren.",
    configure_dns_description:
      "Volg elke stap om je domein in te stellen. Aster verifieert records rechtstreeks via DNS.",
    domain_input_description:
      "Voer je domeinnaam in. Nadat je het domein hebt toegevoegd, begeleidt Aster je door de DNS-instelling.",
    domain_limit_all_used:
      "Je hebt alle {{count}} domeinen van je huidige abonnement gebruikt.",
    domain_limit_all_used_one:
      "Je huidige abonnement bevat 1 domein, en dat gebruik je al.",
    domain_without_www_note: "Voer je domein in zonder www of https://",
    catch_all_label: "Catch-all",
    bimi_adj_added_title: "Titel toegevoegd.",
    bimi_adj_converted_inline_styles: "Inline stijlen omgezet in kenmerken.",
    bimi_adj_derived_view_box: "viewBox toegevoegd.",
    bimi_adj_removed_doctype: "Documenttypedeclaratie verwijderd.",
    bimi_adj_removed_editor_data: "Editorgegevens verwijderd.",
    bimi_adj_removed_metadata: "Metadata verwijderd.",
    bimi_adj_removed_position: "Positieverschuiving verwijderd.",
    bimi_adj_removed_size: "Vaste breedte en hoogte verwijderd.",
    bimi_adj_removed_unsupported_attributes:
      "Niet-ondersteunde kenmerken verwijderd.",
    bimi_adj_set_tiny_ps_profile: "SVG-profiel ingesteld op Tiny PS.",
    bimi_adjustments_title:
      "Aster heeft je bestand aangepast om aan de vereisten te voldoen:",
    bimi_auto_checking:
      "Aster controleert het record automatisch zolang deze pagina open is.",
    bimi_check_again: "Opnieuw controleren",
    bimi_checking: "Controleren",
    bimi_choose_file: "Bestand kiezen",
    bimi_dmarc_invalid:
      "Je DMARC-record kan niet worden gelezen. Vervang het door een geldig record.",
    bimi_dmarc_missing:
      "Voeg een DMARC-record toe met p=quarantine of p=reject.",
    bimi_dmarc_not_enforced:
      "Wijzig je DMARC-beleid in p=quarantine of p=reject.",
    bimi_dmarc_organization_not_enforced:
      "Het DMARC-beleid van je bovenliggende domein moet ook quarantine of reject zijn.",
    bimi_dmarc_partial:
      "Verwijder de pct-tag uit je DMARC-record of stel deze in op 100.",
    bimi_dmarc_ready: "Je DMARC-beleid is quarantine of reject.",
    bimi_dmarc_subdomain_policy_none:
      "Wijzig de sp-tag in je DMARC-record in quarantine of reject.",
    bimi_drop_here: "Sleep je SVG-logo hierheen.",
    bimi_err_doctype_entities:
      "Het bestand declareert aangepaste entiteiten, wat niet is toegestaan.",
    bimi_err_empty: "De afbeelding is leeg.",
    bimi_err_external_reference:
      "Het bestand linkt naar een externe bron, wat niet is toegestaan.",
    bimi_err_invalid_reference:
      "Het bestand bevat een ongeldige interne verwijzing.",
    bimi_err_invalid_value:
      "Het bestand bevat een kenmerkwaarde die niet is toegestaan.",
    bimi_err_malformed: "Het bestand is geen geldige SVG.",
    bimi_err_missing_view_box:
      "De afbeelding heeft geen viewBox. Exporteer het bestand met een viewBox.",
    bimi_err_not_square:
      "Het logo is niet vierkant. Maak de breedte en hoogte gelijk.",
    bimi_err_not_svg: "Het bestand is geen SVG-afbeelding.",
    bimi_err_not_utf8: "Het bestand is geen SVG-tekstbestand.",
    bimi_err_raster_image:
      "Het bestand bevat een ingesloten bitmapafbeelding. Gebruik alleen vectorvormen.",
    bimi_err_script_content:
      "Het bestand bevat een script, wat niet is toegestaan.",
    bimi_err_text_not_outlined:
      "Het logo bevat tekst. Zet tekst om in contouren voordat je het exporteert.",
    bimi_err_too_complex:
      "De afbeelding is te complex. Vereenvoudig deze en exporteer opnieuw.",
    bimi_err_too_large: "Het bestand is te groot.",
    bimi_err_unsupported_element:
      "Het bestand bevat elementen die niet zijn toegestaan.",
    bimi_err_unsupported_style:
      "Het bestand gebruikt stijlen of effecten die niet zijn toegestaan, zoals filters, maskers of stylesheets.",
    bimi_error_domain_not_active:
      "Rond de configuratie van dit domein af voordat je een logo publiceert.",
    bimi_error_file_too_large: "Het bestand is groter dan 64 KB.",
    bimi_error_logo_required: "Upload een logo voordat je publiceert.",
    bimi_error_not_svg_file: "Kies een SVG-bestand.",
    bimi_error_throttled: "Wacht even en probeer het dan opnieuw.",
    bimi_errors_title: "Dit bestand kan niet als merklogo worden gebruikt:",
    bimi_last_checked: "Laatst gecontroleerd: {time}",
    bimi_logo_public_note:
      "Je logo is openbaar. Iedereen die je e-mail ontvangt, kan het zien.",
    bimi_logo_ready: "Je logo voldoet aan de vereisten.",
    bimi_managed_note:
      "Je domein is via Aster gekocht, dus het DNS-record wordt voor je toegevoegd.",
    bimi_preview_alt: "Voorbeeld van je merklogo",
    bimi_preview_dark: "Donker",
    bimi_preview_inbox_subject: "Onze nieuwste update",
    bimi_preview_inbox_title: "Zo ziet het eruit in de inbox",
    bimi_preview_light: "Licht",
    bimi_publish: "Logo publiceren",
    bimi_publishing: "Publiceren",
    bimi_record_conflict:
      "Er bestaat al een ander BIMI-record voor dit domein. Verwijder het zodat alleen dit record overblijft.",
    bimi_record_external:
      "Het bestaande BIMI-record verwijst naar een andere host. Vervang het door dit record om hosting via Aster te gebruiken.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "Het record is nog niet zichtbaar. DNS-wijzigingen kunnen tot 48 uur duren.",
    bimi_record_removed:
      "Aster kan dit record niet meer vinden. Voeg het opnieuw toe bij je DNS-provider.",
    bimi_record_published: "Het record is gepubliceerd.",
    bimi_record_title: "Voeg dit record toe bij je DNS-provider",
    bimi_record_type: "Type",
    bimi_copy_field: "{field} kopiëren",
    bimi_record_value: "Waarde",
    bimi_replace_logo: "Logo vervangen",
    bimi_req_auth_fail:
      "Verifieer eerst de SPF- en DKIM-records voor dit domein.",
    bimi_req_auth_ok: "SPF en DKIM zijn geverifieerd.",
    bimi_req_auth_title: "E-mailverificatie",
    bimi_req_dmarc_title: "DMARC-handhaving",
    bimi_req_not_checked: "Nog niet gecontroleerd.",
    bimi_requirements_title: "Vereisten",
    bimi_row_attention:
      "Je logo is gepubliceerd, maar er wordt niet meer aan een vereiste voldaan.",
    bimi_row_draft: "Je logo is klaar. Publiceer het om het te gaan gebruiken.",
    bimi_row_external:
      "Dit domein heeft een BIMI-record dat naar een andere host verwijst.",
    bimi_row_inactive:
      "Rond de configuratie van dit domein af om een merklogo toe te voegen.",
    bimi_row_live: "Je logo is gepubliceerd.",
    bimi_row_off:
      "Toon je logo naast je e-mails in inboxen die merklogo's ondersteunen.",
    bimi_row_pending:
      "Voeg het DNS-record toe en controleer het daarna opnieuw.",
    bimi_row_pending_managed:
      "Je DNS-record wordt gepubliceerd. Dit kan een paar minuten duren.",
    bimi_rule_safe: "Geen scripts of externe links",
    bimi_rule_size: "32 KB of kleiner nadat Aster het heeft geoptimaliseerd",
    bimi_rule_square: "Vierkant, met gelijke breedte en hoogte",
    bimi_rule_svg: "SVG-bestand",
    bimi_rule_vector: "Alleen vectorvormen, met tekst omgezet naar contouren",
    bimi_rules_title: "Bestandsvereisten",
    bimi_set_up: "Instellen",
    bimi_state_attention: "Actie vereist",
    bimi_state_draft: "Niet gepubliceerd",
    bimi_state_external: "Elders beheerd",
    bimi_state_live: "Actief",
    bimi_state_pending: "Wacht op DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Stap {current} van {total}",
    bimi_step_publish: "Publiceren",
    bimi_title: "Merklogo",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Instellen",
    mta_sts_state_locked: "Betaalde abonnementen",
    mta_sts_state_retiring: "Wordt uitgeschakeld",
    mta_sts_state_pending_dns: "Wachten op DNS",
    mta_sts_state_pending_certificate: "Certificaat wordt uitgegeven",
    mta_sts_state_live: "Actief",
    mta_sts_state_attention: "Aandacht nodig",
    mta_sts_row_off:
      "Vereis versleutelde verbindingen voor mail naar dit domein.",
    mta_sts_row_locked:
      "Gehoste MTA-STS is beschikbaar bij Nova, Supernova, Duo en Family.",
    mta_sts_row_retiring:
      "Je beleid wordt uitgeschakeld. Afzenders vereisen geen versleuteling meer zodra hun gecachte kopie verloopt.",
    mta_sts_row_pending_dns:
      "Voeg de DNS-records toe die in de MTA-STS-instellingen staan.",
    mta_sts_row_pending_dns_managed:
      "Aster voegt de DNS-records voor je toe. Dit kan een paar minuten duren.",
    mta_sts_row_pending_certificate:
      "Je DNS-records staan klaar. Aster geeft een certificaat uit.",
    mta_sts_row_live: "Afzenders kunnen je beleid vinden en gebruiken.",
    mta_sts_row_attention:
      "Er is iets veranderd. Open de MTA-STS-instellingen om het te controleren.",
    mta_sts_row_inactive:
      "Verifieer eerst dit domein om MTA-STS in te stellen.",
    mta_sts_attention_plan:
      "Je abonnement bevat geen gehoste MTA-STS. Upgrade je abonnement om je beleid te behouden.",
    mta_sts_attention_domain:
      "Dit domein is niet geverifieerd, dus Aster publiceert je beleid niet. Verifieer het domein om het weer te publiceren.",
    mta_sts_attention_certificate:
      "Aster kon geen certificaat uitgeven voor je beleidshost. Controleer of het CNAME-record overeenkomt met de getoonde waarde en controleer daarna opnieuw.",
    mta_sts_attention_records:
      "Een of meer DNS-records ontbreken of komen niet overeen. Werk ze bij met de getoonde waarden.",
    mta_sts_record_policy_host: "Beleidshost",
    mta_sts_record_policy_id: "Beleids-ID",
    mta_sts_record_tls_reporting: "TLS-rapporten",
    mta_sts_record_optional: "Optioneel",
    mta_sts_status_ok: "Gevonden",
    mta_sts_status_missing: "Nog niet gevonden",
    mta_sts_status_wrong: "Komt niet overeen",
    mta_sts_status_stale: "Oude ID",
    mta_sts_status_multiple: "Meer dan één record",
    mta_sts_error_throttled:
      "Je brengt te snel wijzigingen aan. Wacht een paar minuten en probeer het daarna opnieuw.",
    mta_sts_error_registrar:
      "Aster kon de DNS-records bij je registrar niet bijwerken. Probeer het later opnieuw.",
    mta_sts_error_record_conflict:
      "Dit domein heeft al een ander MTA-STS-record. Verwijder het en probeer het daarna opnieuw.",
    mta_sts_error_domain_in_use:
      "MTA-STS is voor dit domein al ingesteld in een ander account.",
    mta_sts_error_capacity:
      "Aster kan op dit moment geen nieuwe MTA-STS-beleidsregels instellen. Probeer het later opnieuw.",
    mta_sts_error_not_verified:
      "Verifieer dit domein voordat je MTA-STS inschakelt.",
    mta_sts_error_unsupported: "Dit domein kan geen gehoste MTA-STS gebruiken.",
    mta_sts_error_not_enabled: "MTA-STS is niet ingeschakeld voor dit domein.",
    mta_sts_locked_description:
      "Met gehoste MTA-STS leveren andere mailservers mail aan je domein alleen af via versleutelde verbindingen. Het is beschikbaar bij Nova, Supernova, Duo en Family.",
    mta_sts_intro:
      "MTA-STS vertelt andere mailservers dat ze mail aan je domein alleen mogen afleveren via versleutelde, geverifieerde verbindingen. Aster host het beleidsbestand en het bijbehorende certificaat voor je.",
    mta_sts_mode_label: "Modus",
    mta_sts_mode_testing: "Testen",
    mta_sts_mode_testing_description:
      "Afzenders melden verbindingsproblemen, maar leveren mail toch af als een beveiligde verbinding mislukt. Begin met deze modus.",
    mta_sts_mode_enforce: "Afdwingen",
    mta_sts_mode_enforce_description:
      "Afzenders leveren geen mail af tenzij ze een beveiligde verbinding kunnen maken.",
    mta_sts_turn_on: "Inschakelen",
    mta_sts_turning_on: "Wordt ingeschakeld",
    mta_sts_save_mode: "Modus opslaan",
    mta_sts_records_title: "DNS-records",
    mta_sts_records_description:
      "Voeg deze records toe bij je DNS-provider. Aster controleert ze automatisch.",
    mta_sts_records_managed:
      "Aster beheert de DNS van dit domein en voegt deze records voor je toe.",
    mta_sts_tls_reporting_description:
      "Het TLS-rapportagerecord is optioneel. Het vraagt afzenders om verbindingsproblemen aan Aster te melden.",
    mta_sts_certificate_pending:
      "Aster geeft een certificaat uit voor je beleidshost. Dit duurt meestal een paar minuten.",
    mta_sts_live_message: "Je beleid is actief op {url}.",
    mta_sts_policy_preview: "Beleidsbestand",
    mta_sts_retiring_message:
      "MTA-STS wordt uitgeschakeld. Afzenders krijgen tot {date} een beleid met modus none, daarna stopt Aster met publiceren. Schakel MTA-STS opnieuw in om het te behouden.",
    mta_sts_turn_off: "MTA-STS uitschakelen",
    mta_sts_turn_off_description:
      "Afzenders vereisen geen versleutelde verbindingen meer zodra hun gecachte beleid verloopt.",
    mta_sts_turn_off_title: "MTA-STS uitschakelen?",
    mta_sts_turn_off_body:
      "Aster publiceert 8 dagen lang een beleid met modus none zodat afzenders hun gecachte kopie bijwerken, en stopt daarna met publiceren. Daarna kun je de DNS-records verwijderen.",
    mta_sts_turn_off_confirm: "Uitschakelen",
    mta_sts_check_again: "Opnieuw controleren",
    mta_sts_checking: "Wordt gecontroleerd",
    mta_sts_last_checked: "Laatst gecontroleerd: {date}",
    mta_sts_plan_feature: "Gehoste MTA-STS",
    mta_sts_plan_feature_description:
      "Aster host een MTA-STS-beleid voor je eigen domeinen, zodat afzenders mail alleen via versleutelde verbindingen aan je afleveren.",
    bimi_turn_off: "Uitschakelen",
    bimi_turn_off_body:
      "Je logo wordt direct niet meer gehost en inboxen tonen in plaats daarvan een standaardpictogram.",
    bimi_turn_off_confirm: "Uitschakelen",
    bimi_turn_off_description: "Je logo wordt niet meer getoond in inboxen.",
    bimi_turn_off_remove_record:
      "Verwijder het default._bimi TXT-record bij je DNS-provider.",
    bimi_turn_off_title: "Merklogo uitschakelen?",
    bimi_uploading: "Uploaden",
    bimi_verified_mark_note:
      "Sommige inboxen tonen alleen merklogo's voor domeinen met een Verified Mark Certificate.",
    set_host_root:
      "Stel de host in op @. Voer je domeinnaam niet in, want je provider voegt die automatisch toe.",
    use_exact_host:
      "Gebruik de exacte host/naam hieronder (bevat het selectorvoorvoegsel)",
    verification_description:
      "Bewijs dat je dit domein bezit door een TXT-record toe te voegen. Dit is vereist voordat andere records worden gecontroleerd.",
    mx_description:
      "Routeer inkomende e-mails naar de mailservers van Aster. Zonder dit record kun je geen e-mails ontvangen op je aangepaste domein.",
    spf_description:
      "Autoriseer Aster om e-mails te verzenden namens je domein. Dit voorkomt dat je e-mails als spam worden gemarkeerd.",
    dkim_description:
      "Voeg een cryptografische handtekening toe om te verifiëren dat e-mails verzonden vanaf je domein authentiek zijn en niet zijn gemanipuleerd.",
    dmarc_description:
      "Definieer hoe ontvangende servers e-mails moeten behandelen die SPF- of DKIM-controles niet doorstaan. Dit beschermt je domein tegen spoofing.",
    verification_help:
      'De meeste registrars hebben een DNS- of Zone Editor-sectie. Zoek naar opties zoals "Record toevoegen" of "DNS beheren". Selecteer TXT als recordtype.',
    mx_help:
      "MX-records vertellen andere mailservers waar e-mail voor je domein moet worden afgeleverd. Het prioriteitsnummer bepaalt de volgorde waarin servers worden geprobeerd, met lagere nummers eerst.",
    spf_help:
      "SPF-records zijn TXT-records die specificeren welke mailservers bevoegd zijn om e-mail voor je domein te verzenden. Er mag slechts één SPF-record per domein bestaan.",
    dkim_help:
      "DKIM gebruikt Ed25519 cryptografische handtekeningen. Elke e-mail verzonden via Aster wordt ondertekend met een privésleutel, en ontvangende servers verifiëren de handtekening met deze publieke sleutel in je DNS.",
    dmarc_help:
      'DMARC bouwt voort op SPF en DKIM om je controle te geven over hoe niet-geauthenticeerde e-mails worden behandeld. Het "quarantine"-beleid vertelt ontvangers om verdachte e-mails als spam te markeren.',
    host_required: "Voer de {{label}}-host in.",
    host_invalid_characters:
      "De servernaam voor {{label}} bevat ongeldige tekens. Voer alleen de hostnaam in, zoals mail.example.com.",
    host_private_address:
      "Voer een openbare mailserver in, geen lokaal of privéadres. Gebruik de openbare hostnaam die je van je provider hebt gekregen.",
    incoming_server_invalid:
      "Dit is geen geldig serveradres. Voer alleen de hostnaam in, zoals imap.example.com.",
    incoming_port_error: "Voer een poortnummer in tussen 1 en 65535.",
    incoming_mail_server: "Inkomende mailserver",
    smtp_server: "SMTP-server",
    smtp_server_required: "Voer de SMTP-serverhost in.",
    smtp_server_invalid:
      "Dit is geen geldige uitgaande server. Voer alleen de hostnaam in, zoals smtp.example.com.",
    smtp_private_address_error:
      "Voer een openbare mailserver in, geen lokaal of privéadres. Gebruik de openbare hostnaam die je van je provider hebt gekregen.",
    smtp_port_error: "Voer een poortnummer in tussen 1 en 65535.",
    smtp_username_required: "Voer de SMTP-gebruikersnaam in.",
    smtp_password_required: "Voer het SMTP-wachtwoord in.",
    label_color_invalid:
      "Deze kleur is niet beschikbaar. Kies er een uit het palet.",
    smtp_test_failed:
      "De test van de uitgaande server is mislukt. Controleer hieronder de server, poort en het wachtwoord.",
    deleted_emails_count: "{{count}} e-mail(s) verwijderd",
    edit_external_account_description:
      "Werk je externe accountinstellingen bij. Voer je inloggegevens opnieuw in om ze te wijzigen.",
    add_external_account_description:
      "Verbind een extern POP3- of IMAP-account om e-mails te importeren.",
    account_info: "Accountinformatie",
    incoming_mail: "Inkomende e-mail",
    protocol: "Protocol",
    server_host: "Serverhost",
    port: "Poort",
    username: "Gebruikersnaam",
    use_tls: "TLS gebruiken",
    outgoing_mail_smtp: "Uitgaande e-mail (SMTP)",
    same_as_incoming: "Zelfde als inkomend",
    smtp_server_host: "SMTP-serverhost",
    smtp_username: "SMTP-gebruikersnaam",
    smtp_password: "SMTP-wachtwoord",
    label: "Label",
    label_name: "Labelnaam",
    label_color: "Labelkleur",
    label_name_placeholder: "bijv. Werkmail",
    sync_settings: "Synchronisatie-instellingen",
    sync_frequency: "Synchronisatiefrequentie",
    imap_folders: "IMAP-mappen",
    fetch_folders: "Mappen ophalen",
    msgs: "ber.",
    new: "nieuw",
    showing_folders: "{{shown}} van {{total}} mappen weergegeven",
    no_folders_found: "Geen mappen gevonden.",
    advanced_settings: "Geavanceerde instellingen",
    tls_method: "TLS-methode",
    connection_timeout: "Verbindingstime-out (seconden)",
    test_connection: "Verbinding testen",
    test_smtp: "SMTP testen",
    syncing: "Synchroniseren...",
    syncing_progress: "Synchroniseren ({{processed}}/{{total}})",
    fetching_emails: "E-mails ophalen...",
    sync_failed:
      "De synchronisatie is niet voltooid. Aster Mail probeert het automatisch opnieuw, en je e-mail aan elke kant is veilig.",
    not_synced: "Niet gesynchroniseerd",
    sync_failed_detail:
      "De laatste synchronisatie om {{time}} is niet voltooid. Probeer het opnieuw of controleer je accountwachtwoord.",
    external_accounts: "Externe accounts",
    external_accounts_description:
      "Verbind externe e-mailaccounts om e-mails te importeren en verzenden van andere providers.",
    add_account: "Account toevoegen",
    remove_account: "Account verwijderen",
    no_external_accounts: "Geen externe accounts",
    no_external_accounts_description:
      "Verbind een extern e-mailaccount om e-mails te importeren en verzenden van andere providers",
    external_account_count: "{{count}} extern(e) account(s)",
    external_account_health_summary: "Synchronisatiestatus",
    external_account_health_ok: "In orde",
    external_account_health_failing: "Mislukt",
    external_account_health_reauth: "Inloggen vereist",
    email_count: "{{count}} e-mail(s)",
    purge_confirm_message:
      "Dit verwijdert permanent alle {{count}} geïmporteerde e-mail(s) van {{email}}. Deze actie kan niet ongedaan worden gemaakt.",
    this_account: "dit account",
    storage_limit_reached: "Opslaglimiet bereikt",
    auto_forward_title: "Automatisch doorsturen",
    forwarding_conditions_newer:
      "Deze regel gebruikt filters die deze versie van de app niet ondersteunt. Vernieuw de app of werk de app bij om de filters te wijzigen.",
    forwarding_conditions_unreadable:
      "Deze voorwaarden kunnen niet worden gelezen, dus deze regel stuurt geen e-mail door. Bewerk of verwijder de regel.",
    forwarding_unreadable_badge: "Stuurt niet door",
    forwarding_addresses_changed:
      "Deze regel stuurt ook door naar adressen die hier niet worden weergegeven. Vernieuw de app en bewerk de regel daarna opnieuw.",
    forwarding_failed_badge: "Wordt niet bezorgd",
    forwarding_failed_encryption:
      "Versleuteling vereisen staat aan, maar {{ address }} heeft geen PGP-sleutel, dus berichten worden niet doorgestuurd. Zet Versleuteling vereisen uit in de versleutelingsinstellingen of voeg de openbare sleutel van de ontvanger toe.",
    forwarding_failed_generic:
      "De laatste doorstuuractie naar {{ address }} is mislukt: {{ error }}",
    forwarding_failed_count: "Niet doorgestuurde berichten: {{ count }}",
    forwarding_pending_verification: "Verificatie in behandeling",
    resend_verification_email: "Verificatiemail opnieuw verzenden",
    forwarding_awaiting_verification:
      "Voer de code in die naar {{ addresses }} is gestuurd om het doorsturen te starten.",
    forwarding_verification_sent:
      "Verificatiemail verzonden naar {{ address }}. Doorsturen begint na bevestiging.",
    forwarding_verification_resent:
      "Verificatiemail opnieuw verzonden naar {{ address }}",
    forwarding_confirmed_success:
      "Bestemming geverifieerd. Doorsturen is nu actief.",
    forwarding_confirmed_failed:
      "Deze verificatielink is ongeldig of verlopen. Verstuur een nieuwe vanuit de regel.",
    forwarding_enter_code: "Bevestigingscode voor {{ address }}",
    forwarding_code_placeholder: "Code van 8 cijfers",
    forwarding_confirm_code: "Bevestigen",
    forwarding_resend_code: "Code opnieuw sturen",
    forwarding_code_confirmed:
      "{{ address }} is bevestigd. Doorsturen naar dit adres is nu actief.",
    forwarding_code_invalid:
      "Die code klopt niet. Controleer de bevestigingsmail en probeer het opnieuw.",
    forwarding_code_expired:
      "Deze code is verlopen. Verstuur de bevestigingsmail opnieuw om een nieuwe code te krijgen.",
    forwarding_code_attempts_exhausted:
      "Te veel onjuiste codes. Verstuur de bevestigingsmail opnieuw om een nieuwe code te krijgen.",
    forwarding_send_failed:
      "De bevestigingsmail naar {{ address }} kon niet worden verzonden. Verstuur hem opnieuw.",
    forwarding_send_rejected:
      "De mailserver van {{ address }} heeft de bevestigingsmail geweigerd. Controleer het adres en verstuur hem opnieuw.",
    auto_forward_description:
      "Stuur inkomende e-mails automatisch door naar andere adressen op basis van voorwaarden. De servers van Aster controleren inkomende e-mails zodra ze binnenkomen, en voorwaarden kunnen de berichttekst en bijlagegegevens omvatten. Deze controle slaat de inhoud van je e-mails niet op, legt die niet vast in logboeken en kan de inhoud van end-to-end versleutelde e-mails niet lezen.",
    add_rule: "Regel toevoegen",
    edit_forwarding_rule: "Doorstuurregel bewerken",
    create_forwarding_rule: "Doorstuurregel aanmaken",
    no_forwarding_rules: "Geen doorstuurregels",
    create_rule_description:
      "Maak een regel aan om je e-mails automatisch door te sturen naar andere adressen",
    try_different_search: "Probeer een andere zoekterm",
    allowlist_title: "Toelatingslijst",
    allowlist_description:
      "E-mails van toegestane afzenders worden nooit als spam gemarkeerd.",
    allowlist_popup_description:
      "E-mails van deze afzender of dit domein worden nooit als spam gemarkeerd en bereiken altijd je inbox.",
    add_to_allowlist: "Toevoegen aan toelatingslijst",
    entire_domain: "Volledig domein",
    unreadable_entry_title: "Onleesbaar item",
    unreadable_entry_hint:
      "Dit apparaat kan dit item niet lezen. Het blijft gelden totdat je het verwijdert.",
    unreadable_entries_notice:
      "Sommige items kunnen op dit apparaat niet worden gelezen en worden hier daarom niet getoond.",
    external_accounts_limit_reached:
      "Je kunt maximaal {{count}} accounts koppelen. Verwijder er eerst een om een nieuw account toe te voegen.",
    ext_v2_smtp_verify_failed:
      "De SMTP-server heeft het inloggen geweigerd. Controleer de server, poort, gebruikersnaam en het wachtwoord en probeer het opnieuw.",
    ext_v2_send_only_credentials_invalid:
      "Sommige verzendgegevens zijn ongeldig. Controleer elk veld en probeer het opnieuw.",
    ext_v2_mode_invalid: "Dit accounttype wordt niet ondersteund.",
    ext_v2_mode_unavailable:
      "Dit accounttype is niet beschikbaar voor je account.",
    ext_v2_from_not_verified:
      "Je kunt vanuit dit account alleen verzenden met het geverifieerde adres.",
    ext_v2_account_paused_send:
      "Dit account is gepauzeerd, dus je kunt er niet vanuit verzenden. Upgrade je abonnement of verwijder een ander account om het te hervatten.",
    ext_v2_account_changed:
      "Dit account is gewijzigd terwijl je het bewerkte. Laad de pagina opnieuw en probeer het nog eens.",
    ext_v2_test_throttled:
      "Te veel verbindingstests. Wacht een paar minuten en probeer het opnieuw.",
    ext_v2_send_only_limit_reached:
      "Je hebt de limiet voor verzendaccounts van je abonnement bereikt.",
    ext_v2_sync_limit_reached:
      "Je hebt de limiet voor gesynchroniseerde accounts van je abonnement bereikt.",
    ext_v2_protocol_tooltip_smtp: "Verzendt via de SMTP-server van het account",
    ext_v2_send_only_badge: "Alleen verzenden",
    ext_v2_send_only_tooltip:
      "Aster Mail verzendt vanaf dit adres, maar haalt geen e-mail op.",
    ext_v2_plan_paused_badge: "Gepauzeerd",
    ext_v2_plan_paused_tooltip:
      "Dit account valt buiten de limiet van je abonnement en is daarom gepauzeerd. Upgrade je abonnement om het te hervatten.",
    ext_v2_sync_limit_footer:
      "Je hebt de limiet voor gesynchroniseerde accounts bereikt. Je kunt nog wel verzendaccounts toevoegen.",
    ext_v2_send_only_limit_footer:
      "Je hebt de limiet voor verzendaccounts bereikt. Je kunt nog wel gesynchroniseerde accounts toevoegen.",
    ext_v2_mode_chooser_title: "Een account toevoegen",
    ext_v2_mode_chooser_description:
      "Kies hoe Aster Mail met dit account werkt.",
    ext_v2_mode_sync_title: "E-mail synchroniseren",
    ext_v2_mode_sync_description:
      "Aster Mail haalt e-mail op van het account en kan ermee verzenden.",
    ext_v2_mode_send_only_title: "Alleen verzenden",
    ext_v2_mode_send_only_description:
      "Verzend vanaf het adres via de bijbehorende SMTP-server. Aster Mail haalt nooit e-mail op.",
    ext_v2_upgrade_badge: "Upgrade",
    ext_v2_send_only_add_title: "Een verzendaccount toevoegen",
    ext_v2_send_only_edit_title: "Verzendaccount bewerken",
    ext_v2_send_only_description:
      "Voer de SMTP-gegevens van je e-mailprovider in. Aster Mail versleutelt je wachtwoord en haalt nooit e-mail op van dit account.",
    ext_v2_from_address: "Afzenderadres",
    ext_v2_from_name: "Weergavenaam",
    ext_v2_send_only_verify_note:
      "Wanneer je opslaat, logt Aster Mail in op de SMTP-server om deze gegevens te controleren.",
    ext_v2_send_only_verifying: "Controleren...",
    ext_v2_field_host_invalid: "Voer een geldige SMTP-servernaam in.",
    ext_v2_field_port_invalid: "Gebruik poort 465, 587 of 2525.",
    ext_v2_field_username_invalid: "Voer een geldige gebruikersnaam in.",
    ext_v2_field_password_invalid: "Voer een geldig wachtwoord in.",
    ext_v2_field_from_address_invalid: "Voer een geldig e-mailadres in.",
    ext_v2_field_from_name_invalid:
      "De weergavenaam moet op één regel passen en mag maximaal 128 tekens bevatten.",
    ext_v2_usage_send_only_accounts: "Verzendaccounts",
    ext_v2_oauth_limit_reason:
      "Je hebt de limiet voor externe accounts van je abonnement bereikt.",
    ext_v2_upgrade_send_only_note:
      "Upgrade om meer verzendaccounts toe te voegen.",
    ext_v2_plan_free_import: "1, alleen importeren",
    ext_v2_plan_tip_external_accounts:
      "Haal e-mail uit je andere accounts via IMAP of POP3 naar Aster Mail. Met het Free-abonnement importeert Aster Mail e-mail van één account in één richting.",
    ext_v2_plan_f_send_only_accounts: "Verzendaccounts",
    ext_v2_plan_tip_send_only_accounts:
      "Verzend vanaf een ander adres via de bijbehorende SMTP-server. Aster Mail haalt nooit e-mail op van deze accounts.",
    ext_v2_plan_f_two_way_sync: "Synchronisatie in twee richtingen",
    ext_v2_plan_tip_two_way_sync:
      "Als je in Aster Mail e-mail leest, een ster geeft, verplaatst of verwijdert, gebeurt hetzelfde in het andere account.",
    ext_v2_plan_f_instant_sync: "Directe synchronisatie",
    ext_v2_plan_tip_instant_sync:
      "Nieuwe e-mail van je andere accounts komt binnen zodra die is bezorgd, niet volgens een schema.",
    ext_v2_plan_f_source_cleanup: "Verwijderen bij de bron",
    ext_v2_plan_tip_source_cleanup:
      "Zodra e-mail veilig in Aster Mail staat, worden oudere kopieën uit het andere account verwijderd.",
    ext_v2_plan_f_catch_all_send: "Verzenden vanaf elk catch-all-adres",
    ext_v2_plan_tip_catch_all_send:
      "Verzend en beantwoord vanaf elk adres op een eigen domein waarvoor catch-all is ingeschakeld.",
    ext_v2_plan_f_custom_domain_primary: "Eigen domein als hoofdadres",
    ext_v2_plan_tip_custom_domain_primary:
      "Maak een adres op je eigen domein het hoofdadres van je account.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} externe accounts met synchronisatie in twee richtingen",
    ext_v2_plan_desc_external_accounts:
      "Synchronisatie in twee richtingen, directe bezorging en opruimen van oude e-mail bij de bron",
    ext_v2_plan_synced_accounts_suffix:
      "externe accounts met synchronisatie in twee richtingen",
    ext_v2_rule_field_source: "Ontvangen via",
    ext_v2_rule_source_aster: "Aster-adres",
    ext_v2_notify_sources_title: "Bronnen",
    ext_v2_notify_sources_description:
      "Kies welke bronnen je meldingen sturen over nieuwe e-mail.",
    ext_v2_notify_source_all: "Alle nieuwe e-mail",
    ext_v2_notify_source_none: "Geen",
    ext_v2_notify_source_save_failed:
      "Je meldingsinstelling is niet opgeslagen. Probeer het opnieuw.",
    ext_v2_source_removed: "Verwijderde bron",
    ext_v2_source_device: "Import vanaf apparaat",
    ext_v2_source_forwarding: "Doorgestuurde e-mail",
    ext_v2_protocol_tooltip_oauth:
      "Verbonden door in te loggen bij je provider. Aster Mail ziet je wachtwoord nooit.",
    ext_v2_all_limits_footer:
      "Je hebt de limiet voor gesynchroniseerde accounts en verzendaccounts bereikt. Verwijder er een of upgrade je abonnement om een ander toe te voegen.",
    ext_v2_usage_synced_accounts: "Gesynchroniseerde accounts",
    ext_v2_usage_over_limit_note:
      "Accounts boven de limiet van je abonnement zijn gepauzeerd. Upgrade je abonnement of verwijder een account om ze te hervatten.",
    ext_v2_label_description:
      "Aster Mail voegt dit label toe aan e-mail van dit account.",
    ext_v2_folders_inbox_note:
      "Inbox wordt altijd gesynchroniseerd. Kies andere mappen die je ook wilt synchroniseren.",
    ext_v2_tls_description: "Versleutel de verbinding met de server.",
    ext_v2_smtp_same_description:
      "Log in op de uitgaande server met de gebruikersnaam en het wachtwoord van inkomende e-mail.",
    ext_v2_folders_selected: "{{selected}} van {{total}} geselecteerd",
    ext_v2_sync_frequency_description:
      "Hoe vaak Aster Mail dit account op nieuwe e-mail controleert.",
    ext_v2_advanced_description:
      "Versleutelingsmethode en verbindingstime-out.",
    ext_v2_tls_method_description:
      "Hoe de verbinding met de server wordt versleuteld.",
    ext_v2_timeout_description:
      "Aantal seconden dat op de server wordt gewacht voordat de verbinding mislukt.",
    ext_v2_two_way_needs_imap:
      "Synchronisatie in twee richtingen werkt alleen met IMAP-accounts en accounts die via inloggen zijn verbonden.",
    ext_v2_two_way_unverified:
      "Test eerst de verbinding met dit account om synchronisatie in twee richtingen in te schakelen.",
    ext_v2_two_way_needs_folders:
      "Kies eerst de mappen die je wilt synchroniseren om synchronisatie in twee richtingen in te schakelen.",
    ext_v2_cleanup_needs_two_way:
      "Schakel eerst synchronisatie in twee richtingen in om e-mail op de server op te ruimen.",
    ext_v2_two_way_title: "Synchronisatie in twee richtingen",
    ext_v2_two_way_label: "Wijzigingen terugsturen naar dit account",
    ext_v2_two_way_description:
      "Als je in Aster e-mail leest, markeert, verplaatst of verwijdert, gebeurt dezelfde wijziging in {{email}}.",
    ext_v2_two_way_on: "Synchronisatie in twee richtingen staat aan.",
    ext_v2_two_way_off: "Synchronisatie in twee richtingen staat uit.",
    ext_v2_two_way_confirm_title:
      "Synchronisatie in twee richtingen aanzetten?",
    ext_v2_two_way_confirm_message:
      "Als je in Aster mail leest, markeert, verplaatst of verwijdert, gebeurt dezelfde wijziging in {{email}}. Berichten die je in Aster verwijdert, gaan in {{email}} ook naar de prullenbak.",
    ext_v2_two_way_confirm_action: "Aanzetten",
    ext_v2_two_way_matching:
      "Aster koppelt bestaande e-mail aan {{email}}. Tot nu toe zijn {{count}} berichten gekoppeld.",
    ext_v2_two_way_pending: "{{count}} wijzigingen wachten op synchronisatie.",
    ext_v2_two_way_failing:
      "{{count}} wijzigingen hebben {{email}} niet bereikt. Aster probeert het automatisch opnieuw.",
    ext_v2_two_way_up_to_date: "Alle wijzigingen zijn gesynchroniseerd.",
    ext_v2_two_way_paused_no_trash:
      "Synchronisatie in twee richtingen is gepauzeerd omdat Aster geen prullenbakmap kan vinden in {{email}}.",
    ext_v2_cleanup_title: "Opschonen op de server",
    ext_v2_cleanup_description:
      "Verplaatst oudere e-mail naar de prullenbak in {{email}} nadat Aster deze heeft opgeslagen. Gemarkeerde e-mail blijft waar hij is.",
    ext_v2_cleanup_label: "E-mail naar de prullenbak verplaatsen na",
    ext_v2_cleanup_never: "Nooit",
    ext_v2_cleanup_days: "{{count}} dagen",
    ext_v2_cleanup_review_title: "Eerste opschoning controleren",
    ext_v2_cleanup_review_description:
      "Controleer wat de eerste opschoning omvat voordat Aster iets verplaatst.",
    ext_v2_cleanup_preview: "Controleren",
    ext_v2_cleanup_summary_count:
      "{{count}} berichten worden naar de prullenbak in {{email}} verplaatst.",
    ext_v2_cleanup_summary_none:
      "Er zijn nog geen berichten die oud genoeg zijn om te verplaatsen. Opschonen start zodra dat wel zo is.",
    ext_v2_cleanup_summary_oldest: "Oudste bericht: {{date}}",
    ext_v2_cleanup_summary_folders: "Mappen: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} gemarkeerde berichten blijven waar ze zijn.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} berichten blijven waar ze zijn omdat Aster ze niet betrouwbaar kan koppelen.",
    ext_v2_cleanup_confirm: "Opschonen inschakelen",
    ext_v2_cleanup_active:
      "E-mail ouder dan {{count}} dagen wordt naar de prullenbak in {{email}} verplaatst nadat Aster deze heeft opgeslagen.",
    ext_v2_cleanup_confirmed: "Opschonen op de server staat aan.",
    ext_v2_cleanup_saved: "Instelling voor opschonen opgeslagen.",
    ext_v2_cleanup_paused_plan:
      "Opschonen is gepauzeerd omdat je abonnement dit niet bevat.",
    ext_v2_cleanup_paused_no_trash:
      "Opschonen is gepauzeerd omdat Aster geen prullenbakmap kan vinden in {{email}}.",
    ext_v2_cleanup_history: "Opschoongeschiedenis",
    ext_v2_cleanup_history_empty: "Er is nog niet opgeschoond.",
    ext_v2_cleanup_run_moved: "{{moved}} van {{eligible}} berichten verplaatst",
    ext_v2_cleanup_run_skipped: "{{count}} overgeslagen",
    ext_v2_cleanup_run_in_progress: "Bezig",
    ext_v2_forwarding_title: "Doorstuuradres",
    ext_v2_forwarding_description:
      "Ontvang e-mail van {{email}} zonder het wachtwoord van dat account te delen. E-mail die naar dit adres wordt gestuurd, krijgt het label {{label}}.",
    ext_v2_forwarding_step_copy: "Kopieer het adres hierboven.",
    ext_v2_forwarding_step_add:
      "Stuur in de instellingen van {{email}} e-mail door naar dit adres.",
    ext_v2_forwarding_step_confirm:
      "Als {{email}} een bevestigingsbericht stuurt, komt het in Aster binnen met het label {{label}}.",
    ext_v2_forwarding_create: "Adres maken",
    ext_v2_forwarding_created: "Doorstuuradres gemaakt.",
    ext_v2_forwarding_last_received: "Laatste bericht ontvangen: {{date}}",
    ext_v2_forwarding_never_received: "Nog geen e-mail ontvangen",
    ext_v2_forwarding_hidden:
      "Dit adres kan niet op dit apparaat worden getoond. Vervang het om een nieuw adres te krijgen.",
    ext_v2_forwarding_replace: "Vervangen",
    ext_v2_forwarding_replace_title: "Doorstuuradres vervangen?",
    ext_v2_forwarding_replace_message:
      "Aster maakt een nieuw adres en accepteert geen e-mail meer op het oude. Werk daarna de doorstuurinstelling in {{email}} bij.",
    ext_v2_forwarding_replaced: "Doorstuuradres vervangen.",
    ext_v2_forwarding_remove: "Verwijderen",
    ext_v2_forwarding_remove_title: "Doorstuuradres verwijderen?",
    ext_v2_forwarding_remove_message:
      "Aster accepteert geen e-mail meer op dit adres. E-mail die je al hebt ontvangen, blijft in Aster.",
    ext_v2_forwarding_removed: "Doorstuuradres verwijderd.",
    ext_v2_forwarding_limit:
      "Je hebt de limiet van je abonnement voor doorstuuradressen bereikt.",
    no_allowed_senders: "Geen toegestane afzenders",
    add_senders_allowlist_hint:
      "Voeg afzenders of domeinen toe om ervoor te zorgen dat hun e-mails altijd je inbox bereiken",
    allowed_senders_count: "{{count}} toegestane afzender(s)",
    added_on_date: "Toegevoegd op {{date}}",
    enter_domain_placeholder: "Voer domein in (bijv. bedrijf.nl)",
    enter_email_placeholder: "Voer e-mailadres in...",
    remove_count: "Verwijderen ({{count}})",
    select_import_source: "Selecteer waar je e-mails vandaan komen",
    back_to_providers: "← Terug naar providers",
    drop_files_here: "Sleep bestanden hierheen",
    drag_drop_files: "Sleep je bestanden hierheen",
    supported_import_formats: "Ondersteunt MBOX-, EML-, CSV- en PST-bestanden",
    import_file_attachments_note:
      "Met een betaald abonnement komen bij een bestandsimport je berichten met hun bijlagen binnen. Met het gratis abonnement komen je berichten zonder bijlagen binnen.",
    browse_files: "Bestanden selecteren",
    importing_emails_progress: "E-mails importeren...",
    emails_of_total: "{{current}} van {{total}} e-mails",
    cancel_import: "Import annuleren",
    emails_imported_count: "{{count}} e-mails geïmporteerd",
    emails_imported_count_one: "{{count}} e-mail geïmporteerd",
    duplicates_skipped: "{{count}} duplicaten overgeslagen",
    duplicates_skipped_one: "{{count}} duplicaat overgeslagen",
    import_attachments_filled:
      "Bijlagen toegevoegd aan {{count}} eerder geïmporteerde berichten",
    import_attachments_filled_one:
      "Bijlagen toegevoegd aan {{count}} eerder geïmporteerd bericht",
    import_attachment_daily_limit:
      "Je hebt de daglimiet voor geïmporteerde bijlagen bereikt, dus sommige berichten zijn zonder bijlagen geïmporteerd. Importeer morgen hetzelfde bestand opnieuw om ze toe te voegen.",
    import_review_attachments_free:
      "{{count}} berichten hebben bijlagen. Met het gratis abonnement komen deze berichten zonder bijlagen binnen. Upgrade voordat je importeert om de bijlagen te behouden.",
    import_review_attachments_free_one:
      "{{count}} bericht heeft bijlagen. Met het gratis abonnement komt het zonder bijlagen binnen. Upgrade voordat je importeert om de bijlagen te behouden.",
    import_attachments_skipped_free:
      "{{count}} berichten zijn zonder bijlagen binnengekomen, omdat bestandsimports met het gratis abonnement geen bijlagen bevatten. Upgrade en importeer daarna dezelfde bestanden opnieuw om ze toe te voegen. Je berichten worden niet gedupliceerd.",
    import_attachments_skipped_free_one:
      "{{count}} bericht is zonder bijlagen binnengekomen, omdat bestandsimports met het gratis abonnement geen bijlagen bevatten. Upgrade en importeer daarna dezelfde bestanden opnieuw om ze toe te voegen. Je berichten worden niet gedupliceerd.",
    import_attachments_skipped_retry:
      "{{count}} berichten zijn zonder bijlagen binnengekomen. Importeer later dezelfde bestanden opnieuw om ze toe te voegen. Je berichten worden niet gedupliceerd.",
    import_attachments_skipped_retry_one:
      "{{count}} bericht is zonder bijlagen binnengekomen. Importeer later dezelfde bestanden opnieuw om ze toe te voegen. Je berichten worden niet gedupliceerd.",
    import_review_ready: "{{count}} e-mails zijn klaar om te importeren.",
    import_review_ready_one: "{{count}} e-mail is klaar om te importeren.",
    import_review_trash_found:
      "{{count}} daarvan stonden in de prullenbak van je oude account. Kies waar ze heen gaan.",
    import_review_trash_found_one:
      "{{count}} daarvan stond in de prullenbak van je oude account. Kies waar deze heen gaat.",
    import_review_trash_label: "Berichten uit de prullenbak",
    import_trash_mode_archive: "Naar archief verplaatsen",
    import_trash_mode_archive_hint:
      "Houdt ze uit je inbox zonder ze te verwijderen.",
    import_trash_mode_trash: "In prullenbak laten",
    import_trash_mode_trash_hint:
      "Aster verwijdert berichten in de prullenbak na 30 dagen definitief.",
    import_trash_mode_skip: "Niet importeren",
    import_trash_mode_skip_hint: "Laat ze buiten deze import.",
    import_review_spam_note: "{{count}} e-mails uit spam gaan naar je spammap.",
    import_review_spam_note_one:
      "{{count}} e-mail uit spam gaat naar je spammap.",
    import_review_start: "Import starten",
    import_trash_archived:
      "{{count}} e-mails uit je oude prullenbak staan in het archief",
    import_trash_archived_one:
      "{{count}} e-mail uit je oude prullenbak staat in het archief",
    import_trash_kept:
      "{{count}} e-mails staan in de prullenbak en worden na 30 dagen definitief verwijderd",
    import_trash_kept_one:
      "{{count}} e-mail staat in de prullenbak en wordt na 30 dagen definitief verwijderd",
    import_trash_skipped:
      "{{count}} e-mails uit je oude prullenbak overgeslagen",
    import_trash_skipped_one:
      "{{count}} e-mail uit je oude prullenbak overgeslagen",
    import_drafts_chats_skipped: "{{count}} concepten en chats overgeslagen",
    import_drafts_chats_skipped_one: "{{count}} concept of chat overgeslagen",
    import_invalid_skipped:
      "{{count}} berichten zonder afzender of inhoud overgeslagen",
    import_invalid_skipped_one:
      "{{count}} bericht zonder afzender of inhoud overgeslagen",
    import_too_large_skipped:
      "{{count}} e-mails zijn groter dan de limiet van {{limit}} MB en zijn niet geïmporteerd",
    import_too_large_skipped_one:
      "{{count}} e-mail is groter dan de limiet van {{limit}} MB en is niet geïmporteerd",
    import_folder_hint:
      "Sommige e-mails niet gevonden? Controleer de mappen Spam en Verzonden - geïmporteerde e-mails kunnen daar worden gesorteerd.",
    n_failed_count: "{{count}} mislukt",
    import_failure_read_failed:
      "{{count}} konden niet uit het bestand worden gelezen",
    import_failure_prepare_failed:
      "{{count}} konden niet worden voorbereid voor import",
    import_failure_server_rejected:
      "{{count}} zijn niet door de server geaccepteerd",
    import_failure_upload_failed:
      "{{count}} konden niet worden geüpload. Controleer je verbinding.",
    import_reason_too_large: "Te groot om te importeren",
    import_reason_unreadable_encoding:
      "De tekstcodering kon niet worden gelezen",
    import_reason_missing_sender: "Geen afzenderadres",
    import_reason_empty_message: "Geen onderwerp, tekst of bijlagen",
    import_reason_unsupported_file: "Geen e-mailbestand",
    import_reason_unrecognized_format: "Bestandsindeling niet herkend",
    import_reason_no_messages: "Geen berichten gevonden in het bestand",
    import_reason_parse_failed: "Kon niet als e-mail worden gelezen",
    import_reason_read_failed: "Het bestand kon niet worden geopend",
    import_reason_duplicate: "Staat al in je mailbox",
    import_reason_draft_skipped: "Concept of chat, niet geïmporteerd",
    import_reason_trash_skipped: "In de prullenbak, niet geïmporteerd",
    import_reason_encryption_failed: "Kon niet worden versleuteld",
    import_reason_upload_failed: "Uploaden mislukt",
    import_reason_server_rejected: "Geweigerd door de server",
    import_reason_unconfirmed:
      "Upload niet bevestigd. Importeer het bestand opnieuw.",
    import_reason_storage_full: "Je opslag is vol",
    import_reason_cancelled: "Importeren geannuleerd",
    import_skipped_list_title: "Niet geïmporteerd ({{count}})",
    import_download_report: "Lijst downloaden",
    import_report_file: "Bestand",
    import_report_message: "Bericht",
    import_report_reason: "Reden",
    import_report_message_number: "Bericht {{number}}",
    import_retry_failed: "Mislukte opnieuw proberen",
    import_folders_skipped:
      "{{count}} map kon niet worden aangemaakt, dus de berichten daaruit staan in je postvak IN.",
    import_folders_skipped_one:
      "{{count}} map kon niet worden aangemaakt, dus de berichten daaruit staan in je postvak IN.",
    import_folders_skipped_other:
      "{{count}} mappen konden niet worden aangemaakt, dus de berichten daaruit staan in je postvak IN.",
    import_folders_skipped_plural:
      "{{count}} mappen konden niet worden aangemaakt, dus de berichten daaruit staan in je postvak IN.",
    import_labels_created: "{{count}} labels aangemaakt",
    import_labels_created_one: "{{count}} label aangemaakt",
    import_labels_skipped:
      "{{count}} labels konden niet worden aangemaakt, dus de berichten worden zonder die labels geïmporteerd.",
    import_labels_skipped_one:
      "{{count}} label kon niet worden aangemaakt, dus de berichten worden zonder dat label geïmporteerd.",
    storage_quota_reached:
      "Je opslag is vol. Upgrade je abonnement of verwijder wat e-mails om ruimte te maken voor meer imports.",
    no_emails_in_file:
      "Geen e-mails gevonden in de geselecteerde bestanden. Zorg dat elk bestand een ondersteunde indeling heeft (MBOX, EML, CSV of PST).",
    import_failed:
      "Het importeren is niet voltooid. Probeer het opnieuw. Je bestaande gegevens zijn ongewijzigd.",
    failed_to_parse_file:
      "Kan dit bestand niet lezen. Probeer een ander bestand.",
    plan_storage_value: "{{value}} opslag",
    plan_aliases_count: "{{count}} aliassen",
    plan_domains_count: "{{count}} domein(en)",
    forwarding_rules_count: "{{count}} doorstuurregel(s)",
    keeps_copy: "Bewaart kopie",
    vacation_reply_title: "Afwezigheidsantwoord",
    vacation_reply_description:
      "Stel een automatisch antwoord in voor inkomende e-mails wanneer je afwezig bent. Hiervoor worden alleen metadata van afzender en ontvanger gebruikt, zonder toegang tot de inhoud van e-mails.",
    vacation_reply_subject: "Onderwerp",
    vacation_reply_body: "Bericht",
    vacation_reply_start_date: "Startdatum",
    vacation_reply_end_date: "Einddatum",
    vacation_reply_external_only: "Alleen reageren op externe afzenders",
    vacation_reply_enabled: "Afwezigheidsantwoord actief",
    vacation_reply_starts_on: "Afwezigheidsantwoord begint op {{date}}",
    vacation_reply_ended_on: "Afwezigheidsantwoord is geëindigd op {{date}}",
    vacation_reply_disabled: "Afwezigheidsantwoord gepauzeerd",
    vacation_reply_save: "Opslaan",
    vacation_reply_delete: "Verwijderen",
    vacation_reply_delete_title: "Afwezigheidsbericht verwijderen?",
    vacation_reply_delete_message:
      "Je afwezigheidsbericht en het schema worden verwijderd.",
    delete_forwarding_rule_title: "Doorstuurregel verwijderen?",
    delete_forwarding_rule_message:
      "E-mail die aan deze regel voldoet, wordt niet meer doorgestuurd.",
    vacation_reply_empty: "Geen afwezigheidsantwoord geconfigureerd",
    vacation_reply_saved: "Afwezigheidsantwoord opgeslagen",
    vacation_reply_deleted: "Afwezigheidsantwoord verwijderd",
    vacation_reply_toggled_on: "Afwezigheidsantwoord aangezet",
    vacation_reply_toggled_off: "Afwezigheidsantwoord uitgezet",
    blocked_senders_title: "Geblokkeerde afzenders",
    blocked_senders_description:
      "E-mails van geblokkeerde afzenders worden automatisch uit je inbox gefilterd.",
    block_sender_popup_description:
      "E-mails van deze afzender worden automatisch uit je inbox gefilterd.",
    no_blocked_senders: "Geen geblokkeerde afzenders",
    block_senders_hint:
      "Blokkeer afzenders via het profielmenu om hun e-mails uit je inbox te filteren",
    blocked_senders_count: "{{count}} geblokkeerde afzender(s)",
    blocked_date: "Geblokkeerd {{date}}",
    block_dialog_title_sender: "{{sender}} blokkeren?",
    block_dialog_title_domain: "{{domain}} blokkeren?",
    block_mode_block: "Volledig blokkeren",
    block_mode_block_description:
      "Berichten van deze afzender worden niet afgeleverd. Ze verschijnen in geen enkele map, ook niet in Spam.",
    block_mode_spam: "Naar Spam sturen",
    block_mode_spam_description:
      "Berichten van deze afzender gaan naar je map Spam.",
    block_move_existing:
      "Bestaande berichten van deze afzender ook naar de prullenbak verplaatsen",
    block_move_existing_count:
      "Ook {{count}} bestaande berichten van deze afzender naar de prullenbak verplaatsen",
    block_move_existing_count_one:
      "Ook {{count}} bestaand bericht van deze afzender naar de prullenbak verplaatsen",
    block_restore_hint_days:
      "Je kunt ze {{count}} dagen lang terugzetten vanuit de prullenbak.",
    block_restore_hint_days_one:
      "Je kunt ze {{count}} dag lang terugzetten vanuit de prullenbak.",
    block_restore_hint: "Je kunt ze terugzetten vanuit de prullenbak.",
    block_also_report: "Ook als spam melden",
    blocked_senders_mode_description:
      "E-mail van geblokkeerde afzenders en domeinen wordt niet aan je afgeleverd of gaat naar Spam, afhankelijk van de optie die je voor elk kiest. Als je een domein blokkeert, worden ook de subdomeinen geblokkeerd.",
    block_default_mode: "Standaard voor nieuwe blokkeringen",
    blocked_mode_block_label: "Volledig geblokkeerd",
    blocked_mode_spam_label: "Naar Spam gestuurd",
    block_mode_label: "Blokkeeroptie",
    unblock_new_mail_only: "Deblokkeren geldt alleen voor nieuwe e-mail.",
    block_moved_to_trash: "{{count}} berichten naar de prullenbak verplaatst",
    block_moved_to_trash_one: "{{count}} bericht naar de prullenbak verplaatst",
    block_move_partial:
      "Sommige bestaande berichten konden niet naar de prullenbak worden verplaatst. Probeer het later opnieuw.",
    block_system_sender_refused:
      "Je kunt systeemberichten van Aster niet blokkeren.",
    block_mode_updated: "Blokkeeroptie bijgewerkt",
    snooze_description:
      "Stel ongewenste abonnementen uit. Aster filtert uitgestelde afzenders automatisch uit je inbox.",
    active_count: "Actief ({{count}})",
    snoozed_count: "Uitgesteld ({{count}})",
    snooze_count: "Uitstellen ({{count}})",
    scan_inbox: "Inbox scannen",
    scanning_progress: "Scannen ({{processed}}/{{total}})",
    no_snoozed_senders: "Geen uitgestelde afzenders",
    no_subscriptions_detected: "Geen abonnementen gedetecteerd",
    delete_selected_subscriptions: "Verwijderen ({{count}})",
    delete_subscriptions_title: "{{count}} abonnementen verwijderen?",
    delete_subscriptions_title_one: "{{count}} abonnement verwijderen?",
    delete_subscriptions_body:
      "Je kunt verwijderde items niet herstellen. Als een afzender je opnieuw mailt, verschijnt die weer in deze lijst.",
    bulk_unsubscribe_pages_note:
      "Afzenders met een website worden daarna getoond, zodat je ze een voor een kunt afronden.",
    bulk_unsubscribe_position: "{{current}} van {{total}}",
    bulk_unsubscribe_pages_title: "Rond af op elke website",
    bulk_unsubscribe_pages_body:
      "Deze afzenders accepteren geen automatische verzoeken. Open de pagina, schrijf je daar uit en markeer het daarna als gedaan.",
    bulk_unsubscribe_mark_done: "Markeren als gedaan",
    bulk_unsubscribe_summary_title: "Resultaten van uitschrijven",
    bulk_unsubscribe_summary_automatic: "Automatisch uitgeschreven",
    bulk_unsubscribe_summary_website: "Uitgeschreven op de website",
    bulk_unsubscribe_summary_skipped: "Overgeslagen",
    bulk_unsubscribe_summary_failed: "Uitschrijven mislukt",
    bulk_unsubscribe_summary_note:
      "Afzenders die je hebt overgeslagen of waarbij uitschrijven mislukte, blijven in je lijst Actief.",
    subscriptions_deleted: "{{count}} abonnementen verwijderd",
    subscriptions_deleted_one: "{{count}} abonnement verwijderd",
    delete_subscriptions_failed:
      "Kan de geselecteerde abonnementen niet verwijderen. Probeer het opnieuw.",
    snoozed_appear_here: "Afzenders die je uitstelt verschijnen hier",
    scan_inbox_description:
      "Klik op Inbox scannen om nieuwsbrieven en marketing-e-mails te detecteren",
    emails_count: "{{count}} e-mails",
    newsletter: "Nieuwsbrief",
    social: "Sociaal",
    transactional: "Transactioneel",
    other: "Anders",
    email_signature_title: "E-mailhandtekening",
    email_signature_description:
      "Maak en beheer je e-mailhandtekeningen. Alle handtekeningen zijn end-to-end versleuteld.",
    signature_mode: "Handtekeningmodus",
    signature_off: "Uit",
    signature_auto: "Automatisch",
    signature_manual: "Handmatig",
    signature_auto_description:
      "Je standaardhandtekening wordt automatisch aan nieuwe e-mails toegevoegd.",
    signature_manual_description:
      "Je kunt handmatig een handtekening invoegen wanneer je een e-mail schrijft.",
    your_signatures: "Je handtekeningen ({{count}})",
    add_signature: "Handtekening toevoegen",
    signature_name: "Handtekeningnaam",
    signature_name_placeholder: "bijv. Werk, Persoonlijk, Formeel",
    signature_content: "Handtekeninginhoud",
    update_signature: "Handtekening bijwerken",
    create_signature: "Handtekening aanmaken",
    no_signatures_yet: "Nog geen handtekeningen",
    no_signatures_description:
      "Maak je eerste handtekening aan om je e-mails te personaliseren.",
    default_badge: "Standaard",
    signature_placement: "Handtekeningplaatsing",
    signature_placement_description:
      "Kies waar je handtekening verschijnt in antwoorden",
    below_quoted_text: "Onder geciteerde tekst",
    above_quoted_text: "Boven geciteerde tekst",
    email_templates_title: "E-mailsjablonen",
    email_templates_description:
      "Maak en beheer herbruikbare e-mailsjablonen. Alle sjablonen zijn end-to-end versleuteld.",
    your_templates: "Je sjablonen ({{count}})",
    add_template: "Sjabloon toevoegen",
    template_name: "Sjabloonnaam",
    template_name_placeholder: "bijv. Vergaderverzoek",
    category: "Categorie",
    category_placeholder: "bijv. Werk, Persoonlijk",
    template_content: "Sjablooninhoud",
    template_content_placeholder:
      "Hallo [Naam],\n\nIk zou graag een vergadering plannen...\n\nMet vriendelijke groet",
    placeholders_hint:
      "Gebruik plaatshouders zoals [Naam] en [Datum] om elke e-mail aan te passen.",
    update_template: "Sjabloon bijwerken",
    create_template: "Sjabloon aanmaken",
    no_templates_yet: "Nog geen sjablonen",
    no_templates_description:
      "Maak je eerste sjabloon aan om het opstellen van e-mails te versnellen.",
    spam_filtering_title: "Spamfiltering",
    spam_sensitivity: "Spamgevoeligheid",
    auto_delete_spam_after: "Spam automatisch verwijderen na",
    auto_delete_trash_after: "Prullenbak automatisch legen na",
    auto_delete_trash_description:
      "Berichten worden definitief verwijderd zodra deze periode voorbij is sinds je ze naar de Prullenbak hebt verplaatst.",
    spam_delete_hint: "Spam-e-mails ouder dan dit worden permanent verwijderd",
    save_changes: "Wijzigingen opslaan",
    spam_low: "Laag",
    spam_low_description: "Alleen duidelijke spam wordt gefilterd",
    spam_medium: "Gemiddeld",
    spam_medium_description: "Gebalanceerde filtering",
    spam_high: "Hoog",
    spam_high_description:
      "Agressieve filtering, kan sommige legitieme e-mails onderscheppen",
    retention_7_days: "7 dagen",
    retention_14_days: "14 dagen",
    retention_30_days: "30 dagen",
    retention_60_days: "60 dagen",
    retention_90_days: "90 dagen",
    retention_days_count: "{{ days }} dagen",
    retention_180_days: "180 dagen",
    retention_365_days: "365 dagen",
    retention_never: "Nooit (voor altijd bewaren)",
    import_emails_title: "E-mails importeren",
    import_add_another: "Nog een account toevoegen",
    import_choose_source: "Kies een bron",
    import_emails_description:
      "Haal je e-mails op uit Gmail, Outlook of andere e-maildiensten. Bestanden die je uploadt, worden op je apparaat versleuteld, en e-mail uit een gekoppeld account wordt door de servers van Aster versleuteld voordat die wordt opgeslagen.",
    import_emails_button: "E-mails importeren",
    recent_imports: "Recente imports",
    status_pending: "In afwachting",
    status_in_progress: "Bezig",
    status_completed: "Voltooid",
    status_failed: "Mislukt",
    status_active_attention_tip:
      "Aster kan sommige DNS-records van dit domein niet vinden. Controleer of ze er nog staan en verifieer ze daarna opnieuw.",
    status_active_tip:
      "Je domein is ingesteld en klaar om e-mail te verzenden en te ontvangen.",
    status_pending_tip:
      "In behandeling omdat Aster je DNS-records nog niet heeft gevonden. Voeg ze toe bij je DNS-provider en verifieer ze daarna.",
    status_verifying_tip:
      "Aster controleert je DNS-records. Dit kan een paar minuten duren nadat je ze hebt toegevoegd.",
    status_dns_pending_tip:
      "In behandeling omdat sommige DNS-records ontbreken of nog niet zijn verspreid. DNS-wijzigingen kunnen tot 48 uur duren.",
    status_suspended_tip:
      "Dit domein is opgeschort. Neem contact op met support om het te herstellen.",
    status_failed_tip:
      "Aster kan dit domein niet verifiëren. Controleer of je DNS-records overeenkomen en verifieer het daarna opnieuw.",
    status_cancelled: "Geannuleerd",
    status_interrupted: "Onderbroken",
    import_interrupted_hint:
      "Importeer hetzelfde bestand opnieuw om de rest toe te voegen. Aster Mail slaat berichten over die al in je mailbox staan.",
    import_interrupted_error:
      "Deze import is gestopt voordat hij klaar was. Importeer hetzelfde bestand opnieuw om de rest toe te voegen. Aster Mail slaat berichten over die al in je mailbox staan.",
    just_now: "Zojuist",
    source_import: "{{source}}-import",
    imported_skipped: "{{imported}} geïmporteerd{{skipped}}",
    export_import_settings_title: "Instellingen exporteren & importeren",
    export_import_settings_description:
      "Maak een back-up van je instellingen of zet ze over naar een ander account",
    export_settings: "Instellingen exporteren",
    import_settings_button: "Instellingen importeren",
    invalid_settings_format:
      "Dit bestand voldoet niet aan het verwachte instellingenformaat. Probeer een andere export. Je huidige instellingen zijn ongewijzigd.",
    settings_imported: "Instellingen geïmporteerd",
    rule_name_optional: "Regelnaam (optioneel)",
    rule_name_placeholder: "bijv. Werk-e-mails, Nieuwsbriefback-up...",
    conditions: "Voorwaarden",
    value_placeholder: "Waarde...",
    add_condition: "Voorwaarde toevoegen",
    forward_to: "Doorsturen naar",
    email_address_input_placeholder: "Voer e-mailadres in...",
    add_another_address: "Nog een adres toevoegen",
    keep_copy_inbox: "Een kopie in mijn inbox bewaren",
    save_rule: "Regel opslaan",
    all_emails_option: "Alle e-mails",
    from_option: "Van",
    to_option: "Aan",
    subject_option: "Onderwerp",
    contains_option: "bevat",
    equals_option: "is gelijk aan",
    starts_with_option: "begint met",
    ends_with_option: "eindigt met",
    matches_regex_option: "komt overeen met regex",
    account_diagnostics: "Accountdiagnostiek",
    connection_status: "Verbindingsstatus",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Laatst gecontroleerd: {{time}}",
    error_details: "Foutdetails",
    consecutive_failures: "{{count}} mislukkingen op rij",
    server_capabilities: "Servermogelijkheden",
    tls_information: "TLS-informatie",
    run_health_check: "Statuscontrole uitvoeren",
    connection_failed:
      "Kan geen verbinding maken. Controleer je instellingen en probeer het opnieuw.",
    removed_forwarding_rule: 'Doorstuurregel "{{ name }}" verwijderd',
    removed_forwarding_rules_count: "{{ count }} doorstuurregels verwijderd",
    removed_forwarding_rules_count_one: "{{ count }} doorstuurregel verwijderd",
    customize_toolbar: "Werkbalk aanpassen",
    customize_toolbar_description:
      "Kies welke acties in de onderste werkbalk verschijnen.",
    toolbar_dots_hint:
      "Het driebolletjesmenu verschijnt altijd met alle opties.",
    toolbar_section_quick_actions: "Snelle acties",
    toolbar_section_organize: "Organiseren",
    haptic_feedback_title: "Haptische feedback",
    haptic_feedback_label: "Trillen bij belangrijke acties",
    swipe_actions: "Veegacties",
    swipe_left: "Veeg naar links",
    swipe_right: "Veeg naar rechts",
    swipe_none: "Geen",
    swipe_toggle_read: "Als gelezen of ongelezen markeren",
    swipe_actions_description:
      "Kies wat er gebeurt als je naar links of rechts veegt op e-mails.",
    badges_title: "Badges",
    badges_description: "Laat je verdiende badges zien.",
    badges_description_full:
      "Badges die je op je account hebt verdiend worden weergegeven op je profiel en optioneel in e-mails.",
    auto_save_drafts_description:
      "Automatisch concepten opslaan tijdens het schrijven",
    no_encryption_key: "Geen versleutelingssleutel",
    encryption_key_load_failed:
      "Je versleutelingssleutel kon niet worden geladen. Controleer je verbinding en probeer het opnieuw.",
    no_encryption_key_description:
      "Je versleutelingssleutel wordt automatisch gegenereerd",
    undo_send_description:
      "Stel een vertraging in voordat e-mail wordt verzonden, zodat je het verzenden ongedaan kunt maken",
    encryption_banner_title: "Alleen jij kunt je privésleutels ontgrendelen",
    encryption_banner_subtitle:
      "Aster slaat je e-mail versleuteld op, dus wij kunnen die niet lezen. E-mail tussen Aster-gebruikers wordt bovendien op je apparaat versleuteld voordat die wordt verzonden.",
    encryption_banner_you: "Jij",
    encryption_banner_recipient: "Ontvanger",
    login_alerts_description:
      "Ontvang een melding bij nieuwe aanmeldingen op je account",
    recent_sign_ins: "Recente aanmeldingen",
    no_sign_in_history: "Nog geen aanmeldingsgeschiedenis",
    external_link_warning_disabled:
      "Links worden direct geopend zonder bevestiging",
    storage_format_title: "Opslagformaat",
    storage_format_description:
      "Kies waar je versleutelde bestanden en statische inhoud worden opgeslagen.",
    storage_format_aster_server: "Aster Server",
    storage_format_decentralized_ipfs: "Privé-IPFS",
    storage_format_ipfs_confirm_title: "Overschakelen naar IPFS-opslag",
    storage_format_ipfs_confirm_description:
      "Weet je zeker dat je wilt overschakelen naar end-to-end versleuteld IPFS?",
    choose_notification_events: "Kies welke gebeurtenissen meldingen activeren",
    mute_notifications_description: "Meldingen dempen op vaste tijden",
    quiet_hours_schedule: "Schema",
    quiet_hours_schedule_description:
      "Stel de begin- en eindtijden in voor stille uren",
    default_reply_description:
      "Standaardactie bij het beantwoorden van e-mails",
    conversation_grouping: "Gesprekken groeperen",
    conversation_grouping_description:
      "Groepeer e-mails in hetzelfde gesprek samen",
    conversation_grouping_confirm_title: "Gespreksgroepering uitschakelen?",
    conversation_grouping_confirm_description:
      "Elke e-mail verschijnt als apart item in je inbox in plaats van gegroepeerd met de antwoorden. Daardoor kunnen threads lastiger te volgen zijn.",
    show_message_size: "Berichtgrootte tonen",
    relative_dates: "Relatieve datums",
    relative_dates_description:
      "Toon Vandaag en Gisteren bij recente berichten in plaats van de datum",
    info_relative_dates_title: "Relatieve datums",
    info_relative_dates_description:
      "Als dit aanstaat, worden berichten van vandaag en gisteren weergegeven als Vandaag en Gisteren. Zet het uit om altijd de datum en tijd te tonen waarop een bericht is verzonden of ontvangen: in de berichtenlijst, in het bericht en bij het afdrukken.",
    emoji_skin_tone: "Huidskleur van emoji",
    emoji_skin_tone_description:
      "Huidskleur voor emoji van personen en handen in reacties en de emojikiezer",
    info_emoji_skin_tone_title: "Huidskleur van emoji",
    info_emoji_skin_tone_description:
      "Kies de huidskleur voor emoji van personen en handen. Je keuze geldt voor de emojikiezer en voor de reacties die je verstuurt, en wordt gesynchroniseerd met al je apparaten. Emoji zonder huidskleuren blijven hetzelfde.",
    compose_from_selected_alias: "Opstellen vanaf geselecteerde alias",
    compose_from_selected_alias_description:
      "Nieuwe berichten gebruiken de alias die je in de zijbalk hebt geopend als afzender",
    info_compose_from_selected_alias_title:
      "Opstellen vanaf geselecteerde alias",
    info_compose_from_selected_alias_description:
      "Als dit aan staat, wordt een nieuw bericht dat je begint terwijl een alias in de zijbalk is geopend, vanaf die alias verzonden. Antwoorden, doorgestuurde berichten en concepten houden hun eigen afzender, en je kunt het Van-adres vóór het verzenden nog wijzigen.",
    show_alias_indicators: "Aliasindicatoren tonen",
    show_alias_indicators_description:
      "Berichten markeren die via een van je aliassen zijn binnengekomen",
    show_message_size_description:
      "Toon de grootte van elke e-mail in de inboxlijst",
    folder_lock_mode_description:
      "Kies wanneer beveiligde mappen vergrendeld moeten worden",
    auto_save_recipients: "Recente ontvangers automatisch opslaan",
    auto_save_recipients_description:
      "Onthoud automatisch e-mailadressen waarnaar je verzendt voor sneller opstellen",
    disable_recent_recipients_title: "Recente ontvangers uitschakelen?",
    disable_recent_recipients_description:
      "Hiermee worden alle opgeslagen recente ontvangers definitief verwijderd. Je kunt dit niet ongedaan maken.",
    disable_and_clear: "Uitschakelen en gegevens wissen",
    confirm_delete_description:
      "Bevestigen voordat e-mails naar de prullenbak worden verplaatst",
    confirm_permanent_delete: "Permanent verwijderen bevestigen",
    confirm_permanent_delete_description:
      "Bevestigen voordat e-mails permanent worden verwijderd",
    default_email_app: "Standaard e-mailapp",
    default_email_app_description:
      "Open mailto:-links in Aster Mail in plaats van je standaard e-mailapp",
    default_email_app_desktop_description:
      "Open e-maillinks uit je browser en andere apps in Aster Mail",
    default_email_app_confirm_in_settings:
      "Kies ter afronding Aster Mail als e-mailapp in het venster met systeeminstellingen dat is geopend.",
    default_email_app_change_in_settings:
      "Kies een andere e-mailapp in het venster met systeeminstellingen dat is geopend om e-maillinks niet meer in Aster Mail te openen.",
    email_view_description:
      "Kies hoe e-mails worden geopend wanneer je erop klikt",
    popup_description:
      "Opent in een versleepbaar venster dat kan worden aangepast",
    close_popup_on_outside_click: "Pop-up sluiten door erbuiten te klikken",
    close_popup_on_outside_click_description:
      "Als e-mails in een pop-up openen, sluit een klik ergens buiten de pop-up deze",
    open_popup_maximized: "Pop-up openen op volledig scherm",
    open_popup_maximized_description:
      "Als e-mails in een pop-up openen, vult de pop-up het hele scherm",
    full_page_description: "Opent e-mail in volledig breedte zonder inboxlijst",
    thread_count_position: "Positie van draadtelling badge",
    thread_count_position_description:
      "Kies waar het draadtelling-badge verschijnt ten opzichte van de naam van de afzender",
    thread_count_left: "Links van afzender",
    thread_count_right: "Rechts van afzender",
    compose_window_mode: "Schrijfvenstermodus",
    compose_window_mode_description:
      "Kies hoe het schrijfvenster standaard opent",
    compose_mode_default: "Standaard - zwevend pop-up",
    compose_mode_fullscreen: "Altijd volledig scherm",
    compose_mode_minimized: "Geminimaliseerd starten",
    default_sender_group: "Verzenden",
    default_sender_group_description:
      "Kies vanaf welk van je adressen nieuwe berichten vertrekken.",
    default_sender_title: "Standaardafzender",
    default_sender_description:
      "Nieuwe berichten vertrekken vanaf dit adres. Antwoorden gebruiken het adres waarnaar het bericht is verstuurd.",
    default_sender_no_addresses: "Geen andere adressen",
    default_sender_summary:
      "Wordt gebruikt wanneer je een nieuw bericht begint.",
    default_sender_info_title: "Hoe je afzenderadres wordt gekozen",
    default_sender_info_description:
      "Nieuwe berichten vertrekken vanaf het adres dat je hier kiest. Tijdens het schrijven kun je het nog wijzigen in het veld Van. Als je antwoordt, gebruikt Aster het adres waarnaar het bericht is verzonden, zodat je antwoord komt van het adres waarnaar de afzender schreef.",
    display_address_title: "Weergaveadres",
    display_address_description: "Toon een alias of domeinadres op je account.",
    display_address_info:
      "Kies de alias of het domeinadres dat je account toont. Je logt nog steeds in met je Aster-adres. Beschikbaar met Supernova en Family.",
    display_address_no_addresses:
      "Voeg een alias of een adres van een eigen domein toe om een weergaveadres te kiezen.",
    display_address_locked_description: "Beschikbaar met Supernova en Family.",
    display_address_owner_only:
      "Alleen de eigenaar van het Family-abonnement kan een weergaveadres kiezen.",
    compose_defaults_title: "Standaardopmaak",
    compose_defaults_description:
      "Kies hoe nieuwe berichten, antwoorden en doorgestuurde berichten eruitzien wanneer je begint te schrijven.",
    compose_default_font_size: "Standaardlettergrootte",
    compose_default_font_size_description:
      "Nieuwe berichten beginnen met deze grootte. Je kunt de grootte tijdens het schrijven nog aanpassen.",
    compose_default_font_color: "Standaardtekstkleur",
    compose_default_font_color_description:
      "Nieuwe berichten beginnen in deze kleur. Kies de standaard van het thema om het thema van de app te volgen.",
    compose_default_font_color_picker_label: "Kies een standaardtekstkleur",
    compose_default_font_color_theme: "Standaard van thema",
    compose_default_font_color_reset: "Standaard van thema gebruiken",
    compose_spellcheck: "Spelling controleren",
    compose_spellcheck_description:
      "Onderstreept verkeerd gespelde woorden in het onderwerp en het bericht terwijl je typt.",
    reply_defaults_title: "Antwoorden",
    reply_defaults_description: "Kies waarmee een nieuw antwoord begint.",
    reply_include_quoted: "Geciteerde tekst toevoegen",
    reply_include_quoted_description:
      "Elk antwoord begint met het originele bericht geciteerd onder je tekst.",
    reply_prefix_subject: "Re: aan het onderwerp toevoegen",
    reply_prefix_subject_description:
      "Zet Re: voor het originele onderwerp wanneer je antwoordt.",
    change_plan: "Abonnement wijzigen",
    change_plan_description:
      "Upgrade of downgrade je abonnement via het factureringsportaal",
    checkout_welcome: "Welkom bij Aster. Je abonnement is actief.",
    payment_failed_warning:
      "De laatste betaling met je betaalmethode is niet gelukt. Werk je betaalmethode bij in Instellingen, Facturering om je abonnement te behouden. Je e-mail wordt niet beïnvloed.",
    grace_period_remaining:
      "Je hebt {{days}} dagen om je betaalmethode bij te werken voordat je abonnement overgaat op Gratis.",
    update_payment_method: "Betaalmethode bijwerken",
    payment_past_due_pay_body:
      "Betaal de openstaande factuur om {{plan}} te houden. Je kunt met elke kaart betalen en je e-mail blijft gewoon werken.",
    payment_past_due_pay_body_days:
      "Betaal de openstaande factuur binnen {{days}} dagen om {{plan}} te houden. Daarna gaat je abonnement naar Free. Je kunt met elke kaart betalen en je e-mail blijft gewoon werken.",
    currency: "Valuta",
    select_currency: "Selecteer valuta",
    prices_in_usd_note:
      "Prijzen weergegeven in USD. Het definitieve bedrag wordt bepaald bij het afrekenen.",
    prices_converted_note:
      "Prijzen zijn omgerekend vanuit Amerikaanse dollars en zijn bij benadering. Je ziet het exacte bedrag, inclusief omrekeningskosten, bij het afrekenen.",
    switch_to_yearly: "Overschakelen naar jaarlijks",
    switch_to_monthly: "Overschakelen naar maandelijks",
    switch_billing_confirm: "Factureringscyclus wijzigen",
    switch_billing_description:
      "Je factureringscyclus wordt direct gewijzigd. Een evenredig tegoed of bedrag wordt verrekend op je volgende factuur.",
    switch_billing_savings:
      "Overschakelen naar jaarlijkse facturering bespaart je {{amount}} per jaar.",
    plan_change_confirm_title: "Planwijziging bevestigen",
    plan_change_confirm_description:
      "Upgrade naar {{plan}}. De resterende tijd van je huidige plan wordt als tegoed verrekend.",
    plan_change_confirm_switch_description:
      "Overstappen naar {{plan}}. De ongebruikte tijd van je abonnement wordt verrekend met je nieuwe abonnement.",
    plan_change_credit: "Tegoed van huidig plan",
    yearly_switch_description:
      "Je abonnement gaat nu over op jaarlijkse facturering. Je betaalt vandaag de jaarprijs, min een tegoed voor het ongebruikte deel van deze maand.",
    yearly_switch_credit: "Tegoed voor de rest van deze maand",
    yearly_switch_discount_ends:
      "Je huidige korting geldt niet voor jaarlijkse facturering, dus het bedrag hierboven bevat die niet.",
    yearly_switch_preview_failed:
      "Het bedrag voor vandaag kon niet worden geladen. Sluit dit venster en probeer het opnieuw.",
    plan_change_due_today: "Vandaag te betalen",
    plan_change_preview_failed:
      "Het prijsoverzicht kon niet worden geladen. Probeer het opnieuw.",
    plan_change_confirm_button: "Bevestigen en betalen",
    plan_change_confirming: "Verwerken...",
    promo_error_invalid:
      "Deze promotiecode is niet geldig. Controleer de code en probeer het opnieuw.",
    promo_error_expired:
      "Deze promotiecode is verlopen of niet meer beschikbaar.",
    promo_error_not_for_plan: "Deze promotiecode geldt niet voor dit plan.",
    promo_error_not_for_plan_change:
      "Deze promotiecode kun je niet gebruiken als je van plan wisselt.",
    promo_error_discount_active:
      "Je abonnement heeft al korting, dus je kunt geen andere promotiecode toevoegen.",
    promo_error_same_plan:
      "Je hebt dit plan al. Promotiecodes gelden als je naar een ander plan overstapt.",
    promo_error_not_upgrade:
      "Promotiecodes gelden als je upgradet naar een hoger plan.",
    promo_error_card_only:
      "Deze promotiecode werkt alleen bij betalingen met een kaart.",
    promo_error_with_credits:
      "Je kunt een promotiecode en accounttegoed niet voor dezelfde betaling gebruiken.",
    promo_error_not_for_addon: "Promotiecodes gelden niet voor add-ons.",
    promo_error_generic:
      "Je promotiecode kon niet worden gecontroleerd. Probeer het zo opnieuw.",
    plan_change_discount_amount: "{{amount}} korting",
    plan_change_discount_once: "{{discount}} op deze betaling",
    plan_change_discount_forever: "{{discount}} op elke betaling",
    plan_change_discount_months: "{{discount}} gedurende {{count}} maanden",
    plan_change_discount_months_one: "{{discount}} gedurende {{count}} maand",
    plan_change_discount_months_other:
      "{{discount}} gedurende {{count}} maanden",
    plan_change_discount_label: "Promotiecode {{code}}",
    plan_change_price_before_discount: "Prijs zonder korting",
    plan_change_promo_applied:
      "{{code}} is toegepast. Je bespaart vandaag {{amount}}.",
    plan_change_promo_remove: "Verwijderen",
    billing_switched: "Factureringscyclus gewijzigd",
    failed_switch_billing:
      "Je factureringscyclus kon niet worden gewijzigd. Probeer het opnieuw. Je huidige cyclus is nog actief.",
    current_billing_interval: "Gefactureerd {{interval}}",
    switching_billing: "Overschakelen...",
    billing_banner_title: "Haal meer uit Aster",
    billing_banner_subtitle:
      "Upgrade je abonnement of koop extra opslag om je privacy beschermd te houden.",
    billing_banner_cta: "Opties bekijken",
    storage_addons: "Extra opslag",
    storage_addons_monthly_note:
      "Add-ons worden elke maand verlengd en apart van je abonnement gefactureerd. Betaal je met crypto, dan kies je zelf hoelang je vooruitbetaalt.",
    storage_addons_yearly_note:
      "Add-ons worden elk jaar verlengd en apart van je abonnement gefactureerd. Als je met crypto betaalt, kies je hoe lang je vooruitbetaalt.",
    storage_addon_supernova_nudge:
      "Als je meer dan 1 TB nodig hebt, overweeg dan Supernova, met 5 TB opslag.",
    storage_addon_add_size: "{{size}} toevoegen",
    storage_addon_usage_near:
      "Je opslag is bijna vol. Voeg ruimte toe om e-mail te blijven ontvangen.",
    storage_addon_usage_full:
      "Je opslag is vol. Voeg ruimte toe om e-mail te blijven ontvangen.",
    bill_addon_summary: "{size} extra opslag",
    bill_addon_pick_size: "Kies hoeveel je wilt toevoegen",
    storage_addons_description:
      "Voeg versleutelde opslag toe aan je account voor meer ruimte.",
    per_month_short: "/mnd",
    add_storage: "Opslag toevoegen",
    popular: "Populair",
    best_value: "Beste waarde",
    storage_purchase_coming_soon: "Opslag-add-ons komen binnenkort.",
    purchase_addon: "Add-on kopen",
    addon_purchased: "Opslag-add-on gekocht.",
    cancel_addon: "Annuleren",
    addon_cancelled: "Opslag-add-on geannuleerd.",
    active_addons: "Je actieve add-ons",
    no_active_addons: "Geen actieve opslag-add-ons.",
    confirm_cancel_addon: "Opslag-add-on annuleren",
    confirm_cancel_addon_description:
      "Deze opslag-add-on annuleren? Je extra opslag blijft beschikbaar tot het einde van de huidige factureringsperiode.",
    addon_purchase_failed:
      "De aankoop van de uitbreiding kon niet worden gestart. Probeer het opnieuw. Je facturering is ongewijzigd.",
    addon_cancel_failed:
      "Je opslaguitbreiding kon niet worden opgezegd. Probeer het opnieuw. Je uitbreiding is nog actief.",
    addon_purchase_success: "Doorsturen naar afrekenen...",
    addon_checkout_opened: "Voltooi je aankoop in het nieuwe tabblad.",
    plan_recommended: "Aanbevolen",
    plan_top_tier_title: "Je hebt het hoogste abonnement",
    plan_top_tier_note:
      "{{plan}} bevat de meeste opslag van alle abonnementen. Als je meer ruimte nodig hebt, kun je extra opslag toevoegen.",
    plan_add_storage_link: "Meer opslag toevoegen",
    plan_current_title: "Je hebt {{plan}}",
    plan_current_note:
      "Je hebt {{percent}}% van je opslag gebruikt, dus je hebt nog ruimte over.",
    plan_storage_tight_note:
      "Je hebt {{percent}}% van je opslag gebruikt. {{plan}} geeft je meer ruimte.",
    per_year_short: "/jr",
    save_yearly: "Bespaar {{amount}}",
    plan_most_popular: "Meest gekozen",
    plan_billed_monthly: "Maandelijks gefactureerd",
    billing_monthly: "Maandelijks",
    billing_yearly: "Jaarlijks",
    subscribe: "Abonneren",
    free_plan_includes: "3 aliassen, 1 eigen domein",
    upgrade_for_more: "Upgrade voor meer opslag, aliassen en functies",
    free_upgrade_title: "Doe meer met {{plan}}",
    free_upgrade_price_note: "Abonnementen beginnen bij {{price}} per maand.",
    upgrade_for_more_short: "Upgrade voor meer",
    plans_coming_soon: "Abonnementen komen binnenkort.",
    free_plan_description:
      "Betaalde abonnementen bieden meer opslag, meer aliassen en eigen domeinen.",
    free_plan_banner_title: "Je gebruikt het gratis abonnement",
    plan_f_storage: "{{value}} versleutelde opslag",
    plan_f_attachments: "Bijlagen tot {{value}}",
    plan_f_aliases: "{{value}} e-mailaliassen",
    plan_f_domains: "{{value}} eigen domeinen",
    plan_f_send_limit: "{{value}} dagelijkse e-mails",
    plan_f_templates: "{{value}} e-mailsjablonen",
    plan_f_read_receipts: "Leesbevestigingen",
    plan_tip_attachments:
      "De totale grootte van alle bijlagen in één bericht. Eén bestand mag maximaal 50 MB zijn.",
    plan_tip_signed_in_accounts:
      "Hoeveel Aster-accounts je tegelijk aangemeld kunt houden op hetzelfde apparaat. Elk account houdt zijn eigen abonnement en bij het wisselen vraagt Aster om het wachtwoord van dat account.",
    plan_tip_send_limit:
      "Telt adressen buiten Aster en wordt elke dag om 00:00 UTC opnieuw ingesteld. Nieuwe accounts beginnen lager en bereiken de volledige limiet in de eerste week.",
    plan_tip_ghost_aliases:
      "Verstuur e-mail vanaf een willekeurig adres, zodat ontvangers het nooit naar je echte identiteit kunnen herleiden.",
    plan_tip_smart_folders:
      "Orden e-mail automatisch in mappen op basis van regels die je zelf instelt.",
    plan_tip_folder_lock:
      "Vergrendel gevoelige mappen achter een apart wachtwoord voor extra beveiliging.",
    plan_tip_sender_pinning:
      "Koppel een alias aan specifieke afzenders: alleen zij kunnen je via dat adres bereiken.",
    plan_tip_alias_rules:
      "Blokkeer e-mail of verplaats die naar de prullenmand per alias, op basis van afzender of onderwerp.",
    plan_tip_reverse_alias:
      "Beantwoord elke e-mail zonder je echte adres te tonen.",
    plan_tip_alias_directory:
      "E-mail die naar vanalles.sleutel@{{domain}} wordt gestuurd, maakt automatisch een nieuwe alias aan.",
    plan_tip_instant_alias_delete:
      "Verwijder aliassen en laat ghost-aliassen meteen verlopen. Met Supernova vervalt de wachttijd van 30 dagen.",
    plan_tip_zero_knowledge:
      "Wij kunnen je opgeslagen e-mail niet lezen, zelfs niet onder dwang. Je sleutels worden met je wachtwoord versleuteld voordat ze worden opgeslagen, dus wij zien ze nooit onversleuteld.",
    plan_tip_tracker_protection:
      "Onzichtbare trackingpixels worden verwijderd voordat e-mail je postvak bereikt.",
    plan_tip_key_rotation:
      "Vernieuw je encryptiesleutels automatisch met vaste tussenpozen voor extra beveiliging.",
    plan_tip_imap_smtp:
      "Verbind Apple Mail, Thunderbird, Outlook of elke IMAP-client. Werkt via de Aster Bridge-app op je apparaat.",
    plan_tip_external_accounts:
      "Koppel en synchroniseer e-mail van externe providers zoals Gmail of Outlook rechtstreeks in Aster via IMAP of POP3.",
    plan_tip_carddav:
      "Synchroniseer je contacten met Contacten op macOS en iOS, DAVx5 op Android of elke CardDAV-client. Werkt via de Aster Bridge-app op je apparaat.",
    plan_tip_alias_avatars:
      "Stel een eigen profielfoto in voor elke alias en elk adres op je eigen domein.",
    plan_f_custom_themes: "Aangepaste thema's",
    plan_f_smart_folders: "Slimme mappen",
    plan_f_imap_smtp: "IMAP- en SMTP-toegang",
    plan_f_imap_smtp_bridge:
      "Toegang via je mailclient (IMAP en SMTP) met Aster Bridge",
    plan_f_bridge_hint:
      "Werkt via de Aster Bridge-companionapp op je apparaat.",
    plan_f_external_accounts: "Externe accounts (IMAP & POP3)",
    plan_f_caldav: "Agendasynchronisatie tussen je apparaten",
    plan_f_encrypted_exports: "Versleutelde exports",
    plan_f_hardware_keys: "Hardware-beveiligingssleutels",
    plan_f_api_access: "API-toegang",
    plan_f_support_email: "E-mailondersteuning",
    plan_f_support_priority: "Prioriteitsondersteuning",
    plan_f_support_dedicated: "Persoonlijke live ondersteuning",
    plan_f_ghost_aliases: "{{value}} ghost-aliassen/maand",
    plan_f_signatures: "{{value}} HTML-handtekeningen",
    plan_f_unlimited_folders: "Onbeperkte mappen en labels",
    plan_f_unlimited_filters: "Onbeperkte aangepaste filters",
    plan_f_vacation_reply: "Automatisch vakantieantwoord",
    plan_f_catch_all: "Catch-all e-mailadres",
    plan_f_auto_forwarding: "Automatisch doorsturen",
    plan_f_subscription_manager: "Abonnementenbeheer",
    plan_f_carddav_import: "CardDAV-contacten importeren",
    plan_f_contact_merge: "Contacten samenvoegen",
    plan_f_encrypted_export: "Versleutelde export",
    plan_f_password_folders: "Met wachtwoord beveiligde mappen",
    plan_f_custom_key_rotation: "Aangepaste sleutelrotatie-intervallen",
    plan_f_multi_accounts: "{{value}} meerdere accounts",
    feature_linked_accounts: "Gekoppelde accounts",
    plan_f_receipt_tracking: "Bon- en verzendtracking",
    plan_f_early_access: "Vroege toegang tot nieuwe functies",
    plan_f_unlimited_contacts: "Onbeperkte contacten",
    plan_f_unlimited_snoozed: "Onbeperkte uitgestelde e-mails",
    plan_f_unlimited_scheduled: "Onbeperkte geplande e-mails",
    plan_f_auto_delete_spam: "Automatisch spam en prullenbak verwijderen",
    plan_f_quiet_hours: "Stille uren",
    storage_approaching_title: "Opslag raakt vol.",
    storage_approaching_description:
      "Je hebt meer dan 75% van je opslag gebruikt. Verwijder wat oude e-mails of upgrade je abonnement om te voorkomen dat je ruimte opraakt.",
    storage_warning_title: "Je hebt nog weinig opslag.",
    storage_warning_description:
      "Je hebt meer dan 90% van je opslag gebruikt. Verwijder wat e-mails of upgrade je abonnement om e-mail te blijven ontvangen.",
    storage_overview_description:
      "Bekijk wat je ruimte gebruikt en ruim op wat je niet nodig hebt.",
    storage_promo_title: "Bespaar op extra opslag",
    storage_promo_body:
      "Krijg {{percent}}% korting op je eerste {{months}} maanden extra opslag.",
    storage_promo_body_singular:
      "Krijg {{percent}}% korting op je eerste maand extra opslag.",
    storage_promo_note:
      "De korting geldt alleen voor je eerste opslaguitbreiding.",
    storage_select_option_first:
      "Selecteer eerst een optie om meer opslag te kopen.",
    storage_promo_cta: "Add-ons bekijken",
    storage_used_of_total: "{{used}} van {{total}} gebruikt",
    storage_hero_title: "Aster-opslag",
    inbox_footer_legal: "Juridisch",
    inbox_footer_terms: "Voorwaarden",
    inbox_footer_privacy: "Privacy",
    inbox_footer_other_device_activity:
      "Laatste activiteit op een ander apparaat: {{time}}",
    inbox_footer_only_this_device: "Alleen dit apparaat is ingelogd",
    storage_nudge_almost_title: "Opslag is bijna vol",
    storage_nudge_critical_title: "Je opslag is bijna op",
    storage_nudge_full_title: "Je opslag is vol",
    storage_nudge_offer: "Krijg {{size}} extra voor {{price}} per maand",
    storage_nudge_offer_generic: "Upgrade je abonnement voor meer opslag",
    storage_nudge_body:
      "Als je opslag vol is, kun je geen e-mail meer versturen of importeren.",
    storage_nudge_full_body:
      "Je kunt geen e-mail versturen of importeren tot je ruimte vrijmaakt. Je bestaande e-mail is veilig.",
    storage_nudge_free_up: "Ruimte vrijmaken",
    storage_nudge_get_storage: "Opslag kopen",
    storage_free_space: "{{size}} vrij, {{percent}} van je opslag gebruikt",
    storage_breakdown_title: "Wat je opslag gebruikt",
    storage_breakdown_empty: "Je opslag is nog leeg.",
    storage_col_category: "Categorie",
    storage_col_items: "Items",
    storage_items_count: "{{count}} items",
    storage_items_count_one: "{{count}} item",
    storage_col_size: "Grootte",
    storage_col_share: "Aandeel",
    storage_capacity_title: "Capaciteit",
    storage_included_with_plan: "Inbegrepen bij je abonnement",
    storage_from_addons: "Van add-ons",
    storage_family_allocation: "Jouw gezinstoewijzing",
    storage_member_allocation_title: "Opslagverdeling van het gezin",
    storage_manage_family: "Gezin beheren",
    storage_unassigned: "{{size}} niet toegewezen",
    storage_family_plan_shared: "Je abonnement bevat {{size}}, gedeeld met je hele gezin.",
    storage_total_capacity: "Totale capaciteit",
    storage_available: "Beschikbaar",
    storage_folders_title: "Grootste mappen",
    storage_folders_desc:
      "De grootte van elk blok geeft aan hoeveel ruimte de map gebruikt. Selecteer een blok om de details te bekijken.",
    storage_folders_empty: "Er is nog geen map die opslag gebruikt.",
    storage_folder_share: "{{percent}} van de gebruikte opslag",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "Gemiddeld {{size}} per e-mail",
    storage_other_folders: "Andere mappen",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Kan worden geleegd",
    storage_insight_reclaimable_hint: "Prullenbak en spam",
    storage_insight_largest: "Grootste categorie",
    storage_insight_average: "Gemiddelde itemgrootte",
    storage_insight_items: "Totaal aantal items",
    storage_status_healthy: "Ruimte genoeg",
    storage_status_filling: "Raakt vol",
    storage_status_critical: "Bijna vol",
    storage_status_full: "Opslag vol",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Elk vierkantje is 1% van je opslag.",
    storage_cleanup_done: "Opslag vrijgemaakt",
    storage_cleanup_failed: "Kan geen ruimte vrijmaken. Probeer het opnieuw.",
    storage_cleanup_confirm:
      "Hiermee verwijder je {{count}} items definitief en maak je {{size}} vrij. Je kunt dit niet ongedaan maken.",
    storage_locked_title: "Je opslag is vol.",
    storage_locked_description:
      "Nieuwe e-mail is gepauzeerd tot je ruimte vrijmaakt. Verwijder wat e-mails of upgrade je abonnement om weer e-mail te ontvangen. Je bestaande e-mail is veilig.",
    storage_locked_bounce_warning:
      "Inkomende e-mail wordt over {{days}} dagen geweigerd, tenzij je ruimte vrijmaakt. Verwijder wat e-mails of upgrade je abonnement om e-mail te blijven ontvangen.",
    storage_full:
      "Je opslag is vol. Upgrade je abonnement of verwijder wat e-mails om ruimte te maken.",
    plan_limit_reached:
      "Je hebt de limiet van je huidige abonnement bereikt. Upgrade je abonnement of verwijder enkele items om ruimte te maken.",
    upgrade_to_unlock: "Upgrade voor meer",
    usage_overview: "Gebruiksoverzicht",
    usage_overview_description:
      "Volg je huidige gebruik van abonnementsfuncties.",
    usage_aliases: "E-mailaliassen",
    usage_domains: "Eigen domeinen",
    usage_templates: "E-mailsjablonen",
    usage_signatures: "Handtekeningen",
    usage_ghost_aliases: "Ghost-aliassen deze maand",
    usage_storage: "Opslag",
    usage_linked_accounts: "Aangemelde accounts",
    upgrade_linked_accounts_note:
      "Je accounts worden niet beïnvloed. Deze limiet is het aantal accounts dat dit apparaat tegelijk aangemeld houdt.",
    upgrade_linked_accounts_link: "Lees hoe meerdere accounts werken",
    usage_of: "{{current}} van {{limit}}",
    usage_unlimited: "Onbeperkt",
    usage_at_limit: "Limiet bereikt",
    usage_loading: "Gebruiksgegevens laden...",
    promo_code: "Promotiecode",
    promo_code_placeholder: "Voer promotiecode in",
    apply_promo: "Toepassen",
    promo_applied: "Promotiecode toegepast",
    promo_invalid:
      "Deze promotiecode is niet geldig. Controleer de code en probeer het opnieuw.",
    promo_expired: "Deze promocode is niet meer actief.",
    promo_already_used: "Je hebt deze promocode al op je account gebruikt.",
    promo_discount_percent: "{{value}}% korting",
    promo_discount_fixed: "${{value}} korting",
    promo_validating: "Valideren...",
    promo_applying: "Toepassen...",
    promo_apply: "Toepassen",
    checkout_title: "Voltooi je aankoop",
    checkout_term_title: "Abonnementsduur",
    checkout_term_save: "Bespaar {{amount}}",
    checkout_term_per_month: "{{amount}}/maand",
    checkout_term_crypto_only: "Alleen crypto",
    billing_onion_card_notice:
      "Om met een kaart te betalen, meld je aan op app.astermail.org. Op dit adres betaal je met crypto.",
    checkout_card_term_unavailable:
      "De looptijd van 2 jaar is beschikbaar als je met crypto betaalt.",
    checkout_term_total: "{{amount}} totaal",
    checkout_method_description: "Kies hoe je wilt betalen.",
    checkout_method_card_note: "Wordt automatisch verlengd totdat je opzegt.",
    checkout_method_crypto_note:
      "Betaal eenmalig voor de gekozen periode. Er wordt niets automatisch verlengd.",
    checkout_method_title: "Betaalmethode",
    checkout_description: "Voer je betaalgegevens in om je te abonneren.",
    autorenew_notice:
      "Je abonnement wordt automatisch verlengd voor {amount} totdat je het opzegt. Zeg op in Instellingen vóór de verlengingsdatum om de volgende afschrijving te voorkomen.",
    autorenew_notice_short:
      "Je abonnement wordt automatisch verlengd als je met een kaart betaalt. Zeg op in Instellingen vóór de verlengingsdatum om de volgende afschrijving te voorkomen.",
    payment_complete: "Betaling voltooid",
    payment_success: "Betaling geslaagd",
    payment_failed:
      "Je betaalmethode kon niet worden belast. Probeer het opnieuw of werk je betaalmethode bij in Instellingen > Facturering.",
    payment_activation_pending:
      "Je betaling is gelukt, maar je abonnement is nog niet actief. Ververs de pagina over een moment. Blijft het inactief, neem dan contact op met de klantenservice.",
    payment_details: "Betaalgegevens",
    processing_payment: "Betaling verwerken...",
    subscribe_now: "Nu abonneren",
    stripe_secure_notice:
      "Beveiligd door Stripe. Je betaalgegevens zijn versleuteld.",
    preparing_checkout: "Afrekenen voorbereiden...",
    stripe_not_configured: "Betaalsysteem is niet geconfigureerd.",
    try_again: "Opnieuw proberen",
    view_all_features: "Alle functies bekijken",
    plan_everything_in: "Alles uit {{plan}}, plus",
    compare_features_show: "Functies per abonnement vergelijken",
    compare_features_hide: "Vergelijking verbergen",
    plan_compare_included: "Inbegrepen",
    plan_compare_not_included: "Niet inbegrepen",
    compare_plans: "Alle abonnementen vergelijken",
    feature: "Functie",
    manage_payment_methods: "Betaalmethoden beheren",
    payment_methods_title: "Betaalmethoden",
    payment_methods_description: "Beheer je opgeslagen betaalmethoden",
    add_payment_method: "Betaalmethode toevoegen",
    default_card: "Standaard",
    card_expires: "Verloopt",
    adding_card: "Toevoegen...",
    card_added: "Betaalmethode toegevoegd",
    payment_retry_succeeded:
      "Je betaling is gelukt. Je abonnement blijft actief.",
    payment_retry_failed:
      "Je bank heeft de kaart geweigerd. Probeer een andere betaalmethode.",
    card_removed: "Betaalmethode verwijderd",
    default_updated: "Standaard betaalmethode bijgewerkt",
    payment_settled:
      "Standaard betaalmethode bijgewerkt. Je openstaande bedrag is betaald.",
    payment_still_due:
      "Je kaart is opgeslagen, maar je openstaande bedrag is niet betaald. Probeer een andere kaart om je abonnement te behouden.",
    no_payment_methods: "Geen betaalmethoden opgeslagen",
    save_card: "Kaart opslaan",
    cancel_reason_title: "Voordat je gaat",
    cancel_reason_description:
      "Waarom heb je besloten op te zeggen? Dit is optioneel en helpt ons verbeteren.",
    cancel_reason_too_expensive: "Te duur",
    cancel_reason_not_using: "Ik gebruik het te weinig",
    cancel_reason_missing_feature: "Een functie die ik nodig heb ontbreekt",
    cancel_reason_switched_provider: "Overgestapt naar een andere aanbieder",
    cancel_reason_bugs: "Te veel bugs of problemen",
    cancel_reason_privacy_trust: "Zorgen over privacy of vertrouwen",
    cancel_reason_just_testing: "Ik was het alleen aan het uitproberen",
    cancel_reason_other: "Een andere reden",
    cancel_reason_delivery_problems: "Problemen met de bezorging van e-mail",
    cancel_reason_payment_issue: "Problemen met betaling of facturering",
    cancel_reason_no_auto_renew: "Ik wil geen automatische verlenging",
    cancel_reason_duplicate_account: "Ik heb een ander Aster-account",
    cancel_reason_placeholder_delivery_problems:
      "Welke berichten werden niet verzonden of kwamen niet aan?",
    cancel_reason_placeholder_payment_issue: "Wat ging er mis met de betaling?",
    cancel_reason_placeholder_no_auto_renew: "Hoe zou je liever betalen?",
    cancel_reason_placeholder_duplicate_account:
      "Waarom houd je het andere account?",
    cancel_reason_text_placeholder: "Wil je iets toevoegen? (optioneel)",
    cancel_reason_placeholder_too_expensive:
      "Welke prijs had je redelijk gevonden?",
    cancel_reason_placeholder_not_using:
      "Wat had het onderdeel van je routine gemaakt?",
    cancel_reason_placeholder_missing_feature: "Welke functie heb je nodig?",
    cancel_reason_placeholder_switched_provider:
      "Naar welke dienst ben je overgestapt, en wat gaf de doorslag?",
    cancel_reason_placeholder_bugs: "Welk probleem stoorde je het meest?",
    cancel_reason_placeholder_privacy_trust: "Waardoor ontstond die zorg?",
    cancel_reason_placeholder_just_testing: "Wat wilde je uitzoeken?",
    cancel_reason_placeholder_other: "Waarom heb je besloten op te zeggen?",
    cancel_not_cancellable:
      "Dit abonnement kun je niet in de app opzeggen. Neem contact op met de klantenservice.",
    cancel_failed:
      "Je abonnement is niet opgezegd. Je facturering is ongewijzigd, dus je kunt het opnieuw proberen.",
    cancel_reason_continue: "Doorgaan",
    cancel_impact_title: "Wat er verandert als je opzegt",
    cancel_impact_description:
      "Je abonnement blijft actief tot {{date}}. Daarna:",
    cancel_impact_description_nodate:
      "Aan het einde van je huidige factuurperiode:",
    cancel_impact_loading:
      "Bezig met controleren wat er verandert voor je account...",
    cancel_impact_unavailable:
      "De details konden niet worden geladen. Je kunt toch opzeggen.",
    cancel_impact_storage: "Opslag daalt van {{current}} naar {{after}}.",
    cancel_impact_storage_over:
      "Je gebruikt {{used}}, dat is boven die limiet. Zolang je erboven zit wordt inkomende mail geweigerd, en na 7 dagen definitief.",
    cancel_impact_aliases:
      "{{count}} aliassen ontvangen {{days}} dagen later geen mail meer.",
    cancel_impact_aliases_one:
      "{{count}} alias ontvangt {{days}} dagen later geen mail meer.",
    cancel_impact_domains: "{{count}} eigen domeinen worden opgeschort.",
    cancel_impact_domains_one: "{{count}} eigen domein wordt opgeschort.",
    cancel_impact_catch_all: "Catch-all-adressering wordt uitgeschakeld.",
    cancel_impact_templates: "{{count}} e-mailsjablonen worden uitgeschakeld.",
    cancel_impact_templates_one:
      "{{count}} e-mailsjabloon wordt uitgeschakeld.",
    cancel_impact_signatures: "{{count}} handtekeningen worden uitgeschakeld.",
    cancel_impact_signatures_one: "{{count}} handtekening wordt uitgeschakeld.",
    cancel_impact_family:
      "{{count}} gezinsleden gaan naar een respijtperiode van {{days}} dagen.",
    cancel_impact_family_one:
      "{{count}} gezinslid gaat naar een respijtperiode van {{days}} dagen.",
    cancel_impact_family_addresses:
      "{{count}} gereserveerde gezinsadressen komen vrij.",
    cancel_impact_family_addresses_one:
      "{{count}} gereserveerd gezinsadres komt vrij.",
    cancel_impact_features: "{{count}} betaalde functies worden uitgeschakeld.",
    cancel_impact_features_one:
      "{{count}} betaalde functie wordt uitgeschakeld.",
    cancel_impact_reactivate_hint:
      "Er wordt niets verwijderd. Opnieuw abonneren herstelt wat is uitgeschakeld, binnen de limieten van je nieuwe abonnement.",
    cancel_impact_continue: "Doorgaan met opzeggen",
    cancel_offer_yearly_title: "Liever jaarlijks betalen",
    cancel_offer_yearly_description:
      "Je kunt je abonnement houden en minder betalen met jaarlijkse facturering.",
    cancel_offer_both_title: "Manieren om minder te betalen",
    cancel_offer_both_description:
      "Je kunt je huidige abonnement jaarlijks betalen, of overstappen naar een goedkoper abonnement en je account houden.",
    cancel_offer_yearly_body:
      "Houd {{plan}} voor {{price}} per maand, jaarlijks gefactureerd. Je bespaart {{amount}} per jaar ten opzichte van maandelijkse facturering.",
    cancel_offer_yearly_heading: "{{plan}}, jaarlijks gefactureerd",
    cancel_offer_per_month: "per maand",
    cancel_offer_yearly_billed:
      "Eén keer per jaar {{total}}. Je bespaart {{amount}} ten opzichte van maandelijks betalen.",
    cancel_offer_downgrade_detail:
      "Je e-mail, aliassen en instellingen blijven waar ze zijn.",
    cancel_offer_save_badge: "Bespaar {{amount}}",
    cancel_offer_title: "Liever een kleiner abonnement",
    cancel_offer_description:
      "Je kunt overstappen naar een goedkoper abonnement en je account houden.",
    cancel_offer_body:
      "{{plan}} kost {{price}} per maand. Je e-mail, aliassen en instellingen blijven staan.",
    cancel_offer_switch: "Overstappen naar {{plan}}",
    cancel_offer_hint:
      "Alles boven de limieten van het kleinere abonnement wordt uitgeschakeld, net als bij opzeggen.",
    cancel_offer_continue: "Doorgaan met opzeggen",
    cancel_now: "Abonnement opzeggen",
    cancel_see_options: "Opties bekijken om mijn abonnement te houden",
    public_cancel_title: "Je abonnement opzeggen",
    public_cancel_description:
      "Voer het adres van het account in om een abonnement zonder inloggen op te zeggen. Je krijgt een e-mail met een bevestigingslink.",
    public_cancel_address_label: "Aster Mail-adres",
    public_cancel_submit: "Opzeglink versturen",
    public_cancel_done_title: "Bekijk je inbox",
    public_cancel_done_body:
      "Als dit adres een abonnement heeft dat je hier kunt opzeggen, gaat er een bevestigingslink naar de inbox en het herstel-e-mailadres. Open de link binnen 24 uur om het opzeggen af te ronden.",
    public_cancel_store_note:
      "Als je via Google Play of de App Store bent geabonneerd, zeg je op in de abonnementsinstellingen van die winkel.",
    public_cancel_invalid: "Voer een geldig adres in.",
    public_cancel_error: "Je verzoek is niet verstuurd. Probeer het opnieuw.",
    public_cancel_rate_limited: "Te veel verzoeken. Probeer het later opnieuw.",
    public_cancel_sign_in: "Inloggen",
    public_cancel_reason_label: "Reden voor opzeggen (optioneel)",
    public_cancel_confirm_title: "Bevestig je opzegging",
    public_cancel_ends_on: "Je {{plan}}-abonnement eindigt op {{date}}.",
    public_cancel_ends_period:
      "Je {{plan}}-abonnement eindigt aan het einde van de huidige factuurperiode.",
    public_cancel_confirm_note:
      "Tot die tijd houd je alle functies en wordt er niets meer afgeschreven.",
    public_cancel_confirm_button: "Abonnement opzeggen",
    public_cancel_keep: "Abonnement houden",
    public_cancel_alternatives:
      "Log in en open Facturering om je abonnement te pauzeren of naar een lagere prijs over te stappen.",
    public_cancel_confirmed_title: "Je abonnement is opgezegd",
    public_cancel_confirmed_note:
      "Er is een bevestiging onderweg naar je inbox. Log in, open Facturering en klik op Heractiveren als je het abonnement toch wilt houden.",
    public_cancel_already_title: "Dit abonnement is al opgezegd",
    public_cancel_link_invalid_title: "Deze link werkt niet meer",
    public_cancel_link_invalid_body:
      "Opzeglinks werken één keer en verlopen na 24 uur. Voer je adres opnieuw in voor een nieuwe link.",
    public_cancel_request_again: "Nieuwe link aanvragen",
    pause_offer_title: "Pauzeer je abonnement in plaats daarvan",
    pause_offer_description:
      "Neem tot 3 maanden pauze zonder iets kwijt te raken.",
    pause_offer_body:
      "Je houdt {{plan}} tot {{date}}. Tijdens de pauze betaal je niets, gebruikt je account de limieten van het gratis abonnement en blijven je adressen e-mail ontvangen. Er wordt niets verwijderd.",
    pause_offer_length_label: "Duur van de pauze",
    pause_length_1: "1 maand",
    pause_length_2: "2 maanden",
    pause_length_3: "3 maanden",
    pause_offer_resume_on:
      "De facturering wordt op {{date}} automatisch hervat.",
    pause_offer_action: "Pauzeren in plaats daarvan",
    pause_offer_scheduled_toast:
      "Je pauze is gepland. De facturering wordt op {{date}} hervat.",
    pause_offer_failed:
      "Je abonnement kon niet worden gepauzeerd. Probeer het opnieuw.",
    save_offer_title: "Een lagere prijs",
    save_offer_description:
      "U kunt uw abonnement houden en een tijdje minder betalen.",
    save_offer_body:
      "Houd {{plan}} met {{percent}}% korting op de volgende {{count}} maandbetalingen. Uw e-mail, adressen en instellingen blijven zoals ze zijn.",
    save_offer_body_one:
      "Houd {{plan}} met {{percent}}% korting op uw volgende maandbetaling. Uw e-mail, adressen en instellingen blijven zoals ze zijn.",
    save_offer_action: "Abonnement houden met {{percent}}% korting",
    save_offer_hint:
      "Na afloop van de korting wordt uw abonnement verlengd tegen de normale prijs. Deze aanbieding geldt één keer per account.",
    save_offer_applied_toast:
      "Uw korting is actief. U betaalt {{percent}}% minder voor de volgende {{count}} maandbetalingen.",
    save_offer_applied_toast_one:
      "Uw korting is actief. U betaalt {{percent}}% minder voor uw volgende maandbetaling.",
    save_offer_failed:
      "De korting kon niet worden toegepast. Probeer het opnieuw.",
    pause_cancel_note:
      "Je abonnement is gepauzeerd, dus opzeggen gaat direct in en de facturering wordt niet hervat.",
    pause_scheduled_title: "Pauze gepland",
    pause_scheduled_body:
      "Je abonnement wordt op {{start}} gepauzeerd en de facturering wordt op {{end}} hervat. Tot die tijd verandert er niets.",
    pause_active_title: "Gepauzeerd tot {{date}}",
    pause_active_body:
      "Tijdens de pauze betaal je niets en gebruikt je account de limieten van het gratis abonnement. Je e-mail, adressen en instellingen blijven zoals ze zijn.",
    pause_resume_action: "Hervatten",
    pause_cancel_scheduled_action: "Pauze annuleren",
    pause_resumed_toast: "Je abonnement is weer actief.",
    pause_schedule_cleared_toast:
      "Je pauze is geannuleerd en je abonnement wordt zoals gewoonlijk verlengd.",
    pause_resume_failed:
      "Je abonnement kon niet worden hervat. Probeer het opnieuw.",
    cancel_final_title: "Opzegging bevestigen",
    cancel_final_description:
      "Je {{plan}}-abonnement wordt opgezegd en eindigt op {{date}}. Tot dan houd je volledige toegang.",
    cancel_final_description_nodate:
      "Je {{plan}}-abonnement wordt opgezegd aan het einde van de huidige factuurperiode. Tot dan houd je volledige toegang.",
    cancel_final_confirm: "Mijn abonnement opzeggen",
    cancel_confirm_title: "Abonnement opzeggen",
    cancel_confirm_description:
      "Je abonnement opzeggen? Je abonnement blijft actief tot het einde van de huidige factureringsperiode.",
    cancel_enter_password:
      "Voer je wachtwoord in om de opzegging te bevestigen:",
    cancel_password_placeholder: "Voer je wachtwoord in",
    cancel_confirm_button: "Abonnement opzeggen",
    cancel_password_required: "Je wachtwoord bevestigt dat je wilt opzeggen.",
    cancel_password_error:
      "Je abonnement kon niet worden opgezegd. Controleer je wachtwoord en probeer het opnieuw. Je abonnement en facturering zijn ongewijzigd.",
    credits: "Tegoed",
    credits_description:
      "Verdien tegoed via verwijzingen, promotiecodes en cadeaubonnen. Tegoed kan worden toegepast op verlengingen van je abonnement.",
    credit_balance: "Tegoedbalans",
    use_credits_for_renewals: "Tegoed gebruiken voor verlengingen",
    use_credits_for_renewals_description:
      "Pas automatisch je tegoedbalans toe op abonnements- en add-onverlengingen. Als je balans het volledige bedrag niet dekt, wordt het restant in rekening gebracht op je betaalmethode.",
    credits_toggle_updated: "Tegoedinstellingen bijgewerkt",
    credits_toggle_failed:
      "Deze instelling kon niet worden opgeslagen. Probeer het opnieuw. De vorige waarde is nog actief.",
    credits_earn_first: "Verdien tegoed om dit in te schakelen",
    recent_transactions: "Recente transacties",
    view_all_transactions: "Alles bekijken",
    no_credits_yet:
      "Nog geen tegoed. Verdien tegoed via verwijzingen of cadeaubonnen.",
    credit_type_referral_reward: "Verwijzing",
    credit_type_referral_commission: "Commissie",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promotie",
    credit_type_renewal_deduction: "Verlenging",
    credit_type_reversal: "Terugboeking",
    credit_type_purchase: "Aankoop",
    top_up_credits: "Opwaarderen",
    checkout_abandon_confirm: "Betaling annuleren",
    checkout_abandon_keep: "Doorgaan met betalen",
    checkout_abandon_message:
      "Je factuur wordt geannuleerd en er wordt niets afgeschreven. Je kunt op elk moment opnieuw beginnen.",
    checkout_abandon_title: "Deze betaling annuleren?",
    checkout_add_promo: "Een kortingscode toevoegen",
    checkout_amount_due: "Te betalen bedrag",
    checkout_offer_switch_term: "Kies {{term}} voor {{percent}}% korting",
    checkout_offer_switch_crypto: "Betaal met crypto voor {{percent}}% korting",
    checkout_offer_switch_card: "Betaal met kaart voor {{percent}}% korting",
    checkout_offer_renewal:
      "{{offer_price}} per maand gedurende {{months}} maanden, daarna {{price}} per maand",
    checkout_card_details: "Kaartgegevens",
    checkout_full_features_title: "Functies van {{plan}}",
    checkout_leave_warning:
      "Er loopt een betaling. Als je nu weggaat, wordt die niet voltooid.",
    checkout_pay_amount: "{{amount}} betalen",
    checkout_review_title: "Controleren en betalen",
    checkout_what_you_get: "Wat je krijgt",
    credits_method_card_note:
      "Het tegoed wordt toegevoegd zodra de betaling is goedgekeurd.",
    credits_method_crypto_note:
      "Betaal eenmalig met crypto. Het tegoed wordt toegevoegd zodra de betaling op de blockchain is bevestigd.",
    offer_modal_action: "Deze aanbieding gebruiken",
    offer_modal_badge: "{{percent}}% korting",
    new_domain_title: "Welkom bij aster.me",
    new_domain_keep_title: "Je adres blijft werken",
    new_domain_move_title: "Stap gratis over naar aster.me",
    new_domain_move_action: "Je adres wijzigen",
    new_domain_cx_title: "aster.cx blijft van jou",
    new_domain_terms_title: "Bijgewerkte servicevoorwaarden",
    new_domain_terms_action: "Voorwaarden lezen",
    new_domain_support_title: "Steun de overstap",
    offer_modal_dismiss: "Niet nu",
    new_domain_intro:
      "aster.me is het nieuwe hoofddomein van Aster Mail. Je kunt inloggen op mail.aster.me of app.astermail.org en ziet dezelfde mailbox.",
    new_domain_keep_body:
      "Er verandert niets voor {{address}}. Je kunt er e-mail mee blijven versturen en ontvangen, en je hoeft je contacten niet in te lichten of je accounts bij te werken.",
    new_domain_move_body:
      "Je naam is voor je gereserveerd. Je kunt je primaire adres bij elk abonnement één keer wijzigen in {{address}} en je oude adres houden.",
    new_domain_move_body_any:
      "Je kunt je primaire adres bij elk abonnement één keer wijzigen in een beschikbare naam op aster.me en je oude adres houden.",
    new_domain_cx_body:
      "Je account kan aster.cx volledig blijven gebruiken. Nieuwe accounts hebben voor aster.cx-aliassen een betaald abonnement nodig.",
    new_domain_terms_body:
      "We werken onze servicevoorwaarden bij, samen met onze nieuwe website. De bijgewerkte voorwaarden gelden voor alle producten en domeinen van Aster, inclusief aster.me.",
    new_domain_support_body:
      "Aster heeft {{amount}} in dit domein geïnvesteerd. Als je Aster wilt steunen, kies dan een betaald abonnement.",
    new_domain_support_paid:
      "Aster heeft {{amount}} in dit domein geïnvesteerd. Je betaalde abonnement steunt dit werk. Bedankt.",
    offer_modal_fine_print:
      "Code {{code}} wordt bij het afrekenen toegepast. Eén keer per account.",
    offer_modal_first_year_note:
      "Jaarlijks gefactureerd. Je betaalt {{first}} voor het eerste jaar. Na afloop van de korting wordt je abonnement verlengd voor {{price}} per jaar tot je opzegt.",
    offer_modal_price_note: "De korting wordt bij het afrekenen toegepast.",
    offer_modal_subtitle: "Stap over naar {{plan}} voor een lagere prijs.",
    offer_modal_title: "Bespaar {{percent}}% op je abonnement",
    offer_upgrade_description:
      "Kies een abonnement om je korting te gebruiken.",
    offer_upgrade_title: "Je aanbieding staat klaar",
    plan_cat_advanced_aliases: "Geavanceerde aliassen",
    plan_cat_contacts: "Contacten",
    plan_cat_general: "Algemeen",
    plan_cat_mail: "E-mail",
    plan_cat_security: "Beveiliging",
    plan_cat_subscriptions: "Abonnementen",
    plan_cat_support: "Ondersteuning",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Bulkacties voor aliassen",
    plan_f_alias_csv: "Aliassen exporteren naar CSV",
    plan_f_alias_import: "Aliassen importeren",
    plan_f_alias_no_cooldown: "Geen wachttijd tussen aliassen",
    plan_f_alias_pin: "Vastgezette aliassen",
    plan_f_alias_transfer: "Aliassen overzetten",
    plan_f_allowlist: "Toegestane afzenders",
    plan_f_biometric: "Ontgrendelen met biometrie",
    plan_f_blocked_senders: "Geblokkeerde afzenders",
    plan_f_contact_import: "Contacten importeren",
    plan_f_contact_sync: "Contacten synchroniseren (CardDAV)",
    plan_f_contacts: "Versleutelde contacten",
    plan_f_cross_platform: "Apps voor web, desktop, Android en iOS",
    plan_f_custom_categories: "Eigen inboxcategorieën",
    plan_f_email_export: "E-mail exporteren",
    plan_f_email_import: "E-mail importeren",
    plan_f_expiration: "Verlopende e-mails",
    plan_f_folder_auto_clean: "Mappen automatisch opschonen",
    plan_f_folders: "Mappen en labels",
    plan_f_sort_folders: "Mappen sorteren van A tot Z",
    plan_f_key_management: "Sleutelbeheer",
    plan_f_link_warnings: "Waarschuwingen bij verdachte links",
    plan_f_one_click_unsub: "Afmelden met één klik",
    plan_f_password_emails: "E-mails met wachtwoordbeveiliging",
    plan_f_pgp: "PGP-versleuteling",
    plan_f_phishing: "Bescherming tegen phishing",
    plan_f_quick_alias_reply: "Snel antwoorden vanaf een alias",
    plan_f_scheduled_send: "Verzenden op een gepland moment",
    plan_f_snooze: "E-mails uitstellen",
    plan_f_sub_categories: "Abonnementscategorieën",
    plan_f_sub_scanner: "Abonnementenscanner",
    plan_f_vanguard_app_lock: "Appvergrendeling",
    plan_f_vanguard_lockdown_mode: "Lockdownmodus",
    plan_f_wkd: "Web Key Directory",
    plan_tip_alias_bulk:
      "Zet veel aliassen tegelijk aan of uit, of verwijder ze.",
    plan_tip_alias_csv:
      "Exporteer elke alias, met de regels en de status ervan, als CSV-bestand.",
    plan_tip_alias_import:
      "Neem je aliassen in één stap over van een andere provider.",
    plan_tip_alias_no_cooldown:
      "Maak aliassen achter elkaar aan, zonder wachttijd ertussen.",
    plan_tip_alias_pin:
      "Houd de aliassen die je het meest gebruikt boven aan de lijst.",
    plan_tip_alias_transfer:
      "Verplaats een alias naar een ander Aster-account van jou.",
    plan_tip_allowlist:
      "Laat bepaalde afzenders door, ook als een filter ze zou tegenhouden.",
    plan_tip_contact_sync:
      "Synchroniseer je contacten met Contacten op macOS en iOS, DAVx5 op Android of een andere CardDAV-client. Hiervoor is de Aster Bridge-app op je apparaat nodig.",
    plan_tip_custom_categories:
      "Maak je eigen inboxtabbladen en bepaal wat er in elk tabblad terechtkomt.",
    plan_tip_email_export:
      "Download je e-mail als een standaardarchief dat je overal kunt openen.",
    plan_tip_email_import:
      "Haal je e-mail via IMAP op bij een andere provider, met de mappen intact.",
    plan_tip_expiration:
      "Stel een datum in waarna een e-mail zichzelf verwijdert uit het beeld van de ontvanger.",
    plan_tip_extra_alias_domains:
      "Maak aliassen op meer Aster-domeinen, niet alleen op astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Maak aliassen op meer Aster-domeinen, niet alleen op aster.me en astermail.org.",
    plan_tip_folder_auto_clean:
      "Verwijder per map alles wat ouder is dan de termijn die je instelt.",
    plan_tip_sub_scanner:
      "Vind elke nieuwsbrief en dienst waarop je je hebt geabonneerd en meld je op één plek af.",
    plan_tip_vanguard_app_lock:
      "Vraag om je toegangscode of biometrie telkens als je Aster opent.",
    plan_tip_vanguard_lockdown_mode:
      "Blokkeer externe inhoud, externe links en nieuwe afzenders totdat je de modus uitzet.",
    plan_tip_wkd:
      "Publiceer je publieke sleutel op je eigen domein, zodat iedereen die kan vinden en je versleuteld kan schrijven.",
    stripe_secure_short: "Beveiligd door Stripe",
    upgrade_external_accounts_note:
      "Upgrade om meer externe accounts te koppelen.",
    usage_external_accounts: "Externe accounts",
    top_up_credits_description:
      "Voeg tegoed toe aan je account. Tegoed wordt automatisch gebruikt voor verlengingen.",
    credit_packages_loading: "Pakketten laden...",
    credit_packages_failed: "Tegoedpakketten konden niet worden geladen.",
    credit_package_bonus: "+{{ bonus }} bonus",
    credit_package_total: "{{ total }} in totaal",
    buy_credits: "Tegoed kopen",
    buy_credits_crypto: "Betalen met crypto",
    buying_credits: "Doorsturen...",
    credit_purchase_error:
      "Afrekenen kon niet worden gestart. Probeer het opnieuw.",
    credit_pay_card: "Kaart",
    credit_pay_crypto: "Cryptovaluta",
    credits_added_to_account: "Het tegoed is aan je account toegevoegd.",
    in_credits: "aan tegoed",
    credit_transactions: "Tegoedtransacties",
    referral_program: "Verwijzingsprogramma",
    referral_program_description:
      "Nodig een vriend uit voor Aster Mail. Jullie krijgen allebei {{ amount }} extra opslag zodra die het account gaat gebruiken.",
    your_referral_link: "Jouw verwijzingslink",
    copy_link: "Link kopiëren",
    link_copied: "Link gekopieerd naar klembord",
    total_referrals: "Totaal verwijzingen",
    pending_referrals: "In behandeling",
    completed_referrals: "Voltooid",
    credits_earned: "Verdiend tegoed",
    referral_not_eligible: "Verwijzingen zijn momenteel niet beschikbaar.",
    referral_not_eligible_description: "Probeer het later opnieuw.",
    referral_loading: "Verwijzingsgegevens laden...",
    referral_history: "Verwijzingsgeschiedenis",
    no_referrals_yet: "Nog geen uitnodigingen. Deel je link om te beginnen.",
    referral_status_pending: "In behandeling",
    referral_status_completed: "Voltooid",
    referral_reward_info:
      "Jij en je vriend krijgen allebei {{ amount }} extra opslag. De opslag komt binnen zodra die het account een paar dagen gebruikt, en blijft op jouw account zolang die Aster Mail blijft gebruiken.",
    referral_commission_info:
      "Je verdient {{ percent }}% van elke betaling die je verwijzingen doen, zolang ze geabonneerd blijven.",
    referral_max_credits: "Maximale verdiensten: {{ value }} per jaar",
    referral_gauge_earned_label: "Verdiend",
    total_earned: "Totaal verdiend",
    affiliate_program: "Affiliateprogramma",
    partner_headline: "Verdien 20 tot 30 procent van elke verkoop",
    partner_description:
      "Als je een reviewsite, blog, kanaal of bureau hebt, kun je commissie in geld aanvragen in plaats van accounttegoed. Je ontvangt die over elke webbetaling van een abonnee die je hebt doorverwezen, zolang het abonnement loopt.",
    partner_apply: "Aanmelden om meer te verdienen",
    partner_contact_higher: "Vraag naar hogere tarieven",
    partner_contact: "Contact opnemen",
    partner_contact_subject: "Affiliateprogramma",
    partner_pending_title: "Je aanmelding wordt beoordeeld",
    partner_pending_description:
      "Je hebt je aangemeld op {{ date }}. We antwoorden per e-mail op het adres in je aanmelding.",
    partner_apply_title: "Aanmelden voor het affiliateprogramma",
    partner_apply_description:
      "Vertel ons over je bedrijf en hoe je Aster wilt presenteren.",
    partner_field_company: "Bedrijf",
    partner_field_website: "Website",
    partner_field_contact_name: "Je naam",
    partner_field_contact_email: "E-mailadres",
    partner_field_site_type: "Wat je beheert",
    partner_field_audience: "Bezoekers of volgers per maand",
    partner_field_commission: "Commissietarief",
    partner_field_plan: "Hoe je Aster wilt promoten",
    partner_company_placeholder: "Voorbeeld Reviews",
    partner_contact_name_placeholder: "Robin de Vries",
    partner_plan_placeholder:
      "Ik neem Aster op in mijn gids voor privé-e-mail en bespreek het in een video.",
    partner_site_type_review_site: "Review- of vergelijkingssite",
    partner_site_type_blog: "Blog of publicatie",
    partner_site_type_video: "Video- of socialmediakanaal",
    partner_site_type_agency: "Bureau of adviesbedrijf",
    partner_site_type_other: "Iets anders",
    partner_audience_under_10k: "Minder dan 10.000",
    partner_audience_10k_100k: "10.000 tot 100.000",
    partner_audience_100k_1m: "100.000 tot 1 miljoen",
    partner_audience_over_1m: "Meer dan 1 miljoen",
    partner_commission_20: "20 procent",
    partner_commission_30: "30 procent",
    partner_commission_higher: "Meer dan 30 procent",
    partner_choose: "Kies een optie",
    partner_higher_rate_hint:
      "Vermeld in je plan welk tarief je wilt en welk publiek je kunt bereiken.",
    device_type_desktop: "Desktop",
    device_type_mobile: "Mobiel",
    device_type_web: "Webbrowser",
    partner_plan_hint:
      "Noem de pagina's, lijsten of video's waarin Aster zou verschijnen.",
    partner_apply_note:
      "We gebruiken deze gegevens alleen om je aanmelding te beoordelen. De commissie is beperkt tot $ 5.000 per kalendermaand en partners moeten overal waar ze Aster promoten vermelden dat ze commissie ontvangen.",
    partner_send: "Aanmelding versturen",
    partner_sent: "Aanmelding verstuurd",
    partner_error_company: "Voer je bedrijfsnaam in.",
    partner_error_website: "Voer een volledig webadres in, zoals example.com.",
    partner_error_contact_name: "Voer je naam in.",
    partner_error_choice: "Kies een optie.",
    partner_error_plan: "Beschrijf je plan in minstens 20 tekens.",
    partner_error_rate_limited:
      "Je hebt de limiet voor aanmeldingen van vandaag bereikt. Probeer het morgen opnieuw.",
    partner_error_send:
      "Je aanmelding is niet verstuurd. Probeer het opnieuw of mail naar hello@aster.me.",
    affiliate_status_title: "Affiliate-partnerstatus",
    affiliate_status_description:
      "Je neemt deel aan het Aster Mail Affiliate Programma en verdient {{ percent }}% commissie op elke betaling van abonnees die je hebt doorverwezen, zolang ze abonnee blijven.",
    affiliate_commission_rate: "Commissiepercentage",
    affiliate_total_earned: "Totaal verdiend",
    affiliate_amount_owed: "Verschuldigd bedrag",
    affiliate_paid_out: "Uitbetaald",
    affiliate_brand_badge: "Merkaffiliate",
    affiliate_your_link_label: "Jouw affiliatelink",
    affiliate_lifetime_cap: "Maandelijkse verdienlimiet: {{ value }}",
    affiliate_cap_resets_in: "Reset over {{ days }} dagen",
    affiliate_info_hint_cap_title: "Maandelijkse verdienlimiet",
    affiliate_info_hint_cap:
      "Affiliate-commissies zijn beperkt tot {{ value }} per kalendermaand. Zodra je de limiet bereikt, wordt er geen commissie meer opgebouwd totdat deze automatisch wordt gereset aan het begin van de volgende maand, over {{ days }} dagen.",
    affiliate_info_hint_paid_out_title: "Uitbetaald",
    affiliate_info_hint_paid_out:
      "Het totale commissiebedrag dat al aan jou is uitbetaald via alle voltooide uitbetalingsverzoeken. Dit cijfer wordt niet elke maand gereset.",
    affiliate_info_hint_owed_title: "Verschuldigd bedrag",
    affiliate_info_hint_owed:
      "Je huidige onbetaalde commissiesaldo. Dit is het bedrag dat je kunt aanvragen als je volgende uitbetaling, en het blijft oplopen totdat je een uitbetaling aanvraagt.",
    affiliate_info_title: "Programmavoorwaarden",
    affiliate_info_step_commission:
      "Commissie wordt berekend tegen een tarief van {{ percent }}% over het door de abonnee betaalde bedrag, vóór toepasselijke belastingen en kosten. Dit is terugkerend: je verdient commissie op elke verlengingsbetaling van een doorverwezen abonnee zolang deze abonnee blijft, niet alleen op de eerste betaling.",
    affiliate_info_step_cap:
      "De totale verdiensten zijn beperkt tot {{ value }} per kalendermaand per merkaffiliate. De limiet wordt automatisch gereset aan het begin van elke maand, en zodra de maandelijkse limiet is bereikt, wordt er geen aanvullende commissie meer opgebouwd.",
    affiliate_info_step_payout:
      "Voor een uitbetalingsverzoek is een minimaal openstaand saldo van $5 vereist. Uitbetalingsverzoeken worden handmatig beoordeeld door ons team en, na goedkeuring, doorgaans binnen 3-5 werkdagen verwerkt.",
    affiliate_info_step_disclosure:
      "Merkaffiliates zijn verplicht hun affiliate-relatie met Aster Mail duidelijk kenbaar te maken overal waar het programma wordt gepromoot, in overeenstemming met de toepasselijke regelgeving voor reclamebekendmaking.",
    affiliate_info_step_tax:
      "Je bent zelf volledig verantwoordelijk voor het aangeven en afdragen van eventuele belastingen over affiliate-inkomsten in jouw rechtsgebied.",
    affiliate_info_step_tax_reporting:
      "Als je totale commissie-inkomsten in een kalenderjaar $2.000 of meer bedragen, zijn wij verplicht je inkomsten te melden bij de bevoegde belastingdienst. Hiervoor hebben we een volledig ingevuld W-9-formulier (voor Amerikaanse personen) of W-8BEN-formulier (voor niet-Amerikaanse personen) nodig, en verdere uitbetalingen worden opgeschort totdat we dit hebben ontvangen. Als er geen geldig formulier wordt verstrekt, kan de belastingwetgeving ons verplichten een deel van toekomstige uitbetalingen in te houden. We nemen rechtstreeks contact met je op als dit op jou van toepassing is.",
    affiliate_info_step_account_binding:
      "Affiliate- en merkpartnerstatus is uitsluitend gekoppeld aan één Aster Mail-account. Deze kan niet worden toegekend, overgedragen of gedupliceerd over meerdere accounts van dezelfde persoon of entiteit.",
    affiliate_info_footer_note:
      "Deze voorwaarden gaan in op je aanmelddatum en kunnen periodiek worden bijgewerkt. Als we een materiële wijziging doorvoeren die van invloed is op je commissiepercentage, maandelijkse limiet of uitbetalingsvoorwaarden, informeren we je hier rechtstreeks over (in de app of per e-mail) voordat deze van kracht wordt. Voortgezette deelname na die kennisgeving geldt als aanvaarding van de wijziging.",
    affiliate_payout_processing_note:
      "Uitbetalingen worden handmatig beoordeeld en meestal binnen 3-5 werkdagen verwerkt.",
    affiliate_payout_email_subject: "Affiliate-uitbetalingsverzoek",
    affiliate_payout_instructions:
      "Vraag hieronder je uitbetaling aan. We openen een vooraf ingevulde e-mail naar hello@aster.me voor je.",
    affiliate_copy_template: "Uitbetaling aanvragen",
    affiliate_template_copied: "Uitbetalingsverzoek aangemaakt",
    affiliate_payout_email_body:
      "Hallo,\n\nIk wil graag mijn affiliate-uitbetaling aanvragen.\n\nAanvraag-ID: {{ request_id }}\nCommissiepercentage: {{ commission_percent }}%\nTotaal verdiend: {{ total_earned }}\nAl uitbetaald: {{ total_paid_out }}\nVerschuldigd bedrag: {{ outstanding }}\n\nLaat me weten wat de volgende stappen zijn.\n\nBedankt",
    affiliate_nothing_owed:
      "Je hebt momenteel geen openstaande uitbetaling om aan te vragen.",
    affiliate_payout_request_failed:
      "Het uitbetalingsverzoek kon niet worden aangemaakt. Probeer het opnieuw.",
    affiliate_email_link_button: "E-maillink",
    affiliate_payout_amount_label: "Aan te vragen bedrag",
    affiliate_payout_amount_max: "Maximum",
    affiliate_payout_amount_invalid:
      "Voer een geldig bedrag in om aan te vragen.",
    affiliate_payout_amount_exceeds:
      "Dat bedrag is hoger dan je openstaande saldo.",
    affiliate_payout_amount_below_minimum:
      "Het minimale uitbetalingsbedrag is $5.",
    affiliate_learn_more_irs_confirm_title: "Aster Mail verlaten?",
    affiliate_learn_more_irs_confirm:
      "Je gaat naar de website van de IRS (irs.gov) in een nieuw tabblad.",
    affiliate_payout_history_title: "Uitbetalingsgeschiedenis",
    affiliate_payout_history_empty: "Nog geen uitbetalingsverzoeken.",
    affiliate_payout_status_pending: "In behandeling",
    affiliate_payout_status_accepted: "Uitbetaald",
    affiliate_payout_status_rejected: "Afgewezen",
    affiliate_payout_requested_on: "Aangevraagd op {{ date }}",
    billing_address: "Factuuradres",
    billing_address_description:
      "Voeg je factuurgegevens toe om op facturen te verschijnen.",
    company_name: "Bedrijfsnaam",
    vat_number: "Btw-nummer",
    address_line1: "Adresregel 1",
    address_line2: "Adresregel 2",
    city: "Stad",
    state_province: "Provincie / Staat",
    postal_code: "Postcode",
    country: "Land",
    save_address: "Adres opslaan",
    address_saved: "Factuuradres opgeslagen",
    address_save_failed:
      "Je factuuradres kon niet worden opgeslagen. Probeer het opnieuw. Je vorige adres is nog opgeslagen.",
    saving: "Opslaan...",
    redeem: "Inwisselen",
    redeeming: "Inwisselen...",
    data_export: "Je gegevens exporteren",
    data_export_description:
      "Download een kopie van al je gegevens, inclusief e-mails, contacten en instellingen.",
    request_export: "Export aanvragen",
    requesting_export: "Aanvragen...",
    export_requested:
      "Export aangevraagd. Je ontvangt een e-mail zodra deze klaar is.",
    export_ready: "Je export is klaar om te downloaden.",
    export_processing: "Export wordt voorbereid...",
    download_export: "Downloaden",
    export_failed:
      "Je export kon niet worden gestart. Probeer het opnieuw. Je e-mail is ongewijzigd.",
    biennial: "2-jarig",
    all_star_features: "Alles in Star, plus:",
    all_nova_features: "Alles in Nova, plus:",
    delete_account_permanent:
      "Dit is permanent en kan niet ongedaan worden gemaakt",
    error_deleting_account:
      "Je account kon niet worden verwijderd. Probeer het zo opnieuw. Als het probleem aanhoudt, neem dan contact op met hello@aster.me.",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "MBOX- of EML-export",
    icloud_import: "iCloud Mail",
    icloud_import_description: "MBOX- of EML-export",
    manual_import: "Handmatige import",
    manual_import_description: "Upload MBOX-, EML- of PST-bestanden",
    mbox_import: "MBOX",
    eml_import: "EML",
    onboarding_compose_description:
      "Kies Opstellen om een e-mail te schrijven, of druk op C. Aster versleutelt het bericht op je apparaat voordat het wordt verzonden.",
    onboarding_search_description:
      "Kies het zoekvak of druk op /. Je kunt resultaten filteren op afzender, datum of bijlagen.",
    delete_signature_title: "Handtekening verwijderen",
    delete_signature_message:
      "Deze handtekening verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_template_title: "Sjabloon verwijderen",
    delete_template_message:
      "Dit sjabloon verwijderen? Dit kan niet ongedaan worden gemaakt.",
    high_contrast_description:
      "Verhoog het contrast tussen tekst en achtergronden",
    dns_instruction_add_mx:
      "Voeg een nieuw MX-record toe in je DNS-instellingen",
    dns_instruction_set_dkim: "Stel de waarde in op de DKIM-sleutel hieronder",
    password_label: "Wachtwoord",
    two_factor_code_label: "Tweefactorcode",
    type_delete_to_confirm: "Typ {word} om te bevestigen",
    deleting_label: "Verwijderen...",
    delete_account_button: "Account verwijderen",
    font_size_description:
      "Wijzigt de grootte van e-mailtekst en een deel van de tekst in de app. Als je alles groter wilt maken, gebruik je de zoomfunctie van je browser.",
    font_size_reset: "Resetten",
    font_size_decrease: "Kleinere tekst",
    font_size_increase: "Grotere tekst",
    font_size_description_desktop:
      "Wijzigt de grootte van e-mailtekst en een deel van de tekst in de app. Als je alles groter wilt maken, wijzig je Interfacegrootte bij Uiterlijk.",
    interface_zoom: "Interfacegrootte",
    interface_zoom_description:
      "Maakt tekst, pictogrammen en witruimte in de hele app groter of kleiner.",
    interface_zoom_shortcut:
      "Als je de grootte met het toetsenbord wilt wijzigen, druk je op Ctrl+Plus of Ctrl+Min. Als je de grootte wilt herstellen, druk je op Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Als je de grootte met het toetsenbord wilt wijzigen, druk je op Command+Plus of Command+Min. Als je de grootte wilt herstellen, druk je op Command+0.",
    vision_description:
      "Instellingen voor verbeterde zichtbaarheid en contrast",
    reading_description:
      "Pas lettertype en afstand aan voor betere leesbaarheid",
    keyboard_shortcuts_description:
      "Gebruik sneltoetsen voor veelgebruikte acties",
    verify_identity_export:
      "Verifieer je identiteit om je privésleutel te exporteren",
    pgp_compatible_description:
      "Versleutelde e-mails sturen naar iedereen die PGP gebruikt.",
    alias_is_available: "Deze alias is beschikbaar.",
    alias_not_available: "Deze alias is bezet. Een andere zou moeten werken.",
    checking_availability: "Beschikbaarheid controleren...",
    domain_promo_title: "Gebruik je eigen domein",
    domain_promo_subtitle:
      "Koppel je domein om e-mail te verzenden en ontvangen met je eigen gepersonaliseerde adres",
    domain_purchase_banner_title: "Krijg je eigen e-maildomein",
    domain_purchase_banner_subtitle:
      "Zoek, koop en ontvang binnen enkele seconden e-mail. DNS wordt voor je ingesteld.",
    domain_purchase_banner_cta: "Koop een domein",
    domain_purchase_title: "Koop een domein",
    domain_purchase_search_placeholder: "Zoek een domeinnaam",
    domain_purchase_per_year: "{{price}}/jaar",
    domain_purchase_term_total: "{{price}} totaal",
    domain_purchase_how_heading: "Zo werkt het",
    domain_purchase_spec_heading: "Domeingegevens",
    domain_purchase_spec_registrar_value: "NameSilo, ICANN-geaccrediteerd",
    domain_purchase_spec_transfer: "Verhuisblokkering",
    domain_purchase_spec_transfer_value:
      "60 dagen na registratie, volgens de ICANN-regels",
    domain_purchase_spec_records: "DNS-records die je kunt toevoegen",
    domain_purchase_spec_setup: "Insteltijd",
    domain_purchase_spec_setup_value: "Ongeveer een minuut na betaling",
    domain_purchase_after_heading: "Na het betalen",
    domain_purchase_how_search_title: "Zoek een naam",
    domain_purchase_how_search_desc:
      "Aster controleert elke extensie die het verkoopt en toont per extensie de prijs voor het eerste jaar en de verlengingsprijs.",
    domain_purchase_how_pay_title: "Betaal veilig",
    domain_purchase_how_pay_desc:
      "Kies 1 tot 3 jaar en betaal op een Stripe-betaalpagina. Je ziet de verlengingsprijs voordat je betaalt.",
    domain_purchase_how_live_title: "Ga aan de slag",
    domain_purchase_how_live_desc:
      "Aster registreert het domein, voegt de DNS-records voor e-mail toe en maakt het in ongeveer een minuut klaar voor nieuwe adressen.",
    domain_purchase_faq_heading: "Veelgestelde vragen",
    domain_purchase_faq_registrar_q: "Waar wordt het domein geregistreerd?",
    domain_purchase_faq_registrar_a:
      "Aster registreert het voor je via NameSilo, een door ICANN geaccrediteerde registrar. Neem contact op met support om het later naar een andere registrar te verhuizen. ICANN vergrendelt nieuwe registraties de eerste 60 dagen.",
    domain_purchase_faq_renew_q: "Hoe werkt verlengen?",
    domain_purchase_faq_renew_a:
      "Met automatisch verlengen aan stuurt Aster je de prijs per e-mail en schrijft daarna 30 dagen voor de vervaldatum je opgeslagen kaart af. Je kunt het uitzetten en het domein zelf verlengen.",
    domain_purchase_faq_web_q: "Kan ik het domein voor een website gebruiken?",
    domain_purchase_faq_web_a:
      "Ja. In DNS-beheer kun je het domein naar een website laten verwijzen of andere records toevoegen.",
    domain_purchase_faq_refund_q: "Kan ik mijn geld terugkrijgen?",
    domain_purchase_faq_refund_a:
      "Registraties zijn definitief zodra het domein is aangemaakt. Als het domein niet meer beschikbaar is voordat Aster het registreert, wordt je betaling automatisch terugbetaald.",
    domain_purchase_faq_own_q: "Heb je al een domein?",
    domain_purchase_faq_own_a:
      "Voeg het toe in Instellingen onder Domeinen. Aster toont je welke DNS-records je bij je huidige registrar toevoegt.",
    domain_purchase_taken: "Bezet",
    domain_purchase_unchecked: "Niet gecontroleerd",
    domain_purchase_unchecked_hint:
      "Dit domein kan nu niet worden gecontroleerd. Probeer het later opnieuw.",
    domain_purchase_no_results: "Geen beschikbare domeinen gevonden",
    domain_purchase_renews_at: "Verlengt tegen {{price}}/jaar",
    domain_purchase_years: "Registratieperiode",
    domain_purchase_search_hint:
      "Voer een naam of een volledig domein in, zoals jouwnaam.nl.",
    domain_purchase_status_available: "Beschikbaar",
    domain_purchase_taken_note:
      "Dit domein is al geregistreerd. Probeer een van de extensies hieronder.",
    domain_purchase_not_offered: "Niet aangeboden",
    domain_purchase_tld_not_offered:
      "Aster verkoopt geen .{{tld}}-domeinen. Probeer een van de extensies hieronder.",
    domain_purchase_first_year: "Eerste jaar",
    domain_purchase_first_year_then: "Eerste jaar, daarna {{price}} per jaar",
    domain_purchase_per_year_note: "Per jaar",
    domain_purchase_col_domain: "Domein",
    domain_purchase_col_renewal: "Verlenging",
    domain_purchase_select: "Kiezen",
    domain_purchase_select_domain: "{{domain}} kiezen",
    domain_purchase_other_endings: "Meer extensies",
    domain_purchase_no_results_hint:
      "Probeer een ander woord of een kortere naam.",
    domain_purchase_included_privacy_desc:
      "Je naam en contactgegevens staan niet in het openbare WHOIS-record, als het register dat toestaat.",
    domain_purchase_included_dns_desc:
      "Aster voegt alle DNS-records voor e-mail voor je toe.",
    domain_purchase_included_addresses_title: "Adressen op je domein",
    domain_purchase_included_addresses_desc:
      "Maak adressen op het domein. Ze tellen mee voor de adreslimiet van je abonnement.",
    domain_purchase_renewal_heading: "Verlenging",
    domain_purchase_included_renewal_desc:
      "Verleng automatisch, of verleng het domein zelf voordat het verloopt.",
    domain_purchase_renews_on:
      "Verloopt op {{date}}. Wordt automatisch verlengd voor {{price}} per jaar.",
    domain_purchase_expires_on_many:
      "Deze domeinen verlopen op {{date}}. Verleng ze vóór die datum voor in totaal {{price}} per jaar om ze te behouden.",
    domain_purchase_expires_on:
      "Verloopt op {{date}}. Verleng het domein vóór die datum voor {{price}} per jaar om het te houden.",
    domain_purchase_card_note:
      "Je betaalt op een beveiligde betaalpagina van Stripe.",
    domain_purchase_one_year: "1 jaar",
    domain_purchase_n_years: "{{count}} jaar",
    domain_purchase_pay_with: "Betalen met",
    domain_purchase_pay_card: "Kaart",
    domain_purchase_buy: "Kopen voor {{price}}",
    domain_purchase_error:
      "Kan de aankoop niet voltooien. Probeer het opnieuw.",
    domain_purchase_error_taken:
      "Dit domein is zojuist geregistreerd. Kies een ander domein.",
    domain_purchase_error_item_taken:
      "{{domain}} is zojuist geregistreerd. Verwijder het uit de bestelling en probeer het opnieuw.",
    domain_purchase_error_order_not_allowed:
      "Deze bestelling is momenteel niet beschikbaar voor je account. Probeer minder domeinen of een kortere periode, of neem contact op met support.",
    domain_purchase_error_limit:
      "Je hebt de domeinlimiet van je abonnement bereikt. Upgrade om er meer toe te voegen.",
    domain_purchase_error_slow_down:
      "Te veel domeinbestellingen tegelijk. Rond de lopende bestellingen af of wacht even.",
    domain_purchase_setting_up_label: "Even geduld, we zetten alles klaar",
    domain_purchase_agree_label:
      "Ik ga akkoord met de {{aster}}, de {{registrar}} en de {{icann}}.",
    domain_purchase_agree_details:
      "Aster registreert {{domain}} voor je via NameSilo, een door ICANN geaccrediteerde registrar. Registraties zijn definitief zodra het domein is aangemaakt.",
    domain_purchase_agree_required: "Accepteer de voorwaarden om door te gaan.",
    domain_purchase_detail_renewal: "Verlenging",
    domain_purchase_detail_term: "Registratie",
    domain_purchase_detail_term_value: "1 tot 3 jaar",
    domain_purchase_detail_email: "E-mail",
    domain_purchase_detail_email_value: "Klaar voor Aster Mail",
    domain_purchase_taken_short: "Al geregistreerd door iemand anders",
    domain_purchase_unchecked_short: "Probeer het zo opnieuw",
    domain_purchase_progress_title: "{{domain}} wordt ingesteld",
    domain_purchase_step_payment: "Betaling ontvangen",
    domain_purchase_step_registering: "Je domein wordt gereserveerd",
    domain_purchase_step_dns: "DNS-records worden ingesteld",
    domain_purchase_step_activating: "Je mailboxen worden klaargezet",
    domain_purchase_step_done: "Domein actief",
    domain_purchase_done_note: "Je kunt nu adressen op dit domein aanmaken.",
    domain_purchase_slow_note:
      "Dit duurt langer dan normaal. We ronden het op de achtergrond af en mailen je als het klaar is.",
    domain_purchase_refunded:
      "Dit domein was niet meer beschikbaar voordat we het konden registreren. Je betaling is terugbetaald.",
    domain_purchase_try_instead: "Probeer een van deze alternatieven",
    domain_purchase_empty_subtitle:
      "Voer een woord, een naam of een volledig domein in. We controleren elke extensie die we verkopen en laten zien wat beschikbaar is.",
    domain_purchase_empty_included:
      "Elk domein bevat DNS die voor je is ingesteld, onbeperkte adressen en WHOIS-privacy als het register dat toestaat.",
    domain_purchase_terms_inline:
      "Domeinen worden geregistreerd via NameSilo. Door te kopen ga je akkoord met de {{aster}}, {{registrar}} en {{icann}}. Registraties zijn definitief zodra het domein is aangemaakt.",
    domain_purchase_empty_title: "Voer een naam in om te zoeken",
    domain_purchase_search_failed:
      "Kan de zoekopdracht niet voltooien. Probeer het opnieuw.",
    domain_purchase_search_rate_limited:
      "Te veel zoekopdrachten. Probeer het over een minuut opnieuw.",
    domain_purchase_retry: "Opnieuw proberen",
    domain_purchase_step_choose: "Kies een naam",
    domain_purchase_step_checkout: "Afrekenen",
    domain_purchase_step_activate: "Live gaan",
    domain_purchase_steps_label: "Aankoopstappen",
    domain_dns_checked: "Records gecontroleerd",
    domain_dns_records_load_failed:
      "De records voor dit domein konden niet worden geladen.",
    domain_dns_record_found: "Gevonden",
    domain_dns_record_missing: "Nog niet gevonden",
    domain_dns_check_records: "Records controleren",
    domain_dns_filter_placeholder: "Domeinen filteren",
    domain_dns_preview_title: "Records die Aster voor je toevoegt",
    domain_dns_preview_desc:
      "Als je een domein koopt, maakt Aster deze records aan zodat je e-mail meteen werkt. Je kunt ernaast records voor een website of andere diensten toevoegen.",
    domain_dns_preview_mx: "Levert e-mail voor je domein af in je Aster-inbox.",
    domain_dns_preview_spf:
      "Geeft aan welke servers e-mail vanaf je domein mogen versturen.",
    domain_dns_preview_dkim:
      "Ondertekent je uitgaande e-mail zodat andere providers die kunnen controleren.",
    domain_dns_preview_dmarc:
      "Vertelt andere providers wat ze moeten doen met e-mail die je domein vervalst.",
    domain_settings_defaults_title: "Inbegrepen bij elk domein",
    domain_settings_registrar: "Registrar",
    domain_settings_registrar_desc:
      "NameSilo, een door ICANN geaccrediteerde registrar. Neem contact op met support om een domein over te dragen.",
    domain_settings_payments: "Betalingen",
    domain_dns_connect_domain: "Eigen domein koppelen",
    domain_dns_empty_desc:
      "Koop een domein of koppel je eigen domein om de DNS-records hier te beheren.",
    domain_dns_empty_title: "Nog geen domeinen",
    domain_dns_filter_empty: "Geen domeinen komen overeen met je filter.",
    domain_dns_connected_desc:
      "Deze domeinen gebruiken een andere DNS-provider. Voeg deze records daar toe en controleer ze hier.",
    domain_dns_connected_title: "Gekoppelde domeinen",
    domain_dns_status_ready: "Alle records gevonden",
    domain_dns_status_partial: "{{found}} van {{total}} records gevonden",
    domain_dns_show_records: "Records tonen",
    domain_dns_hide_records: "Records verbergen",
    domain_dns_expires_soon:
      "Verloopt op {{date}} en wordt niet automatisch verlengd. Verleng het om het domein te houden.",
    domain_purchase_intro_title: "Vind je e-maildomein",
    domain_purchase_intro_sub:
      "Beantwoord twee vragen om te zien welke domeinen beschikbaar zijn.",
    domain_purchase_intro_name_q:
      "Welke naam wil je? Je bedrijf, je project of gewoon jezelf.",
    domain_purchase_intro_name_ph:
      "Typ een naam, zoals havenkoffie of alexcarter",
    domain_purchase_intro_tld_q: "Een favoriete extensie?",
    domain_purchase_intro_cta: "Beschikbare domeinen tonen",
    domain_purchase_intro_skip: "Overslaan en zoeken",
    domain_purchase_intro_replay: "Begeleide start opnieuw tonen",
    domain_purchase_intro_examples: "Of begin met een voorbeeld",
    domain_purchase_intro_tld_title: "Kies nu een uitgang",
    domain_purchase_intro_tld_sub:
      "De uitgang bepaalt de prijs en de uitstraling van je adres. Twijfel je, laat dan Alle geselecteerd om alles te zien wat past.",
    domain_purchase_results_for: "Resultaten voor {{name}}",
    domain_purchase_results_for_sub:
      "Kies een domein. Afrekenen duurt ongeveer een minuut en je nieuwe adres kan mail ontvangen zodra je klaar bent.",
    domain_purchase_change_name: "Naam wijzigen",
    domain_purchase_purchased_desc:
      "Domeinen die je via Aster koopt verschijnen hier en werken automatisch als eigen domeinen. Kies een naam, betaal en gebruik hem meteen.",
    domain_purchase_filter_price: "Maximale prijs",
    domain_purchase_filter_price_any: "Elke prijs",
    domain_purchase_more_suggestions: "Meer ideeën genereren",
    domain_purchase_sort_by: "Sorteren op",
    domain_purchase_results_heading: "Resultaten",
    domain_purchase_total_results: "{{count}} resultaten in totaal",
    domain_purchase_total_results_one: "{{count}} resultaat in totaal",
    domain_purchase_save_percent: "Bespaar {{percent}}%",
    domain_purchase_cart: "Winkelwagen",
    domain_purchase_add_to_cart_short: "In winkelwagen",
    domain_purchase_cart_empty: "Je winkelwagen is leeg",
    domain_purchase_cart_empty_hint: "Zoek een naam en kies In winkelwagen.",
    domain_purchase_cart_first_year: "Totaal voor het eerste jaar",
    domain_purchase_nav_pricing: "Prijzen",
    domain_purchase_nav_connect: "Domein koppelen",
    domain_purchase_nav_search: "Zoek een domein",
    domain_purchase_pricing_filter: "Extensies filteren",
    domain_purchase_pricing_empty:
      "Geen extensies komen overeen met je zoekopdracht.",
    domain_purchase_sample_prices:
      "Voorbeeldprijzen voor {{name}}. Zoek je domein om de prijs te zien.",
    domain_transfer_in_support: "Vraag support naar een domeinverhuizing",
    domain_transfer_in_subject: "Een domein naar Aster verhuizen",
    domain_purchase_prices_failed:
      "De prijzen zijn niet geladen. Probeer het later opnieuw.",
    domain_purchase_withdrawal_notice:
      "Aster start de registratie zodra je betaalt. Nadat het domein is geregistreerd, kun je de bestelling niet meer herroepen en krijg je geen terugbetaling.",
    domain_purchase_auto_renew_consent:
      "Je machtigt Aster om bij elke verlenging jaarlijks {{price}} van je kaart af te schrijven. Je kunt automatisch verlengen altijd uitzetten bij Mijn domeinen.",
    domain_purchase_cart_aria: "Winkelwagen, {{count}} domeinen",
    domain_purchase_cart_aria_one: "Winkelwagen, {{count}} domein",
    domain_purchase_add_to_cart: "{{domain}} aan winkelwagen toevoegen",
    domain_purchase_remove_from_cart: "{{domain}} uit winkelwagen verwijderen",
    domain_purchase_checkout: "Afrekenen",
    domain_purchase_one_domain: "1 domein",
    domain_purchase_n_domains: "{{count}} domeinen",
    domain_purchase_cart_full:
      "Je winkelwagen kan maximaal {{count}} domeinen bevatten.",
    domain_purchase_search_button: "Zoeken",
    domain_purchase_popular_endings: "Populaire extensies",
    domain_purchase_pricing_heading: "Domeinprijzen",
    domain_purchase_col_ending: "Extensie",
    domain_purchase_col_register: "Registratie",
    domain_purchase_placeholder_tld: "Zoek een {{tld}}-domein",
    domain_purchase_order_summary: "Besteloverzicht",
    domain_purchase_summary_whois: "WHOIS-privacy",
    domain_purchase_summary_dns: "Automatische DNS-instelling",
    domain_purchase_summary_included: "Inbegrepen",
    domain_purchase_summary_not_available: "Niet beschikbaar",
    domain_purchase_total_today: "Totaal vandaag",
    domain_purchase_secure_checkout: "Veilig afrekenen via Stripe",
    domain_purchase_my_domains: "Mijn domeinen",
    domain_purchase_nav_group: "Domeinen",
    domain_purchase_nav_dns: "DNS-beheer",
    domain_purchase_dns_desc:
      "Bewerk de DNS-records van de domeinen die je via Aster hebt gekocht.",
    domain_purchase_dns_empty_desc:
      "Als je een domein koopt, kun je de DNS-records hier beheren.",
    domain_purchase_settings_renewal_title: "Verlenging",
    domain_purchase_settings_renewal_desc:
      "Kies welke domeinen automatisch worden verlengd voordat ze verlopen.",
    domain_purchase_settings_addresses_title: "Adressen en verzenden",
    domain_purchase_settings_addresses_desc:
      "Maak adressen, stel een catch-all in en controleer de DNS-status in Instellingen.",
    domain_purchase_orders_error:
      "Je domeinen zijn niet geladen. Probeer het opnieuw.",
    domain_purchase_hero_title: "Vind een domein voor je e-mail",
    domain_purchase_hero_title_accent: "domein",
    domain_purchase_tld_kind_generic:
      "Algemene extensie. Iedereen kan deze registreren.",
    domain_purchase_tld_kind_https:
      "Algemene extensie. Websites moeten HTTPS gebruiken, en e-mail werkt gewoon.",
    domain_purchase_tld_kind_country_open:
      "Landcode voor {{country}}, wereldwijd open voor iedereen.",
    domain_purchase_tld_kind_country_local:
      "Landcode voor {{country}}. Het register kan een lokaal adres of lokale aanwezigheid vereisen.",
    domain_purchase_tld_info_label: "Over .{{tld}}",
    domain_purchase_hero_sub:
      "Zoek een naam, en Aster stelt het domein in voor je e-mail.",
    domain_purchase_buy_action: "Kopen",
    domain_purchase_buy_domain: "{{domain}} kopen",
    domain_purchase_included_heading: "Alles wat bij je domein is inbegrepen",
    domain_purchase_renew: "Verlengen",
    domain_purchase_manage: "Beheren",
    domain_purchase_manage_description:
      "Bekijk deze registratie en verleng die voordat ze verloopt.",
    domain_purchase_manage_status: "Status",
    domain_purchase_manage_status_active: "Actief",
    domain_purchase_manage_status_expiring: "Verloopt binnenkort",
    domain_purchase_manage_registered: "Geregistreerd",
    domain_purchase_manage_expires: "Verloopt",
    domain_purchase_manage_term: "Looptijd",
    domain_purchase_manage_paid: "Betaald",
    domain_purchase_manage_auto_renew_note:
      "Dit domein wordt niet automatisch verlengd. Verleng het voor de vervaldatum om het te behouden.",
    domain_purchase_auto_renew_label: "Automatisch verlengen",
    domain_purchase_auto_renew_hint:
      "Aster schrijft één keer per jaar af van je kaart en mailt je de prijs 15 dagen voor elke afschrijving. Je kunt automatisch verlengen altijd uitzetten bij Mijn domeinen.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster schrijft 30 dagen voor de vervaldatum af van je opgeslagen kaart en mailt je de prijs 15 dagen daarvoor.",
    domain_purchase_manage_auto_renew_error:
      "Automatisch verlengen kon niet worden bijgewerkt. Probeer het opnieuw.",
    domain_purchase_manage_dns: "DNS beheren",
    domain_purchase_manage_support_note:
      "Neem contact op met support voor vragen over facturering of een terugbetaling.",
    domain_purchase_manage_support_subject: "Hulp bij {{domain}}",
    domain_manage_tab_registration: "Registratie",
    domain_manage_summary_renews:
      "Actief tot {{date}}. Wordt automatisch verlengd.",
    domain_manage_summary_expires:
      "Actief tot {{date}}. Verleng het daarvoor om het te houden.",
    domain_manage_summary_lapsed: "Verlopen op {{date}}.",
    domain_manage_dns_note:
      "Voeg records toe voor je website, verificaties en andere diensten. Wijzigingen werken meestal binnen een uur.",
    domain_manage_dns_unavailable:
      "Aster host de DNS van dit domein niet. Beheer de records waar je het hebt geregistreerd.",
    domain_manage_open_mail_setup: "Mailinstellingen openen",
    domain_manage_renew_title: "Nu verlengen",
    domain_manage_renew_hint:
      "Betaal de volgende termijn nu in plaats van te wachten op de verlengdatum.",
    domain_manage_details_title: "Details",
    domain_manage_renewal_title: "Verlenging",
    domain_manage_help_title: "Overdracht en ondersteuning",
    domain_manage_support_hint:
      "Mail ons team over facturering, overdrachten of DNS voor dit domein.",
    domain_manage_back_to_list: "Terug naar Mijn domeinen",
    domain_manage_missing_title: "Domein niet gevonden",
    domain_manage_missing_desc:
      "Dit domein staat niet in je account of kon niet worden geladen. Ga terug naar de lijst en probeer het opnieuw.",
    domain_manage_dns_unavailable_title: "DNS wordt hier niet beheerd",
    domain_transfer_button: "Verhuizen",
    domain_transfer_title: "Domein verhuizen",
    domain_transfer_hint:
      "Verhuis dit domein naar een andere registrar. Support stuurt de transfercode naar je Aster-inbox.",
    domain_transfer_message:
      "Om {{domain}} naar een andere registrar te verhuizen, heb je een verhuiscode nodig. Als je doorgaat, opent Aster een e-mail aan support. Support bevestigt dat het verzoek van dit account komt en stuurt de code daarna naar je Aster-inbox. Een verhuizing duurt meestal 5 tot 7 dagen nadat je die bij de nieuwe registrar hebt gestart.",
    domain_transfer_locked_message:
      "Registrars staan geen verhuizingen toe binnen {{count}} dagen na registratie. Je kunt vanaf {{date}} een verhuizing voor {{domain}} aanvragen.",
    domain_transfer_confirm: "Support mailen",
    domain_transfer_email_subject: "Verhuisverzoek voor {{domain}}",
    domain_transfer_email_body:
      "Ik wil {{domain}} naar een andere registrar verhuizen. Stuur de verhuiscode naar dit adres.\n\nBestelnummer: {{order_id}}\nNieuwe registrar:",
    purchased_dns_title: "DNS-records",
    purchased_dns_lock_frozen:
      "Bewerken is gepauzeerd voor dit domein. Neem contact op met support voor meer informatie.",
    purchased_dns_lock_payment:
      "Bewerken staat uit omdat de betaling voor dit domein is teruggedraaid.",
    purchased_dns_lock_lapsed:
      "Bewerken staat uit omdat dit domein is verlopen. Verleng het om wijzigingen aan te brengen.",
    purchased_dns_lock_suspended:
      "Bewerken staat uit omdat dit domein is opgeschort.",
    purchased_dns_lock_editing_off:
      "Je kunt deze records bekijken, maar bewerken is op dit moment niet beschikbaar.",
    purchased_dns_no_zone:
      "Aster beheert geen DNS-records voor dit domein. Neem contact op met support om ze te wijzigen.",
    purchased_dns_unlock_title: "Bevestig dat jij het bent",
    purchased_dns_add: "Record toevoegen",
    purchased_dns_add_title: "Record toevoegen",
    purchased_dns_edit_title: "Record bewerken",
    purchased_dns_added: "Record toegevoegd",
    purchased_dns_updated: "Record bijgewerkt",
    purchased_dns_deleted: "Record verwijderd",
    purchased_dns_delete_title: "Record verwijderen?",
    purchased_dns_delete_message:
      "Het {{type}}-record voor {{name}} wordt kort na het verwijderen niet meer opgelost.",
    purchased_dns_edit_record: "{{type}}-record voor {{name}} bewerken",
    purchased_dns_copy_record:
      "Waarde van {{type}}-record voor {{name}} kopiëren",
    purchased_dns_mail_group_tip:
      "Aster beheert deze records zodat je e-mail blijft werken. Je kunt ze niet bewerken of verwijderen.",
    purchased_dns_empty: "Je hebt nog geen records toegevoegd.",
    purchased_dns_limit_reached:
      "Dit domein heeft het maximum van {{count}} records. Verwijder er een om een nieuwe toe te voegen.",
    purchased_dns_col_type: "Type",
    purchased_dns_col_name: "Naam",
    purchased_dns_col_content: "Inhoud",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Acties",
    purchased_dns_host_hint:
      "Gebruik @ voor het domein zelf, of voer een subdomein in zoals www.",
    purchased_dns_field_ipv4: "IPv4-adres",
    purchased_dns_field_ipv6: "IPv6-adres",
    purchased_dns_field_target: "Doel",
    purchased_dns_field_content: "Inhoud",
    purchased_dns_field_mail_server: "Mailserver",
    purchased_dns_field_caa_value: "Waarde",
    purchased_dns_field_priority: "Prioriteit",
    purchased_dns_field_weight: "Gewicht",
    purchased_dns_field_port: "Poort",
    purchased_dns_field_flags: "Flags",
    purchased_dns_field_tag: "Tag",
    purchased_dns_ttl_one_hour: "1 uur",
    purchased_dns_ttl_hours: "{{count}} uur",
    purchased_dns_ttl_one_day: "1 dag",
    purchased_dns_ttl_days: "{{count}} dagen",
    purchased_dns_error_required: "Vul dit veld in.",
    purchased_dns_error_host:
      "Voer een geldige naam in. Gebruik letters, cijfers, koppeltekens en underscores, met maximaal 63 tekens per label.",
    purchased_dns_error_protected_host:
      "Deze naam is gereserveerd voor Aster Mail-records.",
    purchased_dns_error_apex_mx:
      "Aster beheert de mailrecords voor het domein zelf. Voeg MX-records in plaats daarvan toe op een subdomein.",
    purchased_dns_error_apex_cname:
      "Een CNAME-record kan het domein zelf niet gebruiken. Gebruik in plaats daarvan een A- of AAAA-record.",
    purchased_dns_error_apex_spf:
      "Aster publiceert al een SPF-record voor dit domein, en een domein kan er maar één hebben.",
    purchased_dns_error_value: "Controleer de waarde en probeer het opnieuw.",
    purchased_dns_error_ip: "Voer een geldig IP-adres in.",
    purchased_dns_error_ipv4:
      "Voer een geldig IPv4-adres in, zoals 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Voer een geldig IPv6-adres in, zoals 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Voer een openbaar IP-adres in. Privé-, lokale en gereserveerde adressen zijn niet bereikbaar vanaf internet.",
    purchased_dns_error_target:
      "Voer een geldige hostnaam in, zoals example.com.",
    purchased_dns_error_cname_self:
      "Een CNAME-record kan niet naar zijn eigen naam verwijzen.",
    purchased_dns_error_cname_conflict:
      "Een naam met een CNAME-record kan geen andere records hebben. Verwijder eerst de andere records of kies een andere naam.",
    purchased_dns_error_txt_length:
      "TXT-inhoud kan maximaal 2.048 tekens bevatten.",
    purchased_dns_error_txt_chars:
      "TXT-inhoud mag alleen standaard afdrukbare tekens bevatten, zonder aanhalingstekens of backslashes.",
    purchased_dns_error_ttl: "Kies een TTL uit de lijst.",
    purchased_dns_error_priority: "Voer een prioriteit in van 0 tot 65535.",
    purchased_dns_error_weight: "Voer een gewicht in van 0 tot 65535.",
    purchased_dns_error_port: "Voer een poort in van 1 tot 65535.",
    purchased_dns_error_srv_host:
      "Een SRV-naam begint met de service en het protocol, zoals _sip._tcp.",
    purchased_dns_error_caa_flags: "Kies 0 of 128 voor de flags.",
    purchased_dns_error_caa_tag: "Kies issue, issuewild of iodef als tag.",
    purchased_dns_error_caa_value:
      "Voer een waarde in van maximaal 255 tekens, zonder aanhalingstekens of backslashes.",
    purchased_dns_error_duplicate: "Dit record bestaat al.",
    purchased_dns_error_too_many:
      "Dit domein heeft het maximale aantal records. Verwijder er een om een nieuwe toe te voegen.",
    purchased_dns_error_protected_record:
      "Aster beheert dit record, dus je kunt het niet wijzigen.",
    purchased_dns_error_type_change:
      "Je kunt het type van een record niet wijzigen. Verwijder het en voeg in plaats daarvan een nieuw record toe.",
    purchased_dns_error_locked: "Bewerken staat uit voor dit domein.",
    purchased_dns_error_busy: "De registrar is bezet.",
    purchased_dns_error_not_found: "Dit record bestaat niet meer.",
    purchased_dns_error_rate_limited: "Je brengt te snel wijzigingen aan.",
    purchased_dns_error_retry_in:
      "{{message}} Probeer het over {{count}} seconden opnieuw.",
    purchased_dns_error_retry_in_one:
      "{{message}} Probeer het over {{count}} seconde opnieuw.",
    purchased_dns_ttl_seconds: "{{count}} seconden",
    purchased_dns_filter_placeholder: "Records filteren",
    purchased_dns_filter_no_results:
      "Geen records komen overeen met je filter.",
    purchased_dns_keep_editing: "Doorgaan met bewerken",
    purchased_dns_error_unlock_failed:
      "Bewerken kon niet worden ingeschakeld. Probeer het opnieuw.",
    purchased_dns_error_generic:
      "Je wijziging kan niet worden opgeslagen. Probeer het opnieuw.",
    purchased_dns_load_failed:
      "Kan DNS-records niet laden. Probeer het opnieuw.",
    purchased_dns_records_count: "{{count}} records",
    purchased_dns_records_filtered: "{{shown}} van {{count}}",
    purchased_dns_records_count_one: "{{count}} record",
    purchased_dns_managed: "Beheerd door Aster Mail",
    domain_purchase_exact_match: "Exacte overeenkomst",
    domain_purchase_included_with: "Inbegrepen:",
    domain_purchase_done_next: "Meer opties",
    domain_purchase_done_eyebrow: "Aankoop voltooid",
    domain_purchase_done_renews: "Geregistreerd tot {{date}}",
    domain_purchase_done_address_hint:
      "Verstuur en ontvang e-mail op jij@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Verwijs je domein naar een website of voeg andere records toe.",
    domain_purchase_done_registration: "Registratie bekijken",
    domain_purchase_done_registration_hint:
      "Bekijk verlenging, automatisch verlengen en verhuisopties.",
    purchased_dns_unlock_description:
      "Bevestig je identiteit om wijzigingen in je DNS-records op te slaan. Dit wordt 15 minuten niet opnieuw gevraagd.",
    domain_purchase_filter_all: "Alle",
    domain_purchase_filter_available: "Beschikbaar",
    domain_purchase_filter_taken: "Bezet",
    domain_purchase_sort_label: "Sorteren",
    domain_purchase_sort_relevance: "Relevantie",
    domain_purchase_sort_price_low: "Prijs: laag naar hoog",
    domain_purchase_sort_price_high: "Prijs: hoog naar laag",
    domain_purchase_sort_az: "Naam: A tot Z",
    domain_purchase_sort_discount: "Grootste korting",
    domain_purchase_show_more: "Meer resultaten tonen",
    domain_purchase_results_count: "{{count}} resultaten",
    domain_purchase_discount_tooltip:
      "Aanbiedingsprijs voor het eerste jaar van onze registrar. Daarna verlenging voor {{price}} per jaar.",
    domain_purchase_purchased_info:
      "Dit zijn de domeinen die je via Aster hebt gekocht. We registreren ze voor je met WHOIS privacy als het register dat toestaat, stellen alle mail DNS automatisch in, en je kunt er direct adressen op aanmaken. Elk domein wordt alleen verlengd met jouw goedkeuring. Wil je een domein later naar een andere registrar verhuizen, dan regelt ons supportteam de overdracht. ICANN vergrendelt nieuwe registraties de eerste 60 dagen.",
    domain_purchase_dont_have: "Nog geen domein? Koop er hier een.",
    domain_purchase_sort_price: "Laagste prijs",
    domain_purchase_leave_title: "Aster Mail verlaten?",
    domain_purchase_leave_message:
      "Deze link opent {{host}} in een nieuw tabblad.",
    domain_purchase_purchased_label: "Gekochte domeinen",
    domain_purchase_purchased_empty: "Nog geen gekochte domeinen",
    domain_purchase_renewal_empty_desc:
      "Nadat je een domein hebt gekocht, kun je hier automatische verlenging inschakelen, zodat het nooit verloopt.",
    domain_purchase_purchased_expires: "Verloopt op {{date}}",
    domain_purchase_purchased_in_progress: "Bezig met instellen...",
    domain_purchase_purchased_awaiting: "Wacht op betaling",
    domain_purchase_awaiting_note:
      "We hebben je betaling nog niet ontvangen. Rond het afrekenen af om je bestelling te voltooien, of sluit dit venster en betaal later via Gekochte domeinen.",
    domain_purchase_done_warmup:
      "Het kan tot een uur duren voordat de DNS van je domein zich over het internet verspreidt, en grote mailproviders behandelen nieuwe domeinen aanvankelijk voorzichtig. De bezorgbaarheid verbetert naarmate je domein een geschiedenis opbouwt.",
    domain_purchase_create_first_address: "Maak je eerste adres",
    domain_purchase_progress_note:
      "We maken {{domain}} klaar. Dit duurt meestal ongeveer een minuut.",
    domain_purchase_complete_cta: "Aankoop voltooien",
    domain_purchase_open_checkout: "Betaalpagina opnieuw openen",
    domain_purchase_cancel_payment_title: "Deze betaling annuleren?",
    domain_purchase_cancel_payment_message:
      "Weet je zeker dat je deze betaling voor het eigen domein wilt annuleren?",
    domain_purchase_cancel_payment_confirm: "Betaling annuleren",
    domain_purchase_cancel_payment_keep: "Betaling behouden",
    domain_purchase_purchased_lapsed: "Verlopen - opnieuw kopen",
    domain_purchase_error_paused:
      "Domeinaankopen zijn een paar minuten gepauzeerd. Probeer het zo meteen opnieuw.",
    domain_purchase_error_not_allowed:
      "Dit domein is nu niet beschikbaar op je account. Probeer een andere naam of neem contact op met support.",
    domain_purchase_order_expired:
      "Deze bestelling is verlopen voordat er betaald werd. Start een nieuwe aankoop om het domein te krijgen.",
    domain_purchase_order_lapsed:
      "Dit domein heeft zijn vervaldatum bereikt en is niet meer actief. Koop het opnieuw om het terug te halen.",
    domain_purchase_terms_notice:
      "Aster registreert het domein namens jou via onze registrar-partner, en de verlengingsprijs zie je altijd voordat je betaalt. Laat je een domein ooit verlopen, dan kan de registrar herstelkosten rekenen om het terug te krijgen.",
    domain_purchase_terms_aster: "Servicevoorwaarden van Aster",
    domain_purchase_terms_registrar: "Algemene voorwaarden van NameSilo",
    domain_purchase_terms_icann: "ICANN-rechten en -plichten van houders",
    domain_purchase_detail_privacy_title: "Standaard privé",
    domain_purchase_detail_public_whois_title: "Openbare WHOIS-gegevens",
    domain_purchase_whois_public_notice:
      "Het register van .{{tld}} staat geen WHOIS-privacy toe. Aster registreert het domein met de contactgegevens van het bedrijf, dus je persoonlijke gegevens worden niet gepubliceerd.",
    domain_purchase_detail_setup_title: "Nul instellingen",
    domain_purchase_detail_instant_title: "Klaar in seconden",
    domain_purchase_detail_ownership_title: "Van jou",
    domain_promo_cta: "Koppel je domein",
    catch_all_description:
      "Ontvang e-mails die naar elk adres op dit domein worden gestuurd",
    import_existing_mail: "Bestaande e-mail importeren",
    import_existing_mail_off:
      "Alleen e-mail die binnenkomt nadat je het account hebt toegevoegd, wordt opgehaald.",
    import_existing_mail_on:
      "E-mail die al in het account staat, wordt ook geïmporteerd.",
    allow_sender: "Afzender toestaan",
    sender_added_to_allowlist: "Afzender toegevoegd aan de toestaanlijst",
    vacation_reply_edit: "Vakantieantwoord bewerken",
    vacation_reply_setup: "Vakantieantwoord instellen",
    show_badges_in_signature: "Badges in e-mails tonen",
    show_badges_in_signature_description:
      "Toon je badges in het handtekeninggedeelte van uitgaande e-mails.",
    signature_off_description:
      "Handtekeningen worden niet aan je e-mails toegevoegd.",
    signature_content_placeholder:
      "Met vriendelijke groet,\nJe Naam\nje@email.com",
    signature_name_required: "Voer een naam in voor deze ondertekening.",
    signature_content_required: "Voeg inhoud toe aan deze ondertekening.",
    signature_image_too_large:
      "Deze afbeelding is te groot voor je handtekening. Kies een kleinere afbeelding.",
    signature_too_large:
      "Je handtekening is te groot om op te slaan. Verwijder een afbeelding of maak de tekst korter.",
    signature_image_invalid:
      "Alleen PNG-, JPEG-, GIF- en WebP-afbeeldingen kunnen worden toegevoegd.",
    signature_image_failed:
      "Kan deze afbeelding niet toevoegen. Probeer een ander bestand.",
    signature_divider_limit:
      "Een ondertekening kan maximaal {{count}} scheidingslijnen bevatten.",
    plain_text_hint:
      "Alleen platte tekst. Gebruik regelonderbrekingen voor opmaak.",
    below_quoted_description:
      "Handtekening verschijnt na het geciteerde bericht",
    above_quoted_description:
      "Handtekening verschijnt voor het geciteerde bericht",
    signature_other_addresses: "Alle andere adressen",
    signature_used_for_other: "Gebruikt voor alle andere adressen",
    signature_used_by: "Gebruikt door {{addresses}}",
    signature_used_by_name: "Gebruikt door {{name}}",
    signature_not_used: "Wordt niet automatisch gebruikt",
    signature_default_help:
      "Zet dit aan bij een andere handtekening om het te wijzigen",
    signature_primary_address: "Primair adres",
    signature_address_off: "Uitgeschakeld",
    signature_moves_from:
      "Wordt bij opslaan hierheen verplaatst vanuit {{name}}",
    signature_duplicate: "Dupliceren",
    signature_copy_name: "{{name}} (kopie)",
    signature_stays_in_list: "De handtekening blijft in je lijst staan.",
    signatures_stay_with_addresses:
      "Handtekeningen blijven bij dezelfde e-mailadressen.",
    address_change_effect_alias_body_keeps_signatures:
      "Regels, doorsturen en omgekeerde aliassen die je voor dit alias hebt ingesteld, worden verwijderd. Berichten aan dit adres blijven binnenkomen, nu als je primaire adres.",
    signature_alias: "Toepassen op",
    signature_placement_inherit: "Globale instelling gebruiken",
    signature_alias_conflict_error:
      "Een andere handtekening gebruikt deze alias al. Kies een andere alias.",
    spam_filtering_description:
      "Configureer hoe spam wordt gedetecteerd en beheerd.",
    import_how_it_works: "Hoe het werkt",
    regroup_conversations_title: "Gesprekken",
    regroup_conversations_label: "Geïmporteerde gesprekken opnieuw groeperen",
    regroup_conversations_description:
      "Als antwoorden uit geïmporteerde e-mail als losse berichten verschijnen, controleert Aster je e-mail opnieuw en groepeert elk antwoord bij het bijbehorende gesprek.",
    regroup_conversations_button: "Opnieuw groeperen",
    regroup_conversations_done: "Je gesprekken zijn bijgewerkt.",
    regroup_conversations_failed:
      "Je gesprekken konden niet opnieuw worden gegroepeerd. Probeer het zo meteen opnieuw.",
    import_oauth_title: "Account verbinden",
    import_oauth_description:
      "Verbind een account om al je e-mail ervan te importeren, inclusief gearchiveerde en verzonden berichten en labels. Gmail verbind je met een app-wachtwoord en Outlook door in te loggen op je account. Grote postvakken kunnen een paar dagen nodig hebben.",
    import_labels_title: "Berichten met meerdere labels",
    import_labels_description:
      "Als je andere account labels gebruikt, kan een bericht er meerdere hebben. Aster zet elk bericht in één map en voegt voor elk van zijn labels een Aster-label toe, zodat je het onder elk label terugvindt.",
    import_manual_title: "Handmatige import",
    import_manual_step_1:
      "Exporteer je e-mails van je huidige provider als MBOX-, EML- of PST-bestanden",
    import_manual_step_2:
      "Gebruik voor Gmail Google Takeout. Exporteer voor Outlook als PST of MBOX",
    import_manual_step_3:
      'Selecteer je provider hierboven en klik op "Handmatig" om je bestanden te uploaden',
    import_manual_step_4:
      "Je e-mails worden versleuteld op je apparaat voordat ze worden opgeslagen",
    import_oauth_button: "OAuth",
    import_manual_button: "Handmatig",
    import_oauth_coming_soon: "Binnenkort beschikbaar",
    connected_accounts_title: "Verbonden accounts",
    connected_accounts_fallback_name: "Gekoppeld account",
    connected_accounts_none: "Geen verbonden accounts",
    connected_accounts_last_sync: "Laatste synchronisatie: {{ time }}",
    connected_accounts_never_synced: "Nooit gesynchroniseerd",
    connected_accounts_emails: "{{ count }} e-mails",
    connected_accounts_emails_one: "{{ count }} e-mail",
    connected_accounts_syncing: "Synchroniseren...",
    connected_accounts_sync_now: "Nu synchroniseren",
    connected_accounts_disconnect: "Ontkoppelen",
    connected_accounts_error:
      "Dit gekoppelde account heeft problemen met synchroniseren. Aster Mail probeert het automatisch opnieuw.",
    connected_accounts_app_password_needed:
      "Inloggen is mislukt. Dit account vraagt om een app-wachtwoord, niet om je gewone wachtwoord.",
    connected_accounts_password_reauth_needed:
      "Inloggen is mislukt. Bewerk het account om het wachtwoord bij te werken.",
    connected_accounts_reauth_needed:
      "Klik op Opnieuw verbinden en log opnieuw in om te blijven synchroniseren.",
    connected_accounts_reconnect: "Opnieuw verbinden",
    connected_accounts_enabled: "Ingeschakeld",
    connected_accounts_disabled: "Uitgeschakeld",
    oauth_import_success: "{{ provider }}-account verbonden",
    oauth_import_error:
      "Kan je account niet verbinden: {{reason}}. Probeer het opnieuw of kies een andere provider.",
    oauth_import_loading: "Verbinden met {{ provider }}...",
    and_logic_hint:
      "Meerdere voorwaarden gebruiken EN-logica, dus alle moeten overeenkomen",
    feature_locked:
      "Dit is onderdeel van het {{plan}}-abonnement. Upgrade om het in te schakelen.",
    available_on_plan: "Beschikbaar op {{plan}} en hoger",
    carddav_locked: "Contacten importeren van CardDAV-compatibele diensten",
    contact_merge_locked: "Dubbele contacten samenvoegen",
    encrypted_export_locked:
      "Je gegevens exporteren met end-to-end-versleuteling",
    vacation_reply_locked:
      "Met afwezigheidsantwoorden kun je automatisch reageren wanneer je afwezig bent",
    catch_all_locked:
      "Catch-all ontvangt e-mails die naar elk adres op je domein worden gestuurd",
    auto_forward_locked:
      "Inkomende e-mails automatisch doorsturen naar een ander adres",
    subscription_manager_locked:
      "Beheer nieuwsbriefabonnementen en massaal uitschrijven",
    quiet_hours_locked: "Demp meldingen tijdens de uren die je kiest.",
    folder_lock_locked: "Bescherm gevoelige mappen met een extra wachtwoord",
    key_rotation_locked:
      "Stel aangepaste intervallen in voor automatische versleutelingssleutelrotatie",
    receipt_tracking_locked:
      "Automatisch aankoopgegevens extraheren uit ontvangstbewijzen per e-mail",
    mail_section: "E-mail",
    about: "Over",
    scan_qr_code_description:
      "Scan de QR-code met de authenticator-app van je keuze",
    cant_scan_enter_manually:
      "Kun je niet scannen? Voer deze code handmatig in:",
    save_backup_codes_description:
      "Bewaar deze back-upcodes op een veilige plek. Je kunt ze gebruiken om toegang te krijgen tot je account als je je authenticator-apparaat verliest.",
    two_factor_other_devices_signed_out:
      "Aster heeft je op je andere apparaten afgemeld. Meld je opnieuw aan en voer een code uit je authenticator-app in om ze weer te gebruiken.",
    copy_all_codes: "Alle codes kopiëren",
    backup_codes: "Back-upcodes",
    regenerate_backup_codes: "Back-upcodes opnieuw genereren",
    regenerate_backup_codes_description:
      "Vervangt je resterende codes door 10 nieuwe back-upcodes voor eenmalig gebruik.",
    backup_codes_regenerated: "Nieuwe back-upcodes gegenereerd",
    authenticator_or_backup_code: "Authenticator- of back-upcode",
    disable_2fa_code_hint:
      "Voer een 6-cijferige code van je authenticator-app in, of een van je back-upcodes als je je authenticator niet meer hebt.",
    rotate_encryption_keys: "Versleutelingssleutels roteren",
    key_rotation_required: "Sleutelrotatie vereist",
    forward_secrecy_protection: "Forward-secrecy-bescherming",
    keys_rotated_successfully: "Sleutels geroteerd",
    encryption_keys_updated: "Je versleutelingssleutels zijn bijgewerkt",
    current_key_age: "Huidige sleutelleeftijd",
    rotate_keys_description_manual:
      "Voer je wachtwoord in om je versleutelingssleutels te roteren.",
    rotate_keys_description_required:
      "Je versleutelingssleutels zijn toe aan rotatie. Voer je wachtwoord in om nieuwe sleutels te genereren.",
    rotating: "Roteren...",
    rotate_keys: "Sleutels roteren",
    key_rotation_prune_warning:
      "Deze rotatie verwijdert je {{count}} oudste sleutels. E-mails die alleen met die sleutels zijn versleuteld, kun je daarna niet meer openen. Dit kan niet ongedaan worden gemaakt.",
    key_rotation_prune_warning_one:
      "Deze rotatie verwijdert je oudste sleutel. E-mails die alleen met die sleutel zijn versleuteld, kun je daarna niet meer openen. Dit kan niet ongedaan worden gemaakt.",
    key_rotation_history_kept:
      "Je account bewaart je eerdere sleutels, dus de e-mail die je al hebt blijft leesbaar.",
    bulk_unsubscribe: "Bulk uitschrijven",
    senders_unsubscribed: "{{ count }} afzenders uitgeschreven",
    senders_unsubscribed_one: "{{ count }} afzender uitgeschreven",
    opened_in_browser:
      "{{ count }} gearchiveerd - handmatige bevestiging kan nodig zijn",
    could_not_unsubscribe: "{{ count }} konden niet worden uitgeschreven",
    some_messages_not_archived: "Sommige berichten zijn niet gearchiveerd",
    unsubscribing: "Uitschrijven...",
    scanning: "Scannen...",
    all_clear: "Alles in orde",
    no_subscriptions_found: "Geen abonnementen gevonden",
    add_security_key: "Beveiligingssleutel toevoegen",
    addon_limit_one_active:
      "Je hebt al een actieve opslag-add-on. Annuleer deze voordat je een nieuwe aanschaft.",
    alias_local_part_placeholder: "mijnalias",
    allowlist_tab: "Toegestaan",
    attachments_suffix: "bijlagen",
    auto_delete_spam_description:
      "Spamberichten ouder dan dit worden definitief verwijderd.",
    auto_forward_tab_label: "Automatisch doorsturen",
    billing_postal: "Postcode",
    billing_postal_placeholder: "1234 AB",
    trusted_image_domains_label: "Vertrouwde afbeeldingsdomeinen",
    trusted_image_domains_description:
      "Afbeeldingen worden automatisch geladen in geverifieerde e-mails van deze domeinen.",
    trusted_image_domains_empty:
      "Je vertrouwt nog geen domeinen. Open een e-mail met verborgen afbeeldingen om er een toe te voegen.",
    trusted_image_domains_full:
      "Je kunt maximaal {{max}} domeinen vertrouwen. Verwijder er een in Instellingen om een ander toe te voegen.",
    trusted_image_domains_remove: "{{domain}} verwijderen",
    block_remote_css_description:
      "Voorkom dat e-mails stijlbladen laden van externe servers",
    block_remote_css_label: "Externe CSS blokkeren",
    strip_exif_on_compose_label: "Afbeeldingsmetadata verwijderen",
    strip_exif_on_compose_description:
      "Verwijder EXIF- en andere metadata uit afbeeldingen voor het verzenden om je locatie en apparaatinformatie te beschermen",
    error_reports_title: "Foutrapporten",
    send_error_reports_label: "Foutrapporten versturen",
    send_error_reports_description:
      "Als er iets misgaat, verstuurt Aster Mail een kort rapport met een foutcode, de naam van de functie, het deel van de app waarin je was, de appversie en je platform. Rapporten bevatten nooit je berichten, contacten, e-mailadressen of wachtwoorden.",
    account_protection_title: "Accountbeveiliging",
    account_protection_weak: "Zwak",
    account_protection_fair: "Matig",
    account_protection_partial: "Gedeeltelijk",
    account_protection_strong: "Sterk",
    account_protection_hint_weak:
      "Je account loopt risico. Schakel nu meer beveiligingsopties in.",
    account_protection_hint_fair: "Je account heeft meer bescherming nodig.",
    account_protection_hint_partial:
      "Schakel meer opties in voor sterkere bescherming.",
    account_protection_hint_strong: "Je account is goed beveiligd.",
    account_security_percent_title: "Je accountbeveiliging is {{percent}}%",
    account_security_review_subtitle:
      "Controleer regelmatig je accountbeveiligingsinstellingen en werk je wachtwoord bij.",
    account_security_dismiss: "Sluiten",
    account_security_review_cta: "Beveiliging bekijken",
    account_security_dont_show_again: "Niet meer tonen",
    account_security_hide_title: "Beveiligingsscore verbergen?",
    account_security_hide_message:
      "De beveiligingsscore wordt niet meer weergegeven in je beveiligingsinstellingen.",
    protection_breakdown_title: "Beveiligingsdetails",
    protection_turned_on: "{{name}} staat aan.",
    security_center_recommended: "Aanbevolen acties",
    security_center_protected: "Beveiligd",
    security_center_all_clear: "Alle beveiligingen zijn ingeschakeld.",
    security_center_met_of_total:
      "{{met}} van {{total}} beveiligingen ingeschakeld",
    security_center_account: "Uw account",
    security_center_protection_score: "Beschermingsscore",
    security_center_encryption_title: "End-to-endversleuteling",
    security_center_encryption_detail:
      "Je e-mail, contacten en bestanden worden op je apparaat versleuteld voordat ze Aster bereiken.",
    security_center_identity_key: "Identiteitssleutel",
    criterion_two_factor: "Tweefactorauthenticatie",
    criterion_recovery_email: "Geverifieerd herstel-e-mailadres",
    criterion_auto_lock: "Automatisch vergrendelen",
    criterion_login_alerts: "Aanmeldingswaarschuwingen",
    criterion_forward_secrecy: "Voorwaartse geheimhouding",
    action_recommended: "Actie aanbevolen",
    two_step_verification_enabled_description:
      "Voor je account is naast je wachtwoord ook een verificatiecode vereist.",
    two_step_verification_security_key_description:
      "Aan, met een beveiligingssleutel of passkey. Je bevestigt elke aanmelding naast je wachtwoord met je sleutel.",
    two_step_verification_both_description:
      "Aan, met een authenticator-app en een beveiligingssleutel. Je bevestigt elke aanmelding naast je wachtwoord met een code of je sleutel.",
    two_step_verification_recommendation:
      "Schakel tweestapsverificatie in om je account veilig te houden, zelfs als je wachtwoord wordt gestolen.",
    no_passkeys_recommendation:
      "Voeg een passkey toe voor sneller en veiliger inloggen met de biometrie of pincode van je apparaat.",
    password_weak_recommendation:
      "Je wachtwoord kan sterker zijn. Overweeg het te wijzigen in een langer en unieker wachtwoord.",
    login_alerts_off_recommendation:
      "Schakel inlogmeldingen in om een melding te krijgen wanneer een nieuw apparaat inlogt op je account.",
    block_remote_fonts_description:
      "Voorkom dat e-mails lettertypen laden van externe servers",
    block_remote_fonts_label: "Externe lettertypen blokkeren",
    block_remote_images_description:
      "Voorkom dat e-mails afbeeldingen laden van externe servers",
    block_remote_images_label: "Externe afbeeldingen blokkeren",
    images_section_title: "Afbeeldingen",
    block_spy_pixels: "Spionpixels blokkeren",
    block_spy_pixels_description:
      "Blokkeer onzichtbare tracking-pixels in e-mails",
    block_tracking_links: "Traceerlinks opschonen",
    block_tracking_links_description:
      "Verwijder tracking-parameters uit links in e-mails",
    blocked_tab: "Geblokkeerd",
    browser_on_os: "{{browser}} op {{os}}",
    card_cvc: "CVC",
    card_expiry: "Vervaldatum",
    card_number: "Kaartnummer",
    cardholder_name: "Naam kaarthouder",
    cardholder_name_placeholder: "Jan de Vries",
    cashapp_redirect_notice:
      "Je wordt doorgestuurd naar Cash App om je betaling te voltooien",
    catch_all_disabled: "Catch-all uitgezet",
    catch_all_enabled_toast: "Catch-all aangezet",
    checkout_billing_email: "Factuuradres e-mail",
    checkout_billing_postal: "Factuurpostcode",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "Vervaldatum",
    checkout_card_number: "Kaartnummer",
    checkout_cardholder_name: "Naam kaarthouder",
    checkout_iban: "IBAN",
    checkout_method_card: "Creditcard",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Cryptovaluta",
    checkout_method_sepa: "SEPA-incasso",
    checkout_method_wallet: "Digitale portemonnee",
    checkout_pay_now: "Nu betalen",
    composing_and_replies: "Opstellen en beantwoorden",
    confirm_remove_key: "Deze beveiligingssleutel verwijderen?",
    connect_modal_description:
      "Meld je aan bij {{ provider }} om je e-mail naar Aster te importeren. De servers van Aster downloaden je berichten van {{ provider }} en versleutelen ze voordat ze worden opgeslagen.",
    connect_modal_privacy_note:
      "Aster vraagt alleen de e-mailtoegang die nodig is om je inbox te importeren, en scant of verkoopt je berichten nooit.",
    connect_modal_title: "{{provider}} verbinden",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Aanmelden met Google",
    connect_sign_in_microsoft: "Aanmelden met Microsoft",
    connect_sign_in_yahoo: "Aanmelden met Yahoo",
    connected_accounts_no_new_emails: "Geen nieuwe e-mails",
    conversation_order: "Gespreksvolgorde",
    conversation_order_description: "Volgorde van berichten in gesprekken",
    credit_task_earned: "Verdiend",
    credit_task_ios_hint_coming: "Binnenkort beschikbaar voor iOS",
    credit_task_ios_title: "Aster voor iOS",
    credit_task_refer_cta: "Uitnodigen",
    credit_task_refer_hint:
      "Verdien een percentage van elke betaling die je vriend doet zodra hij zich abonneert.",
    credit_task_refer_title: "Vrienden doorverwijzen",
    credit_type_install_android: "Android-app geinstalleerd",
    credit_type_install_desktop: "Desktop-app geinstalleerd",
    credit_type_install_ios: "iOS-app geinstalleerd",
    credit_type_refunded: "Terugbetaald",
    credit_type_spent: "Besteed",
    credit_type_clawback: "Terugvordering",
    credit_type_admin_removal: "Verwijdering",
    credit_type_crypto_overpayment: "Te veel betaald",
    credit_type_crypto_overpayment_reversal: "Terugboeking te veel betaald",
    credit_type_prepaid_switch_residual: "Planwissel",
    credit_type_prepaid_switch_residual_reversal: "Terugdraaiing planwissel",
    credits_balance_label: "Huidig saldo",
    credits_balance_note:
      "Credits worden automatisch toegepast bij je volgende verlenging",
    credits_shop_plans: "Abonnementen bekijken",
    credits_subtitle:
      "Verdien credits door de app te installeren en vrienden door te verwijzen",
    credits_title: "Aster-credits",
    crypto_cancelled_toast: "Cryptobetaling geannuleerd",
    crypto_modal_confirm: "Betaling bevestigen",
    crypto_price_unavailable:
      "Cryptoprijzen zijn niet beschikbaar voor dit abonnement. Neem contact op met support.",
    crypto_charged_in_usd: "Wordt afgerekend in USD.",
    crypto_native_continue: "Doorgaan",
    crypto_native_choose_method: "Kies hoe je wilt betalen",
    crypto_native_loading_coins: "Betaalopties laden...",
    crypto_native_on_chain: "op {{chain}}",
    crypto_native_recommended: "Aanbevolen",
    crypto_native_resume_selected: "Geselecteerd",
    crypto_native_status_underpaid: "Gedeeltelijk betaald",
    crypto_native_what_happens: "Betalingsvoortgang",
    crypto_native_stripe_option: "Betalen met stablecoin",
    crypto_native_stripe_desc:
      "USDC en andere stablecoins via onze betaalprovider",
    crypto_native_too_many_open:
      "Je hebt te veel openstaande crypto-facturen. Rond er eerst een af of annuleer er een.",
    crypto_native_daily_limit:
      "Je hebt vandaag te veel crypto-facturen aangemaakt. Probeer het later opnieuw.",
    crypto_native_invoice_title: "Betalen met {{coin}}",
    crypto_native_awaiting_body:
      "Stuur het exacte bedrag naar het adres hieronder. Deze pagina wordt automatisch bijgewerkt.",
    crypto_native_received_title: "Betaling ontvangen",
    crypto_native_received_body:
      "Het volledige bedrag is ontvangen en wordt verwerkt. Je hoeft niets meer te betalen.",
    crypto_native_send_exactly: "Stuur exact",
    crypto_native_send_remaining: "Stuur het resterende bedrag",
    crypto_native_to_address: "Naar dit adres",
    crypto_native_open_wallet: "Openen in wallet",
    crypto_native_status_processing: "Wordt verwerkt",
    crypto_native_hint_processing:
      "Deze betaling wordt verwerkt. Deze pagina werkt zichzelf bij, je hoeft niets te doen.",
    crypto_native_copy_invoice_ref: "Factuurreferentie kopiëren",
    crypto_native_no_wallet_handler:
      "Er is geen wallet-app geopend. Kopieer het adres en plak het in je wallet.",
    crypto_native_copied: "Gekopieerd naar klembord",
    crypto_native_network_warning:
      "Stuur alleen {{coin}} via het {{chain}}-netwerk. Een ander asset sturen of een ander netwerk gebruiken leidt tot verlies van je tegoed.",
    crypto_native_usd_value_label: "Te betalen bedrag",
    crypto_native_usd_total_label: "Factuurtotaal",
    crypto_native_rate_locked: "Je koers staat vast tot deze factuur verloopt.",
    crypto_native_expires_in: "Verloopt over {{time}}",
    crypto_native_status_awaiting: "Wachten op betaling",
    crypto_native_status_detected: "Betaling gedetecteerd",
    crypto_native_status_confirming: "Bevestigen ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Bevestigen",
    crypto_native_status_credited: "Betaling ontvangen",
    crypto_native_underpaid_body:
      "We hebben {{received}} van {{expected}} {{coin}} ontvangen. Stuur de resterende {{remaining}} {{coin}} naar hetzelfde adres om deze factuur af te ronden.",
    crypto_native_manual_review: "In beoordeling",
    crypto_native_manual_review_body:
      "Je betaling moet handmatig worden gecontroleerd. We schrijven het bedrag binnenkort bij.",
    crypto_native_transaction: "Transactie",
    crypto_native_refund_notice:
      "Als je meer stuurt dan het verschuldigde bedrag, komt het extra bedrag in Amerikaanse dollars op je Aster-accountsaldo.",
    crypto_native_cancel_invoice: "Deze factuur annuleren",
    crypto_native_cancel_failed:
      "Deze factuur kon niet worden geannuleerd. Probeer het opnieuw.",
    crypto_native_cancel_has_payment:
      "Voor deze factuur is al een betaling ontvangen, dus deze kan niet meer worden geannuleerd.",
    crypto_native_paid_title: "Betaling voltooid",
    crypto_native_paid_body: "Je abonnement is nu actief. Bedankt.",
    crypto_native_paid_body_addon:
      "Je opslaguitbreiding is nu actief. Bedankt.",
    crypto_native_go_to_inbox: "Naar postvak IN",
    crypto_native_view_billing: "Terug naar facturering",
    crypto_native_invoice_cancelled: "Factuur geannuleerd",
    crypto_native_expired_title: "Deze factuur is verlopen",
    crypto_native_expired_body:
      "Koersen veranderen, dus dit betaalvenster is gesloten. Start een nieuwe betaling om door te gaan.",
    crypto_native_cancelled_body:
      "Deze betaling is geannuleerd. Er is niets in rekening gebracht. Je kunt op elk moment een nieuwe betaling starten.",
    crypto_native_start_new_payment: "Nieuwe betaling starten",
    crypto_native_check_now: "Nu controleren",
    crypto_native_checking: "Bezig met controleren",
    crypto_native_check_no_change:
      "We hebben je betaling nog niet gezien, maar we blijven kijken.",
    crypto_native_check_updated: "Betaalstatus bijgewerkt: {{status}}",
    crypto_native_check_failed:
      "Het netwerk kon niet worden bereikt. Je betaling is niet beïnvloed. Probeer het zo opnieuw.",
    crypto_native_last_checked: "Laatst gecontroleerd om {{time}}",
    crypto_native_copy_amount: "Bedrag kopiëren",
    crypto_native_copy_address: "Adres kopiëren",
    crypto_native_verify_address:
      "Vergelijk voor het versturen het adres op je wallet-scherm met het adres dat hier staat. Alleen dit adres wordt voor je bestelling gevolgd.",
    crypto_native_fee_headroom:
      "Als je wallet de netwerkkosten van het ingevoerde bedrag afhaalt, tel er dan iets bij op zodat het volledige bedrag aankomt.",
    crypto_native_network_only:
      "Stuur alleen {{coin}} via het {{chain}}-netwerk",
    crypto_native_tip_unrecoverable:
      "Geld dat via een ander netwerk wordt verstuurd, is niet terug te halen.",
    crypto_native_tip_check_address:
      "Controleer het adres in je wallet voordat je verstuurt.",
    crypto_native_tip_fee:
      "Als je wallet de kosten van het bedrag aftrekt, stuur dan iets meer.",
    crypto_native_expired_do_not_send:
      "Stuur niets naar het adres op deze factuur. Bedragen die je nu stuurt, moeten handmatig worden gecontroleerd voordat ze kunnen worden bijgeschreven.",
    crypto_native_not_found: "We konden deze factuur niet vinden",
    crypto_native_unavailable: "Betaling kon niet worden geladen",
    crypto_native_unavailable_body:
      "De server kon niet worden bereikt. Controleer je verbinding en probeer het opnieuw. Je betaling is niet beïnvloed.",
    crypto_native_pending_banner: "Je hebt een cryptobetaling die nog loopt",
    crypto_native_pending_banner_action: "Betaling hervatten",
    crypto_native_pending_banner_multi:
      "Je hebt {{count}} cryptobetalingen die nog lopen",
    crypto_native_back_hint:
      "Deze factuur staat nog open. Je kunt hem op elk moment hervatten via Facturering.",
    crypto_native_scan_hint: "Scan met je wallet-app",
    crypto_native_scan_hint_address_only:
      "Scan met je wallet-app en voer daarna {{amount}} handmatig in",
    crypto_native_network_label: "Netwerk",
    crypto_native_confirmations_label: "Bevestigingen",
    crypto_native_confirmations_value: "{{current}} van {{required}}",
    crypto_native_received_label: "Tot nu toe ontvangen",
    crypto_native_invoice_ref_label: "Factuur",
    crypto_native_paying_with_label: "Betalen met",
    crypto_native_cancel_confirm_title: "Deze factuur annuleren?",
    crypto_native_cancel_confirm_body:
      "Het betaaladres wordt niet langer gecontroleerd. Stuur er na het annuleren geen tegoed meer naartoe. Je kunt op elk moment een nieuwe betaling starten.",
    crypto_native_hint_awaiting:
      "We controleren het netwerk automatisch op je transactie.",
    crypto_native_hint_detected:
      "Je transactie heeft het netwerk bereikt en wacht op opname in een blok.",
    crypto_native_hint_confirming:
      "Wachten op netwerkbevestigingen. Je abonnement wordt actief zodra ze klaar zijn.",
    crypto_native_hint_confirming_addon:
      "Wachten op netwerkbevestigingen. Je opslaguitbreiding wordt geactiveerd zodra ze binnen zijn.",
    crypto_native_hint_credited: "Bevestigd. Je abonnement is actief.",
    crypto_native_hint_credited_addon:
      "Bevestigd. Je opslaguitbreiding is actief.",
    crypto_native_time_remaining: "Resterende tijd",
    crypto_native_expiring_soon:
      "Minder dan 5 minuten over. Sluit dit venster voordat je betaling binnen is, dan kun je een nieuwe starten tegen de huidige koers.",
    crypto_native_hint_underpaid:
      "Stuur het resterende bedrag hierboven naar hetzelfde adres om deze betaling af te ronden.",
    crypto_native_hint_manual_review:
      "Ons team beoordeelt deze betaling. Je hoeft verder niets te doen.",
    crypto_native_connection_lost:
      "Verbinding verbroken. We proberen het automatisch opnieuw.",
    crypto_native_coins_unavailable:
      "De cryptobetaalopties konden niet worden geladen.",
    crypto_native_copy_tx_hash: "Transactiehash kopiëren",
    crypto_native_expiry_progress:
      "Resterende tijd voordat deze factuur verloopt",
    crypto_native_confirmations_progress: "Netwerkbevestigingen",
    crypto_modal_price: "Prijs: {{amount}}",
    crypto_summary_plan: "Abonnement",
    crypto_summary_addon: "Add-on",
    crypto_summary_length: "Duur",
    crypto_modal_title: "Betalen met cryptovaluta",
    crypto_no_renew_notice: "Dit abonnement wordt niet automatisch verlengd",
    special_offer_crypto_one_payment:
      "De korting van {{percent}}% geldt alleen voor deze betaling. Latere cryptobetalingen zijn tegen de normale prijs. Kies 12 maanden om de korting een heel jaar te krijgen.",
    crypto_paid_until: "Betaald tot {{date}} (crypto)",
    card_declined_title: "Je laatste kaartbetaling is niet gelukt",
    card_declined_insufficient_funds:
      "Je bank heeft de betaling geweigerd omdat er niet genoeg saldo was. Probeer een andere kaart of betaal hieronder met crypto.",
    card_declined_expired_card:
      "Je kaart is verlopen. Gebruik een kaart met een geldige vervaldatum of betaal hieronder met crypto.",
    card_declined_card_details:
      "Een van de kaartgegevens klopt niet. Controleer het nummer, de vervaldatum en de beveiligingscode, of betaal hieronder met crypto.",
    card_declined_card_not_supported:
      "Je bank ondersteunt deze betaling niet. Veel prepaidkaarten werken niet voor een abonnement. Probeer een debit- of creditcard of betaal hieronder met crypto.",
    card_declined_contact_bank:
      "Je bank heeft de betaling geweigerd zonder ons een reden te geven. Neem contact op met je bank of betaal hieronder met crypto.",
    card_declined_authentication_required:
      "Je bank vroeg je om de betaling goed te keuren, maar die is niet goedgekeurd. Probeer het opnieuw en keur de betaling goed als je bank erom vraagt, of betaal hieronder met crypto.",
    card_declined_try_again:
      "Je bank kon de betaling op dat moment niet verwerken. Wacht een paar minuten en probeer het opnieuw, of betaal hieronder met crypto.",
    card_declined_limit_exceeded:
      "De betaling was hoger dan de bestedingslimiet van je kaart. Vraag je bank om de limiet te verhogen, gebruik een andere kaart of betaal hieronder met crypto.",
    checkout_decline_insufficient_funds:
      "Je bank heeft de betaling geweigerd omdat er onvoldoende saldo is. Er is niets afgeschreven. Probeer een andere kaart of betaalmethode.",
    checkout_decline_expired_card:
      "Deze kaart is verlopen. Er is niets afgeschreven. Voer een geldige kaart in of kies een andere betaalmethode.",
    checkout_decline_card_details:
      "Sommige kaartgegevens komen niet overeen met wat je bank heeft. Controleer het kaartnummer, de vervaldatum, de beveiligingscode en de postcode en probeer het opnieuw.",
    checkout_decline_card_not_supported:
      "Je bank staat deze kaart niet toe voor abonnementen, en veel prepaidkaarten worden niet ondersteund. Er is niets afgeschreven. Probeer een debit- of creditcard, of een andere betaalmethode.",
    checkout_decline_contact_bank:
      "Je bank heeft de betaling geweigerd. Er is niets afgeschreven. Probeer een andere kaart of betaalmethode, of vraag je bank de betaling goed te keuren en probeer het opnieuw.",
    checkout_decline_try_again:
      "Je bank kon de betaling op dit moment niet verwerken. Er is niets afgeschreven. Wacht even en probeer het opnieuw.",
    checkout_decline_limit_exceeded:
      "Deze betaling is hoger dan de bestedingslimiet van je kaart. Er is niets afgeschreven. Vraag je bank om de limiet te verhogen, of probeer een andere kaart of betaalmethode.",
    checkout_decline_switch_card: "Betaal in plaats daarvan met een kaart",
    checkout_decline_switch_wallet:
      "Betaal in plaats daarvan met Apple Pay of Google Pay",
    checkout_decline_switch_cashapp: "Betaal in plaats daarvan met Cash App",
    checkout_decline_switch_crypto: "Betaal in plaats daarvan met crypto",
    checkout_too_many_attempts:
      "Je bank heeft meerdere pogingen geweigerd, daarom zijn betalingen voor deze checkout gepauzeerd. Er is niets afgeschreven. Sluit de checkout en probeer het later opnieuw, of betaal met crypto.",
    crypto_pay_button: "Betalen met crypto",
    crypto_pay_now: "Nu betalen",
    crypto_renew_link: "Handmatig verlengen",
    crypto_select_term:
      "Kies een looptijd. Je betaalt eenmalig in USDC en je abonnement blijft actief tot het einde van de looptijd. Het wordt niet automatisch verlengd.",
    crypto_success_toast: "Cryptobetaling geslaagd",
    crypto_term_12mo: "12 maanden",
    crypto_term_1mo: "1 maand",
    crypto_term_24mo: "24 maanden",
    crypto_term_3mo: "3 maanden",
    crypto_term_6mo: "6 maanden",
    custom_domains_suffix: "aangepaste domeinen",
    delete_domain_cooldown:
      "Nadat je dit domein hebt verwijderd, kun je het 30 dagen lang niet opnieuw toevoegen.",
    delete_domain_title: "{{domain}} verwijderen?",
    delete_domain_warning:
      "Elk adres op dit domein ontvangt geen e-mail meer zodra je het domein verwijdert. Dit kan niet ongedaan worden gemaakt.",
    desktop_bridge_description_short: "Download Aster Bridge voor je computer.",
    desktop_bridge_description:
      "Gebruik Aster met Thunderbird, Apple Mail, Outlook of elke andere IMAP/JMAP-client. Aster Bridge draait op je computer, ontsleutelt daar je e-mail en geeft die door aan je e-mailclient.",
    desktop_bridge_install_hint:
      "Aster Bridge moet geïnstalleerd zijn en actief zijn. Download het via Instellingen > Importeren en exporteren > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge is niet geopend. Controleer of het geïnstalleerd en actief is, of download het via Instellingen > Importeren en exporteren > Bridge.",
    desktop_bridge_opening: "Aster Bridge wordt geopend...",
    desktop_bridge_set_up: "{{client}} instellen",
    bridge: "Bridge",
    bridge_description: "Verbind Aster met elke IMAP- of SMTP-mailclient",
    bridge_download_windows: "Downloaden voor Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Download het installatieprogramma en start Aster Bridge op je Windows-computer.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "AppImage-, .deb- en .rpm-pakketten beschikbaar voor alle grote distributies.",
    bridge_linux_cta: "AppImage downloaden",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage",
    bridge_linux_deb_arm64_link: ".deb",
    bridge_linux_rpm_arm64_link: ".rpm",
    bridge_other_formats: "Andere indelingen",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Voor beheerde installaties met groepsbeleid",
    bridge_format_appimage_desc: "Werkt op de meeste distributies",
    bridge_format_deb_desc: "Debian, Ubuntu en afgeleiden",
    bridge_format_rpm_desc: "Fedora, RHEL en openSUSE",
    bridge_format_pacman_desc: "Arch Linux en afgeleiden",
    bridge_download_started: "Download gestart",
    bridge_download_failed: "De download is niet gestart. Probeer het opnieuw.",
    bridge_support_help_desc:
      "Installatiegidsen en antwoorden op veelgestelde vragen",
    bridge_support_discord_desc:
      "Stel je vraag aan het team en andere Aster-gebruikers",
    bridge_support_reddit_desc: "Volg aankondigingen en praat mee",
    bridge_support_github_desc: "Bekijk de broncode en meld een probleem",
    bridge_all_platforms: "Alle platforms",
    bridge_upgrade_headline:
      "Gebruik je favoriete e-mailprogramma met {{ plan }}",
    bridge_upgrade_benefit_clients:
      "En bijna elke andere e-mailapp. Als de app IMAP en SMTP ondersteunt, werkt hij met Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Draait lokaal, zodat je e-mail versleuteld blijft",
    bridge_upgrade_benefit_platforms:
      "Beschikbaar voor Windows, macOS en Linux",
    bridge_upgrade_benefit_cli:
      "Inclusief een opdrachtregelversie voor servers",
    bridge_cli_download_windows: "Windows-archief downloaden",
    bridge_cli_download_macos: "macOS-archief downloaden",
    bridge_cli_download_linux: "Linux-archief downloaden",
    bridge_cli_install_hint:
      "Download het archief voor je platform, pak het uit en verplaats het binaire bestand naar je PATH.",
    bridge_cli_install_hint_windows:
      "Download het archief, pak het uit en voeg de map toe aan je PATH.",
    bridge_cli_copy_command: "Installatieopdrachten kopiëren",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge is inbegrepen bij Star en elk hoger abonnement.",
    bridge_cli_docs_link: "Lees de opdrachtregelhandleiding",
    bridge_cli_name: "Opdrachtregel",
    bridge_cli_desc:
      "Voert dezelfde servers uit zonder venster, op een server of via SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Download de universele DMG voor Macs met Apple silicon en Intel.",
    bridge_macos_cta: "Downloaden voor macOS",
    bridge_coming_soon: "Binnenkort beschikbaar",
    bridge_info_link: "Meer informatie",
    bridge_popover_description:
      "Een lichte app die op je computer draait. Hij ontsleutelt je e-mail lokaal en maakt die beschikbaar via standaard IMAP en SMTP, zodat elke e-mailclient verbinding kan maken.",
    bridge_installations: "Verbonden installaties",
    bridge_installations_description:
      "Elke vermelding is een Bridge-app gekoppeld aan je account. Het intrekken ervan verbreekt alle e-mailclients die die installatie gebruiken.",
    bridge_installations_empty: "Geen Bridge-installaties verbonden.",
    bridge_revoke_title: "Installatie intrekken?",
    bridge_revoke_message:
      "Dit verbreekt {{ name }} en alle e-mailclients die het gebruiken. Je kunt opnieuw verbinding maken door Bridge opnieuw te koppelen.",
    bridge_revoke_all_message:
      "Dit verbreekt alle Bridge-installaties en alle e-mailclients die ze gebruiken.",
    bridge_active_now: "Nu actief",
    bridge_support_title: "Hulp nodig?",
    bridge_support_description:
      "Krijg hulp bij het instellen van Aster Bridge met je e-mailclient.",
    bridge_support_help: "Helpcentrum",
    bridge_support_discord: "Discord-community",
    bridge_support_x: "Volgen op X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Desktop-e-mailclient",
    desktop_bridge_upgrade_cta: "Upgraden naar Star",
    desktop_bridge_upgrade_description:
      "De desktopbrug is beschikbaar voor betaalde abonnees",
    desktop_bridge_upgrade_title: "Upgrade vereist",
    dev_active_count: "{{count}} actief",
    dev_checking: "Controleren...",
    dev_databases_count_one: "{{count}} database",
    dev_databases_count_other: "{{count}} databases",
    dev_days_ago: "{{count}} dag(en) geleden",
    dev_encryption_label: "Versleuteling:",
    dev_hours_ago: "{{count}} uur geleden",
    dev_key_exchange_label: "Sleuteluitwisseling",
    dev_keys_count: "{{count}} sleutels",
    dev_keys_count_one: "{{count}} sleutel",
    dev_less_than_one_hour: "Minder dan een uur geleden",
    dev_loaded_ago: "Geladen {{time}} geleden",
    dev_minutes_ago: "{{count}} minuten geleden",
    dev_none: "Geen",
    dev_none_registered: "Geen geregistreerd",
    dev_password_kdf_label: "Wachtwoord-KDF:",
    dev_seconds_ago: "{{count}} seconden geleden",
    dev_signatures_label: "Handtekeningen:",
    dev_unavailable: "Niet beschikbaar",
    dev_unknown: "Onbekend",
    dev_unregistered: "Niet geregistreerd",
    dev_unsupported: "Niet ondersteund",
    disconnect_button: "Verbinding verbreken",
    disconnect_confirm:
      "Dit account ontkoppelen? Gesynchroniseerde e-mails van dit account blijven in je inbox, tenzij je ervoor kiest ze te verwijderen.",
    disconnect_delete_messages_label:
      "Alle gesynchroniseerde berichten verwijderen",
    disconnect_delete_messages_label_count:
      "Ook de {{ count }} geïmporteerde e-mails verwijderen",
    disconnect_delete_messages_label_count_one:
      "Ook de {{ count }} geïmporteerde e-mail verwijderen",
    disconnect_success: "Account verbroken",
    disconnect_deleted_success:
      "Account verbroken, {{ count }} e-mails verwijderd",
    disconnect_deleted_success_one:
      "Account verbroken, {{ count }} e-mail verwijderd",
    disconnect_title: "Account ontkoppelen",
    discount_first_month: "Eerste maand",
    discount_first_year: "Eerste jaar",
    dkim_rotated:
      "DKIM-sleutel vernieuwd. Voeg het nieuwe DNS-record hieronder toe bij je registrar.",
    dkim_rotated_warning_body:
      "Werk je DNS-records bij om de nieuwe DKIM-sleutel te activeren. E-mails kunnen worden geweigerd totdat de DNS is bijgewerkt.",
    dkim_rotated_warning_title: "DNS-update vereist",
    domain_pending_hint:
      "Klik op Doorgaan met instellen om je DNS-records te configureren en je domein te verifiëren.",
    domain_placeholder: "voorbeeld.nl",
    downgrade_scheduled:
      "Downgrade gepland voor het einde van de huidige periode",
    email_aliases_suffix: "e-mailaliassen",
    email_label: "E-mail",
    encrypted_storage_suffix: "versleutelde opslag",
    error_tip_dkim:
      "Het ondertekeningsrecord is lang. Zorg ervoor dat je de volledige waarde plakt zonder dat er iets wordt afgekapt.",
    error_tip_dmarc:
      "Sommige DNS-providers voegen je domein zelf toe. Gebruik alleen _dmarc als host, niet _dmarc.jouwdomein.com.",
    error_tip_mx: "Voeg de vereiste MX-records toe aan je DNS",
    error_tip_spf:
      "Als er al een SPF-record bestaat, voeg het dan samen met het record hierboven. Twee SPF-records heffen elkaar op.",
    error_tip_txt: "Voeg het vereiste TXT-verificatierecord toe aan je DNS",
    export_cancel: "Exporteren annuleren",
    export_cancelled_partial_saved:
      "Exporteren geannuleerd. Gedeeltelijk bestand bewaard in {{ location }}.",
    export_complete_bytes: "Geschreven: {{bytes}}",
    export_complete_errors:
      "{{ count }} bericht(en) konden niet worden geëxporteerd.",
    export_complete_skipped_undecryptable:
      "{{ count }} bericht(en) konden niet worden ontsleuteld en ontbreken in dit archief.",
    export_complete_skipped_attachments:
      "{{ count }} bijlage(n) konden niet worden ontsleuteld en ontbreken in dit archief.",
    export_complete_changed_attachments:
      "{{ count }} bijlagen komen niet overeen met de bestanden die met de berichten zijn verzonden, maar zijn wel in dit archief opgenomen.",
    export_complete_errors_in_mbox_hint:
      "Sommige berichten konden niet worden geexporteerd",
    export_complete_location: "Opgeslagen op: {{location}}",
    export_complete_summary: "{{count}} van {{total}} berichten geëxporteerd.",
    export_description: "Exporteer je e-mails naar een lokaal bestand",
    export_destination_chosen: "Bestemming: {{location}}",
    export_destination_fallback_notice:
      "Je browser kan niet rechtstreeks op schijf opslaan, dus de export wordt als één bestand gedownload zodra hij klaar is.",
    export_destination_pick_file: "Bestand kiezen",
    export_destination_pick_folder: "Map kiezen",
    export_error_no_messages_match:
      "Geen berichten komen overeen met je exportcriteria",
    export_error_no_vault:
      "Je versleutelingskluis is vergrendeld. Log opnieuw in om te exporteren.",
    export_error_write_partial:
      "De export is vroegtijdig gestopt. Je bestand bevat de berichten die tot nu toe zijn geëxporteerd.",
    export_error_write_fatal:
      "Kan niet naar de gekozen locatie schrijven, dus de export is gestopt.",
    export_format_eml_hint:
      "Afzonderlijke .eml-bestanden, compatibel met de meeste e-mailclients",
    export_format_eml_name: "EML-bestanden",
    export_format_mbox_hint:
      "Enkel MBOX-bestand, compatibel met Thunderbird en andere clients",
    export_format_mbox_name: "MBOX-bestand",
    export_progress_bytes_written: "{{bytes}} geschreven",
    export_progress_working: "Je export wordt voorbereid.",
    export_progress_current_folder: "Huidige map: {{folder}}",
    export_progress_eta: "Nog ongeveer {{duration}}",
    export_progress_messages: "{{processed}} van {{total}} berichten",
    export_rate_limited_paused:
      "Exporteren gepauzeerd vanwege snelheidslimiet - wordt automatisch hervat",
    export_reauth_failed: "Onjuist wachtwoord. Probeer het opnieuw.",
    export_step_verify_title: "Bevestig dat jij het bent",
    export_verify_description:
      "Bevestig je accountwachtwoord om de export voor te bereiden.",
    export_verify_submit: "Verifiëren",
    export_security_section_title: "Verificatie vereist",
    export_security_password_row_title: "Accountwachtwoord en 2FA",
    export_security_password_row_body:
      "Je bevestigt je wachtwoord, en je authenticatorcode als 2FA is ingeschakeld, vóór elke export.",
    export_security_vault_row_title: "Wachtwoordcontrole op dit apparaat",
    export_security_vault_row_body:
      "Aster Mail controleert je wachtwoord op dit apparaat voordat je e-mail voor de export wordt ontsleuteld.",
    export_security_vault_row_help:
      "Deze controle gebeurt alleen op dit apparaat. Het is hetzelfde wachtwoord waarmee je inlogt, en het ontgrendelt hier ook je versleutelingssleutels.",
    export_security_required_badge: "Vereist",
    export_security_password_required_tip:
      "Je kunt deze stap niet overslaan. Elke export vraagt om je wachtwoord, en om je authenticatiecode als 2FA aanstaat.",
    export_security_vault_required_tip:
      "Je kunt deze controle niet overslaan. De export blijft vergrendeld tot je wachtwoord op dit apparaat klopt.",
    domain_empty_address_prefix: "jij",
    plan_features_see_other_plans: "Functies van andere abonnementen bekijken",
    export_reauth_prompt:
      "Voer je accountwachtwoord in om je gegevens te exporteren.",
    export_reauth_submit: "Verifiëren",
    export_scope_contacts_body:
      "Adresboek geëxporteerd als vCard 4.0 (te importeren in Apple, Google, Thunderbird enzovoort) plus volledige JSON.",
    export_scope_mail_help:
      "MBOX bundelt alle berichten in één bestand; .EML slaat elk bericht apart op. Beide formaten werken met de meeste desktop-mailclients.",
    export_scope_contacts_title: "Contacten",
    export_scope_date_range: "Datumbereik",
    export_scope_date_from: "Van datum",
    export_scope_date_to: "Tot datum",
    export_scope_empty_warning:
      "Selecteer ten minste een item om te exporteren",
    export_scope_folders_label: "Mappen",
    export_scope_labels_label: "Labels",
    export_scope_mail_body:
      "Al je berichten en bijlagen in het standaard MBOX- of .eml-formaat.",
    export_scope_mail_title: "E-mail",
    export_scope_preset_all: "Alles",
    export_scope_preset_custom: "Aangepast",
    export_scope_settings_body:
      "Aliassen, handtekeningen, sjablonen, e-mailregels, geblokkeerde en toegestane afzenders, mappen en andere accountgegevens.",
    export_scope_contacts_help:
      "vCard 4.0 is het universele contactformaat dat de meeste apps direct importeren. Het extra JSON-bestand bewaart velden die vCard niet kan opslaan.",
    export_scope_settings_title: "Instellingen en regels",
    export_start_button: "Exporteren starten",
    export_step_complete_title: "Export voltooid",
    export_step_incomplete_title: "Export niet voltooid",
    export_incomplete_summary:
      "{{ count }} van {{ total }} berichten geëxporteerd voordat de export stopte.",
    export_progress_messages_unknown_total:
      "{{processed}} berichten geëxporteerd",
    export_complete_summary_unknown_total:
      "{{ count }} berichten geëxporteerd.",
    export_incomplete_summary_unknown_total:
      "{{ count }} berichten geëxporteerd voordat de export stopte.",
    export_incomplete_partial_saved:
      "Je bestand bevat de berichten die tot nu toe zijn geëxporteerd.",
    export_complete_data_only: "Je export is klaar.",
    export_step_destination_title: "Bestemming",
    export_step_format_title: "Formaat",
    export_step_progress_title: "Voortgang",
    export_step_reauth_title: "Bevestig je wachtwoord",
    export_step_scope_title: "Bereik",
    export_title: "E-mail exporteren",
    export_warning_body:
      "Het geëxporteerde bestand bevat je berichten in onversleutelde vorm. Alles wat bestanden op deze computer leest, inclusief cloudsynchronisatie (OneDrive, iCloud, Dropbox), kan het lezen. Sla het op een locatie op die niet wordt gesynchroniseerd.",
    export_warning_confirm: "Ik begrijp het",
    export_warning_title: "Voordat je verdergaat",
    external_accounts_tab: "Externe accounts",
    f_auto_forward: "Automatisch doorsturen",
    f_e2ee: "End-to-end versleuteling",
    f_folder_lock: "Mapvergrendeling",
    f_tracker_protection_long: "Geavanceerde trackerbeveiliging",
    f_zero_knowledge: "Zero-access architectuur",
    failed_create_import_job:
      "Kan je import niet starten. Probeer het opnieuw. Je bestaande e-mails zijn veilig.",
    failed_to_load_allowlist:
      "Kan je toelatingslijst niet laden. Probeer het opnieuw.",
    failed_to_load_blocklist:
      "Kan je blokkeerlijst niet laden. Probeer het opnieuw.",
    feature_tracker_protection: "Trackerbeveiliging",
    ghost_alias_active: "Actief",
    ghost_alias_expire_now: "Nu laten verlopen",
    ghost_alias_expire_confirm_title: "Deze ghost-alias laten verlopen?",
    ghost_alias_expire_confirm_message_named:
      "Nadat {{address}} is verlopen, kun je het niet meer herstellen. De respijtperiode loopt tot {{date}}.",
    delete_aliases_confirmation_count:
      "{{count}} aliassen verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_alias_confirmation_named:
      "{{address}} verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_address_confirmation_named:
      "{{address}} verwijderen? Dit kan niet ongedaan worden gemaakt.",
    alias_directory_delete_title: "Directory verwijderen",
    alias_directory_delete_message:
      "De directory {{address}} verwijderen? E-mail aan nieuwe adressen met dit patroon komt niet meer aan. Aliassen die deze directory al heeft aangemaakt, blijven werken.",
    ghost_alias_expire_confirm_message:
      "Nadat deze alias is verlopen, kun je hem niet meer herstellen. De respijtperiode loopt tot {{date}}.",
    ghost_alias_max_extension_toast:
      "Dit tijdelijke alias heeft de maximale levensduur van 90 dagen al bereikt en kan niet verder worden verlengd.",
    ghost_alias_expired_grace: "Verlopen (respijtperiode)",
    ghost_alias_expires_in: "Verloopt over {{ days }} dag(en)",
    ghost_alias_extend: "Verlengen",
    ghost_alias_grace_until: "Respijtperiode tot {{date}}",
    ghost_aliases_description:
      "Tijdelijke e-mailadressen die automatisch verlopen",
    ghost_aliases_empty:
      "Nog geen ghost-aliassen. Gebruik Ghost-modus tijdens het opstellen om er een te maken.",
    ghost_aliases_compose_cta: "Opstellen met Ghost-modus",
    ghost_aliases_this_month: "Deze maand: {{count}}",
    ghost_aliases_usage_tip: "{{current}} van {{max}} ghost-aliassen gebruikt",
    ghost_aliases_title: "Tijdelijke aliassen",
    import_delete_confirm_description:
      "Hiermee worden alle e-mails verwijderd die door deze taak zijn geïmporteerd. Je kunt ze later opnieuw importeren, en er wordt dan niets overgeslagen. Dit kan niet ongedaan worden gemaakt.",
    import_delete_confirm_title: "Import verwijderen",
    import_folder_prep_status: "Mappen voorbereiden... ({{done}}/{{total}})",
    import_source_csv: "CSV",
    import_source_eml: "EML-bestanden",
    import_source_gmail: "Gmail",
    import_source_mbox: "MBOX-bestand",
    import_source_outlook: "Outlook",
    import_source_pst: "PST-bestand",
    import_stage_cancel: "Import annuleren",
    import_stage_importing_emails: "E-mails importeren...",
    import_stage_setting_up_folders: "Mappen instellen...",
    import_status_cancelled: "Geannuleerd",
    import_status_completed: "Voltooid",
    import_status_failed: "Mislukt",
    import_status_pending: "In behandeling",
    import_status_processing: "Verwerken",
    instructions_for_provider: "Instructies voor {{provider}}",
    invoice_status_disputed: "Betwist",
    invoice_status_draft: "Concept",
    invoice_status_failed: "Mislukt",
    invoice_status_open: "Openstaand",
    invoice_status_paid: "Betaald",
    invoice_status_pending: "In behandeling",
    invoice_status_refunded: "Terugbetaald",
    invoice_status_reversed: "Teruggedraaid",
    invoice_status_uncollectible: "Oninbaar",
    invoice_status_void: "Ongeldig",
    invoice_status_voided: "Geannuleerd",
    key_name_placeholder: "Mijn beveiligingssleutel",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "Gecached",
    key_source_dane: "DANE",
    key_source_keyserver: "Openbare sleutelserver",
    key_source_unknown: "Onbekend",
    key_source_aster: "Aster Mail",
    key_source_wkd: "WKD",
    last_used: "Laatst gebruikt",
    mail_rules_suffix: "e-mailregels",
    n_minutes: "{{count}} minuten",
    n_skipped: "{{count}} overgeslagen",
    name_your_key: "Beveiligingssleutel benoemen",
    navigation_panel: "Navigatiepaneel",
    need_help_link: "Hulp nodig?",
    never_used: "Nooit gebruikt",
    newest_first: "Nieuwste eerst",
    no_security_keys: "Geen beveiligingssleutels geregistreerd",
    security_keys_desktop_note:
      "Beveiligingssleutels kunnen worden toegevoegd in de Aster-webapp op app.astermail.org. Je kunt bestaande sleutels hier nog steeds bekijken en verwijderen.",
    passkeys_desktop_note:
      "Toegangssleutels kunnen worden toegevoegd in de Aster-webapp op app.astermail.org. Je kunt bestaande toegangssleutels hier nog steeds bekijken en verwijderen.",
    passkeys_open_in_browser: "Openen in browser",
    app_lock_pin: "PIN-vergrendeling",
    app_lock_pin_description:
      "Vraagt om een pincode voordat Aster Mail in deze browser wordt getoond. De vergrendeling verbergt je e-mail voor andere mensen die dit apparaat gebruiken, maar versleutelt de hier opgeslagen gegevens niet.",
    app_lock_choose_digits: "Kies PIN-lengte",
    app_lock_digits_4: "4 cijfers",
    app_lock_digits_6: "6 cijfers",
    app_lock_digits_8: "8 cijfers",
    app_lock_set_pin: "PIN instellen",
    app_lock_confirm_pin: "PIN bevestigen",
    app_lock_pin_mismatch: "PINs komen niet overeen. Probeer opnieuw.",
    app_lock_enabled_toast: "App-vergrendeling ingeschakeld",
    app_lock_disabled_toast: "App-vergrendeling uitgeschakeld",
    app_lock_change_pin: "PIN wijzigen",
    app_lock_enter_to_disable:
      "Voer je PIN in om de vergrendeling uit te schakelen",
    app_lock_enter_to_change: "Voer je huidige PIN in om door te gaan",
    app_lock_wrong_pin: "Onjuiste PIN",
    app_lock_locked_out_for:
      "Te veel pogingen. Probeer het over {{s}}s opnieuw.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Geavanceerde bescherming voor journalisten, activisten en accounts met een hoog risico.",
    vanguard_info:
      "Aster Vanguard voegt extra bescherming toe voor journalisten, activisten, advocaten en iedereen met een hoger risico. Het bevat een PIN-appvergrendeling en de blokkeringsmodus.",
    vanguard_active: "Vanguard actief",
    vanguard_learn_more: "Meer informatie",
    vanguard_enable: "Vanguard inschakelen",
    vanguard_disable: "Vanguard uitschakelen",
    vanguard_requires_nova: "Vereist Nova-abonnement of hoger",
    vanguard_upgrade_cta: "Upgraden naar Nova",
    vanguard_what_you_get: "Wat je krijgt:",
    vanguard_feature_app_lock: "PIN-appvergrendeling",
    vanguard_feature_app_lock_desc:
      "Vergrendel de app met een PIN als je weggaat",
    vanguard_feature_enhanced_monitoring: "Verbeterde beveiligingsmonitoring",
    vanguard_feature_enhanced_monitoring_desc:
      "Aanvullende beveiliging voor je account",
    vanguard_confirm_disable_title: "Aster Vanguard uitschakelen?",
    vanguard_confirm_disable_desc:
      "Je PIN-appvergrendeling wordt verwijderd en de andere Vanguard-beveiligingen worden uitgeschakeld. Je kunt Vanguard op elk moment weer inschakelen.",
    vanguard_enabled_toast: "Aster Vanguard ingeschakeld",
    vanguard_disabled_toast: "Aster Vanguard uitgeschakeld",
    lockdown_title: "Blokkeringsmodus",
    lockdown_description:
      "Blokkeert externe inhoud, verbergt meldingsvoorbeelden, pauzeert realtime synchronisatie en voorkomt dat links worden geopend. Je kunt links nog steeds kopiëren.",
    lockdown_active: "Blokkeringsmodus actief",
    lockdown_enable: "Blokkeringsmodus inschakelen",
    lockdown_disable: "Blokkeringsmodus uitschakelen",
    lockdown_enabled_toast: "Blokkeringsmodus ingeschakeld",
    lockdown_disabled_toast: "Blokkeringsmodus uitgeschakeld",
    lockdown_confirm_disable_title: "Blokkeringsmodus uitschakelen?",
    lockdown_confirm_disable_desc:
      "Externe inhoud, links en meldingsvoorbeelden werken weer. Je kunt de blokkeringsmodus op elk moment weer inschakelen.",
    lockdown_notification_generic: "Nieuw bericht",
    lockdown_content_blocked_note: "Blokkeringsmodus actief",
    lockdown_link_warning_title: "Externe link openen",
    lockdown_link_warning_body: "Hiermee wordt je IP-adres bekend bij:",
    lockdown_info:
      "De blokkeringsmodus voorkomt dat e-mails die je leest contact maken met andere servers. Externe afbeeldingen, lettertypen en stijlen worden niet geladen, meldingen tonen geen inhoud en realtime synchronisatie is gepauzeerd. Links worden niet geopend, maar je kunt ze kopiëren.",
    lockdown_badge: "Blokkering",
    lockdown_must_disable_first:
      "Schakel eerst de blokkeringsmodus uit om Vanguard uit te schakelen.",
    oauth_folders_error:
      "Kan het instellen van je mappen niet voltooien. Probeer het opnieuw.",
    oauth_folders_partial: "{{count}} mappen konden niet worden aangemaakt",
    oauth_folders_partial_one: "{{count}} map kon niet worden aangemaakt",
    oauth_folders_ready: "Mappen gesynchroniseerd",
    oauth_reason_account_creation_failed:
      "Kan het instellen van je gekoppelde account niet voltooien. Probeer het opnieuw.",
    oauth_reason_email_not_found:
      "Kan je e-mailadres niet ophalen bij de provider. Probeer het opnieuw. Blijft het mislukken, gebruik dan de handmatige IMAP-optie.",
    oauth_reason_session_expired:
      "De aanmeldsessie is verlopen. Probeer het opnieuw.",
    oauth_reason_wrong_account:
      "De verbinding is gestart vanuit een ander Aster Mail-account. Meld u aan met dat account en probeer het opnieuw.",
    oauth_reason_encryption_error:
      "Kan de verbinding niet beveiligen. Probeer het opnieuw. Als het probleem aanhoudt, neem dan contact op met hello@aster.me.",
    oauth_reason_expired_state:
      "De verbindingslink is verlopen. Begin opnieuw om opnieuw te verbinden.",
    oauth_reason_internal_error:
      "Er is iets misgegaan op de server. Probeer het zo meteen opnieuw.",
    oauth_reason_invalid_provider:
      "Deze provider wordt niet herkend. Kies een ondersteunde provider uit de lijst.",
    oauth_reason_invalid_state:
      "De verbindingssessie is niet meer geldig. Begin opnieuw om opnieuw te verbinden.",
    oauth_reason_missing_code:
      "De aanmelding is aan de kant van de provider niet voltooid. Probeer het opnieuw.",
    oauth_reason_missing_state:
      "Het verbindingsverzoek kon niet worden geverifieerd. Begin opnieuw en probeer het nog eens.",
    oauth_reason_provider_denied:
      "De andere provider heeft de verbinding niet geaccepteerd. Probeer opnieuw te verbinden of controleer het account bij die provider.",
    oauth_reason_provider_not_configured:
      "Deze provider is nog niet ingesteld in Aster. Neem voor hulp contact op met hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "De verbinding is niet voltooid. Probeer het opnieuw. Je andere accounts zijn ongewijzigd.",
    oauth_reason_unknown: "Er is iets misgegaan. Probeer het opnieuw.",
    oauth_setting_up_folders: "Mappen instellen...",
    oldest_first: "Oudste eerst",
    or_pay_with_card: "Of betalen met kaart",
    finish_plan_setup_title: "Rond het instellen van je {{plan}}-abonnement af",
    finish_plan_setup_message:
      "Je hebt het afrekenen gesloten voordat je betaalde. Je account blijft op het gratis abonnement tot je klaar bent.",
    finish_plan_setup_action: "Instellen afronden",
    yearly_switch_title:
      "Stap over op jaarlijks en bespaar {{amount}} per jaar",
    yearly_switch_body:
      "Je betaalt nu {{monthly}} per maand. Met het jaarabonnement komt dat neer op {{yearly_monthly}} per maand, en je volgende factuur wordt aangepast voor de periode die je al hebt betaald.",
    yearly_switch_action: "Overstappen op jaarlijks",
    win_back_offer_title: "Je {{discount}} staat klaar",
    win_back_offer_expires_today:
      "Vandaag is de laatste dag om hem te gebruiken.",
    win_back_offer_expires_tomorrow: "Hij loopt morgen af.",
    win_back_offer_expires_in: "Hij loopt over {{days}} dagen af.",
    win_back_offer_auto_applied:
      "De korting staat al op je account, dus die wordt bij het afrekenen toegepast. Code {{code}}.",
    win_back_offer_action: "Kies een abonnement",
    payment_processing_delayed:
      "Betaalverwerking wordt vertraagd. Controleer je betaalmethode.",
    pdf: "PDF",
    per_two_years: "per twee jaar",
    plan_f_alias_avatars: "Alias-avatars",
    plan_f_mail_rules: "{{value}} e-mailfilters en regels",
    plan_f_signed_in_accounts: "Aangemelde accounts",
    plan_f_tracker_protection: "Trackerbeveiliging",
    promo_forever: "Van toepassing voor de hele abonnementsperiode",
    promo_once_reverts:
      "Geldt alleen voor je {{period}}, daarna weer {{price}}{{interval}}",
    promo_then_reverts:
      "Daarna terug naar {{price}}{{interval}} na {{months}} maanden",
    provider_cf_add_mx:
      "Klik op Add Record, selecteer MX, stel de prioriteit in en plak de onderstaande waarden",
    provider_cf_add_record: "Record toevoegen in Cloudflare",
    provider_cf_add_txt_record: "TXT-record toevoegen in Cloudflare",
    provider_cf_login: "Log in bij het Cloudflare-dashboard",
    provider_cf_save: "Opslaan in Cloudflare",
    provider_cf_select_domain: "Selecteer je domein in Cloudflare",
    provider_gd_add_mx:
      "Klik op Add, selecteer MX, stel de prioriteit in en voer de onderstaande waarden in",
    provider_gd_add_record: "Record toevoegen in GoDaddy",
    provider_gd_add_txt: "TXT-record toevoegen in GoDaddy",
    provider_gd_login: "Log in bij je GoDaddy-account",
    provider_gd_manage_dns: "DNS beheren in GoDaddy",
    provider_gd_save: "Opslaan in GoDaddy",
    provider_nc_add_mx:
      "Klik op Add New Record, selecteer MX, stel de prioriteit in en voer de onderstaande waarden in",
    provider_nc_add_record: "Record toevoegen in Namecheap",
    provider_nc_add_txt: "TXT-record toevoegen in Namecheap",
    provider_nc_advanced_dns: "Geavanceerde DNS in Namecheap",
    provider_nc_login: "Log in bij je Namecheap-account",
    provider_nc_save: "Opslaan in Namecheap",
    reading_and_conversations: "Lezen en gesprekken",
    record_not_detected:
      "Kan dit DNS-record nog niet vinden. Het kan een paar minuten duren voordat wijzigingen zijn verspreid, dus kijk zo nog eens.",
    academic_discount_title: "Studenten- en journalistenkorting",
    academic_discount_description:
      "30% korting op individuele abonnementen voor geverifieerde studenten en journalisten.",
    academic_intro:
      "Verifieer je academische e-mailadres en ontvang een persoonlijke kortingscode van 30% voor de abonnementen Star, Nova en Supernova.",
    academic_email_placeholder: "jij@universiteit.edu",
    academic_send_verification: "Verificatie versturen",
    academic_sending: "Versturen...",
    academic_verification_sent:
      "Verificatiemail verstuurd. Controleer je academische inbox.",
    academic_pending_title: "Verificatie in behandeling",
    academic_pending_description:
      "We hebben een verificatielink naar je academische e-mail gestuurd. De link verloopt over 24 uur.",
    academic_resend: "E-mail opnieuw versturen",
    academic_resend_cooldown: "Opnieuw versturen over {{ seconds }} s",
    academic_code_ready_title: "Je kortingscode",
    academic_use_at_checkout:
      "De code wordt bij het afrekenen automatisch toegepast. Je kunt hem ook handmatig invoeren.",
    academic_terms:
      "30% korting gedurende 12 maanden op individuele abonnementen. Verzilver binnen 90 dagen.",
    academic_verified_toast:
      "Academische e-mail geverifieerd. Je kortingscode staat klaar.",
    academic_failed_toast:
      "Je e-mailadres kon niet worden geverifieerd. De link is mogelijk verlopen. Vraag een nieuwe aan.",
    academic_invalid_email:
      "Gebruik een academisch e-mailadres, bijvoorbeeld een adres dat eindigt op .edu of .ac.uk. Gebruikt je universiteit een ander domein, neem dan contact op met support.",
    academic_email_in_use:
      "Dit academische e-mailadres wordt al gebruikt voor een korting.",
    academic_request_failed:
      "De verificatiemail kon niet worden verstuurd. Probeer het opnieuw.",
    academic_copy_failed: "De code kon niet worden gekopieerd.",
    academic_captcha_required: "Voltooi de captcha-uitdaging.",
    academic_captcha_unavailable:
      "Aster Mail kan je aanvraag nu niet verifiëren. Probeer het later opnieuw of vraag de korting aan via het web.",
    academic_too_many_attempts:
      "Je hebt te veel verificatieaanvragen verstuurd. Probeer het later opnieuw.",
    academic_no_pending_request:
      "Je verificatieaanvraag staat niet meer open. Voer je academische e-mailadres opnieuw in.",
    academic_journalist_hint:
      "Journalist? Neem contact op met support met je perskaart om je code te ontvangen.",
    refer_a_friend: "Vriend doorverwijzen",
    referral_email_body:
      "Hoi,\n\nik gebruik Aster Mail nu een tijdje en het bevalt me erg goed. Je e-mail wordt versleuteld opgeslagen met sleutels die alleen jij hebt, dus de beheerders kunnen je mailbox niet lezen.\n\nWil je het proberen, dit is mijn uitnodigingslink:\n\n{{ referral_link }}\n\nWe krijgen allebei {{ amount }} extra opslag zodra jij het gaat gebruiken, dus jij hebt er ook wat aan.\n\nGroeten",
    referral_email_subject: "Probeer Aster Mail eens",
    referral_how_it_works: "Hoe het werkt",
    referral_loading_contacts: "Contacten laden...",
    referral_no_contacts: "Geen contacten gevonden. Voeg eerst contacten toe.",
    referral_rewards: "Beloningen",
    referral_step_earn:
      "Jullie krijgen allebei {{ amount }} extra opslag, tot {{ max }}.",
    referral_step_share:
      "Deel je uitnodigingslink met vrienden, familie of collega's.",
    referral_step_signup:
      "Zij maken een account aan met jouw link en gaan het gebruiken.",
    registered: "Geregistreerd",
    remote_image_loading: "Externe afbeeldingen laden",
    remote_image_loading_description:
      "Kies wanneer externe afbeeldingen worden geladen",
    remote_images_always: "Altijd laden",
    remote_images_ask: "Vragen",
    remote_images_never: "Nooit laden",
    image_cache_label: "Geladen afbeeldingen op dit apparaat bewaren",
    image_cache_description:
      "Bewaart de afbeeldingen die je laadt versleuteld op dit apparaat, zodat het opnieuw openen van een bericht niets naar de afzender stuurt.",
    image_prefetch_label: "Afbeeldingen laden bij binnenkomst van e-mail",
    image_prefetch_description:
      "Haalt afbeeldingen via Aster op zodra nieuwe e-mail dit apparaat bereikt, zodat afzenders niet kunnen zien wanneer je die opent.",
    image_prefetch_unavailable:
      "Beschikbaar wanneer externe afbeeldingen automatisch laden en bewaarde afbeeldingen aan staan.",
    image_cache_clear_label: "Bewaarde afbeeldingen",
    image_cache_clear_description:
      "Verwijdert alle afbeeldingen die op dit apparaat zijn bewaard.",
    image_cache_clear_button: "Wissen",
    image_cache_cleared: "Bewaarde afbeeldingen gewist",
    remove_key: "Sleutel verwijderen",
    rotate_dkim_description:
      "Roteer je DKIM-sleutel om de beveiliging te verbeteren. Je moet je DNS-records bijwerken na de rotatie.",
    rotate_dkim_key: "DKIM-sleutel roteren",
    rotate_label: "Roteren",
    rotate_dkim_description_managed:
      "Genereer een nieuwe DKIM-ondertekeningssleutel. Aster Mail werkt de DNS-record voor je bij.",
    rotate_dkim_confirm_title: "DKIM-sleutel roteren?",
    rotate_dkim_confirm_managed:
      "Aster Mail maakt een nieuwe DKIM-sleutel voor {{domain}} en werkt het DNS-record voor je bij. Je hoeft niets te wijzigen.",
    rotate_dkim_confirm_manual:
      "Aster Mail maakt een nieuwe DKIM-sleutel voor {{domain}} en ondertekent je e-mail er direct mee. Voeg het nieuwe TXT-record toe bij je DNS-provider. Totdat je het publiceert, kunnen DKIM-controles op de e-mail die je verstuurt mislukken.",
    dkim_rotated_auto_published:
      "DKIM-sleutel geroteerd. Aster Mail heeft het DNS-record voor je bijgewerkt.",
    security_key_registered: "Beveiligingssleutel geregistreerd",
    security_key_removed: "Beveiligingssleutel verwijderd",
    security_keys: "Beveiligingssleutels",
    security_keys_description:
      "Gebruik fysieke beveiligingssleutels of toegangssleutels om in te loggen",
    select_color: "Kleur {{name}} selecteren",
    send_referral_to_contacts: "Alle contacten mailen",
    show_signature_separator: "Handtekeningscheider",
    show_signature_separator_description:
      "Voeg een '--' scheidingslijn toe boven je handtekening in uitgaande e-mails.",
    show_aster_branding: "Aster-branding tonen",
    show_aster_branding_description:
      "Toon Verzonden met Aster Mail in je e-mails",
    show_aster_branding_free_note:
      "Aster-branding is vereist voor gratis accounts",
    sidebar_width: "Zijbalkbreedte",
    sidebar_width_description: "Breedte van de e-maillijstzijbalk",
    smtp_host_placeholder: "smtp.voorbeeld.nl",
    spam_filter_enabled: "Spamfilter aanzetten",
    spam_filter_enabled_description:
      "Verplaats vermoedelijke spam automatisch naar de spammap",
    spam_settings_load_failed:
      "Je spaminstellingen zijn niet geladen, dus deze waarden komen mogelijk niet overeen met je account.",
    dev_mode_needs_unlock:
      "Ontgrendel je kluis om de ontwikkelaarsmodus te wijzigen.",
    translate_languages_keep_one: "Houd minstens één taal voor vertaling.",
    spam_sensitivity_description: "Gevoeligheid van de spamfilter aanpassen",
    status_active: "Actief",
    status_dns_pending: "DNS in behandeling",
    status_suspended: "Opgeschort",
    status_verifying: "Verifiëren",
    stop_sync_description:
      "De synchronisatie stoppen? E-mails die al zijn geïmporteerd, blijven in je mailbox.",
    stop_sync_title: "Synchronisatie stoppen",
    storage_format_ipfs_hint:
      "Privé-IPFS slaat je versleutelde bestanden op basis van hun inhoudshash op de eigen servers van Aster op. Het is niet verbonden met het openbare IPFS-netwerk en alleen je sleutels kunnen je bestanden ontsleutelen.",
    subscription_activated: "Abonnement geactiveerd",
    switch_billing_loss:
      "Overstappen naar maandelijkse facturering kost je {{amount}} extra per jaar.",
    sync_15_min: "Elke 15 minuten",
    sync_1_hour: "Elk uur",
    sync_2_hours: "Elke 2 uur",
    sync_30_min: "Elke 30 minuten",
    sync_5_min: "Elke 5 minuten",
    sync_6_hours: "Elke 6 uur",
    sync_progress_count: "{{processed}} van {{total}} e-mails geïmporteerd",
    sync_progress_preparing: "Synchronisatie voorbereiden...",
    sync_checking_new: "Controleren op nieuwe e-mail…",
    sync_result_imported: "{{ count }} nieuwe e-mails geïmporteerd",
    sync_result_imported_one: "{{ count }} nieuwe e-mail geïmporteerd",
    sync_result_up_to_date: "Up-to-date. Geen nieuwe e-mails.",
    sync_stopped: "Synchronisatie gestopt",
    purging_progress:
      "Geïmporteerde e-mails verwijderen… {{ current }} van {{ total }}",
    purging_simple: "Geïmporteerde e-mails verwijderen…",
    time_format_12h: "12-uursindeling (AM/PM)",
    time_format_24h: "24-uursindeling",
    tracking_protection_enabled: "Trackerbeveiliging inschakelen",
    tracking_protection_enabled_description:
      "Geavanceerde bescherming tegen e-mailtracking",
    tracking_protection_title: "Trackerbeveiliging",
    trusted_2fa_description:
      "Apparaten die je als vertrouwd hebt gemarkeerd, slaan de 2FA-vraag 30 dagen over. Een wachtwoordwijziging maakt elk vertrouwd apparaat direct ongeldig.",
    trusted_2fa_empty: "Geen vertrouwde 2FA-apparaten",
    trusted_2fa_expires: "Verloopt {{when}}",
    trusted_2fa_last_used: "Laatst gebruikt {{when}}",
    trusted_2fa_revoke: "Intrekken",
    trusted_2fa_revoke_all: "Alle intrekken",
    trusted_2fa_revoke_confirm:
      "Dit apparaat heeft de volgende keer dat je inlogt een verificatiecode nodig.",
    trusted_2fa_revoke_all_confirm:
      "Alle vertrouwde apparaten hebben bij de volgende keer inloggen een verificatiecode nodig.",
    trusted_2fa_revoked_all_toast: "Alle vertrouwde 2FA-apparaten ingetrokken",
    trusted_2fa_revoked_toast: "Vertrouwd 2FA-apparaat ingetrokken",
    trusted_2fa_title: "Vertrouwde 2FA-apparaten",
    trusted_devices: "Vertrouwde apparaten",
    trusted_devices_created: "Gekoppeld",
    trusted_devices_description:
      "Desktop- en mobiele apps die je aan je account hebt gekoppeld. Als je een apparaat intrekt, wordt het uitgelogd en wordt de lokale kluissleutel verwijderd.",
    trusted_devices_empty: "Geen vertrouwde apparaten",
    trusted_devices_last_seen: "Laatst gezien",
    trusted_devices_never: "Nooit",
    trusted_devices_revoke: "Apparaat intrekken",
    trusted_devices_revoke_all: "Alle apparaten intrekken",
    trusted_devices_revoke_all_confirm: "Alle apparaten intrekken?",
    trusted_devices_revoked_all_toast: "Alle apparaten ingetrokken",
    trusted_devices_revoke_confirm: "{{name}} intrekken?",
    two_factor_auth_disabled: "Tweefactorauthenticatie uitgeschakeld",
    upgrade_buy_storage: "Opslag kopen",
    upgrade_generic_resource: "Je limiet is bereikt",
    upgrade_inline_card_description:
      "Upgrade je abonnement of verwijder wat items om ruimte te maken.",
    upgrade_inline_card_title: "Je hebt de limiet van je abonnement bereikt",
    upgrade_modal_description_generic:
      "Je hebt een limiet van je huidige abonnement bereikt. Upgrade voor meer.",
    upgrade_modal_description_specific:
      "Je hebt de {{resource}}-limiet bereikt voor het {{plan}}-abonnement. Upgrade voor meer.",
    upgrade_headroom_title: "Meer {{resource}}",
    upgrade_headroom_subtitle:
      "Je gebruikt {{current}} van {{max}} {{resource}} op {{plan}}. Upgrade om de limiet te verhogen.",
    upgrade_modal_title: "Je hebt de limiet van je abonnement bereikt",
    plan_picker_limit_subtitle:
      "U hebt de limiet voor {{resource}} op {{plan}} bereikt.",
    plan_picker_generic_subtitle:
      "U hebt een limiet van uw abonnement bereikt.",
    plan_picker_storage_subtitle:
      "Nieuwe e-mail is gepauzeerd totdat u ruimte vrijmaakt of upgradet.",
    plan_picker_family_link: "Gezinsabonnementen bekijken",
    plan_picker_individual_link: "Individuele abonnementen bekijken",
    plan_required_for_aliases:
      "Abonnement {{plan}} vereist voor meer e-mailaliassen",
    plan_required_for_domains:
      "Abonnement {{plan}} vereist voor meer eigen domeinen",
    plan_required_for_templates:
      "Abonnement {{plan}} vereist voor meer e-mailsjablonen",
    plan_required_for_signatures:
      "Abonnement {{plan}} vereist voor meer handtekeningen",
    plan_required_for_filters:
      "Abonnement {{plan}} vereist voor meer eigen filters",
    plan_required_for_categories:
      "Abonnement {{plan}} vereist voor eigen categorieën",
    plan_required_for_linked_accounts:
      "Abonnement {{plan}} vereist voor meer ingelogde accounts",
    plan_required_for_synced_accounts:
      "Abonnement {{plan}} vereist voor meer gesynchroniseerde accounts",
    plan_required_for_send_only_accounts:
      "Abonnement {{plan}} vereist voor meer accounts voor alleen verzenden",
    plan_required_for_folders: "Abonnement {{plan}} vereist voor meer mappen",
    plan_required_for_storage: "Abonnement {{plan}} vereist voor meer opslag",
    plan_required_for_advanced_aliases:
      "Abonnement {{plan}} vereist voor geavanceerde aliasinstellingen",
    plan_required_for_alias_photos:
      "Abonnement {{plan}} vereist voor aliasfoto’s",
    plan_required_for_alias_rules:
      "Abonnement {{plan}} vereist voor aliasregels",
    plan_required_for_external_relay:
      "Abonnement {{plan}} vereist voor extern doorsturen",
    plan_required_for_auto_delete:
      "Abonnement {{plan}} vereist voor automatisch opschonen van spam en prullenbak",
    plan_required_for_auto_forwarding:
      "Abonnement {{plan}} vereist voor automatisch doorsturen",
    plan_required_for_catch_all:
      "Abonnement {{plan}} vereist voor catch-alladressen",
    plan_required_for_priority_support:
      "Abonnement {{plan}} vereist voor ondersteuning met voorrang",
    plan_required_for_quiet_hours:
      "Abonnement {{plan}} vereist voor stille uren",
    plan_required_for_remove_branding:
      "Abonnement {{plan}} vereist om de Aster-branding te verwijderen",
    plan_required_for_vacation_reply:
      "Abonnement {{plan}} vereist voor afwezigheidsberichten",
    plan_required_for_directories:
      "Abonnement {{plan}} vereist voor aliasmappen",
    plan_required_for_contact_merge:
      "Abonnement {{plan}} vereist voor het samenvoegen van dubbele contacten",
    plan_required_for_key_rotation:
      "Abonnement {{plan}} vereist voor eigen sleutelrotatie",
    plan_required_for_encrypted_export:
      "Abonnement {{plan}} vereist voor versleutelde export",
    plan_required_for_mta_sts:
      "Abonnement {{plan}} vereist voor MTA-STS-hosting",
    plan_required_for_locked_folders:
      "Abonnement {{plan}} vereist voor met wachtwoord beveiligde mappen",
    plan_required_for_dedicated_support:
      "Abonnement {{plan}} vereist voor persoonlijke ondersteuning",
    plan_required_for_early_access:
      "Abonnement {{plan}} vereist voor vroege toegang",
    plan_required_for_receipt_tracking:
      "Abonnement {{plan}} vereist voor het volgen van bonnen en zendingen",
    plan_required_for_primary_renames:
      "Abonnement {{plan}} vereist om je hoofdadres te wijzigen",
    plan_required_for_display_address:
      "{{plan}}-abonnement vereist om een weergaveadres te kiezen",
    plan_required_for_sender_pinning:
      "Abonnement {{plan}} vereist voor het vastzetten van afzenders",
    plan_required_for_reverse_contacts:
      "Abonnement {{plan}} vereist voor meer omgekeerde contacten",
    upgrade_perk_aliases: "Meer e-mailaliassen",
    upgrade_perk_domains: "Meer aangepaste domeinen",
    upgrade_perk_features: "Afwezigheidsantwoorden, gepland verzenden en meer",
    upgrade_perk_storage: "Meer opslag",
    upgrade_view_plans: "Abonnementen bekijken",
    usage_filters: "Aangepaste filters",
    usage_custom_categories: "Aangepaste categorieën",
    username_placeholder: "gebruikersnaam",
    vacation_n_replies_sent: "{{count}} antwoorden verzonden",
    vacation_one_reply_sent: "1 reactie verzonden",
    vacation_reply_count_one: "{{count}} antwoord verzonden",
    vacation_reply_count_other: "{{count}} antwoorden verzonden",
    vacation_reply_last: "Laatste antwoord: {{date}}",
    vacation_reply_tab_label: "Vakantieantwoord",
    verify_all_records: "Alle records verifiëren",
    view_dns_records: "DNS-records bekijken",
    search_placeholder: "Zoeken in instellingen...",
    theme_sync_across_devices: "Thema synchroniseren tussen apparaten",
    theme_sync_across_devices_description:
      "Zet dit uit om op dit apparaat een eigen thema te houden.",
    hide_scrollbars: "Schuifbalken verbergen",
    hide_scrollbars_description:
      "Verbergt schuifbalken op al je apparaten. Je kunt nog steeds door lijsten en berichten scrollen.",
    product_updates: "Productnieuws",
    product_updates_description:
      "Ontvang een bericht wanneer Aster een noemenswaardige update uitbrengt",
    product_updates_info:
      "Aankondigingen over beveiliging en beleid komen altijd aan, ook als dit uitstaat. Aster registreert niet of je deze berichten opent of erin klikt.",
    product_updates_turned_off:
      "Productnieuws staat uit. Je kunt het hier weer aanzetten.",
    product_updates_save_failed:
      "Je instelling voor productnieuws is niet opgeslagen. Probeer het opnieuw.",
    special_offers: "Speciale aanbiedingen",
    special_offers_description:
      "Toon af en toe abonnementen met korting in de app. Als dit uitstaat, zie je geen aanbiedingen en tel je niet mee in de resultaten van aanbiedingen.",
    special_offers_save_failed:
      "Je instelling voor speciale aanbiedingen is niet opgeslagen. Probeer het opnieuw.",
    criterion_passkey: "Toegangssleutel geregistreerd",
    criterion_recovery_codes: "Herstelcodes opgeslagen",
    criterion_read_receipts_off: "Leesbevestigingen uit",
    send_read_receipts_label: "Leesbevestigingen verzenden",
    send_read_receipts_description:
      "Laat afzenders weten wanneer je hun berichten opent.",
    alias_captcha_required: "Voltooi de captcha om een alias te maken.",
    attach_public_key_title: "Openbare sleutel bij elke e-mail voegen",
    attach_public_key_description:
      "Voegt je openbare PGP-sleutel toe als .asc-bestand wanneer je een sleutel hebt voor het afzenderadres. Geplande e-mails bevatten de sleutel niet.",
    obscure_subject_title: "Onderwerp verbergen bij versleutelde e-mail",
    obscure_subject_description:
      "Vervangt het zichtbare onderwerp door drie puntjes als een bericht versleuteld is en draagt het echte onderwerp in het versleutelde deel",
    info_obscure_subject_title: "Onderwerp verbergen bij versleutelde e-mail",
    info_obscure_subject_description:
      "Onderwerpen reizen normaal gesproken onversleuteld mee, dus iedereen die het bericht verwerkt kan ze lezen. Staat dit aan, dan vertrekt een versleuteld bericht met drie puntjes in plaats van het onderwerp en is het echte onderwerp beschermd in het versleutelde deel. Ontvangers met een mailclient die beschermde headers ondersteunt, zien het echte onderwerp. Alle anderen zien drie puntjes in hun lijst en vinden het onderwerp boven aan het bericht. Zet dit dus alleen aan als je die afweging accepteert.",
    browse_folder: "Map selecteren",
    money_back_guarantee: "30 dagen niet-goed-geldterug",
    plan_every_plan_includes:
      "Elk abonnement bevat end-to-end-versleuteling, zero-access-opslag en opensource-apps.",
    cancel_anytime: "Altijd opzegbaar",
    billed_annually: "jaarlijks gefactureerd",
    save_annually_hint: "Bespaar 20% met een jaarabonnement",
    billing_checkout_cancelled:
      "Afrekenen geannuleerd. Er is niets afgeschreven. Je kunt het altijd opnieuw proberen via Instellingen.",
    upgrade_resume_title: "Rond je upgrade af",
    upgrade_resume_description:
      "Je hebt het afrekenen verlaten voordat je betaalde. Ga verder waar je gebleven was.",
    referral_your_discount: "Je korting",
    referral_discount_active: "Actief",
    referral_discount_redeemed: "Ingewisseld",
    referral_discount_expired: "Verlopen",
    referral_discount_auto_apply:
      "Wordt automatisch toegepast bij het afrekenen. Je hoeft hem niet in te voeren.",
    referral_discount_expires: "Verloopt op {{ date }}",
    invite_storage_line: "Jullie krijgen allebei {{ amount }} extra opslag",
    invite_storage_note:
      "Maak je gratis account aan met deze link. De opslag komt op beide accounts zodra je het jouwe gaat gebruiken.",
    invite_discount_note:
      "Plus {{ percent }}% korting als je ooit overstapt naar een betaald abonnement.",
    invite_cta_create_account_storage: "Mijn gratis account aanmaken",
    invite_friends: "Vrienden uitnodigen",
    invite_sidebar_earned: "{{ amount }} verdiend",
    referral_storage_headline:
      "Krijg {{ amount }} opslag voor elke vriend die meedoet",
    referral_storage_subhead:
      "Je vriend krijgt ook {{ amount }}. De opslag komt binnen zodra die het account gaat gebruiken, tot {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} verdiend",
    referral_active_referrals: "Actief",
    referral_share_button: "Uitnodiging delen",
    referral_show_qr: "QR-code tonen",
    referral_hide_qr: "QR-code verbergen",
    referral_qr_hint:
      "Richt een telefooncamera op deze code om de uitnodiging te openen.",
    referral_qr_alt: "QR-code voor je Aster Mail-uitnodigingslink",
    referral_share_title: "Kom bij mij op Aster Mail",
    referral_share_message:
      "Ik gebruik Aster Mail voor end-to-end versleutelde e-mail. Meld je aan met mijn link en we krijgen allebei {{ amount }} extra opslag.",
    referral_shared: "Uitnodiging gedeeld",
    referral_message_copied: "Uitnodigingsbericht gekopieerd",
    referral_bonus_gauge_label: "Verdiende opslag",
    referral_bonus_max: "Maximum: {{ value }}",
    referral_status_active: "Actief",
    referral_email_all_contacts_hint:
      "Stuurt één bericht naar elk contact in je adresboek.",
    referral_claim_title: "Ben je uitgenodigd?",
    referral_claim_description:
      "Voer de code uit je uitnodiging in en jullie krijgen allebei {{ amount }} extra opslag. Je hebt tot {{ date }} om die toe te voegen.",
    referral_claim_placeholder: "Uitnodigingscode",
    referral_claim_button: "Code toevoegen",
    referral_claim_success:
      "Uitnodiging toegevoegd. Je opslag komt binnen zodra je Aster Mail een paar dagen gebruikt.",
    referral_claim_invalid: "Die uitnodigingscode is niet geldig.",
    referral_commission_headline:
      "Verdien {{ percent }}% van elke betaling van je vrienden",
    referral_commission_subhead:
      "Deel je link. Zodra een vriend een abonnement neemt, verdien je een deel van elke betaling, zolang het abonnement loopt.",
    referral_step_earn_commission:
      "Zodra ze een abonnement nemen, verdien je {{ percent }}% van elke betaling.",
    referral_share_message_plain:
      "Ik gebruik Aster Mail voor end-to-end versleutelde e-mail. Doe mee via mijn link.",
    referral_email_body_plain:
      "Hoi,\n\nik gebruik Aster Mail nu een tijdje en het bevalt me erg goed. Je e-mail wordt versleuteld opgeslagen met sleutels die alleen jij hebt, dus de beheerders kunnen je mailbox niet lezen.\n\nWil je het proberen, dit is mijn uitnodigingslink:\n\n{{ referral_link }}\n\nGroeten",
    referral_claim_window_closed:
      "De periode om een uitnodigingscode aan dit account toe te voegen is voorbij.",
    referral_claim_already: "Aan dit account is al een uitnodiging gekoppeld.",
    referral_claim_self: "Je kunt je eigen uitnodigingscode niet gebruiken.",
    domain_purchase_not_released:
      "Domeinen kopen is nog niet beschikbaar. Dat komt in een volgende update.",
    domain_step_ownership_title: "Bewijs dat dit domein van jou is",
    domain_step_mx_title: "Ontvang e-mail op je domein",
    domain_step_spf_title: "Geef Aster toestemming om namens jou te mailen",
    domain_step_dkim_title: "Onderteken je uitgaande mail",
    domain_step_dmarc_title: "Voorkom dat anderen zich voor jou uitgeven",
    domain_step_tlsrpt_title: "Ontvang rapporten over versleutelingsfouten",
    domain_health_ok_title: "{{domain}} werkt",
    domain_connect_field_type: "Type",
    domain_connect_host_blank: "Leeg laten of @ invullen",
    domain_connect_at_hint:
      "@ staat voor {{domain}} zelf. Als je DNS-provider @ niet accepteert, laat je dit veld leeg.",
    domain_connect_status_found: "Gevonden",
    domain_connect_record_found: "Record gevonden",
    domain_connect_moving_next: "Door naar de volgende stap",
    domain_connect_not_found_title: "Nog niet gevonden",
    domain_connect_not_found_body:
      "DNS-wijzigingen kunnen een paar minuten duren. Controleer het zo opnieuw.",
    domain_connect_progress: "{{verified}} van {{total}} records geverifieerd.",
    domain_connect_using_domain: "Aster gebruikt {{domain}}",
    domain_connect_howto_signin:
      "Meld je aan waar je de DNS van je domein beheert. Meestal is dat het bedrijf waar je het domein hebt gekocht.",
    domain_connect_howto_open:
      "Open de DNS-instellingen en voeg een nieuw record toe.",
    domain_connect_howto_fill:
      "Kies {{type}} als recordtype en kopieer de hostnaam en waarde van hierboven naar de bijbehorende velden.",
    domain_connect_howto_fill_mx:
      "Kies MX als recordtype en kopieer de hostnaam, prioriteit en mailserver van hierboven naar de bijbehorende velden.",
    domain_connect_howto_save:
      "Sla het record op en klik daarna op Nu controleren.",
    domain_connect_ownership_description:
      "Voeg dit TXT-record toe zodat Aster kan bevestigen dat het domein van jou is. De andere records worden gecontroleerd zodra dit record is gevonden.",
    domain_connect_status_missing: "Nog niet gevonden",
    domain_connect_status_checking: "Controleren",
    domain_connect_status_waiting: "Nog niet gecontroleerd",
    domain_connect_how_to: "Zo voeg je het toe",
    domain_connect_intro:
      "Gebruik een domein dat je al bezit voor je e-mailadressen. Daarna voeg je een paar DNS-records toe en controleert Aster ze voor je.",
    domain_connect_no_domain: "Heb je geen domein?",
    domain_connect_buy_link: "Koop er een bij Aster",
    domain_connect_title: "{{domain}} koppelen",
    domain_connect_done_title: "{{domain}} is gekoppeld",
    domain_connect_done_body:
      "Je domein is klaar. Je kunt nu adressen maken die het gebruiken.",
    domain_connect_saved_note: "Alle vereiste records zijn aanwezig.",
    domain_connect_finish_later: "Later afronden",
    domain_connect_check_now: "Nu controleren",
    domain_health_ok_body:
      "Je kunt mail versturen en ontvangen op dit domein, en je berichten zijn ondertekend zodat ze in de inbox aankomen.",
    domain_health_warning_title:
      "E-mail werkt, maar kan in de spammap belanden",
    domain_health_warning_body:
      "Je ontvangt mail op dit domein. Rond de punten hieronder af zodat ook je verzonden berichten worden vertrouwd.",
    domain_health_critical_title: "Je ontvangt geen e-mail",
    domain_health_critical_body:
      "Mail naar dit domein bereikt Aster niet. Los het punt hieronder op, dan hervat de bezorging binnen enkele minuten.",
    domain_health_unknown_title: "Kan je DNS niet lezen",
    domain_health_unknown_body:
      "Meestal betekent dit dat de records onlangs zijn gewijzigd en nog niet zijn verspreid. Aster blijft controleren.",
    domain_health_recheck: "Nu controleren",
    domain_health_checking: "Bezig met controleren",
    domain_health_last_checked: "Laatst gecontroleerd om {{when}}",
    domain_health_auto_checking:
      "Wordt automatisch elke paar seconden opnieuw gecontroleerd",
    domain_check_mx_label: "Mail ontvangen",
    domain_check_spf_label: "Toestemming om te verzenden",
    domain_check_dkim_label: "Berichtondertekening",
    domain_check_dmarc_label: "Bescherming tegen spoofing",
    domain_check_mx_pass: "E-mail naar dit domein komt aan in je Aster-inbox.",
    domain_check_spf_pass:
      "Andere providers accepteren mail die Aster namens jou verstuurt.",
    domain_check_dkim_pass:
      "Je uitgaande mail is ondertekend en wordt dus niet als vervalst gezien.",
    domain_check_dmarc_pass:
      "Niemand anders kan mail versturen alsof die van jouw domein komt.",
    domain_check_unknown:
      "Kan dit record nog niet lezen. De controle loopt nog.",
    domain_check_generic_failure:
      "Dit record is nog niet goed ingesteld. Voeg het onderstaande record toe om dit op te lossen.",
    domain_reason_mx_missing:
      "Niemand kan je nog mailen. Je domein heeft geen mailroute, dus berichten komen terug bij de afzender.",
    domain_reason_mx_points_elsewhere:
      "Mail gaat naar je oude provider in plaats van naar Aster. Verwijder de oude MX-records zodat berichten in deze inbox aankomen.",
    domain_reason_mx_shared:
      "Een deel van je e-mail kan bij {{detail}} terechtkomen in plaats van bij Aster, omdat dat MX-record dezelfde of een hogere prioriteit heeft. Verwijder het zodat al je e-mail in deze inbox aankomt.",
    domain_reason_spf_missing:
      "Je verzonden mail kan worden geweigerd of als spam worden gemarkeerd, omdat niets andere providers vertelt dat Aster namens jou mag verzenden.",
    domain_reason_spf_missing_include:
      "Je domein heeft al een SPF-record, maar Aster staat er niet in. Voeg Aster toe, anders kan je verzonden mail worden geweigerd.",
    domain_reason_spf_duplicate_records:
      "Je hebt meer dan één SPF-record. Providers negeren ze allemaal, dus voeg ze samen tot één record.",
    domain_reason_dkim_missing_or_stale:
      "Je uitgaande mail is niet ondertekend en lijkt daardoor vervalst. Voeg het ondertekeningsrecord toe zodat je mail wordt vertrouwd.",
    domain_hint_dkim_truncated:
      "Je DKIM-record is afgekapt. Dat gebeurt als een DNS-host waarden beperkt tot 255 tekens. Plak de volledige waarde of gebruik een kortere sleutel.",
    domain_hint_dkim_quoted:
      "Je DKIM-record bevat aanhalingstekens. Verwijder ze en plak de waarde op één regel.",
    domain_hint_dkim_other_key:
      "Je DKIM-record bevat een andere sleutel. Vervang de waarde door de waarde die hier staat.",
    domain_reason_dmarc_missing:
      "Iedereen kan mail versturen alsof die van jouw domein komt. Voeg dit record toe zodra de twee punten hierboven werken.",
    domain_fix_show_record: "Toon het record dat je moet toevoegen",
    domain_fix_hide_record: "Record verbergen",
    domain_provider_detected: "Je DNS wordt beheerd door {{provider}}",
    domain_provider_open: "{{provider}} openen",
    crypto_rate_notice:
      "Als je een munt kiest, zetten we een wisselkoers vast en tonen we het exacte bedrag dat je moet sturen. De koers geldt 60 minuten op elk netwerk. Er wordt niets afgeschreven totdat je de betaling zelf verstuurt.",
    crypto_exchange_warning:
      "Betaal vanuit een wallet die je zelf beheert. Als je geld verstuurt vanaf een exchange of een wisseldienst, komt de betaling van een adres dat niet van jou is en kan de verwerker deze niet aan je bestelling koppelen. Rond de betaling af binnen de tijd die de afrekenpagina toont.",
    crypto_energy_toggle: "Energieverbruik van deze netwerken",
    crypto_energy_btc:
      "Bitcoin: naar schatting 700 tot 1.400 kWh per transactie. Bron: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: naar schatting 0,01 tot 0,05 kWh per transactie, en netwerken die erop afrekenen, zoals Base, gebruiken nog minder. Bron: Ethereum Foundation, met een verwijzing naar CCRI, 2026.",
    crypto_energy_l2:
      "Netwerken die transacties bundelen en samen op Ethereum afwikkelen, zoals Base, verbruiken beduidend minder dan een transactie op het Ethereum-mainnet. We hebben geen primaire bron waar we voor zouden instaan voor één getal, dus publiceren we er geen.",
    crypto_energy_xmr:
      "Monero: proof of work, gedolven op algemene processors. We hebben geen actueel cijfer gevonden waar we voor zouden instaan, dus publiceren we er geen.",
    crypto_energy_caveat:
      "Dit zijn schattingen van derden en geen eigen metingen, en cijfers per transactie zijn omstreden. We doen geen milieuclaim over welke betaalmethode dan ook.",
    crypto_native_rate_label: "Wisselkoers",
    crypto_native_last_checked_label: "Laatst gecontroleerd",
    crypto_native_rate_value: "Gebruikte koers: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Kies een munt om je wisselkoers vast te zetten. Daarna stuur je de betaling zelf vanuit je eigen wallet.",
    feature_1000_emails: "1.000 e-mails",
    fam_kids_tab: "Kinderen",
    fam_kids_title: "Gereserveerde adressen voor kinderen",
    fam_kids_subtitle:
      "Reserveer nu een adres voor je kind en laat het de installatie later met een eigen wachtwoord afronden.",
    fam_kids_seats_used: "{{used}} van {{max}} gezinsplekken in gebruik",
    fam_kids_reserve_btn: "Een adres reserveren",
    fam_kids_seats_full:
      "Je gezinsgroep is vol. Maak een plek vrij om nog een adres te reserveren.",
    fam_kids_empty: "Nog geen gereserveerde adressen.",
    fam_kids_username_label: "Adres",
    fam_kids_username_ph: "hun gebruikersnaam",
    fam_kids_info_title: "Gereserveerde kinderadressen",
    fam_kids_info_desc:
      "Het adres wordt voor je kind vastgehouden en is voor anderen geblokkeerd. Later ronden jij of je kind de installatie af met een privéwachtwoord. Daarmee ontstaat een echt zero-accessaccount dat automatisch bij je gezin komt.",
    fam_kids_nickname_label: "Bijnaam (optioneel)",
    fam_kids_nickname_ph: "bijvoorbeeld Jantje",
    fam_kids_storage_label: "Opslag voor dit adres",
    fam_kids_checking: "Beschikbaarheid controleren...",
    fam_kids_available: "Beschikbaar",
    fam_kids_taken: "Al in gebruik",
    fam_kids_reserved_taken: "Al gereserveerd",
    fam_kids_invalid: "Geen geldige gebruikersnaam",
    fam_kids_consent_label:
      "Ik bevestig dat ik de ouder of wettelijke voogd van dit kind ben en stem in met het aanmaken van een account.",
    fam_kids_consent_required:
      "Bevestig de toestemming van de ouder om door te gaan.",
    fam_kids_link_hint:
      "Iedereen met de link kan dit adres instellen. Deel de link alleen met je kind en genereer een nieuwe als die uitlekt.",
    fam_kids_create: "Reserveren",
    fam_kids_creating: "Reserveren...",
    fam_kids_cancel: "Annuleren",
    fam_kids_created: "Adres gereserveerd, link gekopieerd",
    fam_kids_address_reserved: "Adres gereserveerd",
    fam_kids_create_failed:
      "Dit adres kon niet worden gereserveerd. Probeer het opnieuw.",
    fam_kids_copy_link: "Instellink kopiëren",
    fam_kids_link_copied: "Instellink gekopieerd",
    fam_kids_regenerate: "Nieuwe link genereren",
    fam_kids_regenerated: "Nieuwe link gegenereerd",
    fam_kids_setup_now: "Nu instellen",
    fam_kids_release: "Vrijgeven",
    fam_kids_released: "Reservering vrijgegeven",
    fam_kids_release_confirm:
      "Dit gereserveerde adres vrijgeven? Het wordt weer voor iedereen beschikbaar.",
    fam_kids_status_reserved: "Gereserveerd",
    fam_kids_status_claimed: "Actief",
    fam_kids_claimed_active: "Account ingesteld en toegevoegd aan je gezin",
    fam_kids_load_failed:
      "Reserveringen konden niet worden geladen. Probeer het opnieuw.",
    fam_kids_claim_setup_for: "{{address}} instellen",
    fam_kids_claim_intro:
      "Kies een wachtwoord om de installatie van dit gezinsadres af te ronden.",
    fam_kids_claim_invalid_title: "Deze link is niet meer geldig",
    fam_kids_claim_invalid_body:
      "Deze link is verlopen, al gebruikt of ingetrokken. Vraag de gezinsbeheerder om een nieuwe link.",
    fam_kids_claim_signed_in_title: "Je bent ingelogd op een ander account",
    fam_kids_claim_signed_in_body:
      "Deze link stelt een nieuw kinderaccount in. Open hem in een privévenster of kopieer hem voor het apparaat van je kind.",
    fam_kids_release_modal_title: "Dit adres vrijgeven?",
    fam_kids_release_modal_body:
      "{{address}} wordt weer beschikbaar voor registratie door iedereen. Dit kan niet ongedaan worden gemaakt.",
    fam_kids_release_btn: "Vrijgeven",
    fam_org_event_address_reserved: "Adres gereserveerd",
    fam_org_event_reservation_released: "Reservering vrijgegeven",
    fam_org_event_shared_mailbox_created: "Gedeelde mailbox aangemaakt",
    fam_org_event_shared_mailbox_deleted: "Gedeelde mailbox verwijderd",
    fam_org_event_shared_mailbox_grant_added:
      "Toegang tot gedeelde mailbox verleend",
    fam_org_event_shared_mailbox_grant_revoked:
      "Toegang tot gedeelde mailbox ingetrokken",
    fam_org_event_shared_mailbox_rotated:
      "Sleutels van gedeelde mailbox vernieuwd",
    fam_org_event_consent_request_created: "Toestemming gevraagd",
    fam_org_event_consent_declined: "Toestemming geweigerd",
    fam_org_event_consent_all_accepted: "Toestemming voltooid",
    fam_org_activity_address_reserved:
      "{{actor}} heeft een adres voor een kind gereserveerd",
    fam_org_activity_reservation_released:
      "{{actor}} heeft een gereserveerd adres vrijgegeven",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} heeft een gedeelde mailbox aangemaakt",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} heeft een gedeelde mailbox verwijderd",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} heeft toegang tot een gedeelde mailbox gegeven",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} heeft toegang tot een gedeelde mailbox ingetrokken",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} heeft de sleutels van een gedeelde mailbox vernieuwd",
    fam_org_activity_group_member_added:
      "{{actor}} heeft {{target}} aan een groep toegevoegd",
    fam_org_activity_group_member_added_generic:
      "{{actor}} heeft iemand aan een groep toegevoegd",
    fam_org_activity_group_member_removed:
      "{{actor}} heeft {{target}} uit een groep verwijderd",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} heeft iemand uit een groep verwijderd",
    fam_org_activity_consent_request_created:
      "{{actor}} heeft om toestemming gevraagd",
    fam_org_activity_consent_declined:
      "{{actor}} heeft een verzoek om toestemming geweigerd",
    fam_org_activity_consent_all_accepted:
      "Iedereen heeft het verzoek om toestemming geaccepteerd",
    color_theme_pink: "Roze",
    color_theme_emerald: "Smaragd",
    color_theme_black: "Zwart",
    sign_out_everywhere_success_one: "Afgemeld bij {{count}} andere sessie",
    sign_out_everywhere_success_other: "Afgemeld bij {{count}} andere sessies",
    deleted_emails_count_one: "{{count}} e-mail verwijderd",
    deleted_emails_count_other: "{{count}} e-mails verwijderd",
    external_account_count_one: "{{count}} extern account",
    external_account_count_other: "{{count}} externe accounts",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    allowed_senders_count_one: "{{count}} toegestane afzender",
    allowed_senders_count_other: "{{count}} toegestane afzenders",
    blocked_senders_count_one: "{{count}} geblokkeerde afzender",
    blocked_senders_count_other: "{{count}} geblokkeerde afzenders",
    plan_domains_count_one: "{{count}} domein",
    plan_domains_count_other: "{{count}} domeinen",
    forwarding_rules_count_one: "{{count}} doorstuurregel",
    forwarding_rules_count_other: "{{count}} doorstuurregels",
    export_complete_errors_one:
      "{{count}} bericht kon niet worden geëxporteerd.",
    export_complete_errors_other:
      "{{count}} berichten konden niet worden geëxporteerd.",
    export_complete_skipped_undecryptable_one:
      "{{count}} bericht kon niet worden ontsleuteld en is niet in dit archief opgenomen.",
    export_complete_skipped_undecryptable_other:
      "{{count}} berichten konden niet worden ontsleuteld en zijn niet in dit archief opgenomen.",
    export_complete_skipped_attachments_one:
      "{{count}} bijlage kon niet worden ontsleuteld en is niet in dit archief opgenomen.",
    export_complete_changed_attachments_one:
      "{{count}} bijlage komt niet overeen met de bestanden die met het bericht zijn verzonden, maar is wel in dit archief opgenomen.",
    export_complete_skipped_attachments_other:
      "{{count}} bijlagen konden niet worden ontsleuteld en zijn niet in dit archief opgenomen.",
    export_complete_changed_attachments_other:
      "{{count}} bijlagen komen niet overeen met de bestanden die met de berichten zijn verzonden, maar zijn wel in dit archief opgenomen.",
    fam_consent_body_one:
      "Deze wijziging geldt voor je hele gezinsabonnement. Aster stuurt een toestemmingsverzoek naar {{count}} lid. De wijziging gaat pas in nadat alle leden hebben ingestemd.",
    fam_consent_body_other:
      "Deze wijziging geldt voor je hele gezinsabonnement. Aster stuurt een toestemmingsverzoek naar {{count}} leden. De wijziging gaat pas in nadat alle leden hebben ingestemd.",
    purge_confirm_message_one:
      "Hiermee wordt {{count}} geïmporteerde e-mail van {{email}} definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    purge_confirm_message_other:
      "Hiermee worden alle {{count}} geïmporteerde e-mails van {{email}} definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    alias_export_summary_one: "{{count}} vermelding verdeeld over {{files}}.",
    alias_export_summary_other:
      "{{count}} vermeldingen verdeeld over {{files}}.",
    app_lock_attempts_remaining_one: "Nog {{count}} poging",
    app_lock_attempts_remaining_other: "Nog {{count}} pogingen",
    vacation_reply_count: "{{count}} antwoorden verzonden",
    vacation_n_replies_sent_one: "{{count}} antwoord verzonden",
    vacation_n_replies_sent_other: "{{count}} antwoorden verzonden",
    dev_databases_count: "{{count}} databases",
    fam_org_activity_events_one: "{{count}} gebeurtenis",
    fam_org_activity_events_other: "{{count}} gebeurtenissen",
    family_activity_events_one: "{{count}} gebeurtenis",
    family_activity_events_other: "{{count}} gebeurtenissen",
    fam_org_2fa_banner_one:
      "{{count}} lid heeft tweefactorauthenticatie niet ingeschakeld",
    fam_org_2fa_banner_other:
      "{{count}} leden hebben tweefactorauthenticatie niet ingeschakeld",
    family_security_warning_2fa_one:
      "{{count}} lid heeft tweefactorauthenticatie niet ingeschakeld",
    family_security_warning_2fa_other:
      "{{count}} leden hebben tweefactorauthenticatie niet ingeschakeld",
    fam_org_sec_session_count_one: "{{count}} actieve sessie",
    fam_org_sec_session_count_other: "{{count}} actieve sessies",
    fam_org_stat_seats_available_one: "{{count}} plek beschikbaar",
    fam_org_stat_seats_available_other: "{{count}} plekken beschikbaar",
    fam_org_members_count_one:
      "{{used}} van {{max}} plekken gebruikt, {{count}} plek beschikbaar",
    fam_org_members_count_other:
      "{{used}} van {{max}} plekken gebruikt, {{count}} plekken beschikbaar",
    account_pause_tooltip: "Synchronisatie onderbreken",
    account_paused_tooltip: "De synchronisatie van dit account is onderbroken.",
    account_resume_tooltip: "Synchronisatie hervatten",
    app_password_create_link: "App-wachtwoord aanmaken",
    category_info_newsletters:
      "Updates en mailinglijsten waarop je bent geabonneerd.",
    category_info_transactions:
      "Bestellingen, betalingen en bonnen van winkels en diensten.",
    gmail_app_password_notice:
      "Deze provider vraagt om een app-wachtwoord. Het gewone wachtwoord van je account werkt niet.",
    gmail_sync_intro:
      "Aster importeert al je e-mail, inclusief gearchiveerde en verzonden berichten en labels. Maak een app-wachtwoord aan en plak het in Aster om te verbinden.",
    gmail_sync_note_unavailable:
      "Als je geen app-wachtwoorden ziet, schakel dan verificatie in twee stappen in en kijk opnieuw. App-wachtwoorden zijn niet beschikbaar voor accounts die alleen beveiligingssleutels gebruiken, accounts in het Geavanceerde beschermingsprogramma en sommige werk- of schoolaccounts.",
    gmail_sync_setup_button: "Toon de stappen",
    gmail_sync_step_1:
      "Schakel verificatie in twee stappen in voor je account als je dat nog niet hebt gedaan.",
    gmail_sync_step_2: "Maak een app-wachtwoord aan en kopieer het.",
    gmail_sync_step_3:
      "Vink in je e-mailinstellingen ‘Weergeven in IMAP’ aan voor ‘Alle berichten’, ‘Verzonden berichten’ en je labels, en stel de limieten voor mapgrootte in op ‘Niet beperken’.",
    gmail_sync_title: "Een app-wachtwoord aanmaken",
    gmail_wizard_app_password_error_body:
      "Het gewone wachtwoord van je account werkt hier niet. Zet verificatie in twee stappen aan, maak een app-wachtwoord en plak dat hierboven.",
    gmail_wizard_app_password_error_title: "Dit wachtwoord is geweigerd",
    gmail_wizard_connect: "Postvak koppelen",
    gmail_wizard_step_1_body:
      "Je account heeft verificatie in twee stappen nodig om app-wachtwoorden te maken. Staat die al aan, ga dan door naar de volgende stap.",
    gmail_wizard_step_1_title: "Schakel verificatie in twee stappen in",
    gmail_wizard_step_2_body:
      "Vul op de pagina ‘App-wachtwoorden’ een naam in, zoals Aster, en klik op ‘Maken’. Kopieer het wachtwoord van 16 tekens dat verschijnt, want het wordt maar één keer getoond.",
    gmail_wizard_step_2_title: "Maak een app-wachtwoord aan",
    gmail_wizard_step_3_body:
      "Je e-mailinstellingen bepalen welke e-mail Aster kan importeren. Vink op het tabblad ‘Labels’ ‘Weergeven in IMAP’ aan voor ‘Alle berichten’, ‘Verzonden berichten’ en elk van je labels. Stel op het tabblad ‘Doorsturen en POP/IMAP’ de limieten voor mapgrootte in op ‘Niet beperken’ en klik op ‘Wijzigingen opslaan’.",
    gmail_wizard_step_3_title: "Maak al je e-mail beschikbaar",
    gmail_wizard_step_4_body:
      "Gebruik het adres van het account waarvoor je het app-wachtwoord hebt gemaakt.",
    gmail_wizard_step_3_labels_action: "Labelinstellingen openen",
    gmail_wizard_step_3_imap_action: "IMAP-instellingen openen",
    gmail_wizard_step_5_title: "Plak het app-wachtwoord",
    gmail_wizard_step_5_body:
      "Plak het app-wachtwoord hieronder, met of zonder spaties. Aster bewaart het versleuteld en gebruikt het alleen om dit postvak te synchroniseren.",
    gmail_wizard_import_note:
      "Aster importeert al je e-mail, inclusief gearchiveerde en verzonden berichten en labels. Grote postvakken kunnen een paar dagen duren, en je kunt Aster intussen blijven gebruiken.",
    gmail_wizard_title: "Koppel je postvak",
    last_sync_tooltip:
      "Wanneer dit account voor het laatst is gesynchroniseerd",
    protocol_desc_imap:
      "Haalt nieuwe e-mail en mappen op. Wijzigingen worden niet overgenomen.",
    protocol_desc_pop3: "Haalt alleen nieuwe e-mail uit je inbox op.",
    protocol_tooltip_imap:
      "Aster haalt nieuwe e-mail en mappen op uit dit account. Wijzigingen zoals verwijderingen worden in geen enkele richting overgenomen.",
    protocol_tooltip_jmap:
      "JMAP is een modern synchronisatieprotocol dat weinig providers ondersteunen.",
    protocol_tooltip_pop3:
      "Aster haalt alleen nieuwe e-mail op uit de inbox van dit account. Wijzigingen zoals verwijderingen worden in geen enkele richting overgenomen.",
    show_side_panel_description:
      "Houd je contacten en andere hulpmiddelen in een paneel naast je berichten.",
    sidebar_layout: "Indeling van de zijbalk",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Deel je link en verdien beloningen",
    hint_other_mail_apps:
      "Gebruik Aster Mail in apps zoals Thunderbird en Apple Mail",
    sidebar_layout_description:
      "Sleep onderdelen in elke gewenste volgorde. Zet uit wat je niet gebruikt.",
    sidebar_more_description:
      "Onderdelen onder Meer blijven verborgen tot je het opent.",
    sidebar_moved:
      "{{name}} verplaatst naar positie {{position}} van {{total}}",
    sidebar_drag_handle: "Sleep om {{name}} te verplaatsen",
    category_muted_toast:
      "{{name}} gedempt. Je krijgt hiervoor geen meldingen.",
    category_unmuted_toast:
      "{{name}} niet meer gedempt. Je krijgt weer meldingen.",
    reset_sidebar_layout: "Indeling herstellen",
    sidebar_mail_section_description: "Inbox staat altijd in de zijbalk.",
    sidebar_show_all_folders: "Alle mappen tonen",
    sidebar_show_all_folders_description:
      "Toont alle mappen in de zijbalk, niet alleen de eerste vijf.",
    sidebar_spam_unread_count: "Aantal ongelezen bij Spam tonen",
    sidebar_spam_unread_count_description:
      "Toont hoeveel berichten in Spam ongelezen zijn, zodat echte e-mail die daar belandt niet onopgemerkt blijft.",
    sidebar_label_unread_count: "Aantal ongelezen bij labels tonen",
    sidebar_label_unread_count_description:
      "Toont hoeveel gesprekken met elk label ongelezen zijn.",
    sidebar_move_section_up: "{{name}} omhoog verplaatsen",
    sidebar_move_section_down: "{{name}} omlaag verplaatsen",
    screener_tab: "Afzenderfilter",
    screener_title: "Afzenderfilter",
    screener_description:
      "Houd e-mail vast van mensen van wie je nog niets hebt gehoord, tot je beslist.",
    screener_hold: "E-mail van nieuwe afzenders vasthouden",
    screener_hold_description:
      "Iedereen die al in je mailbox staat, blijft je bereiken.",
    screener_scope: "E-mail filteren die is verstuurd naar",
    screener_scope_description:
      "Aliassen met vastgezette afzenders worden overgeslagen, omdat die al bepalen wie ze bereikt.",
    screener_scope_all: "Alle adressen",
    screener_scope_some: "Alleen sommige adressen",
    screener_scope_pinned:
      "Vastgezette afzenders bepalen al wie deze alias bereikt",
    screener_scope_none: "Kies minstens één adres, of filter ze allemaal.",
    screener_undecided: "Als je niet beslist",
    screener_undecided_description:
      "Wat er gebeurt met e-mail van afzenders die je nooit beantwoordt.",
    screener_undecided_keep: "Blijven wachten",
    screener_undecided_30: "Na 30 dagen verwijderen",
    screener_undecided_90: "Na 90 dagen verwijderen",
    screener_notify: "Meld nieuwe afzenders",
    screener_notify_description: "Krijg een melding als er iemand nieuw wacht.",
    screener_bypass_title: "Doorlaten zonder te vragen",
    screener_bypass_description: "E-mail van deze mensen slaat de filter over.",
    screener_bypass_contacts: "Mensen in je contacten",
    screener_bypass_contacts_description:
      "Gecontroleerd op je apparaat. Je contacten verlaten het nooit.",
    screener_bypass_sent_to: "Mensen aan wie je hebt geschreven",
    screener_bypass_replies: "Antwoorden op e-mails die je stuurde",
    screener_bypass_allowlist: "Afzenders op je toelatingslijst",
    screener_decisions_title: "Je beslissingen",
    screener_decisions_description:
      "Verander van gedachten over iedereen die je hebt toegelaten of geblokkeerd.",
    screener_decisions_search: "Afzenders zoeken...",
    screener_decisions_empty: "Je hebt nog over niemand beslist.",
    screener_decisions_no_match:
      "Geen afzenders komen overeen met je zoekopdracht.",
    screener_decision_let_in: "Toegelaten",
    screener_decision_block: "Volledig geblokkeerd",
    screener_decision_spam: "Naar Spam",
    screener_decision_label: "Beslissing voor {{email}}",
    screener_decisions_more: "Meer tonen",
    screener_decisions_failed: "Je beslissingen konden niet worden geladen.",
    screener_decision_changed: "Beslissing bijgewerkt",
    screener_footer:
      "Afzenders die je toelaat, gaan nog steeds door de spamfilter. Geblokkeerde afzenders staan ook onder Geblokkeerd.",
    screener_settings_failed: "Filterinstellingen konden niet worden geladen.",
  },
  mail: {
    move_to_to_field: "Verplaatsen naar Aan",
    move_to_cc_field: "Verplaatsen naar Cc",
    move_to_bcc_field: "Verplaatsen naar Bcc",
    recipient_options: "Opties voor {email}",
    edit_recipient_address: "Adres van ontvanger bewerken",
    remove_recipient: "{email} verwijderen",
    resize_reading_pane: "Formaat van leesvenster wijzigen",
    image_size_prompt_title:
      "Grootte van afbeeldingen in dit bericht verkleinen?",
    image_size_prompt_description:
      "Kleinere afbeeldingen worden sneller verstuurd en blijven binnen de groottelimieten van andere e-mailproviders. De oorspronkelijke grootte behoudt elk detail.",
    image_size_reduce: "Afbeeldingen verkleinen",
    image_size_original: "Oorspronkelijke grootte behouden",
    link_menu_open: "Link openen",
    link_menu_copy: "Link kopiëren",
    image_viewer_title: "Afbeelding",
    image_menu_view: "Afbeelding bekijken",
    image_menu_copy_link: "Linkadres kopiëren",
    image_menu_copy: "Afbeelding kopiëren",
    image_menu_save: "Afbeelding opslaan",
    image_copied: "Afbeelding gekopieerd naar klembord",
    image_copy_failed: "Kan de afbeelding niet kopiëren. Probeer het opnieuw.",
    image_save_failed: "Kan de afbeelding niet opslaan. Probeer het opnieuw.",
    alias_view_sent: "Verzonden e-mail tonen",
    alias_direction_label: "Richting van e-mail",
    alias_direction_all: "Alle",
    alias_direction_received: "Ontvangen",
    alias_direction_sent: "Verzonden",
    alias_sent_indexing: "Oudere verzonden e-mail wordt nog geïndexeerd.",
    bulk_archive_title: "{{count}} e-mails archiveren?",
    bulk_archive_title_one: "1 e-mail archiveren?",
    bulk_archive_title_other: "{{count}} e-mails archiveren?",
    bulk_delete_title: "{{count}} e-mails definitief verwijderen?",
    bulk_delete_title_one: "1 e-mail definitief verwijderen?",
    bulk_delete_title_other: "{{count}} e-mails definitief verwijderen?",
    bulk_spam_title: "{{count}} e-mails als spam melden?",
    bulk_spam_title_one: "1 e-mail als spam melden?",
    bulk_spam_title_other: "{{count}} e-mails als spam melden?",
    sender_rule_name: "{{sender}} naar {{category}}",
    sender_identity_rotated:
      "De versleutelingsidentiteit van deze afzender is veranderd sinds je voor het laatst berichten hebt uitgewisseld. Als je dat niet verwachtte, bevestig het dan op een andere manier met deze persoon.",
    sender_identity_downgraded:
      "De berichten van deze afzender hebben geen post-quantumbescherming meer. Als je dat niet verwachtte, bevestig het dan op een andere manier met deze persoon.",
    accept_handshake_change: "Wijziging accepteren",
    accept_handshake_change_failed:
      "De wijziging kon niet worden opgeslagen. Kies Wijziging accepteren om het opnieuw te proberen.",
    recipient_handshake_lowered:
      "{{email}} gebruikt nu een eerdere versleutelingsversie. Dat gebeurt wanneer iemand een app zoals Aster Bridge toevoegt. Je berichten blijven end-to-end versleuteld en houden hun post-kwantumbeveiliging. Als je dit niet verwachtte, controleer het dan op een andere manier bij deze persoon.",
    recipient_handshake_unsigned:
      "Aster kon de accounthandtekening op de sleutels van {{email}} niet verifiëren. Bevestig hun identiteit op een andere manier voordat je iets gevoeligs verstuurt.",
    recipient_handshake_older_opening:
      "Een bericht van {{email}} gebruikte een eerdere versleutelingsversie. Dat gebeurt wanneer iemand verstuurt vanuit een app zoals Aster Bridge. Berichten tussen jullie blijven end-to-end versleuteld en houden hun post-kwantumbeveiliging. Als je dit niet verwachtte, controleer het dan op een andere manier bij deze persoon.",
    recipient_lane_key_missing:
      "Aster kan de huidige herstelsleutel voor {{email}} niet vinden, dus je berichten aan deze persoon bevatten geen herstelkopie. Ze blijven end-to-end versleuteld. Had je dit niet verwacht? Controleer het dan op een andere manier met deze persoon.",
    recipient_identity_downgraded:
      "Berichten aan {{email}} hebben geen post-quantumbescherming meer. Als je dat niet verwachtte, bevestig het dan op een andere manier met deze persoon.",
    sender_identity_unreadable:
      "De opgeslagen versleutelingssleutel van deze afzender kan op dit apparaat niet worden gelezen, dus dit bericht kan niet worden geverifieerd. Bevestig de sleutel op een andere manier bij deze persoon en kies daarna Nieuwe sleutel vertrouwen.",
    repeated_delivery:
      "Dit bericht is meer dan één keer aangekomen. Als je geen tweede exemplaar verwachtte, vraag de afzender dan op een andere manier om bevestiging.",
    sender_identity_unverified:
      "Er kan niet worden geverifieerd dat dit bericht van deze afzender komt. Als je het niet verwachtte, bevestig het dan op een andere manier met deze persoon.",
    sender_identity_mismatch:
      "Dit bericht is versleuteld met een sleutel die niet overeenkomt met de sleutel die deze afzender heeft gepubliceerd. Vertrouw het pas als je de sleutel op een andere manier met deze persoon hebt bevestigd.",
    recipient_identity_changed:
      "De versleutelingssleutel van {{email}} is gewijzigd. Als je dat niet verwachtte, bevestig de wijziging dan op een andere manier met deze persoon voordat je gevoelige informatie verstuurt.",
    message_password_requirements:
      "Gebruik minstens 12 tekens met een cijfer, een symbool of hoofdletters en kleine letters.",
    recipient_identity_unconfirmed:
      "Dit apparaat heeft de versleutelingssleutel van {{email}} nog niet bevestigd. Je kunt deze op elk moment bevestigen.",
    recipient_identity_untrusted:
      "De versleutelingssleutel voor {{email}} is gewijzigd en de nieuwe sleutel kan niet worden bevestigd. Bevestig de wijziging op een andere manier en kies daarna Nieuwe sleutel vertrouwen om naar dit adres te versturen.",
    recipient_identity_retired:
      "De versleutelingssleutel voor {{email}} is een oudere sleutel die is vervangen en kan daarom niet worden vertrouwd. Bevestig de huidige sleutel op een andere manier om naar dit adres te verzenden.",
    sender_identity_retired:
      "De versleutelingssleutel van deze afzender is een oudere sleutel die is vervangen en kan daarom niet worden vertrouwd. Bevestig de huidige sleutel op een andere manier.",
    trust_new_key: "Nieuwe sleutel vertrouwen",
    trust_new_key_failed:
      "De versleutelingssleutel is gewijzigd of kon niet worden gecontroleerd, dus deze is niet vertrouwd. Probeer het opnieuw om de huidige sleutel te bekijken.",
    load_all_thread_messages: "Alle berichten laden",
    move_to_category: "Naar categorie verplaatsen",
    menu_applies_to_selection: "Geldt voor {count} geselecteerde",
    menu_applies_to_all: "Geldt voor alle {count} berichten",
    menu_applies_to_all_one: "Geldt voor {count} bericht",
    moved_to_category: "Naar categorie verplaatst",
    drop_to_move_here: "Sleep hierheen om te verplaatsen",
    tab_new_count: "nieuw",
    tab_unread_count: "{{count}} ongelezen",
    category_empty_primary_title: "Niets in Postvak IN",
    category_empty_primary_desc:
      "Je persoonlijke berichten en gesprekken verschijnen hier.",
    category_empty_promotions_title: "Geen deals",
    category_empty_promotions_desc:
      "Deals, kortingen en marketing-e-mails verschijnen hier, los van je overige post.",
    category_empty_social_title: "Geen sociale updates",
    category_empty_social_desc:
      "Berichten van sociale netwerken en communities verschijnen hier.",
    category_empty_updates_title: "Geen meldingen",
    category_empty_updates_desc:
      "Bonnen, bevestigingen en rekeningen verschijnen hier.",
    category_empty_forums_title: "Geen discussies",
    category_empty_forums_desc:
      "Berichten van mailinglijsten en discussiegroepen verschijnen hier.",
    category_empty_finance_title: "Geen financiële e-mails",
    category_empty_finance_desc:
      "Afschriften, facturen en meldingen van banken en financiële diensten verschijnen hier.",
    category_empty_travel_title: "Geen reismails",
    category_empty_travel_desc:
      "Boekingen, reisschema's en bevestigingen verschijnen hier.",
    category_empty_shopping_title: "Geen winkelmails",
    category_empty_shopping_desc:
      "Bestelbevestigingen en verzendupdates verschijnen hier.",
    category_empty_newsletters_title: "Geen nieuwsbrieven",
    category_empty_newsletters_desc:
      "Nieuwsbrieven en mailinglijsten waarop je je abonneert, verschijnen hier.",
    category_empty_transactions_title: "Geen aankopen",
    category_empty_transactions_desc:
      "Bestellingen, betalingen en bonnen van winkels en diensten verschijnen hier.",
    filter_empty_title: "Geen berichten komen overeen met dit filter",
    filter_empty_clear: "Filter wissen",
    category_empty_custom_desc:
      "E-mails die voldoen aan de regels van deze categorie verschijnen hier.",
    block_sender_on_alias: "Afzender blokkeren op alias",
    block_sender_on_alias_success: "{{sender}} geblokkeerd op {{alias}}",
    block_sender_on_alias_failed:
      "Kan deze afzender niet blokkeren. Probeer het opnieuw.",
    block_sender_on_alias_tooltip:
      "Blokkeer deze afzender zodat hij {{alias}} niet bereikt",
    encrypted_message_unavailable:
      "Kan dit bericht niet ontsleutelen. De afzender heeft mogelijk een verouderde sleutel gebruikt.",
    pgp_password_protected_title: "Bericht met wachtwoordbeveiliging",
    pgp_password_protected_description:
      "De afzender heeft dit bericht met een wachtwoord versleuteld. Voer het wachtwoord in dat je hebt gekregen om het te lezen.",
    pgp_password_placeholder: "Wachtwoord",
    pgp_password_decrypt: "Ontsleutelen",
    pgp_password_decrypting: "Bezig met ontsleutelen...",
    pgp_password_incorrect:
      "Dat wachtwoord werkte niet. Vraag het na bij de afzender en probeer het opnieuw.",
    inbox: "Postvak in",
    sent: "Verzonden",
    drafts: "Concepten",
    starred: "Met ster",
    archive: "Archief",
    archive_action: "Archiveren",
    spam: "Spam",
    trash: "Prullenbak",
    scheduled: "Gepland",
    snoozed: "Uitgesteld",
    all_mail: "Alle e-mail",
    compose: "Opstellen",
    primary: "Primair",
    social: "Sociaal",
    promotions: "Promoties",
    updates: "Meldingen",
    forums: "Fora",
    purchases: "Aankopen",
    all: "Alles",
    reply: "Antwoorden",
    reply_all: "Allen antwoorden",
    react: "Reageren",
    you_reacted_with: "Je hebt gereageerd met {{emoji}}",
    reaction_sent: "Reactie verzonden",
    reacted_with: "{{name}} heeft gereageerd met {{emoji}}",
    forward: "Doorsturen",
    to: "Aan",
    cc: "Cc",
    bcc: "Bcc",
    subject: "Onderwerp",
    from: "Van",
    date: "Datum",
    attachments: "Bijlagen",
    translation_offer: "Dit bericht is in het {{language}}.",
    translation_translate: "Vertalen",
    translation_translate_to: "Vertalen naar het {{language}}",
    translation_message_language: "Taal van het bericht",
    translation_offer_download:
      "Dit bericht is in het {{language}}. Vertalen downloadt een taalpakket.",
    translation_translate_download: "Vertalen ({{size}} download)",
    translation_in_progress: "Vertalen op je apparaat…",
    translation_translated_from:
      "Vertaald uit het {{language}} op je apparaat.",
    translation_limited_quality:
      "De vertaalkwaliteit kan lager zijn voor deze taal.",
    translation_show_original: "Origineel tonen",
    translation_show_translation: "Vertaling tonen",
    translation_showing_original: "Het oorspronkelijke bericht wordt getoond.",
    translation_unavailable: "Kan dit bericht niet vertalen.",

    no_subject: "(Geen onderwerp)",
    no_messages: "Geen berichten",
    select_message_to_read: "Selecteer een bericht om te lezen",
    unread: "Ongelezen",
    mark_as_read: "Als gelezen markeren",
    mark_as_unread: "Als ongelezen markeren",
    find_emails_from: "E-mails van {{sender}} zoeken",
    move_to: "Verplaatsen naar",
    label: "Labelen",
    send: "Verzenden",
    discard: "Verwijderen",
    save_draft: "Concept opslaan",
    back: "Terug",
    archiving: "Archiveren...",
    mark_as_spam: "Als spam markeren",
    marking_as_spam: "Als spam markeren...",
    move_to_trash: "Naar prullenbak verplaatsen",
    moving_to_trash: "Naar prullenbak verplaatsen...",
    delete_permanently: "Permanent verwijderen",
    deleting_permanently: "Permanent verwijderen...",
    sending_in: "Verzenden over",
    press_to_undo: "om ongedaan te maken",
    tap_undo_to_cancel: "Tik op ongedaan maken om te annuleren",
    cancel_sending: "Verzenden van e-mail annuleren",
    send_immediately: "E-mail direct verzenden",
    new_message: "Nieuw bericht",
    expand_compose: "Opstelvenster uitvouwen",
    minimize_compose: "Opstelvenster minimaliseren",
    resize_compose: "Grootte van opstelvenster wijzigen",
    resize_image: "Grootte van afbeelding wijzigen",
    image_options: "Afbeeldingsopties",
    image_size_small: "Klein",
    image_size_best_fit: "Passend",
    image_size_actual: "Oorspronkelijke grootte",
    image_edit_alt_text: "Alternatieve tekst bewerken",
    image_alt_text_label: "Alternatieve tekst",
    close_compose: "Opstelvenster sluiten",
    enter_fullscreen: "Volledig scherm openen",
    exit_fullscreen: "Volledig scherm sluiten",
    draft: "Concept",
    to_label: "Aan",
    cc_label: "Cc",
    bcc_label: "Bcc",
    encrypted: "Versleuteld",
    snooze: "Uitstellen",
    unsnooze: "Uitstel opheffen",
    pin: "Vastpinnen",
    pin_to_top: "Bovenaan vastpinnen",
    unpin: "Losmaken",
    mute: "Dempen",
    print: "Afdrukken",
    view_source: "Bron bekijken",
    show_plain_text: "Tonen als platte tekst",
    show_original: "Origineel tonen",
    share: "Delen",
    removing_returns_to_sent:
      "Als je het uit de map verwijdert, komt het terug in Verzonden.",
    move_to_folder: "Naar map verplaatsen",
    apply_label: "Label toepassen",
    select: "Selecteren",
    selected: "geselecteerd",
    mark_all_read: "Alles als gelezen markeren",
    empty_trash: "Prullenbak legen",
    empty_spam: "Spam legen",
    report_phishing: "Phishing melden",
    not_spam: "Geen spam",
    not_spam_reports_domains:
      "Hiermee worden het afzenderdomein, de linkdomeinen van het bericht en een hash van het afzenderadres aan Aster gemeld.",
    pending_send_failed: "Dit bericht kan niet worden verstuurd.",
    pending_send_offline:
      "Wachten op verbinding. Dit bericht wordt verstuurd zodra je weer online bent.",
    offline_saved_copy:
      "Je bent offline. Dit is de kopie die op dit apparaat is opgeslagen.",
    send_failed_title: "Dit bericht is niet bezorgd.",
    send_failed_help: "Controleer het adres en verstuur het bericht opnieuw.",
    spam_reasons_title: "Dit bericht is naar spam verplaatst",
    spam_reason_content_analysis: "De inhoud van dit bericht lijkt op spam",
    spam_reason_spf_fail:
      "De afzender is niet geslaagd voor de SPF-verificatie",
    spam_reason_dkim_fail:
      "Het bericht is niet geslaagd voor de DKIM-handtekeningverificatie",
    spam_reason_dmarc_fail:
      "Het domein van de afzender is niet geslaagd voor de DMARC-authenticatie",
    spam_reason_missing_headers: "Het bericht mist standaard e-mailheaders",
    spam_reason_reply_to_mismatch:
      "Het antwoordadres komt niet overeen met de afzender",
    spam_reason_future_dated: "Het bericht is gedateerd in de toekomst",
    spam_reason_phishing_url:
      "Het bevat een link die op een phishing-blokkeerlijst staat",
    spam_reason_phishing_domain:
      "Het verwijst naar een domein dat met phishing wordt geassocieerd",
    spam_reason_user_spam_learning:
      "Je hebt eerder spam van het domein van deze afzender gemeld",
    spam_reason_global_domain_reputation:
      "Het domein van de afzender heeft een slechte reputatie",
    spam_reason_auth_hard_fail: "De afzender kon niet worden geverifieerd",
    spam_reason_sender_marked_spam: "Je hebt deze afzender als spam gemarkeerd",
    block_sender: "Afzender blokkeren",
    block_sender_spam_warning:
      "Nieuwe e-mails van deze afzender gaan naar spam. Je kunt de afzender later deblokkeren via je blokkeerlijst.",
    block_sender_confirm_message:
      "{{email}} blokkeren? Je ontvangt geen e-mails meer van deze afzender.",
    unblock_sender: "Afzender deblokkeren",
    unsubscribe: "Uitschrijven",
    copy_code: "Code kopiëren",
    copy_code_value: "Code {{code}} kopiëren",
    code_card_title: "Je code",
    code_card_caption: "Aster heeft deze code op je apparaat gevonden.",
    copy_subject: "Onderwerp kopiëren",
    code_copied: "Code gekopieerd",
    subject_copied: "Onderwerp gekopieerd",
    unsubscribe_confirm_message: "Uitschrijven van deze mailinglijst?",
    max_composers_warning:
      "Je kunt maximaal drie opstelvensters tegelijk open hebben. Sluit er een om een nieuwe te starten. Je concepten zijn opgeslagen.",
    edit_draft: "Concept bewerken",
    schedule: "Plannen",
    scheduling: "Plannen",
    saved: "Opgeslagen",
    write_message: "Schrijf je bericht...",
    show_quoted_text: "Geciteerde tekst tonen",
    hide_quoted_text: "Geciteerde tekst verbergen",
    remove_quoted_text: "Geciteerde tekst verwijderen",
    edit_quoted_text: "Geciteerde tekst bewerken",
    quoted_text_removed: "Geciteerde tekst verwijderd",
    restore_quoted_text: "Herstellen",
    quote_withheld:
      "De oorspronkelijke tekst is niet opgenomen omdat deze uit een versleuteld bericht komt.",
    reply_without_quote:
      "De oorspronkelijke tekst is niet opgenomen in dit antwoord.",
    include_quoted_text: "Tekst opnemen",
    quote_withheld_with_attachments:
      "De oorspronkelijke tekst en bijlagen zijn niet opgenomen omdat deze uit een versleuteld bericht komen. Bijlagen: {{names}}",
    include_text_and_attachments: "Tekst en bijlagen opnemen",
    quote_check_recipients:
      "De oorspronkelijke tekst komt uit een versleuteld bericht. Controleer de ontvangers voordat je de tekst verstuurt.",
    confirm_quote_recipients: "Ontvangers bevestigen",
    quote_choice_title: "Oorspronkelijke tekst opnemen?",
    quote_choice_body:
      "Deze tekst komt uit een versleuteld bericht. Als je de tekst opneemt, kan iedereen aan wie je dit stuurt de tekst lezen.",
    quote_choice_body_with_attachments:
      "Deze tekst en bijlagen komen uit een versleuteld bericht. Als je ze opneemt, kan iedereen aan wie je dit stuurt ze lezen. Bijlagen: {{names}}",
    leave_out_quoted_text: "Weglaten",
    attach_encrypted_title: "Dit bericht bijvoegen?",
    attach_encrypted_body:
      "Dit bericht was versleuteld toen je het ontving. De bijgevoegde kopie is ontsleuteld, dus iedereen aan wie je de kopie stuurt, kan deze lezen.",
    attach_message_action: "Bijvoegen",
    show_forwarded: "Doorgestuurd tonen",
    hide_forwarded: "Doorgestuurd verbergen",
    delete_this_draft: "Dit concept verwijderen?",
    all_emails: "Alle e-mails",
    unread_only: "Alleen ongelezen",
    read_only: "Alleen gelezen",
    with_attachments: "Met bijlagen",
    filter: "Filteren",
    views: "Weergaven",
    quick_actions: "Snelle acties",
    archive_all_read_emails: "Alle gelezen e-mails archiveren",
    delete_emails_older_than_30_days: "E-mails ouder dan 30 dagen verwijderen",
    sender_actions: "Afzenderacties",
    archive_all_from_sender: "Alles van afzender archiveren...",
    delete_all_from_sender: "Alles van afzender verwijderen...",
    move_all_from_sender: "Alles van afzender verplaatsen naar...",
    smart_actions: "Slimme acties",
    snooze_similar_emails: "Vergelijkbare e-mails uitstellen",
    bulk_unsubscribe: "Massaal uitschrijven",
    archive_all_newsletters: "Alle nieuwsbrieven archiveren",
    scanning_for_newsletters: "Nieuwsbrieven zoeken...",
    archiving_newsletters: "Nieuwsbrieven archiveren...",
    mark_all_read_confirm_title: "Alles als gelezen markeren?",
    mark_all_read_confirm_message:
      "Dit markeert elke ongelezen e-mail in je inbox als gelezen.",
    archive_all_read_confirm_title: "Alle gelezen e-mails archiveren?",
    archive_all_read_confirm_message:
      "Dit archiveert elke gelezen e-mail in je inbox. Je kunt dit direct daarna ongedaan maken.",
    delete_old_confirm_title: "E-mails ouder dan 30 dagen verwijderen?",
    delete_old_confirm_message:
      "Dit verplaatst elke e-mail ouder dan 30 dagen naar de prullenbak. Je kunt dit direct daarna ongedaan maken.",
    delete_all: "Alles verwijderen",
    archive_subtitle: "Archiveer e-mails om je inbox schoon te houden",
    trash_subtitle: "Verwijderde e-mails verschijnen hier",
    compose_email: "E-mail opstellen",
    one_hour_option: "1 uur",
    twenty_four_hours_option: "24 uur",
    seven_days_option: "7 dagen",
    thirty_days_option: "30 dagen",
    search_messages: "Doorzoek je berichten...",
    search_by_sender: "Zoeken op afzender",
    filter_by_attachments: "Filteren op bijlagen",
    filter_by_status: "Filteren op status",
    search_by_recipient: "Zoeken op ontvanger",
    search_in_subject: "Zoeken in onderwerp",
    searching: "Zoeken...",
    empty_trash_button: "Prullenbak legen",
    empty_spam_button: "Spam legen",
    archived_label: "Gearchiveerd",
    write_reply: "Schrijf je antwoord...",
    trash_messages_confirmation:
      "De geselecteerde berichten gaan naar de Prullenbak en je kunt ze daar herstellen.",
    delete_messages_title: "Berichten verwijderen",
    delete_messages_confirmation:
      "Hiermee worden de geselecteerde berichten definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    confirm_bulk_action_scope_description_one:
      "Dit raakt de e-mail in {{scope}}.",
    confirm_bulk_action_count_description_one: "Dit raakt 1 e-mail.",
    remove_from_folder: "Uit map verwijderen",
    remove_label: "Label verwijderen",
    confirm_bulk_action_title: "Bulkactie bevestigen",
    bulk_action_index_not_ready:
      "Dit tabblad wordt nog geïndexeerd. Probeer het zo opnieuw.",
    bulk_action_index_building:
      "Dit tabblad wordt nog geïndexeerd. Je actie start zodra de index klaar is.",
    bulk_action_index_capped:
      "Dit tabblad bevat te veel gesprekken om in één keer bij te werken. Selecteer gesprekken en probeer het opnieuw.",
    archive_messages_confirmation: "De geselecteerde berichten archiveren?",
    spam_email_sender_message:
      "Dit bericht gaat naar Spam, samen met andere berichten van deze afzender in deze weergave. Nieuwe berichten van deze afzender komen ook in Spam terecht.",
    mark_spam_title: "Als spam markeren?",
    mark_spam_confirmation: "De geselecteerde berichten als spam markeren?",
    archive_email_title: "E-mail archiveren?",
    delete_email_confirmation:
      "Hiermee wordt de e-mail definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    empty_trash_confirmation:
      "Hiermee wordt alles in de prullenbak definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    empty_tag_subtitle: "E-mails met dit label verschijnen hier",
    self_destructs_in: "Vernietigt zichzelf over {{time}}",
    expires_in_time: "Verloopt over {{time}}",
    cancel_scheduled_confirmation:
      "Hiermee wordt de geplande e-mail geannuleerd en wordt je tekst verwijderd. Wil je hem als concept bewaren, open dan de e-mail en kies Bewerken.",
    shipping_label_created: "Label aangemaakt",
    shipping_shipped: "Verzonden",
    shipping_in_transit: "Onderweg",
    shipping_out_for_delivery: "Uit voor bezorging",
    shipping_delivered: "Bezorgd",
    shipping_delivery_exception: "Bezorgingsuitzondering",
    shipping_status_unknown: "Status onbekend",
    bold: "Vet",
    italic: "Cursief",
    underline: "Onderstrepen",
    strikethrough: "Doorhalen",
    blockquote: "Citaatblok",
    horizontal_rule: "Horizontale lijn",
    bullet_list: "Opsommingslijst",
    numbered_list: "Genummerde lijst",
    insert_link: "Link invoegen",
    insert_image: "Afbeelding invoegen",
    attach_file: "Bestand bijvoegen",
    text_alignment: "Tekstuitlijning",
    text_formatting: "Tekstopmaak",
    align_left: "Links uitlijnen",
    align_center: "Centreren",
    align_right: "Rechts uitlijnen",
    add_file: "Bestand toevoegen",
    drop_to_attach: "Sleep hierheen om bij te voegen",
    attaching_original_files: "Oorspronkelijke bestanden worden toegevoegd",
    compose_total_size: "Totale grootte",
    display_text_placeholder: "Weergavetekst",
    url_placeholder: "https://voorbeeld.nl",
    schedule_send: "Gepland verzenden",
    insert_template: "Sjabloon invoegen",
    insert_signature: "Handtekening invoegen",
    no_signature: "Geen handtekening",
    self_destruct: "Zelfvernietiging",
    self_destruct_after: "Zelfvernietiging na",
    self_destruct_tooltip:
      "Deze e-mail wordt permanent verwijderd nadat de timer is verlopen",
    search_history: "Zoekgeschiedenis",
    search_error: "Kan de zoekopdracht niet voltooien. Probeer het opnieuw.",
    delete_draft_confirmation:
      "Hiermee worden het concept en alle niet-opgeslagen wijzigingen definitief verwijderd.",
    plain_text_warning:
      "Als je overschakelt naar platte tekst, wordt alle opmaak uit dit concept verwijderd en kun je die niet herstellen. Je andere concepten worden niet beïnvloed.",
    remove_formatting: "Opmaak verwijderen",
    font_color: "Tekstkleur",
    highlight_color: "Markeerkleur",
    remove_highlight: "Markering verwijderen",
    write_message_placeholder: "Schrijf bericht",
    enter_password_placeholder: "Voer wachtwoord in...",
    folder: "Map",
    empty_inbox_title: "Je inbox is leeg",
    empty_inbox_subtitle: "Nieuwe berichten verschijnen hier",
    empty_all_title: "Hier staat nog geen e-mail",
    empty_all_subtitle:
      "Hier verschijnt alles uit je account, behalve spam en prullenbak",
    empty_sent_title: "Geen verzonden berichten",
    empty_sent_subtitle: "Berichten die je verzendt verschijnen hier",
    empty_drafts_title: "Geen concepten",
    empty_drafts_subtitle: "Concepten waar je aan werkt verschijnen hier",
    empty_starred_title: "Geen berichten met ster",
    empty_archive_title: "Niets gearchiveerd",
    empty_spam_title: "Geen spam",
    empty_spam_subtitle:
      "Berichten die als spam zijn gemarkeerd, verschijnen hier",
    empty_trash_title: "Prullenbak is leeg",
    empty_folder_title: "Deze map is leeg",
    empty_folder_subtitle: "Verplaats e-mails hierheen om ze te organiseren",
    empty_tag_title: "Geen e-mails met dit label",
    empty_folder_named_title: "{{name}} is leeg",
    empty_tag_named_title: "Geen e-mails met het label {{name}}",
    empty_alias_named_title: "Geen e-mails voor {{name}}",
    empty_default_subtitle: "Nog niets om hier te tonen",
    add_label: "Label toevoegen",
    later_today_snooze: "Later vandaag (4 uur)",
    tomorrow_snooze: "Morgen (9:00)",
    this_weekend_snooze: "Dit weekend",
    next_week_snooze: "Volgende week",
    next_month_snooze: "Volgende maand",
    pick_date_time: "Datum en tijd kiezen",
    restore: "Herstellen",
    move_to_inbox: "Naar inbox verplaatsen",
    report_spam: "Spam melden",
    clear_selection: "Selectie wissen",
    archive_email_question: "E-mail archiveren?",
    move_to_trash_question: "Naar prullenbak verplaatsen?",
    archive_email_message: "Deze e-mail wordt verplaatst naar je Archiefmap.",
    trash_email_message: "Deze e-mail wordt verplaatst naar je Prullenbak.",
    toggle_filters: "Filters omschakelen",
    save_search: "Deze zoekopdracht opslaan",
    clear_search_data: "Zoekgegevens wissen",
    cancel_scheduled_email: "Geplande e-mail annuleren",
    cancel_scheduled_emails: "Geplande e-mails annuleren",
    cancel_scheduled_emails_body:
      "Hiermee worden de geplande e-mails geannuleerd en wordt je tekst verwijderd.",
    older_emails: "Oudere e-mails",
    email_content: "E-mailinhoud",
    remove_attachment: "Bijlage verwijderen",
    keep_scheduled: "Gepland houden",
    cancelling: "Annuleren...",
    cancel_email: "E-mail annuleren",
    go_to_inbox: "Ga naar inbox",
    go_to_sent: "Ga naar verzonden",
    go_to_drafts: "Ga naar concepten",
    go_to_starred: "Ga naar met ster",
    go_to_archive: "Ga naar archief",
    go_to_trash: "Ga naar prullenbak",
    go_to_spam: "Ga naar spam",
    go_to_scheduled: "Ga naar gepland",
    go_to_all_mail: "Ga naar alle e-mail",
    view_inbox: "Bekijk je inbox",
    view_sent: "Bekijk verzonden e-mails",
    view_drafts: "Bekijk concept-e-mails",
    view_starred: "Bekijk e-mails met ster",
    view_archived: "Bekijk gearchiveerde e-mails",
    view_deleted: "Bekijk verwijderde e-mails",
    view_spam: "Bekijk spam-e-mails",
    view_scheduled: "Bekijk geplande e-mails",
    view_all_mail: "Bekijk alle e-mails",
    start_new_message: "Begin een nieuw bericht te schrijven",
    mark_all_unread_as_read: "Markeer alle ongelezen e-mails als gelezen",
    move_read_to_archive: "Verplaats alle gelezen e-mails naar archief",
    move_old_to_trash: "Verplaats oude e-mails naar prullenbak",
    star_all_unread: "Alle ongelezen e-mails met ster markeren",
    add_star_unread: "Ster toevoegen aan alle ongelezen berichten",
    remove_all_stars: "Alle sterren verwijderen",
    unstar_all: "Ster verwijderen van alle e-mails met ster",
    permanently_delete_trash: "Alle items in prullenbak permanent verwijderen",
    move_spam_to_trash: "Alle spam-e-mails naar prullenbak verplaatsen",
    check_new_emails: "Op nieuwe e-mails controleren",
    switch_to_light: "Overschakelen naar lichte modus",
    switch_to_dark: "Overschakelen naar donkere modus",
    toggle_theme: "Wisselen tussen licht en donker thema",
    open_settings: "Instellingen openen",
    configure_preferences: "Je voorkeuren configureren",
    view_keyboard_shortcuts: "Alle sneltoetsen bekijken",
    log_out_label: "Uitloggen",
    log_out_account: "Uitloggen bij je account",
    category_navigation: "Navigatie",
    category_mail: "E-mail",
    category_view: "Weergave",
    sort_relevance: "Relevantie",
    sort_newest: "Nieuwste eerst",
    sort_oldest: "Oudste eerst",
    sort_sender: "Afzendernaam",
    filter_today: "Vandaag",
    filter_yesterday: "Gisteren",
    filter_this_week: "Deze week",
    filter_last_week: "Vorige week",
    filter_this_month: "Deze maand",
    filter_last_month: "Vorige maand",
    date_group_today: "Vandaag",
    date_group_yesterday: "Gisteren",
    date_group_this_week: "Deze week",
    date_group_last_week: "Vorige week",
    date_group_this_month: "Deze maand",
    date_group_last_month: "Vorige maand",
    date_group_older: "Ouder",
    sender_group_unknown: "Onbekende afzender",
    filter_has_attachment: "Heeft bijlage",
    filter_unread: "Ongelezen",
    filter_starred: "Met ster",
    filter_attachments: "Bijlagen",
    mark_read_title: "Als gelezen markeren",
    mark_unread_title: "Als ongelezen markeren",
    star_title: "Ster",
    unstar_title: "Ster verwijderen",
    has_attachments_search: "Heeft bijlagen",
    has_pdf_search: "Heeft PDF-bestanden",
    unread_emails_search: "Ongelezen e-mails",
    starred_emails_search: "E-mails met ster",
    in_sent_folder: "In verzonden map",
    after_date_search: "Na datum",
    search_exact_match: "Exacte overeenkomst",
    from_today_search: "Van vandaag",
    exclude_sender: "Afzender uitsluiten",
    please_enter_name: "Voer een naam in",
    contact: "Contactpersoon",
    emails: "E-mails",
    recent_searches: "Recente zoekopdrachten",
    saved_searches: "Opgeslagen zoekopdrachten",
    result_cache: "Resultaatcache",
    query: "Zoekopdracht",
    enter_search_name: "Voer een naam in voor deze zoekopdracht...",
    no_results_for: "Geen resultaten voor “{{query}}”",
    try_search_operators: "Probeer je zoekopdracht te verfijnen met operatoren",
    search_operators: "Zoekoperatoren",
    search_by_sender_subject_content: "Zoek op afzender, onderwerp of inhoud",
    has_attachments: "Heeft bijlagen",
    search_in: "Zoeken in",
    from_date: "Vanaf datum",
    to_date: "Tot datum",
    no_results_found: "Geen resultaten gevonden",
    search_filters_active:
      "Er zijn filters actief. Wis ze om meer resultaten te zien.",
    clear_filters: "Filters wissen",
    chip_date_range: "{{ from }} tot en met {{ to }}",
    view_all_results: "Alle resultaten bekijken voor “{{query}}”",
    folders: "Mappen",
    showing_results: "{{shown}} van {{total}} resultaten weergegeven",
    indexing: "Indexeren",
    active_filters: "Actieve filters:",
    quick_filters: "Snelfilters:",
    larger_than_search: "Groter dan 5 MB",
    navigate: "Navigeren",
    load_more_results: "Meer resultaten laden ({{remaining}} resterend)",
    contacts: "Contacten",
    scheduled_for: "Gepland voor",
    scheduled_send_failed_sending_disabled:
      "Dit geplande bericht is niet verstuurd omdat versturen uit staat voor het afzenderadres. Schakel versturen voor dat adres in bij Instellingen en plan het bericht opnieuw in.",
    scheduled_send_failed:
      "Dit bericht kon niet worden verzonden. Kies een nieuwe verzendtijd om het opnieuw te proberen.",
    spam_email_message: "Deze e-mail wordt verplaatst naar je Spammap.",
    delete_permanently_question: "Permanent verwijderen?",
    empty_spam_folder_question: "Spammap legen?",
    empty_spam_description:
      "Hiermee worden alle {{count}} berichten in spam definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    empty_spam_description_one:
      "Hiermee wordt {{count}} bericht in spam definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    empty_trash_question: "Prullenbak legen?",
    empty_trash_description:
      "Hiermee worden alle {{count}} berichten in de prullenbak definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    empty_trash_description_one:
      "Hiermee wordt {{count}} bericht in de prullenbak definitief verwijderd. Dit kan niet ongedaan worden gemaakt.",
    folder_not_found_title: "Kan deze map niet vinden",
    folder_not_found_subtitle:
      "Deze map is mogelijk verwijderd of heeft nooit bestaan. Kies een andere map in de zijbalk.",
    tag_not_found_title: "Kan dit label niet vinden",
    tag_not_found_subtitle:
      "Dit label is mogelijk verwijderd of heeft nooit bestaan. Kies een ander label in de zijbalk.",
    folder_locked_title: "Deze map is vergrendeld.",
    shortcut_next_email: "Volgende e-mail",
    shortcut_previous_email: "Vorige e-mail",
    shortcut_open_email: "E-mail openen",
    shortcut_close_back: "Sluiten / terug naar lijst",
    shortcut_delete_trash: "Verwijderen / prullenbak",
    shortcut_star_unstar: "Ster / ster verwijderen",
    shortcut_compose_new: "Nieuwe e-mail opstellen",
    shortcut_search: "Zoeken",
    shortcut_command_palette: "Opdrachtenpalet",
    shortcut_show_shortcuts: "Sneltoetsen tonen",
    shortcut_section_writing: "Tijdens het schrijven",
    shortcut_focus_to: "Naar het veld Aan",
    shortcut_focus_from: "Naar het veld Van",
    shortcut_focus_subject: "Naar het onderwerp",
    shortcut_add_cc: "Cc-ontvangers toevoegen",
    shortcut_add_bcc: "Bcc-ontvangers toevoegen",
    shortcut_next_field: "Volgend veld",
    shortcut_previous_field: "Vorig veld",
    shortcut_indent: "Inspringing vergroten",
    shortcut_outdent: "Inspringing verkleinen",
    shortcut_paste_plain: "Plakken als platte tekst",
    shortcut_redo: "Opnieuw",
    important: "Belangrijk",
    sent_by_me: "Door mij verzonden",
    most_recent: "Meest recent",
    end_of_results: "Einde van resultaten",
    open_in_new_window: "In nieuw venster openen",
    add_password: "Wachtwoord toevoegen",
    require_password_to_view: "Wachtwoord vereist om te bekijken",
    pick_expiration: "Vervaldatum kiezen",
    set_expiration: "Vervaldatum instellen",
    password_description:
      "Ontvangers hebben dit wachtwoord nodig om de e-mail te bekijken",
    no_password: "Geen wachtwoord",
    replying_to: "Antwoord aan {{name}}",
    reply_sent_successfully: "Antwoord verzonden",
    successfully_unsubscribed: "Uitgeschreven",
    unsubscribe_failed:
      "Uitschrijven is niet gelukt. Probeer het later opnieuw.",
    unsubscribe_on_website: "Schrijf je uit voor deze afzender op hun website.",
    unsubscribe_not_confirmed:
      "De afzender heeft het niet bevestigd. Schrijf je uit op hun website.",
    unsubscribe_use_email_link: "Gebruik de afmeldlink in de e-mail.",
    unsubscribe_some_need_website:
      "Bij sommige afzenders moet je je uitschrijven op hun website.",
    open_page: "Pagina openen",
    stop_receiving_from: "Stop met het ontvangen van e-mails van",
    send_email: "E-mail verzenden",
    order_number: "Bestelling #{{id}}",
    items: "Artikelen",
    more_items_count: "+{{count}} meer artikelen",
    more_items_count_one: "+{{count}} meer artikel",
    card_ending_in: "Kaart eindigend op {{last_four}}",
    purchase_extraction_privacy:
      "Lokaal uit je e-mail geëxtraheerd, en er wordt niets naar onze servers verzonden.",
    receipt_from: "Bon van {{merchant}}",
    receipt_number: "Bon nr. {{id}}",
    receipt_review_looks_right: "Klopt",
    receipt_review_not_right: "Klopt niet?",
    receipt_review_title: "Gegevens corrigeren",
    receipt_review_hide: "Deze kaart verbergen",
    receipt_review_saved:
      "Bongegevens bijgewerkt. Toekomstige bonnen van deze afzender gebruiken de gecorrigeerde naam.",
    receipt_review_thanks: "Bedankt voor je feedback",
    view_receipt: "Bon bekijken",
    view_order: "Bestelling bekijken",
    receipt_payment: "Betaling",
    order_from: "Bestelling van {{merchant}}",
    package_from: "Pakket van {{carrier}}",
    order_details: "Bestelgegevens",
    ordered_on: "Besteld op {{date}}",
    merchant: "Winkel",
    merchant_placeholder: "Naam van winkel of bedrijf",
    add_subject_placeholder: "Onderwerp toevoegen",
    order_number_label: "Bestelnummer",
    show_details: "Details tonen",
    hide_details: "Details verbergen",
    tracking_number: "Trackingnummer",
    delivered_on: "Bezorgd op {{date}}",
    expected_by: "Verwacht op {{date}}",
    shipped_on: "Verzonden op {{date}}",
    shipment_update: "Zendingsupdate",
    track_package: "Pakket volgen",
    external_content_blocked: "Externe inhoud geblokkeerd ({{message}})",
    message_deleted: "Dit bericht is verwijderd",
    unknown_recipient: "(onbekende ontvanger)",
    lines_count: "{{count}} regels",
    lines_count_one: "{{count}} regel",
    message_label: "bericht",
    messages_label: "berichten",
    star: "Ster",
    unstar: "Ster verwijderen",
    mark_unread: "Als ongelezen markeren",
    mark_read: "Als gelezen markeren",
    verified_sender: "Geverifieerd domein",
    verified_sender_desc:
      "De servers van Aster hebben gecontroleerd dat de afzender eigenaar is van {{domain}}.",
    sender_warning_title: "Controleer het adres van de afzender",
    sender_warning_address_in_name:
      "De naam van de afzender toont {{claimed}}, maar dit bericht komt van {{address}}.",
    sender_warning_lookalike_name:
      "De naam van de afzender is zo geschreven dat hij op {{claimed}} lijkt, maar dit bericht komt van {{address}}.",
    sender_warning_brand_name:
      "De naam van de afzender noemt {{claimed}}, maar dit bericht komt van {{address}}. Dat is geen bekend adres van {{claimed}}.",
    sender_warning_home_brand_name:
      "Dit bericht komt niet van Aster, maar van {{address}}. Aster vraagt nooit per e-mail om je wachtwoord of herstelzin.",
    sender_warning_lookalike_domain:
      "Het domein {{domain}} lijkt op {{claimed}}, maar is een ander domein.",
    sender_contact_notice:
      "Deze afzender heeft dezelfde naam als je contact {{name}}, maar gebruikt een ander adres.",
    sender_reply_to_notice:
      "Antwoorden op dit bericht gaan naar {{address}}. Dat adres hoort bij een ander domein dan de afzender.",
    email_auth_unverified: "Niet geverifieerd",
    email_auth_unverified_desc:
      "Aster kon niet bevestigen dat {{domain}} dit bericht heeft verzonden. Controleer of je de afzender kent voordat je links of bijlagen opent.",
    email_auth_label: "Afzenderauthenticatie: {{verdict}}",
    email_auth_partial: "Controles niet eenduidig",
    email_auth_partial_desc:
      "Sommige controles gaven ongebruikelijke resultaten voor {{domain}}. Wees voorzichtig met links en bijlagen.",
    email_auth_failed: "Authenticatie mislukt",
    email_auth_failed_desc:
      "Dit bericht heeft de controles niet doorstaan die bevestigen dat het door {{domain}} is verzonden. Het kan vervalst zijn.",
    email_auth_source: "Door Aster gecontroleerd toen het bericht binnenkwam.",
    email_auth_details_label: "Authenticatie:",
    email_auth_status_pass: "Geslaagd",
    email_auth_status_fail: "Mislukt",
    email_auth_status_none: "Niet gebruikt",
    email_auth_status_missing: "Niet gecontroleerd",
    mailed_by_label: "Verzonden door:",
    signed_by_label: "Ondertekend door:",
    reply_to_label: "Antwoorden naar:",
    authentication_section: "Authenticatie",
    reply_to_other_domain:
      "Antwoorden gaan naar een ander domein dan dat van de afzender.",
    mailing_list_label: "Mailinglijst:",
    list_unsubscribe_available: "Afmeldlink aanwezig",
    email_auth_summary_authenticated:
      "De controles bevestigen dat {{domain}} dit bericht heeft verzonden.",
    email_auth_summary_unverified:
      "De controles konden niet bevestigen dat {{domain}} dit bericht heeft verzonden.",
    email_auth_summary_unavailable:
      "Er zijn geen authenticatieresultaten beschikbaar voor dit bericht.",
    email_auth_spf_pass:
      "De verzendende server mag mail versturen namens dit domein.",
    email_auth_spf_fail:
      "De verzendende server mag geen mail versturen namens dit domein.",
    email_auth_dkim_pass:
      "De handtekening is geldig, dus het bericht is na het ondertekenen niet gewijzigd.",
    email_auth_dkim_fail:
      "De handtekening is ongeldig, of het bericht is na het ondertekenen gewijzigd.",
    email_auth_dmarc_pass:
      "Het bericht voldoet aan het beleid van het afzenderdomein.",
    email_auth_dmarc_fail:
      "Het bericht voldoet niet aan het beleid van het afzenderdomein. De afzender is mogelijk niet wie die beweert te zijn.",
    email_auth_check_none: "Het afzenderdomein gebruikt deze controle niet.",
    email_auth_check_missing:
      "Er is geen resultaat vastgelegd voor deze controle.",
    email_auth_check_other:
      "De controle gaf een ongebruikelijk resultaat: {{value}}.",
    header_help_received:
      "Een server die dit bericht onderweg naar jou heeft verwerkt. De bovenste is de recentste.",
    header_help_return_path:
      "Waar onbestelbaarheidsberichten naartoe gaan. SPF controleert het domein van dit adres.",
    header_help_authentication_results:
      "De resultaten van SPF, DKIM en DMARC, geschreven door de server die ze controleerde.",
    header_help_received_spf:
      "Het SPF-resultaat: of de verzendende server mail mag versturen namens het domein.",
    header_help_dkim_signature:
      "Een handtekening van het verzendende domein, zodat wijzigingen aan het bericht opvallen.",
    header_help_arc:
      "Bewaart de oorspronkelijke controleresultaten als een doorstuurdienst of mailinglijst het bericht doorgeeft.",
    header_help_message_id:
      "Een unieke ID die de afzender aan dit bericht heeft gegeven.",
    header_help_list_unsubscribe: "Hoe je je afmeldt voor deze mailinglijst.",
    header_help_spam: "Het oordeel en de score van het spamfilter.",
    header_added_before_aster:
      "Toegevoegd vóór aankomst bij Aster - niet geverifieerd",
    headers_formatted: "Opgemaakt",
    headers_raw: "Onbewerkt",
    headers_view_label: "Weergave van headers",
    copy_message_id: "Bericht-ID kopiëren",
    hide_source: "Bron verbergen",
    view_dark_mode: "Weergeven in donkere modus",
    exit_dark_mode: "Donkere modus verlaten",
    view_all_dark_mode: "Alles in donkere modus weergeven",
    exit_all_dark_mode: "Donkere modus voor alles verlaten",
    sent_label: "Verzonden",
    scheduled_label: "Gepland",
    trashed_label: "Verwijderd",
    spam_label: "Spam",
    spam_tip_general: "Dit bericht staat in je map Spam.",
    spam_tip_moved: "Dit bericht is na ontvangst naar Spam verplaatst.",
    spam_tip_sender:
      "Je hebt ervoor gekozen om berichten van deze afzender naar Spam te sturen.",
    spam_tip_rule:
      "Een van je regels of adresinstellingen heeft dit bericht naar Spam gestuurd.",
    spam_tip_filter:
      "Het spamfilter heeft dit bericht als waarschijnlijke spam gemarkeerd.",
    spam_tip_filter_unconfirmed:
      "Het spamfilter heeft dit bericht gemarkeerd en het is niet geslaagd voor de controles die bevestigen wie het heeft verzonden.",
    spam_tip_caution:
      "Open geen links of bijlagen en deel geen persoonlijke gegevens, tenzij je de afzender vertrouwt.",
    attachment_chips_more: "+{{count}} meer",
    page_of_total: "Pagina {{current}} van {{total}}",
    page_jump_newest: "Nieuwste",
    page_jump_oldest: "Oudste",
    page_jump_go_to: "Ga naar pagina",
    page_jump_input: "Paginanummer",
    page_jump_invalid: "Voer een pagina van 1 tot {{total}} in",
    total_pages_label: "{{count}} pagina's",
    total_pages_label_one: "{{count}} pagina",
    loading_preview: "Voorbeeld laden…",
    preview_failed:
      "Kan het voorbeeld niet laden. Open de e-mail om het te bekijken.",
    pdf_preview_failed:
      "Deze pdf kan hier niet worden getoond. Download de pdf om hem te openen.",
    pdf_password_title: "Deze pdf is beveiligd met een wachtwoord",
    pdf_password_description:
      "Voer het wachtwoord in om deze pdf te bekijken. Het wachtwoord blijft op dit apparaat.",
    pdf_password_label: "Pdf-wachtwoord",
    pdf_password_incorrect: "Dat wachtwoord is onjuist. Probeer het opnieuw.",
    pdf_password_submit: "Openen",
    pdf_password_protected: "Beveiligd met wachtwoord",
    move_n_conversations: "{{ count }} gesprekken verplaatsen",
    move_n_conversations_one: "{{count}} gesprek verplaatsen",
    move_n_conversations_other: "{{count}} gesprekken verplaatsen",
    view_message: "Bericht bekijken",
    open_full_view: "Openen in volledige weergave",
    blocking: "Blokkeren...",
    block: "Blokkeren",
    unsubscribe_title: "Uitschrijven",
    unsubscribe_from_sender_title: "Uitschrijven bij {{name}}?",
    unsubscribe_from_list_title: "Uitschrijven bij deze lijst?",
    unsubscribe_one_click_body:
      "Aster Mail verstuurt het uitschrijfverzoek voor je.",
    unsubscribe_mailto_body: "Aster Mail verstuurt een uitschrijfmail voor je.",
    unsubscribe_link_body:
      "Deze afzender verwerkt uitschrijvingen op zijn website.",
    unsubscribe_senders_title: "Uitschrijven bij {{count}} afzenders?",
    unsubscribe_senders_title_one: "Uitschrijven bij {{count}} afzender?",
    unsubscribe_bulk_body:
      "Aster Mail verstuurt een uitschrijfverzoek naar elke afzender die dat accepteert.",
    manual_unsubscribe_link: "Handmatige uitschrijflink:",
    empty_starred_subtitle:
      "Markeer belangrijke e-mails met een ster om ze snel terug te vinden",
    empty_snoozed_title: "Geen uitgestelde berichten",
    empty_snoozed_subtitle:
      "Uitgestelde berichten verschijnen hier tot ze terugkeren naar je inbox",
    enter_password_to_access:
      'Voer je wachtwoord in om "{{folder}}" te openen.',
    empty_scheduled_title: "Niets ingepland",
    empty_scheduled_subtitle:
      "E-mails die je voor later inplant, verschijnen hier",
    empty_alias_title: "Nog geen mail voor deze alias",
    empty_alias_subtitle:
      "Mail die naar of vanaf deze alias is verzonden, verschijnt hier",
    list_loading: "Laden",
    list_offline_waiting:
      "Je bent offline. Je e-mail wordt geladen zodra je weer verbinding hebt.",
    list_load_failed_title: "Je mail is niet geladen",
    use_arrows_to_navigate:
      "Gebruik de pijlen hierboven om tussen pagina's te navigeren",
    all_on_page_selected:
      "Alle {{ count }} gesprekken op deze pagina zijn geselecteerd.",
    all_on_page_selected_one:
      "{{ count }} gesprek op deze pagina is geselecteerd.",
    select_all_in_folder:
      "Alle {{ count }} gesprekken in {{ folder }} selecteren",
    select_all_in_folder_one: "{{ count }} gesprek in {{ folder }} selecteren",
    select_all_in_folder_unknown: "Alle gesprekken in {{ folder }} selecteren",
    all_in_folder_selected_unknown:
      "Alle gesprekken in {{ folder }} zijn geselecteerd.",
    all_in_folder_selected: "Alle {{ count }} gesprekken zijn geselecteerd.",
    all_in_folder_selected_one: "{{ count }} gesprek is geselecteerd.",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Antwoorden vanaf een ander adres?",
    reply_from_mismatch_message:
      "Deze e-mail is ontvangen op {{ received }}, maar je antwoord wordt verzonden vanaf {{ selected }}. Antwoorden vanaf een ander adres kan dit adres onthullen aan de afzender en het antwoord kan worden geweigerd.",
    reply_from_mismatch_use_received: "Ontvangstadres gebruiken",
    sending_disabled_badge: "Verzenden uitgeschakeld",
    shake_feedback_prompt: "Werkt er iets niet? Laat het ons weten.",
    shake_feedback_send: "Feedback sturen",
    shake_feedback_dismiss: "Nee, bedankt",
    reply_from_mismatch_banner:
      "Deze e-mail is ontvangen op {{ received }}, maar je antwoord wordt verzonden vanaf {{ selected }}.",
    reply_from_mismatch_banner_switch: "Verzenden vanaf {{ received }}",
    reply_from_mismatch_send_anyway: "Toch verzenden",
    reply_from_unknown_title: "Controleer het afzenderadres",
    reply_from_unknown_message:
      "Aster kan niet bepalen welk van je adressen deze e-mail heeft ontvangen. Je antwoord wordt verzonden vanaf {{ selected }}. Annuleer en kies eerst een ander adres als je vanaf een ander adres wilt verzenden.",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "Doorsturen als bijlage",
    forward_as_attachment_failed:
      "Deze e-mail kan niet worden bijgevoegd. Probeer het opnieuw.",
    priority: "Prioriteit",
    priority_high: "Hoog",
    priority_normal: "Normaal",
    priority_low: "Laag",
    high_priority: "Hoge prioriteit",
    low_priority: "Lage prioriteit",
    edit_subject: "Onderwerp bewerken",
    reset_subject: "Onderwerp resetten",
    field_not_editable: "Je kunt dit veld niet bewerken",
    reply_quote_header: "Op {{ date }} schreef {{ name }}:",
    download_file_named: "{{ filename }} downloaden",
    to_recipients_prefix: "aan {{ recipients }}",
    received_on_prefix: "ontvangen op {{ address }}",
    received_via_alias: "bezorgd op je alias {{ address }}",
    alias_sender_leaked_title: "Dit adres is mogelijk gelekt of verkocht",
    alias_sender_unexpected:
      "{{ domain }} is niet een van de websites die je hebt opgeslagen voor {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} heeft naar je ghost-alias {{ address }} geschreven, maar jij hebt niets geschreven in dit gesprek.",
    alias_sender_disable: "Dit adres uitschakelen",
    alias_sender_approve: "Deze afzender is in orde",
    exact_sent: "Verzonden: {{ date }}",
    exact_received: "Ontvangen: {{ date }}",
    forwarded_via: "via {{ address }}",
    forwarded_by_label: "Doorgestuurd door",
    new_reaction: "Nieuwe reactie",
    trash_auto_delete_notice:
      "Berichten worden {{ days }} dagen nadat ze naar de Prullenbak zijn verplaatst verwijderd.",
    spam_auto_delete_notice:
      "Berichten in Spam worden na {{ days }} dagen verwijderd.",
    trash_auto_delete_notice_family:
      "Berichten worden {{ days }} dagen nadat ze naar de Prullenbak zijn verplaatst verwijderd, zoals ingesteld door de familiebeheerder.",
    spam_auto_delete_notice_family:
      "Berichten in Spam worden na {{ days }} dagen verwijderd, zoals ingesteld door de familiebeheerder.",
    insert_link_title: "Link invoegen",
    add_link_to_selection: 'Een link toevoegen aan "{{text}}"',
    url_label: "URL",
    link_text_optional: "Linktekst (optioneel)",
    advanced_search: "Geavanceerd",
    load_external_content: "Externe inhoud laden",
    external_content_hidden: "Externe inhoud is verborgen",
    show_external_content: "Inhoud weergeven",
    trackers_blocked_count: "Geblokkeerde trackers: {{count}}",
    trackers_stay_blocked:
      "Trackers blijven geblokkeerd, ook als de inhoud wordt weergegeven.",
    always_load_images_from: "Afbeeldingen van {{domain}} altijd laden",
    image_loading_settings: "Afbeeldingsinstellingen",
    image: "afbeelding",
    images: "afbeeldingen",
    tracker: "tracker",
    trackers: "trackers",
    font: "lettertype",
    fonts: "lettertypen",
    stylesheet: "stijlblad",
    tracking_protection: "Trackingbeveiliging",
    spy_pixels_blocked: "Spionagepixels geblokkeerd",
    links_cleaned: "Links opgeschoond",
    email_is_clean:
      "Er zijn geen tracking-elementen gedetecteerd in deze e-mail.",
    param_removed_from_n_links: "{{param}} verwijderd uit {{count}} link(s)",
    n_blocked: "{{count}} geblokkeerd",
    official_sender: "Officieel Aster-adres",
    official_sender_desc:
      "Dit bericht komt van een officieel Aster-adres. Aster vraagt je nooit per e-mail om je wachtwoord of herstelzin.",
    system_sender_no_replies:
      "Dit adres verstuurt automatische berichten en kan geen antwoorden ontvangen.",
    message_details: "Berichtdetails",
    message_headers: "Berichtkoppen",
    message_id_label: "Bericht-ID:",
    size_label: "Grootte:",
    encryption_label: "Versleuteling:",
    format_label: "Indeling:",
    format_html: "HTML",
    format_plain_text: "Platte tekst",
    format_html_and_plain_text: "HTML en platte tekst",
    location_label: "Locatie:",
    zero_access_encrypted: "End-to-end versleuteld",
    download_headers: "Downloaden",
    copy_headers: "Kopiëren",
    headers_copied: "Koppen gekopieerd",
    no_raw_headers: "Ruwe koppen zijn niet beschikbaar voor dit bericht.",
    show_headers: "Volledige koppen tonen",
    hide_headers: "Koppen verbergen",
    show_trimmed_content: "Verkorte inhoud tonen",
    bounced: "Geretourneerd",
    delivered: "Bezorgd",
    n_messages: "{{ count }} berichten",
    attachment_singular: "Bijlage",
    load_attachments: "Bijlagen laden",
    forwarded_count: "{{ count }} doorgestuurd",
    forwarded_count_k: "{{ count }}k doorgestuurd",
    last_forwarded: "Laatste: {{ date }}",
    notification_new_email: "Nieuwe e-mail van {{ sender }}",
    notification_reply: "{{ sender }} heeft geantwoord",
    notification_mention: "{{ sender }} heeft je vermeld",
    filter_not_prefix: "Niet ",
    filter_from: "Van: {{ value }}",
    filter_to: "Aan: {{ value }}",
    filter_contact: "Contact: {{ value }}",
    filter_subject: "Onderwerp: {{ value }}",
    filter_no_attachments: "Geen bijlagen",
    filter_has_type: "Heeft {{ type }}",
    filter_no_type: "Geen {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Afbeelding",
    filter_type_document: "Document",
    filter_type_spreadsheet: "Spreadsheet",
    filter_type_video: "Video",
    filter_type_audio: "Audio",
    filter_type_archive: "Archief",
    filter_read: "Gelezen",
    filter_not_starred: "Geen ster",
    filter_in: "In: {{ value }}",
    filter_before: "Voor: {{ value }}",
    filter_after: "Na: {{ value }}",
    filter_date: "Datum: {{ value }}",
    filter_label: "Label: {{ value }}",
    filter_folder: "Map: {{ value }}",
    filter_filename: "Bestandsnaam: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Groter: {{ value }}",
    filter_smaller: "Kleiner: {{ value }}",
    filter_size: "Grootte: {{ value }}",
    search_scope_label: "Zoeken",
    search_scope_all: "Alle e-mail",
    search_from_placeholder: "naam@example.com",
    search_to_placeholder: "naam@example.com",
    search_subject_placeholder: "Woorden in het onderwerp",
    search_has_words_placeholder: "Woorden ergens in het bericht",
    search_does_not_have_placeholder: "Woorden om uit te sluiten",
    search_has_words: "Bevat de woorden",
    search_section_message: "Bericht",
    search_section_filters: "Filters",
    search_does_not_have: "Bevat niet",
    search_size_label: "Grootte",
    search_size_op: "Groottevergelijker",
    search_size_unit: "Grootteëenheid",
    search_size_greater: "groter dan",
    search_size_less: "kleiner dan",
    search_date_within: "Datum binnen",
    search_within_any: "Elke tijd",
    search_within_1_day: "1 dag",
    search_within_3_days: "3 dagen",
    search_within_1_week: "1 week",
    search_within_2_weeks: "2 weken",
    search_within_1_month: "1 maand",
    search_within_3_months: "3 maanden",
    search_within_6_months: "6 maanden",
    search_within_1_year: "1 jaar",
    search_message_content: "Berichtinhoud doorzoeken",
    create_filter: "Filter aanmaken",
    search_placeholder_hint: "Zoek in mail, contacten en mappen",
    try_adjusting_filters:
      "Probeer je filters aan te passen of op iets anders te zoeken",
    no_emails_match_query: "Geen e-mails komen overeen met “{{query}}”",
    showing_results_for: "Resultaten voor “{{corrected}}”",
    search_instead_for: "Zoek in plaats daarvan naar “{{original}}”",
    more_folders_count: "+{{count}} meer mappen",
    folder_item_count: "{{count}} items",
    folder_item_count_singular: "{{count}} item",
    indexing_messages: "Berichten indexeren...",
    message_download_status:
      "Downloadstatus van berichten: {{done}} van {{total}}",
    message_download_count: "Gedownloade berichten: {{done}}",
    estimated_time_remaining: "Geschatte resterende tijd: {{duration}}",
    download_paused: "Download gepauzeerd",
    pause_download_action: "Pauzeren",
    resume_download_action: "Hervatten",
    search_index_title: "E-mail wordt geïndexeerd",
    search_index_paused_title: "Indexeren gepauzeerd",
    search_index_progress: "{{done}} van {{total}} geïndexeerd",
    search_index_progress_unknown: "{{done}} geïndexeerd",
    search_index_why:
      "Je e-mail is end-to-end versleuteld, dus alleen je apparaat kan erin zoeken. Aster downloadt je berichtenlijst en ontsleutelt afzender, onderwerp en datum naar een privé-index die in deze browser blijft. De index wordt één keer gemaakt voor elke browser of elk apparaat waarop je inlogt en daarna stil bijgewerkt wanneer e-mail binnenkomt, verandert of wordt verwijderd. Resultaten verschijnen terwijl het bezig is en je kunt het op elk moment pauzeren.",
    search_index_why_content:
      "Zoeken in inhoud staat aan, dus de tekst van berichten wordt ook geïndexeerd. Dit duurt langer en gebruikt meer opslag op dit apparaat.",
    search_index_resume: "Hervatten",
    search_searching_title: "Je e-mail wordt doorzocht",
    search_index_preparing: "Je privé-index wordt voorbereid",
    search_index_eta_under_minute: "Minder dan een minuut te gaan",
    search_index_eta_minutes: "Nog ongeveer {{value}} minuten",
    search_index_eta_minutes_one: "Nog ongeveer {{value}} minuut",
    search_index_eta_hours: "Nog ongeveer {{value}} uur",
    search_index_eta_hours_one: "Nog ongeveer {{value}} uur",
    search_index_live_hint:
      "Overeenkomsten verschijnen zodra ze gevonden zijn.",
    search_searching_more: "Meer e-mail wordt doorzocht",
    search_index_why_label: "Waarom zoeken een index nodig heeft",
    searching_message_content: "Berichtinhoud doorzoeken",
    search_taking_too_long: "Zoeken duurt te lang",
    search_refine_terms:
      "Probeer je zoekopdracht te verfijnen met specifiekere termen.",
    refine_your_search_action: "Zoekopdracht verfijnen",
    turn_off_indexing_action: "Indexering uitschakelen",
    search_message_content_help: "Over het doorzoeken van berichtinhoud",
    search_message_content_help_body:
      "Je berichten zijn end-to-end versleuteld, dus ze moeten worden gedownload en geïndexeerd op dit apparaat voordat de tekst kan worden doorzocht. Dit kan aanzienlijke opslag gebruiken. De index verlaat dit apparaat nooit en wordt verwijderd wanneer je uitlogt.",
    op_search_by_sender: "Zoeken op afzender",
    op_search_by_recipient: "Zoeken op ontvanger",
    op_search_in_subject: "Zoeken in onderwerp",
    op_has_attachments: "Heeft bijlagen",
    op_has_pdf: "Heeft PDF-bijlagen",
    op_has_image: "Heeft afbeeldingsbijlagen",
    op_has_document: "Heeft documentbijlagen",
    op_has_spreadsheet: "Heeft spreadsheetbijlagen",
    op_has_video: "Heeft videobijlagen",
    op_has_audio: "Heeft audiobijlagen",
    op_has_archive: "Heeft archiefbijlagen",
    op_unread_emails: "Ongelezen e-mails",
    op_starred_emails: "E-mails met ster",
    op_read_emails: "Gelezen e-mails",
    op_in_inbox: "In inbox",
    op_in_sent: "In verzonden map",
    op_in_trash: "In prullenbak",
    op_in_drafts: "In concepten",
    chip_any_time: "Elk moment",
    chip_last_7_days: "Laatste 7 dagen",
    chip_last_30_days: "Laatste 30 dagen",
    chip_last_6_months: "Laatste 6 maanden",
    chip_last_year: "Afgelopen jaar",
    chip_older_than_year: "Ouder dan een jaar",
    chip_custom_range: "Aangepast bereik",
    chip_has_attachment: "Heeft bijlage",
    chip_attachment_image: "Afbeelding",
    chip_attachment_document: "Document",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Ongelezen",
    chip_name_or_email: "Naam of e-mail",
    chip_no_people: "Geen overeenkomende personen",
    chip_advanced_search: "Geavanceerd zoeken",
    chip_everywhere: "Overal",
    chip_everywhere_hint: "Inclusief Spam en Prullenbak",
    spam_trash_hidden_notice:
      "Sommige berichten in Spam en Prullenbak komen overeen met je zoekopdracht.",
    search_index_partial:
      "Je e-mail is op dit apparaat nog niet volledig geïndexeerd, dus er kunnen berichten ontbreken in deze resultaten.",
    search_index_incomplete:
      "Een deel van je zoekindex kon op dit apparaat niet worden gelezen, dus sommige berichten ontbreken mogelijk in deze resultaten.",
    view_spam_trash_messages: "Berichten bekijken",
    search_scope_anywhere: "Mail, spam en prullenbak",
    op_in_anywhere: "Overal, inclusief spam en prullenbak",
    op_before_date: "Voor datum (JJJJ-MM-DD)",
    op_after_date: "Na datum (JJJJ-MM-DD)",
    op_from_today: "Van vandaag",
    op_from_yesterday: "Van gisteren",
    op_from_this_week: "Van deze week",
    op_from_last_week: "Van vorige week",
    op_from_this_month: "Van deze maand",
    op_from_last_month: "Van vorige maand",
    op_larger_than: "Groter dan (bijv. 5mb)",
    op_smaller_than: "Kleiner dan (bijv. 1mb)",
    op_size_range: "Grootterange (bijv. 1mb-10mb)",
    op_search_filename: "Naam bijlagebestand doorzoeken",
    op_search_by_label: "Zoeken op label",
    op_search_by_folder: "Zoeken op map",
    op_search_by_message_id: "Zoeken op bericht-ID",
    op_exclude_sender: "Afzender uitsluiten",
    op_without_attachments: "Zonder bijlagen",
    keep_subscription: "Abonnement behouden",
    open_unsubscribe_page: "Uitschrijfpagina openen",
    sort_by: "Sorteren op",
    sort_date: "Datum",
    sort_field_sender: "Afzender",
    sort_field_subject: "Onderwerp",
    sort_field_size: "Grootte",
    sort_a_to_z: "A tot Z",
    sort_z_to_a: "Z tot A",
    sort_largest_first: "Grootste eerst",
    sort_smallest_first: "Kleinste eerst",
    sort_waiting_for_index:
      "Beschikbaar zodra zoeken klaar is met indexeren ({{percent}}%)",
    sort_not_with_categories: "Niet beschikbaar met inboxcategorieën",
    sort_only_by_date_here: "Hier alleen op datum",
    list_load_more_failed: "Kan niet meer e-mails laden.",
    newest_first: "Nieuwste eerst",
    oldest_first: "Oudste eerst",
    archive_conversation_count: "Gesprek archiveren ({{count}} berichten)",
    move_conversation_to_trash_count:
      "Gesprek naar prullenbak ({{count}} berichten)",
    translation_unsupported: "{{language}} wordt nog niet ondersteund.",
    translation_unsupported_info_title: "Waarom dit niet is vertaald",
    translation_unavailable_info_title: "Waarom dit niet is vertaald",
    translation_unsupported_info_body:
      "Vertalen gebeurt volledig op je apparaat, dus het werkt alleen met de taalpakketten die Aster meelevert. Er is nog geen pakket voor {{language}}, en er is niets naar een server gestuurd.",
    translation_unsupported_info_body_list:
      "Vertalen gebeurt volledig op je apparaat, dus het werkt alleen met de taalpakketten die Aster meelevert. Er is nog geen pakket voor {{language}}. Nu beschikbaar: {{languages}}. Er is niets naar een server gestuurd.",
    translation_unavailable_info_body:
      "De vertaler op het apparaat kon dit bericht niet afmaken. Dit kan gebeuren als het taalpakket nog wordt gedownload, het bericht meerdere talen mengt of het vooral uit namen, cijfers en links bestaat. Er is niets naar een server gestuurd.",
    more_folders_count_one: "+{{count}} map",
    more_folders_count_other: "+{{count}} mappen",
    more_messages_count: "{{count}} berichten meer",
    more_messages_count_one: "{{count}} bericht meer",
    more_messages_count_other: "{{count}} berichten meer",
    reply_to_name: "Antwoord aan {{name}}",
    reply_all_to_name: "Antwoord aan {{name}} en iedereen",
    forward_message_heading: "Bericht doorsturen",
    param_removed_from_n_links_one: "{{param}} verwijderd uit {{count}} link",
    param_removed_from_n_links_other:
      "{{param}} verwijderd uit {{count}} links",
    bulk_trash_title: "{{count}} e-mails naar de prullenmand verplaatsen?",
    bulk_trash_title_one: "1 e-mail naar de prullenmand verplaatsen?",
    bulk_trash_title_other:
      "{{count}} e-mails naar de prullenmand verplaatsen?",
    confirm_bulk_action_count_description: "Dit raakt alle {{count}} e-mails.",
    confirm_bulk_action_count_description_other:
      "Dit raakt alle {{count}} e-mails.",
    confirm_bulk_action_scope_description:
      "Dit raakt alle {{count}} e-mails in {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Dit raakt alle {{count}} e-mails in {{scope}}.",
    sender_rule_confirm: "Regel aanmaken",
    sender_rule_created:
      "Nieuwe berichten van deze afzender komen nu in {{category}}.",
    sender_rule_offer:
      "Je verplaatst berichten van {{sender}} vaak naar {{category}}. Wil je dat automatisch doen?",
    category_future_prompt_one:
      "Verplaatst naar {{category}}. Dit ook doen voor toekomstige berichten van {{sender}}?",
    category_future_prompt_many:
      "Verplaatst naar {{category}}. Dit ook doen voor toekomstige berichten van deze {{count}} afzenders?",
    category_future_done_one:
      "Toekomstige berichten van {{sender}} gaan naar {{category}}.",
    category_future_done_many:
      "Toekomstige berichten van deze {{count}} afzenders gaan naar {{category}}.",
    screener_everyone_at: "iedereen bij @{{domain}}",
    screener_result_let_in:
      "{{who}} toegelaten. {{count}} e-mails verplaatst naar {{place}}.",
    screener_result_let_in_one:
      "{{who}} toegelaten. {{count}} e-mail verplaatst naar {{place}}.",
    screener_result_blocked:
      "{{who}} geblokkeerd. {{count}} e-mails verplaatst naar de Prullenbak.",
    screener_result_blocked_one:
      "{{who}} geblokkeerd. {{count}} e-mail verplaatst naar de Prullenbak.",
    screener_result_spam:
      "{{who}} naar Spam gestuurd. {{count}} e-mails verplaatst naar Spam.",
    screener_result_spam_one:
      "{{who}} naar Spam gestuurd. {{count}} e-mail verplaatst naar Spam.",
    screener_sender_gone:
      "Deze afzender is al op een ander apparaat afgehandeld.",
    screener_undo_failed: "Ongedaan maken mislukt. Probeer het opnieuw.",
    screener_banner_title: "{{count}} nieuwe afzenders wachten",
    screener_banner_title_one: "{{count}} nieuwe afzender wacht",
    screener_banner_body:
      "Hun e-mail wordt vastgehouden tot je beslist. De oudste wacht al {{count}} dagen.",
    screener_banner_body_one:
      "Hun e-mail wordt vastgehouden tot je beslist. De oudste wacht al {{count}} dag.",
    screener_banner_body_today:
      "Hun e-mail wordt vastgehouden tot je beslist. De oudste is vandaag binnengekomen.",
    screener_review: "Afzenders bekijken",
    screener_title: "Nieuwe afzenders",
    screener_subtitle:
      "{{count}} wachten, oudste eerst. Afzenders horen nooit wat je beslist.",
    screener_subtitle_one:
      "{{count}} wacht. Afzenders horen nooit wat je beslist.",
    screener_back_to_inbox: "Terug naar Postvak in",
    screener_let_in: "Toelaten",
    screener_block: "Blokkeren",
    screener_let_in_options: "Opties om {{name}} toe te laten",
    screener_block_options: "Opties om {{name}} te blokkeren",
    screener_menu_who: "Wie",
    screener_menu_deliver_to: "Bezorgen in",
    screener_menu_their_mail: "Hun e-mail",
    screener_only_address: "Alleen {{address}}",
    screener_everyone_at_domain: "Iedereen bij @{{domain}}",
    screener_block_completely: "Volledig blokkeren",
    screener_block_completely_hint:
      "Wachtende e-mail gaat naar de Prullenbak. Nieuwe e-mail wordt niet bezorgd.",
    screener_block_spam: "Naar Spam sturen",
    screener_block_spam_hint: "Wachtende en nieuwe e-mail gaat naar Spam.",
    screener_waiting_days: "Wacht al {{count}} dagen",
    screener_waiting_days_one: "Wacht al {{count}} dag",
    screener_waiting_today: "Vandaag binnengekomen",
    screener_show_all: "Alle {{count}} e-mails tonen",
    screener_show_fewer: "Minder tonen",
    screener_more_hidden:
      "Nog {{count}} e-mails kunnen hier niet worden getoond.",
    screener_more_hidden_one:
      "Nog {{count}} e-mail kan hier niet worden getoond.",
    screener_no_preview: "Deze e-mail kan hier niet worden getoond.",
    screener_read_only:
      "Getoond als platte tekst. Links en afbeeldingen blijven uit tot je de afzender toelaat.",
    screener_empty_title: "Niemand wacht",
    screener_empty_body:
      "Nieuwe afzenders verschijnen hier en in je Postvak in.",
    screener_off_title: "De afzenderfilter staat uit",
    screener_off_body:
      "Zet hem aan om e-mail vast te houden van mensen van wie je nog niets hebt gehoord.",
    screener_open_settings: "Filterinstellingen",
    screener_load_failed: "Nieuwe afzenders konden niet worden geladen.",
    screener_shortcut_let_in: "Toelaten",
    screener_shortcut_block: "Blokkeren",
    screener_shortcut_move: "Volgende of vorige",
    screener_shortcut_undo: "Ongedaan maken",
    screener_deciding: "Je keuze wordt opgeslagen",
    screener_more_choices: "Meer opties voor {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad en Android",
    mail_desktop_platforms: "Windows, Mac en Linux",
    download_apps_sync_note:
      "Je e-mail, contacten en instellingen blijven gesynchroniseerd op elk apparaat waarop je inlogt.",
    custom_domain_later_note:
      "Je kunt later een domein toevoegen in Instellingen.",
    notifications_private_note:
      "In Instellingen kies je op elk moment welke meldingen je krijgt.",
    turn_on_notifications: "Meldingen inschakelen",
    recovery_codes_only_way:
      "Aster kan je wachtwoord niet zien en je e-mail niet lezen. Als je je wachtwoord vergeet, heb je deze codes nodig om je account te herstellen.",
    password_requirements: "Wachtwoordvereisten",
    account_chooser_title: "Kies een account",
    account_chooser_body:
      "Dit adres hoort niet bij een account dat op dit apparaat is ingelogd. Kies een account om door te gaan.",
    account_chooser_signed_out_body:
      "Kies een account dat op dit apparaat is opgeslagen om door te gaan.",
    account_chooser_empty: "Er is geen account ingelogd op dit apparaat.",
    passkey_verification: "Verifiëren met passkey",
    use_passkey_or_key:
      "Gebruik de toegangssleutel op dit apparaat, in je wachtwoordmanager of op je beveiligingssleutel",
    use_passkey_instead: "Gebruik in plaats daarvan een passkey",
    sign_in: "Inloggen",
    sign_out: "Uitloggen",
    sign_up: "Registreren",
    your_accounts: "Jouw accounts",
    greeting: "Hallo, {{name}}",
    greeting_morning: "Goedemorgen",
    greeting_afternoon: "Goedemiddag",
    greeting_evening: "Goedenavond",
    greeting_comma: ",",
    greeting_night: "Nog wakker",
    manage_account: "Aster-account beheren",
    sign_out_all: "Uitloggen bij alle accounts",
    session_expired_tag: "Sessie verlopen",
    default_account: "Standaard",
    change_photo: "Foto wijzigen",
    add_another_account: "Nog een account toevoegen",
    resubscribe_to_aster: "Opnieuw abonneren op Aster",
    switch_to_account: "Schakel naar dit account",
    remove_account: "Verwijderen van dit apparaat",
    account_limit_for_plan:
      "Je abonnement staat maximaal {{max}} aangemelde accounts toe. Upgrade om er meer toe te voegen.",
    email: "E-mail",
    password: "Wachtwoord",
    confirm_password: "Wachtwoord bevestigen",
    forgot_password: "Wachtwoord vergeten?",
    reset_password: "Wachtwoord resetten",
    remember_me: "Onthoud mij",
    create_account: "Account aanmaken",
    already_have_account: "Heb je al een account?",
    dont_have_account: "Heb je geen account?",
    terms_of_service: "Servicevoorwaarden",
    privacy_policy: "Privacybeleid",
    username: "Gebruikersnaam",
    sign_in_to_aster: "Inloggen bij Aster",
    signing_in: "Inloggen...",
    keep_signed_in: "Ingelogd blijven",
    back_to_inbox: "Terug naar inbox",
    back_to_link_device: "Terug naar Apparaat koppelen",
    enter_password_placeholder: "Voer je wachtwoord in",
    authenticating: "Authenticeren...",
    fetching_auth_data: "Authenticatiegegevens ophalen...",
    verifying_credentials: "Inloggegevens verifiëren...",
    sign_in_enhanced_unavailable:
      "Aster Mail kon de uitgebreide aanmeldbeveiliging voor dit account niet gebruiken, dus je bent nog niet aangemeld. Als je je wachtwoord op een ander apparaat hebt gewijzigd, meld je dan opnieuw aan om verder te gaan met standaardbeveiliging.",
    sign_in_older_method_requested:
      "De server heeft dit apparaat gevraagd de oudere inlogmethode voor je account te gebruiken, dus je bent nog niet ingelogd. Dit hoort alleen te gebeuren als je je wachtwoord op een ander apparaat hebt gewijzigd. Als je het hebt gewijzigd, log je opnieuw in om door te gaan. Als je dat niet hebt gedaan, log dan niet in op dit apparaat en neem contact op met support.",
    sign_in_standard_protection:
      "Uitgebreide aanmeldbeveiliging is nu niet beschikbaar, dus je bent aangemeld met standaardbeveiliging.",
    sign_in_enhanced_required:
      "Aster Mail kon de uitgebreide aanmeldbeveiliging niet gebruiken, dus je bent niet aangemeld. Dit apparaat meldt zich bij dit account alleen aan met uitgebreide beveiliging. Probeer het over een paar minuten opnieuw.",
    checkout_link_expired:
      "Deze aanmeldlink is verlopen. Meld je aan met je gebruikersnaam en wachtwoord.",
    decrypting_vault: "Je sleutelkluis ontsleutelen...",
    getting_user_info: "Gebruikersinformatie ophalen...",
    checkout_confirm_title: "Aanmelden voltooien",
    checkout_confirm_description:
      "Je aankoop is voltooid. Ga verder als {{email}} om je mailbox te openen.",
    checkout_confirm_description_crypto:
      "Je account is klaar. Ga verder als {{email}} om de betaling af te ronden.",
    enter_backup_code: "Reservecode invoeren",
    backup_code_length_error:
      "Een back-upcode is 12 tekens lang (8 voor oudere codes). Controleer de code en probeer het opnieuw.",
    two_fa_temporarily_locked:
      "Te veel mislukte pogingen. Tweestapsverificatie is ongeveer 15 minuten geblokkeerd.",
    two_fa_code_already_used:
      "Deze code is zojuist gebruikt. Wacht tot je authenticator-app een nieuwe code toont en probeer het opnieuw.",
    too_many_2fa_attempts:
      "Te veel 2FA-pogingen. Wacht een paar minuten en probeer het dan opnieuw.",
    sign_in_session_expired:
      "Je aanmeldsessie is verlopen. Ga terug en meld je opnieuw aan.",
    backup_codes_remaining_after_login: "{{count}} back-upcodes over",
    backup_codes_remaining_after_login_one: "{{count}} back-upcode over",
    backup_code_description: "Voer een van je reservecodes in om in te loggen",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Gebruik in plaats daarvan de authenticator-app",
    recovery_code_in_backup_field:
      "Dit is een herstelcode, geen back-upcode. Als je deze wilt gebruiken, stel je je wachtwoord opnieuw in met je herstelcode.",
    reset_with_recovery_code: "Opnieuw instellen met herstelcode",
    no_backup_codes_title: "Inloggen zonder je passkey",
    no_backup_codes_description:
      "Back-upcodes horen bij een authenticator-app, en dit account gebruikt er geen. Als je wilt inloggen zonder je passkey, stel je je wachtwoord opnieuw in met een van je herstelcodes. Je e-mail, contacten en instellingen blijven behouden, en daarna kun je een nieuwe passkey toevoegen.",
    try_passkey_again: "Probeer je passkey opnieuw",
    two_factor_auth_title: "Tweefactorauthenticatie",
    enter_2fa_code: "Voer de 6-cijferige code van je authenticator-app in",
    use_backup_code_instead: "Gebruik in plaats daarvan een reservecode",
    recovery_codes_warning:
      "Zonder herstelcodes kan niemand je terug in dit account helpen als je je wachtwoord vergeet, en je versleutelde gegevens zouden voorgoed verloren zijn. Doorgaan zonder ze op te slaan?",
    create_aster_account: "Maak je Aster-account aan",
    create_your_free_account: "Maak je gratis account aan",
    one_account_all_services:
      "Eén account voor alle Aster-diensten. Gratis, veilig en privé.",
    create_free_account: "Gratis account aanmaken",
    sign_in_existing: "Inloggen bij bestaand account",
    your_new_aster_address: "Je nieuwe Aster Mail-adres",
    profile_color: "Profielkleur",
    secure_your_account: "Beveilig je account",
    setting_up_account: "Je account instellen",
    save_recovery_codes: "Sla je herstelcodes op",
    store_codes_safely:
      "Bewaar ze op een veilige plek, zoals een wachtwoordmanager of een afdruk. Elke code werkt één keer.",
    download_key: "Sleutel downloaden",
    download_as_text: "Downloaden als tekst",
    recovery_download_failed:
      "Kan het bestand niet downloaden. Probeer het opnieuw.",
    add_backup_email: "Voeg een back-up-e-mailadres toe",
    skip_for_now: "Voorlopig overslaan",
    create_your_account: "Maak je account aan",
    welcome_workspace_subtitle:
      "Welkom bij Aster. Kies een gebruikersnaam om te beginnen.",
    username_placeholder: "Gebruikersnaam",
    switch_domain: "Domein wisselen",
    sign_in_domain_hint:
      "Kies het domein van je adres. Weet je het niet zeker? Beide werken.",
    terms_footer_continue:
      "Door verder te gaan bevestig je dat je het volgende van Aster hebt gelezen en accepteert:",
    terms_footer_next:
      "Door hierboven op Volgende te klikken bevestig je dat je het volgende van Aster hebt gelezen en accepteert:",
    create_a_password: "Maak een wachtwoord aan",
    recommend_strong_password:
      "Gebruik minstens 12 tekens, met hoofdletters, kleine letters en een cijfer",
    downloading: "Downloaden...",
    copy_key: "Sleutel kopiëren",
    copy_codes: "Codes kopiëren",
    copy_codes_to_clipboard: "Naar klembord kopiëren",
    password_recovery_email: "Herstel-e-mailadres voor wachtwoord",
    recovery_email_step_desc:
      "Voeg een e-mailadres toe zodat je weer in je account kunt als je je herstelcodes kwijtraakt.",
    download_apps_title: "Download de mobiele en desktop-apps",
    download_apps_desc: "Neem je inbox mee op elk apparaat.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Lees en verstuur versleutelde e-mail op je telefoon.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "De desktop-app voor Windows, macOS en Linux.",
    notifications_step_title: "Browsermeldingen inschakelen",
    notifications_step_desc:
      "Krijg een melding bij nieuwe e-mail, ook als dit tabblad op de achtergrond staat.",
    notifications_turned_on: "Meldingen staan aan",
    notifications_blocked_hint:
      "Meldingen zijn geblokkeerd. Om ze in te schakelen, sta je meldingen voor deze site toe in de instellingen van je browser.",
    notifications_sample_body:
      "Je krijgt een melding zoals deze wanneer nieuwe e-mail binnenkomt.",
    notification_preview_title: "Nieuw bericht",
    notification_preview_body: "Je hebt een nieuw bericht in je inbox.",
    turn_on: "Inschakelen",
    addresses_step_title: "Maak adressen voor verschillende doelen",
    addresses_step_desc:
      "Voeg extra adressen toe voor werk, nieuwsbrieven of winkelen. Ze komen allemaal in dezelfde inbox aan.",
    address_n: "Adres {{n}}",
    address_must_begin_end_alphanumeric:
      "Het e-mailadres moet beginnen en eindigen met een letter of cijfer.",
    addresses_step_check_failed:
      "De beveiligingscontrole is niet voltooid. Probeer het opnieuw of sla deze stap over.",
    custom_domain_step_title: "Personaliseer je adres met een eigen domein",
    custom_domain_step_desc:
      "Verstuur en ontvang e-mail vanaf een adres op een domein dat van jou is.",
    custom_domain_own: "Een domein instellen dat je al hebt",
    custom_domain_own_desc:
      "Koppel binnen enkele minuten een domein van elke registrar.",
    custom_domain_new: "Een nieuw domein kopen",
    custom_domain_new_desc: "Zoek en koop een domein zonder Aster te verlaten.",
    recovery_email_required_gate_title: "Herstel-e-mail vereist",
    recovery_email_required_gate_desc:
      "Voor het aanmaken van een extra account is een herstel-e-mail vereist. Dit helpt al je accounts te beveiligen.",
    username_min_length: "Gebruik minstens 3 tekens",
    username_max_length: "Gebruik minder dan 40 tekens.",
    username_not_available:
      "Deze gebruikersnaam is niet beschikbaar. Probeer een andere.",
    password_req_length: "Minimaal 8 tekens",
    password_req_uppercase: "Eén hoofdletter",
    password_req_lowercase: "Eén kleine letter",
    password_req_number: "Eén cijfer",
    password_max_length_register: "Gebruik minder dan 128 tekens.",
    password_invalid_chars: "Gebruik alleen standaard toetsenbordtekens.",
    password_error_length: "Gebruik minimaal 8 tekens voor je wachtwoord.",
    password_error_length_register:
      "Gebruik minimaal 12 tekens voor je wachtwoord.",
    complete_captcha_first: "Voltooi de beveiligingscontrole om door te gaan.",
    password_error_uppercase: "Gebruik minimaal één hoofdletter.",
    password_error_lowercase: "Gebruik minimaal één kleine letter.",
    password_error_number: "Gebruik minimaal één cijfer.",
    password_hint_length: "Gebruik minimaal 12 tekens",
    password_hint_case: "Voeg hoofdletters en kleine letters toe",
    password_hint_number: "Voeg minimaal één cijfer toe",
    password_hint_confirm: "Voer het nog een keer in om te bevestigen",
    password_hint_good: "Je wachtwoord is in orde",
    password_rule_length: "Minimaal 12 tekens",
    password_rule_case: "Hoofdletters en kleine letters",
    password_rule_number: "Minimaal één cijfer",
    passwords_match: "Wachtwoorden komen overeen",
    download_codes_pdf: "Downloaden als PDF",
    passwords_do_not_match_register:
      "De wachtwoorden komen niet overeen. Voer ze opnieuw in.",
    registration_failed:
      "Registreren is niet voltooid en er is geen account aangemaakt. Begin opnieuw en probeer het nog eens.",
    recovery_codes_copied: "Herstelcodes gekopieerd",
    recovery_code_copied: "Herstelcode gekopieerd",
    click_eye_reveal: "Klik op het oogpictogram om codes eerst te onthullen",
    continue_without_download: "Doorgaan zonder downloaden",
    please_enter_recovery_email:
      "Voer een herstel-e-mailadres in. Hiermee kom je weer in je account als je je wachtwoord vergeet.",
    please_enter_valid_email:
      "Voer een geldig e-mailadres in, zoals naam@example.com.",
    recovery_email_conflict:
      "Dit adres beschermt al het maximum van 20 Aster-accounts. Gebruik een ander adres.",
    failed_save_recovery_email:
      "Kan je herstel-e-mailadres niet opslaan. Probeer het opnieuw. Je huidige herstelinstellingen zijn ongewijzigd.",
    recovery_phrase_title: "Sla je herstelzin op",
    recovery_phrase_desc:
      "Deze 12 woorden zijn de enige manier om je account en al je versleutelde e-mail volledig te herstellen als je ooit je wachtwoord vergeet. Schrijf ze in volgorde op en bewaar ze op een veilige plek, offline.",
    recovery_phrase_copied: "Herstelzin gekopieerd",
    recovery_phrase_reveal: "Klik eerst op het oogpictogram om je zin te tonen",
    recovery_phrase_saved_checkbox:
      "Ik heb mijn herstelzin op een veilige plek opgeslagen",
    recovery_phrase_skip_warning:
      "Zonder je herstelzin betekent het vergeten van je wachtwoord dat je versleutelde e-mail en aliassen voorgoed verloren zijn. Doorgaan zonder deze op te slaan?",
    recovery_phrase_confirm_title: "Bevestig je herstelzin",
    recovery_phrase_confirm_desc:
      "Selecteer de juiste woorden om te bevestigen dat je je zin hebt opgeslagen.",
    recovery_phrase_confirm_word_prompt: "Woord {n}",
    recovery_phrase_confirm_error:
      "Een of meer woorden komen niet overeen. Controleer je opgeslagen zin en probeer het opnieuw.",
    recovery_phrase_skip_check: "Ik heb hem opgeslagen, sla deze controle over",
    forgot_method_title: "Hoe wil je je account herstellen?",
    forgot_method_desc:
      "De methode die je kiest, bepaalt of je versleutelde gegevens kunnen worden hersteld.",
    forgot_method_full_restore: "Volledig herstel",
    forgot_method_access_only: "Alleen toegang",
    forgot_method_phrase_title: "Mijn herstelzin gebruiken",
    forgot_method_phrase_desc:
      "Voer je zin van 12 woorden in. Alle e-mail, aliassen en instellingen worden hersteld.",
    forgot_method_code_title: "Een herstelcode gebruiken",
    forgot_method_code_desc:
      "Voer een van je ASTER-herstelcodes in. Alle e-mail, aliassen en instellingen worden hersteld.",
    forgot_method_email_title: "E-mail mij een resetlink",
    forgot_method_email_desc:
      "Krijg weer toegang tot je account. Versleutelde e-mail van vóór de reset kan niet meer worden gelezen, tenzij je later je zin of een code terugvindt.",
    phrase_entry_title: "Voer je herstelzin in",
    phrase_entry_desc: "Typ of plak de 12 woorden in volgorde.",
    phrase_entry_invalid:
      "Dit is geen geldige herstelzin. Controleer de woorden en hun volgorde.",
    phrase_recovery_failed:
      "Deze zin hoort niet bij dit account. Controleer de woorden en het e-mailadres.",
    reset_second_factor_title: "Bevestig dat jij het bent",
    reset_second_factor_description:
      "Dit account gebruikt tweestapsverificatie. Verifieer een tweede factor voordat je het wachtwoord opnieuw instelt.",
    reset_second_factor_backup_description:
      "Voer een van je back-upcodes in om door te gaan.",
    reset_second_factor_key_description:
      "Gebruik de beveiligingssleutel of passkey die voor dit account is geregistreerd om door te gaan.",
    reset_second_factor_use_key:
      "In plaats daarvan een beveiligingssleutel gebruiken",
    reset_second_factor_use_key_button: "Doorgaan met beveiligingssleutel",
    no_ads_no_tracking: "Geen advertenties, geen tracking",
    use_8_characters: "Gebruik minimaal 8 tekens",
    try_12_characters: "Probeer 12+ tekens voor betere beveiliging",
    mix_case: "Mix hoofd- en kleine letters",
    add_numbers: "Voeg enkele cijfers toe",
    password_weak: "Zwak",
    password_fair: "Redelijk",
    password_good: "Goed",
    password_strong: "Sterk",
    please_enter_email_address: "Voer je e-mailadres in.",
    please_enter_recovery_code: "Voer een van je herstelcodes in.",
    invalid_recovery_code:
      "Die code hoort niet bij dit account. Vergelijk hem met je opgeslagen lijst en voer hem opnieuw in. Spaties en hoofdletters maken niet uit.",
    recovery_locked_out:
      "Deze account heeft te veel herstelpogingen gehad. Je kunt het over {{time}} opnieuw proberen. Geen van je codes is gebruikt, dus je hebt ze nog allemaal.",
    invalid_backup_code:
      "Deze back-upcode klopt niet. Elke code werkt maar één keer, dus probeer de volgende ongebruikte code uit je lijst.",
    new_password_placeholder: "Nieuw wachtwoord",
    confirm_password_placeholder: "Wachtwoord bevestigen",
    email_address_placeholder: "E-mailadres",
    recovery_failed:
      "Kan het herstel van je account niet voltooien. Begin opnieuw en probeer het nog eens. Je account is ongewijzigd.",
    add_special_characters: "Voeg speciale tekens toe (!@#$%)",
    recovery_code_retired:
      "Deze herstelcode hoort bij een oudere set die niet meer werkt. Voer een code uit je nieuwste set in.",
    recovery_backup_older:
      "Deze herstelcode opent een back-up die ouder is dan je accountsleutels. Voer een code uit je nieuwste set in.",
    recovery_codes_start_with_aster:
      "Een herstelcode ziet er zo uit: ASTER-XXXX-XXXX-XXXX-XXXX. Controleer de code en voer hem opnieuw in.",
    verifying_recovery_code: "Herstelcode verifiëren...",
    recovery_session_expired:
      "Deze herstelsessie is beëindigd. Start het herstel opnieuw. Je account is ongewijzigd.",
    recovery_code_incomplete:
      "Er ontbreken tekens in deze code. Voer de volledige code in zoals die in je opgeslagen lijst staat.",
    recovery_already_finished:
      "Dit herstel is al voltooid, mogelijk in een ander venster. Log in met je nieuwe wachtwoord of voer een andere herstelcode in.",
    recovery_enter_address: "Voer je Aster-adres in.",
    recovery_password_changed: "Je nieuwe wachtwoord is ingesteld.",
    recovery_codes_lost_body:
      "Deze pagina is opnieuw geladen, waardoor je nieuwe herstelcodes niet meer kunnen worden getoond. Maak na het inloggen een nieuwe set herstelcodes aan in je beveiligingsinstellingen.",
    recovering_account_data: "Accountgegevens herstellen...",
    creating_new_recovery_codes: "Nieuwe herstelcodes aanmaken...",
    encrypting_vault_new_password: "Kluis versleutelen met nieuw wachtwoord...",
    creating_new_recovery_backup: "Nieuwe herstelback-up aanmaken...",
    saving_new_credentials: "Nieuwe inloggegevens opslaan...",
    recover_your_account: "Herstel je account",
    enter_email_associated:
      "Voer het adres in van het account dat je wilt herstellen.",
    back_to_sign_in: "Terug naar inloggen",
    email_me_reset_link: "Stuur me een resetlink per e-mail",
    reset_link_sent_title: "Controleer je e-mail",
    resend_reset_link: "Link opnieuw sturen",
    reset_link_sent_desc:
      "Als dit account een geverifieerde herstel-e-mail heeft, heeft Aster daar een link naartoe gestuurd. De link verloopt over 30 minuten. Zie je de e-mail niet, controleer dan je spammap.",
    sending_reset_link: "Resetlink verzenden...",
    reset_your_password: "Stel je wachtwoord opnieuw in",
    reset_choose_new_password: "Kies een nieuw wachtwoord voor je account.",
    reset_current_password: "Huidig wachtwoord",
    reset_current_password_keeps_keys:
      "Voer je huidige wachtwoord in zodat je versleutelingssleutels hetzelfde blijven en je e-mail leesbaar blijft. Weet je het niet, gebruik dan een herstelcode.",
    reset_current_password_required:
      "Voer je huidige wachtwoord in of gebruik een herstelcode.",
    reset_legacy_login_salt:
      "Open deze resetlink op een apparaat dat je eerder met Aster hebt gebruikt om je eerdere e-mail met je huidige wachtwoord te behouden. Lukt dat niet, gebruik dan een herstelcode.",
    reset_lost_everything: "Ik ben mijn wachtwoord en herstelcodes kwijt",
    reset_remember_password: "Ik weet mijn wachtwoord",
    reset_lost_everything_warning:
      "Zonder je wachtwoord of een herstelcode kan Aster je versleutelingssleutels niet ontgrendelen. Bij het resetten worden nieuwe sleutels gemaakt en wordt je bestaande e-mail onleesbaar, tenzij je later je vorige wachtwoord of een herstelcode terugvindt.",
    reset_lost_everything_confirm:
      "Ik begrijp dat mijn bestaande e-mail onleesbaar wordt",
    reset_lost_everything_confirm_required:
      "Bevestig dat je begrijpt dat je bestaande e-mail onleesbaar wordt om zonder wachtwoord te resetten.",
    reset_current_password_optional: "Huidig wachtwoord (optioneel)",
    reset_current_password_hint:
      "Als je je huidige wachtwoord nog weet, voer het dan hier in. Je eerdere e-mail blijft dan direct na het inloggen beschikbaar. Laat je het veld leeg, dan kun je je eerdere e-mail later ontgrendelen met een herstelcode.",
    reset_unlocking_earlier_mail: "Je eerdere e-mail wordt ontgrendeld...",
    reset_use_recovery_code: "Gebruik in plaats daarvan een herstelcode",
    reset_new_codes_desc:
      "Bewaar deze codes op een veilige plek. Bewaar ook je oude codes, want een daarvan kan je eerdere e-mail ontgrendelen nadat je bent ingelogd.",
    reset_invalid_or_expired:
      "Deze resetlink is ongeldig of verlopen. Vraag een nieuwe aan.",
    request_new_reset_link: "Nieuwe resetlink aanvragen",
    set_new_password: "Nieuw wachtwoord instellen",
    resetting_password: "Wachtwoord opnieuw instellen...",
    enter_recovery_code: "Voer herstelcode in",
    enter_recovery_code_desc:
      "Voer een van de herstelcodes in die je hebt opgeslagen toen je je account aanmaakte.",
    create_new_password: "Nieuw wachtwoord aanmaken",
    choose_strong_password: "Kies een sterk wachtwoord voor je account",
    recovering_your_account: "Je account herstellen",
    please_dont_close:
      "Houd dit venster open terwijl Aster je account herstelt.",
    save_new_recovery_codes: "Sla je nieuwe herstelcodes op",
    old_codes_invalidated:
      "Je oude herstelcodes werken niet meer. Bewaar deze nieuwe set op een veilige plek voordat je dit venster sluit.",
    n_recovery_codes: "{{count}} herstelcodes",
    recovery_code_already_used:
      "Deze code is al gebruikt. Elke code werkt één keer, dus voer een andere code uit je opgeslagen lijst in.",
    recovery_code_replaced:
      "Deze code hoort bij een oudere set die je hebt vervangen. Voer een code in uit je nieuwste opgeslagen lijst.",
    try_another_way: "Probeer het anders",
    recovery_email_label: "Aster-adres",
    recovery_domain_hint: "Kies het domein dat bij je account hoort.",
    recovery_code_label: "Herstelcode",
    recovery_code_hint:
      "Elke code werkt één keer. Codes zien er zo uit: ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Een ander adres gebruiken",
    change_account_desc: "Herstel een ander Aster-account.",
    support_step_title: "Contact opnemen met support",
    support_step_desc:
      "Aster kan je versleutelde gegevens niet lezen, dus niemand kan ze ontgrendelen zonder een herstelcode of je herstel-e-mail. Support kan je account controleren en je helpen met de volgende stappen.",
    support_email_action: "Support mailen",
    support_help_center: "Naar het helpcentrum",
    other_ways_title: "Kies een herstelmethode",
    other_ways_desc: "Kies hoe je weer toegang tot je account wilt krijgen.",
    other_way_code_title: "Een herstelcode gebruiken",
    other_way_code_desc: "Voer een van de codes in die je hebt opgeslagen.",
    other_way_email_title: "Opnieuw instellen met je herstel-e-mail",
    other_way_email_desc:
      "Aster stuurt een link naar je herstel-e-mail, zodat je een nieuw wachtwoord kunt kiezen.",
    other_way_none_title: "Ik heb hier niets van",
    other_way_none_desc:
      "Neem contact op met support, dan helpen we je met de volgende stappen.",
    reset_account_title: "Opnieuw instellen met je herstel-e-mail",
    reset_account_desc:
      "Aster stuurt een link naar je herstel-e-mail. Open de link om een nieuw wachtwoord te kiezen. Je eerdere e-mail blijft versleuteld totdat je die ontgrendelt met een herstelcode of je vorige wachtwoord.",
    send_reset_link: "Herstellink sturen",
    print_codes: "Afdrukken",
    codes_copied: "Codes gekopieerd.",
    i_saved_these_codes: "Ik heb deze codes opgeslagen",
    recovered_account_address:
      "Je accountadres is {{address}}. Gebruik dit adres om in te loggen.",
    review_security_title: "Controleer je beveiliging",
    review_security_desc:
      "Je wachtwoord is gewijzigd en je account is hersteld.",
    review_devices_signed_out: "Andere apparaten zijn afgemeld.",
    review_two_step_off: "Verificatie in twee stappen staat uit.",
    review_turn_on: "Inschakelen",
    review_recovery_email_kept: "Je herstel-e-mail is nog ingesteld.",
    review_no_recovery_email: "Geen herstel-e-mail.",
    review_add: "Toevoegen",
    recovery_previous_password_placeholder: "Voer je vorige wachtwoord in",
    recovery_previous_password_body:
      "Je versleutelingssleutels zijn nog beveiligd met het wachtwoord dat je vóór deze reset gebruikte. Voer dat vorige wachtwoord in om je e-mail leesbaar te houden. Je sleutels blijven hetzelfde en worden vanaf nu beveiligd met je nieuwe wachtwoord.",
    recovery_previous_password_required:
      "Voer je vorige wachtwoord in of selecteer Ik weet het niet meer.",
    recovery_previous_password_incorrect:
      "Dat wachtwoord ontgrendelt je versleutelingssleutels niet. Controleer het en probeer het opnieuw.",
    recovery_previous_password_forgot: "Ik weet het niet meer",
    recovery_previous_password_use: "Mijn vorige wachtwoord invoeren",
    recovery_previous_password_skipped_warning:
      "Je wachtwoord wordt gereset en je versleutelingssleutels blijven behouden, maar ze blijven vergrendeld met je vorige wachtwoord. Je e-mail is pas leesbaar nadat je dat wachtwoord invoert via de banner Gegevens herstellen.",
    review_keys_left_locked:
      "Je versleutelingssleutels blijven behouden, maar zijn nog vergrendeld met je vorige wachtwoord. Selecteer Gegevens herstellen in de banner en voer dat wachtwoord in om je e-mail te lezen.",
    review_codes_left: "Nog {{count}} herstelcodes over.",
    review_codes_left_one: "Nog {{count}} herstelcode over.",
    review_codes_left_other: "Nog {{count}} herstelcodes over.",
    import_mail_step_title: "Neem je mail mee",
    import_mail_step_desc:
      "Verplaats berichten van een ander account naar Aster. Bestanden die je uploadt, worden op je apparaat versleuteld, en e-mail uit een gekoppeld account wordt door de servers van Aster versleuteld voordat die wordt opgeslagen.",
    import_mail_skip: "Beginnen met een lege inbox",
    import_mail_privacy_note: "Je kunt ook later importeren via Instellingen.",
    password_reset_successful: "Je wachtwoord is opnieuw ingesteld",
    account_recovered_sign_in:
      "Log in met je nieuwe wachtwoord. Daarna kun je je eerdere e-mail ontgrendelen met een herstelcode of je vorige wachtwoord.",
    check_your_inbox: "Controleer je inbox",
    generating_encryption_keys: "Versleutelingssleutels genereren...",
    creating_identity_keypair: "Identiteitssleutelpaar aanmaken...",
    creating_signed_prekey: "Ondertekende prekey aanmaken...",
    generating_recovery_codes: "Herstelcodes genereren...",
    encrypting_key_vault: "Sleutelkluis versleutelen...",
    creating_recovery_backup: "Herstelback-up aanmaken...",
    preparing_pgp_key: "PGP-sleutel voorbereiden...",
    creating_your_account: "Je account aanmaken...",
    setup_taking_longer:
      "Dit duurt langer dan gebruikelijk. Houd deze pagina open terwijl je account wordt ingesteld.",
    by_continuing: "Door verder te gaan ga je akkoord met onze",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Weergavenaam (optioneel)",
    compare_all_features: "Alle functies vergelijken",
    encryption_keys_local:
      "Je privésleutels worden op dit apparaat met je wachtwoord versleuteld voordat ze worden opgeslagen, dus Aster kan ze niet lezen.",
    optional_backup_email_desc:
      "Voeg een herstel-e-mailadres toe van een andere provider. Dit is optioneel maar aanbevolen voor accountherstel.",
    verification_email_sent_to_desc:
      "We hebben een verificatielink naar {{email}} gestuurd. Klik op de link om te verifiëren.",
    waiting_for_verification: "Wachten op verificatie...",
    resend_verification_email: "Verificatie-e-mail opnieuw verzenden",
    resend_in_seconds: "Opnieuw verzenden over {{seconds}}s",
    skip_verification: "Verificatie overslaan",
    enter_credentials:
      "Voer je inloggegevens in om toegang te krijgen tot je account",
    backup_code_single_use:
      "Elke back-upcode kan slechts één keer worden gebruikt",
    create_strong_password:
      "Maak een sterk wachtwoord om je account te beschermen",
    recovery_email_required_notice:
      "Een herstel-e-mail is vereist om spam te voorkomen.",
    username_alphanumeric:
      "Gebruik letters, cijfers en punten. Punten mogen niet aan het begin, aan het eind of dubbel staan.",
    abuse_flagged_message:
      "Ons beveiligingssysteem heeft nieuwe aanmeldingen vanaf dit netwerk voorlopig stopgezet. Denk je dat dit een vergissing is, neem dan contact op met hello@aster.me.",
    abuse_blocked_device:
      "Op dit apparaat is al het maximale aantal Aster-accounts aangemaakt. Lijkt dit een vergissing, neem dan contact op met hello@aster.me en vermeld je referentienummer.",
    abuse_blocked_network:
      "Ons beveiligingssysteem heeft nieuwe aanmeldingen vanaf dit netwerk voorlopig gepauzeerd. Probeer het later opnieuw, stap over op een ander netwerk of zet je vpn uit. Denk je dat dit een vergissing is, neem dan contact op met hello@aster.me.",
    abuse_blocked_proof:
      "Je browser heeft de beveiligingscontrole niet afgerond. Werk de app bij of laad de pagina opnieuw en probeer het nog eens. Blijft dit gebeuren, neem dan contact op met hello@aster.me.",
    abuse_blocked_risk:
      "Ons beveiligingssysteem kon deze aanmelding niet verifiëren. Neem voor een controle contact op met hello@aster.me en vermeld je referentienummer.",
    abuse_block_reference: "Referentie: {{reference}}",
    install_limit_title: "Je hebt het accountlimiet op dit apparaat bereikt",
    install_limit_body:
      "Op elk apparaat kun je een vast aantal gratis accounts aanmaken, en dit apparaat heeft dat aantal bereikt. Log in op een account dat je al hebt om verder te gaan, of upgrade een van je accounts om er meer toe te voegen.",
    install_limit_sign_in: "Inloggen",
    install_limit_upgrade: "Upgraden",
    setup_address_title: "Kies je adres",
    setup_address_available: "Dit adres is beschikbaar",
    setup_address_taken: "Dit adres is al bezet",
    setup_alias_available: "Deze alias is beschikbaar",
    setup_alias_taken: "Deze alias is al bezet",
    setup_name_label: "Weergavenaam",
    setup_source_title: "Wil je je oude e-mail importeren?",
    setup_source_question: "Je kunt je oude mail meenemen naar Aster.",
    setup_source_other: "Anders",
    setup_source_new: "Ik begin liever opnieuw",
    setup_source_old_placeholder: "naam@example.com",
    setup_source_old_address: "Je oude e-mailadres",
    setup_source_private: "Dit wordt op je apparaat gecontroleerd.",
    setup_guide_skip: "Ik weet hoe het werkt",
    setup_guide_show: "Laat zien hoe het werkt",
    setup_guide_open: "{{provider}} openen",
    setup_guide_next: "Volgende",
    setup_guide_step: "Stap {{current}} van {{total}}",
    setup_guide_two_title: "Zet verificatie in 2 stappen aan",
    setup_guide_two_body: "Google vereist dit voordat Aster je e-mail mag kopiëren. Staat het al aan, selecteer dan Volgende.",
    setup_guide_sign_in: "Log in bij {{provider}}",
    setup_guide_two_select: "Selecteer Verificatie in 2 stappen aanzetten",
    setup_guide_two_return: "Volg de stappen en kom dan hier terug",
    setup_guide_code_title: "Haal een code op bij {{provider}}",
    setup_guide_code_body: "De code heet een app-wachtwoord. Hiermee kan Aster je e-mail kopiëren zonder je echte wachtwoord.",
    setup_guide_gmail_create: "Typ Aster als app-naam en selecteer Maken",
    setup_guide_yahoo_create: "Selecteer onder Externe verbindingen de optie App-wachtwoord maken",
    setup_guide_yahoo_generate: "Typ Aster en selecteer Wachtwoord genereren",
    setup_guide_icloud_open: "Selecteer App-specifieke wachtwoorden",
    setup_guide_icloud_generate: "Selecteer Genereer een app-specifiek wachtwoord en typ Aster",
    setup_guide_copy: "Kopieer de code",
    setup_guide_example: "De code lijkt op “{{example}}”",
    setup_guide_missing: "Niet gevonden? Misschien staat je account geen app-wachtwoorden toe. Je kunt in plaats daarvan een e-mailbestand gebruiken.",
    setup_guide_export_title: "Download je e-mail van {{provider}}",
    setup_guide_export_body: "Voor dit deel heb je een computer nodig.",
    setup_guide_proton_get: "Download de exporttool van Proton Mail en open die",
    setup_guide_proton_run: "Log in, typ B en druk op Enter, typ daarna yes en druk op Enter",
    setup_guide_proton_files: "Importeer daarna de EML-bestanden in Aster op die computer",
    setup_guide_proton_button: "Exporttool downloaden",
    setup_guide_other_find: "Zoek in de instellingen van je oude e-mail naar Exporteren of Downloaden",
    setup_guide_other_format: "Als je een indeling kunt kiezen, selecteer dan MBOX of EML",
    setup_guide_other_choose: "Kies het bestand hier als de download klaar is",
    setup_guide_outlook_body: "Log in bij Microsoft en selecteer Accepteren. Aster kopieert dan je oude e-mails.",
    setup_bring_title: "Zet je oude e-mail over",
    setup_bring_old_provider: "je oude provider",
    setup_bring_sign_in: "Inloggen met {{provider}}",
    setup_bring_sign_in_body: "Kopieer je oude e-mails van {{provider}} naar Aster.",
    setup_bring_file: "E-mailbestand kiezen",
    setup_bring_file_body: "Upload een e-mailexport (MBOX- of EML-bestand) van {{provider}}.",
    setup_bring_started: "Je import is gestart. Deze loopt op de achtergrond verder.",
    setup_bring_storage: "Je hebt {{total}} GB aan e-mail. De nieuwste 10 GB komt eerst. Upgrade om ook de overige {{rest}} GB over te zetten.",
    setup_bring_see_plans: "Abonnementen bekijken",
    setup_bring_not_now: "Niet nu",
    setup_bring_change: "Andere provider kiezen",
    setup_import_progress: "{{done}} van {{total}} e-mails importeren",
    setup_bring_email: "Je {{provider}}-adres",
    setup_bring_password_hint: "Je gewone wachtwoord werkt hier niet.",
    setup_bring_connect: "{{provider}} koppelen",
    setup_bring_limit:
      "Je abonnement bevat geen extra gekoppeld account. Je kunt in plaats daarvan een mailbestand kiezen.",
    setup_bring_sign_in_failed: "Je account kon niet worden gekoppeld. Probeer het opnieuw.",
    setup_bring_password_refused:
      "Dat wachtwoord is niet geaccepteerd. Maak een app-wachtwoord en plak het hier.",
    setup_bring_failed: "Verbinden is niet gelukt. Controleer je adres en app-wachtwoord en probeer het opnieuw.",
    setup_bring_popup: "Je browser heeft het inlogvenster geblokkeerd. Sta pop-ups toe en probeer het opnieuw.",
    setup_import_starting: "Je import wordt gestart",
    setup_import_done: "Je import is voltooid",
    setup_mode_title: "Welke e-mail wil je van {{provider}}?",
    setup_mode_all: "Al mijn e-mail",
    setup_mode_all_tip: "Je oude e-mail en alles wat nieuw is.",
    setup_mode_new: "Alleen nieuwe e-mail",
    setup_mode_new_tip: "E-mail die vanaf nu binnenkomt.",
    setup_mode_done: "{{provider}} is verbonden",
    setup_import_failed: "De import is gestopt. Maak opnieuw verbinding om hem te herstarten.",
    setup_mail_title: "Stel je e-mail in",
    setup_stage_keys: "Je versleutelingssleutels worden gemaakt",
    setup_stage_lock: "Je sleutels worden beveiligd met je wachtwoord",
    setup_stage_inbox: "Je inbox wordt ingesteld",
    setup_mail_subtitle: "Dit zijn onze aanbevolen instellingen. Pas aan wat je wilt.",
    setup_mail_images: "Externe afbeeldingen blokkeren",
    setup_mail_images_tip: "Afzenders zien niet wanneer je hun e-mail opent.",
    setup_mail_notify: "Meldingen",
    setup_mail_notify_tip: "Weet wanneer er nieuwe e-mail is.",
    setup_mail_conversation: "Gespreksweergave",
    setup_mail_conversation_tip: "Antwoorden blijven gegroepeerd bij de eerste e-mail.",
    setup_mail_undo: "Verzenden ongedaan maken",
    setup_mail_undo_tip: "Herstel een fout na het verzenden.",
    setup_mail_seconds: "{{count}} sec",
    setup_mail_signature: "Handtekening",
    setup_mail_signature_tip: "Voeg een handtekening toe aan het einde van elke e-mail die je verstuurt.",
    setup_mail_two_factor: "Inloggen in twee stappen",
    setup_mail_two_factor_tip: "Vraagt een code als je inlogt.",
    setup_mail_two_factor_now: "Nu instellen",
    setup_alias_title: "Je aliassen",
    setup_alias_count: "{{used}} van {{limit}} in gebruik",
    setup_alias_help: "Een alias is een apart adres voor winkels en sites.",
    setup_alias_own: "Zelf maken",
    setup_alias_remove_failed: "Die alias kon niet worden verwijderd. Verwijder deze later via Instellingen.",
    setup_mail_later: "Je kunt dit altijd wijzigen in Instellingen.",
    setup_mail_continue: "Deze instellingen gebruiken",
    onboarding_address_label: "Je Aster-adres",
    onboarding_address_subtitle:
      "Kies je adres. Eén Aster-account voor alle Aster-diensten.",
    install_limit_sign_in_desc: "Gebruik een account dat je al hebt.",
    install_limit_upgrade_desc:
      "Met een betaald abonnement kun je meer accounts maken op dit apparaat. Log in en kies daarna een abonnement.",
    sign_up_temporarily_unavailable:
      "Aanmelden is tijdelijk niet beschikbaar. Probeer het over een paar minuten opnieuw.",
    account_created_sign_in_pending:
      "Je account is klaar, maar je bent nog niet ingelogd. Bewaar je herstelcodes en ga daarna verder om in te loggen.",
    contact_support: "contact opnemen met de klantenservice",
    generating_new_encryption_keys:
      "Nieuwe versleutelingssleutels genereren...",
    recovery_email_verified: "Herstel-e-mailadres geverifieerd",
    recovery_email_verified_desc:
      "Je herstel-e-mailadres is geverifieerd en gekoppeld aan je account.",
    verification_failed: "Kan je e-mailadres niet verifiëren.",
    verification_failed_desc:
      "Deze link is verlopen of niet meer geldig. Stuur een nieuwe verificatiemail vanuit je accountinstellingen.",
    go_to_inbox: "Naar inbox",
    end_to_end_encrypted: "End-to-end versleuteld",
    browser_login_title: "Inloggen via browser",
    browser_login_desc:
      "Open Aster Mail in je browser, ga naar Instellingen en voer deze code in om je telefoon te koppelen.",
    browser_login_expires_in: "Verloopt over ",
    browser_login_generate_new: "Nieuwe code genereren",
    browser_login_sign_in_password: "In plaats daarvan inloggen met wachtwoord",
    log_in: "Inloggen",
    welcome_subtitle:
      "Moderne e-mail, versleuteld voor jou en onleesbaar voor alle anderen.",
    email_copied: "E-mail gekopieerd",
    pair_device_cancel: "Annuleren",
    pair_device_failed:
      "Kan het koppelen niet voltooien. Begin opnieuw vanuit je desktop-app. Je account is ongewijzigd.",
    device_code_title: "Dit apparaat koppelen",
    device_code_for_account:
      "Als je wilt inloggen bij {{email}}, keur je deze code goed vanuit dat account. Als je de code vanuit een ander account goedkeurt, log je in bij dat andere account.",
    device_code_any_account:
      "Met deze code log je in bij het account waarmee je de code goedkeurt.",
    device_code_instruction:
      "Voer deze code in op app.astermail.org/link-device om je account te koppelen.",
    device_code_copy: "Code kopiëren",
    device_code_open_browser: "Browser openen",
    device_code_expired: "Deze code is verlopen.",
    device_code_expired_description:
      "Deze code is verlopen. Vraag een nieuwe aan in je desktop-app.",
    device_code_get_new: "Nieuwe code ophalen",
    device_code_waiting: "Wachten op bevestiging",
    device_code_expires_in: "Verloopt over",
    link_device_title: "Apparaat koppelen",
    link_device_enter_code:
      "Voer de koppelcode in die in de app staat die je koppelt.",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_verify_button: "Doorgaan",
    link_device_confirm_prompt: "Wil je dit apparaat koppelen aan je account?",
    link_device_confirm_button: "Apparaat koppelen",
    link_device_confirming: "Apparaat koppelen...",
    link_device_cancel: "Annuleren",
    link_device_desktop: "Nieuw apparaat",
    link_device_extension: "Browserextensie",
    link_device_extension_grant_notice:
      "Door te koppelen krijgt Aster Companion op {{device}} toegang tot de adressen en aliassen van {{email}}, zodat het ze op websites kan invullen en nieuwe aliassen kan maken.",
    device_fingerprint: "Apparaatvingerafdruk",
    device_fingerprint_copy: "Apparaatvingerafdruk kopiëren",
    link_device_grant_notice:
      "Door te koppelen krijgt de app op {{device}} volledige toegang tot {{email}}, inclusief je e-mail en je versleutelingssleutels.",
    link_device_own_device_warning:
      "Ga alleen verder als je dit zelf bent gestart in een Aster-app op je eigen apparaat. Als iemand anders je deze code heeft gegeven, koppel het apparaat dan niet.",
    link_device_fingerprint_enter:
      "Voer de apparaatvingerafdruk in die in de app staat die je koppelt. Sommige apps noemen dit een verificatiecode.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Dit komt niet overeen met het apparaat voor deze koppelcode. Vergelijk elk teken met de app die je koppelt en probeer het opnieuw. Als het nog steeds niet overeenkomt, koppel het apparaat dan niet.",
    link_device_fingerprint_link_mismatch:
      "De link waarmee deze pagina is geopend, hoort bij een ander apparaat dan deze koppelcode, dus je kunt het apparaat hier niet koppelen. Vraag een nieuwe code aan in de app die je koppelt en probeer het opnieuw.",
    link_device_update_required:
      "Werk Aster bij op het apparaat dat je wilt koppelen en probeer het opnieuw.",
    link_device_update_desktop:
      "Als de app de vingerafdruk niet toont, kies dan Dit apparaat verifiëren in de app. Als de app die optie niet heeft, werk de app dan bij en probeer het opnieuw.",
    device_code_fingerprint_required_hint:
      "Je browser vraagt om deze apparaatvingerafdruk voordat het apparaat wordt gekoppeld.",
    device_code_verify_toggle: "Dit apparaat verifiëren",
    link_device_fingerprint_hint:
      "Voer de verificatiecode in die je nieuwe apparaat toont. Kies in de desktop-app Dit apparaat verifiëren om deze te zien.",
    link_device_fingerprint_incomplete:
      "Voer de volledige verificatiecode van je nieuwe apparaat in om het apparaat te koppelen.",
    device_code_fingerprint_hint:
      "Voer deze code in op het apparaat waarop je al bent ingelogd om dit apparaat te koppelen.",
    link_device_change_account: "Account wijzigen",
    link_device_choose_account: "Kies een account",
    link_device_choose_account_description: "Om een nieuw apparaat te koppelen",
    link_device_choose_account_note:
      "Je versleutelingssleutels blijven versleuteld terwijl ze tussen je apparaten worden overgedragen.",
    link_device_use_another_account: "Een ander account gebruiken",
    link_device_use_this_account: "Dit account gebruiken",
    link_device_other_accounts: "Overschakelen naar een ander account",
    hub_accounts_or_password: "Of log in met je wachtwoord",
    hub_account_password_required: "Wachtwoord vereist",
    hub_account_link_failed:
      "Voer het wachtwoord van dit account in om door te gaan.",
    link_device_success: "Apparaat gekoppeld",
    link_device_success_description:
      "Je apparaat is nu gekoppeld. Je kunt dit tabblad sluiten.",
    link_device_invalid_code:
      "Een koppelcode is 8 tekens lang. Controleer de code en probeer het opnieuw.",
    link_device_expired_code:
      "Deze code is verlopen of kwam niet overeen. Gebruik de huidige code uit de app die je koppelt.",
    link_device_failed:
      "Kan het apparaat niet koppelen. Begin opnieuw en probeer het nog eens. Je account is ongewijzigd.",
    link_keys_locked_title: "Je sleutelhanger is vergrendeld",
    link_keys_locked_description:
      "Aster Mail bewaart de sleutels van dit apparaat in de sleutelhanger van je systeem en kan die niet openen. Ontgrendel je sleutelhanger en probeer het opnieuw.",
    link_device_again: "Dit apparaat opnieuw koppelen",
    link_keys_no_keyring_title: "Geen sleutelhanger beschikbaar",
    link_keys_no_keyring_description:
      "Aster Mail heeft een systeemsleutelhanger nodig om de sleutels van dit apparaat te beschermen en kan er niet in opslaan. Zorg dat er een sleutelhanger is ingesteld en ontgrendeld, en probeer het opnieuw. Gebruik op Linux GNOME Keyring, KWallet of KeePassXC met Secret Service ingeschakeld.",
    link_keys_failed_title: "De sleutels van dit apparaat zijn niet klaar",
    link_keys_failed_description:
      "Aster Mail kan de sleutels om dit apparaat te koppelen niet voorbereiden. Probeer het opnieuw en neem contact op met support met de referentie hieronder als het blijft gebeuren.",
    link_code_offline_title: "Aster Mail is niet bereikbaar",
    link_code_offline_description:
      "Dit apparaat kan geen verbinding maken om een koppelcode op te halen. Controleer je internetverbinding en probeer het opnieuw.",
    link_code_rate_limited_title: "Te veel pogingen",
    link_code_rate_limited_description:
      "Wacht een minuut en probeer het opnieuw.",
    link_code_failed_title: "Geen koppelcode beschikbaar",
    link_code_failed_description:
      "Aster Mail kan nu geen code voor dit apparaat maken. Probeer het opnieuw en neem contact op met support met de referentie hieronder als het blijft gebeuren.",
    link_device_try_again:
      "Dat is niet gelukt. Begin opnieuw en probeer het nog eens.",
    trust_this_device_30_days: "Dit apparaat 30 dagen vertrouwen",
    passkey_sign_in: "Aanmelden met toegangssleutel",
    use_another_method: "Een andere verificatiemethode gebruiken",
    webauthn_not_supported:
      "Deze browser ondersteunt geen beveiligingssleutels. Probeer een andere browser of log in met je wachtwoord.",
    username_taken_during_signup:
      "Dit adres is in gebruik genomen terwijl je je aanmeldde. Kies een andere gebruikersnaam om door te gaan.",
    username_check_rate_limited:
      "Je hebt te veel adressen gecontroleerd. Probeer het later opnieuw.",
    username_in_use:
      "Deze gebruikersnaam is al in gebruik. Probeer een andere.",
    plan_selection_title: "Kies je abonnement",
    plan_selection_subtitle:
      "Kies het abonnement dat bij je past. Je kunt op elk moment wijzigen of annuleren.",
    plan_continue_as_free: "Doorgaan als gratis",
    academic_offer_sent:
      "Verificatielink verstuurd naar {{ email }}. Na de klik verschijnt je kortingscode in Instellingen onder Facturering.",
    academic_offer_headline: "Student of journalist?",
    academic_offer_subline:
      "Een jaar lang 30% korting op Star, Nova en Supernova. Studenten: voer je academische e-mail in en we sturen je een verificatielink.",
    academic_offer_cta: "Stuur mij de verificatielink",
    academic_offer_not_now: "Niet nu",
    academic_offer_journalist_link: "Ik ben journalist",
    academic_offer_student_link: "Ik ben student",
    academic_offer_sent_title: "Check je inbox",
    academic_offer_continue: "Doorgaan",
    academic_offer_j_step1: "Maak je account af",
    academic_offer_j_step2:
      "Mail hello@aster.me met je perskaart, teampagina of artikel-links",
    academic_offer_j_step3:
      "Je 30%-code verschijnt in Instellingen onder Facturering",
    plan_star_description:
      "Meer opslag, meer aliassen en tot 5 aangepaste domeinen.",
    plan_nova_description:
      "Meer opslag, aangepaste domeinen en onbeperkte aliassen.",
    plan_supernova_description:
      "Maximale opslag, alles onbeperkt en toegewijde ondersteuning.",
    plan_duo_description:
      "Gedeelde versleutelde opslag en één factuur voor twee personen.",
    plan_family_description:
      "Gedeelde versleutelde opslag en één factuur voor maximaal 6 personen.",
    plan_starter_description:
      "Meer opslag en aliassen voor dagelijks persoonlijk gebruik.",
    plan_pro_description:
      "Ruime opslag en aliassen voor gevorderde gebruikers.",
    plan_view_full_features: "Volledige functielijst bekijken",
    plan_footer_reassurance:
      "Alle abonnementen bevatten zero-access-versleuteling, geen advertenties en een geld-terug-garantie van 30 dagen. Wijzig of annuleer op elk moment.",
    plan_recommended: "Aanbevolen",
    plan_select: "Selecteren",
    plan_loading: "Abonnementen laden...",
    verification_success_title: "E-mail geverifieerd",
    verification_success_desc:
      "Je herstel-e-mailadres is geverifieerd. Je kunt dit tabblad sluiten en terugkeren naar je andere venster.",
    close_this_tab: "Dit tabblad sluiten",
    last_updated: "Laatste update: {{date}}",
    backup_email_placeholder: "backup@email.com",
    remove_photo: "Foto verwijderen",
    captcha_load_failed:
      "Kan de beveiligingscontrole niet laden. Controleer je verbinding of een eventuele contentblokkering en probeer het opnieuw.",
    academic_verified_signin_note:
      "Studentenstatus geverifieerd. Log in, dan wordt je korting van 30% bij het afrekenen toegepast.",
    academic_failed_signin_note:
      "Die verificatielink is verlopen of al gebruikt. Meld je aan en vraag een nieuwe aan bij Facturering in Instellingen.",
    link_device_upgrade_required_toast:
      "Een Bridge-apparaat koppelen vereist het Star-abonnement of hoger. Upgrade om door te gaan.",
    link_device_upgrade_title: "Upgrade om dit apparaat te koppelen",
    link_device_upgrade_description:
      "Een desktop-Bridge aan je account koppelen vereist het Star-abonnement of hoger. Kies hieronder een abonnement, dan wordt je apparaat na het afrekenen gekoppeld.",
    link_device_already_linked:
      "Dit apparaat is al aan een ander account gekoppeld. Ontkoppel het daar eerst en probeer het opnieuw.",
    link_device_rate_limited:
      "Te veel pogingen. Wacht ongeveer een minuut en probeer het opnieuw.",
    link_device_account_suspended:
      "Dit account is geschorst, dus er kunnen nu geen nieuwe apparaten worden gekoppeld. Neem contact op met support om dit op te lossen.",
    link_device_step_up_canceled:
      "Je hebt de identiteitscontrole gesloten, dus het apparaat is nog niet gekoppeld. Kies opnieuw Apparaat koppelen om het te koppelen.",
    plan_academic_discount_note:
      "Je korting van 30% wordt bij het afrekenen automatisch toegepast zodra je e-mailadres is geverifieerd.",
    plan_referral_discount_note:
      "Je verwijzingskorting wordt bij het afrekenen automatisch toegepast.",
    plan_referral_discount_percent_note:
      "Je verwijzingskorting van {{percent}}% is hieronder al toegepast.",
    academic_verified_title: "Je bent geverifieerd",
    academic_verified_body:
      "Je studentenkorting van 30% is bevestigd. Je abonnementen worden geopend...",
    academic_verified_continue: "Kies je abonnement",
    academic_offer_sending_title: "Je verificatielink wordt verstuurd",
    academic_offer_sending_body:
      "We sturen een verificatielink voor 30% korting naar {{ email }}.",
    offer_welcome_badge_student: "30% studentenkorting",
    offer_welcome_badge_journalist: "30% journalistenkorting",
    offer_welcome_headline: "Claim je 30% korting",
    offer_welcome_subline_student:
      "Maak je gratis account aan en verifieer daarna je studenten-e-mailadres om 12 maanden lang 30% korting te krijgen op elk betaald abonnement.",
    offer_welcome_subline_journalist:
      "Maak je gratis account aan en verifieer daarna je persaccreditatie om 12 maanden lang 30% korting te krijgen op elk betaald abonnement.",
  },
  passkeys: {
    window_prompt_title: "Doorgaan in een nieuw venster",
    window_prompt_message:
      "Deze browser kan je passkey niet gebruiken op deze pagina. Ga verder in een Aster Mail-venster op app.astermail.org om het af te ronden.",
    relay_title: "Bevestig met je passkey",
    relay_body:
      "{{app}} vraagt je om te bevestigen met je passkey of beveiligingssleutel. Ga alleen verder als je dit in {{app}} hebt gestart.",
    relay_unavailable:
      "Open dit venster vanuit een Aster-app om je passkey te gebruiken. Je kunt dit venster sluiten.",
    relay_done: "Je kunt dit venster sluiten.",
    passkey_setup_cancelled: "Instellen van passkey geannuleerd.",
    security_key_not_found:
      "Authenticatie is geannuleerd of er is geen authenticator beschikbaar op dit apparaat.",
    no_platform_authenticator:
      "Windows Hello is niet ingesteld op dit apparaat. Ga naar Windows-instellingen > Accounts > Aanmeldingsopties om een pincode, vingerafdruk of gezichtsherkenning toe te voegen.",
    saved_to_password_manager:
      "Passkey opgeslagen in je wachtwoordmanager. Om in plaats daarvan Windows Hello te gebruiken, sluit je het dialoogvenster van de wachtwoordmanager wanneer het verschijnt.",
    passkey_hint:
      "Gebruikt Windows Hello, Face ID of Touch ID. Als je wachtwoordmanager opent, kun je hem daar opslaan of de extensie pauzeren om Windows Hello direct te gebruiken.",
    security_key_hint:
      "Voegt een tweede factor toe via Windows Hello, een YubiKey of je wachtwoordmanager.",
    section_title: "Toegangssleutels en beveiligingssleutels",
    section_description:
      "Met toegangssleutels log je snel en veilig in met de biometrie of pincode van je apparaat. Beveiligingssleutels gebruiken de authenticator van je apparaat als tweede factor.",
    add_passkey: "Toegangssleutel toevoegen",
    add_security_key: "Beveiligingssleutel toevoegen",
    no_passkeys: "Geen toegangssleutels of beveiligingssleutels geregistreerd",
    passkey_badge: "Toegangssleutel",
    security_key_badge: "Beveiligingssleutel",
    registered: "Toegevoegd",
    last_used: "Laatst gebruikt",
    never_used: "Nooit gebruikt",
    remove: "Verwijderen",
    delete_passkey_title: "Passkey verwijderen?",
    delete_passkey_description:
      '"{{name}}" wordt uit je account verwijderd. Je kunt er niet meer mee inloggen.',
    delete_security_key_title: "Beveiligingssleutel verwijderen?",
    other_devices_signed_out:
      "Aster heeft je op je andere apparaten afgemeld. Meld je opnieuw aan en bevestig met je beveiligingssleutel om ze weer te gebruiken.",
    remove_last_key_step_up_title:
      "Je laatste beveiligingssleutel verwijderen?",
    remove_last_key_step_up_description:
      "Dit is de laatste tweede factor op je account. Voer je wachtwoord in om hem te verwijderen.",
    delete_security_key_description:
      '"{{name}}" wordt uit je account verwijderd. Hij werkt niet meer als tweede factor.',
    removed: "Toegangssleutel verwijderd",
    register_success: "Toegangssleutel geregistreerd",
    registering: "Bezig met registreren…",
    not_supported:
      "Je browser ondersteunt geen toegangssleutels. Gebruik een recente browser zoals Chrome, Safari of Firefox.",
    sign_in_with_passkey: "Inloggen met een toegangssleutel",
    authenticating: "Bezig met verifiëren…",
    vault_needs_password:
      "Voer je wachtwoord in om je kluis voor de eerste keer te ontsleutelen.",
    unnamed_passkey: "Toegangssleutel",
    unnamed_security_key: "Beveiligingssleutel",
    rename: "Hernoemen",
    rename_saved: "Naam bijgewerkt",
    rename_unavailable:
      "De naam is niet gewijzigd omdat dit momenteel niet mogelijk is. Probeer het later opnieuw.",
    name_not_saved:
      "De sleutel is toegevoegd, maar de naam is niet opgeslagen. Je kunt de sleutel later een naam geven, zodra dat mogelijk is.",
  },
  errors: {
    sending_limited: "Verzenden is beperkt",
    sending_limited_body:
      "We hebben verzenden vanaf dit account beperkt terwijl we ongebruikelijke activiteit bekijken. Je kunt al je e-mail nog steeds lezen, doorzoeken en exporteren.",
    sending_limited_body_verify:
      "We hebben verzenden vanaf dit account beperkt terwijl we ongebruikelijke activiteit bekijken. Je kunt al je e-mail nog steeds lezen, doorzoeken en exporteren. Als je upgradet naar een betaald abonnement, wordt je account geverifieerd en wordt verzenden weer ingeschakeld.",
    sending_limited_verify_action: "Upgraden om te verifiëren",
    alias_removed_for_safety: "Verwijderd voor de veiligheid",
    alias_removed_for_safety_body:
      "Deze alias is verwijderd omdat het erop leek dat iemand zich ermee als een ander kon voordoen.",
    alias_sending_disabled:
      "Verzenden vanaf deze alias staat uit. Zet verzenden eerst aan om vanaf deze alias te verzenden.",
    auth_salt_collision:
      "Het aanmelden is gestopt omdat de server een onveilige waarde heeft gestuurd, dus er is niets ontgrendeld. Neem contact op met support voordat je het opnieuw probeert.",
    legacy_login_salt_new_device:
      "Om een beveiligingsupdate van je account af te ronden, log je in op een apparaat dat je eerder met Aster hebt gebruikt. Lukt dat niet, stel dan je wachtwoord opnieuw in met je herstelsleutel.",
    upload_too_large:
      "De upload is te groot. Verwijder of verklein een bestand om verder te gaan.",
    failed_remove_reaction:
      "Kan de reactie niet verwijderen. Probeer het opnieuw.",
    cannot_react_own_message: "Je kunt niet op je eigen bericht reageren.",
    cannot_react_draft:
      "Je kunt niet reageren op een concept of gepland bericht.",
    cannot_react_spam_or_trash:
      "Je kunt niet reageren op berichten in Spam of Prullenbak.",
    cannot_react_reply_to:
      "Je kunt niet reageren op een bericht met een antwoordadres.",
    cannot_react_too_many_recipients:
      "Je kunt niet reageren op een bericht met meer dan 20 ontvangers.",
    cannot_react_bcc:
      "Je kunt niet reageren op een bericht waarin je in de Bcc stond.",
    cannot_react_too_many_emojis:
      "Dit bericht heeft al het maximale aantal reacties.",
    cannot_react_limit:
      "Je kunt maximaal twee reacties aan een bericht toevoegen. Verwijder een van je reacties om een andere toe te voegen.",
    cannot_react_no_recipient:
      "Dit bericht heeft geen afzender om de reactie naar te sturen.",
    cannot_react_require_encryption:
      "Zolang Versleuteling vereisen aan staat, kun je niet reageren op berichten van mensen buiten Aster.",
    failed_send_reaction: "Kan de reactie niet verzenden. Probeer het opnieuw.",
    reactions_disabled: "Reacties zijn uitgeschakeld in je instellingen.",
    pending_email_verification:
      "Controleer je e-mail en klik op de verificatielink om dit account te activeren.",
    generic: "Er is iets misgegaan. Probeer het opnieuw.",
    network:
      "Kan de server niet bereiken. Controleer je verbinding en probeer het opnieuw.",
    unauthorized:
      "Je hebt geen toestemming om dat te doen. Denk je dat dit een vergissing is, neem dan contact op met je beheerder.",
    not_found: "Kan dat niet vinden. Het is mogelijk verplaatst of verwijderd.",
    validation: "Controleer de gemarkeerde velden en probeer het opnieuw.",
    server: "Er is aan onze kant iets misgegaan. Probeer het zo opnieuw.",
    timeout:
      "Er is een time-out opgetreden. Controleer je verbinding en probeer het opnieuw.",
    rate_limit: "Je doet dat te vaak. Wacht even en probeer het opnieuw.",
    invalid_credentials:
      "Onjuist e-mailadres of wachtwoord. Probeer het opnieuw of stel je wachtwoord opnieuw in op astermail.org/reset.",
    invalid_credentials_new_domain:
      "Onjuist e-mailadres of wachtwoord. Als je nog niet bent overgestapt op @aster.me, log dan in met je @astermail.org- of @aster.cx-adres.",
    session_expired: "Deze sessie is beëindigd. Meld je voor je veiligheid opnieuw aan.",
    try_again: "Probeer het opnieuw.",
    sign_in_domain_unsupported:
      "Meld je aan met het astermail.org- of aster.cx-adres waarmee je je hebt geregistreerd. Adressen op je eigen domein komen op hetzelfde account uit.",
    sign_in_domain_unsupported_new_domain:
      "Meld je aan met het aster.me-, astermail.org- of aster.cx-adres waarmee je je hebt geregistreerd. Adressen op je eigen domein komen op hetzelfde account uit.",
    invalid_username: "Voer een gebruikersnaam in van 3 tot 40 tekens.",
    enter_password: "Voer je wachtwoord in om door te gaan.",
    password_too_long:
      "Dit wachtwoord is te lang. Gebruik een korter wachtwoord.",
    account_not_found:
      "Kan geen account met die naam vinden. Controleer de spelling of stel je wachtwoord opnieuw in op astermail.org/reset.",
    login_failed:
      "Kan je niet aanmelden. Probeer het opnieuw. Je account is niet vergrendeld.",
    decrypt_failed:
      "Dat wachtwoord heeft je sleutels op dit apparaat niet ontgrendeld. Probeer het opnieuw. Blijft het mislukken, gebruik dan een herstelcode op astermail.org/reset. Je gegevens op de server zijn ongewijzigd.",
    send_limit_reached:
      "Je hebt je dagelijkse verzendlimiet bereikt. Probeer het over {{time}} opnieuw. Je concept is opgeslagen.",
    ip_blocked:
      "Te veel mislukte aanmeldpogingen. Wacht {{time}} en probeer het opnieuw. Je account is niet vergrendeld.",
    an_error_occurred: "Er is iets misgegaan. Probeer het opnieuw.",
    failed_to_block_sender:
      "Kan deze afzender niet blokkeren. Probeer het opnieuw.",
    failed_to_snooze:
      "Kan deze e-mail niet uitstellen. Probeer het opnieuw. De e-mail staat nog in je inbox.",
    ghost_alias_not_found: "Kan de ghost-alias voor dit gesprek niet vinden.",
    failed_to_resolve_ghost_alias:
      "Kan de ghost-alias voor dit gesprek niet laden. Probeer het opnieuw.",
    ghost_alias_rate_limit:
      "Je hebt al je ghost-aliassen voor deze maand gebruikt. Upgrade je abonnement of wacht op de maandelijkse reset om er meer te krijgen.",
    ghost_alias_already_exists: "Je hebt deze ghost-alias al op je account.",
    failed_to_create_ghost_alias:
      "Kan deze ghost-alias niet opslaan. Probeer het opnieuw. Je andere aliassen zijn ongewijzigd.",
    ghost_expiry_extend_only:
      "Je kunt de vervaldatum van een ghost-alias alleen verlengen, niet verkorten.",
    ghost_expiry_update_failed:
      "Kan de vervaldatum niet bijwerken. Probeer het opnieuw.",
    failed_to_activate_ghost_mode:
      "Kan Ghost Mode niet aanzetten. Probeer het opnieuw.",
    wrong_vault_password:
      "Dat wachtwoord heeft je sleutels op dit apparaat niet ontgrendeld. Probeer het opnieuw. Als het blijft mislukken, gebruik dan een herstelcode op astermail.org/reset. Je gegevens op de server zijn ongewijzigd.",
    vault_tampered:
      "De versleutelde gegevens op dit apparaat komen niet overeen met wat Aster verwachtte, wat op manipulatie kan wijzen. Ga naar Instellingen > Privacy en beveiliging om dit te bekijken. Keert de waarschuwing terug, neem dan contact op met hello@aster.me. Je gegevens op de server zijn ongewijzigd.",
    vault_version_drift:
      "Aster werkt je versleutelde opslag bij vanaf een oudere versie. Je gegevens zijn veilig, en dit gebeurt maar één keer.",
    vault_missing_key:
      "Kan de apparaatsleutel die nodig is om deze opslag te lezen niet vinden. Meld je af en weer aan om dit apparaat opnieuw te koppelen. Je gegevens op de server zijn ongewijzigd.",
    wrong_folder_password:
      "Onjuist mapwachtwoord. Probeer het opnieuw. De map blijft vergrendeld.",
    folder_password_wait:
      "Te veel pogingen met het mapwachtwoord. Wacht {{time}} en probeer het opnieuw.",
    wrong_external_account_password:
      "Het wachtwoord van je externe account klopt niet. Controleer het in Instellingen en probeer het opnieuw. Je opgeslagen verbinding is ongewijzigd.",
    decrypt_wrong_key:
      "Dit apparaat heeft niet de juiste sleutel om deze e-mail te lezen. Meld je af en weer aan. Je e-mail staat veilig op de server.",
    decrypt_corrupt_ciphertext:
      "Deze e-mail staat op de server, maar is tijdens het downloaden beschadigd. Vernieuw en probeer het opnieuw. Blijft het mislukken, neem dan contact op met hello@aster.me.",
    decrypt_sender_error:
      "De afzender heeft deze e-mail versleuteld in een indeling die Aster niet kan lezen. Vraag de afzender om de e-mail opnieuw te sturen. Je andere e-mails zijn niet getroffen.",
    metadata_undecryptable_change:
      "Dit apparaat kan de details van dit bericht niet openen, dus je wijziging wordt niet opgeslagen. Meld je af en weer aan om je sleutels opnieuw te laden. Je bericht op de server blijft ongewijzigd.",
    no_unsubscribe_method:
      "Deze afzender heeft geen afmeldingsheader meegestuurd. Gebruik de link in de e-mail of markeer de e-mail als spam om je af te melden.",
    invalid_unsubscribe_address:
      "Het afmeldadres van deze afzender is ongeldig. Gebruik de link in de e-mail om je af te melden.",
    tor_unsupported_platform:
      "Tor is niet beschikbaar in Aster Mail. Open Aster Mail in Tor Browser om Tor te gebruiken.",
    tor_native_only:
      "Tor is niet beschikbaar in Aster Mail. Open Aster Mail in Tor Browser om Tor te gebruiken.",
    tor_plugin_missing:
      "Tor is niet beschikbaar in Aster Mail. Open Aster Mail in Tor Browser om Tor te gebruiken.",
    cdn_relay_misconfigured:
      "De CDN-relay is niet geconfigureerd voor deze build. Schakel over naar een directe verbinding in Instellingen. Als je hulp nodig hebt, neem dan contact op met hello@aster.me.",
    device_repair_required:
      "De sleutel van dit apparaat ontbreekt. Koppel het apparaat opnieuw vanuit je desktop-app. Je account en gegevens zijn ongewijzigd.",
    device_challenge_mismatch:
      "De identiteitscontrole van dit apparaat kwam niet overeen, wat op manipulatie kan wijzen. Koppel opnieuw vanuit je desktop-app, en als de waarschuwing terugkeert neem dan contact op met hello@aster.me.",
    metadata_migration_stalled:
      "Kan je lokale opslag na meerdere pogingen niet bijwerken. Controleer je verbinding en open Aster opnieuw. Je e-mail op de server is veilig.",
    failed_to_queue_email:
      "Kan deze e-mail niet in de wachtrij zetten voor verzending. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_send_queued:
      "Kan deze e-mail niet verzenden. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_to_send_external_queued:
      "Kan deze e-mail niet verzenden via je gekoppelde externe account. Probeer het opnieuw. Je concept is opgeslagen.",
    authentication_failed:
      "Kan je niet aanmelden. Probeer het opnieuw. Je account is niet vergrendeld.",
    failed_to_snooze_email:
      "Kan deze e-mail niet uitstellen. Probeer het opnieuw. De e-mail staat nog in je inbox.",
    failed_to_snooze_emails:
      "Kan deze e-mails niet uitstellen. Probeer het opnieuw.",
    failed_to_unsnooze_email:
      "Kan deze e-mail niet terugzetten naar je inbox. Probeer het opnieuw.",
    failed_to_list_snoozed:
      "Kan je uitgestelde e-mails niet laden. Probeer het opnieuw. Ze staan veilig op de server.",
    auth_required: "Meld je aan om verder te gaan.",
    no_permission:
      "Je hebt geen toestemming om dat te doen. Denk je dat dit een vergissing is, neem dan contact op met je beheerder.",
    invalid_request:
      "Kan dat verzoek niet verwerken. Vernieuw de pagina en probeer het opnieuw.",
    conflict:
      "Dit is eerst ergens anders gewijzigd. Vernieuw om de nieuwste versie te zien.",
    rate_limited: "Je doet dat te vaak. Wacht even en probeer het opnieuw.",
    internal_error:
      "Er is aan onze kant iets misgegaan. Probeer het zo opnieuw.",
    connection_failed:
      "Kan de server niet bereiken. Controleer je verbinding en probeer het opnieuw.",
    request_timeout:
      "Er is een time-out opgetreden. Controleer je verbinding en probeer het opnieuw.",
    unexpected_error: "Er is iets misgegaan. Probeer het opnieuw.",
    encryption_keys_not_loaded:
      "Je privésleutels zijn vergrendeld op dit apparaat. Voer je wachtwoord in om ze te ontgrendelen. Je sleutels op de server zijn ongewijzigd.",
    session_expired_reenter:
      "Je sessie is beëindigd. Voer je wachtwoord in om door te gaan. Je werk is opgeslagen.",
    encryption_keys_unavailable:
      "Je privésleutels zijn vergrendeld op dit apparaat. Voer je wachtwoord in om ze te ontgrendelen. Je sleutels op de server zijn ongewijzigd.",
    crypto_module_unavailable:
      "De versleuteling kan niet worden geladen op dit apparaat. Laad de pagina opnieuw. Blijft het gebeuren, controleer dan je verbinding.",
    ratchet_key_generation_failed:
      "De versleutelingssleutels konden niet worden aangemaakt op dit apparaat, dus je account is niet aangemaakt. Probeer het opnieuw en laad de pagina opnieuw als het blijft gebeuren.",
    session_expired_send:
      "Je sessie eindigde voordat deze e-mail kon worden verzonden. Meld je opnieuw aan om hem te verzenden. Je concept is opgeslagen.",
    send_verification_required:
      "Voltooi de verificatie om deze e-mail te versturen. Je concept is opgeslagen.",
    failed_encrypt_envelope:
      "Kan deze e-mail niet beveiligen voor verzending. Probeer het opnieuw. Je concept is opgeslagen.",
    pgp_attachments_too_large:
      "Deze bijlagen zijn te groot om te versleutelen met de PGP-sleutel van de ontvanger. Houd de bijlagen samen onder {{size}} om deze e-mail te versturen. Je concept is opgeslagen.",
    failed_pgp_encrypt:
      "Kan deze e-mail niet versleutelen met de PGP-sleutel van de ontvanger. Probeer het opnieuw. Je concept is opgeslagen.",
    no_authenticated_account:
      "Er is geen aangemeld account gevonden op dit apparaat. Meld je aan om verder te gaan.",
    daily_limit_reached:
      "Je hebt je dagelijkse verzendlimiet bereikt. Probeer het over {{time}} opnieuw. Je concept is opgeslagen.",
    that_provider: "die provider",
    too_many_recipients:
      "Dit bericht heeft te veel ontvangers. Je account kan naar {{max}} ontvangers tegelijk sturen, en die limiet loopt in je eerste week op. Verzend het in kleinere groepen. Je concept is opgeslagen.",
    recipient_concentration:
      "Je hebt de limiet per uur bereikt voor verzenden naar adressen bij {{domain}}. Zoveel berichten tegelijk naar één provider sturen zorgt ervoor dat onze mailservers worden geblokkeerd. Probeer het over {{time}} opnieuw. Je concept is opgeslagen.",
    attachments_too_large:
      "Deze bijlagen zijn samen groter dan {{size}}, de limiet voor één bericht in je abonnement. Verwijder of verklein een bestand om te verzenden. Je concept is opgeslagen.",
    too_many_attachments:
      "Dit bericht heeft meer dan {{max}} bijlagen, de limiet voor één bericht. Verwijder enkele bijlagen om te verzenden. Je concept is opgeslagen.",
    failed_send_email:
      "Kan deze e-mail niet verzenden. Probeer het opnieuw. Je concept is opgeslagen.",
    cannot_send_no_keys:
      "Vereiste versleuteling staat aan, en Aster heeft geen sleutel voor {{recipients}}. Vraag hen om een sleutel te delen of zet vereiste versleuteling uit in Instellingen om te verzenden. Je concept is opgeslagen.",
    sender_address_refused:
      "Aster kon dit bericht niet verzenden vanaf het adres in het veld Van. Kies een ander adres om het te verzenden. Je concept is opgeslagen.",
    cannot_send_no_recipient_keys:
      "Vereiste versleuteling staat aan, en voor geen van je ontvangers is een sleutel bekend. Vraag hen om een sleutel te delen of zet vereiste versleuteling uit in Instellingen om te verzenden. Je concept is opgeslagen.",
    recipient_keys_unavailable:
      "Er is geen versleutelingssleutel beschikbaar voor {{recipients}}. Controleer of het adres klopt en probeer het opnieuw. Je concept is opgeslagen.",
    recipient_not_on_aster:
      "Geen enkel Aster Mail-account gebruikt {{recipients}}. Controleer de spelling en probeer het opnieuw. Je concept is opgeslagen.",
    cannot_send_no_recovery_key:
      "Aster kan dit bericht nog niet verzenden omdat het account van de ontvanger de sleutels mist om het te lezen. Vraag hen Aster op een apparaat te openen of hun app bij te werken om die sleutels te vernieuwen, en probeer het daarna opnieuw. Je concept is opgeslagen.",
    message_password_too_weak:
      "Het berichtwachtwoord is te zwak, dus het bericht is niet verstuurd. Gebruik minstens 12 tekens met een cijfer, een symbool of hoofdletters en kleine letters.",
    recipient_key_untrusted:
      "De versleutelingssleutel van een ontvanger is gewijzigd, dus het bericht is niet verstuurd. Bevestig de wijziging op een andere manier en kies daarna Nieuwe sleutel vertrouwen.",
    recipient_key_unconfirmed:
      "Dit apparaat heeft de versleutelingssleutel van een ontvanger niet bevestigd, dus het bericht is niet verzonden. Als je het wilt verzenden, probeer je het opnieuw, vergelijk je de vingerafdruk op een andere manier met deze persoon en kies je daarna Sleutel vertrouwen.",
    recipient_handshake_weaker:
      "De versleutelingssleutels van een ontvanger bieden nu minder bescherming dan eerst, dus het bericht is niet verstuurd. Vraag de ontvanger Aster te openen of de app bij te werken en probeer het daarna opnieuw.",
    sent_copy_files_pending:
      "Je bericht is verzonden, maar de bijlagen staan nog niet in Verzonden. Open Aster Mail later opnieuw om het opslaan te voltooien.",
    sent_copy_files_failed:
      "Je bericht is verzonden, maar de bijlagen konden niet in Verzonden worden opgeslagen.",
    sent_copy_keys_missing:
      "Je account heeft geen gepubliceerde versleutelingssleutels, dus de kopie van dit bericht in Verzonden opent mogelijk niet op je andere apparaten.",
    recipient_lane_key_refused:
      "De gepubliceerde versleutelingssleutel van een ontvanger is niet door de controle gekomen, dus het bericht is niet verzonden. Opnieuw verzenden werkt pas als diegene Aster opent en nieuwe sleutels publiceert. Je concept is opgeslagen.",
    recipient_key_unchecked:
      "Het veiligheidsnummer van een ontvanger moet opnieuw worden vergeleken, dus het bericht is niet verstuurd. Open het contact, selecteer het veiligheidsnummer en vergelijk de nummers. Je concept is opgeslagen.",
    recipient_verification_unreadable:
      "De opgeslagen verificatie van het veiligheidsnummer van een ontvanger kan niet worden gelezen op dit apparaat, dus het bericht is niet verzonden. Open het contact, kies het veiligheidsnummer en verwijder de verificatie. Je concept is opgeslagen.",
    recipient_key_unreadable:
      "De opgeslagen versleutelingssleutel van een ontvanger kan op dit apparaat niet worden gelezen, dus het bericht is niet verstuurd. Bevestig de sleutel op een andere manier en kies daarna Nieuwe sleutel vertrouwen.",
    conversation_state_unconfirmed:
      "De nieuwste versleutelingsstatus van dit gesprek kon niet worden bevestigd, dus het bericht is niet verstuurd. Controleer je verbinding en probeer het opnieuw. Je concept is opgeslagen.",
    conversation_state_storage_failed:
      "De versleutelingsstatus van dit gesprek kon op dit apparaat niet worden gelezen of opgeslagen, dus het bericht is niet verstuurd. Verstuur het opnieuw. Je concept is opgeslagen.",
    conversation_state_busy:
      "Een ander venster of apparaat heeft dit gesprek tijdens het versturen bijgewerkt, dus het bericht is niet verstuurd. Verstuur het opnieuw. Je concept is opgeslagen.",
    recipient_bundle_unreadable:
      "De gepubliceerde versleutelingssleutels van een ontvanger konden niet worden gelezen, dus het bericht is niet verstuurd. Probeer het later opnieuw. Je concept is opgeslagen.",
    conversation_state_missing:
      "De versleutelingsstatus van dit gesprek ontbreekt op de server, dus het bericht is niet verstuurd. Meld je af en weer aan om deze te herstellen. Je concept is opgeslagen.",
    key_trust_check_failed:
      "De versleutelingssleutels van de ontvangers konden niet worden gecontroleerd, dus het bericht is niet verstuurd. Controleer je verbinding en probeer het opnieuw.",
    recipient_classification_unavailable:
      "Kan niet bevestigen hoe het bericht bij {{recipients}} moet worden bezorgd. Controleer je verbinding en probeer het opnieuw.",
    failed_send_external:
      "Kan deze e-mail niet verzenden via je gekoppelde externe account. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_queue_email:
      "Kan deze e-mail niet in de wachtrij zetten voor verzending. Probeer het opnieuw. Je concept is opgeslagen.",
    no_active_account:
      "Er is geen aangemeld account gevonden op dit apparaat. Meld je aan om verder te gaan.",
    failed_queue_reply:
      "Kan dit antwoord niet in de wachtrij zetten voor verzending. Probeer het opnieuw. Je concept is opgeslagen.",
    no_recipients: "Voeg minstens één ontvanger toe voordat je verzendt.",
    failed_queue_forward:
      "Kan dit doorgestuurde bericht niet in de wachtrij zetten voor verzending. Probeer het opnieuw. Je concept is opgeslagen.",
    failed_send:
      "Kan deze e-mail niet verzenden. Probeer het opnieuw. Je concept is opgeslagen.",
    send_unconfirmed:
      "Aster kon niet bevestigen dat deze e-mail is verzonden. Controleer Verzonden voordat je het opnieuw probeert. Je concept is opgeslagen.",
    scheduled_unverifiable:
      "Deze geplande e-mail kan niet worden geverifieerd. Je kunt hem alleen annuleren.",
    scheduled_may_have_sent:
      "Deze geplande e-mail is niet geannuleerd, omdat hij mogelijk al is verzonden. Controleer Verzonden.",
    incorrect_password:
      "Onjuist wachtwoord. Probeer het opnieuw. Je account is niet vergrendeld.",
    no_keys_available:
      "Je privésleutels zijn vergrendeld op dit apparaat. Voer je wachtwoord in om ze te ontgrendelen. Je sleutels op de server zijn ongewijzigd.",
    session_expired_login: "Deze sessie is beëindigd. Meld je voor je veiligheid opnieuw aan.",
    saved_accounts_unavailable:
      "Aster kan je opgeslagen accounts nu niet lezen. Ze staan nog op dit apparaat.",
    session_identity_mismatch:
      "Op dit apparaat was een ander account aangemeld, dus heeft Aster je afgemeld om de accounts gescheiden te houden. Meld je opnieuw aan. Je gegevens zijn ongewijzigd.",
    vault_rolled_back:
      "Dit apparaat heeft een nieuwere kopie van je versleutelingssleutels dan de kopie die de server stuurde, dus Aster Mail heeft de oudere kopie niet gebruikt. Log opnieuw in. Neem contact op met support als dit blijft gebeuren.",
    key_material_unavailable:
      "Je privésleutels zijn vergrendeld op dit apparaat. Voer je wachtwoord in om ze te ontgrendelen. Je sleutels op de server zijn ongewijzigd.",
    storage_compromised:
      "De versleutelde gegevens op dit apparaat komen niet overeen met wat Aster verwachtte, wat op manipulatie kan wijzen. Meld je af en weer aan. Keert de waarschuwing terug, neem dan direct contact op met hello@aster.me. Je gegevens op de server zijn ongewijzigd.",
    registration_cancelled: "Aanmelden geannuleerd",
    registration_failed:
      "Aanmelden is niet voltooid en er is geen account aangemaakt. Begin opnieuw en probeer het nog eens.",
    authentication_failed_webauthn:
      "Kan je niet aanmelden met je toegangssleutel. Probeer het opnieuw of gebruik een andere verificatiemethode.",
    passkey_sign_in_not_found:
      "Aanmelden met je toegangssleutel is geannuleerd, of er is geen toegangssleutel voor dit account gevonden. Probeer het opnieuw of gebruik een andere verificatiemethode.",
    passkey_sign_in_timed_out:
      "Aanmelden met je toegangssleutel duurde te lang. Probeer het opnieuw en bevestig op je apparaat wanneer daarom wordt gevraagd.",
    passkey_sign_in_not_supported:
      "Deze browser kan op deze pagina geen toegangssleutels gebruiken. Probeer een andere browser of gebruik een andere verificatiemethode.",
    authentication_cancelled: "Authenticatie geannuleerd",
    alias_empty: "Voer een aliasnaam in.",
    alias_too_short: "Gebruik minstens 3 tekens.",
    alias_too_long: "Gebruik maximaal 64 tekens.",
    alias_consecutive_dots:
      "Een alias mag geen twee punten achter elkaar bevatten.",
    alias_numeric_only: "Een aliasnaam kan niet alleen uit cijfers bestaan.",
    alias_not_available: "Deze alias is al bezet. Probeer een andere.",
    alias_invalid_chars:
      "Gebruik alleen letters, cijfers, punten, underscores en koppeltekens.",
    domain_empty: "Voer een domeinnaam in.",
    domain_too_long: "Dit domein is te lang. Gebruik een korter domein.",
    domain_reserved:
      "Je kunt astermail.org of aster.cx hier niet gebruiken. Gebruik een ander domein dat je bezit.",
    domain_reserved_new_domain:
      "Je kunt aster.me, astermail.org of aster.cx hier niet gebruiken. Gebruik een ander domein dat je bezit.",
    domain_invalid_format: "Voer een geldig domein in.",
    domain_www_prefix: "Voer je domein in zonder www.",
    domain_invalid_label:
      "Een deel van dit domein is te lang of te kort. Controleer het domein en probeer het opnieuw.",
    domain_invalid_chars:
      "Dit domein bevat tekens die niet zijn toegestaan. Controleer de spelling en probeer het opnieuw.",
    address_empty: "Voer het deel van het adres voor de @ in.",
    address_too_short: "Voer minstens één teken in.",
    address_too_long: "Gebruik maximaal 64 tekens.",
    address_invalid_chars:
      "Gebruik alleen letters, cijfers, punten, underscores en koppeltekens.",
    address_consecutive_dots:
      "Een adres mag geen twee punten achter elkaar bevatten.",
    address_numeric_only: "Een adres kan niet alleen uit cijfers bestaan.",
    max_accounts:
      "Je kunt bij maximaal {{max}} accounts tegelijk aangemeld zijn. Verwijder er een om een ander account toe te voegen.",
    account_already_added:
      "Dit account is al aangemeld op dit apparaat. Schakel ernaar over via het accountmenu.",
    client_upgrade_required:
      "Werk Aster Mail bij naar de nieuwste versie om je account te blijven gebruiken.",
    failed_encrypt_draft:
      "Kan dit concept niet veilig op dit apparaat opslaan. Probeer het opnieuw. Je tekst staat nog in de editor.",
    failed_decrypt_draft:
      "Kan dit concept niet openen op dit apparaat. Meld je af en weer aan en probeer het dan opnieuw.",
    version_conflict:
      "Dit is eerst ergens anders gewijzigd. Vernieuw om de nieuwste versie te zien.",
    file_too_large:
      "Dit bestand is {{size}} MB en dat is meer dan de limiet van {{limit}} MB. Probeer een kleiner bestand.",
    no_emails_in_mbox:
      "Dit MBOX-bestand bevat geen leesbare e-mails. Probeer een andere export.",
    no_emails_in_pst:
      "Dit PST-bestand bevat geen leesbare e-mails. Probeer een andere export.",
    no_data_in_csv:
      "Dit CSV-bestand bevat geen rijen. Probeer een ander bestand.",
    email_skipped_size:
      "E-mail {{number}} is overgeslagen omdat het de limiet van {{limit}} MB overschrijdt. De rest van je import gaat door.",
    failed_parse_email:
      "E-mail {{number}} kon niet worden gelezen: {{error}}. De rest van je import gaat door.",
    failed_parse_pst:
      "Kan een bericht in dit PST-bestand niet lezen: {{error}}. Exporteer in plaats daarvan vanuit Outlook als MBOX.",
    pst_conversion_required:
      "Aster kan PST-bestanden niet rechtstreeks lezen. Exporteer je e-mails vanuit Outlook als MBOX of als afzonderlijke EML-bestanden om ze te importeren.",
    failed_parse_pst_file:
      "Kan dit PST-bestand niet lezen: {{error}}. Exporteer vanuit je e-mailclient als MBOX en probeer het opnieuw.",
    no_valid_emails_csv:
      "Er zijn geen bruikbare e-mails gevonden in dit CSV-bestand. Het bestand heeft kolommen nodig zoals from, to, subject, body en date. Controleer de koppen en probeer het opnieuw.",
    failed_parse_csv:
      "Dit CSV-bestand kon niet worden gelezen: {{error}}. Controleer het bestand en probeer het opnieuw.",
    failed_parse_eml:
      "Dit EML-bestand kon niet worden gelezen: {{error}}. Controleer het bestand en probeer het opnieuw.",
    row_skipped:
      "Rij {{number}} is overgeslagen omdat vereiste velden ontbraken. De rest van je import gaat door.",
    emails_skipped_invalid:
      "We hebben {{count}} e-mails overgeslagen die geen afzender of inhoud hadden. De rest is geïmporteerd.",
    unrecognized_format:
      "Aster kan {{name}} niet lezen. Ondersteunde formaten zijn MBOX, EML, CSV en PST. Sla het bestand op in een van deze formaten en probeer het opnieuw.",
    unknown_error: "Er is iets misgegaan. Probeer het opnieuw.",
    health_check_failed: "Probeer het opnieuw.",
    unexpected_health_check_error:
      "Er is een fout opgetreden bij de diagnose. Probeer het opnieuw.",
    all_emails_rejected:
      "Alle {{count}} e-mails in dit bestand zijn overgeslagen omdat bij elk een afzender of inhoud ontbrak, dus er is niets geïmporteerd. Controleer de bronexport en probeer het opnieuw.",
    post_quantum_unavailable:
      "Aster beveiligt berichten tussen Aster-accounts met post-quantumversleuteling, en {{recipients}} heeft nog geen post-quantumsleutels gepubliceerd. Vraag of diegene Aster opent of de app bijwerkt en probeer het opnieuw. Je concept is opgeslagen.",
    post_quantum_unverified:
      "Aster beveiligt berichten tussen Aster-accounts met post-quantumversleuteling en kon de post-quantumsleutels van {{recipients}} niet bevestigen. Probeer het zo opnieuw of vraag of diegene Aster opent. Je concept is opgeslagen.",
    post_quantum_downgraded:
      "{{recipients}} publiceert post-quantumsleutels, maar Aster heeft er geen gevonden die voor dit bericht te bevestigen is. Dit kan door een serverprobleem komen of door manipulatie van de sleutelopvraging. Probeer het later opnieuw. Je concept is opgeslagen.",
    load_failed: "Kan dit niet laden. Probeer het opnieuw.",
    data_integrity_failed:
      "Deze gegevens zijn niet door de integriteitscontrole gekomen en zijn niet geladen.",
    note_too_large:
      "Deze notitie is te lang. Maak hem korter en probeer het opnieuw.",
    number_out_of_range: "Voer een geheel getal van {{min}} tot {{max}} in.",
    invalid_date: "Voer een geldige datum in.",
  },
  folder_retention: {
    title: "Mappen automatisch opruimen",
    subtitle:
      "Verwijder oude e-mails automatisch uit een map. E-mails met ster of speld blijven altijd bewaard.",
    add: "Automatisch opruimen toevoegen",
    empty_title: "Nog geen mappen met automatisch opruimen",
    empty_description:
      "Kies een map en een bewaartermijn om die automatisch opgeruimd te houden.",
    edit_title: "Map automatisch opruimen",
    folder: "Map",
    select_folder: "Kies een map",
    no_folders:
      "Maak eerst een eigen map om automatisch opruimen te gebruiken.",
    retention_period: "E-mails verwijderen die ouder zijn dan",
    days_suffix: "dagen",
    mode: "Bij het opruimen",
    mode_trash: "Naar prullenbak verplaatsen",
    mode_trash_hint: "Ongeveer 30 dagen terug te halen",
    mode_permanent: "Definitief verwijderen",
    mode_permanent_hint: "Kan niet ongedaan worden gemaakt",
    mode_archive: "Naar archief verplaatsen",
    mode_archive_hint: "Uit je inbox, maar bewaard en terug te halen",
    enabled: "Ingeschakeld",
    preview_some:
      "Bij de volgende ronde worden ongeveer {{count}} e-mails opgeruimd.",
    preview_some_one:
      "Bij de volgende ronde wordt ongeveer {{count}} e-mail opgeruimd.",
    preview_none: "Op dit moment voldoet geen enkele e-mail aan deze regel.",
    keeps_note: "E-mails met ster of speld blijven altijd bewaard.",
    save: "Opslaan",
    cancel: "Annuleren",
    delete: "Verwijderen",
    remove: "Verwijderen",
    permanent_confirm:
      "E-mails in deze map die ouder zijn dan {{days}} dagen definitief verwijderen? Dit kan niet ongedaan worden gemaakt.",
    summary_older_than: "Ouder dan {{days}} dagen",
    summary_trash: "naar prullenbak",
    summary_permanent: "definitief",
    summary_archive: "naar archief",
    card_badge: "Automatisch opruimen",
    disabled_badge: "Uit",
    upgrade_title: "Mappen automatisch opruimen is een betaalde functie",
    upgrade_body:
      "Upgrade naar Star of hoger om mappen automatisch op te ruimen.",
    save_failed: "Kan de opruimregel niet opslaan. Probeer het opnieuw.",
    load_failed: "Kan de opruimregels niet laden. Probeer het opnieuw.",
    deleted_toast: "Opruimregel verwijderd.",
    saved_toast: "Opruimregel opgeslagen.",
  },
  mail_rules: {
    expr_empty_expression: "Voer een expressie in voordat je opslaat.",
    expr_unterminated_string:
      "Bij een waarde ontbreekt het sluitende aanhalingsteken.",
    expr_unexpected_char: 'Het teken "{{value}}" is hier niet toegestaan.',
    expr_unexpected_token:
      '"{{value}}" wordt hier niet verwacht. Controleer de spelling, de aanhalingstekens en de haakjes.',
    expr_expected_rparen: "Er ontbreekt een sluitend haakje.",
    expr_expected_field:
      "Voer hier een veldnaam in, zoals from.address, subject of has_attachment.",
    expr_unknown_field:
      '"{{value}}" is geen bruikbaar veld. Probeer from.address, subject, body, has_attachment, spam_score of date_received.',
    expr_too_many_sources:
      "Deze regel kan maximaal {{value}} bronnen bevatten.",
    expr_expected_operator:
      "Voer hier een operator in, zoals is, contains, ends_with of greater_than.",
    expr_expected_string:
      'Voer een waarde tussen aanhalingstekens in, zoals "example.com".',
    expr_expected_number: "Voer hier een getal in.",
    expr_invalid_number: "Dat getal is niet geldig.",
    expr_expected_is: 'Hier werd het woord "is" verwacht.',
    expr_expected_bool_value: "Voer hier true of false in.",
    expr_expected_bool_value_got:
      'Voer hier true of false in, niet "{{value}}".',
    expr_expected_auth_value: "Voer hier pass, fail, none of missing in.",
    expr_expected_auth_value_got:
      'Voer hier pass, fail, none of missing in, niet "{{value}}".',
    expr_expected_numeric_op:
      "Voer hier een numerieke vergelijking in, zoals >, <, = of equals.",
    expr_expected_date_op: "Voer hier older_than_days of newer_than_days in.",
    expr_expected_date_op_got:
      'Voer hier older_than_days of newer_than_days in, niet "{{value}}".',
    expr_bad_address_op:
      'De operator "{{value}}" werkt niet op adresvelden. Probeer is, contains, starts_with, ends_with, matches_domain of matches_regex.',
    expr_bad_text_op:
      'De operator "{{value}}" werkt niet op tekstvelden. Probeer is, contains, starts_with, ends_with, is_empty of matches_regex.',
    expr_bad_attachment_op:
      'De operator "{{value}}" werkt niet op namen van bijlagen. Probeer contains, ends_with of matches_regex.',
    expr_unhandled_field: "Dit veld kan hier niet worden gebruikt.",
    expr_misplaced_case_flag:
      "case_sensitive kan alleen na een tekstwaarde tussen aanhalingstekens staan.",
    expr_internal_error:
      "Deze expressie kon niet worden gelezen. Controleer de syntaxis en probeer het opnieuw.",
    expr_server_rejected:
      "Dit deel van de expressie kan niet worden opgeslagen. Controleer de syntaxis en probeer het opnieuw.",
    expr_line_col: "(regel {{line}}, kolom {{col}})",
    editor_description: "Geef je regel een naam en vertel wat deze moet doen.",
    editor_server_notice:
      "Regels worden uitgevoerd op de servers van Aster, dus Aster kan de voorwaarden en acties lezen.",
    drag_handle: "Sleepgreep",
    title: "E-mailregels",
    subtitle: "Inkomende e-mail automatisch organiseren.",
    new_rule: "Nieuwe regel",
    at_limit_upgrade:
      "Je hebt de limiet voor e-mailregels van je abonnement bereikt. Upgrade om er meer toe te voegen.",
    rule_limit_reached: "Limiet e-mailregels bereikt",
    rule_limit_body:
      "Je hebt de limiet voor e-mailregels van je abonnement bereikt. Upgrade om er meer toe te voegen.",
    edit_rule: "Regel bewerken",
    create_rule: "Regel aanmaken",
    save_rule: "Regel opslaan",
    cancel: "Annuleren",
    delete: "Verwijderen",
    rule_name_placeholder: "Regelnaam",
    rule_color: "Kleur",
    when_mail_matches: "Wanneer e-mail overeenkomt met",
    match_all: "alle voorwaarden",
    match_any: "elke voorwaarde",
    do_this: "Dit doen",
    add_condition: "Voorwaarde toevoegen",
    apply_to_existing: "Nu toepassen op bestaande e-mail",
    apply_to_existing_started:
      "Deze regel wordt toegepast op je bestaande e-mail. Dit gebeurt op de achtergrond.",
    apply_to_existing_failed:
      "Kan het toepassen van deze regel niet starten. Probeer het opnieuw.",
    apply_to_existing_cancel: "Toepassen stoppen",
    apply_to_existing_cancel_failed:
      "Kan deze uitvoering niet stoppen. Probeer het opnieuw.",
    apply_to_existing_queued: "In wachtrij...",
    apply_to_existing_progress:
      "Toepassen: {{scanned}} gescand, {{applied}} bijgewerkt",
    apply_to_existing_progress_total:
      "Toepassen: {{scanned}} van {{total}} gescand, {{applied}} bijgewerkt",
    apply_to_existing_done:
      "Klaar: {{scanned}} gescand, {{applied}} bijgewerkt",
    apply_to_existing_done_encrypted:
      "Klaar: {{scanned}} gescand, {{applied}} bijgewerkt. Deze regel heeft {{count}} versleutelde berichten overgeslagen omdat alleen jouw apparaat ze kan lezen.",
    apply_to_existing_done_encrypted_one:
      "Klaar: {{scanned}} gescand, {{applied}} bijgewerkt. Deze regel heeft {{count}} versleuteld bericht overgeslagen omdat alleen jouw apparaat het kan lezen.",
    apply_to_existing_done_encrypted_other:
      "Klaar: {{scanned}} gescand, {{applied}} bijgewerkt. Deze regel heeft {{count}} versleutelde berichten overgeslagen omdat alleen jouw apparaat ze kan lezen.",
    apply_to_existing_canceled: "Gestopt: {{applied}} bijgewerkt",
    apply_to_existing_canceled_encrypted:
      "Gestopt: {{applied}} bijgewerkt. Deze regel heeft {{count}} versleutelde berichten overgeslagen omdat alleen jouw apparaat ze kan lezen.",
    apply_to_existing_canceled_encrypted_one:
      "Gestopt: {{applied}} bijgewerkt. Deze regel heeft {{count}} versleuteld bericht overgeslagen omdat alleen jouw apparaat het kan lezen.",
    apply_to_existing_canceled_encrypted_other:
      "Gestopt: {{applied}} bijgewerkt. Deze regel heeft {{count}} versleutelde berichten overgeslagen omdat alleen jouw apparaat ze kan lezen.",
    apply_to_existing_error:
      "Toepassen op bestaande mail is mislukt. Probeer het opnieuw.",
    local_apply_running:
      "Versleutelde berichten controleren op dit apparaat: {{checked}} van {{total}}, {{applied}} bijgewerkt",
    local_apply_done:
      "Versleutelde berichten gecontroleerd op dit apparaat: {{checked}}, {{applied}} bijgewerkt.",
    local_apply_unreadable:
      "Berichten die niet konden worden ontsleuteld: {{unreadable}}.",
    local_apply_stopped:
      "Controle van versleutelde berichten gestopt: {{checked}} gecontroleerd, {{applied}} bijgewerkt.",
    local_apply_failed:
      "Sommige versleutelde berichten konden niet worden bijgewerkt. Probeer het opnieuw.",
    local_apply_unsupported:
      "Deze regel gebruikt voorwaarden die alleen de server kan controleren, dus versleutelde berichten kan hij niet sorteren.",
    empty_title: "Nog geen regels",
    empty_description:
      "Maak je eerste regel aan om inkomende e-mail automatisch te organiseren.",
    empty_cta: "Regel aanmaken",
    applied_count: "Toegepast op {{count}} berichten",
    applied_count_one: "Toegepast op {{count}} bericht",
    field_from: "Van",
    field_to: "Aan/Cc/Bcc",
    field_subject: "Onderwerp",
    field_body: "Inhoud",
    field_has_attachment: "Heeft bijlage",
    op_is: "is",
    op_contains: "bevat",
    op_is_not: "is niet",
    op_starts_with: "begint met",
    op_yes: "ja",
    op_no: "nee",
    action_move_to: "Verplaatsen naar",
    action_apply_label: "Label toepassen",
    action_apply_labels: "Labels toepassen",
    alias_delivery_conflict:
      "Alias {{ alias }} bezorgt in {{ alias_target }}, maar deze regel stuurt berichten naar {{ rule_target }}, en de regel heeft voorrang.",
    alias_label_conflict:
      "Alias {{ alias }} labelt post met {{ alias_target }}, deze regel voegt daarnaast {{ rule_target }} toe.",
    action_mark_as: "Markeren als",
    action_star: "Ster",
    action_skip_inbox: "Inbox overslaan",
    action_delete: "Verwijderen",
    action_forward: "Doorsturen",
    action_auto_reply: "Automatisch antwoorden",
    action_pin: "Vastpinnen",
    action_snooze: "Uitstellen",
    action_categorize: "Categoriseren",
    action_notify: "Melden",
    field_reply_to: "Antwoord aan",
    field_cc: "Cc",
    field_bcc: "Bcc",
    field_any_recipient: "Elke ontvanger",
    field_header: "Koptekst",
    field_list_id: "List-ID",
    field_attachment_name: "Naam bijlage",
    field_is_reply: "Is antwoord",
    field_is_forward: "Is doorgestuurd",
    field_is_auto_submitted: "Automatisch verzonden",
    field_has_calendar_invite: "Heeft agenda-uitnodiging",
    field_has_list_id: "Heeft List-ID",
    field_attachment_size: "Bijlagegrootte",
    field_total_size: "Totale grootte",
    field_recipient_count: "Aantal ontvangers",
    field_spam_score: "Spamscore",
    field_date_received: "Ontvangstdatum",
    field_dkim_result: "DKIM-resultaat",
    field_spf_result: "SPF-resultaat",
    field_dmarc_result: "DMARC-resultaat",
    op_does_not_contain: "bevat niet",
    op_ends_with: "eindigt met",
    op_is_empty: "is leeg",
    op_matches_regex: "komt overeen met regex",
    op_matches_domain: "komt overeen met domein",
    op_does_not_match_domain: "komt niet overeen met domein",
    op_greater_than: "groter dan",
    op_less_than: "kleiner dan",
    op_equals: "gelijk aan",
    op_older_than_days: "ouder dan (dagen)",
    op_newer_than_days: "nieuwer dan (dagen)",
    regex_backreference:
      "Terugverwijzingen zoals \\1 worden niet ondersteund. Herschrijf het patroon zonder deze.",
    regex_lookaround:
      "Lookahead en lookbehind worden niet ondersteund. Herschrijf het patroon zonder deze.",
    regex_invalid:
      "Dit regex-patroon is niet geldig. Controleer de syntaxis en probeer het opnieuw.",
    regex_empty: "Er is een regex-patroon nodig voor het opslaan.",
    regex_too_complex:
      "Dit regex-patroon is te complex om op te slaan. Gebruik minder herhalingen of alternatieven en probeer het opnieuw.",
    regex_invalid_reason: "Dit regex-patroon is ongeldig: {{reason}}",
    regex_too_long:
      "Deze regex is te lang. Maak hem korter en probeer het opnieuw.",
    last_condition_required:
      "Voeg minstens één voorwaarde toe voordat je deze regel opslaat.",
    last_action_required:
      "Voeg minstens één actie toe voordat je deze regel opslaat.",
    read: "Gelezen",
    unread: "Ongelezen",
    none: "Geen",
    no_labels: "Geen labels",
    no_labels_create_hint: "Nog geen labels. Maak er een aan in de zijbalk.",
    delete_rule_title: "Regel verwijderen?",
    delete_rule_body:
      "Inkomende e-mail wordt niet meer gefilterd door deze regel.",
    menu_enable: "Inschakelen",
    menu_disable: "Uitschakelen",
    menu_duplicate: "Dupliceren",
    menu_delete: "Verwijderen",
    menu_run_on_existing: "Uitvoeren op bestaande e-mail",
    and_label: "EN",
    or_label: "OF",
    value_placeholder: "Waarde",
    pick_folder: "Een map kiezen",
    pick_labels: "Labels kiezen",
    load_failed:
      "Kan je regels niet laden. Probeer het opnieuw. Je opgeslagen regels zijn veilig.",
    save_failed:
      "Kan deze regel niet opslaan. Probeer het opnieuw. De eerdere versie is nog actief.",
    reorder_failed:
      "Kan de nieuwe volgorde niet opslaan. Probeer het opnieuw. Je regels worden nog in de vorige volgorde uitgevoerd.",
    rule_delete_failed:
      "Kan deze regel niet verwijderen. Probeer het opnieuw. De regel is nog actief.",
    snooze_needs_future: "Kies een datum en tijd in de toekomst.",
    match_case: "Hoofdlettergevoelig",
    header_name_placeholder: "Naam koptekst",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "dagen",
    auth_pass: "geslaagd",
    auth_fail: "mislukt",
    auth_none: "geen",
    auth_missing: "ontbreekt",
    category_primary: "Primair",
    category_important: "Belangrijk",
    category_promotions: "Aanbiedingen",
    category_social: "Sociaal",
    category_updates: "Meldingen",
    category_forums: "Discussies",
    template_placeholder: "Sjabloon",
    forward_to_placeholder: "alice@example.com",
    snooze_1_hour: "1 uur",
    snooze_1_day: "1 dag",
    snooze_3_days: "3 dagen",
    snooze_1_week: "1 week",
    snooze_custom: "Aangepaste datum",
    notify_on: "aan",
    notify_off: "uit",
    pin_label: "Vastpinnen",
    add_action: "Actie toevoegen",
    more_actions: "Meer acties",
    coming_soon: "Binnenkort beschikbaar",
    untitled_rule_name: "Naamloze regel",
    hint_name_required: "Voer een naam voor deze regel in.",
    hint_conditions_required:
      "Voeg minstens één voorwaarde toe voordat je deze regel opslaat.",
    hint_actions_required:
      "Voeg minstens één actie toe voordat je deze regel opslaat.",
    hint_condition_incomplete:
      "Vul elke voorwaarde in voordat je deze regel opslaat.",
    hint_forward_required:
      "Voer het e-mailadres in waarnaar je wilt doorsturen.",
    hint_snooze_required: "Kies een uitsteldatum.",
    hint_categorize_required: "Kies een categorie.",
    hint_move_to_required: "Kies een map om naartoe te verplaatsen.",
    hint_labels_required: "Kies minstens één label.",
    name_label: "Naam",
    editor_mode_label: "Editormodus",
    apply_existing_on_create: "Ook toepassen op mail die je al hebt",
    create_from_message: "Regel maken van dit bericht",
    search_placeholder: "Regels zoeken",
    no_search_results: "Geen regels komen overeen met je zoekopdracht.",
    status_off: "Uit",
    move_up: "Omhoog",
    move_down: "Omlaag",
    edit_rule_named: "Regel {{name}} bewerken",
    toggle_rule_named: "Regel {{name}} aan- of uitzetten",
    more_actions_named: "Meer acties voor {{name}}",
    limit_notice: "Je abonnement bevat maximaal {{limit}} regels.",
    copy_name: "{{name}} (kopie)",
    rule_duplicated: "Regel gedupliceerd",
    duplicate_failed: "Kan de regel niet dupliceren. Probeer het opnieuw.",
    rule_created: "Regel aangemaakt",
    rule_deleted: "Regel {{name}} verwijderd",
    delete_failed: "Kan de regel niet verwijderen. Probeer het opnieuw.",
    toggle_failed: "Kan de regel niet bijwerken. Probeer het opnieuw.",
    toggle_from_script:
      "Deze regel komt uit een script. Bewerk het script om de regel aan of uit te zetten.",
    summary_when: "Als",
    summary_then: "Dan",
    summary_and: "en",
    summary_or: "of",
    summary_not: "niet {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: nee",
    summary_header_field: "Header {{name}}",
    summary_missing_value: "(geen waarde)",
    summary_older_than_days: "Ouder dan {{formatted}} dagen",
    summary_older_than_days_one: "Ouder dan {{formatted}} dag",
    summary_newer_than_days: "Ontvangen in de afgelopen {{formatted}} dagen",
    summary_newer_than_days_one: "Ontvangen in de afgelopen {{formatted}} dag",
    summary_no_conditions: "Geen voorwaarden",
    summary_no_actions: "Geen acties",
    summary_move_to: "Verplaatsen naar {{folder}}",
    summary_apply_labels: "Labels {{labels}} toevoegen",
    summary_mark_read: "Markeren als gelezen",
    summary_mark_unread: "Markeren als ongelezen",
    summary_forward: "Doorsturen naar {{address}}",
    summary_categorize: "Categoriseren als {{category}}",
    summary_notify_on: "Mij melden",
    summary_notify_off: "Mij niet melden",
    remove_action: "Actie verwijderen",
    field_section_recipient: "Ontvanger / Afzender",
    field_section_content: "Inhoud",
    field_section_attachments: "Bijlagen",
    field_section_properties: "Eigenschappen",
    field_section_authentication: "Authenticatie",
    your_rules: "Je regels ({{count}})",
    pick_an_action: "Een actie kiezen",
    pick_a_field: "Een veld kiezen",
    tab_visual: "Visueel",
    tab_expression: "Expressie",
    expression_placeholder:
      'from.address is "alice@voorbeeld.nl" and subject contains "bon"',
    expression_parse_error:
      "Deze expressie is niet geldig. Controleer de syntaxis en probeer het opnieuw.",
    cannot_render_visual:
      "Deze regel heeft geneste voorwaarden die de visuele editor niet kan tonen. Gebruik de Expressieweergave om de regel te bewerken.",
    templates_button: "Sjablonen",
    templates_title: "Regelsjablonen",
    templates_subtitle:
      "Begin met een kant-en-klare regel en pas die aan voordat je opslaat.",
    templates_search_placeholder: "Sjablonen zoeken",
    templates_empty: "Geen sjablonen gevonden voor je zoekopdracht.",
    templates_use: "Sjabloon gebruiken",
    templates_customize: "Vraagt nog een gegeven van je",
    templates_category_organize: "Ordenen",
    templates_category_cleanup: "Opruimen",
    templates_category_priority: "Prioriteit",
    templates_category_security: "Beveiliging",
    tpl_folder_auto_clean_name: "Mappen automatisch opruimen",
    tpl_folder_auto_clean_desc:
      "Verwijdert e-mails automatisch uit een map zodra ze ouder zijn dan het aantal dagen dat je kiest. E-mails met ster of speld blijven altijd bewaard.",
    tpl_newsletters_name: "Nieuwsbrieven sorteren",
    tpl_newsletters_desc:
      "Als een bericht van een mailinglijst komt (met een List-Id-header), plaats het dan in de categorie Nieuwsbrieven.",
    tpl_social_name: "Sociale meldingen groeperen",
    tpl_social_desc:
      "Als de afzender Facebook, LinkedIn, X/Twitter of Instagram is, verplaats het bericht dan naar de categorie Sociaal.",
    tpl_promotions_name: "Aanbiedingen onderscheppen",
    tpl_promotions_desc:
      "Als het onderwerp sale, korting, coupon of “% korting” bevat, verplaats het bericht dan naar de categorie Aanbiedingen.",
    tpl_calendar_name: "Agenda-uitnodigingen verzamelen",
    tpl_calendar_desc:
      "Als een bericht een agenda-uitnodiging (.ics) bevat, plaats het dan in de categorie Meldingen.",
    tpl_large_attachments_name: "Grote bijlagen markeren",
    tpl_large_attachments_desc:
      "Als een bericht een bijlage groter dan 10 MB heeft, verplaats het dan naar een map die je kiest. Kies de map voordat je opslaat.",
    tpl_no_reply_name: "Automatische mail opruimen",
    tpl_no_reply_desc:
      "Als een bericht automatisch is aangemaakt (met een Auto-Submitted-header, bijvoorbeeld van no-reply-afzenders), plaats het dan in Meldingen.",
    tpl_receipts_name: "Bonnen archiveren",
    tpl_receipts_desc:
      "Als het onderwerp bon, factuur of orderbevestiging bevat, sla dan de inbox over en plaats het bericht in Meldingen.",
    tpl_vip_sender_name: "Belangrijke afzender een ster geven",
    tpl_vip_sender_desc:
      "Als er mail binnenkomt van een afzender die je kiest, geef die dan een ster en stuur een melding. Vul het adres van de afzender in voordat je opslaat.",
    tpl_keyword_star_name: "Ster geven op trefwoord",
    tpl_keyword_star_desc:
      "Als het onderwerp een woord bevat dat je kiest, geef het bericht dan een ster. Vul het trefwoord in voordat je opslaat.",
    tpl_auth_failures_name: "Verdachte mail tegenhouden",
    tpl_auth_failures_desc:
      "Als een bericht zakt voor de SPF-, DKIM- of DMARC-controle (een veelvoorkomend teken van spoofing), houd het dan buiten je inbox en markeer het als gelezen.",
    script_title: "Sieve-script",
    script_subtitle:
      "Filter nieuwe e-mail met een Sieve-script dat je schrijft of importeert.",
    script_card_description:
      "Filtert nieuwe e-mail met je script. Selecteer het om het te bekijken of te bewerken.",
    script_load_failed:
      "Kan je script niet laden. Selecteer het om het opnieuw te proberen.",
    script_rule_name: "Sieve-script {{number}}",
    script_turn_on: "Script inschakelen",
    script_import: "Bestand importeren",
    script_export: "Exporteren",
    script_export_this: "Dit script",
    script_export_rules: "Andere e-mailregels als Sieve",
    script_line: "Regel {{line}}: {{message}}",
    script_effects_title: "Wat dit script doet",
    script_effect_folders: "Verplaatst e-mail naar: {{folders}}",
    script_effect_create: "Maakt deze mappen bij het opslaan: {{folders}}",
    script_effect_trash: "Verplaatst weggegooide e-mail naar de prullenbak",
    script_effect_read: "Markeert e-mail als gelezen",
    script_effect_star: "Geeft e-mail een ster",
    script_no_effect:
      "Dit script laat alle e-mail in je inbox, dus er is niets om op te slaan.",
    script_warning_late_flag:
      "Deze markering komt nadat het bericht is opgeborgen en heeft dus geen effect.",
    script_warning_unreachable: "Dit deel wordt nooit uitgevoerd.",
    script_warning_no_effect: "Dit deel heeft geen effect.",
    script_notes_title: "Over filteren met scripts",
    script_note_aster:
      "Scripts filteren nieuwe e-mail van buiten Aster. Berichten van andere Aster-adressen worden niet gefilterd.",
    script_note_spam:
      "E-mail die als spam is gemarkeerd, blijft in Spam, ook als je script die in een andere map plaatst.",
    script_note_other_rules: "Je andere e-mailregels blijven actief.",
    script_over_limit:
      "Dit script heeft {{needed}} e-mailregels nodig en je abonnement heeft er nog {{available}} over. Maak het script korter of upgrade je abonnement.",
    script_out_of_date:
      "De actieve filters komen niet overeen met dit script. Sla het script op om ze bij te werken.",
    script_unreadable:
      "De tekst van je script kan niet worden weergegeven, maar de filters werken nog. Voer een nieuw script in en sla het op om het te vervangen. Selecteer Verwijderen om het te verwijderen.",
    script_saved: "Script opgeslagen.",
    script_save_failed: "Kan het script niet opslaan. Probeer het opnieuw.",
    script_changed:
      "Dit script is ergens anders gewijzigd. Sla opnieuw op om die versie door de jouwe te vervangen.",
    script_changed_elsewhere:
      "Dit script is ergens anders gewijzigd. Probeer het opnieuw.",
    script_too_many_saves:
      "Je hebt te vaak opgeslagen. Wacht een minuut en probeer het opnieuw.",
    script_folder_failed:
      'Kan de map "{{name}}" niet maken. Probeer het opnieuw.',
    script_deleted: "Script verwijderd.",
    script_delete_failed:
      "Kan het script niet verwijderen. Probeer het opnieuw.",
    script_delete_title: "Script verwijderen?",
    script_delete_message:
      "Nieuwe e-mail wordt niet meer door dit script gefilterd. Je kunt deze actie niet ongedaan maken.",
    script_import_failed:
      "Kan dit bestand niet lezen. Kies een tekstbestand met een Sieve-script.",
    script_replace_title: "Script vervangen?",
    script_replace_message:
      "Het geïmporteerde bestand vervangt de tekst in de editor.",
    script_replace_confirm: "Vervangen",
    script_skipped_title: "Sommige regels kunnen niet worden geëxporteerd",
    script_skipped_message:
      "Deze regels komen niet in het bestand. Alle andere regels wel.",
    script_skipped_all: "Geen van je regels kan als Sieve worden geëxporteerd.",
    script_skipped_off: "{{name}} (uitgeschakeld)",
    script_skipped_unsupported: "{{name}} (geen equivalent in Sieve)",
    script_folder_suggestion: 'Bedoelde je "{{name}}"?',
    script_problem_too_large: "Het script is te groot. De limiet is 32 KB.",
    script_problem_character:
      "Deze regel bevat een teken dat niet is toegestaan.",
    script_problem_unexpected: "De tekst op deze regel is hier niet geldig.",
    script_problem_unclosed_text:
      "Er ontbreekt een sluitend aanhalingsteken of een punt.",
    script_problem_unclosed_comment: "Een opmerking is niet afgesloten.",
    script_problem_semicolon: "Er ontbreekt een puntkomma.",
    script_problem_unclosed_block: "Er ontbreekt een sluitaccolade.",
    script_problem_nesting: "De voorwaarden zijn te diep genest.",
    script_problem_text_length: "De tekst is te lang.",
    script_problem_list_length: "De lijst bevat te veel items.",
    script_problem_number: "Het getal is niet geldig.",
    script_problem_require_first: 'Zet "require" bovenaan het script.',
    script_problem_extension: 'De extensie "{{name}}" wordt niet ondersteund.',
    script_problem_not_required:
      'Voeg hiervoor "{{name}}" toe aan "require" bovenaan het script.',
    script_problem_command: 'De opdracht "{{name}}" wordt niet ondersteund.',
    script_problem_test: 'De test "{{name}}" wordt niet ondersteund.',
    script_problem_option: 'De optie "{{name}}" wordt niet ondersteund.',
    script_problem_arguments: '"{{name}}" is niet correct geschreven.',
    script_problem_comparison:
      'De vergelijking "{{name}}" wordt niet ondersteund.',
    script_problem_header_name: 'De headernaam "{{name}}" is niet geldig.',
    script_problem_address_header:
      'De header "{{name}}" kan niet met "address" worden gebruikt.',
    script_problem_flag: 'De markering "{{name}}" wordt niet ondersteund.',
    script_problem_wildcards: "Het patroon bevat te veel jokertekens.",
    script_problem_folder_missing: 'De map "{{name}}" bestaat niet.',
    script_problem_folder_ambiguous:
      'Meer dan één map komt overeen met "{{name}}". Wijzig de naam van een ervan.',
    script_problem_folder_label:
      '"{{name}}" is een label. Scripts kunnen e-mail alleen naar mappen verplaatsen.',
    script_problem_folder_closed:
      'Scripts kunnen geen e-mail naar "{{name}}" verplaatsen.',
    script_problem_two_folders:
      'Hetzelfde bericht kan op twee plaatsen terechtkomen. Voeg "stop;" toe na de eerste.',
    script_problem_discards_all:
      'Dit script gooit alle e-mail weg. Voeg een voorwaarde toe vóór "discard".',
    script_problem_complex:
      "Het script is te complex. Maak het korter of gebruik minder voorwaarden.",
    script_problem_rule_count:
      "Het script bevat te veel acties. Maak het korter.",
  },
  badges: {
    title: "Badges",
    description: "Persoonlijke accenten die je verzameld hebt.",
    not_earned: "Nog niet verdiend",
    active_badge: "Actieve badge",
    none: "Geen",
    show_on_profile: "Tonen op profiel",
    show_on_profile_description:
      "Je actieve badge weergeven aan andere Aster-gebruikers.",
    show_in_signature: "Tonen in handtekening",
    show_in_signature_description:
      "Je actieve badge opnemen in uitgaande e-mailhandtekeningen.",
    granted_at: "Verdiend {date}",
    empty_state: "Je hebt nog geen badges gevonden.",
    claim_failed: "Kan deze badge niet opslaan. Probeer het opnieuw.",
  },
  secure_view: {
    preview: "Voorbeeld",
    preview_attachment: "Voorbeeld van {{name}}",
    download_attachment: "{{name}} downloaden",
    text_preview_truncated:
      "Dit voorbeeld toont de eerste MB. Download het bestand om alles te zien.",
    media_unsupported:
      "Je browser kan dit bestand niet afspelen. Download het om het te openen.",
    expires_on: "Verloopt op {{date}}",
    powered_by_prefix: "Veilig verzonden via",
    title: "Beveiligd bericht",
    from: "Van",
    expires: "Verloopt",
    expired: "Dit beveiligde bericht is verlopen en niet langer beschikbaar.",
    password_prompt:
      "Dit bericht is beveiligd. Voer het wachtwoord in om het te bekijken.",
    password_label: "Wachtwoord",
    view_button: "Bericht bekijken",
    unlocking: "Ontgrendelen...",
    wrong_password: "Onjuist wachtwoord. Probeer het opnieuw.",
    locked: "Te veel pogingen. Probeer het later opnieuw.",
    decrypt_failed: "Kan dit bericht niet ontsleutelen.",
    loading: "Laden...",
    not_found: "Dit beveiligde bericht kon niet worden gevonden.",
    attachments: "Bijlagen",
    download: "Downloaden",
    deleted: "Dit beveiligde bericht is verwijderd en niet langer beschikbaar.",
    reply_label: "Antwoord versturen",
    reply_placeholder: "Schrijf je antwoord...",
    reply_button: "Antwoord versturen",
    reply_sending: "Versturen...",
    reply_sent: "Je antwoord is verzonden.",
    reply_failed: "Kan je antwoord niet verzenden. Probeer het opnieuw.",
    reply_not_encrypted_notice:
      "Dit antwoord is niet end-to-end versleuteld. Vermeld geen wachtwoorden of andere privégegevens.",
    reply_limit_reached: "Dit bericht heeft de antwoordlimiet bereikt.",
    delete_button: "Bericht verwijderen",
    delete_confirm_prompt:
      "Dit bericht verwijderen? Dit kan niet ongedaan worden gemaakt.",
    delete_confirm_yes: "Verwijderen",
    delete_confirm_no: "Annuleren",
    delete_failed: "Kan dit bericht niet verwijderen. Probeer het opnieuw.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Gedeelde mailboxen",
    create: "Aanmaken",
    created: "Gedeelde mailbox aangemaakt",
    create_failed:
      "Kan de gedeelde mailbox niet aanmaken. Probeer het opnieuw.",
    create_hint:
      "{{count}}/{{max}} gedeelde mailboxen. Iedereen met toegang leest en verstuurt vanaf hetzelfde adres.",
    limit_reached:
      "Je abonnement staat maximaal {{max}} gedeelde mailboxen toe.",
    address_placeholder: "familie",
    empty_title: "Nog geen gedeelde mailboxen",
    empty_desc:
      "Maak een adres zoals familie@{{domain}} dat je hele gezin kan lezen en gebruiken om te verzenden, zonder extra wachtwoord.",
    frozen: "Bevroren",
    rotation_needed: "Toegang bijwerken",
    rotation_explainer:
      "Iemand heeft de toegang tot deze mailbox verloren. Vernieuw de sleutels zodat verwijderde leden nieuwe mail niet meer kunnen openen.",
    rotate: "Sleutels vernieuwen",
    rotated: "Mailboxsleutels vernieuwd",
    rotate_conflict:
      "De ledenlijst is gewijzigd terwijl je de sleutels vernieuwde. Aster heeft de lijst bijgewerkt. Probeer de sleutels opnieuw te vernieuwen.",
    grant_revoked_open_mailbox:
      "Toegang verwijderd. Open de mailbox om het vernieuwen van de sleutels te voltooien.",
    rotated_open_mailbox:
      "Mailboxwachtwoord vernieuwd. Open de mailbox om het vernieuwen van de sleutels te voltooien.",
    revoke_rotation_pending:
      "Toegang verwijderd, maar de sleutels konden niet worden vernieuwd. Tik op Sleutels vernieuwen om dit af te ronden. Tot die tijd behoudt het lid toegang.",
    created_grant_pending:
      "Mailbox aangemaakt, maar Aster kon je toegang niet instellen. Open de mailboxregel en geef jezelf toegang om de mailbox te gebruiken.",
    load_failed_retry:
      "Kan gedeelde mailboxen niet laden. Tik om opnieuw te proberen.",
    open: "Openen",
    grant_added: "Toegang verleend",
    grant_revoked: "Toegang ingetrokken",
    has_access: "Heeft toegang",
    give_access: "Toegang geven",
    always_has_access: "Eigenaar",
    members_heading: "Wie deze mailbox kan gebruiken",
    storage_line: "{{used}} van {{total}} gebruikt",
    deleted: "Gedeelde mailbox verwijderd",
    delete_confirm_button: "Mailbox verwijderen",
    delete_confirm_message:
      "{{address}} verwijderen? Het adres ontvangt geen mail meer en kan niet opnieuw worden geregistreerd.",
    delete_confirm_title: "Gedeelde mailbox verwijderen",
    access_unavailable: "Deze gedeelde mailbox is niet meer beschikbaar",
    member_key_untrusted:
      "De versleutelingssleutel van een lid is gewijzigd of kon niet worden gecontroleerd, dus de toegang is niet bijgewerkt. Bevestig de nieuwe sleutel op een andere manier met dit lid, kies Nieuwe sleutel vertrouwen in een gesprek met dit lid en probeer het daarna opnieuw.",
    member_key_unconfirmed:
      "Dit apparaat heeft de versleutelingssleutel van een lid niet bevestigd, dus de toegang is niet bijgewerkt. Als je wilt doorgaan, probeer je het opnieuw, vergelijk je de vingerafdruk op een andere manier met deze persoon en kies je daarna Sleutel vertrouwen.",
    granter_key_unconfirmed:
      "Deze gedeelde mailbox is niet geopend, omdat de versleutelingssleutel van het lid dat de mailbox heeft gedeeld is gewijzigd voordat deze kon worden gecontroleerd. Probeer het opnieuw en vergelijk de nieuwe vingerafdruk op een andere manier met die persoon voordat je accepteert.",
    granter_prompt_title: "Gedeelde mailbox accepteren?",
    granter_prompt_message:
      "{{granter}} heeft {{mailbox}} met je gedeeld. Accepteer alleen als je deze mailbox van deze persoon verwacht.",
    granter_prompt_fingerprint:
      "Vingerafdruk van de versleutelingssleutel van {{granter}}",
    granter_prompt_scope:
      "Vergelijk deze vingerafdruk voordat je accepteert op een andere manier met de persoon, bijvoorbeeld persoonlijk of telefonisch. Als je accepteert, kan deze sleutel op dit apparaat mailboxen openen die deze persoon met je deelt. Het verandert niet hoe je e-mail aan deze persoon wordt versleuteld.",
    granter_prompt_accept: "Accepteren",
    granter_prompt_decline: "Weigeren",
    granter_declined:
      "De gedeelde mailbox blijft gesloten. Je kunt hem later openen via Instellingen.",
    shared_by: "Gedeeld door {{email}}",
    awaiting_confirmation: "Controle nodig",
    granter_changed_title: "Versleutelingssleutel gewijzigd",
    granter_changed_message:
      "De versleutelingssleutel van {{granter}}, die {{mailbox}} met je heeft gedeeld, is gewijzigd sinds je deze hebt geaccepteerd. Dit gebeurt wanneer het account opnieuw wordt ingesteld, maar het kan ook betekenen dat iemand anders deze mailbox probeert te openen. Accepteer de nieuwe sleutel pas nadat je deze op een andere manier met die persoon hebt bevestigd.",
    granter_previous_fingerprint: "Vorige vingerafdruk",
    granter_new_fingerprint: "Nieuwe vingerafdruk",
    granter_changed_accept: "Nieuwe sleutel accepteren",
    granter_address_warning:
      "Dit adres bevat verborgen of ongebruikelijke tekens. Ze worden hier niet getoond, dus controleer het adres zorgvuldig voordat je accepteert.",
    granter_access_unverified:
      "Deze gedeelde mailbox kon op dit apparaat niet worden geverifieerd en blijft daarom gesloten. Probeer het later opnieuw of vraag het lid dat hem heeft gedeeld om hem opnieuw te delen.",
    access_unverified_tag: "Niet geverifieerd",
    unknown_member_access:
      "Iemand die geen actief lid van je gezinsabonnement is, heeft toegang tot deze mailbox, dus de sleutels zijn niet vernieuwd. Neem contact op met Aster-support.",
    renew_confirm_message:
      "Jij en de personen in deze lijst krijgen de nieuwe sleutels voor {{address}}. Als je iemand wilt uitsluiten, annuleer je en verwijder je eerst de toegang van die persoon.",
  },
  found_us: {
    banner_message:
      "Hoe heb je voor het eerst van Aster Mail gehoord? Het is één vraag en die is optioneel.",
    banner_answer: "Beantwoorden",
    banner_dismiss: "Sluiten",
    remind_later: "Volgende week herinneren",
    dont_ask: "Niet meer vragen",
    modal_title: "Hoe heb je voor het eerst van Aster Mail gehoord?",
    modal_subtitle:
      "Kies wat het best past. Weten wat je hierheen bracht, helpt een klein team meer mensen te bereiken die om privacy geven.",
    source_reddit: "Reddit",
    source_youtube: "Een YouTube-video of -maker",
    source_friend: "Een vriend, familielid of collega",
    source_invite_link: "Een uitnodigingslink die iemand je stuurde",
    source_search_engine: "Zoeken op het web",
    source_comparison_site: "Een site die e-maildiensten vergelijkt",
    source_privacy_directory: "Een privacygids of -overzicht",
    source_article: "Een artikel, blog of nieuwsbrief",
    source_app_store: "Google Play, de App Store of F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X of een andere sociale app",
    source_short_video: "Een korte video op TikTok of Instagram",
    source_forum: "Een forum, Discord-server of groepschat",
    source_ai_assistant: "Een AI-assistent of chatbot",
    source_other: "Ergens anders",
    other_label: "Waar heb je van Aster Mail gehoord?",
    other_placeholder: "Bijvoorbeeld een podcast",
    char_count: "{{used}} van {{max}}",
    pick_one_error:
      "Kies een optie om je antwoord te versturen, of selecteer Overslaan.",
    other_required_error:
      "Vertel ons waar je ervan hoorde, of kies een andere optie.",
    privacy_note:
      "Je antwoord wordt los opgeslagen, zonder koppeling aan je account of adres, zodat het niet naar jou te herleiden is.",
    skip: "Overslaan",
    send: "Versturen",
    thanks: "Bedankt dat je het ons vertelt.",
    send_failed: "Je antwoord is niet verstuurd. Probeer het zo opnieuw.",
  },
  review_prompt: {
    banner_message:
      "Je kunt Aster Mail beoordelen op Trustpilot. Beoordelingen zijn openbaar en je ziet dit bericht maar één keer.",
    banner_open: "Trustpilot openen",
    banner_dismiss: "Nee, bedankt",
    opens_in_new_tab: "Opent Trustpilot in een nieuw tabblad",
  },
  survey: {
    banner_message:
      "Vul een eenmalige enquête in om Aster te helpen verbeteren. Het duurt ongeveer een minuut, en je antwoorden blijven privé en worden nooit gedeeld.",
    banner_take: "Enquête invullen",
    banner_dismiss: "Sluiten",
    remind_tomorrow: "Herinner me morgen",
    dismiss_forever: "Niet meer vragen",
    modal_title: "Aster Mail enquête",
    modal_subtitle:
      "Eenmalig, ongeveer een minuut. Open vragen zijn optioneel.",
    q_source: "Waar hoorde je voor het eerst over Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube of een contentmaker",
    source_tiktok_instagram: "TikTok of Instagram",
    source_friend: "Een vriend of mond-tot-mond",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Een privacy-overzicht (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Zoekmachine",
    q_signup_reason: "Waar was je vooral naar op zoek toen je je aanmeldde?",
    signup_e2ee: "End-to-end-versleuteling",
    signup_leave_big_tech: "Weg van Big Tech",
    signup_open_source: "Opensource",
    signup_specific_feature: "Een specifieke functie",
    signup_price: "Prijs",
    signup_curiosity: "Nieuwsgierigheid",
    q_stood_out:
      "Wat viel het meest op aan Aster ten opzichte van andere opties?",
    stood_openpgp: "Standaard OpenPGP, sleutels werken overal",
    stood_post_quantum: "Post-kwantumversleuteling",
    stood_open_source: "Opensource (AGPL)",
    stood_germany: "Gehost in Duitsland",
    stood_price: "Prijs",
    stood_ui: "De interface / personalisatie",
    q_upgrade_blocker:
      "Wat weerhoudt je ervan om over te stappen op een betaald abonnement?",
    q_upgrade_trigger:
      "Wat heeft je uiteindelijk overgehaald tot een betaald abonnement?",
    trigger_storage: "Opslag was vol",
    trigger_feature: "Ik wilde een specifieke functie",
    trigger_support_mission: "De missie / het project steunen",
    trigger_switched_fully: "Volledig overgestapt van een andere aanbieder",
    q_plan_reason: "Waarom koos je voor het {{plan}}-abonnement?",
    q_cancel_reason: "Wat zou je doen besluiten je abonnement op te zeggen?",
    q_hesitation:
      "Wat was je grootste twijfel voordat je een abonnement kocht?",
    hesitation_price: "De prijs",
    hesitation_trust: "Ik wist niet zeker of ik het kon vertrouwen",
    hesitation_missing_feature: "Een ontbrekende functie",
    hesitation_longevity: "Ik vroeg me af of Aster zou blijven bestaan",
    hesitation_none: "Geen echte twijfel",
    option_other: "Anders",
    other_placeholder: "Vertel ons meer",
    open_placeholder: "Je antwoord",
    optional_label: "optioneel",
    required_error: "Beantwoord deze vraag.",
    submit: "Versturen",
    submit_failed: "Kan de enquête niet versturen. Probeer het opnieuw.",
    submitted_thanks:
      "Bedankt. Je feedback helpt Aster Mail te verbeteren, en we lezen elk antwoord.",
  },
  calendar: {
    change_not_saved: "Deze wijziging is niet opgeslagen.",
    panel_open_calendar: "Agenda openen",
    panel_load_failed: "Kan je agenda niet laden.",
    panel_try_again: "Opnieuw proberen",
    panel_signed_out: "Log in om je agenda te zien.",
    panel_keys_loading: "Je agenda verschijnt zodra je account is ontgrendeld.",
    panel_locked: "Ontgrendel Aster Mail om je agenda te zien.",
    panel_no_calendars:
      "Je hebt nog geen agenda's. Open Aster Calendar om er een te maken.",
    panel_no_calendars_title: "Nog geen agenda's",
    panel_no_calendars_hint:
      "Maak een agenda in Aster Calendar om je planning hier te zien.",
    panel_unavailable: "Aster Calendar is op dit moment niet beschikbaar.",
    panel_refresh_failed:
      "Kan je agenda niet vernieuwen. Je ziet opgeslagen afspraken.",
    panel_up_next: "Hierna",
    panel_up_next_now: "Nu",
    panel_up_next_in_minutes: "Over {count} min",
    panel_up_next_empty: "Geen afspraken in de komende 7 dagen",
    panel_no_events: "Geen afspraken",
    panel_previous_month: "Vorige maand",
    panel_next_month: "Volgende maand",
    panel_open_event: "Openen in Agenda",
    panel_previous_day: "Vorige dag",
    panel_next_day: "Volgende dag",
    panel_show_month: "Maand tonen",
    panel_hide_month: "Maand verbergen",
    panel_empty_day:
      "Niets gepland. Klik op een tijd om een afspraak toe te voegen.",
    panel_upcoming: "Binnenkort",
    birthday_title: "Verjaardag van {{name}}",
    panel_save_failed:
      "De afspraak kan niet worden bewaard. Probeer het opnieuw.",
    panel_show_less: "Minder tonen",
    panel_timeline_hint:
      "Dagtijdlijn. Klik op een tijd of sleep erover om een afspraak toe te voegen.",
    invite_yes: "Ja",
    invite_maybe: "Misschien",
    invite_no: "Nee",
    invite_status_going: "Je gaat",
    invite_status_maybe: "Je gaat misschien",
    invite_status_declined: "Je gaat niet",
    invite_change_response: "Wijzigen",
    invite_added_toast: "Toegevoegd aan je agenda",
    invite_declined_toast: "Je hebt deze uitnodiging geweigerd",
    invite_save_failed: "Kan niet opslaan in je agenda",
    invite_saved_locally: "Opgeslagen in je versleutelde agenda",
    calendar: "Agenda",
    month: "Maand",
    week: "Week",
    day: "Dag",
    agenda: "Overzicht",
    today: "Vandaag",
    previous_period: "Vorige",
    next_period: "Volgende",
    search_events: "Afspraken zoeken",
    only_you_can_read_calendar:
      "Alleen jij kunt je agenda lezen. Afspraken worden op je apparaat versleuteld voordat ze het verlaten.",
    all_day: "Hele dag",
    more_events: "+{{count}} meer",
    no_upcoming_events: "Geen afspraken",
    no_upcoming_events_hint: "Afspraken die je maakt, verschijnen hier.",
    new_event: "Nieuwe afspraak",
    edit_event: "Afspraak bewerken",
    delete_event: "Afspraak verwijderen",
    delete_event_confirmation:
      "“{{title}}” verwijderen? Dit kan niet ongedaan worden gemaakt.",
    event_title: "Titel",
    event_title_placeholder: "Voeg een titel toe",
    starts: "Begint",
    ends: "Eindigt",
    location: "Locatie",
    location_placeholder: "Voeg een locatie toe",
    description: "Beschrijving",
    description_placeholder: "Voeg notities toe",
    reminder: "Herinnering",
    reminder_none: "Geen herinnering",
    reminder_at_start: "Op de begintijd",
    reminder_minutes_before: "{{count}} minuten vooraf",
    title_required: "Voeg een titel toe voor deze afspraak",
    invalid_dates: "Voer een geldige begin- en eindtijd in",
    end_before_start: "De eindtijd ligt vóór de begintijd",
    weekday_sun: "zo",
    weekday_mon: "ma",
    weekday_tue: "di",
    weekday_wed: "wo",
    weekday_thu: "do",
    weekday_fri: "vr",
    weekday_sat: "za",
    calendar_navigation: "Agendanavigatie",
    aster_calendar: "Aster Agenda",
    back_to_mail: "Terug naar Mail",
    my_calendars: "Mijn agenda’s",
    attendee_accepted: "Aanwezig",
    attendee_declined: "Afgewezen",
    attendee_pending: "Wacht op antwoord",
    attendee_tentative: "Misschien",
    invite_body_canceled: "{{organizer}} heeft {{title}} geannuleerd.",
    invite_body_footer:
      "Om vanuit een andere agenda-app te reageren, open je het bijgevoegde bestand invite.ics.",
    invite_body_intro: "{{organizer}} nodigt je uit voor {{title}}.",
    invite_body_organizer: "Organisator: {{organizer}}",
    invite_body_reply:
      "{{name}} heeft op {{title}} geantwoord met {{response}}.",
    invite_body_updated: "{{organizer}} heeft {{title}} bijgewerkt.",
    invite_body_when: "Wanneer: {{when}}",
    invite_body_where: "Waar: {{where}}",
    invite_canceled_subject: "Geannuleerd: {{title}} @ {{range}}",
    invite_card_add: "Toevoegen aan agenda",
    invite_card_cancel: "Geannuleerde afspraak",
    invite_card_canceled_chip: "Geannuleerd",
    invite_card_mark_canceled: "Markeren als geannuleerd",
    invite_card_guests: "Gasten",
    invite_card_in_calendar: "In je agenda",
    invite_card_loading: "Uitnodiging lezen...",
    invite_card_organizer_label: "Organisator: {{name}}",
    invite_card_organizer_self: "Jij organiseert deze afspraak.",
    invite_card_remove_canceled: "Geannuleerde afspraak verwijderen",
    invite_card_removed_toast: "Afspraak uit je agenda verwijderd.",
    invite_card_reply: "Antwoord op je uitnodiging",
    invite_card_reply_no_event: "Deze afspraak staat niet in je agenda.",
    invite_card_reply_recorded: "Dit antwoord staat nu bij je afspraak.",
    invite_card_reply_unchanged:
      "Dit antwoord heeft je afspraak niet gewijzigd.",
    invite_card_reply_unmatched:
      "Dit antwoord komt niet van een gast van deze afspraak, dus je afspraak is niet gewijzigd.",
    invite_card_request: "Uitnodiging",
    invite_card_unverified_sender:
      "Aster kan niet bevestigen dat deze uitnodiging van {{email}} komt. Controleer of je de afzender vertrouwt voordat je de uitnodiging aan je agenda toevoegt of de links opent.",
    invite_card_update: "Bijgewerkte uitnodiging",
    invite_card_update_unmatched:
      "Dit bericht komt niet van de organisator van deze afspraak, dus je afspraak is niet gewijzigd.",
    invite_card_you: "Jij",
    invite_card_reply_sent: "Je antwoord is naar de organisator verstuurd.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Uitnodiging: {{title}} @ {{range}}",
    invite_updated_subject: "Bijgewerkte uitnodiging: {{title}} @ {{range}}",
    invite_your_response: "Je antwoord",
    untitled_event: "(Geen titel)",
    invite_card_join: "Deelnemen aan vergadering",
    invite_card_calendar_failed:
      "Je antwoord is verzonden, maar Aster kon deze afspraak niet aan je agenda toevoegen.",
    invite_card_reply_send_failed:
      "Je antwoord is niet verzonden. Probeer het opnieuw.",
    invite_card_reply_address_unavailable:
      "Aster heeft je antwoord niet verzonden, omdat het adres dat deze uitnodiging ontving geen e-mail kan versturen. Zet dat adres weer aan om te antwoorden.",
    invite_card_organizer_mismatch:
      "{{sender}} heeft deze uitnodiging verstuurd, maar {{organizer}} staat vermeld als organisator. Als je dat niet verwacht, vraag het dan na bij de organisator voordat je reageert.",
    invite_card_reply_confirm:
      "Je antwoord gaat naar {{organizer}}, niet naar de afzender, {{sender}}. Verstuur het alleen als je deze organisator vertrouwt.",
    invite_card_reply_from: "Je antwoordt vanaf {{address}}.",
    invite_card_reply_from_confirm:
      "Aster kan niet vaststellen welk van je adressen deze uitnodiging heeft ontvangen. {{organizer}} ziet dat je reactie van {{address}} komt.",
    invite_card_reply_confirm_send: "Antwoord versturen",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Accountherstel",
    actions: "Acties",
    active_sessions: "Actieve sessies",
    add_ons: "Add-ons",
    advanced: "Geavanceerd",
    allowlist: "Toegestane lijst",
    animations: "Animaties",
    app_lock: "App-vergrendeling",
    auto_archive: "Automatisch archiveren",
    auto_forward: "Automatisch doorsturen",
    auto_label: "Automatisch labelen",
    auto_clean: "Automatisch opruimen",
    auto_logout: "Automatisch afmelden",
    auto_update: "Automatisch bijwerken",
    badge: "Badge",
    badge_count: "Badgeteller",
    block: "Blokkeren",
    bug_report: "Foutmelding",
    build_info: "Versiegegevens",
    changelog: "Wat is er nieuw",
    checkup: "Controle",
    children: "Kinderen",
    code: "Code",
    composing_and_replies: "Opstellen en beantwoorden",
    configuration: "Configuratie",
    confirmations: "Bevestigingen",
    connect_apple_mail: "Apple Mail verbinden",
    contact_support: "Contact met support",
    content_protection: "Inhoudsbescherming",
    control: "Bediening",
    create: "Maken",
    create_ghost_alias: "Ghost-alias maken",
    credits: "Tegoed",
    crypto: "Crypto",
    custom: "Aangepast",
    custom_domain: "Eigen domein",
    dns_records: "DNS-records",
    danger_zone: "Risicozone",
    dark_mode: "Donkere modus",
    desktop: "Desktop",
    device: "Apparaat",
    directories: "Mappen",
    display: "Weergave",
    domains: "Domeinen",
    download: "Downloaden",
    duration: "Duur",
    duress_pin: "Noodpincode",
    edit: "Bewerken",
    email: "E-mail",
    email_forwarding: "E-mail doorsturen",
    email_summary: "Samenvatting per e-mail",
    events: "Gebeurtenissen",
    export: "Exporteren",
    external_accounts: "Externe accounts",
    features: "Functies",
    format: "Opmaak",
    forward: "Doorsturen",
    generate: "Genereren",
    ghost_aliases: "Ghost-aliassen",
    gmail: "Gmail",
    hardware_keys: "Beveiligingssleutels",
    imap: "IMAP",
    invite: "Uitnodigen",
    invoices: "Facturen",
    key_rotation: "Sleutelrotatie",
    keyboard: "Toetsenbord",
    keyboard_shortcuts: "Sneltoetsen",
    keys: "Sleutels",
    language: "Taal",
    language_and_format: "Taal en notatie",
    layout: "Indeling",
    links: "Links",
    logs: "Logboeken",
    manage: "Beheren",
    members: "Leden",
    motion_and_layout: "Beweging en indeling",
    navigation_panel: "Navigatiepaneel",
    notification_sound: "Meldingsgeluid",
    outlook: "Outlook",
    passkeys: "Passkeys",
    password: "Wachtwoord",
    password_protected_folders: "Met een wachtwoord beveiligde mappen",
    payment: "Betaling",
    payment_method: "Betaalmethode",
    performance: "Prestaties",
    plan: "Abonnement",
    position: "Positie",
    profile: "Profiel",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Stille uren",
    reading: "Lezen",
    reading_and_conversations: "Lezen en gesprekken",
    reading_pane: "Leesvenster",
    recovery: "Herstel",
    referral_code: "Verwijzingscode",
    rename_hardware_key: "Beveiligingssleutel hernoemen",
    revoke_smtp_token: "SMTP-token intrekken",
    revoke_device: "Apparaat intrekken",
    smtp_settings: "SMTP-instellingen",
    security: "Beveiliging",
    sending: "Verzenden",
    session: "Sessie",
    sessions: "Sessies",
    settings: "Instellingen",
    setup: "Instellen",
    sound: "Geluid",
    spam: "Spam",
    stats: "Statistieken",
    storage: "Opslag",
    storage_add_on: "Opslag-add-on",
    subscriptions: "Abonnementen",
    support: "Support",
    swipe: "Vegen",
    test: "Test",
    text: "Tekst",
    theme: "Thema",
    threading: "Gesprekken",
    tokens: "Tokens",
    tracking_protection: "Bescherming tegen tracking",
    translation: "Vertaling",
    undo_send: "Verzenden ongedaan maken",
    vacation_reply: "Vakantiebericht",
    vanguard: "Vanguard",
    vision: "Zicht",
  },
  guard: {
    step_up_title: "Bevestig dat jij het bent",
    step_up_description:
      "Voer je wachtwoord in om de instellingen van Guard te wijzigen.",
    step_up_confirm: "Doorgaan",
    step_up_use_passkey: "Een passkey gebruiken",
    sign_in_waiting_title: "Keur deze aanmelding goed",
    sign_in_waiting_description:
      "Open Aster Mail op een apparaat waarop je al bent aangemeld en keur dit verzoek goed.",
    sign_in_number_label: "Jouw nummer",
    sign_in_match_number:
      "Voer dit nummer in wanneer je andere apparaat erom vraagt om goed te keuren.",
    sign_in_starting: "Verzoek starten…",
    sign_in_completing:
      "Je aanmelding is goedgekeurd en Aster meldt je nu aan…",
    sign_in_paused:
      "Er waren te veel pogingen, dus het verzoek is gepauzeerd. Het gaat zo verder.",
    sign_in_denied: "Deze aanmelding is geweigerd op je andere apparaat.",
    sign_in_expired:
      "Meld je opnieuw aan om een nieuw verzoek naar je apparaten te sturen.",
    sign_in_error:
      "Aster kon dit verzoek niet afronden. Meld je opnieuw aan om het nog eens te proberen.",
    sign_in_denied_title: "Aanmelding geweigerd",
    sign_in_expired_title: "Verzoek verlopen",
    sign_in_error_title: "Aanmelden is niet voltooid",
    sign_in_use_code: "Een Guard-code gebruiken",
    sign_in_code_label: "Guard-code",
    sign_in_code_hint:
      "Open op je andere apparaat Instellingen > Guard om een code van 5 tekens te zien.",
    sign_in_code_submit: "Doorgaan",
    sign_in_code_wrong:
      "Die code werkte niet. Controleer je andere apparaat en probeer het opnieuw.",
    sign_in_use_rescue: "Je herstelcode gebruiken",
    sign_in_rescue_label: "Herstelcode",
    sign_in_rescue_hint:
      "Voer je volledige herstelcode in, met alle vijf groepen samen. Je account opent na een wachttijd van 72 uur, en je apparaten kunnen dat stoppen.",
    sign_in_rescue_submit: "Herstel starten",
    sign_in_rescue_invalid:
      "Die herstelcode werkte niet. Controleer de code en probeer het opnieuw.",
    sign_in_rescue_incomplete:
      "Dat is maar een deel van je herstelcode. Het is één code van 25 tekens, dus voer alle vijf groepen samen in.",
    sign_in_rescue_not_allowed:
      "Vanuit deze aanmelding kan geen herstel starten. Ga terug, meld je aan met je wachtwoord en probeer het opnieuw.",
    sign_in_rescue_paused:
      "Te veel pogingen. Wacht 15 minuten en voer je herstelcode daarna opnieuw in.",
    sign_in_rescue_in_progress:
      "Voor dit account loopt al een herstel. In je e-mail zie je wanneer het klaar is.",
    sign_in_rescue_failed:
      "Het herstel kon niet starten. Controleer je verbinding en probeer het opnieuw.",
    sign_in_rescue_only:
      "Geen van je apparaten kan deze aanmelding goedkeuren. Voer je herstelcode in om weer toegang te krijgen.",
    sign_in_code_or_rescue:
      "Geen van je apparaten kan deze aanmelding goedkeuren. Voer een code uit Aster Guard op een van je apparaten in of gebruik je herstelcode.",
    sign_in_no_approver_title: "Bevestig dat jij het bent",
    setup_on_phone:
      "Als je Aster Guard wilt inschakelen, open je de Aster Mail-app op je telefoon en ga je naar Instellingen > Aster Guard. Je telefoon keurt daarna nieuwe aanmeldingen goed.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Als je Aster Guard wilt inschakelen, open je de Aster Mail-app op je telefoon en ga je naar Instellingen > Aster Guard. Hier kun je het niet inschakelen.",
    error_phone_device_required:
      "Als je deze instelling wilt inschakelen, voeg je eerst je telefoon toe aan Aster Guard in de Aster Mail-app.",
    error_no_approver:
      "Geen van je Aster Guard-apparaten kan dit goedkeuren. Log uit, meld je opnieuw aan en gebruik je herstelcode.",
    sign_in_no_method:
      "Geen enkel apparaat kan deze aanmelding goedkeuren en je account heeft geen herstelcode. Reset je wachtwoord met je herstelsleutel om weer toegang te krijgen.",
    sign_in_on_hold:
      "Inloggen is gepauzeerd voor dit account omdat meerdere verzoeken onbeantwoord bleven. Probeer het over ongeveer een uur opnieuw.",
    sign_in_rescue_started:
      "Herstel gestart. Je kunt je aanmelden na {{date}}. Tot die tijd kan elk aangemeld apparaat het stoppen.",
    sign_in_back: "Terug naar aanmelden",
    link_device_needs_approver:
      "Guard staat aan voor dit account, dus een apparaat met Guard moet nieuwe apparaten goedkeuren. Open Aster op een apparaat dat je met Guard hebt ingesteld en probeer het opnieuw.",
    link_device_keys_changed:
      "De apparaatsleutels zijn tijdens het koppelen gewijzigd. Begin opnieuw met een nieuwe code.",
    link_device_replace_old:
      "Dit apparaat is al met oudere sleutels aan je account gekoppeld. Trek eerst de oude koppeling in om het opnieuw te koppelen.",
    link_device_replace_button: "Oude koppeling intrekken en doorgaan",
    link_device_replace_failed:
      "De oude koppeling kan niet worden ingetrokken. Trek deze in via Instellingen > Privacy en beveiliging > Vertrouwde apparaten en probeer het opnieuw.",
    link_device_replace_held:
      "Aster Guard houdt het verwijderen van de oude koppeling tegen om je account te beschermen. Koppel dit apparaat opnieuw zodra de wachttijd voorbij is.",
    link_device_not_allowed:
      "Dit apparaat is al met oudere sleutels aan je account gekoppeld. Trek het in via Instellingen > Privacy en beveiliging > Vertrouwde apparaten en koppel het daarna opnieuw.",
    mail_app_activates_at:
      "Je account heeft dit apparaat goedgekeurd. Het wordt op {{date}} actief en meldt zich dan aan. Houd Aster open.",
    mail_app_activation_title: "Wachten tot dit apparaat actief wordt",
    approve_title: "Meld jij je aan?",
    approve_description:
      "Een nieuw apparaat probeert zich aan te melden bij je account. Keur het alleen goed als jij deze aanmelding hebt gestart.",
    approve_device_label: "Apparaat",
    approve_location_label: "Locatie",
    approve_time_label: "Tijd",
    approve_device: "{{browser}} op {{os}}",
    approve_unknown_device: "Onbekend apparaat",
    approve_device_named: "Naam: ‘{{name}}’",
    approve_number_label: "Voer het nummer in dat op het nieuwe apparaat staat",
    approve_confirm: "Goedkeuren",
    approve_deny: "Weigeren",
    approve_wrong_number:
      "Dat nummer klopt niet. Controleer het nieuwe apparaat en probeer het opnieuw.",
    approve_request_ended:
      "Dit aanmeldverzoek is beëindigd. Begin opnieuw op het nieuwe apparaat om je aan te melden.",
    approve_number_rejected:
      "Dit nummer komt niet overeen, dus Guard heeft deze aanmelding geweigerd. Begin opnieuw op het nieuwe apparaat om je aan te melden.",
    approve_unlock_first:
      "Ontgrendel eerst Aster op dit apparaat om goed te keuren.",
    approve_keys_changed:
      "De sleutels van het nieuwe apparaat zijn gewijzigd, dus Aster kan het niet goedkeuren. Start een nieuwe aanmelding op dat apparaat.",
    approve_error: "Aster kon je antwoord niet versturen. Probeer het opnieuw.",
    approve_approved: "Nieuw apparaat goedgekeurd",
    approve_denied: "Aanmelding geweigerd",
    push_sign_in:
      "Een nieuw apparaat wil zich aanmelden bij je account. Open Aster Mail om het te bekijken.",
    push_activity:
      "Je account heeft nieuwe Aster Guard-activiteit. Open Aster Mail om die te bekijken.",
    push_ended: "Een aanmeldverzoek voor je account is beëindigd.",
    switch_account_title: "Aanmeldverzoek voor een ander account",
    switch_account_message:
      "Er wacht een aanmeldverzoek voor {{email}}. Schakel over naar dat account om het te bekijken.",
    switch_account_confirm: "Account wisselen",
    link_device_step_up_failed:
      "Aster Guard kon je identiteit voor deze goedkeuring niet bevestigen. Probeer het opnieuw.",
    code_title: "Guard-code",
    code_description:
      "Als een nieuw apparaat om een Guard-code vraagt, voer deze code dan op dat apparaat in. De code verandert elke 30 seconden.",
    code_copy: "Kopiëren",
    code_copied: "Guard-code gekopieerd",
    code_unavailable:
      "Dit apparaat heeft geen Guard-code. Om hier een code te tonen, keur je dit apparaat goed vanaf een apparaat dat Aster Guard al heeft.",
    code_seconds_left: "Verandert over {{seconds}} s",
    setup_step_counter: "Stap {{step}} van 3",
    setup_choose_title: "Kies je beveiliging",
    setup_choose_description:
      "Aster Guard checkt bij een vertrouwd apparaat voordat belangrijke accountwijzigingen ingaan. Je kunt deze instellingen later wijzigen.",
    setup_new_device_approval: "Nieuwe apparaten goedkeuren",
    setup_new_device_approval_description:
      "Een nieuw apparaat kan zich pas aanmelden nadat je het hebt goedgekeurd vanaf een apparaat dat je al gebruikt.",
    setup_approve_mail_apps: "Mail-apps goedkeuren",
    setup_approve_mail_apps_description:
      "Nieuwe Bridge-verbindingen en SMTP-tokens werken pas nadat je ze hebt goedgekeurd.",
    setup_hold_changes: "Gevoelige wijzigingen vasthouden",
    setup_hold_changes_description:
      "Gevoelige wijzigingen wachten voordat ze ingaan, zodat je tijd hebt om wijzigingen te annuleren die je niet zelf hebt gedaan.",
    setup_scope_forwarding: "Doorsturen en mailregels",
    setup_scope_recovery_password: "Herstelopties en wachtwoord",
    setup_scope_security_export: "Beveiligingsinstellingen en gegevensexports",
    setup_recovery_wait: "Een wachttijd toevoegen aan accountherstel",
    setup_recovery_wait_description:
      "Accountherstel wacht 72 uur, en je goedgekeurde apparaten kunnen het stoppen.",
    setup_rescue_title: "Bewaar je herstelcode",
    setup_rescue_description:
      "Als je al je goedgekeurde apparaten kwijtraakt, kun je met deze code Aster Guard na een wachttijd van 72 uur uitschakelen. Bewaar de code op een veilige plek, want Aster kan hem niet opnieuw tonen.",
    setup_rescue_copied: "Herstelcode gekopieerd",
    setup_rescue_file_heading: "Aster Guard-herstelcode",
    setup_rescue_one_code:
      "Dit is één code, geen vijf aparte codes. Als je de code gebruikt, voer je alle 25 tekens in.",
    setup_rescue_saved: "Ik heb mijn herstelcode op een veilige plek bewaard",
    setup_rescue_confirm_label:
      "Voer ter bevestiging dat je de code hebt bewaard de laatste 5 tekens van je herstelcode in",
    setup_confirm_title: "Aster Guard inschakelen",
    setup_confirm_description:
      "Bevestig je identiteit om af te ronden. Dit apparaat wordt je eerste goedgekeurde apparaat.",
    setup_confirm_button: "Inschakelen",
    setup_already_on: "Aster Guard staat al aan voor dit account.",
    setup_error:
      "Aster Guard kon niet worden ingeschakeld. Probeer het opnieuw.",
    setup_wrong_credentials:
      "Het wachtwoord of de code is onjuist. Probeer het opnieuw.",
    setup_code_used:
      "Deze code is al gebruikt. Wacht op een nieuwe code en probeer het dan opnieuw.",
    setup_locked:
      "Te veel pogingen. Wacht een paar minuten en probeer het dan opnieuw.",
    setup_done_title: "Aster Guard staat aan",
    setup_done_description:
      "Als je je op een nieuw apparaat aanmeldt, keur je het hier goed of voer je de Guard-code hieronder in.",
    section_title: "Aster Guard",
    section_description:
      "Keur nieuwe apparaten goed en houd gevoelige wijzigingen vast vanaf een vertrouwd apparaat.",
    section_set_up: "Instellen",
    section_off: "Uit",
    section_on: "Aan",
    switches_error:
      "Aster kon de Guard-instellingen niet wijzigen. Probeer het opnieuw.",
    switches_joined: "Deze browser kan nu aanmeldingen goedkeuren.",
    switches_paused_until:
      "Goedkeuringsverzoeken zijn gepauzeerd tot {{time}} vanwege herhaaldelijk geweigerde verzoeken.",
    switches_recovery_wait_pending:
      "De herstelwachttijd beschermt accountherstel zodra de wachtperiode voorbij is.",
    switches_no_rescue_code:
      "Je account heeft geen herstelcode. Zonder code kom je er niet meer in als je alle goedkeurende apparaten kwijtraakt.",
    switches_single_approver:
      "Maar één apparaat kan aanmeldingen goedkeuren. Als je het kwijtraakt, heb je je herstelcode nodig om er weer in te komen. Voeg een tweede goedkeurend apparaat toe en bewaar je herstelcode op een veilige plek, zodat je toegang tot je account houdt.",
    rescue_row_title: "Herstelcode",
    rescue_row_body:
      "Maak een nieuwe code als je de jouwe kwijt bent of denkt dat iemand anders hem heeft gezien.",
    rescue_rotate_button: "Nieuwe code maken",
    rescue_rotate_title: "Nieuwe herstelcode maken",
    rescue_rotate_description:
      "Zodra je nieuwe code ingaat, werkt je oude code niet meer. Bewaar de nieuwe code op een veilige plek, want Aster kan hem niet opnieuw tonen.",
    rescue_rotate_confirm: "Deze code gebruiken",
    rescue_rotate_applied: "Je nieuwe herstelcode is actief.",
    rescue_rotate_held: "Je nieuwe herstelcode gaat in om {{time}}.",
    rescue_rotate_error:
      "Kan geen nieuwe herstelcode maken. Probeer het opnieuw.",
    switches_not_an_approver:
      "Deze browser kan geen aanmeldingen goedkeuren of Guard wijzigen. Voeg hem toe als goedkeurend apparaat om hier wijzigingen te doen.",
    switches_locked_reason: "Alleen een goedkeurend apparaat kan dit wijzigen.",
    section_info_title: "Over Aster Guard",
    section_info_description:
      "Aster Guard laat elke nieuwe aanmelding goedkeuren door een apparaat dat je al vertrouwt en houdt riskante wijzigingen tegen zodat je ze kunt stoppen. Alleen een apparaat dat aanmeldingen goedkeurt, kan deze instellingen wijzigen. Zijn de schakelaars gedimd, dan is deze browser nog geen goedkeurend apparaat. Voeg hem toe vanaf een vertrouwd apparaat.",
    switches_add_this_browser: "Deze browser toevoegen",
    switches_join_waiting:
      "Voer dit nummer in op een apparaat dat al aanmeldingen goedkeurt:",
    switches_join_failed:
      "Deze browser is niet toegevoegd. Probeer het opnieuw.",
    switches_turning_off_at: "Wordt uitgeschakeld om {{time}}",
    devices_title: "Goedkeurende apparaten",
    devices_this_device: "Dit apparaat",
    devices_added_at: "Toegevoegd {{time}}",
    devices_remove: "Verwijderen",
    devices_remove_title: "Dit apparaat verwijderen?",
    devices_remove_this_device:
      "Dit apparaat keurt dan geen aanmeldingen meer goed en kan de Guard-instellingen niet meer wijzigen.",
    devices_remove_held: "Dit apparaat wordt om {{time}} verwijderd.",
    devices_remove_error:
      "Aster kon het apparaat niet verwijderen. Probeer het opnieuw.",
    devices_removed: "Apparaat verwijderd",
    held_title: "Wacht op bevestiging",
    held_applies_at: "Gaat in {{time}} ({{left}})",
    held_skip: "Nu bevestigen",
    held_cancelled: "De wijziging is geannuleerd.",
    held_skipped: "De wijziging is toegepast.",
    held_error: "Aster kon deze wijziging niet bijwerken. Probeer het opnieuw.",
    held_already_ended:
      "Deze wijziging is al beëindigd, dus er was niets om te annuleren.",
    held_stale:
      "Aster kon deze wijziging niet toepassen, omdat je account na de aanvraag is gewijzigd.",
    held_toast: "In de wacht tot {{time}}",
    held_toast_confirm:
      "Bevestig deze wijziging op dit apparaat om hem nu toe te passen. Anders wordt hij toegepast op {{time}}.",
    held_view: "Bekijken",
    held_kind_forwarding_change: "Wijziging van doorsturen",
    held_kind_mail_rule_change: "Wijziging van een mailregel",
    held_kind_mail_app_activation: "Nieuwe mail-app",
    held_kind_guard_device_remove: "Verwijderen van een goedkeurend apparaat",
    held_kind_recovery_email_change: "Wijziging van het herstel-e-mailadres",
    held_kind_recovery_phone_change: "Wijziging van het hersteltelefoonnummer",
    held_kind_password_change: "Wachtwoordwijziging",
    held_kind_second_factor_off: "Tweestapsverificatie uitgeschakeld",
    held_kind_data_export: "Gegevensexport",
    held_kind_pgp_export: "Export van PGP-sleutel",
    held_kind_guard_switches_off: "Guard-beveiliging uitgeschakeld",
    held_kind_account_recovery: "Accountherstel",
    held_kind_rescue: "Guard-herstel",
    held_kind_rescue_code_rotation: "Nieuwe herstelcode",
    held_kind_unknown: "Accountwijziging",
    not_me: "Dit was ik niet",
    panic_title: "Beveilig je account",
    panic_description:
      "Guard meldt elke sessie en elk apparaat af dat niet vóór dit apparaat is goedgekeurd, verwijdert nieuwere goedkeurende apparaten, annuleert vastgehouden wijzigingen en pauzeert aanmeldverzoeken een uur lang.",
    panic_confirm: "Account beveiligen",
    panic_done_title: "Je account is beveiligd",
    panic_done_info_title: "Wat er is gebeurd",
    panic_done_info_description:
      "Je hebt Aster Guard laten weten dat iemand anders je account misschien gebruikt. Om die persoon buiten te sluiten, heeft Guard elke sessie afgemeld die niet vóór dit apparaat was goedgekeurd, later toegevoegde goedkeurders verwijderd en elke wijziging in de wacht geannuleerd. Je e-mail, contacten en instellingen blijven zoals ze waren. Wijzig nu je wachtwoord, want wie binnenkwam kent het misschien.",
    panic_done_description:
      "Guard heeft je account beveiligd, en dit is er veranderd.",
    panic_signed_out_sessions: "Afgemelde sessies: {{count}}",
    panic_removed_devices: "Verwijderde apparaten: {{count}}",
    panic_cancelled_changes: "Geannuleerde wijzigingen: {{count}}",
    panic_change_password: "Wachtwoord wijzigen",
    panic_password_later:
      "Gebruik een apparaat dat minstens 7 dagen goedkeurend apparaat is om je wachtwoord te wijzigen.",
    panic_error: "Aster kon je account niet beveiligen. Probeer het opnieuw.",
    panic_needs_approver:
      "Open hiervoor Aster Mail op een van je goedkeurende apparaten.",
    recovery_held_title: "Herstel wordt vastgehouden",
    recovery_held_body:
      "Guard houdt accountherstel 72 uur vast. Je nieuwe wachtwoord gaat in {{time}}, tenzij een goedkeurend apparaat het stopt.",
    rescue_waiting_title: "Herstel bezig",
    rescue_applied_title: "Herstel voltooid",
    rescue_applied_body:
      "Aster Guard staat uit. Meld je aan met je wachtwoord en stel Guard daarna opnieuw in om je account te beschermen.",
    rescue_sign_in: "Aanmelden",
    rescue_stopped_title: "Herstel gestopt",
    rescue_stopped_body:
      "Een apparaat dat bij je account is aangemeld heeft dit herstel gestopt, dus Aster Guard blijft aan.",
    veto_title: "Een herstel stoppen",
    veto_working: "Herstel wordt gestopt…",
    veto_done_title: "Herstel gestopt",
    veto_done_body:
      "Het herstel is gestopt en Aster Guard blijft aan. Wijzig je wachtwoord om je account veilig te houden.",
    veto_invalid: "Deze link is verlopen of al gebruikt.",
    veto_error:
      "Het herstel kon niet worden gestopt. Probeer het opnieuw of meld je aan op een goedgekeurd apparaat om het te stoppen.",
    veto_sign_in: "Naar aanmelden",
    veto_prompt:
      "Als u niet hebt gevraagd om Aster Guard uit te schakelen of uw account te herstellen, stop het verzoek dan nu. Aster Guard blijft aan.",
    veto_confirm: "Verzoek stoppen",
    rescue_banner:
      "Iemand heeft een herstel gestart dat Aster Guard uitschakelt.",
    rescue_banner_stop: "Herstel stoppen",
    rescue_banner_stopped:
      "Je hebt het herstel gestopt en Aster Guard blijft aan. Als jij het niet hebt gestart, wijzig dan meteen je wachtwoord.",
    rescue_banner_error:
      "Het herstel kon niet worden gestopt. Probeer het opnieuw.",
    criterion_guard: "Goedkeuring van nieuwe apparaten met Aster Guard",
    criterion_guard_turning_off: "Wordt uitgeschakeld",
    approve_request_label: "Details van het inlogverzoek",
    approve_expires_in: "Verloopt over {{time}}",
    approve_expired_chip: "Verlopen",
    approve_approved_body: "Het nieuwe apparaat kan het inloggen nu voltooien.",
    approve_denied_body:
      "Het nieuwe apparaat kan zich niet aanmelden. Als jij niet probeerde aan te melden, wijzig dan je wachtwoord om je account te beschermen.",
    approve_unknown_location: "Onbekende locatie",
    held_empty_title: "Niets in de wacht",
    held_empty_body:
      "Als Guard een gevoelige wijziging tegenhoudt, verschijnt die hier zodat je hem kunt annuleren.",
    held_count: "In de wacht: {{count}}",
    held_status_chip: "In de wacht",
    held_urgent_chip: "Vraagt aandacht",
    held_urgent_body:
      "Heb je dit niet zelf gestart, annuleer het dan nu en beveilig je account.",
    held_progress_label: "Wachttijd",
    setup_hold_scopes_title: "Wijzigingen om tegen te houden",
    sign_in_waiting_chip: "Wachten op goedkeuring",
    panic_will_sign_out: "Meldt elke nieuwere of niet-goedgekeurde sessie af",
    panic_will_remove_devices:
      "Verwijdert goedkeurders die na dit apparaat zijn toegevoegd",
    panic_will_cancel_changes: "Annuleert elke wijziging in de wacht",
    section_protections_count: "{{on}} van {{total}} beschermingen aan",
    section_on_description:
      "Je goedgekeurde apparaten beschermen aanmeldingen en gevoelige wijzigingen.",
    intro_title: "Aster Guard",
    intro_lead:
      "Met Aster Guard keuren je eigen apparaten elke nieuwe aanmelding goed, en wachten riskante wijzigingen zodat je ze kunt stoppen.",
    intro_approve_title: "Nieuwe aanmeldingen goedkeuren",
    intro_approve_body:
      "Typ het getal van het nieuwe apparaat in op een telefoon die je vertrouwt.",
    intro_hold_title: "Riskante wijzigingen tegenhouden",
    intro_hold_body:
      "Wijzigingen in wachtwoord, herstel en doorsturen wachten tot je ze op een vertrouwd apparaat bevestigt, zodat je ze kunt stoppen.",
    intro_rescue_title: "Bewaar een reddingscode",
    intro_rescue_body:
      "Als je al je apparaten kwijtraakt, brengt je herstelcode je terug in je account, en niemand bij Aster kan Guard voor je uitschakelen.",
    intro_note:
      "Aster Guard is gratis bij elk abonnement, en het instellen duurt ongeveer een minuut.",
    intro_start: "Aster Guard instellen",
    intro_not_now: "Niet nu",
    section_header_on: "Aster Guard staat aan",
    section_header_off: "Aster Guard staat uit",
    section_header_on_description:
      "Nieuwe aanmeldingen hebben goedkeuring van een van je apparaten nodig.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Beveiligingen",
    section_off_description:
      "Aster Guard staat uit. Stel het in om nieuwe apparaten goed te keuren vanaf een vertrouwd apparaat.",
    setup_scope_forwarding_description:
      "Nieuwe doorstuuradressen en wijzigingen in mailregels wachten voordat ze ingaan.",
    setup_scope_recovery_password_description:
      "Wachtwoordwijzigingen en nieuwe herstel-e-mails of telefoonnummers wachten voordat ze ingaan.",
    setup_scope_security_export_description:
      "Tweestapsverificatie uitzetten en je gegevens of sleutels exporteren wachten voordat ze ingaan.",
    panic_sessions_label: "sessies afgemeld",
    panic_sessions_label_one: "sessie afgemeld",
    panic_sessions_label_other: "sessies afgemeld",
    panic_devices_label: "apparaten verwijderd",
    panic_devices_label_one: "apparaat verwijderd",
    panic_devices_label_other: "apparaten verwijderd",
    panic_changes_label: "wijzigingen geannuleerd",
    panic_changes_label_one: "wijziging geannuleerd",
    panic_changes_label_other: "wijzigingen geannuleerd",
    error_paused:
      "Aster Guard heeft dit verzoek gepauzeerd na te veel pogingen. Je kunt het om {{time}} opnieuw proberen.",
    error_paused_soon:
      "Aster Guard heeft dit verzoek gepauzeerd na te veel pogingen. Probeer het zo opnieuw.",
    error_too_many:
      "Dit account heeft op dit moment te veel inlogverzoeken. Je kunt het om {{time}} opnieuw proberen.",
    error_too_many_soon:
      "Dit account heeft op dit moment te veel verzoeken. Wacht even en probeer het dan opnieuw.",
    error_request_gone:
      "Dit verzoek is verlopen of is al op een ander apparaat beantwoord.",
    error_device_required:
      "Alleen een goedgekeurd apparaat kan dit doen. Gebruik een apparaat dat je voor Aster Guard hebt goedgekeurd.",
    error_not_allowed:
      "Dit apparaat kan dat niet doen. Gebruik een ander goedgekeurd apparaat.",
    error_disabled:
      "Aster Guard staat uit voor dit account, dus er is niets om goed te keuren.",
    error_request_conflict:
      "Een ander apparaat heeft dit verzoek tegelijkertijd gewijzigd. Vernieuw de pagina en probeer het opnieuw.",
    error_last_device:
      "Dit is het enige apparaat dat voor Aster Guard is goedgekeurd, dus je kunt het niet verwijderen of afmelden. Keur eerst een ander apparaat goed of zet Aster Guard uit.",
    error_backup_device_required:
      "Als je Aster Guard wilt inschakelen, log je eerst in bij Aster op een tweede apparaat, zoals je telefoon of een andere computer.",
    step_phone_title: "Schakel het in op je telefoon",
    step_phone_body: "Open Aster Mail en ga naar Instellingen > Aster Guard.",
    step_device_title: "Voeg een tweede apparaat toe",
    step_device_body:
      "Log in op een andere telefoon of computer, zodat je een reserve hebt.",
    error_device_pending:
      "Dit apparaat kan vanaf {{time}} verzoeken goedkeuren.",
    error_device_pending_soon:
      "Dit apparaat is nog niet goedgekeurd. Over een paar minuten kan het verzoeken goedkeuren.",
    error_held:
      "Aster Guard houdt deze wijziging tegen om je account te beschermen. Ze gaat om {{time}} in, tenzij je haar annuleert.",
    error_held_soon:
      "Aster Guard houdt deze wijziging tegen om je account te beschermen. Ze gaat binnenkort in, tenzij je haar annuleert.",
    error_upgrade:
      "Deze versie van Aster Mail is verouderd. Werk de app bij en probeer het opnieuw.",
    error_action_invalid:
      "Aster Guard kon de handtekening van dit apparaat niet controleren. Laad de pagina opnieuw en probeer het nog eens.",
    error_step_up: "Bevestig je identiteit opnieuw om door te gaan.",
    step_up_password_wrong: "Het wachtwoord is onjuist.",
    step_up_password_wrong_held:
      "Het wachtwoord is onjuist. Zolang een wachtwoordwijziging wordt vastgehouden, voer je je huidige wachtwoord in, niet het nieuwe.",
    step_up_code_wrong:
      "De authenticatiecode is onjuist. Voer de huidige code uit je authenticatie-app in.",
    step_up_code_required:
      "Voer de 6-cijferige code uit je authenticatie-app in.",
    step_up_key_failed:
      "Je beveiligingssleutel kon niet worden geverifieerd. Probeer het opnieuw.",
    step_up_attempts_left:
      "Je hebt nog {{count}} pogingen voordat je account 15 minuten wordt vergrendeld.",
    step_up_attempts_left_one:
      "Je hebt nog 1 poging voordat je account 15 minuten wordt vergrendeld.",
    step_up_attempts_left_other:
      "Je hebt nog {{count}} pogingen voordat je account 15 minuten wordt vergrendeld.",
    step_up_locked:
      "Te veel onjuiste pogingen, dus je account is vergrendeld. Je kunt het om {{time}} opnieuw proberen.",
    step_up_locked_soon:
      "Te veel onjuiste pogingen. Wacht even en probeer het dan opnieuw.",
    step_up_description_password_held:
      "Er wordt een wachtwoordwijziging vastgehouden. Voer ter bevestiging je huidige wachtwoord in, niet het nieuwe. Gebruik je een authenticatie-app, voer dan ook de code daaruit in.",
    error_device_keys:
      "De Aster Guard-sleutels van dit apparaat zijn ongeldig. Verwijder dit apparaat uit Aster Guard en voeg het daarna opnieuw toe.",
    error_device_unknown:
      "Aster Guard herkent dit apparaat niet. Voeg het opnieuw toe in de instellingen van Aster Guard.",
    error_veto_invalid:
      "Je kunt dit herstel niet meer stoppen, omdat het al is voltooid of gestopt.",
    error_offline:
      "Je bent offline. Controleer je verbinding en probeer het opnieuw.",
    sign_in_where_to_approve:
      "Het verzoek verschijnt in Aster Mail op je goedgekeurde apparaten, zoals je telefoon. Open daar Aster Mail om het goed te keuren.",
    sign_in_paused_until:
      "Er waren te veel pogingen, dus dit verzoek is gepauzeerd tot {{time}}.",
    sign_in_again: "Opnieuw inloggen",
    sign_in_on_hold_title: "Inloggen gepauzeerd",
    sign_in_on_hold_until:
      "Inloggen is gepauzeerd voor dit account, omdat meerdere verzoeken onbeantwoord bleven. Je kunt het om {{time}} opnieuw proberen.",
    switches_join_denied:
      "Je andere apparaat heeft het verzoek om deze browser toe te voegen geweigerd.",
    switches_join_expired:
      "Het verzoek om deze browser toe te voegen is verlopen. Probeer het opnieuw en keur het goed op je andere apparaat.",
    setup_who_for:
      "Aster Guard is bedoeld voor accounts met een hoog risico. Na de installatie moet elke nieuwe login worden goedgekeurd op een apparaat dat je hebt goedgekeurd, en het uitzetten van Aster Guard duurt 24 uur.",
    setup_only_device_warning:
      "Deze browser wordt je enige goedgekeurde apparaat. Als je er geen toegang meer toe hebt, heb je je herstelcode nodig om in te loggen.",
    setup_carry_device_tip:
      "Keur na de installatie een apparaat goed dat je altijd bij je hebt, zoals je telefoon.",
    intro_hold_timing_body:
      "Wijzigingen aan wachtwoord en beveiliging wachten 24 uur, doorsturen en e-mailregels 1 uur en herstelwijzigingen 72 uur, zodat je ze kunt stoppen.",
    setup_progress_keys: "Stap 1 van 3: sleutels voor dit apparaat maken",
    setup_progress_server:
      "Stap 2 van 3: Aster Guard inschakelen voor je account",
    setup_progress_device: "Stap 3 van 3: dit apparaat opslaan als goedgekeurd",
    setup_retry: "Opnieuw proberen",
  },
  settings_keywords: {
    date_headers:
      "datum, kopjes, groeperen, secties, vandaag, gisteren, week, maand, ouder, inklappen, afzender, van",
    theme_dark: "donkere modus, nachtmodus, donker thema, thema",
    theme_light: "lichte modus, licht thema, thema",
    theme_system:
      "systeemthema, automatisch thema, apparaat volgen, systeeminstelling",
    theme_sync_across_devices:
      "thema synchroniseren, thema per apparaat, apparaatthema, apart thema",
    hide_scrollbars:
      "schuifbalken, schuifbalken verbergen, scrollen, scrollbalk",
    custom_theme_colors_title:
      "kleurthema, paars, groen, roze, oranje, blauwgroen, indigo, amber, cyaan, leigrijs, aster blauw, blauw, limoen, fuchsia, magenta, smaragd, zwart, donker, oled, accentkleur",
    custom_theme_title:
      "eigen kleur, kleurenpalet, basiskleur, eigen palet, starplan, premium thema",
    fonts_title: "lettertypen, font, typografie",
    fill_all_icons: "gevulde pictogrammen, pictogramstijl, iconen",
    font_choice_title:
      "lettertype wisselen, lettertype, letterfamilie, starplan",
    writing_font_title: "lettertype editor, opstellen",
    email_font_choice_title:
      "monospace, mono, berichtlettertype, leeslettertype, lettertype e-mail, courier",
    density: "weergavedichtheid, compact, comfortabel, ruim",
    settings_search_language: "taal, landinstelling, regio",
    date_format: "datumnotatie, dd/mm/jjjj, mm/dd/jjjj, datumweergave",
    time_format: "12 uur, 24 uur, klok, tijdnotatie",
    time_zone: "tijdzone, utc, regio, lokale tijd",
    alias_display_name_label:
      "naam wijzigen, gebruikersnaam, schermnaam, profielfoto, avatar, afbeelding, foto wijzigen",
    common_recovery_email_label:
      "herstel e-mail, back-up e-mail, reset e-mail, wachtwoord vergeten",
    session_timeout:
      "automatisch afmelden, auto uitloggen, time-out bij inactiviteit, sessie verloopt",
    timeout_duration:
      "sessieduur, afmelden na, inactieve tijd, duur van inactiviteit",
    key_rotation_interval:
      "sleutels automatisch roteren, rotatieschema, leeftijd van sleutel, rotatiefrequentie",
    key_history_limit:
      "oude sleutels, vorige sleutels bewaren, sleutelarchief, aantal sleutels",
    common_delete_account:
      "account verwijderen, account sluiten, account opheffen",
    font_size: "lettergrootte, grotere tekst, tekstgrootte, zoomen",
    reduce_motion: "beweging verminderen, animaties, overgangen",
    high_contrast: "contrast, hoog contrast, zichtbaarheid, toegankelijkheid",
    common_change_password_label:
      "wachtwoord wijzigen, wachtwoord resetten, wachtwoord bijwerken",
    criterion_two_factor:
      "2FA, totp, authenticator-app, otp, google authenticator, tweestapsverificatie, tweefactorauthenticatie",
    settings_search_passkeys:
      "passkeys, toegangssleutels, FIDO, webauthn, biometrie, face id, touch id, vingerafdruk, hardwaresleutel, YubiKey, fido2, beveiligingssleutel, usb-sleutel, passkey hernoemen",
    backup_codes: "back-upcodes, herstelcodes, eenmalige codes",
    settings_search_account_recovery:
      "account herstellen, wachtwoord vergeten, herstelmethoden, accountherstel",
    feature_recovery_codes:
      "codes opnieuw genereren, back-upcodes, herstelzin, eenmalige codes, herstelcodes",
    settings_search_active_sessions:
      "actieve sessies, overal afmelden, alle apparaten uitloggen, inloggeschiedenis",
    link_device:
      "apparaat toevoegen, apparaat koppelen, inloggen op ander apparaat, apparaatcode",
    account_security_review_cta:
      "beveiligingscontrole, beveiligingsscore, accountbeveiliging, beveiliging controleren",
    export_public_key_label:
      "openbare sleutel downloaden, openbare sleutel delen, sleutelalgoritme, ecc, curve25519, rsa, algoritme",
    export_private_key_label:
      "privésleutel downloaden, privésleutel back-up, sleutel importeren, sleutel uploaden, sleutel herstellen",
    rotate_keys_now:
      "versleutelingssleutel vernieuwen, sleutelrotatie, nieuwe sleutel, sleutel opnieuw genereren",
    feature_recovery_codes_encryption:
      "codes opnieuw genereren, back-upcodes, herstelcodes",
    storage_format_title: "opslagformaat, ipfs, gedecentraliseerd",
    attach_public_key_title:
      "openbare sleutel bijvoegen, mijn sleutel delen, pgp-sleutelbestand, asc",
    obscure_subject_title:
      "onderwerp verbergen, beschermde headers, versleuteld onderwerp, onderwerp versleutelen",
    trusted_devices:
      "vertrouwde apparaten, onthouden apparaten, apparatenlijst",
    trusted_devices_revoke:
      "apparaat intrekken, apparaat verwijderen, vertrouwen intrekken",
    sign_out_all_other:
      "apparaat afmelden, andere apparaten uitloggen, overal afmelden",
    create_alias:
      "nieuwe alias, alias toevoegen, alias aanmaken, gemaskeerd e-mailadres",
    settings_search_custom_domain:
      "eigen domein, domein toevoegen, domein instellen",
    domain_purchase_banner_cta:
      "domein kopen, domein registreren, domein zoeken, nieuw domein",
    verify_all_records:
      "domeinverificatie, domein verifiëren, DNS instellen, records controleren",
    settings_search_dns_records: "DNS-records, mx-record, DKIM, SPF, dmarc",
    common_delete_alias: "alias verwijderen, alias deactiveren, alias wissen",
    current_plan: "abonnement, huidig abonnement, pakket, niveau",
    manage_plan:
      "abonnement upgraden, upgraden, abonnement wijzigen, pro, star, supernova",
    cancel_subscription: "opzeggen, abonnement opzeggen, downgraden",
    settings_search_payment_method:
      "betaalmethode, creditcard, kaart toevoegen, kaart bijwerken",
    billing_history:
      "facturen, bonnen, eerdere betalingen, factuurgeschiedenis",
    settings_search_storage_add_on:
      "opslag kopen, extra opslag, meer ruimte, opslaguitbreiding",
    your_referral_link:
      "verwijzingscode, uitnodigingscode, code delen, verwijzingslink",
    copy_link: "vriend uitnodigen, doorverwijzen, delen, link kopiëren",
    gmail_import: "importeren uit gmail, google import, gmail overzetten",
    outlook_import:
      "importeren uit outlook, microsoft import, outlook overzetten",
    manual_import:
      "importeren via IMAP, IMAP import, pop3 import, IMAP overzetten, mbox, eml, proton, protonmail, handmatig importeren",
    bridge_app_name:
      "Bridge downloaden, installatieprogramma, desktop Bridge, thunderbird, apple mail, mac mail",
    bridge_cli_name:
      "cli, opdrachtregel, terminal, headless, ssh, server, aster-bridge",
    smtp_tokens:
      "SMTP-instellingen, SMTP-server, SMTP-poort, uitgaande mail, IMAP-instellingen, IMAP-server, IMAP-poort, inkomende mail, pop3, jmap",
    settings_search_connect_apple_mail:
      "apple mail instellen, mac mail, apple mail koppelen",
    common_push_notifications:
      "pushmeldingen, meldingen inschakelen, meldingen uitschakelen",
    ext_v2_notify_sources_title:
      "meldingsbronnen, externe accounts, gekoppelde accounts, accountmeldingen",
    notification_sound:
      "meldingsgeluid, geluid nieuwe mail, audio, belgeluid, geluid afspelen, dempen",
    iconic_sounds:
      "geluidseffecten, audio, belgeluid, verzendgeluid, verzenden ongedaan maken, aster geluiden",
    badge_count_setting:
      "badge-teller, app-icoon badge, aantal ongelezen, ongelezen badge",
    toast_position:
      "meldingspositie, pop-uppositie, rechtsboven, rechtsonder, linksboven, linksonder",
    add_signature:
      "nieuwe handtekening, handtekening maken, handtekening toevoegen",
    signature_mode:
      "handtekening bewerken, handtekeningmodus, html-handtekening, opgemaakte tekst, platte tekst handtekening, automatisch, handmatig",
    create_template: "nieuwe sjabloon, sjabloon toevoegen, sjabloon maken",
    email_templates_title:
      "sjablonen beheren, sjabloon bewerken, sjabloon verwijderen, e-mailsjablonen",
    settings_search_reading_pane:
      "leesvenster, voorbeeldvenster, gesplitste weergave",
    settings_view_mode:
      "instellingen pop-up, instellingen volledig scherm, instellingenvenster, instellingen openen",
    feature_undo_send:
      "verzenden ongedaan maken, e-mail terughalen, terugroepen",
    family_filters_action_mark_read: "markeren als gelezen, gelezen, ongelezen",
    auto_advance:
      "automatisch doorgaan, volgende e-mail, volgende openen, automatisch openen",
    swipe_actions: "veegacties, veeggebaar, vegen",
    alias_pref_unsubscribe_block_contact:
      "afzender blokkeren, blokkeerlijst, afzender verbannen",
    settings_search_allowlist:
      "toestaanlijst, witte lijst, veilige afzenders, vertrouwde afzenders",
    mail_rules_create_rule:
      "regel toevoegen, nieuw filter, filter maken, filter, filters, e-mailfilter, mail ordenen",
    settings_search_auto_label:
      "automatisch label, e-mail labelen, label toevoegen",
    settings_search_auto_archive: "automatisch archiveren, auto archief",
    mail_move_to_folder: "verplaatsen naar map, map, ordenen",
    smtp_token_generate:
      "SMTP-token, SMTP-wachtwoord, app-wachtwoord, token maken, SMTP-token intrekken, token verwijderen",
    your_feedback:
      "feedback, bug melden, foutrapport, bug indienen, functieverzoek, functie voorstellen",
    other_ways_to_reach:
      "hulp krijgen, supportticket, contact opnemen, klantenservice",
    developer_mode: "ontwikkelaarsmodus, dev-modus, debugmodus",
    network: "netwerk, verzoeklogboek, api-logboek, verbinding",
    updates_check_now: "controleren op updates, nu bijwerken, nieuwe versie",
    settings_search_auto_update: "automatische updates, automatisch bijwerken",
    updates_release_notes: "versie-informatie, wijzigingslog, wat is er nieuw",
    storage_member_allocation_title:
      "gezinsopslag, opslag toewijzen, opslag per lid",
    family_invite_member: "gezinslid uitnodigen, lid toevoegen, lid uitnodigen",
    fam_org_tab_members: "gezinsleden beheren, gezinsleden, leden",
    fam_kids_tab: "kinderaccounts, kinderaccount, account voor kind, kinderen",
    email_view_mode:
      "pop-up, gesplitste weergave, volledige pagina, e-mail openen, leesindeling",
    close_popup_on_outside_click:
      "pop-up, buiten klikken, pop-up sluiten, wegklikken",
    open_popup_maximized: "pop-up, volledig scherm, maximaliseren",
    compose_window_mode:
      "zwevende pop-up, opstellen volledig scherm, geminimaliseerd opstellen, opstelweergave",
    reduce_transparency: "transparantie, vervaging, ondoorzichtig",
    underline_links: "links, onderstrepen, links onderstrepen",
    dyslexia_friendly_font: "dyslexie, opendyslexic, leesbaar lettertype",
    text_spacing: "letterafstand, regelhoogte, tekstafstand, witruimte",
    compact_mode: "compacte modus, dichtheid, afstand, meer inhoud",
    common_enable_shortcuts:
      "sneltoetsen, toetsenbordsneltoetsen, toetscombinaties, toetsenbordnavigatie, schermlezer, toegankelijkheid",
    common_keyboard_shortcuts:
      "lijst met sneltoetsen, sneltoetsenoverzicht, alle sneltoetsen bekijken",
    low_network_mode_label:
      "netwerk, prestaties, trage verbinding, beperkte data, databesparing, platte tekst, bandbreedte, offline",
    primary_address_label: "e-mailadres, hoofdadres, primair adres",
    change_address:
      "hernoemen, nieuw adres, e-mailadres wijzigen, adres wijzigen",
    common_inactivity_window:
      "automatisch afmelden, sessie-time-out, inactiviteit",
    common_reset_all_settings:
      "standaardwaarden, standaard herstellen, fabrieksinstellingen, instellingen resetten",
    settings_search_quiet_hours:
      "niet storen, stille uren, stilte, planning, meldingen dempen",
    toast_duration: "meldingsduur, pop-upduur, hoe lang, weergaveduur",
    notification_content:
      "privacy, afzender verbergen, onderwerp verbergen, voorbeeld van melding, vergrendelscherm, inhoud",
    new_emails:
      "melding nieuwe mail, waarschuwing inkomende mail, nieuwe e-mails",
    replies: "antwoorden, meldingen bij antwoorden, reacties",
    send_test_notification:
      "testmelding, melding proberen, testmelding versturen",
    muted_categories:
      "categorie dempen, categorie stil, aanbiedingen, nieuwsbrieven, sociaal, meldingen, aankopen, discussies, financiën, reizen, winkelen, promoties, updates",
    translate_incoming:
      "vertaling, vertalen, taal, bergamot, inkomende mail vertalen",
    translate_my_languages: "bekende talen, niet vertalen, talen die je leest",
    translate_never_languages:
      "nooit vertalen, vertaling overslaan, taal uitsluiten",
    translation_packs:
      "taalpakket, downloaden, opslag, offline, modellen verwijderen",
    conversation_grouping:
      "conversatie, conversatieweergave, e-mails groeperen, groeperen per gesprek, gespreksweergave, threads",
    conversation_order: "oudste eerst, nieuwste eerst, volgorde gesprek",
    thread_count_position:
      "aantal berichten in gesprek, badgepositie, tellerpositie",
    reading_pane_position:
      "leesvenster, rechts, onder, verborgen, positie leesvenster",
    force_dark_mode_emails:
      "donkere e-mails, e-mail omkeren, donkere modus e-mail",
    sidebar_width: "zijbalkbreedte, zijbalkgrootte, paneelbreedte",
    minimize_sidebar:
      "zijbalk inklappen, zijbalk verbergen, zijbalk minimaliseren",
    show_reply_buttons:
      "antwoordknop, doorstuurknop, antwoorden verbergen, minder rommel",
    show_inbox_footer: "voettekst, opslagbalk, voettekst verbergen, onderbalk",
    show_side_panel: "contactenbalk, zijpaneel, zijpaneel uitschakelen",
    reset_sidebar_layout:
      "zijbalk herstellen, standaardzijbalk, zijbalk resetten",
    sidebar_layout:
      "zijbalk herschikken, mappen verbergen, labels verbergen, aliassen verbergen, zijbalkitems verbergen, volgorde zijbalk, linkerpaneel",
    default_reply:
      "allen beantwoorden, afzender beantwoorden, standaard antwoord",
    auto_save_recipients_to_contacts:
      "contacten automatisch opslaan, recente ontvangers, adresboek, ontvangers opslaan",
    reactions_enabled: "reacties, emoji-reacties, duim omhoog",
    emoji_skin_tone: "emoji, huidskleur, reacties, hand, kleur",
    purge_locked_folder_on_delete:
      "map leegmaken, mail vernietigen, beveiligde map verwijderen, definitief verwijderen",
    protected_folders:
      "mapwachtwoord, map vergrendelen, mapvergrendeling, ontgrendelen, beveiligde mappen",
    folder_lock_mode:
      "vergrendelen bij verlaten, ontgrendeld voor sessie, vergrendelmodus",
    cancellation_period:
      "vertraging verzenden ongedaan maken, annuleringstermijn, seconden, verzendvertraging, vertraagd verzenden, gepland verzenden",
    confirm_delete: "bevestiging verwijderen, vragen voor verwijderen",
    confirm_permanent_delete:
      "definitief verwijderen bevestigen, vragen voor definitief verwijderen",
    confirm_archive: "bevestiging archiveren, vragen voor archiveren",
    confirm_spam: "bevestiging spam, vragen voor spam markeren",
    spam_filter_enabled:
      "spamfilter, ongewenste mail, junkfilter, spaminstellingen, spamgevoeligheid, laag gemiddeld hoog",
    tracking_protection_enabled:
      "trackers blokkeren, privacybescherming, trackingbescherming",
    block_spy_pixels:
      "trackingpixel, spionagepixel, 1x1 pixel, openingen volgen",
    block_tracking_links:
      "utm, linktracking, parameters verwijderen, trackinglinks opschonen",
    remote_image_loading:
      "externe afbeeldingen blokkeren, afbeeldingen laden, externe afbeeldingen, vragen voor laden",
    block_remote_fonts_label:
      "externe lettertypen, weblettertypen, lettertypen blokkeren",
    block_remote_css_label:
      "externe stijlbladen, externe stijlen, CSS blokkeren",
    image_cache_label:
      "afbeeldingscache, opgeslagen afbeeldingen, afbeeldingen bewaren",
    image_prefetch_label:
      "afbeeldingen vooraf laden, afbeeldingen laden bij ontvangst, open-tracking",
    image_cache_clear_label:
      "opgeslagen afbeeldingen wissen, afbeeldingscache legen",
    strip_exif_on_compose_label:
      "exif, metadata verwijderen, privacy afbeeldingen, afbeeldingsmetadata",
    send_error_reports_label:
      "telemetrie, diagnose, crashrapporten, foutrapporten",
    prefer_plain_text_label:
      "platte tekst versie, tekstalternatief, multipart, platte tekst",
    html_rendering_mode_label:
      "alleen platte tekst, html uitschakelen, html blokkeren",
    settings_search_app_lock:
      "pincodevergrendeling, app vergrendelen, pincode, appvergrendeling",
    settings_search_duress_pin: "paniek-PIN, nep-PIN, dwang, noodcode",
    plan_feat_vanguard:
      "Vanguard, geavanceerde bescherming, vergrendeling, lockdown-modus",
    info_login_alerts_title:
      "melding nieuwe login, inlogmeldingen, aanmeldwaarschuwing",
    external_link_warnings:
      "linkwaarschuwing, verdachte links, links bevestigen, externe links",
    unsubscribe_confirm: "afmelden, afmelden bevestigen, mailinglijsten",
    settings_search_vacation_reply:
      "automatisch antwoord, afwezigheidsbericht, buiten kantoor, afwezig, autoreply, vakantie",
    auto_forward_tab_label:
      "doorsturen, automatisch doorsturen, e-mail doorsturen, alle mail doorsturen, mail omleiden",
    settings_search_external_accounts:
      "gekoppelde accounts, gmail synchroniseren, mail ophalen, andere mailbox",
    export_title:
      "mail downloaden, back-up e-mails, mbox, eml, contacten exporteren, takeout, abonnementenbeheer, afmelden, nieuwsbrieven, mailinglijsten",
    folder_retention_add:
      "map automatisch opschonen, bewaartermijn, automatisch verwijderen, map opschonen, oude e-mails verwijderen, e-mails laten verlopen, ouder dan",
    inbox_categories:
      "tabbladen, categorietabbladen, inbox sorteren, primair, aanbiedingen, nieuwsbrieven, sociaal, meldingen, aankopen, discussies, financiën, reizen, winkelen, promoties",
    learn_from_category_moves:
      "leren, geleerde afzenders, categorie onthouden, automatisch sorteren, afzendercategorie, vergeten, geleerde afzenders wissen, geleerde categorieën herstellen",
    custom_categories_title:
      "categorie toevoegen, nieuwe categorie, eigen tabblad, eigen categorieën",
    settings_search_ghost_aliases:
      "spookmodus, verlopende alias, tijdelijk e-mailadres, wegwerpadres, spookalias maken, anoniem adres, gemaskeerd e-mailadres, e-mailadres verbergen, anonieme e-mail",
    ghost_aliases_compose_cta:
      "spookmodus opstellen, anoniem verzenden, spookbericht",
    settings_search_directories:
      "mappen, directorysleutel, automatisch aliassen maken, wildcard-alias, catch-all directory",
    catch_all_label:
      "catch-all e-mailadres, catch-all, wildcard, elk adres, verzameladres",
    settings_search_credits:
      "tegoed, saldo, opwaarderen, verwijzingstegoed, transacties, tegoed gebruiken voor verlenging",
    settings_search_build_info:
      "versie, release, buildnummer, omgeving, platform",
    crypto_status:
      "kluis, vingerafdruk, sleutelleeftijd, WKD, sleutelserver, kdf, cryptografische status",
    email_statistics:
      "totaal e-mails, gebruikte opslag, aantal ongelezen, statistieken",
    service_worker: "sw, cache, pwa, offline, service worker",
    vision: "zicht, zichtbaarheid, contrast, gezichtsvermogen, slechtziend",
    reading: "lezen, leesbaarheid, tekst, leescomfort",
    motion_layout: "animatie, beweging, indeling, dichtheid",
    low_network_mode_section_title: "snelheid, traag, snel, prestaties, data",
    display_name:
      "naam, volledige naam, je naam, afzendernaam, profiel, weergavenaam",
    badges_show_on_profile: "badge, profiel, insigne, tonen op profiel",
    badges_show_in_signature: "badge, handtekening, insigne",
    badges_active_badge: "badge, insigne, onderscheiding, badge kiezen",
    common_recovery_email:
      "herstel e-mail, back-up e-mail, reset e-mail, wachtwoord vergeten",
    recovery_email_reminder:
      "herinnering herstel-e-mail, herstelherinnering, herinnering verbergen, niet meer tonen",
    auth_profile_color: "avatarkleur, profielkleur, kleur initialen",
    alias_delivery_folder: "bezorgen in, map, bestemming, aliasmail routeren",
    alias_delivery_label: "label, tag, aliaslabel",
    alias_apply_existing:
      "bestaande mail, oude mail sorteren, toepassen op oude berichten",
    alias_note_label: "notitie, memo, opmerking, beschrijving",
    alias_watch_label:
      "waarschuwing, melding, onverwachte afzender, gelekt adres, verkocht adres, spam",
    common_websites: "websites, sites, aanmeldingen, gebruikte domeinen",
    alias_sent_mail_label: "verzonden mail, verzonden vanaf alias, uitgaand",
    alias_rules_title: "aliasregels, filters, aliasfilter, regels",
    alias_sender_pin_mode_label:
      "afzender vastzetten, afzender koppelen, toegestane afzenders, afzender vergrendelen, modus",
    alias_pref_section:
      "aliasvoorkeuren, aliasstandaarden, aliasopties, voorkeuren",
    alias_pref_default_domain:
      "aliasdomein, standaarddomein, domein nieuwe alias",
    alias_pref_sender_format:
      "afzenderformaat, van-naam, doorgestuurde afzender, weergaveformaat",
    alias_pref_readable_reverse:
      "omgekeerde alias, antwoordalias, afzenderadres",
    alias_pref_unsubscribe_action:
      "afmelden, afmeldknop, nieuwsbrief, uitschrijven",
    alias_pref_disabled_response:
      "bounce, weigeren, geblokkeerde mail, uitgeschakelde alias, terugsturen",
    alias_pref_delete_action:
      "alias verwijderen, alias wissen, alias prullenbak",
    sending_blocks_title:
      "alias verzenden, verzenden vanaf alias, verzenden uitschakelen, verzenden blokkeren, alleen ontvangen",
    email_aliases:
      "alias, aliassen, alternatief adres, gemaskeerd e-mailadres, doorstuuradres",
    alias_directories_title:
      "directory, automatisch aanmaken, wildcard, catch-all alias, mappen",
    allowlist_title:
      "toestaanlijst, witte lijst, veilige afzenders, vertrouwde afzenders, nooit spam",
    interface_zoom:
      "zoomen, schaal, interfacegrootte, interfaceschaal, groter, kleiner",
    theme:
      "donkere modus, lichte modus, nachtmodus, kleurenschema, uiterlijk, thema",
    language_format_title:
      "taal, landinstelling, regio, datumnotatie, tijdnotatie",
    language: "taal, landinstelling, vertaling, interfacetaal, regio",
    week_starts_on:
      "begin van de week, maandag, zondag, zaterdag, eerste dag, kalender",
    auto_forward_title:
      "doorsturen, e-mail doorsturen, mail omleiden, automatisch doorsturen",
    message_list: "berichtenlijst, inbox, lijst",
    keep_reading_pane_open:
      "leesvenster open houden, voorbeeld altijd zichtbaar",
    reactions: "reacties, emoji, reageren",
    reading_and_conversations: "lezen, gesprekken, conversaties, inboxweergave",
    calendar_invitations:
      "agenda, kalender, uitnodiging, vergadering, afspraak, automatisch toevoegen",
    mark_as_read:
      "leesstatus, ongelezen, markeren als gelezen, leesbevestiging, vertraging",
    emails_per_page:
      "paginagrootte, per pagina, paginering, resultaten, lijstlengte",
    continuous_scrolling:
      "oneindig scrollen, doorlopend scrollen, doorlopende lijst, pagina's, paginering, meer laden",
    relative_dates: "relatief, vandaag, gisteren, tijdstempel, datum, tijd",
    show_alias_indicators: "alias, indicator, badge, bezorgd aan",
    sender_pictures:
      "avatar, afbeelding, foto, initialen, afzenderafbeelding, profiel",
    sender_logos:
      "bedrijf, logo, logo's, favicon, merk, merkicoon, bedrijfsicoon",
    translation: "vertalen, vertaling, taal, buitenlands",
    navigation_panel: "zijbalk, navigatie, linkerpaneel, mappen",
    composing_and_replies: "opstellen, schrijven, beantwoorden, antwoorden",
    compose_from_selected_alias:
      "alias, van, afzender, opstellen, nieuw bericht",
    undo_send:
      "verzenden ongedaan maken, e-mail terughalen, vertraagd verzenden, verzenden annuleren",
    enable_undo_send:
      "verzenden ongedaan maken, e-mail terughalen, vertraagd verzenden, verzenden annuleren",
    sent_mail:
      "verzonden, kopieën van verzonden e-mail, verzonden e-mail bewaren",
    save_sent_copies:
      "verzonden, kopieën van verzonden e-mail, verzonden e-mail bewaren",
    confirmations:
      "bevestigen, eerst vragen, prompt, weet je het zeker, bevestigingen",
    spam_filtering_title: "spam, ongewenste mail, filter, spamfilter",
    spam_sensitivity:
      "spamniveau, spamgevoeligheid, agressief, laag, gemiddeld, hoog",
    auto_delete_spam_after:
      "spam verwijderen, spam legen, ongewenste mail opschonen, spam bewaartermijn",
    mail_trash: "prullenbak, verwijderde items, vuilnisbak",
    auto_delete_trash_after:
      "prullenbak legen, prullenbak verwijderen, prullenbak opschonen, bewaartermijn prullenbak",
    advanced: "geavanceerd, desktop-app, opstarten",
    default_email_app:
      "mailto, standaard mail-app, standaardclient, standaard e-mailprogramma",
    launch_at_login:
      "opstarten, automatisch starten, starten bij opstarten, openen bij aanmelden",
    start_minimized:
      "geminimaliseerd, achtergrond, verborgen bij start, systeemvak",
    close_to_tray:
      "systeemvak, achtergrond, actief blijven, sluiten, op de achtergrond draaien",
    hide_dock_on_close: "dock, menubalk, app-wisselaar, app verbergen",
    download_location:
      "download, downloads, map, opslaglocatie, opslaan in, downloadpad, bijlagen",
    sidebar_show_all_folders:
      "mappen, alle mappen tonen, meer mappen, mappen uitvouwen, zijbalk",
    sidebar_spam_unread_count:
      "spam, ongewenst, ongelezen, aantal, teller, zijbalk",
    sidebar_label_unread_count:
      "labels, tags, ongelezen, aantal, teller, zijbalk",
    haptic_feedback_label: "haptiek, trilling, trillen",
    customize_toolbar:
      "werkbalk, acties, knoppen, snelle acties, werkbalk aanpassen",
    academic_discount_title:
      "student, journalist, onderwijs, academisch, korting, school",
    change_plan:
      "upgraden, downgraden, abonnement wijzigen, abonnement wisselen, abonnement",
    billing_payment_method:
      "creditcard, kaart, betaling, kaart bijwerken, paypal, betaalmethode",
    switch_to_yearly: "jaarlijks, per jaar, factuurperiode, geld besparen",
    switch_to_monthly:
      "maandelijks, per maand, factuurperiode, maandelijkse betaling",
    cancel_plan:
      "opzeggen, abonnement opzeggen, downgraden, stoppen met betalen",
    use_credits_for_renewals: "tegoed, verlengen, verlenging, saldo",
    recent_transactions:
      "transacties, geschiedenis, tegoedgeschiedenis, betalingen",
    credits: "saldo, opwaarderen, tegoed, krediet",
    billing_renewals_heading:
      "verlenging, verlengen, automatisch verlengen, volgende betaling",
    billing_plan_heading: "abonnement, huidig abonnement, pakket, niveau",
    fam_org_manage_billing:
      "gezinsfacturering, gezinsbetaling, gezinsabonnement, facturering beheren",
    family_leave:
      "gezin verlaten, uit gezin stappen, mij verwijderen, gezinsabonnement verlaten",
    fam_org_add_member: "lid toevoegen, uitnodigen, gezinslid, plaats",
    fam_org_filters_new: "gezinsfilter, organisatiefilter, nieuw filter",
    fam_org_sec_require_2fa:
      "2FA verplichten, tweestapsverificatie afdwingen, gezinsbeveiliging",
    fam_org_sec_grace:
      "respijtperiode, nieuwe leden, insteltijd, overgangsperiode",
    fam_org_sec_max_sessions:
      "sessielimiet, maximaal aantal sessies, apparaten per lid",
    fam_org_sec_auto_signout:
      "automatisch afmelden, sessie-time-out, inactiviteit",
    referral_program:
      "verwijzing, doorverwijzen, vrienden uitnodigen, code delen, verwijzingsprogramma",
    add_storage: "opslag kopen, extra opslag, meer ruimte, opslaguitbreiding",
    storage: "opslag, ruimte, quotum, schijf, gebruik",
    available_plans: "abonnementen, prijzen, upgraden, niveaus",
    compare_plans:
      "abonnementen vergelijken, prijzen, functies per abonnement, upgraden",
    common_contact_support:
      "support, hulp, contact, vraag over facturering, klantenservice",
    blocked_senders_title:
      "blokkeren, blokkeerlijst, zwarte lijst, afzender verbannen, geblokkeerde adressen",
    bridge_installations:
      "Bridge-apparaten, installaties, gekoppeld, Bridge intrekken",
    bridge_support_title:
      "hulp bij Bridge, hulp bij instellen, problemen oplossen",
    categories_title: "categorieën, tabbladen, inbox-tabbladen, sorteren",
    default_sender_group: "verzenden, van-adres, afzender",
    compose_defaults_title: "opmaak, standaardopmaak, opstelstijl",
    plain_text_compose_label:
      "platte tekst, opgemaakte tekst, html, opmaak, opstellen",
    compose_default_font_size:
      "lettergrootte, tekstgrootte, opstellen, standaardlettertype",
    compose_default_font_color:
      "letterkleur, tekstkleur, opstellen, standaardkleur",
    compose_spellcheck:
      "spelling, spellingcontrole, rode onderstreping, typfouten",
    reply_include_quoted:
      "citaat, geciteerde tekst, oorspronkelijk bericht, beantwoorden",
    reply_prefix_subject:
      "re, onderwerpvoorvoegsel, antwoordonderwerp, Re: toevoegen",
    default_sender_title:
      "standaardafzender, van-adres, verzenden als, alias, identiteit",
    display_address_title:
      "weergaveadres, getoond adres, accountadres, eigen domein, alias",
    build_info: "versie, build, release, buildnummer",
    session_account: "sessie, account-id, debugsessie",
    performance: "prestaties, geheugen, snelheid, statistieken",
    actions: "ontwikkelaarsacties, cache wissen, resetten, debug",
    alias_tab_domains: "domeinen, eigen domein, aangepast domein",
    domain_purchase_purchased_label:
      "gekochte domeinen, aangeschafte domeinen, geregistreerde domeinen",
    encryption_behavior:
      "versleuteling, PGP, OpenPGP, e2ee, end-to-end versleuteling",
    auto_discover_keys_title:
      "WKD, DANE, sleutelserver, sleutel opzoeken, sleutels ontvanger",
    encrypt_by_default_title:
      "altijd versleutelen, PGP, automatisch versleutelen",
    require_encryption_title:
      "versleuteling verplichten, onversleuteld blokkeren, PGP afdwingen",
    show_encryption_indicators_title:
      "slotje, versleuteld badge, indicator, versleutelingsindicator",
    publish_keys_wkd_title:
      "WKD, web key directory, sleutel publiceren, openbare sleutel",
    alias_pgp_title:
      "alias, PGP, handtekening, ondertekenen, openbare sleutel, sleutel delen",
    keyserver_addresses_title:
      "sleutelserver, adressen publiceren, adressen openbare sleutel",
    key_fingerprint: "vingerafdruk, verificatiecode, sleutel-id",
    external_key_algorithm: "algoritme, rsa, ecc, curve25519",
    external_key_expiry:
      "verloopdatum, vervaldatum, verloopt, geldigheid sleutel",
    external_key_title:
      "PGP, OpenPGP, gpg, sleutel importeren, eigen sleutel, externe sleutel, privésleutel",
    external_key_your_key: "geïmporteerde sleutel, PGP-sleutel, eigen sleutel",
    external_key_publish_label:
      "sleutel publiceren, externe afzenders, WKD, openbare sleutel",
    encryption_keys:
      "sleutels, versleutelingssleutels, PGP-sleutels, sleutelpaar",
    your_encryption_key: "PGP-sleutel, OpenPGP, openbare sleutel, vingerafdruk",
    export_step_scope_title:
      "exportbereik, wat exporteren, gegevens selecteren",
    export_scope_settings_title:
      "instellingen exporteren, regels exporteren, back-up instellingen",
    export_security_section_title:
      "verificatie, identiteit bevestigen, exportbeveiliging",
    export_security_password_row_title: "wachtwoord, 2FA, export verifiëren",
    support_email_label: "e-mailsupport, contact, hulp, supportadres",
    support_help_label:
      "helpcentrum, veelgestelde vragen, handleidingen, documentatie, kennisbank",
    support_status_label:
      "status, storing, uitval, servicestatus, beschikbaarheid",
    support_security_label:
      "beveiligingsmelding, kwetsbaarheid, bug bounty, verantwoorde openbaarmaking",
    folder_retention_title:
      "map automatisch opschonen, bewaartermijn, automatisch verwijderen, map opschonen, oude e-mails verwijderen",
    mail_rules_templates_button:
      "regelsjablonen, vooraf ingestelde regels, voorbeelden, sjablonen",
    ghost_aliases_title:
      "spookmodus, wegwerpadres, tijdelijk e-mailadres, wegwerp",
    import_emails_title:
      "importeren, overzetten, mail verplaatsen, e-mail overdragen",
    connected_accounts_title:
      "verbonden accounts, gekoppelde accounts, externe mailbox",
    mail_rules_script:
      "sieve, filterscript, filters importeren, filters exporteren",
    recent_imports: "importgeschiedenis, eerdere imports, importstatus",
    import_how_it_works: "hulp bij importeren, hoe importeren werkt",
    regroup_conversations_title:
      "hergroeperen, gesprekken, threads, antwoorden groeperen",
    regroup_conversations_label:
      "hergroeperen, gesprekken samenvoegen, geïmporteerde e-mail",
    mail_rules_title: "filters, regels, mailregels, ordenen, automatisering",
    notifications: "meldingen, waarschuwingen, notificaties",
    desktop: "bureaubladmeldingen, browsermeldingen, systeemmeldingen",
    push: "pushmeldingen, mobiele meldingen, telefoonmeldingen",
    events: "gebeurtenissen, meldingsgebeurtenissen, waarover melden",
    product_updates: "nieuws, aankondigingen, versie-informatie, productnieuws",
    special_offers: "aanbiedingen, deals, kortingen, promoties, marketing",
    quiet_hours: "niet storen, stille uren, stilte, planning, meldingen dempen",
    enable_quiet_hours: "niet storen, stille uren, stilte, dempen",
    referral_your_discount: "korting, verwijzingskorting, besparing",
    affiliate_program:
      "affiliate, partner, commissie, verdienen, partnerprogramma",
    referral_claim_title:
      "uitnodigingscode, verwijzing claimen, code inwisselen",
    send_referral_to_contacts:
      "contacten mailen, contacten uitnodigen, verwijzing delen",
    referral_how_it_works: "hoe verwijzingen werken, hulp bij verwijzingen",
    referral_rewards: "beloningen, bonus, gratis opslag, verdienen",
    referral_history:
      "verwijzingsgeschiedenis, uitgenodigde vrienden, eerdere verwijzingen",
    account_recovery_title:
      "herstel, account herstellen, wachtwoord vergeten, herstelmethoden",
    common_recover_data_title:
      "gegevens herstellen, vergrendelde gegevens, oude mail ontgrendelen",
    app_lock_pin:
      "PIN, appvergrendeling, app vergrendelen, pincode, toegangscode",
    basics_section_title: "basis, wachtwoord, accountbeveiliging",
    duress_pin: "paniek-PIN, nep-PIN, dwang, noodcode",
    security_keys:
      "YubiKey, FIDO, webauthn, passkey, hardwaresleutel, beveiligingssleutel",
    password:
      "wachtwoord, wachtwoord wijzigen, wachtwoord resetten, wachtwoordzin",
    browsers_and_devices: "sessies, apparaten, browsers, aangemeld, afmelden",
    trusted_2fa_title:
      "vertrouwde apparaten, apparaat onthouden, 2FA overslaan",
    authenticator_app:
      "2FA, tweestapsverificatie, otp, totp, authenticator, mfa",
    login_alerts_sessions_title:
      "inlogmeldingen, sessies, aanmeldwaarschuwingen",
    recent_sign_ins:
      "aanmeldgeschiedenis, inloggeschiedenis, recente aanmeldingen",
    forward_secrecy: "forward secrecy, ratchet, sleutelrotatie, pfs",
    tracking_protection_title:
      "tracker, tracking, spionagepixel, privacy, trackingbescherming",
    images_section_title:
      "afbeeldingen, externe afbeeldingen, plaatjes, afbeeldingen laden",
    trusted_image_domains_label:
      "vertrouwde domeinen, afbeeldingen altijd laden, toegestane domeinen, uitzonderingen voor afbeeldingen",
    block_remote_images_label:
      "externe afbeeldingen, afbeeldingen laden, afbeeldingen blokkeren",
    html_content_section_title: "html, opgemaakte inhoud, stijlen, lettertypen",
    error_reports_title: "crashrapporten, telemetrie, diagnose, foutrapporten",
    vanguard_title:
      "Vanguard, vergrendeling, geavanceerde bescherming, lockdown",
    email_signature_title:
      "handtekening, afsluiting, voettekst, e-mailhandtekening",
    show_badges_in_signature: "badge, handtekeningbadge, insigne",
    signature_placement:
      "handtekeningpositie, boven citaat, onder citaat, plaatsing",
    show_signature_separator:
      "scheidingsteken, streepjes, handtekeningregel, scheidingslijn",
    show_aster_branding: "watermerk, branding, verzonden met Aster, voettekst",
    sound: "geluid, audio, belgeluid, volume",
    storage_breakdown_title: "opslaggebruik, wat neemt ruimte in, verdeling",
    storage_capacity_title: "capaciteit, quotum, opslaglimiet, ruimte",
    desktop_bridge_upgrade_title:
      "Bridge, mailprogramma, IMAP, SMTP, desktopclient",
    desktop_bridge_title: "Bridge, mailprogramma, IMAP, SMTP, desktopclient",
    updates: "updates, nieuwe versie, app bijwerken",
    updates_auto_label:
      "automatisch bijwerken, automatische updates, updates automatisch zoeken",
    vacation_reply_title:
      "automatisch antwoord, afwezigheidsbericht, buiten kantoor, afwezig, autoreply, vakantie",
    build: "versie, build, buildnummer, release",
    auth_privacy_policy: "privacybeleid, gegevensbeleid, juridisch",
    auth_terms_of_service:
      "voorwaarden, servicevoorwaarden, gebruiksvoorwaarden, juridisch",
    screener_title:
      "afzenderfilter, nieuwe afzenders, onbekende afzenders, eerste e-mail",
    screener_hold: "e-mail vasthouden, quarantaine, afzenders goedkeuren",
    screener_scope: "aliassen, adressen, welke adressen",
    screener_undecided: "automatisch verwijderen, verlopen, opruimen",
    screener_notify: "melding nieuwe afzender, waarschuwing",
    screener_bypass_title: "filter overslaan, vertrouwd, uitzonderingen",
    screener_bypass_contacts: "adresboek, bekenden",
    screener_bypass_sent_to: "verzonden e-mail, uitgaand",
    screener_bypass_replies: "antwoord, gesprek, draad",
    screener_bypass_allowlist: "whitelist, veilige afzenders",
    screener_decisions_title:
      "toelaten, geblokkeerde afzenders, beslissing wijzigen",
  },
  plan_pricing: {
    title: "Eén abonnement voor heel Aster",
    subtitle:
      "Elk abonnement bevat end-to-end versleutelde e-mail en agenda, en elk betaald abonnement heeft 30 dagen geld-terug-garantie.",
    tabs_label: "Type abonnement",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Factureringsperiode",
    monthly: "Maandelijks",
    annual: "Jaarlijks",
    save_note: "Bespaar tot {{ percent }}% als je per jaar betaalt",
    most_popular: "Populairst",
    free_no_card: "Altijd gratis. Geen betaalkaart nodig.",
    per_month_annual: "per maand, {{ amount }} per jaar gefactureerd",
    per_month_monthly: "per maand, maandelijks gefactureerd",
    save_per_year: "Je bespaart {{ amount }} per jaar",
    save_if_annual: "Bespaar {{ amount }} met jaarlijkse facturering",
    cta_free: "Gratis beginnen",
    cta_plan: "{{ plan }} nemen",
    card_guarantee: "30 dagen geld-terug-garantie",
    apps_label: "Inbegrepen apps",
    list_first: "{{ plan }} bevat:",
    list_next: "Alles van {{ plan }}, plus:",
    up_to: "Tot {{ number }}",
    unlimited: "Onbeperkt",
    storage: "versleutelde opslag",
    shared_storage: "gedeelde opslag",
    accounts: "aparte accounts",
    alias_one: "e-mailalias",
    aliases: "e-mailaliassen",
    domain_one: "eigen domein",
    domains: "eigen domeinen",
    external_account_one: "gekoppeld e-mailaccount",
    external_accounts: "gekoppelde e-mailaccounts",
    folders: "mappen, labels en e-mailregels",
    attachments: "bijlagen",
    calendar_one_booking: "agenda's en 1 boekingspagina",
    calendar_bookings: "agenda's en {{ booking }} boekingspagina's",
    privacy: "End-to-end versleuteling en blokkering van trackers",
    bridge: "Gebruik je Aster-adres in andere e-mailapps",
    vanguard: "Aster Vanguard-appvergrendeling en Lockdown-modus",
    display_address: "Domein of alias als hoofdadres",
    family_aliases: "Gedeelde familie-aliassen",
    notes_line:
      "Prijzen zijn in Amerikaanse dollars. Je eerste betaalde abonnement heeft 30 dagen geld-terug-garantie, en je kunt op elk moment opzeggen.",
    compare_all: "Alle functies vergelijken",
    discounts_line:
      "Studenten en journalisten krijgen na verificatie 12 maanden lang 30% korting op Star, Nova en Supernova.",
    discounts_link: "Kijk of je in aanmerking komt",
    shared_line:
      "Als je een abonnement wilt delen, kies je Duo voor twee personen of Family voor maximaal zes.",
    shared_link: "Duo en Family vergelijken",
  },
};
