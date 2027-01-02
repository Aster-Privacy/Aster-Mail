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

export const it = {
  common: {
    safety_number_compare: "Confronta i numeri di sicurezza",
    safety_number_section_title: "Crittografia",
    safety_number: "Numero di sicurezza",
    safety_number_not_verified: "Non verificato",
    safety_number_verified: "Verificato",
    safety_number_status_changed: "Cambiato",
    safety_number_changed: "Il numero di sicurezza è cambiato",
    safety_number_description:
      "Per assicurarti che solo {{name}} possa leggere la tua posta crittografata, confronta questi numeri con quelli sul dispositivo di {{name}}, di persona o durante una chiamata.",
    safety_number_changed_description:
      "Le chiavi di crittografia di {{name}} sono cambiate. La tua posta è ancora crittografata. Per assicurarti che nessun altro abbia le chiavi di {{name}}, confronta di nuovo i numeri di sicurezza.",
    safety_number_unavailable:
      "Il numero di sicurezza non è disponibile al momento. Riprova più tardi.",
    safety_number_copy: "Copia numero",
    safety_number_mark_verified: "Segna come verificato",
    safety_number_clear: "Rimuovi verifica",
    safety_number_record_unreadable:
      "La verifica salvata per questo contatto non può essere letta su questo dispositivo. Rimuovila, poi confronta di nuovo il numero di sicurezza.",
    safety_number_save_failed: "La verifica non è stata salvata. Riprova.",
    safety_number_check_again: "Controlla di nuovo",
    safety_number_unchecked_description:
      "Aster non può confermare la chiave di crittografia di {{name}} in base al controllo precedente. Per mantenere {{name}} come verificato, confronta di nuovo i numeri di sicurezza.",
    safety_number_unchecked_send_title:
      "Confrontare prima i numeri di sicurezza?",
    safety_number_unchecked_send_description:
      "Aster non può confermare la chiave di crittografia di {{name}} in base al controllo precedente. Se invii questo messaggio senza confrontare, {{name}} resta non verificato e Aster te lo chiederà di nuovo la prossima volta.",
    safety_number_send_once: "Invia questo messaggio",
    safety_number_unbound_remove:
      "Aster non riesce ad associare l’attuale chiave di crittografia di {{name}} al suo account, quindi non puoi verificarla. Per non ricevere più la richiesta di confronto, rimuovi la verifica.",
    safety_number_unbound:
      "Non puoi ancora verificare questo numero di sicurezza perché le chiavi di crittografia di questo contatto non corrispondono al suo account. Inviagli un messaggio, poi riprova.",
    couldnt_load: "Impossibile caricare.",
    try_again_action: "Riprova",
    merge_primary_label: "Principale",
    merge_make_primary: "Rendi principale",
    merge_primary_description:
      "Il contatto principale mantiene i suoi dati e riceve tutti gli indirizzi email. Gli altri contatti finiscono nel cestino.",
    add_group: "Aggiungi gruppo",
    add_new_group: "Nuovo gruppo",
    add_to_group: "Aggiungi al gruppo",
    added_to_group: "Aggiunto al gruppo",
    bulk_create_hint:
      "Aggiungi un contatto per riga. Per salvare un indirizzo email insieme a un nome, scrivi l’indirizzo tra parentesi angolari.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} pronti da creare",
    change_history: "Cronologia delle modifiche",
    change_photo: "Cambia foto",
    contact_change_undone: "Modifica annullata",
    contact_moved_to_trash: "Contatto spostato nel cestino",
    contact_restored: "Contatto ripristinato",
    contacts_created: "{{count}} contatti creati",
    contacts_created_one: "{{count}} contatto creato",
    contacts_exported: "Contatti esportati",
    contacts_merged: "Contatti uniti",
    contacts_moved_to_trash: "Contatti spostati nel cestino",
    contacts_updated_stat: "Aggiornati",
    create_contact: "Crea contatto",
    create_multiple_contacts: "Crea più contatti",
    delete_contacts: "Elimina contatti",
    delete_group: "Elimina gruppo",
    deselect_contact: "Deseleziona contatto",
    duplicates_found: "Duplicati trovati",
    email_group: "Scrivi al gruppo",
    export_selection_vcf: "Esporta come vCard",
    frequent_contacts: "Frequenti",
    frequent_contacts_hint: "I contatti a cui scrivi più spesso compaiono qui.",
    group_contact_count: "{{count}} contatti",
    group_contact_count_one: "{{count}} contatto",
    group_member_count: "{{count}} membri",
    group_member_count_one: "{{count}} membro",
    group_created: "Gruppo creato",
    group_deleted: "Gruppo eliminato",
    open_group_label: "Apri il gruppo {{name}}, {{count}}",
    add_members: "Aggiungi membri",
    add_members_count: "Aggiungi {{count}}",
    add_members_title: "Aggiungi membri a {{name}}",
    add_members_none_left: "Tutti i contatti sono già in questo gruppo.",
    edit_group: "Modifica gruppo",
    group_empty_add_hint:
      "Per aggiungere contatti a questo gruppo, scegli Aggiungi membri.",
    group_members_label: "Membri di {{name}}",
    group_empty_title: "Nessun contatto in questo gruppo",
    group_name: "Nome del gruppo",
    groups: "Gruppi",
    import_add_to_group: "Aggiungi i contatti importati a un gruppo",
    import_clear_all: "Cancella tutto",
    import_no_group: "Nessun gruppo",
    import_select_all: "Seleziona tutto",
    import_selected_count: "{{selected}} di {{total}} selezionati",
    manage_contacts: "Gestisci contatti",
    merge: "Unisci",
    merge_and_fix: "Unisci e correggi",
    merged_contact_preview: "Contatto unito",
    no_contact_changes: "Ancora nessuna modifica",
    no_contacts_in_trash: "Il cestino è vuoto",
    no_duplicates_found: "Nessun duplicato da correggere",
    no_email: "Nessun indirizzo email",
    no_frequent_contacts: "Ancora nessun contatto frequente",
    no_groups_yet: "Ancora nessun gruppo",
    no_other_contacts: "Nessun altro contatto",
    no_published_key: "Nessuna chiave pubblicata",
    security_center: "Centro sicurezza",
    open_contacts: "Apri Contatti",
    other_contacts: "Altri",
    other_contacts_hint:
      "Gli indirizzi salvati dai tuoi messaggi che non hanno ancora un nome compaiono qui.",
    print_contacts: "Stampa contatti",
    remove_from_group: "Rimuovi dal gruppo",
    removed_from_group: "Rimosso dal gruppo",
    review_duplicates: "Controlla i duplicati",
    review: "Controlla",
    add_to_favorites: "Aggiungi ai preferiti",
    remove_from_favorites: "Rimuovi dai preferiti",
    duplicates_found_hint:
      "Uniscili in modo che ogni persona abbia un solo contatto.",
    search_groups: "Cerca gruppi",
    select_contact: "Seleziona contatto",
    share_contact: "Condividi contatto",
    some_contacts_not_created: "Alcuni contatti non sono stati creati.",
    trash_days_left: "{{count}} giorni rimasti",
    trash_days_left_one: "{{count}} giorno rimasto",
    delete_folder_account_password: "Password dell'account",
    delete_folder_step_up_hint:
      "Questa cartella è protetta da password. Inserisca la password del suo account per eliminarla.",
    delete_folder_totp_code: "Codice di autenticazione a due fattori",
    delete_folder_purge_option: "Distruggi definitivamente la posta contenuta",
    delete_folder_purge_warning:
      "La posta eliminata definitivamente viene distrutta su ogni dispositivo e non può essere recuperata.",
    delete_folder_purge_acknowledge:
      "Capisco che questa posta non può essere recuperata.",
    delete_folder_purged_items:
      "Cartella eliminata e {count} messaggi distrutti definitivamente.",
    delete_folder_purged_items_one:
      "Cartella eliminata e {count} messaggio distrutto definitivamente.",
    delete_folder_deleted_no_purge:
      "Cartella eliminata. La posta al suo interno resta nel suo account.",
    delete_folder_password_required: "Inserisca la password del suo account.",
    delete_folder_totp_required:
      "Inserisca il codice di autenticazione a due fattori.",
    mail_key_upgrade_title: "Aggiornamento della posta salvata",
    mail_key_upgrade_running:
      "Aster Mail sta crittografando di nuovo i tuoi messaggi salvati con le tue chiavi attuali. Tieni aperta questa finestra fino al termine.",
    mail_key_upgrade_progress: "{count} messaggi controllati",
    mail_key_upgrade_progress_one: "{count} messaggio controllato",
    mail_key_upgrade_failed:
      "Aster Mail non è riuscito a completare l'aggiornamento dei messaggi salvati. La tua posta non è cambiata. Controlla la connessione e riprova.",
    mail_key_upgrade_retry: "Riprova",
    mail_key_upgrade_done_title:
      "Alcuni messaggi meno recenti non si possono aprire",
    mail_key_upgrade_skipped:
      "Non è stato ancora possibile aggiornare {count} messaggi.",
    mail_key_upgrade_skipped_one:
      "Non è stato ancora possibile aggiornare {count} messaggio.",
    mail_key_upgrade_unreadable:
      "Le tue chiavi attuali non possono aprire {count} messaggi meno recenti. Il resto della posta funziona come sempre e non è stato eliminato nulla. Per aprire questi messaggi, recupera i tuoi dati con un codice di recupero, una password precedente o un file di chiave.",
    mail_key_upgrade_unreadable_one:
      "Le tue chiavi attuali non possono aprire {count} messaggio meno recente. Il resto della posta funziona come sempre e non è stato eliminato nulla. Per aprire questo messaggio, recupera i tuoi dati con un codice di recupero, una password precedente o un file di chiave.",
    mail_key_upgrade_unreadable_info_title:
      "Perché alcuni messaggi sono bloccati",
    mail_key_upgrade_unreadable_info:
      "Aster Mail cifra la tua posta con chiavi che appartengono al tuo account. Dopo una modifica della password o un recupero dell'account, i messaggi meno recenti possono richiedere ancora una chiave precedente. Quando recuperi i tuoi dati, quella chiave viene aggiunta di nuovo. Se riesci ad aprire tutti i messaggi, puoi chiudere questa finestra.",
    delete_folder_verification_failed:
      "Controlli password e codice, poi riprovi.",
    qr_code: "Codice QR",
    profile_picture_removed: "Immagine del profilo rimossa",
    failed_remove_profile_picture:
      "Impossibile rimuovere la tua immagine del profilo. Riprova.",
    remove_photo: "Rimuovi foto",
    profile_picture_title: "Cambia immagine del profilo",
    profile_picture_gallery: "Scegli dalla galleria",
    profile_picture_gallery_hint: "Scegli uno degli sfondi di Aster",
    profile_picture_upload: "Carica dal dispositivo",
    profile_picture_upload_hint: "JPEG, PNG o WebP, fino a 5 MB",
    profile_picture_gallery_failed:
      "La galleria non si è caricata. Controlla la connessione e riprova.",
    profile_picture_categories: "Categorie della galleria",
    profile_picture_cat_all: "Tutto",
    profile_picture_cat_space: "Spazio",
    profile_picture_cat_night_sky: "Cielo notturno",
    profile_picture_cat_water: "Acqua",
    profile_picture_cat_planets: "Pianeti",
    profile_picture_cat_landscapes: "Paesaggi",
    profile_picture_cat_forest: "Foresta",
    profile_picture_cat_cities: "Città",
    profile_picture_cat_aurora: "Aurora",
    profile_picture_cat_mountains: "Montagne",
    profile_picture_cat_ocean: "Oceano",
    profile_picture_cat_desert: "Deserto",
    profile_picture_credit: "Foto: {{credit}}. Ritagliata e ridimensionata.",
    toggle_alias: "Abilita o disabilita questo alias",
    enter_passphrase: "Inserisci la tua passphrase",
    app_name: "Aster Mail",
    loading_stuck: "Questo sta richiedendo più tempo del solito",
    boot_failed_title: "Impossibile caricare Aster Mail",
    boot_failed_text: "Controlla la connessione e riprova.",
    boot_clear_cache: "Svuota la cache e ricarica",
    reload_page: "Ricarica",
    loading: "Caricamento...",
    save: "Salva",
    cancel: "Annulla",
    delete: "Elimina",
    edit: "Modifica",
    create: "Crea",
    search: "Cerca",
    close: "Chiudi",
    confirm: "Conferma",
    contact_support: "Contatta l'assistenza",
    back: "Indietro",
    next: "Avanti",
    previous: "Precedente",
    done: "Fatto",
    yes: "Sì",
    no: "No",
    ok: "OK",
    retry: "Riprova",
    learn_more: "Scopri di più",
    refresh: "Aggiorna",
    copy: "Copia",
    copied: "Copiato",
    inactive: "Inattivo",
    download: "Scarica",
    upload: "Carica",
    unsupported_image_type:
      "Questo tipo di file non è supportato. Salva l'immagine come PNG, JPEG, WebP o GIF e riprova.",
    csv_too_large:
      "Questo CSV ha più di 10.000 righe. Per importarle tutte, suddividilo in file più piccoli e importali uno alla volta.",
    export: "Esporta",
    import: "Importa",
    select_all: "Seleziona tutto",
    deselect_all: "Deseleziona tutto",
    no_results: "Nessun risultato trovato",
    show_more: "Mostra di più",
    show_less: "Mostra di meno",
    contacts: "Contatti",
    send_feedback_to_aster: "Invia un feedback ad Aster",
    folders: "Cartelle",
    add_to_folders: "Aggiungi alle cartelle",
    more: "Altro",
    less: "Meno",
    mail: "Posta",
    labels: "Etichette",
    no_folders_yet: "Nessuna cartella ancora",
    no_labels_yet: "Nessuna etichetta ancora",
    label_unable_to_decrypt: "Impossibile decifrare",
    aliases: "Alias",
    no_aliases_yet: "Nessun alias ancora",
    storage_used: "Spazio utilizzato",
    storage_under_one_percent: "<1%",
    buy_more_storage: "Acquista più spazio",
    upgrade: "Aggiorna",
    of: "di",
    page: "Pagina",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "App di Aster",
    app_name_mail: "Posta",
    app_name_calendar: "Calendario",
    app_current_tip: "{{app}} (Attuale)",
    app_description_mail: "Email con crittografia end-to-end",
    app_you_are_here: "Sei qui",
    app_description_calendar: "Calendario con crittografia end-to-end",
    app_description_domains: "Buy and manage your domains",
    aster_account: "Il mio account Aster",
    signs_in_as: "Indirizzo Aster: {{email}}",
    workspace_title: "Spazio di lavoro di {{name}} | Aster Mail",
    create_folder: "Crea cartella",
    create_label: "Crea etichetta",
    more_folders: "{{count}} altre cartelle",
    more_labels: "{{count}} altre etichette",
    saved: "Salvato",
    settings_not_saved: "Non salvato",
    saving: "Salvataggio...",
    save_failed:
      "Le sue modifiche non sono state salvate. Controlli la connessione e riprovi. La versione precedente è ancora disponibile.",
    searching: "Ricerca in corso...",
    update: "Aggiorna",
    add: "Aggiungi",
    block: "Blocca",
    resend: "Reinvia",
    verified: "Verificato",
    not_verified: "Non verificato",
    reset_all_settings: "Ripristina tutte le impostazioni",
    restore_defaults_description:
      "Ripristina tutte le preferenze ai valori predefiniti",
    reset_confirm_message:
      "Ripristinare tutte le impostazioni? Tutte le tue preferenze torneranno ai valori predefiniti.",
    all_settings_reset:
      "Tutte le impostazioni ripristinate ai valori predefiniti",
    delete_account: "Elimina account",
    erase_all_data: "Cancella tutti i tuoi contenuti e dati in modo permanente",
    display_name_visible:
      "Il nome che gli altri nel tuo spazio di lavoro vedranno",
    inactivity_window: "Periodo di inattività",
    inactivity_window_description:
      "Gli account gratuiti inattivi per questo numero di mesi verranno eliminati definitivamente. Gli avvisi arrivano nella tua posta Aster e all’e-mail di recupero.",
    inactivity_window_info_title: "Come funziona la politica di inattività",
    inactivity_window_info_description:
      "Se il tuo account non registra attività per il periodo impostato, viene eliminato definitivamente insieme a tutti i tuoi dati. Per attività si intende l'accesso da qualsiasi client: web, desktop, mobile o Bridge. Riceverai email di avviso dopo {{first}}, {{second}} e {{final}} di inattività, inviate sia alla tua casella Aster sia alla tua email di recupero. Gli abbonati a pagamento sono esenti da questa regola.",
    inactivity_window_step_up_description:
      "Per sicurezza, conferma la password per cambiare il periodo di inattività.",
    inactivity_window_months: "{{n}} mesi",
    inactivity_window_saved: "Periodo di inattività aggiornato",
    recovery_email: "Indirizzo email di recupero",
    recovery_email_description:
      "Questa è l'email utilizzata per recuperare il tuo account",
    recovery_email_modal_description:
      "Questa email verrà utilizzata per recuperare il tuo account in caso di perdita dell'accesso.",
    recovery_email_readable_notice:
      "Per inviare messaggi di verifica e di reimpostazione della password a questo indirizzo, Aster Mail ne conserva una copia leggibile sul server.",
    enter_recovery_email: "Inserisci email di recupero",
    enter_valid_email: "Inserisci un'email valida",
    failed_to_save:
      "Le sue modifiche non sono state salvate. Controlli la connessione e riprovi. La versione precedente è ancora disponibile.",
    verification_sent:
      "Email di verifica inviata a {{email}}. Controlla la tua casella di posta e clicca sul link per verificare.",
    verification_email_sent: "Email di verifica inviata",
    failed_verification_email:
      "Impossibile inviare l'email di verifica. Riprovi tra qualche istante. Il suo account non è stato modificato.",
    profile_picture_updated: "Immagine del profilo aggiornata",
    failed_save_profile_picture:
      "La nuova immagine del profilo non è stata salvata. Riprova. È ancora visibile l'immagine precedente.",
    failed_upload_image: "Riprova.",
    valid_image_error:
      "Questo file non è un'immagine supportata. Usa un file JPEG, PNG o WebP.",
    image_size_error:
      "Questa immagine supera il limite di 5 MB. Usa un'immagine più piccola o compressa.",
    recovery_conflict:
      "Questo indirizzo protegge già il massimo di 20 account Aster. Usa un altro indirizzo.",
    copied_to_clipboard: "Copiato negli appunti",
    address_copied_to_clipboard: "Indirizzo copiato negli appunti",
    offline: "Offline",
    offline_features_limited:
      "Lei è offline in questo momento. Alcune funzionalità non funzioneranno finché non si riconnetterà.",
    back_online: "Di nuovo online",
    dont_ask_again: "Non chiedere di nuovo",
    enable: "Attiva",
    test: "Prova",
    preview: "Anteprima",
    general: "Generale",
    name: "Nome",
    description: "Descrizione",
    color: "Colore",
    rename: "Rinomina",
    remove: "Rimuovi",
    apply: "Applica",
    manage: "Gestisci",
    undo: "Annulla",
    undo_all: "Annulla tutte ({count})",
    send_now: "Invia adesso",
    create_subfolder: "Crea sottocartella",
    mute_notifications: "Silenzia notifiche",
    unmute_notifications: "Riattiva notifiche",
    notifications_muted: "Notifiche disattivate",
    remove_lock: "Rimuovi blocco",
    lock: "Blocca",
    folder_password_settings: "Impostazioni password",
    lock_all_folders: "Blocca tutte le cartelle protette",
    lock_all_folders_description:
      "Blocca tutte le cartelle protette attualmente sbloccate",
    folder_locked_notice: "Cartella bloccata",
    folders_locked_notice: "Cartelle protette bloccate",
    change_color: "Cambia colore",
    delete_folder: "Elimina cartella",
    edit_reschedule: "Modifica e riprogramma",
    reschedule: "Riprogramma",
    send_time_updated: "Orario di invio aggiornato",
    cancel_scheduled: "Annulla programmazione",
    unlock_folder: "Sblocca cartella",
    lock_folder: "Blocca cartella",
    extra_protection_layer: "Password della cartella",
    lock_folder_description:
      "Ti servirà questa password per aprire la cartella. Le email al suo interno mantengono la stessa crittografia delle altre.",
    unlock_folder_description:
      "Questa operazione rimuove la password della cartella. Le email al suo interno mantengono la stessa crittografia.",
    lock_extra_security:
      "Puoi rimuovere la password in qualsiasi momento.",
    rename_folder: "Rinomina cartella",
    rename_folder_description: "Inserisci un nuovo nome per questa cartella",
    folder_name: "Nome cartella",
    move_folder: "Sposta cartella",
    move_folder_description: "Scegli una nuova cartella principale",
    select_parent_folder: "Seleziona cartella principale",
    top_level_no_parent: "Livello superiore (senza genitore)",
    parent_folder: "Cartella principale",
    create_sublabel: "Crea sottoetichetta",
    move_label: "Sposta etichetta",
    move_label_description:
      "Scegli una nuova etichetta principale per questa etichetta",
    select_parent_label: "Seleziona etichetta principale",
    parent_label: "Etichetta principale",
    no_parent_label: "Livello superiore (nessuna etichetta principale)",
    failed_to_move_label: "Questa etichetta non è stata spostata. Riprova.",
    label_delete_keeps_sublabels:
      "Le sottoetichette non vengono eliminate. Salgono di un livello.",
    move_up: "Sposta su",
    hide_from_sidebar: "Nascondi dalla barra laterale",
    show_in_sidebar: "Mostra nella barra laterale",
    hidden_from_sidebar: "Nascosto dalla barra laterale",
    alias_hidden_from_sidebar_toast: "Alias nascosto dalla barra laterale",
    alias_shown_in_sidebar_toast: "Alias mostrato nella barra laterale",
    aliases_all_hidden_from_sidebar:
      "Tutti i tuoi alias sono nascosti dalla barra laterale.",
    labels_sorted_a_to_z: "Etichette ordinate dalla A alla Z",
    move_down: "Sposta giù",
    sort_a_to_z: "Ordina dalla A alla Z",
    folders_sorted_a_to_z: "Cartelle ordinate dalla A alla Z",
    move_to: "Sposta in",
    change_folder_color: "Cambia colore cartella",
    select_a_color: "Seleziona un colore",
    delete_folder_warning:
      "La cartella verrà eliminata. Questa operazione non può essere annullata. Le email al suo interno restano nel suo account, ma non saranno più archiviate in questa cartella.",
    delete_folder_subfolders:
      " Le sottocartelle verranno spostate al livello superiore.",
    delete_folder_confirm: "Sei sicuro di voler eliminare la cartella",
    collapse_all: "Comprimi tutto",
    expand_all: "Espandi tutto",
    unsubscribed_successfully: "Iscrizione annullata con successo",
    unsubscribe_error_manual:
      "Impossibile annullare l'iscrizione al suo posto. Per annullarla sul sito del mittente, selezioni Apri link.",
    one_click_unsubscribe_available:
      "Annullamento iscrizione con un clic disponibile",
    email_unsubscribe_available:
      "Annullamento iscrizione via email disponibile",
    unsubscribe_link_available: "Link per annullare l'iscrizione disponibile",
    folder_name_too_long:
      "I nomi delle cartelle sono limitati a {{max}} caratteri. Usa un nome più breve.",
    folder_already_exists:
      "Ha già una cartella con questo nome. Scelga un altro nome.",
    label_name_too_long:
      "I nomi delle etichette sono limitati a {{max}} caratteri. Usa un nome più breve.",
    label_already_exists:
      "Ha già un'etichetta con questo nome. Scelga un altro nome.",
    saved_at_time: "Salvato alle {{ time }}",
    saved_on_date: "Salvato il {{ date }}",
    now: "Ora",
    new_message: "Nuovo messaggio",
    expand: "Espandi",
    collapse: "Comprimi",
    minimize: "Riduci",
    fullscreen: "Schermo intero",
    exit_fullscreen: "Esci da schermo intero",
    delete_draft: "Elimina bozza",
    remove_formatting: "Rimuovi formattazione",
    remove_formatting_warning:
      "Passando al testo semplice, tutta la formattazione di questa bozza verrà rimossa e non sarà possibile ripristinarla. Le altre sue bozze non sono interessate.",
    seconds: "secondi",
    password_protected: "Protetto da password",
    open_menu: "Apri menu",
    collapse_sidebar: "Comprimi barra laterale",
    expand_sidebar: "Espandi barra laterale",
    close_menu: "Chiudi menu",
    keyboard_shortcuts: "Scorciatoie da tastiera",
    skip_to_content: "Vai al contenuto principale",
    main_navigation: "Navigazione principale",
    enable_shortcuts: "Attiva scorciatoie",
    shortcuts_disabled_message:
      "Le scorciatoie da tastiera sono disattivate. Per usarle, attivale in Impostazioni > Accessibilità.",
    navigation: "Navigazione",
    actions: "Azioni",
    global: "Globale",
    search_emojis: "Cerca emoji...",
    skin_tone: "Tonalità della pelle",
    skin_tone_default: "Predefinita",
    skin_tone_light: "Chiara",
    skin_tone_medium_light: "Medio-chiara",
    skin_tone_medium: "Media",
    skin_tone_medium_dark: "Medio-scura",
    skin_tone_dark: "Scura",
    wrap: "Vai a capo",
    unwrap: "Annulla a capo",
    source_copied_to_clipboard: "Sorgente copiata negli appunti",
    phone: "Telefono",
    company: "Azienda",
    street: "Via",
    city: "Città",
    state_province: "Stato / Provincia",
    state: "Stato/Regione",
    country: "Paese",
    birthday: "Compleanno",
    birthday_month: "Mese",
    birthday_day: "Giorno",
    birthday_year_optional: "Anno (facoltativo)",
    notes: "Note",
    hide_notes: "Nascondi note",
    sender_note_load_failed: "La nota non è stata caricata.",
    sender_note_save_failed: "La nota non è stata salvata.",
    favorite: "Preferito",
    favorited: "Tra i preferiti",
    added_to_favorites: "Aggiunto ai preferiti",
    removed_from_favorites: "Rimosso dai preferiti",
    favorites: "Preferiti",
    has_email: "Ha email",
    has_phone: "Ha telefono",
    has_company: "Ha azienda",
    recently_added: "Aggiunti di recente",
    sort: "Ordina",
    delete_contact: "Elimina contatto",
    delete_selected_contacts: "Elimina contatti selezionati",
    search_contacts: "Cerca contatti...",
    later_today: "Più tardi oggi",
    tomorrow: "Domani",
    this_weekend: "Questo fine settimana",
    next_week: "Settimana prossima",
    next_month: "Mese prossimo",
    tomorrow_morning: "Domani mattina",
    in_one_hour: "Tra un'ora",
    tonight: "Stasera",
    tomorrow_afternoon: "Domani pomeriggio",
    monday_morning: "Lunedì mattina",
    search_senders: "Cerca mittenti...",
    no_senders_found: "Nessun mittente trovato",
    no_emails_to_process: "Nessuna email da elaborare",
    archive_emails_from_sender: "Archivia email dal mittente",
    delete_emails_from_sender: "Elimina email dal mittente",
    move_emails_from_sender: "Sposta email dal mittente",
    compose_new_email: "Componi nuova email",
    refresh_inbox: "Aggiorna posta in arrivo",
    inbox_refreshed: "Posta in arrivo aggiornata",
    upgrade_plan: "Aggiorna piano",
    alias_limit_reached: "Limite alias raggiunto",
    delete_alias: "Elimina alias",
    delete_domain: "Elimina dominio",
    delete_address: "Elimina indirizzo",
    copy_address: "Copia indirizzo",
    copy_value: "Copia valore",
    enter_password_prompt: "Inserisci password",
    two_fa_code_placeholder: "Codice 2FA a 6 cifre",
    export_private_key: "Esporta chiave privata",
    regenerate_recovery_codes: "Rigenera codici di recupero",
    search_index: "Indice di ricerca",
    deleting: "Eliminazione...",
    search_forwarding_rules: "Cerca regole di inoltro...",
    search_allowlist: "Cerca lista consentiti...",
    search_blocked_senders: "Cerca mittenti bloccati...",
    enter_email_to_block: "Inserisci indirizzo email da bloccare...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Verifica in corso...",
    continue: "Continua",
    processing: "Elaborazione...",
    action_cannot_be_undone: "Questa operazione non può essere annullata.",
    discard_changes_title: "Vuoi annullare le modifiche?",
    discard_changes_message:
      "Le modifiche non sono state salvate. Se chiudi ora, le perdi.",
    select_placeholder: "Seleziona...",
    processing_count: "Elaborazione {{completed}} di {{total}}...",
    add_to_contacts: "Aggiungi ai contatti",
    work: "Lavoro",
    personal: "Personale",
    family: "Famiglia",
    other: "Altro",
    basic: "Base",
    details: "Dettagli",
    address: "Indirizzo",
    social: "Social",
    photo: "Foto",
    files: "File",
    fields: "Campi",
    first_name: "Nome",
    last_name: "Cognome",
    email: "E-mail",
    job_title: "Titolo professionale",
    postal_code: "Codice postale",
    website: "Sito web",
    first_name_placeholder: "Mario",
    last_name_placeholder: "Rossi",
    middle_name: "Secondo nome",
    title: "Titolo",
    name_suffix: "Suffisso del nome",
    phonetic_first_name: "Nome fonetico",
    phonetic_middle_name: "Secondo nome fonetico",
    phonetic_last_name: "Cognome fonetico",
    nickname: "Soprannome",
    role: "Ruolo",
    department: "Reparto",
    comment: "Commento",
    pronouns: "Pronomi",
    dates: "Date",
    related_people: "Persone correlate",
    related_person: "Persona collegata",
    event: "Evento",
    instant_messenger: "Messaggistica istantanea",
    social_networks: "Social network",
    websites: "Siti web",
    instant_messengers: "Messaggistica istantanea",
    add_more: "Aggiungi un altro",
    hide: "Nascondi",
    username: "Nome utente",
    identity: "Identità",
    communication: "Comunicazione",
    web_security: "Web e sicurezza",
    type_home: "Casa",
    type_work: "Lavoro",
    type_other: "Altro",
    type_personal: "Personale",
    type_custom: "Personalizzato",
    custom_label: "Etichetta",
    share_as_text: "Condividi come testo",
    share_as_vcard: "Condividi come vCard",
    importing_progress: "Importazione di {{current}} su {{total}}",
    entry_type: "Tipo",
    add_address: "Aggiungi indirizzo",
    type_mobile: "Cellulare",
    type_fax: "Fax",
    type_pager: "Cercapersone",
    type_anniversary: "Anniversario",
    type_graduation: "Laurea",
    type_wedding: "Matrimonio",
    type_assistant: "Assistente",
    type_manager: "Responsabile",
    type_spouse: "Coniuge",
    type_partner: "Partner",
    type_child: "Figlio/a",
    type_parent: "Genitore",
    type_sibling: "Fratello/Sorella",
    type_friend: "Amico/a",
    type_relative: "Parente",
    type_mother: "Madre",
    type_father: "Padre",
    type_brother: "Fratello",
    type_sister: "Sorella",
    relations: "Relazioni",
    add_relation: "Aggiungi relazione",
    remove_relation: "Rimuovi relazione",
    relation_type: "Tipo di relazione",
    social_link_placeholder: "Link o nome utente",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Privato",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "email@esempio.com",
    phone_placeholder: "+39 333 123 4567",
    company_placeholder: "Azienda S.r.l.",
    job_title_placeholder: "Ingegnere del software",
    notes_placeholder: "Aggiungi note su questo contatto...",
    address_placeholder: "Via Roma 123",
    city_placeholder: "Roma",
    state_placeholder: "Lazio",
    postal_code_placeholder: "00100",
    country_placeholder: "Italia",
    website_placeholder: "https://esempio.com",
    delete_contact_confirmation:
      "Eliminare {{name}}? Questa azione non può essere annullata.",
    delete_contacts_confirmation:
      "Sei sicuro di voler eliminare {{count}} contatto/i? Questa azione non può essere annullata.",
    add_new_field_type: "Aggiungi nuovo tipo di campo",
    field_name_placeholder: "Nome del campo...",
    skip: "Salta",
    password_strength_weak: "Debole",
    password_strength_fair: "Discreta",
    password_strength_strong: "Forte",
    password_strength_very_secure: "Molto sicura",
    password_strength_very_secure_tip:
      "Your password is long and unique enough to resist guessing.",
    selected: "selezionato/i",
    are_you_sure: "Sei sicuro?",
    go_back: "Torna indietro",
    continue_anyway: "Continua comunque",
    set_as_default: "Imposta come predefinito",
    billing_alert_body:
      "Il tuo pagamento non è andato a buon fine. L'accesso sarà presto limitato.",
    billing_alert_body_days:
      "Il tuo pagamento non è andato a buon fine. L'accesso sarà limitato tra {{days}} giorni.",
    billing_alert_action: "Paga",
    billing_confirm_body:
      "La tua banca richiede che tu approvi il prossimo pagamento. Approvalo per mantenere attivo il tuo piano.",
    billing_confirm_action: "Approva pagamento",
    dismiss: "Ignora",
    web_sandbox_off_title:
      "I contenuti web vengono eseguiti senza la sandbox di sistema",
    web_sandbox_off_body:
      "Su questo computer Aster Mail non riesce ad avviare la sandbox bubblewrap, quindi i contenuti web vengono eseguiti senza. Per riattivarla, installi il pacchetto bubblewrap, consenta gli spazi dei nomi utente non privilegiati e riavvii Aster Mail.",
    load_content: "Carica",
    open_link: "Apri link",
    zoom_in: "Ingrandisci",
    zoom_out: "Riduci",
    zoom_to_fit: "Adatta alla finestra",
    no_icon: "Nessuna icona",
    icon_group_essentials: "Essenziali",
    icon_group_mail: "Posta",
    icon_group_money: "Denaro",
    icon_group_work: "Lavoro",
    icon_group_school: "Scuola",
    color_red: "Rosso",
    color_orange: "Arancione",
    color_amber: "Ambra",
    color_yellow: "Giallo",
    color_lime: "Lime",
    color_green: "Verde",
    color_emerald: "Smeraldo",
    color_teal: "Verde acqua",
    color_cyan: "Ciano",
    color_sky: "Celeste",
    color_blue: "Blu",
    color_indigo: "Indaco",
    color_violet: "Viola",
    color_purple: "Porpora",
    color_fuchsia: "Fucsia",
    color_pink: "Rosa",
    color_rose: "Rosa antico",
    color_custom: "Colore personalizzato",
    color_brightness: "Luminosità",
    color_hex: "Colore esadecimale",
    color_hex_invalid: "Inserisci un colore esadecimale come #3b82f6",
    tag_icon_tag: "Etichetta",
    tag_icon_folder: "Cartella",
    tag_icon_star: "Stella",
    tag_icon_bookmark: "Segnalibro",
    tag_icon_flag: "Bandiera",
    tag_icon_check: "Spunta",
    tag_icon_bell: "Campanello",
    tag_icon_heart: "Cuore",
    tag_icon_sparkles: "Scintille",
    tag_icon_fire: "Fuoco",
    tag_icon_bolt: "Fulmine",
    tag_icon_clock: "Orologio",
    tag_icon_info: "Info",
    tag_icon_warning: "Avviso",
    tag_icon_envelope: "Busta",
    tag_icon_at: "Chiocciola",
    tag_icon_chat: "Chat",
    tag_icon_send: "Invia",
    tag_icon_draft: "Bozza",
    tag_icon_document: "Documento",
    tag_icon_archive: "Archivio",
    tag_icon_trash: "Cestino",
    tag_icon_shield: "Scudo",
    tag_icon_lock: "Lucchetto",
    tag_icon_eye_slash: "Nascosto",
    tag_icon_currency: "Valuta",
    tag_icon_money: "Denaro",
    tag_icon_bank: "Banca",
    tag_icon_card: "Carta",
    tag_icon_wallet: "Portafoglio",
    tag_icon_receipt: "Ricevuta",
    tag_icon_chart: "Grafico",
    tag_icon_cart: "Carrello",
    tag_icon_gift: "Regalo",
    tag_icon_ticket: "Biglietto",
    tag_icon_crypto: "Cripto",
    tag_icon_briefcase: "Valigetta",
    tag_icon_building: "Edificio",
    tag_icon_user: "Persona",
    tag_icon_users: "Persone",
    tag_icon_calendar: "Calendario",
    tag_icon_clipboard: "Appunti",
    tag_icon_presentation: "Presentazione",
    tag_icon_trophy: "Trofeo",
    tag_icon_code: "Codice",
    tag_icon_key: "Chiave",
    tag_icon_link: "Collegamento",
    tag_icon_graduation: "Tocco di laurea",
    tag_icon_book: "Libro",
    tag_icon_pencil: "Matita",
    tag_icon_calculator: "Calcolatrice",
    tag_icon_beaker: "Becher",
    tag_icon_language: "Lingua",
    pronouns_placeholder: "lei, lui, loro",
    tag_icon_package: "Pacco",
    tag_icon_home: "Home",
    tag_icon_truck: "Camion",
    tag_icon_map_pin: "Segnaposto mappa",
    tag_icon_camera: "Fotocamera",
    tag_icon_music: "Musica",
    tag_icon_cloud: "Nuvola",
    tag_icon_sun: "Sole",
    tag_icon_moon: "Luna",
    tag_icon_globe: "Globo",
    tag_icon_phone: "Telefono",
    tag_icon_news: "Notizie",
    tag_icon_bulb: "Lampadina",
    tag_icon_tools: "Strumenti",
    tag_icon_ban: "Bloccato",
    icon_group_everyday: "Quotidiano",
    random: "Casuale",
    custom: "Personalizzato",
    standard: "Standard",
    host: "Host",
    value: "Valore",
    priority: "Priorità",
    instructions: "Istruzioni",
    tip: "Suggerimento",
    step_x_of_y: "Passaggio {{current}} di {{total}}",
    not_detected: "Non rilevato",
    navigate: "Naviga",
    commands_count: "{{count}} comandi",
    commands_count_one: "{{count}} comando",
    no_commands_found: "Nessun comando trovato",
    type_command_or_search: "Digita un comando o cerca...",
    failed_to_load_emails:
      "La sua casella non si è caricata. Trascini verso il basso per aggiornare o riprovi. La sua posta sul server è al sicuro.",
    no_emails_match_criteria: "Nessuna email corrisponde a questi criteri",
    failed_to_update_emails:
      "Queste modifiche non sono state salvate. Riprova. Le email non sono cambiate.",
    failed_to_archive_emails:
      "L'archiviazione non è stata completata. Riprova. Le email sono ancora nella posta in arrivo.",
    failed_to_unarchive_emails:
      "Lo spostamento nella posta in arrivo non è stato completato. Riprova. Le email sono ancora archiviate.",
    keyboard_shortcut_label: "Scorciatoia da tastiera: {shortcut}",
    something_went_wrong_try_again:
      "Si è verificato un problema. Riprova tra qualche istante.",
    something_went_wrong: "Si è verificato un errore.",
    unexpected_error_refresh:
      "Si è verificato un problema. Aggiorna la pagina per continuare.",
    unsupported_browser: "Browser non supportato.",
    unsupported_browser_detail: "Prova un altro browser.",
    try_again: "Riprova",
    view_status: "Visualizza stato",
    error_details: "Dettagli errore",
    unable_to_display_email:
      "Impossibile mostrare questa email in questo momento.",
    email_render_error:
      "Impossibile visualizzare questa email su questo dispositivo. Provi ad aprirla di nuovo o visualizzi il sorgente originale. La sua casella non è interessata.",
    unable_to_load_composer: "Il compositore non si è caricato.",
    composer_load_error:
      "Il compositore non si è caricato. Chiuda questa finestra e la riapra. La sua bozza è salvata.",
    enter_field_value: "Inserisci {{field}}...",
    no_matching_labels: "Nessuna etichetta corrispondente",
    and: "e",
    emails_marked_as_read: "{{count}} email contrassegnata/e come letta/e",
    emails_archived: "{{count}} email archiviata/e",
    emails_moved_to_trash: "{{count}} email spostata/e nel cestino",
    emails_starred: "{{count}} email contrassegnata/e come preferita/e",
    emails_unstarred: "{{count}} email rimossa/e dai preferiti",
    emails_permanently_deleted: "{{count}} email eliminata/e definitivamente",
    drafts_deleted: "{{count}} bozza/bozze eliminata/e definitivamente",
    spam_emails_moved_to_trash: "{{count}} email spam spostata/e nel cestino",
    trash_already_empty: "Il cestino è già vuoto",
    remaining: "rimanente/i",
    creating: "Creazione...",
    adding: "Aggiunta...",
    checking: "Verifica...",
    host_name: "Nome host",
    dns_required: "Obbligatorio",
    dns_recommended: "Consigliato",
    dns_required_tip:
      "Your domain needs this record for mail to work. Add it at your DNS provider, then verify.",
    dns_recommended_tip:
      "Optional. This record improves delivery and security, but mail works without it.",
    dns_check_txt_tip:
      "Proves you own the domain. Aster looks for this record to confirm it.",
    dns_check_mx_tip:
      "Sends incoming mail for your domain to Aster. Without it, you can't receive mail.",
    dns_check_spf_tip:
      "Lists the servers allowed to send mail for your domain, so it's less likely to land in spam.",
    dns_check_dkim_tip:
      "Adds a signature to your outgoing mail so recipients can tell it wasn't altered.",
    dns_check_dmarc_tip:
      "Tells recipients what to do with mail that fails SPF or DKIM checks.",
    dns_status_verified: "Verified",
    dns_status_warning: "Not set up yet",
    dns_status_failed: "Record missing",
    dns_status_verified_note: "Aster found this record and it is correct.",
    dns_status_warning_note:
      "Aster hasn't found this record yet. Add it at your DNS provider, then verify.",
    dns_status_failed_note:
      "This record worked before, but Aster can't find it now. Add it again at your DNS provider.",
    dns_caveat_mx_replaces_existing:
      "Questo sostituisce i record MX esistenti. Rimuovi i record MX del tuo vecchio provider di posta o i nuovi messaggi non arriveranno ad Aster.",
    dns_caveat_spf_single_record_other_senders:
      "Il tuo dominio può avere un solo record TXT che inizia con v=spf1. Se ne hai già uno, aggiungi {{include}} a quello invece di crearne un secondo.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Aggiungi questo per ultimo, dopo che SPF e DKIM risultano verificati. Pubblicarlo troppo presto puo far finire la tua posta nello spam.",
    dns_caveat_dkim_long_value:
      "Questo valore supera i 255 caratteri. Alcuni provider DNS, come Shopify, non accettano valori così lunghi. Se il tuo lo rifiuta, usa una chiave più corta.",
    dkim_short_key_button: "Usa una chiave più corta",
    dkim_short_key_confirm:
      "Aster sostituisce la chiave DKIM di questo dominio con una chiave a 1024 bit che rientra in 255 caratteri. Cambiano sia il nome sia il valore del record, quindi aggiungi il nuovo record presso il tuo provider DNS ed elimina quello vecchio.",
    dkim_short_key_confirm_button: "Sostituisci chiave",
    dkim_short_key_working: "Sostituzione della chiave",
    dkim_short_key_done:
      "Nuova chiave DKIM creata. Aggiungi il nuovo record presso il tuo provider DNS.",
    dkim_short_key_done_auto:
      "Nuova chiave DKIM creata e pubblicata nel tuo DNS.",
    dkim_short_key_wait: "Attendi qualche secondo, poi riprova.",
    dns_propagation_note:
      "Le modifiche DNS possono richiedere fino a 48 ore per propagarsi",
    post: "Pubblica",
    link_copied: "Link copiato negli appunti",
    invite_sent: "Invito inviato",
    sent_copy_missing: "Email inviata, ma non è stato possibile salvarne una copia nella cartella Posta inviata.",
    email_sent: "Email inviata.",
    undo_send_already_sent: "Annullamento non riuscito. Già inviato.",
    undo_send_failed: "Annullamento non riuscito. Riprova.",
    draft_saved_as_copy:
      "Questa bozza è stata modificata altrove, quindi il tuo testo è stato salvato come nuova bozza.",
    draft_held_for_account:
      "Questa bozza appartiene a un altro account. Torna a quell’account per salvarla.",
    undo_send_other_account:
      "Per annullare questo messaggio, torna all’account che lo ha inviato.",
    scheduled_edit_other_account:
      "Per modificare questo messaggio programmato, torna all'account che lo ha programmato.",
    undo_send_held_for_account:
      "Il messaggio non è stato inviato. Si riaprirà quando tornerai all’account che lo ha scritto.",
    send_now_other_account:
      "Per inviare ora questo messaggio, torna all’account che lo ha scritto.",
    draft_account_unknown:
      "Aster non riesce a capire a quale account appartiene questa bozza, quindi non è stata salvata. Copia il messaggio prima di chiuderlo.",
    send_reopened_on_switch:
      "Il messaggio non è stato inviato perché hai cambiato account. È di nuovo aperto, così puoi controllarlo e inviarlo.",
    send_lost_on_switch:
      "Un messaggio che stavi inviando è stato annullato quando hai cambiato account e Aster non è riuscito a riaprirlo.",
    undo_send_opens_in_mailbox:
      "Il tuo messaggio non è stato inviato. Aster lo riaprirà appena possibile.",
    send_kept_as_draft:
      "Il tuo messaggio non è stato inviato perché il cambio di account è ancora in corso. Resta aperto come bozza, così puoi inviarlo tra poco.",
    held_send_attachments_missing:
      "Il messaggio è di nuovo aperto, ma non è stato possibile conservare gli allegati. Aggiungili di nuovo prima di inviarlo.",
    undo_send_account_unknown:
      "Il messaggio non è stato inviato. Aster non riesce a capire a quale account appartiene, quindi non è stato possibile riaprirlo.",
    undo_send_failed_offline:
      "Annullamento non riuscito. Controlla la connessione.",
    undo_send_too_late:
      "Questo messaggio è già stato inviato e non può essere richiamato.",
    email_sent_successfully: "Email inviata con successo",
    scheduled_email_cancelled: "Email programmata annullata",
    scheduled_cancel_draft_failed:
      "Impossibile salvare una bozza, quindi questa email è ancora programmata. Riprova.",
    scheduled_discard_warning:
      "Impossibile salvare una bozza di questa email. Se la annulli senza salvarla, non potrai recuperarne il testo.",
    scheduled_cancel_without_saving: "Annulla senza salvare",
    scheduled_cancel_failed:
      "Questa email programmata non è stata annullata. Riprova.",
    scheduled_cancel_partial:
      "Alcune email programmate non sono state annullate. Riprova.",
    email_snoozed: "Email posticipata",
    email_unsnoozed: "Posticipazione email annullata",
    failed_to_snooze:
      "Impossibile posticipare questa email. Riprova. È ancora nella posta in arrivo.",
    failed_to_unsnooze:
      "Questa email non è tornata nella posta in arrivo. Riprova.",
    conversation_moved_to_trash: "Conversazione spostata nel cestino",
    conversation_archived: "Conversazione archiviata",
    conversation_marked_as_spam: "Conversazione contrassegnata come spam",
    failed_to_mark_as_spam:
      "Questa email non è stata spostata nello spam. Riprova.",
    failed_to_snooze_conversations:
      "Impossibile posticipare queste conversazioni. Riprova.",
    marked_as_read_toast: "Contrassegnata come letta",
    marked_as_unread_toast: "Contrassegnata come non letta",
    email_permanently_deleted: "Email eliminata definitivamente",
    pinned_toast: "Fissata in alto",
    unpinned_toast: "Rimossa dall'alto",
    starred_toast: "Aggiunta ai preferiti",
    unstarred_toast: "Rimossa dai preferiti",
    restored_from_trash: "Ripristinata dal cestino",
    marked_as_not_spam: "Contrassegnata come non spam",
    moved_to_inbox_toast: "Spostata nella posta in arrivo",
    copied_successfully: "Copiato con successo",
    unlock: "Sblocca",
    regenerate: "Rigenera",
    recipient: "Destinatario",
    sending_soon: "Invio imminente...",
    in_x_minutes: "Tra {{count}} minuto/i",
    never: "Mai",
    just_now: "Proprio adesso",
    today: "Oggi",
    yesterday: "Ieri",
    today_at_time: "Oggi alle {{time}}",
    yesterday_at_time: "Ieri alle {{time}}",
    tomorrow_at_time: "Domani alle {{time}}",
    date_at_time: "{{date}} alle {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "Il rinvio di questa email è terminato.",
    minutes_remaining: "{{count}} minuto/i rimanente/i",
    hours_remaining: "{{count}} ora/e rimanente/i",
    days_remaining: "{{count}} giorno/i rimanente/i",
    weeks_remaining: "{{count}} settimana/e rimanente/i",
    minutes_ago_short: "{{count}}m fa",
    hours_ago_short: "{{count}}h fa",
    days_ago_short: "{{count}}g fa",
    weeks_ago_short: "{{count}}sett fa",
    months_ago_short: "{{count}}mes fa",
    years_ago_short: "{{count}}a fa",
    x_days_ago: "{{count}} giorni fa",
    minutes_ago_long: "{{count}} minuto/i fa",
    hours_ago_long: "{{count}} ora/e fa",
    days_ago_long: "{{count}} giorno/i fa",
    weeks_ago_long: "{{count}} settimana/e fa",
    months_ago_long: "{{count}} mese/i fa",
    active: "Attivo",
    paused: "In pausa",
    unnamed_contact: "Contatto senza nome",
    unnamed: "Senza nome",
    same_email: "Stessa email",
    same_phone: "Stesso telefono",
    unknown: "Sconosciuto",
    text_type: "Testo",
    date_type: "Data",
    number_type: "Numero",
    phone_type: "Telefono",
    email_type: "E-mail",
    failed_to_fetch_contacts:
      "I tuoi contatti non sono stati caricati. Riprova. I contatti salvati sono al sicuro.",
    failed_to_delete_contact: "Questo contatto non è stato rimosso. Riprova.",
    contact_deleted: "Contatto eliminato",
    contact_saved: "Contatto salvato",
    contact_created: "Contatto creato",
    failed_to_create_contact: "Riprova.",
    failed_to_save_contact:
      "Le modifiche a questo contatto non sono state salvate. Riprova. La versione precedente è ancora lì.",
    failed_to_delete_contacts:
      "Questi contatti non sono stati rimossi. Riprova.",
    failed_to_update_favorites:
      "I tuoi preferiti non sono stati aggiornati. Riprova.",
    failed_to_read_file:
      "Impossibile leggere questo file. Prova con un file diverso.",
    import_failed:
      "L'importazione non è stata completata. Riprova. I dati esistenti non sono cambiati.",
    scan_failed: "Riprova.",
    failed_to_load_custom_fields:
      "Questi campi personalizzati non sono stati caricati. Riprova.",
    failed_to_create_field:
      "Questo campo personalizzato non è stato salvato. Riprova.",
    delete_custom_field_title: "Eliminare il campo personalizzato?",
    delete_custom_field_message:
      "Eliminando questo campo, i suoi valori vengono rimossi anche da tutti i contatti. Non puoi annullare questa azione.",
    failed_to_delete_field:
      "Questo campo personalizzato non è stato rimosso. Riprova.",
    failed_to_save_value:
      "La modifica non è stata salvata. Riprova. Il valore precedente è ancora lì.",
    never_synced: "Mai sincronizzato",
    last_sync_successful: "Ultima sincronizzazione riuscita",
    last_sync_failed:
      "L'ultima sincronizzazione non è stata completata. Aster riprova automaticamente.",
    failed_to_forward:
      "L'inoltro non è stato inviato. Riprova. La bozza è salvata.",
    failed_to_schedule:
      "La programmazione non è stata salvata. Riprova. La bozza è al sicuro.",
    sync_failed:
      "La sincronizzazione non è stata completata. Aster riprova automaticamente. La sua posta su entrambi i lati è al sicuro.",
    clearing: "Pulizia...",
    clear: "Pulisci",
    clear_all: "Pulisci tutto",
    loading_more: "Caricamento in corso...",
    verify: "Verifica",
    add_domain: "Aggiungi dominio",
    removed_from_folder: "Rimosso da {{folder}}",
    moved_to_folder: "Spostato in {{folder}}",
    removed_label: "Etichetta {{label}} rimossa",
    added_label: "Etichetta {{label}} aggiunta",
    spam_emails_permanently_deleted:
      "{{count}} email spam eliminata/e definitivamente",
    trash_emptied: "Cestino svuotato",
    spam_empty_failed:
      "Impossibile svuotare la cartella Spam. Riprova tra qualche istante. Non è stato rimosso nulla.",
    conversations_marked_as_spam_bulk:
      "{{count}} conversazione/i contrassegnata/e come spam",
    conversations_restored_bulk: "{{count}} conversazione/i ripristinata/e",
    failed_to_restore_conversations:
      "Queste conversazioni non sono state ripristinate. Riprova.",
    conversations_snoozed_bulk: "{{count}} conversazione/i posticipata/e",
    conversations_marked_as_read_bulk:
      "{{count}} conversazione/i contrassegnata/e come letta/e",
    conversations_marked_as_unread_bulk:
      "{{count}} conversazione/i contrassegnata/e come non letta/e",
    conversations_removed_from_folder:
      "{{count}} conversazione/i rimossa/e da {{folder}}",
    conversations_moved_to_folder:
      "{{count}} conversazione/i spostata/e in {{folder}}",
    conversations_removed_label:
      "{{count}} conversazione/i: etichetta {{label}} rimossa",
    conversations_added_label:
      "{{count}} conversazione/i: etichetta {{label}} aggiunta",
    already_in_folder: "Già in {{folder}}",
    cannot_move_from_view: "Non puoi spostare messaggi da questa vista.",
    already_has_label: "Già etichettata {{label}}",
    contact_details: "Dettagli contatto",
    history: "Cronologia",
    all_mail: "Tutta la posta",
    import_contacts: "Importa contatti",
    import_contacts_short: "Importa",
    import_choose_file_desc:
      "Scegli un file da cui importare i contatti. Formati supportati: vCard (.vcf) e CSV.",
    click_to_select_file: "Clicca per selezionare un file",
    or_drag_and_drop: "o trascina e rilascia",
    map_csv_columns: "Mappa le colonne CSV ai campi contatto:",
    import_complete: "Importazione completata",
    contacts_imported_desc: "I tuoi contatti sono stati importati",
    importing: "Importazione...",
    imported: "Importati",
    skipped: "Saltati",
    failed: "Non riuscito",
    disable: "Disattiva",
    sync: "Sincronizza",
    unknown_time: "orario sconosciuto",
    relationship: "Relazione",
    no_contact_selected: "Nessun contatto selezionato",
    select_contact_hint:
      "Seleziona un contatto dall'elenco per vedere i suoi dettagli",
    export_all: "Esporta tutto",
    no_contacts: "Nessun contatto",
    failed_to_load_contacts: "I contatti non sono stati caricati.",
    mass_email_limited: "Sono stati aggiunti solo i primi {{count}} indirizzi.",
    add_contacts_hint: "Aggiungi contatti per iniziare",
    add_contact: "Aggiungi contatto",
    file_too_large: "Il file deve essere inferiore a {{size}}",
    delete_failed: "Riprova.",
    download_failed: "Questo download non è stato completato. Riprova.",
    download_complete: "Download completato",
    downloaded_file: "{{file_name}} scaricato",
    open_file: "Apri",
    show_in_folder: "Mostra nella cartella",
    show_in_finder: "Mostra nel Finder",
    download_open_failed:
      "Impossibile aprire questo file. Potrebbe essere stato spostato o eliminato.",
    download_reveal_failed:
      "Impossibile mostrare questo file. Potrebbe essere stato spostato o eliminato.",
    attachment_locked:
      "Questo allegato non può essere aperto perché la sua chiave di crittografia non è disponibile su questo dispositivo.",
    attachment_content_mismatch:
      "Questo allegato non corrisponde al messaggio con cui è arrivato, quindi non è stato aperto.",
    attach_public_key: "Allega chiave pubblica",
    no_public_key_for_address: "Nessuna chiave pubblica per questo indirizzo",
    public_key_not_attached:
      "La tua chiave pubblica non è disponibile per questo indirizzo, quindi non è stata allegata",
    scheduled_no_public_key: "Le email programmate non includono la tua chiave pubblica",
    scheduled_no_attachments:
      "Le email programmate non possono ancora includere allegati. Invia ora oppure rimuovi i file per programmarla.",
    scheduled_connected_account:
      "L'invio programmato non è disponibile per gli account collegati. Invia subito questo messaggio oppure scegli un indirizzo Aster.",
    connected_account_no_protection:
      "Gli account collegati non possono inviare email crittografate, protette da password o con scadenza. Per inviare questo messaggio, scegli un indirizzo Aster o disattiva queste opzioni.",
    message_expiry_passed:
      "L'ora di scadenza di questo messaggio è passata. Scegline una nuova o rimuovila, quindi invia di nuovo.",
    draft_options_need_upgrade:
      "Il tuo piano non include la scadenza o la password impostate per questa bozza. Prima di inviarla, passa a un piano superiore o rimuovile.",
    reply_password_unsupported:
      "Le risposte rapide non supportano la password del messaggio. Per mantenerla, apri questa risposta dalle Bozze. Per inviarla da qui, rimuovi la password.",
    message_changed_before_send:
      "Il tuo messaggio è cambiato prima dell'invio e non è stato inviato. Controllalo, poi riprova.",
    quick_reply_options_unsupported:
      "Le risposte rapide non supportano la password o la scadenza del messaggio. Per mantenerle, apri questa risposta dalle Bozze e inviala da lì.",
    quick_reply_schedule_unsupported:
      "Le risposte rapide non possono essere programmate. Per mantenere l'orario programmato, apri questa risposta dalle Bozze e inviala da lì.",
    draft_options_missing:
      "La password o la scadenza di questa bozza non è più impostata. La bozza è stata modificata su un altro dispositivo o in una versione precedente dell'app. Controlla queste opzioni prima di inviare.",
    draft_options_send_title: "Inviare senza queste opzioni?",
    draft_options_send_both:
      "Questa bozza è stata salvata con una password e una data di scadenza, ma non sono presenti in questa copia. Per mantenerle, annulla e impostale di nuovo.",
    draft_options_send_password:
      "Questa bozza è stata salvata con una password, ma non è presente in questa copia. Per mantenerla, annulla e impostala di nuovo.",
    draft_options_send_expiry:
      "Questa bozza è stata salvata con una data di scadenza, ma non è presente in questa copia. Per mantenerla, annulla e impostala di nuovo.",
    draft_options_send_confirm: "Invia senza opzioni",
    draft_files_missing:
      "Non è stato possibile caricare o salvare alcuni file di questa bozza. Prima di inviare, controlla che i file necessari siano allegati.",
    draft_files_missing_named:
      "Non è stato possibile caricare o salvare questi file: {{names}}. Prima di inviare, controlla che i file necessari siano allegati.",
    draft_files_missing_count:
      "Numero di file che non è stato possibile caricare o salvare: {{count}}. Prima di inviare, controlla che i file necessari siano allegati.",
    draft_files_send_title: "Inviare senza i file mancanti?",
    draft_files_options_send_title:
      "Inviare senza queste opzioni e questi file?",
    draft_files_send_confirm: "Invia senza questi elementi",
    draft_origin_notice: "Aster Mail non può confermare che tu abbia scritto questa bozza. Prima di inviarla, controlla i destinatari, il messaggio e gli eventuali file.",
    draft_origin_send_title: "Inviare questa bozza?",
    draft_origin_send_message: "Aster Mail non può confermare che tu abbia scritto questa bozza. Inviala solo se riconosci il messaggio e tutti gli indirizzi elencati qui.",
    draft_origin_send_confirm: "Invia bozza",
    draft_origin_label: "Non confermata",
    scheduled_no_expiry:
      "Le email programmate non supportano ancora la scadenza. Invia ora oppure rimuovi la scadenza per programmarla.",
    scheduled_too_far_ahead:
      "Le email programmate possono partire al massimo con 28 giorni di anticipo. Scegli un orario precedente.",
    scheduled_requires_encryption:
      "Hai attivato la crittografia obbligatoria, e le email programmate verso indirizzi esterni non sono crittografate end-to-end. Invia questo messaggio ora o disattiva la crittografia obbligatoria nelle Impostazioni.",
    scheduled_no_pgp:
      "Le email programmate verso indirizzi esterni non possono ancora usare la crittografia PGP. Invia questo messaggio ora per crittografarlo.",
    expiry_no_pgp:
      "Le email con scadenza verso indirizzi esterni non possono usare la crittografia PGP. Per crittografare questo messaggio con PGP, rimuovi la scadenza.",
    offline_password_protected_unavailable:
      "Non puoi mettere in coda email protette da password quando sei offline. Quando sei di nuovo connesso, invia il messaggio.",
    offline_settings_unavailable:
      "Non è stato possibile caricare le tue impostazioni, quindi il messaggio non è stato inviato. Quando sei di nuovo connesso, riprova.",
    cannot_send_key_changed_offline:
      "La chiave di crittografia di un destinatario è cambiata mentre questo messaggio era in attesa di invio, quindi non è stato inviato.",
    cannot_send_outside_unconfirmed:
      "L'indirizzo di un destinatario ora è esterno ad Aster, quindi questo messaggio non è stato inviato. Per inviarlo senza crittografia end-to-end, invialo di nuovo e conferma quando Aster lo chiede.",
    failed_to_merge_contacts:
      "L'unione non è stata completata. Riprova. I contatti originali non sono cambiati.",
    enter_valid_emails: "Inserisci indirizzi email validi",
    enter_contact_details: "Inserisci i dettagli del contatto",
    select_valid_image: "Seleziona un'immagine JPEG, PNG, WebP o GIF",
    image_too_large:
      "Questa immagine supera il limite di 10 MB. Usa un'immagine più piccola o compressa.",
    failed_to_upload_photo: "Riprova.",
    contact_photo: "Foto del contatto",
    failed_to_delete_account: "Impossibile eliminare il tuo account. Riprova.",
    no_emails_older_than_30_days: "Nessuna email più vecchia di 30 giorni",
    no_newsletters_found: "Nessuna newsletter trovata da archiviare",
    newsletters_archived: "{{count}} newsletter archiviata/e",
    reported_as_phishing: "Segnalata come phishing",
    pinned_to_top: "Fissata in alto",
    emails_snoozed_until: "{{count}} email posticipata/e fino a {{time}}",
    emails_from_senders_archived: "{{count}} email di {{senders}} archiviate",
    emails_from_senders_deleted: "{{count}} email di {{senders}} eliminate",
    emails_added_to_folder: "{{count}} email aggiunta/e a {{folder}}",
    failed_to_snooze_emails:
      "Impossibile posticipare queste email. Riprova. Sono ancora nella posta in arrivo.",
    failed_to_copy: "Riprova.",
    error_copied_to_clipboard: "Errore copiato negli appunti",
    failed_to_update_contact:
      "Le modifiche al contatto non sono state salvate. Riprova. La versione precedente è ancora lì.",
    failed_to_block_sender: "Impossibile bloccare questo mittente. Riprova.",
    failed_to_rename_folder:
      "Questa cartella non è stata rinominata. Riprova. La cartella e le sue email non sono cambiate.",
    failed_to_change_folder_color:
      "Il colore della cartella non è stato aggiornato. Riprova.",
    failed_to_delete_folder:
      "Questa cartella non è stata rimossa. Riprova. Le email al suo interno sono al sicuro.",
    failed_to_move_folder: "Riprova.",
    failed_to_update_folder_encryption:
      "L'impostazione di blocco della cartella non è cambiata. Riprova. La cartella resta com'era.",
    failed_to_rename_label: "Riprova.",
    failed_to_change_label_color:
      "Il colore dell'etichetta non è stato aggiornato. Riprova.",
    failed_to_change_label_icon:
      "L'icona dell'etichetta non è stata aggiornata. Riprova.",
    failed_to_delete_label:
      "Questa etichetta non è stata rimossa. Riprova. Le tue email non sono interessate.",
    failed_to_create_label: "Riprova.",
    failed_to_create_folder_error: "Riprova.",
    folder_plan_limit_reached:
      "Hai raggiunto il limite di cartelle del tuo piano. Esegui l'upgrade per crearne altre.",
    authenticate_to_send: "Autenticati per inviare email",
    send_authentication_failed:
      "L’autenticazione non è stata completata, quindi questa email non è stata inviata.",
    failed_to_send_reply:
      "Questa risposta non è stata inviata. Riprova. La bozza è salvata.",
    failed_to_delete_draft: "Riprova.",
    failed_to_update_rule:
      "Questa regola non è stata salvata. Riprova. La versione precedente è ancora attiva.",
    failed_to_send_verification:
      "Impossibile inviare l'email di verifica. Riprova tra qualche istante.",
    failed_to_load_email:
      "Questa email non si è caricata.",
    failed_to_decrypt_email:
      "Impossibile aprire questa email su questo dispositivo. Aggiorna la pagina. Se il problema persiste, esci e accedi di nuovo.",
    failed_to_disable_2fa:
      "Impossibile disattivare la verifica in due passaggi. Riprova. Il tuo account è ancora protetto.",
    removed_from_contacts: "Rimosso dai contatti",
    added_to_contacts: "Aggiunto ai contatti",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Nessuna email letta da archiviare",
    no_unread_emails: "Nessuna email non letta",
    email_copied: "Email copiata",
    message_id_copied: "ID messaggio copiato",
    draft_deleted: "Bozza eliminata definitivamente",
    no_recipients: "Nessun destinatario",
    sync_complete: "Sincronizzazione completata",
    sync_timeout:
      "La sincronizzazione impiega più tempo del previsto e potrebbe essere ancora in corso.",
    session_expired_login:
      "La tua sessione è terminata. Accedi di nuovo per continuare. I tuoi dati e le tue bozze sono salvati sul server.",
    session_expired_refresh:
      "La sua sessione è terminata. Aggiorni la pagina per accedere di nuovo. I suoi dati sono al sicuro.",
    email_in_locked_folder:
      "Questa email si trova in una cartella che ha bloccato. Per aprirla, sblocchi la cartella.",
    no_vault_available:
      "Le sue chiavi private non sono caricate su questo dispositivo. Per sbloccarle, acceda di nuovo. Le sue chiavi sul server sono intatte.",
    offline_action_queued:
      "È offline. Questa azione è in coda e verrà completata quando si riconnetterà.",
    failed_to_update: "Riprova.",
    failed_to_fetch_tags: "Riprova.",
    failed_to_fetch_folders: "Riprova.",
    failed_to_unlock_folder:
      "Impossibile sbloccare questa cartella. Controlla la password e riprova. Il contenuto della cartella è al sicuro.",
    incorrect_password:
      "Password errata. Riprova. Il tuo account non è bloccato.",
    folder_no_password_protection:
      "Questa cartella non ha attualmente una password, quindi non c'è nulla da modificare.",
    password_already_set:
      "Questa cartella ha già una password. Per aggiornarla, usa Cambia password.",
    folder_must_be_unlocked:
      "Per modificare questa impostazione, sblocca prima la cartella.",
    cannot_remove_vault_password:
      "La sua cartella Vault necessita sempre della propria password, quindi questa protezione non può essere rimossa.",
    failed_to_load_snoozed_emails:
      "Impossibile caricare le email posticipate. Riprova. Sono al sicuro sul server.",
    unexpected_error: "Si è verificato un problema. Riprova.",
    failed_to_load_drafts:
      "Le tue bozze non sono state caricate. Riprova. Le bozze salvate sono al sicuro.",
    failed_to_load_scheduled_emails:
      "Le email programmate non sono state caricate. Riprova. Sono ancora programmate per l'invio.",
    value_too_long:
      "Questo valore supera il limite di lunghezza. Usa un valore più breve.",
    please_enter_valid_domain:
      "Questo non è un dominio valido. Inserisci un dominio come example.com.",
    please_enter_valid_email:
      "Questo non è un indirizzo email valido. Inserisci un indirizzo come nome@example.com.",
    email_local_part_too_long:
      "La parte prima della @ è troppo lunga. Usa un indirizzo più breve.",
    forwarding_rule_updated: "Regola di inoltro aggiornata",
    forwarding_rule_created: "Regola di inoltro creata",
    email_sent_via_external: "Email inviata tramite account esterno.",
    encryption_keys_rotated: "Chiavi di crittografia ruotate",
    failed_to_retrieve_key:
      "Impossibile recuperare la chiave corrente dal server. Riprova.",
    sending: "Invio...",
    in_one_minute: "Tra 1 min",
    marketing: "Marketing",
    operation: "Operazioni",
    folder_label: "Cartella",
    please_enter_valid_url:
      "Questo non è un indirizzo web valido. Inserisci un link completo come https://example.com.",
    contact_import_hint:
      "Basta il nome di un’azienda o un numero di telefono. Puoi controllare ogni contatto prima di importarlo.",
    contact_import_auto: "Automatico",
    contact_import_skips:
      "Nessun dato di contatto riconosciuto nei record {{records}}. Controlla i campi o aggiungi un’azienda o un numero di telefono.",
    csv_file_empty: "Questo CSV non contiene righe. Prova con un file diverso.",
    label_name_cannot_be_empty: "Inserisci un nome per questa etichetta.",
    folder_name_cannot_be_empty: "Inserisci un nome per questa cartella.",
    please_enter_password: "Inserisca la sua password per continuare.",
    rotation_failed:
      "Il rinnovo delle chiavi non è stato completato. Controlla la password e riprova. Le tue vecchie chiavi funzionano ancora e i tuoi dati sono al sicuro.",
    delete_account_error:
      "Impossibile eliminare il tuo account. Riprova tra poco. Se il problema persiste, contatta hello@astermail.org.",
    encryption_vault_not_available:
      "Le sue chiavi private sono bloccate su questo dispositivo. Per sbloccarle, acceda di nuovo. Le sue chiavi sul server sono invariate.",
    email_data_missing:
      "Impossibile caricare il contenuto di questa email. La riapra dalla sua casella. La sua casella è invariata.",
    message_temporarily_unavailable:
      "Questo messaggio non è temporaneamente disponibile. Riprovi tra un momento.",
    show_older_messages: "Mostra messaggi meno recenti",
    attachment_temporarily_unavailable:
      "Questo allegato non è temporaneamente disponibile. Riprovi tra un momento.",
    unavailable_try_again: "Riprova",
    later: "Più tardi",
    welcome_to_aster: "Benvenuto su Aster Mail",
    purchase_thank_you:
      "Grazie per il tuo acquisto. Il tuo abbonamento è ora attivo.",
    view_billing_settings: "Visualizza impostazioni di fatturazione",
    welcome_description:
      "Questo tour dura circa un minuto e presenta quattro funzionalità che ti aiutano a iniziare.",
    organize_with_folders: "Organizza con le cartelle",
    organize_folders_description:
      "Trascina un messaggio su una cartella per archiviarlo, oppure selezionane più di uno e spostali insieme. Per creare una cartella, fai clic sul + accanto a Cartelle.",
    customize_settings_description:
      "In Impostazioni puoi aggiungere un alias, collegare un dominio personalizzato e attivare l'autenticazione a due fattori.",
    youre_ready: "Tutto pronto",
    youre_ready_description:
      "La tua posta è archiviata in forma cifrata e solo tu possiedi le chiavi. Premi ? in qualsiasi momento per vedere tutte le scorciatoie da tastiera.",
    skip_tour: "Salta il tour",
    get_started: "Inizia",
    step: "Passaggio",
    protected_in_transit: "Protetto in transito",
    encryption_available: "Crittografia disponibile",
    encryption_available_desc:
      "Questo destinatario ha una chiave su un keyserver pubblico che Aster non può verificare. Per cifrare questo messaggio end-to-end, fai clic sul lucchetto.",
    click_to_encrypt: "Fai clic per crittografare questo messaggio end-to-end",
    click_to_disable_encryption:
      "Crittografato - fai clic per disattivarlo per questo messaggio",
    encryption_on_click_to_turn_off:
      "La crittografia è attiva per questo messaggio. Fai clic per disattivarla.",
    encryption_status_unknown: "Stato della crittografia non disponibile",
    encryption_status_unknown_desc:
      "Impossibile controllare le chiavi di questo destinatario. Riprova per sapere se questo messaggio può essere crittografato end-to-end.",
    end_to_end_encrypted_label: "Crittografia end-to-end",
    encrypted_in_transit_stored:
      "Crittografato in transito e archiviato crittografato.",
    encrypted_in_transit_from_aster:
      "Questo messaggio proviene da Aster, che quindi ne conosceva il contenuto al momento dell'invio. È protetto in transito, ma non è crittografato end-to-end.",
    only_you_and_sender: "Solo tu e il mittente potete leggere questo.",
    only_you_and_sender_details_from_server:
      "Solo tu e il mittente potete leggere questo. Il nome del mittente, i destinatari e la data provengono dal server e non sono coperti dalla crittografia end-to-end.",
    encrypted_to_you_unconfirmed_sender:
      "Questo messaggio è stato crittografato con la tua chiave pubblica. L'identità del mittente non è confermata.",
    only_you_can_read_contacts:
      "Solo tu puoi leggere i tuoi contatti. Aster non vede questi dati.",
    failed_to_send_email:
      "Questa email non è stata inviata. Riprova. La bozza è salvata.",
    failed_to_send_external_email:
      "Questa email non è stata inviata tramite il tuo account esterno collegato. Riprova. La bozza è salvata.",
    external_account_token_missing:
      "Il suo account esterno collegato deve essere ricollegato prima di poter inviare tramite esso. Per ricollegarlo, vada in Impostazioni > Account collegati.",
    failed_to_send_via_external:
      "Impossibile inviare tramite il tuo account esterno collegato. Riprova. La bozza è salvata.",
    offline_change_failed:
      "Non è stato possibile salvare una modifica che ha fatto offline.",
    storage_key_saved_chats_pending:
      "Non è stato possibile spostare alcuni dati delle chat salvate sulla tua nuova chiave, quindi Aster Mail accetta ancora la chiave precedente. Aster Mail continua a provare.",
    storage_key_saved_items_pending:
      "Non è stato ancora possibile aggiornare alcuni elementi salvati, quindi una chiave precedente resta in uso. Verrà effettuato un nuovo tentativo ogni giorno.",
    storage_key_update_pending:
      "Aster Mail non è riuscito a completare l'aggiornamento della chiave che protegge i tuoi dati salvati. Le modifiche vengono comunque salvate e Aster Mail continua a riprovare in background.",
    offline_send_failed:
      "Non è stato possibile inviare un’email che ha scritto offline.",
    offline_send_in_drafts:
      "Le email verso indirizzi esterni non possono avere una scadenza e usare la crittografia PGP allo stesso tempo. Questa email è di nuovo nelle Bozze. Prima di inviarla, controlli l'ora di scadenza e la scelta di crittografia.",
    offline_send_expired_in_drafts:
      "L'ora di scadenza di questa email è passata. L'email è di nuovo nelle Bozze. Prima di inviarla, scelga una nuova ora di scadenza o la rimuova.",
    offline_email_queued:
      "È offline. Questa email verrà inviata quando si riconnetterà.",
    failed_to_queue_offline:
      "Impossibile mettere in coda questa email per inviarla più tardi. Riprova. La bozza è salvata.",
    password_needs_outside_recipients_only:
      "La protezione con password funziona solo se tutti i destinatari usano un altro provider di posta. Per includere utenti Aster, disattiva la protezione con password o invia loro un messaggio separato.",
    failed_to_schedule_email:
      "La programmazione non è stata salvata. Riprova. La bozza è salvata.",
    failed_to_restore_draft:
      "Impossibile ripristinare questa bozza. Provi ad aprirla di nuovo. Le sue altre bozze non sono interessate.",
    failed_to_undo_spam:
      "Impossibile annullare l'azione. Sposta l'elemento indietro manualmente.",
    conversation_moved_to_trash_toast: "Conversazione spostata nel cestino",
    failed_to_undo_trash:
      "Impossibile annullare l'azione. Sposta l'elemento indietro manualmente.",
    message_archived: "Messaggio archiviato",
    message_moved_to_trash: "Messaggio spostato nel cestino",
    message_marked_as_spam: "Messaggio contrassegnato come spam",
    undo_failed: "Riprova.",
    expired: "Scaduto",
    expires_in: "Scade tra ",
    report_phishing: "Segnala phishing",
    suspicious: "Sospetto",
    dangerous: "Pericoloso",
    click_to_edit: "Clicca per modificare",
    write_your_message: "Scrivi il tuo messaggio...",
    write_your_reply: "Scrivi la tua risposta...",
    switch_to_rich_text: "Passa al testo formattato",
    switch_to_plain_text: "Passa al testo semplice",
    plain_text_label: "Testo semplice",
    font_size_label: "Dimensione carattere",
    font_family_label: "Carattere",
    font_family_default: "Carattere predefinito",
    font_family_monospace: "Monospazio",
    table_insert: "Inserisci tabella",
    table_options: "Opzioni tabella",
    table_rows: "Righe",
    table_columns: "Colonne",
    table_show_borders: "Mostra bordi",
    table_insert_row_above: "Inserisci riga sopra",
    table_insert_row_below: "Inserisci riga sotto",
    table_insert_column_before: "Inserisci colonna prima",
    table_insert_column_after: "Inserisci colonna dopo",
    table_delete_row: "Elimina riga",
    table_delete_column: "Elimina colonna",
    table_delete: "Elimina tabella",
    table_add_row: "Aggiungi una riga",
    table_remove_row: "Rimuovi una riga",
    table_add_column: "Aggiungi una colonna",
    table_remove_column: "Rimuovi una colonna",
    table_insert_confirm: "Inserisci",
    enter_url_display_text:
      "Inserisci un URL e un testo di visualizzazione opzionale",
    emoji: "Emoji",
    recipients: "Destinatari",
    encrypted_attachment: "Allegato crittografato",
    forward_attachments_changed:
      "Alcuni allegati non corrispondono ai file inviati con il messaggio originale, quindi non sono inclusi in questo messaggio.",
    forward_attachments_locked:
      "Ad alcuni allegati manca la chiave di crittografia, quindi non sono inclusi in questo messaggio.",
    forward_attachments_unavailable:
      "Non è stato possibile aggiungere alcuni allegati a questo messaggio.",
    image: "Immagine",
    system_email_tip: "Questa è un’email di sistema di Aster",
    chip_folder_tip: "Cartella: {{folder}}",
    chip_label_tip: "Etichetta: {{label}}",
    chip_domain_tip: "Inviato a un indirizzo di {{domain}}",
    system: "Sistema",
    failed_to_permanently_delete:
      "Questi elementi non sono stati rimossi. Riprova.",
    failed_to_delete_emails: "Queste email non sono state rimosse. Riprova.",
    failed_to_mark_as_read:
      "Queste email sono ancora contrassegnate come non lette. Riprova.",
    failed_to_mark_as_unread:
      "Queste email sono ancora contrassegnate come lette. Riprova.",
    n_conversations_archived: "{{ count }} conversazioni archiviate",
    n_conversations_archived_one: "{{count}} conversazione archiviata",
    n_conversations_archived_other: "{{count}} conversazioni archiviate",
    n_conversations_moved_to_trash:
      "{{ count }} conversazioni spostate nel cestino",
    n_conversations_moved_to_trash_one:
      "{{count}} conversazione spostata nel cestino",
    n_conversations_moved_to_trash_other:
      "{{count}} conversazioni spostate nel cestino",
    n_conversations_marked_as_spam:
      "{{ count }} conversazioni contrassegnate come spam",
    n_conversations_marked_as_spam_one:
      "{{ count }} conversazione contrassegnata come spam",
    external_only: "Solo esterni",
    all_accounts: "Tutti gli account",
    failed_to_rotate_keys:
      "Il rinnovo delle chiavi non è stato completato. Riprova. Le chiavi precedenti funzionano ancora e i tuoi dati sono al sicuro.",
    rotation_plan_required:
      "Il tuo piano non include la rotazione personalizzata delle chiavi. Passa a un piano superiore per ruotare le chiavi.",
    rotation_keys_rejected:
      "Aster non ha potuto accettare le nuove chiavi. Ricarica l'app e riprova.",
    rotation_server_unavailable:
      "Impossibile raggiungere Aster. Controlla la connessione e riprova.",
    rotation_key_generation_failed:
      "Il dispositivo non ha potuto creare le nuove chiavi. Chiudi le altre schede e riprova.",
    rotation_identity_out_of_date:
      "La chiave di identità del tuo account non è aggiornata, quindi l'aggiornamento delle chiavi non è stato completato. Aggiorna l'app Aster sui tuoi dispositivi e riprova. Se il problema persiste, contatta l'assistenza.",
    read: "Letta",
    or_conjunction: "o",
    press_label: "Premi",
    anywhere_to_open_shortcuts: "ovunque per aprire questa finestra",
    showing_shortcuts_for: "Scorciatoie per",
    emoji_smileys: "Faccine",
    emoji_gestures: "Gesti",
    emoji_symbols: "Simboli",
    emoji_animals: "Animali",
    emoji_food: "Cibo",
    emoji_travel: "Viaggi",
    emoji_objects: "Oggetti",
    emoji_activities: "Attività",
    emoji_flags: "Bandiere",
    no_emojis_found: "Nessun emoji trovato",
    emoji_recent: "Usati di recente",
    item_copied: "{{ label }} copiato",
    copied_item: "Copiato {{ label }}",
    blocked_email: "Bloccato {{ email }}",
    unblocked_email: "Sbloccato {{ email }}",
    removed_from_allowlist: "Rimosso {{ email }} dalla lista consentiti",
    added_to_allowlist: "Aggiunto {{ email }} alla lista consentiti",
    no_content: "Nessun contenuto",
    unblocked_count_senders: "Sbloccati {{ count }} mittenti",
    unblocked_count_senders_one: "Sbloccato {{ count }} mittente",
    removed_count_from_allowlist: "Rimossi {{ count }} dalla lista consentiti",
    failed_to_add_label: "Riprova.",
    failed_to_remove_label: "Riprova.",
    failed_to_move_email:
      "Questa email non è stata spostata. Riprova. L'email è al sicuro dov'era.",
    failed_to_add_labels: "Riprova.",
    failed_to_remove_labels:
      "Queste etichette non sono state rimosse. Riprova.",
    failed_to_copy_to_clipboard:
      "Non è stato copiato nulla negli appunti. Riprova.",
    add_note_placeholder: "Aggiungi una nota...",
    add_private_note_placeholder: "Aggiungi una nota privata...",
    search_anything: "Cerca qualsiasi cosa...",
    add_recipient: "Aggiungi destinatario",
    enter_folder_name: "Inserisci nome cartella",
    search_labels: "Cerca etichette",
    enter_label_name: "Inserisci nome etichetta",
    leaving_aster_mail: "Stai lasciando Aster Mail",
    link_dialog_title: "Aprire questo link?",
    unsubscribe_dialog_title:
      "Aprire la pagina di annullamento dell’iscrizione?",
    unsubscribe_dialog_body:
      "Questa pagina è gestita dal mittente. Aprendola, il mittente saprà che il tuo indirizzo è attivo e la pagina potrebbe chiederti una conferma prima di annullare l’iscrizione.",
    unsubscribe_dialog_open: "Apri pagina",
    link_dialog_body: "Questo link apre una pagina web esterna ad Aster Mail.",
    link_dialog_lockdown_title: "I link non si aprono in modalità isolamento",
    link_dialog_lockdown_body:
      "La modalità isolamento tiene chiusi i link così il sito non vede il tuo indirizzo IP. Puoi copiare l'indirizzo.",
    link_dialog_mail_title: "Aprire l'app di posta?",
    link_dialog_mail_body:
      "Questo link crea un nuovo messaggio a questo indirizzo nell'app di posta del dispositivo.",
    link_dialog_blocked_title: "Impossibile aprire questo link",
    link_dialog_blocked_body:
      "Aster Mail non apre questo tipo di link perché può eseguire codice o nascondere la destinazione.",
    link_dialog_show_full: "Mostra indirizzo completo",
    link_dialog_copy: "Copia link",
    link_dialog_warnings_label: "Da controllare prima di aprire",
    link_dialog_warning_http:
      "Questa pagina web non usa una connessione sicura, quindi altre persone sulla rete possono vedere o modificare ciò che invia.",
    link_dialog_warning_lookalike:
      "Questo indirizzo può apparire anche come {{host}}. Mescola lettere di alfabeti diversi e può sembrare un altro sito web.",
    link_dialog_warning_mismatch:
      "Il testo del link mostra {{shown}}, ma il link apre {{site}}.",
    link_dialog_warning_ip:
      "Questo link usa un indirizzo numerico invece del nome di un sito web, quindi è più difficile capire chi gestisce la pagina.",
    link_dialog_full_address: "Indirizzo completo",
    unlock_aster_mail: "Sblocca Aster Mail",
    aster_mail_locked: "Aster Mail è bloccato",
    merge_contacts: "Unisci contatti",
    contact_sync: "Sincronizzazione contatti",
    sync_confirm_title: "Sincronizza contatti",
    sync_confirm_message:
      "Sincronizzare i tuoi contatti mobili con Aster? I nuovi contatti dal tuo dispositivo vengono importati.",
    sync_button: "Sincronizza",
    server_url: "URL del server",
    from_label: "Da:",
    to_label: "A:",
    cc_label: "Cc:",
    bcc_label: "Ccn:",
    received_on_label: "Ricevuto su:",
    date_label: "Data:",
    subject_label: "Oggetto:",
    send_at_label: "Invia alle:",
    received: "Ricevuta",
    remove_from_contacts: "Rimuovi dai contatti",
    messages_from_sender: "Messaggi da questo mittente",
    app_lock: "Blocco app",
    app_locked: "Aster Mail è bloccato",
    wrong_pin: "PIN errato",
    app_lock_locked_out: "Troppi tentativi errati",
    app_lock_server_unreachable:
      "Aster Mail non riesce a verificare il tuo PIN in questo momento. Controlla la connessione o sblocca con la password.",
    app_lock_unlock_with_password: "Sblocca con la password",
    app_lock_use_pin: "Usa il PIN",
    app_lock_enter_password: "Inserisci la password",
    app_lock_wrong_password: "Password errata. Riprova.",
    app_lock_try_again_later:
      "Troppi tentativi. Attendi un momento, poi riprova.",
    app_lock_pin_reset:
      "Il blocco dell'app è stato disattivato su questo dispositivo. Se ti viene chiesto di accedere, usa la password, poi imposta un nuovo PIN nelle Impostazioni.",
    app_lock_attempts_remaining: "{{count}} tentativi rimasti",
    app_lock_try_again_in: "Riprova tra {{s}}s",
    duress_confirm_title: "Vuoi davvero continuare?",
    duress_confirm_subtitle: "Cancella i dati locali",
    duress_confirm_desc:
      "Verranno cancellati da questo dispositivo tutte le e-mail, le chiavi e i dati di sessione salvati in locale e verrai disconnesso.",
    duress_confirm_detail:
      "Il tuo account e i dati cifrati restano al sicuro sui server di Aster. Puoi accedere di nuovo quando vuoi.",
    duress_confirm_proceed: "Cancella i dati locali",
    push_notifications: "Notifiche push",
    enabled: "Attivato",
    haptic_feedback: "Feedback aptico",
    offline_queue: "Coda offline",
    pending_actions: "Azioni in sospeso",
    create_new_label: "Crea nuova etichetta",
    subtotal: "Subtotale",
    shipping: "Spedizione",
    tax: "Tassa",
    discount: "Sconto",
    copy_source: "Copia sorgente",
    forwarded_message: "Messaggio inoltrato",
    forwarded_message_header: "---------- Messaggio inoltrato ---------",
    display_name_example: "Mario Rossi",
    blocked_content_count: "Contenuto bloccato ({{count}})",
    pick_snooze_time: "Scegli l'orario di posticipo",
    time_label: "Ora:",
    select_date: "Seleziona data",
    choose_specific_expiration: "Scegli una scadenza specifica",
    choose_specific_time: "Scegli un orario specifico",
    to_me: "a me",
    decrypting: "Decrittazione...",
    tracking_pixels: "pixel di tracciamento",
    fonts: "caratteri",
    stylesheets: "fogli di stile",
    font: "Carattere",
    stylesheet: "Foglio di stile",
    tracking_pixel: "Pixel di tracciamento",
    image_blocked: "Immagine bloccata",
    tracking_pixel_blocked: "Pixel di tracciamento bloccato",
    tracking_pixels_count: "{{count}} pixel di tracciamento",
    tracking_pixels_count_one: "{{count}} pixel di tracciamento",
    me: "me",
    notification_banner_message:
      "Attiva le notifiche desktop per ricevere avvisi sulle nuove email",
    notification_banner_allow: "Consenti",
    notification_banner_no_thanks: "No grazie",
    locked_data_banner_message:
      "Alcuni dei tuoi dati cifrati meno recenti sono bloccati.",
    locked_data_banner_action: "Recupera dati",
    locked_data_banner_dismiss: "Ignora",
    saved_contact_keys_title:
      "Aster Mail non riesce ad aprire le chiavi dei contatti salvate",
    saved_contact_keys_body:
      "Le chiavi salvate per i tuoi contatti sono ancora su questo dispositivo, ma questo accesso non riesce ad aprirle. Finché non si aprono, nessun contatto risulta verificato e non puoi inviare messaggi ai contatti Aster.",
    saved_contact_keys_start_over_note:
      "Se ricominci da capo, le chiavi salvate vengono eliminate da questo dispositivo e devi verificare di nuovo i tuoi contatti.",
    saved_contact_keys_keep: "Conserva le chiavi",
    saved_contact_keys_start_over: "Ricomincia da capo",
    saved_contact_keys_account:
      "Queste chiavi salvate appartengono a {{email}}.",
    saved_contact_keys_retry_note:
      "Se le conservi, Aster Mail riprova la prossima volta che lo apri.",
    saved_contact_keys_not_you_note:
      "Se non hai reimpostato la password, conserva le chiavi salvate. Se esci da questo account, vengono eliminate da questo dispositivo.",
    saved_contact_keys_remove_note:
      "Per non usare più queste chiavi, rimuovi questo account da questo dispositivo. La rimozione dell'account elimina le sue chiavi salvate.",
    external_account_health_banner_reauth:
      "{{email}} non si sincronizza più. Accedi di nuovo per riprendere.",
    external_account_health_banner_failing:
      "{{email}} non si sincronizza da più di un giorno.",
    external_account_health_banner_multiple:
      "Alcuni account esterni non si sincronizzano più.",
    external_account_health_banner_action: "Controlla",
    external_account_health_banner_dismiss: "Ignora",
    locked_mail_after_reset:
      "Questa email è stata crittografata con le chiavi che avevi prima di reimpostare la password. Per leggerla, recupera i tuoi dati precedenti con la vecchia password o un vecchio codice di recupero.",
    recover_data_title: "Recupera dati",
    recover_data_description:
      "Per sbloccare i dati precedenti a una modifica o reimpostazione della password, inserisci la password che usavi in quel momento.",
    recover_data_button: "Recupera",
    recover_data_success: "I tuoi dati meno recenti sono sbloccati.",
    recover_data_no_match:
      "Questa password non ha sbloccato alcun dato. Prova un'altra password precedente.",
    recover_data_current_password:
      "Questa è la tua password attuale. Inserisci una password che usavi prima dell'ultima modifica della password.",
    recover_data_unrecoverable_note:
      "Il recupero funziona solo per i dati bloccati da una modifica o reimpostazione della password. Se non hai mai modificato o reimpostato la password, gli elementi bloccati non possono essere recuperati e puoi chiedere al mittente di inviarli di nuovo.",
    recover_data_code_description:
      "Per sbloccare le email precedenti a una reimpostazione della password, inserisci uno dei codici di recupero che hai salvato prima della reimpostazione.",
    recover_data_code_no_match:
      "Quel codice non ha sbloccato alcun dato. Inserisci un codice che hai salvato prima della reimpostazione.",
    recover_data_partial:
      "Una parte delle tue email precedenti è sbloccata. Per sbloccare il resto, inserisci la password precedente.",
    recover_data_no_room:
      "Una parte dei tuoi dati meno recenti è sbloccata. Nel tuo account non c'è spazio per le altre chiavi meno recenti, che restano salvate ma bloccate.",
    recover_data_password_partial:
      "Una parte dei tuoi dati meno recenti è sbloccata. Per sbloccare il resto, prova un'altra password precedente, un codice di recupero o un file di chiave.",
    recover_data_rate_limited: "Troppi tentativi. Attendi 30 minuti e riprova.",
    recover_data_failed:
      "Non è stato possibile sbloccare alcuni dati. Controlla la connessione e riprova.",
    recover_data_key_file_label: "File della chiave",
    recover_data_key_file_description:
      "Per sbloccare le email meno recenti con una chiave privata esportata da Aster, scegli il file .asc. Per sbloccare anche le email cifrate con PGP, inserisci la password che il tuo account aveva quando hai esportato la chiave.",
    recover_data_choose_file: "Scegli file",
    recover_data_key_file_password: "Password all'esportazione (facoltativa)",
    recover_data_key_file_invalid:
      "Questo file non è una chiave privata esportata. Scegli il file .asc scaricato da Aster.",
    recover_data_key_file_wrong_password:
      "Questa password non sblocca il file della chiave. Inserisci la password che il tuo account aveva quando hai esportato la chiave.",
    recover_data_key_file_already: "Questa chiave è già nel tuo account.",
    recover_data_key_file_success: "Il file della chiave è stato importato.",
    recover_data_key_file_success_locked:
      "Il file della chiave è stato importato. Per sbloccare anche le email cifrate con PGP, importalo di nuovo con la password che il tuo account aveva quando hai esportato la chiave.",
    payment_past_due_message:
      "Il tuo ultimo pagamento non è andato a buon fine. Aggiorna il metodo di pagamento per mantenere il tuo piano.",
    payment_past_due_message_days:
      "Il tuo ultimo pagamento non è andato a buon fine. Aggiorna il metodo di pagamento entro {{days}} giorni per mantenere il tuo piano.",
    payment_past_due_action: "Aggiorna pagamento",
    pay_now: "Paga ora",
    payment_past_due_pay_message:
      "Il tuo ultimo pagamento non è andato a buon fine. Paga ora per mantenere {{plan}}.",
    payment_past_due_pay_message_days:
      "Il tuo ultimo pagamento non è andato a buon fine. Paga entro {{days}} giorni per mantenere {{plan}}.",
    subscriptions: "Iscrizioni",
    unsubscribed_count: "Disiscritti ({{count}})",
    one_click_unsubscribe: "Disiscrizione con un clic supportata",
    no_unsubscribed_senders: "Nessun mittente disiscritto",
    total: "Totale",
    ghost_label: "Ghost",
    ghost_mode_tooltip:
      "Inviato tramite modalità Ghost. Il tuo vero indirizzo è stato nascosto.",
    bounced_label: "Rimbalzata",
    failed_label: "Non riuscito",
    scheduled_label: "Programmato",
    error_label: "Errore",
    message_source: "Sorgente del messaggio",
    message_not_found: "Messaggio non trovato",
    reply_label: "Rispondi",
    forward_label: "Inoltra",
    carbon_copy: "Copia carbone",
    blind_carbon_copy: "Copia carbone nascosta",
    terms_of_service: "Termini di servizio",
    privacy_policy: "Informativa sulla privacy",
    invite_encrypted_email: "Invita amici a provare l'email crittografata",
    password_set: "Password impostata",
    sending_as: "Invio come",
    auto_expire_after: "Scadenza automatica dopo",
    n_days: "{{count}} giorni",
    change_password_label: "Cambia password",
    set_password_label: "Imposta password",
    require_password_expiry:
      "Richiedi una password per visualizzare questa email dopo la scadenza.",
    enter_password_optional: "Inserisci password (opzionale)",
    developer_label: "Sviluppatore",
    developer_mode_enabled: "Modalità sviluppatore attivata",
    developer_mode_disabled: "Modalità sviluppatore disattivata",
    taps_to_developer_mode: "{{count}} tocco/i per la modalità sviluppatore",
    service_workers_unregistered: "Service worker annullati",
    disable_developer_mode: "Disattiva modalità sviluppatore",
    storage_keys: "Chiavi di archiviazione",
    no_contacts_found_device: "Nessun contatto trovato sul dispositivo",
    no_new_contacts_imported: "Nessun nuovo contatto importato",
    sender_blocked: "Mittente bloccato",
    snooze_label: "Posticipa",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Link social",
    attachments_label: "Allegati",
    custom_fields_label: "Campi personalizzati",
    contact_1: "Contatto 1",
    contact_2: "Contatto 2",
    phone_colon: "Telefono:",
    address_colon: "Indirizzo:",
    icon_label: "Icona",
    color_label: "Colore",
    icon_optional: "Icona (opzionale)",
    label_preview: "Anteprima etichetta",
    verify_setup: "Verifica configurazione",
    share_aster_mail_label: "Condividi Aster Mail",
    more_actions: "Altre azioni",
    compose_email_label: "Componi email",
    open_menu_label: "Apri menu",
    edit_contact: "Modifica contatto",
    new_contact: "Nuovo contatto",
    contact_needs_identity:
      "Aggiungi un nome, un'email o un numero di telefono",
    empty: "Vuoto",
    disabled: "Disattivato",
    ghost_mode_title: "Modalità Ghost",
    ghost_mode_description:
      "Rispondi da un alias usa e getta. Il tuo vero indirizzo resta nascosto.",
    edit_folder: "Modifica cartella",
    edit_label: "Modifica etichetta",
    communication_history: "Cronologia comunicazioni",
    no_email_history: "Nessuna cronologia email con questo contatto ancora",
    load_more: "Carica altro",
    selected_count: "{{ count }} selezionato/i",
    call: "Chiama",
    email_section: "E-mail",
    phone_section: "Telefono",
    work_section: "Lavoro",
    birthday_section: "Compleanno",
    address_section: "Indirizzo",
    social_section: "Social",
    notes_section: "Note",
    name_section: "Nome",
    delete_confirm_phrase: "elimina il mio account",
    legal_agree_prefix: "Creando un account, accetti i nostri",
    and_word: "e",
    external_link_warning:
      "Sta per lasciare Aster per un sito esterno. Apra questo link solo se si fida della destinazione.",
    dont_show_warning_again: "Non mostrare più questo avviso",
    unknown_label: "Sconosciuto",
    n_hours: "{{ count }} ore",
    one_day: "1 giorno",
    vault_locked: "Cassaforte bloccata",
    unlock_vault_to_view:
      "Sblocca la tua cassaforte per visualizzare i contatti",
    delete_contact_confirm:
      "Eliminare definitivamente questo contatto? Questa operazione non può essere annullata.",
    delete_contacts_confirm:
      "Eliminare definitivamente questi contatti? Questa operazione non può essere annullata.",
    this_contact: "questo contatto",
    all_done: "Tutto fatto",
    continue_label: "Continua",
    send_invite_via_email: "Invia invito via email",
    copy_invite_link: "Copia link di invito",
    share_on_social: "Condividi sui social",
    check_out_aster_mail:
      "Dai un'occhiata ad Aster Mail, un modo migliore di gestire la tua email.",
    n_lines: "{{ count }} righe",
    n_lines_one: "{{ count }} riga",
    hide_details: "Nascondi dettagli",
    show_details: "Mostra dettagli",
    not_phishing: "Non è phishing",
    auth_fail_banner_title: "Impossibile confermare il mittente.",
    auth_fail_banner_body:
      "Aster non è riuscito a confermare che questa email provenga dall'indirizzo mostrato, e potrebbe essere falsificata. Prima di aprire link o allegati, verifichi il mittente attraverso un altro canale. Il suo account non è interessato.",
    shipment_update: "Aggiornamento spedizione",
    track_package: "Traccia pacco",
    tracking_number: "Numero di tracciamento",
    estimated_delivery: "Consegna stimata",
    view_blocked_content_details: "Visualizza dettagli contenuto bloccato",
    n_images: "{{ count }} immagini",
    n_items: "{{ count }} elementi",
    n_items_one: "{{ count }} elemento",
    ctrl_click_to_open: "Ctrl+Click per aprire",
    user_id_label: "ID utente",
    platform_label: "Piattaforma",
    viewport_label: "Area visibile",
    screen_label: "Schermo",
    user_agent_label: "User agent",
    cc_bcc_label: "CC/CCN",
    secured_by_aster_mail: "Protetto da",
    press_shortcut_to_send: "Premi ⌘+Invio per inviare",
    session_expired_sign_in:
      "La tua sessione è terminata. Accedi di nuovo per continuare. I tuoi dati e le tue bozze sono salvati sul server.",
    signed_out_inactivity:
      "Per proteggere il tuo account, sei stato disconnesso dopo un periodo di inattività. Accedi di nuovo per continuare.",
    emails_snoozed: "Email posticipate",
    emails_will_reappear: "{{count}} email riappariranno {{time}}",
    snoozing_emails: "Posticipazione email...",
    no_senders_with_multiple_emails: "Nessun mittente con più email",
    count_emails: "{{count}} email",
    snooze_until: "Posticipa fino a",
    select_destination_folder: "Seleziona cartella di destinazione",
    no_folders_available: "Nessuna cartella disponibile",
    submitting: "Invio in corso...",
    suspended_alert:
      "Questo account è stato usato in un modo che viola i {terms}.",
    suspended_alert_terms: "Termini di servizio di Aster",
    suspended_since_with_deletion:
      "Questo account non è più disponibile dal {date}. A partire dal {deletion_date}, potrebbe essere preso in considerazione per l'eliminazione.",
    suspended_since: "Questo account non è più disponibile dal {date}.",
    suspended_reason_bulk_email:
      "Questo account ha inviato email di massa non richieste.",
    suspended_reason_impersonation:
      "Questo account è stato usato per fingersi una persona o un'azienda, o per ingannare altre persone.",
    suspended_reason_too_many_accounts:
      "Questo account supera il numero di account che una persona può avere.",
    suspended_title: "Questo account è sospeso",
    suspended_appeal_hint:
      "Se pensi che si tratti di un errore, puoi presentare un ricorso. Aster esamina ogni ricorso e risponde via email.",
    suspended_download_hint:
      "Puoi ancora scaricare una copia dei tuoi dati. La tua posta viene decifrata solo su questo dispositivo, quindi nessun altro può leggere l'esportazione.",
    suspended_download: "Scarica i tuoi dati",
    suspended_start_appeal: "Presenta ricorso",
    suspended_limited_access:
      "Finché questo account è sospeso, puoi presentare ricorso, scaricare i tuoi dati o uscire.",
    settings_disabled_suspended:
      "Le impostazioni sono disattivate mentre il suo account è sospeso. Per presentare ricorso o ottenere maggiori dettagli, contatti hello@astermail.org.",
    new_email_body: "Hai una nuova email",
    new_emails_body_one: "Hai {{count}} nuova email",
    new_emails_body: "Hai {{count}} nuove email",
    new_emails_body_other: "Hai {{count}} nuove email",
    create_ghost_alias: "Crea alias Ghost",
    hide_real_address_expiry:
      "Nascondi il tuo vero indirizzo (scadenza {{days}}g)",
    sender_group_primary: "Principale",
    sender_group_aliases: "Alias",
    sender_group_custom_domains: "Domini personalizzati",
    sender_group_external: "Account esterni",
    sender_group_ghost: "Ghost",
    sender_search_or_type: "Cerca o digita un nuovo indirizzo",
    sender_group_new_address: "Nuovo indirizzo",
    sender_invalid_typed_address: "Inserisci un indirizzo valido su {{domain}}",
    sender_type_alias: "Alias",
    sender_type_domain: "Dominio",
    sender_type_external: "Esterno",
    sender_type_ghost: "Ghost",
    recovery_email_label: "Email di recupero",
    check_spam_folder_note:
      "Non hai ricevuto l'email? Controlla la cartella spam. Il link scade tra 24 ore.",
    job_title_at_company: "{{ job_title }} presso {{ company }}",
    export_all_contacts: "Esporta tutti i contatti",
    export_filtered_count: "Esporta filtrati ({{ count }})",
    no_contacts_yet: "Nessun contatto ancora",
    add_contacts_quick_email_hint:
      "Aggiungi contatti per inviare email alle persone con cui comunichi spesso",
    no_contacts_match: 'Nessun contatto corrisponde a "{{ query }}"',
    contact_count_one: "{{count}} contatto",
    contact_count_other: "{{count}} contatti",
    n_of_n_contacts: "{{ filtered }} di {{ total }}",
    contact_groups: "Gruppi",
    new_group: "Nuovo gruppo",
    create_contact_group: "Crea gruppo",
    rename_contact_group: "Rinomina gruppo",
    delete_contact_group: "Elimina gruppo",
    contact_group_name: "Nome del gruppo",
    enter_contact_group_name: "Inserisci un nome per il gruppo",
    manage_contact_groups: "Gestisci gruppi",
    no_contact_groups_yet: "Nessun gruppo",
    contact_group_name_too_long:
      "I nomi dei gruppi possono contenere fino a {{ max }} caratteri.",
    contact_group_already_exists: "Esiste già un gruppo con questo nome.",
    contact_group_limit_reached: "Puoi creare fino a {{ max }} gruppi.",
    failed_to_fetch_contact_groups:
      "I gruppi non sono stati caricati. Riprova.",
    failed_to_save_contact_group: "Il gruppo non è stato salvato. Riprova.",
    failed_to_create_contact_group: "Il gruppo non è stato creato. Riprova.",
    failed_to_update_contact_groups:
      "L’appartenenza al gruppo non è stata aggiornata.",
    contacts_added_to_group: "{{count}} contatti aggiunti al gruppo",
    contacts_added_to_group_one: "{{count}} contatto aggiunto al gruppo",
    contacts_added_to_group_other: "{{count}} contatti aggiunti al gruppo",
    contacts_removed_from_group: "{{count}} contatti rimossi dal gruppo",
    contacts_removed_from_group_one: "{{count}} contatto rimosso dal gruppo",
    contacts_removed_from_group_other: "{{count}} contatti rimossi dal gruppo",
    send_email: "Invia email",
    folder_preview: "Anteprima cartella",
    rename_label: "Rinomina etichetta",
    rename_label_description: "Inserisci un nuovo nome per questa etichetta",
    change_label_color: "Cambia colore etichetta",
    change_label_icon: "Cambia icona etichetta",
    select_an_icon: "Seleziona un'icona",
    delete_label: "Elimina etichetta",
    label_permanently_deleted_warning:
      "L'etichetta verrà rimossa da ogni email che la contiene. Questa operazione non può essere annullata. Le email stesse restano nel suo account.",
    confirm_delete_label: "Sei sicuro di voler eliminare l'etichetta",
    add_another_email_count: "Aggiungi un'altra email ({{current}}/{{max}})",
    n_messages_count: "{{count}} messaggi",
    n_messages_count_one: "{{count}} messaggio",
    n_messages_count_other: "{{count}} messaggi",
    unable_to_decrypt: "Impossibile aprire questo messaggio",
    decrypt_session_expired_message:
      "Impossibile aprire questo messaggio su questo dispositivo. Questo accade spesso quando la sessione è terminata. Il suo messaggio e le sue chiavi sul server sono invariati.",
    decrypt_try_sign_out:
      "Per ricaricare le sue chiavi, esca e acceda di nuovo. Se il messaggio continua a non aprirsi, contatti hello@astermail.org.",
    message_end_to_end_encrypted: "Questo messaggio è crittografato end-to-end.",
    files_end_to_end_encrypted: "Questi file sono crittografati end-to-end.",
    files_protected_in_transit:
      "Questi file sono stati protetti e crittografati durante il transito.",
    changed_file_title: "Questo file non corrisponde",
    changed_file_desc:
      "Questo file non corrisponde a quello inviato con questo messaggio, quindi potrebbe essere stato sostituito. Se non lo riconosci, non aprirlo.",
    file_unverified_desc:
      "Aster non può confermare che questo file sia rimasto invariato dopo l'importazione.",
    files_outside_encrypted_label: "Fuori dal messaggio crittografato",
    files_outside_encrypted:
      "Questi file non fanno parte del messaggio crittografato. Aprili solo se ti fidi del mittente.",
    subject_too_long:
      "Il suo oggetto supera il limite di 998 caratteri. Usi un oggetto più breve.",
    duplicate_send_blocked:
      "Questo messaggio è appena stato inviato. Controlla la cartella Inviata prima di inviarlo di nuovo.",
    empty_body_error:
      "Aggiungi un oggetto o del testo al messaggio prima di inviarlo.",
    allow_sender: "Aggiungi alla lista consentiti",
    remove_from_allowlist_action: "Rimuovi dalla lista consentiti",
    failed_to_allow_sender:
      "Questo mittente non è stato aggiunto all'elenco dei consentiti. Riprova.",
    press_enter: "Invio",
    press_enter_to_view_all: "Premi Invio per vedere tutti i risultati",
    stop: "Interrompi",
    more_aliases: "{{count}} altri alias",
    profile: "Profilo",
    sending_in_seconds: "Invio tra {{seconds}} secondi...",
    sending_in_one_second: "Invio tra 1 secondo...",
    message_will_be_sent_shortly: "Il suo messaggio verrà inviato a breve",
    remove_recovery_email: "Rimuovi email di recupero",
    step_up_description:
      "Per la tua sicurezza, conferma la password per continuare.",
    step_up_error: "Password o codice di verifica errati. Riprova.",
    step_up_key_needs_browser:
      "L'app desktop non può usare chiavi di sicurezza o passkey. Per apportare questa modifica, apri Aster nel browser.",
    step_up_security_key_hint:
      "Dopo aver inserito la password, ti verrà chiesto di verificare con la tua chiave di sicurezza.",
    security_key_add_step_up_hint:
      "Dopo aver inserito la password, verifica con una chiave di sicurezza già presente nel tuo account. La nuova chiave si aggiunge nel passaggio successivo.",
    security_key_add_ready:
      "Collega la chiave di sicurezza che vuoi aggiungere, quindi seleziona Continua.",
    security_key_confirmation_expired:
      "La conferma è scaduta. Conferma di nuovo la password per continuare.",
    security_key_error_canceled:
      "La richiesta della chiave di sicurezza è stata annullata. Riprova quando vuoi.",
    security_key_error_timed_out:
      "La richiesta della chiave di sicurezza è scaduta. Riprova e tocca la chiave quando il browser lo chiede.",
    security_key_error_already_registered:
      "Questa chiave di sicurezza è già presente nel tuo account. Usa un'altra chiave.",
    security_key_error_not_supported:
      "Le chiavi di sicurezza non sono disponibili in questo browser o in questa pagina. Prova con un altro browser.",
    security_key_error_needs_pin:
      "Questa chiave di sicurezza non può completare la richiesta. Se la chiave non ha un PIN, impostane uno e riprova.",
    security_key_error_not_recognized:
      "Aster non ha potuto verificare una chiave di sicurezza già presente nel tuo account. Collega una chiave che hai già aggiunto, non quella nuova, e riprova.",
    security_key_error_failed:
      "Si è verificato un problema con la chiave di sicurezza. Riprova.",
    recovery_email_removed: "Email di recupero rimossa",
    recovery_email_hidden: "Salvato in questo account",
    recovery_email_delivery_description:
      "Per ricevere i messaggi di reimpostazione della password e dell'account a questo indirizzo, Aster Mail deve conservarne una copia leggibile sul server.",
    recovery_email_delivery_allow: "Consenti email di recupero",
    recovery_email_delivery_allowed:
      "Le email di recupero sono attive per questo indirizzo.",
    recovery_email_delivery_failed:
      "Impossibile attivare le email di recupero. Riprova.",
    failed_save_profile_color: "Il colore scelto non è stato salvato. Riprova.",
    image_load_failed:
      "Questa immagine non si è caricata. Prova ad aggiornare la pagina.",
    image_processing_failed:
      "Impossibile preparare questa immagine. Prova con un file diverso.",
    alias_avatar_updated: "Avatar alias aggiornato",
    alias_avatar_removed: "Avatar alias rimosso",
    failed_update_alias_avatar:
      "L'avatar dell'alias non è stato aggiornato. Riprova.",
    alias_display_name_updated: "Nome visualizzato aggiornato",
    failed_update_alias_display_name:
      "Il nome visualizzato non è stato aggiornato. Riprova.",
    display_name_too_long:
      "Questo nome visualizzato supera il limite di lunghezza. Usa un nome più breve.",
    add_display_name_placeholder: "Aggiungi nome visualizzato",
    edit_display_name: "Modifica nome visualizzato",
    alias_note_updated: "Nota aggiornata",
    alias_websites_updated: "Siti web aggiornati",
    failed_update_alias_websites: "Impossibile salvare i siti web. Riprova.",
    alias_website_invalid:
      "Non sembra un indirizzo web valido. Prova con qualcosa come example.com.",
    alias_websites_limit_reached: "Puoi salvare fino a 10 siti web per alias.",
    add_alias_website: "Aggiungi sito web",
    add_alias_website_placeholder: "Aggiungi un sito su cui ti sei registrato",
    alias_add_details: "Aggiungi dettagli",
    alias_websites_count: "{{count}} siti web",
    remove_alias_website: "Rimuovi sito web",
    failed_update_alias_note: "Riprova.",
    alias_note_too_long:
      "Questa nota supera il limite di lunghezza. Usa una nota più breve.",
    add_alias_note_placeholder: "Aggiungi nota",
    edit_alias_note: "Modifica nota",
    change_alias_avatar: "Cambia immagine del profilo",
    remove_alias_avatar: "Rimuovi immagine del profilo",
    alias_avatars_locked:
      "Gli avatar personalizzati sono disponibili con i piani a pagamento. Passa a un piano superiore per attivarli.",
    not_now: "Non adesso",
    change_icon: "Cambia icona",
    more_information: "Ulteriori informazioni",
    scanning_mailbox: "Scansione della casella postale...",
    marking_as_read_count:
      "Contrassegno {{completed}} di {{total}} come lette...",
    trash_empty_failed:
      "Impossibile svuotare il Cestino. Riprova tra qualche istante. Non è stato rimosso nulla.",
    conversations_starred_bulk:
      "{{count}} conversazione/i contrassegnata/e come speciale/i",
    conversations_unstarred_bulk:
      "{{count}} conversazione/i rimossa/e dai preferiti",
    conversations_moved_to_inbox_bulk:
      "{{count}} conversazione/i spostata/e nella posta in arrivo",
    conversations_marked_as_not_spam_bulk:
      "{{count}} conversazione/i contrassegnata/e come non spam",
    bulk_action_partially_applied:
      "{{count}} di {{total}} conversazioni aggiornate. Le altre non sono cambiate.",
    bulk_action_truncated:
      "Questa esecuzione ha interessato i primi {{count}} messaggi. Eseguila di nuovo per completare il resto.",
    bulk_action_continues_in_background:
      "I messaggi rimanenti sono ancora in aggiornamento in background.",
    select_none: "Nessuna",
    select_read: "Lette",
    select_unread: "Non lette",
    select_starred: "Speciali",
    select_unstarred: "Non speciali",
    select_label: "Seleziona",
    simple_toolbar: "Semplice",
    advanced_toolbar: "Avanzato",
    switch_to_simple: "Passa a semplice",
    switch_to_advanced: "Passa ad avanzato",
    star_selected: "Speciale",
    all_short: "Tutti",
    search_failed_try_again:
      "La ricerca non è stata completata. Riprova tra qualche istante.",
    search_load_failed_try_again:
      "Impossibile caricare le email per la ricerca. Riprova. La tua posta è al sicuro.",
    failed_to_set_folder_password:
      "La password della cartella non è stata salvata. Riprova. Il contenuto della cartella non è cambiato.",
    failed_to_change_folder_password:
      "La password della cartella non è cambiata. Riprova. La password precedente funziona ancora.",
    failed_to_remove_folder_password:
      "Impossibile rimuovere la password della cartella. Riprova. La cartella resta bloccata.",
    action_undone: "Azione annullata",
    wkd_encrypted_description:
      "Crittografato con la chiave pubblica pubblicata del destinatario.",
    sender_verified: "Mittente verificato",
    sender_verified_desc:
      "La firma su questo messaggio corrisponde alla chiave pubblicata del mittente.",
    sender_invalid: "La firma del mittente non corrispondeva",
    sender_invalid_desc:
      "Questo messaggio è firmato, ma la firma non corrisponde all'identità pubblicata dal mittente. Potrebbe essere stato alterato o inviato da qualcun altro. Prima di agire su qualcosa di importante, verificalo attraverso un altro canale.",
    sender_invalid_short: "Firma non corrispondente",
    sender_no_keys: "Impossibile verificare l'identità di questo mittente",
    sender_no_keys_desc:
      "Impossibile cercare l'identità di questo mittente, quindi Aster non può confermare che il messaggio provenga da questa persona. Presta attenzione a qualsiasi contenuto sensibile.",
    sender_unsigned: "Il mittente non ha firmato questa email",
    sender_unsigned_desc:
      "Questo messaggio non è firmato, quindi Aster non può confermare che provenga da questo mittente. Presta attenzione a qualsiasi contenuto sensibile.",
    sender_signed: "Firmato",
    sender_signed_desc:
      "Questo messaggio è firmato con la chiave pubblicata del mittente. Aster non può confermare che la firma includa l'oggetto, il nome del mittente, i destinatari o la data.",
    device_revoked:
      "Questo dispositivo è stato rimosso dal suo account ed è stato disconnesso. Se non è stato lei, cambi subito la password su astermail.org/security.",
    pin_preferred_sender: "Fissa come mittente preferito",
    unpin_preferred_sender: "Rimuovi mittente preferito",
    pending_deletion_title: "Account programmato per l'eliminazione",
    pending_deletion_days:
      "L'eliminazione del tuo account è prevista tra {{days}} giorni. Annulla l'eliminazione per mantenere l'account e recuperare l'accesso alla posta.",
    pending_deletion_body:
      "Il tuo account è programmato per l'eliminazione. Annulla l'eliminazione per mantenere l'account e ripristinare l'accesso alla posta.",
    pending_deletion_sign_out: "Esci",
    pending_deletion_error:
      "Non è stato possibile ripristinare il tuo account. Riprova.",
    pending_deletion_keep: "Mantieni il mio account",
    pending_deletion_cancelling: "Annullamento...",
    family_2fa_title: "Autenticazione a due fattori richiesta",
    family_2fa_body:
      "Il tuo piano famiglia richiede l'autenticazione a due fattori. Attivala per continuare a usare questo account.",
    family_2fa_action: "Attiva l'autenticazione a due fattori",
    family_2fa_sign_out: "Esci",
    n_more_recipients: "+{{count}} altri",
    file_exceeds_max_size:
      '"{{name}}" supera il limite di {{size}} per singolo file. Usa un file più piccolo o condividi un link.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" supera il limite di {{size}} per file del tuo piano. Passando a un piano superiore sale a {{max_size}}.',
    adding_file_would_exceed_limit:
      'Aggiungendo "{{name}}" i suoi allegati supererebbero il limite di {{size}}. Rimuova prima un file o lo invii in un\'email separata.',
    file_already_attached: '"{{name}}" è già allegato a questa email.',
    metadata_not_removed:
      "Impossibile rimuovere i metadati nascosti da {{names}}. Il file è stato allegato invariato.",
    failed_to_read_named_file:
      'Impossibile leggere "{{name}}". Prova con un file diverso.',
    unknown_error: "Si è verificato un problema. Riprova.",
    unsaved_changes_title: "Vuoi eliminare le modifiche?",
    unsaved_changes_body:
      "I dati che hai inserito non sono salvati. Se chiudi questo modulo ora, andranno persi.",
    unknown_sender: "Sconosciuto",
    unknown_merchant: "Commerciante sconosciuto",
    uncategorized: "Non categorizzato",
    draft_category: "Bozza",
    scheduled_category: "Programmata",
    account_suspended: "Il suo account è sospeso.",
    account_limit_reached:
      "Ha raggiunto il limite di account per questa rete. Se le sembra un errore, contatti hello@astermail.org.",
    health_check_failed: "La diagnostica non è stata completata. Riprova.",
    print_from: "Da:",
    print_to: "A:",
    print_cc: "Cc:",
    print_bcc: "Ccn:",
    print_date: "Data:",
    print_no_subject: "(Nessun oggetto)",
    print_email_title: "E-mail",
    save_recovery_codes_title: "Codici di recupero Aster Mail",
    save_recovery_codes_dialog: "Salva codici di recupero",
    recovery_pdf_title: "Codici di recupero Aster",
    recovery_pdf_keep_safe: "CONSERVA QUESTO DOCUMENTO AL SICURO",
    recovery_pdf_account: "Account:",
    recovery_pdf_generated: "Generato:",
    recovery_pdf_important_warning: "Importante",
    recovery_pdf_code_used_once:
      "Ogni codice può essere usato una sola volta.",
    recovery_pdf_store_secure:
      "Conserva questo documento in un luogo sicuro (cassaforte, deposito bancario)",
    recovery_pdf_no_digital:
      "NON conservare digitalmente o condividere con nessuno",
    recovery_pdf_unrecoverable:
      "Senza questi codici, nessuno può riportarla in questo account se dimentica la password, e la sua posta crittografata andrebbe persa per sempre.",
    recovery_pdf_your_codes: "I tuoi codici di recupero",
    recovery_pdf_used: "Usato",
    recovery_pdf_footer: "Aster Mail - Email crittografata end-to-end",
    recovery_text_title: "CODICI DI RECUPERO ASTER MAIL",
    recovery_text_keep_safe: "CONSERVA QUESTO FILE AL SICURO",
    recovery_text_store_secure: "Conserva questo file in un luogo sicuro",
    recovery_text_no_share: "NON condividere con nessuno",
    recovery_text_unrecoverable:
      "Senza questi codici, nessuno può riportarla in questo account se dimentica la password.",
    recovery_text_your_codes: "I TUOI CODICI DI RECUPERO:",
    recovery_text_mark_used: "Segna i codici come usati:",
    recovery_text_code_used_on: "Codice {{ number }} usato il: ____________",
    custom_fields: "Campi personalizzati",
    click_to_add_value: "Clicca per aggiungere valore...",
    no_custom_fields_yet: "Nessun campo personalizzato definito ancora",
    and_n_more: "E {{count}} altri...",
    import_one_contact: "Importa 1 contatto",
    import_n_contacts: "Importa {{count}} contatti",
    one_email: "1 e-mail",
    use_biometry_to_unlock: "Usa {{name}} per sbloccare",
    unlock_with_biometry: "Sblocca con {{name}}",
    images_count: "{{count}} immagini",
    blocked_items_count: "{{count}} elementi",
    n_more: "+{{count}} altri",
    x_of_y: "{{ current }} di {{ total }}",
    back_to_inbox: "Torna alla posta in arrivo",
    to_recipient: "a",
    on_separator: "il",
    time_days_short: "g",
    time_hours_short: "h",
    time_minutes_short: "min",
    time_seconds_short: "s",
    folder_fallback: "cartella",
    label_fallback: "etichetta",
    permission_denied:
      "Non ha l'autorizzazione per farlo. Se le sembra un errore, contatti il suo amministratore.",
    n_contacts_imported: "{{ count }} contatti importati",
    n_contacts_imported_one: "{{ count }} contatto importato",
    yourname_placeholder: "tuonome",
    contacts_deleted: "{{ count }} contatto/i eliminato/i",
    contacts_starred: "{{ count }} contatto/i contrassegnato/i come speciale/i",
    contacts_unstarred: "{{ count }} contatto/i rimosso/i dai preferiti",
    auth_fail_tooltip_intro:
      "Questo messaggio non ha superato questi controlli sul mittente:",
    auth_fail_tooltip_spf:
      "Il server che ha inviato questo non è un mittente approvato per il dominio nella riga From.",
    auth_fail_tooltip_dkim:
      "La firma del mittente è mancante o non corrisponde, quindi Aster non può confermare che il messaggio non sia stato modificato in transito.",
    auth_fail_tooltip_dmarc:
      "La politica del proprio dominio dice che messaggi come questo dovrebbero essere rifiutati.",
    label_system_inbox: "Posta in arrivo",
    label_system_sent: "Inviata",
    label_system_drafts: "Bozze",
    label_system_trash: "Cestino",
    label_system_spam: "Spam",
    label_system_archive: "Archivio",
    onboarding_checklist_title: "Inizia",
    onboarding_checklist_install_app: "Installa l'app",
    onboarding_checklist_import_mail: "Importa la tua vecchia posta",
    onboarding_checklist_recovery_method: "Aggiungi un metodo di recupero",
    onboarding_checklist_domain_heading: "Usa un dominio personalizzato",
    onboarding_checklist_domain_badge: "Facoltativo",
    onboarding_checklist_domain_get: "Ottieni un dominio personalizzato",
    onboarding_checklist_domain_existing: "Usa un dominio che possiedi",
    onboarding_checklist_hide_forever:
      "Nascondi definitivamente l'elenco dei tutorial",
    onboarding_checklist_shortcuts: "Abbreviazioni da tastiera",
    onboarding_checklist_open: "Mostra l'elenco dei tutorial",
    onboarding_checklist_close: "Chiudi l'elenco dei tutorial",
    onboarding_checklist_task_done: "Completato",
    onboarding_checklist_first_email: "Invia la tua prima email",
    recovery_reminder_title: "Aggiungi un modo per rientrare nel tuo account",
    recovery_reminder_body:
      "Aster cifra la tua posta con la tua password, quindi nessuno può reimpostarla per te. Aggiungi un'email di recupero per mantenere l'accesso.",
    recovery_reminder_action: "Aggiungi email di recupero",
    recovery_reminder_later: "Più tardi",
    recovery_reminder_dont_show_again: "Non mostrare più",
    recovery_email_reminder: "Promemoria email di recupero",
    recovery_email_reminder_description:
      "Mostra un promemoria sui tuoi dispositivi finché non aggiungi un'email di recupero.",
    two_factor_prompt_banner:
      "Proteggi il tuo account con l'autenticazione a due fattori.",
    two_factor_prompt_action: "Attiva",
    two_factor_prompt_later: "Non ora",
    recovery_codes_reminder_title: "Salva i tuoi codici di recupero",
    recovery_codes_reminder_body:
      "Aster cifra la tua posta con la tua password, quindi nessuno può reimpostarla per te. I codici di recupero sono l'unico modo per tornare alla tua posta cifrata.",
    recovery_codes_reminder_action: "Ottieni codici di recupero",
    recovery_codes_low_reminder_title: "Ti restano pochi codici di recupero",
    recovery_codes_low_reminder_body:
      "Ogni codice funziona una volta e te ne restano {{count}}. Ottieni nuovi codici per non perdere l'accesso.",
    recovery_codes_low_reminder_body_one:
      "Ogni codice funziona una volta e te ne resta {{count}}. Ottieni nuovi codici per non perdere l'accesso.",
    recovery_codes_low_reminder_action: "Ottieni nuovi codici",
    recovery_codes_refresh_title: "Ottieni nuovi codici di recupero",
    recovery_codes_refresh_body:
      "I tuoi codici di recupero non sono più aggiornati. Ottieni nuovi codici e salvali in un luogo sicuro. Quando hai i nuovi codici, quelli vecchi non funzionano più.",
    recovery_phrase_migrate_title: "Passa ai codici di recupero",
    recovery_phrase_migrate_body:
      "Le frasi di recupero stanno per essere rimosse. Ottieni ora i codici di recupero per poter ancora recuperare il tuo account.",
    recovery_phrase_migrate_action: "Ottieni codici",
    plan_prompt_title: "Sei sul piano gratuito",
    plan_prompt_body:
      "I piani a pagamento aggiungono più spazio, domini personalizzati e alias illimitati.",
    plan_prompt_action: "Vedi i piani",
    plan_prompt_dismiss: "Ignora",
    or: "o",
    help: "Aiuto",
    go_to_inbox: "Vai alla posta in arrivo",
    removing: "Rimozione...",
    upgrade_tooltip: "Ottieni più spazio, alias e domini personalizzati",
    dns_host_leave_blank: "Lascia vuoto",
    dns_host_provider_hint:
      "{{provider}} usa questo formato per il campo host. Copialo esattamente come mostrato.",
    dns_host_zone_hint:
      "Questo nome host è relativo a {{zone}}, il dominio in cui gestisci i record DNS.",
    dns_full_record_name: "Nome completo del record",
    purchase_congrats_title: "Congratulazioni",
    recipient_key_outdated: "La chiave del destinatario non è aggiornata",
    recipient_key_outdated_desc:
      "La chiave pubblicata di questo destinatario è scaduta o non valida, quindi il messaggio non può essere cifrato end-to-end. Verrà inviato protetto solo durante il transito.",
    post_quantum_unavailable_title:
      "Inviare senza crittografia post-quantistica?",
    post_quantum_send_anyway: "Invia comunque",
    key_trust_change_title: "La chiave di crittografia è cambiata",
    key_trust_change_message:
      "La chiave di crittografia di {{recipients}} è cambiata dall’ultima ricerca. Verifica la nuova impronta con il destinatario su un altro canale prima di inviare.",
    key_trust_change_detail: "{{email}}: prima {{prior}}, ora {{current}}.",
    key_trust_unreadable_message:
      "La chiave di crittografia salvata di {{recipients}} non può essere letta su questo dispositivo. Verifica l’impronta attuale con il destinatario su un altro canale prima di inviare.",
    key_trust_unreadable_detail: "{{email}}: ora {{current}}.",
    key_trust_own_message:
      "La chiave di crittografia del tuo indirizzo {{recipients}} è cambiata. Se non hai reimpostato le chiavi né configurato un nuovo dispositivo, non considerare attendibile la nuova chiave.",
    key_trust_change_confirm: "Considera attendibile la nuova chiave",
    key_trust_missing_title: "Chiave di crittografia non trovata",
    key_trust_missing_message:
      "Su questo dispositivo era salvata una chiave di crittografia per {{recipients}}, ma ora non è disponibile alcuna chiave. Se continui, questo messaggio viene inviato senza crittografia end-to-end. Verifica con il destinatario su un altro canale prima di inviare.",
    key_trust_missing_detail: "{{email}}: era {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: la chiave salvata non può essere letta.",
    key_trust_missing_confirm: "Invia senza crittografia",
    key_trust_external_title: "Inviare senza crittografia end-to-end?",
    key_trust_external_message:
      "Questo dispositivo ha un record di crittografia end-to-end per {{recipients}}, ma ora il server segnala un indirizzo esterno ad Aster. Se continui, questo messaggio viene inviato senza crittografia end-to-end e il server può leggerlo. Verifica con il destinatario su un altro canale prima di inviare.",
    key_trust_account_key_detail:
      "{{email}} chiave dell'account: prima {{prior}}, ora {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} chiave di identità: prima {{prior}}, ora {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} chiave dell'account: ora {{current}}, mai confermata prima.",
    key_trust_identity_key_new_detail:
      "{{email}} chiave di identità: ora {{current}}, mai confermata prima.",
    key_trust_first_files_title: "Primo invio di file",
    key_trust_first_files_message:
      "Non hai ancora inviato file a {{recipients}} da questo dispositivo. Per controllare prima la chiave di crittografia, confronta l'impronta con questa persona in un altro modo. Puoi anche continuare senza confrontarla.",
    key_trust_earlier_contact_title: "Controlla la chiave prima di inviare file",
    key_trust_earlier_contact_message:
      "Per controllare la chiave di crittografia di {{recipients}}, confronta l'impronta con questa persona in un altro modo. Puoi anche continuare senza confrontarla. Aster Mail potrebbe chiederlo una volta per un contatto che avevi prima di questo aggiornamento.",
    key_trust_unconfirmed_title: "Chiave di crittografia non confermata",
    key_trust_unconfirmed_message:
      "Questo dispositivo non ha confermato la chiave di crittografia di {{recipients}}. Prima di continuare, confronta l'impronta con questa persona in un altro modo.",
    key_trust_unconfirmed_detail: "Impronta attuale di {{email}}: {{current}}.",
    key_trust_undated_detail:
      "Non è possibile confermare la data di firma della nuova chiave di {{email}}, ma una chiave che hai salvato in precedenza ne aveva una.",
    key_trust_account_only_detail:
      "{{email}} ha usato la crittografia Aster nelle email che hai ricevuto, ma ora è pubblicata solo una chiave dell'account.",
    key_trust_unsigned_detail:
      "Non è stato possibile confermare questa nuova chiave con la chiave dell'account che hai salvato per {{email}}. Succede quando un contatto reimposta il proprio account o rinnova le chiavi dell'account, ma la chiave potrebbe anche essere stata pubblicata da qualcun altro. Prima di considerarla attendibile, contatta {{email}} in un altro modo e confronta la chiave. Se la consideri attendibile, una verifica precedente del numero di sicurezza non è più valida.",
    key_trust_unconfirmed_confirm: "Considera attendibile la chiave",
    post_quantum_downgrade_title:
      "Inviare senza le chiavi post-quantistiche previste?",
    post_quantum_downgrade_message:
      "{{recipients}} pubblica chiavi post-quantistiche, ma Aster non ne ha trovata nessuna che possa confermare per questo messaggio. Può dipendere da un problema del server oppure da una manomissione della ricerca delle chiavi. Per mantenere la protezione post-quantistica, annulla e riprova più tardi.",
    post_quantum_unverified_message:
      "Aster non ha potuto confermare le chiavi post-quantistiche di {{recipients}}, quindi questo messaggio può usare solo la cifratura end-to-end standard. Riprova tra poco oppure chiedi di aprire Aster per ripubblicare le chiavi.",
    post_quantum_unavailable_message:
      "{{recipients}} non ha ancora pubblicato chiavi post-quantistiche, quindi questo messaggio può usare solo la cifratura end-to-end standard. Chiedigli di aprire Aster o di aggiornare l’app per riattivare la protezione post-quantistica.",
    too_many_attachments:
      "Una e-mail può contenere {{count}} allegati. Invia il resto in un’altra e-mail.",
    more_folders_one: "{{count}} altra cartella",
    more_folders_other: "{{count}} altre cartelle",
    more_labels_one: "{{count}} altra etichetta",
    more_labels_other: "{{count}} altre etichette",
    more_aliases_one: "{{count}} altro alias",
    more_aliases_other: "{{count}} altri alias",
    in_x_minutes_one: "Tra {{count}} minuto",
    in_x_minutes_other: "Tra {{count}} minuti",
    minutes_remaining_one: "Manca {{count}} minuto",
    minutes_remaining_other: "Mancano {{count}} minuti",
    hours_remaining_one: "Manca {{count}} ora",
    hours_remaining_other: "Mancano {{count}} ore",
    days_remaining_one: "Manca {{count}} giorno",
    days_remaining_other: "Mancano {{count}} giorni",
    weeks_remaining_one: "Manca {{count}} settimana",
    weeks_remaining_other: "Mancano {{count}} settimane",
    minutes_ago_long_one: "{{count}} minuto fa",
    minutes_ago_long_other: "{{count}} minuti fa",
    hours_ago_long_one: "{{count}} ora fa",
    hours_ago_long_other: "{{count}} ore fa",
    days_ago_long_one: "{{count}} giorno fa",
    days_ago_long_other: "{{count}} giorni fa",
    weeks_ago_long_one: "{{count}} settimana fa",
    weeks_ago_long_other: "{{count}} settimane fa",
    months_ago_long_one: "{{count}} mese fa",
    months_ago_long_other: "{{count}} mesi fa",
    emails_marked_as_read_one: "{{count}} email contrassegnata come letta",
    emails_marked_as_read_other: "{{count}} email contrassegnate come lette",
    emails_archived_one: "{{count}} email archiviata",
    emails_archived_other: "{{count}} email archiviate",
    emails_moved_to_trash_one: "{{count}} email spostata nel cestino",
    emails_moved_to_trash_other: "{{count}} email spostate nel cestino",
    emails_starred_one: "{{count}} email aggiunta ai preferiti",
    emails_starred_other: "{{count}} email aggiunte ai preferiti",
    emails_unstarred_one: "{{count}} email rimossa dai preferiti",
    emails_unstarred_other: "{{count}} email rimosse dai preferiti",
    emails_permanently_deleted_one: "{{count}} email eliminata definitivamente",
    emails_permanently_deleted_other:
      "{{count}} email eliminate definitivamente",
    emails_snoozed_until_one: "{{count}} email posticipata fino a {{time}}",
    emails_snoozed_until_other: "{{count}} email posticipate fino a {{time}}",
    emails_added_to_folder_one: "{{count}} email aggiunta a {{folder}}",
    emails_added_to_folder_other: "{{count}} email aggiunte a {{folder}}",
    emails_will_reappear_one: "{{count}} email riapparirà {{time}}",
    emails_will_reappear_other: "{{count}} email riappariranno {{time}}",
    drafts_deleted_one: "{{count}} bozza eliminata definitivamente",
    drafts_deleted_other: "{{count}} bozze eliminate definitivamente",
    spam_emails_moved_to_trash_one:
      "{{count}} email di spam spostata nel cestino",
    spam_emails_moved_to_trash_other:
      "{{count}} email di spam spostate nel cestino",
    spam_emails_permanently_deleted_one:
      "{{count}} email di spam eliminata definitivamente",
    spam_emails_permanently_deleted_other:
      "{{count}} email di spam eliminate definitivamente",
    newsletters_archived_one: "{{count}} newsletter archiviata",
    newsletters_archived_other: "{{count}} newsletter archiviate",
    conversations_marked_as_spam_bulk_one:
      "{{count}} conversazione contrassegnata come spam",
    conversations_restored_bulk_one: "{{count}} conversazione ripristinata",
    conversations_snoozed_bulk_one: "{{count}} conversazione posticipata",
    conversations_marked_as_read_bulk_one:
      "{{count}} conversazione contrassegnata come letta",
    conversations_marked_as_unread_bulk_one:
      "{{count}} conversazione contrassegnata come da leggere",
    conversations_starred_bulk_one:
      "{{count}} conversazione aggiunta ai preferiti",
    conversations_unstarred_bulk_one:
      "{{count}} conversazione rimossa dai preferiti",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} conversazione spostata nella posta in arrivo",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} conversazione contrassegnata come non spam",
    conversations_removed_from_folder_one:
      "{{count}} conversazione rimossa da {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} conversazione spostata in {{folder}}",
    conversations_removed_label_one:
      "{{count}} conversazione: etichetta {{label}} rimossa",
    conversations_added_label_one:
      "{{count}} conversazione: etichetta {{label}} aggiunta",
    conversations_marked_as_spam_bulk_other:
      "{{count}} conversazioni contrassegnate come spam",
    conversations_restored_bulk_other: "{{count}} conversazioni ripristinate",
    conversations_snoozed_bulk_other: "{{count}} conversazioni posticipate",
    conversations_marked_as_read_bulk_other:
      "{{count}} conversazioni contrassegnate come lette",
    conversations_marked_as_unread_bulk_other:
      "{{count}} conversazioni contrassegnate come da leggere",
    conversations_starred_bulk_other:
      "{{count}} conversazioni aggiunte ai preferiti",
    conversations_unstarred_bulk_other:
      "{{count}} conversazioni rimosse dai preferiti",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} conversazioni spostate nella posta in arrivo",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} conversazioni contrassegnate come non spam",
    conversations_removed_from_folder_other:
      "{{count}} conversazioni rimosse da {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} conversazioni spostate in {{folder}}",
    conversations_removed_label_other:
      "{{count}} conversazioni: etichetta {{label}} rimossa",
    conversations_added_label_other:
      "{{count}} conversazioni: etichetta {{label}} aggiunta",
    contacts_deleted_one: "{{count}} contatto eliminato",
    contacts_deleted_other: "{{count}} contatti eliminati",
    contacts_starred_one: "{{count}} contatto aggiunto ai preferiti",
    contacts_starred_other: "{{count}} contatti aggiunti ai preferiti",
    contacts_unstarred_one: "{{count}} contatto rimosso dai preferiti",
    contacts_unstarred_other: "{{count}} contatti rimossi dai preferiti",
    taps_to_developer_mode_one: "{{count}} tocco al modo sviluppatore",
    taps_to_developer_mode_other: "{{count}} tocchi al modo sviluppatore",
    delete_contacts_confirmation_one:
      "Eliminare {{count}} contatto? Questa azione non può essere annullata.",
    delete_contacts_confirmation_other:
      "Eliminare {{count}} contatti? Questa azione non può essere annullata.",
    sender_count_one: "{{count}} mittente",
    sender_count_other: "{{count}} mittenti",
    email_count_one: "{{count}} email",
    email_count_other: "{{count}} email",
    file_count_one: "{{count}} file",
    file_count_other: "{{count}} file",
    emails_from_senders_archived_one:
      "{{count}} email di {{senders}} archiviata",
    emails_from_senders_archived_other:
      "{{count}} email di {{senders}} archiviate",
    emails_from_senders_deleted_one: "{{count}} email di {{senders}} eliminata",
    emails_from_senders_deleted_other:
      "{{count}} email di {{senders}} eliminate",
    app_lock_attempts_remaining_one: "{{count}} tentativo rimasto",
    app_lock_attempts_remaining_other: "{{count}} tentativi rimasti",
    sender_count: "{{count}} mittenti",
    email_count: "{{count}} email",
    file_count: "{{count}} file",
    images_count_one: "{{count}} immagine",
    images_count_other: "{{count}} immagini",
    contact_count: "{{count}} contatti",
    tray_show: "Mostra Aster Mail",
    tray_quit: "Esci",
    tray_troubleshooting: "Problemi di visualizzazione (finestra vuota o nera)",
    tray_compat_on: "Usa la modalità compatibilità e riavvia (resta attiva)",
    tray_compat_off: "Usa l'accelerazione hardware e riavvia (predefinito)",
    tray_display_reset: "Svuota la cache dello schermo e riavvia",
    push_new_message: "Hai un nuovo messaggio",
    new_reaction_body: "Hai una nuova reazione",
    too_many_recipients_in_field:
      "Ogni campo A, Cc e Ccn può contenere fino a {{max}} indirizzi. Per inviare questo messaggio, sposti alcuni indirizzi in un secondo messaggio.",
    too_many_recipients_in_message:
      "Un messaggio può contenere fino a {{max}} indirizzi tra A, Cc e Ccn. Suddivida l'elenco in messaggi più piccoli.",
    credit_balance_changed:
      "Il suo saldo crediti è cambiato mentre il pagamento era aperto. Chiuda il pagamento e ricominci per applicare i crediti di cui dispone ora.",
    checking_for_keys: "Ricerca delle chiavi in corso",
    clear_selection: "Annulla la selezione",
    compose_to_selection: "Scrivi alla selezione",
    contact_encryption_info:
      "Quando un contatto pubblica una chiave pubblica verificata, Aster cifra automaticamente i messaggi che gli invii.",
    contacts_in_trash_notice:
      "I contatti nel cestino vengono eliminati definitivamente dopo 30 giorni.",
    delete_group_confirmation:
      "Se elimini «{{name}}», il gruppo scompare. I contatti al suo interno restano nella rubrica.",
    discard: "Elimina",
    discard_new_contact_message:
      "Il contatto che hai iniziato non è ancora salvato. Se apri un altro contatto adesso, lo perdi.",
    export_selection_csv: "Esporta come CSV",
    export_selection: "Esporta la selezione",
    failed_to_add_to_group: "Impossibile aggiungere il contatto al gruppo.",
    failed_to_delete_group: "Impossibile eliminare il gruppo.",
    failed_to_load_groups: "Impossibile caricare i tuoi gruppi.",
    failed_to_move_to_trash: "Impossibile spostare il contatto nel cestino.",
    failed_to_remove_from_group:
      "Impossibile rimuovere il contatto dal gruppo.",
    group_empty_hint:
      "Per riempire questo gruppo, seleziona dei contatti nella scheda Contatti e scegli Aggiungi al gruppo.",
    group_modal_description: "Crea gruppi per scrivere a più contatti insieme.",
    import_search_placeholder: "Cerca contatti da importare",
    merge_contacts_hint:
      "Scegli quali dati conservare. Gli altri contatti finiscono nel cestino.",
    merge_keeps_this: "Conservato",
    no_contact_details:
      "Questo contatto non ha ancora dati. Scegli Modifica per aggiungerli.",
    no_groups_match: "Nessun gruppo corrisponde alla ricerca",
    preview_contact: "Anteprima contatto",
    share_contact_via_email: "Allega a una nuova email",
    share_contact_device: "Condividi con un'altra app",
    undo_change: "Annulla la modifica",
    biometry_fingerprint: "l'impronta digitale",
    biometry_face_recognition: "il riconoscimento facciale",
    biometry_iris: "l'iride",
    biometry_generic: "la biometria",
    share_via: "Condividi tramite",
    zip_archive: "Archivio ZIP",
  },
  settings: {
    referral_load_failed: "Impossibile caricare i dettagli del tuo invito.",
    sandbox_off_by_setting_notice:
      "Questa finestra è in esecuzione senza sandbox perché una variabile d'ambiente l'ha disattivata.",
    sandbox_off_notice:
      "Questa finestra è in esecuzione senza sandbox. Per attivare la sandbox, installa bubblewrap e riavvia Aster Mail.",
    bill_thanks_title: "Grazie per sostenere Aster",
    bill_thanks_body:
      "Il tuo sostegno aiuta un piccolo team a continuare a costruire Aster.",
    bill_thanks_free_title: "Grazie per usare Aster",
    bill_thanks_free_body:
      "Un piccolo team costruisce Aster con cura. Passa a un piano superiore quando ti servono più spazio, alias o domini personalizzati.",
    bill_attachments: "Allegati",
    bill_dedicated_support: "Assistenza dedicata",
    bill_early_access: "Accesso anticipato alle nuove funzioni",
    bill_encrypted_export: "Esportazione cifrata",
    bill_external_accounts: "Account esterni",
    bill_key_rotation: "Rotazione delle chiavi",
    bill_members: "Membri",
    bill_priority_support: "Assistenza prioritaria",
    bill_protected_folders: "Cartelle protette",
    bill_receipt_tracking: "Tracciamento delle ricevute",
    bill_shared_aliases: "Alias condivisi",
    bill_shared_storage: "Spazio condiviso",
    bill_tracker_protection: "Protezione dai tracker",
    bill_action_required: "Azione richiesta",
    bill_add_funds: "Aggiungi fondi",
    bill_add_funds_body:
      "Il credito paga rinnovi e componenti aggiuntivi prima dell'addebito sulla tua carta.",
    bill_add_more_storage: "Aggiungi più spazio",
    bill_aliases: "Alias",
    bill_all_good: "Tutto a posto",
    bill_almost_at_limit: "Quasi al limite",
    bill_almost_full: "Quasi pieno",
    bill_billed_monthly: "Addebito ogni mese. Disdici quando vuoi.",
    bill_billed_yearly: "{{total}} addebitati una volta all'anno",
    bill_bonus: "+{{amount}} di bonus",
    bill_buy: "Acquista",
    bill_cancels_on: "Termina il {{date}}",
    bill_compare_plans: "Confronta i piani",
    bill_credits: "Credito",
    bill_current_plan: "Piano attuale",
    bill_custom_domains: "Domini personalizzati",
    bill_family: "Famiglia",
    bill_history: "Cronologia fatturazione",
    bill_individual: "Individuale",
    bill_limit_reached: "Limite raggiunto",
    bill_manage_plan: "Gestisci piano",
    bill_of: "{{used}} di {{limit}}",
    bill_paid_until_crypto: "Pagato fino al {{date}}",
    bill_pay_monthly: "Paga mensilmente",
    bill_pay_with_card: "Paga con carta",
    bill_pay_with_crypto: "Paga in cripto",
    bill_pay_yearly: "Paga annualmente",
    bill_payment: "Metodo di pagamento",
    bill_payment_subtitle: "Carte e dati di fatturazione",
    bill_plans: "Piani",
    bill_recent_transactions: "Transazioni recenti",
    bill_recommended: "Consigliato",
    bill_renew_with_crypto: "Rinnova in cripto",
    bill_renews_on: "Si rinnova il {{date}}",
    bill_save_percent: "Risparmia il {{percent}}%",
    bill_status_active: "Attivo",
    bill_status_canceled: "Annullato",
    bill_status_ends: "Termina il {{date}}",
    bill_status_payment_needed: "Pagamento richiesto",
    bill_top_up: "Ricarica",
    bill_top_ups_unavailable: "Le ricariche non sono disponibili al momento.",
    bill_up_to: "Fino a {{count}}",
    bill_update_payment: "Aggiorna",
    bill_upgrade: "Passa a un piano superiore",
    bill_use_credits_renewals: "Usa il credito per i rinnovi",
    bill_use_credits_renewals_body:
      "Il tuo saldo viene applicato prima dell'addebito sulla tua carta.",
    alias_sent_mail_label: "Messaggi inviati",
    alias_sent_mail_desc:
      "Consulta i messaggi che hai inviato da questo indirizzo.",
    account_resume_tooltip: "Riprendi la sincronizzazione",
    app_password_create_link: "Crea una password per l’app",
    app_password_required: "Serve una password per l’app",
    category_newsletters: "Newsletter",
    edit_account_tooltip: "Modifica account",
    gmail_sync_continue: "Continua",
    gmail_sync_open_google: "Apri le impostazioni dell’account",
    gmail_sync_step_1:
      "Attiva la verifica in due passaggi per il tuo account, se non l’hai già fatto.",
    gmail_sync_step_4:
      "Inserisci il tuo indirizzo email e incolla la password per le app in Aster.",
    gmail_sync_title: "Crea una password per l’app",
    gmail_wizard_password_label: "Password per l’app",
    gmail_wizard_progress: "Passaggio {{current}} di {{total}}",
    gmail_wizard_reveal_password: "Mostra la password per l’app",
    gmail_wizard_step_1_action: "Apri la verifica in due passaggi",
    gmail_wizard_step_2_title: "Crea una password per l’app",
    gmail_wizard_step_3_body:
      "Le impostazioni della posta stabiliscono quali messaggi può importare Aster. Nella scheda «Etichette», seleziona «Mostra in IMAP» per «Tutti i messaggi», «Posta inviata» e ciascuna delle tue etichette. Nella scheda «Inoltro e POP/IMAP», imposta i limiti di dimensione delle cartelle su «Non limitare» e fai clic su «Salva modifiche».",
    gmail_wizard_step_3_title: "Rendi disponibile tutta la posta",
    gmail_wizard_step_4_title: "Inserisci il tuo indirizzo email",
    not_synced_tooltip: "Questo account non si è ancora sincronizzato.",
    remove_account_tooltip: "Rimuovi account",
    show_reply_buttons: "Mostra pulsanti di risposta",
    show_reply_buttons_description:
      "Mostra i pulsanti Rispondi e Inoltra sotto ogni messaggio. Puoi comunque rispondere dal menu del messaggio o con le scorciatoie da tastiera.",
    show_inbox_footer: "Mostra piè di pagina dell’elenco email",
    show_inbox_footer_description:
      "Mostra spazio utilizzato, link legali e attività recente dei dispositivi sotto l’elenco delle email.",
    show_side_panel: "Mostra il pannello laterale",
    sync_now_tooltip: "Sincronizza ora",
    purge_locked_folder_on_delete:
      "Elimina il contenuto delle cartelle protette",
    purge_locked_folder_on_delete_description:
      "Preseleziona la distruzione definitiva della posta contenuta quando elimina una cartella protetta da password",
    settings_view_mode: "Vista impostazioni",
    settings_view_mode_description:
      "Apri le impostazioni a pagina intera o in una finestra popup",
    quick_settings: "Impostazioni",
    see_all_settings: "Vedi tutte le impostazioni",
    quick_inbox_list: "Elenco della posta",
    quick_layout: "Layout",
    quick_pane_hidden: "Nascosto",
    quick_more_appearance: "Altri temi",
    quick_preview_text: "Testo di anteprima",
    quick_sender_pictures: "Immagini mittente",
    quick_inbox_categories: "Categorie della posta in arrivo",
    quick_manage_categories: "Gestisci categorie",
    quick_categories_turned_on: "Categorie della posta in arrivo attivate",
    quick_categories_turned_off: "Categorie della posta in arrivo disattivate",
    sender_pictures: "Immagini mittente",
    date_headers: "Intestazioni di gruppo",
    date_headers_description:
      "Raggruppa le email sotto intestazioni come Oggi e Settimana scorsa o, se ordinate per mittente, sotto ogni mittente. Ogni gruppo si può comprimere dalla sua intestazione.",
    sender_pictures_description:
      "Mostra la foto o le iniziali del mittente accanto a ogni messaggio nella posta in arrivo.",
    sender_logos: "Loghi aziendali",
    sender_logos_description:
      "Mostra i loghi delle aziende che ti scrivono. Aster Mail ottiene ogni logo tramite il suo server usando il dominio del mittente.",
    fam_welcome_step1_title: "Benvenuto nel suo piano famiglia",
    fam_welcome_step1_desc:
      "Ogni persona della famiglia ha la propria casella privata e cifrata, separata dalla sua.",
    fam_welcome_step1_point1:
      "Ogni membro riceve il proprio indirizzo @{{domain}}",
    fam_welcome_step1_point2:
      "I membri non possono vedere le email degli altri",
    fam_welcome_step1_point3: "Crittografia post-quantistica tra account Aster",
    fam_welcome_step2_title:
      "Un unico spazio di archiviazione, sotto il suo controllo",
    fam_welcome_step2_desc:
      "Il piano include uno spazio di archiviazione condiviso. Decida quanto assegnare a ciascun membro e lo modifichi in qualsiasi momento.",
    fam_welcome_step2_point1:
      "Assegni spazio a ogni membro al momento dell'invito",
    fam_welcome_step2_point2: "Sposti spazio tra i membri con un cursore",
    fam_welcome_step2_point3:
      "I membri vedono solo il proprio utilizzo - nient'altro",
    fam_welcome_step3_title: "Sicurezza per tutta la famiglia",
    fam_welcome_step3_desc:
      "Imposti regole valide per ogni membro: 2FA obbligatoria, sessioni limitate e accessi controllati.",
    fam_welcome_step3_point1:
      "Richieda l'autenticazione a due fattori per tutti i membri",
    fam_welcome_step3_point2:
      "Imposti timeout di sessione e limiti dei dispositivi per tutti",
    fam_welcome_step3_point3:
      "Consulti registri attività e conformità a colpo d'occhio",
    fam_welcome_summary: "{{count}} membri · {{storage}}",
    fam_welcome_setup: "Configura famiglia",
    fam_welcome_step_aria: "Passaggio {{number}}: {{title}}",
    account_recovery_title: "Recupero account",
    account_recovery_desc:
      "Metodi che le permettono di rientrare nel suo account e di sbloccare i suoi dati crittografati se dimentica la password.",
    recovery_status_protected: "Ripristino completo protetto",
    recovery_status_protected_desc:
      "Ha un metodo di recupero dei dati. Se dimentica la password, la sua posta crittografata non andrà persa.",
    recovery_status_at_risk: "A rischio: nessun metodo di recupero offline",
    recovery_status_at_risk_desc:
      "Senza codici di recupero, dimenticare la password blocca per sempre la sua posta crittografata.",
    recovery_codes_row: "Codici di recupero",
    recovery_codes_row_desc:
      "Codici monouso che ripristinano il tuo account e tutti i dati cifrati.",
    recovery_codes_generate: "Ottieni codici",
    recovery_codes_regenerate: "Ottieni nuovi codici",
    recovery_codes_regenerate_warning:
      "I codici attuali smettono di funzionare non appena ne ottieni di nuovi.",
    recovery_codes_show: "Mostra codici",
    recovery_codes_get_new_title: "Vuoi ottenere nuovi codici di recupero?",
    recovery_codes_confirm_title: "Conferma la tua identità",
    recovery_codes_confirm_desc:
      "Inserisci la password per vedere i codici di recupero.",
    recovery_codes_title: "I tuoi codici di recupero",
    recovery_codes_status:
      "Creati il {{date}}. Ne restano {{remaining}} su {{total}}.",
    recovery_codes_short_notice:
      "I tuoi codici di recupero usano un formato precedente, più corto. Funzionano ancora. Per una protezione maggiore, ottieni nuovi codici quando ti è comodo.",
    recovery_codes_mismatch_notice:
      "I codici di recupero salvati non corrispondono a questo account, quindi il backup di recupero non può essere aggiornato. Per risolvere, ottieni nuovi codici. Nulla cambia finché non lo fai.",
    recovery_codes_unconfirmed_notice:
      "I tuoi nuovi codici di recupero non sono confermati, quindi non fare affidamento su nessuna copia salvata. Richiedi nuovi codici e inserisci la password per completare.",
    recovery_codes_low:
      "Ti restano pochi codici di recupero. Ottieni nuovi codici per non perdere l'accesso.",
    recovery_codes_used: "Usato",
    recovery_codes_unavailable:
      "I tuoi codici non sono salvati su questo dispositivo. Ottieni nuovi codici per vederli.",
    recovery_method_active: "Attivo",
    recovery_method_not_set: "Non impostato",
    recovery_codes_saved_confirm:
      "Salvi i nuovi codici prima di chiudere. Vengono mostrati una sola volta.",
    recovery_codes_saved_checkbox:
      "Ho salvato i miei codici di recupero in un luogo sicuro.",
    recovery_codes_backup_ahead:
      "Non è stato possibile salvare i suoi codici di recupero perché questo dispositivo ha un backup di recupero più recente di quello sul server. Contatti l'assistenza.",
    recovery_codes_archived_pending:
      "Impossibile salvare i codici di recupero perché le chiavi precedenti del tuo account sono cambiate durante il salvataggio. Riprova.",
    recovery_codes_archived_rate_limited:
      "Il tuo account ha raggiunto il limite di tentativi con i codici di recupero. Attendi 30 minuti, poi riprova.",
    recovery_codes_archived_kept:
      "I tuoi codici di recupero attuali non possono aprire alcune chiavi precedenti del tuo account. Per mantenere l'accesso alle email precedenti, ripristina queste chiavi con i codici che hai salvato in passato, poi crea nuovi codici.",
    recovery_codes_save_failed:
      "Non è stato possibile salvare i suoi codici di recupero sul server. Riprovi.",
    recovery_codes_required_save_desc:
      "Salva questi nuovi codici in un luogo sicuro. Non funzionano finché non confermi la password nel passaggio successivo. Fino ad allora, i codici attuali continuano a funzionare.",
    recovery_codes_required_verify_desc:
      "Per iniziare a usare i nuovi codici, inserisca la password. Dopo, i codici precedenti non funzionano più.",
    recovery_codes_required_action: "Sostituisci codici",
    recovery_codes_required_done: "I nuovi codici di recupero sono attivi.",
    recovery_codes_already_replaced:
      "I codici di recupero sono già stati sostituiti su un altro dispositivo.",
    legacy_phrase_row: "Frase di recupero (precedente)",
    legacy_phrase_row_desc:
      "La sua frase di recupero esistente resta valida. D'ora in poi si usano i codici di recupero.",
    recovery_email_row_moved_hint:
      "Le impostazioni dell'email di recupero sono state spostate in Sicurezza > Recupero account",
    phrase_wrap_save_failed:
      "Non è stato possibile salvare la sua frase di recupero sul server. Riprovi.",
    smtp_tokens: "SMTP, IMAP, POP3 e JMAP",
    smtp_tokens_description:
      "Collega qualsiasi client o app di posta. Usa l'app Aster Bridge qui sopra per l'accesso completo IMAP, POP3, SMTP e JMAP (la posta viene decrittografata sul tuo dispositivo), oppure genera qui sotto una credenziale SMTP di solo invio per app e script che devono solo inviare dai tuoi indirizzi su domini personalizzati verificati.",
    smtp_tokens_popover_description:
      "Un token SMTP è una password di solo invio associata a uno dei tuoi indirizzi su domini personalizzati verificati. Usalo per inviare email da sistemi automatizzati, script o servizi di terze parti tramite SMTP standard.",
    smtp_tokens_empty: "Ancora nessun token SMTP.",
    smtp_tokens_upgrade_title: "Invia dalle tue app",
    smtp_tokens_upgrade_description:
      "Genera credenziali SMTP di solo invio per i tuoi domini personalizzati verificati. Disponibile su Star e piani superiori.",
    smtp_tokens_upgrade_cta: "Passa a Star",
    smtp_tokens_no_domain_title:
      "Aggiungi prima un dominio personalizzato verificato",
    smtp_tokens_no_domain_description:
      "I token SMTP possono essere associati solo a un indirizzo su un dominio personalizzato verificato. Aggiungi e verifica un dominio personalizzato per iniziare.",
    smtp_tokens_add_domain_cta: "Aggiungi un dominio personalizzato",
    smtp_token_generate: "Genera token",
    smtp_token_create_title: "Genera token SMTP",
    smtp_token_create_description:
      "Assegna un nome a questo token e scegli l'indirizzo verificato da cui può inviare email.",
    smtp_token_name_label: "Nome",
    smtp_token_name_placeholder: "ad es. Mittente newsletter",
    smtp_token_address_label: "Invia da",
    smtp_token_address_hint:
      "Le email inviate con questo token risulteranno provenire da questo indirizzo.",
    smtp_token_create_failed: "Impossibile creare il token. Riprova.",
    smtp_token_error_forbidden:
      "Impossibile creare un token per questo indirizzo. Verifica che il tuo piano includa i token SMTP, che tu non abbia raggiunto il limite di token, che l'indirizzo sia attivo e che il suo dominio sia verificato.",
    smtp_token_error_plan_required:
      "I token SMTP richiedono un piano a pagamento. Per creare un token, passa a un piano superiore.",
    smtp_token_error_limit_reached:
      "Hai raggiunto il limite di token. Per crearne un altro, revoca un token che non usi più.",
    smtp_token_error_unavailable:
      "I token SMTP non sono disponibili per questo account. Se hai bisogno di aiuto, contatta l'assistenza.",
    smtp_token_error_address_disabled:
      "Questo indirizzo è disattivato. Per creare un token per questo indirizzo, prima attivalo.",
    smtp_token_error_address_unverified:
      "Questo indirizzo non può essere usato con i token SMTP. Verifica che appartenga a un dominio personalizzato attivo e verificato.",
    smtp_token_error_conflict:
      "Esiste già un token attivo per questo indirizzo. Revocalo prima per generarne uno nuovo.",
    smtp_token_ready_title: "Token creato",
    smtp_token_ready_description:
      "Copia ora queste impostazioni nel tuo client di posta o nella tua app. La password viene mostrata una sola volta e non può essere recuperata in seguito.",
    smtp_token_host: "Host",
    smtp_token_port: "Porta",
    smtp_token_security: "Sicurezza",
    smtp_token_username: "Nome utente",
    smtp_token_password: "Password",
    smtp_token_copy_all: "Copia tutto",
    smtp_token_last_used: "Ultimo utilizzo",
    smtp_token_never_used: "Mai",
    smtp_token_details_title: "Dettagli di configurazione",
    smtp_token_details_description:
      "Usa queste impostazioni per collegare il tuo client di posta o la tua app.",
    smtp_token_password_hidden: "Nascosta",
    smtp_token_password_hidden_note:
      "La password compare una sola volta, quando generi il token, e non può essere mostrata di nuovo. Se non l'hai più, revoca questo token e generane uno nuovo.",
    smtp_token_rename_title: "Rinomina token",
    smtp_token_rename_description:
      "Rinominare il token non cambia la password né le impostazioni nelle tue app.",
    smtp_token_renamed_toast: "Token rinominato",
    smtp_token_rename_failed: "Impossibile rinominare il token. Riprova.",
    smtp_token_rename_unavailable:
      "La rinomina non è ancora disponibile. Riprova più tardi.",
    smtp_token_rename_invalid: "Inserisci un nome di massimo 64 caratteri.",
    smtp_token_revoke_title: "Revocare il token?",
    smtp_token_revoke_message:
      "Questo revocherà definitivamente {{ name }}. Qualsiasi app che lo utilizza non potrà più inviare email.",
    smtp_token_revoked_toast: "Token SMTP revocato",
    smtp_token_revoke_failed_toast:
      "Impossibile revocare il token SMTP. Riprova.",
    smtp_token_not_e2e_title:
      "I messaggi inviati con token SMTP non sono crittografati end-to-end",
    smtp_token_not_e2e_body:
      "Le email inviate tramite un token SMTP sono protette da TLS durante il transito e archiviate con crittografia zero-access sui nostri server, ma non sono crittografate end-to-end. Aster non può applicare la crittografia end-to-end alle email che hanno origine al di fuori delle app Aster. Usa i token SMTP solo per email automatizzate o transazionali in cui la crittografia end-to-end non è richiesta.",
    fam_org_sec_member_notice:
      "Queste regole di sicurezza sono impostate dal proprietario del piano e si applicano al tuo account.",
    fam_org_sec_saved: "Impostazioni di sicurezza aggiornate",
    fam_org_sec_unsaved: "Hai modifiche non salvate",
    fam_org_sec_discard: "Scarta",
    fam_org_sec_apply: "Applica modifiche",
    fam_org_sec_confirm_title: "Applicare le impostazioni di sicurezza?",
    fam_org_sec_confirm_desc:
      "Queste modifiche si applicheranno immediatamente a tutti i membri.",
    fam_org_sec_confirm_on: "Attivo",
    fam_org_sec_confirm_off: "Disattivo",
    fam_org_sec_confirm_cancel: "Annulla",
    fam_org_sec_confirm_apply: "Applica",
    fam_org_event_group_member_added: "Membro aggiunto al gruppo",
    fam_org_event_group_member_removed: "Membro rimosso dal gruppo",
    fam_org_captcha_required: "Per inviare un invito, completa il captcha.",
    fam_org_left_title: "Hai lasciato il piano famiglia",
    fam_org_left_desc:
      "Il tuo account è ancora attivo. Puoi rientrare in qualsiasi momento con un nuovo invito.",
    fam_org_invite_summary:
      "Questo membro riceve {{member}}. Resteranno {{free}} del tuo pool familiare da {{pool}} per gli altri.",
    fam_org_invite_summary_over:
      "{{member}} supera la capacità del tuo pool familiare. Sono disponibili solo {{avail}}, quindi scegli un valore inferiore.",
    fam_org_action_failed: "Si è verificato un problema. Riprova.",
    fam_org_invite_exists:
      "Esiste già un invito in sospeso per questo indirizzo email.",
    plan_desc_ghost_aliases:
      "Invia da un indirizzo casuale che nasconde la tua identità",
    plan_desc_advanced_aliases:
      "Avatar, blocco dei mittenti e regole per alias",
    plan_desc_catch_all:
      "Ricevi la posta inviata a qualsiasi indirizzo del tuo dominio",
    plan_desc_apps: "Collega qualsiasi app di posta tramite Aster Bridge",
    plan_desc_vanguard: "Difesa in più contro phishing e tracker",
    plan_desc_smart_folders:
      "Cartelle che si riempiono da sole in base alle tue regole",
    plan_desc_folder_lock:
      "Blocca le cartelle private con una seconda password",
    plan_desc_external_accounts: "Leggi le tue altre caselle dentro Aster",
    plan_desc_alias_directory: "I nuovi alias nascono all'arrivo della posta",
    plan_desc_multi_accounts: "Resta connesso a più account contemporaneamente",
    plan_desc_instant_alias_delete:
      "Elimina gli alias senza attendere 30 giorni",
    plan_desc_encrypted_exports: "Scarica la tua posta in un archivio cifrato",
    plan_desc_support_dedicated:
      "Chat dal vivo con un referente che conosce il tuo account",
    plan_desc_early_access: "Prova le novità prima di tutti",
    plan_feat_storage_50: "50 GB di spazio crittografato",
    plan_feat_storage_500: "500 GB di spazio crittografato",
    plan_feat_storage_5tb: "5 TB di spazio crittografato",
    plan_feat_aliases_15: "15 alias email",
    plan_feat_aliases_unlimited: "Alias email illimitati",
    plan_feat_domains_5: "5 domini personalizzati",
    plan_feat_domains_30: "30 domini personalizzati",
    plan_feat_domains_unlimited: "Domini personalizzati illimitati",
    plan_feat_attachments_50: "Allegati fino a 50 MB",
    plan_feat_attachments_100: "Allegati fino a 100 MB",
    plan_feat_attachments_250: "Allegati fino a 250 MB",
    plan_feat_mail_rules_unlimited: "Regole email illimitate",
    plan_feat_e2ee: "Crittografia end-to-end",
    plan_feat_zero_knowledge: "Architettura zero-access",
    plan_feat_tracker: "Blocco tracker e immagini remote",
    plan_feat_advanced_aliases: "Alias avanzati",
    plan_feat_catch_all: "Indirizzo email catch-all",
    plan_feat_auto_forward: "Inoltro automatico e risposta in vacanza",
    plan_feat_priority_support: "Supporto prioritario",
    plan_feat_imap_smtp:
      "Usa la tua app di posta preferita (tramite Aster Bridge)",
    plan_feat_folder_lock: "Blocco delle cartelle",
    plan_feat_smart_folders: "Cartelle intelligenti",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Conferme di lettura",
    fam_org_invite_pool_title: "Spazio di archiviazione familiare",
    fam_org_invite_alloc: "Assegnato",
    fam_org_invite_this_member: "Questo membro",
    fam_org_invite_available: "Disponibile",
    fam_org_invite_over: "Oltre il limite del pool",
    app_lock_attempts_remaining: "{{count}} tentativi rimasti",
    app_lock_choose_mode: "Scegli il tipo di blocco",
    app_lock_mode_numeric: "PIN numerico",
    app_lock_mode_numeric_desc: "Usa un codice numerico",
    app_lock_mode_text: "Passphrase testuale",
    app_lock_mode_text_desc: "Usa una passphrase personalizzata",
    app_lock_set_passphrase: "Imposta passphrase",
    app_lock_confirm_passphrase: "Conferma passphrase",
    app_lock_text_placeholder: "Inserisci la passphrase",
    app_lock_passphrase_mismatch: "Le passphrase non corrispondono. Riprova.",
    app_lock_passphrase_too_short:
      "La passphrase deve contenere almeno 4 caratteri",
    duress_pin: "PIN di emergenza",
    duress_pin_description:
      "Un PIN nascosto che cancella i dati locali invece di sbloccare l’app",
    duress_pin_setup: "Configura",
    duress_pin_change: "Cambia PIN di emergenza",
    duress_pin_remove: "Rimuovi",
    duress_pin_verify_identity: "Verifica la tua identità",
    duress_pin_verify_identity_desc:
      "Inserisci la password del tuo account per configurare un PIN di emergenza.",
    duress_pin_verify_identity_totp_desc:
      "Inserisci la password del tuo account e il codice di autenticazione a due fattori.",
    duress_pin_password_label: "Password dell’account",
    duress_pin_totp_label: "Codice di autenticazione a due fattori",
    duress_pin_set: "Imposta PIN di emergenza",
    duress_pin_confirm: "Conferma il PIN di emergenza",
    duress_pin_enabled_toast: "PIN di emergenza impostato",
    duress_pin_disabled_toast: "PIN di emergenza rimosso",
    duress_pin_cleared_length_change:
      "Il PIN di emergenza è stato rimosso perché il formato del blocco è cambiato. Impostalo di nuovo.",
    duress_pin_changed_toast: "PIN di emergenza aggiornato",
    duress_pin_matches_regular:
      "Il PIN di emergenza non può coincidere con il PIN normale",
    duress_pin_enter_to_remove: "Inserisci il PIN di emergenza per rimuoverlo",
    duress_pin_invalid_credentials:
      "Password o codice di autenticazione non corretti",
    duress_pin_how_it_works: "Come funziona il PIN di emergenza",
    duress_pin_how_it_works_body:
      "Se inserisci questo PIN nella schermata di blocco, Aster Mail cancella subito tutti i dati salvati su questo dispositivo e ti disconnette. Il tuo account non viene eliminato: la posta e i dati cifrati restano sui server di Aster e li recuperi accedendo di nuovo.",
    duress_pin_confirm_setup: "Configura il PIN di emergenza",
    inbox_categories: "Categorie della casella",
    inbox_categories_short: "Ordina la posta in schede",
    inbox_categories_description:
      "Ordina la tua casella in schede come Promozioni, Social e Notifiche. L'ordinamento avviene in privato sul tuo dispositivo - le categorie non vengono mai inviate al server.",
    categories_title: "Categorie",
    categories_description:
      "Scegli quali schede categoria appaiono nella tua casella e creane di tue. Tutto l'ordinamento avviene localmente sul tuo dispositivo.",
    category_forums: "Discussioni",
    category_finance: "Finanza",
    category_travel: "Viaggi",
    category_shopping: "Acquisti",
    category_info_primary:
      "Tutto ciò che non corrisponde a un'altra categoria. Sempre attiva.",
    category_info_promotions: "Email di marketing, offerte e sconti.",
    category_info_social: "Notifiche da social network e community.",
    category_info_updates: "Ricevute, conferme e notifiche di servizio.",
    category_info_forums:
      "Messaggi da mailing list, forum e gruppi di discussione.",
    category_info_finance:
      "Estratti conto, fatture e avvisi da banche e servizi finanziari.",
    category_info_travel:
      "Prenotazioni, itinerari e conferme da compagnie aeree, hotel e servizi di trasporto.",
    category_info_shopping:
      "Conferme d'ordine, aggiornamenti di spedizione e avvisi di consegna.",
    category_info_custom:
      "Email che corrispondono alle tue regole personalizzate per questa categoria.",
    muted_categories: "Categorie silenziate",
    muted_categories_description:
      "Attiva una categoria per silenziare le sue notifiche. Le categorie silenziate continuano a ricevere email e appaiono nella tua casella di posta.",
    muted_categories_empty:
      "Attiva le categorie della casella di posta per scegliere quali silenziare.",
    learn_from_moves: "Impara dai tuoi spostamenti",
    learn_from_moves_description:
      "Quando sposti un'email in una categoria, puoi scegliere di inviare lì anche le email future di quel mittente. Le tue scelte restano crittografate e non vengono mai condivise con noi.",
    forget_learned_senders: "Dimentica i mittenti appresi ({{count}})",
    forget_learned_senders_one: "Dimentica i mittenti appresi ({{count}})",
    forget_learned_senders_title: "Dimenticare i mittenti appresi?",
    forget_learned_senders_description:
      "Le email di questi mittenti vengono di nuovo ordinate automaticamente. Le email che hai spostato tu restano dove le hai messe.",
    forget_learned_senders_confirm: "Dimentica",
    custom_categories_title: "Categorie personalizzate",
    custom_categories_tutorial:
      "Crea la tua categoria personalizzata. Abbina le email in base al dominio del mittente o a una parola chiave nell'oggetto.",
    custom_category_locked_badge: "Bloccato",
    add_category: "Aggiungi categoria",
    no_custom_categories: "Nessuna categoria personalizzata finora.",
    category_name_required: "Inserisci un nome per questa categoria.",
    category_rule_required:
      "Aggiungi almeno un dominio o una parola chiave da abbinare.",
    template_name_required: "Inserisci un nome per questo modello.",
    template_content_required: "Aggiungi del contenuto a questo modello.",
    category_domains_invalid:
      "Domini non validi: {{list}}. Usa un dominio reale come example.com.",
    category_keywords_invalid:
      "Parole chiave non valide: {{list}}. Usa solo parole semplici.",
    category_expand: "Espandi",
    category_collapse: "Comprimi",
    delete_category_title: "Eliminare la categoria?",
    delete_category_description:
      "“{{name}}” verrà eliminata definitivamente. Questa operazione non può essere annullata.",
    custom_categories_locked: "Ordina la posta in categorie create da te.",
    custom_categories_limit_reached:
      "Hai raggiunto il limite di categorie personalizzate del tuo piano. Esegui l'upgrade per aggiungerne altre.",
    edit_custom_category: "Modifica categoria",
    new_custom_category: "Nuova categoria",
    category_name: "Nome",
    category_name_placeholder: "es. Newsletter",
    category_icon: "Icona",
    category_color: "Colore",
    category_color_accent: "Accento",
    category_color_blue: "Blu",
    category_color_green: "Verde",
    category_color_amber: "Ambra",
    category_color_violet: "Viola",
    category_color_teal: "Verde acqua",
    category_color_cyan: "Ciano",
    category_color_rose: "Rosa",
    category_color_pink: "Fucsia",
    category_color_slate: "Ardesia",
    category_match_domains: "Abbina domini del mittente",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Elenco di domini del mittente separati da virgola. Le email da questi domini finiscono in questa categoria.",
    category_match_keywords: "Abbina parole chiave nell'oggetto",
    category_match_keywords_placeholder: "newsletter, riepilogo",
    category_match_keywords_help:
      "Parole separate da virgola. Se una di esse compare nell'oggetto, l'email finisce in questa categoria.",
    category_tutorial_text:
      "Suggerimento: una categoria personalizzata corrisponde quando il dominio del mittente o l'oggetto contiene una delle tue parole chiave. Le categorie personalizzate vengono controllate prima di quelle predefinite, quindi hanno sempre la priorità.",
    html_content_section_title: "Contenuto HTML",
    html_rendering_mode_label: "Blocca il rendering HTML",
    html_rendering_mode_description:
      "Mostra le email in arrivo come testo semplice per impedire tracciamento, falsificazione del layout e phishing visivo",
    prefer_plain_text_label: "Preferisci testo semplice",
    prefer_plain_text_description:
      "Se il mittente include una versione in testo semplice, viene aperta al posto della versione HTML. Le email senza questa versione vengono mostrate normalmente.",
    plain_text_compose_label: "Componi in testo semplice",
    plain_text_compose_description:
      "I nuovi messaggi, le risposte e gli inoltri partono in testo semplice. Puoi comunque cambiare ogni messaggio dalla barra degli strumenti.",
    family_plan_title: "Piano Famiglia",
    family_plan_subtitle:
      "Gestisci i membri del tuo gruppo famiglia e lo spazio di archiviazione",
    family_members: "Membri",
    family_storage_pool: "Spazio condiviso",
    family_storage_allocated: "{{used}} di {{total}} allocati",
    family_invite_member: "Invita un membro",
    family_invite_link: "Copia link di invito",
    family_invite_by_email: "Invita via email",
    family_invite_email_placeholder: "membro@esempio.com",
    family_invite_storage: "Spazio per questo membro",
    family_invite_send: "Invia invito",
    family_invite_copy_link: "Copia link",
    family_invite_sent: "Invito inviato",
    family_invite_link_copied: "Link di invito copiato",
    family_invite_expires: "Scade il {{date}}",
    family_invite_pending: "In sospeso",
    family_invite_revoke: "Revoca",
    family_invitations_heading: "Inviti al piano famiglia",
    family_invitation_message:
      "{{ name }} ti ha invitato a unirti al piano {{ plan }}",
    family_invitation_accept: "Accetta",
    family_invitation_decline: "Rifiuta",
    family_invitation_join: "Unisciti al piano",
    family_invitation_joined: "Ora fai parte del piano {{ plan }}",
    family_invitation_declined: "Invito rifiutato",
    family_invitation_changed:
      "Questo invito è cambiato. Controllalo e poi riprova.",
    family_invitation_retry:
      "Impossibile raggiungere Aster. Controlla la connessione e poi riprova.",
    family_invitation_gone:
      "Questo invito è scaduto, è stato annullato o è già stato usato. Chiedi al proprietario del piano di inviarne uno nuovo.",
    family_invitation_full:
      "In questo piano non c'è più posto. Chiedi a {{ name }} di liberare spazio e poi riprova.",
    family_invitation_unavailable:
      "Al momento non puoi unirti a questo piano. Chiedi maggiori dettagli a {{ name }}.",
    family_invitation_other_family:
      "Fai già parte di un piano famiglia di {{ name }}. Per accettare questo invito, abbandona prima quel piano.",
    family_invitation_own_family:
      "Hai già un tuo piano famiglia. Per accettare questo invito, trasferisci o annulla prima il tuo piano.",
    family_invitation_not_eligible:
      "Una casella condivisa non può unirsi a un piano famiglia. Per accettare questo invito, usa il tuo account personale.",
    family_invitation_other_account_title:
      "Questo invito è per un altro account",
    family_invitation_other_account:
      "Hai effettuato l'accesso come {{ email }}. Per unirti, passa all'account invitato.",
    family_invitation_switch: "Passa a {{ email }}",
    family_invitation_use_another: "Usa un altro account",
    family_invitation_already_member: "Fai già parte di questo piano famiglia",
    family_invitation_signed_out:
      "Per unirti, accedi o crea un account. Vieni aggiunto al piano appena effettui l'accesso.",
    family_invitation_confirm_title: "Vuoi unirti al piano {{ plan }}?",
    family_invitation_ends_card:
      "Il tuo piano {{ plan }} termina appena ti unisci e non ti viene più addebitato. Il tempo rimanente non viene rimborsato.",
    family_invitation_ends_app_store:
      "Il tuo piano {{ plan }} termina appena ti unisci. L'abbonamento App Store non viene annullato, quindi annullalo nell'App Store per evitare altri addebiti.",
    family_invitation_ends_google_play:
      "Il tuo piano {{ plan }} termina appena ti unisci. L'abbonamento Google Play non viene annullato, quindi annullalo in Google Play per evitare altri addebiti.",
    family_invitation_ends_prepaid:
      "Il tuo piano {{ plan }} termina appena ti unisci. Perdi il tempo prepagato rimanente, che non viene rimborsato.",
    family_invitation_ends_lifetime:
      "Il tuo piano {{ plan }} a vita termina appena ti unisci e non viene rimborsato.",
    family_invitation_shares_address:
      "{{ name }} vedrà il tuo indirizzo principale, {{ email }}.",
    family_invitation_open_link:
      "Questo link funziona una sola volta. Se ti unisci, viene usato per {{ email }}.",
    family_invitation_two_factor:
      "Questa famiglia richiede l'autenticazione a due fattori. Se la tua è disattivata, attivala dopo esserti unito.",
    family_invitation_info_title: "Cosa comporta unirsi",
    family_invitation_info_features:
      "Ottieni le funzionalità del piano nel tuo account, e le paga il proprietario del piano.",
    family_invitation_info_visible:
      "Il proprietario del piano vede il tuo indirizzo principale, quando ti sei unito, quanto spazio di archiviazione usi e se l'autenticazione a due fattori è attiva. Gli altri membri vedono le stesse informazioni, tranne l'autenticazione a due fattori.",
    family_invitation_info_private:
      "Il proprietario del piano non può leggere la tua posta né vedere la tua password.",
    family_invitation_info_rules:
      "Il proprietario del piano può impostare regole di sicurezza e scegliere per quanto tempo conservare spam e cestino.",
    family_invitation_info_paid_plan:
      "Se paghi già un piano, questo termina appena ti unisci e il tempo rimanente non viene rimborsato. Se ti sei abbonato tramite l'App Store o Google Play, annulla l'abbonamento anche lì, perché unirsi non lo annulla.",
    family_invitation_storage: "Include {{ size }} di spazio per te",
    family_invitation_storage_shared: "Include spazio condiviso",
    family_invite_self:
      "Non puoi invitare te stesso. Inserisci l'indirizzo di un'altra persona.",
    family_invite_member_exists:
      "Questa persona fa già parte del tuo piano famiglia.",
    family_join_benefits_heading: "Cosa ottieni",
    family_join_benefit_private_inbox:
      "La tua casella di posta privata e crittografata",
    family_join_benefit_separate: "Separata dagli altri membri della famiglia",
    family_join_benefit_e2e: "E-mail crittografata end-to-end",
    family_join_benefit_no_tracking: "Niente pubblicità, niente tracciamento",
    family_join_signed_in_as: "Accesso effettuato come {{ email }}",
    family_member_owner: "Proprietario",
    family_member_member: "Membro",
    family_member_grace: "Periodo di tolleranza",
    family_member_storage: "{{used}} di {{limit}} utilizzati",
    family_remove_member: "Rimuovi membro",
    family_remove_confirm_title: "Rimuovere {{name}}?",
    family_remove_confirm_body:
      "{{name}} avrà 30 giorni di accesso prima che il suo piano torni a Free. La posta e i dati restano con lui.",
    family_remove_confirm_action: "Rimuovi membro",
    family_transfer_admin: "Trasferisci amministrazione",
    family_transfer_confirm_title: "Trasferire l'amministrazione a {{name}}?",
    family_transfer_confirm_body:
      "{{name}} diventa il proprietario del gruppo e gestisce la fatturazione. Tu diventi un membro normale.",
    family_transfer_confirm_action: "Trasferisci amministrazione",
    family_leave: "Abbandona il Piano Famiglia",
    family_leave_confirm_title: "Abbandonare il piano famiglia?",
    family_leave_confirm_body:
      "Avrai 30 giorni di accesso prima che il tuo piano torni a Free. La tua posta e i tuoi dati restano con te.",
    family_leave_confirm_action: "Abbandona",
    family_join_title: "Unisciti a un Piano Famiglia su Aster Mail",
    family_join_create_account: "Crea un account e unisciti",
    family_join_login: "Accedi e unisciti",
    invite_title_named: "{{ name }} ti ha invitato su Aster Mail",
    invite_title_generic: "Sei stato invitato su Aster Mail",
    invite_subtitle:
      "Aster Mail è un servizio di posta a crittografia end-to-end e accesso zero. Archiviamo la tua posta cifrata con chiavi che possiedi solo tu.",
    invite_discount_line:
      "Iscriviti ora e ottieni il {{ percent }}% di sconto sul tuo primo piano.",
    invite_benefits_heading: "Cosa ottieni",
    invite_benefit_zero_access:
      "Posta a crittografia end-to-end e accesso zero",
    invite_benefit_no_ads: "Nessuna pubblicità, nessun tracciamento",
    invite_benefit_open_source: "Open source, codice verificabile da chiunque",
    invite_cta_create_account: "Ottieni il mio {{ percent }}% di sconto",
    invite_cta_sign_in: "Hai già un account? Accedi",
    invite_not_found_title: "Questo link di invito non è disponibile",
    invite_not_found_body:
      "Potrebbe essere scaduto o il link potrebbe essere errato. Puoi comunque creare un account Aster Mail gratuito.",
    invite_not_found_cta_register: "Crea il tuo account",
    invite_not_found_cta_sign_in: "Accedi",
    family_join_invalid_title: "Questo invito non è disponibile",
    family_join_terms_prefix: "Unendoti accetti i nostri",
    family_join_terms_link: "Termini di servizio",
    family_join_terms_and: "e",
    family_join_privacy_link: "Informativa sulla privacy",
    family_plan_grace:
      "Questo piano è in un periodo di tolleranza e terminerà il {{date}}.",
    family_storage_edit: "Modifica spazio",
    family_storage_save: "Salva",
    family_seats_used: "{{used}} di {{max}} posti utilizzati",
    plan_type_individual: "Individuale",
    plan_type_family: "Famiglia",
    family_duo_tagline: "2 membri - coppie e partner",
    family_plan_tagline: "Fino a 6 membri",
    family_shared_aliases: "Alias famiglia condivisi",
    family_feat_members_2: "2 membri, account separati",
    family_feat_members_6: "Fino a 6 membri, account separati",
    family_feat_everything_nova: "Tutto di Nova, per ogni membro",
    family_feat_everything_supernova: "Tutto di Supernova, per ogni membro",
    family_feat_pool_1tb: "1 TB condiviso, assegnato in privato a ogni membro",
    family_feat_pool_3tb: "3 TB condivisi, assegnati in privato a ogni membro",
    family_feat_invite: "Invito tramite link o email",
    family_feat_domain_sharing: "Condivisione dei domini tra i membri",
    family_feat_security_policies: "Criteri di sicurezza (2FA obbligatoria)",
    family_feat_admin_transfer: "Trasferimento del ruolo di amministratore",
    family_feat_org_groups: "Gruppi e liste di distribuzione",
    family_feat_activity_log: "Registro attività e audit trail",
    family_feat_org_filters: "Filtri email per tutta l'organizzazione",
    family_feat_retention: "Criteri di conservazione dei dati",
    family_feat_storage_controls: "Controlli di archiviazione per membro",
    family_admin_controls:
      "Controlli dello spazio per membro da parte dell'amministratore",
    family_tab_overview: "Panoramica",
    family_tab_members: "Membri",
    family_tab_groups: "Gruppi",
    family_tab_activity: "Attività",
    family_tab_filters: "Filtri",
    family_tab_domains: "Domini",
    family_tab_security: "Sicurezza",
    family_tab_retention: "Conservazione",
    family_groups_empty: "Nessun gruppo ancora.",
    family_groups_create: "Crea",
    family_groups_name_placeholder: "Nome del gruppo",
    family_groups_email_prefix_placeholder: "Prefisso email (facoltativo)",
    family_groups_no_members: "Nessun membro ancora.",
    family_groups_add_member: "Aggiungi membro",
    family_groups_created: "Gruppo creato",
    family_groups_deleted: "Gruppo eliminato",
    family_groups_member_added: "Membro aggiunto",
    family_groups_member_removed: "Membro rimosso",
    family_groups_load_failed: "Impossibile caricare i gruppi. Riprova.",
    family_groups_create_failed: "Impossibile creare il gruppo. Riprova.",
    family_groups_delete_failed: "Impossibile eliminare il gruppo. Riprova.",
    family_activity_events: "{{count}} eventi",
    family_activity_events_plural: "{{count}} eventi",
    family_activity_all_events: "Tutti gli eventi",
    family_activity_empty: "Nessuna attività ancora.",
    family_activity_load_more: "Carica altro",
    family_activity_load_failed: "Impossibile caricare l'attività. Riprova.",
    family_filters_subtitle:
      "I filtri si applicano alle caselle di tutti i membri della famiglia.",
    family_filters_new: "Nuovo filtro",
    family_filters_name_placeholder: "Nome del filtro",
    family_filters_value_placeholder: "Valore (dominio, email, parola chiave)",
    family_filters_field_from: "Mittente (da)",
    family_filters_field_to: "Destinatario (a)",
    family_filters_field_domain: "Dominio",
    family_filters_field_subject: "Oggetto",
    family_filters_action_trash: "Sposta nel cestino",
    family_filters_action_block: "Blocca",
    family_filters_action_archive: "Archivia",
    family_filters_action_mark_read: "Segna come letto",
    family_filters_create: "Crea filtro",
    family_filters_empty: "Nessun filtro dell'organizzazione ancora.",
    family_filters_created: "Filtro creato",
    family_filters_deleted: "Filtro eliminato",
    family_filters_load_failed: "Impossibile caricare i filtri. Riprova.",
    family_filters_create_failed: "Impossibile creare il filtro. Riprova.",
    family_domains_subtitle:
      "Condividi domini personalizzati così i membri della famiglia possono creare alias su di essi.",
    family_domains_empty:
      "Nessun dominio personalizzato trovato. I membri possono aggiungere domini nelle impostazioni Alias e domini.",
    family_domains_share: "Condividi",
    family_domains_shared: "Dominio condiviso",
    family_domains_share_failed: "Impossibile condividere il dominio. Riprova.",
    family_domains_load_failed: "Impossibile caricare i domini. Riprova.",
    family_domains_select_member: "Seleziona membro...",
    family_security_require_2fa: "Richiedi l'autenticazione a due fattori",
    family_security_require_2fa_hint:
      "Tutti i membri devono abilitare la 2FA per accedere ai propri account",
    family_security_allow_imap: "Consenti l'accesso IMAP/SMTP",
    family_security_allow_imap_hint:
      "I membri possono collegare client di posta di terze parti tramite Aster Bridge",
    family_security_block_forwarding: "Blocca l'inoltro esterno",
    family_security_block_forwarding_hint:
      "Impedisci ai membri di inoltrare automaticamente la posta al di fuori della famiglia",
    family_security_grace_label: "Periodo di tolleranza per i nuovi membri",
    family_security_grace_hint:
      "Giorni prima che la 2FA venga imposta dopo l'iscrizione",
    family_security_max_sessions: "Sessioni attive massime per membro",
    family_security_max_sessions_hint:
      "Limita gli accessi simultanei dai dispositivi. Lascia vuoto per nessun limite.",
    family_security_session_timeout: "Disconnessione automatica dopo",
    family_security_session_timeout_hint:
      "Disconnetti i membri dopo N ore di inattività.",
    family_security_save: "Salva criteri di sicurezza",
    family_security_saved: "Criteri di sicurezza salvati",
    family_security_save_failed:
      "Impossibile salvare i criteri di sicurezza. Riprova.",
    family_security_load_failed:
      "Impossibile caricare le impostazioni di sicurezza. Riprova.",
    family_security_compliance: "Conformità dei membri",
    family_security_warning_2fa:
      "{{count}} membri non hanno attivato l'autenticazione a due fattori",
    family_security_warning_2fa_plural:
      "{{count}} membri non hanno abilitato la 2FA",
    family_retention_subtitle:
      "Elimina automaticamente i messaggi vecchi dopo un numero di giorni stabilito. Lascia vuoto per conservarli per sempre.",
    family_retention_trash: "Cestino",
    family_retention_trash_hint: "Elimina automaticamente la posta nel cestino",
    family_retention_spam: "Spam",
    family_retention_spam_hint:
      "Elimina automaticamente lo spam (predefinito 30 giorni)",
    family_retention_sent: "Inviati",
    family_retention_sent_hint: "Elimina automaticamente la posta inviata",
    family_retention_all_mail: "Tutta la posta",
    family_retention_all_mail_hint: "Limite massimo su tutti i messaggi",
    family_retention_enforce: "Applica a tutti i membri",
    family_retention_enforce_hint:
      "Applica questi criteri a ogni account di questa famiglia",
    family_retention_save: "Salva criteri di conservazione",
    family_retention_saved: "Criteri di conservazione salvati",
    family_retention_save_failed:
      "Impossibile salvare i criteri di conservazione. Riprova.",
    family_retention_load_failed:
      "Impossibile caricare le impostazioni di conservazione. Riprova.",
    family_per_member: "Per membro",
    family_seat_upgrade_msg:
      "Tutti i {{count}} posti utilizzati. Passa al piano Famiglia per un massimo di 6 membri.",
    family_billing_section: "Fatturazione",
    family_billing_empty: "Nessuna cronologia di fatturazione ancora.",
    family_billing_view_all: "Visualizza tutta la fatturazione",
    family_setting_up: "Configurazione del tuo piano famiglia in corso...",
    family_storage_updated: "Spazio aggiornato",
    family_plan_billing_notice:
      "Hai il piano {{plan_name}}. Gestisci membri, spazio e impostazioni nella scheda Famiglia.",
    go_to_family_settings: "Vai alle impostazioni Famiglia",
    category_advanced_aliases: "Alias avanzati",
    feature_extra_alias_domains: "Domini alias aggiuntivi",
    feature_alias_sender_pinning: "Blocco del mittente",
    feature_per_alias_rules: "Regole per alias (blocco e filtro)",
    feature_alias_stats_restore: "Statistiche e ripristino degli alias",
    feature_soft_delete_restore: "Eliminazione reversibile e ripristino",
    feature_alias_directory: "Creazione automatica da directory",
    feature_instant_alias_delete: "Eliminazione istantanea degli alias",
    feature_reverse_alias: "Rispondi dall'alias",
    first_addon_discount_applied:
      "I tuoi primi {{months}} mesi hanno il {{percent}}% di sconto",
    first_addon_discount_applied_singular:
      "Il tuo primo mese ha il {{percent}}% di sconto",
    credits_will_be_applied:
      "{{amount}} in crediti verranno applicati al pagamento",
    minimize_sidebar: "Riduci la barra laterale",
    minimize_sidebar_description:
      "Comprimi la barra laterale a icone per risparmiare spazio",
    create_alias_display_name_label: "Nome visualizzato (facoltativo)",
    create_alias_display_name_placeholder: "Mostrato come nome del mittente",
    create_alias_note_label: "Nota (facoltativa)",
    create_alias_note_placeholder: "Solo tu puoi vederla",
    alias_availability_on_save:
      "La disponibilità viene verificata al salvataggio.",
    alias_decrypt_failed_title:
      "Non è stato possibile decrittografare questo alias",
    alias_decrypt_failed_hint:
      "I suoi dettagli non sono disponibili su questo dispositivo. Per risolvere, accedi di nuovo o ripristina le tue chiavi.",
    alias_orphaned_title: "Questo alias riceve ancora la posta",
    alias_orphaned_hint:
      "La sua etichetta è stata cifrata con la tua password precedente, quindi questo dispositivo non riesce a leggerla. Se ricordi l’indirizzo, puoi ripristinare l’etichetta. La posta inviata a questo indirizzo continua ad arrivare e puoi vedere l’indirizzo completo nell’intestazione di ogni messaggio che consegna.",
    alias_restore_action: "Ripristina questo alias",
    alias_restore_prompt:
      "Inserisci l’indirizzo. Aster lo confronta con questo alias prima di ripristinare l’etichetta.",
    alias_restore_placeholder: "Indirizzo",
    alias_restore_confirm: "Ripristina",
    alias_restore_mismatch:
      "Questo indirizzo non corrisponde all’alias. Controlla l’intestazione di un messaggio che ha consegnato.",
    alias_restore_failed: "Impossibile ripristinare l'alias. Riprova.",
    recently_deleted_load_failed:
      "Impossibile caricare gli alias eliminati di recente. Riprova.",
    ghost_aliases_info:
      "Gli alias Ghost sono temporanei e scadono automaticamente, quindi non serve eliminarli a mano. Usali per iscrizioni occasionali o ovunque non desideri un indirizzo permanente.",
    recently_deleted_aliases_title: "Eliminati di recente",
    recently_deleted_aliases_description:
      "Ripristina un alias che hai eliminato. Gli alias eliminati vengono conservati per un periodo limitato.",
    recently_deleted_aliases_empty: "Nessun alias eliminato di recente",
    alias_deleted_at: "Eliminato il {{ date }}",
    restore_alias_action: "Ripristina",
    alias_restored: "Alias ripristinato",
    failed_restore_alias: "Impossibile ripristinare questo alias. Riprova.",
    recently_deleted_empty_trash: "Svuota cestino",
    delete_alias_permanently_action: "Elimina definitivamente",
    purge_alias_confirm_title: "Eliminare l'alias definitivamente?",
    purge_alias_confirm_message:
      "Eliminare definitivamente {{ address }}? L'operazione non può essere annullata. L'indirizzo resta riservato al tuo account, quindi nessun altro potrà mai rivendicarlo.",
    alias_purged: "Alias eliminato definitivamente",
    failed_purge_alias: "Impossibile eliminare questo alias. Riprova.",
    empty_trash_confirm_title: "Svuotare gli elementi eliminati di recente?",
    empty_trash_confirm_message:
      "Eliminare definitivamente tutti i {{ count }} alias in Eliminati di recente? L'operazione non può essere annullata. Gli indirizzi restano riservati al tuo account, quindi nessun altro potrà rivendicarli.",
    empty_trash_confirm_message_one:
      "Eliminare definitivamente {{ count }} alias in Eliminati di recente? L'operazione non può essere annullata. L'indirizzo resta riservato al tuo account, quindi nessun altro potrà rivendicarlo.",
    trash_emptied: "Elementi eliminati di recente svuotati",
    failed_empty_trash: "Impossibile svuotare Eliminati di recente. Riprova.",
    recently_deleted_directories_title: "Eliminati di recente",
    recently_deleted_directories_description:
      "Ripristina una directory eliminata. Le directory eliminate non ricevono nuova posta finché non vengono ripristinate.",
    directory_restored: "Directory ripristinata",
    failed_restore_directory:
      "Impossibile ripristinare questa directory. Riprova.",
    purge_directory_confirm_title: "Eliminare definitivamente la directory?",
    purge_directory_confirm_message:
      "Eliminare definitivamente {{ key }}@{{ domain }}? L'operazione non può essere annullata. La directory resta riservata al tuo account, quindi nessun altro potrà mai reclamarla.",
    directory_purged: "Directory eliminata definitivamente",
    failed_purge_directory: "Impossibile eliminare questa directory. Riprova.",
    empty_directory_trash_confirm_message:
      "Eliminare definitivamente tutte le {{ count }} directory in Eliminati di recente? L'operazione non può essere annullata. Le directory restano riservate al tuo account, quindi nessun altro potrà reclamarle.",
    empty_directory_trash_confirm_message_one:
      "Eliminare definitivamente {{ count }} directory in Eliminati di recente? L'operazione non può essere annullata. La directory resta riservata al tuo account, quindi nessun altro potrà reclamarla.",
    alias_stats_title: "Statistiche",
    alias_stats_received: "{{ count }} ricevute",
    alias_stats_forwarded: "{{ count }} inoltrate",
    alias_stats_blocked: "{{ count }} bloccate",
    alias_stats_replied: "{{ count }} risposte",
    alias_stats_created: "Creato il {{ date }}",
    alias_generate_random: "Genera alias casuale",
    alias_pin: "Fissa alias",
    alias_unpin: "Sblocca alias",
    alias_pinned_toast: "Alias fissato",
    alias_unpinned_toast: "Alias sbloccato",
    alias_advanced: "Avanzate",
    alias_advanced_hide: "Nascondi avanzate",
    alias_advanced_show: "Impostazioni avanzate",
    alias_details_title: "Dettagli",
    alias_display_name_label: "Nome visualizzato",
    alias_note_label: "Nota",
    alias_details_description:
      "Dai un nome a questo alias e annota dove lo usi.",
    alias_display_name_desc:
      "Mostrato come nome del mittente quando scrivi da questo alias.",
    alias_note_desc: "Un promemoria privato sull'uso di questo alias.",
    alias_websites_desc: "Siti su cui ti sei registrato con questo alias.",
    alias_watch_label: "Avvisami dei mittenti inattesi",
    alias_watch_desc:
      "Mostra una nota quando un mittente non corrisponde ai siti web qui sopra. Ideale per un alias che usi solo con pochi siti.",
    alias_stats_description: "Quanta posta ha gestito questo alias.",
    alias_usage_used_of: "{{ used }} di {{ max }} alias usati",
    alias_usage_unlock: "Passa a illimitati",
    alias_usage_nudge:
      "I piani a pagamento includono alias illimitati, domini personalizzati, regole per gli alias e blocco del mittente.",
    alias_sender_pin_mode_label: "Modalità",
    alias_feature_locked_stats:
      "Aggiorna il piano per vedere l'attività di questo alias.",
    alias_feature_locked_delivery_log:
      "Aggiorna il piano per vedere cosa è stato bloccato.",
    alias_paid_badge: "A pagamento",
    alias_field_display_name_label: "Nome visualizzato",
    alias_field_note_label: "Nota",
    alias_field_websites_label: "Siti web",
    alias_sender_pinning_title: "Blocco del mittente",
    alias_sender_pinning_info:
      "Scegli chi può inviare posta a questo alias. Con Disattivato, chiunque può scriverti. Blocca al primo mittente accetta posta solo da chi scrive per primo a questo alias, ideale per iscrizioni occasionali. Lista consentiti accetta posta solo dalle persone che aggiungi.",
    alias_sender_pinning_description:
      "Controlla quali mittenti possono raggiungere questo alias.",
    alias_sender_pin_mode_off: "Disattivato",
    alias_sender_pin_mode_off_hint: "Accetta posta da chiunque.",
    alias_sender_pin_mode_lock_first: "Blocca al primo mittente",
    alias_sender_pin_mode_lock_first_hint:
      "Dopo che il primo mittente ha scritto a questo alias, viene accettato solo quel mittente.",
    alias_sender_pin_mode_allowlist: "Lista consentiti",
    alias_sender_pin_mode_allowlist_hint:
      "Vengono accettati solo i mittenti che aggiungi qui sotto.",
    alias_sender_add: "Aggiungi mittente",
    alias_sender_add_from_contacts: "Aggiungi dai contatti",
    alias_sender_pick_title: "Aggiungi mittenti dai contatti",
    alias_sender_pick_description:
      "Scegli chi può scrivere a questo indirizzo. Ogni contatto scelto viene aggiunto alla lista consentiti e puoi rimuoverlo in qualsiasi momento.",
    alias_sender_pick_select_all: "Seleziona tutto",
    alias_sender_pick_selected: "{{count}} selezionati",
    alias_sender_pick_selected_one: "{{count}} selezionato",
    alias_sender_pick_already_added: "Già aggiunto",
    alias_sender_pick_blocked: "Bloccato",
    alias_sender_pick_no_contacts_title: "Nessun contatto con indirizzo email",
    alias_sender_pick_no_contacts_description:
      "I contatti che salvi con un indirizzo email appaiono qui.",
    alias_sender_pick_all_added:
      "Tutti i tuoi contatti sono già in questa lista.",
    alias_sender_pick_limit:
      "Puoi aggiungere fino a {{count}} mittenti alla volta.",
    alias_sender_pick_submit: "Aggiungi mittenti",
    alias_sender_pick_submit_count: "Aggiungi {{count}} mittenti",
    alias_sender_pick_submit_count_one: "Aggiungi {{count}} mittente",
    alias_sender_pick_added: "{{count}} mittenti aggiunti",
    alias_sender_pick_added_one: "{{count}} mittente aggiunto",
    alias_sender_pick_partial:
      "Aggiunti {{added}} mittenti su {{total}}. Gli altri restano selezionati, così puoi riprovare.",
    alias_sender_pick_address_count: "{{count}} indirizzi",
    alias_sender_pick_address_count_one: "{{count}} indirizzo",
    alias_sender_email_placeholder: "mittente@esempio.com",
    alias_sender_list_empty: "Nessun mittente fissato ancora.",
    alias_sender_unknown: "Mittente fissato",
    alias_sender_added: "Mittente aggiunto",
    alias_sender_removed: "Mittente rimosso",
    alias_sender_add_failed: "Impossibile aggiungere questo mittente. Riprova.",
    alias_sender_invalid: "Inserisci un indirizzo email valido.",
    alias_pin_mode_updated: "Blocco del mittente aggiornato",
    alias_toggle_failed: "Impossibile aggiornare l'alias. Riprova.",
    alias_enabled_toast: "Alias attivato",
    alias_disabled_toast: "Alias disattivato",
    alias_delete_failed: "Impossibile eliminare l'alias. Riprova.",
    domain_address_delete_failed: "Impossibile eliminare l'indirizzo. Riprova.",
    domain_delete_failed: "Impossibile eliminare il dominio. Riprova.",
    aliases_load_failed: "Impossibile caricare i tuoi alias. Riprova.",
    alias_rules_title: "Regole",
    alias_rules_info:
      "Le regole gestiscono la posta prima che raggiunga la tua casella. In base al mittente o all'oggetto, una regola può bloccare un messaggio, spostarlo nel Cestino o applicare un'etichetta.",
    alias_rules_description:
      "Esegui azioni sulla posta in arrivo che corrisponde alle tue condizioni.",
    alias_rules_empty: "Nessuna regola ancora.",
    alias_rule_add: "Aggiungi regola",
    alias_rule_save: "Salva regola",
    alias_rule_added: "Regola aggiunta",
    alias_rule_removed: "Regola rimossa",
    alias_rule_updated: "Regola aggiornata",
    alias_rule_save_failed: "Impossibile salvare questa regola. Riprova.",
    alias_rule_when: "Quando",
    alias_rule_then: "Allora",
    alias_rule_add_condition: "Aggiungi condizione",
    alias_rule_field_all: "Qualsiasi campo",
    alias_rule_field_from: "Da",
    alias_rule_field_to: "A",
    alias_rule_field_subject: "Oggetto",
    alias_rule_op_contains: "contiene",
    alias_rule_op_equals: "è uguale a",
    alias_rule_op_starts_with: "inizia con",
    alias_rule_op_ends_with: "finisce con",
    alias_rule_op_matches_regex: "corrisponde alla regex",
    alias_rule_value_placeholder: "valore",
    alias_rule_action_block: "Blocca",
    alias_rule_action_to_trash: "Sposta nel cestino",
    alias_rule_action_label: "Applica etichetta",
    alias_rule_action_banner: "Mostra banner",
    alias_rule_action_subject_mask: "Maschera oggetto",
    alias_rule_action_auto_reply: "Risposta automatica",
    alias_rule_action_label_placeholder: "etichetta",
    alias_rule_action_banner_placeholder: "testo del banner",
    alias_rule_action_subject_mask_placeholder: "oggetto sostitutivo",
    alias_rule_action_auto_reply_placeholder:
      "messaggio di risposta automatica",
    alias_rule_needs_action: "Scegli almeno un'azione.",
    alias_contacts_title: "Contatti inversi",
    alias_contacts_info:
      "Per inviare email a qualcuno da questo alias, aggiungilo qui. Vedrà il tuo alias come mittente, così il tuo vero indirizzo resta privato. Puoi bloccare singoli contatti senza influire sugli altri.",
    alias_contacts_description:
      "Tieni traccia dei mittenti dietro un alias inverso per contatto e bloccali singolarmente.",
    alias_contacts_empty: "Nessun contatto ancora.",
    alias_contact_add: "Aggiungi contatto",
    alias_contact_email_placeholder: "contatto@esempio.com",
    alias_contact_unknown: "Contatto",
    alias_contact_added: "Contatto aggiunto",
    alias_contact_removed: "Contatto rimosso",
    alias_contact_add_failed:
      "Impossibile aggiungere questo contatto. Riprova.",
    alias_contact_block: "Blocca",
    alias_contact_unblock: "Sblocca",
    alias_contact_blocked: "Bloccato",
    alias_delivery_log_title: "Registro posta bloccata",
    alias_delivery_log_info:
      "Email bloccate prima di raggiungere la tua casella. Le voci vengono conservate per 30 giorni.",
    alias_delivery_log_empty: "Nessuna email bloccata negli ultimi 30 giorni.",
    alias_delivery_log_reason_sender_pin: "Bloccata dal filtro mittente",
    alias_delivery_log_reason_alias_rule: "Scartata da una regola",
    alias_delivery_log_reason_alias_disabled: "L'alias era disabilitato",
    alias_delivery_log_reason_unknown: "Bloccata",
    alias_delivery_log_from: "Da {{sender}}",
    alias_delivery_title: "Consegna",
    alias_delivery_folder: "Recapita in",
    alias_delivery_folder_desc:
      "La posta inviata a questo alias arriva nella cartella che scegli. Posta in arrivo è l'opzione predefinita.",
    alias_delivery_folder_info:
      "La posta inviata a questo alias finisce nella cartella che scegli, senza bisogno di regole. Se una regola corrisponde al messaggio, la cartella della regola ha la precedenza.",
    alias_delivery_folder_error:
      "Impossibile salvare questa impostazione. Riprova.",
    alias_delivery_folder_missing: "Cartella eliminata",
    alias_delivery_label: "Etichetta",
    alias_delivery_label_desc:
      "Applica un'etichetta a ogni messaggio che arriva a questo alias.",
    alias_delivery_label_info:
      "La posta inviata a questo alias viene etichettata automaticamente, senza bisogno di regole. L'etichetta viene applicata ovunque arrivi il messaggio.",
    alias_delivery_label_none: "Nessuna etichetta",
    alias_delivery_label_missing: "Etichetta eliminata",
    alias_apply_existing: "Esegui sulla posta esistente",
    alias_apply_existing_desc:
      "Sposta la posta già ricevuta da questo alias nella cartella e nell'etichetta che hai scelto.",
    alias_apply_existing_cancel: "Interrompi",
    alias_apply_existing_started:
      "Applicazione delle impostazioni di consegna alla posta esistente. L'operazione viene eseguita in background.",
    alias_apply_existing_failed:
      "Impossibile avviare l'applicazione di queste impostazioni. Riprova.",
    alias_apply_existing_cancel_failed:
      "Impossibile interrompere questa operazione. Riprova.",
    alias_apply_existing_queued: "In coda...",
    alias_apply_existing_progress:
      "Applicazione in corso. Analizzati: {{scanned}}, aggiornati: {{applied}}",
    alias_apply_existing_progress_total:
      "Applicazione in corso. Analizzati: {{scanned}} di {{total}}, aggiornati: {{applied}}",
    alias_apply_existing_done:
      "Fatto. Analizzati: {{scanned}}, aggiornati: {{applied}}",
    alias_apply_existing_canceled: "Interrotto: {{applied}} aggiornati",
    alias_apply_existing_canceled_one: "Interrotto: {{applied}} aggiornato",
    alias_apply_existing_error:
      "Impossibile applicare queste impostazioni alla posta esistente. Riprova.",
    alias_apply_existing_unavailable:
      "La posta già presente nel tuo account non può essere spostata in Spam.",
    alias_apply_existing_confirm_folder_label:
      "La posta già ricevuta da questo alias viene spostata in {{folder}} e riceve l'etichetta {{label}}. La posta nel cestino e nello spam resta dov'è.",
    alias_apply_existing_confirm_folder:
      "La posta già ricevuta da questo alias viene spostata in {{folder}}. La posta nel cestino e nello spam resta dov'è.",
    alias_apply_existing_confirm_label:
      "La posta già ricevuta da questo alias riceve l'etichetta {{label}}. La posta nel cestino e nello spam resta dov'è.",
    alias_delivery_label_error:
      "Impossibile salvare questa impostazione. Riprova.",
    alias_delivery_rule_note:
      'La regola "{{ rule }}" sposta già la posta di questo alias in {{ target }}.',
    alias_delivery_rule_conflict:
      'La regola "{{ rule }}" sposta la posta di questo alias in {{ rule_target }}, quindi non arriva in {{ target }}.',
    alias_delivery_label_rule_note:
      'La regola "{{ rule }}" etichetta già la posta di questo alias con {{ target }}.',
    alias_delivery_label_rule_conflict:
      'La regola "{{ rule }}" etichetta la posta di questo alias con {{ rule_target }}, non con {{ target }}.',
    alias_relay_title: "Consegna",
    alias_relay_description:
      "Scegli come viene consegnata la posta a questo alias.",
    alias_relay_mode_native: "Nativa",
    alias_relay_mode_native_hint:
      "La posta resta all'interno della tua casella Aster crittografata.",
    alias_relay_mode_relay: "Inoltro",
    alias_relay_mode_relay_hint:
      "Inoltra la posta a un indirizzo esterno che controlli.",
    alias_relay_not_private_warning:
      "L'inoltro a un indirizzo esterno non è privato end-to-end. Il provider di destinazione può leggere la posta inoltrata.",
    alias_relay_destinations_title: "Inoltra a",
    alias_relay_destination_empty: "Nessuna destinazione ancora.",
    alias_relay_destination_unknown: "Destinazione",
    alias_relay_destination_placeholder: "tu@esterno.com",
    alias_relay_destination_add: "Aggiungi destinazione",
    alias_relay_destination_added: "Destinazione aggiunta",
    alias_relay_destination_removed: "Destinazione rimossa",
    alias_relay_destination_add_failed:
      "Impossibile aggiungere questa destinazione. Riprova.",
    alias_relay_pgp_key: "Chiave pubblica PGP (facoltativa)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Rimuovi i tracker",
    alias_relay_keep_copy: "Conserva una copia in questa casella",
    alias_relay_mode_updated: "Modalità di consegna aggiornata",
    alias_directories_title: "Directory",
    alias_directories_info:
      "Scegli una parola chiave e la posta inviata a qualsiasi.parolachiave@{{domain}} crea automaticamente un nuovo alias, senza aprire l'app. Usala per iscriverti ai servizi senza dover inventare ogni volta un nuovo indirizzo.",
    alias_directories_description:
      "La posta verso qualsiasi.<chiave>@{{domain}} crea automaticamente un alias per te.",
    alias_directories_empty: "Nessuna directory ancora.",
    alias_directory_key_label: "Chiave directory",
    alias_directory_key_placeholder: "acquisti",
    alias_directory_create: "Crea directory",
    alias_directory_created: "Directory creata",
    alias_directory_available: "Questa directory è disponibile.",
    alias_directory_not_available: "Questa directory è già in uso.",
    alias_directory_removed: "Directory rimossa",
    alias_directory_separator_hint:
      "Un punto, una barra, un segno più o un cancelletto funzionano prima del nome della directory.",
    alias_bulk_enabled: "Gli alias selezionati sono attivi.",
    alias_bulk_disabled: "Gli alias selezionati sono disattivati.",
    alias_bulk_update_partial_failed:
      "{{count}} alias su {{total}} non sono stati aggiornati.",
    alias_bulk_update_partial_failed_one:
      "{{count}} alias su {{total}} non è stato aggiornato.",
    alias_bulk_delete_partial_failed:
      "{{count}} alias su {{total}} non sono stati eliminati. Puoi eliminare un alias 30 giorni dopo averlo creato.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} alias su {{total}} non è stato eliminato. Puoi eliminare un alias 30 giorni dopo averlo creato.",
    alias_directory_create_failed:
      "Impossibile creare questa directory. Riprova.",
    alias_directory_auto_create: "Crea automaticamente gli alias",
    alias_directory_pattern_hint:
      "Invia a qualsiasi.{{ key }}@{{ domain }} per creare un nuovo alias.",
    alias_directory_color: "Colore",
    alias_directory_updated: "Directory aggiornata",
    alias_feature_locked_directories:
      "Ogni indirizzo di una directory diventa un alias la prima volta che riceve posta.",
    alias_feature_locked_rules:
      "Aggiorna il tuo piano per usare le regole degli alias.",
    alias_feature_locked_relay:
      "Aggiorna il tuo piano per usare l'inoltro esterno.",
    alias_feature_locked_contacts:
      "Aggiorna il tuo piano per usare i contatti con alias inverso.",
    alias_feature_locked_sender_pinning:
      "Aggiorna il tuo piano per usare il blocco del mittente.",
    requires_plan: "Richiede {{plan}}",
    alias_domain_group_extra: "Domini aggiuntivi",
    alias_domain_requires_plan:
      "Questo dominio è disponibile dal piano {{plan}} in su.",
    alias_feature_locked_view_plans: "Visualizza i piani",
    alias_feature_locked_upgrade_plan: "Aggiorna piano",
    alias_feature_locked_upgrade_cta: "Aggiorna",
    feature_requires_upgrade: "Questa funzione richiede un piano superiore.",
    alias_rule_cancel: "Annulla",
    alias_rule_close: "Chiudi il generatore di regole",
    alias_rule_field_label: "Campo",
    alias_rule_operator_label: "Condizione",
    alias_rule_value_label: "Valore",
    alias_rule_new_title: "Nuova regola",
    alias_rule_edit_title: "Modifica regola",
    alias_rule_save_changes: "Salva modifiche",
    alias_rule_needs_condition: "Aggiungi almeno una condizione.",
    alias_rule_match_all_emails: "Corrispondi a tutte le email",
    alias_tab_aliases: "Alias",
    alias_tab_domains: "Domini",
    alias_tab_directories: "Directory",
    alias_tab_ghost: "Alias temporanei",
    alias_tab_sending: "Invio",
    sending_blocks_title: "Invio",
    sending_blocks_description:
      "Scegli quali indirizzi possono inviare email. Se disattivi l'invio per un indirizzo, continua a ricevere email.",
    sending_blocks_search_placeholder: "Cerca indirizzi",
    sending_blocks_empty: "Non hai ancora alias o indirizzi di dominio.",
    sending_blocks_sending_allowed: "Invio consentito",
    sending_blocks_toggle_label: "Consenti l'invio da {{ email }}",
    sending_blocks_update_failed:
      "Impossibile aggiornare l'invio per questo indirizzo. Riprova.",
    encryption_pq_heading: "Protezione post-quantistica",
    encryption_pq_detail:
      "Quando entrambi gli account Aster hanno chiavi compatibili, l'app combina l'accordo di chiavi classico con ML-KEM-768 e ricava un segreto condiviso con HKDF-SHA-256. Questo aiuta a proteggere i messaggi da futuri attacchi quantistici.",
    encryption_pq_compatibility:
      "OpenPGP standard resta disponibile per i destinatari compatibili al di fuori di Aster. La protezione post-quantistica richiede chiavi del destinatario compatibili.",
    export_private_key_confirm:
      "Comprendo i rischi e terrò al sicuro la mia chiave privata.",
    ghost_aliases_send_explanation:
      "Crea un indirizzo di invio temporaneo in Scrivi per mantenere privato il tuo indirizzo principale.",
    ghost_aliases_receive_explanation:
      "Risposte e conversazioni continue sono consentite. Per la posta solo in entrata, usa invece gli alias normali.",
    ghost_aliases_policy_explanation:
      "Sei responsabile degli alias che crei. Aster può indagare sugli abusi e limitare gli account secondo i suoi termini.",
    sending_blocks_primary_always_enabled:
      "L'invio è sempre attivo per il tuo indirizzo principale.",
    sending_blocks_primary_label: "Indirizzo principale",
    sending_blocks_all_disabled:
      "L'invio è disattivato per tutti gli indirizzi, quindi non puoi inviare email. Per inviare email, attiva l'invio per almeno un indirizzo.",
    alias_tab_preferences: "Preferenze",
    alias_search_placeholder: "Cerca alias...",
    alias_filter_all: "Tutti",
    alias_filter_enabled: "Abilitati",
    alias_filter_disabled: "Disabilitati",
    alias_filter_hidden: "Nascosti",
    alias_sort_label: "Ordina",
    alias_sort_newest: "Più recenti prima",
    alias_sort_oldest: "Meno recenti prima",
    alias_sort_az: "Indirizzo A–Z",
    alias_sort_za: "Indirizzo Z–A",
    alias_sort_recent: "Ultima ricezione",
    alias_last_received: "Ultima ricezione {{time}}",
    alias_never_received: "Nessuna email ricevuta finora",
    alias_bulk_edit: "Modifica in blocco",
    alias_bulk_selected: "{{count}} selezionati",
    alias_bulk_enable: "Abilita",
    alias_bulk_disable: "Disabilita",
    alias_bulk_delete: "Elimina",
    alias_bulk_select_all: "Seleziona tutto",
    alias_format_words: "Parole",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Separatore",
    alias_export_csv: "Esporta CSV",
    alias_export_title: "Esporta alias",
    alias_export_description:
      "Scegli cosa includere. Il file viene creato nel tuo browser e non viene mai inviato ai nostri server.",
    alias_export_format_csv: "CSV (foglio di calcolo)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Controlla cosa stai per scaricare.",
    alias_export_source_aliases: "Alias",
    alias_export_source_domain_addresses: "Indirizzi di dominio personalizzato",
    alias_export_source_directories: "Directory",
    alias_export_source_ghost: "Alias fantasma",
    alias_export_source_count: "{{count}} voci",
    alias_export_source_count_one: "{{count}} voce",
    alias_export_choose_columns: "Scegli le colonne ({{count}} selezionate)",
    alias_export_hide_columns: "Nascondi colonne",
    alias_export_include_label: "Includi",
    alias_export_columns_button: "Colonne",
    alias_export_format_label: "Formato file",
    alias_export_column_address: "Indirizzo",
    alias_export_column_display_name: "Nome visualizzato",
    alias_export_column_note: "Nota",
    alias_export_column_websites: "Siti web",
    alias_export_column_enabled: "Attivo",
    alias_export_column_created_at: "Creato",
    alias_export_column_directory: "Directory",
    alias_export_column_domain: "Dominio",
    alias_export_column_auto_create: "Creazione automatica",
    alias_export_column_color: "Colore",
    alias_export_column_expires_at: "Scade",
    alias_export_warning_title: "Questo file non è cifrato",
    alias_export_warning_body:
      "Chiunque lo apra può leggere ogni alias, nota e sito web contenuto. Conservalo nel tuo gestore di password o su un disco cifrato.",
    alias_export_summary: "{{count}} voci in {{files}}.",
    alias_export_download: "Scarica",
    alias_export_incomplete:
      "Sono stati caricati solo {{loaded}} alias su {{total}}. Ricarica i tuoi alias e riprova affinché il backup sia completo.",
    alias_export_undecryptable:
      "{{count}} alias non sono stati decifrati e non sono inclusi.",
    alias_export_undecryptable_one:
      "{{count}} alias non è stato decifrato e non è incluso.",
    alias_export_undecryptable_ghost:
      "{{count}} alias fantasma non sono stati decifrati e non sono inclusi.",
    alias_export_undecryptable_ghost_one:
      "{{count}} alias fantasma non è stato decifrato e non è incluso.",
    alias_export_load_failed:
      "Impossibile caricare le directory o gli alias fantasma.",
    alias_export_failed:
      "Impossibile esportare i tuoi alias. Non è stato scaricato nulla.",
    alias_import_csv: "Importa alias",
    alias_import_progress: "Importazione di {{current}} di {{total}}...",
    alias_import_done: "Importati {{count}} alias.",
    alias_import_done_one: "Importato {{count}} alias.",
    alias_import_skipped: "{{skipped}} ignorati (dominio non supportato).",
    alias_import_title: "Importa alias",
    alias_import_drop_hint:
      "Trascina qui un CSV, un elenco di testo o un export JSON, oppure scegli un file",
    alias_import_choose_file: "Scegli file",
    alias_import_preview_title: "Anteprima",
    alias_import_will_import: "Da importare",
    alias_import_already_exists: "Già esistente",
    alias_import_unsupported_domain: "Dominio non supportato",
    alias_import_skip_existing: "Ignora esistenti",
    alias_import_update_existing: "Riabilita se disabilitato",
    alias_import_confirm: "Importa {{count}} alias",
    alias_import_confirm_one: "Importa {{count}} alias",
    alias_import_summary_created: "{{count}} importati",
    alias_import_summary_created_one: "{{count}} importato",
    alias_import_summary_re_enabled: "{{count}} riabilitati",
    alias_import_summary_re_enabled_one: "{{count}} riabilitato",
    alias_import_summary_skipped: "{{count}} già esistenti",
    alias_import_summary_skipped_one: "{{count}} già esistente",
    alias_import_summary_invalid: "{{count}} non validi",
    alias_import_summary_invalid_one: "{{count}} non valido",
    alias_import_summary_unselected: "{{count}} non selezionati",
    alias_import_summary_unselected_one: "{{count}} non selezionato",
    alias_import_summary_failed: "{{count}} non riusciti",
    alias_import_summary_failed_one: "{{count}} non riuscito",
    alias_import_failed_hint:
      "Non è possibile importare un indirizzo se è già in uso, anche in un altro account Aster Mail, se è stato usato in precedenza o se hai raggiunto il limite di alias del tuo piano.",
    alias_import_error_no_aliases:
      "Nessun alias importabile trovato in questo file.",
    alias_import_protonpass_encrypted_error:
      "Questa esportazione di Proton Pass è crittografata. Usa 'Esporta senza crittografia' in Proton Pass, poi reimporta.",
    alias_import_target_domain: "Importa in",
    alias_import_invalid: "Non valido",
    alias_import_col_address: "Indirizzo",
    alias_import_col_status: "Stato",
    alias_pref_section: "Preferenze",
    alias_pref_default_domain: "Dominio predefinito",
    alias_pref_default_domain_desc: "Dominio usato quando crei nuovi alias.",
    alias_pref_sender_format: "Formato di visualizzazione del mittente",
    alias_pref_sender_format_desc:
      "Come appaiono i nomi dei mittenti quando la posta viene inoltrata al tuo alias.",
    alias_pref_sender_via: "Nome via email",
    alias_pref_sender_at: "Nome - email presso dominio",
    alias_pref_readable_reverse: "Includi il mittente negli alias inversi",
    alias_pref_readable_reverse_desc:
      "I nuovi alias inversi useranno l'indirizzo del mittente così puoi capire a colpo d'occhio chi sta scrivendo.",
    alias_pref_always_expand: "Mostra sempre i dettagli dell'alias",
    alias_pref_always_expand_desc:
      "Mostra per impostazione predefinita il pannello completo delle impostazioni dell'alias invece di nasconderlo dietro l'icona dell'ingranaggio.",
    alias_pref_unsubscribe_action: "Azione del pulsante di disiscrizione",
    alias_pref_unsubscribe_action_desc:
      "Cosa succede quando fai clic sul pulsante di disiscrizione in un'email inoltrata.",
    alias_pref_unsubscribe_preserve: "Usa il criterio originale",
    alias_pref_unsubscribe_disable_alias: "Disabilita alias",
    alias_pref_unsubscribe_block_contact: "Blocca mittente",
    alias_pref_disabled_response: "Risposta alla posta bloccata",
    alias_pref_disabled_response_desc:
      "Cosa succede quando un mittente bloccato ti scrive o quando qualcuno scrive a un alias o a un indirizzo disattivato.",
    alias_pref_disabled_ignore: "Ignora silenziosamente",
    alias_pref_disabled_reject: "Rifiuta (bounce)",
    alias_pref_delete_action: "Quando elimini un alias",
    alias_pref_delete_action_desc:
      "Scegli se gli alias eliminati vanno nel cestino (recuperabili per 30 giorni) o vengono rimossi immediatamente.",
    alias_pref_sender_format_info:
      "Come appare il nome del mittente nelle email inoltrate.",
    alias_pref_readable_reverse_info:
      "Se attivo, gli indirizzi alias inversi includono l'email del mittente così capisci a colpo d'occhio chi scrive.",
    alias_pref_always_expand_info:
      "Mostra automaticamente il pannello impostazioni completo di ogni alias invece di nasconderlo dietro l'icona dell'ingranaggio.",
    alias_pref_unsubscribe_action_info:
      "Cosa succede quando fai clic sul pulsante di annullamento iscrizione in un'email inoltrata.",
    alias_pref_disabled_response_info:
      "Se scegli di ignorare, il mittente non viene avvisato. La posta di un mittente bloccato segue la tua impostazione di blocco, come lo spostamento in Spam, e la posta inviata a un alias o a un indirizzo disattivato viene scartata. Se scegli di rifiutare, la posta viene respinta e il mittente riceve un avviso di mancata consegna.",
    alias_pref_delete_action_info:
      "Sposta nel cestino mantiene gli alias eliminati recuperabili per 30 giorni. Elimina subito li rimuove definitivamente.",
    alias_pref_delete_trash: "Sposta nel cestino",
    alias_pref_delete_immediate: "Elimina immediatamente",
    alias_activity_title: "Attività (ultimi 14 giorni)",
    alias_activity_received: "{{count}} ricevute",
    alias_activity_forwarded: "{{count}} inoltrate",
    alias_activity_blocked: "{{count}} bloccate",
    alias_activity_empty: "Nessuna attività ancora",
    alias_transfer: "Trasferisci alias",
    alias_transfer_title: "Trasferisci alias",
    alias_transfer_warning:
      "Una volta trasferito, non avrai più accesso a questo alias.",
    alias_transfer_recipient_label: "Email del destinatario",
    alias_transfer_recipient_placeholder: "utente@astermail.org",
    alias_transfer_confirm: "Trasferisci",
    alias_transfer_success: "Alias trasferito.",
    low_network_mode_section_title: "Prestazioni",
    low_network_mode_label: "Modalità rete ridotta",
    low_network_mode_description:
      "Salta immagini del profilo, favicon, immagini esterne e precaricamento delle email, e mostra tutte le email come testo semplice. Utile su connessioni lente o a consumo.",
    low_network_mode_active_banner: "Modalità rete ridotta attiva",
    info_saved_images_title: "Cosa sono le immagini salvate?",
    info_saved_images_description:
      "Quando apri un messaggio, Aster conserva una copia crittografata delle sue immagini su questo dispositivo, così riaprirlo non contatta il mittente. Cancellarle libera spazio su questo dispositivo e non elimina alcuna email. Le immagini vengono scaricate di nuovo la prossima volta che apri un messaggio che le contiene.",
    info_low_network_mode_title: "Cosa fa la modalità rete ridotta?",
    info_low_network_mode_description:
      "Blocca tutte le richieste di rete non essenziali per mantenere Aster utilizzabile su connessioni lente o a consumo. Disattiva immagini del profilo, loghi dei mittenti, favicon dei domini, immagini esterne nelle email, precaricamento delle email, font personalizzati, anteprime degli allegati e suoni di notifica. Tutte le email vengono mostrate come testo semplice e i thread delle email sono limitati a 4 messaggi. Questa modalità si attiva automaticamente su connessioni 2G o Risparmio dati. Puoi anche attivarla aggiungendo ?low_bandwidth=1 all'URL.",
    fam_org_tab_overview: "Panoramica",
    fam_org_tab_members: "Membri",
    fam_org_tab_groups: "Gruppi",
    fam_org_tab_activity: "Attività",
    fam_org_tab_filters: "Filtri",
    fam_org_tab_domains: "Domini",
    fam_org_tab_security: "Sicurezza",
    fam_org_tab_retention: "Conservazione dei dati",
    fam_org_groups_name_placeholder: "Nome del gruppo",
    fam_org_groups_prefix_placeholder: "Prefisso",
    fam_org_groups_domain_placeholder: "Seleziona dominio",
    fam_org_groups_create: "Crea",
    fam_org_groups_info_title: "Gruppi dell'organizzazione",
    fam_org_groups_info_desc:
      "Un gruppo riunisce più membri sotto un unico indirizzo condiviso. La posta inviata all'indirizzo del gruppo viene consegnata a ogni membro che ne fa parte, ed è utile per caselle condivise come family@ o parents@. Il prefisso email è facoltativo.",
    fam_org_groups_prefix_hint:
      "Digita un prefisso per assegnare un indirizzo email di gruppo",
    fam_org_groups_address_preview: "Indirizzo gruppo: ",
    fam_org_groups_address_in_use:
      "Quell'indirizzo è già in uso da un alias o un altro gruppo",
    fam_org_groups_empty_title: "Ancora nessun gruppo",
    fam_org_groups_empty_desc:
      "Crea un gruppo per indirizzare le email a più membri della famiglia contemporaneamente.",
    fam_org_groups_has_email_title: "Ha un indirizzo email",
    fam_org_member_groups_empty_title: "Nessun gruppo ancora",
    fam_org_member_groups_empty_desc:
      "Non sei ancora stato aggiunto a nessun gruppo.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Elimina gruppo",
    fam_org_groups_no_members: "Nessun membro.",
    fam_org_groups_add_someone: "Aggiungi qualcuno",
    fam_org_groups_remove: "Rimuovi",
    fam_org_groups_remove_from_group: "Rimuovi dal gruppo",
    fam_org_groups_select_member: "Seleziona un membro...",
    fam_org_groups_add: "Aggiungi",
    fam_org_groups_cancel: "Annulla",
    fam_org_groups_add_member: "Aggiungi membro",
    fam_org_groups_delete_title: "Eliminare il gruppo?",
    fam_org_groups_delete_body:
      "Questa azione eliminerà definitivamente il gruppo e rimuoverà tutti i suoi membri. Non può essere annullata.",
    fam_org_groups_delete_confirm: "Elimina gruppo",
    fam_org_groups_created: "Gruppo creato",
    fam_org_groups_deleted: "Gruppo eliminato",
    fam_org_groups_member_added: "Membro aggiunto",
    fam_org_groups_member_removed: "Membro rimosso",
    fam_org_groups_load_failed: "Impossibile caricare i gruppi",
    fam_org_groups_members_load_failed: "Impossibile caricare i membri",
    fam_org_groups_create_failed: "Impossibile creare il gruppo",
    fam_org_groups_delete_failed: "Impossibile eliminare il gruppo",
    fam_org_groups_remove_failed: "Impossibile rimuovere il membro",
    fam_org_groups_add_failed: "Impossibile aggiungere il membro",
    fam_org_groups_search_placeholder: "Cerca membri...",
    fam_org_groups_no_available: "Nessun membro disponibile da aggiungere",
    fam_org_event_member_joined: "Membro entrato",
    fam_org_event_member_removed: "Membro rimosso",
    fam_org_event_member_left: "Membro uscito",
    fam_org_event_admin_transferred: "Amministrazione trasferita",
    fam_org_event_group_created: "Gruppo creato",
    fam_org_event_group_deleted: "Gruppo eliminato",
    fam_org_event_filter_created: "Filtro creato",
    fam_org_event_domain_shared: "Dominio condiviso",
    fam_org_event_retention_updated: "Conservazione aggiornata",
    fam_org_event_security_policy_updated: "Sicurezza aggiornata",
    fam_org_event_invite_sent: "Invito inviato",
    fam_org_event_invite_revoked: "Invito revocato",
    fam_org_event_storage_updated: "Spazio di archiviazione aggiornato",
    fam_org_event_security_notify_sent: "Promemoria 2FA inviato",
    fam_org_activity_someone: "Qualcuno",
    fam_org_activity_member_joined: "{{target}} è entrato nella famiglia",
    fam_org_activity_member_joined_generic: "Un membro è entrato",
    fam_org_activity_member_removed: "{{actor}} ha rimosso {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} ha rimosso un membro",
    fam_org_activity_member_left: "{{target}} ha lasciato la famiglia",
    fam_org_activity_member_left_generic: "Un membro è uscito",
    fam_org_activity_admin_transferred:
      "{{actor}} ha trasferito l'amministrazione a {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} ha trasferito l'amministrazione",
    fam_org_activity_group_created: "{{actor}} ha creato un gruppo",
    fam_org_activity_group_deleted: "{{actor}} ha eliminato un gruppo",
    fam_org_activity_filter_created: "{{actor}} ha creato un filtro",
    fam_org_activity_domain_shared:
      "{{actor}} ha condiviso un dominio con {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} ha condiviso un dominio",
    fam_org_activity_retention_updated:
      "{{actor}} ha aggiornato la politica di conservazione",
    fam_org_activity_security_policy_updated:
      "{{actor}} ha aggiornato la politica di sicurezza",
    fam_org_activity_security_notify_sent:
      "{{actor}} ha inviato un promemoria 2FA ai membri",
    fam_org_activity_invite_sent: "{{actor}} ha invitato {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} ha inviato un invito",
    fam_org_activity_invite_revoked:
      "{{actor}} ha revocato l'invito per {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} ha revocato un invito",
    fam_org_activity_storage_updated:
      "{{actor}} ha aggiornato lo spazio di archiviazione per {{target}}",
    fam_org_activity_storage_updated_generic:
      "{{actor}} ha aggiornato lo spazio di archiviazione",
    fam_org_activity_events: "{{count}} eventi",
    fam_org_activity_events_plural: "{{count}} eventi",
    fam_org_activity_search_placeholder: "Cerca attività...",
    fam_org_activity_all_events: "Tutti gli eventi",
    fam_org_activity_empty_title: "Ancora nessuna attività",
    fam_org_activity_empty_desc:
      "Gli ingressi dei membri, le modifiche alla sicurezza e le azioni amministrative appariranno qui.",
    fam_org_activity_cat_member_joins: "Ingressi dei membri",
    fam_org_activity_cat_security_changes: "Modifiche alla sicurezza",
    fam_org_activity_cat_filter_updates: "Aggiornamenti dei filtri",
    fam_org_activity_cat_domain_sharing: "Condivisione dei domini",
    fam_org_activity_cat_storage_changes:
      "Modifiche allo spazio di archiviazione",
    fam_org_activity_cat_invite_activity: "Attività degli inviti",
    fam_org_activity_load_more: "Carica altro",
    fam_org_activity_load_failed: "Impossibile caricare l'attività",
    fam_org_filter_field_from: "Mittente",
    fam_org_filter_field_to: "Destinatario",
    fam_org_filter_field_domain: "Dominio",
    fam_org_filter_field_subject: "Oggetto",
    fam_org_filter_field_ip: "IP del mittente",
    fam_org_filter_action_trash: "Sposta nel cestino",
    fam_org_filter_action_block: "Blocca",
    fam_org_filter_action_archive: "Archivia",
    fam_org_filter_action_tag: "Etichetta",
    fam_org_filter_action_redirect: "Reindirizza",
    fam_org_filter_disable: "Disabilita filtro",
    fam_org_filter_enable: "Abilita filtro",
    fam_org_filter_delete: "Elimina filtro",
    fam_org_filters_heading: "Filtri a livello di organizzazione",
    fam_org_filters_info_title: "Filtri a livello di organizzazione",
    fam_org_filters_info_desc:
      "Regole per le email in arrivo della tua famiglia. Aster Mail salva queste regole, ma non le applica ai messaggi.",
    fam_org_filters_new: "Nuovo filtro",
    fam_org_filters_subtitle:
      "Aster Mail salva questi filtri, ma non li applica ai messaggi.",
    fam_org_filters_modal_title: "Nuovo filtro a livello di organizzazione",
    fam_org_filters_modal_desc:
      "Aster Mail salva questo filtro, ma non lo applica ai messaggi.",
    fam_org_filters_name_label: "Nome del filtro",
    fam_org_filters_name_placeholder: "es. Blocca dominio spam",
    fam_org_filters_condition_label: "Condizione",
    fam_org_filters_condition_info_title: "Condizione",
    fam_org_filters_condition_info_desc:
      "Scegli quale parte di un'email in arrivo confrontare (mittente, destinatario, oggetto, dominio o IP del mittente) e il valore da cercare. Aster Mail salva questo filtro, ma non lo applica ai messaggi.",
    fam_org_filters_field_from_option: "Mittente (da)",
    fam_org_filters_field_to_option: "Destinatario (a)",
    fam_org_filters_field_domain_option: "Dominio",
    fam_org_filters_field_subject_option: "Oggetto",
    fam_org_filters_field_ip_option: "IP del mittente",
    fam_org_filters_value_placeholder: "valore, dominio, parola chiave...",
    fam_org_filters_action_label: "Azione",
    fam_org_filters_action_info_title: "Azione",
    fam_org_filters_action_info_desc:
      "Cosa fare con la posta che corrisponde alla condizione: spostarla nel cestino, bloccare il mittente, archiviarla, etichettarla o reindirizzarla a un altro indirizzo. Aster Mail salva questo filtro, ma non lo applica ai messaggi.",
    fam_org_filters_action_trash_option: "Sposta nel cestino",
    fam_org_filters_action_block_option: "Blocca mittente",
    fam_org_filters_action_archive_option: "Archivia",
    fam_org_filters_action_tag_option: "Etichetta",
    fam_org_filters_action_redirect_option: "Reindirizza",
    fam_org_filters_cancel: "Annulla",
    fam_org_filters_create: "Crea filtro",
    fam_org_filters_empty_title: "Nessun filtro a livello di organizzazione",
    fam_org_filters_empty_desc:
      "I filtri che salvi per il tuo piano famiglia vengono visualizzati qui.",
    fam_org_filters_created: "Filtro creato",
    fam_org_filters_deleted: "Filtro eliminato",
    fam_org_filters_load_failed: "Impossibile caricare i filtri",
    fam_org_filters_create_failed: "Impossibile creare il filtro",
    fam_org_filters_update_failed: "Impossibile aggiornare il filtro",
    fam_org_filters_delete_failed: "Impossibile eliminare il filtro",
    fam_org_domains_subtitle:
      "Condividi domini personalizzati in modo che i membri della famiglia possano creare alias su di essi.",
    fam_org_domains_loading: "Caricamento...",
    fam_org_domains_empty_title:
      "Nessun dominio personalizzato in questa famiglia",
    fam_org_domains_empty_desc:
      "I domini personalizzati consentono ai membri della famiglia di inviare email dai propri indirizzi @yourdomain.com.",
    fam_org_domains_add_domain: "Aggiungi un dominio",
    fam_org_domains_verified: "Verificato",
    fam_org_domains_unverified: "Non verificato",
    fam_org_domains_owned_by: "Di proprietà di {{name}}",
    fam_org_domains_share: "Condividi",
    fam_org_domains_share_enabled_title: "Condividi con i membri",
    fam_org_domains_share_disabled_title:
      "Verifica prima il DKIM per abilitare la condivisione",
    fam_org_domains_add_member_placeholder: "Aggiungi un membro...",
    fam_org_domains_add_btn: "Aggiungi",
    fam_org_domains_done: "Fatto",
    fam_org_domains_shared_with: "Attualmente condiviso con",
    fam_org_domains_revoke: "Revoca",
    fam_org_domains_shared: "Dominio condiviso",
    fam_org_domains_revoked: "Condivisione del dominio revocata",
    fam_org_domains_share_failed: "Impossibile condividere il dominio",
    fam_org_domains_revoke_failed:
      "Impossibile revocare la condivisione del dominio",
    fam_org_domains_load_failed: "Impossibile caricare i domini",
    fam_org_2fa_banner:
      "{{count}} membri non hanno attivato l'autenticazione a due fattori",
    fam_org_2fa_banner_plural: "{{count}} membri non hanno abilitato la 2FA",
    fam_org_2fa_send_reminder: "Invia promemoria",
    fam_org_2fa_sending: "Invio in corso...",
    fam_org_2fa_reminder_sent: "Promemoria inviato",
    fam_org_2fa_reminder_sent_toast: "Promemoria inviato a {{count}} membri",
    fam_org_2fa_reminder_sent_toast_one:
      "Promemoria inviato a {{count}} membro",
    fam_org_2fa_reminder_rate_limited:
      "Un promemoria è già stato inviato di recente. Potrai inviarne un altro tra 24 ore.",
    fam_org_2fa_reminder_failed: "Impossibile inviare il promemoria",
    fam_org_2fa_dismiss: "Ignora",
    fam_org_2fa_summary:
      "{{withCount}} membri su {{total}} hanno la 2FA abilitata",
    fam_org_sec_require_2fa: "Richiedi l'autenticazione a due fattori",
    fam_org_sec_require_2fa_desc:
      "Tutti i membri devono abilitare la 2FA per accedere ai propri account",
    fam_org_sec_require_2fa_info_title:
      "Richiedi l'autenticazione a due fattori",
    fam_org_sec_require_2fa_info_desc:
      "Ai membri verrà chiesto di configurare l'autenticazione a due fattori e non potranno accedere alla propria casella di posta finché non lo faranno. Fortemente consigliata per ogni piano famiglia.",
    fam_org_sec_active: "Attivo",
    fam_org_sec_grace: "Periodo di tolleranza per i nuovi membri",
    fam_org_sec_grace_desc:
      "Giorni prima che la 2FA venga applicata dopo l'ingresso",
    fam_org_sec_grace_info_title: "Periodo di tolleranza per i nuovi membri",
    fam_org_sec_grace_info_desc:
      "Per quanti giorni un membro appena entrato può usare il proprio account prima che la 2FA diventi obbligatoria. Imposta 0 per richiederla subito all'ingresso.",
    fam_org_sec_days: "giorni",
    fam_org_sec_max_sessions: "Numero massimo di sessioni attive per membro",
    fam_org_sec_max_sessions_desc:
      "Limita gli accessi simultanei da più dispositivi. Lascia vuoto per nessun limite.",
    fam_org_sec_max_sessions_info_title:
      "Numero massimo di sessioni attive per membro",
    fam_org_sec_max_sessions_info_desc:
      "Il numero massimo di dispositivi o browser su cui un membro può essere connesso contemporaneamente. Quando il limite viene superato, la sessione più vecchia viene disconnessa.",
    fam_org_sec_no_limit: "Nessun limite",
    fam_org_sec_sessions: "sessioni",
    fam_org_sec_auto_signout: "Disconnessione automatica dopo",
    fam_org_sec_auto_signout_desc:
      "Disconnetti i membri dopo N ore di inattività.",
    fam_org_sec_auto_signout_info_title: "Disconnessione automatica dopo",
    fam_org_sec_auto_signout_info_desc:
      "Disconnette automaticamente i membri dopo questo numero di ore senza attività, richiedendo loro di accedere di nuovo. Lascia vuoto per non disconnettere mai.",
    fam_org_sec_never: "Mai",
    fam_org_sec_hours: "ore",
    fam_org_sec_saving: "Salvataggio...",
    fam_org_sec_loading: "Caricamento...",
    fam_org_sec_compliance: "Conformità dei membri",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Nessuna 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} sessioni attive",
    fam_org_sec_session_count_plural: "{{count}} sessioni attive",
    fam_org_sec_no_sessions: "Nessuna sessione attiva",
    fam_org_sec_last_seen: "visto l'ultima volta {{time}}",
    fam_org_sec_never_signed_in: "Mai effettuato l'accesso",
    fam_org_sec_load_failed:
      "Impossibile caricare le impostazioni di sicurezza",
    fam_org_sec_save_failed: "Impossibile salvare le modifiche",
    fam_org_ret_intro:
      'Imposta per quanti giorni le email restano nel Cestino e nello Spam prima di essere eliminate definitivamente. Se lasci vuoto un campo, il piano famiglia non imposta alcun limite. I limiti si applicano solo quando "Applica a tutti i membri" è attivo.',
    fam_org_ret_loading: "Caricamento...",
    fam_org_ret_trash: "Cestino",
    fam_org_ret_trash_hint: "Elimina automaticamente la posta cestinata",
    fam_org_ret_trash_info:
      "I messaggi vengono rimossi definitivamente dopo questo numero di giorni dallo spostamento nel cestino.",
    fam_org_ret_spam: "Spam",
    fam_org_ret_spam_hint:
      "Elimina automaticamente lo spam (predefinito 30 giorni)",
    fam_org_ret_spam_info:
      "I messaggi nello spam vengono eliminati dopo questo numero di giorni. La maggior parte dei provider usa 30 come valore predefinito.",
    fam_org_ret_sent: "Inviati",
    fam_org_ret_sent_hint: "Salvato, ma non fatto rispettare",
    fam_org_ret_sent_info:
      "Aster Mail salva questo limite, ma non elimina per questo le email inviate.",
    fam_org_ret_all_mail: "Tutta la posta",
    fam_org_ret_all_mail_hint: "Salvato, ma non fatto rispettare",
    fam_org_ret_all_mail_info:
      "Aster Mail salva questo limite, ma non elimina per questo alcuna email.",
    fam_org_ret_off: "Disattivato",
    fam_org_ret_days: "giorni",
    fam_org_ret_enforce: "Applica a tutti i membri",
    fam_org_ret_enforce_info_title: "Applica a tutti i membri",
    fam_org_ret_enforce_info_desc:
      "Quando questa impostazione è attiva, i limiti di Cestino e Spam si applicano al tuo account e Aster Mail chiede ai membri di accettarli. I limiti iniziano 7 giorni dopo che un membro li accetta. Quando è disattivata, Aster Mail salva i limiti, ma non li applica ad alcun account.",
    fam_org_ret_enforce_on_desc:
      "Attivo. I limiti di Cestino e Spam si applicano al tuo account e ai membri che li accettano.",
    fam_org_ret_enforce_off_desc:
      "Non attivo. Aster Mail salva questi limiti, ma non li applica ad alcun account.",
    fam_org_ret_saving: "Salvataggio...",
    fam_org_ret_confirm_title: "Applicare la conservazione a tutti i membri?",
    fam_org_ret_confirm_body:
      "Le email nel Cestino e nello Spam che superano questi limiti vengono eliminate definitivamente dal tuo account. Quando qualcuno si unisce al tuo piano famiglia, Aster Mail gli chiede di accettare i limiti, che iniziano nel suo account 7 giorni dopo. Non puoi recuperare le email eliminate.",
    fam_org_ret_confirm_cancel: "Annulla",
    fam_org_ret_confirm_action: "Applica a tutti i membri",
    fam_org_ret_load_failed:
      "Impossibile caricare le impostazioni di conservazione",
    fam_org_ret_save_failed: "Impossibile salvare le modifiche",
    controlled_by_family_admin: "Gestito da un amministratore della famiglia",
    fam_consent_title: "Consenso dei membri richiesto",
    fam_consent_body:
      "Questa modifica riguarda l'intero piano famiglia. Verrà inviata una richiesta di consenso a {{count}} membro/i. La modifica avrà effetto solo quando tutti i membri avranno accettato.",
    fam_consent_cancel: "Annulla",
    fam_consent_send: "Invia richiesta di consenso",
    fam_consent_sent_toast: "Richiesta di consenso inviata a tutti i membri",
    fam_consent_send_failed: "Impossibile inviare la richiesta di consenso",
    fam_consent_banner:
      "Modifiche dell'amministratore della famiglia in attesa della tua approvazione: {{count}}",
    fam_consent_member_title: "Richieste di consenso dell'amministratore",
    fam_consent_member_from: "Richiesto da {{name}}",
    fam_consent_member_accept: "Accetta",
    fam_consent_member_decline: "Rifiuta",
    fam_consent_member_accepted_toast: "Modifica accettata",
    fam_consent_member_declined_toast: "Modifica rifiutata",
    family_rule_join:
      "Questo piano famiglia elimina definitivamente la vecchia posta dal Cestino e dallo Spam. Se ti unisci, accetti questi limiti per il tuo account.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "Nessun limite impostato dal piano famiglia",
    family_rule_changed:
      "La regola di eliminazione della famiglia è cambiata. Controlla i nuovi limiti prima di continuare.",
    family_rule_claim_title:
      "Controlla la regola di eliminazione della famiglia",
    family_rule_claim_body:
      "Questo piano famiglia elimina definitivamente la vecchia posta dal Cestino e dallo Spam. Se continui, accetti questi limiti per il tuo nuovo account.",
    family_rule_claim_accept: "Accetta e continua",
    fam_rule_question_title: "Regola di eliminazione del tuo piano famiglia",
    fam_rule_question_body:
      "L'amministratore della tua famiglia ha impostato dei limiti per le email nel Cestino e nello Spam. Se accetti, le email che superano questi limiti vengono eliminate definitivamente dal tuo account a partire da 7 giorni dopo l'accettazione. Sono comprese le email che hai già.",
    fam_rule_question_earlier:
      "I limiti che hai accettato in precedenza si applicano fino a 7 giorni dopo che accetti quelli nuovi.",
    fam_rule_question_decline:
      "Se rifiuti, si applicano solo i tuoi limiti. Possono essere più brevi di quelli della famiglia e, in tal caso, la posta viene eliminata prima.",
    fam_rule_accepted_toast: "Regola di eliminazione accettata",
    fam_rule_declined_toast:
      "Regola di eliminazione rifiutata. Si applicano i tuoi limiti.",
    fam_rule_wait_title: "La regola di eliminazione inizia il {{date}}",
    fam_rule_wait_body:
      "Hai accettato questi limiti. A partire dal {{date}}, le email meno recenti nel Cestino e nello Spam vengono eliminate definitivamente dal tuo account in base a questa regola.",
    fam_rule_wait_note:
      "Se annulli, questa regola non inizia e restano validi i limiti che si applicano oggi al tuo account. Possono essere più brevi dei limiti della famiglia e, in tal caso, le email vengono eliminate prima.",
    fam_rule_decline_waiting:
      "Se rifiuti, la regola che hai accettato in precedenza non inizia e restano validi i limiti che si applicano oggi al tuo account. Possono essere più brevi dei limiti della famiglia e, in tal caso, le email vengono eliminate prima.",
    fam_rule_wait_cancel: "Annulla regola",
    fam_rule_canceled_toast: "Regola di eliminazione annullata",
    fam_rule_decline_keeps:
      "Se rifiuti, restano validi i limiti che hai accettato in precedenza.",
    fam_rule_decline_legacy:
      "Il tuo account segue già i limiti del piano famiglia. Se rifiuti, si applicano invece i tuoi limiti. Possono essere più brevi di quelli della famiglia e in tal caso le email vengono eliminate prima.",
    fam_rule_declined_earlier_toast:
      "Regola di eliminazione rifiutata. Restano validi i limiti che hai accettato in precedenza.",
    fam_consent_retention_warning:
      "Se questa modifica viene applicata, le email nel Cestino e nello Spam che superano i nuovi limiti vengono eliminate definitivamente dal tuo account, comprese quelle che hai già. L'eliminazione inizia 7 giorni dopo l'applicazione della modifica.",
    fam_consent_retention_binds:
      "Se questa modifica viene applicata, i limiti della famiglia per Cestino e Spam si applicano a te, anche se in precedenza li hai rifiutati. Le email che superano quei limiti vengono quindi eliminate definitivamente dal tuo account.",
    fam_consent_not_enforced:
      "{{name}}: questa impostazione viene salvata, ma Aster Mail non la fa rispettare.",
    fam_consent_filter_not_enforced:
      "Questo filtro viene salvato, ma Aster Mail non lo applica alle email in arrivo.",
    fam_consent_unknown_title: "Modifica richiesta al tuo piano famiglia",
    fam_consent_unreadable:
      "Aster Mail non può mostrare i dettagli di questa modifica, quindi non puoi accettarla. Puoi rifiutarla.",
    fam_consent_filter_type: "Tipo",
    fam_consent_filter_allow: "Consenti",
    fam_consent_filter_scope: "Si applica a",
    fam_consent_filter_scope_all: "Tutta la famiglia",
    fam_consent_filter_scope_members: "Solo membri",
    fam_consent_answer_failed: "Impossibile salvare la tua risposta. Riprova.",
    fam_consent_change: "{{name}}: da {{old}} a {{new}}",
    fam_consent_note: "Nota dell'amministratore: {{note}}",
    fam_consent_withdrawn:
      "Questa richiesta è stata ritirata. Non devi rispondere.",
    fam_consent_changed:
      "Questa richiesta è cambiata. Controllala e rispondi di nuovo.",
    fam_consent_gone: "Questa richiesta è già stata gestita o è scaduta.",
    fam_consent_imap: "Accesso IMAP e SMTP",
    fam_consent_forwarding: "Blocca l'inoltro a indirizzi esterni",
    fam_ret_member_answers:
      "Risposte dei membri: {{accepted}} accettate, {{waiting}} in attesa, {{declined}} rifiutate",
    fam_ret_save_withdraws:
      "Se salvi una modifica qui, viene ritirata ogni richiesta di consenso aperta per questi limiti.",
    fam_org_event_consent_request_cancelled: "Richiesta di consenso ritirata",
    fam_org_activity_consent_request_cancelled:
      "Una richiesta di consenso è stata ritirata dopo un'azione di {{actor}}",
    fam_ret_unsaved_consent:
      "Le modifiche richiedono il consenso dei membri prima del salvataggio",
    fam_ret_request_consent: "Richiedi consenso",
    fam_consent_retention_desc:
      "Aggiorna la politica di conservazione dei dati che interessa tutti gli account dei membri",
    fam_consent_filter_create_desc:
      "Aggiungi una regola di filtro per tutti i membri dell'organizzazione",
    fam_consent_filter_enable_desc:
      "Attiva una regola di filtro per tutti i membri dell'organizzazione",
    fam_consent_security_desc:
      "Aggiorna la politica di sicurezza che interessa tutti gli account dei membri",
    fam_org_member_storage_updated: "Spazio di archiviazione aggiornato",
    fam_org_member_save: "Salva",
    fam_org_member_cancel: "Annulla",
    fam_org_member_no_2fa: "Nessuna 2FA",
    fam_org_member_last_seen: "Visto l'ultima volta {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB rimanenti nel pool",
    fam_org_time_never_seen: "Mai visto",
    fam_org_time_just_now: "proprio ora",
    fam_org_time_minutes: "{{count}} minuti fa",
    fam_org_time_hour: "{{count}} ora fa",
    fam_org_time_hours: "{{count}} ore fa",
    fam_org_time_yesterday: "Ieri",
    fam_org_time_days: "{{count}} giorni fa",
    fam_org_time_month: "{{count}} mese fa",
    fam_org_time_months: "{{count}} mesi fa",
    fam_org_time_year: "{{count}} anno fa",
    fam_org_time_years: "{{count}} anni fa",
    fam_org_time_today: "oggi",
    fam_org_time_one_day_ago: "1 giorno fa",
    fam_org_grace_banner:
      "Il tuo piano famiglia scade il {{date}}. Rinnovalo per mantenere l'accesso.",
    fam_org_grace_banner_expired:
      "Il tuo piano famiglia è scaduto il {{date}}. Rinnovalo per ripristinare l'accesso.",
    fam_org_grace_banner_soon:
      "Il tuo piano famiglia scade a breve. Rinnovalo per mantenere l'accesso.",
    fam_org_cancelled_banner:
      "Il tuo piano famiglia è stato annullato. I membri perderanno l'accesso.",
    fam_org_manage_billing: "Gestisci fatturazione",
    fam_org_heading: "Famiglia",
    fam_org_status_active: "Attivo",
    fam_org_status_expiring: "In scadenza",
    fam_org_status_expired: "Scaduto",
    fam_org_status_cancelled: "Annullato",
    fam_org_members_count:
      "{{used}} di {{max}} posti usati · {{count}} posti disponibili",
    fam_org_members_count_plural:
      "{{used}} di {{max}} posti occupati · {{seats}} posti disponibili",
    fam_seats_breakdown:
      "{{members}} membri, {{invites}} inviti, {{reserved}} indirizzi riservati",
    fam_org_setting_up: "Configurazione del tuo piano famiglia in corso...",
    fam_org_refresh: "Aggiorna",
    fam_org_checklist_title: "Inizia con il tuo piano famiglia",
    fam_org_checklist_subscribe: "Abbonati a un piano famiglia",
    fam_org_checklist_invite: "Invita il tuo primo membro",
    fam_org_checklist_security: "Rivedi le impostazioni di sicurezza",
    fam_org_back_to_family: "Famiglia",
    fam_org_section_people: "Persone",
    fam_org_section_controls: "Controlli",
    fam_org_meter_seats: "Posti",
    fam_org_meter_assigned: "Spazio assegnato",
    fam_org_unassigned_value: "{{size}} non assegnati",
    fam_org_you_manage: "Gestisci questo piano",
    fam_org_you_are_member: "Sei membro di questo piano",
    fam_org_leave_desc: "Rimuovi il tuo account da questo piano famiglia",
    fam_org_invite_title: "Invita qualcuno",
    fam_org_row_members_desc: "Invita persone e gestisci il loro spazio",
    fam_org_row_kids_desc: "Crea indirizzi per i bambini",
    fam_org_row_shared_desc: "Caselle che più membri possono usare",
    fam_org_row_groups_desc: "Indirizzi che recapitano a più membri",
    fam_org_row_filters_desc: "Regole applicate alla posta di ogni membro",
    fam_org_row_domains_desc: "Domini personalizzati condivisi con i membri",
    fam_org_row_security_desc:
      "Requisiti di autenticazione a due fattori e di accesso",
    fam_org_row_retention_desc:
      "Per quanto tempo viene conservata la posta della famiglia",
    fam_org_row_activity_desc: "Modifiche recenti al piano famiglia",
    fam_org_n_members: "{{count}} membri",
    fam_org_n_members_one: "{{count}} membro",
    fam_org_n_members_other: "{{count}} membri",
    fam_org_n_invites: "{{count}} inviti",
    fam_org_n_invites_one: "{{count}} invito",
    fam_org_n_invites_other: "{{count}} inviti",
    fam_org_n_reserved: "{{count}} indirizzi riservati",
    fam_org_n_reserved_one: "{{count}} indirizzo riservato",
    fam_org_n_reserved_other: "{{count}} indirizzi riservati",
    fam_org_assigned_of_total: "{{used}} di {{total}} assegnati",
    fam_org_stat_members: "Membri",
    fam_org_stat_storage_used: "Spazio utilizzato",
    fam_org_stat_unassigned: "Non assegnato",
    fam_org_stat_seats_available: "{{count}} posti disponibili",
    fam_org_stat_seats_available_plural: "{{count}} posti disponibili",
    fam_org_stat_pending: "{{count}} in sospeso",
    fam_org_stat_of_total: "su {{total}} totali",
    fam_org_preview_more: "+{{count}} altri",
    fam_org_preview_owner: "Proprietario",
    fam_org_preview_manage: "Gestisci",
    fam_org_summary_security: "Sicurezza",
    fam_org_summary_checking: "Verifica conformità in corso...",
    fam_org_summary_all_2fa: "Tutti i membri hanno la 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} hanno la 2FA",
    fam_org_seats_full_notice:
      "Tutti i 2 posti sono utilizzati. Passa al piano Famiglia per un massimo di 6 membri.",
    fam_org_upgrade: "Aggiorna piano",
    fam_org_manage_billing_plan: "Gestisci fatturazione e modifiche al piano",
    fam_org_no_members_title: "Ancora nessun membro",
    fam_org_no_members_desc:
      "Invita qualcuno a condividere questo piano famiglia",
    fam_org_members_info_title: "Membri",
    fam_org_members_info_desc:
      "Tutti i membri del tuo piano famiglia. Ogni membro ha il proprio account separato e crittografato. Come proprietario puoi invitare persone, impostare l'allocazione di spazio di ciascun membro, trasferire la proprietà o rimuovere membri.",
    fam_org_add_member: "Aggiungi membro",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Revoca prima il link esistente",
    fam_org_storage_used_label: "{{size}} utilizzati",
    fam_org_storage_remaining_label: "{{size}} rimanenti",
    fam_org_invite_cancel: "Annulla",
    fam_org_invite_allocated: "{{count}} GB allocati",
    fam_org_invite_sent_ago: "inviato {{time}}",
    fam_org_wizard_welcome: "Benvenuto nel tuo piano famiglia",
    fam_org_wizard_setup_desc: "Configurazione guidata del piano famiglia",
    fam_org_wizard_storage_summary:
      "{{storage}} di spazio condiviso - fino a {{count}} membri",
    fam_org_wizard_feat_members: "Membri",
    fam_org_wizard_feat_members_desc:
      "Invita fino a {{count}} persone, imposta lo spazio per membro",
    fam_org_wizard_feat_security: "Sicurezza",
    fam_org_wizard_feat_security_desc:
      "Richiedi la 2FA, limita le sessioni, blocca l'inoltro",
    fam_org_wizard_feat_groups: "Gruppi",
    fam_org_wizard_feat_groups_desc:
      "Instrada le email a più membri contemporaneamente",
    fam_org_wizard_feat_filters: "Filtri",
    fam_org_wizard_feat_filters_desc:
      "Regole di blocco, archiviazione ed etichettatura per tutta l'organizzazione",
    fam_org_wizard_feat_domains: "Domini",
    fam_org_wizard_feat_domains_desc:
      "Condividi domini personalizzati tra i membri",
    fam_org_wizard_feat_retention: "Conservazione",
    fam_org_wizard_feat_retention_desc:
      "Elimina automaticamente cestino, spam e posta vecchia",
    fam_org_wizard_not_now: "Non ora",
    fam_org_wizard_get_started: "Inizia",
    fam_org_wizard_invite_title: "Invita il tuo primo membro",
    fam_org_wizard_invite_desc: "Riceveranno un'email con un link per unirsi.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Spazio per questo membro",
    fam_org_wizard_pool_remaining: "{{count}} GB rimanenti nel pool",
    fam_org_wizard_back: "Indietro",
    fam_org_wizard_skip: "Salta per ora",
    fam_org_wizard_send_invite: "Invia invito",
    fam_org_wizard_done_title_sent: "Invito inviato. Esplora il tuo piano.",
    fam_org_wizard_done_title: "Esplora il tuo piano famiglia",
    fam_org_wizard_done_desc_sent:
      "Invito inviato a {{email}}. Hanno 7 giorni per accettare.",
    fam_org_wizard_done_desc:
      "Ecco tutto ciò che puoi configurare dalle schede qui sopra.",
    fam_org_wizard_invite_sent_to: "Invito inviato a {{email}}",
    fam_org_wizard_grid_security: "Sicurezza",
    fam_org_wizard_grid_security_desc:
      "Richiedi la 2FA e imposta limiti di sessione per tutti i membri",
    fam_org_wizard_grid_groups: "Gruppi",
    fam_org_wizard_grid_groups_desc:
      "Crea caselle condivise che instradano a più membri",
    fam_org_wizard_grid_filters: "Filtri",
    fam_org_wizard_grid_filters_desc:
      "Blocca mittenti e applica regole a tutte le caselle dei membri",
    fam_org_wizard_grid_domains: "Domini",
    fam_org_wizard_grid_domains_desc:
      "Condividi un dominio personalizzato così i membri possono inviare da esso",
    fam_org_wizard_grid_retention: "Conservazione",
    fam_org_wizard_grid_retention_desc:
      "Imposta pianificazioni di eliminazione automatica per cestino, spam e posta inviata",
    fam_org_wizard_grid_activity: "Registro attività",
    fam_org_wizard_grid_activity_desc:
      "Visualizza ogni azione admin: inviti, rimozioni, modifiche alle policy",
    fam_org_wizard_done: "Fatto",
    fam_org_plan_upgraded: "Piano aggiornato",
    fam_org_invalid_email: "Inserisci un indirizzo email valido",
    fam_org_invalid_storage:
      "Inserisci uno spazio di archiviazione di almeno 1 GB",
    fam_org_invite_revoked_toast: "Invito revocato",
    fam_org_member_removed_toast: "Membro rimosso",
    fam_org_admin_transferred_toast: "Amministratore trasferito",
    title: "Impostazioni",
    general: "Generale",
    account: "Account",
    appearance: "Aspetto",
    security: "Sicurezza",
    security_description: "Preferenze di privacy e sicurezza",
    notifications: "Notifiche",
    notifications_denied_help:
      "Le notifiche sono bloccate dal tuo browser. Abilitale nelle impostazioni del sito del tuo browser per attivarle.",
    preferences: "Preferenze",
    compose: "Composizione",
    templates: "Modelli",
    feedback: "Feedback",
    feedback_description: "Facci sapere come possiamo migliorare",
    language: "Lingua",
    language_description: "Scegli la tua lingua preferita",
    theme: "Tema",
    theme_description: "Seleziona la combinazione di colori preferita",
    theme_light: "Chiaro",
    theme_dark: "Scuro",
    theme_system: "Sistema",
    color_theme: "Tema colore",
    color_theme_description:
      "Scegli una tavolozza di colori predefinita per l'app",
    color_theme_default: "Predefinito",
    color_theme_purple: "Viola",
    color_theme_green: "Verde",
    color_theme_rose: "Rosa",
    color_theme_orange: "Arancione",
    color_theme_teal: "Verde acqua",
    color_theme_indigo: "Indaco",
    color_theme_amber: "Ambra",
    color_theme_cyan: "Ciano",
    color_theme_slate: "Ardesia",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Lime",
    color_theme_fuchsia: "Fucsia",
    custom_theme_title: "Tema personalizzato",
    custom_theme_description:
      "Crea la tua tavolozza di colori, salvata sul tuo dispositivo",
    custom_theme_colors_title: "Colori del tema",
    custom_theme_color_label: "Colore base",
    language_format_title: "Lingua e formato",
    custom_theme_active: "Attualmente applicato",
    custom_theme_inactive:
      "Scegli un colore per applicare il tuo tema personalizzato",
    custom_theme_role_accent: "Accento",
    custom_theme_role_accent_hover: "Accento (hover)",
    custom_theme_role_background: "Sfondo",
    custom_theme_role_background_secondary: "Sfondo (secondario)",
    custom_theme_role_sidebar: "Barra laterale",
    custom_theme_role_text: "Testo",
    custom_theme_role_text_secondary: "Testo (secondario)",
    custom_theme_role_border: "Bordo",
    custom_theme_reset_role: "Ripristina automatico",
    custom_theme_reset_all: "Ripristina tutto in automatico",
    font_choice_title: "Carattere",
    font_choice_description: "Scegli il carattere utilizzato in tutta l'app",
    font_option_default: "Predefinito di Aster",
    font_option_system: "Carattere di sistema",
    writing_font_title: "Carattere di scrittura",
    writing_font_description:
      "Carattere che vedi mentre scrivi un'email. Non cambia ciò che vedono i destinatari.",
    email_font_choice_title: "Carattere delle email",
    email_font_choice_description: "Carattere usato per leggere le email",
    email_font_option_match_app: "Come l'app",
    email_address: "Indirizzo email",
    email_address_description: "Il tuo indirizzo email principale",
    display_name: "Nome visualizzato",
    display_name_description: "Nome mostrato ai destinatari",
    signature: "Firma",
    signature_description: "Impostazioni firma email",
    signature_disabled: "Disattivata",
    signature_enabled: "Attivata",
    signature_custom: "Personalizzata",
    custom_signature: "Firma personalizzata",
    time_zone: "Fuso orario",
    time_zone_description:
      "Fuso orario usato per mostrare l'ora delle email su tutti i tuoi dispositivi",
    time_zone_auto: "Automatico (fuso del dispositivo)",
    time_zone_search_placeholder: "Cerca una città o una regione",
    time_zone_no_results: "Nessun fuso orario corrispondente",
    time_zone_show_all: "Mostra tutti i fusi orari",
    date_format: "Formato data",
    date_format_description: "Come vengono visualizzate le date",
    calendar_invitations: "Inviti del calendario",
    calendar_invitations_description:
      "Scegli quando un invito viene aggiunto al tuo calendario",
    calendar_invitations_when_responding: "Quando rispondi",
    calendar_invitations_on_open: "Quando apri l'invito",
    week_starts_on: "Primo giorno della settimana",
    week_starts_on_description:
      "Scegli il giorno con cui inizia la settimana nei selettori di data e in Aster Calendar",
    density: "Densità",
    density_description: "Regola la spaziatura degli elementi",
    density_comfortable: "Comoda",
    density_compact: "Compatta",
    auto_save_drafts: "Salvataggio automatico bozze",
    auto_save_drafts_description:
      "Salva automaticamente le bozze durante la composizione",
    desktop_notifications: "Notifiche desktop",
    desktop_notifications_description: "Ricevi notifiche per le nuove email",
    email_notifications: "Notifiche email",
    email_notifications_description: "Ricevi riepiloghi via email",
    sound: "Suono",
    sound_description: "Riproduci un suono per le nuove email",
    two_factor_auth: "Autenticazione a due fattori",
    two_factor_auth_description: "Aggiungi un ulteriore livello di sicurezza",
    badges_title: "Badge",
    badges_description: "Mostra i badge che hai ottenuto.",
    badges_description_full:
      "I badge ottenuti sul tuo account vengono mostrati sul tuo profilo e opzionalmente nelle email.",
    encryption_keys: "Chiavi di crittografia",
    encryption_keys_description:
      "Le tue chiavi di crittografia sono archiviate in modo sicuro in memoria",
    end_to_end_encryption: "Crittografia end-to-end",
    no_encryption_key: "Nessuna chiave di crittografia",
    encryption_key_load_failed:
      "Impossibile caricare la tua chiave di crittografia. Controlla la connessione e riprova.",
    no_encryption_key_description:
      "La tua chiave di crittografia verrà generata automaticamente",
    always_on: "Sempre attiva",
    your_encryption_key: "La tua chiave OpenPGP",
    key_fingerprint: "Codice di verifica",
    external_key_title: "La tua chiave OpenPGP personale",
    external_key_description:
      "Importa una chiave che usi già in altre app. Aster Mail la usa per leggere le email cifrate con quella chiave e, quando la pubblichi, le persone al di fuori di Aster possono trovarla.",
    external_key_none: "Non hai importato nessuna chiave.",
    external_key_import: "Importa chiave",
    external_key_import_title: "Importa la tua chiave OpenPGP",
    external_key_import_description:
      "Scegli il file che contiene la tua chiave privata. Aster Mail cifra la chiave con le chiavi del tuo account prima che lasci questo dispositivo.",
    external_key_file_label: "File della chiave",
    external_key_choose_file: "Scegli file",
    external_key_passphrase_label: "Passphrase della chiave",
    external_key_passphrase_hint:
      "Se la tua chiave ha una passphrase, inseriscila qui. Aster Mail non la memorizza.",
    external_key_check: "Continua",
    external_key_review_title: "Controlla la tua chiave",
    external_key_review_description:
      "Verifica questi dettagli prima di importare la chiave.",
    external_key_algorithm: "Algoritmo",
    external_key_expiry: "Scadenza",
    external_key_never_expires: "Non scade mai",
    external_key_expires_on: "Scade il {{date}}",
    external_key_expires_soon:
      "Questa chiave scade il {{date}}. Per continuare a ricevere email cifrate, estendi la scadenza nell'app in cui hai creato la chiave, poi sostituiscila qui.",
    external_key_expires_soon_short: "Scade a breve",
    external_key_warning_rsa_2048:
      "Questa chiave usa RSA a 2048 bit, sotto le raccomandazioni attuali. Valuta di creare una chiave più robusta.",
    external_key_changes_title:
      "Aster Mail apporta queste modifiche alla chiave:",
    external_key_change_preferences:
      "Aggiorna le preferenze degli algoritmi in modo che i mittenti usino una cifratura robusta.",
    external_key_change_user_id: "Aggiunge {{address}} alla chiave.",
    external_key_change_attributes: "Rimuove le foto allegate alla chiave.",
    external_key_change_certifications: "Rimuove le firme di altre persone.",
    external_key_change_user_ids_removed:
      "Rimuove le identità scadute o revocate.",
    external_key_change_subkeys_removed: "Rimuove le sottochiavi non valide.",
    external_key_replace_warning:
      "Sostituendo la chiave elimini quella attuale. Le email cifrate con la vecchia chiave diventano illeggibili su tutti i dispositivi.",
    external_key_imported: "Chiave importata",
    external_key_your_key: "Chiave importata",
    external_key_published: "Pubblicata",
    external_key_not_published: "Non pubblicata",
    external_key_publish_label: "Pubblica per i mittenti esterni",
    external_key_publish_description:
      "Le persone al di fuori di Aster che cercano {{address}} trovano questa chiave e la usano per cifrare le email che ti inviano.",
    external_key_stop_publishing: "Interrompi pubblicazione",
    external_key_published_toast: "Chiave pubblicata",
    external_key_unpublished_toast: "Chiave non più pubblicata",
    external_key_replace: "Sostituisci chiave",
    external_key_delete: "Elimina chiave",
    external_key_delete_title: "Eliminare la chiave importata?",
    external_key_delete_message:
      "Le email che i mittenti esterni hanno cifrato con questa chiave diventano illeggibili su tutti i dispositivi. Non puoi annullare questa azione.",
    external_key_deleted_toast: "Chiave eliminata",
    external_key_devices_not_ready:
      "Alcuni dei tuoi dispositivi non possono ancora usare questa chiave. Aggiorna Aster Mail su questi dispositivi, poi riprova.",
    external_key_device_row: "{{platform}}, ultima attività il {{date}}",
    external_key_needs_reimport:
      "Aster Mail non riesce ad aprire la chiave importata su questo dispositivo. Per continuare a leggere le email cifrate con essa, importa di nuovo la chiave.",
    external_key_needs_upgrade:
      "Per importare la tua chiave, cambia prima la password. Il cambio aggiorna il tuo account al formato di chiave richiesto da questa funzione.",
    external_key_open_password_settings: "Apri le impostazioni della password",
    external_key_export_public: "Esporta chiave pubblica",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "App desktop",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Altro dispositivo",
    external_key_uid_mismatch:
      "Questa chiave non include {{address}}, quindi non è pubblicata. Per pubblicarla, aggiungi un ID utente con questo indirizzo nell'app in cui hai creato la chiave, poi importala di nuovo.",
    external_key_error_unreadable:
      "Aster Mail non riesce a leggere questo file. Scegli un file che contiene una chiave privata OpenPGP.",
    external_key_error_read_file:
      "Aster Mail non riesce ad aprire questo file. Riprova.",
    external_key_error_not_private:
      "Questo file contiene una chiave pubblica. Scegli il file che contiene la tua chiave privata.",
    external_key_error_unsupported_version:
      "Aster Mail non supporta questa versione della chiave. Usa una chiave di versione 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail supporta chiavi RSA e Curve25519. Questa chiave usa un altro algoritmo.",
    external_key_error_weak_rsa:
      "Questa chiave RSA è più corta di 2048 bit. Usa una chiave più robusta.",
    external_key_error_stub_key:
      "Questa chiave non contiene tutte le sue parti private. Se la conservi su una smart card, esporta invece una copia completa.",
    external_key_error_passphrase_required:
      "Questa chiave ha una passphrase. Inseriscila per continuare.",
    external_key_error_wrong_passphrase: "La passphrase non è corretta.",
    external_key_error_expired:
      "Questa chiave è scaduta. Estendi la scadenza nell'app in cui l'hai creata, poi importala di nuovo.",
    external_key_error_revoked:
      "Questa chiave è revocata, quindi non puoi importarla.",
    external_key_revocation_saved:
      "Revoca salvata. La tua chiave non è più pubblicata.",
    external_key_error_invalid_signature:
      "Questa chiave ha un'autofirma non valida.",
    external_key_error_weak_signature:
      "Questa chiave è firmata con un algoritmo di hash debole. Firmala di nuovo con SHA-256 o superiore.",
    external_key_error_no_encryption_subkey:
      "Questa chiave non ha nessuna sottochiave in grado di cifrare le email.",
    external_key_error_fingerprint_changed:
      "Aster Mail non riesce a preparare questa chiave senza cambiarne l'impronta. Prova un'altra chiave.",
    external_key_error_exists:
      "Hai già una chiave importata. Per usarne un'altra, sostituiscila.",
    external_key_error_generic: "Si è verificato un errore. Riprova.",
    key_publish_step_up_title: "Conferma la password",
    key_publish_step_up_renewal_description:
      "La tua chiave di crittografia è stata rinnovata. Per pubblicare la nuova chiave e ricevere email crittografate, inserisci la password.",
    key_publish_step_up_external_description:
      "Per pubblicare la tua chiave e renderla reperibile, inserisci la password.",
    key_publish_step_up_repair_description:
      "Per aggiornare la chiave di identità del tuo account e completare l'aggiornamento delle chiavi, inserisci la password.",
    protection_change_step_up_description:
      "Per apportare questa modifica, conferma la password.",
    key_publish_step_up_confirm: "Pubblica chiave",
    external_key_error_step_up:
      "Per pubblicare la tua chiave, conferma la password e riprova.",
    external_key_error_file_too_large:
      "Questo file supera 1 MB. Scegli il file che contiene solo la tua chiave.",
    external_key_error_rsa_too_large:
      "Questa chiave RSA supera i 4096 bit. Aster Mail supporta chiavi RSA fino a 4096 bit.",
    external_key_error_invalid_key_material:
      "La parte privata di questa chiave non corrisponde alla parte pubblica, quindi il file potrebbe essere danneggiato. Esporta una nuova copia della chiave e riprova.",
    external_key_error_no_user_id:
      "Questa chiave non ha un ID utente valido. Aggiungine uno nell'app in cui hai creato la chiave, poi importala di nuovo.",
    external_key_error_aster_key:
      "Questa chiave è stata creata da Aster Mail per il tuo account. Importa una chiave che hai creato in un'altra app.",
    external_key_error_bad_challenge:
      "La richiesta di verifica è scaduta. Riprova.",
    external_key_error_bad_signature:
      "Aster Mail non è riuscito a verificare che questa chiave ti appartenga. Controlla di aver scelto il file di chiave corretto, poi riprova.",
    external_key_error_not_available:
      "L'importazione di una chiave personale non è disponibile per il tuo account.",
    external_key_error_account_changed:
      "Hai cambiato account mentre la chiave veniva salvata. Torna all'account che vuoi usare, poi riprova.",
    external_key_error_key_changed:
      "La chiave importata è stata modificata su un altro dispositivo. Chiudi questa finestra e riprova.",
    external_key_error_stop_publishing:
      "Aster Mail non è riuscito a interrompere la pubblicazione della tua chiave. Riprova.",
    external_key_revocation_confirm_title: "Salvare la chiave revocata?",
    external_key_revocation_confirm_message:
      "Questo file revoca la chiave importata. Quando lo salvi, Aster Mail smette di pubblicare la chiave e nessuno può più usarla per cifrare nuove email per te. Puoi comunque leggere le email che hai già ricevuto.",
    external_key_revocation_confirm: "Salva revoca",
    external_key_loading: "Caricamento delle impostazioni della chiave",
    external_key_expired_short: "Scaduta",
    info_fingerprint_title: "Cos'è questo codice?",
    info_fingerprint_description:
      "Un breve codice creato dalla tua chiave di crittografia. Se la persona con cui scrivi confronta questo codice con il proprio e corrisponde, entrambi potete essere certi che i vostri messaggi sono privati e non sono stati alterati.",
    info_active_key_title: "Chiave attiva",
    info_active_key_description:
      "Aster usa questa chiave per crittografare e firmare la tua posta. Le chiavi precedenti restano salvate, così puoi ancora leggere i messaggi meno recenti.",
    copy_fingerprint: "Copia codice di verifica",
    copy_public_key: "Copia chiave pubblica",
    view_public_key: "Visualizza chiave pubblica",
    failed_download_codes:
      "Impossibile scaricare i codici di recupero. Riprova.",
    export_keys: "Esporta chiavi e codici di recupero",
    recovery_codes: "Codici di recupero",
    changes_saved_automatically: "Le modifiche vengono salvate automaticamente",
    reset: "Ripristina",
    behavior: "Comportamento",
    behavior_description: "Personalizza il comportamento dell'app",
    developer: "Sviluppatore",
    developer_description: "Strumenti di sviluppo e informazioni di debug",
    updates: "Aggiornamenti",
    updates_description:
      "Cerca aggiornamenti dell’app e configura l’aggiornamento automatico",
    updates_check_now: "Cerca aggiornamenti",
    updates_checking: "Ricerca aggiornamenti in corso...",
    updates_up_to_date: "Hai la versione più recente",
    updates_check_failed:
      "Impossibile controllare gli aggiornamenti. Riprova tra poco.",
    updates_install_failed:
      "Impossibile installare l'aggiornamento. Riprova oppure scarica l'ultima versione da astermail.org/download.",
    updates_available: "Aggiornamento disponibile: {{version}}",
    updates_current_version: "Versione attuale: {{version}}",
    updates_install_and_restart: "Installa e riavvia",
    updates_installing: "Download dell’aggiornamento... {{percent}}%",
    updates_downloading: "Download dell'aggiornamento in corso...",
    updates_last_checked: "Ultimo controllo: {{when}}",
    updates_never_checked: "Mai controllato",
    updates_auto_label: "Cerca aggiornamenti automaticamente",
    updates_auto_description:
      "Aster Mail cerca nuove versioni e ti avvisa quando una è pronta da installare.",
    updates_release_notes: "Note di rilascio",
    updates_banner_title: "Aster Mail {{version}} è disponibile",
    updates_banner_action: "Installa ora",
    updates_unsupported:
      "Gli aggiornamenti sono gestiti dal tuo sistema operativo o browser",
    updates_dismiss: "Più tardi",
    updates_card_preparing: "Preparazione dell'aggiornamento",
    updates_card_preparing_detail: "Avvio del download",
    updates_card_downloading: "Download di Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} di {{total}}",
    updates_card_installing: "Installazione dell'aggiornamento",
    updates_card_installing_detail: "Aster Mail si riavvierà tra un momento.",
    updates_card_failed: "Impossibile installare l'aggiornamento",
    updates_card_failed_detail: "Controlla la connessione e riprova.",
    updates_card_available_detail:
      "Aster Mail si riavvia per completare l'installazione.",
    updates_time_left_moment: "Quasi fatto",
    updates_time_left_seconds: "Circa {{seconds}} s rimanenti",
    updates_time_left_minutes: "Circa {{minutes}} min rimanenti",
    updates_try_again: "Riprova",
    updates_whats_new: "Novità",
    billing: "Fatturazione",
    billing_description: "Gestisci il tuo abbonamento e i metodi di pagamento",
    undo_send: "Annulla invio",
    undo_send_description:
      "Imposta un ritardo prima dell'invio delle email, così puoi annullarlo",
    blocked: "Bloccati",
    blocked_description: "Gestisci i mittenti bloccati",
    accessibility: "Accessibilità",
    encryption: "Crittografia",
    aliases_and_domains: "Alias e domini",
    ghost_aliases: "Alias Ghost",
    snooze: "Posticipa",
    mail_management: "Gestione posta",
    change_appearance: "Cambia l'aspetto di Aster",
    security_settings: "Impostazioni di sicurezza",
    login_alerts_sessions_title: "Avvisi di accesso e sessioni",
    manage_security_description:
      "Gestisci la sicurezza del tuo account e le preferenze di autenticazione",
    session_timeout: "Timeout sessione",
    session_timeout_disabled: "Il timeout della sessione è disattivato",
    timeout_duration: "Durata del timeout",
    timeout_logout_description:
      "Verrai disconnesso dopo questo periodo di inattività. Dovrai effettuare nuovamente l'accesso.",
    login_alerts: "Avvisi di accesso",
    login_alerts_description:
      "Ricevi notifiche di nuovi accessi al tuo account",
    recent_sign_ins: "Accessi recenti",
    no_sign_in_history: "Nessuna cronologia di accesso",
    external_link_warnings: "Avvisi link esterni",
    unsubscribe_confirm: "Conferma annullamento iscrizione",
    unsubscribe_confirm_enabled:
      "Chiedi conferma prima di aprire la pagina di annullamento dell’iscrizione di un mittente",
    unsubscribe_confirm_disabled:
      "Le pagine di annullamento dell’iscrizione si aprono senza conferma",
    external_link_warning_enabled:
      "Mostra avviso prima di aprire link esterni nelle email",
    external_link_warning_disabled:
      "I link si aprono direttamente senza conferma",
    encryption_banner_title: "Solo tu puoi sbloccare le tue chiavi private",
    encryption_banner_subtitle:
      "Aster archivia la tua posta crittografata, quindi non possiamo leggerla. Anche la posta tra utenti Aster viene crittografata sul tuo dispositivo prima dell'invio.",
    encryption_banner_you: "Tu",
    encryption_banner_recipient: "Destinatario",
    storage_format_title: "Formato di archiviazione",
    storage_format_description:
      "Scegli dove archiviare i tuoi file cifrati e i contenuti statici.",
    storage_format_aster_server: "Server Aster",
    storage_format_decentralized_ipfs: "IPFS privato",
    storage_format_ipfs_confirm_title: "Passa all'archiviazione IPFS",
    storage_format_ipfs_confirm_description:
      "Sei sicuro di voler passare all'IPFS crittografato end-to-end?",
    ipfs_attachment_storage: "Archiviazione allegati IPFS",
    ipfs_enabled_description:
      "Gli allegati sono archiviati nello spazio IPFS privato di Aster",
    ipfs_disabled_description:
      "Archivia gli allegati nello spazio IPFS privato di Aster",
    forward_secrecy: "Segretezza in avanti",
    forward_secrecy_disable_title: "Disattivare la forward secrecy?",
    forward_secrecy_disable_message:
      "I nuovi messaggi non usano più chiavi a rotazione, quindi una chiave divulgata in seguito può aprire una parte maggiore della tua posta. Puoi riattivarla quando vuoi.",
    login_alerts_disable_title: "Disattivare gli avvisi di accesso?",
    login_alerts_disable_message:
      "Non ricevi più un'email quando un nuovo dispositivo accede al tuo account.",
    turn_off_action: "Disattiva",
    forward_secrecy_enabled_description: "Le chiavi ruotano {{frequency}}",
    forward_secrecy_disabled_description:
      "Ruota automaticamente le chiavi di crittografia per una sicurezza avanzata",
    forward_secrecy_setup_failed:
      "Non è stato possibile attivare la forward secrecy. Controlla la connessione e riprova.",
    current_key_status: "Stato chiave corrente",
    age: "Età",
    fingerprint: "Impronta digitale",
    pgp_key_checking: "Ricerca di una chiave PGP...",
    pgp_key_found: "Chiave PGP trovata",
    pgp_key_not_found: "Nessuna chiave PGP registrata",
    pgp_key_discovered_via: "Trovata tramite {source}",
    key_rotation_interval: "Intervallo di rotazione chiavi",
    key_history_limit: "Limite cronologia chiavi",
    key_history_description:
      "Le vecchie chiavi vengono conservate per decrittare le email precedenti. Imposta su illimitato per la cronologia completa.",
    rotate_keys_now: "Ruota le chiavi adesso",
    rotate_keys_description:
      "Ruota manualmente le tue chiavi di crittografia. Le email precedenti rimarranno leggibili.",
    rotate_keys_button: "Ruota",
    password: "Password",
    change_password: "Cambia password",
    change_password_description: "Cambia la password del tuo account",
    password_last_updated: "Ultimo aggiornamento il {{date}}.",
    current_password: "Password attuale",
    new_password: "Nuova password",
    confirm_new_password: "Conferma nuova password",
    enter_current_password: "Inserisci la password attuale",
    enter_new_password: "Inserisci la nuova password",
    confirm_new_password_placeholder: "Conferma la nuova password",
    passwords_do_not_match: "Le password non corrispondono",
    password_min_length: "La password deve essere di almeno 8 caratteri",
    password_max_length: "La password deve essere inferiore a 128 caratteri",
    user_not_found: "Utente non trovato",
    session_expired_sign_in: "La sessione è scaduta. Accedi di nuovo.",
    current_password_incorrect: "La password attuale non è corretta",
    failed_change_password: "Impossibile cambiare la password. Riprova.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Abbonato {{plan}}",
    plan_badge_thanks: "Grazie per essere abbonato {{plan}}.",
    alias_reencrypt_failed:
      "Non è stato possibile ricifrare in modo sicuro uno dei tuoi alias, quindi la password non è stata modificata. Rimuovi l'alias interessato e riprova, oppure contatta l'assistenza.",
    contact_reencrypt_failed:
      "Non è stato possibile ricifrare in modo sicuro uno dei tuoi contatti, quindi la password non è stata modificata. Rimuovi il contatto interessato e riprova, oppure contatta l'assistenza.",
    password_change_client_upgrade_required:
      "Questa versione di Aster Mail non può modificare la tua password. Aggiorna alla versione più recente, poi riprova.",
    password_change_reencryption_incomplete:
      "Alcuni dei tuoi alias non hanno completato la ricifratura, quindi la tua password non è stata modificata. Riprova e contatta l'assistenza se il problema persiste.",
    password_change_fingerprint_mismatch:
      "Questa sessione è iniziata su una rete o un browser diverso, quindi Aster Mail non ha modificato la tua password. Per modificarla, esci, accedi di nuovo e riprova.",
    password_change_identity_continuity_required:
      "Aster Mail non ha modificato la tua password perché la modifica rimuoverebbe chiavi di crittografia necessarie ai tuoi messaggi meno recenti. Per riprovare, esci, accedi di nuovo e modifica la password.",
    password_change_data_not_carried:
      "Aster Mail non ha modificato la password perché alcuni dei tuoi dati cifrati non hanno potuto essere trasferiti. Non è andato perso nulla. Per riprovare, esci, accedi di nuovo e modifica la password.",
    password_change_vault_changed:
      "Le tue chiavi di crittografia sono cambiate su un altro dispositivo mentre cambiavi la password, quindi Aster Mail non l'ha cambiata. Riprova.",
    password_change_code_hint:
      "Facoltativo. Su un dispositivo Guard approvato, un codice della tua app di autenticazione applica subito la modifica invece di sospenderla.",
    password_change_vault_out_of_date:
      "La tua password è stata modificata su un altro dispositivo, quindi questa sessione non è aggiornata. Per modificare la password, esci e accedi di nuovo con la password attuale.",
    update_password: "Aggiorna password",
    updating: "Aggiornamento...",
    password_change_encrypted_data_warning:
      "Le tue etichette, firme e modelli vengono ricifrati quando cambi la password. Se la connessione si interrompe durante questo processo, quei dati non potranno essere recuperati.",
    password_change_background_reencrypt_failed:
      "La tua password è stata cambiata, ma una parte della posta inviata e delle impostazioni non ha completato la ricifratura. Contatta l’assistenza se qualcosa risulta illeggibile.",
    previous_password: "Password precedente",
    password_change_sent_mail_locked:
      "La password è cambiata. {{count}} email inviate erano cifrate con una password precedente e non sono state aggiornate. Per sbloccarle, seleziona Recupera dati nel banner in cima alla posta in arrivo.",
    password_changed_signing_out:
      "Password cambiata. Disconnessione in corso...",
    password_changed_success: "Password modificata",
    session_security: "Sicurezza sessione",
    browsers_and_devices: "Browser e dispositivi",
    session_privacy_description:
      "Per la tua privacy, non tracciamo i dettagli della sessione o le informazioni sul dispositivo",
    sign_out_everywhere: "Disconnetti ovunque",
    signing_out: "Disconnessione...",
    sign_out_description:
      "Questo ti disconnetterà da tutti gli altri dispositivi e browser",
    sign_out_everywhere_confirm:
      "Disconnettersi da tutti gli altri dispositivi? Tutte le altre sessioni attive verranno terminate.",
    sign_out_everywhere_success: "Disconnesso da {{count}} altra/e sessione/i",
    failed_sign_out: "Impossibile disconnettere le altre sessioni. Riprova.",
    active_now: "Attivo ora",
    minutes_ago: "{{count}} minuti fa",
    minutes_ago_one: "{{count}} minuto fa",
    hours_ago: "{{count}} ore fa",
    hours_ago_one: "{{count}} ora fa",
    days_ago: "{{count}} giorni fa",
    days_ago_one: "{{count}} giorno fa",
    this_device: "Questo dispositivo",
    signed_in_date: "Accesso effettuato il {{date}}",
    sign_out: "Disconnetti",
    sign_out_all_other: "Disconnetti tutte le altre sessioni",
    sign_out_session_confirm: "Disconnettere questa sessione?",
    no_active_sessions: "Nessuna sessione attiva trovata",
    failed_load_sessions: "Impossibile caricare le sessioni. Riprova.",
    failed_load_security_status:
      "Impossibile caricare le impostazioni di sicurezza. Riprova.",
    load_more_sessions: "Carica altre {{count}} sessioni",
    load_more_sessions_one: "Carica {{count}} altra sessione",
    two_fa_enabled: "Attivata ({{count}} codici di backup rimanenti)",
    two_fa_enabled_one: "Attivata ({{count}} codice di backup rimanente)",
    two_fa_add_security:
      "Aggiungi un ulteriore livello di sicurezza con il 2FA",
    basics_section_title: "Basi",
    two_step_verification: "Verifica in due passaggi",
    two_step_verification_description:
      "Ti consigliamo di richiedere un codice di verifica oltre alla password.",
    authenticator_app: "App di autenticazione 2FA",
    enable_2fa: "Abilita 2FA",
    setup_2fa: "Configura",
    choose_notification_events: "Scegli quali eventi attivano le notifiche",
    notifications_configure: "Configura come e quando ricevere le notifiche",
    notifications_enabled: "Notifiche attivate",
    notifications_blocked: "Notifiche bloccate",
    notifications_not_supported: "Non supportate",
    permission_required: "Permesso richiesto",
    notifications_enabled_description:
      "Riceverai notifiche desktop per le nuove email",
    notifications_blocked_description:
      "Attiva le notifiche nelle impostazioni del browser",
    notifications_unsupported_description:
      "Il tuo browser non supporta le notifiche",
    permission_required_description:
      "Concedi il permesso per ricevere le notifiche",
    channels: "Canali",
    desktop: "Desktop",
    show_desktop_notifications: "Mostra notifiche desktop",
    blocked_by_browser: "Bloccate dal browser",
    blocked_by_os: "Attivale nelle impostazioni di notifica del sistema",
    open_system_notification_settings: "Apri Impostazioni",
    sound_new_notifications: "Riproduci suono per le nuove notifiche",
    badge_count_setting: "Badge dei non letti",
    badge_count_setting_description:
      "Mostra il numero di non letti sull’icona dell’app",
    push: "Push",
    push_subscribe_failed:
      "Le notifiche sono attive, ma non è stato possibile configurare la consegna in background. Ricevi notifiche solo mentre Aster Mail è aperto.",
    push_notifications_description: "Ricevi notifiche push su mobile",
    events: "Eventi",
    new_emails: "Nuove email",
    new_email_description: "Quando ricevi una nuova email",
    replies: "Risposte",
    replies_description: "Quando qualcuno risponde alla tua email",
    toast_position: "Posizione delle notifiche",
    toast_position_description:
      "Dove appaiono le notifiche a comparsa sullo schermo",
    toast_position_top: "In alto",
    toast_position_top_right: "In alto a destra",
    toast_position_middle: "Al centro",
    toast_position_bottom_right: "In basso a destra",
    toast_position_top_left: "In alto a sinistra",
    toast_position_bottom_left: "In basso a sinistra",
    toast_duration: "Durata delle notifiche",
    toast_duration_description:
      "Quanto tempo restano le notifiche sullo schermo",
    toast_duration_default: "Predefinita (2 s)",
    toast_duration_long: "Lunga (5 s)",
    toast_duration_longer: "Più lunga (10 s)",
    toast_duration_longest: "Massima (20 s)",
    notification_content: "Mostra",
    notification_content_description:
      "Scegli cosa mostrano le notifiche delle nuove email",
    notification_content_full: "Mittente e oggetto",
    notification_content_sender: "Solo mittente",
    notification_content_hidden: "Né mittente né oggetto",
    send_test_notification: "Invia notifica di prova",
    test_notification_blocked: "Attiva le notifiche desktop per provarle.",
    quiet_hours: "Ore silenziose",
    enable_quiet_hours: "Attiva ore silenziose",
    mute_notifications_description:
      "Silenzia le notifiche durante gli orari impostati",
    quiet_hours_schedule: "Pianificazione",
    quiet_hours_schedule_description:
      "Imposta gli orari di inizio e fine delle ore silenziose",
    from: "Da",
    to: "A",
    behavior_shortcuts: "Comportamento e scorciatoie",
    mark_as_read: "Segna come letto",
    mark_as_read_description: "Quando segnare le email come lette",
    emails_per_page: "Email per pagina",
    emails_per_page_description:
      "Numero di email mostrate per pagina in Posta in arrivo, Archivio e altre cartelle",
    continuous_scrolling: "Scorrimento continuo",
    continuous_scrolling_description:
      "Carica altre email mentre scorri, invece di mostrarle a pagine",
    immediately: "Immediatamente",
    after_1_second: "Dopo 1 secondo",
    after_3_seconds: "Dopo 3 secondi",
    never_manual: "Mai (solo manualmente)",
    auto_advance: "Dopo l'archiviazione o l'eliminazione",
    reactions_enabled: "Reazioni",
    reactions_enabled_description:
      "Consente di reagire ai messaggi con emoji e di vedere le reazioni degli altri",
    auto_advance_description:
      "Quale email aprire dopo aver archiviato o eliminato quella in lettura",
    auto_advance_next: "Vai all'email successiva",
    auto_advance_previous: "Vai all'email precedente",
    auto_advance_back: "Torna all'elenco delle email",
    conversation_grouping: "Raggruppamento conversazioni",
    conversation_grouping_description:
      "Raggruppa le email della stessa conversazione insieme",
    conversation_grouping_confirm_title:
      "Disattivare il raggruppamento delle conversazioni?",
    conversation_grouping_confirm_description:
      "Ogni email viene mostrata come elemento separato nella tua casella di posta invece di essere raggruppata con le sue risposte. Questo può rendere più difficile seguire i thread.",
    show_message_size: "Mostra dimensione messaggio",
    relative_dates: "Date relative",
    relative_dates_description:
      "Mostra Oggi e Ieri sui messaggi recenti anziché la data",
    info_relative_dates_title: "Date relative",
    info_relative_dates_description:
      "Quando questa opzione è attiva, i messaggi di oggi e di ieri vengono mostrati come Oggi e Ieri. Disattivala per mostrare sempre la data e l’ora in cui un messaggio è stato inviato o ricevuto, nell’elenco dei messaggi, nel messaggio e in stampa.",
    emoji_skin_tone: "Tonalità della pelle delle emoji",
    emoji_skin_tone_description:
      "Tonalità della pelle per le emoji di persone e mani nelle reazioni e nel selettore di emoji",
    info_emoji_skin_tone_title: "Tonalità della pelle delle emoji",
    info_emoji_skin_tone_description:
      "Scegli la tonalità della pelle per le emoji di persone e mani. La scelta vale per il selettore di emoji e per le reazioni che invii, e si sincronizza su tutti i tuoi dispositivi. Le emoji senza tonalità della pelle restano invariate.",
    compose_from_selected_alias: "Scrivi dall'alias selezionato",
    compose_from_selected_alias_description:
      "I nuovi messaggi usano come mittente l'alias aperto nella barra laterale",
    info_compose_from_selected_alias_title: "Scrivi dall'alias selezionato",
    info_compose_from_selected_alias_description:
      "Quando questa opzione è attiva, un nuovo messaggio che inizi mentre un alias è aperto nella barra laterale viene inviato da quell'alias. Risposte, inoltri e bozze mantengono il proprio mittente e puoi comunque cambiare l'indirizzo Da prima dell'invio.",
    show_alias_indicators: "Mostra indicatori alias",
    show_alias_indicators_description:
      "Contrassegna i messaggi arrivati tramite uno dei tuoi alias",
    show_message_size_description:
      "Visualizza la dimensione di ogni email nell'elenco della posta in arrivo",
    reading_pane_position: "Posizione riquadro di lettura",
    reading_pane_description: "Dove mostrare l'anteprima dell'email",
    right_side: "Lato destro",
    bottom: "In basso",
    hidden_click_to_open: "Nascosto (clicca per aprire)",
    default_reply: "Risposta predefinita",
    default_reply_description: "Azione predefinita quando rispondi alle email",
    reply_to_sender: "Rispondi al mittente",
    reply_to_all: "Rispondi a tutti",
    force_dark_mode_emails: "Forza modalità scura per le email",
    force_dark_mode_emails_description:
      "Renderizza il contenuto delle email in modalità scura quando Aster usa il tema scuro, sovrascrivendo lo stile originale",
    translation: "Traduzione",
    translate_incoming: "Traduci la posta in arrivo",
    translate_incoming_description:
      "Traduci i messaggi scritti in altre lingue sul tuo dispositivo.",
    translate_incoming_info:
      "La traduzione avviene interamente sul tuo dispositivo con modelli self-hosted. Nulla di ciò che leggi viene mai inviato a un servizio di traduzione.",
    translate_off: "Disattivato",
    translate_ask: "Chiedi ogni volta",
    translate_always: "Traduci sempre",
    translate_my_languages: "Lingue che leggi",
    translate_my_languages_description:
      "Lingue che già leggi. Nella modalità «Chiedi ogni volta», Aster non proporrà di tradurle. Per lasciare una lingua intatta anche nella modalità «Traduci sempre», aggiungila a «Non tradurre mai».",
    translate_never_languages: "Non tradurre mai",
    translate_never_languages_description:
      "Non tradurre mai la posta in queste lingue, in nessuna modalità.",
    translate_add_language: "Aggiungi lingua",
    translate_auto_detected: "Rilevato automaticamente dal tuo dispositivo",
    translate_confirm_title: "Attivare la traduzione?",
    translate_confirm_description:
      "Aster traduce la posta sul tuo dispositivo, quindi nulla di ciò che leggi viene inviato a un servizio di traduzione. La prima volta che traduci da una lingua, Aster scarica un pacchetto lingua da 20 a 55 MB e lo conserva su questo dispositivo. Puoi rimuovere i pacchetti in qualsiasi momento.",
    translate_confirm_enable: "Attiva",
    translation_packs: "Pacchetti lingua scaricati",
    translation_packs_description:
      "I pacchetti lingua sono archiviati su questo dispositivo. Rimuovi un pacchetto per liberare spazio. Aster lo scarica di nuovo la prossima volta che traduci quella lingua.",
    translation_packs_empty:
      "Non hai ancora scaricato nessun pacchetto lingua.",
    translation_packs_total: "{{size}} usati su questo dispositivo",
    translation_packs_remove: "Rimuovi",
    translation_packs_remove_all: "Rimuovi tutto",
    translation_packs_unavailable:
      "Questo browser non può archiviare i pacchetti lingua, quindi Aster li scarica a ogni traduzione.",

    block_external_content: "Blocca contenuto esterno",
    block_external_content_description:
      "Blocca il contenuto esterno finché non scegli di caricarlo",
    blocking_mode: "Modalità di blocco",
    blocking_mode_description: "Scegli quale contenuto esterno bloccare",
    trackers_only: "Solo tracker",
    images_only: "Solo immagini",
    images_and_trackers: "Immagini e tracker",
    enable_undo_send: "Attiva annulla invio",
    sent_mail: "Posta inviata",
    save_sent_copies: "Salva la posta inviata",
    save_sent_copies_description:
      "Conserva una copia di ogni messaggio che invii nella cartella Inviata. Se questa opzione è disattivata, Aster Mail non conserva alcuna copia dei messaggi dopo la consegna.",
    save_sent_copies_failed:
      "Impossibile aggiornare l'impostazione della posta inviata. Riprova.",
    undo_send_delay_description:
      "Ritarda l'invio delle email per poterle annullare se necessario",
    cancellation_period: "Periodo di annullamento",
    cancellation_period_description:
      "Finestra di tempo per annullare un'email inviata ({{min}}-{{max}} secondi)",
    auto_save_recipients: "Salvataggio automatico destinatari recenti",
    auto_save_recipients_description:
      "Ricorda automaticamente gli indirizzi email a cui invii per una composizione più veloce",
    disable_recent_recipients_title: "Disattivare destinatari recenti?",
    disable_recent_recipients_description:
      "Tutti i destinatari recenti salvati verranno eliminati definitivamente. Questa operazione non può essere annullata.",
    disable_and_clear: "Disattiva e cancella dati",
    default_email_app: "App email predefinita",
    default_email_app_description:
      "Apri i link mailto: in Aster Mail invece della tua app email predefinita",
    default_email_app_desktop_description:
      "Apri in Aster Mail i link email del browser e delle altre app",
    default_email_app_confirm_in_settings:
      "Per completare, scegli Aster Mail come app email nella finestra delle impostazioni di sistema che si è aperta.",
    default_email_app_change_in_settings:
      "Per non aprire più i link email in Aster Mail, scegli un’altra app email nella finestra delle impostazioni di sistema che si è aperta.",
    protected_folders: "Cartelle protette",
    protected_folders_description:
      "Configura il comportamento delle cartelle protette da password",
    folder_lock_mode: "Modalità blocco cartella",
    folder_lock_mode_description:
      "Scegli quando le cartelle protette devono bloccarsi",
    lock_mode_session: "Sbloccata per la sessione",
    lock_mode_on_leave: "Blocca all'uscita",
    auto_save_recipients_to_contacts:
      "Salva automaticamente i destinatari recenti nei contatti",
    auto_save_recipients_to_contacts_description:
      "Aggiungi automaticamente gli indirizzi email a cui invii come contatti",
    confirmations: "Conferme",
    confirm_actions_description: "Chiedi conferma prima di queste azioni",
    confirm_delete: "Conferma eliminazione",
    confirm_delete_description:
      "Conferma prima di spostare le email nel cestino",
    confirm_permanent_delete: "Conferma eliminazione definitiva",
    confirm_permanent_delete_description:
      "Conferma prima di eliminare definitivamente le email",
    confirm_archive: "Conferma archiviazione",
    confirm_archive_description: "Conferma prima di archiviare le email",
    confirm_spam: "Conferma spam",
    confirm_spam_description:
      "Conferma prima di contrassegnare le email come spam",
    advanced: "Avanzate",
    advanced_description: "Impostazioni per utenti esperti",
    developer_mode: "Modalità sviluppatore",
    developer_mode_description:
      "Mostra la scheda Sviluppatore con informazioni di build, stato crittografico e strumenti di debug",
    launch_at_login: "Apri Aster Mail all'accesso",
    launch_at_login_description:
      "Aster Mail si avvia quando accedi al computer, così la nuova posta arriva senza aprire prima l'app.",
    start_minimized: "Avvia ridotto a icona",
    start_minimized_description:
      "Quando Aster Mail si apre all'accesso, resta in background senza finestra. Per aprirlo, fai clic sulla sua icona nell'area di notifica o nella barra dei menu.",
    launch_at_login_move_to_applications:
      "Per aprire Aster Mail all'accesso, spostalo prima nella cartella Applicazioni.",
    launch_at_login_reason:
      "Apri Aster Mail all'accesso per ricevere la nuova posta in background.",
    close_to_tray: "Continua a funzionare quando chiudi la finestra",
    close_to_tray_description:
      "Aster Mail resta nell'area di notifica cosi la nuova posta continua ad arrivare. Disattiva questa opzione per uscire quando chiudi la finestra.",
    hide_dock_on_close: "Nascondi dal Dock quando chiudi la finestra",
    hide_dock_on_close_description:
      "Quando chiudi la finestra, Aster Mail esce dal Dock e dal selettore app e continua a funzionare nella barra dei menu. Per riaprirlo, fai clic sulla sua icona nella barra dei menu.",
    download_location: "Posizione dei download",
    download_location_description:
      "Scegli la cartella in cui vengono salvati i file che scarichi.",
    download_location_change: "Cambia",
    download_location_reset: "Ripristina",
    download_location_changed:
      "I download ora vengono salvati nella cartella che hai scelto.",
    download_location_reset_done:
      "I download ora vengono salvati nella cartella Download.",
    download_location_unwritable:
      "Non puoi salvare i download in questa cartella. Scegli un'altra cartella.",
    download_location_unavailable:
      "Questa cartella non è disponibile, quindi i download vengono salvati nella cartella Download finché non torna disponibile.",
    time_format: "Formato orario",
    time_format_description: "Scegli come viene visualizzato l'orario",
    twelve_hours: "12 ore",
    twenty_four_hours: "24 ore",
    email_view_mode: "Modalità visualizzazione email",
    email_view_description:
      "Scegli come si aprono le email quando ci clicchi sopra",
    popup: "Finestra a comparsa",
    popup_description: "Si apre in un popup trascinabile ridimensionabile",
    close_popup_on_outside_click: "Chiudi il popup facendo clic all'esterno",
    close_popup_on_outside_click_description:
      "Quando le email si aprono in un popup, un clic in qualsiasi punto all'esterno del popup lo chiude",
    open_popup_maximized: "Apri il popup a schermo intero",
    open_popup_maximized_description:
      "Quando le email si aprono in un popup, il popup occupa tutto lo schermo",
    split_view: "Vista divisa",
    split_view_description: "Mostra l'elenco email e l'anteprima affiancati",
    full_page: "Pagina intera",
    full_page_description:
      "Apre l'email a larghezza piena senza l'elenco della posta in arrivo",
    thread_count_position: "Posizione del badge conteggio thread",
    thread_count_position_description:
      "Scegli dove appare il badge del conteggio thread rispetto al nome del mittente",
    thread_count_left: "A sinistra del mittente",
    thread_count_right: "A destra del mittente",
    compose_window_mode: "Modalità finestra di composizione",
    compose_window_mode_description:
      "Scegli come si apre la finestra di composizione per impostazione predefinita",
    compose_mode_default: "Predefinito - popup flottante",
    compose_mode_fullscreen: "Sempre a schermo intero",
    compose_mode_minimized: "Avvia ridotto a icona",
    default_sender_group: "Invio",
    default_sender_group_description:
      "Scegli da quale dei tuoi indirizzi partono i nuovi messaggi.",
    default_sender_title: "Mittente predefinito",
    default_sender_description:
      "I nuovi messaggi partono da questo indirizzo. Le risposte usano l'indirizzo a cui è stato inviato il messaggio.",
    default_sender_no_addresses: "Nessun altro indirizzo",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "Indirizzo visualizzato",
    display_address_description:
      "Mostra un alias o un indirizzo di dominio sul tuo account.",
    display_address_info:
      "Scegli l'alias o l'indirizzo di dominio che il tuo account mostra. Continui ad accedere con il tuo indirizzo Aster. Disponibile con i piani Supernova e Family.",
    display_address_no_addresses:
      "Aggiungi un alias o un indirizzo di un dominio personalizzato per scegliere un indirizzo visualizzato.",
    display_address_locked_description:
      "Disponibile con i piani Supernova e Family.",
    display_address_owner_only:
      "Solo il titolare del piano Family può scegliere un indirizzo visualizzato.",
    compose_defaults_title: "Formattazione predefinita",
    compose_defaults_description:
      "Scegli l'aspetto dei nuovi messaggi, delle risposte e degli inoltri quando inizi a scrivere.",
    compose_default_font_size: "Dimensione carattere predefinita",
    compose_default_font_size_description:
      "I nuovi messaggi partono da questa dimensione. Puoi cambiare la dimensione mentre scrivi.",
    compose_default_font_color: "Colore del testo predefinito",
    compose_default_font_color_description:
      "I nuovi messaggi partono da questo colore. Scegli il valore predefinito del tema per seguire il tema dell'app.",
    compose_default_font_color_picker_label:
      "Scegli un colore del testo predefinito",
    compose_default_font_color_theme: "Predefinito del tema",
    compose_default_font_color_reset: "Usa il predefinito del tema",
    compose_spellcheck: "Controllo ortografico",
    compose_spellcheck_description:
      "Sottolinea le parole scritte male nell'oggetto e nel messaggio mentre scrivi.",
    reply_defaults_title: "Risposte",
    reply_defaults_description: "Scegli come inizia una nuova risposta.",
    reply_include_quoted: "Includi il testo citato",
    reply_include_quoted_description:
      "Ogni risposta inizia con il messaggio originale citato sotto il tuo testo.",
    reply_prefix_subject: "Aggiungi Re: all'oggetto",
    reply_prefix_subject_description:
      "Mette Re: davanti all'oggetto originale quando rispondi.",
    build_info: "Info build",
    release: "Rilascio",
    build: "Compilazione",
    environment: "Ambiente",
    platform: "Piattaforma",
    crypto_status: "Stato crittografico",
    vault: "Cassaforte",
    loaded: "Caricato",
    not_loaded: "Non caricato",
    passphrase: "Password",
    cached: "In cache",
    not_cached: "Non in cache",
    key_age: "Età della chiave",
    wkd: "WKD",
    published: "Pubblicato",
    not_published: "Non pubblicato",
    keyserver: "Server delle chiavi",
    session_account: "Sessione e account",
    user_id: "ID utente",
    session_duration: "Durata sessione",
    user_agent: "User Agent",
    email_statistics: "Statistiche email",
    total_emails: "Email totali",
    archived: "Archiviate",
    custom_folders: "Cartelle personalizzate",
    storage: "Archiviazione",
    performance: "Prestazioni",
    page_load: "Caricamento pagina",
    dom_ready: "DOM pronto",
    js_heap: "Heap JS",
    screen: "Schermo",
    viewport: "Viewport",
    network: "Rete",
    status: "Stato",
    online: "Online",
    connection: "Connessione",
    speed: "Velocità",
    latency: "Latenza",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Azioni",
    export_debug_report: "Esporta rapporto di debug",
    refresh_crypto_status: "Aggiorna stato crittografico",
    force_reload: "Ricaricamento forzato",
    unregister_service_workers: "Annulla registrazione Service Worker",
    clear_cache_reload: "Svuota tutta la cache e ricarica",
    clear_cache_confirm_message:
      "Questa azione cancella i dati memorizzati su questo dispositivo e ricarica Aster Mail. Potresti dover accedere di nuovo.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Riproduce i suoni di Aster quando invii posta o annulli un invio, inizi un messaggio, alleghi file, archivi o sposti posta e quando compare un errore.",
    notification_sound: "Suono delle notifiche",
    manage_plan: "Gestisci piano",
    manage_plan_description: "Apporta modifiche al tuo abbonamento",
    change_plan: "Cambia piano",
    change_plan_description:
      "Aggiorna o declassa il tuo abbonamento tramite il portale di fatturazione",
    cancel_plan_warning:
      "Manterrà le funzionalità premium fino alla fine di questo periodo di fatturazione, e poi il suo piano passerà a Free. La sua posta, i suoi contatti e le sue impostazioni restano con lei.",
    checkout_welcome: "Benvenuto su Aster. Il tuo abbonamento è attivo.",
    payment_failed_warning:
      "L'ultimo addebito sul suo metodo di pagamento non è andato a buon fine. Per mantenere il piano, lo aggiorni in Impostazioni, Fatturazione. La sua posta non è interessata.",
    grace_period_remaining:
      "Ha {{days}} giorni per aggiornare il suo metodo di pagamento prima che il suo piano passi a Free.",
    update_payment_method: "Aggiorna metodo di pagamento",
    payment_past_due_pay_body:
      "Paga la fattura in sospeso per mantenere {{plan}}. Puoi pagare con qualsiasi carta e la tua posta non subisce modifiche.",
    payment_past_due_pay_body_days:
      "Paga la fattura in sospeso entro {{days}} giorni per mantenere {{plan}}. Dopo, il tuo piano passa a Free. Puoi pagare con qualsiasi carta e la tua posta non subisce modifiche.",
    currency: "Valuta",
    select_currency: "Seleziona valuta",
    prices_in_usd_note:
      "Prezzi mostrati in USD. L'importo finale viene determinato al checkout.",
    prices_converted_note:
      "I prezzi sono convertiti dal dollaro statunitense e sono approssimativi. Vedi l'importo esatto, commissione di conversione inclusa, al momento del pagamento.",
    switch_to_yearly: "Passa ad annuale",
    switch_to_monthly: "Passa a mensile",
    switch_billing_confirm: "Cambia ciclo di fatturazione",
    switch_billing_description:
      "Il tuo ciclo di fatturazione cambia immediatamente. Un credito o addebito proporzionale viene applicato alla tua prossima fattura.",
    switch_billing_savings:
      "Passare alla fatturazione annuale ti fa risparmiare {{amount}} all'anno.",
    plan_change_confirm_title: "Conferma cambio piano",
    plan_change_confirm_description:
      "Passa a {{plan}}. Il tempo rimanente del tuo piano attuale viene accreditato sul nuovo piano.",
    plan_change_credit: "Credito dal piano attuale",
    yearly_switch_description:
      "Il tuo piano passa ora alla fatturazione annuale. Oggi paghi il prezzo annuale, meno un credito per la parte non utilizzata di questo mese.",
    yearly_switch_credit: "Credito per il resto di questo mese",
    yearly_switch_discount_ends:
      "Il tuo sconto attuale non vale per la fatturazione annuale, quindi l'importo sopra non lo include.",
    yearly_switch_preview_failed:
      "Impossibile caricare l'importo dovuto oggi. Chiudi questa finestra e riprova.",
    plan_change_due_today: "Da pagare oggi",
    plan_change_preview_failed:
      "Impossibile caricare il dettaglio del prezzo. Riprova.",
    plan_change_confirm_button: "Conferma e paga",
    plan_change_confirming: "Elaborazione...",
    promo_error_invalid:
      "Questo codice promozionale non è valido. Controlla il codice e riprova.",
    promo_error_expired:
      "Questo codice promozionale è scaduto o non è più disponibile.",
    promo_error_not_for_plan:
      "Questo codice promozionale non si applica a questo piano.",
    promo_error_not_for_plan_change:
      "Questo codice promozionale non può essere usato quando cambi piano.",
    promo_error_discount_active:
      "Il tuo abbonamento ha già uno sconto, quindi non puoi aggiungere un altro codice promozionale.",
    promo_error_same_plan:
      "Hai già questo piano. I codici promozionali si applicano quando passi a un piano diverso.",
    promo_error_not_upgrade:
      "I codici promozionali si applicano quando passi a un piano superiore.",
    promo_error_card_only:
      "Questo codice promozionale funziona solo con i pagamenti con carta.",
    promo_error_with_credits:
      "Non puoi usare un codice promozionale e il credito dell'account nello stesso pagamento.",
    promo_error_not_for_addon:
      "I codici promozionali non si possono usare per i componenti aggiuntivi.",
    promo_error_generic:
      "Impossibile verificare il codice promozionale. Riprova tra un momento.",
    plan_change_discount_amount: "{{amount}} di sconto",
    plan_change_discount_once: "{{discount}} su questo pagamento",
    plan_change_discount_forever: "{{discount}} su ogni pagamento",
    plan_change_discount_months: "{{discount}} per {{count}} mesi",
    plan_change_discount_months_one: "{{discount}} per {{count}} mese",
    plan_change_discount_months_other: "{{discount}} per {{count}} mesi",
    plan_change_discount_label: "Codice promozionale {{code}}",
    plan_change_price_before_discount: "Prezzo senza sconto",
    plan_change_promo_applied:
      "{{code}} è applicato. Oggi risparmi {{amount}}.",
    plan_change_promo_remove: "Rimuovi",
    billing_switched: "Ciclo di fatturazione cambiato",
    failed_switch_billing:
      "Impossibile cambiare il ciclo di fatturazione. Riprova. Il ciclo attuale è ancora attivo.",
    current_billing_interval: "Fatturato {{interval}}",
    switching_billing: "Cambio in corso...",
    billing_banner_title: "Ottieni di più con Aster",
    billing_banner_subtitle:
      "Aggiorna il tuo piano o acquista spazio aggiuntivo per mantenere la tua privacy protetta.",
    billing_banner_cta: "Esplora le opzioni",
    storage_addons: "Spazio aggiuntivo",
    storage_addons_monthly_note:
      "I componenti aggiuntivi si rinnovano ogni mese e vengono fatturati separatamente dal tuo piano. Se paghi in criptovaluta, scegli tu la durata da prepagare.",
    storage_addons_yearly_note:
      "I componenti aggiuntivi si rinnovano ogni anno e vengono fatturati separatamente dal piano. Se paghi in criptovaluta, scegli per quanto tempo pagare in anticipo.",
    storage_addon_supernova_nudge:
      "Se ti serve più di 1 TB, valuta Supernova, che include 5 TB di spazio di archiviazione.",
    storage_addon_add_size: "Aggiungi {{size}}",
    storage_addon_usage_near:
      "Il tuo spazio di archiviazione è quasi pieno. Aggiungi altro spazio per continuare a ricevere email.",
    storage_addon_usage_full:
      "Il tuo spazio di archiviazione è pieno. Aggiungi altro spazio per continuare a ricevere email.",
    bill_addon_summary: "{size} di spazio aggiuntivo",
    bill_addon_pick_size: "Scegli quanto aggiungere",
    storage_addons_description:
      "Per avere più spazio, aggiungi spazio crittografato al tuo account.",
    per_month_short: "/mese",
    add_storage: "Aggiungi spazio",
    popular: "Popolare",
    best_value: "Miglior valore",
    storage_purchase_coming_soon:
      "I componenti aggiuntivi di spazio saranno disponibili a breve.",
    purchase_addon: "Acquista componente aggiuntivo",
    addon_purchased: "Componente aggiuntivo di spazio acquistato.",
    cancel_addon: "Annulla",
    addon_cancelled: "Componente aggiuntivo di spazio annullato.",
    active_addons: "I tuoi componenti aggiuntivi attivi",
    no_active_addons: "Nessun componente aggiuntivo di spazio attivo.",
    confirm_cancel_addon: "Annulla componente aggiuntivo di spazio",
    confirm_cancel_addon_description:
      "Annullare questo componente aggiuntivo di spazio? Il tuo spazio extra resta disponibile fino alla fine del periodo di fatturazione corrente.",
    addon_purchase_failed:
      "Impossibile avviare l'acquisto del componente aggiuntivo. Riprova. La fatturazione non è cambiata.",
    addon_cancel_failed:
      "Impossibile annullare lo spazio di archiviazione aggiuntivo. Riprova. Il componente aggiuntivo è ancora attivo.",
    addon_purchase_success: "Reindirizzamento al pagamento...",
    addon_checkout_opened: "Completa l'acquisto nella nuova scheda.",
    plan_recommended: "Consigliato",
    plan_top_tier_title: "Hai il piano più alto",
    plan_top_tier_note:
      "{{plan}} include lo spazio di archiviazione più ampio tra tutti i piani. Se ti serve più spazio, puoi aggiungere spazio extra.",
    plan_add_storage_link: "Aggiungi spazio",
    plan_current_title: "Hai {{plan}}",
    plan_current_note:
      "Hai usato il {{percent}}% del tuo spazio, quindi hai ancora spazio in abbondanza.",
    plan_storage_tight_note:
      "Hai usato il {{percent}}% del tuo spazio. {{plan}} ti offre più spazio.",
    per_year_short: "/anno",
    save_yearly: "Risparmia {{amount}}",
    plan_most_popular: "Il più scelto",
    plan_billed_monthly: "Fatturazione mensile",
    billing_monthly: "Mensile",
    billing_yearly: "Annuale",
    subscribe: "Abbonati",
    free_plan_includes: "3 alias · 1 dominio personalizzato",
    upgrade_for_more:
      "Passa a un piano superiore per avere più spazio, alias e funzionalità",
    free_upgrade_title: "Ottieni di più con {{plan}}",
    free_upgrade_price_note: "I piani partono da {{price}} al mese.",
    upgrade_for_more_short: "Aggiorna per avere di più",
    plans_coming_soon: "Gli abbonamenti ai piani saranno disponibili a breve.",
    free_plan_description:
      "I piani a pagamento aggiungono più spazio, più alias e domini personalizzati.",
    free_plan_banner_title: "Sei sul piano gratuito",
    plan_f_storage: "{{value}} di archiviazione crittografata",
    plan_f_attachments: "Allegati fino a {{value}}",
    plan_f_aliases: "{{value}} alias email",
    plan_f_domains: "{{value}} domini personalizzati",
    plan_f_send_limit: "{{value}} email giornaliere",
    plan_f_templates: "{{value}} modelli email",
    plan_f_read_receipts: "Conferme di lettura",
    plan_tip_attachments:
      "La dimensione totale di tutti gli allegati di un messaggio. Un singolo file può arrivare a 50 MB.",
    plan_tip_signed_in_accounts:
      "Quanti account Aster puoi tenere connessi contemporaneamente sullo stesso dispositivo. Ogni account mantiene il proprio abbonamento e per passare da uno all'altro devi inserire la password di quell'account.",
    plan_tip_send_limit:
      "Conta gli indirizzi esterni ad Aster e si azzera ogni giorno alle 00:00 UTC. I nuovi account partono da un limite più basso e raggiungono quello pieno nella prima settimana.",
    plan_tip_ghost_aliases:
      "Invia email da un indirizzo casuale, così i destinatari non possono risalire alla tua identità reale.",
    plan_tip_smart_folders:
      "Organizza automaticamente le email in cartelle in base alle regole che definisci.",
    plan_tip_folder_lock:
      "Blocca le cartelle riservate dietro una password separata per un livello di sicurezza in più.",
    plan_tip_sender_pinning:
      "Vincola un alias a mittenti specifici: solo loro possono contattarti tramite quell'alias.",
    plan_tip_alias_rules:
      "Blocca o cestina le email di ogni alias in base al mittente o all'oggetto.",
    plan_tip_reverse_alias:
      "Rispondi a qualsiasi email senza rivelare il tuo indirizzo reale.",
    plan_tip_alias_directory:
      "Le email inviate a qualsiasicosa.chiave@{{domain}} creano automaticamente un nuovo alias.",
    plan_tip_instant_alias_delete:
      "Elimina gli alias e fai scadere gli alias fantasma subito. Con Supernova non devi attendere i 30 giorni.",
    plan_tip_zero_knowledge:
      "Non possiamo leggere la tua posta archiviata, nemmeno se costretti. Le tue chiavi vengono crittografate con la tua password prima di essere archiviate, quindi non le vediamo mai in chiaro.",
    plan_tip_tracker_protection:
      "I pixel di tracciamento invisibili vengono rimossi prima che le email arrivino nella tua casella.",
    plan_tip_key_rotation:
      "Ruota automaticamente le tue chiavi di crittografia a intervalli regolari per una sicurezza maggiore.",
    plan_tip_imap_smtp:
      "Collega Apple Mail, Thunderbird, Outlook o qualsiasi client IMAP. Funziona con l'app companion Aster Bridge in esecuzione sul tuo dispositivo.",
    plan_tip_external_accounts:
      "Collega e sincronizza le email di provider esterni come Gmail o Outlook direttamente in Aster tramite IMAP o POP3.",
    plan_tip_carddav:
      "Sincronizza i tuoi contatti con Contatti su macOS e iOS, DAVx5 su Android o qualsiasi client CardDAV. Funziona con l'app companion Aster Bridge in esecuzione sul tuo dispositivo.",
    plan_tip_alias_avatars:
      "Imposta immagini del profilo diverse per ogni alias e per ogni indirizzo di dominio personalizzato.",
    plan_f_custom_themes: "Temi personalizzati",
    plan_f_smart_folders: "Cartelle intelligenti",
    plan_f_imap_smtp: "Accesso IMAP e SMTP",
    plan_f_imap_smtp_bridge:
      "Accesso dalla tua app di posta (IMAP e SMTP) tramite Aster Bridge",
    plan_f_bridge_hint:
      "Funziona tramite l’app complementare Aster Bridge sul tuo dispositivo.",
    plan_f_external_accounts: "Account esterni (IMAP & POP3)",
    plan_f_caldav: "Sincronizzazione del calendario tra i tuoi dispositivi",
    plan_f_encrypted_exports: "Esportazioni crittografate",
    plan_f_hardware_keys: "Chiavi di sicurezza hardware",
    plan_f_api_access: "Accesso API",
    plan_f_support_email: "Supporto via email",
    plan_f_support_priority: "Supporto prioritario",
    plan_f_support_dedicated: "Supporto dedicato dal vivo",
    plan_f_ghost_aliases: "{{value}} alias ghost/mese",
    plan_f_signatures: "{{value}} firme HTML",
    plan_f_unlimited_folders: "Cartelle ed etichette illimitate",
    plan_f_unlimited_filters: "Filtri personalizzati illimitati",
    plan_f_vacation_reply: "Risposta automatica per le vacanze",
    plan_f_catch_all: "Indirizzo email catch-all",
    plan_f_auto_forwarding: "Inoltro automatico",
    plan_f_subscription_manager: "Gestore iscrizioni",
    plan_f_carddav_import: "Importazione contatti CardDAV",
    plan_f_contact_merge: "Procedura guidata unione contatti",
    plan_f_encrypted_export: "Esportazione crittografata",
    plan_f_password_folders: "Cartelle protette da password",
    plan_f_custom_key_rotation: "Intervalli personalizzati di rotazione chiavi",
    plan_f_multi_accounts: "{{value}} multi-account",
    feature_linked_accounts: "Account collegati",
    plan_f_receipt_tracking: "Tracciamento ricevute e spedizioni",
    plan_f_early_access: "Accesso anticipato alle nuove funzionalità",
    plan_f_unlimited_contacts: "Contatti illimitati",
    plan_f_unlimited_snoozed: "Email posticipate illimitate",
    plan_f_unlimited_scheduled: "Invii programmati illimitati",
    plan_f_auto_delete_spam: "Eliminazione automatica spam e cestino",
    plan_f_quiet_hours: "Ore silenziose",
    storage_approaching_title: "Lo spazio di archiviazione si sta riempiendo.",
    storage_approaching_description:
      "Ha usato oltre il 75% del suo spazio. Per non esaurirlo, elimini alcune vecchie email o passi a un piano superiore.",
    storage_warning_title: "Lo spazio di archiviazione si sta esaurendo.",
    storage_warning_description:
      "Ha usato oltre il 90% del suo spazio. Per continuare a ricevere posta, elimini alcune email o passi a un piano superiore.",
    storage_overview_description:
      "Scopri cosa occupa il tuo spazio ed elimina ciò che non ti serve.",
    storage_promo_title: "Risparmia sullo spazio aggiuntivo",
    storage_promo_body:
      "Ottieni il {{percent}}% di sconto sui primi {{months}} mesi di spazio aggiuntivo.",
    storage_promo_body_singular:
      "Ottieni il {{percent}}% di sconto sul primo mese di spazio aggiuntivo.",
    storage_promo_note:
      "Lo sconto vale solo per il tuo primo componente aggiuntivo di spazio.",
    storage_select_option_first:
      "Per acquistare più spazio, seleziona prima un’opzione.",
    storage_promo_cta: "Vedi componenti aggiuntivi",
    storage_used_of_total: "{{used}} di {{total}} in uso",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "Note legali",
    inbox_footer_terms: "Termini",
    inbox_footer_privacy: "Privacy",
    inbox_footer_other_device_activity:
      "Ultima attività su un altro dispositivo: {{time}}",
    inbox_footer_only_this_device:
      "Solo questo dispositivo ha eseguito l'accesso",
    storage_nudge_almost_title: "Spazio di archiviazione quasi pieno",
    storage_nudge_critical_title:
      "Lo spazio di archiviazione sta per esaurirsi",
    storage_nudge_full_title: "Lo spazio di archiviazione è pieno",
    storage_nudge_offer: "Ottieni altri {{size}} a {{price}} al mese",
    storage_nudge_offer_generic:
      "Passa a un piano superiore per avere più spazio",
    storage_nudge_body:
      "Quando lo spazio di archiviazione è pieno, non puoi inviare né importare posta.",
    storage_nudge_full_body:
      "Non puoi inviare né importare posta finché non liberi spazio. La posta esistente è al sicuro.",
    storage_nudge_free_up: "Libera spazio",
    storage_nudge_get_storage: "Ottieni spazio",
    storage_free_space: "{{size}} liberi, {{percent}} dello spazio in uso",
    storage_breakdown_title: "Cosa occupa il tuo spazio",
    storage_breakdown_empty: "Non c'è ancora nulla nel tuo spazio.",
    storage_col_category: "Categoria",
    storage_col_items: "Elementi",
    storage_items_count: "{{count}} elementi",
    storage_items_count_one: "{{count}} elemento",
    storage_col_size: "Dimensione",
    storage_col_share: "Percentuale",
    storage_capacity_title: "Capacità",
    storage_included_with_plan: "Incluso nel tuo piano",
    storage_from_addons: "Dai componenti aggiuntivi",
    storage_family_allocation: "La tua quota familiare",
    storage_member_allocation_title: "Ripartizione dello spazio familiare",
    storage_manage_family: "Gestisci famiglia",
    storage_unassigned: "{{size}} non assegnati",
    storage_family_plan_shared: "Il tuo piano include {{size}}, condivisi con la tua famiglia.",
    storage_total_capacity: "Capacità totale",
    storage_available: "Disponibile",
    storage_folders_title: "Largest folders",
    storage_folders_desc:
      "Each block is sized by the space its folder uses. Select a block to see the details.",
    storage_folders_empty: "No folder is using storage yet.",
    storage_folder_share: "{{percent}} of used storage",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "{{size}} average per email",
    storage_other_folders: "Other folders",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Can be cleared",
    storage_insight_reclaimable_hint: "Trash and spam",
    storage_insight_largest: "Largest category",
    storage_insight_average: "Average item size",
    storage_insight_items: "Total items",
    storage_status_healthy: "Plenty of space",
    storage_status_filling: "Getting full",
    storage_status_critical: "Almost full",
    storage_status_full: "Storage full",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Each square is 1% of your storage.",
    storage_cleanup_done: "Spazio liberato",
    storage_cleanup_failed: "Impossibile liberare spazio. Riprova.",
    storage_cleanup_confirm:
      "Questa azione elimina definitivamente {{count}} elementi e libera {{size}}. Non puoi annullarla.",
    storage_locked_title: "Il suo spazio di archiviazione è pieno.",
    storage_locked_description:
      "La nuova posta è in pausa finché non libera spazio. Per ricevere di nuovo posta, elimini alcune email o passi a un piano superiore. La sua posta esistente è al sicuro.",
    storage_locked_bounce_warning:
      "La posta in arrivo verrà rifiutata tra {{days}} giorni se non liberi spazio. Per continuare a ricevere posta, elimina alcune email o passa a un piano superiore.",
    storage_full:
      "Il suo spazio di archiviazione è pieno. Per fare spazio, passi a un piano superiore o rimuova alcune email.",
    plan_limit_reached:
      "Hai raggiunto il limite del tuo piano attuale. Passa a un piano superiore o rimuovi alcuni elementi per fare spazio.",
    upgrade_to_unlock: "Aggiorna per avere di più",
    usage_overview: "Panoramica utilizzo",
    usage_overview_description:
      "Monitora il tuo utilizzo attuale delle funzionalità del piano.",
    usage_aliases: "Alias email",
    usage_domains: "Domini personalizzati",
    usage_templates: "Modelli email",
    usage_signatures: "Firme",
    usage_ghost_aliases: "Alias Ghost questo mese",
    usage_storage: "Archiviazione",
    usage_linked_accounts: "Account con accesso eseguito",
    upgrade_linked_accounts_note:
      "I tuoi account non sono interessati. Questo limite indica quanti account questo dispositivo mantiene connessi contemporaneamente.",
    upgrade_linked_accounts_link: "Scopri come funzionano più account",
    usage_of: "{{current}} di {{limit}}",
    usage_unlimited: "Illimitato",
    usage_at_limit: "Al limite",
    usage_loading: "Caricamento dati di utilizzo...",
    promo_code: "Codice promozionale",
    promo_code_placeholder: "Inserisci codice promozionale",
    apply_promo: "Applica",
    promo_applied: "Codice promozionale applicato",
    promo_invalid:
      "Questo codice promozionale non è valido. Controlla il codice e riprova.",
    promo_expired: "Questo codice promozionale non è più attivo.",
    promo_already_used:
      "Ha già usato questo codice promozionale sul suo account.",
    promo_discount_percent: "{{value}}% di sconto",
    promo_discount_fixed: "${{value}} di sconto",
    promo_validating: "Validazione...",
    promo_applying: "Applicazione...",
    promo_apply: "Applica",
    checkout_title: "Completa il tuo acquisto",
    checkout_term_title: "Durata dell'abbonamento",
    checkout_term_save: "Risparmia {{amount}}",
    checkout_term_per_month: "{{amount}}/mese",
    checkout_term_crypto_only: "Solo cripto",
    billing_onion_card_notice:
      "Per pagare con carta, accedi su app.astermail.org. Su questo indirizzo si paga in criptovaluta.",
    checkout_card_term_unavailable:
      "La durata di 2 anni è disponibile pagando in cripto.",
    checkout_term_total: "{{amount}} in totale",
    checkout_method_description: "Scegli come vuoi pagare.",
    checkout_method_card_note: "Si rinnova automaticamente finché non annulli.",
    checkout_method_crypto_note:
      "Paghi una volta per la durata scelta. Nulla si rinnova automaticamente.",
    checkout_method_title: "Metodo di pagamento",
    checkout_description: "Inserisci i dettagli di pagamento per abbonarti.",
    autorenew_notice:
      "Il tuo abbonamento si rinnova automaticamente a {amount} finché non lo annulli. Per evitare il prossimo addebito, annullalo in Impostazioni prima della data di rinnovo.",
    autorenew_notice_short:
      "Il tuo piano si rinnova automaticamente quando paghi con carta. Per evitare il prossimo addebito, annullalo in Impostazioni prima della data di rinnovo.",
    payment_complete: "Pagamento completato",
    payment_success: "Pagamento riuscito",
    payment_failed:
      "Impossibile addebitare il tuo metodo di pagamento. Riprova oppure aggiorna il metodo di pagamento in Impostazioni > Fatturazione.",
    payment_activation_pending:
      "Il pagamento è andato a buon fine, ma il tuo piano non è ancora attivo. Aggiorna la pagina tra un momento. Se resta inattivo, contatta l’assistenza.",
    payment_details: "Dettagli di pagamento",
    processing_payment: "Elaborazione pagamento...",
    subscribe_now: "Abbonati ora",
    stripe_secure_notice:
      "Protetto da Stripe. I tuoi dati di pagamento sono crittografati.",
    preparing_checkout: "Preparazione pagamento...",
    stripe_not_configured: "Il sistema di pagamento non è configurato.",
    try_again: "Riprova",
    view_all_features: "Visualizza tutte le funzionalità",
    plan_everything_in: "Tutto di {{plan}}, più",
    compare_features_show: "Confronta le funzionalità per piano",
    compare_features_hide: "Nascondi il confronto",
    plan_compare_included: "Incluso",
    plan_compare_not_included: "Non incluso",
    compare_plans: "Confronta tutti i piani",
    feature: "Funzionalità",
    manage_payment_methods: "Gestisci metodi di pagamento",
    payment_methods_title: "Metodi di pagamento",
    payment_methods_description: "Gestisci i tuoi metodi di pagamento salvati",
    add_payment_method: "Aggiungi metodo di pagamento",
    default_card: "Predefinita",
    card_expires: "Scadenza",
    adding_card: "Aggiunta...",
    card_added: "Metodo di pagamento aggiunto",
    payment_retry_succeeded:
      "Il pagamento è andato a buon fine. Il tuo piano resta attivo.",
    payment_retry_failed:
      "La tua banca ha rifiutato la carta. Prova un altro metodo di pagamento.",
    card_removed: "Metodo di pagamento rimosso",
    default_updated: "Metodo di pagamento predefinito aggiornato",
    payment_settled:
      "Metodo di pagamento predefinito aggiornato. Il tuo saldo in sospeso è stato pagato.",
    payment_still_due:
      "La tua carta è stata salvata, ma il tuo saldo in sospeso non è stato pagato. Prova un'altra carta per mantenere il tuo piano.",
    no_payment_methods: "Nessun metodo di pagamento salvato",
    save_card: "Salva carta",
    cancel_reason_title: "Prima di andare",
    cancel_reason_description:
      "Cosa ti ha spinto ad annullare? È facoltativo e ci aiuta a migliorare.",
    cancel_reason_too_expensive: "Troppo costoso",
    cancel_reason_not_using: "Non lo uso abbastanza",
    cancel_reason_missing_feature: "Manca una funzione che mi serve",
    cancel_reason_switched_provider: "Sono passato a un altro fornitore",
    cancel_reason_bugs: "Troppi bug o problemi",
    cancel_reason_privacy_trust: "Dubbi su privacy o affidabilità",
    cancel_reason_just_testing: "Lo stavo solo provando",
    cancel_reason_other: "Un altro motivo",
    cancel_reason_delivery_problems: "Problemi di recapito delle email",
    cancel_reason_payment_issue: "Problemi di pagamento o fatturazione",
    cancel_reason_no_auto_renew: "Non voglio il rinnovo automatico",
    cancel_reason_duplicate_account: "Ho un altro account Aster",
    cancel_reason_placeholder_delivery_problems:
      "Quali messaggi non sono stati inviati o non sono arrivati?",
    cancel_reason_placeholder_payment_issue:
      "Cosa è andato storto con il pagamento?",
    cancel_reason_placeholder_no_auto_renew: "Come preferiresti pagare?",
    cancel_reason_placeholder_duplicate_account:
      "Perché tieni l'altro account?",
    cancel_reason_text_placeholder: "Vuoi aggiungere qualcosa? (facoltativo)",
    cancel_reason_placeholder_too_expensive:
      "Quale prezzo ti sarebbe sembrato giusto?",
    cancel_reason_placeholder_not_using:
      "Cosa lo avrebbe reso parte della tua routine?",
    cancel_reason_placeholder_missing_feature: "Di quale funzione hai bisogno?",
    cancel_reason_placeholder_switched_provider:
      "A quale servizio sei passato e cosa ti ha convinto?",
    cancel_reason_placeholder_bugs: "Quale problema ti ha colpito di più?",
    cancel_reason_placeholder_privacy_trust:
      "Che cosa ha fatto nascere questa preoccupazione?",
    cancel_reason_placeholder_just_testing: "Che cosa volevi scoprire?",
    cancel_reason_placeholder_other: "Che cosa ti ha portato ad annullare?",
    cancel_not_cancellable:
      "Questo abbonamento non può essere annullato nell'app. Contatta l'assistenza per annullarlo.",
    cancel_failed:
      "Il tuo piano non è stato annullato. La fatturazione non è cambiata, quindi puoi riprovare.",
    cancel_reason_continue: "Continua",
    cancel_impact_title: "Cosa cambia se annulli",
    cancel_impact_description:
      "Il tuo piano resta attivo fino al {{date}}. Dopodiché:",
    cancel_impact_description_nodate:
      "Alla fine del periodo di fatturazione attuale:",
    cancel_impact_loading: "Verifica di cosa cambia per il tuo account...",
    cancel_impact_unavailable:
      "Impossibile caricare i dettagli. Puoi comunque annullare.",
    cancel_impact_storage: "Lo spazio passa da {{current}} a {{after}}.",
    cancel_impact_storage_over:
      "Stai usando {{used}}, oltre quel limite. Finché lo superi, la posta in arrivo viene rifiutata e dopo 7 giorni viene rifiutata definitivamente.",
    cancel_impact_aliases:
      "{{count}} alias smettono di ricevere posta {{days}} giorni dopo.",
    cancel_impact_aliases_one:
      "{{count}} alias smette di ricevere posta {{days}} giorni dopo.",
    cancel_impact_domains: "{{count}} domini personalizzati vengono sospesi.",
    cancel_impact_domains_one:
      "{{count}} dominio personalizzato viene sospeso.",
    cancel_impact_catch_all: "L'indirizzo catch-all viene disattivato.",
    cancel_impact_templates: "{{count}} modelli email vengono disattivati.",
    cancel_impact_templates_one: "{{count}} modello email viene disattivato.",
    cancel_impact_signatures: "{{count}} firme vengono disattivate.",
    cancel_impact_signatures_one: "{{count}} firma viene disattivata.",
    cancel_impact_family:
      "{{count}} membri della famiglia passano a un periodo di tolleranza di {{days}} giorni.",
    cancel_impact_family_one:
      "{{count}} membro della famiglia passa a un periodo di tolleranza di {{days}} giorni.",
    cancel_impact_family_addresses:
      "{{count}} indirizzi famiglia riservati vengono liberati.",
    cancel_impact_family_addresses_one:
      "{{count}} indirizzo famiglia riservato viene liberato.",
    cancel_impact_features:
      "{{count}} funzionalità a pagamento vengono disattivate.",
    cancel_impact_features_one:
      "{{count}} funzionalità a pagamento viene disattivata.",
    cancel_impact_reactivate_hint:
      "Non viene eliminato nulla. Riattivando l'abbonamento si ripristina ciò che era disattivato, entro i limiti del nuovo piano.",
    cancel_impact_continue: "Continua con l'annullamento",
    cancel_offer_yearly_title: "Paga annualmente",
    cancel_offer_yearly_description:
      "Puoi mantenere il tuo piano e pagare meno con la fatturazione annuale.",
    cancel_offer_both_title: "Modi per pagare meno",
    cancel_offer_both_description:
      "Puoi pagare annualmente il tuo piano attuale oppure passare a un piano più economico e mantenere il tuo account.",
    cancel_offer_yearly_body:
      "Mantieni {{plan}} a {{price}} al mese con fatturazione annuale. Risparmi {{amount}} all'anno rispetto alla fatturazione mensile.",
    cancel_offer_yearly_heading: "{{plan}}, fatturazione annuale",
    cancel_offer_per_month: "al mese",
    cancel_offer_yearly_billed:
      "Addebito di {{total}} una volta all'anno. Risparmi {{amount}} rispetto alla fatturazione mensile.",
    cancel_offer_downgrade_detail:
      "Email, alias e impostazioni restano dove sono.",
    cancel_offer_save_badge: "Risparmia {{amount}}",
    cancel_offer_title: "Un piano più piccolo",
    cancel_offer_description:
      "Puoi passare a un piano più economico e mantenere il tuo account.",
    cancel_offer_body:
      "{{plan}} costa {{price}} al mese. La tua posta, i tuoi alias e le tue impostazioni restano al loro posto.",
    cancel_offer_switch: "Passa a {{plan}}",
    cancel_offer_hint:
      "Tutto ciò che supera i limiti del piano più piccolo viene disattivato come in caso di disdetta.",
    cancel_offer_continue: "Continua con la disdetta",
    cancel_now: "Annulla abbonamento",
    cancel_see_options: "Vedi le opzioni per mantenere il piano",
    public_cancel_title: "Annulla il tuo piano",
    public_cancel_description:
      "Per annullare un piano senza accedere, inserisci l'indirizzo dell'account. Riceverai un'email con un link di conferma.",
    public_cancel_address_label: "Indirizzo Aster Mail",
    public_cancel_submit: "Invia link di annullamento",
    public_cancel_done_title: "Controlla la posta in arrivo",
    public_cancel_done_body:
      "Se questo indirizzo ha un piano annullabile qui, un link di conferma viene inviato alla sua posta in arrivo e alla sua email di recupero. Apri il link entro 24 ore per completare l'annullamento.",
    public_cancel_store_note:
      "Se ti sei abbonato tramite Google Play o l'App Store, annulla nelle impostazioni degli abbonamenti di quello store.",
    public_cancel_invalid: "Inserisci un indirizzo valido.",
    public_cancel_error: "La richiesta non è andata a buon fine. Riprova.",
    public_cancel_rate_limited: "Troppe richieste. Riprova più tardi.",
    public_cancel_sign_in: "Accedi",
    public_cancel_reason_label: "Motivo dell'annullamento (facoltativo)",
    public_cancel_confirm_title: "Conferma l'annullamento",
    public_cancel_ends_on: "Il tuo piano {{plan}} termina il {{date}}.",
    public_cancel_ends_period:
      "Il tuo piano {{plan}} termina alla fine del periodo di fatturazione in corso.",
    public_cancel_confirm_note:
      "Fino ad allora mantieni tutte le funzioni e non ti verrà addebitato altro.",
    public_cancel_confirm_button: "Annulla il mio piano",
    public_cancel_keep: "Mantieni il piano",
    public_cancel_alternatives:
      "Per mettere in pausa il piano o passare a un prezzo più basso, accedi e apri Fatturazione.",
    public_cancel_confirmed_title: "Il tuo piano è annullato",
    public_cancel_confirmed_note:
      "Una conferma sta arrivando nella tua posta. Per mantenere il piano, accedi, apri Fatturazione e fai clic su Riattiva.",
    public_cancel_already_title: "Questo piano è già annullato",
    public_cancel_link_invalid_title: "Questo link non funziona più",
    public_cancel_link_invalid_body:
      "I link di annullamento funzionano una sola volta e scadono dopo 24 ore. Per un nuovo link, inserisci di nuovo il tuo indirizzo.",
    public_cancel_request_again: "Ottieni un nuovo link",
    pause_offer_title: "Metti in pausa il piano",
    pause_offer_description:
      "Prenditi una pausa fino a 3 mesi senza perdere nulla.",
    pause_offer_body:
      "Mantieni {{plan}} fino al {{date}}. Durante la pausa non ti viene addebitato nulla, il tuo account usa i limiti del piano gratuito e i tuoi indirizzi continuano a ricevere posta. Non viene eliminato nulla.",
    pause_offer_length_label: "Durata della pausa",
    pause_length_1: "1 mese",
    pause_length_2: "2 mesi",
    pause_length_3: "3 mesi",
    pause_offer_resume_on:
      "La fatturazione riprende automaticamente il {{date}}.",
    pause_offer_action: "Metti in pausa",
    pause_offer_scheduled_toast:
      "La pausa è programmata. La fatturazione riprende il {{date}}.",
    pause_offer_failed: "Impossibile mettere in pausa il piano. Riprova.",
    save_offer_title: "Un prezzo più basso",
    save_offer_description:
      "Puoi mantenere il tuo piano e pagare meno per un periodo.",
    save_offer_body:
      "Mantieni {{plan}} con il {{percent}}% di sconto sui prossimi {{count}} pagamenti mensili. Email, indirizzi e impostazioni restano come sono.",
    save_offer_body_one:
      "Mantieni {{plan}} con il {{percent}}% di sconto sul prossimo pagamento mensile. Email, indirizzi e impostazioni restano come sono.",
    save_offer_action: "Mantieni il piano con il {{percent}}% di sconto",
    save_offer_hint:
      "Al termine dello sconto, il piano si rinnova al prezzo normale. Questa offerta è disponibile una sola volta per account.",
    save_offer_applied_toast:
      "Lo sconto è attivo. Paghi il {{percent}}% in meno sui prossimi {{count}} pagamenti mensili.",
    save_offer_applied_toast_one:
      "Lo sconto è attivo. Paghi il {{percent}}% in meno sul prossimo pagamento mensile.",
    save_offer_failed: "Impossibile applicare lo sconto. Riprova.",
    pause_cancel_note:
      "Il tuo piano è in pausa, quindi l'annullamento ha effetto subito e la fatturazione non riprende.",
    pause_scheduled_title: "Pausa programmata",
    pause_scheduled_body:
      "Il tuo piano va in pausa il {{start}} e la fatturazione riprende il {{end}}. Fino ad allora non cambia nulla.",
    pause_active_title: "In pausa fino al {{date}}",
    pause_active_body:
      "Durante la pausa non ti viene addebitato nulla e il tuo account usa i limiti del piano gratuito. Posta, indirizzi e impostazioni restano invariati.",
    pause_resume_action: "Riprendi",
    pause_cancel_scheduled_action: "Annulla pausa",
    pause_resumed_toast: "Il tuo piano è di nuovo attivo.",
    pause_schedule_cleared_toast:
      "La pausa è stata annullata e il piano si rinnova come al solito.",
    pause_resume_failed: "Impossibile riprendere il piano. Riprova.",
    cancel_final_title: "Conferma annullamento",
    cancel_final_description:
      "Il tuo piano {{plan}} verrà annullato e termina il {{date}}. Fino ad allora mantieni l'accesso completo.",
    cancel_final_description_nodate:
      "Il tuo piano {{plan}} verrà annullato alla fine del periodo di fatturazione attuale. Fino ad allora mantieni l'accesso completo.",
    cancel_final_confirm: "Annulla il mio piano",
    cancel_confirm_title: "Annulla abbonamento",
    cancel_confirm_description:
      "Annullare il tuo abbonamento? Il tuo piano resta attivo fino alla fine del periodo di fatturazione corrente.",
    cancel_enter_password:
      "Inserisci la tua password per confermare l'annullamento:",
    cancel_password_placeholder: "Inserisci la tua password",
    cancel_confirm_button: "Annulla abbonamento",
    cancel_password_required:
      "La sua password conferma che desidera annullare.",
    cancel_password_error:
      "Impossibile annullare il tuo piano. Controlla la password e riprova. Il tuo piano e la fatturazione restano invariati.",
    credits: "Crediti",
    credits_description:
      "Guadagna crediti tramite referral, codici promozionali e carte regalo. I crediti possono essere applicati ai rinnovi del tuo piano.",
    credit_balance: "Saldo crediti",
    use_credits_for_renewals: "Usa i crediti per i rinnovi",
    use_credits_for_renewals_description:
      "Applica automaticamente il tuo saldo crediti ai rinnovi di piano e componenti aggiuntivi. Se il saldo non copre l'intero importo, il resto verrà addebitato sul tuo metodo di pagamento.",
    credits_toggle_updated: "Impostazioni crediti aggiornate",
    credits_toggle_failed:
      "Impossibile salvare questa impostazione. Riprova. Il valore precedente è ancora attivo.",
    credits_earn_first: "Guadagna crediti per attivare questa funzionalità",
    recent_transactions: "Transazioni recenti",
    view_all_transactions: "Visualizza tutto",
    no_credits_yet:
      "Nessun credito ancora. Guadagna crediti tramite referral o carte regalo.",
    credit_type_referral_reward: "Segnalazione",
    credit_type_referral_commission: "Commissione",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promozione",
    credit_type_renewal_deduction: "Rinnovo",
    credit_type_reversal: "Storno",
    credit_type_purchase: "Acquisto",
    top_up_credits: "Ricarica",
    checkout_abandon_confirm: "Annulla il pagamento",
    checkout_abandon_keep: "Continua a pagare",
    checkout_abandon_message:
      "La tua fattura viene annullata e non ti viene addebitato nulla. Puoi ricominciare quando vuoi.",
    checkout_abandon_title: "Vuoi annullare questo pagamento?",
    checkout_add_promo: "Aggiungi un codice promozionale",
    checkout_amount_due: "Importo da pagare",
    checkout_offer_switch_term:
      "Passa a {{term}} per avere il {{percent}}% di sconto",
    checkout_offer_switch_crypto:
      "Paga in cripto per avere il {{percent}}% di sconto",
    checkout_offer_switch_card:
      "Paga con carta per avere il {{percent}}% di sconto",
    checkout_offer_renewal:
      "{{offer_price}} al mese per {{months}} mesi, poi {{price}} al mese",
    checkout_card_details: "Dati della carta",
    checkout_full_features_title: "Funzioni di {{plan}}",
    checkout_leave_warning:
      "Hai un pagamento in corso. Se esci ora, il pagamento non verrà completato.",
    checkout_pay_amount: "Paga {{amount}}",
    checkout_review_title: "Controlla e paga",
    checkout_what_you_get: "Cosa ottieni",
    credits_method_card_note:
      "I crediti vengono aggiunti appena il pagamento va a buon fine.",
    credits_method_crypto_note:
      "Paga una volta in criptovaluta. I crediti vengono aggiunti quando il pagamento viene confermato sulla blockchain.",
    offer_modal_action: "Approfitta dell'offerta",
    offer_modal_badge: "{{percent}}% di sconto",
    new_domain_title: "Ti diamo il benvenuto su aster.me",
    new_domain_keep_title: "Il tuo indirizzo continua a funzionare",
    new_domain_move_title: "Passa gratis ad aster.me",
    new_domain_move_action: "Cambia il tuo indirizzo",
    new_domain_cx_title: "aster.cx resta tuo",
    new_domain_terms_title: "Termini di servizio aggiornati",
    new_domain_terms_action: "Leggi i termini",
    new_domain_support_title: "Sostieni il passaggio",
    offer_modal_dismiss: "Non ora",
    new_domain_intro:
      "aster.me è il nuovo dominio principale di Aster Mail. Puoi accedere da mail.aster.me o da app.astermail.org e vedere la stessa casella.",
    new_domain_keep_body:
      "Per {{address}} non cambia nulla. Puoi continuare a usarlo per inviare e ricevere posta, senza avvisare i tuoi contatti o aggiornare i tuoi account.",
    new_domain_move_body:
      "Il tuo nome è riservato a te. Puoi cambiare il tuo indirizzo principale in {{address}} una volta, con qualsiasi piano, e conservare quello precedente.",
    new_domain_move_body_any:
      "Puoi cambiare il tuo indirizzo principale in un nome disponibile su aster.me una volta, con qualsiasi piano, e conservare quello precedente.",
    new_domain_cx_body:
      "Il tuo account mantiene l’uso completo di aster.cx. Per i nuovi account, gli alias aster.cx richiedono un piano a pagamento.",
    new_domain_terms_body:
      "Aggiorniamo i nostri Termini di servizio insieme al nuovo sito web. I termini aggiornati riguardano tutti i prodotti e i domini di Aster, incluso aster.me.",
    new_domain_support_body:
      "Aster ha investito {{amount}} in questo dominio. Se vuoi sostenere Aster, scegli un piano a pagamento.",
    new_domain_support_paid:
      "Aster ha investito {{amount}} in questo dominio. Il tuo piano a pagamento sostiene questo lavoro. Grazie.",
    offer_modal_fine_print:
      "Il codice {{code}} si applica al pagamento. Un utilizzo per account.",
    offer_modal_first_year_note:
      "Fatturazione annuale. Paghi {{first}} per il primo anno. Al termine dello sconto, il piano si rinnova a {{price}} all'anno finché non lo annulli.",
    offer_modal_price_note: "Lo sconto si applica al pagamento.",
    offer_modal_subtitle: "Passa a {{plan}} a un prezzo più basso.",
    offer_modal_title: "Risparmia il {{percent}}% sul tuo piano",
    offer_upgrade_description: "Scegli un piano per usare il tuo sconto.",
    offer_upgrade_title: "La tua offerta ti aspetta",
    plan_cat_advanced_aliases: "Alias avanzati",
    plan_cat_contacts: "Contatti",
    plan_cat_general: "Generali",
    plan_cat_mail: "Posta",
    plan_cat_security: "Sicurezza",
    plan_cat_subscriptions: "Abbonamenti",
    plan_cat_support: "Assistenza",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Azioni multiple sugli alias",
    plan_f_alias_csv: "Esportazione degli alias in CSV",
    plan_f_alias_import: "Importazione degli alias",
    plan_f_alias_no_cooldown: "Nessuna attesa tra un alias e l'altro",
    plan_f_alias_pin: "Alias in evidenza",
    plan_f_alias_transfer: "Trasferimento degli alias",
    plan_f_allowlist: "Mittenti consentiti",
    plan_f_biometric: "Sblocco biometrico",
    plan_f_blocked_senders: "Mittenti bloccati",
    plan_f_contact_import: "Importazione dei contatti",
    plan_f_contact_sync: "Sincronizzazione dei contatti (CardDAV)",
    plan_f_contacts: "Contatti cifrati",
    plan_f_cross_platform: "App per web, computer, Android e iOS",
    plan_f_custom_categories: "Categorie della posta in arrivo personalizzate",
    plan_f_email_export: "Esportazione delle email",
    plan_f_email_import: "Importazione delle email",
    plan_f_expiration: "Email con scadenza",
    plan_f_folder_auto_clean: "Pulizia automatica delle cartelle",
    plan_f_folders: "Cartelle ed etichette",
    plan_f_sort_folders: "Ordina le cartelle dalla A alla Z",
    plan_f_key_management: "Gestione delle chiavi",
    plan_f_link_warnings: "Avvisi sui link sospetti",
    plan_f_one_click_unsub: "Annullamento dell'iscrizione con un clic",
    plan_f_password_emails: "Email protette da password",
    plan_f_pgp: "Cifratura PGP",
    plan_f_phishing: "Protezione dal phishing",
    plan_f_quick_alias_reply: "Risposta rapida da un alias",
    plan_f_scheduled_send: "Invio programmato",
    plan_f_snooze: "Posticipo delle email",
    plan_f_sub_categories: "Categorie di abbonamento",
    plan_f_sub_scanner: "Scanner degli abbonamenti",
    plan_f_vanguard_app_lock: "Blocco dell'app",
    plan_f_vanguard_lockdown_mode: "Modalità di isolamento",
    plan_f_wkd: "Web Key Directory",
    plan_tip_alias_bulk:
      "Attiva, disattiva o elimina molti alias in una volta sola.",
    plan_tip_alias_csv:
      "Esporta tutti gli alias, con le loro regole e il loro stato, in un file CSV.",
    plan_tip_alias_import:
      "Porta i tuoi alias da un altro provider in un solo passaggio.",
    plan_tip_alias_no_cooldown: "Crea alias uno dopo l'altro senza attese.",
    plan_tip_alias_pin: "Tieni in cima all'elenco gli alias che usi di più.",
    plan_tip_alias_transfer:
      "Sposta un alias in un altro account Aster di tua proprietà.",
    plan_tip_allowlist:
      "Fai passare mittenti specifici anche quando un filtro li bloccherebbe.",
    plan_tip_contact_sync:
      "Sincronizza i contatti con Contatti su macOS e iOS, DAVx5 su Android o qualsiasi client CardDAV. Richiede l'app complementare Aster Bridge sul tuo dispositivo.",
    plan_tip_custom_categories:
      "Crea le tue schede della posta in arrivo e decidi cosa arriva in ognuna.",
    plan_tip_email_export:
      "Scarica la tua posta in un archivio standard che puoi aprire ovunque.",
    plan_tip_email_import:
      "Porta la posta da un altro provider tramite IMAP, mantenendo le cartelle.",
    plan_tip_expiration:
      "Imposta una data dopo la quale l'email si elimina dalla vista del destinatario.",
    plan_tip_extra_alias_domains:
      "Crea alias su altri domini Aster, non solo su astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Crea alias su altri domini Aster, non solo su aster.me e astermail.org.",
    plan_tip_folder_auto_clean:
      "Elimina tutto ciò che supera il tempo che imposti, cartella per cartella.",
    plan_tip_sub_scanner:
      "Trova ogni newsletter e servizio a cui ti sei iscritto, poi annulla l'iscrizione da un unico posto.",
    plan_tip_vanguard_app_lock:
      "Richiedi il codice del dispositivo o i dati biometrici ogni volta che apri Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Blocca i contenuti remoti, i link esterni e i nuovi mittenti finché non la disattivi.",
    plan_tip_wkd:
      "Pubblica la tua chiave pubblica sul tuo dominio, così chiunque può trovarla e scriverti in modo cifrato.",
    stripe_secure_short: "Protetto da Stripe",
    upgrade_external_accounts_note:
      "Passa a un piano superiore per collegare più account esterni.",
    usage_external_accounts: "Account esterni",
    top_up_credits_description:
      "Aggiungi credito al tuo account. Il credito si applica automaticamente ai rinnovi del piano.",
    credit_packages_loading: "Caricamento dei pacchetti...",
    credit_packages_failed: "Impossibile caricare i pacchetti di crediti.",
    credit_package_bonus: "+{{ bonus }} in omaggio",
    credit_package_total: "{{ total }} in totale",
    buy_credits: "Acquista credito",
    buy_credits_crypto: "Paga con criptovaluta",
    buying_credits: "Reindirizzamento...",
    credit_purchase_error: "Impossibile avviare il pagamento. Riprova.",
    credit_pay_card: "Carta",
    credit_pay_crypto: "Criptovaluta",
    credits_added_to_account: "Il credito è stato aggiunto al tuo account.",
    in_credits: "di credito",
    credit_transactions: "Transazioni crediti",
    referral_program: "Programma referral",
    referral_program_description:
      "Invita un amico su Aster Mail. Ricevete entrambi {{ amount }} di spazio in più quando inizia a usare il suo account.",
    your_referral_link: "Il tuo link referral",
    copy_link: "Copia link",
    link_copied: "Link copiato negli appunti",
    total_referrals: "Referral totali",
    pending_referrals: "In attesa",
    completed_referrals: "Completati",
    credits_earned: "Crediti guadagnati",
    referral_not_eligible: "I referral non sono disponibili al momento.",
    referral_not_eligible_description: "Riprova più tardi.",
    referral_loading: "Caricamento informazioni referral...",
    referral_history: "Cronologia referral",
    no_referrals_yet:
      "Nessun invito per ora. Condividi il tuo link per iniziare.",
    referral_status_pending: "In attesa",
    referral_status_completed: "Completato",
    referral_reward_info:
      "Tu e il tuo amico ricevete {{ amount }} di spazio in più a testa. Lo spazio arriva quando usa il suo account da qualche giorno e resta sul tuo account finché continua a usare Aster Mail.",
    referral_commission_info:
      "Guadagni il {{ percent }}% di ogni pagamento dei tuoi referral, finché restano abbonati.",
    referral_max_credits: "Guadagno massimo: {{ value }} all'anno",
    referral_gauge_earned_label: "Guadagnato",
    total_earned: "Totale guadagnato",
    affiliate_program: "Programma di affiliazione",
    partner_headline: "Guadagna dal 20 al 30% su ogni vendita",
    partner_description:
      "Se gestisci un sito di recensioni, un blog, un canale o un'agenzia, richiedi una commissione in denaro al posto del credito sull'account. La ricevi su ogni pagamento web di un abbonato che hai invitato, finché resta abbonato.",
    partner_apply: "Candidati per guadagnare di più",
    partner_contact_higher: "Chiedi tariffe più alte",
    partner_contact: "Contattaci",
    partner_contact_subject: "Programma di affiliazione",
    partner_pending_title: "La tua candidatura è in revisione",
    partner_pending_description:
      "Hai inviato la candidatura il {{ date }}. Rispondiamo via email all'indirizzo indicato nella candidatura.",
    partner_apply_title: "Candidati al programma di affiliazione",
    partner_apply_description:
      "Parlaci della tua azienda e di come intendi presentare Aster.",
    partner_field_company: "Azienda",
    partner_field_website: "Sito web",
    partner_field_contact_name: "Il tuo nome",
    partner_field_contact_email: "Indirizzo email",
    partner_field_site_type: "Che cosa gestisci",
    partner_field_audience: "Visitatori o follower al mese",
    partner_field_commission: "Tasso di commissione",
    partner_field_plan: "Come intendi promuovere Aster",
    partner_company_placeholder: "Recensioni Esempio",
    partner_contact_name_placeholder: "Andrea Rossi",
    partner_plan_placeholder:
      "Aggiungerò Aster alla mia guida alle email private e lo recensirò in un video.",
    partner_site_type_review_site: "Sito di recensioni o confronti",
    partner_site_type_blog: "Blog o pubblicazione",
    partner_site_type_video: "Canale video o social",
    partner_site_type_agency: "Agenzia o consulenza",
    partner_site_type_other: "Altro",
    partner_audience_under_10k: "Meno di 10.000",
    partner_audience_10k_100k: "Da 10.000 a 100.000",
    partner_audience_100k_1m: "Da 100.000 a 1 milione",
    partner_audience_over_1m: "Oltre 1 milione",
    partner_commission_20: "20%",
    partner_commission_30: "30%",
    partner_commission_higher: "Oltre il 30%",
    partner_choose: "Scegli un'opzione",
    partner_higher_rate_hint:
      "Nel tuo piano, indica il tasso che desideri e il pubblico che puoi raggiungere.",
    device_type_desktop: "Desktop",
    device_type_mobile: "Dispositivo mobile",
    device_type_web: "Browser web",
    partner_plan_hint:
      "Includi le pagine, le liste o i video in cui apparirebbe Aster.",
    partner_apply_note:
      "Usiamo questi dati solo per valutare la tua candidatura. La commissione ha un limite di 5.000 $ per mese solare e i partner devono dichiarare di riceverla ovunque promuovano Aster.",
    partner_send: "Invia candidatura",
    partner_sent: "Candidatura inviata",
    partner_error_company: "Inserisci il nome della tua azienda.",
    partner_error_website:
      "Inserisci un indirizzo web completo, ad esempio example.com.",
    partner_error_contact_name: "Inserisci il tuo nome.",
    partner_error_choice: "Scegli un'opzione.",
    partner_error_plan: "Descrivi il tuo piano con almeno 20 caratteri.",
    partner_error_rate_limited:
      "Hai raggiunto il limite di candidature per oggi. Riprova domani.",
    partner_error_send:
      "La candidatura non è stata inviata. Riprova o scrivi a hello@astermail.org.",
    affiliate_status_title: "Stato di partner affiliato",
    affiliate_status_description:
      "Sei iscritto al Programma Affiliati di Aster Mail e guadagni il {{ percent }}% di commissione su ogni pagamento effettuato dagli abbonati che hai segnalato, finché restano abbonati.",
    affiliate_commission_rate: "Tasso di commissione",
    affiliate_total_earned: "Totale guadagnato",
    affiliate_amount_owed: "Importo dovuto",
    affiliate_paid_out: "Pagato",
    affiliate_brand_badge: "Affiliato del brand",
    affiliate_your_link_label: "Il tuo link di affiliazione",
    affiliate_lifetime_cap: "Limite massimo guadagni mensile: {{ value }}",
    affiliate_cap_resets_in: "Si azzera tra {{ days }} giorni",
    affiliate_info_hint_cap_title: "Limite massimo di guadagni mensili",
    affiliate_info_hint_cap:
      "Le commissioni di affiliazione sono limitate a {{ value }} per mese solare. Una volta raggiunto il limite, non si accumulano ulteriori commissioni finché non si azzera automaticamente all'inizio del mese successivo, tra {{ days }} giorni.",
    affiliate_info_hint_paid_out_title: "Pagato",
    affiliate_info_hint_paid_out:
      "L'importo totale della commissione già pagato tramite tutte le richieste di pagamento completate. Questo valore non si azzera ogni mese.",
    affiliate_info_hint_owed_title: "Importo dovuto",
    affiliate_info_hint_owed:
      "Il tuo saldo commissioni non pagato attuale. È l'importo disponibile da richiedere come prossimo pagamento e si accumula finché non ne richiedi uno.",
    affiliate_info_title: "Termini del programma",
    affiliate_info_step_commission:
      "La commissione viene maturata al {{ percent }}% sull'importo pagato dall'abbonato, al netto di imposte e commissioni applicabili. È ricorrente: guadagni una commissione su ogni pagamento di rinnovo effettuato da un abbonato segnalato finché resta abbonato, non solo sul suo primo pagamento.",
    affiliate_info_step_cap:
      "I guadagni totali sono limitati a {{ value }} per mese solare per affiliato del marchio. Il limite si azzera automaticamente all'inizio di ogni mese e non matura ulteriore commissione una volta raggiunto il limite mensile.",
    affiliate_info_step_payout:
      "Per richiedere un pagamento è necessario un saldo minimo disponibile di 5 $. Le richieste di pagamento vengono esaminate manualmente dal nostro team e, una volta approvate, generalmente elaborate entro 3-5 giorni lavorativi.",
    affiliate_info_step_disclosure:
      "Gli affiliati del marchio sono tenuti a dichiarare chiaramente il proprio rapporto di affiliazione con Aster Mail ovunque il programma venga promosso, in conformità con le normative applicabili sulla divulgazione pubblicitaria.",
    affiliate_info_step_tax:
      "Sei l'unico responsabile della dichiarazione e del versamento di eventuali imposte dovute sui guadagni da affiliazione nella tua giurisdizione.",
    affiliate_info_step_tax_reporting:
      "Se i tuoi guadagni totali da commissioni raggiungono $2.000 o più in un anno solare, siamo tenuti a segnalare i tuoi guadagni all'autorità fiscale competente. Per farlo, avremo bisogno di un modulo W-9 (per le persone statunitensi) o W-8BEN (per le persone non statunitensi) compilato e archiviato, e ulteriori pagamenti saranno sospesi finché non lo riceviamo. Se non viene fornito un modulo valido, la legge fiscale potrebbe richiederci di trattenere una parte dei pagamenti futuri. Ti contatteremo direttamente se questo ti riguarda.",
    affiliate_info_step_account_binding:
      "Lo stato di affiliato e partner del marchio è collegato esclusivamente a un unico account Aster Mail. Non può essere concesso, trasferito o duplicato su più account appartenenti alla stessa persona o entità.",
    affiliate_info_footer_note:
      "Questi termini decorrono dalla data di iscrizione e possono essere aggiornati periodicamente. Se apportiamo una modifica sostanziale che influisce sulla tua percentuale di commissione, sul limite mensile o sulle condizioni di pagamento, te ne informeremo direttamente (nell'app o via e-mail) prima che entri in vigore. La partecipazione continuativa dopo tale comunicazione costituisce accettazione della modifica.",
    affiliate_payout_processing_note:
      "I pagamenti vengono controllati manualmente e in genere elaborati entro 3-5 giorni lavorativi.",
    affiliate_payout_email_subject: "Richiesta di pagamento affiliato",
    affiliate_payout_instructions:
      "Richiedi il pagamento qui sotto: apriremo per te un'email precompilata a hello@astermail.org.",
    affiliate_copy_template: "Richiedi pagamento",
    affiliate_template_copied: "Richiesta di pagamento creata",
    affiliate_payout_email_body:
      "Ciao,\n\nVorrei richiedere il mio pagamento di affiliazione.\n\nID richiesta: {{ request_id }}\nTasso di commissione: {{ commission_percent }}%\nTotale guadagnato: {{ total_earned }}\nGià pagato: {{ total_paid_out }}\nImporto dovuto: {{ outstanding }}\n\nFatemi sapere i prossimi passi.\n\nGrazie",
    affiliate_nothing_owed:
      "Non hai ancora nessun pagamento in sospeso da richiedere.",
    affiliate_payout_request_failed:
      "Impossibile creare la richiesta di pagamento. Riprova.",
    affiliate_email_link_button: "Invia link via email",
    affiliate_payout_amount_label: "Importo da richiedere",
    affiliate_payout_amount_max: "Massimo",
    affiliate_payout_amount_invalid:
      "Inserisci un importo valido da richiedere.",
    affiliate_payout_amount_exceeds: "L'importo supera il saldo disponibile.",
    affiliate_payout_amount_below_minimum:
      "L'importo minimo di pagamento è di 5 $.",
    affiliate_learn_more_irs_confirm_title: "Lasciare Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "Stai per andare al sito web dell'IRS (irs.gov) in una nuova scheda.",
    affiliate_payout_history_title: "Cronologia pagamenti",
    affiliate_payout_history_empty: "Nessuna richiesta di pagamento finora.",
    affiliate_payout_status_pending: "In sospeso",
    affiliate_payout_status_accepted: "Pagato",
    affiliate_payout_status_rejected: "Rifiutato",
    affiliate_payout_requested_on: "Richiesto il {{ date }}",
    billing_address: "Indirizzo di fatturazione",
    billing_address_description:
      "Aggiungi i tuoi dati di fatturazione per farli apparire sulle fatture.",
    company_name: "Nome azienda",
    vat_number: "Partita IVA",
    address_line1: "Indirizzo riga 1",
    address_line2: "Indirizzo riga 2",
    city: "Città",
    state_province: "Stato / Provincia",
    postal_code: "Codice postale",
    country: "Paese",
    save_address: "Salva indirizzo",
    address_saved: "Indirizzo di fatturazione salvato",
    address_save_failed:
      "Impossibile salvare l'indirizzo di fatturazione. Riprova. L'indirizzo precedente è ancora salvato.",
    saving: "Salvataggio...",
    redeem: "Riscatta",
    redeeming: "Riscatto...",
    data_export: "Esporta i tuoi dati",
    data_export_description:
      "Scarica una copia di tutti i tuoi dati, incluse email, contatti e impostazioni.",
    request_export: "Richiedi esportazione",
    requesting_export: "Richiesta...",
    export_requested:
      "Esportazione richiesta. Riceverai un'email quando sarà pronta.",
    export_ready: "La tua esportazione è pronta per il download.",
    export_processing: "L'esportazione è in preparazione...",
    download_export: "Scarica",
    export_failed:
      "Impossibile avviare l'esportazione. Riprova. La tua posta non è cambiata.",
    biennial: "Biennale",
    all_star_features: "Tutto di Star, più:",
    all_nova_features: "Tutto di Nova, più:",
    current_plan: "Piano attuale",
    free: "Gratuito",
    available_plans: "Piani disponibili",
    current: "Attuale",
    manage_payment: "Gestisci pagamento",
    reactivate: "Riattiva",
    cancel_plan: "Annulla piano",
    billing_history: "Cronologia fatturazione",
    billing_status_active: "Attivo",
    billing_status_renews: "Si rinnova il {{date}}",
    billing_status_pauses: "In pausa dal {{date}}",
    billing_status_lifetime: "A vita",
    billing_lifetime_note:
      "Questo piano non si rinnova mai e non lo paghi mai più. Per modificarlo, contatta l'assistenza Aster.",
    billing_status_ending: "Termina il {{date}}",
    billing_status_attention: "Il pagamento richiede attenzione",
    billing_member_since: "Membro dal {{date}}",
    billing_keep_title: "Mantieni il tuo piano",
    billing_payment_method: "Metodo di pagamento",
    billing_switch_yearly_subtitle:
      "{{monthly}}/mese, fatturato {{yearly}} all'anno",
    billing_save_amount: "Risparmia {{amount}}",
    billing_term_heading: "Periodo di fatturazione",
    billing_pay_yearly: "Paga annualmente",
    billing_pay_monthly: "Paga mensilmente",
    billing_billed_yearly_total: "Fatturato {{amount}} all'anno",
    billing_billed_monthly: "Fatturato ogni mese",
    billing_save_percent: "Risparmia il {{percent}}%",
    billing_select_plan_hint: "Seleziona un piano per continuare",
    billing_addon_active: "Attivo",
    billing_addon_ending: "In scadenza",
    billing_addon_ends: "Termina il {{date}}",
    billing_add_storage_summary: "Aggiungi {{size}} di spazio",
    billing_storage_status_ok: "Spazio più che sufficiente",
    billing_storage_status_near: "Quasi pieno",
    billing_storage_status_full: "Azione richiesta",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note: "Annulla quando vuoi. La tua posta resta tua.",
    billing_thanks_title: "Grazie per sostenere Aster",
    billing_thanks_body:
      "Il tuo sostegno aiuta un piccolo team a continuare a costruire Aster.",
    billing_thanks_free_title: "Grazie per usare Aster",
    billing_thanks_free_body:
      "Un piccolo team costruisce Aster con cura. Passa a un piano superiore quando ti servono più spazio, alias o domini personalizzati.",
    billing_addons_subtitle: "Più spazio, stesso piano",
    billing_support_subtitle: "Invia un messaggio al team",
    billing_upsell_title: "Ottieni di più con {{name}}",
    billing_upsell_price: "Da {{price}} al mese, fatturato annualmente",
    billing_advantages_title_paid: "Cosa include il tuo piano",
    billing_advantages_title_free: "Cosa ottieni con {{name}}",
    billing_see_all_features: "Vedi tutte le funzioni di {{name}}",
    billing_compare_all_plans_subtitle:
      "Piani individuali e famiglia, mensili o annuali",
    billing_usage_upgrade_hint: "Passa a un piano superiore per più spazio",
    usage_in_use: "{{current}} in uso",
    billing_credits_subtitle: "Saldo e ricariche",
    billing_academic_subtitle: "Risparmia con un'email universitaria",
    billing_history_empty:
      "Nessuna fattura ancora. I tuoi pagamenti compariranno qui dopo il primo addebito.",
    billing_invoice_count: "{{count}} fatture",
    billing_invoice_count_one: "{{count}} fattura",
    billing_invoice_count_other: "{{count}} fatture",
    billing_addons_active_count: "{{count}} attivi",
    billing_addons_active_count_one: "{{count}} attivo",
    billing_addons_active_count_other: "{{count}} attivi",
    academic_status_none: "Non richiesto",
    academic_status_pending: "In attesa di verifica",
    academic_status_verified: "Verificato",
    billing_plan_heading: "Piano",
    billing_hide_plans: "Nascondi piani",
    billing_cancel_notice_title: "Il tuo piano verrà annullato",
    billing_cancel_notice_body:
      "Il tuo piano termina il {{date}}. Dopo questa data, il tuo account passerà al piano gratuito.",
    billing_renewals_heading: "Rinnovi",
    billing_amount: "Importo",
    billing_desc_payment_failed: "Pagamento non riuscito",
    billing_desc_refund_processed: "Rimborso elaborato",
    billing_desc_payment_disputed: "Pagamento contestato: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, durata di {{months}} mesi, pagato con {{currency}} su {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, durata di {{months}} mesi, accreditato in {{currency}} su {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, durata di {{months}} mesi, prepagato in criptovaluta",
    credit_desc_applied_invoice: "Applicato a una fattura",
    credit_desc_applied_storage:
      "Applicato a un componente aggiuntivo di archiviazione",
    credit_desc_applied_subscription_checkout:
      "Applicato all'acquisto di un abbonamento",
    credit_desc_applied_subscription_payment:
      "Applicato al pagamento di un abbonamento",
    credit_desc_returned_checkout_not_started:
      "Restituito perché il pagamento non è potuto iniziare",
    credit_desc_returned_checkout_incomplete:
      "Restituito perché il pagamento non è stato completato",
    credit_desc_returned_payment_failed:
      "Restituito perché il pagamento differito non è riuscito",
    credit_desc_reversed_invoice_voided:
      "Annullato perché la fattura è stata annullata",
    credit_desc_reversed_refunded:
      "Annullato perché l'acquisto è stato rimborsato o contestato",
    credit_desc_referral_commission:
      "Commissione di segnalazione per l'abbonamento di un amico",
    credit_desc_reversal_crypto_overpayment:
      "Annullamento di un credito per pagamento cripto in eccesso",
    credit_desc_reversal_prepaid_residual:
      "Annullamento di un credito per cambio di piano prepagato",
    credit_desc_unused_prepaid:
      "Tempo prepagato non utilizzato del piano precedente",
    credit_desc_purchased: "Acquisto di {{amount}} in crediti",
    credit_desc_referral_reversed:
      "Commissione di segnalazione annullata: {{reason}}",
    credit_desc_install_bonus: "Bonus di installazione per l'app desktop",
    credit_desc_crypto_overpayment:
      "Credito per pagamento in eccesso in {{currency}} su {{chain}}",
    storage_limit_exceeded: "Il suo spazio di archiviazione è pieno.",
    storage_limit_description:
      "La nuova posta è in pausa finché non libera spazio. Per ricevere di nuovo posta, elimini alcune email o passi a un piano superiore. La sua posta esistente è al sicuro.",
    cancel_subscription: "Annulla abbonamento",
    cancel_subscription_description:
      "Il tuo abbonamento resta attivo fino alla fine del periodo di fatturazione corrente. Dopodiché, il tuo account passerà al piano gratuito.",
    keep_plan: "Mantieni piano",
    cancelling: "Annullamento...",
    continue_to_checkout: "Procedi al pagamento",
    redirect_payment_description:
      "Verrai reindirizzato al nostro fornitore di pagamento sicuro per completare l'acquisto.",
    billing_unavailable:
      "I pagamenti non sono disponibili al momento. Riprova tra qualche minuto.",
    checkout_rate_limited: "Troppi tentativi. Attendi un minuto, poi riprova.",
    checkout_already_active:
      "Hai già un abbonamento attivo. Aggiorna la pagina per vederlo.",
    checkout_session_mismatch:
      "La tua sessione è iniziata su una rete o un browser diverso. Esci, accedi di nuovo e riprova.",
    checkout_family_group_member:
      "Fai già parte di un gruppo famiglia. Esci dal gruppo prima di crearne uno nuovo.",
    checkout_family_plan_active:
      "Il tuo piano famiglia è già attivo. Aggiorna la pagina per vederlo.",
    checkout_crypto_open_invoice_limit:
      "Hai troppe fatture crypto aperte. Completane o annullane una, poi riprova.",
    checkout_crypto_active_card:
      "Annulla l'abbonamento con carta prima di pagare in crypto.",
    checkout_unpaid_subscription:
      "La tua ultima fattura non è stata pagata. Saldala in Impostazioni, Fatturazione, poi riprova.",
    checkout_pending_cancellation:
      "Il tuo abbonamento è impostato per essere annullato. Riattiva il rinnovo prima di cambiare piano.",
    checkout_duplicate_subscription:
      "Hai già questo abbonamento. Aggiorna la pagina per vederlo.",
    checkout_provider_unreachable:
      "Il nostro fornitore di pagamenti non risponde. Attendi un minuto, poi riprova. Non è stato addebitato nulla.",
    checkout_sca_required:
      "La tua banca deve confermare questo pagamento. Segui le indicazioni della banca, poi riprova.",
    checkout_card_declined:
      "La tua banca ha rifiutato la carta. Usa un'altra carta oppure contatta la banca.",
    checkout_collection_failed:
      "Impossibile incassare il pagamento. Aggiorna il metodo di pagamento in Impostazioni, Fatturazione, poi riprova.",
    plan_not_available:
      "Questo piano non è disponibile per l'acquisto in questo momento. Scegli un altro piano o riprova più tardi.",
    failed_checkout:
      "Impossibile aprire il pagamento. Riprova. La fatturazione non è cambiata.",
    failed_billing_portal:
      "Impossibile aprire il portale di fatturazione. Riprova. Il tuo piano non è cambiato.",
    subscription_cancelled:
      "Abbonamento annullato. Resta attivo fino alla fine del periodo di fatturazione.",
    failed_cancel_subscription:
      "Impossibile annullare l'abbonamento. Riprova. Il tuo piano è ancora attivo.",
    subscription_reactivated: "Abbonamento riattivato",
    failed_reactivate: "Impossibile riattivare il tuo piano. Riprova.",
    daily: "Giornaliero",
    weekly: "Settimanale",
    biweekly: "Bisettimanale",
    monthly: "Mensile",
    unlimited: "Illimitato",
    test_notification: "Notifica di test",
    test_notification_body: "Questa è una notifica di test da Aster Mail",
    five_minutes: "5 minuti",
    fifteen_minutes: "15 minuti",
    thirty_minutes: "30 minuti",
    one_hour: "1 ora",
    two_hours: "2 ore",
    four_hours: "4 ore",
    eight_hours: "8 ore",
    five_keys: "5 chiavi",
    ten_keys: "10 chiavi",
    twenty_five_keys: "25 chiavi",
    auto_lock_after: "Blocco automatico dopo {{duration}} di inattività",
    hours: "{{count}} ore",
    hours_one: "{{count}} ora",
    days: "{{count}} giorni",
    days_one: "{{count}} giorno",
    failed_get_auth_data: "Impossibile caricare i dati di accesso. Riprova.",
    downgrade: "Declassa",
    upgrade_to: "Aggiorna a {{name}}",
    get_plan: "Scegli {{name}}",
    save_percent: "Risparmia {{percent}}%",
    downgrade_to: "Declassa a {{name}}",
    payment: "Pagamento",
    cancels: "Si annulla",
    renews: "Si rinnova",
    your_feedback: "Invia feedback",
    feedback_placeholder: "Descrivi la tua idea o il problema che hai trovato",
    feedback_not_encrypted:
      "Il feedback non è crittografato end-to-end, quindi non includere password, codici di recupero o altre informazioni private.",
    feedback_support_notice:
      "Questo modulo è per feedback, idee e segnalazioni di bug. Per domande o assistenza con il tuo account, scrivi invece al team di assistenza all'indirizzo {{ email }}.",
    feedback_intro:
      "Condividi un'idea, segnala un bug o di' al team di Aster cosa ne pensi. Il feedback non apre una richiesta di assistenza, quindi per ricevere aiuto o una risposta contatta l'assistenza.",
    support_intro:
      "Per ricevere aiuto con il tuo account, la fatturazione o un problema che non riesci a risolvere, scrivi al team di assistenza.",
    support_email_label: "Scrivi all'assistenza",
    support_help_label: "Centro assistenza",
    support_help_desc: "Trova guide e risposte alle domande frequenti.",
    support_status_label: "Stato del servizio",
    support_status_desc:
      "Verifica se Aster Mail ha un'interruzione del servizio.",
    support_security_label: "Segnala un problema di sicurezza",
    sending: "Invio...",
    send_feedback_button: "Invia feedback",
    thank_you_feedback: "Grazie per il tuo feedback!",
    feedback_category_general: "Feedback",
    feedback_category_idea: "Idea",
    feedback_category_bug: "Bug",
    too_many_requests:
      "Lo sta facendo troppo velocemente. Attenda un momento e riprovi.",
    please_log_in_feedback: "Per inviare un feedback, acceda.",
    failed_send_feedback: "Impossibile inviare il feedback. Riprova.",
    other_ways_to_reach: "Contatta l'assistenza",
    reset_to_defaults: "Ripristina ai valori predefiniti",
    section_reset: "Sezione ripristinata ai valori predefiniti",
    reset_all_confirm:
      "Ripristinare tutte le impostazioni ai valori predefiniti?",
    reset_section_confirm: "Ripristinare questa sezione?",
    reset_all_type_confirm:
      "Questa azione ripristina tutte le tue preferenze. Digita RESET per confermare.",
    type_to_confirm: "Digita {{text}} per confermare.",
    confirm_reset: "Conferma ripristino",
    delete_account_title: "Elimina account",
    delete_account_permanent:
      "Questa azione è permanente e non può essere annullata",
    delete_account_description:
      "Tutte le tue email, cartelle, contatti e chiavi di crittografia verranno eliminati definitivamente. Non potrai recuperare nessun dato associato a questo account.",
    type_delete_confirm: "Per confermare l'eliminazione, digita",
    type_to_confirm_placeholder: "Digita per confermare",
    enter_password_confirm: "Inserisci la tua password per confermare:",
    verifying_credentials: "Verifica credenziali...",
    failed_verify_credentials:
      "Password errata. Riprova. Il tuo account non è cambiato.",
    deleting_account: "Eliminazione account...",
    failed_delete_account:
      "Impossibile eliminare il tuo account. Controlla la password e riprova. Il tuo account resta invariato.",
    error_deleting_account:
      "Impossibile eliminare il tuo account. Riprova tra poco. Se il problema persiste, contatta hello@astermail.org.",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "Esportazione MBOX o EML",
    icloud_import: "iCloud Mail",
    icloud_import_description: "Esportazione MBOX o EML",
    manual_import: "Importazione manuale",
    manual_import_description: "Carica file MBOX, EML o PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Elimina firma",
    delete_signature_message:
      "Eliminare questa firma? Questa azione non può essere annullata.",
    delete_template_title: "Elimina modello",
    delete_template_message:
      "Eliminare questo modello? Questa azione non può essere annullata.",
    password_label: "Password",
    two_factor_code_label: "Codice a due fattori",
    type_delete_to_confirm: "Digita {word} per confermare",
    deleting_label: "Eliminazione...",
    delete_account_button: "Elimina account",
    alias_is_available: "Questo alias è disponibile.",
    alias_not_available: "Questo alias non è disponibile.",
    checking_availability: "Verifica disponibilità...",
    domain_promo_title: "Usa il tuo dominio personalizzato",
    domain_promo_subtitle:
      "Collega il tuo dominio per inviare e ricevere email con il tuo indirizzo personalizzato",
    domain_purchase_banner_title: "Ottieni il tuo dominio email",
    domain_purchase_banner_subtitle:
      "Cerca, acquista e inizia a ricevere email in pochi secondi. Il DNS viene configurato per te.",
    domain_purchase_banner_cta: "Acquista un dominio",
    domain_purchase_title: "Acquista un dominio",
    domain_purchase_search_placeholder: "Cerca un nome di dominio",
    domain_purchase_per_year: "{{price}}/anno",
    domain_purchase_term_total: "{{price}} in totale",
    domain_purchase_how_heading: "Come funziona",
    domain_purchase_spec_heading: "Dettagli del dominio",
    domain_purchase_spec_registrar_value: "NameSilo, accreditato ICANN",
    domain_purchase_spec_transfer: "Blocco del trasferimento",
    domain_purchase_spec_transfer_value:
      "60 giorni dopo la registrazione, secondo le regole ICANN",
    domain_purchase_spec_records: "Record DNS che puoi aggiungere",
    domain_purchase_spec_setup: "Tempo di configurazione",
    domain_purchase_spec_setup_value: "Circa un minuto dopo il pagamento",
    domain_purchase_after_heading: "Dopo il pagamento",
    domain_purchase_how_search_title: "Cerca un nome",
    domain_purchase_how_search_desc:
      "Aster controlla ogni estensione in vendita e mostra il prezzo del primo anno e quello di rinnovo per ciascuna.",
    domain_purchase_how_pay_title: "Paga in sicurezza",
    domain_purchase_how_pay_desc:
      "Scegli da 1 a 3 anni e paga su una pagina di pagamento Stripe. Vedi il prezzo di rinnovo prima di pagare.",
    domain_purchase_how_live_title: "Inizia a usarlo",
    domain_purchase_how_live_desc:
      "Aster registra il dominio, aggiunge i record DNS per la posta e lo rende pronto per nuovi indirizzi in circa un minuto.",
    domain_purchase_faq_heading: "Domande frequenti",
    domain_purchase_faq_registrar_q: "Dove viene registrato il dominio?",
    domain_purchase_faq_registrar_a:
      "Aster lo registra per te tramite NameSilo, un registrar accreditato ICANN. Per trasferirlo in seguito a un altro registrar, contatta l'assistenza. L'ICANN blocca le nuove registrazioni per i primi 60 giorni.",
    domain_purchase_faq_renew_q: "Come funziona il rinnovo?",
    domain_purchase_faq_renew_a:
      "Con il rinnovo automatico attivo, Aster ti invia il prezzo via email, poi addebita la carta salvata 30 giorni prima della scadenza del dominio. Puoi disattivarlo e rinnovare il dominio tu stesso.",
    domain_purchase_faq_web_q: "Posso usare il dominio per un sito web?",
    domain_purchase_faq_web_a:
      "Sì. Nella gestione DNS puoi indirizzare il dominio a un sito web o aggiungere qualsiasi altro record.",
    domain_purchase_faq_refund_q: "Posso ottenere un rimborso?",
    domain_purchase_faq_refund_a:
      "Le registrazioni sono definitive una volta creato il dominio. Se il dominio diventa non disponibile prima che Aster lo registri, il pagamento viene rimborsato automaticamente.",
    domain_purchase_faq_own_q: "Hai già un dominio?",
    domain_purchase_faq_own_a:
      "Aggiungilo in Impostazioni, sotto Domini. Aster ti mostra i record DNS da aggiungere presso il tuo registrar attuale.",
    domain_purchase_taken: "Non disponibile",
    domain_purchase_unchecked: "Non verificato",
    domain_purchase_unchecked_hint:
      "Al momento non è possibile verificare questo dominio. Riprova più tardi.",
    domain_purchase_no_results: "Nessun dominio disponibile trovato",
    domain_purchase_renews_at: "Si rinnova a {{price}}/anno",
    domain_purchase_years: "Periodo di registrazione",
    domain_purchase_search_hint:
      "Inserisci un nome o un dominio completo, ad esempio tuonome.it.",
    domain_purchase_status_available: "Disponibile",
    domain_purchase_taken_note:
      "Questo dominio è già registrato. Prova una delle estensioni qui sotto.",
    domain_purchase_not_offered: "Non offerto",
    domain_purchase_tld_not_offered:
      "Aster non vende domini .{{tld}}. Prova una delle estensioni qui sotto.",
    domain_purchase_first_year: "Primo anno",
    domain_purchase_first_year_then: "Primo anno, poi {{price}} all'anno",
    domain_purchase_per_year_note: "All'anno",
    domain_purchase_col_domain: "Dominio",
    domain_purchase_col_renewal: "Rinnovo",
    domain_purchase_select: "Seleziona",
    domain_purchase_select_domain: "Seleziona {{domain}}",
    domain_purchase_other_endings: "Altre estensioni",
    domain_purchase_no_results_hint:
      "Prova un'altra parola o un nome più corto.",
    domain_purchase_included_privacy_desc:
      "Il tuo nome e i tuoi contatti restano fuori dal record WHOIS pubblico, dove il registro lo consente.",
    domain_purchase_included_dns_desc:
      "Aster aggiunge per te tutti i record DNS per la posta.",
    domain_purchase_included_addresses_title: "Indirizzi sul tuo dominio",
    domain_purchase_included_addresses_desc:
      "Crea indirizzi sul dominio. Rientrano nel limite di indirizzi del tuo piano.",
    domain_purchase_renewal_heading: "Rinnovo",
    domain_purchase_included_renewal_desc:
      "Rinnova automaticamente, oppure rinnova tu il dominio prima della scadenza.",
    domain_purchase_renews_on:
      "Scade il {{date}}. Si rinnova automaticamente a {{price}} all'anno.",
    domain_purchase_expires_on_many:
      "Questi domini scadono il {{date}}. Per conservarli, rinnovali prima di allora per un totale di {{price}} all'anno.",
    domain_purchase_expires_on:
      "Scade il {{date}}. Per mantenere il dominio, rinnovalo prima di questa data a {{price}} all'anno.",
    domain_purchase_card_note:
      "Paghi su una pagina di pagamento Stripe sicura.",
    domain_purchase_one_year: "1 anno",
    domain_purchase_n_years: "{{count}} anni",
    domain_purchase_pay_with: "Paga con",
    domain_purchase_pay_card: "Carta",
    domain_purchase_buy: "Acquista per {{price}}",
    domain_purchase_error: "Impossibile completare l'acquisto. Riprova.",
    domain_purchase_error_taken:
      "Questo dominio è appena stato registrato. Scegline un altro.",
    domain_purchase_error_item_taken:
      "{{domain}} è appena stato registrato. Rimuovilo dall'ordine e riprova.",
    domain_purchase_error_order_not_allowed:
      "Questo ordine non è disponibile per il tuo account al momento. Prova con meno domini o un periodo più breve, oppure contatta l'assistenza.",
    domain_purchase_error_limit:
      "Hai raggiunto il limite di domini del tuo piano. Passa a un piano superiore per aggiungerne altri.",
    domain_purchase_error_slow_down:
      "Troppi ordini di dominio in corso. Completa quelli in sospeso o attendi.",
    domain_purchase_setting_up_label: "Attendi, stiamo configurando tutto",
    domain_purchase_agree_label:
      "Accetto i {{aster}}, i {{registrar}} e i {{icann}}.",
    domain_purchase_agree_details:
      "Aster registra {{domain}} per te tramite NameSilo, un registrar accreditato ICANN. Le registrazioni sono definitive una volta creato il dominio.",
    domain_purchase_agree_required: "Accetta i termini per continuare.",
    domain_purchase_detail_renewal: "Rinnovo",
    domain_purchase_detail_term: "Registrazione",
    domain_purchase_detail_term_value: "Da 1 a 3 anni",
    domain_purchase_detail_email: "Email",
    domain_purchase_detail_email_value: "Pronto per Aster Mail",
    domain_purchase_taken_short: "Già registrato da qualcun altro",
    domain_purchase_unchecked_short: "Riprova tra un momento",
    domain_purchase_progress_title: "Configurazione di {{domain}}",
    domain_purchase_step_payment: "Pagamento ricevuto",
    domain_purchase_step_registering: "Prenotazione del tuo dominio",
    domain_purchase_step_dns: "Configurazione dei record DNS",
    domain_purchase_step_activating: "Preparazione delle tue caselle di posta",
    domain_purchase_step_done: "Dominio attivo",
    domain_purchase_done_note: "Ora puoi creare indirizzi su questo dominio.",
    domain_purchase_slow_note:
      "Sta richiedendo più tempo del solito. Completeremo in background e ti avviseremo via email.",
    domain_purchase_refunded:
      "Questo dominio non era più disponibile prima che potessimo registrarlo. Il pagamento è stato rimborsato.",
    domain_purchase_try_instead: "Prova una di queste alternative",
    domain_purchase_empty_subtitle:
      "Inserisci una parola, un nome o un dominio completo. Controlliamo ogni estensione che vendiamo e ti mostriamo quelle disponibili.",
    domain_purchase_empty_included:
      "Ogni dominio include DNS configurato da noi, indirizzi illimitati e privacy WHOIS dove il registro lo consente.",
    domain_purchase_terms_inline:
      "I domini sono registrati tramite NameSilo. Con l'acquisto accetti i {{aster}}, {{registrar}} e {{icann}}. Le registrazioni sono definitive una volta creato il dominio.",
    domain_purchase_empty_title: "Inserisci un nome per iniziare la ricerca",
    domain_purchase_search_failed:
      "Impossibile completare la ricerca. Riprova.",
    domain_purchase_search_rate_limited:
      "Troppe ricerche. Riprova tra un minuto.",
    domain_purchase_retry: "Riprova",
    domain_purchase_step_choose: "Scegli un nome",
    domain_purchase_step_checkout: "Pagamento",
    domain_purchase_step_activate: "Attivazione",
    domain_purchase_steps_label: "Passaggi dell'acquisto",
    domain_dns_checked: "Record verificati",
    domain_dns_records_load_failed:
      "Impossibile caricare i record di questo dominio.",
    domain_dns_record_found: "Trovato",
    domain_dns_record_missing: "Non ancora trovato",
    domain_dns_check_records: "Verifica record",
    domain_dns_filter_placeholder: "Filtra domini",
    domain_dns_preview_title: "Record che Aster aggiunge per te",
    domain_dns_preview_desc:
      "Quando acquisti un dominio, Aster crea questi record così la tua posta funziona subito. Puoi aggiungere accanto i record per un sito web o altri servizi.",
    domain_dns_preview_mx:
      "Consegna la posta inviata al tuo dominio nella tua casella Aster.",
    domain_dns_preview_spf:
      "Elenca i server che possono inviare posta dal tuo dominio.",
    domain_dns_preview_dkim:
      "Firma la posta in uscita così gli altri provider possono verificarla.",
    domain_dns_preview_dmarc:
      "Indica agli altri provider cosa fare con la posta che falsifica il tuo dominio.",
    domain_settings_defaults_title: "Incluso con ogni dominio",
    domain_settings_registrar: "Registrar",
    domain_settings_registrar_desc:
      "NameSilo, un registrar accreditato ICANN. Per trasferire un dominio, contatta l'assistenza.",
    domain_settings_payments: "Pagamenti",
    domain_dns_connect_domain: "Collega un tuo dominio",
    domain_dns_empty_desc:
      "Acquista un dominio o collegane uno tuo per gestirne qui i record DNS.",
    domain_dns_empty_title: "Ancora nessun dominio",
    domain_dns_filter_empty: "Nessun dominio corrisponde al filtro.",
    domain_dns_connected_desc:
      "Questi domini usano un altro provider DNS. Aggiungi lì questi record, poi verificali qui.",
    domain_dns_connected_title: "Domini collegati",
    domain_dns_status_ready: "Tutti i record trovati",
    domain_dns_status_partial: "{{found}} record trovati su {{total}}",
    domain_dns_show_records: "Mostra record",
    domain_dns_hide_records: "Nascondi record",
    domain_dns_expires_soon:
      "Scade il {{date}} e non verrà rinnovato automaticamente. Rinnovalo per mantenere il dominio.",
    domain_purchase_intro_title: "Trova il tuo dominio email",
    domain_purchase_intro_sub:
      "Rispondi a due domande per vedere quali domini sono disponibili.",
    domain_purchase_intro_name_q:
      "Che nome vuoi? La tua azienda, il tuo progetto o semplicemente tu.",
    domain_purchase_intro_name_ph:
      "Scrivi un nome, come caffedelporto o alexcarter",
    domain_purchase_intro_tld_q: "Hai un'estensione preferita?",
    domain_purchase_intro_cta: "Mostra i domini disponibili",
    domain_purchase_intro_skip: "Salta e cerca",
    domain_purchase_intro_replay: "Mostra di nuovo l'avvio guidato",
    domain_purchase_intro_examples: "Oppure parti da un esempio",
    domain_purchase_intro_tld_title: "Ora scegli una desinenza",
    domain_purchase_intro_tld_sub:
      "L'estensione cambia il prezzo e la personalità del tuo indirizzo. Se non sei sicuro, lascia selezionato Tutte per vedere tutto ciò che fa al caso tuo.",
    domain_purchase_results_for: "Risultati per {{name}}",
    domain_purchase_results_for_sub:
      "Scegli un dominio. Il pagamento richiede circa un minuto e il tuo nuovo indirizzo può ricevere posta non appena hai finito.",
    domain_purchase_change_name: "Cambia nome",
    domain_purchase_purchased_desc:
      "I domini acquistati tramite Aster compaiono qui e funzionano automaticamente come domini personalizzati. Scegli un nome, paga e inizia subito a usarlo.",
    domain_purchase_filter_price: "Prezzo massimo",
    domain_purchase_filter_price_any: "Qualsiasi prezzo",
    domain_purchase_more_suggestions: "Genera altre idee",
    domain_purchase_sort_by: "Ordina per",
    domain_purchase_results_heading: "Risultati",
    domain_purchase_total_results: "{{count}} risultati in totale",
    domain_purchase_total_results_one: "{{count}} risultato in totale",
    domain_purchase_save_percent: "Risparmia il {{percent}}%",
    domain_purchase_cart: "Carrello",
    domain_purchase_add_to_cart_short: "Aggiungi al carrello",
    domain_purchase_cart_empty: "Il carrello è vuoto",
    domain_purchase_cart_empty_hint:
      "Cerca un nome e seleziona Aggiungi al carrello.",
    domain_purchase_cart_first_year: "Totale per il primo anno",
    domain_purchase_nav_pricing: "Prezzi",
    domain_purchase_nav_connect: "Collega un dominio",
    domain_purchase_nav_search: "Cerca un dominio",
    domain_purchase_pricing_filter: "Filtra estensioni",
    domain_purchase_pricing_empty:
      "Nessuna estensione corrisponde alla ricerca.",
    domain_purchase_sample_prices:
      "Prezzi di esempio per {{name}}. Cerca il tuo dominio per conoscerne il prezzo.",
    domain_transfer_in_support: "Chiedi assistenza per trasferire un dominio",
    domain_transfer_in_subject: "Trasferire un dominio ad Aster",
    domain_purchase_prices_failed:
      "Impossibile caricare i prezzi. Riprova più tardi.",
    domain_purchase_withdrawal_notice:
      "Aster avvia la registrazione non appena paghi. Dopo la registrazione del dominio, non puoi recedere dall'ordine né ottenere un rimborso.",
    domain_purchase_auto_renew_consent:
      "Autorizzi Aster ad addebitare {{price}} sulla tua carta ogni anno al rinnovo del dominio. Puoi disattivare il rinnovo automatico in I miei domini in qualsiasi momento.",
    domain_purchase_cart_aria: "Carrello, {{count}} domini",
    domain_purchase_cart_aria_one: "Carrello, {{count}} dominio",
    domain_purchase_add_to_cart: "Aggiungi {{domain}} al carrello",
    domain_purchase_remove_from_cart: "Rimuovi {{domain}} dal carrello",
    domain_purchase_checkout: "Vai al pagamento",
    domain_purchase_one_domain: "1 dominio",
    domain_purchase_n_domains: "{{count}} domini",
    domain_purchase_cart_full:
      "Il carrello può contenere fino a {{count}} domini.",
    domain_purchase_search_button: "Cerca",
    domain_purchase_popular_endings: "Estensioni popolari",
    domain_purchase_pricing_heading: "Prezzi dei domini",
    domain_purchase_col_ending: "Estensione",
    domain_purchase_col_register: "Registrazione",
    domain_purchase_placeholder_tld: "Cerca un dominio {{tld}}",
    domain_purchase_order_summary: "Riepilogo ordine",
    domain_purchase_summary_whois: "Privacy WHOIS",
    domain_purchase_summary_dns: "Configurazione DNS automatica",
    domain_purchase_summary_included: "Incluso",
    domain_purchase_summary_not_available: "Non disponibile",
    domain_purchase_total_today: "Totale oggi",
    domain_purchase_secure_checkout: "Pagamento sicuro con Stripe",
    domain_purchase_my_domains: "I miei domini",
    domain_purchase_nav_group: "Domini",
    domain_purchase_nav_dns: "Gestione DNS",
    domain_purchase_dns_desc:
      "Modifica i record DNS dei domini che hai acquistato tramite Aster.",
    domain_purchase_dns_empty_desc:
      "Quando acquisti un dominio, puoi gestirne i record DNS qui.",
    domain_purchase_settings_renewal_title: "Rinnovo",
    domain_purchase_settings_renewal_desc:
      "Scegli quali domini si rinnovano automaticamente prima della scadenza.",
    domain_purchase_settings_addresses_title: "Indirizzi e invio",
    domain_purchase_settings_addresses_desc:
      "Crea indirizzi, configura un indirizzo catch-all e controlla lo stato DNS nelle Impostazioni.",
    domain_purchase_orders_error:
      "Impossibile caricare i tuoi domini. Riprova.",
    domain_purchase_hero_title: "Trova un dominio per la tua email",
    domain_purchase_hero_title_accent: "dominio",
    domain_purchase_tld_kind_generic:
      "Estensione generica. Chiunque può registrarla.",
    domain_purchase_tld_kind_https:
      "Estensione generica. I siti web devono usare HTTPS e l'email funziona normalmente.",
    domain_purchase_tld_kind_country_open:
      "Codice paese di {{country}}, aperto a tutti in tutto il mondo.",
    domain_purchase_tld_kind_country_local:
      "Codice paese di {{country}}. Il registro può richiedere un indirizzo o una presenza locale.",
    domain_purchase_tld_info_label: "Informazioni su .{{tld}}",
    domain_purchase_hero_sub:
      "Cerca un nome e Aster configura il dominio per la tua posta.",
    domain_purchase_buy_action: "Acquista",
    domain_purchase_buy_domain: "Acquista {{domain}}",
    domain_purchase_included_heading:
      "Tutto ciò che è incluso con il tuo dominio",
    domain_purchase_renew: "Rinnova",
    domain_purchase_manage: "Gestisci",
    domain_purchase_manage_description:
      "Controlla questa registrazione e rinnovala prima della scadenza.",
    domain_purchase_manage_status: "Stato",
    domain_purchase_manage_status_active: "Attivo",
    domain_purchase_manage_status_expiring: "In scadenza",
    domain_purchase_manage_registered: "Registrato",
    domain_purchase_manage_expires: "Scade",
    domain_purchase_manage_term: "Durata",
    domain_purchase_manage_paid: "Pagato",
    domain_purchase_manage_auto_renew_note:
      "Questo dominio non si rinnova automaticamente. Per conservarlo, rinnovalo prima della data di scadenza.",
    domain_purchase_auto_renew_label: "Rinnova automaticamente",
    domain_purchase_auto_renew_hint:
      "Aster addebita la tua carta una volta l'anno e ti invia il prezzo via email 15 giorni prima di ogni addebito. Puoi disattivare il rinnovo automatico in I miei domini in qualsiasi momento.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster addebita la carta salvata 30 giorni prima della scadenza e ti invia il prezzo via email 15 giorni prima.",
    domain_purchase_manage_auto_renew_error:
      "Impossibile aggiornare il rinnovo automatico. Riprova.",
    domain_purchase_manage_dns: "Gestisci DNS",
    domain_purchase_manage_support_note:
      "Per domande sulla fatturazione o su un rimborso, contatta l'assistenza.",
    domain_purchase_manage_support_subject: "Aiuto con {{domain}}",
    domain_manage_tab_registration: "Registrazione",
    domain_manage_summary_renews:
      "Attivo fino al {{date}}. Si rinnova automaticamente.",
    domain_manage_summary_expires:
      "Attivo fino al {{date}}. Rinnovalo prima per mantenerlo.",
    domain_manage_summary_lapsed: "Scaduto il {{date}}.",
    domain_manage_dns_note:
      "Aggiungi record per il tuo sito, le verifiche e altri servizi. Le modifiche di solito diventano effettive entro un'ora.",
    domain_manage_dns_unavailable:
      "Aster non ospita il DNS di questo dominio, quindi gestisci i suoi record dove l'hai registrato.",
    domain_manage_open_mail_setup: "Apri configurazione posta",
    domain_manage_renew_title: "Rinnova ora",
    domain_manage_renew_hint:
      "Paga ora il periodo successivo invece di aspettare la data di rinnovo.",
    domain_manage_details_title: "Dettagli",
    domain_manage_renewal_title: "Rinnovo",
    domain_manage_help_title: "Trasferimento e assistenza",
    domain_manage_support_hint:
      "Scrivi al nostro team per fatturazione, trasferimenti o DNS di questo dominio.",
    domain_manage_back_to_list: "Torna a I miei domini",
    domain_manage_missing_title: "Dominio non trovato",
    domain_manage_missing_desc:
      "Questo dominio non è nel tuo account o non è stato possibile caricarlo. Torna all'elenco e riprova.",
    domain_manage_dns_unavailable_title: "Il DNS non è gestito qui",
    domain_transfer_button: "Trasferisci",
    domain_transfer_title: "Trasferisci dominio",
    domain_transfer_hint:
      "Sposta questo dominio a un altro registrar. Il supporto invia il codice di trasferimento alla tua casella Aster.",
    domain_transfer_message:
      "Per spostare {{domain}} a un altro registrar, ti serve un codice di trasferimento. Se continui, Aster apre un'email per l'assistenza. L'assistenza conferma che la richiesta proviene da questo account, quindi invia il codice alla tua casella di posta Aster. I trasferimenti richiedono di solito da 5 a 7 giorni dall'avvio presso il nuovo registrar.",
    domain_transfer_locked_message:
      "I registrar non consentono trasferimenti nei {{count}} giorni successivi alla registrazione. Puoi richiedere il trasferimento di {{domain}} a partire da {{date}}.",
    domain_transfer_confirm: "Scrivi all'assistenza",
    domain_transfer_email_subject: "Richiesta di trasferimento per {{domain}}",
    domain_transfer_email_body:
      "Voglio trasferire {{domain}} a un altro registrar. Invia il codice di trasferimento a questo indirizzo.\n\nID ordine: {{order_id}}\nNuovo registrar:",
    purchased_dns_title: "Record DNS",
    purchased_dns_lock_frozen:
      "La modifica è sospesa per questo dominio. Contatta l'assistenza per saperne di più.",
    purchased_dns_lock_payment:
      "La modifica è disattivata perché il pagamento di questo dominio è stato stornato.",
    purchased_dns_lock_lapsed:
      "La modifica è disattivata perché questo dominio è scaduto. Rinnovalo per apportare modifiche.",
    purchased_dns_lock_suspended:
      "La modifica è disattivata perché questo dominio è sospeso.",
    purchased_dns_lock_editing_off:
      "Puoi visualizzare questi record, ma al momento la modifica non è disponibile.",
    purchased_dns_no_zone:
      "Aster non gestisce i record DNS di questo dominio. Per modificarli, contatta l'assistenza.",
    purchased_dns_unlock_title: "Conferma la tua identità",
    purchased_dns_add: "Aggiungi record",
    purchased_dns_add_title: "Aggiungi record",
    purchased_dns_edit_title: "Modifica record",
    purchased_dns_added: "Record aggiunto",
    purchased_dns_updated: "Record aggiornato",
    purchased_dns_deleted: "Record eliminato",
    purchased_dns_delete_title: "Eliminare il record?",
    purchased_dns_delete_message:
      "Il record {{type}} per {{name}} smette di risolversi poco dopo l'eliminazione.",
    purchased_dns_edit_record: "Modifica record {{type}} per {{name}}",
    purchased_dns_copy_record:
      "Copia il valore del record {{type}} per {{name}}",
    purchased_dns_mail_group_tip:
      "Aster gestisce questi record per far funzionare la tua email. Non puoi modificarli né eliminarli.",
    purchased_dns_empty: "Non hai ancora aggiunto nessun record.",
    purchased_dns_limit_reached:
      "Questo dominio ha raggiunto il massimo di {{count}} record. Eliminane uno per aggiungerne un altro.",
    purchased_dns_col_type: "Tipo",
    purchased_dns_col_name: "Nome",
    purchased_dns_col_content: "Contenuto",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Azioni",
    purchased_dns_host_hint:
      "Usa @ per il dominio stesso o inserisci un sottodominio come www.",
    purchased_dns_field_ipv4: "Indirizzo IPv4",
    purchased_dns_field_ipv6: "Indirizzo IPv6",
    purchased_dns_field_target: "Destinazione",
    purchased_dns_field_content: "Contenuto",
    purchased_dns_field_mail_server: "Server di posta",
    purchased_dns_field_caa_value: "Valore",
    purchased_dns_field_priority: "Priorità",
    purchased_dns_field_weight: "Peso",
    purchased_dns_field_port: "Porta",
    purchased_dns_field_flags: "Flag",
    purchased_dns_field_tag: "Tag",
    purchased_dns_ttl_one_hour: "1 ora",
    purchased_dns_ttl_hours: "{{count}} ore",
    purchased_dns_ttl_one_day: "1 giorno",
    purchased_dns_ttl_days: "{{count}} giorni",
    purchased_dns_error_required: "Compila questo campo.",
    purchased_dns_error_host:
      "Inserisci un nome valido. Usa lettere, numeri, trattini e trattini bassi, con al massimo 63 caratteri per etichetta.",
    purchased_dns_error_protected_host:
      "Questo nome è riservato ai record di Aster Mail.",
    purchased_dns_error_apex_mx:
      "I record di posta per il dominio stesso sono gestiti da Aster. Aggiungi invece i record MX su un sottodominio.",
    purchased_dns_error_apex_cname:
      "Un record CNAME non può usare il dominio stesso. Usa invece un record A o AAAA.",
    purchased_dns_error_apex_spf:
      "Aster pubblica già un record SPF per questo dominio, e un dominio può averne solo uno.",
    purchased_dns_error_value: "Controlla il valore e riprova.",
    purchased_dns_error_ip: "Inserisci un indirizzo IP valido.",
    purchased_dns_error_ipv4:
      "Inserisci un indirizzo IPv4 valido, come 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Inserisci un indirizzo IPv6 valido, come 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Inserisci un indirizzo IP pubblico. Gli indirizzi privati, locali e riservati non sono raggiungibili da Internet.",
    purchased_dns_error_target:
      "Inserisci un nome host valido, come example.com.",
    purchased_dns_error_cname_self:
      "Un record CNAME non può puntare al proprio nome.",
    purchased_dns_error_cname_conflict:
      "Un nome con un record CNAME non può avere altri record. Rimuovi prima gli altri record o scegli un altro nome.",
    purchased_dns_error_txt_length:
      "Il contenuto TXT può avere al massimo 2.048 caratteri.",
    purchased_dns_error_txt_chars:
      "Il contenuto TXT può contenere solo caratteri stampabili standard, senza virgolette né barre rovesciate.",
    purchased_dns_error_ttl: "Scegli un TTL dall'elenco.",
    purchased_dns_error_priority: "Inserisci una priorità da 0 a 65535.",
    purchased_dns_error_weight: "Inserisci un peso da 0 a 65535.",
    purchased_dns_error_port: "Inserisci una porta da 1 a 65535.",
    purchased_dns_error_srv_host:
      "Un nome SRV inizia con il servizio e il protocollo, come _sip._tcp.",
    purchased_dns_error_caa_flags: "Scegli 0 o 128 per i flag.",
    purchased_dns_error_caa_tag: "Scegli issue, issuewild o iodef come tag.",
    purchased_dns_error_caa_value:
      "Inserisci un valore con al massimo 255 caratteri, senza virgolette né barre rovesciate.",
    purchased_dns_error_duplicate: "Questo record esiste già.",
    purchased_dns_error_too_many:
      "Questo dominio ha raggiunto il numero massimo di record. Eliminane uno per aggiungerne un altro.",
    purchased_dns_error_protected_record:
      "Aster gestisce questo record, quindi non puoi modificarlo.",
    purchased_dns_error_type_change:
      "Non puoi cambiare il tipo di un record. Eliminalo e aggiungi invece un nuovo record.",
    purchased_dns_error_locked: "La modifica è disattivata per questo dominio.",
    purchased_dns_error_busy: "Il registrar è occupato.",
    purchased_dns_error_not_found: "Questo record non esiste più.",
    purchased_dns_error_rate_limited:
      "Stai apportando modifiche troppo rapidamente.",
    purchased_dns_error_retry_in: "{{message}} Riprova tra {{count}} secondi.",
    purchased_dns_error_retry_in_one:
      "{{message}} Riprova tra {{count}} secondo.",
    purchased_dns_ttl_seconds: "{{count}} secondi",
    purchased_dns_filter_placeholder: "Filtra record",
    purchased_dns_filter_no_results: "Nessun record corrisponde al filtro.",
    purchased_dns_keep_editing: "Continua a modificare",
    purchased_dns_error_unlock_failed:
      "Impossibile attivare la modifica. Riprova.",
    purchased_dns_error_generic: "Impossibile salvare la modifica. Riprova.",
    purchased_dns_load_failed: "Impossibile caricare i record DNS. Riprova.",
    purchased_dns_records_count: "{{count}} record",
    purchased_dns_records_filtered: "{{shown}} di {{count}}",
    purchased_dns_records_count_one: "{{count}} record",
    purchased_dns_managed: "Gestito da Aster Mail",
    domain_purchase_exact_match: "Corrispondenza esatta",
    domain_purchase_included_with: "Incluso:",
    domain_purchase_done_next: "Altre opzioni",
    domain_purchase_done_eyebrow: "Acquisto completato",
    domain_purchase_done_renews: "Registrato fino al {{date}}",
    domain_purchase_done_address_hint: "Invia e ricevi email su tu@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Collega il dominio a un sito web o aggiungi altri record.",
    domain_purchase_done_registration: "Visualizza registrazione",
    domain_purchase_done_registration_hint:
      "Controlla il rinnovo, il rinnovo automatico e le opzioni di trasferimento.",
    purchased_dns_unlock_description:
      "Per salvare le modifiche ai record DNS, conferma la tua identità. Non ti verrà richiesto di nuovo per 15 minuti.",
    domain_purchase_filter_all: "Tutti",
    domain_purchase_filter_available: "Disponibili",
    domain_purchase_filter_taken: "Occupati",
    domain_purchase_sort_label: "Ordina",
    domain_purchase_sort_relevance: "Rilevanza",
    domain_purchase_sort_price_low: "Prezzo: crescente",
    domain_purchase_sort_price_high: "Prezzo: decrescente",
    domain_purchase_sort_az: "Nome: dalla A alla Z",
    domain_purchase_sort_discount: "Sconto maggiore",
    domain_purchase_show_more: "Mostra altri risultati",
    domain_purchase_results_count: "{{count}} risultati",
    domain_purchase_discount_tooltip:
      "Prezzo promozionale del primo anno dal nostro registrar. In seguito si rinnova a {{price}} all'anno.",
    domain_purchase_purchased_info:
      "Questi sono i domini che hai acquistato tramite Aster. Li registriamo per te con la privacy WHOIS, dove il registro lo consente, configuriamo automaticamente tutto il DNS della posta e puoi creare subito indirizzi su di essi. Ogni dominio si rinnova solo con la tua approvazione. Se in seguito vuoi spostare un dominio presso un altro registrar, il nostro supporto gestisce il trasferimento. ICANN blocca le nuove registrazioni per i primi 60 giorni.",
    domain_purchase_dont_have: "Non hai un dominio? Acquistane uno qui.",
    domain_purchase_sort_price: "Prezzo più basso",
    domain_purchase_leave_title: "Uscire da Aster Mail?",
    domain_purchase_leave_message:
      "Questo link apre {{host}} in una nuova scheda.",
    domain_purchase_purchased_label: "Domini acquistati",
    domain_purchase_purchased_empty: "Nessun dominio acquistato",
    domain_purchase_renewal_empty_desc:
      "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
    domain_purchase_purchased_expires: "Scade il {{date}}",
    domain_purchase_purchased_in_progress: "Configurazione in corso...",
    domain_purchase_purchased_awaiting: "In attesa di pagamento",
    domain_purchase_awaiting_note:
      "Non abbiamo ancora ricevuto il tuo pagamento. Completa il pagamento per finalizzare l'ordine, oppure chiudi questa finestra e paga più tardi da Domini acquistati.",
    domain_purchase_done_warmup:
      "Il DNS del tuo dominio può impiegare fino a un'ora per propagarsi su internet, e all'inizio i grandi provider di posta trattano con cautela i domini nuovi. La recapitabilità migliora man mano che il dominio costruisce uno storico.",
    domain_purchase_create_first_address: "Crea il tuo primo indirizzo",
    domain_purchase_progress_note:
      "Stiamo preparando {{domain}}. Di solito ci vuole circa un minuto.",
    domain_purchase_complete_cta: "Completa l'acquisto",
    domain_purchase_open_checkout: "Riapri il pagamento",
    domain_purchase_cancel_payment_title: "Annullare questo pagamento?",
    domain_purchase_cancel_payment_message:
      "Vuoi davvero annullare questo pagamento per il dominio personalizzato?",
    domain_purchase_cancel_payment_confirm: "Annulla pagamento",
    domain_purchase_cancel_payment_keep: "Mantieni pagamento",
    domain_purchase_purchased_lapsed: "Scaduto - acquista di nuovo",
    domain_purchase_error_paused:
      "Gli acquisti di domini sono in pausa per qualche minuto. Riprova tra poco.",
    domain_purchase_error_not_allowed:
      "Questo dominio non è disponibile sul tuo account in questo momento. Prova un altro nome o contatta l'assistenza.",
    domain_purchase_order_expired:
      "Questo ordine è scaduto prima del pagamento. Avvia un nuovo acquisto per ottenere il dominio.",
    domain_purchase_order_lapsed:
      "Questo dominio ha raggiunto la data di scadenza e non è più attivo. Acquistalo di nuovo per riaverlo.",
    domain_purchase_terms_notice:
      "Aster registra il dominio per tuo conto tramite il nostro registrar partner, e il prezzo di rinnovo viene sempre mostrato prima del pagamento. Se un giorno lasci scadere un dominio, il registrar può addebitare un costo di recupero per riaverlo.",
    domain_purchase_terms_aster: "Termini di servizio di Aster",
    domain_purchase_terms_registrar: "Termini e condizioni di NameSilo",
    domain_purchase_terms_icann:
      "Diritti e responsabilità del registrante ICANN",
    domain_purchase_detail_privacy_title:
      "Privato per impostazione predefinita",
    domain_purchase_detail_public_whois_title: "Dati WHOIS pubblici",
    domain_purchase_whois_public_notice:
      "Il registro di .{{tld}} non consente la privacy WHOIS. Aster registra il dominio con i dati di contatto dell'azienda, quindi le tue informazioni personali non vengono pubblicate.",
    domain_purchase_detail_setup_title: "Zero configurazione",
    domain_purchase_detail_instant_title: "Pronto in pochi secondi",
    domain_purchase_detail_ownership_title: "È tuo",
    domain_promo_cta: "Collega il tuo dominio",
    allow_sender: "Consenti mittente",
    sender_added_to_allowlist: "Mittente aggiunto alla lista consentiti",
    vacation_reply_edit: "Modifica risposta automatica",
    vacation_reply_setup: "Configura risposta automatica",
    show_badges_in_signature: "Mostra badge nelle email",
    show_badges_in_signature_description:
      "Mostra i tuoi badge nell'area della firma delle email in uscita.",
    import_how_it_works: "Come funziona",
    regroup_conversations_title: "Conversazioni",
    regroup_conversations_label:
      "Raggruppa di nuovo le conversazioni importate",
    regroup_conversations_description:
      "Se le risposte della posta importata appaiono come messaggi separati, Aster controlla di nuovo la tua posta e raggruppa ogni risposta con la sua conversazione.",
    regroup_conversations_button: "Raggruppa",
    regroup_conversations_done: "Le tue conversazioni sono aggiornate.",
    regroup_conversations_failed:
      "Impossibile raggruppare le conversazioni. Riprova tra un momento.",
    import_oauth_title: "Collega un account",
    import_oauth_description:
      "Collega un account per importare tutta la sua posta, compresi i messaggi archiviati, quelli inviati e le etichette. Gmail si collega con una password per le app, Outlook con l’accesso al tuo account. L’importazione di caselle di grandi dimensioni può richiedere alcuni giorni.",
    import_labels_title: "Messaggi con più etichette",
    import_labels_description:
      "Se l'altro account usa le etichette, un messaggio può averne più di una. Aster mette ogni messaggio in una cartella e aggiunge un'etichetta Aster per ciascuna delle sue etichette, così lo trovi sotto ognuna.",
    import_manual_title: "Importazione manuale",
    import_manual_step_1:
      "Esporta le tue email dal tuo provider attuale come file MBOX, EML o PST",
    import_manual_step_2:
      "Per Gmail, usa Google Takeout. Per Outlook, esporta come PST o MBOX",
    import_manual_step_3:
      'Seleziona il tuo provider sopra e clicca "Manuale" per caricare i tuoi file',
    import_manual_step_4:
      "Le tue email vengono crittografate sul tuo dispositivo prima di essere archiviate",
    import_oauth_button: "OAuth",
    import_manual_button: "Manuale",
    import_oauth_coming_soon: "Prossimamente",
    connected_accounts_title: "Account collegati",
    connected_accounts_fallback_name: "Account connesso",
    connected_accounts_none: "Nessun account collegato",
    connected_accounts_last_sync: "Ultima sincronizzazione: {{ time }}",
    connected_accounts_never_synced: "Mai sincronizzato",
    connected_accounts_emails: "{{ count }} email",
    connected_accounts_emails_one: "{{ count }} email",
    connected_accounts_syncing: "Sincronizzazione...",
    connected_accounts_sync_now: "Sincronizza ora",
    connected_accounts_disconnect: "Disconnetti",
    connected_accounts_error:
      "Questo account collegato ha problemi di sincronizzazione. Aster Mail riproverà automaticamente.",
    connected_accounts_app_password_needed:
      "Accesso non riuscito. Questo account richiede una password per l’app, non la tua password abituale.",
    connected_accounts_password_reauth_needed:
      "Accesso non riuscito. Modifica l'account per aggiornare la password.",
    connected_accounts_reauth_needed:
      "Per continuare la sincronizzazione, fai clic su Riconnetti e accedi di nuovo.",
    connected_accounts_reconnect: "Riconnetti",
    connected_accounts_enabled: "Attivato",
    connected_accounts_disabled: "Disattivato",
    oauth_import_success: "Account {{ provider }} collegato",
    oauth_import_error:
      "Impossibile collegare il tuo account: {{reason}}. Riprova o scegli un provider diverso.",
    oauth_import_loading: "Connessione a {{ provider }}...",
    feature_locked:
      "Questa funzione fa parte del piano {{plan}}. Aggiorna il piano per attivarla.",
    available_on_plan: "Disponibile su {{plan}} e superiori",
    carddav_locked: "Importa contatti da servizi compatibili CardDAV",
    contact_merge_locked: "Unisci i contatti duplicati",
    encrypted_export_locked: "Esporta i tuoi dati con crittografia end-to-end",
    vacation_reply_locked:
      "Le risposte automatiche ti permettono di inviare risposte automatiche quando sei assente",
    catch_all_locked:
      "Catch-all riceve le email inviate a qualsiasi indirizzo del tuo dominio",
    auto_forward_locked:
      "Inoltra automaticamente le email in arrivo a un altro indirizzo",
    subscription_manager_locked:
      "Gestisci le iscrizioni alle newsletter e annulla in blocco",
    quiet_hours_locked: "Silenzia le notifiche nelle ore che scegli.",
    folder_lock_locked:
      "Proteggi le cartelle sensibili con una password aggiuntiva",
    key_rotation_locked:
      "Imposta intervalli personalizzati per la rotazione automatica delle chiavi di crittografia",
    receipt_tracking_locked:
      "Estrai automaticamente i dettagli degli acquisti dalle email di ricevuta",
    mail_section: "Posta",
    about: "Informazioni",
    scan_qr_code_description:
      "Scansiona il codice QR con l'app di autenticazione che preferisci",
    cant_scan_enter_manually:
      "Non riesci a scansionare? Inserisci questo codice manualmente:",
    save_backup_codes_description:
      "Salva questi codici di backup in un luogo sicuro. Puoi usarli per accedere al tuo account se perdi il tuo dispositivo di autenticazione.",
    two_factor_other_devices_signed_out:
      "Aster ti ha disconnesso dagli altri dispositivi. Per usarli di nuovo, accedi e inserisci un codice della tua app di autenticazione.",
    copy_all_codes: "Copia tutti i codici",
    backup_codes: "Codici di backup",
    regenerate_backup_codes: "Rigenera i codici di backup",
    regenerate_backup_codes_description:
      "Sostituisce i codici rimanenti con 10 nuovi codici di backup monouso.",
    backup_codes_regenerated: "Nuovi codici di backup generati",
    authenticator_or_backup_code: "Codice authenticator o di backup",
    disable_2fa_code_hint:
      "Inserisci un codice a 6 cifre dalla tua app di autenticazione, oppure uno dei tuoi codici di backup se non hai più l'authenticator.",
    rotate_encryption_keys: "Ruota chiavi di crittografia",
    key_rotation_required: "Rotazione chiavi richiesta",
    forward_secrecy_protection: "Protezione forward secrecy",
    keys_rotated_successfully: "Chiavi ruotate",
    encryption_keys_updated:
      "Le tue chiavi di crittografia sono state aggiornate",
    current_key_age: "Età chiave attuale",
    rotate_keys_description_manual:
      "Inserisci la tua password per ruotare le chiavi di crittografia.",
    rotate_keys_description_required:
      "Le tue chiavi di crittografia devono essere ruotate. Inserisci la tua password per generare nuove chiavi.",
    rotating: "Rotazione in corso...",
    rotate_keys: "Ruota chiavi",
    key_rotation_prune_warning:
      "Questa rotazione rimuove le tue {{count}} chiavi più vecchie. Dopo non potrai aprire le email cifrate solo con quelle chiavi, e l'azione è irreversibile.",
    key_rotation_prune_warning_one:
      "Questa rotazione rimuove la tua chiave più vecchia. Dopo non potrai aprire le email cifrate solo con quella chiave, e l'azione è irreversibile.",
    key_rotation_history_kept:
      "Il tuo account conserva le chiavi precedenti, quindi le email che hai già restano leggibili.",
    bulk_unsubscribe: "Annullamento iscrizione in blocco",
    senders_unsubscribed: "{{ count }} mittenti disiscritti",
    senders_unsubscribed_one: "{{ count }} mittente disiscritto",
    opened_in_browser:
      "{{ count }} archiviati - potrebbe essere necessaria conferma manuale",
    could_not_unsubscribe: "{{ count }} non hanno potuto essere disiscritti",
    some_messages_not_archived: "Alcuni messaggi non sono stati archiviati",
    unsubscribing: "Annullamento iscrizione...",
    scanning: "Scansione in corso...",
    all_clear: "Tutto a posto",
    no_subscriptions_found: "Nessuna iscrizione trovata",
    "connection.title": "Connessione",
    "connection.description": "Scegli come connetterti ai servizi Aster",
    "connection.title_info":
      "Aster supporta più di una rotta verso i suoi server. La rotta che scegli cambia chi può vedere il tuo indirizzo IP e come le richieste ci raggiungono. I tuoi messaggi restano crittografati end-to-end in entrambi i casi.",
    "connection.direct": "Diretta",
    "connection.direct_description":
      "Il dispositivo si connette direttamente ai server Aster. È l'opzione più veloce, ma Aster può vedere il tuo indirizzo IP.",
    "connection.tor": "Tor",
    "connection.tor_description": "Instrada il traffico attraverso la rete Tor",
    "connection.tor_snowflake": "Tor con Snowflake",
    "connection.tor_snowflake_description":
      "Usa i bridge Snowflake per la resistenza alla censura",
    "connection.cdn_relay": "CDN Relay",
    "connection.cdn_relay_description":
      "Le richieste passano attraverso un relay che Aster gestisce su Cloudflare prima di raggiungere i server di Aster. Per la tua rete, il traffico ha l'aspetto del normale traffico CDN, il che può aiutare dove Aster è bloccato. Aster vede comunque il tuo indirizzo IP. Per nasconderlo ad Aster, usa Tor.",
    "connection.status_connected": "Connesso",
    "connection.status_connecting": "Connessione...",
    "connection.status_error":
      "Connessione persa. Nuovo tentativo automatico in corso.",
    "connection.status_disconnected": "Disconnesso",
    "connection.tor_unavailable_fallback":
      "Tor non è disponibile in Aster Mail, quindi ora ti connetti direttamente. Per usare Tor, apri Aster Mail in Tor Browser.",
    "connection.relay_unavailable_fallback":
      "CDN Relay non è disponibile a questo indirizzo, quindi ora ti connetti direttamente.",
    "connection.tor_blocked":
      "Tor è disattivato, quindi Aster ha bloccato questa richiesta per evitare che il suo traffico esca allo scoperto. Per lasciarla passare, attivi Tor.",
    "connection.tor_blocked_connecting":
      "Tor si sta ancora connettendo, quindi Aster ha bloccato questa richiesta per evitare che il suo traffico esca allo scoperto. Attenda che Tor si connetta, poi riprovi.",
    "connection.requires_native_app": "Disponibile nelle app desktop e mobile",
    "connection.requires_desktop_app": "Disponibile nell'app desktop",
    "connection.coming_soon": "Prossimamente",
    domain_ownership_verification: "Verifica proprietà dominio",
    txt_record: "Record TXT",
    mail_routing: "Instradamento posta",
    mx_record: "Record MX",
    sender_policy_framework: "Sender Policy Framework",
    spf_record: "Record SPF (TXT)",
    email_signing: "Firma email",
    dkim_record: "Record DKIM (TXT)",
    email_authentication_policy: "Criterio di autenticazione email",
    dmarc_record: "Record DMARC (TXT)",
    tls_reporting: "Report TLS",
    tlsrpt_record: "Record TLS-RPT",
    tlsrpt_description:
      "I server di ricezione ti inviano un riepilogo giornaliero quando la consegna cifrata al tuo dominio non riesce, così individui i problemi prima dei tuoi utenti.",
    dns_instruction_set_tlsrpt_host:
      "Copia il nome host mostrato qui sotto nel campo host",
    dns_instruction_set_tlsrpt_value:
      "Incolla il valore TLS-RPT esattamente come mostrato",
    optional_step: "Facoltativo",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX da Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "File PST, MBOX o EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Esportazione MBOX o EML",
    any_email_import: "Qualsiasi email",
    any_email_import_description: "File MBOX, EML, CSV, PST",
    search_history: "Cronologia ricerche",
    folders_limit: "Cartelle",
    onboarding_compose_title: "Scrivi il tuo primo messaggio",
    onboarding_compose_description:
      "Premi C nella tua casella per iniziare a scrivere. Aster cifra il messaggio sul tuo dispositivo prima dell'invio.",
    onboarding_search_title: "Trova tutto, in privato",
    onboarding_search_description:
      "Premi / per andare subito alla ricerca. Restringi i risultati per mittente, data o allegati senza staccare le mani dalla tastiera.",
    delete_imported_emails_confirm: "Eliminare le email importate?",
    import_delete_warning:
      "Questa azione elimina definitivamente i messaggi importati. Non puoi annullarla.",
    all_emails_filter: "Tutte le email",
    choose_label_color: "Scegli il colore dell'etichetta",
    hex_color_value: "Valore colore esadecimale",
    fetch_imap_folders: "Recupera cartelle IMAP",
    imap_folder_selection: "Selezione cartelle IMAP",
    fetch_folders_instruction:
      'Clicca "Recupera cartelle" per caricare le cartelle IMAP disponibili.',
    test_incoming_connection: "Testa connessione posta in arrivo",
    test_smtp_connection: "Testa connessione SMTP",
    show_sync_error_details: "Mostra dettagli errore di sincronizzazione",
    disable_two_factor_auth: "Disattiva autenticazione a due fattori",
    disable_2fa_description:
      "Inserisci il codice authenticator e la password per disattivare la 2FA. Questa operazione rende il tuo account meno sicuro.",
    authenticator_code: "Codice authenticator",
    disabling: "Disattivazione...",
    disable_2fa: "Disattiva 2FA",
    setup_two_factor_auth: "Configura autenticazione a due fattori",
    view_guide: "Visualizza guida",
    two_factor_guide_title: "Come funziona l'autenticazione a due fattori",
    two_factor_guide_step_app:
      "Apri l'app di autenticazione che preferisci sul telefono.",
    two_factor_guide_step_scan:
      "Scansiona il codice QR con l'app, oppure inserisci manualmente la chiave segreta se non puoi scansionare.",
    two_factor_guide_step_code:
      "Inserisci qui sotto il codice a 6 cifre generato dall'app per completare la configurazione.",
    verify_2fa_setup:
      "Inserisci il codice a 6 cifre dalla tua app di autenticazione per verificare la configurazione",
    two_factor_auth_enabled: "Autenticazione a due fattori attivata",
    backup_code_security_note:
      "Ogni codice di backup può essere usato una sola volta. Conservali in modo sicuro.",
    delete_alias_confirmation:
      "Eliminare questo alias? Questa azione non può essere annullata.",
    alias_too_new_title: "Questo alias non può ancora essere eliminato",
    alias_too_new_message:
      "I nuovi alias restano attivi per 30 giorni. Puoi eliminare questo alias a partire dal {{date}}, oppure passare a Supernova per eliminare gli alias subito.",
    ghost_alias_too_new_title: "Questo ghost alias non può ancora scadere",
    ghost_alias_too_new_message:
      "I nuovi ghost alias restano attivi per 30 giorni. Puoi far scadere questo ghost alias a partire dal {{date}}, oppure passare a Supernova per far scadere i ghost alias subito.",
    delete_signature_confirmation:
      "Eliminare questa firma? Questa azione non può essere annullata.",
    delete_domain_confirmation:
      "Eliminare questo dominio? Questa azione non può essere annullata.",
    delete_address_confirmation:
      "Eliminare questo indirizzo? Questa azione non può essere annullata.",
    colorblind_protanopia: "Protanopia",
    enable_undo_send_label: "Attiva annulla invio",
    cancellation_period_label: "Periodo di annullamento in secondi",
    delete_your_account: "Elimina il tuo account",
    auto_discover_keys_title:
      "Scopri automaticamente le chiavi dei destinatari",
    encrypt_by_default_title: "Crittografa per impostazione predefinita",
    encrypt_by_default_description:
      "Cifra automaticamente quando un destinatario pubblica una chiave verificata",
    require_encryption_title: "Richiedi crittografia",
    require_encryption_description:
      "Impedisci l'invio non crittografato a destinatari con chiavi note",
    show_encryption_indicators_title: "Mostra indicatori di crittografia",
    show_encryption_indicators_description:
      "Mostra icone lucchetto sui messaggi crittografati",
    publish_keys_wkd_title: "Pubblica chiavi su WKD",
    alias_pgp_title: "Usa PGP con gli alias",
    alias_pgp_description:
      "Quando questa opzione è disattivata, le e-mail che invii da un alias non contengono alcuna firma PGP né dettagli della chiave che le colleghino al tuo account.",
    publish_keys_wkd_description:
      "Rendi la chiave del tuo indirizzo principale reperibile tramite Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD non pubblica le chiavi degli alias né degli indirizzi di dominio personalizzato. Non inclusi: {{addresses}}",
    publish_to_keyservers_title: "Pubblica sui keyserver",
    publish_to_keyservers_description:
      "Rendi le tue chiavi trovabili sui keyserver pubblici",
    info_forward_secrecy_title: "Cos'è la forward secrecy?",
    info_forward_secrecy_description:
      "Le tue chiavi di crittografia ruotano automaticamente secondo una pianificazione, il che limita quante nuove email può sbloccare una singola chiave compromessa. Per mantenere le tue email leggibili su tutti i tuoi dispositivi, il tuo account conserva le tue chiavi precedenti e copie dei tuoi messaggi, protette dalla tua password, quindi chiunque ottenga la tua password può comunque leggere le tue email passate.",
    info_key_rotation_interval_title: "Intervallo di rotazione chiavi",
    info_key_rotation_interval_description:
      "Con quale frequenza viene ruotata la tua chiave di cifratura. Ruotarla più spesso è più sicuro, ma comporta un po' più di overhead. Una settimana va bene per la maggior parte delle persone.",
    info_key_history_limit_title: "Limite storico chiavi",
    info_key_history_limit_description:
      "Quante vecchie chiavi Aster conserva per permetterti di decifrare ancora le e-mail più vecchie. Se imposti un valore troppo basso, i messaggi precedenti all'ultima rotazione potrebbero diventare illeggibili.",
    info_wkd_title: "Cos'è WKD?",
    info_wkd_description:
      "Uno standard che permette ad app e-mail come Thunderbird o Proton di trovare automaticamente la tua chiave pubblica. I contatti possono inviarti mail cifrate senza scambio manuale.",
    info_keyservers_title: "Cosa sono i server di chiavi?",
    info_keyservers_description:
      "Directory pubbliche dove le chiavi PGP sono ricercabili per e-mail. Pubblicando qui la tua chiave, chiunque può trovarla. La maggior parte dei server di chiavi non consente di rimuovere completamente una chiave dopo la pubblicazione.",
    keyserver_urls_title: "URL dei server di chiavi",
    keyserver_urls_description:
      "Server di chiavi aggiuntivi da cercare e su cui pubblicare, oltre ai predefiniti (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Aggiungi",
    keyserver_remove: "Rimuovi",
    keyserver_defaults_label: "Server di chiavi predefiniti",
    keyserver_custom_label: "Server di chiavi personalizzati",
    keyserver_invalid_url: "Inserisci un URL HTTPS valido",
    keyserver_saved: "Elenco dei server di chiavi salvato",
    keyserver_publication_status: "Stato di pubblicazione",
    keyserver_status_published: "Pubblicato",
    keyserver_status_not_published: "Non pubblicato",
    keyserver_status_awaiting: "In attesa di conferma",
    keyserver_status_failed: "Non riuscito",
    keyserver_tip_published:
      "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
    keyserver_tip_not_published:
      "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
    keyserver_tip_awaiting:
      "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
    keyserver_tip_failed:
      "Publishing your key did not work. Try again in a few minutes.",
    keyserver_awaiting_hint:
      "La tua chiave è stata caricata. Controlla la posta in arrivo per l'email di conferma di keys.openpgp.org e fai clic sul link per completare la pubblicazione.",
    keyserver_failed_hint:
      "Il server delle chiavi ha rifiutato la tua chiave. Prova a pubblicarla di nuovo.",
    keyserver_publish_btn: "Pubblica chiave",
    keyserver_republish_btn: "Ripubblica chiave",
    keyserver_permanent_warning:
      "Una volta pubblicate, le chiavi non possono essere rimosse completamente dalla maggior parte dei server.",
    keyserver_addresses_title: "Indirizzi da pubblicare",
    keyserver_addresses_hint:
      "Seleziona gli indirizzi da elencare con la tua chiave pubblica. Chiunque può vedere che gli indirizzi selezionati condividono una sola chiave. Il keyserver invia un'email di conferma a ogni indirizzo.",
    keyserver_key_update_failed:
      "Impossibile aggiungere gli indirizzi selezionati alla chiave. Riprova.",
    keyserver_add_custom_label: "Aggiungi server personalizzato",
    info_require_encryption_title: "Richiedi cifratura",
    info_require_encryption_description:
      "Invia solo e-mail che possono essere cifrate end-to-end. Se un destinatario non ha una chiave PGP, il messaggio non verrà inviato.",
    info_storage_format_title: "Formato di archiviazione",
    info_storage_format_description:
      "Aster Server conserva le tue e-mail cifrate nell'archiviazione standard di Aster. IPFS privato le conserva in un archivio indirizzato per contenuto che funziona anch'esso sui server di Aster. In entrambi i casi, solo le tue chiavi possono decifrarle.",
    info_block_fonts_title: "Perché bloccare i font remoti?",
    info_block_fonts_description:
      "Le e-mail possono caricare font da server esterni. Il server del mittente vede il tuo IP e quando hai aperto il messaggio, come un pixel di tracciamento.",
    info_block_css_title: "Perché bloccare i fogli di stile remoti?",
    info_block_css_description:
      "I file CSS nelle e-mail agiscono come tracker nascosti. Caricarli dice al server del mittente il tuo IP, quando hai aperto e quale dispositivo usi.",
    info_strip_exif_title: "Cosa sono i metadati delle immagini?",
    info_strip_exif_description:
      "Le foto scattate con telefoni e fotocamere incorporano dati nascosti, come coordinate GPS, modello del dispositivo, data e ora e informazioni sull'obiettivo. Quando invii un'immagine, questi dati viaggiano con essa. Aster li rimuove prima del caricamento, così i destinatari vedono solo i pixel.",
    info_spy_pixels_title: "Cosa sono i pixel spia?",
    info_spy_pixels_description:
      "Immagini 1x1 invisibili nelle e-mail. Al caricamento, il mittente vede il tuo IP, quando hai aperto il messaggio e il tipo di dispositivo. Aster li rimuove prima che possano caricarsi.",
    info_folder_lock_mode_title: "Modalità blocco cartella",
    info_folder_lock_mode_description:
      "Sessione blocca la cartella alla chiusura dell'app. All'uscita la blocca appena navighi via, richiedendo la tua password ogni volta che torni.",
    info_block_remote_images_title: "Perché bloccare le immagini remote?",
    info_block_remote_images_description:
      "Quando un'e-mail carica immagini da server esterni, il mittente può vedere il tuo indirizzo IP e quando l'hai aperta. Bloccarle protegge queste informazioni.",
    info_remote_image_loading_title: "Opzioni di caricamento immagini",
    info_remote_image_loading_description:
      "Mai: blocca sempre. Chiedi: mostra un avviso ogni volta. Sempre: carica senza chiedere. Gestisce le eccezioni al tuo blocco immagini.",
    info_tracking_protection_title: "Protezione dal tracciamento",
    info_tracking_protection_description:
      "Impedisce alle e-mail di inviare informazioni al mittente quando le apri. I mittenti usano pixel di tracciamento, font e CSS per registrare chi ha aperto le loro e-mail e quando.",
    info_block_tracking_links_title: "Cosa sono i link di tracciamento?",
    info_block_tracking_links_description:
      "Le e-mail promozionali aggiungono etichette nascoste ai loro link, come utm_source, fbclid e gclid. Quelle etichette dicono al mittente da quale campagna arrivi e confermano che hai fatto clic. Aster le rimuove da ogni link del messaggio, così il link apre la stessa pagina senza comunicare nulla.",
    info_two_factor_auth_title: "Autenticazione a due fattori",
    info_two_factor_auth_description:
      "Aggiunge un secondo livello di sicurezza all'accesso. Dopo la password inserisci un codice a 6 cifre dalla tua app di autenticazione.",
    info_session_timeout_title: "Timeout sessione",
    info_session_timeout_description:
      "Ti disconnette automaticamente dopo un periodo di inattività. Utile su computer condivisi o se vuoi protezione quando ti allontani.",
    info_login_alerts_title: "Avvisi di accesso",
    info_login_alerts_description:
      "Ti invia un'e-mail ogni volta che qualcuno accede al tuo account da un nuovo dispositivo o luogo. Ti aiuta a rilevare per tempo gli accessi non autorizzati.",
    info_external_link_warnings_title: "Avvisi link esterni",
    info_external_link_warnings_description:
      "Mostra un avviso prima di aprire qualsiasi link che va fuori da Aster. Aiuta a individuare tentativi di phishing prima di fare clic.",
    info_auto_discover_keys_title: "Scoperta automatica chiavi",
    info_auto_discover_keys_description:
      "Cerca le chiavi pubbliche dei tuoi destinatari tramite WKD, DANE, Autocrypt e keyserver pubblici mentre scrivi un messaggio. Quando apri un'email firmata proveniente da fuori Aster, viene cercata anche la chiave del mittente per controllare la firma, tranne in Modalità di isolamento.",
    info_encrypt_by_default_title: "Cifra per impostazione predefinita",
    info_encrypt_by_default_description:
      "Cifra automaticamente le e-mail in uscita quando la chiave di un destinatario proviene dal suo dominio tramite WKD o DANE, oppure da Autocrypt. Aster non può verificare una chiave presente solo su un keyserver pubblico: per usarla, fai clic sul lucchetto nel messaggio.",
    info_show_encryption_indicators_title: "Indicatori di cifratura",
    info_show_encryption_indicators_description:
      "Mostra un'icona a forma di lucchetto sulle e-mail per indicare se un messaggio è cifrato, firmato o nessuno dei due, così vedi a colpo d'occhio cosa è protetto.",
    info_force_dark_mode_title: "E-mail in modalità scura",
    info_force_dark_mode_description:
      "Quando Aster è nel tema scuro, riscrive gli stili delle e-mail per usare uno sfondo scuro e testo chiaro. Utile se le e-mail bianche sono fastidiose per i tuoi occhi.",
    info_undo_send_title: "Annulla invio",
    info_undo_send_description:
      "Ti dà una breve finestra per annullare un'e-mail dopo averla inviata. Nulla parte finché il timer non termina.",
    info_spam_sensitivity_title: "Sensibilità spam",
    info_spam_sensitivity_description:
      "Alta intercetta più spam ma a volte può segnalare e-mail reali. Bassa ne lascia passare di più, con meno falsi positivi. Media funziona bene per la maggior parte delle persone.",
    info_conversation_grouping_title: "Raggruppamento conversazioni",
    info_conversation_grouping_description:
      "Raggruppa le e-mail con lo stesso oggetto in un unico thread. Rende più facile seguire una conversazione.",
    one_click_unsubscribe_supported:
      "Annullamento iscrizione con un clic supportato",
    open_unsubscribe_page: "Apri pagina annullamento iscrizione",
    font_size: "Dimensione del testo",
    vision: "Visione",
    color_vision: "Visione dei colori",
    reading: "Lettura",
    motion_layout: "Movimento e layout",
    high_contrast: "Alto contrasto",
    high_contrast_description: "Aumenta il contrasto tra testo e sfondi",
    reduce_transparency: "Riduci trasparenza",
    reduce_transparency_description:
      "Rimuovi gli effetti sfocatura e aumenta l'opacità delle sovrapposizioni",
    underline_links: "Sottolinea i link",
    underline_links_description:
      "Sottolinea sempre i link per una più facile identificazione",
    dyslexia_friendly_font: "Carattere adatto per dislessia",
    dyslexia_friendly_font_description:
      "Usa OpenDyslexic, un carattere progettato per la leggibilità",
    text_spacing: "Spaziatura testo",
    text_spacing_description:
      "Aumenta l'altezza della riga, la spaziatura delle lettere e delle parole",
    reduce_motion: "Riduci movimento",
    reduce_motion_description: "Riduci al minimo animazioni e transizioni",
    compact_mode: "Modalità compatta",
    compact_mode_description: "Mostra più contenuti con meno spaziatura",
    enable_shortcuts_description:
      "Usa le scorciatoie da tastiera in tutta l'app",
    font_size_small: "Piccolo",
    font_size_default: "Predefinito",
    font_size_large: "Grande",
    font_size_extra_large: "Extra grande",
    colorblind_none: "Nessuno",
    colorblind_deuteranopia: "Deuteranopia",
    colorblind_tritanopia: "Tritanopia",
    colorblind_achromatopsia: "Scala di grigi",
    create_email_alias: "Crea alias email",
    email_aliases: "Alias email",
    custom_domains_label: "Domini personalizzati",
    standard_aliases: "Standard",
    create_alias: "Crea alias",
    alias_address: "Indirizzo alias",
    generate_random: "Genera casuale",
    alias_copied: "Alias copiato negli appunti",
    address_copied: "Indirizzo copiato negli appunti",
    set_as_primary: "Imposta come indirizzo principale",
    primary_badge: "Principale",
    primary_address_label: "Indirizzo principale",
    change_address: "Cambia indirizzo",
    address_change_title: "Cambia il tuo indirizzo",
    address_change_intro_lead: "Leggi che cosa cambia prima di continuare.",
    address_change_keep_old_title: "Mantieni {{email}}",
    address_change_keep_old_body:
      "I messaggi inviati a quell'indirizzo arrivano ancora nella tua posta in arrivo e puoi continuare a usarlo per accedere su tutti i dispositivi.",
    address_change_no_limit_title: "Il tuo vecchio indirizzo resta tuo",
    address_change_no_limit_body:
      "Non rientra nel limite di alias, nessun altro può prenderlo e non può essere eliminato.",
    address_change_once_title: "Un cambio ogni 30 giorni",
    address_change_once_body:
      "Dopo questo cambio, potrai cambiarlo di nuovo il {{date}}.",
    address_change_effect_alias_title: "{{email}} non è più un alias",
    address_change_effect_alias_body:
      "Le regole, gli inoltri, le firme e gli alias inversi che hai impostato per questo alias vengono rimossi. I messaggi inviati a questo indirizzo continuano ad arrivare, ora come indirizzo principale.",
    address_change_permanent_title: "Non puoi annullare questa scelta",
    address_change_permanent_body:
      "{{email}} non può tornare a essere il tuo indirizzo principale.",
    address_change_pick_title: "Scegli il tuo nuovo indirizzo",
    address_change_use_alias: "Usa uno dei tuoi alias",
    address_change_alias_placeholder: "Scegli un alias",
    address_change_alias_search: "Cerca alias",
    address_change_alias_no_results: "Nessun alias corrisponde alla ricerca.",
    address_change_use_new: "Scegli un nuovo indirizzo",
    address_change_name_rule:
      "Usa da 3 a 40 lettere, numeri o punti. Un punto non può aprire o chiudere l\\'indirizzo e i punti non possono ripetersi.",
    address_change_name_placeholder: "tuonome",
    primary_address_info:
      "I piani Supernova e Family ti permettono di cambiare indirizzo una volta ogni 30 giorni. Il tuo vecchio indirizzo resta tuo: continua a ricevere posta e ti fa ancora accedere.",
    primary_address_info_new_domain:
      "Se ti sei registrato prima del lancio di aster.me, puoi cambiare il tuo indirizzo in aster.me una volta gratis, con qualsiasi piano. I piani Supernova e Family ti permettono di cambiare indirizzo una volta ogni 30 giorni. Il tuo vecchio indirizzo resta tuo: continua a ricevere posta e ti fa ancora accedere.",
    address_change_checking: "Verifica della disponibilità",
    address_change_available: "{{email}} è disponibile",
    address_change_unavailable: "{{email}} non è disponibile",
    address_change_same_as_current: "Questo è già il tuo indirizzo",
    address_change_check_failed:
      "Impossibile verificare questo indirizzo. Riprova tra un momento.",
    address_change_review_title: "Controlla la modifica",
    address_change_from: "Ora",
    address_change_to: "Dopo",
    address_change_effect_sending: "I messaggi che invii partono da {{email}}.",
    address_change_effect_key:
      "La tua chiave di crittografia resta la stessa e acquisisce {{email}} come seconda identità.",
    address_change_effect_signed_in: "Resti connesso ovunque.",
    address_change_effect_final:
      "La modifica è definitiva. Per continuare, digita il tuo nuovo indirizzo.",
    address_change_type_to_confirm: "Digita {{email}} per confermare",
    address_change_password_title: "Conferma che sei tu",
    address_change_password_body: "Per continuare, inserisci la tua password.",
    address_change_code_resent: "Nuovo codice inviato.",
    address_change_code_title: "Inserisci il codice di conferma",
    address_change_code_inbox_tab:
      "Il pulsante per la posta in arrivo la apre in una nuova scheda e lascia aperta questa finestra.",
    address_change_resume: "Completa il cambio di indirizzo",
    address_change_code_body:
      "Cerca un codice di 6 cifre in {{email}}. Scade tra 15 minuti.",
    address_change_code_label: "Codice di conferma",
    address_change_done_title: "Il tuo indirizzo ora è {{email}}",
    address_change_done_body:
      "{{email}} continua a ricevere la posta e a farti accedere.",
    address_change_done_partial:
      "Il tuo indirizzo è cambiato, ma la tua chiave di crittografia non ha completato l'aggiornamento. Fino ad allora, il nuovo indirizzo non è sulla tua chiave.",
    address_change_updating_key: "Aggiornamento della chiave di crittografia",
    address_change_failed: "Impossibile cambiare il tuo indirizzo. Riprova.",
    address_change_code_too_many:
      "Troppi codici errati. Per ricevere un nuovo codice, riavvia la modifica.",
    address_change_code_expired:
      "Il codice è scaduto. Per riceverne uno nuovo, riavvia la modifica.",
    address_change_taken_now:
      "Qualcuno ha gia preso quell'indirizzo. Scegline un altro.",
    address_change_code_invalid: "Il codice non è corretto.",
    address_change_locked_plan:
      "Cambiare indirizzo è una funzione di Supernova e Family.",
    address_change_locked_cooldown:
      "Puoi cambiare di nuovo indirizzo il {{date}}.",
    address_change_locked_cooldown_unknown:
      "Hai cambiato indirizzo negli ultimi 30 giorni, quindi non puoi ancora cambiarlo di nuovo.",
    address_change_once_unknown:
      "Dopo questo cambio, potrai cambiarlo di nuovo tra 30 giorni.",
    address_change_free_title:
      "Il tuo passaggio ad aster.me è gratuito",
    address_change_free_body:
      "Puoi farlo una volta, con qualsiasi piano. Le modifiche successive seguono il limite del tuo piano.",
    address_change_free_info:
      "Puoi cambiare il tuo indirizzo in aster.me una volta gratis, con qualsiasi piano. Il tuo vecchio indirizzo resta tuo: continua a ricevere posta e ti fa ancora accedere.",
    address_change_password_wrong: "Questa password non è corretta.",
    address_change_not_eligible:
      "Al momento non puoi cambiare il tuo indirizzo.",
    address_change_too_many_requests:
      "Hai avviato troppi cambi di indirizzo. Riprova tra un'ora.",
    address_change_resend_too_soon:
      "Attendi un momento prima di chiedere un altro codice.",
    address_change_send_failed:
      "Impossibile inviare il codice. Riprova tra qualche minuto.",
    address_change_invalid_address:
      "Questo indirizzo non è valido. Scegline un altro.",
    address_change_locked_account_kind:
      "Solo gli account personali possono cambiare il proprio indirizzo.",
    address_change_locked_custom_domain:
      "Gli indirizzi sul tuo dominio non si possono cambiare qui.",
    address_change_locked_unavailable:
      "La modifica dell'indirizzo non è disponibile al momento.",
    address_change_eligibility_failed:
      "Impossibile verificare se puoi cambiare il tuo indirizzo.",
    address_change_domain_label: "Dominio",
    primary_address_set: "Indirizzo principale aggiornato",
    primary_address_reset: "Ripristina l'indirizzo predefinito",
    also_receives_at: "Riceve anche su {{email}}",
    alias_grace_days: "{{days}}g rimanenti",
    domain_grace_days: "{{days}}g rimanenti",
    domain_grace_upgrade_hint:
      "Esegui l'upgrade per mantenere attivo questo dominio",
    domain_shared_by: "Condiviso da {{owner}}",
    domain_shared_hint:
      "Questo dominio appartiene a un altro membro del tuo piano Famiglia. Solo il proprietario può modificarne le impostazioni.",
    domain_shared_label: "Condiviso",
    alias_reserved: "Riservato",
    alias_original_label: "Indirizzo originale",
    alias_original_hint:
      "Non conta nel limite di alias e resta attivo per continuare a ricevere la posta.",
    alias_grace_upgrade_hint:
      "Esegui l'upgrade per mantenere attivo questo alias",
    alias_reserved_upgrade_hint: "Esegui l'upgrade per riattivare questo alias",
    invalid_address: "Inserisci un indirizzo email valido.",
    alias_already_taken: "Questo alias è già in uso. Provane un altro.",
    alias_create_failed:
      "Impossibile creare questo alias. Riprova. Gli altri alias non sono cambiati.",
    alias_generate_failed: "Impossibile generare un alias. Riprova.",
    alias_invalid:
      "Questo alias non è valido. Usa solo lettere, numeri, punti, trattini bassi e trattini.",
    domain_not_available:
      "Questo dominio non è disponibile al momento. Provane un altro.",
    failed_create_address: "Impossibile salvare questo indirizzo. Riprova.",
    domain_limit_reached: "Limite domini raggiunto",
    add_custom_domain: "Aggiungi dominio personalizzato",
    domain_name_label: "Nome dominio",
    invalid_domain: "Inserisci un dominio valido.",
    failed_add_domain:
      "Impossibile aggiungere questo dominio. Riprova. Gli altri domini non sono cambiati.",
    configure_dns_for: "Configura DNS per {{domain}}",
    dns_instruction_login: "Accedi al tuo registrar di dominio o provider DNS",
    dns_instruction_navigate: "Vai alla gestione DNS del tuo dominio",
    dns_instruction_add_txt:
      "Aggiungi un nuovo record TXT con l'host e il valore mostrati di seguito",
    dns_instruction_save_wait: "Salva le modifiche e attendi la propagazione",
    dns_instruction_add_mx:
      "Aggiungi un nuovo record MX nelle tue impostazioni DNS",
    dns_instruction_set_priority:
      "Imposta la priorità e il server di posta come mostrato di seguito",
    dns_instruction_save: "Salva le modifiche",
    dns_instruction_add_txt_settings:
      "Aggiungi un nuovo record TXT nelle tue impostazioni DNS",
    dns_instruction_set_spf:
      "Imposta il valore sul record SPF mostrato di seguito",
    dns_instruction_merge_spf:
      "Se hai già un record SPF, aggiungi la direttiva include: al tuo record esistente",
    dns_instruction_set_dkim:
      "Imposta il valore sulla chiave DKIM mostrata di seguito",
    dns_instruction_set_dmarc_host:
      "Copia il nome host mostrato qui sotto nel campo host",
    dns_instruction_set_dmarc_value:
      "Imposta il valore sul criterio DMARC mostrato di seguito",
    edit_external_account: "Modifica account esterno",
    add_external_account: "Aggiungi account esterno",
    edit_account: "Modifica account",
    save_account: "Salva account",
    update_account_button: "Aggiorna account",
    security_manual: "Manuale",
    security_auto: "Automatico",
    security_implicit: "Implicito",
    security_none_warning:
      "Senza crittografia, la password e le email possono viaggiare senza protezione tra Aster e l'altro provider.",
    security_none: "Nessuno",
    email_required: "Inserisci un indirizzo email.",
    valid_email_required:
      "Inserisci un indirizzo email valido, ad esempio nome@example.com.",
    incoming_server_required: "Inserisci il server di posta in entrata.",
    private_address_error:
      "Inserisci un server di posta pubblico, non un indirizzo locale o privato. Usa il nome host pubblico fornito dal tuo provider.",
    username_required: "Inserisci un nome utente per questo account.",
    password_required: "Inserisci una password per questo account.",
    connection_timeout_error: "Inserisci un timeout tra 5 e 120 secondi.",
    fill_server_first:
      "Per testare la connessione, inserisci prima il server, il nome utente e la password.",
    fill_smtp_first:
      "Per testare il server in uscita, inserisci prima i relativi dettagli.",
    fill_connection_first:
      "Per testare la connessione, inserisci prima i dettagli della connessione.",
    connection_test_failed:
      "Il test di connessione non è riuscito. Controlla il server, la porta e la password qui sotto. La connessione salvata non è cambiata.",
    account_updated: "Account aggiornato",
    account_added: "Account aggiunto",
    account_settings_not_saved:
      "Account salvato, ma le impostazioni di sincronizzazione e avanzate non sono state salvate",
    failed_update_account:
      "Impossibile aggiornare questo account. Riprova. Le impostazioni precedenti sono ancora attive.",
    failed_add_account: "Impossibile aggiungere questo account. Riprova.",
    switch_failed: "Impossibile cambiare account. Riprova.",
    unexpected_error: "Si è verificato un errore. Riprova.",
    failed_sync:
      "La sincronizzazione non è stata completata. Aster Mail riproverà automaticamente e la tua posta su entrambi i lati è al sicuro.",
    failed_delete_emails_external:
      "Impossibile rimuovere queste email dall'account collegato. Riprova.",
    failed_fetch_folders_external:
      "Impossibile caricare le cartelle dall'account collegato. Riprova.",
    external_sign_in_rejected:
      "Il server di posta non ha accettato questo nome utente e questa password. Li controlli di nuovo. Se il suo provider richiede una password per app, inserisca quella.",
    external_mailbox_access_off:
      "Il tuo provider email ha accettato l'accesso, ma non ha aperto la casella di posta. Per usare questo account, attiva l'accesso IMAP nelle impostazioni del tuo account email, quindi riprova.",
    external_server_unreachable:
      "Aster Mail non è riuscito a connettersi a questo server di posta. Controlli il nome del server, la porta e l'impostazione di sicurezza, poi riprovi.",
    external_reconnect_required:
      "Il suo provider non accetta più l'accesso salvato per questo account. Per continuare a usarlo, ricolleghi l'account.",
    external_message_rejected:
      "Il server di posta di questo account ha rifiutato di inviare questo messaggio.",
    external_send_reconnect_required:
      "Per inviare da questo account, lo ricolleghi e consenta ad Aster Mail di inviare posta.",
    external_provider_not_ready:
      "Il tuo provider ha accettato l'accesso, ma non ha ancora aperto la casella di posta per Aster Mail. Attendi qualche minuto, poi riprova.",
    oauth_folder_picker_title: "Scelga le cartelle da sincronizzare",
    oauth_folder_picker_description:
      "Aster Mail copia solo la posta delle cartelle che seleziona. La posta in arrivo è già selezionata.",
    oauth_folder_picker_load_failed:
      "Impossibile caricare le cartelle di questo account.",
    oauth_folder_picker_none_selected: "Selezioni almeno una cartella.",
    oauth_folder_picker_start: "Avvia sincronizzazione",
    show_password_toggle: "Mostra password",
    hide_password_toggle: "Nascondi password",
    hide_smtp_password: "Nascondi password SMTP",
    show_smtp_password: "Mostra password SMTP",
    please_enter_password: "Inserisci la tua password per continuare.",
    please_enter_2fa_code:
      "Inserisci il codice attuale della tua app di autenticazione.",
    invalid_2fa_code:
      "Il codice non corrisponde. Inserisci il codice attuale della tua app di autenticazione.",
    incorrect_password_error:
      "Password errata. Riprova. Il tuo account non è bloccato.",
    failed_retrieve_auth: "Impossibile caricare i dati di accesso. Riprova.",
    failed_verify_password: "Password errata. Riprova.",
    failed_export_private_key:
      "Impossibile esportare la chiave. Riprova. La chiave non è cambiata.",
    type_regenerate: "Digita regenerate",
    client_side_encryption: "Crittografia lato client",
    client_side_encryption_description:
      "Tutta la crittografia avviene nel tuo browser prima che i dati lascino il tuo dispositivo",
    zero_knowledge_storage: "Archiviazione zero-access",
    zero_knowledge_storage_description:
      "Le email archiviate sono crittografate con chiavi che possiedi solo tu.",
    email_content_attachments: "Contenuto email e allegati",
    folder_names_structure: "Nomi e struttura delle cartelle",
    drafts_signatures: "Bozze e firme",
    contact_information_label: "Informazioni di contatto",
    auto_discover_keys_description:
      "Cerca le chiavi dei destinatari tramite WKD, DANE e keyserver mentre scrivi",
    key_published_wkd: "Chiave pubblicata su WKD",
    key_removed_wkd: "Chiave rimossa da WKD",
    failed_publish_wkd:
      "Impossibile pubblicare la chiave pubblica nella directory pubblica. Riprova. Le tue chiavi non sono cambiate.",
    failed_remove_wkd:
      "Impossibile rimuovere la chiave dalla directory pubblica. Riprova.",
    key_published_keyserver: "Chiave pubblicata sul keyserver",
    keyserver_publish_unconfirmed:
      "Richiesta di pubblicazione inviata, ma non è stato possibile confermarne lo stato.",
    failed_publish_keyserver:
      "Impossibile pubblicare la chiave pubblica sul keyserver. Riprova.",
    mailto_unregister_manual:
      "Per impedire ad Aster Mail di aprire i link mailto, rimuovi il gestore nelle impostazioni del browser.",
    failed_save_setting: "Impossibile salvare l'impostazione. Riprova.",
    keys_cannot_remove_keyservers:
      "Una volta che una chiave è su un keyserver pubblico, non può essere rimossa. Valuta attentamente prima di pubblicarla.",
    copied_to_clipboard: "Copiato negli appunti",
    category_storage_limits: "Archiviazione e limiti",
    category_email_features: "Funzionalità email",
    category_organization: "Organizzazione",
    category_security_plans: "Sicurezza",
    category_privacy: "Privacy",
    category_import_export: "Importazione ed esportazione",
    category_support: "Supporto",
    category_apps_integrations: "App e integrazioni",
    feature_secure_storage: "Archiviazione sicura",
    feature_max_attachment: "Dimensione massima allegato",
    feature_daily_send_limit: "Limite invii giornalieri",
    feature_email_retention: "Conservazione email",
    feature_e2e_encryption: "Crittografia end-to-end",
    feature_zero_knowledge: "Architettura zero-access",
    feature_email_aliases: "Alias email",
    feature_custom_domains: "Domini personalizzati",
    feature_scheduled_sending: "Invio programmato",
    feature_undo_send: "Annulla invio",
    feature_read_receipts: "Conferme di lettura",
    feature_email_templates: "Modelli email",
    feature_auto_responder: "Risponditore automatico",
    feature_smart_folders: "Cartelle intelligenti",
    feature_advanced_search: "Ricerca avanzata",
    feature_contacts: "Contatti",
    feature_contact_groups: "Gruppi di contatti",
    feature_two_factor: "Autenticazione a due fattori",
    feature_recovery_codes: "Codici di recupero",
    feature_password_folders: "Cartelle protette da password",
    feature_session_management: "Gestione sessioni",
    feature_login_notifications: "Notifiche di accesso",
    feature_encrypted_exports: "Esportazioni crittografate",
    feature_hardware_key: "Supporto chiave hardware",
    feature_no_ads: "Nessuna pubblicità",
    feature_no_tracking: "Nessun tracciamento",
    feature_anonymous_signup: "Registrazione anonima",
    feature_tor_support: "Supporto Tor",
    feature_link_tracking: "Protezione tracciamento link",
    feature_remote_image_blocking: "Blocco immagini remote",
    feature_import_gmail: "Importa da Gmail",
    feature_import_outlook: "Importa da Outlook",
    feature_export_emails: "Esporta email",
    feature_export_contacts: "Esporta contatti",
    feature_help_center: "Accesso al centro assistenza",
    feature_community_forum: "Forum della community",
    feature_email_support: "Supporto via email",
    feature_priority_support: "Supporto prioritario",
    feature_response_time: "Tempo di risposta",
    feature_web_app: "App web",
    feature_android_app: "App Android",
    feature_desktop_app: "App desktop",
    feature_browser_extension: "Estensione browser",
    feature_caldav: "Aster Calendar",
    feature_labels: "Etichette",
    feature_mbox_import: "Importazione MBOX",
    feature_two_factor_auth: "Autenticazione a due fattori",
    feature_password_protected_folders: "Cartelle protette da password",
    feature_link_tracking_protection: "Protezione tracciamento link",
    feature_ios_app: "App iOS",
    feature_imap_smtp: "Accesso IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Accesso API",
    feature_100_emails: "100 email",
    feature_200_emails: "200 email",
    feature_500_emails: "500 email",
    feature_10_seconds: "10 secondi",
    feature_30_seconds: "30 secondi",
    feature_60_seconds: "60 secondi",
    feature_30_days: "30 giorni",
    feature_1_year: "1 anno",
    feature_48_hours: "48 ore",
    feature_24_hours: "24 ore",
    plan_personal: "Personale",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Gratuito",
    per_month: "/mese",
    for_life: "per sempre",
    back_to_plans: "Torna ai piani",
    compare_all_features: "Confronta tutte le funzionalità",
    continue_with_plan: "Continua con {{plan}}",
    select_your_plan: "Seleziona il tuo piano",
    plan_features: "Funzionalità di {{plan}}",
    all_plans_include_privacy:
      "Tutti i piani includono le nostre funzionalità base di privacy e sicurezza.",
    upgrade_downgrade_anytime:
      "Aggiorna o declassa in qualsiasi momento dalle tue impostazioni.",
    features: "Funzionalità",
    protect_folder: "Proteggi cartella",
    unlock_folder: "Sblocca cartella",
    change_folder_password: "Cambia password",
    remove_folder_password: "Rimuovi password",
    folder_password: "Password cartella",
    set_password: "Imposta password",
    unlock_button: "Sblocca",
    update_password_button: "Aggiorna password",
    remove_protection: "Rimuovi protezione",
    submit: "Invia",
    enter_strong_password: "Inserisci una password forte",
    re_enter_password: "Reinserisci la tua password",
    keep_saved_password: "Lascia vuoto per mantenere la password salvata",
    enter_your_password: "Inserisci la tua password",
    enter_current_password_folder: "Inserisci la password attuale",
    enter_new_password_folder: "Inserisci la nuova password",
    re_enter_new_password: "Reinserisci la nuova password",
    enter_password_to_confirm: "Inserisci la tua password per confermare",
    password_min_8: "Usa almeno 8 caratteri.",
    passwords_do_not_match_folder:
      "Le password non corrispondono. Inseriscile di nuovo.",
    choose_stronger_password:
      "Questa password è debole. Usa una password più lunga o più varia.",
    enter_password_required: "Inserisci la tua password per continuare.",
    enter_current_password_required: "Inserisci la tua password attuale.",
    new_password_min_8: "Usa almeno 8 caratteri.",
    new_passwords_do_not_match:
      "Le password non corrispondono. Inseriscile di nuovo.",
    choose_stronger_new_password:
      "Questa password è debole. Usa una password più lunga o più varia.",
    enter_password_confirm_required:
      "Inserisci la tua password per continuare.",
    no_password_recovery_title: "Questa password non può essere recuperata.",
    no_password_recovery_desc:
      "Se dimentichi questa password, nessuno potrà recuperare questa cartella per te. Conservala in un luogo sicuro.",
    folder_protected_desc:
      "Questa cartella è protetta. Inserisci la tua password per accedere al suo contenuto.",
    remove_protection_warning_title: "Rimuovi la password di questa cartella",
    remove_protection_warning_desc:
      "Dopo questa modifica, chiunque acceda al tuo account potrà leggere questa cartella senza una password separata. Assicurati che il tuo account sia ben protetto.",
    password_strength_label: "Forza della password",
    all_emails_conversations: "Tutte le email e le conversazioni",
    drafts_templates: "Bozze e modelli",
    custom_folders_labels: "Cartelle ed etichette personalizzate",
    contacts_address_book: "Contatti e rubrica",
    account_preferences_settings: "Preferenze e impostazioni dell'account",
    encryption_keys_security: "Chiavi di crittografia e dati di sicurezza",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Digita {word} qui",
    enter_your_password_placeholder: "Inserisci la tua password",
    all_info_permanently_deleted:
      "Tutte le tue informazioni verranno eliminate definitivamente.",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "Cambia la dimensione del testo delle email e di parte del testo dell'app. Per ingrandire tutto, usa lo zoom del browser.",
    font_size_reset: "Ripristina",
    font_size_decrease: "Testo più piccolo",
    font_size_increase: "Testo più grande",
    font_size_description_desktop:
      "Cambia la dimensione del testo delle email e di parte del testo dell'app. Per ingrandire tutto, modifica Dimensione dell'interfaccia in Aspetto.",
    interface_zoom: "Dimensione dell'interfaccia",
    interface_zoom_description:
      "Ingrandisce o riduce testo, icone e spaziatura in tutta l'app.",
    interface_zoom_shortcut:
      "Per cambiare la dimensione con la tastiera, premi Ctrl+Più o Ctrl+Meno. Per ripristinarla, premi Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Per cambiare la dimensione con la tastiera, premi Comando+Più o Comando+Meno. Per ripristinarla, premi Comando+0.",
    vision_description: "Impostazioni per una migliore visibilità e contrasto",
    color_vision_description:
      "Applica filtri colore per adattare l'interfaccia alle carenze nella visione dei colori",
    reading_description:
      "Regola carattere e spaziatura per migliorare la leggibilità",
    motion_layout_description:
      "Controlla animazioni e densità dell'interfaccia",
    keyboard_shortcuts_description:
      "Usa scorciatoie da tastiera per azioni comuni",
    manage_encryption_description:
      "Gestisci le tue chiavi di crittografia e il recupero dell'account",
    password_required_title: "Password richiesta",
    enter_password_view_settings:
      "Inserisci la tua password per visualizzare le impostazioni di crittografia",
    created_date: "Creata il {{date}}",
    export_public_key_label: "Esporta chiave pubblica",
    export_private_key_label: "Esporta chiave privata",
    export_private_key_warning:
      "Conserva il file in un posto sicuro e non condividerlo mai. Chiunque lo possieda può leggere la tua posta.",
    export_two_factor_hint:
      "Il tuo account usa l'autenticazione a due fattori. Inserisci il codice attuale della tua app di autenticazione per continuare.",
    verify_identity_export:
      "Verifica la tua identità per esportare la tua chiave privata",
    two_fa_code_label: "Codice 2FA",
    codes_remaining_count: "{{remaining}} di {{total}} rimanenti",
    codes_used_count: "{{used}} usati",
    running_low_warning:
      "Stai esaurendo i codici di recupero. Generane un nuovo set e conservalo in un luogo sicuro.",
    download_pdf: "Scarica PDF",
    regenerate_codes_label: "Rigenera codici",
    regenerate_codes_warning:
      "I tuoi codici di recupero attuali smettono di funzionare non appena ne generi di nuovi. Salva il nuovo set in un luogo sicuro prima di chiudere questa finestra. Digita",
    end_to_end_encrypted: "Crittografia end-to-end",
    all_data_protected:
      "Le email archiviate sono crittografate con chiavi che possiedi solo tu. Aster può vedere i dati di consegna, come indirizzi e orari.",
    pgp_compatible: "Compatibile PGP",
    pgp_compatible_description: "Invia email crittografate a chiunque usi PGP.",
    emails_decrypted: "Email decrittate",
    last_decryption: "Ultima decrittazione",
    encryption_behavior: "Comportamento crittografia",
    control_encryption_description:
      "Controlla come la crittografia viene applicata alle tue email",
    encryption_title: "Crittografia",
    alias_limit_all_used:
      "Hai usato {{used}} dei {{count}} alias del tuo piano attuale.",
    alias_forwards_description:
      "Crea un nuovo indirizzo che inoltra alla tua casella di posta.",
    address_label: "Indirizzo",
    display_name_sender_note:
      "Mostrato come nome mittente quando rispondi da questo alias.",
    aliases_description:
      "Crea indirizzi email alternativi che inoltrano alla tua casella principale. Usali per proteggere la tua privacy o organizzare la posta in arrivo.",
    twin_address_reserved: "Riservato a te",
    twin_address_available: "Disponibile per te",
    twin_address_reserved_multiple: "Riservato a te su {{ count }} domini",
    twin_address_create: "Crea alias",
    twin_address_dismiss: "Ignora",
    custom_domain_addresses_note:
      "Puoi anche creare indirizzi sui tuoi domini personalizzati verificati.",
    alias_taken_try_different:
      "Questo alias è già in uso. Prova un nome diverso.",
    upgrade_plan_more_aliases:
      "Aggiorna il tuo piano per creare più alias e ottenere più funzionalità.",
    upgrade_plan_more_domains:
      "Aggiorna il tuo piano per aggiungere più domini e ottenere più funzionalità.",
    custom_domains_not_available: "Domini personalizzati non disponibili",
    no_aliases_yet:
      "Nessun alias aggiuntivo ancora. Creane uno per proteggere la tua privacy.",
    no_domains_yet: "Nessun dominio personalizzato ancora",
    add_first_domain:
      "Aggiungi il tuo primo dominio personalizzato per iniziare",
    continue_setup: "Continua configurazione",
    verified_count: "{{count}}/5 verificati",
    domain_receives_mail_send_pending:
      "Riceve posta. Per inviare da questo dominio, completa la configurazione.",
    used_count: "{{current}} / {{max}} usati",
    domains_usage_tip:
      "You have used {{current}} of {{max}} domains on your plan.",
    domains_app_what_you_can_do: "What you can do",
    domains_app_know_heading: "Good to know",
    domains_app_know_middleman_title: "Aster handles the registrar for you",
    domains_app_know_middleman_desc:
      "Aster registers and manages your domain through NameSilo, an ICANN-accredited registrar. You work only with Aster, and you never need a separate registrar account.",
    domains_app_know_privacy_title: "Your details stay private",
    domains_app_know_privacy_desc:
      "Aster keeps your contact details out of public WHOIS where the registry allows. A few extensions require public data, and Aster cannot hide it there.",
    domains_app_know_accurate_title: "Registration details must be accurate",
    domains_app_know_accurate_desc:
      "ICANN rules require accurate contact details for every domain. A domain with false details can be suspended.",
    domains_app_know_transfer_title: "New domains are locked for 60 days",
    domains_app_know_transfer_desc:
      "ICANN rules lock every new registration and transfer for 60 days. You can move the domain to another registrar after that.",
    domains_app_know_renew_title: "Renewals keep your addresses working",
    domains_app_know_renew_desc:
      "You see the renewal price before you pay. If a domain expires, its website and email addresses stop working, so turn on automatic renewal or renew it yourself.",
    domains_app_know_refund_title: "Registrations are final",
    domains_app_know_refund_desc:
      "Check the name before you pay. If the domain becomes unavailable before Aster registers it, you are refunded automatically.",
    domains_app_info_dns:
      "DNS records are public settings that tell the internet where to deliver your mail and how to check it came from you. MX records receive mail. SPF, DKIM, and DMARC help other servers trust mail from your domain.",
    domains_app_info_whois:
      "WHOIS is a public directory that lists who registered a domain. Aster keeps your details out of it where the registry allows.",
    domains_app_info_icann:
      "ICANN is the nonprofit that sets the rules for domain names. Every registrar must follow them.",
    domains_app_info_lock:
      "A registrar lock stops a domain from moving to another registrar. ICANN requires it for the first 60 days after a new registration or transfer.",
    domains_app_terms: "Terms of service",
    domains_app_moved_note:
      "Your current domains have moved over to Aster Domains automatically. Nothing has changed, and this is a new interface for the same domains.",
    domain_action_hide_records: "Hide DNS records",
    domain_action_manage_dns: "Edit DNS records",
    domain_action_registration: "Renewal and registration",
    domains_app_process_heading: "How it works",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Search for a name, transfer one in, or connect your own.",
    domains_app_step_register_title: "Pay and register",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "Set up DNS",
    domains_app_step_dns_desc: "Aster adds and checks your mail records.",
    domains_app_step_address_title: "Add addresses",
    domains_app_step_address_desc:
      "Create addresses on the domain and use them in Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "See the price first, then turn on automatic renewal.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Register domains, manage your DNS, and run everything through Aster as your DNS provider.",
    domains_app_register_title: "Register new domains",
    domains_app_register_desc:
      "Search for a domain and buy it. Aster sets up your mail DNS records for you.",
    domains_app_transfer_title: "Transfer domains in",
    domains_app_transfer_desc:
      "Move a domain you already own to Aster and manage it in one place.",
    domains_app_dns_title: "Manage your DNS",
    domains_app_dns_desc:
      "Edit records, check your email setup, and control renewals without leaving Aster.",
    domains_app_connect_title: "Connect a domain you own",
    domains_app_connect_desc:
      "Keep your registrar and use the domain with Aster Mail addresses.",
    domains_app_more_note:
      "We may add more services to Aster Domains, and some may be free with your Aster account.",
    domains_app_open: "Open Aster Domains",
    domains_app_path_heading: "Which one are you?",
    domains_app_path_own_title: "I already have a domain",
    domains_app_path_own_desc:
      "Keep it at your current registrar. Aster shows you the DNS records to add there, then checks them for you.",
    domains_app_manage_cta: "Manage my domains",
    domains_app_path_own_cta: "Add my domain",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Search for a name and buy it from Aster. We set up all DNS records for you, so there is nothing to copy.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "Learn more",
    app_version_tip:
      "This is your current version number. It tells you which release of {{product}} you are using. Include it when you contact support so we can match your report to the right release, and check Settings to see if an update is available.",
    alias_usage_remaining: "Ti restano {{count}} alias nel tuo piano",
    alias_usage_remaining_one: "Ti resta {{count}} alias nel tuo piano",
    alias_usage_remaining_other: "Ti restano {{count}} alias nel tuo piano",
    alias_cap_upsell_benefit:
      "{{plan}} ti offre {{aliases}} alias a {{price}} al mese.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} ti offre alias illimitati a {{price}} al mese.",
    alias_cap_upsell_alternative:
      "{{plan}} rimuove il limite di alias se ti serve di più.",
    alias_cap_upsell_title: "Ottieni più alias",
    alias_cap_upsell_cta: "Passa a {{plan}}",
    special_offer_button: "Offerta speciale",
    special_offer_title: "Email privata a metà prezzo",
    special_offer_subtitle: "50% di sconto sui primi 12 mesi",
    special_offer_terms: "{{percent}}% di sconto sui primi {{months}} mesi",
    special_offer_price_period: "al mese",
    special_offer_save_badge: "Risparmia il {{percent}}%",
    special_offer_unavailable:
      "Questa offerta non è più disponibile. Puoi comunque passare a un piano superiore al prezzo normale.",
    special_offer_checkout_error: "Impossibile avviare il pagamento. Riprova.",
    special_offer_was_price: "Prima {{price}} al mese",
    special_offer_original_price: "Prezzo originale: {{price}}",
    special_offer_cta: "Ottieni il {{percent}}% di sconto",
    special_offer_feature_aliases: "Alias illimitati",
    special_offer_feature_vanguard: "Sicurezza avanzata con Vanguard",
    special_offer_feature_storage: "500 GB di spazio crittografato",
    special_offer_why_body:
      "Aster è un'azienda indipendente con un piccolo team, e il tuo supporto per noi conta molto. Gli abbonamenti mantengono attivo il servizio e ci permettono di continuare a sviluppare Aster con cura ogni giorno. Questa offerta ti rende più facile iniziare.",
    special_offer_why_label: "Perché questa offerta?",
    special_offer_feature_vanguard_body:
      "Blocco dell'app e protezione avanzata della privacy.",
    special_offer_feature_domains_body: "Invia da indirizzi sui tuoi domini.",
    special_offer_feature_domains: "Fino a 30 domini personalizzati",
    special_offer_feature_storage_body: "Spazio per anni di email e file.",
    special_offer_feature_aliases_body:
      "Dai a ogni sito un indirizzo tutto suo.",
    special_offer_fine_print:
      "Paghi {{offer_price}} al mese per i primi {{months}} mesi. Il piano si rinnova poi a {{price}} al mese finché non lo annulli in Impostazioni.",
    special_offer_dismiss: "Non mostrare più questa offerta",
    special_offer_dismissed_toast: "Non te lo mostreremo più.",
    special_offer_success_title: "Grazie. Ora hai Nova.",
    special_offer_success_body:
      "Grazie per l'abbonamento. Il tuo supporto significa molto per noi.",
    special_offer_hero_duration: "per {{months}} mesi",
    special_offer_price_period_year: "all'anno",
    special_offer_hero_duration_year: "per il primo anno",
    special_offer_fine_print_year:
      "Paghi {{offer_price}} per il primo anno. Il piano si rinnova poi a {{price}} all'anno finché non lo annulli in Impostazioni.",
    special_offer_billing_period: "Periodo di fatturazione",
    special_offer_black_friday_title:
      "Black Friday: {{percent}}% di sconto per {{months}} mesi",
    special_offer_black_friday_body:
      "Ottieni il {{percent}}% di sconto su qualsiasi piano annuale, o su qualsiasi piano mensile tranne Star, per i primi {{months}} mesi.",
    holiday_offer_hero_off: "DI SCONTO",
    holiday_offer_hero_first_months: "per i tuoi primi {{months}} mesi",
    holiday_offer_title:
      "Offerta delle feste: {{percent}}% di sconto per {{months}} mesi",
    holiday_offer_body:
      "Ottieni il {{percent}}% di sconto sui primi {{months}} mesi di qualsiasi piano annuale o di qualsiasi piano mensile tranne Star.",
    holiday_offer_mode_label: "Per chi è l'offerta",
    holiday_offer_for_me: "Per me",
    holiday_offer_as_gift: "Come regalo",
    holiday_gift_choose_plan: "Scegli un piano da regalare",
    holiday_gift_for_term: "per {{term}}",
    gift_term_1_month: "1 mese",
    gift_term_3_months: "3 mesi",
    gift_term_6_months: "6 mesi",
    gift_term_1_year: "1 anno",
    gift_length_label: "Durata del regalo",
    gift_star_min_term: "Disponibile da 3 mesi",
    gift_button_hide: "Nascondi il pulsante regalo",
    gift_button_dont_show: "Non mostrare più il pulsante regalo",
    gift_button_hidden_toast: "Il pulsante regalo è nascosto.",
    gift_error_limit_reached:
      "Hai acquistato il numero massimo di regali per questa offerta.",
    gift_error_checkouts_open:
      "Hai diversi acquisti di regali non completati. Riprova più tardi.",
    gift_error_unavailable: "I regali non sono disponibili al momento.",
    gift_error_already_redeemed: "Questo regalo è già stato riscattato.",
    gift_error_void: "Questo regalo non è più valido.",
    gift_error_not_found:
      "Questo link regalo non è valido. Controlla di aver copiato il link completo.",
    gift_error_own_purchase:
      "Non puoi riscattare un regalo che hai acquistato. Invia il link alla persona a cui è destinato.",
    gift_error_recipient_has_plan:
      "Questo account ha già un piano a pagamento. Per usare questo regalo, accedi con un account del piano gratuito.",
    gift_error_generic: "Si è verificato un errore. Riprova.",
    gift_status_ready: "Pronto da inviare",
    gift_status_redeemed: "Riscattato",
    gift_status_void: "Non più valido",
    gift_link_copied: "Link regalo copiato",
    gift_row_title: "{{plan}} per {{term}}",
    gift_copy_link: "Copia link",
    gift_buy_unavailable: "I regali non sono in vendita al momento.",
    gift_purchase_received:
      "Grazie per l'acquisto. Il tuo link regalo apparirà qui tra un momento.",
    gift_purchase_cancelled:
      "Pagamento annullato. Non ti è stato addebitato nulla.",
    gift_back_to_mail: "Torna a Mail",
    gift_page_title: "Regali",
    gift_page_body:
      "Invia ogni link alla persona a cui è destinato. Per riscattarlo, accede o crea un account.",
    gift_pending:
      "Stiamo confermando il pagamento. Il tuo link regalo apparirà qui a breve.",
    gift_buy_title: "Fai un regalo",
    gift_redeem_unavailable_title: "Questo regalo non è disponibile",
    gift_redeemed_title: "Ora hai {{plan}}",
    gift_redeemed_body: "Il tuo regalo copre {{term}}.",
    gift_open_mail: "Apri Aster Mail",
    gift_redeem_title: "Hai ricevuto in regalo Aster {{plan}}",
    gift_redeem_body:
      "Qualcuno ti ha regalato {{term}} di Aster {{plan}}. Per riscattarlo, accedi con un account del piano gratuito.",
    gift_redeem_cta: "Riscatta regalo",
    gift_redeem_fine_print:
      "Il regalo si applica all'account con cui hai effettuato l'accesso.",
    gift_create_account: "Crea un account",
    gift_sign_in: "Accedi",
    gift_billing_entry_title: "Regala Aster",
    gift_billing_entry_body:
      "Acquista Aster per qualcuno e invia un link per riscattarlo.",
    gift_billing_entry_cta: "Fai un regalo",
    gift_hero_line: "Regala Aster al {{percent}}% in meno",
    gift_modal_title: "Regala Aster",
    gift_page_headline: "Regala Aster al {{percent}}% in meno",
    gift_recipient_benefit:
      "Riceve una casella di posta e un calendario privati e crittografati, senza pubblicità.",
    gift_offer_ends_on: "L'offerta termina il {{date}}",
    gift_features_title: "Cosa riceve con {{plan}}",
    gift_cta_full: "Regala {{term}} di {{plan}} a {{price}}",
    gift_how_it_works: "Paghi una volta. Il regalo non si rinnova mai.",
    gift_page_lead:
      "Regala a un amico o a un familiare email privata e un calendario privato, protetti dalla crittografia end-to-end. Scegli un piano e una durata, paga una sola volta e invia il link del regalo. Aster non ha pubblicità né investitori, quindi ogni regalo aiuta a finanziare ciò che verrà.",
    gift_history_title: "I tuoi regali",
    special_offer_ends_in: "Termina tra {{time}}",
    special_offer_not_on_star_monthly: "Non disponibile su Star mensile",
    special_offer_renews_at: "Si rinnova a {{price}} dopo {{months}} mesi",
    special_offer_prices_in_usd:
      "I prezzi sono in dollari statunitensi (USD), la valuta in cui paghi.",
    special_offer_success_title_plan: "Grazie. Ora hai {{plan}}.",
    special_offer_choose_plan: "Scegli un piano",
    plan_billing_terms:
      "Gli abbonamenti si rinnovano automaticamente alla tariffa standard finché non li annulli. Puoi annullare in qualsiasi momento in Impostazioni.",
    upgrade_offer_note:
      "Lo sconto del {{percent}}% viene applicato al pagamento.",
    dns_records_for_domain: "Record DNS per questo dominio:",
    add_dns_records_description:
      "Aggiungi questi record DNS al tuo registrar di dominio per verificare la proprietà e abilitare l'email:",
    domains_description:
      "Aggiungi il tuo dominio per creare indirizzi e inviare email dal tuo dominio. I domini verificati appaiono nel selettore dominio degli alias.",
    domains_page_description:
      "Usa il tuo dominio con Aster Mail. Aggiungi un dominio che possiedi già oppure acquistane uno nuovo e Aster Mail configura il DNS per te. I domini verificati appaiono nel selettore dominio degli alias.",
    add_or_buy_domain: "Aggiungi o acquista dominio",
    add_domain_you_own: "Aggiungi un dominio che possiedi",
    buy_new_domain: "Acquista un nuovo dominio",
    search_domains_placeholder: "Cerca nei tuoi domini",
    no_matching_domains: "Nessun dominio corrisponde alla tua ricerca.",
    domains_send_receive_description:
      "Aggiungi il tuo dominio per inviare e ricevere email. Avrai bisogno dell'accesso alle impostazioni DNS del tuo dominio per completare la verifica.",
    verification_failed_retry: "Verifica non riuscita. Riprova.",
    dns_propagation_close_note:
      "Le modifiche DNS possono richiedere fino a 48 ore per propagarsi. Puoi chiudere questa procedura guidata e verificare dopo.",
    configure_dns_description:
      "Segui ogni passaggio per configurare il tuo dominio. Aster verifica i record direttamente tramite DNS.",
    domain_input_description:
      "Inserisci il nome del tuo dominio. Dopo averlo aggiunto, Aster ti guida nella configurazione DNS.",
    domain_limit_all_used:
      "Hai usato tutti i {{count}} domini del tuo piano attuale.",
    domain_limit_all_used_one:
      "Il tuo piano attuale include 1 dominio e lo stai già usando.",
    domain_without_www_note: "Inserisci il tuo dominio senza www o https://",
    catch_all_label: "Cattura tutto",
    bimi_adj_added_title: "Titolo aggiunto.",
    bimi_adj_converted_inline_styles: "Stili inline convertiti in attributi.",
    bimi_adj_derived_view_box: "viewBox aggiunto.",
    bimi_adj_removed_doctype: "Dichiarazione del tipo di documento rimossa.",
    bimi_adj_removed_editor_data: "Dati dell'editor rimossi.",
    bimi_adj_removed_metadata: "Metadati rimossi.",
    bimi_adj_removed_position: "Spostamento di posizione rimosso.",
    bimi_adj_removed_size: "Larghezza e altezza fisse rimosse.",
    bimi_adj_removed_unsupported_attributes:
      "Attributi non supportati rimossi.",
    bimi_adj_set_tiny_ps_profile: "Profilo SVG impostato su Tiny PS.",
    bimi_adjustments_title:
      "Aster ha modificato il tuo file per soddisfare i requisiti:",
    bimi_auto_checking:
      "Aster controlla il record automaticamente finché questa pagina è aperta.",
    bimi_check_again: "Verifica di nuovo",
    bimi_checking: "Verifica in corso",
    bimi_choose_file: "Scegli file",
    bimi_dmarc_invalid:
      "Impossibile leggere il tuo record DMARC. Sostituiscilo con un record valido.",
    bimi_dmarc_missing: "Aggiungi un record DMARC con p=quarantine o p=reject.",
    bimi_dmarc_not_enforced:
      "Cambia la tua policy DMARC in p=quarantine o p=reject.",
    bimi_dmarc_organization_not_enforced:
      "Anche la policy DMARC del tuo dominio principale deve essere quarantine o reject.",
    bimi_dmarc_partial:
      "Rimuovi il tag pct dal tuo record DMARC oppure impostalo su 100.",
    bimi_dmarc_ready: "La tua policy DMARC è quarantine o reject.",
    bimi_dmarc_subdomain_policy_none:
      "Cambia il tag sp nel tuo record DMARC in quarantine o reject.",
    bimi_drop_here: "Trascina qui il tuo logo SVG.",
    bimi_err_doctype_entities:
      "Il file dichiara entità personalizzate, che non sono consentite.",
    bimi_err_empty: "L'immagine è vuota.",
    bimi_err_external_reference:
      "Il file rimanda a una risorsa esterna, che non è consentita.",
    bimi_err_invalid_reference:
      "Il file contiene un riferimento interno non valido.",
    bimi_err_invalid_value:
      "Il file contiene un valore di attributo non consentito.",
    bimi_err_malformed: "Il file non è un SVG valido.",
    bimi_err_missing_view_box:
      "L'immagine non ha un viewBox. Esportala con un viewBox.",
    bimi_err_not_square:
      "Il logo non è quadrato. Imposta larghezza e altezza uguali.",
    bimi_err_not_svg: "Il file non è un'immagine SVG.",
    bimi_err_not_utf8: "Il file non è un file SVG di testo.",
    bimi_err_raster_image:
      "Il file contiene un'immagine bitmap incorporata. Usa solo forme vettoriali.",
    bimi_err_script_content:
      "Il file contiene uno script, che non è consentito.",
    bimi_err_text_not_outlined:
      "Il logo contiene del testo. Converti il testo in tracciati prima di esportarlo.",
    bimi_err_too_complex:
      "L'immagine è troppo complessa. Semplificala ed esportala di nuovo.",
    bimi_err_too_large: "Il file è troppo grande.",
    bimi_err_unsupported_element: "Il file contiene elementi non consentiti.",
    bimi_err_unsupported_style:
      "Il file usa stili o effetti non consentiti, come filtri, maschere o fogli di stile.",
    bimi_error_domain_not_active:
      "Completa la configurazione di questo dominio prima di pubblicare un logo.",
    bimi_error_file_too_large: "Il file supera i 64 KB.",
    bimi_error_logo_required: "Carica un logo prima di pubblicare.",
    bimi_error_not_svg_file: "Scegli un file SVG.",
    bimi_error_throttled: "Attendi un momento, poi riprova.",
    bimi_errors_title: "Questo file non può essere usato come logo del brand:",
    bimi_last_checked: "Ultima verifica: {time}",
    bimi_logo_public_note:
      "Il tuo logo è pubblico. Chiunque riceva le tue email può vederlo.",
    bimi_logo_ready: "Il tuo logo soddisfa i requisiti.",
    bimi_managed_note:
      "Hai acquistato il dominio tramite Aster, quindi il record DNS viene aggiunto automaticamente.",
    bimi_preview_alt: "Anteprima del logo del tuo marchio",
    bimi_preview_dark: "Scuro",
    bimi_preview_inbox_subject: "Il tuo ultimo aggiornamento",
    bimi_preview_inbox_title: "Come appare nella posta in arrivo",
    bimi_preview_light: "Chiaro",
    bimi_publish: "Pubblica logo",
    bimi_publishing: "Pubblicazione in corso",
    bimi_record_conflict:
      "Esiste già un altro record BIMI per questo dominio. Rimuovilo in modo che resti solo questo record.",
    bimi_record_external:
      "Il record BIMI esistente punta a un altro host. Sostituiscilo con questo record per usare l'hosting di Aster.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "Il record non è ancora visibile. Le modifiche DNS possono richiedere fino a 48 ore.",
    bimi_record_removed:
      "Aster non trova più questo record. Aggiungilo di nuovo presso il tuo provider DNS.",
    bimi_record_published: "Il record è pubblicato.",
    bimi_record_title: "Aggiungi questo record presso il tuo provider DNS",
    bimi_record_type: "Tipo",
    bimi_copy_field: "Copia {field}",
    bimi_record_value: "Valore",
    bimi_replace_logo: "Sostituisci logo",
    bimi_req_auth_fail: "Verifica prima i record SPF e DKIM di questo dominio.",
    bimi_req_auth_ok: "SPF e DKIM sono verificati.",
    bimi_req_auth_title: "Autenticazione della posta",
    bimi_req_dmarc_title: "Applicazione di DMARC",
    bimi_req_not_checked: "Non ancora verificato.",
    bimi_requirements_title: "Requisiti",
    bimi_row_attention:
      "Il tuo logo è pubblicato, ma un requisito non è più soddisfatto.",
    bimi_row_draft: "Il tuo logo è pronto. Pubblicalo per iniziare a usarlo.",
    bimi_row_external:
      "Questo dominio ha un record BIMI che punta a un altro host.",
    bimi_row_inactive:
      "Completa la configurazione di questo dominio per aggiungere un logo del brand.",
    bimi_row_live: "Il tuo logo è pubblicato.",
    bimi_row_off:
      "Mostra il tuo logo accanto alle tue email nelle caselle di posta che supportano i logo del brand.",
    bimi_row_pending: "Aggiungi il record DNS, quindi verifica di nuovo.",
    bimi_row_pending_managed:
      "Il tuo record DNS è in fase di pubblicazione. L'operazione può richiedere alcuni minuti.",
    bimi_rule_safe: "Nessuno script o link esterno",
    bimi_rule_size: "32 KB o meno dopo l'ottimizzazione di Aster",
    bimi_rule_square: "Quadrato, con larghezza e altezza uguali",
    bimi_rule_svg: "File SVG",
    bimi_rule_vector:
      "Solo forme vettoriali, con il testo convertito in tracciati",
    bimi_rules_title: "Requisiti del file",
    bimi_set_up: "Configura",
    bimi_state_attention: "Richiede attenzione",
    bimi_state_draft: "Non pubblicato",
    bimi_state_external: "Gestito altrove",
    bimi_state_live: "Attivo",
    bimi_state_pending: "In attesa del DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Passaggio {current} di {total}",
    bimi_step_publish: "Pubblica",
    bimi_title: "Logo del brand",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Configura",
    mta_sts_state_locked: "Piani a pagamento",
    mta_sts_state_retiring: "Disattivazione in corso",
    mta_sts_state_pending_dns: "In attesa del DNS",
    mta_sts_state_pending_certificate: "Emissione del certificato",
    mta_sts_state_live: "Attivo",
    mta_sts_state_attention: "Richiede attenzione",
    mta_sts_row_off:
      "Richiedi connessioni crittografate per la posta inviata a questo dominio.",
    mta_sts_row_locked:
      "MTA-STS ospitato è disponibile con Nova, Supernova, Duo e Family.",
    mta_sts_row_retiring:
      "La tua policy si sta disattivando. I mittenti smettono di richiedere la crittografia quando scade la loro copia in cache.",
    mta_sts_row_pending_dns:
      "Aggiungi i record DNS indicati nelle impostazioni MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "Aster sta aggiungendo i record DNS per te. Può richiedere qualche minuto.",
    mta_sts_row_pending_certificate:
      "I tuoi record DNS sono pronti. Aster sta emettendo un certificato.",
    mta_sts_row_live: "I mittenti possono trovare la tua policy e usarla.",
    mta_sts_row_attention:
      "Qualcosa è cambiato. Apri le impostazioni MTA-STS per controllare.",
    mta_sts_row_inactive:
      "Per configurare MTA-STS, verifica prima questo dominio.",
    mta_sts_attention_plan:
      "Il tuo piano non include MTA-STS ospitato. Per mantenere la policy, passa a un piano superiore.",
    mta_sts_attention_domain:
      "Questo dominio non è verificato, quindi Aster non pubblica la tua policy. Per pubblicarla di nuovo, verifica il dominio.",
    mta_sts_attention_certificate:
      "Aster non è riuscito a emettere un certificato per l'host della policy. Controlla che il record CNAME corrisponda al valore indicato, poi controlla di nuovo.",
    mta_sts_attention_records:
      "Uno o più record DNS mancano o non corrispondono. Aggiornali con i valori indicati.",
    mta_sts_record_policy_host: "Host della policy",
    mta_sts_record_policy_id: "ID della policy",
    mta_sts_record_tls_reporting: "Report TLS",
    mta_sts_record_optional: "Facoltativo",
    mta_sts_status_ok: "Trovato",
    mta_sts_status_missing: "Non ancora trovato",
    mta_sts_status_wrong: "Non corrisponde",
    mta_sts_status_stale: "ID precedente",
    mta_sts_status_multiple: "Più di un record",
    mta_sts_error_throttled:
      "Stai apportando modifiche troppo in fretta. Attendi qualche minuto, poi riprova.",
    mta_sts_error_registrar:
      "Aster non è riuscito ad aggiornare i record DNS presso il tuo registrar. Riprova più tardi.",
    mta_sts_error_record_conflict:
      "Questo dominio ha già un altro record MTA-STS. Rimuovilo, poi riprova.",
    mta_sts_error_domain_in_use:
      "MTA-STS è già configurato per questo dominio in un altro account.",
    mta_sts_error_capacity:
      "Al momento Aster non può configurare nuove policy MTA-STS. Riprova più tardi.",
    mta_sts_error_not_verified:
      "Verifica questo dominio prima di attivare MTA-STS.",
    mta_sts_error_unsupported: "Questo dominio non può usare MTA-STS ospitato.",
    mta_sts_error_not_enabled: "MTA-STS non è attivo per questo dominio.",
    mta_sts_locked_description:
      "MTA-STS ospitato indica agli altri server di posta di consegnare la posta al tuo dominio solo tramite connessioni crittografate. È disponibile con Nova, Supernova, Duo e Family.",
    mta_sts_intro:
      "MTA-STS indica agli altri server di posta di consegnare la posta al tuo dominio solo tramite connessioni crittografate e verificate. Aster ospita per te il file della policy e il relativo certificato.",
    mta_sts_mode_label: "Modalità",
    mta_sts_mode_testing: "Test",
    mta_sts_mode_testing_description:
      "I mittenti segnalano i problemi di connessione, ma consegnano comunque la posta se una connessione sicura non riesce. Inizia con questa modalità.",
    mta_sts_mode_enforce: "Obbligatoria",
    mta_sts_mode_enforce_description:
      "I mittenti non consegnano la posta se non riescono a connettersi in modo sicuro.",
    mta_sts_turn_on: "Attiva",
    mta_sts_turning_on: "Attivazione in corso",
    mta_sts_save_mode: "Salva modalità",
    mta_sts_records_title: "Record DNS",
    mta_sts_records_description:
      "Aggiungi questi record presso il tuo provider DNS. Aster li controlla automaticamente.",
    mta_sts_records_managed:
      "Aster gestisce il DNS di questo dominio e aggiunge questi record per te.",
    mta_sts_tls_reporting_description:
      "Il record per i report TLS è facoltativo. Chiede ai mittenti di segnalare ad Aster i problemi di connessione.",
    mta_sts_certificate_pending:
      "Aster sta emettendo un certificato per l'host della policy. Di solito richiede qualche minuto.",
    mta_sts_live_message: "La tua policy è attiva su {url}.",
    mta_sts_policy_preview: "File della policy",
    mta_sts_retiring_message:
      "MTA-STS si sta disattivando. I mittenti ricevono una policy in modalità none fino al {date}, poi Aster smette di pubblicarla. Per mantenere MTA-STS, riattivalo.",
    mta_sts_turn_off: "Disattiva MTA-STS",
    mta_sts_turn_off_description:
      "I mittenti smettono di richiedere connessioni crittografate quando scade la policy in cache.",
    mta_sts_turn_off_title: "Disattivare MTA-STS?",
    mta_sts_turn_off_body:
      "Aster pubblica una policy in modalità none per 8 giorni, così i mittenti aggiornano la copia in cache, poi smette di pubblicarla. Dopo puoi rimuovere i record DNS.",
    mta_sts_turn_off_confirm: "Disattiva",
    mta_sts_check_again: "Controlla di nuovo",
    mta_sts_checking: "Controllo in corso",
    mta_sts_last_checked: "Ultimo controllo: {date}",
    mta_sts_plan_feature: "MTA-STS ospitato",
    mta_sts_plan_feature_description:
      "Aster ospita una policy MTA-STS per i tuoi domini personalizzati, così i mittenti ti consegnano la posta solo tramite connessioni crittografate.",
    bimi_turn_off: "Disattiva",
    bimi_turn_off_body:
      "Il tuo logo non viene più ospitato da subito e le caselle di posta mostrano un'icona predefinita al suo posto.",
    bimi_turn_off_confirm: "Disattiva",
    bimi_turn_off_description:
      "Il tuo logo non viene più mostrato nelle caselle di posta.",
    bimi_turn_off_remove_record:
      "Rimuovi il record TXT default._bimi dal tuo provider DNS.",
    bimi_turn_off_title: "Disattivare il logo del brand?",
    bimi_uploading: "Caricamento in corso",
    bimi_verified_mark_note:
      "Alcune caselle di posta mostrano i logo del brand solo per i domini con un certificato di marchio verificato.",
    catch_all_description:
      "Ricevi email inviate a qualsiasi indirizzo di questo dominio",
    set_host_root:
      "Imposta l'host su @. Non inserire il nome del tuo dominio, perché il provider lo aggiunge automaticamente.",
    use_exact_host:
      "Usa esattamente l'host/nome mostrato di seguito (include il prefisso selettore)",
    verification_description:
      "Dimostra di possedere questo dominio aggiungendo un record TXT. Questo è richiesto prima che vengano controllati gli altri record.",
    mx_description:
      "Instrada le email in arrivo ai server di posta di Aster. Senza questo record, non puoi ricevere email sul tuo dominio personalizzato.",
    spf_description:
      "Autorizza Aster a inviare email per conto del tuo dominio. Questo impedisce che le tue email vengano contrassegnate come spam.",
    dkim_description:
      "Aggiungi una firma crittografica per verificare che le email inviate dal tuo dominio siano autentiche e non siano state manomesse.",
    dmarc_description:
      "Definisci come i server riceventi devono gestire le email che non superano i controlli SPF o DKIM. Questo protegge il tuo dominio dallo spoofing.",
    verification_help:
      'La maggior parte dei registrar ha una sezione DNS o Editor zona. Cerca opzioni come "Aggiungi record" o "Gestisci DNS". Seleziona TXT come tipo di record.',
    mx_help:
      "I record MX indicano agli altri server di posta dove consegnare le email per il tuo dominio. Il numero di priorità stabilisce l'ordine in cui vengono provati i server, a partire dai numeri più bassi.",
    spf_help:
      "I record SPF sono record TXT che specificano quali server di posta sono autorizzati a inviare email per il tuo dominio. Dovrebbe esistere un solo record SPF per dominio.",
    dkim_help:
      "DKIM usa firme crittografiche Ed25519. Ogni email inviata tramite Aster verrà firmata con una chiave privata, e i server riceventi verificano la firma usando questa chiave pubblica nel tuo DNS.",
    dmarc_help:
      'DMARC si basa su SPF e DKIM per darti il controllo su come vengono gestite le email non autenticate. Il criterio "quarantine" dice ai riceventi di contrassegnare le email sospette come spam.',
    host_required: "Inserisci l'host di {{label}}.",
    host_invalid_characters:
      "Il nome del server {{label}} contiene caratteri non validi. Inserisci solo il nome host, ad esempio mail.example.com.",
    host_private_address:
      "Inserisci un server di posta pubblico, non un indirizzo locale o privato. Usa il nome host pubblico fornito dal tuo provider.",
    incoming_server_invalid:
      "Questo non è un indirizzo del server valido. Inserisci solo il nome host, ad esempio imap.example.com.",
    incoming_port_error: "Inserisci un numero di porta tra 1 e 65535.",
    incoming_mail_server: "Server posta in arrivo",
    smtp_server: "Server SMTP",
    smtp_server_required: "Inserisci l'host del server SMTP.",
    smtp_server_invalid:
      "Questo non è un server in uscita valido. Inserisci solo il nome host, ad esempio smtp.example.com.",
    smtp_private_address_error:
      "Inserisci un server di posta pubblico, non un indirizzo locale o privato. Usa il nome host pubblico fornito dal tuo provider.",
    smtp_port_error: "Inserisci un numero di porta tra 1 e 65535.",
    smtp_username_required: "Inserisci il nome utente SMTP.",
    smtp_password_required: "Inserisci la password SMTP.",
    label_color_invalid:
      "Questo colore non è disponibile. Scegline uno dalla palette.",
    smtp_test_failed:
      "Il test del server in uscita non è riuscito. Controlla il server, la porta e la password qui sotto.",
    deleted_emails_count: "{{count}} email eliminata/e",
    edit_external_account_description:
      "Aggiorna le impostazioni del tuo account esterno. Per cambiare le credenziali, inseriscile di nuovo.",
    add_external_account_description:
      "Collega un account POP3 o IMAP esterno per importare le email.",
    account_info: "Info account",
    incoming_mail: "Posta in arrivo",
    protocol: "Protocollo",
    server_host: "Host del server",
    port: "Porta",
    username: "Nome utente",
    use_tls: "Usa TLS",
    outgoing_mail_smtp: "Posta in uscita (SMTP)",
    same_as_incoming: "Uguale alla posta in arrivo",
    smtp_server_host: "Host server SMTP",
    smtp_username: "Nome utente SMTP",
    smtp_password: "Password SMTP",
    label: "Etichetta",
    label_name: "Nome etichetta",
    label_color: "Colore etichetta",
    label_name_placeholder: "es. Mail lavoro",
    sync_settings: "Impostazioni sincronizzazione",
    sync_frequency: "Frequenza sincronizzazione",
    imap_folders: "Cartelle IMAP",
    fetch_folders: "Recupera cartelle",
    msgs: "msg",
    new: "nuovi",
    showing_folders: "Mostrando {{shown}} di {{total}} cartelle",
    no_folders_found: "Nessuna cartella trovata.",
    advanced_settings: "Impostazioni avanzate",
    tls_method: "Metodo TLS",
    connection_timeout: "Timeout connessione (secondi)",
    import_existing_mail: "Importa le email esistenti",
    import_existing_mail_off:
      "Vengono recuperate solo le email che arrivano dopo l’aggiunta dell’account.",
    import_existing_mail_on:
      "Vengono importate anche le email già presenti nell’account.",
    test_connection: "Testa connessione",
    test_smtp: "Testa SMTP",
    syncing: "Sincronizzazione...",
    syncing_progress: "Sincronizzazione ({{processed}}/{{total}})",
    fetching_emails: "Recupero email...",
    sync_failed:
      "La sincronizzazione non è stata completata. Aster Mail riproverà automaticamente e la tua posta su entrambi i lati è al sicuro.",
    not_synced: "Non sincronizzato",
    sync_failed_detail:
      "L'ultima sincronizzazione del {{time}} non è stata completata. Riprova o controlla la password del tuo account.",
    external_accounts: "Account esterni",
    external_accounts_description:
      "Collega account email esterni per importare e inviare email da altri provider.",
    add_account: "Aggiungi account",
    remove_account: "Rimuovi account",
    no_external_accounts: "Nessun account esterno",
    no_external_accounts_description:
      "Collega un account email esterno per importare e inviare email da altri provider",
    external_account_count: "{{count}} account esterno/i",
    external_account_health_summary: "Stato della sincronizzazione",
    external_account_health_ok: "Funzionanti",
    external_account_health_failing: "Con errori",
    external_account_health_reauth: "Accesso richiesto",
    email_count: "{{count}} email",
    purge_confirm_message:
      "Questo eliminerà definitivamente tutte le {{count}} email importate da {{email}}. Questa azione non può essere annullata.",
    this_account: "questo account",
    storage_limit_reached: "Limite di archiviazione raggiunto",
    auto_forward_title: "Inoltro automatico",
    forwarding_conditions_newer:
      "Questa regola usa filtri che questa versione dell'app non supporta. Per modificare i filtri, ricarica o aggiorna l'app.",
    forwarding_conditions_unreadable:
      "Impossibile leggere queste condizioni, quindi questa regola non inoltra le email. Modifica o rimuovi la regola.",
    forwarding_unreadable_badge: "Non inoltra",
    forwarding_addresses_changed:
      "Questa regola inoltra anche a indirizzi che non sono mostrati qui. Ricarica l'app, poi modifica di nuovo la regola.",
    forwarding_failed_badge: "Non recapitato",
    forwarding_failed_encryption:
      "Richiedi crittografia è attivo, ma {{ address }} non ha una chiave PGP, quindi i messaggi non vengono inoltrati. Disattiva Richiedi crittografia nelle impostazioni di crittografia o aggiungi la chiave pubblica del destinatario.",
    forwarding_failed_generic:
      "L'ultimo inoltro a {{ address }} non è riuscito: {{ error }}",
    forwarding_failed_count: "Messaggi non inoltrati: {{ count }}",
    forwarding_pending_verification: "Verifica in sospeso",
    resend_verification_email: "Invia di nuovo l'email di verifica",
    forwarding_awaiting_verification:
      "Inserisci il codice inviato a {{ addresses }} per avviare l'inoltro.",
    forwarding_verification_sent:
      "Email di verifica inviata a {{ address }}. L'inoltro inizierà dopo la conferma.",
    forwarding_verification_resent:
      "Email di verifica inviata di nuovo a {{ address }}",
    forwarding_confirmed_success:
      "Destinazione verificata. L'inoltro è ora attivo.",
    forwarding_confirmed_failed:
      "Questo link di verifica non è valido o è scaduto. Inviane uno nuovo dalla regola.",
    forwarding_enter_code: "Codice di conferma per {{ address }}",
    forwarding_code_placeholder: "Codice di 8 cifre",
    forwarding_confirm_code: "Conferma",
    forwarding_resend_code: "Invia di nuovo il codice",
    forwarding_code_confirmed:
      "{{ address }} è confermato. L'inoltro a questo indirizzo è ora attivo.",
    forwarding_code_invalid:
      "Il codice non è corretto. Controlla l'email di conferma e riprova.",
    forwarding_code_expired:
      "Questo codice è scaduto. Invia di nuovo l'email di conferma per ricevere un nuovo codice.",
    forwarding_code_attempts_exhausted:
      "Troppi codici errati. Invia di nuovo l'email di conferma per ricevere un nuovo codice.",
    forwarding_send_failed:
      "Impossibile inviare l'email di conferma a {{ address }}. Inviala di nuovo per riprovare.",
    forwarding_send_rejected:
      "Il server di posta di {{ address }} ha rifiutato l'email di conferma. Controlla l'indirizzo e inviala di nuovo.",
    auto_forward_description:
      "Inoltra automaticamente le email in arrivo ad altri indirizzi in base a condizioni. I server di Aster controllano le email in arrivo quando vengono ricevute e le condizioni possono includere il testo del messaggio e i dettagli degli allegati. Questo controllo non memorizza né registra il contenuto delle tue email e non può leggere il contenuto delle email crittografate end-to-end.",
    add_rule: "Aggiungi regola",
    edit_forwarding_rule: "Modifica regola di inoltro",
    create_forwarding_rule: "Crea regola di inoltro",
    no_forwarding_rules: "Nessuna regola di inoltro",
    create_rule_description:
      "Crea una regola per inoltrare automaticamente le tue email ad altri indirizzi",
    try_different_search: "Prova un termine di ricerca diverso",
    allowlist_title: "Lista consentiti",
    allowlist_description:
      "Le email dai mittenti consentiti non verranno mai contrassegnate come spam.",
    allowlist_popup_description:
      "Le email da questo mittente o dominio non verranno mai contrassegnate come spam e arriveranno sempre nella tua posta in arrivo.",
    add_to_allowlist: "Aggiungi alla lista consentiti",
    entire_domain: "Intero dominio",
    unreadable_entry_title: "Voce illeggibile",
    unreadable_entry_hint:
      "Questo dispositivo non riesce a leggere questa voce. Resta attiva finché non la elimini.",
    unreadable_entries_notice:
      "Alcune voci non possono essere lette su questo dispositivo, quindi non vengono mostrate qui.",
    external_accounts_limit_reached:
      "Puoi collegare fino a {{count}} account. Per aggiungerne un altro, rimuovine prima uno.",
    ext_v2_smtp_verify_failed:
      "Il server SMTP ha rifiutato l'accesso. Controlla server, porta, nome utente e password, poi riprova.",
    ext_v2_send_only_credentials_invalid:
      "Alcuni dati di invio non sono validi. Controlla ogni campo e riprova.",
    ext_v2_mode_invalid: "Questo tipo di account non è supportato.",
    ext_v2_mode_unavailable:
      "Questo tipo di account non è disponibile per il tuo account.",
    ext_v2_from_not_verified:
      "Puoi inviare da questo account solo con il suo indirizzo verificato.",
    ext_v2_account_paused_send:
      "Questo account è in pausa, quindi non puoi inviare da esso. Per riprenderlo, passa a un piano superiore o rimuovi un altro account.",
    ext_v2_account_changed:
      "Questo account è cambiato mentre lo modificavi. Ricarica la pagina e riprova.",
    ext_v2_test_throttled:
      "Troppi test di connessione. Attendi qualche minuto e riprova.",
    ext_v2_send_only_limit_reached:
      "Hai raggiunto il limite di account di solo invio del tuo piano.",
    ext_v2_sync_limit_reached:
      "Hai raggiunto il limite di account sincronizzati del tuo piano.",
    ext_v2_protocol_tooltip_smtp: "Invia tramite il server SMTP dell'account",
    ext_v2_send_only_badge: "Solo invio",
    ext_v2_send_only_tooltip:
      "Aster Mail invia da questo indirizzo, ma non scarica la sua posta.",
    ext_v2_plan_paused_badge: "In pausa",
    ext_v2_plan_paused_tooltip:
      "Questo account supera il limite del tuo piano, quindi è in pausa. Per riprenderlo, passa a un piano superiore.",
    ext_v2_sync_limit_footer:
      "Hai raggiunto il limite di account sincronizzati. Puoi ancora aggiungere account di solo invio.",
    ext_v2_send_only_limit_footer:
      "Hai raggiunto il limite di account di solo invio. Puoi ancora aggiungere account sincronizzati.",
    ext_v2_mode_chooser_title: "Aggiungi un account",
    ext_v2_mode_chooser_description:
      "Scegli come Aster Mail usa questo account.",
    ext_v2_mode_sync_title: "Sincronizza la posta",
    ext_v2_mode_sync_description:
      "Aster Mail scarica la posta dall'account e può inviare da esso.",
    ext_v2_mode_send_only_title: "Solo invio",
    ext_v2_mode_send_only_description:
      "Invia dall'indirizzo tramite il suo server SMTP. Aster Mail non scarica mai la sua posta.",
    ext_v2_upgrade_badge: "Upgrade",
    ext_v2_send_only_add_title: "Aggiungi un account di solo invio",
    ext_v2_send_only_edit_title: "Modifica account di solo invio",
    ext_v2_send_only_description:
      "Inserisci i dati SMTP del tuo provider di posta. Aster Mail cifra la tua password e non scarica mai la posta da questo account.",
    ext_v2_from_address: "Indirizzo mittente",
    ext_v2_from_name: "Nome visualizzato",
    ext_v2_send_only_verify_note:
      "Quando salvi, Aster Mail accede al server SMTP per verificare questi dati.",
    ext_v2_send_only_verifying: "Verifica in corso...",
    ext_v2_field_host_invalid: "Inserisci un nome di server SMTP valido.",
    ext_v2_field_port_invalid: "Usa la porta 465, 587 o 2525.",
    ext_v2_field_username_invalid: "Inserisci un nome utente valido.",
    ext_v2_field_password_invalid: "Inserisci una password valida.",
    ext_v2_field_from_address_invalid: "Inserisci un indirizzo email valido.",
    ext_v2_field_from_name_invalid:
      "Il nome visualizzato deve stare su una riga e avere al massimo 128 caratteri.",
    ext_v2_usage_send_only_accounts: "Account di solo invio",
    ext_v2_oauth_limit_reason:
      "Hai raggiunto il limite di account esterni del tuo piano.",
    ext_v2_upgrade_send_only_note:
      "Passa a un piano superiore per aggiungere altri account di solo invio.",
    ext_v2_plan_free_import: "1, solo importazione",
    ext_v2_plan_tip_external_accounts:
      "Porta in Aster Mail la posta dei tuoi altri account tramite IMAP o POP3. Con il piano Free, Aster Mail importa la posta di un account in una sola direzione.",
    ext_v2_plan_f_send_only_accounts: "Account di solo invio",
    ext_v2_plan_tip_send_only_accounts:
      "Invia da un altro indirizzo tramite il suo server SMTP. Aster Mail non scarica mai la posta da questi account.",
    ext_v2_plan_f_two_way_sync: "Sincronizzazione bidirezionale",
    ext_v2_plan_tip_two_way_sync:
      "Quando leggi, aggiungi a speciali, sposti o elimini posta in Aster Mail, la stessa modifica avviene nell'altro account.",
    ext_v2_plan_f_instant_sync: "Sincronizzazione istantanea",
    ext_v2_plan_tip_instant_sync:
      "La nuova posta dei tuoi altri account arriva appena viene recapitata, non a intervalli.",
    ext_v2_plan_f_source_cleanup: "Eliminazione dall'origine",
    ext_v2_plan_tip_source_cleanup:
      "Quando la posta è al sicuro in Aster Mail, le copie meno recenti vengono rimosse dall'altro account.",
    ext_v2_plan_f_catch_all_send: "Invio da qualsiasi indirizzo catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Invia e rispondi da qualsiasi indirizzo di un dominio personalizzato con catch-all attivo.",
    ext_v2_plan_f_custom_domain_primary:
      "Dominio personalizzato come indirizzo principale",
    ext_v2_plan_tip_custom_domain_primary:
      "Rendi un indirizzo del tuo dominio l'indirizzo principale del tuo account.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} account esterni con sincronizzazione bidirezionale",
    ext_v2_plan_desc_external_accounts:
      "Sincronizzazione bidirezionale, recapito istantaneo e pulizia della posta meno recente all'origine",
    ext_v2_plan_synced_accounts_suffix:
      "account esterni con sincronizzazione bidirezionale",
    ext_v2_rule_field_source: "Ricevuto tramite",
    ext_v2_rule_source_aster: "Indirizzo Aster",
    ext_v2_notify_sources_title: "Origini",
    ext_v2_notify_sources_description:
      "Scegli quali origini ti inviano notifiche per la nuova posta.",
    ext_v2_notify_source_all: "Tutta la nuova posta",
    ext_v2_notify_source_none: "Nessuna",
    ext_v2_notify_source_save_failed:
      "L'impostazione delle notifiche non è stata salvata. Riprova.",
    ext_v2_source_removed: "Origine rimossa",
    ext_v2_source_device: "Importazione dal dispositivo",
    ext_v2_source_forwarding: "Posta inoltrata",
    ext_v2_protocol_tooltip_oauth:
      "Collegato accedendo con il tuo provider. Aster Mail non vede mai la tua password.",
    ext_v2_all_limits_footer:
      "Hai raggiunto il limite di account sincronizzati e di solo invio. Per aggiungerne un altro, rimuovine uno o passa a un piano superiore.",
    ext_v2_usage_synced_accounts: "Account sincronizzati",
    ext_v2_usage_over_limit_note:
      "Gli account oltre il limite del tuo piano sono in pausa. Per riprenderli, passa a un piano superiore o rimuovi un account.",
    ext_v2_label_description:
      "Aster Mail aggiunge questa etichetta alla posta di questo account.",
    ext_v2_folders_inbox_note:
      "La posta in arrivo viene sempre sincronizzata. Scegli le altre cartelle da sincronizzare.",
    ext_v2_tls_description: "Crittografa la connessione al server.",
    ext_v2_smtp_same_description:
      "Accedi al server in uscita con il nome utente e la password della posta in arrivo.",
    ext_v2_folders_selected: "{{selected}} di {{total}} selezionate",
    ext_v2_sync_frequency_description:
      "Ogni quanto Aster Mail controlla la nuova posta di questo account.",
    ext_v2_advanced_description:
      "Metodo di crittografia e timeout della connessione.",
    ext_v2_tls_method_description:
      "Come viene crittografata la connessione al server.",
    ext_v2_timeout_description:
      "Secondi di attesa del server prima che la connessione non riesca.",
    ext_v2_two_way_needs_imap:
      "La sincronizzazione bidirezionale funziona solo con account IMAP e account collegati tramite accesso.",
    ext_v2_two_way_unverified:
      "Per attivare la sincronizzazione bidirezionale, prima verifica la connessione a questo account.",
    ext_v2_two_way_needs_folders:
      "Per attivare la sincronizzazione bidirezionale, prima scegli le cartelle da sincronizzare.",
    ext_v2_cleanup_needs_two_way:
      "Per ripulire la posta sul server, prima attiva la sincronizzazione bidirezionale.",
    ext_v2_two_way_title: "Sincronizzazione bidirezionale",
    ext_v2_two_way_label: "Invia le modifiche a questo account",
    ext_v2_two_way_description:
      "Quando leggi, contrassegni, sposti o elimini posta in Aster, la stessa modifica avviene in {{email}}.",
    ext_v2_two_way_on: "La sincronizzazione bidirezionale è attiva.",
    ext_v2_two_way_off: "La sincronizzazione bidirezionale è disattivata.",
    ext_v2_two_way_confirm_title: "Attivare la sincronizzazione bidirezionale?",
    ext_v2_two_way_confirm_message:
      "Quando leggi, contrassegni, sposti o elimini la posta in Aster, la stessa modifica avviene in {{email}}. Anche i messaggi che elimini in Aster vengono spostati nel cestino di {{email}}.",
    ext_v2_two_way_confirm_action: "Attiva",
    ext_v2_two_way_matching:
      "Aster sta abbinando la posta esistente con {{email}}. Finora sono stati abbinati {{count}} messaggi.",
    ext_v2_two_way_pending:
      "{{count}} modifiche sono in attesa di sincronizzazione.",
    ext_v2_two_way_failing:
      "{{count}} modifiche non hanno raggiunto {{email}}. Aster riprova automaticamente.",
    ext_v2_two_way_up_to_date: "Tutte le modifiche sono sincronizzate.",
    ext_v2_two_way_paused_no_trash:
      "La sincronizzazione bidirezionale è in pausa perché Aster non trova una cartella Cestino in {{email}}.",
    ext_v2_cleanup_title: "Pulizia del server",
    ext_v2_cleanup_description:
      "Sposta la posta meno recente nel Cestino di {{email}} dopo che Aster l'ha salvata. La posta contrassegnata resta dov'è.",
    ext_v2_cleanup_label: "Sposta la posta nel Cestino dopo",
    ext_v2_cleanup_never: "Mai",
    ext_v2_cleanup_days: "{{count}} giorni",
    ext_v2_cleanup_review_title: "Controlla la prima pulizia",
    ext_v2_cleanup_review_description:
      "Prima che Aster sposti qualcosa, controlla cosa include la prima pulizia.",
    ext_v2_cleanup_preview: "Controlla",
    ext_v2_cleanup_summary_count:
      "{{count}} messaggi verranno spostati nel Cestino di {{email}}.",
    ext_v2_cleanup_summary_none:
      "Nessun messaggio è ancora abbastanza vecchio da essere spostato. La pulizia viene eseguita appena lo sono.",
    ext_v2_cleanup_summary_oldest: "Messaggio più vecchio: {{date}}",
    ext_v2_cleanup_summary_folders: "Cartelle: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} messaggi contrassegnati restano dove sono.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} messaggi restano dove sono perché Aster non riesce ad abbinarli in modo affidabile.",
    ext_v2_cleanup_confirm: "Attiva pulizia",
    ext_v2_cleanup_active:
      "La posta più vecchia di {{count}} giorni viene spostata nel Cestino di {{email}} dopo che Aster l'ha salvata.",
    ext_v2_cleanup_confirmed: "La pulizia del server è attiva.",
    ext_v2_cleanup_saved: "Impostazione di pulizia salvata.",
    ext_v2_cleanup_paused_plan:
      "La pulizia è in pausa perché il tuo piano non la include.",
    ext_v2_cleanup_paused_no_trash:
      "La pulizia è in pausa perché Aster non trova una cartella Cestino in {{email}}.",
    ext_v2_cleanup_history: "Cronologia pulizie",
    ext_v2_cleanup_history_empty:
      "Non è stata ancora eseguita nessuna pulizia.",
    ext_v2_cleanup_run_moved: "Spostati {{moved}} messaggi su {{eligible}}",
    ext_v2_cleanup_run_skipped: "{{count}} saltati",
    ext_v2_cleanup_run_in_progress: "In corso",
    ext_v2_forwarding_title: "Indirizzo di inoltro",
    ext_v2_forwarding_description:
      "Ricevi la posta da {{email}} senza condividere la password dell'account. La posta inviata a questo indirizzo riceve l'etichetta {{label}}.",
    ext_v2_forwarding_step_copy: "Copia l'indirizzo qui sopra.",
    ext_v2_forwarding_step_add:
      "Nelle impostazioni di {{email}}, inoltra la posta a questo indirizzo.",
    ext_v2_forwarding_step_confirm:
      "Se {{email}} invia un messaggio di conferma, arriva in Aster con l'etichetta {{label}}.",
    ext_v2_forwarding_create: "Crea indirizzo",
    ext_v2_forwarding_created: "Indirizzo di inoltro creato.",
    ext_v2_forwarding_last_received: "Ultimo messaggio ricevuto: {{date}}",
    ext_v2_forwarding_never_received: "Ancora nessun messaggio ricevuto",
    ext_v2_forwarding_hidden:
      "Questo indirizzo non può essere mostrato su questo dispositivo. Sostituiscilo per ottenerne uno nuovo.",
    ext_v2_forwarding_replace: "Sostituisci",
    ext_v2_forwarding_replace_title: "Sostituire l'indirizzo di inoltro?",
    ext_v2_forwarding_replace_message:
      "Aster crea un nuovo indirizzo e smette di accettare posta su quello vecchio. Dopo, aggiorna l'impostazione di inoltro in {{email}}.",
    ext_v2_forwarding_replaced: "Indirizzo di inoltro sostituito.",
    ext_v2_forwarding_remove: "Rimuovi",
    ext_v2_forwarding_remove_title: "Rimuovere l'indirizzo di inoltro?",
    ext_v2_forwarding_remove_message:
      "Aster smette di accettare posta su questo indirizzo. La posta già ricevuta resta in Aster.",
    ext_v2_forwarding_removed: "Indirizzo di inoltro rimosso.",
    ext_v2_forwarding_limit:
      "Hai raggiunto il limite di indirizzi di inoltro del tuo piano.",
    no_allowed_senders: "Nessun mittente consentito",
    add_senders_allowlist_hint:
      "Aggiungi mittenti o domini per assicurarti che le loro email arrivino sempre nella tua posta in arrivo",
    allowed_senders_count: "{{count}} mittente/i consentito/i",
    added_on_date: "Aggiunto il {{date}}",
    enter_domain_placeholder: "Inserisci dominio (es. azienda.com)",
    enter_email_placeholder: "Inserisci indirizzo email...",
    remove_count: "Rimuovi ({{count}})",
    select_import_source: "Seleziona da dove provengono le tue email",
    back_to_providers: "← Torna ai provider",
    drop_files_here: "Trascina i file qui",
    drag_drop_files: "Trascina e rilascia i tuoi file qui",
    supported_import_formats: "Supporta file MBOX, EML, CSV e PST",
    import_file_attachments_note:
      "Con i piani a pagamento, le importazioni da file portano i tuoi messaggi con i relativi allegati. Con il piano gratuito, portano i tuoi messaggi senza allegati.",
    browse_files: "Sfoglia file",
    importing_emails_progress: "Importazione email...",
    emails_of_total: "{{current}} di {{total}} email",
    cancel_import: "Annulla importazione",
    emails_imported_count: "{{count}} email importate",
    emails_imported_count_one: "{{count}} email importata",
    duplicates_skipped: "{{count}} duplicati saltati",
    duplicates_skipped_one: "{{count}} duplicato saltato",
    import_attachments_filled:
      "Allegati aggiunti a {{count}} messaggi importati in precedenza",
    import_attachments_filled_one:
      "Allegati aggiunti a {{count}} messaggio importato in precedenza",
    import_attachment_daily_limit:
      "Hai raggiunto il limite giornaliero per gli allegati importati, quindi alcuni messaggi sono arrivati senza allegati. Per aggiungerli, importa di nuovo lo stesso file domani.",
    import_review_attachments_free:
      "{{count}} messaggi hanno allegati. Con il piano gratuito, questi messaggi vengono importati senza allegati. Per conservarli, passa a un piano a pagamento prima di importare.",
    import_review_attachments_free_one:
      "{{count}} messaggio ha allegati. Con il piano gratuito, viene importato senza allegati. Per conservarli, passa a un piano a pagamento prima di importare.",
    import_attachments_skipped_free:
      "{{count}} messaggi sono arrivati senza allegati perché le importazioni da file con il piano gratuito non li includono. Per aggiungerli, passa a un piano a pagamento e importa di nuovo gli stessi file. I tuoi messaggi non vengono duplicati.",
    import_attachments_skipped_free_one:
      "{{count}} messaggio è arrivato senza allegati perché le importazioni da file con il piano gratuito non li includono. Per aggiungerli, passa a un piano a pagamento e importa di nuovo gli stessi file. I tuoi messaggi non vengono duplicati.",
    import_attachments_skipped_retry:
      "{{count}} messaggi sono arrivati senza allegati. Per aggiungerli, importa di nuovo gli stessi file più tardi. I tuoi messaggi non vengono duplicati.",
    import_attachments_skipped_retry_one:
      "{{count}} messaggio è arrivato senza allegati. Per aggiungerli, importa di nuovo gli stessi file più tardi. I tuoi messaggi non vengono duplicati.",
    import_review_ready: "{{count}} email sono pronte per l'importazione.",
    import_review_ready_one: "{{count}} email è pronta per l'importazione.",
    import_review_trash_found:
      "{{count}} di queste erano nel cestino del tuo vecchio account. Scegli dove metterle.",
    import_review_trash_found_one:
      "{{count}} di queste era nel cestino del tuo vecchio account. Scegli dove metterla.",
    import_review_trash_label: "Messaggi dal cestino",
    import_trash_mode_archive: "Sposta nell'archivio",
    import_trash_mode_archive_hint:
      "Le tiene fuori dalla posta in arrivo senza eliminarle.",
    import_trash_mode_trash: "Lascia nel cestino",
    import_trash_mode_trash_hint:
      "Aster elimina definitivamente i messaggi nel cestino dopo 30 giorni.",
    import_trash_mode_skip: "Non importarle",
    import_trash_mode_skip_hint: "Le esclude da questa importazione.",
    import_review_spam_note:
      "{{count}} email dallo spam vanno nella cartella spam.",
    import_review_spam_note_one:
      "{{count}} email dallo spam va nella cartella spam.",
    import_review_start: "Avvia importazione",
    import_trash_archived:
      "{{count}} email dal vecchio cestino sono nell'archivio",
    import_trash_archived_one:
      "{{count}} email dal vecchio cestino è nell'archivio",
    import_trash_kept:
      "{{count}} email sono nel cestino e verranno eliminate definitivamente dopo 30 giorni",
    import_trash_kept_one:
      "{{count}} email è nel cestino e verrà eliminata definitivamente dopo 30 giorni",
    import_trash_skipped: "{{count}} email dal vecchio cestino saltate",
    import_trash_skipped_one: "{{count}} email dal vecchio cestino saltata",
    import_drafts_chats_skipped: "{{count}} bozze e chat saltate",
    import_drafts_chats_skipped_one: "{{count}} bozza o chat saltata",
    import_invalid_skipped:
      "{{count}} messaggi senza mittente né contenuto saltati",
    import_invalid_skipped_one:
      "{{count}} messaggio senza mittente né contenuto saltato",
    import_too_large_skipped:
      "{{count}} email superano il limite di {{limit}} MB e non sono state importate",
    import_too_large_skipped_one:
      "{{count}} email supera il limite di {{limit}} MB e non è stata importata",
    import_folder_hint:
      "Non riesci a trovare alcune email? Controlla le cartelle Spam e Inviati - le email importate potrebbero essere ordinate lì.",
    n_failed_count: "{{count}} non riusciti",
    import_failure_read_failed: "{{count}} non si sono potuti leggere dal file",
    import_failure_prepare_failed:
      "{{count}} non si sono potuti preparare per l'importazione",
    import_failure_server_rejected:
      "{{count}} non sono stati accettati dal server",
    import_failure_upload_failed:
      "{{count}} non si sono potuti caricare. Controlla la connessione.",
    import_reason_too_large: "Troppo grande per l'importazione",
    import_reason_unreadable_encoding:
      "Impossibile leggere la codifica del testo",
    import_reason_missing_sender: "Nessun indirizzo del mittente",
    import_reason_empty_message: "Nessun oggetto, corpo o allegato",
    import_reason_unsupported_file: "Non è un file email",
    import_reason_unrecognized_format: "Formato file non riconosciuto",
    import_reason_no_messages: "Nessun messaggio trovato nel file",
    import_reason_parse_failed: "Impossibile leggerlo come email",
    import_reason_read_failed: "Impossibile aprire il file",
    import_reason_duplicate: "Già presente nella tua casella",
    import_reason_draft_skipped: "Bozza o chat, non importato",
    import_reason_trash_skipped: "Nel cestino, non importato",
    import_reason_encryption_failed: "Impossibile crittografarlo",
    import_reason_upload_failed: "Caricamento non riuscito",
    import_reason_server_rejected: "Rifiutato dal server",
    import_reason_unconfirmed:
      "Caricamento non confermato. Importa di nuovo il file.",
    import_reason_storage_full: "Il tuo spazio di archiviazione è pieno",
    import_reason_cancelled: "Importazione annullata",
    import_skipped_list_title: "Non importati ({{count}})",
    import_download_report: "Scarica elenco",
    import_report_file: "File",
    import_report_message: "Messaggio",
    import_report_reason: "Motivo",
    import_report_message_number: "Messaggio {{number}}",
    import_retry_failed: "Riprova quelli non riusciti",
    import_folders_skipped:
      "Non è stato possibile creare {{count}} cartella, quindi i suoi messaggi sono in Posta in arrivo.",
    import_folders_skipped_one:
      "Non è stato possibile creare {{count}} cartella, quindi i suoi messaggi sono in Posta in arrivo.",
    import_folders_skipped_other:
      "Non è stato possibile creare {{count}} cartelle, quindi i loro messaggi sono in Posta in arrivo.",
    import_folders_skipped_plural:
      "Non è stato possibile creare {{count}} cartelle, quindi i loro messaggi sono in Posta in arrivo.",
    import_labels_created: "{{count}} etichette create",
    import_labels_created_one: "{{count}} etichetta creata",
    import_labels_skipped:
      "Non è stato possibile creare {{count}} etichette, quindi i loro messaggi vengono importati senza.",
    import_labels_skipped_one:
      "Non è stato possibile creare {{count}} etichetta, quindi i suoi messaggi vengono importati senza.",
    storage_quota_reached:
      "Il tuo spazio di archiviazione è pieno. Per fare spazio a nuove importazioni, passa a un piano superiore o elimina alcune email.",
    no_emails_in_file:
      "Nessuna email trovata nei file selezionati. Assicurati che ogni file sia in un formato supportato (MBOX, EML, CSV o PST).",
    import_failed:
      "L'importazione non è stata completata. Riprova. I dati esistenti non sono cambiati.",
    failed_to_parse_file:
      "Impossibile leggere questo file. Prova con un altro file.",
    plan_storage_value: "{{value}} di archiviazione",
    plan_aliases_count: "{{count}} alias",
    plan_domains_count: "{{count}} dominio/i",
    forwarding_rules_count: "{{count}} regola/e di inoltro",
    keeps_copy: "Mantiene una copia",
    vacation_reply_title: "Risposta automatica",
    vacation_reply_description:
      "Imposta una risposta automatica per le email in arrivo quando sei assente. Utilizza solo i metadati di mittente e destinatario e non accede al contenuto delle email.",
    vacation_reply_subject: "Oggetto",
    vacation_reply_body: "Messaggio",
    vacation_reply_start_date: "Data di inizio",
    vacation_reply_end_date: "Data di fine",
    vacation_reply_external_only: "Rispondi solo ai mittenti esterni",
    vacation_reply_enabled: "Risposta automatica attiva",
    vacation_reply_disabled: "Risposta automatica in pausa",
    vacation_reply_save: "Salva",
    vacation_reply_delete: "Elimina",
    vacation_reply_delete_title: "Eliminare la risposta di assenza?",
    vacation_reply_delete_message:
      "La risposta di assenza e la sua pianificazione vengono rimosse.",
    delete_forwarding_rule_title: "Rimuovere la regola di inoltro?",
    delete_forwarding_rule_message:
      "I messaggi che corrispondono a questa regola non vengono più inoltrati.",
    vacation_reply_empty: "Nessuna risposta automatica configurata",
    vacation_reply_saved: "Risposta automatica salvata",
    vacation_reply_deleted: "Risposta automatica eliminata",
    vacation_reply_toggled_on: "Risposta automatica attivata",
    vacation_reply_toggled_off: "Risposta automatica disattivata",
    blocked_senders_title: "Mittenti bloccati",
    blocked_senders_description:
      "Le email dai mittenti bloccati vengono automaticamente filtrate dalla tua posta in arrivo.",
    block_sender_popup_description:
      "Le email da questo mittente verranno automaticamente filtrate dalla tua posta in arrivo.",
    no_blocked_senders: "Nessun mittente bloccato",
    block_senders_hint:
      "Blocca i mittenti dal menu del profilo per filtrare le loro email dalla tua posta in arrivo",
    blocked_senders_count: "{{count}} mittente/i bloccato/i",
    blocked_date: "Bloccato il {{date}}",
    block_dialog_title_sender: "Bloccare {{sender}}?",
    block_dialog_title_domain: "Bloccare {{domain}}?",
    block_mode_block: "Blocca completamente",
    block_mode_block_description:
      "I messaggi di questo mittente non vengono recapitati. Non compaiono in nessuna cartella, nemmeno in Spam.",
    block_mode_spam: "Invia in Spam",
    block_mode_spam_description:
      "I messaggi di questo mittente finiscono nella cartella Spam.",
    block_move_existing:
      "Sposta nel Cestino anche i messaggi esistenti di questo mittente",
    block_move_existing_count:
      "Sposta nel Cestino anche {{count}} messaggi esistenti di questo mittente",
    block_move_existing_count_one:
      "Sposta nel Cestino anche {{count}} messaggio esistente di questo mittente",
    block_restore_hint_days:
      "Puoi ripristinarli dal Cestino per {{count}} giorni.",
    block_restore_hint_days_one:
      "Puoi ripristinarli dal Cestino per {{count}} giorno.",
    block_restore_hint: "Puoi ripristinarli dal Cestino.",
    block_also_report: "Segnala anche come spam",
    blocked_senders_mode_description:
      "La posta dei mittenti e dei domini bloccati non ti viene recapitata, oppure va in Spam, in base all'opzione scelta per ciascuno. Bloccare un dominio blocca anche i suoi sottodomini.",
    block_default_mode: "Predefinito per i nuovi blocchi",
    blocked_mode_block_label: "Bloccato completamente",
    blocked_mode_spam_label: "Inviato in Spam",
    block_mode_label: "Opzione di blocco",
    unblock_new_mail_only: "Lo sblocco riguarda solo la nuova posta.",
    block_moved_to_trash: "{{count}} messaggi spostati nel Cestino",
    block_moved_to_trash_one: "{{count}} messaggio spostato nel Cestino",
    block_move_partial:
      "Non è stato possibile spostare nel Cestino alcuni messaggi esistenti. Riprova più tardi.",
    block_system_sender_refused:
      "Non puoi bloccare i messaggi di sistema di Aster.",
    block_mode_updated: "Opzione di blocco aggiornata",
    snooze_description:
      "Posticipa le iscrizioni indesiderate. Aster filtra automaticamente i mittenti posticipati dalla tua posta in arrivo.",
    active_count: "Attivi ({{count}})",
    snoozed_count: "Posticipati ({{count}})",
    snooze_count: "Posticipa ({{count}})",
    scan_inbox: "Scansiona posta in arrivo",
    scanning_progress: "Scansione ({{processed}}/{{total}})",
    no_snoozed_senders: "Nessun mittente posticipato",
    no_subscriptions_detected: "Nessuna iscrizione rilevata",
    delete_selected_subscriptions: "Elimina ({{count}})",
    delete_subscriptions_title: "Eliminare {{count}} iscrizioni?",
    delete_subscriptions_title_one: "Eliminare {{count}} iscrizione?",
    delete_subscriptions_body:
      "Non puoi ripristinare le voci eliminate. Se un mittente ti scrive di nuovo, ricompare in questo elenco.",
    bulk_unsubscribe_pages_note:
      "I mittenti che usano un sito web vengono elencati dopo, così puoi completarli uno alla volta.",
    bulk_unsubscribe_position: "{{current}} di {{total}}",
    bulk_unsubscribe_pages_title: "Completa su ogni sito web",
    bulk_unsubscribe_pages_body:
      "Questi mittenti non accettano richieste automatiche. Apri la pagina, annulla l'iscrizione lì e poi segnalo come completato.",
    bulk_unsubscribe_mark_done: "Segna come completato",
    bulk_unsubscribe_summary_title: "Risultati dell'annullamento",
    bulk_unsubscribe_summary_automatic: "Annullati automaticamente",
    bulk_unsubscribe_summary_website: "Annullati sul sito web",
    bulk_unsubscribe_summary_skipped: "Saltati",
    bulk_unsubscribe_summary_failed: "Annullamento non riuscito",
    bulk_unsubscribe_summary_note:
      "I mittenti saltati o non annullati restano nella tua lista Attivi.",
    subscriptions_deleted: "{{count}} iscrizioni eliminate",
    subscriptions_deleted_one: "{{count}} iscrizione eliminata",
    delete_subscriptions_failed:
      "Impossibile eliminare le iscrizioni selezionate. Riprova.",
    snoozed_appear_here: "I mittenti che posticipi appaiono qui",
    scan_inbox_description:
      "Per rilevare newsletter ed email di marketing, fai clic su Scansiona posta in arrivo",
    emails_count: "{{count}} email",
    newsletter: "Newsletter",
    social: "Social",
    transactional: "Transazionale",
    other: "Altro",
    email_signature_title: "Firma email",
    email_signature_description:
      "Crea e gestisci le tue firme email. Tutte le firme sono crittografate end-to-end.",
    signature_mode: "Modalità firma",
    signature_off: "Disattivata",
    signature_auto: "Automatica",
    signature_manual: "Manuale",
    signature_off_description: "Le firme non vengono aggiunte alle tue email.",
    signature_auto_description:
      "La tua firma predefinita viene aggiunta automaticamente alle nuove email.",
    signature_manual_description:
      "Puoi inserire manualmente una firma quando scrivi un'email.",
    your_signatures: "Le tue firme ({{count}})",
    add_signature: "Aggiungi firma",
    signature_name: "Nome firma",
    signature_name_placeholder: "es. Lavoro, Personale, Formale",
    signature_content: "Contenuto firma",
    signature_content_placeholder:
      "Cordiali saluti,\nIl tuo nome\ntua@email.com",
    signature_name_required: "Inserisci un nome per questa firma.",
    signature_content_required: "Aggiungi del contenuto a questa firma.",
    signature_image_too_large:
      "Questa immagine è troppo grande per la tua firma. Scegli un'immagine più piccola.",
    signature_too_large:
      "La tua firma è troppo grande per essere salvata. Rimuovi un'immagine o accorcia il testo.",
    signature_image_invalid:
      "Si possono aggiungere solo immagini PNG, JPEG, GIF e WebP.",
    signature_image_failed:
      "Impossibile aggiungere questa immagine. Prova con un altro file.",
    signature_divider_limit:
      "Una firma può contenere fino a {{count}} separatori.",
    plain_text_hint:
      "Solo testo semplice. Usa le interruzioni di riga per la formattazione.",
    update_signature: "Aggiorna firma",
    create_signature: "Crea firma",
    no_signatures_yet: "Nessuna firma ancora",
    no_signatures_description:
      "Crea la tua prima firma per personalizzare le tue email.",
    default_badge: "Predefinita",
    signature_placement: "Posizionamento firma",
    signature_placement_description:
      "Scegli dove appare la tua firma nelle risposte",
    below_quoted_text: "Sotto il testo citato",
    below_quoted_description: "La firma appare dopo il messaggio citato",
    above_quoted_text: "Sopra il testo citato",
    above_quoted_description: "La firma appare prima del messaggio citato",
    email_templates_title: "Modelli email",
    email_templates_description:
      "Crea e gestisci modelli email riutilizzabili. Tutti i modelli sono crittografati end-to-end.",
    your_templates: "I tuoi modelli ({{count}})",
    add_template: "Aggiungi modello",
    template_name: "Nome modello",
    template_name_placeholder: "es. Richiesta riunione",
    category: "Categoria",
    category_placeholder: "es. Lavoro, Personale",
    template_content: "Contenuto modello",
    template_content_placeholder:
      "Gentile [Nome],\n\nVorrei fissare una riunione...\n\nCordiali saluti",
    placeholders_hint:
      "Usa segnaposto come [Nome] e [Data] per personalizzare ogni email.",
    update_template: "Aggiorna modello",
    create_template: "Crea modello",
    no_templates_yet: "Nessun modello ancora",
    no_templates_description:
      "Crea il tuo primo modello per velocizzare la composizione delle email.",
    spam_filtering_title: "Filtro antispam",
    spam_filtering_description:
      "Configura come viene rilevato e gestito lo spam.",
    spam_sensitivity: "Sensibilità antispam",
    auto_delete_spam_after: "Elimina automaticamente lo spam dopo",
    auto_delete_trash_after: "Elimina automaticamente il cestino dopo",
    auto_delete_trash_description:
      "I messaggi vengono eliminati definitivamente trascorso questo periodo dallo spostamento nel Cestino.",
    spam_delete_hint:
      "Le email spam più vecchie di questo periodo verranno eliminate definitivamente",
    save_changes: "Salva modifiche",
    spam_low: "Bassa",
    spam_low_description: "Solo lo spam evidente viene filtrato",
    spam_medium: "Media",
    spam_medium_description: "Filtraggio bilanciato",
    spam_high: "Alta",
    spam_high_description:
      "Filtraggio aggressivo, potrebbe catturare alcune email legittime",
    retention_7_days: "7 giorni",
    retention_14_days: "14 giorni",
    retention_30_days: "30 giorni",
    retention_60_days: "60 giorni",
    retention_90_days: "90 giorni",
    retention_days_count: "{{ days }} giorni",
    retention_180_days: "180 giorni",
    retention_365_days: "365 giorni",
    retention_never: "Mai (conserva per sempre)",
    import_emails_title: "Importa email",
    import_add_another: "Aggiungi un altro account",
    import_choose_source: "Scegli una sorgente",
    import_emails_description:
      "Porta le tue email da Gmail, Outlook o altri servizi email. I file che carichi vengono crittografati sul tuo dispositivo, mentre la posta di un account collegato viene crittografata dai server di Aster prima di essere salvata.",
    import_emails_button: "Importa email",
    recent_imports: "Importazioni recenti",
    status_pending: "In attesa",
    status_in_progress: "In corso",
    status_completed: "Completata",
    status_failed: "Non riuscito",
    status_active_attention_tip:
      "Aster can't find some of this domain's DNS records. Check that they're still in place, then verify them again.",
    status_active_tip:
      "Your domain is set up and ready to send and receive mail.",
    status_pending_tip:
      "Pending because Aster hasn't found your DNS records yet. Add them at your DNS provider, then verify.",
    status_verifying_tip:
      "Aster is checking your DNS records. This can take a few minutes after you add them.",
    status_dns_pending_tip:
      "Pending because some DNS records are missing or haven't spread yet. DNS changes can take up to 48 hours.",
    status_suspended_tip:
      "This domain is suspended. Contact support to restore it.",
    status_failed_tip:
      "Aster couldn't verify this domain. Check that your DNS records match, then verify again.",
    status_cancelled: "Annullata",
    status_interrupted: "Interrotta",
    import_interrupted_hint:
      "Per aggiungere il resto, importa di nuovo lo stesso file. Aster Mail salta i messaggi già presenti nella tua casella di posta.",
    import_interrupted_error:
      "Questa importazione si è interrotta prima di terminare. Per aggiungere il resto, importa di nuovo lo stesso file. Aster Mail salta i messaggi già presenti nella tua casella di posta.",
    just_now: "Proprio adesso",
    source_import: "Importazione da {{source}}",
    imported_skipped: "{{imported}} importate{{skipped}}",
    export_import_settings_title: "Esporta e importa impostazioni",
    export_import_settings_description:
      "Esegui il backup delle tue impostazioni o trasferiscile a un altro account",
    export_settings: "Esporta impostazioni",
    import_settings_button: "Importa impostazioni",
    invalid_settings_format:
      "Questo file non corrisponde al formato delle impostazioni previsto. Prova con un'altra esportazione. Le tue impostazioni attuali non sono cambiate.",
    settings_imported: "Impostazioni importate",
    rule_name_optional: "Nome regola (opzionale)",
    rule_name_placeholder: "es. Email di lavoro, Backup newsletter...",
    conditions: "Condizioni",
    value_placeholder: "Valore...",
    add_condition: "Aggiungi condizione",
    and_logic_hint:
      "Condizioni multiple usano la logica AND, tutte devono corrispondere",
    forward_to: "Inoltra a",
    email_address_input_placeholder: "Inserisci indirizzo email...",
    add_another_address: "Aggiungi un altro indirizzo",
    keep_copy_inbox: "Mantieni una copia nella mia posta in arrivo",
    save_rule: "Salva regola",
    all_emails_option: "Tutte le email",
    from_option: "Da",
    to_option: "A",
    subject_option: "Oggetto",
    contains_option: "contiene",
    equals_option: "uguale a",
    starts_with_option: "inizia con",
    ends_with_option: "finisce con",
    matches_regex_option: "corrisponde a regex",
    account_diagnostics: "Diagnostica account",
    connection_status: "Stato connessione",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Ultimo controllo: {{time}}",
    error_details: "Dettagli errore",
    consecutive_failures: "{{count}} fallimenti consecutivi",
    server_capabilities: "Funzionalità del server",
    tls_information: "Informazioni TLS",
    run_health_check: "Esegui controllo di stato",
    connection_failed:
      "Impossibile connettersi. Controlla le impostazioni e riprova.",
    removed_forwarding_rule: 'Regola di inoltro "{{ name }}" rimossa',
    removed_forwarding_rules_count: "{{ count }} regole di inoltro rimosse",
    removed_forwarding_rules_count_one: "{{ count }} regola di inoltro rimossa",
    customize_toolbar: "Personalizza barra strumenti",
    customize_toolbar_description:
      "Scegli quali azioni appaiono nella barra degli strumenti inferiore.",
    toolbar_dots_hint:
      "Il menu a tre punti appare sempre con tutte le opzioni.",
    toolbar_section_quick_actions: "Azioni rapide",
    toolbar_section_organize: "Organizza",
    haptic_feedback_title: "Feedback aptico",
    haptic_feedback_label: "Vibra per le azioni importanti",
    swipe_actions: "Azioni di scorrimento",
    swipe_left: "Scorri a sinistra",
    swipe_right: "Scorri a destra",
    swipe_none: "Nessuna",
    swipe_toggle_read: "Segna come letto o non letto",
    swipe_actions_description:
      "Scegli cosa succede quando scorri a sinistra o a destra sulle email.",
    trusted_devices: "Dispositivi attendibili",
    trusted_devices_description:
      "App desktop e mobile abbinate al tuo account. Revocare un dispositivo lo disconnette ed elimina la sua chiave vault locale.",
    trusted_devices_empty: "Nessun dispositivo abbinato ancora.",
    trusted_devices_revoke: "Revoca",
    trusted_devices_never: "Mai",
    trusted_devices_created: "Abbinato",
    trusted_devices_last_seen: "Ultima attività",
    trusted_devices_revoke_confirm: "Revocare {{ name }}?",
    trusted_devices_revoke_all: "Revoca tutti",
    trusted_devices_revoke_all_confirm: "Revocare tutti i dispositivi?",
    trusted_devices_revoked_all_toast: "Tutti i dispositivi revocati",
    bridge: "Bridge",
    bridge_description: "Collega Aster a qualsiasi client di posta IMAP o SMTP",
    bridge_download_windows: "Scarica per Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Scarica il programma di installazione ed esegui Aster Bridge sul tuo computer Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Pacchetti AppImage, .deb e .rpm disponibili per tutte le principali distribuzioni.",
    bridge_linux_cta: "Scarica AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage (ARM64)",
    bridge_linux_deb_arm64_link: ".deb (ARM64)",
    bridge_linux_rpm_arm64_link: ".rpm (ARM64)",
    bridge_other_formats: "Altri formati",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc: "Per installazioni gestite con criteri di gruppo",
    bridge_format_appimage_desc:
      "Funziona sulla maggior parte delle distribuzioni",
    bridge_format_deb_desc: "Debian, Ubuntu e derivate",
    bridge_format_rpm_desc: "Fedora, RHEL e openSUSE",
    bridge_format_pacman_desc: "Arch Linux e derivate",
    bridge_download_started: "Download avviato",
    bridge_download_failed: "Il download non è stato avviato. Riprova.",
    bridge_support_help_desc:
      "Guide alla configurazione e risposte alle domande frequenti",
    bridge_support_discord_desc:
      "Chiedi al team e ad altre persone che usano Aster",
    bridge_support_reddit_desc:
      "Segui gli annunci e partecipa alle discussioni",
    bridge_support_github_desc:
      "Consulta il codice sorgente e segnala un problema",
    bridge_all_platforms: "Tutte le piattaforme",
    bridge_upgrade_headline: "Usa il tuo client email preferito con {{ plan }}",
    bridge_upgrade_benefit_clients:
      "E quasi tutte le altre app di posta. Se supporta IMAP e SMTP, funziona con Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Viene eseguito in locale, così la posta resta cifrata",
    bridge_upgrade_benefit_platforms: "Disponibile su Windows, macOS e Linux",
    bridge_upgrade_benefit_cli:
      "Include una versione a riga di comando per i server",
    bridge_cli_download_windows: "Scarica l'archivio per Windows",
    bridge_cli_download_macos: "Scarica l'archivio per macOS",
    bridge_cli_download_linux: "Scarica l'archivio per Linux",
    bridge_cli_install_hint:
      "Scarica l'archivio per la tua piattaforma, estrailo e sposta il binario nel tuo PATH.",
    bridge_cli_install_hint_windows:
      "Scarica l'archivio, estrailo e aggiungi la cartella al tuo PATH.",
    bridge_cli_copy_command: "Copia i comandi di installazione",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminale",
    bridge_upgrade_summary:
      "Aster Bridge è incluso in Star e in tutti i piani superiori.",
    bridge_cli_docs_link: "Leggi la guida alla riga di comando",
    bridge_cli_name: "Riga di comando",
    bridge_cli_desc:
      "Esegue gli stessi server senza finestra, su un server o tramite SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Scarica il DMG universale per Mac con Apple Silicon e Intel.",
    bridge_macos_cta: "Scarica per macOS",
    bridge_coming_soon: "Presto disponibile",
    bridge_info_link: "Scopri di più",
    bridge_popover_description:
      "Un'app leggera che funziona sul tuo computer. Decifra la tua posta in locale e la rende disponibile tramite IMAP e SMTP standard, così qualsiasi client di posta può collegarsi.",
    bridge_installations: "Installazioni connesse",
    bridge_installations_description:
      "Ogni voce è un'app Bridge abbinata al tuo account. Revocarla disconnette tutti i client di posta che utilizzano quell'installazione.",
    bridge_installations_empty: "Nessuna installazione Bridge connessa.",
    bridge_revoke_title: "Revocare l'installazione?",
    bridge_revoke_message:
      "Questo disconnetterà {{ name }} e tutti i client di posta che lo usano. Puoi riconnetterti abbinando nuovamente Bridge.",
    bridge_revoke_all_message:
      "Questo disconnetterà tutte le installazioni Bridge e i client di posta che le usano.",
    bridge_active_now: "Attivo ora",
    bridge_support_title: "Hai bisogno di aiuto?",
    bridge_support_description:
      "Ottieni aiuto per configurare Aster Bridge con il tuo client di posta.",
    bridge_support_help: "Centro assistenza",
    bridge_support_discord: "Community Discord",
    bridge_support_x: "Segui su X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Client di posta desktop",
    desktop_bridge_description_short:
      "Scarica Aster Bridge per il tuo computer.",
    desktop_bridge_description:
      "Usa Aster con Thunderbird, Apple Mail, Outlook o qualsiasi client IMAP/JMAP. Aster Bridge funziona sul tuo computer, decifra lì la tua posta e la passa al tuo client di posta.",
    desktop_bridge_set_up: "Configura {{ client }}",
    desktop_bridge_install_hint:
      "Aster Bridge deve essere installato e in esecuzione. Scaricalo da Impostazioni > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge non si è aperto. Verifica che sia installato e in esecuzione, oppure scaricalo da Impostazioni > Bridge.",
    desktop_bridge_opening: "Apertura di Aster Bridge...",
    desktop_bridge_upgrade_title: "Usa il tuo client di posta preferito",
    desktop_bridge_upgrade_description:
      "Connetti Apple Mail, Thunderbird o Outlook ad Aster con Aster Bridge. Disponibile su Star e superiori.",
    desktop_bridge_upgrade_cta: "Passa a Star",
    security_keys: "Chiavi di sicurezza",
    security_keys_description:
      "Usa chiavi di sicurezza hardware o passkey per accedere",
    add_security_key: "Aggiungi chiave di sicurezza",
    no_security_keys: "Nessuna chiave di sicurezza registrata",
    security_keys_desktop_note:
      "Le chiavi di sicurezza possono essere aggiunte nell'app web di Aster su app.astermail.org. Puoi comunque visualizzare e rimuovere le chiavi esistenti qui.",
    passkeys_desktop_note:
      "Le passkey possono essere aggiunte nell'app web di Aster su app.astermail.org. Puoi comunque visualizzare e rimuovere le passkey esistenti qui.",
    passkeys_open_in_browser: "Apri nel browser",
    app_lock_pin: "Blocco PIN",
    app_lock_pin_description:
      "Chiede un PIN prima di mostrare Aster Mail in questo browser. Nasconde la tua posta alle altre persone che usano questo dispositivo, ma non cripta i dati archiviati qui.",
    app_lock_choose_digits: "Scegli la lunghezza del PIN",
    app_lock_digits_4: "4 cifre",
    app_lock_digits_6: "6 cifre",
    app_lock_digits_8: "8 cifre",
    app_lock_set_pin: "Imposta PIN",
    app_lock_confirm_pin: "Conferma PIN",
    app_lock_pin_mismatch: "I PIN non corrispondono. Riprova.",
    app_lock_enabled_toast: "Blocco app attivato",
    app_lock_disabled_toast: "Blocco app disattivato",
    app_lock_change_pin: "Cambia PIN",
    app_lock_enter_to_disable: "Inserisci il PIN per disattivare il blocco",
    app_lock_enter_to_change: "Inserisci il PIN attuale per continuare",
    app_lock_wrong_pin: "PIN errato",
    app_lock_locked_out_for: "Troppi tentativi. Riprova tra {{s}}s.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Protezione avanzata per giornalisti, attivisti e account ad alto rischio.",
    vanguard_info:
      "Aster Vanguard aggiunge una protezione extra per giornalisti, attivisti, avvocati e chiunque sia più a rischio. Include il blocco app con PIN e la modalità isolamento.",
    vanguard_active: "Vanguard attivo",
    vanguard_learn_more: "Scopri di più",
    vanguard_enable: "Attiva Vanguard",
    vanguard_disable: "Disattiva Vanguard",
    vanguard_requires_nova: "Richiede piano Nova o superiore",
    vanguard_upgrade_cta: "Passa a Nova",
    vanguard_what_you_get: "Cosa otterrai:",
    vanguard_feature_app_lock: "Blocco app con PIN",
    vanguard_feature_app_lock_desc:
      "Blocca l'app con un PIN quando ti allontani",
    vanguard_feature_enhanced_monitoring: "Monitoraggio sicurezza avanzato",
    vanguard_feature_enhanced_monitoring_desc:
      "Protezioni aggiuntive per il tuo account",
    vanguard_confirm_disable_title: "Disattivare Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "Il blocco app con PIN viene rimosso e le altre protezioni di Vanguard vengono disattivate. Puoi riattivare Vanguard in qualsiasi momento.",
    vanguard_enabled_toast: "Aster Vanguard attivato",
    vanguard_disabled_toast: "Aster Vanguard disattivato",
    lockdown_title: "Modalità isolamento",
    lockdown_description:
      "Blocca i contenuti esterni, nasconde le anteprime delle notifiche, sospende la sincronizzazione in tempo reale e impedisce l'apertura dei link. Puoi comunque copiare i link.",
    lockdown_active: "Modalità isolamento attiva",
    lockdown_enable: "Attiva la modalità isolamento",
    lockdown_disable: "Disattiva la modalità isolamento",
    lockdown_enabled_toast: "Modalità isolamento attivata",
    lockdown_disabled_toast: "Modalità isolamento disattivata",
    lockdown_confirm_disable_title: "Disattivare la modalità isolamento?",
    lockdown_confirm_disable_desc:
      "Contenuti esterni, link e anteprime delle notifiche tornano a funzionare. Puoi riattivare la modalità isolamento in qualsiasi momento.",
    lockdown_notification_generic: "Nuovo messaggio",
    lockdown_content_blocked_note: "Modalità isolamento attiva",
    lockdown_link_warning_title: "Apertura di un link esterno",
    lockdown_link_warning_body: "Questo rivelerà il tuo indirizzo IP a:",
    lockdown_info:
      "La modalità isolamento impedisce alle email che leggi di contattare altri server. Immagini, font e stili esterni non vengono caricati, le notifiche non mostrano il contenuto e la sincronizzazione in tempo reale è sospesa. I link non si aprono, ma puoi copiarli.",
    lockdown_badge: "Isolamento",
    lockdown_must_disable_first:
      "Per disattivare Vanguard, disattiva prima la modalità isolamento.",
    security_key_registered: "Chiave di sicurezza registrata con successo",
    security_key_removed: "Chiave di sicurezza rimossa",
    name_your_key: "Assegna un nome alla chiave di sicurezza",
    key_name_placeholder: "es. YubiKey 5, MacBook Touch ID",
    registered: "Registrata",
    last_used: "Ultimo utilizzo",
    never_used: "Mai utilizzata",
    remove_key: "Rimuovi chiave",
    confirm_remove_key:
      "Sei sicuro di voler rimuovere questa chiave di sicurezza?",
    storage_format_ipfs_hint:
      "IPFS privato archivia i tuoi file cifrati in base all'hash del contenuto sui server di Aster. Non è collegato alla rete IPFS pubblica e solo le tue chiavi possono decifrare i tuoi file.",
    trusted_2fa_title: "Dispositivi 2FA attendibili",
    trusted_2fa_description:
      "I dispositivi che hai contrassegnato come attendibili saltano la verifica 2FA per 30 giorni. Un cambio di password invalida immediatamente ogni dispositivo attendibile.",
    trusted_2fa_empty: "Nessun dispositivo attendibile.",
    trusted_2fa_revoke: "Revoca",
    trusted_2fa_revoke_all: "Revoca tutti i dispositivi attendibili",
    trusted_2fa_revoke_confirm:
      "Questo dispositivo richiedera un codice di verifica al prossimo accesso.",
    trusted_2fa_revoke_all_confirm:
      "Tutti i dispositivi attendibili richiederanno un codice di verifica al prossimo accesso.",
    trusted_2fa_revoked_toast: "Dispositivo attendibile revocato",
    trusted_2fa_revoked_all_toast: "Tutti i dispositivi attendibili revocati",
    trusted_2fa_last_used: "Ultimo utilizzo {{when}}",
    trusted_2fa_expires: "Scade {{when}}",
    reading_and_conversations: "Lettura e conversazioni",
    composing_and_replies: "Composizione e risposte",
    conversation_order: "Ordine conversazione",
    conversation_order_description:
      "Ordine dei messaggi in un thread di conversazione",
    oldest_first: "Più vecchio prima",
    newest_first: "Più recente prima",
    images_section_title: "Immagini",
    block_remote_images_label: "Blocca immagini remote",
    block_remote_images_description:
      "Impedisci alle email di caricare immagini ospitate su server esterni",
    remote_image_loading: "Caricamento immagini remote",
    remote_image_loading_description:
      "Controlla quando vengono caricate le immagini remote nelle email",
    remote_images_always: "Carica sempre",
    remote_images_ask: "Chiedi prima di caricare",
    remote_images_never: "Non caricare mai",
    image_cache_label: "Conserva le immagini caricate su questo dispositivo",
    image_cache_description:
      "Salva le immagini che carichi, cifrate su questo dispositivo, così riaprire un messaggio non invia nulla al mittente.",
    image_prefetch_label: "Carica le immagini all'arrivo della posta",
    image_prefetch_description:
      "Scarica le immagini tramite Aster appena la nuova posta arriva su questo dispositivo, così i mittenti non sanno quando la apri.",
    image_prefetch_unavailable:
      "Disponibile quando le immagini remote si caricano automaticamente e le immagini salvate sono attive.",
    image_cache_clear_label: "Immagini salvate",
    image_cache_clear_description:
      "Rimuove tutte le immagini salvate su questo dispositivo.",
    image_cache_clear_button: "Cancella",
    image_cache_cleared: "Immagini salvate cancellate",
    tracking_protection_title: "Protezione dal tracciamento",
    tracking_protection_enabled: "Attiva protezione dal tracciamento",
    tracking_protection_enabled_description:
      "Blocca gli elementi di tracciamento incorporati nelle email per proteggere la tua privacy",
    block_spy_pixels: "Blocca pixel spia",
    block_spy_pixels_description:
      "Blocca i pixel di tracciamento invisibili che notificano ai mittenti quando apri un'email",
    block_tracking_links: "Pulisci link di tracciamento",
    block_tracking_links_description:
      "Rimuovi i parametri di tracciamento dai link nelle email",
    block_remote_fonts_label: "Blocca font remoti",
    block_remote_fonts_description:
      "Impedisci alle email di caricare font da server esterni",
    block_remote_css_label: "Blocca CSS remoto",
    trusted_image_domains_label: "Domini attendibili per le immagini",
    trusted_image_domains_description:
      "Le immagini si caricano automaticamente nelle email verificate di questi domini.",
    trusted_image_domains_empty:
      "Non hai aggiunto domini attendibili. Per aggiungerne uno, apri un'email con immagini nascoste.",
    trusted_image_domains_full:
      "Puoi considerare attendibili fino a {{max}} domini. Per aggiungerne un altro, rimuovine uno nelle impostazioni.",
    trusted_image_domains_remove: "Rimuovi {{domain}}",
    block_remote_css_description:
      "Impedisci alle email di caricare fogli di stile da server esterni",
    strip_exif_on_compose_label: "Rimuovi metadati immagini",
    strip_exif_on_compose_description:
      "Rimuovi i metadati EXIF e altri dalle immagini prima dell'invio per proteggere la tua posizione e le informazioni del dispositivo",
    error_reports_title: "Segnalazioni di errore",
    send_error_reports_label: "Invia segnalazioni di errore",
    send_error_reports_description:
      "Quando qualcosa non funziona, Aster Mail invia una breve segnalazione con un codice di errore, il nome della funzione, la sezione dell'app in cui ti trovavi, la versione dell'app e la tua piattaforma. Le segnalazioni non includono mai i tuoi messaggi, contatti, indirizzi email o password.",
    account_protection_title: "Protezione account",
    account_protection_weak: "Debole",
    account_protection_fair: "Sufficiente",
    account_protection_partial: "Parziale",
    account_protection_strong: "Forte",
    account_protection_hint_weak:
      "Il tuo account è a rischio. Attiva subito più opzioni di protezione.",
    account_protection_hint_fair:
      "Il tuo account ha bisogno di più protezione.",
    account_protection_hint_partial:
      "Attiva più opzioni per una protezione più solida.",
    account_protection_hint_strong: "Il tuo account è ben protetto.",
    account_security_percent_title:
      "La sicurezza del tuo account è al {{percent}}%",
    account_security_review_subtitle:
      "Rivedi regolarmente le impostazioni di sicurezza del tuo account e aggiorna la password.",
    account_security_dismiss: "Ignora",
    account_security_review_cta: "Rivedi sicurezza",
    account_security_dont_show_again: "Non mostrare più",
    account_security_hide_title: "Nascondere il punteggio di sicurezza?",
    account_security_hide_message:
      "Il punteggio di sicurezza non apparirà più nelle impostazioni di sicurezza.",
    protection_breakdown_title: "Riepilogo protezione",
    security_center_recommended: "Azioni consigliate",
    security_center_protected: "Protetto",
    security_center_all_clear: "Tutte le protezioni sono attive.",
    security_center_met_of_total: "{{met}} protezioni su {{total}} attive",
    security_center_account: "Il tuo account",
    security_center_protection_score: "Punteggio di protezione",
    security_center_encryption_title: "Crittografia end-to-end",
    security_center_encryption_detail:
      "La tua posta, i tuoi contatti e i tuoi file vengono crittografati sul dispositivo prima di raggiungere Aster.",
    security_center_identity_key: "Chiave di identità",
    criterion_two_factor: "Autenticazione a due fattori",
    criterion_recovery_email: "E-mail di recupero verificata",
    criterion_auto_lock: "Blocco automatico",
    criterion_login_alerts: "Avvisi di accesso",
    criterion_forward_secrecy: "Forward secrecy",
    action_recommended: "Azione consigliata",
    two_step_verification_enabled_description:
      "Il tuo account richiede un codice di verifica oltre alla password.",
    two_step_verification_security_key_description:
      "Attiva con una chiave di sicurezza o una passkey. Confermi ogni accesso con la tua chiave oltre alla password.",
    two_step_verification_both_description:
      "Attiva con un'app di autenticazione e una chiave di sicurezza. Confermi ogni accesso con un codice o la tua chiave oltre alla password.",
    two_step_verification_recommendation:
      "Attiva la verifica in due passaggi per proteggere il tuo account anche se la password viene rubata.",
    no_passkeys_recommendation:
      "Aggiungi una passkey per un accesso più rapido e sicuro usando la biometria o il PIN del tuo dispositivo.",
    password_weak_recommendation:
      "La tua password potrebbe essere più sicura. Valuta di cambiarla con una più lunga e univoca.",
    login_alerts_off_recommendation:
      "Attiva gli avvisi di accesso per essere avvisato quando un nuovo dispositivo accede al tuo account.",
    or_pay_with_card: "O paga con carta",
    cardholder_name_placeholder: "Nome completo",
    billing_postal_placeholder: "12345",
    card_declined_title:
      "Il tuo ultimo pagamento con carta non è andato a buon fine",
    card_declined_insufficient_funds:
      "La tua banca ha rifiutato il pagamento perché il conto non aveva fondi sufficienti. Prova con un'altra carta oppure paga con crypto qui sotto.",
    card_declined_expired_card:
      "La tua carta è scaduta. Usa una carta con una data di scadenza valida oppure paga con crypto qui sotto.",
    card_declined_card_details:
      "Uno dei dati della carta non corrisponde. Controlla numero, data di scadenza e codice di sicurezza, oppure paga con crypto qui sotto.",
    card_declined_card_not_supported:
      "La tua banca non supporta questo pagamento. Molte carte prepagate non si possono usare per un abbonamento. Prova con una carta di debito o di credito, oppure paga con crypto qui sotto.",
    card_declined_contact_bank:
      "La tua banca ha rifiutato il pagamento senza dirci il motivo. Contatta la tua banca oppure paga con crypto qui sotto.",
    card_declined_authentication_required:
      "La tua banca ti ha chiesto di approvare il pagamento, ma non è stato approvato. Riprova e approvalo quando la banca te lo chiede, oppure paga con criptovalute qui sotto.",
    card_declined_try_again:
      "La tua banca non è riuscita a elaborare il pagamento in quel momento. Attendi qualche minuto e riprova, oppure paga con criptovalute qui sotto.",
    card_declined_limit_exceeded:
      "Il pagamento ha superato il limite di spesa della tua carta. Chiedi alla tua banca di aumentare il limite, usa un'altra carta oppure paga con criptovalute qui sotto.",
    checkout_decline_insufficient_funds:
      "La tua banca ha rifiutato il pagamento perché il conto non ha fondi sufficienti. Non è stato addebitato nulla. Prova un'altra carta o un altro metodo di pagamento.",
    checkout_decline_expired_card:
      "Questa carta è scaduta. Non è stato addebitato nulla. Inserisci una carta valida o scegli un altro metodo di pagamento.",
    checkout_decline_card_details:
      "Alcuni dati della carta non corrispondono a quelli registrati dalla banca. Controlla numero, data di scadenza, codice di sicurezza e CAP, poi riprova.",
    checkout_decline_card_not_supported:
      "La tua banca non consente questa carta per gli abbonamenti, e molte carte prepagate non sono supportate. Non è stato addebitato nulla. Prova una carta di debito o di credito, o un altro metodo di pagamento.",
    checkout_decline_contact_bank:
      "La tua banca ha rifiutato il pagamento. Non è stato addebitato nulla. Prova un'altra carta o un altro metodo di pagamento, oppure chiedi alla banca di autorizzare il pagamento e riprova.",
    checkout_decline_try_again:
      "La tua banca non è riuscita a elaborare il pagamento in questo momento. Non è stato addebitato nulla. Attendi un momento, poi riprova.",
    checkout_decline_limit_exceeded:
      "Questo pagamento supera il limite di spesa della tua carta. Non è stato addebitato nulla. Chiedi alla tua banca di aumentare il limite oppure prova un'altra carta o un altro metodo di pagamento.",
    checkout_decline_switch_card: "Paga invece con carta",
    checkout_decline_switch_wallet: "Paga invece con Apple Pay o Google Pay",
    checkout_decline_switch_cashapp: "Paga invece con Cash App",
    checkout_decline_switch_crypto: "Paga invece in criptovalute",
    checkout_too_many_attempts:
      "La tua banca ha rifiutato diversi tentativi, quindi i pagamenti sono sospesi per questo checkout. Non è stato addebitato nulla. Chiudi il checkout e riprova più tardi, oppure paga in criptovalute.",
    crypto_pay_button: "Paga con crypto",
    crypto_summary_plan: "Piano",
    crypto_summary_addon: "Componente aggiuntivo",
    crypto_summary_length: "Durata",
    crypto_modal_title: "Paga con crypto",
    crypto_term_1mo: "1 mese",
    crypto_term_3mo: "3 mesi",
    crypto_term_6mo: "6 mesi",
    crypto_term_12mo: "1 anno",
    crypto_term_24mo: "2 anni",
    crypto_modal_price: "{{amount}}",
    crypto_modal_confirm: "Continua al pagamento",
    crypto_price_unavailable:
      "Il prezzo in cripto non è disponibile per questo piano. Contatta l'assistenza.",
    crypto_charged_in_usd: "Addebito in USD.",
    crypto_native_continue: "Continua",
    crypto_native_choose_method: "Scegli come pagare",
    crypto_native_loading_coins: "Caricamento delle opzioni di pagamento...",
    crypto_native_on_chain: "su {{chain}}",
    crypto_native_recommended: "Consigliato",
    crypto_native_resume_selected: "Selezionato",
    crypto_native_status_underpaid: "Parzialmente pagato",
    crypto_native_what_happens: "Avanzamento del pagamento",
    crypto_native_stripe_option: "Paga con stablecoin",
    crypto_native_stripe_desc:
      "USDC e altre stablecoin tramite il nostro processore di pagamento",
    crypto_native_too_many_open:
      "Hai troppe fatture crypto in sospeso. Completane o annullane una prima.",
    crypto_native_daily_limit:
      "Hai creato troppe fatture crypto oggi. Riprova più tardi.",
    crypto_native_invoice_title: "Paga con {{coin}}",
    crypto_native_awaiting_body:
      "Invia l'importo esatto all'indirizzo qui sotto. Questa pagina si aggiornerà automaticamente.",
    crypto_native_received_title: "Pagamento ricevuto",
    crypto_native_received_body:
      "L'importo completo è stato ricevuto ed è in fase di elaborazione. Non è necessario inviare altri pagamenti.",
    crypto_native_send_exactly: "Invia esattamente",
    crypto_native_send_remaining: "Invia l'importo rimanente",
    crypto_native_to_address: "A questo indirizzo",
    crypto_native_open_wallet: "Apri nel wallet",
    crypto_native_status_processing: "In elaborazione",
    crypto_native_hint_processing:
      "Questo pagamento è in elaborazione. La pagina si aggiorna da sola, non devi fare nulla.",
    crypto_native_copy_invoice_ref: "Copia il riferimento della fattura",
    crypto_native_no_wallet_handler:
      "Nessuna app di portafoglio si è aperta. Copia l'indirizzo e incollalo nel tuo portafoglio.",
    crypto_native_copied: "Copiato negli appunti",
    crypto_native_network_warning:
      "Invia solo {{coin}} sulla rete {{chain}}. Inviare qualsiasi altro asset o usare un'altra rete comporterà la perdita dei fondi.",
    crypto_native_usd_value_label: "Importo dovuto",
    crypto_native_usd_total_label: "Totale fattura",
    crypto_native_rate_locked:
      "Il tuo tasso è bloccato fino alla scadenza di questa fattura.",
    crypto_native_expires_in: "Scade tra {{time}}",
    crypto_native_status_awaiting: "In attesa del pagamento",
    crypto_native_status_detected: "Pagamento rilevato",
    crypto_native_status_confirming:
      "Conferma in corso ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Conferma in corso",
    crypto_native_status_credited: "Pagamento ricevuto",
    crypto_native_underpaid_body:
      "Abbiamo ricevuto {{received}} di {{expected}} {{coin}}. Invia i {{remaining}} {{coin}} rimanenti allo stesso indirizzo per completare questa fattura.",
    crypto_native_manual_review: "In revisione",
    crypto_native_manual_review_body:
      "Il tuo pagamento richiede una verifica manuale. Accrediteremo il tuo account a breve.",
    crypto_native_transaction: "Transazione",
    crypto_native_refund_notice:
      "Se invii più dell'importo dovuto, l'eccedenza va sul saldo del tuo account Aster in dollari statunitensi.",
    crypto_native_cancel_invoice: "Annulla questa fattura",
    crypto_native_cancel_failed:
      "Impossibile annullare questa fattura. Riprova.",
    crypto_native_cancel_has_payment:
      "Questa fattura ha già ricevuto un pagamento, quindi non può più essere annullata.",
    crypto_native_paid_title: "Pagamento completato",
    crypto_native_paid_body: "Il tuo piano è ora attivo. Grazie.",
    crypto_native_paid_body_addon:
      "Il tuo componente aggiuntivo di archiviazione è ora attivo. Grazie.",
    crypto_native_go_to_inbox: "Vai alla posta in arrivo",
    crypto_native_view_billing: "Torna alla fatturazione",
    crypto_native_invoice_cancelled: "Fattura annullata",
    crypto_native_expired_title: "Questa fattura è scaduta",
    crypto_native_expired_body:
      "I tassi cambiano, quindi questa finestra di pagamento è chiusa. Avvia un nuovo pagamento per continuare.",
    crypto_native_cancelled_body:
      "Questo pagamento è stato annullato. Non è stato addebitato nulla. Puoi avviare un nuovo pagamento quando vuoi.",
    crypto_native_start_new_payment: "Avvia un nuovo pagamento",
    crypto_native_check_now: "Controlla ora",
    crypto_native_checking: "Controllo in corso",
    crypto_native_check_no_change:
      "Non abbiamo ancora visto il tuo pagamento, ma continuiamo a controllare.",
    crypto_native_check_updated: "Stato del pagamento aggiornato: {{status}}",
    crypto_native_check_failed:
      "Impossibile raggiungere la rete. Il tuo pagamento non è interessato. Riprova tra poco.",
    crypto_native_last_checked: "Ultimo controllo alle {{time}}",
    crypto_native_copy_amount: "Copia importo",
    crypto_native_copy_address: "Copia indirizzo",
    crypto_native_verify_address:
      "Prima di inviare, confronta l'indirizzo mostrato nel tuo portafoglio con quello indicato qui. Solo questo indirizzo viene monitorato per il tuo ordine.",
    crypto_native_fee_headroom:
      "Se il tuo portafoglio scala la commissione di rete dall'importo inserito, aggiungi un po' di più così arriva l'importo pieno.",
    crypto_native_network_only: "Invia solo {{coin}} sulla rete {{chain}}",
    crypto_native_tip_unrecoverable:
      "I fondi inviati su un'altra rete non sono recuperabili.",
    crypto_native_tip_check_address:
      "Controlla l'indirizzo nel tuo wallet prima di inviare.",
    crypto_native_tip_fee:
      "Se il tuo wallet sottrae la commissione dall'importo, invia qualcosa in più.",
    crypto_native_expired_do_not_send:
      "Non inviare nulla all'indirizzo di questa fattura. I fondi inviati ora richiedono una verifica manuale prima di poter essere accreditati.",
    crypto_native_not_found: "Non abbiamo trovato questa fattura",
    crypto_native_unavailable: "Impossibile caricare il pagamento",
    crypto_native_unavailable_body:
      "Impossibile raggiungere il server. Controlla la connessione e riprova. Il tuo pagamento non è interessato.",
    crypto_native_pending_banner: "Hai un pagamento in cripto in corso",
    crypto_native_pending_banner_action: "Riprendi il pagamento",
    crypto_native_pending_banner_multi:
      "Hai {{count}} pagamenti in cripto in corso",
    crypto_native_back_hint:
      "Questa fattura è ancora aperta. Puoi riprenderla da Fatturazione in qualsiasi momento.",
    crypto_native_scan_hint: "Scansiona con la tua app wallet",
    crypto_native_scan_hint_address_only:
      "Scansiona con la tua app wallet, poi inserisci {{amount}} manualmente",
    crypto_native_network_label: "Rete",
    crypto_native_confirmations_label: "Conferme",
    crypto_native_confirmations_value: "{{current}} di {{required}}",
    crypto_native_received_label: "Ricevuto finora",
    crypto_native_invoice_ref_label: "Fattura",
    crypto_native_paying_with_label: "Pagamento con",
    crypto_native_cancel_confirm_title: "Annullare questa fattura?",
    crypto_native_cancel_confirm_body:
      "L'indirizzo di pagamento non sarà più monitorato. Non inviarvi fondi dopo l'annullamento. Puoi avviare un nuovo pagamento in qualsiasi momento.",
    crypto_native_hint_awaiting:
      "Controlliamo la rete automaticamente per la tua transazione.",
    crypto_native_hint_detected:
      "La tua transazione ha raggiunto la rete e attende di essere inclusa in un blocco.",
    crypto_native_hint_confirming:
      "In attesa delle conferme di rete. Il tuo piano si attiva al termine.",
    crypto_native_hint_confirming_addon:
      "In attesa delle conferme di rete. Il tuo componente aggiuntivo di archiviazione si attiva al termine.",
    crypto_native_hint_credited: "Confermato. Il tuo piano è attivo.",
    crypto_native_hint_credited_addon:
      "Confermato. Il tuo componente aggiuntivo di archiviazione è attivo.",
    crypto_native_time_remaining: "Tempo rimanente",
    crypto_native_expiring_soon:
      "Meno di 5 minuti rimasti. Se questa finestra si chiude prima che arrivi il pagamento, puoi avviarne uno nuovo al tasso attuale.",
    crypto_native_hint_underpaid:
      "Invia l'importo residuo indicato sopra allo stesso indirizzo per completare questo pagamento.",
    crypto_native_hint_manual_review:
      "Il nostro team sta verificando questo pagamento. Non devi fare altro.",
    crypto_native_connection_lost:
      "Connessione persa. Nuovo tentativo automatico.",
    crypto_native_coins_unavailable:
      "Impossibile caricare le opzioni di pagamento in criptovaluta.",
    crypto_native_copy_tx_hash: "Copia l'hash della transazione",
    crypto_native_expiry_progress:
      "Tempo rimanente prima della scadenza di questa fattura",
    crypto_native_confirmations_progress: "Conferme di rete",
    crypto_paid_until: "Pagato fino al {{date}} (crypto)",
    crypto_no_renew_notice:
      "Gli acquisti crypto non si rinnovano automaticamente.",
    special_offer_crypto_one_payment:
      "Lo sconto del {{percent}}% vale solo per questo pagamento. I pagamenti successivi in criptovaluta sono a prezzo pieno. Per averlo per un anno intero, scegli 12 mesi.",
    crypto_renew_link: "Rinnova con crypto",
    crypto_success_toast: "Pagamento crypto ricevuto. Il tuo piano è attivo.",
    crypto_cancelled_toast: "Pagamento crypto annullato.",
    switch_billing_loss:
      "Passare alla fatturazione mensile ti costa {{amount}} extra all'anno.",
    upgrade: "Aggiorna",
    downgrade_scheduled:
      "Declassamento programmato per la fine del periodo corrente",
    subscription_activated: "Abbonamento attivato.",
    addon_limit_one_active:
      "Hai già un componente aggiuntivo di spazio attivo. Cancellalo prima di acquistarne uno nuovo.",
    plan_f_signed_in_accounts: "Account connessi",
    plan_f_tracker_protection: "Protezione tracker",
    plan_f_mail_rules: "{{value}} filtri e regole posta",
    plan_f_alias_avatars: "Avatar alias e dominio personalizzati",
    encrypted_storage_suffix: "spazio cifrato",
    email_aliases_suffix: "alias email",
    custom_domains_suffix: "domini personalizzati",
    attachments_suffix: "allegati",
    mail_rules_suffix: "regole posta",
    f_e2ee: "Crittografia end-to-end",
    f_zero_knowledge: "Architettura zero-access",
    f_tracker_protection_long: "Blocco tracker e immagini remote",
    f_auto_forward: "Inoltro automatico e risposta vacanza",
    f_folder_lock: "Blocco cartelle",
    usage_filters: "Filtri personalizzati",
    usage_custom_categories: "Categorie personalizzate",
    upgrade_headroom_title: "Ottieni più {{resource}}",
    upgrade_headroom_subtitle:
      "Stai usando {{current}} di {{max}} {{resource}} con {{plan}}. Passa a un piano superiore per aumentare il limite.",
    upgrade_modal_title: "Hai raggiunto il limite del tuo piano",
    plan_picker_limit_subtitle:
      "Hai raggiunto il limite di {{resource}} su {{plan}}.",
    plan_picker_generic_subtitle: "Hai raggiunto un limite del tuo piano.",
    plan_picker_storage_subtitle:
      "La nuova posta è in pausa finché non liberi spazio o esegui l'upgrade.",
    plan_picker_family_link: "Vedi i piani famiglia",
    plan_picker_individual_link: "Vedi i piani individuali",
    plan_required_for_aliases: "Piano {{plan}} necessario per più alias email",
    plan_required_for_domains:
      "Piano {{plan}} necessario per più domini personalizzati",
    plan_required_for_templates:
      "Piano {{plan}} necessario per più modelli email",
    plan_required_for_signatures: "Piano {{plan}} necessario per più firme",
    plan_required_for_filters:
      "Piano {{plan}} necessario per più filtri personalizzati",
    plan_required_for_categories:
      "Piano {{plan}} necessario per le categorie personalizzate",
    plan_required_for_linked_accounts:
      "Piano {{plan}} necessario per più account collegati",
    plan_required_for_synced_accounts:
      "Piano {{plan}} necessario per più account sincronizzati",
    plan_required_for_send_only_accounts:
      "Piano {{plan}} necessario per più account di solo invio",
    plan_required_for_folders: "Piano {{plan}} necessario per più cartelle",
    plan_required_for_storage:
      "Piano {{plan}} necessario per più spazio di archiviazione",
    plan_required_for_advanced_aliases:
      "Piano {{plan}} necessario per le impostazioni avanzate degli alias",
    plan_required_for_alias_photos:
      "Piano {{plan}} necessario per le foto degli alias",
    plan_required_for_alias_rules:
      "Piano {{plan}} necessario per le regole degli alias",
    plan_required_for_external_relay:
      "Piano {{plan}} necessario per l’inoltro esterno",
    plan_required_for_auto_delete:
      "Piano {{plan}} necessario per svuotare automaticamente spam e cestino",
    plan_required_for_auto_forwarding:
      "Piano {{plan}} necessario per l’inoltro automatico",
    plan_required_for_catch_all:
      "Piano {{plan}} necessario per gli indirizzi catch-all",
    plan_required_for_priority_support:
      "Piano {{plan}} necessario per l’assistenza prioritaria",
    plan_required_for_quiet_hours:
      "Piano {{plan}} necessario per le ore di silenzio",
    plan_required_for_remove_branding:
      "Piano {{plan}} necessario per rimuovere il marchio Aster",
    plan_required_for_vacation_reply:
      "Piano {{plan}} necessario per le risposte automatiche di assenza",
    plan_required_for_directories:
      "Piano {{plan}} necessario per le directory di alias",
    plan_required_for_contact_merge:
      "Piano {{plan}} necessario per unire i contatti duplicati",
    plan_required_for_key_rotation:
      "Piano {{plan}} necessario per la rotazione personalizzata delle chiavi",
    plan_required_for_encrypted_export:
      "Piano {{plan}} necessario per l’esportazione crittografata",
    plan_required_for_mta_sts:
      "Piano {{plan}} necessario per l’hosting MTA-STS",
    plan_required_for_locked_folders:
      "Piano {{plan}} necessario per le cartelle protette da password",
    plan_required_for_dedicated_support:
      "Piano {{plan}} necessario per l’assistenza dedicata",
    plan_required_for_early_access:
      "Piano {{plan}} necessario per l’accesso anticipato",
    plan_required_for_receipt_tracking:
      "Piano {{plan}} necessario per il monitoraggio di ricevute e spedizioni",
    plan_required_for_primary_renames:
      "Piano {{plan}} necessario per cambiare l’indirizzo principale",
    plan_required_for_display_address:
      "Piano {{plan}} richiesto per scegliere un indirizzo visualizzato",
    plan_required_for_sender_pinning:
      "Piano {{plan}} necessario per il blocco del mittente",
    plan_required_for_reverse_contacts:
      "Piano {{plan}} necessario per più contatti inversi",
    upgrade_modal_description_specific:
      "Hai raggiunto il limite di {{resource}} sul piano {{plan}}. Aggiorna per avere di più.",
    upgrade_modal_description_generic:
      "Hai raggiunto un limite sul tuo piano attuale. Aggiorna per avere di più.",
    upgrade_generic_resource: "Limite del piano",
    upgrade_perk_storage: "Più spazio per anni di posta",
    upgrade_perk_aliases: "Più alias e domini personalizzati",
    upgrade_perk_domains: "Filtri avanzati, firme e modelli",
    upgrade_perk_features: "Risposte vacanza, invio programmato e altro",
    upgrade_view_plans: "Visualizza piani",
    upgrade_buy_storage: "Acquista spazio",
    upgrade_inline_card_title: "Hai raggiunto il limite del piano",
    upgrade_inline_card_description:
      "Per fare spazio, aggiorna il tuo piano o rimuovi alcuni elementi.",
    promo_then_reverts:
      "Poi torna a {{price}}{{interval}} dopo {{months}} mesi",
    promo_once_reverts:
      "Si applica solo al tuo {{period}}, poi torna a {{price}}{{interval}}",
    promo_forever: "Applicato per tutta la durata dell'abbonamento",
    discount_first_year: "Primo anno",
    discount_first_month: "Primo mese",
    finish_plan_setup_title: "Completa la configurazione del piano {{plan}}",
    finish_plan_setup_message:
      "Hai chiuso il pagamento prima di completarlo. Il tuo account resta sul piano gratuito finché non lo completi.",
    finish_plan_setup_action: "Completa la configurazione",
    yearly_switch_title:
      "Passa al piano annuale e risparmia {{amount}} all'anno",
    yearly_switch_body:
      "Adesso paghi {{monthly}} al mese. Con il piano annuale corrisponde a {{yearly_monthly}} al mese e la prossima fattura tiene conto del periodo già pagato.",
    yearly_switch_action: "Passa al piano annuale",
    win_back_offer_title: "Il tuo {{discount}} ti aspetta",
    win_back_offer_expires_today: "Oggi è l’ultimo giorno per usarlo.",
    win_back_offer_expires_tomorrow: "Scade domani.",
    win_back_offer_expires_in: "Scade tra {{days}} giorni.",
    win_back_offer_auto_applied:
      "Lo sconto è già sul tuo account, quindi il pagamento lo applica per te. Codice {{code}}.",
    win_back_offer_action: "Scegli un piano",
    payment_processing_delayed:
      "Il tuo pagamento è in elaborazione. Potrebbe volerci un momento per attivarlo.",
    card_number: "Numero carta",
    card_expiry: "Scadenza",
    card_cvc: "Codice di sicurezza",
    cardholder_name: "Nome sulla carta",
    billing_postal: "CAP / Codice postale",
    checkout_method_card: "Carta",
    checkout_method_wallet: "Apple / Google Pay",
    checkout_method_sepa: "SEPA",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Criptovalute",
    crypto_pay_now: "Paga con crypto",
    crypto_select_term:
      "Seleziona una durata. L'addebito avviene una sola volta in USDC e il tuo piano resta attivo fino alla fine della durata. Non si rinnova automaticamente.",
    cashapp_redirect_notice:
      "Verrai reindirizzato a Cash App per approvare questo pagamento. Torna qui una volta approvato per completare.",
    checkout_card_number: "Numero carta",
    checkout_card_expiry: "Scadenza",
    checkout_card_cvc: "CVC",
    checkout_cardholder_name: "Nome del titolare",
    checkout_iban: "IBAN",
    checkout_billing_email: "Email di fatturazione",
    checkout_billing_postal: "Codice postale",
    checkout_pay_now: "Paga ora",
    credit_type_install_android: "Installazione Android",
    credit_type_install_desktop: "Installazione desktop",
    credit_type_install_ios: "Installazione iOS",
    credit_type_refunded: "Rimborsato",
    credit_type_spent: "Speso",
    credit_type_clawback: "Recupero",
    credit_type_admin_removal: "Rimozione",
    credit_type_crypto_overpayment: "Pagamento in eccesso",
    credit_type_crypto_overpayment_reversal: "Storno pagamento in eccesso",
    credit_type_prepaid_switch_residual: "Cambio di piano",
    credit_type_prepaid_switch_residual_reversal: "Annullamento del cambio",
    academic_discount_title: "Sconto per studenti e giornalisti",
    academic_discount_description:
      "30% di sconto sui piani individuali per studenti e giornalisti verificati.",
    academic_intro:
      "Verifica il tuo indirizzo email accademico per ricevere un codice sconto personale del 30% sui piani Star, Nova e Supernova.",
    academic_email_placeholder: "tu@universita.edu",
    academic_send_verification: "Invia verifica",
    academic_sending: "Invio in corso...",
    academic_verification_sent:
      "Email di verifica inviata. Controlla la tua casella accademica.",
    academic_pending_title: "Verifica in sospeso",
    academic_pending_description:
      "Abbiamo inviato un link di verifica alla tua email accademica. Il link scade tra 24 ore.",
    academic_resend: "Reinvia email",
    academic_resend_cooldown: "Reinvia tra {{ seconds }} s",
    academic_code_ready_title: "Il tuo codice sconto",
    academic_use_at_checkout:
      "Il codice viene applicato automaticamente al pagamento. Puoi anche inserirlo manualmente.",
    academic_terms:
      "30% di sconto per 12 mesi sui piani individuali. Da riscattare entro 90 giorni.",
    academic_verified_toast:
      "Email accademica verificata. Il tuo codice sconto è pronto.",
    academic_failed_toast:
      "Impossibile verificare la tua email. Il link potrebbe essere scaduto. Richiedine uno nuovo.",
    academic_invalid_email:
      "Usa un indirizzo email accademico, ad esempio uno che termina con .edu o .ac.uk. Se la tua università usa un altro dominio, contatta il supporto.",
    academic_email_in_use:
      "Questa email accademica è già usata per uno sconto.",
    academic_request_failed:
      "Impossibile inviare l'email di verifica. Riprova.",
    academic_copy_failed: "Impossibile copiare il codice.",
    academic_captcha_required: "Completa la verifica captcha.",
    academic_captcha_unavailable:
      "Aster Mail non può verificare la tua richiesta in questo momento. Riprova più tardi o richiedi lo sconto dal web.",
    academic_too_many_attempts:
      "Hai inviato troppe richieste di verifica. Riprova più tardi.",
    academic_no_pending_request:
      "La tua richiesta di verifica non è più in sospeso. Inserisci di nuovo la tua email accademica.",
    academic_journalist_hint:
      "Giornalista? Contatta il supporto con le tue credenziali stampa per ricevere il tuo codice.",
    refer_a_friend: "Invita un amico",
    referral_how_it_works: "Come funziona",
    referral_step_share:
      "Condividi il tuo link di invito con amici, familiari o colleghi.",
    referral_step_signup:
      "Creano un account con il tuo link e iniziano a usarlo.",
    referral_step_earn:
      "Ricevete {{ amount }} di spazio in più a testa, fino a {{ max }}.",
    referral_rewards: "Premi",
    credits_title: "Crediti",
    credits_subtitle: "Guadagna crediti Aster completando diverse attività.",
    credits_balance_label: "Saldo disponibile",
    credits_balance_note:
      "I crediti si applicano automaticamente agli acquisti e ai rinnovi sui piani a pagamento.",
    credits_shop_plans: "Acquista piani",
    credit_task_refer_title: "Invita un amico su Aster",
    credit_task_refer_hint:
      "Guadagna una percentuale di ogni pagamento del tuo amico dopo che si abbona.",
    credit_task_refer_cta: "Invita",
    credit_task_ios_title: "Scarica l'app Aster per iOS",
    credit_task_ios_hint_coming: "Prossimamente",
    credit_task_earned: "Guadagnato",
    send_referral_to_contacts: "Invia email a tutti i contatti",
    referral_email_subject: "Dovresti provare Aster Mail",
    referral_email_body:
      "Ciao,\n\nuso Aster Mail da un po' e mi trovo molto bene. La tua posta è archiviata cifrata con chiavi che possiedi solo tu, quindi chi gestisce il servizio non può leggere la tua casella.\n\nSe vuoi provarlo, questo è il mio link di invito:\n\n{{ referral_link }}\n\nRiceviamo entrambi {{ amount }} di spazio in più quando inizi a usarlo, così ci guadagni anche tu.\n\nA presto",
    referral_no_contacts:
      "Nessun contatto trovato. Aggiungi prima dei contatti.",
    referral_loading_contacts: "Caricamento contatti...",
    "connection.tor_warning":
      "Tutto il traffico verrà instradato attraverso la rete Tor. Aspettati prestazioni più lente.",
    two_factor_auth_disabled:
      "L'autenticazione a due fattori è stata disattivata",
    feature_tracker_protection: "Protezione tracker",
    domain_pending_hint:
      "Per configurare i tuoi record DNS e verificare il dominio, fai clic su Continua configurazione.",
    failed_to_load_allowlist:
      "Impossibile caricare la tua lista consentiti. Riprova.",
    failed_to_load_blocklist:
      "Impossibile caricare la tua lista bloccati. Riprova.",
    show_signature_separator: "Separatore firma",
    show_signature_separator_description:
      "Aggiunge una riga separatrice '--' sopra la firma nelle email in uscita.",
    show_aster_branding: "Filigrana Aster Mail",
    show_aster_branding_description:
      "Mostra 'Protetto da Aster Mail' in fondo alle email in uscita.",
    show_aster_branding_free_note:
      "Passa a un piano a pagamento per rimuovere la filigrana.",
    signature_other_addresses: "Tutti gli altri indirizzi",
    signature_used_for_other: "Usata per tutti gli altri indirizzi",
    signature_used_by: "Usata da {{addresses}}",
    signature_used_by_name: "Usata da {{name}}",
    signature_not_used: "Non usata automaticamente",
    signature_default_help: "Per cambiare questa impostazione, attivala per un’altra firma",
    signature_primary_address: "Indirizzo principale",
    signature_address_off: "Disattivato",
    signature_moves_from: "Verrà spostato qui da {{name}} quando salvi",
    signature_duplicate: "Duplica",
    signature_copy_name: "{{name}} (copia)",
    signature_stays_in_list: "La sua firma resta nel tuo elenco.",
    signatures_stay_with_addresses: "Le firme restano sugli stessi indirizzi email.",
    address_change_effect_alias_body_keeps_signatures: "Le regole, gli inoltri e gli alias inversi che hai impostato per questo alias vengono rimossi. I messaggi inviati a questo indirizzo continuano ad arrivare, ora come indirizzo principale.",
    signature_alias: "Applica a",
    signature_placement_inherit: "Usa impostazione globale",
    signature_alias_conflict_error:
      "Un'altra firma usa già questo alias. Scegli un alias diverso.",
    spam_filter_enabled: "Attiva filtro antispam",
    spam_filter_enabled_description:
      "Rileva e filtra automaticamente lo spam nella tua cartella spam. Disattivalo se preferisci gestire lo spam manualmente.",
    spam_settings_load_failed:
      "Le impostazioni antispam non sono state caricate, quindi questi valori potrebbero non corrispondere al tuo account.",
    dev_mode_needs_unlock:
      "Sblocca la cassaforte per cambiare la modalità sviluppatore.",
    translate_languages_keep_one:
      "Mantieni almeno una lingua per la traduzione.",
    spam_sensitivity_description:
      "Controlla quanto aggressivamente il filtro antispam cattura le email sospette.",
    auto_delete_spam_description:
      "Le email spam più vecchie di questo periodo verranno eliminate definitivamente.",
    connected_accounts_no_new_emails: "Nessuna nuova email da sincronizzare",
    sync_progress_count: "{{ processed }} di {{ total }} email importate",
    sync_progress_preparing: "Preparazione importazione…",
    sync_checking_new: "Ricerca di nuove email…",
    sync_result_imported: "{{ count }} nuove email importate",
    sync_result_imported_one: "{{ count }} nuova email importata",
    sync_result_up_to_date: "Già aggiornato. Nessuna nuova email.",
    sync_stopped: "Sincronizzazione interrotta",
    purging_progress:
      "Eliminazione delle email importate… {{ current }} di {{ total }}",
    purging_simple: "Eliminazione delle email importate…",
    disconnect_title: "Disconnetti account",
    disconnect_confirm:
      "Disconnettere questo account? Le email sincronizzate da questo account rimangono nella tua posta in arrivo, a meno che tu non scelga di eliminarle.",
    disconnect_button: "Disconnetti",
    disconnect_delete_messages_label: "Elimina anche i messaggi importati",
    disconnect_delete_messages_label_count:
      "Elimina anche le sue {{ count }} email importate",
    disconnect_delete_messages_label_count_one:
      "Elimina anche la sua {{ count }} email importata",
    disconnect_success: "Account disconnesso",
    disconnect_deleted_success:
      "Account disconnesso, {{ count }} email eliminate",
    disconnect_deleted_success_one:
      "Account disconnesso, {{ count }} email eliminata",
    stop_sync_title: "Fermare la sincronizzazione?",
    stop_sync_description:
      "Interrompere la sincronizzazione? Le email già importate rimangono nella tua casella di posta.",
    connect_modal_title: "Connetti {{ provider }} ad Aster",
    connect_modal_description:
      "Accedi a {{ provider }} per importare la tua posta in Aster. I server di Aster scaricano i tuoi messaggi da {{ provider }} e li crittografano prima di salvarli.",
    connect_modal_privacy_note:
      "Aster richiede solo l'accesso alla posta necessario per importare la tua casella, e non analizza né vende mai i tuoi messaggi.",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Accedi con Google",
    connect_sign_in_microsoft: "Accedi con Microsoft",
    connect_sign_in_yahoo: "Accedi con Yahoo",
    oauth_reason_provider_denied:
      "L'altro provider non ha accettato la connessione. Prova a connetterti di nuovo o controlla l'account presso quel provider.",
    oauth_reason_missing_code:
      "L'accesso non è stato completato dal lato del provider. Riprova.",
    oauth_reason_missing_state:
      "Non è stato possibile verificare la richiesta di connessione. Ricomincia e riprova.",
    oauth_reason_internal_error:
      "Si è verificato un errore sul server. Riprova tra un momento.",
    oauth_reason_invalid_state:
      "La sessione di connessione non è più valida. Ricomincia per connetterti di nuovo.",
    oauth_reason_expired_state:
      "Il link di connessione è scaduto. Ricomincia per connetterti di nuovo.",
    oauth_reason_invalid_provider:
      "Questo provider non è riconosciuto. Scegli un provider supportato dalla lista.",
    oauth_reason_provider_not_configured:
      "Questo provider non è ancora configurato su Aster. Per assistenza, contatta hello@astermail.org.",
    oauth_reason_token_exchange_failed:
      "La connessione non è stata completata. Riprova. Gli altri account non sono cambiati.",
    oauth_reason_encryption_error:
      "Impossibile proteggere la connessione. Riprova. Se il problema persiste, contatta hello@astermail.org.",
    oauth_reason_account_creation_failed:
      "Impossibile completare la configurazione dell'account collegato. Riprova.",
    oauth_reason_email_not_found:
      "Impossibile ottenere il tuo indirizzo e-mail dal provider. Riprova. Se continua a non funzionare, usa l'opzione IMAP manuale.",
    oauth_reason_session_expired: "La sessione di accesso è scaduta. Riprova.",
    oauth_reason_wrong_account:
      "La connessione è stata avviata da un altro account Aster Mail. Accedi con quell'account e riprova.",
    oauth_reason_unknown: "Si è verificato un errore. Riprova.",
    oauth_setting_up_folders: "Configurazione cartelle...",
    oauth_folders_ready: "Cartelle sincronizzate",
    oauth_folders_error:
      "Impossibile completare la configurazione delle cartelle. Riprova.",
    oauth_folders_partial:
      "{{count}} cartelle non hanno finito di configurarsi, e le restanti sono pronte all'uso.",
    oauth_folders_partial_one:
      "{{count}} cartella non ha finito di configurarsi, e le restanti sono pronte all'uso.",
    import_stage_setting_up_folders: "Configurazione cartelle",
    import_stage_importing_emails: "Importazione email",
    import_stage_cancel: "Annulla",
    instructions_for_provider: "Istruzioni per {{ provider }}",
    record_not_detected:
      "Questo record DNS non è ancora stato trovato. Le modifiche possono richiedere qualche minuto per propagarsi, quindi ricontrolla a breve.",
    error_tip_txt:
      "Il record TXT richiede il valore esatto mostrato sopra. Le modifiche DNS possono richiedere qualche minuto per propagarsi.",
    error_tip_mx:
      "Il record MX richiede priorità 10 e deve puntare al server di posta mostrato sopra.",
    error_tip_spf:
      "Se esiste già un record SPF, uniscilo a quello sopra. Due record SPF si annullano a vicenda.",
    error_tip_dkim:
      "Il record di firma è lungo. Assicurati di incollare l'intero valore senza troncarlo.",
    error_tip_dmarc:
      "Alcuni provider DNS aggiungono il tuo dominio da soli. Solo _dmarc come host, non _dmarc.tuodominio.com, funzionerà.",
    verify_all_records: "Verifica tutti i record",
    need_help_link: "Hai bisogno di aiuto?",
    catch_all_enabled_toast: "Catch-all attivato",
    catch_all_disabled: "Catch-all disattivato",
    rotate_dkim_key: "Ruota chiave DKIM",
    rotate_dkim_description:
      "Genera una nuova chiave di firma DKIM. Questo crea un nuovo record DNS con un nuovo nome host che devi pubblicare presso il tuo registrar.",
    rotate_label: "Ruota",
    rotate_dkim_description_managed:
      "Genera una nuova chiave di firma DKIM. Aster Mail aggiorna il record DNS per te.",
    rotate_dkim_confirm_title: "Ruotare la chiave DKIM?",
    rotate_dkim_confirm_managed:
      "Aster Mail crea una nuova chiave DKIM per {{domain}} e aggiorna il suo record DNS per te. Non devi cambiare nulla.",
    rotate_dkim_confirm_manual:
      "Aster Mail crea una nuova chiave DKIM per {{domain}} e firma subito la tua posta con essa. Aggiungi il nuovo record TXT presso il tuo provider DNS. Finché non lo pubblichi, i controlli DKIM sulla posta che invii possono non riuscire.",
    dkim_rotated_auto_published:
      "Chiave DKIM ruotata. Aster Mail ha aggiornato il record DNS per te.",
    dkim_rotated:
      "Chiave DKIM ruotata. Aggiungi il nuovo record DNS qui sotto presso il tuo registrar.",
    dkim_rotated_warning_title: "Aggiungi questo come nuovo record DNS",
    dkim_rotated_warning_body:
      "La rotazione cambia il selettore, quindi il nome host qui sotto è diverso dal tuo vecchio record DKIM. Crea un nuovo record TXT a questo host. Non modificare il vecchio record. Tieni il vecchio record finché la verifica non ha successo, poi puoi rimuoverlo.",
    view_dns_records: "Visualizza record DNS",
    delete_domain_title: "Eliminare {{domain}}?",
    delete_domain_warning:
      "Ogni indirizzo su questo dominio smette di ricevere posta non appena lo rimuovi. Non puoi annullare questa azione.",
    delete_domain_cooldown:
      "Dopo aver eliminato questo dominio, non potrai aggiungerlo di nuovo per 30 giorni.",
    provider_cf_login: "Accedi alla dashboard di Cloudflare",
    provider_cf_select_domain:
      "Seleziona il tuo dominio, poi vai su DNS > Record",
    provider_cf_add_record:
      "Clicca Aggiungi record, seleziona TXT e incolla i valori qui sotto",
    provider_cf_save: "Clicca Salva",
    provider_cf_add_mx:
      "Clicca Aggiungi record, seleziona MX, imposta la priorità e incolla i valori qui sotto",
    provider_cf_add_txt_record:
      "Clicca Aggiungi record, seleziona TXT e incolla i valori qui sotto",
    provider_gd_login: "Accedi al tuo account GoDaddy",
    provider_gd_manage_dns:
      "Vai su I miei prodotti > il tuo dominio > DNS > Gestisci",
    provider_gd_add_record:
      "Clicca Aggiungi, seleziona TXT e inserisci i valori qui sotto",
    provider_gd_save: "Clicca Salva",
    provider_gd_add_mx:
      "Clicca Aggiungi, seleziona MX, imposta la priorità e inserisci i valori qui sotto",
    provider_gd_add_txt:
      "Clicca Aggiungi, seleziona TXT e inserisci i valori qui sotto",
    provider_nc_login: "Accedi al tuo account Namecheap",
    provider_nc_advanced_dns:
      "Vai su Elenco domini > il tuo dominio > DNS avanzato",
    provider_nc_add_record:
      "Clicca Aggiungi nuovo record, seleziona TXT e inserisci i valori qui sotto",
    provider_nc_save: "Clicca Salva tutte le modifiche",
    provider_nc_add_mx:
      "Clicca Aggiungi nuovo record, seleziona MX, imposta la priorità e inserisci i valori qui sotto",
    provider_nc_add_txt:
      "Clicca Aggiungi nuovo record, seleziona TXT e inserisci i valori qui sotto",
    vacation_reply_count_one: "{{count}} risposta inviata",
    vacation_reply_count_other: "{{count}} risposte inviate",
    vacation_reply_last: "Ultima: {{date}}",
    dev_unknown: "Sconosciuto",
    dev_unavailable: "Non disponibile",
    dev_unsupported: "Non supportato",
    dev_none_registered: "Nessuno registrato",
    dev_unregistered: "Non registrato",
    dev_checking: "Verifica...",
    dev_none: "Nessuno",
    dev_less_than_one_hour: "< 1 ora",
    dev_loaded_ago: "caricato {{time}}",
    dev_active_count: "{{count}} attivi",
    dev_databases_count_one: "{{count}} database",
    dev_databases_count_other: "{{count}} database",
    dev_keys_count: "{{count}} chiavi",
    dev_keys_count_one: "{{count}} chiave",
    dev_seconds_ago: "{{count}}s fa",
    dev_minutes_ago: "{{count}}m fa",
    dev_hours_ago: "{{count}}h fa",
    dev_days_ago: "{{count}}g fa",
    dev_encryption_label: "Crittografia",
    dev_key_exchange_label: "Scambio chiavi",
    dev_signatures_label: "Firme",
    dev_password_kdf_label: "KDF password",
    select_color: "Seleziona colore {{name}}",
    failed_create_import_job:
      "Impossibile avviare l'importazione. Riprova. Le email esistenti sono al sicuro.",
    alias_local_part_placeholder: "mioalias",
    username_placeholder: "user@example.com",
    smtp_host_placeholder: "smtp.example.com",
    domain_placeholder: "example.com",
    ghost_aliases_title: "Alias Ghost",
    ghost_aliases_this_month: "{{ count }} questo mese",
    ghost_aliases_usage_tip: "{{current}} di {{max}} alias fantasma utilizzati",
    ghost_aliases_description:
      "Alias usa e getta creati tramite la Modalità Ghost. Il tuo indirizzo reale rimane nascosto.",
    ghost_aliases_empty:
      "Nessun alias ghost ancora. Usa la Modalità Ghost durante la composizione per crearne uno.",
    ghost_aliases_compose_cta: "Componi con la Modalità Ghost",
    ghost_alias_active: "Attivo",
    ghost_alias_expires_in: "Scade tra {{ days }} giorni",
    ghost_alias_extend: "Estendi",
    ghost_alias_expire_now: "Fai scadere",
    ghost_alias_expire_confirm_title: "Far scadere questo alias fantasma?",
    ghost_alias_expire_confirm_message_named:
      "Dopo la scadenza non potrai recuperare {{address}}. Il periodo di tolleranza dura fino al {{date}}.",
    delete_aliases_confirmation_count:
      "Eliminare {{count}} alias? Questa azione non può essere annullata.",
    delete_alias_confirmation_named:
      "Eliminare {{address}}? Questa azione non può essere annullata.",
    delete_address_confirmation_named:
      "Eliminare {{address}}? Questa azione non può essere annullata.",
    alias_directory_delete_title: "Elimina directory",
    alias_directory_delete_message:
      "Eliminare la directory {{address}}? La posta inviata a nuovi indirizzi di questo schema non arriverà più. Gli alias già creati da questa directory continuano a funzionare.",
    ghost_alias_expire_confirm_message:
      "Dopo la scadenza non potrai recuperare questo alias. Il periodo di tolleranza dura fino al {{date}}.",
    ghost_alias_max_extension_toast:
      "Questo alias ghost ha già raggiunto la durata massima di 90 giorni e non può essere ulteriormente esteso.",
    ghost_alias_expired_grace: "Scaduto (periodo di grazia)",
    ghost_alias_grace_until: "Periodo di grazia fino al {{ date }}",
    external_accounts_tab: "Account esterni",
    blocked_tab: "Bloccati",
    allowlist_tab: "Consentiti",
    auto_forward_tab_label: "Inoltro automatico",
    vacation_reply_tab_label: "Risposta automatica",
    per_two_years: "/2anni",
    browser_on_os: "{{ browser }} su {{ os }}",
    n_skipped: "{{ count }} saltati",
    sync_5_min: "5 min",
    sync_15_min: "15 min",
    sync_30_min: "30 min",
    sync_1_hour: "1 ora",
    sync_2_hours: "2 ore",
    sync_6_hours: "6 ore",
    n_minutes: "{{ count }} minuti",
    email_label: "Email:",
    time_format_12h: "12 ore (1:30 PM)",
    time_format_24h: "24 ore (13:30)",
    vacation_n_replies_sent: "{{count}} risposte inviate",
    vacation_one_reply_sent: "1 risposta inviata",
    status_active: "Attivo",
    status_verifying: "Verifica",
    status_dns_pending: "DNS in attesa",
    status_suspended: "Sospeso",
    key_source_wkd: "Web Key Directory",
    key_source_keyserver: "Keyserver pubblico",
    key_source_autocrypt: "Autocrypt",
    key_source_dane: "DANE",
    key_source_cached: "Cache",
    key_source_unknown: "Sconosciuto",
    key_source_aster: "Aster Mail",
    invoice_status_disputed: "Contestato",
    invoice_status_draft: "Bozza",
    invoice_status_failed: "Non riuscita",
    invoice_status_open: "Aperta",
    invoice_status_paid: "Pagata",
    invoice_status_pending: "In attesa",
    invoice_status_refunded: "Rimborsato",
    invoice_status_reversed: "Annullato",
    invoice_status_uncollectible: "Inesigibile",
    invoice_status_void: "Annullata",
    invoice_status_voided: "Invalidato",
    pdf: "PDF",
    import_status_completed: "Completata",
    import_status_failed: "Non riuscita",
    import_status_processing: "In elaborazione",
    import_status_pending: "In attesa",
    import_status_cancelled: "Annullata",
    import_delete_confirm_title: "Eliminare questa importazione?",
    import_delete_confirm_description:
      "Questa azione elimina tutte le email importate da questa operazione. Potrai importarle di nuovo in seguito e nessuna verrà saltata. Questa azione non può essere annullata.",
    import_source_gmail: "Gmail",
    import_source_outlook: "Outlook",
    import_source_mbox: "MBOX",
    import_source_pst: "PST",
    import_source_csv: "CSV",
    import_source_eml: "EML",
    navigation_panel: "Pannello di navigazione",
    sidebar_width: "Larghezza barra laterale",
    sidebar_width_description:
      "Regola la larghezza della barra di navigazione laterale.",
    import_folder_prep_status:
      "Preparazione cartelle... ({{ done }}/{{ total }})",
    export: "Esporta",
    export_title: "Esporta email",
    export_description:
      "Scarica la tua casella di posta come file MBOX standard o una cartella di messaggi .EML individuali.",
    export_start_button: "Avvia esportazione",
    export_step_reauth_title: "Conferma la tua password",
    export_reauth_prompt:
      "Per esportare i tuoi dati, inserisci la password del tuo account.",
    export_reauth_submit: "Autorizza",
    export_reauth_failed: "Password errata. Riprova.",
    export_step_verify_title: "Verifica che sei tu",
    export_verify_description:
      "Per preparare l'esportazione, conferma la password del tuo account.",
    export_verify_submit: "Verifica",
    export_security_section_title: "Verifica richiesta",
    export_security_password_row_title: "Password dell'account e 2FA",
    export_security_password_row_body:
      "Confermerai la password, e il codice dell'autenticatore se la 2FA è attiva, prima di ogni esportazione.",
    export_security_vault_row_title:
      "Verifica della password su questo dispositivo",
    export_security_vault_row_body:
      "Aster Mail verifica la tua password su questo dispositivo prima di decifrare la tua posta per l'esportazione.",
    export_security_vault_row_help:
      "Questa verifica avviene solo su questo dispositivo. Usa la stessa password con cui accedi, che sblocca anche le tue chiavi di crittografia qui.",
    export_security_required_badge: "Richiesto",
    export_security_password_required_tip:
      "Non puoi saltare questo passaggio. Ogni esportazione richiede la password e, se l’autenticazione a due fattori è attiva, il codice di autenticazione.",
    export_security_vault_required_tip:
      "Non puoi saltare questo controllo. L’esportazione resta bloccata finché la password non corrisponde su questo dispositivo.",
    domain_empty_address_prefix: "tu",
    plan_features_see_other_plans: "Vedi le funzionalità degli altri piani",
    export_warning_title: "Prima di continuare",
    export_warning_body:
      "Il file esportato contiene i tuoi messaggi in forma non cifrata. Qualsiasi programma che legga i file su questo computer, inclusa la sincronizzazione cloud (OneDrive, iCloud, Dropbox), può leggerlo. Salvalo in una posizione non sincronizzata.",
    export_warning_confirm: "Ho capito, continua",
    export_step_scope_title: "Cosa esportare",
    export_scope_mail_title: "Posta",
    export_scope_mail_body:
      "Tutti i tuoi messaggi e allegati in formato MBOX o .eml standard.",
    export_scope_mail_help:
      "MBOX raggruppa tutti i messaggi in un unico file; .EML salva ogni messaggio separatamente. Entrambi i formati funzionano con la maggior parte dei client di posta desktop.",
    export_scope_contacts_title: "Contatti",
    export_scope_contacts_body:
      "Rubrica esportata come vCard 4.0 (importabile in Apple, Google, Thunderbird, ecc.) più JSON completo.",
    export_scope_contacts_help:
      "vCard 4.0 è il formato di contatto universale che la maggior parte delle app importa direttamente. Il file JSON aggiuntivo conserva i campi che vCard non può memorizzare.",
    export_scope_settings_title: "Impostazioni e regole",
    export_scope_settings_body:
      "Alias, firme, modelli, regole posta, mittenti bloccati e consentiti, cartelle e altri dati dell'account.",
    export_scope_preset_all: "Account intero",
    export_scope_preset_custom: "Selezione personalizzata",
    export_scope_folders_label: "Cartelle",
    export_scope_labels_label: "Etichette",
    export_scope_date_range: "Intervallo di date",
    export_scope_date_from: "Da",
    export_scope_date_to: "A",
    export_scope_empty_warning:
      "Nessun messaggio corrisponde alla selezione corrente.",
    export_step_format_title: "Scegli un formato",
    export_format_mbox_name: "MBOX (file singolo)",
    export_format_mbox_hint:
      "Un file mailbox che si apre in Thunderbird, mutt, Apple Mail e la maggior parte dei client desktop.",
    export_format_eml_name: "File .EML individuali",
    export_format_eml_hint:
      "Un file .eml per messaggio in una cartella che scegli. Ogni file è un messaggio RFC 5322 conforme agli standard con allegati in linea.",
    export_step_destination_title: "Scegli una destinazione",
    export_destination_pick_file: "Scegli la posizione del file",
    export_destination_pick_folder: "Scegli cartella",
    export_destination_fallback_notice:
      "Il tuo browser non può salvare direttamente su disco, quindi al termine l'esportazione viene scaricata come file singolo.",
    export_destination_chosen: "Salvataggio in: {{ location }}",
    export_step_progress_title: "Esportazione",
    export_progress_messages: "{{ processed }} di {{ total }} messaggi",
    export_progress_current_folder: "Cartella corrente: {{ folder }}",
    export_progress_bytes_written: "{{ bytes }} scritti",
    export_progress_working: "Stiamo preparando la tua esportazione.",
    export_progress_eta: "Circa {{ duration }} rimanenti",
    export_cancel: "Annulla esportazione",
    export_cancelled_partial_saved:
      "Esportazione annullata. File parziale conservato in {{ location }}.",
    export_step_complete_title: "Esportazione completata",
    export_step_incomplete_title: "Esportazione non completata",
    export_incomplete_summary:
      "{{ count }} messaggi su {{ total }} esportati prima dell'interruzione dell'esportazione.",
    export_progress_messages_unknown_total:
      "{{ processed }} messaggi esportati",
    export_complete_summary_unknown_total: "{{ count }} messaggi esportati.",
    export_incomplete_summary_unknown_total:
      "{{ count }} messaggi esportati prima dell'interruzione dell'esportazione.",
    export_incomplete_partial_saved:
      "Il tuo file contiene i messaggi esportati finora.",
    export_complete_data_only: "La tua esportazione è pronta.",
    export_complete_summary: "Esportati {{ count }} di {{ total }} messaggi.",
    export_complete_errors: "{{ count }} messaggio/i non sono stati esportati.",
    export_complete_bytes: "Dimensione totale: {{ bytes }}",
    export_complete_location: "Salvato in: {{ location }}",
    export_complete_skipped_undecryptable:
      "Non è stato possibile decrittare {{ count }} messaggio/i, che non sono inclusi in questo archivio.",
    export_complete_skipped_attachments:
      "Non è stato possibile decrittare {{ count }} allegato/i, che non sono inclusi in questo archivio.",
    export_complete_changed_attachments:
      "{{ count }} allegati non corrispondono ai file inviati con i relativi messaggi, ma sono comunque inclusi in questo archivio.",
    export_complete_errors_in_mbox_hint:
      "Un registro degli errori è stato aggiunto alla fine del file mailbox.",
    export_error_write_partial:
      "L'esportazione si è interrotta prima della fine. Il tuo file contiene i messaggi esportati finora.",
    export_error_write_fatal:
      "Impossibile scrivere nella destinazione scelta, quindi l'esportazione è stata interrotta.",
    export_error_no_vault:
      "Il tuo vault di cifratura è bloccato. Per esportare, accedi di nuovo.",
    export_error_no_messages_match:
      "Nessun messaggio corrisponde alla tua selezione.",
    export_rate_limited_paused:
      "Messo in pausa brevemente per rispettare i limiti del server.",
    search_placeholder: "Cerca nelle impostazioni...",
    theme_sync_across_devices: "Sincronizza il tema tra i dispositivi",
    theme_sync_across_devices_description:
      "Disattivalo per usare un tema diverso su questo dispositivo.",
    hide_scrollbars: "Nascondi barre di scorrimento",
    hide_scrollbars_description:
      "Nasconde le barre di scorrimento su tutti i tuoi dispositivi. Puoi comunque scorrere elenchi e messaggi.",
    product_updates: "Novità del prodotto",
    product_updates_description:
      "Ricevi un messaggio quando Aster rilascia un aggiornamento importante",
    product_updates_info:
      "Gli annunci di sicurezza e sulle policy arrivano sempre, anche quando questa opzione è disattivata. Aster non registra se apri questi messaggi o se ci clicchi.",
    product_updates_turned_off:
      "Le novità del prodotto sono disattivate. Puoi riattivarle qui.",
    product_updates_save_failed:
      "La tua preferenza sulle novità del prodotto non è stata salvata. Riprova.",
    special_offers: "Offerte speciali",
    special_offers_description:
      "Mostra di tanto in tanto offerte scontate sui piani nell'app. Quando questa opzione è disattivata, non vedi offerte e non rientri nei risultati delle offerte.",
    special_offers_save_failed:
      "La tua preferenza sulle offerte speciali non è stata salvata. Riprova.",
    criterion_passkey: "Passkey registrata",
    criterion_recovery_codes: "Codici di recupero salvati",
    criterion_read_receipts_off: "Conferme di lettura disattivate",
    send_read_receipts_label: "Invia conferme di lettura",
    send_read_receipts_description:
      "Fai sapere ai mittenti quando apri i loro messaggi.",
    alias_captcha_required: "Per creare un alias, completa il captcha.",
    attach_public_key_title: "Allega la chiave pubblica a ogni email",
    attach_public_key_description: "Aggiunge la tua chiave pubblica PGP come file .asc quando hai una chiave per l’indirizzo del mittente. Le email programmate non la includono.",
    obscure_subject_title: "Nascondi l’oggetto nella posta cifrata",
    obscure_subject_description:
      "Sostituisce l’oggetto visibile con tre puntini quando un messaggio è cifrato e porta l’oggetto reale nella parte cifrata",
    info_obscure_subject_title: "Nascondi l’oggetto nella posta cifrata",
    info_obscure_subject_description:
      "Gli oggetti viaggiano normalmente in chiaro, quindi chiunque gestisca il messaggio può leggerli. Con questa opzione attiva, un messaggio cifrato parte con tre puntini al posto dell’oggetto e l’oggetto reale è protetto nella parte cifrata. I destinatari la cui app di posta supporta le intestazioni protette vedono l’oggetto reale. Tutti gli altri vedono tre puntini nell’elenco e trovano l’oggetto in cima al messaggio: attivala solo se accetti questo compromesso.",
    browse_folder: "Seleziona cartella",
    money_back_guarantee: "Garanzia di rimborso di 30 giorni",
    plan_every_plan_includes:
      "Ogni piano include crittografia end-to-end, archiviazione zero-access e app open source.",
    cancel_anytime: "Disdici quando vuoi",
    billed_annually: "con fatturazione annuale",
    save_annually_hint: "Risparmia il 20% con il piano annuale",
    billing_checkout_cancelled:
      "Pagamento annullato. Non è stato addebitato nulla. Puoi riprovare quando vuoi dalle Impostazioni.",
    upgrade_resume_title: "Completa il tuo upgrade",
    upgrade_resume_description:
      "Hai lasciato il pagamento prima di pagare. Riprendi da dove eri rimasto.",
    referral_your_discount: "Il tuo sconto",
    referral_discount_active: "Attivo",
    referral_discount_redeemed: "Utilizzato",
    referral_discount_expired: "Scaduto",
    referral_discount_auto_apply:
      "Si applica automaticamente al pagamento. Non devi inserirlo.",
    referral_discount_expires: "Scade il {{ date }}",
    invite_storage_line: "Ricevete entrambi {{ amount }} di spazio in più",
    invite_storage_note:
      "Crea il tuo account gratuito con questo link. Lo spazio arriva su entrambi gli account quando inizi a usare il tuo.",
    invite_discount_note:
      "In più, {{ percent }}% di sconto se un giorno passi a un piano a pagamento.",
    invite_cta_create_account_storage: "Crea il mio account gratuito",
    invite_friends: "Invita amici",
    invite_sidebar_earned: "{{ amount }} ottenuti",
    referral_storage_headline:
      "Ottieni {{ amount }} di spazio per ogni amico che si iscrive",
    referral_storage_subhead:
      "Anche il tuo amico riceve {{ amount }}. Lo spazio arriva quando inizia a usare il suo account, fino a {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} ottenuti",
    referral_active_referrals: "Attivi",
    referral_share_button: "Condividi invito",
    referral_show_qr: "Mostra codice QR",
    referral_hide_qr: "Nascondi codice QR",
    referral_qr_hint:
      "Inquadra questo codice con la fotocamera di un telefono per aprire l'invito.",
    referral_qr_alt: "Codice QR del tuo link di invito ad Aster Mail",
    referral_share_title: "Passa a Aster Mail con me",
    referral_share_message:
      "Uso Aster Mail per avere email cifrate end-to-end. Iscriviti con il mio link e riceviamo entrambi {{ amount }} di spazio in più.",
    referral_shared: "Invito condiviso",
    referral_message_copied: "Messaggio di invito copiato",
    referral_bonus_gauge_label: "Spazio ottenuto",
    referral_bonus_max: "Massimo: {{ value }}",
    referral_status_active: "Attivo",
    referral_email_all_contacts_hint:
      "Invia un messaggio a ogni contatto della tua rubrica.",
    referral_claim_title: "Ti hanno invitato?",
    referral_claim_description:
      "Inserisci il codice del tuo invito e riceverete entrambi {{ amount }} di spazio in più. Hai tempo fino al {{ date }} per aggiungerlo.",
    referral_claim_placeholder: "Codice invito",
    referral_claim_button: "Aggiungi codice",
    referral_claim_success:
      "Invito aggiunto. Lo spazio arriva quando usi Aster Mail da qualche giorno.",
    referral_claim_invalid: "Questo codice invito non è valido.",
    referral_commission_headline:
      "Guadagna il {{ percent }}% di ogni pagamento dei tuoi amici",
    referral_commission_subhead:
      "Condividi il tuo link. Quando un amico si abbona, guadagni una parte di ogni pagamento che effettua, finché resta abbonato.",
    referral_step_earn_commission:
      "Quando si abbonano, guadagni il {{ percent }}% di ogni loro pagamento.",
    referral_share_message_plain:
      "Uso Aster Mail per email cifrate end-to-end. Unisciti con il mio link.",
    referral_email_body_plain:
      "Ciao,\n\nuso Aster Mail da un po' e mi trovo molto bene. La tua posta è archiviata cifrata con chiavi che possiedi solo tu, quindi chi gestisce il servizio non può leggere la tua casella.\n\nSe vuoi provarlo, questo è il mio link di invito:\n\n{{ referral_link }}\n\nA presto",
    referral_claim_window_closed:
      "Il periodo per aggiungere un codice invito a questo account è terminato.",
    referral_claim_already: "Questo account ha già un invito associato.",
    referral_claim_self: "Non puoi usare il tuo codice invito.",
    domain_purchase_not_released:
      "L’acquisto di domini non è ancora disponibile. Arriverà in un prossimo aggiornamento.",
    domain_step_ownership_title: "Dimostra che il dominio è tuo",
    domain_step_mx_title: "Ricevi la posta sul tuo dominio",
    domain_step_spf_title: "Autorizza Aster a inviare posta per te",
    domain_step_dkim_title: "Firma la posta in uscita",
    domain_step_dmarc_title: "Impedisci che altri si spaccino per te",
    domain_step_tlsrpt_title: "Ricevi report sugli errori di cifratura",
    domain_health_ok_title: "{{domain}} funziona",
    domain_connect_field_type: "Tipo",
    domain_connect_host_blank: "Lascia vuoto o inserisci @",
    domain_connect_at_hint:
      "@ indica {{domain}} stesso. Se il tuo provider DNS non accetta @, lascia vuoto questo campo.",
    domain_connect_status_found: "Trovato",
    domain_connect_record_found: "Record trovato",
    domain_connect_moving_next: "Passaggio al punto successivo",
    domain_connect_not_found_title: "Non ancora trovato",
    domain_connect_not_found_body:
      "Le modifiche DNS possono richiedere qualche minuto. Controlla di nuovo tra poco.",
    domain_connect_progress: "{{verified}} of {{total}} records verified.",
    domain_connect_using_domain: "Aster userà {{domain}}",
    domain_connect_howto_signin:
      "Accedi al servizio in cui gestisci il DNS del tuo dominio. Di solito è la società da cui hai acquistato il dominio.",
    domain_connect_howto_open:
      "Apri le impostazioni DNS e aggiungi un nuovo record.",
    domain_connect_howto_fill:
      "Scegli {{type}} come tipo di record, poi copia il nome host e il valore qui sopra nei campi corrispondenti.",
    domain_connect_howto_fill_mx:
      "Scegli MX come tipo di record, poi copia il nome host, la priorità e il server di posta qui sopra nei campi corrispondenti.",
    domain_connect_howto_save: "Salva il record, poi fai clic su Verifica ora.",
    domain_connect_ownership_description:
      "Aggiungi questo record TXT per permettere ad Aster di confermare che il dominio è tuo. Gli altri record vengono controllati dopo che questo è stato trovato.",
    domain_connect_status_missing: "Non ancora trovato",
    domain_connect_status_checking: "Verifica in corso",
    domain_connect_status_waiting: "Non ancora verificato",
    domain_connect_how_to: "Come aggiungerlo",
    domain_connect_intro:
      "Usa un dominio che possiedi per i tuoi indirizzi email. Poi aggiungi alcuni record DNS e Aster li verifica per te.",
    domain_connect_no_domain: "Non hai un dominio?",
    domain_connect_buy_link: "Acquistane uno da Aster",
    domain_connect_title: "Collega {{domain}}",
    domain_connect_done_title: "{{domain}} è collegato",
    domain_connect_done_body:
      "Il tuo dominio è pronto. Ora puoi creare indirizzi che lo usano.",
    domain_connect_saved_note: "Tutti i record obbligatori sono configurati.",
    domain_connect_finish_later: "Completa più tardi",
    domain_connect_check_now: "Verifica ora",
    domain_health_ok_body:
      "Puoi inviare e ricevere posta su questo dominio e i tuoi messaggi sono firmati, così arrivano in posta in arrivo.",
    domain_health_warning_title: "La posta funziona, ma può finire nello spam",
    domain_health_warning_body:
      "Ricevi posta su questo dominio. Completa i punti qui sotto perché anche i messaggi che invii siano ritenuti affidabili.",
    domain_health_critical_title: "Non stai ricevendo posta",
    domain_health_critical_body:
      "La posta inviata a questo dominio non arriva ad Aster. Correggi il punto qui sotto e la consegna riprende in pochi minuti.",
    domain_health_unknown_title: "Impossibile leggere il tuo DNS",
    domain_health_unknown_body:
      "Di solito significa che i record sono stati modificati di recente e non si sono ancora propagati. Aster continua a controllare.",
    domain_health_recheck: "Controlla ora",
    domain_health_checking: "Controllo in corso",
    domain_health_last_checked: "Ultimo controllo alle {{when}}",
    domain_health_auto_checking: "Ricontrollo automatico ogni pochi secondi",
    domain_check_mx_label: "Ricezione della posta",
    domain_check_spf_label: "Autorizzazione all’invio",
    domain_check_dkim_label: "Firma dei messaggi",
    domain_check_dmarc_label: "Protezione dallo spoofing",
    domain_check_mx_pass:
      "La posta inviata a questo dominio arriva nella tua posta in arrivo di Aster.",
    domain_check_spf_pass:
      "Gli altri provider accettano la posta che Aster invia per te.",
    domain_check_dkim_pass:
      "La tua posta in uscita è firmata, quindi non viene considerata falsificata.",
    domain_check_dmarc_pass:
      "Nessun altro può inviare posta fingendosi il tuo dominio.",
    domain_check_unknown:
      "Non è ancora possibile leggere questo record. Controllo in corso.",
    domain_check_generic_failure:
      "Questo record non è ancora configurato correttamente. Aggiungi il record qui sotto per risolvere.",
    domain_reason_mx_missing:
      "Nessuno può ancora scriverti. Il tuo dominio non ha un percorso per la posta, quindi i messaggi tornano al mittente.",
    domain_reason_mx_points_elsewhere:
      "La posta va al tuo vecchio provider, non ad Aster. Rimuovi i vecchi record MX perché i messaggi arrivino in questa casella.",
    domain_reason_mx_shared:
      "Parte della tua posta può arrivare a {{detail}} invece che ad Aster, perché quel record MX ha la stessa priorità o una più alta. Rimuovilo perché tutta la posta arrivi in questa casella.",
    domain_reason_spf_missing:
      "La posta che invii può essere rifiutata o segnata come spam, perché nulla dice agli altri provider che Aster può inviare per te.",
    domain_reason_spf_missing_include:
      "Il tuo dominio ha già un record SPF, ma non elenca Aster. Aggiungi Aster o la posta che invii potrebbe essere rifiutata.",
    domain_reason_spf_duplicate_records:
      "Hai più di un record SPF. I provider li ignorano tutti, quindi uniscili in un unico record.",
    domain_reason_dkim_missing_or_stale:
      "La tua posta in uscita non è firmata e sembra falsificata. Aggiungi il record di firma perché venga ritenuta affidabile.",
    domain_hint_dkim_truncated:
      "Il tuo record DKIM è troncato, cosa che succede quando un provider DNS limita i valori a 255 caratteri. Incolla il valore completo oppure usa una chiave più corta.",
    domain_hint_dkim_quoted:
      "Il tuo record DKIM contiene virgolette. Rimuovile e incolla il valore su una sola riga.",
    domain_hint_dkim_other_key:
      "Il tuo record DKIM contiene una chiave diversa. Sostituisci il suo valore con quello mostrato qui.",
    domain_reason_dmarc_missing:
      "Chiunque può inviare posta fingendosi il tuo dominio. Aggiungi questo record quando i due sopra funzionano.",
    domain_fix_show_record: "Mostra il record da aggiungere",
    domain_fix_hide_record: "Nascondi il record",
    domain_provider_detected: "Il tuo DNS è gestito da {{provider}}",
    domain_provider_open: "Apri {{provider}}",
    crypto_rate_notice:
      "Quando scegli una moneta, blocchiamo un tasso di cambio e ti mostriamo l’importo esatto da inviare. Il tasso resta valido 60 minuti su tutte le reti. Non ti viene addebitato nulla finché non invii tu il pagamento.",
    crypto_exchange_warning:
      "Paga da un wallet che controlli. Se invii fondi da un exchange o da un servizio di scambio, il pagamento arriva da un indirizzo che non è tuo e il processore non può associarlo al tuo ordine. Completa il pagamento entro il tempo indicato nella pagina di pagamento.",
    crypto_energy_toggle: "Consumo energetico di queste reti",
    crypto_energy_btc:
      "Bitcoin: da 700 a 1.400 kWh stimati per transazione. Fonte: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: da 0,01 a 0,05 kWh stimati per transazione, e le reti che regolano su di essa, come Base, consumano ancora meno. Fonte: Ethereum Foundation, che cita CCRI, 2026.",
    crypto_energy_l2:
      "Le reti che raggruppano le transazioni e le regolano insieme su Ethereum, come Base, consumano molto meno di una transazione sulla rete principale di Ethereum. Non abbiamo una fonte primaria che sosterremmo per un numero unico, quindi non ne pubblichiamo alcuno.",
    crypto_energy_xmr:
      "Monero: proof-of-work, estratta con processori di uso generale. Non abbiamo trovato un dato attuale che sosterremmo, quindi non ne pubblichiamo alcuno.",
    crypto_energy_caveat:
      "Sono stime di terze parti, non misurazioni nostre, e i valori per transazione sono discussi. Non facciamo alcuna dichiarazione ambientale su nessun metodo di pagamento.",
    crypto_native_rate_label: "Tasso di cambio",
    crypto_native_last_checked_label: "Ultimo controllo",
    crypto_native_rate_value: "Tasso applicato: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Scegli una moneta per bloccare il tuo tasso di cambio. Poi invii tu stesso il pagamento dal tuo portafoglio.",
    feature_1000_emails: "1.000 e-mail",
    fam_kids_tab: "Bambini",
    fam_kids_title: "Indirizzi riservati per i bambini",
    fam_kids_subtitle:
      "Riserva ora un indirizzo per tuo figlio e lascia che completi la configurazione più avanti con una sua password.",
    fam_kids_seats_used: "{{used}} di {{max}} posti famiglia in uso",
    fam_kids_reserve_btn: "Riserva un indirizzo",
    fam_kids_seats_full:
      "Il tuo gruppo famiglia è al completo. Libera un posto per riservare un altro indirizzo.",
    fam_kids_empty: "Nessun indirizzo riservato per ora.",
    fam_kids_username_label: "Indirizzo",
    fam_kids_username_ph: "il suo nome utente",
    fam_kids_info_title: "Indirizzi riservati per bambini",
    fam_kids_info_desc:
      "L’indirizzo resta riservato a tuo figlio e bloccato per tutti gli altri. In seguito, tuo figlio o tu completerete la configurazione con una password privata. In questo modo viene creato un vero account ad accesso zero che entra automaticamente nella tua famiglia.",
    fam_kids_nickname_label: "Soprannome (facoltativo)",
    fam_kids_nickname_ph: "ad esempio, Giovannino",
    fam_kids_storage_label: "Spazio per questo indirizzo",
    fam_kids_checking: "Verifica della disponibilità...",
    fam_kids_available: "Disponibile",
    fam_kids_taken: "Già in uso",
    fam_kids_reserved_taken: "Già riservato",
    fam_kids_invalid: "Non è un nome utente valido",
    fam_kids_consent_label:
      "Confermo di essere genitore o tutore legale di questo minore e acconsento alla creazione di un account per lui.",
    fam_kids_consent_required:
      "Conferma il consenso dei genitori per continuare.",
    fam_kids_link_hint:
      "Chiunque abbia il link può configurare questo indirizzo. Condividilo solo con tuo figlio e rigeneralo se finisce in mani sbagliate.",
    fam_kids_create: "Riserva",
    fam_kids_creating: "Riservo...",
    fam_kids_cancel: "Annulla",
    fam_kids_created: "Indirizzo riservato · link copiato",
    fam_kids_address_reserved: "Indirizzo riservato",
    fam_kids_create_failed:
      "Non è stato possibile riservare questo indirizzo. Riprova.",
    fam_kids_copy_link: "Copia il link di configurazione",
    fam_kids_link_copied: "Link di configurazione copiato",
    fam_kids_regenerate: "Rigenera il link",
    fam_kids_regenerated: "Nuovo link generato",
    fam_kids_setup_now: "Configura ora",
    fam_kids_release: "Rilascia",
    fam_kids_released: "Prenotazione rilasciata",
    fam_kids_release_confirm:
      "Rilasciare questo indirizzo riservato? Tornerà disponibile per tutti.",
    fam_kids_status_reserved: "Riservato",
    fam_kids_status_claimed: "Attivo",
    fam_kids_claimed_active: "Account configurato e aggiunto alla tua famiglia",
    fam_kids_load_failed:
      "Non è stato possibile caricare le prenotazioni. Riprova.",
    fam_kids_claim_setup_for: "Configurazione di {{address}}",
    fam_kids_claim_intro:
      "Scegli una password per completare la configurazione di questo indirizzo di famiglia.",
    fam_kids_claim_invalid_title: "Questo link non è più valido",
    fam_kids_claim_invalid_body:
      "Questo link è scaduto, è già stato usato o è stato revocato. Chiedi un nuovo link a chi gestisce la famiglia.",
    fam_kids_claim_signed_in_title: "Hai eseguito l’accesso a un altro account",
    fam_kids_claim_signed_in_body:
      "Questo link configura un nuovo account per bambini. Aprilo in una finestra privata o in incognito, oppure copialo per usarlo sul dispositivo di tuo figlio.",
    fam_kids_release_modal_title: "Rilasciare questo indirizzo?",
    fam_kids_release_modal_body:
      "{{address}} tornerà disponibile per la registrazione da parte di chiunque. L’operazione non è reversibile.",
    fam_kids_release_btn: "Rilascia",
    fam_org_event_address_reserved: "Indirizzo riservato",
    fam_org_event_reservation_released: "Prenotazione rilasciata",
    fam_org_event_shared_mailbox_created: "Casella condivisa creata",
    fam_org_event_shared_mailbox_deleted: "Casella condivisa eliminata",
    fam_org_event_shared_mailbox_grant_added:
      "Accesso alla casella condivisa concesso",
    fam_org_event_shared_mailbox_grant_revoked:
      "Accesso alla casella condivisa rimosso",
    fam_org_event_shared_mailbox_rotated:
      "Chiavi della casella condivisa ruotate",
    fam_org_event_consent_request_created: "Consenso richiesto",
    fam_org_event_consent_declined: "Consenso rifiutato",
    fam_org_event_consent_all_accepted: "Consenso completato",
    fam_org_activity_address_reserved:
      "{{actor}} ha riservato un indirizzo per un bambino",
    fam_org_activity_reservation_released:
      "{{actor}} ha rilasciato un indirizzo riservato",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} ha creato una casella condivisa",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} ha eliminato una casella condivisa",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} ha concesso l’accesso a una casella condivisa",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} ha rimosso l’accesso a una casella condivisa",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} ha ruotato le chiavi di una casella condivisa",
    fam_org_activity_group_member_added:
      "{{actor}} ha aggiunto {{target}} a un gruppo",
    fam_org_activity_group_member_added_generic:
      "{{actor}} ha aggiunto una persona a un gruppo",
    fam_org_activity_group_member_removed:
      "{{actor}} ha rimosso {{target}} da un gruppo",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} ha rimosso una persona da un gruppo",
    fam_org_activity_consent_request_created:
      "{{actor}} ha richiesto il consenso",
    fam_org_activity_consent_declined:
      "{{actor}} ha rifiutato una richiesta di consenso",
    fam_org_activity_consent_all_accepted:
      "Tutti hanno accettato la richiesta di consenso",
    color_theme_pink: "Rosa",
    color_theme_emerald: "Smeraldo",
    color_theme_black: "Nero",
    sign_out_everywhere_success_one: "Disconnesso da {{count}} altra sessione",
    sign_out_everywhere_success_other:
      "Disconnesso da {{count}} altre sessioni",
    deleted_emails_count_one: "{{count}} email eliminata",
    deleted_emails_count_other: "{{count}} email eliminate",
    external_account_count_one: "{{count}} account esterno",
    external_account_count_other: "{{count}} account esterni",
    email_count_one: "{{count}} email",
    email_count_other: "{{count}} email",
    allowed_senders_count_one: "{{count}} mittente consentito",
    allowed_senders_count_other: "{{count}} mittenti consentiti",
    blocked_senders_count_one: "{{count}} mittente bloccato",
    blocked_senders_count_other: "{{count}} mittenti bloccati",
    plan_domains_count_one: "{{count}} dominio",
    plan_domains_count_other: "{{count}} domini",
    forwarding_rules_count_one: "{{count}} regola di inoltro",
    forwarding_rules_count_other: "{{count}} regole di inoltro",
    export_complete_errors_one: "{{count}} messaggio non è stato esportato.",
    export_complete_errors_other:
      "{{count}} messaggi non sono stati esportati.",
    export_complete_skipped_undecryptable_one:
      "{{count}} messaggio non è stato decifrato ed è stato escluso da questo archivio.",
    export_complete_skipped_undecryptable_other:
      "{{count}} messaggi non sono stati decifrati e sono stati esclusi da questo archivio.",
    export_complete_skipped_attachments_one:
      "{{count}} allegato non è stato decifrato ed è stato escluso da questo archivio.",
    export_complete_changed_attachments_one:
      "{{count}} allegato non corrisponde ai file inviati con il relativo messaggio, ma è comunque incluso in questo archivio.",
    export_complete_skipped_attachments_other:
      "{{count}} allegati non sono stati decifrati e sono stati esclusi da questo archivio.",
    export_complete_changed_attachments_other:
      "{{count}} allegati non corrispondono ai file inviati con i relativi messaggi, ma sono comunque inclusi in questo archivio.",
    fam_consent_body_one:
      "Questa modifica riguarda l'intero piano famiglia. Aster invia una richiesta di consenso a {{count}} membro. La modifica ha effetto solo dopo che tutti i membri hanno accettato.",
    fam_consent_body_other:
      "Questa modifica riguarda l'intero piano famiglia. Aster invia una richiesta di consenso a {{count}} membri. La modifica ha effetto solo dopo che tutti i membri hanno accettato.",
    purge_confirm_message_one:
      "{{count}} email importata da {{email}} verrà eliminata definitivamente. Questa azione non può essere annullata.",
    purge_confirm_message_other:
      "Tutte le {{count}} email importate da {{email}} verranno eliminate definitivamente. Questa azione non può essere annullata.",
    alias_export_summary_one: "{{count}} voce in {{files}}.",
    alias_export_summary_other: "{{count}} voci in {{files}}.",
    app_lock_attempts_remaining_one: "{{count}} tentativo rimasto",
    app_lock_attempts_remaining_other: "{{count}} tentativi rimasti",
    vacation_reply_count: "{{count}} risposte inviate",
    vacation_n_replies_sent_one: "{{count}} risposta inviata",
    vacation_n_replies_sent_other: "{{count}} risposte inviate",
    dev_databases_count: "{{count}} database",
    fam_org_activity_events_one: "{{count}} evento",
    fam_org_activity_events_other: "{{count}} eventi",
    family_activity_events_one: "{{count}} evento",
    family_activity_events_other: "{{count}} eventi",
    fam_org_2fa_banner_one:
      "{{count}} membro non ha attivato l'autenticazione a due fattori",
    fam_org_2fa_banner_other:
      "{{count}} membri non hanno attivato l'autenticazione a due fattori",
    family_security_warning_2fa_one:
      "{{count}} membro non ha attivato l'autenticazione a due fattori",
    family_security_warning_2fa_other:
      "{{count}} membri non hanno attivato l'autenticazione a due fattori",
    fam_org_sec_session_count_one: "{{count}} sessione attiva",
    fam_org_sec_session_count_other: "{{count}} sessioni attive",
    fam_org_stat_seats_available_one: "{{count}} posto disponibile",
    fam_org_stat_seats_available_other: "{{count}} posti disponibili",
    fam_org_members_count_one:
      "{{used}} di {{max}} posti usati · {{count}} posto disponibile",
    fam_org_members_count_other:
      "{{used}} di {{max}} posti usati · {{count}} posti disponibili",
    account_enabled_tooltip: "Questo account è in sincronizzazione.",
    account_pause_tooltip: "Sospendi la sincronizzazione",
    account_paused_tooltip: "La sincronizzazione di questo account è sospesa.",
    category_info_newsletters:
      "Aggiornamenti e mailing list a cui sei iscritto.",
    category_info_transactions:
      "Ordini, pagamenti e ricevute da negozi e servizi.",
    category_transactions: "Acquisti",
    gmail_app_password_notice:
      "Questo provider richiede una password per l’app. La password normale del tuo account non funziona.",
    gmail_sync_intro:
      "Aster importa tutta la tua posta, compresi i messaggi archiviati, quelli inviati e le etichette. Per collegarti, crea una password per le app e incollala in Aster.",
    gmail_sync_note_unavailable:
      "Se non vedi le password per le app, attiva la verifica in due passaggi e controlla di nuovo. Non sono disponibili per gli account che usano solo token di sicurezza, per gli account del Programma di protezione avanzata e per alcuni account di lavoro o della scuola.",
    gmail_sync_setup_button: "Mostra i passaggi",
    gmail_sync_step_2: "Crea una password per le app e copiala.",
    gmail_sync_step_3:
      "Nelle impostazioni della posta, seleziona «Mostra in IMAP» per «Tutti i messaggi», «Posta inviata» e le tue etichette, e imposta i limiti di dimensione delle cartelle su «Non limitare».",
    gmail_wizard_app_password_error_body:
      "La password normale del tuo account non funziona qui. Attiva la verifica in due passaggi, crea una password per le app e incollala qui sopra.",
    gmail_wizard_app_password_error_title:
      "Questa password non è stata accettata",
    gmail_wizard_connect: "Collega la casella",
    gmail_wizard_step_1_body:
      "Per creare password per le app, il tuo account deve avere la verifica in due passaggi attiva. Se è già attiva, vai al passaggio successivo.",
    gmail_wizard_step_1_title: "Attiva la verifica in due passaggi",
    gmail_wizard_step_2_body:
      "Nella pagina «Password per le app», inserisci un nome come Aster e fai clic su «Crea». Copia la password di 16 caratteri che compare, perché viene mostrata una sola volta.",
    gmail_wizard_step_4_body:
      "Usa l’indirizzo dell’account per cui hai creato la password per le app.",
    gmail_wizard_step_3_labels_action: "Apri le impostazioni delle etichette",
    gmail_wizard_step_3_imap_action: "Apri le impostazioni IMAP",
    gmail_wizard_step_5_title: "Incolla la password per le app",
    gmail_wizard_step_5_body:
      "Incolla qui sotto la password per le app, con o senza spazi. Aster la conserva cifrata e la usa solo per sincronizzare questa casella.",
    gmail_wizard_import_note:
      "Aster importa tutta la tua posta, compresi i messaggi archiviati, quelli inviati e le etichette. Le caselle di grandi dimensioni possono richiedere alcuni giorni e nel frattempo puoi continuare a usare Aster.",
    gmail_wizard_title: "Collega la tua casella",
    last_sync_tooltip:
      "Quando questo account si è sincronizzato l’ultima volta",
    protocol_desc_imap:
      "Importa i nuovi messaggi e le cartelle. Le modifiche non vengono replicate.",
    protocol_desc_pop3:
      "Importa i nuovi messaggi solo dalla tua posta in arrivo.",
    protocol_tooltip_imap:
      "Aster importa i nuovi messaggi e le cartelle da questo account. Le modifiche, come le eliminazioni, non vengono replicate in nessuna direzione.",
    protocol_tooltip_jmap:
      "JMAP è un protocollo di sincronizzazione moderno che pochi provider supportano.",
    protocol_tooltip_pop3:
      "Aster importa i nuovi messaggi solo dalla posta in arrivo di questo account. Le modifiche, come le eliminazioni, non vengono replicate in nessuna direzione.",
    show_side_panel_description:
      "Tieni i contatti e altri strumenti in un pannello accanto ai tuoi messaggi.",
    sidebar_layout: "Layout della barra laterale",
    sidebar_layout_description:
      "Scegli l’ordine delle sezioni della barra laterale e quali mostrare.",
    reset_sidebar_layout: "Ripristina layout",
    sidebar_mail_section_description:
      "La posta in arrivo è sempre visibile nella barra laterale.",
    sidebar_mail_items: "Elementi della posta",
    sidebar_mail_items_description:
      "Scegli quali caselle compaiono nella sezione Posta.",
    sidebar_show_all_folders: "Mostra tutte le cartelle",
    sidebar_show_all_folders_description:
      "Mostra tutte le cartelle nella barra laterale, non solo le prime cinque.",
    sidebar_spam_unread_count: "Mostra il conteggio dei non letti in Spam",
    sidebar_spam_unread_count_description: "Mostra quanti messaggi in Spam non sono stati letti, così la posta legittima finita lì non passa inosservata.",
    sidebar_label_unread_count:
      "Mostra il conteggio dei non letti sulle etichette",
    sidebar_label_unread_count_description:
      "Mostra quante conversazioni di ogni etichetta non sono state lette.",
    sidebar_move_section_up: "Sposta {{name}} in alto",
    sidebar_move_section_down: "Sposta {{name}} in basso",
    screener_tab: "Filtro mittenti",
    screener_title: "Filtro mittenti",
    screener_description:
      "Trattieni le email di chi non ti ha mai scritto finché non decidi.",
    screener_hold: "Trattieni le email dei nuovi mittenti",
    screener_hold_description:
      "Chi è già nella tua casella continua a raggiungerti.",
    screener_scope: "Filtra le email inviate a",
    screener_scope_description:
      "Gli alias con mittenti fissati vengono saltati, perché decidono già chi li raggiunge.",
    screener_scope_all: "Tutti gli indirizzi",
    screener_scope_some: "Solo alcuni indirizzi",
    screener_scope_pinned:
      "I mittenti fissati decidono già chi raggiunge questo alias",
    screener_scope_none: "Scegli almeno un indirizzo, oppure filtrali tutti.",
    screener_undecided: "Se non decidi",
    screener_undecided_description:
      "Cosa succede alle email dei mittenti a cui non rispondi mai.",
    screener_undecided_keep: "Continua ad attendere",
    screener_undecided_30: "Elimina dopo 30 giorni",
    screener_undecided_90: "Elimina dopo 90 giorni",
    screener_notify: "Avvisami dei nuovi mittenti",
    screener_notify_description:
      "Ricevi una notifica quando qualcuno di nuovo è in attesa.",
    screener_bypass_title: "Fai passare senza chiedere",
    screener_bypass_description:
      "Le email di queste persone saltano il filtro.",
    screener_bypass_contacts: "Persone nei tuoi contatti",
    screener_bypass_contacts_description:
      "Controllato sul tuo dispositivo. I tuoi contatti non lo lasciano mai.",
    screener_bypass_sent_to: "Persone a cui hai scritto",
    screener_bypass_replies: "Risposte alle email che hai inviato",
    screener_bypass_allowlist: "Mittenti nella tua lista consentiti",
    screener_decisions_title: "Le tue decisioni",
    screener_decisions_description:
      "Cambia idea su chiunque tu abbia accettato o bloccato.",
    screener_decisions_search: "Cerca mittenti...",
    screener_decisions_empty: "Non hai ancora deciso su nessuno.",
    screener_decisions_no_match: "Nessun mittente corrisponde alla ricerca.",
    screener_decision_let_in: "Accettato",
    screener_decision_block: "Bloccato completamente",
    screener_decision_spam: "Inviato in Spam",
    screener_decision_label: "Decisione per {{email}}",
    screener_decisions_more: "Mostra altri",
    screener_decisions_failed: "Impossibile caricare le tue decisioni.",
    screener_decision_changed: "Decisione aggiornata",
    screener_footer:
      "I mittenti accettati passano comunque dal filtro antispam. Quelli bloccati compaiono anche in Bloccati.",
    screener_settings_failed:
      "Impossibile caricare le impostazioni del filtro.",
  },
  mail: {
    move_to_to_field: "Sposta in A",
    move_to_cc_field: "Sposta in Cc",
    move_to_bcc_field: "Sposta in Ccn",
    recipient_options: "Opzioni per {email}",
    edit_recipient_address: "Modifica indirizzo destinatario",
    remove_recipient: "Rimuovi {email}",
    resize_reading_pane: "Ridimensiona il riquadro di lettura",
    image_size_prompt_title:
      "Ridurre le dimensioni delle immagini in questo messaggio?",
    image_size_prompt_description:
      "Le immagini più piccole si inviano più velocemente e rispettano i limiti di dimensione degli altri provider email. Le dimensioni originali mantengono ogni dettaglio.",
    image_size_reduce: "Riduci dimensioni immagini",
    image_size_original: "Mantieni dimensioni originali",
    link_menu_open: "Apri link",
    link_menu_copy: "Copia link",
    image_viewer_title: "Immagine",
    image_menu_view: "Visualizza immagine",
    image_menu_copy_link: "Copia indirizzo link",
    image_menu_copy: "Copia immagine",
    image_menu_save: "Salva immagine",
    image_copied: "Immagine copiata negli appunti",
    image_copy_failed: "Impossibile copiare l'immagine. Riprova.",
    image_save_failed: "Impossibile salvare l'immagine. Riprova.",
    alias_view_sent: "Mostra i messaggi inviati",
    alias_direction_label: "Direzione della posta",
    alias_direction_all: "Tutti",
    alias_direction_received: "Ricevuti",
    alias_direction_sent: "Inviati",
    alias_sent_indexing:
      "I messaggi inviati più vecchi sono ancora in fase di indicizzazione.",
    bulk_archive_title: "Vuoi archiviare {{count}} email?",
    bulk_archive_title_one: "Vuoi archiviare 1 email?",
    bulk_archive_title_other: "Vuoi archiviare {{count}} email?",
    bulk_delete_title: "Vuoi eliminare definitivamente {{count}} email?",
    bulk_delete_title_one: "Vuoi eliminare definitivamente 1 email?",
    bulk_delete_title_other: "Vuoi eliminare definitivamente {{count}} email?",
    bulk_spam_title: "Vuoi segnalare {{count}} email come spam?",
    bulk_spam_title_one: "Vuoi segnalare 1 email come spam?",
    bulk_spam_title_other: "Vuoi segnalare {{count}} email come spam?",
    bulk_trash_title: "Vuoi spostare {{count}} email nel cestino?",
    bulk_trash_title_one: "Vuoi spostare 1 email nel cestino?",
    bulk_trash_title_other: "Vuoi spostare {{count}} email nel cestino?",
    sender_rule_name: "{{sender}} in {{category}}",
    sender_identity_rotated:
      "L'identità di crittografia di questo mittente è cambiata dall'ultimo scambio di messaggi. Se non te lo aspettavi, confermalo con questa persona in un altro modo.",
    sender_identity_downgraded:
      "I messaggi di questo mittente non sono più protetti dalla crittografia post-quantistica. Se non te lo aspettavi, confermalo con questa persona in un altro modo.",
    accept_handshake_change: "Accetta modifica",
    accept_handshake_change_failed:
      "Impossibile salvare la modifica. Per riprovare, scegli Accetta modifica.",
    recipient_handshake_lowered:
      "{{email}} ora usa una versione di crittografia precedente, cosa che succede quando aggiunge un'app come Aster Bridge. I tuoi messaggi restano crittografati end-to-end e mantengono la protezione post-quantistica. Se non te lo aspettavi, verificalo con questa persona in un altro modo.",
    recipient_handshake_unsigned:
      "Aster non è riuscito a verificare la firma dell'account sulle chiavi di {{email}}. Prima di inviare qualcosa di riservato, conferma la sua identità in un altro modo.",
    recipient_handshake_older_opening:
      "Un messaggio di {{email}} ha usato una versione di crittografia precedente, cosa che succede quando invia da un'app come Aster Bridge. I messaggi tra voi restano crittografati end-to-end e mantengono la protezione post-quantistica. Se non te lo aspettavi, verificalo con questa persona in un altro modo.",
    recipient_lane_key_missing:
      "Aster non trova la chiave di recupero attuale di {{email}}, quindi i tuoi messaggi a questa persona non includono una copia di recupero. Restano crittografati end-to-end. Se non te lo aspettavi, verifica con questa persona in un altro modo.",
    recipient_identity_downgraded:
      "I messaggi per {{email}} non sono più protetti dalla crittografia post-quantistica. Se non te lo aspettavi, confermalo con questa persona in un altro modo.",
    sender_identity_unreadable:
      "La chiave di crittografia salvata di questo mittente non può essere letta su questo dispositivo, quindi questo messaggio non può essere verificato. Per verificare di nuovo i suoi messaggi, conferma la chiave con questa persona in un altro modo, poi scegli Considera attendibile la nuova chiave.",
    repeated_delivery:
      "Questo messaggio è arrivato più di una volta. Se non ti aspettavi una seconda copia, chiedi conferma al mittente in un altro modo.",
    sender_identity_unverified:
      "Non è possibile verificare che questo messaggio provenga da questo mittente. Se non te lo aspettavi, confermalo con questa persona in un altro modo.",
    sender_identity_mismatch:
      "Questo messaggio è stato crittografato con una chiave che non corrisponde a quella pubblicata da questo mittente. Non fidarti finché non hai confermato la sua chiave con questa persona in un altro modo.",
    recipient_identity_changed:
      "La chiave di crittografia di {{email}} è cambiata. Se non te lo aspettavi, conferma la modifica con questa persona in un altro modo prima di inviare informazioni riservate.",
    message_password_requirements:
      "Usa almeno 12 caratteri e includi un numero, un simbolo oppure lettere maiuscole e minuscole.",
    recipient_identity_unconfirmed:
      "Questo dispositivo non ha ancora confermato la chiave di crittografia di {{email}}. Puoi confermarla in qualsiasi momento.",
    recipient_identity_untrusted:
      "La chiave di crittografia di {{email}} è cambiata e la nuova chiave non può essere confermata. Per scrivere a questo indirizzo, conferma la modifica con questa persona in un altro modo, poi scegli Considera attendibile la nuova chiave.",
    recipient_identity_unverifiable:
      "Le chiavi pubblicate per {{email}} non hanno superato il controllo della firma e non possono essere usate. Riprova più tardi. Se il problema continua, contatta la persona in un altro modo.",
    recipient_identity_retired:
      "La chiave di crittografia offerta per {{email}} è una chiave precedente già sostituita, quindi non può essere considerata attendibile. Per inviare a questo indirizzo, conferma la chiave attuale in un altro modo.",
    sender_identity_retired:
      "La chiave di crittografia di questo mittente è una chiave precedente già sostituita, quindi non può essere considerata attendibile. Conferma la chiave attuale in un altro modo.",
    trust_new_key: "Considera attendibile la nuova chiave",
    trust_new_key_failed:
      "La chiave di crittografia è cambiata o non è stato possibile verificarla, quindi non è stata considerata attendibile. Per esaminare la chiave attuale, riprova.",
    load_all_thread_messages: "Carica tutti i messaggi",
    move_to_category: "Sposta nella categoria",
    menu_applies_to_selection: "Si applica a {count} selezionati",
    menu_applies_to_all: "Si applica a tutti i {count} messaggi",
    menu_applies_to_all_one: "Si applica a {count} messaggio",
    moved_to_category: "Spostato nella categoria",
    drop_to_move_here: "Rilascia qui per spostare",
    tab_new_count: "nuovi",
    tab_unread_count: "{{count}} non letti",
    tab_unread_count_one: "{{count}} non letto",
    category_empty_primary_title: "Niente in Posta in arrivo",
    category_empty_primary_desc:
      "I tuoi messaggi personali e le conversazioni appariranno qui.",
    category_empty_promotions_title: "Nessuna promozione",
    category_empty_promotions_desc:
      "Promozioni, saldi ed email di marketing appariranno qui, lontano dal resto della posta.",
    category_empty_social_title: "Nessun aggiornamento social",
    category_empty_social_desc:
      "I messaggi dai social network e dalle community appariranno qui.",
    category_empty_updates_title: "Nessuna notifica",
    category_empty_updates_desc:
      "Ricevute, conferme e bollette appariranno qui.",
    category_empty_forums_title: "Nessuna discussione",
    category_empty_forums_desc:
      "I messaggi da mailing list e gruppi di discussione appariranno qui.",
    category_empty_finance_title: "Nessuna email finanziaria",
    category_empty_finance_desc:
      "Estratti conto, fatture e avvisi da banche e servizi finanziari appariranno qui.",
    category_empty_travel_title: "Nessuna email di viaggio",
    category_empty_travel_desc:
      "Prenotazioni, itinerari e conferme appariranno qui.",
    category_empty_shopping_title: "Nessuna email di shopping",
    category_empty_shopping_desc:
      "Conferme d'ordine e aggiornamenti di spedizione appariranno qui.",
    category_empty_newsletters_title: "Nessuna newsletter",
    category_empty_newsletters_desc:
      "Le newsletter e le mailing list a cui ti iscrivi vengono visualizzate qui.",
    category_empty_transactions_title: "Nessuna ricevuta",
    category_empty_transactions_desc:
      "Ordini, pagamenti e ricevute di negozi e servizi vengono visualizzati qui.",
    filter_empty_title: "Nessun messaggio corrisponde a questo filtro",
    filter_empty_clear: "Cancella filtro",
    category_empty_custom_desc:
      "Le email corrispondenti alle regole di questa categoria appariranno qui.",
    block_sender_on_alias: "Blocca il mittente sull'alias",
    block_sender_on_alias_success: "{{sender}} bloccato su {{alias}}",
    block_sender_on_alias_failed:
      "Impossibile bloccare questo mittente. Riprova.",
    block_sender_on_alias_tooltip:
      "Impedisci a questo mittente di raggiungere {{alias}}",
    encrypted_message_unavailable:
      "Impossibile decifrare questo messaggio. Il mittente potrebbe aver utilizzato una chiave obsoleta.",
    pgp_password_protected_title: "Messaggio protetto da password",
    pgp_password_protected_description:
      "Il mittente ha cifrato questo messaggio con una password. Inserisci la password che ti ha comunicato per leggerlo.",
    pgp_password_placeholder: "Password",
    pgp_password_decrypt: "Decifra",
    pgp_password_decrypting: "Decifratura...",
    pgp_password_incorrect:
      "Questa password non ha funzionato. Verificala con il mittente e riprova.",
    inbox: "Posta in arrivo",
    sent: "Inviata",
    drafts: "Bozze",
    starred: "Speciali",
    archive: "Archivio",
    archive_action: "Archivia",
    spam: "Spam",
    trash: "Cestino",
    scheduled: "Programmata",
    snoozed: "Posticipata",
    all_mail: "Tutta la posta",
    compose: "Componi",
    primary: "Principale",
    social: "Social",
    promotions: "Promozioni",
    updates: "Aggiornamenti",
    forums: "Forum",
    purchases: "Acquisti",
    all: "Tutti",
    reply: "Rispondi",
    reply_all: "Rispondi a tutti",
    react: "Reagisci",
    you_reacted_with: "Hai reagito con {{emoji}}",
    reaction_sent: "Reazione inviata",
    reacted_with: "{{name}} ha reagito con {{emoji}}",
    forward: "Inoltra",
    to: "A",
    cc: "Cc",
    bcc: "Ccn",
    subject: "Oggetto",
    from: "Da",
    date: "Data",
    attachments: "Allegati",
    translation_offer: "Questo messaggio è in {{language}}.",
    translation_translate: "Traduci",
    translation_translate_to: "Traduci in {{language}}",
    translation_message_language: "Lingua del messaggio",
    translation_offer_download:
      "Questo messaggio è in {{language}}. Tradurlo scarica un pacchetto lingua.",
    translation_translate_download: "Traduci (download di {{size}})",
    translation_in_progress: "Traduzione sul tuo dispositivo…",
    translation_translated_from:
      "Tradotto dal {{language}} sul tuo dispositivo.",
    translation_limited_quality:
      "La qualità della traduzione potrebbe essere inferiore per questa lingua.",
    translation_show_original: "Mostra originale",
    translation_show_translation: "Mostra traduzione",
    translation_showing_original: "Visualizzazione del messaggio originale.",
    translation_unavailable: "Impossibile tradurre questo messaggio.",

    no_subject: "(Nessun oggetto)",
    no_messages: "Nessun messaggio",
    unread: "Non letto",
    mark_as_read: "Segna come letto",
    mark_as_unread: "Segna come non letto",
    find_emails_from: "Trova email da {{sender}}",
    move_to: "Sposta in",
    label: "Etichetta",
    send: "Invia",
    discard: "Scarta",
    save_draft: "Salva bozza",
    back: "Indietro",
    archiving: "Archiviazione...",
    mark_as_spam: "Segna come spam",
    marking_as_spam: "Segnalazione come spam...",
    move_to_trash: "Sposta nel cestino",
    moving_to_trash: "Spostamento nel cestino...",
    delete_permanently: "Elimina definitivamente",
    deleting_permanently: "Eliminazione definitiva...",
    sending_in: "Invio tra",
    press_to_undo: "per annullare",
    tap_undo_to_cancel: "Tocca annulla per annullare",
    cancel_sending: "Annulla invio email",
    send_immediately: "Invia email immediatamente",
    new_message: "Nuovo messaggio",
    expand_compose: "Espandi finestra di composizione",
    minimize_compose: "Riduci finestra di composizione",
    resize_compose: "Ridimensiona finestra di composizione",
    resize_image: "Ridimensiona immagine",
    image_options: "Opzioni immagine",
    image_size_small: "Piccola",
    image_size_best_fit: "Adatta",
    image_size_actual: "Dimensioni originali",
    image_edit_alt_text: "Modifica testo alternativo",
    image_alt_text_label: "Testo alternativo",
    close_compose: "Chiudi finestra di composizione",
    enter_fullscreen: "Entra in schermo intero",
    exit_fullscreen: "Esci da schermo intero",
    draft: "Bozza",
    to_label: "A",
    cc_label: "Cc",
    bcc_label: "Ccn",
    encrypted: "Crittografato",
    snooze: "Posticipa",
    unsnooze: "Annulla posticipo",
    pin: "Fissa",
    pin_to_top: "Fissa in alto",
    unpin: "Rimuovi fissaggio",
    mute: "Silenzia",
    print: "Stampa",
    view_source: "Visualizza sorgente",
    show_plain_text: "Mostra come testo semplice",
    show_original: "Mostra originale",
    share: "Condividi",
    removing_returns_to_sent: "Se lo rimuovi dalla cartella, torna in Inviati.",
    move_to_folder: "Sposta in cartella",
    apply_label: "Applica etichetta",
    select: "Seleziona",
    selected: "selezionato/i",
    mark_all_read: "Segna tutti come letti",
    empty_trash: "Svuota cestino",
    empty_spam: "Svuota spam",
    report_phishing: "Segnala phishing",
    not_spam: "Non è spam",
    not_spam_reports_domains:
      "Questa azione segnala ad Aster il dominio del mittente, i domini dei link nel messaggio e un hash dell'indirizzo del mittente.",
    pending_send_failed: "Impossibile inviare questo messaggio.",
    pending_send_offline:
      "In attesa di connessione. Questo messaggio verrà inviato appena si riconnetterà.",
    offline_saved_copy:
      "Sei offline. Questa è la copia salvata su questo dispositivo.",
    send_failed_title: "Questo messaggio non è stato recapitato.",
    send_failed_help: "Controlla l’indirizzo, poi invia di nuovo il messaggio.",
    spam_reasons_title: "Questo messaggio è stato spostato nello spam",
    spam_reason_content_analysis:
      "Il contenuto di questo messaggio sembra spam",
    spam_reason_spf_fail: "Il mittente non ha superato la verifica SPF",
    spam_reason_dkim_fail:
      "Il messaggio non ha superato la verifica della firma DKIM",
    spam_reason_dmarc_fail:
      "Il dominio del mittente non ha superato l'autenticazione DMARC",
    spam_reason_missing_headers:
      "Il messaggio è privo delle intestazioni email standard",
    spam_reason_reply_to_mismatch:
      "L'indirizzo di risposta non corrisponde al mittente",
    spam_reason_future_dated: "Il messaggio ha una data futura",
    spam_reason_phishing_url:
      "Contiene un link presente in una lista di blocco anti-phishing",
    spam_reason_phishing_domain: "Rimanda a un dominio associato al phishing",
    spam_reason_user_spam_learning:
      "Hai già segnalato spam dal dominio di questo mittente",
    spam_reason_global_domain_reputation:
      "Il dominio del mittente ha una cattiva reputazione",
    spam_reason_auth_hard_fail: "Non è stato possibile autenticare il mittente",
    spam_reason_sender_marked_spam:
      "Hai contrassegnato questo mittente come spam",
    block_sender: "Blocca mittente",
    block_sender_spam_warning:
      "Le nuove email da questo mittente finiscono nella cartella Spam. Puoi sbloccarlo in seguito dalla tua lista bloccati.",
    block_sender_confirm_message:
      "Bloccare {{email}}? Non riceverai più email da questo mittente.",
    unblock_sender: "Sblocca mittente",
    unsubscribe: "Annulla iscrizione",
    copy_code: "Copia codice",
    copy_code_value: "Copia codice {{code}}",
    code_card_title: "Il tuo codice",
    code_card_caption: "Aster ha trovato questo codice sul tuo dispositivo.",
    copy_subject: "Copia oggetto",
    code_copied: "Codice copiato",
    subject_copied: "Oggetto copiato",
    unsubscribe_confirm_message:
      "Annullare l'iscrizione a questa mailing list?",
    max_composers_warning:
      "Puoi avere fino a tre finestre di composizione aperte contemporaneamente. Per aprirne una nuova, chiudine una. Le tue bozze sono salvate.",
    edit_draft: "Modifica bozza",
    schedule: "Programma",
    scheduling: "Programmazione",
    saved: "Salvato",
    write_message: "Scrivi il tuo messaggio...",
    show_quoted_text: "Mostra testo citato",
    hide_quoted_text: "Nascondi testo citato",
    remove_quoted_text: "Rimuovi testo citato",
    edit_quoted_text: "Modifica testo citato",
    quoted_text_removed: "Testo citato rimosso",
    restore_quoted_text: "Ripristina",
    quote_withheld:
      "Il testo originale non è incluso perché proviene da un messaggio crittografato.",
    reply_without_quote: "Il testo originale non è incluso in questa risposta.",
    include_quoted_text: "Includi testo",
    quote_withheld_with_attachments:
      "Il testo originale e gli allegati non sono inclusi perché provengono da un messaggio crittografato. Allegati: {{names}}",
    include_text_and_attachments: "Includi testo e allegati",
    quote_check_recipients:
      "Il testo originale proviene da un messaggio crittografato. Controlla i destinatari prima di inviarlo.",
    confirm_quote_recipients: "Conferma destinatari",
    quote_choice_title: "Includere il testo originale?",
    quote_choice_body:
      "Questo testo proviene da un messaggio crittografato. Se lo includi, tutte le persone a cui lo invii potranno leggerlo.",
    quote_choice_body_with_attachments:
      "Questo testo e questi allegati provengono da un messaggio crittografato. Se li includi, tutte le persone a cui li invii potranno leggerli. Allegati: {{names}}",
    leave_out_quoted_text: "Non includere",
    attach_encrypted_title: "Allegare questo messaggio?",
    attach_encrypted_body:
      "Questo messaggio era crittografato quando l'hai ricevuto. La copia allegata è decrittografata, quindi tutte le persone a cui la invii potranno leggerla.",
    attach_message_action: "Allega",
    show_forwarded: "Mostra inoltrato",
    hide_forwarded: "Nascondi inoltrato",
    delete_this_draft: "Eliminare questa bozza?",
    all_emails: "Tutte le email",
    unread_only: "Solo non lette",
    read_only: "Solo lette",
    with_attachments: "Con allegati",
    filter: "Filtro",
    views: "Viste",
    quick_actions: "Azioni rapide",
    archive_all_read_emails: "Archivia tutte le email lette",
    delete_emails_older_than_30_days: "Elimina email più vecchie di 30 giorni",
    sender_actions: "Azioni mittente",
    archive_all_from_sender: "Archivia tutto dal mittente...",
    delete_all_from_sender: "Elimina tutto dal mittente...",
    move_all_from_sender: "Sposta tutto dal mittente in...",
    smart_actions: "Azioni intelligenti",
    snooze_similar_emails: "Posticipa email simili",
    bulk_unsubscribe: "Annullamento iscrizione in blocco",
    archive_all_newsletters: "Archivia tutte le newsletter",
    scanning_for_newsletters: "Ricerca delle newsletter in corso...",
    archiving_newsletters: "Archiviazione delle newsletter in corso...",
    mark_all_read_confirm_title: "Segnare tutto come letto?",
    mark_all_read_confirm_message:
      "Questa azione contrassegna come letta ogni email non letta nella tua posta in arrivo.",
    archive_all_read_confirm_title: "Archiviare tutte le email lette?",
    archive_all_read_confirm_message:
      "Questa azione archivia ogni email letta nella tua posta in arrivo. Puoi annullarla subito dopo.",
    delete_old_confirm_title: "Eliminare le email più vecchie di 30 giorni?",
    delete_old_confirm_message:
      "Questa azione sposta nel Cestino ogni email più vecchia di 30 giorni. Puoi annullarla subito dopo.",
    delete_all: "Elimina tutto",
    archive_subtitle:
      "Archivia le email per mantenere pulita la posta in arrivo",
    trash_subtitle: "Le email eliminate appariranno qui",
    compose_email: "Componi email",
    one_hour_option: "1 ora",
    twenty_four_hours_option: "24 ore",
    seven_days_option: "7 giorni",
    thirty_days_option: "30 giorni",
    search_messages: "Cerca nei tuoi messaggi...",
    search_by_sender: "Cerca per mittente",
    filter_by_attachments: "Filtra per allegati",
    filter_by_status: "Filtra per stato",
    search_by_recipient: "Cerca per destinatario",
    search_in_subject: "Cerca nell'oggetto",
    searching: "Ricerca...",
    empty_trash_button: "Svuota cestino",
    empty_spam_button: "Svuota spam",
    archived_label: "Archiviata",
    write_reply: "Scrivi la tua risposta...",
    trash_messages_confirmation:
      "I messaggi selezionati vengono spostati nel Cestino e puoi ripristinarli da lì.",
    delete_messages_title: "Elimina messaggi",
    delete_messages_confirmation:
      "Questa azione elimina definitivamente i messaggi selezionati. Non può essere annullata.",
    confirm_bulk_action_scope_description_one:
      "L’operazione riguarda l’email in {{scope}}.",
    confirm_bulk_action_count_description_one: "L’operazione riguarda 1 email.",
    remove_from_folder: "Rimuovi dalla cartella",
    remove_label: "Rimuovi etichetta",
    confirm_bulk_action_title: "Conferma azione in blocco",
    bulk_action_index_not_ready:
      "Questa scheda è ancora in fase di indicizzazione. Riprova tra un istante.",
    bulk_action_index_building:
      "Questa scheda è ancora in fase di indicizzazione. L’azione parte appena l’indice è pronto.",
    bulk_action_index_capped:
      "Questa scheda contiene troppe conversazioni per aggiornarle tutte insieme. Seleziona alcune conversazioni e riprova.",
    archive_messages_confirmation: "Archiviare i messaggi selezionati?",
    spam_email_sender_message:
      "Questo messaggio viene spostato nello Spam, insieme agli altri messaggi di questo mittente presenti in questa vista. Anche i nuovi messaggi di questo mittente finiscono nello Spam.",
    mark_spam_title: "Contrassegnare come spam?",
    mark_spam_confirmation: "Contrassegnare i messaggi selezionati come spam?",
    archive_email_title: "Archiviare l'email?",
    delete_email_confirmation:
      "Questa azione elimina definitivamente l'email. Non può essere annullata.",
    empty_trash_confirmation:
      "Questa azione elimina definitivamente tutto ciò che si trova nel Cestino. Non può essere annullata.",
    empty_tag_subtitle: "Le email etichettate con questo tag appariranno qui",
    self_destructs_in: "Si autodistrugge tra {{time}}",
    expires_in_time: "Scade tra {{time}}",
    cancel_scheduled_confirmation:
      "Questa azione annulla l'email programmata. Non puoi annullare l'operazione, ma la tua bozza è salvata.",
    shipping_label_created: "Etichetta creata",
    shipping_shipped: "Spedito",
    shipping_in_transit: "In transito",
    shipping_out_for_delivery: "In consegna",
    shipping_delivered: "Consegnato",
    shipping_delivery_exception: "Eccezione nella consegna",
    shipping_status_unknown: "Stato sconosciuto",
    bold: "Grassetto",
    italic: "Corsivo",
    underline: "Sottolineato",
    strikethrough: "Barrato",
    blockquote: "Citazione",
    horizontal_rule: "Riga orizzontale",
    bullet_list: "Elenco puntato",
    numbered_list: "Elenco numerato",
    insert_link: "Inserisci link",
    insert_image: "Inserisci immagine",
    attach_file: "Allega file",
    text_alignment: "Allineamento testo",
    text_formatting: "Formattazione testo",
    align_left: "Allinea a sinistra",
    align_center: "Allinea al centro",
    align_right: "Allinea a destra",
    add_file: "Aggiungi file",
    drop_to_attach: "Rilascia qui per allegare",
    attaching_original_files: "Allegando i file originali",
    compose_total_size: "Dimensione totale",
    display_text_placeholder: "Testo visualizzato",
    url_placeholder: "https://esempio.com",
    schedule_send: "Programma invio",
    insert_template: "Inserisci modello",
    insert_signature: "Inserisci firma",
    no_signature: "Nessuna firma",
    self_destruct: "Autodistruzione",
    self_destruct_after: "Autodistruzione dopo",
    self_destruct_tooltip:
      "Questa email verrà eliminata definitivamente dopo la scadenza del timer",
    search_history: "Cronologia ricerche",
    search_error: "Impossibile completare la ricerca. Riprova.",
    delete_draft_confirmation:
      "Questa azione elimina definitivamente la bozza e le eventuali modifiche non salvate.",
    plain_text_warning:
      "Passando al testo semplice, tutta la formattazione di questa bozza viene rimossa e non potrai ripristinarla. Le altre bozze non sono interessate.",
    remove_formatting: "Rimuovi formattazione",
    font_color: "Colore del testo",
    highlight_color: "Colore evidenziazione",
    remove_highlight: "Rimuovi evidenziazione",
    write_message_placeholder: "Scrivi messaggio",
    enter_password_placeholder: "Inserisci password...",
    folder: "Cartella",
    empty_inbox_title: "La tua posta in arrivo è vuota",
    empty_inbox_subtitle: "I nuovi messaggi appariranno qui",
    empty_all_title: "Ancora nessun messaggio qui",
    empty_all_subtitle:
      "Qui appare tutto ciò che si trova nel tuo account, tranne spam e cestino",
    empty_sent_title: "Nessun messaggio inviato",
    empty_sent_subtitle: "I messaggi che invii appariranno qui",
    empty_drafts_title: "Nessuna bozza",
    empty_drafts_subtitle: "Le bozze su cui stai lavorando appariranno qui",
    empty_starred_title: "Nessun messaggio speciale",
    empty_starred_subtitle:
      "Contrassegna le email importanti per trovarle rapidamente",
    empty_archive_title: "Nessun elemento archiviato",
    empty_spam_title: "Nessuno spam",
    empty_spam_subtitle:
      "I messaggi contrassegnati come spam vengono visualizzati qui",
    empty_trash_title: "Il cestino è vuoto",
    empty_folder_title: "Questa cartella è vuota",
    empty_folder_subtitle: "Sposta le email qui per organizzarle",
    empty_tag_title: "Nessuna email con questa etichetta",
    empty_folder_named_title: "{{name}} è vuota",
    empty_tag_named_title: "Nessuna email con l’etichetta {{name}}",
    empty_alias_named_title: "Nessuna email per {{name}}",
    empty_default_subtitle: "Ancora niente da mostrare qui",
    add_label: "Aggiungi etichetta",
    later_today_snooze: "Più tardi oggi (4 ore)",
    tomorrow_snooze: "Domani (9:00)",
    this_weekend_snooze: "Questo fine settimana",
    next_week_snooze: "Settimana prossima",
    next_month_snooze: "Mese prossimo",
    pick_date_time: "Scegli data e ora",
    restore: "Ripristina",
    move_to_inbox: "Sposta nella posta in arrivo",
    report_spam: "Segnala spam",
    clear_selection: "Annulla selezione",
    archive_email_question: "Archiviare l'email?",
    move_to_trash_question: "Spostare nel cestino?",
    archive_email_message:
      "Questa email verrà spostata nella tua cartella Archivio.",
    trash_email_message:
      "Questa email verrà spostata nella tua cartella Cestino.",
    toggle_filters: "Attiva/disattiva filtri",
    save_search: "Salva questa ricerca",
    clear_search_data: "Cancella dati di ricerca",
    cancel_scheduled_email: "Annulla email programmata",
    email_content: "Contenuto email",
    remove_attachment: "Rimuovi allegato",
    keep_scheduled: "Mantieni programmata",
    cancelling: "Annullamento...",
    cancel_email: "Annulla email",
    go_to_inbox: "Vai alla posta in arrivo",
    go_to_sent: "Vai alla posta inviata",
    go_to_drafts: "Vai alle bozze",
    go_to_starred: "Vai alle speciali",
    go_to_archive: "Vai all'archivio",
    go_to_trash: "Vai al cestino",
    go_to_spam: "Vai allo spam",
    go_to_scheduled: "Vai alla posta programmata",
    go_to_all_mail: "Vai a Tutta la posta",
    view_inbox: "Visualizza la posta in arrivo",
    view_sent: "Visualizza le email inviate",
    view_drafts: "Visualizza le bozze",
    view_starred: "Visualizza le email speciali",
    view_archived: "Visualizza le email archiviate",
    view_deleted: "Visualizza le email eliminate",
    view_spam: "Visualizza le email spam",
    view_scheduled: "Visualizza le email programmate",
    view_all_mail: "Visualizza tutte le email",
    start_new_message: "Inizia a scrivere un nuovo messaggio",
    mark_all_unread_as_read: "Segna tutte le email non lette come lette",
    move_read_to_archive: "Sposta tutte le email lette nell'archivio",
    move_old_to_trash: "Sposta le email vecchie nel cestino",
    star_all_unread: "Contrassegna tutte le email non lette come speciali",
    add_star_unread: "Aggiungi stella a tutti i messaggi non letti",
    remove_all_stars: "Rimuovi tutte le stelle",
    unstar_all: "Rimuovi speciale da tutte le email speciali",
    permanently_delete_trash:
      "Elimina definitivamente tutti gli elementi nel cestino",
    move_spam_to_trash: "Sposta tutte le email spam nel cestino",
    check_new_emails: "Controlla nuove email",
    switch_to_light: "Passa alla modalità chiara",
    switch_to_dark: "Passa alla modalità scura",
    toggle_theme: "Alterna tra tema chiaro e scuro",
    open_settings: "Apri impostazioni",
    configure_preferences: "Configura le tue preferenze",
    view_keyboard_shortcuts: "Visualizza tutte le scorciatoie da tastiera",
    log_out_label: "Esci",
    log_out_account: "Esci dal tuo account",
    category_navigation: "Navigazione",
    category_mail: "Posta",
    category_view: "Visualizzazione",
    sort_relevance: "Rilevanza",
    sort_newest: "Più recenti",
    sort_oldest: "Più vecchie",
    sort_sender: "Nome mittente",
    filter_today: "Oggi",
    filter_yesterday: "Ieri",
    filter_this_week: "Questa settimana",
    filter_last_week: "Settimana scorsa",
    filter_this_month: "Questo mese",
    filter_last_month: "Mese scorso",
    date_group_today: "Oggi",
    date_group_yesterday: "Ieri",
    date_group_this_week: "Questa settimana",
    date_group_last_week: "Settimana scorsa",
    date_group_this_month: "Questo mese",
    date_group_last_month: "Mese scorso",
    date_group_older: "Meno recenti",
    sender_group_unknown: "Mittente sconosciuto",
    filter_has_attachment: "Ha allegato",
    filter_unread: "Non lette",
    filter_starred: "Speciali",
    filter_attachments: "Allegati",
    mark_read_title: "Segna come letto",
    mark_unread_title: "Segna come non letto",
    star_title: "Speciale",
    unstar_title: "Rimuovi speciale",
    has_attachments_search: "Ha allegati",
    has_pdf_search: "Ha file PDF",
    unread_emails_search: "Email non lette",
    starred_emails_search: "Email speciali",
    in_sent_folder: "Nella cartella inviata",
    after_date_search: "Dopo la data",
    search_exact_match: "Corrispondenza esatta",
    from_today_search: "Da oggi",
    exclude_sender: "Escludi mittente",
    please_enter_name: "Inserisci un nome",
    contact: "Contatto",
    emails: "Email",
    recent_searches: "Ricerche recenti",
    saved_searches: "Ricerche salvate",
    result_cache: "Cache risultati",
    query: "Ricerca",
    enter_search_name: "Inserisci un nome per questa ricerca...",
    no_results_for: "Nessun risultato per “{{query}}”",
    try_search_operators: "Prova a perfezionare la ricerca con gli operatori",
    search_operators: "Operatori di ricerca",
    search_by_sender_subject_content: "Cerca per mittente, oggetto o contenuto",
    has_attachments: "Ha allegati",
    search_in: "Cerca in",
    from_date: "Dalla data",
    to_date: "Alla data",
    no_results_found: "Nessun risultato trovato",
    search_filters_active:
      "Ci sono filtri attivi. Rimuovili per vedere più risultati.",
    clear_filters: "Rimuovi filtri",
    chip_date_range: "Dal {{ from }} al {{ to }}",
    view_all_results: "Visualizza tutti i risultati per “{{query}}”",
    folders: "Cartelle",
    showing_results: "Mostrando {{shown}} di {{total}} risultati",
    indexing: "Indicizzazione",
    active_filters: "Filtri attivi:",
    quick_filters: "Filtri rapidi:",
    larger_than_search: "Più grande di 5 MB",
    navigate: "Naviga",
    load_more_results: "Carica più risultati ({{remaining}} rimanenti)",
    contacts: "Contatti",
    scheduled_for: "Programmata per",
    scheduled_send_failed_sending_disabled:
      "Questo messaggio programmato non è stato inviato perché l'invio è disattivato per il suo indirizzo mittente. Per inviarlo, attiva l'invio per quell'indirizzo nelle Impostazioni e programmalo di nuovo.",
    scheduled_send_failed:
      "Non è stato possibile inviare questo messaggio. Scegli un nuovo orario di invio per riprovare.",
    spam_email_message: "Questa email verrà spostata nella tua cartella Spam.",
    delete_permanently_question: "Eliminare definitivamente?",
    empty_spam_folder_question: "Svuotare la cartella spam?",
    empty_spam_description:
      "Questa azione elimina definitivamente tutti i {{count}} messaggi in Spam. Non può essere annullata.",
    empty_spam_description_one:
      "Questa azione elimina definitivamente {{count}} messaggio in Spam. Non può essere annullata.",
    empty_trash_question: "Svuotare il cestino?",
    empty_trash_description:
      "Questa azione elimina definitivamente tutti i {{count}} messaggi nel Cestino. Non può essere annullata.",
    empty_trash_description_one:
      "Questa azione elimina definitivamente {{count}} messaggio nel Cestino. Non può essere annullata.",
    folder_not_found_title: "Impossibile trovare questa cartella",
    folder_not_found_subtitle:
      "Questa cartella potrebbe essere stata eliminata o non essere mai esistita. Scegli un'altra cartella dalla barra laterale.",
    tag_not_found_title: "Impossibile trovare questa etichetta",
    tag_not_found_subtitle:
      "Questa etichetta potrebbe essere stata eliminata o non essere mai esistita. Scegli un'altra etichetta dalla barra laterale.",
    folder_locked_title: "Questa cartella è bloccata.",
    enter_password_to_access:
      'Per aprire "{{folder}}", inserisci la tua password.',
    shortcut_previous_email: "Email precedente",
    shortcut_open_email: "Apri email",
    shortcut_close_back: "Chiudi / torna all'elenco",
    shortcut_delete_trash: "Elimina / cestina",
    shortcut_star_unstar: "Speciale / rimuovi speciale",
    shortcut_compose_new: "Componi nuova email",
    shortcut_search: "Cerca",
    shortcut_command_palette: "Palette comandi",
    shortcut_show_shortcuts: "Mostra scorciatoie",
    shortcut_section_writing: "Durante la scrittura",
    shortcut_focus_to: "Vai al campo A",
    shortcut_focus_from: "Vai al campo Da",
    shortcut_focus_subject: "Vai all’oggetto",
    shortcut_add_cc: "Aggiungi destinatari in Cc",
    shortcut_add_bcc: "Aggiungi destinatari in Ccn",
    shortcut_next_field: "Campo successivo",
    shortcut_previous_field: "Campo precedente",
    shortcut_indent: "Aumenta rientro",
    shortcut_outdent: "Riduci rientro",
    shortcut_paste_plain: "Incolla come testo semplice",
    shortcut_redo: "Ripeti",
    important: "Importante",
    sent_by_me: "Inviata da me",
    most_recent: "Più recenti",
    use_arrows_to_navigate: "Usa le frecce in alto per navigare tra le pagine",
    end_of_results: "Fine dei risultati",
    open_in_new_window: "Apri in nuova finestra",
    add_password: "Aggiungi password",
    require_password_to_view: "Richiedi password per visualizzare",
    pick_expiration: "Scegli scadenza",
    set_expiration: "Imposta scadenza",
    password_description:
      "I destinatari avranno bisogno di questa password per visualizzare l'email",
    no_password: "Nessuna password",
    replying_to: "Risposta a {{name}}",
    reply_sent_successfully: "Risposta inviata",
    successfully_unsubscribed: "Iscrizione annullata",
    unsubscribe_failed:
      "Impossibile annullare l'iscrizione. Riprova più tardi.",
    unsubscribe_on_website:
      "Annulla l'iscrizione a questo mittente sul suo sito web.",
    unsubscribe_not_confirmed:
      "Il mittente non ha confermato. Annulla l'iscrizione sul suo sito web.",
    unsubscribe_use_email_link:
      "Usa il link per annullare l'iscrizione presente nell'email.",
    unsubscribe_some_need_website:
      "Alcuni mittenti richiedono di annullare l'iscrizione sul loro sito web.",
    open_page: "Apri pagina",
    stop_receiving_from: "Smetti di ricevere email da",
    send_email: "Invia email",
    order_number: "Ordine #{{id}}",
    items: "Articoli",
    more_items_count: "+{{count}} altri articoli",
    more_items_count_one: "+{{count}} altro articolo",
    card_ending_in: "Carta che termina con {{last_four}}",
    purchase_extraction_privacy:
      "Estratto localmente dalla tua email, e nulla viene inviato ai nostri server.",
    receipt_from: "Ricevuta da {{merchant}}",
    receipt_number: "Ricevuta n. {{id}}",
    receipt_review_looks_right: "È corretto",
    receipt_review_not_right: "Non è corretto?",
    receipt_review_title: "Correggi i dettagli",
    receipt_review_hide: "Nascondi questa scheda",
    receipt_review_saved:
      "Dettagli della ricevuta aggiornati. Le prossime ricevute di questo mittente useranno il nome corretto.",
    receipt_review_thanks: "Grazie per il tuo feedback",
    view_receipt: "Visualizza ricevuta",
    view_order: "Visualizza ordine",
    receipt_payment: "Pagamento",
    order_from: "Ordine da {{merchant}}",
    package_from: "Pacco da {{carrier}}",
    order_details: "Dettagli dell'ordine",
    ordered_on: "Ordinato il {{date}}",
    merchant: "Venditore",
    merchant_placeholder: "Nome del negozio o dell'azienda",
    add_subject_placeholder: "Aggiungi un oggetto",
    order_number_label: "Numero d'ordine",
    show_details: "Mostra dettagli",
    hide_details: "Nascondi dettagli",
    tracking_number: "Numero di tracciamento",
    delivered_on: "Consegnato il {{date}}",
    expected_by: "Previsto entro il {{date}}",
    shipped_on: "Spedito il {{date}}",
    shipment_update: "Aggiornamento della spedizione",
    track_package: "Traccia il pacco",
    external_content_blocked: "Contenuto esterno bloccato ({{message}})",
    message_deleted: "Questo messaggio è stato eliminato",
    unknown_recipient: "(destinatario sconosciuto)",
    lines_count: "{{count}} righe",
    lines_count_one: "{{count}} riga",
    message_label: "messaggio",
    messages_label: "messaggi",
    star: "Speciale",
    unstar: "Rimuovi speciale",
    mark_unread: "Segna come non letto",
    mark_read: "Segna come letto",
    verified_sender: "Dominio verificato",
    verified_sender_desc:
      "I server di Aster hanno verificato che il mittente possiede {{domain}}.",
    sender_warning_title: "Controlla l'indirizzo del mittente",
    sender_warning_address_in_name:
      "Il nome del mittente mostra {{claimed}}, ma questo messaggio proviene da {{address}}.",
    sender_warning_lookalike_name:
      "Il nome del mittente è scritto in modo da sembrare {{claimed}}, ma questo messaggio proviene da {{address}}.",
    sender_warning_brand_name:
      "Il nome del mittente cita {{claimed}}, ma questo messaggio proviene da {{address}}, che non è un indirizzo noto di {{claimed}}.",
    sender_warning_home_brand_name:
      "Questo messaggio non proviene da Aster. Proviene da {{address}}. Aster non ti chiede mai la password o la frase di recupero via email.",
    sender_warning_lookalike_domain:
      "Il dominio {{domain}} assomiglia a {{claimed}}, ma è un dominio diverso.",
    sender_contact_notice:
      "Questo mittente ha lo stesso nome del tuo contatto {{name}}, ma usa un indirizzo diverso.",
    sender_reply_to_notice:
      "Le risposte a questo messaggio vengono inviate a {{address}}, che appartiene a un dominio diverso da quello del mittente.",
    email_auth_unverified: "Non verificato",
    email_auth_unverified_desc:
      "Aster non ha potuto confermare che {{domain}} abbia inviato questo messaggio. Prima di aprire link o allegati, controlla di conoscere il mittente.",
    email_auth_label: "Autenticazione del mittente: {{verdict}}",
    email_auth_partial: "Controlli non conclusivi",
    email_auth_partial_desc:
      "Alcuni controlli hanno dato risultati insoliti per {{domain}}. Conviene fare attenzione a link e allegati.",
    email_auth_failed: "Autenticazione non riuscita",
    email_auth_failed_desc:
      "Questo messaggio non ha superato i controlli che confermano che è stato inviato da {{domain}}. Potrebbe essere falsificato.",
    email_auth_source: "Verificato da Aster all'arrivo del messaggio.",
    email_auth_details_label: "Autenticazione:",
    email_auth_status_pass: "Superato",
    email_auth_status_fail: "Non superato",
    email_auth_status_none: "Non usato",
    email_auth_status_missing: "Non verificato",
    mailed_by_label: "Inviato da:",
    signed_by_label: "Firmato da:",
    reply_to_label: "Rispondi a:",
    authentication_section: "Autenticazione",
    reply_to_other_domain:
      "Le risposte vanno a un dominio diverso da quello del mittente.",
    mailing_list_label: "Mailing list:",
    list_unsubscribe_available: "Link di disiscrizione incluso",
    email_auth_summary_authenticated:
      "I controlli confermano che {{domain}} ha inviato questo messaggio.",
    email_auth_summary_unverified:
      "I controlli non hanno potuto confermare che {{domain}} abbia inviato questo messaggio.",
    email_auth_summary_unavailable:
      "I risultati di autenticazione non sono disponibili per questo messaggio.",
    email_auth_spf_pass:
      "Il server di invio è autorizzato a inviare posta per questo dominio.",
    email_auth_spf_fail:
      "Il server di invio non è autorizzato a inviare posta per questo dominio.",
    email_auth_dkim_pass:
      "La firma è valida, quindi il messaggio non è stato modificato dopo la firma.",
    email_auth_dkim_fail:
      "La firma non è valida, oppure il messaggio è stato modificato dopo la firma.",
    email_auth_dmarc_pass:
      "Il messaggio rispetta la policy del dominio del mittente.",
    email_auth_dmarc_fail:
      "Il messaggio non rispetta la policy del dominio del mittente. Il mittente potrebbe non essere chi dice di essere.",
    email_auth_check_none: "Il dominio del mittente non usa questo controllo.",
    email_auth_check_missing:
      "Non è stato registrato alcun risultato per questo controllo.",
    email_auth_check_other:
      "Il controllo ha dato un risultato insolito: {{value}}.",
    header_help_received:
      "Un server da cui è passato questo messaggio per arrivare a te. Il primo è il più recente.",
    header_help_return_path:
      "Dove vengono inviati i messaggi di mancato recapito. SPF controlla il dominio di questo indirizzo.",
    header_help_authentication_results:
      "I risultati di SPF, DKIM e DMARC, scritti dal server che li ha controllati.",
    header_help_received_spf:
      "Il risultato SPF: se il server di invio può inviare posta per il dominio.",
    header_help_dkim_signature:
      "Una firma aggiunta dal dominio di invio, per rilevare eventuali modifiche al messaggio.",
    header_help_arc:
      "Conserva i risultati originali quando un inoltro o una mailing list ritrasmette il messaggio.",
    header_help_message_id:
      "Un identificatore univoco che il mittente ha dato a questo messaggio.",
    header_help_list_unsubscribe: "Come disiscriversi da questa mailing list.",
    header_help_spam: "Il verdetto e il punteggio del filtro antispam.",
    header_added_before_aster:
      "Aggiunto prima dell'arrivo su Aster - non verificato",
    headers_formatted: "Formattato",
    headers_raw: "Originale",
    headers_view_label: "Visualizzazione intestazioni",
    copy_message_id: "Copia ID messaggio",
    hide_source: "Nascondi sorgente",
    view_dark_mode: "Visualizza in modalità scura",
    exit_dark_mode: "Esci dalla modalità scura",
    view_all_dark_mode: "Visualizza tutto in modalità scura",
    exit_all_dark_mode: "Esci dalla modalità scura per tutti",
    sent_label: "Inviata",
    scheduled_label: "Programmata",
    trashed_label: "Cestinata",
    spam_label: "Spam",
    spam_tip_general: "Questo messaggio si trova nella cartella Spam.",
    spam_tip_moved:
      "Questo messaggio è stato spostato nello spam dopo l'arrivo.",
    spam_tip_sender:
      "Hai scelto di inviare allo spam i messaggi di questo mittente.",
    spam_tip_rule:
      "Una delle tue regole o impostazioni dell'indirizzo ha inviato questo messaggio allo spam.",
    spam_tip_filter:
      "Il filtro antispam ha segnalato questo messaggio come probabile spam.",
    spam_tip_filter_unconfirmed:
      "Il filtro antispam ha segnalato questo messaggio, che non ha superato i controlli che confermano chi l'ha inviato.",
    spam_tip_caution:
      "Non aprire link o allegati e non condividere dati personali, a meno che tu non ti fidi del mittente.",
    attachment_chips_more: "+{{count}} altri",
    page_of_total: "Pagina {{current}} di {{total}}",
    page_jump_newest: "Più recenti",
    page_jump_oldest: "Meno recenti",
    page_jump_go_to: "Vai alla pagina",
    page_jump_input: "Numero di pagina",
    page_jump_invalid: "Inserisci una pagina da 1 a {{total}}",
    total_pages_label: "{{count}} pagine",
    total_pages_label_one: "{{count}} pagina",
    loading_preview: "Caricamento anteprima…",
    preview_failed:
      "Impossibile caricare l'anteprima. Per vederla, apri l'email.",
    pdf_preview_failed:
      "Questo PDF non può essere mostrato qui. Per aprirlo, scaricalo.",
    pdf_password_title: "Questo PDF è protetto da password",
    pdf_password_description:
      "Per visualizzare questo PDF, inserisci la password. La password resta su questo dispositivo.",
    pdf_password_label: "Password del PDF",
    pdf_password_incorrect: "La password non è corretta. Riprova.",
    pdf_password_submit: "Apri",
    pdf_password_protected: "Protetto da password",
    move_n_conversations: "Sposta {{ count }} conversazioni",
    move_n_conversations_one: "Sposta {{count}} conversazione",
    move_n_conversations_other: "Sposta {{count}} conversazioni",
    view_message: "Visualizza messaggio",
    open_full_view: "Apri a vista intera",
    blocking: "Blocco in corso...",
    block: "Blocca",
    unsubscribe_title: "Annulla iscrizione",
    unsubscribe_from_sender_title: "Annullare l'iscrizione a {{name}}?",
    unsubscribe_from_list_title: "Annullare l'iscrizione a questa lista?",
    unsubscribe_one_click_body:
      "Aster Mail invia la richiesta di annullamento per te.",
    unsubscribe_mailto_body:
      "Aster Mail invia un'email di annullamento per te.",
    unsubscribe_link_body:
      "Questo mittente gestisce gli annullamenti sul proprio sito web.",
    unsubscribe_senders_title: "Annullare l'iscrizione a {{count}} mittenti?",
    unsubscribe_senders_title_one:
      "Annullare l'iscrizione a {{count}} mittente?",
    unsubscribe_bulk_body:
      "Aster Mail invia una richiesta di annullamento a ogni mittente che la accetta.",
    manual_unsubscribe_link: "Link annullamento iscrizione manuale:",
    empty_snoozed_title: "Nessun messaggio posticipato",
    empty_snoozed_subtitle:
      "I messaggi posticipati vengono visualizzati qui finché non tornano nella posta in arrivo",
    empty_scheduled_title: "Nessun invio programmato",
    empty_scheduled_subtitle: "Le email che programmi per dopo appaiono qui",
    empty_alias_title: "Ancora nessuna email per questo alias",
    empty_alias_subtitle:
      "Le email inviate a questo alias o da questo alias appaiono qui",
    list_loading: "Caricamento",
    list_offline_waiting:
      "È offline. La posta verrà caricata quando si riconnetterà.",
    list_load_failed_title: "La tua posta non si è caricata",
    all_on_page_selected:
      "Tutte le {{ count }} conversazioni su questa pagina sono selezionate.",
    all_on_page_selected_one:
      "{{ count }} conversazione su questa pagina è selezionata.",
    select_all_in_folder:
      "Seleziona tutte le {{ count }} conversazioni in {{ folder }}",
    select_all_in_folder_one:
      "Seleziona {{ count }} conversazione in {{ folder }}",
    select_all_in_folder_unknown:
      "Seleziona tutte le conversazioni in {{ folder }}",
    all_in_folder_selected_unknown:
      "Tutte le conversazioni in {{ folder }} sono selezionate.",
    all_in_folder_selected:
      "Tutte le {{ count }} conversazioni sono selezionate.",
    all_in_folder_selected_one: "{{ count }} conversazione è selezionata.",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "Rispondere da un altro indirizzo?",
    reply_from_mismatch_message:
      "Questa email è stata ricevuta su {{ received }}, ma la risposta verrà inviata da {{ selected }}. Rispondere da un altro indirizzo può rivelarlo al mittente e la risposta potrebbe essere rifiutata.",
    reply_from_mismatch_use_received: "Usa l'indirizzo di ricezione",
    sending_disabled_badge: "Invio disattivato",
    shake_feedback_prompt: "Qualcosa non funziona? Faccelo sapere.",
    shake_feedback_send: "Invia feedback",
    shake_feedback_dismiss: "No, grazie",
    reply_from_mismatch_banner:
      "Questa email è stata ricevuta su {{ received }}, ma la risposta verrà inviata da {{ selected }}.",
    reply_from_mismatch_banner_switch: "Invia da {{ received }}",
    reply_from_mismatch_send_anyway: "Invia comunque",
    reply_from_unknown_title: "Controlla l'indirizzo del mittente",
    reply_from_unknown_message:
      "Aster non riesce a stabilire quale dei tuoi indirizzi ha ricevuto questa email. La risposta verrà inviata da {{ selected }}. Per inviare da un altro indirizzo, annulla e sceglilo prima.",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "Inoltra come allegato",
    forward_as_attachment_failed: "Impossibile allegare questa email. Riprova.",
    priority: "Priorità",
    priority_high: "Alta",
    priority_normal: "Normale",
    priority_low: "Bassa",
    high_priority: "Priorità alta",
    low_priority: "Priorità bassa",
    edit_subject: "Modifica oggetto",
    reset_subject: "Ripristina oggetto",
    field_not_editable: "Non puoi modificare questo campo",
    reply_quote_header: "Il {{ date }}, {{ name }} ha scritto:",
    download_file_named: "Scarica {{ filename }}",
    to_recipients_prefix: "a {{ recipients }}",
    received_on_prefix: "ricevuto su {{ address }}",
    received_via_alias: "consegnato al tuo alias {{ address }}",
    alias_sender_leaked_title:
      "Questo indirizzo potrebbe essere stato divulgato o venduto",
    alias_sender_unexpected:
      "{{ domain }} non è tra i siti web che hai salvato per {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} ha scritto al tuo alias ghost {{ address }}, ma tu non hai scritto in questa conversazione.",
    alias_sender_disable: "Disattiva questo indirizzo",
    alias_sender_approve: "Questo mittente va bene",
    exact_sent: "Inviato: {{ date }}",
    exact_received: "Ricevuto: {{ date }}",
    forwarded_via: "tramite {{ address }}",
    forwarded_by_label: "Inoltrato da",
    new_reaction: "Nuova reazione",
    load_external_content: "Carica contenuto esterno",
    external_content_hidden: "Il contenuto esterno è nascosto",
    show_external_content: "Mostra contenuto",
    trackers_blocked_count: "Tracker bloccati: {{count}}",
    trackers_stay_blocked:
      "I tracker restano bloccati anche quando mostri il contenuto.",
    always_load_images_from: "Carica sempre le immagini da {{domain}}",
    image_loading_settings: "Impostazioni immagini",
    image: "immagine",
    images: "immagini",
    tracker: "tracker",
    trackers: "tracker",
    font: "carattere",
    fonts: "font",
    stylesheet: "foglio di stile",
    trash_auto_delete_notice:
      "I messaggi vengono eliminati {{ days }} giorni dopo lo spostamento nel Cestino.",
    spam_auto_delete_notice:
      "I messaggi nello Spam vengono eliminati dopo {{ days }} giorni.",
    trash_auto_delete_notice_family:
      "I messaggi vengono eliminati {{ days }} giorni dopo lo spostamento nel Cestino, come impostato dall'amministratore della famiglia.",
    spam_auto_delete_notice_family:
      "I messaggi nello Spam vengono eliminati dopo {{ days }} giorni, come impostato dall'amministratore della famiglia.",
    insert_link_title: "Inserisci link",
    add_link_to_selection: 'Aggiungi un link a "{{text}}"',
    url_label: "URL",
    link_text_optional: "Testo del link (opzionale)",
    advanced_search: "Avanzata",
    search_scope_label: "Cerca",
    search_scope_all: "Tutta la posta",
    search_from_placeholder: "nome@esempio.com",
    search_to_placeholder: "nome@esempio.com",
    search_subject_placeholder: "Parole nell’oggetto",
    search_has_words_placeholder: "Parole in qualsiasi punto del messaggio",
    search_does_not_have_placeholder: "Parole da escludere",
    search_has_words: "Contiene le parole",
    search_section_message: "Messaggio",
    search_section_filters: "Filtri",
    search_does_not_have: "Non contiene",
    search_size_label: "Dimensione",
    search_size_op: "Comparatore dimensione",
    search_size_unit: "Unità dimensione",
    search_size_greater: "maggiore di",
    search_size_less: "minore di",
    search_date_within: "Data entro",
    search_within_any: "Qualsiasi momento",
    search_within_1_day: "1 giorno",
    search_within_3_days: "3 giorni",
    search_within_1_week: "1 settimana",
    search_within_2_weeks: "2 settimane",
    search_within_1_month: "1 mese",
    search_within_3_months: "3 mesi",
    search_within_6_months: "6 mesi",
    search_within_1_year: "1 anno",
    search_message_content: "Cerca nel contenuto del messaggio",
    create_filter: "Crea filtro",
    search_placeholder_hint: "Cerca posta, contatti e cartelle",
    try_adjusting_filters: "Prova ad aggiustare i filtri o cerca qualcos'altro",
    no_emails_match_query: "Nessuna email corrisponde a “{{query}}”",
    showing_results_for: "Risultati per “{{corrected}}”",
    search_instead_for: "Cerca invece “{{original}}”",
    more_folders_count: "+{{count}} altre cartelle",
    folder_item_count: "{{count}} elementi",
    folder_item_count_singular: "{{count}} elemento",
    indexing_messages: "Indicizzazione messaggi...",
    message_download_status:
      "Stato del download dei messaggi: {{done}} su {{total}}",
    message_download_count: "Messaggi scaricati: {{done}}",
    estimated_time_remaining: "Tempo rimanente stimato: {{duration}}",
    download_paused: "Download in pausa",
    pause_download_action: "Pausa",
    resume_download_action: "Riprendi",
    search_index_title: "Indicizzazione della posta",
    search_index_paused_title: "Indicizzazione in pausa",
    search_index_progress: "{{done}} di {{total}} indicizzati",
    search_index_progress_unknown: "{{done}} indicizzati",
    search_index_why:
      "La tua posta è crittografata end-to-end, quindi solo il tuo dispositivo può cercarla. Aster scarica l'elenco dei messaggi e decifra mittente, oggetto e data in un indice privato conservato in questo browser. L'indice viene creato una volta per ogni browser o dispositivo in cui accedi e poi aggiornato in silenzio quando la posta arriva, cambia o viene eliminata. I risultati compaiono mentre è in corso e puoi metterlo in pausa in qualsiasi momento.",
    search_index_why_content:
      "La ricerca nel contenuto è attiva, quindi viene indicizzato anche il testo dei messaggi. Richiede più tempo e più spazio su questo dispositivo.",
    search_index_resume: "Riprendi",
    search_searching_title: "Ricerca nella tua posta",
    search_index_preparing: "Preparazione dell'indice privato",
    search_index_eta_under_minute: "Manca meno di un minuto",
    search_index_eta_minutes: "Mancano circa {{value}} minuti",
    search_index_eta_minutes_one: "Manca circa {{value}} minuto",
    search_index_eta_hours: "Mancano circa {{value}} ore",
    search_index_eta_hours_one: "Manca circa {{value}} ora",
    search_index_live_hint:
      "Le corrispondenze compaiono non appena vengono trovate.",
    search_searching_more: "Ricerca in altra posta",
    search_index_why_label: "Perché la ricerca richiede un indice",
    searching_message_content: "Cerca nel contenuto dei messaggi",
    search_taking_too_long: "La ricerca sta richiedendo troppo tempo",
    search_refine_terms:
      "Prova a restringere la ricerca con termini più specifici.",
    refine_your_search_action: "Affina la tua ricerca",
    turn_off_indexing_action: "Disattiva l'indicizzazione",
    search_message_content_help: "Informazioni sulla ricerca nel contenuto",
    search_message_content_help_body:
      "I tuoi messaggi sono crittografati end-to-end, quindi devono essere scaricati e indicizzati su questo dispositivo prima che il loro testo possa essere cercato. Questo potrebbe usare spazio significativo. L'indice non lascia mai questo dispositivo e viene rimosso quando esci.",
    op_search_by_sender: "Cerca per mittente",
    op_search_by_recipient: "Cerca per destinatario",
    op_search_in_subject: "Cerca nell'oggetto",
    op_has_attachments: "Ha allegati",
    op_has_pdf: "Ha allegati PDF",
    op_has_image: "Ha allegati immagine",
    op_has_document: "Ha allegati documento",
    op_has_spreadsheet: "Ha allegati foglio di calcolo",
    op_has_video: "Ha allegati video",
    op_has_audio: "Ha allegati audio",
    op_has_archive: "Ha allegati archivio",
    op_unread_emails: "Email non lette",
    op_starred_emails: "Email speciali",
    op_read_emails: "Email lette",
    op_in_inbox: "Nella posta in arrivo",
    op_in_sent: "Nella cartella inviata",
    op_in_trash: "Nel cestino",
    op_in_drafts: "Nelle bozze",
    chip_any_time: "Qualsiasi data",
    chip_last_7_days: "Ultimi 7 giorni",
    chip_last_30_days: "Ultimi 30 giorni",
    chip_last_6_months: "Ultimi 6 mesi",
    chip_last_year: "Ultimo anno",
    chip_older_than_year: "Più di un anno",
    chip_custom_range: "Intervallo personalizzato",
    chip_has_attachment: "Con allegato",
    chip_attachment_image: "Immagine",
    chip_attachment_document: "Documento",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Video",
    chip_is_unread: "Non letti",
    chip_name_or_email: "Nome o email",
    chip_no_people: "Nessuna persona corrispondente",
    chip_advanced_search: "Ricerca avanzata",
    chip_everywhere: "Ovunque",
    chip_everywhere_hint: "Include Spam e Cestino",
    spam_trash_hidden_notice:
      "Alcuni messaggi in Spam e Cestino corrispondono alla tua ricerca.",
    search_index_partial:
      "La tua posta non è ancora indicizzata completamente su questo dispositivo, quindi alcuni messaggi potrebbero mancare da questi risultati.",
    search_index_incomplete:
      "Non è stato possibile leggere parte del tuo indice di ricerca su questo dispositivo, quindi alcuni messaggi potrebbero mancare da questi risultati.",
    view_spam_trash_messages: "Visualizza messaggi",
    search_scope_anywhere: "Posta, Spam e Cestino",
    op_in_anywhere: "Ovunque, inclusi spam e cestino",
    op_before_date: "Prima della data (AAAA-MM-GG)",
    op_after_date: "Dopo la data (AAAA-MM-GG)",
    op_from_today: "Da oggi",
    op_from_yesterday: "Da ieri",
    op_from_this_week: "Di questa settimana",
    op_from_last_week: "Della settimana scorsa",
    op_from_this_month: "Di questo mese",
    op_from_last_month: "Del mese scorso",
    op_larger_than: "Più grande di (es. 5mb)",
    op_smaller_than: "Più piccolo di (es. 1mb)",
    op_size_range: "Intervallo dimensione (es. 1mb-10mb)",
    op_search_filename: "Cerca nome file allegato",
    op_search_by_label: "Cerca per etichetta",
    op_search_by_folder: "Cerca per cartella",
    op_search_by_message_id: "Cerca per ID messaggio",
    op_exclude_sender: "Escludi mittente",
    op_without_attachments: "Senza allegati",
    shortcut_next_email: "Email successiva",
    keep_subscription: "Mantieni iscrizione",
    open_unsubscribe_page: "Apri pagina di annullamento iscrizione",
    tracking_protection: "Protezione dal tracciamento",
    spy_pixels_blocked: "Pixel spia bloccati",
    links_cleaned: "Link ripuliti",
    email_is_clean:
      "Non sono stati rilevati elementi di tracciamento in questa email.",
    param_removed_from_n_links: "{{param}} rimosso da {{count}} link",
    n_blocked: "{{count}} bloccati",
    show_trimmed_content: "Mostra contenuto compresso",
    bounced: "Rimbalzato",
    delivered: "Consegnato",
    n_messages: "{{ count }} messaggi",
    attachment_singular: "Allegato",
    load_attachments: "Carica allegati",
    forwarded_count: "{{ count }} inoltrati",
    forwarded_count_k: "{{ count }}k inoltrati",
    last_forwarded: "Ultimo: {{ date }}",
    notification_new_email: "Nuova email da {{ sender }}",
    notification_reply: "{{ sender }} ha risposto",
    notification_mention: "{{ sender }} ti ha menzionato",
    message_details: "Dettagli messaggio",
    message_headers: "Intestazioni messaggio",
    message_id_label: "ID messaggio:",
    size_label: "Dimensione:",
    encryption_label: "Crittografia:",
    format_label: "Formato:",
    format_html: "HTML",
    format_plain_text: "Testo semplice",
    format_html_and_plain_text: "HTML e testo semplice",
    location_label: "Posizione:",
    zero_access_encrypted: "Crittografato end-to-end",
    download_headers: "Scarica",
    copy_headers: "Copia",
    headers_copied: "Intestazioni copiate",
    no_raw_headers:
      "Le intestazioni grezze non sono disponibili per questo messaggio.",
    show_headers: "Mostra intestazioni complete",
    hide_headers: "Nascondi intestazioni",
    official_sender: "Indirizzo ufficiale Aster",
    official_sender_desc:
      "Questo messaggio proviene da un indirizzo ufficiale Aster. Aster non ti chiederà mai la password o la frase di recupero via email.",
    system_sender_no_replies:
      "Questo indirizzo invia messaggi automatici e non può ricevere risposte.",
    filter_not_prefix: "Non ",
    filter_from: "Da: {{ value }}",
    filter_to: "A: {{ value }}",
    filter_contact: "Contatto: {{ value }}",
    filter_subject: "Oggetto: {{ value }}",
    filter_no_attachments: "Nessun allegato",
    filter_has_type: "Ha {{ type }}",
    filter_no_type: "Nessun {{ type }}",
    filter_type_pdf: "PDF",
    filter_type_image: "Immagine",
    filter_type_document: "Documento",
    filter_type_spreadsheet: "Foglio di calcolo",
    filter_type_video: "Video",
    filter_type_audio: "Audio",
    filter_type_archive: "Archivio",
    filter_read: "Letta",
    filter_not_starred: "Non speciale",
    filter_in: "In: {{ value }}",
    filter_before: "Prima: {{ value }}",
    filter_after: "Dopo: {{ value }}",
    filter_date: "Data: {{ value }}",
    filter_label: "Etichetta: {{ value }}",
    filter_folder: "Cartella: {{ value }}",
    filter_filename: "Nome file: {{ value }}",
    filter_id: "ID: {{ value }}",
    filter_larger: "Più grande: {{ value }}",
    filter_smaller: "Più piccolo: {{ value }}",
    filter_size: "Dimensione: {{ value }}",
    sort_by: "Ordina per",
    sort_date: "Data",
    sort_field_sender: "Mittente",
    sort_field_subject: "Oggetto",
    sort_field_size: "Dimensione",
    sort_a_to_z: "Dalla A alla Z",
    sort_z_to_a: "Dalla Z alla A",
    sort_largest_first: "Prima i più grandi",
    sort_smallest_first: "Prima i più piccoli",
    sort_waiting_for_index:
      "Disponibile al termine dell’indicizzazione della ricerca ({{percent}}%)",
    sort_not_with_categories:
      "Non disponibile con le categorie della posta in arrivo",
    sort_only_by_date_here: "Qui solo per data",
    list_load_more_failed: "Impossibile caricare altre email.",
    newest_first: "Prima i più recenti",
    oldest_first: "Prima i meno recenti",
    archive_conversation_count: "Archivia conversazione ({{count}} messaggi)",
    move_conversation_to_trash_count:
      "Sposta conversazione nel cestino ({{count}} messaggi)",
    translation_unsupported: "{{language}} non è ancora supportato.",
    translation_unsupported_info_title: "Perché non è stato tradotto",
    translation_unavailable_info_title: "Perché non è stato tradotto",
    translation_unsupported_info_body:
      "La traduzione avviene interamente sul tuo dispositivo, quindi funziona solo con i pacchetti lingua inclusi in Aster. Non esiste ancora un pacchetto per {{language}} e non è stato inviato nulla a un server.",
    translation_unsupported_info_body_list:
      "La traduzione avviene interamente sul tuo dispositivo, quindi funziona solo con i pacchetti lingua inclusi in Aster. Non esiste ancora un pacchetto per {{language}}. Disponibili ora: {{languages}}. Non è stato inviato nulla a un server.",
    translation_unavailable_info_body:
      "Il traduttore sul dispositivo non è riuscito a completare questo messaggio. Può succedere quando il pacchetto lingua è ancora in download, il messaggio mescola più lingue oppure contiene soprattutto nomi, numeri e link. Non è stato inviato nulla a un server.",
    more_folders_count_one: "+{{count}} altra cartella",
    more_folders_count_other: "+{{count}} altre cartelle",
    more_messages_count: "{{count}} altri messaggi",
    more_messages_count_one: "{{count}} altro messaggio",
    more_messages_count_other: "{{count}} altri messaggi",
    reply_to_name: "Rispondi a {{name}}",
    reply_all_to_name: "Rispondi a {{name}} e a tutti",
    forward_message_heading: "Inoltra messaggio",
    param_removed_from_n_links_one: "{{param}} rimosso da {{count}} link",
    param_removed_from_n_links_other: "{{param}} rimosso da {{count}} link",
    confirm_bulk_action_count_description:
      "L’operazione riguarda tutte le {{count}} email.",
    confirm_bulk_action_count_description_other:
      "L’operazione riguarda tutte le {{count}} email.",
    confirm_bulk_action_scope_description:
      "L’operazione riguarda tutte le {{count}} email in {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "L’operazione riguarda tutte le {{count}} email in {{scope}}.",
    sender_rule_confirm: "Crea la regola",
    sender_rule_created:
      "I nuovi messaggi di questo mittente arrivano in {{category}}.",
    sender_rule_offer:
      "Sposti spesso i messaggi di {{sender}} in {{category}}. Vuoi farlo automaticamente?",
    category_future_prompt_one:
      "Spostato in {{category}}. Vuoi fare lo stesso per i messaggi futuri di {{sender}}?",
    category_future_prompt_many:
      "Spostato in {{category}}. Vuoi fare lo stesso per i messaggi futuri di questi {{count}} mittenti?",
    category_future_done_one:
      "I messaggi futuri di {{sender}} andranno in {{category}}.",
    category_future_done_many:
      "I messaggi futuri di questi {{count}} mittenti andranno in {{category}}.",
    screener_everyone_at: "tutti su @{{domain}}",
    screener_result_let_in:
      "Hai accettato {{who}}. {{count}} email spostate in {{place}}.",
    screener_result_let_in_one:
      "Hai accettato {{who}}. {{count}} email spostata in {{place}}.",
    screener_result_blocked:
      "Hai bloccato {{who}}. {{count}} email spostate nel Cestino.",
    screener_result_blocked_one:
      "Hai bloccato {{who}}. {{count}} email spostata nel Cestino.",
    screener_result_spam:
      "Hai inviato {{who}} in Spam. {{count}} email spostate in Spam.",
    screener_result_spam_one:
      "Hai inviato {{who}} in Spam. {{count}} email spostata in Spam.",
    screener_sender_gone:
      "Questo mittente è già stato gestito su un altro dispositivo.",
    screener_undo_failed: "Impossibile annullare. Riprova.",
    screener_banner_title: "{{count}} nuovi mittenti in attesa",
    screener_banner_title_one: "{{count}} nuovo mittente in attesa",
    screener_banner_body:
      "Le loro email restano in attesa finché non decidi. Il più vecchio aspetta da {{count}} giorni.",
    screener_banner_body_one:
      "Le loro email restano in attesa finché non decidi. Il più vecchio aspetta da {{count}} giorno.",
    screener_banner_body_today:
      "Le loro email restano in attesa finché non decidi. Il più vecchio è arrivato oggi.",
    screener_review: "Esamina mittenti",
    screener_title: "Nuovi mittenti",
    screener_subtitle:
      "{{count}} in attesa, dai più vecchi. I mittenti non sanno mai cosa decidi.",
    screener_subtitle_one:
      "{{count}} in attesa. I mittenti non sanno mai cosa decidi.",
    screener_back_to_inbox: "Torna alla Posta in arrivo",
    screener_let_in: "Accetta",
    screener_block: "Blocca",
    screener_let_in_options: "Opzioni per accettare {{name}}",
    screener_block_options: "Opzioni per bloccare {{name}}",
    screener_menu_who: "Chi",
    screener_menu_deliver_to: "Consegna in",
    screener_menu_their_mail: "Le loro email",
    screener_only_address: "Solo {{address}}",
    screener_everyone_at_domain: "Tutti su @{{domain}}",
    screener_block_completely: "Blocca completamente",
    screener_block_completely_hint:
      "Le email in attesa vanno nel Cestino. Quelle future non vengono consegnate.",
    screener_block_spam: "Invia in Spam",
    screener_block_spam_hint: "Le email in attesa e future vanno in Spam.",
    screener_waiting_days: "In attesa da {{count}} giorni",
    screener_waiting_days_one: "In attesa da {{count}} giorno",
    screener_waiting_today: "Arrivato oggi",
    screener_show_all: "Mostra tutte le {{count}} email",
    screener_show_fewer: "Mostra meno",
    screener_more_hidden:
      "Altre {{count}} email non possono essere mostrate qui.",
    screener_more_hidden_one: "Un'altra email non può essere mostrata qui.",
    screener_no_preview: "Questa email non può essere mostrata qui.",
    screener_read_only:
      "Mostrata come testo semplice. Link e immagini restano disattivati finché non accetti il mittente.",
    screener_empty_title: "Nessuno in attesa",
    screener_empty_body:
      "I nuovi mittenti compariranno qui e nella Posta in arrivo.",
    screener_off_title: "Il filtro mittenti è disattivato",
    screener_off_body:
      "Attivalo per trattenere le email di chi non ti ha mai scritto prima.",
    screener_open_settings: "Impostazioni del filtro",
    screener_load_failed: "Impossibile caricare i nuovi mittenti.",
    screener_shortcut_let_in: "Accetta",
    screener_shortcut_block: "Blocca",
    screener_shortcut_move: "Successivo o precedente",
    screener_shortcut_undo: "Annulla",
    screener_deciding: "Salvataggio della scelta",
    screener_more_choices: "Altre opzioni per {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad e Android",
    mail_desktop_platforms: "Windows, Mac e Linux",
    download_apps_sync_note:
      "Posta, contatti e impostazioni restano sincronizzati su ogni dispositivo da cui accedi.",
    custom_domain_later_note:
      "Puoi aggiungere un dominio più tardi nelle Impostazioni.",
    notifications_private_note:
      "Puoi scegliere in qualsiasi momento quali notifiche ricevere nelle Impostazioni.",
    turn_on_notifications: "Attiva le notifiche",
    recovery_codes_only_way:
      "Aster non può vedere la tua password né leggere la tua posta. Se dimentichi la password, ti servono questi codici per recuperare l’account.",
    password_requirements: "Requisiti della password",
    account_chooser_title: "Scegli un account",
    account_chooser_body: "Questo indirizzo non corrisponde a nessun account connesso su questo dispositivo. Scegli un account per continuare.",
    account_chooser_signed_out_body:
      "Scegli un account salvato su questo dispositivo per continuare.",
    account_chooser_empty: "Nessun account è connesso su questo dispositivo.",
    passkey_verification: "Verifica con passkey",
    use_passkey_or_key:
      "Usa la passkey su questo dispositivo, nel tuo gestore di password o sulla tua chiave di sicurezza",
    use_passkey_instead: "Usa invece una passkey",
    sign_in: "Accedi",
    sign_out: "Esci",
    sign_up: "Registrati",
    your_accounts: "I tuoi account",
    greeting: "Ciao, {{name}}",
    greeting_morning: "Buongiorno",
    greeting_afternoon: "Buon pomeriggio",
    greeting_evening: "Buonasera",
    greeting_comma: ",",
    greeting_night: "A tarda notte",
    manage_account: "Gestisci account Aster",
    sign_out_all: "Esci da tutti gli account",
    session_expired_tag: "Sessione scaduta",
    default_account: "Predefinito",
    change_photo: "Cambia foto",
    add_another_account: "Aggiungi un altro account",
    resubscribe_to_aster: "Riabbonati ad Aster",
    switch_to_account: "Passa a questo account",
    remove_account: "Rimuovi da questo dispositivo",
    account_limit_for_plan:
      "Il tuo piano consente fino a {{max}} account connessi. Esegui l'upgrade per aggiungerne altri.",
    email: "E-mail",
    password: "Password",
    confirm_password: "Conferma password",
    forgot_password: "Password dimenticata?",
    reset_password: "Reimposta password",
    remember_me: "Ricordami",
    create_account: "Crea account",
    already_have_account: "Hai già un account?",
    dont_have_account: "Non hai un account?",
    terms_of_service: "Termini di servizio",
    privacy_policy: "Informativa sulla privacy",
    username: "Nome utente",
    sign_in_to_aster: "Accedi ad Aster",
    enter_credentials:
      "Inserisci le tue credenziali per accedere al tuo account",
    signing_in: "Accesso in corso...",
    keep_signed_in: "Mantieni l'accesso",
    back_to_inbox: "Torna alla posta in arrivo",
    back_to_link_device: "Torna a Collega dispositivo",
    enter_password_placeholder: "Inserisci la tua password",
    authenticating: "Autenticazione...",
    fetching_auth_data: "Recupero dati di autenticazione...",
    verifying_credentials: "Verifica credenziali...",
    sign_in_enhanced_unavailable:
      "Aster Mail non è riuscito a usare la protezione di accesso avanzata per questo account, quindi non hai ancora eseguito l'accesso. Se hai cambiato la password su un altro dispositivo, accedi di nuovo per continuare con la protezione standard.",
    sign_in_older_method_requested:
      "Il server ha chiesto a questo dispositivo di usare il metodo di accesso precedente per il tuo account, quindi non hai ancora effettuato l'accesso. Questo non dovrebbe succedere a meno che tu non abbia cambiato la password su un altro dispositivo. Se l'hai cambiata, accedi di nuovo per continuare. Se non l'hai cambiata, non accedere da questo dispositivo e contatta l'assistenza.",
    sign_in_standard_protection:
      "La protezione di accesso avanzata non è al momento disponibile, quindi hai effettuato l'accesso con la protezione standard.",
    sign_in_enhanced_required:
      "Aster Mail non è riuscito a usare la protezione di accesso avanzata, quindi non hai eseguito l'accesso. Questo dispositivo accede a questo account solo con la protezione avanzata. Riprova tra qualche minuto.",
    checkout_link_expired:
      "Questo link di accesso è scaduto. Accedi con il tuo nome utente e la tua password.",
    decrypting_vault: "Decrittazione del tuo vault di chiavi...",
    getting_user_info: "Recupero informazioni utente...",
    checkout_confirm_title: "Completa l'accesso",
    checkout_confirm_description:
      "Il tuo acquisto è completato. Per aprire la tua casella di posta, continua come {{email}}.",
    checkout_confirm_description_crypto:
      "Il tuo account è pronto. Per completare il pagamento, continua come {{email}}.",
    enter_backup_code: "Inserisci codice di backup",
    backup_code_length_error:
      "Un codice di backup è lungo 12 caratteri (8 per i codici più vecchi). Controlla il codice e riprova.",
    two_fa_temporarily_locked:
      "Troppi tentativi falliti. La verifica in due passaggi è bloccata per circa 15 minuti.",
    two_fa_code_already_used:
      "Questo codice è appena stato usato. Attendi che l'app di autenticazione mostri un nuovo codice e riprova.",
    too_many_2fa_attempts:
      "Troppi tentativi 2FA. Attendi qualche minuto, poi riprova.",
    sign_in_session_expired:
      "La sessione di accesso è scaduta. Torna indietro e accedi di nuovo.",
    backup_codes_remaining_after_login: "{{count}} codici di backup rimanenti",
    backup_codes_remaining_after_login_one:
      "{{count}} codice di backup rimanente",
    backup_code_description:
      "Inserisci uno dei tuoi codici di backup per accedere",
    backup_code_single_use:
      "Ogni codice di backup può essere usato una sola volta",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Usa l'app di autenticazione invece",
    recovery_code_in_backup_field:
      "Questo è un codice di recupero, non un codice di backup. Per usarlo, reimposta la password con il tuo codice di recupero.",
    reset_with_recovery_code: "Reimposta con il codice di recupero",
    no_backup_codes_title: "Accedi senza passkey",
    no_backup_codes_description:
      "I codici di backup vengono forniti con un'app di autenticazione, e questo account non ne usa una. Per accedere senza passkey, reimposta la password con uno dei tuoi codici di recupero. Email, contatti e impostazioni restano invariati, e dopo potrai aggiungere una nuova passkey.",
    try_passkey_again: "Riprova con la passkey",
    two_factor_auth_title: "Autenticazione a due fattori",
    enter_2fa_code:
      "Inserisci il codice a 6 cifre dalla tua app di autenticazione",
    use_backup_code_instead: "Usa un codice di backup invece",
    recovery_codes_warning:
      "Senza i codici di recupero, nessuno può riportarla in questo account se dimentica la password, e i suoi dati cifrati andrebbero persi per sempre. Vuole continuare senza salvarli?",
    create_aster_account: "Crea il tuo account Aster",
    create_your_free_account: "Crea il tuo account gratuito",
    one_account_all_services:
      "Un account per tutti i servizi Aster. Gratuito, sicuro e privato.",
    create_free_account: "Crea account gratuito",
    sign_in_existing: "Accedi all'account esistente",
    your_new_aster_address: "Il tuo nuovo indirizzo Aster Mail",
    profile_color: "Colore profilo",
    secure_your_account: "Proteggi il tuo account",
    create_strong_password:
      "Crea una password forte per proteggere il tuo account",
    setting_up_account: "Configurazione del tuo account",
    save_recovery_codes: "Salva i tuoi codici di recupero",
    store_codes_safely:
      "Conservali in un luogo sicuro, come un gestore di password o una copia stampata. Ogni codice funziona una sola volta.",
    download_key: "Scarica chiave",
    download_as_text: "Scarica come testo",
    recovery_download_failed: "Impossibile scaricare il file. Riprova.",
    add_backup_email: "Aggiungi un'email di backup",
    skip_for_now: "Salta per ora",
    create_your_account: "Crea il tuo account",
    welcome_workspace_subtitle:
      "Ti diamo il benvenuto su Aster. Scegli un nome utente per iniziare.",
    username_placeholder: "Nomeutente",
    switch_domain: "Cambia dominio",
    sign_in_domain_hint:
      "Scegli il dominio del tuo indirizzo. Se non sei sicuro, funzionano entrambi.",
    terms_footer_continue:
      "Continuando, confermi di aver letto e accettato i seguenti documenti di Aster:",
    terms_footer_next:
      "Facendo clic su Avanti, confermi di aver letto e accettato i seguenti documenti di Aster:",
    create_a_password: "Crea una password",
    recommend_strong_password:
      "Usa almeno 12 caratteri, con lettere maiuscole e minuscole e un numero",
    downloading: "Download in corso...",
    copy_key: "Copia la chiave",
    copy_codes: "Copia i codici",
    copy_codes_to_clipboard: "Copia negli appunti",
    password_recovery_email: "Email di recupero della password",
    recovery_email_step_desc:
      "Aggiungi un indirizzo email per rientrare nel tuo account se perdi i codici di recupero.",
    download_apps_title: "Scarica le app per dispositivi mobili e desktop",
    download_apps_desc:
      "Porta la tua casella di posta con te su ogni dispositivo.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Leggi e invia email cifrate dal tuo telefono.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "L'app desktop per Windows, macOS e Linux.",
    notifications_step_title: "Attiva le notifiche del browser",
    notifications_step_desc:
      "Ricevi un avviso quando arriva nuova posta, anche se questa scheda è in secondo piano.",
    notifications_turned_on: "Le notifiche sono attive",
    notifications_blocked_hint:
      "Le notifiche sono bloccate. Per attivarle, consenti le notifiche per questo sito nelle impostazioni del browser.",
    notifications_sample_body:
      "Riceverai una notifica come questa quando arriva nuova posta.",
    notification_preview_title: "Nuovo messaggio",
    notification_preview_body:
      "Hai un nuovo messaggio nella tua casella di posta.",
    turn_on: "Attiva",
    addresses_step_title: "Crea indirizzi per scopi diversi",
    addresses_step_desc:
      "Aggiungi indirizzi extra per il lavoro, le newsletter o gli acquisti. Arrivano tutti nella stessa casella di posta.",
    address_n: "Indirizzo {{n}}",
    address_must_begin_end_alphanumeric:
      "L'indirizzo email deve iniziare e finire con una lettera o un numero.",
    addresses_step_check_failed:
      "Il controllo di sicurezza non è stato completato. Riprova o salta questo passaggio.",
    custom_domain_step_title:
      "Personalizza il tuo indirizzo con un dominio personalizzato",
    custom_domain_step_desc:
      "Invia e ricevi posta da un indirizzo su un dominio che ti appartiene.",
    custom_domain_own: "Configura un dominio che possiedi già",
    custom_domain_own_desc:
      "Collega un dominio di qualsiasi registrar in pochi minuti.",
    custom_domain_new: "Ottieni un nuovo dominio",
    custom_domain_new_desc:
      "Cerca e acquista un dominio senza uscire da Aster.",
    recovery_email_required_gate_title: "Email di recupero obbligatoria",
    recovery_email_required_gate_desc:
      "Un'email di recupero è necessaria per creare un account aggiuntivo. Questo aiuta a proteggere tutti i tuoi account.",
    username_min_length: "Usa almeno 3 caratteri",
    username_max_length: "Usa meno di 40 caratteri.",
    username_alphanumeric:
      "Usa lettere, numeri e punti. I punti non possono essere all'inizio, alla fine o doppi.",
    username_not_available:
      "Questo nome utente non è disponibile. Provane un altro.",
    password_req_length: "Almeno 8 caratteri",
    password_req_uppercase: "Una lettera maiuscola",
    password_req_lowercase: "Una lettera minuscola",
    password_req_number: "Un numero",
    password_max_length_register: "Usa meno di 128 caratteri.",
    password_invalid_chars: "Usa solo caratteri standard della tastiera.",
    password_error_length: "Usa almeno 8 caratteri per la password.",
    password_error_length_register: "Usa almeno 12 caratteri per la password.",
    complete_captcha_first:
      "Completa il controllo di sicurezza per continuare.",
    password_error_uppercase: "Includi almeno una lettera maiuscola.",
    password_error_lowercase: "Includi almeno una lettera minuscola.",
    password_error_number: "Includi almeno un numero.",
    password_hint_length: "Usa almeno 12 caratteri",
    password_hint_case: "Aggiungi lettere maiuscole e minuscole",
    password_hint_number: "Aggiungi almeno un numero",
    password_hint_confirm: "Ora inseriscila di nuovo per confermare",
    password_hint_good: "La password va bene",
    password_rule_length: "Almeno 12 caratteri",
    password_rule_case: "Lettere maiuscole e minuscole",
    password_rule_number: "Almeno un numero",
    passwords_match: "Le password corrispondono",
    download_codes_pdf: "Scarica come PDF",
    passwords_do_not_match_register:
      "Le password non corrispondono. Inseriscile di nuovo.",
    registration_failed:
      "La registrazione non è stata completata e non è stato creato alcun account. Ricomincia e riprova.",
    recovery_codes_copied: "Codici di recupero copiati",
    recovery_code_copied: "Codice di recupero copiato",
    click_eye_reveal: "Clicca l'icona occhio per rivelare prima i codici",
    continue_without_download: "Continua senza scaricare",
    please_enter_recovery_email:
      "Inserisci un'email di recupero. Potrai usarla per rientrare nel tuo account se dimentichi la password.",
    please_enter_valid_email:
      "Inserisci un indirizzo email valido, ad esempio nome@example.com.",
    recovery_email_conflict:
      "Questo indirizzo protegge già il massimo di 20 account Aster. Usa un altro indirizzo.",
    failed_save_recovery_email:
      "Impossibile salvare l'email di recupero. Riprova. La configurazione di recupero attuale non è cambiata.",
    recovery_phrase_title: "Salvi la sua frase di recupero",
    recovery_phrase_desc:
      "Queste 12 parole sono l'unico modo per ripristinare completamente il suo account e tutta la posta crittografata se un giorno dimentica la password. Le scriva in ordine e le conservi in un luogo sicuro e offline.",
    recovery_phrase_copied: "Frase di recupero copiata",
    recovery_phrase_reveal:
      "Clicchi prima l'icona occhio per rivelare la frase",
    recovery_phrase_saved_checkbox:
      "Ho salvato la mia frase di recupero in un luogo sicuro",
    recovery_phrase_skip_warning:
      "Senza la frase di recupero, dimenticare la password significa perdere per sempre la sua posta crittografata e i suoi alias. Vuole continuare senza salvarla?",
    recovery_phrase_confirm_title: "Confermi la sua frase di recupero",
    recovery_phrase_confirm_desc:
      "Selezioni le parole corrette per confermare di aver salvato la frase.",
    recovery_phrase_confirm_word_prompt: "Parola n. {n}",
    recovery_phrase_confirm_error:
      "Una o più parole non corrispondono. Controlli la frase salvata e riprovi.",
    recovery_phrase_skip_check: "L'ho salvata, salta questa verifica",
    forgot_method_full_restore: "Ripristino completo",
    forgot_method_access_only: "Solo accesso",
    forgot_method_phrase_title: "Usa la mia frase di recupero",
    forgot_method_phrase_desc:
      "Inserisca la sua frase di 12 parole. Tutta la posta, gli alias e le impostazioni verranno ripristinati.",
    forgot_method_code_title: "Usa un codice di recupero",
    forgot_method_code_desc:
      "Inserisca uno dei suoi codici di recupero ASTER. Tutta la posta, gli alias e le impostazioni verranno ripristinati.",
    forgot_method_email_title: "Inviami un link di reimpostazione via email",
    forgot_method_email_desc:
      "Riottiene l'accesso al suo account. La posta crittografata precedente al ripristino non potrà più essere letta, a meno che in seguito non ritrovi la sua frase o un codice.",
    phrase_recovery_failed:
      "Questa frase non corrisponde a questo account. Controlli le parole e l'indirizzo email.",
    reset_second_factor_title: "Conferma la tua identità",
    reset_second_factor_description:
      "Questo account usa l'autenticazione a due fattori. Verifica un secondo fattore prima di reimpostare la password.",
    reset_second_factor_backup_description:
      "Inserisci uno dei tuoi codici di backup per continuare.",
    reset_second_factor_key_description:
      "Usa la chiave di sicurezza o la passkey registrata su questo account per continuare.",
    reset_second_factor_use_key: "Usa invece una chiave di sicurezza",
    reset_second_factor_use_key_button: "Continua con la chiave di sicurezza",
    no_ads_no_tracking: "Nessuna pubblicità, nessun tracciamento",
    use_8_characters: "Usa almeno 8 caratteri",
    try_12_characters: "Prova con 12+ caratteri per una maggiore sicurezza",
    mix_case: "Mescola lettere maiuscole e minuscole",
    add_numbers: "Aggiungi dei numeri",
    password_weak: "Debole",
    password_fair: "Discreta",
    password_good: "Buona",
    password_strong: "Forte",
    please_enter_email_address: "Inserisci il tuo indirizzo email.",
    please_enter_recovery_code: "Inserisci uno dei tuoi codici di recupero.",
    invalid_recovery_code:
      "Questo codice non corrisponde a questo account. Confrontalo con l'elenco salvato e inseriscilo di nuovo. Spazi e maiuscole non contano.",
    recovery_locked_out:
      "Questo account ha registrato troppi tentativi di recupero. Puoi riprovare tra {{time}}. Nessuno dei tuoi codici è stato usato, quindi li hai ancora tutti.",
    invalid_backup_code:
      "Questo codice di backup non corrisponde. Ogni codice funziona una sola volta, quindi prova il successivo non utilizzato del tuo elenco.",
    new_password_placeholder: "Nuova password",
    confirm_password_placeholder: "Conferma password",
    email_address_placeholder: "Indirizzo email",
    recovery_failed:
      "Impossibile completare il recupero dell'account. Ricomincia e riprova. Il tuo account non è cambiato.",
    add_special_characters: "Aggiungi caratteri speciali (!@#$%)",
    recovery_code_retired:
      "Questo codice di recupero appartiene a un set precedente che non funziona più. Inserisci un codice del tuo set più recente.",
    recovery_backup_older:
      "Questo codice di recupero apre un backup più vecchio delle chiavi del tuo account. Inserisci un codice del tuo set più recente.",
    recovery_codes_start_with_aster:
      "Un codice di recupero ha questo formato: ASTER-XXXX-XXXX-XXXX-XXXX. I codici precedenti hanno questo formato: ASTER-XXXX-XXXX-XXXX. Controlla il codice e inseriscilo di nuovo.",
    verifying_recovery_code: "Verifica codice di recupero...",
    recovery_session_expired:
      "Questa sessione di recupero è terminata. Avvia di nuovo il recupero. Il tuo account non è cambiato.",
    recovery_code_incomplete:
      "In questo codice mancano dei caratteri. Inserisci il codice completo come appare nel tuo elenco salvato.",
    recovery_already_finished:
      "Questo recupero è già terminato, forse in un'altra finestra. Accedi con la nuova password o inserisci un altro codice di recupero.",
    recovery_enter_address: "Inserisci il tuo indirizzo Aster.",
    recovery_password_changed: "La nuova password è impostata.",
    recovery_codes_lost_body:
      "Questa pagina è stata ricaricata, quindi i nuovi codici di recupero non possono più essere mostrati. Dopo aver effettuato l'accesso, crea un nuovo set di codici di recupero nelle impostazioni di sicurezza.",
    recovering_account_data: "Recupero dati dell'account...",
    generating_new_encryption_keys:
      "Generazione nuove chiavi di crittografia...",
    creating_new_recovery_codes: "Creazione nuovi codici di recupero...",
    encrypting_vault_new_password: "Crittografia vault con nuova password...",
    creating_new_recovery_backup: "Creazione nuovo backup di recupero...",
    saving_new_credentials: "Salvataggio nuove credenziali...",
    recover_your_account: "Recupera il tuo account",
    enter_email_associated:
      "Inserisci l'indirizzo dell'account che vuoi recuperare.",
    back_to_sign_in: "Torna all'accesso",
    email_me_reset_link: "Inviami un link di reimpostazione via email",
    reset_link_sent_title: "Controlla la tua email",
    resend_reset_link: "Invia di nuovo il link",
    reset_link_sent_desc:
      "Se questo account ha un'email di recupero verificata, Aster vi ha inviato un link di reimpostazione. Il link scade tra 30 minuti. Se non vedi l'email, controlla la cartella spam.",
    sending_reset_link: "Invio del link di reimpostazione...",
    reset_your_password: "Reimposta la tua password",
    reset_choose_new_password: "Scegli una nuova password per il tuo account.",
    reset_current_password: "Password attuale",
    reset_current_password_keeps_keys:
      "Inserisci la password attuale così le chiavi di crittografia restano le stesse e la posta resta leggibile. Se non la conosci, usa invece un codice di recupero.",
    reset_current_password_required:
      "Inserisci la password attuale oppure usa un codice di recupero.",
    reset_legacy_login_salt:
      "Per conservare la posta precedente con la password attuale, apri questo link di reimpostazione su un dispositivo che hai già usato con Aster. Se non puoi, usa invece un codice di recupero.",
    reset_lost_everything: "Ho perso la password e i codici di recupero",
    reset_remember_password: "Ricordo la mia password",
    reset_lost_everything_warning:
      "Senza la password o un codice di recupero, Aster non può sbloccare le tue chiavi di crittografia. Il ripristino crea nuove chiavi e la posta esistente diventa illeggibile, a meno che in seguito tu non ritrovi la password precedente o un codice di recupero.",
    reset_lost_everything_confirm:
      "Capisco che la mia posta esistente diventa illeggibile",
    reset_lost_everything_confirm_required:
      "Per ripristinare senza password, conferma di aver capito che la posta esistente diventa illeggibile.",
    reset_current_password_optional: "Password attuale (facoltativa)",
    reset_current_password_hint:
      "Se ricordi la password attuale, inseriscila qui e la tua posta precedente resterà disponibile appena accedi. Se lasci il campo vuoto, potrai sbloccare la posta precedente in seguito con un codice di recupero.",
    reset_unlocking_earlier_mail: "Sblocco della posta precedente...",
    reset_use_recovery_code: "Usa un codice di recupero",
    reset_new_codes_desc:
      "Salva questi codici in un luogo sicuro. Conserva anche i vecchi codici, perché uno di essi può sbloccare le tue email precedenti dopo l'accesso.",
    reset_invalid_or_expired:
      "Questo link di reimpostazione non è valido o è scaduto. Richiedine uno nuovo.",
    request_new_reset_link: "Richiedi un nuovo link di reimpostazione",
    set_new_password: "Imposta nuova password",
    resetting_password: "Reimpostazione della password...",
    enter_recovery_code: "Inserisci codice di recupero",
    enter_recovery_code_desc:
      "Inserisci uno dei codici di recupero salvati quando hai creato l'account.",
    create_new_password: "Crea nuova password",
    choose_strong_password: "Scegli una password forte per il tuo account",
    recovering_your_account: "Recupero del tuo account",
    please_dont_close:
      "Tieni aperta questa finestra mentre Aster recupera il tuo account.",
    save_new_recovery_codes: "Salva i tuoi nuovi codici di recupero",
    old_codes_invalidated:
      "I tuoi vecchi codici di recupero non funzionano più. Salva questo nuovo set in un luogo sicuro prima di chiudere questa finestra.",
    n_recovery_codes: "{{count}} codici di recupero",
    recovery_code_already_used:
      "Questo codice è già stato usato. Ogni codice funziona una sola volta, quindi inserisci un altro codice dall'elenco salvato.",
    recovery_code_replaced:
      "Questo codice appartiene a un set precedente che hai sostituito. Inserisci un codice dall'elenco salvato più recente.",
    try_another_way: "Prova in un altro modo",
    recovery_email_label: "Indirizzo Aster",
    recovery_domain_hint: "Scegli il dominio del tuo account.",
    recovery_code_label: "Codice di recupero",
    recovery_code_hint:
      "Ogni codice funziona una volta sola. I codici hanno questo formato: ASTER-XXXX-XXXX-XXXX-XXXX. I codici precedenti hanno questo formato: ASTER-XXXX-XXXX-XXXX.",
    change_account: "Usa un altro indirizzo",
    change_account_desc: "Recupera un altro account Aster.",
    support_step_title: "Contatta l'assistenza",
    support_step_desc:
      "Aster non può leggere i tuoi dati cifrati, quindi nessuno può sbloccarli senza un codice di recupero o la tua email di recupero. L'assistenza può controllare il tuo account e aiutarti con i passaggi successivi.",
    support_email_action: "Scrivi all'assistenza",
    support_help_center: "Vai al centro assistenza",
    other_ways_title: "Scegli un metodo di recupero",
    other_ways_desc: "Scegli come vuoi tornare nel tuo account.",
    other_way_code_title: "Usa un codice di recupero",
    other_way_code_desc: "Inserisci uno dei codici che hai salvato.",
    other_way_email_title: "Reimposta con la tua email di recupero",
    other_way_email_desc:
      "Aster invia un link alla tua email di recupero per farti scegliere una nuova password.",
    other_way_none_title: "Non ho nessuna di queste opzioni",
    other_way_none_desc:
      "Contatta l'assistenza e ti aiutiamo con i passaggi successivi.",
    reset_account_title: "Reimposta con la tua email di recupero",
    reset_account_desc:
      "Aster invia un link alla tua email di recupero. Aprilo per scegliere una nuova password. Le tue email precedenti restano crittografate finché non le sblocchi con un codice di recupero o con la password precedente.",
    send_reset_link: "Invia link di reimpostazione",
    print_codes: "Stampa",
    codes_copied: "Codici copiati.",
    i_saved_these_codes: "Ho salvato questi codici",
    recovered_account_address:
      "L'indirizzo del tuo account è {{address}}. Usa questo indirizzo per accedere.",
    review_security_title: "Controlla la tua sicurezza",
    review_security_desc:
      "La tua password è stata cambiata e il tuo account è stato recuperato.",
    review_devices_signed_out: "Gli altri dispositivi sono stati disconnessi.",
    review_two_step_off: "La verifica in due passaggi è disattivata.",
    review_turn_on: "Attiva",
    review_recovery_email_kept: "La tua email di recupero è ancora impostata.",
    review_no_recovery_email: "Nessuna email di recupero.",
    review_add: "Aggiungi",
    recovery_previous_password_placeholder: "Inserisci la password precedente",
    recovery_previous_password_body:
      "Le tue chiavi di crittografia sono ancora protette dalla password che usavi prima di questo ripristino. Per mantenere leggibile la tua posta, inserisci quella password precedente. Le tue chiavi restano le stesse e da ora sono protette dalla nuova password.",
    recovery_previous_password_required:
      "Inserisci la password precedente o seleziona Non la ricordo.",
    recovery_previous_password_incorrect:
      "Questa password non sblocca le tue chiavi di crittografia. Controllala e riprova.",
    recovery_previous_password_forgot: "Non la ricordo",
    recovery_previous_password_use: "Inserisci la password precedente",
    recovery_previous_password_skipped_warning:
      "Ricevi una nuova chiave di crittografia, quindi puoi leggere le email che ricevi da ora in poi. Le email precedenti restano bloccate finché non selezioni Recupera dati e inserisci la password precedente.",
    older_recovery_backup_title: "Usare questo backup di recupero?",
    older_recovery_backup_message:
      "Il backup di recupero sul server potrebbe essere meno recente dell'ultimo salvato su questo dispositivo. Può succedere se hai creato codici di recupero o reimpostato la password in una versione precedente dell'app. Se continui, tutti i tuoi dispositivi useranno le chiavi di questo backup e alcuni messaggi più recenti potrebbero non aprirsi. Se non l'hai fatto o hai dubbi, seleziona Annulla e contatta l'assistenza.",
    older_recovery_backup_confirm: "Usa questo backup",
    older_recovery_backup_refused:
      "Il backup di recupero sul server è meno recente dell'ultimo salvato su questo dispositivo. Contatta l'assistenza per ricevere aiuto.",
    review_keys_left_locked:
      "Il tuo account ha una nuova chiave di crittografia. Per leggere le email precedenti, seleziona Recupera dati nel banner e inserisci la password precedente.",
    review_codes_left: "Restano {{count}} codici di recupero.",
    review_codes_left_one: "Resta {{count}} codice di recupero.",
    review_codes_left_other: "Restano {{count}} codici di recupero.",
    import_mail_step_title: "Porta la tua posta con te",
    import_mail_step_desc:
      "Sposta i messaggi da un altro account in Aster. I file che carichi vengono crittografati sul tuo dispositivo, mentre la posta di un account collegato viene crittografata dai server di Aster prima di essere salvata.",
    import_mail_skip: "Inizia con una casella vuota",
    import_mail_privacy_note:
      "Puoi importare anche più tardi dalle Impostazioni.",
    password_reset_successful: "La tua password è stata reimpostata",
    account_recovered_sign_in:
      "Accedi con la nuova password. Dopo l'accesso puoi sbloccare le tue email precedenti con un codice di recupero o con la password precedente.",
    check_your_inbox: "Controlla la tua posta in arrivo",
    generating_encryption_keys: "Generazione chiavi di crittografia...",
    creating_identity_keypair: "Creazione coppia di chiavi di identità...",
    creating_signed_prekey: "Creazione prekey firmata...",
    generating_recovery_codes: "Generazione codici di recupero...",
    encrypting_key_vault: "Crittografia vault delle chiavi...",
    creating_recovery_backup: "Creazione backup di recupero...",
    preparing_pgp_key: "Preparazione chiave PGP...",
    creating_your_account: "Creazione del tuo account...",
    setup_taking_longer:
      "Sta richiedendo più tempo del solito. Tieni aperta questa pagina mentre il tuo account viene configurato.",
    by_continuing: "Continuando, accetti i nostri",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Nome visualizzato (opzionale)",
    compare_all_features: "Confronta tutte le funzionalità",
    encryption_keys_local:
      "Le tue chiavi private vengono cifrate con la tua password su questo dispositivo prima di essere archiviate, quindi Aster non può leggerle.",
    optional_backup_email_desc:
      "Aggiungi un'email di recupero da un altro provider. È opzionale ma consigliato per il recupero dell'account.",
    verification_email_sent_to_desc:
      "Abbiamo inviato un link di verifica a {{email}}. Clicca il link per verificare.",
    waiting_for_verification: "In attesa di verifica...",
    resend_verification_email: "Reinvia email di verifica",
    resend_in_seconds: "Reinvia tra {{seconds}}s",
    skip_verification: "Salta la verifica",
    abuse_flagged_message:
      "Il nostro sistema di sicurezza ha bloccato per ora le nuove iscrizioni da questa rete. Se pensi che si tratti di un errore, contatta hello@aster.me.",
    abuse_blocked_device:
      "Questo dispositivo ha già creato il numero massimo di account Aster. Se le sembra un errore, scriva a hello@aster.me indicando il numero di riferimento.",
    abuse_blocked_network:
      "Il nostro sistema di sicurezza ha sospeso per ora le nuove iscrizioni da questa rete. Riprova più tardi, passa a un'altra rete o disattiva la VPN. Se pensi che si tratti di un errore, contatta hello@aster.me.",
    abuse_blocked_proof:
      "Il browser non ha completato il controllo di sicurezza. Aggiorna l'app o ricarica la pagina, poi riprova. Se il problema continua, contatta hello@aster.me.",
    abuse_blocked_risk:
      "Il nostro sistema di sicurezza non è riuscito a verificare questa iscrizione. Per farla esaminare, scriva a hello@aster.me indicando il numero di riferimento.",
    abuse_block_reference: "Riferimento: {{reference}}",
    install_limit_title:
      "Hai raggiunto il limite di account su questo dispositivo",
    install_limit_body:
      "Ogni dispositivo può creare un numero stabilito di account gratuiti, e questo lo ha raggiunto. Per continuare, accedi a un account che hai già oppure aggiorna il piano di uno dei tuoi account per aggiungerne altri.",
    install_limit_sign_in: "Accedi",
    install_limit_upgrade: "Aggiorna",
    setup_address_available: "Questo indirizzo è disponibile",
    setup_address_taken: "Questo indirizzo è già in uso",
    setup_alias_available: "Questo alias è disponibile",
    setup_alias_taken: "Questo alias è già in uso",
    setup_name_label: "Nome visualizzato",
    setup_source_title: "Vuoi importare la tua vecchia posta?",
    setup_source_question: "Puoi portare con te la tua vecchia posta in Aster.",
    setup_source_other: "Altro",
    setup_source_new: "Preferisco iniziare da zero",
    setup_source_old_placeholder: "nome@example.com",
    setup_source_old_address: "Il tuo vecchio indirizzo email",
    setup_source_private: "La verifica avviene sul tuo dispositivo.",
    setup_guide_skip: "So già come fare",
    setup_guide_show: "Mostrami come fare",
    setup_guide_open: "Apri {{provider}}",
    setup_guide_next: "Avanti",
    setup_guide_step: "Passaggio {{current}} di {{total}}",
    setup_guide_two_title: "Attiva la verifica in due passaggi",
    setup_guide_two_body: "Google la richiede prima di consentire ad Aster di copiare la tua posta. Se è già attiva, seleziona Avanti.",
    setup_guide_sign_in: "Accedi a {{provider}}",
    setup_guide_two_select: "Seleziona Attiva la verifica in due passaggi",
    setup_guide_two_return: "Segui i passaggi, poi torna qui",
    setup_guide_code_title: "Ottieni un codice da {{provider}}",
    setup_guide_code_body: "Il codice si chiama password per l'app. Consente ad Aster di copiare la tua posta senza la tua vera password.",
    setup_guide_gmail_create: "Scrivi Aster come nome dell'app, poi seleziona Crea",
    setup_guide_yahoo_create: "In Connessioni esterne, seleziona Crea password per l'app",
    setup_guide_yahoo_generate: "Scrivi Aster, poi seleziona Genera password",
    setup_guide_icloud_open: "Seleziona Password specifiche per le app",
    setup_guide_icloud_generate: "Seleziona Genera una password specifica per le app, poi scrivi Aster",
    setup_guide_copy: "Copia il codice",
    setup_guide_example: "È simile a “{{example}}”",
    setup_guide_missing: "Non lo trovi? Il tuo account potrebbe non consentire le password per le app. Puoi usare un file di posta.",
    setup_guide_export_title: "Scarica la tua posta da {{provider}}",
    setup_guide_export_body: "Per questa parte ti serve un computer.",
    setup_guide_proton_get: "Scarica lo strumento di esportazione di Proton Mail e aprilo",
    setup_guide_proton_run: "Accedi, digita B e premi Invio, poi digita yes e premi Invio",
    setup_guide_proton_files: "Al termine, importa i file EML in Aster su quel computer",
    setup_guide_proton_button: "Scarica lo strumento",
    setup_guide_other_find: "Nelle impostazioni della tua vecchia email, cerca Esporta o Scarica",
    setup_guide_other_format: "Se puoi scegliere un formato, seleziona MBOX o EML",
    setup_guide_other_choose: "Al termine del download, scegli il file qui",
    setup_guide_outlook_body: "Accedi a Microsoft, poi seleziona Accetta. Aster copia le tue vecchie email.",
    setup_bring_title: "Trasferisci le tue vecchie email",
    setup_bring_old_provider: "il tuo vecchio provider",
    setup_bring_sign_in: "Accedi con {{provider}}",
    setup_bring_sign_in_body: "Copia le tue vecchie email da {{provider}} ad Aster.",
    setup_bring_file: "Scegli un file di posta",
    setup_bring_file_body: "Carica un’esportazione della posta (file MBOX o EML) da {{provider}}.",
    setup_bring_started: "L’importazione è iniziata. Continuerà in background.",
    setup_bring_storage: "Hai {{total}} GB di posta. Arrivano prima i 10 GB più recenti. Passa a un piano superiore per importare gli altri {{rest}} GB.",
    setup_bring_see_plans: "Vedi i piani",
    setup_bring_not_now: "Non ora",
    setup_bring_change: "Scegli un altro provider",
    setup_import_progress: "Importazione di {{done}} email su {{total}}",
    setup_bring_email: "Il tuo indirizzo {{provider}}",
    setup_bring_password_hint: "La tua password abituale non funziona qui.",
    setup_bring_connect: "Collega {{provider}}",
    setup_bring_limit:
      "Il tuo piano non include un altro account collegato. Puoi scegliere un file di posta.",
    setup_bring_sign_in_failed: "Impossibile collegare il tuo account. Riprova.",
    setup_bring_password_refused:
      "Questa password non è stata accettata. Crea una password per l'app e incollala qui.",
    setup_bring_failed: "Connessione non riuscita. Controlla l’indirizzo e la password per l’app, poi riprova.",
    setup_bring_popup: "Il browser ha bloccato la finestra di accesso. Consenti i popup, poi riprova.",
    setup_import_starting: "Avvio dell’importazione",
    setup_import_done: "La tua importazione è completata",
    setup_mode_title: "Quali email vuoi da {{provider}}?",
    setup_mode_all: "Tutta la mia posta",
    setup_mode_all_tip: "Le vecchie email e quelle nuove.",
    setup_mode_new: "Solo la nuova posta",
    setup_mode_new_tip: "Le email che arrivano da ora in poi.",
    setup_mode_done: "{{provider}} è connesso",
    setup_import_failed: "L’importazione si è interrotta. Collegati di nuovo per riavviarla.",
    setup_mail_title: "Configura la tua posta",
    setup_stage_keys: "Creazione delle chiavi di crittografia",
    setup_stage_lock: "Protezione delle chiavi con la tua password",
    setup_stage_inbox: "Configurazione della posta in arrivo",
    setup_mail_subtitle: "Queste sono le impostazioni consigliate. Cambia quelle che vuoi.",
    setup_mail_images: "Blocca le immagini remote",
    setup_mail_images_tip: "I mittenti non sanno quando apri la loro email.",
    setup_mail_notify: "Notifiche",
    setup_mail_notify_tip: "Scopri quando arriva nuova posta.",
    setup_mail_conversation: "Vista conversazione",
    setup_mail_conversation_tip: "Le risposte restano raggruppate con la prima email.",
    setup_mail_undo: "Annulla invio",
    setup_mail_undo_tip: "Rimedia a un errore dopo l’invio.",
    setup_mail_seconds: "{{count}} s",
    setup_mail_signature: "Firma",
    setup_mail_signature_tip: "Aggiungi una firma alla fine di ogni email che invii.",
    setup_mail_two_factor: "Accesso in due passaggi",
    setup_mail_two_factor_tip: "Chiede un codice quando accedi.",
    setup_mail_two_factor_now: "Configura ora",
    setup_alias_title: "I tuoi alias",
    setup_alias_count: "{{used}} di {{limit}} in uso",
    setup_alias_help: "Un alias è un indirizzo separato per negozi e siti.",
    setup_alias_own: "Crea il tuo",
    setup_mail_later: "Puoi modificare queste opzioni in qualsiasi momento nelle Impostazioni.",
    setup_mail_continue: "Usa queste impostazioni",
    onboarding_address_label: "Il tuo indirizzo Aster",
    onboarding_address_subtitle:
      "Scegli il tuo indirizzo. Un unico account Aster per tutti i servizi Aster.",
    install_limit_sign_in_desc: "Usa un account che hai già.",
    install_limit_upgrade_desc:
      "I piani a pagamento ti permettono di creare più account su questo dispositivo. Accedi, poi scegli un piano.",
    sign_up_temporarily_unavailable:
      "L'iscrizione è temporaneamente non disponibile. Riprovi tra qualche minuto.",
    account_created_sign_in_pending:
      "Il suo account è pronto, ma non ha ancora effettuato l'accesso. Salvi i codici di recupero, poi continui per accedere.",
    contact_support: "contattare l'assistenza",
    recovery_email_verified: "Email di recupero verificata",
    recovery_email_verified_desc:
      "La tua email di recupero è verificata e collegata al tuo account.",
    verification_failed: "Impossibile verificare la tua email.",
    verification_failed_desc:
      "Questo link è scaduto o non è più valido. Invia una nuova email di verifica dalle impostazioni del tuo account.",
    go_to_inbox: "Vai alla posta in arrivo",
    end_to_end_encrypted: "Crittografia end-to-end",
    browser_login_title: "Accedi con il browser",
    browser_login_desc:
      "Apri Aster Mail nel tuo browser, vai in Impostazioni e inserisci questo codice per collegare il tuo telefono.",
    browser_login_expires_in: "Scade tra ",
    browser_login_generate_new: "Genera nuovo codice",
    browser_login_sign_in_password: "Accedi con la password invece",
    log_in: "Accedi",
    welcome_subtitle:
      "Email moderna, crittografata per te e illeggibile per tutti gli altri.",
    recovery_email_required_notice:
      "L'email di recupero è necessaria per prevenire lo spam.",
    email_copied: "Email copiata",
    device_code_copy: "Copia codice",
    device_code_expired: "Questo codice è scaduto.",
    device_code_expired_description:
      "Questo codice è scaduto. Ottienine uno nuovo dalla tua app desktop.",
    device_code_expires_in: "Scade tra",
    device_code_get_new: "Ottieni nuovo codice",
    device_code_for_account:
      "Per accedere a {{email}}, approva questo codice da quell'account. Se lo approvi da un altro account, accedi invece a quell'altro account.",
    device_code_any_account:
      "Con questo codice accedi all'account da cui lo approvi.",
    device_code_instruction:
      "Inserisci questo codice su app.astermail.org/link-device per collegare il tuo account.",
    device_code_open_browser: "Apri browser",
    device_code_title: "Collega questo dispositivo",
    device_code_waiting: "In attesa di conferma",
    last_updated: "Ultimo aggiornamento: {{date}}",
    link_device_cancel: "Annulla",
    link_device_code_placeholder: "XXXX-XXXX",
    link_device_confirm_button: "Collega dispositivo",
    link_device_confirm_prompt:
      "Vuoi collegare questo dispositivo al tuo account?",
    link_device_confirming: "Collegamento dispositivo...",
    link_device_desktop: "Nuovo dispositivo",
    link_device_extension: "Estensione del browser",
    link_device_extension_grant_notice:
      "Il collegamento dà ad Aster Companion su {{device}} accesso agli indirizzi e agli alias di {{email}}, così può inserirli nei siti web e creare nuovi alias.",
    device_fingerprint: "Impronta digitale del dispositivo",
    device_fingerprint_copy: "Copia impronta digitale del dispositivo",
    link_device_grant_notice:
      "Il collegamento dà all'app su {{device}} accesso completo a {{email}}, inclusi la tua posta e le tue chiavi di crittografia.",
    link_device_own_device_warning:
      "Continua solo se hai avviato questa operazione in un'app Aster sul tuo dispositivo. Se questo codice ti è stato dato da un'altra persona, non collegare il dispositivo.",
    link_device_fingerprint_enter:
      "Inserisci l'impronta digitale del dispositivo mostrata nell'app che stai collegando. Alcune app la chiamano codice di verifica.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Non corrisponde al dispositivo di questo codice di collegamento. Confronta ogni carattere con l'app che stai collegando, poi riprova. Se continua a non corrispondere, non collegare il dispositivo.",
    link_device_fingerprint_link_mismatch:
      "Il link che ha aperto questa pagina appartiene a un dispositivo diverso da quello di questo codice di collegamento, quindi non puoi collegare il dispositivo qui. Ottieni un nuovo codice nell'app che stai collegando, poi riprova.",
    link_device_update_required:
      "Aggiorna Aster sul dispositivo da collegare e riprova.",
    link_device_update_desktop:
      "Se l'app non la mostra, scegli Verifica questo dispositivo nell'app. Se l'app non ha questa opzione, aggiornala e riprova.",
    device_code_fingerprint_required_hint:
      "Il browser chiede questa impronta digitale del dispositivo prima di collegare il dispositivo.",
    device_code_verify_toggle: "Verifica questo dispositivo",
    link_device_fingerprint_hint:
      "Inserisci il codice di verifica mostrato sul nuovo dispositivo. Nell'app desktop, seleziona Verifica questo dispositivo per visualizzarlo.",
    link_device_fingerprint_incomplete:
      "Per collegare il dispositivo, inserisci il codice di verifica completo del nuovo dispositivo.",
    device_code_fingerprint_hint:
      "Per collegare questo dispositivo, inserisci questo codice sul dispositivo su cui hai già effettuato l'accesso.",
    link_device_change_account: "Cambia account",
    link_device_choose_account: "Scegli un account",
    link_device_choose_account_description:
      "Per collegare un nuovo dispositivo",
    link_device_choose_account_note:
      "Le tue chiavi di crittografia restano crittografate mentre passano da un dispositivo all'altro.",
    link_device_use_another_account: "Usa un altro account",
    link_device_use_this_account: "Usa questo account",
    link_device_other_accounts: "Passa a un altro account",
    link_device_enter_code:
      "Inserisci il codice di collegamento mostrato nell'app che stai collegando.",
    link_device_expired_code:
      "Questo codice è scaduto o non corrisponde. Usa il codice attuale dell'app che stai collegando.",
    link_device_failed:
      "Impossibile collegare il dispositivo. Ricomincia e riprova. Il tuo account non è cambiato.",
    link_device_invalid_code:
      "Un codice di collegamento è lungo 8 caratteri. Controlla il codice e riprova.",
    hub_accounts_or_password: "Oppure accedi con la tua password",
    hub_account_password_required: "Password obbligatoria",
    hub_account_link_failed:
      "Per continuare con questo account, inserisci la sua password.",
    link_device_success: "Dispositivo collegato",
    link_proof_title: "Inserisci il codice dell'altro dispositivo",
    link_proof_description:
      "Dopo l'approvazione di questo dispositivo, l'altro dispositivo mostra un codice di 16 caratteri. Inseriscilo qui per confermare che le chiavi del tuo account provengono da quel dispositivo.",
    link_proof_label: "Codice di conferma",
    link_proof_mismatch:
      "Il codice non corrisponde. Confrontalo con quello dell'altro dispositivo e riprova. Se continua a non corrispondere, seleziona Ottieni nuovo codice per ricominciare.",
    link_proof_none: "L'altro dispositivo non ha mostrato un codice",
    link_proof_skip_title: "Continuare senza codice?",
    link_proof_skip_description:
      "Le versioni precedenti di Aster Mail non mostrano un codice. Senza codice, questa app non può confermare che le chiavi del tuo account provengono dall'altro dispositivo. Non continuare se l'altro dispositivo ha mostrato un errore o un codice, ha indicato che il nuovo dispositivo completa l'accesso da solo o usa la versione più recente di Aster Mail. Torna invece indietro e seleziona Ottieni nuovo codice.",
    link_proof_opened_hint:
      "Se l'altro dispositivo non ha mostrato un codice, seleziona Ottieni nuovo codice. Poi digita tu il nuovo codice sull'altro dispositivo, senza aprire il browser da questa app.",
    link_proof_skip_confirm: "Continua senza codice",
    link_proof_approver_hint:
      "Se il nuovo dispositivo chiede un codice, inserisci questo. Se non lo chiede, il codice non ti serve. Tieni aperta questa pagina finché il nuovo dispositivo non ha completato l'accesso.",
    link_proof_approver_failed:
      "Se il nuovo dispositivo chiede un codice, non continuare su quel dispositivo. Seleziona Ottieni nuovo codice sul nuovo dispositivo, quindi collegalo di nuovo.",
    link_proof_automatic:
      "Il nuovo dispositivo completa l'accesso da solo. Se chiede un codice, seleziona Ottieni nuovo codice su quel dispositivo e ricomincia.",
    link_device_success_description:
      "Il tuo dispositivo è ora collegato. Puoi chiudere questa scheda.",
    link_device_title: "Collega dispositivo",
    link_keys_locked_title: "Il tuo portachiavi è bloccato",
    link_keys_locked_description:
      "Aster Mail conserva le chiavi di questo dispositivo nel portachiavi di sistema e non riesce ad aprirlo. Sblocca il portachiavi, poi riprova.",
    link_device_again: "Collega di nuovo questo dispositivo",
    link_keys_no_keyring_title: "Nessun portachiavi disponibile",
    link_keys_no_keyring_description:
      "Aster Mail ha bisogno di un portachiavi di sistema per proteggere le chiavi di questo dispositivo e non riesce a salvarvi. Assicurati che un portachiavi sia configurato e sbloccato, poi riprova. Su Linux, usa GNOME Keyring, KWallet o KeePassXC con Secret Service attivo.",
    link_keys_failed_title: "Le chiavi di questo dispositivo non sono pronte",
    link_keys_failed_description:
      "Aster Mail non riesce a preparare le chiavi necessarie per collegare questo dispositivo. Riprova e, se succede ancora, contatta l'assistenza indicando il riferimento qui sotto.",
    link_code_offline_title: "Impossibile raggiungere Aster Mail",
    link_code_offline_description:
      "Questo dispositivo non riesce a connettersi per ottenere un codice di collegamento. Controlla la connessione a Internet, poi riprova.",
    link_code_rate_limited_title: "Troppi tentativi",
    link_code_rate_limited_description: "Attendi un minuto, poi riprova.",
    link_code_failed_title: "Impossibile ottenere un codice di collegamento",
    link_code_failed_description:
      "Aster Mail non riesce a creare un codice per questo dispositivo in questo momento. Riprova e, se succede ancora, contatta l'assistenza indicando il riferimento qui sotto.",
    link_device_try_again: "Non ha funzionato. Ricomincia e riprova.",
    link_device_verify_button: "Continua",
    pair_device_cancel: "Annulla",
    pair_device_failed:
      "Impossibile completare l'associazione. Ricomincia dalla tua app desktop. Il tuo account non è cambiato.",
    plan_continue_as_free: "Continua come gratuito",
    academic_offer_sent:
      "Link di verifica inviato a {{ email }}. Dopo il clic, il codice apparirà nelle Impostazioni, sezione Fatturazione.",
    academic_offer_headline: "Studente o giornalista?",
    academic_offer_subline:
      "30% di sconto su Star, Nova e Supernova per un anno. Studenti: inserisci la tua email universitaria e ti inviamo un link di verifica.",
    academic_offer_cta: "Inviami il link di verifica",
    academic_offer_not_now: "Non ora",
    academic_offer_journalist_link: "Sono un giornalista",
    academic_offer_student_link: "Sono uno studente",
    academic_offer_sent_title: "Controlla la tua casella",
    academic_offer_continue: "Continua",
    academic_offer_j_step1: "Completa la creazione dell'account",
    academic_offer_j_step2:
      "Scrivi a hello@astermail.org con tesserino stampa, pagina dello staff o link ai tuoi articoli",
    academic_offer_j_step3:
      "Il tuo codice del 30% apparirà nelle Impostazioni, sezione Fatturazione",
    plan_footer_reassurance:
      "Tutti i piani includono crittografia zero-access, nessuna pubblicità e una garanzia di rimborso di 30 giorni. Modifica o annulla in qualsiasi momento.",
    plan_duo_description:
      "Spazio di archiviazione cifrato condiviso e un'unica fattura per due persone.",
    plan_family_description:
      "Spazio di archiviazione cifrato condiviso e un'unica fattura per un massimo di 6 persone.",
    plan_starter_description:
      "Più spazio di archiviazione e alias per l'uso personale quotidiano.",
    plan_pro_description:
      "Ampio spazio di archiviazione e alias per utenti esperti.",
    plan_loading: "Caricamento piani...",
    plan_nova_description:
      "Più spazio, domini personalizzati e alias illimitati.",
    plan_recommended: "Consigliato",
    plan_select: "Seleziona",
    plan_selection_subtitle:
      "Scegli il piano più adatto a te. Puoi cambiare o annullare in qualsiasi momento.",
    plan_selection_title: "Scegli il tuo piano",
    plan_star_description:
      "Più spazio, più alias e fino a 5 domini personalizzati.",
    plan_supernova_description:
      "Spazio massimo, tutto illimitato e supporto dedicato.",
    plan_view_full_features: "Visualizza elenco completo funzionalità",
    passkey_sign_in: "Accedi con passkey",
    trust_this_device_30_days:
      "Considera affidabile questo dispositivo per 30 giorni",
    use_another_method: "Usa un altro metodo di verifica",
    username_taken_during_signup:
      "Questo indirizzo è stato preso mentre ti stavi registrando. Scegli un altro nome utente per continuare.",
    username_check_rate_limited:
      "Hai controllato troppi indirizzi. Riprova più tardi.",
    username_in_use: "Questo nome utente è già in uso. Provane un altro.",
    verification_success_desc:
      "La tua email di recupero è stata verificata. Puoi chiudere questa scheda e tornare all'altra finestra.",
    verification_success_title: "Email verificata",
    webauthn_not_supported:
      "Questo browser non supporta le chiavi di sicurezza. Prova con un altro browser o accedi con la password.",
    close_this_tab: "Chiudi questa scheda",
    backup_email_placeholder: "backup@email.com",
    remove_photo: "Rimuovi foto",
    captcha_load_failed:
      "Impossibile caricare il controllo di sicurezza. Controlla la connessione o un eventuale blocco contenuti, poi riprova.",
    academic_verified_signin_note:
      "Stato di studente verificato. Accedi e lo sconto del 30% verrà applicato al pagamento.",
    academic_failed_signin_note:
      "Il link di verifica è scaduto o è già stato usato. Accedi e richiedine uno nuovo nelle impostazioni di Fatturazione.",
    link_device_upgrade_required_toast:
      "Per collegare un dispositivo Bridge serve il piano Star o superiore. Passa a un piano superiore per continuare.",
    link_device_upgrade_title:
      "Passa a un piano superiore per collegare questo dispositivo",
    link_device_upgrade_description:
      "Per collegare un Bridge desktop al tuo account serve il piano Star o superiore. Scegli un piano qui sotto e il dispositivo verrà collegato dopo il pagamento.",
    link_device_already_linked:
      "Questo dispositivo è già collegato a un altro account. Scollegalo prima da lì, poi riprova.",
    link_device_rate_limited:
      "Troppi tentativi. Attendi circa un minuto e riprova.",
    link_device_account_suspended:
      "Questo account è sospeso, quindi al momento non è possibile collegare nuovi dispositivi. Per risolvere, contatta l'assistenza.",
    link_device_step_up_canceled:
      "Hai chiuso la verifica dell’identità, quindi il dispositivo non è ancora collegato. Per collegarlo, seleziona di nuovo Collega dispositivo.",
    plan_academic_discount_note:
      "Lo sconto del 30% viene applicato automaticamente al pagamento appena la tua e-mail è verificata.",
    plan_referral_discount_note:
      "Lo sconto per l’invito viene applicato automaticamente al pagamento.",
    plan_referral_discount_percent_note:
      "Lo sconto per l’invito del {{percent}}% è già applicato qui sotto.",
    academic_verified_title: "Verifica completata",
    academic_verified_body:
      "Il tuo sconto studenti del 30% è confermato. Apertura dei piani in corso...",
    academic_verified_continue: "Scegli il tuo piano",
    academic_offer_sending_title: "Invio del link di verifica",
    academic_offer_sending_body:
      "Stiamo inviando un link di verifica per lo sconto del 30% a {{ email }}.",
    offer_welcome_badge_student: "30% di sconto studenti",
    offer_welcome_badge_journalist: "30% di sconto per giornalisti",
    offer_welcome_headline: "Ottieni il tuo 30% di sconto",
    offer_welcome_subline_student:
      "Crea il tuo account gratuito, poi verifica la tua e-mail da studente per ottenere il 30% di sconto su qualsiasi piano a pagamento per 12 mesi.",
    offer_welcome_subline_journalist:
      "Crea il tuo account gratuito, poi verifica le tue credenziali da giornalista per ottenere il 30% di sconto su qualsiasi piano a pagamento per 12 mesi.",
  },
  passkeys: {
    window_prompt_title: "Continua in una nuova finestra",
    window_prompt_message:
      "Questo browser non può usare la tua passkey in questa pagina. Per terminare, continua in una finestra di Aster Mail su app.astermail.org.",
    relay_title: "Conferma con la passkey",
    relay_body:
      "{{app}} ti chiede di confermare con la tua passkey o chiave di sicurezza. Continua solo se hai avviato questa operazione in {{app}}.",
    relay_unavailable:
      "Per usare la passkey, apri questa finestra da un'app Aster. Puoi chiudere questa finestra.",
    relay_done: "Puoi chiudere questa finestra.",
    passkey_setup_cancelled: "Configurazione della passkey annullata.",
    security_key_not_found:
      "L'autenticazione è stata annullata oppure su questo dispositivo non è disponibile alcun autenticatore.",
    no_platform_authenticator:
      "Windows Hello non è configurato su questo dispositivo. Vai a Impostazioni Windows > Account > Opzioni di accesso per aggiungere un PIN, un'impronta digitale o il riconoscimento facciale.",
    saved_to_password_manager:
      "Passkey salvata nel tuo gestore di password. Per usare invece Windows Hello, chiudi la finestra del gestore di password quando appare.",
    passkey_hint:
      "Usa Windows Hello, Face ID o Touch ID. Se si apre il tuo gestore di password, puoi salvarla lì oppure mettere in pausa l'estensione per usare Windows Hello direttamente.",
    security_key_hint:
      "Aggiunge un secondo fattore tramite Windows Hello, un YubiKey o il tuo gestore di password.",
    section_title: "Passkey e chiavi di sicurezza",
    section_description:
      "Usa le passkey per accedere in modo rapido e sicuro con la biometria o il codice del tuo dispositivo. Le chiavi di sicurezza usano l’autenticatore del dispositivo come secondo fattore.",
    add_passkey: "Aggiungi passkey",
    add_security_key: "Aggiungi chiave di sicurezza",
    no_passkeys: "Nessuna passkey o chiave di sicurezza registrata",
    passkey_badge: "Passkey",
    security_key_badge: "Chiave di sicurezza",
    registered: "Aggiunta",
    last_used: "Ultimo utilizzo",
    never_used: "Mai usata",
    remove: "Rimuovi",
    delete_passkey_title: "Eliminare il passkey?",
    delete_passkey_description:
      '"{{name}}" verrà rimosso dal tuo account. Non potrai più usarlo per accedere.',
    delete_security_key_title: "Eliminare la chiave di sicurezza?",
    other_devices_signed_out:
      "Aster ti ha disconnesso dagli altri dispositivi. Per usarli di nuovo, accedi e conferma con la tua chiave di sicurezza.",
    remove_last_key_step_up_title: "Rimuovere l'ultima chiave di sicurezza?",
    remove_last_key_step_up_description:
      "Questo è l'ultimo secondo fattore del tuo account. Per rimuoverlo, inserisci la tua password.",
    delete_security_key_description:
      '"{{name}}" verrà rimossa dal tuo account. Non funzionerà più come secondo fattore.',
    removed: "Passkey rimossa",
    register_success: "Passkey registrata",
    registering: "Registrazione…",
    not_supported:
      "Il tuo browser non supporta le passkey. Prova con un browser recente come Chrome, Safari o Firefox.",
    sign_in_with_passkey: "Accedi con una passkey",
    authenticating: "Autenticazione…",
    vault_needs_password:
      "Inserisci la tua password per decifrare la cassaforte per la prima volta.",
    unnamed_passkey: "Passkey",
    unnamed_security_key: "Chiave di sicurezza",
    rename: "Rinomina",
    rename_saved: "Nome aggiornato",
    rename_unavailable:
      "Il nome non è stato modificato perché al momento non è possibile cambiarlo. Riprova più tardi.",
    name_not_saved:
      "La chiave è stata aggiunta, ma il suo nome non è stato salvato. Puoi assegnarle un nome più tardi, quando sarà possibile modificarlo.",
  },
  errors: {
    sending_limited: "L'invio è limitato",
    sending_limited_body: "Abbiamo limitato l'invio da questo account mentre esaminiamo alcune attività insolite. Puoi comunque leggere, cercare ed esportare tutta la tua posta.",
    sending_limited_body_verify: "Abbiamo limitato l'invio da questo account mentre esaminiamo alcune attività insolite. Puoi comunque leggere, cercare ed esportare tutta la tua posta. Il passaggio a un piano a pagamento verifica il tuo account e riattiva l'invio.",
    sending_limited_verify_action: "Aggiorna per verificare",
    alias_removed_for_safety: "Rimosso per sicurezza",
    alias_removed_for_safety_body: "Questo alias è stato rimosso perché sembrava poter essere usato per spacciarsi per qualcun altro.",
    alias_sending_disabled: "L'invio da questo alias è disattivato. Per inviare da questo alias, attiva prima l'invio.",
    auth_salt_collision:
      "L'accesso è stato interrotto perché il server ha inviato un valore non sicuro, quindi non è stato sbloccato nulla. Contatta l'assistenza prima di riprovare.",
    legacy_login_salt_new_device:
      "Per completare un aggiornamento di sicurezza del tuo account, accedi da un dispositivo che hai già usato con Aster. Se non puoi, reimposta la password con la tua chiave di recupero.",
    upload_too_large:
      "Il caricamento è troppo grande. Per continuare, rimuova o riduca un file e riprovi.",
    failed_remove_reaction: "Impossibile rimuovere la reazione. Riprova.",
    cannot_react_own_message: "Non puoi reagire al tuo messaggio.",
    cannot_react_draft:
      "Non puoi reagire a una bozza o a un messaggio programmato.",
    cannot_react_spam_or_trash:
      "Non puoi reagire ai messaggi in Spam o Cestino.",
    cannot_react_reply_to:
      "Non puoi reagire a un messaggio con un indirizzo di risposta.",
    cannot_react_too_many_recipients:
      "Non puoi reagire a un messaggio con più di 20 destinatari.",
    cannot_react_bcc: "Non puoi reagire a un messaggio in cui eri in Ccn.",
    cannot_react_too_many_emojis:
      "Questo messaggio ha già il numero massimo di reazioni.",
    cannot_react_limit:
      "Puoi aggiungere fino a due reazioni a un messaggio. Per aggiungerne un'altra, rimuovi una delle tue.",
    cannot_react_no_recipient:
      "Questo messaggio non ha un mittente a cui inviare la reazione.",
    cannot_react_require_encryption:
      "Quando Richiedi crittografia è attivo, non puoi reagire ai messaggi di persone esterne ad Aster.",
    failed_send_reaction: "Impossibile inviare la reazione. Riprova.",
    reactions_disabled: "Le reazioni sono disattivate nelle tue impostazioni.",
    pending_email_verification:
      "Controlla la tua email e fai clic sul link di verifica per attivare questo account.",
    generic: "Si è verificato un errore. Riprova.",
    network:
      "Impossibile raggiungere il server. Controlla la connessione e riprova.",
    unauthorized:
      "Non hai l'autorizzazione per farlo. Se pensi che si tratti di un errore, contatta il tuo amministratore.",
    not_found:
      "Impossibile trovare questo elemento. Potrebbe essere stato spostato o rimosso.",
    validation: "Controlla i campi evidenziati e riprova.",
    server:
      "Si è verificato un errore da parte nostra. Riprova tra un momento.",
    timeout: "La richiesta è scaduta. Controlla la connessione e riprova.",
    rate_limit:
      "Stai ripetendo questa azione troppo spesso. Attendi un momento e riprova.",
    invalid_credentials:
      "Email o password errati. Riprova o reimposta la password su astermail.org/reset.",
    invalid_credentials_new_domain:
      "Email o password errati. Se non sei ancora passato a @aster.me, accedi con il tuo indirizzo @astermail.org o @aster.cx.",
    session_expired:
      "La tua sessione è terminata. Accedi di nuovo per continuare. I tuoi dati e le tue bozze sono salvati sul server.",
    try_again: "Riprova.",
    sign_in_domain_unsupported:
      "Acceda con l'indirizzo astermail.org o aster.cx con cui si è registrato. Gli indirizzi sul suo dominio portano allo stesso account.",
    sign_in_domain_unsupported_new_domain:
      "Acceda con l'indirizzo aster.me, astermail.org o aster.cx con cui si è registrato. Gli indirizzi sul suo dominio portano allo stesso account.",
    invalid_username: "Inserisci un nome utente tra 3 e 40 caratteri.",
    enter_password: "Per continuare, inserisci la tua password.",
    password_too_long: "Questa password è troppo lunga. Usane una più corta.",
    account_not_found:
      "Impossibile trovare un account con questo nome. Controlla l'ortografia o reimposta la password su astermail.org/reset.",
    login_failed:
      "Impossibile completare l'accesso. Riprova. Il tuo account non è bloccato.",
    decrypt_failed:
      "Questa password non ha sbloccato le tue chiavi su questo dispositivo. Riprova. Se il problema continua, usa un codice di recupero su astermail.org/reset. I tuoi dati sul server non sono cambiati.",
    send_limit_reached:
      "Hai raggiunto il limite di invio giornaliero. Riprova tra {{time}}. La bozza è salvata.",
    ip_blocked:
      "Troppi tentativi di accesso non riusciti. Attendi {{time}} e riprova. Il tuo account non è bloccato.",
    an_error_occurred: "Si è verificato un errore. Riprova.",
    failed_to_block_sender: "Impossibile bloccare questo mittente. Riprova.",
    failed_to_snooze:
      "Impossibile posticipare questa email. Riprova. È ancora nella posta in arrivo.",
    ghost_alias_not_found:
      "Impossibile trovare l'alias Ghost di questa conversazione.",
    failed_to_resolve_ghost_alias:
      "Impossibile caricare l'alias Ghost di questa conversazione. Riprova.",
    ghost_alias_rate_limit:
      "Hai usato tutti i tuoi alias Ghost per questo mese. Per averne altri, passa a un piano superiore o attendi il ripristino mensile.",
    ghost_alias_already_exists: "Ha già questo ghost alias sul suo account.",
    failed_to_create_ghost_alias:
      "Impossibile salvare questo alias Ghost. Riprova. Gli altri alias non sono cambiati.",
    ghost_expiry_extend_only:
      "Puoi solo prolungare la scadenza di un alias Ghost, non accorciarla.",
    ghost_expiry_update_failed: "Impossibile aggiornare la scadenza. Riprova.",
    failed_to_activate_ghost_mode:
      "Impossibile attivare la modalità Ghost. Riprova.",
    wrong_vault_password:
      "Quella password non ha sbloccato le tue chiavi su questo dispositivo. Riprova. Se continua a non funzionare, usa un codice di recupero su astermail.org/reset. I tuoi dati sul server restano invariati.",
    vault_tampered:
      "I dati cifrati su questo dispositivo non corrispondono a quanto previsto da Aster, e questo può indicare una manomissione. Per verificare, vai in Impostazioni > Sicurezza. Se l'avviso ricompare, contatta hello@astermail.org. I tuoi dati sul server non sono cambiati.",
    vault_version_drift:
      "Aster sta aggiornando la tua memoria cifrata da una versione precedente. I tuoi dati sono al sicuro e questa operazione avviene una sola volta.",
    vault_missing_key:
      "Impossibile trovare la chiave del dispositivo necessaria per leggere questa memoria. Per collegare di nuovo questo dispositivo, esci e accedi di nuovo. I tuoi dati sul server non sono cambiati.",
    wrong_folder_password:
      "Password della cartella errata. Riprova. La cartella resta bloccata.",
    folder_password_wait:
      "Troppi tentativi con la password della cartella. Attendi {{time}} e riprova.",
    wrong_external_account_password:
      "La password del tuo account esterno non corrisponde. Controllala in Impostazioni, poi riprova. La connessione salvata non è cambiata.",
    decrypt_wrong_key:
      "Questo dispositivo non ha la chiave giusta per leggere questa email. Esci e accedi di nuovo. La tua email è al sicuro sul server.",
    decrypt_corrupt_ciphertext:
      "Questa email è sul server, ma si è danneggiata durante il download. Aggiorna e riprova. Se il problema continua, contatta hello@astermail.org.",
    decrypt_sender_error:
      "Il mittente ha cifrato questa email in un formato che Aster non può leggere. Chiedigli di inviarla di nuovo. Le tue altre email non sono interessate.",
    metadata_undecryptable_change:
      "Questo dispositivo non riesce ad aprire i dettagli di questo messaggio, quindi la sua modifica non viene salvata. Per ricaricare le sue chiavi, si disconnetta e acceda di nuovo. Il suo messaggio sul server resta invariato.",
    no_unsubscribe_method:
      "Questo mittente non ha incluso un'intestazione di annullamento iscrizione. Per annullare l'iscrizione, usa il link nell'email oppure contrassegnala come spam.",
    invalid_unsubscribe_address:
      "L'indirizzo di annullamento iscrizione di questo mittente non è valido. Per annullare l'iscrizione, usa il link nell'email.",
    tor_unsupported_platform:
      "Tor non è disponibile in Aster Mail. Per usare Tor, apri Aster Mail in Tor Browser.",
    tor_native_only:
      "Tor non è disponibile in Aster Mail. Per usare Tor, apri Aster Mail in Tor Browser.",
    tor_plugin_missing:
      "Tor non è disponibile in Aster Mail. Per usare Tor, apri Aster Mail in Tor Browser.",
    cdn_relay_misconfigured:
      "Il relay CDN non è configurato per questa build. Passa a una connessione diretta in Impostazioni. Se hai bisogno di aiuto, contatta hello@astermail.org.",
    device_repair_required:
      "La chiave di questo dispositivo è mancante. Abbina di nuovo il dispositivo dall'app desktop. Il tuo account e i tuoi dati restano invariati.",
    device_challenge_mismatch:
      "Il controllo d'identità di questo dispositivo non corrispondeva, e questo può indicare una manomissione. Riabbinare dalla sua app desktop, e se l'avviso ritorna contatti hello@astermail.org.",
    metadata_migration_stalled:
      "Impossibile completare l'aggiornamento della memoria locale dopo diversi tentativi. Controlla la connessione e riapri Aster. La tua posta sul server è al sicuro.",
    account_already_added:
      "Questo account è già connesso su questo dispositivo. Passa ad esso dal menu account.",
    client_upgrade_required:
      "Per continuare a usare il tuo account, aggiorna Aster Mail all'ultima versione.",
    address_consecutive_dots:
      "Un indirizzo non può contenere due punti consecutivi.",
    address_numeric_only:
      "Un indirizzo non può essere composto solo da numeri.",
    address_empty: "Inserisci la parte dell'indirizzo prima della @.",
    address_invalid_chars:
      "Usa solo lettere, numeri, punti, trattini bassi e trattini.",
    address_too_long: "Usa al massimo 64 caratteri.",
    address_too_short: "Inserisci almeno un carattere.",
    alias_consecutive_dots: "Un alias non può contenere due punti consecutivi.",
    alias_numeric_only: "Un nome alias non può essere composto solo da numeri.",
    alias_empty: "Inserisci un nome per l'alias.",
    alias_invalid_chars:
      "Usa solo lettere, numeri, punti, trattini bassi e trattini.",
    alias_not_available: "Questo alias è già in uso. Provane un altro.",
    alias_too_long: "Usa al massimo 64 caratteri.",
    alias_too_short: "Usa almeno 3 caratteri.",
    all_emails_rejected:
      "Tutte le {{count}} email in questo file sono state saltate perché a ognuna mancava il mittente o il corpo, quindi non è stato importato nulla. Controlla l'esportazione di origine e riprova.",
    auth_required: "Accedi per continuare.",
    authentication_cancelled: "Autenticazione annullata",
    authentication_failed:
      "Impossibile completare l'accesso. Riprova. Il tuo account non è bloccato.",
    authentication_failed_webauthn:
      "Impossibile accedere con la passkey. Riprova o usa un altro metodo di verifica.",
    passkey_sign_in_not_found:
      "L'accesso con passkey è stato annullato oppure non è stata trovata alcuna passkey per questo account. Riprova o usa un altro metodo di verifica.",
    passkey_sign_in_timed_out:
      "L'accesso con passkey è scaduto. Riprova e conferma sul dispositivo quando te lo chiede.",
    passkey_sign_in_not_supported:
      "Questo browser non può usare le passkey su questa pagina. Prova un altro browser o usa un altro metodo di verifica.",
    cannot_send_no_keys:
      "La crittografia obbligatoria è attiva e Aster non ha una chiave per {{recipients}}. Per inviare, chiedi loro di condividere una chiave oppure disattiva la crittografia obbligatoria in Impostazioni. La bozza è salvata.",
    sender_address_refused:
      "Aster non ha potuto inviare questo messaggio dall'indirizzo nel campo Da. Per inviarlo, scegli un altro indirizzo. La bozza è salvata.",
    cannot_send_no_recipient_keys:
      "La crittografia obbligatoria è attiva e nessuno dei tuoi destinatari ha una chiave registrata. Per inviare, chiedi loro di condividerne una oppure disattiva la crittografia obbligatoria in Impostazioni. La bozza è salvata.",
    recipient_keys_unavailable:
      "Nessuna chiave di crittografia disponibile per {{recipients}}. Verifichi che l'indirizzo sia corretto, quindi riprovi. La sua bozza è salvata.",
    recipient_not_on_aster:
      "Nessun account Aster Mail usa {{recipients}}. Verifichi l'ortografia, quindi riprovi. La sua bozza è salvata.",
    cannot_send_no_recovery_key:
      "Aster non può ancora inviare questo messaggio perché all'account del destinatario mancano le chiavi per leggerlo. Chieda di aprire Aster su un qualsiasi dispositivo o di aggiornare l'app per rinnovare quelle chiavi, poi riprovi. La sua bozza è salvata.",
    message_password_too_weak:
      "La password del messaggio è troppo debole, quindi il messaggio non è stato inviato. Usa almeno 12 caratteri e includi un numero, un simbolo oppure lettere maiuscole e minuscole.",
    recipient_key_untrusted:
      "La chiave di crittografia di un destinatario è cambiata, quindi il messaggio non è stato inviato. Per inviarlo, conferma la modifica con questa persona in un altro modo, poi scegli Considera attendibile la nuova chiave.",
    recipient_key_unconfirmed:
      "Questo dispositivo non ha confermato la chiave di crittografia di un destinatario, quindi il messaggio non è stato inviato. Per inviarlo, riprova, confronta l'impronta con questa persona in un altro modo e poi scegli Considera attendibile la chiave.",
    recipient_handshake_weaker:
      "Le chiavi di crittografia di un destinatario ora offrono meno protezione di prima, quindi il messaggio non è stato inviato. Chiedi a questa persona di aprire Aster o di aggiornare la sua app, poi riprova.",
    sent_copy_files_pending:
      "Il messaggio è stato inviato, ma gli allegati non sono ancora in Inviati. Riapri Aster Mail più tardi per completare il salvataggio.",
    sent_copy_files_failed:
      "Il messaggio è stato inviato, ma non è stato possibile salvare gli allegati in Inviati.",
    sent_copy_keys_missing:
      "Il tuo account non ha chiavi di crittografia pubblicate, quindi la copia di questo messaggio in Inviati potrebbe non aprirsi sugli altri dispositivi.",
    recipient_lane_key_refused:
      "La chiave di crittografia pubblicata da un destinatario non ha superato la verifica, quindi il messaggio non è stato inviato. Il nuovo invio non funzionerà finché non apre Aster e pubblica nuove chiavi. La bozza è salvata.",
    recipient_key_unchecked:
      "Il numero di sicurezza di un destinatario deve essere confrontato di nuovo, quindi il messaggio non è stato inviato. Apri il contatto, seleziona il numero di sicurezza e confronta i numeri. La bozza è salvata.",
    recipient_verification_unreadable:
      "La verifica salvata del numero di sicurezza di un destinatario non può essere letta su questo dispositivo, quindi il messaggio non è stato inviato. Apri il contatto, seleziona il numero di sicurezza, poi rimuovi la verifica. La bozza è salvata.",
    recipient_key_unreadable:
      "La chiave di crittografia salvata di un destinatario non può essere letta su questo dispositivo, quindi il messaggio non è stato inviato. Per inviarlo, conferma la chiave con questa persona in un altro modo, poi scegli Considera attendibile la nuova chiave.",
    conversation_state_unconfirmed:
      "Impossibile confermare lo stato di crittografia più recente di questa conversazione, quindi il messaggio non è stato inviato. Controlla la connessione e riprova. La bozza è stata salvata.",
    conversation_state_storage_failed:
      "Impossibile leggere o salvare lo stato di crittografia di questa conversazione su questo dispositivo, quindi il messaggio non è stato inviato. Prova a inviarlo di nuovo. La bozza è stata salvata.",
    conversation_state_busy:
      "Un'altra finestra o un altro dispositivo ha aggiornato questa conversazione durante l'invio, quindi il messaggio non è stato inviato. Prova a inviarlo di nuovo. La bozza è stata salvata.",
    recipient_bundle_unreadable:
      "Impossibile leggere le chiavi di crittografia pubblicate da un destinatario, quindi il messaggio non è stato inviato. Riprova più tardi. La bozza è stata salvata.",
    conversation_state_missing:
      "Lo stato di crittografia di questa conversazione manca sul server, quindi il messaggio non è stato inviato. Esci e accedi di nuovo per ripristinarlo. La bozza è stata salvata.",
    key_trust_check_failed:
      "Impossibile verificare le chiavi di crittografia dei destinatari, quindi il messaggio non è stato inviato. Controlla la connessione e riprova.",
    recipient_classification_unavailable:
      "Impossibile confermare come recapitare il messaggio a {{recipients}}. Controlla la connessione e riprova.",
    conflict:
      "Questo elemento è stato modificato altrove. Aggiorna per vedere la versione più recente.",
    connection_failed:
      "Impossibile raggiungere il server. Controlla la connessione e riprova.",
    daily_limit_reached:
      "Hai raggiunto il limite di invio giornaliero. Riprova tra {{time}}. La bozza è salvata.",
    that_provider: "quel provider",
    too_many_recipients:
      "Questo messaggio ha troppi destinatari. Il tuo account può inviare a {{max}} destinatari alla volta e questo limite aumenta durante la prima settimana. Invialo in gruppi più piccoli. La bozza è salvata.",
    recipient_concentration:
      "Hai raggiunto il limite orario di invii verso indirizzi di {{domain}}. Inviare così tanti messaggi in una volta a un solo provider fa bloccare i nostri server di posta. Riprova tra {{time}}. La bozza è salvata.",
    domain_empty: "Inserisci un nome di dominio.",
    domain_invalid_chars:
      "Questo dominio contiene caratteri non consentiti. Controlla l'ortografia e riprova.",
    domain_invalid_format: "Inserisci un dominio valido.",
    domain_www_prefix: "Inserisci il tuo dominio senza www.",
    domain_invalid_label:
      "Una parte di questo dominio è troppo lunga o troppo corta. Controlla il dominio e riprova.",
    domain_reserved:
      "Non puoi usare astermail.org o aster.cx qui. Usa un altro dominio di tua proprietà.",
    domain_reserved_new_domain:
      "Non puoi usare aster.me, astermail.org o aster.cx qui. Usa un altro dominio di tua proprietà.",
    domain_too_long: "Questo dominio è troppo lungo. Usane uno più corto.",
    email_skipped_size:
      "L'email {{number}} è stata saltata perché supera il limite di {{limit}} MB. Il resto dell'importazione continua.",
    emails_skipped_invalid:
      "Abbiamo saltato {{count}} email che non avevano mittente o corpo. Le altre sono state importate.",
    encryption_keys_not_loaded:
      "Le tue chiavi private sono bloccate su questo dispositivo. Per sbloccarle, inserisci la tua password. Le tue chiavi sul server non sono cambiate.",
    encryption_keys_unavailable:
      "Le tue chiavi private sono bloccate su questo dispositivo. Per sbloccarle, inserisci la tua password. Le tue chiavi sul server non sono cambiate.",
    crypto_module_unavailable:
      "Impossibile caricare la crittografia su questo dispositivo. Ricarica la pagina. Se il problema continua, controlla la connessione.",
    ratchet_key_generation_failed:
      "Non è stato possibile creare le chiavi di crittografia su questo dispositivo, quindi l'account non è stato creato. Riprovi e ricarichi la pagina se continua a succedere.",
    failed_decrypt_draft:
      "Impossibile aprire questa bozza su questo dispositivo. Esci e accedi di nuovo, poi riprova.",
    failed_encrypt_draft:
      "Impossibile salvare questa bozza in modo sicuro su questo dispositivo. Riprova. Il tuo testo è ancora nell'editor.",
    failed_encrypt_envelope:
      "Impossibile proteggere questa email per l'invio. Riprova. La bozza è salvata.",
    pgp_attachments_too_large:
      "Gli allegati sono troppo grandi per essere crittografati con la chiave PGP del destinatario. Per inviare questa email, mantieni gli allegati sotto {{size}} in totale. La bozza è salvata.",
    failed_pgp_encrypt:
      "Impossibile crittografare questa email con la chiave PGP del destinatario. Riprova. La bozza è salvata.",
    failed_parse_csv:
      "Impossibile leggere questo CSV: {{error}}. Controlla il file e riprova.",
    failed_parse_email:
      "L'email {{number}} non è stata letta: {{error}}. Il resto dell'importazione continua.",
    failed_parse_eml:
      "Impossibile leggere questo EML: {{error}}. Controlla il file e riprova.",
    failed_parse_pst:
      "Impossibile leggere un messaggio in questo file PST: {{error}}. Esporta invece da Outlook in formato MBOX.",
    failed_parse_pst_file:
      "Impossibile leggere questo file PST: {{error}}. Esporta dal tuo client email in formato MBOX e riprova.",
    failed_queue_email:
      "Impossibile mettere in coda questa email per l'invio. Riprova. La bozza è salvata.",
    failed_queue_forward:
      "Impossibile mettere in coda questo inoltro per l'invio. Riprova. La bozza è salvata.",
    failed_queue_reply:
      "Impossibile mettere in coda questa risposta per l'invio. Riprova. La bozza è salvata.",
    failed_send:
      "Impossibile inviare questa email. Riprova. La bozza è salvata.",
    send_unconfirmed:
      "Aster non è riuscito a confermare l'invio di questa email. Controlla Inviata prima di riprovare. La bozza è salvata.",
    scheduled_unverifiable:
      "Impossibile verificare questa email programmata, quindi puoi solo annullarla.",
    scheduled_may_have_sent:
      "Questa email programmata non è stata annullata perché potrebbe essere già stata inviata. Controlla Inviata.",
    attachments_too_large:
      "Questi allegati superano {{size}} in totale, il limite per un messaggio con il tuo piano. Per inviarlo, rimuovi o riduci un file. La bozza è salvata.",
    too_many_attachments:
      "Questo messaggio ha più di {{max}} allegati, il limite per un messaggio. Per inviarlo, rimuovi alcuni allegati. La bozza è salvata.",
    failed_send_email:
      "Impossibile inviare questa email. Riprova. La bozza è salvata.",
    failed_send_external:
      "Impossibile inviare questa email tramite il tuo account esterno collegato. Riprova. La bozza è salvata.",
    failed_to_list_snoozed:
      "Impossibile caricare le email posticipate. Riprova. Sono al sicuro sul server.",
    failed_to_queue_email:
      "Impossibile mettere in coda questa email per l'invio. Riprova. La bozza è salvata.",
    failed_to_send_external_queued:
      "Impossibile inviare questa email tramite il tuo account esterno collegato. Riprova. La bozza è salvata.",
    failed_to_send_queued:
      "Impossibile inviare questa email. Riprova. La bozza è salvata.",
    failed_to_snooze_email:
      "Impossibile posticipare questa email. Riprova. È ancora nella posta in arrivo.",
    failed_to_snooze_emails: "Impossibile posticipare queste email. Riprova.",
    failed_to_unsnooze_email:
      "Impossibile riportare questa email nella posta in arrivo. Riprova.",
    file_too_large:
      "Questo file è di {{size}} MB e supera il limite di {{limit}} MB. Prova con un file più piccolo.",
    health_check_failed: "La diagnostica non è stata completata. Riprova.",
    incorrect_password:
      "Password errata. Riprova. Il tuo account non è bloccato.",
    internal_error:
      "Si è verificato un errore da parte nostra. Riprova tra un momento.",
    invalid_request:
      "Impossibile elaborare la richiesta. Aggiorna la pagina e riprova.",
    saved_accounts_unavailable:
      "Aster non riesce a leggere i tuoi account salvati in questo momento. Sono ancora su questo dispositivo.",
    session_identity_mismatch:
      "Questo dispositivo era connesso a un altro account, quindi Aster ti ha disconnesso per tenere separati gli account. Accedi di nuovo. I tuoi dati non sono cambiati.",
    vault_rolled_back:
      "Il server ha inviato una copia delle tue chiavi di crittografia meno recente dell'ultima usata su questo dispositivo, quindi Aster Mail non l'ha usata. Contatta l'assistenza per ricevere aiuto.",
    key_material_unavailable:
      "Le tue chiavi private sono bloccate su questo dispositivo. Per sbloccarle, inserisci la tua password. Le tue chiavi sul server non sono cambiate.",
    max_accounts:
      "Puoi accedere contemporaneamente a un massimo di {{max}} account. Per aggiungerne un altro, rimuovine uno.",
    no_active_account:
      "Nessun account connesso trovato su questo dispositivo. Accedi per continuare.",
    no_authenticated_account:
      "Nessun account connesso trovato su questo dispositivo. Accedi per continuare.",
    no_data_in_csv:
      "Questo file CSV non contiene righe. Prova con un altro file.",
    no_emails_in_mbox:
      "Questo file MBOX non contiene email leggibili. Prova con un'altra esportazione.",
    no_emails_in_pst:
      "Questo file PST non contiene email leggibili. Prova con un'altra esportazione.",
    no_keys_available:
      "Le tue chiavi private sono bloccate su questo dispositivo. Per sbloccarle, inserisci la tua password. Le tue chiavi sul server non sono cambiate.",
    no_permission:
      "Non hai l'autorizzazione per farlo. Se pensi che si tratti di un errore, contatta il tuo amministratore.",
    no_recipients: "Prima di inviare, aggiungi almeno un destinatario.",
    no_valid_emails_csv:
      "Nessuna email utilizzabile trovata in questo CSV. Il file deve avere colonne come from, to, subject, body e date. Controlla le intestazioni e riprova.",
    pst_conversion_required:
      "Aster non può leggere direttamente i file PST. Per importare, esporta le tue email da Outlook in formato MBOX o come singoli file EML.",
    rate_limited:
      "Stai ripetendo questa azione troppo spesso. Attendi un momento e riprova.",
    registration_cancelled: "Registrazione annullata",
    registration_failed:
      "La registrazione non è stata completata e non è stato creato alcun account. Ricomincia e riprova.",
    request_timeout:
      "La richiesta è scaduta. Controlla la connessione e riprova.",
    row_skipped:
      "La riga {{number}} è stata saltata perché mancavano i campi obbligatori. Il resto dell'importazione continua.",
    session_expired_login:
      "La tua sessione è terminata. Accedi di nuovo per continuare. I tuoi dati e le tue bozze sono salvati sul server.",
    session_expired_reenter:
      "La sessione è terminata. Per continuare, inserisci la tua password. Il tuo lavoro è salvato.",
    session_expired_send:
      "La sessione è terminata prima che questa email potesse essere inviata. Per inviarla, accedi di nuovo. La bozza è salvata.",
    send_verification_required:
      "Completa la verifica per inviare questa email. La bozza è salvata.",
    storage_compromised:
      "I dati cifrati su questo dispositivo non corrispondono a quanto previsto da Aster, e questo può indicare una manomissione. Esci e accedi di nuovo. Se l'avviso ricompare, contatta subito hello@astermail.org. I tuoi dati sul server non sono cambiati.",
    unexpected_error: "Si è verificato un errore. Riprova.",
    unexpected_health_check_error:
      "La diagnostica ha riscontrato un errore. Riprova.",
    unknown_error: "Si è verificato un errore. Riprova.",
    unrecognized_format:
      "Aster non può leggere {{name}}. I formati supportati sono MBOX, EML, CSV e PST. Salva il file in uno di questi formati e riprova.",
    version_conflict:
      "Questo elemento è stato modificato altrove. Aggiorna per vedere la versione più recente.",
    post_quantum_unavailable:
      "Aster protegge i messaggi tra account Aster con crittografia post-quantistica e {{recipients}} non ha ancora pubblicato chiavi post-quantistiche. Chiedigli di aprire Aster o di aggiornare l’app, poi riprova. La tua bozza è salvata.",
    post_quantum_unverified:
      "Aster protegge i messaggi tra account Aster con crittografia post-quantistica e non ha potuto confermare le chiavi post-quantistiche di {{recipients}}. Riprova tra poco oppure chiedi di aprire Aster. La tua bozza è salvata.",
    post_quantum_downgraded:
      "{{recipients}} pubblica chiavi post-quantistiche, ma Aster non ne ha trovata nessuna che possa confermare per questo messaggio. Può dipendere da un problema del server oppure da una manomissione della ricerca delle chiavi. Riprova più tardi. La tua bozza è salvata.",
    load_failed: "Impossibile caricare questo elemento. Riprova.",
    data_integrity_failed:
      "Questi dati non hanno superato il controllo di integrità e non sono stati caricati.",
    note_too_large: "Questa nota è troppo lunga. Accorciala e riprova.",
    number_out_of_range: "Inserisci un numero intero da {{min}} a {{max}}.",
    invalid_date: "Inserisci una data valida.",
  },
  folder_retention: {
    title: "Pulizia automatica delle cartelle",
    subtitle:
      "Rimuovi automaticamente le email vecchie da una cartella. Le email speciali e fissate vengono sempre conservate.",
    add: "Aggiungi pulizia automatica",
    empty_title: "Nessuna cartella con pulizia automatica",
    empty_description:
      "Scegli una cartella e un periodo di conservazione per tenerla in ordine automaticamente.",
    edit_title: "Pulizia automatica della cartella",
    folder: "Cartella",
    select_folder: "Seleziona una cartella",
    no_folders:
      "Crea prima una cartella personalizzata per usare la pulizia automatica.",
    retention_period: "Elimina le email più vecchie di",
    days_suffix: "giorni",
    mode: "Durante la pulizia",
    mode_trash: "Sposta nel cestino",
    mode_trash_hint: "Recuperabile per circa 30 giorni",
    mode_permanent: "Elimina definitivamente",
    mode_permanent_hint: "Non si può annullare",
    mode_archive: "Sposta nell’archivio",
    mode_archive_hint:
      "Esce dalla posta in arrivo, resta salvata e recuperabile",
    enabled: "Attivato",
    preview_some:
      "Alla prossima esecuzione verranno pulite circa {{count}} email.",
    preview_some_one:
      "Alla prossima esecuzione verrà pulita circa {{count}} email.",
    preview_none: "Al momento nessuna email corrisponde a questa regola.",
    keeps_note: "Le email speciali e fissate vengono sempre conservate.",
    save: "Salva",
    cancel: "Annulla",
    delete: "Elimina",
    remove: "Rimuovi",
    permanent_confirm:
      "Eliminare definitivamente le email di questa cartella più vecchie di {{days}} giorni? L’operazione non si può annullare.",
    summary_older_than: "Più vecchie di {{days}} giorni",
    summary_trash: "nel cestino",
    summary_permanent: "definitivamente",
    summary_archive: "nell’archivio",
    card_badge: "Pulizia automatica",
    disabled_badge: "Disattivata",
    upgrade_title:
      "La pulizia automatica delle cartelle è una funzione a pagamento",
    upgrade_body:
      "Passa a Star o a un piano superiore per pulire le cartelle automaticamente.",
    save_failed:
      "Impossibile salvare la regola di pulizia automatica. Riprova.",
    load_failed:
      "Impossibile caricare le regole di pulizia automatica. Riprova.",
    deleted_toast: "Regola di pulizia automatica rimossa.",
    saved_toast: "Regola di pulizia automatica salvata.",
  },
  mail_rules: {
    expr_empty_expression: "Inserisci un'espressione prima di salvare.",
    expr_unterminated_string: "A un valore manca la virgoletta di chiusura.",
    expr_unexpected_char: 'Il carattere "{{value}}" non è consentito qui.',
    expr_unexpected_token:
      '"{{value}}" non è previsto qui. Controlla l\'ortografia, le virgolette e le parentesi.',
    expr_expected_rparen: "Manca una parentesi di chiusura.",
    expr_expected_field:
      "Inserisci qui un nome di campo, ad esempio from.address, subject o has_attachment.",
    expr_unknown_field:
      '"{{value}}" non è un campo utilizzabile. Prova from.address, subject, body, has_attachment, spam_score o date_received.',
    expr_too_many_sources:
      "Questa regola può includere fino a {{value}} origini.",
    expr_expected_operator:
      "Inserisci qui un operatore, ad esempio is, contains, ends_with o greater_than.",
    expr_expected_string:
      'Inserisci un valore tra virgolette, ad esempio "example.com".',
    expr_expected_number: "Inserisci qui un numero.",
    expr_invalid_number: "Questo numero non è valido.",
    expr_expected_is: 'Qui è prevista la parola "is".',
    expr_expected_bool_value: "Inserisci qui true o false.",
    expr_expected_bool_value_got:
      'Inserisci qui true o false, non "{{value}}".',
    expr_expected_auth_value: "Inserisci qui pass, fail, none o missing.",
    expr_expected_auth_value_got:
      'Inserisci qui pass, fail, none o missing, non "{{value}}".',
    expr_expected_numeric_op:
      "Inserisci qui un confronto numerico, ad esempio >, <, = o equals.",
    expr_expected_date_op: "Inserisci qui older_than_days o newer_than_days.",
    expr_expected_date_op_got:
      'Inserisci qui older_than_days o newer_than_days, non "{{value}}".',
    expr_bad_address_op:
      'L\'operatore "{{value}}" non funziona sui campi indirizzo. Prova is, contains, starts_with, ends_with, matches_domain o matches_regex.',
    expr_bad_text_op:
      'L\'operatore "{{value}}" non funziona sui campi di testo. Prova is, contains, starts_with, ends_with, is_empty o matches_regex.',
    expr_bad_attachment_op:
      'L\'operatore "{{value}}" non funziona sui nomi degli allegati. Prova contains, ends_with o matches_regex.',
    expr_unhandled_field: "Questo campo non può essere usato qui.",
    expr_misplaced_case_flag:
      "case_sensitive può seguire solo un valore di testo tra virgolette.",
    expr_internal_error:
      "Non è stato possibile leggere questa espressione. Controlla la sintassi e riprova.",
    expr_server_rejected:
      "Impossibile salvare questa parte dell'espressione. Controlla la sintassi e riprova.",
    expr_line_col: "(riga {{line}}, colonna {{col}})",
    editor_description: "Dia un nome alla regola e le indichi cosa fare.",
    editor_server_notice:
      "Le regole vengono eseguite sui server di Aster, quindi Aster può leggerne le condizioni e le azioni.",
    drag_handle: "Maniglia di trascinamento",
    title: "Regole posta",
    subtitle: "Organizza automaticamente la posta in arrivo.",
    new_rule: "Nuova regola",
    at_limit_upgrade:
      "Hai raggiunto il limite di regole posta del tuo piano. Esegui l'upgrade per aggiungerne altre.",
    rule_limit_reached: "Limite regole posta raggiunto",
    rule_limit_body:
      "Hai raggiunto il limite di regole posta del tuo piano. Esegui l'upgrade per aggiungerne altre.",
    edit_rule: "Modifica regola",
    create_rule: "Crea regola",
    save_rule: "Salva regola",
    cancel: "Annulla",
    delete: "Elimina",
    rule_name_placeholder: "Nome regola",
    rule_color: "Colore",
    when_mail_matches: "Quando la posta corrisponde",
    match_all: "tutte le condizioni",
    match_any: "qualsiasi condizione",
    do_this: "Fai questo",
    add_condition: "Aggiungi condizione",
    apply_to_existing: "Applica alla posta esistente ora",
    apply_to_existing_started:
      "Applicazione della regola alla posta esistente. L'operazione viene eseguita in background.",
    apply_to_existing_failed:
      "Impossibile avviare l'applicazione di questa regola. Riprova.",
    apply_to_existing_cancel: "Interrompi applicazione",
    apply_to_existing_cancel_failed:
      "Impossibile interrompere questa esecuzione. Riprova.",
    apply_to_existing_queued: "In coda...",
    apply_to_existing_progress:
      "Applicazione in corso. Esaminati: {{scanned}}, aggiornati: {{applied}}",
    apply_to_existing_progress_total:
      "Applicazione in corso. Esaminati: {{scanned}} di {{total}}, aggiornati: {{applied}}",
    apply_to_existing_done:
      "Completato. Esaminati: {{scanned}}, aggiornati: {{applied}}",
    apply_to_existing_done_encrypted:
      "Fatto. Analizzati: {{scanned}}, aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggi cifrati perché solo il tuo dispositivo può leggerli.",
    apply_to_existing_done_encrypted_one:
      "Fatto. Analizzati: {{scanned}}, aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggio cifrato perché solo il tuo dispositivo può leggerlo.",
    apply_to_existing_done_encrypted_other:
      "Fatto. Analizzati: {{scanned}}, aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggi cifrati perché solo il tuo dispositivo può leggerli.",
    apply_to_existing_canceled: "Interrotto: {{applied}} aggiornati",
    apply_to_existing_canceled_one: "Interrotto: {{applied}} aggiornato",
    apply_to_existing_canceled_encrypted:
      "Interrotto. Aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggi cifrati perché solo il tuo dispositivo può leggerli.",
    apply_to_existing_canceled_encrypted_one:
      "Interrotto. Aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggio cifrato perché solo il tuo dispositivo può leggerlo.",
    apply_to_existing_canceled_encrypted_other:
      "Interrotto. Aggiornati: {{applied}}. Questa regola ha ignorato {{count}} messaggi cifrati perché solo il tuo dispositivo può leggerli.",
    apply_to_existing_error:
      "Applicazione alla posta esistente non riuscita. Riprova.",
    local_apply_running:
      "Controllo dei messaggi cifrati su questo dispositivo: {{checked}} di {{total}}, aggiornati: {{applied}}",
    local_apply_done:
      "Messaggi cifrati controllati su questo dispositivo: {{checked}}, aggiornati: {{applied}}.",
    local_apply_unreadable:
      "Messaggi che non è stato possibile decifrare: {{unreadable}}.",
    local_apply_stopped:
      "Controllo dei messaggi cifrati interrotto: {{checked}} controllati, aggiornati: {{applied}}.",
    local_apply_failed:
      "Non è stato possibile aggiornare alcuni messaggi cifrati. Riprova.",
    local_apply_unsupported:
      "Questa regola usa condizioni che solo il server può verificare, quindi non può ordinare i messaggi cifrati.",
    empty_title: "Nessuna regola ancora",
    empty_description:
      "Crea la tua prima regola per organizzare automaticamente la posta in arrivo.",
    empty_cta: "Crea regola",
    applied_count: "Applicata a {{count}} messaggi",
    applied_count_one: "Applicata a {{count}} messaggio",
    field_from: "Da",
    field_to: "A/Cc/Ccn",
    field_subject: "Oggetto",
    field_body: "Corpo",
    field_has_attachment: "Ha allegato",
    op_is: "è",
    op_contains: "contiene",
    op_is_not: "non è",
    op_starts_with: "inizia con",
    op_yes: "sì",
    op_no: "no",
    action_move_to: "Sposta in",
    action_apply_label: "Applica etichetta",
    action_apply_labels: "Applica etichette",
    alias_delivery_conflict:
      "L'alias {{ alias }} consegna in {{ alias_target }}, ma questa regola lo invia in {{ rule_target }} e la regola ha la precedenza.",
    alias_label_conflict:
      "L'alias {{ alias }} etichetta la sua posta con {{ alias_target }}, e questa regola aggiunge anche {{ rule_target }}.",
    action_mark_as: "Segna come",
    action_star: "Speciale",
    action_skip_inbox: "Salta la posta in arrivo",
    action_delete: "Elimina",
    action_forward: "Inoltra",
    action_auto_reply: "Risposta automatica",
    action_pin: "Fissa",
    action_snooze: "Posticipa",
    action_categorize: "Categorizza",
    action_notify: "Notifica",
    field_reply_to: "Rispondi a",
    field_cc: "Cc",
    field_bcc: "Ccn",
    field_any_recipient: "Qualsiasi destinatario",
    field_header: "Intestazione",
    field_list_id: "List-ID",
    field_attachment_name: "Nome allegato",
    field_is_reply: "È una risposta",
    field_is_forward: "È un inoltro",
    field_is_auto_submitted: "Inviato automaticamente",
    field_has_calendar_invite: "Ha invito al calendario",
    field_has_list_id: "Ha List-ID",
    field_attachment_size: "Dimensione allegato",
    field_total_size: "Dimensione totale",
    field_recipient_count: "Numero destinatari",
    field_spam_score: "Punteggio spam",
    field_date_received: "Data ricezione",
    field_dkim_result: "Risultato DKIM",
    field_spf_result: "Risultato SPF",
    field_dmarc_result: "Risultato DMARC",
    op_does_not_contain: "non contiene",
    op_ends_with: "termina con",
    op_is_empty: "è vuoto",
    op_matches_regex: "corrisponde a regex",
    op_matches_domain: "corrisponde al dominio",
    op_does_not_match_domain: "non corrisponde al dominio",
    op_greater_than: "maggiore di",
    op_less_than: "minore di",
    op_equals: "uguale a",
    op_older_than_days: "più vecchio di (giorni)",
    op_newer_than_days: "più nuovo di (giorni)",
    regex_backreference:
      "I riferimenti all'indietro come \\1 non sono supportati. Riscrivi il pattern senza di essi.",
    regex_lookaround:
      "Lookahead e lookbehind non sono supportati. Riscrivi il pattern senza di essi.",
    regex_invalid:
      "Questo pattern regex non è valido. Controlla la sintassi e riprova.",
    regex_empty: "Un pattern regex è necessario prima di salvare.",
    regex_too_complex:
      "Questo pattern regex è troppo complesso per essere salvato. Usa meno ripetizioni o alternative e riprova.",
    regex_invalid_reason: "Questo pattern regex non è valido: {{reason}}",
    regex_too_long: "Questa regex è troppo lunga. Accorciala e riprova.",
    last_condition_required:
      "Prima di salvare questa regola, aggiungi almeno una condizione.",
    last_action_required:
      "Prima di salvare questa regola, aggiungi almeno un'azione.",
    read: "Letta",
    unread: "Non letta",
    none: "Nessuna",
    no_labels: "Nessuna etichetta",
    no_labels_create_hint:
      "Nessuna etichetta ancora. Creane una dalla barra laterale.",
    delete_rule_title: "Eliminare la regola?",
    delete_rule_body:
      "La posta in arrivo non sarà più filtrata da questa regola.",
    menu_enable: "Attiva",
    menu_disable: "Disattiva",
    menu_duplicate: "Duplica",
    menu_delete: "Elimina",
    menu_run_on_existing: "Esegui sulla posta esistente",
    and_label: "E",
    or_label: "O",
    value_placeholder: "Valore",
    pick_folder: "Scegli una cartella",
    pick_labels: "Scegli etichette",
    load_failed:
      "Impossibile caricare le tue regole. Riprova. Le regole salvate sono al sicuro.",
    save_failed:
      "Impossibile salvare questa regola. Riprova. La versione precedente è ancora attiva.",
    reorder_failed:
      "Impossibile salvare il nuovo ordine. Riprova. Le regole vengono ancora applicate nell'ordine precedente.",
    rule_delete_failed:
      "Impossibile eliminare questa regola. Riprova. La regola è ancora attiva.",
    snooze_needs_future: "Scegli una data e un'ora future.",
    match_case: "Rispetta maiuscole/minuscole",
    header_name_placeholder: "Nome intestazione",
    value_unit_bytes: "B",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    value_unit_gb: "GB",
    value_unit_days: "giorni",
    auth_pass: "superato",
    auth_fail: "fallito",
    auth_none: "nessuno",
    auth_missing: "mancante",
    category_primary: "Principale",
    category_important: "Importante",
    category_promotions: "Promozioni",
    category_social: "Social",
    category_updates: "Notifiche",
    category_forums: "Discussioni",
    template_placeholder: "Modello",
    forward_to_placeholder: "alice@esempio.com",
    snooze_1_hour: "1 ora",
    snooze_1_day: "1 giorno",
    snooze_3_days: "3 giorni",
    snooze_1_week: "1 settimana",
    snooze_custom: "Data personalizzata",
    notify_on: "attiva",
    notify_off: "disattiva",
    pin_label: "Fissa",
    add_action: "Aggiungi azione",
    more_actions: "Altre azioni",
    coming_soon: "Prossimamente",
    untitled_rule_name: "Regola senza titolo",
    hint_name_required: "Inserisci un nome per questa regola.",
    hint_conditions_required:
      "Prima di salvare questa regola, aggiungi almeno una condizione.",
    hint_actions_required:
      "Prima di salvare questa regola, aggiungi almeno un'azione.",
    hint_condition_incomplete:
      "Prima di salvare questa regola, completa tutte le condizioni.",
    hint_forward_required: "Inserisci l'indirizzo email a cui inoltrare.",
    hint_snooze_required: "Scegli una data di posticipo.",
    hint_categorize_required: "Scegli una categoria.",
    hint_move_to_required: "Scegli una cartella di destinazione.",
    hint_labels_required: "Scegli almeno un'etichetta.",
    name_label: "Nome",
    editor_mode_label: "Modalità editor",
    apply_existing_on_create: "Applica anche alla posta che hai già",
    create_from_message: "Crea regola da questo messaggio",
    search_placeholder: "Cerca regole",
    no_search_results: "Nessuna regola corrisponde alla ricerca.",
    status_off: "Disattivata",
    move_up: "Sposta su",
    move_down: "Sposta giù",
    edit_rule_named: "Modifica la regola {{name}}",
    toggle_rule_named: "Attiva o disattiva la regola {{name}}",
    more_actions_named: "Altre azioni per {{name}}",
    limit_notice: "Il tuo piano include fino a {{limit}} regole.",
    copy_name: "{{name}} (copia)",
    rule_duplicated: "Regola duplicata",
    duplicate_failed: "Impossibile duplicare la regola. Riprova.",
    rule_deleted: "Regola {{name}} eliminata",
    delete_failed: "Impossibile eliminare la regola. Riprova.",
    toggle_failed: "Impossibile aggiornare la regola. Riprova.",
    toggle_from_script:
      "Questa regola proviene da uno script. Per attivarla o disattivarla, modifica lo script.",
    summary_when: "Se",
    summary_then: "Allora",
    summary_and: "e",
    summary_or: "o",
    summary_not: "non {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: no",
    summary_header_field: "Intestazione {{name}}",
    summary_missing_value: "(nessun valore)",
    summary_older_than_days: "Più vecchi di {{formatted}} giorni",
    summary_older_than_days_one: "Più vecchi di {{formatted}} giorno",
    summary_newer_than_days: "Ricevuti negli ultimi {{formatted}} giorni",
    summary_newer_than_days_one: "Ricevuti nell'ultimo {{formatted}} giorno",
    summary_no_conditions: "Nessuna condizione",
    summary_no_actions: "Nessuna azione",
    summary_move_to: "Sposta in {{folder}}",
    summary_apply_labels: "Aggiungi etichette {{labels}}",
    summary_mark_read: "Segna come letto",
    summary_mark_unread: "Segna come non letto",
    summary_forward: "Inoltra a {{address}}",
    summary_categorize: "Categorizza come {{category}}",
    summary_notify_on: "Avvisami",
    summary_notify_off: "Non avvisarmi",
    remove_action: "Rimuovi azione",
    field_section_recipient: "Destinatario / Mittente",
    field_section_content: "Contenuto",
    field_section_attachments: "Allegati",
    field_section_properties: "Proprietà",
    field_section_authentication: "Autenticazione",
    your_rules: "Le tue regole ({{count}})",
    pick_an_action: "Scegli un'azione",
    pick_a_field: "Scegli un campo",
    tab_visual: "Visuale",
    tab_expression: "Espressione",
    expression_placeholder:
      'from.address is "alice@esempio.com" and subject contains "ricevuta"',
    expression_parse_error:
      "Questa espressione non è valida. Controlla la sintassi e riprova.",
    cannot_render_visual:
      "Questa regola ha condizioni annidate che l'editor visuale non può mostrare. Per modificarla, usa la vista Espressione.",
    templates_button: "Modelli",
    templates_title: "Modelli di regole",
    templates_subtitle:
      "Parti da una regola già pronta e personalizzala prima di salvarla.",
    templates_search_placeholder: "Cerca modelli",
    templates_empty: "Nessun modello corrisponde alla tua ricerca.",
    templates_use: "Usa modello",
    templates_customize: "Serve un dettaglio da te",
    templates_category_organize: "Organizza",
    templates_category_cleanup: "Pulizia",
    templates_category_priority: "Priorità",
    templates_category_security: "Sicurezza",
    tpl_folder_auto_clean_name: "Pulizia automatica delle cartelle",
    tpl_folder_auto_clean_desc:
      "Rimuove automaticamente le email da una cartella quando superano i giorni che scegli. Le email speciali e fissate vengono sempre conservate.",
    tpl_newsletters_name: "Ordina le newsletter",
    tpl_newsletters_desc:
      "Quando un messaggio arriva da una mailing list (ha un’intestazione List-Id), archivialo nella categoria Newsletter.",
    tpl_social_name: "Raggruppa le notifiche social",
    tpl_social_desc:
      "Quando il mittente è Facebook, LinkedIn, X/Twitter o Instagram, sposta il messaggio nella categoria Social.",
    tpl_promotions_name: "Intercetta le promozioni",
    tpl_promotions_desc:
      "Quando l’oggetto contiene saldi, sconto, coupon o “% di sconto”, sposta il messaggio nella categoria Promozioni.",
    tpl_calendar_name: "Raccogli gli inviti del calendario",
    tpl_calendar_desc:
      "Quando un messaggio contiene un invito del calendario (.ics), archivialo nella categoria Notifiche.",
    tpl_large_attachments_name: "Segnala gli allegati grandi",
    tpl_large_attachments_desc:
      "Quando un messaggio ha un allegato di oltre 10 MB, spostalo in una cartella a tua scelta. Scegli la cartella prima di salvare.",
    tpl_no_reply_name: "Metti in ordine la posta automatica",
    tpl_no_reply_desc:
      "Quando un messaggio è generato automaticamente (ha un'intestazione Auto-Submitted, come la posta da mittenti no-reply), archivialo in Notifiche.",
    tpl_receipts_name: "Archivia le ricevute",
    tpl_receipts_desc:
      "Quando l’oggetto contiene ricevuta, fattura o conferma d’ordine, salta la posta in arrivo e archivia il messaggio in Notifiche.",
    tpl_vip_sender_name: "Segna un mittente importante",
    tpl_vip_sender_desc:
      "Quando arriva posta da un mittente che scegli, contrassegnala e invia una notifica. Inserisci l’indirizzo del mittente prima di salvare.",
    tpl_keyword_star_name: "Contrassegna per parola chiave",
    tpl_keyword_star_desc:
      "Quando l’oggetto contiene una parola che scegli, contrassegna il messaggio. Inserisci la parola chiave prima di salvare.",
    tpl_auth_failures_name: "Trattieni la posta sospetta",
    tpl_auth_failures_desc:
      "Quando un messaggio non supera i controlli SPF, DKIM o DMARC (un segnale comune di spoofing), tienilo fuori dalla posta in arrivo e segnalo come letto.",
    script_title: "Script Sieve",
    script_subtitle: "Filtra la nuova posta con uno script Sieve che scrivi o importi.",
    script_card_description: "Filtra la nuova posta con il tuo script. Selezionalo per visualizzarlo o modificarlo.",
    script_load_failed: "Impossibile caricare lo script. Selezionalo per riprovare.",
    script_rule_name: "Script Sieve {{number}}",
    script_turn_on: "Attiva script",
    script_import: "Importa file",
    script_export: "Esporta",
    script_export_this: "Questo script",
    script_export_rules: "Altre regole posta in formato Sieve",
    script_line: "Riga {{line}}: {{message}}",
    script_effects_title: "Cosa fa questo script",
    script_effect_folders: "Sposta la posta in: {{folders}}",
    script_effect_create: "Crea queste cartelle al salvataggio: {{folders}}",
    script_effect_trash: "Sposta la posta scartata nel cestino",
    script_effect_read: "Segna la posta come letta",
    script_effect_star: "Aggiunge una stella alla posta",
    script_no_effect: "Questo script lascia tutta la posta nella posta in arrivo, quindi non c'è nulla da salvare.",
    script_warning_late_flag: "Questo contrassegno arriva dopo l'archiviazione del messaggio, quindi non ha effetto.",
    script_warning_unreachable: "Questa parte non viene mai eseguita.",
    script_warning_no_effect: "Questa parte non ha effetto.",
    script_notes_title: "Informazioni sul filtraggio con script",
    script_note_aster: "Gli script filtrano la nuova posta proveniente dall'esterno di Aster. I messaggi di altri indirizzi Aster non vengono filtrati.",
    script_note_spam: "La posta contrassegnata come spam rimane in Spam, anche se lo script la sposta in un'altra cartella.",
    script_note_other_rules: "Le altre regole posta continuano a funzionare.",
    script_over_limit: "Questo script richiede {{needed}} regole posta e nel tuo piano ne restano {{available}}. Accorcia lo script o esegui l'upgrade del piano.",
    script_out_of_date: "I filtri attivi non corrispondono a questo script. Per aggiornarli, salva lo script.",
    script_unreadable: "Il testo dello script non può essere mostrato, ma i suoi filtri funzionano ancora. Per sostituirlo, inserisci un nuovo script e salva. Per rimuoverlo, seleziona Elimina.",
    script_saved: "Script salvato.",
    script_save_failed: "Impossibile salvare lo script. Riprova.",
    script_changed: "Questo script è stato modificato altrove. Per sostituire quella versione con la tua, salva di nuovo.",
    script_changed_elsewhere: "Questo script è stato modificato altrove. Riprova.",
    script_too_many_saves: "Hai salvato troppe volte. Attendi un minuto, poi riprova.",
    script_folder_failed: "Impossibile creare la cartella \"{{name}}\". Riprova.",
    script_deleted: "Script eliminato.",
    script_delete_failed: "Impossibile eliminare lo script. Riprova.",
    script_delete_title: "Eliminare lo script?",
    script_delete_message: "Questo script non filtrerà più la nuova posta. Non puoi annullare questa azione.",
    script_import_failed: "Impossibile leggere questo file. Scegli un file di testo che contiene uno script Sieve.",
    script_replace_title: "Sostituire lo script?",
    script_replace_message: "Il file importato sostituisce il testo nell'editor.",
    script_replace_confirm: "Sostituisci",
    script_skipped_title: "Alcune regole non possono essere esportate",
    script_skipped_message: "Queste regole non saranno nel file. Tutte le altre sono incluse.",
    script_skipped_all: "Nessuna delle tue regole può essere esportata in formato Sieve.",
    script_skipped_off: "{{name}} (disattivata)",
    script_skipped_unsupported: "{{name}} (nessun equivalente in Sieve)",
    script_folder_suggestion: "Intendevi \"{{name}}\"?",
    script_problem_too_large: "Lo script è troppo grande. Il limite è 32 KB.",
    script_problem_character: "Questa riga contiene un carattere non consentito.",
    script_problem_unexpected: "Il testo di questa riga non è valido in questo punto.",
    script_problem_unclosed_text: "Mancano le virgolette di chiusura o un punto.",
    script_problem_unclosed_comment: "Un commento non è chiuso.",
    script_problem_semicolon: "Manca un punto e virgola.",
    script_problem_unclosed_block: "Manca una parentesi graffa di chiusura.",
    script_problem_nesting: "Le condizioni hanno troppi livelli.",
    script_problem_text_length: "Il testo è troppo lungo.",
    script_problem_list_length: "L'elenco contiene troppe voci.",
    script_problem_number: "Il numero non è valido.",
    script_problem_require_first: "Sposta \"require\" all'inizio dello script.",
    script_problem_extension: "L'estensione \"{{name}}\" non è supportata.",
    script_problem_not_required: "Per usare questa funzione, aggiungi \"{{name}}\" a \"require\" all'inizio dello script.",
    script_problem_command: "Il comando \"{{name}}\" non è supportato.",
    script_problem_test: "Il test \"{{name}}\" non è supportato.",
    script_problem_option: "L'opzione \"{{name}}\" non è supportata.",
    script_problem_arguments: "\"{{name}}\" non è scritto correttamente.",
    script_problem_comparison: "Il confronto \"{{name}}\" non è supportato.",
    script_problem_header_name: "Il nome di intestazione \"{{name}}\" non è valido.",
    script_problem_address_header: "L'intestazione \"{{name}}\" non può essere usata con \"address\".",
    script_problem_flag: "Il contrassegno \"{{name}}\" non è supportato.",
    script_problem_wildcards: "Il modello contiene troppi caratteri jolly.",
    script_problem_folder_missing: "La cartella \"{{name}}\" non esiste.",
    script_problem_folder_ambiguous: "Più cartelle corrispondono a \"{{name}}\". Rinominane una.",
    script_problem_folder_label: "\"{{name}}\" è un'etichetta. Gli script possono spostare la posta solo nelle cartelle.",
    script_problem_folder_closed: "Gli script non possono spostare la posta in \"{{name}}\".",
    script_problem_two_folders: "Lo stesso messaggio può finire in due posti. Aggiungi \"stop;\" dopo il primo.",
    script_problem_discards_all: "Questo script scarta tutta la posta. Aggiungi una condizione prima di \"discard\".",
    script_problem_complex: "Lo script è troppo complesso. Accorcialo o usa meno condizioni.",
    script_problem_rule_count: "Lo script contiene troppe azioni. Accorcialo.",
  },
  badges: {
    title: "Badge",
    description: "Tocchi personali che hai collezionato.",
    not_earned: "Non ancora ottenuto",
    active_badge: "Badge attivo",
    none: "Nessuno",
    show_on_profile: "Mostra nel profilo",
    show_on_profile_description:
      "Mostra il tuo badge attivo ad altri utenti Aster.",
    show_in_signature: "Mostra nella firma",
    show_in_signature_description:
      "Includi il tuo badge attivo nelle firme delle email in uscita.",
    granted_at: "Ottenuto {date}",
    empty_state: "Non hai ancora trovato nessun badge.",
    claim_failed: "Impossibile salvare questo badge. Riprova.",
  },
  secure_view: {
    preview: "Anteprima",
    preview_attachment: "Anteprima di {{name}}",
    download_attachment: "Scarica {{name}}",
    text_preview_truncated:
      "Questa anteprima mostra il primo MB. Scarica il file per vederlo per intero.",
    media_unsupported:
      "Il tuo browser non può riprodurre questo file. Scaricalo per aprirlo.",
    expires_on: "Scade il {{date}}",
    powered_by_prefix: "Inviato in modo sicuro tramite",
    title: "Messaggio sicuro",
    from: "Da",
    expires: "Scade",
    expired: "Questo messaggio sicuro è scaduto e non è più disponibile.",
    password_prompt:
      "Questo messaggio è protetto. Inserisci la password per visualizzarlo.",
    password_label: "Password",
    view_button: "Visualizza messaggio",
    unlocking: "Sblocco in corso...",
    wrong_password: "Password errata. Riprova.",
    locked: "Troppi tentativi. Riprova più tardi.",
    decrypt_failed: "Impossibile decifrare questo messaggio.",
    loading: "Caricamento...",
    not_found: "Impossibile trovare questo messaggio sicuro.",
    attachments: "Allegati",
    download: "Scarica",
    deleted:
      "Questo messaggio sicuro è stato eliminato e non è più disponibile.",
    reply_label: "Invia una risposta",
    reply_placeholder: "Scrivi la tua risposta...",
    reply_button: "Invia risposta",
    reply_sending: "Invio in corso...",
    reply_sent: "La tua risposta è stata inviata.",
    reply_failed: "Impossibile inviare la risposta. Riprova.",
    reply_not_encrypted_notice:
      "Questa risposta non è crittografata end-to-end. Non includere password o altre informazioni private.",
    reply_limit_reached: "Questo messaggio ha raggiunto il limite di risposte.",
    delete_button: "Elimina messaggio",
    delete_confirm_prompt:
      "Eliminare questo messaggio? Questa azione non può essere annullata.",
    delete_confirm_yes: "Elimina",
    delete_confirm_no: "Annulla",
    delete_failed: "Impossibile eliminare questo messaggio. Riprova.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Caselle condivise",
    create: "Crea",
    created: "Casella condivisa creata",
    create_failed: "Impossibile creare la casella condivisa. Riprova.",
    create_hint:
      "{{count}}/{{max}} caselle condivise. Chi ha accesso legge e invia dallo stesso indirizzo.",
    limit_reached: "Il tuo piano consente fino a {{max}} caselle condivise.",
    address_placeholder: "famiglia",
    empty_title: "Ancora nessuna casella condivisa",
    empty_desc:
      "Crea un indirizzo come famiglia@{{domain}} che tutta la tua famiglia può leggere e usare, senza password aggiuntiva.",
    frozen: "Congelata",
    rotation_needed: "Aggiorna accesso",
    rotation_explainer:
      "Qualcuno ha perso l'accesso a questa casella. Rinnova le chiavi così i membri rimossi non potranno più aprire la nuova posta.",
    rotate: "Rinnova chiavi",
    rotated: "Chiavi della casella rinnovate",
    rotate_conflict:
      "L'elenco dei membri è cambiato durante il rinnovo delle chiavi. Aster ha aggiornato l'elenco. Prova di nuovo a rinnovare le chiavi.",
    grant_revoked_open_mailbox:
      "Accesso rimosso. Per completare il rinnovo delle chiavi, apri la casella.",
    rotated_open_mailbox:
      "Password della casella rinnovata. Per completare il rinnovo delle chiavi, apri la casella.",
    revoke_rotation_pending:
      "Accesso rimosso, ma non è stato possibile rinnovare le chiavi. Per completare, tocca Rinnova chiavi. Fino ad allora il membro conserva l'accesso.",
    created_grant_pending:
      "Casella creata, ma Aster non è riuscito a configurare il tuo accesso. Per usarla, apri la riga della casella e concediti l'accesso.",
    load_failed_retry:
      "Impossibile caricare le caselle condivise. Tocca per riprovare.",
    open: "Apri",
    grant_added: "Accesso concesso",
    grant_revoked: "Accesso rimosso",
    has_access: "Ha accesso",
    give_access: "Dai accesso",
    always_has_access: "Proprietario",
    members_heading: "Chi può usare questa casella",
    storage_line: "{{used}} di {{total}} usati",
    deleted: "Casella condivisa eliminata",
    delete_confirm_button: "Elimina casella",
    delete_confirm_message:
      "Eliminare {{address}}? L'indirizzo smetterà di ricevere posta e non potrà essere registrato di nuovo.",
    delete_confirm_title: "Elimina casella condivisa",
    access_unavailable: "Questa casella condivisa non è più disponibile",
    member_key_untrusted:
      "La chiave di crittografia di un membro è cambiata o non è stato possibile verificarla, quindi il suo accesso non è stato aggiornato. Per continuare, conferma la nuova chiave con questa persona in un altro modo, scegli Considera attendibile la nuova chiave in una conversazione con lei e riprova.",
    member_key_unconfirmed:
      "Questo dispositivo non ha confermato la chiave di crittografia di un membro, quindi il suo accesso non è stato aggiornato. Per continuare, riprova, confronta l'impronta con questa persona in un altro modo e poi scegli Considera attendibile la chiave.",
    granter_key_unconfirmed:
      "Questa casella di posta condivisa non è stata aperta perché la chiave di crittografia del membro che l'ha condivisa è cambiata prima che potesse essere verificata. Riprova e confronta la nuova impronta digitale con questa persona in un altro modo prima di accettare.",
    granter_prompt_title: "Accettare una casella di posta condivisa?",
    granter_prompt_message:
      "{{granter}} ha condiviso {{mailbox}} con te. Accetta solo se ti aspetti questa casella di posta da questa persona.",
    granter_prompt_fingerprint:
      "Impronta digitale della chiave di crittografia di {{granter}}",
    granter_prompt_scope:
      "Prima di accettare, confronta questa impronta digitale con la persona in un altro modo, ad esempio di persona o per telefono. Se accetti, questa chiave potrà aprire su questo dispositivo le caselle di posta che questa persona condivide con te. Non cambia il modo in cui viene crittografata la posta che invii a questa persona.",
    granter_prompt_accept: "Accetta",
    granter_prompt_decline: "Rifiuta",
    granter_declined:
      "La casella di posta condivisa resta chiusa. Puoi aprirla più tardi dalle Impostazioni.",
    shared_by: "Condivisa da {{email}}",
    awaiting_confirmation: "Da verificare",
    granter_changed_title: "Chiave di crittografia cambiata",
    granter_changed_message:
      "La chiave di crittografia di {{granter}}, che ha condiviso {{mailbox}} con te, è cambiata da quando l'hai accettata. Succede quando l'account viene reimpostato, ma può anche significare che qualcun altro sta cercando di aprire questa casella di posta. Accetta la nuova chiave solo dopo averla confermata con questa persona in un altro modo.",
    granter_previous_fingerprint: "Impronta precedente",
    granter_new_fingerprint: "Nuova impronta",
    granter_changed_accept: "Accetta la nuova chiave",
    granter_address_warning:
      "Questo indirizzo contiene caratteri nascosti o insoliti. Non vengono mostrati qui, quindi controlla attentamente l'indirizzo prima di accettare.",
    granter_access_unverified:
      "Non è stato possibile verificare questa casella di posta condivisa su questo dispositivo, quindi resta chiusa. Riprova più tardi o chiedi al membro che l'ha condivisa di condividerla di nuovo.",
    access_unverified_tag: "Non verificata",
    unknown_member_access:
      "Una persona che non è un membro attivo del tuo piano famiglia ha accesso a questa casella, quindi le sue chiavi non sono state rinnovate. Contatta l'assistenza Aster.",
    renew_confirm_message:
      "Tu e le persone elencate qui ricevete le nuove chiavi di {{address}}. Per escludere qualcuno, annulla e rimuovi prima il suo accesso.",
  },
  found_us: {
    banner_message:
      "Come hai conosciuto Aster Mail? È una sola domanda ed è facoltativa.",
    banner_answer: "Rispondi",
    banner_dismiss: "Ignora",
    remind_later: "Ricordamelo la prossima settimana",
    dont_ask: "Non chiedere più",
    modal_title: "Come hai conosciuto Aster Mail?",
    modal_subtitle:
      "Scegli l'opzione più adatta. Sapere cosa ti ha portato qui aiuta un piccolo team a raggiungere più persone che tengono alla privacy.",
    source_reddit: "Reddit",
    source_youtube: "Un video o un creator di YouTube",
    source_friend: "Un amico, un familiare o un collega",
    source_invite_link: "Un link di invito che qualcuno ti ha mandato",
    source_search_engine: "Una ricerca sul web",
    source_comparison_site: "Un sito che confronta servizi email",
    source_privacy_directory: "Una guida o un elenco sulla privacy",
    source_article: "Un articolo, un blog o una newsletter",
    source_app_store: "Google Play, l'App Store o F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X o un altro social",
    source_short_video: "Un video breve su TikTok o Instagram",
    source_forum: "Un forum, un server Discord o una chat di gruppo",
    source_ai_assistant: "Un assistente IA o un chatbot",
    source_other: "Altrove",
    other_label: "Dove hai conosciuto Aster Mail?",
    other_placeholder: "Ad esempio, un podcast",
    char_count: "{{used}} di {{max}}",
    pick_one_error:
      "Scegli un'opzione per inviare la risposta, oppure seleziona Salta.",
    other_required_error:
      "Dicci dove l'hai conosciuto, oppure scegli un'altra opzione.",
    privacy_note:
      "La tua risposta viene salvata a parte, senza legami con il tuo account o il tuo indirizzo, quindi non può essere ricondotta a te.",
    skip: "Salta",
    send: "Invia",
    thanks: "Grazie per avercelo detto.",
    send_failed: "La risposta non è stata inviata. Riprova tra poco.",
  },
  review_prompt: {
    banner_message:
      "Puoi recensire Aster Mail su Trustpilot. Le recensioni sono pubbliche e vedi questo messaggio una sola volta.",
    banner_open: "Apri Trustpilot",
    banner_dismiss: "No, grazie",
    opens_in_new_tab: "Apre Trustpilot in una nuova scheda",
  },
  survey: {
    banner_message:
      "Rispondi a un sondaggio una tantum per aiutarci a migliorare Aster. Richiede circa un minuto e le tue risposte restano private e non vengono mai condivise.",
    banner_take: "Fai il sondaggio",
    banner_dismiss: "Ignora",
    remind_tomorrow: "Ricordamelo domani",
    dismiss_forever: "Non chiedere più",
    modal_title: "Sondaggio Aster Mail",
    modal_subtitle:
      "Solo una volta, circa un minuto. Le domande aperte sono facoltative.",
    q_source: "Dove hai sentito parlare per la prima volta di Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube o un content creator",
    source_tiktok_instagram: "TikTok o Instagram",
    source_friend: "Un amico o il passaparola",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Una directory sulla privacy (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Motore di ricerca",
    q_signup_reason: "Cosa cercavi principalmente quando ti sei registrato?",
    signup_e2ee: "Crittografia end-to-end",
    signup_leave_big_tech: "Lasciare le Big Tech",
    signup_open_source: "Open source",
    signup_specific_feature: "Una funzione specifica",
    signup_price: "Prezzo",
    signup_curiosity: "Curiosità",
    q_stood_out:
      "Cosa ti ha colpito di più di Aster rispetto alle altre opzioni?",
    stood_openpgp: "OpenPGP standard, le chiavi funzionano ovunque",
    stood_post_quantum: "Crittografia post-quantistica",
    stood_open_source: "Open source (AGPL)",
    stood_germany: "Ospitato in Germania",
    stood_price: "Prezzo",
    stood_ui: "L'interfaccia / la personalizzazione",
    q_upgrade_blocker: "Cosa ti impedisce di passare a un piano a pagamento?",
    q_upgrade_trigger:
      "Cosa ti ha convinto infine a passare a un piano a pagamento?",
    trigger_storage: "Spazio di archiviazione esaurito",
    trigger_feature: "Volevo una funzione specifica",
    trigger_support_mission: "Sostenere la missione / il progetto",
    trigger_switched_fully: "Ho lasciato completamente un altro provider",
    q_plan_reason: "Perché hai scelto il piano {{plan}}?",
    q_cancel_reason: "Cosa ti farebbe annullare il tuo piano?",
    q_hesitation:
      "Qual è stata la tua più grande esitazione prima di acquistare un piano?",
    hesitation_price: "Il prezzo",
    hesitation_trust: "Non ero sicuro di potermi fidare",
    hesitation_missing_feature: "Una funzione mancante",
    hesitation_longevity: "Mi chiedevo se Aster sarebbe durato",
    hesitation_none: "Nessuna vera esitazione",
    option_other: "Altro",
    other_placeholder: "Raccontaci di più",
    open_placeholder: "La tua risposta",
    optional_label: "facoltativo",
    required_error: "Rispondi a questa domanda.",
    submit: "Invia",
    submit_failed: "Impossibile inviare il sondaggio. Riprova.",
    submitted_thanks:
      "Grazie. Il tuo feedback ci aiuta a migliorare Aster Mail e leggiamo ogni risposta.",
  },
  calendar: {
    change_not_saved: "Questa modifica non è stata salvata.",
    panel_open_calendar: "Apri Calendario",
    panel_load_failed: "Impossibile caricare il tuo calendario.",
    panel_try_again: "Riprova",
    panel_signed_out: "Per vedere il tuo calendario, accedi.",
    panel_keys_loading:
      "Il tuo calendario appare quando il tuo account ha finito di sbloccarsi.",
    panel_locked: "Per vedere il tuo calendario, sblocca Aster Mail.",
    panel_no_calendars:
      "Non hai ancora nessun calendario. Per crearne uno, apri Aster Calendar.",
    panel_no_calendars_title: "Ancora nessun calendario",
    panel_no_calendars_hint:
      "Per vedere qui i tuoi impegni, crea un calendario in Aster Calendar.",
    panel_unavailable: "Aster Calendar non è disponibile al momento.",
    panel_refresh_failed:
      "Impossibile aggiornare il tuo calendario. Stai vedendo gli eventi salvati.",
    panel_up_next: "Prossimo",
    panel_up_next_now: "Ora",
    panel_up_next_in_minutes: "Tra {count} min",
    panel_up_next_empty: "Nessun evento nei prossimi 7 giorni",
    panel_no_events: "Nessun evento",
    panel_previous_month: "Mese precedente",
    panel_next_month: "Mese successivo",
    panel_open_event: "Apri in Calendario",
    panel_previous_day: "Giorno precedente",
    panel_next_day: "Giorno successivo",
    panel_show_month: "Mostra mese",
    panel_hide_month: "Nascondi mese",
    panel_empty_day:
      "Nessun impegno. Per aggiungere un evento, fai clic su un orario.",
    panel_upcoming: "In arrivo",
    birthday_title: "Compleanno di {{name}}",
    panel_save_failed: "Impossibile salvare l'evento. Riprova.",
    panel_show_less: "Mostra meno",
    panel_timeline_hint:
      "Cronologia del giorno. Per aggiungere un evento, fai clic su un orario o trascina.",
    invite_yes: "Sì",
    invite_maybe: "Forse",
    invite_no: "No",
    invite_status_going: "Parteciperai",
    invite_status_maybe: "Forse parteciperai",
    invite_status_declined: "Non parteciperai",
    invite_change_response: "Modifica",
    invite_added_toast: "Aggiunto al tuo calendario",
    invite_declined_toast: "Hai rifiutato questo invito",
    invite_save_failed: "Impossibile salvare nel tuo calendario",
    invite_saved_locally: "Salvato nel tuo calendario crittografato",
    calendar: "Calendario",
    month: "Mese",
    week: "Settimana",
    day: "Giorno",
    agenda: "Agenda",
    today: "Oggi",
    previous_period: "Precedente",
    next_period: "Successivo",
    search_events: "Cerca eventi",
    only_you_can_read_calendar:
      "Solo tu puoi leggere il tuo calendario. Gli eventi vengono crittografati sul dispositivo prima di lasciarlo.",
    all_day: "Tutto il giorno",
    more_events: "+{{count}} altri",
    no_upcoming_events: "Nessun evento",
    no_upcoming_events_hint: "Gli eventi che crei appaiono qui.",
    new_event: "Nuovo evento",
    edit_event: "Modifica evento",
    delete_event: "Elimina evento",
    delete_event_confirmation:
      "Vuoi eliminare «{{title}}»? L’operazione non è reversibile.",
    event_title: "Titolo",
    event_title_placeholder: "Aggiungi un titolo",
    starts: "Inizio",
    ends: "Fine",
    location: "Luogo",
    location_placeholder: "Aggiungi un luogo",
    description: "Descrizione",
    description_placeholder: "Aggiungi note",
    reminder: "Promemoria",
    reminder_none: "Nessun promemoria",
    reminder_at_start: "All’ora di inizio",
    reminder_minutes_before: "{{count}} minuti prima",
    title_required: "Aggiungi un titolo per questo evento",
    invalid_dates: "Inserisci un orario di inizio e di fine valido",
    end_before_start: "L’ora di fine precede quella di inizio",
    weekday_sun: "Dom",
    weekday_mon: "Lun",
    weekday_tue: "Mar",
    weekday_wed: "Mer",
    weekday_thu: "Gio",
    weekday_fri: "Ven",
    weekday_sat: "Sab",
    calendar_navigation: "Navigazione del calendario",
    aster_calendar: "Aster Calendario",
    back_to_mail: "Torna a Mail",
    my_calendars: "I miei calendari",
    attendee_accepted: "Partecipa",
    attendee_declined: "Rifiutato",
    attendee_pending: "In attesa di risposta",
    attendee_tentative: "Forse",
    invite_body_canceled: "{{organizer}} ha annullato {{title}}.",
    invite_body_footer:
      "Per rispondere da un'altra app di calendario, apri il file invite.ics allegato.",
    invite_body_intro: "{{organizer}} ti invita a {{title}}.",
    invite_body_organizer: "Organizzatore: {{organizer}}",
    invite_body_reply: "{{name}} ha risposto {{response}} a {{title}}.",
    invite_body_updated: "{{organizer}} ha aggiornato {{title}}.",
    invite_body_when: "Quando: {{when}}",
    invite_body_where: "Dove: {{where}}",
    invite_canceled_subject: "Annullato: {{title}} @ {{range}}",
    invite_card_add: "Aggiungi al calendario",
    invite_card_cancel: "Evento annullato",
    invite_card_canceled_chip: "Annullato",
    invite_card_guests: "Ospiti",
    invite_card_in_calendar: "Nel tuo calendario",
    invite_card_loading: "Lettura dell'invito...",
    invite_card_organizer_label: "Organizzatore: {{name}}",
    invite_card_organizer_self: "Sei tu a organizzare questo evento.",
    invite_card_remove_canceled: "Rimuovi evento annullato",
    invite_card_removed_toast: "Evento rimosso dal tuo calendario.",
    invite_card_reply: "Risposta al tuo invito",
    invite_card_reply_no_event: "Questo evento non è nel tuo calendario.",
    invite_card_reply_recorded:
      "Questa risposta è ora registrata nel tuo evento.",
    invite_card_reply_unchanged:
      "Questa risposta non ha modificato il tuo evento.",
    invite_card_reply_unmatched:
      "Questa risposta non proviene da un invitato di questo evento, quindi il tuo evento non è cambiato.",
    invite_card_request: "Invito",
    invite_card_unverified_sender:
      "Aster non può confermare che questo invito provenga da {{email}}. Prima di aggiungerlo al calendario o di aprirne i link, assicurati di fidarti del mittente.",
    invite_card_update: "Invito aggiornato",
    invite_card_update_unmatched:
      "Questo messaggio non proviene dall'organizzatore di questo evento, quindi il tuo evento non è cambiato.",
    invite_card_you: "Tu",
    invite_card_reply_sent:
      "La tua risposta è stata inviata all'organizzatore.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Invito: {{title}} @ {{range}}",
    invite_updated_subject: "Invito aggiornato: {{title}} @ {{range}}",
    invite_your_response: "La tua risposta",
    untitled_event: "(Senza titolo)",
    invite_card_join: "Partecipa alla riunione",
    invite_card_calendar_failed:
      "La tua risposta è stata inviata, ma Aster non è riuscito ad aggiungere questo evento al tuo calendario.",
    invite_card_reply_send_failed:
      "Non è stato possibile inviare la tua risposta. Riprova.",
    invite_card_reply_address_unavailable:
      "Aster non ha inviato la tua risposta perché l'indirizzo che ha ricevuto questo invito non può inviare email. Per rispondere, riattiva quell'indirizzo.",
    invite_card_organizer_mismatch:
      "{{sender}} ha inviato questo invito, ma indica {{organizer}} come organizzatore. Se non te lo aspetti, verifica con l'organizzatore prima di rispondere.",
    invite_card_reply_confirm:
      "La tua risposta verrà inviata a {{organizer}}, non al mittente, {{sender}}. Inviala solo se ti fidi di questo organizzatore.",
    invite_card_reply_from: "Rispondi da {{address}}.",
    invite_card_reply_from_confirm:
      "Aster non riesce a stabilire quale dei tuoi indirizzi ha ricevuto questo invito. {{organizer}} vedrà che la tua risposta arriva da {{address}}.",
    invite_card_reply_confirm_send: "Invia risposta",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Recupero dell'account",
    actions: "Azioni",
    active_sessions: "Sessioni attive",
    add_ons: "Componenti aggiuntivi",
    advanced: "Avanzate",
    allowlist: "Elenco consentiti",
    animations: "Animazioni",
    app_lock: "Blocco dell'app",
    auto_archive: "Archiviazione automatica",
    auto_forward: "Inoltro automatico",
    auto_label: "Etichetta automatica",
    auto_clean: "Pulizia automatica",
    auto_logout: "Disconnessione automatica",
    auto_update: "Aggiornamento automatico",
    badge: "Badge",
    badge_count: "Conteggio del badge",
    block: "Blocca",
    bug_report: "Segnalazione di un problema",
    build_info: "Informazioni sulla versione",
    changelog: "Novità",
    checkup: "Controllo",
    children: "Minori",
    code: "Codice",
    composing_and_replies: "Scrittura e risposte",
    configuration: "Configurazione",
    confirmations: "Conferme",
    connect_apple_mail: "Collega Apple Mail",
    contact_support: "Contatta l'assistenza",
    content_protection: "Protezione dei contenuti",
    control: "Controllo",
    create: "Crea",
    create_ghost_alias: "Crea un alias fantasma",
    credits: "Crediti",
    crypto: "Cripto",
    custom: "Personalizzato",
    custom_domain: "Dominio personalizzato",
    dns_records: "Record DNS",
    danger_zone: "Zona a rischio",
    dark_mode: "Modalità scura",
    desktop: "Desktop",
    device: "Dispositivo",
    directories: "Directory",
    display: "Visualizzazione",
    domains: "Domini",
    download: "Scarica",
    duration: "Durata",
    duress_pin: "PIN di emergenza",
    edit: "Modifica",
    email: "Email",
    email_forwarding: "Inoltro delle email",
    email_summary: "Riepilogo via email",
    events: "Eventi",
    export: "Esporta",
    external_accounts: "Account esterni",
    features: "Funzioni",
    format: "Formato",
    forward: "Inoltra",
    generate: "Genera",
    ghost_aliases: "Alias fantasma",
    gmail: "Gmail",
    hardware_keys: "Chiavi di sicurezza",
    imap: "IMAP",
    invite: "Invita",
    invoices: "Fatture",
    key_rotation: "Rotazione delle chiavi",
    keyboard: "Tastiera",
    keyboard_shortcuts: "Scorciatoie da tastiera",
    keys: "Chiavi",
    language: "Lingua",
    language_and_format: "Lingua e formato",
    layout: "Disposizione",
    links: "Link",
    logs: "Registri",
    manage: "Gestisci",
    members: "Membri",
    motion_and_layout: "Movimento e disposizione",
    navigation_panel: "Pannello di navigazione",
    notification_sound: "Suono delle notifiche",
    outlook: "Outlook",
    passkeys: "Passkey",
    password: "Password",
    password_protected_folders: "Cartelle protette da password",
    payment: "Pagamento",
    payment_method: "Metodo di pagamento",
    performance: "Prestazioni",
    plan: "Piano",
    position: "Posizione",
    profile: "Profilo",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Ore di silenzio",
    reading: "Lettura",
    reading_and_conversations: "Lettura e conversazioni",
    reading_pane: "Riquadro di lettura",
    recovery: "Recupero",
    referral_code: "Codice di invito",
    rename_hardware_key: "Rinomina la chiave di sicurezza",
    revoke_smtp_token: "Revoca il token SMTP",
    revoke_device: "Revoca il dispositivo",
    smtp_settings: "Impostazioni SMTP",
    security: "Sicurezza",
    sending: "Invio",
    session: "Sessione",
    sessions: "Sessioni",
    settings: "Impostazioni",
    setup: "Configurazione iniziale",
    sound: "Suono",
    spam: "Spam",
    stats: "Statistiche",
    storage: "Spazio di archiviazione",
    storage_add_on: "Componente di archiviazione",
    subscriptions: "Abbonamenti",
    support: "Assistenza",
    swipe: "Scorrimento",
    test: "Test",
    text: "Testo",
    theme: "Tema",
    threading: "Conversazioni",
    tokens: "Token",
    tracking_protection: "Protezione dal tracciamento",
    translation: "Traduzione",
    undo_send: "Annulla invio",
    vacation_reply: "Risposta di assenza",
    vanguard: "Vanguard",
    vision: "Vista",
  },
  guard: {
    step_up_title: "Conferma la tua identità",
    step_up_description:
      "Per modificare le impostazioni di Guard, inserisci la password.",
    step_up_confirm: "Continua",
    step_up_use_passkey: "Usa una passkey",
    sign_in_waiting_title: "Approva questo accesso",
    sign_in_waiting_description:
      "Apri Aster Mail su un dispositivo in cui hai già effettuato l'accesso e approva questa richiesta.",
    sign_in_number_label: "Il tuo numero",
    sign_in_match_number:
      "Apri Aster Mail sul telefono o su un altro dispositivo approvato, poi inserisci questo numero.",
    sign_in_starting: "Avvio della richiesta…",
    sign_in_completing:
      "Il tuo accesso è approvato e Aster ti sta facendo entrare…",
    sign_in_paused:
      "Ci sono stati troppi tentativi, quindi la richiesta è in pausa. Riprenderà tra poco.",
    sign_in_denied: "Questo accesso è stato rifiutato sull'altro dispositivo.",
    sign_in_expired:
      "Accedi di nuovo per inviare una nuova richiesta ai tuoi dispositivi.",
    sign_in_error:
      "Aster non è riuscito a completare questa richiesta. Per riprovare, accedi di nuovo.",
    sign_in_denied_title: "Accesso negato",
    sign_in_expired_title: "Richiesta scaduta",
    sign_in_error_title: "Accesso non completato",
    sign_in_use_code: "Usa un codice Guard",
    sign_in_code_label: "Codice Guard",
    sign_in_code_hint:
      "Sull'altro dispositivo, apri Impostazioni > Guard per vedere un codice di 5 caratteri.",
    sign_in_code_submit: "Continua",
    sign_in_code_wrong:
      "Il codice non ha funzionato. Controlla l'altro dispositivo e riprova.",
    sign_in_use_rescue: "Usa il codice di soccorso",
    sign_in_rescue_label: "Codice di soccorso",
    sign_in_rescue_hint:
      "Inserisci il codice di soccorso completo, con tutti e cinque i gruppi insieme. L'account si apre dopo un'attesa di 72 ore, e i tuoi dispositivi possono fermarlo.",
    sign_in_rescue_submit: "Avvia il soccorso",
    sign_in_rescue_invalid:
      "Il codice di soccorso non ha funzionato. Controllalo e riprova.",
    sign_in_rescue_incomplete:
      "Questa è solo una parte del codice di soccorso. È un unico codice di 25 caratteri, quindi inserisci tutti e cinque i gruppi insieme.",
    sign_in_rescue_not_allowed:
      "Non è possibile avviare un soccorso da questo accesso. Torna indietro, accedi con la tua password e riprova.",
    sign_in_rescue_paused:
      "Troppi tentativi. Attendi 15 minuti, poi inserisci di nuovo il codice di soccorso.",
    sign_in_rescue_in_progress:
      "Per questo account è già in corso un soccorso. Controlla la tua email per sapere quando termina.",
    sign_in_rescue_failed:
      "Impossibile avviare il soccorso. Controlla la connessione e riprova.",
    sign_in_rescue_only:
      "Nessuno dei tuoi dispositivi può approvare questo accesso, quindi inserisci il codice di soccorso per rientrare.",
    sign_in_code_or_rescue:
      "Nessuno dei tuoi dispositivi può approvare questo accesso. Inserisci un codice di Aster Guard da uno dei tuoi dispositivi oppure usa il codice di soccorso.",
    sign_in_no_approver_title: "Conferma la tua identità",
    setup_on_phone:
      "Per attivare Aster Guard, apri l'app Aster Mail sul telefono e vai a Impostazioni > Aster Guard. Il telefono approva poi i nuovi accessi.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Per attivare Aster Guard, apri l'app Aster Mail sul telefono e vai a Impostazioni > Aster Guard. Non puoi attivarlo qui.",
    error_phone_device_required:
      "Per attivare questa impostazione, aggiungi prima il telefono ad Aster Guard nell'app Aster Mail.",
    error_no_approver:
      "Nessuno dei tuoi dispositivi Aster Guard può approvare questa operazione. Esci, accedi di nuovo e usa il codice di soccorso.",
    sign_in_no_method:
      "Nessun dispositivo può approvare questo accesso e il tuo account non ha un codice di soccorso. Per rientrare, reimposta la password con la chiave di recupero.",
    sign_in_on_hold:
      "L'accesso è in pausa su questo account perché diverse richieste non hanno ricevuto risposta. Riprova tra circa un'ora.",
    sign_in_rescue_started:
      "Soccorso avviato. Potrai accedere dopo il {{date}}. Fino ad allora, qualsiasi dispositivo connesso può fermarlo.",
    sign_in_back: "Torna all'accesso",
    link_device_needs_approver:
      "Guard è attivo per questo account, quindi un dispositivo con Guard deve approvare i nuovi dispositivi. Apri Aster su un dispositivo configurato con Guard e riprova.",
    link_device_keys_changed:
      "Le chiavi del dispositivo sono cambiate durante il collegamento. Ricomincia con un nuovo codice.",
    link_device_replace_old:
      "Questo dispositivo è già collegato al tuo account con chiavi precedenti. Per collegarlo di nuovo, revoca prima il vecchio collegamento.",
    link_device_replace_button: "Revoca il vecchio collegamento e continua",
    link_device_replace_failed:
      "Impossibile revocare il vecchio collegamento. Revocalo in Impostazioni > Sicurezza > Dispositivi attendibili, quindi riprova.",
    link_device_replace_held:
      "Aster Guard trattiene la rimozione del vecchio collegamento per proteggere il tuo account. Al termine dell'attesa, collega di nuovo questo dispositivo.",
    link_device_not_allowed:
      "Questo dispositivo è già collegato al tuo account con chiavi precedenti. Revocalo in Impostazioni > Sicurezza > Dispositivi attendibili, quindi collegalo di nuovo.",
    mail_app_activates_at:
      "Il tuo account ha approvato questo dispositivo. Si attiva il {{date}} e accede in quel momento. Tieni Aster aperto.",
    mail_app_activation_title:
      "In attesa dell'attivazione di questo dispositivo",
    approve_title: "Sei tu ad accedere?",
    approve_description:
      "Un nuovo dispositivo sta cercando di accedere al tuo account. Approvalo solo se hai avviato tu questo accesso.",
    approve_device_label: "Dispositivo",
    approve_location_label: "Posizione",
    approve_time_label: "Ora",
    approve_device: "{{browser}} su {{os}}",
    approve_unknown_device: "Dispositivo sconosciuto",
    approve_device_named: "Nome: «{{name}}»",
    approve_number_label: "Inserisci il numero mostrato sul nuovo dispositivo",
    approve_confirm: "Approva",
    approve_deny: "Rifiuta",
    approve_wrong_number:
      "Il numero non corrisponde. Controlla il nuovo dispositivo e riprova.",
    approve_request_ended:
      "Questa richiesta di accesso è terminata. Per accedere, ricomincia sul nuovo dispositivo.",
    approve_number_rejected:
      "Il numero non corrisponde, quindi Guard ha rifiutato questo accesso. Per accedere, ricomincia sul nuovo dispositivo.",
    approve_unlock_first:
      "Per approvare, sblocca prima Aster su questo dispositivo.",
    approve_keys_changed:
      "Le chiavi del nuovo dispositivo sono cambiate, quindi Aster non può approvarlo. Avvia un nuovo accesso su quel dispositivo.",
    approve_error: "Aster non è riuscito a inviare la tua risposta. Riprova.",
    approve_approved: "Nuovo dispositivo approvato",
    approve_denied: "Accesso rifiutato",
    push_sign_in:
      "Un nuovo dispositivo vuole accedere al tuo account. Apri Aster Mail per controllarlo.",
    push_activity:
      "Il tuo account ha nuova attività di Aster Guard. Apri Aster Mail per controllarla.",
    push_ended: "Una richiesta di accesso al tuo account è terminata.",
    switch_account_title: "Richiesta di accesso per un altro account",
    switch_account_message:
      "Una richiesta di accesso è in attesa per {{email}}. Passa a quell'account per controllarla.",
    switch_account_confirm: "Cambia account",
    link_device_step_up_failed:
      "Aster Guard non è riuscito a confermare la tua identità per questa approvazione. Riprova.",
    code_title: "Codice Guard",
    code_description:
      "Se un nuovo dispositivo chiede un codice Guard, inserisci questo codice su quel dispositivo. Cambia ogni 30 secondi.",
    code_copy: "Copia",
    code_copied: "Codice Guard copiato",
    code_unavailable:
      "Questo dispositivo non ha un codice Guard. Per mostrarne uno qui, approva questo dispositivo da un dispositivo che ha già Aster Guard.",
    code_seconds_left: "Cambia tra {{seconds}} s",
    setup_step_counter: "Passaggio {{step}} di 3",
    setup_choose_title: "Scegli le tue protezioni",
    setup_choose_description:
      "Aster Guard verifica con un dispositivo affidabile prima che le modifiche importanti all'account abbiano effetto. Puoi cambiare queste impostazioni in seguito.",
    setup_new_device_approval: "Approva i nuovi dispositivi",
    setup_new_device_approval_description:
      "Un nuovo dispositivo può accedere solo dopo che lo hai approvato da un dispositivo che usi già.",
    setup_approve_mail_apps: "Approva le app di posta",
    setup_approve_mail_apps_description:
      "Le nuove connessioni Bridge e i token SMTP funzionano solo dopo che li hai approvati.",
    setup_hold_changes: "Trattieni le modifiche sensibili",
    setup_hold_changes_description:
      "Le modifiche sensibili attendono prima di essere applicate, così hai il tempo di annullare quelle che non hai fatto tu.",
    setup_scope_forwarding: "Inoltro e regole di posta",
    setup_scope_recovery_password: "Opzioni di recupero e password",
    setup_scope_security_export:
      "Impostazioni di sicurezza ed esportazioni di dati",
    setup_recovery_wait: "Aggiungi un'attesa al recupero dell'account",
    setup_recovery_wait_description:
      "Il recupero dell'account attende 72 ore, e i tuoi dispositivi approvati possono fermarlo.",
    setup_rescue_title: "Salva il codice di soccorso",
    setup_rescue_description:
      "Se perdi tutti i dispositivi approvati, puoi usare questo codice per disattivare Aster Guard dopo un'attesa di 72 ore. Conservalo in un luogo sicuro, perché Aster non può mostrarlo di nuovo.",
    setup_rescue_copied: "Codice di soccorso copiato",
    setup_rescue_file_heading: "Codice di soccorso di Aster Guard",
    setup_rescue_one_code:
      "Questo è un unico codice, non cinque codici separati. Quando lo usi, inserisci tutti i 25 caratteri.",
    setup_rescue_saved: "Ho salvato il codice di soccorso in un luogo sicuro",
    setup_rescue_confirm_label:
      "Per confermare di averlo salvato, inserisci gli ultimi 5 caratteri del codice di soccorso",
    setup_confirm_title: "Attiva Aster Guard",
    setup_confirm_description:
      "Per finire, conferma la tua identità. Questo dispositivo diventa il tuo primo dispositivo approvato.",
    setup_confirm_button: "Attiva",
    setup_already_on: "Aster Guard è già attivo per questo account.",
    setup_error: "Impossibile attivare Aster Guard. Riprova.",
    setup_wrong_credentials:
      "La password o il codice non sono corretti. Riprova.",
    setup_code_used:
      "Questo codice è già stato usato. Attendi un nuovo codice, poi riprova.",
    setup_locked: "Troppi tentativi. Attendi qualche minuto, poi riprova.",
    setup_done_title: "Aster Guard è attivo",
    setup_done_description:
      "Quando accedi su un nuovo dispositivo, approvalo qui o inserisci il codice Guard qui sotto.",
    section_title: "Aster Guard",
    section_description:
      "Approva i nuovi dispositivi e trattieni le modifiche sensibili da un dispositivo affidabile.",
    section_set_up: "Configura",
    section_off: "Disattivato",
    section_on: "Attivo",
    switches_error:
      "Aster non è riuscito a modificare le impostazioni di Guard. Riprova.",
    switches_joined: "Ora questo browser può approvare gli accessi.",
    switches_paused_until:
      "Le richieste di approvazione sono in pausa fino alle {{time}} a causa di richieste rifiutate ripetute.",
    switches_recovery_wait_pending:
      "L'attesa di recupero inizierà a proteggere il recupero dell'account al termine del periodo di attesa.",
    switches_no_rescue_code:
      "Il tuo account non ha un codice di soccorso. Senza, non potrai rientrare se perdi tutti i dispositivi di approvazione.",
    switches_single_approver:
      "Solo un dispositivo può approvare gli accessi. Se lo perdi, ti servirà il codice di soccorso per rientrare. Per non perdere l'accesso al tuo account, aggiungi un secondo dispositivo di approvazione e conserva il codice di soccorso in un luogo sicuro.",
    rescue_row_title: "Codice di soccorso",
    rescue_row_body:
      "Crea un nuovo codice se hai perso il tuo o pensi che qualcun altro lo abbia visto.",
    rescue_rotate_button: "Crea nuovo codice",
    rescue_rotate_title: "Crea un nuovo codice di soccorso",
    rescue_rotate_description:
      "Quando il nuovo codice entra in vigore, quello vecchio smette di funzionare. Conserva il nuovo codice in un luogo sicuro, perché Aster non può mostrarlo di nuovo.",
    rescue_rotate_confirm: "Usa questo codice",
    rescue_rotate_applied: "Il tuo nuovo codice di soccorso è attivo.",
    rescue_rotate_held:
      "Il tuo nuovo codice di soccorso entra in vigore alle {{time}}.",
    rescue_rotate_error:
      "Impossibile creare un nuovo codice di soccorso. Riprova.",
    switches_not_an_approver:
      "Questo browser non può approvare gli accessi né modificare Guard. Aggiungilo come dispositivo di approvazione per apportare modifiche qui.",
    switches_locked_reason:
      "Solo un dispositivo di approvazione può modificarlo.",
    section_info_title: "Informazioni su Aster Guard",
    section_info_description:
      "Aster Guard chiede a un dispositivo di cui ti fidi di approvare ogni nuovo accesso e trattiene le modifiche rischiose così puoi bloccarle. Solo un dispositivo che approva gli accessi può cambiare queste impostazioni. Se gli interruttori sono attenuati, questo browser non è ancora un dispositivo di approvazione: aggiungilo da un dispositivo affidabile.",
    switches_add_this_browser: "Aggiungi questo browser",
    switches_join_waiting:
      "Su un dispositivo che approva già gli accessi, inserisci questo numero:",
    switches_join_failed: "Questo browser non è stato aggiunto. Riprova.",
    switches_turning_off_at: "Disattivazione alle {{time}}",
    devices_title: "Dispositivi di approvazione",
    devices_this_device: "Questo dispositivo",
    devices_added_at: "Aggiunto {{time}}",
    devices_remove: "Rimuovi",
    devices_remove_title: "Rimuovere questo dispositivo?",
    devices_remove_this_device:
      "Questo dispositivo smetterà di approvare gli accessi e non potrà più modificare le impostazioni di Guard.",
    devices_remove_held: "Questo dispositivo verrà rimosso alle {{time}}.",
    devices_remove_error:
      "Aster non è riuscito a rimuovere il dispositivo. Riprova.",
    devices_removed: "Dispositivo rimosso",
    held_title: "In attesa di conferma",
    held_applies_at: "Effettiva {{time}} ({{left}})",
    held_skip: "Conferma ora",
    held_cancelled: "La modifica è stata annullata.",
    held_skipped: "La modifica è stata applicata.",
    held_error: "Aster non è riuscito ad aggiornare questa modifica. Riprova.",
    held_already_ended:
      "Questa modifica è già terminata, quindi non c'era nulla da annullare.",
    held_stale:
      "Aster non è riuscito ad applicare questa modifica perché il tuo account è cambiato dopo la richiesta.",
    held_toast: "In attesa fino al {{time}}",
    held_toast_confirm:
      "Conferma questa modifica da questo dispositivo per applicarla subito. Altrimenti verrà applicata il {{time}}.",
    held_view: "Visualizza",
    held_kind_forwarding_change: "Modifica dell'inoltro",
    held_kind_mail_rule_change: "Modifica di una regola di posta",
    held_kind_mail_app_activation: "Nuova app di posta",
    held_kind_guard_device_remove:
      "Rimozione di un dispositivo di approvazione",
    held_kind_recovery_email_change: "Modifica dell'email di recupero",
    held_kind_recovery_phone_change: "Modifica del telefono di recupero",
    held_kind_password_change: "Modifica della password",
    held_kind_second_factor_off: "Autenticazione a due fattori disattivata",
    held_kind_data_export: "Esportazione di dati",
    held_kind_pgp_export: "Esportazione della chiave PGP",
    held_kind_guard_switches_off: "Protezione Guard disattivata",
    held_kind_account_recovery: "Recupero dell'account",
    held_kind_rescue: "Soccorso Guard",
    held_kind_rescue_code_rotation: "Nuovo codice di soccorso",
    held_kind_unknown: "Modifica dell'account",
    not_me: "Non sono stato io",
    panic_title: "Proteggi il tuo account",
    panic_description:
      "Guard disconnette tutte le sessioni e i dispositivi non approvati prima di questo, rimuove i dispositivi di approvazione più recenti, annulla le modifiche in attesa e mette in pausa le richieste di accesso per un'ora.",
    panic_confirm: "Proteggi l'account",
    panic_done_title: "Il tuo account è protetto",
    panic_done_info_title: "Cosa è successo",
    panic_done_info_description:
      "Hai segnalato ad Aster Guard che qualcun altro potrebbe usare il tuo account. Per escluderlo, Guard ha disconnesso ogni sessione non approvata prima di questo dispositivo, rimosso gli approvatori aggiunti dopo e annullato ogni modifica in attesa. Email, contatti e impostazioni restano come prima. Ora cambia la password, perché chi è entrato potrebbe conoscerla.",
    panic_done_description:
      "Guard ha protetto il tuo account, ed ecco cosa ha cambiato.",
    panic_signed_out_sessions: "Sessioni disconnesse: {{count}}",
    panic_removed_devices: "Dispositivi rimossi: {{count}}",
    panic_cancelled_changes: "Modifiche annullate: {{count}}",
    panic_change_password: "Cambia password",
    panic_password_later:
      "Per cambiare la password, usa un dispositivo di approvazione da almeno 7 giorni.",
    panic_error: "Aster non è riuscito a proteggere il tuo account. Riprova.",
    panic_needs_approver:
      "Per usare questa funzione, apri Aster Mail su uno dei tuoi dispositivi di approvazione.",
    recovery_held_title: "Il recupero è in attesa",
    recovery_held_body:
      "Guard trattiene il recupero dell'account per 72 ore. La nuova password avrà effetto {{time}}, a meno che un dispositivo di approvazione non lo fermi.",
    rescue_waiting_title: "Soccorso in corso",
    rescue_applied_title: "Soccorso completato",
    rescue_applied_body:
      "Aster Guard è disattivato. Accedi con la password e poi configura di nuovo Guard per proteggere il tuo account.",
    rescue_sign_in: "Accedi",
    rescue_stopped_title: "Soccorso fermato",
    rescue_stopped_body:
      "Un dispositivo connesso al tuo account ha fermato questo recupero, quindi Aster Guard resta attivo.",
    veto_title: "Ferma un soccorso",
    veto_working: "Interruzione del soccorso…",
    veto_done_title: "Soccorso fermato",
    veto_done_body:
      "Il soccorso è fermato e Aster Guard resta attivo. Per proteggere il tuo account, cambia la password.",
    veto_invalid: "Questo link è scaduto o è già stato usato.",
    veto_error:
      "Impossibile fermare il soccorso. Riprova, oppure accedi su un dispositivo approvato per fermarlo.",
    veto_sign_in: "Vai all'accesso",
    veto_prompt:
      "Se non hai chiesto di disattivare Aster Guard o di recuperare il tuo account, interrompi subito la richiesta. Aster Guard resta attivo.",
    veto_confirm: "Interrompi la richiesta",
    rescue_banner: "Qualcuno ha avviato un soccorso che disattiva Aster Guard.",
    rescue_banner_stop: "Ferma soccorso",
    rescue_banner_stopped:
      "Hai fermato il recupero e Aster Guard resta attivo. Se non l'hai avviato tu, cambia subito la password.",
    rescue_banner_error: "Impossibile fermare il soccorso. Riprova.",
    criterion_guard: "Approvazione dei nuovi dispositivi con Aster Guard",
    criterion_guard_turning_off: "In disattivazione",
    approve_request_label: "Dettagli della richiesta di accesso",
    approve_expires_in: "Scade tra {{time}}",
    approve_expired_chip: "Scaduta",
    approve_approved_body: "Il nuovo dispositivo ora può completare l'accesso.",
    approve_denied_body:
      "Il nuovo dispositivo non può accedere. Se non hai provato tu ad accedere, cambia la password per proteggere il tuo account.",
    approve_unknown_location: "Posizione sconosciuta",
    held_empty_title: "Nessuna modifica in sospeso",
    held_empty_body:
      "Quando Guard trattiene una modifica sensibile, appare qui così puoi annullarla.",
    held_count: "In sospeso: {{count}}",
    held_status_chip: "In sospeso",
    held_urgent_chip: "Richiede attenzione",
    held_urgent_body:
      "Se non l'hai avviata tu, annullala ora e proteggi il tuo account.",
    held_progress_label: "Periodo di attesa",
    setup_hold_scopes_title: "Modifiche da trattenere",
    panic_will_sign_out:
      "Disconnette ogni sessione più recente o non approvata",
    panic_will_remove_devices:
      "Rimuove gli approvatori aggiunti dopo questo dispositivo",
    panic_will_cancel_changes: "Annulla ogni modifica in attesa",
    section_protections_count: "{{on}} protezioni attive su {{total}}",
    section_on_description:
      "I tuoi dispositivi approvati proteggono gli accessi e le modifiche sensibili.",
    intro_title: "Aster Guard",
    intro_lead:
      "Con Aster Guard, i tuoi dispositivi approvano ogni nuovo accesso e le modifiche rischiose restano in attesa, così puoi bloccarle.",
    intro_approve_title: "Approva i nuovi accessi",
    intro_approve_body:
      "Digita il numero del nuovo dispositivo su un telefono di cui ti fidi.",
    intro_hold_title: "Trattieni le modifiche rischiose",
    intro_hold_body:
      "Le modifiche a password, recupero e inoltro attendono la tua conferma da un dispositivo attendibile, così puoi fermarle.",
    intro_rescue_title: "Conserva un codice di soccorso",
    intro_rescue_body:
      "Se perdi tutti i dispositivi, il codice di recupero ti fa rientrare, e nessuno in Aster può disattivare Guard al posto tuo.",
    intro_note:
      "Aster Guard è gratuito con ogni piano e la configurazione richiede circa un minuto.",
    intro_start: "Configura Aster Guard",
    intro_not_now: "Non ora",
    section_header_on: "Aster Guard è attivo",
    section_header_off: "Aster Guard è disattivato",
    section_header_on_description:
      "I nuovi accessi richiedono l'approvazione di uno dei tuoi dispositivi.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Protezioni",
    section_off_description:
      "Aster Guard è disattivato. Configuralo per approvare i nuovi dispositivi da un dispositivo attendibile.",
    setup_scope_forwarding_description:
      "I nuovi indirizzi di inoltro e le modifiche alle regole di posta attendono prima di essere applicati.",
    setup_scope_recovery_password_description:
      "Le modifiche alla password e i nuovi indirizzi email o numeri di recupero attendono prima di essere applicati.",
    setup_scope_security_export_description:
      "La disattivazione dell'autenticazione a due fattori e l'esportazione di dati o chiavi attendono prima di essere applicate.",
    panic_sessions_label: "sessioni disconnesse",
    panic_sessions_label_one: "sessione disconnessa",
    panic_sessions_label_other: "sessioni disconnesse",
    panic_devices_label: "dispositivi rimossi",
    panic_devices_label_one: "dispositivo rimosso",
    panic_devices_label_other: "dispositivi rimossi",
    panic_changes_label: "modifiche annullate",
    panic_changes_label_one: "modifica annullata",
    panic_changes_label_other: "modifiche annullate",
    error_paused:
      "Aster Guard ha messo in pausa questa richiesta dopo troppi tentativi. Puoi riprovare alle {{time}}.",
    error_paused_soon:
      "Aster Guard ha messo in pausa questa richiesta dopo troppi tentativi. Riprova tra un momento.",
    error_too_many:
      "Questo account ha troppe richieste di accesso in questo momento. Puoi riprovare alle {{time}}.",
    error_too_many_soon:
      "Questo account ha troppe richieste in questo momento. Attendi un momento, poi riprova.",
    error_request_gone:
      "Questa richiesta è scaduta o ha già ricevuto risposta su un altro dispositivo.",
    error_device_required:
      "Solo un dispositivo approvato può farlo. Usa un dispositivo che hai approvato per Aster Guard.",
    error_not_allowed:
      "Questo dispositivo non può farlo. Usa un altro dispositivo approvato.",
    error_disabled:
      "Aster Guard è disattivato per questo account, quindi non c'è nulla da approvare.",
    error_request_conflict:
      "Un altro dispositivo ha modificato questa richiesta nello stesso momento. Aggiorna la pagina e riprova.",
    error_last_device:
      "Questo è l'unico dispositivo approvato per Aster Guard, quindi non puoi rimuoverlo né disconnetterlo. Approva prima un altro dispositivo o disattiva Aster Guard.",
    error_backup_device_required:
      "Per attivare Aster Guard, accedi prima ad Aster su un secondo dispositivo, come il tuo telefono o un altro computer.",
    step_phone_title: "Attivalo dal telefono",
    step_phone_body: "Apri Aster Mail e vai su Impostazioni > Aster Guard.",
    step_device_title: "Aggiungi un secondo dispositivo",
    step_device_body: "Accedi da un altro telefono o computer per avere una riserva.",
    error_device_pending:
      "Questo dispositivo potrà approvare richieste a partire dalle {{time}}.",
    error_device_pending_soon:
      "Questo dispositivo non è ancora approvato. Potrà approvare richieste tra pochi minuti.",
    error_held:
      "Aster Guard trattiene questa modifica per proteggere il tuo account. Verrà applicata alle {{time}}, a meno che tu non la annulli.",
    error_held_soon:
      "Aster Guard trattiene questa modifica per proteggere il tuo account. Verrà applicata a breve, a meno che tu non la annulli.",
    error_upgrade:
      "Questa versione di Aster Mail non è aggiornata. Aggiorna l'app, poi riprova.",
    error_action_invalid:
      "Aster Guard non è riuscito a verificare la firma di questo dispositivo. Ricarica la pagina e riprova.",
    error_step_up: "Per continuare, conferma di nuovo la tua identità.",
    step_up_password_wrong: "La password non è corretta.",
    step_up_password_wrong_held:
      "La password non è corretta. Finché una modifica della password è in attesa, inserisci la password attuale, non quella nuova.",
    step_up_code_wrong:
      "Il codice di autenticazione non è corretto. Inserisci il codice attuale dalla tua app di autenticazione.",
    step_up_code_required:
      "Inserisci il codice di 6 cifre dalla tua app di autenticazione.",
    step_up_key_failed:
      "Non è stato possibile verificare la tua chiave di sicurezza. Riprova.",
    step_up_attempts_left:
      "Hai ancora {{count}} tentativi prima che il tuo account venga bloccato per 15 minuti.",
    step_up_attempts_left_one:
      "Hai ancora 1 tentativo prima che il tuo account venga bloccato per 15 minuti.",
    step_up_attempts_left_other:
      "Hai ancora {{count}} tentativi prima che il tuo account venga bloccato per 15 minuti.",
    step_up_locked:
      "Troppi tentativi non corretti, quindi il tuo account è bloccato. Puoi riprovare alle {{time}}.",
    step_up_locked_soon:
      "Troppi tentativi non corretti. Attendi un momento, poi riprova.",
    step_up_description_password_held:
      "Una modifica della password è in attesa. Per confermare la tua identità, inserisci la password attuale, non quella nuova. Se usi un'app di autenticazione, inserisci anche il suo codice.",
    error_device_keys:
      "Le chiavi Aster Guard di questo dispositivo non sono valide. Rimuovi il dispositivo da Aster Guard, poi aggiungilo di nuovo.",
    error_device_unknown:
      "Aster Guard non riconosce questo dispositivo. Aggiungilo di nuovo nelle impostazioni di Aster Guard.",
    error_veto_invalid:
      "Non puoi più fermare questo soccorso perché è già terminato o è già stato fermato.",
    error_offline: "Sei offline. Controlla la connessione e riprova.",
    sign_in_paused_until:
      "Ci sono stati troppi tentativi, quindi questa richiesta è in pausa fino alle {{time}}.",
    sign_in_again: "Accedi di nuovo",
    sign_in_on_hold_title: "Accesso in pausa",
    sign_in_on_hold_until:
      "L'accesso è in pausa su questo account perché diverse richieste sono rimaste senza risposta. Puoi riprovare alle {{time}}.",
    switches_join_denied:
      "L'altro dispositivo ha rifiutato la richiesta di aggiungere questo browser.",
    switches_join_expired:
      "La richiesta di aggiungere questo browser è scaduta. Riprova e approvala sull'altro dispositivo.",
    setup_who_for:
      "Aster Guard è pensato per gli account ad alto rischio. Dopo la configurazione, ogni nuovo accesso deve essere approvato da un dispositivo che hai approvato, e disattivare Aster Guard richiede 24 ore.",
    setup_only_device_warning:
      "Questo browser diventa il tuo unico dispositivo approvato. Se non puoi più accedervi, ti servirà il codice di soccorso per accedere.",
    setup_carry_device_tip:
      "Dopo la configurazione, approva un dispositivo che porti sempre con te, come il tuo telefono.",
    intro_hold_timing_body:
      "Le modifiche a password e sicurezza attendono 24 ore, l'inoltro e le regole della posta 1 ora e le modifiche di recupero 72 ore, così puoi fermarle.",
    setup_progress_keys:
      "Passaggio 1 di 3: creazione delle chiavi di questo dispositivo",
    setup_progress_server:
      "Passaggio 2 di 3: attivazione di Aster Guard per il tuo account",
    setup_progress_device:
      "Passaggio 3 di 3: salvataggio di questo dispositivo come approvato",
    setup_retry: "Riprova",
  },
  settings_keywords: {
    date_headers:
      "data, intestazioni, raggruppa, sezioni, oggi, ieri, settimana, mese, meno recenti, comprimi, mittente, da",
    theme_dark: "modalità scura, tema scuro, modalità notte, tema",
    theme_light: "modalità chiara, tema chiaro, tema",
    theme_system:
      "tema di sistema, tema automatico, come il dispositivo, segui sistema",
    theme_sync_across_devices:
      "sincronizza tema, tema per dispositivo, tema del dispositivo, tema separato",
    hide_scrollbars:
      "barre di scorrimento, nascondi barre di scorrimento, scorrimento, scroll",
    custom_theme_colors_title:
      "colori del tema, viola, verde, rosa, arancione, verde acqua, indaco, ambra, ciano, ardesia, blu aster, blu, lime, fucsia, magenta, smeraldo, nero, scuro, oled, colore di accento",
    custom_theme_title:
      "colore personalizzato, tavolozza, palette, colore base, tema premium, starplan",
    font_choice_title:
      "carattere, tipo di carattere, font, famiglia di caratteri, starplan",
    writing_font_title: "carattere dell'editor, scrittura",
    email_font_choice_title:
      "monospazio, carattere dei messaggi, carattere di lettura, font email, courier",
    density: "densità, compatto, comodo, spaziatura layout",
    settings_search_language: "lingua, impostazioni locali, regione, paese",
    date_format: "formato data, gg/mm/aaaa, mm/gg/aaaa, stile data",
    time_format: "formato ora, 12 ore, 24 ore, orologio",
    time_zone: "fuso orario, utc, regione, ora locale",
    alias_display_name_label:
      "cambia nome, nome utente, nickname, foto profilo, avatar, immagine, cambia foto",
    common_recovery_email_label:
      "email di recupero, email di backup, email di ripristino, password dimenticata",
    session_timeout:
      "disconnessione automatica, logout automatico, timeout inattività, esci automaticamente",
    timeout_duration:
      "durata della sessione, disconnetti dopo, tempo di inattività, durata inattività",
    key_rotation_interval:
      "ruota le chiavi automaticamente, pianificazione rotazione, età della chiave, frequenza di rotazione",
    key_history_limit:
      "chiavi vecchie, conserva le chiavi precedenti, archivio chiavi, numero di chiavi",
    common_delete_account:
      "elimina account, chiudi account, rimuovi account, cancella account",
    font_size: "dimensione testo, dimensione carattere, testo più grande, zoom",
    reduce_motion: "riduci movimento, animazioni, transizioni",
    high_contrast: "contrasto, alto contrasto, visibilità, accessibilità",
    common_change_password_label:
      "cambia password, reimposta password, aggiorna password, modifica password",
    criterion_two_factor:
      "2FA, autenticazione a due fattori, TOTP, app di autenticazione, OTP, google authenticator, due fattori",
    settings_search_passkeys:
      "passkey, FIDO, webauthn, biometria, face id, touch id, impronta digitale, chiave di sicurezza, YubiKey, FIDO2, chiave USB, rinomina passkey",
    backup_codes: "codici di backup, codici di recupero, codici monouso",
    settings_search_account_recovery:
      "recupero account, ripristina account, password dimenticata, metodi di recupero",
    feature_recovery_codes:
      "codici di recupero, rigenera codici, codici di backup, frase di recupero, codici monouso",
    settings_search_active_sessions:
      "sessioni attive, esci da tutti i dispositivi, disconnetti ovunque, cronologia accessi",
    link_device:
      "aggiungi dispositivo, associa dispositivo, accedi da un altro dispositivo, codice dispositivo",
    account_security_review_cta:
      "controllo sicurezza, verifica sicurezza, punteggio protezione, protezione account",
    export_public_key_label:
      "esporta chiave pubblica, scarica chiave pubblica, condividi chiave pubblica, algoritmo chiave, ECC, curve25519, RSA",
    export_private_key_label:
      "esporta chiave privata, scarica chiave privata, backup chiave privata, importa chiave, carica chiave, ripristina chiave",
    rotate_keys_now:
      "ruota chiavi, rotazione chiave, nuova chiave, rigenera chiave, chiave di crittografia",
    feature_recovery_codes_encryption:
      "codici di recupero, rigenera codici, codici di backup",
    storage_format_title: "formato di archiviazione, IPFS, decentralizzato",
    attach_public_key_title: "allega chiave pubblica, condividi la mia chiave, file chiave pgp, asc",
    obscure_subject_title:
      "nascondi oggetto, oggetto crittografato, intestazioni protette, oggetto cifrato",
    trusted_devices:
      "dispositivi attendibili, dispositivi ricordati, elenco dispositivi, dispositivi fidati",
    trusted_devices_revoke:
      "revoca dispositivo, rimuovi dispositivo, non considerare attendibile, revoca",
    sign_out_all_other:
      "esci da altri dispositivi, disconnetti altri dispositivi, esci ovunque, chiudi sessioni",
    create_alias: "nuovo alias, aggiungi alias, crea alias, email mascherata",
    settings_search_custom_domain:
      "dominio personalizzato, aggiungi dominio, configura dominio, proprio dominio",
    domain_purchase_banner_cta:
      "acquista dominio, compra dominio, registra dominio, cerca dominio, nuovo dominio",
    verify_all_records:
      "verifica dominio, verifica record, configurazione DNS, verifica DNS",
    settings_search_dns_records: "record DNS, record MX, DKIM, SPF, DMARC",
    common_delete_alias: "elimina alias, rimuovi alias, disattiva alias",
    current_plan: "piano attuale, piano, abbonamento, livello",
    manage_plan:
      "gestisci piano, aggiorna piano, upgrade, cambia piano, pro, star, supernova",
    cancel_subscription: "annulla abbonamento, disdici, disdetta, downgrade",
    settings_search_payment_method:
      "metodo di pagamento, carta di credito, aggiungi carta, aggiorna carta",
    billing_history:
      "cronologia fatturazione, fatture, ricevute, pagamenti precedenti",
    settings_search_storage_add_on:
      "spazio aggiuntivo, acquista spazio, più spazio, archiviazione extra",
    your_referral_link:
      "link di invito, codice referral, codice invito, condividi codice",
    copy_link: "copia link, invita un amico, consiglia, condividi",
    gmail_import:
      "importa da Gmail, importazione Google, migra da Gmail, Gmail",
    outlook_import:
      "importa da Outlook, importazione Microsoft, migra da Outlook, Outlook",
    manual_import:
      "importazione manuale, importa da IMAP, importazione IMAP, importazione POP3, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, scarica Bridge, programma di installazione, Bridge desktop, Thunderbird, Apple Mail, Mail per Mac",
    bridge_cli_name:
      "riga di comando, CLI, terminale, headless, SSH, server, aster-bridge",
    smtp_tokens:
      "impostazioni SMTP, server SMTP, porta SMTP, posta in uscita, impostazioni IMAP, server IMAP, posta in arrivo, POP3, JMAP",
    settings_search_connect_apple_mail:
      "collega Apple Mail, configura Apple Mail, Mail per Mac",
    common_push_notifications:
      "notifiche push, attiva notifiche, disattiva notifiche",
    desktop_notifications:
      "notifiche desktop, notifiche del browser, avvisi di sistema",
    ext_v2_notify_sources_title:
      "origini delle notifiche, account esterni, account collegati, notifiche dell'account",
    notification_sound:
      "suono notifica, suono nuova email, audio, tono, riproduci suono, silenzia",
    iconic_sounds:
      "effetti sonori, audio, tono, suono di invio, annulla invio, suoni Aster",
    badge_count_setting:
      "badge non letti, contatore, badge icona app, numero non letti",
    toast_position:
      "posizione notifiche, posizione popup, in alto a destra, in basso a destra, in alto a sinistra, in basso a sinistra",
    add_signature: "aggiungi firma, nuova firma, crea firma",
    signature_mode:
      "modifica firma, modalità firma, firma HTML, testo formattato, firma in testo semplice, automatica, manuale",
    create_template: "crea modello, nuovo modello, aggiungi modello",
    email_templates_title:
      "modelli email, gestisci modelli, modifica modello, elimina modello",
    settings_search_reading_pane:
      "riquadro di lettura, riquadro anteprima, vista divisa",
    settings_view_mode:
      "vista impostazioni, impostazioni in popup, impostazioni a schermo intero, finestra impostazioni, apri impostazioni",
    feature_undo_send: "annulla invio, richiama email, ritira messaggio",
    family_filters_action_mark_read: "segna come letto, letto, non letto",
    auto_advance:
      "avanzamento automatico, email successiva, apri successiva, apertura automatica",
    swipe_actions: "azioni di scorrimento, gesti di scorrimento, swipe",
    alias_pref_unsubscribe_block_contact:
      "blocca mittente, lista nera, elenco bloccati, banna mittente",
    settings_search_allowlist:
      "lista consentiti, whitelist, mittenti sicuri, mittenti attendibili",
    mail_rules_create_rule:
      "crea regola, aggiungi regola, nuovo filtro, crea filtro, filtri, filtro email, organizza posta",
    settings_search_auto_label:
      "etichetta automatica, etichettatura automatica, tagga email",
    settings_search_auto_archive:
      "archiviazione automatica, archivia automaticamente",
    mail_move_to_folder: "sposta nella cartella, cartella, organizza",
    smtp_token_generate:
      "genera token, token SMTP, password SMTP, password per app, crea token, revoca token, elimina token",
    your_feedback:
      "invia feedback, il tuo feedback, segnala un bug, segnalazione bug, richiesta funzionalità, suggerisci funzionalità",
    other_ways_to_reach:
      "contatta assistenza, supporto, ottieni aiuto, ticket di assistenza, contattaci",
    developer_mode: "modalità sviluppatore, modalità debug, sviluppatori",
    network: "rete, log richieste, log API, connettività",
    updates_check_now:
      "controlla aggiornamenti, aggiorna ora, nuova versione, cerca aggiornamenti",
    settings_search_auto_update:
      "aggiornamento automatico, aggiornamenti automatici, aggiorna automaticamente",
    updates_release_notes:
      "note di rilascio, registro modifiche, novità, changelog",
    storage_member_allocation_title:
      "spazio della famiglia, assegna spazio, spazio per membro",
    family_invite_member: "invita membro, invita familiare, aggiungi membro",
    fam_org_tab_members:
      "membri, gestisci membri famiglia, membri della famiglia",
    fam_kids_tab: "bambini, figli, account per bambini, account figlio",
    email_view_mode:
      "modalità visualizzazione email, popup, vista divisa, pagina intera, apri email, layout di lettura",
    close_popup_on_outside_click:
      "chiudi popup, clic esterno, clicca fuori, chiudi finestra",
    open_popup_maximized: "popup, schermo intero, massimizza, apri ingrandito",
    compose_window_mode:
      "finestra di composizione, popup mobile, composizione a schermo intero, composizione ridotta, layout composizione",
    reduce_transparency: "riduci trasparenza, trasparenza, sfocatura, opaco",
    underline_links: "sottolinea link, link, sottolineatura, collegamenti",
    dyslexia_friendly_font:
      "dislessia, carattere per dislessia, OpenDyslexic, carattere leggibile",
    text_spacing:
      "spaziatura testo, spaziatura lettere, interlinea, spaziatura",
    compact_mode: "modalità compatta, densità, spaziatura, più contenuti",
    common_enable_shortcuts:
      "scorciatoie da tastiera, tasti di scelta rapida, combinazioni di tasti, navigazione da tastiera, lettore schermo, accessibilità",
    common_keyboard_shortcuts:
      "scorciatoie da tastiera, elenco scorciatoie, tasti rapidi, vedi tutte le scorciatoie",
    low_network_mode_label:
      "modalità rete lenta, rete, prestazioni, connessione lenta, connessione a consumo, risparmio dati, testo semplice, larghezza di banda, offline",
    primary_address_label:
      "indirizzo principale, indirizzo email, email principale",
    change_address: "cambia indirizzo, rinomina, nuovo indirizzo, cambia email",
    common_inactivity_window:
      "periodo di inattività, logout automatico, timeout sessione, inattività",
    common_reset_all_settings:
      "ripristina impostazioni, impostazioni predefinite, valori predefiniti, ripristino di fabbrica",
    settings_search_quiet_hours:
      "non disturbare, ore silenziose, silenzio, pianificazione, orari silenziati",
    toast_duration:
      "durata notifiche, durata popup, quanto tempo, tempo di visualizzazione",
    notification_content:
      "privacy, nascondi mittente, nascondi oggetto, anteprima notifica, schermata di blocco, contenuto",
    new_emails: "nuove email, notifica nuova posta, avviso posta in arrivo",
    replies: "risposte, notifiche risposte, notifica di risposta",
    send_test_notification:
      "notifica di prova, invia notifica di prova, prova notifica",
    muted_categories:
      "categorie silenziate, silenzia categoria, offerte, newsletter, social, notifiche, acquisti, discussioni, finanza, viaggi, shopping, promozioni, aggiornamenti",
    translate_incoming:
      "traduci posta in arrivo, traduzione, traduci, lingua, bergamot",
    translate_my_languages: "lingue che leggi, lingue conosciute, non tradurre",
    translate_never_languages:
      "non tradurre mai, salta traduzione, escludi lingua",
    translation_packs:
      "pacchetti lingua, pacchetti scaricati, scarica, spazio, offline, rimuovi modelli",
    conversation_grouping:
      "raggruppa conversazioni, thread, vista conversazione, raggruppa email, raggruppa per thread",
    conversation_order:
      "ordine conversazione, prima i meno recenti, prima i più recenti, ordine thread",
    thread_count_position:
      "posizione contatore thread, contatore conversazione, posizione badge",
    reading_pane_position:
      "posizione riquadro di lettura, riquadro anteprima, a destra, in basso, nascosto",
    force_dark_mode_emails:
      "email in modalità scura, forza tema scuro, inverti email, modalità scura email",
    sidebar_width:
      "larghezza barra laterale, dimensione barra laterale, larghezza pannello",
    minimize_sidebar:
      "riduci barra laterale, comprimi barra laterale, nascondi barra laterale",
    show_reply_buttons:
      "pulsante rispondi, pulsante inoltra, nascondi rispondi, meno ingombro",
    show_inbox_footer:
      "piè di pagina, barra spazio, nascondi piè di pagina, barra inferiore",
    show_side_panel:
      "pannello laterale, barra contatti, mostra pannello laterale, disattiva pannello laterale",
    sidebar_layout:
      "layout barra laterale, riordina barra laterale, nascondi cartelle, nascondi etichette, nascondi alias, ordine barra laterale, pannello sinistro",
    default_reply:
      "risposta predefinita, rispondi a tutti, rispondi al mittente",
    auto_save_recipients_to_contacts:
      "salva contatti automaticamente, destinatari recenti, rubrica, salvataggio automatico contatti",
    reactions_enabled: "reazioni, reazioni emoji, pollice in su, mi piace",
    emoji_skin_tone: "emoji, tonalità pelle, colore pelle, reazioni, mano",
    purge_locked_folder_on_delete:
      "svuota cartella protetta, elimina definitivamente, distruggi posta, elimina cartella protetta",
    protected_folders:
      "cartelle protette, password cartella, blocca cartella, sblocca cartella",
    folder_lock_mode:
      "modalità blocco cartella, blocca all'uscita, sbloccata per la sessione",
    cancellation_period:
      "periodo di annullamento, ritardo invio, finestra annulla invio, secondi, invio ritardato, invio programmato",
    confirm_delete:
      "conferma eliminazione, chiedi prima di eliminare, conferma cancellazione",
    confirm_permanent_delete:
      "conferma eliminazione definitiva, chiedi prima di eliminare definitivamente",
    confirm_archive: "conferma archiviazione, chiedi prima di archiviare",
    confirm_spam: "conferma spam, chiedi prima di segnalare spam",
    spam_filter_enabled:
      "filtro spam, filtro posta indesiderata, posta indesiderata, impostazioni spam, sensibilità spam, basso medio alto",
    tracking_protection_enabled:
      "protezione dal tracciamento, blocco tracker, protezione privacy, antitracciamento",
    block_spy_pixels:
      "blocca pixel spia, pixel di tracciamento, pixel 1x1, tracciamento aperture",
    block_tracking_links:
      "pulisci link di tracciamento, UTM, tracciamento link, rimuovi parametri",
    remote_image_loading:
      "immagini remote, blocca immagini remote, carica immagini, immagini esterne, chiedi prima di caricare",
    block_remote_fonts_label:
      "blocca caratteri remoti, font esterni, web font, caratteri esterni",
    block_remote_css_label:
      "blocca CSS remoto, fogli di stile esterni, stili remoti",
    image_cache_label: "cache immagini, immagini salvate, conserva immagini",
    image_prefetch_label:
      "precarica immagini, carica immagini all'arrivo, tracciamento apertura",
    image_cache_clear_label: "cancella immagini salvate, svuota cache immagini",
    strip_exif_on_compose_label:
      "rimuovi metadati immagini, EXIF, rimozione metadati, privacy immagini",
    send_error_reports_label:
      "invia segnalazioni errori, telemetria, diagnostica, report arresti anomali",
    prefer_plain_text_label:
      "preferisci testo semplice, versione testo semplice, alternativa testuale, multipart",
    html_rendering_mode_label:
      "blocca HTML, solo testo semplice, disattiva HTML, rendering HTML",
    settings_search_app_lock:
      "blocco app, blocco con PIN, blocca app, codice PIN",
    settings_search_duress_pin:
      "PIN di coercizione, PIN antipanico, PIN falso, coercizione",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, protezione avanzata, blocco totale, modalità isolamento",
    info_login_alerts_title:
      "avvisi di accesso, notifica nuovo accesso, avvisi login",
    external_link_warnings:
      "avvisi link esterni, avviso link, link sospetti, conferma link",
    unsubscribe_confirm:
      "annulla iscrizione, conferma annullamento iscrizione, mailing list",
    settings_search_vacation_reply:
      "risposta automatica, fuori ufficio, assenza, messaggio di assenza, risponditore automatico, ferie",
    auto_forward_tab_label:
      "inoltro automatico, inoltro, inoltra email, inoltra tutta la posta, reindirizza posta",
    settings_search_external_accounts:
      "account esterni, account collegati, sincronizzazione Gmail, recupera posta, altra casella",
    export_title:
      "esporta email, scarica posta, backup email, mbox, eml, esporta contatti, gestione iscrizioni, annulla iscrizione, newsletter, mailing list",
    folder_retention_add:
      "aggiungi pulizia automatica, pulizia cartella, conservazione, eliminazione automatica, elimina email vecchie, scadenza email, più vecchie di",
    inbox_categories:
      "categorie posta in arrivo, schede, schede categoria, ordina posta, principale, offerte, newsletter, social, notifiche, acquisti, finanza, viaggi, promozioni",
    learn_from_category_moves:
      "imparare, mittenti appresi, ricorda categoria, ordinamento automatico, categoria del mittente, dimentica, cancella mittenti appresi, reimposta categorie apprese",
    custom_categories_title:
      "categorie personalizzate, aggiungi categoria, nuova categoria, scheda personalizzata",
    settings_search_ghost_aliases:
      "alias fantasma, modalità fantasma, alias temporaneo, email temporanea, indirizzo usa e getta, indirizzo anonimo, email mascherata, nascondi email",
    ghost_aliases_compose_cta:
      "scrivi in modalità fantasma, composizione fantasma, invio anonimo",
    settings_search_directories:
      "directory, chiave directory, creazione automatica alias, alias jolly, directory catch-all",
    catch_all_label:
      "catch-all, indirizzo catch-all, ricevi tutto, jolly, qualsiasi indirizzo",
    settings_search_credits:
      "crediti, saldo crediti, ricarica, crediti referral, transazioni, usa crediti per rinnovi",
    settings_search_build_info:
      "info build, versione, release, numero build, ambiente, piattaforma",
    crypto_status:
      "stato crittografico, vault, impronta digitale, età chiave, WKD, keyserver, KDF",
    email_statistics:
      "statistiche email, email totali, spazio usato, numero non letti",
    service_worker: "service worker, SW, cache, PWA, offline",
    vision: "vista, visibilità, contrasto, ipovisione, bassa visione",
    reading: "lettura, leggibilità, testo, comfort di lettura",
    motion_layout: "movimento e layout, animazione, movimento, layout, densità",
    low_network_mode_section_title:
      "prestazioni, velocità, lento, veloce, dati",
    display_name:
      "nome visualizzato, nome, nome completo, il tuo nome, nome mittente, profilo",
    badges_show_on_profile: "mostra nel profilo, badge, profilo, distintivo",
    badges_show_in_signature: "mostra nella firma, badge, firma, distintivo",
    badges_active_badge: "badge attivo, distintivo, premio, scegli badge",
    common_recovery_email:
      "indirizzo email di recupero, email di backup, email di ripristino, password dimenticata",
    recovery_email_reminder:
      "promemoria email di recupero, promemoria di recupero, nascondi promemoria, non mostrare più",
    auth_display_name_optional:
      "nome visualizzato, nome, nome completo, il tuo nome, nome mittente, profilo",
    auth_profile_color: "colore profilo, colore avatar, colore iniziali",
    alias_delivery_folder:
      "consegna a, cartella, destinazione, instrada posta alias",
    alias_delivery_label: "etichetta, tag, etichetta alias",
    alias_apply_existing:
      "applica alla posta esistente, posta esistente, ordina posta vecchia, applica ai messaggi precedenti",
    alias_note_label: "nota, promemoria, commento, descrizione",
    alias_watch_label:
      "avviso, allerta, mittente inatteso, indirizzo divulgato, indirizzo venduto, spam",
    common_websites: "siti web, siti, registrazioni, domini usati",
    alias_sent_mail_label: "posta inviata, inviato da alias, in uscita",
    alias_rules_title: "regole, regole alias, filtri, filtro alias",
    alias_sender_pin_mode_label:
      "modalità, fissa mittente, mittenti consentiti, blocca mittente",
    alias_pref_section:
      "preferenze, preferenze alias, impostazioni predefinite alias, opzioni alias",
    alias_pref_default_domain:
      "dominio predefinito, dominio alias, dominio nuovi alias",
    alias_pref_sender_format:
      "formato mittente, nome mittente, mittente inoltrato, formato visualizzazione",
    alias_pref_readable_reverse:
      "alias inverso, alias di risposta, indirizzo mittente",
    alias_pref_unsubscribe_action:
      "annulla iscrizione, pulsante annulla iscrizione, newsletter, disiscriviti",
    alias_pref_disabled_response:
      "risposta posta bloccata, rimbalzo, rifiuta, posta bloccata, alias disattivato",
    alias_pref_delete_action: "elimina alias, rimuovi alias, cestino alias",
    sending_blocks_title:
      "invio alias, invia da alias, disattiva invio, blocca invio, solo ricezione",
    email_aliases:
      "alias email, alias, indirizzo alternativo, email mascherata, indirizzo di inoltro",
    alias_directories_title:
      "directory, creazione automatica, jolly, alias catch-all",
    allowlist_title:
      "lista consentiti, whitelist, mittenti sicuri, mittenti attendibili, mai spam",
    interface_zoom:
      "dimensione interfaccia, zoom, scala, scala interfaccia, più grande, più piccolo",
    theme:
      "tema, modalità scura, modalità chiara, modalità notte, combinazione colori, aspetto",
    language_format_title:
      "lingua e formato, lingua, regione, formato data, formato ora",
    language: "lingua, traduzione, lingua interfaccia, regione",
    week_starts_on:
      "primo giorno della settimana, inizio settimana, lunedì, domenica, sabato, calendario",
    auto_forward_title:
      "inoltro automatico, inoltro, inoltra email, reindirizza posta",
    reading_and_conversations:
      "lettura e conversazioni, lettura, conversazioni, thread, visualizzazione posta in arrivo",
    calendar_invitations:
      "calendario, invito, riunione, evento, aggiungi automaticamente",
    mark_as_read:
      "segna come letto, stato di lettura, non letto, conferma di lettura, ritardo",
    emails_per_page:
      "email per pagina, dimensione pagina, per pagina, paginazione, risultati, lunghezza elenco",
    continuous_scrolling:
      "scorrimento infinito, scorrimento continuo, elenco continuo, pagine, paginazione, carica altro",
    relative_dates:
      "date relative, relativo, oggi, ieri, data e ora, data, ora",
    show_alias_indicators:
      "indicatori alias, alias, indicatore, badge, consegnato a",
    sender_pictures:
      "immagini mittente, avatar, immagine, foto, iniziali, profilo",
    sender_logos:
      "loghi aziendali, azienda, logo, favicon, marchio, icona marchio, icona aziendale",
    translation: "traduzione, traduci, lingua, lingua straniera",
    navigation_panel:
      "pannello di navigazione, barra laterale, navigazione, pannello sinistro, cartelle",
    composing_and_replies:
      "composizione e risposte, scrivi, componi, rispondi, risposte",
    compose_from_selected_alias:
      "scrivi da alias selezionato, alias, mittente, da, nuovo messaggio",
    undo_send: "annulla invio, richiama email, ritarda invio, interrompi invio",
    enable_undo_send:
      "attiva annulla invio, richiama email, ritarda invio, interrompi invio",
    sent_mail: "inviata, copie inviate, salva posta inviata",
    save_sent_copies: "inviata, copie inviate, salva posta inviata",
    confirmations: "conferme, conferma, chiedi prima, sei sicuro",
    spam_filtering_title: "filtro spam, spam, posta indesiderata, filtro",
    spam_sensitivity:
      "sensibilità spam, livello spam, aggressivo, basso, medio, alto",
    auto_delete_spam_after:
      "elimina spam automaticamente, svuota spam, elimina posta indesiderata, conservazione spam",
    mail_trash: "cestino, elementi eliminati, posta eliminata, spazzatura",
    auto_delete_trash_after:
      "svuota cestino automaticamente, svuota cestino, elimina cestino, conservazione cestino",
    advanced: "avanzate, impostazioni avanzate, app desktop, avvio",
    default_email_app:
      "app email predefinita, mailto, client predefinito, gestore email",
    launch_at_login:
      "avvio automatico, apri all'accesso, avvia all'avvio del computer, esecuzione automatica",
    start_minimized:
      "avvia ridotto a icona, ridotto, in background, nascosto all'avvio, area di notifica",
    close_to_tray:
      "area di notifica, barra di sistema, in background, continua l'esecuzione, chiudi finestra",
    hide_dock_on_close: "Dock, barra dei menu, selettore app, nascondi app",
    download_location: "download, scaricare, cartella, posizione, salva in, percorso download, allegati",
    sidebar_mail_items: "elementi posta, barra laterale, caselle di posta, cartelle, mostra cartelle, nascondi cartelle",
    sidebar_show_all_folders: "cartelle, mostra tutte le cartelle, altre cartelle, espandi cartelle, barra laterale",
    sidebar_spam_unread_count: "spam, posta indesiderata, non letti, conteggio, contatore, barra laterale",
    sidebar_label_unread_count:
      "etichette, tag, non letti, conteggio, contatore, barra laterale",
    quick_preview_text: "testo di anteprima, anteprima, estratto, anteprima messaggio, righe di anteprima",
    signature: "firma, chiusura, piè di pagina",
    haptic_feedback_title: "feedback aptico, vibrazione, vibra, aptica",
    haptic_feedback_label:
      "vibra per azioni importanti, vibrazione, feedback aptico",
    customize_toolbar:
      "personalizza barra degli strumenti, barra degli strumenti, azioni, pulsanti, azioni rapide",
    academic_discount_title:
      "sconto studenti, sconto giornalisti, studente, giornalista, istruzione, università, scuola",
    change_plan:
      "cambia piano, upgrade, downgrade, passa a un altro piano, abbonamento",
    billing_payment_method:
      "metodo di pagamento, carta di credito, carta, pagamento, aggiorna carta, PayPal",
    switch_to_yearly:
      "passa all'annuale, annuale, fatturazione annuale, periodo di fatturazione, risparmia",
    switch_to_monthly:
      "passa al mensile, mensile, fatturazione mensile, periodo di fatturazione",
    cancel_plan:
      "annulla piano, disdici, annulla abbonamento, downgrade, smetti di pagare",
    use_credits_for_renewals:
      "usa crediti per rinnovi, crediti, rinnova, rinnovo, saldo crediti",
    recent_transactions:
      "transazioni recenti, transazioni, cronologia, cronologia crediti, pagamenti",
    credits: "crediti, saldo crediti, ricarica, saldo",
    billing_renewals_heading:
      "rinnovi, rinnovo, rinnovo automatico, prossimo pagamento",
    billing_plan_heading: "piano, abbonamento, piano attuale, livello",
    fam_org_manage_billing:
      "gestisci fatturazione, fatturazione famiglia, pagamento famiglia, piano famiglia",
    family_leave:
      "lascia piano famiglia, esci dalla famiglia, abbandona famiglia, rimuovimi",
    fam_org_add_member: "aggiungi membro, invita, familiare, posto",
    family_members: "membri, membri della famiglia, persone, posti",
    fam_org_filters_new: "nuovo filtro, filtro famiglia, filtro organizzazione",
    fam_org_sec_require_2fa:
      "richiedi 2FA, obbliga due fattori, autenticazione a due fattori obbligatoria, sicurezza famiglia",
    fam_org_sec_grace:
      "periodo di tolleranza, nuovi membri, tempo di configurazione",
    fam_org_sec_max_sessions:
      "limite sessioni, sessioni massime, dispositivi per membro",
    fam_org_sec_auto_signout:
      "disconnessione automatica, logout automatico, timeout sessione, inattività",
    referral_program:
      "programma referral, programma inviti, consiglia, invita amici, condividi codice",
    add_storage:
      "aggiungi spazio, acquista spazio, spazio extra, più spazio, spazio aggiuntivo",
    storage: "spazio di archiviazione, spazio, quota, disco, utilizzo",
    available_plans: "piani disponibili, piani, prezzi, upgrade, livelli",
    compare_plans: "confronta piani, prezzi, funzionalità piani, upgrade",
    common_contact_support:
      "contatta assistenza, supporto, aiuto, contatto, domanda sulla fatturazione",
    blocked_senders_title:
      "mittenti bloccati, blocca, lista nera, blacklist, indirizzi bloccati",
    bridge_installations:
      "installazioni collegate, dispositivi Bridge, installazioni, associati, revoca Bridge",
    bridge_support_title:
      "serve aiuto, aiuto Bridge, aiuto configurazione, risoluzione problemi",
    categories_title: "categorie, schede, schede posta in arrivo, ordinamento",
    default_sender_group: "invio, indirizzo mittente, mittente",
    compose_defaults_title:
      "formattazione predefinita, formattazione, formato predefinito, stile composizione",
    plain_text_compose_label:
      "scrivi in testo semplice, testo semplice, testo formattato, HTML, formato",
    compose_default_font_size:
      "dimensione carattere predefinita, dimensione testo, composizione, carattere predefinito",
    compose_default_font_color:
      "colore testo predefinito, colore carattere, colore testo, composizione",
    compose_spellcheck:
      "ortografia, controllo ortografico, sottolineatura rossa, errori, spelling",
    reply_defaults_title: "risposte, rispondi, citazione",
    reply_include_quoted:
      "includi testo citato, citazione, testo citato, messaggio originale, risposta",
    reply_prefix_subject: "Re, prefisso oggetto, oggetto risposta, aggiungi Re",
    default_sender_title:
      "mittente predefinito, indirizzo mittente, invia come, alias, identità",
    display_address_title:
      "indirizzo visualizzato, indirizzo dell'account, dominio personalizzato, alias",
    build_info: "info build, versione, build, release, numero build",
    session_account:
      "sessione e account, sessione, ID account, sessione di debug",
    performance: "prestazioni, memoria, velocità, metriche",
    actions: "azioni, azioni sviluppatore, svuota cache, ripristina, debug",
    alias_tab_domains: "domini, dominio personalizzato, proprio dominio",
    domain_purchase_purchased_label:
      "domini acquistati, domini comprati, domini registrati",
    encryption_behavior:
      "comportamento crittografia, crittografia, PGP, OpenPGP, E2EE, cifratura end-to-end",
    auto_discover_keys_title:
      "individua chiavi automaticamente, WKD, DANE, keyserver, ricerca chiavi, chiavi destinatari",
    encrypt_by_default_title:
      "crittografa per impostazione predefinita, crittografa sempre, PGP, crittografia automatica",
    require_encryption_title:
      "richiedi crittografia, blocca non crittografati, forza PGP, crittografia obbligatoria",
    show_encryption_indicators_title:
      "indicatori di crittografia, icona lucchetto, badge crittografato, indicatore",
    publish_keys_wkd_title:
      "pubblica chiavi su WKD, WKD, web key directory, pubblica chiave, chiave pubblica",
    alias_pgp_title:
      "alias, PGP, firma, firmare, chiave pubblica, condivisione chiave",
    publish_to_keyservers_title:
      "pubblica su keyserver, keyserver, keys.openpgp.org, pubblica chiave",
    keyserver_addresses_title:
      "indirizzi da pubblicare, keyserver, pubblica indirizzi, indirizzi chiave pubblica",
    key_fingerprint:
      "codice di verifica, impronta digitale, fingerprint, ID chiave",
    external_key_algorithm: "algoritmo, RSA, ECC, curve25519",
    external_key_expiry: "scadenza, scade, data di scadenza, validità chiave",
    external_key_title:
      "chiave OpenPGP personale, PGP, OpenPGP, GPG, importa chiave, chiave propria, chiave esterna, chiave privata",
    external_key_your_key: "chiave importata, chiave PGP, chiave propria",
    external_key_publish_label:
      "pubblica per mittenti esterni, pubblica chiave, mittenti esterni, WKD, chiave pubblica",
    external_key_stop_publishing:
      "interrompi pubblicazione, rimuovi pubblicazione chiave, nascondi chiave",
    encryption_keys:
      "chiavi di crittografia, chiavi, chiavi PGP, coppia di chiavi",
    your_encryption_key:
      "chiave OpenPGP, chiave PGP, OpenPGP, chiave pubblica, impronta digitale",
    current_key_status:
      "stato chiave attuale, stato chiave, età chiave, chiave attuale",
    export_step_scope_title:
      "cosa esportare, ambito esportazione, seleziona dati",
    export_scope_settings_title:
      "impostazioni e regole, esporta impostazioni, esporta regole, backup impostazioni",
    export_security_section_title:
      "verifica richiesta, verifica, conferma identità, sicurezza esportazione",
    export_security_password_row_title:
      "password account e 2FA, password, 2FA, verifica esportazione",
    support_email_label:
      "assistenza via email, supporto email, contatto, aiuto, indirizzo assistenza",
    support_help_label:
      "centro assistenza, FAQ, domande frequenti, guide, documentazione, knowledge base",
    support_status_label:
      "stato del servizio, stato, interruzione, disservizio, servizio non disponibile, uptime",
    support_security_label:
      "segnala problema di sicurezza, segnalazione sicurezza, vulnerabilità, bug bounty, divulgazione responsabile",
    folder_retention_title:
      "pulizia automatica cartelle, conservazione, eliminazione automatica, pulisci cartella, elimina email vecchie",
    mail_rules_templates_button:
      "modelli, modelli di regole, regole predefinite, esempi",
    ghost_aliases_title:
      "alias fantasma, modalità fantasma, indirizzo usa e getta, email temporanea, monouso",
    import_emails_title:
      "importa email, importa, migra, sposta posta, trasferisci email",
    connected_accounts_title:
      "account collegati, account connessi, casella esterna",
    recent_imports:
      "importazioni recenti, cronologia importazioni, importazioni precedenti, stato importazione",
    import_how_it_works:
      "come funziona, aiuto importazione, come funziona l'importazione",
    regroup_conversations_title:
      "raggruppa, conversazioni, thread, raggruppa risposte",
    regroup_conversations_label:
      "raggruppa, unisci conversazioni, correggi thread, posta importata",
    mail_rules_script: "sieve, script di filtro, importare filtri, esportare filtri",
    mail_rules_title: "regole posta, filtri, regole, organizza, automazione",
    notifications: "notifiche, avvisi, notifica",
    desktop:
      "desktop, notifiche desktop, notifiche del browser, avvisi di sistema",
    push: "push, notifiche push, notifiche mobili, avvisi telefono",
    events: "eventi, eventi di notifica, cosa notificare",
    product_updates:
      "aggiornamenti prodotto, novità, annunci, note di rilascio, notizie prodotto",
    special_offers: "offerte speciali, offerte, sconti, promozioni, marketing",
    quiet_hours:
      "ore silenziose, non disturbare, silenzio, pianificazione, orari silenziati",
    enable_quiet_hours:
      "attiva ore silenziose, non disturbare, silenzio, silenzia",
    channels: "canali, canali di notifica, push, desktop",
    sound_new_notifications:
      "suono nuove notifiche, suono, tono, audio, suono notifica",
    referral_your_discount: "il tuo sconto, sconto, sconto referral, risparmio",
    affiliate_program:
      "programma di affiliazione, affiliato, partner, commissione, guadagna",
    referral_claim_title:
      "sei stato invitato, codice invito, riscatta invito, riscatta codice",
    send_referral_to_contacts:
      "invia email a tutti i contatti, invita contatti, condividi invito",
    referral_how_it_works:
      "come funziona, come funzionano gli inviti, aiuto referral",
    referral_rewards: "premi, ricompense, bonus, spazio gratuito, guadagna",
    referral_history:
      "cronologia inviti, cronologia referral, amici invitati, inviti precedenti",
    account_recovery_title:
      "recupero account, recupero, ripristina account, password dimenticata, metodi di recupero",
    recovery_codes_show: "mostra codici, codici di recupero, codici di backup",
    common_recover_data_title:
      "recupera dati, dati bloccati, sblocca posta vecchia",
    app_lock_pin:
      "blocco app con PIN, PIN, blocco app, blocca app, codice PIN, codice di accesso",
    basics_section_title: "nozioni di base, password, sicurezza account",
    duress_pin: "PIN di coercizione, PIN antipanico, PIN falso, coercizione",
    security_keys:
      "chiavi di sicurezza, YubiKey, FIDO, webauthn, passkey, chiave hardware",
    password: "password, cambia password, reimposta password, passphrase",
    change_password:
      "cambia password, password, reimposta password, passphrase",
    browsers_and_devices:
      "browser e dispositivi, sessioni, dispositivi, browser, accesso effettuato, esci",
    trusted_2fa_title:
      "dispositivi 2FA attendibili, dispositivi attendibili, ricorda dispositivo, salta 2FA",
    authenticator_app:
      "app di autenticazione, 2FA, due fattori, OTP, TOTP, autenticatore, MFA",
    two_factor_auth:
      "autenticazione a due fattori, 2FA, due fattori, OTP, TOTP, autenticatore, MFA",
    login_alerts_sessions_title:
      "avvisi di accesso e sessioni, avvisi di accesso, sessioni, avvisi login",
    login_alerts: "avvisi di accesso, nuovo accesso, notifica di accesso",
    session_security: "sicurezza sessione, timeout sessione, sessioni",
    recent_sign_ins:
      "accessi recenti, cronologia accessi, ultimi accessi, cronologia login",
    forward_secrecy:
      "forward secrecy, segretezza in avanti, ratchet, rotazione chiavi, PFS",
    encryption: "crittografia, cifratura, PGP, OpenPGP, chiavi, E2EE",
    tracking_protection_title:
      "protezione dal tracciamento, tracker, tracciamento, pixel spia, privacy",
    images_section_title: "immagini, immagini remote, foto, carica immagini",
    trusted_image_domains_label:
      "domini attendibili, carica sempre immagini, domini consentiti, eccezioni immagini",
    block_remote_images_label:
      "blocca immagini remote, immagini remote, carica immagini, immagini esterne, blocca immagini",
    html_content_section_title:
      "contenuto HTML, HTML, contenuto formattato, stili, caratteri",
    error_reports_title:
      "segnalazioni errori, report arresti anomali, telemetria, diagnostica",
    vanguard_title:
      "Aster Vanguard, Vanguard, blocco totale, protezione avanzata",
    email_signature_title: "firma email, firma, chiusura, piè di pagina",
    show_badges_in_signature:
      "mostra badge nelle email, badge, badge firma, distintivo",
    signature_placement:
      "posizione firma, sopra la citazione, sotto la citazione, collocazione",
    show_signature_separator:
      "separatore firma, separatore, trattini, linea firma, delimitatore",
    show_aster_branding:
      "filigrana Aster Mail, filigrana, marchio, inviato con Aster, piè di pagina",
    sound: "suono, audio, tono, volume",
    storage_breakdown_title:
      "cosa occupa spazio, utilizzo spazio, ripartizione spazio, dettaglio archiviazione",
    storage_capacity_title: "capacità, quota, limite spazio, spazio",
    desktop_bridge_upgrade_title:
      "client di posta preferito, Bridge, client di posta, IMAP, SMTP, client desktop",
    desktop_bridge_title:
      "client di posta desktop, Bridge, client di posta, IMAP, SMTP, client desktop",
    updates: "aggiornamenti, nuova versione, aggiorna app",
    updates_auto_label:
      "controlla aggiornamenti automaticamente, aggiornamento automatico, aggiornamenti automatici, aggiorna automaticamente",
    vacation_reply_title:
      "risposta automatica, fuori ufficio, assenza, messaggio di assenza, risponditore automatico, ferie",
    build: "build, versione, numero build, release",
    auth_privacy_policy:
      "informativa sulla privacy, privacy, politica dei dati, note legali",
    auth_terms_of_service:
      "termini di servizio, termini, condizioni d'uso, note legali",
    mail_view_keyboard_shortcuts:
      "vedi tutte le scorciatoie, scorciatoie da tastiera, tasti rapidi, combinazioni di tasti",
    trusted_devices_revoke_all:
      "revoca tutti, rimuovi dispositivi, revoca tutti i dispositivi, non attendibili",
    screener_title:
      "filtro mittenti, nuovi mittenti, mittenti sconosciuti, prima email",
    screener_hold: "trattenere email, quarantena, approvare mittenti",
    screener_scope: "alias, indirizzi, quali indirizzi",
    screener_undecided: "eliminazione automatica, scadenza, pulizia",
    screener_notify: "notifica nuovo mittente, avviso",
    screener_bypass_title: "saltare il filtro, attendibili, eccezioni",
    screener_bypass_contacts: "rubrica, persone conosciute",
    screener_bypass_sent_to: "posta inviata, in uscita",
    screener_bypass_replies: "risposta, conversazione, thread",
    screener_bypass_allowlist: "lista bianca, mittenti sicuri",
    screener_decisions_title:
      "accettare, mittenti bloccati, cambiare decisione",
  },
  plan_pricing: {
    title: "Un piano per tutto Aster",
    subtitle:
      "Ogni piano include posta e calendario con crittografia end-to-end, e ogni piano a pagamento ha una garanzia di rimborso di 30 giorni.",
    tabs_label: "Tipo di piano",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Periodo di fatturazione",
    monthly: "Mensile",
    annual: "Annuale",
    save_note: "Risparmia fino al {{ percent }}% con il pagamento annuale",
    most_popular: "Più scelto",
    free_no_card: "Gratis per sempre. Nessuna carta richiesta.",
    per_month_annual: "al mese, {{ amount }} fatturati ogni anno",
    per_month_monthly: "al mese, con fatturazione mensile",
    save_per_year: "Risparmi {{ amount }} all'anno",
    save_if_annual: "Risparmia {{ amount }} con la fatturazione annuale",
    cta_free: "Inizia gratis",
    cta_plan: "Passa a {{ plan }}",
    card_guarantee: "Garanzia di rimborso di 30 giorni",
    apps_label: "App incluse",
    list_first: "{{ plan }} include:",
    list_next: "Tutto ciò che include {{ plan }}, più:",
    up_to: "Fino a {{ number }}",
    unlimited: "Illimitati",
    storage: "di spazio crittografato",
    shared_storage: "di spazio condiviso",
    accounts: "account separati",
    alias_one: "alias email",
    aliases: "alias email",
    domain_one: "dominio personalizzato",
    domains: "domini personalizzati",
    external_account_one: "account di posta collegato",
    external_accounts: "account di posta collegati",
    folders: "cartelle, etichette e regole di posta",
    attachments: "di allegati",
    calendar_one_booking: "calendari e 1 pagina di prenotazione",
    calendar_bookings: "calendari e {{ booking }} pagine di prenotazione",
    privacy: "Crittografia end-to-end e blocco dei tracker",
    bridge: "Usa la tua email Aster in altre app di posta",
    vanguard: "Blocco app Aster Vanguard e modalità di isolamento",
    display_address: "Dominio o alias come indirizzo principale",
    family_aliases: "Alias di famiglia condivisi",
    notes_line:
      "I prezzi sono in dollari statunitensi. Il primo piano a pagamento ha una garanzia di rimborso di 30 giorni e puoi annullare quando vuoi.",
    compare_all: "Confronta tutte le funzionalità",
    discounts_line:
      "Studenti e giornalisti ottengono il 30% di sconto su Star, Nova e Supernova per 12 mesi dopo la verifica.",
    discounts_link: "Verifica se hai i requisiti",
    shared_line:
      "Per condividere un piano, scegli Duo per due persone o Family per un massimo di sei.",
    shared_link: "Confronta Duo e Family",
  },
};
