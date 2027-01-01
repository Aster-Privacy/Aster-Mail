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
export const fr = {
  common: {
    get_help: "Obtenir de l'aide",
    error_page_body: "Réessayez. Si le problème persiste, consultez notre page d'état.",
    error_page_missing: "Page introuvable",
    safety_number_compare: "Comparer les numéros de sécurité",
    safety_number_section_title: "Chiffrement",
    safety_number: "Numéro de sécurité",
    safety_number_not_verified: "Non vérifié",
    safety_number_verified: "Vérifié",
    safety_number_status_changed: "Modifié",
    safety_number_changed: "Le numéro de sécurité a changé",
    safety_number_description:
      "Pour vous assurer que seul {{name}} peut lire vos e-mails chiffrés, comparez ces chiffres avec ceux affichés sur l’appareil de {{name}}, en personne ou lors d’un appel.",
    safety_number_changed_description:
      "Les clés de chiffrement de {{name}} ont changé. Vos e-mails restent chiffrés. Pour vous assurer que personne d’autre ne détient les clés de {{name}}, comparez à nouveau les numéros de sécurité.",
    safety_number_unavailable:
      "Le numéro de sécurité n’est pas disponible pour le moment. Réessayez plus tard.",
    safety_number_copy: "Copier le numéro",
    safety_number_mark_verified: "Marquer comme vérifié",
    safety_number_clear: "Retirer la vérification",
    safety_number_record_unreadable:
      "La vérification enregistrée pour ce contact ne peut pas être lue sur cet appareil. Supprimez-la, puis comparez à nouveau le numéro de sécurité.",
    safety_number_save_failed:
      "La vérification n’a pas été enregistrée. Réessayez.",
    safety_number_check_again: "Vérifier à nouveau",
    safety_number_unchecked_description:
      "Aster ne peut pas confirmer la clé de chiffrement de {{name}} à partir de votre vérification précédente. Pour que {{name}} reste vérifié, comparez à nouveau les numéros de sécurité.",
    safety_number_unchecked_send_title:
      "Comparer d’abord les numéros de sécurité ?",
    safety_number_unchecked_send_description:
      "Aster ne peut pas confirmer la clé de chiffrement de {{name}} à partir de votre vérification précédente. Si vous envoyez ce message sans comparer, {{name}} reste non vérifié et Aster vous redemandera la prochaine fois.",
    safety_number_send_once: "Envoyer ce message",
    safety_number_unbound_remove:
      "Aster ne peut pas associer la clé de chiffrement actuelle de {{name}} à son compte, vous ne pouvez donc pas la vérifier. Pour ne plus être invité à comparer, supprimez la vérification.",
    safety_number_unbound:
      "Vous ne pouvez pas encore vérifier ce numéro de sécurité, car les clés de chiffrement de ce contact ne correspondent pas à son compte. Envoyez-lui un message, puis réessayez.",
    couldnt_load: "Échec du chargement.",
    try_again_action: "Réessayer",
    merge_primary_label: "Principal",
    merge_make_primary: "Définir comme principal",
    merge_primary_description:
      "Le contact principal garde ses informations et reçoit toutes les adresses e-mail. Les autres contacts passent à la corbeille.",
    add_group: "Ajouter un groupe",
    add_new_group: "Nouveau groupe",
    add_to_group: "Ajouter au groupe",
    added_to_group: "Ajouté au groupe",
    bulk_create_hint:
      "Ajoutez un contact par ligne. Pour enregistrer une adresse e-mail avec un nom, placez l’adresse entre chevrons.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} prêts à créer",
    change_history: "Historique des modifications",
    change_photo: "Changer la photo",
    checking_for_keys: "Recherche de clés…",
    clear_selection: "Effacer la sélection",
    contact_change_undone: "Modification annulée",
    contact_moved_to_trash: "Contact déplacé vers la corbeille",
    contact_restored: "Contact restauré",
    contacts_created: "{{count}} contacts créés",
    contacts_created_one: "{{count}} contact créé",
    contacts_exported: "Contacts exportés",
    contacts_merged: "Contacts fusionnés",
    contacts_moved_to_trash: "Contacts déplacés vers la corbeille",
    contacts_updated_stat: "Mis à jour",
    create_contact: "Créer un contact",
    create_multiple_contacts: "Créer plusieurs contacts",
    delete_contacts: "Supprimer les contacts",
    delete_group: "Supprimer le groupe",
    deselect_contact: "Désélectionner le contact",
    discard: "Abandonner",
    duplicates_found: "Doublons trouvés",
    email_group: "Écrire au groupe",
    failed_to_add_to_group: "Impossible d’ajouter le contact au groupe.",
    failed_to_delete_group: "Impossible de supprimer le groupe.",
    failed_to_load_groups: "Impossible de charger vos groupes.",
    failed_to_remove_from_group: "Impossible de retirer le contact du groupe.",
    frequent_contacts: "Fréquents",
    frequent_contacts_hint:
      "Les contacts auxquels vous écrivez le plus souvent apparaissent ici.",
    group_contact_count: "{{count}} contacts",
    group_contact_count_one: "{{count}} contact",
    group_member_count: "{{count}} membres",
    group_member_count_one: "{{count}} membre",
    group_created: "Groupe créé",
    group_deleted: "Groupe supprimé",
    open_group_label: "Ouvrir le groupe {{name}}, {{count}}",
    add_members: "Ajouter des membres",
    add_members_count: "Ajouter {{count}}",
    add_members_title: "Ajouter des membres à {{name}}",
    add_members_none_left: "Tous les contacts font déjà partie de ce groupe.",
    edit_group: "Modifier le groupe",
    group_empty_add_hint:
      "Pour ajouter des contacts à ce groupe, choisissez Ajouter des membres.",
    group_members_label: "Membres de {{name}}",
    group_empty_title: "Aucun contact dans ce groupe",
    group_name: "Nom du groupe",
    groups: "Groupes",
    import_add_to_group: "Ajouter les contacts importés à un groupe",
    import_clear_all: "Tout effacer",
    import_no_group: "Aucun groupe",
    import_search_placeholder: "Rechercher des contacts à importer",
    import_select_all: "Tout sélectionner",
    import_selected_count: "{{selected}} sur {{total}} sélectionnés",
    manage_contacts: "Gérer les contacts",
    merge: "Fusionner",
    merge_and_fix: "Fusionner et corriger",
    merge_keeps_this: "Conservé",
    merged_contact_preview: "Contact fusionné",
    no_contact_changes: "Aucune modification pour l’instant",
    no_contacts_in_trash: "La corbeille est vide",
    no_duplicates_found: "Aucun doublon à corriger",
    no_email: "Aucune adresse e-mail",
    no_frequent_contacts: "Aucun contact fréquent pour l’instant",
    no_groups_match: "Aucun groupe ne correspond à votre recherche",
    no_groups_yet: "Aucun groupe pour l’instant",
    no_other_contacts: "Aucun autre contact",
    no_published_key: "Aucune clé publiée",
    security_center: "Centre de sécurité",
    open_contacts: "Ouvrir Contacts",
    other_contacts: "Autres",
    other_contacts_hint:
      "Les adresses enregistrées depuis vos messages qui n’ont pas encore de nom apparaissent ici.",
    preview_contact: "Aperçu du contact",
    print_contacts: "Imprimer les contacts",
    remove_from_group: "Retirer du groupe",
    removed_from_group: "Retiré du groupe",
    review_duplicates: "Examiner les doublons",
    review: "Examiner",
    add_to_favorites: "Ajouter aux favoris",
    remove_from_favorites: "Retirer des favoris",
    duplicates_found_hint:
      "Fusionnez-les pour que chaque personne n’ait qu’un seul contact.",
    search_groups: "Rechercher des groupes",
    select_contact: "Sélectionner le contact",
    share_contact: "Partager le contact",
    some_contacts_not_created: "Certains contacts n’ont pas pu être créés.",
    trash_days_left: "{{count}} jours restants",
    trash_days_left_one: "{{count}} jour restant",
    undo_change: "Annuler la modification",
    delete_folder_account_password: "Mot de passe du compte",
    delete_folder_step_up_hint:
      "Ce dossier est protégé par un mot de passe. Saisissez le mot de passe de votre compte pour le supprimer.",
    delete_folder_totp_code: "Code d'authentification à deux facteurs",
    delete_folder_purge_option:
      "Détruire définitivement les messages qu'il contient",
    delete_folder_purge_warning:
      "Les messages purgés sont détruits sur tous les appareils et ne peuvent pas être récupérés.",
    delete_folder_purge_acknowledge:
      "Je comprends que ces messages ne pourront pas être récupérés.",
    delete_folder_purged_items:
      "Dossier supprimé et {count} messages détruits définitivement.",
    delete_folder_purged_items_one:
      "Dossier supprimé et {count} message détruit définitivement.",
    delete_folder_deleted_no_purge:
      "Dossier supprimé. Les messages qu'il contenait restent dans votre compte.",
    delete_folder_password_required:
      "Saisissez le mot de passe de votre compte.",
    delete_folder_totp_required:
      "Saisissez votre code d'authentification à deux facteurs.",
    mail_key_upgrade_title: "Mise à jour de vos e-mails enregistrés",
    mail_key_upgrade_running:
      "Aster Mail chiffre à nouveau vos messages enregistrés avec vos clés actuelles. Gardez cette fenêtre ouverte jusqu'à la fin.",
    mail_key_upgrade_progress: "{count} messages vérifiés",
    mail_key_upgrade_progress_one: "{count} message vérifié",
    mail_key_upgrade_failed:
      "Aster Mail n'a pas pu terminer la mise à jour de vos messages enregistrés. Vos e-mails n'ont pas été modifiés. Vérifiez votre connexion, puis réessayez.",
    mail_key_upgrade_retry: "Réessayer",
    mail_key_upgrade_done_title:
      "Certains anciens messages ne peuvent pas être ouverts",
    mail_key_upgrade_skipped:
      "{count} messages n'ont pas encore pu être mis à jour.",
    mail_key_upgrade_skipped_one:
      "{count} message n'a pas encore pu être mis à jour.",
    mail_key_upgrade_unreadable:
      "Vos clés actuelles ne permettent pas d'ouvrir {count} anciens messages. Le reste de votre courrier fonctionne normalement et rien n'a été supprimé. Pour ouvrir ces messages, récupérez vos données avec un code de récupération, un ancien mot de passe ou un fichier de clé.",
    mail_key_upgrade_unreadable_one:
      "Vos clés actuelles ne permettent pas d'ouvrir {count} ancien message. Le reste de votre courrier fonctionne normalement et rien n'a été supprimé. Pour ouvrir ce message, récupérez vos données avec un code de récupération, un ancien mot de passe ou un fichier de clé.",
    mail_key_upgrade_unreadable_info_title:
      "Pourquoi certains messages sont verrouillés",
    mail_key_upgrade_unreadable_info:
      "Aster Mail chiffre votre courrier avec des clés liées à votre compte. Après un changement de mot de passe ou une récupération de compte, d'anciens messages peuvent encore nécessiter une clé précédente. Lorsque vous récupérez vos données, cette clé est ajoutée à nouveau. Si vous pouvez ouvrir tous vos messages, vous pouvez fermer cette fenêtre.",
    delete_folder_verification_failed:
      "Vérifiez votre mot de passe et votre code, puis réessayez.",
    qr_code: "Code QR",
    profile_picture_removed: "Photo de profil supprimée",
    failed_remove_profile_picture:
      "Impossible de supprimer votre photo de profil. Réessayez.",
    remove_photo: "Supprimer la photo",
    profile_picture_title: "Modifier la photo de profil",
    profile_picture_gallery: "Choisir dans la galerie",
    profile_picture_gallery_hint: "Choisissez l’un des fonds Aster",
    profile_picture_upload: "Importer depuis l’appareil",
    profile_picture_upload_hint: "JPEG, PNG ou WebP, jusqu’à 5 Mo",
    profile_picture_gallery_failed:
      "La galerie ne s’est pas chargée. Vérifiez votre connexion, puis réessayez.",
    profile_picture_categories: "Catégories de la galerie",
    profile_picture_cat_all: "Tout",
    profile_picture_cat_space: "Espace",
    profile_picture_cat_night_sky: "Ciel nocturne",
    profile_picture_cat_water: "Eau",
    profile_picture_cat_planets: "Planètes",
    profile_picture_cat_landscapes: "Paysages",
    profile_picture_cat_forest: "Forêt",
    profile_picture_cat_cities: "Villes",
    profile_picture_cat_aurora: "Aurore",
    profile_picture_cat_mountains: "Montagnes",
    profile_picture_cat_ocean: "Océan",
    profile_picture_cat_desert: "Désert",
    profile_picture_credit: "Photo : {{credit}}. Recadrée et redimensionnée.",
    toggle_alias: "Activer ou désactiver cet alias",
    enter_passphrase: "Saisissez votre phrase secrète",
    app_name: "Aster Mail",
    loading_stuck: "Cela prend plus de temps que d'habitude",
    boot_failed_title: "Impossible de charger Aster Mail",
    boot_failed_text: "Vérifiez votre connexion, puis réessayez.",
    boot_clear_cache: "Vider le cache et recharger",
    reload_page: "Recharger",
    loading: "Chargement...",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    edit: "Modifier",
    create: "Créer",
    search: "Rechercher",
    close: "Fermer",
    confirm: "Confirmer",
    contact_support: "Contacter l'assistance",
    back: "Retour",
    next: "Suivant",
    previous: "Précédent",
    done: "Terminé",
    yes: "Oui",
    no: "Non",
    ok: "OK",
    retry: "Réessayer",
    refresh: "Actualiser",
    copy: "Copier",
    copied: "Copié",
    inactive: "Inactif",
    download: "Télécharger",
    upload: "Téléverser",
    unsupported_image_type:
      "Ce type de fichier n'est pas pris en charge. Enregistrez l'image en PNG, JPEG, WebP ou GIF, puis réessayez.",
    csv_too_large:
      "Ce CSV contient plus de 10 000 lignes. Pour toutes les importer, divisez-le en fichiers plus petits et importez-les un par un.",
    export: "Exporter",
    import: "Importer",
    select_all: "Tout sélectionner",
    deselect_all: "Tout désélectionner",
    no_results: "Aucun résultat trouvé",
    show_more: "Afficher plus",
    show_less: "Afficher moins",
    contacts: "Contacts",
    send_feedback_to_aster: "Envoyer un commentaire à Aster",
    folders: "Dossiers",
    add_to_folders: "Ajouter aux dossiers",
    more: "Plus",
    less: "Moins",
    mail: "Courrier",
    labels: "Libellés",
    no_folders_yet: "Aucun dossier pour le moment",
    no_labels_yet: "Aucun libellé pour le moment",
    label_unable_to_decrypt: "Déchiffrement impossible",
    aliases: "Alias",
    no_aliases_yet: "Pas encore d'alias",
    storage_used: "Stockage utilisé",
    storage_under_one_percent: "< 1 %",
    upgrade: "Mettre à niveau",
    of: "de",
    page: "Page",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Applications Aster",
    app_name_mail: "Mail",
    app_name_calendar: "Agenda",
    app_current_tip: "{{app}} (Actuelle)",
    app_description_mail: "E-mail chiffré de bout en bout",
    app_you_are_here: "Vous êtes ici",
    app_description_calendar: "Agenda chiffré de bout en bout",
    app_description_domains: "Achetez et gérez vos domaines",
    aster_account: "Mon compte Aster",
    signs_in_as: "Adresse Aster : {{email}}",
    workspace_title: "Espace de travail de {{name}} | Aster Mail",
    create_folder: "Créer un dossier",
    create_label: "Créer un libellé",
    more_folders: "{{count}} dossiers de plus",
    more_labels: "{{count}} libellés de plus",
    saved: "Enregistré",
    settings_not_saved: "Non enregistré",
    saving: "Enregistrement...",
    searching: "Recherche en cours...",
    update: "Mettre à jour",
    add: "Ajouter",
    resend: "Renvoyer",
    verified: "Vérifié",
    not_verified: "Non vérifié",
    reset_all_settings: "Réinitialiser tous les paramètres",
    restore_defaults_description:
      "Restaurer toutes les préférences à leurs valeurs par défaut",
    reset_confirm_message:
      "Réinitialiser tous les paramètres ? Toutes vos préférences reprendront leurs valeurs par défaut.",
    all_settings_reset: "Tous les paramètres ont été réinitialisés",
    delete_account: "Supprimer le compte",
    erase_all_data: "Effacer définitivement tout votre contenu et vos données",
    display_name_visible:
      "Le nom que les autres membres de votre espace de travail verront",
    inactivity_window: "Délai d’inactivité",
    inactivity_window_description:
      "Les comptes gratuits inactifs pendant ce nombre de mois seront définitivement supprimés. Les avertissements sont envoyés dans votre boîte Aster et à votre e-mail de récupération.",
    inactivity_window_info_title: "Fonctionnement de la politique d’inactivité",
    inactivity_window_info_description:
      "Si votre compte ne présente aucune activité pendant la durée que vous avez définie, il est définitivement supprimé avec toutes vos données. L'activité comprend toute connexion depuis un client : web, ordinateur, mobile ou Bridge. Vous recevez des e-mails d'avertissement après {{first}}, {{second}} et {{final}} d'inactivité, envoyés à la fois dans votre boîte de réception Aster et à votre adresse e-mail de récupération. Les abonnés payants ne sont pas concernés par cette règle.",
    inactivity_window_step_up_description:
      "Pour votre sécurité, confirmez votre mot de passe pour modifier le délai d’inactivité.",
    inactivity_window_months: "{{n}} mois",
    inactivity_window_saved: "Délai d’inactivité mis à jour",
    recovery_email: "Adresse e-mail de récupération",
    recovery_email_description:
      "C'est l'adresse e-mail utilisée pour récupérer votre compte",
    recovery_email_modal_description:
      "Cette adresse e-mail sera utilisée pour récupérer votre compte si vous perdez l'accès.",
    recovery_email_readable_notice:
      "Pour envoyer des messages de vérification et de réinitialisation du mot de passe à cette adresse, Aster Mail en conserve une copie lisible sur le serveur.",
    enter_recovery_email: "Saisir l'e-mail de récupération",
    enter_valid_email: "Saisir un e-mail valide",
    failed_to_save:
      "Vos modifications n'ont pas été enregistrées. Vérifiez votre connexion et réessayez. La version précédente est toujours là.",
    verification_sent:
      "E-mail de vérification envoyé à {{email}}. Vérifiez votre boîte de réception et cliquez sur le lien pour vérifier.",
    verification_email_sent: "E-mail de vérification envoyé",
    failed_verification_email:
      "Impossible d'envoyer l'e-mail de vérification. Réessayez dans un instant. Votre compte est inchangé.",
    profile_picture_updated: "Photo de profil mise à jour",
    failed_save_profile_picture:
      "Votre nouvelle photo de profil n'a pas été enregistrée. Réessayez. L'ancienne photo est toujours affichée.",
    failed_upload_image: "Réessayez.",
    valid_image_error:
      "Ce fichier n'est pas une image prise en charge. Utilisez un fichier JPEG, PNG ou WebP.",
    image_size_error:
      "Cette image dépasse la limite de 5 Mo. Utilisez une image plus petite ou compressée.",
    recovery_conflict:
      "Cette adresse protège déjà le maximum de 20 comptes Aster. Utilisez une autre adresse.",
    copied_to_clipboard: "Copié dans le presse-papiers",
    address_copied_to_clipboard: "Adresse copiée dans le presse-papiers",
    offline: "Hors ligne",
    offline_features_limited:
      "Vous êtes hors ligne pour l'instant. Certaines fonctionnalités ne marcheront pas tant que vous ne serez pas reconnecté.",
    back_online: "De retour en ligne",
    dont_ask_again: "Ne plus demander",
    enable: "Activer",
    test: "Tester",
    preview: "Aperçu",
    general: "Général",
    name: "Nom",
    description: "Description",
    color: "Couleur",
    rename: "Renommer",
    remove: "Retirer",
    apply: "Appliquer",
    manage: "Gérer",
    undo: "Annuler",
    undo_all: "Tout annuler ({count})",
    send_now: "Envoyer maintenant",
    now: "Maintenant",
    saved_on_date: "Enregistré le {{ date }}",
    saved_at_time: "Enregistré à {{ time }}",
    label_already_exists:
      "Vous avez déjà une étiquette portant ce nom. Choisissez un autre nom.",
    label_name_too_long:
      "Les noms d'étiquette sont limités à {{max}} caractères. Utilisez un nom plus court.",
    folder_already_exists:
      "Vous avez déjà un dossier portant ce nom. Choisissez un autre nom.",
    folder_name_too_long:
      "Les noms de dossier sont limités à {{max}} caractères. Utilisez un nom plus court.",
    unsubscribe_link_available: "Lien de désabonnement disponible",
    email_unsubscribe_available: "Désabonnement par e-mail disponible",
    one_click_unsubscribe_available: "Désabonnement en un clic disponible",
    unsubscribe_error_manual:
      "Impossible de vous désabonner automatiquement. Pour vous désabonner sur le site de l'expéditeur, sélectionnez Ouvrir le lien.",
    unsubscribed_successfully: "Désabonnement réussi",
    expand_all: "Tout développer",
    collapse_all: "Tout réduire",
    delete_folder_confirm: "Voulez-vous vraiment supprimer le dossier",
    delete_folder_subfolders:
      " Les sous-dossiers seront déplacés vers le niveau supérieur.",
    delete_folder_warning:
      "Cette action supprime le dossier. Vous ne pouvez pas l'annuler. Les messages qu'il contient restent dans votre compte, mais ne sont plus classés dans ce dossier.",
    select_a_color: "Sélectionner une couleur",
    change_folder_color: "Modifier la couleur du dossier",
    folder_name: "Nom du dossier",
    rename_folder_description: "Saisir un nouveau nom pour ce dossier",
    rename_folder: "Renommer le dossier",
    move_folder: "Déplacer le dossier",
    move_folder_description: "Choisir un nouveau dossier parent",
    select_parent_folder: "Sélectionner le dossier parent",
    top_level_no_parent: "Niveau supérieur (sans parent)",
    parent_folder: "Dossier parent",
    create_sublabel: "Créer un sous-libellé",
    move_label: "Déplacer le libellé",
    move_label_description: "Choisir un nouveau libellé parent pour ce libellé",
    select_parent_label: "Sélectionner le libellé parent",
    parent_label: "Libellé parent",
    no_parent_label: "Niveau supérieur (sans parent)",
    failed_to_move_label: "Ce libellé n'a pas été déplacé. Réessayez.",
    label_delete_keeps_sublabels:
      "Les sous-libellés ne sont pas supprimés. Ils remontent d'un niveau.",
    move_up: "Monter",
    hide_from_sidebar: "Masquer de la barre latérale",
    show_in_sidebar: "Afficher dans la barre latérale",
    hidden_from_sidebar: "Masqué dans la barre latérale",
    alias_hidden_from_sidebar_toast: "Alias masqué de la barre latérale",
    alias_shown_in_sidebar_toast: "Alias affiché dans la barre latérale",
    aliases_all_hidden_from_sidebar:
      "Tous vos alias sont masqués dans la barre latérale.",
    labels_sorted_a_to_z: "Libellés triés de A à Z",
    move_down: "Descendre",
    sort_a_to_z: "Trier de A à Z",
    folders_sorted_a_to_z: "Dossiers triés de A à Z",
    move_to: "Déplacer vers",
    lock_extra_security: "Vous pouvez supprimer le mot de passe à tout moment.",
    unlock_folder_description:
      "Cette action supprime le mot de passe du dossier. Les e-mails qu'il contient gardent le même chiffrement.",
    lock_folder_description:
      "Vous aurez besoin de ce mot de passe pour ouvrir le dossier. Ses e-mails gardent le même chiffrement que le reste de vos e-mails.",
    extra_protection_layer: "Mot de passe du dossier",
    lock_folder: "Verrouiller le dossier",
    unlock_folder: "Déverrouiller le dossier",
    cancel_scheduled: "Annuler la planification",
    edit_reschedule: "Modifier et reprogrammer",
    reschedule: "Reprogrammer",
    send_time_updated: "Heure d'envoi mise à jour",
    delete_folder: "Supprimer le dossier",
    change_color: "Modifier la couleur",
    change_icon: "Changer l'icône",
    more_information: "Plus d'informations",
    lock: "Verrouiller",
    folder_password_settings: "Paramètres du mot de passe",
    lock_all_folders: "Verrouiller tous les dossiers protégés",
    lock_all_folders_description:
      "Verrouille tous les dossiers protégés actuellement déverrouillés",
    folder_locked_notice: "Dossier verrouillé",
    folders_locked_notice: "Dossiers protégés verrouillés",
    remove_lock: "Retirer le verrou",
    create_subfolder: "Créer un sous-dossier",
    mute_notifications: "Désactiver les notifications",
    unmute_notifications: "Réactiver les notifications",
    notifications_muted: "Notifications désactivées",
    new_message: "Nouveau message",
    expand: "Agrandir",
    collapse: "Réduire",
    minimize: "Réduire",
    fullscreen: "Plein écran",
    exit_fullscreen: "Quitter le plein écran",
    delete_draft: "Supprimer le brouillon",
    remove_formatting: "Supprimer la mise en forme",
    remove_formatting_warning:
      "Passer en texte brut retire toute la mise en forme de ce brouillon, et vous ne pourrez pas la restaurer. Vos autres brouillons ne sont pas affectés.",
    seconds: "secondes",
    password_protected: "Protégé par mot de passe",
    open_menu: "Ouvrir le menu",
    collapse_sidebar: "Réduire la barre latérale",
    expand_sidebar: "Développer la barre latérale",
    close_menu: "Fermer le menu",
    keyboard_shortcuts: "Raccourcis clavier",
    skip_to_content: "Aller au contenu principal",
    main_navigation: "Navigation principale",
    enable_shortcuts: "Activer les raccourcis",
    shortcuts_disabled_message:
      "Les raccourcis clavier sont désactivés. Pour les utiliser, activez-les dans Paramètres > Apparence > Accessibilité.",
    navigation: "Navigation",
    actions: "Actions",
    global: "Mondial",
    search_emojis: "Rechercher des émojis...",
    skin_tone: "Teinte de peau",
    skin_tone_default: "Par défaut",
    skin_tone_light: "Claire",
    skin_tone_medium_light: "Moyennement claire",
    skin_tone_medium: "Moyenne",
    skin_tone_medium_dark: "Moyennement foncée",
    skin_tone_dark: "Foncée",
    wrap: "Renvoyer à la ligne",
    unwrap: "Ne pas renvoyer à la ligne",
    source_copied_to_clipboard: "Source copiée dans le presse-papiers",
    phone: "Téléphone",
    company: "Entreprise",
    street: "Rue",
    city: "Ville",
    state: "État/Région",
    country: "Pays",
    birthday: "Anniversaire",
    birthday_month: "Mois",
    birthday_day: "Jour",
    birthday_year_optional: "Année (facultatif)",
    notes: "Notes",
    hide_notes: "Masquer les notes",
    sender_note_load_failed: "Votre note ne s'est pas chargée.",
    sender_note_save_failed: "Votre note n'a pas été enregistrée.",
    favorite: "Favori",
    favorited: "Favori",
    added_to_favorites: "Ajouté aux favoris",
    removed_from_favorites: "Retiré des favoris",
    favorites: "Favoris",
    has_email: "A un e-mail",
    has_phone: "A un téléphone",
    has_company: "A une entreprise",
    recently_added: "Ajouté récemment",
    sort: "Trier",
    delete_contact: "Supprimer le contact",
    delete_selected_contacts: "Supprimer les contacts sélectionnés",
    search_contacts: "Rechercher des contacts...",
    later_today: "Plus tard aujourd'hui",
    tomorrow: "Demain",
    this_weekend: "Ce week-end",
    next_week: "La semaine prochaine",
    next_month: "Le mois prochain",
    tomorrow_morning: "Demain matin",
    in_one_hour: "Dans une heure",
    tonight: "Ce soir",
    tomorrow_afternoon: "Demain après-midi",
    monday_morning: "Lundi matin",
    search_senders: "Rechercher des expéditeurs...",
    no_senders_found: "Aucun expéditeur trouvé",
    no_emails_to_process: "Aucun e-mail à traiter",
    archive_emails_from_sender: "Archiver les e-mails de l'expéditeur",
    delete_emails_from_sender: "Supprimer les e-mails de l'expéditeur",
    move_emails_from_sender: "Déplacer les e-mails de l'expéditeur",
    compose_new_email: "Rédiger un nouvel e-mail",
    refresh_inbox: "Actualiser la boîte de réception",
    inbox_refreshed: "Boîte de réception actualisée",
    upgrade_plan: "Mettre à niveau le forfait",
    alias_limit_reached: "Limite d'alias atteinte",
    delete_alias: "Supprimer l'alias",
    delete_domain: "Supprimer le domaine",
    delete_address: "Supprimer l'adresse",
    copy_address: "Copier l'adresse",
    copy_value: "Copier la valeur",
    enter_password_prompt: "Saisir le mot de passe",
    two_fa_code_placeholder: "Code 2FA à 6 chiffres",
    export_private_key: "Exporter la clé privée",
    regenerate_recovery_codes: "Régénérer les codes de récupération",
    search_index: "Index de recherche",
    deleting: "Suppression...",
    search_forwarding_rules: "Rechercher des règles de transfert...",
    search_allowlist: "Rechercher dans la liste autorisée...",
    search_blocked_senders: "Rechercher des expéditeurs bloqués...",
    enter_email_to_block: "Saisir l'adresse e-mail à bloquer...",
    am: "AM",
    pm: "PM",
    twitter: "Twitter",
    verifying: "Vérification...",
    continue: "Continuer",
    processing: "Traitement...",
    action_cannot_be_undone: "Cette action est irréversible.",
    discard_changes_title: "Abandonner les modifications ?",
    discard_changes_message:
      "Vos modifications n'ont pas été enregistrées. Si vous fermez maintenant, vous les perdez.",
    select_placeholder: "Sélectionner...",
    processing_count: "Traitement de {{completed}} sur {{total}}...",
    add_to_contacts: "Ajouter aux contacts",
    work: "Travail",
    personal: "Personnel",
    family: "Famille",
    other: "Autre",
    basic: "Basique",
    details: "Détails",
    address: "Adresse",
    social: "Réseaux sociaux",
    photo: "Photo",
    files: "Fichiers",
    fields: "Champs",
    first_name: "Prénom",
    last_name: "Nom de famille",
    email: "E-mail",
    job_title: "Titre du poste",
    postal_code: "Code postal",
    website: "Site web",
    first_name_placeholder: "Jean",
    last_name_placeholder: "Dupont",
    middle_name: "Deuxième prénom",
    title: "Titre",
    name_suffix: "Suffixe du nom",
    phonetic_first_name: "Prénom phonétique",
    phonetic_middle_name: "Deuxième prénom phonétique",
    phonetic_last_name: "Nom de famille phonétique",
    nickname: "Surnom",
    role: "Rôle",
    department: "Département",
    comment: "Commentaire",
    pronouns: "Pronoms",
    dates: "Dates",
    related_people: "Personnes liées",
    related_person: "Personne associée",
    event: "Événement",
    instant_messenger: "Messagerie instantanée",
    social_networks: "Réseaux sociaux",
    websites: "Sites web",
    instant_messengers: "Messageries instantanées",
    add_more: "Ajouter un autre",
    hide: "Masquer",
    username: "Nom d'utilisateur",
    identity: "Identité",
    communication: "Communication",
    web_security: "Web et sécurité",
    type_home: "Domicile",
    type_work: "Professionnel",
    type_other: "Autre",
    type_personal: "Personnel",
    type_custom: "Personnalisé",
    custom_label: "Libellé",
    share_as_text: "Partager en texte",
    share_as_vcard: "Partager en vCard",
    importing_progress: "Importation de {{current}} sur {{total}}",
    entry_type: "Type",
    add_address: "Ajouter une adresse",
    type_mobile: "Mobile",
    type_fax: "Fax",
    type_pager: "Téléavertisseur",
    type_anniversary: "Anniversaire",
    type_graduation: "Remise de diplôme",
    type_wedding: "Mariage",
    type_assistant: "Assistant",
    type_manager: "Responsable",
    type_spouse: "Conjoint",
    type_partner: "Partenaire",
    type_child: "Enfant",
    type_parent: "Parent",
    type_sibling: "Frère ou sœur",
    type_friend: "Ami",
    type_relative: "Proche",
    type_mother: "Mère",
    type_father: "Père",
    type_brother: "Frère",
    type_sister: "Sœur",
    relations: "Relations",
    add_relation: "Ajouter une relation",
    remove_relation: "Supprimer la relation",
    relation_type: "Type de relation",
    social_link_placeholder: "Lien ou nom d’utilisateur",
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
    email_placeholder: "email@exemple.com",
    phone_placeholder: "+33 1 23 45 67 89",
    company_placeholder: "Acme SAS",
    job_title_placeholder: "Ingénieur logiciel",
    notes_placeholder: "Ajouter des notes à propos de ce contact...",
    address_placeholder: "123 Rue Principale",
    city_placeholder: "Paris",
    state_placeholder: "Île-de-France",
    postal_code_placeholder: "75001",
    country_placeholder: "France",
    website_placeholder: "https://exemple.com",
    delete_contact_confirmation:
      "Supprimer {{name}} ? Cette action est irréversible.",
    delete_contacts_confirmation:
      "Êtes-vous sûr de vouloir supprimer {{count}} contact(s) ? Cette action est irréversible.",
    add_new_field_type: "Ajouter un nouveau type de champ",
    field_name_placeholder: "Nom du champ...",
    skip: "Passer",
    password_strength_weak: "Faible",
    password_strength_fair: "Moyen",
    password_strength_strong: "Fort",
    password_strength_very_secure: "Très sécurisé",
    password_strength_very_secure_tip:
      "Votre mot de passe est assez long et unique pour résister aux tentatives de devinette.",
    selected: "sélectionné(s)",
    are_you_sure: "Êtes-vous sûr ?",
    go_back: "Retour",
    continue_anyway: "Continuer quand même",
    set_as_default: "Définir par défaut",
    billing_alert_body:
      "Votre paiement n'a pas abouti. Votre accès sera bientôt limité.",
    billing_alert_body_days:
      "Votre paiement n'a pas abouti. Votre accès sera limité dans {{days}} jours.",
    billing_alert_action: "Payer",
    billing_confirm_body:
      "Votre banque vous demande d'approuver votre prochain paiement. Approuvez-le pour garder votre forfait actif.",
    billing_confirm_action: "Approuver le paiement",
    dismiss: "Ignorer",
    web_sandbox_off_title:
      "Le contenu web s'exécute sans le bac à sable du système",
    web_sandbox_off_body:
      "Sur cet ordinateur, Aster Mail ne peut pas démarrer le bac à sable bubblewrap, donc le contenu web s'exécute sans lui. Pour le réactiver, installez le paquet bubblewrap, autorisez les espaces de noms utilisateur non privilégiés, puis redémarrez Aster Mail.",
    load_content: "Charger",
    open_link: "Ouvrir le lien",
    zoom_in: "Zoom avant",
    zoom_out: "Zoom arrière",
    zoom_to_fit: "Ajuster à la fenêtre",
    no_icon: "Pas d'icône",
    icon_group_essentials: "Essentiels",
    icon_group_mail: "Courrier",
    icon_group_money: "Argent",
    icon_group_work: "Travail",
    icon_group_school: "École",
    color_red: "Rouge",
    color_orange: "Orange",
    color_amber: "Ambre",
    color_yellow: "Jaune",
    color_lime: "Citron vert",
    color_green: "Vert",
    color_emerald: "Émeraude",
    color_teal: "Sarcelle",
    color_cyan: "Cyan",
    color_sky: "Ciel",
    color_blue: "Bleu",
    color_indigo: "Indigo",
    color_violet: "Violet",
    color_purple: "Pourpre",
    color_fuchsia: "Fuchsia",
    color_pink: "Rose",
    color_rose: "Vieux rose",
    color_custom: "Couleur personnalisée",
    color_brightness: "Luminosité",
    color_hex: "Couleur hexadécimale",
    color_hex_invalid: "Saisissez une couleur hexadécimale comme #3b82f6",
    tag_icon_tag: "Étiquette",
    tag_icon_folder: "Dossier",
    tag_icon_star: "Étoile",
    tag_icon_bookmark: "Signet",
    tag_icon_flag: "Drapeau",
    tag_icon_check: "Coche",
    tag_icon_bell: "Cloche",
    tag_icon_heart: "Cœur",
    tag_icon_sparkles: "Étincelles",
    tag_icon_fire: "Feu",
    tag_icon_bolt: "Éclair",
    tag_icon_clock: "Horloge",
    tag_icon_info: "Info",
    tag_icon_warning: "Avertissement",
    tag_icon_envelope: "Enveloppe",
    tag_icon_at: "Arobase",
    tag_icon_chat: "Discussion",
    tag_icon_send: "Envoyer",
    tag_icon_draft: "Brouillon",
    tag_icon_document: "Document",
    tag_icon_archive: "Archive",
    tag_icon_trash: "Corbeille",
    tag_icon_shield: "Bouclier",
    tag_icon_lock: "Cadenas",
    tag_icon_eye_slash: "Masqué",
    tag_icon_currency: "Devise",
    tag_icon_money: "Argent",
    tag_icon_bank: "Banque",
    tag_icon_card: "Carte",
    tag_icon_wallet: "Portefeuille",
    tag_icon_receipt: "Reçu",
    tag_icon_chart: "Graphique",
    tag_icon_cart: "Panier",
    tag_icon_gift: "Cadeau",
    tag_icon_ticket: "Billet",
    tag_icon_crypto: "Crypto",
    tag_icon_briefcase: "Mallette",
    tag_icon_building: "Bâtiment",
    tag_icon_user: "Personne",
    tag_icon_users: "Personnes",
    tag_icon_calendar: "Calendrier",
    tag_icon_clipboard: "Presse-papiers",
    tag_icon_presentation: "Présentation",
    tag_icon_trophy: "Trophée",
    tag_icon_code: "Code",
    tag_icon_key: "Clé",
    tag_icon_link: "Lien",
    tag_icon_graduation: "Toque de diplômé",
    tag_icon_book: "Livre",
    tag_icon_pencil: "Crayon",
    tag_icon_calculator: "Calculatrice",
    tag_icon_beaker: "Bécher",
    tag_icon_language: "Langue",
    pronouns_placeholder: "elle, il, iel",
    tag_icon_package: "Colis",
    tag_icon_home: "Accueil",
    tag_icon_truck: "Camion",
    tag_icon_map_pin: "Repère de carte",
    tag_icon_camera: "Appareil photo",
    tag_icon_music: "Musique",
    tag_icon_cloud: "Nuage",
    tag_icon_sun: "Soleil",
    tag_icon_moon: "Lune",
    tag_icon_globe: "Globe",
    tag_icon_phone: "Téléphone",
    tag_icon_news: "Actualités",
    tag_icon_bulb: "Ampoule",
    tag_icon_tools: "Outils",
    tag_icon_ban: "Bloqué",
    icon_group_everyday: "Quotidien",
    random: "Aléatoire",
    custom: "Personnalisé",
    standard: "Standard",
    host: "Hôte",
    value: "Valeur",
    priority: "Priorité",
    instructions: "Consignes",
    tip: "Astuce",
    step_x_of_y: "Étape {{current}} sur {{total}}",
    not_detected: "Non détecté",
    navigate: "Naviguer",
    commands_count: "{{count}} commandes",
    commands_count_one: "{{count}} commande",
    no_commands_found: "Aucune commande trouvée",
    type_command_or_search: "Saisir une commande ou rechercher...",
    failed_to_load_emails:
      "Votre boîte de réception ne s'est pas chargée. Tirez pour actualiser ou réessayez. Votre courrier sur le serveur est en sécurité.",
    no_emails_match_criteria: "Aucun e-mail ne correspond à ces critères",
    failed_to_update_emails:
      "Ces modifications n'ont pas été enregistrées. Réessayez. Les e-mails eux-mêmes sont inchangés.",
    failed_to_archive_emails:
      "L'archivage n'a pas abouti. Réessayez. Les e-mails sont toujours dans votre boîte de réception.",
    failed_to_unarchive_emails:
      "Le déplacement vers la boîte de réception n'a pas abouti. Réessayez. Les e-mails sont toujours archivés.",
    keyboard_shortcut_label: "Raccourci clavier : {shortcut}",
    something_went_wrong_try_again:
      "Une erreur s'est produite. Réessayez dans un instant.",
    something_went_wrong: "Une erreur est survenue.",
    enter_field_value: "Saisir {{field}}...",
    composer_load_error:
      "Le compositeur ne s'est pas chargé. Fermez cette fenêtre et rouvrez-la. Votre brouillon est enregistré.",
    unable_to_load_composer: "Le compositeur ne s'est pas chargé.",
    email_render_error:
      "Impossible d'afficher ce message sur cet appareil. Essayez de l'ouvrir à nouveau ou consultez la source brute. Votre boîte de réception n'est pas affectée.",
    unable_to_display_email: "Impossible d'afficher ce message pour l'instant.",
    error_details: "Détails de l'erreur",
    view_status: "Voir l'état",
    try_again: "Réessayer",
    unexpected_error_refresh:
      "Une erreur s'est produite. Actualisez la page pour continuer.",
    unsupported_browser: "Navigateur non pris en charge.",
    unsupported_browser_detail: "Essayez un autre navigateur.",
    and: "et",
    emails_marked_as_read: "{{count}} e-mail(s) marqué(s) comme lu(s)",
    emails_archived: "{{count}} e-mail(s) archivé(s)",
    emails_moved_to_trash: "{{count}} e-mail(s) déplacé(s) vers la corbeille",
    emails_starred: "{{count}} e-mail(s) marqué(s) d'une étoile",
    emails_unstarred: "{{count}} e-mail(s) sans étoile",
    emails_permanently_deleted:
      "{{count}} e-mail(s) supprimé(s) définitivement",
    drafts_deleted: "{{count}} brouillon(s) supprimé(s) définitivement",
    spam_emails_moved_to_trash:
      "{{count}} e-mail(s) indésirable(s) déplacé(s) vers la corbeille",
    trash_already_empty: "La corbeille est déjà vide",
    remaining: "restant(s)",
    creating: "Création...",
    adding: "Ajout...",
    checking: "Vérification...",
    host_name: "Nom d'hôte",
    dns_required: "Obligatoire",
    dns_recommended: "Recommande",
    dns_required_tip:
      "Votre domaine a besoin de cet enregistrement pour que la messagerie fonctionne. Ajoutez-le chez votre fournisseur DNS, puis lancez la vérification.",
    dns_recommended_tip:
      "Facultatif. Cet enregistrement améliore la distribution et la sécurité, mais la messagerie fonctionne sans lui.",
    dns_check_txt_tip:
      "Prouve que le domaine vous appartient. Aster recherche cet enregistrement pour le confirmer.",
    dns_check_mx_tip:
      "Dirige vers Aster les e-mails envoyés à votre domaine. Sans lui, vous ne pouvez pas recevoir d'e-mails.",
    dns_check_spf_tip:
      "Indique les serveurs autorisés à envoyer des e-mails pour votre domaine, ce qui réduit le risque qu'ils arrivent dans les spams.",
    dns_check_dkim_tip:
      "Ajoute une signature à vos e-mails sortants pour que les destinataires puissent vérifier qu'ils n'ont pas été modifiés.",
    dns_check_dmarc_tip:
      "Indique aux destinataires quoi faire des e-mails qui échouent aux contrôles SPF ou DKIM.",
    dns_status_verified: "Vérifié",
    dns_status_warning: "Pas encore configuré",
    dns_status_failed: "Enregistrement manquant",
    dns_status_verified_note:
      "Aster a trouvé cet enregistrement et il est correct.",
    dns_status_warning_note:
      "Aster n'a pas encore trouvé cet enregistrement. Ajoutez-le chez votre fournisseur DNS, puis lancez la vérification.",
    dns_status_failed_note:
      "Cet enregistrement fonctionnait auparavant, mais Aster ne le trouve plus. Ajoutez-le à nouveau chez votre fournisseur DNS.",
    dns_caveat_mx_replaces_existing:
      "Ceci remplace les enregistrements MX existants. Supprimez les MX de votre ancien fournisseur de messagerie, sinon les nouveaux messages n'arriveront pas chez Aster.",
    dns_caveat_spf_single_record_other_senders:
      "Votre domaine ne peut avoir qu’un seul enregistrement TXT commençant par v=spf1. Si vous en avez déjà un, ajoutez-y {{include}} au lieu d’en créer un second.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Ajoutez cet enregistrement en dernier, une fois SPF et DKIM vérifiés. Le publier trop tôt peut envoyer vos propres messages dans les indésirables.",
    dns_caveat_dkim_long_value:
      "Cette valeur dépasse 255 caractères. Certains hébergeurs DNS, comme Shopify, refusent les valeurs aussi longues. Si le vôtre la refuse, utilisez une clé plus courte.",
    dkim_short_key_button: "Utiliser une clé plus courte",
    dkim_short_key_confirm:
      "Aster remplace la clé DKIM de ce domaine par une clé de 1024 bits qui tient en 255 caractères. Le nom et la valeur de l’enregistrement changent : ajoutez le nouvel enregistrement chez votre hébergeur DNS et supprimez l’ancien.",
    dkim_short_key_confirm_button: "Remplacer la clé",
    dkim_short_key_working: "Remplacement de la clé",
    dkim_short_key_done:
      "Nouvelle clé DKIM créée. Ajoutez le nouvel enregistrement chez votre hébergeur DNS.",
    dkim_short_key_done_auto:
      "Nouvelle clé DKIM créée et publiée dans votre DNS.",
    dkim_short_key_wait: "Patientez quelques secondes, puis réessayez.",
    dns_propagation_note:
      "Les modifications DNS peuvent prendre jusqu'à 48 heures pour se propager",
    post: "Publier",
    link_copied: "Lien copié dans le presse-papiers",
    invite_sent: "Invitation envoyée",
    sent_copy_missing:
      "E-mail envoyé, mais aucune copie n'a pu être enregistrée dans le dossier Envoyés.",
    email_sent: "E-mail envoyé.",
    undo_send_already_sent: "Impossible d’annuler. Déjà envoyé.",
    undo_send_failed: "Impossible d’annuler. Réessayez.",
    draft_saved_as_copy:
      "Ce brouillon a été modifié ailleurs. Votre texte a donc été enregistré dans un nouveau brouillon.",
    draft_held_for_account:
      "Ce brouillon appartient à un autre compte. Revenez à ce compte pour l’enregistrer.",
    undo_send_other_account:
      "Pour annuler ce message, revenez au compte qui l’a envoyé.",
    scheduled_edit_other_account:
      "Pour modifier ce message programmé, revenez au compte qui l'a programmé.",
    undo_send_held_for_account:
      "Le message n’a pas été envoyé. Il se rouvrira lorsque vous reviendrez au compte qui l’a rédigé.",
    send_now_other_account:
      "Pour envoyer ce message maintenant, revenez au compte qui l’a rédigé.",
    draft_account_unknown:
      "Aster ne peut pas déterminer à quel compte appartient ce brouillon, il n’a donc pas été enregistré. Copiez votre message avant de le fermer.",
    send_reopened_on_switch:
      "Votre message n'a pas été envoyé, car vous avez changé de compte. Il est de nouveau ouvert pour que vous puissiez le vérifier et l'envoyer.",
    send_lost_on_switch:
      "Un message que vous envoyiez a été annulé lors du changement de compte, et Aster n'a pas pu le rouvrir.",
    undo_send_opens_in_mailbox:
      "Votre message n'a pas été envoyé. Aster le rouvrira dès que possible.",
    send_kept_as_draft:
      "Votre message n'a pas été envoyé, car le changement de compte n'est pas terminé. Il reste ouvert comme brouillon, et vous pourrez l'envoyer dans un instant.",
    held_send_attachments_missing:
      "Votre message est de nouveau ouvert, mais ses pièces jointes n'ont pas pu être conservées. Ajoutez-les à nouveau avant de l'envoyer.",
    undo_send_account_unknown:
      "Votre message n'a pas été envoyé. Aster ne peut pas déterminer à quel compte il appartient, il n'a donc pas pu être rouvert.",
    undo_send_failed_offline: "Impossible d’annuler. Vérifiez votre connexion.",
    undo_send_too_late:
      "Ce message a déjà été envoyé et ne peut pas être rappelé.",
    email_sent_successfully: "E-mail envoyé avec succès",
    scheduled_email_cancelled: "E-mail programmé annulé",
    scheduled_cancel_draft_failed:
      "Impossible d’enregistrer un brouillon. Cet e-mail reste programmé. Réessayez.",
    scheduled_discard_warning:
      "Impossible d’enregistrer un brouillon de cet e-mail. Si vous l’annulez sans l’enregistrer, vous ne pourrez pas récupérer son texte.",
    scheduled_cancel_without_saving: "Annuler sans enregistrer",
    scheduled_cancel_failed:
      "Cet e-mail programmé n'a pas été annulé. Réessayez.",
    scheduled_cancel_partial:
      "Certains e-mails programmés n'ont pas été annulés. Réessayez.",
    email_snoozed: "E-mail mis en veille",
    email_unsnoozed: "E-mail sorti de la veille",
    failed_to_snooze:
      "Cet e-mail n'a pas été mis en veille. Réessayez. Il se trouve toujours dans votre boîte de réception.",
    failed_to_unsnooze:
      "Cet e-mail n'est pas revenu dans votre boîte de réception. Réessayez.",
    conversation_moved_to_trash: "Conversation déplacée vers la corbeille",
    conversation_archived: "Conversation archivée",
    conversation_marked_as_spam: "Conversation marquée comme indésirable",
    failed_to_mark_as_spam:
      "Cet e-mail n'a pas été déplacé dans les spams. Réessayez.",
    failed_to_snooze_conversations:
      "Ces conversations n'ont pas été mises en veille. Réessayez.",
    marked_as_read_toast: "Marqué comme lu",
    marked_as_unread_toast: "Marqué comme non lu",
    email_permanently_deleted: "E-mail supprimé définitivement",
    pinned_toast: "Épinglé",
    unpinned_toast: "Désépinglé",
    starred_toast: "Étoile ajoutée",
    unstarred_toast: "Étoile retirée",
    restored_from_trash: "Restauré depuis la corbeille",
    marked_as_not_spam: "Marqué comme non indésirable",
    moved_to_inbox_toast: "Déplacé vers la boîte de réception",
    copied_successfully: "Copié avec succès",
    unlock: "Déverrouiller",
    regenerate: "Régénérer",
    recipient: "Destinataire",
    sending_soon: "Envoi imminent...",
    in_x_minutes: "Dans {{count}} minute(s)",
    never: "Jamais",
    just_now: "À l'instant",
    months_ago_long: "il y a {{count}} mois",
    weeks_ago_long: "il y a {{count}} semaine(s)",
    days_ago_long: "il y a {{count}} jour(s)",
    hours_ago_long: "il y a {{count}} heure(s)",
    minutes_ago_long: "il y a {{count}} minute(s)",
    x_days_ago: "il y a {{count}} jours",
    years_ago_short: "il y a {{count}} an",
    months_ago_short: "il y a {{count}} mois",
    weeks_ago_short: "il y a {{count}} sem.",
    days_ago_short: "il y a {{count}} j",
    hours_ago_short: "il y a {{count}} h",
    minutes_ago_short: "il y a {{count}} min",
    weeks_remaining: "{{count}} semaine(s) restante(s)",
    days_remaining: "{{count}} jour(s) restant(s)",
    hours_remaining: "{{count}} heure(s) restante(s)",
    minutes_remaining: "{{count}} minute(s) restante(s)",
    snooze_expired: "La mise en veille de ce message s'est terminée.",
    date_at_time: "{{date}} à {{time}}",
    in_parentheses: "({{text}})",
    tomorrow_at_time: "Demain à {{time}}",
    yesterday_at_time: "Hier à {{time}}",
    today_at_time: "Aujourd'hui à {{time}}",
    yesterday: "Hier",
    today: "Aujourd'hui",
    active: "Actif",
    paused: "En pause",
    unnamed_contact: "Contact sans nom",
    unnamed: "Sans nom",
    same_email: "Même e-mail",
    same_phone: "Même téléphone",
    unknown: "Inconnu",
    text_type: "Texte",
    date_type: "Date",
    number_type: "Nombre",
    phone_type: "Téléphone",
    email_type: "E-mail",
    failed_to_fetch_contacts:
      "Vos contacts ne se sont pas chargés. Réessayez. Vos contacts enregistrés sont en sécurité.",
    failed_to_delete_contact: "Ce contact n'a pas été supprimé. Réessayez.",
    contact_deleted: "Contact supprimé",
    contact_saved: "Contact enregistré",
    contact_created: "Contact créé",
    failed_to_create_contact: "Réessayez.",
    failed_to_save_contact:
      "Vos modifications de ce contact n'ont pas été enregistrées. Réessayez. La version précédente est toujours là.",
    failed_to_delete_contacts:
      "Ces contacts n'ont pas été supprimés. Réessayez.",
    failed_to_update_favorites:
      "Vos favoris n'ont pas été mis à jour. Réessayez.",
    failed_to_read_file: "Impossible de lire ce fichier. Essayez-en un autre.",
    import_failed:
      "L'importation n'a pas abouti. Réessayez. Vos données existantes sont inchangées.",
    scan_failed: "Réessayez.",
    failed_to_load_custom_fields:
      "Ces champs personnalisés ne se sont pas chargés. Réessayez.",
    failed_to_create_field:
      "Ce champ personnalisé n'a pas été enregistré. Réessayez.",
    delete_custom_field_title: "Supprimer le champ personnalisé ?",
    delete_custom_field_message:
      "La suppression de ce champ efface aussi ses valeurs de tous les contacts. Cette action est irréversible.",
    failed_to_delete_field:
      "Ce champ personnalisé n'a pas été supprimé. Réessayez.",
    failed_to_save_value:
      "Votre modification n'a pas été enregistrée. Réessayez. La valeur précédente est toujours là.",
    never_synced: "Jamais synchronisé",
    last_sync_successful: "Dernière synchronisation réussie",
    last_sync_failed:
      "La dernière synchronisation ne s'est pas terminée. Aster réessaie automatiquement.",
    failed_to_forward:
      "Le transfert n'a pas été envoyé. Réessayez. Votre brouillon est enregistré.",
    failed_to_schedule:
      "La programmation n'a pas été enregistrée. Réessayez. Votre brouillon est en sécurité.",
    sync_failed:
      "La synchronisation ne s'est pas terminée. Aster réessaie automatiquement. Votre courrier de chaque côté est en sécurité.",
    clearing: "Effacement...",
    clear: "Effacer",
    clear_all: "Tout effacer",
    loading_more: "Chargement...",
    verify: "Vérifier",
    add_domain: "Ajouter un domaine",
    removed_from_folder: "Retiré de {{folder}}",
    moved_to_folder: "Déplacé vers {{folder}}",
    removed_label: "Libellé {{label}} retiré",
    added_label: "Libellé {{label}} ajouté",
    spam_emails_permanently_deleted:
      "{{count}} e-mail(s) indésirable(s) supprimé(s) définitivement",
    trash_emptied: "Corbeille vidée",
    spam_empty_failed:
      "Impossible de vider les spams. Réessayez dans un instant. Rien n'a été supprimé.",
    conversations_marked_as_spam_bulk:
      "{{count}} conversation(s) marquée(s) comme indésirable(s)",
    conversations_restored_bulk: "{{count}} conversation(s) restaurée(s)",
    failed_to_restore_conversations:
      "Ces conversations n'ont pas été restaurées. Réessayez.",
    conversations_snoozed_bulk: "{{count}} conversation(s) mise(s) en veille",
    conversations_marked_as_read_bulk:
      "{{count}} conversation(s) marquée(s) comme lue(s)",
    conversations_marked_as_unread_bulk:
      "{{count}} conversation(s) marquée(s) comme non lue(s)",
    conversations_removed_from_folder:
      "{{count}} conversation(s) retirée(s) de {{folder}}",
    conversations_moved_to_folder:
      "{{count}} conversation(s) déplacée(s) vers {{folder}}",
    conversations_removed_label:
      "{{count}} conversation(s) : libellé {{label}} retiré",
    conversations_added_label:
      "{{count}} conversation(s) : libellé {{label}} ajouté",
    already_in_folder: "Déjà dans {{folder}}",
    cannot_move_from_view:
      "Vous ne pouvez pas déplacer de messages depuis cette vue.",
    already_has_label: "Déjà étiqueté {{label}}",
    contact_details: "Détails du contact",
    history: "Historique",
    all_mail: "Tous les messages",
    import_contacts: "Importer des contacts",
    import_contacts_short: "Importer",
    import_choose_file_desc:
      "Choisissez un fichier pour importer des contacts. Formats pris en charge : vCard (.vcf) et CSV.",
    click_to_select_file: "Cliquez pour sélectionner un fichier",
    or_drag_and_drop: "ou glisser-déposer",
    map_csv_columns: "Associer les colonnes CSV aux champs de contact :",
    import_complete: "Importation terminée",
    contacts_imported_desc: "Vos contacts ont été importés",
    importing: "Importation...",
    imported: "Importé",
    skipped: "Ignoré",
    failed: "Échec",
    disable: "Désactiver",
    sync: "Synchroniser",
    unknown_time: "heure inconnue",
    relationship: "Relation",
    no_contact_selected: "Aucun contact sélectionné",
    select_contact_hint:
      "Sélectionnez un contact dans la liste pour voir ses détails",
    export_all: "Tout exporter",
    no_contacts: "Aucun contact",
    failed_to_load_contacts: "Les contacts ne se sont pas chargés.",
    mass_email_limited:
      "Seules les {{count}} premières adresses ont été ajoutées.",
    add_contacts_hint: "Ajoutez des contacts pour commencer",
    add_contact: "Ajouter un contact",
    file_too_large: "Le fichier doit être inférieur à {{size}}",
    delete_failed: "Réessayez.",
    download_failed: "Ce téléchargement n'a pas abouti. Réessayez.",
    download_complete: "Téléchargement terminé",
    downloaded_file: "{{file_name}} téléchargé",
    open_file: "Ouvrir",
    show_in_folder: "Afficher dans le dossier",
    show_in_finder: "Afficher dans le Finder",
    download_open_failed:
      "Impossible d'ouvrir ce fichier. Il a peut-être été déplacé ou supprimé.",
    download_reveal_failed:
      "Impossible d'afficher ce fichier. Il a peut-être été déplacé ou supprimé.",
    attachment_locked:
      "Cette pièce jointe ne peut pas être ouverte, car sa clé de chiffrement n'est pas disponible sur cet appareil.",
    attachment_content_mismatch:
      "Cette pièce jointe ne correspond pas au message avec lequel elle est arrivée. Elle n'a donc pas été ouverte.",
    attach_public_key: "Joindre la clé publique",
    no_public_key_for_address: "Aucune clé publique pour cette adresse",
    public_key_not_attached:
      "Votre clé publique n'est pas disponible pour cette adresse et n'a donc pas été jointe",
    scheduled_no_public_key:
      "Les e-mails programmés n’incluent pas votre clé publique",
    scheduled_no_priority: "Les e-mails programmés n’incluent pas de priorité",
    scheduled_no_attachments:
      "Les e-mails programmés ne peuvent pas encore inclure de pièces jointes. Envoyez maintenant, ou retirez les fichiers pour programmer.",
    scheduled_connected_account:
      "L'envoi programmé n'est pas disponible pour les comptes connectés. Envoie ce message maintenant ou choisis une adresse Aster.",
    connected_account_no_protection:
      "Les comptes connectés ne peuvent pas envoyer d'e-mails chiffrés, protégés par mot de passe ou avec expiration. Pour envoyer ce message, choisis une adresse Aster ou désactive ces options.",
    message_expiry_passed:
      "L’heure d’expiration de ce message est dépassée. Choisissez une nouvelle heure ou retirez-la, puis renvoyez le message.",
    draft_options_need_upgrade:
      "Votre forfait n’inclut pas l’expiration ou le mot de passe définis pour ce brouillon. Avant l’envoi, passez à un forfait supérieur ou retirez-les.",
    reply_password_unsupported:
      "Les réponses rapides ne prennent pas en charge les mots de passe. Pour conserver le mot de passe, ouvrez cette réponse depuis les brouillons. Pour l’envoyer ici, retirez le mot de passe.",
    message_changed_before_send:
      "Votre message a changé avant l’envoi et n’a pas été envoyé. Vérifiez-le, puis réessayez.",
    quick_reply_options_unsupported:
      "Les réponses rapides ne prennent en charge ni les mots de passe ni l’expiration. Pour les conserver, ouvrez cette réponse depuis les brouillons et envoyez-la à partir de là.",
    quick_reply_schedule_unsupported:
      "Les réponses rapides ne peuvent pas être programmées. Pour conserver l’heure programmée, ouvrez cette réponse depuis les brouillons et envoyez-la à partir de là.",
    draft_options_missing:
      "Le mot de passe ou l’expiration de ce brouillon n’est plus défini. Le brouillon a été modifié sur un autre appareil ou dans une ancienne version de l’application. Vérifiez ces options avant l’envoi.",
    draft_options_send_title: "Envoyer sans ces options ?",
    draft_options_send_both:
      "Ce brouillon a été enregistré avec un mot de passe et une date d’expiration, mais ils ne figurent pas dans cette copie. Pour les conserver, annulez et définissez-les à nouveau.",
    draft_options_send_password:
      "Ce brouillon a été enregistré avec un mot de passe, mais il ne figure pas dans cette copie. Pour le conserver, annulez et définissez-le à nouveau.",
    draft_options_send_expiry:
      "Ce brouillon a été enregistré avec une date d’expiration, mais elle ne figure pas dans cette copie. Pour la conserver, annulez et définissez-la à nouveau.",
    draft_options_send_confirm: "Envoyer sans options",
    draft_files_missing:
      "Certains fichiers de ce brouillon n’ont pas pu être chargés ou enregistrés. Avant l’envoi, vérifiez que les fichiers dont vous avez besoin sont joints.",
    draft_files_missing_named:
      "Ces fichiers n’ont pas pu être chargés ou enregistrés : {{names}}. Avant l’envoi, vérifiez que les fichiers dont vous avez besoin sont joints.",
    draft_files_missing_count:
      "Nombre de fichiers qui n’ont pas pu être chargés ou enregistrés : {{count}}. Avant l’envoi, vérifiez que les fichiers dont vous avez besoin sont joints.",
    draft_files_send_title: "Envoyer sans les fichiers manquants ?",
    draft_files_options_send_title:
      "Envoyer sans ces options et ces fichiers ?",
    draft_files_send_confirm: "Envoyer sans ces éléments",
    draft_origin_notice: "Aster Mail ne peut pas confirmer que vous avez écrit ce brouillon. Avant de l'envoyer, vérifiez les destinataires, le message et les fichiers.",
    draft_origin_send_title: "Envoyer ce brouillon ?",
    draft_origin_send_message: "Aster Mail ne peut pas confirmer que vous avez écrit ce brouillon. Envoyez-le uniquement si vous reconnaissez le message et toutes les adresses indiquées ici.",
    draft_origin_send_confirm: "Envoyer le brouillon",
    draft_origin_label: "Non confirmé",
    scheduled_no_expiry:
      "Les messages programmés ne prennent pas encore en charge l’expiration. Envoyez-le maintenant ou retirez l’expiration pour le programmer.",
    scheduled_too_far_ahead:
      "Les e-mails programmés peuvent partir au maximum 28 jours à l'avance. Choisissez une heure plus proche.",
    scheduled_requires_encryption:
      "Vous avez activé le chiffrement obligatoire, et les e-mails programmés vers des adresses externes ne sont pas chiffrés de bout en bout. Envoyez ce message maintenant ou désactivez le chiffrement obligatoire dans les Réglages.",
    scheduled_no_pgp:
      "Les e-mails programmés vers des adresses externes ne peuvent pas encore utiliser le chiffrement PGP. Envoyez ce message maintenant pour le chiffrer.",
    expiry_no_pgp:
      "Les e-mails avec expiration vers des adresses externes ne peuvent pas utiliser le chiffrement PGP. Pour chiffrer ce message avec PGP, supprimez l'expiration.",
    offline_password_protected_unavailable:
      "Vous ne pouvez pas mettre en file d'attente des e-mails protégés par mot de passe hors ligne. Une fois reconnecté, envoyez le message.",
    offline_settings_unavailable:
      "Impossible de charger vos réglages, le message n'a donc pas été envoyé. Une fois reconnecté, réessayez.",
    cannot_send_key_changed_offline:
      "La clé de chiffrement d'un destinataire a changé pendant que ce message attendait d'être envoyé, il n'a donc pas été envoyé.",
    failed_to_merge_contacts:
      "La fusion n'a pas abouti. Réessayez. Vos contacts d'origine sont inchangés.",
    enter_valid_emails: "Saisissez des adresses e-mail valides",
    enter_contact_details: "Saisir les détails du contact",
    select_valid_image: "Sélectionnez une image JPEG, PNG, WebP ou GIF",
    image_too_large:
      "Cette image dépasse la limite de 10 Mo. Utilisez une image plus petite ou compressée.",
    failed_to_upload_photo: "Réessayez.",
    contact_photo: "Photo du contact",
    failed_to_delete_account:
      "Impossible de supprimer votre compte. Réessayez.",
    no_emails_older_than_30_days: "Aucun e-mail de plus de 30 jours",
    no_newsletters_found: "Aucune newsletter trouvée à archiver",
    newsletters_archived: "{{count}} newsletter(s) archivée(s)",
    reported_as_phishing: "Signalé comme hameçonnage",
    pinned_to_top: "Épinglé en haut",
    emails_snoozed_until: "{{count}} e-mail(s) mis en veille jusqu'à {{time}}",
    emails_from_senders_archived: "{{count}} e-mails archivés de {{senders}}",
    emails_from_senders_deleted: "{{count}} e-mails supprimés de {{senders}}",
    emails_added_to_folder: "{{count}} e-mail(s) ajouté(s) à {{folder}}",
    failed_to_snooze_emails:
      "Ces e-mails n'ont pas été mis en veille. Réessayez. Ils se trouvent toujours dans votre boîte de réception.",
    failed_to_copy: "Réessayez.",
    error_copied_to_clipboard: "Erreur copiée dans le presse-papiers",
    failed_to_update_contact:
      "Les modifications du contact n'ont pas été enregistrées. Réessayez. La version précédente est toujours là.",
    failed_to_block_sender: "Impossible de bloquer cet expéditeur. Réessayez.",
    failed_to_rename_folder:
      "Ce dossier n'a pas été renommé. Réessayez. Le dossier et ses e-mails sont inchangés.",
    failed_to_change_folder_color:
      "La couleur du dossier n'a pas été mise à jour. Réessayez.",
    failed_to_delete_folder:
      "Ce dossier n'a pas été supprimé. Réessayez. Les e-mails qu'il contient sont en sécurité.",
    failed_to_move_folder: "Réessayez.",
    failed_to_update_folder_encryption:
      "Le verrouillage du dossier n'a pas changé. Réessayez. Le dossier reste tel quel.",
    failed_to_rename_label: "Réessayez.",
    failed_to_change_label_color:
      "La couleur du libellé n'a pas été mise à jour. Réessayez.",
    failed_to_change_label_icon:
      "L'icône du libellé n'a pas été mise à jour. Réessayez.",
    failed_to_delete_label:
      "Ce libellé n'a pas été supprimé. Réessayez. Vos e-mails ne sont pas affectés.",
    failed_to_create_label: "Réessayez.",
    failed_to_create_folder_error: "Réessayez.",
    folder_plan_limit_reached:
      "Vous avez atteint la limite de dossiers de votre forfait actuel. Mettez-le à niveau pour en créer davantage.",
    authenticate_to_send: "Authentifiez-vous pour envoyer un e-mail",
    send_authentication_failed:
      "L’authentification ne s’est pas terminée, donc cet e-mail n’a pas été envoyé.",
    failed_to_send_reply:
      "Cette réponse n'a pas été envoyée. Réessayez. Votre brouillon est enregistré.",
    failed_to_delete_draft: "Réessayez.",
    failed_to_update_rule:
      "Cette règle n'a pas été enregistrée. Réessayez. La version précédente est toujours active.",
    failed_to_send_verification:
      "Impossible d'envoyer l'e-mail de vérification. Réessayez dans un instant.",
    failed_to_load_email: "Ce message ne s'est pas chargé.",
    failed_to_decrypt_email:
      "Impossible d'ouvrir ce message sur cet appareil. Actualisez la page. Si le problème persiste, déconnectez-vous puis reconnectez-vous.",
    failed_to_disable_2fa:
      "Impossible de désactiver la validation en deux étapes. Réessayez. Votre compte est toujours protégé.",
    removed_from_contacts: "Retiré des contacts",
    added_to_contacts: "Ajouté aux contacts",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "Aucun e-mail lu à archiver",
    no_unread_emails: "Aucun e-mail non lu",
    email_copied: "E-mail copié",
    message_id_copied: "ID du message copié",
    draft_deleted: "Brouillon supprimé définitivement",
    no_recipients: "Aucun destinataire",
    sync_complete: "Synchronisation terminée",
    sync_timeout:
      "La synchronisation prend plus de temps que prévu et est peut-être encore en cours.",
    session_expired_login: "Cette session est terminée. Reconnectez-vous pour votre sécurité.",
    session_expired_refresh:
      "Votre session s'est terminée. Actualisez la page pour vous reconnecter. Vos données sont en sécurité.",
    email_in_locked_folder:
      "Ce message se trouve dans un dossier que vous avez verrouillé. Pour l'ouvrir, déverrouillez le dossier.",
    no_vault_available:
      "Vos clés privées ne sont pas chargées sur cet appareil. Pour les déverrouiller, reconnectez-vous. Vos clés sur le serveur sont intactes.",
    offline_action_queued:
      "Vous êtes hors ligne. Cette action est en file d'attente et se terminera dès que vous serez reconnecté.",
    failed_to_update: "Réessayez.",
    failed_to_fetch_tags: "Réessayez.",
    failed_to_fetch_folders: "Réessayez.",
    failed_to_unlock_folder:
      "Impossible de déverrouiller ce dossier. Vérifiez votre mot de passe et réessayez. Le contenu du dossier est en sécurité.",
    incorrect_password:
      "Mot de passe incorrect. Réessayez. Votre compte n'est pas verrouillé.",
    folder_no_password_protection:
      "Ce dossier n'a actuellement pas de mot de passe, donc rien à changer.",
    password_already_set:
      "Ce dossier a déjà un mot de passe. Pour le modifier, utilisez Changer de mot de passe.",
    folder_must_be_unlocked:
      "Pour modifier ce réglage, déverrouillez d'abord le dossier.",
    cannot_remove_vault_password:
      "Votre dossier Coffre a toujours besoin de son propre mot de passe, et cette protection ne peut pas être retirée.",
    failed_to_load_snoozed_emails:
      "Vos e-mails en veille n'ont pas pu être chargés. Réessayez. Ils sont en sécurité sur le serveur.",
    unexpected_error: "Une erreur s'est produite. Réessayez.",
    failed_to_load_drafts:
      "Vos brouillons ne se sont pas chargés. Réessayez. Vos brouillons enregistrés sont en sécurité.",
    failed_to_load_scheduled_emails:
      "Vos e-mails programmés ne se sont pas chargés. Réessayez. Leur envoi reste programmé.",
    value_too_long:
      "Cette valeur dépasse la limite de longueur. Utilisez une valeur plus courte.",
    please_enter_valid_domain:
      "Ce domaine n'est pas valide. Saisissez un domaine comme example.com.",
    please_enter_valid_email:
      "Cette adresse e-mail n'est pas valide. Saisissez une adresse comme nom@example.com.",
    email_local_part_too_long:
      "La partie avant le @ est trop longue. Utilisez une adresse plus courte.",
    forwarding_rule_updated: "Règle de transfert mise à jour",
    forwarding_rule_created: "Règle de transfert créée",
    email_sent_via_external: "E-mail envoyé via un compte externe.",
    encryption_keys_rotated: "Clés de chiffrement renouvelées",
    failed_to_retrieve_key:
      "Impossible de récupérer votre clé actuelle depuis le serveur. Réessayez.",
    sending: "Envoi...",
    in_one_minute: "Dans 1 min",
    marketing: "Marketing",
    operation: "Opération",
    folder_label: "Dossier",
    please_enter_valid_url:
      "Cette adresse web n'est pas valide. Saisissez un lien complet comme https://example.com.",
    contact_import_hint:
      "Un nom d’entreprise ou un numéro de téléphone suffit. Vous pouvez vérifier chaque contact avant l’importation.",
    contact_import_auto: "Automatique",
    contact_import_skips:
      "Aucune coordonnée reconnue pour les fiches suivantes : {{records}}. Vérifiez les champs ou ajoutez une entreprise ou un numéro de téléphone.",
    csv_file_empty:
      "Ce CSV ne contient aucune ligne. Essayez un autre fichier.",
    label_name_cannot_be_empty: "Saisissez un nom pour cette étiquette.",
    folder_name_cannot_be_empty: "Saisissez un nom pour ce dossier.",
    please_enter_password: "Saisissez votre mot de passe pour continuer.",
    rotation_failed:
      "Le renouvellement des clés ne s'est pas terminé. Vérifiez votre mot de passe et réessayez. Vos anciennes clés fonctionnent toujours et vos données sont en sécurité.",
    delete_account_error:
      "Impossible de supprimer votre compte. Réessayez dans un instant. Si le problème persiste, contactez hello@aster.me.",
    encryption_vault_not_available:
      "Vos clés privées sont verrouillées sur cet appareil. Pour les déverrouiller, reconnectez-vous. Vos clés sur le serveur sont inchangées.",
    email_data_missing:
      "Impossible de charger le contenu de ce message. Ouvrez-le à nouveau depuis votre boîte de réception. Votre boîte de réception est inchangée.",
    message_temporarily_unavailable:
      "Ce message est temporairement indisponible. Réessayez dans un instant.",
    show_older_messages: "Afficher les messages plus anciens",
    attachment_temporarily_unavailable:
      "Cette pièce jointe est temporairement indisponible. Réessayez dans un instant.",
    unavailable_try_again: "Réessayer",
    later: "Plus tard",
    welcome_to_aster: "Bienvenue sur Aster Mail",
    purchase_thank_you:
      "Merci pour votre achat. Votre abonnement est maintenant actif.",
    view_billing_settings: "Voir les paramètres de facturation",
    welcome_description:
      "Cette visite dure environ une minute et présente quatre fonctionnalités qui vous aident à bien démarrer.",
    organize_with_folders: "Organisez avec des dossiers",
    organize_folders_description:
      "Faites glisser un message sur un dossier pour le classer, ou sélectionnez-en plusieurs et déplacez-les ensemble. Pour créer un dossier, cliquez sur le + à côté de Dossiers.",
    customize_settings_description:
      "Les réglages vous permettent d'ajouter un alias, de connecter un domaine personnalisé et d'activer l'authentification à deux facteurs.",
    youre_ready: "Vous êtes prêt",
    youre_ready_description:
      "Vos e-mails sont stockés chiffrés et vous seul détenez les clés. Appuyez sur ? à tout moment pour voir tous les raccourcis clavier.",
    skip_tour: "Passer la visite",
    get_started: "Commencer",
    step: "Étape",
    protected_in_transit: "Protégé en transit",
    encryption_available: "Chiffrement disponible",
    encryption_available_desc:
      "Ce destinataire a une clé sur un serveur de clés public qu'Aster ne peut pas vérifier. Pour chiffrer ce message de bout en bout, cliquez sur le cadenas.",
    click_to_encrypt: "Cliquez pour chiffrer ce message de bout en bout",
    click_to_disable_encryption:
      "Chiffré - cliquez pour désactiver pour ce message",
    encryption_on_click_to_turn_off:
      "Le chiffrement est activé pour ce message. Cliquez pour le désactiver.",
    encryption_status_unknown: "Statut de chiffrement indisponible",
    encryption_status_unknown_desc:
      "Impossible de vérifier les clés de ce destinataire. Réessayez pour savoir si ce message peut être chiffré de bout en bout.",
    end_to_end_encrypted_label: "Chiffré de bout en bout",
    encrypted_in_transit_stored:
      "Chiffré en transit et stocké de manière chiffrée.",
    encrypted_in_transit_from_aster:
      "Ce message vient d'Aster, qui en connaissait donc le contenu au moment de l'envoi. Il est protégé en transit, mais pas chiffré de bout en bout.",
    only_you_and_sender: "Seuls vous et l'expéditeur pouvez lire ceci.",
    only_you_and_sender_details_from_server:
      "Seuls vous et l'expéditeur pouvez lire ceci. Le nom de l'expéditeur, les destinataires et la date proviennent du serveur et ne sont pas couverts par le chiffrement de bout en bout.",
    encrypted_to_you_unconfirmed_sender:
      "Ce message a été chiffré avec votre clé publique. L'identité de l'expéditeur n'est pas confirmée.",
    only_you_can_read_contacts:
      "Vous seul pouvez lire vos contacts. Aster ne voit pas ces données.",
    failed_to_send_email:
      "Cet e-mail n'a pas été envoyé. Réessayez. Votre brouillon est enregistré.",
    failed_to_send_external_email:
      "Cet e-mail n'a pas été envoyé via votre compte externe associé. Réessayez. Votre brouillon est enregistré.",
    external_account_token_missing:
      "Votre compte externe lié doit être reconnecté avant que vous puissiez envoyer des messages par son intermédiaire. Pour le reconnecter, accédez à Paramètres > Importer et exporter > Comptes externes.",
    failed_to_send_via_external:
      "Impossible d'envoyer via votre compte externe associé. Réessayez. Votre brouillon est enregistré.",
    offline_change_failed:
      "Une modification que vous avez faite hors ligne n’a pas pu être enregistrée.",
    storage_key_saved_chats_pending:
      "Certaines données de discussion enregistrées n'ont pas pu être transférées vers votre nouvelle clé. Aster Mail accepte donc toujours votre ancienne clé. Aster Mail continue d'essayer.",
    storage_key_saved_items_pending:
      "Certains éléments enregistrés n'ont pas encore pu être mis à jour, une ancienne clé reste donc utilisée. Une nouvelle tentative a lieu chaque jour.",
    storage_key_update_pending:
      "Aster Mail n'a pas pu terminer la mise à jour de la clé qui protège vos données enregistrées. Vos modifications sont toujours enregistrées, et Aster Mail continue d'essayer en arrière-plan.",
    offline_send_failed:
      "Un message que vous avez écrit hors ligne n’a pas pu être envoyé.",
    offline_send_in_drafts:
      "Les e-mails vers des adresses externes ne peuvent pas à la fois expirer et utiliser le chiffrement PGP. Cet e-mail est de retour dans les Brouillons. Avant de l'envoyer, vérifiez son heure d'expiration et votre choix de chiffrement.",
    offline_send_expired_in_drafts:
      "L'heure d'expiration de cet e-mail est passée. L'e-mail est de retour dans les Brouillons. Avant de l'envoyer, choisissez une nouvelle heure d'expiration ou supprimez-la.",
    offline_email_queued:
      "Vous êtes hors ligne. Ce message sera envoyé dès que vous serez reconnecté.",
    failed_to_queue_offline:
      "Impossible de mettre cet e-mail en file d'attente pour un envoi ultérieur. Réessayez. Votre brouillon est enregistré.",
    password_needs_outside_recipients_only:
      "La protection par mot de passe ne fonctionne que si tous les destinataires utilisent un autre fournisseur de messagerie. Pour inclure des utilisateurs Aster, désactivez la protection par mot de passe ou envoyez-leur un message séparé.",
    failed_to_schedule_email:
      "La programmation n'a pas été enregistrée. Réessayez. Votre brouillon est enregistré.",
    failed_to_restore_draft:
      "Impossible de restaurer ce brouillon. Essayez de l'ouvrir à nouveau. Vos autres brouillons ne sont pas affectés.",
    failed_to_undo_spam:
      "Impossible d'annuler cette action. Remettez-le manuellement à sa place.",
    conversation_moved_to_trash_toast:
      "Conversation déplacée vers la corbeille",
    failed_to_undo_trash:
      "Impossible d'annuler cette action. Remettez-le manuellement à sa place.",
    message_archived: "Message archivé",
    message_moved_to_trash: "Message déplacé vers la corbeille",
    message_marked_as_spam: "Message marqué comme indésirable",
    undo_failed: "Réessayez.",
    expired: "Expiré",
    expires_in: "Expire dans ",
    report_phishing: "Signaler l'hameçonnage",
    suspicious: "Suspect",
    dangerous: "Dangereux",
    click_to_edit: "Cliquez pour modifier",
    write_your_message: "Rédigez votre message...",
    write_your_reply: "Rédigez votre réponse...",
    switch_to_rich_text: "Passer en texte enrichi",
    switch_to_plain_text: "Passer en texte brut",
    plain_text_label: "Texte brut",
    font_size_label: "Taille de la police",
    font_family_label: "Police",
    font_family_default: "Police par défaut",
    font_family_monospace: "Chasse fixe",
    table_insert: "Insérer un tableau",
    table_options: "Options du tableau",
    table_rows: "Lignes",
    table_columns: "Colonnes",
    table_show_borders: "Afficher les bordures",
    table_insert_row_above: "Insérer une ligne au-dessus",
    table_insert_row_below: "Insérer une ligne en dessous",
    table_insert_column_before: "Insérer une colonne avant",
    table_insert_column_after: "Insérer une colonne après",
    table_delete_row: "Supprimer la ligne",
    table_delete_column: "Supprimer la colonne",
    table_delete: "Supprimer le tableau",
    table_add_row: "Ajouter une ligne",
    table_remove_row: "Retirer une ligne",
    table_add_column: "Ajouter une colonne",
    table_remove_column: "Retirer une colonne",
    table_insert_confirm: "Insérer",
    enter_url_display_text: "Saisir une URL et un texte d'affichage optionnel",
    emoji: "Émoji",
    recipients: "Destinataires",
    encrypted_attachment: "Pièce jointe chiffrée",
    forward_attachments_changed:
      "Certaines pièces jointes ne correspondent pas aux fichiers envoyés avec le message d'origine. Elles ne sont donc pas incluses dans ce message.",
    forward_attachments_locked:
      "La clé de chiffrement de certaines pièces jointes est manquante, elles ne sont donc pas incluses dans ce message.",
    forward_attachments_unavailable:
      "Certaines pièces jointes n'ont pas pu être ajoutées à ce message.",
    image: "Image",
    system_email_tip: "C’est un message système d’Aster",
    chip_folder_tip: "Dossier : {{folder}}",
    chip_label_tip: "Libellé : {{label}}",
    chip_domain_tip: "Envoyé à une adresse de {{domain}}",
    system: "Système",
    failed_to_permanently_delete:
      "Ces éléments n'ont pas été supprimés. Réessayez.",
    failed_to_delete_emails: "Ces e-mails n'ont pas été supprimés. Réessayez.",
    failed_to_mark_as_read:
      "Ces e-mails sont toujours marqués comme non lus. Réessayez.",
    failed_to_mark_as_unread:
      "Ces e-mails sont toujours marqués comme lus. Réessayez.",
    n_conversations_archived: "{{ count }} conversations archivées",
    n_conversations_archived_one: "{{count}} conversation archivée",
    n_conversations_archived_other: "{{count}} conversations archivées",
    n_conversations_moved_to_trash:
      "{{ count }} conversations déplacées vers la corbeille",
    n_conversations_moved_to_trash_one:
      "{{count}} conversation déplacée vers la corbeille",
    n_conversations_moved_to_trash_other:
      "{{count}} conversations déplacées vers la corbeille",
    n_conversations_marked_as_spam:
      "{{ count }} conversations marquées comme indésirables",
    n_conversations_marked_as_spam_one:
      "{{ count }} conversation marquée comme indésirable",
    external_only: "Externe uniquement",
    all_accounts: "Tous les comptes",
    failed_to_rotate_keys:
      "Le renouvellement des clés n'a pas abouti. Réessayez. Vos anciennes clés fonctionnent toujours et vos données sont en sécurité.",
    rotation_plan_required:
      "Votre forfait n'inclut pas la rotation personnalisée des clés. Changez de forfait pour renouveler vos clés.",
    rotation_keys_rejected:
      "Aster n'a pas pu accepter les nouvelles clés. Rechargez l'app et réessayez.",
    rotation_server_unavailable:
      "Aster est injoignable. Vérifiez votre connexion et réessayez.",
    rotation_key_generation_failed:
      "Votre appareil n'a pas pu créer les nouvelles clés. Fermez les autres onglets et réessayez.",
    rotation_identity_out_of_date:
      "La clé d'identité de votre compte n'est plus à jour, donc l'actualisation des clés n'a pas abouti. Mettez à jour l'app Aster sur vos appareils, puis réessayez. Si le problème persiste, contactez l'assistance.",
    read: "Lu",
    or_conjunction: "ou",
    press_label: "Appuyez sur",
    anywhere_to_open_shortcuts: "n'importe où pour ouvrir cette fenêtre",
    showing_shortcuts_for: "Affichage des raccourcis pour",
    emoji_smileys: "Émoticônes",
    emoji_gestures: "Gestes",
    emoji_symbols: "Symboles",
    emoji_animals: "Animaux",
    emoji_food: "Nourriture",
    emoji_travel: "Voyage",
    emoji_objects: "Objets",
    emoji_activities: "Activités",
    emoji_flags: "Drapeaux",
    no_emojis_found: "Aucun émoji trouvé",
    emoji_recent: "Utilisés récemment",
    item_copied: "{{ label }} copié",
    copied_item: "{{ label }} copié",
    blocked_email: "{{ email }} bloqué",
    unblocked_email: "{{ email }} débloqué",
    removed_from_allowlist: "{{ email }} retiré de la liste autorisée",
    added_to_allowlist: "{{ email }} ajouté à la liste autorisée",
    no_content: "Aucun contenu",
    unblocked_count_senders: "{{ count }} expéditeurs débloqués",
    unblocked_count_senders_one: "{{ count }} expéditeur débloqué",
    removed_count_from_allowlist: "{{ count }} retirés de la liste autorisée",
    failed_to_add_label: "Réessayez.",
    failed_to_remove_label: "Réessayez.",
    failed_to_move_email:
      "Cet e-mail n'a pas été déplacé. Réessayez. L'e-mail est en sécurité à son emplacement actuel.",
    failed_to_add_labels: "Réessayez.",
    failed_to_remove_labels: "Ces libellés n'ont pas été retirés. Réessayez.",
    failed_to_copy_to_clipboard:
      "Rien n'a été copié dans le presse-papiers. Réessayez.",
    add_note_placeholder: "Ajouter une note...",
    add_private_note_placeholder: "Ajouter une note privée...",
    search_anything: "Rechercher n'importe quoi...",
    add_recipient: "Ajouter un destinataire",
    enter_folder_name: "Saisir le nom du dossier",
    search_labels: "Rechercher des libellés",
    enter_label_name: "Saisir le nom du libellé",
    leaving_aster_mail: "Quitter Aster Mail",
    link_dialog_title: "Ouvrir ce lien ?",
    unsubscribe_dialog_title: "Ouvrir la page de désabonnement ?",
    unsubscribe_dialog_body:
      "Cette page est gérée par l’expéditeur. En l’ouvrant, vous lui indiquez que votre adresse est active, et la page peut vous demander de confirmer avant de vous désabonner.",
    unsubscribe_dialog_open: "Ouvrir la page",
    link_dialog_body: "Ce lien ouvre une page web en dehors d'Aster Mail.",
    link_dialog_lockdown_title: "Les liens ne s'ouvrent pas en mode isolement",
    link_dialog_lockdown_body:
      "Le mode isolement garde les liens fermés pour que le site ne voie pas votre adresse IP. Vous pouvez copier l'adresse à la place.",
    link_dialog_mail_title: "Ouvrir votre app de messagerie ?",
    link_dialog_mail_body:
      "Ce lien crée un nouveau message à cette adresse dans l'app de messagerie de votre appareil.",
    link_dialog_blocked_title: "Impossible d'ouvrir ce lien",
    link_dialog_blocked_body:
      "Aster Mail n'ouvre pas ce type de lien, car il peut exécuter du code ou masquer sa destination.",
    link_dialog_show_full: "Afficher l'adresse complète",
    link_dialog_copy: "Copier le lien",
    link_dialog_warnings_label: "À vérifier avant d'ouvrir",
    link_dialog_warning_http:
      "Cette page web n'utilise pas de connexion sécurisée : d'autres personnes sur le réseau peuvent voir ou modifier ce que vous envoyez.",
    link_dialog_warning_lookalike:
      "Cette adresse peut aussi s'afficher sous la forme {{host}}. Elle mélange des lettres de différents alphabets, ce qui peut la faire ressembler à un autre site web.",
    link_dialog_warning_mismatch:
      "Le texte du lien affiche {{shown}}, mais le lien ouvre {{site}}.",
    link_dialog_warning_ip:
      "Ce lien utilise une adresse numérique au lieu d'un nom de site web, il est donc plus difficile de savoir qui gère la page.",
    link_dialog_full_address: "Adresse complète",
    unlock_aster_mail: "Déverrouiller Aster Mail",
    aster_mail_locked: "Aster Mail est verrouillé",
    merge_contacts: "Fusionner les contacts",
    contact_sync: "Synchronisation des contacts",
    sync_confirm_title: "Synchroniser les contacts",
    sync_confirm_message:
      "Synchroniser vos contacts mobiles avec Aster ? Les nouveaux contacts de votre appareil seront importés.",
    sync_button: "Synchroniser",
    server_url: "URL du serveur",
    from_label: "De :",
    to_label: "À :",
    cc_label: "Cc :",
    bcc_label: "Cci :",
    received_on_label: "Reçu sur :",
    date_label: "Date :",
    subject_label: "Objet :",
    send_at_label: "Envoyer à :",
    received: "Reçu",
    remove_from_contacts: "Retirer des contacts",
    messages_from_sender: "Messages de cet expéditeur",
    app_lock: "Verrouillage de l'application",
    app_locked: "Aster Mail est verrouillé",
    wrong_pin: "Code PIN incorrect",
    app_lock_locked_out: "Trop de tentatives incorrectes",
    app_lock_server_unreachable:
      "Aster Mail ne peut pas vérifier votre code PIN pour le moment. Vérifiez votre connexion ou déverrouillez avec votre mot de passe.",
    app_lock_unlock_with_password: "Déverrouiller avec le mot de passe",
    app_lock_use_pin: "Utiliser le code PIN",
    app_lock_enter_password: "Saisissez votre mot de passe",
    app_lock_wrong_password: "Mot de passe incorrect. Réessayez.",
    app_lock_try_again_later:
      "Trop de tentatives. Patientez un instant, puis réessayez.",
    app_lock_pin_reset:
      "Le verrouillage de l'app a été désactivé sur cet appareil. Si vous devez vous connecter, utilisez votre mot de passe, puis définissez un nouveau code PIN dans les réglages.",
    app_lock_attempts_remaining: "{{count}} tentatives restantes",
    app_lock_try_again_in: "Réessayez dans {{s}}s",
    duress_confirm_title: "Voulez-vous vraiment continuer ?",
    duress_confirm_subtitle: "Effacer les données locales",
    duress_confirm_desc:
      "Cette action efface tous les e-mails, clés et données de session stockés sur cet appareil, et vous déconnecte.",
    duress_confirm_detail:
      "Votre compte et vos données chiffrées restent en sécurité sur les serveurs d’Aster. Vous pouvez vous reconnecter à tout moment.",
    duress_confirm_proceed: "Effacer les données locales",
    push_notifications: "Notifications push",
    enabled: "Activé",
    haptic_feedback: "Retour haptique",
    offline_queue: "File d'attente hors ligne",
    pending_actions: "Actions en attente",
    create_new_label: "Créer un nouveau libellé",
    subtotal: "Sous-total",
    shipping: "Livraison",
    tax: "Taxe",
    discount: "Remise",
    copy_source: "Copier la source",
    forwarded_message: "Message transféré",
    forwarded_message_header: "---------- Message transféré ---------",
    display_name_example: "Jean Dupont",
    blocked_content_count: "Contenu bloqué ({{count}})",
    pick_snooze_time: "Choisir l'heure de mise en veille",
    time_label: "Heure :",
    select_date: "Sélectionner la date",
    choose_specific_expiration: "Choisir une expiration spécifique",
    choose_specific_time: "Choisir une heure spécifique",
    to_me: "à moi",
    decrypting: "Déchiffrement...",
    tracking_pixels: "pixels de suivi",
    fonts: "polices",
    stylesheets: "feuilles de style",
    font: "Police",
    stylesheet: "Feuille de style",
    tracking_pixel: "Pixel de suivi",
    image_blocked: "Image bloquée",
    tracking_pixel_blocked: "Pixel de suivi bloqué",
    tracking_pixels_count: "{{count}} pixels de suivi",
    tracking_pixels_count_one: "{{count}} pixel de suivi",
    me: "moi",
    notification_banner_message:
      "Activez les notifications sur ordinateur pour recevoir des alertes lors de nouveaux e-mails",
    notification_banner_allow: "Autoriser",
    subscriptions: "Abonnements",
    unsubscribed_count: "Désabonnés ({{count}})",
    one_click_unsubscribe: "Désabonnement en un clic pris en charge",
    no_unsubscribed_senders: "Aucun expéditeur désabonné",
    total: "Total",
    learn_more: "En savoir plus",
    buy_more_storage: "Acheter plus de stockage",
    save_failed:
      "Vos modifications n'ont pas été enregistrées. Vérifiez votre connexion et réessayez. La version précédente est toujours là.",
    block: "Bloquer",
    state_province: "État / Province",
    message_end_to_end_encrypted: "Ce message est chiffré de bout en bout.",
    files_end_to_end_encrypted: "Ces fichiers sont chiffrés de bout en bout.",
    duplicate_send_blocked:
      "Ce message vient de partir. Vérifiez votre dossier Envoyés avant de le renvoyer.",
    empty_body_error: "Ajoutez un objet ou du texte avant l'envoi.",
    subject_too_long:
      "Votre objet dépasse la limite de 998 caractères. Utilisez un objet plus court.",
    notification_banner_no_thanks: "Non merci",
    locked_data_banner_message:
      "Certaines de vos anciennes données chiffrées sont verrouillées.",
    locked_data_banner_action: "Récupérer les données",
    locked_data_banner_dismiss: "Ignorer",
    saved_contact_keys_title:
      "Aster Mail ne peut pas ouvrir vos clés de contact enregistrées",
    saved_contact_keys_body:
      "Les clés enregistrées pour vos contacts sont toujours sur cet appareil, mais cette connexion ne permet pas de les ouvrir. Tant qu'elles ne s'ouvrent pas, aucun contact n'apparaît comme vérifié et vous ne pouvez pas envoyer de messages à vos contacts Aster.",
    saved_contact_keys_start_over_note:
      "Si vous recommencez à zéro, les clés enregistrées sont supprimées de cet appareil et vous devez vérifier à nouveau vos contacts.",
    saved_contact_keys_keep: "Conserver les clés",
    saved_contact_keys_start_over: "Recommencer à zéro",
    saved_contact_keys_account:
      "Ces clés enregistrées appartiennent à {{email}}.",
    saved_contact_keys_retry_note:
      "Si vous les conservez, Aster Mail réessaie à la prochaine ouverture.",
    saved_contact_keys_not_you_note:
      "Si vous n'avez pas réinitialisé votre mot de passe, conservez les clés enregistrées. Si vous vous déconnectez de ce compte, elles sont supprimées de cet appareil.",
    saved_contact_keys_remove_note:
      "Pour ne plus utiliser ces clés, supprimez ce compte de cet appareil. La suppression du compte efface ses clés enregistrées.",
    external_account_health_banner_reauth:
      "{{email}} ne se synchronise plus. Reconnectez-vous pour reprendre.",
    external_account_health_banner_failing:
      "{{email}} ne s'est pas synchronisé depuis plus d'un jour.",
    external_account_health_banner_multiple:
      "Certains comptes externes ne se synchronisent plus.",
    external_account_health_banner_action: "Vérifier",
    external_account_health_banner_dismiss: "Ignorer",
    locked_mail_after_reset:
      "Cet e-mail a été chiffré avec les clés que vous aviez avant la réinitialisation de votre mot de passe. Pour le lire, récupérez vos anciennes données avec votre ancien mot de passe ou un ancien code de récupération.",
    recover_data_title: "Récupérer les données",
    recover_data_description:
      "Pour déverrouiller les données antérieures à un changement ou à une réinitialisation du mot de passe, saisissez le mot de passe que vous utilisiez à ce moment-là.",
    recover_data_button: "Récupérer",
    recover_data_success: "Vos anciennes données sont déverrouillées.",
    recover_data_no_match:
      "Ce mot de passe n'a déverrouillé aucune donnée. Essayez un autre ancien mot de passe.",
    recover_data_current_password:
      "C'est votre mot de passe actuel. Saisissez un mot de passe que vous utilisiez avant votre dernier changement de mot de passe.",
    recover_data_unrecoverable_note:
      "La récupération ne fonctionne que pour les données verrouillées par un changement ou une réinitialisation du mot de passe. Si vous n'avez jamais changé ni réinitialisé votre mot de passe, les éléments verrouillés ne peuvent pas être récupérés, et vous pouvez demander à l'expéditeur de les renvoyer.",
    recover_data_code_description:
      "Pour déverrouiller les e-mails antérieurs à une réinitialisation du mot de passe, saisissez l'un des codes de récupération que vous avez enregistrés avant la réinitialisation.",
    recover_data_code_no_match:
      "Ce code n'a déverrouillé aucune donnée. Saisissez un code que vous avez enregistré avant la réinitialisation.",
    recover_data_partial:
      "Une partie de vos anciens e-mails est déverrouillée. Pour déverrouiller le reste, saisissez votre ancien mot de passe.",
    recover_data_password_partial:
      "Une partie de vos anciennes données est déverrouillée. Pour déverrouiller le reste, essayez un autre ancien mot de passe, un code de récupération ou un fichier de clé.",
    recover_data_rate_limited:
      "Trop de tentatives. Patientez 30 minutes, puis réessayez.",
    recover_data_failed:
      "Certaines données n'ont pas pu être déverrouillées. Vérifiez votre connexion et réessayez.",
    recover_data_key_file_label: "Fichier de clé",
    recover_data_key_file_description:
      "Pour déverrouiller d'anciens e-mails avec une clé privée exportée depuis Aster, choisissez le fichier .asc. Pour déverrouiller aussi les e-mails chiffrés avec PGP, saisissez le mot de passe de votre compte au moment de l'exportation de la clé.",
    recover_data_choose_file: "Choisir un fichier",
    recover_data_key_file_password:
      "Mot de passe lors de l'exportation (facultatif)",
    recover_data_key_file_invalid:
      "Ce fichier n'est pas une clé privée exportée. Choisissez le fichier .asc téléchargé depuis Aster.",
    recover_data_key_file_wrong_password:
      "Ce mot de passe ne déverrouille pas ce fichier de clé. Saisissez le mot de passe de votre compte au moment de l'exportation de la clé.",
    recover_data_key_file_already:
      "Cette clé est déjà associée à votre compte.",
    recover_data_key_file_success: "Votre fichier de clé est importé.",
    recover_data_key_file_success_locked:
      "Votre fichier de clé est importé. Pour déverrouiller aussi les e-mails chiffrés avec PGP, importez-le de nouveau avec le mot de passe de votre compte au moment de l'exportation de la clé.",
    payment_past_due_message:
      "Votre dernier paiement n'a pas abouti. Mettez à jour votre moyen de paiement pour conserver votre offre.",
    payment_past_due_message_days:
      "Votre dernier paiement n'a pas abouti. Mettez à jour votre moyen de paiement sous {{days}} jours pour conserver votre offre.",
    payment_past_due_action: "Mettre à jour le paiement",
    pay_now: "Payer maintenant",
    payment_past_due_pay_message:
      "Votre dernier paiement n'a pas abouti. Payez maintenant pour conserver {{plan}}.",
    payment_past_due_pay_message_days:
      "Votre dernier paiement n'a pas abouti. Payez sous {{days}} jours pour conserver {{plan}}.",
    ghost_label: "Fantôme",
    ghost_mode_tooltip:
      "Envoyé via le mode Fantôme. Votre adresse réelle a été masquée.",
    bounced_label: "Rejeté",
    failed_label: "Échec",
    scheduled_label: "Programmé",
    error_label: "Erreur",
    message_source: "Source du message",
    message_not_found: "Message introuvable",
    reply_label: "Répondre",
    forward_label: "Transférer",
    carbon_copy: "Copie carbone",
    blind_carbon_copy: "Copie carbone invisible",
    terms_of_service: "Conditions d'utilisation",
    privacy_policy: "Politique de confidentialité",
    invite_encrypted_email: "Invitez vos amis à essayer l'e-mail chiffré",
    password_set: "Mot de passe défini",
    sending_as: "Envoi en tant que",
    auto_expire_after: "Expiration automatique après",
    n_days: "{{count}} jours",
    change_password_label: "Changer le mot de passe",
    set_password_label: "Définir un mot de passe",
    require_password_expiry:
      "Exiger un mot de passe pour voir cet e-mail après son expiration.",
    enter_password_optional: "Saisir un mot de passe (optionnel)",
    developer_label: "Développeur",
    developer_mode_enabled: "Mode développeur activé",
    developer_mode_disabled: "Mode développeur désactivé",
    taps_to_developer_mode: "{{count}} appui(s) avant le mode développeur",
    service_workers_unregistered: "Service workers désenregistrés",
    disable_developer_mode: "Désactiver le mode développeur",
    storage_keys: "Clés de stockage",
    no_contacts_found_device: "Aucun contact trouvé sur l'appareil",
    no_new_contacts_imported: "Aucun nouveau contact importé",
    sender_blocked: "Expéditeur bloqué",
    snooze_label: "Mettre en veille",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Liens sociaux",
    attachments_label: "Pièces jointes",
    custom_fields_label: "Champs personnalisés",
    contact_1: "Contact 1",
    contact_2: "Contact 2",
    phone_colon: "Téléphone :",
    address_colon: "Adresse :",
    icon_label: "Icône",
    color_label: "Couleur",
    icon_optional: "Icône (optionnel)",
    label_preview: "Aperçu du libellé",
    verify_setup: "Vérifier la configuration",
    share_aster_mail_label: "Partager Aster Mail",
    more_actions: "Plus d'actions",
    compose_email_label: "Rédiger un e-mail",
    open_menu_label: "Ouvrir le menu",
    edit_contact: "Modifier le contact",
    new_contact: "Nouveau contact",
    contact_needs_identity:
      "Ajoutez un nom, un e-mail ou un numéro de téléphone",
    empty: "Vide",
    send_email: "Envoyer un e-mail",
    folder_preview: "Aperçu du dossier",
    rename_label: "Renommer le libellé",
    rename_label_description: "Saisir un nouveau nom pour ce libellé",
    change_label_color: "Modifier la couleur du libellé",
    change_label_icon: "Modifier l'icône du libellé",
    select_an_icon: "Sélectionner une icône",
    delete_label: "Supprimer le libellé",
    label_permanently_deleted_warning:
      "Cette action retire l'étiquette de tous les messages qui la portent. Vous ne pouvez pas l'annuler. Les messages eux-mêmes restent dans votre compte.",
    confirm_delete_label: "Voulez-vous vraiment supprimer le libellé",
    add_another_email_count: "Ajouter un autre e-mail ({{current}}/{{max}})",
    n_messages_count: "{{count}} messages",
    n_messages_count_one: "{{count}} message",
    n_messages_count_other: "{{count}} messages",
    unable_to_decrypt: "Impossible d'ouvrir ce message",
    decrypt_session_expired_message:
      "Impossible d'ouvrir ce message sur cet appareil. Cela arrive souvent lorsque votre session s'est terminée. Votre message et vos clés sur le serveur sont inchangés.",
    decrypt_try_sign_out:
      "Pour recharger vos clés, déconnectez-vous puis reconnectez-vous. Si le message ne s'ouvre toujours pas, contactez hello@aster.me.",
    n_of_n_contacts: "{{ filtered }} sur {{ total }}",
    contact_groups: "Groupes",
    new_group: "Nouveau groupe",
    create_contact_group: "Créer un groupe",
    rename_contact_group: "Renommer le groupe",
    delete_contact_group: "Supprimer le groupe",
    contact_group_name: "Nom du groupe",
    enter_contact_group_name: "Saisissez un nom de groupe",
    manage_contact_groups: "Gérer les groupes",
    no_contact_groups_yet: "Aucun groupe pour le moment",
    contact_group_name_too_long:
      "Les noms de groupe peuvent comporter jusqu’à {{ max }} caractères.",
    contact_group_already_exists: "Un groupe portant ce nom existe déjà.",
    contact_group_limit_reached: "Vous pouvez créer jusqu’à {{ max }} groupes.",
    failed_to_fetch_contact_groups:
      "Les groupes n’ont pas été chargés. Réessayez.",
    failed_to_save_contact_group:
      "Le groupe n’a pas été enregistré. Réessayez.",
    failed_to_create_contact_group: "Le groupe n’a pas été créé. Réessayez.",
    failed_to_update_contact_groups:
      "L’appartenance au groupe n’a pas été mise à jour.",
    contacts_added_to_group: "{{count}} contacts ajoutés au groupe",
    contacts_added_to_group_one: "{{count}} contact ajouté au groupe",
    contacts_added_to_group_other: "{{count}} contacts ajoutés au groupe",
    contacts_removed_from_group: "{{count}} contacts retirés du groupe",
    contacts_removed_from_group_one: "{{count}} contact retiré du groupe",
    contacts_removed_from_group_other: "{{count}} contacts retirés du groupe",
    contact_count_other: "{{count}} contacts",
    contact_count_one: "{{count}} contact",
    no_contacts_match: 'Aucun contact ne correspond à "{{ query }}"',
    add_contacts_quick_email_hint:
      "Ajoutez des contacts pour écrire aux personnes que vous contactez souvent",
    no_contacts_yet: "Pas encore de contacts",
    export_filtered_count: "Exporter la sélection ({{ count }})",
    export_all_contacts: "Exporter tous les contacts",
    job_title_at_company: "{{ job_title }} chez {{ company }}",
    check_spam_folder_note:
      "Vous n’avez pas reçu l’e-mail ? Vérifiez votre dossier indésirables. Le lien expire dans 24 heures.",
    recovery_email_label: "E-mail de récupération",
    sender_type_ghost: "Fantôme",
    sender_type_external: "Externe",
    sender_type_domain: "Domaine",
    sender_type_alias: "Alias",
    sender_group_ghost: "Fantôme",
    sender_search_or_type: "Rechercher ou saisir une nouvelle adresse",
    sender_group_new_address: "Nouvelle adresse",
    sender_invalid_typed_address: "Saisissez une adresse valide sur {{domain}}",
    sender_group_external: "Comptes externes",
    sender_group_custom_domains: "Domaines personnalisés",
    sender_group_aliases: "Alias",
    sender_group_primary: "Principal",
    hide_real_address_expiry:
      "Masquer votre adresse réelle (expire dans {{days}} j)",
    create_ghost_alias: "Créer un alias fantôme",
    new_email_body: "Vous avez un nouvel e-mail",
    new_emails_body_one: "Vous avez {{count}} nouvel e-mail",
    new_emails_body: "Vous avez {{count}} nouveaux e-mails",
    new_emails_body_other: "Vous avez {{count}} nouveaux e-mails",
    settings_disabled_suspended:
      "Les paramètres sont désactivés pendant que votre compte est suspendu. Pour faire appel ou obtenir plus de détails, contactez hello@aster.me.",
    suspended_alert:
      "Ce compte a été utilisé d'une manière contraire aux {terms}.",
    suspended_alert_terms: "Conditions d'utilisation d'Aster",
    suspended_since_with_deletion:
      "Ce compte est indisponible depuis le {date}. À partir du {deletion_date}, il pourra être supprimé.",
    suspended_since: "Ce compte est indisponible depuis le {date}.",
    suspended_reason_bulk_email:
      "Ce compte a envoyé des e-mails en masse non sollicités.",
    suspended_reason_impersonation:
      "Ce compte a été utilisé pour usurper l’identité d’une personne ou d’une entreprise, ou pour tromper d’autres personnes.",
    suspended_reason_too_many_accounts:
      "Ce compte dépasse le nombre de comptes autorisé par personne.",
    suspended_title: "Ce compte est suspendu",
    suspended_appeal_hint:
      "Si vous pensez qu'il s'agit d'une erreur, vous pouvez faire appel. Aster examine chaque appel et répond par e-mail.",
    suspended_download_hint:
      "Vous pouvez toujours télécharger une copie de vos données. Vos e-mails sont déchiffrés uniquement sur cet appareil, donc personne d'autre ne peut lire l'export.",
    suspended_download: "Télécharger vos données",
    suspended_start_appeal: "Faire appel",
    suspended_limited_access:
      "Tant que ce compte est suspendu, vous pouvez faire appel, télécharger vos données ou vous déconnecter.",
    submitting: "Envoi en cours...",
    no_folders_available: "Aucun dossier disponible",
    select_destination_folder: "Sélectionner le dossier de destination",
    snooze_until: "Reporter jusqu'à",
    count_emails: "{{count}} e-mails",
    no_senders_with_multiple_emails: "Aucun expéditeur avec plusieurs e-mails",
    snoozing_emails: "Report en cours...",
    emails_will_reappear: "{{count}} e-mail(s) réapparaîtront {{time}}",
    emails_snoozed: "E-mails reportés",
    signed_out_inactivity:
      "Vous avez été déconnecté après une période d'inactivité pour protéger votre compte. Reconnectez-vous pour continuer.",
    session_expired_sign_in: "Cette session est terminée. Reconnectez-vous pour votre sécurité.",
    press_shortcut_to_send: "Appuyer sur ⌘+Entrée pour envoyer",
    secured_by_aster_mail: "Sécurisé par",
    cc_bcc_label: "Cc/Cci",
    user_agent_label: "Agent utilisateur",
    screen_label: "Écran",
    viewport_label: "Fenêtre",
    platform_label: "Plateforme",
    user_id_label: "ID utilisateur",
    ctrl_click_to_open: "Ctrl+Clic pour ouvrir",
    n_items: "{{ count }} éléments",
    n_items_one: "{{ count }} élément",
    n_images: "{{ count }} images",
    view_blocked_content_details: "Voir les détails du contenu bloqué",
    estimated_delivery: "Livraison estimée",
    tracking_number: "Numéro de suivi",
    track_package: "Suivre le colis",
    shipment_update: "Mise à jour d'expédition",
    auth_fail_banner_title: "Impossible de confirmer l'expéditeur.",
    auth_fail_banner_body:
      "Aster n'a pas pu confirmer que ce message provient de l'adresse affichée, et il est peut-être usurpé. Avant d'ouvrir les liens ou les pièces jointes, vérifiez l'expéditeur par un autre canal. Votre compte n'est pas affecté.",
    not_phishing: "Pas du hameçonnage",
    show_details: "Afficher les détails",
    hide_details: "Masquer les détails",
    n_lines: "{{ count }} lignes",
    n_lines_one: "{{ count }} ligne",
    check_out_aster_mail:
      "Découvrez Aster Mail, une meilleure façon de gérer vos e-mails.",
    share_on_social: "Partager sur les réseaux sociaux",
    copy_invite_link: "Copier le lien d'invitation",
    send_invite_via_email: "Envoyer l'invitation par e-mail",
    continue_label: "Continuer",
    all_done: "Terminé",
    this_contact: "ce contact",
    delete_contacts_confirm:
      "Supprimer ce contact définitivement ? Cette action ne peut pas être annulée.",
    delete_contact_confirm:
      "Supprimer ce contact définitivement ? Cette action ne peut pas être annulée.",
    unlock_vault_to_view: "Déverrouiller votre coffre pour voir les contacts",
    vault_locked: "Coffre verrouillé",
    one_day: "1 jour",
    n_hours: "{{ count }} heures",
    unknown_label: "Inconnu",
    dont_show_warning_again: "Ne plus afficher cet avertissement",
    external_link_warning:
      "Vous êtes sur le point de quitter Aster pour un site externe. N'ouvrez ce lien que si vous faites confiance à la destination.",
    and_word: "et",
    legal_agree_prefix: "En créant un compte, vous acceptez nos",
    delete_confirm_phrase: "supprimer mon compte",
    name_section: "Nom",
    notes_section: "Notes",
    social_section: "Réseaux sociaux",
    address_section: "Adresse",
    birthday_section: "Anniversaire",
    work_section: "Travail",
    phone_section: "Téléphone",
    email_section: "E-mail",
    call: "Appeler",
    selected_count: "{{ count }} sélectionné(s)",
    load_more: "Charger plus",
    no_email_history: "Pas encore d'historique d'e-mails avec ce contact",
    communication_history: "Historique des communications",
    edit_label: "Modifier le libellé",
    edit_folder: "Modifier le dossier",
    ghost_mode_description:
      "Répondez depuis un alias jetable. Votre adresse réelle reste masquée.",
    ghost_mode_title: "Mode fantôme",
    disabled: "Désactivé",
    files_protected_in_transit:
      "Ces fichiers ont été protégés et chiffrés en transit.",
    file_unverified_desc:
      "Aster ne peut pas confirmer que ce fichier est inchangé depuis son importation.",
    files_outside_encrypted_label: "Hors du message chiffré",
    files_outside_encrypted:
      "Ces fichiers ne font pas partie du message chiffré. Ouvrez-les uniquement si vous faites confiance à l'expéditeur.",
    allow_sender: "Ajouter à la liste autorisée",
    remove_from_allowlist_action: "Retirer de la liste autorisée",
    failed_to_allow_sender:
      "Cet expéditeur n'a pas été ajouté à votre liste d'autorisation. Réessayez.",
    account_limit_reached:
      "Vous avez atteint la limite de comptes pour ce réseau. Si cela vous semble anormal, écrivez à hello@aster.me.",
    account_suspended: "Compte suspendu",
    action_undone: "Action annulée",
    add_display_name_placeholder: "Ajouter un nom d'affichage",
    adding_file_would_exceed_limit:
      "L'ajout de « {{name}} » dépasserait la limite de {{size}} pour les pièces jointes. Retirez d'abord un fichier, ou envoyez-le dans un e-mail séparé.",
    advanced_toolbar: "Avancée",
    alias_avatar_removed: "Avatar de l'alias supprimé",
    alias_avatar_updated: "Avatar de l'alias mis à jour",
    alias_avatars_locked:
      "Les avatars personnalisés sont disponibles avec les forfaits payants. Passez à un forfait supérieur pour les activer.",
    alias_display_name_updated: "Nom d'affichage de l'alias mis à jour",
    all_short: "Tout",
    and_n_more: "Et {{count}} de plus...",
    auth_fail_tooltip_dkim:
      "La signature de l'expéditeur est absente ou ne correspond pas, donc Aster ne peut pas confirmer que le message n'a pas été modifié en transit.",
    auth_fail_tooltip_dmarc: "Le message a échoué à la vérification DMARC.",
    auth_fail_tooltip_intro:
      "Ce message a échoué à certaines vérifications d'authentification :",
    auth_fail_tooltip_spf: "Le serveur d'envoi n'est pas autorisé par SPF.",
    back_to_inbox: "Retour à la boîte de réception",
    blocked_items_count: "{{count}} élément(s) bloqué(s)",
    change_alias_avatar: "Modifier la photo de profil",
    click_to_add_value: "Cliquer pour ajouter une valeur",
    contacts_deleted: "{{ count }} contact(s) supprimé(s)",
    contacts_starred: "{{ count }} contact(s) marqué(s) d'une étoile",
    contacts_unstarred: "Étoile retirée de {{ count }} contact(s)",
    conversations_starred_bulk:
      "{{count}} conversation(s) marquée(s) d'une étoile",
    conversations_unstarred_bulk: "Étoile retirée de {{count}} conversation(s)",
    conversations_moved_to_inbox_bulk:
      "{{count}} conversation(s) déplacée(s) vers la boîte de réception",
    conversations_marked_as_not_spam_bulk:
      "{{count}} conversation(s) marquée(s) comme non indésirable(s)",
    bulk_action_partially_applied:
      "{{count}} conversation(s) sur {{total}} mises à jour. Le reste n'a pas changé.",
    bulk_action_truncated:
      "Cette exécution a traité les {{count}} premiers messages. Relancez l'action pour traiter le reste.",
    bulk_action_continues_in_background:
      "Les messages restants sont encore en cours de mise à jour en arrière-plan.",
    custom_fields: "Champs personnalisés",
    device_revoked:
      "Cet appareil a été retiré de votre compte et vous avez été déconnecté. Si ce n'était pas vous, changez immédiatement votre mot de passe sur astermail.org/security.",
    display_name_too_long:
      "Ce nom d'affichage dépasse la limite de longueur. Utilisez un nom plus court.",
    draft_category: "Brouillons",
    edit_display_name: "Modifier le nom d'affichage",
    alias_note_updated: "Note mise à jour",
    alias_websites_updated: "Sites web mis à jour",
    failed_update_alias_websites:
      "Impossible d'enregistrer les sites web. Réessayez.",
    alias_website_invalid:
      "Cela ne ressemble pas à une adresse de site valide. Essayez par exemple example.com.",
    alias_websites_limit_reached:
      "Vous pouvez enregistrer jusqu'à 10 sites web par alias.",
    add_alias_website: "Ajouter un site web",
    add_alias_website_placeholder: "Ajouter un site où vous vous êtes inscrit",
    alias_add_details: "Ajouter des détails",
    alias_websites_count: "{{count}} sites web",
    remove_alias_website: "Supprimer le site web",
    failed_update_alias_note: "Réessayez.",
    alias_note_too_long:
      "Cette note dépasse la limite de longueur. Utilisez une note plus courte.",
    add_alias_note_placeholder: "Ajouter une note",
    edit_alias_note: "Modifier la note",
    failed_save_profile_color:
      "Votre choix de couleur n'a pas été enregistré. Réessayez.",
    failed_to_change_folder_password:
      "Le mot de passe du dossier n'a pas changé. Réessayez. L'ancien mot de passe fonctionne toujours.",
    failed_to_read_named_file:
      'Impossible de lire "{{name}}". Essayez un autre fichier.',
    failed_to_remove_folder_password:
      "Impossible de supprimer le mot de passe du dossier. Réessayez. Le dossier reste verrouillé.",
    failed_to_set_folder_password:
      "Le mot de passe du dossier n'a pas été enregistré. Réessayez. Le contenu du dossier est inchangé.",
    failed_update_alias_avatar:
      "L'avatar de votre alias n'a pas été mis à jour. Réessayez.",
    failed_update_alias_display_name:
      "Votre nom d'affichage n'a pas été mis à jour. Réessayez.",
    file_already_attached: "{{name}} est déjà joint à cet e-mail.",
    metadata_not_removed:
      "Impossible de supprimer les métadonnées masquées de {{names}}. Le fichier a été joint tel quel.",
    file_exceeds_max_size:
      '"{{name}}" dépasse la limite de {{size}} par fichier. Utilisez un fichier plus petit ou partagez plutôt un lien.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" dépasse la limite de {{size}} par fichier de votre offre. Une offre supérieure la porte à {{max_size}}.',
    folder_fallback: "Dossier",
    health_check_failed: "Le diagnostic n'a pas abouti. Réessayez.",
    image_load_failed:
      "Cette image ne s'est pas chargée. Essayez d'actualiser la page.",
    image_processing_failed:
      "Impossible de préparer cette image. Essayez un autre fichier.",
    images_count: "{{count}} images",
    import_n_contacts: "Importer {{count}} contacts",
    import_one_contact: "Importer 1 contact",
    label_fallback: "Étiquette",
    label_system_archive: "Archives",
    label_system_drafts: "Brouillons",
    label_system_inbox: "Boîte de réception",
    label_system_sent: "Envoyés",
    label_system_spam: "Indésirables",
    label_system_trash: "Corbeille",
    marking_as_read_count:
      "Marquage de {{completed}} sur {{total}} comme lu...",
    message_will_be_sent_shortly: "Le message sera envoyé dans un instant",
    more_aliases: "{{count}} alias supplémentaires",
    n_contacts_imported: "{{count}} contacts importés",
    n_contacts_imported_one: "{{count}} contact importé",
    n_more: "+{{count}} de plus",
    n_more_recipients: "+{{count}} de plus",
    no_custom_fields_yet: "Aucun champ personnalisé pour l'instant",
    no_matching_labels: "Aucune étiquette correspondante",
    not_now: "Pas maintenant",
    on_separator: "le",
    onboarding_checklist_domain_heading: "Utiliser un domaine personnalisé",
    onboarding_checklist_domain_badge: "Facultatif",
    onboarding_checklist_domain_get: "Obtenir un domaine personnalisé",
    onboarding_checklist_domain_existing:
      "Utiliser un domaine que vous possédez",
    onboarding_checklist_hide_forever:
      "Masquer définitivement la liste des tutoriels",
    onboarding_checklist_shortcuts: "Raccourcis clavier",
    onboarding_checklist_open: "Afficher la liste des tutoriels",
    onboarding_checklist_close: "Fermer la liste des tutoriels",
    onboarding_checklist_task_done: "Terminé",
    onboarding_checklist_first_email: "Envoyer votre premier e-mail",
    recovery_reminder_title: "Ajoutez un moyen de récupérer votre compte",
    recovery_reminder_body:
      "Aster chiffre votre courrier avec votre mot de passe, donc personne ne peut le réinitialiser à votre place. Ajoutez une adresse de récupération pour garder un accès.",
    recovery_reminder_action: "Ajouter une adresse de récupération",
    recovery_reminder_later: "Plus tard",
    recovery_reminder_dont_show_again: "Ne plus afficher",
    recovery_email_reminder: "Rappel d’e-mail de récupération",
    recovery_email_reminder_description:
      "Affiche un rappel sur vos appareils jusqu’à ce que vous ajoutiez un e-mail de récupération.",
    two_factor_prompt_banner:
      "Protégez votre compte avec l'authentification à deux facteurs.",
    two_factor_prompt_action: "Activer",
    two_factor_prompt_later: "Plus tard",
    recovery_codes_reminder_title: "Enregistrez vos codes de récupération",
    recovery_codes_reminder_body:
      "Aster chiffre votre courrier avec votre mot de passe, donc personne ne peut le réinitialiser à votre place. Les codes de récupération sont le seul moyen de retrouver votre courrier chiffré.",
    recovery_codes_reminder_action: "Obtenir des codes de récupération",
    recovery_codes_low_reminder_title:
      "Il vous reste peu de codes de récupération",
    recovery_codes_low_reminder_body:
      "Chaque code fonctionne une fois et il vous en reste {{count}}. Obtenez de nouveaux codes pour ne pas perdre l'accès.",
    recovery_codes_low_reminder_action: "Obtenir de nouveaux codes",
    recovery_codes_refresh_title: "Obtenez de nouveaux codes de récupération",
    recovery_codes_refresh_body:
      "Vos codes de récupération sont obsolètes. Obtenez de nouveaux codes et conservez-les en lieu sûr. Une fois les nouveaux codes obtenus, les anciens ne fonctionnent plus.",
    recovery_phrase_migrate_title: "Passez aux codes de récupération",
    recovery_phrase_migrate_body:
      "Les phrases de récupération vont disparaître. Obtenez des codes de récupération maintenant pour pouvoir encore récupérer votre compte.",
    recovery_phrase_migrate_action: "Obtenir des codes",
    plan_prompt_title: "Vous êtes sur le forfait gratuit",
    plan_prompt_body:
      "Les forfaits payants ajoutent plus de stockage, des domaines personnalisés et des alias illimités.",
    plan_prompt_action: "Voir les forfaits",
    plan_prompt_dismiss: "Ignorer",
    onboarding_checklist_import_mail: "Importer votre courrier existant",
    onboarding_checklist_install_app: "Installer l'application",
    onboarding_checklist_recovery_method:
      "Configurer une méthode de récupération",
    onboarding_checklist_title: "Premiers pas",
    one_email: "1 e-mail",
    pending_deletion_cancelling: "Annulation en cours...",
    family_2fa_title: "Authentification à deux facteurs requise",
    family_2fa_body:
      "Votre forfait famille exige l'authentification à deux facteurs. Activez-la pour continuer à utiliser ce compte.",
    family_2fa_action: "Activer l'authentification à deux facteurs",
    family_2fa_sign_out: "Se déconnecter",
    pending_deletion_days:
      "La suppression de votre compte est prévue dans {{days}} jours. Annulez la suppression pour conserver votre compte et retrouver l'accès à vos e-mails.",
    pending_deletion_body:
      "Votre compte est programmé pour la suppression. Annulez la suppression pour conserver votre compte et retrouver l'accès à votre courrier.",
    pending_deletion_sign_out: "Se déconnecter",
    pending_deletion_error: "Impossible de restaurer votre compte. Réessayez.",
    pending_deletion_keep: "Conserver mon compte",
    pending_deletion_title: "Suppression du compte en attente",
    permission_denied:
      "Vous n'avez pas l'autorisation d'effectuer cette action. Si cela vous semble anormal, contactez votre administrateur.",
    pin_preferred_sender: "Épingler l'expéditeur préféré",
    press_enter: "Appuyez sur Entrée",
    press_enter_to_view_all: "Appuyez sur Entrée pour tout afficher",
    print_bcc: "Cci :",
    print_cc: "Cc :",
    print_date: "Date :",
    print_email_title: "Impression de l'e-mail",
    print_from: "De :",
    print_no_subject: "(Sans objet)",
    print_to: "À :",
    profile: "Profil",
    recovery_email_removed: "E-mail de récupération supprimé",
    recovery_email_hidden: "Enregistré sur ce compte",
    recovery_email_delivery_description:
      "Pour recevoir les messages de réinitialisation du mot de passe et du compte à cette adresse, Aster Mail doit en conserver une copie lisible sur le serveur.",
    recovery_email_delivery_allow: "Autoriser les e-mails de récupération",
    recovery_email_delivery_allowed:
      "Les e-mails de récupération sont activés pour cette adresse.",
    recovery_email_delivery_failed:
      "Impossible d'activer les e-mails de récupération. Réessayez.",
    recovery_pdf_account: "Compte",
    recovery_pdf_code_used_once:
      "Chaque code ne peut être utilisé qu'une seule fois.",
    recovery_pdf_footer: "Aster Mail - E-mail chiffré de bout en bout",
    recovery_pdf_generated: "Généré le",
    recovery_pdf_important_warning: "Avertissement important",
    recovery_pdf_keep_safe: "Conservez ce document en lieu sûr.",
    recovery_pdf_no_digital: "Ne stockez pas ce document numériquement.",
    recovery_pdf_store_secure: "Rangez ce document dans un endroit sécurisé.",
    recovery_pdf_title: "Codes de récupération",
    recovery_pdf_unrecoverable:
      "Si vous perdez ces codes et votre mot de passe, votre compte ne pourra pas être récupéré.",
    recovery_pdf_used: "Utilisé",
    recovery_pdf_your_codes: "Vos codes de récupération",
    recovery_text_code_used_on: "Code {{ number }} utilisé le : ____________",
    recovery_text_keep_safe: "Conservez ces codes en lieu sûr.",
    recovery_text_mark_used: "Barrez chaque code après utilisation.",
    recovery_text_no_share: "Ne partagez jamais ces codes.",
    recovery_text_store_secure: "Rangez ces codes dans un endroit sécurisé.",
    recovery_text_title: "Codes de récupération",
    recovery_text_unrecoverable:
      "Sans ces codes, votre compte ne peut pas être récupéré.",
    recovery_text_your_codes: "Vos codes",
    remove_alias_avatar: "Supprimer la photo de profil",
    remove_recovery_email: "Supprimer l'e-mail de récupération",
    step_up_description:
      "Pour votre sécurité, confirmez votre mot de passe pour continuer.",
    step_up_error: "Mot de passe ou code de vérification incorrect. Réessayez.",
    step_up_key_needs_browser:
      "L'application de bureau ne peut pas utiliser de clés de sécurité ni de clés d'accès. Pour effectuer cette modification, ouvrez Aster dans votre navigateur.",
    step_up_security_key_hint:
      "Après avoir saisi votre mot de passe, vous devrez vérifier votre identité avec votre clé de sécurité.",
    security_key_add_step_up_hint:
      "Après avoir saisi votre mot de passe, validez avec une clé de sécurité déjà associée à votre compte. Vous ajoutez la nouvelle clé à l'étape suivante.",
    security_key_add_ready:
      "Connectez la clé de sécurité que vous voulez ajouter, puis sélectionnez Continuer.",
    security_key_confirmation_expired:
      "Votre confirmation a expiré. Confirmez à nouveau votre mot de passe pour continuer.",
    security_key_error_canceled:
      "La demande de clé de sécurité a été annulée. Réessayez quand vous êtes prêt.",
    security_key_error_timed_out:
      "La demande de clé de sécurité a expiré. Réessayez et touchez votre clé lorsque votre navigateur vous le demande.",
    security_key_error_already_registered:
      "Cette clé de sécurité est déjà associée à votre compte. Utilisez une autre clé.",
    security_key_error_not_supported:
      "Les clés de sécurité ne sont pas disponibles dans ce navigateur ou sur cette page. Essayez un autre navigateur.",
    security_key_error_needs_pin:
      "Cette clé de sécurité ne peut pas terminer la demande. Si la clé n'a pas de code PIN, configurez-en un, puis réessayez.",
    security_key_error_not_recognized:
      "Aster n'a pas pu valider une clé de sécurité déjà associée à votre compte. Connectez une clé que vous avez déjà ajoutée, pas la nouvelle, puis réessayez.",
    security_key_error_failed:
      "Un problème est survenu avec la clé de sécurité. Réessayez.",
    save_recovery_codes_dialog: "Enregistrer les codes de récupération",
    save_recovery_codes_title: "Codes de récupération",
    scanning_mailbox: "Analyse de la boîte aux lettres...",
    scheduled_category: "Programmé",
    search_failed_try_again:
      "La recherche ne s'est pas terminée. Réessayez dans un instant.",
    search_load_failed_try_again:
      "Impossible de charger vos e-mails pour la recherche. Réessayez. Vos e-mails sont en sécurité.",
    select_label: "Sélectionner une étiquette",
    select_none: "Aucune sélection",
    select_read: "Sélectionner les lus",
    select_starred: "Sélectionner les étoilés",
    select_unread: "Sélectionner les non lus",
    select_unstarred: "Sélectionner les non étoilés",
    sender_invalid: "Expéditeur invalide",
    sender_invalid_desc:
      "Ce message est signé, mais la signature ne correspond pas à l'identité publiée par l'expéditeur. Il a peut-être été modifié ou envoyé par quelqu'un d'autre. Avant d'agir sur une information importante, confirmez-la par un autre moyen.",
    sender_invalid_short: "Signature non concordante",
    sender_no_keys: "Impossible de vérifier l'identité de cet expéditeur",
    sender_no_keys_desc:
      "Impossible de vérifier l'identité de cet expéditeur, donc Aster ne peut pas confirmer que le message vient de lui. Soyez prudent avec tout contenu sensible qu'il contient.",
    sender_unsigned: "Message non signé",
    sender_unsigned_desc:
      "Ce message n'est pas signé, donc Aster ne peut pas confirmer qu'il vient de cet expéditeur. Soyez prudent avec tout contenu sensible qu'il contient.",
    sender_signed: "Signé",
    sender_signed_desc:
      "Ce message est signé avec la clé publiée de l'expéditeur. Aster ne peut pas confirmer que la signature couvre l'objet, le nom de l'expéditeur, les destinataires ou la date.",
    sender_verified: "Expéditeur vérifié",
    sender_verified_desc:
      "L'expéditeur a été vérifié via une signature cryptographique.",
    sending_in_seconds: "Envoi dans {{seconds}} secondes...",
    sending_in_one_second: "Envoi dans 1 seconde...",
    simple_toolbar: "Simple",
    star_selected: "Marquer la sélection d'une étoile",
    stop: "Arrêter",
    switch_to_advanced: "Passer en mode avancé",
    switch_to_simple: "Passer en mode simple",
    time_days_short: "j",
    time_hours_short: "h",
    time_minutes_short: "min",
    time_seconds_short: "s",
    to_recipient: "À",
    trash_empty_failed:
      "Impossible de vider la corbeille. Réessayez dans un instant. Rien n'a été supprimé.",
    uncategorized: "Non catégorisé",
    unknown_error: "Une erreur s'est produite. Réessayez.",
    unknown_merchant: "Marchand inconnu",
    unsaved_changes_title: "Abandonner vos modifications ?",
    unsaved_changes_body:
      "Les informations que vous avez saisies ne sont pas enregistrées. Si vous fermez ce formulaire maintenant, vous les perdrez.",
    unknown_sender: "Expéditeur inconnu",
    unlock_with_biometry: "Déverrouiller avec {{name}}",
    unpin_preferred_sender: "Désépingler l'expéditeur préféré",
    use_biometry_to_unlock: "Utiliser {{name}} pour déverrouiller",
    wkd_encrypted_description: "Ce message a été chiffré via WKD.",
    x_of_y: "{{current}} sur {{total}}",
    yourname_placeholder: "Votre nom",
    or: "ou",
    help: "Aide",
    go_to_inbox: "Aller à la boîte de réception",
    removing: "Suppression...",
    upgrade_tooltip:
      "Obtenez plus de stockage, d’alias et de domaines personnalisés",
    dns_host_leave_blank: "Laisser vide",
    dns_host_provider_hint:
      "{{provider}} utilise ce format pour le champ hôte. Copiez-le exactement tel quel.",
    dns_host_zone_hint:
      "Ce nom d'hôte est relatif à {{zone}}, le domaine où vous gérez vos enregistrements DNS.",
    dns_full_record_name: "Nom complet de l'enregistrement",
    purchase_congrats_title: "Félicitations",
    recipient_key_outdated: "La clé du destinataire est obsolète",
    recipient_key_outdated_desc:
      "La clé publiée de ce destinataire est expirée ou invalide : le message ne peut pas être chiffré de bout en bout. Il sera protégé uniquement pendant le transport.",
    post_quantum_unavailable_title: "Envoyer sans chiffrement post-quantique ?",
    post_quantum_send_anyway: "Envoyer quand même",
    key_trust_change_title: "La clé de chiffrement a changé",
    key_trust_change_message:
      "La clé de chiffrement de {{recipients}} a changé depuis la dernière recherche. Vérifiez la nouvelle empreinte avec le destinataire par un autre canal avant d’envoyer.",
    key_trust_change_detail:
      "{{email}} : avant {{prior}}, maintenant {{current}}.",
    key_trust_unreadable_message:
      "La clé de chiffrement enregistrée de {{recipients}} est illisible sur cet appareil. Vérifiez l’empreinte actuelle avec le destinataire par un autre canal avant d’envoyer.",
    key_trust_unreadable_detail: "{{email}} : maintenant {{current}}.",
    key_trust_own_message:
      "La clé de chiffrement de votre adresse {{recipients}} a changé. Si vous n'avez pas réinitialisé vos clés ni configuré un nouvel appareil, ne faites pas confiance à la nouvelle clé.",
    key_trust_change_confirm: "Faire confiance à la nouvelle clé",
    key_trust_missing_title: "Clé de chiffrement introuvable",
    key_trust_missing_message:
      "Une clé de chiffrement était enregistrée sur cet appareil pour {{recipients}}, mais aucune clé n’est disponible maintenant. Si vous continuez, ce message est envoyé sans chiffrement de bout en bout. Vérifiez avec le destinataire par un autre canal avant d’envoyer.",
    key_trust_missing_detail: "{{email}} : était {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}} : la clé enregistrée est illisible.",
    key_trust_missing_confirm: "Envoyer sans chiffrement",
    key_trust_external_title: "Envoyer sans chiffrement de bout en bout ?",
    key_trust_external_message:
      "Cet appareil possède un enregistrement de chiffrement de bout en bout pour {{recipients}}, mais le serveur signale maintenant une adresse extérieure à Aster. Si vous continuez, ce message est envoyé sans chiffrement de bout en bout et le serveur peut le lire. Vérifiez avec le destinataire par un autre canal avant d’envoyer.",
    key_trust_account_key_detail:
      "{{email}} clé du compte : avant {{prior}}, maintenant {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} clé d'identité : avant {{prior}}, maintenant {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} clé du compte : maintenant {{current}}, jamais confirmée.",
    key_trust_identity_key_new_detail:
      "{{email}} clé d'identité : maintenant {{current}}, jamais confirmée.",
    key_trust_unconfirmed_title: "Clé de chiffrement non confirmée",
    key_trust_unconfirmed_message:
      "Cet appareil n'a pas confirmé la clé de chiffrement de {{recipients}}. Avant de continuer, comparez l'empreinte avec cette personne par un autre moyen.",
    key_trust_unconfirmed_detail:
      "Empreinte actuelle de {{email}} : {{current}}.",
    key_trust_undated_detail:
      "La date de signature de la nouvelle clé de {{email}} ne peut pas être confirmée, mais une clé que vous avez enregistrée auparavant en avait une.",
    key_trust_unconfirmed_confirm: "Faire confiance à la clé",
    post_quantum_downgrade_title:
      "Envoyer sans les clés post-quantiques attendues ?",
    post_quantum_downgrade_message:
      "{{recipients}} publie des clés post-quantiques, mais Aster n’en a trouvé aucune qu’il puisse confirmer pour ce message. Cela peut venir d’un problème de serveur ou d’une altération de la recherche de clés. Pour conserver la protection post-quantique, annulez et réessayez plus tard.",
    post_quantum_unverified_message:
      "Aster n’a pas pu confirmer les clés post-quantiques de {{recipients}} : ce message ne peut utiliser que le chiffrement de bout en bout standard. Réessayez dans un instant ou demandez à cette personne d’ouvrir Aster pour republier ses clés.",
    post_quantum_unavailable_message:
      "{{recipients}} n’a pas encore publié de clés post-quantiques : ce message ne peut utiliser que le chiffrement de bout en bout standard. Demandez à cette personne d’ouvrir Aster ou de mettre à jour son app pour réactiver la protection post-quantique.",
    too_many_attachments:
      "Un e-mail peut contenir {{count}} pièces jointes. Envoyez le reste dans un autre e-mail.",
    more_folders_one: "{{count}} autre dossier",
    more_folders_other: "{{count}} autres dossiers",
    more_labels_one: "{{count}} autre libellé",
    more_labels_other: "{{count}} autres libellés",
    more_aliases_one: "{{count}} autre alias",
    more_aliases_other: "{{count}} autres alias",
    in_x_minutes_one: "Dans {{count}} minute",
    in_x_minutes_other: "Dans {{count}} minutes",
    minutes_remaining_one: "Il reste {{count}} minute",
    minutes_remaining_other: "Il reste {{count}} minutes",
    hours_remaining_one: "Il reste {{count}} heure",
    hours_remaining_other: "Il reste {{count}} heures",
    days_remaining_one: "Il reste {{count}} jour",
    days_remaining_other: "Il reste {{count}} jours",
    weeks_remaining_one: "Il reste {{count}} semaine",
    weeks_remaining_other: "Il reste {{count}} semaines",
    minutes_ago_long_one: "il y a {{count}} minute",
    minutes_ago_long_other: "il y a {{count}} minutes",
    hours_ago_long_one: "il y a {{count}} heure",
    hours_ago_long_other: "il y a {{count}} heures",
    days_ago_long_one: "il y a {{count}} jour",
    days_ago_long_other: "il y a {{count}} jours",
    weeks_ago_long_one: "il y a {{count}} semaine",
    weeks_ago_long_other: "il y a {{count}} semaines",
    months_ago_long_one: "il y a {{count}} mois",
    months_ago_long_other: "il y a {{count}} mois",
    emails_marked_as_read_one: "{{count}} e-mail marqué comme lu",
    emails_marked_as_read_other: "{{count}} e-mails marqués comme lus",
    emails_archived_one: "{{count}} e-mail archivé",
    emails_archived_other: "{{count}} e-mails archivés",
    emails_moved_to_trash_one: "{{count}} e-mail déplacé vers la corbeille",
    emails_moved_to_trash_other: "{{count}} e-mails déplacés vers la corbeille",
    emails_starred_one: "{{count}} e-mail marqué d'une étoile",
    emails_starred_other: "{{count}} e-mails marqués d'une étoile",
    emails_unstarred_one: "{{count}} e-mail sans étoile",
    emails_unstarred_other: "{{count}} e-mails sans étoile",
    emails_permanently_deleted_one: "{{count}} e-mail supprimé définitivement",
    emails_permanently_deleted_other:
      "{{count}} e-mails supprimés définitivement",
    emails_snoozed_until_one: "{{count}} e-mail reporté jusqu'à {{time}}",
    emails_snoozed_until_other: "{{count}} e-mails reportés jusqu'à {{time}}",
    emails_added_to_folder_one: "{{count}} e-mail ajouté à {{folder}}",
    emails_added_to_folder_other: "{{count}} e-mails ajoutés à {{folder}}",
    emails_will_reappear_one: "{{count}} e-mail réapparaîtra {{time}}",
    emails_will_reappear_other: "{{count}} e-mails réapparaîtront {{time}}",
    drafts_deleted_one: "{{count}} brouillon supprimé définitivement",
    drafts_deleted_other: "{{count}} brouillons supprimés définitivement",
    spam_emails_moved_to_trash_one:
      "{{count}} e-mail indésirable déplacé vers la corbeille",
    spam_emails_moved_to_trash_other:
      "{{count}} e-mails indésirables déplacés vers la corbeille",
    spam_emails_permanently_deleted_one:
      "{{count}} e-mail indésirable supprimé définitivement",
    spam_emails_permanently_deleted_other:
      "{{count}} e-mails indésirables supprimés définitivement",
    newsletters_archived_one: "{{count}} newsletter archivée",
    newsletters_archived_other: "{{count}} newsletters archivées",
    conversations_marked_as_spam_bulk_one:
      "{{count}} conversation marquée comme indésirable",
    conversations_restored_bulk_one: "{{count}} conversation restaurée",
    conversations_snoozed_bulk_one: "{{count}} conversation reportée",
    conversations_marked_as_read_bulk_one:
      "{{count}} conversation marquée comme lue",
    conversations_marked_as_unread_bulk_one:
      "{{count}} conversation marquée comme non lue",
    conversations_starred_bulk_one:
      "{{count}} conversation marquée d'une étoile",
    conversations_unstarred_bulk_one: "{{count}} conversation sans étoile",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} conversation déplacée vers la boîte de réception",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} conversation marquée comme légitime",
    conversations_removed_from_folder_one:
      "{{count}} conversation retirée de {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} conversation déplacée vers {{folder}}",
    conversations_removed_label_one:
      "{{count}} conversation : libellé {{label}} retiré",
    conversations_added_label_one:
      "{{count}} conversation : libellé {{label}} ajouté",
    conversations_marked_as_spam_bulk_other:
      "{{count}} conversations marquées comme indésirables",
    conversations_restored_bulk_other: "{{count}} conversations restaurées",
    conversations_snoozed_bulk_other: "{{count}} conversations reportées",
    conversations_marked_as_read_bulk_other:
      "{{count}} conversations marquées comme lues",
    conversations_marked_as_unread_bulk_other:
      "{{count}} conversations marquées comme non lues",
    conversations_starred_bulk_other:
      "{{count}} conversations marquées d'une étoile",
    conversations_unstarred_bulk_other: "{{count}} conversations sans étoile",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} conversations déplacées vers la boîte de réception",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} conversations marquées comme légitimes",
    conversations_removed_from_folder_other:
      "{{count}} conversations retirées de {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} conversations déplacées vers {{folder}}",
    conversations_removed_label_other:
      "{{count}} conversations : libellé {{label}} retiré",
    conversations_added_label_other:
      "{{count}} conversations : libellé {{label}} ajouté",
    contacts_deleted_one: "{{count}} contact supprimé",
    contacts_deleted_other: "{{count}} contacts supprimés",
    contacts_starred_one: "{{count}} contact marqué d'une étoile",
    contacts_starred_other: "{{count}} contacts marqués d'une étoile",
    contacts_unstarred_one: "Étoile retirée de {{count}} contact",
    contacts_unstarred_other: "Étoile retirée de {{count}} contacts",
    taps_to_developer_mode_one: "{{count}} appui avant le mode développeur",
    taps_to_developer_mode_other: "{{count}} appuis avant le mode développeur",
    delete_contacts_confirmation_one:
      "Supprimer {{count}} contact ? Cette action est irréversible.",
    delete_contacts_confirmation_other:
      "Supprimer {{count}} contacts ? Cette action est irréversible.",
    sender_count_one: "{{count}} expéditeur",
    sender_count_other: "{{count}} expéditeurs",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    file_count_one: "{{count}} fichier",
    file_count_other: "{{count}} fichiers",
    emails_from_senders_archived_one: "{{count}} e-mail archivé de {{senders}}",
    emails_from_senders_archived_other:
      "{{count}} e-mails archivés de {{senders}}",
    emails_from_senders_deleted_one: "{{count}} e-mail supprimé de {{senders}}",
    emails_from_senders_deleted_other:
      "{{count}} e-mails supprimés de {{senders}}",
    app_lock_attempts_remaining_one: "{{count}} tentative restante",
    app_lock_attempts_remaining_other: "{{count}} tentatives restantes",
    sender_count: "{{count}} expéditeurs",
    email_count: "{{count}} e-mails",
    file_count: "{{count}} fichiers",
    images_count_one: "{{count}} image",
    images_count_other: "{{count}} images",
    contact_count: "{{count}} contacts",
    tray_show: "Afficher Aster Mail",
    tray_quit: "Quitter",
    tray_troubleshooting: "Problèmes d'affichage (fenêtre vide ou noire)",
    tray_compat_on:
      "Utiliser le mode de compatibilité et redémarrer (reste actif)",
    tray_compat_off:
      "Utiliser l'accélération matérielle et redémarrer (par défaut)",
    tray_display_reset: "Vider le cache d'affichage et redémarrer",
    push_new_message: "Vous avez un nouveau message",
    new_reaction_body: "Vous avez une nouvelle réaction",
    too_many_recipients_in_field:
      "Chaque champ À, Cc et Cci peut contenir jusqu'à {{max}} adresses. Pour envoyer ce message, déplacez certaines adresses vers un second message.",
    too_many_recipients_in_message:
      "Un message peut contenir jusqu'à {{max}} adresses dans les champs À, Cc et Cci. Répartissez la liste en messages plus petits.",
    credit_balance_changed:
      "Votre solde de crédits a changé pendant que le paiement était ouvert. Fermez le paiement et recommencez pour appliquer les crédits dont vous disposez maintenant.",
    compose_to_selection: "Écrire à la sélection",
    contact_encryption_info:
      "Quand un contact publie une clé publique vérifiée, Aster chiffre automatiquement les messages que vous lui envoyez.",
    contacts_in_trash_notice:
      "Les contacts placés dans la corbeille sont supprimés définitivement au bout de 30 jours.",
    delete_group_confirmation:
      "Supprimer « {{name}} » retire le groupe. Les contacts qu’il contient restent dans votre carnet d’adresses.",
    discard_new_contact_message:
      "Le contact que vous avez commencé n’est pas encore enregistré. Si vous ouvrez un autre contact maintenant, vous le perdez.",
    export_selection_vcf: "Exporter en vCard",
    export_selection_csv: "Exporter en CSV",
    export_selection: "Exporter la sélection",
    failed_to_move_to_trash:
      "Impossible de déplacer le contact vers la corbeille.",
    group_empty_hint:
      "Pour remplir ce groupe, sélectionnez des contacts dans l’onglet Contacts, puis choisissez Ajouter au groupe.",
    group_modal_description:
      "Créez des groupes pour écrire à plusieurs contacts à la fois.",
    merge_contacts_hint:
      "Choisissez les informations à garder. Les autres contacts passent à la corbeille.",
    no_contact_details:
      "Ce contact n’a pas encore d’informations. Choisissez Modifier pour en ajouter.",
    share_contact_via_email: "Joindre à un nouvel e-mail",
    share_contact_device: "Partager avec une autre app",
    biometry_fingerprint: "l'empreinte digitale",
    biometry_face_recognition: "la reconnaissance faciale",
    biometry_iris: "l'iris",
    biometry_generic: "la biométrie",
    share_via: "Partager via",
    zip_archive: "Archive ZIP",
  },
  settings: {
    referral_load_failed:
      "Impossible de charger les détails de votre invitation.",
    sandbox_off_by_setting_notice:
      "Cette fenêtre s'exécute sans son bac à sable, car une variable d'environnement l'a désactivé.",
    sandbox_off_notice:
      "Cette fenêtre s'exécute sans son bac à sable. Pour l'activer, installez bubblewrap, puis redémarrez Aster Mail.",
    bill_thanks_title: "Merci de soutenir Aster",
    bill_thanks_body:
      "Votre soutien aide une petite équipe à continuer de construire Aster.",
    bill_thanks_free_title: "Merci d'utiliser Aster",
    bill_thanks_free_body:
      "Une petite équipe construit Aster avec soin. Passez à un forfait supérieur dès que vous avez besoin de plus de stockage, d'alias ou de domaines personnalisés.",
    bill_attachments: "Pièces jointes",
    bill_dedicated_support: "Assistance dédiée",
    bill_early_access: "Accès anticipé aux nouvelles fonctionnalités",
    bill_encrypted_export: "Export chiffré",
    bill_external_accounts: "Comptes externes",
    bill_key_rotation: "Rotation des clés",
    bill_members: "Membres",
    bill_priority_support: "Assistance prioritaire",
    bill_protected_folders: "Dossiers protégés",
    bill_receipt_tracking: "Suivi des reçus",
    bill_shared_aliases: "Alias partagés",
    bill_shared_storage: "Stockage partagé",
    bill_tracker_protection: "Protection contre les traqueurs",
    bill_action_required: "Action requise",
    bill_add_funds: "Ajouter des fonds",
    bill_add_funds_body:
      "Le crédit règle les renouvellements et les options avant tout prélèvement sur votre carte.",
    bill_add_more_storage: "Ajouter du stockage",
    bill_aliases: "Alias",
    bill_all_good: "Tout va bien",
    bill_almost_at_limit: "Limite presque atteinte",
    bill_almost_full: "Presque plein",
    bill_billed_monthly: "Facturé chaque mois. Annulable à tout moment.",
    bill_billed_yearly: "{{total}} facturés une fois par an",
    bill_bonus: "+{{amount}} de bonus",
    bill_buy: "Acheter",
    bill_cancels_on: "Prend fin le {{date}}",
    bill_compare_plans: "Comparer les formules",
    bill_credits: "Crédit",
    bill_current_plan: "Formule actuelle",
    bill_custom_domains: "Domaines personnalisés",
    bill_family: "Famille",
    bill_history: "Historique de facturation",
    bill_individual: "Individuel",
    bill_limit_reached: "Limite atteinte",
    bill_manage_plan: "Gérer la formule",
    bill_of: "{{used}} sur {{limit}}",
    bill_paid_until_crypto: "Payé jusqu'au {{date}}",
    bill_pay_monthly: "Payer chaque mois",
    bill_pay_with_card: "Payer par carte",
    bill_pay_with_crypto: "Payer en crypto",
    bill_pay_yearly: "Payer chaque année",
    bill_payment: "Moyen de paiement",
    bill_payment_subtitle: "Cartes et informations de facturation",
    bill_plans: "Formules",
    bill_recent_transactions: "Transactions récentes",
    bill_recommended: "Recommandé",
    bill_renew_with_crypto: "Renouveler en crypto",
    bill_renews_on: "Renouvellement le {{date}}",
    bill_save_percent: "Économisez {{percent}} %",
    bill_status_active: "Actif",
    bill_status_canceled: "Annulé",
    bill_status_ends: "Fin le {{date}}",
    bill_status_payment_needed: "Paiement requis",
    bill_top_up: "Recharger",
    bill_top_ups_unavailable:
      "Les recharges ne sont pas disponibles pour le moment.",
    bill_up_to: "Jusqu'à {{count}}",
    bill_update_payment: "Mettre à jour",
    bill_upgrade: "Passer à une formule supérieure",
    bill_use_credits_renewals: "Utiliser le crédit pour les renouvellements",
    bill_use_credits_renewals_body:
      "Votre solde est utilisé avant tout prélèvement sur votre carte.",
    alias_sent_mail_label: "Messages envoyés",
    alias_sent_mail_desc:
      "Consultez les messages que vous avez envoyés depuis cette adresse.",
    account_enabled_tooltip: "Ce compte est en cours de synchronisation.",
    account_pause_tooltip: "Suspendre la synchronisation",
    account_resume_tooltip: "Reprendre la synchronisation",
    app_password_create_link: "Créer un mot de passe d’application",
    app_password_required: "Mot de passe d’application requis",
    edit_account_tooltip: "Modifier le compte",
    gmail_sync_continue: "Continuer",
    gmail_sync_open_google: "Ouvrir les réglages du compte",
    gmail_sync_setup_button: "Voir le guide",
    gmail_sync_step_4:
      "Saisissez votre adresse e-mail et collez le mot de passe d’application dans Aster.",
    gmail_sync_title: "Créer un mot de passe d’application",
    gmail_wizard_password_label: "Mot de passe d’application",
    gmail_wizard_progress: "Étape {{current}} sur {{total}}",
    gmail_wizard_reveal_password: "Afficher le mot de passe d’application",
    gmail_wizard_step_1_action: "Ouvrir la validation en deux étapes",
    gmail_wizard_step_2_title: "Créez un mot de passe d’application",
    gmail_wizard_step_3_title: "Rendez tous vos messages disponibles",
    gmail_wizard_step_4_title: "Saisissez votre adresse e-mail",
    last_sync_tooltip: "Date de la dernière synchronisation de ce compte",
    not_synced_tooltip: "Ce compte n’a pas encore été synchronisé.",
    show_reply_buttons: "Afficher les boutons de réponse",
    show_reply_buttons_description:
      "Affiche les boutons Répondre et Transférer sous chaque message. Vous pouvez toujours répondre depuis le menu du message ou avec les raccourcis clavier.",
    show_inbox_footer: "Afficher le pied de la liste des e-mails",
    show_inbox_footer_description:
      "Affiche l’utilisation du stockage, les liens légaux et l’activité récente des appareils sous votre liste d’e-mails.",
    show_side_panel: "Afficher le panneau latéral",
    sync_now_tooltip: "Synchroniser maintenant",
    purge_locked_folder_on_delete: "Purger le contenu des dossiers protégés",
    purge_locked_folder_on_delete_description:
      "Présélectionne la destruction définitive des messages lorsque vous supprimez un dossier protégé par mot de passe",
    settings_view_mode: "Affichage des paramètres",
    settings_view_mode_description:
      "Ouvrir les paramètres en pleine page ou en fenêtre contextuelle",
    quick_settings: "Paramètres",
    see_all_settings: "Voir tous les paramètres",
    quick_inbox_list: "Liste de la boîte de réception",
    quick_layout: "Disposition",
    quick_pane_hidden: "Masqué",
    quick_more_appearance: "Plus de thèmes",
    quick_preview_text: "Texte d'aperçu",
    quick_sender_pictures: "Photos des expéditeurs",
    quick_inbox_categories: "Catégories de la boîte de réception",
    quick_manage_categories: "Gérer les catégories",
    quick_categories_turned_on: "Catégories de la boîte de réception activées",
    quick_categories_turned_off:
      "Catégories de la boîte de réception désactivées",
    sender_pictures: "Photos des expéditeurs",
    date_headers: "En-têtes de groupe",
    date_headers_description:
      "Regroupe les e-mails sous des en-têtes comme Aujourd'hui et La semaine dernière ou, en cas de tri par expéditeur, sous chaque expéditeur. Chaque en-tête peut réduire son groupe.",
    sender_pictures_description:
      "Affiche la photo ou les initiales de l'expéditeur à côté de chaque message de votre boîte de réception.",
    sender_logos: "Logos des entreprises",
    sender_logos_description:
      "Affiche les logos des entreprises qui vous écrivent. Aster Mail récupère chaque logo via son serveur à partir du domaine de l'expéditeur.",
    fam_welcome_step1_title: "Bienvenue dans votre forfait famille",
    fam_welcome_step1_desc:
      "Chaque membre de votre famille dispose de sa propre boîte de réception privée et chiffrée, séparée de la vôtre.",
    fam_welcome_step1_point1:
      "Chaque membre reçoit sa propre adresse @{{domain}}",
    fam_welcome_step1_point2:
      "Les membres ne peuvent pas voir les e-mails des autres",
    fam_welcome_step1_point3:
      "Chiffrement post-quantique entre les comptes Aster",
    fam_welcome_step2_title: "Un seul espace de stockage, sous votre contrôle",
    fam_welcome_step2_desc:
      "Votre forfait inclut un espace de stockage partagé. Décidez de la part de chaque membre et ajustez-la à tout moment.",
    fam_welcome_step2_point1:
      "Attribuez du stockage à chaque membre lors de son invitation",
    fam_welcome_step2_point2:
      "Déplacez le stockage entre les membres avec un curseur",
    fam_welcome_step2_point3:
      "Les membres ne voient que leur propre utilisation, rien d'autre",
    fam_welcome_step3_title: "La sécurité pour toute la famille",
    fam_welcome_step3_desc:
      "Définissez des règles qui s'appliquent à chaque membre : imposez la 2FA, limitez les sessions et contrôlez l'accès.",
    fam_welcome_step3_point1:
      "Exigez l'authentification à deux facteurs pour tous les membres",
    fam_welcome_step3_point2:
      "Définissez des délais de session et des limites d'appareils pour tous",
    fam_welcome_step3_point3:
      "Consultez les journaux d'activité et la conformité en un coup d'œil",
    fam_welcome_summary: "{{count}} membres, {{storage}}",
    fam_welcome_setup: "Configurer la famille",
    fam_welcome_step_aria: "Étape {{number}} : {{title}}",
    account_recovery_title: "Récupération du compte",
    account_recovery_desc:
      "Les méthodes qui vous permettent de retrouver l'accès à votre compte et de déverrouiller vos données chiffrées si vous oubliez votre mot de passe.",
    recovery_status_protected: "Restauration complète protégée",
    recovery_status_protected_desc:
      "Vous disposez d'une méthode de récupération des données. Si vous oubliez votre mot de passe, vous ne perdrez pas vos e-mails chiffrés.",
    recovery_status_at_risk:
      "À risque : aucune méthode de récupération hors ligne",
    recovery_status_at_risk_desc:
      "Sans codes de récupération, oublier votre mot de passe verrouille définitivement vos e-mails chiffrés.",
    recovery_codes_row: "Codes de récupération",
    recovery_codes_row_desc:
      "Codes à usage unique qui restaurent votre compte et toutes vos données chiffrées.",
    recovery_codes_generate: "Obtenir des codes",
    recovery_codes_regenerate: "Obtenir de nouveaux codes",
    recovery_codes_regenerate_warning:
      "Vos codes actuels cessent de fonctionner dès que vous en obtenez de nouveaux.",
    recovery_codes_show: "Afficher les codes",
    recovery_codes_get_new_title: "Obtenir de nouveaux codes de récupération ?",
    recovery_codes_confirm_title: "Confirmez votre identité",
    recovery_codes_confirm_desc:
      "Saisissez votre mot de passe pour voir vos codes de récupération.",
    recovery_codes_title: "Vos codes de récupération",
    recovery_codes_status:
      "Créés le {{date}}. Il en reste {{remaining}} sur {{total}}.",
    recovery_codes_short_notice:
      "Vos codes de récupération utilisent un ancien format, plus court. Ils fonctionnent toujours. Pour une meilleure protection, obtenez de nouveaux codes quand cela vous convient.",
    recovery_codes_mismatch_notice:
      "Vos codes de récupération enregistrés ne correspondent pas à ce compte, la sauvegarde de récupération ne peut donc pas être mise à jour. Pour y remédier, obtenez de nouveaux codes. Rien ne change d'ici là.",
    recovery_codes_unconfirmed_notice:
      "Vos nouveaux codes de récupération ne sont pas confirmés. Ne vous fiez donc à aucune copie enregistrée. Obtenez de nouveaux codes et saisissez votre mot de passe pour terminer.",
    recovery_codes_low:
      "Il vous reste peu de codes de récupération. Obtenez de nouveaux codes pour ne pas perdre l'accès.",
    recovery_codes_used: "Utilisé",
    recovery_codes_unavailable:
      "Vos codes ne sont pas enregistrés sur cet appareil. Obtenez de nouveaux codes pour les voir.",
    recovery_method_active: "Actif",
    recovery_method_not_set: "Non défini",
    recovery_codes_saved_confirm:
      "Enregistrez les nouveaux codes avant de fermer. Ils ne sont affichés qu'une seule fois.",
    recovery_codes_saved_checkbox:
      "J'ai enregistré mes codes de récupération en lieu sûr.",
    recovery_codes_backup_ahead:
      "Vos codes de récupération n'ont pas pu être enregistrés, car cet appareil possède une sauvegarde de récupération plus récente que celle du serveur. Contactez l'assistance.",
    recovery_codes_archived_pending:
      "Vos codes de récupération n'ont pas pu être enregistrés, car d'anciennes clés de votre compte ont changé pendant l'enregistrement. Réessayez.",
    recovery_codes_archived_rate_limited:
      "Votre compte a atteint la limite de tentatives avec des codes de récupération. Attendez 30 minutes, puis réessayez.",
    recovery_codes_archived_kept:
      "Vos codes de récupération actuels ne peuvent pas ouvrir certaines anciennes clés de votre compte. Pour conserver l'accès à vos anciens e-mails, restaurez ces clés avec les codes que vous avez enregistrés auparavant, puis créez de nouveaux codes.",
    recovery_codes_save_failed:
      "Vos codes de récupération n'ont pas pu être enregistrés sur le serveur. Réessayez.",
    recovery_codes_required_save_desc:
      "Enregistrez ces nouveaux codes en lieu sûr. Ils ne fonctionnent qu'une fois votre mot de passe confirmé à l'étape suivante. D'ici là, vos codes actuels restent valables.",
    recovery_codes_required_verify_desc:
      "Pour commencer à utiliser vos nouveaux codes, saisissez votre mot de passe. Vos anciens codes cessent ensuite de fonctionner.",
    recovery_codes_required_action: "Remplacer les codes",
    recovery_codes_required_done:
      "Vos nouveaux codes de récupération sont actifs.",
    recovery_codes_already_replaced:
      "Vos codes de récupération ont déjà été remplacés sur un autre appareil.",
    legacy_phrase_row: "Phrase de récupération (ancienne)",
    legacy_phrase_row_desc:
      "Votre phrase de récupération existante reste valide. Les codes de récupération la remplacent désormais.",
    recovery_email_row_moved_hint:
      "Les paramètres de l'e-mail de récupération ont été déplacés vers Sécurité > Récupération du compte",
    phrase_wrap_save_failed:
      "Votre phrase de récupération n'a pas pu être enregistrée sur le serveur. Réessayez.",
    smtp_tokens: "SMTP, IMAP, POP3 et JMAP",
    smtp_tokens_description:
      "Connectez n'importe quel client ou application de messagerie. Utilisez l'application Aster Bridge ci-dessus pour un accès complet en IMAP, POP3, SMTP et JMAP (vos e-mails sont déchiffrés sur votre appareil), ou générez ci-dessous un identifiant SMTP d'envoi seul pour les applications et scripts qui doivent uniquement envoyer depuis vos adresses de domaine personnalisé vérifiées.",
    smtp_tokens_popover_description:
      "Un jeton SMTP est un mot de passe en envoi seul lié à l'une de vos adresses de domaine personnalisé vérifiées. Utilisez-le pour envoyer des messages depuis des systèmes automatisés, des scripts ou des services tiers via le protocole SMTP standard.",
    smtp_tokens_empty: "Aucun jeton SMTP pour le moment.",
    smtp_tokens_upgrade_title: "Envoyez depuis vos propres applications",
    smtp_tokens_upgrade_description:
      "Générez des identifiants SMTP en envoi seul pour vos domaines personnalisés vérifiés. Disponible avec Star et au-delà.",
    smtp_tokens_upgrade_cta: "Passer à Star",
    smtp_tokens_no_domain_title:
      "Ajoutez d'abord un domaine personnalisé vérifié",
    smtp_tokens_no_domain_description:
      "Les jetons SMTP ne peuvent être liés qu'à une adresse de domaine personnalisé vérifiée. Ajoutez et vérifiez un domaine personnalisé pour commencer.",
    smtp_tokens_add_domain_cta: "Ajouter un domaine personnalisé",
    smtp_token_generate: "Générer un jeton",
    smtp_token_create_title: "Générer un jeton SMTP",
    smtp_token_create_description:
      "Nommez ce jeton et choisissez l'adresse vérifiée depuis laquelle il peut envoyer des messages.",
    smtp_token_name_label: "Nom",
    smtp_token_name_placeholder: "ex. Expéditeur de newsletter",
    smtp_token_address_label: "Envoyer depuis",
    smtp_token_address_hint:
      "Les messages envoyés avec ce jeton sembleront provenir de cette adresse.",
    smtp_token_create_failed: "Impossible de créer le jeton. Réessayez.",
    smtp_token_error_forbidden:
      "Impossible de créer un jeton pour cette adresse. Vérifiez que votre forfait inclut les jetons SMTP, que vous n'avez pas atteint votre limite de jetons, que l'adresse est activée et que son domaine est vérifié.",
    smtp_token_error_plan_required:
      "Les jetons SMTP nécessitent un forfait payant. Pour créer un jeton, mettez à niveau votre forfait.",
    smtp_token_error_limit_reached:
      "Vous avez atteint votre limite de jetons. Pour en créer un autre, révoquez un jeton que vous n'utilisez plus.",
    smtp_token_error_unavailable:
      "Les jetons SMTP ne sont pas disponibles pour ce compte. Si vous avez besoin d'aide, contactez l'assistance.",
    smtp_token_error_address_disabled:
      "Cette adresse est désactivée. Pour créer un jeton pour cette adresse, activez-la d'abord.",
    smtp_token_error_address_unverified:
      "Cette adresse ne peut pas être utilisée avec des jetons SMTP. Vérifiez qu'elle appartient à un domaine personnalisé actif et vérifié.",
    smtp_token_error_conflict:
      "Un jeton actif existe déjà pour cette adresse. Révoquez-le d'abord pour en générer un nouveau.",
    smtp_token_ready_title: "Jeton créé",
    smtp_token_ready_description:
      "Copiez ces paramètres dans votre client de messagerie ou votre application dès maintenant. Le mot de passe n'est affiché qu'une seule fois et ne pourra pas être récupéré ultérieurement.",
    smtp_token_host: "Hôte",
    smtp_token_port: "Port",
    smtp_token_security: "Sécurité",
    smtp_token_username: "Nom d'utilisateur",
    smtp_token_password: "Mot de passe",
    smtp_token_copy_all: "Tout copier",
    smtp_token_last_used: "Dernière utilisation",
    smtp_token_never_used: "Jamais",
    smtp_token_details_title: "Détails de configuration",
    smtp_token_details_description:
      "Utilisez ces réglages pour connecter votre client de messagerie ou votre app.",
    smtp_token_password_hidden: "Masqué",
    smtp_token_password_hidden_note:
      "Le mot de passe n'apparaît qu'une seule fois, lorsque vous générez le jeton, et ne peut plus être affiché ensuite. Si vous ne l'avez plus, révoquez ce jeton et générez-en un nouveau.",
    smtp_token_rename_title: "Renommer le jeton",
    smtp_token_rename_description:
      "Renommer le jeton ne modifie ni le mot de passe ni les réglages de vos apps.",
    smtp_token_renamed_toast: "Jeton renommé",
    smtp_token_rename_failed: "Impossible de renommer le jeton. Réessayez.",
    smtp_token_rename_unavailable:
      "Le renommage n'est pas encore disponible. Réessayez plus tard.",
    smtp_token_rename_invalid: "Saisissez un nom de 64 caractères maximum.",
    smtp_token_revoke_title: "Révoquer le jeton ?",
    smtp_token_revoke_message:
      "Cette action révoquera définitivement {{ name }}. Toute application l'utilisant ne pourra plus envoyer de messages.",
    smtp_token_revoked_toast: "Jeton SMTP révoqué",
    smtp_token_revoke_failed_toast:
      "Impossible de révoquer le jeton SMTP. Réessayez.",
    smtp_token_not_e2e_title:
      "Les messages envoyés avec des jetons SMTP ne sont pas chiffrés de bout en bout",
    smtp_token_not_e2e_body:
      "Les e-mails envoyés via un jeton SMTP sont protégés par TLS en transit et stockés avec un chiffrement à accès zéro sur nos serveurs, mais ils ne sont pas chiffrés de bout en bout. Aster ne peut pas appliquer le chiffrement de bout en bout aux messages provenant de l'extérieur des applications Aster. N'utilisez les jetons SMTP que pour des messages automatisés ou transactionnels où le chiffrement de bout en bout n'est pas requis.",
    fam_org_sec_member_notice:
      "Ces règles de sécurité sont définies par le propriétaire du plan et s'appliquent à votre compte.",
    fam_org_sec_saved: "Paramètres de sécurité mis à jour",
    fam_org_sec_unsaved: "Vous avez des modifications non enregistrées",
    fam_org_sec_discard: "Ignorer",
    fam_org_sec_apply: "Appliquer les modifications",
    fam_org_sec_confirm_title: "Appliquer les paramètres de sécurité ?",
    fam_org_sec_confirm_desc:
      "Ces modifications s'appliqueront immédiatement à tous les membres.",
    fam_org_sec_confirm_on: "Activé",
    fam_org_sec_confirm_off: "Désactivé",
    fam_org_sec_confirm_cancel: "Annuler",
    fam_org_sec_confirm_apply: "Appliquer",
    fam_org_event_group_member_added: "Membre ajouté au groupe",
    fam_org_event_group_member_removed: "Membre retiré du groupe",
    fam_org_captcha_required:
      "Pour envoyer une invitation, complétez le captcha.",
    fam_org_left_title: "Vous avez quitté le plan familial",
    fam_org_left_desc:
      "Votre compte reste actif. Vous pouvez rejoindre à tout moment avec une nouvelle invitation.",
    fam_org_invite_summary:
      "Ce membre reçoit {{member}}. Il restera {{free}} sur votre pool familial de {{pool}} pour les autres.",
    fam_org_invite_summary_over:
      "{{member}} dépasse la capacité de votre pool familial. Seulement {{avail}} disponible ; choisissez une valeur plus petite.",
    fam_org_action_failed: "Une erreur est survenue. Réessayez.",
    fam_org_invite_exists:
      "Une invitation est déjà en attente pour cette adresse e-mail.",
    plan_desc_ghost_aliases:
      "Envoyez depuis une adresse aléatoire qui masque votre identité",
    plan_desc_advanced_aliases:
      "Avatars, épinglage d'expéditeurs et règles par alias",
    plan_desc_catch_all:
      "Recevez les messages envoyés à n'importe quelle adresse de votre domaine",
    plan_desc_apps:
      "Connectez n'importe quelle app de messagerie via Aster Bridge",
    plan_desc_vanguard:
      "Protection renforcée contre l'hameçonnage et les traqueurs",
    plan_desc_smart_folders: "Des dossiers qui se remplissent selon vos règles",
    plan_desc_folder_lock:
      "Verrouillez vos dossiers privés avec un second mot de passe",
    plan_desc_external_accounts: "Consultez vos autres boîtes mail dans Aster",
    plan_desc_alias_directory:
      "De nouveaux alias se créent à l'arrivée des messages",
    plan_desc_multi_accounts:
      "Restez connecté à plusieurs comptes en même temps",
    plan_desc_instant_alias_delete:
      "Supprimez des alias sans attendre 30 jours",
    plan_desc_encrypted_exports:
      "Téléchargez votre courrier dans une archive chiffrée",
    plan_desc_support_dedicated:
      "Chat en direct avec un contact qui connaît votre compte",
    plan_desc_early_access: "Essayez les nouveautés avant tout le monde",
    plan_feat_storage_50: "50 Go de stockage chiffré",
    plan_feat_storage_500: "500 Go de stockage chiffré",
    plan_feat_storage_5tb: "5 To de stockage chiffré",
    plan_feat_aliases_15: "15 alias e-mail",
    plan_feat_aliases_unlimited: "Illimité alias e-mail",
    plan_feat_domains_5: "5 domaines personnalisés",
    plan_feat_domains_30: "30 domaines personnalisés",
    plan_feat_domains_unlimited: "Illimité domaines personnalisés",
    plan_feat_attachments_50: "50 Mo de pièces jointes",
    plan_feat_attachments_100: "100 Mo de pièces jointes",
    plan_feat_attachments_250: "250 Mo de pièces jointes",
    plan_feat_mail_rules_unlimited: "Illimité règles de courrier",
    plan_feat_e2ee: "Chiffrement de bout en bout",
    plan_feat_zero_knowledge: "Architecture zéro accès",
    plan_feat_tracker: "Blocage des traqueurs et des images distantes",
    plan_feat_advanced_aliases: "Alias avancés",
    plan_feat_catch_all: "Adresse e-mail attrape-tout",
    plan_feat_auto_forward: "Transfert automatique et réponse d'absence",
    plan_feat_priority_support: "Support prioritaire",
    plan_feat_imap_smtp:
      "Utilisez votre app de messagerie préférée (via Aster Bridge)",
    plan_feat_folder_lock: "Verrouillage de dossier",
    plan_feat_smart_folders: "Dossiers intelligents",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Accusés de lecture",
    fam_org_invite_pool_title: "Espace de stockage familial",
    fam_org_invite_alloc: "Alloué",
    fam_org_invite_this_member: "Ce membre",
    fam_org_invite_available: "Disponible",
    fam_org_invite_over: "Dépasse la limite du pool",
    app_lock_attempts_remaining: "{{count}} tentatives restantes",
    app_lock_choose_mode: "Choisir le type de verrouillage",
    app_lock_mode_numeric: "Code PIN numérique",
    app_lock_mode_numeric_desc: "Utiliser un code chiffré",
    app_lock_mode_text: "Phrase secrète",
    app_lock_mode_text_desc: "Utiliser une phrase secrète personnalisée",
    app_lock_set_passphrase: "Définir la phrase secrète",
    app_lock_confirm_passphrase: "Confirmer la phrase secrète",
    app_lock_text_placeholder: "Saisissez la phrase secrète",
    app_lock_passphrase_mismatch:
      "Les phrases secrètes ne correspondent pas. Réessayez.",
    app_lock_passphrase_too_short:
      "La phrase secrète doit comporter au moins 4 caractères",
    duress_pin: "Code de contrainte",
    duress_pin_description:
      "Un code masqué qui efface les données locales au lieu de déverrouiller l’app",
    duress_pin_setup: "Configurer",
    duress_pin_change: "Modifier le code de contrainte",
    duress_pin_remove: "Retirer",
    duress_pin_verify_identity: "Vérifiez votre identité",
    duress_pin_verify_identity_desc:
      "Saisissez le mot de passe de votre compte pour configurer un code de contrainte.",
    duress_pin_verify_identity_totp_desc:
      "Saisissez le mot de passe de votre compte et votre code d’authentification à deux facteurs.",
    duress_pin_password_label: "Mot de passe du compte",
    duress_pin_totp_label: "Code d’authentification à deux facteurs",
    duress_pin_set: "Définir le code de contrainte",
    duress_pin_confirm: "Confirmez le code de contrainte",
    duress_pin_enabled_toast: "Code de contrainte défini",
    duress_pin_disabled_toast: "Code de contrainte supprimé",
    duress_pin_cleared_length_change:
      "Votre code de contrainte a été supprimé car le format de verrouillage a changé. Configurez-le à nouveau.",
    duress_pin_changed_toast: "Code de contrainte mis à jour",
    duress_pin_matches_regular:
      "Le code de contrainte ne peut pas être identique à votre code habituel",
    duress_pin_enter_to_remove:
      "Saisissez votre code de contrainte pour le retirer",
    duress_pin_invalid_credentials:
      "Mot de passe ou code d’authentification incorrect",
    duress_pin_how_it_works: "Fonctionnement du code de contrainte",
    duress_pin_how_it_works_body:
      "Si vous saisissez ce code sur l’écran de verrouillage, Aster Mail efface immédiatement toutes les données stockées sur cet appareil et vous déconnecte. Votre compte n’est pas supprimé : vos e-mails et données chiffrés restent sur les serveurs d’Aster et sont restaurés dès que vous vous reconnectez.",
    duress_pin_confirm_setup: "Configurer le code de contrainte",
    inbox_categories: "Catégories de la boîte de réception",
    inbox_categories_short: "Triez votre boîte de réception en onglets",
    inbox_categories_description:
      "Trie votre boîte de réception dans des onglets comme Bons plans, Réseaux sociaux et Notifications. Le tri s'effectue de façon privée sur votre appareil - les catégories ne sont jamais envoyées au serveur.",
    categories_title: "Catégories",
    categories_description:
      "Choisissez les onglets de catégorie qui apparaissent dans votre boîte de réception et créez les vôtres. Tout le tri se fait localement sur votre appareil.",
    category_forums: "Discussions",
    category_finance: "Finances",
    category_travel: "Voyages",
    category_shopping: "Achats",
    category_info_primary:
      "Tout ce qui ne correspond à aucune autre catégorie. Toujours active.",
    category_info_promotions: "E-mails marketing, offres et promotions.",
    category_info_social: "Notifications des réseaux sociaux et communautés.",
    category_info_updates: "Reçus, confirmations et notifications de service.",
    category_info_forums:
      "Messages des listes de diffusion, forums et groupes de discussion.",
    category_info_finance:
      "Relevés, factures et alertes des banques et services financiers.",
    category_info_travel:
      "Réservations, itinéraires et confirmations des compagnies aériennes, hôtels et services de transport.",
    category_info_shopping:
      "Confirmations de commande, mises à jour de livraison et avis de livraison.",
    category_info_custom:
      "E-mails correspondant à vos règles personnalisées pour cette catégorie.",
    muted_categories: "Catégories en sourdine",
    muted_categories_description:
      "Activez une catégorie pour mettre ses notifications en sourdine. Les catégories en sourdine continuent de recevoir des e-mails et apparaissent dans votre boîte de réception.",
    muted_categories_empty:
      "Activez les catégories de boîte de réception pour choisir celles à mettre en sourdine.",
    learn_from_moves: "Apprendre de vos déplacements",
    learn_from_moves_description:
      "Lorsque vous déplacez un e-mail vers une catégorie, vous pouvez choisir d'y envoyer aussi les futurs e-mails de cet expéditeur. Vos choix restent chiffrés et ne sont jamais partagés avec nous.",
    forget_learned_senders: "Oublier les expéditeurs appris ({{count}})",
    forget_learned_senders_one: "Oublier les expéditeurs appris ({{count}})",
    forget_learned_senders_title: "Oublier les expéditeurs appris ?",
    forget_learned_senders_description:
      "Les e-mails de ces expéditeurs sont de nouveau triés automatiquement. Les e-mails que vous avez déplacés vous-même restent où vous les avez mis.",
    forget_learned_senders_confirm: "Oublier",
    custom_categories_title: "Catégories personnalisées",
    custom_categories_tutorial:
      "Créez votre propre catégorie. Faites correspondre les e-mails par domaine de l'expéditeur ou par un mot-clé de l'objet.",
    custom_category_locked_badge: "Verrouillé",
    add_category: "Ajouter une catégorie",
    no_custom_categories: "Aucune catégorie personnalisée pour l'instant.",
    category_name_required: "Saisissez un nom pour cette catégorie.",
    category_rule_required:
      "Ajoutez au moins un domaine ou un mot-clé à faire correspondre.",
    template_name_required: "Saisissez un nom pour ce modèle.",
    template_content_required: "Ajoutez du contenu à ce modèle.",
    category_domains_invalid:
      "Domaines non valides : {{list}}. Utilisez un domaine réel comme example.com.",
    category_keywords_invalid:
      "Mots-clés non valides : {{list}}. Utilisez uniquement des mots simples.",
    category_expand: "Développer",
    category_collapse: "Réduire",
    delete_category_title: "Supprimer la catégorie ?",
    delete_category_description:
      "Cette action supprime définitivement « {{name}} ». Vous ne pouvez pas l'annuler.",
    custom_categories_locked:
      "Classez vos e-mails dans des catégories que vous créez.",
    custom_categories_limit_reached:
      "Vous avez atteint la limite de catégories personnalisées de votre forfait. Passez à un forfait supérieur pour en ajouter davantage.",
    edit_custom_category: "Modifier la catégorie",
    new_custom_category: "Nouvelle catégorie",
    category_name: "Nom",
    category_name_placeholder: "ex. Newsletters",
    category_icon: "Icône",
    category_color: "Couleur",
    category_color_accent: "Accent",
    category_color_blue: "Bleu",
    category_color_green: "Vert",
    category_color_amber: "Ambre",
    category_color_violet: "Violet",
    category_color_teal: "Sarcelle",
    category_color_cyan: "Cyan",
    category_color_rose: "Rose",
    category_color_pink: "Fuchsia",
    category_color_slate: "Ardoise",
    category_match_domains: "Faire correspondre les domaines de l'expéditeur",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Liste de domaines d'expéditeur séparés par des virgules. Les e-mails de ces domaines iront dans cette catégorie.",
    category_match_keywords: "Faire correspondre les mots-clés de l'objet",
    category_match_keywords_placeholder: "newsletter, résumé",
    category_match_keywords_help:
      "Mots séparés par des virgules. Si l'un d'eux apparaît dans l'objet, l'e-mail ira dans cette catégorie.",
    category_tutorial_text:
      "Astuce : une catégorie personnalisée correspond lorsque le domaine de l'expéditeur ou l'objet contient l'un de vos mots-clés. Les catégories personnalisées sont vérifiées avant les catégories intégrées, elles sont donc toujours prioritaires.",
    html_content_section_title: "Contenu HTML",
    html_rendering_mode_label: "Bloquer le rendu HTML",
    html_rendering_mode_description:
      "Affiche les e-mails entrants en texte brut pour empêcher le pistage, l'usurpation de mise en page et l'hameçonnage visuel",
    prefer_plain_text_label: "Préférer le texte brut",
    prefer_plain_text_description:
      "Lorsque l'expéditeur inclut une version en texte brut, elle s'ouvre à la place de la version HTML. Les e-mails sans cette version s'affichent normalement.",
    plain_text_compose_label: "Rédiger en texte brut",
    plain_text_compose_description:
      "Les nouveaux messages, les réponses et les transferts commencent en texte brut. Vous pouvez toujours changer chaque message depuis la barre d’outils.",
    family_plan_title: "Forfait Famille",
    family_plan_subtitle:
      "Gérez les membres de votre groupe familial et le stockage",
    family_members: "Membres",
    family_storage_pool: "Pool de stockage",
    family_storage_allocated: "{{used}} sur {{total}} alloué",
    family_invite_member: "Inviter un membre",
    family_invite_link: "Copier le lien d'invitation",
    family_invite_by_email: "Inviter par e-mail",
    family_invite_email_placeholder: "membre@exemple.com",
    family_invite_storage: "Stockage pour ce membre",
    family_invite_send: "Envoyer l'invitation",
    family_invite_copy_link: "Copier le lien",
    family_invite_sent: "Invitation envoyée",
    family_invite_link_copied: "Lien d'invitation copié",
    family_invite_expires: "Expire le {{date}}",
    family_invite_pending: "En attente",
    family_invite_revoke: "Révoquer",
    family_invitations_heading: "Invitations au forfait familial",
    family_invitation_message:
      "{{ name }} vous a invité à rejoindre le forfait {{ plan }}",
    family_invitation_accept: "Accepter",
    family_invitation_decline: "Refuser",
    family_invitation_join: "Rejoindre le forfait",
    family_invitation_joined: "Vous avez rejoint le forfait {{ plan }}",
    family_invitation_declined: "Invitation refusée",
    family_invitation_changed:
      "Cette invitation a changé. Vérifiez-la, puis réessayez.",
    family_invitation_retry:
      "Impossible de joindre Aster. Vérifiez votre connexion, puis réessayez.",
    family_invitation_gone:
      "Cette invitation a expiré, a été annulée ou a déjà été utilisée. Demandez au propriétaire du forfait d'en envoyer une nouvelle.",
    family_invitation_full:
      "Il n'y a plus de place dans ce forfait. Demandez à {{ name }} de faire de la place, puis réessayez.",
    family_invitation_unavailable:
      "Vous ne pouvez pas rejoindre ce forfait pour le moment. Demandez des précisions à {{ name }}.",
    family_invitation_other_family:
      "Vous faites déjà partie d'un forfait familial de {{ name }}. Pour accepter cette invitation, quittez d'abord ce forfait.",
    family_invitation_own_family:
      "Vous possédez déjà un forfait familial. Pour accepter cette invitation, transférez ou résiliez d'abord votre forfait.",
    family_invitation_not_eligible:
      "Une boîte partagée ne peut pas rejoindre un forfait familial. Pour accepter cette invitation, utilisez votre compte personnel.",
    family_invitation_other_account_title:
      "Cette invitation concerne un autre compte",
    family_invitation_other_account:
      "Vous êtes connecté en tant que {{ email }}. Pour rejoindre le forfait, passez au compte invité.",
    family_invitation_switch: "Passer à {{ email }}",
    family_invitation_use_another: "Utiliser un autre compte",
    family_invitation_already_member:
      "Vous faites déjà partie de ce forfait familial",
    family_invitation_signed_out:
      "Pour rejoindre le forfait, connectez-vous ou créez un compte. Vous y êtes ajouté dès que vous êtes connecté.",
    family_invitation_confirm_title: "Rejoindre le forfait {{ plan }} ?",
    family_invitation_ends_card:
      "Votre forfait {{ plan }} prend fin dès que vous rejoignez ce forfait et ne vous est plus facturé. Le temps restant n'est pas remboursé.",
    family_invitation_ends_app_store:
      "Votre forfait {{ plan }} prend fin dès que vous rejoignez ce forfait. Votre abonnement App Store n'est pas résilié pour autant : résiliez-le dans l'App Store pour arrêter les prélèvements.",
    family_invitation_ends_google_play:
      "Votre forfait {{ plan }} prend fin dès que vous rejoignez ce forfait. Votre abonnement Google Play n'est pas résilié pour autant : résiliez-le dans Google Play pour arrêter les prélèvements.",
    family_invitation_ends_prepaid:
      "Votre forfait {{ plan }} prend fin dès que vous rejoignez ce forfait. Le temps prépayé restant est perdu et n'est pas remboursé.",
    family_invitation_ends_lifetime:
      "Votre forfait {{ plan }} à vie prend fin dès que vous rejoignez ce forfait et n'est pas remboursé.",
    family_invitation_shares_address:
      "{{ name }} verra votre adresse principale, {{ email }}.",
    family_invitation_open_link:
      "Ce lien ne fonctionne qu'une fois. Si vous rejoignez le forfait, il est utilisé pour {{ email }}.",
    family_invitation_two_factor:
      "Cette famille exige l'authentification à deux facteurs. Si la vôtre est désactivée, activez-la après avoir rejoint le forfait.",
    family_invitation_info_title: "Ce que signifie rejoindre un forfait",
    family_invitation_info_features:
      "Vous profitez des fonctionnalités du forfait dans votre propre compte, et le propriétaire du forfait les paie.",
    family_invitation_info_visible:
      "Le propriétaire du forfait voit votre adresse principale, votre date d'arrivée, l'espace de stockage que vous utilisez et si l'authentification à deux facteurs est activée. Les autres membres voient les mêmes informations, sauf l'authentification à deux facteurs.",
    family_invitation_info_private:
      "Le propriétaire du forfait ne peut ni lire vos e-mails ni voir votre mot de passe.",
    family_invitation_info_rules:
      "Le propriétaire du forfait peut définir des règles de sécurité et choisir la durée de conservation des indésirables et de la corbeille.",
    family_invitation_info_paid_plan:
      "Si vous payez déjà un forfait, il prend fin dès que vous rejoignez celui-ci, et le temps restant n'est pas remboursé. Si vous êtes abonné via l'App Store ou Google Play, résiliez aussi l'abonnement dans la boutique concernée, car rejoindre ce forfait ne le résilie pas.",
    family_invitation_storage: "Comprend {{ size }} de stockage pour vous",
    family_invitation_storage_shared: "Comprend un stockage partagé",
    family_invite_self:
      "Vous ne pouvez pas vous inviter vous-même. Saisissez l'adresse d'une autre personne.",
    family_invite_member_exists:
      "Cette personne fait déjà partie de votre forfait familial.",
    family_join_benefits_heading: "Ce que vous obtenez",
    family_join_benefit_private_inbox:
      "Votre propre boîte de réception privée et chiffrée",
    family_join_benefit_separate: "Séparée des autres membres de la famille",
    family_join_benefit_e2e: "E-mail chiffré de bout en bout",
    family_join_benefit_no_tracking: "Pas de publicité, pas de suivi",
    family_join_signed_in_as: "Connecté en tant que {{ email }}",
    family_member_owner: "Propriétaire",
    family_member_member: "Membre",
    family_member_grace: "Période de grâce",
    family_member_storage: "{{used}} sur {{limit}} utilisé",
    family_remove_member: "Retirer le membre",
    family_remove_confirm_title: "Retirer {{name}} ?",
    family_remove_confirm_body:
      "{{name}} disposera de 30 jours d'accès avant que son forfait ne repasse à Gratuit. Ses e-mails et ses données lui restent acquis.",
    family_remove_confirm_action: "Retirer le membre",
    family_transfer_admin: "Transférer l'administration",
    family_transfer_confirm_title: "Transférer l'administration à {{name}} ?",
    family_transfer_confirm_body:
      "{{name}} devient le propriétaire du groupe et gère la facturation. Vous devenez un membre ordinaire.",
    family_transfer_confirm_action: "Transférer l'administration",
    family_leave: "Quitter le forfait Famille",
    family_leave_confirm_title: "Quitter le forfait Famille ?",
    family_leave_confirm_body:
      "Vous disposerez de 30 jours d'accès avant que votre forfait ne repasse à Gratuit. Vos e-mails et vos données vous restent acquis.",
    family_leave_confirm_action: "Quitter",
    family_join_title: "Rejoindre un forfait Famille sur Aster Mail",
    family_join_create_account: "Créer un compte et rejoindre",
    family_join_login: "Se connecter et rejoindre",
    invite_title_named: "{{ name }} vous a invité sur Aster Mail",
    invite_title_generic: "Vous avez été invité sur Aster Mail",
    invite_subtitle:
      "Aster Mail est une messagerie chiffrée de bout en bout et à accès zéro. Nous stockons vos e-mails chiffrés avec des clés que vous seul détenez.",
    invite_discount_line:
      "Inscrivez-vous maintenant et bénéficiez de {{ percent }}% de réduction sur votre premier abonnement.",
    invite_benefits_heading: "Ce que vous obtenez",
    invite_benefit_zero_access:
      "Messagerie chiffrée de bout en bout, à accès zéro",
    invite_benefit_no_ads: "Sans publicité, sans traçage",
    invite_benefit_open_source: "Open source, code vérifiable par tous",
    invite_cta_create_account: "Profiter de {{ percent }}% de réduction",
    invite_cta_sign_in: "Vous avez déjà un compte ? Se connecter",
    invite_not_found_title: "Ce lien d'invitation n'est pas disponible",
    invite_not_found_body:
      "Il a peut-être expiré, ou le lien est incorrect. Vous pouvez tout de même créer un compte Aster Mail gratuit.",
    invite_not_found_cta_register: "Créer votre compte",
    invite_not_found_cta_sign_in: "Se connecter",
    family_join_invalid_title: "Cette invitation n’est pas disponible",
    family_join_terms_prefix: "En rejoignant, vous acceptez nos",
    family_join_terms_link: "Conditions d'utilisation",
    family_join_terms_and: "et",
    family_join_privacy_link: "Politique de confidentialité",
    family_plan_grace:
      "Ce forfait est en période de grâce et prendra fin le {{date}}.",
    family_storage_edit: "Modifier le stockage",
    family_storage_save: "Enregistrer",
    family_seats_used: "{{used}} sur {{max}} places utilisées",
    plan_type_individual: "Individuel",
    plan_type_family: "Famille",
    family_duo_tagline: "2 membres - couples et partenaires",
    family_plan_tagline: "Jusqu'à 6 membres",
    family_shared_aliases: "Alias familiaux partagés",
    family_feat_members_2: "2 membres, comptes séparés",
    family_feat_members_6: "Jusqu'à 6 membres, comptes séparés",
    family_feat_everything_nova: "Tout Nova, pour chaque membre",
    family_feat_everything_supernova: "Tout Supernova, pour chaque membre",
    family_feat_pool_1tb: "1 To partagé, alloué en privé à chaque membre",
    family_feat_pool_3tb: "3 To partagés, alloués en privé à chaque membre",
    family_feat_invite: "Invitation par lien ou par e-mail",
    family_feat_domain_sharing: "Partage de domaines entre les membres",
    family_feat_security_policies: "Politiques de sécurité (2FA obligatoire)",
    family_feat_admin_transfer: "Transfert du rôle d'administrateur",
    family_feat_org_groups: "Groupes et listes de diffusion",
    family_feat_activity_log: "Journal d'activité et piste d'audit",
    family_feat_org_filters: "Filtres d'e-mail à l'échelle de l'organisation",
    family_feat_retention: "Politiques de conservation des données",
    family_feat_storage_controls: "Contrôles de stockage par membre",
    family_admin_controls:
      "Contrôles de stockage par membre pour l'administrateur",
    family_tab_overview: "Aperçu",
    family_tab_members: "Membres",
    family_tab_groups: "Groupes",
    family_tab_activity: "Activité",
    family_tab_filters: "Filtres",
    family_tab_domains: "Domaines",
    family_tab_security: "Sécurité",
    family_tab_retention: "Conservation",
    family_groups_empty: "Aucun groupe pour le moment.",
    family_groups_create: "Créer",
    family_groups_name_placeholder: "Nom du groupe",
    family_groups_email_prefix_placeholder: "Préfixe d'e-mail (facultatif)",
    family_groups_no_members: "Aucun membre pour le moment.",
    family_groups_add_member: "Ajouter un membre",
    family_groups_created: "Groupe créé",
    family_groups_deleted: "Groupe supprimé",
    family_groups_member_added: "Membre ajouté",
    family_groups_member_removed: "Membre retiré",
    family_groups_load_failed: "Impossible de charger les groupes. Réessayez.",
    family_groups_create_failed: "Impossible de créer le groupe. Réessayez.",
    family_groups_delete_failed:
      "Impossible de supprimer le groupe. Réessayez.",
    family_activity_events: "{{count}} événements",
    family_activity_events_plural: "{{count}} événements",
    family_activity_all_events: "Tous les événements",
    family_activity_empty: "Aucune activité pour le moment.",
    family_activity_load_more: "Charger plus",
    family_activity_load_failed: "Impossible de charger l'activité. Réessayez.",
    family_filters_subtitle:
      "Les filtres s'appliquent aux boîtes de réception de tous les membres de la famille.",
    family_filters_new: "Nouveau filtre",
    family_filters_name_placeholder: "Nom du filtre",
    family_filters_value_placeholder: "Valeur (domaine, e-mail, mot-clé)",
    family_filters_field_from: "Expéditeur (de)",
    family_filters_field_to: "Destinataire (à)",
    family_filters_field_domain: "Domaine",
    family_filters_field_subject: "Objet",
    family_filters_action_trash: "Mettre à la corbeille",
    family_filters_action_block: "Bloquer",
    family_filters_action_archive: "Archiver",
    family_filters_action_mark_read: "Marquer comme lu",
    family_filters_create: "Créer le filtre",
    family_filters_empty: "Aucun filtre d'organisation pour le moment.",
    family_filters_created: "Filtre créé",
    family_filters_deleted: "Filtre supprimé",
    family_filters_load_failed: "Impossible de charger les filtres. Réessayez.",
    family_filters_create_failed: "Impossible de créer le filtre. Réessayez.",
    family_domains_subtitle:
      "Partagez des domaines personnalisés pour que les membres de la famille puissent y créer des alias.",
    family_domains_empty:
      "Aucun domaine personnalisé trouvé. Les membres peuvent ajouter des domaines dans les paramètres Alias et domaines.",
    family_domains_share: "Partager",
    family_domains_shared: "Domaine partagé",
    family_domains_share_failed:
      "Impossible de partager le domaine. Réessayez.",
    family_domains_load_failed:
      "Impossible de charger les domaines. Réessayez.",
    family_domains_select_member: "Sélectionner un membre...",
    family_security_require_2fa: "Exiger l'authentification à deux facteurs",
    family_security_require_2fa_hint:
      "Tous les membres doivent activer la 2FA pour accéder à leur compte",
    family_security_allow_imap: "Autoriser l'accès IMAP/SMTP",
    family_security_allow_imap_hint:
      "Les membres peuvent connecter des clients de messagerie tiers via Aster Bridge",
    family_security_block_forwarding: "Bloquer la redirection externe",
    family_security_block_forwarding_hint:
      "Empêcher les membres de rediriger automatiquement les e-mails en dehors de la famille",
    family_security_grace_label: "Période de grâce pour les nouveaux membres",
    family_security_grace_hint:
      "Nombre de jours avant l'application de la 2FA après l'adhésion",
    family_security_max_sessions: "Sessions actives maximales par membre",
    family_security_max_sessions_hint:
      "Limitez les connexions simultanées par appareil. Laissez vide pour aucune limite.",
    family_security_session_timeout: "Déconnexion automatique après",
    family_security_session_timeout_hint:
      "Déconnecter les membres après N heures d'inactivité.",
    family_security_save: "Enregistrer la politique de sécurité",
    family_security_saved: "Politique de sécurité enregistrée",
    family_security_save_failed:
      "Impossible d'enregistrer la politique de sécurité. Réessayez.",
    family_security_load_failed:
      "Impossible de charger les paramètres de sécurité. Réessayez.",
    family_security_compliance: "Conformité des membres",
    family_security_warning_2fa:
      "{{count}} membres n'ont pas activé l'authentification à deux facteurs",
    family_security_warning_2fa_plural:
      "{{count}} membres n'ont pas activé la 2FA",
    family_retention_subtitle:
      "Purgez automatiquement les anciens messages après un nombre de jours défini. Laissez vide pour les conserver indéfiniment.",
    family_retention_trash: "Corbeille",
    family_retention_trash_hint:
      "Supprimer automatiquement les e-mails à la corbeille",
    family_retention_spam: "Indésirables",
    family_retention_spam_hint:
      "Supprimer automatiquement le spam (30 jours par défaut)",
    family_retention_sent: "Envoyés",
    family_retention_sent_hint: "Supprimer automatiquement les e-mails envoyés",
    family_retention_all_mail: "Tous les messages",
    family_retention_all_mail_hint: "Limite stricte sur tous les messages",
    family_retention_enforce: "Appliquer à tous les membres",
    family_retention_enforce_hint:
      "Appliquer ces politiques à chaque compte de cette famille",
    family_retention_save: "Enregistrer la politique de conservation",
    family_retention_saved: "Politique de conservation enregistrée",
    family_retention_save_failed:
      "Impossible d'enregistrer la politique de conservation. Réessayez.",
    family_retention_load_failed:
      "Impossible de charger les paramètres de conservation. Réessayez.",
    family_per_member: "Par membre",
    family_seat_upgrade_msg:
      "Les {{count}} places sont toutes utilisées. Passez au forfait Famille pour accueillir jusqu'à 6 membres.",
    family_billing_section: "Facturation",
    family_billing_empty: "Aucun historique de facturation pour le moment.",
    family_billing_view_all: "Voir toute la facturation",
    family_setting_up: "Configuration de votre forfait Famille...",
    family_storage_updated: "Stockage mis à jour",
    family_plan_billing_notice:
      "Vous êtes sur le forfait {{plan_name}}. Gérez les membres, le stockage et les paramètres dans l'onglet Famille.",
    go_to_family_settings: "Accéder aux paramètres Famille",
    category_advanced_aliases: "Alias avancés",
    feature_extra_alias_domains: "Domaines d'alias supplémentaires",
    feature_alias_sender_pinning: "Épinglage d'expéditeur",
    feature_per_alias_rules: "Règles par alias (blocage et filtrage)",
    feature_alias_stats_restore: "Statistiques et restauration d'alias",
    feature_soft_delete_restore: "Suppression réversible et restauration",
    feature_alias_directory: "Création automatique par répertoire",
    feature_instant_alias_delete: "Suppression instantanée des alias",
    feature_reverse_alias: "Répondre depuis l'alias",
    first_addon_discount_applied:
      "Vos {{months}} premiers mois bénéficient de {{percent}} % de réduction",
    first_addon_discount_applied_singular:
      "Votre premier mois bénéficie de {{percent}} % de réduction",
    credits_will_be_applied:
      "{{amount}} de crédits seront appliqués au paiement",
    minimize_sidebar: "Réduire la barre latérale",
    minimize_sidebar_description:
      "Réduisez la barre latérale en icônes pour gagner de la place",
    create_alias_display_name_label: "Nom d'affichage (facultatif)",
    create_alias_display_name_placeholder: "Affiché comme nom de l'expéditeur",
    create_alias_note_label: "Note (facultative)",
    create_alias_note_placeholder: "Vous seul pouvez voir ceci",
    alias_availability_on_save:
      "La disponibilité est vérifiée lors de l'enregistrement.",
    alias_decrypt_failed_title: "Cet alias n'a pas pu être déchiffré",
    alias_decrypt_failed_hint:
      "Ses détails ne sont pas disponibles sur cet appareil. Pour résoudre ce problème, reconnectez-vous ou restaurez vos clés.",
    alias_orphaned_title: "Cet alias reçoit toujours du courrier",
    alias_orphaned_hint:
      "Son libellé a été chiffré avec votre mot de passe précédent, cet appareil ne peut donc pas le lire. Si vous vous souvenez de l’adresse, vous pouvez restaurer le libellé. Le courrier envoyé à cette adresse arrive toujours, et l’adresse complète figure dans l’en-tête de chaque message qu’il distribue.",
    alias_restore_action: "Restaurer cet alias",
    alias_restore_prompt:
      "Saisissez l’adresse. Aster la compare à cet alias avant de restaurer le libellé.",
    alias_restore_placeholder: "Adresse",
    alias_restore_confirm: "Restaurer",
    alias_restore_mismatch:
      "Cette adresse ne correspond pas à cet alias. Consultez l’en-tête d’un message qu’il a distribué.",
    alias_restore_failed: "Impossible de restaurer l'alias. Réessayez.",
    recently_deleted_load_failed:
      "Impossible de charger vos alias récemment supprimés. Réessayez.",
    ghost_aliases_info:
      "Les alias fantômes sont temporaires et expirent automatiquement, vous n'avez donc pas besoin de les nettoyer. Utilisez-les pour des inscriptions ponctuelles ou partout où vous ne voulez pas d'adresse permanente.",
    recently_deleted_aliases_title: "Récemment supprimés",
    recently_deleted_aliases_description:
      "Restaurez un alias que vous avez supprimé. Les alias supprimés sont conservés pendant une durée limitée.",
    recently_deleted_aliases_empty: "Aucun alias récemment supprimé",
    alias_deleted_at: "Supprimé le {{ date }}",
    restore_alias_action: "Restaurer",
    alias_restored: "Alias restauré",
    failed_restore_alias: "Impossible de restaurer cet alias. Réessayez.",
    recently_deleted_empty_trash: "Vider la corbeille",
    delete_alias_permanently_action: "Supprimer définitivement",
    purge_alias_confirm_title: "Supprimer définitivement l'alias ?",
    purge_alias_confirm_message:
      "Supprimer définitivement {{ address }} ? Cette action est irréversible. L'adresse reste réservée à votre compte, de sorte que personne d'autre ne pourra jamais la revendiquer.",
    alias_purged: "Alias supprimé définitivement",
    failed_purge_alias: "Impossible de supprimer cet alias. Réessayez.",
    empty_trash_confirm_title: "Vider les éléments récemment supprimés ?",
    empty_trash_confirm_message:
      "Supprimer définitivement les {{ count }} alias dans Récemment supprimés ? Cette action est irréversible. Les adresses restent réservées à votre compte, de sorte que personne d'autre ne pourra les revendiquer.",
    empty_trash_confirm_message_one:
      "Supprimer définitivement {{ count }} alias dans Récemment supprimés ? Cette action est irréversible. L'adresse reste réservée à votre compte, de sorte que personne d'autre ne pourra la revendiquer.",
    trash_emptied: "Éléments récemment supprimés vidés",
    failed_empty_trash: "Impossible de vider Récemment supprimés. Réessayez.",
    recently_deleted_directories_title: "Récemment supprimés",
    recently_deleted_directories_description:
      "Restaurez un répertoire supprimé. Les répertoires supprimés ne reçoivent plus de nouveaux e-mails tant qu'ils ne sont pas restaurés.",
    directory_restored: "Répertoire restauré",
    failed_restore_directory:
      "Impossible de restaurer ce répertoire. Réessayez.",
    purge_directory_confirm_title: "Supprimer définitivement le répertoire ?",
    purge_directory_confirm_message:
      "Supprimer définitivement {{ key }}@{{ domain }} ? Cette action est irréversible. Le répertoire reste réservé à votre compte, personne d'autre ne pourra jamais le réclamer.",
    directory_purged: "Répertoire supprimé définitivement",
    failed_purge_directory: "Impossible de supprimer ce répertoire. Réessayez.",
    empty_directory_trash_confirm_message:
      "Supprimer définitivement les {{ count }} répertoires de Récemment supprimés ? Cette action est irréversible. Les répertoires restent réservés à votre compte, personne d'autre ne pourra les réclamer.",
    empty_directory_trash_confirm_message_one:
      "Supprimer définitivement {{ count }} répertoire de Récemment supprimés ? Cette action est irréversible. Le répertoire reste réservé à votre compte, personne d'autre ne pourra le réclamer.",
    alias_stats_title: "Statistiques",
    alias_stats_received: "{{ count }} reçu(s)",
    alias_stats_forwarded: "{{ count }} transféré(s)",
    alias_stats_blocked: "{{ count }} bloqué(s)",
    alias_stats_replied: "{{ count }} répondu(s)",
    alias_stats_created: "Créé le {{ date }}",
    alias_generate_random: "Générer un alias aléatoire",
    alias_pin: "Épingler l'alias",
    alias_unpin: "Désépingler l'alias",
    alias_pinned_toast: "Alias épinglé",
    alias_unpinned_toast: "Alias désépinglé",
    alias_advanced: "Avancé",
    alias_advanced_hide: "Masquer les options avancées",
    alias_advanced_show: "Paramètres avancés",
    alias_details_title: "Détails",
    alias_display_name_label: "Nom affiché",
    alias_note_label: "Note",
    alias_details_description: "Nommez cet alias et notez où vous l'utilisez.",
    alias_display_name_desc:
      "Affiché comme nom d'expéditeur lorsque vous écrivez depuis cet alias.",
    alias_note_desc: "Un rappel privé de l'usage de cet alias.",
    alias_websites_desc:
      "Sites sur lesquels vous vous êtes inscrit avec cet alias.",
    alias_watch_label: "M'avertir des expéditeurs inattendus",
    alias_watch_desc:
      "Affiche une note lorsqu'un expéditeur ne correspond pas aux sites web ci-dessus. Idéal pour un alias utilisé sur quelques sites seulement.",
    alias_stats_description: "Le volume de courrier traité par cet alias.",
    alias_usage_used_of: "{{ used }} alias sur {{ max }} utilisés",
    domain_usage_used_of: "{{ used }} domaines sur {{ max }} utilisés",
    directory_usage_used_of: "{{ used }} répertoires sur {{ max }} utilisés",
    alias_directory_name_label: "Nom du répertoire",
    alias_format_characters: "Lettres et chiffres",
    alias_usage_unlock: "Passer en illimité",
    alias_usage_nudge:
      "Les offres payantes incluent des alias illimités, des domaines personnalisés, des règles d'alias et l'épinglage d'expéditeurs.",
    alias_sender_pin_mode_label: "Mode",
    alias_feature_locked_stats:
      "Passez à une offre supérieure pour voir l'activité de cet alias.",
    alias_feature_locked_delivery_log:
      "Passez à une offre supérieure pour voir ce qui a été bloqué.",
    alias_paid_badge: "Payant",
    alias_field_display_name_label: "Nom d'affichage",
    alias_field_note_label: "Note",
    alias_field_websites_label: "Sites web",
    alias_sender_pinning_title: "Épinglage d'expéditeur",
    alias_sender_pinning_info:
      "Choisissez qui peut envoyer des e-mails à cet alias. Avec Désactivé, tout le monde peut vous joindre. Verrouiller au premier expéditeur n'accepte que les e-mails de la première personne qui écrit à cet alias, ce qui convient aux inscriptions ponctuelles. Liste d'autorisation n'accepte que les e-mails des personnes que vous ajoutez.",
    alias_sender_pinning_description:
      "Contrôlez quels expéditeurs peuvent joindre cet alias.",
    alias_sender_pin_mode_off: "Désactivé",
    alias_sender_pin_mode_off_hint: "Accepter les e-mails de tout le monde.",
    alias_sender_pin_mode_lock_first: "Verrouiller au premier expéditeur",
    alias_sender_pin_mode_lock_first_hint:
      "Une fois que le premier expéditeur a écrit à cet alias, seul cet expéditeur est accepté.",
    alias_sender_pin_mode_allowlist: "Liste d'autorisation",
    alias_sender_pin_mode_allowlist_hint:
      "Seuls les expéditeurs que vous ajoutez ci-dessous sont acceptés.",
    alias_sender_add: "Ajouter un expéditeur",
    alias_sender_add_from_contacts: "Ajouter depuis les contacts",
    alias_sender_pick_title: "Ajouter des expéditeurs depuis les contacts",
    alias_sender_pick_description:
      "Choisissez qui peut écrire à cette adresse. Chaque contact choisi est ajouté à la liste d'autorisation, et vous pouvez le retirer à tout moment.",
    alias_sender_pick_select_all: "Tout sélectionner",
    alias_sender_pick_selected: "{{count}} sélectionnés",
    alias_sender_pick_selected_one: "{{count}} sélectionné",
    alias_sender_pick_already_added: "Déjà ajouté",
    alias_sender_pick_blocked: "Bloqué",
    alias_sender_pick_no_contacts_title:
      "Aucun contact avec une adresse e-mail",
    alias_sender_pick_no_contacts_description:
      "Les contacts que vous enregistrez avec une adresse e-mail apparaissent ici.",
    alias_sender_pick_all_added:
      "Tous vos contacts figurent déjà dans cette liste.",
    alias_sender_pick_limit:
      "Vous pouvez ajouter jusqu'à {{count}} expéditeurs à la fois.",
    alias_sender_pick_submit: "Ajouter des expéditeurs",
    alias_sender_pick_submit_count: "Ajouter {{count}} expéditeurs",
    alias_sender_pick_submit_count_one: "Ajouter {{count}} expéditeur",
    alias_sender_pick_added: "{{count}} expéditeurs ajoutés",
    alias_sender_pick_added_one: "{{count}} expéditeur ajouté",
    alias_sender_pick_partial:
      "{{added}} expéditeurs sur {{total}} ajoutés. Les autres restent sélectionnés pour que vous puissiez réessayer.",
    alias_sender_pick_address_count: "{{count}} adresses",
    alias_sender_pick_address_count_one: "{{count}} adresse",
    alias_sender_email_placeholder: "expediteur@exemple.com",
    alias_sender_list_empty: "Aucun expéditeur épinglé pour le moment.",
    alias_sender_unknown: "Expéditeur épinglé",
    alias_sender_added: "Expéditeur ajouté",
    alias_sender_removed: "Expéditeur retiré",
    alias_sender_add_failed: "Impossible d'ajouter cet expéditeur. Réessayez.",
    alias_sender_invalid: "Saisissez une adresse e-mail valide.",
    alias_pin_mode_updated: "Épinglage d'expéditeur mis à jour",
    alias_toggle_failed: "Impossible de mettre à jour l'alias. Réessayez.",
    alias_enabled_toast: "Alias activé",
    alias_disabled_toast: "Alias désactivé",
    alias_delete_failed: "Impossible de supprimer l'alias. Réessayez.",
    domain_address_delete_failed:
      "Impossible de supprimer l'adresse. Réessayez.",
    domain_delete_failed: "Impossible de supprimer le domaine. Réessayez.",
    aliases_load_failed: "Impossible de charger vos alias. Réessayez.",
    alias_rules_title: "Règles",
    alias_rules_info:
      "Les règles traitent les e-mails avant qu'ils n'atteignent votre boîte de réception. Selon l'expéditeur ou l'objet, une règle peut bloquer un message, le placer dans la corbeille ou lui appliquer une étiquette.",
    alias_rules_description:
      "Exécutez des actions sur les e-mails entrants qui correspondent à vos conditions.",
    alias_rules_empty: "Aucune règle pour le moment.",
    alias_rule_add: "Ajouter une règle",
    alias_rule_save: "Enregistrer la règle",
    alias_rule_added: "Règle ajoutée",
    alias_rule_removed: "Règle supprimée",
    alias_rule_updated: "Règle mise à jour",
    alias_rule_save_failed: "Impossible d'enregistrer cette règle. Réessayez.",
    alias_rule_when: "Quand",
    alias_rule_then: "Alors",
    alias_rule_add_condition: "Ajouter une condition",
    alias_rule_field_all: "N'importe quel champ",
    alias_rule_field_from: "De",
    alias_rule_field_to: "À",
    alias_rule_field_subject: "Objet",
    alias_rule_op_contains: "contient",
    alias_rule_op_equals: "est égal à",
    alias_rule_op_starts_with: "commence par",
    alias_rule_op_ends_with: "se termine par",
    alias_rule_op_matches_regex: "correspond à la regex",
    alias_rule_value_placeholder: "valeur",
    alias_rule_action_block: "Bloquer",
    alias_rule_action_to_trash: "Mettre à la corbeille",
    alias_rule_action_label: "Appliquer une étiquette",
    alias_rule_action_banner: "Afficher une bannière",
    alias_rule_action_subject_mask: "Masquer l'objet",
    alias_rule_action_auto_reply: "Réponse automatique",
    alias_rule_action_label_placeholder: "étiquette",
    alias_rule_action_banner_placeholder: "texte de la bannière",
    alias_rule_action_subject_mask_placeholder: "objet de remplacement",
    alias_rule_action_auto_reply_placeholder: "message de réponse automatique",
    alias_rule_needs_action: "Choisissez au moins une action.",
    alias_contacts_title: "Contacts inversés",
    alias_contacts_info:
      "Pour écrire à quelqu'un depuis cet alias, ajoutez cette personne ici. Elle voit votre alias comme expéditeur, et votre véritable adresse reste donc privée. Vous pouvez bloquer des contacts individuels sans affecter les autres.",
    alias_contacts_description:
      "Suivez les expéditeurs derrière un alias inversé par contact et bloquez-les individuellement.",
    alias_contacts_empty: "Aucun contact pour le moment.",
    alias_contact_add: "Ajouter un contact",
    alias_contact_email_placeholder: "contact@exemple.com",
    alias_contact_unknown: "Contact",
    alias_contact_added: "Contact ajouté",
    alias_contact_removed: "Contact supprimé",
    alias_contact_add_failed: "Impossible d'ajouter ce contact. Réessayez.",
    alias_contact_block: "Bloquer",
    alias_contact_unblock: "Débloquer",
    alias_contact_blocked: "Bloqué",
    alias_delivery_log_title: "Journal des e-mails bloqués",
    alias_delivery_log_info:
      "E-mails bloqués avant d'atteindre votre boîte de réception. Les entrées sont conservées 30 jours.",
    alias_delivery_log_empty:
      "Aucun e-mail bloqué au cours des 30 derniers jours.",
    alias_delivery_log_reason_sender_pin: "Bloqué par le filtre d'expéditeur",
    alias_delivery_log_reason_alias_rule: "Rejeté par une règle",
    alias_delivery_log_reason_alias_disabled: "L'alias était désactivé",
    alias_delivery_log_reason_unknown: "Bloqué",
    alias_delivery_log_from: "De {{sender}}",
    alias_delivery_title: "Distribution",
    alias_delivery_folder: "Remettre dans",
    alias_delivery_folder_desc:
      "Les e-mails envoyés à cet alias arrivent dans le dossier de votre choix. La boîte de réception est la valeur par défaut.",
    alias_delivery_folder_info:
      "Le courrier envoyé à cet alias va dans le dossier choisi, sans règle. Si une règle correspond au message, le dossier de la règle est prioritaire.",
    alias_delivery_folder_error:
      "Impossible d'enregistrer ce paramètre. Réessayez.",
    alias_delivery_folder_missing: "Dossier supprimé",
    alias_delivery_label: "Étiquette",
    alias_delivery_label_desc:
      "Appliquer une étiquette à chaque message reçu sur cet alias.",
    alias_delivery_label_info:
      "Les messages envoyés à cet alias sont étiquetés automatiquement, sans règle. L'étiquette est appliquée quel que soit l'endroit où le message arrive.",
    alias_delivery_label_none: "Aucune étiquette",
    alias_delivery_label_missing: "Étiquette supprimée",
    alias_apply_existing: "Appliquer au courrier existant",
    alias_apply_existing_desc:
      "Classez les e-mails déjà reçus par cet alias dans le dossier et l'étiquette que vous avez choisis.",
    alias_apply_existing_cancel: "Arrêter",
    alias_apply_existing_started:
      "Application de vos paramètres de distribution aux e-mails existants. L'opération s'exécute en arrière-plan.",
    alias_apply_existing_failed:
      "Impossible de lancer l'application de ces paramètres. Réessayez.",
    alias_apply_existing_cancel_failed:
      "Impossible d'arrêter cette opération. Réessayez.",
    alias_apply_existing_queued: "En file d'attente...",
    alias_apply_existing_progress:
      "Application en cours. Analysés : {{scanned}}, mis à jour : {{applied}}",
    alias_apply_existing_progress_total:
      "Application en cours. Analysés : {{scanned}} sur {{total}}, mis à jour : {{applied}}",
    alias_apply_existing_done:
      "Terminé. Analysés : {{scanned}}, mis à jour : {{applied}}",
    alias_apply_existing_canceled: "Arrêté : {{applied}} mis à jour",
    alias_apply_existing_error:
      "Impossible d'appliquer ces paramètres aux e-mails existants. Réessayez.",
    alias_apply_existing_unavailable:
      "Les e-mails déjà présents dans votre compte ne peuvent pas être déplacés vers Spam.",
    alias_apply_existing_confirm_folder_label:
      "Les e-mails déjà reçus par cet alias sont déplacés vers {{folder}} et reçoivent le libellé {{label}}. Les e-mails de la corbeille et des spams restent où ils sont.",
    alias_apply_existing_confirm_folder:
      "Les e-mails déjà reçus par cet alias sont déplacés vers {{folder}}. Les e-mails de la corbeille et des spams restent où ils sont.",
    alias_apply_existing_confirm_label:
      "Les e-mails déjà reçus par cet alias reçoivent le libellé {{label}}. Les e-mails de la corbeille et des spams restent où ils sont.",
    alias_delivery_label_error:
      "Impossible d'enregistrer ce paramètre. Réessayez.",
    alias_delivery_rule_note:
      'La règle "{{ rule }}" déplace déjà les messages de cet alias vers {{ target }}.',
    alias_delivery_rule_conflict:
      'La règle "{{ rule }}" déplace les messages de cet alias vers {{ rule_target }}, ils n\'arrivent donc pas dans {{ target }}.',
    alias_delivery_label_rule_note:
      'La règle "{{ rule }}" étiquette déjà les messages de cet alias avec {{ target }}.',
    alias_delivery_label_rule_conflict:
      'La règle "{{ rule }}" étiquette les messages de cet alias avec {{ rule_target }}, pas {{ target }}.',
    alias_relay_title: "Distribution",
    alias_relay_description:
      "Choisissez comment les e-mails adressés à cet alias sont distribués.",
    alias_relay_mode_native: "Natif",
    alias_relay_mode_native_hint:
      "Les e-mails restent dans votre boîte aux lettres Aster chiffrée.",
    alias_relay_mode_relay: "Relais",
    alias_relay_mode_relay_hint:
      "Rediriger les e-mails vers une adresse externe que vous contrôlez.",
    alias_relay_not_private_warning:
      "Le relais vers une adresse externe n'est pas privé de bout en bout. Le fournisseur de destination peut lire les e-mails redirigés.",
    alias_relay_destinations_title: "Rediriger vers",
    alias_relay_destination_empty: "Aucune destination pour le moment.",
    alias_relay_destination_unknown: "Destination",
    alias_relay_destination_placeholder: "vous@externe.com",
    alias_relay_destination_add: "Ajouter une destination",
    alias_relay_destination_added: "Destination ajoutée",
    alias_relay_destination_removed: "Destination supprimée",
    alias_relay_destination_add_failed:
      "Impossible d'ajouter cette destination. Réessayez.",
    alias_relay_pgp_key: "Clé publique PGP (facultative)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Supprimer les traceurs",
    alias_relay_keep_copy: "Conserver une copie dans cette boîte aux lettres",
    alias_relay_mode_updated: "Mode de distribution mis à jour",
    alias_directories_title: "Répertoires",
    alias_directories_info:
      "Choisissez un mot-clé, et les e-mails envoyés à n'importe quoi.motclé@{{domain}} créent automatiquement un nouvel alias, sans ouvrir l'application. Utilisez-le pour vous inscrire à des services sans inventer une nouvelle adresse à chaque fois.",
    alias_directories_description:
      "Les e-mails adressés à n'importe quoi.<clé>@{{domain}} créent automatiquement un alias pour vous.",
    alias_directories_empty: "Aucun répertoire pour le moment.",
    alias_directory_key_label: "Clé de répertoire",
    alias_directory_key_placeholder: "achats",
    alias_directory_create: "Créer un répertoire",
    alias_directory_created: "Répertoire créé",
    alias_directory_available: "Ce répertoire est disponible.",
    alias_directory_not_available: "Ce répertoire est déjà pris.",
    alias_directory_removed: "Répertoire supprimé",
    alias_directory_separator_hint:
      "Un point, une barre oblique, un signe plus ou un dièse fonctionnent avant le nom du répertoire.",
    alias_bulk_enabled: "Les alias sélectionnés sont activés.",
    alias_bulk_disabled: "Les alias sélectionnés sont désactivés.",
    alias_bulk_update_partial_failed:
      "{{count}} alias sur {{total}} n'ont pas été mis à jour.",
    alias_bulk_update_partial_failed_one:
      "{{count}} alias sur {{total}} n'a pas été mis à jour.",
    alias_bulk_delete_partial_failed:
      "{{count}} alias sur {{total}} n'ont pas été supprimés. Vous pouvez supprimer un alias 30 jours après sa création.",
    alias_bulk_delete_partial_failed_one:
      "{{count}} alias sur {{total}} n'a pas été supprimé. Vous pouvez supprimer un alias 30 jours après sa création.",
    alias_directory_create_failed:
      "Impossible de créer ce répertoire. Réessayez.",
    alias_directory_auto_create: "Créer automatiquement des alias",
    alias_directory_pattern_hint:
      "Envoyez à n'importe quoi.{{ key }}@{{ domain }} pour créer un nouvel alias.",
    alias_directory_color: "Couleur",
    alias_directory_updated: "Répertoire mis à jour",
    alias_feature_locked_directories:
      "Chaque adresse d’un répertoire devient un alias dès qu’elle reçoit son premier e-mail.",
    alias_feature_locked_rules:
      "Améliorez votre forfait pour utiliser les règles d'alias.",
    alias_feature_locked_relay:
      "Améliorez votre forfait pour utiliser le relais externe.",
    alias_feature_locked_contacts:
      "Améliorez votre forfait pour utiliser les contacts à alias inversé.",
    alias_feature_locked_sender_pinning:
      "Améliorez votre forfait pour utiliser l'épinglage d'expéditeur.",
    requires_plan: "Nécessite {{plan}}",
    alias_domain_group_extra: "Domaines supplémentaires",
    alias_domain_requires_plan:
      "Ce domaine est disponible à partir du forfait {{plan}}.",
    alias_feature_locked_view_plans: "Voir les forfaits",
    alias_feature_locked_upgrade_plan: "Améliorer le forfait",
    alias_feature_locked_upgrade_cta: "Améliorer",
    feature_requires_upgrade:
      "Cette fonctionnalité nécessite un abonnement supérieur.",
    alias_rule_cancel: "Annuler",
    alias_rule_close: "Fermer le générateur de règles",
    alias_rule_field_label: "Champ",
    alias_rule_operator_label: "Condition",
    alias_rule_value_label: "Valeur",
    alias_rule_new_title: "Nouvelle règle",
    alias_rule_edit_title: "Modifier la règle",
    alias_rule_save_changes: "Enregistrer les modifications",
    alias_rule_needs_condition: "Ajoutez au moins une condition.",
    alias_rule_match_all_emails: "Correspondre à tous les e-mails",
    alias_tab_aliases: "Alias",
    alias_tab_domains: "Domaines",
    alias_tab_directories: "Répertoires",
    alias_tab_ghost: "Alias fantômes",
    alias_tab_sending: "Envoi",
    sending_blocks_title: "Envoi",
    sending_blocks_description:
      "Choisissez les adresses qui peuvent envoyer des e-mails. Lorsque vous désactivez l'envoi pour une adresse, elle continue de recevoir des e-mails.",
    sending_blocks_search_placeholder: "Rechercher des adresses",
    sending_blocks_empty:
      "Vous n'avez encore aucun alias ni adresse de domaine.",
    sending_blocks_sending_allowed: "Envoi autorisé",
    sending_blocks_toggle_label: "Autoriser l'envoi depuis {{ email }}",
    sending_blocks_update_failed:
      "Impossible de mettre à jour l'envoi pour cette adresse. Réessayez.",
    encryption_pq_heading: "Protection post-quantique",
    encryption_pq_detail:
      "Lorsque les deux comptes Aster ont des clés compatibles, l'app combine l'accord de clés classique avec ML-KEM-768 et dérive un secret partagé avec HKDF-SHA-256. Cela aide à protéger les messages contre de futures attaques quantiques.",
    encryption_pq_compatibility:
      "OpenPGP standard reste disponible pour les destinataires compatibles hors d'Aster. La protection post-quantique nécessite des clés de destinataire compatibles.",
    export_private_key_confirm:
      "Je comprends les risques et je garderai ma clé privée en sécurité.",
    ghost_aliases_send_explanation:
      "Créez une adresse d'envoi temporaire dans Rédiger pour garder votre adresse principale privée.",
    ghost_aliases_receive_explanation:
      "Les réponses et les conversations suivies sont les bienvenues. Pour le courrier uniquement entrant, utilisez plutôt des alias classiques.",
    ghost_aliases_policy_explanation:
      "Vous êtes responsable des alias que vous créez. Aster peut enquêter sur les abus et restreindre les comptes selon ses conditions.",
    sending_blocks_primary_always_enabled:
      "L'envoi est toujours activé pour votre adresse principale.",
    sending_blocks_primary_label: "Adresse principale",
    sending_blocks_all_disabled:
      "L'envoi est désactivé pour toutes les adresses, vous ne pouvez donc pas envoyer d'e-mails. Pour envoyer des e-mails, activez l'envoi pour au moins une adresse.",
    alias_tab_preferences: "Préférences",
    alias_search_placeholder: "Rechercher des alias...",
    alias_filter_all: "Tous",
    alias_filter_enabled: "Activés",
    alias_filter_disabled: "Désactivés",
    alias_filter_hidden: "Masqués",
    alias_sort_label: "Trier",
    alias_sort_newest: "Plus récents d'abord",
    alias_sort_oldest: "Plus anciens d'abord",
    alias_sort_az: "Adresse A–Z",
    alias_sort_za: "Adresse Z–A",
    alias_sort_recent: "Dernière réception",
    alias_last_received: "Dernière réception {{time}}",
    alias_never_received: "Aucun e-mail reçu pour l’instant",
    alias_bulk_edit: "Modification groupée",
    alias_bulk_selected: "{{count}} sélectionné(s)",
    alias_bulk_enable: "Activer",
    alias_bulk_disable: "Désactiver",
    alias_bulk_delete: "Supprimer",
    alias_bulk_select_all: "Tout sélectionner",
    alias_format_words: "Mots",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Séparateur",
    alias_export_csv: "Exporter en CSV",
    alias_export_title: "Exporter les alias",
    alias_export_description:
      "Choisissez ce qu'il faut inclure. Le fichier est généré dans votre navigateur et n'est jamais envoyé à nos serveurs.",
    alias_export_format_csv: "CSV (tableur)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Vérifiez ce que vous allez télécharger.",
    alias_export_source_aliases: "Alias",
    alias_export_source_domain_addresses: "Adresses de domaine personnalisé",
    alias_export_source_directories: "Répertoires",
    alias_export_source_ghost: "Alias fantômes",
    alias_export_source_count: "{{count}} entrées",
    alias_export_source_count_one: "{{count}} entrée",
    alias_export_choose_columns:
      "Choisir les colonnes ({{count}} sélectionnées)",
    alias_export_hide_columns: "Masquer les colonnes",
    alias_export_include_label: "Inclure",
    alias_export_columns_button: "Colonnes",
    alias_export_format_label: "Format de fichier",
    alias_export_column_address: "Adresse",
    alias_export_column_display_name: "Nom affiché",
    alias_export_column_note: "Note",
    alias_export_column_websites: "Sites web",
    alias_export_column_enabled: "Activé",
    alias_export_column_created_at: "Créé le",
    alias_export_column_directory: "Répertoire",
    alias_export_column_domain: "Domaine",
    alias_export_column_auto_create: "Création automatique",
    alias_export_column_color: "Couleur",
    alias_export_column_expires_at: "Expire le",
    alias_export_warning_title: "Ce fichier n'est pas chiffré",
    alias_export_warning_body:
      "Toute personne qui l'ouvre peut lire chaque alias, note et site web qu'il contient. Conservez-le dans votre gestionnaire de mots de passe ou sur un disque chiffré.",
    alias_export_summary: "{{count}} entrées réparties sur {{files}}.",
    alias_export_download: "Télécharger",
    alias_export_incomplete:
      "Seuls {{loaded}} alias sur {{total}} ont été chargés. Rechargez vos alias et réessayez pour que la sauvegarde soit complète.",
    alias_export_undecryptable:
      "{{count}} alias n'ont pas pu être déchiffrés et ne sont pas inclus.",
    alias_export_undecryptable_one:
      "{{count}} alias n'a pas pu être déchiffré et n'est pas inclus.",
    alias_export_undecryptable_ghost:
      "{{count}} alias fantômes n'ont pas pu être déchiffrés et ne sont pas inclus.",
    alias_export_undecryptable_ghost_one:
      "{{count}} alias fantôme n'a pas pu être déchiffré et n'est pas inclus.",
    alias_export_load_failed:
      "Impossible de charger les répertoires ou les alias fantômes.",
    alias_export_failed:
      "Impossible d'exporter vos alias. Rien n'a été téléchargé.",
    alias_import_csv: "Importer des alias",
    alias_import_progress: "Importation de {{current}} sur {{total}}...",
    alias_import_done: "{{count}} alias importés.",
    alias_import_done_one: "{{count}} alias importé.",
    alias_import_skipped: "{{skipped}} ignoré(s) (domaine non pris en charge).",
    alias_import_title: "Importer des alias",
    alias_import_drop_hint:
      "Déposez ici un CSV, une liste texte ou un export JSON, ou choisissez un fichier",
    alias_import_choose_file: "Choisir un fichier",
    alias_import_preview_title: "Aperçu",
    alias_import_will_import: "Sera importé",
    alias_import_already_exists: "Existe déjà",
    alias_import_unsupported_domain: "Domaine non pris en charge",
    alias_import_skip_existing: "Ignorer les existants",
    alias_import_update_existing: "Réactiver si désactivé",
    alias_import_confirm: "Importer {{count}} alias",
    alias_import_confirm_one: "Importer {{count}} alias",
    alias_import_summary_created: "{{count}} importés",
    alias_import_summary_created_one: "{{count}} importé",
    alias_import_summary_re_enabled: "{{count}} réactivés",
    alias_import_summary_re_enabled_one: "{{count}} réactivé",
    alias_import_summary_skipped: "{{count}} existaient déjà",
    alias_import_summary_skipped_one: "{{count}} existait déjà",
    alias_import_summary_invalid: "{{count}} non valides",
    alias_import_summary_invalid_one: "{{count}} non valide",
    alias_import_summary_unselected: "{{count}} non sélectionnés",
    alias_import_summary_unselected_one: "{{count}} non sélectionné",
    alias_import_summary_failed: "{{count}} en échec",
    alias_import_failed_hint:
      "Une adresse ne peut pas être importée si elle est déjà utilisée, y compris sur un autre compte Aster Mail, si elle a déjà été utilisée ou si vous avez atteint la limite d'alias de votre forfait.",
    alias_import_error_no_aliases:
      "Aucun alias importable trouvé dans ce fichier.",
    alias_import_protonpass_encrypted_error:
      "Cet export Proton Pass est chiffré. Utilisez « Exporter sans chiffrement » dans Proton Pass, puis réimportez.",
    alias_import_target_domain: "Importer vers",
    alias_import_invalid: "Non valide",
    alias_import_col_address: "Adresse",
    alias_import_col_status: "Statut",
    alias_pref_section: "Préférences",
    alias_pref_default_domain: "Domaine par défaut",
    alias_pref_default_domain_desc:
      "Domaine utilisé lors de la création de nouveaux alias.",
    alias_pref_sender_format: "Format d'affichage de l'expéditeur",
    alias_pref_sender_format_desc:
      "Comment les noms d'expéditeur apparaissent lorsque les e-mails sont redirigés vers votre alias.",
    alias_pref_sender_via: "Nom via e-mail",
    alias_pref_sender_at: "Nom - e-mail at domaine",
    alias_pref_readable_reverse: "Inclure l'expéditeur dans les alias inversés",
    alias_pref_readable_reverse_desc:
      "Les nouveaux alias inversés utiliseront l'adresse de l'expéditeur afin que vous puissiez voir d'un coup d'œil qui vous écrit.",
    alias_pref_always_expand: "Toujours afficher les détails de l'alias",
    alias_pref_always_expand_desc:
      "Affiche le panneau complet des paramètres de l'alias par défaut au lieu de le masquer derrière l'icône d'engrenage.",
    alias_pref_unsubscribe_action: "Action du bouton de désabonnement",
    alias_pref_unsubscribe_action_desc:
      "Ce qui se passe lorsque vous cliquez sur le bouton de désabonnement d'un e-mail redirigé.",
    alias_pref_unsubscribe_preserve: "Utiliser la politique d'origine",
    alias_pref_unsubscribe_disable_alias: "Désactiver l'alias",
    alias_pref_unsubscribe_block_contact: "Bloquer l'expéditeur",
    alias_pref_disabled_response: "Réponse aux e-mails bloqués",
    alias_pref_disabled_response_desc:
      "Ce qui se passe lorsqu'un expéditeur bloqué vous écrit, ou lorsque quelqu'un écrit à un alias ou une adresse désactivés.",
    alias_pref_disabled_ignore: "Ignorer silencieusement",
    alias_pref_disabled_reject: "Rejeter (renvoyer)",
    alias_pref_delete_action: "Lors de la suppression d'un alias",
    alias_pref_delete_action_desc:
      "Choisissez si les alias supprimés vont à la corbeille (récupérables pendant 30 jours) ou sont supprimés immédiatement.",
    alias_pref_sender_format_info:
      "Comment le nom de l'expéditeur apparaît dans les e-mails redirigés.",
    alias_pref_readable_reverse_info:
      "Lorsque cette option est activée, les adresses d'alias inversé incluent l'e-mail de l'expéditeur pour identifier l'auteur d'un coup d'œil.",
    alias_pref_always_expand_info:
      "Affiche automatiquement le panneau de réglages complet de chaque alias au lieu de le masquer derrière l'icône d'engrenage.",
    alias_pref_unsubscribe_action_info:
      "Ce qui se passe lorsque vous cliquez sur le bouton de désabonnement dans un e-mail redirigé.",
    alias_pref_disabled_response_info:
      "Si vous choisissez d'ignorer, l'expéditeur n'est informé de rien. Les e-mails d'un expéditeur bloqué suivent votre réglage de blocage, comme le déplacement vers le dossier Spam, et les e-mails envoyés à un alias ou une adresse désactivés sont supprimés. Si vous choisissez de rejeter, l'e-mail est refusé et l'expéditeur reçoit un avis indiquant qu'il n'a pas été distribué.",
    alias_pref_delete_action_info:
      "Mettre à la corbeille garde les alias supprimés récupérables pendant 30 jours. Supprimer immédiatement les retire définitivement.",
    alias_pref_delete_trash: "Mettre à la corbeille",
    alias_pref_delete_immediate: "Supprimer immédiatement",
    alias_activity_title: "Activité (14 derniers jours)",
    alias_activity_received: "{{count}} reçu(s)",
    alias_activity_forwarded: "{{count}} transféré(s)",
    alias_activity_blocked: "{{count}} bloqué(s)",
    alias_activity_empty: "Aucune activité pour l'instant",
    alias_transfer: "Transférer l'alias",
    alias_transfer_title: "Transférer l'alias",
    alias_transfer_warning:
      "Une fois transféré, vous n'aurez plus accès à cet alias.",
    alias_transfer_recipient_label: "E-mail du destinataire",
    alias_transfer_recipient_placeholder: "utilisateur@astermail.org",
    alias_transfer_confirm: "Transférer",
    alias_transfer_success: "Alias transféré.",
    low_network_mode_section_title: "Performances",
    low_network_mode_label: "Mode réseau réduit",
    low_network_mode_description:
      "Ignore les photos de profil, les favicons, les images externes et le préchargement des e-mails, et affiche tous les e-mails en texte brut. Utile sur les connexions lentes ou limitées.",
    low_network_mode_active_banner: "Mode réseau réduit actif",
    info_saved_images_title: "Que sont les images enregistrées ?",
    info_saved_images_description:
      "Lorsque vous ouvrez un message, Aster conserve une copie chiffrée de ses images sur cet appareil, afin que sa réouverture ne contacte pas l'expéditeur. Les effacer libère de l'espace sur cet appareil et ne supprime aucun e-mail. Les images sont de nouveau téléchargées la prochaine fois que vous ouvrez un message qui les contient.",
    info_low_network_mode_title: "Que fait le mode réseau réduit ?",
    info_low_network_mode_description:
      "Bloque toutes les requêtes réseau non essentielles pour garder Aster utilisable sur les connexions lentes ou limitées. Désactive les photos de profil, les logos d'expéditeur, les favicons de domaine, les images externes dans les e-mails, le préchargement des e-mails, les polices personnalisées, les aperçus de pièces jointes et les sons de notification. Tous les e-mails sont affichés en texte brut, et les fils de discussion sont limités à 4 messages. Le mode réseau faible s'active automatiquement sur les connexions 2G ou Économiseur de données. Vous pouvez aussi l'activer en ajoutant ?low_bandwidth=1 à l'URL.",
    fam_org_tab_overview: "Aperçu",
    fam_org_tab_members: "Membres",
    fam_org_tab_groups: "Groupes",
    fam_org_tab_activity: "Activité",
    fam_org_tab_filters: "Filtres",
    fam_org_tab_domains: "Domaines",
    fam_org_tab_security: "Sécurité",
    fam_org_tab_retention: "Conservation des données",
    fam_org_groups_name_placeholder: "Nom du groupe",
    fam_org_groups_prefix_placeholder: "Préfixe",
    fam_org_groups_domain_placeholder: "Sélectionner un domaine",
    fam_org_groups_create: "Créer",
    fam_org_groups_info_title: "Groupes de l'organisation",
    fam_org_groups_info_desc:
      "Un groupe rassemble plusieurs membres sous une seule adresse partagée. Le courrier envoyé à l'adresse du groupe est distribué à chacun de ses membres, ce qui convient bien aux boîtes partagées comme family@ ou parents@. Le préfixe d'e-mail est facultatif.",
    fam_org_groups_prefix_hint:
      "Saisissez un préfixe pour attribuer une adresse e-mail de groupe",
    fam_org_groups_address_preview: "Adresse du groupe : ",
    fam_org_groups_address_in_use:
      "Cette adresse est déjà utilisée par un alias ou un autre groupe",
    fam_org_groups_empty_title: "Aucun groupe pour l'instant",
    fam_org_groups_empty_desc:
      "Créez un groupe pour acheminer le courrier vers plusieurs membres de la famille à la fois.",
    fam_org_groups_has_email_title: "Possède une adresse e-mail",
    fam_org_member_groups_empty_title: "Aucun groupe pour l'instant",
    fam_org_member_groups_empty_desc:
      "Vous n'avez encore été ajouté à aucun groupe.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Supprimer le groupe",
    fam_org_groups_no_members: "Aucun membre.",
    fam_org_groups_add_someone: "Ajouter quelqu'un",
    fam_org_groups_remove: "Retirer",
    fam_org_groups_remove_from_group: "Retirer du groupe",
    fam_org_groups_select_member: "Sélectionner un membre...",
    fam_org_groups_add: "Ajouter",
    fam_org_groups_cancel: "Annuler",
    fam_org_groups_add_member: "Ajouter un membre",
    fam_org_groups_delete_title: "Supprimer le groupe ?",
    fam_org_groups_delete_body:
      "Cette action supprimera définitivement ce groupe et en retirera tous les membres. Elle est irréversible.",
    fam_org_groups_delete_confirm: "Supprimer le groupe",
    fam_org_groups_created: "Groupe créé",
    fam_org_groups_deleted: "Groupe supprimé",
    fam_org_groups_member_added: "Membre ajouté",
    fam_org_groups_member_removed: "Membre retiré",
    fam_org_groups_load_failed: "Impossible de charger les groupes",
    fam_org_groups_members_load_failed: "Impossible de charger les membres",
    fam_org_groups_create_failed: "Impossible de créer le groupe",
    fam_org_groups_delete_failed: "Impossible de supprimer le groupe",
    fam_org_groups_remove_failed: "Impossible de retirer le membre",
    fam_org_groups_add_failed: "Impossible d'ajouter le membre",
    fam_org_groups_search_placeholder: "Rechercher des membres...",
    fam_org_groups_no_available: "Aucun membre disponible à ajouter",
    fam_org_event_member_joined: "Membre ajouté",
    fam_org_event_member_removed: "Membre retiré",
    fam_org_event_member_left: "Membre parti",
    fam_org_event_admin_transferred: "Administration transférée",
    fam_org_event_group_created: "Groupe créé",
    fam_org_event_group_deleted: "Groupe supprimé",
    fam_org_event_filter_created: "Filtre créé",
    fam_org_event_domain_shared: "Domaine partagé",
    fam_org_event_retention_updated: "Conservation mise à jour",
    fam_org_event_security_policy_updated: "Sécurité mise à jour",
    fam_org_event_invite_sent: "Invitation envoyée",
    fam_org_event_invite_revoked: "Invitation révoquée",
    fam_org_event_storage_updated: "Stockage mis à jour",
    fam_org_event_security_notify_sent: "Rappel 2FA envoyé",
    fam_org_activity_someone: "Quelqu'un",
    fam_org_activity_member_joined: "{{target}} a rejoint la famille",
    fam_org_activity_member_joined_generic: "Un membre a rejoint",
    fam_org_activity_member_removed: "{{actor}} a retiré {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} a retiré un membre",
    fam_org_activity_member_left: "{{target}} a quitté la famille",
    fam_org_activity_member_left_generic: "Un membre est parti",
    fam_org_activity_admin_transferred:
      "{{actor}} a transféré l'administration à {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} a transféré l'administration",
    fam_org_activity_group_created: "{{actor}} a créé un groupe",
    fam_org_activity_group_deleted: "{{actor}} a supprimé un groupe",
    fam_org_activity_filter_created: "{{actor}} a créé un filtre",
    fam_org_activity_domain_shared:
      "{{actor}} a partagé un domaine avec {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} a partagé un domaine",
    fam_org_activity_retention_updated:
      "{{actor}} a mis à jour la politique de conservation",
    fam_org_activity_security_policy_updated:
      "{{actor}} a mis à jour la politique de sécurité",
    fam_org_activity_security_notify_sent:
      "{{actor}} a envoyé un rappel 2FA aux membres",
    fam_org_activity_invite_sent: "{{actor}} a invité {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} a envoyé une invitation",
    fam_org_activity_invite_revoked:
      "{{actor}} a révoqué l'invitation de {{target}}",
    fam_org_activity_invite_revoked_generic:
      "{{actor}} a révoqué une invitation",
    fam_org_activity_storage_updated:
      "{{actor}} a mis à jour le stockage de {{target}}",
    fam_org_activity_storage_updated_generic:
      "{{actor}} a mis à jour le stockage",
    fam_org_activity_events: "{{count}} événements",
    fam_org_activity_events_plural: "{{count}} événements",
    fam_org_activity_search_placeholder: "Rechercher une activité...",
    fam_org_activity_all_events: "Tous les événements",
    fam_org_activity_empty_title: "Aucune activité pour l'instant",
    fam_org_activity_empty_desc:
      "Les arrivées de membres, les changements de sécurité et les actions administratives apparaîtront ici.",
    fam_org_activity_cat_member_joins: "Arrivées de membres",
    fam_org_activity_cat_security_changes: "Changements de sécurité",
    fam_org_activity_cat_filter_updates: "Mises à jour de filtres",
    fam_org_activity_cat_domain_sharing: "Partage de domaines",
    fam_org_activity_cat_storage_changes: "Changements de stockage",
    fam_org_activity_cat_invite_activity: "Activité des invitations",
    fam_org_activity_load_more: "Charger plus",
    fam_org_activity_load_failed: "Impossible de charger l'activité",
    fam_org_filter_field_from: "Expéditeur",
    fam_org_filter_field_to: "Destinataire",
    fam_org_filter_field_domain: "Domaine",
    fam_org_filter_field_subject: "Objet",
    fam_org_filter_field_ip: "IP de l'expéditeur",
    fam_org_filter_action_trash: "Mettre à la corbeille",
    fam_org_filter_action_block: "Bloquer",
    fam_org_filter_action_archive: "Archiver",
    fam_org_filter_action_tag: "Étiqueter",
    fam_org_filter_action_redirect: "Rediriger",
    fam_org_filter_disable: "Désactiver le filtre",
    fam_org_filter_enable: "Activer le filtre",
    fam_org_filter_delete: "Supprimer le filtre",
    fam_org_filters_heading: "Filtres de l'organisation",
    fam_org_filters_info_title: "Filtres de l'organisation",
    fam_org_filters_info_desc:
      "Règles pour les e-mails entrants de votre famille. Aster Mail enregistre ces règles, mais ne les applique pas aux messages.",
    fam_org_filters_new: "Nouveau filtre",
    fam_org_filters_subtitle:
      "Aster Mail enregistre ces filtres, mais ne les applique pas aux messages.",
    fam_org_filters_modal_title: "Nouveau filtre d'organisation",
    fam_org_filters_modal_desc:
      "Aster Mail enregistre ce filtre, mais ne l'applique pas aux messages.",
    fam_org_filters_name_label: "Nom du filtre",
    fam_org_filters_name_placeholder: "ex. Bloquer un domaine indésirable",
    fam_org_filters_condition_label: "Condition",
    fam_org_filters_condition_info_title: "Condition",
    fam_org_filters_condition_info_desc:
      "Choisissez quelle partie d'un e-mail entrant comparer (expéditeur, destinataire, objet, domaine ou IP de l'expéditeur) et la valeur à rechercher. Aster Mail enregistre ce filtre, mais ne l'applique pas aux messages.",
    fam_org_filters_field_from_option: "Expéditeur (de)",
    fam_org_filters_field_to_option: "Destinataire (à)",
    fam_org_filters_field_domain_option: "Domaine",
    fam_org_filters_field_subject_option: "Objet",
    fam_org_filters_field_ip_option: "IP de l'expéditeur",
    fam_org_filters_value_placeholder: "valeur, domaine, mot-clé...",
    fam_org_filters_action_label: "Action",
    fam_org_filters_action_info_title: "Action",
    fam_org_filters_action_info_desc:
      "Que faire du courrier qui correspond à la condition : le déplacer vers la corbeille, bloquer l'expéditeur, l'archiver, l'étiqueter ou le rediriger vers une autre adresse. Aster Mail enregistre ce filtre, mais ne l'applique pas aux messages.",
    fam_org_filters_action_trash_option: "Mettre à la corbeille",
    fam_org_filters_action_block_option: "Bloquer l'expéditeur",
    fam_org_filters_action_archive_option: "Archiver",
    fam_org_filters_action_tag_option: "Étiqueter",
    fam_org_filters_action_redirect_option: "Rediriger",
    fam_org_filters_cancel: "Annuler",
    fam_org_filters_create: "Créer le filtre",
    fam_org_filters_empty_title: "Aucun filtre d'organisation",
    fam_org_filters_empty_desc:
      "Les filtres que vous enregistrez pour votre forfait familial s'affichent ici.",
    fam_org_filters_created: "Filtre créé",
    fam_org_filters_deleted: "Filtre supprimé",
    fam_org_filters_load_failed: "Impossible de charger les filtres",
    fam_org_filters_create_failed: "Impossible de créer le filtre",
    fam_org_filters_update_failed: "Impossible de mettre à jour le filtre",
    fam_org_filters_delete_failed: "Impossible de supprimer le filtre",
    fam_org_domains_subtitle:
      "Partagez des domaines personnalisés pour que les membres de la famille puissent y créer des alias.",
    fam_org_domains_loading: "Chargement...",
    fam_org_domains_empty_title:
      "Aucun domaine personnalisé dans cette famille",
    fam_org_domains_empty_desc:
      "Les domaines personnalisés permettent aux membres de la famille d'envoyer depuis leurs propres adresses @yourdomain.com.",
    fam_org_domains_add_domain: "Ajouter un domaine",
    fam_org_domains_verified: "Vérifié",
    fam_org_domains_unverified: "Non vérifié",
    fam_org_domains_owned_by: "Détenu par {{name}}",
    fam_org_domains_share: "Partager",
    fam_org_domains_share_enabled_title: "Partager avec les membres",
    fam_org_domains_share_disabled_title:
      "Vérifiez d'abord DKIM pour activer le partage",
    fam_org_domains_add_member_placeholder: "Ajouter un membre...",
    fam_org_domains_add_btn: "Ajouter",
    fam_org_domains_done: "Terminé",
    fam_org_domains_shared_with: "Actuellement partagé avec",
    fam_org_domains_revoke: "Révoquer",
    fam_org_domains_shared: "Domaine partagé",
    fam_org_domains_revoked: "Partage de domaine révoqué",
    fam_org_domains_share_failed: "Impossible de partager le domaine",
    fam_org_domains_revoke_failed:
      "Impossible de révoquer le partage du domaine",
    fam_org_domains_load_failed: "Impossible de charger les domaines",
    fam_org_2fa_banner:
      "{{count}} membres n'ont pas activé l'authentification à deux facteurs",
    fam_org_2fa_banner_plural: "{{count}} membres n'ont pas activé la 2FA",
    fam_org_2fa_send_reminder: "Envoyer un rappel",
    fam_org_2fa_sending: "Envoi...",
    fam_org_2fa_reminder_sent: "Rappel envoyé",
    fam_org_2fa_reminder_sent_toast: "Rappel envoyé à {{count}} membres",
    fam_org_2fa_reminder_sent_toast_one: "Rappel envoyé à {{count}} membre",
    fam_org_2fa_reminder_rate_limited:
      "Un rappel a déjà été envoyé récemment. Vous pourrez en envoyer un autre dans 24 heures.",
    fam_org_2fa_reminder_failed: "Impossible d'envoyer le rappel",
    fam_org_2fa_dismiss: "Ignorer",
    fam_org_2fa_summary:
      "{{withCount}} membres sur {{total}} ont activé la 2FA",
    fam_org_sec_require_2fa: "Exiger l'authentification à deux facteurs",
    fam_org_sec_require_2fa_desc:
      "Tous les membres doivent activer la 2FA pour accéder à leur compte",
    fam_org_sec_require_2fa_info_title:
      "Exiger l'authentification à deux facteurs",
    fam_org_sec_require_2fa_info_desc:
      "Les membres seront invités à configurer l'authentification à deux facteurs et ne pourront pas accéder à leur boîte aux lettres tant qu'ils ne l'auront pas fait. Fortement recommandé pour chaque forfait Famille.",
    fam_org_sec_active: "Actif",
    fam_org_sec_grace: "Période de grâce pour les nouveaux membres",
    fam_org_sec_grace_desc:
      "Jours avant l'application de la 2FA après l'arrivée",
    fam_org_sec_grace_info_title: "Période de grâce pour les nouveaux membres",
    fam_org_sec_grace_info_desc:
      "Combien de jours un membre nouvellement arrivé peut utiliser son compte avant que la 2FA ne devienne obligatoire. Réglez sur 0 pour l'exiger immédiatement à l'arrivée.",
    fam_org_sec_days: "jours",
    fam_org_sec_max_sessions: "Sessions actives maximales par membre",
    fam_org_sec_max_sessions_desc:
      "Limitez les connexions simultanées sur les appareils. Laissez vide pour aucune limite.",
    fam_org_sec_max_sessions_info_title:
      "Sessions actives maximales par membre",
    fam_org_sec_max_sessions_info_desc:
      "Le nombre maximal d'appareils ou de navigateurs sur lesquels un membre peut être connecté à la fois. Lorsque la limite est dépassée, la session la plus ancienne est déconnectée.",
    fam_org_sec_no_limit: "Aucune limite",
    fam_org_sec_sessions: "sessions",
    fam_org_sec_auto_signout: "Déconnexion automatique après",
    fam_org_sec_auto_signout_desc:
      "Déconnecter les membres après N heures d'inactivité.",
    fam_org_sec_auto_signout_info_title: "Déconnexion automatique après",
    fam_org_sec_auto_signout_info_desc:
      "Déconnecte automatiquement les membres après ce nombre d'heures sans activité, les obligeant à se reconnecter. Laissez vide pour ne jamais expirer.",
    fam_org_sec_never: "Jamais",
    fam_org_sec_hours: "heures",
    fam_org_sec_saving: "Enregistrement...",
    fam_org_sec_loading: "Chargement...",
    fam_org_sec_compliance: "Conformité des membres",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Pas de 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} sessions actives",
    fam_org_sec_session_count_plural: "{{count}} sessions actives",
    fam_org_sec_no_sessions: "Aucune session active",
    fam_org_sec_last_seen: "vu pour la dernière fois {{time}}",
    fam_org_sec_never_signed_in: "Jamais connecté",
    fam_org_sec_load_failed: "Impossible de charger les paramètres de sécurité",
    fam_org_sec_save_failed: "Impossible d'enregistrer les modifications",
    fam_org_ret_intro:
      "Définissez combien de jours les e-mails restent dans la corbeille et les indésirables avant d'être supprimés définitivement. Si vous laissez un champ vide, le forfait familial ne fixe aucune limite. Les limites s'appliquent uniquement lorsque « Appliquer à tous les membres » est activé.",
    fam_org_ret_loading: "Chargement...",
    fam_org_ret_trash: "Corbeille",
    fam_org_ret_trash_hint:
      "Supprimer automatiquement le courrier de la corbeille",
    fam_org_ret_trash_info:
      "Les messages sont définitivement supprimés ce nombre de jours après leur placement dans la corbeille.",
    fam_org_ret_spam: "Indésirables",
    fam_org_ret_spam_hint:
      "Supprimer automatiquement les indésirables (par défaut 30 jours)",
    fam_org_ret_spam_info:
      "Les messages dans les indésirables sont purgés après ce nombre de jours. La plupart des fournisseurs utilisent 30 par défaut.",
    fam_org_ret_sent: "Envoyés",
    fam_org_ret_sent_hint: "Enregistré, mais non appliqué",
    fam_org_ret_sent_info:
      "Aster Mail enregistre cette limite, mais ne supprime pas d'e-mails envoyés pour autant.",
    fam_org_ret_all_mail: "Tout le courrier",
    fam_org_ret_all_mail_hint: "Enregistré, mais non appliqué",
    fam_org_ret_all_mail_info:
      "Aster Mail enregistre cette limite, mais ne supprime aucun e-mail pour autant.",
    fam_org_ret_off: "Désactivé",
    fam_org_ret_days: "jours",
    fam_org_ret_enforce: "Appliquer à tous les membres",
    fam_org_ret_enforce_info_title: "Appliquer à tous les membres",
    fam_org_ret_enforce_info_desc:
      "Lorsque ce réglage est activé, les limites de la corbeille et des indésirables s'appliquent à votre compte, et Aster Mail demande aux membres de les accepter. Les limites prennent effet 7 jours après l'acceptation d'un membre. Lorsqu'il est désactivé, Aster Mail enregistre les limites, mais ne les applique à aucun compte.",
    fam_org_ret_enforce_on_desc:
      "Activé. Les limites de la corbeille et des indésirables s'appliquent à votre compte et aux membres qui les acceptent.",
    fam_org_ret_enforce_off_desc:
      "Désactivé. Aster Mail enregistre ces limites, mais ne les applique à aucun compte.",
    fam_org_ret_saving: "Enregistrement...",
    fam_org_ret_confirm_title: "Appliquer la conservation à tous les membres ?",
    fam_org_ret_confirm_body:
      "Les e-mails de la corbeille et des indésirables qui dépassent ces limites sont supprimés définitivement de votre compte. Lorsqu'une personne rejoint votre forfait familial, Aster Mail lui demande d'accepter les limites, qui prennent effet sur son compte 7 jours plus tard. Vous ne pouvez pas récupérer les e-mails supprimés.",
    fam_org_ret_confirm_cancel: "Annuler",
    fam_org_ret_confirm_action: "Appliquer à tous les membres",
    fam_org_ret_load_failed:
      "Impossible de charger les paramètres de conservation",
    fam_org_ret_save_failed: "Impossible d'enregistrer les modifications",
    controlled_by_family_admin: "Contrôlé par un administrateur de la famille",
    fam_consent_title: "Consentement des membres requis",
    fam_consent_body:
      "Cette modification concerne l'ensemble de votre forfait familial. Une demande de consentement sera envoyée à {{count}} membre(s). La modification ne prendra effet qu'une fois que tous les membres auront accepté.",
    fam_consent_cancel: "Annuler",
    fam_consent_send: "Envoyer la demande de consentement",
    fam_consent_sent_toast:
      "Demande de consentement envoyée à tous les membres",
    fam_consent_send_failed: "Impossible d'envoyer la demande de consentement",
    fam_consent_banner:
      "Modifications de votre administrateur familial en attente de votre accord : {{count}}",
    fam_consent_member_title: "Demandes de consentement de l'administrateur",
    fam_consent_member_from: "Demandé par {{name}}",
    fam_consent_member_accept: "Accepter",
    fam_consent_member_decline: "Refuser",
    fam_consent_member_accepted_toast: "Modification acceptée",
    fam_consent_member_declined_toast: "Modification refusée",
    family_rule_join:
      "Ce forfait familial supprime définitivement les anciens e-mails de la corbeille et des indésirables. Si vous rejoignez le forfait, vous acceptez ces limites pour votre compte.",
    family_rule_line: "{{name}} : {{value}}",
    family_rule_not_set: "Aucune limite définie par le forfait familial",
    family_rule_changed:
      "La règle de suppression de la famille a changé. Vérifiez les nouvelles limites avant de continuer.",
    family_rule_claim_title: "Vérifiez la règle de suppression de la famille",
    family_rule_claim_body:
      "Ce forfait familial supprime définitivement les anciens e-mails de la corbeille et des indésirables. Si vous continuez, vous acceptez ces limites pour votre nouveau compte.",
    family_rule_claim_accept: "Accepter et continuer",
    fam_rule_question_title: "Règle de suppression de votre forfait familial",
    fam_rule_question_body:
      "L'administrateur de votre famille a défini des limites pour les e-mails de la corbeille et des indésirables. Si vous acceptez, les e-mails qui dépassent ces limites sont supprimés définitivement de votre compte à partir de 7 jours après votre acceptation. Cela inclut les e-mails que vous avez déjà.",
    fam_rule_question_earlier:
      "Les limites que vous avez acceptées auparavant s'appliquent jusqu'à 7 jours après votre acceptation des nouvelles.",
    fam_rule_question_decline:
      "Si vous refusez, seules vos propres limites s'appliquent. Elles peuvent être plus courtes que celles de la famille, et les e-mails sont alors supprimés plus tôt.",
    fam_rule_accepted_toast: "Règle de suppression acceptée",
    fam_rule_declined_toast:
      "Règle de suppression refusée. Vos propres limites s'appliquent.",
    fam_rule_wait_title: "La règle de suppression commence le {{date}}",
    fam_rule_wait_body:
      "Vous avez accepté ces limites. À partir du {{date}}, les anciens e-mails de la corbeille et des indésirables sont supprimés définitivement de votre compte selon cette règle.",
    fam_rule_wait_note:
      "Si vous annulez, cette règle ne prend pas effet et les limites qui s'appliquent aujourd'hui à votre compte restent en place. Elles peuvent être plus courtes que les limites de la famille, et les e-mails sont alors supprimés plus tôt.",
    fam_rule_decline_waiting:
      "Si vous refusez, la règle que vous avez acceptée auparavant ne prend pas effet et les limites qui s'appliquent aujourd'hui à votre compte restent en place. Elles peuvent être plus courtes que les limites de la famille, et les e-mails sont alors supprimés plus tôt.",
    fam_rule_wait_cancel: "Annuler la règle",
    fam_rule_canceled_toast: "Règle de suppression annulée",
    fam_rule_decline_keeps:
      "Si vous refusez, les limites que vous avez acceptées auparavant restent en place.",
    fam_rule_decline_legacy:
      "Votre compte suit déjà les limites du forfait familial. Si vous refusez, vos propres limites s'appliquent à la place. Elles peuvent être plus courtes que celles de la famille, et les e-mails sont alors supprimés plus tôt.",
    fam_rule_declined_earlier_toast:
      "Règle de suppression refusée. Les limites que vous avez acceptées auparavant restent en place.",
    fam_consent_retention_warning:
      "Si cette modification est appliquée, les e-mails de la corbeille et des indésirables qui dépassent les nouvelles limites sont supprimés définitivement de votre compte, y compris ceux que vous avez déjà. La suppression commence 7 jours après l'application de la modification.",
    fam_consent_retention_binds:
      "Si cette modification est appliquée, les limites de la famille pour la corbeille et les indésirables s'appliquent à vous, même si vous les avez refusées auparavant. Les e-mails qui dépassent ces limites sont alors supprimés définitivement de votre compte.",
    fam_consent_not_enforced:
      "{{name}} : ce réglage est enregistré, mais Aster Mail ne le fait pas respecter.",
    fam_consent_filter_not_enforced:
      "Ce filtre est enregistré, mais Aster Mail ne l'applique pas aux e-mails entrants.",
    fam_consent_unknown_title:
      "Modification demandée de votre forfait familial",
    fam_consent_unreadable:
      "Aster Mail ne peut pas afficher les détails de cette modification, vous ne pouvez donc pas l'accepter. Vous pouvez la refuser.",
    fam_consent_filter_type: "Type",
    fam_consent_filter_allow: "Autoriser",
    fam_consent_filter_scope: "S'applique à",
    fam_consent_filter_scope_all: "Toute la famille",
    fam_consent_filter_scope_members: "Membres uniquement",
    fam_consent_answer_failed:
      "Impossible d'enregistrer votre réponse. Réessayez.",
    fam_consent_change: "{{name}} : de {{old}} à {{new}}",
    fam_consent_note: "Note de l'administrateur : {{note}}",
    fam_consent_withdrawn:
      "Cette demande a été retirée. Vous n'avez pas besoin de répondre.",
    fam_consent_changed:
      "Cette demande a changé. Vérifiez-la et répondez à nouveau.",
    fam_consent_gone: "Cette demande a déjà été traitée ou a expiré.",
    fam_consent_imap: "Accès IMAP et SMTP",
    fam_consent_forwarding: "Bloquer le transfert vers des adresses externes",
    fam_ret_member_answers:
      "Réponses des membres : {{accepted}} acceptées, {{waiting}} en attente, {{declined}} refusées",
    fam_ret_save_withdraws:
      "L'enregistrement d'une modification ici retire toute demande de consentement en cours concernant ces limites.",
    fam_org_event_consent_request_cancelled: "Demande de consentement retirée",
    fam_org_activity_consent_request_cancelled:
      "Une demande de consentement a été retirée après une action de {{actor}}",
    fam_ret_unsaved_consent:
      "Les modifications nécessitent le consentement des membres avant d'être enregistrées",
    fam_ret_request_consent: "Demander le consentement",
    fam_consent_retention_desc:
      "Mettre à jour la politique de conservation des données affectant tous les comptes membres",
    fam_consent_filter_create_desc:
      "Ajouter une règle de filtrage pour tous les membres de l'organisation",
    fam_consent_filter_enable_desc:
      "Activer une règle de filtrage pour tous les membres de l'organisation",
    fam_consent_security_desc:
      "Mettre à jour la politique de sécurité affectant tous les comptes membres",
    fam_org_member_storage_updated: "Stockage mis à jour",
    fam_org_member_save: "Enregistrer",
    fam_org_member_cancel: "Annuler",
    fam_org_member_no_2fa: "Pas de 2FA",
    fam_org_member_last_seen: "Vu pour la dernière fois {{time}}",
    fam_org_member_pool_remaining: "{{count}} Go restants dans le pool",
    fam_org_time_never_seen: "Jamais vu",
    fam_org_time_just_now: "à l'instant",
    fam_org_time_minutes: "il y a {{count}} minutes",
    fam_org_time_hour: "il y a {{count}} heure",
    fam_org_time_hours: "il y a {{count}} heures",
    fam_org_time_yesterday: "Hier",
    fam_org_time_days: "il y a {{count}} jours",
    fam_org_time_month: "il y a {{count}} mois",
    fam_org_time_months: "il y a {{count}} mois",
    fam_org_time_year: "il y a {{count}} an",
    fam_org_time_years: "il y a {{count}} ans",
    fam_org_time_today: "aujourd'hui",
    fam_org_time_one_day_ago: "il y a 1 jour",
    fam_org_grace_banner:
      "Votre forfait Famille expire le {{date}}. Renouvelez-le pour conserver l'accès.",
    fam_org_grace_banner_expired:
      "Votre forfait Famille a expiré le {{date}}. Renouvelez-le pour rétablir l'accès.",
    fam_org_grace_banner_soon:
      "Votre forfait Famille expire bientôt. Renouvelez-le pour conserver l'accès.",
    fam_org_cancelled_banner:
      "Votre forfait Famille a été annulé. Les membres perdront l'accès.",
    fam_org_manage_billing: "Gérer la facturation",
    fam_org_heading: "Famille",
    fam_org_status_active: "Actif",
    fam_org_status_expiring: "Expire bientôt",
    fam_org_status_expired: "Expiré",
    fam_org_status_cancelled: "Annulé",
    fam_org_members_count:
      "{{used}} places sur {{max}} utilisées, {{count}} places disponibles",
    fam_org_members_count_plural:
      "{{used}} places sur {{max}} occupées, {{seats}} places disponibles",
    fam_seats_breakdown:
      "{{members}} membres, {{invites}} invitations, {{reserved}} adresses réservées",
    fam_org_setting_up: "Configuration de votre forfait Famille...",
    fam_org_refresh: "Actualiser",
    fam_org_checklist_title: "Démarrez avec votre forfait Famille",
    fam_org_checklist_subscribe: "Souscrire à un forfait Famille",
    fam_org_checklist_invite: "Invitez votre premier membre",
    fam_org_checklist_security: "Vérifiez les paramètres de sécurité",
    fam_org_back_to_family: "Famille",
    fam_org_section_people: "Personnes",
    fam_org_section_controls: "Contrôles",
    fam_org_meter_seats: "Places",
    fam_org_meter_assigned: "Stockage attribué",
    fam_org_unassigned_value: "{{size}} non attribué",
    fam_org_you_manage: "Vous gérez cette formule",
    fam_org_you_are_member: "Vous êtes membre de cette formule",
    fam_org_leave_desc: "Retirer votre compte de cette formule familiale",
    fam_org_invite_title: "Inviter quelqu'un",
    fam_org_row_members_desc: "Invitez des personnes et gérez leur stockage",
    fam_org_row_kids_desc: "Créez des adresses pour les enfants",
    fam_org_row_shared_desc:
      "Boîtes aux lettres utilisables par plusieurs membres",
    fam_org_row_groups_desc: "Adresses qui distribuent à plusieurs membres",
    fam_org_row_filters_desc: "Règles appliquées au courrier de chaque membre",
    fam_org_row_domains_desc:
      "Domaines personnalisés partagés avec les membres",
    fam_org_row_security_desc:
      "Exigences de double authentification et de connexion",
    fam_org_row_retention_desc:
      "Durée de conservation du courrier de la famille",
    fam_org_row_activity_desc: "Modifications récentes de la formule familiale",
    fam_org_n_members: "{{count}} membres",
    fam_org_n_members_one: "{{count}} membre",
    fam_org_n_members_other: "{{count}} membres",
    fam_org_n_invites: "{{count}} invitations",
    fam_org_n_invites_one: "{{count}} invitation",
    fam_org_n_invites_other: "{{count}} invitations",
    fam_org_n_reserved: "{{count}} adresses réservées",
    fam_org_n_reserved_one: "{{count}} adresse réservée",
    fam_org_n_reserved_other: "{{count}} adresses réservées",
    fam_org_assigned_of_total: "{{used}} sur {{total}} attribués",
    fam_org_stat_members: "Membres",
    fam_org_stat_storage_used: "Stockage utilisé",
    fam_org_stat_unassigned: "Non attribué",
    fam_org_stat_seats_available: "{{count}} places disponibles",
    fam_org_stat_seats_available_plural: "{{count}} places disponibles",
    fam_org_stat_pending: "{{count}} en attente",
    fam_org_stat_of_total: "sur {{total}} au total",
    fam_org_preview_more: "+{{count}} de plus",
    fam_org_preview_owner: "Propriétaire",
    fam_org_preview_manage: "Gérer",
    fam_org_summary_security: "Sécurité",
    fam_org_summary_checking: "Vérification de la conformité...",
    fam_org_summary_all_2fa: "Tous les membres ont la 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} ont la 2FA",
    fam_org_seats_full_notice:
      "Les 2 places sont utilisées. Passez au forfait Famille pour jusqu'à 6 membres.",
    fam_org_upgrade: "Mettre à niveau",
    fam_org_manage_billing_plan:
      "Gérer la facturation et les changements de forfait",
    fam_org_no_members_title: "Aucun membre pour l'instant",
    fam_org_no_members_desc: "Invitez quelqu'un à partager ce forfait Famille",
    fam_org_members_info_title: "Membres",
    fam_org_members_info_desc:
      "Toutes les personnes de votre forfait Famille. Chaque membre dispose de son propre compte séparé et chiffré. En tant que propriétaire, vous pouvez inviter des personnes, définir l'allocation de stockage de chaque membre, transférer la propriété ou retirer des membres.",
    fam_org_add_member: "Ajouter un membre",
    fam_org_gb: "Go",
    fam_org_revoke_link_first: "Révoquez d'abord le lien existant",
    fam_org_storage_used_label: "{{size}} utilisé",
    fam_org_storage_remaining_label: "{{size}} restant",
    fam_org_invite_cancel: "Annuler",
    fam_org_invite_allocated: "{{count}} Go alloués",
    fam_org_invite_sent_ago: "envoyée {{time}}",
    fam_org_wizard_welcome: "Bienvenue dans votre forfait Famille",
    fam_org_wizard_setup_desc: "Assistant de configuration du forfait Famille",
    fam_org_wizard_storage_summary:
      "{{storage}} de stockage partagé - jusqu'à {{count}} membres",
    fam_org_wizard_feat_members: "Membres",
    fam_org_wizard_feat_members_desc:
      "Invitez jusqu'à {{count}} personnes, définissez le stockage par membre",
    fam_org_wizard_feat_security: "Sécurité",
    fam_org_wizard_feat_security_desc:
      "Exigez la 2FA, limitez les sessions, bloquez le transfert",
    fam_org_wizard_feat_groups: "Groupes",
    fam_org_wizard_feat_groups_desc:
      "Acheminez le courrier vers plusieurs membres à la fois",
    fam_org_wizard_feat_filters: "Filtres",
    fam_org_wizard_feat_filters_desc:
      "Règles de blocage, d'archivage et d'étiquetage à l'échelle de l'organisation",
    fam_org_wizard_feat_domains: "Domaines",
    fam_org_wizard_feat_domains_desc:
      "Partagez des domaines personnalisés entre les membres",
    fam_org_wizard_feat_retention: "Conservation",
    fam_org_wizard_feat_retention_desc:
      "Supprimez automatiquement la corbeille, les indésirables et l'ancien courrier",
    fam_org_wizard_not_now: "Pas maintenant",
    fam_org_wizard_get_started: "Commencer",
    fam_org_wizard_invite_title: "Invitez votre premier membre",
    fam_org_wizard_invite_desc:
      "Ils recevront un e-mail avec un lien pour rejoindre.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Stockage pour ce membre",
    fam_org_wizard_pool_remaining: "{{count}} Go restants dans le pool",
    fam_org_wizard_back: "Retour",
    fam_org_wizard_skip: "Ignorer pour l'instant",
    fam_org_wizard_send_invite: "Envoyer l'invitation",
    fam_org_wizard_done_title_sent:
      "Invitation envoyée. Explorez votre forfait.",
    fam_org_wizard_done_title: "Explorez votre forfait Famille",
    fam_org_wizard_done_desc_sent:
      "Invitation envoyée à {{email}}. Ils ont 7 jours pour accepter.",
    fam_org_wizard_done_desc:
      "Voici tout ce que vous pouvez configurer depuis les onglets ci-dessus.",
    fam_org_wizard_invite_sent_to: "Invitation envoyée à {{email}}",
    fam_org_wizard_grid_security: "Sécurité",
    fam_org_wizard_grid_security_desc:
      "Exigez la 2FA et définissez des limites de session pour tous les membres",
    fam_org_wizard_grid_groups: "Groupes",
    fam_org_wizard_grid_groups_desc:
      "Créez des boîtes partagées qui acheminent vers plusieurs membres",
    fam_org_wizard_grid_filters: "Filtres",
    fam_org_wizard_grid_filters_desc:
      "Bloquez des expéditeurs et appliquez des règles à toutes les boîtes des membres",
    fam_org_wizard_grid_domains: "Domaines",
    fam_org_wizard_grid_domains_desc:
      "Partagez un domaine personnalisé pour que les membres puissent envoyer depuis celui-ci",
    fam_org_wizard_grid_retention: "Conservation",
    fam_org_wizard_grid_retention_desc:
      "Définissez des calendriers de suppression automatique pour la corbeille, les indésirables et le courrier envoyé",
    fam_org_wizard_grid_activity: "Journal d'activité",
    fam_org_wizard_grid_activity_desc:
      "Voyez chaque action administrative : invitations, retraits, changements de politique",
    fam_org_wizard_done: "Terminé",
    fam_org_plan_upgraded: "Forfait mis à niveau",
    fam_org_invalid_email: "Saisissez une adresse e-mail valide",
    fam_org_invalid_storage: "Saisissez un stockage d'au moins 1 Go",
    fam_org_invite_revoked_toast: "Invitation révoquée",
    fam_org_member_removed_toast: "Membre retiré",
    fam_org_admin_transferred_toast: "Administration transférée",
    title: "Paramètres",
    general: "Général",
    account: "Compte",
    appearance: "Apparence",
    security: "Sécurité",
    security_description: "Préférences de confidentialité et de sécurité",
    notifications: "Notifications",
    notifications_denied_help:
      "Les notifications sont bloquées par votre navigateur. Activez-les dans les paramètres du site de votre navigateur pour les autoriser.",
    preferences: "Préférences",
    compose: "Rédaction",
    templates: "Modèles",
    feedback: "Commentaires",
    feedback_description: "Dites-nous comment nous pouvons nous améliorer",
    language: "Langue",
    language_description: "Choisissez votre langue préférée",
    theme: "Thème",
    theme_description: "Sélectionnez votre palette de couleurs préférée",
    theme_light: "Clair",
    theme_dark: "Sombre",
    theme_system: "Système",
    color_theme: "Thème de couleur",
    color_theme_description:
      "Choisissez une palette de couleurs prédéfinie pour l'app",
    color_theme_default: "Par défaut",
    color_theme_purple: "Violet",
    color_theme_green: "Vert",
    color_theme_rose: "Rose",
    color_theme_orange: "Orange",
    color_theme_teal: "Sarcelle",
    color_theme_indigo: "Indigo",
    color_theme_amber: "Ambre",
    color_theme_cyan: "Cyan",
    color_theme_slate: "Ardoise",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Citron vert",
    color_theme_fuchsia: "Fuchsia",
    custom_theme_title: "Thème personnalisé",
    fonts_title: "Polices",
    fonts_description:
      "Choisissez les polices affichées dans l'application, dans vos e-mails et pendant la rédaction",
    fill_all_icons: "Remplir toutes les icônes",
    fill_all_icons_description:
      "Utilisez des icônes pleines dans toute l'application.",
    senders_title: "Expéditeurs",
    addons_and_payments_title: "Modules complémentaires et paiements",
    your_referrals_title: "Vos parrainages",
    name_and_photo_title: "Nom et photo",
    reading_messages_title: "Lecture des messages",
    export_contents_title: "Ce qui est inclus",
    custom_theme_description: "Créez votre propre palette de couleurs",
    custom_theme_colors_title: "Couleurs du thème",
    custom_theme_color_label: "Couleur de base",
    language_format_title: "Langue et format",
    custom_theme_active: "Actuellement appliqué",
    custom_theme_inactive:
      "Choisissez une couleur pour appliquer votre thème personnalisé",
    custom_theme_role_accent: "Couleur d’accent",
    custom_theme_role_accent_hover: "Accent (survol)",
    custom_theme_role_background: "Arrière-plan",
    custom_theme_role_background_secondary: "Arrière-plan (secondaire)",
    custom_theme_role_sidebar: "Barre latérale",
    custom_theme_role_text: "Texte",
    custom_theme_role_text_secondary: "Texte (secondaire)",
    custom_theme_role_border: "Bordure",
    custom_theme_reset_role: "Réinitialiser en automatique",
    custom_theme_reset_all: "Tout réinitialiser en automatique",
    font_choice_title: "Police",
    font_choice_description: "Choisissez la police utilisée dans toute l'app",
    font_option_default: "Police par défaut d'Aster",
    font_option_system: "Police système",
    writing_font_title: "Police d'écriture",
    writing_font_description:
      "Police affichée pendant la rédaction. Elle ne change pas ce que voient les destinataires.",
    email_font_choice_title: "Police des e-mails",
    email_font_choice_description: "Police utilisée pour lire les e-mails",
    email_font_option_match_app: "Identique à l'application",
    email_address: "Adresse e-mail",
    email_address_description: "Votre adresse e-mail principale",
    display_name: "Nom d'affichage",
    display_name_description: "Nom affiché aux destinataires",
    signature: "Signature",
    signature_description: "Paramètres de la signature e-mail",
    signature_disabled: "Désactivée",
    signature_enabled: "Activée",
    signature_custom: "Personnalisée",
    custom_signature: "Signature personnalisée",
    time_zone: "Fuseau horaire",
    time_zone_description:
      "Fuseau horaire utilisé pour afficher l'heure des e-mails sur tous vos appareils",
    time_zone_auto: "Automatique (fuseau de l'appareil)",
    time_zone_search_placeholder: "Rechercher une ville ou une région",
    time_zone_no_results: "Aucun fuseau horaire correspondant",
    time_zone_show_all: "Afficher tous les fuseaux horaires",
    date_format: "Format de date",
    date_format_description: "Comment les dates sont affichées",
    calendar_invitations: "Invitations d'agenda",
    calendar_invitations_description:
      "Choisissez quand une invitation est ajoutée à votre agenda",
    calendar_invitations_when_responding: "Quand vous répondez",
    calendar_invitations_on_open: "Quand vous ouvrez l'invitation",
    week_starts_on: "Premier jour de la semaine",
    week_starts_on_description:
      "Choisissez le jour qui commence la semaine dans les sélecteurs de date et dans Aster Calendar",
    density: "Densité",
    density_description: "Ajuster l'espacement des éléments",
    density_comfortable: "Confortable",
    density_compact: "Compacte",
    auto_save_drafts: "Enregistrement automatique des brouillons",
    auto_save_drafts_description:
      "Enregistrer automatiquement les brouillons pendant la rédaction",
    desktop_notifications: "Notifications de bureau",
    desktop_notifications_description:
      "Recevoir des notifications pour les nouveaux e-mails",
    email_notifications: "Notifications par e-mail",
    email_notifications_description: "Recevoir des résumés par e-mail",
    sound: "Son",
    sound_description: "Jouer un son pour les nouveaux e-mails",
    two_factor_auth: "Authentification à deux facteurs",
    two_factor_auth_description:
      "Ajouter une couche de sécurité supplémentaire",
    encryption_keys: "Clés de chiffrement",
    encryption_keys_description:
      "Vos clés de chiffrement sont stockées de manière sécurisée en mémoire",
    end_to_end_encryption: "Chiffrement de bout en bout",
    always_on: "Toujours activé",
    your_encryption_key: "Votre clé OpenPGP",
    key_fingerprint: "Code de vérification",
    external_key_title: "Votre propre clé OpenPGP",
    external_key_description:
      "Importez une clé que vous utilisez déjà dans d'autres apps. Aster Mail s'en sert pour lire les e-mails chiffrés avec cette clé et, lorsque vous la publiez, les personnes hors d'Aster peuvent la trouver.",
    external_key_none: "Vous n'avez importé aucune clé.",
    external_key_import: "Importer une clé",
    external_key_import_title: "Importer votre clé OpenPGP",
    external_key_import_description:
      "Choisissez le fichier qui contient votre clé privée. Aster Mail chiffre la clé avec les clés de votre compte avant qu'elle ne quitte cet appareil.",
    external_key_file_label: "Fichier de clé",
    external_key_choose_file: "Choisir un fichier",
    external_key_passphrase_label: "Phrase secrète de la clé",
    external_key_passphrase_hint:
      "Si votre clé a une phrase secrète, saisissez-la ici. Aster Mail ne la conserve pas.",
    external_key_check: "Continuer",
    external_key_review_title: "Vérifier votre clé",
    external_key_review_description:
      "Vérifiez ces informations avant d'importer la clé.",
    external_key_algorithm: "Algorithme",
    external_key_expiry: "Expiration",
    external_key_never_expires: "N'expire jamais",
    external_key_expires_on: "Expire le {{date}}",
    external_key_expires_soon:
      "Cette clé expire le {{date}}. Pour continuer à recevoir des e-mails chiffrés, prolongez son expiration dans l'app où vous avez créé la clé, puis remplacez-la ici.",
    external_key_expires_soon_short: "Expire bientôt",
    external_key_warning_rsa_2048:
      "Cette clé utilise RSA 2048 bits, en dessous des recommandations actuelles. Envisagez de créer une clé plus robuste.",
    external_key_changes_title:
      "Aster Mail apporte ces modifications à la clé :",
    external_key_change_preferences:
      "Met à jour les préférences d'algorithme pour que les expéditeurs utilisent un chiffrement robuste.",
    external_key_change_user_id: "Ajoute {{address}} à la clé.",
    external_key_change_attributes: "Supprime les photos jointes à la clé.",
    external_key_change_certifications:
      "Supprime les signatures d'autres personnes.",
    external_key_change_user_ids_removed:
      "Supprime les identités expirées ou révoquées.",
    external_key_change_subkeys_removed: "Supprime les sous-clés non valides.",
    external_key_replace_warning:
      "Remplacer la clé supprime la clé actuelle. Les e-mails chiffrés avec l'ancienne clé deviennent illisibles sur tous les appareils.",
    external_key_imported: "Clé importée",
    external_key_your_key: "Clé importée",
    external_key_published: "Publiée",
    external_key_not_published: "Non publiée",
    external_key_publish_label: "Publier pour les expéditeurs externes",
    external_key_publish_description:
      "Les personnes hors d'Aster qui recherchent {{address}} trouvent cette clé et l'utilisent pour chiffrer les e-mails qu'elles vous envoient.",
    external_key_stop_publishing: "Arrêter la publication",
    external_key_published_toast: "Clé publiée",
    external_key_unpublished_toast: "La clé n'est plus publiée",
    external_key_replace: "Remplacer la clé",
    external_key_delete: "Supprimer la clé",
    external_key_delete_title: "Supprimer votre clé importée ?",
    external_key_delete_message:
      "Les e-mails que des expéditeurs externes ont chiffrés avec cette clé deviennent illisibles sur tous les appareils. Cette action est irréversible.",
    external_key_deleted_toast: "Clé supprimée",
    external_key_devices_not_ready:
      "Certains de vos appareils ne peuvent pas encore utiliser cette clé. Mettez à jour Aster Mail sur ces appareils, puis réessayez.",
    external_key_device_row: "{{platform}}, dernière activité le {{date}}",
    external_key_needs_reimport:
      "Aster Mail ne peut pas ouvrir votre clé importée sur cet appareil. Pour continuer à lire les e-mails chiffrés avec elle, importez de nouveau la clé.",
    external_key_needs_upgrade:
      "Pour importer votre propre clé, changez d'abord votre mot de passe. Ce changement fait passer votre compte au format de clé requis par cette fonctionnalité.",
    external_key_open_password_settings: "Ouvrir les réglages du mot de passe",
    external_key_export_public: "Exporter la clé publique",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "App de bureau",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Autre appareil",
    external_key_uid_mismatch:
      "Cette clé n'inclut pas {{address}}, elle n'est donc pas publiée. Pour la publier, ajoutez un identifiant utilisateur avec cette adresse dans l'app où vous avez créé la clé, puis importez-la de nouveau.",
    external_key_error_unreadable:
      "Aster Mail ne peut pas lire ce fichier. Choisissez un fichier qui contient une clé privée OpenPGP.",
    external_key_error_read_file:
      "Aster Mail ne peut pas ouvrir ce fichier. Réessayez.",
    external_key_error_not_private:
      "Ce fichier contient une clé publique. Choisissez le fichier qui contient votre clé privée.",
    external_key_error_unsupported_version:
      "Aster Mail ne prend pas en charge cette version de clé. Utilisez une clé de version 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail prend en charge les clés RSA et Curve25519. Cette clé utilise un autre algorithme.",
    external_key_error_weak_rsa:
      "Cette clé RSA fait moins de 2048 bits. Utilisez une clé plus robuste.",
    external_key_error_stub_key:
      "Cette clé ne contient pas toutes ses parties privées. Si vous la conservez sur une carte à puce, exportez plutôt une copie complète.",
    external_key_error_passphrase_required:
      "Cette clé a une phrase secrète. Saisissez-la pour continuer.",
    external_key_error_wrong_passphrase: "La phrase secrète est incorrecte.",
    external_key_error_expired:
      "Cette clé a expiré. Prolongez son expiration dans l'app où vous l'avez créée, puis importez-la de nouveau.",
    external_key_error_revoked:
      "Cette clé est révoquée, vous ne pouvez donc pas l'importer.",
    external_key_revocation_saved:
      "Révocation enregistrée. Votre clé n’est plus publiée.",
    external_key_error_invalid_signature:
      "Cette clé a une auto-signature non valide.",
    external_key_error_weak_signature:
      "Cette clé est signée avec un algorithme de hachage faible. Signez-la de nouveau avec SHA-256 ou mieux.",
    external_key_error_no_encryption_subkey:
      "Cette clé n'a aucune sous-clé capable de chiffrer des e-mails.",
    external_key_error_fingerprint_changed:
      "Aster Mail ne peut pas préparer cette clé sans modifier son empreinte. Essayez une autre clé.",
    external_key_error_exists:
      "Vous avez déjà une clé importée. Pour en utiliser une autre, remplacez-la.",
    external_key_error_generic: "Une erreur s'est produite. Réessayez.",
    key_publish_step_up_title: "Confirmez votre mot de passe",
    key_publish_step_up_renewal_description:
      "Votre clé de chiffrement a été renouvelée. Pour publier la nouvelle clé afin que l'on puisse vous envoyer des e-mails chiffrés, saisissez votre mot de passe.",
    key_publish_step_up_external_description:
      "Pour publier votre clé afin que l'on puisse la trouver, saisissez votre mot de passe.",
    key_publish_step_up_repair_description:
      "Pour mettre à jour la clé d'identité de votre compte et terminer l'actualisation des clés, saisissez votre mot de passe.",
    protection_change_step_up_description:
      "Pour effectuer ce changement, confirmez votre mot de passe.",
    key_publish_step_up_confirm: "Publier la clé",
    external_key_error_step_up:
      "Pour publier votre clé, confirmez votre mot de passe et réessayez.",
    external_key_error_file_too_large:
      "Ce fichier dépasse 1 Mo. Choisissez le fichier qui contient uniquement votre clé.",
    external_key_error_rsa_too_large:
      "Cette clé RSA dépasse 4096 bits. Aster Mail prend en charge les clés RSA jusqu'à 4096 bits.",
    external_key_error_invalid_key_material:
      "La partie privée de cette clé ne correspond pas à sa partie publique, le fichier est peut-être endommagé. Exportez une nouvelle copie de la clé et réessayez.",
    external_key_error_no_user_id:
      "Cette clé n'a aucun identifiant utilisateur valide. Ajoutez-en un dans l'app où vous avez créé la clé, puis importez-la à nouveau.",
    external_key_error_aster_key:
      "Cette clé a été créée par Aster Mail pour votre compte. Importez une clé que vous avez créée dans une autre app.",
    external_key_error_bad_challenge:
      "La demande de vérification a expiré. Réessayez.",
    external_key_error_bad_signature:
      "Aster Mail n'a pas pu vérifier que cette clé vous appartient. Vérifiez que vous avez choisi le bon fichier de clé, puis réessayez.",
    external_key_error_not_available:
      "L'importation de votre propre clé n'est pas disponible pour votre compte.",
    external_key_error_account_changed:
      "Vous avez changé de compte pendant l'enregistrement de la clé. Revenez au compte que vous souhaitez utiliser, puis réessayez.",
    external_key_error_key_changed:
      "Votre clé importée a été modifiée sur un autre appareil. Fermez cette fenêtre et réessayez.",
    external_key_error_stop_publishing:
      "Aster Mail n'a pas pu arrêter la publication de votre clé. Réessayez.",
    external_key_revocation_confirm_title: "Enregistrer la clé révoquée ?",
    external_key_revocation_confirm_message:
      "Ce fichier révoque votre clé importée. Lorsque vous l'enregistrez, Aster Mail cesse de publier la clé, et personne ne peut plus l'utiliser pour chiffrer de nouveaux e-mails à votre intention. Vous pouvez toujours lire les e-mails déjà reçus.",
    external_key_revocation_confirm: "Enregistrer la révocation",
    external_key_loading: "Chargement des paramètres de votre clé",
    external_key_expired_short: "Expirée",
    info_fingerprint_title: "Qu'est-ce que ce code ?",
    info_fingerprint_description:
      "Un court code créé à partir de votre clé de chiffrement. Si la personne avec qui vous correspondez compare ce code avec le sien et qu'ils correspondent, vous pouvez tous les deux être sûrs que vos messages sont privés et n'ont pas été modifiés.",
    info_active_key_title: "Clé active",
    info_active_key_description:
      "Aster utilise cette clé pour chiffrer et signer vos e-mails. Les clés précédentes restent enregistrées pour que vous puissiez lire vos anciens messages.",
    copy_fingerprint: "Copier le code de vérification",
    copy_public_key: "Copier la clé publique",
    view_public_key: "Afficher la clé publique",
    failed_download_codes:
      "Impossible de télécharger les codes de récupération. Réessayez.",
    export_keys: "Exporter les clés et codes de récupération",
    recovery_codes: "Codes de récupération",
    changes_saved_automatically:
      "Les modifications sont enregistrées automatiquement",
    reset: "Réinitialiser",
    behavior: "Comportement",
    behavior_description: "Personnaliser le comportement de l'application",
    developer: "Développeur",
    developer_description:
      "Outils de développement et informations de débogage",
    updates: "Mises à jour",
    updates_description:
      "Verifier les mises a jour et configurer la mise a jour automatique",
    updates_check_now: "Verifier les mises a jour",
    updates_checking: "Verification des mises a jour...",
    updates_up_to_date: "Vous utilisez la derniere version",
    updates_check_failed:
      "Impossible de rechercher les mises à jour. Réessayez dans un instant.",
    updates_install_failed:
      "Impossible d'installer la mise à jour. Réessayez ou téléchargez la dernière version sur astermail.org/download.",
    updates_available: "Mise a jour disponible: {{version}}",
    updates_current_version: "Version actuelle: {{version}}",
    updates_install_and_restart: "Installer et redemarrer",
    updates_installing: "Telechargement de la mise a jour... {{percent}}%",
    updates_downloading: "Telechargement de la mise a jour...",
    updates_last_checked: "Verifiee la derniere fois {{when}}",
    updates_never_checked: "Jamais verifiee",
    updates_auto_label: "Rechercher les mises a jour automatiquement",
    updates_auto_description:
      "Aster Mail recherche les nouvelles versions et vous previent quand l'une est prete a installer.",
    updates_release_notes: "Notes de version",
    updates_banner_title: "Aster Mail {{version}} est disponible",
    updates_banner_action: "Installer maintenant",
    updates_unsupported:
      "Les mises a jour sont gerees par votre systeme d'exploitation ou navigateur",
    updates_dismiss: "Plus tard",
    updates_card_preparing: "Préparation de la mise à jour",
    updates_card_preparing_detail: "Démarrage du téléchargement",
    updates_card_downloading: "Téléchargement d'Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} sur {{total}}",
    updates_card_installing: "Installation de la mise à jour",
    updates_card_installing_detail: "Aster Mail va redémarrer dans un instant.",
    updates_card_failed: "Impossible d'installer la mise à jour",
    updates_card_failed_detail: "Vérifiez votre connexion et réessayez.",
    updates_card_available_detail:
      "Aster Mail redémarre pour terminer l'installation.",
    updates_time_left_moment: "Presque terminé",
    updates_time_left_seconds: "Environ {{seconds}} s restantes",
    updates_time_left_minutes: "Environ {{minutes}} min restantes",
    updates_try_again: "Réessayer",
    updates_whats_new: "Nouveautés",
    billing: "Facturation",
    billing_description: "Gérer votre abonnement et vos moyens de paiement",
    undo_send: "Annuler l'envoi",
    undo_send_description:
      "Définissez un délai avant l'envoi des e-mails pour pouvoir l'annuler",
    blocked: "Bloqué",
    blocked_description: "Gérer les expéditeurs bloqués",
    accessibility: "Accessibilité",
    encryption: "Chiffrement",
    privacy_and_security: "Confidentialité et sécurité",
    addresses: "Alias et domaines",
    reading_page: "Lecture",
    writing_page: "Rédaction",
    nav_mail: "E-mail",
    nav_app: "Application",
    conversations: "Conversations",
    message_list: "Liste des messages",
    reactions: "Réactions",
    spam_and_blocking: "Spam et blocage",
    spam_and_trash: "Spam et corbeille",
    keep_reading_pane_open: "Garder le volet de lecture ouvert",
    keep_reading_pane_open_description:
      "Garder le volet de lecture visible lorsqu'aucun message n'est sélectionné.",
    organize_mail: "Organiser les e-mails",
    plan_and_storage: "Abonnement et stockage",
    import_and_export: "Importer et exporter",
    hint_security: "Mot de passe, connexion et appareils",
    hint_addresses: "D’autres adresses e-mail pour votre compte",
    hint_plan: "Abonnement, facturation et espace de stockage",
    hint_reading: "Boîte de réception, conversations et balayages",
    hint_writing: "Signature, modèles et annulation d’envoi",
    hint_organize: "Règles, transfert et réponse automatique",
    hint_spam: "Courrier indésirable et expéditeurs bloqués",
    hint_import_and_export: "Importez vos e-mails ou enregistrez une copie",
    hint_notifications: "Alertes et sons",
    hint_appearance: "Thème, langue et taille du texte",
    hint_help: "Contacter l’assistance et infos sur l’app",
    more_options: "Plus d’options",
    more_options_hint: "Des réglages que vous modifiez rarement",
    your_devices: "Vos appareils",
    plan_tab: "Abonnement",
    aliases_and_domains: "Alias et domaines",
    ghost_aliases: "Alias fantômes",
    snooze: "Mise en veille",
    mail_management: "Gestion du courrier",
    change_appearance: "Changer l'apparence d'Aster",
    security_settings: "Paramètres de sécurité",
    login_alerts_sessions_title: "Alertes de connexion et sessions",
    manage_security_description:
      "Gérer la sécurité de votre compte et les préférences d'authentification",
    session_timeout: "Expiration de la session",
    session_timeout_disabled: "L'expiration de la session est désactivée",
    timeout_duration: "Durée d'expiration",
    timeout_logout_description:
      "Après cette période d'inactivité, vous êtes déconnecté et devez vous reconnecter.",
    login_alerts: "Alertes de connexion",
    login_alerts_description:
      "Être notifié des nouvelles connexions à votre compte",
    recent_sign_ins: "Connexions récentes",
    no_sign_in_history: "Aucun historique de connexion",
    external_link_warnings: "Avertissements de liens externes",
    unsubscribe_confirm: "Confirmation de désabonnement",
    unsubscribe_confirm_enabled:
      "Confirmer avant d’ouvrir la page de désabonnement d’un expéditeur",
    unsubscribe_confirm_disabled:
      "Les pages de désabonnement s’ouvrent sans confirmation",
    external_link_warning_enabled:
      "Afficher un avertissement avant d'ouvrir des liens externes dans les e-mails",
    external_link_warning_disabled:
      "Les liens s'ouvrent directement sans confirmation",
    ipfs_attachment_storage: "Stockage des pièces jointes IPFS",
    ipfs_enabled_description:
      "Les pièces jointes sont stockées dans le stockage IPFS privé d'Aster",
    ipfs_disabled_description:
      "Stocker les pièces jointes dans le stockage IPFS privé d'Aster",
    forward_secrecy: "Confidentialité persistante",
    forward_secrecy_disable_title:
      "Désactiver la confidentialité persistante ?",
    forward_secrecy_disable_message:
      "Les nouveaux messages n'utilisent plus de clés rotatives, donc une clé divulguée plus tard peut déchiffrer une plus grande partie de votre courrier. Vous pouvez la réactiver à tout moment.",
    login_alerts_disable_title: "Désactiver les alertes de connexion ?",
    login_alerts_disable_message:
      "Vous ne recevez plus d'e-mail lorsqu'un nouvel appareil se connecte à votre compte.",
    turn_off_action: "Désactiver",
    forward_secrecy_enabled_description:
      "Les clés sont renouvelées {{frequency}}",
    forward_secrecy_disabled_description:
      "Renouveler automatiquement les clés de chiffrement pour une sécurité renforcée",
    forward_secrecy_setup_failed:
      "Impossible d’activer la confidentialité persistante. Vérifiez votre connexion et réessayez.",
    current_key_status: "État actuel de la clé",
    age: "Ancienneté",
    fingerprint: "Empreinte",
    pgp_key_checking: "Recherche d'une clé PGP...",
    pgp_key_found: "Clé PGP trouvée",
    pgp_key_not_found: "Aucune clé PGP enregistrée",
    pgp_key_discovered_via: "Découverte via {source}",
    key_rotation_interval: "Intervalle de renouvellement des clés",
    key_history_limit: "Limite de l'historique des clés",
    key_history_description:
      "Les anciennes clés sont conservées pour déchiffrer les anciens e-mails. Définir sur illimité pour un historique complet.",
    rotate_keys_now: "Renouveler les clés maintenant",
    rotate_keys_description:
      "Renouveler manuellement vos clés de chiffrement. Les anciens e-mails resteront lisibles.",
    rotate_keys_button: "Renouveler",
    password: "Mot de passe",
    change_password: "Changer le mot de passe",
    change_password_description: "Changer le mot de passe de votre compte",
    password_last_updated: "Dernière mise à jour le {{date}}.",
    current_password: "Mot de passe actuel",
    new_password: "Nouveau mot de passe",
    confirm_new_password: "Confirmer le nouveau mot de passe",
    enter_current_password: "Saisir le mot de passe actuel",
    enter_new_password: "Saisir le nouveau mot de passe",
    confirm_new_password_placeholder: "Confirmer le nouveau mot de passe",
    passwords_do_not_match: "Les mots de passe ne correspondent pas",
    password_min_length: "Le mot de passe doit contenir au moins 8 caractères",
    password_max_length:
      "Le mot de passe doit contenir moins de 128 caractères",
    user_not_found: "Utilisateur non trouvé",
    session_expired_sign_in: "Votre session a expiré. Reconnectez-vous.",
    current_password_incorrect: "Le mot de passe actuel est incorrect",
    failed_change_password:
      "Impossible de changer votre mot de passe. Réessayez.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Abonné {{plan}}",
    plan_badge_thanks: "Merci d'être abonné {{plan}}.",
    alias_reencrypt_failed:
      "Impossible de rechiffrer en toute sécurité l'un de vos alias, votre mot de passe n'a donc pas été modifié. Supprimez l'alias concerné et réessayez, ou contactez le support.",
    contact_reencrypt_failed:
      "Impossible de rechiffrer en toute sécurité l'un de vos contacts, votre mot de passe n'a donc pas été modifié. Supprimez le contact concerné et réessayez, ou contactez le support.",
    password_change_client_upgrade_required:
      "Cette version d'Aster Mail ne peut pas modifier votre mot de passe. Installez la dernière version, puis réessayez.",
    password_change_reencryption_incomplete:
      "Certains de vos alias n'ont pas fini d'être rechiffrés, votre mot de passe n'a donc pas été modifié. Réessayez et contactez l'assistance si le problème persiste.",
    password_change_fingerprint_mismatch:
      "Cette session a démarré sur un autre réseau ou un autre navigateur, donc Aster Mail n'a pas modifié votre mot de passe. Pour le modifier, déconnectez-vous, reconnectez-vous, puis réessayez.",
    password_change_identity_continuity_required:
      "Aster Mail n'a pas modifié votre mot de passe, car la modification supprimerait des clés de chiffrement dont vos anciens messages ont besoin. Pour réessayer, déconnectez-vous, reconnectez-vous, puis modifiez votre mot de passe.",
    password_change_data_not_carried:
      "Aster Mail n'a pas modifié votre mot de passe, car certaines de vos données chiffrées n'ont pas pu être reprises. Rien n'a été perdu. Pour réessayer, déconnectez-vous, reconnectez-vous, puis modifiez votre mot de passe.",
    password_change_vault_changed:
      "Vos clés de chiffrement ont changé sur un autre appareil pendant que vous changiez votre mot de passe, donc Aster Mail ne l'a pas changé. Réessayez.",
    password_change_code_hint:
      "Facultatif. Sur un appareil Guard approuvé, un code de votre app d'authentification applique la modification immédiatement au lieu de la mettre en attente.",
    password_change_vault_out_of_date:
      "Votre mot de passe a été modifié sur un autre appareil, donc cette session n'est plus à jour. Pour modifier votre mot de passe, déconnectez-vous et reconnectez-vous avec votre mot de passe actuel.",
    update_password: "Mettre à jour le mot de passe",
    updating: "Mise à jour...",
    password_change_encrypted_data_warning:
      "Vos libellés, signatures et modèles sont rechiffrés lors d'un changement de mot de passe. Si votre connexion s'interrompt pendant ce processus, ces données ne pourront pas être récupérées.",
    password_change_background_reencrypt_failed:
      "Votre mot de passe a été modifié, mais une partie de vos messages envoyés et de vos réglages n’a pas fini d’être rechiffrée. Contactez l’assistance si des messages ou des réglages semblent illisibles.",
    previous_password: "Ancien mot de passe",
    password_change_sent_mail_locked:
      "Votre mot de passe a changé. {{count}} e-mails envoyés étaient chiffrés avec un ancien mot de passe et n'ont pas été mis à jour. Pour les déverrouiller, sélectionnez Récupérer les données dans la bannière en haut de votre boîte de réception.",
    password_changed_signing_out:
      "Mot de passe changé. Déconnexion en cours...",
    password_changed_success: "Mot de passe modifié",
    session_security: "Sécurité de la session",
    browsers_and_devices: "Navigateurs et appareils",
    session_privacy_description:
      "Pour votre confidentialité, nous ne suivons pas les détails de session ni les informations sur l'appareil",
    sign_out_everywhere: "Se déconnecter partout ailleurs",
    signing_out: "Déconnexion...",
    sign_out_description:
      "Cela vous déconnectera de tous les autres appareils et navigateurs",
    sign_out_everywhere_confirm:
      "Vous déconnecter partout ailleurs ? Toutes les autres sessions actives seront fermées.",
    sign_out_everywhere_success: "Déconnecté de {{count}} autre(s) session(s)",
    failed_sign_out:
      "Impossible de déconnecter les autres sessions. Réessayez.",
    active_now: "Actif maintenant",
    minutes_ago: "Il y a {{count}} minutes",
    minutes_ago_one: "Il y a {{count}} minute",
    hours_ago: "Il y a {{count}} heures",
    hours_ago_one: "Il y a {{count}} heure",
    days_ago: "Il y a {{count}} jours",
    days_ago_one: "Il y a {{count}} jour",
    this_device: "Cet appareil",
    signed_in_date: "Connecté le {{date}}",
    sign_out: "Se déconnecter",
    sign_out_all_other: "Déconnecter toutes les autres sessions",
    sign_out_device_confirm:
      "Déconnecter {{device}} ? Votre mot de passe sera nécessaire pour se reconnecter.",
    sign_out_session_confirm: "Déconnecter cette session ?",
    no_active_sessions: "Aucune session active trouvée",
    failed_load_sessions: "Impossible de charger les sessions. Réessayez.",
    failed_load_security_status:
      "Impossible de charger vos paramètres de sécurité. Réessayez.",
    load_more_sessions: "Charger {{count}} sessions supplémentaires",
    load_more_sessions_one: "Charger {{count}} session supplémentaire",
    two_fa_enabled: "Activée ({{count}} codes de secours restants)",
    two_fa_enabled_one: "Activée ({{count}} code de secours restant)",
    two_fa_add_security:
      "Ajoutez une couche de sécurité supplémentaire avec la 2FA",
    basics_section_title: "Mot de passe et vérification en deux étapes",
    two_step_verification: "Vérification en deux étapes",
    two_step_verification_description:
      "Nous recommandons d'exiger un code de vérification en plus de votre mot de passe.",
    authenticator_app: "Application d'authentification",
    enable_2fa: "Activer la 2FA",
    setup_2fa: "Configurer",
    notifications_configure:
      "Configurez comment et quand vous recevez des notifications",
    notifications_enabled: "Notifications activées",
    notifications_blocked: "Notifications bloquées",
    notifications_not_supported: "Non pris en charge",
    permission_required: "Autorisation requise",
    notifications_enabled_description:
      "Vous recevrez des notifications de bureau pour les nouveaux e-mails",
    notifications_blocked_description:
      "Activez les notifications dans les paramètres de votre navigateur",
    notifications_unsupported_description:
      "Votre navigateur ne prend pas en charge les notifications",
    permission_required_description:
      "Accordez l'autorisation pour recevoir des notifications",
    channels: "Canaux",
    desktop: "Bureau",
    show_desktop_notifications: "Afficher les notifications de bureau",
    blocked_by_browser: "Bloqué par le navigateur",
    blocked_by_os: "Activez-les dans les réglages de notifications du système",
    open_system_notification_settings: "Ouvrir les Réglages",
    sound_new_notifications: "Jouer un son pour les nouvelles notifications",
    badge_count_setting: "Pastille des non lus",
    badge_count_setting_description:
      "Afficher le nombre de messages non lus sur l’icône de l’app",
    push: "Push",
    push_subscribe_failed:
      "Les notifications sont activées, mais la remise en arrière-plan n'a pas pu être configurée. Vous recevez des notifications uniquement lorsque Aster Mail est ouvert.",
    push_notifications_description:
      "Recevoir des notifications push sur mobile",
    events: "Événements",
    new_emails: "Nouveaux e-mails",
    new_email_description: "Quand vous recevez un nouvel e-mail",
    replies: "Réponses",
    replies_description: "Quand quelqu'un répond à votre e-mail",
    toast_position: "Position des notifications",
    toast_position_description: "Où les notifications apparaissent à l'écran",
    toast_position_top: "Haut",
    toast_position_top_right: "En haut à droite",
    toast_position_middle: "Au milieu",
    toast_position_bottom_right: "En bas à droite",
    toast_position_top_left: "En haut à gauche",
    toast_position_bottom_left: "En bas à gauche",
    toast_duration: "Durée des notifications",
    toast_duration_description:
      "Combien de temps les notifications restent affichées",
    toast_duration_default: "Par défaut (2 s)",
    toast_duration_long: "Longue (5 s)",
    toast_duration_longer: "Plus longue (10 s)",
    toast_duration_longest: "Maximale (20 s)",
    notification_content: "Contenu de la notification",
    notification_content_description:
      "Choisissez ce que révèlent les notifications de nouveaux e-mails",
    notification_content_full: "Expéditeur et objet",
    notification_content_sender: "Expéditeur uniquement",
    notification_content_hidden: "Ni expéditeur ni objet",
    send_test_notification: "Envoyer une notification test",
    test_notification_blocked:
      "Activez les notifications de bureau pour les tester.",
    quiet_hours: "Heures calmes",
    enable_quiet_hours: "Activer les heures calmes",
    mute_notifications_description:
      "Couper les notifications pendant les heures définies",
    from: "De",
    to: "À",
    behavior_shortcuts: "Comportement et raccourcis",
    mark_as_read: "Marquer comme lu",
    mark_as_read_description: "Quand marquer les e-mails comme lus",
    emails_per_page: "E-mails par page",
    emails_per_page_description:
      "Nombre d'e-mails affichés par page dans la boîte de réception, les archives et les autres dossiers",
    continuous_scrolling: "Défilement continu",
    continuous_scrolling_description:
      "Charge plus d'e-mails au fil du défilement au lieu de les afficher par pages",
    immediately: "Immédiatement",
    after_1_second: "Après 1 seconde",
    after_3_seconds: "Après 3 secondes",
    never_manual: "Jamais (manuel uniquement)",
    auto_advance: "Après archivage ou suppression",
    reactions_enabled: "Réactions",
    reactions_enabled_description:
      "Permet de réagir aux messages avec des émojis et de voir les réactions des autres",
    auto_advance_description:
      "Quel e-mail ouvrir après avoir archivé ou supprimé celui en cours de lecture",
    auto_advance_next: "Aller à l'e-mail suivant",
    auto_advance_previous: "Aller à l'e-mail précédent",
    auto_advance_back: "Revenir à la liste des e-mails",
    reading_pane_position: "Position du volet de lecture",
    reading_pane_description: "Où afficher l'aperçu de l'e-mail",
    right_side: "Côté droit",
    bottom: "En bas",
    hidden_click_to_open: "Masqué (cliquer pour ouvrir)",
    default_reply: "Réponse par défaut",
    default_reply_description:
      "Action par défaut lors de la réponse aux e-mails",
    reply_to_sender: "Répondre à l'expéditeur",
    reply_to_all: "Répondre à tous",
    force_dark_mode_emails: "Forcer le mode sombre pour les e-mails",
    force_dark_mode_emails_description:
      "Afficher le contenu des e-mails en mode sombre lorsque Aster utilise le thème sombre, en ignorant le style d'origine",
    translation: "Traduction",
    translate_incoming: "Traduire le courrier entrant",
    translate_incoming_description:
      "Traduisez les messages rédigés dans d'autres langues sur votre appareil.",
    translate_incoming_info:
      "La traduction s'effectue entièrement sur votre appareil avec des modèles auto-hébergés. Rien de ce que vous lisez n'est jamais envoyé à un service de traduction.",
    translate_off: "Désactivé",
    translate_ask: "Demander à chaque fois",
    translate_always: "Toujours traduire",
    translate_my_languages: "Langues que vous lisez",
    translate_my_languages_description:
      "Langues que vous lisez déjà. En mode « Demander à chaque fois », Aster ne proposera pas de les traduire. Pour qu'une langue reste aussi intacte en mode « Toujours traduire », ajoutez-la à « Ne jamais traduire ».",
    translate_never_languages: "Ne jamais traduire",
    translate_never_languages_description:
      "Ne jamais traduire le courrier dans ces langues, quel que soit le mode.",
    translate_add_language: "Ajouter une langue",
    translate_auto_detected: "Détecté automatiquement depuis votre appareil",
    translate_confirm_title: "Activer la traduction ?",
    translate_confirm_description:
      "Aster traduit le courrier sur votre appareil, donc rien de ce que vous lisez n'est envoyé à un service de traduction. La première fois que vous traduisez depuis une langue, Aster télécharge un pack linguistique de 20 à 55 Mo et le conserve sur cet appareil. Vous pouvez supprimer les packs à tout moment.",
    translate_confirm_enable: "Activer",
    translation_packs: "Packs linguistiques téléchargés",
    translation_packs_description:
      "Les packs linguistiques sont stockés sur cet appareil. Supprimez un pack pour libérer de l'espace. Aster le télécharge à nouveau la prochaine fois que vous traduisez cette langue.",
    translation_packs_empty:
      "Vous n'avez encore téléchargé aucun pack linguistique.",
    translation_packs_total: "{{size}} utilisés sur cet appareil",
    translation_packs_remove: "Supprimer",
    translation_packs_remove_all: "Tout supprimer",
    translation_packs_unavailable:
      "Ce navigateur ne peut pas stocker les packs linguistiques, donc Aster les télécharge à chaque traduction.",

    block_external_content: "Bloquer le contenu externe",
    block_external_content_description:
      "Bloquer le contenu externe jusqu'à ce que vous choisissiez de le charger",
    blocking_mode: "Mode de blocage",
    blocking_mode_description: "Choisir quel contenu externe bloquer",
    trackers_only: "Traqueurs uniquement",
    images_only: "Images uniquement",
    images_and_trackers: "Images et traqueurs",
    enable_undo_send: "Activer l'annulation d'envoi",
    sent_mail: "E-mails envoyés",
    save_sent_copies: "Enregistrer les e-mails envoyés",
    save_sent_copies_description:
      "Conservez une copie de chaque message envoyé dans le dossier Envoyés. Si cette option est désactivée, Aster Mail ne conserve aucune copie des messages une fois remis.",
    save_sent_copies_failed:
      "Impossible de modifier le réglage des e-mails envoyés. Réessayez.",
    undo_send_delay_description:
      "Retarder l'envoi des e-mails pour pouvoir annuler si nécessaire",
    cancellation_period: "Période d'annulation",
    cancellation_period_description:
      "Fenêtre de temps pour annuler un e-mail envoyé ({{min}}-{{max}} secondes)",
    protected_folders: "Dossiers protégés",
    protected_folders_description:
      "Configurer le comportement des dossiers protégés par mot de passe",
    folder_lock_mode: "Mode de verrouillage du dossier",
    folder_lock_mode_description:
      "Choisir quand les dossiers protégés doivent se verrouiller",
    lock_mode_session: "Déverrouillé pour la session",
    lock_mode_on_leave: "Verrouiller en quittant",
    auto_save_recipients_to_contacts:
      "Enregistrer automatiquement les destinataires récents dans les contacts",
    auto_save_recipients_to_contacts_description:
      "Ajoute automatiquement à vos contacts les adresses auxquelles vous écrivez",
    confirmations: "Confirmations",
    confirm_actions_description: "Demander une confirmation avant ces actions",
    confirm_delete: "Confirmer la suppression",
    confirm_delete_description:
      "Confirmer avant de déplacer des e-mails vers la corbeille",
    confirm_permanent_delete: "Confirmer la suppression définitive",
    confirm_permanent_delete_description:
      "Confirmer avant de supprimer définitivement des e-mails",
    confirm_archive: "Confirmer l'archivage",
    confirm_archive_description: "Confirmer avant d'archiver des e-mails",
    confirm_spam: "Confirmer le spam",
    confirm_spam_description:
      "Confirmer avant de marquer des e-mails comme indésirables",
    advanced: "Avancé",
    advanced_description: "Paramètres pour les utilisateurs avancés",
    developer_mode: "Mode développeur",
    developer_mode_description:
      "Afficher l'onglet Développeur avec les informations de build, l'état du chiffrement et les outils de débogage",
    launch_at_login: "Ouvrir Aster Mail à la connexion",
    launch_at_login_description:
      "Aster Mail démarre lorsque vous vous connectez à votre ordinateur, pour que les nouveaux e-mails arrivent sans ouvrir l'app.",
    start_minimized: "Démarrer en mode réduit",
    start_minimized_description:
      "Lorsque Aster Mail s'ouvre à la connexion, il reste en arrière-plan sans fenêtre. Pour l'ouvrir, cliquez sur son icône dans la zone de notification ou la barre des menus.",
    launch_at_login_move_to_applications:
      "Pour ouvrir Aster Mail à la connexion, déplacez-le d'abord dans le dossier Applications.",
    launch_at_login_reason:
      "Ouvrir Aster Mail à la connexion pour recevoir les nouveaux e-mails en arrière-plan.",
    close_to_tray: "Continuer a fonctionner a la fermeture de la fenetre",
    close_to_tray_description:
      "Aster Mail reste dans la zone de notification pour continuer a recevoir le nouveau courrier. Desactivez cette option pour quitter a la fermeture de la fenetre.",
    hide_dock_on_close: "Masquer du Dock à la fermeture de la fenêtre",
    hide_dock_on_close_description:
      "Lorsque vous fermez la fenêtre, Aster Mail quitte le Dock et le sélecteur d’apps et continue de fonctionner dans la barre des menus. Pour le rouvrir, cliquez sur son icône dans la barre des menus.",
    download_location: "Emplacement des téléchargements",
    download_location_description:
      "Choisissez le dossier dans lequel les fichiers téléchargés sont enregistrés.",
    download_location_change: "Modifier",
    download_location_reset: "Réinitialiser",
    download_location_changed:
      "Les téléchargements sont désormais enregistrés dans le dossier choisi.",
    download_location_reset_done:
      "Les téléchargements sont désormais enregistrés dans votre dossier Téléchargements.",
    download_location_unwritable:
      "Vous ne pouvez pas enregistrer de téléchargements dans ce dossier. Choisissez un autre dossier.",
    download_location_unavailable:
      "Ce dossier n'est pas disponible. En attendant, les téléchargements sont enregistrés dans votre dossier Téléchargements.",
    time_format: "Format de l'heure",
    time_format_description: "Choisir le format d'affichage de l'heure",
    twelve_hours: "12 heures",
    twenty_four_hours: "24 heures",
    email_view_mode: "Mode d'affichage des e-mails",
    email_view_description:
      "Choisir comment les e-mails s'ouvrent lorsque vous cliquez dessus",
    popup: "Fenêtre contextuelle",
    popup_description:
      "S'ouvre dans une fenêtre déplaçable et redimensionnable",
    close_popup_on_outside_click: "Fermer la fenêtre en cliquant à l'extérieur",
    close_popup_on_outside_click_description:
      "Lorsque les e-mails s'ouvrent dans une fenêtre contextuelle, un clic n'importe où à l'extérieur la ferme",
    open_popup_maximized: "Ouvrir la fenêtre contextuelle en plein écran",
    open_popup_maximized_description:
      "Lorsque les e-mails s'ouvrent dans une fenêtre contextuelle, celle-ci occupe tout l'écran",
    split_view: "Vue partagée",
    split_view_description:
      "Affiche la liste des e-mails et l'aperçu côte à côte",
    full_page: "Pleine page",
    full_page_description:
      "Ouvre l'e-mail en vue pleine largeur sans la liste de la boîte de réception",
    thread_count_position: "Position du badge de comptage de fils",
    thread_count_position_description:
      "Choisissez où le badge de comptage de fils apparaît par rapport au nom de l'expéditeur",
    thread_count_left: "À gauche de l'expéditeur",
    thread_count_right: "À droite de l'expéditeur",
    compose_window_mode: "Mode de la fenêtre de composition",
    compose_window_mode_description:
      "Choisissez comment la fenêtre de composition s'ouvre par défaut",
    compose_mode_default: "Par défaut - popup flottante",
    compose_mode_fullscreen: "Toujours en plein écran",
    compose_mode_minimized: "Démarrer réduit",
    default_sender_group: "Envoi",
    default_sender_group_description:
      "Choisissez l'adresse depuis laquelle partent vos nouveaux messages.",
    default_sender_title: "Expéditeur par défaut",
    default_sender_description:
      "Les nouveaux messages partent de cette adresse. Les réponses utilisent l'adresse à laquelle le message a été envoyé.",
    default_sender_no_addresses: "Aucune autre adresse",
    default_sender_summary:
      "Utilisée lorsque vous commencez un nouveau message.",
    default_sender_info_title: "Comment votre adresse d'expédition est choisie",
    default_sender_info_description:
      "Les nouveaux messages partent de l'adresse que vous choisissez ici. Vous pouvez toujours la modifier dans le champ De pendant la rédaction. Lorsque vous répondez, Aster utilise l'adresse à laquelle le message a été envoyé, afin que votre réponse provienne de l'adresse à laquelle l'expéditeur a écrit.",
    display_address_title: "Adresse affichée",
    display_address_description:
      "Affichez un alias ou une adresse de domaine sur votre compte.",
    display_address_info:
      "Choisissez l'alias ou l'adresse de domaine que votre compte affiche. Vous vous connectez toujours avec votre adresse Aster. Disponible avec les forfaits Supernova et Family.",
    display_address_no_addresses:
      "Ajoutez un alias ou une adresse de domaine personnalisé pour choisir une adresse affichée.",
    display_address_locked_description:
      "Disponible avec les forfaits Supernova et Family.",
    display_address_owner_only:
      "Seul le titulaire du forfait Family peut choisir une adresse affichée.",
    compose_defaults_title: "Mise en forme par défaut",
    compose_defaults_description:
      "Choisissez l'apparence des nouveaux messages, des réponses et des transferts au moment où vous commencez à écrire.",
    compose_default_font_size: "Taille de police par défaut",
    compose_default_font_size_description:
      "Les nouveaux messages commencent avec cette taille. Vous pouvez toujours modifier la taille pendant que vous écrivez.",
    compose_default_font_color: "Couleur du texte par défaut",
    compose_default_font_color_description:
      "Les nouveaux messages commencent avec cette couleur. Choisissez la couleur par défaut du thème pour suivre le thème de l'application.",
    compose_default_font_color_picker_label:
      "Choisissez une couleur de texte par défaut",
    compose_default_font_color_theme: "Valeur par défaut du thème",
    compose_default_font_color_reset: "Utiliser la valeur par défaut du thème",
    compose_spellcheck: "Vérifier l'orthographe",
    compose_spellcheck_description:
      "Souligne les mots mal orthographiés dans l'objet et le message pendant la saisie.",
    reply_defaults_title: "Réponses",
    reply_defaults_description:
      "Choisissez ce qui figure dans une nouvelle réponse.",
    reply_include_quoted: "Inclure le texte cité",
    reply_include_quoted_description:
      "Chaque réponse commence par le message d'origine cité sous votre texte.",
    reply_prefix_subject: "Ajouter Rép. : à l'objet",
    reply_prefix_subject_description:
      "Place Rép. : devant l'objet d'origine lorsque vous répondez.",
    build_info: "Informations de build",
    release: "Version",
    build: "Version",
    environment: "Environnement",
    platform: "Plateforme",
    crypto_status: "État cryptographique",
    vault: "Coffre-fort",
    loaded: "Chargé",
    not_loaded: "Non chargé",
    passphrase: "Mot de passe",
    cached: "En cache",
    not_cached: "Pas en cache",
    key_age: "Ancienneté de la clé",
    wkd: "WKD",
    published: "Publié",
    not_published: "Non publié",
    keyserver: "Serveur de clés",
    session_account: "Session et compte",
    user_id: "ID utilisateur",
    session_duration: "Durée de la session",
    user_agent: "Agent utilisateur",
    email_statistics: "Statistiques des e-mails",
    total_emails: "Total des e-mails",
    archived: "Archivé",
    custom_folders: "Dossiers personnalisés",
    storage: "Stockage",
    performance: "Performances",
    page_load: "Chargement de la page",
    dom_ready: "DOM prêt",
    js_heap: "Tas JS",
    screen: "Écran",
    viewport: "Zone d'affichage",
    network: "Réseau",
    status: "État",
    online: "En ligne",
    connection:
      "Tor est encore en train de se connecter, et nous avons bloqué cette requête pour empêcher votre trafic de fuir. Un instant pour que Tor finisse, puis un autre essai, fonctionnera.",
    speed: "Vitesse",
    latency: "Latence",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Actions",
    export_debug_report: "Exporter le rapport de débogage",
    refresh_crypto_status: "Actualiser l'état cryptographique",
    force_reload: "Forcer le rechargement",
    unregister_service_workers: "Désenregistrer les Service Workers",
    clear_cache_reload: "Vider tout le cache et recharger",
    clear_cache_confirm_message:
      "Cette action efface les données en cache sur cet appareil et recharge Aster Mail. Vous devrez peut-être vous reconnecter.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Joue les sons d'Aster lorsque vous envoyez un e-mail ou annulez un envoi, commencez un message, joignez des fichiers, archivez ou déplacez des e-mails et voyez une erreur.",
    notification_sound: "Son des notifications",
    current_plan: "Forfait actuel",
    free: "Gratuit",
    available_plans: "Forfaits disponibles",
    current: "Actuel",
    manage_payment: "Gérer le paiement",
    reactivate: "Réactiver",
    manage_plan: "Gérer le forfait",
    manage_plan_description: "Modifier votre abonnement",
    cancel_plan_warning:
      "Vous conserverez les fonctionnalités premium jusqu'à la fin de cette période de facturation, puis votre forfait passera au forfait gratuit. Votre courrier, vos contacts et vos paramètres restent avec vous.",
    cancel_plan: "Annuler le forfait",
    billing_history: "Historique de facturation",
    billing_status_active: "Actif",
    billing_status_renews: "Renouvellement le {{date}}",
    billing_status_pauses: "Mise en pause le {{date}}",
    billing_status_lifetime: "À vie",
    billing_lifetime_note:
      "Ce forfait ne se renouvelle jamais et vous ne le payez plus jamais. Pour le modifier, contactez l'assistance Aster.",
    billing_status_ending: "Se termine le {{date}}",
    billing_status_attention: "Le paiement nécessite votre attention",
    billing_member_since: "Membre depuis le {{date}}",
    billing_keep_title: "Conserver votre forfait",
    billing_payment_method: "Moyen de paiement",
    billing_switch_yearly_subtitle:
      "{{monthly}}/mois, facturé {{yearly}} par an",
    billing_save_amount: "Économisez {{amount}}",
    billing_term_heading: "Période de facturation",
    billing_pay_yearly: "Payer annuellement",
    billing_pay_monthly: "Payer mensuellement",
    billing_billed_yearly_total: "Facturé {{amount}} par an",
    billing_billed_monthly: "Facturé chaque mois",
    billing_save_percent: "Économisez {{percent}} %",
    billing_select_plan_hint: "Sélectionnez un forfait pour continuer",
    billing_addon_active: "Actif",
    billing_addon_ending: "Se termine",
    billing_addon_ends: "Se termine le {{date}}",
    billing_add_storage_summary: "Ajouter {{size}} de stockage",
    billing_storage_status_ok: "Espace largement suffisant",
    billing_storage_status_near: "Presque plein",
    billing_storage_status_full: "Action requise",
    billing_storage_status_full_tip:
      "Vous avez atteint la limite de votre forfait. Passez à un forfait supérieur pour en ajouter davantage.",
    billing_storage_status_near_tip:
      "Vous approchez de la limite de votre forfait.",
    billing_upgrade_note: "Résiliez à tout moment. Vos e-mails restent à vous.",
    billing_thanks_title: "Merci de soutenir Aster",
    billing_thanks_body:
      "Votre soutien aide une petite équipe à continuer de développer Aster.",
    billing_thanks_free_title: "Merci d'utiliser Aster",
    billing_thanks_free_body:
      "Une petite équipe développe Aster avec soin. Passez à un forfait supérieur dès que vous avez besoin de plus de stockage, d'alias ou de domaines personnalisés.",
    billing_addons_subtitle: "Plus d'espace, même forfait",
    billing_support_subtitle: "Envoyer un message à l'équipe",
    billing_upsell_title: "Profitez de plus avec {{name}}",
    billing_upsell_price:
      "À partir de {{price}} par mois, facturé annuellement",
    billing_advantages_title_paid: "Ce que comprend votre forfait",
    billing_advantages_title_free: "Ce que vous obtenez avec {{name}}",
    billing_see_all_features: "Voir toutes les fonctionnalités de {{name}}",
    billing_compare_all_plans_subtitle:
      "Forfaits individuels et familiaux, mensuels ou annuels",
    billing_usage_upgrade_hint:
      "Passez à un forfait supérieur pour plus de place",
    usage_in_use: "{{current}} utilisés",
    billing_credits_subtitle: "Solde et recharges",
    billing_academic_subtitle: "Économisez avec une adresse universitaire",
    billing_history_empty:
      "Aucune facture pour le moment. Vos paiements apparaîtront ici après le premier prélèvement.",
    billing_invoice_count: "{{count}} factures",
    billing_invoice_count_one: "{{count}} facture",
    billing_invoice_count_other: "{{count}} factures",
    billing_addons_active_count: "{{count}} actifs",
    billing_addons_active_count_one: "{{count}} actif",
    billing_addons_active_count_other: "{{count}} actifs",
    academic_status_none: "Non demandé",
    academic_status_pending: "En attente de vérification",
    academic_status_verified: "Vérifié",
    billing_plan_heading: "Forfait",
    billing_hide_plans: "Masquer les forfaits",
    billing_cancel_notice_title: "Votre forfait va être résilié",
    billing_cancel_notice_body:
      "Votre forfait prend fin le {{date}}. Votre compte passera ensuite au forfait gratuit.",
    billing_renewals_heading: "Renouvellements",
    billing_amount: "Montant",
    billing_desc_payment_failed: "Échec du paiement",
    billing_desc_refund_processed: "Remboursement traité",
    billing_desc_payment_disputed: "Paiement contesté : {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, durée de {{months}} mois, payé avec {{currency}} sur {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, durée de {{months}} mois, crédité en {{currency}} sur {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, durée de {{months}} mois, prépayé en cryptomonnaie",
    credit_desc_applied_invoice: "Appliqué à une facture",
    credit_desc_applied_storage: "Appliqué à une option de stockage",
    credit_desc_applied_subscription_checkout:
      "Appliqué à un paiement d'abonnement",
    credit_desc_applied_subscription_payment:
      "Appliqué au règlement d'un abonnement",
    credit_desc_returned_checkout_not_started:
      "Remboursé car le paiement n'a pas pu démarrer",
    credit_desc_returned_checkout_incomplete:
      "Remboursé car le paiement n'a pas été finalisé",
    credit_desc_returned_payment_failed:
      "Remboursé car le paiement différé a échoué",
    credit_desc_reversed_invoice_voided: "Annulé car la facture a été annulée",
    credit_desc_reversed_refunded:
      "Annulé car l'achat a été remboursé ou contesté",
    credit_desc_referral_commission:
      "Commission de parrainage pour l'abonnement d'un ami",
    credit_desc_reversal_crypto_overpayment:
      "Annulation d'un crédit de trop-perçu en crypto",
    credit_desc_reversal_prepaid_residual:
      "Annulation d'un crédit de changement de forfait prépayé",
    credit_desc_unused_prepaid:
      "Temps prépayé inutilisé de votre forfait précédent",
    credit_desc_purchased: "Achat de {{amount}} de crédits",
    credit_desc_referral_reversed:
      "Commission de parrainage annulée : {{reason}}",
    credit_desc_install_bonus: "Bonus d'installation pour l'app de bureau",
    credit_desc_crypto_overpayment:
      "Crédit de trop-perçu en {{currency}} sur {{chain}}",
    storage_limit_exceeded: "Votre stockage est plein.",
    storage_limit_description:
      "Le nouveau courrier est en pause jusqu'à ce que vous libériez de l'espace. Pour recevoir à nouveau du courrier, supprimez quelques messages ou passez à un forfait supérieur. Votre courrier existant est en sécurité.",
    cancel_subscription: "Annuler l'abonnement",
    cancel_subscription_description:
      "Votre abonnement reste actif jusqu'à la fin de la période de facturation en cours. Ensuite, votre compte passe au forfait gratuit.",
    keep_plan: "Garder le forfait",
    cancelling: "Annulation...",
    continue_to_checkout: "Continuer vers le paiement",
    redirect_payment_description:
      "Vous serez redirigé vers notre fournisseur de paiement sécurisé pour finaliser votre achat.",
    billing_unavailable:
      "Les paiements sont momentanément indisponibles. Réessayez dans quelques minutes.",
    checkout_rate_limited:
      "Trop de tentatives. Patientez une minute, puis réessayez.",
    checkout_already_active:
      "Vous avez déjà un abonnement actif. Actualisez la page pour le voir.",
    checkout_session_mismatch:
      "Votre session a démarré sur un autre réseau ou navigateur. Déconnectez-vous, reconnectez-vous, puis réessayez.",
    checkout_family_group_member:
      "Vous appartenez déjà à un groupe familial. Quittez-le avant d'en créer un nouveau.",
    checkout_family_plan_active:
      "Votre forfait famille est déjà actif. Actualisez la page pour le voir.",
    checkout_crypto_open_invoice_limit:
      "Vous avez trop de factures crypto ouvertes. Terminez-en une ou annulez-la, puis réessayez.",
    checkout_crypto_active_card:
      "Annulez votre abonnement par carte avant de payer en crypto.",
    checkout_unpaid_subscription:
      "Votre dernière facture est impayée. Réglez-la dans Réglages, Facturation, puis réessayez.",
    checkout_pending_cancellation:
      "Votre abonnement doit être résilié. Réactivez le renouvellement avant de changer de forfait.",
    checkout_duplicate_subscription:
      "Vous avez déjà cet abonnement. Actualisez la page pour le voir.",
    checkout_provider_unreachable:
      "Notre prestataire de paiement ne répond pas. Patientez une minute, puis réessayez. Rien n'a été débité.",
    checkout_sca_required:
      "Votre banque doit confirmer ce paiement. Suivez les instructions de votre banque, puis réessayez.",
    checkout_card_declined:
      "Votre banque a refusé la carte. Utilisez une autre carte ou contactez votre banque.",
    checkout_collection_failed:
      "Impossible d'encaisser le paiement. Mettez à jour votre moyen de paiement dans Paramètres, Facturation, puis réessayez.",
    plan_not_available:
      "Ce forfait n'est pas disponible à l'achat pour l'instant. Choisissez un autre forfait ou revenez plus tard.",
    failed_checkout:
      "Impossible d'ouvrir le paiement. Réessayez. Votre facturation est inchangée.",
    failed_billing_portal:
      "Impossible d'ouvrir le portail de facturation. Réessayez. Votre forfait est inchangé.",
    subscription_cancelled:
      "Abonnement annulé. Il reste actif jusqu'à la fin de la période de facturation.",
    failed_cancel_subscription:
      "Impossible d'annuler votre abonnement. Réessayez. Votre forfait est toujours actif.",
    subscription_reactivated: "Abonnement réactivé",
    failed_reactivate: "Impossible de réactiver votre forfait. Réessayez.",
    daily: "Quotidien",
    weekly: "Hebdomadaire",
    biweekly: "Bihebdomadaire",
    monthly: "Mensuel",
    unlimited: "Illimité",
    test_notification: "Notification de test",
    test_notification_body: "Ceci est une notification de test d'Aster Mail",
    five_minutes: "5 minutes",
    fifteen_minutes: "15 minutes",
    thirty_minutes: "30 minutes",
    one_hour: "1 heure",
    two_hours: "2 heures",
    four_hours: "4 heures",
    eight_hours: "8 heures",
    five_keys: "5 clés",
    ten_keys: "10 clés",
    twenty_five_keys: "25 clés",
    auto_lock_after: "Verrouillage automatique après {{duration}} d'inactivité",
    hours: "{{count}} heures",
    hours_one: "{{count}} heure",
    days: "{{count}} jours",
    days_one: "{{count}} jour",
    failed_get_auth_data:
      "Impossible de charger vos informations de connexion. Réessayez.",
    downgrade: "Rétrograder",
    upgrade_to: "Passer à {{name}}",
    get_plan: "Choisir {{name}}",
    save_percent: "Économisez {{percent}} %",
    downgrade_to: "Rétrograder vers {{name}}",
    payment: "Paiement",
    cancels: "Annulation le",
    renews: "Renouvellement le",
    your_feedback: "Envoyer des commentaires",
    feedback_placeholder:
      "Décrivez votre idée ou le problème que vous avez rencontré",
    feedback_not_encrypted:
      "Les commentaires ne sont pas chiffrés de bout en bout. N'y incluez donc pas de mots de passe, de codes de récupération ni d'autres informations privées.",
    feedback_support_notice:
      "Ce formulaire est destiné aux commentaires, aux idées et aux signalements de bugs. Pour toute question ou aide concernant votre compte, écrivez plutôt à l'équipe d'assistance à l'adresse {{ email }}.",
    feedback_intro:
      "Partagez une idée, signalez un bug ou dites à l'équipe Aster ce que vous en pensez. Les commentaires n'ouvrent pas de demande d'assistance. Pour obtenir de l'aide ou une réponse, contactez l'assistance.",
    support_intro:
      "Pour obtenir de l'aide concernant votre compte, la facturation ou un problème que vous ne parvenez pas à résoudre, écrivez à l'équipe d'assistance.",
    support_email_label: "Écrire à l'assistance",
    support_help_label: "Centre d'aide",
    support_help_desc:
      "Consultez des guides et des réponses aux questions fréquentes.",
    support_status_label: "État du service",
    support_status_desc: "Vérifiez si Aster subit une panne.",
    support_security_label: "Signaler un problème de sécurité",
    sending: "Envoi...",
    send_feedback_button: "Envoyer le commentaire",
    thank_you_feedback: "Merci pour votre commentaire !",
    feedback_category_general: "Commentaire",
    feedback_category_idea: "Idée",
    feedback_category_bug: "Bug",
    too_many_requests:
      "Vous faites cela trop rapidement. Patientez un instant et réessayez.",
    please_log_in_feedback: "Pour envoyer des commentaires, connectez-vous.",
    failed_send_feedback: "Impossible d'envoyer vos commentaires. Réessayez.",
    other_ways_to_reach: "Contacter l'assistance",
    reset_to_defaults: "Réinitialiser par défaut",
    section_reset: "Section réinitialisée par défaut",
    reset_all_confirm: "Réinitialiser tous les paramètres par défaut ?",
    reset_section_confirm: "Réinitialiser cette section ?",
    reset_all_type_confirm:
      "Cette action réinitialise toutes vos préférences. Tapez RESET pour confirmer.",
    type_to_confirm: "Tapez {{text}} pour confirmer.",
    confirm_reset: "Confirmer la réinitialisation",
    delete_account_title: "Supprimer le compte",
    delete_account_permanent: "Cette action est définitive et irréversible",
    delete_account_description:
      "Tous vos e-mails, dossiers, contacts et clés de chiffrement seront définitivement supprimés. Vous ne pourrez récupérer aucune donnée associée à ce compte.",
    type_delete_confirm: "Pour confirmer la suppression, tapez",
    type_to_confirm_placeholder: "Tapez pour confirmer",
    enter_password_confirm: "Saisir votre mot de passe pour confirmer :",
    verifying_credentials: "Vérification des identifiants...",
    failed_verify_credentials:
      "Mot de passe incorrect. Réessayez. Votre compte est inchangé.",
    deleting_account: "Suppression du compte...",
    failed_delete_account:
      "Impossible de supprimer votre compte. Vérifiez votre mot de passe et réessayez. Votre compte est inchangé.",
    error_deleting_account:
      "Impossible de supprimer votre compte. Réessayez dans un instant. Si le problème persiste, contactez hello@aster.me.",
    "connection.title": "Connexion",
    "connection.description": "Choisir comment se connecter aux services Aster",
    "connection.title_info":
      "Aster prend en charge plusieurs routes vers ses serveurs. La route que vous choisissez change qui peut voir votre adresse IP et comment les requêtes nous parviennent. Vos messages restent chiffrés de bout en bout dans les deux cas.",
    "connection.direct": "Direct",
    "connection.direct_description":
      "Votre appareil se connecte directement aux serveurs Aster. C'est l'option la plus rapide, mais Aster peut voir votre adresse IP.",
    "connection.tor": "Tor",
    "connection.tor_description": "Acheminer le trafic via le réseau Tor",
    "connection.tor_snowflake": "Tor avec Snowflake",
    "connection.tor_snowflake_description":
      "Utiliser les ponts Snowflake pour résister à la censure",
    "connection.cdn_relay": "Relais CDN",
    "connection.cdn_relay_description":
      "Les requêtes passent par un relais qu'Aster exploite sur Cloudflare avant d'atteindre les serveurs d'Aster. Pour votre réseau, le trafic ressemble à du trafic CDN habituel, ce qui peut aider là où Aster est bloqué. Aster voit toujours votre adresse IP. Pour la masquer à Aster, utilisez Tor.",
    "connection.tor_warning":
      "Tout le trafic sera achemine via le reseau Tor. Des performances plus lentes sont a prevoir.",
    "connection.status_connected": "Connecté",
    "connection.status_connecting": "Connexion...",
    "connection.status_error":
      "Connexion perdue. Nouvelle tentative automatique.",
    "connection.status_disconnected": "Déconnecté",
    "connection.tor_unavailable_fallback":
      "Tor n'est pas disponible dans Aster Mail, votre connexion est donc désormais directe. Pour utiliser Tor, ouvrez Aster Mail dans Tor Browser.",
    "connection.relay_unavailable_fallback":
      "Le relais CDN n'est pas disponible à cette adresse, votre connexion est donc désormais directe.",
    "connection.tor_blocked":
      "Tor est désactivé, Aster a donc bloqué cette requête pour éviter une fuite de votre trafic. Pour la laisser passer, activez Tor.",
    "connection.tor_blocked_connecting":
      "Tor est encore en cours de connexion, Aster a donc bloqué cette requête pour éviter une fuite de votre trafic. Attendez que Tor soit connecté, puis réessayez.",
    "connection.requires_native_app":
      "Disponible dans les applications de bureau et mobiles",
    "connection.requires_desktop_app":
      "Disponible dans l'application de bureau",
    "connection.coming_soon": "Bientôt disponible",
    domain_ownership_verification: "Vérification de la propriété du domaine",
    txt_record: "Enregistrement TXT",
    mail_routing: "Routage du courrier",
    mx_record: "Enregistrement MX",
    sender_policy_framework: "Sender Policy Framework",
    spf_record: "Enregistrement SPF (TXT)",
    email_signing: "Signature des e-mails",
    dkim_record: "Enregistrement DKIM (TXT)",
    email_authentication_policy: "Politique d'authentification des e-mails",
    dmarc_record: "Enregistrement DMARC (TXT)",
    tls_reporting: "Rapports TLS",
    tlsrpt_record: "Enregistrement TLS-RPT",
    tlsrpt_description:
      "Les serveurs destinataires vous envoient un résumé quotidien lorsque la remise chiffrée vers votre domaine échoue, pour que vous repériez les problèmes avant vos utilisateurs.",
    dns_instruction_set_tlsrpt_host:
      "Copiez le nom d'hôte affiché ci-dessous dans le champ hôte",
    dns_instruction_set_tlsrpt_value:
      "Collez la valeur TLS-RPT exactement telle qu'affichee",
    optional_step: "Facultatif",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX depuis Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "Fichiers PST, MBOX ou EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Export MBOX ou EML",
    any_email_import: "Tout e-mail",
    any_email_import_description: "Fichiers MBOX, EML, CSV, PST",
    search_history: "Historique de recherche",
    folders_limit: "Dossiers",
    onboarding_compose_title: "Rédigez votre premier message",
    onboarding_compose_description:
      "Sélectionnez Rédiger pour écrire un e-mail, ou appuyez sur C. Aster chiffre le message sur votre appareil avant l'envoi.",
    onboarding_search_title: "Trouvez tout, en toute confidentialité",
    onboarding_search_description:
      "Sélectionnez le champ de recherche ou appuyez sur /. Vous pouvez affiner les résultats par expéditeur, date ou pièces jointes.",
    delete_imported_emails_confirm: "Supprimer les e-mails importés ?",
    import_delete_warning:
      "Cette action supprime définitivement les messages issus de cette importation. Vous ne pouvez pas l'annuler.",
    all_emails_filter: "Tous les e-mails",
    choose_label_color: "Choisir la couleur du libellé",
    hex_color_value: "Valeur de couleur hexadécimale",
    fetch_imap_folders: "Récupérer les dossiers IMAP",
    imap_folder_selection: "Sélection des dossiers IMAP",
    fetch_folders_instruction:
      'Cliquez sur "Récupérer les dossiers" pour charger les dossiers IMAP disponibles.',
    test_incoming_connection: "Tester la connexion de courrier entrant",
    test_smtp_connection: "Tester la connexion SMTP",
    show_sync_error_details:
      "Afficher les détails de l'erreur de synchronisation",
    disable_two_factor_auth: "Désactiver l'authentification à deux facteurs",
    disable_2fa_description:
      "Saisissez le code de votre app d’authentification et votre mot de passe pour désactiver l’authentification à deux facteurs. Votre compte sera moins protégé.",
    authenticator_code: "Code de l'authentificateur",
    disabling: "Désactivation...",
    disable_2fa: "Désactiver la 2FA",
    setup_two_factor_auth: "Configurer l'authentification à deux facteurs",
    view_guide: "Voir le guide",
    two_factor_guide_title:
      "Comment fonctionne l'authentification à deux facteurs",
    two_factor_guide_step_app:
      "Ouvrez l'application d'authentification de votre choix sur votre téléphone.",
    two_factor_guide_step_scan:
      "Scannez le code QR avec l'application, ou saisissez la clé secrète manuellement si vous ne pouvez pas scanner.",
    two_factor_guide_step_code:
      "Saisissez ci-dessous le code à 6 chiffres généré par l'application pour terminer la configuration.",
    verify_2fa_setup:
      "Saisissez le code à 6 chiffres de votre application d'authentification pour vérifier la configuration",
    two_factor_auth_enabled: "Authentification à deux facteurs activée",
    backup_code_security_note:
      "Chaque code de secours ne peut être utilisé qu'une seule fois. Conservez-les en lieu sûr.",
    delete_alias_confirmation:
      "Supprimer cet alias ? Cette action est irréversible.",
    alias_too_new_title: "Cet alias ne peut pas encore être supprimé",
    alias_too_new_message:
      "Les nouveaux alias restent actifs pendant 30 jours. Vous pourrez supprimer celui-ci à partir du {{date}}, ou passer à Supernova pour supprimer les alias immédiatement.",
    ghost_alias_too_new_title: "Cet alias fantôme ne peut pas encore expirer",
    ghost_alias_too_new_message:
      "Les nouveaux alias fantômes restent actifs pendant 30 jours. Vous pourrez faire expirer celui-ci à partir du {{date}}, ou passer à Supernova pour faire expirer les alias fantômes immédiatement.",
    delete_signature_confirmation:
      "Supprimer cette signature ? Cette action est irréversible.",
    delete_domain_confirmation:
      "Supprimer ce domaine ? Cette action est irréversible.",
    delete_address_confirmation:
      "Supprimer cette adresse ? Cette action est irréversible.",
    colorblind_protanopia: "Protanopie",
    enable_undo_send_label: "Activer l'annulation d'envoi",
    cancellation_period_label: "Période d'annulation en secondes",
    delete_your_account: "Supprimer votre compte",
    delete_account_grace_note:
      "Une fois la suppression confirmée, votre compte sera supprimé dans 30 jours. Pour annuler, reconnectez-vous avant cette date.",
    import_choose_file_step:
      "Cliquez sur « {{button}} » à côté de votre fournisseur ci-dessus pour téléverser vos fichiers",
    auto_discover_keys_title:
      "Découverte automatique des clés des destinataires",
    encrypt_by_default_title: "Chiffrer par défaut",
    encrypt_by_default_description:
      "Chiffrer automatiquement quand un destinataire publie une clé vérifiée",
    require_encryption_title: "Exiger le chiffrement",
    require_encryption_description:
      "Empêcher l'envoi non chiffré aux destinataires dont les clés sont connues",
    show_encryption_indicators_title: "Afficher les indicateurs de chiffrement",
    show_encryption_indicators_description:
      "Afficher des icônes de cadenas sur les messages chiffrés",
    publish_keys_wkd_title: "Publier les clés sur WKD",
    alias_pgp_title: "Utiliser PGP avec les alias",
    alias_pgp_description:
      "Quand cette option est désactivée, les e-mails que vous envoyez depuis un alias ne contiennent aucune signature PGP ni aucune information de clé qui les relie à votre compte.",
    publish_keys_wkd_description:
      "Rendre la clé de votre adresse principale découvrable via Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD ne publie pas les clés des alias ni des adresses de domaine personnalisé. Non couvertes : {{addresses}}",
    publish_to_keyservers_title: "Publier sur les serveurs de clés",
    publish_to_keyservers_description:
      "Rendre vos clés trouvables sur les serveurs de clés publics",
    info_forward_secrecy_title:
      "Qu'est-ce que la confidentialité persistante ?",
    info_forward_secrecy_description:
      "Vos clés de chiffrement tournent automatiquement selon un calendrier, ce qui limite le nombre de nouveaux e-mails qu'une seule clé compromise peut déverrouiller. Pour que vos e-mails restent lisibles sur tous vos appareils, votre compte conserve vos anciennes clés et des copies de vos messages, protégées par votre mot de passe. Toute personne qui obtient votre mot de passe peut donc encore lire vos anciens e-mails.",
    info_key_rotation_interval_title: "Intervalle de rotation des clés",
    info_key_rotation_interval_description:
      "La fréquence de rotation de votre clé de chiffrement. Une rotation plus fréquente est plus sûre, mais ajoute un peu de surcharge. Une semaine convient à la plupart des personnes.",
    info_key_history_limit_title: "Limite de l'historique des clés",
    info_key_history_limit_description:
      "Le nombre d'anciennes clés qu'Aster conserve pour que vous puissiez encore déchiffrer les anciens e-mails. Si vous choisissez une valeur trop basse, les messages antérieurs à la dernière rotation risquent de devenir illisibles.",
    info_wkd_title: "Qu'est-ce que WKD ?",
    info_wkd_description:
      "Un standard qui permet aux apps e-mail comme Thunderbird ou Proton de trouver automatiquement votre clé publique. Les contacts peuvent envoyer des mails chiffrés sans échange manuel.",
    info_keyservers_title: "Que sont les serveurs de clés ?",
    info_keyservers_description:
      "Des répertoires publics où l'on peut rechercher des clés PGP par adresse e-mail. Y publier votre clé permet à tout le monde de la trouver. La plupart des serveurs de clés ne permettent pas de supprimer entièrement une clé après sa publication.",
    keyserver_urls_title: "URLs des serveurs de clés",
    keyserver_urls_description:
      "Serveurs de clés supplémentaires à rechercher et publier, en plus des serveurs par défaut (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Ajouter",
    keyserver_remove: "Supprimer",
    keyserver_defaults_label: "Serveurs de clés par défaut",
    keyserver_custom_label: "Serveurs de clés personnalisés",
    keyserver_invalid_url: "Entrez une URL HTTPS valide",
    keyserver_saved: "Liste des serveurs de clés enregistrée",
    keyserver_publication_status: "Statut de publication",
    keyserver_status_published: "Publié",
    keyserver_status_not_published: "Non publié",
    keyserver_status_awaiting: "Confirmation en attente",
    keyserver_status_failed: "Échec",
    keyserver_tip_published:
      "Votre clé publique figure sur des serveurs de clés. Les personnes qui recherchent votre adresse peuvent la trouver et chiffrer les e-mails qu'elles vous envoient.",
    keyserver_tip_not_published:
      "Votre clé publique ne figure encore sur aucun serveur de clés. Personne ne peut la trouver en la cherchant. Publiez-la uniquement si vous voulez que l'on puisse la rechercher pour chiffrer les e-mails qui vous sont destinés.",
    keyserver_tip_awaiting:
      "Un serveur de clés a envoyé un e-mail de confirmation. Ouvrez-le et confirmez pour terminer la publication de votre clé.",
    keyserver_tip_failed:
      "La publication de votre clé n'a pas abouti. Réessayez dans quelques minutes.",
    keyserver_awaiting_hint:
      "Votre clé a été envoyée. Consultez votre boîte de réception pour l'e-mail de confirmation de keys.openpgp.org et cliquez sur le lien pour terminer la publication.",
    keyserver_failed_hint:
      "Le serveur de clés a rejeté votre clé. Essayez de la publier à nouveau.",
    keyserver_publish_btn: "Publier la clé",
    keyserver_republish_btn: "Republier la clé",
    keyserver_permanent_warning:
      "Une fois publiées, les clés ne peuvent pas être entièrement supprimées de la plupart des serveurs de clés.",
    keyserver_addresses_title: "Adresses à publier",
    keyserver_addresses_hint:
      "Sélectionnez les adresses à associer à votre clé publique. Tout le monde peut voir que les adresses sélectionnées partagent une même clé. Le serveur de clés envoie un e-mail de confirmation à chaque adresse.",
    keyserver_key_update_failed:
      "Impossible d'ajouter les adresses sélectionnées à votre clé. Réessayez.",
    keyserver_add_custom_label: "Ajouter un serveur personnalisé",
    info_require_encryption_title: "Exiger le chiffrement",
    info_require_encryption_description:
      "Envoie uniquement les e-mails qui peuvent être chiffrés de bout en bout. Si un destinataire n'a pas de clé PGP, le message ne sera pas envoyé.",
    info_storage_format_title: "Format de stockage",
    info_storage_format_description:
      "Aster Server conserve vos e-mails chiffrés dans le stockage standard d'Aster. L'IPFS privé les conserve dans un stockage adressé par contenu qui fonctionne aussi sur les serveurs d'Aster. Dans les deux cas, seules vos clés peuvent les déchiffrer.",
    info_block_fonts_title: "Pourquoi bloquer les polices distantes ?",
    info_block_fonts_description:
      "Les e-mails peuvent charger des polices depuis des serveurs externes. Le serveur de l'expéditeur voit alors votre IP et quand vous avez ouvert le message, comme un pixel espion.",
    info_block_css_title: "Pourquoi bloquer les feuilles de style distantes ?",
    info_block_css_description:
      "Les fichiers CSS dans les e-mails agissent comme des trackers cachés. Les charger dit au serveur de l'expéditeur votre IP, quand vous avez ouvert et quel appareil vous utilisez.",
    info_strip_exif_title: "Que sont les métadonnées d'image ?",
    info_strip_exif_description:
      "Les photos prises avec des téléphones et des appareils photo contiennent des données cachées, comme les coordonnées GPS, le modèle de l'appareil, l'horodatage et les informations d'objectif. Lorsque vous envoyez une image, ces données l'accompagnent. Aster les supprime avant l'envoi afin que les destinataires ne voient que les pixels.",
    info_spy_pixels_title: "Que sont les pixels espions ?",
    info_spy_pixels_description:
      "Des images 1x1 invisibles dans les e-mails. Au chargement, l'expéditeur voit votre IP, quand vous avez ouvert le message et votre type d'appareil. Aster les supprime avant qu'ils ne chargent.",
    info_folder_lock_mode_title: "Mode de verrouillage de dossier",
    info_folder_lock_mode_description:
      "Session verrouille le dossier à la fermeture de l'app. Au départ le verrouille dès que vous naviguez ailleurs, exigeant votre mot de passe à chaque retour.",
    info_block_remote_images_title: "Pourquoi bloquer les images distantes ?",
    info_block_remote_images_description:
      "Quand un e-mail charge des images depuis des serveurs externes, l'expéditeur peut voir votre adresse IP et quand vous l'avez ouvert. Les bloquer protège cette information.",
    info_remote_image_loading_title: "Options de chargement d'images",
    info_remote_image_loading_description:
      "Jamais : toujours bloquer. Demander : afficher une invite à chaque fois. Toujours : charger sans demander. Contrôle les exceptions à votre blocage d'images.",
    info_tracking_protection_title: "Protection contre le pistage",
    info_tracking_protection_description:
      "Empêche les e-mails d'informer l'expéditeur quand vous les ouvrez. Les expéditeurs utilisent des pixels de suivi, des polices et du CSS pour savoir qui a ouvert leurs e-mails et à quel moment.",
    info_block_tracking_links_title: "Que sont les liens de suivi ?",
    info_block_tracking_links_description:
      "Les e-mails publicitaires ajoutent des étiquettes cachées à leurs liens, comme utm_source, fbclid et gclid. Elles indiquent à l'expéditeur de quelle campagne vous venez et confirment que vous avez cliqué. Aster les retire de chaque lien du message, si bien que le lien ouvre toujours la même page sans rien signaler.",
    info_two_factor_auth_title: "Authentification à deux facteurs",
    info_two_factor_auth_description:
      "Ajoute une deuxième couche de sécurité à la connexion. Après votre mot de passe, vous saisissez un code à 6 chiffres depuis votre application d'authentification.",
    info_session_timeout_title: "Expiration de session",
    info_session_timeout_description:
      "Vous déconnecte automatiquement après une période d'inactivité. Utile sur les ordinateurs partagés ou si vous souhaitez une protection quand vous vous éloignez.",
    info_login_alerts_title: "Alertes de connexion",
    info_login_alerts_description:
      "Vous envoie un e-mail chaque fois que votre compte est connecté depuis un nouvel appareil ou lieu. Cela vous aide à détecter rapidement les accès non autorisés.",
    info_external_link_warnings_title: "Avertissements de liens externes",
    info_external_link_warnings_description:
      "Affiche un avertissement avant d'ouvrir un lien qui sort d'Aster. Aide à repérer les tentatives d'hameçonnage avant de cliquer.",
    info_auto_discover_keys_title: "Découverte automatique des clés",
    info_auto_discover_keys_description:
      "Recherche les clés publiques de vos destinataires via WKD, DANE, Autocrypt et les serveurs de clés publics pendant que vous rédigez un message. Lorsque vous ouvrez un e-mail signé provenant de l'extérieur d'Aster, la clé de l'expéditeur est aussi recherchée pour vérifier la signature, sauf en mode Isolement.",
    info_encrypt_by_default_title: "Chiffrer par défaut",
    info_encrypt_by_default_description:
      "Chiffre automatiquement les e-mails sortants quand la clé d'un destinataire provient de son propre domaine via WKD ou DANE, ou d'Autocrypt. Aster ne peut pas vérifier une clé présente uniquement sur un serveur de clés public. Pour l'utiliser, cliquez sur le cadenas dans le message.",
    info_show_encryption_indicators_title: "Indicateurs de chiffrement",
    info_show_encryption_indicators_description:
      "Affiche une icône de cadenas sur les e-mails pour indiquer si un message est chiffré, signé ou ni l'un ni l'autre, afin que vous voyiez d'un coup d'œil ce qui est protégé.",
    info_force_dark_mode_title: "Mode sombre pour les e-mails",
    info_force_dark_mode_description:
      "Lorsque Aster est en thème sombre, réécrit les styles des e-mails pour utiliser un fond sombre et du texte clair. Utile si les e-mails blancs brillants sont pénibles pour vos yeux.",
    info_undo_send_title: "Annuler l'envoi",
    info_undo_send_description:
      "Vous laisse un court délai pour annuler un e-mail après l'avoir envoyé. Rien n'est envoyé avant la fin du minuteur.",
    info_spam_sensitivity_title: "Sensibilité au spam",
    info_spam_sensitivity_description:
      "Élevée capte plus de spam mais peut parfois signaler de vrais e-mails. Basse en laisse passer davantage, avec moins de faux positifs. Moyenne convient à la plupart des utilisateurs.",
    info_conversation_grouping_title: "Regroupement des conversations",
    info_conversation_grouping_description:
      "Regroupe les e-mails avec le même sujet en un fil. Facilite le suivi d'une conversation sans faire défiler des messages individuels.",
    one_click_unsubscribe_supported: "Désabonnement en un clic pris en charge",
    open_unsubscribe_page: "Ouvrir la page de désabonnement",
    font_size: "Taille du texte",
    vision: "Vision",
    color_vision: "Vision des couleurs",
    reading: "Lecture",
    motion_layout: "Animations et mise en page",
    high_contrast: "Contraste élevé",
    high_contrast_description:
      "Augmenter le contraste entre le texte et les arrière-plans",
    reduce_transparency: "Réduire la transparence",
    reduce_transparency_description:
      "Supprimer les effets de flou et augmenter l'opacité des superpositions",
    underline_links: "Souligner les liens",
    underline_links_description:
      "Toujours souligner les liens pour une identification plus facile",
    dyslexia_friendly_font: "Police adaptée à la dyslexie",
    dyslexia_friendly_font_description:
      "Utiliser OpenDyslexic, une police conçue pour la lisibilité",
    text_spacing: "Espacement du texte",
    text_spacing_description:
      "Augmenter la hauteur de ligne, l'espacement des lettres et des mots",
    reduce_motion: "Réduire les animations",
    reduce_motion_description: "Minimiser les animations et les transitions",
    compact_mode: "Mode compact",
    compact_mode_description:
      "Afficher plus de contenu avec moins d'espacement",
    enable_shortcuts_description:
      "Utiliser les raccourcis clavier dans toute l'application",
    font_size_small: "Petit",
    font_size_default: "Par défaut",
    font_size_large: "Grand",
    font_size_extra_large: "Très grand",
    colorblind_none: "Aucun",
    colorblind_deuteranopia: "Deutéranopie",
    colorblind_tritanopia: "Tritanopie",
    colorblind_achromatopsia: "Niveaux de gris",
    create_email_alias: "Créer un alias e-mail",
    email_aliases: "Alias e-mail",
    custom_domains_label: "Domaines personnalisés",
    standard_aliases: "Standard",
    create_alias: "Créer un alias",
    alias_address: "Adresse de l'alias",
    generate_random: "Générer aléatoirement",
    alias_copied: "Alias copié dans le presse-papiers",
    address_copied: "Adresse copiée dans le presse-papiers",
    set_as_primary: "Définir comme adresse principale",
    primary_badge: "Principale",
    primary_address_label: "Adresse principale",
    change_address: "Changer d'adresse",
    address_change_title: "Changez votre adresse",
    address_change_intro_lead: "Lisez ce qui change avant de continuer.",
    address_change_keep_old_title: "Vous gardez {{email}}",
    address_change_keep_old_body:
      "Les messages envoyés à cette adresse arrivent toujours dans votre boîte de réception, et vous pouvez toujours l'utiliser pour vous connecter sur tous vos appareils.",
    address_change_no_limit_title: "Votre ancienne adresse reste la vôtre",
    address_change_no_limit_body:
      "Elle ne compte pas dans votre limite d'alias, personne d'autre ne peut la prendre et elle ne peut pas être supprimée.",
    address_change_once_title: "Un changement tous les 30 jours",
    address_change_once_body:
      "Après ce changement, vous pourrez en faire un autre le {{date}}.",
    address_change_effect_alias_title: "{{email}} n’est plus un alias",
    address_change_effect_alias_body:
      "Les règles, les redirections, les signatures et les alias inversés que vous avez définis pour cet alias sont supprimés. Les messages envoyés à cette adresse continuent d’arriver, désormais comme votre adresse principale.",
    address_change_permanent_title: "Vous ne pouvez pas annuler cette action",
    address_change_permanent_body:
      "{{email}} ne peut plus redevenir votre adresse principale.",
    address_change_pick_title: "Choisissez votre nouvelle adresse",
    address_change_use_alias: "Utiliser un de vos alias",
    address_change_alias_placeholder: "Choisir un alias",
    address_change_alias_search: "Rechercher des alias",
    address_change_alias_no_results:
      "Aucun alias ne correspond à votre recherche.",
    address_change_use_new: "Choisir une nouvelle adresse",
    address_change_name_rule:
      "Utilisez 3 à 40 lettres, chiffres ou points. Un point ne peut ni commencer ni terminer l\\'adresse, et les points ne peuvent pas se répéter.",
    address_change_name_placeholder: "votrenom",
    primary_address_info:
      "Les offres Supernova et Family vous permettent de changer d'adresse une fois tous les 30 jours. Votre ancienne adresse reste la vôtre : elle continue de recevoir vos messages et vous permet toujours de vous connecter.",
    primary_address_info_new_domain:
      "Si vous vous êtes inscrit avant le lancement d'aster.me, vous pouvez passer votre adresse à aster.me une fois gratuitement, avec n'importe quel forfait. Les offres Supernova et Family vous permettent de changer d'adresse une fois tous les 30 jours. Votre ancienne adresse reste la vôtre : elle continue de recevoir vos messages et vous permet toujours de vous connecter.",
    address_change_checking: "Vérification de la disponibilité",
    address_change_available: "{{email}} est disponible",
    address_change_unavailable: "{{email}} n'est pas disponible",
    address_change_same_as_current: "C'est déjà votre adresse",
    address_change_check_failed:
      "Impossible de vérifier cette adresse. Réessayez dans un instant.",
    address_change_review_title: "Vérifiez le changement",
    address_change_from: "Maintenant",
    address_change_to: "Après",
    address_change_effect_sending:
      "Les messages que vous envoyez partent de {{email}}.",
    address_change_effect_key:
      "Votre clé de chiffrement reste la même et reçoit {{email}} comme deuxième identité.",
    address_change_effect_signed_in: "Vous restez connecté partout.",
    address_change_effect_final:
      "Le changement est définitif. Pour continuer, saisissez votre nouvelle adresse.",
    address_change_type_to_confirm: "Saisissez {{email}} pour confirmer",
    address_change_password_title: "Confirmez qu'il s'agit bien de vous",
    address_change_password_body:
      "Pour continuer, saisissez votre mot de passe.",
    address_change_code_resent: "Nouveau code envoyé.",
    address_change_code_title: "Saisissez votre code de confirmation",
    address_change_code_inbox_tab:
      "Le bouton d'accès à la boîte de réception l'ouvre dans un nouvel onglet et garde cette fenêtre ouverte.",
    address_change_resume: "Terminer le changement d'adresse",
    address_change_code_body:
      "Cherchez un code à 6 chiffres dans {{email}}. Il expire dans 15 minutes.",
    address_change_code_label: "Code de confirmation",
    address_change_done_title: "Votre adresse est maintenant {{email}}",
    address_change_done_body:
      "{{email}} continue de recevoir vos messages et de vous connecter.",
    address_change_done_partial:
      "Votre adresse a changé, mais votre clé de chiffrement n'a pas fini de se mettre à jour. En attendant, votre nouvelle adresse ne figure pas sur votre clé.",
    address_change_updating_key: "Mise à jour de votre clé de chiffrement",
    address_change_failed: "Impossible de changer votre adresse. Réessayez.",
    address_change_code_too_many:
      "Trop de codes incorrects. Pour recevoir un nouveau code, recommencez le changement.",
    address_change_code_expired:
      "Ce code a expiré. Pour en recevoir un nouveau, recommencez le changement.",
    address_change_taken_now:
      "Cette adresse vient d'etre prise. Choisissez-en une autre.",
    address_change_code_invalid: "Ce code n'est pas correct.",
    address_change_locked_plan:
      "Changer d'adresse est une fonctionnalité des offres Supernova et Family.",
    address_change_locked_cooldown:
      "Vous pourrez changer d'adresse à nouveau le {{date}}.",
    address_change_locked_cooldown_unknown:
      "Vous avez changé d'adresse au cours des 30 derniers jours, vous ne pouvez donc pas encore en changer.",
    address_change_once_unknown:
      "Après ce changement, vous pourrez en faire un autre dans 30 jours.",
    address_change_free_title: "Votre passage à aster.me est gratuit",
    address_change_free_body:
      "Vous pouvez le faire une fois, avec n'importe quel forfait. Les changements suivants respectent la limite de votre forfait.",
    address_change_free_info:
      "Vous pouvez passer votre adresse à aster.me une fois gratuitement, avec n'importe quel forfait. Votre ancienne adresse reste la vôtre : elle continue de recevoir vos messages et vous permet toujours de vous connecter.",
    address_change_password_wrong: "Ce mot de passe n'est pas correct.",
    address_change_not_eligible:
      "Vous ne pouvez pas changer votre adresse pour le moment.",
    address_change_too_many_requests:
      "Vous avez lancé trop de changements d’adresse. Réessayez dans une heure.",
    address_change_resend_too_soon:
      "Patientez un instant avant de demander un autre code.",
    address_change_send_failed:
      "Impossible d'envoyer le code. Réessayez dans quelques minutes.",
    address_change_invalid_address:
      "Cette adresse n'est pas valide. Choisissez-en une autre.",
    address_change_locked_account_kind:
      "Seuls les comptes personnels peuvent changer d'adresse.",
    address_change_locked_custom_domain:
      "Les adresses de votre propre domaine ne se changent pas ici.",
    address_change_locked_unavailable:
      "Le changement d'adresse n'est pas disponible pour le moment.",
    address_change_eligibility_failed:
      "Impossible de vérifier si vous pouvez changer votre adresse.",
    address_change_domain_label: "Domaine",
    primary_address_set: "Adresse principale mise à jour",
    primary_address_reset: "Rétablir votre adresse par défaut",
    also_receives_at: "Reçoit aussi à {{email}}",
    alias_grace_days: "{{days}}j restants",
    domain_grace_days: "{{days}}j restants",
    domain_grace_upgrade_hint:
      "Effectuez une mise à niveau pour conserver ce domaine actif",
    domain_shared_by: "Partagé par {{owner}}",
    domain_shared_hint:
      "Ce domaine appartient à un autre membre de votre forfait Famille. Seul le propriétaire peut modifier ses réglages.",
    domain_shared_label: "Partagé",
    alias_reserved: "Réservé",
    alias_original_label: "Adresse d'origine",
    alias_original_hint:
      "Elle ne compte pas dans votre limite d'alias et reste active pour que vous continuiez à recevoir vos e-mails.",
    alias_grace_upgrade_hint:
      "Passez à un plan supérieur pour garder cet alias actif",
    alias_reserved_upgrade_hint:
      "Passez à un plan supérieur pour réactiver cet alias",
    invalid_address: "Saisissez une adresse e-mail valide.",
    alias_already_taken: "Cet alias est déjà utilisé. Essayez-en un autre.",
    alias_create_failed:
      "Impossible de créer cet alias. Réessayez. Vos autres alias sont inchangés.",
    alias_generate_failed: "Impossible de générer un alias. Réessayez.",
    alias_invalid:
      "Cet alias n'est pas valide. Utilisez uniquement des lettres, des chiffres, des points, des traits de soulignement et des tirets.",
    domain_not_available:
      "Ce domaine n'est pas disponible pour l'instant. Essayez-en un autre.",
    failed_create_address: "Impossible d'enregistrer cette adresse. Réessayez.",
    domain_limit_reached: "Limite de domaines atteinte",
    add_custom_domain: "Ajouter un domaine personnalisé",
    domain_name_label: "Nom de domaine",
    invalid_domain: "Saisissez un domaine valide.",
    failed_add_domain:
      "Impossible d'ajouter ce domaine. Réessayez. Vos autres domaines sont inchangés.",
    configure_dns_for: "Configurer le DNS pour {{domain}}",
    dns_instruction_login:
      "Connectez-vous à votre registraire de domaine ou fournisseur DNS",
    dns_instruction_navigate: "Accédez à la gestion DNS de votre domaine",
    dns_instruction_add_txt:
      "Ajoutez un nouvel enregistrement TXT avec l'hôte et la valeur indiqués ci-dessous",
    dns_instruction_save_wait:
      "Enregistrez vos modifications et attendez la propagation",
    dns_instruction_add_mx:
      "Ajoutez un nouvel enregistrement MX dans vos paramètres DNS",
    dns_instruction_set_priority:
      "Définissez la priorité et le serveur de messagerie comme indiqué ci-dessous",
    dns_instruction_save: "Enregistrez vos modifications",
    dns_instruction_add_txt_settings:
      "Ajoutez un nouvel enregistrement TXT dans vos paramètres DNS",
    dns_instruction_set_spf:
      "Définissez la valeur sur l'enregistrement SPF indiqué ci-dessous",
    dns_instruction_merge_spf:
      "Si vous avez déjà un enregistrement SPF, ajoutez la directive include: à votre enregistrement existant",
    dns_instruction_set_dkim:
      "Définissez la valeur sur la clé DKIM indiquée ci-dessous",
    dns_instruction_set_dmarc_host:
      "Copiez le nom d'hôte affiché ci-dessous dans le champ hôte",
    dns_instruction_set_dmarc_value:
      "Définissez la valeur sur la politique DMARC indiquée ci-dessous",
    edit_external_account: "Modifier le compte externe",
    add_external_account: "Ajouter un compte externe",
    edit_account: "Modifier le compte",
    save_account: "Enregistrer le compte",
    update_account_button: "Mettre à jour le compte",
    security_manual: "Manuel",
    security_auto: "Automatique",
    security_implicit: "Implicite",
    security_none_warning:
      "Sans chiffrement, votre mot de passe et vos e-mails peuvent circuler sans protection entre Aster et votre autre fournisseur.",
    security_none: "Aucun",
    email_required: "Saisissez une adresse e-mail.",
    valid_email_required:
      "Saisissez une adresse e-mail valide, comme nom@example.com.",
    incoming_server_required: "Saisissez le serveur de courrier entrant.",
    private_address_error:
      "Saisissez un serveur de courrier public, et non une adresse locale ou privée. Utilisez le nom d'hôte public que vous a communiqué votre fournisseur.",
    username_required: "Saisissez un nom d'utilisateur pour ce compte.",
    password_required: "Saisissez un mot de passe pour ce compte.",
    connection_timeout_error:
      "Saisissez un délai d'attente entre 5 et 120 secondes.",
    fill_server_first:
      "Pour tester la connexion, saisissez d'abord le serveur, le nom d'utilisateur et le mot de passe.",
    fill_smtp_first:
      "Pour tester le serveur sortant, saisissez d'abord ses informations.",
    fill_connection_first:
      "Pour tester la connexion, saisissez d'abord les informations de connexion.",
    connection_test_failed:
      "Le test de connexion a échoué. Vérifiez le serveur, le port et le mot de passe ci-dessous. Votre connexion enregistrée est inchangée.",
    account_updated: "Compte mis à jour",
    account_added: "Compte ajouté",
    account_settings_not_saved:
      "Compte enregistré, mais ses paramètres de synchronisation et avancés n’ont pas été enregistrés",
    failed_update_account:
      "Impossible de mettre à jour ce compte. Réessayez. Vos paramètres précédents sont toujours actifs.",
    failed_add_account: "Impossible d'ajouter ce compte. Réessayez.",
    switch_failed: "Impossible de changer de compte. Réessayez.",
    unexpected_error: "Une erreur s'est produite. Réessayez.",
    failed_sync:
      "La synchronisation ne s'est pas terminée. Aster Mail réessaie automatiquement, et votre courrier des deux côtés est en sécurité.",
    failed_delete_emails_external:
      "Impossible de supprimer ces e-mails de votre compte associé. Réessayez.",
    failed_fetch_folders_external:
      "Impossible de charger les dossiers de votre compte associé. Réessayez.",
    external_sign_in_rejected:
      "Le serveur de messagerie n'a pas accepté ce nom d'utilisateur et ce mot de passe. Vérifiez-les à nouveau. Si votre fournisseur exige un mot de passe d'application, saisissez-le à la place.",
    external_mailbox_access_off:
      "Votre fournisseur de messagerie a accepté la connexion, mais n'a pas ouvert la boîte aux lettres. Pour utiliser ce compte, activez l'accès IMAP dans les réglages de votre compte de messagerie, puis réessayez.",
    external_server_unreachable:
      "Aster Mail n'a pas pu se connecter à ce serveur de messagerie. Vérifiez le nom du serveur, le port et le paramètre de sécurité, puis réessayez.",
    external_reconnect_required:
      "Votre fournisseur n'accepte plus la connexion enregistrée pour ce compte. Pour continuer à l'utiliser, reconnectez le compte.",
    external_message_rejected:
      "Le serveur de messagerie de ce compte a refusé d'envoyer ce message.",
    external_send_reconnect_required:
      "Pour envoyer depuis ce compte, reconnectez-le et autorisez Aster Mail à envoyer des e-mails.",
    external_provider_not_ready:
      "Votre fournisseur a accepté la connexion, mais n'a pas encore ouvert la boîte aux lettres pour Aster Mail. Patientez quelques minutes, puis réessayez.",
    oauth_folder_picker_title: "Choisir les dossiers à synchroniser",
    oauth_folder_picker_description:
      "Aster Mail copie uniquement les e-mails des dossiers que vous sélectionnez. La boîte de réception est déjà sélectionnée.",
    oauth_folder_picker_load_failed:
      "Impossible de charger les dossiers de ce compte.",
    oauth_folder_picker_none_selected: "Sélectionnez au moins un dossier.",
    oauth_folder_picker_start: "Lancer la synchronisation",
    show_password_toggle: "Afficher le mot de passe",
    hide_password_toggle: "Masquer le mot de passe",
    hide_smtp_password: "Masquer le mot de passe SMTP",
    show_smtp_password: "Afficher le mot de passe SMTP",
    please_enter_password: "Saisissez votre mot de passe pour continuer.",
    please_enter_2fa_code:
      "Saisissez le code actuel de votre application d'authentification.",
    invalid_2fa_code:
      "Ce code ne correspond pas. Saisissez le code actuel de votre application d'authentification.",
    incorrect_password_error:
      "Mot de passe incorrect. Réessayez. Votre compte n'est pas verrouillé.",
    failed_retrieve_auth:
      "Impossible de charger vos informations de connexion. Réessayez.",
    failed_verify_password: "Mot de passe incorrect. Réessayez.",
    failed_export_private_key:
      "Impossible d'exporter votre clé. Réessayez. Votre clé est inchangée.",
    type_regenerate: "Tapez regenerate",
    client_side_encryption: "Chiffrement côté client",
    client_side_encryption_description:
      "Tout le chiffrement se fait dans votre navigateur avant que les données ne quittent votre appareil",
    zero_knowledge_storage: "Stockage à accès zéro",
    zero_knowledge_storage_description:
      "Vos e-mails stockés sont chiffrés avec des clés que vous seul détenez.",
    email_content_attachments: "Contenu des e-mails et pièces jointes",
    folder_names_structure: "Noms et structure des dossiers",
    drafts_signatures: "Brouillons et signatures",
    contact_information_label: "Informations de contact",
    auto_discover_keys_description:
      "Rechercher les clés des destinataires via WKD, DANE et les serveurs de clés pendant la rédaction",
    key_published_wkd: "Clé publiée sur WKD",
    key_removed_wkd: "Clé retirée de WKD",
    failed_publish_wkd:
      "Impossible de publier votre clé publique dans l'annuaire public. Réessayez. Vos clés sont inchangées.",
    failed_remove_wkd:
      "Impossible de retirer votre clé de l'annuaire public. Réessayez.",
    key_published_keyserver: "Clé publiée sur le serveur de clés",
    keyserver_publish_unconfirmed:
      "Demande de publication envoyée, mais l'état n'a pas pu être confirmé.",
    failed_publish_keyserver:
      "Impossible de publier votre clé publique sur le serveur de clés. Réessayez.",
    mailto_unregister_manual:
      "Pour empêcher Aster Mail d'ouvrir les liens mailto, supprimez le gestionnaire dans les réglages de votre navigateur.",
    failed_save_setting: "Impossible d'enregistrer ce paramètre. Réessayez.",
    keys_cannot_remove_keyservers:
      "Une fois qu'une clé est sur un serveur de clés public, elle ne peut plus être retirée. Réfléchissez-y bien avant de publier.",
    copied_to_clipboard: "Copié dans le presse-papiers",
    category_storage_limits: "Stockage et limites",
    category_email_features: "Fonctionnalités e-mail",
    category_organization: "Organisation",
    category_security_plans: "Sécurité",
    category_privacy: "Confidentialité",
    category_import_export: "Import et export",
    category_support: "Assistance",
    category_apps_integrations: "Applications et intégrations",
    feature_secure_storage: "Stockage sécurisé",
    feature_max_attachment: "Taille maximale des pièces jointes",
    feature_daily_send_limit: "Limite d'envoi quotidienne",
    feature_email_retention: "Conservation des e-mails",
    feature_e2e_encryption: "Chiffrement de bout en bout",
    feature_zero_knowledge: "Architecture zéro accès",
    feature_email_aliases: "Alias e-mail",
    feature_custom_domains: "Domaines personnalisés",
    feature_scheduled_sending: "Envoi programmé",
    feature_undo_send: "Annuler l'envoi",
    feature_read_receipts: "Accusés de réception",
    feature_email_templates: "Modèles d'e-mail",
    feature_auto_responder: "Réponse automatique",
    feature_smart_folders: "Dossiers intelligents",
    feature_advanced_search: "Recherche avancée",
    feature_contacts: "Contacts",
    feature_contact_groups: "Groupes de contacts",
    feature_two_factor: "Authentification à deux facteurs",
    feature_recovery_codes: "Codes de récupération",
    feature_password_folders: "Dossiers protégés par mot de passe",
    feature_session_management: "Gestion des sessions",
    feature_login_notifications: "Notifications de connexion",
    feature_encrypted_exports: "Exports chiffrés",
    feature_hardware_key: "Support des clés matérielles",
    feature_no_ads: "Pas de publicité",
    feature_no_tracking: "Pas de suivi",
    feature_anonymous_signup: "Inscription anonyme",
    feature_tor_support: "Support Tor",
    feature_link_tracking: "Protection contre le suivi des liens",
    feature_remote_image_blocking: "Blocage des images distantes",
    feature_import_gmail: "Importer depuis Gmail",
    feature_import_outlook: "Importer depuis Outlook",
    feature_export_emails: "Exporter les e-mails",
    feature_export_contacts: "Exporter les contacts",
    feature_help_center: "Accès au centre d'aide",
    feature_community_forum: "Forum communautaire",
    feature_email_support: "Support par e-mail",
    feature_priority_support: "Support prioritaire",
    feature_response_time: "Temps de réponse",
    feature_web_app: "Application web",
    feature_android_app: "Application Android",
    feature_desktop_app: "Application de bureau",
    feature_browser_extension: "Extension de navigateur",
    feature_caldav: "Aster Calendar",
    feature_labels: "Libellés",
    feature_mbox_import: "Import MBOX",
    feature_two_factor_auth: "Authentification à deux facteurs",
    feature_password_protected_folders: "Dossiers protégés par mot de passe",
    feature_link_tracking_protection: "Protection contre le suivi des liens",
    feature_ios_app: "Application iOS",
    feature_imap_smtp: "Accès IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Accès API",
    feature_100_emails: "100 e-mails",
    feature_200_emails: "200 e-mails",
    feature_500_emails: "500 e-mails",
    feature_10_seconds: "10 secondes",
    feature_30_seconds: "30 secondes",
    feature_60_seconds: "60 secondes",
    feature_30_days: "30 jours",
    feature_1_year: "1 an",
    feature_48_hours: "48 heures",
    feature_24_hours: "24 heures",
    plan_personal: "Personnel",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Gratuit",
    per_month: "/mois",
    for_life: "à vie",
    back_to_plans: "Retour aux forfaits",
    compare_all_features: "Comparer toutes les fonctionnalités",
    continue_with_plan: "Continuer avec {{plan}}",
    select_your_plan: "Sélectionnez votre forfait",
    plan_features: "Fonctionnalités de {{plan}}",
    all_plans_include_privacy:
      "Tous les forfaits incluent nos fonctionnalités de base en matière de confidentialité et de sécurité.",
    upgrade_downgrade_anytime:
      "Mettez à niveau ou rétrogradez à tout moment depuis vos paramètres.",
    features: "Fonctionnalités",
    protect_folder: "Protéger le dossier",
    unlock_folder: "Déverrouiller le dossier",
    change_folder_password: "Changer le mot de passe",
    remove_folder_password: "Supprimer le mot de passe",
    folder_password: "Mot de passe du dossier",
    set_password: "Définir le mot de passe",
    unlock_button: "Déverrouiller",
    update_password_button: "Mettre à jour le mot de passe",
    remove_protection: "Supprimer la protection",
    submit: "Soumettre",
    enter_strong_password: "Saisir un mot de passe fort",
    re_enter_password: "Ressaisir votre mot de passe",
    keep_saved_password:
      "Laissez vide pour conserver le mot de passe enregistré",
    enter_your_password: "Saisir votre mot de passe",
    enter_current_password_folder: "Saisir le mot de passe actuel",
    enter_new_password_folder: "Saisir le nouveau mot de passe",
    re_enter_new_password: "Ressaisir le nouveau mot de passe",
    enter_password_to_confirm: "Saisir votre mot de passe pour confirmer",
    password_min_8: "Utilisez au moins 8 caractères.",
    passwords_do_not_match_folder:
      "Les mots de passe ne correspondent pas. Saisissez-les à nouveau.",
    choose_stronger_password:
      "Ce mot de passe est faible. Utilisez un mot de passe plus long ou plus varié.",
    enter_password_required: "Saisissez votre mot de passe pour continuer.",
    enter_current_password_required: "Saisissez votre mot de passe actuel.",
    new_password_min_8: "Utilisez au moins 8 caractères.",
    new_passwords_do_not_match:
      "Les mots de passe ne correspondent pas. Saisissez-les à nouveau.",
    choose_stronger_new_password:
      "Ce mot de passe est faible. Utilisez un mot de passe plus long ou plus varié.",
    enter_password_confirm_required:
      "Saisissez votre mot de passe pour continuer.",
    no_password_recovery_title: "Ce mot de passe ne peut pas être récupéré.",
    no_password_recovery_desc:
      "Si vous oubliez ce mot de passe, personne ne pourra récupérer ce dossier pour vous. Conservez-le en lieu sûr.",
    folder_protected_desc:
      "Ce dossier est protégé. Saisissez votre mot de passe pour accéder à son contenu.",
    remove_protection_warning_title: "Retirer le mot de passe de ce dossier",
    remove_protection_warning_desc:
      "Après cela, toute personne connectée à votre compte pourra lire ce dossier sans mot de passe distinct. Assurez-vous que votre compte lui-même est bien protégé.",
    password_strength_label: "Force du mot de passe",
    all_emails_conversations: "Tous les e-mails et conversations",
    drafts_templates: "Brouillons et modèles",
    custom_folders_labels: "Dossiers et libellés personnalisés",
    contacts_address_book: "Contacts et carnet d'adresses",
    account_preferences_settings: "Préférences et paramètres du compte",
    encryption_keys_security: "Clés de chiffrement et données de sécurité",
    delete_confirmation_word: "DELETE",
    type_delete_placeholder: "Tapez {word} ici",
    enter_your_password_placeholder: "Saisir votre mot de passe",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "Modifie la taille du texte des e-mails et d'une partie du texte de l'app. Pour tout agrandir, utilisez le zoom de votre navigateur.",
    font_size_reset: "Réinitialiser",
    font_size_decrease: "Texte plus petit",
    font_size_increase: "Texte plus grand",
    font_size_description_desktop:
      "Modifie la taille du texte des e-mails et d'une partie du texte de l'app. Pour tout agrandir, modifiez Taille de l'interface dans Apparence.",
    interface_zoom: "Taille de l'interface",
    interface_zoom_description:
      "Agrandit ou réduit le texte, les icônes et les espacements dans toute l'app.",
    interface_zoom_shortcut:
      "Pour modifier la taille au clavier, appuyez sur Ctrl+Plus ou Ctrl+Moins. Pour la réinitialiser, appuyez sur Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Pour modifier la taille au clavier, appuyez sur Commande+Plus ou Commande+Moins. Pour la réinitialiser, appuyez sur Commande+0.",
    vision_description:
      "Paramètres pour une meilleure visibilité et un meilleur contraste",
    color_vision_description:
      "Appliquer des filtres de couleur pour adapter l'interface aux déficiences de la vision des couleurs",
    reading_description:
      "Ajuster la police et l'espacement pour améliorer la lisibilité",
    motion_layout_description:
      "Contrôler les animations et la densité de l'interface",
    keyboard_shortcuts_description:
      "Utiliser les raccourcis clavier pour les actions courantes",
    manage_encryption_description:
      "Gérer vos clés de chiffrement et la récupération de compte",
    password_required_title: "Mot de passe requis",
    enter_password_view_settings:
      "Saisissez votre mot de passe pour voir les paramètres de chiffrement",
    created_date: "Créée le {{date}}",
    export_public_key_label: "Exporter la clé publique",
    export_private_key_label: "Exporter la clé privée",
    export_private_key_warning:
      "Conservez le fichier en lieu sûr et ne le partagez jamais. Quiconque le possède peut lire vos e-mails.",
    export_two_factor_hint:
      "Votre compte utilise l'authentification à deux facteurs. Saisissez le code actuel de votre application d'authentification pour continuer.",
    verify_identity_export:
      "Vérifiez votre identité pour exporter votre clé privée",
    two_fa_code_label: "Code 2FA",
    codes_remaining_count: "{{remaining}} sur {{total}} restants",
    codes_used_count: "{{used}} utilisés",
    running_low_warning:
      "Il vous reste peu de codes de récupération. Générez-en un nouvel ensemble et conservez-le en lieu sûr.",
    download_pdf: "Télécharger le PDF",
    regenerate_codes_label: "Régénérer les codes",
    regenerate_codes_warning:
      "Vos codes de récupération actuels cessent de fonctionner dès que vous en générez de nouveaux. Enregistrez le nouvel ensemble en lieu sûr avant de fermer cette fenêtre. Tapez",
    end_to_end_encrypted: "Chiffré de bout en bout",
    all_data_protected:
      "Vos e-mails stockés sont chiffrés avec des clés que vous seul détenez. Aster peut voir les détails de distribution, comme les adresses et les heures.",
    pgp_compatible: "Compatible PGP",
    pgp_compatible_description:
      "Envoyez des e-mails chiffrés à quiconque utilisant PGP.",
    emails_decrypted: "E-mails déchiffrés",
    last_decryption: "Dernier déchiffrement",
    encryption_behavior: "Comportement du chiffrement",
    control_encryption_description:
      "Contrôler comment le chiffrement est appliqué à vos e-mails",
    encryption_title: "Chiffrement",
    alias_limit_all_used:
      "Vous avez utilisé {{used}} de vos {{count}} alias du forfait actuel.",
    alias_forwards_description:
      "Créer une nouvelle adresse qui redirige vers votre boîte de réception.",
    address_label: "Adresse",
    display_name_sender_note:
      "Affiché comme nom d'expéditeur lorsque vous répondez depuis cet alias.",
    aliases_description:
      "Créez des adresses e-mail alternatives qui redirigent vers votre boîte de réception principale. Utilisez-les pour protéger votre vie privée ou organiser le courrier entrant.",
    twin_address_reserved: "Réservée pour vous",
    twin_address_available: "Disponible pour vous",
    twin_address_reserved_multiple:
      "Réservé pour vous sur {{ count }} domaines",
    twin_address_create: "Créer un alias",
    twin_address_dismiss: "Ignorer",
    custom_domain_addresses_note:
      "Vous pouvez également créer des adresses sur vos domaines personnalisés vérifiés.",
    alias_taken_try_different:
      "Cet alias est déjà pris. Essayez un nom différent.",
    upgrade_plan_more_aliases:
      "Mettez à niveau votre forfait pour créer plus d'alias et obtenir plus de fonctionnalités.",
    upgrade_plan_more_domains:
      "Mettez à niveau votre forfait pour ajouter plus de domaines et obtenir plus de fonctionnalités.",
    custom_domains_not_available: "Domaines personnalisés non disponibles",
    no_aliases_yet:
      "Aucun alias supplémentaire pour le moment. Créez-en un pour protéger votre vie privée.",
    no_domains_yet: "Aucun domaine personnalisé pour le moment",
    add_first_domain:
      "Ajoutez votre premier domaine personnalisé pour commencer",
    continue_setup: "Continuer la configuration",
    verified_count: "{{count}}/5 vérifiés",
    domain_receives_mail_send_pending:
      "Reçoit des e-mails. Pour envoyer depuis ce domaine, terminez la configuration.",
    used_count: "{{current}} / {{max}} utilisés",
    domains_usage_tip:
      "Vous avez utilisé {{current}} domaines sur les {{max}} de votre forfait.",
    domains_app_what_you_can_do: "Ce que vous pouvez faire",
    domains_app_know_heading: "Bon à savoir",
    domains_app_know_middleman_title: "Aster s'occupe du registrar pour vous",
    domains_app_know_middleman_desc:
      "Aster enregistre et gère votre domaine via NameSilo, un registrar accrédité par l'ICANN. Vous traitez uniquement avec Aster et vous n'avez jamais besoin d'un compte séparé chez un registrar.",
    domains_app_know_privacy_title: "Vos coordonnées restent privées",
    domains_app_know_privacy_desc:
      "Aster n'affiche pas vos coordonnées dans le WHOIS public lorsque le registre le permet. Quelques extensions exigent des données publiques, et Aster ne peut pas les y masquer.",
    domains_app_know_accurate_title: "Les informations d'enregistrement doivent être exactes",
    domains_app_know_accurate_desc:
      "Les règles de l'ICANN exigent des coordonnées exactes pour chaque domaine. Un domaine associé à de fausses informations peut être suspendu.",
    domains_app_know_transfer_title: "Les nouveaux domaines sont verrouillés pendant 60 jours",
    domains_app_know_transfer_desc:
      "Les règles de l'ICANN verrouillent chaque nouvel enregistrement et chaque transfert de domaine pendant 60 jours. Vous pouvez ensuite déplacer le domaine vers un autre registrar.",
    domains_app_know_renew_title: "Le renouvellement garde vos adresses actives",
    domains_app_know_renew_desc:
      "Vous voyez le prix du renouvellement avant de payer. Si un domaine expire, son site web et ses adresses e-mail cessent de fonctionner. Activez donc le renouvellement automatique ou renouvelez-le vous-même.",
    domains_app_know_refund_title: "Les enregistrements de domaine sont définitifs",
    domains_app_know_refund_desc:
      "Vérifiez le nom avant de payer. Si le domaine devient indisponible avant qu'Aster ne l'enregistre, vous êtes remboursé automatiquement.",
    domains_app_info_dns:
      "Les enregistrements DNS sont des réglages publics qui indiquent à Internet où distribuer vos e-mails et comment vérifier qu'ils viennent de vous. Les enregistrements MX servent à recevoir les e-mails. SPF, DKIM et DMARC aident les autres serveurs à faire confiance aux e-mails de votre domaine.",
    domains_app_info_whois:
      "Le WHOIS est un annuaire public qui indique qui a enregistré un domaine. Aster n'y affiche pas vos coordonnées lorsque le registre le permet.",
    domains_app_info_icann:
      "L'ICANN est l'organisation à but non lucratif qui fixe les règles des noms de domaine. Tous les registrars doivent les respecter.",
    domains_app_info_lock:
      "Le verrouillage du registrar empêche le transfert d'un domaine vers un autre registrar. L'ICANN l'exige pendant les 60 premiers jours suivant un nouvel enregistrement ou un transfert.",
    domains_app_terms: "Conditions d'utilisation",
    domains_app_moved_note:
      "Vos domaines actuels sont passés automatiquement à Aster Domains. Rien n'a changé, il s'agit d'une nouvelle interface pour les mêmes domaines.",
    domain_action_hide_records: "Masquer les enregistrements DNS",
    domain_action_manage_dns: "Modifier les enregistrements DNS",
    domain_action_registration: "Renouvellement et enregistrement",
    domains_app_process_heading: "Fonctionnement",
    domains_app_step_choose_title: "Choose a domain",
    domains_app_step_choose_desc:
      "Recherchez un nom, transférez un domaine vers Aster ou connectez le vôtre.",
    domains_app_step_register_title: "Payer et enregistrer",
    domains_app_step_register_desc:
      "Aster registers it for you, with no separate registrar account.",
    domains_app_step_dns_title: "Configurer le DNS",
    domains_app_step_dns_desc: "Aster ajoute et vérifie vos enregistrements de messagerie.",
    domains_app_step_address_title: "Ajouter des adresses",
    domains_app_step_address_desc:
      "Créez des adresses sur le domaine et utilisez-les dans Aster Mail.",
    domains_app_step_renew_title: "Renew",
    domains_app_step_renew_desc:
      "Consultez d'abord le prix, puis activez le renouvellement automatique.",
    domains_app_title: "Aster Domains",
    domains_app_intro:
      "Enregistrez des domaines, gérez votre DNS et centralisez tout avec Aster comme fournisseur DNS.",
    domains_app_register_title: "Enregistrer de nouveaux domaines",
    domains_app_register_desc:
      "Recherchez un domaine et achetez-le. Aster configure pour vous les enregistrements DNS de votre messagerie.",
    domains_app_transfer_title: "Transférer des domaines vers Aster",
    domains_app_transfer_desc:
      "Transférez vers Aster un domaine que vous possédez déjà et gérez-le au même endroit.",
    domains_app_dns_title: "Gérer votre DNS",
    domains_app_dns_desc:
      "Modifiez les enregistrements, vérifiez la configuration de votre messagerie et gérez les renouvellements sans quitter Aster.",
    domains_app_connect_title: "Connecter un domaine que vous possédez",
    domains_app_connect_desc:
      "Gardez votre registrar et utilisez le domaine pour vos adresses Aster Mail.",
    domains_app_more_note:
      "Nous ajouterons peut-être d'autres services à Aster Domains, et certains pourraient être gratuits avec votre compte Aster.",
    domains_app_open: "Ouvrir Aster Domains",
    domains_app_path_heading: "Quelle est votre situation ?",
    domains_app_path_own_title: "J'ai déjà un domaine",
    domains_app_path_own_desc:
      "Gardez-le chez votre registrar actuel. Aster vous indique les enregistrements DNS à y ajouter, puis les vérifie pour vous.",
    domains_app_manage_cta: "Gérer mes domaines",
    domains_app_path_own_cta: "Ajouter mon domaine",
    domains_app_path_buy_title: "I need a domain",
    domains_app_path_buy_desc:
      "Recherchez un nom et achetez-le auprès d'Aster. Nous configurons tous les enregistrements DNS pour vous, vous n'avez donc rien à copier.",
    domains_app_path_buy_cta: "Buy a domain",
    domains_app_learn_more: "En savoir plus",
    app_version_tip:
      "Voici votre numéro de version actuel. Il indique la version de {{product}} que vous utilisez. Mentionnez-le lorsque vous contactez l'assistance afin que nous puissions associer votre signalement à la bonne version, et consultez les paramètres pour voir si une mise à jour est disponible.",
    alias_usage_remaining: "Il vous reste {{count}} alias sur votre offre",
    alias_usage_remaining_one: "Il vous reste {{count}} alias sur votre offre",
    alias_usage_remaining_other:
      "Il vous reste {{count}} alias sur votre offre",
    alias_cap_upsell_benefit:
      "{{plan}} vous offre {{aliases}} alias pour {{price}} par mois.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} vous offre des alias illimités pour {{price}} par mois.",
    alias_cap_upsell_alternative:
      "{{plan}} supprime la limite d'alias si vous en avez besoin de plus.",
    alias_cap_upsell_title: "Obtenez plus d’alias",
    alias_cap_upsell_cta: "Passer à {{plan}}",
    special_offer_button: "Offre spéciale",
    special_offer_title: "La messagerie privée à moitié prix",
    special_offer_subtitle: "50 % de réduction sur les 12 premiers mois",
    special_offer_terms:
      "{{percent}} % de réduction sur les {{months}} premiers mois",
    special_offer_price_period: "par mois",
    special_offer_save_badge: "Économisez {{percent}} %",
    special_offer_unavailable:
      "Cette offre n'est plus disponible. Vous pouvez toujours passer à un forfait supérieur au prix normal.",
    special_offer_checkout_error:
      "Impossible de lancer le paiement. Réessayez.",
    special_offer_was_price: "Avant {{price}} par mois",
    special_offer_original_price: "Prix initial : {{price}}",
    special_offer_cta: "Profiter de {{percent}} % de réduction",
    special_offer_feature_aliases: "Alias illimités",
    special_offer_feature_vanguard: "Sécurité renforcée avec Vanguard",
    special_offer_feature_storage: "500 Go de stockage chiffré",
    special_offer_why_body:
      "Aster est une entreprise indépendante dotée d'une petite équipe, et votre soutien compte beaucoup pour nous. Les abonnements font fonctionner le service et nous permettent de continuer à développer Aster avec soin chaque jour. Cette offre vous aide à vous lancer.",
    special_offer_why_label: "Pourquoi cette offre ?",
    special_offer_feature_vanguard_body:
      "Verrouillage de l'app et protection avancée de la confidentialité.",
    special_offer_feature_domains_body:
      "Envoyez depuis des adresses sur vos propres domaines.",
    special_offer_feature_domains: "Jusqu'à 30 domaines personnalisés",
    special_offer_feature_storage_body:
      "De la place pour des années d'e-mails et de fichiers.",
    special_offer_feature_aliases_body:
      "Donnez à chaque site sa propre adresse.",
    special_offer_fine_print:
      "Vous payez {{offer_price}} par mois pendant les {{months}} premiers mois. Votre forfait est ensuite renouvelé à {{price}} par mois jusqu'à ce que vous l'annuliez dans Réglages.",
    special_offer_dismiss: "Ne plus afficher cette offre",
    special_offer_dismissed_toast: "Nous ne vous le montrerons plus.",
    special_offer_success_title: "Merci. Vous profitez maintenant de Nova.",
    special_offer_success_body:
      "Merci pour votre abonnement. Votre soutien compte beaucoup pour nous.",
    special_offer_hero_duration: "pendant {{months}} mois",
    special_offer_price_period_year: "par an",
    special_offer_hero_duration_year: "pendant la première année",
    special_offer_fine_print_year:
      "Vous payez {{offer_price}} pour la première année. Votre forfait est ensuite renouvelé à {{price}} par an jusqu'à ce que vous l'annuliez dans Réglages.",
    special_offer_billing_period: "Période de facturation",
    special_offer_black_friday_title:
      "Black Friday : {{percent}} % de réduction pendant {{months}} mois",
    special_offer_black_friday_body:
      "Profitez de {{percent}} % de réduction sur n'importe quel forfait annuel, ou sur n'importe quel forfait mensuel sauf Star, pendant vos {{months}} premiers mois.",
    holiday_offer_hero_off: "DE REMISE",
    holiday_offer_hero_first_months: "pendant vos {{months}} premiers mois",
    holiday_offer_title:
      "Offre des fêtes : {{percent}} % de remise pendant {{months}} mois",
    holiday_offer_body:
      "Profitez de {{percent}} % de remise sur vos {{months}} premiers mois avec n'importe quel forfait annuel, ou n'importe quel forfait mensuel sauf Star.",
    holiday_offer_mode_label: "À qui s'adresse l'offre",
    holiday_offer_for_me: "Pour moi",
    holiday_offer_as_gift: "En cadeau",
    holiday_gift_choose_plan: "Choisissez un forfait à offrir",
    holiday_gift_for_term: "pour {{term}}",
    gift_term_1_month: "1 mois",
    gift_term_3_months: "3 mois",
    gift_term_6_months: "6 mois",
    gift_term_1_year: "1 an",
    gift_length_label: "Durée du cadeau",
    gift_star_min_term: "Disponible à partir de 3 mois",
    gift_button_hide: "Masquer le bouton cadeau",
    gift_button_dont_show: "Ne plus afficher le bouton cadeau",
    gift_button_hidden_toast: "Le bouton cadeau est masqué.",
    gift_error_limit_reached:
      "Vous avez acheté le nombre maximal de cadeaux pour cette offre.",
    gift_error_checkouts_open:
      "Vous avez plusieurs achats de cadeaux inachevés. Réessayez plus tard.",
    gift_error_unavailable:
      "Les cadeaux ne sont pas disponibles pour le moment.",
    gift_error_already_redeemed: "Ce cadeau a déjà été utilisé.",
    gift_error_void: "Ce cadeau n'est plus valide.",
    gift_error_not_found:
      "Ce lien cadeau n'est pas valide. Vérifiez que vous avez copié le lien en entier.",
    gift_error_own_purchase:
      "Vous ne pouvez pas utiliser un cadeau que vous avez acheté. Envoyez le lien à la personne à qui il est destiné.",
    gift_error_recipient_has_plan:
      "Ce compte a déjà un forfait payant. Pour utiliser ce cadeau, connectez-vous avec un compte au forfait gratuit.",
    gift_error_generic: "Une erreur s'est produite. Réessayez.",
    gift_status_ready: "Prêt à envoyer",
    gift_status_redeemed: "Utilisé",
    gift_status_void: "N'est plus valide",
    gift_link_copied: "Lien cadeau copié",
    gift_row_title: "{{plan}} pendant {{term}}",
    gift_copy_link: "Copier le lien",
    gift_buy_unavailable: "Les cadeaux ne sont pas en vente pour le moment.",
    gift_purchase_received:
      "Merci pour votre achat. Votre lien cadeau apparaîtra ici dans un instant.",
    gift_purchase_cancelled: "Paiement annulé. Aucun montant n'a été débité.",
    gift_back_to_mail: "Retour à Mail",
    gift_page_title: "Cadeaux",
    gift_page_body:
      "Envoyez chaque lien à la personne à qui il est destiné. Elle se connecte ou crée un compte pour l'utiliser.",
    gift_pending:
      "Votre paiement est en cours de confirmation. Votre lien cadeau apparaîtra ici sous peu.",
    gift_buy_title: "Offrir un cadeau",
    gift_redeem_unavailable_title: "Ce cadeau n'est pas disponible",
    gift_redeemed_title: "Vous avez maintenant {{plan}}",
    gift_redeemed_body: "Votre cadeau couvre {{term}}.",
    gift_open_mail: "Ouvrir Aster Mail",
    gift_redeem_title: "On vous a offert Aster {{plan}}",
    gift_redeem_body:
      "Quelqu'un vous a offert {{term}} d'Aster {{plan}}. Pour l'utiliser, connectez-vous avec un compte au forfait gratuit.",
    gift_redeem_cta: "Utiliser le cadeau",
    gift_redeem_fine_print:
      "Le cadeau s'applique au compte auquel vous êtes connecté.",
    gift_create_account: "Créer un compte",
    gift_sign_in: "Se connecter",
    gift_billing_entry_title: "Offrir Aster",
    gift_billing_entry_body:
      "Achetez Aster pour quelqu'un et envoyez-lui un lien pour l'utiliser.",
    gift_billing_entry_cta: "Offrir un cadeau",
    gift_hero_line: "Offrez Aster à {{percent}} % de moins",
    gift_modal_title: "Offrir Aster",
    gift_page_headline: "Offrez Aster à {{percent}} % de moins",
    gift_recipient_benefit:
      "Une messagerie et un calendrier privés et chiffrés, sans publicité.",
    gift_offer_ends_on: "L'offre se termine le {{date}}",
    gift_features_title: "Ce que comprend {{plan}}",
    gift_cta_full: "Offrir {{term}} de {{plan}} pour {{price}}",
    gift_how_it_works: "Un seul paiement. Le cadeau ne se renouvelle jamais.",
    gift_page_lead:
      "Offrez à un ami ou à un proche une messagerie et un calendrier privés, protégés par le chiffrement de bout en bout. Choisissez un forfait et une durée, payez une seule fois, puis envoyez le lien cadeau. Aster n'a ni publicité ni investisseurs, donc chaque cadeau aide à financer la suite.",
    gift_history_title: "Vos cadeaux",
    special_offer_ends_in: "Se termine dans {{time}}",
    special_offer_not_on_star_monthly: "Non disponible pour Star mensuel",
    special_offer_renews_at: "Renouvelé à {{price}} après {{months}} mois",
    special_offer_prices_in_usd:
      "Les prix sont en dollars américains (USD), la devise dans laquelle vous payez.",
    special_offer_success_title_plan:
      "Merci. Vous profitez maintenant de {{plan}}.",
    special_offer_choose_plan: "Choisir un forfait",
    plan_billing_terms:
      "Les abonnements sont renouvelés automatiquement au tarif standard jusqu'à leur annulation. Vous pouvez annuler à tout moment dans Réglages.",
    upgrade_offer_note:
      "Votre réduction de {{percent}} % est appliquée au paiement.",
    dns_records_for_domain: "Enregistrements DNS pour ce domaine :",
    add_dns_records_description:
      "Ajoutez ces enregistrements DNS à votre registraire de domaine pour vérifier la propriété et activer l'e-mail :",
    domains_description:
      "Ajoutez votre propre domaine pour créer des adresses et envoyer des e-mails depuis votre domaine. Les domaines vérifiés apparaissent dans le sélecteur de domaine d'alias.",
    domains_page_description:
      "Utilisez votre propre domaine avec Aster Mail. Ajoutez un domaine que vous possédez déjà, ou achetez-en un nouveau et Aster Mail configure le DNS pour vous. Les domaines vérifiés apparaissent dans le sélecteur de domaine d'alias.",
    domains_yours_title: "Vos domaines",
    domains_empty_desc:
      "Avec votre propre domaine, votre adresse e-mail peut ressembler à vous@example.com.",
    domains_choice_own_desc:
      "Gardez-le là où vous l'avez acheté. Aster vous montre étape par étape ce qu'il faut modifier.",
    domains_choice_buy_desc:
      "Recherchez un nom et achetez-le ici. Aster le configure pour vous.",
    domains_add_title: "Ajouter un autre domaine",
    domains_status_ready: "Prêt à l'emploi",
    domains_status_setup: "Configuration non terminée",
    domains_status_checking: "Vérification de la configuration",
    domains_status_attention:
      "Action requise. Certains enregistrements DNS sont manquants.",
    domains_status_suspended:
      "Suspendu. Contactez l'assistance pour le rétablir.",
    domains_load_failed:
      "Vos domaines ne se sont pas chargés. Ils sont toujours dans votre compte.",
    add_or_buy_domain: "Ajouter ou acheter un domaine",
    add_domain_you_own: "Ajouter un domaine que vous possédez",
    buy_new_domain: "Acheter un nouveau domaine",
    search_domains_placeholder: "Rechercher dans vos domaines",
    no_matching_domains: "Aucun domaine ne correspond à votre recherche.",
    domains_send_receive_description:
      "Ajoutez votre propre domaine pour envoyer et recevoir des e-mails. Vous aurez besoin d'accéder aux paramètres DNS de votre domaine pour compléter la vérification.",
    verification_failed_retry: "Échec de la vérification. Réessayez.",
    dns_propagation_close_note:
      "Les modifications DNS peuvent prendre jusqu'à 48 heures pour se propager. Vous pouvez fermer cet assistant et vérifier plus tard.",
    configure_dns_description:
      "Suivez chaque étape pour configurer votre domaine. Aster vérifie les enregistrements directement via DNS.",
    domain_input_description:
      "Saisissez votre nom de domaine. Une fois le domaine ajouté, Aster vous guide dans la configuration DNS.",
    domain_limit_all_used:
      "Vous avez utilisé tous les {{count}} domaines de votre forfait actuel.",
    domain_limit_all_used_one:
      "Votre forfait actuel inclut 1 domaine, et vous l’utilisez déjà.",
    domain_without_www_note: "Saisissez votre domaine sans www ni https://",
    catch_all_label: "Fourre-tout",
    bimi_adj_added_title: "Titre ajouté.",
    bimi_adj_converted_inline_styles: "Styles en ligne convertis en attributs.",
    bimi_adj_derived_view_box: "viewBox ajoutée.",
    bimi_adj_removed_doctype: "Déclaration de type de document supprimée.",
    bimi_adj_removed_editor_data: "Données de l'éditeur supprimées.",
    bimi_adj_removed_metadata: "Métadonnées supprimées.",
    bimi_adj_removed_position: "Décalage de position supprimé.",
    bimi_adj_removed_size: "Largeur et hauteur fixes supprimées.",
    bimi_adj_removed_unsupported_attributes:
      "Attributs non pris en charge supprimés.",
    bimi_adj_set_tiny_ps_profile: "Profil SVG défini sur Tiny PS.",
    bimi_adjustments_title:
      "Aster a ajusté votre fichier pour qu'il respecte les exigences :",
    bimi_auto_checking:
      "Aster vérifie l'enregistrement automatiquement tant que cette page est ouverte.",
    bimi_check_again: "Vérifier à nouveau",
    bimi_checking: "Vérification en cours",
    bimi_choose_file: "Choisir un fichier",
    bimi_dmarc_invalid:
      "Votre enregistrement DMARC est illisible. Remplacez-le par un enregistrement valide.",
    bimi_dmarc_missing:
      "Ajoutez un enregistrement DMARC avec p=quarantine ou p=reject.",
    bimi_dmarc_not_enforced:
      "Définissez votre politique DMARC sur p=quarantine ou p=reject.",
    bimi_dmarc_organization_not_enforced:
      "La politique DMARC de votre domaine parent doit également être quarantine ou reject.",
    bimi_dmarc_partial:
      "Supprimez la balise pct de votre enregistrement DMARC ou définissez-la sur 100.",
    bimi_dmarc_ready: "Votre politique DMARC est quarantine ou reject.",
    bimi_dmarc_subdomain_policy_none:
      "Définissez la balise sp de votre enregistrement DMARC sur quarantine ou reject.",
    bimi_drop_here: "Faites glisser votre logo SVG ici.",
    bimi_err_doctype_entities:
      "Le fichier déclare des entités personnalisées, ce qui n'est pas autorisé.",
    bimi_err_empty: "L'image est vide.",
    bimi_err_external_reference:
      "Le fichier renvoie vers une ressource externe, ce qui n'est pas autorisé.",
    bimi_err_invalid_reference:
      "Le fichier contient une référence interne rompue.",
    bimi_err_invalid_value:
      "Le fichier contient une valeur d'attribut non autorisée.",
    bimi_err_malformed: "Ce fichier n'est pas un SVG valide.",
    bimi_err_missing_view_box:
      "L'image n'a pas de viewBox. Exportez-la avec une viewBox.",
    bimi_err_not_square:
      "Le logo n'est pas carré. Utilisez une largeur et une hauteur identiques.",
    bimi_err_not_svg: "Ce fichier n'est pas une image SVG.",
    bimi_err_not_utf8: "Ce fichier n'est pas un fichier SVG au format texte.",
    bimi_err_raster_image:
      "Le fichier contient une image bitmap intégrée. Utilisez uniquement des formes vectorielles.",
    bimi_err_script_content:
      "Le fichier contient un script, ce qui n'est pas autorisé.",
    bimi_err_text_not_outlined:
      "Le logo contient du texte. Vectorisez le texte avant d'exporter le fichier.",
    bimi_err_too_complex:
      "L'image est trop complexe. Simplifiez-la, puis exportez-la à nouveau.",
    bimi_err_too_large: "Le fichier est trop volumineux.",
    bimi_err_unsupported_element:
      "Le fichier contient des éléments non autorisés.",
    bimi_err_unsupported_style:
      "Le fichier utilise des styles ou des effets non autorisés, comme des filtres, des masques ou des feuilles de style.",
    bimi_error_domain_not_active:
      "Terminez la configuration de ce domaine avant de publier un logo.",
    bimi_error_file_too_large: "Le fichier dépasse 64 KB.",
    bimi_error_logo_required: "Importez un logo avant de publier.",
    bimi_error_not_svg_file: "Choisissez un fichier SVG.",
    bimi_error_throttled: "Patientez un instant, puis réessayez.",
    bimi_errors_title:
      "Ce fichier ne peut pas être utilisé comme logo de marque :",
    bimi_last_checked: "Dernière vérification : {time}",
    bimi_logo_public_note:
      "Votre logo est public. Toute personne qui reçoit vos e-mails peut le voir.",
    bimi_logo_ready: "Votre logo respecte les exigences.",
    bimi_managed_note:
      "Votre domaine a été acheté via Aster : l'enregistrement DNS est donc ajouté pour vous.",
    bimi_preview_alt: "Aperçu de votre logo de marque",
    bimi_preview_dark: "Sombre",
    bimi_preview_inbox_subject: "Votre dernière mise à jour",
    bimi_preview_inbox_title: "Aperçu dans la boîte de réception",
    bimi_preview_light: "Clair",
    bimi_publish: "Publier le logo",
    bimi_publishing: "Publication en cours",
    bimi_record_conflict:
      "Un autre enregistrement BIMI existe pour ce domaine. Supprimez-le pour ne conserver que celui-ci.",
    bimi_record_external:
      "L'enregistrement BIMI existant pointe vers un autre hôte. Remplacez-le par cet enregistrement pour utiliser l'hébergement Aster.",
    bimi_record_host: "Hôte",
    bimi_record_missing:
      "L'enregistrement n'est pas encore visible. La propagation des modifications DNS peut prendre jusqu'à 48 heures.",
    bimi_record_removed:
      "Aster ne trouve plus cet enregistrement. Ajoutez-le à nouveau chez votre fournisseur DNS.",
    bimi_record_published: "L'enregistrement est publié.",
    bimi_record_title: "Ajoutez cet enregistrement chez votre fournisseur DNS",
    bimi_record_type: "Type",
    bimi_copy_field: "Copier {field}",
    bimi_record_value: "Valeur",
    bimi_replace_logo: "Remplacer le logo",
    bimi_req_auth_fail:
      "Vérifiez d'abord les enregistrements SPF et DKIM de ce domaine.",
    bimi_req_auth_ok: "SPF et DKIM sont vérifiés.",
    bimi_req_auth_title: "Authentification des e-mails",
    bimi_req_dmarc_title: "Application de DMARC",
    bimi_req_not_checked: "Pas encore vérifié.",
    bimi_requirements_title: "Conditions requises",
    bimi_row_attention:
      "Votre logo est publié, mais une condition requise n'est plus remplie.",
    bimi_row_draft:
      "Votre logo est prêt. Publiez-le pour commencer à l'utiliser.",
    bimi_row_external:
      "Ce domaine possède un enregistrement BIMI qui pointe vers un autre hôte.",
    bimi_row_inactive:
      "Terminez la configuration de ce domaine pour ajouter un logo de marque.",
    bimi_row_live: "Votre logo est publié.",
    bimi_row_off:
      "Affichez votre logo à côté de vos e-mails dans les boîtes de réception compatibles avec les logos de marque.",
    bimi_row_pending: "Ajoutez l'enregistrement DNS, puis vérifiez à nouveau.",
    bimi_row_pending_managed:
      "Votre enregistrement DNS est en cours de publication. Cela peut prendre quelques minutes.",
    bimi_rule_safe: "Aucun script ni lien externe",
    bimi_rule_size: "32 Ko maximum après l'optimisation par Aster",
    bimi_rule_square: "Carré, avec une largeur et une hauteur égales",
    bimi_rule_svg: "Fichier SVG",
    bimi_rule_vector: "Formes vectorielles uniquement, avec le texte vectorisé",
    bimi_rules_title: "Exigences du fichier",
    bimi_set_up: "Configurer",
    bimi_state_attention: "Action requise",
    bimi_state_draft: "Non publié",
    bimi_state_external: "Géré ailleurs",
    bimi_state_live: "Actif",
    bimi_state_pending: "En attente du DNS",
    bimi_step_logo: "Logo",
    bimi_step_of: "Étape {current} sur {total}",
    bimi_step_publish: "Publication",
    bimi_title: "Logo de marque",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Configurer",
    mta_sts_state_locked: "Forfaits payants",
    mta_sts_state_retiring: "Désactivation",
    mta_sts_state_pending_dns: "En attente du DNS",
    mta_sts_state_pending_certificate: "Émission du certificat",
    mta_sts_state_live: "Actif",
    mta_sts_state_attention: "Action requise",
    mta_sts_row_off:
      "Exigez des connexions chiffrées pour les e-mails envoyés à ce domaine.",
    mta_sts_row_locked:
      "MTA-STS hébergé est disponible avec Nova, Supernova, Duo et Family.",
    mta_sts_row_retiring:
      "Votre politique est en cours de désactivation. Les expéditeurs cessent d'exiger le chiffrement quand leur copie en cache expire.",
    mta_sts_row_pending_dns:
      "Ajoutez les enregistrements DNS indiqués dans les réglages MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "Aster ajoute les enregistrements DNS pour vous. Cela peut prendre quelques minutes.",
    mta_sts_row_pending_certificate:
      "Vos enregistrements DNS sont en place. Aster émet un certificat.",
    mta_sts_row_live:
      "Les expéditeurs peuvent trouver votre politique et l'utiliser.",
    mta_sts_row_attention:
      "Quelque chose a changé. Ouvrez les réglages MTA-STS pour vérifier.",
    mta_sts_row_inactive:
      "Pour configurer MTA-STS, vérifiez d'abord ce domaine.",
    mta_sts_attention_plan:
      "Votre forfait n'inclut pas MTA-STS hébergé. Pour conserver votre politique, passez à un forfait supérieur.",
    mta_sts_attention_domain:
      "Ce domaine n'est pas vérifié, Aster ne diffuse donc pas votre politique. Pour la diffuser à nouveau, vérifiez le domaine.",
    mta_sts_attention_certificate:
      "Aster n'a pas pu émettre de certificat pour l'hôte de votre politique. Vérifiez que l'enregistrement CNAME correspond à la valeur indiquée, puis vérifiez à nouveau.",
    mta_sts_attention_records:
      "Un ou plusieurs enregistrements DNS sont absents ou ne correspondent pas. Mettez-les à jour avec les valeurs indiquées.",
    mta_sts_record_policy_host: "Hôte de la politique",
    mta_sts_record_policy_id: "ID de la politique",
    mta_sts_record_tls_reporting: "Rapports TLS",
    mta_sts_record_optional: "Facultatif",
    mta_sts_status_ok: "Trouvé",
    mta_sts_status_missing: "Pas encore trouvé",
    mta_sts_status_wrong: "Ne correspond pas",
    mta_sts_status_stale: "Ancien ID",
    mta_sts_status_multiple: "Plusieurs enregistrements",
    mta_sts_error_throttled:
      "Vous effectuez des modifications trop rapidement. Patientez quelques minutes, puis réessayez.",
    mta_sts_error_registrar:
      "Aster n'a pas pu mettre à jour les enregistrements DNS chez votre registraire. Réessayez plus tard.",
    mta_sts_error_record_conflict:
      "Ce domaine possède déjà un autre enregistrement MTA-STS. Supprimez-le, puis réessayez.",
    mta_sts_error_domain_in_use:
      "MTA-STS est déjà configuré pour ce domaine dans un autre compte.",
    mta_sts_error_capacity:
      "Aster ne peut pas configurer de nouvelles politiques MTA-STS pour le moment. Réessayez plus tard.",
    mta_sts_error_not_verified: "Vérifiez ce domaine avant d'activer MTA-STS.",
    mta_sts_error_unsupported:
      "Ce domaine ne peut pas utiliser MTA-STS hébergé.",
    mta_sts_error_not_enabled: "MTA-STS n'est pas activé pour ce domaine.",
    mta_sts_locked_description:
      "MTA-STS hébergé indique aux autres serveurs de messagerie de ne livrer les e-mails à votre domaine que par des connexions chiffrées. Il est disponible avec Nova, Supernova, Duo et Family.",
    mta_sts_intro:
      "MTA-STS indique aux autres serveurs de messagerie de ne livrer les e-mails à votre domaine que par des connexions chiffrées et vérifiées. Aster héberge pour vous le fichier de politique et son certificat.",
    mta_sts_mode_label: "Mode",
    mta_sts_mode_testing: "Test",
    mta_sts_mode_testing_description:
      "Les expéditeurs signalent les problèmes de connexion, mais livrent quand même les e-mails si une connexion sécurisée échoue. Commencez par ce mode.",
    mta_sts_mode_enforce: "Application",
    mta_sts_mode_enforce_description:
      "Les expéditeurs ne livrent pas les e-mails s'ils ne peuvent pas se connecter de manière sécurisée.",
    mta_sts_turn_on: "Activer",
    mta_sts_turning_on: "Activation",
    mta_sts_save_mode: "Enregistrer le mode",
    mta_sts_records_title: "Enregistrements DNS",
    mta_sts_records_description:
      "Ajoutez ces enregistrements chez votre fournisseur DNS. Aster les vérifie automatiquement.",
    mta_sts_records_managed:
      "Aster gère le DNS de ce domaine et ajoute ces enregistrements pour vous.",
    mta_sts_tls_reporting_description:
      "L'enregistrement des rapports TLS est facultatif. Il demande aux expéditeurs de signaler les problèmes de connexion à Aster.",
    mta_sts_certificate_pending:
      "Aster émet un certificat pour l'hôte de votre politique. Cela prend généralement quelques minutes.",
    mta_sts_live_message: "Votre politique est active à l'adresse {url}.",
    mta_sts_policy_preview: "Fichier de politique",
    mta_sts_retiring_message:
      "MTA-STS est en cours de désactivation. Les expéditeurs reçoivent une politique en mode none jusqu'au {date}, puis Aster cesse de la diffuser. Pour conserver MTA-STS, réactivez-le.",
    mta_sts_turn_off: "Désactiver MTA-STS",
    mta_sts_turn_off_description:
      "Les expéditeurs cessent d'exiger des connexions chiffrées quand leur politique en cache expire.",
    mta_sts_turn_off_title: "Désactiver MTA-STS ?",
    mta_sts_turn_off_body:
      "Aster diffuse une politique en mode none pendant 8 jours pour que les expéditeurs mettent à jour leur copie en cache, puis cesse de la diffuser. Vous pouvez ensuite supprimer les enregistrements DNS.",
    mta_sts_turn_off_confirm: "Désactiver",
    mta_sts_check_again: "Vérifier à nouveau",
    mta_sts_checking: "Vérification",
    mta_sts_last_checked: "Dernière vérification : {date}",
    mta_sts_plan_feature: "MTA-STS hébergé",
    mta_sts_plan_feature_description:
      "Aster héberge une politique MTA-STS pour vos domaines personnalisés, afin que les expéditeurs ne vous livrent les e-mails que par des connexions chiffrées.",
    bimi_turn_off: "Désactiver",
    bimi_turn_off_body:
      "Votre logo cesse immédiatement d'être hébergé et les boîtes de réception affichent une icône par défaut à la place.",
    bimi_turn_off_confirm: "Désactiver",
    bimi_turn_off_description:
      "Votre logo n'est plus affiché dans les boîtes de réception.",
    bimi_turn_off_remove_record:
      "Supprimez l'enregistrement TXT default._bimi chez votre fournisseur DNS.",
    bimi_turn_off_title: "Désactiver le logo de marque ?",
    bimi_uploading: "Importation",
    bimi_verified_mark_note:
      "Certaines boîtes de réception n'affichent les logos de marque que pour les domaines disposant d'un certificat de marque vérifié.",
    catch_all_description:
      "Recevoir les e-mails envoyés à n'importe quelle adresse de ce domaine",
    set_host_root:
      "Définissez l'hôte sur @. N'entrez pas votre nom de domaine, car votre fournisseur l'ajoute automatiquement.",
    use_exact_host:
      "Utilisez l'hôte/nom exact indiqué ci-dessous (inclut le préfixe du sélecteur)",
    verification_description:
      "Prouvez que vous possédez ce domaine en ajoutant un enregistrement TXT. Ceci est requis avant que tout autre enregistrement ne soit vérifié.",
    mx_description:
      "Acheminer les e-mails entrants vers les serveurs de messagerie d'Aster. Sans cet enregistrement, vous ne pouvez pas recevoir d'e-mails sur votre domaine personnalisé.",
    spf_description:
      "Autoriser Aster à envoyer des e-mails au nom de votre domaine. Cela empêche vos e-mails d'être marqués comme spam.",
    dkim_description:
      "Ajouter une signature cryptographique pour vérifier que les e-mails envoyés depuis votre domaine sont authentiques et n'ont pas été falsifiés.",
    dmarc_description:
      "Définir comment les serveurs de réception doivent traiter les e-mails qui échouent aux vérifications SPF ou DKIM. Cela protège votre domaine contre l'usurpation d'identité.",
    verification_help:
      'La plupart des registraires ont une section DNS ou Éditeur de zone. Cherchez des options comme "Ajouter un enregistrement" ou "Gérer le DNS". Sélectionnez TXT comme type d\'enregistrement.',
    mx_help:
      "Les enregistrements MX indiquent aux autres serveurs de messagerie où livrer les e-mails pour votre domaine. Le numéro de priorité définit l'ordre dans lequel les serveurs sont essayés, les numéros les plus bas en premier.",
    spf_help:
      "Les enregistrements SPF sont des enregistrements TXT qui spécifient quels serveurs de messagerie sont autorisés à envoyer des e-mails pour votre domaine. Un seul enregistrement SPF doit exister par domaine.",
    dkim_help:
      "DKIM utilise des signatures cryptographiques Ed25519. Chaque e-mail envoyé via Aster sera signé avec une clé privée, et les serveurs de réception vérifient la signature en utilisant cette clé publique dans votre DNS.",
    dmarc_help:
      'DMARC s\'appuie sur SPF et DKIM pour vous donner le contrôle sur la façon dont les e-mails non authentifiés sont traités. La politique "quarantine" indique aux destinataires de signaler les e-mails suspects comme spam.',
    host_required: "Saisissez l'hôte {{label}}.",
    host_invalid_characters:
      "Le nom du serveur {{label}} contient des caractères non valides. Saisissez le nom d'hôte seul, comme mail.example.com.",
    host_private_address:
      "Saisissez un serveur de courrier public, et non une adresse locale ou privée. Utilisez le nom d'hôte public que vous a communiqué votre fournisseur.",
    incoming_server_invalid:
      "Ce n'est pas une adresse de serveur valide. Saisissez le nom d'hôte seul, comme imap.example.com.",
    incoming_port_error: "Saisissez un numéro de port entre 1 et 65535.",
    incoming_mail_server: "Serveur de courrier entrant",
    smtp_server: "Serveur SMTP",
    smtp_server_required: "Saisissez l'hôte du serveur SMTP.",
    smtp_server_invalid:
      "Ce n'est pas un serveur sortant valide. Saisissez le nom d'hôte seul, comme smtp.example.com.",
    smtp_private_address_error:
      "Saisissez un serveur de courrier public, et non une adresse locale ou privée. Utilisez le nom d'hôte public que vous a communiqué votre fournisseur.",
    smtp_port_error: "Saisissez un numéro de port entre 1 et 65535.",
    smtp_username_required: "Saisissez le nom d'utilisateur SMTP.",
    smtp_password_required: "Saisissez le mot de passe SMTP.",
    label_color_invalid:
      "Cette couleur n'est pas disponible. Choisissez-en une dans la palette.",
    smtp_test_failed:
      "Le test du serveur sortant a échoué. Vérifiez le serveur, le port et le mot de passe ci-dessous.",
    deleted_emails_count: "{{count}} e-mail(s) supprimé(s)",
    edit_external_account_description:
      "Mettez à jour les paramètres de votre compte externe. Pour modifier vos identifiants, saisissez-les à nouveau.",
    add_external_account_description:
      "Connectez un compte externe POP3 ou IMAP pour importer des e-mails.",
    account_info: "Informations du compte",
    incoming_mail: "Courrier entrant",
    protocol: "Protocole",
    server_host: "Hôte du serveur",
    port: "Port",
    username: "Nom d'utilisateur",
    use_tls: "Utiliser TLS",
    outgoing_mail_smtp: "Courrier sortant (SMTP)",
    same_as_incoming: "Identique au courrier entrant",
    smtp_server_host: "Hôte du serveur SMTP",
    smtp_username: "Nom d'utilisateur SMTP",
    smtp_password: "Mot de passe SMTP",
    label: "Libellé",
    label_name: "Nom du libellé",
    label_color: "Couleur du libellé",
    label_name_placeholder: "ex. Mail Travail",
    sync_settings: "Paramètres de synchronisation",
    sync_frequency: "Fréquence de synchronisation",
    imap_folders: "Dossiers IMAP",
    fetch_folders: "Récupérer les dossiers",
    msgs: "msg",
    new: "nouveau",
    showing_folders: "Affichage de {{shown}} sur {{total}} dossiers",
    no_folders_found: "Aucun dossier trouvé.",
    advanced_settings: "Paramètres avancés",
    tls_method: "Méthode TLS",
    connection_timeout: "Délai de connexion (secondes)",
    import_existing_mail: "Importer les e-mails existants",
    import_existing_mail_off:
      "Seuls les e-mails reçus après l’ajout du compte sont récupérés.",
    import_existing_mail_on:
      "Les e-mails déjà présents dans le compte sont aussi importés.",
    test_connection: "Tester la connexion",
    test_smtp: "Tester SMTP",
    syncing: "Synchronisation...",
    syncing_progress: "Synchronisation ({{processed}}/{{total}})",
    fetching_emails: "Récupération des e-mails...",
    sync_failed:
      "La synchronisation ne s'est pas terminée. Aster Mail réessaie automatiquement, et votre courrier de chaque côté est en sécurité.",
    not_synced: "Non synchronisé",
    sync_failed_detail:
      "La dernière synchronisation à {{time}} ne s'est pas terminée. Réessayez ou vérifiez le mot de passe de votre compte.",
    external_accounts: "Comptes externes",
    external_accounts_description:
      "Connectez des comptes e-mail externes pour importer et envoyer des e-mails depuis d'autres fournisseurs.",
    add_account: "Ajouter un compte",
    remove_account: "Supprimer le compte",
    no_external_accounts: "Aucun compte externe",
    no_external_accounts_description:
      "Connectez un compte e-mail externe pour importer et envoyer des e-mails depuis d'autres fournisseurs",
    external_account_count: "{{count}} compte(s) externe(s)",
    external_account_health_summary: "État de la synchronisation",
    external_account_health_ok: "Opérationnels",
    external_account_health_failing: "En échec",
    external_account_health_reauth: "Connexion requise",
    email_count: "{{count}} e-mail(s)",
    purge_confirm_message:
      "Cela supprimera définitivement tous les {{count}} e-mail(s) importés depuis {{email}}. Cette action est irréversible.",
    this_account: "ce compte",
    storage_limit_reached: "Limite de stockage atteinte",
    auto_forward_title: "Transfert automatique",
    forwarding_conditions_newer:
      "Cette règle utilise des filtres que cette version de l'application ne prend pas en charge. Pour modifier les filtres, rechargez l'application ou mettez-la à jour.",
    forwarding_conditions_unreadable:
      "Ces conditions sont illisibles, cette règle ne transfère donc aucun e-mail. Modifiez ou retirez la règle.",
    forwarding_unreadable_badge: "Ne transfère pas",
    forwarding_addresses_changed:
      "Cette règle transfère aussi vers des adresses qui ne sont pas affichées ici. Rechargez l'application, puis modifiez à nouveau la règle.",
    forwarding_failed_badge: "Non distribué",
    forwarding_failed_encryption:
      "Exiger le chiffrement est activé, mais {{ address }} n'a pas de clé PGP. Les messages ne sont donc pas transférés. Désactivez Exiger le chiffrement dans les réglages de chiffrement, ou ajoutez la clé publique du destinataire.",
    forwarding_failed_generic:
      "Le dernier transfert vers {{ address }} a échoué : {{ error }}",
    forwarding_failed_count: "Messages non transférés : {{ count }}",
    forwarding_pending_verification: "Vérification en attente",
    resend_verification_email: "Renvoyer l'e-mail de vérification",
    forwarding_awaiting_verification:
      "Saisissez le code envoyé à {{ addresses }} pour démarrer le transfert.",
    forwarding_verification_sent:
      "E-mail de vérification envoyé à {{ address }}. Le transfert démarrera après confirmation.",
    forwarding_verification_resent:
      "E-mail de vérification renvoyé à {{ address }}",
    forwarding_confirmed_success:
      "Destination vérifiée. Le transfert est maintenant actif.",
    forwarding_confirmed_failed:
      "Ce lien de vérification est invalide ou expiré. Envoyez-en un nouveau depuis la règle.",
    forwarding_enter_code: "Code de confirmation pour {{ address }}",
    forwarding_code_placeholder: "Code à 8 chiffres",
    forwarding_confirm_code: "Confirmer",
    forwarding_resend_code: "Renvoyer le code",
    forwarding_code_confirmed:
      "{{ address }} est confirmée. Le transfert vers cette adresse est maintenant actif.",
    forwarding_code_invalid:
      "Ce code est incorrect. Vérifiez l'e-mail de confirmation et réessayez.",
    forwarding_code_expired:
      "Ce code a expiré. Renvoyez l'e-mail de confirmation pour obtenir un nouveau code.",
    forwarding_code_attempts_exhausted:
      "Trop de codes incorrects. Renvoyez l'e-mail de confirmation pour obtenir un nouveau code.",
    forwarding_send_failed:
      "L'e-mail de confirmation n'a pas pu être envoyé à {{ address }}. Renvoyez-le pour réessayer.",
    forwarding_send_rejected:
      "Le serveur de messagerie de {{ address }} a refusé l'e-mail de confirmation. Vérifiez l'adresse, puis renvoyez-le.",
    auto_forward_description:
      "Transférer automatiquement les e-mails entrants vers d'autres adresses selon des conditions. Les serveurs d'Aster vérifient les e-mails entrants à leur arrivée, et les conditions peuvent porter sur le texte du message et les détails des pièces jointes. Cette vérification n'enregistre pas le contenu de vos e-mails, n'en garde aucune trace dans les journaux et ne peut pas lire le contenu des e-mails chiffrés de bout en bout.",
    add_rule: "Ajouter une règle",
    edit_forwarding_rule: "Modifier la règle de transfert",
    create_forwarding_rule: "Créer une règle de transfert",
    no_forwarding_rules: "Aucune règle de transfert",
    create_rule_description:
      "Créez une règle pour transférer automatiquement vos e-mails vers d'autres adresses",
    try_different_search: "Essayez un terme de recherche différent",
    allowlist_title: "Liste autorisée",
    allowlist_description:
      "Les e-mails des expéditeurs autorisés ne sont jamais marqués comme indésirables.",
    add_to_allowlist: "Ajouter à la liste autorisée",
    entire_domain: "Domaine entier",
    unreadable_entry_title: "Entrée illisible",
    unreadable_entry_hint:
      "Cet appareil ne peut pas lire cette entrée. Elle reste active tant que vous ne la supprimez pas.",
    unreadable_entries_notice:
      "Certaines entrées ne peuvent pas être lues sur cet appareil et ne sont donc pas affichées ici.",
    external_accounts_limit_reached:
      "Vous pouvez connecter jusqu'à {{count}} comptes. Pour en ajouter un autre, supprimez-en un d'abord.",
    ext_v2_smtp_verify_failed:
      "Le serveur SMTP a refusé la connexion. Vérifiez le serveur, le port, le nom d'utilisateur et le mot de passe, puis réessayez.",
    ext_v2_send_only_credentials_invalid:
      "Certaines informations d'envoi ne sont pas valides. Vérifiez chaque champ, puis réessayez.",
    ext_v2_mode_invalid: "Ce type de compte n'est pas pris en charge.",
    ext_v2_mode_unavailable:
      "Ce type de compte n'est pas disponible pour votre compte.",
    ext_v2_from_not_verified:
      "Vous pouvez envoyer depuis ce compte uniquement avec son adresse vérifiée.",
    ext_v2_account_paused_send:
      "Ce compte est en pause, vous ne pouvez donc pas envoyer depuis celui-ci. Pour le réactiver, passez à une offre supérieure ou supprimez un autre compte.",
    ext_v2_account_changed:
      "Ce compte a changé pendant que vous le modifiiez. Rechargez la page, puis réessayez.",
    ext_v2_test_throttled:
      "Trop de tests de connexion. Patientez quelques minutes, puis réessayez.",
    ext_v2_send_only_limit_reached:
      "Vous avez atteint la limite de comptes d'envoi seul de votre offre.",
    ext_v2_sync_limit_reached:
      "Vous avez atteint la limite de comptes synchronisés de votre offre.",
    ext_v2_protocol_tooltip_smtp: "Envoie via le serveur SMTP du compte",
    ext_v2_send_only_badge: "Envoi seul",
    ext_v2_send_only_tooltip:
      "Aster Mail envoie depuis cette adresse, mais ne récupère pas ses e-mails.",
    ext_v2_plan_paused_badge: "En pause",
    ext_v2_plan_paused_tooltip:
      "Ce compte dépasse la limite de votre offre, il est donc en pause. Pour le réactiver, passez à une offre supérieure.",
    ext_v2_sync_limit_footer:
      "Vous avez atteint la limite de comptes synchronisés. Vous pouvez toujours ajouter des comptes d'envoi seul.",
    ext_v2_send_only_limit_footer:
      "Vous avez atteint la limite de comptes d'envoi seul. Vous pouvez toujours ajouter des comptes synchronisés.",
    ext_v2_mode_chooser_title: "Ajouter un compte",
    ext_v2_mode_chooser_description:
      "Choisissez comment Aster Mail utilise ce compte.",
    ext_v2_mode_sync_title: "Synchroniser les e-mails",
    ext_v2_mode_sync_description:
      "Aster Mail récupère les e-mails de ce compte et peut envoyer depuis celui-ci.",
    ext_v2_mode_send_only_title: "Envoi seul",
    ext_v2_mode_send_only_description:
      "Envoyez depuis l'adresse via son serveur SMTP. Aster Mail ne récupère jamais ses e-mails.",
    ext_v2_upgrade_badge: "Mettre à niveau",
    ext_v2_send_only_add_title: "Ajouter un compte d'envoi seul",
    ext_v2_send_only_edit_title: "Modifier le compte d'envoi seul",
    ext_v2_send_only_description:
      "Saisissez les informations SMTP de votre fournisseur de messagerie. Aster Mail chiffre votre mot de passe et ne récupère jamais les e-mails de ce compte.",
    ext_v2_from_address: "Adresse d'expédition",
    ext_v2_from_name: "Nom affiché",
    ext_v2_send_only_verify_note:
      "Lors de l'enregistrement, Aster Mail se connecte au serveur SMTP pour vérifier ces informations.",
    ext_v2_send_only_verifying: "Vérification...",
    ext_v2_field_host_invalid: "Saisissez un nom de serveur SMTP valide.",
    ext_v2_field_port_invalid: "Utilisez le port 465, 587 ou 2525.",
    ext_v2_field_username_invalid: "Saisissez un nom d'utilisateur valide.",
    ext_v2_field_password_invalid: "Saisissez un mot de passe valide.",
    ext_v2_field_from_address_invalid: "Saisissez une adresse e-mail valide.",
    ext_v2_field_from_name_invalid:
      "Le nom affiché doit tenir sur une seule ligne et comporter 128 caractères au maximum.",
    ext_v2_usage_send_only_accounts: "Comptes d'envoi seul",
    ext_v2_oauth_limit_reason:
      "Vous avez atteint la limite de comptes externes de votre offre.",
    ext_v2_upgrade_send_only_note:
      "Passez à une offre supérieure pour ajouter d'autres comptes d'envoi seul.",
    ext_v2_plan_free_import: "1, import seul",
    ext_v2_plan_tip_external_accounts:
      "Importez dans Aster Mail les e-mails de vos autres comptes via IMAP ou POP3. Avec l'offre Free, Aster Mail importe les e-mails d'un seul compte, dans un seul sens.",
    ext_v2_plan_f_send_only_accounts: "Comptes d'envoi seul",
    ext_v2_plan_tip_send_only_accounts:
      "Envoyez depuis une autre adresse via son serveur SMTP. Aster Mail ne récupère jamais les e-mails de ces comptes.",
    ext_v2_plan_f_two_way_sync: "Synchronisation bidirectionnelle",
    ext_v2_plan_tip_two_way_sync:
      "Lorsque vous lisez, suivez, déplacez ou supprimez un e-mail dans Aster Mail, la même modification s'applique dans l'autre compte.",
    ext_v2_plan_f_instant_sync: "Synchronisation instantanée",
    ext_v2_plan_tip_instant_sync:
      "Les nouveaux e-mails de vos autres comptes arrivent dès leur distribution, et non selon un calendrier.",
    ext_v2_plan_f_source_cleanup: "Suppression à la source",
    ext_v2_plan_tip_source_cleanup:
      "Une fois les e-mails en sécurité dans Aster Mail, les anciennes copies sont supprimées de l'autre compte.",
    ext_v2_plan_f_catch_all_send: "Envoi depuis toute adresse catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Envoyez et répondez depuis n'importe quelle adresse d'un domaine personnalisé dont le catch-all est activé.",
    ext_v2_plan_f_custom_domain_primary:
      "Domaine personnalisé comme adresse principale",
    ext_v2_plan_tip_custom_domain_primary:
      "Faites d'une adresse de votre propre domaine l'adresse principale de votre compte.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} comptes externes avec synchronisation bidirectionnelle",
    ext_v2_plan_desc_external_accounts:
      "Synchronisation bidirectionnelle, distribution instantanée et nettoyage des anciens e-mails à la source",
    ext_v2_plan_synced_accounts_suffix:
      "comptes externes avec synchronisation bidirectionnelle",
    ext_v2_rule_field_source: "Reçu via",
    ext_v2_rule_source_aster: "Adresse Aster",
    ext_v2_notify_sources_title: "Sources",
    ext_v2_notify_sources_description:
      "Choisissez les sources qui vous notifient des nouveaux e-mails.",
    ext_v2_notify_source_all: "Tous les nouveaux e-mails",
    ext_v2_notify_source_none: "Aucun",
    ext_v2_notify_source_save_failed:
      "Le réglage des notifications n'a pas été enregistré. Réessayez.",
    ext_v2_source_removed: "Source supprimée",
    ext_v2_source_device: "Importation depuis l'appareil",
    ext_v2_source_forwarding: "E-mails transférés",
    ext_v2_protocol_tooltip_oauth:
      "Connecté en vous identifiant auprès de votre fournisseur. Aster Mail ne voit jamais votre mot de passe.",
    ext_v2_all_limits_footer:
      "Vous avez atteint la limite de comptes synchronisés et d'envoi seul. Pour en ajouter un autre, supprimez-en un ou passez à une offre supérieure.",
    ext_v2_usage_synced_accounts: "Comptes synchronisés",
    ext_v2_usage_over_limit_note:
      "Les comptes au-delà de la limite de votre offre sont en pause. Pour les réactiver, passez à une offre supérieure ou supprimez un compte.",
    ext_v2_label_description:
      "Aster Mail ajoute ce libellé aux e-mails de ce compte.",
    ext_v2_folders_inbox_note:
      "La boîte de réception est toujours synchronisée. Choisissez les autres dossiers à synchroniser.",
    ext_v2_tls_description: "Chiffrez la connexion au serveur.",
    ext_v2_smtp_same_description:
      "Connectez-vous au serveur sortant avec le nom d'utilisateur et le mot de passe du courrier entrant.",
    ext_v2_folders_selected: "{{selected}} sur {{total}} sélectionnés",
    ext_v2_sync_frequency_description:
      "Fréquence à laquelle Aster Mail vérifie les nouveaux e-mails de ce compte.",
    ext_v2_advanced_description:
      "Méthode de chiffrement et délai de connexion.",
    ext_v2_tls_method_description:
      "Mode de chiffrement de la connexion au serveur.",
    ext_v2_timeout_description:
      "Nombre de secondes d'attente du serveur avant l'échec de la connexion.",
    ext_v2_two_way_needs_imap:
      "La synchronisation bidirectionnelle fonctionne uniquement avec les comptes IMAP et les comptes connectés par identification.",
    ext_v2_two_way_unverified:
      "Pour activer la synchronisation bidirectionnelle, testez d'abord la connexion à ce compte.",
    ext_v2_two_way_needs_folders:
      "Pour activer la synchronisation bidirectionnelle, choisissez d'abord les dossiers à synchroniser.",
    ext_v2_cleanup_needs_two_way:
      "Pour nettoyer les e-mails sur le serveur, activez d'abord la synchronisation bidirectionnelle.",
    ext_v2_two_way_title: "Synchronisation bidirectionnelle",
    ext_v2_two_way_label: "Renvoyer les modifications vers ce compte",
    ext_v2_two_way_description:
      "Lorsque vous lisez, marquez, déplacez ou supprimez un e-mail dans Aster, la même modification s'applique dans {{email}}.",
    ext_v2_two_way_on: "La synchronisation bidirectionnelle est activée.",
    ext_v2_two_way_off: "La synchronisation bidirectionnelle est désactivée.",
    ext_v2_two_way_confirm_title:
      "Activer la synchronisation bidirectionnelle ?",
    ext_v2_two_way_confirm_message:
      "Lorsque vous lisez, signalez, déplacez ou supprimez des e-mails dans Aster, la même modification s'applique dans {{email}}. Les messages que vous supprimez dans Aster sont aussi placés dans la corbeille de {{email}}.",
    ext_v2_two_way_confirm_action: "Activer",
    ext_v2_two_way_matching:
      "Aster associe les e-mails existants à ceux de {{email}}. {{count}} messages associés jusqu'à présent.",
    ext_v2_two_way_pending:
      "{{count}} modifications sont en attente de synchronisation.",
    ext_v2_two_way_failing:
      "{{count}} modifications n'ont pas atteint {{email}}. Aster réessaie automatiquement.",
    ext_v2_two_way_up_to_date: "Toutes les modifications sont synchronisées.",
    ext_v2_two_way_paused_no_trash:
      "La synchronisation bidirectionnelle est en pause, car Aster ne trouve pas de dossier Corbeille dans {{email}}.",
    ext_v2_cleanup_title: "Nettoyage du serveur",
    ext_v2_cleanup_description:
      "Déplace les anciens e-mails vers la Corbeille dans {{email}} une fois qu'Aster les a stockés. Les e-mails marqués restent où ils sont.",
    ext_v2_cleanup_label: "Déplacer les e-mails vers la Corbeille après",
    ext_v2_cleanup_never: "Jamais",
    ext_v2_cleanup_days: "{{count}} jours",
    ext_v2_cleanup_review_title: "Vérifier le premier nettoyage",
    ext_v2_cleanup_review_description:
      "Avant qu'Aster ne déplace quoi que ce soit, vérifiez ce que comprend le premier nettoyage.",
    ext_v2_cleanup_preview: "Vérifier",
    ext_v2_cleanup_summary_count:
      "{{count}} messages seront déplacés vers la Corbeille dans {{email}}.",
    ext_v2_cleanup_summary_none:
      "Aucun message n'est encore assez ancien pour être déplacé. Le nettoyage s'exécutera dès qu'il y en aura.",
    ext_v2_cleanup_summary_oldest: "Message le plus ancien : {{date}}",
    ext_v2_cleanup_summary_folders: "Dossiers : {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} messages marqués restent où ils sont.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} messages restent où ils sont, car Aster ne peut pas les associer de manière fiable.",
    ext_v2_cleanup_confirm: "Activer le nettoyage",
    ext_v2_cleanup_active:
      "Les e-mails de plus de {{count}} jours sont déplacés vers la Corbeille dans {{email}} une fois qu'Aster les a stockés.",
    ext_v2_cleanup_confirmed: "Le nettoyage du serveur est activé.",
    ext_v2_cleanup_saved: "Réglage du nettoyage enregistré.",
    ext_v2_cleanup_paused_plan:
      "Le nettoyage est en pause, car votre offre ne l'inclut pas.",
    ext_v2_cleanup_paused_no_trash:
      "Le nettoyage est en pause, car Aster ne trouve pas de dossier Corbeille dans {{email}}.",
    ext_v2_cleanup_history: "Historique des nettoyages",
    ext_v2_cleanup_history_empty: "Aucun nettoyage n'a encore été effectué.",
    ext_v2_cleanup_run_moved: "{{moved}} messages déplacés sur {{eligible}}",
    ext_v2_cleanup_run_skipped: "{{count}} ignorés",
    ext_v2_cleanup_run_in_progress: "En cours",
    ext_v2_forwarding_title: "Adresse de transfert",
    ext_v2_forwarding_description:
      "Recevez les e-mails de {{email}} sans partager le mot de passe du compte. Les e-mails envoyés à cette adresse reçoivent le libellé {{label}}.",
    ext_v2_forwarding_step_copy: "Copiez l'adresse ci-dessus.",
    ext_v2_forwarding_step_add:
      "Dans les paramètres de {{email}}, transférez les e-mails vers cette adresse.",
    ext_v2_forwarding_step_confirm:
      "Si {{email}} envoie un message de confirmation, il arrive dans Aster avec le libellé {{label}}.",
    ext_v2_forwarding_create: "Créer l'adresse",
    ext_v2_forwarding_created: "Adresse de transfert créée.",
    ext_v2_forwarding_last_received: "Dernier message reçu : {{date}}",
    ext_v2_forwarding_never_received: "Aucun e-mail reçu pour l'instant",
    ext_v2_forwarding_hidden:
      "Cette adresse ne peut pas être affichée sur cet appareil. Remplacez-la pour en obtenir une nouvelle.",
    ext_v2_forwarding_replace: "Remplacer",
    ext_v2_forwarding_replace_title: "Remplacer l'adresse de transfert ?",
    ext_v2_forwarding_replace_message:
      "Aster crée une nouvelle adresse et n'accepte plus les e-mails envoyés à l'ancienne. Mettez ensuite à jour le réglage de transfert dans {{email}}.",
    ext_v2_forwarding_replaced: "Adresse de transfert remplacée.",
    ext_v2_forwarding_remove: "Supprimer",
    ext_v2_forwarding_remove_title: "Supprimer l'adresse de transfert ?",
    ext_v2_forwarding_remove_message:
      "Aster n'accepte plus les e-mails envoyés à cette adresse. Les e-mails déjà reçus restent dans Aster.",
    ext_v2_forwarding_removed: "Adresse de transfert supprimée.",
    ext_v2_forwarding_limit:
      "Vous avez atteint la limite de votre offre pour les adresses de transfert.",
    no_allowed_senders: "Aucun expéditeur autorisé",
    add_senders_allowlist_hint:
      "Ajoutez des expéditeurs ou des domaines pour que leurs e-mails arrivent toujours dans votre boîte de réception",
    allowed_senders_count: "{{count}} expéditeur(s) autorisé(s)",
    added_on_date: "Ajouté le {{date}}",
    enter_domain_placeholder: "Saisir un domaine (ex. : entreprise.com)",
    enter_email_placeholder: "Saisir une adresse e-mail...",
    remove_count: "Supprimer ({{count}})",
    select_import_source: "Sélectionner la source de vos e-mails",
    back_to_providers: "← Retour aux fournisseurs",
    drop_files_here: "Déposez les fichiers ici",
    drag_drop_files: "Glissez et déposez vos fichiers ici",
    supported_import_formats:
      "Prend en charge les fichiers MBOX, EML, CSV et PST",
    import_file_attachments_note:
      "Avec les forfaits payants, les importations de fichiers ajoutent vos messages avec leurs pièces jointes. Avec le forfait gratuit, elles ajoutent vos messages sans pièces jointes.",
    browse_files: "Parcourir les fichiers",
    importing_emails_progress: "Importation des e-mails en cours...",
    emails_of_total: "{{current}} sur {{total}} e-mails",
    cancel_import: "Annuler l'importation",
    emails_imported_count: "{{count}} e-mails importés",
    emails_imported_count_one: "{{count}} e-mail importé",
    duplicates_skipped: "{{count}} doublons ignorés",
    duplicates_skipped_one: "{{count}} doublon ignoré",
    import_attachments_filled:
      "Pièces jointes ajoutées à {{count}} messages importés précédemment",
    import_attachments_filled_one:
      "Pièces jointes ajoutées à {{count}} message importé précédemment",
    import_attachment_daily_limit:
      "Vous avez atteint la limite quotidienne de pièces jointes importées, certains messages ont donc été importés sans elles. Pour les ajouter, importez à nouveau le même fichier demain.",
    import_review_attachments_free:
      "{{count}} messages contiennent des pièces jointes. Avec le forfait gratuit, ces messages sont importés sans leurs pièces jointes. Pour les conserver, passez à un forfait payant avant l'importation.",
    import_review_attachments_free_one:
      "{{count}} message contient des pièces jointes. Avec le forfait gratuit, il est importé sans ses pièces jointes. Pour les conserver, passez à un forfait payant avant l'importation.",
    import_attachments_skipped_free:
      "{{count}} messages ont été importés sans leurs pièces jointes, car les importations de fichiers du forfait gratuit ne les incluent pas. Pour les ajouter, passez à un forfait payant, puis importez à nouveau les mêmes fichiers. Vos messages ne sont pas dupliqués.",
    import_attachments_skipped_free_one:
      "{{count}} message a été importé sans ses pièces jointes, car les importations de fichiers du forfait gratuit ne les incluent pas. Pour les ajouter, passez à un forfait payant, puis importez à nouveau les mêmes fichiers. Vos messages ne sont pas dupliqués.",
    import_attachments_skipped_retry:
      "{{count}} messages ont été importés sans leurs pièces jointes. Pour les ajouter, importez à nouveau les mêmes fichiers plus tard. Vos messages ne sont pas dupliqués.",
    import_attachments_skipped_retry_one:
      "{{count}} message a été importé sans ses pièces jointes. Pour les ajouter, importez à nouveau les mêmes fichiers plus tard. Vos messages ne sont pas dupliqués.",
    import_review_ready: "{{count}} e-mails sont prêts à être importés.",
    import_review_ready_one: "{{count}} e-mail est prêt à être importé.",
    import_review_trash_found:
      "{{count}} d'entre eux se trouvaient dans la corbeille de votre ancien compte. Choisissez où les placer.",
    import_review_trash_found_one:
      "{{count}} d'entre eux se trouvait dans la corbeille de votre ancien compte. Choisissez où le placer.",
    import_review_trash_label: "Messages de la corbeille",
    import_trash_mode_archive: "Déplacer vers les archives",
    import_trash_mode_archive_hint:
      "Les garde hors de votre boîte de réception sans les supprimer.",
    import_trash_mode_trash: "Laisser dans la corbeille",
    import_trash_mode_trash_hint:
      "Aster supprime définitivement les messages de la corbeille après 30 jours.",
    import_trash_mode_skip: "Ne pas les importer",
    import_trash_mode_skip_hint: "Les exclut de cette importation.",
    import_review_spam_note:
      "{{count}} e-mails du dossier spam vont dans votre dossier spam.",
    import_review_spam_note_one:
      "{{count}} e-mail du dossier spam va dans votre dossier spam.",
    import_review_start: "Lancer l'importation",
    import_trash_archived:
      "{{count}} e-mails de votre ancienne corbeille sont dans les archives",
    import_trash_archived_one:
      "{{count}} e-mail de votre ancienne corbeille est dans les archives",
    import_trash_kept:
      "{{count}} e-mails sont dans la corbeille et seront définitivement supprimés après 30 jours",
    import_trash_kept_one:
      "{{count}} e-mail est dans la corbeille et sera définitivement supprimé après 30 jours",
    import_trash_skipped:
      "{{count}} e-mails de votre ancienne corbeille ignorés",
    import_trash_skipped_one:
      "{{count}} e-mail de votre ancienne corbeille ignoré",
    import_drafts_chats_skipped: "{{count}} brouillons et chats ignorés",
    import_drafts_chats_skipped_one: "{{count}} brouillon ou chat ignoré",
    import_invalid_skipped:
      "{{count}} messages sans expéditeur ni contenu ignorés",
    import_invalid_skipped_one:
      "{{count}} message sans expéditeur ni contenu ignoré",
    import_too_large_skipped:
      "{{count}} e-mails dépassent la limite de {{limit}} Mo et n'ont pas été importés",
    import_too_large_skipped_one:
      "{{count}} e-mail dépasse la limite de {{limit}} Mo et n'a pas été importé",
    import_folder_hint:
      "Vous ne trouvez pas certains e-mails ? Vérifiez vos dossiers Spam et Envoyés - les e-mails importés peuvent y être classés.",
    n_failed_count: "{{count}} échec",
    import_failure_read_failed:
      "{{count}} n'ont pas pu être lus dans le fichier",
    import_failure_prepare_failed:
      "{{count}} n'ont pas pu être préparés pour l'importation",
    import_failure_server_rejected:
      "{{count}} n'ont pas été acceptés par le serveur",
    import_failure_upload_failed:
      "{{count}} n'ont pas pu être envoyés. Vérifiez votre connexion.",
    import_reason_too_large: "Trop volumineux pour être importé",
    import_reason_unreadable_encoding: "L'encodage du texte est illisible",
    import_reason_missing_sender: "Aucune adresse d'expéditeur",
    import_reason_empty_message: "Aucun objet, corps ni pièce jointe",
    import_reason_unsupported_file: "Ce n'est pas un fichier d'e-mail",
    import_reason_unrecognized_format: "Format de fichier non reconnu",
    import_reason_no_messages: "Aucun message trouvé dans le fichier",
    import_reason_parse_failed: "Impossible de le lire comme un e-mail",
    import_reason_read_failed: "Impossible d'ouvrir le fichier",
    import_reason_duplicate: "Déjà dans ta boîte de réception",
    import_reason_draft_skipped: "Brouillon ou chat, non importé",
    import_reason_trash_skipped: "Dans la corbeille, non importé",
    import_reason_encryption_failed: "Impossible de le chiffrer",
    import_reason_upload_failed: "Échec de l'envoi",
    import_reason_server_rejected: "Refusé par le serveur",
    import_reason_unconfirmed:
      "Envoi non confirmé. Importe de nouveau le fichier.",
    import_reason_storage_full: "Ton stockage est plein",
    import_reason_cancelled: "Importation annulée",
    import_skipped_list_title: "Non importés ({{count}})",
    import_download_report: "Télécharger la liste",
    import_report_file: "Fichier",
    import_report_message: "Message",
    import_report_reason: "Raison",
    import_report_message_number: "Message {{number}}",
    import_retry_failed: "Réessayer les échecs",
    import_folders_skipped:
      "{{count}} dossier n'a pas pu être créé, donc ses messages sont dans votre boîte de réception.",
    import_folders_skipped_one:
      "{{count}} dossier n'a pas pu être créé, donc ses messages sont dans votre boîte de réception.",
    import_folders_skipped_other:
      "{{count}} dossiers n'ont pas pu être créés, donc leurs messages sont dans votre boîte de réception.",
    import_folders_skipped_plural:
      "{{count}} dossiers n'ont pas pu être créés, donc leurs messages sont dans votre boîte de réception.",
    import_labels_created: "{{count}} libellés créés",
    import_labels_created_one: "{{count}} libellé créé",
    import_labels_skipped:
      "{{count}} libellés n'ont pas pu être créés, donc leurs messages sont importés sans eux.",
    import_labels_skipped_one:
      "{{count}} libellé n'a pas pu être créé, donc ses messages sont importés sans lui.",
    storage_quota_reached:
      "Votre stockage est plein. Pour faire de la place pour d'autres importations, mettez à niveau votre forfait ou supprimez des e-mails.",
    no_emails_in_file:
      "Aucun e-mail trouvé dans les fichiers sélectionnés. Vérifiez que chaque fichier est dans un format pris en charge (MBOX, EML, CSV ou PST).",
    import_failed:
      "L'importation n'a pas abouti. Réessayez. Vos données existantes sont inchangées.",
    failed_to_parse_file:
      "Impossible de lire ce fichier. Essayez un autre fichier.",
    plan_storage_value: "{{value}} de stockage",
    plan_aliases_count: "{{count}} alias",
    plan_domains_count: "{{count}} domaine(s)",
    forwarding_rules_count: "{{count}} règle(s) de transfert",
    keeps_copy: "Conserve une copie",
    vacation_reply_title: "Réponse automatique",
    vacation_reply_description:
      "Configurez une réponse automatique pour les e-mails entrants lorsque vous êtes absent. Elle utilise uniquement les métadonnées de l'expéditeur et du destinataire, et n'accède pas au contenu des e-mails.",
    vacation_reply_subject: "Objet",
    vacation_reply_body: "Message",
    vacation_reply_start_date: "Date de début",
    vacation_reply_end_date: "Date de fin",
    vacation_reply_external_only:
      "Répondre uniquement aux expéditeurs externes",
    vacation_reply_enabled: "Réponse automatique active",
    vacation_reply_starts_on: "La réponse automatique commence le {{date}}",
    vacation_reply_ended_on: "La réponse automatique a pris fin le {{date}}",
    vacation_reply_disabled: "Réponse automatique en pause",
    vacation_reply_save: "Enregistrer",
    vacation_reply_delete: "Supprimer",
    vacation_reply_delete_title: "Supprimer la réponse d’absence ?",
    vacation_reply_delete_message:
      "Votre réponse d’absence et sa planification sont supprimées.",
    delete_forwarding_rule_title: "Retirer la règle de transfert ?",
    delete_forwarding_rule_message:
      "Les messages correspondant à cette règle ne sont plus transférés.",
    vacation_reply_empty: "Aucune réponse automatique configurée",
    vacation_reply_saved: "Réponse automatique enregistrée",
    vacation_reply_deleted: "Réponse automatique supprimée",
    vacation_reply_toggled_on: "Réponse automatique activée",
    vacation_reply_toggled_off: "Réponse automatique désactivée",
    blocked_senders_title: "Expéditeurs bloqués",
    blocked_senders_description:
      "Les e-mails des expéditeurs bloqués sont automatiquement filtrés de votre boîte de réception.",
    no_blocked_senders: "Aucun expéditeur bloqué",
    block_senders_hint:
      "Bloquez des expéditeurs depuis le menu de profil pour filtrer leurs e-mails de votre boîte de réception",
    blocked_senders_count: "{{count}} expéditeur(s) bloqué(s)",
    blocked_date: "Bloqué le {{date}}",
    block_dialog_title_sender: "Bloquer {{sender}} ?",
    block_dialog_title_domain: "Bloquer {{domain}} ?",
    block_mode_block: "Bloquer complètement",
    block_mode_block_description:
      "Les messages de cet expéditeur ne sont pas distribués. Ils n'apparaissent dans aucun dossier, pas même dans Spam.",
    block_mode_spam: "Envoyer dans Spam",
    block_mode_spam_description:
      "Les messages de cet expéditeur vont dans votre dossier Spam.",
    block_move_existing:
      "Déplacer aussi les messages existants de cet expéditeur dans la Corbeille",
    block_move_existing_count:
      "Déplacer aussi les {{count}} messages existants de cet expéditeur dans la Corbeille",
    block_move_existing_count_one:
      "Déplacer aussi le {{count}} message existant de cet expéditeur dans la Corbeille",
    block_restore_hint_days:
      "Vous pouvez les restaurer depuis la Corbeille pendant {{count}} jours.",
    block_restore_hint_days_one:
      "Vous pouvez les restaurer depuis la Corbeille pendant {{count}} jour.",
    block_restore_hint: "Vous pouvez les restaurer depuis la Corbeille.",
    block_also_report: "Signaler aussi comme spam",
    blocked_senders_mode_description:
      "Le courrier des expéditeurs et domaines bloqués ne vous est pas distribué, ou va dans Spam, selon l'option choisie pour chacun. Bloquer un domaine bloque aussi ses sous-domaines.",
    block_default_mode: "Option par défaut pour les nouveaux blocages",
    blocked_mode_block_label: "Bloqué complètement",
    blocked_mode_spam_label: "Envoyé dans Spam",
    block_mode_label: "Option de blocage",
    unblock_new_mail_only:
      "Le déblocage ne concerne que les nouveaux messages.",
    block_moved_to_trash: "{{count}} messages déplacés dans la Corbeille",
    block_moved_to_trash_one: "{{count}} message déplacé dans la Corbeille",
    block_move_partial:
      "Certains messages existants n'ont pas pu être déplacés dans la Corbeille. Réessayez plus tard.",
    block_system_sender_refused:
      "Vous ne pouvez pas bloquer les messages système d'Aster.",
    block_mode_updated: "Option de blocage mise à jour",
    snooze_description:
      "Mettez en veille les abonnements indésirables. Aster filtre automatiquement les expéditeurs mis en veille de votre boîte de réception.",
    active_count: "Actifs ({{count}})",
    snoozed_count: "En veille ({{count}})",
    snooze_count: "Mise en veille ({{count}})",
    scan_inbox: "Analyser la boîte de réception",
    scanning_progress: "Analyse ({{processed}}/{{total}})",
    no_snoozed_senders: "Aucun expéditeur en veille",
    no_subscriptions_detected: "Aucun abonnement détecté",
    delete_selected_subscriptions: "Supprimer ({{count}})",
    delete_subscriptions_title: "Supprimer {{count}} abonnements ?",
    delete_subscriptions_title_one: "Supprimer {{count}} abonnement ?",
    delete_subscriptions_body:
      "Vous ne pouvez pas restaurer les entrées supprimées. Si un expéditeur vous écrit à nouveau, il réapparaît dans cette liste.",
    bulk_unsubscribe_pages_note:
      "Les expéditeurs qui utilisent un site web sont listés ensuite, pour que vous puissiez les traiter un par un.",
    bulk_unsubscribe_position: "{{current}} sur {{total}}",
    bulk_unsubscribe_pages_title: "Terminer sur chaque site web",
    bulk_unsubscribe_pages_body:
      "Ces expéditeurs n'acceptent pas les demandes automatiques. Ouvrez la page, désabonnez-vous, puis marquez-le comme terminé.",
    bulk_unsubscribe_mark_done: "Marquer comme terminé",
    bulk_unsubscribe_summary_title: "Résultats du désabonnement",
    bulk_unsubscribe_summary_automatic: "Désabonnés automatiquement",
    bulk_unsubscribe_summary_website: "Désabonnés sur le site web",
    bulk_unsubscribe_summary_skipped: "Ignorés",
    bulk_unsubscribe_summary_failed: "Désabonnement impossible",
    bulk_unsubscribe_summary_note:
      "Les expéditeurs ignorés ou impossibles à désabonner restent dans votre liste Actifs.",
    subscriptions_deleted: "{{count}} abonnements supprimés",
    subscriptions_deleted_one: "{{count}} abonnement supprimé",
    delete_subscriptions_failed:
      "Impossible de supprimer les abonnements sélectionnés. Réessayez.",
    snoozed_appear_here:
      "Les expéditeurs que vous mettez en veille apparaissent ici",
    scan_inbox_description:
      "Pour détecter les newsletters et les e-mails marketing, cliquez sur Analyser la boîte de réception",
    emails_count: "{{count}} e-mails",
    newsletter: "Infolettre",
    social: "Réseaux sociaux",
    transactional: "Transactionnel",
    other: "Autre",
    email_signature_title: "Signature d'e-mail",
    email_signature_description:
      "Créez et gérez vos signatures d'e-mail. Toutes les signatures sont chiffrées de bout en bout.",
    signature_mode: "Mode de signature",
    signature_off: "Désactivé",
    signature_auto: "Automatique",
    signature_manual: "Manuel",
    signature_off_description:
      "Les signatures ne sont pas ajoutées à vos e-mails.",
    signature_auto_description:
      "Votre signature par défaut est ajoutée automatiquement aux nouveaux e-mails.",
    signature_manual_description:
      "Vous pouvez insérer une signature manuellement lorsque vous rédigez un e-mail.",
    your_signatures: "Vos signatures ({{count}})",
    add_signature: "Ajouter une signature",
    signature_name: "Nom de la signature",
    signature_name_placeholder: "ex. Travail, Personnel, Formel",
    signature_content: "Contenu de la signature",
    signature_content_placeholder: "Cordialement,\nVotre Nom\nvotre@email.com",
    signature_name_required: "Saisissez un nom pour cette signature.",
    signature_content_required: "Ajoutez du contenu à cette signature.",
    signature_image_too_large:
      "Cette image est trop volumineuse pour votre signature. Choisissez une image plus petite.",
    signature_too_large:
      "Votre signature est trop volumineuse pour être enregistrée. Supprimez une image ou raccourcissez le texte.",
    signature_image_invalid:
      "Seules les images PNG, JPEG, GIF et WebP peuvent être ajoutées.",
    signature_image_failed:
      "Impossible d'ajouter cette image. Essayez un autre fichier.",
    signature_divider_limit:
      "Une signature peut contenir jusqu'à {{count}} séparateurs.",
    plain_text_hint:
      "Texte brut uniquement. Utilisez des retours à la ligne pour la mise en forme.",
    update_signature: "Mettre à jour la signature",
    create_signature: "Créer une signature",
    no_signatures_yet: "Aucune signature pour le moment",
    no_signatures_description:
      "Créez votre première signature pour personnaliser vos e-mails.",
    default_badge: "Par défaut",
    signature_placement: "Emplacement de la signature",
    signature_placement_description:
      "Choisir où votre signature apparaît dans les réponses",
    below_quoted_text: "Sous le texte cité",
    below_quoted_description: "La signature apparaît après le message cité",
    above_quoted_text: "Au-dessus du texte cité",
    above_quoted_description: "La signature apparaît avant le message cité",
    email_templates_title: "Modèles d'e-mail",
    email_templates_description:
      "Créez et gérez des modèles d'e-mail réutilisables. Tous les modèles sont chiffrés de bout en bout.",
    your_templates: "Vos modèles ({{count}})",
    add_template: "Ajouter un modèle",
    template_name: "Nom du modèle",
    template_name_placeholder: "ex. Demande de réunion",
    category: "Catégorie",
    category_placeholder: "ex. Travail, Personnel",
    template_content: "Contenu du modèle",
    template_content_placeholder:
      "Bonjour [Nom],\n\nJe souhaiterais planifier une réunion...\n\nCordialement",
    placeholders_hint:
      "Utilisez des espaces réservés comme [Nom] et [Date] pour personnaliser chaque e-mail.",
    update_template: "Mettre à jour le modèle",
    create_template: "Créer un modèle",
    no_templates_yet: "Aucun modèle pour le moment",
    no_templates_description:
      "Créez votre premier modèle pour accélérer la rédaction d'e-mails.",
    spam_filtering_title: "Filtrage anti-spam",
    spam_filtering_description:
      "Configurer la détection et la gestion du spam.",
    spam_sensitivity: "Sensibilité anti-spam",
    auto_delete_spam_after: "Supprimer automatiquement le spam après",
    auto_delete_trash_after: "Supprimer automatiquement la corbeille après",
    auto_delete_trash_description:
      "Les messages sont définitivement supprimés une fois cette durée écoulée après leur placement dans la Corbeille.",
    spam_delete_hint:
      "Les e-mails indésirables plus anciens que cette période seront définitivement supprimés",
    save_changes: "Enregistrer les modifications",
    spam_low: "Faible",
    spam_low_description: "Seul le spam évident est filtré",
    spam_medium: "Moyen",
    spam_medium_description: "Filtrage équilibré",
    spam_high: "Élevé",
    spam_high_description:
      "Filtrage agressif, peut intercepter certains e-mails légitimes",
    retention_7_days: "7 jours",
    retention_14_days: "14 jours",
    retention_30_days: "30 jours",
    retention_60_days: "60 jours",
    retention_90_days: "90 jours",
    retention_days_count: "{{ days }} jours",
    retention_180_days: "180 jours",
    retention_365_days: "365 jours",
    retention_never: "Jamais (conserver indéfiniment)",
    import_emails_title: "Importer des e-mails",
    import_add_another: "Ajouter un autre compte",
    import_choose_source: "Choisissez une source",
    import_emails_description:
      "Importez vos e-mails depuis Gmail, Outlook ou d'autres services de messagerie. Les fichiers que vous envoyez sont chiffrés sur votre appareil, et les e-mails d'un compte connecté sont chiffrés par les serveurs d'Aster avant d'être enregistrés.",
    import_emails_button: "Importer des e-mails",
    recent_imports: "Importations récentes",
    status_pending: "En attente",
    status_in_progress: "En cours",
    status_completed: "Terminé",
    status_failed: "Échec",
    status_active_attention_tip:
      "Aster ne trouve pas certains enregistrements DNS de ce domaine. Assurez-vous qu'ils sont toujours en place, puis relancez la vérification.",
    status_active_tip:
      "Votre domaine est configuré et prêt à envoyer et à recevoir des e-mails.",
    status_pending_tip:
      "En attente, car Aster n'a pas encore trouvé vos enregistrements DNS. Ajoutez-les chez votre fournisseur DNS, puis lancez la vérification.",
    status_verifying_tip:
      "Aster vérifie vos enregistrements DNS. Cela peut prendre quelques minutes après leur ajout.",
    status_dns_pending_tip:
      "En attente, car certains enregistrements DNS sont manquants ou ne se sont pas encore propagés. Les modifications DNS peuvent prendre jusqu'à 48 heures.",
    status_suspended_tip:
      "Ce domaine est suspendu. Contactez l'assistance pour le rétablir.",
    status_failed_tip:
      "Aster n'a pas pu vérifier ce domaine. Assurez-vous que vos enregistrements DNS correspondent, puis relancez la vérification.",
    status_cancelled: "Annulé",
    status_interrupted: "Interrompue",
    import_interrupted_hint:
      "Pour ajouter le reste, importez de nouveau le même fichier. Aster Mail ignore les messages déjà présents dans votre boîte mail.",
    import_interrupted_error:
      "Cette importation s'est arrêtée avant la fin. Pour ajouter le reste, importez de nouveau le même fichier. Aster Mail ignore les messages déjà présents dans votre boîte mail.",
    just_now: "À l'instant",
    source_import: "Import {{source}}",
    imported_skipped: "{{imported}} importés{{skipped}}",
    export_import_settings_title: "Exporter et importer les paramètres",
    export_import_settings_description:
      "Sauvegardez vos paramètres ou transférez-les vers un autre compte",
    export_settings: "Exporter les paramètres",
    import_settings_button: "Importer les paramètres",
    invalid_settings_format:
      "Ce fichier ne correspond pas au format de paramètres attendu. Essayez un autre export. Vos paramètres actuels sont inchangés.",
    settings_imported: "Paramètres importés",
    rule_name_optional: "Nom de la règle (optionnel)",
    rule_name_placeholder:
      "ex. E-mails professionnels, Sauvegarde newsletters...",
    conditions: "Conditions",
    value_placeholder: "Valeur...",
    add_condition: "Ajouter une condition",
    and_logic_hint:
      "Les conditions multiples utilisent la logique ET, toutes doivent correspondre",
    forward_to: "Transférer vers",
    email_address_input_placeholder: "Saisir l'adresse e-mail...",
    add_another_address: "Ajouter une autre adresse",
    keep_copy_inbox: "Garder une copie dans ma boîte de réception",
    save_rule: "Enregistrer la règle",
    all_emails_option: "Tous les e-mails",
    from_option: "De",
    to_option: "À",
    subject_option: "Objet",
    contains_option: "contient",
    equals_option: "est égal à",
    starts_with_option: "commence par",
    ends_with_option: "se termine par",
    matches_regex_option: "correspond à l'expression régulière",
    account_diagnostics: "Diagnostics du compte",
    connection_status: "État de la connexion",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Dernière vérification : {{time}}",
    error_details: "Détails de l'erreur",
    consecutive_failures: "{{count}} échecs d'affilée",
    server_capabilities: "Capacités du serveur",
    tls_information: "Informations TLS",
    run_health_check: "Lancer un diagnostic",
    connection_failed:
      "Impossible de se connecter. Vérifiez vos paramètres et réessayez.",
    removed_forwarding_rule: 'Règle de transfert "{{ name }}" supprimée',
    removed_forwarding_rules_count:
      "{{ count }} règles de transfert supprimées",
    removed_forwarding_rules_count_one:
      "{{ count }} règle de transfert supprimée",
    customize_toolbar: "Personnaliser la barre d'outils",
    customize_toolbar_description:
      "Choisissez les actions qui apparaissent dans la barre d’outils du bas.",
    toolbar_dots_hint:
      "Le menu à trois points apparaît toujours avec toutes les options.",
    toolbar_section_quick_actions: "Actions rapides",
    toolbar_section_organize: "Organiser",
    haptic_feedback_title: "Retour haptique",
    haptic_feedback_label: "Vibrer lors des actions importantes",
    swipe_actions: "Actions de balayage",
    swipe_left: "Balayer à gauche",
    swipe_right: "Balayer à droite",
    swipe_none: "Aucun",
    swipe_toggle_read: "Marquer comme lu ou non lu",
    swipe_actions_description:
      "Choisissez ce qui se passe quand vous balayez un e-mail vers la gauche ou la droite.",
    badges_title: "Badges",
    badges_description: "Affichez les badges que vous avez obtenus.",
    badges_description_full:
      "Les badges obtenus sur votre compte sont affichés sur votre profil et éventuellement dans vos e-mails.",
    no_encryption_key: "Aucune clé de chiffrement",
    encryption_key_load_failed:
      "Impossible de charger votre clé de chiffrement. Vérifiez votre connexion et réessayez.",
    encryption_banner_title: "Vous seul pouvez déverrouiller vos clés privées",
    encryption_banner_you: "Vous",
    encryption_banner_recipient: "Destinataire",
    storage_format_title: "Format de stockage",
    storage_format_aster_server: "Serveur Aster",
    storage_format_decentralized_ipfs: "IPFS privé",
    storage_format_ipfs_confirm_title: "Passer au stockage IPFS",
    choose_notification_events:
      "Choisissez les événements qui déclenchent des notifications",
    quiet_hours_schedule: "Horaires",
    conversation_grouping: "Regroupement des conversations",
    conversation_grouping_confirm_title:
      "Désactiver le regroupement des conversations ?",
    show_message_size: "Afficher la taille des messages",
    relative_dates: "Dates relatives",
    relative_dates_description:
      "Afficher Aujourd’hui et Hier sur les messages récents au lieu de la date",
    info_relative_dates_title: "Dates relatives",
    info_relative_dates_description:
      "Lorsque cette option est activée, les messages d’aujourd’hui et d’hier s’affichent avec la mention Aujourd’hui et Hier. Désactivez-la pour toujours afficher la date et l’heure d’envoi ou de réception d’un message, dans la liste des messages, dans le message et à l’impression.",
    emoji_skin_tone: "Teinte de peau des emoji",
    emoji_skin_tone_description:
      "Teinte de peau des emoji de personnes et de mains dans les réactions et le sélecteur d'emoji",
    info_emoji_skin_tone_title: "Teinte de peau des emoji",
    info_emoji_skin_tone_description:
      "Choisissez la teinte de peau des emoji de personnes et de mains. Votre choix s'applique au sélecteur d'emoji et aux réactions que vous envoyez, et il est synchronisé sur tous vos appareils. Les emoji sans teinte de peau restent identiques.",
    compose_from_selected_alias: "Rédiger depuis l'alias sélectionné",
    compose_from_selected_alias_description:
      "Les nouveaux messages utilisent comme expéditeur l'alias ouvert dans la barre latérale",
    info_compose_from_selected_alias_title:
      "Rédiger depuis l'alias sélectionné",
    info_compose_from_selected_alias_description:
      "Lorsque cette option est activée, un nouveau message que vous commencez alors qu'un alias est ouvert dans la barre latérale est envoyé depuis cet alias. Les réponses, les transferts et les brouillons conservent leur expéditeur, et vous pouvez toujours modifier l'adresse De avant l'envoi.",
    show_alias_indicators: "Afficher les indicateurs d'alias",
    show_alias_indicators_description:
      "Marquer les messages reçus via l'un de vos alias",
    auto_save_recipients:
      "Enregistrer automatiquement les destinataires récents",
    disable_recent_recipients_title: "Désactiver les destinataires récents ?",
    disable_and_clear: "Désactiver et effacer les données",
    default_email_app: "Application e-mail par défaut",
    change_plan: "Changer d'offre",
    change_plan_description:
      "Passer à une offre supérieure ou inférieure via le portail de facturation",
    checkout_welcome: "Bienvenue chez Aster. Votre abonnement est actif.",
    grace_period_remaining:
      "{{days}} jours restants pour mettre à jour votre paiement avant que votre plan ne passe au plan gratuit.",
    update_payment_method: "Mettre à jour le moyen de paiement",
    payment_past_due_pay_body:
      "Payez la facture en attente pour conserver {{plan}}. Vous pouvez payer avec n'importe quelle carte, et vos e-mails ne sont pas affectés.",
    payment_past_due_pay_body_days:
      "Payez la facture en attente sous {{days}} jours pour conserver {{plan}}. Ensuite, votre forfait passe à Free. Vous pouvez payer avec n'importe quelle carte, et vos e-mails ne sont pas affectés.",
    currency: "Devise",
    select_currency: "Sélectionner la devise",
    switch_to_yearly: "Passer à l'annuel",
    switch_to_monthly: "Passer au mensuel",
    switch_billing_confirm: "Changer le cycle de facturation",
    billing_switched: "Cycle de facturation modifié",
    failed_switch_billing:
      "Impossible de changer votre cycle de facturation. Réessayez. Votre cycle actuel est toujours actif.",
    current_billing_interval: "Facturé {{interval}}",
    switching_billing: "Changement en cours...",
    billing_banner_title: "Obtenez plus avec Aster",
    billing_banner_cta: "Explorer les options",
    storage_addons: "Stockage supplémentaire",
    per_month_short: "/mois",
    add_storage: "Ajouter du stockage",
    popular: "Populaire",
    best_value: "Meilleur rapport qualité-prix",
    purchase_addon: "Acheter l'extension",
    addon_purchased: "Extension de stockage achetée.",
    cancel_addon: "Annuler",
    addon_cancelled: "Extension de stockage annulée.",
    active_addons: "Vos extensions actives",
    no_active_addons: "Aucune extension de stockage active.",
    confirm_cancel_addon: "Annuler l'extension de stockage",
    addon_purchase_failed:
      "Impossible de lancer l'achat de l'option. Réessayez. Votre facturation est inchangée.",
    addon_cancel_failed:
      "Impossible d'annuler votre option de stockage. Réessayez. L'option est toujours active.",
    addon_purchase_success: "Redirection vers le paiement...",
    addon_checkout_opened: "Finalisez votre achat dans le nouvel onglet.",
    plan_recommended: "Recommandé",
    plan_top_tier_title: "Vous avez le forfait le plus élevé",
    plan_top_tier_note:
      "{{plan}} inclut le plus grand stockage de tous les forfaits. Si vous avez besoin de plus d'espace, vous pouvez ajouter du stockage supplémentaire.",
    plan_add_storage_link: "Ajouter du stockage",
    plan_current_title: "Vous utilisez {{plan}}",
    plan_current_note:
      "Vous avez utilisé {{percent}} % de votre stockage, il vous reste donc de la place.",
    plan_storage_tight_note:
      "Vous avez utilisé {{percent}} % de votre stockage. {{plan}} vous offre plus d'espace.",
    per_year_short: "/an",
    save_yearly: "Économisez {{amount}}",
    plan_most_popular: "Le plus populaire",
    plan_billed_monthly: "Facturé chaque mois",
    billing_monthly: "Mensuel",
    billing_yearly: "Annuel",
    subscribe: "S'abonner",
    free_plan_includes: "3 alias, 1 domaine personnalisé",
    upgrade_for_more:
      "Passez à une offre supérieure pour plus de stockage, d'alias et de fonctionnalités",
    free_upgrade_title: "Allez plus loin avec {{plan}}",
    free_upgrade_price_note: "Les offres commencent à {{price}} par mois.",
    upgrade_for_more_short: "Passer à une offre supérieure",
    plans_coming_soon: "Les abonnements arrivent bientôt.",
    plan_f_storage: "{{value}} de stockage chiffré",
    plan_f_attachments: "Pièces jointes jusqu'à {{value}}",
    plan_f_aliases: "{{value}} alias e-mail",
    plan_f_domains: "{{value}} domaines personnalisés",
    plan_f_send_limit: "{{value}} e-mails quotidiens",
    plan_f_templates: "{{value}} modèles d'e-mail",
    plan_f_read_receipts: "Accusés de réception",
    plan_tip_attachments:
      "La taille totale des pièces jointes d'un message. Un même fichier peut atteindre 50 Mo.",
    plan_tip_signed_in_accounts:
      "Le nombre de comptes Aster que tu peux garder connectés sur le même appareil en même temps. Chaque compte conserve son propre abonnement ; basculer entre eux demande le mot de passe de chaque compte.",
    plan_tip_send_limit:
      "Compte les adresses hors d'Aster et se réinitialise chaque jour à 00:00 UTC. Les nouveaux comptes démarrent plus bas et atteignent la limite complète au cours de la première semaine.",
    plan_tip_ghost_aliases:
      "Envoie des e-mails depuis une adresse aléatoire pour que les destinataires ne puissent jamais remonter à ta véritable identité.",
    plan_tip_smart_folders:
      "Organise automatiquement les e-mails dans des dossiers selon les règles que tu définis.",
    plan_tip_folder_lock:
      "Verrouille les dossiers sensibles derrière un mot de passe séparé pour une couche de sécurité supplémentaire.",
    plan_tip_sender_pinning:
      "Réservez un alias à des expéditeurs précis : eux seuls peuvent vous écrire par son intermédiaire.",
    plan_tip_alias_rules:
      "Bloquez les e-mails ou placez-les dans la corbeille pour chaque alias, selon l'expéditeur ou l'objet.",
    plan_tip_reverse_alias:
      "Répondez à n'importe quel e-mail sans révéler votre véritable adresse.",
    plan_tip_alias_directory:
      "Un e-mail adressé à nimportequoi.clé@{{domain}} crée automatiquement un nouvel alias.",
    plan_tip_instant_alias_delete:
      "Supprimez des alias et faites expirer des alias fantômes immédiatement. Supernova ignore le délai de 30 jours.",
    plan_tip_zero_knowledge:
      "Nous ne pouvons pas lire vos e-mails stockés, même sous la contrainte. Vos clés sont chiffrées avec votre mot de passe avant d'être stockées, nous ne les voyons donc jamais en clair.",
    plan_tip_tracker_protection:
      "Les pixels de pistage invisibles sont supprimés avant que les e-mails n'atteignent ta boîte de réception.",
    plan_tip_key_rotation:
      "Fais tourner automatiquement tes clés de chiffrement à intervalles réguliers pour une sécurité accrue.",
    plan_tip_imap_smtp:
      "Connectez Apple Mail, Thunderbird, Outlook ou tout client IMAP. Fonctionne avec l'application compagnon Aster Bridge sur votre appareil.",
    plan_tip_external_accounts:
      "Lie et synchronise les e-mails de fournisseurs externes comme Gmail ou Outlook directement dans Aster via IMAP ou POP3.",
    plan_tip_carddav:
      "Synchronisez vos contacts avec Contacts sur macOS et iOS, DAVx5 sur Android ou tout client CardDAV. Fonctionne avec l'application compagnon Aster Bridge sur votre appareil.",
    plan_tip_alias_avatars:
      "Définissez des photos de profil uniques pour chaque alias et adresse de domaine personnalisé.",
    plan_f_custom_themes: "Thèmes personnalisés",
    plan_f_smart_folders: "Dossiers intelligents",
    plan_f_imap_smtp: "Accès IMAP et SMTP",
    plan_f_imap_smtp_bridge:
      "Accès depuis votre app de messagerie (IMAP et SMTP) via Aster Bridge",
    plan_f_bridge_hint:
      "Fonctionne via l’app compagnon Aster Bridge sur votre appareil.",
    plan_f_external_accounts: "Comptes externes (IMAP & POP3)",
    plan_f_signed_in_accounts: "Comptes connectés",
    plan_f_caldav: "Synchronisation du calendrier entre vos appareils",
    plan_f_encrypted_exports: "Exports chiffrés",
    plan_f_hardware_keys: "Clés de sécurité matérielles",
    plan_f_api_access: "Accès API",
    plan_f_support_email: "Support par e-mail",
    plan_f_support_priority: "Support prioritaire",
    plan_f_support_dedicated: "Support dédié en direct",
    plan_f_ghost_aliases: "{{value}} alias fantômes/mois",
    plan_f_signatures: "{{value}} signatures HTML",
    plan_f_unlimited_folders: "Dossiers et libellés illimités",
    plan_f_unlimited_filters: "Filtres personnalisés illimités",
    plan_f_vacation_reply: "Réponse automatique d'absence",
    plan_f_catch_all: "Adresse e-mail fourre-tout",
    plan_f_auto_forwarding: "Transfert automatique",
    plan_f_subscription_manager: "Gestionnaire d'abonnements",
    plan_f_carddav_import: "Import de contacts CardDAV",
    plan_f_contact_merge: "Assistant de fusion de contacts",
    plan_f_encrypted_export: "Export chiffré",
    plan_f_password_folders: "Dossiers protégés par mot de passe",
    plan_f_custom_key_rotation:
      "Intervalles de rotation des clés personnalisés",
    plan_f_multi_accounts: "{{value}} multi-comptes",
    feature_linked_accounts: "Comptes liés",
    plan_f_receipt_tracking: "Suivi des reçus et des livraisons",
    plan_f_early_access: "Accès anticipé aux nouvelles fonctionnalités",
    plan_f_unlimited_contacts: "Contacts illimités",
    plan_f_unlimited_snoozed: "E-mails en veille illimités",
    plan_f_unlimited_scheduled: "Envois programmés illimités",
    plan_f_auto_delete_spam:
      "Suppression automatique des indésirables et de la corbeille",
    plan_f_quiet_hours: "Heures calmes",
    storage_approaching_title: "Le stockage se remplit.",
    storage_approaching_description:
      "Vous avez utilisé plus de 75 % de votre stockage. Pour éviter de manquer d'espace, supprimez quelques anciens messages ou passez à un forfait supérieur.",
    storage_warning_title: "Vous arrivez à court de stockage.",
    storage_warning_description:
      "Vous avez utilisé plus de 90 % de votre stockage. Pour continuer à recevoir du courrier, supprimez quelques messages ou passez à un forfait supérieur.",
    storage_overview_description:
      "Voyez ce qui occupe votre espace et supprimez ce dont vous n'avez pas besoin.",
    storage_promo_title: "Économisez sur le stockage supplémentaire",
    storage_promo_body:
      "Bénéficiez de {{percent}} % de réduction sur vos {{months}} premiers mois de stockage supplémentaire.",
    storage_promo_body_singular:
      "Bénéficiez de {{percent}} % de réduction sur votre premier mois de stockage supplémentaire.",
    storage_promo_note:
      "La réduction s'applique uniquement à votre premier module de stockage.",
    storage_select_option_first:
      "Pour acheter plus de stockage, sélectionnez d’abord une option.",
    storage_promo_cta: "Voir les modules",
    storage_used_of_total: "{{used}} sur {{total}} utilisés",
    storage_hero_title: "Stockage Aster",
    inbox_footer_legal: "Mentions légales",
    inbox_footer_terms: "Conditions",
    inbox_footer_privacy: "Confidentialité",
    inbox_footer_other_device_activity:
      "Dernière activité sur un autre appareil : {{time}}",
    inbox_footer_only_this_device: "Seul cet appareil est connecté",
    storage_nudge_almost_title: "Stockage presque plein",
    storage_nudge_critical_title: "Vous n'avez presque plus de stockage",
    storage_nudge_full_title: "Votre stockage est plein",
    storage_nudge_offer: "Obtenez {{size}} de plus pour {{price}} par mois",
    storage_nudge_offer_generic:
      "Passez à une offre supérieure pour obtenir plus de stockage",
    storage_nudge_body:
      "Lorsque votre stockage est plein, vous ne pouvez plus envoyer ni importer d'e-mails.",
    storage_nudge_full_body:
      "Vous ne pouvez plus envoyer ni importer d'e-mails tant que vous n'avez pas libéré d'espace. Vos e-mails existants sont en sécurité.",
    storage_nudge_free_up: "Libérer de l'espace",
    storage_nudge_get_storage: "Obtenir du stockage",
    storage_free_space:
      "{{size}} libres, {{percent}} de votre stockage utilisé",
    storage_breakdown_title: "Ce qui occupe votre stockage",
    storage_breakdown_empty: "Rien n'occupe encore votre stockage.",
    storage_col_category: "Catégorie",
    storage_col_items: "Éléments",
    storage_items_count: "{{count}} éléments",
    storage_items_count_one: "{{count}} élément",
    storage_col_size: "Taille",
    storage_col_share: "Part",
    storage_capacity_title: "Capacité",
    storage_included_with_plan: "Inclus dans votre offre",
    storage_from_addons: "Depuis les modules",
    storage_family_allocation: "Votre part familiale",
    storage_member_allocation_title: "Répartition du stockage familial",
    storage_manage_family: "Gérer la famille",
    storage_unassigned: "{{size}} non attribués",
    storage_family_plan_shared: "Votre forfait comprend {{size}}, partagés avec votre famille.",
    storage_total_capacity: "Capacité totale",
    storage_available: "Disponible",
    storage_folders_title: "Dossiers les plus volumineux",
    storage_folders_desc:
      "La taille de chaque bloc correspond à l'espace utilisé par son dossier. Sélectionnez un bloc pour voir les détails.",
    storage_folders_empty: "Aucun dossier n'utilise de stockage pour le moment.",
    storage_folder_share: "{{percent}} du stockage utilisé",
    storage_folder_emails: "{{count}} emails",
    storage_folder_emails_one: "{{count}} email",
    storage_folder_attachments: "{{count}} attachments",
    storage_folder_attachments_one: "{{count}} attachment",
    storage_folder_average: "{{size}} en moyenne par e-mail",
    storage_other_folders: "Autres dossiers",
    storage_insights_title: "At a glance",
    storage_insight_reclaimable: "Peut être vidé",
    storage_insight_reclaimable_hint: "Corbeille et spam",
    storage_insight_largest: "Catégorie la plus volumineuse",
    storage_insight_average: "Taille moyenne des éléments",
    storage_insight_items: "Nombre total d'éléments",
    storage_status_healthy: "Beaucoup d'espace libre",
    storage_status_filling: "Bientôt plein",
    storage_status_critical: "Presque plein",
    storage_status_full: "Stockage plein",
    storage_meter_free: "Free",
    storage_capacity_cell_note: "Chaque carré représente 1 % de votre stockage.",
    storage_cleanup_done: "Espace libéré",
    storage_cleanup_failed: "Impossible de libérer de l'espace. Réessayez.",
    storage_cleanup_confirm:
      "Cette action supprime définitivement {{count}} éléments et libère {{size}}. Elle est irréversible.",
    storage_locked_title: "Votre stockage est plein.",
    storage_locked_description:
      "Le nouveau courrier est en pause jusqu'à ce que vous libériez de l'espace. Pour recevoir à nouveau du courrier, supprimez quelques messages ou passez à un forfait supérieur. Votre courrier existant est en sécurité.",
    storage_locked_bounce_warning:
      "Le courrier entrant sera refusé dans {{days}} jours si vous ne libérez pas d'espace. Pour continuer à recevoir du courrier, supprimez quelques messages ou passez à un forfait supérieur.",
    storage_full:
      "Votre stockage est plein. Pour faire de la place, passez à une offre supérieure ou retirez quelques messages.",
    plan_limit_reached:
      "Vous avez atteint la limite de votre plan actuel. Passez à un plan supérieur ou supprimez quelques éléments pour libérer de la place.",
    upgrade_to_unlock: "Passez à une offre supérieure pour en obtenir plus",
    usage_overview: "Aperçu de l'utilisation",
    usage_aliases: "Alias e-mail",
    usage_domains: "Domaines personnalisés",
    usage_templates: "Modèles d'e-mail",
    usage_signatures: "Signatures",
    usage_ghost_aliases: "Alias fantômes ce mois-ci",
    usage_storage: "Stockage",
    usage_linked_accounts: "Comptes connectés",
    upgrade_linked_accounts_note:
      "Vos comptes ne sont pas affectés. Cette limite correspond au nombre de comptes que cet appareil garde connectés en même temps.",
    upgrade_linked_accounts_link:
      "Découvrez le fonctionnement des comptes multiples",
    usage_of: "{{current}} sur {{limit}}",
    usage_unlimited: "Illimité",
    usage_at_limit: "Limite atteinte",
    usage_loading: "Chargement des données d'utilisation...",
    promo_code: "Code promo",
    promo_code_placeholder: "Saisir le code promo",
    apply_promo: "Appliquer",
    promo_applied: "Code promo appliqué",
    promo_invalid:
      "Ce code promo n'est pas valide. Vérifiez le code et réessayez.",
    promo_expired: "Ce code promo n'est plus actif.",
    promo_already_used:
      "Vous avez déjà utilisé ce code promo sur votre compte.",
    promo_discount_percent: "{{value}} % de réduction",
    promo_discount_fixed: "{{value}} $ de réduction",
    promo_validating: "Validation en cours...",
    promo_applying: "Application en cours...",
    promo_apply: "Appliquer",
    checkout_title: "Finalisez votre achat",
    checkout_term_title: "Durée de l'abonnement",
    checkout_term_save: "Économisez {{amount}}",
    checkout_term_per_month: "{{amount}}/mois",
    checkout_term_crypto_only: "Crypto uniquement",
    billing_onion_card_notice:
      "Pour payer par carte, connectez-vous sur app.astermail.org. Sur cette adresse, le paiement se fait en cryptomonnaie.",
    checkout_card_term_unavailable:
      "La durée de 2 ans est disponible en payant en crypto.",
    checkout_term_total: "{{amount}} au total",
    checkout_method_description: "Choisissez votre moyen de paiement.",
    checkout_method_card_note:
      "Se renouvelle automatiquement jusqu'à votre annulation.",
    checkout_method_crypto_note:
      "Payez une fois pour la durée choisie. Rien ne se renouvelle automatiquement.",
    checkout_method_title: "Moyen de paiement",
    checkout_description:
      "Saisissez vos informations de paiement pour vous abonner.",
    autorenew_notice:
      "Votre abonnement se renouvelle automatiquement au tarif de {amount} jusqu'à son annulation. Pour éviter le prochain prélèvement, annulez-le dans Réglages avant la date de renouvellement.",
    autorenew_notice_short:
      "Votre forfait se renouvelle automatiquement lorsque vous payez par carte. Pour éviter le prochain prélèvement, annulez-le dans Réglages avant la date de renouvellement.",
    payment_complete: "Paiement terminé",
    payment_success: "Paiement réussi",
    payment_failed:
      "Impossible de débiter votre moyen de paiement. Réessayez ou mettez à jour votre moyen de paiement dans Paramètres > Facturation.",
    payment_activation_pending:
      "Votre paiement a abouti, mais votre offre n’est pas encore active. Actualisez la page dans un instant. Si elle reste inactive, contactez l’assistance.",
    payment_details: "Détails du paiement",
    processing_payment: "Traitement du paiement...",
    subscribe_now: "S'abonner maintenant",
    stripe_secure_notice:
      "Sécurisé par Stripe. Vos informations de paiement sont chiffrées.",
    preparing_checkout: "Préparation du paiement...",
    stripe_not_configured: "Le système de paiement n'est pas configuré.",
    try_again: "Réessayer",
    view_all_features: "Voir toutes les fonctionnalités",
    plan_everything_in: "Tout {{plan}}, et en plus",
    compare_features_show: "Comparer les fonctionnalités par offre",
    compare_features_hide: "Masquer la comparaison",
    plan_compare_included: "Inclus",
    plan_compare_not_included: "Non inclus",
    compare_plans: "Comparer toutes les offres",
    feature: "Fonctionnalité",
    manage_payment_methods: "Gérer les moyens de paiement",
    payment_methods_title: "Moyens de paiement",
    payment_methods_description: "Gérez vos moyens de paiement enregistrés",
    add_payment_method: "Ajouter un moyen de paiement",
    default_card: "Par défaut",
    card_expires: "Expire le",
    adding_card: "Ajout en cours...",
    card_added: "Moyen de paiement ajouté",
    payment_retry_succeeded:
      "Votre paiement a été accepté. Votre offre reste active.",
    payment_retry_failed:
      "Votre banque a refusé la carte. Essayez un autre moyen de paiement.",
    card_removed: "Moyen de paiement supprimé",
    default_updated: "Moyen de paiement par défaut mis à jour",
    payment_settled:
      "Moyen de paiement par défaut mis à jour. Votre solde impayé est réglé.",
    payment_still_due:
      "Votre carte est enregistrée, mais votre solde impayé n'a pas été réglé. Essayez une autre carte pour conserver votre offre.",
    no_payment_methods: "Aucun moyen de paiement enregistré",
    save_card: "Enregistrer la carte",
    cancel_reason_title: "Avant de partir",
    cancel_reason_description:
      "Qu'est-ce qui vous a décidé à annuler ? C'est facultatif et cela nous aide à nous améliorer.",
    cancel_reason_too_expensive: "Trop cher",
    cancel_reason_not_using: "Je ne l'utilise pas assez",
    cancel_reason_missing_feature:
      "Il manque une fonctionnalité dont j'ai besoin",
    cancel_reason_switched_provider: "Je suis passé à un autre fournisseur",
    cancel_reason_bugs: "Trop de bugs ou de problèmes",
    cancel_reason_privacy_trust:
      "Doutes sur la confidentialité ou la confiance",
    cancel_reason_just_testing: "Je faisais juste un essai",
    cancel_reason_other: "Une autre raison",
    cancel_reason_delivery_problems: "Problèmes de distribution des e-mails",
    cancel_reason_payment_issue: "Problèmes de paiement ou de facturation",
    cancel_reason_no_auto_renew: "Je ne veux pas de renouvellement automatique",
    cancel_reason_duplicate_account: "J'ai un autre compte Aster",
    cancel_reason_placeholder_delivery_problems:
      "Quels messages n'ont pas été envoyés ou reçus ?",
    cancel_reason_placeholder_payment_issue:
      "Quel problème avez-vous rencontré avec le paiement ?",
    cancel_reason_placeholder_no_auto_renew: "Comment préféreriez-vous payer ?",
    cancel_reason_placeholder_duplicate_account:
      "Pourquoi gardez-vous l'autre compte ?",
    cancel_reason_text_placeholder: "Quelque chose à ajouter ? (facultatif)",
    cancel_reason_placeholder_too_expensive:
      "Quel prix vous aurait semblé juste ?",
    cancel_reason_placeholder_not_using:
      "Qu'est-ce qui en aurait fait une habitude ?",
    cancel_reason_placeholder_missing_feature:
      "De quelle fonctionnalité avez-vous besoin ?",
    cancel_reason_placeholder_switched_provider:
      "Vers quel service êtes-vous parti, et qu'est-ce qui vous a convaincu ?",
    cancel_reason_placeholder_bugs: "Quel problème vous a le plus gêné ?",
    cancel_reason_placeholder_privacy_trust:
      "Qu'est-ce qui a suscité cette inquiétude ?",
    cancel_reason_placeholder_just_testing: "Que vouliez-vous découvrir ?",
    cancel_reason_placeholder_other: "Qu'est-ce qui vous a décidé à résilier ?",
    cancel_not_cancellable:
      "Cet abonnement ne peut pas être résilié dans l'app. Contactez l'assistance pour le résilier.",
    cancel_failed:
      "Votre forfait n'a pas été résilié. Votre facturation est inchangée, vous pouvez réessayer.",
    cancel_reason_continue: "Continuer",
    cancel_impact_title: "Ce qui change si vous annulez",
    cancel_impact_description:
      "Votre offre reste active jusqu'au {{date}}. Ensuite :",
    cancel_impact_description_nodate:
      "À la fin de votre période de facturation actuelle :",
    cancel_impact_loading: "Vérification de ce qui change pour votre compte...",
    cancel_impact_unavailable:
      "Impossible de charger les détails. Vous pouvez tout de même annuler.",
    cancel_impact_storage: "Le stockage passe de {{current}} à {{after}}.",
    cancel_impact_storage_over:
      "Vous utilisez {{used}}, ce qui dépasse cette limite. Tant que vous la dépassez, les e-mails entrants sont refusés, et après 7 jours ils le sont définitivement.",
    cancel_impact_aliases:
      "{{count}} alias cessent de recevoir des e-mails {{days}} jours plus tard.",
    cancel_impact_aliases_one:
      "{{count}} alias cesse de recevoir des e-mails {{days}} jours plus tard.",
    cancel_impact_domains: "{{count}} domaines personnalisés sont suspendus.",
    cancel_impact_domains_one: "{{count}} domaine personnalisé est suspendu.",
    cancel_impact_catch_all: "L'adressage catch-all est désactivé.",
    cancel_impact_templates: "{{count}} modèles d'e-mail sont désactivés.",
    cancel_impact_templates_one: "{{count}} modèle d'e-mail est désactivé.",
    cancel_impact_signatures: "{{count}} signatures sont désactivées.",
    cancel_impact_signatures_one: "{{count}} signature est désactivée.",
    cancel_impact_family:
      "{{count}} membres de la famille passent en période de grâce de {{days}} jours.",
    cancel_impact_family_one:
      "{{count}} membre de la famille passe en période de grâce de {{days}} jours.",
    cancel_impact_family_addresses:
      "{{count}} adresses familiales réservées sont libérées.",
    cancel_impact_family_addresses_one:
      "{{count}} adresse familiale réservée est libérée.",
    cancel_impact_features:
      "{{count}} fonctionnalités payantes sont désactivées.",
    cancel_impact_features_one:
      "{{count}} fonctionnalité payante est désactivée.",
    cancel_impact_reactivate_hint:
      "Rien n'est supprimé. Un nouvel abonnement rétablit ce qui a été désactivé, dans les limites de votre nouvelle offre.",
    cancel_impact_continue: "Continuer vers l'annulation",
    cancel_offer_yearly_title: "Payer à l'année à la place",
    cancel_offer_yearly_description:
      "Vous pouvez conserver votre forfait et payer moins avec une facturation annuelle.",
    cancel_offer_both_title: "Des façons de payer moins",
    cancel_offer_both_description:
      "Vous pouvez payer votre forfait actuel à l'année, ou passer à un forfait moins cher et conserver votre compte.",
    cancel_offer_yearly_body:
      "Conservez {{plan}} pour {{price}} par mois, facturé à l'année. Vous économisez {{amount}} par an par rapport à la facturation mensuelle.",
    cancel_offer_yearly_heading: "{{plan}}, facturé à l'année",
    cancel_offer_per_month: "par mois",
    cancel_offer_yearly_billed:
      "{{total}} facturés une fois par an. Vous économisez {{amount}} par rapport à la facturation mensuelle.",
    cancel_offer_downgrade_detail:
      "Vos e-mails, alias et paramètres restent en place.",
    cancel_offer_save_badge: "Économisez {{amount}}",
    cancel_offer_title: "Un forfait plus petit à la place",
    cancel_offer_description:
      "Vous pouvez passer à un forfait moins cher et conserver votre compte.",
    cancel_offer_body:
      "{{plan}} coûte {{price}} par mois. Vos messages, alias et réglages restent en place.",
    cancel_offer_switch: "Passer à {{plan}}",
    cancel_offer_hint:
      "Tout ce qui dépasse les limites du forfait plus petit est désactivé comme lors d'une résiliation.",
    cancel_offer_continue: "Continuer la résiliation",
    cancel_now: "Résilier l'abonnement",
    cancel_see_options: "Voir les options pour garder mon forfait",
    public_cancel_title: "Résilier votre forfait",
    public_cancel_description:
      "Pour résilier un forfait sans vous connecter, saisissez l'adresse du compte. Vous recevrez un e-mail avec un lien de confirmation.",
    public_cancel_address_label: "Adresse Aster Mail",
    public_cancel_submit: "Envoyer le lien de résiliation",
    public_cancel_done_title: "Consultez votre boîte de réception",
    public_cancel_done_body:
      "Si cette adresse a un forfait résiliable ici, un lien de confirmation est envoyé à sa boîte de réception et à son e-mail de récupération. Ouvrez le lien dans les 24 heures pour terminer la résiliation.",
    public_cancel_store_note:
      "Si vous vous êtes abonné via Google Play ou l'App Store, résiliez dans les réglages d'abonnement de cette boutique.",
    public_cancel_invalid: "Saisissez une adresse valide.",
    public_cancel_error: "Votre demande n'a pas abouti. Réessayez.",
    public_cancel_rate_limited: "Trop de demandes. Réessayez plus tard.",
    public_cancel_sign_in: "Se connecter",
    public_cancel_reason_label: "Motif de la résiliation (facultatif)",
    public_cancel_confirm_title: "Confirmer la résiliation",
    public_cancel_ends_on: "Votre forfait {{plan}} prend fin le {{date}}.",
    public_cancel_ends_period:
      "Votre forfait {{plan}} prend fin à la fin de la période de facturation en cours.",
    public_cancel_confirm_note:
      "Vous gardez toutes les fonctionnalités jusque-là, et vous ne serez plus prélevé.",
    public_cancel_confirm_button: "Résilier mon forfait",
    public_cancel_keep: "Garder mon forfait",
    public_cancel_alternatives:
      "Pour mettre votre forfait en pause ou passer à un prix plus bas, connectez-vous et ouvrez Facturation.",
    public_cancel_confirmed_title: "Votre forfait est résilié",
    public_cancel_confirmed_note:
      "Une confirmation arrive dans votre boîte de réception. Pour garder votre forfait, connectez-vous, ouvrez Facturation et cliquez sur Réactiver.",
    public_cancel_already_title: "Ce forfait est déjà résilié",
    public_cancel_link_invalid_title: "Ce lien ne fonctionne plus",
    public_cancel_link_invalid_body:
      "Les liens de résiliation fonctionnent une seule fois et expirent après 24 heures. Saisissez à nouveau votre adresse pour obtenir un nouveau lien.",
    public_cancel_request_again: "Obtenir un nouveau lien",
    pause_offer_title: "Mettez plutôt votre offre en pause",
    pause_offer_description:
      "Faites une pause de 3 mois maximum sans rien perdre.",
    pause_offer_body:
      "Vous conservez {{plan}} jusqu'au {{date}}. Pendant la pause, vous n'êtes pas facturé, votre compte utilise les limites de l'offre gratuite et vos adresses continuent de recevoir des e-mails. Rien n'est supprimé.",
    pause_offer_length_label: "Durée de la pause",
    pause_length_1: "1 mois",
    pause_length_2: "2 mois",
    pause_length_3: "3 mois",
    pause_offer_resume_on:
      "La facturation reprend automatiquement le {{date}}.",
    pause_offer_action: "Mettre en pause",
    pause_offer_scheduled_toast:
      "Votre pause est programmée. La facturation reprend le {{date}}.",
    pause_offer_failed: "Impossible de mettre votre offre en pause. Réessayez.",
    save_offer_title: "Un prix réduit à la place",
    save_offer_description:
      "Vous pouvez garder votre offre et payer moins pendant un temps.",
    save_offer_body:
      "Gardez {{plan}} avec {{percent}} % de réduction sur vos {{count}} prochains paiements mensuels. Vos e-mails, adresses et paramètres restent inchangés.",
    save_offer_body_one:
      "Gardez {{plan}} avec {{percent}} % de réduction sur votre prochain paiement mensuel. Vos e-mails, adresses et paramètres restent inchangés.",
    save_offer_action: "Garder mon offre à -{{percent}} %",
    save_offer_hint:
      "À la fin de la réduction, votre offre est renouvelée à son prix normal. Cette offre n'est disponible qu'une fois par compte.",
    save_offer_applied_toast:
      "Votre réduction est active. Vous payez {{percent}} % de moins sur vos {{count}} prochains paiements mensuels.",
    save_offer_applied_toast_one:
      "Votre réduction est active. Vous payez {{percent}} % de moins sur votre prochain paiement mensuel.",
    save_offer_failed: "Impossible d'appliquer la réduction. Réessayez.",
    pause_cancel_note:
      "Votre offre est en pause : l'annulation prend effet immédiatement et la facturation ne reprend pas.",
    pause_scheduled_title: "Pause programmée",
    pause_scheduled_body:
      "Votre offre se met en pause le {{start}} et la facturation reprend le {{end}}. D'ici là, rien ne change.",
    pause_active_title: "En pause jusqu'au {{date}}",
    pause_active_body:
      "Vous n'êtes pas facturé pendant la pause, et votre compte utilise les limites de l'offre gratuite. Vos e-mails, adresses et paramètres restent inchangés.",
    pause_resume_action: "Reprendre",
    pause_cancel_scheduled_action: "Annuler la pause",
    pause_resumed_toast: "Votre offre est de nouveau active.",
    pause_schedule_cleared_toast:
      "Votre pause est annulée et votre offre se renouvelle normalement.",
    pause_resume_failed: "Impossible de reprendre votre offre. Réessayez.",
    cancel_final_title: "Confirmer l'annulation",
    cancel_final_description:
      "Votre offre {{plan}} sera annulée et prend fin le {{date}}. Vous gardez un accès complet jusque-là.",
    cancel_final_description_nodate:
      "Votre offre {{plan}} sera annulée à la fin de la période de facturation en cours. Vous gardez un accès complet jusque-là.",
    cancel_final_confirm: "Annuler mon offre",
    cancel_confirm_title: "Annuler l'abonnement",
    cancel_enter_password:
      "Saisissez votre mot de passe pour confirmer l'annulation :",
    cancel_password_placeholder: "Saisir votre mot de passe",
    cancel_confirm_button: "Annuler l'abonnement",
    cancel_password_required:
      "Votre mot de passe confirme que vous voulez annuler.",
    credits: "Crédits",
    credit_balance: "Solde de crédits",
    use_credits_for_renewals: "Utiliser les crédits pour les renouvellements",
    credits_toggle_updated: "Paramètres de crédits mis à jour",
    credits_toggle_failed:
      "Impossible d'enregistrer ce paramètre. Réessayez. La valeur précédente est toujours active.",
    credits_earn_first: "Gagnez des crédits pour activer cette option",
    recent_transactions: "Transactions récentes",
    view_all_transactions: "Tout voir",
    no_credits_yet:
      "Aucun crédit pour le moment. Gagnez des crédits grâce aux parrainages ou aux cartes cadeaux.",
    credit_type_referral_reward: "Parrainage",
    credit_type_referral_commission: "Commission",
    credit_type_admin_grant: "Bonus",
    credit_type_promo: "Promo",
    credit_type_renewal_deduction: "Renouvellement",
    credit_type_reversal: "Annulation",
    credit_type_purchase: "Achat",
    top_up_credits: "Recharger",
    checkout_abandon_confirm: "Annuler le paiement",
    checkout_abandon_keep: "Continuer le paiement",
    checkout_abandon_message:
      "Votre facture est annulée et rien n'est débité. Vous pouvez recommencer quand vous voulez.",
    checkout_abandon_title: "Annuler ce paiement ?",
    checkout_add_promo: "Ajouter un code promo",
    checkout_amount_due: "Montant à payer",
    checkout_offer_switch_term:
      "Passez à {{term}} pour obtenir {{percent}} % de réduction",
    checkout_offer_switch_crypto:
      "Payez en crypto pour obtenir {{percent}} % de réduction",
    checkout_offer_switch_card:
      "Payez par carte pour obtenir {{percent}} % de réduction",
    checkout_offer_renewal:
      "{{offer_price}} par mois pendant {{months}} mois, puis {{price}} par mois",
    checkout_card_details: "Informations de carte",
    checkout_full_features_title: "Fonctionnalités de {{plan}}",
    checkout_leave_warning:
      "Un paiement est en cours. Si vous quittez maintenant, votre paiement ne sera pas finalisé.",
    checkout_pay_amount: "Payer {{amount}}",
    checkout_review_title: "Vérifier et payer",
    checkout_what_you_get: "Ce que vous obtenez",
    credits_method_card_note:
      "Les crédits sont ajoutés dès que le paiement est validé.",
    credits_method_crypto_note:
      "Payez une fois en cryptomonnaie. Les crédits sont ajoutés après la confirmation du paiement sur la chaîne.",
    offer_modal_action: "Profiter de cette offre",
    offer_modal_badge: "{{percent}} % de remise",
    new_domain_title: "Bienvenue sur aster.me",
    new_domain_keep_title: "Votre adresse continue de fonctionner",
    new_domain_move_title: "Passez gratuitement à aster.me",
    new_domain_move_action: "Changer votre adresse",
    new_domain_cx_title: "Vous gardez aster.cx",
    new_domain_terms_title: "Conditions d’utilisation mises à jour",
    new_domain_terms_action: "Lire les conditions",
    new_domain_support_title: "Soutenir ce changement",
    offer_modal_dismiss: "Pas maintenant",
    new_domain_intro:
      "aster.me est le nouveau domaine principal d’Aster Mail. Vous pouvez vous connecter sur mail.aster.me ou app.astermail.org et retrouver la même boîte mail.",
    new_domain_keep_body:
      "Rien ne change pour {{address}}. Vous pouvez continuer à l’utiliser pour envoyer et recevoir des e-mails, sans prévenir vos contacts ni mettre à jour vos comptes.",
    new_domain_move_body:
      "Votre nom vous est réservé. Vous pouvez remplacer votre adresse principale par {{address}} une fois, avec n’importe quel forfait, et garder l’ancienne.",
    new_domain_move_body_any:
      "Vous pouvez remplacer votre adresse principale par un nom disponible sur aster.me une fois, avec n’importe quel forfait, et garder l’ancienne.",
    new_domain_cx_body:
      "Votre compte conserve l’accès complet à aster.cx. Pour les nouveaux comptes, les alias aster.cx nécessitent un forfait payant.",
    new_domain_terms_body:
      "Nous mettons à jour nos conditions d’utilisation en même temps que notre nouveau site web. Les conditions mises à jour couvrent tous les produits et domaines d’Aster, y compris aster.me.",
    new_domain_support_body:
      "Aster a investi {{amount}} dans ce domaine. Si vous souhaitez soutenir Aster, choisissez un forfait payant.",
    new_domain_support_paid:
      "Aster a investi {{amount}} dans ce domaine. Votre forfait payant soutient ce travail. Merci.",
    offer_modal_fine_print:
      "Le code {{code}} s'applique au paiement. Une utilisation par compte.",
    offer_modal_first_year_note:
      "Facturation annuelle. Vous payez {{first}} pour la première année. À la fin de la remise, votre forfait est renouvelé à {{price}} par an jusqu'à ce que vous le résiliez.",
    offer_modal_price_note: "La remise s'applique au paiement.",
    offer_modal_subtitle: "Passez à {{plan}} à un tarif réduit.",
    offer_modal_title: "Économisez {{percent}} % sur votre offre",
    offer_upgrade_description:
      "Choisissez une offre pour utiliser votre remise.",
    offer_upgrade_title: "Votre offre vous attend",
    plan_cat_advanced_aliases: "Alias avancés",
    plan_cat_contacts: "Contacts",
    plan_cat_general: "Général",
    plan_cat_mail: "Courrier",
    plan_cat_security: "Sécurité",
    plan_cat_subscriptions: "Abonnements",
    plan_cat_support: "Assistance",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Actions groupées sur les alias",
    plan_f_alias_csv: "Export CSV des alias",
    plan_f_alias_import: "Import d'alias",
    plan_f_alias_no_cooldown: "Aucun délai entre les alias",
    plan_f_alias_pin: "Alias épinglés",
    plan_f_alias_transfer: "Transfert d'alias",
    plan_f_allowlist: "Liste d'expéditeurs autorisés",
    plan_f_biometric: "Déverrouillage biométrique",
    plan_f_blocked_senders: "Expéditeurs bloqués",
    plan_f_contact_import: "Import de contacts",
    plan_f_contact_sync: "Synchronisation des contacts (CardDAV)",
    plan_f_contacts: "Contacts chiffrés",
    plan_f_cross_platform: "Apps web, ordinateur, Android et iOS",
    plan_f_custom_categories: "Catégories de boîte de réception personnalisées",
    plan_f_email_export: "Export des messages",
    plan_f_email_import: "Import des messages",
    plan_f_expiration: "Messages à expiration",
    plan_f_folder_auto_clean: "Nettoyage automatique des dossiers",
    plan_f_folders: "Dossiers et libellés",
    plan_f_sort_folders: "Trier les dossiers de A à Z",
    plan_f_key_management: "Gestion des clés",
    plan_f_link_warnings: "Alertes sur les liens suspects",
    plan_f_one_click_unsub: "Désabonnement en un clic",
    plan_f_password_emails: "Messages protégés par mot de passe",
    plan_f_pgp: "Chiffrement PGP",
    plan_f_phishing: "Protection contre l'hameçonnage",
    plan_f_quick_alias_reply: "Réponse rapide depuis un alias",
    plan_f_scheduled_send: "Envoi programmé",
    plan_f_snooze: "Report des messages",
    plan_f_sub_categories: "Catégories d'abonnements",
    plan_f_sub_scanner: "Analyse des abonnements",
    plan_f_vanguard_app_lock: "Verrouillage de l'app",
    plan_f_vanguard_lockdown_mode: "Mode confinement",
    plan_f_wkd: "Annuaire de clés web",
    plan_tip_alias_bulk:
      "Activez, désactivez ou supprimez plusieurs alias à la fois.",
    plan_tip_alias_csv:
      "Exportez tous vos alias, avec leurs règles et leur état, dans un fichier CSV.",
    plan_tip_alias_import:
      "Reprenez vos alias d'un autre fournisseur en une seule étape.",
    plan_tip_alias_no_cooldown:
      "Créez des alias les uns après les autres sans attendre entre chacun.",
    plan_tip_alias_pin:
      "Gardez les alias que vous utilisez le plus en haut de la liste.",
    plan_tip_alias_transfer:
      "Déplacez un alias vers un autre compte Aster qui vous appartient.",
    plan_tip_allowlist:
      "Laissez passer des expéditeurs précis, même quand un filtre les arrêterait.",
    plan_tip_contact_sync:
      "Synchronisez vos contacts avec Contacts sur macOS et iOS, DAVx5 sur Android ou n'importe quel client CardDAV. Nécessite l'app compagnon Aster Bridge sur votre appareil.",
    plan_tip_custom_categories:
      "Créez vos propres onglets de boîte de réception et choisissez ce qui arrive dans chacun.",
    plan_tip_email_export:
      "Téléchargez votre courrier dans une archive standard que vous pouvez ouvrir partout.",
    plan_tip_email_import:
      "Récupérez votre courrier d'un autre fournisseur en IMAP, avec les dossiers intacts.",
    plan_tip_expiration:
      "Définissez une date après laquelle un message disparaît de la vue du destinataire.",
    plan_tip_extra_alias_domains:
      "Créez des alias sur d'autres domaines Aster, pas seulement astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Créez des alias sur d'autres domaines Aster, pas seulement aster.me et astermail.org.",
    plan_tip_folder_auto_clean:
      "Supprimez tout ce qui dépasse l'ancienneté que vous définissez, dossier par dossier.",
    plan_tip_sub_scanner:
      "Retrouvez chaque newsletter et service auquel vous vous êtes abonné, puis désabonnez-vous depuis un seul endroit.",
    plan_tip_vanguard_app_lock:
      "Exigez le code de votre appareil ou la biométrie chaque fois que vous ouvrez Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Bloquez le contenu distant, les liens externes et les nouveaux expéditeurs jusqu'à ce que vous le désactiviez.",
    plan_tip_wkd:
      "Publiez votre clé publique sur votre propre domaine pour que chacun la trouve et vous écrive de façon chiffrée.",
    stripe_secure_short: "Sécurisé par Stripe",
    upgrade_external_accounts_note:
      "Changez d'offre pour connecter plus de comptes externes.",
    usage_external_accounts: "Comptes externes",
    top_up_credits_description:
      "Ajoutez du crédit à votre compte. Le crédit s’applique automatiquement aux renouvellements de votre offre.",
    credit_packages_loading: "Chargement des offres...",
    credit_packages_failed: "Impossible de charger les offres de crédits.",
    credit_package_bonus: "+{{ bonus }} offerts",
    credit_package_total: "{{ total }} au total",
    buy_credits: "Acheter du crédit",
    buy_credits_crypto: "Payer en cryptomonnaie",
    buying_credits: "Redirection...",
    credit_purchase_error: "Impossible de démarrer le paiement. Réessayez.",
    credit_pay_card: "Carte",
    credit_pay_crypto: "Cryptomonnaie",
    credits_added_to_account: "Le crédit a été ajouté à votre compte.",
    in_credits: "de crédit",
    credit_transactions: "Transactions de crédits",
    referral_program: "Programme de parrainage",
    your_referral_link: "Votre lien de parrainage",
    copy_link: "Copier le lien",
    link_copied: "Lien copié dans le presse-papiers",
    total_referrals: "Total des parrainages",
    pending_referrals: "En attente",
    completed_referrals: "Terminés",
    credits_earned: "Crédits gagnés",
    referral_not_eligible:
      "Les parrainages ne sont pas disponibles pour le moment.",
    referral_loading: "Chargement des informations de parrainage...",
    referral_history: "Historique des parrainages",
    no_referrals_yet:
      "Aucune invitation pour le moment. Partagez votre lien pour commencer.",
    referral_status_pending: "En attente",
    referral_status_completed: "Terminé",
    referral_reward_info:
      "Votre ami et vous recevez chacun {{ amount }} de stockage supplémentaire. Le stockage arrive après quelques jours d'utilisation de son compte, et il reste sur le vôtre tant qu'il continue d'utiliser Aster Mail.",
    referral_commission_info:
      "Vous gagnez {{ percent }} % de chaque paiement de vos filleuls, tant qu'ils restent abonnés.",
    referral_max_credits: "Gains maximums : {{ value }} par an",
    referral_gauge_earned_label: "Gagné",
    total_earned: "Total gagné",
    affiliate_program: "Programme d'affiliation",
    partner_headline: "Gagnez 20 à 30 % sur chaque vente",
    partner_description:
      "Si vous gérez un site d'avis, un blog, une chaîne ou une agence, demandez une commission en argent plutôt qu'un crédit de compte. Vous la touchez sur chaque paiement web d'un abonné que vous avez parrainé, tant qu'il reste abonné.",
    partner_apply: "Postuler pour gagner plus",
    partner_contact_higher: "Demander un taux plus élevé",
    partner_contact: "Nous contacter",
    partner_contact_subject: "Programme d'affiliation",
    partner_pending_title: "Votre candidature est en cours d'examen",
    partner_pending_description:
      "Vous avez postulé le {{ date }}. Nous répondons par e-mail à l'adresse indiquée dans votre candidature.",
    partner_apply_title: "Postuler au programme d'affiliation",
    partner_apply_description:
      "Parlez-nous de votre entreprise et de la façon dont vous comptez présenter Aster.",
    partner_field_company: "Entreprise",
    partner_field_website: "Site web",
    partner_field_contact_name: "Votre nom",
    partner_field_contact_email: "Adresse e-mail",
    partner_field_site_type: "Votre activité",
    partner_field_audience: "Visiteurs ou abonnés par mois",
    partner_field_commission: "Taux de commission",
    partner_field_plan: "Comment vous comptez promouvoir Aster",
    partner_company_placeholder: "Exemple Avis",
    partner_contact_name_placeholder: "Camille Martin",
    partner_plan_placeholder:
      "J'ajouterai Aster à mon guide des messageries privées et je le présenterai dans une vidéo.",
    partner_site_type_review_site: "Site d'avis ou de comparaison",
    partner_site_type_blog: "Blog ou publication",
    partner_site_type_video: "Chaîne vidéo ou réseau social",
    partner_site_type_agency: "Agence ou cabinet de conseil",
    partner_site_type_other: "Autre",
    partner_audience_under_10k: "Moins de 10 000",
    partner_audience_10k_100k: "De 10 000 à 100 000",
    partner_audience_100k_1m: "De 100 000 à 1 million",
    partner_audience_over_1m: "Plus de 1 million",
    partner_commission_20: "20 %",
    partner_commission_30: "30 %",
    partner_commission_higher: "Plus de 30 %",
    partner_choose: "Choisir une option",
    partner_higher_rate_hint:
      "Dans votre plan, indiquez le taux souhaité et le public que vous pouvez toucher.",
    device_type_desktop: "Ordinateur",
    device_type_mobile: "Mobile",
    device_type_web: "Navigateur web",
    partner_plan_hint:
      "Indiquez les pages, listes ou vidéos où Aster apparaîtrait.",
    partner_apply_note:
      "Nous utilisons ces informations uniquement pour examiner votre candidature. La commission est plafonnée à 5 000 $ par mois civil, et les partenaires doivent indiquer qu'ils la perçoivent partout où ils font la promotion d'Aster.",
    partner_send: "Envoyer la candidature",
    partner_sent: "Candidature envoyée",
    partner_error_company: "Saisissez le nom de votre entreprise.",
    partner_error_website:
      "Saisissez une adresse web complète, par exemple example.com.",
    partner_error_contact_name: "Saisissez votre nom.",
    partner_error_choice: "Choisissez une option.",
    partner_error_plan: "Décrivez votre plan en 20 caractères minimum.",
    partner_error_rate_limited:
      "Vous avez atteint la limite de candidatures pour aujourd'hui. Réessayez demain.",
    partner_error_send:
      "Votre candidature n'a pas été envoyée. Réessayez ou écrivez à hello@aster.me.",
    affiliate_status_title: "Statut de partenaire affilié",
    affiliate_status_description:
      "Vous êtes inscrit au programme d'affiliation Aster Mail et gagnez {{ percent }}% de commission sur chaque paiement effectué par les abonnés que vous avez parrainés, tant qu'ils restent abonnés.",
    affiliate_commission_rate: "Taux de commission",
    affiliate_total_earned: "Total gagné",
    affiliate_amount_owed: "Montant dû",
    affiliate_paid_out: "Payé",
    affiliate_brand_badge: "Affilié de marque",
    affiliate_your_link_label: "Votre lien d'affiliation",
    affiliate_lifetime_cap: "Plafond de gains mensuel : {{ value }}",
    affiliate_cap_resets_in: "Réinitialisation dans {{ days }} jours",
    affiliate_info_hint_cap_title: "Plafond de gains mensuel",
    affiliate_info_hint_cap:
      "Les commissions d'affiliation sont plafonnées à {{ value }} par mois civil. Une fois le plafond atteint, aucune commission supplémentaire ne s'accumule jusqu'à sa réinitialisation automatique au début du mois suivant, dans {{ days }} jours.",
    affiliate_info_hint_paid_out_title: "Montant versé",
    affiliate_info_hint_paid_out:
      "Le montant total de commission qui vous a déjà été versé via l'ensemble des demandes de paiement terminées. Ce chiffre ne se réinitialise pas chaque mois.",
    affiliate_info_hint_owed_title: "Montant dû",
    affiliate_info_hint_owed:
      "Votre solde de commission actuel non versé. Il s'agit du montant disponible que vous pouvez demander lors de votre prochain paiement, et il s'accumule jusqu'à ce que vous en fassiez la demande.",
    affiliate_info_title: "Conditions du programme",
    affiliate_info_step_commission:
      "La commission est calculée au taux de {{ percent }}% sur le montant payé par l'abonné, avant taxes et frais applicables. Elle est récurrente : vous touchez une commission sur chaque paiement de renouvellement effectué par un abonné parrainé tant qu'il reste abonné, pas seulement sur son premier paiement.",
    affiliate_info_step_cap:
      "Les gains totaux sont plafonnés à {{ value }} par mois civil et par affilié de marque. Le plafond se réinitialise automatiquement au début de chaque mois, et aucune commission supplémentaire n'est générée une fois le plafond mensuel atteint.",
    affiliate_info_step_payout:
      "Un solde minimum de 5 $ est requis pour demander un paiement. Les demandes de paiement sont examinées manuellement par notre équipe et, une fois approuvées, généralement traitées sous 3 à 5 jours ouvrés.",
    affiliate_info_step_disclosure:
      "Les affiliés de marque doivent clairement divulguer leur relation d'affiliation avec Aster Mail partout où le programme est promu, conformément aux réglementations applicables en matière de divulgation publicitaire.",
    affiliate_info_step_tax:
      "Vous êtes seul responsable de la déclaration et du paiement de tout impôt dû sur les revenus d'affiliation dans votre juridiction.",
    affiliate_info_step_tax_reporting:
      "Si le total de vos revenus de commission atteint 2 000 $ ou plus au cours d'une année civile, nous sommes tenus de déclarer vos revenus à l'autorité fiscale compétente. Pour cela, nous aurons besoin d'un formulaire W-9 dûment rempli (pour les personnes américaines) ou W-8BEN (pour les personnes non américaines) dans notre dossier, et les paiements suivants seront suspendus jusqu'à sa réception. Si aucun formulaire valide n'est fourni, la législation fiscale peut nous obliger à retenir une partie des paiements futurs. Nous vous contacterons directement si cela s'applique à vous.",
    affiliate_info_step_account_binding:
      "Le statut d'affilié et de partenaire de marque est lié exclusivement à un seul compte Aster Mail. Il ne peut être accordé, transféré ou dupliqué sur plusieurs comptes appartenant à la même personne ou entité.",
    affiliate_info_footer_note:
      "Ces conditions prennent effet à la date de votre inscription et peuvent être mises à jour périodiquement. Si nous apportons une modification importante affectant votre taux de commission, votre plafond mensuel ou vos conditions de paiement, nous vous en informerons directement (dans l'application ou par e-mail) avant son entrée en vigueur. La poursuite de votre participation après cet avis vaut acceptation de la modification.",
    affiliate_payout_processing_note:
      "Les paiements sont examinés manuellement et généralement traités sous 3 à 5 jours ouvrés.",
    affiliate_payout_email_subject: "Demande de paiement d'affiliation",
    affiliate_payout_instructions:
      "Demandez votre paiement ci-dessous : nous ouvrirons pour vous un e-mail pré-rempli à hello@aster.me.",
    affiliate_copy_template: "Demander un paiement",
    affiliate_template_copied: "Demande de paiement créée",
    affiliate_payout_email_body:
      "Bonjour,\n\nJe souhaite demander mon paiement d'affiliation.\n\nID de demande : {{ request_id }}\nTaux de commission : {{ commission_percent }}%\nTotal gagné : {{ total_earned }}\nDéjà payé : {{ total_paid_out }}\nMontant dû : {{ outstanding }}\n\nMerci de me communiquer les prochaines étapes.\n\nMerci",
    affiliate_nothing_owed:
      "Vous n'avez aucun paiement en attente à demander pour le moment.",
    affiliate_payout_request_failed:
      "Impossible de créer la demande de paiement. Réessayez.",
    affiliate_email_link_button: "Lien par e-mail",
    affiliate_payout_amount_label: "Montant à demander",
    affiliate_payout_amount_max: "Maximum",
    affiliate_payout_amount_invalid: "Saisissez un montant valide à demander.",
    affiliate_payout_amount_exceeds:
      "Ce montant dépasse votre solde en attente.",
    affiliate_payout_amount_below_minimum:
      "Le montant minimum de paiement est de 5 $.",
    affiliate_learn_more_irs_confirm_title: "Quitter Aster Mail ?",
    affiliate_learn_more_irs_confirm:
      "Vous êtes sur le point d'accéder au site de l'IRS (irs.gov) dans un nouvel onglet.",
    affiliate_payout_history_title: "Historique des paiements",
    affiliate_payout_history_empty:
      "Aucune demande de paiement pour le moment.",
    affiliate_payout_status_pending: "En attente",
    affiliate_payout_status_accepted: "Payé",
    affiliate_payout_status_rejected: "Rejeté",
    affiliate_payout_requested_on: "Demandé le {{ date }}",
    billing_address: "Adresse de facturation",
    company_name: "Nom de l'entreprise",
    vat_number: "Numéro de TVA",
    address_line1: "Adresse ligne 1",
    address_line2: "Adresse ligne 2",
    city: "Ville",
    state_province: "État / Province",
    postal_code: "Code postal",
    country: "Pays",
    save_address: "Enregistrer l'adresse",
    address_saved: "Adresse de facturation enregistrée",
    address_save_failed:
      "Impossible d'enregistrer votre adresse de facturation. Réessayez. Votre adresse précédente est toujours enregistrée.",
    saving: "Enregistrement...",
    redeem: "Utiliser",
    redeeming: "Utilisation en cours...",
    data_export: "Exporter vos données",
    request_export: "Demander l'export",
    requesting_export: "Demande en cours...",
    export_requested:
      "Export demandé. Vous recevrez un e-mail lorsqu'il sera prêt.",
    export_ready: "Votre export est prêt à être téléchargé.",
    export_processing: "L'export est en cours de préparation...",
    download_export: "Télécharger",
    export_failed:
      "Impossible de lancer votre exportation. Réessayez. Vos e-mails sont inchangés.",
    biennial: "2 ans",
    all_star_features: "Tout ce qui est dans Star, plus :",
    all_nova_features: "Tout ce qui est dans Nova, plus :",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "Export MBOX ou EML",
    icloud_import: "iCloud Mail",
    icloud_import_description: "Export MBOX ou EML",
    manual_import: "Import manuel",
    manual_import_description: "Téléverser des fichiers MBOX, EML ou PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Supprimer la signature",
    delete_template_title: "Supprimer le modèle",
    password_label: "Mot de passe",
    two_factor_code_label: "Code d'authentification à deux facteurs",
    type_delete_to_confirm: "Tapez {word} pour confirmer",
    deleting_label: "Suppression en cours...",
    delete_account_button: "Supprimer le compte",
    alias_is_available: "Cet alias est disponible.",
    alias_not_available: "Cet alias n'est pas disponible.",
    checking_availability: "Vérification de la disponibilité...",
    domain_promo_title: "Utilisez votre propre domaine personnalisé",
    domain_promo_cta: "Associer votre domaine",
    allow_sender: "Autoriser l'expéditeur",
    sender_added_to_allowlist: "Expéditeur ajouté à la liste autorisée",
    vacation_reply_edit: "Modifier la réponse d'absence",
    vacation_reply_setup: "Configurer la réponse d'absence",
    show_badges_in_signature: "Afficher les badges dans les e-mails",
    import_how_it_works: "Comment ça marche",
    regroup_conversations_title: "Conversations",
    regroup_conversations_label: "Regrouper les conversations importées",
    regroup_conversations_description:
      "Si des réponses issues de messages importés apparaissent comme des messages séparés, Aster vérifie de nouveau vos messages et regroupe chaque réponse avec sa conversation.",
    regroup_conversations_button: "Regrouper",
    regroup_conversations_done: "Vos conversations sont à jour.",
    regroup_conversations_failed:
      "Impossible de regrouper vos conversations. Réessayez dans un instant.",
    import_oauth_title: "Connecter un compte",
    import_labels_title: "Messages avec plusieurs libellés",
    import_labels_description:
      "Si votre autre compte utilise des libellés, un message peut en avoir plusieurs. Aster place chaque message dans un seul dossier et ajoute un libellé Aster pour chacun de ses libellés, pour que vous le retrouviez sous chacun d'eux.",
    import_manual_title: "Import manuel",
    import_oauth_button: "OAuth",
    import_manual_button: "Manuel",
    import_oauth_coming_soon: "Bientôt disponible",
    connected_accounts_title: "Comptes connectés",
    connected_accounts_fallback_name: "Compte connecté",
    connected_accounts_none: "Aucun compte connecté",
    connected_accounts_last_sync: "Dernière synchronisation : {{ time }}",
    connected_accounts_never_synced: "Jamais synchronisé",
    connected_accounts_emails: "{{ count }} e-mails",
    connected_accounts_emails_one: "{{ count }} e-mail",
    connected_accounts_syncing: "Synchronisation...",
    connected_accounts_sync_now: "Synchroniser maintenant",
    connected_accounts_disconnect: "Déconnecter",
    connected_accounts_error:
      "Ce compte lié a du mal à se synchroniser. Aster Mail réessaie automatiquement.",
    connected_accounts_app_password_needed:
      "Échec de la connexion. Ce compte exige un mot de passe d’application, pas votre mot de passe habituel.",
    connected_accounts_password_reauth_needed:
      "Échec de la connexion. Modifiez le compte pour mettre à jour le mot de passe.",
    connected_accounts_reauth_needed:
      "Pour poursuivre la synchronisation, cliquez sur Reconnecter et connectez-vous à nouveau.",
    connected_accounts_reconnect: "Reconnecter",
    connected_accounts_enabled: "Activé",
    connected_accounts_disabled: "Désactivé",
    oauth_import_success: "Compte {{ provider }} connecté",
    oauth_import_error:
      "Impossible de connecter votre compte : {{reason}}. Réessayez ou choisissez un autre fournisseur.",
    oauth_import_loading: "Connexion à {{ provider }}...",
    feature_locked:
      "Ceci fait partie du forfait {{plan}}. Mettez à niveau votre forfait pour l'activer.",
    available_on_plan: "Disponible à partir de l'offre {{plan}}",
    carddav_locked:
      "Importer des contacts depuis des services compatibles CardDAV",
    contact_merge_locked: "Fusionner les contacts en double",
    encrypted_export_locked:
      "Exporter vos données avec un chiffrement de bout en bout",
    mail_section: "Courrier",
    about: "À propos",
    scan_qr_code_description:
      "Scannez le code QR avec l'application d'authentification de votre choix",
    cant_scan_enter_manually:
      "Impossible de scanner ? Saisissez ce code manuellement :",
    save_backup_codes_description:
      "Conservez ces codes de secours dans un endroit sûr. Vous pouvez les utiliser pour accéder à votre compte si vous perdez votre appareil d'authentification.",
    two_factor_other_devices_signed_out:
      "Aster vous a déconnecté sur vos autres appareils. Pour les utiliser à nouveau, connectez-vous et saisissez un code de votre app d'authentification.",
    copy_all_codes: "Copier tous les codes",
    backup_codes: "Codes de secours",
    regenerate_backup_codes: "Régénérer les codes de secours",
    regenerate_backup_codes_description:
      "Remplace vos codes restants par 10 nouveaux codes de secours à usage unique.",
    backup_codes_regenerated: "Nouveaux codes de secours générés",
    authenticator_or_backup_code: "Code d'authentification ou de secours",
    disable_2fa_code_hint:
      "Saisissez un code à 6 chiffres de votre application d'authentification, ou l'un de vos codes de secours si vous n'y avez plus accès.",
    no_subscriptions_found: "Aucun abonnement trouvé",
    all_clear: "Tout est bon",
    scanning: "Analyse en cours...",
    unsubscribing: "Désabonnement en cours...",
    could_not_unsubscribe: "{{ count }} n'ont pas pu être désabonnés",
    some_messages_not_archived: "Certains messages n'ont pas été archivés",
    opened_in_browser:
      "{{ count }} archivé(s) - confirmation manuelle peut être nécessaire",
    senders_unsubscribed: "{{ count }} expéditeurs désabonnés",
    senders_unsubscribed_one: "{{ count }} expéditeur désabonné",
    bulk_unsubscribe: "Désabonnement en masse",
    rotate_keys: "Renouveler les clés",
    key_rotation_prune_warning:
      "Ce renouvellement supprime vos {{count}} clés les plus anciennes. Vous ne pourrez plus ouvrir les e-mails chiffrés uniquement avec ces clés, et cette action est irréversible.",
    key_rotation_prune_warning_one:
      "Ce renouvellement supprime votre clé la plus ancienne. Vous ne pourrez plus ouvrir les e-mails chiffrés uniquement avec cette clé, et cette action est irréversible.",
    key_rotation_history_kept:
      "Votre compte conserve vos anciennes clés, donc vos e-mails existants restent lisibles.",
    rotating: "Renouvellement...",
    rotate_keys_description_required:
      "Vos clés de chiffrement doivent être renouvelées. Saisissez votre mot de passe pour générer de nouvelles clés.",
    rotate_keys_description_manual:
      "Saisissez votre mot de passe pour renouveler vos clés de chiffrement.",
    current_key_age: "Âge de la clé actuelle",
    encryption_keys_updated: "Vos clés de chiffrement ont été mises à jour",
    keys_rotated_successfully: "Clés renouvelées",
    forward_secrecy_protection: "Protection par confidentialité persistante",
    key_rotation_required: "Renouvellement de clé requis",
    rotate_encryption_keys: "Renouveler les clés de chiffrement",
    no_encryption_key_description:
      "Votre clé de chiffrement sera générée automatiquement",
    encryption_banner_subtitle:
      "Aster stocke vos e-mails chiffrés, nous ne pouvons donc pas les lire. Les e-mails entre utilisateurs d'Aster sont aussi chiffrés sur votre appareil avant leur envoi.",
    storage_format_description:
      "Choisissez où vos fichiers chiffrés et votre contenu statique sont stockés.",
    storage_format_ipfs_confirm_description:
      "Êtes-vous sûr de vouloir passer au stockage IPFS chiffré de bout en bout ?",
    quiet_hours_schedule_description:
      "Définir les heures de début et de fin des heures calmes",
    conversation_grouping_description:
      "Regrouper les e-mails d'une même conversation ensemble",
    conversation_grouping_confirm_description:
      "Chaque e-mail apparaît séparément dans votre boîte de réception au lieu d'être regroupé avec ses réponses. Les fils de discussion peuvent alors être plus difficiles à suivre.",
    show_message_size_description:
      "Afficher la taille de chaque e-mail dans la liste de la boîte de réception",
    auto_save_recipients_description:
      "Mémoriser automatiquement les adresses e-mail de vos destinataires pour une rédaction plus rapide",
    disable_recent_recipients_description:
      "Cette action supprime définitivement tous les destinataires récents enregistrés. Vous ne pouvez pas l'annuler.",
    default_email_app_description:
      "Ouvrir les liens mailto: dans Aster Mail au lieu de votre application e-mail par défaut",
    default_email_app_desktop_description:
      "Ouvrez dans Aster Mail les liens e-mail de votre navigateur et des autres applications",
    default_email_app_confirm_in_settings:
      "Pour terminer, choisissez Aster Mail comme application e-mail dans la fenêtre des réglages système qui s’est ouverte.",
    default_email_app_change_in_settings:
      "Pour ne plus ouvrir les liens e-mail dans Aster Mail, choisissez une autre application e-mail dans la fenêtre des réglages système qui s’est ouverte.",
    payment_failed_warning:
      "Le dernier débit sur votre moyen de paiement n'a pas abouti. Pour conserver votre forfait, mettez-le à jour dans Paramètres, Facturation. Votre courrier n'est pas affecté.",
    prices_in_usd_note:
      "Prix affichés en USD. Le montant final est déterminé lors du paiement.",
    prices_converted_note:
      "Les prix sont convertis depuis le dollar américain et sont approximatifs. Vous voyez le montant exact, frais de conversion inclus, au moment du paiement.",
    switch_billing_description:
      "Votre cycle de facturation change immédiatement. Un crédit ou un montant au prorata est appliqué à votre prochaine facture.",
    switch_billing_savings:
      "Passer à la facturation annuelle vous fait économiser {{amount}} par an.",
    plan_change_confirm_title: "Confirmer le changement de plan",
    plan_change_confirm_description:
      "Passage a {{plan}}. Le temps restant de votre plan actuel est credite vers le nouveau plan.",
    plan_change_confirm_switch_description:
      "Passez à {{plan}}. Le temps non utilisé de votre forfait est crédité sur votre nouveau forfait.",
    plan_change_credit: "Credit du plan actuel",
    yearly_switch_description:
      "Votre forfait passe maintenant à la facturation annuelle. Vous payez aujourd'hui le prix annuel, moins un crédit pour la partie inutilisée de ce mois.",
    yearly_switch_credit: "Crédit pour le reste de ce mois",
    yearly_switch_discount_ends:
      "Votre réduction actuelle ne s'applique pas à la facturation annuelle, le montant ci-dessus ne l'inclut donc pas.",
    yearly_switch_preview_failed:
      "Impossible de charger le montant dû aujourd'hui. Fermez cette fenêtre et réessayez.",
    plan_change_due_today: "A payer aujourd'hui",
    plan_change_preview_failed:
      "Impossible de charger le détail du prix. Réessayez.",
    plan_change_confirm_button: "Confirmer et payer",
    plan_change_confirming: "Traitement en cours...",
    promo_error_invalid:
      "Ce code promo n'est pas valide. Vérifiez le code et réessayez.",
    promo_error_expired: "Ce code promo a expiré ou n'est plus disponible.",
    promo_error_not_for_plan: "Ce code promo ne s'applique pas à ce plan.",
    promo_error_not_for_plan_change:
      "Ce code promo ne peut pas être utilisé lors d'un changement de plan.",
    promo_error_discount_active:
      "Votre abonnement bénéficie déjà d'une remise. Vous ne pouvez pas ajouter un autre code promo.",
    promo_error_same_plan:
      "Vous avez déjà ce plan. Les codes promo s'appliquent lorsque vous passez à un autre plan.",
    promo_error_not_upgrade:
      "Les codes promo s'appliquent lorsque vous passez à un plan supérieur.",
    promo_error_card_only:
      "Ce code promo fonctionne uniquement avec un paiement par carte.",
    promo_error_with_credits:
      "Vous ne pouvez pas utiliser un code promo et du crédit de compte pour le même paiement.",
    promo_error_not_for_addon:
      "Les codes promo ne peuvent pas être utilisés pour les modules complémentaires.",
    promo_error_generic:
      "Impossible de vérifier votre code promo. Réessayez dans un instant.",
    plan_change_discount_amount: "{{amount}} de réduction",
    plan_change_discount_once: "{{discount}} sur ce paiement",
    plan_change_discount_forever: "{{discount}} sur chaque paiement",
    plan_change_discount_months: "{{discount}} pendant {{count}} mois",
    plan_change_discount_months_one: "{{discount}} pendant {{count}} mois",
    plan_change_discount_months_other: "{{discount}} pendant {{count}} mois",
    plan_change_discount_label: "Code promo {{code}}",
    plan_change_price_before_discount: "Prix avant remise",
    plan_change_promo_applied:
      "{{code}} est appliqué. Vous économisez {{amount}} aujourd'hui.",
    plan_change_promo_remove: "Retirer",
    billing_banner_subtitle:
      "Passez à une offre supérieure ou achetez du stockage supplémentaire pour protéger votre vie privée.",
    storage_addons_monthly_note:
      "Les options se renouvellent chaque mois et sont facturées séparément de votre forfait. Si vous payez en crypto, vous choisissez la durée de prépaiement.",
    storage_addons_yearly_note:
      "Les options se renouvellent chaque année et sont facturées séparément de votre forfait. Si vous payez en crypto, vous choisissez la durée de prépaiement.",
    storage_addon_supernova_nudge:
      "Si vous avez besoin de plus de 1 To, envisagez Supernova, qui inclut 5 To de stockage.",
    storage_addon_add_size: "Ajouter {{size}}",
    storage_addon_usage_near:
      "Votre stockage est presque plein. Ajoutez de l'espace pour continuer à recevoir des e-mails.",
    storage_addon_usage_full:
      "Votre stockage est plein. Ajoutez de l'espace pour continuer à recevoir des e-mails.",
    bill_addon_summary: "{size} de stockage supplémentaire",
    bill_addon_pick_size: "Choisissez la quantité à ajouter",
    storage_addons_description:
      "Pour obtenir plus d'espace, ajoutez du stockage chiffré à votre compte.",
    storage_purchase_coming_soon:
      "Les extensions de stockage arrivent bientôt.",
    confirm_cancel_addon_description:
      "Annuler cette extension de stockage ? Votre stockage supplémentaire reste disponible jusqu'à la fin de la période de facturation en cours.",
    free_plan_description:
      "Les forfaits payants ajoutent plus de stockage, plus d’alias et des domaines personnalisés.",
    free_plan_banner_title: "Vous êtes sur l'offre gratuite",
    usage_overview_description:
      "Suivez votre utilisation actuelle des fonctionnalités de votre offre.",
    cancel_confirm_description:
      "Annuler votre abonnement ? Votre offre reste active jusqu'à la fin de la période de facturation en cours.",
    cancel_password_error:
      "Impossible d'annuler votre forfait. Vérifiez votre mot de passe et réessayez. Votre forfait et votre facturation sont inchangés.",
    credits_description:
      "Gagnez des crédits grâce aux parrainages, codes promo et cartes cadeaux. Les crédits peuvent être utilisés pour vos renouvellements.",
    use_credits_for_renewals_description:
      "Appliquer automatiquement votre solde de crédits aux renouvellements d'offre et d'extensions. Si votre solde ne couvre pas le montant total, le reste sera débité sur votre moyen de paiement.",
    referral_program_description:
      "Invitez un ami sur Aster Mail. Vous recevez chacun {{ amount }} de stockage supplémentaire dès qu'il commence à utiliser son compte.",
    referral_not_eligible_description: "Réessayez plus tard.",
    billing_address_description:
      "Ajoutez vos coordonnées de facturation pour qu'elles apparaissent sur vos factures.",
    data_export_description:
      "Téléchargez une copie de toutes vos données, y compris les e-mails, contacts et paramètres.",
    delete_signature_message:
      "Supprimer cette signature ? Cette action est irréversible.",
    delete_template_message:
      "Supprimer ce modèle ? Cette action est irréversible.",
    all_info_permanently_deleted:
      "Toutes vos informations seront définitivement supprimées.",
    domain_promo_subtitle:
      "Associez votre domaine pour envoyer et recevoir des e-mails avec votre propre adresse personnalisée",
    domain_purchase_banner_title: "Obtenez votre propre domaine e-mail",
    domain_purchase_banner_subtitle:
      "Recherchez, achetez et recevez des e-mails en quelques secondes. Le DNS est configuré pour vous.",
    domain_purchase_banner_cta: "Acheter un domaine",
    domain_purchase_title: "Acheter un domaine",
    domain_purchase_search_placeholder: "Rechercher un nom de domaine",
    domain_purchase_per_year: "{{price}}/an",
    domain_purchase_term_total: "{{price}} au total",
    domain_purchase_how_heading: "Comment ça marche",
    domain_purchase_spec_heading: "Détails du domaine",
    domain_purchase_spec_registrar_value: "NameSilo, accrédité par l'ICANN",
    domain_purchase_spec_transfer: "Verrouillage du transfert",
    domain_purchase_spec_transfer_value:
      "60 jours après l'enregistrement, selon les règles de l'ICANN",
    domain_purchase_spec_records: "Enregistrements DNS que vous pouvez ajouter",
    domain_purchase_spec_setup: "Délai de configuration",
    domain_purchase_spec_setup_value: "Environ une minute après le paiement",
    domain_purchase_after_heading: "Après le paiement",
    domain_purchase_how_search_title: "Recherchez un nom",
    domain_purchase_how_search_desc:
      "Aster vérifie chaque extension proposée et affiche le prix de la première année et le prix de renouvellement de chacune.",
    domain_purchase_how_pay_title: "Payez en toute sécurité",
    domain_purchase_how_pay_desc:
      "Choisissez de 1 à 3 ans et payez sur une page de paiement Stripe. Vous voyez le prix de renouvellement avant de payer.",
    domain_purchase_how_live_title: "Commencez à l'utiliser",
    domain_purchase_how_live_desc:
      "Aster enregistre le domaine, ajoute les enregistrements DNS de messagerie et le prépare pour de nouvelles adresses en une minute environ.",
    domain_purchase_faq_heading: "Questions fréquentes",
    domain_purchase_faq_registrar_q: "Où le domaine est-il enregistré ?",
    domain_purchase_faq_registrar_a:
      "Aster l'enregistre pour vous auprès de NameSilo, un registraire accrédité par l'ICANN. Pour le transférer plus tard vers un autre registraire, contactez l'assistance. L'ICANN verrouille les nouveaux enregistrements pendant leurs 60 premiers jours.",
    domain_purchase_faq_renew_q: "Comment fonctionne le renouvellement ?",
    domain_purchase_faq_renew_a:
      "Avec le renouvellement automatique activé, Aster vous envoie le prix par e-mail, puis débite votre carte enregistrée 30 jours avant l'expiration du domaine. Vous pouvez le désactiver et renouveler le domaine vous-même.",
    domain_purchase_faq_web_q: "Puis-je utiliser le domaine pour un site web ?",
    domain_purchase_faq_web_a:
      "Oui. Dans la gestion DNS, vous pouvez faire pointer le domaine vers un site web ou ajouter tout autre enregistrement.",
    domain_purchase_faq_refund_q: "Puis-je être remboursé ?",
    domain_purchase_faq_refund_a:
      "Les enregistrements sont définitifs une fois le domaine créé. Si le domaine devient indisponible avant qu'Aster ne l'enregistre, votre paiement est remboursé automatiquement.",
    domain_purchase_faq_own_q: "Vous avez déjà un domaine ?",
    domain_purchase_faq_own_a:
      "Ajoutez-le dans Réglages, sous Domaines. Aster vous indique les enregistrements DNS à ajouter chez votre registraire actuel.",
    domain_purchase_taken: "Indisponible",
    domain_purchase_unchecked: "Non vérifié",
    domain_purchase_unchecked_hint:
      "Impossible de vérifier ce domaine pour le moment. Réessayez plus tard.",
    domain_purchase_no_results: "Aucun domaine disponible trouvé",
    domain_purchase_renews_at: "Renouvellement à {{price}}/an",
    domain_purchase_years: "Période d'enregistrement",
    domain_purchase_search_hint:
      "Saisissez un nom ou un domaine complet, par exemple votrenom.fr.",
    domain_purchase_status_available: "Disponible",
    domain_purchase_taken_note:
      "Ce domaine est déjà enregistré. Essayez l'une des extensions ci-dessous.",
    domain_purchase_not_offered: "Non proposé",
    domain_purchase_tld_not_offered:
      "Aster ne vend pas de domaines .{{tld}}. Essayez l'une des extensions ci-dessous.",
    domain_purchase_first_year: "Première année",
    domain_purchase_first_year_then: "Première année, puis {{price}} par an",
    domain_purchase_per_year_note: "Par an",
    domain_purchase_col_domain: "Domaine",
    domain_purchase_col_renewal: "Renouvellement",
    domain_purchase_select: "Choisir",
    domain_purchase_select_domain: "Choisir {{domain}}",
    domain_purchase_other_endings: "Plus d'extensions",
    domain_purchase_no_results_hint:
      "Essayez un autre mot ou un nom plus court.",
    domain_purchase_included_privacy_desc:
      "Vos nom et coordonnées n'apparaissent pas dans l'annuaire WHOIS public, lorsque le registre le permet.",
    domain_purchase_included_dns_desc:
      "Aster ajoute pour vous tous les enregistrements DNS de messagerie.",
    domain_purchase_included_addresses_title: "Adresses sur votre domaine",
    domain_purchase_included_addresses_desc:
      "Créez des adresses sur le domaine. Elles comptent dans la limite d'adresses de votre forfait.",
    domain_purchase_renewal_heading: "Renouvellement",
    domain_purchase_included_renewal_desc:
      "Renouvelez automatiquement, ou renouvelez le domaine vous-même avant son expiration.",
    domain_purchase_renews_on:
      "Expire le {{date}}. Renouvellement automatique à {{price}} par an.",
    domain_purchase_expires_on_many:
      "Ces domaines expirent le {{date}}. Pour les conserver, renouvelez-les avant cette date pour un total de {{price}} par an.",
    domain_purchase_expires_on:
      "Expire le {{date}}. Pour conserver le domaine, renouvelez-le avant cette date à {{price}} par an.",
    domain_purchase_card_note:
      "Vous payez sur une page de paiement Stripe sécurisée.",
    domain_purchase_one_year: "1 an",
    domain_purchase_n_years: "{{count}} ans",
    domain_purchase_pay_with: "Payer avec",
    domain_purchase_pay_card: "Carte",
    domain_purchase_buy: "Acheter pour {{price}}",
    domain_purchase_error: "Impossible de finaliser l'achat. Réessayez.",
    domain_purchase_error_taken:
      "Ce domaine vient d'être pris. Veuillez en choisir un autre.",
    domain_purchase_error_item_taken:
      "{{domain}} vient d'être pris. Retirez-le de la commande et réessayez.",
    domain_purchase_error_order_not_allowed:
      "Cette commande n'est pas disponible pour votre compte pour le moment. Essayez avec moins de domaines ou une durée plus courte, ou contactez l'assistance.",
    domain_purchase_error_limit:
      "Vous avez atteint la limite de domaines de votre offre. Passez à une offre supérieure pour en ajouter.",
    domain_purchase_error_slow_down:
      "Trop de commandes de domaines en cours. Terminez celles en cours ou patientez un instant.",
    domain_purchase_setting_up_label:
      "Veuillez patienter, nous configurons tout",
    domain_purchase_agree_label:
      "J'accepte les {{aster}}, les {{registrar}} et les {{icann}}.",
    domain_purchase_agree_details:
      "Aster enregistre {{domain}} pour vous via NameSilo, un registraire accrédité par l'ICANN. Les enregistrements sont définitifs une fois le domaine créé.",
    domain_purchase_agree_required: "Acceptez les conditions pour continuer.",
    domain_purchase_detail_renewal: "Renouvellement",
    domain_purchase_detail_term: "Enregistrement",
    domain_purchase_detail_term_value: "1 à 3 ans",
    domain_purchase_detail_email: "E-mail",
    domain_purchase_detail_email_value: "Prêt pour Aster Mail",
    domain_purchase_taken_short: "Déjà enregistré par quelqu'un d'autre",
    domain_purchase_unchecked_short: "Réessayez dans un instant",
    domain_purchase_progress_title: "Configuration de {{domain}}",
    domain_purchase_step_payment: "Paiement reçu",
    domain_purchase_step_registering: "Réservation de votre domaine",
    domain_purchase_step_dns: "Configuration des enregistrements DNS",
    domain_purchase_step_activating: "Préparation de vos boîtes mail",
    domain_purchase_step_done: "Domaine actif",
    domain_purchase_done_note:
      "Vous pouvez maintenant créer des adresses sur ce domaine.",
    domain_purchase_slow_note:
      "Cela prend plus de temps que d'habitude. Nous terminerons en arrière-plan et vous préviendrons par e-mail.",
    domain_purchase_refunded:
      "Ce domaine est devenu indisponible avant que nous puissions l'enregistrer. Votre paiement a été remboursé.",
    domain_purchase_try_instead: "Essayez plutôt l'une de ces alternatives",
    domain_purchase_empty_subtitle:
      "Entrez un mot, un nom ou un domaine complet. Nous vérifions chaque extension que nous vendons et vous montrons ce qui est disponible.",
    domain_purchase_empty_included:
      "Chaque domaine inclut le DNS configuré pour vous, des adresses illimitées et la confidentialité WHOIS lorsque le registre l'autorise.",
    domain_purchase_terms_inline:
      "Les domaines sont enregistrés via NameSilo. En achetant, vous acceptez les {{aster}}, {{registrar}} et {{icann}}. Les enregistrements sont définitifs une fois le domaine créé.",
    domain_purchase_empty_title: "Saisissez un nom pour lancer la recherche",
    domain_purchase_search_failed:
      "Impossible d'effectuer la recherche. Réessayez.",
    domain_purchase_search_rate_limited:
      "Trop de recherches. Réessayez dans une minute.",
    domain_purchase_retry: "Réessayer",
    domain_purchase_step_choose: "Choisir un nom",
    domain_purchase_step_checkout: "Paiement",
    domain_purchase_step_activate: "Mise en ligne",
    domain_purchase_steps_label: "Étapes de l'achat",
    domain_dns_checked: "Enregistrements vérifiés",
    domain_dns_records_load_failed:
      "Impossible de charger les enregistrements de ce domaine.",
    domain_dns_record_found: "Trouvé",
    domain_dns_record_missing: "Pas encore trouvé",
    domain_dns_check_records: "Vérifier les enregistrements",
    domain_dns_filter_placeholder: "Filtrer les domaines",
    domain_dns_preview_title: "Enregistrements ajoutés par Aster",
    domain_dns_preview_desc:
      "Lorsque vous achetez un domaine, Aster crée ces enregistrements pour que votre messagerie fonctionne tout de suite. Vous pouvez ajouter à côté des enregistrements pour un site web ou d'autres services.",
    domain_dns_preview_mx:
      "Distribue le courrier envoyé à votre domaine dans votre boîte Aster.",
    domain_dns_preview_spf:
      "Indique les serveurs autorisés à envoyer du courrier depuis votre domaine.",
    domain_dns_preview_dkim:
      "Signe vos messages sortants pour que les autres fournisseurs puissent les vérifier.",
    domain_dns_preview_dmarc:
      "Indique aux autres fournisseurs que faire du courrier qui usurpe votre domaine.",
    domain_settings_defaults_title: "Inclus avec chaque domaine",
    domain_settings_registrar: "Bureau d'enregistrement",
    domain_settings_registrar_desc:
      "NameSilo, un bureau d'enregistrement accrédité par l'ICANN. Pour transférer un domaine, contactez le support.",
    domain_settings_payments: "Paiements",
    domain_dns_connect_domain: "Connecter un domaine existant",
    domain_dns_empty_desc:
      "Achetez un domaine ou connectez le vôtre pour gérer ses enregistrements DNS ici.",
    domain_dns_empty_title: "Aucun domaine pour le moment",
    domain_dns_filter_empty: "Aucun domaine ne correspond à votre filtre.",
    domain_dns_connected_desc:
      "Ces domaines utilisent un autre fournisseur DNS. Ajoutez-y ces enregistrements, puis vérifiez-les ici.",
    domain_dns_connected_title: "Domaines connectés",
    domain_dns_status_ready: "Tous les enregistrements sont trouvés",
    domain_dns_status_partial:
      "{{found}} enregistrements trouvés sur {{total}}",
    domain_dns_show_records: "Afficher les enregistrements",
    domain_dns_hide_records: "Masquer les enregistrements",
    domain_dns_expires_soon:
      "Expire le {{date}} et ne sera pas renouvelé automatiquement. Renouvelez-le pour conserver le domaine.",
    domain_purchase_intro_title: "Trouvez votre domaine e-mail",
    domain_purchase_intro_sub:
      "Répondez à deux questions pour voir les domaines disponibles.",
    domain_purchase_intro_name_q:
      "Quel nom voulez-vous ? Votre entreprise, votre projet ou votre propre nom.",
    domain_purchase_intro_name_ph:
      "Saisissez un nom, comme cafeduport ou alexcarter",
    domain_purchase_intro_tld_q: "Une extension préférée ?",
    domain_purchase_intro_cta: "Afficher les domaines disponibles",
    domain_purchase_intro_skip: "Passer et rechercher",
    domain_purchase_intro_replay: "Revoir le démarrage guidé",
    domain_purchase_intro_examples: "Ou partez d'un exemple",
    domain_purchase_intro_tld_title: "Choisissez maintenant une extension",
    domain_purchase_intro_tld_sub:
      "L'extension change le prix et la personnalité de votre adresse. Si vous hésitez, laissez Toutes sélectionné pour voir tout ce qui convient.",
    domain_purchase_results_for: "Résultats pour {{name}}",
    domain_purchase_results_for_sub:
      "Choisissez un domaine. Le paiement prend environ une minute, et votre nouvelle adresse peut recevoir des e-mails dès que vous avez terminé.",
    domain_purchase_change_name: "Changer de nom",
    domain_purchase_purchased_desc:
      "Les domaines achetés via Aster apparaissent ici et fonctionnent automatiquement comme des domaines personnalisés. Choisissez un nom, payez et utilisez-le immédiatement.",
    domain_purchase_filter_price: "Prix maximum",
    domain_purchase_filter_price_any: "Tous les prix",
    domain_purchase_more_suggestions: "Générer plus d'idées",
    domain_purchase_sort_by: "Trier par",
    domain_purchase_results_heading: "Résultats",
    domain_purchase_total_results: "{{count}} résultats au total",
    domain_purchase_total_results_one: "{{count}} résultat au total",
    domain_purchase_save_percent: "Économisez {{percent}} %",
    domain_purchase_cart: "Panier",
    domain_purchase_add_to_cart_short: "Ajouter au panier",
    domain_purchase_cart_empty: "Votre panier est vide",
    domain_purchase_cart_empty_hint:
      "Recherchez un nom et sélectionnez Ajouter au panier.",
    domain_purchase_cart_first_year: "Total de la première année",
    domain_purchase_nav_pricing: "Tarifs",
    domain_purchase_nav_connect: "Connecter un domaine",
    domain_purchase_nav_search: "Rechercher un domaine",
    domain_purchase_pricing_filter: "Filtrer les extensions",
    domain_purchase_pricing_empty:
      "Aucune extension ne correspond à votre recherche.",
    domain_purchase_sample_prices:
      "Exemples de tarifs pour {{name}}. Recherchez votre domaine pour connaître son prix.",
    domain_transfer_in_support:
      "Contacter l’assistance pour transférer un domaine",
    domain_transfer_in_subject: "Transférer un domaine chez Aster",
    domain_purchase_prices_failed:
      "Les tarifs n'ont pas pu être chargés. Réessayez plus tard.",
    domain_purchase_withdrawal_notice:
      "Aster lance l'enregistrement dès que vous payez. Une fois le domaine enregistré, vous ne pouvez plus vous rétracter de la commande ni obtenir de remboursement.",
    domain_purchase_auto_renew_consent:
      "Vous autorisez Aster à débiter {{price}} sur votre carte chaque année lors du renouvellement du domaine. Vous pouvez désactiver le renouvellement automatique dans Mes domaines à tout moment.",
    domain_purchase_cart_aria: "Panier, {{count}} domaines",
    domain_purchase_cart_aria_one: "Panier, {{count}} domaine",
    domain_purchase_add_to_cart: "Ajouter {{domain}} au panier",
    domain_purchase_remove_from_cart: "Retirer {{domain}} du panier",
    domain_purchase_checkout: "Passer au paiement",
    domain_purchase_one_domain: "1 domaine",
    domain_purchase_n_domains: "{{count}} domaines",
    domain_purchase_cart_full:
      "Votre panier peut contenir jusqu'à {{count}} domaines.",
    domain_purchase_search_button: "Rechercher",
    domain_purchase_popular_endings: "Extensions populaires",
    domain_purchase_pricing_heading: "Prix des domaines",
    domain_purchase_col_ending: "Extension",
    domain_purchase_col_register: "Enregistrement",
    domain_purchase_placeholder_tld: "Rechercher un domaine {{tld}}",
    domain_purchase_order_summary: "Récapitulatif de commande",
    domain_purchase_summary_whois: "Confidentialité WHOIS",
    domain_purchase_summary_dns: "Configuration DNS automatique",
    domain_purchase_summary_included: "Inclus",
    domain_purchase_summary_not_available: "Non disponible",
    domain_purchase_total_today: "Total aujourd'hui",
    domain_purchase_secure_checkout: "Paiement sécurisé par Stripe",
    domain_purchase_my_domains: "Mes domaines",
    domain_purchase_nav_group: "Domaines",
    domain_purchase_nav_dns: "Gestion DNS",
    domain_purchase_dns_desc:
      "Modifiez les enregistrements DNS des domaines que vous avez achetés via Aster.",
    domain_purchase_dns_empty_desc:
      "Lorsque vous achetez un domaine, vous pouvez gérer ses enregistrements DNS ici.",
    domain_purchase_settings_renewal_title: "Renouvellement",
    domain_purchase_settings_renewal_desc:
      "Choisissez les domaines qui se renouvellent automatiquement avant leur expiration.",
    domain_purchase_settings_addresses_title: "Adresses et envoi",
    domain_purchase_settings_addresses_desc:
      "Créez des adresses, configurez une adresse fourre-tout et vérifiez l'état DNS dans les paramètres.",
    domain_purchase_orders_error:
      "Vos domaines n'ont pas pu être chargés. Réessayez.",
    domain_purchase_hero_title: "Trouvez un domaine pour vos e-mails",
    domain_purchase_hero_title_accent: "domaine",
    domain_purchase_tld_kind_generic:
      "Extension générique. Tout le monde peut l'enregistrer.",
    domain_purchase_tld_kind_https:
      "Extension générique. Les sites web doivent utiliser HTTPS, et les e-mails fonctionnent normalement.",
    domain_purchase_tld_kind_country_open:
      "Code pays de {{country}}, ouvert à tous dans le monde.",
    domain_purchase_tld_kind_country_local:
      "Code pays de {{country}}. Le registre peut exiger une adresse ou une présence locale.",
    domain_purchase_tld_info_label: "À propos de .{{tld}}",
    domain_purchase_hero_sub:
      "Recherchez un nom, et Aster configure le domaine pour votre messagerie.",
    domain_purchase_buy_action: "Acheter",
    domain_purchase_buy_domain: "Acheter {{domain}}",
    domain_purchase_included_heading:
      "Tout ce qui est inclus avec votre domaine",
    domain_purchase_renew: "Renouveler",
    domain_purchase_manage: "Gérer",
    domain_purchase_manage_description:
      "Vérifiez cet enregistrement et renouvelez-le avant son expiration.",
    domain_purchase_manage_status: "Statut",
    domain_purchase_manage_status_active: "Actif",
    domain_purchase_manage_status_expiring: "Expire bientôt",
    domain_purchase_manage_registered: "Enregistré",
    domain_purchase_manage_expires: "Expire",
    domain_purchase_manage_term: "Durée",
    domain_purchase_manage_paid: "Payé",
    domain_purchase_manage_auto_renew_note:
      "Ce domaine ne se renouvelle pas automatiquement. Pour le conserver, renouvelez-le avant la date d'expiration.",
    domain_purchase_auto_renew_label: "Renouveler automatiquement",
    domain_purchase_auto_renew_hint:
      "Aster débite votre carte une fois par an et vous envoie le prix par e-mail 15 jours avant chaque prélèvement. Vous pouvez désactiver le renouvellement automatique dans Mes domaines à tout moment.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster débite votre carte enregistrée 30 jours avant la date d'expiration et vous envoie le prix par e-mail 15 jours plus tôt.",
    domain_purchase_manage_auto_renew_error:
      "Impossible de modifier le renouvellement automatique. Réessayez.",
    domain_purchase_manage_dns: "Gérer le DNS",
    domain_purchase_manage_support_note:
      "Pour toute question sur la facturation ou un remboursement, contactez l'assistance.",
    domain_purchase_manage_support_subject: "Aide concernant {{domain}}",
    domain_manage_tab_registration: "Enregistrement",
    domain_manage_summary_renews:
      "Actif jusqu'au {{date}}. Renouvellement automatique.",
    domain_manage_summary_expires:
      "Actif jusqu'au {{date}}. Renouvelez-le avant pour le conserver.",
    domain_manage_summary_lapsed: "Expiré le {{date}}.",
    domain_manage_dns_note:
      "Ajoutez des enregistrements pour votre site, vos vérifications et d'autres services. Les modifications prennent généralement effet en moins d'une heure.",
    domain_manage_dns_unavailable:
      "Aster n'héberge pas le DNS de ce domaine. Gérez ses enregistrements là où vous l'avez enregistré.",
    domain_manage_open_mail_setup: "Ouvrir la configuration mail",
    domain_manage_renew_title: "Renouveler maintenant",
    domain_manage_renew_hint:
      "Payez la prochaine période maintenant au lieu d'attendre la date de renouvellement.",
    domain_manage_details_title: "Détails",
    domain_manage_renewal_title: "Renouvellement",
    domain_manage_help_title: "Transfert et assistance",
    domain_manage_support_hint:
      "Écrivez à notre équipe pour la facturation, les transferts ou le DNS de ce domaine.",
    domain_manage_back_to_list: "Retour à Mes domaines",
    domain_manage_missing_title: "Domaine introuvable",
    domain_manage_missing_desc:
      "Ce domaine n'est pas dans votre compte ou n'a pas pu être chargé. Revenez à la liste et réessayez.",
    domain_manage_dns_unavailable_title: "Le DNS n'est pas géré ici",
    domain_transfer_button: "Transférer",
    domain_transfer_title: "Transférer le domaine",
    domain_transfer_hint:
      "Transférez ce domaine vers un autre registraire. Le support envoie le code de transfert dans votre boîte de réception Aster.",
    domain_transfer_message:
      "Pour déplacer {{domain}} vers un autre bureau d'enregistrement, vous avez besoin d'un code de transfert. Lorsque vous continuez, Aster ouvre un e-mail adressé à l'assistance. L'assistance confirme que la demande provient de ce compte, puis envoie le code dans votre boîte de réception Aster. Les transferts prennent généralement 5 à 7 jours après leur lancement auprès du nouveau bureau d'enregistrement.",
    domain_transfer_locked_message:
      "Les bureaux d'enregistrement n'autorisent pas les transferts dans les {{count}} jours suivant l'enregistrement. Vous pourrez demander le transfert de {{domain}} à partir de {{date}}.",
    domain_transfer_confirm: "Écrire à l'assistance",
    domain_transfer_email_subject: "Demande de transfert pour {{domain}}",
    domain_transfer_email_body:
      "Je souhaite transférer {{domain}} vers un autre bureau d'enregistrement. Envoyez le code de transfert à cette adresse.\n\nNuméro de commande : {{order_id}}\nNouveau bureau d'enregistrement :",
    purchased_dns_title: "Enregistrements DNS",
    purchased_dns_lock_frozen:
      "La modification est suspendue pour ce domaine. Contactez l'assistance pour en savoir plus.",
    purchased_dns_lock_payment:
      "La modification est désactivée, car le paiement de ce domaine a été annulé.",
    purchased_dns_lock_lapsed:
      "La modification est désactivée, car ce domaine a expiré. Renouvelez-le pour apporter des modifications.",
    purchased_dns_lock_suspended:
      "La modification est désactivée, car ce domaine est suspendu.",
    purchased_dns_lock_editing_off:
      "Vous pouvez consulter ces enregistrements, mais leur modification n'est pas disponible pour le moment.",
    purchased_dns_no_zone:
      "Aster ne gère pas les enregistrements DNS de ce domaine. Pour les modifier, contactez l'assistance.",
    purchased_dns_unlock_title: "Confirmez votre identité",
    purchased_dns_add: "Ajouter un enregistrement",
    purchased_dns_add_title: "Ajouter un enregistrement",
    purchased_dns_edit_title: "Modifier l'enregistrement",
    purchased_dns_added: "Enregistrement ajouté",
    purchased_dns_updated: "Enregistrement mis à jour",
    purchased_dns_deleted: "Enregistrement supprimé",
    purchased_dns_delete_title: "Supprimer l'enregistrement ?",
    purchased_dns_delete_message:
      "L'enregistrement {{type}} de {{name}} cesse d'être résolu peu après sa suppression.",
    purchased_dns_edit_record: "Modifier l'enregistrement {{type}} de {{name}}",
    purchased_dns_copy_record:
      "Copier la valeur de l'enregistrement {{type}} pour {{name}}",
    purchased_dns_mail_group_tip:
      "Aster gère ces enregistrements pour que votre messagerie continue de fonctionner. Vous ne pouvez pas les modifier ni les supprimer.",
    purchased_dns_empty: "Vous n'avez encore ajouté aucun enregistrement.",
    purchased_dns_limit_reached:
      "Ce domaine a atteint le maximum de {{count}} enregistrements. Supprimez-en un pour en ajouter un autre.",
    purchased_dns_col_type: "Type",
    purchased_dns_col_name: "Nom",
    purchased_dns_col_content: "Contenu",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Actions",
    purchased_dns_host_hint:
      "Utilisez @ pour le domaine lui-même, ou saisissez un sous-domaine comme www.",
    purchased_dns_field_ipv4: "Adresse IPv4",
    purchased_dns_field_ipv6: "Adresse IPv6",
    purchased_dns_field_target: "Cible",
    purchased_dns_field_content: "Contenu",
    purchased_dns_field_mail_server: "Serveur de messagerie",
    purchased_dns_field_caa_value: "Valeur",
    purchased_dns_field_priority: "Priorité",
    purchased_dns_field_weight: "Poids",
    purchased_dns_field_port: "Port",
    purchased_dns_field_flags: "Indicateurs",
    purchased_dns_field_tag: "Balise",
    purchased_dns_ttl_one_hour: "1 heure",
    purchased_dns_ttl_hours: "{{count}} heures",
    purchased_dns_ttl_one_day: "1 jour",
    purchased_dns_ttl_days: "{{count}} jours",
    purchased_dns_error_required: "Remplissez ce champ.",
    purchased_dns_error_host:
      "Saisissez un nom valide. Utilisez des lettres, des chiffres, des tirets et des traits de soulignement, avec 63 caractères maximum par label.",
    purchased_dns_error_protected_host:
      "Ce nom est réservé aux enregistrements Aster Mail.",
    purchased_dns_error_apex_mx:
      "Les enregistrements de messagerie du domaine lui-même sont gérés par Aster. Ajoutez plutôt les enregistrements MX sur un sous-domaine.",
    purchased_dns_error_apex_cname:
      "Un enregistrement CNAME ne peut pas utiliser le domaine lui-même. Utilisez plutôt un enregistrement A ou AAAA.",
    purchased_dns_error_apex_spf:
      "Aster publie déjà un enregistrement SPF pour ce domaine, et un domaine ne peut en avoir qu'un seul.",
    purchased_dns_error_value: "Vérifiez la valeur et réessayez.",
    purchased_dns_error_ip: "Saisissez une adresse IP valide.",
    purchased_dns_error_ipv4:
      "Saisissez une adresse IPv4 valide, comme 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Saisissez une adresse IPv6 valide, comme 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Saisissez une adresse IP publique. Les adresses privées, locales et réservées ne sont pas accessibles depuis Internet.",
    purchased_dns_error_target:
      "Saisissez un nom d'hôte valide, comme example.com.",
    purchased_dns_error_cname_self:
      "Un enregistrement CNAME ne peut pas pointer vers son propre nom.",
    purchased_dns_error_cname_conflict:
      "Un nom doté d'un enregistrement CNAME ne peut pas avoir d'autres enregistrements. Supprimez d'abord les autres enregistrements, ou choisissez un autre nom.",
    purchased_dns_error_txt_length:
      "Le contenu TXT peut comporter jusqu'à 2 048 caractères.",
    purchased_dns_error_txt_chars:
      "Le contenu TXT ne peut contenir que des caractères imprimables standard, sans guillemets ni barres obliques inversées.",
    purchased_dns_error_ttl: "Choisissez un TTL dans la liste.",
    purchased_dns_error_priority:
      "Saisissez une priorité comprise entre 0 et 65535.",
    purchased_dns_error_weight: "Saisissez un poids compris entre 0 et 65535.",
    purchased_dns_error_port: "Saisissez un port compris entre 1 et 65535.",
    purchased_dns_error_srv_host:
      "Un nom SRV commence par le service et le protocole, comme _sip._tcp.",
    purchased_dns_error_caa_flags: "Choisissez 0 ou 128 pour les indicateurs.",
    purchased_dns_error_caa_tag:
      "Choisissez issue, issuewild ou iodef pour la balise.",
    purchased_dns_error_caa_value:
      "Saisissez une valeur de 255 caractères maximum, sans guillemets ni barres obliques inversées.",
    purchased_dns_error_duplicate: "Cet enregistrement existe déjà.",
    purchased_dns_error_too_many:
      "Ce domaine a atteint le nombre maximal d'enregistrements. Supprimez-en un pour en ajouter un autre.",
    purchased_dns_error_protected_record:
      "Aster gère cet enregistrement, vous ne pouvez donc pas le modifier.",
    purchased_dns_error_type_change:
      "Vous ne pouvez pas modifier le type d'un enregistrement. Supprimez-le et ajoutez plutôt un nouvel enregistrement.",
    purchased_dns_error_locked:
      "La modification est désactivée pour ce domaine.",
    purchased_dns_error_busy: "Le bureau d'enregistrement est occupé.",
    purchased_dns_error_not_found: "Cet enregistrement n'existe plus.",
    purchased_dns_error_rate_limited:
      "Vous effectuez des modifications trop rapidement.",
    purchased_dns_error_retry_in:
      "{{message}} Réessayez dans {{count}} secondes.",
    purchased_dns_error_retry_in_one:
      "{{message}} Réessayez dans {{count}} seconde.",
    purchased_dns_ttl_seconds: "{{count}} secondes",
    purchased_dns_filter_placeholder: "Filtrer les enregistrements",
    purchased_dns_filter_no_results:
      "Aucun enregistrement ne correspond à votre filtre.",
    purchased_dns_keep_editing: "Continuer la modification",
    purchased_dns_error_unlock_failed:
      "Impossible d'activer la modification. Réessayez.",
    purchased_dns_error_generic:
      "Impossible d'enregistrer votre modification. Réessayez.",
    purchased_dns_load_failed:
      "Impossible de charger les enregistrements DNS. Réessayez.",
    purchased_dns_records_count: "{{count}} enregistrements",
    purchased_dns_records_filtered: "{{shown}} sur {{count}}",
    purchased_dns_records_count_one: "{{count}} enregistrement",
    purchased_dns_managed: "Géré par Aster Mail",
    domain_purchase_exact_match: "Correspondance exacte",
    domain_purchase_included_with: "Inclus :",
    domain_purchase_done_next: "Plus d'options",
    domain_purchase_done_eyebrow: "Achat terminé",
    domain_purchase_done_renews: "Enregistré jusqu'au {{date}}",
    domain_purchase_done_address_hint:
      "Envoyez et recevez des e-mails à vous@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Faites pointer votre domaine vers un site web ou ajoutez d'autres enregistrements.",
    domain_purchase_done_registration: "Voir l'enregistrement",
    domain_purchase_done_registration_hint:
      "Consultez le renouvellement, le renouvellement automatique et les options de transfert.",
    purchased_dns_unlock_description:
      "Pour enregistrer les modifications de vos enregistrements DNS, confirmez votre identité. Elle ne vous sera plus demandée pendant 15 minutes.",
    domain_purchase_filter_all: "Tous",
    domain_purchase_filter_available: "Disponibles",
    domain_purchase_filter_taken: "Pris",
    domain_purchase_sort_label: "Trier",
    domain_purchase_sort_relevance: "Pertinence",
    domain_purchase_sort_price_low: "Prix : croissant",
    domain_purchase_sort_price_high: "Prix : décroissant",
    domain_purchase_sort_az: "Nom : de A à Z",
    domain_purchase_sort_discount: "Meilleure remise",
    domain_purchase_show_more: "Afficher plus de résultats",
    domain_purchase_results_count: "{{count}} résultats",
    domain_purchase_discount_tooltip:
      "Prix promotionnel de première année de notre registrar. Ensuite, renouvellement à {{price}} par an.",
    domain_purchase_purchased_info:
      "Voici les domaines que vous avez achetés via Aster. Nous les enregistrons pour vous avec la confidentialité WHOIS lorsque le registre l'autorise, configurons automatiquement tout le DNS du courrier, et vous pouvez y créer des adresses immédiatement. Chaque domaine n'est renouvelé qu'avec votre accord. Si vous souhaitez plus tard déplacer un domaine vers un autre registrar, notre support s'occupe du transfert. L'ICANN verrouille les nouvelles inscriptions pendant leurs 60 premiers jours.",
    domain_purchase_dont_have: "Pas de domaine ? Achetez-en un ici.",
    domain_purchase_sort_price: "Prix le plus bas",
    domain_purchase_leave_title: "Quitter Aster Mail ?",
    domain_purchase_leave_message:
      "Ce lien ouvre {{host}} dans un nouvel onglet.",
    domain_purchase_purchased_label: "Domaines achetés",
    domain_purchase_purchased_empty: "Aucun domaine acheté pour l'instant",
    domain_purchase_renewal_empty_desc:
      "Après l'achat d'un domaine, vous pouvez activer ici le renouvellement automatique pour qu'il n'expire jamais.",
    domain_purchase_purchased_expires: "Expire le {{date}}",
    domain_purchase_purchased_in_progress: "Configuration en cours...",
    domain_purchase_purchased_awaiting: "En attente de paiement",
    domain_purchase_awaiting_note:
      "Nous n'avons pas encore reçu votre paiement. Terminez le paiement pour finaliser votre commande, ou fermez cette fenêtre et payez plus tard depuis Domaines achetés.",
    domain_purchase_done_warmup:
      "Le DNS de votre domaine peut mettre jusqu'à une heure à se propager sur internet, et les grands fournisseurs de messagerie traitent d'abord les nouveaux domaines avec prudence. La délivrabilité s'améliore à mesure que votre domaine se construit un historique.",
    domain_purchase_create_first_address: "Créez votre première adresse",
    domain_purchase_progress_note:
      "Nous préparons {{domain}}. Cela prend généralement environ une minute.",
    domain_purchase_complete_cta: "Finaliser l'achat",
    domain_purchase_open_checkout: "Rouvrir le paiement",
    domain_purchase_cancel_payment_title: "Annuler ce paiement ?",
    domain_purchase_cancel_payment_message:
      "Voulez-vous vraiment annuler ce paiement pour le domaine personnalisé ?",
    domain_purchase_cancel_payment_confirm: "Annuler le paiement",
    domain_purchase_cancel_payment_keep: "Conserver le paiement",
    domain_purchase_purchased_lapsed: "Expiré - racheter",
    domain_purchase_error_paused:
      "Les achats de domaines sont en pause quelques minutes. Réessayez dans un instant.",
    domain_purchase_error_not_allowed:
      "Ce domaine n'est pas disponible sur votre compte pour le moment. Essayez un autre nom ou contactez le support.",
    domain_purchase_order_expired:
      "Cette commande a expiré avant d'être payée. Lancez un nouvel achat pour obtenir le domaine.",
    domain_purchase_order_lapsed:
      "Ce domaine a atteint sa date d'expiration et n'est plus actif. Rachetez-le pour le récupérer.",
    domain_purchase_terms_notice:
      "Aster enregistre le domaine en votre nom via notre registrar partenaire, et le prix de renouvellement est toujours affiché avant le paiement. Si vous laissez un jour un domaine expirer, le registrar peut facturer des frais de récupération pour le restaurer.",
    domain_purchase_terms_aster: "Conditions d'utilisation d'Aster",
    domain_purchase_terms_registrar: "Conditions générales de NameSilo",
    domain_purchase_terms_icann:
      "Droits et responsabilités des titulaires ICANN",
    domain_purchase_detail_privacy_title: "Privé par défaut",
    domain_purchase_detail_public_whois_title: "Fiche WHOIS publique",
    domain_purchase_whois_public_notice:
      "Le registre .{{tld}} n'autorise pas la confidentialité WHOIS. Aster enregistre le domaine avec les coordonnées de l'entreprise, vos informations personnelles ne sont donc pas publiées.",
    domain_purchase_detail_setup_title: "Zéro configuration",
    domain_purchase_detail_instant_title: "Prêt en quelques secondes",
    domain_purchase_detail_ownership_title: "Il vous appartient",
    allowlist_popup_description:
      "Les e-mails de cet expéditeur ou domaine ne seront jamais marqués comme indésirables et arriveront toujours dans votre boîte de réception.",
    block_sender_popup_description:
      "Les e-mails de cet expéditeur seront automatiquement filtrés de votre boîte de réception.",
    show_badges_in_signature_description:
      "Afficher vos badges dans la zone de signature des e-mails sortants.",
    import_oauth_description:
      "Connectez un compte pour importer tous ses messages, y compris les messages archivés, les messages envoyés et les libellés. Gmail se connecte avec un mot de passe d’application, et Outlook avec la connexion à votre compte. L’import d’une grande boîte aux lettres peut prendre quelques jours.",
    import_manual_step_1:
      "Exportez vos e-mails depuis votre fournisseur actuel au format MBOX, EML ou PST",
    import_manual_step_2:
      "Pour Gmail, utilisez Google Takeout. Pour Outlook, exportez en PST ou MBOX",
    import_manual_step_3:
      "Sélectionnez votre fournisseur ci-dessus et cliquez sur « Manuel » pour téléverser vos fichiers",
    import_manual_step_4:
      "Vos e-mails sont chiffrés sur votre appareil avant d'être stockés",
    vacation_reply_locked:
      "Les réponses d'absence vous permettent d'envoyer des réponses automatiques lorsque vous êtes absent",
    catch_all_locked:
      "Le fourre-tout reçoit les e-mails envoyés à n'importe quelle adresse de votre domaine",
    auto_forward_locked:
      "Transférer automatiquement les e-mails entrants vers une autre adresse",
    subscription_manager_locked:
      "Gérez vos abonnements aux newsletters et désabonnez-vous en masse",
    quiet_hours_locked:
      "Coupez les notifications pendant les heures de votre choix.",
    folder_lock_locked:
      "Protégez les dossiers sensibles avec un mot de passe supplémentaire",
    key_rotation_locked:
      "Définissez des intervalles personnalisés pour la rotation automatique des clés de chiffrement",
    receipt_tracking_locked:
      "Extraire automatiquement les détails d'achat des e-mails de reçus",
    add_security_key: "Ajouter une clé de sécurité",
    addon_limit_one_active:
      "Un seul module complémentaire peut être actif à la fois.",
    alias_local_part_placeholder: "alias",
    allowlist_tab: "Autorisés",
    attachments_suffix: "pièce(s) jointe(s)",
    auto_delete_spam_description:
      "Supprimer automatiquement les spams après 30 jours.",
    auto_forward_tab_label: "Transfert automatique",
    billing_postal: "Code postal de facturation",
    billing_postal_placeholder: "Code postal",
    trusted_image_domains_label: "Domaines d'images approuvés",
    trusted_image_domains_description:
      "Les images se chargent automatiquement dans les e-mails vérifiés de ces domaines.",
    trusted_image_domains_empty:
      "Vous n'avez approuvé aucun domaine. Pour en ajouter un, ouvrez un e-mail dont les images sont masquées.",
    trusted_image_domains_full:
      "Vous pouvez approuver jusqu'à {{max}} domaines. Pour en ajouter un autre, supprimez-en un dans les paramètres.",
    trusted_image_domains_remove: "Supprimer {{domain}}",
    block_remote_css_description:
      "Empêcher le chargement de feuilles de style externes.",
    block_remote_css_label: "Bloquer les CSS distants",
    strip_exif_on_compose_label: "Supprimer les métadonnées des images",
    strip_exif_on_compose_description:
      "Supprimer les métadonnées EXIF et autres des images avant l'envoi pour protéger votre emplacement et les informations de votre appareil",
    error_reports_title: "Rapports d'erreur",
    send_error_reports_label: "Envoyer les rapports d'erreur",
    send_error_reports_description:
      "Lorsqu'un problème survient, Aster Mail envoie un court rapport avec un code d'erreur, le nom de la fonctionnalité, la section de l'application où vous étiez, la version de l'application et votre plateforme. Les rapports n'incluent jamais vos messages, contacts, adresses e-mail ou mots de passe.",
    account_protection_title: "Protection du compte",
    account_protection_weak: "Faible",
    account_protection_fair: "Passable",
    account_protection_partial: "Partielle",
    account_protection_strong: "Forte",
    account_protection_hint_weak:
      "Votre compte est à risque. Activez plus d'options de protection maintenant.",
    account_protection_hint_fair:
      "Votre compte a besoin de plus de protection.",
    account_protection_hint_partial:
      "Activez plus d'options pour une protection renforcée.",
    account_protection_hint_strong: "Votre compte est bien protégé.",
    account_security_percent_title:
      "La sécurité de votre compte est de {{percent}} %",
    account_security_review_subtitle:
      "Vérifiez régulièrement vos paramètres de sécurité et mettez à jour votre mot de passe.",
    account_security_dismiss: "Ignorer",
    account_security_review_cta: "Vérifier la sécurité",
    account_security_dont_show_again: "Ne plus afficher",
    account_security_hide_title: "Masquer le score de sécurité ?",
    account_security_hide_message:
      "Le score de sécurité n'apparaîtra plus dans vos paramètres de sécurité.",
    protection_breakdown_title: "Détail de la protection",
    protection_turned_on: "{{name}} : activé.",
    security_center_recommended: "Actions recommandées",
    security_center_protected: "Protégé",
    security_center_all_clear: "Toutes les protections sont activées.",
    security_center_met_of_total: "{{met}} protections sur {{total}} activées",
    security_center_account: "Votre compte",
    security_center_protection_score: "Score de protection",
    security_center_encryption_title: "Chiffrement de bout en bout",
    security_center_encryption_detail:
      "Vos e-mails, contacts et fichiers sont chiffrés sur votre appareil avant d'atteindre Aster.",
    security_center_identity_key: "Clé d'identité",
    criterion_two_factor: "Authentification à deux facteurs",
    criterion_recovery_email: "E-mail de récupération vérifié",
    criterion_auto_lock: "Verrouillage automatique",
    criterion_login_alerts: "Alertes de connexion",
    criterion_forward_secrecy: "Confidentialité persistante",
    action_recommended: "Action recommandée",
    two_step_verification_enabled_description:
      "Votre compte nécessite un code de vérification en plus de votre mot de passe.",
    two_step_verification_security_key_description:
      "Activée avec une clé de sécurité ou une clé d’accès. Vous confirmez chaque connexion avec votre clé en plus de votre mot de passe.",
    two_step_verification_both_description:
      "Activée avec une app d’authentification et une clé de sécurité. Vous confirmez chaque connexion avec un code ou votre clé en plus de votre mot de passe.",
    two_step_verification_recommendation:
      "Activez la vérification en deux étapes pour protéger votre compte même si votre mot de passe est volé.",
    no_passkeys_recommendation:
      "Ajoutez une clé d'accès pour une connexion plus rapide et plus sécurisée grâce à la biométrie ou au code PIN de votre appareil.",
    password_weak_recommendation:
      "Votre mot de passe pourrait être plus fort. Envisagez de le remplacer par un mot de passe plus long et plus unique.",
    login_alerts_off_recommendation:
      "Activez les alertes de connexion pour être averti chaque fois qu'un nouvel appareil se connecte à votre compte.",
    block_remote_fonts_description:
      "Empêcher le chargement de polices externes.",
    block_remote_fonts_label: "Bloquer les polices distantes",
    block_remote_images_description:
      "Empêcher le chargement d'images externes.",
    block_remote_images_label: "Bloquer les images distantes",
    block_spy_pixels: "Bloquer les pixels espions",
    block_spy_pixels_description:
      "Empêcher le suivi par pixel caché dans les e-mails.",
    block_tracking_links: "Nettoyer les liens de suivi",
    block_tracking_links_description:
      "Nettoyer les paramètres de suivi des liens.",
    blocked_tab: "Bloqués",
    browser_on_os: "{{browser}} sur {{os}}",
    card_cvc: "CVC",
    card_expiry: "Date d'expiration",
    card_number: "Numéro de carte",
    cardholder_name: "Nom du titulaire",
    cardholder_name_placeholder: "Prénom Nom",
    cashapp_redirect_notice:
      "Vous allez être redirigé vers Cash App pour approuver ce paiement. Revenez ici une fois le paiement approuvé pour terminer.",
    catch_all_disabled: "Attrape-tout désactivé",
    catch_all_enabled_toast: "Attrape-tout activé",
    checkout_billing_email: "E-mail de facturation",
    checkout_billing_postal: "Code postal de facturation",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "Date d'expiration",
    checkout_card_number: "Numéro de carte",
    checkout_cardholder_name: "Nom du titulaire",
    checkout_iban: "IBAN",
    checkout_method_card: "Carte bancaire",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Cryptomonnaie",
    checkout_method_sepa: "Virement SEPA",
    checkout_method_wallet: "Portefeuille numérique",
    checkout_pay_now: "Payer maintenant",
    composing_and_replies: "Rédaction et réponses",
    confirm_remove_key: "Supprimer cette clé de sécurité ?",
    connect_modal_description:
      "Connectez-vous à {{ provider }} pour importer vos e-mails dans Aster. Les serveurs d'Aster téléchargent vos messages depuis {{ provider }} et les chiffrent avant de les enregistrer.",
    connect_modal_privacy_note:
      "Aster demande uniquement l'accès nécessaire pour importer votre boîte de réception, et n'analyse ni ne vend jamais vos messages.",
    connect_modal_title: "Connecter {{ provider }} à Aster",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Se connecter avec Google",
    connect_sign_in_microsoft: "Se connecter avec Microsoft",
    connect_sign_in_yahoo: "Se connecter avec Yahoo",
    connected_accounts_no_new_emails: "Aucun nouvel e-mail",
    conversation_order: "Ordre des conversations",
    conversation_order_description:
      "Choisissez comment les messages sont triés dans les conversations.",
    credit_task_earned: "Gagné",
    credit_task_ios_hint_coming: "Bientôt disponible",
    credit_task_ios_title: "Installer sur iOS",
    credit_task_refer_cta: "Parrainer",
    credit_task_refer_hint:
      "Gagnez un pourcentage de chaque paiement de votre ami une fois qu'il s'abonne.",
    credit_task_refer_title: "Parrainer un ami",
    credit_type_install_android: "Installation Android",
    credit_type_install_desktop: "Installation sur ordinateur",
    credit_type_install_ios: "Installation iOS",
    credit_type_refunded: "Remboursé",
    credit_type_spent: "Dépensé",
    credit_type_clawback: "Reprise",
    credit_type_admin_removal: "Suppression",
    credit_type_crypto_overpayment: "Trop-perçu",
    credit_type_crypto_overpayment_reversal: "Annulation du trop-perçu",
    credit_type_prepaid_switch_residual: "Changement de forfait",
    credit_type_prepaid_switch_residual_reversal: "Annulation du changement",
    credits_balance_label: "Solde de crédits",
    credits_balance_note:
      "Les crédits sont appliqués lors de votre prochain renouvellement.",
    credits_shop_plans: "Voir les forfaits",
    credits_subtitle: "Gagnez des crédits en parrainant des amis.",
    credits_title: "Crédits",
    crypto_cancelled_toast: "Paiement en crypto annulé",
    crypto_modal_confirm: "Confirmer le paiement",
    crypto_price_unavailable:
      "Le tarif en crypto n'est pas disponible pour cette offre. Contactez le support.",
    crypto_charged_in_usd: "Facturé en USD.",
    crypto_native_continue: "Continuer",
    crypto_native_choose_method: "Choisissez votre mode de paiement",
    crypto_native_loading_coins: "Chargement des options de paiement...",
    crypto_native_on_chain: "sur {{chain}}",
    crypto_native_recommended: "Recommandé",
    crypto_native_resume_selected: "Sélectionné",
    crypto_native_status_underpaid: "Partiellement payé",
    crypto_native_what_happens: "Progression du paiement",
    crypto_native_stripe_option: "Payer en stablecoin",
    crypto_native_stripe_desc:
      "USDC et autres stablecoins via notre prestataire de paiement",
    crypto_native_too_many_open:
      "Vous avez trop de factures crypto en cours. Terminez-en une ou annulez-la d'abord.",
    crypto_native_daily_limit:
      "Vous avez créé trop de factures crypto aujourd'hui. Réessayez plus tard.",
    crypto_native_invoice_title: "Payer en {{coin}}",
    crypto_native_awaiting_body:
      "Envoyez le montant exact à l'adresse ci-dessous. Cette page se mettra à jour automatiquement.",
    crypto_native_received_title: "Paiement reçu",
    crypto_native_received_body:
      "Le montant total a été reçu et est en cours de traitement. Aucun paiement supplémentaire n'est nécessaire.",
    crypto_native_send_exactly: "Envoyez exactement",
    crypto_native_send_remaining: "Envoyez le montant restant",
    crypto_native_to_address: "À cette adresse",
    crypto_native_open_wallet: "Ouvrir dans le portefeuille",
    crypto_native_status_processing: "Traitement en cours",
    crypto_native_hint_processing:
      "Ce paiement est en cours de traitement. Cette page se met à jour toute seule, vous n'avez rien à faire.",
    crypto_native_copy_invoice_ref: "Copier la référence de la facture",
    crypto_native_no_wallet_handler:
      "Aucune application de portefeuille ne s'est ouverte. Copiez l'adresse et collez-la dans votre portefeuille.",
    crypto_native_copied: "Copié dans le presse-papiers",
    crypto_native_network_warning:
      "N'envoyez que des {{coin}} sur le réseau {{chain}}. Envoyer un autre actif ou utiliser un autre réseau entraînera la perte des fonds.",
    crypto_native_usd_value_label: "Montant dû",
    crypto_native_usd_total_label: "Total de la facture",
    crypto_native_rate_locked:
      "Votre taux est bloqué jusqu'à l'expiration de cette facture.",
    crypto_native_expires_in: "Expire dans {{time}}",
    crypto_native_status_awaiting: "En attente du paiement",
    crypto_native_status_detected: "Paiement détecté",
    crypto_native_status_confirming: "Confirmation ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Confirmation",
    crypto_native_status_credited: "Paiement reçu",
    crypto_native_underpaid_body:
      "Nous avons reçu {{received}} sur {{expected}} {{coin}}. Envoyez les {{remaining}} {{coin}} restants à la même adresse pour finaliser cette facture.",
    crypto_native_manual_review: "En cours d'examen",
    crypto_native_manual_review_body:
      "Votre paiement nécessite une vérification manuelle. Nous créditerons votre compte sous peu.",
    crypto_native_transaction: "Transaction",
    crypto_native_refund_notice:
      "Si vous envoyez plus que le montant dû, le surplus est versé sur le solde de votre compte Aster en dollars américains.",
    crypto_native_cancel_invoice: "Annuler cette facture",
    crypto_native_cancel_failed:
      "Impossible d'annuler cette facture. Réessayez.",
    crypto_native_cancel_has_payment:
      "Un paiement a déjà été reçu pour cette facture, elle ne peut donc plus être annulée.",
    crypto_native_paid_title: "Paiement effectué",
    crypto_native_paid_body: "Votre offre est maintenant active. Merci.",
    crypto_native_paid_body_addon:
      "Votre option de stockage est maintenant active. Merci.",
    crypto_native_go_to_inbox: "Aller à la boîte de réception",
    crypto_native_view_billing: "Retour à la facturation",
    crypto_native_invoice_cancelled: "Facture annulée",
    crypto_native_expired_title: "Cette facture a expiré",
    crypto_native_expired_body:
      "Les taux évoluent, cette fenêtre de paiement est donc close. Lancez un nouveau paiement pour continuer.",
    crypto_native_cancelled_body:
      "Ce paiement a été annulé. Rien n'a été débité. Vous pouvez lancer un nouveau paiement quand vous le souhaitez.",
    crypto_native_start_new_payment: "Lancer un nouveau paiement",
    crypto_native_check_now: "Vérifier maintenant",
    crypto_native_checking: "Vérification",
    crypto_native_check_no_change:
      "Nous n'avons pas encore vu votre paiement, mais nous continuons à surveiller.",
    crypto_native_check_updated: "Statut du paiement mis à jour : {{status}}",
    crypto_native_check_failed:
      "Impossible de joindre le réseau. Votre paiement n'est pas affecté. Réessayez dans un instant.",
    crypto_native_last_checked: "Dernière vérification à {{time}}",
    crypto_native_copy_amount: "Copier le montant",
    crypto_native_copy_address: "Copier l'adresse",
    crypto_native_verify_address:
      "Avant d'envoyer, comparez l'adresse affichée dans votre portefeuille avec celle indiquée ici. Seule cette adresse est surveillée pour votre commande.",
    crypto_native_fee_headroom:
      "Si votre portefeuille prélève les frais de réseau sur le montant saisi, ajoutez un peu plus pour que le montant complet arrive.",
    crypto_native_network_only:
      "Envoyez uniquement des {{coin}} sur le réseau {{chain}}",
    crypto_native_tip_unrecoverable:
      "Les fonds envoyés sur un autre réseau sont irrécupérables.",
    crypto_native_tip_check_address:
      "Vérifiez l'adresse dans votre portefeuille avant l'envoi.",
    crypto_native_tip_fee:
      "Si votre portefeuille déduit les frais du montant, envoyez un peu plus.",
    crypto_native_expired_do_not_send:
      "N'envoyez rien à l'adresse de cette facture. Les fonds envoyés maintenant devront faire l'objet d'une vérification manuelle avant d'être crédités.",
    crypto_native_not_found: "Nous n'avons pas trouvé cette facture",
    crypto_native_unavailable: "Impossible de charger le paiement",
    crypto_native_unavailable_body:
      "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez. Votre paiement n'est pas affecté.",
    crypto_native_pending_banner:
      "Vous avez un paiement en cryptomonnaie en cours",
    crypto_native_pending_banner_action: "Reprendre le paiement",
    crypto_native_pending_banner_multi:
      "Vous avez {{count}} paiements en cryptomonnaie en cours",
    crypto_native_back_hint:
      "Cette facture est toujours ouverte. Vous pouvez la reprendre depuis Facturation à tout moment.",
    crypto_native_scan_hint: "Scannez avec votre application de portefeuille",
    crypto_native_scan_hint_address_only:
      "Scannez avec votre application de portefeuille, puis saisissez {{amount}} manuellement",
    crypto_native_network_label: "Réseau",
    crypto_native_confirmations_label: "Confirmations",
    crypto_native_confirmations_value: "{{current}} sur {{required}}",
    crypto_native_received_label: "Reçu jusqu'ici",
    crypto_native_invoice_ref_label: "Facture",
    crypto_native_paying_with_label: "Paiement en",
    crypto_native_cancel_confirm_title: "Annuler cette facture ?",
    crypto_native_cancel_confirm_body:
      "L'adresse de paiement ne sera plus surveillée. N'y envoyez pas de fonds après l'annulation. Vous pouvez démarrer un nouveau paiement à tout moment.",
    crypto_native_hint_awaiting:
      "Nous surveillons le réseau automatiquement pour votre transaction.",
    crypto_native_hint_detected:
      "Votre transaction a atteint le réseau et attend d'être incluse dans un bloc.",
    crypto_native_hint_confirming:
      "En attente des confirmations du réseau. Votre offre s'active dès qu'elles sont terminées.",
    crypto_native_hint_confirming_addon:
      "En attente des confirmations du réseau. Votre option de stockage s’active dès qu’elles sont terminées.",
    crypto_native_hint_credited: "Confirmé. Votre offre est active.",
    crypto_native_hint_credited_addon:
      "Confirmé. Votre option de stockage est active.",
    crypto_native_time_remaining: "Temps restant",
    crypto_native_expiring_soon:
      "Moins de 5 minutes restantes. Si ce délai expire avant l'arrivée de votre paiement, vous pouvez en démarrer un nouveau au taux actuel.",
    crypto_native_hint_underpaid:
      "Envoyez le montant restant indiqué ci-dessus à la même adresse pour finaliser ce paiement.",
    crypto_native_hint_manual_review:
      "Notre équipe examine ce paiement. Aucune action de votre part n'est nécessaire.",
    crypto_native_connection_lost:
      "Connexion perdue. Nouvelle tentative automatique.",
    crypto_native_coins_unavailable:
      "Impossible de charger les options de paiement en cryptomonnaie.",
    crypto_native_copy_tx_hash: "Copier le hash de la transaction",
    crypto_native_expiry_progress:
      "Temps restant avant l'expiration de cette facture",
    crypto_native_confirmations_progress: "Confirmations réseau",
    crypto_modal_price: "Montant : {{amount}}",
    crypto_summary_plan: "Offre",
    crypto_summary_addon: "Option",
    crypto_summary_length: "Durée",
    crypto_modal_title: "Paiement en cryptomonnaie",
    crypto_no_renew_notice: "Ce forfait ne se renouvelle pas automatiquement.",
    special_offer_crypto_one_payment:
      "La réduction de {{percent}} % s'applique uniquement à ce paiement. Les paiements en cryptomonnaie suivants sont au prix normal. Pour en profiter pendant un an, choisissez 12 mois.",
    crypto_paid_until: "Payé jusqu'au {{date}} (crypto)",
    card_declined_title: "Votre dernier paiement par carte n'a pas abouti",
    card_declined_insufficient_funds:
      "Votre banque a refusé le paiement, car le compte n'avait pas assez de fonds. Essayez une autre carte ou payez en crypto ci-dessous.",
    card_declined_expired_card:
      "Votre carte a expiré. Utilisez une carte dont la date d'expiration est valide ou payez en crypto ci-dessous.",
    card_declined_card_details:
      "Une des informations de la carte ne correspond pas. Vérifiez le numéro, la date d'expiration et le code de sécurité, ou payez en crypto ci-dessous.",
    card_declined_card_not_supported:
      "Votre banque ne prend pas en charge ce paiement. Beaucoup de cartes prépayées ne peuvent pas servir à un abonnement. Essayez une carte de débit ou de crédit, ou payez en crypto ci-dessous.",
    card_declined_contact_bank:
      "Votre banque a refusé le paiement sans nous en donner la raison. Contactez votre banque ou payez en crypto ci-dessous.",
    card_declined_authentication_required:
      "Votre banque vous a demandé d'approuver le paiement, et il n'a pas été approuvé. Réessayez et approuvez-le lorsque votre banque le demande, ou payez en crypto ci-dessous.",
    card_declined_try_again:
      "Votre banque n'a pas pu traiter le paiement à ce moment-là. Attendez quelques minutes et réessayez, ou payez en crypto ci-dessous.",
    card_declined_limit_exceeded:
      "Le paiement a dépassé le plafond de dépenses de votre carte. Demandez à votre banque d'augmenter le plafond, utilisez une autre carte ou payez en crypto ci-dessous.",
    checkout_decline_insufficient_funds:
      "Votre banque a refusé le paiement car le compte n'est pas suffisamment approvisionné. Aucun montant n'a été débité. Essayez une autre carte ou un autre moyen de paiement.",
    checkout_decline_expired_card:
      "Cette carte a expiré. Aucun montant n'a été débité. Saisissez une carte valide ou choisissez un autre moyen de paiement.",
    checkout_decline_card_details:
      "Certaines informations de la carte ne correspondent pas à celles de votre banque. Vérifiez le numéro, la date d'expiration, le code de sécurité et le code postal, puis réessayez.",
    checkout_decline_card_not_supported:
      "Votre banque n'autorise pas cette carte pour les abonnements, et de nombreuses cartes prépayées ne sont pas prises en charge. Aucun montant n'a été débité. Essayez une carte de débit ou de crédit, ou un autre moyen de paiement.",
    checkout_decline_contact_bank:
      "Votre banque a refusé le paiement. Aucun montant n'a été débité. Essayez une autre carte ou un autre moyen de paiement, ou demandez à votre banque d'autoriser le paiement, puis réessayez.",
    checkout_decline_try_again:
      "Votre banque n'a pas pu traiter le paiement pour le moment. Aucun montant n'a été débité. Patientez un instant, puis réessayez.",
    checkout_decline_limit_exceeded:
      "Ce paiement dépasse le plafond de dépenses de votre carte. Aucun montant n'a été débité. Demandez à votre banque d'augmenter le plafond, ou essayez une autre carte ou un autre moyen de paiement.",
    checkout_decline_switch_card: "Payer plutôt par carte",
    checkout_decline_switch_wallet: "Payer plutôt avec Apple Pay ou Google Pay",
    checkout_decline_switch_cashapp: "Payer plutôt avec Cash App",
    checkout_decline_switch_crypto: "Payer plutôt en crypto",
    checkout_too_many_attempts:
      "Votre banque a refusé plusieurs tentatives, les paiements sont donc suspendus pour ce paiement. Aucun montant n'a été débité. Fermez le paiement et réessayez plus tard, ou payez en crypto.",
    crypto_pay_button: "Payer avec de la crypto",
    crypto_pay_now: "Payer maintenant en crypto",
    crypto_renew_link: "Renouveler",
    crypto_select_term:
      "Sélectionnez une durée. Vous êtes débité une seule fois en USDC et votre forfait reste actif jusqu'à la fin de la durée. Aucun renouvellement automatique.",
    crypto_success_toast: "Paiement en crypto confirmé",
    crypto_term_12mo: "12 mois",
    crypto_term_1mo: "1 mois",
    crypto_term_24mo: "24 mois",
    crypto_term_3mo: "3 mois",
    crypto_term_6mo: "6 mois",
    custom_domains_suffix: "domaine(s) personnalisé(s)",
    delete_domain_cooldown:
      "Après avoir supprimé ce domaine, vous ne pourrez pas l'ajouter à nouveau pendant 30 jours.",
    delete_domain_title: "Supprimer {{domain}} ?",
    delete_domain_warning:
      "Toutes les adresses de ce domaine cessent de recevoir des e-mails dès que vous le supprimez. Cette action est irréversible.",
    desktop_bridge_description_short:
      "Téléchargez Aster Bridge pour votre ordinateur.",
    desktop_bridge_description:
      "Utilisez Aster avec Thunderbird, Apple Mail, Outlook ou tout client IMAP/JMAP. Aster Bridge s'exécute sur votre ordinateur, y déchiffre vos e-mails et les transmet à votre client de messagerie.",
    desktop_bridge_install_hint:
      "Aster Bridge doit être installé et en cours d'exécution. Téléchargez-le depuis Paramètres > Importer et exporter > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge ne s'est pas ouvert. Vérifiez qu'il est installé et en cours d'exécution, ou téléchargez-le depuis Paramètres > Importer et exporter > Bridge.",
    desktop_bridge_opening: "Ouverture d'Aster Bridge...",
    desktop_bridge_set_up: "Configurer {{ client }}",
    bridge: "Bridge",
    bridge_description:
      "Connectez Aster à n’importe quel client de messagerie IMAP ou SMTP",
    bridge_download_windows: "Télécharger pour Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Téléchargez le programme d’installation et lancez Aster Bridge sur votre ordinateur Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Paquets AppImage, .deb et .rpm disponibles pour les principales distributions.",
    bridge_linux_cta: "Télécharger l’AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage (ARM64)",
    bridge_linux_deb_arm64_link: ".deb (ARM64)",
    bridge_linux_rpm_arm64_link: ".rpm (ARM64)",
    bridge_other_formats: "Autres formats",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc:
      "Pour les installations gérées par stratégie de groupe",
    bridge_format_appimage_desc: "Fonctionne sur la plupart des distributions",
    bridge_format_deb_desc: "Debian, Ubuntu et dérivées",
    bridge_format_rpm_desc: "Fedora, RHEL et openSUSE",
    bridge_format_pacman_desc: "Arch Linux et dérivées",
    bridge_download_started: "Téléchargement démarré",
    bridge_download_failed: "Le téléchargement n'a pas démarré. Réessaie.",
    bridge_support_help_desc:
      "Guides de configuration et réponses aux questions fréquentes",
    bridge_support_discord_desc:
      "Pose tes questions à l'équipe et aux autres personnes qui utilisent Aster",
    bridge_support_reddit_desc:
      "Suis les annonces et participe aux discussions",
    bridge_support_github_desc:
      "Consulte le code source et signale un problème",
    bridge_all_platforms: "Toutes les plateformes",
    bridge_upgrade_headline:
      "Utilisez votre client de messagerie préféré avec {{ plan }}",
    bridge_upgrade_benefit_clients:
      "Et presque toutes les autres applications de messagerie. Si elle prend en charge IMAP et SMTP, elle fonctionne avec Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Fonctionne en local, vos messages restent chiffrés",
    bridge_upgrade_benefit_platforms: "Disponible sur Windows, macOS et Linux",
    bridge_upgrade_benefit_cli:
      "Inclut une version en ligne de commande pour les serveurs",
    bridge_cli_download_windows: "Télécharger l'archive Windows",
    bridge_cli_download_macos: "Télécharger l'archive macOS",
    bridge_cli_download_linux: "Télécharger l'archive Linux",
    bridge_cli_install_hint:
      "Téléchargez l'archive correspondant à votre plateforme, extrayez-la, puis déplacez le binaire dans votre PATH.",
    bridge_cli_install_hint_windows:
      "Téléchargez l'archive, extrayez-la, puis ajoutez le dossier à votre PATH.",
    bridge_cli_copy_command: "Copier les commandes d'installation",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge est inclus dans Star et dans toutes les formules supérieures.",
    bridge_cli_docs_link: "Lire le guide de la ligne de commande",
    bridge_cli_name: "Ligne de commande",
    bridge_cli_desc:
      "Exécute les mêmes serveurs sans fenêtre, sur un serveur ou via SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Téléchargez le DMG universel pour les Mac Apple Silicon et Intel.",
    bridge_macos_cta: "Télécharger pour macOS",
    bridge_coming_soon: "Bientôt disponible",
    bridge_info_link: "En savoir plus",
    bridge_popover_description:
      "Une app légère qui s'exécute sur votre ordinateur. Elle déchiffre vos e-mails en local et les rend disponibles via les protocoles standard IMAP et SMTP, pour que tout client de messagerie puisse s'y connecter.",
    bridge_installations: "Installations connectées",
    bridge_installations_description:
      "Chaque entrée est une application Bridge associée à votre compte. La révoquer déconnecte tous les clients de messagerie utilisant cette installation.",
    bridge_installations_empty: "Aucune installation Bridge connectée.",
    bridge_revoke_title: "Révoquer l'installation ?",
    bridge_revoke_message:
      "Cela déconnectera {{ name }} et tous les clients de messagerie qui l'utilisent. Vous pouvez vous reconnecter en associant Bridge à nouveau.",
    bridge_revoke_all_message:
      "Cela déconnectera toutes les installations Bridge et tous les clients de messagerie qui les utilisent.",
    bridge_active_now: "Actuellement actif",
    bridge_support_title: "Besoin d'aide ?",
    bridge_support_description:
      "Obtenez de l'aide pour configurer Aster Bridge avec votre client de messagerie.",
    bridge_support_help: "Centre d'aide",
    bridge_support_discord: "Communauté Discord",
    bridge_support_x: "Suivre sur X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Client de messagerie pour ordinateur",
    desktop_bridge_upgrade_cta: "Mettre à niveau",
    desktop_bridge_upgrade_description:
      "Le bridge de bureau est disponible avec les forfaits supérieurs.",
    desktop_bridge_upgrade_title: "Bridge de bureau - Mise à niveau requise",
    dev_active_count: "Actif : {{count}}",
    dev_checking: "Vérification...",
    dev_databases_count_one: "{{count}} base de données",
    dev_databases_count_other: "{{count}} bases de données",
    dev_days_ago: "Il y a {{count}} jour(s)",
    dev_encryption_label: "Chiffrement",
    dev_hours_ago: "Il y a {{count}} heure(s)",
    dev_key_exchange_label: "Échange de clés",
    dev_keys_count: "{{count}} clé(s)",
    dev_keys_count_one: "{{count}} clé",
    dev_less_than_one_hour: "Moins d'une heure",
    dev_loaded_ago: "Chargé il y a {{time}}",
    dev_minutes_ago: "Il y a {{count}} minute(s)",
    dev_none: "Aucun",
    dev_none_registered: "Aucun enregistré",
    dev_password_kdf_label: "KDF du mot de passe",
    dev_seconds_ago: "Il y a {{count}} seconde(s)",
    dev_signatures_label: "Signatures",
    dev_unavailable: "Indisponible",
    dev_unknown: "Inconnu",
    dev_unregistered: "Non enregistré",
    dev_unsupported: "Non pris en charge",
    disconnect_button: "Déconnecter",
    disconnect_confirm:
      "Déconnecter ce compte ? Les e-mails synchronisés depuis ce compte restent dans votre boîte de réception, sauf si vous choisissez de les supprimer.",
    disconnect_delete_messages_label: "Supprimer les messages importés",
    disconnect_delete_messages_label_count:
      "Supprimer aussi ses {{ count }} e-mails importés",
    disconnect_delete_messages_label_count_one:
      "Supprimer aussi son {{ count }} e-mail importé",
    disconnect_success: "Compte déconnecté",
    disconnect_deleted_success:
      "Compte déconnecté, {{ count }} e-mails supprimés",
    disconnect_deleted_success_one:
      "Compte déconnecté, {{ count }} e-mail supprimé",
    disconnect_title: "Déconnecter le compte",
    discount_first_month: "Premier mois à prix réduit",
    discount_first_year: "Première année à prix réduit",
    dkim_rotated:
      "Clé DKIM renouvelée. Ajoutez le nouvel enregistrement DNS ci-dessous auprès de votre registraire.",
    dkim_rotated_warning_body:
      "Le renouvellement change le sélecteur, donc le nom d'hôte ci-dessous est différent de celui de votre ancien enregistrement DKIM. Créez un nouvel enregistrement TXT sur cet hôte. Ne modifiez pas l'ancien enregistrement. Conservez-le jusqu'à la réussite de la vérification, puis vous pourrez le supprimer.",
    dkim_rotated_warning_title: "Renouvellement DKIM requis",
    domain_pending_hint:
      "Pour configurer vos enregistrements DNS et vérifier votre domaine, cliquez sur Continuer la configuration.",
    domain_placeholder: "exemple.com",
    downgrade_scheduled: "Rétrogradation planifiée",
    email_aliases_suffix: "alias e-mail",
    email_label: "E-mail",
    encrypted_storage_suffix: "de stockage chiffré",
    error_tip_dkim:
      "L'enregistrement de signature est long. Veillez à coller la valeur entière sans la tronquer.",
    error_tip_dmarc:
      "Certains fournisseurs DNS ajoutent votre domaine automatiquement. Saisissez uniquement _dmarc comme hôte, et non _dmarc.votredomaine.com.",
    error_tip_mx:
      "L'enregistrement MX doit avoir la priorité 10 et pointer vers le serveur de messagerie indiqué ci-dessus.",
    error_tip_spf:
      "Si un enregistrement SPF existe déjà, fusionnez-le avec celui ci-dessus. Deux enregistrements SPF s'annulent mutuellement.",
    error_tip_txt: "Vérifiez votre enregistrement TXT de vérification.",
    export: "Exporter",
    export_cancel: "Annuler l'exportation",
    export_complete_bytes: "{{bytes}} exportés",
    export_complete_errors: "{{count}} message(s) n'ont pas pu être exportés.",
    export_complete_skipped_undecryptable:
      "{{ count }} message(s) n'ont pas pu être déchiffrés et ne figurent pas dans cette archive.",
    export_complete_skipped_attachments:
      "{{ count }} pièce(s) jointe(s) n'ont pas pu être déchiffrées et ne figurent pas dans cette archive.",
    export_complete_changed_attachments:
      "{{ count }} pièces jointes ne correspondent pas aux fichiers envoyés avec leurs messages. Elles figurent tout de même dans cette archive.",
    export_complete_errors_in_mbox_hint: "Certains messages ont été ignorés.",
    export_complete_location: "Enregistre dans : {{location}}",
    export_cancelled_partial_saved:
      "Exportation annulée. Fichier partiel conservé à {{ location }}.",
    export_complete_summary:
      "{{ count }} message(s) exporté(s) sur {{ total }}.",
    export_description: "Exportez vos e-mails, contacts et paramètres.",
    export_destination_chosen: "Enregistrement vers : {{ location }}",
    export_destination_fallback_notice:
      "Votre navigateur ne peut pas enregistrer directement sur le disque. L'exportation est donc téléchargée sous forme d'un fichier unique une fois terminée.",
    export_destination_pick_file: "Choisir un fichier",
    export_destination_pick_folder: "Choisir un dossier",
    export_error_no_messages_match: "Aucun message ne correspond aux critères.",
    export_error_no_vault:
      "Votre coffre de chiffrement est verrouillé. Pour exporter, reconnectez-vous.",
    export_error_write_partial:
      "L'exportation s'est arrêtée avant la fin. Votre fichier contient les messages exportés jusqu'ici.",
    export_error_write_fatal:
      "Impossible d'écrire dans la destination choisie, l'exportation a donc été arrêtée.",
    export_format_eml_hint:
      "Un fichier .eml par message dans le dossier de votre choix. Chaque fichier est un message conforme à la norme RFC 5322, avec les pièces jointes intégrées.",
    export_format_eml_name: "Fichiers EML",
    export_format_mbox_hint:
      "Compatible avec la plupart des clients de messagerie",
    export_format_mbox_name: "Format MBOX",
    export_progress_bytes_written: "{{bytes}} écrits",
    export_progress_working: "Préparation de votre exportation.",
    export_progress_current_folder: "Dossier actuel : {{folder}}",
    export_progress_eta: "Environ {{duration}} restant",
    export_progress_messages: "{{processed}} sur {{total}} messages",
    export_rate_limited_paused: "Exportation suspendue - limite atteinte",
    export_reauth_failed: "Mot de passe incorrect. Réessayez.",
    export_step_verify_title: "Vérifiez votre identité",
    export_verify_description:
      "Pour préparer l'export, confirmez le mot de passe de votre compte.",
    export_verify_submit: "Vérifier",
    export_security_section_title: "Vérification requise",
    export_security_password_row_title: "Mot de passe du compte et 2FA",
    export_security_password_row_body:
      "Vous confirmerez votre mot de passe, et votre code d'authentification si la 2FA est activée, avant chaque export.",
    export_security_vault_row_title:
      "Vérification du mot de passe sur cet appareil",
    export_security_vault_row_body:
      "Aster Mail vérifie votre mot de passe sur cet appareil avant de déchiffrer votre courrier pour l'export.",
    export_security_vault_row_help:
      "Cette vérification a lieu uniquement sur cet appareil. Elle utilise le mot de passe avec lequel vous vous connectez, qui déverrouille aussi vos clés de chiffrement ici.",
    export_security_required_badge: "Requis",
    export_security_password_required_tip:
      "Vous ne pouvez pas ignorer cette étape. Chaque export demande votre mot de passe, ainsi que votre code d’authentification si la 2FA est activée.",
    export_security_vault_required_tip:
      "Vous ne pouvez pas ignorer cette vérification. L’export reste verrouillé tant que votre mot de passe ne correspond pas sur cet appareil.",
    domain_empty_address_prefix: "vous",
    plan_features_see_other_plans:
      "Voir les fonctionnalités des autres forfaits",
    export_reauth_prompt:
      "Pour exporter vos données, saisissez le mot de passe de votre compte.",
    export_reauth_submit: "Vérifier",
    export_scope_contacts_body:
      "Carnet d'adresses exporté au format vCard 4.0 (importable dans Apple, Google, Thunderbird, etc.) et en JSON complet.",
    export_scope_mail_help:
      "MBOX regroupe tous les messages dans un seul fichier ; .EML enregistre chaque message séparément. Les deux formats fonctionnent avec la plupart des clients de messagerie de bureau.",
    export_scope_contacts_title: "Contacts",
    export_scope_date_range: "Plage de dates",
    export_scope_date_from: "Du",
    export_scope_date_to: "Au",
    export_scope_empty_warning: "Aucun élément sélectionné pour l'exportation.",
    export_scope_folders_label: "Dossiers",
    export_scope_labels_label: "Étiquettes",
    export_scope_mail_body:
      "Tous vos messages et pièces jointes au format standard MBOX ou .eml.",
    export_scope_mail_title: "E-mails",
    export_scope_preset_all: "Tout",
    export_scope_preset_custom: "Personnalisé",
    export_scope_settings_body:
      "Alias, signatures, modèles, règles de messagerie, expéditeurs bloqués et autorisés, dossiers et autres données du compte.",
    export_scope_contacts_help:
      "vCard 4.0 est le format de contact universel importé directement par la plupart des applications. Le fichier JSON supplémentaire conserve les champs que vCard ne peut pas stocker.",
    export_scope_settings_title: "Paramètres et règles",
    export_start_button: "Démarrer l'exportation",
    export_step_complete_title: "Exportation terminée",
    export_step_incomplete_title: "L'exportation ne s'est pas terminée",
    export_incomplete_summary:
      "{{ count }} messages sur {{ total }} ont été exportés avant l'arrêt de l'exportation.",
    export_progress_messages_unknown_total: "{{processed}} messages exportés",
    export_complete_summary_unknown_total:
      "{{ count }} messages ont été exportés.",
    export_incomplete_summary_unknown_total:
      "{{ count }} messages ont été exportés avant l'arrêt de l'exportation.",
    export_incomplete_partial_saved:
      "Votre fichier contient les messages exportés jusqu'ici.",
    export_complete_data_only: "Votre exportation est prête.",
    export_step_destination_title: "Destination",
    export_step_format_title: "Format d'exportation",
    export_step_progress_title: "Exportation en cours",
    export_step_reauth_title: "Confirmez votre mot de passe",
    export_step_scope_title: "Que souhaitez-vous exporter ?",
    export_title: "Exporter vos données",
    export_warning_body:
      "Le fichier exporté contient vos messages sous forme non chiffrée. Tout ce qui lit les fichiers de cet ordinateur, y compris la synchronisation cloud (OneDrive, iCloud, Dropbox), peut le lire. Enregistrez-le dans un emplacement non synchronisé.",
    export_warning_confirm: "Continuer",
    export_warning_title: "Avant d'exporter",
    external_accounts_tab: "Comptes externes",
    f_auto_forward: "Transfert automatique",
    f_e2ee: "Chiffrement de bout en bout",
    f_folder_lock: "Verrouillage de dossier",
    f_tracker_protection_long: "Protection contre le suivi",
    f_zero_knowledge: "Architecture zéro accès",
    failed_create_import_job:
      "Impossible de lancer votre importation. Réessayez. Vos e-mails existants sont en sécurité.",
    failed_to_load_allowlist:
      "Impossible de charger votre liste autorisée. Réessayez.",
    failed_to_load_blocklist:
      "Impossible de charger votre liste de blocage. Réessayez.",
    feature_tracker_protection: "Protection contre le suivi",
    ghost_alias_active: "Actif",
    ghost_alias_expire_now: "Faire expirer maintenant",
    ghost_alias_max_extension_toast:
      "Cet alias fantôme a atteint sa durée de vie maximale de 90 jours et ne peut plus être prolongé.",
    ghost_alias_expire_confirm_title: "Faire expirer cet alias fantôme ?",
    ghost_alias_expire_confirm_message_named:
      "Une fois expiré, {{address}} ne pourra plus être récupéré. Son délai de grâce court jusqu'au {{date}}.",
    delete_aliases_confirmation_count:
      "Supprimer {{count}} alias ? Cette action est irréversible.",
    delete_alias_confirmation_named:
      "Supprimer {{address}} ? Cette action est irréversible.",
    delete_address_confirmation_named:
      "Supprimer {{address}} ? Cette action est irréversible.",
    alias_directory_delete_title: "Supprimer le répertoire",
    alias_directory_delete_message:
      "Supprimer le répertoire {{address}} ? Les messages envoyés aux nouvelles adresses de ce modèle n'arriveront plus. Les alias déjà créés par ce répertoire continuent de fonctionner.",
    ghost_alias_expire_confirm_message:
      "Une fois expiré, cet alias ne pourra plus être récupéré. Son délai de grâce court jusqu'au {{date}}.",
    ghost_alias_expired_grace: "Expiré - période de grâce",
    ghost_alias_expires_in: "Expire dans {{days}} jour(s)",
    ghost_alias_extend: "Prolonger",
    ghost_alias_grace_until: "Période de grâce jusqu'au {{date}}",
    ghost_aliases_description:
      "Des alias temporaires qui expirent automatiquement.",
    ghost_aliases_empty:
      "Aucun alias fantôme pour l'instant. Utilisez le mode fantôme lors de la rédaction pour en créer un.",
    ghost_aliases_compose_cta: "Composer en Mode Fantôme",
    ghost_aliases_this_month: "{{ count }} ce mois-ci",
    ghost_aliases_usage_tip: "{{current}} alias fantômes utilisés sur {{max}}",
    ghost_aliases_title: "Alias fantômes",
    images_section_title: "Images",
    import_delete_confirm_description:
      "Tous les e-mails importés par cette tâche seront supprimés. Vous pourrez les réimporter plus tard sans en ignorer aucun. Cette action est irréversible.",
    import_delete_confirm_title: "Supprimer cette importation ?",
    import_folder_prep_status:
      "Préparation des dossiers... ({{ done }}/{{ total }})",
    import_source_csv: "Fichier CSV",
    import_source_eml: "Fichiers EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "Fichier MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "Fichier PST",
    import_stage_cancel: "Annuler",
    import_stage_importing_emails: "Importation des e-mails...",
    import_stage_setting_up_folders: "Configuration des dossiers...",
    import_status_cancelled: "Annulé",
    import_status_completed: "Terminé",
    import_status_failed: "Échoué",
    import_status_pending: "En attente",
    import_status_processing: "En cours",
    instructions_for_provider: "Instructions pour {{provider}}",
    invoice_status_disputed: "Contesté",
    invoice_status_draft: "Brouillon",
    invoice_status_failed: "Échoué",
    invoice_status_open: "Ouvert",
    invoice_status_paid: "Payé",
    invoice_status_pending: "En attente",
    invoice_status_refunded: "Remboursé",
    invoice_status_reversed: "Annulé",
    invoice_status_uncollectible: "Irrécouvrable",
    invoice_status_void: "Annulé",
    invoice_status_voided: "Invalidé",
    key_name_placeholder: "Nom de la clé",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "En cache",
    key_source_dane: "DANE",
    key_source_keyserver: "Serveur de clés",
    key_source_unknown: "Inconnu",
    key_source_aster: "Aster Mail",
    key_source_wkd: "WKD",
    last_used: "Derniere utilisation",
    mail_rules_suffix: "règle(s) de messagerie",
    n_minutes: "{{count}} minute(s)",
    n_skipped: "{{count}} ignoré(s)",
    name_your_key: "Nommez votre clé",
    navigation_panel: "Panneau de navigation",
    need_help_link: "Besoin d'aide ?",
    never_used: "Jamais utilisé",
    newest_first: "Plus récents en premier",
    no_security_keys: "Aucune clé de sécurité enregistrée.",
    security_keys_desktop_note:
      "Les clés de sécurité peuvent être ajoutées dans l'application web Aster sur app.astermail.org. Vous pouvez toujours consulter et supprimer les clés existantes ici.",
    passkeys_desktop_note:
      "Les clés d'accès peuvent être ajoutées dans l'application web Aster sur app.astermail.org. Vous pouvez toujours consulter et supprimer les clés d'accès existantes ici.",
    passkeys_open_in_browser: "Ouvrir dans le navigateur",
    app_lock_pin: "Verrouillage par code PIN",
    app_lock_pin_description:
      "Demande un code PIN avant d'afficher Aster Mail dans ce navigateur. Ce verrou masque vos e-mails aux autres personnes qui utilisent cet appareil, mais il ne chiffre pas les données stockées ici.",
    app_lock_choose_digits: "Choisir la longueur du PIN",
    app_lock_digits_4: "4 chiffres",
    app_lock_digits_6: "6 chiffres",
    app_lock_digits_8: "8 chiffres",
    app_lock_set_pin: "Définir le PIN",
    app_lock_confirm_pin: "Confirmer le PIN",
    app_lock_pin_mismatch: "Les codes PIN ne correspondent pas. Réessayez.",
    app_lock_enabled_toast: "Verrouillage activé",
    app_lock_disabled_toast: "Verrouillage désactivé",
    app_lock_change_pin: "Modifier le PIN",
    app_lock_enter_to_disable:
      "Entrez votre PIN pour désactiver le verrouillage",
    app_lock_enter_to_change: "Entrez votre PIN actuel pour continuer",
    app_lock_wrong_pin: "Code PIN incorrect",
    app_lock_locked_out_for: "Trop de tentatives. Réessayez dans {{s}}s.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Protection avancée pour les journalistes, les militants et les comptes à haut risque.",
    vanguard_info:
      "Aster Vanguard ajoute une protection supplémentaire pour les journalistes, les militants, les avocats et toute personne plus exposée. Il comprend le verrouillage par PIN et le mode isolement.",
    vanguard_active: "Vanguard actif",
    vanguard_learn_more: "En savoir plus",
    vanguard_enable: "Activer Vanguard",
    vanguard_disable: "Désactiver Vanguard",
    vanguard_requires_nova: "Nécessite le plan Nova ou supérieur",
    vanguard_upgrade_cta: "Passer à Nova",
    vanguard_what_you_get: "Ce que vous obtenez :",
    vanguard_feature_app_lock: "Verrouillage par PIN",
    vanguard_feature_app_lock_desc:
      "Verrouillez l'app avec un PIN quand vous vous éloignez",
    vanguard_feature_enhanced_monitoring: "Surveillance de sécurité renforcée",
    vanguard_feature_enhanced_monitoring_desc:
      "Protections supplémentaires pour votre compte",
    vanguard_confirm_disable_title: "Désactiver Aster Vanguard ?",
    vanguard_confirm_disable_desc:
      "Votre verrouillage par PIN est supprimé et les autres protections Vanguard sont désactivées. Vous pouvez réactiver Vanguard à tout moment.",
    vanguard_enabled_toast: "Aster Vanguard activé",
    vanguard_disabled_toast: "Aster Vanguard désactivé",
    lockdown_title: "Mode isolement",
    lockdown_description:
      "Bloque le contenu externe, masque les aperçus des notifications, met en pause la synchronisation en temps réel et empêche l'ouverture des liens. Vous pouvez toujours copier les liens.",
    lockdown_active: "Mode isolement actif",
    lockdown_enable: "Activer le mode isolement",
    lockdown_disable: "Désactiver le mode isolement",
    lockdown_enabled_toast: "Mode isolement activé",
    lockdown_disabled_toast: "Mode isolement désactivé",
    lockdown_confirm_disable_title: "Désactiver le mode isolement ?",
    lockdown_confirm_disable_desc:
      "Le contenu externe, les liens et les aperçus des notifications fonctionnent de nouveau. Vous pouvez réactiver le mode isolement à tout moment.",
    lockdown_notification_generic: "Nouveau message",
    lockdown_content_blocked_note: "Mode isolement actif",
    lockdown_link_warning_title: "Ouverture d’un lien externe",
    lockdown_link_warning_body: "Cela révélera votre adresse IP à :",
    lockdown_info:
      "Le mode isolement empêche les e-mails que vous lisez de contacter d'autres serveurs. Les images, polices et styles externes ne se chargent pas, les notifications n'affichent pas le contenu et la synchronisation en temps réel est en pause. Les liens ne s'ouvrent pas, mais vous pouvez les copier.",
    lockdown_badge: "Isolement",
    lockdown_must_disable_first:
      "Pour désactiver Vanguard, désactivez d'abord le mode isolement.",
    oauth_folders_error:
      "Impossible de terminer la configuration de vos dossiers. Réessayez.",
    oauth_folders_partial:
      "{{count}} dossiers n'ont pas terminé leur configuration, les autres sont prêts à utiliser.",
    oauth_folders_partial_one:
      "{{count}} dossier n'a pas terminé sa configuration, les autres sont prêts à utiliser.",
    oauth_folders_ready: "Dossiers synchronisés",
    oauth_reason_account_creation_failed:
      "Impossible de terminer la configuration de votre compte associé. Réessayez.",
    oauth_reason_email_not_found:
      "Impossible de récupérer votre adresse e-mail auprès du fournisseur. Réessayez. Si le problème persiste, utilisez plutôt l'option IMAP manuelle.",
    oauth_reason_session_expired:
      "La session de connexion a expiré. Réessayez.",
    oauth_reason_encryption_error:
      "Impossible de sécuriser la connexion. Réessayez. Si le problème persiste, contactez hello@aster.me.",
    oauth_reason_expired_state:
      "Le lien de connexion a expiré. Recommencez pour vous reconnecter.",
    oauth_reason_internal_error:
      "Une erreur s'est produite sur le serveur. Réessayez dans un instant.",
    oauth_reason_invalid_provider:
      "Ce fournisseur n'est pas reconnu. Choisissez un fournisseur compatible dans la liste.",
    oauth_reason_invalid_state:
      "La session de connexion n'est plus valide. Recommencez pour vous reconnecter.",
    oauth_reason_missing_code:
      "La connexion n'a pas abouti du côté du fournisseur. Réessayez.",
    oauth_reason_missing_state:
      "La demande de connexion n'a pas pu être vérifiée. Recommencez depuis le début et réessayez.",
    oauth_reason_provider_denied:
      "L'autre fournisseur n'a pas accepté la connexion. Réessayez de vous connecter, ou vérifiez le compte auprès de ce fournisseur.",
    oauth_reason_provider_not_configured:
      "Ce fournisseur n'est pas encore configuré sur Aster. Pour obtenir de l'aide, contactez hello@aster.me.",
    oauth_reason_token_exchange_failed:
      "La connexion n'a pas abouti. Réessayez. Vos autres comptes sont inchangés.",
    oauth_reason_unknown: "Une erreur s'est produite. Réessayez.",
    oauth_reason_wrong_account:
      "La connexion a été lancée depuis un autre compte Aster Mail. Connectez-vous avec ce compte et réessayez.",
    oauth_setting_up_folders: "Configuration des dossiers...",
    oldest_first: "Plus anciens en premier",
    or_pay_with_card: "Ou payer par carte",
    finish_plan_setup_title:
      "Terminez la configuration de votre offre {{plan}}",
    finish_plan_setup_message:
      "Vous avez fermé le paiement avant de régler. Votre compte reste sur l'offre gratuite jusqu'à ce que vous terminiez.",
    finish_plan_setup_action: "Terminer la configuration",
    yearly_switch_title:
      "Passez au paiement annuel et économisez {{amount}} par an",
    yearly_switch_body:
      "Vous payez {{monthly}} par mois. Avec la formule annuelle, cela revient à {{yearly_monthly}} par mois, et votre prochaine facture tient compte de la période déjà payée.",
    yearly_switch_action: "Passer au paiement annuel",
    win_back_offer_title: "Votre {{discount}} vous attend",
    win_back_offer_expires_today: "C’est le dernier jour pour en profiter.",
    win_back_offer_expires_tomorrow: "Elle se termine demain.",
    win_back_offer_expires_in: "Elle se termine dans {{days}} jours.",
    win_back_offer_auto_applied:
      "La remise est déjà sur votre compte, le paiement l’applique pour vous. Code {{code}}.",
    win_back_offer_action: "Choisir une offre",
    payment_processing_delayed:
      "Le traitement du paiement peut prendre quelques minutes.",
    pdf: "PDF",
    per_two_years: "tous les deux ans",
    plan_f_alias_avatars: "Avatars d'alias",
    plan_f_mail_rules: "{{value}} filtres et regles de messagerie",
    plan_f_tracker_protection: "Protection contre le suivi",
    promo_forever: "Appliqué pendant toute la durée de l'abonnement",
    promo_once_reverts:
      "S'applique uniquement à votre {{period}}, puis revient à {{price}}{{interval}}",
    promo_then_reverts:
      "Puis revient a {{price}}{{interval}} apres {{months}} mois",
    provider_cf_add_mx:
      "Cliquez sur Add Record, sélectionnez MX, définissez la priorité et collez les valeurs ci-dessous",
    provider_cf_add_record: "Ajoutez l'enregistrement DNS",
    provider_cf_add_txt_record: "Ajoutez l'enregistrement TXT",
    provider_cf_login: "Connectez-vous au tableau de bord Cloudflare",
    provider_cf_save: "Enregistrez les modifications",
    provider_cf_select_domain: "Sélectionnez votre domaine",
    provider_gd_add_mx:
      "Cliquez sur Add, sélectionnez MX, définissez la priorité et saisissez les valeurs ci-dessous",
    provider_gd_add_record: "Ajoutez l'enregistrement DNS",
    provider_gd_add_txt: "Ajoutez l'enregistrement TXT",
    provider_gd_login: "Connectez-vous à votre compte GoDaddy",
    provider_gd_manage_dns:
      "Accédez à My Products > votre domaine > DNS > Manage",
    provider_gd_save: "Enregistrez les modifications",
    provider_nc_add_mx:
      "Cliquez sur Add New Record, sélectionnez MX, définissez la priorité et saisissez les valeurs ci-dessous",
    provider_nc_add_record: "Ajoutez l'enregistrement DNS",
    provider_nc_add_txt: "Ajoutez l'enregistrement TXT",
    provider_nc_advanced_dns: "Accédez au DNS avancé",
    provider_nc_login: "Connectez-vous à votre compte Namecheap",
    provider_nc_save: "Enregistrez les modifications",
    reading_and_conversations: "Lecture et conversations",
    record_not_detected:
      "Impossible de trouver cet enregistrement DNS pour l'instant. Les modifications peuvent prendre quelques minutes à se propager, revenez donc vérifier d'ici peu.",
    academic_discount_title: "Réduction étudiants et journalistes",
    academic_discount_description:
      "30 % de réduction sur les forfaits individuels pour les étudiants et journalistes vérifiés.",
    academic_intro:
      "Vérifiez votre adresse e-mail universitaire pour recevoir un code de réduction personnel de 30 % sur les forfaits Star, Nova et Supernova.",
    academic_email_placeholder: "vous@universite.edu",
    academic_send_verification: "Envoyer la vérification",
    academic_sending: "Envoi...",
    academic_verification_sent:
      "E-mail de vérification envoyé. Consultez votre boîte universitaire.",
    academic_pending_title: "Vérification en attente",
    academic_pending_description:
      "Nous avons envoyé un lien de vérification à votre adresse universitaire. Le lien expire dans 24 heures.",
    academic_resend: "Renvoyer l'e-mail",
    academic_resend_cooldown: "Renvoyer dans {{ seconds }} s",
    academic_code_ready_title: "Votre code de réduction",
    academic_use_at_checkout:
      "Le code est appliqué automatiquement au paiement. Vous pouvez aussi le saisir manuellement.",
    academic_terms:
      "30 % de réduction pendant 12 mois sur les forfaits individuels. À utiliser sous 90 jours.",
    academic_verified_toast:
      "Adresse universitaire vérifiée. Votre code de réduction est prêt.",
    academic_failed_toast:
      "Impossible de vérifier votre adresse e-mail. Le lien a peut-être expiré. Demandez-en un nouveau.",
    academic_invalid_email:
      "Utilisez une adresse universitaire, par exemple une adresse se terminant par .edu ou .ac.uk. Si votre université utilise un autre domaine, contactez le support.",
    academic_email_in_use:
      "Cette adresse universitaire est déjà utilisée pour une réduction.",
    academic_request_failed:
      "Impossible d'envoyer l'e-mail de vérification. Réessayez.",
    academic_copy_failed: "Impossible de copier le code.",
    academic_captcha_required: "Complétez le captcha.",
    academic_captcha_unavailable:
      "Aster Mail ne peut pas vérifier votre demande pour le moment. Réessayez plus tard ou demandez la réduction sur le Web.",
    academic_too_many_attempts:
      "Vous avez envoyé trop de demandes de vérification. Réessayez plus tard.",
    academic_no_pending_request:
      "Votre demande de vérification n'est plus en attente. Saisissez à nouveau votre adresse e-mail universitaire.",
    academic_journalist_hint:
      "Journaliste ? Contactez le support avec votre carte de presse pour recevoir votre code.",
    refer_a_friend: "Parrainer un ami",
    referral_email_body:
      "Bonjour,\n\nJ'utilise Aster Mail depuis un moment et j'aime beaucoup. Vos e-mails sont stockés chiffrés avec des clés que vous seul détenez, donc ceux qui gèrent le service ne peuvent pas lire votre boîte.\n\nSi vous voulez essayer, voici mon lien d'invitation :\n\n{{ referral_link }}\n\nNous recevons chacun {{ amount }} de stockage supplémentaire dès que vous commencez à l'utiliser, donc vous y gagnez aussi.\n\nÀ bientôt",
    referral_email_subject: "Vous devriez essayer Aster Mail",
    referral_how_it_works: "Comment ça marche",
    referral_loading_contacts: "Chargement des contacts...",
    referral_no_contacts: "Aucun contact trouvé. Ajoutez d'abord des contacts.",
    referral_rewards: "Vos récompenses",
    referral_step_earn:
      "Vous recevez chacun {{ amount }} de stockage supplémentaire, jusqu'à {{ max }}.",
    referral_step_share:
      "Partagez votre lien d'invitation avec vos amis, votre famille ou vos collègues.",
    referral_step_signup:
      "Ils créent un compte avec votre lien et commencent à l'utiliser.",
    registered: "Enregistre",
    remote_image_loading: "Chargement des images distantes",
    remote_image_loading_description:
      "Contrôlez quand les images distantes sont chargées.",
    remote_images_always: "Toujours charger",
    remote_images_ask: "Demander",
    remote_images_never: "Ne jamais charger",
    image_cache_label: "Conserver les images chargées sur cet appareil",
    image_cache_description:
      "Enregistre les images que vous chargez, chiffrées sur cet appareil, pour qu'une nouvelle ouverture du message n'envoie rien à l'expéditeur.",
    image_prefetch_label: "Charger les images à l'arrivée du courrier",
    image_prefetch_description:
      "Récupère les images via Aster dès que le nouveau courrier arrive sur cet appareil, pour que les expéditeurs ne sachent pas quand vous l'ouvrez.",
    image_prefetch_unavailable:
      "Disponible lorsque les images distantes se chargent automatiquement et que les images enregistrées sont activées.",
    image_cache_clear_label: "Images enregistrées",
    image_cache_clear_description:
      "Supprime toutes les images enregistrées sur cet appareil.",
    image_cache_clear_button: "Effacer",
    image_cache_cleared: "Images enregistrées effacées",
    remove_key: "Supprimer la clé",
    rotate_dkim_description:
      "Générez une nouvelle clé de signature DKIM. Cela crée un nouvel enregistrement DNS sur un nouveau nom d'hôte, que vous devez publier auprès de votre registraire.",
    rotate_dkim_key: "Renouveler la clé DKIM",
    rotate_label: "Renouveler",
    rotate_dkim_description_managed:
      "Générez une nouvelle clé de signature DKIM. Aster Mail met à jour l'enregistrement DNS pour vous.",
    rotate_dkim_confirm_title: "Renouveler la clé DKIM ?",
    rotate_dkim_confirm_managed:
      "Aster Mail crée une nouvelle clé DKIM pour {{domain}} et met à jour son enregistrement DNS pour vous. Vous n'avez rien à modifier.",
    rotate_dkim_confirm_manual:
      "Aster Mail crée une nouvelle clé DKIM pour {{domain}} et signe immédiatement vos e-mails avec elle. Ajoutez le nouvel enregistrement TXT chez votre fournisseur DNS. Tant qu'il n'est pas publié, les vérifications DKIM des e-mails que vous envoyez peuvent échouer.",
    dkim_rotated_auto_published:
      "Clé DKIM renouvelée. Aster Mail a mis à jour l'enregistrement DNS pour vous.",
    security_key_registered: "Clé de sécurité enregistrée",
    security_key_removed: "Clé de sécurité supprimée",
    security_keys: "Clés de sécurité",
    security_keys_description:
      "Utilisez des clés de sécurité physiques ou des clés d'accès pour vous connecter",
    select_color: "Selectionner la couleur {{name}}",
    send_referral_to_contacts: "Envoyer un e-mail à tous les contacts",
    show_signature_separator: "Separateur de signature",
    show_signature_separator_description:
      "Ajouter une ligne de separation '--' au-dessus de votre signature dans les emails sortants.",
    show_aster_branding: "Afficher la marque Aster",
    show_aster_branding_description:
      "Afficher le logo Aster dans votre signature.",
    show_aster_branding_free_note:
      "La marque Aster est requise avec le forfait gratuit.",
    sidebar_width: "Largeur de la barre latérale",
    sidebar_width_description: "Ajustez la largeur de la barre latérale.",
    signature_other_addresses: "Toutes les autres adresses",
    signature_used_for_other: "Utilisée pour toutes les autres adresses",
    signature_used_by: "Utilisée par {{addresses}}",
    signature_used_by_name: "Utilisée par {{name}}",
    signature_not_used: "Non utilisée automatiquement",
    signature_default_help:
      "Pour modifier ce réglage, activez-le pour une autre signature",
    signature_primary_address: "Adresse principale",
    signature_address_off: "Désactivée",
    signature_moves_from:
      "Sera déplacée ici depuis {{name}} à l’enregistrement",
    signature_duplicate: "Dupliquer",
    signature_copy_name: "{{name}} (copie)",
    signature_stays_in_list: "Sa signature reste dans votre liste.",
    signatures_stay_with_addresses:
      "Les signatures restent associées aux mêmes adresses e-mail.",
    address_change_effect_alias_body_keeps_signatures:
      "Les règles, les redirections et les alias inversés que vous avez définis pour cet alias sont supprimés. Les messages envoyés à cette adresse continuent d’arriver, désormais comme votre adresse principale.",
    signature_alias: "Alias de signature",
    signature_alias_conflict_error:
      "Une autre signature utilise déjà cet alias. Choisissez un autre alias.",
    signature_placement_inherit: "Hériter",
    smtp_host_placeholder: "smtp.exemple.com",
    spam_filter_enabled: "Activer le filtrage anti-spam",
    spam_filter_enabled_description:
      "Détecter automatiquement les spams et les placer dans votre dossier Spam. Désactivez cette option si vous préférez gérer les spams manuellement.",
    spam_settings_load_failed:
      "Vos paramètres de spam ne se sont pas chargés, donc ces valeurs peuvent ne pas correspondre à votre compte.",
    dev_mode_needs_unlock:
      "Déverrouillez votre coffre pour modifier le mode développeur.",
    translate_languages_keep_one:
      "Conservez au moins une langue pour la traduction.",
    spam_sensitivity_description: "Ajustez la sensibilité du filtre anti-spam.",
    status_active: "Actif",
    status_dns_pending: "DNS en attente",
    status_suspended: "Suspendu",
    status_verifying: "Vérification en cours",
    stop_sync_description:
      "Arrêter la synchronisation ? Les e-mails déjà importés restent dans votre boîte mail.",
    stop_sync_title: "Arrêter la synchronisation",
    storage_format_ipfs_hint:
      "L'IPFS privé stocke vos fichiers chiffrés selon le hachage de leur contenu, sur les propres serveurs d'Aster. Il n'est pas connecté au réseau IPFS public, et seules vos clés peuvent déchiffrer vos fichiers.",
    subscription_activated: "Abonnement activé",
    switch_billing_loss:
      "Passer à la facturation mensuelle vous coûtera {{amount}} de plus par an.",
    sync_15_min: "15 minutes",
    sync_1_hour: "1 heure",
    sync_2_hours: "2 heures",
    sync_30_min: "30 minutes",
    sync_5_min: "5 minutes",
    sync_6_hours: "6 heures",
    sync_progress_count: "{{processed}} sur {{total}} e-mails importes",
    sync_progress_preparing: "Préparation...",
    sync_checking_new: "Recherche de nouveaux messages…",
    sync_result_imported: "{{ count }} nouveaux e-mails importés",
    sync_result_imported_one: "{{ count }} nouvel e-mail importé",
    sync_result_up_to_date: "À jour. Aucun nouvel e-mail.",
    sync_stopped: "Synchronisation arrêtée",
    purging_progress:
      "Suppression des e-mails importés… {{ current }} sur {{ total }}",
    purging_simple: "Suppression des e-mails importés…",
    time_format_12h: "12 heures (AM/PM)",
    time_format_24h: "24 heures",
    tracking_protection_enabled: "Activer la protection contre le suivi",
    tracking_protection_enabled_description:
      "Les liens de suivi et les pixels espions seront bloqués.",
    tracking_protection_title: "Protection contre le suivi",
    trusted_2fa_description:
      "Ces sessions ont contourné la vérification en deux étapes.",
    trusted_2fa_empty: "Aucune session vérifiée en deux étapes.",
    trusted_2fa_expires: "Expire {{when}}",
    trusted_2fa_last_used: "Derniere utilisation : {{when}}",
    trusted_2fa_revoke: "Révoquer",
    trusted_2fa_revoke_all: "Tout révoquer",
    trusted_2fa_revoke_confirm:
      "Cet appareil devra fournir un code de verification lors de la prochaine connexion.",
    trusted_2fa_revoke_all_confirm:
      "Tous les appareils approuves devront fournir un code de verification lors de la prochaine connexion.",
    trusted_2fa_revoked_all_toast: "Toutes les sessions vérifiées révoquées",
    trusted_2fa_revoked_toast: "Session révoquée",
    trusted_2fa_title: "Sessions vérifiées en deux étapes",
    trusted_devices: "Appareils de confiance",
    trusted_devices_created: "Jumelé",
    trusted_devices_description:
      "Gérez les appareils autorisés à accéder à votre compte sans vérification en deux étapes.",
    trusted_devices_empty: "Aucun appareil de confiance enregistré.",
    trusted_devices_last_seen: "Derniere activite",
    trusted_devices_never: "Jamais",
    trusted_devices_revoke: "Révoquer",
    trusted_devices_revoke_all: "Tout révoquer",
    trusted_devices_revoke_all_confirm:
      "Révoquer tous les appareils de confiance ?",
    trusted_devices_revoked_all_toast: "Tous les appareils ont été révoqués",
    trusted_devices_revoke_confirm: "Révoquer {{ name }} ?",
    two_factor_auth_disabled: "Authentification à deux facteurs désactivée",
    upgrade: "Mettre à niveau",
    upgrade_buy_storage: "Acheter du stockage",
    upgrade_generic_resource:
      "Mettre à niveau pour accéder à cette fonctionnalité",
    upgrade_inline_card_description:
      "Pour libérer de la place, passez à un forfait supérieur ou supprimez quelques éléments.",
    upgrade_inline_card_title: "Vous avez atteint la limite de votre forfait",
    upgrade_modal_description_generic:
      "Vous avez atteint une limite de votre forfait actuel. Passez à un forfait supérieur pour en obtenir davantage.",
    upgrade_modal_description_specific:
      "Vous avez atteint la limite {{resource}} du forfait {{plan}}. Passez à un forfait supérieur pour en obtenir davantage.",
    upgrade_headroom_title: "Obtenez plus de {{resource}}",
    upgrade_headroom_subtitle:
      "Vous utilisez {{current}} sur {{max}} {{resource}} avec {{plan}}. Passez à un forfait supérieur pour augmenter la limite.",
    upgrade_modal_title: "Vous avez atteint la limite de votre forfait",
    plan_picker_limit_subtitle:
      "Vous avez atteint la limite de {{resource}} du forfait {{plan}}.",
    plan_picker_generic_subtitle:
      "Vous avez atteint une limite de votre forfait.",
    plan_picker_storage_subtitle:
      "Les nouveaux e-mails sont en pause jusqu'à ce que vous libériez de l'espace ou changiez de forfait.",
    plan_picker_family_link: "Voir les forfaits famille",
    plan_picker_individual_link: "Voir les forfaits individuels",
    plan_required_for_aliases:
      "Forfait {{plan}} requis pour plus d’alias e-mail",
    plan_required_for_domains:
      "Forfait {{plan}} requis pour plus de domaines personnalisés",
    plan_required_for_templates:
      "Forfait {{plan}} requis pour plus de modèles d’e-mail",
    plan_required_for_signatures:
      "Forfait {{plan}} requis pour plus de signatures",
    plan_required_for_filters:
      "Forfait {{plan}} requis pour plus de filtres personnalisés",
    plan_required_for_categories:
      "Forfait {{plan}} requis pour les catégories personnalisées",
    plan_required_for_linked_accounts:
      "Forfait {{plan}} requis pour plus de comptes connectés",
    plan_required_for_synced_accounts:
      "Forfait {{plan}} requis pour plus de comptes synchronisés",
    plan_required_for_send_only_accounts:
      "Forfait {{plan}} requis pour plus de comptes d’envoi seul",
    plan_required_for_folders: "Forfait {{plan}} requis pour plus de dossiers",
    plan_required_for_storage: "Forfait {{plan}} requis pour plus de stockage",
    plan_required_for_advanced_aliases:
      "Forfait {{plan}} requis pour les réglages avancés des alias",
    plan_required_for_alias_photos:
      "Forfait {{plan}} requis pour les photos d’alias",
    plan_required_for_alias_rules:
      "Forfait {{plan}} requis pour les règles d’alias",
    plan_required_for_external_relay:
      "Forfait {{plan}} requis pour le relais externe",
    plan_required_for_auto_delete:
      "Forfait {{plan}} requis pour vider automatiquement le spam et la corbeille",
    plan_required_for_auto_forwarding:
      "Forfait {{plan}} requis pour le transfert automatique",
    plan_required_for_catch_all:
      "Forfait {{plan}} requis pour les adresses fourre-tout",
    plan_required_for_priority_support:
      "Forfait {{plan}} requis pour l’assistance prioritaire",
    plan_required_for_quiet_hours:
      "Forfait {{plan}} requis pour les heures calmes",
    plan_required_for_remove_branding:
      "Forfait {{plan}} requis pour retirer la marque Aster",
    plan_required_for_vacation_reply:
      "Forfait {{plan}} requis pour les réponses d’absence",
    plan_required_for_directories:
      "Forfait {{plan}} requis pour les répertoires d’alias",
    plan_required_for_contact_merge:
      "Forfait {{plan}} requis pour fusionner les contacts en double",
    plan_required_for_key_rotation:
      "Forfait {{plan}} requis pour la rotation personnalisée des clés",
    plan_required_for_encrypted_export:
      "Forfait {{plan}} requis pour l’export chiffré",
    plan_required_for_mta_sts:
      "Forfait {{plan}} requis pour l’hébergement MTA-STS",
    plan_required_for_locked_folders:
      "Forfait {{plan}} requis pour les dossiers protégés par mot de passe",
    plan_required_for_dedicated_support:
      "Forfait {{plan}} requis pour l’assistance dédiée",
    plan_required_for_early_access:
      "Forfait {{plan}} requis pour l’accès anticipé",
    plan_required_for_receipt_tracking:
      "Forfait {{plan}} requis pour le suivi des reçus et des livraisons",
    plan_required_for_primary_renames:
      "Forfait {{plan}} requis pour changer votre adresse principale",
    plan_required_for_display_address:
      "Forfait {{plan}} requis pour choisir une adresse affichée",
    plan_required_for_sender_pinning:
      "Forfait {{plan}} requis pour l’épinglage des expéditeurs",
    plan_required_for_reverse_contacts:
      "Forfait {{plan}} requis pour plus de contacts inverses",
    upgrade_perk_aliases: "Plus d'alias",
    upgrade_perk_domains: "Domaines personnalisés",
    upgrade_perk_features: "Fonctionnalités avancées",
    upgrade_perk_storage: "Plus de stockage",
    upgrade_view_plans: "Voir les forfaits",
    usage_filters: "Filtres personnalisés",
    usage_custom_categories: "Catégories personnalisées",
    username_placeholder: "nom d'utilisateur",
    vacation_n_replies_sent: "{{count}} réponses envoyées",
    vacation_one_reply_sent: "1 réponse automatique envoyée",
    vacation_reply_count_one: "{{count}} réponse envoyée",
    vacation_reply_count_other: "{{count}} réponses envoyées",
    vacation_reply_last: "Dernière réponse : {{date}}",
    vacation_reply_tab_label: "Réponse automatique",
    verify_all_records: "Vérifier tous les enregistrements",
    view_dns_records: "Voir les enregistrements DNS",
    search_placeholder: "Rechercher dans les réglages...",
    theme_sync_across_devices: "Synchroniser le thème entre les appareils",
    theme_sync_across_devices_description:
      "Désactivez cette option pour conserver un thème différent sur cet appareil.",
    hide_scrollbars: "Masquer les barres de défilement",
    hide_scrollbars_description:
      "Masque les barres de défilement sur tous vos appareils. Vous pouvez toujours faire défiler les listes et les messages.",
    product_updates: "Nouveautés du produit",
    product_updates_description:
      "Recevez un message quand Aster publie une mise à jour notable",
    product_updates_info:
      "Les annonces de sécurité et de politique arrivent toujours, même lorsque cette option est désactivée. Aster n’enregistre pas si vous ouvrez ces messages ni si vous cliquez dedans.",
    product_updates_turned_off:
      "Les nouveautés du produit sont désactivées. Vous pouvez les réactiver ici.",
    product_updates_save_failed:
      "Votre préférence de nouveautés n’a pas été enregistrée. Réessayez.",
    special_offers: "Offres spéciales",
    special_offers_description:
      "Affichez de temps en temps des offres de forfaits à prix réduit dans l’application. Lorsque cette option est désactivée, vous ne voyez aucune offre et vous n’êtes pas pris en compte dans les résultats des offres.",
    special_offers_save_failed:
      "Votre préférence d’offres spéciales n’a pas été enregistrée. Réessayez.",
    criterion_passkey: "Clé d’accès enregistrée",
    criterion_recovery_codes: "Codes de récupération enregistrés",
    criterion_read_receipts_off: "Accusés de lecture désactivés",
    send_read_receipts_label: "Envoyer des accusés de lecture",
    send_read_receipts_description:
      "Indiquez aux expéditeurs quand vous ouvrez leurs messages.",
    alias_captcha_required: "Complétez le captcha pour créer un alias.",
    attach_public_key_title: "Joindre la clé publique à chaque e-mail",
    attach_public_key_description:
      "Ajoute votre clé publique PGP sous forme de fichier .asc quand vous avez une clé pour l’adresse d’envoi. Les e-mails programmés ne l’incluent pas.",
    obscure_subject_title: "Masquer l’objet des e-mails chiffrés",
    obscure_subject_description:
      "Remplace l’objet visible par trois points lorsqu’un message est chiffré et transporte l’objet réel dans la partie chiffrée",
    info_obscure_subject_title: "Masquer l’objet des e-mails chiffrés",
    info_obscure_subject_description:
      "Les objets circulent normalement en clair : toute personne qui achemine le message peut les lire. Lorsque cette option est activée, un message chiffré part avec trois points à la place de l’objet, et l’objet réel est protégé dans la partie chiffrée. Les destinataires dont l’app de messagerie prend en charge les en-têtes protégés voient l’objet réel. Les autres voient trois points dans leur liste et retrouvent l’objet en haut du message : activez cette option seulement si ce compromis vous convient.",
    browse_folder: "Choisir un dossier",
    money_back_guarantee: "Garantie satisfait ou remboursé de 30 jours",
    plan_every_plan_includes:
      "Chaque forfait inclut le chiffrement de bout en bout, un stockage à accès zéro et des apps open source.",
    cancel_anytime: "Annulez à tout moment",
    billed_annually: "facturé chaque année",
    save_annually_hint: "Économisez 20 % avec l’offre annuelle",
    billing_checkout_cancelled:
      "Paiement annulé. Rien n'a été débité. Vous pouvez réessayer à tout moment depuis les Paramètres.",
    upgrade_resume_title: "Finalisez votre abonnement",
    upgrade_resume_description:
      "Vous avez quitté le paiement avant de payer. Reprenez là où vous vous êtes arrêté.",
    referral_your_discount: "Votre remise",
    referral_discount_active: "Actif",
    referral_discount_redeemed: "Utilisée",
    referral_discount_expired: "Expirée",
    referral_discount_auto_apply:
      "Appliquée automatiquement au paiement, sans code à saisir.",
    referral_discount_expires: "Expire le {{ date }}",
    invite_storage_line:
      "Vous recevez chacun {{ amount }} de stockage supplémentaire",
    invite_storage_note:
      "Créez votre compte gratuit avec ce lien. Le stockage arrive sur les deux comptes dès que vous commencez à utiliser le vôtre.",
    invite_discount_note:
      "Et {{ percent }}% de réduction si vous passez un jour à une offre payante.",
    invite_cta_create_account_storage: "Créer mon compte gratuit",
    invite_friends: "Inviter des amis",
    invite_sidebar_earned: "{{ amount }} obtenus",
    referral_storage_headline:
      "Obtenez {{ amount }} de stockage pour chaque ami qui vous rejoint",
    referral_storage_subhead:
      "Votre ami reçoit aussi {{ amount }}. Le stockage arrive dès qu'il commence à utiliser son compte, jusqu'à {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} obtenus",
    referral_active_referrals: "Actives",
    referral_share_button: "Partager l'invitation",
    referral_show_qr: "Afficher le code QR",
    referral_hide_qr: "Masquer le code QR",
    referral_qr_hint:
      "Pointez l'appareil photo d'un téléphone vers ce code pour ouvrir l'invitation.",
    referral_qr_alt: "Code QR de votre lien d'invitation Aster Mail",
    referral_share_title: "Rejoignez-moi sur Aster Mail",
    referral_share_message:
      "J'utilise Aster Mail pour un e-mail chiffré de bout en bout. Inscrivez-vous avec mon lien et nous recevons chacun {{ amount }} de stockage supplémentaire.",
    referral_shared: "Invitation partagée",
    referral_message_copied: "Message d'invitation copié",
    referral_bonus_gauge_label: "Stockage obtenu",
    referral_bonus_max: "Maximum : {{ value }}",
    referral_status_active: "Active",
    referral_email_all_contacts_hint:
      "Envoie un message à chaque contact de votre carnet d'adresses.",
    referral_claim_title: "Vous avez été invité ?",
    referral_claim_description:
      "Saisissez le code de votre invitation et vous recevrez chacun {{ amount }} de stockage supplémentaire. Vous avez jusqu'au {{ date }} pour l'ajouter.",
    referral_claim_placeholder: "Code d'invitation",
    referral_claim_button: "Ajouter le code",
    referral_claim_success:
      "Invitation ajoutée. Votre stockage arrive après quelques jours d'utilisation d'Aster Mail.",
    referral_claim_invalid: "Ce code d'invitation n'est pas valide.",
    referral_commission_headline:
      "Gagnez {{ percent }}% de chaque paiement de vos amis",
    referral_commission_subhead:
      "Partagez votre lien. Dès qu'un ami s'abonne, vous gagnez une part de chaque paiement qu'il effectue, tant qu'il reste abonné.",
    referral_step_earn_commission:
      "Dès qu'ils s'abonnent, vous gagnez {{ percent }}% de chacun de leurs paiements.",
    referral_share_message_plain:
      "J'utilise Aster Mail pour des e-mails chiffrés de bout en bout. Rejoignez-moi avec mon lien.",
    referral_email_body_plain:
      "Bonjour,\n\nJ'utilise Aster Mail depuis un moment et j'aime beaucoup. Vos e-mails sont stockés chiffrés avec des clés que vous seul détenez, donc ceux qui gèrent le service ne peuvent pas lire votre boîte.\n\nSi vous voulez essayer, voici mon lien d'invitation :\n\n{{ referral_link }}\n\nÀ bientôt",
    referral_claim_window_closed:
      "Le délai pour ajouter un code d'invitation à ce compte est écoulé.",
    referral_claim_already: "Ce compte est déjà associé à une invitation.",
    referral_claim_self:
      "Vous ne pouvez pas utiliser votre propre code d'invitation.",
    domain_purchase_not_released:
      "L’achat de domaines n’est pas encore disponible. Il arrive dans une prochaine mise à jour.",
    domain_step_ownership_title: "Prouvez que ce domaine vous appartient",
    domain_step_mx_title: "Recevez des e-mails sur votre domaine",
    domain_step_spf_title: "Autorisez Aster à envoyer des e-mails en votre nom",
    domain_step_dkim_title: "Signez les e-mails que vous envoyez",
    domain_step_dmarc_title: "Empêchez les autres de se faire passer pour vous",
    domain_step_tlsrpt_title: "Recevez des rapports d’échec de chiffrement",
    domain_health_ok_title: "{{domain}} fonctionne",
    domain_connect_field_type: "Type",
    domain_connect_host_blank: "Laissez vide ou saisissez @",
    domain_connect_at_hint:
      "@ désigne {{domain}} lui-même. Si votre hébergeur DNS n’accepte pas @, laissez ce champ vide.",
    domain_connect_status_found: "Trouvé",
    domain_connect_record_found: "Enregistrement trouvé",
    domain_connect_moving_next: "Passage à l'étape suivante",
    domain_connect_not_found_title: "Pas encore trouvé",
    domain_connect_not_found_body:
      "Les modifications DNS peuvent prendre quelques minutes. Vérifiez à nouveau dans un instant.",
    domain_connect_progress:
      "{{verified}} enregistrements vérifiés sur {{total}}.",
    domain_connect_using_domain: "Aster utilisera {{domain}}",
    domain_connect_howto_signin:
      "Connectez-vous là où vous gérez le DNS de votre domaine. C'est généralement l'entreprise auprès de laquelle vous avez acheté le domaine.",
    domain_connect_howto_open:
      "Ouvrez les paramètres DNS et ajoutez un nouvel enregistrement.",
    domain_connect_howto_fill:
      "Choisissez {{type}} comme type d'enregistrement, puis copiez le nom d'hôte et la valeur ci-dessus dans les champs correspondants.",
    domain_connect_howto_fill_mx:
      "Choisissez MX comme type d'enregistrement, puis copiez le nom d'hôte, la priorité et le serveur de messagerie ci-dessus dans les champs correspondants.",
    domain_connect_howto_save:
      "Enregistrez, puis cliquez sur Vérifier maintenant.",
    domain_connect_ownership_description:
      "Ajoutez cet enregistrement TXT pour qu'Aster confirme que le domaine vous appartient. Les autres enregistrements sont vérifiés une fois celui-ci trouvé.",
    domain_connect_status_missing: "Pas encore trouvé",
    domain_connect_status_checking: "Vérification",
    domain_connect_status_waiting: "Pas encore vérifié",
    domain_connect_how_to: "Comment l'ajouter",
    domain_connect_intro:
      "Utilisez un domaine qui vous appartient pour vos adresses e-mail. Ensuite, vous ajoutez quelques enregistrements DNS, et Aster les vérifie pour vous.",
    domain_connect_no_domain: "Vous n'avez pas de domaine ?",
    domain_connect_buy_link: "Achetez-en un chez Aster",
    domain_connect_title: "Connecter {{domain}}",
    domain_connect_done_title: "{{domain}} est connecté",
    domain_connect_done_body:
      "Votre domaine est prêt. Vous pouvez maintenant créer des adresses qui l'utilisent.",
    domain_connect_saved_note:
      "Tous les enregistrements obligatoires sont en place.",
    domain_connect_finish_later: "Terminer plus tard",
    domain_connect_check_now: "Vérifier maintenant",
    domain_health_ok_body:
      "Vous pouvez envoyer et recevoir des e-mails sur ce domaine, et vos messages sont signés pour arriver en boîte de réception.",
    domain_health_warning_title:
      "Les e-mails fonctionnent, mais risquent d’arriver en indésirables",
    domain_health_warning_body:
      "Vous recevez des e-mails sur ce domaine. Terminez les points ci-dessous pour que vos messages envoyés soient approuvés.",
    domain_health_critical_title: "Vous ne recevez pas d’e-mails",
    domain_health_critical_body:
      "Les e-mails envoyés à ce domaine n’arrivent pas jusqu’à Aster. Corrigez le point ci-dessous et la distribution reprend en quelques minutes.",
    domain_health_unknown_title: "Impossible de lire votre DNS",
    domain_health_unknown_body:
      "Cela signifie généralement que les enregistrements ont été modifiés récemment et ne se sont pas encore propagés. Aster continue de vérifier.",
    domain_health_recheck: "Vérifier maintenant",
    domain_health_checking: "Vérification",
    domain_health_last_checked: "Dernière vérification à {{when}}",
    domain_health_auto_checking:
      "Nouvelle vérification automatique toutes les quelques secondes",
    domain_check_mx_label: "Réception des e-mails",
    domain_check_spf_label: "Autorisation d’envoi",
    domain_check_dkim_label: "Signature des messages",
    domain_check_dmarc_label: "Protection contre l’usurpation",
    domain_check_mx_pass:
      "Les e-mails envoyés à ce domaine arrivent dans votre boîte de réception Aster.",
    domain_check_spf_pass:
      "Les autres fournisseurs acceptent les e-mails qu’Aster envoie pour vous.",
    domain_check_dkim_pass:
      "Vos e-mails sortants sont signés, ils ne sont donc pas considérés comme falsifiés.",
    domain_check_dmarc_pass:
      "Personne d’autre ne peut envoyer d’e-mails en se faisant passer pour votre domaine.",
    domain_check_unknown:
      "Impossible de lire cet enregistrement pour l'instant. Vérification en cours.",
    domain_check_generic_failure:
      "Cet enregistrement n’est pas encore correctement configuré. Ajoutez l’enregistrement ci-dessous pour résoudre le problème.",
    domain_reason_mx_missing:
      "Personne ne peut encore vous écrire. Votre domaine n’a aucune route de messagerie, les messages reviennent donc à l’expéditeur.",
    domain_reason_mx_points_elsewhere:
      "Les e-mails partent vers votre ancien fournisseur, pas vers Aster. Supprimez les anciens enregistrements MX pour que les messages arrivent dans cette boîte.",
    domain_reason_mx_shared:
      "Une partie de vos e-mails peut arriver sur {{detail}} au lieu d'Aster, car cet enregistrement MX a une priorité égale ou supérieure. Supprimez-le pour que tous vos e-mails arrivent dans cette boîte.",
    domain_reason_spf_missing:
      "Vos e-mails risquent d’être rejetés ou marqués comme indésirables, car rien n’indique aux autres fournisseurs qu’Aster peut envoyer pour vous.",
    domain_reason_spf_missing_include:
      "Votre domaine a déjà un enregistrement SPF, mais il ne mentionne pas Aster. Ajoutez-y Aster, sinon vos e-mails risquent d’être rejetés.",
    domain_reason_spf_duplicate_records:
      "Vous avez plusieurs enregistrements SPF. Les fournisseurs les ignorent tous : fusionnez-les en un seul enregistrement.",
    domain_reason_dkim_missing_or_stale:
      "Vos e-mails sortants ne sont pas signés et semblent donc falsifiés. Ajoutez l’enregistrement de signature pour qu’ils soient approuvés.",
    domain_hint_dkim_truncated:
      "Votre enregistrement DKIM est tronqué, ce qui arrive quand un hébergeur DNS limite les valeurs à 255 caractères. Collez la valeur complète ou utilisez une clé plus courte.",
    domain_hint_dkim_quoted:
      "Votre enregistrement DKIM contient des guillemets. Supprimez-les et collez la valeur sur une seule ligne.",
    domain_hint_dkim_other_key:
      "Votre enregistrement DKIM contient une autre clé. Remplacez sa valeur par celle affichée ici.",
    domain_reason_dmarc_missing:
      "N’importe qui peut envoyer des e-mails en se faisant passer pour votre domaine. Ajoutez cet enregistrement une fois les deux précédents en place.",
    domain_fix_show_record: "Afficher l’enregistrement à ajouter",
    domain_fix_hide_record: "Masquer l’enregistrement",
    domain_provider_detected: "Votre DNS est géré par {{provider}}",
    domain_provider_open: "Ouvrir {{provider}}",
    crypto_rate_notice:
      "Lorsque vous choisissez une cryptomonnaie, nous bloquons un taux de change et vous indiquons le montant exact à envoyer. Le taux tient 60 minutes sur tous les réseaux. Rien ne vous est prélevé tant que vous n’envoyez pas le paiement vous-même.",
    crypto_exchange_warning:
      "Payez depuis un portefeuille que vous contrôlez. Si vous envoyez des fonds depuis une plateforme d'échange ou un service de conversion, le paiement provient d'une adresse qui n'est pas la vôtre et le prestataire ne peut pas le rattacher à votre commande. Effectuez le paiement dans le délai indiqué sur la page de paiement.",
    crypto_energy_toggle: "Consommation d’énergie de ces réseaux",
    crypto_energy_btc:
      "Bitcoin : entre 700 et 1 400 kWh estimés par transaction. Source : Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum : entre 0,01 et 0,05 kWh estimés par transaction, et les réseaux qui y règlent leurs transactions, comme Base, consomment encore moins. Source : Ethereum Foundation, citant CCRI, 2026.",
    crypto_energy_l2:
      "Les réseaux qui regroupent les transactions et les règlent ensemble sur Ethereum, comme Base, consomment nettement moins qu’une transaction sur le réseau principal Ethereum. Nous n’avons pas de source primaire que nous soutiendrions pour un chiffre unique, nous n’en publions donc aucun.",
    crypto_energy_xmr:
      "Monero : preuve de travail, minée sur des processeurs génériques. Nous n’avons pas trouvé de chiffre actuel que nous soutiendrions, nous n’en publions donc aucun.",
    crypto_energy_caveat:
      "Ce sont des estimations de tiers et non nos propres mesures, et les chiffres par transaction sont contestés. Nous ne formulons aucune allégation environnementale sur les moyens de paiement.",
    crypto_native_rate_label: "Taux de change",
    crypto_native_last_checked_label: "Dernière vérification",
    crypto_native_rate_value: "Taux appliqué : 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Choisissez une cryptomonnaie pour bloquer votre taux de change. Vous envoyez ensuite le paiement vous-même depuis votre propre portefeuille.",
    feature_1000_emails: "1 000 e-mails",
    fam_kids_tab: "Enfants",
    fam_kids_title: "Adresses réservées pour les enfants",
    fam_kids_subtitle:
      "Réservez dès maintenant une adresse pour votre enfant et laissez-le terminer la configuration plus tard avec son propre mot de passe.",
    fam_kids_seats_used:
      "{{used}} place(s) familiale(s) utilisée(s) sur {{max}}",
    fam_kids_reserve_btn: "Réserver une adresse",
    fam_kids_seats_full:
      "Votre groupe familial est complet. Libérez une place pour réserver une autre adresse.",
    fam_kids_empty: "Aucune adresse réservée pour l’instant.",
    fam_kids_username_label: "Adresse",
    fam_kids_username_ph: "son nom d’utilisateur",
    fam_kids_info_title: "Adresses réservées aux enfants",
    fam_kids_info_desc:
      "L’adresse est réservée à votre enfant et bloquée pour tout le monde. Plus tard, votre enfant ou vous terminez la configuration avec un mot de passe privé. Cela crée un vrai compte à accès zéro qui rejoint automatiquement votre famille.",
    fam_kids_nickname_label: "Surnom (facultatif)",
    fam_kids_nickname_ph: "par exemple, Louis",
    fam_kids_storage_label: "Stockage pour cette adresse",
    fam_kids_checking: "Vérification de la disponibilité...",
    fam_kids_available: "Disponible",
    fam_kids_taken: "Déjà pris",
    fam_kids_reserved_taken: "Déjà réservé",
    fam_kids_invalid: "Nom d’utilisateur non valide",
    fam_kids_consent_label:
      "Je confirme être le parent ou le tuteur légal de cet enfant et je consens à la création d’un compte pour lui.",
    fam_kids_consent_required:
      "Confirmez le consentement parental pour continuer.",
    fam_kids_link_hint:
      "Toute personne disposant du lien peut configurer cette adresse. Ne le partagez qu’avec votre enfant et régénérez-le en cas de fuite.",
    fam_kids_create: "Réserver",
    fam_kids_creating: "Réservation...",
    fam_kids_cancel: "Annuler",
    fam_kids_created: "Adresse réservée, lien copié",
    fam_kids_address_reserved: "Adresse réservée",
    fam_kids_create_failed: "Impossible de réserver cette adresse. Réessayez.",
    fam_kids_copy_link: "Copier le lien de configuration",
    fam_kids_link_copied: "Lien de configuration copié",
    fam_kids_regenerate: "Régénérer le lien",
    fam_kids_regenerated: "Nouveau lien généré",
    fam_kids_setup_now: "Configurer maintenant",
    fam_kids_release: "Libérer",
    fam_kids_released: "Réservation libérée",
    fam_kids_release_confirm:
      "Libérer cette adresse réservée ? Elle redeviendra disponible pour tout le monde.",
    fam_kids_status_reserved: "Réservée",
    fam_kids_status_claimed: "Active",
    fam_kids_claimed_active: "Compte configuré et rattaché à votre famille",
    fam_kids_load_failed: "Impossible de charger les réservations. Réessayez.",
    fam_kids_claim_setup_for: "Configuration de {{address}}",
    fam_kids_claim_intro:
      "Choisissez un mot de passe pour terminer la configuration de cette adresse familiale.",
    fam_kids_claim_invalid_title: "Ce lien n’est plus valide",
    fam_kids_claim_invalid_body:
      "Ce lien a expiré, a déjà été utilisé ou a été retiré. Demandez-en un nouveau au propriétaire de la famille.",
    fam_kids_claim_signed_in_title: "Vous êtes connecté à un autre compte",
    fam_kids_claim_signed_in_body:
      "Ce lien configure un nouveau compte enfant. Ouvrez-le dans une fenêtre de navigation privée ou copiez-le pour l’utiliser sur l’appareil de votre enfant.",
    fam_kids_release_modal_title: "Libérer cette adresse ?",
    fam_kids_release_modal_body:
      "{{address}} redeviendra disponible à l’inscription pour tout le monde. Cette action est irréversible.",
    fam_kids_release_btn: "Libérer",
    fam_org_event_address_reserved: "Adresse réservée",
    fam_org_event_reservation_released: "Réservation libérée",
    fam_org_event_shared_mailbox_created: "Boîte partagée créée",
    fam_org_event_shared_mailbox_deleted: "Boîte partagée supprimée",
    fam_org_event_shared_mailbox_grant_added:
      "Accès à la boîte partagée accordé",
    fam_org_event_shared_mailbox_grant_revoked:
      "Accès à la boîte partagée retiré",
    fam_org_event_shared_mailbox_rotated:
      "Clés de la boîte partagée renouvelées",
    fam_org_event_consent_request_created: "Consentement demandé",
    fam_org_event_consent_declined: "Consentement refusé",
    fam_org_event_consent_all_accepted: "Consentement terminé",
    fam_org_activity_address_reserved:
      "{{actor}} a réservé une adresse pour un enfant",
    fam_org_activity_reservation_released:
      "{{actor}} a libéré une adresse réservée",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} a créé une boîte partagée",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} a supprimé une boîte partagée",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} a donné accès à une boîte partagée",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} a retiré l’accès à une boîte partagée",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} a renouvelé les clés d’une boîte partagée",
    fam_org_activity_group_member_added:
      "{{actor}} a ajouté {{target}} à un groupe",
    fam_org_activity_group_member_added_generic:
      "{{actor}} a ajouté une personne à un groupe",
    fam_org_activity_group_member_removed:
      "{{actor}} a retiré {{target}} d’un groupe",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} a retiré une personne d’un groupe",
    fam_org_activity_consent_request_created:
      "{{actor}} a demandé un consentement",
    fam_org_activity_consent_declined:
      "{{actor}} a refusé une demande de consentement",
    fam_org_activity_consent_all_accepted:
      "Tout le monde a accepté la demande de consentement",
    color_theme_pink: "Rose vif",
    color_theme_emerald: "Émeraude",
    color_theme_black: "Noir",
    sign_out_everywhere_success_one: "Déconnecté de {{count}} autre session",
    sign_out_everywhere_success_other:
      "Déconnecté de {{count}} autres sessions",
    deleted_emails_count_one: "{{count}} e-mail supprimé",
    deleted_emails_count_other: "{{count}} e-mails supprimés",
    external_account_count_one: "{{count}} compte externe",
    external_account_count_other: "{{count}} comptes externes",
    email_count_one: "{{count}} e-mail",
    email_count_other: "{{count}} e-mails",
    allowed_senders_count_one: "{{count}} expéditeur autorisé",
    allowed_senders_count_other: "{{count}} expéditeurs autorisés",
    blocked_senders_count_one: "{{count}} expéditeur bloqué",
    blocked_senders_count_other: "{{count}} expéditeurs bloqués",
    plan_domains_count_one: "{{count}} domaine",
    plan_domains_count_other: "{{count}} domaines",
    forwarding_rules_count_one: "{{count}} règle de transfert",
    forwarding_rules_count_other: "{{count}} règles de transfert",
    export_complete_errors_one: "{{count}} message n'a pas pu être exporté.",
    export_complete_errors_other:
      "{{count}} messages n'ont pas pu être exportés.",
    export_complete_skipped_undecryptable_one:
      "{{count}} message n'a pas pu être déchiffré et a été exclu de cette archive.",
    export_complete_skipped_undecryptable_other:
      "{{count}} messages n'ont pas pu être déchiffrés et ont été exclus de cette archive.",
    export_complete_skipped_attachments_one:
      "{{count}} pièce jointe n'a pas pu être déchiffrée et a été exclue de cette archive.",
    export_complete_changed_attachments_one:
      "{{count}} pièce jointe ne correspond pas aux fichiers envoyés avec son message. Elle figure tout de même dans cette archive.",
    export_complete_skipped_attachments_other:
      "{{count}} pièces jointes n'ont pas pu être déchiffrées et ont été exclues de cette archive.",
    export_complete_changed_attachments_other:
      "{{count}} pièces jointes ne correspondent pas aux fichiers envoyés avec leurs messages. Elles figurent tout de même dans cette archive.",
    fam_consent_body_one:
      "Cette modification concerne l'ensemble de votre forfait familial. Aster envoie une demande de consentement à {{count}} membre. La modification ne prend effet qu'une fois que tous les membres l'ont acceptée.",
    fam_consent_body_other:
      "Cette modification concerne l'ensemble de votre forfait familial. Aster envoie une demande de consentement à {{count}} membres. La modification ne prend effet qu'une fois que tous les membres l'ont acceptée.",
    purge_confirm_message_one:
      "{{count}} e-mail importé depuis {{email}} sera supprimé définitivement. Cette action est irréversible.",
    purge_confirm_message_other:
      "Les {{count}} e-mails importés depuis {{email}} seront supprimés définitivement. Cette action est irréversible.",
    alias_export_summary_one: "{{count}} entrée répartie sur {{files}}.",
    alias_export_summary_other: "{{count}} entrées réparties sur {{files}}.",
    app_lock_attempts_remaining_one: "{{count}} tentative restante",
    app_lock_attempts_remaining_other: "{{count}} tentatives restantes",
    vacation_reply_count: "{{count}} réponses envoyées",
    vacation_n_replies_sent_one: "{{count}} réponse envoyée",
    vacation_n_replies_sent_other: "{{count}} réponses envoyées",
    dev_databases_count: "{{count}} bases de données",
    fam_org_activity_events_one: "{{count}} événement",
    fam_org_activity_events_other: "{{count}} événements",
    family_activity_events_one: "{{count}} événement",
    family_activity_events_other: "{{count}} événements",
    fam_org_2fa_banner_one:
      "{{count}} membre n'a pas activé l'authentification à deux facteurs",
    fam_org_2fa_banner_other:
      "{{count}} membres n'ont pas activé l'authentification à deux facteurs",
    family_security_warning_2fa_one:
      "{{count}} membre n'a pas activé l'authentification à deux facteurs",
    family_security_warning_2fa_other:
      "{{count}} membres n'ont pas activé l'authentification à deux facteurs",
    fam_org_sec_session_count_one: "{{count}} session active",
    fam_org_sec_session_count_other: "{{count}} sessions actives",
    fam_org_stat_seats_available_one: "{{count}} place disponible",
    fam_org_stat_seats_available_other: "{{count}} places disponibles",
    fam_org_members_count_one:
      "{{used}} places sur {{max}} utilisées, {{count}} place disponible",
    fam_org_members_count_other:
      "{{used}} places sur {{max}} utilisées, {{count}} places disponibles",
    account_paused_tooltip: "La synchronisation de ce compte est suspendue.",
    category_info_newsletters:
      "Résumés et listes de diffusion auxquels vous êtes abonné.",
    category_info_transactions:
      "Commandes, paiements et reçus des boutiques et services.",
    category_newsletters: "Newsletters",
    category_transactions: "Achats",
    gmail_app_password_notice:
      "Ce fournisseur exige un mot de passe d’application. Le mot de passe habituel de votre compte ne fonctionne pas.",
    gmail_sync_intro:
      "Aster importe tous vos messages, y compris les messages archivés, les messages envoyés et les libellés. Pour vous connecter, créez un mot de passe d’application, puis collez-le dans Aster.",
    gmail_sync_note_unavailable:
      "Si vous ne voyez pas les mots de passe d’application, activez la validation en deux étapes, puis vérifiez à nouveau. Ils ne sont pas disponibles pour les comptes qui utilisent uniquement des clés de sécurité, les comptes inscrits au Programme Protection Avancée et certains comptes professionnels ou scolaires.",
    gmail_sync_step_1:
      "Activez la validation en deux étapes pour votre compte si ce n’est pas déjà fait.",
    gmail_sync_step_2: "Créez un mot de passe d’application et copiez-le.",
    gmail_sync_step_3:
      "Dans les paramètres de votre messagerie, cochez « Afficher dans IMAP » pour « Tous les messages », « Messages envoyés » et vos libellés, puis réglez les limites de taille des dossiers sur « Ne pas limiter ».",
    gmail_wizard_app_password_error_body:
      "Le mot de passe habituel de votre compte ne fonctionne pas ici. Activez la validation en deux étapes, créez un mot de passe d’application, puis collez-le ci-dessus.",
    gmail_wizard_app_password_error_title: "Ce mot de passe a été refusé",
    gmail_wizard_connect: "Connecter la boîte aux lettres",
    gmail_wizard_step_1_body:
      "Votre compte doit utiliser la validation en deux étapes pour créer des mots de passe d’application. Si elle est déjà activée, passez à l’étape suivante.",
    gmail_wizard_step_1_title: "Activez la validation en deux étapes",
    gmail_wizard_step_2_body:
      "Sur la page « Mots de passe des applications », saisissez un nom comme Aster, puis cliquez sur « Créer ». Copiez le mot de passe de 16 caractères qui s’affiche, car il n’apparaît qu’une seule fois.",
    gmail_wizard_step_3_body:
      "Les paramètres de votre messagerie déterminent les messages qu’Aster peut importer. Dans l’onglet « Libellés », cochez « Afficher dans IMAP » pour « Tous les messages », « Messages envoyés » et chacun de vos libellés. Dans l’onglet « Transfert et POP/IMAP », réglez les limites de taille des dossiers sur « Ne pas limiter », puis cliquez sur « Enregistrer les modifications ».",
    gmail_wizard_step_4_body:
      "Utilisez l’adresse du compte pour lequel vous avez créé le mot de passe d’application.",
    gmail_wizard_step_3_labels_action: "Ouvrir les paramètres des libellés",
    gmail_wizard_step_3_imap_action: "Ouvrir les paramètres IMAP",
    gmail_wizard_step_5_title: "Collez le mot de passe d’application",
    gmail_wizard_step_5_body:
      "Collez le mot de passe d’application ci-dessous, avec ou sans espaces. Aster le stocke chiffré et l’utilise uniquement pour synchroniser cette boîte aux lettres.",
    gmail_wizard_import_note:
      "Aster importe tous vos messages, y compris les messages archivés, les messages envoyés et les libellés. L’import d’une grande boîte aux lettres peut prendre quelques jours, et vous pouvez continuer à utiliser Aster pendant ce temps.",
    gmail_wizard_title: "Connectez votre boîte aux lettres",
    protocol_desc_imap:
      "Récupère les nouveaux e-mails et les dossiers. Les modifications ne sont pas répercutées.",
    protocol_desc_pop3:
      "Récupère les nouveaux e-mails de votre boîte de réception uniquement.",
    protocol_tooltip_imap:
      "Aster récupère les nouveaux e-mails et les dossiers de ce compte. Les modifications, comme les suppressions, ne sont répercutées dans aucun sens.",
    protocol_tooltip_jmap:
      "JMAP est un protocole de synchronisation moderne que peu de fournisseurs prennent en charge.",
    protocol_tooltip_pop3:
      "Aster récupère uniquement les nouveaux e-mails de la boîte de réception de ce compte. Les modifications, comme les suppressions, ne sont répercutées dans aucun sens.",
    remove_account_tooltip: "Retirer le compte",
    show_side_panel_description:
      "Gardez vos contacts et d’autres outils dans un panneau à côté de vos messages.",
    sidebar_layout: "Disposition de la barre latérale",
    reset_sidebar_layout: "Réinitialiser la disposition",
    sidebar_mail_section_description:
      "La boîte de réception apparaît toujours dans la barre latérale.",
    sidebar_show_all_folders: "Afficher tous les dossiers",
    sidebar_show_all_folders_description:
      "Affiche tous les dossiers dans la barre latérale, pas seulement les cinq premiers.",
    sidebar_spam_unread_count:
      "Afficher le nombre de non lus dans Indésirables",
    sidebar_spam_unread_count_description:
      "Affiche le nombre de messages non lus dans Indésirables, pour ne pas manquer un vrai message arrivé là par erreur.",
    sidebar_label_unread_count:
      "Afficher le nombre de non lus sur les libellés",
    sidebar_label_unread_count_description:
      "Affiche le nombre de conversations non lues pour chaque libellé.",
    sidebar_move_section_up: "Monter {{name}}",
    sidebar_move_section_down: "Descendre {{name}}",
    screener_tab: "Filtre d'expéditeurs",
    screener_title: "Filtre d'expéditeurs",
    screener_description:
      "Retenez les e-mails des personnes qui ne vous ont jamais écrit jusqu'à ce que vous décidiez.",
    screener_hold: "Retenir les e-mails des nouveaux expéditeurs",
    screener_hold_description:
      "Les personnes déjà présentes dans votre boîte continuent de vous joindre.",
    screener_scope: "Filtrer les e-mails envoyés à",
    screener_scope_description:
      "Les alias avec épinglage d'expéditeurs sont ignorés, car l'épinglage décide déjà qui les joint.",
    screener_scope_all: "Toutes les adresses",
    screener_scope_some: "Seulement certaines adresses",
    screener_scope_pinned:
      "L'épinglage d'expéditeurs décide déjà qui joint cet alias",
    screener_scope_none:
      "Choisissez au moins une adresse, ou filtrez-les toutes.",
    screener_undecided: "Si vous ne décidez pas",
    screener_undecided_description:
      "Ce qui arrive aux e-mails des expéditeurs auxquels vous ne répondez jamais.",
    screener_undecided_keep: "Continuer d'attendre",
    screener_undecided_30: "Supprimer après 30 jours",
    screener_undecided_90: "Supprimer après 90 jours",
    screener_notify: "M'avertir des nouveaux expéditeurs",
    screener_notify_description:
      "Recevez une notification quand quelqu'un de nouveau attend.",
    screener_bypass_title: "Laisser passer sans demander",
    screener_bypass_description:
      "Les e-mails de ces personnes ne passent pas par le filtre.",
    screener_bypass_contacts: "Personnes de vos contacts",
    screener_bypass_contacts_description:
      "Vérifié sur votre appareil. Vos contacts ne le quittent jamais.",
    screener_bypass_sent_to: "Personnes à qui vous avez écrit",
    screener_bypass_replies: "Réponses à vos e-mails",
    screener_bypass_allowlist: "Expéditeurs de votre liste autorisée",
    screener_decisions_title: "Vos décisions",
    screener_decisions_description:
      "Changez d'avis sur toute personne acceptée ou bloquée.",
    screener_decisions_search: "Rechercher des expéditeurs...",
    screener_decisions_empty: "Vous n'avez encore pris aucune décision.",
    screener_decisions_no_match:
      "Aucun expéditeur ne correspond à votre recherche.",
    screener_decision_let_in: "Accepté",
    screener_decision_block: "Bloqué complètement",
    screener_decision_spam: "Envoyé vers Indésirables",
    screener_decision_label: "Décision pour {{email}}",
    screener_decisions_more: "Afficher plus",
    screener_decisions_failed: "Impossible de charger vos décisions.",
    screener_decision_changed: "Décision mise à jour",
    screener_footer:
      "Les expéditeurs acceptés passent toujours par le filtre anti-spam. Les expéditeurs bloqués apparaissent aussi dans Bloqués.",
    screener_settings_failed: "Impossible de charger les réglages du filtre.",
    other_mail_apps: "Aster Bridge",
    hint_invite_friends: "Partagez votre lien et gagnez des récompenses",
    hint_other_mail_apps:
      "Utilisez Aster Mail dans des apps comme Thunderbird et Apple Mail",
    sidebar_layout_description:
      "Faites glisser les éléments dans l’ordre de votre choix. Désactivez ceux que vous n’utilisez pas.",
    sidebar_more_description:
      "Les éléments sous Plus restent masqués jusqu’à ce que vous l’ouvriez.",
    sidebar_moved: "{{name}} déplacé en position {{position}} sur {{total}}",
    sidebar_drag_handle: "Faire glisser pour déplacer {{name}}",
    category_muted_toast:
      "{{name}} : notifications coupées. Vous n’en recevrez plus.",
    category_unmuted_toast:
      "{{name}} : notifications réactivées. Vous en recevrez à nouveau.",
  },
  mail: {
    move_to_to_field: "Déplacer vers À",
    move_to_cc_field: "Déplacer vers Cc",
    move_to_bcc_field: "Déplacer vers Cci",
    recipient_options: "Options pour {email}",
    edit_recipient_address: "Modifier l’adresse du destinataire",
    remove_recipient: "Retirer {email}",
    resize_reading_pane: "Redimensionner le volet de lecture",
    image_size_prompt_title: "Réduire la taille des images de ce message ?",
    image_size_prompt_description:
      "Les images plus petites s’envoient plus vite et respectent les limites de taille des autres fournisseurs de messagerie. La taille d’origine conserve tous les détails.",
    image_size_reduce: "Réduire la taille des images",
    image_size_original: "Conserver la taille d’origine",
    link_menu_open: "Ouvrir le lien",
    link_menu_copy: "Copier le lien",
    image_viewer_title: "Image",
    image_menu_view: "Afficher l'image",
    image_menu_copy_link: "Copier l'adresse du lien",
    image_menu_copy: "Copier l'image",
    image_menu_save: "Enregistrer l'image",
    image_copied: "Image copiée dans le presse-papiers",
    image_copy_failed: "Impossible de copier l'image. Réessayez.",
    image_save_failed: "Impossible d'enregistrer l'image. Réessayez.",
    alias_view_sent: "Voir les messages envoyés",
    alias_direction_label: "Direction du courrier",
    alias_direction_all: "Tous",
    alias_direction_received: "Reçus",
    alias_direction_sent: "Envoyés",
    alias_sent_indexing:
      "Les anciens messages envoyés sont en cours d'indexation.",
    bulk_archive_title: "Archiver {{count}} e-mails ?",
    bulk_archive_title_one: "Archiver 1 e-mail ?",
    bulk_archive_title_other: "Archiver {{count}} e-mails ?",
    bulk_delete_title: "Supprimer définitivement {{count}} e-mails ?",
    bulk_delete_title_one: "Supprimer définitivement 1 e-mail ?",
    bulk_delete_title_other: "Supprimer définitivement {{count}} e-mails ?",
    bulk_trash_title: "Déplacer {{count}} e-mails vers la corbeille ?",
    bulk_trash_title_one: "Déplacer 1 e-mail vers la corbeille ?",
    bulk_trash_title_other: "Déplacer {{count}} e-mails vers la corbeille ?",
    sender_rule_confirm: "Créer la règle",
    sender_rule_name: "{{sender}} vers {{category}}",
    sender_identity_rotated:
      "L'identité de chiffrement de cet expéditeur a changé depuis votre dernier échange de messages. Si vous ne vous y attendiez pas, confirmez-le avec cette personne par un autre moyen.",
    sender_identity_downgraded:
      "Les messages de cet expéditeur ne bénéficient plus de la protection post-quantique. Si vous ne vous y attendiez pas, confirmez-le avec cette personne par un autre moyen.",
    accept_handshake_change: "Accepter la modification",
    accept_handshake_change_failed:
      "La modification n'a pas pu être enregistrée. Pour réessayer, choisissez Accepter la modification.",
    recipient_handshake_lowered:
      "{{email}} utilise désormais une version de chiffrement antérieure, ce qui arrive lorsque cette personne ajoute une app comme Aster Bridge. Vos messages restent chiffrés de bout en bout et conservent la protection post-quantique. Si vous ne vous y attendiez pas, vérifiez-le auprès d'elle par un autre moyen.",
    recipient_handshake_unsigned:
      "Aster n'a pas pu vérifier la signature du compte sur les clés de {{email}}. Avant d'envoyer quoi que ce soit de sensible, confirmez son identité par un autre moyen.",
    recipient_handshake_older_opening:
      "Un message de {{email}} utilise une version de chiffrement antérieure, ce qui arrive lorsque cette personne envoie depuis une app comme Aster Bridge. Vos échanges restent chiffrés de bout en bout et conservent la protection post-quantique. Si vous ne vous y attendiez pas, vérifiez-le auprès d'elle par un autre moyen.",
    recipient_lane_key_missing:
      "Aster ne trouve pas la clé de récupération actuelle de {{email}}, vos messages à cette personne n'incluent donc pas de copie de récupération. Ils restent chiffrés de bout en bout. Si vous ne vous y attendiez pas, vérifiez avec cette personne par un autre moyen.",
    recipient_identity_downgraded:
      "Les messages envoyés à {{email}} ne bénéficient plus de la protection post-quantique. Si vous ne vous y attendiez pas, confirmez-le avec cette personne par un autre moyen.",
    sender_identity_unreadable:
      "La clé de chiffrement enregistrée de cet expéditeur est illisible sur cet appareil, ce message ne peut donc pas être vérifié. Pour vérifier de nouveau ses messages, confirmez la clé avec cette personne par un autre moyen, puis choisissez Faire confiance à la nouvelle clé.",
    repeated_delivery:
      "Ce message est arrivé plus d'une fois. Si vous n'attendiez pas de seconde copie, confirmez-le avec l'expéditeur par un autre moyen.",
    sender_identity_unverified:
      "Impossible de vérifier que ce message provient de cet expéditeur. Si vous ne l'attendiez pas, confirmez-le auprès de cette personne par un autre moyen.",
    sender_identity_mismatch:
      "Ce message a été chiffré avec une clé qui ne correspond pas à la clé publiée par cet expéditeur. Ne vous y fiez pas avant d'avoir confirmé sa clé auprès de cette personne par un autre moyen.",
    recipient_identity_changed:
      "La clé de chiffrement de {{email}} a changé. Si vous ne vous y attendiez pas, confirmez ce changement avec cette personne par un autre moyen avant d'envoyer des informations sensibles.",
    message_password_requirements:
      "Utilisez au moins 12 caractères, avec un chiffre, un symbole ou des majuscules et des minuscules.",
    recipient_identity_unconfirmed:
      "Cet appareil n'a pas encore confirmé la clé de chiffrement de {{email}}. Vous pouvez la confirmer à tout moment.",
    recipient_identity_untrusted:
      "La clé de chiffrement de {{email}} a changé et la nouvelle clé ne peut pas être confirmée. Pour écrire à cette adresse, confirmez le changement avec cette personne par un autre moyen, puis choisissez Faire confiance à la nouvelle clé.",
    recipient_identity_retired:
      "La clé de chiffrement proposée pour {{email}} est une ancienne clé qui a été remplacée, elle ne peut donc pas être approuvée. Pour écrire à cette adresse, confirmez sa clé actuelle par un autre moyen.",
    sender_identity_retired:
      "La clé de chiffrement de cet expéditeur est une ancienne clé qui a été remplacée, elle ne peut donc pas être approuvée. Confirmez sa clé actuelle par un autre moyen.",
    trust_new_key: "Faire confiance à la nouvelle clé",
    trust_new_key_failed:
      "La clé de chiffrement a changé ou n'a pas pu être vérifiée. Elle n'a donc pas été approuvée. Pour examiner la clé actuelle, réessayez.",
    load_all_thread_messages: "Charger tous les messages",
    move_to_category: "Déplacer vers la catégorie",
    menu_applies_to_selection: "S'applique à {count} sélectionnés",
    menu_applies_to_all: "S'applique aux {count} messages",
    menu_applies_to_all_one: "S'applique à {count} message",
    moved_to_category: "Déplacé vers la catégorie",
    drop_to_move_here: "Déposez ici pour déplacer",
    tab_new_count: "nouveau(x)",
    tab_unread_count: "{{count}} non lus",
    tab_unread_count_one: "{{count}} non lu",
    category_empty_primary_title: "Rien dans la boîte de réception",
    category_empty_primary_desc:
      "Vos messages personnels et vos conversations apparaîtront ici.",
    category_empty_promotions_title: "Aucun bon plan",
    category_empty_promotions_desc:
      "Les bons plans, promotions et e-mails marketing apparaîtront ici, à l'écart du reste de votre courrier.",
    category_empty_social_title: "Aucune actualité sociale",
    category_empty_social_desc:
      "Les messages des réseaux sociaux et des communautés apparaîtront ici.",
    category_empty_updates_title: "Aucune notification",
    category_empty_updates_desc:
      "Les reçus, confirmations et factures apparaîtront ici.",
    category_empty_forums_title: "Aucune discussion",
    category_empty_forums_desc:
      "Les messages des listes de diffusion et groupes de discussion apparaîtront ici.",
    category_empty_finance_title: "Aucun e-mail financier",
    category_empty_finance_desc:
      "Les relevés, factures et alertes des banques et services financiers apparaîtront ici.",
    category_empty_travel_title: "Aucun e-mail de voyage",
    category_empty_travel_desc:
      "Les réservations, itinéraires et confirmations apparaîtront ici.",
    category_empty_shopping_title: "Aucun e-mail d'achat",
    category_empty_shopping_desc:
      "Les confirmations de commande et mises à jour de livraison apparaîtront ici.",
    category_empty_newsletters_title: "Aucune lettre d’information",
    category_empty_newsletters_desc:
      "Les lettres d’information et listes de diffusion auxquelles vous êtes abonné apparaissent ici.",
    category_empty_transactions_title: "Aucun reçu",
    category_empty_transactions_desc:
      "Les commandes, paiements et reçus des boutiques et des services apparaissent ici.",
    filter_empty_title: "Aucun message ne correspond à ce filtre",
    filter_empty_clear: "Effacer le filtre",
    category_empty_custom_desc:
      "Les e-mails correspondant aux règles de cette catégorie apparaîtront ici.",
    block_sender_on_alias: "Bloquer l'expéditeur sur l'alias",
    block_sender_on_alias_success: "{{sender}} bloqué sur {{alias}}",
    block_sender_on_alias_failed:
      "Impossible de bloquer cet expéditeur. Réessayez.",
    block_sender_on_alias_tooltip:
      "Empêcher cet expéditeur de joindre {{alias}}",
    encrypted_message_unavailable:
      "Impossible de déchiffrer ce message. L'expéditeur a peut-être utilisé une clé obsolète.",
    pgp_password_protected_title: "Message protégé par mot de passe",
    pgp_password_protected_description:
      "L'expéditeur a chiffré ce message avec un mot de passe. Saisissez le mot de passe qu'il vous a communiqué pour le lire.",
    pgp_password_placeholder: "Mot de passe",
    pgp_password_decrypt: "Déchiffrer",
    pgp_password_decrypting: "Déchiffrement...",
    pgp_password_incorrect:
      "Ce mot de passe n'a pas fonctionné. Vérifiez-le auprès de l'expéditeur et réessayez.",
    inbox: "Boîte de réception",
    sent: "Envoyés",
    drafts: "Brouillons",
    starred: "Suivis",
    archive: "Archiver",
    archive_action: "Archiver",
    spam: "Indésirables",
    trash: "Corbeille",
    scheduled: "Programmés",
    snoozed: "En veille",
    all_mail: "Tous les courriers",
    compose: "Rédiger",
    primary: "Principal",
    social: "Réseaux sociaux",
    promotions: "Promotions",
    updates: "Mises à jour",
    forums: "Forums",
    purchases: "Achats",
    all: "Tout",
    reply: "Répondre",
    reply_all: "Répondre à tous",
    react: "Réagir",
    you_reacted_with: "Vous avez réagi avec {{emoji}}",
    reaction_sent: "Réaction envoyée",
    reacted_with: "{{name}} a réagi avec {{emoji}}",
    forward: "Transférer",
    to: "À",
    cc: "Cc",
    bcc: "Cci",
    subject: "Objet",
    from: "De",
    date: "Date",
    attachments: "Pièces jointes",
    translation_offer: "Ce message est en {{language}}.",
    translation_translate: "Traduire",
    translation_translate_to: "Traduire en {{language}}",
    translation_message_language: "Langue du message",
    translation_offer_download:
      "Ce message est en {{language}}. Le traduire télécharge un pack linguistique.",
    translation_translate_download: "Traduire (téléchargement de {{size}})",
    translation_in_progress: "Traduction sur votre appareil…",
    translation_translated_from: "Traduit du {{language}} sur votre appareil.",
    translation_limited_quality:
      "La qualité de la traduction peut être moindre pour cette langue.",
    translation_show_original: "Afficher l'original",
    translation_show_translation: "Afficher la traduction",
    translation_showing_original: "Affichage du message d'origine.",
    translation_unavailable: "Impossible de traduire ce message.",

    no_subject: "(Sans objet)",
    no_messages: "Aucun message",
    select_message_to_read: "Sélectionnez un message à lire",
    unread: "Non lu",
    mark_as_read: "Marquer comme lu",
    mark_as_unread: "Marquer comme non lu",
    find_emails_from: "Rechercher les e-mails de {{sender}}",
    move_to: "Déplacer vers",
    label: "Libellé",
    send: "Envoyer",
    discard: "Supprimer",
    save_draft: "Enregistrer le brouillon",
    back: "Retour",
    archiving: "Archivage...",
    mark_as_spam: "Marquer comme indésirable",
    marking_as_spam: "Marquage comme indésirable...",
    move_to_trash: "Déplacer vers la corbeille",
    moving_to_trash: "Déplacement vers la corbeille...",
    delete_permanently: "Supprimer définitivement",
    deleting_permanently: "Suppression définitive...",
    sending_in: "Envoi dans",
    press_to_undo: "pour annuler",
    tap_undo_to_cancel: "Appuyez sur annuler pour annuler",
    cancel_sending: "Annuler l'envoi de l'e-mail",
    send_immediately: "Envoyer l'e-mail immédiatement",
    new_message: "Nouveau message",
    expand_compose: "Agrandir la fenêtre de rédaction",
    minimize_compose: "Réduire la fenêtre de rédaction",
    resize_compose: "Redimensionner la fenêtre de rédaction",
    resize_image: "Redimensionner l'image",
    image_options: "Options de l’image",
    image_size_small: "Petite",
    image_size_best_fit: "Ajustée",
    image_size_actual: "Taille d’origine",
    image_edit_alt_text: "Modifier le texte alternatif",
    image_alt_text_label: "Texte alternatif",
    close_compose: "Fermer la fenêtre de rédaction",
    enter_fullscreen: "Passer en plein écran",
    exit_fullscreen: "Quitter le plein écran",
    draft: "Brouillon",
    to_label: "À",
    cc_label: "Cc",
    bcc_label: "Cci",
    encrypted: "Chiffré",
    snooze: "Mise en veille",
    unsnooze: "Sortir de veille",
    pin: "Épingler",
    pin_to_top: "Épingler en haut",
    unpin: "Désépingler",
    mute: "Couper le son",
    print: "Imprimer",
    view_source: "Voir la source",
    show_plain_text: "Afficher en texte brut",
    show_original: "Afficher l'original",
    share: "Partager",
    removing_returns_to_sent:
      "Si vous le retirez du dossier, il revient dans les messages envoyés.",
    move_to_folder: "Déplacer vers un dossier",
    apply_label: "Appliquer un libellé",
    select: "Sélectionner",
    selected: "sélectionné(s)",
    mark_all_read: "Tout marquer comme lu",
    empty_trash: "Vider la corbeille",
    empty_spam: "Vider les indésirables",
    report_phishing: "Signaler l'hameçonnage",
    not_spam: "Non indésirable",
    not_spam_reports_domains:
      "Cette action signale à Aster le domaine de l’expéditeur, ceux des liens du message et un hachage de l’adresse de l’expéditeur.",
    pending_send_failed: "Impossible d’envoyer ce message.",
    pending_send_offline:
      "En attente de connexion. Ce message sera envoyé dès que vous serez de nouveau en ligne.",
    offline_saved_copy:
      "Vous êtes hors ligne. Ceci est la copie enregistrée sur cet appareil.",
    send_failed_title: "Ce message n’a pas été remis.",
    send_failed_help: "Vérifiez l’adresse, puis envoyez à nouveau le message.",
    spam_reasons_title: "Ce message a été déplacé vers les indésirables",
    spam_reason_content_analysis:
      "Le contenu de ce message ressemble à un courrier indésirable",
    spam_reason_spf_fail: "L'expéditeur a échoué à la vérification SPF",
    spam_reason_dkim_fail:
      "Le message a échoué à la vérification de la signature DKIM",
    spam_reason_dmarc_fail:
      "Le domaine de l'expéditeur a échoué à l'authentification DMARC",
    spam_reason_missing_headers:
      "Le message ne contient pas les en-têtes d'e-mail standard",
    spam_reason_reply_to_mismatch:
      "L'adresse de réponse ne correspond pas à l'expéditeur",
    spam_reason_future_dated: "Le message est daté dans le futur",
    spam_reason_phishing_url:
      "Il contient un lien figurant sur une liste de blocage d'hameçonnage",
    spam_reason_phishing_domain:
      "Il pointe vers un domaine associé à l'hameçonnage",
    spam_reason_user_spam_learning:
      "Vous avez déjà signalé des courriers indésirables provenant du domaine de cet expéditeur",
    spam_reason_global_domain_reputation:
      "Le domaine de l'expéditeur a une mauvaise réputation",
    spam_reason_auth_hard_fail: "L'expéditeur n'a pas pu être authentifié",
    spam_reason_sender_marked_spam:
      "Vous avez marqué cet expéditeur comme indésirable",
    block_sender: "Bloquer l'expéditeur",
    unblock_sender: "Débloquer l'expéditeur",
    unsubscribe: "Se désabonner",
    copy_code: "Copier le code",
    copy_code_value: "Copier le code {{code}}",
    code_card_title: "Votre code",
    code_card_caption: "Aster a trouvé ce code sur votre appareil.",
    copy_subject: "Copier l’objet",
    code_copied: "Code copié",
    subject_copied: "Objet copié",
    edit_draft: "Modifier le brouillon",
    schedule: "Programmer",
    scheduling: "Programmation",
    saved: "Enregistré",
    write_message: "Rédigez votre message...",
    show_quoted_text: "Afficher le texte cité",
    hide_quoted_text: "Masquer le texte cité",
    remove_quoted_text: "Supprimer le texte cité",
    edit_quoted_text: "Modifier le texte cité",
    quoted_text_removed: "Texte cité supprimé",
    restore_quoted_text: "Restaurer",
    quote_withheld:
      "Le texte d'origine n'est pas inclus, car il provient d'un message chiffré.",
    reply_without_quote:
      "Le texte d'origine n'est pas inclus dans cette réponse.",
    include_quoted_text: "Inclure le texte",
    quote_withheld_with_attachments:
      "Le texte d'origine et les pièces jointes ne sont pas inclus, car ils proviennent d'un message chiffré. Pièces jointes : {{names}}",
    include_text_and_attachments: "Inclure le texte et les pièces jointes",
    quote_check_recipients:
      "Le texte d'origine provient d'un message chiffré. Vérifiez les destinataires avant de l'envoyer.",
    confirm_quote_recipients: "Confirmer les destinataires",
    quote_choice_title: "Inclure le texte d'origine ?",
    quote_choice_body:
      "Ce texte provient d'un message chiffré. Si vous l'incluez, toutes les personnes à qui vous l'envoyez pourront le lire.",
    quote_choice_body_with_attachments:
      "Ce texte et ces pièces jointes proviennent d'un message chiffré. Si vous les incluez, toutes les personnes à qui vous les envoyez pourront les lire. Pièces jointes : {{names}}",
    leave_out_quoted_text: "Ne pas inclure",
    attach_encrypted_title: "Joindre ce message ?",
    attach_encrypted_body:
      "Ce message était chiffré lorsque vous l'avez reçu. La copie jointe est déchiffrée : toutes les personnes à qui vous l'envoyez pourront la lire.",
    attach_message_action: "Joindre",
    show_forwarded: "Afficher le transfert",
    hide_forwarded: "Masquer le transfert",
    delete_this_draft: "Supprimer ce brouillon ?",
    all_emails: "Tous les e-mails",
    unread_only: "Non lus uniquement",
    read_only: "Lus uniquement",
    with_attachments: "Avec pièces jointes",
    filter: "Filtrer",
    views: "Vues",
    quick_actions: "Actions rapides",
    archive_all_read_emails: "Archiver tous les e-mails lus",
    delete_emails_older_than_30_days:
      "Supprimer les e-mails de plus de 30 jours",
    sender_actions: "Actions sur l'expéditeur",
    archive_all_from_sender: "Archiver tout de l'expéditeur...",
    delete_all_from_sender: "Supprimer tout de l'expéditeur...",
    move_all_from_sender: "Déplacer tout de l'expéditeur vers...",
    smart_actions: "Actions intelligentes",
    snooze_similar_emails: "Mettre en veille les e-mails similaires",
    bulk_unsubscribe: "Désabonnement en masse",
    archive_all_newsletters: "Archiver toutes les newsletters",
    scanning_for_newsletters: "Recherche des newsletters en cours...",
    archiving_newsletters: "Archivage des newsletters en cours...",
    mark_all_read_confirm_title: "Marquer tout comme lu ?",
    mark_all_read_confirm_message:
      "Tous les e-mails non lus de votre boîte de réception seront marqués comme lus.",
    archive_all_read_confirm_title: "Archiver tous les e-mails lus ?",
    archive_all_read_confirm_message:
      "Tous les e-mails lus de votre boîte de réception seront archivés. Vous pourrez annuler cette action juste après.",
    delete_old_confirm_title: "Supprimer les e-mails de plus de 30 jours ?",
    delete_old_confirm_message:
      "Tous les e-mails de plus de 30 jours seront déplacés vers la corbeille. Vous pourrez annuler cette action juste après.",
    delete_all: "Tout supprimer",
    archive_subtitle:
      "Archiver les e-mails pour garder votre boîte de réception propre",
    trash_subtitle: "Les e-mails supprimés apparaîtront ici",
    compose_email: "Rédiger un e-mail",
    one_hour_option: "1 heure",
    twenty_four_hours_option: "24 heures",
    seven_days_option: "7 jours",
    thirty_days_option: "30 jours",
    search_messages: "Rechercher dans vos messages...",
    search_by_sender: "Rechercher par expéditeur",
    filter_by_attachments: "Filtrer par pièces jointes",
    filter_by_status: "Filtrer par statut",
    search_by_recipient: "Rechercher par destinataire",
    search_in_subject: "Rechercher dans l'objet",
    searching: "Recherche...",
    empty_trash_button: "Vider la corbeille",
    empty_spam_button: "Vider les indésirables",
    archived_label: "Archivé",
    write_reply: "Rédigez votre réponse...",
    trash_messages_confirmation:
      "Les messages sélectionnés sont déplacés vers la Corbeille, d'où vous pouvez les restaurer.",
    delete_messages_title: "Supprimer les messages",
    delete_messages_confirmation:
      "Les messages sélectionnés seront supprimés définitivement. Cette action est irréversible.",
    confirm_bulk_action_scope_description_one:
      "Cela concerne l’e-mail de {{scope}}.",
    confirm_bulk_action_count_description_one: "Cela concerne 1 e-mail.",
    remove_from_folder: "Retirer du dossier",
    confirm_bulk_action_title: "Confirmer l'action groupée",
    bulk_action_index_not_ready:
      "Cet onglet est encore en cours d'indexation. Réessayez dans un instant.",
    bulk_action_index_building:
      "Cet onglet est encore en cours d’indexation. L’action démarre dès que l’index est prêt.",
    bulk_action_index_capped:
      "Cet onglet contient trop de conversations pour tout mettre à jour en une fois. Sélectionne des conversations et réessaie.",
    archive_messages_confirmation: "Archiver les messages sélectionnés ?",
    spam_email_sender_message:
      "Ce message est déplacé vers le dossier Spam, avec les autres messages de cet expéditeur dans cette vue. Les nouveaux messages de cet expéditeur arrivent également dans le dossier Spam.",
    mark_spam_title: "Marquer comme indésirable ?",
    mark_spam_confirmation:
      "Marquer les messages sélectionnés comme indésirables ?",
    archive_email_title: "Archiver l'e-mail ?",
    delete_email_confirmation:
      "Cet e-mail sera supprimé définitivement. Cette action est irréversible.",
    empty_trash_confirmation:
      "Tout le contenu de la corbeille sera supprimé définitivement. Cette action est irréversible.",
    empty_tag_subtitle:
      "Les e-mails étiquetés avec ce libellé apparaîtront ici",
    self_destructs_in: "S'autodétruit dans {{time}}",
    expires_in_time: "Expire dans {{time}}",
    cancel_scheduled_confirmation:
      "L'envoi programmé sera annulé et votre texte supprimé. Pour le garder comme brouillon, ouvrez l'e-mail et sélectionnez plutôt Modifier.",
    shipping_label_created: "Étiquette créée",
    shipping_shipped: "Expédié",
    shipping_in_transit: "En transit",
    shipping_out_for_delivery: "En cours de livraison",
    shipping_delivered: "Livré",
    shipping_delivery_exception: "Exception de livraison",
    shipping_status_unknown: "Statut inconnu",
    bold: "Gras",
    italic: "Italique",
    underline: "Souligné",
    strikethrough: "Barré",
    blockquote: "Citation",
    horizontal_rule: "Ligne horizontale",
    bullet_list: "Liste à puces",
    numbered_list: "Liste numérotée",
    insert_link: "Insérer un lien",
    insert_image: "Insérer une image",
    attach_file: "Joindre un fichier",
    text_alignment: "Alignement du texte",
    text_formatting: "Mise en forme du texte",
    align_left: "Aligner à gauche",
    align_center: "Centrer",
    align_right: "Aligner à droite",
    add_file: "Ajouter un fichier",
    drop_to_attach: "Déposez ici pour joindre",
    attaching_original_files: "Pièces jointes d'origine en cours d'ajout",
    compose_total_size: "Taille totale",
    display_text_placeholder: "Texte d'affichage",
    url_placeholder: "https://exemple.com",
    schedule_send: "Programmer l'envoi",
    insert_template: "Insérer un modèle",
    insert_signature: "Insérer une signature",
    no_signature: "Aucune signature",
    self_destruct: "Autodestruction",
    self_destruct_after: "Autodestruction après",
    search_history: "Historique de recherche",
    search_error: "Impossible de terminer la recherche. Réessayez.",
    delete_draft_confirmation:
      "Ce brouillon et toutes les modifications non enregistrées seront supprimés définitivement.",
    plain_text_warning:
      "Passer en texte brut retire toute la mise en forme de ce brouillon, et vous ne pourrez pas la restaurer. Vos autres brouillons ne sont pas affectés.",
    remove_formatting: "Supprimer la mise en forme",
    font_color: "Couleur du texte",
    highlight_color: "Couleur de surlignage",
    remove_highlight: "Supprimer le surlignage",
    write_message_placeholder: "Écrire un message",
    enter_password_placeholder: "Saisir le mot de passe...",
    folder: "Dossier",
    empty_inbox_title: "Votre boîte de réception est vide",
    empty_inbox_subtitle: "Les nouveaux messages apparaîtront ici",
    empty_all_title: "Aucun message ici pour l'instant",
    empty_all_subtitle:
      "Tout ce que contient votre compte apparaît ici, sauf les spams et la corbeille",
    empty_sent_title: "Aucun message envoyé",
    empty_sent_subtitle: "Les messages que vous envoyez apparaîtront ici",
    empty_drafts_title: "Aucun brouillon",
    empty_drafts_subtitle: "Les brouillons en cours apparaîtront ici",
    empty_starred_title: "Aucun message suivi",
    empty_starred_subtitle:
      "Ajoutez une étoile aux e-mails importants pour les retrouver rapidement",
    empty_archive_title: "Rien d'archivé",
    empty_spam_title: "Aucun indésirable",
    empty_spam_subtitle:
      "Les messages marqués comme indésirables apparaissent ici",
    empty_trash_title: "La corbeille est vide",
    empty_folder_title: "Ce dossier est vide",
    empty_folder_subtitle: "Déplacez des e-mails ici pour les organiser",
    empty_tag_title: "Aucun e-mail avec ce libellé",
    empty_folder_named_title: "{{name}} est vide",
    empty_tag_named_title: "Aucun e-mail avec le libellé {{name}}",
    empty_alias_named_title: "Aucun e-mail pour {{name}}",
    empty_default_subtitle: "Rien à afficher ici pour le moment",
    add_label: "Ajouter un libellé",
    later_today_snooze: "Plus tard aujourd'hui (4 heures)",
    tomorrow_snooze: "Demain (9h)",
    this_weekend_snooze: "Ce week-end",
    next_week_snooze: "La semaine prochaine",
    next_month_snooze: "Le mois prochain",
    pick_date_time: "Choisir date et heure",
    restore: "Restaurer",
    move_to_inbox: "Déplacer vers la boîte de réception",
    report_spam: "Signaler comme indésirable",
    clear_selection: "Effacer la sélection",
    archive_email_question: "Archiver l'e-mail ?",
    move_to_trash_question: "Déplacer vers la corbeille ?",
    archive_email_message:
      "Cet e-mail sera déplacé vers votre dossier Archive.",
    trash_email_message: "Cet e-mail sera déplacé vers votre Corbeille.",
    toggle_filters: "Basculer les filtres",
    save_search: "Enregistrer cette recherche",
    clear_search_data: "Effacer les données de recherche",
    cancel_scheduled_email: "Annuler l'e-mail programmé",
    cancel_scheduled_emails: "Annuler les e-mails programmés",
    cancel_scheduled_emails_body:
      "Les envois programmés seront annulés et vos textes supprimés.",
    older_emails: "E-mails plus anciens",
    email_content: "Contenu de l'e-mail",
    remove_attachment: "Supprimer la pièce jointe",
    keep_scheduled: "Garder la programmation",
    cancelling: "Annulation...",
    cancel_email: "Annuler l'e-mail",
    go_to_inbox: "Aller à la boîte de réception",
    go_to_sent: "Aller aux envoyés",
    go_to_drafts: "Aller aux brouillons",
    go_to_starred: "Aller aux suivis",
    go_to_archive: "Aller à l'archive",
    go_to_trash: "Aller à la corbeille",
    go_to_spam: "Aller aux indésirables",
    go_to_scheduled: "Aller aux programmés",
    go_to_all_mail: "Aller à Tous les messages",
    view_inbox: "Voir votre boîte de réception",
    view_sent: "Voir les e-mails envoyés",
    view_drafts: "Voir les brouillons",
    view_starred: "Voir les e-mails suivis",
    view_archived: "Voir les e-mails archivés",
    view_deleted: "Voir les e-mails supprimés",
    view_spam: "Voir les e-mails indésirables",
    view_scheduled: "Voir les e-mails programmés",
    view_all_mail: "Voir tous les e-mails",
    start_new_message: "Commencer à rédiger un nouveau message",
    mark_all_unread_as_read: "Marquer tous les e-mails non lus comme lus",
    move_read_to_archive: "Déplacer tous les e-mails lus vers l'archive",
    move_old_to_trash: "Déplacer les anciens e-mails vers la corbeille",
    star_all_unread: "Ajouter une étoile à tous les e-mails non lus",
    add_star_unread: "Ajouter une étoile à tous les messages non lus",
    remove_all_stars: "Retirer toutes les étoiles",
    unstar_all: "Retirer l'étoile de tous les e-mails suivis",
    permanently_delete_trash:
      "Supprimer définitivement tous les éléments de la corbeille",
    move_spam_to_trash: "Déplacer tous les indésirables vers la corbeille",
    check_new_emails: "Vérifier les nouveaux e-mails",
    switch_to_light: "Passer en mode clair",
    switch_to_dark: "Passer en mode sombre",
    toggle_theme: "Basculer entre le thème clair et sombre",
    open_settings: "Ouvrir les paramètres",
    configure_preferences: "Configurer vos préférences",
    view_keyboard_shortcuts: "Voir tous les raccourcis clavier",
    log_out_label: "Se déconnecter",
    log_out_account: "Se déconnecter de votre compte",
    category_navigation: "Navigation",
    category_mail: "Courrier",
    category_view: "Affichage",
    sort_relevance: "Pertinence",
    sort_newest: "Plus récent d'abord",
    sort_oldest: "Plus ancien d'abord",
    sort_sender: "Nom de l'expéditeur",
    filter_today: "Aujourd'hui",
    filter_yesterday: "Hier",
    filter_this_week: "Cette semaine",
    filter_last_week: "La semaine dernière",
    filter_this_month: "Ce mois-ci",
    filter_has_attachment: "Avec pièce jointe",
    filter_last_month: "Le mois dernier",
    date_group_today: "Aujourd'hui",
    date_group_yesterday: "Hier",
    date_group_this_week: "Cette semaine",
    date_group_last_week: "La semaine dernière",
    date_group_this_month: "Ce mois-ci",
    date_group_last_month: "Le mois dernier",
    date_group_older: "Plus anciens",
    sender_group_unknown: "Expéditeur inconnu",
    filter_unread: "Non lu",
    filter_starred: "Suivi",
    filter_attachments: "Pièces jointes",
    mark_read_title: "Marquer comme lu",
    mark_unread_title: "Marquer comme non lu",
    star_title: "Étoile",
    unstar_title: "Retirer l'étoile",
    has_attachments_search: "A des pièces jointes",
    has_pdf_search: "A des fichiers PDF",
    unread_emails_search: "E-mails non lus",
    starred_emails_search: "E-mails suivis",
    in_sent_folder: "Dans le dossier envoyés",
    after_date_search: "Après la date",
    search_exact_match: "Correspondance exacte",
    from_today_search: "À partir d'aujourd'hui",
    exclude_sender: "Exclure l'expéditeur",
    please_enter_name: "Saisissez un nom",
    contact: "Contact",
    emails: "E-mails",
    recent_searches: "Recherches récentes",
    saved_searches: "Recherches enregistrées",
    result_cache: "Cache des résultats",
    query: "Requête",
    enter_search_name: "Saisir un nom pour cette recherche...",
    no_results_for: "Aucun résultat pour “{{query}}”",
    try_search_operators:
      "Essayez d'affiner votre recherche avec des opérateurs",
    search_operators: "Opérateurs de recherche",
    search_by_sender_subject_content:
      "Rechercher par expéditeur, objet ou contenu",
    has_attachments: "A des pièces jointes",
    search_in: "Rechercher dans",
    from_date: "À partir de la date",
    to_date: "Jusqu'à la date",
    no_results_found: "Aucun résultat trouvé",
    search_filters_active:
      "Des filtres sont actifs. Effacez-les pour afficher plus de résultats.",
    clear_filters: "Effacer les filtres",
    chip_date_range: "Du {{ from }} au {{ to }}",
    view_all_results: "Voir tous les résultats pour “{{query}}”",
    folders: "Dossiers",
    showing_results: "Affichage de {{shown}} sur {{total}} résultats",
    indexing: "Indexation",
    active_filters: "Filtres actifs :",
    quick_filters: "Filtres rapides :",
    larger_than_search: "Plus grand que 5 Mo",
    navigate: "Naviguer",
    load_more_results: "Charger plus de résultats ({{remaining}} restants)",
    contacts: "Contacts",
    scheduled_for: "Programmé pour",
    scheduled_send_failed_sending_disabled:
      "Ce message programmé n'a pas été envoyé, car l'envoi est désactivé pour son adresse d'expéditeur. Pour l'envoyer, activez l'envoi pour cette adresse dans les Réglages, puis programmez-le à nouveau.",
    scheduled_send_failed:
      "Ce message n'a pas pu être envoyé. Choisis une nouvelle heure d'envoi pour réessayer.",
    spam_email_message:
      "Cet e-mail sera déplacé vers votre dossier Indésirables.",
    delete_permanently_question: "Supprimer définitivement ?",
    empty_spam_folder_question: "Vider le dossier indésirables ?",
    empty_spam_description:
      "Les {{count}} messages des indésirables seront supprimés définitivement. Cette action est irréversible.",
    empty_spam_description_one:
      "{{count}} message des indésirables sera supprimé définitivement. Cette action est irréversible.",
    empty_trash_question: "Vider la corbeille ?",
    empty_trash_description:
      "Les {{count}} messages de la corbeille seront supprimés définitivement. Cette action est irréversible.",
    empty_trash_description_one:
      "{{count}} message de la corbeille sera supprimé définitivement. Cette action est irréversible.",
    folder_not_found_title: "Impossible de trouver ce dossier",
    folder_not_found_subtitle:
      "Ce dossier a peut-être été supprimé ou n'a jamais existé. Choisissez un autre dossier dans la barre latérale.",
    tag_not_found_title: "Impossible de trouver cette étiquette",
    tag_not_found_subtitle:
      "Cette étiquette a peut-être été supprimée ou n'a jamais existé. Choisissez une autre étiquette dans la barre latérale.",
    folder_locked_title: "Ce dossier est verrouillé.",
    enter_password_to_access:
      'Pour ouvrir "{{folder}}", saisissez votre mot de passe.',
    shortcut_previous_email: "E-mail précédent",
    shortcut_open_email: "Ouvrir l'e-mail",
    shortcut_close_back: "Fermer / retour à la liste",
    shortcut_delete_trash: "Supprimer / corbeille",
    shortcut_star_unstar: "Étoile / retirer l'étoile",
    shortcut_compose_new: "Rédiger un nouvel e-mail",
    shortcut_search: "Rechercher",
    shortcut_command_palette: "Palette de commandes",
    shortcut_show_shortcuts: "Afficher les raccourcis",
    shortcut_section_writing: "Pendant la rédaction",
    shortcut_focus_to: "Aller au champ À",
    shortcut_focus_from: "Aller au champ De",
    shortcut_focus_subject: "Aller à l’objet",
    shortcut_add_cc: "Ajouter des destinataires en Cc",
    shortcut_add_bcc: "Ajouter des destinataires en Cci",
    shortcut_next_field: "Champ suivant",
    shortcut_previous_field: "Champ précédent",
    shortcut_indent: "Augmenter le retrait",
    shortcut_outdent: "Diminuer le retrait",
    shortcut_paste_plain: "Coller sans mise en forme",
    shortcut_redo: "Rétablir",
    important: "Important",
    sent_by_me: "Envoyé par moi",
    most_recent: "Plus récent",
    use_arrows_to_navigate:
      "Utilisez les flèches ci-dessus pour naviguer entre les pages",
    end_of_results: "Fin des résultats",
    open_in_new_window: "Ouvrir dans une nouvelle fenêtre",
    add_password: "Ajouter un mot de passe",
    require_password_to_view: "Mot de passe requis pour consulter",
    pick_expiration: "Choisir l'expiration",
    set_expiration: "Définir l'expiration",
    password_description:
      "Les destinataires auront besoin de ce mot de passe pour consulter l'e-mail",
    no_password: "Pas de mot de passe",
    replying_to: "Réponse à {{name}}",
    reply_sent_successfully: "Réponse envoyée",
    successfully_unsubscribed: "Désabonnement effectué",
    unsubscribe_failed: "Impossible de se désabonner. Réessayez plus tard.",
    unsubscribe_on_website:
      "Désabonnez-vous de cet expéditeur sur son site web.",
    unsubscribe_not_confirmed:
      "L'expéditeur n'a pas confirmé. Désabonnez-vous sur son site web.",
    unsubscribe_use_email_link:
      "Utilisez le lien de désabonnement présent dans l'e-mail.",
    unsubscribe_some_need_website:
      "Certains expéditeurs exigent que vous vous désabonniez sur leur site web.",
    open_page: "Ouvrir la page",
    stop_receiving_from: "Arrêter de recevoir des e-mails de",
    send_email: "Envoyer un e-mail",
    order_number: "Commande n°{{id}}",
    items: "Articles",
    more_items_count: "+{{count}} articles supplémentaires",
    more_items_count_one: "+{{count}} article supplémentaire",
    card_ending_in: "Carte se terminant par {{last_four}}",
    purchase_extraction_privacy:
      "Extrait localement depuis votre e-mail, et rien n'est envoyé à nos serveurs.",
    receipt_from: "Reçu de {{merchant}}",
    receipt_number: "Reçu n° {{id}}",
    receipt_review_looks_right: "C'est correct",
    receipt_review_not_right: "Incorrect ?",
    receipt_review_title: "Corriger les informations",
    receipt_review_hide: "Masquer cette carte",
    receipt_review_saved:
      "Détails du reçu mis à jour. Les prochains reçus de cet expéditeur utiliseront le nom corrigé.",
    receipt_review_thanks: "Merci pour votre retour",
    view_receipt: "Afficher le reçu",
    view_order: "Afficher la commande",
    receipt_payment: "Paiement",
    order_from: "Commande de {{merchant}}",
    package_from: "Colis de {{carrier}}",
    order_details: "Détails de la commande",
    ordered_on: "Commandé le {{date}}",
    merchant: "Marchand",
    merchant_placeholder: "Nom du magasin ou de l'entreprise",
    add_subject_placeholder: "Ajouter un objet",
    order_number_label: "Numéro de commande",
    show_details: "Afficher les détails",
    hide_details: "Masquer les détails",
    tracking_number: "Numéro de suivi",
    delivered_on: "Livré le {{date}}",
    expected_by: "Prévu pour le {{date}}",
    shipped_on: "Expédié le {{date}}",
    shipment_update: "Mise à jour de l'envoi",
    track_package: "Suivre le colis",
    external_content_blocked: "Contenu externe bloqué ({{message}})",
    message_deleted: "Ce message a été supprimé",
    unknown_recipient: "(destinataire inconnu)",
    lines_count: "{{count}} lignes",
    lines_count_one: "{{count}} ligne",
    message_label: "message",
    messages_label: "messages",
    star: "Étoile",
    unstar: "Retirer l'étoile",
    mark_unread: "Marquer comme non lu",
    mark_read: "Marquer comme lu",
    verified_sender: "Domaine vérifié",
    verified_sender_desc:
      "Les serveurs d'Aster ont vérifié que l'expéditeur est propriétaire de {{domain}}.",
    sender_warning_title: "Vérifiez l'adresse de l'expéditeur",
    sender_warning_address_in_name:
      "Le nom de l'expéditeur affiche {{claimed}}, mais ce message provient de {{address}}.",
    sender_warning_lookalike_name:
      "Le nom de l'expéditeur est écrit pour ressembler à {{claimed}}, mais ce message provient de {{address}}.",
    sender_warning_brand_name:
      "Le nom de l'expéditeur mentionne {{claimed}}, mais ce message provient de {{address}}, qui n'est pas une adresse connue de {{claimed}}.",
    sender_warning_home_brand_name:
      "Ce message ne vient pas d'Aster. Il provient de {{address}}. Aster ne vous demande jamais votre mot de passe ni votre phrase de récupération par e-mail.",
    sender_warning_lookalike_domain:
      "Le domaine {{domain}} ressemble à {{claimed}}, mais il s'agit d'un autre domaine.",
    sender_contact_notice:
      "Cet expéditeur porte le même nom que votre contact {{name}}, mais utilise une autre adresse.",
    sender_reply_to_notice:
      "Les réponses à ce message sont envoyées à {{address}}, qui appartient à un autre domaine que celui de l'expéditeur.",
    email_auth_unverified: "Non vérifié",
    email_auth_unverified_desc:
      "Aster n'a pas pu confirmer que {{domain}} a envoyé ce message. Avant d'ouvrir des liens ou des pièces jointes, vérifiez que vous connaissez l'expéditeur.",
    email_auth_label: "Authentification de l'expéditeur : {{verdict}}",
    email_auth_partial: "Vérifications non concluantes",
    email_auth_partial_desc:
      "Certaines vérifications ont donné des résultats inhabituels pour {{domain}}. Mieux vaut être prudent avec les liens et les pièces jointes.",
    email_auth_failed: "Échec de l'authentification",
    email_auth_failed_desc:
      "Ce message a échoué aux vérifications qui confirment qu'il a été envoyé par {{domain}}. Il pourrait s'agir d'une usurpation.",
    email_auth_source: "Vérifié par Aster à la réception du message.",
    email_auth_details_label: "Authentification :",
    email_auth_status_pass: "Réussi",
    email_auth_status_fail: "Échoué",
    email_auth_status_none: "Non utilisé",
    email_auth_status_missing: "Non vérifié",
    mailed_by_label: "Envoyé par :",
    signed_by_label: "Signé par :",
    reply_to_label: "Répondre à :",
    authentication_section: "Authentification",
    reply_to_other_domain:
      "Les réponses vont vers un autre domaine que celui de l'expéditeur.",
    mailing_list_label: "Liste de diffusion :",
    list_unsubscribe_available: "Lien de désabonnement inclus",
    email_auth_summary_authenticated:
      "Les vérifications confirment que {{domain}} a envoyé ce message.",
    email_auth_summary_unverified:
      "Les vérifications n'ont pas pu confirmer que {{domain}} a envoyé ce message.",
    email_auth_summary_unavailable:
      "Les résultats d'authentification ne sont pas disponibles pour ce message.",
    email_auth_spf_pass:
      "Le serveur d'envoi est autorisé à envoyer des e-mails pour ce domaine.",
    email_auth_spf_fail:
      "Le serveur d'envoi n'est pas autorisé à envoyer des e-mails pour ce domaine.",
    email_auth_dkim_pass:
      "La signature est valide : le message n'a pas été modifié après sa signature.",
    email_auth_dkim_fail:
      "La signature n'est pas valide, ou le message a été modifié après sa signature.",
    email_auth_dmarc_pass:
      "Le message respecte la politique du domaine de l'expéditeur.",
    email_auth_dmarc_fail:
      "Le message ne respecte pas la politique du domaine de l'expéditeur. L'expéditeur n'est peut-être pas celui qu'il prétend être.",
    email_auth_check_none:
      "Le domaine de l'expéditeur n'utilise pas cette vérification.",
    email_auth_check_missing:
      "Aucun résultat n'a été enregistré pour cette vérification.",
    email_auth_check_other:
      "La vérification a donné un résultat inhabituel : {{value}}.",
    header_help_received:
      "Un serveur par lequel ce message est passé pour vous parvenir. Le premier est le plus récent.",
    header_help_return_path:
      "L'adresse où sont envoyés les retours. SPF vérifie son domaine.",
    header_help_authentication_results:
      "Les résultats SPF, DKIM et DMARC, écrits par le serveur qui les a vérifiés.",
    header_help_received_spf:
      "Le résultat SPF : le serveur d'envoi peut-il envoyer des e-mails pour ce domaine.",
    header_help_dkim_signature:
      "Une signature ajoutée par le domaine d'envoi, pour détecter toute modification du message.",
    header_help_arc:
      "Conserve les résultats d'origine quand un transfert ou une liste de diffusion relaie le message.",
    header_help_message_id:
      "Un identifiant unique donné à ce message par l'expéditeur.",
    header_help_list_unsubscribe:
      "Comment se désabonner de cette liste de diffusion.",
    header_help_spam: "Le verdict et le score du filtre anti-spam.",
    header_added_before_aster:
      "Ajouté avant l'arrivée chez Aster - non vérifié",
    headers_formatted: "Mis en forme",
    headers_raw: "Brut",
    headers_view_label: "Affichage des en-têtes",
    copy_message_id: "Copier l'ID du message",
    hide_source: "Masquer la source",
    view_dark_mode: "Voir en mode sombre",
    exit_dark_mode: "Quitter le mode sombre",
    view_all_dark_mode: "Tout voir en mode sombre",
    exit_all_dark_mode: "Quitter le mode sombre pour tous",
    sent_label: "Envoyé",
    scheduled_label: "Programmé",
    trashed_label: "Supprimé",
    spam_label: "Indésirable",
    spam_tip_general: "Ce message se trouve dans votre dossier Indésirables.",
    spam_tip_moved:
      "Ce message a été déplacé vers le dossier Indésirables après son arrivée.",
    spam_tip_sender:
      "Vous avez choisi d'envoyer les messages de cet expéditeur dans le dossier Indésirables.",
    spam_tip_rule:
      "L'une de vos règles ou l'un de vos réglages d'adresse a envoyé ce message dans le dossier Indésirables.",
    spam_tip_filter:
      "Le filtre antispam a signalé ce message comme probablement indésirable.",
    spam_tip_filter_unconfirmed:
      "Le filtre antispam a signalé ce message, qui a aussi échoué aux vérifications confirmant l'identité de l'expéditeur.",
    spam_tip_caution:
      "N'ouvrez pas les liens ni les pièces jointes et ne partagez pas d'informations personnelles, sauf si vous faites confiance à l'expéditeur.",
    attachment_chips_more: "+{{count}} de plus",
    page_of_total: "Page {{current}} sur {{total}}",
    page_jump_newest: "Plus récents",
    page_jump_oldest: "Plus anciens",
    page_jump_go_to: "Aller à la page",
    page_jump_input: "Numéro de page",
    page_jump_invalid: "Saisissez une page de 1 à {{total}}",
    total_pages_label: "{{count}} pages",
    total_pages_label_one: "{{count}} page",
    loading_preview: "Chargement de l'aperçu…",
    preview_failed:
      "Impossible de charger l'aperçu. Pour le voir, ouvrez l'e-mail.",
    pdf_preview_failed:
      "Ce PDF ne peut pas s'afficher ici. Pour l'ouvrir, téléchargez-le.",
    pdf_password_title: "Ce PDF est protégé par un mot de passe",
    pdf_password_description:
      "Pour afficher ce PDF, saisissez son mot de passe. Le mot de passe reste sur cet appareil.",
    pdf_password_label: "Mot de passe du PDF",
    pdf_password_incorrect: "Ce mot de passe est incorrect. Réessayez.",
    pdf_password_submit: "Ouvrir",
    pdf_password_protected: "Protégé par mot de passe",
    move_n_conversations: "Déplacer {{ count }} conversations",
    move_n_conversations_one: "Déplacer {{count}} conversation",
    move_n_conversations_other: "Déplacer {{count}} conversations",
    view_message: "Voir le message",
    open_full_view: "Ouvrir en vue complète",
    blocking: "Blocage en cours...",
    block: "Bloquer",
    unsubscribe_title: "Se désabonner",
    unsubscribe_from_sender_title: "Se désabonner de {{name}} ?",
    unsubscribe_from_list_title: "Se désabonner de cette liste ?",
    unsubscribe_one_click_body:
      "Aster Mail envoie la demande de désabonnement pour vous.",
    unsubscribe_mailto_body:
      "Aster Mail envoie un e-mail de désabonnement pour vous.",
    unsubscribe_link_body:
      "Cet expéditeur gère les désabonnements sur son site web.",
    unsubscribe_senders_title: "Se désabonner de {{count}} expéditeurs ?",
    unsubscribe_senders_title_one: "Se désabonner de {{count}} expéditeur ?",
    unsubscribe_bulk_body:
      "Aster Mail envoie une demande de désabonnement à chaque expéditeur qui l'accepte.",
    manual_unsubscribe_link: "Lien de désabonnement manuel :",
    empty_snoozed_title: "Aucun message en attente",
    empty_snoozed_subtitle:
      "Les messages mis en attente apparaissent ici jusqu'à leur retour dans la boîte de réception",
    empty_scheduled_title: "Aucun envoi programmé",
    empty_scheduled_subtitle:
      "Les e-mails que vous programmez pour plus tard apparaissent ici",
    empty_alias_title: "Aucun e-mail pour cet alias",
    empty_alias_subtitle:
      "Les e-mails envoyés à cet alias ou depuis celui-ci apparaissent ici",
    list_loading: "Chargement",
    list_offline_waiting:
      "Vous êtes hors ligne. Vos e-mails se chargeront dès que vous serez reconnecté.",
    list_load_failed_title: "Vos e-mails ne se sont pas chargés",
    block_sender_spam_warning:
      "Les nouveaux e-mails de cet expéditeur vont dans les indésirables. Vous pouvez les débloquer plus tard depuis votre liste de blocage.",
    block_sender_confirm_message:
      "Bloquer {{email}} ? Vous ne recevrez plus d'e-mails de sa part.",
    unsubscribe_confirm_message: "Se désabonner de cette liste de diffusion ?",
    max_composers_warning:
      "Vous pouvez ouvrir jusqu'à trois fenêtres de rédaction à la fois. Pour en commencer une nouvelle, fermez-en une. Vos brouillons sont enregistrés.",
    self_destruct_tooltip:
      "Cet e-mail sera définitivement supprimé après l'expiration du minuteur",
    add_link_to_selection: 'Ajouter un lien à "{{text}}"',
    advanced_search: "Recherche avancée",
    select_all_in_folder_unknown:
      "Sélectionner toutes les conversations de {{ folder }}",
    all_in_folder_selected_unknown:
      "Toutes les conversations de {{ folder }} sont sélectionnées.",
    all_in_folder_selected:
      "Toutes les {{ count }} conversations sont sélectionnées.",
    all_in_folder_selected_one: "{{ count }} conversation est sélectionnée.",
    all_on_page_selected:
      "Toutes les {{ count }} conversations de cette page sont sélectionnées.",
    all_on_page_selected_one:
      "{{ count }} conversation de cette page est sélectionnée.",
    attachment_singular: "pièce jointe",
    load_attachments: "Charger les pièces jointes",
    bounced: "Rejeté",
    copy_headers: "Copier les en-têtes",
    create_filter: "Créer un filtre",
    delivered: "Livré",
    download_file_named: "Telecharger {{filename}}",
    download_headers: "Télécharger les en-têtes",
    email_is_clean: "Aucun élément de suivi n'a été détecté dans cet e-mail.",
    encryption_label: "Chiffrement",
    format_label: "Format",
    format_html: "HTML",
    format_plain_text: "Texte brut",
    format_html_and_plain_text: "HTML et texte brut",
    filter_after: "Après : {{ value }}",
    filter_before: "Avant : {{ value }}",
    filter_date: "Date : {{ value }}",
    filter_filename: "Nom de fichier : {{ value }}",
    filter_folder: "Dossier : {{ value }}",
    filter_from: "De : {{ value }}",
    filter_has_type: "A {{ type }}",
    filter_id: "ID : {{ value }}",
    filter_in: "Dans : {{ value }}",
    filter_label: "Étiquette : {{ value }}",
    filter_larger: "Plus grand que : {{ value }}",
    filter_no_attachments: "Aucune pièce jointe",
    filter_no_type: "Aucun {{ type }}",
    filter_not_prefix: "non",
    filter_not_starred: "Sans étoile",
    filter_read: "Lu",
    filter_size: "Taille : {{ value }}",
    filter_smaller: "Plus petit que : {{ value }}",
    filter_subject: "Objet : {{ value }}",
    filter_to: "À : {{ value }}",
    filter_contact: "Contact : {{ value }}",
    filter_type_archive: "Archive",
    filter_type_audio: "Audio",
    filter_type_document: "Document",
    filter_type_image: "Image",
    filter_type_pdf: "PDF",
    filter_type_spreadsheet: "Feuille de calcul",
    filter_type_video: "Vidéo",
    folder_item_count: "{{count}} éléments",
    folder_item_count_singular: "{{count}} élément",
    font: "Police",
    fonts: "Polices",
    forward_subject_prefix: "Tr. :",
    forward_as_attachment: "Transférer en pièce jointe",
    forward_as_attachment_failed:
      "Impossible de joindre cet e-mail. Réessayez.",
    priority: "Priorité",
    priority_high: "Haute",
    priority_normal: "Normale",
    priority_low: "Basse",
    high_priority: "Priorité haute",
    low_priority: "Priorité basse",
    edit_subject: "Modifier l'objet",
    reset_subject: "Réinitialiser l'objet",
    field_not_editable: "Vous ne pouvez pas modifier ce champ",
    forwarded_count: "{{count}} transféré",
    forwarded_count_k: "{{count}}k transférés",
    headers_copied: "En-têtes copiés",
    hide_headers: "Masquer les en-têtes",
    image: "Image",
    images: "Images",
    indexing_messages: "Indexation des messages...",
    message_download_status:
      "État du téléchargement des messages : {{done}} sur {{total}}",
    message_download_count: "Messages téléchargés : {{done}}",
    estimated_time_remaining: "Temps restant estimé : {{duration}}",
    download_paused: "Téléchargement en pause",
    pause_download_action: "Mettre en pause",
    resume_download_action: "Reprendre",
    search_index_title: "Indexation du courrier",
    search_index_paused_title: "Indexation en pause",
    search_index_progress: "{{done}} sur {{total}} indexés",
    search_index_progress_unknown: "{{done}} indexés",
    search_index_why:
      "Vos e-mails sont chiffrés de bout en bout, donc seul votre appareil peut les parcourir. Aster télécharge la liste de vos messages et déchiffre l'expéditeur, l'objet et la date dans un index privé conservé dans ce navigateur. L'index est créé une fois pour chaque navigateur ou appareil sur lequel vous vous connectez, puis mis à jour discrètement lorsque des e-mails arrivent, changent ou sont supprimés. Les résultats apparaissent pendant l'indexation, que vous pouvez mettre en pause à tout moment.",
    search_index_why_content:
      "La recherche dans le contenu est activée, donc le texte des messages est aussi indexé. Cela prend plus de temps et utilise plus d'espace sur cet appareil.",
    search_index_resume: "Reprendre",
    search_searching_title: "Recherche dans vos e-mails",
    search_index_preparing: "Préparation de votre index privé",
    search_index_eta_under_minute: "Moins d'une minute restante",
    search_index_eta_minutes: "Environ {{value}} minutes restantes",
    search_index_eta_minutes_one: "Environ {{value}} minute restante",
    search_index_eta_hours: "Environ {{value}} heures restantes",
    search_index_eta_hours_one: "Environ {{value}} heure restante",
    search_index_live_hint:
      "Les résultats apparaissent dès qu'ils sont trouvés.",
    search_searching_more: "Recherche dans d'autres e-mails",
    search_index_why_label: "Pourquoi la recherche nécessite un index",
    insert_link_title: "Insérer un lien",
    last_forwarded: "Dernier : {{ date }}",
    link_text_optional: "Texte du lien (facultatif)",
    links_cleaned: "Liens nettoyés",
    load_external_content: "Charger le contenu externe",
    external_content_hidden: "Le contenu externe est masqué",
    show_external_content: "Afficher le contenu",
    trackers_blocked_count: "Traqueurs bloqués : {{count}}",
    trackers_stay_blocked:
      "Les traqueurs restent bloqués lorsque le contenu est affiché.",
    always_load_images_from: "Toujours charger les images de {{domain}}",
    image_loading_settings: "Paramètres des images",
    location_label: "Emplacement",
    message_details: "Détails du message",
    message_headers: "En-têtes du message",
    message_id_label: "Identifiant du message",
    more_folders_count: "{{count}} dossier(s) supplémentaire(s)",
    n_blocked: "{{count}} bloqué(s)",
    n_messages: "{{count}} message(s)",
    no_emails_match_query: "Aucun e-mail ne correspond à “{{query}}”",
    showing_results_for: "Résultats pour “{{corrected}}”",
    search_instead_for: "Rechercher “{{original}}” à la place",
    no_raw_headers: "Aucun en-tête brut disponible",
    notification_mention: "{{ sender }} vous a mentionné",
    notification_new_email: "Nouvel e-mail de {{ sender }}",
    notification_reply: "{{ sender }} a répondu",
    op_after_date: "Après le",
    op_before_date: "Avant le",
    op_exclude_sender: "Exclure l'expéditeur",
    op_from_last_month: "Le mois dernier",
    op_from_last_week: "La semaine dernière",
    op_from_this_month: "Ce mois-ci",
    op_from_this_week: "Cette semaine",
    op_from_today: "Aujourd'hui",
    op_from_yesterday: "Hier",
    op_has_archive: "A une archive",
    op_has_attachments: "A des pièces jointes",
    op_has_audio: "A un fichier audio",
    op_has_document: "A un document",
    op_has_image: "A une image",
    op_has_pdf: "A un PDF",
    op_has_spreadsheet: "A une feuille de calcul",
    op_has_video: "A une vidéo",
    op_in_drafts: "Dans les brouillons",
    chip_any_time: "Toute date",
    chip_last_7_days: "7 derniers jours",
    chip_last_30_days: "30 derniers jours",
    chip_last_6_months: "6 derniers mois",
    chip_last_year: "Dernière année",
    chip_older_than_year: "Plus d'un an",
    chip_custom_range: "Période personnalisée",
    chip_has_attachment: "Avec pièce jointe",
    chip_attachment_image: "Image",
    chip_attachment_document: "Document",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Vidéo",
    chip_is_unread: "Non lus",
    chip_name_or_email: "Nom ou e-mail",
    chip_no_people: "Aucune personne correspondante",
    chip_advanced_search: "Recherche avancée",
    chip_everywhere: "Partout",
    chip_everywhere_hint: "Inclut Spam et Corbeille",
    spam_trash_hidden_notice:
      "Certains messages dans Spam et Corbeille correspondent à votre recherche.",
    search_index_partial:
      "Vos e-mails ne sont pas encore entièrement indexés sur cet appareil, certains messages peuvent donc manquer dans ces résultats.",
    search_index_incomplete:
      "Une partie de votre index de recherche n’a pas pu être lue sur cet appareil, donc certains messages peuvent manquer dans ces résultats.",
    view_spam_trash_messages: "Voir les messages",
    search_scope_anywhere: "Messages, spam et corbeille",
    op_in_anywhere: "Partout, y compris spam et corbeille",
    op_in_inbox: "Dans la boîte de réception",
    op_in_sent: "Dans les envoyés",
    op_in_trash: "Dans la corbeille",
    op_larger_than: "Plus grand que",
    op_read_emails: "E-mails lus",
    op_search_by_folder: "Rechercher par dossier",
    op_search_by_label: "Rechercher par étiquette",
    op_search_by_message_id: "Rechercher par identifiant",
    op_search_by_recipient: "Rechercher par destinataire",
    op_search_by_sender: "Rechercher par expéditeur",
    op_search_filename: "Rechercher par nom de fichier",
    op_search_in_subject: "Rechercher dans l'objet",
    op_size_range: "Plage de taille",
    op_smaller_than: "Plus petit que",
    op_starred_emails: "E-mails étoilés",
    op_unread_emails: "E-mails non lus",
    op_without_attachments: "Sans pièces jointes",
    keep_subscription: "Conserver l’abonnement",
    open_unsubscribe_page: "Ouvrir la page de désinscription",
    param_removed_from_n_links: "{{param}} supprime de {{count}} lien(s)",
    reply_quote_header: "Le {{date}}, {{name}} a écrit :",
    reply_subject_prefix: "Rép. :",
    reply_from_mismatch_title: "Répondre depuis une autre adresse ?",
    reply_from_mismatch_message:
      "Cet e-mail a été reçu sur {{ received }}, mais votre réponse sera envoyée depuis {{ selected }}. Répondre depuis une autre adresse peut la révéler à l'expéditeur et la réponse peut être rejetée.",
    reply_from_mismatch_use_received: "Utiliser l'adresse de réception",
    sending_disabled_badge: "Envoi désactivé",
    shake_feedback_prompt: "Quelque chose ne fonctionne pas ? Dites-le-nous.",
    shake_feedback_send: "Envoyer un avis",
    shake_feedback_dismiss: "Non merci",
    reply_from_mismatch_banner:
      "Cet e-mail a été reçu sur {{ received }}, mais votre réponse partira de {{ selected }}.",
    reply_from_mismatch_banner_switch: "Envoyer depuis {{ received }}",
    reply_from_mismatch_send_anyway: "Envoyer quand même",
    reply_from_unknown_title: "Vérifiez l'adresse d'expédition",
    reply_from_unknown_message:
      "Aster ne peut pas déterminer laquelle de vos adresses a reçu cet e-mail. Votre réponse sera envoyée depuis {{ selected }}. Pour envoyer depuis une autre adresse, annulez et choisissez-la d'abord.",
    search_date_within: "Dans les",
    search_does_not_have: "Ne contient pas",
    search_from_placeholder: "nom@exemple.com",
    search_has_words: "Contient les mots",
    search_section_message: "Message",
    search_section_filters: "Filtres",
    search_message_content: "Contenu du message",
    search_message_content_help: "Rechercher dans le contenu des messages",
    search_message_content_help_body:
      "Vos messages sont chiffrés de bout en bout : ils doivent donc être téléchargés et indexés sur cet appareil avant de pouvoir rechercher dans leur texte. Cela peut occuper beaucoup d'espace. L'index ne quitte jamais cet appareil et il est supprimé lorsque vous vous déconnectez.",
    search_placeholder_hint: "Rechercher des e-mails...",
    search_scope_all: "Tout",
    search_scope_label: "Portée de la recherche",
    search_size_greater: "Plus grand que",
    search_size_label: "Taille",
    search_size_less: "Plus petit que",
    search_size_op: "Opérateur de taille",
    search_size_unit: "Unité",
    search_to_placeholder: "nom@exemple.com",
    search_subject_placeholder: "Mots dans l’objet",
    search_has_words_placeholder: "Mots n’importe où dans le message",
    search_does_not_have_placeholder: "Mots à exclure",
    search_within_1_day: "1 jour",
    search_within_1_month: "1 mois",
    search_within_1_week: "1 semaine",
    search_within_1_year: "1 an",
    search_within_2_weeks: "2 semaines",
    search_within_3_days: "3 jours",
    search_within_3_months: "3 mois",
    search_within_6_months: "6 mois",
    search_within_any: "N'importe quand",
    searching_message_content: "Rechercher dans le contenu",
    search_taking_too_long: "La recherche prend trop de temps",
    search_refine_terms:
      "Essayez d'affiner votre recherche avec des termes plus précis.",
    refine_your_search_action: "Affiner votre recherche",
    turn_off_indexing_action: "Désactiver l'indexation",
    select_all_in_folder:
      "Sélectionner toutes les {{ count }} conversations dans {{ folder }}",
    select_all_in_folder_one:
      "Sélectionner {{ count }} conversation dans {{ folder }}",
    shortcut_next_email: "E-mail suivant",
    show_headers: "Afficher les en-têtes",
    show_trimmed_content: "Afficher le contenu tronqué",
    size_label: "Taille",
    spam_auto_delete_notice:
      "Les messages du dossier Indésirables sont supprimés après {{ days }} jours.",
    trash_auto_delete_notice_family:
      "Les messages sont supprimés {{ days }} jours après leur placement dans la Corbeille, selon le réglage de l'administrateur de la famille.",
    spam_auto_delete_notice_family:
      "Les messages du dossier Indésirables sont supprimés après {{ days }} jours, selon le réglage de l'administrateur de la famille.",
    spy_pixels_blocked: "Pixels espions bloqués",
    stylesheet: "Feuille de style",
    to_recipients_prefix: "à {{ recipients }}",
    received_on_prefix: "reçu sur {{ address }}",
    received_via_alias: "remis à votre alias {{ address }}",
    alias_sender_leaked_title:
      "Cette adresse a peut-être été divulguée ou vendue",
    alias_sender_unexpected:
      "{{ domain }} ne fait pas partie des sites web enregistrés pour {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} a écrit à votre alias fantôme {{ address }}, mais vous n'avez rien écrit dans cette conversation.",
    alias_sender_disable: "Désactiver cette adresse",
    alias_sender_approve: "Cet expéditeur est fiable",
    exact_sent: "Envoyé : {{ date }}",
    exact_received: "Reçu : {{ date }}",
    forwarded_via: "via {{ address }}",
    forwarded_by_label: "Transféré par",
    new_reaction: "Nouvelle réaction",
    tracker: "Traqueur",
    trackers: "Traqueurs",
    tracking_protection: "Protection contre le suivi",
    trash_auto_delete_notice:
      "Les messages sont supprimés {{ days }} jours après leur placement dans la Corbeille.",
    try_adjusting_filters: "Essayez d'ajuster vos filtres",
    url_label: "URL",
    official_sender: "Adresse officielle Aster",
    official_sender_desc:
      "Ce message provient d'une adresse officielle Aster. Aster ne vous demandera jamais votre mot de passe ni votre phrase de récupération par e-mail.",
    system_sender_no_replies:
      "Cette adresse envoie des messages automatiques et ne peut pas recevoir de réponses.",
    zero_access_encrypted: "Chiffré sans accès",
    sort_by: "Trier par",
    sort_date: "Date",
    sort_field_sender: "Expéditeur",
    sort_field_subject: "Objet",
    sort_field_size: "Taille",
    sort_a_to_z: "De A à Z",
    sort_z_to_a: "De Z à A",
    sort_largest_first: "Les plus volumineux d’abord",
    sort_smallest_first: "Les plus petits d’abord",
    sort_waiting_for_index:
      "Disponible une fois l’indexation de la recherche terminée ({{percent}} %)",
    sort_not_with_categories:
      "Indisponible avec les catégories de la boîte de réception",
    sort_only_by_date_here: "Tri par date uniquement ici",
    list_load_more_failed: "Impossible de charger plus d'e-mails.",
    newest_first: "Plus récents d’abord",
    oldest_first: "Plus anciens d’abord",
    archive_conversation_count: "Archiver la conversation ({{count}} messages)",
    move_conversation_to_trash_count:
      "Déplacer la conversation vers la corbeille ({{count}} messages)",
    translation_unsupported: "{{language}} n’est pas encore pris en charge.",
    translation_unsupported_info_title:
      "Pourquoi ce message n’a pas été traduit",
    translation_unavailable_info_title:
      "Pourquoi ce message n’a pas été traduit",
    translation_unsupported_info_body:
      "La traduction s’effectue entièrement sur votre appareil, elle ne fonctionne donc qu’avec les packs de langue fournis par Aster. Il n’existe pas encore de pack pour {{language}}, et rien n’a été envoyé à un serveur.",
    translation_unsupported_info_body_list:
      "La traduction s’effectue entièrement sur votre appareil, elle ne fonctionne donc qu’avec les packs de langue fournis par Aster. Il n’existe pas encore de pack pour {{language}}. Disponibles pour l’instant : {{languages}}. Rien n’a été envoyé à un serveur.",
    translation_unavailable_info_body:
      "Le traducteur intégré à l’appareil n’a pas pu terminer ce message. Cela peut arriver lorsque le pack de langue est encore en cours de téléchargement, que le message mélange plusieurs langues, ou qu’il se compose surtout de noms, de chiffres et de liens. Rien n’a été envoyé à un serveur.",
    more_folders_count_one: "+{{count}} autre dossier",
    more_folders_count_other: "+{{count}} autres dossiers",
    more_messages_count: "{{count}} autres messages",
    more_messages_count_one: "{{count}} autre message",
    more_messages_count_other: "{{count}} autres messages",
    reply_to_name: "Répondre à {{name}}",
    reply_all_to_name: "Répondre à {{name}} et à tous",
    forward_message_heading: "Transférer le message",
    param_removed_from_n_links_one: "{{param}} retiré de {{count}} lien",
    param_removed_from_n_links_other: "{{param}} retiré de {{count}} liens",
    bulk_spam_title: "Signaler {{count}} e-mails comme indésirables ?",
    bulk_spam_title_one: "Signaler 1 e-mail comme indésirable ?",
    bulk_spam_title_other: "Signaler {{count}} e-mails comme indésirables ?",
    confirm_bulk_action_count_description:
      "Cela concerne les {{count}} e-mails.",
    confirm_bulk_action_count_description_other:
      "Cela concerne les {{count}} e-mails.",
    confirm_bulk_action_scope_description:
      "Cela concerne les {{count}} e-mails de {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Cela concerne les {{count}} e-mails de {{scope}}.",
    remove_label: "Retirer le libellé",
    sender_rule_created:
      "Les nouveaux messages de cet expéditeur arrivent désormais dans {{category}}.",
    sender_rule_offer:
      "Vous déplacez souvent les messages de {{sender}} vers {{category}}. Voulez-vous le faire automatiquement ?",
    category_future_prompt_one:
      "Déplacé vers {{category}}. Faire de même pour les futurs messages de {{sender}} ?",
    category_future_prompt_many:
      "Déplacé vers {{category}}. Faire de même pour les futurs messages de ces {{count}} expéditeurs ?",
    category_future_done_one:
      "Les futurs messages de {{sender}} iront dans {{category}}.",
    category_future_done_many:
      "Les futurs messages de ces {{count}} expéditeurs iront dans {{category}}.",
    screener_everyone_at: "tout le monde chez @{{domain}}",
    screener_result_let_in:
      "{{who}} accepté. {{count}} e-mails déplacés vers {{place}}.",
    screener_result_let_in_one:
      "{{who}} accepté. {{count}} e-mail déplacé vers {{place}}.",
    screener_result_blocked:
      "{{who}} bloqué. {{count}} e-mails déplacés vers la Corbeille.",
    screener_result_blocked_one:
      "{{who}} bloqué. {{count}} e-mail déplacé vers la Corbeille.",
    screener_result_spam:
      "{{who}} envoyé vers Indésirables. {{count}} e-mails déplacés vers Indésirables.",
    screener_result_spam_one:
      "{{who}} envoyé vers Indésirables. {{count}} e-mail déplacé vers Indésirables.",
    screener_sender_gone:
      "Cet expéditeur a déjà été traité sur un autre appareil.",
    screener_undo_failed: "Impossible d'annuler. Réessayez.",
    screener_banner_title: "{{count}} nouveaux expéditeurs attendent",
    screener_banner_title_one: "{{count}} nouvel expéditeur attend",
    screener_banner_body:
      "Leurs e-mails sont retenus jusqu'à votre décision. Le plus ancien attend depuis {{count}} jours.",
    screener_banner_body_one:
      "Leurs e-mails sont retenus jusqu'à votre décision. Le plus ancien attend depuis {{count}} jour.",
    screener_banner_body_today:
      "Leurs e-mails sont retenus jusqu'à votre décision. Le plus ancien est arrivé aujourd'hui.",
    screener_review: "Examiner les expéditeurs",
    screener_title: "Nouveaux expéditeurs",
    screener_subtitle:
      "{{count}} en attente, les plus anciens d'abord. Les expéditeurs ne savent jamais ce que vous décidez.",
    screener_subtitle_one:
      "{{count}} en attente. Les expéditeurs ne savent jamais ce que vous décidez.",
    screener_back_to_inbox: "Retour à la boîte de réception",
    screener_let_in: "Accepter",
    screener_block: "Bloquer",
    screener_let_in_options: "Options pour accepter {{name}}",
    screener_block_options: "Options pour bloquer {{name}}",
    screener_menu_who: "Qui",
    screener_menu_deliver_to: "Distribuer dans",
    screener_menu_their_mail: "Leurs e-mails",
    screener_only_address: "Seulement {{address}}",
    screener_everyone_at_domain: "Tout le monde chez @{{domain}}",
    screener_block_completely: "Bloquer complètement",
    screener_block_completely_hint:
      "Les e-mails en attente vont dans la Corbeille. Les prochains ne seront pas distribués.",
    screener_block_spam: "Envoyer vers Indésirables",
    screener_block_spam_hint:
      "Les e-mails en attente et à venir vont dans Indésirables.",
    screener_waiting_days: "En attente depuis {{count}} jours",
    screener_waiting_days_one: "En attente depuis {{count}} jour",
    screener_waiting_today: "Arrivé aujourd'hui",
    screener_show_all: "Afficher les {{count}} e-mails",
    screener_show_fewer: "Afficher moins",
    screener_more_hidden:
      "{{count}} autres e-mails ne peuvent pas être affichés ici.",
    screener_more_hidden_one:
      "{{count}} autre e-mail ne peut pas être affiché ici.",
    screener_no_preview: "Cet e-mail ne peut pas être affiché ici.",
    screener_read_only:
      "Affiché en texte brut. Les liens et les images restent désactivés jusqu'à ce que vous acceptiez l'expéditeur.",
    screener_empty_title: "Personne n'attend",
    screener_empty_body:
      "Les nouveaux expéditeurs apparaîtront ici et dans votre boîte de réception.",
    screener_off_title: "Le filtre d'expéditeurs est désactivé",
    screener_off_body:
      "Activez-le pour retenir les e-mails des personnes qui ne vous ont encore jamais écrit.",
    screener_open_settings: "Réglages du filtre",
    screener_load_failed: "Impossible de charger les nouveaux expéditeurs.",
    screener_shortcut_let_in: "Accepter",
    screener_shortcut_block: "Bloquer",
    screener_shortcut_move: "Suivant ou précédent",
    screener_shortcut_undo: "Annuler",
    screener_deciding: "Enregistrement de votre choix",
    screener_more_choices: "Plus d'options pour {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad et Android",
    mail_desktop_platforms: "Windows, Mac et Linux",
    download_apps_sync_note:
      "Vos e-mails, contacts et réglages restent synchronisés sur chaque appareil auquel vous vous connectez.",
    custom_domain_later_note:
      "Vous pourrez ajouter un domaine plus tard dans les Réglages.",
    notifications_private_note:
      "Vous pouvez choisir à tout moment les notifications que vous recevez dans les Réglages.",
    turn_on_notifications: "Activer les notifications",
    recovery_codes_only_way:
      "Aster ne peut ni voir votre mot de passe ni lire vos e-mails. Si vous oubliez votre mot de passe, ces codes sont nécessaires pour récupérer votre compte.",
    password_requirements: "Exigences du mot de passe",
    account_chooser_title: "Choisissez un compte",
    account_chooser_body:
      "Cette adresse ne correspond à aucun compte connecté sur cet appareil. Choisissez un compte pour continuer.",
    account_chooser_signed_out_body:
      "Choisissez un compte enregistré sur cet appareil pour continuer.",
    account_chooser_empty: "Aucun compte n'est connecté sur cet appareil.",
    passkey_verification: "Vérifier avec une clé d'accès",
    use_passkey_or_key:
      "Utilisez la clé d'accès de cet appareil, de votre gestionnaire de mots de passe ou de votre clé de sécurité",
    use_passkey_instead: "Utiliser une clé d'accès à la place",
    sign_in: "Se connecter",
    sign_out: "Se déconnecter",
    sign_up: "S'inscrire",
    your_accounts: "Vos comptes",
    greeting: "Bonjour, {{name}}",
    greeting_morning: "Bonjour",
    greeting_afternoon: "Bon après-midi",
    greeting_evening: "Bonsoir",
    greeting_comma: ",",
    greeting_night: "Encore debout",
    manage_account: "Gérer le compte Aster",
    sign_out_all: "Se déconnecter de tous les comptes",
    session_expired_tag: "Session expirée",
    default_account: "Par défaut",
    change_photo: "Changer la photo",
    add_another_account: "Ajouter un autre compte",
    resubscribe_to_aster: "Se réabonner à Aster",
    switch_to_account: "Basculer vers ce compte",
    remove_account: "Retirer de cet appareil",
    account_limit_for_plan:
      "Votre formule autorise jusqu'à {{max}} comptes connectés. Passez à une formule supérieure pour en ajouter plus.",
    email: "E-mail",
    password: "Mot de passe",
    confirm_password: "Confirmer le mot de passe",
    forgot_password: "Mot de passe oublié ?",
    reset_password: "Réinitialiser le mot de passe",
    remember_me: "Se souvenir de moi",
    create_account: "Créer un compte",
    already_have_account: "Vous avez déjà un compte ?",
    dont_have_account: "Vous n'avez pas de compte ?",
    terms_of_service: "Conditions d'utilisation",
    privacy_policy: "Politique de confidentialité",
    username: "Nom d'utilisateur",
    sign_in_to_aster: "Se connecter à Aster",
    enter_credentials: "Saisissez vos identifiants pour accéder à votre compte",
    signing_in: "Connexion...",
    keep_signed_in: "Rester connecté",
    back_to_inbox: "Retour à la boîte de réception",
    back_to_link_device: "Retour à Associer un appareil",
    enter_password_placeholder: "Saisir votre mot de passe",
    authenticating: "Authentification...",
    fetching_auth_data: "Récupération des données d'authentification...",
    verifying_credentials: "Vérification des identifiants...",
    sign_in_enhanced_unavailable:
      "Aster Mail n'a pas pu utiliser la protection de connexion renforcée pour ce compte, vous n'êtes donc pas encore connecté. Si vous avez changé votre mot de passe sur un autre appareil, reconnectez-vous pour continuer avec la protection standard.",
    sign_in_older_method_requested:
      "Le serveur a demandé à cet appareil d'utiliser l'ancienne méthode de connexion pour votre compte, vous n'êtes donc pas encore connecté. Cela ne devrait se produire que si vous avez modifié votre mot de passe sur un autre appareil. Si vous l'avez modifié, reconnectez-vous pour continuer. Sinon, ne vous connectez pas sur cet appareil et contactez l'assistance.",
    sign_in_standard_protection:
      "La protection de connexion renforcée n'est pas disponible pour le moment. Vous vous êtes connecté avec la protection standard.",
    sign_in_enhanced_required:
      "Aster Mail n'a pas pu utiliser la protection de connexion renforcée, vous n'êtes donc pas connecté. Cet appareil se connecte à ce compte uniquement avec la protection renforcée. Réessayez dans quelques minutes.",
    checkout_link_expired:
      "Ce lien de connexion a expiré. Connectez-vous avec votre nom d'utilisateur et votre mot de passe.",
    decrypting_vault: "Déchiffrement de votre coffre-fort de clés...",
    getting_user_info: "Récupération des informations utilisateur...",
    checkout_confirm_title: "Terminer la connexion",
    checkout_confirm_description:
      "Votre achat est terminé. Pour ouvrir votre boîte de réception, continuez en tant que {{email}}.",
    checkout_confirm_description_crypto:
      "Votre compte est prêt. Pour finaliser le paiement, continuez en tant que {{email}}.",
    enter_backup_code: "Saisir le code de secours",
    backup_code_length_error:
      "Un code de secours comporte 12 caractères (8 pour les anciens codes). Vérifiez le code et réessayez.",
    two_fa_temporarily_locked:
      "Trop de tentatives échouées. La vérification en deux étapes est bloquée pendant environ 15 minutes.",
    two_fa_code_already_used:
      "Ce code vient d'être utilisé. Attendez que votre application d'authentification affiche un nouveau code, puis réessayez.",
    too_many_2fa_attempts:
      "Trop de tentatives 2FA. Patientez quelques minutes, puis réessayez.",
    sign_in_session_expired:
      "Votre session de connexion a expiré. Revenez en arrière et reconnectez-vous.",
    backup_codes_remaining_after_login: "{{count}} codes de secours restants",
    backup_codes_remaining_after_login_one: "{{count}} code de secours restant",
    backup_code_description:
      "Saisissez un de vos codes de secours pour vous connecter",
    backup_code_single_use:
      "Chaque code de secours ne peut être utilisé qu'une seule fois",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead:
      "Utiliser l'application d'authentification à la place",
    recovery_code_in_backup_field:
      "Il s'agit d'un code de récupération, pas d'un code de secours. Pour l'utiliser, réinitialisez votre mot de passe avec votre code de récupération.",
    reset_with_recovery_code: "Réinitialiser avec un code de récupération",
    no_backup_codes_title: "Se connecter sans votre clé d'accès",
    no_backup_codes_description:
      "Les codes de secours sont fournis avec une application d'authentification, et ce compte n'en utilise pas. Pour vous connecter sans votre clé d'accès, réinitialisez votre mot de passe avec l'un de vos codes de récupération. Vos e-mails, contacts et réglages sont conservés, et vous pourrez ajouter une nouvelle clé d'accès ensuite.",
    try_passkey_again: "Réessayer avec la clé d'accès",
    two_factor_auth_title: "Authentification à deux facteurs",
    enter_2fa_code:
      "Saisissez le code à 6 chiffres de votre application d'authentification",
    use_backup_code_instead: "Utiliser un code de secours à la place",
    recovery_codes_warning:
      "Sans codes de récupération, personne ne peut vous redonner accès à ce compte si vous oubliez votre mot de passe, et vos données chiffrées seraient perdues pour de bon. Continuer sans les enregistrer ?",
    create_aster_account: "Créez votre compte Aster",
    create_your_free_account: "Créez votre compte gratuit",
    one_account_all_services:
      "Un seul compte pour tous les services Aster. Gratuit, sécurisé et privé.",
    create_free_account: "Créer un compte gratuit",
    sign_in_existing: "Se connecter à un compte existant",
    your_new_aster_address: "Votre nouvelle adresse Aster Mail",
    profile_color: "Couleur du profil",
    secure_your_account: "Sécurisez votre compte",
    create_strong_password:
      "Créez un mot de passe fort pour protéger votre compte",
    setting_up_account: "Configuration de votre compte",
    save_recovery_codes: "Sauvegardez vos codes de récupération",
    store_codes_safely:
      "Conservez-les en lieu sûr, par exemple dans un gestionnaire de mots de passe ou sur une copie imprimée. Chaque code fonctionne une seule fois.",
    download_key: "Télécharger la clé",
    download_as_text: "Télécharger en texte",
    recovery_download_failed:
      "Impossible de télécharger le fichier. Réessayez.",
    add_backup_email: "Ajouter un e-mail de secours",
    skip_for_now: "Passer pour le moment",
    create_your_account: "Créez votre compte",
    welcome_workspace_subtitle:
      "Bienvenue sur Aster. Choisissez un nom d'utilisateur pour commencer.",
    username_placeholder: "Utilisateur",
    switch_domain: "Changer de domaine",
    sign_in_domain_hint:
      "Choisissez le domaine de votre adresse. En cas de doute, les deux fonctionnent.",
    terms_footer_continue:
      "En continuant, vous confirmez avoir lu et accepté les documents suivants d'Aster :",
    terms_footer_next:
      "En cliquant sur Suivant, vous confirmez avoir lu et accepté les documents suivants d'Aster :",
    create_a_password: "Créez un mot de passe",
    recommend_strong_password:
      "Utilisez au moins 12 caractères, avec des majuscules, des minuscules et un chiffre",
    downloading: "Téléchargement...",
    copy_key: "Copier la clé",
    copy_codes: "Copier les codes",
    copy_codes_to_clipboard: "Copier dans le presse-papiers",
    password_recovery_email: "E-mail de récupération du mot de passe",
    recovery_email_step_desc:
      "Ajoutez une adresse e-mail pour retrouver l'accès à votre compte si vous perdez vos codes de récupération.",
    download_apps_title: "Téléchargez les applications mobile et bureau",
    download_apps_desc:
      "Emportez votre boîte de réception sur tous vos appareils.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc:
      "Lisez et envoyez des e-mails chiffrés depuis votre téléphone.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "L'application de bureau pour Windows, macOS et Linux.",
    notifications_step_title: "Activez les notifications du navigateur",
    notifications_step_desc:
      "Soyez averti à l'arrivée d'un nouveau message, même si cet onglet est en arrière-plan.",
    notifications_turned_on: "Les notifications sont activées",
    notifications_blocked_hint:
      "Les notifications sont bloquées. Pour les activer, autorisez les notifications pour ce site dans les réglages de votre navigateur.",
    notifications_sample_body:
      "Vous recevrez une notification comme celle-ci à l'arrivée d'un nouveau message.",
    notification_preview_title: "Nouveau message",
    notification_preview_body:
      "Vous avez un nouveau message dans votre boîte de réception.",
    turn_on: "Activer",
    addresses_step_title: "Créez des adresses pour différents usages",
    addresses_step_desc:
      "Ajoutez des adresses supplémentaires pour le travail, les newsletters ou les achats. Toutes arrivent dans la même boîte de réception.",
    address_n: "Adresse {{n}}",
    address_must_begin_end_alphanumeric:
      "L'adresse e-mail doit commencer et se terminer par une lettre ou un chiffre.",
    addresses_step_check_failed:
      "La vérification de sécurité n'a pas abouti. Réessayez ou ignorez cette étape.",
    custom_domain_step_title:
      "Personnalisez votre adresse avec un domaine personnalisé",
    custom_domain_step_desc:
      "Envoyez et recevez des e-mails depuis une adresse sur un domaine qui vous appartient.",
    custom_domain_own: "Configurer un domaine que vous possédez déjà",
    custom_domain_own_desc:
      "Connectez un domaine de n'importe quel registrar en quelques minutes.",
    custom_domain_new: "Obtenir un nouveau domaine",
    custom_domain_new_desc:
      "Recherchez et achetez un domaine sans quitter Aster.",
    recovery_email_required_gate_title:
      "Adresse e-mail de récupération requise",
    recovery_email_required_gate_desc:
      "Une adresse e-mail de récupération est requise pour créer un compte supplémentaire. Cela aide à protéger tous vos comptes.",
    username_min_length: "Utilisez au moins 3 caractères",
    username_max_length: "Utilisez moins de 40 caractères.",
    username_alphanumeric:
      "Utilisez des lettres, des chiffres et des points. Les points ne peuvent pas être au début, à la fin, ni doublés.",
    username_not_available:
      "Ce nom d'utilisateur n'est pas disponible. Essayez-en un autre.",
    password_req_length: "Au moins 8 caractères",
    password_req_uppercase: "Une lettre majuscule",
    password_req_lowercase: "Une lettre minuscule",
    password_req_number: "Un chiffre",
    password_max_length_register: "Utilisez moins de 128 caractères.",
    password_invalid_chars:
      "Utilisez uniquement les caractères standard du clavier.",
    password_error_length:
      "Utilisez au moins 8 caractères pour votre mot de passe.",
    password_error_length_register:
      "Utilisez au moins 12 caractères pour votre mot de passe.",
    complete_captcha_first:
      "Terminez la vérification de sécurité pour continuer.",
    password_error_uppercase: "Incluez au moins une lettre majuscule.",
    password_error_lowercase: "Incluez au moins une lettre minuscule.",
    password_error_number: "Incluez au moins un chiffre.",
    password_hint_length: "Utilisez au moins 12 caractères",
    password_hint_case: "Ajoutez des majuscules et des minuscules",
    password_hint_number: "Ajoutez au moins un chiffre",
    password_hint_confirm: "Saisissez-le à nouveau pour confirmer",
    password_hint_good: "Votre mot de passe convient",
    password_rule_length: "Au moins 12 caractères",
    password_rule_case: "Lettres majuscules et minuscules",
    password_rule_number: "Au moins un chiffre",
    passwords_match: "Les mots de passe correspondent",
    download_codes_pdf: "Télécharger en PDF",
    passwords_do_not_match_register:
      "Les mots de passe ne correspondent pas. Saisissez-les à nouveau.",
    registration_failed:
      "L'inscription ne s'est pas terminée et aucun compte n'a été créé. Recommencez depuis le début et réessayez.",
    recovery_codes_copied: "Codes de récupération copiés",
    recovery_code_copied: "Code de récupération copié",
    click_eye_reveal:
      "Cliquez sur l'icône en forme d'œil pour révéler les codes d'abord",
    continue_without_download: "Continuer sans télécharger",
    please_enter_recovery_email:
      "Saisissez une adresse e-mail de récupération. Elle vous permet de récupérer l'accès à votre compte si vous oubliez votre mot de passe.",
    please_enter_valid_email:
      "Saisissez une adresse e-mail valide, comme nom@example.com.",
    recovery_email_conflict:
      "Cette adresse protège déjà le maximum de 20 comptes Aster. Utilisez une autre adresse.",
    failed_save_recovery_email:
      "Impossible d'enregistrer votre e-mail de récupération. Réessayez. Votre configuration de récupération actuelle est inchangée.",
    recovery_phrase_title: "Sauvegardez votre phrase de récupération",
    recovery_phrase_desc:
      "Ces 12 mots sont le seul moyen de restaurer entièrement votre compte et tous vos courriels chiffrés si vous oubliez un jour votre mot de passe. Notez-les dans l'ordre et conservez-les en lieu sûr, hors ligne.",
    recovery_phrase_copied: "Phrase de récupération copiée",
    recovery_phrase_reveal:
      "Cliquez sur l'icône en forme d'œil pour révéler votre phrase d'abord",
    recovery_phrase_saved_checkbox:
      "J'ai sauvegardé ma phrase de récupération en lieu sûr",
    recovery_phrase_skip_warning:
      "Sans votre phrase de récupération, oublier votre mot de passe signifie perdre définitivement vos courriels chiffrés et vos alias. Continuer sans l'enregistrer ?",
    recovery_phrase_confirm_title: "Confirmez votre phrase de récupération",
    recovery_phrase_confirm_desc:
      "Sélectionnez les bons mots pour confirmer que vous avez sauvegardé votre phrase.",
    recovery_phrase_confirm_word_prompt: "Mot n°{n}",
    recovery_phrase_confirm_error:
      "Un ou plusieurs mots ne correspondent pas. Vérifiez votre phrase sauvegardée et réessayez.",
    recovery_phrase_skip_check:
      "Je l'ai sauvegardée, ignorer cette vérification",
    forgot_method_full_restore: "Restauration complète",
    forgot_method_access_only: "Accès uniquement",
    forgot_method_phrase_title: "Utiliser ma phrase de récupération",
    forgot_method_phrase_desc:
      "Saisissez votre phrase de 12 mots. Tous vos courriels, alias et paramètres sont restaurés.",
    forgot_method_code_title: "Utiliser un code de récupération",
    forgot_method_code_desc:
      "Saisissez l'un de vos codes de récupération ASTER. Tous vos courriels, alias et paramètres sont restaurés.",
    forgot_method_email_title: "M'envoyer un lien de réinitialisation",
    forgot_method_email_desc:
      "Retrouvez l'accès à votre compte. Les courriels chiffrés antérieurs à la réinitialisation ne pourront plus être lus, sauf si vous retrouvez plus tard votre phrase ou un code.",
    phrase_recovery_failed:
      "Cette phrase ne correspond pas à ce compte. Vérifiez les mots et l'adresse de courriel.",
    reset_second_factor_title: "Confirmez que c'est bien vous",
    reset_second_factor_description:
      "Ce compte utilise l'authentification à deux facteurs. Vérifiez un second facteur avant de réinitialiser le mot de passe.",
    reset_second_factor_backup_description:
      "Saisissez l'un de vos codes de secours pour continuer.",
    reset_second_factor_key_description:
      "Utilisez la clé de sécurité ou la clé d'accès enregistrée sur ce compte pour continuer.",
    reset_second_factor_use_key: "Utiliser plutôt une clé de sécurité",
    reset_second_factor_use_key_button: "Continuer avec la clé de sécurité",
    no_ads_no_tracking: "Pas de publicité, pas de suivi",
    use_8_characters: "Utilisez au moins 8 caractères",
    try_12_characters: "Essayez 12+ caractères pour une meilleure sécurité",
    mix_case: "Mélangez majuscules et minuscules",
    add_numbers: "Ajoutez quelques chiffres",
    password_weak: "Faible",
    password_fair: "Moyen",
    password_good: "Bon",
    password_strong: "Fort",
    please_enter_email_address: "Saisissez votre adresse e-mail.",
    please_enter_recovery_code: "Saisissez l'un de vos codes de récupération.",
    invalid_recovery_code:
      "Ce code ne correspond pas à ce compte. Comparez-le à votre liste enregistrée et saisissez-le à nouveau. Les espaces et les majuscules n'ont pas d'importance.",
    recovery_locked_out:
      "Ce compte a fait l'objet de trop de tentatives de récupération. Vous pouvez réessayer dans {{time}}. Aucun de vos codes n'a été utilisé, vous les avez donc tous encore.",
    invalid_backup_code:
      "Ce code de secours ne correspond pas. Chaque code ne sert qu'une fois, essayez donc le suivant non utilisé de votre liste.",
    new_password_placeholder: "Nouveau mot de passe",
    confirm_password_placeholder: "Confirmer le mot de passe",
    email_address_placeholder: "Adresse e-mail",
    recovery_failed:
      "Impossible de terminer la récupération de votre compte. Recommencez depuis le début et réessayez. Votre compte est inchangé.",
    add_special_characters: "Ajoutez des caractères spéciaux (!@#$%)",
    recovery_code_retired:
      "Ce code de récupération provient d'un ancien jeu qui ne fonctionne plus. Saisissez un code de votre jeu le plus récent.",
    recovery_backup_older:
      "Ce code de récupération ouvre une sauvegarde plus ancienne que les clés de votre compte. Saisissez un code de votre série la plus récente.",
    recovery_codes_start_with_aster:
      "Un code de récupération a ce format : ASTER-XXXX-XXXX-XXXX-XXXX. Vérifiez le code et saisissez-le à nouveau.",
    verifying_recovery_code: "Vérification du code de récupération...",
    recovery_session_expired:
      "Cette session de récupération s'est terminée. Recommencez la récupération. Votre compte est inchangé.",
    recovery_code_incomplete:
      "Il manque des caractères à ce code. Saisissez le code complet tel qu'il figure dans votre liste enregistrée.",
    recovery_already_finished:
      "Cette récupération est déjà terminée, peut-être dans une autre fenêtre. Connectez-vous avec votre nouveau mot de passe ou saisissez un autre code de récupération.",
    recovery_enter_address: "Saisissez votre adresse Aster.",
    recovery_password_changed: "Votre nouveau mot de passe est défini.",
    recovery_codes_lost_body:
      "Cette page a été rechargée, vos nouveaux codes de récupération ne peuvent donc plus être affichés. Une fois connecté, créez une nouvelle série de codes de récupération dans vos réglages de sécurité.",
    recovering_account_data: "Récupération des données du compte...",
    generating_new_encryption_keys:
      "Génération de nouvelles clés de chiffrement...",
    creating_new_recovery_codes:
      "Création de nouveaux codes de récupération...",
    encrypting_vault_new_password:
      "Chiffrement du coffre-fort avec le nouveau mot de passe...",
    creating_new_recovery_backup:
      "Création d'une nouvelle sauvegarde de récupération...",
    saving_new_credentials: "Enregistrement des nouveaux identifiants...",
    recover_your_account: "Récupérer votre compte",
    enter_email_associated:
      "Saisissez l'adresse du compte que vous voulez récupérer.",
    back_to_sign_in: "Retour à la connexion",
    email_me_reset_link: "M'envoyer un lien de réinitialisation par e-mail",
    reset_link_sent_title: "Consultez vos e-mails",
    resend_reset_link: "Renvoyer le lien",
    reset_link_sent_desc:
      "Si ce compte a un e-mail de récupération vérifié, Aster y a envoyé un lien de réinitialisation. Le lien expire dans 30 minutes. Si vous ne voyez pas l'e-mail, vérifiez votre dossier de courrier indésirable.",
    sending_reset_link: "Envoi du lien de réinitialisation...",
    reset_your_password: "Réinitialiser votre mot de passe",
    reset_choose_new_password:
      "Choisissez un nouveau mot de passe pour votre compte.",
    reset_current_password: "Mot de passe actuel",
    reset_current_password_keeps_keys:
      "Saisissez votre mot de passe actuel pour conserver vos clés de chiffrement et garder vos e-mails lisibles. Si vous ne le connaissez pas, utilisez plutôt un code de récupération.",
    reset_current_password_required:
      "Saisissez votre mot de passe actuel ou utilisez plutôt un code de récupération.",
    reset_legacy_login_salt:
      "Pour conserver vos anciens e-mails avec votre mot de passe actuel, ouvrez ce lien de réinitialisation sur un appareil que vous avez déjà utilisé avec Aster. Si ce n'est pas possible, utilisez plutôt un code de récupération.",
    reset_lost_everything:
      "J'ai perdu mon mot de passe et mes codes de récupération",
    reset_remember_password: "Je me souviens de mon mot de passe",
    reset_lost_everything_warning:
      "Sans votre mot de passe ni un code de récupération, Aster ne peut pas déverrouiller vos clés de chiffrement. La réinitialisation crée de nouvelles clés, et vos e-mails existants deviennent illisibles, sauf si vous retrouvez plus tard votre ancien mot de passe ou un code de récupération.",
    reset_lost_everything_confirm:
      "Je comprends que mes e-mails existants deviennent illisibles",
    reset_lost_everything_confirm_required:
      "Pour réinitialiser sans votre mot de passe, confirmez que vous comprenez que vos e-mails existants deviennent illisibles.",
    reset_current_password_optional: "Mot de passe actuel (facultatif)",
    reset_current_password_hint:
      "Si vous vous souvenez de votre mot de passe actuel, saisissez-le ici et vos anciens messages restent disponibles dès votre connexion. Si vous laissez ce champ vide, vous pourrez déverrouiller vos anciens messages plus tard avec un code de récupération.",
    reset_unlocking_earlier_mail: "Déverrouillage de vos anciens messages...",
    reset_use_recovery_code: "Utiliser un code de récupération",
    reset_new_codes_desc:
      "Conservez ces codes en lieu sûr. Gardez aussi vos anciens codes, car l'un d'eux peut déverrouiller vos anciens e-mails une fois connecté.",
    reset_invalid_or_expired:
      "Ce lien de réinitialisation n'est pas valide ou a expiré. Demandez-en un nouveau.",
    request_new_reset_link: "Demander un nouveau lien de réinitialisation",
    set_new_password: "Définir le nouveau mot de passe",
    resetting_password: "Réinitialisation du mot de passe...",
    enter_recovery_code: "Saisir le code de récupération",
    enter_recovery_code_desc:
      "Saisissez l'un des codes de récupération que vous avez enregistrés à la création de votre compte.",
    create_new_password: "Créer un nouveau mot de passe",
    choose_strong_password: "Choisissez un mot de passe fort pour votre compte",
    recovering_your_account: "Récupération de votre compte",
    please_dont_close:
      "Gardez cette fenêtre ouverte pendant qu'Aster récupère votre compte.",
    save_new_recovery_codes: "Sauvegardez vos nouveaux codes de récupération",
    old_codes_invalidated:
      "Vos anciens codes de récupération ne fonctionnent plus. Enregistrez ce nouvel ensemble en lieu sûr avant de fermer cette fenêtre.",
    n_recovery_codes: "{{count}} codes de récupération",
    recovery_code_already_used:
      "Ce code a déjà été utilisé. Chaque code ne fonctionne qu'une fois, saisissez donc un autre code de votre liste enregistrée.",
    recovery_code_replaced:
      "Ce code provient d'un ancien ensemble que vous avez remplacé. Saisissez un code de votre liste enregistrée la plus récente.",
    try_another_way: "Essayer autrement",
    recovery_email_label: "Adresse Aster",
    recovery_domain_hint:
      "Choisissez le domaine qui correspond à votre compte.",
    recovery_code_label: "Code de récupération",
    recovery_code_hint:
      "Chaque code fonctionne une seule fois. Les codes ressemblent à ASTER-XXXX-XXXX-XXXX-XXXX.",
    change_account: "Utiliser une autre adresse",
    change_account_desc: "Récupérez un autre compte Aster.",
    support_step_title: "Contacter le support",
    support_step_desc:
      "Aster ne peut pas lire vos données chiffrées, donc personne ne peut les déverrouiller sans un code de récupération ou votre e-mail de récupération. Le support peut vérifier votre compte et vous aider pour la suite.",
    support_email_action: "Écrire au support",
    support_help_center: "Ouvrir le centre d'aide",
    other_ways_title: "Choisissez une méthode de récupération",
    other_ways_desc: "Choisissez comment récupérer l'accès à votre compte.",
    other_way_code_title: "Utiliser un code de récupération",
    other_way_code_desc: "Saisissez l'un des codes que vous avez enregistrés.",
    other_way_email_title: "Réinitialiser avec votre e-mail de récupération",
    other_way_email_desc:
      "Aster envoie un lien à votre e-mail de récupération pour que vous puissiez choisir un nouveau mot de passe.",
    other_way_none_title: "Je n'ai aucun de ces éléments",
    other_way_none_desc:
      "Contactez le support et nous vous aidons pour la suite.",
    reset_account_title: "Réinitialiser avec votre e-mail de récupération",
    reset_account_desc:
      "Aster envoie un lien à votre e-mail de récupération. Ouvrez-le pour choisir un nouveau mot de passe. Vos anciens e-mails restent chiffrés jusqu'à ce que vous les déverrouilliez avec un code de récupération ou votre ancien mot de passe.",
    send_reset_link: "Envoyer le lien de réinitialisation",
    print_codes: "Imprimer",
    codes_copied: "Codes copiés.",
    i_saved_these_codes: "J'ai enregistré ces codes",
    recovered_account_address:
      "L'adresse de votre compte est {{address}}. Utilisez cette adresse pour vous connecter.",
    review_security_title: "Vérifiez votre sécurité",
    review_security_desc:
      "Votre mot de passe a été modifié et votre compte a été récupéré.",
    review_devices_signed_out: "Les autres appareils ont été déconnectés.",
    review_two_step_off: "La validation en deux étapes est désactivée.",
    review_turn_on: "Activer",
    review_recovery_email_kept:
      "Votre e-mail de récupération est toujours défini.",
    review_no_recovery_email: "Aucun e-mail de récupération.",
    review_add: "Ajouter",
    recovery_previous_password_placeholder:
      "Saisissez votre ancien mot de passe",
    recovery_previous_password_body:
      "Vos clés de chiffrement sont toujours protégées par le mot de passe que vous utilisiez avant cette réinitialisation. Pour que vos e-mails restent lisibles, saisissez cet ancien mot de passe. Vos clés restent les mêmes et sont désormais protégées par votre nouveau mot de passe.",
    recovery_previous_password_required:
      "Saisissez votre ancien mot de passe ou sélectionnez Je ne m'en souviens pas.",
    recovery_previous_password_incorrect:
      "Ce mot de passe ne déverrouille pas vos clés de chiffrement. Vérifiez-le et réessayez.",
    recovery_previous_password_forgot: "Je ne m'en souviens pas",
    recovery_previous_password_use: "Saisir mon ancien mot de passe",
    recovery_previous_password_skipped_warning:
      "Votre mot de passe est réinitialisé et vos clés de chiffrement sont conservées, mais elles restent verrouillées par votre ancien mot de passe. Vos e-mails ne seront lisibles qu'après avoir saisi ce mot de passe depuis la bannière Récupérer les données.",
    review_keys_left_locked:
      "Vos clés de chiffrement sont conservées, mais restent verrouillées par votre ancien mot de passe. Pour lire vos e-mails, sélectionnez Récupérer les données dans la bannière et saisissez ce mot de passe.",
    review_codes_left: "Il reste {{count}} codes de récupération.",
    review_codes_left_one: "Il reste {{count}} code de récupération.",
    review_codes_left_other: "Il reste {{count}} codes de récupération.",
    import_mail_step_title: "Emportez votre courrier avec vous",
    import_mail_step_desc:
      "Transférez les messages d'un autre compte vers Aster. Les fichiers que vous envoyez sont chiffrés sur votre appareil, et les e-mails d'un compte connecté sont chiffrés par les serveurs d'Aster avant d'être enregistrés.",
    import_mail_skip: "Commencer avec une boîte vide",
    import_mail_privacy_note:
      "Vous pouvez aussi importer plus tard depuis les Réglages.",
    password_reset_successful: "Votre mot de passe est réinitialisé",
    account_recovered_sign_in:
      "Connectez-vous avec votre nouveau mot de passe. Vous pouvez ensuite déverrouiller vos anciens e-mails avec un code de récupération ou votre ancien mot de passe.",
    check_your_inbox: "Vérifiez votre boîte de réception",
    generating_encryption_keys: "Génération des clés de chiffrement...",
    creating_identity_keypair: "Création de la paire de clés d'identité...",
    creating_signed_prekey: "Création de la clé pré-signée...",
    generating_recovery_codes: "Génération des codes de récupération...",
    encrypting_key_vault: "Chiffrement du coffre-fort de clés...",
    creating_recovery_backup: "Création de la sauvegarde de récupération...",
    preparing_pgp_key: "Préparation de la clé PGP...",
    creating_your_account: "Création de votre compte...",
    setup_taking_longer:
      "Cela prend plus de temps que d'habitude. Gardez cette page ouverte pendant la configuration de votre compte.",
    by_continuing: "En continuant, vous acceptez nos",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Nom d'affichage (optionnel)",
    compare_all_features: "Comparer toutes les fonctionnalités",
    encryption_keys_local:
      "Vos clés privées sont chiffrées avec votre mot de passe sur cet appareil avant d'être stockées. Aster ne peut donc pas les lire.",
    optional_backup_email_desc:
      "Ajoutez un e-mail de récupération d'un autre fournisseur. C'est optionnel mais recommandé pour la récupération de compte.",
    verification_email_sent_to_desc:
      "Nous avons envoyé un lien de vérification à {{email}}. Cliquez sur le lien pour vérifier.",
    waiting_for_verification: "En attente de vérification...",
    resend_verification_email: "Renvoyer l'e-mail de vérification",
    resend_in_seconds: "Renvoyer dans {{seconds}}s",
    skip_verification: "Passer la vérification",
    recovery_email_required_notice:
      "Un e-mail de récupération est requis pour lutter contre le spam.",
    abuse_flagged_message:
      "Notre système de sécurité a arrêté pour l'instant les nouvelles inscriptions depuis ce réseau. Si vous pensez qu'il s'agit d'une erreur, contactez hello@aster.me.",
    abuse_blocked_device:
      "Cet appareil a déjà créé le nombre maximal de comptes Aster. Si cela semble être une erreur, contactez hello@aster.me en indiquant votre numéro de référence.",
    abuse_blocked_network:
      "Notre système de sécurité a suspendu pour l'instant les nouvelles inscriptions depuis ce réseau. Réessayez plus tard, passez à un autre réseau ou désactivez votre VPN. Si vous pensez qu'il s'agit d'une erreur, contactez hello@aster.me.",
    abuse_blocked_proof:
      "Votre navigateur n'a pas terminé la vérification de sécurité. Mettez à jour l'application ou rechargez la page, puis réessayez. Si le problème persiste, contactez hello@aster.me.",
    abuse_blocked_risk:
      "Notre système de sécurité n'a pas pu vérifier cette inscription. Pour la faire examiner, contactez hello@aster.me en indiquant votre numéro de référence.",
    abuse_block_reference: "Référence : {{reference}}",
    install_limit_title:
      "Vous avez atteint la limite de comptes sur cet appareil",
    install_limit_body:
      "Chaque appareil peut créer un nombre défini de comptes gratuits, et celui-ci l'a atteint. Pour continuer, connectez-vous à un compte que vous possédez déjà ou passez l'un de vos comptes à une offre supérieure pour en ajouter d'autres.",
    install_limit_sign_in: "Se connecter",
    install_limit_upgrade: "Mettre à niveau",
    setup_address_title: "Choisissez votre adresse",
    setup_address_available: "Cette adresse est disponible",
    setup_address_taken: "Cette adresse est déjà prise",
    setup_alias_available: "Cet alias est disponible",
    setup_alias_taken: "Cet alias est déjà pris",
    setup_name_label: "Nom d'affichage",
    setup_source_title: "Voulez-vous importer vos anciens e-mails ?",
    setup_source_question: "Vous pouvez apporter vos anciens e-mails dans Aster.",
    setup_source_other: "Autre",
    setup_source_new: "Je préfère repartir de zéro",
    setup_source_old_placeholder: "nom@example.com",
    setup_source_old_address: "Votre ancienne adresse e-mail",
    setup_source_private: "Cette vérification se fait sur votre appareil.",
    setup_guide_skip: "Je sais comment faire",
    setup_guide_show: "Montrez-moi comment faire",
    setup_guide_open: "Ouvrir {{provider}}",
    setup_guide_next: "Suivant",
    setup_guide_step: "Étape {{current}} sur {{total}}",
    setup_guide_two_title: "Activez la validation en deux étapes",
    setup_guide_two_body: "Google l'exige avant d'autoriser Aster à copier vos e-mails. Si elle est déjà activée, sélectionnez Suivant.",
    setup_guide_sign_in: "Connectez-vous à {{provider}}",
    setup_guide_two_select: "Sélectionnez Activer la validation en deux étapes",
    setup_guide_two_return: "Suivez les étapes, puis revenez ici",
    setup_guide_code_title: "Obtenez un code de {{provider}}",
    setup_guide_code_body: "Ce code s'appelle un mot de passe d'application. Il permet à Aster de copier vos e-mails sans votre vrai mot de passe.",
    setup_guide_gmail_create: "Saisissez Aster comme nom d'application, puis sélectionnez Créer",
    setup_guide_yahoo_create: "Sous Connexions externes, sélectionnez Créer un mot de passe d'application",
    setup_guide_yahoo_generate: "Saisissez Aster, puis sélectionnez Générer le mot de passe",
    setup_guide_icloud_open: "Sélectionnez Mots de passe pour application",
    setup_guide_icloud_generate: "Sélectionnez Générer un mot de passe pour application, puis saisissez Aster",
    setup_guide_copy: "Copiez le code",
    setup_guide_example: "Il ressemble à « {{example}} »",
    setup_guide_missing: "Vous ne le trouvez pas ? Votre compte n'autorise peut-être pas les mots de passe d'application. Vous pouvez utiliser un fichier de messagerie.",
    setup_guide_export_title: "Téléchargez vos e-mails depuis {{provider}}",
    setup_guide_export_body: "Vous avez besoin d'un ordinateur pour cette partie.",
    setup_guide_proton_get: "Téléchargez l'outil d'exportation Proton Mail et ouvrez-le",
    setup_guide_proton_run: "Connectez-vous, tapez B et appuyez sur Entrée, puis tapez yes et appuyez sur Entrée",
    setup_guide_proton_files: "Ensuite, importez les fichiers EML dans Aster sur cet ordinateur",
    setup_guide_proton_button: "Obtenir l'outil",
    setup_guide_other_find: "Dans les paramètres de votre ancienne messagerie, cherchez Exporter ou Télécharger",
    setup_guide_other_format: "Si vous pouvez choisir un format, sélectionnez MBOX ou EML",
    setup_guide_other_choose: "Une fois le téléchargement terminé, choisissez le fichier ici",
    setup_guide_outlook_body: "Connectez-vous à Microsoft, puis sélectionnez Accepter. Aster copie vos anciens e-mails.",
    setup_bring_title: "Transférez vos anciens e-mails",
    setup_bring_old_provider: "votre ancien fournisseur",
    setup_bring_sign_in: "Se connecter avec {{provider}}",
    setup_bring_sign_in_body: "Copiez vos anciens e-mails de {{provider}} vers Aster.",
    setup_bring_file: "Choisir un fichier de messagerie",
    setup_bring_file_body: "Importez une exportation d’e-mails (fichier MBOX ou EML) depuis {{provider}}.",
    setup_bring_started: "Votre importation a commencé. Elle se poursuit en arrière-plan.",
    setup_bring_storage: "Vous avez {{total}} Go d’e-mails. Les 10 Go les plus récents arrivent en premier. Passez à un forfait supérieur pour importer les {{rest}} Go restants.",
    setup_bring_see_plans: "Voir les forfaits",
    setup_bring_not_now: "Pas maintenant",
    setup_bring_change: "Choisir un autre fournisseur",
    setup_import_progress: "Importation de {{done}} e-mails sur {{total}}",
    setup_bring_email: "Votre adresse {{provider}}",
    setup_bring_password_hint: "Votre mot de passe habituel ne fonctionne pas ici.",
    setup_bring_connect: "Connecter {{provider}}",
    setup_bring_limit:
      "Votre forfait n’inclut pas d’autre compte connecté. Vous pouvez choisir un fichier de messagerie à la place.",
    setup_bring_sign_in_failed: "Impossible de connecter votre compte. Réessayez.",
    setup_bring_password_refused:
      "Ce mot de passe n'a pas été accepté. Créez un mot de passe d'application et collez-le ici.",
    setup_bring_failed: "La connexion a échoué. Vérifiez votre adresse et votre mot de passe d’application, puis réessayez.",
    setup_bring_popup: "Votre navigateur a bloqué la fenêtre de connexion. Autorisez les fenêtres pop-up, puis réessayez.",
    setup_import_starting: "Démarrage de l’importation",
    setup_import_done: "Votre importation est terminée",
    setup_mode_title: "Quels e-mails voulez-vous de {{provider}} ?",
    setup_mode_all: "Tous mes e-mails",
    setup_mode_all_tip: "Vos anciens e-mails et les nouveaux.",
    setup_mode_new: "Seulement les nouveaux",
    setup_mode_new_tip: "Les e-mails reçus à partir de maintenant.",
    setup_mode_done: "{{provider}} est connecté",
    setup_import_failed: "L’importation s’est arrêtée. Reconnectez-vous pour la relancer.",
    setup_mail_title: "Configurez votre messagerie",
    setup_stage_keys: "Création de vos clés de chiffrement",
    setup_stage_lock: "Protection de vos clés avec votre mot de passe",
    setup_stage_inbox: "Configuration de votre boîte de réception",
    setup_mail_subtitle: "Voici les réglages recommandés. Modifiez ceux que vous voulez.",
    setup_mail_images: "Bloquer les images distantes",
    setup_mail_images_tip: "Les expéditeurs ne savent pas quand vous ouvrez leur e-mail.",
    setup_mail_notify: "Notifications",
    setup_mail_notify_tip: "Soyez averti à l'arrivée d'un e-mail.",
    setup_mail_conversation: "Affichage par conversation",
    setup_mail_conversation_tip: "Les réponses restent groupées avec le premier e-mail.",
    setup_mail_undo: "Annuler l’envoi",
    setup_mail_undo_tip: "Rattrapez une erreur après l’envoi.",
    setup_mail_seconds: "{{count}} s",
    setup_mail_signature: "Signature",
    setup_mail_signature_tip: "Ajoutez une signature à la fin de chaque e-mail envoyé.",
    setup_mail_two_factor: "Connexion en deux étapes",
    setup_mail_two_factor_tip: "Demande un code à la connexion.",
    setup_mail_two_factor_now: "Configurer maintenant",
    setup_alias_title: "Vos alias",
    setup_alias_count: "{{used}} sur {{limit}} utilisés",
    setup_alias_help: "Un alias est une adresse distincte pour les boutiques et les sites.",
    setup_alias_own: "Créer le vôtre",
    setup_alias_remove_failed: "Impossible de retirer cet alias. Retirez-le plus tard dans les Paramètres.",
    setup_mail_later: "Vous pouvez modifier ces réglages à tout moment dans les Paramètres.",
    setup_mail_continue: "Utiliser ces réglages",
    onboarding_address_label: "Votre adresse Aster",
    onboarding_address_subtitle:
      "Choisissez votre adresse. Un seul compte Aster pour tous les services Aster.",
    install_limit_sign_in_desc: "Utilisez un compte que vous avez déjà.",
    install_limit_upgrade_desc:
      "Les forfaits payants vous permettent de créer plus de comptes sur cet appareil. Connectez-vous, puis choisissez un forfait.",
    sign_up_temporarily_unavailable:
      "L'inscription est temporairement indisponible. Réessayez dans quelques minutes.",
    account_created_sign_in_pending:
      "Votre compte est prêt, mais vous n'êtes pas encore connecté. Enregistrez vos codes de récupération, puis continuez pour vous connecter.",
    contact_support: "contacter le support",
    recovery_email_verified: "E-mail de récupération vérifié",
    verification_failed: "Impossible de vérifier votre adresse e-mail.",
    go_to_inbox: "Aller à la boîte de réception",
    end_to_end_encrypted: "Chiffrement de bout en bout",
    recovery_email_verified_desc:
      "Votre e-mail de récupération est vérifié et associé à votre compte.",
    verification_failed_desc:
      "Ce lien a expiré ou n'est plus valide. Envoyez un nouvel e-mail de vérification depuis les paramètres de votre compte.",
    browser_login_sign_in_password:
      "Se connecter avec un mot de passe à la place",
    log_in: "Se connecter",
    welcome_subtitle:
      "Une messagerie moderne, chiffrée pour vous et illisible pour tous les autres.",
    browser_login_generate_new: "Générer un nouveau code",
    browser_login_expires_in: "Expire dans ",
    browser_login_desc:
      "Ouvrez Aster Mail dans votre navigateur, allez dans Réglages et saisissez ce code pour associer votre téléphone.",
    browser_login_title: "Se connecter avec le navigateur",
    backup_email_placeholder: "E-mail de secours",
    close_this_tab: "Fermer cet onglet",
    device_code_copy: "Copier le code",
    device_code_expired: "Code expiré",
    device_code_expired_description:
      "Ce code a expiré. Obtenez-en un nouveau depuis votre application de bureau.",
    device_code_expires_in: "Expire dans",
    device_code_get_new: "Obtenir un nouveau code",
    device_code_for_account:
      "Pour vous connecter à {{email}}, approuvez ce code depuis ce compte. Si vous l'approuvez depuis un autre compte, vous serez connecté à cet autre compte.",
    device_code_any_account:
      "Ce code vous connecte au compte depuis lequel vous l'approuvez.",
    device_code_instruction:
      "Entrez ce code sur votre autre appareil pour vous connecter.",
    device_code_open_browser: "Ouvrir dans le navigateur",
    device_code_title: "Code d'appareil",
    device_code_waiting: "En attente de confirmation",
    email_copied: "E-mail copié",
    last_updated: "Dernière mise à jour : {{date}}",
    link_device_cancel: "Annuler",
    link_device_code_placeholder: "Code à 6 chiffres",
    link_device_confirm_button: "Confirmer",
    link_device_confirm_prompt: "Confirmer l'association de l'appareil ?",
    link_device_confirming: "Confirmation en cours...",
    link_device_desktop: "Nouvel appareil",
    link_device_extension: "Extension de navigateur",
    link_device_extension_grant_notice:
      "L'association donne à Aster Companion sur {{device}} l'accès aux adresses et aux alias de {{email}}, afin qu'il puisse les saisir sur les sites web et créer de nouveaux alias.",
    device_fingerprint: "Empreinte de l'appareil",
    device_fingerprint_copy: "Copier l'empreinte de l'appareil",
    link_device_grant_notice:
      "L'association donne à l'application sur {{device}} un accès complet à {{email}}, y compris à vos e-mails et à vos clés de chiffrement.",
    link_device_own_device_warning:
      "Continuez uniquement si vous avez lancé cette opération dans une application Aster sur votre propre appareil. Si quelqu'un d'autre vous a donné ce code, n'associez pas l'appareil.",
    link_device_fingerprint_enter:
      "Entrez l'empreinte de l'appareil affichée dans l'application que vous associez. Certaines applications l'appellent code de vérification.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Cela ne correspond pas à l'appareil de ce code d'association. Comparez chaque caractère avec l'application que vous associez, puis réessayez. Si cela ne correspond toujours pas, n'associez pas l'appareil.",
    link_device_fingerprint_link_mismatch:
      "Le lien qui a ouvert cette page appartient à un autre appareil que celui de ce code d'association. Vous ne pouvez donc pas associer l'appareil ici. Obtenez un nouveau code dans l'application que vous associez, puis réessayez.",
    link_device_update_required:
      "Mettez à jour Aster sur l’appareil à associer, puis réessayez.",
    link_device_update_desktop:
      "Si l'application ne l'affiche pas, choisissez Vérifier cet appareil dans l'application. Si l'application ne propose pas cette option, mettez-la à jour, puis réessayez.",
    device_code_fingerprint_required_hint:
      "Votre navigateur demande cette empreinte de l'appareil avant d'associer l'appareil.",
    device_code_verify_toggle: "Vérifier cet appareil",
    link_device_fingerprint_hint:
      "Saisissez le code de vérification affiché sur votre nouvel appareil. Dans l'app de bureau, sélectionnez Vérifier cet appareil pour l'afficher.",
    link_device_fingerprint_incomplete:
      "Pour associer l'appareil, saisissez le code de vérification complet de votre nouvel appareil.",
    device_code_fingerprint_hint:
      "Pour associer cet appareil, saisissez ce code sur l'appareil sur lequel vous êtes déjà connecté.",
    link_device_change_account: "Changer de compte",
    link_device_choose_account: "Choisissez un compte",
    link_device_choose_account_description: "Pour associer un nouvel appareil",
    link_device_choose_account_note:
      "Vos clés de chiffrement restent chiffrées lorsqu'elles passent d'un appareil à l'autre.",
    link_device_use_another_account: "Utiliser un autre compte",
    link_device_use_this_account: "Utiliser ce compte",
    link_device_other_accounts: "Passer à un autre compte",
    link_device_enter_code:
      "Entrez le code d'association affiché dans l'application que vous associez.",
    link_device_expired_code:
      "Ce code a expiré ou ne correspond pas. Utilisez le code actuel de l'application que vous associez.",
    link_device_failed:
      "Impossible d'associer l'appareil. Recommencez depuis le début et réessayez. Votre compte est inchangé.",
    link_device_invalid_code:
      "Un code de liaison comporte 8 caractères. Vérifiez le code et réessayez.",
    hub_accounts_or_password: "Ou connectez-vous avec votre mot de passe",
    hub_account_password_required: "Mot de passe requis",
    hub_account_link_failed:
      "Pour continuer avec ce compte, saisissez son mot de passe.",
    link_device_success: "Appareil lié avec succès",
    link_device_success_description:
      "Votre appareil est maintenant associé. Vous pouvez fermer cet onglet.",
    link_device_title: "Lier un appareil",
    link_keys_locked_title: "Votre trousseau est verrouillé",
    link_keys_locked_description:
      "Aster Mail conserve les clés de cet appareil dans le trousseau du système et ne parvient pas à l'ouvrir. Déverrouillez votre trousseau, puis réessayez.",
    link_device_again: "Associer à nouveau cet appareil",
    link_keys_no_keyring_title: "Aucun trousseau disponible",
    link_keys_no_keyring_description:
      "Aster Mail a besoin d'un trousseau système pour protéger les clés de cet appareil et ne parvient pas à y enregistrer. Vérifiez qu'un trousseau est configuré et déverrouillé, puis réessayez. Sous Linux, utilisez GNOME Keyring, KWallet ou KeePassXC avec Secret Service activé.",
    link_keys_failed_title: "Les clés de cet appareil ne sont pas prêtes",
    link_keys_failed_description:
      "Aster Mail ne parvient pas à préparer les clés nécessaires pour associer cet appareil. Réessayez et, si le problème persiste, contactez l'assistance en indiquant la référence ci-dessous.",
    link_code_offline_title: "Impossible de joindre Aster Mail",
    link_code_offline_description:
      "Cet appareil ne parvient pas à se connecter pour obtenir un code d'association. Vérifiez votre connexion Internet, puis réessayez.",
    link_code_rate_limited_title: "Trop de tentatives",
    link_code_rate_limited_description: "Patientez une minute, puis réessayez.",
    link_code_failed_title: "Impossible d'obtenir un code d'association",
    link_code_failed_description:
      "Aster Mail ne peut pas créer de code pour cet appareil pour le moment. Réessayez et, si le problème persiste, contactez l'assistance en indiquant la référence ci-dessous.",
    link_device_try_again:
      "Cela n'a pas fonctionné. Recommencez depuis le début et réessayez.",
    link_device_verify_button: "Vérifier",
    pair_device_cancel: "Annuler",
    pair_device_failed:
      "Impossible de terminer l'association. Recommencez depuis votre application de bureau. Votre compte est inchangé.",
    plan_continue_as_free: "Continuer avec le forfait gratuit",
    academic_offer_sent:
      "Lien de vérification envoyé à {{ email }}. Après le clic, votre code apparaîtra dans Paramètres, section Facturation.",
    academic_offer_headline: "Étudiant ou journaliste ?",
    academic_offer_subline:
      "30 % de réduction sur Star, Nova et Supernova pendant un an. Étudiants : saisissez votre e-mail universitaire et nous vous envoyons un lien de vérification.",
    academic_offer_cta: "M'envoyer le lien de vérification",
    academic_offer_not_now: "Pas maintenant",
    academic_offer_journalist_link: "Je suis journaliste",
    academic_offer_student_link: "Je suis étudiant",
    academic_offer_sent_title: "Vérifiez votre boîte",
    academic_offer_continue: "Continuer",
    academic_offer_j_step1: "Terminez la création de votre compte",
    academic_offer_j_step2:
      "Écrivez à hello@aster.me avec votre carte de presse, page d'équipe ou liens d'articles",
    academic_offer_j_step3:
      "Votre code de 30 % apparaîtra dans Paramètres, section Facturation",
    plan_footer_reassurance:
      "Tous les forfaits incluent le chiffrement à accès zéro, aucune publicité et une garantie de remboursement de 30 jours. Changez ou annulez à tout moment.",
    plan_duo_description:
      "Stockage chiffré partagé et une seule facture pour deux personnes.",
    plan_family_description:
      "Stockage chiffré partagé et une seule facture pour 6 personnes maximum.",
    plan_starter_description:
      "Plus de stockage et d'alias pour un usage personnel quotidien.",
    plan_pro_description:
      "Un stockage généreux et des alias pour les utilisateurs avancés.",
    plan_loading: "Chargement des forfaits...",
    plan_nova_description: "Idéal pour un usage personnel.",
    plan_recommended: "Recommandé",
    plan_select: "Choisir",
    plan_selection_subtitle:
      "Commencez gratuitement ou choisissez un forfait premium.",
    plan_selection_title: "Choisissez votre forfait",
    plan_star_description:
      "Plus de stockage, plus d'alias et jusqu'à 5 domaines personnalisés.",
    plan_supernova_description: "Pour les équipes et professionnels.",
    plan_view_full_features: "Voir toutes les fonctionnalités",
    passkey_sign_in: "Se connecter avec une clé d’accès",
    trust_this_device_30_days:
      "Faire confiance à cet appareil pendant 30 jours",
    use_another_method: "Utiliser une autre méthode",
    username_taken_during_signup:
      "Cette adresse a été prise pendant votre inscription. Choisissez un autre nom d'utilisateur pour continuer.",
    username_check_rate_limited:
      "Vous avez vérifié trop d'adresses. Réessayez plus tard.",
    username_in_use: "Ce nom d'utilisateur est déjà pris. Essayez-en un autre.",
    verification_success_desc:
      "Votre adresse e-mail a été vérifiée avec succès.",
    verification_success_title: "E-mail vérifié",
    webauthn_not_supported:
      "Ce navigateur ne prend pas en charge les clés de sécurité. Essayez un autre navigateur ou connectez-vous avec votre mot de passe.",
    remove_photo: "Supprimer la photo",
    captcha_load_failed:
      "Impossible de charger le contrôle de sécurité. Vérifiez votre connexion ou un éventuel bloqueur de contenu, puis réessayez.",
    academic_verified_signin_note:
      "Statut étudiant vérifié. Connectez-vous et votre remise de 30 % sera appliquée au paiement.",
    academic_failed_signin_note:
      "Ce lien de vérification a expiré ou a déjà été utilisé. Connectez-vous et demandez-en un nouveau dans les réglages de facturation.",
    link_device_upgrade_required_toast:
      "Associer un appareil Bridge nécessite un abonnement Star ou supérieur. Passez à un abonnement supérieur pour continuer.",
    link_device_upgrade_title:
      "Passez à un abonnement supérieur pour associer cet appareil",
    link_device_upgrade_description:
      "Connecter un Bridge d’ordinateur à votre compte nécessite un abonnement Star ou supérieur. Choisissez un abonnement ci-dessous et votre appareil sera associé juste après le paiement.",
    link_device_already_linked:
      "Cet appareil est déjà associé à un autre compte. Dissociez-le d’abord, puis réessayez.",
    link_device_rate_limited:
      "Trop de tentatives. Patientez environ une minute, puis réessayez.",
    link_device_account_suspended:
      "Ce compte est suspendu, il n’est donc pas possible d’associer de nouveaux appareils pour l’instant. Pour résoudre ce problème, contactez l’assistance.",
    link_device_step_up_canceled:
      "Vous avez fermé la vérification d’identité, l’appareil n’est donc pas encore associé. Pour l’associer, sélectionnez de nouveau Confirmer.",
    plan_academic_discount_note:
      "Votre remise de 30 % s’applique automatiquement au paiement dès que votre e-mail est vérifié.",
    plan_referral_discount_note:
      "Votre remise de parrainage s’applique automatiquement au paiement.",
    plan_referral_discount_percent_note:
      "Votre remise de parrainage de {{percent}} % est déjà appliquée ci-dessous.",
    academic_verified_title: "Vous êtes vérifié",
    academic_verified_body:
      "Votre remise étudiante de 30 % est confirmée. Ouverture de vos abonnements...",
    academic_verified_continue: "Choisir votre abonnement",
    academic_offer_sending_title: "Envoi de votre lien de vérification",
    academic_offer_sending_body:
      "Envoi d’un lien de vérification pour la remise de 30 % à {{ email }}.",
    offer_welcome_badge_student: "30 % de remise étudiante",
    offer_welcome_badge_journalist: "30 % de remise journaliste",
    offer_welcome_headline: "Profitez de 30 % de remise",
    offer_welcome_subline_student:
      "Créez votre compte gratuit, puis vérifiez votre e-mail étudiant pour obtenir 30 % de remise sur tout abonnement payant pendant 12 mois.",
    offer_welcome_subline_journalist:
      "Créez votre compte gratuit, puis vérifiez votre carte de presse pour obtenir 30 % de remise sur tout abonnement payant pendant 12 mois.",
  },
  passkeys: {
    window_prompt_title: "Continuer dans une nouvelle fenêtre",
    window_prompt_message:
      "Ce navigateur ne peut pas utiliser votre clé d'accès sur cette page. Pour terminer, continuez dans une fenêtre Aster Mail sur app.astermail.org.",
    relay_title: "Confirmez avec votre clé d'accès",
    relay_body:
      "{{app}} vous demande de confirmer avec votre clé d'accès ou votre clé de sécurité. Continuez uniquement si vous avez lancé cette action dans {{app}}.",
    relay_unavailable:
      "Pour utiliser votre clé d'accès, ouvrez cette fenêtre depuis une app Aster. Vous pouvez fermer cette fenêtre.",
    relay_done: "Vous pouvez fermer cette fenêtre.",
    passkey_setup_cancelled: "Configuration de la clé d'accès annulée.",
    security_key_not_found:
      "L'authentification a été annulée, ou aucun authentificateur n'est disponible sur cet appareil.",
    no_platform_authenticator:
      "Windows Hello n'est pas configuré sur cet appareil. Accédez à Paramètres Windows > Comptes > Options de connexion pour ajouter un code PIN, une empreinte digitale ou la reconnaissance faciale.",
    saved_to_password_manager:
      "Clé d'accès enregistrée dans votre gestionnaire de mots de passe. Pour utiliser Windows Hello à la place, fermez la boîte de dialogue du gestionnaire de mots de passe lorsqu'elle apparaît.",
    passkey_hint:
      "Utilise Windows Hello, Face ID ou Touch ID. Si votre gestionnaire de mots de passe s'ouvre, vous pouvez l'y enregistrer ou mettre l'extension en pause pour utiliser Windows Hello directement.",
    security_key_hint:
      "Ajoute un second facteur via Windows Hello, un YubiKey ou votre gestionnaire de mots de passe.",
    section_title: "Clés d’accès et clés de sécurité",
    section_description:
      "Utilisez des clés d’accès pour vous connecter rapidement et en toute sécurité avec la biométrie ou le code de votre appareil. Les clés de sécurité utilisent l’authentificateur de votre appareil comme deuxième facteur.",
    add_passkey: "Ajouter une clé d’accès",
    add_security_key: "Ajouter une clé de sécurité",
    no_passkeys: "Aucune clé d’accès ni clé de sécurité enregistrée",
    passkey_badge: "Clé d’accès",
    security_key_badge: "Clé de sécurité",
    registered: "Ajoutée",
    last_used: "Dernière utilisation",
    never_used: "Jamais utilisée",
    remove: "Retirer",
    delete_passkey_title: "Supprimer le passkey ?",
    delete_passkey_description:
      "« {{name}} » sera supprimé de votre compte. Vous ne pourrez plus l'utiliser pour vous connecter.",
    delete_security_key_title: "Supprimer la clé de sécurité ?",
    other_devices_signed_out:
      "Aster vous a déconnecté sur vos autres appareils. Pour les utiliser à nouveau, connectez-vous et confirmez avec votre clé de sécurité.",
    remove_last_key_step_up_title: "Supprimer votre dernière clé de sécurité ?",
    remove_last_key_step_up_description:
      "Il s'agit du dernier deuxième facteur de votre compte. Pour le supprimer, saisissez votre mot de passe.",
    delete_security_key_description:
      "« {{name}} » sera supprimée de votre compte. Elle ne pourra plus servir de second facteur.",
    removed: "Clé d’accès supprimée",
    register_success: "Clé d’accès enregistrée",
    registering: "Enregistrement…",
    not_supported:
      "Votre navigateur ne prend pas en charge les clés d’accès. Essayez un navigateur récent comme Chrome, Safari ou Firefox.",
    sign_in_with_passkey: "Se connecter avec une clé d’accès",
    authenticating: "Authentification…",
    vault_needs_password:
      "Saisissez votre mot de passe pour déchiffrer votre coffre pour la première fois.",
    unnamed_passkey: "Clé d’accès",
    unnamed_security_key: "Clé de sécurité",
    rename: "Renommer",
    rename_saved: "Nom mis à jour",
    rename_unavailable:
      "Le nom n’a pas été modifié, car il n’est pas possible de le changer pour le moment. Réessayez plus tard.",
    name_not_saved:
      "La clé a été ajoutée, mais son nom n’a pas été enregistré. Vous pourrez la nommer plus tard, lorsque le changement de nom sera disponible.",
  },
  errors: {
    sending_limited: "L'envoi est limité",
    sending_limited_body:
      "Nous avons limité l'envoi sur ce compte pendant que nous examinons une activité inhabituelle. Vous pouvez toujours lire, rechercher et exporter tous vos e-mails.",
    sending_limited_body_verify:
      "Nous avons limité l'envoi sur ce compte pendant que nous examinons une activité inhabituelle. Vous pouvez toujours lire, rechercher et exporter tous vos e-mails. Passer à un forfait payant valide votre compte et réactive l'envoi.",
    sending_limited_verify_action: "Mettre à niveau pour valider",
    alias_removed_for_safety: "Supprimé par sécurité",
    alias_removed_for_safety_body:
      "Cet alias a été supprimé, car il semblait pouvoir servir à usurper l'identité d'une autre personne.",
    alias_sending_disabled:
      "L'envoi depuis cet alias est désactivé. Pour envoyer depuis cet alias, activez d'abord l'envoi.",
    auth_salt_collision:
      "La connexion a été interrompue parce que le serveur a envoyé une valeur non sécurisée. Rien n'a été déverrouillé. Contactez l'assistance avant de réessayer.",
    legacy_login_salt_new_device:
      "Pour terminer une mise à jour de sécurité de votre compte, connectez-vous sur un appareil que vous avez déjà utilisé avec Aster. Si ce n'est pas possible, réinitialisez votre mot de passe avec votre clé de récupération.",
    upload_too_large:
      "L'envoi est trop volumineux. Pour continuer, retirez ou réduisez un fichier, puis réessayez.",
    failed_remove_reaction: "Impossible de supprimer la réaction. Réessayez.",
    cannot_react_own_message:
      "Vous ne pouvez pas réagir à votre propre message.",
    cannot_react_draft:
      "Vous ne pouvez pas réagir à un brouillon ou à un message programmé.",
    cannot_react_spam_or_trash:
      "Vous ne pouvez pas réagir aux messages dans Spam ou Corbeille.",
    cannot_react_reply_to:
      "Vous ne pouvez pas réagir à un message avec une adresse de réponse.",
    cannot_react_too_many_recipients:
      "Vous ne pouvez pas réagir à un message avec plus de 20 destinataires.",
    cannot_react_bcc: "Vous ne pouvez pas réagir à un message reçu en Cci.",
    cannot_react_too_many_emojis:
      "Ce message a déjà atteint le nombre maximal de réactions.",
    cannot_react_limit:
      "Vous pouvez ajouter jusqu'à deux réactions à un message. Pour en ajouter une autre, retirez l'une des vôtres.",
    cannot_react_no_recipient:
      "Ce message n'a pas d'expéditeur à qui envoyer la réaction.",
    cannot_react_require_encryption:
      "Tant que l'option Exiger le chiffrement est activée, vous ne pouvez pas réagir aux messages de personnes extérieures à Aster.",
    failed_send_reaction: "Impossible d'envoyer la réaction. Réessayez.",
    reactions_disabled: "Les réactions sont désactivées dans vos paramètres.",
    pending_email_verification:
      "Consultez votre e-mail et cliquez sur le lien de vérification pour activer ce compte.",
    generic: "Un problème est survenu. Réessayez.",
    network:
      "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    unauthorized:
      "Vous n'êtes pas autorisé à effectuer cette action. Si vous pensez qu'il s'agit d'une erreur, contactez votre administrateur.",
    not_found: "Élément introuvable. Il a peut-être été déplacé ou supprimé.",
    validation: "Vérifiez les champs mis en évidence et réessayez.",
    server: "Un problème est survenu de notre côté. Réessayez dans un instant.",
    timeout: "La requête a expiré. Vérifiez votre connexion et réessayez.",
    rate_limit:
      "Vous effectuez cette action trop souvent. Patientez un instant, puis réessayez.",
    invalid_credentials:
      "E-mail ou mot de passe incorrect. Réessayez, ou réinitialisez votre mot de passe sur astermail.org/reset.",
    invalid_credentials_new_domain:
      "E-mail ou mot de passe incorrect. Si vous n’êtes pas encore passé à @aster.me, connectez-vous avec votre adresse @astermail.org ou @aster.cx.",
    session_expired: "Cette session est terminée. Reconnectez-vous pour votre sécurité.",
    try_again: "Réessayez.",
    sign_in_domain_unsupported:
      "Connectez-vous avec l'adresse astermail.org ou aster.cx utilisée lors de votre inscription. Les adresses sur votre propre domaine mènent au même compte.",
    sign_in_domain_unsupported_new_domain:
      "Connectez-vous avec l'adresse aster.me, astermail.org ou aster.cx utilisée lors de votre inscription. Les adresses sur votre propre domaine mènent au même compte.",
    invalid_username: "Saisissez un nom d'utilisateur de 3 à 40 caractères.",
    enter_password: "Pour continuer, saisissez votre mot de passe.",
    password_too_long:
      "Ce mot de passe est trop long. Utilisez-en un plus court.",
    account_not_found:
      "Impossible de trouver un compte avec ce nom. Vérifiez l'orthographe, ou réinitialisez votre mot de passe sur astermail.org/reset.",
    login_failed:
      "Impossible de vous connecter. Réessayez. Votre compte n'est pas verrouillé.",
    decrypt_failed:
      "Ce mot de passe n'a pas déverrouillé vos clés sur cet appareil. Réessayez. Si l'échec persiste, utilisez un code de récupération sur astermail.org/reset. Vos données sur le serveur sont inchangées.",
    send_limit_reached:
      "Vous avez atteint votre limite d'envoi quotidienne. Réessayez dans {{time}}. Votre brouillon est enregistré.",
    ip_blocked:
      "Trop de tentatives de connexion ont échoué. Attendez {{time}}, puis réessayez. Votre compte n'est pas verrouillé.",
    an_error_occurred: "Un problème est survenu. Réessayez.",
    failed_to_block_sender: "Impossible de bloquer cet expéditeur. Réessayez.",
    failed_to_snooze:
      "Impossible de mettre cet e-mail en attente. Réessayez. Il est toujours dans votre boîte de réception.",
    ghost_alias_not_found: "Impossible de trouver l'alias fantôme de ce fil.",
    failed_to_resolve_ghost_alias:
      "Impossible de charger l'alias fantôme de ce fil. Réessayez.",
    ghost_alias_rate_limit:
      "Vous avez utilisé tous vos alias fantômes pour ce mois. Pour en obtenir davantage, passez à un forfait supérieur ou attendez la réinitialisation mensuelle.",
    ghost_alias_already_exists:
      "Vous avez déjà cet alias fantôme sur votre compte.",
    failed_to_create_ghost_alias:
      "Impossible d'enregistrer cet alias fantôme. Réessayez. Vos autres alias sont inchangés.",
    ghost_expiry_extend_only:
      "Vous pouvez seulement prolonger l'expiration d'un alias fantôme, pas la raccourcir.",
    ghost_expiry_update_failed:
      "Impossible de mettre à jour l'expiration. Réessayez.",
    failed_to_activate_ghost_mode:
      "Impossible d'activer le mode fantôme. Réessayez.",
    wrong_vault_password:
      "Ce mot de passe n'a pas déverrouillé vos clés sur cet appareil. Réessayez. Si l'échec persiste, utilisez un code de récupération sur astermail.org/reset. Vos données sur le serveur sont inchangées.",
    vault_tampered:
      "Les données chiffrées de cet appareil ne correspondent pas à ce qu'Aster attendait, ce qui peut indiquer une manipulation. Pour les vérifier, accédez à Paramètres > Confidentialité et sécurité. Si l'avertissement réapparaît, contactez hello@aster.me. Vos données sur le serveur sont inchangées.",
    vault_version_drift:
      "Aster met à niveau votre stockage chiffré, qui provient d'une ancienne version. Vos données sont en sécurité, et cette opération n'a lieu qu'une seule fois.",
    vault_missing_key:
      "Impossible de trouver la clé d'appareil nécessaire pour lire ce stockage. Pour associer à nouveau cet appareil, déconnectez-vous, puis reconnectez-vous. Vos données sur le serveur sont inchangées.",
    wrong_folder_password:
      "Mot de passe du dossier incorrect. Réessayez. Le dossier reste verrouillé.",
    folder_password_wait:
      "Trop de tentatives de saisie du mot de passe du dossier. Attendez {{time}}, puis réessayez.",
    wrong_external_account_password:
      "Le mot de passe de votre compte externe ne correspond pas. Vérifiez-le dans les Paramètres, puis réessayez. Votre connexion enregistrée est inchangée.",
    decrypt_wrong_key:
      "Cet appareil n'a pas la bonne clé pour lire cet e-mail. Déconnectez-vous, puis reconnectez-vous. Votre e-mail est en sécurité sur le serveur.",
    decrypt_corrupt_ciphertext:
      "Cet e-mail se trouve sur le serveur, mais il a été corrompu pendant le téléchargement. Actualisez et réessayez. Si l'échec persiste, contactez hello@aster.me.",
    decrypt_sender_error:
      "L'expéditeur a chiffré cet e-mail dans un format qu'Aster ne peut pas lire. Demandez-lui de le renvoyer. Vos autres e-mails ne sont pas affectés.",
    metadata_undecryptable_change:
      "Cet appareil ne peut pas ouvrir les détails de ce message, donc votre modification n'est pas enregistrée. Pour recharger vos clés, déconnectez-vous puis reconnectez-vous. Votre message sur le serveur reste inchangé.",
    no_unsubscribe_method:
      "Cet expéditeur n'a pas inclus d'en-tête de désabonnement. Pour vous désabonner, utilisez le lien dans l'e-mail ou marquez-le comme indésirable.",
    invalid_unsubscribe_address:
      "L'adresse de désabonnement de cet expéditeur n'est pas valide. Pour vous désabonner, utilisez le lien dans l'e-mail.",
    tor_unsupported_platform:
      "Tor n'est pas disponible dans Aster Mail. Pour utiliser Tor, ouvrez Aster Mail dans Tor Browser.",
    tor_native_only:
      "Tor n'est pas disponible dans Aster Mail. Pour utiliser Tor, ouvrez Aster Mail dans Tor Browser.",
    tor_plugin_missing:
      "Tor n'est pas disponible dans Aster Mail. Pour utiliser Tor, ouvrez Aster Mail dans Tor Browser.",
    cdn_relay_misconfigured:
      "Le relais CDN n'est pas configuré pour cette version. Passez à une connexion directe dans Paramètres. Si vous avez besoin d'aide, contactez hello@aster.me.",
    device_repair_required:
      "La clé de cet appareil est manquante. Associez à nouveau l'appareil depuis votre application de bureau. Votre compte et vos données sont inchangés.",
    device_challenge_mismatch:
      "La vérification d'identité de cet appareil n'a pas correspondu, ce qui peut indiquer une altération. Ré-appairez-le depuis votre application de bureau, et si l'avertissement revient, contactez hello@aster.me.",
    metadata_migration_stalled:
      "Impossible de terminer la mise à niveau de votre stockage local après plusieurs tentatives. Vérifiez votre connexion et rouvrez Aster. Vos e-mails sur le serveur sont en sécurité.",
    account_already_added:
      "Vous êtes déjà connecté à ce compte sur cet appareil. Passez-y depuis le menu des comptes.",
    client_upgrade_required:
      "Pour continuer à utiliser votre compte, mettez à jour Aster Mail vers la dernière version.",
    address_consecutive_dots:
      "Une adresse ne peut pas contenir deux points consécutifs.",
    address_numeric_only:
      "Une adresse ne peut pas être uniquement des chiffres.",
    address_empty: "Saisissez la partie de l'adresse située avant le @.",
    address_invalid_chars:
      "Utilisez uniquement des lettres, des chiffres, des points, des traits de soulignement et des traits d'union.",
    address_too_long: "Utilisez 64 caractères au maximum.",
    address_too_short: "Saisissez au moins un caractère.",
    alias_consecutive_dots:
      "Un alias ne peut pas contenir deux points consécutifs.",
    alias_numeric_only:
      "Un nom d'alias ne peut pas être uniquement des chiffres.",
    alias_empty: "Saisissez un nom d'alias.",
    alias_invalid_chars:
      "Utilisez uniquement des lettres, des chiffres, des points, des traits de soulignement et des traits d'union.",
    alias_not_available: "Cet alias est déjà pris. Essayez-en un autre.",
    alias_too_long: "Utilisez 64 caractères au maximum.",
    alias_too_short: "Utilisez au moins 3 caractères.",
    all_emails_rejected:
      "Les {{count}} e-mails de ce fichier ont tous été ignorés car chacun était dépourvu d'expéditeur ou de corps, donc rien n'a été importé. Vérifiez l'export source et réessayez.",
    auth_required: "Connectez-vous pour continuer.",
    authentication_cancelled: "Authentification annulée",
    authentication_failed:
      "Impossible de vous connecter. Réessayez. Votre compte n'est pas verrouillé.",
    authentication_failed_webauthn:
      "Impossible de vous connecter avec votre clé d'accès. Réessayez ou utilisez une autre méthode de vérification.",
    passkey_sign_in_not_found:
      "La connexion par clé d'accès a été annulée, ou aucune clé d'accès n'a été trouvée pour ce compte. Réessayez ou utilisez une autre méthode de vérification.",
    passkey_sign_in_timed_out:
      "La connexion par clé d'accès a expiré. Réessayez, puis confirmez sur votre appareil lorsqu'il vous le demande.",
    passkey_sign_in_not_supported:
      "Ce navigateur ne peut pas utiliser de clés d'accès sur cette page. Essayez un autre navigateur ou utilisez une autre méthode de vérification.",
    cannot_send_no_keys:
      "Le chiffrement obligatoire est activé, et Aster n'a pas de clé pour {{recipients}}. Pour envoyer, demandez-leur de partager une clé, ou désactivez le chiffrement obligatoire dans les Paramètres. Votre brouillon est enregistré.",
    sender_address_refused:
      "Aster n'a pas pu envoyer ce message depuis l'adresse du champ De. Pour l'envoyer, choisissez une autre adresse. Votre brouillon est enregistré.",
    cannot_send_no_recipient_keys:
      "Le chiffrement obligatoire est activé, et aucun de vos destinataires n'a de clé enregistrée. Pour envoyer, demandez-leur d'en partager une, ou désactivez le chiffrement obligatoire dans les Paramètres. Votre brouillon est enregistré.",
    recipient_keys_unavailable:
      "Aucune clé de chiffrement n'est disponible pour {{recipients}}. Vérifiez que l'adresse est correcte, puis réessayez. Votre brouillon est enregistré.",
    recipient_not_on_aster:
      "Aucun compte Aster Mail n'utilise {{recipients}}. Vérifiez l'orthographe, puis réessayez. Votre brouillon est enregistré.",
    cannot_send_no_recovery_key:
      "Aster ne peut pas encore envoyer ce message car il manque au compte du destinataire les clés pour le lire. Demandez-lui d'ouvrir Aster sur un appareil ou de mettre à jour son application pour renouveler ces clés, puis réessayez. Votre brouillon est enregistré.",
    message_password_too_weak:
      "Le mot de passe du message est trop faible, le message n'a donc pas été envoyé. Utilisez au moins 12 caractères, avec un chiffre, un symbole ou des majuscules et des minuscules.",
    recipient_key_untrusted:
      "La clé de chiffrement d'un destinataire a changé, le message n'a donc pas été envoyé. Pour l'envoyer, confirmez le changement avec cette personne par un autre moyen, puis choisissez Faire confiance à la nouvelle clé.",
    recipient_key_unconfirmed:
      "Cet appareil n'a pas confirmé la clé de chiffrement d'un destinataire, le message n'a donc pas été envoyé. Pour l'envoyer, réessayez, comparez l'empreinte avec cette personne par un autre moyen, puis choisissez Faire confiance à la clé.",
    recipient_handshake_weaker:
      "Les clés de chiffrement d'un destinataire offrent désormais moins de protection qu'avant, le message n'a donc pas été envoyé. Demandez à cette personne d'ouvrir Aster ou de mettre à jour son app, puis réessayez.",
    sent_copy_files_pending:
      "Votre message a été envoyé, mais ses pièces jointes ne sont pas encore dans Envoyés. Rouvrez Aster Mail plus tard pour terminer leur enregistrement.",
    sent_copy_files_failed:
      "Votre message a été envoyé, mais ses pièces jointes n'ont pas pu être enregistrées dans Envoyés.",
    sent_copy_keys_missing:
      "Votre compte n'a pas de clés de chiffrement publiées. La copie de ce message dans Envoyés risque donc de ne pas s'ouvrir sur vos autres appareils.",
    recipient_lane_key_refused:
      "La clé de chiffrement publiée d'un destinataire n'a pas passé la vérification, le message n'a donc pas été envoyé. Le renvoyer ne fonctionnera pas tant qu'il n'aura pas ouvert Aster pour publier de nouvelles clés. Votre brouillon est enregistré.",
    recipient_key_unchecked:
      "Le numéro de sécurité d’un destinataire doit être comparé à nouveau. Le message n’a donc pas été envoyé. Ouvrez sa fiche, sélectionnez le numéro de sécurité, puis comparez les numéros. Votre brouillon est enregistré.",
    recipient_verification_unreadable:
      "La vérification enregistrée du numéro de sécurité d'un destinataire ne peut pas être lue sur cet appareil. Le message n'a donc pas été envoyé. Ouvrez sa fiche, sélectionnez le numéro de sécurité, puis supprimez la vérification. Votre brouillon est enregistré.",
    recipient_key_unreadable:
      "La clé de chiffrement enregistrée d'un destinataire est illisible sur cet appareil, le message n'a donc pas été envoyé. Pour l'envoyer, confirmez la clé avec cette personne par un autre moyen, puis choisissez Faire confiance à la nouvelle clé.",
    conversation_state_unconfirmed:
      "Impossible de confirmer le dernier état de chiffrement de cette conversation, le message n'a donc pas été envoyé. Vérifiez votre connexion et réessayez. Votre brouillon est enregistré.",
    conversation_state_storage_failed:
      "Impossible de lire ou d'enregistrer l'état de chiffrement de cette conversation sur cet appareil, le message n'a donc pas été envoyé. Renvoyez-le. Votre brouillon est enregistré.",
    conversation_state_busy:
      "Une autre fenêtre ou un autre appareil a mis à jour cette conversation pendant l'envoi, le message n'a donc pas été envoyé. Renvoyez-le. Votre brouillon est enregistré.",
    recipient_bundle_unreadable:
      "Impossible de lire les clés de chiffrement publiées d'un destinataire, le message n'a donc pas été envoyé. Réessayez plus tard. Votre brouillon est enregistré.",
    conversation_state_missing:
      "L'état de chiffrement de cette conversation est absent du serveur, le message n'a donc pas été envoyé. Déconnectez-vous puis reconnectez-vous pour le restaurer. Votre brouillon est enregistré.",
    key_trust_check_failed:
      "Impossible de vérifier les clés de chiffrement des destinataires, le message n'a donc pas été envoyé. Vérifiez votre connexion et réessayez.",
    recipient_classification_unavailable:
      "Impossible de confirmer comment distribuer le message à {{recipients}}. Vérifiez votre connexion et réessayez.",
    conflict:
      "Cet élément a d'abord été modifié ailleurs. Actualisez pour voir la version la plus récente.",
    connection_failed:
      "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
    daily_limit_reached:
      "Vous avez atteint votre limite d'envoi quotidienne. Réessayez dans {{time}}. Votre brouillon est enregistré.",
    that_provider: "ce fournisseur",
    too_many_recipients:
      "Ce message compte trop de destinataires. Votre compte peut envoyer à {{max}} destinataires à la fois, et cette limite augmente au cours de votre première semaine. Envoyez-le par plus petits groupes. Votre brouillon est enregistré.",
    recipient_concentration:
      "Vous avez atteint la limite horaire d'envoi vers des adresses chez {{domain}}. Envoyer autant de messages d'un coup à un seul fournisseur fait bloquer nos serveurs de messagerie. Réessayez dans {{time}}. Votre brouillon est enregistré.",
    domain_empty: "Saisissez un nom de domaine.",
    domain_invalid_chars:
      "Ce domaine contient des caractères non autorisés. Vérifiez l'orthographe et réessayez.",
    domain_invalid_format: "Saisissez un domaine valide.",
    domain_www_prefix: "Saisissez votre domaine sans www.",
    domain_invalid_label:
      "Une partie de ce domaine est trop longue ou trop courte. Vérifiez le domaine et réessayez.",
    domain_reserved:
      "astermail.org et aster.cx ne peuvent pas être utilisés ici. Utilisez un autre domaine qui vous appartient.",
    domain_reserved_new_domain:
      "aster.me, astermail.org et aster.cx ne peuvent pas être utilisés ici. Utilisez un autre domaine qui vous appartient.",
    domain_too_long: "Ce domaine est trop long. Utilisez-en un plus court.",
    email_skipped_size:
      "L'e-mail {{number}} a été ignoré car il dépasse la limite de {{limit}} Mo. Le reste de votre importation continue.",
    emails_skipped_invalid: "{{count}} e-mail(s) ignoré(s) - invalide(s)",
    encryption_keys_not_loaded:
      "Vos clés privées sont verrouillées sur cet appareil. Pour les déverrouiller, saisissez votre mot de passe. Vos clés sur le serveur sont inchangées.",
    encryption_keys_unavailable:
      "Vos clés privées sont verrouillées sur cet appareil. Pour les déverrouiller, saisissez votre mot de passe. Vos clés sur le serveur sont inchangées.",
    crypto_module_unavailable:
      "Impossible de charger le chiffrement sur cet appareil. Rechargez la page. Si le problème se reproduit, vérifiez votre connexion.",
    ratchet_key_generation_failed:
      "Les clés de chiffrement n'ont pas pu être créées sur cet appareil, votre compte n'a donc pas été créé. Réessayez, et rechargez la page si cela se reproduit.",
    failed_decrypt_draft:
      "Impossible d'ouvrir ce brouillon sur cet appareil. Déconnectez-vous, reconnectez-vous, puis réessayez.",
    failed_encrypt_draft:
      "Impossible d'enregistrer ce brouillon de manière sécurisée sur cet appareil. Réessayez. Votre texte est toujours dans l'éditeur.",
    failed_encrypt_envelope:
      "Impossible de sécuriser cet e-mail pour l'envoi. Réessayez. Votre brouillon est enregistré.",
    pgp_attachments_too_large:
      "Les pièces jointes sont trop volumineuses pour être chiffrées avec la clé PGP du destinataire. Pour envoyer cet e-mail, gardez les pièces jointes sous {{size}} au total. Votre brouillon est enregistré.",
    failed_pgp_encrypt:
      "Impossible de chiffrer cet e-mail avec la clé PGP du destinataire. Réessayez. Votre brouillon est enregistré.",
    failed_parse_csv:
      "Ce CSV n'a pas pu être lu : {{error}}. Vérifiez le fichier et réessayez.",
    failed_parse_email:
      "L'e-mail {{number}} n'a pas pu être lu : {{error}}. Le reste de votre importation continue.",
    failed_parse_eml:
      "Ce EML n'a pas pu être lu : {{error}}. Vérifiez le fichier et réessayez.",
    failed_parse_pst:
      "Impossible de lire un message de ce fichier PST : {{error}}. Exportez plutôt depuis Outlook au format MBOX.",
    failed_parse_pst_file:
      "Impossible de lire ce fichier PST : {{error}}. Exportez depuis votre client de messagerie au format MBOX, puis réessayez.",
    failed_queue_email:
      "Impossible de mettre cet e-mail en file d'attente pour l'envoi. Réessayez. Votre brouillon est enregistré.",
    failed_queue_forward:
      "Impossible de mettre ce transfert en file d'attente pour l'envoi. Réessayez. Votre brouillon est enregistré.",
    failed_queue_reply:
      "Impossible de mettre cette réponse en file d'attente pour l'envoi. Réessayez. Votre brouillon est enregistré.",
    failed_send:
      "Impossible d'envoyer cet e-mail. Réessayez. Votre brouillon est enregistré.",
    send_unconfirmed:
      "Aster n'a pas pu confirmer l'envoi de cet e-mail. Vérifiez Envoyés avant de réessayer. Votre brouillon est enregistré.",
    scheduled_unverifiable:
      "Impossible de vérifier cet e-mail programmé. Vous pouvez uniquement l'annuler.",
    scheduled_may_have_sent:
      "Cet e-mail programmé n'a pas été annulé, car il a peut-être déjà été envoyé. Vérifiez Envoyés.",
    attachments_too_large:
      "Ces pièces jointes dépassent {{size}} au total, la limite d'un message avec votre forfait. Pour l'envoyer, retirez ou réduisez un fichier. Votre brouillon est enregistré.",
    too_many_attachments:
      "Ce message contient plus de {{max}} pièces jointes, la limite d'un message. Pour l'envoyer, retirez quelques pièces jointes. Votre brouillon est enregistré.",
    failed_send_email:
      "Impossible d'envoyer cet e-mail. Réessayez. Votre brouillon est enregistré.",
    failed_send_external:
      "Impossible d'envoyer cet e-mail via votre compte externe associé. Réessayez. Votre brouillon est enregistré.",
    failed_to_list_snoozed:
      "Impossible de charger vos e-mails en attente. Réessayez. Ils sont en sécurité sur le serveur.",
    failed_to_queue_email:
      "Impossible de mettre cet e-mail en file d'attente pour l'envoi. Réessayez. Votre brouillon est enregistré.",
    failed_to_send_external_queued:
      "Impossible d'envoyer cet e-mail via votre compte externe associé. Réessayez. Votre brouillon est enregistré.",
    failed_to_send_queued:
      "Impossible d'envoyer cet e-mail. Réessayez. Votre brouillon est enregistré.",
    failed_to_snooze_email:
      "Impossible de mettre cet e-mail en attente. Réessayez. Il est toujours dans votre boîte de réception.",
    failed_to_snooze_emails:
      "Impossible de mettre ces e-mails en attente. Réessayez.",
    failed_to_unsnooze_email:
      "Impossible de remettre cet e-mail dans votre boîte de réception. Réessayez.",
    file_too_large:
      "Ce fichier fait {{size}} Mo, ce qui dépasse la limite de {{limit}} Mo. Essayez un fichier plus petit.",
    health_check_failed: "Le diagnostic n'a pas abouti. Réessayez.",
    incorrect_password:
      "Mot de passe incorrect. Réessayez. Votre compte n'est pas verrouillé.",
    internal_error:
      "Un problème est survenu de notre côté. Réessayez dans un instant.",
    invalid_request:
      "Impossible de traiter cette demande. Actualisez la page et réessayez.",
    saved_accounts_unavailable:
      "Aster ne peut pas lire vos comptes enregistrés pour le moment. Ils sont toujours sur cet appareil.",
    session_identity_mismatch:
      "Cet appareil était connecté à un autre compte, Aster vous a donc déconnecté pour garder les comptes séparés. Reconnectez-vous. Vos données sont inchangées.",
    vault_rolled_back:
      "Cet appareil possède une copie plus récente de vos clés de chiffrement que celle envoyée par le serveur, donc Aster Mail n'a pas utilisé l'ancienne copie. Reconnectez-vous. Si le problème persiste, contactez l'assistance.",
    key_material_unavailable:
      "Vos clés privées sont verrouillées sur cet appareil. Pour les déverrouiller, saisissez votre mot de passe. Vos clés sur le serveur sont inchangées.",
    max_accounts:
      "Vous pouvez être connecté à {{max}} comptes au maximum en même temps. Pour en ajouter un autre, supprimez-en un.",
    no_active_account:
      "Aucun compte connecté n'a été trouvé sur cet appareil. Connectez-vous pour continuer.",
    no_authenticated_account:
      "Aucun compte connecté n'a été trouvé sur cet appareil. Connectez-vous pour continuer.",
    no_data_in_csv:
      "Ce fichier CSV ne contient aucune ligne. Essayez un autre fichier.",
    no_emails_in_mbox:
      "Ce fichier MBOX ne contient aucun e-mail lisible. Essayez une autre exportation.",
    no_emails_in_pst:
      "Ce fichier PST ne contient aucun e-mail lisible. Essayez une autre exportation.",
    no_keys_available:
      "Vos clés privées sont verrouillées sur cet appareil. Pour les déverrouiller, saisissez votre mot de passe. Vos clés sur le serveur sont inchangées.",
    no_permission:
      "Vous n'êtes pas autorisé à effectuer cette action. Si vous pensez qu'il s'agit d'une erreur, contactez votre administrateur.",
    no_recipients: "Ajoutez au moins un destinataire avant d'envoyer.",
    no_valid_emails_csv:
      "Aucun e-mail utilisable n'a été trouvé dans ce CSV. Le fichier doit contenir des colonnes comme from, to, subject, body et date. Vérifiez les en-têtes et réessayez.",
    pst_conversion_required:
      "Aster ne peut pas lire directement les fichiers PST. Pour importer, exportez vos e-mails depuis Outlook au format MBOX ou en fichiers EML individuels.",
    rate_limited:
      "Vous effectuez cette action trop souvent. Patientez un instant, puis réessayez.",
    registration_cancelled: "Inscription annulée",
    registration_failed:
      "L'inscription n'a pas abouti et aucun compte n'a été créé. Recommencez depuis le début et réessayez.",
    request_timeout:
      "La requête a pris trop de temps. Vérifiez votre connexion et réessayez.",
    row_skipped:
      "La ligne {{number}} a été ignorée car il lui manquait des champs obligatoires. Le reste de votre importation continue.",
    session_expired_login: "Cette session est terminée. Reconnectez-vous pour votre sécurité.",
    session_expired_reenter:
      "Votre session a pris fin. Pour continuer, saisissez votre mot de passe. Votre travail est enregistré.",
    session_expired_send:
      "Votre session a expiré avant l'envoi de cet e-mail. Reconnectez-vous pour l'envoyer. Votre brouillon est enregistré.",
    send_verification_required:
      "Effectuez la vérification pour envoyer cet e-mail. Votre brouillon est enregistré.",
    storage_compromised:
      "Les données chiffrées de cet appareil ne correspondent pas à ce qu'Aster attendait, ce qui peut indiquer une manipulation. Déconnectez-vous, puis reconnectez-vous. Si l'avertissement réapparaît, contactez immédiatement hello@aster.me. Vos données sur le serveur sont inchangées.",
    unexpected_error: "Un problème est survenu. Réessayez.",
    unexpected_health_check_error:
      "Le diagnostic a rencontré une erreur. Réessayez.",
    unknown_error: "Un problème est survenu. Réessayez.",
    unrecognized_format:
      "Aster ne peut pas lire {{name}}. Les formats pris en charge sont MBOX, EML, CSV et PST. Enregistrez le fichier dans l'un de ces formats et réessayez.",
    version_conflict:
      "Cet élément a d'abord été modifié ailleurs. Actualisez pour voir la version la plus récente.",
    post_quantum_unavailable:
      "Aster protège les messages entre comptes Aster par un chiffrement post-quantique, et {{recipients}} n’a pas encore publié de clés post-quantiques. Demandez à cette personne d’ouvrir Aster ou de mettre à jour son app, puis réessayez. Votre brouillon est enregistré.",
    post_quantum_unverified:
      "Aster protège les messages entre comptes Aster par un chiffrement post-quantique, et n’a pas pu confirmer les clés post-quantiques de {{recipients}}. Réessayez dans un instant ou demandez à cette personne d’ouvrir Aster. Votre brouillon est enregistré.",
    post_quantum_downgraded:
      "{{recipients}} publie des clés post-quantiques, mais Aster n’en a trouvé aucune qu’il puisse confirmer pour ce message. Cela peut venir d’un problème de serveur ou d’une altération de la recherche de clés. Réessayez plus tard. Votre brouillon est enregistré.",
    load_failed: "Impossible de charger cet élément. Réessayez.",
    data_integrity_failed:
      "Ces données n'ont pas passé le contrôle d'intégrité et n'ont pas été chargées.",
    note_too_large:
      "Cette note est trop longue. Raccourcissez-la et réessayez.",
    number_out_of_range:
      "Saisissez un nombre entier compris entre {{min}} et {{max}}.",
    invalid_date: "Saisissez une date valide.",
  },
  folder_retention: {
    title: "Nettoyage automatique des dossiers",
    subtitle:
      "Supprimez automatiquement les anciens e-mails d’un dossier. Les e-mails suivis et épinglés sont toujours conservés.",
    add: "Ajouter un nettoyage automatique",
    empty_title: "Aucun dossier en nettoyage automatique",
    empty_description:
      "Choisissez un dossier et une durée de conservation pour le garder rangé automatiquement.",
    edit_title: "Nettoyage automatique du dossier",
    folder: "Dossier",
    select_folder: "Sélectionnez un dossier",
    no_folders:
      "Créez d’abord un dossier personnalisé pour utiliser le nettoyage automatique.",
    retention_period: "Supprimer les e-mails de plus de",
    days_suffix: "jours",
    mode: "Lors du nettoyage",
    mode_trash: "Déplacer vers la corbeille",
    mode_trash_hint: "Récupérable pendant environ 30 jours",
    mode_permanent: "Supprimer définitivement",
    mode_permanent_hint: "Action irréversible",
    mode_archive: "Déplacer vers les archives",
    mode_archive_hint:
      "Retiré de la boîte de réception, conservé et récupérable",
    enabled: "Activé",
    preview_some:
      "Environ {{count}} e-mails seront nettoyés lors du prochain passage.",
    preview_some_one:
      "Environ {{count}} e-mail sera nettoyé lors du prochain passage.",
    preview_none: "Aucun e-mail ne correspond actuellement à cette règle.",
    keeps_note: "Les e-mails suivis et épinglés sont toujours conservés.",
    save: "Enregistrer",
    cancel: "Annuler",
    delete: "Supprimer",
    remove: "Retirer",
    permanent_confirm:
      "Supprimer définitivement les e-mails de plus de {{days}} jours dans ce dossier ? Cette action est irréversible.",
    summary_older_than: "Plus de {{days}} jours",
    summary_trash: "vers la corbeille",
    summary_permanent: "définitivement",
    summary_archive: "vers les archives",
    card_badge: "Nettoyage automatique",
    disabled_badge: "Désactivé",
    upgrade_title:
      "Le nettoyage automatique des dossiers est une fonctionnalité payante",
    upgrade_body:
      "Passez à Star ou à une offre supérieure pour nettoyer les dossiers automatiquement.",
    save_failed:
      "Impossible d’enregistrer la règle de nettoyage automatique. Réessayez.",
    load_failed:
      "Impossible de charger les règles de nettoyage automatique. Réessayez.",
    deleted_toast: "Règle de nettoyage automatique supprimée.",
    saved_toast: "Règle de nettoyage automatique enregistrée.",
  },
  mail_rules: {
    expr_empty_expression: "Saisissez une expression avant d'enregistrer.",
    expr_unterminated_string: "Il manque le guillemet fermant d'une valeur.",
    expr_unexpected_char: 'Le caractère "{{value}}" n\'est pas autorisé ici.',
    expr_unexpected_token:
      "\"{{value}}\" n'est pas attendu ici. Vérifiez l'orthographe, les guillemets et les parenthèses.",
    expr_expected_rparen: "Il manque une parenthèse fermante.",
    expr_expected_field:
      "Saisissez ici un nom de champ, par exemple from.address, subject ou has_attachment.",
    expr_unknown_field:
      '"{{value}}" n\'est pas un champ utilisable. Essayez from.address, subject, body, has_attachment, spam_score ou date_received.',
    expr_too_many_sources:
      "Cette règle peut inclure jusqu'à {{value}} sources.",
    expr_expected_operator:
      "Saisissez ici un opérateur, par exemple is, contains, ends_with ou greater_than.",
    expr_expected_string:
      'Saisissez une valeur entre guillemets, par exemple "example.com".',
    expr_expected_number: "Saisissez ici un nombre.",
    expr_invalid_number: "Ce nombre n'est pas valide.",
    expr_expected_is: 'Le mot "is" est attendu ici.',
    expr_expected_bool_value: "Saisissez ici true ou false.",
    expr_expected_bool_value_got:
      'Saisissez ici true ou false, et non "{{value}}".',
    expr_expected_auth_value: "Saisissez ici pass, fail, none ou missing.",
    expr_expected_auth_value_got:
      'Saisissez ici pass, fail, none ou missing, et non "{{value}}".',
    expr_expected_numeric_op:
      "Saisissez ici une comparaison numérique, par exemple >, <, = ou equals.",
    expr_expected_date_op: "Saisissez ici older_than_days ou newer_than_days.",
    expr_expected_date_op_got:
      'Saisissez ici older_than_days ou newer_than_days, et non "{{value}}".',
    expr_bad_address_op:
      "L'opérateur \"{{value}}\" ne fonctionne pas sur les champs d'adresse. Essayez is, contains, starts_with, ends_with, matches_domain ou matches_regex.",
    expr_bad_text_op:
      'L\'opérateur "{{value}}" ne fonctionne pas sur les champs de texte. Essayez is, contains, starts_with, ends_with, is_empty ou matches_regex.',
    expr_bad_attachment_op:
      'L\'opérateur "{{value}}" ne fonctionne pas sur les noms de pièces jointes. Essayez contains, ends_with ou matches_regex.',
    expr_unhandled_field: "Ce champ ne peut pas être utilisé ici.",
    expr_misplaced_case_flag:
      "case_sensitive ne peut suivre qu'une valeur texte entre guillemets.",
    expr_internal_error:
      "Cette expression n'a pas pu être lue. Vérifiez la syntaxe, puis réessayez.",
    expr_server_rejected:
      "Impossible d'enregistrer cette partie de l'expression. Vérifiez la syntaxe et réessayez.",
    expr_line_col: "(ligne {{line}}, colonne {{col}})",
    editor_description: "Nommez votre règle et indiquez-lui quoi faire.",
    editor_server_notice:
      "Les règles s'exécutent sur les serveurs d'Aster, qui peut donc lire leurs conditions et leurs actions.",
    drag_handle: "Poignée de déplacement",
    action_apply_label: "Appliquer une étiquette",
    action_apply_labels: "Appliquer des étiquettes",
    alias_delivery_conflict:
      "L'alias {{ alias }} distribue vers {{ alias_target }}, mais cette règle l'envoie vers {{ rule_target }}, et la règle est prioritaire.",
    alias_label_conflict:
      "L'alias {{ alias }} étiquette son courrier avec {{ alias_target }}, cette règle ajoute aussi {{ rule_target }}.",
    action_auto_reply: "Réponse automatique",
    action_categorize: "Catégoriser",
    action_delete: "Supprimer",
    action_forward: "Transférer",
    action_mark_as: "Marquer comme",
    action_move_to: "Déplacer vers",
    action_notify: "Notifier",
    action_pin: "Épingler",
    action_skip_inbox: "Passer la boîte de réception",
    action_snooze: "Reporter",
    action_star: "Marquer d'une étoile",
    add_action: "Ajouter une action",
    add_condition: "Ajouter une condition",
    and_label: "ET",
    applied_count: "Appliqué à {{count}} messages",
    applied_count_one: "Appliqué à {{count}} message",
    apply_to_existing: "Appliquer au courrier existant maintenant",
    apply_to_existing_started:
      "Application de cette règle à votre courrier existant. Le traitement s'exécute en arrière-plan.",
    apply_to_existing_failed:
      "Impossible de lancer l'application de cette règle. Réessayez.",
    apply_to_existing_cancel: "Arrêter l'application",
    apply_to_existing_cancel_failed:
      "Impossible d'arrêter cette exécution. Réessayez.",
    apply_to_existing_queued: "En file d'attente...",
    apply_to_existing_progress:
      "Application en cours. Analysés : {{scanned}}, mis à jour : {{applied}}",
    apply_to_existing_progress_total:
      "Application en cours. Analysés : {{scanned}} sur {{total}}, mis à jour : {{applied}}",
    apply_to_existing_done:
      "Terminé. Analysés : {{scanned}}, mis à jour : {{applied}}",
    apply_to_existing_done_encrypted:
      "Terminé. Analysés : {{scanned}}, mis à jour : {{applied}}. Cette règle a ignoré {{count}} messages chiffrés, car seul votre appareil peut les lire.",
    apply_to_existing_done_encrypted_one:
      "Terminé. Analysés : {{scanned}}, mis à jour : {{applied}}. Cette règle a ignoré {{count}} message chiffré, car seul votre appareil peut le lire.",
    apply_to_existing_done_encrypted_other:
      "Terminé. Analysés : {{scanned}}, mis à jour : {{applied}}. Cette règle a ignoré {{count}} messages chiffrés, car seul votre appareil peut les lire.",
    apply_to_existing_canceled: "Arrêté : {{applied}} mis à jour",
    apply_to_existing_canceled_encrypted:
      "Arrêté : {{applied}} mis à jour. Cette règle a ignoré {{count}} messages chiffrés, car seul votre appareil peut les lire.",
    apply_to_existing_canceled_encrypted_one:
      "Arrêté : {{applied}} mis à jour. Cette règle a ignoré {{count}} message chiffré, car seul votre appareil peut le lire.",
    apply_to_existing_canceled_encrypted_other:
      "Arrêté : {{applied}} mis à jour. Cette règle a ignoré {{count}} messages chiffrés, car seul votre appareil peut les lire.",
    apply_to_existing_error:
      "L'application au courrier existant a echoue. Reessayez.",
    local_apply_running:
      "Vérification des messages chiffrés sur cet appareil : {{checked}} sur {{total}}, mis à jour : {{applied}}",
    local_apply_done:
      "Messages chiffrés vérifiés sur cet appareil : {{checked}}, mis à jour : {{applied}}.",
    local_apply_unreadable:
      "Messages impossibles à déchiffrer : {{unreadable}}.",
    local_apply_stopped:
      "Vérification des messages chiffrés arrêtée : {{checked}} vérifiés, mis à jour : {{applied}}.",
    local_apply_failed:
      "Certains messages chiffrés n'ont pas pu être mis à jour. Réessayez.",
    local_apply_unsupported:
      "Cette règle utilise des conditions que seul le serveur peut vérifier. Elle ne peut donc pas trier les messages chiffrés.",
    at_limit_upgrade:
      "Vous avez atteint la limite de règles de votre forfait. Mettez à niveau pour en ajouter.",
    auth_fail: "échoué",
    auth_missing: "manquant",
    auth_none: "aucun",
    auth_pass: "réussi",
    cancel: "Annuler",
    cannot_render_visual:
      "Cette règle comporte des conditions imbriquées que l'éditeur visuel ne peut pas afficher. Pour la modifier, utilisez la vue Expression.",
    category_forums: "Discussions",
    category_important: "Important",
    category_primary: "Principal",
    category_promotions: "Bons plans",
    category_social: "Réseaux sociaux",
    category_updates: "Notifications",
    coming_soon: "Bientôt disponible",
    create_rule: "Créer une règle",
    delete: "Supprimer",
    delete_rule_body:
      "Les e-mails entrants ne seront plus filtrés par cette règle.",
    delete_rule_title: "Supprimer la règle ?",
    do_this: "Faire ceci",
    edit_rule: "Modifier la règle",
    empty_cta: "Créer une règle",
    empty_description:
      "Créez votre première règle pour organiser automatiquement vos e-mails entrants.",
    empty_title: "Aucune règle",
    expression_parse_error:
      "Cette expression n'est pas valide. Vérifiez la syntaxe et réessayez.",
    expression_placeholder:
      'from.address is "alice@exemple.com" and subject contains "reçu"',
    field_any_recipient: "N'importe quel destinataire",
    field_attachment_name: "Nom de la pièce jointe",
    field_attachment_size: "Taille de la pièce jointe",
    field_bcc: "Cci",
    field_body: "Corps",
    field_cc: "Cc",
    field_date_received: "Date de réception",
    field_dkim_result: "Résultat DKIM",
    field_dmarc_result: "Résultat DMARC",
    field_from: "De",
    field_has_attachment: "A une pièce jointe",
    field_has_calendar_invite: "A une invitation de calendrier",
    field_has_list_id: "A un List-ID",
    field_header: "En-tête",
    field_is_auto_submitted: "Soumis automatiquement",
    field_is_forward: "Est un transfert",
    field_is_reply: "Est une réponse",
    field_list_id: "List-ID",
    field_recipient_count: "Nombre de destinataires",
    field_reply_to: "Répondre-À",
    field_section_attachments: "Pièces jointes",
    field_section_authentication: "Authentification",
    field_section_content: "Contenu",
    field_section_properties: "Propriétés",
    field_section_recipient: "Destinataire / Expéditeur",
    field_spam_score: "Score de spam",
    field_spf_result: "Résultat SPF",
    field_subject: "Objet",
    field_to: "À/Cc/Cci",
    field_total_size: "Taille totale",
    forward_to_placeholder: "alice@exemple.com",
    header_name_placeholder: "Nom de l'en-tête",
    hint_actions_required:
      "Ajoutez au moins une action avant d'enregistrer cette règle.",
    hint_categorize_required: "Choisissez une catégorie.",
    hint_move_to_required: "Choisissez un dossier de destination.",
    hint_labels_required: "Choisissez au moins un libellé.",
    name_label: "Nom",
    editor_mode_label: "Mode de l'éditeur",
    apply_existing_on_create: "Appliquer aussi aux e-mails existants",
    create_from_message: "Créer une règle à partir de ce message",
    search_placeholder: "Rechercher des règles",
    no_search_results: "Aucune règle ne correspond à votre recherche.",
    status_off: "Désactivée",
    move_up: "Monter",
    move_down: "Descendre",
    edit_rule_named: "Modifier la règle {{name}}",
    toggle_rule_named: "Activer ou désactiver la règle {{name}}",
    more_actions_named: "Plus d'actions pour {{name}}",
    limit_notice: "Votre forfait inclut jusqu'à {{limit}} règles.",
    copy_name: "{{name}} (copie)",
    rule_duplicated: "Règle dupliquée",
    duplicate_failed: "Impossible de dupliquer la règle. Réessayez.",
    rule_created: "Règle créée",
    rule_deleted: "Règle {{name}} supprimée",
    delete_failed: "Impossible de supprimer la règle. Réessayez.",
    toggle_failed: "Impossible de mettre à jour la règle. Réessayez.",
    toggle_from_script:
      "Cette règle provient d’un script. Pour l’activer ou la désactiver, modifiez le script.",
    summary_when: "Si",
    summary_then: "Alors",
    summary_and: "et",
    summary_or: "ou",
    summary_not: "pas {{condition}}",
    summary_quoted: "« {{value}} »",
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}} : non",
    summary_header_field: "En-tête {{name}}",
    summary_missing_value: "(aucune valeur)",
    summary_older_than_days: "Plus ancien que {{formatted}} jours",
    summary_older_than_days_one: "Plus ancien que {{formatted}} jour",
    summary_newer_than_days: "Reçu au cours des {{formatted}} derniers jours",
    summary_newer_than_days_one: "Reçu au cours du dernier {{formatted}} jour",
    summary_no_conditions: "Aucune condition",
    summary_no_actions: "Aucune action",
    summary_move_to: "Déplacer vers {{folder}}",
    summary_apply_labels: "Ajouter les libellés {{labels}}",
    summary_mark_read: "Marquer comme lu",
    summary_mark_unread: "Marquer comme non lu",
    summary_forward: "Transférer à {{address}}",
    summary_categorize: "Classer dans {{category}}",
    summary_notify_on: "M'avertir",
    summary_notify_off: "Ne pas m'avertir",
    hint_condition_incomplete:
      "Complétez chaque condition avant d'enregistrer cette règle.",
    hint_conditions_required:
      "Ajoutez au moins une condition avant d'enregistrer cette règle.",
    hint_forward_required: "Saisissez l'adresse e-mail de transfert.",
    untitled_rule_name: "Règle sans titre",
    hint_name_required: "Saisissez un nom pour cette règle.",
    hint_snooze_required: "Choisissez une date de report.",
    last_action_required:
      "Ajoutez au moins une action avant d'enregistrer cette règle.",
    last_condition_required:
      "Ajoutez au moins une condition avant d'enregistrer cette règle.",
    load_failed:
      "Impossible de charger vos règles. Réessayez. Vos règles enregistrées sont en sécurité.",
    match_all: "toutes les conditions",
    match_any: "une des conditions",
    match_case: "Respecter la casse",
    menu_delete: "Supprimer",
    menu_disable: "Désactiver",
    menu_duplicate: "Dupliquer",
    menu_enable: "Activer",
    menu_run_on_existing: "Appliquer au courrier existant",
    more_actions: "Plus d'actions",
    new_rule: "Nouvelle règle",
    no_labels: "Aucune étiquette",
    no_labels_create_hint:
      "Aucune étiquette pour l'instant. Créez-en une depuis la barre latérale.",
    none: "Aucun",
    notify_off: "désactivé",
    notify_on: "activé",
    op_contains: "contient",
    op_does_not_contain: "ne contient pas",
    op_ends_with: "se termine par",
    op_equals: "égal à",
    op_greater_than: "supérieur à",
    op_is: "est",
    op_is_empty: "est vide",
    op_is_not: "n'est pas",
    op_less_than: "inférieur à",
    op_matches_domain: "correspond au domaine",
    op_does_not_match_domain: "ne correspond pas au domaine",
    op_matches_regex: "correspond à l'expression régulière",
    op_newer_than_days: "plus récent que (jours)",
    op_no: "non",
    op_older_than_days: "plus ancien que (jours)",
    op_starts_with: "commence par",
    op_yes: "oui",
    or_label: "OU",
    pick_a_field: "Choisir un champ",
    pick_an_action: "Choisir une action",
    pick_folder: "Choisir un dossier",
    pick_labels: "Choisir des étiquettes",
    pin_label: "Épingler",
    read: "Lu",
    regex_backreference:
      "Les références arrière comme \\1 ne sont pas prises en charge. Réécrivez le motif sans elles.",
    regex_lookaround:
      "Le lookahead et le lookbehind ne sont pas pris en charge. Réécrivez le motif sans eux.",
    regex_empty: "Un motif regex est requis avant d'enregistrer.",
    regex_invalid:
      "Ce motif regex n'est pas valide. Vérifiez la syntaxe et réessayez.",
    regex_too_complex:
      "Ce motif regex est trop complexe pour être enregistré. Utilisez moins de répétitions ou d’alternatives, puis réessayez.",
    regex_invalid_reason: "Ce motif regex n’est pas valide : {{reason}}",
    regex_too_long:
      "Cette expression régulière est trop longue. Raccourcissez-la et réessayez.",
    remove_action: "Supprimer l'action",
    reorder_failed:
      "Impossible d'enregistrer le nouvel ordre. Réessayez. Vos règles s'exécutent toujours dans l'ordre précédent.",
    rule_delete_failed:
      "Impossible de supprimer cette règle. Réessayez. La règle est toujours active.",
    snooze_needs_future: "Choisissez une date et une heure à venir.",
    rule_color: "Couleur",
    rule_limit_body:
      "Vous avez atteint la limite de règles de votre forfait. Mettez à niveau pour en ajouter.",
    rule_limit_reached: "Limite de règles atteinte",
    rule_name_placeholder: "Nom de la règle",
    save_failed:
      "Impossible d'enregistrer cette règle. Réessayez. La version précédente est toujours active.",
    save_rule: "Enregistrer la règle",
    snooze_1_day: "1 jour",
    snooze_1_hour: "1 heure",
    snooze_1_week: "1 semaine",
    snooze_3_days: "3 jours",
    snooze_custom: "Date personnalisée",
    subtitle: "Organisez automatiquement vos e-mails entrants.",
    tab_expression: "Expression",
    tab_visual: "Visuel",
    template_placeholder: "Modèle",
    title: "Règles de messagerie",
    unread: "Non lu",
    value_placeholder: "Valeur",
    value_unit_bytes: "o",
    value_unit_days: "jours",
    value_unit_gb: "Go",
    value_unit_kb: "Ko",
    value_unit_mb: "Mo",
    when_mail_matches: "Quand le courrier correspond à",
    your_rules: "Vos règles ({{count}})",
    templates_button: "Modèles",
    templates_title: "Modèles de règles",
    templates_subtitle:
      "Partez d’une règle prête à l’emploi et personnalisez-la avant de l’enregistrer.",
    templates_search_placeholder: "Rechercher des modèles",
    templates_empty: "Aucun modèle ne correspond à votre recherche.",
    templates_use: "Utiliser le modèle",
    templates_customize: "Nécessite une information de votre part",
    templates_category_organize: "Organiser",
    templates_category_cleanup: "Nettoyer",
    templates_category_priority: "Priorité",
    templates_category_security: "Sécurité",
    tpl_folder_auto_clean_name: "Nettoyage automatique des dossiers",
    tpl_folder_auto_clean_desc:
      "Supprime automatiquement les e-mails d’un dossier au-delà du nombre de jours que vous choisissez. Les e-mails suivis et épinglés sont toujours conservés.",
    tpl_newsletters_name: "Trier les newsletters",
    tpl_newsletters_desc:
      "Lorsqu’un message provient d’une liste de diffusion (il porte un en-tête List-Id), classez-le dans la catégorie Lettres d’information.",
    tpl_social_name: "Regrouper les notifications sociales",
    tpl_social_desc:
      "Lorsque l’expéditeur est Facebook, LinkedIn, X/Twitter ou Instagram, déplacez le message dans la catégorie Réseaux sociaux.",
    tpl_promotions_name: "Repérer les bons plans",
    tpl_promotions_desc:
      "Lorsque l’objet mentionne soldes, remise, coupon ou « % de réduction », déplacez le message dans la catégorie Bons plans.",
    tpl_calendar_name: "Regrouper les invitations d’agenda",
    tpl_calendar_desc:
      "Lorsqu’un message contient une invitation d’agenda (.ics), classez-le dans la catégorie Notifications.",
    tpl_large_attachments_name: "Signaler les pièces jointes volumineuses",
    tpl_large_attachments_desc:
      "Lorsqu’un message comporte une pièce jointe de plus de 10 Mo, déplacez-le vers le dossier de votre choix. Choisissez le dossier avant d’enregistrer.",
    tpl_no_reply_name: "Ranger les e-mails automatiques",
    tpl_no_reply_desc:
      "Lorsqu’un message est généré automatiquement (il porte un en-tête Auto-Submitted, par exemple des expéditeurs no-reply), classez-le dans Notifications.",
    tpl_receipts_name: "Archiver les reçus",
    tpl_receipts_desc:
      "Lorsque l’objet mentionne reçu, facture ou confirmation de commande, contournez la boîte de réception et classez le message dans Notifications.",
    tpl_vip_sender_name: "Suivre un expéditeur important",
    tpl_vip_sender_desc:
      "Lorsqu’un e-mail arrive d’un expéditeur de votre choix, suivez-le et envoyez une notification. Saisissez l’adresse de l’expéditeur avant d’enregistrer.",
    tpl_keyword_star_name: "Suivre par mot-clé",
    tpl_keyword_star_desc:
      "Lorsque l’objet contient un mot de votre choix, suivez le message. Saisissez le mot-clé avant d’enregistrer.",
    tpl_auth_failures_name: "Mettre de côté les e-mails suspects",
    tpl_auth_failures_desc:
      "Lorsqu’un message échoue à ses contrôles SPF, DKIM ou DMARC (un signe courant d’usurpation), gardez-le hors de la boîte de réception et marquez-le comme lu.",
    script_title: "Script Sieve",
    script_subtitle:
      "Filtrez les nouveaux e-mails avec un script Sieve que vous écrivez ou importez.",
    script_card_description:
      "Filtre les nouveaux e-mails avec votre script. Sélectionnez-le pour l'afficher ou le modifier.",
    script_load_failed:
      "Impossible de charger votre script. Sélectionnez-le pour réessayer.",
    script_rule_name: "Script Sieve {{number}}",
    script_turn_on: "Activer le script",
    script_import: "Importer un fichier",
    script_export: "Exporter",
    script_export_this: "Ce script",
    script_export_rules: "Autres règles de messagerie au format Sieve",
    script_line: "Ligne {{line}} : {{message}}",
    script_effects_title: "Ce que fait ce script",
    script_effect_folders: "Déplace les e-mails vers : {{folders}}",
    script_effect_create: "Crée ces dossiers à l'enregistrement : {{folders}}",
    script_effect_trash: "Déplace les e-mails rejetés vers la corbeille",
    script_effect_read: "Marque les e-mails comme lus",
    script_effect_star: "Marque les e-mails d'une étoile",
    script_no_effect:
      "Ce script laisse tous les e-mails dans la boîte de réception. Il n'y a donc rien à enregistrer.",
    script_warning_late_flag:
      "Cet indicateur vient après le classement du message, il n'a donc aucun effet.",
    script_warning_unreachable: "Cette partie ne s'exécute jamais.",
    script_warning_no_effect: "Cette partie n'a aucun effet.",
    script_notes_title: "À propos du filtrage par script",
    script_note_aster:
      "Les scripts filtrent les nouveaux e-mails provenant de l'extérieur d'Aster. Les messages d'autres adresses Aster ne sont pas filtrés.",
    script_note_spam:
      "Les e-mails marqués comme indésirables restent dans Indésirables, même si votre script les classe dans un autre dossier.",
    script_note_other_rules:
      "Vos autres règles de messagerie continuent de s'exécuter.",
    script_over_limit:
      "Ce script nécessite {{needed}} règles de messagerie et il en reste {{available}} dans votre forfait. Raccourcissez le script ou passez à un forfait supérieur.",
    script_out_of_date:
      "Les filtres actifs ne correspondent pas à ce script. Pour les mettre à jour, enregistrez le script.",
    script_unreadable:
      "Le texte de votre script ne peut pas être affiché, mais ses filtres fonctionnent toujours. Pour le remplacer, saisissez un nouveau script et enregistrez-le. Pour le retirer, sélectionnez Supprimer.",
    script_saved: "Script enregistré.",
    script_save_failed: "Impossible d'enregistrer le script. Réessayez.",
    script_changed:
      "Ce script a été modifié ailleurs. Pour remplacer cette version par la vôtre, enregistrez à nouveau.",
    script_changed_elsewhere: "Ce script a été modifié ailleurs. Réessayez.",
    script_too_many_saves:
      "Vous avez enregistré trop de fois. Attendez une minute, puis réessayez.",
    script_folder_failed:
      "Impossible de créer le dossier « {{name}} ». Réessayez.",
    script_deleted: "Script supprimé.",
    script_delete_failed: "Impossible de supprimer le script. Réessayez.",
    script_delete_title: "Supprimer le script ?",
    script_delete_message:
      "Ce script ne filtrera plus les nouveaux e-mails. Cette action est irréversible.",
    script_import_failed:
      "Impossible de lire ce fichier. Choisissez un fichier texte contenant un script Sieve.",
    script_replace_title: "Remplacer le script ?",
    script_replace_message:
      "Le fichier importé remplace le texte de l'éditeur.",
    script_replace_confirm: "Remplacer",
    script_skipped_title: "Certaines règles ne peuvent pas être exportées",
    script_skipped_message:
      "Ces règles ne figureront pas dans le fichier. Toutes les autres sont incluses.",
    script_skipped_all:
      "Aucune de vos règles ne peut être exportée au format Sieve.",
    script_skipped_off: "{{name}} (désactivée)",
    script_skipped_unsupported: "{{name}} (sans équivalent Sieve)",
    script_folder_suggestion: "Vouliez-vous dire « {{name}} » ?",
    script_problem_too_large:
      "Le script est trop volumineux. La limite est de 32 Ko.",
    script_problem_character: "Cette ligne contient un caractère non autorisé.",
    script_problem_unexpected:
      "Le texte de cette ligne n'est pas valide à cet endroit.",
    script_problem_unclosed_text: "Il manque un guillemet fermant ou un point.",
    script_problem_unclosed_comment: "Un commentaire n'est pas fermé.",
    script_problem_semicolon: "Il manque un point-virgule.",
    script_problem_unclosed_block: "Il manque une accolade fermante.",
    script_problem_nesting: "Les conditions sont imbriquées trop profondément.",
    script_problem_text_length: "Le texte est trop long.",
    script_problem_list_length: "La liste contient trop d'entrées.",
    script_problem_number: "Le nombre n'est pas valide.",
    script_problem_require_first: "Placez « require » au début du script.",
    script_problem_extension:
      "L'extension « {{name}} » n'est pas prise en charge.",
    script_problem_not_required:
      "Pour utiliser ceci, ajoutez « {{name}} » à « require » au début du script.",
    script_problem_command:
      "La commande « {{name}} » n'est pas prise en charge.",
    script_problem_test: "Le test « {{name}} » n'est pas pris en charge.",
    script_problem_option: "L'option « {{name}} » n'est pas prise en charge.",
    script_problem_arguments: "« {{name}} » n'est pas écrit correctement.",
    script_problem_comparison:
      "La comparaison « {{name}} » n'est pas prise en charge.",
    script_problem_header_name:
      "Le nom d'en-tête « {{name}} » n'est pas valide.",
    script_problem_address_header:
      "L'en-tête « {{name}} » ne peut pas être utilisé avec « address ».",
    script_problem_flag: "L'indicateur « {{name}} » n'est pas pris en charge.",
    script_problem_wildcards:
      "Le motif contient trop de caractères génériques.",
    script_problem_folder_missing: "Le dossier « {{name}} » n'existe pas.",
    script_problem_folder_ambiguous:
      "Plusieurs dossiers correspondent à « {{name}} ». Renommez l'un d'eux.",
    script_problem_folder_label:
      "« {{name}} » est un libellé. Les scripts ne peuvent déplacer des e-mails que vers des dossiers.",
    script_problem_folder_closed:
      "Les scripts ne peuvent pas déplacer d'e-mails vers « {{name}} ».",
    script_problem_two_folders:
      "Un même message peut aller à deux endroits. Ajoutez « stop; » après le premier.",
    script_problem_discards_all:
      "Ce script rejette tous les e-mails. Ajoutez une condition avant « discard ».",
    script_problem_complex:
      "Le script est trop complexe. Raccourcissez-le ou utilisez moins de conditions.",
    script_problem_rule_count:
      "Le script contient trop d'actions. Raccourcissez-le.",
  },
  badges: {
    active_badge: "Badge actif",
    claim_failed: "Impossible d'enregistrer ce badge. Réessayez.",
    description: "Des touches personnelles que vous avez collectées.",
    empty_state: "Vous n'avez pas encore trouvé de badges.",
    granted_at: "Obtenu le {date}",
    none: "Aucun",
    not_earned: "Pas encore obtenu",
    show_in_signature: "Afficher dans la signature",
    show_in_signature_description:
      "Inclure votre badge actif dans les signatures d'e-mails sortants.",
    show_on_profile: "Afficher sur le profil",
    show_on_profile_description:
      "Afficher votre badge actif aux autres utilisateurs d'Aster.",
    title: "Badges",
  },
  secure_view: {
    preview: "Aperçu",
    preview_attachment: "Aperçu de {{name}}",
    download_attachment: "Télécharger {{name}}",
    text_preview_truncated:
      "Cet aperçu affiche le premier Mo. Téléchargez le fichier pour le voir en entier.",
    media_unsupported:
      "Votre navigateur ne peut pas lire ce fichier. Téléchargez-le pour l'ouvrir.",
    expires_on: "Expire le {{date}}",
    powered_by_prefix: "Envoyé en toute sécurité via",
    title: "Message sécurisé",
    from: "De",
    expires: "Expire",
    expired: "Ce message sécurisé a expiré et n'est plus disponible.",
    password_prompt:
      "Ce message est protégé. Saisissez le mot de passe pour l'afficher.",
    password_label: "Mot de passe",
    view_button: "Afficher le message",
    unlocking: "Déverrouillage...",
    wrong_password: "Mot de passe incorrect. Réessayez.",
    locked: "Trop de tentatives. Réessayez plus tard.",
    decrypt_failed: "Impossible de déchiffrer ce message.",
    loading: "Chargement...",
    not_found: "Ce message sécurisé est introuvable.",
    attachments: "Pièces jointes",
    download: "Télécharger",
    deleted: "Ce message sécurisé a été supprimé et n'est plus disponible.",
    reply_label: "Envoyer une réponse",
    reply_placeholder: "Écrivez votre réponse...",
    reply_button: "Envoyer la réponse",
    reply_sending: "Envoi en cours...",
    reply_sent: "Votre réponse a été envoyée.",
    reply_failed: "Impossible d'envoyer votre réponse. Réessayez.",
    reply_not_encrypted_notice:
      "Cette réponse n'est pas chiffrée de bout en bout. N'y indiquez pas de mots de passe ni d'autres informations privées.",
    reply_limit_reached: "Ce message a atteint sa limite de réponses.",
    delete_button: "Supprimer le message",
    delete_confirm_prompt:
      "Supprimer ce message ? Cette action est irréversible.",
    delete_confirm_yes: "Supprimer",
    delete_confirm_no: "Annuler",
    delete_failed: "Impossible de supprimer ce message. Réessayez.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Boîtes partagées",
    create: "Créer",
    created: "Boîte partagée créée",
    create_failed: "Impossible de créer la boîte partagée. Réessayez.",
    create_hint:
      "{{count}}/{{max}} boîtes partagées. Toutes les personnes ayant accès lisent et envoient depuis la même adresse.",
    limit_reached: "Votre forfait permet jusqu'à {{max}} boîtes partagées.",
    address_placeholder: "famille",
    empty_title: "Aucune boîte partagée pour l'instant",
    empty_desc:
      "Créez une adresse comme famille@{{domain}} que toute votre famille peut lire et utiliser pour envoyer, sans mot de passe supplémentaire.",
    frozen: "Gelée",
    rotation_needed: "Mettre à jour l'accès",
    rotation_explainer:
      "Quelqu'un a perdu l'accès à cette boîte. Renouvelez ses clés pour que les membres retirés ne puissent plus ouvrir les nouveaux messages.",
    rotate: "Renouveler les clés",
    rotated: "Clés de la boîte renouvelées",
    rotate_conflict:
      "La liste des membres a changé pendant le renouvellement des clés. Aster a actualisé la liste. Renouvelez à nouveau les clés.",
    grant_revoked_open_mailbox:
      "Accès supprimé. Pour terminer le renouvellement des clés, ouvrez la boîte mail.",
    rotated_open_mailbox:
      "Mot de passe de la boîte mail renouvelé. Pour terminer le renouvellement des clés, ouvrez la boîte mail.",
    revoke_rotation_pending:
      "Accès retiré, mais les clés n'ont pas pu être renouvelées. Pour terminer, touchez Renouveler les clés. Le membre garde l'accès jusque-là.",
    created_grant_pending:
      "Boîte créée, mais Aster n'a pas pu configurer votre accès. Pour l'utiliser, ouvrez la ligne de la boîte et accordez-vous l'accès.",
    load_failed_retry:
      "Impossible de charger les boîtes partagées. Touchez pour réessayer.",
    open: "Ouvrir",
    grant_added: "Accès accordé",
    grant_revoked: "Accès retiré",
    has_access: "A accès",
    give_access: "Donner accès",
    always_has_access: "Propriétaire",
    members_heading: "Qui peut utiliser cette boîte",
    storage_line: "{{used}} sur {{total}} utilisés",
    deleted: "Boîte partagée supprimée",
    delete_confirm_button: "Supprimer la boîte",
    delete_confirm_message:
      "Supprimer {{address}} ? L'adresse ne recevra plus de messages et ne pourra plus être enregistrée.",
    delete_confirm_title: "Supprimer la boîte partagée",
    access_unavailable: "Cette boîte partagée n'est plus disponible",
    member_key_untrusted:
      "La clé de chiffrement d'un membre a changé ou n'a pas pu être vérifiée, son accès n'a donc pas été mis à jour. Pour continuer, confirmez la nouvelle clé avec ce membre par un autre moyen, choisissez Faire confiance à la nouvelle clé dans une conversation avec lui, puis réessayez.",
    member_key_unconfirmed:
      "Cet appareil n'a pas confirmé la clé de chiffrement d'un membre, son accès n'a donc pas été mis à jour. Pour continuer, réessayez, comparez l'empreinte avec cette personne par un autre moyen, puis choisissez Faire confiance à la clé.",
    granter_key_unconfirmed:
      "Cette boîte aux lettres partagée ne s'est pas ouverte, car la clé de chiffrement du membre qui l'a partagée a changé avant d'avoir pu être vérifiée. Réessayez et comparez la nouvelle empreinte avec cette personne par un autre moyen avant d'accepter.",
    granter_prompt_title: "Accepter une boîte aux lettres partagée ?",
    granter_prompt_message:
      "{{granter}} a partagé {{mailbox}} avec vous. Acceptez uniquement si vous attendez cette boîte aux lettres de cette personne.",
    granter_prompt_fingerprint:
      "Empreinte de la clé de chiffrement de {{granter}}",
    granter_prompt_scope:
      "Avant d'accepter, comparez cette empreinte avec la personne par un autre moyen, par exemple en personne ou par téléphone. En acceptant, cette clé peut ouvrir sur cet appareil les boîtes aux lettres que cette personne partage avec vous. Cela ne change pas la façon dont vos e-mails à cette personne sont chiffrés.",
    granter_prompt_accept: "Accepter",
    granter_prompt_decline: "Refuser",
    granter_declined:
      "La boîte aux lettres partagée reste fermée. Vous pourrez l'ouvrir plus tard depuis les Réglages.",
    shared_by: "Partagée par {{email}}",
    awaiting_confirmation: "À vérifier",
    granter_changed_title: "Clé de chiffrement modifiée",
    granter_changed_message:
      "La clé de chiffrement de {{granter}}, qui a partagé {{mailbox}} avec vous, a changé depuis que vous l'avez acceptée. Cela arrive quand le compte est réinitialisé, mais cela peut aussi signifier que quelqu'un d'autre essaie d'ouvrir cette boîte aux lettres. Acceptez la nouvelle clé uniquement après l'avoir confirmée avec cette personne par un autre moyen.",
    granter_previous_fingerprint: "Empreinte précédente",
    granter_new_fingerprint: "Nouvelle empreinte",
    granter_changed_accept: "Accepter la nouvelle clé",
    granter_address_warning:
      "Cette adresse contient des caractères masqués ou inhabituels. Ils ne sont pas affichés ici, vérifiez donc soigneusement l'adresse avant d'accepter.",
    granter_access_unverified:
      "Cette boîte aux lettres partagée n'a pas pu être vérifiée sur cet appareil et reste donc fermée. Réessayez plus tard ou demandez au membre qui l'a partagée de la partager à nouveau.",
    access_unverified_tag: "Non vérifiée",
    unknown_member_access:
      "Une personne qui n'est pas membre actif de votre forfait familial a accès à cette boîte, ses clés n'ont donc pas été renouvelées. Contactez l'assistance Aster.",
    renew_confirm_message:
      "Vous et les personnes indiquées ici recevez les nouvelles clés de {{address}}. Pour exclure quelqu'un, annulez et retirez d'abord son accès.",
  },
  found_us: {
    banner_message:
      "Comment avez-vous découvert Aster Mail ? Une seule question, facultative.",
    banner_answer: "Répondre",
    banner_dismiss: "Ignorer",
    remind_later: "Me le rappeler la semaine prochaine",
    dont_ask: "Ne plus demander",
    modal_title: "Comment avez-vous découvert Aster Mail ?",
    modal_subtitle:
      "Choisissez la réponse qui correspond le mieux. Savoir ce qui vous a amené ici aide une petite équipe à toucher plus de personnes attachées à la confidentialité.",
    source_reddit: "Reddit",
    source_youtube: "Une vidéo ou un créateur YouTube",
    source_friend: "Un ami, un proche ou un collègue",
    source_invite_link: "Un lien d'invitation qu'on vous a envoyé",
    source_search_engine: "Une recherche sur le web",
    source_comparison_site: "Un site qui compare les services de messagerie",
    source_privacy_directory: "Un guide ou un annuaire sur la confidentialité",
    source_article: "Un article, un blog ou une newsletter",
    source_app_store: "Google Play, l'App Store ou F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X ou un autre réseau social",
    source_short_video: "Une courte vidéo sur TikTok ou Instagram",
    source_forum: "Un forum, un serveur Discord ou une discussion de groupe",
    source_ai_assistant: "Un assistant IA ou un chatbot",
    source_other: "Ailleurs",
    other_label: "Où avez-vous découvert Aster Mail ?",
    other_placeholder: "Par exemple, un podcast",
    char_count: "{{used}} sur {{max}}",
    pick_one_error:
      "Choisissez une option pour envoyer votre réponse, ou sélectionnez Passer.",
    other_required_error:
      "Dites-nous où vous l'avez découvert, ou choisissez une autre option.",
    privacy_note:
      "Votre réponse est enregistrée séparément, sans lien avec votre compte ni votre adresse, et ne peut donc pas être rattachée à vous.",
    skip: "Passer",
    send: "Envoyer",
    thanks: "Merci de nous l'avoir dit.",
    send_failed:
      "Votre réponse n'a pas été envoyée. Réessayez dans un instant.",
  },
  review_prompt: {
    banner_message:
      "Vous pouvez évaluer Aster Mail sur Trustpilot. Les avis sont publics, et ce message ne s'affiche qu'une fois.",
    banner_open: "Ouvrir Trustpilot",
    banner_dismiss: "Non merci",
    opens_in_new_tab: "Ouvre Trustpilot dans un nouvel onglet",
  },
  survey: {
    banner_message:
      "Répondez à un sondage unique pour aider à améliorer Aster. Il prend environ une minute, et vos réponses restent privées et ne sont jamais partagées.",
    banner_take: "Répondre au sondage",
    banner_dismiss: "Ignorer",
    remind_tomorrow: "Me le rappeler demain",
    dismiss_forever: "Ne plus demander",
    modal_title: "Sondage Aster Mail",
    modal_subtitle:
      "Une seule fois, environ une minute. Les questions ouvertes sont facultatives.",
    q_source:
      "Où avez-vous entendu parler d'Aster Mail pour la première fois ?",
    source_reddit: "Reddit",
    source_youtube: "YouTube ou un créateur de contenu",
    source_tiktok_instagram: "TikTok ou Instagram",
    source_friend: "Un ami ou le bouche-à-oreille",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Un annuaire de confidentialité (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Moteur de recherche",
    q_signup_reason: "Que cherchiez-vous principalement en vous inscrivant ?",
    signup_e2ee: "Chiffrement de bout en bout",
    signup_leave_big_tech: "Quitter les Big Tech",
    signup_open_source: "Open source",
    signup_specific_feature: "Une fonctionnalité précise",
    signup_price: "Le prix",
    signup_curiosity: "La curiosité",
    q_stood_out: "Qu'est-ce qui a le plus distingué Aster des autres options ?",
    stood_openpgp: "OpenPGP standard, les clés fonctionnent partout",
    stood_post_quantum: "Chiffrement post-quantique",
    stood_open_source: "Open source (AGPL)",
    stood_germany: "Hébergé en Allemagne",
    stood_price: "Le prix",
    stood_ui: "L'interface / la personnalisation",
    q_upgrade_blocker:
      "Qu'est-ce qui vous empêche de passer à un forfait payant ?",
    q_upgrade_trigger:
      "Qu'est-ce qui vous a finalement décidé à prendre un forfait payant ?",
    trigger_storage: "Plus d'espace de stockage",
    trigger_feature: "Je voulais une fonctionnalité précise",
    trigger_support_mission: "Soutenir la mission / le projet",
    trigger_switched_fully: "J'ai quitté complètement un autre fournisseur",
    q_plan_reason: "Pourquoi avez-vous choisi le forfait {{plan}} ?",
    q_cancel_reason: "Qu'est-ce qui vous ferait résilier votre forfait ?",
    q_hesitation:
      "Quelle a été votre plus grande hésitation avant d'acheter un forfait ?",
    hesitation_price: "Le prix",
    hesitation_trust: "Je n'étais pas sûr de pouvoir faire confiance",
    hesitation_missing_feature: "Une fonctionnalité manquante",
    hesitation_longevity: "Je me demandais si Aster allait durer",
    hesitation_none: "Aucune hésitation réelle",
    option_other: "Autre",
    other_placeholder: "Dites-nous en plus",
    open_placeholder: "Votre réponse",
    optional_label: "facultatif",
    required_error: "Répondez à cette question.",
    submit: "Envoyer",
    submit_failed: "Impossible d'envoyer le sondage. Réessayez.",
    submitted_thanks:
      "Merci. Vos retours nous aident à améliorer Aster Mail, et nous lisons chaque réponse.",
  },
  calendar: {
    change_not_saved: "Cette modification n’a pas été enregistrée.",
    panel_open_calendar: "Ouvrir Calendrier",
    panel_load_failed: "Impossible de charger votre agenda.",
    panel_try_again: "Réessayer",
    panel_signed_out: "Pour voir votre calendrier, connectez-vous.",
    panel_keys_loading:
      "Votre calendrier s'affiche une fois votre compte déverrouillé.",
    panel_locked: "Pour voir votre calendrier, déverrouillez Aster Mail.",
    panel_no_calendars:
      "Vous n'avez encore aucun calendrier. Pour en créer un, ouvrez Aster Calendar.",
    panel_no_calendars_title: "Aucun calendrier pour l'instant",
    panel_no_calendars_hint:
      "Pour voir votre planning ici, créez un calendrier dans Aster Calendar.",
    panel_unavailable: "Aster Calendar n'est pas disponible pour le moment.",
    panel_refresh_failed:
      "Impossible d'actualiser votre agenda. Vous voyez les événements enregistrés.",
    panel_up_next: "À venir",
    panel_up_next_now: "Maintenant",
    panel_up_next_in_minutes: "Dans {count} min",
    panel_up_next_empty: "Aucun événement dans les 7 prochains jours",
    panel_no_events: "Aucun événement",
    panel_previous_month: "Mois précédent",
    panel_next_month: "Mois suivant",
    panel_open_event: "Ouvrir dans Calendrier",
    panel_previous_day: "Jour précédent",
    panel_next_day: "Jour suivant",
    panel_show_month: "Afficher le mois",
    panel_hide_month: "Masquer le mois",
    panel_empty_day:
      "Rien de prévu. Pour ajouter un événement, cliquez sur une heure.",
    panel_upcoming: "À venir",
    birthday_title: "Anniversaire de {{name}}",
    panel_save_failed: "Impossible d'enregistrer l'événement. Réessayez.",
    panel_show_less: "Afficher moins",
    panel_timeline_hint:
      "Chronologie du jour. Pour ajouter un événement, cliquez sur une heure ou faites glisser.",
    invite_yes: "Oui",
    invite_maybe: "Peut-être",
    invite_no: "Non",
    invite_status_going: "Vous participez",
    invite_status_maybe: "Vous participez peut-être",
    invite_status_declined: "Vous ne participez pas",
    invite_change_response: "Modifier",
    invite_added_toast: "Ajouté à votre agenda",
    invite_declined_toast: "Vous avez décliné cette invitation",
    invite_save_failed: "Impossible d'enregistrer dans votre agenda",
    invite_saved_locally: "Enregistré dans votre agenda chiffré",
    calendar: "Agenda",
    month: "Mois",
    week: "Semaine",
    day: "Jour",
    agenda: "Planning",
    today: "Aujourd’hui",
    previous_period: "Précédent",
    next_period: "Suivant",
    search_events: "Rechercher des événements",
    only_you_can_read_calendar:
      "Vous seul pouvez lire votre agenda. Les événements sont chiffrés sur votre appareil avant de le quitter.",
    all_day: "Toute la journée",
    more_events: "+{{count}} de plus",
    no_upcoming_events: "Aucun événement",
    no_upcoming_events_hint: "Les événements que vous créez apparaissent ici.",
    new_event: "Nouvel événement",
    edit_event: "Modifier l’événement",
    delete_event: "Supprimer l’événement",
    delete_event_confirmation:
      "Supprimer « {{title}} » ? Cette action est irréversible.",
    event_title: "Titre",
    event_title_placeholder: "Ajoutez un titre",
    starts: "Début",
    ends: "Fin",
    location: "Lieu",
    location_placeholder: "Ajoutez un lieu",
    description: "Description",
    description_placeholder: "Ajoutez des notes",
    reminder: "Rappel",
    reminder_none: "Aucun rappel",
    reminder_at_start: "À l’heure de début",
    reminder_minutes_before: "{{count}} minutes avant",
    title_required: "Ajoutez un titre à cet événement",
    invalid_dates: "Saisissez une heure de début et de fin valides",
    end_before_start: "L’heure de fin précède l’heure de début",
    weekday_sun: "Dim",
    weekday_mon: "Lun",
    weekday_tue: "Mar",
    weekday_wed: "Mer",
    weekday_thu: "Jeu",
    weekday_fri: "Ven",
    weekday_sat: "Sam",
    calendar_navigation: "Navigation dans l’agenda",
    aster_calendar: "Aster Agenda",
    back_to_mail: "Retour à Mail",
    my_calendars: "Mes agendas",
    attendee_accepted: "Participe",
    attendee_declined: "Refusé",
    attendee_pending: "En attente de réponse",
    attendee_tentative: "Peut-être",
    invite_body_canceled: "{{organizer}} a annulé {{title}}.",
    invite_body_footer:
      "Pour répondre depuis une autre app de calendrier, ouvrez le fichier invite.ics joint.",
    invite_body_intro: "{{organizer}} vous invite à {{title}}.",
    invite_body_organizer: "Organisateur : {{organizer}}",
    invite_body_reply: "{{name}} a répondu {{response}} à {{title}}.",
    invite_body_updated: "{{organizer}} a mis à jour {{title}}.",
    invite_body_when: "Quand : {{when}}",
    invite_body_where: "Où : {{where}}",
    invite_canceled_subject: "Annulé : {{title}} @ {{range}}",
    invite_card_add: "Ajouter au calendrier",
    invite_card_cancel: "Événement annulé",
    invite_card_canceled_chip: "Annulé",
    invite_card_mark_canceled: "Marquer comme annulé",
    invite_card_guests: "Invités",
    invite_card_in_calendar: "Dans votre calendrier",
    invite_card_loading: "Lecture de l'invitation...",
    invite_card_organizer_label: "Organisateur : {{name}}",
    invite_card_organizer_self: "Vous organisez cet événement.",
    invite_card_remove_canceled: "Supprimer l'événement annulé",
    invite_card_removed_toast: "Événement retiré de votre calendrier.",
    invite_card_reply: "Réponse à votre invitation",
    invite_card_reply_no_event:
      "Cet événement n'est pas dans votre calendrier.",
    invite_card_reply_recorded:
      "Cette réponse figure maintenant dans votre événement.",
    invite_card_reply_unchanged:
      "Cette réponse n'a pas modifié votre événement.",
    invite_card_reply_unmatched:
      "Cette réponse ne provient pas d'un invité de cet événement, votre événement n'a donc pas été modifié.",
    invite_card_request: "Invitation",
    invite_card_unverified_sender:
      "Aster ne peut pas confirmer que cette invitation provient de {{email}}. Avant de l'ajouter à votre calendrier ou d'ouvrir ses liens, assurez-vous de faire confiance à l'expéditeur.",
    invite_card_update: "Invitation mise à jour",
    invite_card_update_unmatched:
      "Ce message ne provient pas de l'organisateur de cet événement, votre événement n'a donc pas été modifié.",
    invite_card_you: "Vous",
    invite_card_reply_sent: "Votre réponse a été envoyée à l'organisateur.",
    invite_reply_subject: "{{response}} : {{title}} @ {{range}}",
    invite_subject: "Invitation : {{title}} @ {{range}}",
    invite_updated_subject: "Invitation mise à jour : {{title}} @ {{range}}",
    invite_your_response: "Votre réponse",
    untitled_event: "(Sans titre)",
    invite_card_join: "Rejoindre la réunion",
    invite_card_calendar_failed:
      "Votre réponse a été envoyée, mais Aster n'a pas pu ajouter cet événement à votre calendrier.",
    invite_card_reply_send_failed:
      "Votre réponse n'a pas été envoyée. Réessayez.",
    invite_card_reply_address_unavailable:
      "Aster n'a pas envoyé votre réponse, car l'adresse qui a reçu cette invitation ne peut pas envoyer d'e-mails. Pour répondre, réactivez cette adresse.",
    invite_card_organizer_mismatch:
      "{{sender}} a envoyé cette invitation, mais elle indique {{organizer}} comme organisateur. Si vous ne vous y attendiez pas, vérifiez auprès de l'organisateur avant de répondre.",
    invite_card_reply_confirm:
      "Votre réponse sera envoyée à {{organizer}}, et non à l'expéditeur, {{sender}}. Envoyez-la uniquement si vous faites confiance à cet organisateur.",
    invite_card_reply_from: "Vous répondez depuis {{address}}.",
    invite_card_reply_from_confirm:
      "Aster ne peut pas déterminer laquelle de vos adresses a reçu cette invitation. {{organizer}} verra que votre réponse vient de {{address}}.",
    invite_card_reply_confirm_send: "Envoyer la réponse",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Récupération du compte",
    actions: "Actions",
    active_sessions: "Sessions actives",
    add_ons: "Modules complémentaires",
    advanced: "Avancé",
    allowlist: "Liste d'autorisation",
    animations: "Animations",
    app_lock: "Verrouillage de l'app",
    auto_archive: "Archivage automatique",
    auto_forward: "Transfert automatique",
    auto_label: "Étiquette automatique",
    auto_clean: "Nettoyage automatique",
    auto_logout: "Déconnexion automatique",
    auto_update: "Mise à jour automatique",
    badge: "Pastille",
    badge_count: "Compteur de la pastille",
    block: "Bloquer",
    bug_report: "Signalement de bug",
    build_info: "Informations de version",
    changelog: "Nouveautés",
    checkup: "Bilan",
    children: "Enfants",
    code: "Code",
    composing_and_replies: "Rédaction et réponses",
    configuration: "Configuration",
    confirmations: "Confirmations",
    connect_apple_mail: "Connecter Apple Mail",
    contact_support: "Contacter l'assistance",
    content_protection: "Protection du contenu",
    control: "Contrôle",
    create: "Créer",
    create_ghost_alias: "Créer un alias fantôme",
    credits: "Crédits",
    crypto: "Crypto",
    custom: "Personnalisé",
    custom_domain: "Domaine personnalisé",
    dns_records: "Enregistrements DNS",
    danger_zone: "Zone sensible",
    dark_mode: "Mode sombre",
    desktop: "Bureau",
    device: "Appareil",
    directories: "Annuaires",
    display: "Affichage",
    domains: "Domaines",
    download: "Télécharger",
    duration: "Durée",
    duress_pin: "Code PIN de contrainte",
    edit: "Modifier",
    email: "E-mail",
    email_forwarding: "Transfert des e-mails",
    email_summary: "Résumé par e-mail",
    events: "Événements",
    export: "Exporter",
    external_accounts: "Comptes externes",
    features: "Fonctionnalités",
    format: "Format",
    forward: "Transférer",
    generate: "Générer",
    ghost_aliases: "Alias fantômes",
    gmail: "Gmail",
    hardware_keys: "Clés de sécurité",
    imap: "IMAP",
    invite: "Inviter",
    invoices: "Factures",
    key_rotation: "Rotation des clés",
    keyboard: "Clavier",
    keyboard_shortcuts: "Raccourcis clavier",
    keys: "Clés",
    language: "Langue",
    language_and_format: "Langue et format",
    layout: "Disposition",
    links: "Liens",
    logs: "Journaux",
    manage: "Gérer",
    members: "Membres",
    motion_and_layout: "Animations et disposition",
    navigation_panel: "Volet de navigation",
    notification_sound: "Son des notifications",
    outlook: "Outlook",
    passkeys: "Clés d'accès",
    password: "Mot de passe",
    password_protected_folders: "Dossiers protégés par mot de passe",
    payment: "Paiement",
    payment_method: "Moyen de paiement",
    performance: "Performances",
    plan: "Formule",
    position: "Position",
    profile: "Profil",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Heures calmes",
    reading: "Lecture",
    reading_and_conversations: "Lecture et conversations",
    reading_pane: "Volet de lecture",
    recovery: "Récupération",
    referral_code: "Code de parrainage",
    rename_hardware_key: "Renommer la clé de sécurité",
    revoke_smtp_token: "Révoquer le jeton SMTP",
    revoke_device: "Révoquer l'appareil",
    smtp_settings: "Réglages SMTP",
    security: "Sécurité",
    sending: "Envoi",
    session: "Session",
    sessions: "Sessions",
    settings: "Réglages",
    setup: "Configuration initiale",
    sound: "Son",
    spam: "Spam",
    stats: "Statistiques",
    storage: "Stockage",
    storage_add_on: "Module de stockage",
    subscriptions: "Abonnements",
    support: "Assistance",
    swipe: "Balayage",
    test: "Test",
    text: "Texte",
    theme: "Thème",
    threading: "Conversations",
    tokens: "Jetons",
    tracking_protection: "Protection contre le pistage",
    translation: "Traduction",
    undo_send: "Annuler l'envoi",
    vacation_reply: "Réponse d'absence",
    vanguard: "Vanguard",
    vision: "Vision",
  },
  guard: {
    step_up_title: "Confirmez votre identité",
    step_up_description:
      "Pour modifier les réglages de Guard, saisissez votre mot de passe.",
    step_up_confirm: "Continuer",
    step_up_use_passkey: "Utiliser une clé d'accès",
    sign_in_waiting_title: "Approuvez cette connexion",
    sign_in_waiting_description:
      "Ouvrez Aster Mail sur un appareil déjà connecté et approuvez cette demande.",
    sign_in_number_label: "Votre numéro",
    sign_in_match_number:
      "Quand votre autre appareil le demande, saisissez ce numéro pour approuver.",
    sign_in_starting: "Envoi de la demande…",
    sign_in_completing: "Votre connexion est approuvée et Aster vous connecte…",
    sign_in_paused:
      "Il y a eu trop de tentatives, la demande est donc en pause. Elle reprendra dans un instant.",
    sign_in_denied: "Cette connexion a été refusée sur votre autre appareil.",
    sign_in_expired:
      "Reconnectez-vous pour envoyer une nouvelle demande à vos appareils.",
    sign_in_error:
      "Aster n'a pas pu terminer cette demande. Pour réessayer, reconnectez-vous.",
    sign_in_denied_title: "Connexion refusée",
    sign_in_expired_title: "Demande expirée",
    sign_in_error_title: "La connexion n'a pas abouti",
    sign_in_use_code: "Utiliser un code Guard",
    sign_in_code_label: "Code Guard",
    sign_in_code_hint:
      "Sur votre autre appareil, ouvrez Réglages > Guard pour voir un code de 5 caractères.",
    sign_in_code_submit: "Continuer",
    sign_in_code_wrong:
      "Ce code n'a pas fonctionné. Vérifiez votre autre appareil et réessayez.",
    sign_in_use_rescue: "Utiliser votre code de secours",
    sign_in_rescue_label: "Code de secours",
    sign_in_rescue_hint:
      "Saisissez votre code de secours en entier, avec les cinq groupes à la suite. Votre compte s'ouvre après un délai de 72 heures, et vos appareils peuvent l'arrêter.",
    sign_in_rescue_submit: "Lancer le secours",
    sign_in_rescue_invalid:
      "Ce code de secours n'a pas fonctionné. Vérifiez-le et réessayez.",
    sign_in_rescue_incomplete:
      "Ce n'est qu'une partie de votre code de secours. Il s'agit d'un seul code de 25 caractères : saisissez les cinq groupes à la suite.",
    sign_in_rescue_not_allowed:
      "Impossible de lancer une procédure de secours depuis cette connexion. Revenez en arrière, connectez-vous avec votre mot de passe et réessayez.",
    sign_in_rescue_paused:
      "Trop de tentatives. Attendez 15 minutes, puis saisissez à nouveau votre code de secours.",
    sign_in_rescue_in_progress:
      "Une procédure de secours est déjà en cours pour ce compte. Consultez vos e-mails pour savoir quand elle se termine.",
    sign_in_rescue_failed:
      "La procédure de secours n'a pas pu démarrer. Vérifiez votre connexion et réessayez.",
    sign_in_rescue_only:
      "Aucun de vos appareils ne peut approuver cette connexion. Saisissez votre code de secours pour retrouver l'accès.",
    sign_in_code_or_rescue:
      "Aucun de vos appareils ne peut approuver cette connexion. Saisissez un code Aster Guard affiché sur l'un de vos appareils ou utilisez votre code de secours.",
    sign_in_no_approver_title: "Confirmez votre identité",
    setup_on_phone:
      "Pour activer Aster Guard, ouvrez l'application Aster Mail sur votre téléphone et accédez à Réglages > Aster Guard. Votre téléphone approuve ensuite les nouvelles connexions.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Pour activer Aster Guard, ouvrez l'application Aster Mail sur votre téléphone et accédez à Réglages > Aster Guard. Vous ne pouvez pas l'activer ici.",
    error_phone_device_required:
      "Pour activer ce réglage, ajoutez d'abord votre téléphone à Aster Guard dans l'application Aster Mail.",
    error_no_approver:
      "Aucun de vos appareils Aster Guard ne peut approuver cette action. Déconnectez-vous, reconnectez-vous et utilisez votre code de secours.",
    sign_in_no_method:
      "Aucun appareil ne peut approuver cette connexion et votre compte n'a pas de code de secours. Pour retrouver l'accès, réinitialisez votre mot de passe avec votre clé de récupération.",
    sign_in_on_hold:
      "La connexion est suspendue sur ce compte, car plusieurs demandes sont restées sans réponse. Réessayez dans environ une heure.",
    sign_in_rescue_started:
      "Secours lancé. Vous pourrez vous connecter après le {{date}}. D'ici là, n'importe lequel de vos appareils connectés peut l'arrêter.",
    sign_in_back: "Retour à la connexion",
    link_device_needs_approver:
      "Guard est activé sur ce compte : un appareil avec Guard doit donc approuver les nouveaux appareils. Ouvrez Aster sur un appareil configuré avec Guard et réessayez.",
    link_device_keys_changed:
      "Les clés de l'appareil ont changé pendant l'association. Recommencez avec un nouveau code.",
    link_device_replace_old:
      "Cet appareil est déjà associé à votre compte avec d'anciennes clés. Pour l'associer à nouveau, révoquez d'abord l'ancienne association.",
    link_device_replace_button: "Révoquer l'ancienne association et continuer",
    link_device_replace_failed:
      "Impossible de révoquer l'ancienne association. Révoquez-la dans Réglages > Confidentialité et sécurité > Appareils de confiance, puis réessayez.",
    link_device_replace_held:
      "Aster Guard retient la suppression de l'ancienne association pour protéger votre compte. À la fin de ce délai, associez à nouveau cet appareil.",
    link_device_not_allowed:
      "Cet appareil est déjà associé à votre compte avec d'anciennes clés. Révoquez-le dans Réglages > Confidentialité et sécurité > Appareils de confiance, puis associez-le à nouveau.",
    mail_app_activates_at:
      "Votre compte a approuvé cet appareil. Il s'active le {{date}} et se connecte à ce moment-là. Laissez Aster ouvert.",
    mail_app_activation_title: "En attente de l'activation de cet appareil",
    approve_title: "Est-ce bien vous qui vous connectez ?",
    approve_description:
      "Un nouvel appareil essaie de se connecter à votre compte. Approuvez-le seulement si vous avez lancé cette connexion.",
    approve_device_label: "Appareil",
    approve_location_label: "Lieu",
    approve_time_label: "Heure",
    approve_device: "{{browser}} sur {{os}}",
    approve_unknown_device: "Appareil inconnu",
    approve_device_named: "Nommé « {{name}} »",
    approve_number_label: "Saisissez le numéro affiché sur le nouvel appareil",
    approve_confirm: "Approuver",
    approve_deny: "Refuser",
    approve_wrong_number:
      "Ce numéro ne correspond pas. Vérifiez le nouvel appareil et réessayez.",
    approve_request_ended:
      "Cette demande de connexion est terminée. Pour vous connecter, recommencez sur le nouvel appareil.",
    approve_number_rejected:
      "Ce numéro ne correspond pas, Guard a donc refusé cette connexion. Pour vous connecter, recommencez sur le nouvel appareil.",
    approve_unlock_first:
      "Pour approuver, déverrouillez d'abord Aster sur cet appareil.",
    approve_keys_changed:
      "Les clés du nouvel appareil ont changé, Aster ne peut donc pas l'approuver. Lancez une nouvelle connexion sur cet appareil.",
    approve_error: "Aster n'a pas pu envoyer votre réponse. Réessayez.",
    approve_approved: "Nouvel appareil approuvé",
    approve_denied: "Connexion refusée",
    push_sign_in:
      "Un nouvel appareil veut se connecter à votre compte. Ouvrez Aster Mail pour vérifier.",
    push_activity:
      "Votre compte a une nouvelle activité Aster Guard. Ouvrez Aster Mail pour la consulter.",
    push_ended: "Une demande de connexion à votre compte a pris fin.",
    switch_account_title: "Demande de connexion pour un autre compte",
    switch_account_message:
      "Une demande de connexion attend pour {{email}}. Passez à ce compte pour l'examiner.",
    switch_account_confirm: "Changer de compte",
    link_device_step_up_failed:
      "Aster Guard n'a pas pu confirmer votre identité pour cette approbation. Réessayez.",
    code_title: "Code Guard",
    code_description:
      "Si un nouvel appareil demande un code Guard, saisissez ce code sur cet appareil. Il change toutes les 30 secondes.",
    code_copy: "Copier",
    code_copied: "Code Guard copié",
    code_unavailable:
      "Cet appareil n'a pas de code Guard. Pour en afficher un ici, approuvez cet appareil depuis un appareil qui a déjà Aster Guard.",
    code_seconds_left: "Change dans {{seconds}} s",
    setup_step_counter: "Étape {{step}} sur 3",
    setup_choose_title: "Choisissez vos protections",
    setup_choose_description:
      "Aster Guard vérifie auprès d'un appareil de confiance avant que les modifications importantes du compte ne prennent effet. Vous pouvez modifier ces réglages plus tard.",
    setup_new_device_approval: "Approuver les nouveaux appareils",
    setup_new_device_approval_description:
      "Un nouvel appareil ne peut se connecter qu'après votre approbation depuis un appareil que vous utilisez déjà.",
    setup_approve_mail_apps: "Approuver les apps de messagerie",
    setup_approve_mail_apps_description:
      "Les nouvelles connexions Bridge et les jetons SMTP ne fonctionnent qu'après votre approbation.",
    setup_hold_changes: "Retenir les modifications sensibles",
    setup_hold_changes_description:
      "Les modifications sensibles attendent avant de s'appliquer, ce qui vous laisse le temps d'annuler celles que vous n'avez pas faites.",
    setup_scope_forwarding: "Transfert et règles de messagerie",
    setup_scope_recovery_password: "Options de récupération et mot de passe",
    setup_scope_security_export:
      "Réglages de sécurité et exportations de données",
    setup_recovery_wait: "Ajouter un délai à la récupération du compte",
    setup_recovery_wait_description:
      "La récupération du compte attend 72 heures, et vos appareils approuvés peuvent l'arrêter.",
    setup_rescue_title: "Enregistrez votre code de secours",
    setup_rescue_description:
      "Si vous perdez tous vos appareils approuvés, ce code vous permet de désactiver Aster Guard après un délai de 72 heures. Conservez-le en lieu sûr, car Aster ne peut pas l'afficher à nouveau.",
    setup_rescue_copied: "Code de secours copié",
    setup_rescue_file_heading: "Code de secours Aster Guard",
    setup_rescue_one_code:
      "Il s'agit d'un seul code, et non de cinq codes distincts. Pour l'utiliser, saisissez les 25 caractères.",
    setup_rescue_saved: "J'ai enregistré mon code de secours en lieu sûr",
    setup_rescue_confirm_label:
      "Pour confirmer que vous l'avez enregistré, saisissez les 5 derniers caractères de votre code de secours",
    setup_confirm_title: "Activer Aster Guard",
    setup_confirm_description:
      "Pour terminer, confirmez votre identité. Cet appareil devient votre premier appareil approuvé.",
    setup_confirm_button: "Activer",
    setup_already_on: "Aster Guard est déjà activé sur ce compte.",
    setup_error: "Impossible d'activer Aster Guard. Réessayez.",
    setup_wrong_credentials:
      "Le mot de passe ou le code est incorrect. Réessayez.",
    setup_code_used:
      "Ce code a déjà été utilisé. Attendez un nouveau code, puis réessayez.",
    setup_locked:
      "Trop de tentatives. Patientez quelques minutes, puis réessayez.",
    setup_done_title: "Aster Guard est activé",
    setup_done_description:
      "Quand vous vous connectez sur un nouvel appareil, approuvez-le ici ou saisissez le code Guard ci-dessous.",
    section_title: "Aster Guard",
    section_description:
      "Approuvez les nouveaux appareils et retenez les modifications sensibles depuis un appareil de confiance.",
    section_set_up: "Configurer",
    section_off: "Désactivé",
    section_on: "Activé",
    switches_error:
      "Aster n'a pas pu modifier les réglages de Guard. Réessayez.",
    switches_joined: "Ce navigateur peut maintenant approuver les connexions.",
    switches_paused_until:
      "Les demandes d'approbation sont en pause jusqu'à {{time}} en raison de refus répétés.",
    switches_recovery_wait_pending:
      "Le délai de récupération protégera la récupération du compte à la fin de la période d'attente.",
    switches_no_rescue_code:
      "Votre compte n'a pas de code de secours. Sans lui, vous ne pourrez plus y accéder si vous perdez tous vos appareils d'approbation.",
    switches_single_approver:
      "Un seul appareil peut approuver les connexions. Si vous le perdez, vous aurez besoin de votre code de secours pour revenir dans votre compte. Pour garder l'accès à votre compte, ajoutez un deuxième appareil d'approbation et conservez votre code de secours en lieu sûr.",
    rescue_row_title: "Code de secours",
    rescue_row_body:
      "Créez un nouveau code si vous avez perdu le vôtre ou pensez que quelqu'un d'autre l'a vu.",
    rescue_rotate_button: "Créer un nouveau code",
    rescue_rotate_title: "Créer un nouveau code de secours",
    rescue_rotate_description:
      "Dès que votre nouveau code entre en vigueur, l'ancien cesse de fonctionner. Conservez le nouveau code en lieu sûr, car Aster ne peut pas l'afficher à nouveau.",
    rescue_rotate_confirm: "Utiliser ce code",
    rescue_rotate_applied: "Votre nouveau code de secours est actif.",
    rescue_rotate_held:
      "Votre nouveau code de secours entre en vigueur à {{time}}.",
    rescue_rotate_error:
      "Impossible de créer un nouveau code de secours. Réessayez.",
    switches_not_an_approver:
      "Ce navigateur ne peut pas approuver les connexions ni modifier Guard. Ajoutez-le comme appareil d'approbation pour faire des modifications ici.",
    switches_locked_reason:
      "Seul un appareil d'approbation peut modifier ce réglage.",
    section_info_title: "À propos d'Aster Guard",
    section_info_description:
      "Aster Guard demande à un appareil de confiance d'approuver chaque nouvelle connexion et retient les modifications sensibles pour que vous puissiez les arrêter. Seul un appareil qui approuve les connexions peut modifier ces réglages. Si les interrupteurs sont grisés, ce navigateur n'est pas encore un appareil d'approbation : ajoutez-le depuis un appareil de confiance.",
    switches_add_this_browser: "Ajouter ce navigateur",
    switches_join_waiting:
      "Sur un appareil qui approuve déjà les connexions, saisissez ce numéro :",
    switches_join_failed: "Ce navigateur n'a pas été ajouté. Réessayez.",
    switches_turning_off_at: "Désactivation à {{time}}",
    devices_title: "Appareils d'approbation",
    devices_this_device: "Cet appareil",
    devices_added_at: "Ajouté {{time}}",
    devices_remove: "Retirer",
    devices_remove_title: "Retirer cet appareil ?",
    devices_remove_this_device:
      "Cet appareil n'approuvera plus les connexions et ne pourra plus modifier les réglages de Guard.",
    devices_remove_held: "Cet appareil sera retiré à {{time}}.",
    devices_remove_error: "Aster n'a pas pu retirer l'appareil. Réessayez.",
    devices_removed: "Appareil retiré",
    held_title: "En attente de confirmation",
    held_applies_at: "Prend effet {{time}} ({{left}})",
    held_skip: "Confirmer maintenant",
    held_cancelled: "La modification a été annulée.",
    held_skipped: "La modification a été appliquée.",
    held_error: "Aster n'a pas pu mettre à jour cette modification. Réessayez.",
    held_already_ended:
      "Cette modification est déjà terminée, il n'y avait donc rien à annuler.",
    held_stale:
      "Aster n'a pas pu appliquer cette modification, car votre compte a changé depuis la demande.",
    held_toast: "En attente jusqu'au {{time}}",
    held_toast_confirm:
      "Confirmez cette modification depuis cet appareil pour l'appliquer maintenant. Sinon, elle s'applique le {{time}}.",
    held_view: "Voir",
    held_kind_forwarding_change: "Modification du transfert",
    held_kind_mail_rule_change: "Modification d'une règle de messagerie",
    held_kind_mail_app_activation: "Nouvelle app de messagerie",
    held_kind_guard_device_remove: "Retrait d'un appareil d'approbation",
    held_kind_recovery_email_change:
      "Modification de l'adresse de récupération",
    held_kind_recovery_phone_change:
      "Modification du téléphone de récupération",
    held_kind_password_change: "Modification du mot de passe",
    held_kind_second_factor_off: "Authentification à deux facteurs désactivée",
    held_kind_data_export: "Exportation de données",
    held_kind_pgp_export: "Exportation de clé PGP",
    held_kind_guard_switches_off: "Protection Guard désactivée",
    held_kind_account_recovery: "Récupération du compte",
    held_kind_rescue: "Secours Guard",
    held_kind_rescue_code_rotation: "Nouveau code de secours",
    held_kind_unknown: "Modification du compte",
    not_me: "Ce n'était pas moi",
    panic_title: "Sécurisez votre compte",
    panic_description:
      "Guard déconnecte toutes les sessions et tous les appareils approuvés après celui-ci, retire les appareils d'approbation plus récents, annule les modifications retenues et met en pause les demandes de connexion pendant une heure.",
    panic_confirm: "Sécuriser le compte",
    panic_done_title: "Votre compte est sécurisé",
    panic_done_info_title: "Ce qui s'est passé",
    panic_done_info_description:
      "Vous avez signalé à Aster Guard que quelqu'un d'autre utilise peut-être votre compte. Pour l'en écarter, Guard a déconnecté chaque session non approuvée avant cet appareil, retiré les approbateurs ajoutés après lui et annulé chaque modification en attente. Vos e-mails, contacts et réglages ne changent pas. Changez ensuite votre mot de passe, car la personne qui est entrée le connaît peut-être.",
    panic_done_description:
      "Guard a sécurisé votre compte, et voici ce qui a changé.",
    panic_signed_out_sessions: "Sessions déconnectées : {{count}}",
    panic_removed_devices: "Appareils retirés : {{count}}",
    panic_cancelled_changes: "Modifications annulées : {{count}}",
    panic_change_password: "Changer le mot de passe",
    panic_password_later:
      "Pour changer votre mot de passe, utilisez un appareil d'approbation depuis au moins 7 jours.",
    panic_error: "Aster n'a pas pu sécuriser votre compte. Réessayez.",
    panic_needs_approver:
      "Pour utiliser cette option, ouvrez Aster Mail sur l'un de vos appareils d'approbation.",
    recovery_held_title: "La récupération est retenue",
    recovery_held_body:
      "Guard retient la récupération du compte pendant 72 heures. Votre nouveau mot de passe prend effet {{time}}, sauf si un appareil d'approbation l'arrête.",
    rescue_waiting_title: "Secours en cours",
    rescue_applied_title: "Secours terminé",
    rescue_applied_body:
      "Aster Guard est désactivé. Connectez-vous avec votre mot de passe, puis configurez à nouveau Guard pour protéger votre compte.",
    rescue_sign_in: "Se connecter",
    rescue_stopped_title: "Secours arrêté",
    rescue_stopped_body:
      "Un appareil connecté à votre compte a arrêté cette récupération, donc Aster Guard reste activé.",
    veto_title: "Arrêter un secours",
    veto_working: "Arrêt du secours…",
    veto_done_title: "Secours arrêté",
    veto_done_body:
      "Le secours est arrêté et Aster Guard reste activé. Pour protéger votre compte, changez votre mot de passe.",
    veto_invalid: "Ce lien a expiré ou a déjà été utilisé.",
    veto_error:
      "Impossible d'arrêter le secours. Réessayez, ou connectez-vous sur un appareil approuvé pour l'arrêter.",
    veto_sign_in: "Aller à la connexion",
    veto_prompt:
      "Si vous n'avez pas demandé à désactiver Aster Guard ou à récupérer votre compte, arrêtez la demande maintenant. Aster Guard reste activé.",
    veto_confirm: "Arrêter la demande",
    rescue_banner: "Quelqu'un a lancé un secours qui désactive Aster Guard.",
    rescue_banner_stop: "Arrêter le secours",
    rescue_banner_stopped:
      "Vous avez arrêté la récupération, et Aster Guard reste activé. Si vous ne l'avez pas lancée, changez immédiatement votre mot de passe.",
    rescue_banner_error: "Impossible d'arrêter le secours. Réessayez.",
    criterion_guard: "Approbation des nouveaux appareils avec Aster Guard",
    criterion_guard_turning_off: "Désactivation en cours",
    approve_request_label: "Détails de la demande de connexion",
    approve_expires_in: "Expire dans {{time}}",
    approve_expired_chip: "Expirée",
    approve_approved_body:
      "Le nouvel appareil peut maintenant terminer la connexion.",
    approve_denied_body:
      "Le nouvel appareil ne peut pas se connecter. Si vous n'avez pas essayé de vous connecter, changez votre mot de passe pour protéger votre compte.",
    approve_unknown_location: "Emplacement inconnu",
    held_empty_title: "Aucune modification en attente",
    held_empty_body:
      "Lorsque Guard retient une modification sensible, elle apparaît ici pour que vous puissiez l'annuler.",
    held_count: "En attente : {{count}}",
    held_status_chip: "En attente",
    held_urgent_chip: "Action requise",
    held_urgent_body:
      "Si vous n'êtes pas à l'origine de cette action, annulez-la maintenant et sécurisez votre compte.",
    held_progress_label: "Délai d'attente",
    setup_hold_scopes_title: "Modifications à retenir",
    sign_in_waiting_chip: "En attente d'approbation",
    panic_will_sign_out: "Déconnecte chaque session récente ou non approuvée",
    panic_will_remove_devices:
      "Retire les approbateurs ajoutés après cet appareil",
    panic_will_cancel_changes: "Annule chaque modification en attente",
    section_protections_count: "{{on}} protections sur {{total}} activées",
    section_on_description:
      "Vos appareils approuvés protègent les connexions et les modifications sensibles.",
    intro_title: "Aster Guard",
    intro_lead:
      "Avec Aster Guard, vos propres appareils approuvent chaque nouvelle connexion, et les modifications sensibles sont mises en attente pour que vous puissiez les arrêter.",
    intro_approve_title: "Approuver les nouvelles connexions",
    intro_approve_body:
      "Saisissez le nombre affiché sur le nouvel appareil sur un téléphone de confiance.",
    intro_hold_title: "Retenir les modifications sensibles",
    intro_hold_body:
      "Les modifications du mot de passe, de la récupération et du transfert attendent votre confirmation depuis un appareil de confiance, pour que vous puissiez les arrêter.",
    intro_rescue_title: "Garder un code de secours",
    intro_rescue_body:
      "Si vous perdez tous vos appareils, votre code de secours vous permet de revenir dans votre compte, et personne chez Aster ne peut désactiver Guard à votre place.",
    intro_note:
      "Aster Guard est gratuit avec tous les forfaits, et sa configuration prend environ une minute.",
    intro_start: "Configurer Aster Guard",
    intro_not_now: "Plus tard",
    section_header_on: "Aster Guard est activé",
    section_header_off: "Aster Guard est désactivé",
    section_header_on_description:
      "Les nouvelles connexions doivent être approuvées par l'un de vos appareils.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Protections",
    section_off_description:
      "Aster Guard est désactivé. Configurez-le pour approuver les nouveaux appareils depuis un appareil de confiance.",
    setup_scope_forwarding_description:
      "Les nouvelles adresses de transfert et les modifications des règles de messagerie attendent avant de s'appliquer.",
    setup_scope_recovery_password_description:
      "Les changements de mot de passe et les nouveaux e-mails ou numéros de récupération attendent avant de s'appliquer.",
    setup_scope_security_export_description:
      "La désactivation de l'authentification à deux facteurs et l'export de vos données ou clés attendent avant de s'appliquer.",
    panic_sessions_label: "sessions déconnectées",
    panic_sessions_label_one: "session déconnectée",
    panic_sessions_label_other: "sessions déconnectées",
    panic_devices_label: "appareils supprimés",
    panic_devices_label_one: "appareil supprimé",
    panic_devices_label_other: "appareils supprimés",
    panic_changes_label: "modifications annulées",
    panic_changes_label_one: "modification annulée",
    panic_changes_label_other: "modifications annulées",
    error_paused:
      "Aster Guard a mis cette demande en pause après trop de tentatives. Vous pourrez réessayer à {{time}}.",
    error_paused_soon:
      "Aster Guard a mis cette demande en pause après trop de tentatives. Réessayez dans un instant.",
    error_too_many:
      "Ce compte reçoit trop de demandes de connexion en ce moment. Vous pourrez réessayer à {{time}}.",
    error_too_many_soon:
      "Ce compte reçoit trop de demandes en ce moment. Patientez un instant, puis réessayez.",
    error_request_gone:
      "Cette demande a expiré ou a déjà reçu une réponse sur un autre appareil.",
    error_device_required:
      "Seul un appareil approuvé peut faire cela. Utilisez un appareil que vous avez approuvé pour Aster Guard.",
    error_not_allowed:
      "Cet appareil ne peut pas faire cela. Utilisez un autre appareil approuvé.",
    error_disabled:
      "Aster Guard est désactivé pour ce compte, il n'y a donc rien à approuver.",
    error_request_conflict:
      "Un autre appareil a modifié cette demande au même moment. Actualisez la page et réessayez.",
    error_last_device:
      "C'est le seul appareil approuvé pour Aster Guard : vous ne pouvez donc ni le retirer ni le déconnecter. Approuvez d'abord un autre appareil ou désactivez Aster Guard.",
    error_backup_device_required:
      "Pour activer Aster Guard, connectez-vous d'abord à Aster sur un deuxième appareil, comme votre téléphone ou un autre ordinateur.",
    step_phone_title: "Activez-le depuis votre téléphone",
    step_phone_body: "Ouvrez Aster Mail et accédez à Paramètres > Aster Guard.",
    step_device_title: "Ajoutez un deuxième appareil",
    step_device_body:
      "Connectez-vous sur un autre téléphone ou ordinateur pour avoir un appareil de secours.",
    error_device_pending:
      "Cet appareil pourra approuver des demandes à partir de {{time}}.",
    error_device_pending_soon:
      "Cet appareil n'est pas encore approuvé. Il pourra approuver des demandes dans quelques minutes.",
    error_held:
      "Aster Guard retient cette modification pour protéger votre compte. Elle s'appliquera à {{time}}, sauf si vous l'annulez.",
    error_held_soon:
      "Aster Guard retient cette modification pour protéger votre compte. Elle s'appliquera bientôt, sauf si vous l'annulez.",
    error_upgrade:
      "Cette version d'Aster Mail est obsolète. Mettez l'application à jour, puis réessayez.",
    error_action_invalid:
      "Aster Guard n'a pas pu vérifier la signature de cet appareil. Rechargez la page et réessayez.",
    error_step_up: "Pour continuer, confirmez de nouveau votre identité.",
    step_up_password_wrong: "Le mot de passe est incorrect.",
    step_up_password_wrong_held:
      "Le mot de passe est incorrect. Tant qu'un changement de mot de passe est en attente, saisissez votre mot de passe actuel, pas le nouveau.",
    step_up_code_wrong:
      "Le code d'authentification est incorrect. Saisissez le code actuel de votre app d'authentification.",
    step_up_code_required:
      "Saisissez le code à 6 chiffres de votre app d'authentification.",
    step_up_key_failed:
      "Votre clé de sécurité n'a pas pu être vérifiée. Réessayez.",
    step_up_attempts_left:
      "Il vous reste {{count}} tentatives avant que votre compte soit verrouillé pendant 15 minutes.",
    step_up_attempts_left_one:
      "Il vous reste 1 tentative avant que votre compte soit verrouillé pendant 15 minutes.",
    step_up_attempts_left_other:
      "Il vous reste {{count}} tentatives avant que votre compte soit verrouillé pendant 15 minutes.",
    step_up_locked:
      "Trop de tentatives incorrectes, votre compte est donc verrouillé. Vous pouvez réessayer à {{time}}.",
    step_up_locked_soon:
      "Trop de tentatives incorrectes. Patientez un instant, puis réessayez.",
    step_up_description_password_held:
      "Un changement de mot de passe est en attente. Pour confirmer votre identité, saisissez votre mot de passe actuel, pas le nouveau. Si vous utilisez une app d'authentification, saisissez aussi son code.",
    error_device_keys:
      "Les clés Aster Guard de cet appareil ne sont pas valides. Retirez cet appareil d'Aster Guard, puis ajoutez-le de nouveau.",
    error_device_unknown:
      "Aster Guard ne reconnaît pas cet appareil. Ajoutez-le de nouveau dans les réglages d'Aster Guard.",
    error_veto_invalid:
      "Vous ne pouvez plus arrêter cette récupération, car elle est déjà terminée ou arrêtée.",
    error_offline:
      "Vous êtes hors ligne. Vérifiez votre connexion et réessayez.",
    sign_in_where_to_approve:
      "La demande apparaît dans Aster Mail sur vos appareils approuvés, comme votre téléphone. Ouvrez-y Aster Mail pour l'approuver.",
    sign_in_paused_until:
      "Il y a eu trop de tentatives, cette demande est donc en pause jusqu'à {{time}}.",
    sign_in_again: "Se reconnecter",
    sign_in_on_hold_title: "Connexion en pause",
    sign_in_on_hold_until:
      "La connexion est en pause sur ce compte, car plusieurs demandes sont restées sans réponse. Vous pourrez réessayer à {{time}}.",
    switches_join_denied:
      "Votre autre appareil a refusé la demande d'ajout de ce navigateur.",
    switches_join_expired:
      "La demande d'ajout de ce navigateur a expiré. Réessayez, puis approuvez-la sur votre autre appareil.",
    setup_who_for:
      "Aster Guard est conçu pour les comptes à risque élevé. Une fois configuré, chaque nouvelle connexion doit être approuvée depuis un appareil que vous avez approuvé, et la désactivation d'Aster Guard prend 24 heures.",
    setup_only_device_warning:
      "Ce navigateur devient votre seul appareil approuvé. Si vous n'y avez plus accès, vous aurez besoin de votre code de secours pour vous connecter.",
    setup_carry_device_tip:
      "Après la configuration, approuvez un appareil que vous avez toujours sur vous, comme votre téléphone.",
    intro_hold_timing_body:
      "Les modifications du mot de passe et de la sécurité attendent 24 heures, le transfert et les règles de messagerie 1 heure, et les modifications de récupération 72 heures, pour que vous puissiez les arrêter.",
    setup_progress_keys: "Étape 1 sur 3 : création des clés de cet appareil",
    setup_progress_server:
      "Étape 2 sur 3 : activation d'Aster Guard pour votre compte",
    setup_progress_device:
      "Étape 3 sur 3 : enregistrement de cet appareil comme approuvé",
    setup_retry: "Réessayer",
  },
  settings_keywords: {
    date_headers:
      "date, en-têtes, regrouper, sections, aujourd'hui, hier, semaine, mois, anciens, réduire, expéditeur, de",
    theme_dark: "Sombre, mode sombre, mode nuit, thème",
    theme_light: "Clair, mode clair, thème",
    theme_system:
      "Système, thème du système, thème automatique, comme l'appareil",
    theme_sync_across_devices:
      "Synchroniser le thème, thème par appareil, thème de l'appareil, thème séparé",
    hide_scrollbars:
      "barres de défilement, masquer les barres de défilement, défilement, scroll",
    custom_theme_colors_title:
      "Couleurs du thème, thème de couleur, violet, vert, rose, orange, bleu canard, indigo, ambre, cyan, ardoise, bleu Aster, bleu, citron vert, fuchsia, magenta, émeraude, noir, sombre, OLED, couleur d'accent",
    custom_theme_title:
      "Thème personnalisé, couleur personnalisée, palette, couleur de base, palette personnalisée, Starplan, thème premium",
    fonts_title: "polices, typographie, caractères",
    fill_all_icons: "icônes pleines, style des icônes",
    font_choice_title:
      "Police, changer de police, police de caractères, famille de polices, typographie, Starplan",
    writing_font_title: "police de rédaction, éditeur",
    email_font_choice_title:
      "Police des e-mails, monospace, chasse fixe, police des messages, police de lecture, Courier",
    density: "Densité, densité d'affichage, compact, confortable, aéré",
    settings_search_language: "Langue, paramètres régionaux, région",
    date_format: "Format de date, jj/mm/aaaa, mm/jj/aaaa, style de date",
    time_format: "Format de l'heure, 12 heures, 24 heures, horloge",
    time_zone: "Fuseau horaire, UTC, région, heure locale",
    alias_display_name_label:
      "Nom affiché, changer de nom, nom d'utilisateur, photo de profil, avatar, image, changer la photo",
    common_recovery_email_label:
      "E-mail de récupération, adresse de secours, e-mail de réinitialisation, mot de passe oublié",
    session_timeout:
      "Expiration de session, déconnexion automatique, délai d'inactivité, se déconnecter automatiquement",
    timeout_duration:
      "durée de session, déconnexion après, temps d'inactivité, durée d'inactivité",
    key_rotation_interval:
      "rotation automatique des clés, calendrier de rotation, âge de la clé, fréquence de rotation",
    key_history_limit:
      "anciennes clés, conserver les clés précédentes, archive des clés, nombre de clés",
    common_delete_account:
      "Supprimer le compte, fermer le compte, effacer le compte",
    font_size: "Taille du texte, taille de police, texte plus grand, zoom",
    reduce_motion: "Réduire les animations, animations, transitions, mouvement",
    high_contrast: "Contraste élevé, contraste, visibilité, accessibilité",
    common_change_password_label:
      "Changer le mot de passe, réinitialiser le mot de passe, modifier le mot de passe",
    criterion_two_factor:
      "Authentification à deux facteurs, double authentification, 2FA, TOTP, application d'authentification, OTP, Google Authenticator",
    settings_search_passkeys:
      "Clés d'accès, passkeys, FIDO, WebAuthn, biométrie, Face ID, Touch ID, empreinte digitale, clé de sécurité matérielle, YubiKey, FIDO2, clé de sécurité, clé USB, renommer la clé",
    backup_codes:
      "Codes de secours, codes de récupération, codes à usage unique",
    settings_search_account_recovery:
      "Récupération du compte, restaurer le compte, mot de passe oublié, méthodes de récupération",
    feature_recovery_codes:
      "Codes de récupération, régénérer les codes, codes de secours, phrase de récupération, codes à usage unique",
    settings_search_active_sessions:
      "Sessions actives, déconnecter tous les appareils, se déconnecter partout, historique de connexion",
    link_device:
      "ajouter un appareil, associer un appareil, se connecter sur un autre appareil, code de l'appareil",
    account_security_review_cta:
      "Vérifier la sécurité, bilan de sécurité, score de protection, protection du compte",
    export_public_key_label:
      "Exporter la clé publique, télécharger la clé publique, partager la clé publique, algorithme de clé, ECC, Curve25519, RSA",
    export_private_key_label:
      "Exporter la clé privée, télécharger la clé privée, sauvegarder la clé privée, importer une clé, téléverser une clé, restaurer la clé",
    rotate_keys_now:
      "Renouveler les clés maintenant, changer la clé de chiffrement, rotation des clés, nouvelle clé, régénérer la clé",
    feature_recovery_codes_encryption:
      "Codes de récupération, régénérer les codes, codes de secours",
    storage_format_title: "Format de stockage, IPFS, décentralisé",
    attach_public_key_title:
      "joindre la clé publique, partager ma clé, fichier de clé pgp, asc",
    obscure_subject_title:
      "Masquer l'objet des e-mails chiffrés, objet chiffré, en-têtes protégés, masquer l'objet",
    trusted_devices:
      "Appareils de confiance, appareils mémorisés, liste des appareils",
    trusted_devices_revoke:
      "Révoquer, révoquer l'appareil, retirer l'appareil, retirer la confiance",
    sign_out_all_other:
      "Déconnecter toutes les autres sessions, déconnecter l'appareil, déconnecter les autres appareils, se déconnecter partout",
    create_alias:
      "Créer un alias, nouvel alias, ajouter un alias, adresse masquée",
    settings_search_custom_domain:
      "Domaine personnalisé, ajouter un domaine, configurer un domaine, nom de domaine",
    domain_purchase_banner_cta:
      "Acheter un domaine, enregistrer un domaine, rechercher un domaine, nouveau domaine",
    verify_all_records:
      "Vérifier tous les enregistrements, vérification du domaine, vérifier le domaine, configuration DNS",
    settings_search_dns_records:
      "Enregistrements DNS, enregistrement MX, DKIM, SPF, DMARC",
    common_delete_alias:
      "Supprimer l'alias, retirer l'alias, désactiver l'alias",
    current_plan: "Forfait actuel, forfait, abonnement, offre, niveau",
    manage_plan:
      "Gérer le forfait, changer de forfait, passer à l'offre supérieure, mise à niveau, Pro, Star, Supernova",
    cancel_subscription:
      "Résilier l'abonnement, annuler, résilier, rétrograder",
    settings_search_payment_method:
      "Moyen de paiement, carte bancaire, carte de crédit, ajouter une carte, mettre à jour la carte",
    billing_history:
      "Historique de facturation, factures, reçus, paiements passés",
    settings_search_storage_add_on:
      "Option de stockage, acheter du stockage, stockage supplémentaire, plus d'espace",
    your_referral_link:
      "Votre lien de parrainage, code de parrainage, code d'invitation, partager le code",
    copy_link: "Copier le lien, inviter un ami, parrainer, partager",
    gmail_import:
      "Gmail, importer depuis Gmail, import Google, migrer depuis Gmail",
    outlook_import:
      "Outlook, importer depuis Outlook, import Microsoft, migrer depuis Outlook",
    manual_import:
      "Import manuel, importer depuis IMAP, import IMAP, import POP3, migrer IMAP, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, télécharger Bridge, programme d'installation, Bridge de bureau, Thunderbird, Apple Mail, Mac Mail",
    bridge_cli_name:
      "Ligne de commande, CLI, terminal, console, sans interface, SSH, serveur, aster-bridge",
    smtp_tokens:
      "Paramètres SMTP, serveur SMTP, port SMTP, courrier sortant, paramètres IMAP, serveur IMAP, port IMAP, courrier entrant, POP3, JMAP",
    settings_search_connect_apple_mail:
      "Connecter Apple Mail, configurer Apple Mail, Mac Mail",
    common_push_notifications:
      "Notifications push, activer les notifications, désactiver les notifications",
    ext_v2_notify_sources_title:
      "sources de notifications, comptes externes, comptes connectés, notifications de compte",
    notification_sound:
      "Son de notification, son de nouveau message, audio, sonnerie, jouer un son, muet",
    iconic_sounds:
      "Sons emblématiques, effets sonores, audio, sonnerie, son d'envoi, annuler l'envoi, sons Aster",
    badge_count_setting:
      "Pastille de non lus, compteur, pastille de l'icône, nombre de non lus",
    toast_position:
      "Position des notifications, position des fenêtres contextuelles, en haut à droite, en bas à droite, en haut à gauche, en bas à gauche",
    add_signature:
      "Ajouter une signature, nouvelle signature, créer une signature",
    signature_mode:
      "Mode de signature, modifier la signature, signature HTML, texte enrichi, signature en texte brut, automatique, manuel",
    create_template: "Créer un modèle, nouveau modèle, ajouter un modèle",
    email_templates_title:
      "Modèles d'e-mail, gérer les modèles, modifier un modèle, supprimer un modèle",
    settings_search_reading_pane:
      "Volet de lecture, volet d'aperçu, affichage partagé",
    settings_view_mode:
      "Affichage des réglages, réglages en fenêtre, réglages plein écran, fenêtre des réglages, ouvrir les réglages",
    feature_undo_send: "Annuler l'envoi, rappeler un e-mail, retirer l'envoi",
    family_filters_action_mark_read: "Marquer comme lu, lu, non lu",
    auto_advance:
      "Après l'archivage ou la suppression, passage automatique, e-mail suivant, ouvrir le suivant, ouverture automatique",
    swipe_actions: "Actions de balayage, geste de balayage, balayer",
    alias_pref_unsubscribe_block_contact:
      "Bloquer l'expéditeur, liste de blocage, bannir l'expéditeur",
    settings_search_allowlist:
      "Liste d'autorisation, liste blanche, expéditeurs sûrs, expéditeurs de confiance",
    mail_rules_create_rule:
      "Créer une règle, ajouter une règle, nouveau filtre, créer un filtre, filtre, filtres, filtre de messagerie, organiser les e-mails",
    settings_search_auto_label:
      "Libellé automatique, étiquetage automatique, étiqueter les e-mails",
    settings_search_auto_archive:
      "Archivage automatique, archiver automatiquement",
    mail_move_to_folder: "Déplacer vers un dossier, dossier, organiser",
    smtp_token_generate:
      "Générer un jeton, jeton SMTP, mot de passe SMTP, mot de passe d'application, créer un jeton, révoquer le jeton, supprimer le jeton",
    your_feedback:
      "Envoyer un avis, vos commentaires, signaler un bug, rapport de bug, demande de fonctionnalité, suggérer une fonctionnalité",
    other_ways_to_reach:
      "Contacter l'assistance, obtenir de l'aide, ticket d'assistance, nous joindre, support",
    developer_mode: "Mode développeur, mode dev, mode débogage",
    network: "Réseau, journaux de requêtes, journaux API, connectivité",
    updates_check_now:
      "Rechercher des mises à jour, mettre à jour maintenant, nouvelle version",
    settings_search_auto_update:
      "Mise à jour automatique, mises à jour automatiques, mettre à jour automatiquement",
    updates_release_notes:
      "Notes de version, journal des modifications, nouveautés",
    storage_member_allocation_title:
      "stockage familial, attribuer du stockage, stockage par membre",
    family_invite_member:
      "Inviter un membre, inviter un membre de la famille, ajouter un membre",
    fam_org_tab_members:
      "Membres, gérer les membres de la famille, membres de la famille",
    fam_kids_tab: "Enfants, comptes enfants, compte enfant",
    email_view_mode:
      "Mode d'affichage des e-mails, fenêtre contextuelle, affichage partagé, pleine page, ouvrir l'e-mail, mise en page de lecture",
    close_popup_on_outside_click:
      "Fermer la fenêtre en cliquant à l'extérieur, clic à l'extérieur, fermer la fenêtre, ignorer",
    open_popup_maximized:
      "fenêtre contextuelle, plein écran, agrandir, ouvrir agrandie",
    compose_window_mode:
      "Mode de la fenêtre de rédaction, fenêtre flottante, rédaction plein écran, rédaction réduite, mise en page de rédaction",
    reduce_transparency: "Réduire la transparence, transparence, flou, opaque",
    underline_links: "Souligner les liens, liens, soulignement",
    dyslexia_friendly_font:
      "Police adaptée à la dyslexie, dyslexie, OpenDyslexic, police lisible",
    text_spacing:
      "Espacement du texte, espacement des lettres, interligne, espacement",
    compact_mode: "Mode compact, densité, espacement, plus de contenu",
    common_enable_shortcuts:
      "Activer les raccourcis, raccourcis clavier, touches de raccourci, combinaisons de touches, navigation au clavier, lecteur d'écran, accessibilité",
    common_keyboard_shortcuts:
      "Raccourcis clavier, liste des raccourcis, liste des touches de raccourci, voir tous les raccourcis",
    low_network_mode_label:
      "Mode réseau faible, réseau, performances, connexion lente, connexion limitée, économiseur de données, texte brut, bande passante, hors ligne",
    primary_address_label:
      "Adresse principale, adresse e-mail, adresse primaire",
    change_address:
      "Changer d'adresse, renommer, nouvelle adresse, changer d'e-mail",
    common_inactivity_window:
      "Délai d'inactivité, déconnexion automatique, expiration de session, inactivité",
    common_reset_all_settings:
      "Réinitialiser tous les réglages, valeurs par défaut, restaurer les valeurs par défaut, réinitialisation d'usine",
    settings_search_quiet_hours:
      "Heures calmes, ne pas déranger, silence, planification, heures de silence",
    toast_duration:
      "Durée des notifications, durée des fenêtres contextuelles, temps d'affichage, combien de temps",
    notification_content:
      "confidentialité, masquer l'expéditeur, masquer l'objet, aperçu de notification, écran de verrouillage, contenu",
    new_emails:
      "Nouveaux e-mails, notifier les nouveaux messages, alerte de courrier entrant",
    replies: "Réponses, notifications de réponse",
    send_test_notification:
      "Envoyer une notification de test, notification de test, tester les notifications",
    muted_categories:
      "Catégories en sourdine, couper une catégorie, offres, newsletters, réseaux sociaux, notifications, achats, discussions, finances, voyages, shopping, promotions, mises à jour",
    translate_incoming:
      "Traduire les e-mails reçus, traduction, traduire, langue, Bergamot",
    translate_my_languages:
      "Langues que vous lisez, langues connues, ne pas traduire",
    translate_never_languages:
      "Ne jamais traduire, ignorer la traduction, exclure une langue",
    translation_packs:
      "Packs de langue téléchargés, pack de langue, télécharger, stockage, hors ligne, supprimer les modèles",
    conversation_grouping:
      "Regroupement des conversations, fil, vue en fil, regrouper les e-mails, regrouper par fil, vue conversation",
    conversation_order:
      "Ordre des conversations, plus anciens d'abord, plus récents d'abord, ordre du fil",
    thread_count_position:
      "Position du compteur de fil, compteur de messages, position de la pastille",
    reading_pane_position:
      "Position du volet de lecture, volet d'aperçu, à droite, en bas, masqué",
    force_dark_mode_emails:
      "Forcer le mode sombre pour les e-mails, e-mails sombres, inverser l'e-mail, mode sombre e-mail",
    sidebar_width:
      "Largeur de la barre latérale, taille de la barre latérale, largeur du panneau",
    minimize_sidebar:
      "Réduire la barre latérale, replier la barre latérale, masquer la barre latérale",
    show_reply_buttons:
      "bouton répondre, bouton transférer, masquer répondre, moins encombré",
    show_inbox_footer:
      "pied de page, barre de stockage, masquer le pied, barre inférieure",
    show_side_panel:
      "Afficher le panneau latéral, barre des contacts, panneau latéral, désactiver le panneau latéral",
    reset_sidebar_layout:
      "réinitialiser la barre latérale, barre latérale par défaut, restaurer la barre latérale",
    sidebar_layout:
      "Disposition de la barre latérale, réorganiser la barre latérale, masquer les dossiers, masquer les libellés, masquer les alias, ordre de la barre latérale, panneau de gauche",
    default_reply:
      "Réponse par défaut, répondre à tous, répondre à l'expéditeur",
    auto_save_recipients_to_contacts:
      "Enregistrer les destinataires dans les contacts, enregistrer les contacts automatiquement, destinataires récents, carnet d'adresses",
    reactions_enabled: "Réactions, réactions emoji, pouce levé",
    emoji_skin_tone:
      "Teinte de peau des emoji, emoji, couleur de peau, réactions, main, couleur",
    purge_locked_folder_on_delete:
      "Purger le contenu des dossiers protégés, vider le dossier, détruire les e-mails, supprimer un dossier protégé, suppression définitive",
    protected_folders:
      "Dossiers protégés, mot de passe de dossier, verrouiller le dossier, mode de verrouillage, déverrouiller",
    folder_lock_mode:
      "Mode de verrouillage des dossiers, verrouiller en quittant, déverrouillé pour la session",
    cancellation_period:
      "Délai d'annulation, délai pour annuler l'envoi, fenêtre d'annulation, secondes, délai d'envoi, envoi différé, envoi programmé",
    confirm_delete:
      "Confirmer la suppression, confirmation de suppression, demander avant de supprimer",
    confirm_permanent_delete:
      "confirmer la suppression définitive, demander avant de supprimer définitivement",
    confirm_archive:
      "Confirmer l'archivage, confirmation d'archivage, demander avant d'archiver",
    confirm_spam:
      "Confirmer le spam, confirmation de spam, demander avant de signaler un spam",
    spam_filter_enabled:
      "Activer le filtrage du spam, filtre antispam, filtre de courrier indésirable, courrier indésirable, réglages du spam, sensibilité du spam, faible moyen élevé",
    tracking_protection_enabled:
      "Activer la protection contre le pistage, blocage des traqueurs, protection de la vie privée",
    block_spy_pixels:
      "Bloquer les pixels espions, pixel de suivi, pixel espion, pixel 1x1, suivi d'ouverture",
    block_tracking_links:
      "Nettoyer les liens de suivi, UTM, suivi des liens, supprimer les paramètres",
    remote_image_loading:
      "Chargement des images distantes, bloquer les images distantes, charger les images, images externes, demander avant de charger",
    block_remote_fonts_label:
      "Bloquer les polices distantes, polices externes, polices web",
    block_remote_css_label:
      "Bloquer le CSS distant, feuilles de style externes, styles distants",
    image_cache_label:
      "cache d'images, images enregistrées, conserver les images",
    image_prefetch_label:
      "précharger les images, charger les images à la réception, suivi d'ouverture",
    image_cache_clear_label:
      "effacer les images enregistrées, vider le cache d'images",
    strip_exif_on_compose_label:
      "Supprimer les métadonnées des images, EXIF, suppression des métadonnées, confidentialité des images",
    send_error_reports_label:
      "Envoyer les rapports d'erreur, télémétrie, diagnostics, rapports de plantage",
    prefer_plain_text_label:
      "Préférer le texte brut, version texte, alternative texte, multipart",
    html_rendering_mode_label:
      "Bloquer le rendu HTML, texte brut uniquement, désactiver le HTML",
    settings_search_app_lock:
      "Verrouillage de l'app, verrouillage par PIN, verrouiller l'app, code PIN",
    settings_search_duress_pin:
      "PIN de contrainte, PIN de panique, faux PIN, contrainte",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, protection avancée, verrouillage, mode isolement",
    info_login_alerts_title:
      "Alertes de connexion, notification de nouvelle connexion, alertes de connexion suspecte",
    external_link_warnings:
      "Avertissements pour les liens externes, avertissement de lien, liens suspects, confirmer les liens",
    unsubscribe_confirm:
      "se désabonner, confirmer le désabonnement, listes de diffusion",
    settings_search_vacation_reply:
      "Réponse d'absence, réponse automatique, absent du bureau, message d'absence, répondeur automatique",
    auto_forward_tab_label:
      "Transfert automatique, transfert, transférer automatiquement, transfert d'e-mails, transférer un e-mail, transférer tout le courrier, rediriger le courrier",
    settings_search_external_accounts:
      "Comptes externes, comptes connectés, synchronisation Gmail, relever le courrier, autre boîte aux lettres",
    export_title:
      "Exporter les e-mails, télécharger le courrier, sauvegarder les e-mails, mbox, eml, exporter les contacts, gestionnaire d'abonnements, se désabonner, newsletters, listes de diffusion",
    folder_retention_add:
      "Ajouter un nettoyage automatique, nettoyage automatique du dossier, conservation, suppression automatique, nettoyer le dossier, supprimer les anciens e-mails, plus ancien que",
    inbox_categories:
      "Catégories de la boîte de réception, onglets, onglets de catégories, trier la boîte de réception, principale, offres, newsletters, réseaux sociaux, notifications, achats, discussions, finances, voyages, promotions",
    learn_from_category_moves:
      "apprendre, expéditeurs appris, mémoriser la catégorie, tri automatique, catégorie de l'expéditeur, oublier, effacer les expéditeurs appris, réinitialiser les catégories apprises",
    custom_categories_title:
      "Catégories personnalisées, ajouter une catégorie, nouvelle catégorie, onglet personnalisé",
    settings_search_ghost_aliases:
      "Alias fantômes, mode fantôme, alias éphémère, e-mail temporaire, adresse jetable, adresse anonyme, adresse masquée, masquer l'e-mail, e-mail anonyme",
    ghost_aliases_compose_cta:
      "Rédiger en mode fantôme, rédaction fantôme, envoi anonyme",
    settings_search_directories:
      "Répertoires, clé de répertoire, créer des alias automatiquement, alias générique, répertoire fourre-tout",
    catch_all_label:
      "Fourre-tout, adresse fourre-tout, catch-all, générique, n'importe quelle adresse",
    settings_search_credits:
      "Crédits, solde de crédits, recharger, crédits de parrainage, transactions, utiliser les crédits pour les renouvellements",
    settings_search_build_info:
      "Informations de build, version, publication, numéro de build, environnement, plateforme",
    crypto_status:
      "État cryptographique, coffre, empreinte, âge de la clé, WKD, serveur de clés, KDF",
    email_statistics:
      "Statistiques des e-mails, total des e-mails, stockage utilisé, nombre de non lus",
    service_worker: "Service Worker, SW, cache, PWA, hors ligne",
    vision: "Vision, visibilité, contraste, vue, malvoyance",
    reading: "Lecture, lisibilité, texte, confort de lecture",
    motion_layout:
      "Mouvement et disposition, animation, mouvement, mise en page, densité",
    low_network_mode_section_title:
      "Performances, vitesse, lent, rapide, données",
    display_name:
      "Nom affiché, nom, nom complet, votre nom, nom de l'expéditeur, profil",
    badges_show_on_profile: "Afficher sur le profil, badge, profil, insigne",
    badges_show_in_signature:
      "Afficher dans la signature, badge, signature, insigne",
    badges_active_badge:
      "Badge actif, badge, insigne, récompense, choisir un badge",
    common_recovery_email:
      "Adresse e-mail de récupération, e-mail de récupération, adresse de secours, mot de passe oublié",
    recovery_email_reminder:
      "rappel e-mail de récupération, rappel de récupération, masquer le rappel, ne plus afficher",
    auth_profile_color:
      "Couleur du profil, couleur de l'avatar, couleur des initiales",
    alias_delivery_folder:
      "Distribuer dans, dossier, destination, acheminer le courrier de l'alias",
    alias_delivery_label: "Libellé, étiquette, libellé de l'alias",
    alias_apply_existing:
      "Appliquer aux e-mails existants, e-mails existants, trier les anciens e-mails, appliquer aux anciens messages",
    alias_note_label: "Note, mémo, commentaire, description",
    alias_watch_label:
      "avertissement, alerte, expéditeur inattendu, adresse divulguée, adresse vendue, spam",
    common_websites: "Sites web, sites, inscriptions, domaines utilisés",
    alias_sent_mail_label: "E-mails envoyés, envoyé depuis l'alias, sortant",
    alias_rules_title: "Règles, règles de l'alias, filtres, filtre d'alias",
    alias_sender_pin_mode_label:
      "Mode, épingler l'expéditeur, expéditeur fixé, expéditeurs autorisés, verrouiller l'expéditeur",
    alias_pref_section:
      "Préférences, préférences des alias, valeurs par défaut des alias, options des alias",
    alias_pref_default_domain:
      "Domaine par défaut, domaine des alias, domaine des nouveaux alias",
    alias_pref_sender_format:
      "Format d'affichage de l'expéditeur, format de l'expéditeur, nom d'expéditeur, expéditeur transféré, format d'affichage",
    alias_pref_readable_reverse:
      "Inclure l'expéditeur dans les alias inversés, alias inversé, alias de réponse, adresse de l'expéditeur",
    alias_pref_unsubscribe_action:
      "Action du bouton de désabonnement, se désabonner, bouton de désabonnement, newsletter",
    alias_pref_disabled_response:
      "Réponse aux e-mails bloqués, rebond, rejeter, e-mail bloqué, alias désactivé",
    alias_pref_delete_action:
      "Lors de la suppression d'un alias, supprimer l'alias, retirer l'alias, corbeille des alias",
    sending_blocks_title:
      "envoi d'alias, envoyer depuis un alias, désactiver l'envoi, bloquer l'envoi, réception uniquement",
    email_aliases:
      "Alias e-mail, alias, adresse alternative, adresse masquée, adresse de transfert",
    alias_directories_title:
      "Répertoires, répertoire, création automatique, générique, alias fourre-tout",
    allowlist_title:
      "Liste d'autorisation, liste blanche, expéditeurs sûrs, expéditeurs de confiance, jamais en spam",
    interface_zoom:
      "Taille de l'interface, zoom, échelle, taille de l'interface utilisateur, plus grand, plus petit",
    theme:
      "Thème, mode sombre, mode clair, mode nuit, jeu de couleurs, apparence",
    language_format_title:
      "Langue et format, langue, paramètres régionaux, région, format de date, format de l'heure",
    language:
      "Langue, paramètres régionaux, traduction, langue de l'interface, région",
    week_starts_on:
      "Premier jour de la semaine, début de semaine, lundi, dimanche, samedi, calendrier",
    auto_forward_title:
      "Transfert automatique, transfert, transférer un e-mail, rediriger le courrier",
    message_list: "liste des messages, boîte de réception, liste",
    keep_reading_pane_open:
      "garder le volet de lecture ouvert, aperçu toujours visible",
    reactions: "réactions, emoji, réagir",
    reading_and_conversations:
      "Lecture et conversations, lecture, conversations, fils, affichage de la boîte de réception",
    calendar_invitations:
      "calendrier, agenda, invitation, réunion, événement, ajout automatique",
    mark_as_read:
      "Marquer comme lu, état de lecture, non lu, accusé de lecture, délai",
    emails_per_page:
      "E-mails par page, taille de page, par page, pagination, résultats, longueur de liste",
    continuous_scrolling:
      "défilement infini, défilement continu, liste continue, pages, pagination, charger plus",
    relative_dates:
      "Dates relatives, relatif, aujourd'hui, hier, horodatage, date, heure",
    show_alias_indicators:
      "Afficher les indicateurs d'alias, alias, indicateur, badge, distribué à",
    sender_pictures:
      "Photos des expéditeurs, avatar, image, photo, initiales, image de l'expéditeur, profil",
    sender_logos:
      "Logos d'entreprise, entreprise, logo, logos, favicon, marque, icône de marque, icône d'entreprise",
    translation: "Traduction, traduire, langue, étranger",
    navigation_panel:
      "Panneau de navigation, barre latérale, navigation, panneau de gauche, dossiers",
    composing_and_replies:
      "Rédaction et réponses, rédiger, écrire, répondre, réponses",
    compose_from_selected_alias:
      "Rédiger depuis l'alias sélectionné, alias, de, expéditeur, rédiger, nouveau message",
    undo_send:
      "Annuler l'envoi, rappeler un e-mail, différer l'envoi, annuler l'expédition",
    enable_undo_send:
      "Activer l'annulation d'envoi, annuler l'envoi, rappeler un e-mail, différer l'envoi",
    sent_mail: "envoyés, copies envoyées, enregistrer les e-mails envoyés",
    save_sent_copies:
      "envoyés, copies envoyées, enregistrer les e-mails envoyés",
    confirmations:
      "Confirmations, confirmer, demander avant, invite, êtes-vous sûr",
    spam_filtering_title:
      "Filtrage du spam, spam, courrier indésirable, filtre, filtre antispam",
    spam_sensitivity:
      "Sensibilité du spam, niveau de spam, sensibilité du courrier indésirable, agressif, faible, moyen, élevé",
    auto_delete_spam_after:
      "Supprimer automatiquement le spam après, supprimer le spam, vider le spam, purger le courrier indésirable, conservation du spam",
    mail_trash: "Corbeille, éléments supprimés, poubelle, déchets",
    auto_delete_trash_after:
      "Vider automatiquement la corbeille après, vider la corbeille, supprimer la corbeille, purger la corbeille, conservation de la corbeille",
    advanced: "Avancé, application de bureau, démarrage",
    default_email_app:
      "Application de messagerie par défaut, mailto, client par défaut, gestionnaire de liens",
    launch_at_login:
      "Ouvrir Aster Mail à la connexion, démarrage automatique, lancer au démarrage, ouvrir à l'ouverture de session",
    start_minimized:
      "Démarrer réduit, réduit, en arrière-plan, masqué au démarrage, zone de notification",
    close_to_tray:
      "Continuer à s'exécuter à la fermeture de la fenêtre, zone de notification, barre d'état système, arrière-plan, continuer à s'exécuter, fermer",
    hide_dock_on_close:
      "Masquer du Dock à la fermeture de la fenêtre, Dock, barre des menus, sélecteur d'apps, masquer l'app",
    download_location:
      "téléchargement, téléchargements, dossier, emplacement, enregistrer dans, chemin de téléchargement, pièces jointes",
    sidebar_show_all_folders:
      "dossiers, afficher tous les dossiers, plus de dossiers, développer les dossiers, barre latérale",
    sidebar_spam_unread_count:
      "indésirables, spam, non lus, compteur, barre latérale",
    sidebar_label_unread_count:
      "libellés, étiquettes, tags, non lus, compteur, barre latérale",
    haptic_feedback_label:
      "Vibrer lors des actions importantes, haptique, vibration, vibrer",
    customize_toolbar:
      "Personnaliser la barre d'outils, barre d'outils, actions, boutons, actions rapides",
    academic_discount_title:
      "Réduction étudiants et journalistes, étudiant, journaliste, éducation, universitaire, réduction, école",
    change_plan:
      "Changer de forfait, mise à niveau, rétrograder, passer à un autre forfait, abonnement",
    billing_payment_method:
      "Moyen de paiement, carte bancaire, carte, paiement, mettre à jour la carte, PayPal",
    switch_to_yearly:
      "Passer à l'annuel, annuel, facturation annuelle, période de facturation, économiser",
    switch_to_monthly:
      "Passer au mensuel, mensuel, période de facturation, facturation mensuelle",
    cancel_plan:
      "Résilier le forfait, annuler, résilier l'abonnement, rétrograder, arrêter de payer",
    use_credits_for_renewals:
      "Utiliser les crédits pour les renouvellements, crédits, renouveler, renouvellement, solde de crédits",
    recent_transactions:
      "Transactions récentes, transactions, historique, historique des crédits, paiements",
    credits: "Crédits, solde de crédits, recharger, solde",
    billing_renewals_heading:
      "Renouvellements, renouvellement, renouveler, renouvellement automatique, prochain paiement",
    billing_plan_heading: "Forfait, abonnement, forfait actuel, offre, niveau",
    fam_org_manage_billing:
      "Gérer la facturation, facturation familiale, paiement familial, forfait famille",
    family_leave:
      "Quitter le forfait famille, quitter la famille, sortir de la famille, me retirer",
    fam_org_add_member:
      "Ajouter un membre, inviter, membre de la famille, place",
    fam_org_filters_new:
      "Nouveau filtre, filtre familial, filtre de l'organisation",
    fam_org_sec_require_2fa:
      "Exiger l'authentification à deux facteurs, exiger la 2FA, imposer la double authentification, sécurité familiale",
    fam_org_sec_grace:
      "Délai de grâce pour les nouveaux membres, délai de grâce, nouveaux membres, temps de configuration",
    fam_org_sec_max_sessions:
      "Nombre maximal de sessions actives par membre, limite de sessions, sessions maximales, appareils par membre",
    fam_org_sec_auto_signout:
      "Déconnexion automatique après, déconnexion automatique, expiration de session, inactivité",
    referral_program:
      "Programme de parrainage, parrainage, parrainer, inviter des amis, partager le code",
    add_storage:
      "Ajouter du stockage, acheter du stockage, stockage supplémentaire, plus d'espace, option de stockage",
    storage: "Stockage, espace, quota, disque, utilisation",
    available_plans:
      "Forfaits disponibles, forfaits, tarifs, mise à niveau, offres",
    compare_plans:
      "Comparer tous les forfaits, comparer les forfaits, tarifs, fonctionnalités des forfaits, mise à niveau",
    common_contact_support:
      "Contacter l'assistance, assistance, aide, contact, question de facturation, support",
    blocked_senders_title:
      "Expéditeurs bloqués, bloquer, liste de blocage, liste noire, bannir l'expéditeur, adresses bloquées",
    bridge_installations:
      "Installations connectées, appareils Bridge, installations, appairés, révoquer Bridge",
    bridge_support_title:
      "Besoin d'aide, aide Bridge, aide à la configuration, dépannage",
    categories_title:
      "Catégories, onglets, onglets de la boîte de réception, tri",
    default_sender_group:
      "Envoi, adresse d'expédition, expéditeur, adresse de l'expéditeur",
    compose_defaults_title:
      "Mise en forme par défaut, mise en forme, format par défaut, style de rédaction",
    plain_text_compose_label:
      "Rédiger en texte brut, texte brut, texte enrichi, HTML, format, rédiger",
    compose_default_font_size:
      "Taille de police par défaut, taille de police, taille du texte, rédaction, police par défaut",
    compose_default_font_color:
      "Couleur du texte par défaut, couleur de police, couleur du texte, rédaction, couleur par défaut",
    compose_spellcheck:
      "orthographe, correcteur, soulignement rouge, fautes de frappe, spelling",
    reply_include_quoted:
      "Inclure le texte cité, citation, texte cité, message d'origine, réponse",
    reply_prefix_subject:
      "Ajouter Re: à l'objet, Re, préfixe de l'objet, objet de la réponse",
    default_sender_title:
      "Expéditeur par défaut, adresse d'expédition, envoyer en tant que, alias, identité",
    display_address_title:
      "adresse affichée, adresse du compte, domaine personnalisé, alias",
    build_info:
      "Informations de build, version, build, publication, numéro de build",
    session_account:
      "Session et compte, session, identifiant du compte, session de débogage",
    performance: "Performances, mémoire, vitesse, métriques",
    actions:
      "Actions, actions développeur, vider le cache, réinitialiser, débogage",
    alias_tab_domains: "Domaines, domaine personnalisé, propre domaine",
    domain_purchase_purchased_label:
      "Domaines achetés, domaines acquis, domaines enregistrés",
    encryption_behavior:
      "Comportement du chiffrement, chiffrement, PGP, OpenPGP, E2EE, chiffrement de bout en bout",
    auto_discover_keys_title:
      "Découverte automatique des clés des destinataires, WKD, DANE, serveur de clés, recherche de clé, clés des destinataires",
    encrypt_by_default_title:
      "Chiffrer par défaut, toujours chiffrer, PGP, chiffrer automatiquement",
    require_encryption_title:
      "Exiger le chiffrement, chiffrement obligatoire, bloquer le non chiffré, forcer PGP",
    show_encryption_indicators_title:
      "Afficher les indicateurs de chiffrement, icône de cadenas, badge chiffré, indicateur",
    publish_keys_wkd_title:
      "Publier les clés dans WKD, WKD, Web Key Directory, publier la clé, clé publique",
    alias_pgp_title:
      "alias, PGP, signature, signer, clé publique, partage de clé",
    keyserver_addresses_title:
      "Adresses à publier, serveur de clés, publier les adresses, adresses de la clé publique",
    key_fingerprint: "Code de vérification, empreinte, identifiant de clé",
    external_key_algorithm: "Algorithme, RSA, ECC, Curve25519",
    external_key_expiry:
      "Expire, expiration, date d'expiration, validité de la clé",
    external_key_title:
      "Votre propre clé OpenPGP, PGP, OpenPGP, GPG, importer une clé, clé personnelle, clé externe, clé privée",
    external_key_your_key: "Clé importée, clé PGP, clé personnelle",
    external_key_publish_label:
      "Publier pour les expéditeurs externes, publier la clé, expéditeurs externes, WKD, clé publique",
    encryption_keys: "Clés de chiffrement, clés, clés PGP, paire de clés",
    your_encryption_key:
      "Clé OpenPGP, clé PGP, OpenPGP, clé publique, empreinte",
    export_step_scope_title:
      "Éléments à exporter, portée de l'export, sélectionner les données",
    export_scope_settings_title:
      "Réglages et règles, exporter les réglages, exporter les règles, sauvegarder les réglages",
    export_security_section_title:
      "Vérification requise, vérification, confirmer l'identité, sécurité de l'export",
    export_security_password_row_title:
      "Mot de passe du compte et 2FA, mot de passe, 2FA, vérifier l'export",
    support_email_label:
      "Assistance par e-mail, contact, aide, adresse d'assistance",
    support_help_label:
      "Centre d'aide, FAQ, guides, documentation, base de connaissances",
    support_status_label:
      "État du service, statut, panne, interruption, disponibilité",
    support_security_label:
      "Signaler un problème de sécurité, rapport de sécurité, vulnérabilité, bug bounty, divulgation responsable",
    folder_retention_title:
      "Nettoyage automatique des dossiers, conservation, suppression automatique, nettoyer le dossier, supprimer les anciens e-mails",
    mail_rules_templates_button:
      "Modèles, modèles de règles, règles prédéfinies, exemples",
    ghost_aliases_title:
      "Alias fantômes, mode fantôme, adresse jetable, e-mail temporaire, jetable",
    import_emails_title:
      "Importer des e-mails, importer, migrer, déplacer le courrier, transférer les e-mails",
    connected_accounts_title:
      "Comptes connectés, comptes liés, boîte aux lettres externe",
    recent_imports:
      "Imports récents, historique des imports, imports précédents, état de l'import",
    import_how_it_works:
      "Comment ça marche, aide à l'import, fonctionnement de l'import",
    regroup_conversations_title:
      "regrouper, conversations, fils, regrouper les réponses",
    regroup_conversations_label:
      "regrouper, fusionner les conversations, e-mails importés",
    mail_rules_title:
      "Règles de messagerie, filtres, règles, organiser, automatisation",
    mail_rules_script:
      "sieve, script de filtrage, importer des filtres, exporter des filtres",
    notifications: "Notifications, alertes, avertir",
    desktop:
      "Bureau, notifications de bureau, notifications du navigateur, alertes système",
    push: "Push, notifications push, notifications mobiles, alertes sur le téléphone",
    events: "Événements, événements de notification, quoi notifier",
    product_updates:
      "Nouveautés du produit, actualités, annonces, notes de version, nouveautés",
    special_offers:
      "Offres spéciales, offres, bons plans, réductions, promotions, marketing",
    quiet_hours:
      "Heures calmes, ne pas déranger, silence, planification, heures de silence",
    enable_quiet_hours:
      "Activer les heures calmes, ne pas déranger, silence, sourdine",
    referral_your_discount:
      "Votre réduction, réduction, réduction de parrainage, économies",
    affiliate_program:
      "Programme d'affiliation, affiliation, partenaire, commission, gagner",
    referral_claim_title:
      "Avez-vous été invité, code d'invitation, utiliser un parrainage, utiliser un code",
    send_referral_to_contacts:
      "Écrire à tous les contacts, envoyer aux contacts, inviter des contacts, partager le parrainage",
    referral_how_it_works:
      "Comment ça marche, fonctionnement du parrainage, aide au parrainage",
    referral_rewards: "Récompenses, bonus, stockage gratuit, gagner",
    referral_history:
      "Historique des parrainages, amis invités, parrainages précédents",
    account_recovery_title:
      "Récupération du compte, récupération, restaurer le compte, mot de passe oublié, méthodes de récupération",
    common_recover_data_title:
      "Récupérer les données, données verrouillées, déverrouiller les anciens e-mails",
    app_lock_pin:
      "Verrouillage de l'app par PIN, PIN, verrouillage de l'app, verrouiller l'app, code PIN, code d'accès",
    basics_section_title:
      "Notions de base, essentiels, mot de passe, sécurité du compte",
    duress_pin: "PIN de contrainte, PIN de panique, faux PIN, contrainte",
    security_keys:
      "Clés de sécurité, YubiKey, FIDO, WebAuthn, clé d'accès, passkey, clé matérielle",
    password:
      "Mot de passe, changer le mot de passe, réinitialiser le mot de passe, phrase secrète",
    browsers_and_devices:
      "Navigateurs et appareils, sessions, appareils, navigateurs, connecté, se déconnecter",
    trusted_2fa_title:
      "Appareils de confiance pour la 2FA, appareils de confiance, mémoriser l'appareil, ignorer la 2FA",
    authenticator_app:
      "Authentificateur 2FA, 2FA, double authentification, OTP, TOTP, application d'authentification, MFA",
    login_alerts_sessions_title:
      "Alertes de connexion et sessions, alertes de connexion, sessions",
    recent_sign_ins:
      "Connexions récentes, historique des connexions, dernières connexions",
    forward_secrecy:
      "Confidentialité persistante, forward secrecy, ratchet, rotation des clés, PFS",
    tracking_protection_title:
      "Protection contre le pistage, traqueur, pistage, pixel espion, confidentialité",
    images_section_title:
      "Images, images distantes, photos, charger les images",
    trusted_image_domains_label:
      "domaines approuvés, toujours charger les images, domaines autorisés, exceptions d'images",
    block_remote_images_label:
      "Bloquer les images distantes, images distantes, charger les images, images externes, bloquer les images",
    html_content_section_title:
      "Contenu HTML, HTML, contenu enrichi, styles, polices",
    error_reports_title:
      "Rapports d'erreur, rapports de plantage, télémétrie, diagnostics",
    vanguard_title:
      "Aster Vanguard, Vanguard, verrouillage, protection avancée",
    email_signature_title:
      "Signature d'e-mail, signature, formule de politesse, pied de page",
    show_badges_in_signature:
      "Afficher les badges dans les e-mails, badge, badge de signature, insigne",
    signature_placement:
      "Emplacement de la signature, position de la signature, au-dessus de la citation, sous la citation, emplacement",
    show_signature_separator:
      "Séparateur de signature, séparateur, tirets, ligne de signature, délimiteur",
    show_aster_branding:
      "Filigrane Aster Mail, filigrane, marque, envoyé avec Aster, pied de page",
    sound: "Son, audio, sonnerie, volume",
    storage_breakdown_title:
      "Ce qui occupe votre stockage, utilisation du stockage, ce qui prend de la place, répartition",
    storage_capacity_title: "Capacité, quota, limite de stockage, espace",
    desktop_bridge_upgrade_title:
      "Utilisez votre client de messagerie préféré, Bridge, client de messagerie, IMAP, SMTP, client de bureau",
    desktop_bridge_title:
      "Client de messagerie de bureau, Bridge, client de messagerie, IMAP, SMTP, client de bureau",
    updates: "Mises à jour, nouvelle version, mettre à jour l'app",
    updates_auto_label:
      "Rechercher automatiquement les mises à jour, mise à jour automatique, mises à jour automatiques, mettre à jour automatiquement",
    vacation_reply_title:
      "Réponse d'absence, réponse automatique, absent du bureau, message d'absence, répondeur automatique, vacances",
    build: "Build, version, numéro de build, publication",
    auth_privacy_policy:
      "Politique de confidentialité, politique des données, mentions légales, juridique",
    auth_terms_of_service:
      "Conditions d'utilisation, conditions, CGU, juridique",
    screener_title:
      "filtre d'expéditeurs, nouveaux expéditeurs, expéditeurs inconnus, premier e-mail",
    screener_hold:
      "retenir les e-mails, quarantaine, approuver des expéditeurs",
    screener_scope: "alias, adresses, quelles adresses",
    screener_undecided: "suppression automatique, expiration, nettoyage",
    screener_notify: "notification nouvel expéditeur, alerte",
    screener_bypass_title: "ignorer le filtre, de confiance, exceptions",
    screener_bypass_contacts: "carnet d'adresses, personnes connues",
    screener_bypass_sent_to: "e-mails envoyés, sortants",
    screener_bypass_replies: "réponse, conversation, fil",
    screener_bypass_allowlist: "liste blanche, expéditeurs sûrs",
    screener_decisions_title:
      "accepter, expéditeurs bloqués, changer de décision",
  },
  plan_pricing: {
    title: "Une seule formule pour tous les services Aster",
    subtitle:
      "Toutes les formules comprennent une messagerie et un agenda chiffrés de bout en bout, et chaque formule payante est assortie d'une garantie satisfait ou remboursé de 30 jours.",
    tabs_label: "Type de formule",
    tab_personal: "Aster Personnel",
    tab_family: "Aster Family",
    billing_label: "Période de facturation",
    monthly: "Mensuel",
    annual: "Annuel",
    save_note: "Jusqu'à {{ percent }} % d'économies en payant à l'année",
    most_popular: "Le plus choisi",
    free_no_card: "Gratuit pour toujours. Sans carte bancaire.",
    per_month_annual: "par mois, {{ amount }} facturés à l'année",
    per_month_monthly: "par mois, facturé mensuellement",
    save_per_year: "Vous économisez {{ amount }} par an",
    save_if_annual: "Économisez {{ amount }} en payant à l'année",
    cta_free: "Commencer gratuitement",
    cta_plan: "Obtenir {{ plan }}",
    card_guarantee: "Satisfait ou remboursé 30 jours",
    apps_label: "Applications incluses",
    list_first: "{{ plan }} comprend :",
    list_next: "Tout ce que comprend {{ plan }}, plus :",
    up_to: "Jusqu'à {{ number }}",
    unlimited: "Illimité",
    storage: "de stockage chiffré",
    shared_storage: "de stockage partagé",
    accounts: "comptes séparés",
    alias_one: "alias e-mail",
    aliases: "alias e-mail",
    domain_one: "domaine personnalisé",
    domains: "domaines personnalisés",
    external_account_one: "compte e-mail connecté",
    external_accounts: "comptes e-mail connectés",
    folders: "dossiers, étiquettes et règles de messagerie",
    attachments: "de pièces jointes",
    calendar_one_booking: "agendas et 1 page de réservation",
    calendar_bookings: "agendas et {{ booking }} pages de réservation",
    privacy: "Chiffrement de bout en bout et blocage des traqueurs",
    bridge: "Vos e-mails Aster dans d'autres applications",
    vanguard: "Verrouillage Aster Vanguard et mode Lockdown",
    display_address: "Domaine ou alias comme adresse principale",
    family_aliases: "Alias familiaux partagés",
    notes_line:
      "Les prix sont en dollars américains. Votre première formule payante est assortie d'une garantie satisfait ou remboursé de 30 jours, et vous pouvez résilier à tout moment.",
    compare_all: "Comparer toutes les fonctionnalités",
    discounts_line:
      "Les étudiants et les journalistes bénéficient de 30 % de réduction sur Star, Nova et Supernova pendant 12 mois après vérification.",
    discounts_link: "Voir si vous y avez droit",
    shared_line:
      "Pour partager une formule, choisissez Duo pour deux personnes ou Family jusqu'à six.",
    shared_link: "Comparer Duo et Family",
  },
};
