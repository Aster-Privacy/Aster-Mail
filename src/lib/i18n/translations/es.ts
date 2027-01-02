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
export const es = {
  common: {
    safety_number_compare: "Comparar números de seguridad",
    safety_number_section_title: "Cifrado",
    safety_number: "Número de seguridad",
    safety_number_not_verified: "Sin verificar",
    safety_number_verified: "Verificado",
    safety_number_status_changed: "Cambiado",
    safety_number_changed: "El número de seguridad cambió",
    safety_number_description:
      "Para asegurarte de que solo {{name}} pueda leer tu correo cifrado, compara estos números con los que ve {{name}} en su dispositivo, en persona o en una llamada.",
    safety_number_changed_description:
      "Las claves de cifrado de {{name}} cambiaron. Tu correo sigue cifrado. Para asegurarte de que nadie más tenga las claves de {{name}}, vuelve a comparar los números de seguridad.",
    safety_number_unavailable:
      "El número de seguridad no está disponible ahora. Inténtalo más tarde.",
    safety_number_copy: "Copiar número",
    safety_number_mark_verified: "Marcar como verificado",
    safety_number_clear: "Quitar verificación",
    safety_number_record_unreadable:
      "La verificación guardada de este contacto no se puede leer en este dispositivo. Quítala y vuelve a comparar el número de seguridad.",
    safety_number_save_failed:
      "No se guardó la verificación. Inténtalo de nuevo.",
    safety_number_check_again: "Comprobar de nuevo",
    safety_number_unchecked_description:
      "Aster no puede confirmar la clave de cifrado de {{name}} a partir de tu comprobación anterior. Para que {{name}} siga como verificado, compara de nuevo los números de seguridad.",
    safety_number_unchecked_send_title:
      "¿Comparar primero los números de seguridad?",
    safety_number_unchecked_send_description:
      "Aster no puede confirmar la clave de cifrado de {{name}} a partir de tu comprobación anterior. Si envías este mensaje sin comparar, {{name}} queda sin verificar y Aster volverá a preguntar la próxima vez.",
    safety_number_send_once: "Enviar este mensaje",
    safety_number_unbound_remove:
      "Aster no puede asociar la clave de cifrado actual de {{name}} con su cuenta, así que no puedes verificarla. Para que no se te vuelva a pedir que compares, quita la verificación.",
    safety_number_unbound:
      "Aún no puedes verificar este número de seguridad porque las claves de cifrado de este contacto no coinciden con su cuenta. Envíale un mensaje y vuelve a intentarlo.",
    couldnt_load: "No se pudo cargar.",
    try_again_action: "Reintentar",
    merge_primary_label: "Principal",
    merge_make_primary: "Hacer principal",
    merge_primary_description:
      "El contacto principal conserva sus datos y recibe todas las direcciones de correo. Los demás contactos pasan a la papelera.",
    add_group: "Añadir grupo",
    add_new_group: "Nuevo grupo",
    add_to_group: "Añadir al grupo",
    added_to_group: "Añadido al grupo",
    bulk_create_hint:
      "Añade un contacto por línea. Para guardar una dirección de correo con un nombre, escribe la dirección entre corchetes angulares.",
    bulk_create_placeholder: "Ada Lovelace <ada@example.com>",
    bulk_create_ready: "{{count}} listos para crear",
    change_history: "Historial de cambios",
    change_photo: "Cambiar foto",
    checking_for_keys: "Buscando claves…",
    clear_selection: "Borrar selección",
    compose_to_selection: "Escribir a los seleccionados",
    contact_change_undone: "Cambio deshecho",
    contact_moved_to_trash: "Contacto movido a la papelera",
    contact_restored: "Contacto restaurado",
    contacts_created: "{{count}} contactos creados",
    contacts_created_one: "{{count}} contacto creado",
    contacts_exported: "Contactos exportados",
    contacts_merged: "Contactos combinados",
    contacts_moved_to_trash: "Contactos movidos a la papelera",
    contacts_updated_stat: "Actualizados",
    create_contact: "Crear contacto",
    create_multiple_contacts: "Crear varios contactos",
    delete_contacts: "Eliminar contactos",
    delete_group: "Eliminar grupo",
    deselect_contact: "Anular la selección del contacto",
    discard: "Descartar",
    duplicates_found: "Duplicados encontrados",
    email_group: "Escribir al grupo",
    export_selection_vcf: "Exportar como vCard",
    failed_to_add_to_group: "No se pudo añadir el contacto al grupo.",
    failed_to_delete_group: "No se pudo eliminar el grupo.",
    failed_to_load_groups: "No se pudieron cargar tus grupos.",
    failed_to_move_to_trash: "No se pudo mover el contacto a la papelera.",
    failed_to_remove_from_group: "No se pudo quitar el contacto del grupo.",
    frequent_contacts: "Frecuentes",
    frequent_contacts_hint:
      "Aquí aparecen los contactos a los que escribes más a menudo.",
    group_contact_count: "{{count}} contactos",
    group_contact_count_one: "{{count}} contacto",
    group_member_count: "{{count}} miembros",
    group_member_count_one: "{{count}} miembro",
    group_created: "Grupo creado",
    group_deleted: "Grupo eliminado",
    open_group_label: "Abrir el grupo {{name}}, {{count}}",
    add_members: "Añadir miembros",
    add_members_count: "Añadir {{count}}",
    add_members_title: "Añadir miembros a {{name}}",
    add_members_none_left: "Todos los contactos ya están en este grupo.",
    edit_group: "Editar grupo",
    group_empty_add_hint:
      "Para añadir contactos a este grupo, elige Añadir miembros.",
    group_members_label: "Miembros de {{name}}",
    group_empty_title: "No hay contactos en este grupo",
    group_name: "Nombre del grupo",
    groups: "Grupos",
    import_add_to_group: "Añadir los contactos importados a un grupo",
    import_clear_all: "Borrar todo",
    import_no_group: "Sin grupo",
    import_search_placeholder: "Buscar contactos para importar",
    import_select_all: "Seleccionar todo",
    import_selected_count: "{{selected}} de {{total}} seleccionados",
    manage_contacts: "Gestionar contactos",
    merge: "Combinar",
    merge_and_fix: "Combinar y corregir",
    merge_keeps_this: "Conservado",
    merged_contact_preview: "Contacto combinado",
    no_contact_changes: "Todavía no hay cambios",
    no_contacts_in_trash: "La papelera está vacía",
    no_duplicates_found: "No hay duplicados que corregir",
    no_email: "Sin dirección de correo",
    no_frequent_contacts: "Todavía no hay contactos frecuentes",
    no_groups_match: "Ningún grupo coincide con tu búsqueda",
    no_groups_yet: "Todavía no hay grupos",
    no_other_contacts: "No hay otros contactos",
    no_published_key: "Sin clave publicada",
    security_center: "Centro de seguridad",
    open_contacts: "Abrir Contactos",
    other_contacts: "Otros",
    other_contacts_hint:
      "Aquí aparecen las direcciones guardadas desde tu correo que todavía no tienen nombre.",
    print_contacts: "Imprimir contactos",
    remove_from_group: "Quitar del grupo",
    removed_from_group: "Quitado del grupo",
    review_duplicates: "Revisar duplicados",
    review: "Revisar",
    add_to_favorites: "Añadir a favoritos",
    remove_from_favorites: "Quitar de favoritos",
    duplicates_found_hint:
      "Combínalos para que cada persona tenga un solo contacto.",
    search_groups: "Buscar grupos",
    select_contact: "Seleccionar contacto",
    share_contact: "Compartir contacto",
    some_contacts_not_created: "No se pudieron crear algunos contactos.",
    trash_days_left: "Quedan {{count}} días",
    trash_days_left_one: "Queda {{count}} día",
    delete_folder_account_password: "Contraseña de la cuenta",
    delete_folder_step_up_hint:
      "Esta carpeta está protegida con contraseña. Introduce la contraseña de tu cuenta para eliminarla.",
    delete_folder_totp_code: "Código de verificación en dos pasos",
    delete_folder_purge_option:
      "Destruir de forma permanente el correo que contiene",
    delete_folder_purge_warning:
      "El correo purgado se destruye en todos los dispositivos y no se puede recuperar.",
    delete_folder_purge_acknowledge:
      "Entiendo que este correo no se puede recuperar.",
    delete_folder_purged_items:
      "Carpeta eliminada y {count} mensajes destruidos de forma permanente.",
    delete_folder_purged_items_one:
      "Carpeta eliminada y {count} mensaje destruido de forma permanente.",
    delete_folder_deleted_no_purge:
      "Carpeta eliminada. El correo que contenía permanece en tu cuenta.",
    delete_folder_password_required: "Introduce la contraseña de tu cuenta.",
    delete_folder_totp_required:
      "Introduce el código de verificación en dos pasos.",
    mail_key_upgrade_title: "Actualizando tu correo guardado",
    mail_key_upgrade_running:
      "Aster Mail está volviendo a cifrar tus mensajes guardados con tus claves actuales. Mantén esta ventana abierta hasta que termine.",
    mail_key_upgrade_progress: "{count} mensajes revisados",
    mail_key_upgrade_progress_one: "{count} mensaje revisado",
    mail_key_upgrade_failed:
      "Aster Mail no pudo terminar de actualizar tus mensajes guardados. Tu correo no ha cambiado. Comprueba tu conexión e inténtalo de nuevo.",
    mail_key_upgrade_retry: "Reintentar",
    mail_key_upgrade_done_title: "Algunos mensajes antiguos no se pueden abrir",
    mail_key_upgrade_skipped:
      "No se pudieron actualizar {count} mensajes todavía.",
    mail_key_upgrade_skipped_one:
      "No se pudo actualizar {count} mensaje todavía.",
    mail_key_upgrade_unreadable:
      "Tus claves actuales no pueden abrir {count} mensajes antiguos. El resto de tu correo funciona como siempre y no se ha eliminado nada. Para abrir estos mensajes, recupera tus datos con un código de recuperación, una contraseña anterior o un archivo de clave.",
    mail_key_upgrade_unreadable_one:
      "Tus claves actuales no pueden abrir {count} mensaje antiguo. El resto de tu correo funciona como siempre y no se ha eliminado nada. Para abrir este mensaje, recupera tus datos con un código de recuperación, una contraseña anterior o un archivo de clave.",
    mail_key_upgrade_unreadable_info_title:
      "Por qué algunos mensajes están bloqueados",
    mail_key_upgrade_unreadable_info:
      "Aster Mail cifra tu correo con claves que pertenecen a tu cuenta. Después de cambiar la contraseña o recuperar la cuenta, los mensajes antiguos pueden seguir necesitando una clave anterior. Al recuperar tus datos, esa clave se vuelve a añadir. Si puedes abrir todos tus mensajes, puedes cerrar esta ventana.",
    delete_folder_verification_failed:
      "Comprueba tu contraseña y el código, y vuelve a intentarlo.",
    qr_code: "Código QR",
    profile_picture_removed: "Foto de perfil eliminada",
    failed_remove_profile_picture:
      "No se pudo quitar tu foto de perfil. Inténtalo de nuevo.",
    remove_photo: "Eliminar foto",
    profile_picture_title: "Cambiar foto de perfil",
    profile_picture_gallery: "Elegir de la galería",
    profile_picture_gallery_hint: "Elige uno de los fondos de Aster",
    profile_picture_upload: "Subir desde el dispositivo",
    profile_picture_upload_hint: "JPEG, PNG o WebP, hasta 5 MB",
    profile_picture_gallery_failed:
      "No se cargó la galería. Comprueba tu conexión y vuelve a intentarlo.",
    profile_picture_categories: "Categorías de la galería",
    profile_picture_cat_all: "Todo",
    profile_picture_cat_space: "Espacio",
    profile_picture_cat_night_sky: "Cielo nocturno",
    profile_picture_cat_water: "Agua",
    profile_picture_cat_planets: "Planetas",
    profile_picture_cat_landscapes: "Paisajes",
    profile_picture_cat_forest: "Bosque",
    profile_picture_cat_cities: "Ciudades",
    profile_picture_cat_aurora: "Aurora",
    profile_picture_cat_mountains: "Montañas",
    profile_picture_cat_ocean: "Océano",
    profile_picture_cat_desert: "Desierto",
    profile_picture_credit: "Foto: {{credit}}. Recortada y redimensionada.",
    toggle_alias: "Activar o desactivar este alias",
    enter_passphrase: "Introduce tu frase de contraseña",
    app_name: "Aster Mail",
    loading_stuck: "Esto está tardando más de lo habitual",
    boot_failed_title: "No se pudo cargar Aster Mail",
    boot_failed_text: "Comprueba tu conexión y vuelve a intentarlo.",
    boot_clear_cache: "Borrar caché y recargar",
    reload_page: "Recargar",
    loading: "Cargando...",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    edit: "Editar",
    create: "Crear",
    search: "Buscar",
    close: "Cerrar",
    confirm: "Confirmar",
    contact_support: "Contactar con soporte",
    back: "Atrás",
    next: "Siguiente",
    previous: "Anterior",
    done: "Listo",
    yes: "Sí",
    no: "No",
    ok: "OK",
    retry: "Reintentar",
    refresh: "Actualizar",
    copy: "Copiar",
    copied: "Copiado",
    inactive: "Inactivo",
    download: "Descargar",
    upload: "Subir",
    unsupported_image_type:
      "Este tipo de archivo no es compatible. Guarda la imagen como PNG, JPEG, WebP o GIF e inténtalo de nuevo.",
    csv_too_large:
      "Este CSV tiene más de 10.000 filas. Para importarlas todas, divídelo en archivos más pequeños e importa cada uno.",
    export: "Exportar",
    import: "Importar",
    select_all: "Seleccionar todo",
    deselect_all: "Deseleccionar todo",
    no_results: "No se encontraron resultados",
    show_more: "Mostrar más",
    show_less: "Mostrar menos",
    contacts: "Contactos",
    send_feedback_to_aster: "Enviar comentarios a Aster",
    folders: "Carpetas",
    add_to_folders: "Añadir a carpetas",
    more: "Más",
    less: "Menos",
    mail: "Correo",
    labels: "Etiquetas",
    no_folders_yet: "Aún no hay carpetas",
    no_labels_yet: "Aún no hay etiquetas",
    label_unable_to_decrypt: "No se puede descifrar",
    aliases: "Alias",
    no_aliases_yet: "Aún no hay alias",
    storage_used: "Almacenamiento usado",
    storage_under_one_percent: "<1 %",
    upgrade: "Mejorar plan",
    of: "de",
    page: "Página",
    aster_mail: "Aster Mail",
    aster_domains: "Aster Domains",
    aster_apps: "Apps de Aster",
    app_name_mail: "Correo",
    app_name_calendar: "Calendario",
    app_current_tip: "{{app}} (Actual)",
    app_description_mail: "Correo con cifrado de extremo a extremo",
    app_you_are_here: "Estás aquí",
    app_description_calendar: "Calendario con cifrado de extremo a extremo",
    app_description_domains: "Buy and manage your domains",
    aster_account: "Mi cuenta de Aster",
    signs_in_as: "Dirección de Aster: {{email}}",
    workspace_title: "Espacio de trabajo de {{name}} | Aster Mail",
    create_folder: "Crear carpeta",
    create_label: "Crear etiqueta",
    more_folders: "{{count}} carpetas más",
    more_labels: "{{count}} etiquetas más",
    saved: "Guardado",
    settings_not_saved: "No guardado",
    saving: "Guardando...",
    searching: "Buscando...",
    update: "Actualizar",
    add: "Añadir",
    resend: "Reenviar",
    verified: "Verificado",
    not_verified: "No verificado",
    reset_all_settings: "Restablecer toda la configuración",
    restore_defaults_description:
      "Restaurar todas las preferencias a sus valores predeterminados",
    reset_confirm_message:
      "¿Restablecer toda la configuración? Esto restaura todas tus preferencias a sus valores predeterminados.",
    all_settings_reset:
      "Toda la configuración restablecida a valores predeterminados",
    delete_account: "Eliminar cuenta",
    erase_all_data: "Borrar todo tu contenido y datos permanentemente",
    display_name_visible: "El nombre que otros en tu espacio de trabajo verán",
    inactivity_window: "Periodo de inactividad",
    inactivity_window_description:
      "Las cuentas gratuitas inactivas durante esta cantidad de meses se eliminarán de forma permanente. Los avisos se envían a tu bandeja de Aster y a tu correo de recuperación.",
    inactivity_window_info_title: "Cómo funciona la política de inactividad",
    inactivity_window_info_description:
      "Si tu cuenta no tiene actividad durante el periodo que elijas, se elimina de forma permanente junto con todos tus datos. La actividad incluye iniciar sesión desde cualquier cliente: web, escritorio, móvil o Bridge. Recibirás correos de aviso tras {{first}}, {{second}} y {{final}} de inactividad, enviados tanto a tu bandeja de entrada de Aster como a tu correo de recuperación. Los suscriptores de pago están exentos de esta política.",
    inactivity_window_step_up_description:
      "Por seguridad, confirma tu contraseña para cambiar el periodo de inactividad.",
    inactivity_window_months: "{{n}} meses",
    inactivity_window_saved: "Periodo de inactividad actualizado",
    recovery_email: "Correo de recuperación",
    recovery_email_description:
      "Este es el correo usado para recuperar tu cuenta",
    recovery_email_modal_description:
      "Este correo se usará para recuperar tu cuenta si pierdes acceso.",
    recovery_email_readable_notice:
      "Para enviar mensajes de verificación y de restablecimiento de contraseña a esta dirección, Aster Mail guarda una copia legible de ella en el servidor.",
    enter_recovery_email: "Ingresa el correo de recuperación",
    enter_valid_email: "Ingresa un correo válido",
    failed_to_save:
      "Tus cambios no se guardaron. Revisa tu conexión e inténtalo de nuevo. La versión anterior sigue ahí.",
    verification_sent:
      "Correo de verificación enviado a {{email}}. Revisa tu bandeja de entrada y haz clic en el enlace para verificar.",
    verification_email_sent: "Correo de verificación enviado",
    failed_verification_email:
      "No se pudo enviar el correo de verificación. Inténtalo de nuevo en un momento. Tu cuenta no ha cambiado.",
    profile_picture_updated: "Foto de perfil actualizada",
    failed_save_profile_picture:
      "Tu nueva foto de perfil no se guardó. Inténtalo de nuevo. Se sigue mostrando la foto anterior.",
    failed_upload_image: "Inténtalo de nuevo.",
    valid_image_error:
      "Este archivo no es una imagen compatible. Usa un archivo JPEG, PNG o WebP.",
    image_size_error:
      "Esta imagen supera el límite de 5 MB. Usa una imagen más pequeña o comprimida.",
    recovery_conflict:
      "Esta dirección ya protege el máximo de 20 cuentas de Aster. Usa otra dirección.",
    copied_to_clipboard: "Copiado al portapapeles",
    address_copied_to_clipboard: "Dirección copiada al portapapeles",
    offline: "Sin conexión",
    offline_features_limited:
      "Estás sin conexión ahora mismo. Algunas funciones no estarán disponibles hasta que vuelvas a conectarte.",
    back_online: "De vuelta en línea",
    dont_ask_again: "No preguntar de nuevo",
    enable: "Habilitar",
    test: "Probar",
    preview: "Vista previa",
    general: "General",
    name: "Nombre",
    description: "Descripción",
    color: "Color",
    rename: "Renombrar",
    remove: "Eliminar",
    apply: "Aplicar",
    manage: "Gestionar",
    undo: "Deshacer",
    undo_all: "Deshacer las {count}",
    send_now: "Enviar ahora",
    create_subfolder: "Crear subcarpeta",
    mute_notifications: "Silenciar notificaciones",
    unmute_notifications: "Activar notificaciones",
    notifications_muted: "Notificaciones silenciadas",
    remove_lock: "Quitar bloqueo",
    lock: "Bloquear",
    folder_password_settings: "Ajustes de contraseña",
    lock_all_folders: "Bloquear todas las carpetas protegidas",
    lock_all_folders_description:
      "Bloquea todas las carpetas protegidas que están desbloqueadas",
    folder_locked_notice: "Carpeta bloqueada",
    folders_locked_notice: "Carpetas protegidas bloqueadas",
    change_color: "Cambiar color",
    change_icon: "Cambiar icono",
    more_information: "Más información",
    delete_folder: "Eliminar carpeta",
    edit_reschedule: "Editar y reprogramar",
    reschedule: "Reprogramar",
    send_time_updated: "Hora de envío actualizada",
    cancel_scheduled: "Cancelar programado",
    unlock_folder: "Desbloquear carpeta",
    lock_folder: "Bloquear carpeta",
    extra_protection_layer: "Contraseña de carpeta",
    lock_folder_description:
      "Necesitarás esta contraseña para abrir la carpeta. Su correo mantiene el mismo cifrado que el resto de tu correo.",
    unlock_folder_description:
      "Esto quita la contraseña de la carpeta. El correo que contiene mantiene el mismo cifrado.",
    lock_extra_security:
      "Puedes quitar la contraseña en cualquier momento.",
    rename_folder: "Renombrar carpeta",
    rename_folder_description: "Introduce un nuevo nombre para esta carpeta",
    folder_name: "Nombre de la carpeta",
    move_folder: "Mover carpeta",
    move_folder_description: "Elige una nueva carpeta principal",
    select_parent_folder: "Seleccionar carpeta principal",
    top_level_no_parent: "Nivel superior (sin padre)",
    parent_folder: "Carpeta principal",
    create_sublabel: "Crear subetiqueta",
    move_label: "Mover etiqueta",
    move_label_description:
      "Elige una nueva etiqueta principal para esta etiqueta",
    select_parent_label: "Seleccionar etiqueta principal",
    parent_label: "Etiqueta principal",
    no_parent_label: "Nivel superior (sin etiqueta principal)",
    failed_to_move_label: "Esta etiqueta no se movió. Inténtalo de nuevo.",
    label_delete_keeps_sublabels:
      "Las subetiquetas no se eliminan. Suben un nivel.",
    move_up: "Subir",
    hide_from_sidebar: "Ocultar de la barra lateral",
    show_in_sidebar: "Mostrar en la barra lateral",
    hidden_from_sidebar: "Oculto en la barra lateral",
    alias_hidden_from_sidebar_toast: "Alias ocultado de la barra lateral",
    alias_shown_in_sidebar_toast: "Alias visible en la barra lateral",
    aliases_all_hidden_from_sidebar:
      "Todos tus alias están ocultos en la barra lateral.",
    labels_sorted_a_to_z: "Etiquetas ordenadas de la A a la Z",
    move_down: "Bajar",
    sort_a_to_z: "Ordenar de la A a la Z",
    folders_sorted_a_to_z: "Carpetas ordenadas de la A a la Z",
    move_to: "Mover a",
    change_folder_color: "Cambiar color de la carpeta",
    select_a_color: "Selecciona un color",
    delete_folder_warning:
      "Esto elimina la carpeta. No puedes deshacerlo. Los correos que contiene permanecen en tu cuenta, pero ya no están archivados en esta carpeta.",
    delete_folder_subfolders: " Las subcarpetas se moverán al nivel superior.",
    delete_folder_confirm: "¿Seguro que quieres eliminar la carpeta",
    collapse_all: "Contraer todo",
    expand_all: "Expandir todo",
    unsubscribed_successfully: "Cancelación de suscripción completada",
    unsubscribe_error_manual:
      "No se pudo cancelar la suscripción por ti. Para darte de baja en el sitio del remitente, selecciona Abrir enlace.",
    one_click_unsubscribe_available:
      "Cancelación de suscripción en un clic disponible",
    email_unsubscribe_available: "Cancelación por correo disponible",
    unsubscribe_link_available: "Enlace de cancelación disponible",
    folder_name_too_long:
      "Los nombres de carpeta tienen un máximo de {{max}} caracteres. Usa un nombre más corto.",
    folder_already_exists:
      "Ya tienes una carpeta con este nombre. Elige otro nombre.",
    label_name_too_long:
      "Los nombres de etiqueta tienen un máximo de {{max}} caracteres. Usa un nombre más corto.",
    label_already_exists:
      "Ya tienes una etiqueta con este nombre. Elige otro nombre.",
    saved_at_time: "Guardado a las {{ time }}",
    saved_on_date: "Guardado {{ date }}",
    now: "Ahora",
    new_message: "Nuevo mensaje",
    expand: "Expandir",
    collapse: "Contraer",
    minimize: "Minimizar",
    fullscreen: "Pantalla completa",
    exit_fullscreen: "Salir de pantalla completa",
    delete_draft: "Eliminar borrador",
    remove_formatting: "Eliminar formato",
    remove_formatting_warning:
      "Cambiar a texto sin formato elimina todo el formato de este borrador y no podrás restaurarlo. Tus otros borradores no se ven afectados.",
    seconds: "segundos",
    password_protected: "Protegido con contraseña",
    open_menu: "Abrir menú",
    collapse_sidebar: "Contraer barra lateral",
    expand_sidebar: "Expandir barra lateral",
    close_menu: "Cerrar menú",
    keyboard_shortcuts: "Atajos de teclado",
    skip_to_content: "Saltar al contenido principal",
    main_navigation: "Navegación principal",
    enable_shortcuts: "Habilitar atajos",
    shortcuts_disabled_message:
      "Los atajos de teclado están desactivados. Para usarlos, actívalos en Configuración > Accesibilidad.",
    navigation: "Navegación",
    actions: "Acciones",
    global: "Global",
    search_emojis: "Buscar emojis...",
    skin_tone: "Tono de piel",
    skin_tone_default: "Predeterminado",
    skin_tone_light: "Claro",
    skin_tone_medium_light: "Claro medio",
    skin_tone_medium: "Medio",
    skin_tone_medium_dark: "Oscuro medio",
    skin_tone_dark: "Oscuro",
    wrap: "Ajustar",
    unwrap: "Desajustar",
    source_copied_to_clipboard: "Fuente copiada al portapapeles",
    phone: "Teléfono",
    company: "Empresa",
    street: "Calle",
    city: "Ciudad",
    state: "Estado",
    country: "País",
    birthday: "Cumpleaños",
    birthday_month: "Mes",
    birthday_day: "Día",
    birthday_year_optional: "Año (opcional)",
    notes: "Notas",
    hide_notes: "Ocultar notas",
    sender_note_load_failed: "Tu nota no se cargó.",
    sender_note_save_failed: "Tu nota no se guardó.",
    favorite: "Favorito",
    favorited: "Marcado como favorito",
    added_to_favorites: "Añadido a favoritos",
    removed_from_favorites: "Eliminado de favoritos",
    favorites: "Favoritos",
    has_email: "Tiene correo",
    has_phone: "Tiene teléfono",
    has_company: "Tiene empresa",
    recently_added: "Añadidos recientemente",
    sort: "Ordenar",
    delete_contact: "Eliminar contacto",
    delete_selected_contacts: "Eliminar contactos seleccionados",
    search_contacts: "Buscar contactos...",
    later_today: "Más tarde hoy",
    tomorrow: "Mañana",
    this_weekend: "Este fin de semana",
    next_week: "La próxima semana",
    next_month: "El próximo mes",
    tomorrow_morning: "Mañana por la mañana",
    in_one_hour: "En una hora",
    tonight: "Esta noche",
    tomorrow_afternoon: "Mañana por la tarde",
    monday_morning: "Lunes por la mañana",
    search_senders: "Buscar remitentes...",
    no_senders_found: "No se encontraron remitentes",
    no_emails_to_process: "No hay correos para procesar",
    archive_emails_from_sender: "Archivar correos del remitente",
    delete_emails_from_sender: "Eliminar correos del remitente",
    move_emails_from_sender: "Mover correos del remitente",
    compose_new_email: "Redactar nuevo correo",
    refresh_inbox: "Actualizar bandeja de entrada",
    inbox_refreshed: "Bandeja de entrada actualizada",
    upgrade_plan: "Mejorar plan",
    alias_limit_reached: "Límite de alias alcanzado",
    delete_alias: "Eliminar alias",
    delete_domain: "Eliminar dominio",
    delete_address: "Eliminar dirección",
    copy_address: "Copiar dirección",
    copy_value: "Copiar valor",
    enter_password_prompt: "Ingresa la contraseña",
    two_fa_code_placeholder: "Código 2FA de 6 dígitos",
    export_private_key: "Exportar clave privada",
    regenerate_recovery_codes: "Regenerar códigos de recuperación",
    search_index: "Índice de búsqueda",
    deleting: "Eliminando...",
    search_forwarding_rules: "Buscar reglas de reenvío...",
    search_allowlist: "Buscar lista de permitidos...",
    search_blocked_senders: "Buscar remitentes bloqueados...",
    enter_email_to_block: "Ingresa la dirección de correo a bloquear...",
    am: "a. m.",
    pm: "p. m.",
    twitter: "Twitter",
    verifying: "Verificando...",
    continue: "Continuar",
    processing: "Procesando...",
    action_cannot_be_undone: "Esto no se puede deshacer.",
    discard_changes_title: "¿Descartar los cambios?",
    discard_changes_message:
      "Los cambios no se han guardado. Si cierras ahora, los pierdes.",
    select_placeholder: "Seleccionar...",
    processing_count: "Procesando {{completed}} de {{total}}...",
    add_to_contacts: "Añadir a contactos",
    work: "Trabajo",
    personal: "Personal",
    family: "Familia",
    other: "Otro",
    basic: "Básico",
    details: "Detalles",
    address: "Dirección",
    social: "Social",
    photo: "Foto",
    files: "Archivos",
    fields: "Campos",
    first_name: "Nombre",
    last_name: "Apellido",
    email: "Correo electrónico",
    job_title: "Cargo",
    postal_code: "Código postal",
    website: "Sitio web",
    first_name_placeholder: "Juan",
    last_name_placeholder: "Pérez",
    middle_name: "Segundo nombre",
    title: "Título",
    name_suffix: "Sufijo del nombre",
    phonetic_first_name: "Nombre fonético",
    phonetic_middle_name: "Segundo nombre fonético",
    phonetic_last_name: "Apellido fonético",
    nickname: "Apodo",
    role: "Función",
    department: "Departamento",
    comment: "Comentario",
    pronouns: "Pronombres",
    dates: "Fechas",
    related_people: "Personas relacionadas",
    related_person: "Persona relacionada",
    event: "Evento",
    instant_messenger: "Mensajería instantánea",
    social_networks: "Redes sociales",
    websites: "Sitios web",
    instant_messengers: "Mensajería instantánea",
    add_more: "Añadir otro",
    hide: "Ocultar",
    username: "Nombre de usuario",
    identity: "Identidad",
    communication: "Comunicación",
    web_security: "Web y seguridad",
    type_home: "Casa",
    type_work: "Trabajo",
    type_other: "Otro",
    type_personal: "Personal",
    type_custom: "Personalizado",
    custom_label: "Etiqueta",
    share_as_text: "Compartir como texto",
    share_as_vcard: "Compartir como vCard",
    importing_progress: "Importando {{current}} de {{total}}",
    entry_type: "Tipo",
    add_address: "Añadir dirección",
    type_mobile: "Móvil",
    type_fax: "Fax",
    type_pager: "Buscapersonas",
    type_anniversary: "Aniversario",
    type_graduation: "Graduación",
    type_wedding: "Boda",
    type_assistant: "Asistente",
    type_manager: "Responsable",
    type_spouse: "Cónyuge",
    type_partner: "Pareja",
    type_child: "Hijo/a",
    type_parent: "Padre/Madre",
    type_sibling: "Hermano/a",
    type_friend: "Amigo/a",
    type_relative: "Familiar",
    type_mother: "Madre",
    type_father: "Padre",
    type_brother: "Hermano",
    type_sister: "Hermana",
    relations: "Relaciones",
    add_relation: "Añadir relación",
    remove_relation: "Quitar relación",
    relation_type: "Tipo de relación",
    social_link_placeholder: "Enlace o nombre de usuario",
    type_twitter: "X (Twitter)",
    type_linkedin: "LinkedIn",
    type_github: "GitHub",
    type_instagram: "Instagram",
    type_facebook: "Facebook",
    type_mastodon: "Mastodon",
    type_bluesky: "Bluesky",
    type_private: "Privado",
    type_blog: "Blog",
    type_signal: "Signal",
    type_matrix: "Matrix",
    type_telegram: "Telegram",
    type_whatsapp: "WhatsApp",
    type_xmpp: "XMPP",
    email_placeholder: "correo@ejemplo.com",
    phone_placeholder: "+34 612 345 678",
    company_placeholder: "Acme S.A.",
    job_title_placeholder: "Ingeniero de Software",
    notes_placeholder: "Añadir notas sobre este contacto...",
    address_placeholder: "Calle Principal 123",
    city_placeholder: "Madrid",
    state_placeholder: "Madrid",
    postal_code_placeholder: "28001",
    country_placeholder: "España",
    website_placeholder: "https://ejemplo.com",
    delete_contact_confirmation:
      "¿Eliminar a {{name}}? Esta acción no se puede deshacer.",
    delete_contacts_confirmation:
      "¿Estás seguro de que quieres eliminar {{count}} contacto(s)? Esta acción no se puede deshacer.",
    add_new_field_type: "Añadir nuevo tipo de campo",
    field_name_placeholder: "Nombre del campo...",
    skip: "Omitir",
    password_strength_weak: "Débil",
    password_strength_fair: "Regular",
    password_strength_strong: "Fuerte",
    password_strength_very_secure: "Muy segura",
    password_strength_very_secure_tip:
      "Your password is long and unique enough to resist guessing.",
    selected: "seleccionado(s)",
    are_you_sure: "¿Estás seguro?",
    go_back: "Volver",
    continue_anyway: "Continuar de todos modos",
    set_as_default: "Establecer como predeterminado",
    billing_alert_body: "Tu pago no se completó. El acceso se limitará pronto.",
    billing_alert_body_days:
      "Tu pago no se completó. El acceso se limitará en {{days}} días.",
    billing_alert_action: "Pagar",
    billing_confirm_body:
      "Tu banco necesita que apruebes tu próximo pago. Apruébalo para mantener tu plan activo.",
    billing_confirm_action: "Aprobar pago",
    dismiss: "Descartar",
    web_sandbox_off_title:
      "El contenido web se ejecuta sin el aislamiento del sistema",
    web_sandbox_off_body:
      "En este equipo, Aster Mail no puede iniciar el aislamiento de bubblewrap, así que el contenido web se ejecuta sin él. Para volver a activarlo, instala el paquete bubblewrap, permite los espacios de nombres de usuario sin privilegios y reinicia Aster Mail.",
    load_content: "Cargar",
    open_link: "Abrir enlace",
    zoom_in: "Acercar",
    zoom_out: "Alejar",
    zoom_to_fit: "Ajustar a la ventana",
    no_icon: "Sin icono",
    icon_group_essentials: "Esenciales",
    icon_group_mail: "Correo",
    icon_group_money: "Dinero",
    icon_group_work: "Trabajo",
    icon_group_school: "Escuela",
    color_red: "Rojo",
    color_orange: "Naranja",
    color_amber: "Ámbar",
    color_yellow: "Amarillo",
    color_lime: "Lima",
    color_green: "Verde",
    color_emerald: "Esmeralda",
    color_teal: "Verde azulado",
    color_cyan: "Cian",
    color_sky: "Celeste",
    color_blue: "Azul",
    color_indigo: "Índigo",
    color_violet: "Violeta",
    color_purple: "Púrpura",
    color_fuchsia: "Fucsia",
    color_pink: "Rosa",
    color_rose: "Rosa antiguo",
    color_custom: "Color personalizado",
    color_brightness: "Brillo",
    color_hex: "Color hexadecimal",
    color_hex_invalid: "Introduce un color hexadecimal como #3b82f6",
    tag_icon_tag: "Etiqueta",
    tag_icon_folder: "Carpeta",
    tag_icon_star: "Estrella",
    tag_icon_bookmark: "Marcador",
    tag_icon_flag: "Bandera",
    tag_icon_check: "Marca de verificación",
    tag_icon_bell: "Campana",
    tag_icon_heart: "Corazón",
    tag_icon_sparkles: "Destellos",
    tag_icon_fire: "Fuego",
    tag_icon_bolt: "Rayo",
    tag_icon_clock: "Reloj",
    tag_icon_info: "Información",
    tag_icon_warning: "Advertencia",
    tag_icon_envelope: "Sobre",
    tag_icon_at: "Arroba",
    tag_icon_chat: "Chat",
    tag_icon_send: "Enviar",
    tag_icon_draft: "Borrador",
    tag_icon_document: "Documento",
    tag_icon_archive: "Archivo",
    tag_icon_trash: "Papelera",
    tag_icon_shield: "Escudo",
    tag_icon_lock: "Candado",
    tag_icon_eye_slash: "Oculto",
    tag_icon_currency: "Moneda",
    tag_icon_money: "Dinero",
    tag_icon_bank: "Banco",
    tag_icon_card: "Tarjeta",
    tag_icon_wallet: "Cartera",
    tag_icon_receipt: "Recibo",
    tag_icon_chart: "Gráfico",
    tag_icon_cart: "Carrito",
    tag_icon_gift: "Regalo",
    tag_icon_ticket: "Entrada",
    tag_icon_crypto: "Cripto",
    tag_icon_briefcase: "Maletín",
    tag_icon_building: "Edificio",
    tag_icon_user: "Persona",
    tag_icon_users: "Personas",
    tag_icon_calendar: "Calendario",
    tag_icon_clipboard: "Portapapeles",
    tag_icon_presentation: "Presentación",
    tag_icon_trophy: "Trofeo",
    tag_icon_code: "Código",
    tag_icon_key: "Llave",
    tag_icon_link: "Enlace",
    tag_icon_graduation: "Birrete",
    tag_icon_book: "Libro",
    tag_icon_pencil: "Lápiz",
    tag_icon_calculator: "Calculadora",
    tag_icon_beaker: "Vaso de precipitados",
    tag_icon_language: "Idioma",
    pronouns_placeholder: "ella, él, elle",
    tag_icon_package: "Paquete",
    tag_icon_home: "Inicio",
    tag_icon_truck: "Camión",
    tag_icon_map_pin: "Marcador de mapa",
    tag_icon_camera: "Cámara",
    tag_icon_music: "Música",
    tag_icon_cloud: "Nube",
    tag_icon_sun: "Sol",
    tag_icon_moon: "Luna",
    tag_icon_globe: "Globo",
    tag_icon_phone: "Teléfono",
    tag_icon_news: "Noticias",
    tag_icon_bulb: "Bombilla",
    tag_icon_tools: "Herramientas",
    tag_icon_ban: "Bloqueado",
    icon_group_everyday: "Cotidiano",
    random: "Aleatorio",
    custom: "Personalizado",
    standard: "Estándar",
    host: "Servidor",
    value: "Valor",
    priority: "Prioridad",
    instructions: "Instrucciones",
    tip: "Consejo",
    step_x_of_y: "Paso {{current}} de {{total}}",
    not_detected: "No detectado",
    navigate: "Navegar",
    commands_count: "{{count}} comandos",
    commands_count_one: "{{count}} comando",
    no_commands_found: "No se encontraron comandos",
    type_command_or_search: "Escribe un comando o busca...",
    failed_to_load_emails:
      "Tu bandeja de entrada no se cargó. Desliza para actualizar o inténtalo de nuevo. Tu correo en el servidor está a salvo.",
    no_emails_match_criteria: "Ningún correo coincide con estos criterios",
    failed_to_update_emails:
      "Estos cambios no se guardaron. Inténtalo de nuevo. Los correos no han cambiado.",
    failed_to_archive_emails:
      "El archivado no terminó. Inténtalo de nuevo. Los correos siguen en tu bandeja de entrada.",
    failed_to_unarchive_emails:
      "No se terminaron de mover a la bandeja de entrada. Inténtalo de nuevo. Los correos siguen archivados.",
    keyboard_shortcut_label: "Atajo de teclado: {shortcut}",
    something_went_wrong_try_again:
      "Algo salió mal. Inténtalo de nuevo en un momento.",
    something_went_wrong: "Se ha producido un error.",
    unexpected_error_refresh:
      "Algo salió mal. Actualiza la página para continuar.",
    unsupported_browser: "Navegador no compatible.",
    unsupported_browser_detail: "Prueba con otro navegador.",
    try_again: "Inténtalo de nuevo",
    view_status: "Ver estado",
    error_details: "Detalles del error",
    unable_to_display_email: "No se puede mostrar este correo ahora mismo.",
    email_render_error:
      "No se pudo mostrar este correo en este dispositivo. Prueba a abrirlo de nuevo o consulta el código fuente. Tu bandeja de entrada no se ve afectada.",
    unable_to_load_composer: "El redactor no se cargó.",
    composer_load_error:
      "El redactor no se cargó. Cierra esta ventana y vuelve a abrirla. Tu borrador está guardado.",
    enter_field_value: "Introduce {{field}}...",
    no_matching_labels: "No hay etiquetas coincidentes",
    and: "y",
    emails_marked_as_read: "{{count}} correo(s) marcado(s) como leído(s)",
    emails_archived: "{{count}} correo(s) archivado(s)",
    emails_moved_to_trash: "{{count}} correo(s) movido(s) a la papelera",
    emails_starred: "{{count}} correo(s) marcado(s) con estrella",
    emails_unstarred: "{{count}} correo(s) sin estrella",
    emails_permanently_deleted:
      "{{count}} correo(s) eliminado(s) permanentemente",
    drafts_deleted: "{{count}} borrador(es) eliminado(s) permanentemente",
    spam_emails_moved_to_trash:
      "{{count}} correo(s) de spam movido(s) a la papelera",
    trash_already_empty: "La papelera ya está vacía",
    remaining: "restante(s)",
    creating: "Creando...",
    adding: "Añadiendo...",
    checking: "Comprobando...",
    host_name: "Nombre de host",
    dns_required: "Obligatorio",
    dns_recommended: "Recomendado",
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
      "Esto sustituye a los registros MX existentes. Elimina los registros MX de tu proveedor de correo anterior o el correo nuevo no llegara a Aster.",
    dns_caveat_spf_single_record_other_senders:
      "Tu dominio solo puede tener un registro TXT que empiece por v=spf1. Si ya tienes uno, añade {{include}} a ese registro en lugar de crear un segundo.",
    dns_caveat_dmarc_add_after_spf_dkim:
      "Anade esto al final, cuando SPF y DKIM ya esten verificados. Publicarlo antes puede enviar tu propio correo a spam.",
    dns_caveat_dkim_long_value:
      "Este valor supera los 255 caracteres. Algunos proveedores de DNS, como Shopify, no aceptan valores tan largos. Si el tuyo lo rechaza, usa una clave más corta.",
    dkim_short_key_button: "Usar una clave más corta",
    dkim_short_key_confirm:
      "Aster sustituye la clave DKIM de este dominio por una clave de 1024 bits que cabe en 255 caracteres. Cambian el nombre y el valor del registro, así que añade el registro nuevo en tu proveedor de DNS y elimina el anterior.",
    dkim_short_key_confirm_button: "Sustituir clave",
    dkim_short_key_working: "Sustituyendo la clave",
    dkim_short_key_done:
      "Se creó una clave DKIM nueva. Añade el registro nuevo en tu proveedor de DNS.",
    dkim_short_key_done_auto:
      "Se creó una clave DKIM nueva y se publicó en tu DNS.",
    dkim_short_key_wait: "Espera unos segundos y vuelve a intentarlo.",
    dns_propagation_note:
      "Los cambios de DNS pueden tardar hasta 48 horas en propagarse",
    post: "Publicar",
    link_copied: "Enlace copiado al portapapeles",
    invite_sent: "Invitación enviada",
    sent_copy_missing: "Correo enviado, pero no se pudo guardar una copia en la carpeta Enviados.",
    email_sent: "Correo enviado.",
    undo_send_already_sent: "No se pudo deshacer. Ya se envió.",
    undo_send_failed: "No se pudo deshacer. Inténtalo de nuevo.",
    draft_saved_as_copy:
      "Este borrador cambió en otro lugar, así que tu texto se guardó como un borrador nuevo.",
    draft_held_for_account:
      "Este borrador pertenece a otra cuenta. Vuelve a esa cuenta para guardarlo.",
    undo_send_other_account:
      "Para deshacer este mensaje, vuelve a la cuenta que lo envió.",
    scheduled_edit_other_account:
      "Para editar este mensaje programado, vuelve a la cuenta que lo programó.",
    undo_send_held_for_account:
      "El mensaje no se envió. Se volverá a abrir cuando vuelvas a la cuenta que lo escribió.",
    send_now_other_account:
      "Para enviar este mensaje ahora, vuelve a la cuenta que lo escribió.",
    draft_account_unknown:
      "Aster no puede saber a qué cuenta pertenece este borrador, así que no se guardó. Copia tu mensaje antes de cerrarlo.",
    send_reopened_on_switch:
      "Tu mensaje no se envió porque cambiaste de cuenta. Se volvió a abrir para que puedas revisarlo y enviarlo.",
    send_lost_on_switch:
      "Se canceló un mensaje que estabas enviando al cambiar de cuenta y Aster no pudo volver a abrirlo.",
    undo_send_opens_in_mailbox:
      "Tu mensaje no se envió. Aster lo abrirá de nuevo en cuanto pueda.",
    send_kept_as_draft:
      "Tu mensaje no se envió porque tu cuenta aún se está cambiando. Sigue abierto como borrador para que puedas enviarlo en un momento.",
    held_send_attachments_missing:
      "Tu mensaje está abierto de nuevo, pero no se pudieron conservar sus archivos adjuntos. Vuelve a añadirlos antes de enviarlo.",
    undo_send_account_unknown:
      "Tu mensaje no se envió. Aster no puede saber a qué cuenta pertenece, así que no se pudo volver a abrir.",
    undo_send_failed_offline: "No se pudo deshacer. Comprueba tu conexión.",
    undo_send_too_late: "Este mensaje ya se envió y no se puede recuperar.",
    email_sent_successfully: "Correo enviado exitosamente",
    scheduled_email_cancelled: "Correo programado cancelado",
    scheduled_cancel_draft_failed:
      "No se pudo guardar un borrador, así que este correo sigue programado. Inténtalo de nuevo.",
    scheduled_discard_warning:
      "No se puede guardar un borrador de este correo. Si lo cancelas sin guardar, no podrás recuperar el texto.",
    scheduled_cancel_without_saving: "Cancelar sin guardar",
    scheduled_cancel_failed:
      "No se canceló este correo programado. Inténtalo de nuevo.",
    scheduled_cancel_partial:
      "No se cancelaron algunos correos programados. Inténtalo de nuevo.",
    email_snoozed: "Correo pospuesto",
    email_unsnoozed: "Correo despospuesto",
    failed_to_snooze:
      "Este correo no se pospuso. Inténtalo de nuevo. Sigue en tu bandeja de entrada.",
    failed_to_unsnooze:
      "Este correo no volvió a tu bandeja de entrada. Inténtalo de nuevo.",
    conversation_moved_to_trash: "Conversación movida a la papelera",
    conversation_archived: "Conversación archivada",
    conversation_marked_as_spam: "Conversación marcada como spam",
    failed_to_mark_as_spam:
      "Este correo no se movió a spam. Inténtalo de nuevo.",
    failed_to_snooze_conversations:
      "Estas conversaciones no se pospusieron. Inténtalo de nuevo.",
    marked_as_read_toast: "Marcado como leído",
    marked_as_unread_toast: "Marcado como no leído",
    email_permanently_deleted: "Correo eliminado permanentemente",
    pinned_toast: "Fijado",
    unpinned_toast: "Desfijado",
    starred_toast: "Marcado con estrella",
    unstarred_toast: "Estrella eliminada",
    restored_from_trash: "Restaurado de la papelera",
    marked_as_not_spam: "Marcado como no spam",
    moved_to_inbox_toast: "Movido a la bandeja de entrada",
    copied_successfully: "Copiado exitosamente",
    unlock: "Desbloquear",
    regenerate: "Regenerar",
    recipient: "Destinatario",
    sending_soon: "Enviando pronto...",
    in_x_minutes: "En {{count}} minuto(s)",
    never: "Nunca",
    just_now: "Ahora mismo",
    today: "Hoy",
    yesterday: "Ayer",
    today_at_time: "Hoy a las {{time}}",
    yesterday_at_time: "Ayer a las {{time}}",
    tomorrow_at_time: "Mañana a las {{time}}",
    date_at_time: "{{date}} a las {{time}}",
    in_parentheses: "({{text}})",
    snooze_expired: "La posposición de este correo ha terminado.",
    minutes_remaining: "{{count}} minuto(s) restante(s)",
    hours_remaining: "{{count}} hora(s) restante(s)",
    days_remaining: "{{count}} día(s) restante(s)",
    weeks_remaining: "{{count}} semana(s) restante(s)",
    minutes_ago_short: "hace {{count}} min",
    hours_ago_short: "hace {{count}} h",
    days_ago_short: "hace {{count}} d",
    weeks_ago_short: "hace {{count}} sem",
    months_ago_short: "hace {{count}} mes",
    years_ago_short: "hace {{count}} a",
    x_days_ago: "hace {{count}} días",
    minutes_ago_long: "hace {{count}} minuto(s)",
    hours_ago_long: "hace {{count}} hora(s)",
    days_ago_long: "hace {{count}} día(s)",
    weeks_ago_long: "hace {{count}} semana(s)",
    months_ago_long: "hace {{count}} mes(es)",
    active: "Activo",
    paused: "Pausado",
    unnamed_contact: "Contacto sin nombre",
    unnamed: "Sin nombre",
    same_email: "Mismo correo",
    same_phone: "Mismo teléfono",
    unknown: "Desconocido",
    text_type: "Texto",
    date_type: "Fecha",
    number_type: "Número",
    phone_type: "Teléfono",
    email_type: "Correo electrónico",
    failed_to_fetch_contacts:
      "Tus contactos no se cargaron. Inténtalo de nuevo. Tus contactos guardados están a salvo.",
    failed_to_delete_contact: "Inténtalo de nuevo.",
    contact_deleted: "Contacto eliminado",
    contact_saved: "Contacto guardado",
    contact_created: "Contacto creado",
    failed_to_create_contact: "Inténtalo de nuevo.",
    failed_to_save_contact:
      "Tus cambios en este contacto no se guardaron. Inténtalo de nuevo. La versión anterior sigue ahí.",
    failed_to_delete_contacts:
      "Estos contactos no se eliminaron. Inténtalo de nuevo.",
    failed_to_update_favorites: "Inténtalo de nuevo.",
    failed_to_read_file: "No se pudo leer este archivo. Prueba con otro.",
    import_failed:
      "La importación no terminó. Inténtalo de nuevo. Tus datos actuales no han cambiado.",
    scan_failed: "Inténtalo de nuevo.",
    failed_to_load_custom_fields:
      "Estos campos personalizados no se cargaron. Inténtalo de nuevo.",
    failed_to_create_field:
      "Este campo personalizado no se guardó. Inténtalo de nuevo.",
    delete_custom_field_title: "¿Eliminar el campo personalizado?",
    delete_custom_field_message:
      "Al eliminar este campo, también se borran sus valores de todos los contactos. No puedes deshacer esta acción.",
    failed_to_delete_field:
      "Este campo personalizado no se eliminó. Inténtalo de nuevo.",
    failed_to_save_value:
      "Tu cambio no se guardó. Inténtalo de nuevo. El valor anterior sigue ahí.",
    never_synced: "Nunca sincronizado",
    last_sync_successful: "Última sincronización exitosa",
    last_sync_failed:
      "La última sincronización no se completó. Aster vuelve a intentarlo automáticamente.",
    failed_to_forward:
      "El reenvío no se envió. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_schedule:
      "La programación no se guardó. Inténtalo de nuevo. Tu borrador está a salvo.",
    sync_failed:
      "La sincronización no se completó. Aster vuelve a intentarlo automáticamente. Tu correo en cada lado está a salvo.",
    clearing: "Limpiando...",
    clear: "Limpiar",
    clear_all: "Limpiar todo",
    loading_more: "Cargando más...",
    verify: "Verificar",
    add_domain: "Añadir dominio",
    removed_from_folder: "Eliminado de {{folder}}",
    moved_to_folder: "Movido a {{folder}}",
    removed_label: "Etiqueta {{label}} eliminada",
    added_label: "Etiqueta {{label}} añadida",
    spam_emails_permanently_deleted:
      "{{count}} correo(s) de spam eliminado(s) permanentemente",
    trash_emptied: "Papelera vaciada",
    spam_empty_failed:
      "No se pudo vaciar Spam. Inténtalo de nuevo en un momento. No se eliminó nada.",
    conversations_marked_as_spam_bulk:
      "{{count}} conversación(es) marcada(s) como spam",
    conversations_restored_bulk: "{{count}} conversación(es) restaurada(s)",
    failed_to_restore_conversations:
      "Estas conversaciones no se restauraron. Inténtalo de nuevo.",
    conversations_snoozed_bulk: "{{count}} conversación(es) pospuesta(s)",
    conversations_marked_as_read_bulk:
      "{{count}} conversación(es) marcada(s) como leída(s)",
    conversations_marked_as_unread_bulk:
      "{{count}} conversación(es) marcada(s) como no leída(s)",
    conversations_removed_from_folder:
      "{{count}} conversación(es) eliminada(s) de {{folder}}",
    conversations_moved_to_folder:
      "{{count}} conversación(es) movida(s) a {{folder}}",
    conversations_removed_label:
      "{{count}} conversación(es): etiqueta {{label}} eliminada",
    conversations_added_label:
      "{{count}} conversación(es): etiqueta {{label}} añadida",
    already_in_folder: "Ya está en {{folder}}",
    cannot_move_from_view: "No puedes mover mensajes desde esta vista.",
    already_has_label: "Ya tiene la etiqueta {{label}}",
    contact_details: "Detalles del contacto",
    history: "Historial",
    all_mail: "Todo el correo",
    import_contacts: "Importar contactos",
    import_contacts_short: "Importar",
    import_choose_file_desc:
      "Elige un archivo para importar contactos. Formatos compatibles: vCard (.vcf) y CSV.",
    click_to_select_file: "Haz clic para seleccionar archivo",
    or_drag_and_drop: "o arrastra y suelta",
    map_csv_columns: "Asignar columnas CSV a campos de contacto:",
    import_complete: "Importación completada",
    contacts_imported_desc: "Tus contactos han sido importados",
    importing: "Importando...",
    imported: "Importados",
    skipped: "Omitidos",
    failed: "Falló",
    disable: "Deshabilitar",
    sync: "Sincronizar",
    unknown_time: "hora desconocida",
    relationship: "Relación",
    no_contact_selected: "Ningún contacto seleccionado",
    select_contact_hint:
      "Selecciona un contacto de la lista para ver sus detalles",
    export_all: "Exportar todo",
    no_contacts: "Sin contactos",
    failed_to_load_contacts: "No se cargaron los contactos.",
    mass_email_limited: "Solo se añadieron las primeras {{count}} direcciones.",
    add_contacts_hint: "Añade contactos para comenzar",
    add_contact: "Añadir contacto",
    file_too_large: "El archivo debe ser más pequeño que {{size}}",
    delete_failed: "Inténtalo de nuevo.",
    download_failed: "Inténtalo de nuevo.",
    download_complete: "Descarga completada",
    downloaded_file: "Se descargó {{file_name}}",
    open_file: "Abrir",
    show_in_folder: "Mostrar en la carpeta",
    show_in_finder: "Mostrar en el Finder",
    download_open_failed:
      "No se pudo abrir este archivo. Es posible que se haya movido o eliminado.",
    download_reveal_failed:
      "No se pudo mostrar este archivo. Es posible que se haya movido o eliminado.",
    attachment_locked:
      "Este archivo adjunto no se puede abrir porque su clave de cifrado no está disponible en este dispositivo.",
    attachment_content_mismatch:
      "Este archivo adjunto no coincide con el mensaje con el que llegó, por lo que no se abrió.",
    attach_public_key: "Adjuntar clave pública",
    no_public_key_for_address: "No hay ninguna clave pública para esta dirección",
    public_key_not_attached:
      "Tu clave pública no está disponible para esta dirección, así que no se adjuntó",
    scheduled_no_public_key: "Los correos programados no incluyen tu clave pública",
    scheduled_no_attachments:
      "Los correos programados aún no pueden incluir archivos adjuntos. Envíalo ahora o quita los archivos para programarlo.",
    scheduled_connected_account:
      "El envío programado no está disponible para las cuentas conectadas. Envía este mensaje ahora o elige una dirección de Aster.",
    connected_account_no_protection:
      "Las cuentas conectadas no pueden enviar correos cifrados, protegidos con contraseña o con caducidad. Para enviar este mensaje, elige una dirección de Aster o desactiva estas opciones.",
    message_expiry_passed:
      "La hora de caducidad de este mensaje ya ha pasado. Elige una nueva o quítala y vuelve a enviarlo.",
    draft_options_need_upgrade:
      "Tu plan no incluye la caducidad o la contraseña de este borrador. Antes de enviarlo, mejora tu plan o quítalas.",
    reply_password_unsupported:
      "Las respuestas rápidas no admiten contraseña. Para conservarla, abre esta respuesta desde Borradores. Para enviarla aquí, quita la contraseña.",
    message_changed_before_send:
      "Tu mensaje cambió antes de enviarse, así que no se envió. Revísalo e inténtalo de nuevo.",
    quick_reply_options_unsupported:
      "Las respuestas rápidas no admiten contraseña ni caducidad. Para conservarlas, abre esta respuesta desde Borradores y envíala desde ahí.",
    quick_reply_schedule_unsupported:
      "Las respuestas rápidas no se pueden programar. Para conservar la hora programada, abre esta respuesta desde Borradores y envíala desde ahí.",
    draft_options_missing:
      "La contraseña o la caducidad de este borrador ya no está configurada. El borrador se modificó en otro dispositivo o en una versión anterior de la aplicación. Revisa estas opciones antes de enviar.",
    draft_options_send_title: "¿Enviar sin estas opciones?",
    draft_options_send_both:
      "Este borrador se guardó con una contraseña y una fecha de caducidad, pero no están en esta copia. Para conservarlas, cancela y vuelve a configurarlas.",
    draft_options_send_password:
      "Este borrador se guardó con una contraseña, pero no está en esta copia. Para conservarla, cancela y vuelve a configurarla.",
    draft_options_send_expiry:
      "Este borrador se guardó con una fecha de caducidad, pero no está en esta copia. Para conservarla, cancela y vuelve a configurarla.",
    draft_options_send_confirm: "Enviar sin opciones",
    draft_files_missing:
      "Algunos archivos de este borrador no se pudieron cargar o guardar. Antes de enviar, comprueba que los archivos que necesitas estén adjuntos.",
    draft_files_missing_named:
      "Estos archivos no se pudieron cargar o guardar: {{names}}. Antes de enviar, comprueba que los archivos que necesitas estén adjuntos.",
    draft_files_missing_count:
      "Número de archivos que no se pudieron cargar o guardar: {{count}}. Antes de enviar, comprueba que los archivos que necesitas estén adjuntos.",
    draft_files_send_title: "¿Enviar sin los archivos que faltan?",
    draft_files_options_send_title: "¿Enviar sin estas opciones y archivos?",
    draft_files_send_confirm: "Enviar sin ellos",
    draft_origin_notice: "Aster Mail no puede confirmar que hayas escrito este borrador. Antes de enviarlo, revisa los destinatarios, el mensaje y los archivos.",
    draft_origin_send_title: "¿Enviar este borrador?",
    draft_origin_send_message: "Aster Mail no puede confirmar que hayas escrito este borrador. Envíalo solo si reconoces el mensaje y todas las direcciones que aparecen aquí.",
    draft_origin_send_confirm: "Enviar borrador",
    draft_origin_label: "Sin confirmar",
    scheduled_no_expiry:
      "Los correos programados aún no admiten caducidad. Envíalo ahora o quita la caducidad para programarlo.",
    scheduled_too_far_ahead:
      "Los correos programados pueden enviarse como máximo con 28 días de antelación. Elige una hora anterior.",
    scheduled_requires_encryption:
      "Tienes activado el cifrado obligatorio, y los correos programados a direcciones externas no tienen cifrado de extremo a extremo. Envía este mensaje ahora o desactiva el cifrado obligatorio en Ajustes.",
    scheduled_no_pgp:
      "Los correos programados a direcciones externas aún no pueden usar el cifrado PGP. Envía este mensaje ahora para cifrarlo.",
    expiry_no_pgp:
      "Los correos con caducidad a direcciones externas no pueden usar el cifrado PGP. Para cifrar este mensaje con PGP, quita la caducidad.",
    offline_password_protected_unavailable:
      "No puedes poner en cola correos protegidos con contraseña sin conexión. Cuando vuelvas a estar conectado, envía el mensaje.",
    offline_settings_unavailable:
      "No se pudo cargar tu configuración, así que el mensaje no se envió. Cuando vuelvas a estar conectado, inténtalo de nuevo.",
    cannot_send_key_changed_offline:
      "La clave de cifrado de un destinatario cambió mientras este mensaje esperaba para enviarse, así que no se envió.",
    cannot_send_outside_unconfirmed:
      "La dirección de un destinatario ahora es externa a Aster, así que este mensaje no se envió. Para enviarlo sin cifrado de extremo a extremo, envíalo de nuevo y confirma cuando Aster te lo pida.",
    failed_to_merge_contacts:
      "La combinación no se completó. Inténtalo de nuevo. Tus contactos originales no han cambiado.",
    enter_valid_emails: "Introduce direcciones de correo válidas",
    enter_contact_details: "Ingresa los detalles del contacto",
    select_valid_image: "Selecciona una imagen JPEG, PNG, WebP o GIF",
    image_too_large:
      "Esta imagen supera el límite de 10 MB. Usa una imagen más pequeña o comprimida.",
    failed_to_upload_photo: "Inténtalo de nuevo.",
    contact_photo: "Foto de contacto",
    failed_to_delete_account:
      "No se pudo eliminar tu cuenta. Inténtalo de nuevo.",
    no_emails_older_than_30_days: "No hay correos con más de 30 días",
    no_newsletters_found: "No se encontraron boletines para archivar",
    newsletters_archived: "{{count}} boletín(es) archivado(s)",
    reported_as_phishing: "Reportado como phishing",
    pinned_to_top: "Fijado arriba",
    emails_snoozed_until: "{{count}} correo(s) pospuesto(s) hasta {{time}}",
    emails_from_senders_archived:
      "Se archivaron {{count}} correos de {{senders}}",
    emails_from_senders_deleted:
      "Se eliminaron {{count}} correos de {{senders}}",
    emails_added_to_folder: "{{count}} correo(s) añadido(s) a {{folder}}",
    failed_to_snooze_emails:
      "Estos correos no se pospusieron. Inténtalo de nuevo. Siguen en tu bandeja de entrada.",
    failed_to_copy: "Inténtalo de nuevo.",
    error_copied_to_clipboard: "Error copiado al portapapeles",
    failed_to_update_contact:
      "Los cambios del contacto no se guardaron. Inténtalo de nuevo. La versión anterior sigue ahí.",
    failed_to_block_sender:
      "No se pudo bloquear a este remitente. Inténtalo de nuevo.",
    failed_to_rename_folder:
      "Esta carpeta no se renombró. Inténtalo de nuevo. La carpeta y sus correos no han cambiado.",
    failed_to_change_folder_color:
      "El color de la carpeta no se actualizó. Inténtalo de nuevo.",
    failed_to_delete_folder:
      "Esta carpeta no se eliminó. Inténtalo de nuevo. Los correos que contiene están a salvo.",
    failed_to_move_folder: "Inténtalo de nuevo.",
    failed_to_update_folder_encryption:
      "El ajuste de bloqueo de la carpeta no cambió. Inténtalo de nuevo. La carpeta sigue como estaba.",
    failed_to_rename_label: "Inténtalo de nuevo.",
    failed_to_change_label_color: "Inténtalo de nuevo.",
    failed_to_change_label_icon: "Inténtalo de nuevo.",
    failed_to_delete_label:
      "Esta etiqueta no se eliminó. Inténtalo de nuevo. Tus correos no se ven afectados.",
    failed_to_create_label: "Inténtalo de nuevo.",
    failed_to_create_folder_error: "Inténtalo de nuevo.",
    folder_plan_limit_reached:
      "Has alcanzado el límite de carpetas de tu plan actual. Mejora tu plan para crear más.",
    authenticate_to_send: "Autentícate para enviar correo",
    send_authentication_failed:
      "La autenticación no se completó, por lo que este correo no se envió.",
    failed_to_send_reply:
      "Esta respuesta no se envió. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_delete_draft: "Inténtalo de nuevo.",
    failed_to_update_rule:
      "Esta regla no se guardó. Inténtalo de nuevo. La versión anterior sigue activa.",
    failed_to_send_verification:
      "No se pudo enviar el correo de verificación. Inténtalo de nuevo en un momento.",
    failed_to_load_email:
      "Este correo no se cargó.",
    failed_to_decrypt_email:
      "No se pudo abrir este correo en este dispositivo. Actualiza la página. Si sigue fallando, cierra sesión y vuelve a iniciarla.",
    failed_to_disable_2fa:
      "No se pudo desactivar la verificación en dos pasos. Inténtalo de nuevo. Tu cuenta sigue protegida.",
    removed_from_contacts: "Eliminado de contactos",
    added_to_contacts: "Añadido a contactos",
    senders_emails_count: "{{senders}} ({{emails}})",
    no_read_emails_to_archive: "No hay correos leídos para archivar",
    no_unread_emails: "No hay correos no leídos",
    email_copied: "Correo copiado",
    message_id_copied: "ID de mensaje copiado",
    draft_deleted: "Borrador eliminado permanentemente",
    no_recipients: "Sin destinatarios",
    sync_complete: "Sincronización completada",
    sync_timeout:
      "La sincronización tarda más de lo esperado y puede estar todavía en marcha.",
    session_expired_login:
      "Tu sesión ha terminado. Inicia sesión de nuevo para continuar. Tus datos y borradores están guardados en el servidor.",
    session_expired_refresh:
      "Tu sesión ha terminado. Actualiza la página para volver a iniciar sesión. Tus datos están a salvo.",
    email_in_locked_folder:
      "Este correo está en una carpeta que has bloqueado. Para abrirlo, desbloquea la carpeta.",
    no_vault_available:
      "Tus claves privadas no están cargadas en este dispositivo. Para desbloquearlas, vuelve a iniciar sesión. Tus claves en el servidor no se ven afectadas.",
    offline_action_queued:
      "Estás sin conexión. Esta acción está en cola y se completará cuando vuelvas a conectarte.",
    failed_to_update: "Inténtalo de nuevo.",
    failed_to_fetch_tags: "Inténtalo de nuevo.",
    failed_to_fetch_folders: "Inténtalo de nuevo.",
    failed_to_unlock_folder:
      "No se pudo desbloquear esta carpeta. Comprueba tu contraseña e inténtalo de nuevo. El contenido de la carpeta está a salvo.",
    incorrect_password:
      "Contraseña incorrecta. Inténtalo de nuevo. Tu cuenta no está bloqueada.",
    folder_no_password_protection:
      "Esta carpeta no tiene contraseña por ahora. No hay nada que cambiar aquí.",
    password_already_set:
      "Esta carpeta ya tiene contraseña. Para actualizarla, usa Cambiar contraseña.",
    folder_must_be_unlocked:
      "Desbloquea la carpeta antes de cambiar este ajuste.",
    cannot_remove_vault_password:
      "Tu carpeta Bóveda siempre necesita su propia contraseña, y esta protección no se puede quitar.",
    failed_to_load_snoozed_emails:
      "Tus correos pospuestos no se cargaron. Inténtalo de nuevo. Están a salvo en el servidor.",
    unexpected_error: "Algo salió mal. Inténtalo de nuevo.",
    failed_to_load_drafts:
      "Tus borradores no se cargaron. Inténtalo de nuevo. Tus borradores guardados están a salvo.",
    failed_to_load_scheduled_emails:
      "Tus correos programados no se cargaron. Inténtalo de nuevo. Siguen programados para enviarse.",
    value_too_long:
      "Este valor supera el límite de longitud. Usa un valor más corto.",
    please_enter_valid_domain:
      "Este no es un dominio válido. Introduce un dominio como example.com.",
    please_enter_valid_email:
      "Esta no es una dirección de correo válida. Introduce una dirección como nombre@example.com.",
    email_local_part_too_long:
      "La parte antes de la @ es demasiado larga. Usa una dirección más corta.",
    forwarding_rule_updated: "Regla de reenvío actualizada",
    forwarding_rule_created: "Regla de reenvío creada",
    email_sent_via_external: "Correo enviado mediante cuenta externa.",
    encryption_keys_rotated: "Claves de cifrado rotadas",
    failed_to_retrieve_key:
      "No se pudo obtener tu clave actual del servidor. Inténtalo de nuevo.",
    sending: "Enviando...",
    in_one_minute: "En 1 min",
    marketing: "Mercadeo",
    operation: "Operación",
    folder_label: "Carpeta",
    please_enter_valid_url:
      "Esta no es una dirección web válida. Introduce un enlace completo como https://example.com.",
    contact_import_hint:
      "Basta con una empresa o un número de teléfono. Puedes revisar cada contacto antes de importarlo.",
    contact_import_auto: "Automático",
    contact_import_skips:
      "No se detectaron datos de contacto en los registros {{records}}. Revisa los campos o añade una empresa o un teléfono.",
    csv_file_empty: "Este CSV no tiene filas. Prueba con otro archivo.",
    label_name_cannot_be_empty: "Introduce un nombre para esta etiqueta.",
    folder_name_cannot_be_empty: "Introduce un nombre para esta carpeta.",
    please_enter_password: "Introduce tu contraseña para continuar.",
    rotation_failed:
      "La renovación de claves no terminó. Comprueba tu contraseña e inténtalo de nuevo. Tus claves anteriores siguen funcionando y tus datos están a salvo.",
    delete_account_error:
      "No se pudo eliminar tu cuenta. Inténtalo de nuevo en un momento. Si el problema continúa, escribe a hello@astermail.org.",
    encryption_vault_not_available:
      "Tus claves privadas están bloqueadas en este dispositivo. Para desbloquearlas, vuelve a iniciar sesión. Tus claves en el servidor no han cambiado.",
    email_data_missing:
      "No se pudo cargar el contenido de este correo. Vuelve a abrirlo desde tu bandeja de entrada. Tu bandeja de entrada no ha cambiado.",
    message_temporarily_unavailable:
      "Este mensaje no está disponible temporalmente. Inténtalo de nuevo en un momento.",
    show_older_messages: "Mostrar mensajes anteriores",
    attachment_temporarily_unavailable:
      "Este archivo adjunto no está disponible temporalmente. Inténtalo de nuevo en un momento.",
    unavailable_try_again: "Intentar de nuevo",
    later: "Más tarde",
    welcome_to_aster: "Bienvenido a Aster Mail",
    purchase_thank_you: "Gracias por tu compra. Tu suscripción ya está activa.",
    view_billing_settings: "Ver configuración de facturación",
    welcome_description:
      "Este recorrido dura alrededor de un minuto y presenta cuatro funciones que te ayudan a empezar.",
    organize_with_folders: "Organiza con carpetas",
    organize_folders_description:
      "Arrastra un mensaje a una carpeta para archivarlo, o selecciona varios y muévelos juntos. Para crear una carpeta, haz clic en el + junto a Carpetas.",
    customize_settings_description:
      "En Ajustes puedes añadir un alias, conectar un dominio propio y activar la autenticación de dos factores.",
    youre_ready: "Ya está todo listo",
    youre_ready_description:
      "Tu correo se almacena cifrado y solo tú tienes las claves. Pulsa ? en cualquier momento para ver todos los atajos de teclado.",
    skip_tour: "Omitir recorrido",
    get_started: "Comenzar",
    step: "Paso",
    protected_in_transit: "Protegido en tránsito",
    encryption_available: "Cifrado disponible",
    encryption_available_desc:
      "Este destinatario tiene una clave en un servidor de claves público que Aster no puede verificar. Para cifrar este mensaje de extremo a extremo, haz clic en el candado.",
    click_to_encrypt: "Haz clic para cifrar este mensaje de extremo a extremo",
    click_to_disable_encryption:
      "Cifrado - haz clic para desactivarlo en este mensaje",
    encryption_on_click_to_turn_off:
      "El cifrado está activado para este mensaje. Haz clic para desactivarlo.",
    encryption_status_unknown: "Estado de cifrado no disponible",
    encryption_status_unknown_desc:
      "No se pudieron comprobar las claves de este destinatario. Inténtalo de nuevo para ver si este mensaje se puede cifrar de extremo a extremo.",
    end_to_end_encrypted_label: "Cifrado de extremo a extremo",
    encrypted_in_transit_stored: "Cifrado en tránsito y almacenado cifrado.",
    encrypted_in_transit_from_aster:
      "Este mensaje es de Aster, así que Aster conocía su contenido al enviarlo. Está protegido en tránsito, pero no cifrado de extremo a extremo.",
    only_you_and_sender: "Solo tú y el remitente pueden leer esto.",
    only_you_and_sender_details_from_server:
      "Solo tú y el remitente pueden leer esto. El nombre del remitente, los destinatarios y la fecha provienen del servidor, y el cifrado de extremo a extremo no los cubre.",
    encrypted_to_you_unconfirmed_sender:
      "Este mensaje se cifró con tu clave pública. La identidad del remitente no está confirmada.",
    only_you_can_read_contacts:
      "Solo tú puedes leer tus contactos. Aster no ve estos datos.",
    failed_to_send_email:
      "Este correo no se envió. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_send_external_email:
      "Este correo no se envió a través de tu cuenta externa vinculada. Inténtalo de nuevo. Tu borrador está guardado.",
    external_account_token_missing:
      "Tu cuenta externa vinculada necesita volver a conectarse antes de que puedas enviar a través de ella. Para reconectarla, ve a Ajustes > Cuentas conectadas.",
    failed_to_send_via_external:
      "No se pudo enviar a través de tu cuenta externa vinculada. Inténtalo de nuevo. Tu borrador está guardado.",
    offline_change_failed:
      "No se pudo guardar un cambio que hiciste sin conexión.",
    storage_key_saved_chats_pending:
      "Algunos datos de chat guardados no se pudieron pasar a tu nueva clave, por lo que Aster Mail sigue aceptando tu clave anterior. Aster Mail lo sigue intentando.",
    storage_key_saved_items_pending:
      "Todavía no se pudieron actualizar algunos elementos guardados, por lo que una clave anterior sigue en uso. Se volverá a intentar cada día.",
    storage_key_update_pending:
      "Aster Mail no pudo terminar de actualizar la clave que protege tus datos guardados. Tus cambios se siguen guardando y Aster Mail sigue intentándolo en segundo plano.",
    offline_send_failed:
      "No se pudo enviar un correo que escribiste sin conexión.",
    offline_send_in_drafts:
      "Los correos a direcciones externas no pueden tener caducidad y usar el cifrado PGP a la vez. Este correo está de nuevo en Borradores. Antes de enviarlo, revisa la hora de caducidad y la opción de cifrado.",
    offline_send_expired_in_drafts:
      "La hora de caducidad de este correo ya pasó. El correo está de nuevo en Borradores. Antes de enviarlo, elige una nueva hora de caducidad o quítala.",
    offline_email_queued:
      "Estás sin conexión. Este correo se enviará cuando vuelvas a conectarte.",
    failed_to_queue_offline:
      "No se pudo poner este correo en cola para enviarlo más tarde. Inténtalo de nuevo. Tu borrador está guardado.",
    password_needs_outside_recipients_only:
      "La protección con contraseña solo funciona cuando todos los destinatarios usan otro proveedor de correo. Para incluir a usuarios de Aster, desactiva la protección con contraseña o envíales un mensaje aparte.",
    failed_to_schedule_email:
      "La programación no se guardó. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_restore_draft:
      "No se pudo recuperar este borrador. Prueba a abrirlo de nuevo. Tus otros borradores no se ven afectados.",
    failed_to_undo_spam: "No se pudo deshacer. Muévelo de vuelta manualmente.",
    conversation_moved_to_trash_toast: "Conversación movida a la papelera",
    failed_to_undo_trash: "No se pudo deshacer. Muévelo de vuelta manualmente.",
    message_archived: "Mensaje archivado",
    message_moved_to_trash: "Mensaje movido a la papelera",
    message_marked_as_spam: "Mensaje marcado como spam",
    undo_failed: "Inténtalo de nuevo.",
    expired: "Expirado",
    expires_in: "Expira en ",
    report_phishing: "Reportar phishing",
    suspicious: "Sospechoso",
    dangerous: "Peligroso",
    click_to_edit: "Haz clic para editar",
    write_your_message: "Escribe tu mensaje...",
    write_your_reply: "Escribe tu respuesta...",
    switch_to_rich_text: "Cambiar a texto enriquecido",
    switch_to_plain_text: "Cambiar a texto plano",
    plain_text_label: "Texto plano",
    font_size_label: "Tamaño de fuente",
    font_family_label: "Fuente",
    font_family_default: "Fuente predeterminada",
    font_family_monospace: "Monoespaciada",
    table_insert: "Insertar tabla",
    table_options: "Opciones de tabla",
    table_rows: "Filas",
    table_columns: "Columnas",
    table_show_borders: "Mostrar bordes",
    table_insert_row_above: "Insertar fila arriba",
    table_insert_row_below: "Insertar fila abajo",
    table_insert_column_before: "Insertar columna antes",
    table_insert_column_after: "Insertar columna después",
    table_delete_row: "Eliminar fila",
    table_delete_column: "Eliminar columna",
    table_delete: "Eliminar tabla",
    table_add_row: "Añadir una fila",
    table_remove_row: "Quitar una fila",
    table_add_column: "Añadir una columna",
    table_remove_column: "Quitar una columna",
    table_insert_confirm: "Insertar",
    enter_url_display_text: "Ingresa una URL y texto de visualización opcional",
    emoji: "Emoji",
    recipients: "Destinatarios",
    encrypted_attachment: "Adjunto cifrado",
    forward_attachments_changed:
      "Algunos archivos adjuntos no coinciden con los que se enviaron con el mensaje original, por lo que no se incluyen en este mensaje.",
    forward_attachments_locked:
      "A algunos archivos adjuntos les falta su clave de cifrado, por lo que no se incluyen en este mensaje.",
    forward_attachments_unavailable:
      "No se pudieron añadir algunos archivos adjuntos a este mensaje.",
    image: "Imagen",
    system_email_tip: "Este es un correo del sistema de Aster",
    chip_folder_tip: "Carpeta: {{folder}}",
    chip_label_tip: "Etiqueta: {{label}}",
    chip_domain_tip: "Enviado a una dirección de {{domain}}",
    system: "Sistema",
    failed_to_permanently_delete: "Inténtalo de nuevo.",
    failed_to_delete_emails: "Inténtalo de nuevo.",
    failed_to_mark_as_read:
      "Estos correos siguen marcados como no leídos. Inténtalo de nuevo.",
    failed_to_mark_as_unread:
      "Estos correos siguen marcados como leídos. Inténtalo de nuevo.",
    n_conversations_archived: "{{ count }} conversaciones archivadas",
    n_conversations_archived_one: "{{count}} conversación archivada",
    n_conversations_archived_other: "{{count}} conversaciones archivadas",
    n_conversations_moved_to_trash:
      "{{ count }} conversaciones movidas a la papelera",
    n_conversations_moved_to_trash_one:
      "{{count}} conversación movida a la papelera",
    n_conversations_moved_to_trash_other:
      "{{count}} conversaciones movidas a la papelera",
    n_conversations_marked_as_spam:
      "{{ count }} conversaciones marcadas como spam",
    n_conversations_marked_as_spam_one:
      "{{ count }} conversación marcada como spam",
    external_only: "Solo externo",
    all_accounts: "Todas las cuentas",
    failed_to_rotate_keys:
      "La renovación de claves no terminó. Inténtalo de nuevo. Tus claves anteriores siguen funcionando y tus datos están a salvo.",
    rotation_plan_required:
      "Tu plan no incluye la rotación de claves personalizada. Mejora tu plan para rotar tus claves.",
    rotation_keys_rejected:
      "Aster no pudo aceptar las claves nuevas. Recarga la app e inténtalo de nuevo.",
    rotation_server_unavailable:
      "No se pudo conectar con Aster. Comprueba tu conexión e inténtalo de nuevo.",
    rotation_key_generation_failed:
      "Tu dispositivo no pudo crear las claves nuevas. Cierra otras pestañas e inténtalo de nuevo.",
    rotation_identity_out_of_date:
      "La clave de identidad de tu cuenta está desactualizada, por lo que la actualización de claves no terminó. Actualiza la app de Aster en tus dispositivos e inténtalo de nuevo. Si sigue sin funcionar, contacta con el soporte.",
    read: "Leído",
    or_conjunction: "o",
    press_label: "Presiona",
    anywhere_to_open_shortcuts: "en cualquier lugar para abrir esta ventana",
    showing_shortcuts_for: "Mostrando atajos para",
    emoji_smileys: "Caritas",
    emoji_gestures: "Gestos",
    emoji_symbols: "Símbolos",
    emoji_animals: "Animales",
    emoji_food: "Comida",
    emoji_travel: "Viajes",
    emoji_objects: "Objetos",
    emoji_activities: "Actividades",
    emoji_flags: "Banderas",
    no_emojis_found: "No se encontraron emojis",
    emoji_recent: "Usados recientemente",
    item_copied: "{{ label }} copiado",
    copied_item: "Copiado {{ label }}",
    blocked_email: "Bloqueado {{ email }}",
    unblocked_email: "Desbloqueado {{ email }}",
    removed_from_allowlist: "Eliminado {{ email }} de la lista de permitidos",
    added_to_allowlist: "Añadido {{ email }} a la lista de permitidos",
    no_content: "Sin contenido",
    unblocked_count_senders: "Desbloqueados {{ count }} remitentes",
    unblocked_count_senders_one: "Desbloqueado {{ count }} remitente",
    removed_count_from_allowlist:
      "Eliminados {{ count }} de la lista de permitidos",
    failed_to_add_label: "Inténtalo de nuevo.",
    failed_to_remove_label: "Inténtalo de nuevo.",
    failed_to_move_email:
      "Este correo no se movió. Inténtalo de nuevo. El correo sigue a salvo donde estaba.",
    failed_to_add_labels: "Inténtalo de nuevo.",
    failed_to_remove_labels: "Inténtalo de nuevo.",
    failed_to_copy_to_clipboard:
      "No se copió nada en el portapapeles. Inténtalo de nuevo.",
    add_note_placeholder: "Añadir una nota...",
    add_private_note_placeholder: "Añadir una nota privada...",
    search_anything: "Buscar cualquier cosa...",
    add_recipient: "Añadir destinatario",
    enter_folder_name: "Ingresa el nombre de la carpeta",
    search_labels: "Buscar etiquetas",
    enter_label_name: "Ingresa el nombre de la etiqueta",
    leaving_aster_mail: "Saliendo de Aster Mail",
    link_dialog_title: "¿Abrir este enlace?",
    unsubscribe_dialog_title: "¿Abrir la página para cancelar la suscripción?",
    unsubscribe_dialog_body:
      "El remitente gestiona esta página. Al abrirla, el remitente sabrá que tu dirección está activa, y es posible que la página te pida una confirmación antes de cancelar la suscripción.",
    unsubscribe_dialog_open: "Abrir página",
    link_dialog_body: "Este enlace abre una página web fuera de Aster Mail.",
    link_dialog_lockdown_title: "Los enlaces no se abren en el modo de bloqueo",
    link_dialog_lockdown_body:
      "El modo de bloqueo mantiene los enlaces cerrados para que el sitio no vea tu dirección IP. Puedes copiar la dirección en su lugar.",
    link_dialog_mail_title: "¿Abrir tu app de correo?",
    link_dialog_mail_body:
      "Este enlace crea un mensaje nuevo para esta dirección en la app de correo de tu dispositivo.",
    link_dialog_blocked_title: "No se puede abrir este enlace",
    link_dialog_blocked_body:
      "Aster Mail no abre este tipo de enlace porque puede ejecutar código u ocultar su destino.",
    link_dialog_show_full: "Mostrar la dirección completa",
    link_dialog_copy: "Copiar enlace",
    link_dialog_warnings_label: "Revisa antes de abrir",
    link_dialog_warning_http:
      "Esta página web no usa una conexión segura, así que otras personas en la red pueden ver o cambiar lo que envías.",
    link_dialog_warning_lookalike:
      "Esta dirección también puede aparecer como {{host}}. Mezcla letras de distintos alfabetos, lo que puede hacer que parezca otro sitio web.",
    link_dialog_warning_mismatch:
      "El texto del enlace muestra {{shown}}, pero el enlace abre {{site}}.",
    link_dialog_warning_ip:
      "Este enlace usa una dirección numérica en lugar del nombre de un sitio web, así que es más difícil saber quién gestiona la página.",
    link_dialog_full_address: "Dirección completa",
    unlock_aster_mail: "Desbloquear Aster Mail",
    aster_mail_locked: "Aster Mail está bloqueado",
    merge_contacts: "Fusionar contactos",
    contact_sync: "Sincronización de contactos",
    sync_confirm_title: "Sincronizar contactos",
    sync_confirm_message:
      "¿Estás seguro de que quieres sincronizar tus contactos del móvil con Aster? Se importarán nuevos contactos desde tu dispositivo.",
    sync_button: "Sincronizar",
    server_url: "URL del servidor",
    from_label: "De:",
    to_label: "Para:",
    cc_label: "Cc:",
    bcc_label: "Cco:",
    received_on_label: "Recibido en:",
    date_label: "Fecha:",
    subject_label: "Asunto:",
    send_at_label: "Enviar a las:",
    received: "Recibido",
    remove_from_contacts: "Eliminar de contactos",
    messages_from_sender: "Mensajes de este remitente",
    app_lock: "Bloqueo de app",
    app_locked: "Aster Mail está bloqueado",
    wrong_pin: "PIN incorrecto",
    app_lock_locked_out: "Demasiados intentos incorrectos",
    app_lock_server_unreachable:
      "Aster Mail no puede comprobar tu PIN en este momento. Revisa tu conexión o desbloquea con tu contraseña.",
    app_lock_unlock_with_password: "Desbloquear con contraseña",
    app_lock_use_pin: "Usar PIN",
    app_lock_enter_password: "Introduce tu contraseña",
    app_lock_wrong_password: "Contraseña incorrecta. Inténtalo de nuevo.",
    app_lock_try_again_later:
      "Demasiados intentos. Espera un momento y vuelve a intentarlo.",
    app_lock_pin_reset:
      "El bloqueo de la app se desactivó en este dispositivo. Si se te pide iniciar sesión, usa tu contraseña y luego configura un PIN nuevo en Ajustes.",
    app_lock_attempts_remaining: "Quedan {{count}} intentos",
    app_lock_try_again_in: "Vuelve a intentarlo en {{s}}s",
    duress_confirm_title: "¿Seguro que quieres continuar?",
    duress_confirm_subtitle: "Borrar los datos locales",
    duress_confirm_desc:
      "Se borrarán de este dispositivo todos los correos, las claves y los datos de sesión guardados en local, y se cerrará tu sesión.",
    duress_confirm_detail:
      "Tu cuenta y tus datos cifrados siguen a salvo en los servidores de Aster. Puedes volver a iniciar sesión cuando quieras para recuperar el acceso.",
    duress_confirm_proceed: "Borrar los datos locales",
    push_notifications: "Notificaciones push",
    enabled: "Habilitado",
    haptic_feedback: "Retroalimentación háptica",
    offline_queue: "Cola sin conexión",
    pending_actions: "Acciones pendientes",
    create_new_label: "Crear nueva etiqueta",
    subtotal: "Subtotal",
    shipping: "Envío",
    tax: "Impuesto",
    discount: "Descuento",
    copy_source: "Copiar fuente",
    forwarded_message: "Mensaje reenviado",
    forwarded_message_header: "---------- Mensaje reenviado ---------",
    display_name_example: "Juan Pérez",
    blocked_content_count: "Contenido bloqueado ({{count}})",
    pick_snooze_time: "Elegir hora de posposición",
    time_label: "Hora:",
    select_date: "Seleccionar fecha",
    choose_specific_expiration: "Elegir una expiración específica",
    choose_specific_time: "Elegir una hora específica",
    to_me: "para mí",
    decrypting: "Descifrando...",
    tracking_pixels: "píxeles de rastreo",
    fonts: "fuentes",
    stylesheets: "hojas de estilo",
    font: "Fuente",
    stylesheet: "Hoja de estilo",
    tracking_pixel: "Píxel de rastreo",
    image_blocked: "Imagen bloqueada",
    tracking_pixel_blocked: "Píxel de rastreo bloqueado",
    tracking_pixels_count: "{{count}} píxeles de rastreo",
    tracking_pixels_count_one: "{{count}} píxel de rastreo",
    me: "yo",
    notification_banner_message:
      "Activa las notificaciones de escritorio para recibir avisos de correos nuevos",
    notification_banner_allow: "Permitir",
    subscriptions: "Suscripciones",
    unsubscribed_count: "Desuscritos ({{count}})",
    one_click_unsubscribe: "Cancelación con un clic compatible",
    no_unsubscribed_senders: "No unsubscribed senders",
    total: "Total",
    learn_more: "Más información",
    buy_more_storage: "Comprar más almacenamiento",
    save_failed:
      "Tus cambios no se guardaron. Revisa tu conexión e inténtalo de nuevo. La versión anterior sigue ahí.",
    block: "Bloquear",
    state_province: "Estado / Provincia",
    message_end_to_end_encrypted: "Este mensaje está cifrado de extremo a extremo.",
    files_end_to_end_encrypted:
      "Estos archivos están cifrados de extremo a extremo.",
    duplicate_send_blocked:
      "Este mensaje acaba de enviarse. Revisa tu carpeta Enviados antes de enviarlo de nuevo.",
    empty_body_error:
      "Añade un asunto o algo de texto al mensaje antes de enviar.",
    subject_too_long:
      "Tu asunto supera el límite de 998 caracteres. Usa un asunto más corto.",
    notification_banner_no_thanks: "No, gracias",
    locked_data_banner_message:
      "Algunos de tus datos cifrados más antiguos están bloqueados.",
    locked_data_banner_action: "Recuperar datos",
    locked_data_banner_dismiss: "Descartar",
    saved_contact_keys_title:
      "Aster Mail no puede abrir tus claves de contactos guardadas",
    saved_contact_keys_body:
      "Las claves guardadas de tus contactos siguen en este dispositivo, pero este inicio de sesión no puede abrirlas. Hasta que se abran, ningún contacto aparece como verificado y no puedes enviar mensajes a contactos de Aster.",
    saved_contact_keys_start_over_note:
      "Si empiezas de nuevo, las claves guardadas se eliminan de este dispositivo y tienes que volver a verificar tus contactos.",
    saved_contact_keys_keep: "Conservar las claves",
    saved_contact_keys_start_over: "Empezar de nuevo",
    saved_contact_keys_account:
      "Estas claves guardadas pertenecen a {{email}}.",
    saved_contact_keys_retry_note:
      "Si las conservas, Aster Mail lo intentará de nuevo la próxima vez que lo abras.",
    saved_contact_keys_not_you_note:
      "Si no restableciste tu contraseña, conserva las claves guardadas. Si cierras sesión en esta cuenta, se eliminan de este dispositivo.",
    saved_contact_keys_remove_note:
      "Para dejar de usar estas claves, quita esta cuenta de este dispositivo. Al quitar la cuenta se eliminan sus claves guardadas.",
    external_account_health_banner_reauth:
      "{{email}} dejó de sincronizarse. Vuelve a iniciar sesión para reanudarla.",
    external_account_health_banner_failing:
      "{{email}} lleva más de un día sin sincronizarse.",
    external_account_health_banner_multiple:
      "Algunas cuentas externas han dejado de sincronizarse.",
    external_account_health_banner_action: "Revisar",
    external_account_health_banner_dismiss: "Descartar",
    locked_mail_after_reset:
      "Este correo se cifró con las claves que tenías antes de restablecer tu contraseña. Para leerlo, recupera tus datos anteriores con tu contraseña antigua o un código de recuperación antiguo.",
    recover_data_title: "Recuperar datos",
    recover_data_description:
      "Para desbloquear datos de antes de un cambio o restablecimiento de contraseña, introduce la contraseña que usabas entonces.",
    recover_data_button: "Recuperar",
    recover_data_success: "Tus datos más antiguos están desbloqueados.",
    recover_data_no_match:
      "Esa contraseña no desbloqueó ningún dato. Prueba con otra contraseña anterior.",
    recover_data_current_password:
      "Esa es tu contraseña actual. Introduce una contraseña que usabas antes de tu último cambio de contraseña.",
    recover_data_unrecoverable_note:
      "La recuperación solo funciona con datos bloqueados por un cambio o restablecimiento de contraseña. Si nunca cambiaste ni restableciste tu contraseña, los elementos bloqueados no se pueden recuperar y puedes pedir al remitente que los vuelva a enviar.",
    recover_data_code_description:
      "Para desbloquear el correo anterior a un restablecimiento de contraseña, introduce uno de los códigos de recuperación que guardaste antes del restablecimiento.",
    recover_data_code_no_match:
      "Ese código no desbloqueó ningún dato. Introduce un código que guardaste antes del restablecimiento.",
    recover_data_partial:
      "Parte de tu correo anterior está desbloqueado. Para desbloquear el resto, introduce tu contraseña anterior.",
    recover_data_no_room:
      "Parte de tus datos antiguos está desbloqueada. Tu cuenta no tiene espacio para el resto de tus claves antiguas, así que siguen guardadas pero bloqueadas.",
    recover_data_password_partial:
      "Parte de tus datos antiguos está desbloqueada. Para desbloquear el resto, prueba otra contraseña anterior, un código de recuperación o un archivo de clave.",
    recover_data_rate_limited:
      "Demasiados intentos. Espera 30 minutos y vuelve a intentarlo.",
    recover_data_failed:
      "No se pudieron desbloquear algunos datos. Comprueba tu conexión e inténtalo de nuevo.",
    recover_data_key_file_label: "Archivo de clave",
    recover_data_key_file_description:
      "Para desbloquear correos anteriores con una clave privada que exportaste de Aster, elige el archivo .asc. Para desbloquear también los correos cifrados con PGP, introduce la contraseña que tenía tu cuenta cuando exportaste la clave.",
    recover_data_choose_file: "Elegir archivo",
    recover_data_key_file_password: "Contraseña al exportar (opcional)",
    recover_data_key_file_invalid:
      "Este archivo no es una clave privada exportada. Elige el archivo .asc que descargaste de Aster.",
    recover_data_key_file_wrong_password:
      "Esa contraseña no desbloquea este archivo de clave. Introduce la contraseña que tenía tu cuenta cuando exportaste la clave.",
    recover_data_key_file_already: "Esta clave ya está en tu cuenta.",
    recover_data_key_file_success: "Se importó tu archivo de clave.",
    recover_data_key_file_success_locked:
      "Se importó tu archivo de clave. Para desbloquear también los correos cifrados con PGP, vuelve a importarlo con la contraseña que tenía tu cuenta cuando exportaste la clave.",
    payment_past_due_message:
      "Tu último pago no se procesó. Actualiza tu método de pago para mantener tu plan.",
    payment_past_due_message_days:
      "Tu último pago no se procesó. Actualiza tu método de pago en un plazo de {{days}} días para mantener tu plan.",
    payment_past_due_action: "Actualizar pago",
    pay_now: "Pagar ahora",
    payment_past_due_pay_message:
      "Tu último pago no se completó. Paga ahora para conservar {{plan}}.",
    payment_past_due_pay_message_days:
      "Tu último pago no se completó. Paga en un plazo de {{days}} días para conservar {{plan}}.",
    ghost_label: "Fantasma",
    ghost_mode_tooltip:
      "Enviado vía Modo Fantasma. Tu dirección real fue ocultada.",
    bounced_label: "Devuelto",
    failed_label: "Falló",
    scheduled_label: "Programado",
    error_label: "Error",
    message_source: "Fuente del mensaje",
    message_not_found: "Mensaje no encontrado",
    reply_label: "Responder",
    forward_label: "Reenviar",
    carbon_copy: "Copia de carbón",
    blind_carbon_copy: "Copia oculta",
    terms_of_service: "Términos de servicio",
    privacy_policy: "Política de privacidad",
    invite_encrypted_email: "Invita a amigos a probar el correo cifrado",
    password_set: "Contraseña establecida",
    sending_as: "Enviando como",
    auto_expire_after: "Auto-expirar después de",
    n_days: "{{count}} días",
    change_password_label: "Cambiar contraseña",
    set_password_label: "Establecer contraseña",
    require_password_expiry:
      "Requiere una contraseña para ver este correo después de que expire.",
    enter_password_optional: "Ingresar contraseña (opcional)",
    developer_label: "Desarrollador",
    developer_mode_enabled: "Modo desarrollador habilitado",
    developer_mode_disabled: "Modo desarrollador deshabilitado",
    taps_to_developer_mode: "{{count}} toque(s) para modo desarrollador",
    service_workers_unregistered: "Service workers desregistrados",
    disable_developer_mode: "Desactivar modo desarrollador",
    storage_keys: "Claves de almacenamiento",
    no_contacts_found_device: "No se encontraron contactos en el dispositivo",
    no_new_contacts_imported: "No se importaron contactos nuevos",
    sender_blocked: "Remitente bloqueado",
    snooze_label: "Posponer",
    linkedin: "LinkedIn",
    twitter_x: "Twitter / X",
    github: "GitHub",
    social_links: "Redes sociales",
    attachments_label: "Adjuntos",
    custom_fields_label: "Campos personalizados",
    contact_1: "Contacto 1",
    contact_2: "Contacto 2",
    phone_colon: "Teléfono:",
    address_colon: "Dirección:",
    icon_label: "Ícono",
    color_label: "Color",
    icon_optional: "Ícono (opcional)",
    label_preview: "Vista previa de etiqueta",
    verify_setup: "Verificar configuración",
    share_aster_mail_label: "Compartir Aster Mail",
    more_actions: "Más acciones",
    compose_email_label: "Redactar correo",
    open_menu_label: "Abrir menú",
    edit_contact: "Editar contacto",
    new_contact: "Nuevo contacto",
    contact_needs_identity:
      "Añade un nombre, un correo o un número de teléfono",
    empty: "Vacío",
    disabled: "Desactivado",
    ghost_mode_title: "Modo fantasma",
    ghost_mode_description:
      "Responde desde un alias desechable. Tu dirección real queda oculta.",
    edit_folder: "Editar carpeta",
    edit_label: "Editar etiqueta",
    communication_history: "Historial de comunicación",
    no_email_history: "Aún no hay historial de correos con este contacto",
    load_more: "Cargar más",
    selected_count: "{{ count }} seleccionado(s)",
    call: "Llamar",
    email_section: "Correo",
    phone_section: "Teléfono",
    work_section: "Trabajo",
    birthday_section: "Cumpleaños",
    address_section: "Dirección",
    social_section: "Social",
    notes_section: "Notas",
    name_section: "Nombre",
    delete_confirm_phrase: "eliminar mi cuenta",
    legal_agree_prefix: "Al crear una cuenta, aceptas nuestros",
    and_word: "y",
    external_link_warning:
      "Estás a punto de salir de Aster hacia un sitio externo. Abre este enlace solo si confías en el destino.",
    dont_show_warning_again: "No mostrar este aviso de nuevo",
    unknown_label: "Desconocido",
    n_hours: "{{ count }} horas",
    one_day: "1 día",
    vault_locked: "Bóveda bloqueada",
    unlock_vault_to_view: "Desbloquea tu bóveda para ver los contactos",
    delete_contact_confirm:
      "¿Eliminar este contacto definitivamente? No se puede deshacer.",
    delete_contacts_confirm:
      "¿Eliminar este contacto definitivamente? No se puede deshacer.",
    this_contact: "este contacto",
    all_done: "Todo listo",
    continue_label: "Continuar",
    send_invite_via_email: "Enviar invitación por correo",
    copy_invite_link: "Copiar enlace de invitación",
    share_on_social: "Compartir en redes sociales",
    check_out_aster_mail:
      "Descubre Aster Mail, una forma mejor de gestionar tu correo",
    n_lines: "{{ count }} líneas",
    n_lines_one: "{{ count }} línea",
    hide_details: "Ocultar detalles",
    show_details: "Mostrar detalles",
    not_phishing: "No es phishing",
    auth_fail_banner_title: "No se pudo confirmar el remitente.",
    auth_fail_banner_body:
      "Aster no pudo confirmar que este correo venga de la dirección mostrada, y puede estar suplantado. Antes de abrir enlaces o adjuntos, verifica al remitente por otro canal. Tu cuenta no se ve afectada.",
    shipment_update: "Actualización del envío",
    track_package: "Rastrear paquete",
    tracking_number: "Número de seguimiento",
    estimated_delivery: "Entrega estimada",
    view_blocked_content_details: "Ver detalles del contenido bloqueado",
    n_images: "{{ count }} imágenes",
    n_items: "{{ count }} elementos",
    n_items_one: "{{ count }} elemento",
    ctrl_click_to_open: "Ctrl+Clic para abrir",
    user_id_label: "ID de usuario",
    platform_label: "Plataforma",
    viewport_label: "Área visible",
    screen_label: "Pantalla",
    user_agent_label: "Agente de usuario",
    cc_bcc_label: "CC/CCO",
    secured_by_aster_mail: "Asegurado por",
    press_shortcut_to_send: "Pulsa ⌘+Intro para enviar",
    session_expired_sign_in:
      "Tu sesión ha terminado. Inicia sesión de nuevo para continuar. Tus datos y borradores están guardados en el servidor.",
    signed_out_inactivity:
      "Para proteger tu cuenta, cerramos tu sesión tras un periodo de inactividad. Inicia sesión de nuevo para continuar.",
    emails_snoozed: "Correos pospuestos",
    emails_will_reappear: "{{count}} correo(s) reaparecerá(n) {{time}}",
    snoozing_emails: "Posponiendo correos...",
    no_senders_with_multiple_emails: "No hay remitentes con varios correos",
    count_emails: "{{count}} correos",
    snooze_until: "Posponer hasta",
    select_destination_folder: "Selecciona la carpeta de destino",
    no_folders_available: "No hay carpetas disponibles",
    submitting: "Enviando...",
    suspended_alert:
      "Esta cuenta se usó de una forma que incumple los {terms}.",
    suspended_alert_terms: "Términos del servicio de Aster",
    suspended_since_with_deletion:
      "Esta cuenta dejó de estar disponible el {date}. A partir del {deletion_date}, se puede considerar para su eliminación.",
    suspended_since: "Esta cuenta dejó de estar disponible el {date}.",
    suspended_reason_bulk_email:
      "Esta cuenta envió correo masivo no solicitado.",
    suspended_reason_impersonation:
      "Esta cuenta se usó para suplantar a una persona o empresa, o para engañar a otras personas.",
    suspended_reason_too_many_accounts:
      "Esta cuenta supera el número de cuentas que puede tener una persona.",
    suspended_title: "Esta cuenta está suspendida",
    suspended_appeal_hint:
      "Si crees que se trata de un error, puedes enviar una apelación. Aster revisa todas las apelaciones y responde por correo electrónico.",
    suspended_download_hint:
      "Todavía puedes descargar una copia de tus datos. Tu correo se descifra solo en este dispositivo, así que nadie más puede leer la exportación.",
    suspended_download: "Descargar tus datos",
    suspended_start_appeal: "Iniciar apelación",
    suspended_limited_access:
      "Mientras esta cuenta esté suspendida, puedes iniciar una apelación, descargar tus datos o cerrar sesión.",
    settings_disabled_suspended:
      "Los ajustes están desactivados mientras tu cuenta está suspendida. Escribe a hello@astermail.org para apelar o saber más.",
    new_email_body: "Tienes un correo nuevo",
    new_emails_body_one: "Tienes {{count}} correo nuevo",
    new_emails_body: "Tienes {{count}} correos nuevos",
    new_emails_body_other: "Tienes {{count}} correos nuevos",
    create_ghost_alias: "Crear alias fantasma",
    hide_real_address_expiry: "Oculta tu dirección real (caduca en {{days}} d)",
    sender_group_primary: "Principal",
    sender_group_aliases: "Alias",
    sender_group_custom_domains: "Dominios personalizados",
    sender_group_external: "Cuentas externas",
    sender_group_ghost: "Fantasma",
    sender_search_or_type: "Busca o escribe una dirección nueva",
    sender_group_new_address: "Dirección nueva",
    sender_invalid_typed_address:
      "Introduce una dirección válida en {{domain}}",
    sender_type_alias: "Alias",
    sender_type_domain: "Dominio",
    sender_type_external: "Externo",
    sender_type_ghost: "Fantasma",
    recovery_email_label: "Correo de recuperación",
    check_spam_folder_note:
      "¿No te llegó el correo? Mira en la carpeta de spam. El enlace caduca en 24 horas.",
    job_title_at_company: "{{ job_title }} en {{ company }}",
    export_all_contacts: "Exportar todos los contactos",
    export_filtered_count: "Exportar filtrados ({{ count }})",
    no_contacts_yet: "Aún no hay contactos",
    add_contacts_quick_email_hint:
      "Añade contactos para escribir a las personas con las que te comunicas a menudo",
    no_contacts_match: 'Ningún contacto coincide con "{{ query }}"',
    contact_count_one: "{{count}} contacto",
    contact_count_other: "{{count}} contactos",
    n_of_n_contacts: "{{ filtered }} de {{ total }}",
    contact_groups: "Grupos",
    new_group: "Nuevo grupo",
    create_contact_group: "Crear grupo",
    rename_contact_group: "Cambiar el nombre del grupo",
    delete_contact_group: "Eliminar grupo",
    contact_group_name: "Nombre del grupo",
    enter_contact_group_name: "Escribe un nombre de grupo",
    manage_contact_groups: "Gestionar grupos",
    no_contact_groups_yet: "Aún no hay grupos",
    contact_group_name_too_long:
      "Los nombres de grupo pueden tener hasta {{ max }} caracteres.",
    contact_group_already_exists: "Ya existe un grupo con este nombre.",
    contact_group_limit_reached: "Puedes crear hasta {{ max }} grupos.",
    failed_to_fetch_contact_groups:
      "Los grupos no se cargaron. Inténtalo de nuevo.",
    failed_to_save_contact_group: "El grupo no se guardó. Inténtalo de nuevo.",
    failed_to_create_contact_group: "El grupo no se creó. Inténtalo de nuevo.",
    failed_to_update_contact_groups: "La pertenencia al grupo no se actualizó.",
    contacts_added_to_group: "{{count}} contactos añadidos al grupo",
    contacts_added_to_group_one: "{{count}} contacto añadido al grupo",
    contacts_added_to_group_other: "{{count}} contactos añadidos al grupo",
    contacts_removed_from_group: "{{count}} contactos eliminados del grupo",
    contacts_removed_from_group_one: "{{count}} contacto eliminado del grupo",
    contacts_removed_from_group_other:
      "{{count}} contactos eliminados del grupo",
    send_email: "Enviar correo",
    folder_preview: "Vista previa de la carpeta",
    rename_label: "Renombrar etiqueta",
    rename_label_description: "Introduce un nuevo nombre para esta etiqueta",
    change_label_color: "Cambiar color de la etiqueta",
    change_label_icon: "Cambiar icono de la etiqueta",
    select_an_icon: "Selecciona un icono",
    delete_label: "Eliminar etiqueta",
    label_permanently_deleted_warning:
      "Esto quita la etiqueta de todos los correos que la tienen. No puedes deshacerlo. Los correos en sí permanecen en tu cuenta.",
    confirm_delete_label: "¿Seguro que quieres eliminar la etiqueta",
    add_another_email_count: "Añadir otro correo ({{current}}/{{max}})",
    n_messages_count: "{{count}} mensajes",
    n_messages_count_one: "{{count}} mensaje",
    n_messages_count_other: "{{count}} mensajes",
    unable_to_decrypt: "No se pudo abrir este mensaje",
    decrypt_session_expired_message:
      "No se pudo abrir este mensaje en este dispositivo. Suele ocurrir cuando tu sesión ha terminado. Tu mensaje y tus claves en el servidor no han cambiado.",
    decrypt_try_sign_out:
      "Para recargar tus claves, cierra sesión y vuelve a iniciarla. Si el mensaje sigue sin abrirse, escribe a hello@astermail.org.",
    files_protected_in_transit:
      "Estos archivos fueron protegidos y cifrados en tránsito.",
    changed_file_title: "Este archivo no coincide",
    changed_file_desc:
      "Este archivo no coincide con el que se envió con este mensaje, por lo que es posible que se haya reemplazado. Si no lo reconoces, no lo abras.",
    file_unverified_desc:
      "Aster no puede confirmar que este archivo no haya cambiado desde que lo importaste.",
    files_outside_encrypted_label: "Fuera del mensaje cifrado",
    files_outside_encrypted:
      "Estos archivos no forman parte del mensaje cifrado. Ábrelos solo si confías en el remitente.",
    allow_sender: "Añadir a la lista de permitidos",
    remove_from_allowlist_action: "Quitar de la lista de permitidos",
    failed_to_allow_sender:
      "Este remitente no se añadió a tu lista de permitidos. Inténtalo de nuevo.",
    account_limit_reached:
      "Has alcanzado el límite de cuentas para esta red. Si crees que es un error, escribe a hello@astermail.org.",
    account_suspended: "Cuenta suspendida",
    action_undone: "Acción deshecha",
    add_display_name_placeholder: "Agregar nombre visible",
    adding_file_would_exceed_limit:
      'Agregar "{{name}}" superaría el límite de {{size}} para los archivos adjuntos. Quita un archivo primero, o envíalo en un correo aparte.',
    advanced_toolbar: "Avanzada",
    alias_avatar_removed: "Avatar del alias eliminado",
    alias_avatar_updated: "Avatar del alias actualizado",
    alias_avatars_locked:
      "Los avatares personalizados están disponibles en los planes de pago. Mejora tu plan para activarlos.",
    alias_display_name_updated: "Nombre visible del alias actualizado",
    all_short: "Todo",
    and_n_more: "Y {{count}} más...",
    auth_fail_tooltip_dkim:
      "La firma del remitente falta o no coincide, así que Aster no puede confirmar que el mensaje no se modificara por el camino.",
    auth_fail_tooltip_dmarc: "El mensaje falló la verificación DMARC.",
    auth_fail_tooltip_intro:
      "Este mensaje falló algunas verificaciones de autenticación:",
    auth_fail_tooltip_spf: "El servidor de envío no está autorizado por SPF.",
    back_to_inbox: "Volver a la bandeja de entrada",
    blocked_items_count: "{{count}} elemento(s) bloqueado(s)",
    change_alias_avatar: "Cambiar foto de perfil",
    click_to_add_value: "Clic para agregar un valor",
    contacts_deleted: "{{ count }} contacto(s) eliminado(s)",
    contacts_starred: "{{ count }} contacto(s) marcado(s) con estrella",
    contacts_unstarred: "{{ count }} contacto(s) sin estrella",
    conversations_starred_bulk:
      "{{count}} conversación(es) marcada(s) con estrella",
    conversations_unstarred_bulk:
      "Estrella quitada de {{count}} conversación(es)",
    conversations_moved_to_inbox_bulk:
      "{{count}} conversación(es) movida(s) a la bandeja de entrada",
    conversations_marked_as_not_spam_bulk:
      "{{count}} conversación(es) marcada(s) como no spam",
    bulk_action_partially_applied:
      "{{count}} de {{total}} conversaciones actualizadas. El resto no cambió.",
    bulk_action_truncated:
      "Esta ejecución abarcó los primeros {{count}} mensajes. Vuelve a ejecutarla para abarcar el resto.",
    bulk_action_continues_in_background:
      "Los mensajes restantes se siguen actualizando en segundo plano.",
    custom_fields: "Campos personalizados",
    device_revoked:
      "Este dispositivo se quitó de tu cuenta y se cerró la sesión. Si no fuiste tú, cambia tu contraseña de inmediato en astermail.org/security.",
    display_name_too_long:
      "Este nombre visible supera el límite de longitud. Usa un nombre más corto.",
    draft_category: "Borradores",
    edit_display_name: "Editar nombre visible",
    alias_note_updated: "Nota actualizada",
    alias_websites_updated: "Sitios web actualizados",
    failed_update_alias_websites:
      "No se pudieron guardar los sitios web. Inténtalo de nuevo.",
    alias_website_invalid:
      "No parece una dirección web válida. Prueba con algo como example.com.",
    alias_websites_limit_reached:
      "Puedes guardar hasta 10 sitios web por alias.",
    add_alias_website: "Añadir sitio web",
    add_alias_website_placeholder: "Añade un sitio donde te registraste",
    alias_add_details: "Agregar detalles",
    alias_websites_count: "{{count}} sitios web",
    remove_alias_website: "Eliminar sitio web",
    failed_update_alias_note: "Inténtalo de nuevo.",
    alias_note_too_long:
      "Esta nota supera el límite de longitud. Usa una nota más corta.",
    add_alias_note_placeholder: "Agregar nota",
    edit_alias_note: "Editar nota",
    failed_save_profile_color: "Inténtalo de nuevo.",
    failed_to_change_folder_password:
      "La contraseña de la carpeta no cambió. Inténtalo de nuevo. La contraseña anterior sigue funcionando.",
    failed_to_read_named_file:
      'No se pudo leer "{{name}}". Prueba con otro archivo.',
    failed_to_remove_folder_password:
      "No se pudo quitar la contraseña de la carpeta. Inténtalo de nuevo. La carpeta sigue bloqueada.",
    failed_to_set_folder_password:
      "La contraseña de la carpeta no se guardó. Inténtalo de nuevo. El contenido de la carpeta no ha cambiado.",
    failed_update_alias_avatar:
      "El avatar de tu alias no se actualizó. Inténtalo de nuevo.",
    failed_update_alias_display_name:
      "Tu nombre visible no se actualizó. Inténtalo de nuevo.",
    file_already_attached: '"{{name}}" ya está adjunto a este correo.',
    metadata_not_removed:
      "No se pudieron eliminar los metadatos ocultos de {{names}}. El archivo se adjuntó sin cambios.",
    file_exceeds_max_size:
      '"{{name}}" supera el límite de {{size}} por archivo. Usa un archivo más pequeño o comparte un enlace.',
    file_exceeds_max_size_upgradable:
      '"{{name}}" supera el límite de {{size}} por archivo de tu plan. Al mejorar tu plan sube a {{max_size}}.',
    folder_fallback: "Carpeta",
    health_check_failed: "Inténtalo de nuevo.",
    image_load_failed:
      "Esta imagen no se cargó. Prueba a actualizar la página.",
    image_processing_failed:
      "No se pudo preparar esta imagen. Prueba con otro archivo.",
    images_count: "{{count}} imágenes",
    import_n_contacts: "Importar {{count}} contactos",
    import_one_contact: "Importar 1 contacto",
    label_fallback: "Etiqueta",
    label_system_archive: "Archivo",
    label_system_drafts: "Borradores",
    label_system_inbox: "Bandeja de entrada",
    label_system_sent: "Enviados",
    label_system_spam: "Spam",
    label_system_trash: "Papelera",
    marking_as_read_count: "Marcando {{completed}} de {{total}} como leído...",
    message_will_be_sent_shortly: "El mensaje se enviará en breve",
    more_aliases: "+{{count}} alias más",
    n_contacts_imported: "{{count}} contactos importados",
    n_contacts_imported_one: "{{count}} contacto importado",
    n_more: "+{{count}} más",
    n_more_recipients: "+{{count}} más",
    no_custom_fields_yet: "Aún no hay campos personalizados",
    not_now: "Ahora no",
    on_separator: "el",
    onboarding_checklist_domain_heading: "Usar un dominio personalizado",
    onboarding_checklist_domain_badge: "Opcional",
    onboarding_checklist_domain_get: "Obtener un dominio personalizado",
    onboarding_checklist_domain_existing: "Usar un dominio que ya tienes",
    onboarding_checklist_hide_forever:
      "Ocultar la lista de tutoriales de forma permanente",
    onboarding_checklist_shortcuts: "Atajos de teclado",
    onboarding_checklist_open: "Mostrar la lista de tutoriales",
    onboarding_checklist_close: "Cerrar la lista de tutoriales",
    onboarding_checklist_task_done: "Completado",
    onboarding_checklist_first_email: "Enviar tu primer correo",
    recovery_reminder_title: "Añade una forma de recuperar tu cuenta",
    recovery_reminder_body:
      "Aster cifra tu correo con tu contraseña, así que nadie puede restablecerla por ti. Añade un correo de recuperación para conservar el acceso.",
    recovery_reminder_action: "Añadir correo de recuperación",
    recovery_reminder_later: "Más tarde",
    recovery_reminder_dont_show_again: "No volver a mostrar",
    recovery_email_reminder: "Recordatorio del correo de recuperación",
    recovery_email_reminder_description:
      "Muestra un recordatorio en tus dispositivos hasta que añadas un correo de recuperación.",
    two_factor_prompt_banner:
      "Protege tu cuenta con la autenticación de dos factores.",
    two_factor_prompt_action: "Activar",
    two_factor_prompt_later: "Ahora no",
    recovery_codes_reminder_title: "Guarda tus códigos de recuperación",
    recovery_codes_reminder_body:
      "Aster cifra tu correo con tu contraseña, así que nadie puede restablecerla por ti. Los códigos de recuperación son la única forma de volver a tu correo cifrado.",
    recovery_codes_reminder_action: "Obtener códigos de recuperación",
    recovery_codes_low_reminder_title:
      "Te quedan pocos códigos de recuperación",
    recovery_codes_low_reminder_body:
      "Cada código funciona una vez y te quedan {{count}}. Obtén códigos nuevos para no perder el acceso.",
    recovery_codes_low_reminder_body_one:
      "Cada código funciona una vez y te queda {{count}}. Obtén códigos nuevos para no perder el acceso.",
    recovery_codes_low_reminder_action: "Obtener códigos nuevos",
    recovery_codes_refresh_title: "Obtén nuevos códigos de recuperación",
    recovery_codes_refresh_body:
      "Tus códigos de recuperación están desactualizados. Obtén códigos nuevos y guárdalos en un lugar seguro. Cuando tengas los códigos nuevos, los antiguos dejan de funcionar.",
    recovery_phrase_migrate_title: "Cambia a códigos de recuperación",
    recovery_phrase_migrate_body:
      "Las frases de recuperación van a desaparecer. Obtén códigos de recuperación ahora para poder seguir recuperando tu cuenta.",
    recovery_phrase_migrate_action: "Obtener códigos",
    plan_prompt_title: "Estás en el plan gratuito",
    plan_prompt_body:
      "Los planes de pago añaden más almacenamiento, dominios propios y alias ilimitados.",
    plan_prompt_action: "Ver planes",
    plan_prompt_dismiss: "Descartar",
    onboarding_checklist_import_mail: "Importar tu correo existente",
    onboarding_checklist_install_app: "Instalar la aplicación",
    onboarding_checklist_recovery_method:
      "Configurar un método de recuperación",
    onboarding_checklist_title: "Primeros pasos",
    one_email: "1 correo",
    pending_deletion_cancelling: "Cancelando...",
    family_2fa_title: "Se requiere autenticación de dos factores",
    family_2fa_body:
      "Tu plan familiar requiere la autenticación de dos factores. Actívala para seguir usando esta cuenta.",
    family_2fa_action: "Activar la autenticación de dos factores",
    family_2fa_sign_out: "Cerrar sesión",
    pending_deletion_days:
      "Tu cuenta se eliminará dentro de {{days}} días. Cancela la eliminación para conservar tu cuenta y recuperar el acceso a tu correo.",
    pending_deletion_body:
      "Tu cuenta está programada para eliminarse. Cancela la eliminación para conservar tu cuenta y recuperar el acceso a tu correo.",
    pending_deletion_sign_out: "Cerrar sesión",
    pending_deletion_error:
      "No se pudo restaurar tu cuenta. Inténtalo de nuevo.",
    pending_deletion_keep: "Conservar la cuenta",
    pending_deletion_title: "Eliminación de cuenta pendiente",
    permission_denied:
      "No tienes permiso para hacer eso. Si crees que es un error, contacta con tu administrador.",
    pin_preferred_sender: "Fijar remitente preferido",
    press_enter: "Presiona Enter",
    press_enter_to_view_all: "Presiona Enter para ver todo",
    print_bcc: "Cco:",
    print_cc: "Cc:",
    print_date: "Fecha:",
    print_email_title: "Impresión de correo",
    print_from: "De:",
    print_no_subject: "(Sin asunto)",
    print_to: "Para:",
    profile: "Perfil",
    recovery_email_removed: "Correo de recuperación eliminado",
    recovery_email_hidden: "Guardado en esta cuenta",
    recovery_email_delivery_description:
      "Para recibir mensajes de restablecimiento de contraseña y de la cuenta en esta dirección, Aster Mail necesita guardar una copia legible en el servidor.",
    recovery_email_delivery_allow: "Permitir correo de recuperación",
    recovery_email_delivery_allowed:
      "El correo de recuperación está activado para esta dirección.",
    recovery_email_delivery_failed:
      "No se pudo activar el correo de recuperación. Vuelve a intentarlo.",
    recovery_pdf_account: "Cuenta",
    recovery_pdf_code_used_once: "Cada código solo puede usarse una vez.",
    recovery_pdf_footer: "Aster Mail - Correo cifrado de extremo a extremo",
    recovery_pdf_generated: "Generado el",
    recovery_pdf_important_warning: "Advertencia importante",
    recovery_pdf_keep_safe: "Guarda este documento en un lugar seguro.",
    recovery_pdf_no_digital: "No guardes este documento digitalmente.",
    recovery_pdf_store_secure: "Guarda este documento en un lugar seguro.",
    recovery_pdf_title: "Códigos de recuperación de Aster",
    recovery_pdf_unrecoverable:
      "Si pierdes estos códigos y tu contraseña, tu cuenta no podrá recuperarse.",
    recovery_pdf_used: "Usado",
    recovery_pdf_your_codes: "Tus códigos de recuperación",
    recovery_text_code_used_on: "Código {{ number }} usado el: ____________",
    recovery_text_keep_safe: "Guarda estos códigos en un lugar seguro.",
    recovery_text_mark_used: "Tacha cada código después de usarlo.",
    recovery_text_no_share: "Nunca compartas estos códigos.",
    recovery_text_store_secure: "Guarda estos códigos en un lugar seguro.",
    recovery_text_title: "CÓDIGOS DE RECUPERACIÓN DE ASTER MAIL",
    recovery_text_unrecoverable:
      "Sin estos códigos, tu cuenta no puede recuperarse.",
    recovery_text_your_codes: "Tus códigos",
    remove_alias_avatar: "Eliminar foto de perfil",
    remove_recovery_email: "Eliminar correo de recuperación",
    step_up_description:
      "Por tu seguridad, confirma tu contraseña para continuar.",
    step_up_error:
      "Contraseña o código de verificación incorrectos. Inténtalo de nuevo.",
    step_up_key_needs_browser:
      "La aplicación de escritorio no puede usar llaves de seguridad ni llaves de acceso. Para hacer este cambio, abre Aster en tu navegador.",
    step_up_security_key_hint:
      "Después de escribir tu contraseña, se te pedirá que verifiques con tu llave de seguridad.",
    security_key_add_step_up_hint:
      "Después de escribir tu contraseña, verifica con una llave de seguridad que ya esté en tu cuenta. La llave nueva se agrega en el paso siguiente.",
    security_key_add_ready:
      "Conecta la llave de seguridad que quieres agregar y, luego, selecciona Continuar.",
    security_key_confirmation_expired:
      "Tu confirmación caducó. Confirma tu contraseña otra vez para continuar.",
    security_key_error_canceled:
      "Se canceló la solicitud de la llave de seguridad. Vuelve a intentarlo cuando quieras.",
    security_key_error_timed_out:
      "Se agotó el tiempo de la solicitud de la llave de seguridad. Vuelve a intentarlo y toca la llave cuando el navegador te lo pida.",
    security_key_error_already_registered:
      "Esta llave de seguridad ya está en tu cuenta. Usa otra llave.",
    security_key_error_not_supported:
      "Las llaves de seguridad no están disponibles en este navegador o en esta página. Prueba con otro navegador.",
    security_key_error_needs_pin:
      "Esta llave de seguridad no puede completar la solicitud. Si la llave no tiene PIN, configura uno y vuelve a intentarlo.",
    security_key_error_not_recognized:
      "Aster no pudo verificar una llave de seguridad que ya esté en tu cuenta. Conecta una llave que ya hayas agregado, no la nueva, y vuelve a intentarlo.",
    security_key_error_failed:
      "Ocurrió un problema con la llave de seguridad. Vuelve a intentarlo.",
    save_recovery_codes_dialog: "Guardar códigos de recuperación",
    save_recovery_codes_title: "Códigos de recuperación de Aster Mail",
    scanning_mailbox: "Analizando buzón...",
    scheduled_category: "Programado",
    search_failed_try_again:
      "La búsqueda no se completó. Inténtalo de nuevo en un momento.",
    search_load_failed_try_again:
      "No se pudieron cargar tus correos para la búsqueda. Inténtalo de nuevo. Tu correo está a salvo.",
    select_label: "Seleccionar etiqueta",
    select_none: "Sin selección",
    select_read: "Seleccionar leídos",
    select_starred: "Seleccionar con estrella",
    select_unread: "Seleccionar no leídos",
    select_unstarred: "Seleccionar sin estrella",
    sender_invalid: "Remitente inválido",
    sender_invalid_desc:
      "Este mensaje está firmado, pero la firma no coincide con la identidad que publica el remitente. Puede que se haya modificado o que lo haya enviado otra persona. Antes de actuar sobre algo importante, confírmalo por otro canal.",
    sender_invalid_short: "La firma no coincide",
    sender_no_keys: "No se pudo comprobar la identidad de este remitente",
    sender_no_keys_desc:
      "No se pudo consultar la identidad de este remitente, así que Aster no puede confirmar que el mensaje venga de él. Ten cuidado con cualquier contenido sensible.",
    sender_unsigned: "Mensaje sin firmar",
    sender_unsigned_desc:
      "Este mensaje no está firmado, así que Aster no puede confirmar que venga de este remitente. Ten cuidado con cualquier contenido sensible.",
    sender_signed: "Firmado",
    sender_signed_desc:
      "Este mensaje está firmado con la clave publicada del remitente. Aster no puede confirmar que la firma abarque el asunto, el nombre del remitente, los destinatarios ni la fecha.",
    sender_verified: "Remitente verificado",
    sender_verified_desc:
      "El remitente fue verificado mediante firma criptográfica.",
    sending_in_seconds: "Enviando en {{seconds}} segundos...",
    sending_in_one_second: "Enviando en 1 segundo...",
    simple_toolbar: "Simple",
    star_selected: "Marcar selección con estrella",
    stop: "Detener",
    switch_to_advanced: "Cambiar a modo avanzado",
    switch_to_simple: "Cambiar a modo simple",
    time_days_short: "d",
    time_hours_short: "h",
    time_minutes_short: "min",
    time_seconds_short: "s",
    to_recipient: "Para",
    trash_empty_failed:
      "No se pudo vaciar la Papelera. Inténtalo de nuevo en un momento. No se eliminó nada.",
    uncategorized: "Sin categoría",
    unknown_error: "Algo salió mal. Inténtalo de nuevo.",
    unknown_merchant: "Comerciante desconocido",
    unsaved_changes_title: "¿Descartar los cambios?",
    unsaved_changes_body:
      "Los datos que has introducido no están guardados. Si cierras el formulario ahora, los perderás.",
    unknown_sender: "Remitente desconocido",
    unlock_with_biometry: "Desbloquear con {{name}}",
    unpin_preferred_sender: "Desfijar remitente preferido",
    use_biometry_to_unlock: "Usar {{name}} para desbloquear",
    wkd_encrypted_description: "Este mensaje fue cifrado mediante WKD.",
    x_of_y: "{{current}} de {{total}}",
    yourname_placeholder: "Tu nombre",
    or: "o",
    help: "Ayuda",
    go_to_inbox: "Ir a la bandeja de entrada",
    removing: "Quitando...",
    upgrade_tooltip: "Consigue más almacenamiento, alias y dominios propios",
    dns_host_leave_blank: "Déjalo en blanco",
    dns_host_provider_hint:
      "{{provider}} usa este formato en el campo del host. Cópialo exactamente como se muestra.",
    dns_host_zone_hint:
      "Este nombre de host es relativo a {{zone}}, el dominio donde administras los registros DNS.",
    dns_full_record_name: "Nombre completo del registro",
    purchase_congrats_title: "Enhorabuena",
    recipient_key_outdated: "La clave del destinatario está obsoleta",
    recipient_key_outdated_desc:
      "La clave publicada de este destinatario está caducada o no es válida, así que el mensaje no puede cifrarse de extremo a extremo. Se enviará protegido solo en tránsito.",
    post_quantum_unavailable_title: "¿Enviar sin cifrado poscuántico?",
    post_quantum_send_anyway: "Enviar de todos modos",
    key_trust_change_title: "La clave de cifrado cambió",
    key_trust_change_message:
      "La clave de cifrado de {{recipients}} cambió desde la última consulta. Comprueba la nueva huella con el destinatario por otro canal antes de enviar.",
    key_trust_change_detail: "{{email}}: antes {{prior}}, ahora {{current}}.",
    key_trust_unreadable_message:
      "La clave de cifrado guardada de {{recipients}} no se puede leer en este dispositivo. Comprueba la huella actual con el destinatario por otro canal antes de enviar.",
    key_trust_unreadable_detail: "{{email}}: ahora {{current}}.",
    key_trust_own_message:
      "La clave de cifrado de tu dirección {{recipients}} cambió. Si no restableciste tus claves ni configuraste un dispositivo nuevo, no confíes en la nueva clave.",
    key_trust_change_confirm: "Confiar en la nueva clave",
    key_trust_missing_title: "No se encontró la clave de cifrado",
    key_trust_missing_message:
      "{{recipients}} tenía una clave de cifrado guardada en este dispositivo, pero ahora no hay ninguna clave disponible. Si continúas, este mensaje se envía sin cifrado de extremo a extremo. Compruébalo con el destinatario por otro canal antes de enviar.",
    key_trust_missing_detail: "{{email}}: era {{prior}}.",
    key_trust_missing_unreadable_detail:
      "{{email}}: la clave guardada no se puede leer.",
    key_trust_missing_confirm: "Enviar sin cifrado",
    key_trust_external_title: "¿Enviar sin cifrado de extremo a extremo?",
    key_trust_external_message:
      "Este dispositivo tiene un registro de cifrado de extremo a extremo para {{recipients}}, pero el servidor indica ahora una dirección externa a Aster. Si continúas, este mensaje se envía sin cifrado de extremo a extremo y el servidor puede leerlo. Compruébalo con el destinatario por otro canal antes de enviar.",
    key_trust_account_key_detail:
      "{{email}} clave de la cuenta: era {{prior}}, ahora {{current}}.",
    key_trust_identity_key_detail:
      "{{email}} clave de identidad: era {{prior}}, ahora {{current}}.",
    key_trust_account_key_new_detail:
      "{{email}} clave de la cuenta: ahora {{current}}, sin confirmar antes.",
    key_trust_identity_key_new_detail:
      "{{email}} clave de identidad: ahora {{current}}, sin confirmar antes.",
    key_trust_first_files_title: "Primer envío de archivos",
    key_trust_first_files_message:
      "Todavía no has enviado archivos a {{recipients}} desde este dispositivo. Para comprobar antes la clave de cifrado, compara la huella con esa persona por otro medio. También puedes continuar sin compararla.",
    key_trust_earlier_contact_title: "Comprueba la clave antes de enviar archivos",
    key_trust_earlier_contact_message:
      "Para comprobar la clave de cifrado de {{recipients}}, compara la huella con esa persona por otro medio. También puedes continuar sin compararla. Es posible que Aster Mail lo pregunte una vez por un contacto que tenías antes de esta actualización.",
    key_trust_unconfirmed_title: "Clave de cifrado sin confirmar",
    key_trust_unconfirmed_message:
      "Este dispositivo no ha confirmado la clave de cifrado de {{recipients}}. Antes de continuar, compara la huella con esa persona por otro medio.",
    key_trust_unconfirmed_detail: "Huella actual de {{email}}: {{current}}.",
    key_trust_undated_detail:
      "No se puede confirmar la fecha de firma de la nueva clave de {{email}}, pero una clave que guardaste antes sí tenía una.",
    key_trust_account_only_detail:
      "{{email}} usó el cifrado de Aster en correos que recibiste, pero ahora solo hay publicada una clave de cuenta.",
    key_trust_unsigned_detail:
      "No se pudo confirmar esta clave nueva con la clave de cuenta que guardaste de {{email}}. Esto ocurre cuando un contacto restablece su cuenta o renueva las claves de la cuenta, pero también es posible que otra persona haya publicado la clave. Antes de confiar en ella, contacta con {{email}} por otro medio y compara la clave. Si confías en ella, una comprobación anterior del número de seguridad deja de ser válida.",
    key_trust_unconfirmed_confirm: "Confiar en la clave",
    post_quantum_downgrade_title:
      "¿Enviar sin las claves poscuánticas esperadas?",
    post_quantum_downgrade_message:
      "{{recipients}} publica claves poscuánticas, pero Aster no encontró ninguna que pueda confirmar para este mensaje. Puede deberse a un problema del servidor o a una manipulación de la búsqueda de claves. Para mantener la protección poscuántica, cancela e inténtalo de nuevo más tarde.",
    post_quantum_unverified_message:
      "Aster no pudo confirmar las claves poscuánticas de {{recipients}}, así que este mensaje solo puede usar el cifrado de extremo a extremo estándar. Inténtalo de nuevo en un momento o pídele que abra Aster para volver a publicar sus claves.",
    post_quantum_unavailable_message:
      "{{recipients}} todavía no ha publicado claves poscuánticas, así que este mensaje solo puede usar el cifrado de extremo a extremo estándar. Pídele que abra Aster o actualice su app para volver a activar la protección poscuántica.",
    too_many_attachments:
      "Un correo puede llevar {{count}} archivos adjuntos. Envía el resto en otro correo.",
    more_folders_one: "{{count}} carpeta más",
    more_folders_other: "{{count}} carpetas más",
    more_labels_one: "{{count}} etiqueta más",
    more_labels_other: "{{count}} etiquetas más",
    more_aliases_one: "{{count}} alias más",
    more_aliases_other: "{{count}} alias más",
    in_x_minutes_one: "En {{count}} minuto",
    in_x_minutes_other: "En {{count}} minutos",
    minutes_remaining_one: "Queda {{count}} minuto",
    minutes_remaining_other: "Quedan {{count}} minutos",
    hours_remaining_one: "Queda {{count}} hora",
    hours_remaining_other: "Quedan {{count}} horas",
    days_remaining_one: "Queda {{count}} día",
    days_remaining_other: "Quedan {{count}} días",
    weeks_remaining_one: "Queda {{count}} semana",
    weeks_remaining_other: "Quedan {{count}} semanas",
    minutes_ago_long_one: "hace {{count}} minuto",
    minutes_ago_long_other: "hace {{count}} minutos",
    hours_ago_long_one: "hace {{count}} hora",
    hours_ago_long_other: "hace {{count}} horas",
    days_ago_long_one: "hace {{count}} día",
    days_ago_long_other: "hace {{count}} días",
    weeks_ago_long_one: "hace {{count}} semana",
    weeks_ago_long_other: "hace {{count}} semanas",
    months_ago_long_one: "hace {{count}} mes",
    months_ago_long_other: "hace {{count}} meses",
    emails_marked_as_read_one: "{{count}} correo marcado como leído",
    emails_marked_as_read_other: "{{count}} correos marcados como leídos",
    emails_archived_one: "{{count}} correo archivado",
    emails_archived_other: "{{count}} correos archivados",
    emails_moved_to_trash_one: "{{count}} correo movido a la papelera",
    emails_moved_to_trash_other: "{{count}} correos movidos a la papelera",
    emails_starred_one: "{{count}} correo destacado",
    emails_starred_other: "{{count}} correos destacados",
    emails_unstarred_one: "{{count}} correo sin destacar",
    emails_unstarred_other: "{{count}} correos sin destacar",
    emails_permanently_deleted_one:
      "{{count}} correo eliminado permanentemente",
    emails_permanently_deleted_other:
      "{{count}} correos eliminados permanentemente",
    emails_snoozed_until_one: "{{count}} correo pospuesto hasta {{time}}",
    emails_snoozed_until_other: "{{count}} correos pospuestos hasta {{time}}",
    emails_added_to_folder_one: "{{count}} correo añadido a {{folder}}",
    emails_added_to_folder_other: "{{count}} correos añadidos a {{folder}}",
    emails_will_reappear_one: "{{count}} correo volverá a aparecer {{time}}",
    emails_will_reappear_other:
      "{{count}} correos volverán a aparecer {{time}}",
    drafts_deleted_one: "{{count}} borrador eliminado permanentemente",
    drafts_deleted_other: "{{count}} borradores eliminados permanentemente",
    spam_emails_moved_to_trash_one:
      "{{count}} correo de spam movido a la papelera",
    spam_emails_moved_to_trash_other:
      "{{count}} correos de spam movidos a la papelera",
    spam_emails_permanently_deleted_one:
      "{{count}} correo de spam eliminado permanentemente",
    spam_emails_permanently_deleted_other:
      "{{count}} correos de spam eliminados permanentemente",
    newsletters_archived_one: "{{count}} boletín archivado",
    newsletters_archived_other: "{{count}} boletines archivados",
    conversations_marked_as_spam_bulk_one:
      "{{count}} conversación marcada como spam",
    conversations_restored_bulk_one: "{{count}} conversación restaurada",
    conversations_snoozed_bulk_one: "{{count}} conversación pospuesta",
    conversations_marked_as_read_bulk_one:
      "{{count}} conversación marcada como leída",
    conversations_marked_as_unread_bulk_one:
      "{{count}} conversación marcada como no leída",
    conversations_starred_bulk_one: "{{count}} conversación destacada",
    conversations_unstarred_bulk_one: "{{count}} conversación sin destacar",
    conversations_moved_to_inbox_bulk_one:
      "{{count}} conversación movida a Recibidos",
    conversations_marked_as_not_spam_bulk_one:
      "{{count}} conversación marcada como no spam",
    conversations_removed_from_folder_one:
      "{{count}} conversación eliminada de {{folder}}",
    conversations_moved_to_folder_one:
      "{{count}} conversación movida a {{folder}}",
    conversations_removed_label_one:
      "{{count}} conversación: etiqueta {{label}} eliminada",
    conversations_added_label_one:
      "{{count}} conversación: etiqueta {{label}} añadida",
    conversations_marked_as_spam_bulk_other:
      "{{count}} conversaciones marcadas como spam",
    conversations_restored_bulk_other: "{{count}} conversaciones restauradas",
    conversations_snoozed_bulk_other: "{{count}} conversaciones pospuestas",
    conversations_marked_as_read_bulk_other:
      "{{count}} conversaciones marcadas como leídas",
    conversations_marked_as_unread_bulk_other:
      "{{count}} conversaciones marcadas como no leídas",
    conversations_starred_bulk_other: "{{count}} conversaciones destacadas",
    conversations_unstarred_bulk_other: "{{count}} conversaciones sin destacar",
    conversations_moved_to_inbox_bulk_other:
      "{{count}} conversaciones movidas a Recibidos",
    conversations_marked_as_not_spam_bulk_other:
      "{{count}} conversaciones marcadas como no spam",
    conversations_removed_from_folder_other:
      "{{count}} conversaciones eliminadas de {{folder}}",
    conversations_moved_to_folder_other:
      "{{count}} conversaciones movidas a {{folder}}",
    conversations_removed_label_other:
      "{{count}} conversaciones: etiqueta {{label}} eliminada",
    conversations_added_label_other:
      "{{count}} conversaciones: etiqueta {{label}} añadida",
    contacts_deleted_one: "{{count}} contacto eliminado",
    contacts_deleted_other: "{{count}} contactos eliminados",
    contacts_starred_one: "{{count}} contacto destacado",
    contacts_starred_other: "{{count}} contactos destacados",
    contacts_unstarred_one: "{{count}} contacto sin destacar",
    contacts_unstarred_other: "{{count}} contactos sin destacar",
    taps_to_developer_mode_one: "{{count}} toque para el modo de desarrollador",
    taps_to_developer_mode_other:
      "{{count}} toques para el modo de desarrollador",
    delete_contacts_confirmation_one:
      "¿Eliminar {{count}} contacto? Esta acción no se puede deshacer.",
    delete_contacts_confirmation_other:
      "¿Eliminar {{count}} contactos? Esta acción no se puede deshacer.",
    sender_count_one: "{{count}} remitente",
    sender_count_other: "{{count}} remitentes",
    email_count_one: "{{count}} correo",
    email_count_other: "{{count}} correos",
    file_count_one: "{{count}} archivo",
    file_count_other: "{{count}} archivos",
    emails_from_senders_archived_one:
      "Se archivó {{count}} correo de {{senders}}",
    emails_from_senders_archived_other:
      "Se archivaron {{count}} correos de {{senders}}",
    emails_from_senders_deleted_one:
      "Se eliminó {{count}} correo de {{senders}}",
    emails_from_senders_deleted_other:
      "Se eliminaron {{count}} correos de {{senders}}",
    app_lock_attempts_remaining_one: "Queda {{count}} intento",
    app_lock_attempts_remaining_other: "Quedan {{count}} intentos",
    sender_count: "{{count}} remitentes",
    email_count: "{{count}} correos",
    file_count: "{{count}} archivos",
    images_count_one: "{{count}} imagen",
    images_count_other: "{{count}} imágenes",
    contact_count: "{{count}} contactos",
    tray_show: "Mostrar Aster Mail",
    tray_quit: "Salir",
    tray_troubleshooting: "Problemas de pantalla (ventana en blanco o negra)",
    tray_compat_on: "Usar el modo de compatibilidad y reiniciar (se mantiene)",
    tray_compat_off:
      "Usar aceleración por hardware y reiniciar (predeterminado)",
    tray_display_reset: "Borrar la caché de pantalla y reiniciar",
    push_new_message: "Tienes un mensaje nuevo",
    new_reaction_body: "Tienes una reacción nueva",
    too_many_recipients_in_field:
      "Cada uno de los campos Para, Cc y Cco admite hasta {{max}} direcciones. Para enviar este mensaje, mueve algunas direcciones a un segundo mensaje.",
    too_many_recipients_in_message:
      "Un mensaje admite hasta {{max}} direcciones entre Para, Cc y Cco. Divide la lista en mensajes más pequeños.",
    credit_balance_changed:
      "Tu saldo de créditos cambió mientras el pago estaba abierto. Cierra el pago y empieza de nuevo para aplicar los créditos que tienes ahora.",
    contact_encryption_info:
      "Cuando un contacto publica una clave pública verificada, Aster cifra automáticamente el correo que le envías.",
    contacts_in_trash_notice:
      "Los contactos de la papelera se eliminan definitivamente a los 30 días.",
    delete_group_confirmation:
      "Si eliminas «{{name}}», el grupo desaparece. Los contactos que contiene siguen en tu libreta de direcciones.",
    discard_new_contact_message:
      "El contacto que empezaste todavía no está guardado. Si abres otro contacto ahora, lo pierdes.",
    export_selection_csv: "Exportar como CSV",
    export_selection: "Exportar la selección",
    group_empty_hint:
      "Para llenar este grupo, selecciona contactos en la pestaña Contactos y elige Añadir al grupo.",
    group_modal_description:
      "Crea grupos para escribir a varios contactos a la vez.",
    merge_contacts_hint:
      "Elige los datos que quieres conservar. Los demás contactos pasan a la papelera.",
    no_contact_details:
      "Este contacto todavía no tiene datos. Elige Editar para añadirlos.",
    preview_contact: "Ver contacto",
    share_contact_via_email: "Adjuntar a un correo nuevo",
    share_contact_device: "Compartir con otra app",
    undo_change: "Deshacer el cambio",
    biometry_fingerprint: "la huella digital",
    biometry_face_recognition: "el reconocimiento facial",
    biometry_iris: "el iris",
    biometry_generic: "la biometría",
    share_via: "Compartir mediante",
    zip_archive: "Archivo ZIP",
  },
  settings: {
    referral_load_failed:
      "No se pudieron cargar los detalles de tu invitación.",
    sandbox_off_by_setting_notice:
      "Esta ventana se ejecuta sin su entorno aislado porque una variable de entorno lo desactivó.",
    sandbox_off_notice:
      "Esta ventana se ejecuta sin su entorno aislado. Para activarlo, instala bubblewrap y reinicia Aster Mail.",
    bill_thanks_title: "Gracias por apoyar a Aster",
    bill_thanks_body:
      "Tu apoyo ayuda a que un equipo pequeño siga construyendo Aster.",
    bill_thanks_free_title: "Gracias por usar Aster",
    bill_thanks_free_body:
      "Un equipo pequeño construye Aster con cuidado. Mejora tu plan cuando necesites más almacenamiento, alias o dominios personalizados.",
    bill_attachments: "Adjuntos",
    bill_dedicated_support: "Soporte dedicado",
    bill_early_access: "Acceso anticipado a nuevas funciones",
    bill_encrypted_export: "Exportación cifrada",
    bill_external_accounts: "Cuentas externas",
    bill_key_rotation: "Rotación de claves",
    bill_members: "Miembros",
    bill_priority_support: "Soporte prioritario",
    bill_protected_folders: "Carpetas protegidas",
    bill_receipt_tracking: "Seguimiento de recibos",
    bill_shared_aliases: "Alias compartidos",
    bill_shared_storage: "Almacenamiento compartido",
    bill_tracker_protection: "Protección contra rastreadores",
    bill_action_required: "Acción necesaria",
    bill_add_funds: "Añadir fondos",
    bill_add_funds_body:
      "El saldo paga las renovaciones y los complementos antes de cobrar a tu tarjeta.",
    bill_add_more_storage: "Añadir más almacenamiento",
    bill_aliases: "Alias",
    bill_all_good: "Todo en orden",
    bill_almost_at_limit: "Casi al límite",
    bill_almost_full: "Casi lleno",
    bill_billed_monthly: "Se cobra cada mes. Cancela cuando quieras.",
    bill_billed_yearly: "{{total}} cobrados una vez al año",
    bill_bonus: "+{{amount}} de bonificación",
    bill_buy: "Comprar",
    bill_cancels_on: "Termina el {{date}}",
    bill_compare_plans: "Comparar planes",
    bill_credits: "Saldo",
    bill_current_plan: "Plan actual",
    bill_custom_domains: "Dominios personalizados",
    bill_family: "Familia",
    bill_history: "Historial de facturación",
    bill_individual: "Individual",
    bill_limit_reached: "Límite alcanzado",
    bill_manage_plan: "Gestionar plan",
    bill_of: "{{used}} de {{limit}}",
    bill_paid_until_crypto: "Pagado hasta el {{date}}",
    bill_pay_monthly: "Pagar mensualmente",
    bill_pay_with_card: "Pagar con tarjeta",
    bill_pay_with_crypto: "Pagar con cripto",
    bill_pay_yearly: "Pagar anualmente",
    bill_payment: "Método de pago",
    bill_payment_subtitle: "Tarjetas y datos de facturación",
    bill_plans: "Planes",
    bill_recent_transactions: "Transacciones recientes",
    bill_recommended: "Recomendado",
    bill_renew_with_crypto: "Renovar con cripto",
    bill_renews_on: "Se renueva el {{date}}",
    bill_save_percent: "Ahorra un {{percent}} %",
    bill_status_active: "Activo",
    bill_status_canceled: "Cancelado",
    bill_status_ends: "Termina el {{date}}",
    bill_status_payment_needed: "Pago pendiente",
    bill_top_up: "Recargar",
    bill_top_ups_unavailable: "Las recargas no están disponibles ahora mismo.",
    bill_up_to: "Hasta {{count}}",
    bill_update_payment: "Actualizar",
    bill_upgrade: "Mejorar",
    bill_use_credits_renewals: "Usar el saldo para renovaciones",
    bill_use_credits_renewals_body:
      "Tu saldo se aplica antes de cobrar a tu tarjeta.",
    alias_sent_mail_label: "Correo enviado",
    alias_sent_mail_desc:
      "Consulta los mensajes que enviaste desde esta dirección.",
    account_enabled_tooltip: "Esta cuenta se está sincronizando.",
    account_pause_tooltip: "Pausar la sincronización",
    account_resume_tooltip: "Reanudar la sincronización",
    app_password_create_link: "Crear una contraseña de aplicación",
    app_password_required: "Se necesita una contraseña de aplicación",
    category_newsletters: "Boletines",
    gmail_sync_continue: "Continuar",
    gmail_sync_open_google: "Abrir los ajustes de la cuenta",
    gmail_sync_setup_button: "Ver cómo se hace",
    gmail_sync_step_3:
      "En los ajustes de tu correo, marca «Mostrar en IMAP» para «Todos», «Enviados» y tus etiquetas, y ajusta los límites de tamaño de las carpetas en «No limitar».",
    gmail_sync_step_4:
      "Escribe tu dirección de correo y pega la contraseña de aplicación en Aster.",
    gmail_sync_title: "Crear una contraseña de aplicación",
    gmail_wizard_password_label: "Contraseña de aplicación",
    gmail_wizard_progress: "Paso {{current}} de {{total}}",
    gmail_wizard_reveal_password: "Mostrar la contraseña de aplicación",
    gmail_wizard_step_1_action: "Abrir la verificación en dos pasos",
    gmail_wizard_step_1_title: "Activa la verificación en dos pasos",
    gmail_wizard_step_2_title: "Crea una contraseña de aplicación",
    gmail_wizard_step_3_title: "Haz que todo tu correo esté disponible",
    gmail_wizard_step_4_title: "Escribe tu dirección de correo",
    gmail_wizard_title: "Conecta tu buzón",
    last_sync_tooltip: "Cuándo se sincronizó esta cuenta por última vez",
    show_reply_buttons: "Mostrar botones de respuesta",
    show_reply_buttons_description:
      "Muestra los botones Responder y Reenviar debajo de cada mensaje. Puedes seguir respondiendo desde el menú del mensaje o con atajos de teclado.",
    show_inbox_footer: "Mostrar pie de la lista de correo",
    show_inbox_footer_description:
      "Muestra el uso de almacenamiento, los enlaces legales y la actividad reciente de dispositivos debajo de tu lista de correo.",
    show_side_panel: "Mostrar el panel lateral",
    sync_now_tooltip: "Sincronizar ahora",
    purge_locked_folder_on_delete: "Purgar contenido de carpetas protegidas",
    purge_locked_folder_on_delete_description:
      "Preselecciona la destrucción permanente del correo cuando eliminas una carpeta protegida con contraseña",
    settings_view_mode: "Vista de configuración",
    settings_view_mode_description:
      "Abrir la configuración como página completa o ventana emergente",
    quick_settings: "Configuración",
    see_all_settings: "Ver toda la configuración",
    quick_inbox_list: "Lista de la bandeja",
    quick_layout: "Diseño",
    quick_pane_hidden: "Oculto",
    quick_more_appearance: "Más temas",
    quick_preview_text: "Texto de vista previa",
    quick_sender_pictures: "Fotos del remitente",
    quick_inbox_categories: "Categorías de la bandeja de entrada",
    quick_manage_categories: "Gestionar categorías",
    quick_categories_turned_on: "Categorías de la bandeja de entrada activadas",
    quick_categories_turned_off:
      "Categorías de la bandeja de entrada desactivadas",
    sender_pictures: "Fotos del remitente",
    date_headers: "Encabezados de grupo",
    date_headers_description:
      "Agrupa los correos bajo encabezados como Hoy y Semana pasada o, al ordenar por remitente, bajo cada remitente. Cada encabezado puede contraer su grupo.",
    sender_pictures_description:
      "Muestra la foto o las iniciales del remitente junto a cada mensaje de tu bandeja de entrada.",
    sender_logos: "Logotipos de empresas",
    sender_logos_description:
      "Muestra los logotipos de las empresas que te escriben. Aster Mail obtiene cada logotipo a través de su servidor con el dominio del remitente.",
    fam_welcome_step1_title: "Bienvenido a tu plan familiar",
    fam_welcome_step1_desc:
      "Cada persona de tu familia tiene su propia bandeja privada y cifrada, separada de la tuya.",
    fam_welcome_step1_point1:
      "Cada miembro recibe su propia dirección @{{domain}}",
    fam_welcome_step1_point2:
      "Los miembros no pueden ver los correos de los demás",
    fam_welcome_step1_point3: "Cifrado poscuántico entre cuentas de Aster",
    fam_welcome_step2_title:
      "Un solo almacenamiento compartido, tú lo controlas",
    fam_welcome_step2_desc:
      "Tu plan incluye un almacenamiento compartido. Decide cuánto recibe cada miembro y ajústalo cuando quieras.",
    fam_welcome_step2_point1:
      "Asigna almacenamiento a cada miembro al invitarlo",
    fam_welcome_step2_point2:
      "Mueve almacenamiento entre miembros con un control deslizante",
    fam_welcome_step2_point3: "Los miembros solo ven su propio uso, nada más",
    fam_welcome_step3_title: "Seguridad para toda la familia",
    fam_welcome_step3_desc:
      "Define políticas que se aplican a todos los miembros: exige 2FA, limita las sesiones y controla el acceso.",
    fam_welcome_step3_point1:
      "Exige autenticación de dos factores a todos los miembros",
    fam_welcome_step3_point2:
      "Configura tiempos de sesión y límites de dispositivos para todos",
    fam_welcome_step3_point3:
      "Consulta registros de actividad y cumplimiento de un vistazo",
    fam_welcome_summary: "{{count}} miembros · {{storage}}",
    fam_welcome_setup: "Configurar familia",
    fam_welcome_step_aria: "Paso {{number}}: {{title}}",
    account_recovery_title: "Recuperación de cuenta",
    account_recovery_desc:
      "Métodos que te permiten volver a entrar en tu cuenta y desbloquear tus datos cifrados si olvidas tu contraseña.",
    recovery_status_protected: "Restauración completa protegida",
    recovery_status_protected_desc:
      "Tienes un método de recuperación de datos. Si olvidas tu contraseña no perderás tu correo cifrado.",
    recovery_status_at_risk:
      "En riesgo: sin método de recuperación sin conexión",
    recovery_status_at_risk_desc:
      "Sin códigos de recuperación, olvidar tu contraseña bloquea tu correo cifrado de forma permanente.",
    recovery_codes_row: "Códigos de recuperación",
    recovery_codes_row_desc:
      "Códigos de un solo uso que restauran tu cuenta y todos los datos cifrados.",
    recovery_codes_generate: "Obtener códigos",
    recovery_codes_regenerate: "Obtener códigos nuevos",
    recovery_codes_regenerate_warning:
      "Tus códigos actuales dejan de funcionar en cuanto obtienes otros nuevos.",
    recovery_codes_show: "Mostrar códigos",
    recovery_codes_get_new_title: "¿Obtener códigos de recuperación nuevos?",
    recovery_codes_confirm_title: "Confirma que eres tú",
    recovery_codes_confirm_desc:
      "Introduce tu contraseña para ver tus códigos de recuperación.",
    recovery_codes_title: "Tus códigos de recuperación",
    recovery_codes_status:
      "Creados el {{date}}. Quedan {{remaining}} de {{total}}.",
    recovery_codes_short_notice:
      "Tus códigos de recuperación usan un formato anterior y más corto. Siguen funcionando. Para una mayor protección, obtén códigos nuevos cuando te venga bien.",
    recovery_codes_mismatch_notice:
      "Tus códigos de recuperación guardados no coinciden con esta cuenta, por lo que la copia de seguridad de recuperación no puede actualizarse. Para solucionarlo, obtén códigos nuevos. No cambia nada hasta que lo hagas.",
    recovery_codes_unconfirmed_notice:
      "Tus nuevos códigos de recuperación no están confirmados, así que no dependas de ninguna copia que hayas guardado. Obtén códigos nuevos e introduce tu contraseña para terminar.",
    recovery_codes_low:
      "Te quedan pocos códigos de recuperación. Obtén códigos nuevos para no perder el acceso.",
    recovery_codes_used: "Usado",
    recovery_codes_unavailable:
      "Tus códigos no están guardados en este dispositivo. Obtén códigos nuevos para verlos.",
    recovery_method_active: "Activo",
    recovery_method_not_set: "Sin configurar",
    recovery_codes_saved_confirm:
      "Guarda los nuevos códigos antes de cerrar. Solo se muestran una vez.",
    recovery_codes_saved_checkbox:
      "He guardado mis códigos de recuperación en un lugar seguro.",
    recovery_codes_backup_ahead:
      "No se pudieron guardar tus códigos de recuperación porque este dispositivo tiene una copia de recuperación más reciente que la del servidor. Ponte en contacto con el soporte.",
    recovery_codes_archived_pending:
      "No se pudieron guardar tus códigos de recuperación porque las claves antiguas de tu cuenta cambiaron durante el guardado. Inténtalo de nuevo.",
    recovery_codes_archived_rate_limited:
      "Tu cuenta alcanzó el límite de intentos con códigos de recuperación. Espera 30 minutos y vuelve a intentarlo.",
    recovery_codes_archived_kept:
      "Tus códigos de recuperación actuales no pueden abrir algunas claves antiguas de tu cuenta. Para conservar el acceso al correo antiguo, restaura esas claves con los códigos que guardaste antes y luego crea códigos nuevos.",
    recovery_codes_save_failed:
      "No se pudieron guardar tus códigos de recuperación en el servidor. Inténtalo de nuevo.",
    recovery_codes_required_save_desc:
      "Guarda estos códigos nuevos en un lugar seguro. No funcionan hasta que confirmes tu contraseña en el siguiente paso. Mientras tanto, tus códigos actuales siguen funcionando.",
    recovery_codes_required_verify_desc:
      "Para empezar a usar tus códigos nuevos, introduce tu contraseña. Después, tus códigos anteriores dejan de funcionar.",
    recovery_codes_required_action: "Reemplazar códigos",
    recovery_codes_required_done:
      "Tus nuevos códigos de recuperación están activos.",
    recovery_codes_already_replaced:
      "Tus códigos de recuperación ya se reemplazaron en otro dispositivo.",
    legacy_phrase_row: "Frase de recuperación (antigua)",
    legacy_phrase_row_desc:
      "Tu frase de recuperación existente sigue siendo válida. En adelante se usan códigos de recuperación.",
    recovery_email_row_moved_hint:
      "La configuración del correo de recuperación se movió a Seguridad > Recuperación de cuenta",
    phrase_wrap_save_failed:
      "Tu frase de recuperación no se pudo guardar en el servidor. Inténtalo de nuevo.",
    smtp_tokens: "SMTP, IMAP, POP3 y JMAP",
    smtp_tokens_description:
      "Conecta cualquier cliente o app de correo. Usa la app Aster Bridge de arriba para tener acceso completo por IMAP, POP3, SMTP y JMAP (tu correo se descifra en tu dispositivo), o genera abajo una credencial SMTP de solo envío para apps y scripts que solo necesiten enviar desde tus direcciones de dominio personalizado verificadas.",
    smtp_tokens_popover_description:
      "Un token SMTP es una contraseña de solo envío vinculada a una de tus direcciones de dominio personalizado verificadas. Úsalo para enviar correo desde sistemas automatizados, scripts o servicios de terceros mediante SMTP estándar.",
    smtp_tokens_empty: "Aún no hay tokens SMTP.",
    smtp_tokens_upgrade_title: "Envía desde tus propias aplicaciones",
    smtp_tokens_upgrade_description:
      "Genera credenciales SMTP de solo envío para tus dominios personalizados verificados. Disponible en Star y planes superiores.",
    smtp_tokens_upgrade_cta: "Mejorar a Star",
    smtp_tokens_no_domain_title:
      "Primero añade un dominio personalizado verificado",
    smtp_tokens_no_domain_description:
      "Los tokens SMTP solo se pueden vincular a una dirección de dominio personalizado verificada. Añade y verifica un dominio personalizado para comenzar.",
    smtp_tokens_add_domain_cta: "Añadir un dominio personalizado",
    smtp_token_generate: "Generar token",
    smtp_token_create_title: "Generar token SMTP",
    smtp_token_create_description:
      "Asigna un nombre a este token y elige la dirección verificada desde la que puede enviar correo.",
    smtp_token_name_label: "Nombre",
    smtp_token_name_placeholder: "p. ej. Remitente de boletín",
    smtp_token_address_label: "Enviar desde",
    smtp_token_address_hint:
      "El correo enviado con este token parecerá provenir de esta dirección.",
    smtp_token_create_failed: "No se pudo crear el token. Inténtalo de nuevo.",
    smtp_token_error_forbidden:
      "No se pudo crear un token para esta dirección. Comprueba que tu plan incluya tokens SMTP, que no hayas alcanzado tu límite de tokens, que la dirección esté activada y que su dominio esté verificado.",
    smtp_token_error_plan_required:
      "Los tokens SMTP requieren un plan de pago. Para crear un token, mejora tu plan.",
    smtp_token_error_limit_reached:
      "Has alcanzado tu límite de tokens. Para crear otro, revoca uno que ya no uses.",
    smtp_token_error_unavailable:
      "Los tokens SMTP no están disponibles para esta cuenta. Si necesitas ayuda, contacta con el equipo de soporte.",
    smtp_token_error_address_disabled:
      "Esta dirección está desactivada. Para crear un token para ella, primero activa la dirección.",
    smtp_token_error_address_unverified:
      "Esta dirección no se puede usar con tokens SMTP. Comprueba que pertenezca a un dominio personalizado activo y verificado.",
    smtp_token_error_conflict:
      "Ya existe un token activo para esta dirección. Revócalo primero para generar uno nuevo.",
    smtp_token_ready_title: "Token creado",
    smtp_token_ready_description:
      "Copia estos ajustes en tu cliente de correo o aplicación ahora. La contraseña se muestra una sola vez y no se puede recuperar de nuevo.",
    smtp_token_host: "Servidor",
    smtp_token_port: "Puerto",
    smtp_token_security: "Seguridad",
    smtp_token_username: "Usuario",
    smtp_token_password: "Contraseña",
    smtp_token_copy_all: "Copiar todo",
    smtp_token_last_used: "Último uso",
    smtp_token_never_used: "Nunca",
    smtp_token_details_title: "Detalles de configuración",
    smtp_token_details_description:
      "Usa estos ajustes para conectar tu cliente de correo o tu app.",
    smtp_token_password_hidden: "Oculta",
    smtp_token_password_hidden_note:
      "La contraseña aparece solo una vez, cuando generas el token, y no se puede volver a mostrar. Si ya no la tienes, revoca este token y genera uno nuevo.",
    smtp_token_rename_title: "Renombrar token",
    smtp_token_rename_description:
      "Renombrar el token no cambia la contraseña ni los ajustes de tus apps.",
    smtp_token_renamed_toast: "Token renombrado",
    smtp_token_rename_failed:
      "No se pudo renombrar el token. Inténtalo de nuevo.",
    smtp_token_rename_unavailable:
      "Todavía no se puede renombrar. Inténtalo más tarde.",
    smtp_token_rename_invalid: "Introduce un nombre de hasta 64 caracteres.",
    smtp_token_revoke_title: "¿Revocar token?",
    smtp_token_revoke_message:
      "Esto revocará permanentemente {{ name }}. Cualquier aplicación que lo use ya no podrá enviar correo.",
    smtp_token_revoked_toast: "Token SMTP revocado",
    smtp_token_revoke_failed_toast:
      "No se pudo revocar el token SMTP. Inténtalo de nuevo.",
    smtp_token_not_e2e_title:
      "Los mensajes enviados con tokens SMTP no están cifrados de extremo a extremo",
    smtp_token_not_e2e_body:
      "El correo enviado a través de un token SMTP está protegido por TLS mientras está en tránsito y se almacena con cifrado de acceso cero en nuestros servidores, pero no está cifrado de extremo a extremo. Aster no puede aplicar cifrado de extremo a extremo al correo que se origina fuera de las aplicaciones de Aster. Usa los tokens SMTP solo para correo automatizado o transaccional donde no se requiera el cifrado de extremo a extremo.",
    fam_org_sec_member_notice:
      "Estas reglas de seguridad las establece el propietario del plan y se aplican a tu cuenta.",
    fam_org_sec_saved: "Configuración de seguridad actualizada",
    fam_org_sec_unsaved: "Tienes cambios sin guardar",
    fam_org_sec_discard: "Descartar",
    fam_org_sec_apply: "Aplicar cambios",
    fam_org_sec_confirm_title: "¿Aplicar configuración de seguridad?",
    fam_org_sec_confirm_desc:
      "Estos cambios se aplicarán a todos los miembros de inmediato.",
    fam_org_sec_confirm_on: "Activado",
    fam_org_sec_confirm_off: "Desactivado",
    fam_org_sec_confirm_cancel: "Cancelar",
    fam_org_sec_confirm_apply: "Aplicar",
    fam_org_event_group_member_added: "Miembro añadido al grupo",
    fam_org_event_group_member_removed: "Miembro eliminado del grupo",
    fam_org_captcha_required: "Completa el captcha para enviar una invitación.",
    fam_org_left_title: "Has salido del plan familiar",
    fam_org_left_desc:
      "Tu cuenta sigue activa. Puedes volver a unirte en cualquier momento con una nueva invitación.",
    fam_org_invite_summary:
      "Este miembro recibe {{member}}. Quedarán {{free}} de tu grupo familiar de {{pool}} para los demás.",
    fam_org_invite_summary_over:
      "{{member}} supera la capacidad de tu grupo familiar. Solo hay {{avail}} disponibles, así que elige una cantidad menor.",
    fam_org_action_failed: "Algo salió mal. Inténtalo de nuevo.",
    fam_org_invite_exists:
      "Ya existe una invitación pendiente para esta dirección de correo.",
    plan_desc_ghost_aliases:
      "Envía desde una dirección aleatoria que oculta tu identidad",
    plan_desc_advanced_aliases:
      "Avatares, fijación de remitentes y reglas por alias",
    plan_desc_catch_all:
      "Recibe el correo enviado a cualquier dirección de tu dominio",
    plan_desc_apps: "Conecta cualquier app de correo con Aster Bridge",
    plan_desc_vanguard: "Defensa adicional frente a phishing y rastreadores",
    plan_desc_smart_folders: "Carpetas que se llenan solas con tus reglas",
    plan_desc_folder_lock:
      "Bloquea carpetas privadas con una segunda contraseña",
    plan_desc_external_accounts: "Lee tus otros buzones dentro de Aster",
    plan_desc_alias_directory: "Los alias nuevos se crean al llegar el correo",
    plan_desc_multi_accounts:
      "Mantén varias cuentas con la sesión iniciada a la vez",
    plan_desc_instant_alias_delete: "Elimina alias sin esperar 30 días",
    plan_desc_encrypted_exports: "Descarga tu correo en un archivo cifrado",
    plan_desc_support_dedicated:
      "Chat en vivo con un contacto que conoce tu cuenta",
    plan_desc_early_access: "Prueba las novedades antes que nadie",
    plan_feat_storage_50: "50 GB de almacenamiento cifrado",
    plan_feat_storage_500: "500 GB de almacenamiento cifrado",
    plan_feat_storage_5tb: "5 TB de almacenamiento cifrado",
    plan_feat_aliases_15: "15 alias de correo",
    plan_feat_aliases_unlimited: "Ilimitados alias de correo",
    plan_feat_domains_5: "5 dominios personalizados",
    plan_feat_domains_30: "30 dominios personalizados",
    plan_feat_domains_unlimited: "Ilimitados dominios personalizados",
    plan_feat_attachments_50: "Adjuntos de 50 MB",
    plan_feat_attachments_100: "Adjuntos de 100 MB",
    plan_feat_attachments_250: "Adjuntos de 250 MB",
    plan_feat_mail_rules_unlimited: "Ilimitadas reglas de correo",
    plan_feat_e2ee: "Cifrado de extremo a extremo",
    plan_feat_zero_knowledge: "Arquitectura de acceso cero",
    plan_feat_tracker: "Bloqueo de rastreadores e imágenes remotas",
    plan_feat_advanced_aliases: "Alias avanzados",
    plan_feat_catch_all: "Dirección comodín",
    plan_feat_auto_forward: "Reenvío automático y respuesta de vacaciones",
    plan_feat_priority_support: "Soporte prioritario",
    plan_feat_imap_smtp:
      "Usa tu app de correo preferida (mediante Aster Bridge)",
    plan_feat_folder_lock: "Bloqueo de carpetas",
    plan_feat_smart_folders: "Carpetas inteligentes",
    plan_feat_vanguard: "Aster Vanguard",
    plan_feat_read_receipts: "Confirmaciones de lectura",
    fam_org_invite_pool_title: "Almacenamiento familiar compartido",
    fam_org_invite_alloc: "Asignado",
    fam_org_invite_this_member: "Este miembro",
    fam_org_invite_available: "Disponible",
    fam_org_invite_over: "Supera el límite del grupo",
    app_lock_attempts_remaining: "Quedan {{count}} intentos",
    app_lock_choose_mode: "Elige el tipo de bloqueo",
    app_lock_mode_numeric: "PIN numérico",
    app_lock_mode_numeric_desc: "Usa un código numérico",
    app_lock_mode_text: "Frase de contraseña",
    app_lock_mode_text_desc: "Usa una frase de contraseña personalizada",
    app_lock_set_passphrase: "Establecer frase de contraseña",
    app_lock_confirm_passphrase: "Confirmar frase de contraseña",
    app_lock_text_placeholder: "Introduce la frase de contraseña",
    app_lock_passphrase_mismatch:
      "Las frases de contraseña no coinciden. Inténtalo de nuevo.",
    app_lock_passphrase_too_short:
      "La frase de contraseña debe tener al menos 4 caracteres",
    duress_pin: "PIN de coacción",
    duress_pin_description:
      "Un PIN oculto que borra los datos locales en vez de desbloquear la app",
    duress_pin_setup: "Configurar",
    duress_pin_change: "Cambiar el PIN de coacción",
    duress_pin_remove: "Quitar",
    duress_pin_verify_identity: "Verifica tu identidad",
    duress_pin_verify_identity_desc:
      "Escribe la contraseña de tu cuenta para configurar un PIN de coacción.",
    duress_pin_verify_identity_totp_desc:
      "Escribe la contraseña de tu cuenta y el código de verificación en dos pasos.",
    duress_pin_password_label: "Contraseña de la cuenta",
    duress_pin_totp_label: "Código de verificación en dos pasos",
    duress_pin_set: "Definir el PIN de coacción",
    duress_pin_confirm: "Confirma el PIN de coacción",
    duress_pin_enabled_toast: "PIN de coacción definido",
    duress_pin_disabled_toast: "PIN de coacción eliminado",
    duress_pin_cleared_length_change:
      "Se eliminó tu PIN de coacción porque cambió el formato de bloqueo. Configúralo de nuevo.",
    duress_pin_changed_toast: "PIN de coacción actualizado",
    duress_pin_matches_regular:
      "El PIN de coacción no puede ser igual que tu PIN normal",
    duress_pin_enter_to_remove: "Escribe tu PIN de coacción para quitarlo",
    duress_pin_invalid_credentials:
      "La contraseña o el código de verificación no son correctos",
    duress_pin_how_it_works: "Cómo funciona el PIN de coacción",
    duress_pin_how_it_works_body:
      "Si escribes este PIN en la pantalla de bloqueo, Aster Mail borra de inmediato todos los datos guardados en este dispositivo y cierra tu sesión. Tu cuenta no se elimina. El correo y los datos cifrados siguen en los servidores de Aster, y puedes recuperarlos volviendo a iniciar sesión.",
    duress_pin_confirm_setup: "Configurar el PIN de coacción",
    inbox_categories: "Categorías de la bandeja de entrada",
    inbox_categories_short: "Organiza tu bandeja de entrada en pestañas",
    inbox_categories_description:
      "Organiza tu bandeja de entrada en pestañas como Descuentos, Social y Notificaciones. La clasificación se realiza de forma privada en tu dispositivo: las categorías nunca se envían al servidor.",
    categories_title: "Categorías",
    categories_description:
      "Elige qué pestañas de categoría aparecen en tu bandeja de entrada y crea las tuyas propias. Toda la clasificación ocurre localmente en tu dispositivo.",
    category_forums: "Debates",
    category_finance: "Finanzas",
    category_travel: "Viajes",
    category_shopping: "Compras",
    category_info_primary:
      "Todo lo que no coincide con otra categoría. Siempre activa.",
    category_info_promotions: "Correos de marketing, ofertas y promociones.",
    category_info_social: "Notificaciones de redes sociales y comunidades.",
    category_info_updates:
      "Recibos, confirmaciones y notificaciones de servicio.",
    category_info_forums:
      "Mensajes de listas de correo, foros y grupos de discusión.",
    category_info_finance:
      "Extractos, facturas y alertas de bancos y servicios financieros.",
    category_info_travel:
      "Reservas, itinerarios y confirmaciones de aerolíneas, hoteles y servicios de transporte.",
    category_info_shopping:
      "Confirmaciones de pedidos, actualizaciones de envío y avisos de entrega.",
    category_info_custom:
      "Correos que coinciden con tus reglas personalizadas para esta categoría.",
    muted_categories: "Categorías silenciadas",
    muted_categories_description:
      "Activa una categoría para silenciar sus avisos. Las categorías silenciadas siguen recibiendo correo y aparecen en tu bandeja de entrada.",
    muted_categories_empty:
      "Activa las categorías de la bandeja de entrada para elegir cuáles silenciar.",
    learn_from_moves: "Aprender de tus movimientos",
    learn_from_moves_description:
      "Cuando mueves un correo a una categoría, puedes elegir que los correos futuros de ese remitente también vayan allí. Tus elecciones se mantienen cifradas y nunca se comparten con nosotros.",
    forget_learned_senders: "Olvidar remitentes aprendidos ({{count}})",
    forget_learned_senders_one: "Olvidar remitentes aprendidos ({{count}})",
    forget_learned_senders_title: "¿Olvidar los remitentes aprendidos?",
    forget_learned_senders_description:
      "Los correos de estos remitentes se vuelven a ordenar automáticamente. Los correos que moviste tú siguen donde los dejaste.",
    forget_learned_senders_confirm: "Olvidar",
    custom_categories_title: "Categorías personalizadas",
    custom_categories_tutorial:
      "Crea tu propia categoría. Haz coincidir los correos por el dominio del remitente o una palabra clave del asunto.",
    custom_category_locked_badge: "Bloqueado",
    add_category: "Añadir categoría",
    no_custom_categories: "Aún no hay categorías personalizadas.",
    category_name_required: "Introduce un nombre para esta categoría.",
    category_rule_required:
      "Añade al menos un dominio o palabra clave para la coincidencia.",
    template_name_required: "Escribe un nombre para esta plantilla.",
    template_content_required: "Añade contenido para esta plantilla.",
    category_domains_invalid:
      "Dominios no válidos: {{list}}. Usa un dominio real como example.com.",
    category_keywords_invalid:
      "Palabras clave no válidas: {{list}}. Usa solo palabras normales.",
    category_expand: "Expandir",
    category_collapse: "Contraer",
    delete_category_title: "¿Eliminar categoría?",
    delete_category_description:
      "Esto elimina “{{name}}” de forma permanente. No puedes deshacerlo.",
    custom_categories_locked: "Organiza el correo en categorías que tú creas.",
    custom_categories_limit_reached:
      "Has alcanzado el límite de categorías personalizadas de tu plan. Mejora tu plan para añadir más.",
    edit_custom_category: "Editar categoría",
    new_custom_category: "Nueva categoría",
    category_name: "Nombre",
    category_name_placeholder: "p. ej. Boletines",
    category_icon: "Icono",
    category_color: "Color",
    category_color_accent: "Acento",
    category_color_blue: "Azul",
    category_color_green: "Verde",
    category_color_amber: "Ámbar",
    category_color_violet: "Violeta",
    category_color_teal: "Verde azulado",
    category_color_cyan: "Cian",
    category_color_rose: "Rosa",
    category_color_pink: "Fucsia",
    category_color_slate: "Pizarra",
    category_match_domains: "Coincidir con dominios del remitente",
    category_match_domains_placeholder: "example.com, news.example.org",
    category_match_domains_help:
      "Lista de dominios del remitente separados por comas. Los correos de estos dominios irán a esta categoría.",
    category_match_keywords: "Coincidir con palabras clave del asunto",
    category_match_keywords_placeholder: "boletín, resumen",
    category_match_keywords_help:
      "Palabras separadas por comas. Si alguna aparece en el asunto, el correo irá a esta categoría.",
    category_tutorial_text:
      "Consejo: una categoría personalizada coincide cuando el dominio del remitente o el asunto contiene alguna de tus palabras clave. Las categorías personalizadas se comprueban antes que las predefinidas, así que siempre tienen prioridad.",
    html_content_section_title: "Contenido HTML",
    html_rendering_mode_label: "Bloquear renderizado de HTML",
    html_rendering_mode_description:
      "Muestra los correos entrantes como texto sin formato para evitar el rastreo, la suplantación de diseño y el phishing visual",
    prefer_plain_text_label: "Preferir texto sin formato",
    prefer_plain_text_description:
      "Cuando el remitente incluye una versión en texto sin formato, se abre en lugar de la versión HTML. Los correos sin esa versión se muestran con normalidad.",
    plain_text_compose_label: "Redactar en texto sin formato",
    plain_text_compose_description:
      "Los mensajes nuevos, las respuestas y los reenvíos empiezan en texto sin formato. Puedes cambiar cada mensaje desde la barra de herramientas.",
    family_plan_title: "Plan familiar",
    family_plan_subtitle:
      "Gestiona los miembros y el almacenamiento de tu grupo familiar",
    family_members: "Miembros",
    family_storage_pool: "Almacenamiento compartido",
    family_storage_allocated: "{{used}} de {{total}} asignados",
    family_invite_member: "Invitar miembro",
    family_invite_link: "Copiar enlace de invitación",
    family_invite_by_email: "Invitar por correo electrónico",
    family_invite_email_placeholder: "miembro@ejemplo.com",
    family_invite_storage: "Almacenamiento para este miembro",
    family_invite_send: "Enviar invitación",
    family_invite_copy_link: "Copiar enlace",
    family_invite_sent: "Invitación enviada",
    family_invite_link_copied: "Enlace de invitación copiado",
    family_invite_expires: "Caduca el {{date}}",
    family_invite_pending: "Pendiente",
    family_invite_revoke: "Revocar",
    family_invitations_heading: "Invitaciones al plan familiar",
    family_invitation_message:
      "{{ name }} te invitó a unirte al plan {{ plan }}",
    family_invitation_accept: "Aceptar",
    family_invitation_decline: "Rechazar",
    family_invitation_join: "Unirse al plan",
    family_invitation_joined: "Te uniste al plan {{ plan }}",
    family_invitation_declined: "Invitación rechazada",
    family_invitation_changed:
      "Esta invitación cambió. Revísala y vuelve a intentarlo.",
    family_invitation_retry:
      "No pudimos conectar con Aster. Comprueba tu conexión y vuelve a intentarlo.",
    family_invitation_gone:
      "Esta invitación caducó, se canceló o ya se usó. Pide al propietario del plan que envíe una nueva.",
    family_invitation_full:
      "No queda espacio en este plan. Pide a {{ name }} que libere espacio y vuelve a intentarlo.",
    family_invitation_unavailable:
      "Ahora no puedes unirte a este plan. Pide más información a {{ name }}.",
    family_invitation_other_family:
      "Ya estás en un plan familiar de {{ name }}. Para aceptar esta invitación, abandona antes ese plan.",
    family_invitation_own_family:
      "Ya tienes un plan familiar propio. Para aceptar esta invitación, transfiere o cancela antes tu plan.",
    family_invitation_not_eligible:
      "Un buzón compartido no puede unirse a un plan familiar. Para aceptar esta invitación, usa tu cuenta personal.",
    family_invitation_other_account_title:
      "Esta invitación es para otra cuenta",
    family_invitation_other_account:
      "Iniciaste sesión como {{ email }}. Para unirte, cambia a la cuenta invitada.",
    family_invitation_switch: "Cambiar a {{ email }}",
    family_invitation_use_another: "Usar otra cuenta",
    family_invitation_already_member: "Ya estás en este plan familiar",
    family_invitation_signed_out:
      "Para unirte, inicia sesión o crea una cuenta. Te añadimos al plan en cuanto inicias sesión.",
    family_invitation_confirm_title: "¿Unirte al plan {{ plan }}?",
    family_invitation_ends_card:
      "Tu plan {{ plan }} termina en cuanto te unes y no se te vuelve a cobrar. El tiempo restante no se reembolsa.",
    family_invitation_ends_app_store:
      "Tu plan {{ plan }} termina en cuanto te unes. Tu suscripción del App Store no se cancela al unirte, así que cancélala en el App Store para evitar más cobros.",
    family_invitation_ends_google_play:
      "Tu plan {{ plan }} termina en cuanto te unes. Tu suscripción de Google Play no se cancela al unirte, así que cancélala en Google Play para evitar más cobros.",
    family_invitation_ends_prepaid:
      "Tu plan {{ plan }} termina en cuanto te unes. Pierdes el tiempo prepagado restante y no se reembolsa.",
    family_invitation_ends_lifetime:
      "Tu plan {{ plan }} de por vida termina en cuanto te unes y no se reembolsa.",
    family_invitation_shares_address:
      "{{ name }} verá tu dirección principal, {{ email }}.",
    family_invitation_open_link:
      "Este enlace funciona una sola vez. Si te unes, se usa para {{ email }}.",
    family_invitation_two_factor:
      "Esta familia exige la autenticación de dos factores. Si la tienes desactivada, actívala después de unirte.",
    family_invitation_info_title: "Qué implica unirte",
    family_invitation_info_features:
      "Obtienes las funciones del plan en tu propia cuenta, y el propietario del plan las paga.",
    family_invitation_info_visible:
      "El propietario del plan ve tu dirección principal, cuándo te uniste, cuánto almacenamiento usas y si la autenticación de dos factores está activada. Los demás miembros ven lo mismo, excepto la autenticación de dos factores.",
    family_invitation_info_private:
      "El propietario del plan no puede leer tu correo ni ver tu contraseña.",
    family_invitation_info_rules:
      "El propietario del plan puede definir reglas de seguridad y elegir cuánto tiempo se conservan el spam y la papelera.",
    family_invitation_info_paid_plan:
      "Si ya pagas un plan, termina en cuanto te unes y no se reembolsa el tiempo restante. Si te suscribiste a través del App Store o de Google Play, cancela también la suscripción allí, porque unirte no la cancela.",
    family_invitation_storage: "Incluye {{ size }} de almacenamiento para ti",
    family_invitation_storage_shared: "Incluye almacenamiento compartido",
    family_invite_self:
      "No puedes invitarte a ti mismo. Introduce la dirección de otra persona.",
    family_invite_member_exists: "Esta persona ya está en tu plan familiar.",
    family_join_benefits_heading: "Lo que obtienes",
    family_join_benefit_private_inbox:
      "Tu propia bandeja de entrada privada y cifrada",
    family_join_benefit_separate: "Separada de otros miembros de la familia",
    family_join_benefit_e2e: "Correo cifrado de extremo a extremo",
    family_join_benefit_no_tracking: "Sin anuncios, sin rastreo",
    family_join_signed_in_as: "Sesión iniciada como {{ email }}",
    family_member_owner: "Propietario",
    family_member_member: "Miembro",
    family_member_grace: "Periodo de gracia",
    family_member_storage: "{{used}} de {{limit}} usados",
    family_remove_member: "Eliminar miembro",
    family_remove_confirm_title: "¿Eliminar a {{name}}?",
    family_remove_confirm_body:
      "{{name}} dispondrá de 30 días de acceso antes de que su plan vuelva a Gratuito. Su correo y sus datos permanecen con ellos.",
    family_remove_confirm_action: "Eliminar miembro",
    family_transfer_admin: "Transferir administración",
    family_transfer_confirm_title: "¿Transferir la administración a {{name}}?",
    family_transfer_confirm_body:
      "{{name}} se convertirá en el propietario del grupo y gestionará la facturación. Tú pasarás a ser un miembro normal.",
    family_transfer_confirm_action: "Transferir administración",
    family_leave: "Abandonar el plan familiar",
    family_leave_confirm_title: "¿Abandonar el plan familiar?",
    family_leave_confirm_body:
      "Dispondrás de 30 días de acceso antes de que tu plan vuelva a Gratuito. Tu correo y tus datos permanecen contigo.",
    family_leave_confirm_action: "Abandonar",
    family_join_title: "Unirse a un plan familiar en Aster Mail",
    family_join_create_account: "Crear cuenta y unirse",
    family_join_login: "Iniciar sesión y unirse",
    invite_title_named: "{{ name }} te invitó a Aster Mail",
    invite_title_generic: "Te han invitado a Aster Mail",
    invite_subtitle:
      "Aster Mail es correo cifrado de extremo a extremo y de acceso cero. Almacenamos tu correo cifrado con claves que solo tú tienes.",
    invite_discount_line:
      "Regístrate ahora y obtén un {{ percent }}% de descuento en tu primer plan.",
    invite_benefits_heading: "Lo que obtienes",
    invite_benefit_zero_access:
      "Correo cifrado de extremo a extremo y de acceso cero",
    invite_benefit_no_ads: "Sin anuncios, sin rastreo",
    invite_benefit_open_source: "Código abierto que cualquiera puede revisar",
    invite_cta_create_account: "Reclamar mi {{ percent }}% de descuento",
    invite_cta_sign_in: "¿Ya tienes una cuenta? Inicia sesión",
    invite_not_found_title: "Este enlace de invitación no está disponible",
    invite_not_found_body:
      "Puede haber caducado o el enlace puede ser incorrecto. Aún puedes crear una cuenta gratuita de Aster Mail.",
    invite_not_found_cta_register: "Crea tu cuenta",
    invite_not_found_cta_sign_in: "Iniciar sesión",
    family_join_invalid_title: "Esta invitación no está disponible",
    family_join_terms_prefix: "Al unirte, aceptas nuestros",
    family_join_terms_link: "Términos de servicio",
    family_join_terms_and: "y",
    family_join_privacy_link: "Política de privacidad",
    family_plan_grace:
      "Este plan está en un periodo de gracia y finalizará el {{date}}.",
    family_storage_edit: "Editar almacenamiento",
    family_storage_save: "Guardar",
    family_seats_used: "{{used}} de {{max}} plazas usadas",
    plan_type_individual: "Individual",
    plan_type_family: "Familiar",
    family_duo_tagline: "2 miembros: parejas y compañeros",
    family_plan_tagline: "Hasta 6 miembros",
    family_shared_aliases: "Alias familiares compartidos",
    family_feat_members_2: "2 miembros, cuentas separadas",
    family_feat_members_6: "Hasta 6 miembros, cuentas separadas",
    family_feat_everything_nova: "Todo lo de Nova, para cada miembro",
    family_feat_everything_supernova: "Todo lo de Supernova, para cada miembro",
    family_feat_pool_1tb: "1 TB compartido, asignado en privado a cada miembro",
    family_feat_pool_3tb:
      "3 TB compartidos, asignados en privado a cada miembro",
    family_feat_invite: "Invitación por enlace o correo",
    family_feat_domain_sharing: "Dominios compartidos entre miembros",
    family_feat_security_policies: "Políticas de seguridad (2FA obligatoria)",
    family_feat_admin_transfer: "Transferencia del rol de administrador",
    family_feat_org_groups: "Grupos y listas de distribución",
    family_feat_activity_log: "Registro de actividad y auditoría",
    family_feat_org_filters: "Filtros de correo para toda la organización",
    family_feat_retention: "Políticas de retención de datos",
    family_feat_storage_controls: "Controles de almacenamiento por miembro",
    family_admin_controls:
      "Controles de almacenamiento de administración por miembro",
    family_tab_overview: "Resumen",
    family_tab_members: "Miembros",
    family_tab_groups: "Grupos",
    family_tab_activity: "Actividad",
    family_tab_filters: "Filtros",
    family_tab_domains: "Dominios",
    family_tab_security: "Seguridad",
    family_tab_retention: "Retención",
    family_groups_empty: "Aún no hay grupos.",
    family_groups_create: "Crear",
    family_groups_name_placeholder: "Nombre del grupo",
    family_groups_email_prefix_placeholder: "Prefijo de correo (opcional)",
    family_groups_no_members: "Aún no hay miembros.",
    family_groups_add_member: "Añadir miembro",
    family_groups_created: "Grupo creado",
    family_groups_deleted: "Grupo eliminado",
    family_groups_member_added: "Miembro añadido",
    family_groups_member_removed: "Miembro eliminado",
    family_groups_load_failed:
      "No se pudieron cargar los grupos. Inténtalo de nuevo.",
    family_groups_create_failed:
      "No se pudo crear el grupo. Inténtalo de nuevo.",
    family_groups_delete_failed:
      "No se pudo eliminar el grupo. Inténtalo de nuevo.",
    family_activity_events: "{{count}} eventos",
    family_activity_events_plural: "{{count}} eventos",
    family_activity_all_events: "Todos los eventos",
    family_activity_empty: "Aún no hay actividad.",
    family_activity_load_more: "Cargar más",
    family_activity_load_failed:
      "No se pudo cargar la actividad. Inténtalo de nuevo.",
    family_filters_subtitle:
      "Los filtros se aplican a las bandejas de entrada de todos los miembros de la familia.",
    family_filters_new: "Nuevo filtro",
    family_filters_name_placeholder: "Nombre del filtro",
    family_filters_value_placeholder: "Valor (dominio, correo, palabra clave)",
    family_filters_field_from: "Remitente (de)",
    family_filters_field_to: "Destinatario (para)",
    family_filters_field_domain: "Dominio",
    family_filters_field_subject: "Asunto",
    family_filters_action_trash: "Mover a la papelera",
    family_filters_action_block: "Bloquear",
    family_filters_action_archive: "Archivar",
    family_filters_action_mark_read: "Marcar como leído",
    family_filters_create: "Crear filtro",
    family_filters_empty: "Aún no hay filtros de la organización.",
    family_filters_created: "Filtro creado",
    family_filters_deleted: "Filtro eliminado",
    family_filters_load_failed:
      "No se pudieron cargar los filtros. Inténtalo de nuevo.",
    family_filters_create_failed:
      "No se pudo crear el filtro. Inténtalo de nuevo.",
    family_domains_subtitle:
      "Comparte dominios personalizados para que los miembros de la familia puedan crear alias en ellos.",
    family_domains_empty:
      "No se han encontrado dominios personalizados. Los miembros pueden añadir dominios en los ajustes de Alias y dominios.",
    family_domains_share: "Compartir",
    family_domains_shared: "Dominio compartido",
    family_domains_share_failed:
      "No se pudo compartir el dominio. Inténtalo de nuevo.",
    family_domains_load_failed:
      "No se pudieron cargar los dominios. Inténtalo de nuevo.",
    family_domains_select_member: "Seleccionar miembro...",
    family_security_require_2fa: "Requerir autenticación de dos factores",
    family_security_require_2fa_hint:
      "Todos los miembros deben activar 2FA para acceder a sus cuentas",
    family_security_allow_imap: "Permitir acceso IMAP/SMTP",
    family_security_allow_imap_hint:
      "Los miembros pueden conectar clientes de correo de terceros a través de Aster Bridge",
    family_security_block_forwarding: "Bloquear el reenvío externo",
    family_security_block_forwarding_hint:
      "Impide que los miembros reenvíen correo automáticamente fuera de la familia",
    family_security_grace_label: "Periodo de gracia para nuevos miembros",
    family_security_grace_hint:
      "Días antes de que se aplique la 2FA tras unirse",
    family_security_max_sessions: "Máximo de sesiones activas por miembro",
    family_security_max_sessions_hint:
      "Limita los inicios de sesión simultáneos en dispositivos. Déjalo en blanco para no establecer límite.",
    family_security_session_timeout: "Cerrar sesión automáticamente tras",
    family_security_session_timeout_hint:
      "Cierra la sesión de los miembros tras N horas de inactividad.",
    family_security_save: "Guardar política de seguridad",
    family_security_saved: "Política de seguridad guardada",
    family_security_save_failed:
      "No se pudo guardar la política de seguridad. Inténtalo de nuevo.",
    family_security_load_failed:
      "No se pudieron cargar los ajustes de seguridad. Inténtalo de nuevo.",
    family_security_compliance: "Cumplimiento de los miembros",
    family_security_warning_2fa:
      "{{count}} miembros no han activado la autenticación de dos factores",
    family_security_warning_2fa_plural:
      "{{count}} miembros no han activado la 2FA",
    family_retention_subtitle:
      "Purga automáticamente los mensajes antiguos tras un número de días determinado. Déjalo en blanco para conservarlos siempre.",
    family_retention_trash: "Papelera",
    family_retention_trash_hint:
      "Eliminar automáticamente el correo de la papelera",
    family_retention_spam: "Correo no deseado",
    family_retention_spam_hint:
      "Eliminar automáticamente el spam (30 días por defecto)",
    family_retention_sent: "Enviados",
    family_retention_sent_hint: "Eliminar automáticamente el correo enviado",
    family_retention_all_mail: "Todo el correo",
    family_retention_all_mail_hint: "Límite máximo para todos los mensajes",
    family_retention_enforce: "Aplicar a todos los miembros",
    family_retention_enforce_hint:
      "Aplica estas políticas a todas las cuentas de esta familia",
    family_retention_save: "Guardar política de retención",
    family_retention_saved: "Política de retención guardada",
    family_retention_save_failed:
      "No se pudo guardar la política de retención. Inténtalo de nuevo.",
    family_retention_load_failed:
      "No se pudieron cargar los ajustes de retención. Inténtalo de nuevo.",
    family_per_member: "Por miembro",
    family_seat_upgrade_msg:
      "Se han usado las {{count}} plazas. Mejora al plan Familiar para hasta 6 miembros.",
    family_billing_section: "Facturación",
    family_billing_empty: "Aún no hay historial de facturación.",
    family_billing_view_all: "Ver toda la facturación",
    family_setting_up: "Configurando tu plan familiar...",
    family_storage_updated: "Almacenamiento actualizado",
    family_plan_billing_notice:
      "Tienes el plan {{plan_name}}. Gestiona los miembros, el almacenamiento y los ajustes en la pestaña Familia.",
    go_to_family_settings: "Ir a los ajustes de Familia",
    category_advanced_aliases: "Alias avanzados",
    feature_extra_alias_domains: "Dominios de alias adicionales",
    feature_alias_sender_pinning: "Fijación de remitentes",
    feature_per_alias_rules: "Reglas por alias (bloqueo y filtro)",
    feature_alias_stats_restore: "Estadísticas y restauración de alias",
    feature_soft_delete_restore: "Eliminación reversible y restauración",
    feature_alias_directory: "Creación automática mediante directorio",
    feature_instant_alias_delete: "Eliminación instantánea de alias",
    feature_reverse_alias: "Responder desde el alias",
    first_addon_discount_applied:
      "Tus primeros {{months}} meses tienen un {{percent}} % de descuento",
    first_addon_discount_applied_singular:
      "Tu primer mes tiene un {{percent}} % de descuento",
    credits_will_be_applied:
      "Se aplicarán {{amount}} en créditos al finalizar la compra",
    minimize_sidebar: "Minimizar barra lateral",
    minimize_sidebar_description:
      "Contrae la barra lateral a iconos para ahorrar espacio",
    create_alias_display_name_label: "Nombre para mostrar (opcional)",
    create_alias_display_name_placeholder:
      "Se muestra como el nombre del remitente",
    create_alias_note_label: "Nota (opcional)",
    create_alias_note_placeholder: "Solo tú puedes ver esto",
    alias_availability_on_save: "La disponibilidad se comprueba al guardar.",
    alias_decrypt_failed_title: "No se pudo descifrar este alias",
    alias_decrypt_failed_hint:
      "Sus detalles no están disponibles en este dispositivo. Para solucionarlo, vuelve a iniciar sesión o restaura tus claves.",
    alias_orphaned_title: "Este alias sigue recibiendo correo",
    alias_orphaned_hint:
      "Su etiqueta se cifró con tu contraseña anterior, así que este dispositivo no puede leerla. Si recuerdas la dirección, puedes restaurar la etiqueta. El correo enviado a esta dirección sigue llegando y puedes ver la dirección completa en el encabezado de cualquier mensaje que entregue.",
    alias_restore_action: "Restaurar este alias",
    alias_restore_prompt:
      "Escribe la dirección. Aster la compara con este alias antes de restaurar la etiqueta.",
    alias_restore_placeholder: "Dirección",
    alias_restore_confirm: "Restaurar",
    alias_restore_mismatch:
      "Esa dirección no coincide con este alias. Consulta el encabezado de un mensaje que haya entregado.",
    alias_restore_failed: "No se pudo restaurar el alias. Inténtalo de nuevo.",
    recently_deleted_load_failed:
      "No se pudieron cargar tus alias eliminados recientemente. Inténtalo de nuevo.",
    ghost_aliases_info:
      "Los alias fantasma son temporales y caducan automáticamente, así que no tienes que eliminarlos tú. Úsalos para registros puntuales o en cualquier lugar donde no quieras una dirección permanente.",
    recently_deleted_aliases_title: "Eliminados recientemente",
    recently_deleted_aliases_description:
      "Restaura un alias que eliminaste. Los alias eliminados se conservan durante un tiempo limitado.",
    recently_deleted_aliases_empty: "No hay alias eliminados recientemente",
    alias_deleted_at: "Eliminado el {{ date }}",
    restore_alias_action: "Restaurar",
    alias_restored: "Alias restaurado",
    failed_restore_alias:
      "No se pudo restaurar este alias. Inténtalo de nuevo.",
    recently_deleted_empty_trash: "Vaciar papelera",
    delete_alias_permanently_action: "Eliminar permanentemente",
    purge_alias_confirm_title: "¿Eliminar el alias permanentemente?",
    purge_alias_confirm_message:
      "¿Eliminar permanentemente {{ address }}? Esta acción no se puede deshacer. La dirección permanece reservada para tu cuenta, por lo que nadie más podrá reclamarla nunca.",
    alias_purged: "Alias eliminado permanentemente",
    failed_purge_alias: "No se pudo eliminar este alias. Inténtalo de nuevo.",
    empty_trash_confirm_title: "¿Vaciar Eliminados recientemente?",
    empty_trash_confirm_message:
      "¿Eliminar permanentemente los {{ count }} alias en Eliminados recientemente? Esta acción no se puede deshacer. Las direcciones permanecen reservadas para tu cuenta, por lo que nadie más podrá reclamarlas.",
    empty_trash_confirm_message_one:
      "¿Eliminar permanentemente {{ count }} alias en Eliminados recientemente? Esta acción no se puede deshacer. La dirección permanece reservada para tu cuenta, por lo que nadie más podrá reclamarla.",
    trash_emptied: "Eliminados recientemente vaciado",
    failed_empty_trash:
      "No se pudo vaciar Eliminados recientemente. Inténtalo de nuevo.",
    recently_deleted_directories_title: "Eliminados recientemente",
    recently_deleted_directories_description:
      "Restaura un directorio que eliminaste. Los directorios eliminados dejan de recibir correo nuevo hasta que se restauran.",
    directory_restored: "Directorio restaurado",
    failed_restore_directory:
      "No se pudo restaurar este directorio. Inténtalo de nuevo.",
    purge_directory_confirm_title: "¿Eliminar el directorio permanentemente?",
    purge_directory_confirm_message:
      "¿Eliminar permanentemente {{ key }}@{{ domain }}? Esto no se puede deshacer. El directorio queda reservado a tu cuenta, así que nadie más podrá reclamarlo.",
    directory_purged: "Directorio eliminado permanentemente",
    failed_purge_directory:
      "No se pudo eliminar este directorio. Inténtalo de nuevo.",
    empty_directory_trash_confirm_message:
      "¿Eliminar permanentemente los {{ count }} directorios de Eliminados recientemente? Esto no se puede deshacer. Los directorios quedan reservados a tu cuenta, así que nadie más podrá reclamarlos.",
    empty_directory_trash_confirm_message_one:
      "¿Eliminar permanentemente {{ count }} directorio de Eliminados recientemente? Esto no se puede deshacer. El directorio queda reservado a tu cuenta, así que nadie más podrá reclamarlo.",
    alias_stats_title: "Estadísticas",
    alias_stats_received: "{{ count }} recibidos",
    alias_stats_forwarded: "{{ count }} reenviados",
    alias_stats_blocked: "{{ count }} bloqueados",
    alias_stats_replied: "{{ count }} respondidos",
    alias_stats_created: "Creado el {{ date }}",
    alias_generate_random: "Generar alias aleatorio",
    alias_pin: "Fijar alias",
    alias_unpin: "Desfijar alias",
    alias_pinned_toast: "Alias fijado",
    alias_unpinned_toast: "Alias desfijado",
    alias_advanced: "Avanzado",
    alias_advanced_hide: "Ocultar avanzado",
    alias_advanced_show: "Ajustes avanzados",
    alias_details_title: "Detalles",
    alias_display_name_label: "Nombre visible",
    alias_note_label: "Nota",
    alias_details_description: "Nombra este alias y anota dónde lo usas.",
    alias_display_name_desc:
      "Se muestra como nombre del remitente cuando escribes desde este alias.",
    alias_note_desc: "Un recordatorio privado de para qué sirve este alias.",
    alias_websites_desc: "Sitios en los que te registraste con este alias.",
    alias_watch_label: "Avisarme de remitentes inesperados",
    alias_watch_desc:
      "Muestra una nota cuando un remitente no coincide con los sitios web de arriba. Ideal para un alias que solo usas en unos pocos sitios.",
    alias_stats_description: "Cuánto correo ha gestionado este alias.",
    alias_usage_used_of: "{{ used }} de {{ max }} alias usados",
    alias_usage_unlock: "Consigue ilimitados",
    alias_usage_nudge:
      "Los planes de pago incluyen alias ilimitados, dominios propios, reglas de alias y fijación de remitentes.",
    alias_sender_pin_mode_label: "Modo",
    alias_feature_locked_stats:
      "Mejora tu plan para ver la actividad de este alias.",
    alias_feature_locked_delivery_log:
      "Mejora tu plan para ver lo que se bloqueó.",
    alias_paid_badge: "De pago",
    alias_field_display_name_label: "Nombre para mostrar",
    alias_field_note_label: "Nota",
    alias_field_websites_label: "Sitios web",
    alias_sender_pinning_title: "Fijación de remitentes",
    alias_sender_pinning_info:
      "Elige quién puede enviar correo a este alias. Con Desactivado, cualquiera puede escribirte. Bloquear al primer remitente solo acepta correo de quien escriba primero a este alias, lo que resulta útil para registros puntuales. La lista de permitidos solo acepta correo de las personas que añadas.",
    alias_sender_pinning_description:
      "Controla qué remitentes pueden contactar con este alias.",
    alias_sender_pin_mode_off: "Desactivado",
    alias_sender_pin_mode_off_hint: "Acepta correo de cualquiera.",
    alias_sender_pin_mode_lock_first: "Bloquear al primer remitente",
    alias_sender_pin_mode_lock_first_hint:
      "Después de que el primer remitente escriba a este alias, solo se acepta a ese remitente.",
    alias_sender_pin_mode_allowlist: "Lista de permitidos",
    alias_sender_pin_mode_allowlist_hint:
      "Solo se aceptan los remitentes que añadas a continuación.",
    alias_sender_add: "Añadir remitente",
    alias_sender_add_from_contacts: "Añadir desde contactos",
    alias_sender_pick_title: "Añadir remitentes desde contactos",
    alias_sender_pick_description:
      "Elige quién puede enviar a esta dirección. Cada contacto que elijas se añade a la lista de permitidos y puedes quitarlo cuando quieras.",
    alias_sender_pick_select_all: "Seleccionar todo",
    alias_sender_pick_selected: "{{count}} seleccionados",
    alias_sender_pick_selected_one: "{{count}} seleccionado",
    alias_sender_pick_already_added: "Ya añadido",
    alias_sender_pick_blocked: "Bloqueado",
    alias_sender_pick_no_contacts_title:
      "No hay contactos con dirección de correo",
    alias_sender_pick_no_contacts_description:
      "Los contactos que guardes con una dirección de correo aparecen aquí.",
    alias_sender_pick_all_added: "Todos tus contactos ya están en esta lista.",
    alias_sender_pick_limit:
      "Puedes añadir hasta {{count}} remitentes a la vez.",
    alias_sender_pick_submit: "Añadir remitentes",
    alias_sender_pick_submit_count: "Añadir {{count}} remitentes",
    alias_sender_pick_submit_count_one: "Añadir {{count}} remitente",
    alias_sender_pick_added: "Se añadieron {{count}} remitentes",
    alias_sender_pick_added_one: "Se añadió {{count}} remitente",
    alias_sender_pick_partial:
      "Se añadieron {{added}} de {{total}} remitentes. Los demás siguen seleccionados para que puedas volver a intentarlo.",
    alias_sender_pick_address_count: "{{count}} direcciones",
    alias_sender_pick_address_count_one: "{{count}} dirección",
    alias_sender_email_placeholder: "remitente@ejemplo.com",
    alias_sender_list_empty: "Aún no hay remitentes fijados.",
    alias_sender_unknown: "Remitente fijado",
    alias_sender_added: "Remitente añadido",
    alias_sender_removed: "Remitente eliminado",
    alias_sender_add_failed:
      "No se pudo añadir este remitente. Inténtalo de nuevo.",
    alias_sender_invalid: "Introduce una dirección de correo válida.",
    alias_pin_mode_updated: "Fijación de remitentes actualizada",
    alias_toggle_failed: "No se pudo actualizar el alias. Inténtalo de nuevo.",
    alias_enabled_toast: "Alias activado",
    alias_disabled_toast: "Alias desactivado",
    alias_delete_failed: "No se pudo eliminar el alias. Inténtalo de nuevo.",
    domain_address_delete_failed:
      "No se pudo eliminar la dirección. Inténtalo de nuevo.",
    domain_delete_failed: "No se pudo eliminar el dominio. Inténtalo de nuevo.",
    aliases_load_failed: "No se pudieron cargar tus alias. Inténtalo de nuevo.",
    alias_rules_title: "Reglas",
    alias_rules_info:
      "Las reglas gestionan el correo antes de que llegue a tu bandeja de entrada. Según el remitente o el asunto, una regla puede bloquear un mensaje, moverlo a la papelera o aplicarle una etiqueta.",
    alias_rules_description:
      "Ejecuta acciones sobre el correo entrante que cumpla tus condiciones.",
    alias_rules_empty: "Aún no hay reglas.",
    alias_rule_add: "Añadir regla",
    alias_rule_save: "Guardar regla",
    alias_rule_added: "Regla añadida",
    alias_rule_removed: "Regla eliminada",
    alias_rule_updated: "Regla actualizada",
    alias_rule_save_failed:
      "No se pudo guardar esta regla. Inténtalo de nuevo.",
    alias_rule_when: "Cuando",
    alias_rule_then: "Entonces",
    alias_rule_add_condition: "Añadir condición",
    alias_rule_field_all: "Cualquier campo",
    alias_rule_field_from: "De",
    alias_rule_field_to: "Para",
    alias_rule_field_subject: "Asunto",
    alias_rule_op_contains: "contiene",
    alias_rule_op_equals: "es igual a",
    alias_rule_op_starts_with: "empieza por",
    alias_rule_op_ends_with: "termina en",
    alias_rule_op_matches_regex: "coincide con la expresión regular",
    alias_rule_value_placeholder: "valor",
    alias_rule_action_block: "Bloquear",
    alias_rule_action_to_trash: "Mover a la papelera",
    alias_rule_action_label: "Aplicar etiqueta",
    alias_rule_action_banner: "Mostrar banner",
    alias_rule_action_subject_mask: "Enmascarar asunto",
    alias_rule_action_auto_reply: "Respuesta automática",
    alias_rule_action_label_placeholder: "etiqueta",
    alias_rule_action_banner_placeholder: "texto del banner",
    alias_rule_action_subject_mask_placeholder: "asunto de reemplazo",
    alias_rule_action_auto_reply_placeholder: "mensaje de respuesta automática",
    alias_rule_needs_action: "Elige al menos una acción.",
    alias_contacts_title: "Contactos inversos",
    alias_contacts_info:
      "Para escribir a alguien desde este alias, añádelo aquí. Verá tu alias como remitente, así que tu dirección real sigue siendo privada. Puedes bloquear contactos individuales sin afectar al resto.",
    alias_contacts_description:
      "Rastrea a los remitentes tras un alias inverso por contacto y bloquéalos individualmente.",
    alias_contacts_empty: "Aún no hay contactos.",
    alias_contact_add: "Añadir contacto",
    alias_contact_email_placeholder: "contacto@ejemplo.com",
    alias_contact_unknown: "Contacto",
    alias_contact_added: "Contacto añadido",
    alias_contact_removed: "Contacto eliminado",
    alias_contact_add_failed:
      "No se pudo añadir este contacto. Inténtalo de nuevo.",
    alias_contact_block: "Bloquear",
    alias_contact_unblock: "Desbloquear",
    alias_contact_blocked: "Bloqueado",
    alias_delivery_log_title: "Registro de correo bloqueado",
    alias_delivery_log_info:
      "Correos bloqueados antes de llegar a tu bandeja de entrada. Las entradas se conservan durante 30 días.",
    alias_delivery_log_empty:
      "No hay correos bloqueados en los últimos 30 días.",
    alias_delivery_log_reason_sender_pin:
      "Bloqueado por el filtro de remitentes",
    alias_delivery_log_reason_alias_rule: "Descartado por una regla",
    alias_delivery_log_reason_alias_disabled: "El alias estaba desactivado",
    alias_delivery_log_reason_unknown: "Bloqueado",
    alias_delivery_log_from: "De {{sender}}",
    alias_delivery_title: "Entrega",
    alias_delivery_folder: "Entregar en",
    alias_delivery_folder_desc:
      "Elige dónde llega el correo de este alias. La bandeja de entrada es la opción predeterminada.",
    alias_delivery_folder_info:
      "El correo enviado a este alias va a la carpeta que elijas, sin necesidad de reglas. Si una regla de correo coincide con el mensaje, la carpeta de la regla tiene prioridad.",
    alias_delivery_folder_error:
      "No se pudo guardar ese ajuste. Inténtalo de nuevo.",
    alias_delivery_folder_missing: "Carpeta eliminada",
    alias_delivery_label: "Etiqueta",
    alias_delivery_label_desc:
      "Aplica una etiqueta a cada mensaje que llegue a este alias.",
    alias_delivery_label_info:
      "El correo enviado a este alias se etiqueta automáticamente, sin necesidad de reglas. La etiqueta se aplica sea cual sea la carpeta donde llegue el mensaje.",
    alias_delivery_label_none: "Sin etiqueta",
    alias_delivery_label_missing: "Etiqueta eliminada",
    alias_apply_existing: "Aplicar al correo existente",
    alias_apply_existing_desc:
      "Organiza el correo que este alias ya recibió en la carpeta y la etiqueta que elegiste.",
    alias_apply_existing_cancel: "Detener",
    alias_apply_existing_started:
      "Aplicando tu configuración de entrega al correo existente. Se ejecuta en segundo plano.",
    alias_apply_existing_failed:
      "No se pudo empezar a aplicar esta configuración. Inténtalo de nuevo.",
    alias_apply_existing_cancel_failed:
      "No se pudo detener esta ejecución. Inténtalo de nuevo.",
    alias_apply_existing_queued: "En cola...",
    alias_apply_existing_progress:
      "Aplicando. Revisados: {{scanned}}, actualizados: {{applied}}",
    alias_apply_existing_progress_total:
      "Aplicando. Revisados: {{scanned}} de {{total}}, actualizados: {{applied}}",
    alias_apply_existing_done:
      "Listo. Revisados: {{scanned}}, actualizados: {{applied}}",
    alias_apply_existing_canceled: "Detenido: {{applied}} actualizados",
    alias_apply_existing_canceled_one: "Detenido: {{applied}} actualizado",
    alias_apply_existing_error:
      "No se pudo aplicar esta configuración al correo existente. Inténtalo de nuevo.",
    alias_apply_existing_unavailable:
      "El correo que ya está en tu cuenta no se puede mover a Spam.",
    alias_apply_existing_confirm_folder_label:
      "El correo que este alias ya recibió se mueve a {{folder}} y recibe la etiqueta {{label}}. El correo de la papelera y de spam se queda donde está.",
    alias_apply_existing_confirm_folder:
      "El correo que este alias ya recibió se mueve a {{folder}}. El correo de la papelera y de spam se queda donde está.",
    alias_apply_existing_confirm_label:
      "El correo que este alias ya recibió recibe la etiqueta {{label}}. El correo de la papelera y de spam se queda donde está.",
    alias_delivery_label_error:
      "No se pudo guardar ese ajuste. Inténtalo de nuevo.",
    alias_delivery_rule_note:
      'La regla "{{ rule }}" ya mueve el correo de este alias a {{ target }}.',
    alias_delivery_rule_conflict:
      'La regla de correo "{{ rule }}" mueve el correo de este alias a {{ rule_target }}, así que no llega a {{ target }}.',
    alias_delivery_label_rule_note:
      'La regla "{{ rule }}" ya etiqueta el correo de este alias con {{ target }}.',
    alias_delivery_label_rule_conflict:
      'La regla "{{ rule }}" etiqueta el correo de este alias con {{ rule_target }}, no con {{ target }}.',
    alias_relay_title: "Entrega",
    alias_relay_description: "Elige cómo se entrega el correo a este alias.",
    alias_relay_mode_native: "Nativo",
    alias_relay_mode_native_hint:
      "El correo permanece dentro de tu buzón cifrado de Aster.",
    alias_relay_mode_relay: "Reenvío",
    alias_relay_mode_relay_hint:
      "Reenvía el correo a una dirección externa que controles.",
    alias_relay_not_private_warning:
      "El reenvío a una dirección externa no es privado de extremo a extremo. El proveedor de destino puede leer el correo reenviado.",
    alias_relay_destinations_title: "Reenviar a",
    alias_relay_destination_empty: "Aún no hay destinos.",
    alias_relay_destination_unknown: "Destino",
    alias_relay_destination_placeholder: "tu@externo.com",
    alias_relay_destination_add: "Añadir destino",
    alias_relay_destination_added: "Destino añadido",
    alias_relay_destination_removed: "Destino eliminado",
    alias_relay_destination_add_failed:
      "No se pudo añadir este destino. Inténtalo de nuevo.",
    alias_relay_pgp_key: "Clave pública PGP (opcional)",
    alias_relay_pgp_key_placeholder: "-----BEGIN PGP PUBLIC KEY BLOCK-----",
    alias_relay_strip_trackers: "Eliminar rastreadores",
    alias_relay_keep_copy: "Conservar una copia en este buzón",
    alias_relay_mode_updated: "Modo de entrega actualizado",
    alias_directories_title: "Directorios",
    alias_directories_info:
      "Elige una palabra clave y el correo enviado a cualquiercosa.palabraclave@{{domain}} creará automáticamente un nuevo alias, sin abrir la app. Úsalo para registrarte en servicios sin tener que inventar una dirección nueva cada vez.",
    alias_directories_description:
      "El correo enviado a cualquiercosa.<clave>@{{domain}} crea automáticamente un alias para ti.",
    alias_directories_empty: "Aún no hay directorios.",
    alias_directory_key_label: "Clave del directorio",
    alias_directory_key_placeholder: "compras",
    alias_directory_create: "Crear directorio",
    alias_directory_created: "Directorio creado",
    alias_directory_available: "Este directorio está disponible.",
    alias_directory_not_available: "Este directorio ya está en uso.",
    alias_directory_removed: "Directorio eliminado",
    alias_directory_separator_hint:
      "Un punto, una barra, un signo más o una almohadilla funcionan antes del nombre del directorio.",
    alias_bulk_enabled: "Los alias seleccionados están activados.",
    alias_bulk_disabled: "Los alias seleccionados están desactivados.",
    alias_bulk_update_partial_failed:
      "No se actualizaron {{count}} de {{total}} alias.",
    alias_bulk_update_partial_failed_one:
      "No se actualizó {{count}} de {{total}} alias.",
    alias_bulk_delete_partial_failed:
      "No se eliminaron {{count}} de {{total}} alias. Puedes eliminar un alias 30 días después de crearlo.",
    alias_bulk_delete_partial_failed_one:
      "No se eliminó {{count}} de {{total}} alias. Puedes eliminar un alias 30 días después de crearlo.",
    alias_directory_create_failed:
      "No se pudo crear este directorio. Inténtalo de nuevo.",
    alias_directory_auto_create: "Crear alias automáticamente",
    alias_directory_pattern_hint:
      "Envía a cualquiercosa.{{ key }}@{{ domain }} para crear un nuevo alias.",
    alias_directory_color: "Color",
    alias_directory_updated: "Directorio actualizado",
    alias_feature_locked_directories:
      "Cada dirección de un directorio se convierte en un alias la primera vez que recibe correo.",
    alias_feature_locked_rules: "Mejora tu plan para usar reglas de alias.",
    alias_feature_locked_relay: "Mejora tu plan para usar el reenvío externo.",
    alias_feature_locked_contacts:
      "Mejora tu plan para usar contactos de alias inverso.",
    alias_feature_locked_sender_pinning:
      "Mejora tu plan para usar la fijación de remitentes.",
    requires_plan: "Requiere {{plan}}",
    alias_domain_group_extra: "Dominios adicionales",
    alias_domain_requires_plan:
      "Este dominio está disponible en el plan {{plan}} y superiores.",
    alias_feature_locked_view_plans: "Ver planes",
    alias_feature_locked_upgrade_plan: "Mejorar plan",
    alias_feature_locked_upgrade_cta: "Mejorar",
    feature_requires_upgrade: "Esta función requiere un plan superior.",
    alias_rule_cancel: "Cancelar",
    alias_rule_close: "Cerrar el creador de reglas",
    alias_rule_field_label: "Campo",
    alias_rule_operator_label: "Condición",
    alias_rule_value_label: "Valor",
    alias_rule_new_title: "Nueva regla",
    alias_rule_edit_title: "Editar regla",
    alias_rule_save_changes: "Guardar cambios",
    alias_rule_needs_condition: "Añade al menos una condición.",
    alias_rule_match_all_emails: "Coincidir con todos los correos",
    alias_tab_aliases: "Alias",
    alias_tab_domains: "Dominios",
    alias_tab_directories: "Directorios",
    alias_tab_ghost: "Alias fantasma",
    alias_tab_sending: "Envío",
    sending_blocks_title: "Envío",
    sending_blocks_description:
      "Elige qué direcciones pueden enviar correo. Si desactivas el envío de una dirección, seguirá recibiendo correo.",
    sending_blocks_search_placeholder: "Buscar direcciones",
    sending_blocks_empty: "Aún no tienes alias ni direcciones de dominio.",
    sending_blocks_sending_allowed: "Envío permitido",
    sending_blocks_toggle_label: "Permitir enviar desde {{ email }}",
    sending_blocks_update_failed:
      "No se pudo actualizar el envío de esta dirección. Inténtalo de nuevo.",
    encryption_pq_heading: "Protección poscuántica",
    encryption_pq_detail:
      "Cuando ambas cuentas de Aster tienen claves compatibles, la app combina el acuerdo de claves clásico con ML-KEM-768 y deriva un secreto compartido con HKDF-SHA-256. Esto ayuda a proteger los mensajes frente a futuros ataques cuánticos.",
    encryption_pq_compatibility:
      "OpenPGP estándar sigue disponible para destinatarios compatibles fuera de Aster. La protección poscuántica requiere claves compatibles del destinatario.",
    export_private_key_confirm:
      "Entiendo los riesgos y mantendré mi clave privada segura.",
    ghost_aliases_send_explanation:
      "Crea una dirección de envío temporal en Redactar para mantener privada tu dirección principal.",
    ghost_aliases_receive_explanation:
      "Se aceptan respuestas y conversaciones continuas. Para correo solo de entrada, usa alias normales.",
    ghost_aliases_policy_explanation:
      "Eres responsable de los alias que creas. Aster puede investigar abusos y restringir cuentas según sus términos.",
    sending_blocks_primary_always_enabled:
      "El envío siempre está activado para tu dirección principal.",
    sending_blocks_primary_label: "Dirección principal",
    sending_blocks_all_disabled:
      "El envío está desactivado en todas las direcciones, así que no puedes enviar correo. Para enviar correo, activa el envío en al menos una dirección.",
    alias_tab_preferences: "Preferencias",
    alias_search_placeholder: "Buscar alias...",
    alias_filter_all: "Todos",
    alias_filter_enabled: "Activados",
    alias_filter_disabled: "Desactivados",
    alias_filter_hidden: "Ocultos",
    alias_sort_label: "Ordenar",
    alias_sort_newest: "Más recientes primero",
    alias_sort_oldest: "Más antiguos primero",
    alias_sort_az: "Dirección A–Z",
    alias_sort_za: "Dirección Z–A",
    alias_sort_recent: "Última recepción",
    alias_last_received: "Última recepción {{time}}",
    alias_never_received: "Aún no se ha recibido correo",
    alias_bulk_edit: "Edición masiva",
    alias_bulk_selected: "{{count}} seleccionados",
    alias_bulk_enable: "Activar",
    alias_bulk_disable: "Desactivar",
    alias_bulk_delete: "Eliminar",
    alias_bulk_select_all: "Seleccionar todo",
    alias_format_words: "Palabras",
    alias_format_uuid: "UUID",
    alias_directory_separator: "Separador",
    alias_export_csv: "Exportar CSV",
    alias_export_title: "Exportar alias",
    alias_export_description:
      "Elija qué incluir. El archivo se genera en su navegador y nunca se envía a nuestros servidores.",
    alias_export_format_csv: "CSV (hoja de cálculo)",
    alias_export_format_json: "JSON",
    alias_export_confirm_description: "Revise lo que va a descargar.",
    alias_export_source_aliases: "Alias",
    alias_export_source_domain_addresses: "Direcciones de dominio propio",
    alias_export_source_directories: "Directorios",
    alias_export_source_ghost: "Alias fantasma",
    alias_export_source_count: "{{count}} entradas",
    alias_export_source_count_one: "{{count}} entrada",
    alias_export_choose_columns: "Elegir columnas ({{count}} seleccionadas)",
    alias_export_hide_columns: "Ocultar columnas",
    alias_export_include_label: "Incluir",
    alias_export_columns_button: "Columnas",
    alias_export_format_label: "Formato de archivo",
    alias_export_column_address: "Dirección",
    alias_export_column_display_name: "Nombre visible",
    alias_export_column_note: "Nota",
    alias_export_column_websites: "Sitios web",
    alias_export_column_enabled: "Activo",
    alias_export_column_created_at: "Creado",
    alias_export_column_directory: "Directorio",
    alias_export_column_domain: "Dominio",
    alias_export_column_auto_create: "Creación automática",
    alias_export_column_color: "Color",
    alias_export_column_expires_at: "Caduca",
    alias_export_warning_title: "Este archivo no está cifrado",
    alias_export_warning_body:
      "Cualquiera que lo abra podrá leer todos los alias, notas y sitios web que contiene. Guárdalo en tu gestor de contraseñas o en una unidad cifrada.",
    alias_export_summary: "{{count}} entradas en {{files}}.",
    alias_export_download: "Descargar",
    alias_export_incomplete:
      "Solo se cargaron {{loaded}} de {{total}} alias. Vuelva a cargar sus alias e inténtelo de nuevo para que la copia esté completa.",
    alias_export_undecryptable:
      "{{count}} alias no se pudieron descifrar y no se incluyen.",
    alias_export_undecryptable_one:
      "{{count}} alias no se pudo descifrar y no se incluye.",
    alias_export_undecryptable_ghost:
      "{{count}} alias fantasma no se pudieron descifrar y no se incluyen.",
    alias_export_undecryptable_ghost_one:
      "{{count}} alias fantasma no se pudo descifrar y no se incluye.",
    alias_export_load_failed:
      "No se pudieron cargar los directorios o los alias fantasma.",
    alias_export_failed:
      "No se pudieron exportar tus alias. No se descargó nada.",
    alias_import_csv: "Importar alias",
    alias_import_progress: "Importando {{current}} de {{total}}...",
    alias_import_done: "{{count}} alias importados.",
    alias_import_done_one: "{{count}} alias importado.",
    alias_import_skipped: "{{skipped}} omitidos (dominio no compatible).",
    alias_import_title: "Importar alias",
    alias_import_drop_hint:
      "Arrastra aquí un CSV, una lista de texto o una exportación JSON, o elige un archivo",
    alias_import_choose_file: "Elegir archivo",
    alias_import_preview_title: "Vista previa",
    alias_import_will_import: "Se importarán",
    alias_import_already_exists: "Ya existe",
    alias_import_unsupported_domain: "Dominio no compatible",
    alias_import_skip_existing: "Omitir existentes",
    alias_import_update_existing: "Reactivar si está desactivado",
    alias_import_confirm: "Importar {{count}} alias",
    alias_import_confirm_one: "Importar {{count}} alias",
    alias_import_summary_created: "{{count}} importados",
    alias_import_summary_created_one: "{{count}} importado",
    alias_import_summary_re_enabled: "{{count}} reactivados",
    alias_import_summary_re_enabled_one: "{{count}} reactivado",
    alias_import_summary_skipped: "{{count}} ya existían",
    alias_import_summary_skipped_one: "{{count}} ya existía",
    alias_import_summary_invalid: "{{count}} no válidos",
    alias_import_summary_invalid_one: "{{count}} no válido",
    alias_import_summary_unselected: "{{count}} sin seleccionar",
    alias_import_summary_failed: "{{count}} fallidos",
    alias_import_summary_failed_one: "{{count}} fallido",
    alias_import_failed_hint:
      "No se puede importar una dirección si ya está en uso, incluso en otra cuenta de Aster Mail, si se usó anteriormente o si has alcanzado el límite de alias de tu plan.",
    alias_import_error_no_aliases:
      "No se han encontrado alias importables en este archivo.",
    alias_import_protonpass_encrypted_error:
      "Esta exportación de Proton Pass está cifrada. Usa 'Exportar sin cifrado' en Proton Pass y vuelve a importarla.",
    alias_import_target_domain: "Importar a",
    alias_import_invalid: "No válido",
    alias_import_col_address: "Dirección",
    alias_import_col_status: "Estado",
    alias_pref_section: "Preferencias",
    alias_pref_default_domain: "Dominio predeterminado",
    alias_pref_default_domain_desc: "Dominio usado al crear nuevos alias.",
    alias_pref_sender_format: "Formato de visualización del remitente",
    alias_pref_sender_format_desc:
      "Cómo aparecen los nombres de los remitentes cuando el correo se reenvía a tu alias.",
    alias_pref_sender_via: "Nombre vía correo",
    alias_pref_sender_at: "Nombre - correo en dominio",
    alias_pref_readable_reverse: "Incluir al remitente en los alias inversos",
    alias_pref_readable_reverse_desc:
      "Los nuevos alias inversos usarán la dirección del remitente para que sepas de un vistazo quién te escribe.",
    alias_pref_always_expand: "Mostrar siempre los detalles del alias",
    alias_pref_always_expand_desc:
      "Muestra el panel completo de ajustes del alias de forma predeterminada en lugar de ocultarlo tras el icono del engranaje.",
    alias_pref_unsubscribe_action: "Acción del botón de cancelar suscripción",
    alias_pref_unsubscribe_action_desc:
      "Qué ocurre al pulsar el botón de cancelar suscripción en un correo reenviado.",
    alias_pref_unsubscribe_preserve: "Usar la política original",
    alias_pref_unsubscribe_disable_alias: "Desactivar alias",
    alias_pref_unsubscribe_block_contact: "Bloquear remitente",
    alias_pref_disabled_response: "Respuesta al correo bloqueado",
    alias_pref_disabled_response_desc:
      "Qué ocurre cuando un remitente bloqueado te escribe o alguien escribe a un alias o una dirección desactivados.",
    alias_pref_disabled_ignore: "Ignorar en silencio",
    alias_pref_disabled_reject: "Rechazar (rebote)",
    alias_pref_delete_action: "Al eliminar un alias",
    alias_pref_delete_action_desc:
      "Elige si los alias eliminados van a la papelera (recuperables durante 30 días) o se eliminan de inmediato.",
    alias_pref_sender_format_info:
      "Cómo aparece el nombre del remitente en los correos reenviados.",
    alias_pref_readable_reverse_info:
      "Cuando está activado, las direcciones de alias inverso incluyen el correo del remitente para saber de un vistazo quién escribe.",
    alias_pref_always_expand_info:
      "Muestra automáticamente el panel completo de ajustes de cada alias en lugar de ocultarlo tras el icono de engranaje.",
    alias_pref_unsubscribe_action_info:
      "Qué ocurre al pulsar el botón de cancelar suscripción en un correo reenviado.",
    alias_pref_disabled_response_info:
      "Si eliges ignorar, el remitente no recibe ningún aviso. El correo de un remitente bloqueado sigue tu ajuste de bloqueo, como moverse a Spam, y el correo enviado a un alias o una dirección desactivados se descarta. Si eliges rechazar, el correo se rechaza y el remitente recibe un aviso de que no se entregó.",
    alias_pref_delete_action_info:
      "Mover a la papelera mantiene los alias eliminados recuperables durante 30 días. Eliminar de inmediato los borra permanentemente.",
    alias_pref_delete_trash: "Mover a la papelera",
    alias_pref_delete_immediate: "Eliminar de inmediato",
    alias_activity_title: "Actividad (últimos 14 días)",
    alias_activity_received: "{{count}} recibidos",
    alias_activity_forwarded: "{{count}} reenviados",
    alias_activity_blocked: "{{count}} bloqueados",
    alias_activity_empty: "Aún no hay actividad",
    alias_transfer: "Transferir alias",
    alias_transfer_title: "Transferir alias",
    alias_transfer_warning:
      "Una vez transferido, ya no tendrás acceso a este alias.",
    alias_transfer_recipient_label: "Correo del destinatario",
    alias_transfer_recipient_placeholder: "usuario@astermail.org",
    alias_transfer_confirm: "Transferir",
    alias_transfer_success: "Alias transferido.",
    low_network_mode_section_title: "Rendimiento",
    low_network_mode_label: "Modo de red reducida",
    low_network_mode_description:
      "Omite las fotos de perfil, los favicons, las imágenes externas y la precarga de correos, y muestra todos los correos como texto sin formato. Útil en conexiones lentas o de datos limitados.",
    low_network_mode_active_banner: "Modo de red reducida activo",
    info_saved_images_title: "¿Qué son las imágenes guardadas?",
    info_saved_images_description:
      "Cuando abres un mensaje, Aster guarda una copia cifrada de sus imágenes en este dispositivo, para que al volver a abrirlo no se contacte al remitente. Borrarlas libera espacio en este dispositivo y no elimina ningún correo. Las imágenes se vuelven a descargar la próxima vez que abras un mensaje que las contenga.",
    info_low_network_mode_title: "¿Qué hace el modo de red reducida?",
    info_low_network_mode_description:
      "Bloquea todas las solicitudes de red no esenciales para mantener Aster utilizable en conexiones lentas o de datos limitados. Desactiva las fotos de perfil, los logotipos de los remitentes, los favicons de dominio, las imágenes externas en los correos, la precarga de correos, las fuentes personalizadas, las vistas previas de adjuntos y los sonidos de notificación. Todos los correos se muestran como texto sin formato y los hilos de correo se limitan a 4 mensajes. El modo de red baja se activa automáticamente en conexiones 2G o con Ahorro de datos. También puedes activarlo añadiendo ?low_bandwidth=1 a la URL.",
    fam_org_tab_overview: "Resumen",
    fam_org_tab_members: "Miembros",
    fam_org_tab_groups: "Grupos",
    fam_org_tab_activity: "Actividad",
    fam_org_tab_filters: "Filtros",
    fam_org_tab_domains: "Dominios",
    fam_org_tab_security: "Seguridad",
    fam_org_tab_retention: "Retención de datos",
    fam_org_groups_name_placeholder: "Nombre del grupo",
    fam_org_groups_prefix_placeholder: "Prefijo",
    fam_org_groups_domain_placeholder: "Seleccionar dominio",
    fam_org_groups_create: "Crear",
    fam_org_groups_info_title: "Grupos de la organización",
    fam_org_groups_info_desc:
      "Un grupo reúne a varios miembros bajo una dirección compartida. El correo enviado a la dirección del grupo se entrega a todos sus miembros, ideal para bandejas compartidas como family@ o parents@. El prefijo de correo es opcional.",
    fam_org_groups_prefix_hint:
      "Escribe un prefijo para asignar una dirección de correo de grupo",
    fam_org_groups_address_preview: "Dirección del grupo: ",
    fam_org_groups_address_in_use:
      "Esa dirección ya está en uso por un alias o grupo",
    fam_org_groups_empty_title: "Aún no hay grupos",
    fam_org_groups_empty_desc:
      "Crea un grupo para enviar correo a varios miembros de la familia a la vez.",
    fam_org_groups_has_email_title: "Tiene dirección de correo",
    fam_org_member_groups_empty_title: "Aún no hay grupos",
    fam_org_member_groups_empty_desc: "Aún no te han añadido a ningún grupo.",
    fam_org_groups_default_domain: "@your-domain.com",
    fam_org_groups_delete: "Eliminar grupo",
    fam_org_groups_no_members: "Sin miembros.",
    fam_org_groups_add_someone: "Añadir a alguien",
    fam_org_groups_remove: "Eliminar",
    fam_org_groups_remove_from_group: "Quitar del grupo",
    fam_org_groups_select_member: "Seleccionar miembro...",
    fam_org_groups_add: "Añadir",
    fam_org_groups_cancel: "Cancelar",
    fam_org_groups_add_member: "Añadir miembro",
    fam_org_groups_delete_title: "¿Eliminar grupo?",
    fam_org_groups_delete_body:
      "Esto eliminará permanentemente este grupo y quitará a todos sus miembros. No se puede deshacer.",
    fam_org_groups_delete_confirm: "Eliminar grupo",
    fam_org_groups_created: "Grupo creado",
    fam_org_groups_deleted: "Grupo eliminado",
    fam_org_groups_member_added: "Miembro añadido",
    fam_org_groups_member_removed: "Miembro eliminado",
    fam_org_groups_load_failed: "No se pudieron cargar los grupos",
    fam_org_groups_members_load_failed: "No se pudieron cargar los miembros",
    fam_org_groups_create_failed: "No se pudo crear el grupo",
    fam_org_groups_delete_failed: "No se pudo eliminar el grupo",
    fam_org_groups_remove_failed: "No se pudo quitar al miembro",
    fam_org_groups_add_failed: "No se pudo añadir al miembro",
    fam_org_groups_search_placeholder: "Buscar miembros...",
    fam_org_groups_no_available: "No hay miembros disponibles para añadir",
    fam_org_event_member_joined: "Miembro se unió",
    fam_org_event_member_removed: "Miembro eliminado",
    fam_org_event_member_left: "Miembro salió",
    fam_org_event_admin_transferred: "Administración transferida",
    fam_org_event_group_created: "Grupo creado",
    fam_org_event_group_deleted: "Grupo eliminado",
    fam_org_event_filter_created: "Filtro creado",
    fam_org_event_domain_shared: "Dominio compartido",
    fam_org_event_retention_updated: "Retención actualizada",
    fam_org_event_security_policy_updated: "Seguridad actualizada",
    fam_org_event_invite_sent: "Invitación enviada",
    fam_org_event_invite_revoked: "Invitación revocada",
    fam_org_event_storage_updated: "Almacenamiento actualizado",
    fam_org_event_security_notify_sent: "Recordatorio de 2FA enviado",
    fam_org_activity_someone: "Alguien",
    fam_org_activity_member_joined: "{{target}} se unió a la familia",
    fam_org_activity_member_joined_generic: "Un miembro se unió",
    fam_org_activity_member_removed: "{{actor}} eliminó a {{target}}",
    fam_org_activity_member_removed_generic: "{{actor}} eliminó a un miembro",
    fam_org_activity_member_left: "{{target}} salió de la familia",
    fam_org_activity_member_left_generic: "Un miembro salió",
    fam_org_activity_admin_transferred:
      "{{actor}} transfirió la administración a {{target}}",
    fam_org_activity_admin_transferred_generic:
      "{{actor}} transfirió la administración",
    fam_org_activity_group_created: "{{actor}} creó un grupo",
    fam_org_activity_group_deleted: "{{actor}} eliminó un grupo",
    fam_org_activity_filter_created: "{{actor}} creó un filtro",
    fam_org_activity_domain_shared:
      "{{actor}} compartió un dominio con {{target}}",
    fam_org_activity_domain_shared_generic: "{{actor}} compartió un dominio",
    fam_org_activity_retention_updated:
      "{{actor}} actualizó la política de retención",
    fam_org_activity_security_policy_updated:
      "{{actor}} actualizó la política de seguridad",
    fam_org_activity_security_notify_sent:
      "{{actor}} envió un recordatorio de 2FA a los miembros",
    fam_org_activity_invite_sent: "{{actor}} invitó a {{target}}",
    fam_org_activity_invite_sent_generic: "{{actor}} envió una invitación",
    fam_org_activity_invite_revoked:
      "{{actor}} revocó la invitación de {{target}}",
    fam_org_activity_invite_revoked_generic: "{{actor}} revocó una invitación",
    fam_org_activity_storage_updated:
      "{{actor}} actualizó el almacenamiento de {{target}}",
    fam_org_activity_storage_updated_generic:
      "{{actor}} actualizó el almacenamiento",
    fam_org_activity_events: "{{count}} eventos",
    fam_org_activity_events_plural: "{{count}} eventos",
    fam_org_activity_search_placeholder: "Buscar actividad...",
    fam_org_activity_all_events: "Todos los eventos",
    fam_org_activity_empty_title: "Aún no hay actividad",
    fam_org_activity_empty_desc:
      "Las incorporaciones de miembros, los cambios de seguridad y las acciones administrativas aparecerán aquí.",
    fam_org_activity_cat_member_joins: "Incorporaciones de miembros",
    fam_org_activity_cat_security_changes: "Cambios de seguridad",
    fam_org_activity_cat_filter_updates: "Actualizaciones de filtros",
    fam_org_activity_cat_domain_sharing: "Uso compartido de dominios",
    fam_org_activity_cat_storage_changes: "Cambios de almacenamiento",
    fam_org_activity_cat_invite_activity: "Actividad de invitaciones",
    fam_org_activity_load_more: "Cargar más",
    fam_org_activity_load_failed: "No se pudo cargar la actividad",
    fam_org_filter_field_from: "Remitente",
    fam_org_filter_field_to: "Destinatario",
    fam_org_filter_field_domain: "Dominio",
    fam_org_filter_field_subject: "Asunto",
    fam_org_filter_field_ip: "IP del remitente",
    fam_org_filter_action_trash: "Mover a la papelera",
    fam_org_filter_action_block: "Bloquear",
    fam_org_filter_action_archive: "Archivar",
    fam_org_filter_action_tag: "Etiquetar",
    fam_org_filter_action_redirect: "Redirigir",
    fam_org_filter_disable: "Desactivar filtro",
    fam_org_filter_enable: "Activar filtro",
    fam_org_filter_delete: "Eliminar filtro",
    fam_org_filters_heading: "Filtros de toda la organización",
    fam_org_filters_info_title: "Filtros de toda la organización",
    fam_org_filters_info_desc:
      "Reglas para el correo entrante de tu familia. Aster Mail guarda estas reglas, pero no las aplica a los mensajes.",
    fam_org_filters_new: "Nuevo filtro",
    fam_org_filters_subtitle:
      "Aster Mail guarda estos filtros, pero no los aplica a los mensajes.",
    fam_org_filters_modal_title: "Nuevo filtro de toda la organización",
    fam_org_filters_modal_desc:
      "Aster Mail guarda este filtro, pero no lo aplica a los mensajes.",
    fam_org_filters_name_label: "Nombre del filtro",
    fam_org_filters_name_placeholder: "p. ej. Bloquear dominio de spam",
    fam_org_filters_condition_label: "Condición",
    fam_org_filters_condition_info_title: "Condición",
    fam_org_filters_condition_info_desc:
      "Elige qué parte de un correo entrante coincidir (remitente, destinatario, asunto, dominio o IP del remitente) y el valor a buscar. Aster Mail guarda este filtro, pero no lo aplica a los mensajes.",
    fam_org_filters_field_from_option: "Remitente (de)",
    fam_org_filters_field_to_option: "Destinatario (para)",
    fam_org_filters_field_domain_option: "Dominio",
    fam_org_filters_field_subject_option: "Asunto",
    fam_org_filters_field_ip_option: "IP del remitente",
    fam_org_filters_value_placeholder: "valor, dominio, palabra clave...",
    fam_org_filters_action_label: "Acción",
    fam_org_filters_action_info_title: "Acción",
    fam_org_filters_action_info_desc:
      "Qué hacer con el correo que coincide con la condición: moverlo a la papelera, bloquear al remitente, archivarlo, etiquetarlo o redirigirlo a otra dirección. Aster Mail guarda este filtro, pero no lo aplica a los mensajes.",
    fam_org_filters_action_trash_option: "Mover a la papelera",
    fam_org_filters_action_block_option: "Bloquear remitente",
    fam_org_filters_action_archive_option: "Archivar",
    fam_org_filters_action_tag_option: "Etiquetar",
    fam_org_filters_action_redirect_option: "Redirigir",
    fam_org_filters_cancel: "Cancelar",
    fam_org_filters_create: "Crear filtro",
    fam_org_filters_empty_title: "No hay filtros de toda la organización",
    fam_org_filters_empty_desc:
      "Aquí aparecen los filtros que guardas para tu plan familiar.",
    fam_org_filters_created: "Filtro creado",
    fam_org_filters_deleted: "Filtro eliminado",
    fam_org_filters_load_failed: "No se pudieron cargar los filtros",
    fam_org_filters_create_failed: "No se pudo crear el filtro",
    fam_org_filters_update_failed: "No se pudo actualizar el filtro",
    fam_org_filters_delete_failed: "No se pudo eliminar el filtro",
    fam_org_domains_subtitle:
      "Comparte dominios personalizados para que los miembros de la familia puedan crear alias en ellos.",
    fam_org_domains_loading: "Cargando...",
    fam_org_domains_empty_title:
      "No hay dominios personalizados en esta familia",
    fam_org_domains_empty_desc:
      "Los dominios personalizados permiten a los miembros de la familia enviar desde sus propias direcciones @yourdomain.com.",
    fam_org_domains_add_domain: "Añadir un dominio",
    fam_org_domains_verified: "Verificado",
    fam_org_domains_unverified: "Sin verificar",
    fam_org_domains_owned_by: "Propiedad de {{name}}",
    fam_org_domains_share: "Compartir",
    fam_org_domains_share_enabled_title: "Compartir con miembros",
    fam_org_domains_share_disabled_title:
      "Verifica DKIM primero para habilitar el uso compartido",
    fam_org_domains_add_member_placeholder: "Añadir un miembro...",
    fam_org_domains_add_btn: "Añadir",
    fam_org_domains_done: "Listo",
    fam_org_domains_shared_with: "Compartido actualmente con",
    fam_org_domains_revoke: "Revocar",
    fam_org_domains_shared: "Dominio compartido",
    fam_org_domains_revoked: "Uso compartido del dominio revocado",
    fam_org_domains_share_failed: "No se pudo compartir el dominio",
    fam_org_domains_revoke_failed:
      "No se pudo revocar el uso compartido del dominio",
    fam_org_domains_load_failed: "No se pudieron cargar los dominios",
    fam_org_2fa_banner:
      "{{count}} miembros no han activado la autenticación de dos factores",
    fam_org_2fa_banner_plural: "{{count}} miembros no han activado 2FA",
    fam_org_2fa_send_reminder: "Enviar recordatorio",
    fam_org_2fa_sending: "Enviando...",
    fam_org_2fa_reminder_sent: "Recordatorio enviado",
    fam_org_2fa_reminder_sent_toast:
      "Recordatorio enviado a {{count}} miembros",
    fam_org_2fa_reminder_sent_toast_one:
      "Recordatorio enviado a {{count}} miembro",
    fam_org_2fa_reminder_rate_limited:
      "Ya se envió un recordatorio recientemente. Puedes enviar otro en 24 horas.",
    fam_org_2fa_reminder_failed: "No se pudo enviar el recordatorio",
    fam_org_2fa_dismiss: "Descartar",
    fam_org_2fa_summary:
      "{{withCount}} de {{total}} miembros tienen 2FA activado",
    fam_org_sec_require_2fa: "Exigir autenticación de dos factores",
    fam_org_sec_require_2fa_desc:
      "Todos los miembros deben activar 2FA para acceder a sus cuentas",
    fam_org_sec_require_2fa_info_title: "Exigir autenticación de dos factores",
    fam_org_sec_require_2fa_info_desc:
      "Se pedirá a los miembros que configuren la autenticación de dos factores y no podrán acceder a su buzón hasta que lo hagan. Muy recomendable para todo plan familiar.",
    fam_org_sec_active: "Activo",
    fam_org_sec_grace: "Período de gracia para nuevos miembros",
    fam_org_sec_grace_desc: "Días antes de que se aplique 2FA tras unirse",
    fam_org_sec_grace_info_title: "Período de gracia para nuevos miembros",
    fam_org_sec_grace_info_desc:
      "Cuántos días puede usar su cuenta un miembro recién incorporado antes de que 2FA sea obligatorio. Configúralo en 0 para exigirlo de inmediato al unirse.",
    fam_org_sec_days: "días",
    fam_org_sec_max_sessions: "Máximo de sesiones activas por miembro",
    fam_org_sec_max_sessions_desc:
      "Limita los inicios de sesión simultáneos en dispositivos. Déjalo en blanco para no tener límite.",
    fam_org_sec_max_sessions_info_title:
      "Máximo de sesiones activas por miembro",
    fam_org_sec_max_sessions_info_desc:
      "El número máximo de dispositivos o navegadores en los que un miembro puede tener sesión iniciada a la vez. Cuando se supera el límite, se cierra la sesión más antigua.",
    fam_org_sec_no_limit: "Sin límite",
    fam_org_sec_sessions: "sesiones",
    fam_org_sec_auto_signout: "Cerrar sesión automáticamente tras",
    fam_org_sec_auto_signout_desc:
      "Cierra la sesión de los miembros tras N horas de inactividad.",
    fam_org_sec_auto_signout_info_title: "Cerrar sesión automáticamente tras",
    fam_org_sec_auto_signout_info_desc:
      "Cierra automáticamente la sesión de los miembros tras esta cantidad de horas sin actividad, obligándolos a iniciar sesión de nuevo. Déjalo en blanco para que nunca caduque.",
    fam_org_sec_never: "Nunca",
    fam_org_sec_hours: "horas",
    fam_org_sec_saving: "Guardando...",
    fam_org_sec_loading: "Cargando...",
    fam_org_sec_compliance: "Cumplimiento de miembros",
    fam_org_sec_2fa_badge: "2FA",
    fam_org_sec_no_2fa_badge: "Sin 2FA",
    fam_org_sec_imap_badge: "IMAP",
    fam_org_sec_session_count: "{{count}} sesiones activas",
    fam_org_sec_session_count_plural: "{{count}} sesiones activas",
    fam_org_sec_no_sessions: "Sin sesiones activas",
    fam_org_sec_last_seen: "visto por última vez {{time}}",
    fam_org_sec_never_signed_in: "Nunca ha iniciado sesión",
    fam_org_sec_load_failed: "No se pudo cargar la configuración de seguridad",
    fam_org_sec_save_failed: "No se pudieron guardar los cambios",
    fam_org_ret_intro:
      "Define cuántos días permanece el correo en la papelera y en el correo no deseado antes de eliminarse de forma permanente. Si dejas un campo en blanco, el plan familiar no fija ningún límite. Los límites solo se aplican cuando «Aplicar a todos los miembros» está activado.",
    fam_org_ret_loading: "Cargando...",
    fam_org_ret_trash: "Papelera",
    fam_org_ret_trash_hint: "Eliminar automáticamente el correo de la papelera",
    fam_org_ret_trash_info:
      "Los mensajes se eliminan permanentemente esta cantidad de días después de moverse a la papelera.",
    fam_org_ret_spam: "Correo no deseado",
    fam_org_ret_spam_hint:
      "Eliminar automáticamente el spam (30 días por defecto)",
    fam_org_ret_spam_info:
      "Los mensajes en Spam se purgan tras esta cantidad de días. La mayoría de los proveedores usan 30 por defecto.",
    fam_org_ret_sent: "Enviados",
    fam_org_ret_sent_hint: "Se guarda, pero no se hace cumplir",
    fam_org_ret_sent_info:
      "Aster Mail guarda este límite, pero no elimina correo enviado por ello.",
    fam_org_ret_all_mail: "Todo el correo",
    fam_org_ret_all_mail_hint: "Se guarda, pero no se hace cumplir",
    fam_org_ret_all_mail_info:
      "Aster Mail guarda este límite, pero no elimina ningún correo por ello.",
    fam_org_ret_off: "Desactivado",
    fam_org_ret_days: "días",
    fam_org_ret_enforce: "Aplicar a todos los miembros",
    fam_org_ret_enforce_info_title: "Aplicar a todos los miembros",
    fam_org_ret_enforce_info_desc:
      "Cuando este ajuste está activado, los límites de la papelera y del correo no deseado se aplican a tu cuenta, y Aster Mail pide a los miembros que los acepten. Los límites empiezan 7 días después de que un miembro los acepte. Cuando está desactivado, Aster Mail guarda los límites, pero no los aplica a ninguna cuenta.",
    fam_org_ret_enforce_on_desc:
      "Activado. Los límites de la papelera y del correo no deseado se aplican a tu cuenta y a los miembros que los acepten.",
    fam_org_ret_enforce_off_desc:
      "Desactivado. Aster Mail guarda estos límites, pero no los aplica a ninguna cuenta.",
    fam_org_ret_saving: "Guardando...",
    fam_org_ret_confirm_title: "¿Aplicar la retención a todos los miembros?",
    fam_org_ret_confirm_body:
      "El correo de la papelera y del correo no deseado que supere estos límites se elimina de tu cuenta de forma permanente. Cuando alguien se une a tu plan familiar, Aster Mail le pide que acepte los límites, que empiezan en su cuenta 7 días después. No puedes recuperar el correo eliminado.",
    fam_org_ret_confirm_cancel: "Cancelar",
    fam_org_ret_confirm_action: "Aplicar a todos los miembros",
    fam_org_ret_load_failed: "No se pudo cargar la configuración de retención",
    fam_org_ret_save_failed: "No se pudieron guardar los cambios",
    controlled_by_family_admin: "Controlado por un administrador familiar",
    fam_consent_title: "Se requiere consentimiento de los miembros",
    fam_consent_body:
      "Este cambio es para todo tu plan familiar. Se enviará una solicitud de consentimiento a {{count}} miembro(s). El cambio solo surtirá efecto cuando todos los miembros hayan aceptado.",
    fam_consent_cancel: "Cancelar",
    fam_consent_send: "Enviar solicitud de consentimiento",
    fam_consent_sent_toast:
      "Solicitud de consentimiento enviada a todos los miembros",
    fam_consent_send_failed: "No se pudo enviar la solicitud de consentimiento",
    fam_consent_banner:
      "Cambios de tu administrador familiar pendientes de tu aprobación: {{count}}",
    fam_consent_member_title: "Solicitudes de consentimiento del administrador",
    fam_consent_member_from: "Solicitado por {{name}}",
    fam_consent_member_accept: "Aceptar",
    fam_consent_member_decline: "Rechazar",
    fam_consent_member_accepted_toast: "Cambio aceptado",
    fam_consent_member_declined_toast: "Cambio rechazado",
    family_rule_join:
      "Este plan familiar elimina de forma permanente los correos antiguos de la papelera y del correo no deseado. Si te unes, aceptas estos límites para tu cuenta.",
    family_rule_line: "{{name}}: {{value}}",
    family_rule_not_set: "El plan familiar no establece ningún límite",
    family_rule_changed:
      "La regla de eliminación de la familia ha cambiado. Revisa los nuevos límites antes de continuar.",
    family_rule_claim_title: "Revisa la regla de eliminación de la familia",
    family_rule_claim_body:
      "Este plan familiar elimina de forma permanente los correos antiguos de la papelera y del correo no deseado. Si continúas, aceptas estos límites para tu cuenta nueva.",
    family_rule_claim_accept: "Aceptar y continuar",
    fam_rule_question_title: "Regla de eliminación de tu plan familiar",
    fam_rule_question_body:
      "El administrador de tu familia estableció límites para el correo de la papelera y del correo no deseado. Si aceptas, el correo que supere estos límites se elimina de tu cuenta de forma permanente a partir de 7 días después de que aceptes. Esto incluye el correo que ya tienes.",
    fam_rule_question_earlier:
      "Los límites que aceptaste antes se aplican hasta 7 días después de que aceptes los nuevos.",
    fam_rule_question_decline:
      "Si rechazas la regla, solo se aplican tus propios límites. Pueden ser más cortos que los de la familia y, en ese caso, los correos se eliminan antes.",
    fam_rule_accepted_toast: "Regla de eliminación aceptada",
    fam_rule_declined_toast:
      "Regla de eliminación rechazada. Se aplican tus propios límites.",
    fam_rule_wait_title: "La regla de eliminación empieza el {{date}}",
    fam_rule_wait_body:
      "Aceptaste estos límites. A partir del {{date}}, el correo antiguo de la papelera y del correo no deseado se elimina de tu cuenta de forma permanente según esta regla.",
    fam_rule_wait_note:
      "Si cancelas, esta regla no empieza y se mantienen los límites que se aplican hoy a tu cuenta. Pueden ser más cortos que los límites de la familia y, en ese caso, el correo se elimina antes.",
    fam_rule_decline_waiting:
      "Si rechazas, la regla que aceptaste antes no empieza y se mantienen los límites que se aplican hoy a tu cuenta. Pueden ser más cortos que los límites de la familia y, en ese caso, el correo se elimina antes.",
    fam_rule_wait_cancel: "Cancelar regla",
    fam_rule_canceled_toast: "Regla de eliminación cancelada",
    fam_rule_decline_keeps:
      "Si rechazas, se mantienen los límites que aceptaste antes.",
    fam_rule_decline_legacy:
      "Tu cuenta ya sigue los límites del plan familiar. Si rechazas, se aplican tus propios límites. Pueden ser más cortos que los de la familia y, en ese caso, el correo se elimina antes.",
    fam_rule_declined_earlier_toast:
      "Regla de eliminación rechazada. Se mantienen los límites que aceptaste antes.",
    fam_consent_retention_warning:
      "Si se aplica este cambio, el correo de la papelera y del correo no deseado que supere los nuevos límites se elimina de tu cuenta de forma permanente, incluido el correo que ya tienes. La eliminación empieza 7 días después de que se aplique el cambio.",
    fam_consent_retention_binds:
      "Si se aplica este cambio, los límites de la familia para la papelera y el correo no deseado se aplican a tu cuenta, aunque los hayas rechazado antes. El correo que supere esos límites se elimina entonces de tu cuenta de forma permanente.",
    fam_consent_not_enforced:
      "{{name}}: este ajuste se guarda, pero Aster Mail no lo hace cumplir.",
    fam_consent_filter_not_enforced:
      "Este filtro se guarda, pero Aster Mail no lo aplica al correo entrante.",
    fam_consent_unknown_title: "Cambio solicitado en tu plan familiar",
    fam_consent_unreadable:
      "Aster Mail no puede mostrar los detalles de este cambio, así que no puedes aceptarlo. Puedes rechazarlo.",
    fam_consent_filter_type: "Tipo",
    fam_consent_filter_allow: "Permitir",
    fam_consent_filter_scope: "Se aplica a",
    fam_consent_filter_scope_all: "Toda la familia",
    fam_consent_filter_scope_members: "Solo miembros",
    fam_consent_answer_failed:
      "No se ha podido guardar tu respuesta. Inténtalo de nuevo.",
    fam_consent_change: "{{name}}: de {{old}} a {{new}}",
    fam_consent_note: "Nota del administrador: {{note}}",
    fam_consent_withdrawn:
      "Esta solicitud se ha retirado. No tienes que responder.",
    fam_consent_changed:
      "Esta solicitud ha cambiado. Revísala y responde de nuevo.",
    fam_consent_gone: "Esta solicitud ya se ha resuelto o ha caducado.",
    fam_consent_imap: "Acceso por IMAP y SMTP",
    fam_consent_forwarding: "Bloquear el reenvío a direcciones externas",
    fam_ret_member_answers:
      "Respuestas de los miembros: {{accepted}} aceptadas, {{waiting}} pendientes, {{declined}} rechazadas",
    fam_ret_save_withdraws:
      "Al guardar un cambio aquí, se retira cualquier solicitud de consentimiento abierta sobre estos límites.",
    fam_org_event_consent_request_cancelled:
      "Solicitud de consentimiento retirada",
    fam_org_activity_consent_request_cancelled:
      "Se ha retirado una solicitud de consentimiento tras una acción de {{actor}}",
    fam_ret_unsaved_consent:
      "Los cambios requieren el consentimiento de los miembros antes de guardar",
    fam_ret_request_consent: "Solicitar consentimiento",
    fam_consent_retention_desc:
      "Actualizar la política de retención de datos que afecta a todas las cuentas de miembros",
    fam_consent_filter_create_desc:
      "Añadir una regla de filtro para todos los miembros de la organización",
    fam_consent_filter_enable_desc:
      "Activar una regla de filtro para todos los miembros de la organización",
    fam_consent_security_desc:
      "Actualizar la política de seguridad que afecta a todas las cuentas de miembros",
    fam_org_member_storage_updated: "Almacenamiento actualizado",
    fam_org_member_save: "Guardar",
    fam_org_member_cancel: "Cancelar",
    fam_org_member_no_2fa: "Sin 2FA",
    fam_org_member_last_seen: "Visto por última vez {{time}}",
    fam_org_member_pool_remaining: "{{count}} GB restantes en el grupo",
    fam_org_time_never_seen: "Nunca visto",
    fam_org_time_just_now: "ahora mismo",
    fam_org_time_minutes: "hace {{count}} minutos",
    fam_org_time_hour: "hace {{count}} hora",
    fam_org_time_hours: "hace {{count}} horas",
    fam_org_time_yesterday: "Ayer",
    fam_org_time_days: "hace {{count}} días",
    fam_org_time_month: "hace {{count}} mes",
    fam_org_time_months: "hace {{count}} meses",
    fam_org_time_year: "hace {{count}} año",
    fam_org_time_years: "hace {{count}} años",
    fam_org_time_today: "hoy",
    fam_org_time_one_day_ago: "hace 1 día",
    fam_org_grace_banner:
      "Tu plan familiar caduca el {{date}}. Renuévalo para mantener el acceso.",
    fam_org_grace_banner_expired:
      "Tu plan familiar caducó el {{date}}. Renuévalo para recuperar el acceso.",
    fam_org_grace_banner_soon:
      "Tu plan familiar caduca pronto. Renuévalo para mantener el acceso.",
    fam_org_cancelled_banner:
      "Tu plan familiar se ha cancelado. Los miembros perderán el acceso.",
    fam_org_manage_billing: "Gestionar facturación",
    fam_org_heading: "Familia",
    fam_org_status_active: "Activo",
    fam_org_status_expiring: "Por caducar",
    fam_org_status_expired: "Caducado",
    fam_org_status_cancelled: "Cancelado",
    fam_org_members_count:
      "{{used}} de {{max}} plazas usadas · {{count}} plazas disponibles",
    fam_org_members_count_plural:
      "{{used}} de {{max}} plazas ocupadas · {{seats}} plazas disponibles",
    fam_seats_breakdown:
      "{{members}} miembros, {{invites}} invitaciones, {{reserved}} direcciones reservadas",
    fam_org_setting_up: "Configurando tu plan familiar...",
    fam_org_refresh: "Actualizar",
    fam_org_checklist_title: "Comienza con tu plan familiar",
    fam_org_checklist_subscribe: "Suscríbete a un plan familiar",
    fam_org_checklist_invite: "Invita a tu primer miembro",
    fam_org_checklist_security: "Revisa la configuración de seguridad",
    fam_org_back_to_family: "Familia",
    fam_org_section_people: "Personas",
    fam_org_section_controls: "Controles",
    fam_org_meter_seats: "Plazas",
    fam_org_meter_assigned: "Almacenamiento asignado",
    fam_org_unassigned_value: "{{size}} sin asignar",
    fam_org_you_manage: "Administras este plan",
    fam_org_you_are_member: "Eres miembro de este plan",
    fam_org_leave_desc: "Quita tu cuenta de este plan familiar",
    fam_org_invite_title: "Invitar a alguien",
    fam_org_row_members_desc:
      "Invita a personas y administra su almacenamiento",
    fam_org_row_kids_desc: "Crea direcciones para niños",
    fam_org_row_shared_desc: "Buzones que pueden usar varios miembros",
    fam_org_row_groups_desc: "Direcciones que entregan a varios miembros",
    fam_org_row_filters_desc:
      "Reglas que se aplican al correo de todos los miembros",
    fam_org_row_domains_desc:
      "Dominios personalizados compartidos con los miembros",
    fam_org_row_security_desc: "Requisitos de dos factores e inicio de sesión",
    fam_org_row_retention_desc:
      "Cuánto tiempo se conserva el correo de la familia",
    fam_org_row_activity_desc: "Cambios recientes en el plan familiar",
    fam_org_n_members: "{{count}} miembros",
    fam_org_n_members_one: "{{count}} miembro",
    fam_org_n_members_other: "{{count}} miembros",
    fam_org_n_invites: "{{count}} invitaciones",
    fam_org_n_invites_one: "{{count}} invitación",
    fam_org_n_invites_other: "{{count}} invitaciones",
    fam_org_n_reserved: "{{count}} direcciones reservadas",
    fam_org_n_reserved_one: "{{count}} dirección reservada",
    fam_org_n_reserved_other: "{{count}} direcciones reservadas",
    fam_org_assigned_of_total: "{{used}} de {{total}} asignados",
    fam_org_stat_members: "Miembros",
    fam_org_stat_storage_used: "Almacenamiento usado",
    fam_org_stat_unassigned: "Sin asignar",
    fam_org_stat_seats_available: "{{count}} plazas disponibles",
    fam_org_stat_seats_available_plural: "{{count}} plazas disponibles",
    fam_org_stat_pending: "{{count}} pendiente",
    fam_org_stat_of_total: "de {{total}} en total",
    fam_org_preview_more: "+{{count}} más",
    fam_org_preview_owner: "Propietario",
    fam_org_preview_manage: "Gestionar",
    fam_org_summary_security: "Seguridad",
    fam_org_summary_checking: "Comprobando el cumplimiento...",
    fam_org_summary_all_2fa: "Todos los miembros tienen 2FA",
    fam_org_summary_partial_2fa: "{{compliant}}/{{total}} tienen 2FA",
    fam_org_seats_full_notice:
      "Las 2 plazas están en uso. Mejora al plan Familiar para hasta 6 miembros.",
    fam_org_upgrade: "Mejorar",
    fam_org_manage_billing_plan: "Gestionar facturación y cambios de plan",
    fam_org_no_members_title: "Aún no hay miembros",
    fam_org_no_members_desc:
      "Invita a alguien para compartir este plan familiar",
    fam_org_members_info_title: "Miembros",
    fam_org_members_info_desc:
      "Todos los integrantes de tu plan familiar. Cada miembro tiene su propia cuenta independiente y cifrada. Como propietario, puedes invitar personas, definir la asignación de almacenamiento de cada miembro, transferir la propiedad o eliminar miembros.",
    fam_org_add_member: "Añadir miembro",
    fam_org_gb: "GB",
    fam_org_revoke_link_first: "Revoca primero el enlace existente",
    fam_org_storage_used_label: "{{size}} usados",
    fam_org_storage_remaining_label: "{{size}} restantes",
    fam_org_invite_cancel: "Cancelar",
    fam_org_invite_allocated: "{{count}} GB asignados",
    fam_org_invite_sent_ago: "enviada {{time}}",
    fam_org_wizard_welcome: "Te damos la bienvenida a tu plan familiar",
    fam_org_wizard_setup_desc: "Asistente de configuración del plan familiar",
    fam_org_wizard_storage_summary:
      "{{storage}} de almacenamiento compartido - hasta {{count}} miembros",
    fam_org_wizard_feat_members: "Miembros",
    fam_org_wizard_feat_members_desc:
      "Invita hasta {{count}} personas y define el almacenamiento por miembro",
    fam_org_wizard_feat_security: "Seguridad",
    fam_org_wizard_feat_security_desc:
      "Exige 2FA, limita las sesiones y bloquea el reenvío",
    fam_org_wizard_feat_groups: "Grupos",
    fam_org_wizard_feat_groups_desc:
      "Dirige el correo a varios miembros a la vez",
    fam_org_wizard_feat_filters: "Filtros",
    fam_org_wizard_feat_filters_desc:
      "Reglas de bloqueo, archivado y etiquetado para toda la organización",
    fam_org_wizard_feat_domains: "Dominios",
    fam_org_wizard_feat_domains_desc:
      "Comparte dominios personalizados entre los miembros",
    fam_org_wizard_feat_retention: "Retención",
    fam_org_wizard_feat_retention_desc:
      "Elimina automáticamente papelera, spam y correo antiguo",
    fam_org_wizard_not_now: "Ahora no",
    fam_org_wizard_get_started: "Comenzar",
    fam_org_wizard_invite_title: "Invita a tu primer miembro",
    fam_org_wizard_invite_desc: "Recibirá un correo con un enlace para unirse.",
    fam_org_wizard_member_placeholder: "member@example.com",
    fam_org_wizard_storage_label: "Almacenamiento para este miembro",
    fam_org_wizard_pool_remaining: "{{count}} GB restantes en el grupo",
    fam_org_wizard_back: "Atrás",
    fam_org_wizard_skip: "Omitir por ahora",
    fam_org_wizard_send_invite: "Enviar invitación",
    fam_org_wizard_done_title_sent: "Invitación enviada. Explora tu plan.",
    fam_org_wizard_done_title: "Explora tu plan familiar",
    fam_org_wizard_done_desc_sent:
      "Invitación enviada a {{email}}. Tienen 7 días para aceptarla.",
    fam_org_wizard_done_desc:
      "Esto es todo lo que puedes configurar desde las pestañas de arriba.",
    fam_org_wizard_invite_sent_to: "Invitación enviada a {{email}}",
    fam_org_wizard_grid_security: "Seguridad",
    fam_org_wizard_grid_security_desc:
      "Exige 2FA y define límites de sesión para todos los miembros",
    fam_org_wizard_grid_groups: "Grupos",
    fam_org_wizard_grid_groups_desc:
      "Crea buzones compartidos que se dirigen a varios miembros",
    fam_org_wizard_grid_filters: "Filtros",
    fam_org_wizard_grid_filters_desc:
      "Bloquea remitentes y aplica reglas en todas las bandejas de los miembros",
    fam_org_wizard_grid_domains: "Dominios",
    fam_org_wizard_grid_domains_desc:
      "Comparte un dominio personalizado para que los miembros puedan enviar desde él",
    fam_org_wizard_grid_retention: "Retención",
    fam_org_wizard_grid_retention_desc:
      "Define programaciones de eliminación automática para papelera, spam y correo enviado",
    fam_org_wizard_grid_activity: "Registro de actividad",
    fam_org_wizard_grid_activity_desc:
      "Consulta cada acción del administrador: invitaciones, eliminaciones, cambios de política",
    fam_org_wizard_done: "Listo",
    fam_org_plan_upgraded: "Plan mejorado",
    fam_org_invalid_email: "Introduce una dirección de correo válida",
    fam_org_invalid_storage: "Introduce un almacenamiento de al menos 1 GB",
    fam_org_invite_revoked_toast: "Invitación revocada",
    fam_org_member_removed_toast: "Miembro eliminado",
    fam_org_admin_transferred_toast: "Administración transferida",
    title: "Configuración",
    general: "General",
    account: "Cuenta",
    appearance: "Apariencia",
    security: "Seguridad",
    security_description: "Preferencias de privacidad y seguridad",
    notifications: "Notificaciones",
    notifications_denied_help:
      "Las notificaciones están bloqueadas por tu navegador. Actívalas en la configuración del sitio de tu navegador para habilitarlas.",
    preferences: "Preferencias",
    compose: "Redactar",
    templates: "Plantillas",
    feedback: "Comentarios",
    feedback_description: "Haznos saber cómo podemos mejorar",
    language: "Idioma",
    language_description: "Elige tu idioma preferido",
    theme: "Tema",
    theme_description: "Selecciona tu esquema de colores preferido",
    theme_light: "Claro",
    theme_dark: "Oscuro",
    theme_system: "Sistema",
    color_theme: "Tema de color",
    color_theme_description:
      "Elige una paleta de colores predefinida para la app",
    color_theme_default: "Predeterminado",
    color_theme_purple: "Morado",
    color_theme_green: "Verde",
    color_theme_rose: "Rosa",
    color_theme_orange: "Naranja",
    color_theme_teal: "Verde azulado",
    color_theme_indigo: "Índigo",
    color_theme_amber: "Ámbar",
    color_theme_cyan: "Cian",
    color_theme_slate: "Pizarra",
    color_theme_aster_blue: "Aster Blue",
    color_theme_lime: "Lima",
    color_theme_fuchsia: "Fucsia",
    color_theme_emerald: "Esmeralda",
    color_theme_pink: "Rosa",
    color_theme_black: "Negro",
    custom_theme_title: "Tema personalizado",
    custom_theme_description:
      "Crea tu propia paleta de colores, guardada en tu dispositivo",
    custom_theme_colors_title: "Colores del tema",
    custom_theme_color_label: "Color base",
    language_format_title: "Idioma y formato",
    custom_theme_active: "Aplicado actualmente",
    custom_theme_inactive: "Elige un color para aplicar tu tema personalizado",
    custom_theme_role_accent: "Acento",
    custom_theme_role_accent_hover: "Acento (hover)",
    custom_theme_role_background: "Fondo",
    custom_theme_role_background_secondary: "Fondo (secundario)",
    custom_theme_role_sidebar: "Barra lateral",
    custom_theme_role_text: "Texto",
    custom_theme_role_text_secondary: "Texto (secundario)",
    custom_theme_role_border: "Borde",
    custom_theme_reset_role: "Restablecer a automático",
    custom_theme_reset_all: "Restablecer todo a automático",
    font_choice_title: "Fuente",
    font_choice_description: "Elige la fuente usada en toda la app",
    font_option_default: "Predeterminada de Aster",
    font_option_system: "Fuente del sistema",
    writing_font_title: "Fuente de escritura",
    writing_font_description:
      "Fuente que ves al escribir un correo. No cambia lo que ven los destinatarios.",
    email_font_choice_title: "Fuente de los correos",
    email_font_choice_description: "Fuente usada al leer correos",
    email_font_option_match_app: "Igual que la app",
    email_address: "Dirección de correo",
    email_address_description: "Tu dirección de correo principal",
    display_name: "Nombre para mostrar",
    display_name_description: "Nombre mostrado a los destinatarios",
    signature: "Firma",
    signature_description: "Configuración de firma de correo",
    signature_disabled: "Deshabilitada",
    signature_enabled: "Habilitada",
    signature_custom: "Personalizada",
    custom_signature: "Firma personalizada",
    time_zone: "Zona horaria",
    time_zone_description:
      "Zona horaria con la que se muestran las horas de los correos en todos tus dispositivos",
    time_zone_auto: "Automática (zona del dispositivo)",
    time_zone_search_placeholder: "Buscar una ciudad o región",
    time_zone_no_results: "No hay zonas horarias coincidentes",
    time_zone_show_all: "Mostrar todas las zonas horarias",
    date_format: "Formato de fecha",
    date_format_description: "Cómo se muestran las fechas",
    calendar_invitations: "Invitaciones de calendario",
    calendar_invitations_description:
      "Elige cuándo se añade una invitación a tu calendario",
    calendar_invitations_when_responding: "Cuando respondes",
    calendar_invitations_on_open: "Cuando abres la invitación",
    week_starts_on: "Primer día de la semana",
    week_starts_on_description:
      "Elige el día en que empieza la semana en los selectores de fecha y en Aster Calendar",
    density: "Densidad",
    density_description: "Ajustar el espaciado de los elementos",
    density_comfortable: "Cómodo",
    density_compact: "Compacto",
    auto_save_drafts: "Guardar borradores automáticamente",
    auto_save_drafts_description:
      "Guardar borradores automáticamente mientras redactas",
    desktop_notifications: "Notificaciones de escritorio",
    desktop_notifications_description:
      "Recibir notificaciones de nuevos correos",
    email_notifications: "Notificaciones por correo",
    email_notifications_description: "Recibir resúmenes por correo",
    sound: "Sonido",
    sound_description: "Reproducir sonido para nuevos correos",
    two_factor_auth: "Autenticación de dos factores",
    two_factor_auth_description: "Añade una capa extra de seguridad",
    encryption_keys: "Claves de cifrado",
    encryption_keys_description:
      "Tus claves de cifrado se almacenan de forma segura en memoria",
    end_to_end_encryption: "Cifrado de extremo a extremo",
    always_on: "Siempre activo",
    your_encryption_key: "Tu clave OpenPGP",
    key_fingerprint: "Código de verificación",
    external_key_title: "Tu propia clave OpenPGP",
    external_key_description:
      "Importa una clave que ya usas en otras apps. Aster Mail la usa para leer el correo cifrado con esa clave y, cuando la publicas, las personas fuera de Aster pueden encontrarla.",
    external_key_none: "No has importado ninguna clave.",
    external_key_import: "Importar clave",
    external_key_import_title: "Importa tu clave OpenPGP",
    external_key_import_description:
      "Elige el archivo que contiene tu clave privada. Aster Mail cifra la clave con las claves de tu cuenta antes de que salga de este dispositivo.",
    external_key_file_label: "Archivo de clave",
    external_key_choose_file: "Elegir archivo",
    external_key_passphrase_label: "Frase de contraseña de la clave",
    external_key_passphrase_hint:
      "Si tu clave tiene una frase de contraseña, escríbela aquí. Aster Mail no la guarda.",
    external_key_check: "Continuar",
    external_key_review_title: "Revisa tu clave",
    external_key_review_description:
      "Comprueba estos datos antes de importar la clave.",
    external_key_algorithm: "Algoritmo",
    external_key_expiry: "Caduca",
    external_key_never_expires: "No caduca",
    external_key_expires_on: "Caduca el {{date}}",
    external_key_expires_soon:
      "Esta clave caduca el {{date}}. Para seguir recibiendo correo cifrado, amplía la caducidad en la app donde creaste la clave y luego reemplázala aquí.",
    external_key_expires_soon_short: "Caduca pronto",
    external_key_warning_rsa_2048:
      "Esta clave usa RSA de 2048 bits, por debajo de las recomendaciones actuales. Considera crear una clave más segura.",
    external_key_changes_title: "Aster Mail hace estos cambios en la clave:",
    external_key_change_preferences:
      "Actualiza las preferencias de algoritmo para que los remitentes usen un cifrado sólido.",
    external_key_change_user_id: "Añade {{address}} a la clave.",
    external_key_change_attributes: "Elimina las fotos adjuntas a la clave.",
    external_key_change_certifications: "Elimina las firmas de otras personas.",
    external_key_change_user_ids_removed:
      "Elimina las identidades caducadas o revocadas.",
    external_key_change_subkeys_removed:
      "Elimina las subclaves que no son válidas.",
    external_key_replace_warning:
      "Al reemplazar la clave se elimina la actual. El correo cifrado con la clave anterior deja de poder leerse en todos los dispositivos.",
    external_key_imported: "Clave importada",
    external_key_your_key: "Clave importada",
    external_key_published: "Publicada",
    external_key_not_published: "No publicada",
    external_key_publish_label: "Publicar para remitentes externos",
    external_key_publish_description:
      "Las personas fuera de Aster que buscan {{address}} encuentran esta clave y la usan para cifrar el correo que te envían.",
    external_key_stop_publishing: "Dejar de publicar",
    external_key_published_toast: "Clave publicada",
    external_key_unpublished_toast: "La clave ya no está publicada",
    external_key_replace: "Reemplazar clave",
    external_key_delete: "Eliminar clave",
    external_key_delete_title: "¿Eliminar tu clave importada?",
    external_key_delete_message:
      "El correo que los remitentes externos cifraron con esta clave deja de poder leerse en todos los dispositivos. No puedes deshacer esta acción.",
    external_key_deleted_toast: "Clave eliminada",
    external_key_devices_not_ready:
      "Algunos de tus dispositivos aún no pueden usar esta clave. Actualiza Aster Mail en estos dispositivos y vuelve a intentarlo.",
    external_key_device_row: "{{platform}}, última actividad el {{date}}",
    external_key_needs_reimport:
      "Aster Mail no puede abrir tu clave importada en este dispositivo. Para seguir leyendo el correo cifrado con ella, vuelve a importar la clave.",
    external_key_needs_upgrade:
      "Para importar tu propia clave, primero cambia tu contraseña. Al cambiarla, tu cuenta pasa al formato de clave que necesita esta función.",
    external_key_open_password_settings: "Abrir ajustes de contraseña",
    external_key_export_public: "Exportar clave pública",
    external_key_device_android: "Android",
    external_key_device_ios: "iOS",
    external_key_device_desktop: "App de escritorio",
    external_key_device_web: "Web",
    external_key_device_bridge: "Aster Bridge",
    external_key_device_other: "Otro dispositivo",
    external_key_uid_mismatch:
      "Esta clave no incluye {{address}}, así que no está publicada. Para publicarla, añade un ID de usuario con esta dirección en la app donde creaste la clave y vuelve a importarla.",
    external_key_error_unreadable:
      "Aster Mail no puede leer este archivo. Elige un archivo que contenga una clave privada OpenPGP.",
    external_key_error_read_file:
      "Aster Mail no puede abrir este archivo. Inténtalo de nuevo.",
    external_key_error_not_private:
      "Este archivo contiene una clave pública. Elige el archivo que contiene tu clave privada.",
    external_key_error_unsupported_version:
      "Aster Mail no admite esta versión de clave. Usa una clave de versión 4.",
    external_key_error_unsupported_algorithm:
      "Aster Mail admite claves RSA y Curve25519. Esta clave usa otro algoritmo.",
    external_key_error_weak_rsa:
      "Esta clave RSA tiene menos de 2048 bits. Usa una clave más segura.",
    external_key_error_stub_key:
      "Esta clave no contiene todas sus partes privadas. Si la guardas en una tarjeta inteligente, exporta una copia completa.",
    external_key_error_passphrase_required:
      "Esta clave tiene una frase de contraseña. Escríbela para continuar.",
    external_key_error_wrong_passphrase:
      "La frase de contraseña es incorrecta.",
    external_key_error_expired:
      "Esta clave ha caducado. Amplía su caducidad en la app donde la creaste y vuelve a importarla.",
    external_key_error_revoked:
      "Esta clave está revocada, así que no puedes importarla.",
    external_key_revocation_saved:
      "Revocación guardada. Tu clave ya no está publicada.",
    external_key_error_invalid_signature:
      "Esta clave tiene una autofirma no válida.",
    external_key_error_weak_signature:
      "Esta clave está firmada con un algoritmo hash débil. Vuelve a firmarla con SHA-256 o superior.",
    external_key_error_no_encryption_subkey:
      "Esta clave no tiene ninguna subclave que pueda cifrar correo.",
    external_key_error_fingerprint_changed:
      "Aster Mail no puede preparar esta clave sin cambiar su huella. Prueba con otra clave.",
    external_key_error_exists:
      "Ya tienes una clave importada. Para usar otra, reemplázala.",
    external_key_error_generic: "Algo salió mal. Inténtalo de nuevo.",
    key_publish_step_up_title: "Confirma tu contraseña",
    key_publish_step_up_renewal_description:
      "Tu clave de cifrado se renovó. Para publicar la nueva clave y que otras personas puedan enviarte correo cifrado, introduce tu contraseña.",
    key_publish_step_up_external_description:
      "Para publicar tu clave y que otras personas puedan encontrarla, introduce tu contraseña.",
    key_publish_step_up_repair_description:
      "Para actualizar la clave de identidad de tu cuenta y terminar la actualización de claves, introduce tu contraseña.",
    protection_change_step_up_description:
      "Para hacer este cambio, confirma tu contraseña.",
    key_publish_step_up_confirm: "Publicar clave",
    external_key_error_step_up:
      "Para publicar tu clave, confirma tu contraseña e inténtalo de nuevo.",
    external_key_error_file_too_large:
      "Este archivo supera 1 MB. Elige el archivo que contiene solo tu clave.",
    external_key_error_rsa_too_large:
      "Esta clave RSA tiene más de 4096 bits. Aster Mail admite claves RSA de hasta 4096 bits.",
    external_key_error_invalid_key_material:
      "La parte privada de esta clave no coincide con su parte pública, así que el archivo podría estar dañado. Exporta una copia nueva de la clave e inténtalo de nuevo.",
    external_key_error_no_user_id:
      "Esta clave no tiene un ID de usuario válido. Añade uno en la app donde creaste la clave y vuelve a importarla.",
    external_key_error_aster_key:
      "Esta clave la creó Aster Mail para tu cuenta. Importa una clave que hayas creado en otra app.",
    external_key_error_bad_challenge:
      "La solicitud de verificación caducó. Inténtalo de nuevo.",
    external_key_error_bad_signature:
      "Aster Mail no pudo verificar que esta clave te pertenece. Comprueba que elegiste el archivo de clave correcto e inténtalo de nuevo.",
    external_key_error_not_available:
      "Importar tu propia clave no está disponible para tu cuenta.",
    external_key_error_account_changed:
      "Cambiaste de cuenta mientras se guardaba la clave. Vuelve a la cuenta que quieres usar e inténtalo de nuevo.",
    external_key_error_key_changed:
      "Tu clave importada cambió en otro dispositivo. Cierra esta ventana e inténtalo de nuevo.",
    external_key_error_stop_publishing:
      "Aster Mail no pudo dejar de publicar tu clave. Inténtalo de nuevo.",
    external_key_revocation_confirm_title: "¿Guardar la clave revocada?",
    external_key_revocation_confirm_message:
      "Este archivo revoca tu clave importada. Al guardarlo, Aster Mail deja de publicar la clave y nadie puede usarla para cifrar correos nuevos para ti. Puedes seguir leyendo los correos que ya recibiste.",
    external_key_revocation_confirm: "Guardar revocación",
    external_key_loading: "Cargando la configuración de tu clave",
    external_key_expired_short: "Caducada",
    info_fingerprint_title: "¿Qué es este código?",
    info_fingerprint_description:
      "Un código corto creado a partir de tu clave de cifrado. Si la persona con la que te escribes compara este código con el suyo y coincide, ambos pueden estar seguros de que sus mensajes son privados y no han sido manipulados.",
    info_active_key_title: "Clave activa",
    info_active_key_description:
      "Aster usa esta clave para cifrar y firmar tu correo. Las claves anteriores se conservan, así que puedes seguir leyendo mensajes antiguos.",
    copy_fingerprint: "Copiar código de verificación",
    copy_public_key: "Copiar clave pública",
    view_public_key: "Ver clave pública",
    failed_download_codes:
      "No se pudieron descargar los códigos de recuperación. Inténtalo de nuevo.",
    export_keys: "Exportar claves y códigos de recuperación",
    recovery_codes: "Códigos de recuperación",
    changes_saved_automatically: "Los cambios se guardan automáticamente",
    reset: "Restablecer",
    behavior: "Comportamiento",
    behavior_description: "Personaliza el comportamiento de la aplicación",
    developer: "Desarrollador",
    developer_description:
      "Herramientas de desarrollo e información de depuración",
    updates: "Actualizaciones",
    updates_description:
      "Buscar actualizaciones y configurar actualizacion automatica",
    updates_check_now: "Buscar actualizaciones",
    updates_checking: "Buscando actualizaciones...",
    updates_up_to_date: "Estas en la ultima version",
    updates_check_failed:
      "No se pudo buscar actualizaciones. Vuelve a intentarlo en un momento.",
    updates_install_failed:
      "No se pudo instalar la actualización. Vuelve a intentarlo o descarga la última versión desde astermail.org/download.",
    updates_available: "Actualizacion disponible: {{version}}",
    updates_current_version: "Version actual: {{version}}",
    updates_install_and_restart: "Instalar y reiniciar",
    updates_installing: "Descargando actualizacion... {{percent}}%",
    updates_downloading: "Descargando actualizacion...",
    updates_last_checked: "Ultima comprobacion {{when}}",
    updates_never_checked: "Nunca comprobado",
    updates_auto_label: "Buscar actualizaciones automaticamente",
    updates_auto_description:
      "Aster Mail busca versiones nuevas y te avisa cuando hay una lista para instalar.",
    updates_release_notes: "Notas de la version",
    updates_banner_title: "Aster Mail {{version}} esta disponible",
    updates_banner_action: "Instalar ahora",
    updates_unsupported:
      "Las actualizaciones son gestionadas por su sistema operativo o navegador",
    updates_dismiss: "Mas tarde",
    updates_card_preparing: "Preparando la actualización",
    updates_card_preparing_detail: "Iniciando la descarga",
    updates_card_downloading: "Descargando Aster Mail {{version}}",
    updates_card_size: "{{downloaded}} de {{total}}",
    updates_card_installing: "Instalando la actualización",
    updates_card_installing_detail: "Aster Mail se reiniciará en un momento.",
    updates_card_failed: "No se pudo instalar la actualización",
    updates_card_failed_detail: "Comprueba tu conexión e inténtalo de nuevo.",
    updates_card_available_detail:
      "Aster Mail se reinicia para terminar la instalación.",
    updates_time_left_moment: "Casi listo",
    updates_time_left_seconds: "Quedan unos {{seconds}} s",
    updates_time_left_minutes: "Quedan unos {{minutes}} min",
    updates_try_again: "Reintentar",
    updates_whats_new: "Novedades",
    billing: "Facturación",
    billing_description: "Gestiona tu suscripción y métodos de pago",
    undo_send: "Deshacer envío",
    undo_send_description:
      "Establece un retraso antes de enviar el correo para poder deshacer el envío",
    blocked: "Bloqueados",
    blocked_description: "Gestionar remitentes bloqueados",
    accessibility: "Accesibilidad",
    encryption: "Cifrado",
    aliases_and_domains: "Alias y dominios",
    ghost_aliases: "Alias fantasma",
    snooze: "Posponer",
    mail_management: "Gestión de correo",
    change_appearance: "Cambiar la apariencia de Aster",
    security_settings: "Configuración de seguridad",
    login_alerts_sessions_title: "Alertas de inicio de sesión y sesiones",
    manage_security_description:
      "Gestiona la seguridad de tu cuenta y las preferencias de autenticación",
    session_timeout: "Tiempo de espera de sesión",
    session_timeout_disabled:
      "El tiempo de espera de sesión está deshabilitado",
    timeout_duration: "Duración del tiempo de espera",
    timeout_logout_description:
      "Tras este periodo de inactividad, se cierra tu sesión y tendrás que volver a iniciarla.",
    login_alerts: "Alertas de inicio de sesión",
    login_alerts_description:
      "Recibe notificaciones de nuevos inicios de sesión en tu cuenta",
    recent_sign_ins: "Inicios de sesión recientes",
    no_sign_in_history: "Aun no hay historial de inicio de sesion",
    external_link_warnings: "Advertencias de enlaces externos",
    unsubscribe_confirm: "Confirmación para cancelar suscripciones",
    unsubscribe_confirm_enabled:
      "Confirmar antes de abrir la página para cancelar la suscripción de un remitente",
    unsubscribe_confirm_disabled:
      "Las páginas para cancelar suscripciones se abren sin confirmación",
    external_link_warning_enabled:
      "Mostrar advertencia antes de abrir enlaces externos en correos",
    external_link_warning_disabled:
      "Los enlaces se abren directamente sin confirmación",
    ipfs_attachment_storage: "Almacenamiento de adjuntos en IPFS",
    ipfs_enabled_description:
      "Los adjuntos se guardan en el almacenamiento IPFS privado de Aster",
    ipfs_disabled_description:
      "Guardar los adjuntos en el almacenamiento IPFS privado de Aster",
    forward_secrecy: "Secreto perfecto hacia adelante",
    forward_secrecy_disable_title: "¿Desactivar el secreto hacia adelante?",
    forward_secrecy_disable_message:
      "Los mensajes nuevos dejan de usar claves rotativas, así que una clave filtrada más adelante puede abrir más de tu correo. Puedes volver a activarlo cuando quieras.",
    login_alerts_disable_title: "¿Desactivar las alertas de inicio de sesión?",
    login_alerts_disable_message:
      "Dejas de recibir un correo cuando un dispositivo nuevo inicia sesión en tu cuenta.",
    turn_off_action: "Desactivar",
    forward_secrecy_enabled_description: "Las claves se rotan {{frequency}}",
    forward_secrecy_disabled_description:
      "Rotar automáticamente las claves de cifrado para mayor seguridad",
    forward_secrecy_setup_failed:
      "No se pudo activar el secreto hacia adelante. Comprueba tu conexión e inténtalo de nuevo.",
    current_key_status: "Estado actual de la clave",
    age: "Antigüedad",
    fingerprint: "Huella digital",
    pgp_key_checking: "Buscando una clave PGP...",
    pgp_key_found: "Clave PGP encontrada",
    pgp_key_not_found: "No hay clave PGP registrada",
    pgp_key_discovered_via: "Descubierta vía {source}",
    key_rotation_interval: "Intervalo de rotación de claves",
    key_history_limit: "Límite de historial de claves",
    key_history_description:
      "Las claves antiguas se conservan para descifrar correos antiguos. Establece ilimitado para historial completo.",
    rotate_keys_now: "Rotar claves ahora",
    rotate_keys_description:
      "Rotar manualmente tus claves de cifrado. Los correos antiguos seguirán siendo legibles.",
    rotate_keys_button: "Rotar",
    password: "Contraseña",
    change_password: "Cambiar contraseña",
    change_password_description: "Cambiar la contraseña de tu cuenta",
    password_last_updated: "Última actualización el {{date}}.",
    current_password: "Contraseña actual",
    new_password: "Nueva contraseña",
    confirm_new_password: "Confirmar nueva contraseña",
    enter_current_password: "Ingresa la contraseña actual",
    enter_new_password: "Ingresa la nueva contraseña",
    confirm_new_password_placeholder: "Confirmar nueva contraseña",
    passwords_do_not_match: "Las contraseñas no coinciden",
    password_min_length: "La contraseña debe tener al menos 8 caracteres",
    password_max_length: "La contraseña debe tener menos de 128 caracteres",
    user_not_found: "Usuario no encontrado",
    session_expired_sign_in: "Tu sesión ha caducado. Vuelve a iniciar sesión.",
    current_password_incorrect: "La contraseña actual es incorrecta",
    failed_change_password:
      "No se pudo cambiar tu contraseña. Inténtalo de nuevo.",
    plan_badge_star: "Star",
    plan_badge_nova: "Nova",
    plan_badge_supernova: "Supernova",
    plan_badge_aria: "Suscriptor {{plan}}",
    plan_badge_thanks: "Gracias por ser suscriptor de {{plan}}.",
    alias_reencrypt_failed:
      "No se pudo volver a cifrar de forma segura uno de tus alias, así que tu contraseña no cambió. Elimina el alias afectado e inténtalo de nuevo, o contacta con soporte.",
    contact_reencrypt_failed:
      "No se pudo volver a cifrar de forma segura uno de tus contactos, así que tu contraseña no cambió. Elimina el contacto afectado e inténtalo de nuevo, o contacta con soporte.",
    password_change_client_upgrade_required:
      "Esta versión de Aster Mail no puede cambiar tu contraseña. Actualiza a la versión más reciente e inténtalo de nuevo.",
    password_change_reencryption_incomplete:
      "Algunos de tus alias no terminaron de cifrarse de nuevo, por lo que tu contraseña no cambió. Inténtalo de nuevo y ponte en contacto con el equipo de soporte si sigue ocurriendo.",
    password_change_fingerprint_mismatch:
      "Esta sesión se inició en otra red u otro navegador, por lo que Aster Mail no cambió tu contraseña. Para cambiarla, cierra sesión, vuelve a iniciar sesión e inténtalo de nuevo.",
    password_change_identity_continuity_required:
      "Aster Mail no cambió tu contraseña porque el cambio eliminaría claves de cifrado que necesitan tus mensajes anteriores. Para volver a intentarlo, cierra sesión, vuelve a iniciar sesión y cambia tu contraseña.",
    password_change_data_not_carried:
      "Aster Mail no cambió tu contraseña porque no se pudieron trasladar algunos de tus datos cifrados. No se perdió nada. Para intentarlo de nuevo, cierra sesión, vuelve a iniciarla y cambia tu contraseña.",
    password_change_vault_changed:
      "Tus claves de cifrado cambiaron en otro dispositivo mientras cambiabas tu contraseña, así que Aster Mail no la cambió. Inténtalo de nuevo.",
    password_change_code_hint:
      "Opcional. En un dispositivo de Guard aprobado, un código de tu app de autenticación aplica el cambio al instante en lugar de retenerlo.",
    password_change_vault_out_of_date:
      "Tu contraseña se cambió en otro dispositivo, por lo que esta sesión no está actualizada. Para cambiar tu contraseña, cierra sesión y vuelve a iniciar sesión con tu contraseña actual.",
    update_password: "Actualizar contraseña",
    updating: "Actualizando...",
    password_change_encrypted_data_warning:
      "Tus etiquetas, firmas y plantillas se vuelven a cifrar al cambiar la contraseña. Si tu conexión se cae durante este proceso, esos datos no se podrán recuperar.",
    password_change_background_reencrypt_failed:
      "Tu contraseña cambió, pero parte de tu correo enviado y de tus ajustes no terminó de cifrarse de nuevo. Ponte en contacto con el equipo de soporte si algo aparece ilegible.",
    previous_password: "Contraseña anterior",
    password_change_sent_mail_locked:
      "Tu contraseña cambió. {{count}} correos enviados estaban cifrados con una contraseña anterior y no se actualizaron. Para desbloquearlos, selecciona Recuperar datos en el aviso de la parte superior de tu bandeja de entrada.",
    password_changed_signing_out: "Contraseña cambiada. Cerrando sesión...",
    password_changed_success: "Contraseña cambiada",
    session_security: "Seguridad de sesión",
    browsers_and_devices: "Navegadores y dispositivos",
    session_privacy_description:
      "Por tu privacidad, no rastreamos detalles de sesión ni información del dispositivo",
    sign_out_everywhere: "Cerrar sesión en todos los demás dispositivos",
    signing_out: "Cerrando sesión...",
    sign_out_description:
      "Esto cerrará tu sesión en todos los demás dispositivos y navegadores",
    sign_out_everywhere_confirm:
      "¿Cerrar sesión en todos los demás dispositivos? Esto finaliza todas las demás sesiones activas.",
    sign_out_everywhere_success:
      "Sesión cerrada en {{count}} otra(s) sesión(es)",
    failed_sign_out:
      "No se pudo cerrar sesión en las demás sesiones. Inténtalo de nuevo.",
    active_now: "Activo ahora",
    minutes_ago: "hace {{count}} minutos",
    minutes_ago_one: "hace {{count}} minuto",
    hours_ago: "hace {{count}} horas",
    hours_ago_one: "hace {{count}} hora",
    days_ago: "hace {{count}} días",
    days_ago_one: "hace {{count}} día",
    this_device: "Este dispositivo",
    signed_in_date: "Sesión iniciada {{date}}",
    sign_out: "Cerrar sesión",
    sign_out_all_other: "Cerrar todas las demás sesiones",
    sign_out_session_confirm: "¿Cerrar esta sesión?",
    no_active_sessions: "No se encontraron sesiones activas",
    failed_load_sessions:
      "No se pudieron cargar las sesiones. Inténtalo de nuevo.",
    failed_load_security_status:
      "No se pudieron cargar tus ajustes de seguridad. Inténtalo de nuevo.",
    load_more_sessions: "Cargar {{count}} sesiones más",
    load_more_sessions_one: "Cargar {{count}} sesión más",
    two_fa_enabled: "Habilitada ({{count}} códigos de respaldo restantes)",
    two_fa_enabled_one: "Habilitada ({{count}} código de respaldo restante)",
    two_fa_add_security: "Añade una capa extra de seguridad con 2FA",
    basics_section_title: "Aspectos básicos",
    two_step_verification: "Verificación en dos pasos",
    two_step_verification_description:
      "Recomendamos exigir un código de verificación además de tu contraseña.",
    authenticator_app: "Aplicación de autenticación",
    enable_2fa: "Activar 2FA",
    notifications_configure: "Configura cómo y cuándo recibes notificaciones",
    notifications_enabled: "Notificaciones habilitadas",
    notifications_blocked: "Notificaciones bloqueadas",
    notifications_not_supported: "No compatible",
    permission_required: "Permiso requerido",
    notifications_enabled_description:
      "Recibirás notificaciones de escritorio para nuevos correos",
    notifications_blocked_description:
      "Habilita las notificaciones en la configuración de tu navegador",
    notifications_unsupported_description:
      "Tu navegador no es compatible con las notificaciones",
    permission_required_description:
      "Otorga permiso para recibir notificaciones",
    channels: "Canales",
    desktop: "Escritorio",
    show_desktop_notifications: "Mostrar notificaciones de escritorio",
    blocked_by_browser: "Bloqueado por el navegador",
    blocked_by_os: "Actívalas en los ajustes de notificaciones del sistema",
    open_system_notification_settings: "Abrir Ajustes",
    sound_new_notifications: "Reproducir sonido para nuevas notificaciones",
    badge_count_setting: "Distintivo de no leídos",
    badge_count_setting_description:
      "Mostrar el número de no leídos en el icono de la app",
    push: "Push",
    push_subscribe_failed:
      "Las notificaciones están activadas, pero no se pudo configurar la entrega en segundo plano. Solo recibes notificaciones mientras Aster Mail está abierto.",
    push_notifications_description: "Recibir notificaciones push en el móvil",
    events: "Eventos",
    new_emails: "Nuevos correos",
    new_email_description: "Cuando recibes un nuevo correo",
    replies: "Respuestas",
    replies_description: "Cuando alguien responde a tu correo",
    toast_position: "Posición de notificaciones",
    toast_position_description:
      "Dónde aparecen las notificaciones emergentes en la pantalla",
    toast_position_top: "Arriba",
    toast_position_top_right: "Arriba a la derecha",
    toast_position_middle: "En el centro",
    toast_position_bottom_right: "Abajo a la derecha",
    toast_position_top_left: "Arriba a la izquierda",
    toast_position_bottom_left: "Abajo a la izquierda",
    toast_duration: "Duración de la notificación",
    toast_duration_description:
      "Cuánto tiempo permanecen las notificaciones en pantalla",
    toast_duration_default: "Predeterminada (2 s)",
    toast_duration_long: "Larga (5 s)",
    toast_duration_longer: "Más larga (10 s)",
    toast_duration_longest: "Máxima (20 s)",
    notification_content: "Mostrar",
    notification_content_description:
      "Elige qué muestran las notificaciones de correo nuevo",
    notification_content_full: "Remitente y asunto",
    notification_content_sender: "Solo remitente",
    notification_content_hidden: "Sin remitente ni asunto",
    send_test_notification: "Enviar notificación de prueba",
    test_notification_blocked:
      "Activa las notificaciones de escritorio para probarlas.",
    quiet_hours: "Horas de silencio",
    enable_quiet_hours: "Habilitar horas de silencio",
    mute_notifications_description:
      "Silenciar notificaciones durante horarios establecidos",
    from: "Desde",
    to: "Hasta",
    behavior_shortcuts: "Comportamiento y atajos",
    mark_as_read: "Marcar como leído",
    mark_as_read_description: "Cuándo marcar correos como leídos",
    emails_per_page: "Correos por página",
    emails_per_page_description:
      "Número de correos mostrados por página en Recibidos, Archivo y otras carpetas",
    continuous_scrolling: "Desplazamiento continuo",
    continuous_scrolling_description:
      "Carga más correos a medida que te desplazas, en lugar de mostrarlos por páginas",
    immediately: "Inmediatamente",
    after_1_second: "Después de 1 segundo",
    after_3_seconds: "Después de 3 segundos",
    never_manual: "Nunca (solo manual)",
    auto_advance: "Después de archivar o eliminar",
    reactions_enabled: "Reacciones",
    reactions_enabled_description:
      "Permite reaccionar a los mensajes con emojis y ver las reacciones de otros",
    auto_advance_description:
      "Qué correo se abre después de archivar o eliminar el que estás leyendo",
    auto_advance_next: "Ir al siguiente correo",
    auto_advance_previous: "Ir al correo anterior",
    auto_advance_back: "Volver a la lista de correos",
    reading_pane_position: "Posición del panel de lectura",
    reading_pane_description: "Dónde mostrar la vista previa del correo",
    right_side: "Lado derecho",
    bottom: "Inferior",
    hidden_click_to_open: "Oculto (clic para abrir)",
    default_reply: "Respuesta predeterminada",
    default_reply_description: "Acción predeterminada al responder correos",
    reply_to_sender: "Responder al remitente",
    reply_to_all: "Responder a todos",
    force_dark_mode_emails: "Forzar modo oscuro para correos",
    force_dark_mode_emails_description:
      "Renderizar el contenido del correo en modo oscuro mientras Aster usa el tema oscuro, anulando el estilo original",
    translation: "Traducción",
    translate_incoming: "Traducir correo entrante",
    translate_incoming_description:
      "Traduce los mensajes escritos en otros idiomas en tu dispositivo.",
    translate_incoming_info:
      "La traducción se realiza por completo en tu dispositivo con modelos autoalojados. Nada de lo que lees se envía nunca a un servicio de traducción.",
    translate_off: "Desactivado",
    translate_ask: "Preguntar cada vez",
    translate_always: "Traducir siempre",
    translate_my_languages: "Idiomas que lees",
    translate_my_languages_description:
      "Idiomas que ya lees. En el modo «Preguntar cada vez», Aster no ofrecerá traducirlos. Para que un idioma tampoco se toque en el modo «Traducir siempre», añádelo a «No traducir nunca».",
    translate_never_languages: "No traducir nunca",
    translate_never_languages_description:
      "No traducir nunca el correo en estos idiomas, en ningún modo.",
    translate_add_language: "Añadir idioma",
    translate_auto_detected: "Detectado automáticamente en tu dispositivo",
    translate_confirm_title: "¿Activar la traducción?",
    translate_confirm_description:
      "Aster traduce el correo en tu dispositivo, por lo que nada de lo que lees se envía a un servicio de traducción. La primera vez que traduces desde un idioma, Aster descarga un paquete de idioma de 20 a 55 MB y lo guarda en este dispositivo. Puedes eliminar los paquetes cuando quieras.",
    translate_confirm_enable: "Activar",
    translation_packs: "Paquetes de idioma descargados",
    translation_packs_description:
      "Los paquetes de idioma se guardan en este dispositivo. Elimina un paquete para liberar espacio. Aster lo descarga de nuevo la próxima vez que traduzcas ese idioma.",
    translation_packs_empty:
      "Todavía no has descargado ningún paquete de idioma.",
    translation_packs_total: "{{size}} usados en este dispositivo",
    translation_packs_remove: "Eliminar",
    translation_packs_remove_all: "Eliminar todo",
    translation_packs_unavailable:
      "Este navegador no puede guardar paquetes de idioma, así que Aster los descarga cada vez que traduces.",

    block_external_content: "Bloquear contenido externo",
    block_external_content_description:
      "Bloquear contenido externo hasta que elijas cargarlo",
    blocking_mode: "Modo de bloqueo",
    blocking_mode_description: "Elige qué contenido externo bloquear",
    trackers_only: "Solo rastreadores",
    images_only: "Solo imágenes",
    images_and_trackers: "Imágenes y rastreadores",
    enable_undo_send: "Habilitar deshacer envío",
    sent_mail: "Correo enviado",
    save_sent_copies: "Guardar correo enviado",
    save_sent_copies_description:
      "Guarda una copia de cada mensaje que envías en la carpeta Enviados. Si desactivas esta opción, Aster Mail no conserva ninguna copia de los mensajes después de entregarlos.",
    save_sent_copies_failed:
      "No se pudo actualizar la configuración de correo enviado. Inténtalo de nuevo.",
    undo_send_delay_description:
      "Retrasar el envío de correos para poder deshacerlo si es necesario",
    cancellation_period: "Período de cancelación",
    cancellation_period_description:
      "Ventana de tiempo para cancelar un correo enviado ({{min}}-{{max}} segundos)",
    protected_folders: "Carpetas protegidas",
    protected_folders_description:
      "Configura el comportamiento de las carpetas protegidas con contraseña",
    folder_lock_mode: "Modo de bloqueo de carpeta",
    folder_lock_mode_description:
      "Elige cuándo deben bloquearse las carpetas protegidas",
    lock_mode_session: "Desbloqueada durante la sesión",
    lock_mode_on_leave: "Bloquear al salir",
    auto_save_recipients_to_contacts:
      "Guardar destinatarios recientes en contactos automáticamente",
    auto_save_recipients_to_contacts_description:
      "Añade automáticamente a tus contactos las direcciones a las que escribes",
    confirmations: "Confirmaciones",
    confirm_actions_description: "Pedir confirmación antes de estas acciones",
    confirm_delete: "Confirmar eliminación",
    confirm_delete_description:
      "Confirmar antes de mover correos a la papelera",
    confirm_permanent_delete: "Confirmar eliminación permanente",
    confirm_permanent_delete_description:
      "Confirmar antes de eliminar correos permanentemente",
    confirm_archive: "Confirmar archivo",
    confirm_archive_description: "Confirmar antes de archivar correos",
    confirm_spam: "Confirmar spam",
    confirm_spam_description: "Confirmar antes de marcar correos como spam",
    advanced: "Avanzado",
    advanced_description: "Configuración para usuarios avanzados",
    developer_mode: "Modo desarrollador",
    developer_mode_description:
      "Mostrar la pestaña Desarrollador con información de compilación, estado criptográfico y herramientas de depuración",
    launch_at_login: "Abrir Aster Mail al iniciar sesión",
    launch_at_login_description:
      "Aster Mail se inicia cuando inicias sesión en tu computadora, así que el correo nuevo llega sin abrir la app primero.",
    start_minimized: "Iniciar minimizado",
    start_minimized_description:
      "Cuando Aster Mail se abre al iniciar sesión, se queda en segundo plano sin ventana. Para abrirlo, haz clic en su icono en el área de notificaciones o en la barra de menús.",
    launch_at_login_move_to_applications:
      "Para abrir Aster Mail al iniciar sesión, primero muévelo a la carpeta Aplicaciones.",
    launch_at_login_reason:
      "Abre Aster Mail al iniciar sesión para que el correo nuevo llegue en segundo plano.",
    close_to_tray: "Seguir en ejecucion al cerrar la ventana",
    close_to_tray_description:
      "Aster Mail permanece en el area de notificaciones para que sigas recibiendo correo nuevo. Desactivalo para salir al cerrar la ventana.",
    hide_dock_on_close: "Ocultar del Dock al cerrar la ventana",
    hide_dock_on_close_description:
      "Al cerrar la ventana, Aster Mail sale del Dock y del selector de apps y sigue funcionando en la barra de menús. Para volver a abrirlo, haz clic en su icono de la barra de menús.",
    download_location: "Ubicación de descargas",
    download_location_description:
      "Elige la carpeta donde se guardan los archivos que descargas.",
    download_location_change: "Cambiar",
    download_location_reset: "Restablecer",
    download_location_changed:
      "Las descargas ahora se guardan en la carpeta que elegiste.",
    download_location_reset_done:
      "Las descargas ahora se guardan en tu carpeta Descargas.",
    download_location_unwritable:
      "No puedes guardar descargas en esta carpeta. Elige otra carpeta.",
    download_location_unavailable:
      "Esta carpeta no está disponible, así que las descargas se guardan en tu carpeta Descargas hasta que vuelva a estarlo.",
    time_format: "Formato de hora",
    time_format_description: "Elige cómo se muestra la hora",
    twelve_hours: "12 horas",
    twenty_four_hours: "24 horas",
    email_view_mode: "Modo de vista de correo",
    email_view_description: "Elige cómo se abren los correos al hacer clic",
    popup: "Ventana emergente",
    popup_description:
      "Se abre en una ventana emergente que se puede arrastrar y redimensionar",
    close_popup_on_outside_click:
      "Cerrar la ventana emergente al hacer clic fuera",
    close_popup_on_outside_click_description:
      "Cuando los correos se abren en una ventana emergente, hacer clic en cualquier lugar fuera de ella la cierra",
    open_popup_maximized: "Abrir la ventana emergente a pantalla completa",
    open_popup_maximized_description:
      "Cuando los correos se abren en una ventana emergente, esta ocupa toda la pantalla",
    split_view: "Vista dividida",
    split_view_description:
      "Muestra la lista de correos y la vista previa lado a lado",
    full_page: "Página completa",
    full_page_description:
      "Abre el correo en vista de ancho completo sin la lista de bandeja",
    thread_count_position: "Posición del badge de contador de hilos",
    thread_count_position_description:
      "Elige dónde aparece el badge del contador de hilos en relación al nombre del remitente",
    thread_count_left: "A la izquierda del remitente",
    thread_count_right: "A la derecha del remitente",
    compose_window_mode: "Modo de ventana de redacción",
    compose_window_mode_description:
      "Elige cómo se abre la ventana de redacción por defecto",
    compose_mode_default: "Predeterminado - ventana emergente flotante",
    compose_mode_fullscreen: "Siempre a pantalla completa",
    compose_mode_minimized: "Iniciar minimizado",
    default_sender_group: "Envío",
    default_sender_group_description:
      "Elige desde cuál de tus direcciones salen los mensajes nuevos.",
    default_sender_title: "Remitente predeterminado",
    default_sender_description:
      "Los mensajes nuevos parten de esta dirección. Las respuestas usan la dirección a la que se envió el mensaje.",
    default_sender_no_addresses: "No hay otras direcciones",
    default_sender_summary: "Used when you start a new message.",
    default_sender_info_title: "How your sender address is chosen",
    default_sender_info_description:
      "New messages start from the address you pick here. You can still change it in the From field while you write. When you reply, Aster uses the address the message was sent to, so your reply comes from the address the sender wrote to.",
    display_address_title: "Dirección visible",
    display_address_description:
      "Muestra un alias o una dirección de dominio en tu cuenta.",
    display_address_info:
      "Elige el alias o la dirección de dominio que muestra tu cuenta. Sigues iniciando sesión con tu dirección de Aster. Disponible en los planes Supernova y Family.",
    display_address_no_addresses:
      "Añade un alias o una dirección de un dominio personalizado para elegir una dirección visible.",
    display_address_locked_description:
      "Disponible en los planes Supernova y Family.",
    display_address_owner_only:
      "Solo la persona titular del plan Family puede elegir una dirección visible.",
    compose_defaults_title: "Formato predeterminado",
    compose_defaults_description:
      "Elige el aspecto de los mensajes nuevos, las respuestas y los reenvíos cuando empiezas a escribir.",
    compose_default_font_size: "Tamaño de fuente predeterminado",
    compose_default_font_size_description:
      "Los mensajes nuevos empiezan con este tamaño. Puedes cambiar el tamaño mientras escribes.",
    compose_default_font_color: "Color de texto predeterminado",
    compose_default_font_color_description:
      "Los mensajes nuevos empiezan con este color. Elige el valor predeterminado del tema para seguir el tema de la app.",
    compose_default_font_color_picker_label:
      "Elige un color de texto predeterminado",
    compose_default_font_color_theme: "Predeterminado del tema",
    compose_default_font_color_reset: "Usar el predeterminado del tema",
    compose_spellcheck: "Revisar ortografía",
    compose_spellcheck_description:
      "Subraya las palabras mal escritas en el asunto y el mensaje mientras escribes.",
    reply_defaults_title: "Respuestas",
    reply_defaults_description: "Elige con qué empieza una respuesta nueva.",
    reply_include_quoted: "Incluir el texto citado",
    reply_include_quoted_description:
      "Cada respuesta empieza con el mensaje original citado debajo de tu texto.",
    reply_prefix_subject: "Añadir Re: al asunto",
    reply_prefix_subject_description:
      "Coloca Re: delante del asunto original cuando respondes.",
    build_info: "Información de compilación",
    release: "Versión",
    build: "Compilación",
    environment: "Entorno",
    platform: "Plataforma",
    crypto_status: "Estado criptográfico",
    vault: "Bóveda",
    loaded: "Cargado",
    not_loaded: "No cargado",
    passphrase: "Contraseña",
    cached: "En caché",
    not_cached: "No en caché",
    key_age: "Antigüedad de la clave",
    wkd: "WKD",
    published: "Publicado",
    not_published: "No publicado",
    keyserver: "Servidor de claves",
    session_account: "Sesión y cuenta",
    user_id: "ID de usuario",
    session_duration: "Duración de la sesión",
    user_agent: "Agente de usuario",
    email_statistics: "Estadísticas de correo",
    total_emails: "Total de correos",
    archived: "Archivados",
    custom_folders: "Carpetas personalizadas",
    storage: "Almacenamiento",
    performance: "Rendimiento",
    page_load: "Carga de página",
    dom_ready: "DOM listo",
    js_heap: "Pila JS",
    screen: "Pantalla",
    viewport: "Ventana gráfica",
    network:
      "No pudimos contactar con el servidor. Revisar tu conexión y volver a intentarlo suele resolverlo.",
    status: "Estado",
    online: "En línea",
    connection: "Conexión",
    speed: "Velocidad",
    latency: "Latencia",
    service_worker: "Service Worker",
    local_storage: "LocalStorage",
    session_storage: "SessionStorage",
    indexed_db: "IndexedDB",
    actions: "Acciones",
    export_debug_report: "Exportar informe de depuración",
    refresh_crypto_status: "Actualizar estado criptográfico",
    force_reload: "Forzar recarga",
    unregister_service_workers: "Desregistrar Service Workers",
    clear_cache_reload: "Limpiar toda la caché y recargar",
    clear_cache_confirm_message:
      "Esto borra los datos en caché de este dispositivo y vuelve a cargar Aster Mail. Puede que tengas que iniciar sesión de nuevo.",
    iconic_sounds: "Iconic Sounds",
    iconic_sounds_description:
      "Reproduce sonidos de Aster cuando envías correo o deshaces un envío, empiezas un mensaje, adjuntas archivos, archivas o mueves correo y ves un error.",
    notification_sound: "Sonido de las notificaciones",
    current_plan: "Plan actual",
    free: "Gratis",
    available_plans: "Planes disponibles",
    current: "Actual",
    manage_payment: "Gestionar pago",
    reactivate: "Reactivar",
    manage_plan: "Gestionar plan",
    manage_plan_description: "Realizar cambios en tu suscripción",
    cancel_plan_warning:
      "Conservarás las funciones premium hasta el final de este periodo de facturación, y luego tu plan pasará a Gratis. Tu correo, contactos y ajustes se quedan contigo.",
    cancel_plan: "Cancelar plan",
    billing_history: "Historial de facturación",
    billing_status_active: "Activo",
    billing_status_renews: "Se renueva el {{date}}",
    billing_status_pauses: "Se pausa el {{date}}",
    billing_status_lifetime: "De por vida",
    billing_lifetime_note:
      "Este plan nunca se renueva y no vuelves a pagar por él. Para cambiarlo, contacta con el soporte de Aster.",
    billing_status_ending: "Termina el {{date}}",
    billing_status_attention: "El pago necesita tu atención",
    billing_member_since: "Miembro desde el {{date}}",
    billing_keep_title: "Conserva tu plan",
    billing_payment_method: "Método de pago",
    billing_switch_yearly_subtitle:
      "{{monthly}}/mes, facturado {{yearly}} al año",
    billing_save_amount: "Ahorra {{amount}}",
    billing_term_heading: "Período de facturación",
    billing_pay_yearly: "Pagar anualmente",
    billing_pay_monthly: "Pagar mensualmente",
    billing_billed_yearly_total: "Facturado {{amount}} al año",
    billing_billed_monthly: "Facturado cada mes",
    billing_save_percent: "Ahorra {{percent}} %",
    billing_select_plan_hint: "Selecciona un plan para continuar",
    billing_addon_active: "Activo",
    billing_addon_ending: "Finalizando",
    billing_addon_ends: "Termina el {{date}}",
    billing_add_storage_summary: "Añadir {{size}} de almacenamiento",
    billing_storage_status_ok: "Espacio de sobra",
    billing_storage_status_near: "Casi lleno",
    billing_storage_status_full: "Acción necesaria",
    billing_storage_status_full_tip:
      "You have reached the limit for your plan. Upgrade to add more.",
    billing_storage_status_near_tip:
      "You are close to the limit for your plan.",
    billing_upgrade_note:
      "Cancela cuando quieras. Tu correo sigue siendo tuyo.",
    billing_thanks_title: "Gracias por apoyar a Aster",
    billing_thanks_body:
      "Tu apoyo ayuda a que un equipo pequeño siga construyendo Aster.",
    billing_thanks_free_title: "Gracias por usar Aster",
    billing_thanks_free_body:
      "Un equipo pequeño construye Aster con cuidado. Mejora tu plan cuando necesites más almacenamiento, alias o dominios personalizados.",
    billing_addons_subtitle: "Más espacio, mismo plan",
    billing_support_subtitle: "Envía un mensaje al equipo",
    billing_upsell_title: "Obtén más con {{name}}",
    billing_upsell_price: "Desde {{price}} al mes, facturado anualmente",
    billing_advantages_title_paid: "Qué incluye tu plan",
    billing_advantages_title_free: "Qué obtienes con {{name}}",
    billing_see_all_features: "Ver todas las funciones de {{name}}",
    billing_compare_all_plans_subtitle:
      "Planes individuales y familiares, mensuales o anuales",
    billing_usage_upgrade_hint: "Mejora para tener más espacio",
    usage_in_use: "{{current}} en uso",
    billing_credits_subtitle: "Saldo y recargas",
    billing_academic_subtitle: "Ahorra con un correo académico",
    billing_history_empty:
      "Aún no hay facturas. Tus pagos aparecerán aquí después del primer cobro.",
    billing_invoice_count: "{{count}} facturas",
    billing_invoice_count_one: "{{count}} factura",
    billing_invoice_count_other: "{{count}} facturas",
    billing_addons_active_count: "{{count}} activos",
    billing_addons_active_count_one: "{{count}} activo",
    billing_addons_active_count_other: "{{count}} activos",
    academic_status_none: "No solicitado",
    academic_status_pending: "Esperando verificación",
    academic_status_verified: "Verificado",
    billing_plan_heading: "Plan",
    billing_hide_plans: "Ocultar planes",
    billing_cancel_notice_title: "Tu plan se cancelará",
    billing_cancel_notice_body:
      "Tu plan finaliza el {{date}}. Después, tu cuenta pasará al plan gratuito.",
    billing_renewals_heading: "Renovaciones",
    billing_amount: "Importe",
    billing_desc_payment_failed: "Pago fallido",
    billing_desc_refund_processed: "Reembolso procesado",
    billing_desc_payment_disputed: "Pago en disputa: {{reason}}",
    billing_desc_crypto_payment:
      "{{plan}}, plazo de {{months}} meses, pagado con {{currency}} en {{chain}}",
    billing_desc_crypto_credit:
      "{{plan}}, plazo de {{months}} meses, acreditado en {{currency}} en {{chain}}",
    billing_desc_crypto_prepaid:
      "{{plan}}, plazo de {{months}} meses, prepagado con criptomonedas",
    credit_desc_applied_invoice: "Aplicado a una factura",
    credit_desc_applied_storage: "Aplicado a un complemento de almacenamiento",
    credit_desc_applied_subscription_checkout:
      "Aplicado a la compra de una suscripción",
    credit_desc_applied_subscription_payment:
      "Aplicado al pago de una suscripción",
    credit_desc_returned_checkout_not_started:
      "Devuelto porque el pago no pudo iniciarse",
    credit_desc_returned_checkout_incomplete:
      "Devuelto porque el pago no se completó",
    credit_desc_returned_payment_failed:
      "Devuelto porque el pago diferido falló",
    credit_desc_reversed_invoice_voided: "Revertido porque la factura se anuló",
    credit_desc_reversed_refunded:
      "Revertido porque la compra se reembolsó o se disputó",
    credit_desc_referral_commission:
      "Comisión de recomendación por la suscripción de un amigo",
    credit_desc_reversal_crypto_overpayment:
      "Reversión de un crédito por sobrepago en cripto",
    credit_desc_reversal_prepaid_residual:
      "Reversión de un crédito por cambio de plan prepagado",
    credit_desc_unused_prepaid: "Tiempo prepagado sin usar de tu plan anterior",
    credit_desc_purchased: "Compra de {{amount}} en créditos",
    credit_desc_referral_reversed:
      "Comisión de recomendación revertida: {{reason}}",
    credit_desc_install_bonus: "Bono de instalación de la app de escritorio",
    credit_desc_crypto_overpayment:
      "Crédito por sobrepago en {{currency}} en {{chain}}",
    storage_limit_exceeded: "Tu almacenamiento está lleno.",
    storage_limit_description:
      "El correo nuevo está en pausa hasta que liberes espacio. Para volver a recibir correo, elimina algunos correos o mejora tu plan. Tu correo existente está a salvo.",
    cancel_subscription: "Cancelar suscripción",
    cancel_subscription_description:
      "Tu suscripción sigue activa hasta el final del periodo de facturación actual. Después, tu cuenta pasa al plan gratuito.",
    keep_plan: "Mantener plan",
    cancelling: "Cancelando...",
    continue_to_checkout: "Continuar al pago",
    redirect_payment_description:
      "Serás redirigido a nuestro proveedor de pago seguro para completar tu compra.",
    billing_unavailable:
      "Los pagos no están disponibles temporalmente. Inténtalo de nuevo en unos minutos.",
    checkout_rate_limited:
      "Demasiados intentos. Espera un minuto y vuelve a intentarlo.",
    checkout_already_active:
      "Ya tienes una suscripción activa. Actualiza la página para verla.",
    checkout_session_mismatch:
      "Tu sesión empezó en otra red u otro navegador. Cierra sesión, vuelve a entrar e inténtalo de nuevo.",
    checkout_family_group_member:
      "Ya perteneces a un grupo familiar. Sal de él antes de crear uno nuevo.",
    checkout_family_plan_active:
      "Tu plan familiar ya está activo. Actualiza la página para verlo.",
    checkout_crypto_open_invoice_limit:
      "Tienes demasiadas facturas de criptomonedas abiertas. Termina o cancela una y vuelve a intentarlo.",
    checkout_crypto_active_card:
      "Cancela tu suscripción con tarjeta antes de pagar con criptomonedas.",
    checkout_unpaid_subscription:
      "Tu última factura está pendiente de pago. Págala en Ajustes, Facturación, y vuelve a intentarlo.",
    checkout_pending_cancellation:
      "Tu suscripción está programada para cancelarse. Vuelve a activar la renovación antes de cambiar de plan.",
    checkout_duplicate_subscription:
      "Ya tienes esta suscripción. Actualiza la página para verla.",
    checkout_provider_unreachable:
      "Nuestro proveedor de pagos no responde. Espera un minuto y vuelve a intentarlo. No se ha cobrado nada.",
    checkout_sca_required:
      "Tu banco tiene que confirmar este pago. Sigue las indicaciones de tu banco y vuelve a intentarlo.",
    checkout_card_declined:
      "Tu banco rechazó la tarjeta. Usa otra tarjeta o ponte en contacto con tu banco.",
    checkout_collection_failed:
      "No se pudo cobrar el pago. Actualiza tu método de pago en Ajustes, Facturación, y vuelve a intentarlo.",
    plan_not_available:
      "Este plan no está disponible para compra ahora mismo. Elige otro plan o vuelve más tarde.",
    failed_checkout:
      "No se pudo abrir el pago. Inténtalo de nuevo. Tu facturación no ha cambiado.",
    failed_billing_portal:
      "No se pudo abrir el portal de facturación. Inténtalo de nuevo. Tu plan no ha cambiado.",
    subscription_cancelled:
      "Suscripción cancelada. Sigue activa hasta el final del periodo de facturación.",
    failed_cancel_subscription:
      "No se pudo cancelar tu suscripción. Inténtalo de nuevo. Tu plan sigue activo.",
    subscription_reactivated: "Suscripción reactivada",
    failed_reactivate: "No se pudo reactivar tu plan. Inténtalo de nuevo.",
    daily: "Diario",
    weekly: "Semanal",
    biweekly: "Quincenal",
    monthly: "Mensual",
    unlimited: "Ilimitado",
    test_notification: "Notificación de prueba",
    test_notification_body: "Esta es una notificación de prueba de Aster Mail",
    five_minutes: "5 minutos",
    fifteen_minutes: "15 minutos",
    thirty_minutes: "30 minutos",
    one_hour: "1 hora",
    two_hours: "2 horas",
    four_hours: "4 horas",
    eight_hours: "8 horas",
    five_keys: "5 claves",
    ten_keys: "10 claves",
    twenty_five_keys: "25 claves",
    auto_lock_after:
      "Bloquear automáticamente después de {{duration}} de inactividad",
    hours: "{{count}} horas",
    hours_one: "{{count}} hora",
    days: "{{count}} días",
    days_one: "{{count}} día",
    failed_get_auth_data:
      "No se pudieron cargar tus datos de inicio de sesión. Inténtalo de nuevo.",
    downgrade: "Bajar de plan",
    upgrade_to: "Mejorar a {{name}}",
    get_plan: "Obtener {{name}}",
    save_percent: "Ahorra {{percent}}%",
    downgrade_to: "Bajar a {{name}}",
    payment: "Pago",
    cancels: "Se cancela",
    renews: "Se renueva",
    your_feedback: "Enviar comentarios",
    feedback_placeholder: "Describe tu idea o el problema que encontraste",
    feedback_not_encrypted:
      "Los comentarios no tienen cifrado de extremo a extremo, así que no incluyas contraseñas, códigos de recuperación ni otra información privada.",
    feedback_support_notice:
      "Este formulario es para comentarios, ideas e informes de errores. Si tienes preguntas o necesitas ayuda con tu cuenta, escribe al equipo de soporte a {{ email }}.",
    feedback_intro:
      "Comparte una idea, informa de un error o cuéntale al equipo de Aster lo que piensas. Los comentarios no abren una solicitud de soporte, así que, para recibir ayuda o una respuesta, contacta con soporte.",
    support_intro:
      "Si necesitas ayuda con tu cuenta, la facturación o un problema que no puedes resolver, envía un correo al equipo de soporte.",
    support_email_label: "Escribir a soporte",
    support_help_label: "Centro de ayuda",
    support_help_desc: "Consulta guías y respuestas a preguntas frecuentes.",
    support_status_label: "Estado del servicio",
    support_status_desc: "Comprueba si Aster Mail tiene una interrupción.",
    support_security_label: "Informar de un problema de seguridad",
    sending: "Enviando...",
    send_feedback_button: "Enviar comentarios",
    thank_you_feedback: "¡Gracias por tus comentarios!",
    feedback_category_general: "Comentario",
    feedback_category_idea: "Idea",
    feedback_category_bug: "Error",
    too_many_requests:
      "Estás haciendo eso demasiado rápido. Espera un momento e inténtalo de nuevo.",
    please_log_in_feedback: "Inicia sesión para enviar comentarios.",
    failed_send_feedback:
      "No se pudieron enviar tus comentarios. Inténtalo de nuevo.",
    other_ways_to_reach: "Contactar con soporte",
    reset_to_defaults: "Restablecer valores predeterminados",
    section_reset: "Sección restablecida a valores predeterminados",
    reset_all_confirm:
      "¿Restablecer toda la configuración a valores predeterminados?",
    reset_section_confirm: "¿Restablecer esta sección?",
    reset_all_type_confirm:
      "Esto restablece todas tus preferencias. Escribe RESET para confirmar.",
    type_to_confirm: "Escribe {{text}} para confirmar.",
    confirm_reset: "Confirmar restablecimiento",
    delete_account_title: "Eliminar cuenta",
    delete_account_permanent:
      "Esta acción es permanente y no se puede deshacer",
    delete_account_description:
      "Todos tus correos, carpetas, contactos y claves de cifrado se eliminarán permanentemente. No podrás recuperar ningún dato asociado con esta cuenta.",
    type_delete_confirm: "Para confirmar la eliminación, escribe",
    type_to_confirm_placeholder: "Escribe para confirmar",
    enter_password_confirm: "Ingresa tu contraseña para confirmar:",
    verifying_credentials: "Verificando credenciales...",
    failed_verify_credentials:
      "Contraseña incorrecta. Inténtalo de nuevo. Tu cuenta no ha cambiado.",
    deleting_account: "Eliminando cuenta...",
    failed_delete_account:
      "No se pudo eliminar tu cuenta. Comprueba tu contraseña e inténtalo de nuevo. Tu cuenta no ha cambiado.",
    error_deleting_account:
      "No se pudo eliminar tu cuenta. Inténtalo de nuevo en un momento. Si el problema continúa, escribe a hello@astermail.org.",
    "connection.title": "Conexión",
    "connection.description": "Elige cómo conectarte a los servicios de Aster",
    "connection.title_info":
      "Aster admite más de una ruta a sus servidores. La ruta que elijas cambia quién puede ver tu dirección IP y cómo llegan las solicitudes a nosotros. Tus mensajes permanecen cifrados de extremo a extremo en cualquier caso.",
    "connection.direct": "Directa",
    "connection.direct_description":
      "Tu dispositivo se conecta directamente a los servidores de Aster. Es la opción más rápida, pero Aster puede ver tu dirección IP.",
    "connection.tor": "Tor",
    "connection.tor_description": "Enrutar tráfico a través de la red Tor",
    "connection.tor_snowflake": "Tor con Snowflake",
    "connection.tor_snowflake_description":
      "Usar puentes Snowflake para resistencia a la censura",
    "connection.cdn_relay": "CDN Relay",
    "connection.cdn_relay_description":
      "Las solicitudes pasan por un relay que Aster opera en Cloudflare antes de llegar a los servidores de Aster. Para tu red, el tráfico parece tráfico normal de CDN, lo que puede ayudar donde Aster está bloqueado. Aster sigue viendo tu dirección IP. Para ocultársela a Aster, usa Tor.",
    "connection.tor_warning":
      "Todo el tráfico se enrutará a través de la red Tor. El rendimiento será más lento.",
    "connection.status_connected": "Conectado",
    "connection.status_connecting": "Conectando...",
    "connection.status_error":
      "Se perdió la conexión. Reintentando automáticamente.",
    "connection.status_disconnected": "Desconectado",
    "connection.tor_unavailable_fallback":
      "Tor no está disponible en Aster Mail, así que ahora te conectas directamente. Para usar Tor, abre Aster Mail en Tor Browser.",
    "connection.relay_unavailable_fallback":
      "CDN Relay no está disponible en esta dirección, así que ahora te conectas directamente.",
    "connection.tor_blocked":
      "Tor está desactivado, así que Aster bloqueó esta solicitud para evitar que se filtre tu tráfico. Para permitirla, activa Tor.",
    "connection.tor_blocked_connecting":
      "Tor todavía se está conectando, así que Aster bloqueó esta solicitud para evitar que se filtre tu tráfico. Espera a que Tor se conecte e inténtalo de nuevo.",
    "connection.requires_native_app":
      "Disponible en las aplicaciones de escritorio y móvil",
    "connection.requires_desktop_app":
      "Disponible en la aplicación de escritorio",
    "connection.coming_soon": "Próximamente",
    domain_ownership_verification: "Verificación de propiedad del dominio",
    txt_record: "Registro TXT",
    mail_routing: "Enrutamiento de correo",
    mx_record: "Registro MX",
    sender_policy_framework: "Marco de políticas del remitente",
    spf_record: "Registro SPF (TXT)",
    email_signing: "Firma de correo",
    dkim_record: "Registro DKIM (TXT)",
    email_authentication_policy: "Política de autenticación de correo",
    dmarc_record: "Registro DMARC (TXT)",
    tls_reporting: "Informes TLS",
    tlsrpt_record: "Registro TLS-RPT",
    tlsrpt_description:
      "Los servidores receptores te envían un resumen diario cuando falla la entrega cifrada a tu dominio, para que detectes los problemas antes que tus usuarios.",
    dns_instruction_set_tlsrpt_host:
      "Copia el nombre de host que aparece abajo en el campo del host",
    dns_instruction_set_tlsrpt_value:
      "Pega el valor TLS-RPT exactamente como aparece",
    optional_step: "Opcional",
    gmail_import: "Gmail",
    gmail_import_description: "MBOX de Google Takeout",
    outlook_import: "Outlook",
    outlook_import_description: "Archivos PST, MBOX o EML",
    protonmail_import: "ProtonMail",
    protonmail_import_description: "Exportación MBOX o EML",
    any_email_import: "Cualquier correo",
    any_email_import_description: "Archivos MBOX, EML, CSV, PST",
    search_history: "Historial de búsqueda",
    folders_limit: "Carpetas",
    onboarding_compose_title: "Escribe tu primer mensaje",
    onboarding_compose_description:
      "Pulsa C en tu bandeja de entrada para empezar a escribir. Aster cifra el mensaje en tu dispositivo antes de enviarlo.",
    onboarding_search_title: "Encuentra lo que sea, en privado",
    onboarding_search_description:
      "Pulsa / para ir directamente a la búsqueda. Filtra los resultados por remitente, fecha o archivos adjuntos sin soltar el teclado.",
    delete_imported_emails_confirm: "¿Eliminar correos importados?",
    import_delete_warning:
      "Esto elimina de forma permanente los mensajes que trajo esta importación. No puedes deshacerlo.",
    all_emails_filter: "Todos los correos",
    choose_label_color: "Elegir color de etiqueta",
    hex_color_value: "Valor de color hexadecimal",
    fetch_imap_folders: "Obtener carpetas IMAP",
    imap_folder_selection: "Selección de carpetas IMAP",
    fetch_folders_instruction:
      'Haz clic en "Obtener carpetas" para cargar las carpetas IMAP disponibles.',
    test_incoming_connection: "Probar conexión de correo entrante",
    test_smtp_connection: "Probar conexión SMTP",
    show_sync_error_details: "Mostrar detalles del error de sincronización",
    disable_two_factor_auth: "Deshabilitar autenticación de dos factores",
    disable_2fa_description:
      "Escribe el código de tu app de autenticación y tu contraseña para desactivar la verificación en dos pasos. Tu cuenta quedará menos protegida.",
    authenticator_code: "Código del autenticador",
    disabling: "Desactivando...",
    disable_2fa: "Desactivar 2FA",
    setup_two_factor_auth: "Configurar autenticación de dos factores",
    view_guide: "Ver guía",
    two_factor_guide_title: "Cómo funciona la autenticación de dos factores",
    two_factor_guide_step_app:
      "Abre la app de autenticación que prefieras en tu teléfono.",
    two_factor_guide_step_scan:
      "Escanea el código QR con la app, o introduce la clave secreta manualmente si no puedes escanear.",
    two_factor_guide_step_code:
      "Introduce el código de 6 dígitos que genera la app a continuación para finalizar la configuración.",
    verify_2fa_setup:
      "Ingresa el código de 6 dígitos de tu aplicación de autenticación para verificar la configuración",
    two_factor_auth_enabled: "Autenticación de dos factores habilitada",
    backup_code_security_note:
      "Cada código de respaldo solo se puede usar una vez. Guárdalos de forma segura.",
    delete_alias_confirmation:
      "¿Eliminar este alias? Esta acción no se puede deshacer.",
    alias_too_new_title: "Este alias aún no se puede eliminar",
    alias_too_new_message:
      "Los alias nuevos siguen activos durante 30 días. Puedes eliminar este a partir del {{date}}, o mejorar a Supernova para eliminar alias de inmediato.",
    ghost_alias_too_new_title: "Este alias fantasma aún no puede caducar",
    ghost_alias_too_new_message:
      "Los alias fantasma nuevos siguen activos durante 30 días. Puedes hacer caducar este a partir del {{date}}, o mejorar a Supernova para hacer caducar alias fantasma de inmediato.",
    delete_signature_confirmation:
      "¿Eliminar esta firma? Esta acción no se puede deshacer.",
    delete_domain_confirmation:
      "¿Eliminar este dominio? Esta acción no se puede deshacer.",
    delete_address_confirmation:
      "¿Eliminar esta dirección? Esta acción no se puede deshacer.",
    colorblind_protanopia: "Protanopía",
    enable_undo_send_label: "Habilitar deshacer envío",
    cancellation_period_label: "Período de cancelación en segundos",
    delete_your_account: "Eliminar tu cuenta",
    auto_discover_keys_title:
      "Descubrir claves de destinatarios automáticamente",
    encrypt_by_default_title: "Cifrar por defecto",
    encrypt_by_default_description:
      "Cifrar automáticamente cuando un destinatario publica una clave verificada",
    require_encryption_title: "Requerir cifrado",
    require_encryption_description:
      "Impedir enviar sin cifrar a destinatarios con claves conocidas",
    show_encryption_indicators_title: "Mostrar indicadores de cifrado",
    show_encryption_indicators_description:
      "Mostrar iconos de candado en mensajes cifrados",
    publish_keys_wkd_title: "Publicar claves en WKD",
    alias_pgp_title: "Usar PGP con alias",
    alias_pgp_description:
      "Si desactivas esta opción, el correo que envíes desde un alias no incluirá ninguna firma PGP ni datos de clave que lo vinculen con tu cuenta.",
    publish_keys_wkd_description:
      "Haz que la clave de tu dirección principal se pueda encontrar mediante Web Key Directory.",
    publish_keys_wkd_not_covered:
      "WKD no publica claves de alias ni de direcciones de dominio propio. No incluidas: {{addresses}}",
    publish_to_keyservers_title: "Publicar en servidores de claves",
    publish_to_keyservers_description:
      "Hacer tus claves encontrables en servidores de claves públicos",
    info_forward_secrecy_title: "¿Qué es la confidencialidad persistente?",
    info_forward_secrecy_description:
      "Tus claves de cifrado rotan automáticamente según una programación, lo que limita cuántos correos nuevos puede desbloquear una sola clave filtrada. Para que tus correos sigan siendo legibles en todos tus dispositivos, tu cuenta guarda tus claves anteriores y copias de tus mensajes, protegidas con tu contraseña, así que quien obtenga tu contraseña podrá seguir leyendo tus correos anteriores.",
    info_key_rotation_interval_title: "Intervalo de rotación de claves",
    info_key_rotation_interval_description:
      "Con qué frecuencia rota tu clave de cifrado. Rotarla más a menudo es más seguro, pero añade algo más de carga. Una semana funciona bien para la mayoría de las personas.",
    info_key_history_limit_title: "Límite del historial de claves",
    info_key_history_limit_description:
      "Cuántas claves antiguas conserva Aster para que puedas seguir descifrando correos antiguos. Si lo configuras demasiado bajo, los mensajes anteriores a la última rotación podrían volverse ilegibles.",
    info_wkd_title: "¿Qué es WKD?",
    info_wkd_description:
      "Un estándar que permite a apps de correo como Thunderbird o Proton encontrar automáticamente tu clave pública. Los contactos pueden enviarte correos cifrados sin intercambio manual.",
    info_keyservers_title: "¿Qué son los servidores de claves?",
    info_keyservers_description:
      "Directorios públicos donde las claves PGP se pueden buscar por correo. Publicar aquí permite que cualquiera encuentre tu clave. La mayoría de los servidores de claves no te permiten eliminar por completo una clave después de publicarla.",
    keyserver_urls_title: "URLs del servidor de claves",
    keyserver_urls_description:
      "Servidores de claves adicionales para buscar y publicar, además de los predeterminados (keys.openpgp.org)",
    keyserver_url_placeholder: "https://keys.example.com",
    keyserver_add: "Añadir",
    keyserver_remove: "Eliminar",
    keyserver_defaults_label: "Servidores de claves predeterminados",
    keyserver_custom_label: "Servidores de claves personalizados",
    keyserver_invalid_url: "Introduce una URL HTTPS válida",
    keyserver_saved: "Lista de servidores de claves guardada",
    keyserver_publication_status: "Estado de publicación",
    keyserver_status_published: "Publicado",
    keyserver_status_not_published: "No publicado",
    keyserver_status_awaiting: "Pendiente de confirmación",
    keyserver_status_failed: "Error",
    keyserver_tip_published:
      "Your public key is listed on keyservers. People who look up your address can find it and encrypt mail to you.",
    keyserver_tip_not_published:
      "Your public key is not listed on any keyserver yet. Nobody can find it by searching, so publish it only if you want people to encrypt mail to you with a key lookup.",
    keyserver_tip_awaiting:
      "A keyserver sent a confirmation email. Open it and confirm to finish publishing your key.",
    keyserver_tip_failed:
      "Publishing your key did not work. Try again in a few minutes.",
    keyserver_awaiting_hint:
      "Tu clave se ha subido. Busca en tu bandeja de entrada el correo de confirmación de keys.openpgp.org y haz clic en el enlace para completar la publicación.",
    keyserver_failed_hint:
      "El servidor de claves rechazó tu clave. Vuelve a intentar publicarla.",
    keyserver_publish_btn: "Publicar clave",
    keyserver_republish_btn: "Volver a publicar clave",
    keyserver_permanent_warning:
      "Una vez publicadas, las claves no se pueden eliminar completamente de la mayoría de servidores.",
    keyserver_addresses_title: "Direcciones que se publican",
    keyserver_addresses_hint:
      "Selecciona las direcciones que quieres mostrar con tu clave pública. Cualquier persona puede ver que las direcciones seleccionadas comparten una clave. El servidor de claves envía un correo de confirmación a cada dirección.",
    keyserver_key_update_failed:
      "No se pudieron añadir las direcciones seleccionadas a tu clave. Inténtalo de nuevo.",
    keyserver_add_custom_label: "Añadir servidor personalizado",
    info_require_encryption_title: "Requerir cifrado",
    info_require_encryption_description:
      "Solo envía correos que puedan cifrarse de extremo a extremo. Si un destinatario no tiene clave PGP, el mensaje no se enviará.",
    info_storage_format_title: "Formato de almacenamiento",
    info_storage_format_description:
      "Aster Server guarda tus correos cifrados en el almacenamiento estándar de Aster. IPFS privado los guarda en un almacenamiento direccionado por contenido que también funciona en los servidores de Aster. En ambos casos, solo tus claves pueden descifrarlos.",
    info_block_fonts_title: "¿Por qué bloquear fuentes remotas?",
    info_block_fonts_description:
      "Los correos pueden cargar fuentes desde servidores externos. El servidor del remitente ve tu IP y cuándo abriste el mensaje, igual que un píxel de seguimiento.",
    info_block_css_title: "¿Por qué bloquear hojas de estilo remotas?",
    info_block_css_description:
      "Los archivos CSS en los correos actúan como rastreadores ocultos. Cargarlos le dice al servidor del remitente tu IP, cuándo abriste y qué dispositivo usas.",
    info_strip_exif_title: "¿Qué son los metadatos de imagen?",
    info_strip_exif_description:
      "Las fotos tomadas con teléfonos y cámaras incluyen datos ocultos, como coordenadas GPS, modelo del dispositivo, fecha y hora y datos de la lente. Cuando envías una imagen, estos datos viajan con ella. Aster los elimina antes de subirla para que los destinatarios solo vean los píxeles.",
    info_spy_pixels_title: "¿Qué son los píxeles espía?",
    info_spy_pixels_description:
      "Imágenes 1x1 invisibles en los correos. Al cargarse, el remitente ve tu IP, cuándo abriste el mensaje y tu tipo de dispositivo. Aster los elimina antes de que puedan cargarse.",
    info_folder_lock_mode_title: "Modo de bloqueo de carpeta",
    info_folder_lock_mode_description:
      "Sesión bloquea la carpeta al cerrar la app. Al salir la bloquea en cuanto navegas a otro lugar, requiriendo tu contraseña cada vez que vuelves.",
    info_block_remote_images_title: "¿Por qué bloquear imágenes remotas?",
    info_block_remote_images_description:
      "Cuando un correo carga imágenes de servidores externos, el remitente puede ver tu dirección IP y cuándo lo abriste. Bloquearlas protege esa información.",
    info_remote_image_loading_title: "Opciones de carga de imágenes",
    info_remote_image_loading_description:
      "Nunca: siempre bloquear. Preguntar: mostrar aviso cada vez. Siempre: cargar sin preguntar. Controla las excepciones a tu bloqueo de imágenes.",
    info_tracking_protection_title: "Protección contra rastreo",
    info_tracking_protection_description:
      "Evita que los correos informen al remitente cuando los abres. Los remitentes usan píxeles de rastreo, fuentes y CSS para registrar quién abrió sus correos y cuándo.",
    info_block_tracking_links_title: "¿Qué son los enlaces de rastreo?",
    info_block_tracking_links_description:
      "Los correos publicitarios añaden etiquetas ocultas a sus enlaces, como utm_source, fbclid y gclid. Esas etiquetas indican al remitente de qué campaña vienes y confirman que hiciste clic. Aster las elimina de todos los enlaces del mensaje, así que el enlace abre la misma página sin informar de nada.",
    info_two_factor_auth_title: "Autenticación de dos factores",
    info_two_factor_auth_description:
      "Añade una segunda capa de seguridad al iniciar sesión. Tras tu contraseña introduces un código de 6 dígitos desde tu app de autenticación.",
    info_session_timeout_title: "Tiempo de espera de sesión",
    info_session_timeout_description:
      "Te cierra la sesión automáticamente tras un período de inactividad. Útil en ordenadores compartidos o si quieres protección cuando te alejas.",
    info_login_alerts_title: "Alertas de inicio de sesión",
    info_login_alerts_description:
      "Te envía un correo cada vez que alguien inicia sesión en tu cuenta desde un nuevo dispositivo o ubicación. Así puedes detectar a tiempo los accesos no autorizados.",
    info_external_link_warnings_title: "Advertencias de enlaces externos",
    info_external_link_warnings_description:
      "Muestra una advertencia antes de abrir cualquier enlace que va fuera de Aster. Ayuda a detectar intentos de phishing antes de hacer clic.",
    info_auto_discover_keys_title: "Descubrimiento automático de claves",
    info_auto_discover_keys_description:
      "Busca las claves públicas de tus destinatarios mediante WKD, DANE, Autocrypt y servidores de claves públicos mientras escribes un mensaje. Al abrir correo firmado de fuera de Aster, también se busca la clave del remitente para comprobar la firma, salvo en el modo de aislamiento.",
    info_encrypt_by_default_title: "Cifrar por defecto",
    info_encrypt_by_default_description:
      "Cifra automáticamente el correo saliente cuando la clave de un destinatario procede de su propio dominio mediante WKD o DANE, o de Autocrypt. Aster no puede verificar una clave que solo está en un servidor de claves público, así que para usarla, haz clic en el candado del mensaje.",
    info_show_encryption_indicators_title: "Indicadores de cifrado",
    info_show_encryption_indicators_description:
      "Muestra un icono de candado en los correos para indicar si un mensaje está cifrado, firmado o ninguna de las dos cosas, para que veas de un vistazo qué está protegido.",
    info_force_dark_mode_title: "Forzar modo oscuro en los correos",
    info_force_dark_mode_description:
      "Mientras Aster está en el tema oscuro, reescribe los estilos de los correos para usar fondo oscuro y texto claro. Útil si los correos blancos brillantes son molestos para tus ojos.",
    info_undo_send_title: "Deshacer envío",
    info_undo_send_description:
      "Te da un breve margen para cancelar un correo después de enviarlo. No se envía nada hasta que termina el temporizador.",
    info_spam_sensitivity_title: "Sensibilidad al spam",
    info_spam_sensitivity_description:
      "Alta detecta más spam, pero a veces puede marcar correos legítimos. Baja deja pasar más, con menos falsos positivos. Media funciona bien para la mayoría de las personas.",
    info_conversation_grouping_title: "Agrupación de conversaciones",
    info_conversation_grouping_description:
      "Agrupa correos con el mismo asunto en un único hilo. Facilita seguir una conversación.",
    one_click_unsubscribe_supported:
      "Cancelación de suscripción con un clic compatible",
    open_unsubscribe_page: "Abrir página de cancelación de suscripción",
    font_size: "Tamaño del texto",
    vision: "Visión",
    color_vision: "Visión del color",
    reading: "Lectura",
    motion_layout: "Movimiento y diseño",
    high_contrast: "Alto contraste",
    high_contrast_description: "Aumentar el contraste entre texto y fondos",
    reduce_transparency: "Reducir transparencia",
    reduce_transparency_description:
      "Eliminar efectos de desenfoque y aumentar la opacidad de las superposiciones",
    underline_links: "Subrayar enlaces",
    underline_links_description:
      "Siempre subrayar enlaces para una identificación más fácil",
    dyslexia_friendly_font: "Fuente adaptada para la dislexia",
    dyslexia_friendly_font_description:
      "Usar OpenDyslexic, un tipo de letra diseñado para la legibilidad",
    text_spacing: "Espaciado de texto",
    text_spacing_description:
      "Aumentar la altura de línea, el espaciado entre letras y el espaciado entre palabras",
    reduce_motion: "Reducir movimiento",
    reduce_motion_description: "Minimizar animaciones y transiciones",
    compact_mode: "Modo compacto",
    compact_mode_description: "Mostrar más contenido con menos espaciado",
    enable_shortcuts_description:
      "Usar atajos de teclado en toda la aplicación",
    font_size_small: "Pequeño",
    font_size_default: "Predeterminado",
    font_size_large: "Grande",
    font_size_extra_large: "Extra grande",
    colorblind_none: "Ninguno",
    colorblind_deuteranopia: "Deuteranopía",
    colorblind_tritanopia: "Tritanopía",
    colorblind_achromatopsia: "Escala de grises",
    create_email_alias: "Crear alias de correo",
    email_aliases: "Alias de correo",
    custom_domains_label: "Dominios personalizados",
    standard_aliases: "Estándar",
    create_alias: "Crear alias",
    alias_address: "Dirección del alias",
    generate_random: "Generar aleatorio",
    alias_copied: "Alias copiado al portapapeles",
    address_copied: "Dirección copiada al portapapeles",
    set_as_primary: "Establecer como dirección principal",
    primary_badge: "Principal",
    primary_address_label: "Dirección principal",
    change_address: "Cambiar dirección",
    address_change_title: "Cambia tu dirección",
    address_change_intro_lead: "Lee lo que cambia antes de continuar.",
    address_change_keep_old_title: "Conservas {{email}}",
    address_change_keep_old_body:
      "El correo que llegue a esa dirección sigue apareciendo en tu bandeja de entrada y puedes seguir usándola para iniciar sesión en todos tus dispositivos.",
    address_change_no_limit_title: "Tu dirección anterior sigue siendo tuya",
    address_change_no_limit_body:
      "No cuenta para tu límite de alias, nadie más puede reclamarla y no se puede eliminar.",
    address_change_once_title: "Un cambio cada 30 días",
    address_change_once_body:
      "Después de este cambio, podrás volver a cambiarla el {{date}}.",
    address_change_effect_alias_title: "{{email}} deja de ser un alias",
    address_change_effect_alias_body:
      "Se eliminan las reglas, los reenvíos, las firmas y los alias inversos que configuraste para este alias. Los mensajes enviados a esa dirección siguen llegando, ahora como tu dirección principal.",
    address_change_permanent_title: "No puedes deshacer esto",
    address_change_permanent_body:
      "{{email}} no puede volver a ser tu dirección principal.",
    address_change_pick_title: "Elige tu nueva dirección",
    address_change_use_alias: "Usar uno de tus alias",
    address_change_alias_placeholder: "Elige un alias",
    address_change_alias_search: "Buscar alias",
    address_change_alias_no_results: "Ningún alias coincide con tu búsqueda.",
    address_change_use_new: "Elegir una dirección nueva",
    address_change_name_rule:
      "Usa de 3 a 40 letras, números o puntos. Un punto no puede ir al principio ni al final, y los puntos no pueden repetirse.",
    address_change_name_placeholder: "tunombre",
    primary_address_info:
      "Los planes Supernova y Family te permiten cambiar tu dirección una vez cada 30 días. Tu dirección anterior sigue siendo tuya: continúa recibiendo correo y te permite iniciar sesión.",
    primary_address_info_new_domain:
      "Si te registraste antes del lanzamiento de aster.me, puedes cambiar tu dirección a aster.me una vez gratis, con cualquier plan. Los planes Supernova y Family te permiten cambiar tu dirección una vez cada 30 días. Tu dirección anterior sigue siendo tuya: continúa recibiendo correo y te permite iniciar sesión.",
    address_change_checking: "Comprobando disponibilidad",
    address_change_available: "{{email}} está disponible",
    address_change_unavailable: "{{email}} no está disponible",
    address_change_same_as_current: "Esa ya es tu dirección",
    address_change_check_failed:
      "No se pudo comprobar esa dirección. Inténtalo de nuevo en un momento.",
    address_change_review_title: "Revisa el cambio",
    address_change_from: "Ahora",
    address_change_to: "Después",
    address_change_effect_sending:
      "Los mensajes que envíes saldrán de {{email}}.",
    address_change_effect_key:
      "Tu clave de cifrado no cambia y añade {{email}} como segunda identidad.",
    address_change_effect_signed_in: "Tu sesión sigue abierta en todas partes.",
    address_change_effect_final:
      "El cambio es definitivo. Para continuar, escribe tu dirección nueva.",
    address_change_type_to_confirm: "Escribe {{email}} para confirmar",
    address_change_password_title: "Confirma que eres tú",
    address_change_password_body: "Para continuar, introduce tu contraseña.",
    address_change_code_resent: "Código nuevo enviado.",
    address_change_code_title: "Introduce tu código de confirmación",
    address_change_code_inbox_tab:
      "Ir a la bandeja de entrada la abre en una pestaña nueva y mantiene esta ventana abierta.",
    address_change_resume: "Termina de cambiar tu dirección",
    address_change_code_body:
      "Busca un código de 6 dígitos en {{email}}. Caduca en 15 minutos.",
    address_change_code_label: "Código de confirmación",
    address_change_done_title: "Tu dirección ahora es {{email}}",
    address_change_done_body:
      "{{email}} sigue recibiendo correo y sigue permitiéndote iniciar sesión.",
    address_change_done_partial:
      "Tu dirección cambió, pero tu clave de cifrado no terminó de actualizarse. Hasta entonces, tu nueva dirección no está en tu clave.",
    address_change_updating_key: "Actualizando tu clave de cifrado",
    address_change_failed:
      "No se pudo cambiar tu dirección. Inténtalo de nuevo.",
    address_change_code_too_many:
      "Demasiados códigos incorrectos. Para recibir uno nuevo, vuelve a iniciar el cambio.",
    address_change_code_expired:
      "Ese código caducó. Para recibir uno nuevo, vuelve a iniciar el cambio.",
    address_change_taken_now:
      "Alguien reclamo esa direccion antes. Elige otra.",
    address_change_code_invalid: "Ese código no es correcto.",
    address_change_locked_plan:
      "Cambiar tu dirección es una función de Supernova y Family.",
    address_change_locked_cooldown:
      "Puedes volver a cambiar tu dirección el {{date}}.",
    address_change_locked_cooldown_unknown:
      "Cambiaste tu dirección en los últimos 30 días, así que aún no puedes volver a cambiarla.",
    address_change_once_unknown:
      "Después de este cambio, podrás volver a cambiarla en 30 días.",
    address_change_free_title: "Tu cambio a aster.me es gratis",
    address_change_free_body:
      "Puedes hacerlo una vez, con cualquier plan. Los cambios posteriores siguen el límite de tu plan.",
    address_change_free_info:
      "Puedes cambiar tu dirección a aster.me una vez gratis, con cualquier plan. Tu dirección anterior sigue siendo tuya: continúa recibiendo correo y te permite iniciar sesión.",
    address_change_password_wrong: "Esa contraseña no es correcta.",
    address_change_not_eligible: "Ahora mismo no puedes cambiar tu dirección.",
    address_change_too_many_requests:
      "Has iniciado demasiados cambios de dirección. Inténtalo de nuevo en una hora.",
    address_change_resend_too_soon:
      "Espera un momento antes de pedir otro código.",
    address_change_send_failed:
      "No se pudo enviar el código. Inténtalo de nuevo en unos minutos.",
    address_change_invalid_address: "Esa dirección no es válida. Elige otra.",
    address_change_locked_account_kind:
      "Solo las cuentas personales pueden cambiar su dirección.",
    address_change_locked_custom_domain:
      "Las direcciones de tu propio dominio no se pueden cambiar aquí.",
    address_change_locked_unavailable:
      "Cambiar tu dirección no está disponible ahora mismo.",
    address_change_eligibility_failed:
      "No se pudo comprobar si puedes cambiar tu dirección.",
    address_change_domain_label: "Dominio",
    primary_address_set: "Dirección principal actualizada",
    primary_address_reset: "Restablecer a tu dirección predeterminada",
    also_receives_at: "También recibe en {{email}}",
    alias_grace_days: "{{days}}d restantes",
    domain_grace_days: "{{days}}d restantes",
    domain_grace_upgrade_hint:
      "Mejora tu plan para mantener este dominio activo",
    domain_shared_by: "Compartido por {{owner}}",
    domain_shared_hint:
      "Este dominio pertenece a otro miembro de tu plan Familiar. Solo el propietario puede cambiar su configuración.",
    domain_shared_label: "Compartido",
    alias_reserved: "Reservado",
    alias_original_label: "Dirección original",
    alias_original_hint:
      "No cuenta para tu límite de alias y permanece activa para que sigas recibiendo correo.",
    alias_grace_upgrade_hint: "Mejora tu plan para mantener este alias activo",
    alias_reserved_upgrade_hint: "Mejora tu plan para reactivar este alias",
    invalid_address: "Introduce una dirección de correo válida.",
    alias_already_taken: "Este alias ya está en uso. Prueba con otro.",
    alias_create_failed:
      "No se pudo crear este alias. Inténtalo de nuevo. Tus otros alias no han cambiado.",
    alias_generate_failed: "No se pudo generar un alias. Inténtalo de nuevo.",
    alias_invalid:
      "Este alias no es válido. Usa solo letras, números, puntos, guiones bajos y guiones.",
    domain_not_available:
      "Este dominio no está disponible ahora mismo. Prueba con otro.",
    failed_create_address:
      "No se pudo guardar esta dirección. Inténtalo de nuevo.",
    domain_limit_reached: "Límite de dominios alcanzado",
    add_custom_domain: "Añadir dominio personalizado",
    domain_name_label: "Nombre de dominio",
    invalid_domain: "Introduce un dominio válido.",
    failed_add_domain:
      "No se pudo añadir este dominio. Inténtalo de nuevo. Tus otros dominios no han cambiado.",
    configure_dns_for: "Configurar DNS para {{domain}}",
    dns_instruction_login:
      "Inicia sesión en tu registrador de dominio o proveedor de DNS",
    dns_instruction_navigate: "Ve a la gestión de DNS de tu dominio",
    dns_instruction_add_txt:
      "Añade un nuevo registro TXT con el host y el valor que se muestran a continuación",
    dns_instruction_save_wait: "Guarda tus cambios y espera la propagación",
    dns_instruction_add_mx:
      "Añade un nuevo registro MX en tu configuración de DNS",
    dns_instruction_set_priority:
      "Establece la prioridad y el servidor de correo como se muestra a continuación",
    dns_instruction_save: "Guarda tus cambios",
    dns_instruction_add_txt_settings:
      "Añade un nuevo registro TXT en tu configuración de DNS",
    dns_instruction_set_spf:
      "Establece el valor del registro SPF que se muestra a continuación",
    dns_instruction_merge_spf:
      "Si ya tienes un registro SPF, añade la directiva include: a tu registro existente",
    dns_instruction_set_dkim:
      "Establece el valor de la clave DKIM que se muestra a continuación",
    dns_instruction_set_dmarc_host:
      "Copia el nombre de host que aparece abajo en el campo del host",
    dns_instruction_set_dmarc_value:
      "Establece el valor de la política DMARC que se muestra a continuación",
    edit_external_account: "Editar cuenta externa",
    add_external_account: "Añadir cuenta externa",
    edit_account: "Editar cuenta",
    save_account: "Guardar cuenta",
    update_account_button: "Actualizar cuenta",
    security_manual: "Manual",
    security_auto: "Automático",
    security_implicit: "Implícito",
    security_none_warning:
      "Sin cifrado, tu contraseña y tu correo pueden viajar sin protección entre Aster y tu otro proveedor.",
    security_none: "Ninguno",
    email_required: "Introduce una dirección de correo.",
    valid_email_required:
      "Introduce una dirección de correo válida, como nombre@example.com.",
    incoming_server_required: "Introduce el servidor de correo entrante.",
    private_address_error:
      "Introduce un servidor de correo público, no una dirección local o privada. Usa el nombre de host público que te dio tu proveedor.",
    username_required: "Introduce un nombre de usuario para esta cuenta.",
    password_required: "Introduce una contraseña para esta cuenta.",
    connection_timeout_error:
      "Introduce un tiempo de espera entre 5 y 120 segundos.",
    fill_server_first:
      "Para probar la conexión, introduce primero el servidor, el nombre de usuario y la contraseña.",
    fill_smtp_first:
      "Para probar el servidor de salida, introduce primero sus datos.",
    fill_connection_first:
      "Para probar la conexión, introduce primero los datos de conexión.",
    connection_test_failed:
      "La prueba de conexión falló. Revisa el servidor, el puerto y la contraseña que aparecen abajo. Tu conexión guardada no ha cambiado.",
    account_updated: "Cuenta actualizada",
    account_added: "Cuenta añadida",
    account_settings_not_saved:
      "La cuenta se guardó, pero sus ajustes de sincronización y avanzados no se guardaron",
    failed_update_account:
      "No se pudo actualizar esta cuenta. Inténtalo de nuevo. Tu configuración anterior sigue activa.",
    failed_add_account: "No se pudo añadir esta cuenta. Inténtalo de nuevo.",
    switch_failed: "No se pudo cambiar de cuenta. Inténtalo de nuevo.",
    unexpected_error: "Se ha producido un error. Inténtalo de nuevo.",
    failed_sync:
      "La sincronización no se completó. Aster Mail lo vuelve a intentar automáticamente y tu correo está a salvo en ambos lados.",
    failed_delete_emails_external:
      "No se pudieron eliminar estos correos de tu cuenta vinculada. Inténtalo de nuevo.",
    failed_fetch_folders_external:
      "No se pudieron cargar las carpetas de tu cuenta vinculada. Inténtalo de nuevo.",
    external_sign_in_rejected:
      "El servidor de correo no aceptó este nombre de usuario y contraseña. Vuelve a comprobarlos. Si tu proveedor requiere una contraseña de aplicación, introdúcela en su lugar.",
    external_mailbox_access_off:
      "Tu proveedor de correo aceptó el inicio de sesión, pero no abrió el buzón. Para usar esta cuenta, activa el acceso IMAP en la configuración de tu cuenta de correo y vuelve a intentarlo.",
    external_server_unreachable:
      "Aster Mail no pudo conectarse a este servidor de correo. Comprueba el nombre del servidor, el puerto y la configuración de seguridad, y vuelve a intentarlo.",
    external_reconnect_required:
      "Tu proveedor ya no acepta el inicio de sesión guardado para esta cuenta. Para seguir usándola, vuelve a conectar la cuenta.",
    external_message_rejected:
      "El servidor de correo de esta cuenta rechazó el envío de este mensaje.",
    external_send_reconnect_required:
      "Para enviar desde esta cuenta, vuelve a conectarla y permite que Aster Mail envíe correo.",
    external_provider_not_ready:
      "Tu proveedor aceptó el inicio de sesión, pero aún no ha abierto el buzón para Aster Mail. Espera unos minutos y vuelve a intentarlo.",
    oauth_folder_picker_title: "Elige las carpetas que quieres sincronizar",
    oauth_folder_picker_description:
      "Aster Mail solo copia el correo de las carpetas que selecciones. La bandeja de entrada ya está seleccionada.",
    oauth_folder_picker_load_failed:
      "No se pudieron cargar las carpetas de esta cuenta.",
    oauth_folder_picker_none_selected: "Selecciona al menos una carpeta.",
    oauth_folder_picker_start: "Iniciar sincronización",
    show_password_toggle: "Mostrar contraseña",
    hide_password_toggle: "Ocultar contraseña",
    hide_smtp_password: "Ocultar contraseña SMTP",
    show_smtp_password: "Mostrar contraseña SMTP",
    please_enter_password: "Introduce tu contraseña para continuar.",
    please_enter_2fa_code:
      "Introduce el código actual de tu app de autenticación.",
    invalid_2fa_code:
      "Ese código no coincide. Introduce el código actual de tu app de autenticación.",
    incorrect_password_error:
      "Contraseña incorrecta. Inténtalo de nuevo. Tu cuenta no está bloqueada.",
    failed_retrieve_auth:
      "No se pudieron cargar tus datos de inicio de sesión. Inténtalo de nuevo.",
    failed_verify_password: "Contraseña incorrecta. Inténtalo de nuevo.",
    failed_export_private_key:
      "No se pudo exportar tu clave. Inténtalo de nuevo. Tu clave no ha cambiado.",
    type_regenerate: "Escribe regenerate",
    client_side_encryption: "Cifrado del lado del cliente",
    client_side_encryption_description:
      "Todo el cifrado ocurre en tu navegador antes de que los datos salgan de tu dispositivo",
    zero_knowledge_storage: "Almacenamiento de acceso cero",
    zero_knowledge_storage_description:
      "Tu correo almacenado se cifra con claves que solo tú tienes.",
    email_content_attachments: "Contenido del correo y adjuntos",
    folder_names_structure: "Nombres de carpetas y estructura",
    drafts_signatures: "Borradores y firmas",
    contact_information_label: "Información de contacto",
    auto_discover_keys_description:
      "Buscar claves de destinatarios mediante WKD, DANE y servidores de claves mientras escribes",
    key_published_wkd: "Clave publicada en WKD",
    key_removed_wkd: "Clave eliminada de WKD",
    failed_publish_wkd:
      "No se pudo publicar tu clave pública en el directorio público. Inténtalo de nuevo. Tus claves no han cambiado.",
    failed_remove_wkd:
      "No se pudo quitar tu clave del directorio público. Inténtalo de nuevo.",
    key_published_keyserver: "Clave publicada en servidor de claves",
    keyserver_publish_unconfirmed:
      "Solicitud de publicación enviada, pero no se pudo confirmar el estado.",
    failed_publish_keyserver:
      "No se pudo publicar tu clave pública en el servidor de claves. Inténtalo de nuevo.",
    mailto_unregister_manual:
      "Para que Aster Mail deje de abrir los enlaces mailto, quita el controlador en la configuración del navegador.",
    failed_save_setting: "No se pudo guardar este ajuste. Inténtalo de nuevo.",
    keys_cannot_remove_keyservers:
      "Una vez que una clave está en un servidor de claves público, no se puede eliminar. Piénsalo bien antes de publicarla.",
    copied_to_clipboard: "Copiado al portapapeles",
    category_storage_limits: "Almacenamiento y límites",
    category_email_features: "Funciones de correo",
    category_organization: "Organización",
    category_security_plans: "Seguridad",
    category_privacy: "Privacidad",
    category_import_export: "Importación y exportación",
    category_support: "Soporte",
    category_apps_integrations: "Aplicaciones e integraciones",
    feature_secure_storage: "Almacenamiento seguro",
    feature_max_attachment: "Tamaño máximo de adjunto",
    feature_daily_send_limit: "Límite de envío diario",
    feature_email_retention: "Retención de correos",
    feature_e2e_encryption: "Cifrado de extremo a extremo",
    feature_zero_knowledge: "Arquitectura de acceso cero",
    feature_email_aliases: "Alias de correo",
    feature_custom_domains: "Dominios personalizados",
    feature_scheduled_sending: "Envío programado",
    feature_undo_send: "Deshacer envío",
    feature_read_receipts: "Confirmaciones de lectura",
    feature_email_templates: "Plantillas de correo",
    feature_auto_responder: "Respuesta automática",
    feature_smart_folders: "Carpetas inteligentes",
    feature_advanced_search: "Búsqueda avanzada",
    feature_contacts: "Contactos",
    feature_contact_groups: "Grupos de contactos",
    feature_two_factor: "Autenticación de dos factores",
    feature_recovery_codes: "Códigos de recuperación",
    feature_password_folders: "Carpetas protegidas con contraseña",
    feature_session_management: "Gestión de sesiones",
    feature_login_notifications: "Notificaciones de inicio de sesión",
    feature_encrypted_exports: "Exportaciones cifradas",
    feature_hardware_key: "Soporte de llaves de hardware",
    feature_no_ads: "Sin anuncios",
    feature_no_tracking: "Sin rastreo",
    feature_anonymous_signup: "Registro anónimo",
    feature_tor_support: "Soporte de Tor",
    feature_link_tracking: "Protección contra rastreo de enlaces",
    feature_remote_image_blocking: "Bloqueo de imágenes remotas",
    feature_import_gmail: "Importar desde Gmail",
    feature_import_outlook: "Importar desde Outlook",
    feature_export_emails: "Exportar correos",
    feature_export_contacts: "Exportar contactos",
    feature_help_center: "Acceso al centro de ayuda",
    feature_community_forum: "Foro comunitario",
    feature_email_support: "Soporte por correo",
    feature_priority_support: "Soporte prioritario",
    feature_response_time: "Tiempo de respuesta",
    feature_web_app: "Aplicación web",
    feature_android_app: "Aplicación para Android",
    feature_desktop_app: "Aplicación de escritorio",
    feature_browser_extension: "Extensión de navegador",
    feature_caldav: "Aster Calendar",
    feature_labels: "Etiquetas",
    feature_mbox_import: "Importación MBOX",
    feature_two_factor_auth: "Autenticación de dos factores",
    feature_password_protected_folders: "Carpetas protegidas con contraseña",
    feature_link_tracking_protection: "Protección contra rastreo de enlaces",
    feature_ios_app: "Aplicación para iOS",
    feature_imap_smtp: "Acceso IMAP/SMTP",
    feature_caldav_calendar: "Aster Calendar",
    feature_api_access: "Acceso API",
    feature_100_emails: "100 correos",
    feature_200_emails: "200 correos",
    feature_500_emails: "500 correos",
    feature_10_seconds: "10 segundos",
    feature_30_seconds: "30 segundos",
    feature_60_seconds: "60 segundos",
    feature_30_days: "30 días",
    feature_1_year: "1 año",
    feature_48_hours: "48 horas",
    feature_24_hours: "24 horas",
    plan_personal: "Personal",
    plan_starter: "Starter",
    plan_pro: "Pro",
    plan_free: "Gratis",
    per_month: "/mes",
    for_life: "de por vida",
    back_to_plans: "Volver a planes",
    compare_all_features: "Comparar todas las funciones",
    continue_with_plan: "Continuar con {{plan}}",
    select_your_plan: "Selecciona tu plan",
    plan_features: "Funciones de {{plan}}",
    all_plans_include_privacy:
      "Todos los planes incluyen nuestras funciones principales de privacidad y seguridad.",
    upgrade_downgrade_anytime:
      "Mejora o baja de plan en cualquier momento desde tu configuración.",
    features: "Funciones",
    protect_folder: "Proteger carpeta",
    unlock_folder: "Desbloquear carpeta",
    change_folder_password: "Cambiar contraseña",
    remove_folder_password: "Eliminar contraseña",
    folder_password: "Contraseña de carpeta",
    set_password: "Establecer contraseña",
    unlock_button: "Desbloquear",
    update_password_button: "Actualizar contraseña",
    remove_protection: "Eliminar protección",
    submit: "Enviar",
    enter_strong_password: "Ingresa una contraseña segura",
    re_enter_password: "Vuelve a ingresar tu contraseña",
    keep_saved_password:
      "Déjalo en blanco para conservar la contraseña guardada",
    enter_your_password: "Ingresa tu contraseña",
    enter_current_password_folder: "Ingresa la contraseña actual",
    enter_new_password_folder: "Ingresa la nueva contraseña",
    re_enter_new_password: "Vuelve a ingresar la nueva contraseña",
    enter_password_to_confirm: "Ingresa tu contraseña para confirmar",
    password_min_8: "Usa al menos 8 caracteres.",
    passwords_do_not_match_folder:
      "Las contraseñas no coinciden. Vuelve a introducirlas.",
    choose_stronger_password:
      "Esta contraseña es débil. Usa una contraseña más larga o más variada.",
    enter_password_required: "Introduce tu contraseña para continuar.",
    enter_current_password_required: "Introduce tu contraseña actual.",
    new_password_min_8: "Usa al menos 8 caracteres.",
    new_passwords_do_not_match:
      "Las contraseñas no coinciden. Vuelve a introducirlas.",
    choose_stronger_new_password:
      "Esta contraseña es débil. Usa una contraseña más larga o más variada.",
    enter_password_confirm_required: "Introduce tu contraseña para continuar.",
    no_password_recovery_title: "Esta contraseña no se puede recuperar.",
    no_password_recovery_desc:
      "Si olvidas esta contraseña, nadie podrá recuperar esta carpeta por ti. Guárdala en un lugar seguro.",
    folder_protected_desc:
      "Esta carpeta está protegida. Ingresa tu contraseña para acceder a su contenido.",
    remove_protection_warning_title: "Quitar la contraseña de esta carpeta",
    remove_protection_warning_desc:
      "Después de esto, cualquiera con sesión iniciada en tu cuenta podrá leer esta carpeta sin una contraseña aparte. Asegúrate de que tu propia cuenta esté bien protegida.",
    password_strength_label: "Seguridad de la contraseña",
    all_emails_conversations: "Todos los correos y conversaciones",
    drafts_templates: "Borradores y plantillas",
    custom_folders_labels: "Carpetas y etiquetas personalizadas",
    contacts_address_book: "Contactos y libreta de direcciones",
    account_preferences_settings: "Preferencias y configuración de la cuenta",
    encryption_keys_security: "Claves de cifrado y datos de seguridad",
    delete_confirmation_word: "ELIMINAR",
    type_delete_placeholder: "Escribe {word} aquí",
    enter_your_password_placeholder: "Ingresa tu contraseña",
    macos: "macOS",
    windows_linux: "Windows/Linux",
    font_size_description:
      "Cambia el tamaño del texto de los correos y de parte del texto de la app. Para agrandarlo todo, usa el zoom de tu navegador.",
    font_size_reset: "Restablecer",
    font_size_decrease: "Texto más pequeño",
    font_size_increase: "Texto más grande",
    font_size_description_desktop:
      "Cambia el tamaño del texto de los correos y de parte del texto de la app. Para agrandarlo todo, cambia Tamaño de la interfaz en Apariencia.",
    interface_zoom: "Tamaño de la interfaz",
    interface_zoom_description:
      "Agranda o reduce el texto, los iconos y el espaciado en toda la app.",
    interface_zoom_shortcut:
      "Para cambiar el tamaño con el teclado, pulsa Ctrl+Más o Ctrl+Menos. Para restablecerlo, pulsa Ctrl+0.",
    interface_zoom_shortcut_mac:
      "Para cambiar el tamaño con el teclado, pulsa Comando+Más o Comando+Menos. Para restablecerlo, pulsa Comando+0.",
    vision_description:
      "Configuración para mejorar la visibilidad y el contraste",
    color_vision_description:
      "Aplicar filtros de color para adaptar la interfaz a deficiencias en la visión del color",
    reading_description:
      "Ajusta la fuente y el espaciado para mejorar la legibilidad",
    motion_layout_description:
      "Controlar animaciones y densidad de la interfaz",
    keyboard_shortcuts_description:
      "Usar atajos de teclado para acciones comunes",
    manage_encryption_description:
      "Gestiona tus claves de cifrado y la recuperación de cuenta",
    password_required_title: "Contraseña requerida",
    enter_password_view_settings:
      "Ingresa tu contraseña para ver la configuración de cifrado",
    created_date: "Creado {{date}}",
    export_public_key_label: "Exportar clave pública",
    export_private_key_label: "Exportar clave privada",
    export_private_key_warning:
      "Guarda el archivo en un lugar seguro y nunca lo compartas. Cualquiera que lo tenga puede leer tu correo.",
    export_two_factor_hint:
      "Tu cuenta usa autenticación en dos pasos. Introduce el código actual de tu app de autenticación para continuar.",
    verify_identity_export:
      "Verifica tu identidad para exportar tu clave privada",
    two_fa_code_label: "Código 2FA",
    codes_remaining_count: "{{remaining}} de {{total}} restantes",
    codes_used_count: "{{used}} usados",
    running_low_warning:
      "Te quedan pocos códigos de recuperación. Genera un conjunto nuevo y guárdalo en un lugar seguro.",
    download_pdf: "Descargar PDF",
    regenerate_codes_label: "Regenerar códigos",
    regenerate_codes_warning:
      "Tus códigos de recuperación actuales dejan de funcionar en cuanto generas otros nuevos. Guarda el conjunto nuevo en un lugar seguro antes de cerrar esta ventana. Escribe",
    end_to_end_encrypted: "Cifrado de extremo a extremo",
    all_data_protected:
      "Tu correo almacenado se cifra con claves que solo tú tienes. Aster puede ver datos de entrega como direcciones y horas.",
    pgp_compatible: "Compatible con PGP",
    pgp_compatible_description:
      "Envía correos cifrados a cualquier persona que use PGP.",
    emails_decrypted: "Correos descifrados",
    last_decryption: "Último descifrado",
    encryption_behavior: "Comportamiento del cifrado",
    control_encryption_description:
      "Controla cómo se aplica el cifrado a tus correos",
    encryption_title: "Cifrado",
    alias_limit_all_used:
      "Has usado {{used}} de {{count}} alias de tu plan actual.",
    alias_forwards_description:
      "Crea una nueva dirección que reenvíe a tu bandeja de entrada.",
    address_label: "Dirección",
    display_name_sender_note:
      "Se muestra como nombre del remitente cuando respondes desde este alias.",
    aliases_description:
      "Crea direcciones de correo alternativas que reenvíen a tu bandeja principal. Úsalas para proteger tu privacidad u organizar el correo entrante.",
    twin_address_reserved: "Reservada para ti",
    twin_address_available: "Disponible para ti",
    twin_address_reserved_multiple: "Reservado para ti en {{ count }} dominios",
    twin_address_create: "Crear alias",
    twin_address_dismiss: "Descartar",
    custom_domain_addresses_note:
      "También puedes crear direcciones en tus dominios personalizados verificados.",
    alias_taken_try_different:
      "Este alias ya está en uso. Prueba con un nombre diferente.",
    upgrade_plan_more_aliases:
      "Mejora tu plan para crear más alias y obtener más funciones.",
    upgrade_plan_more_domains:
      "Mejora tu plan para añadir más dominios y obtener más funciones.",
    custom_domains_not_available: "Dominios personalizados no disponibles",
    no_aliases_yet:
      "Aún no hay alias adicionales. Crea uno para proteger tu privacidad.",
    no_domains_yet: "Aún no hay dominios personalizados",
    add_first_domain: "Añade tu primer dominio personalizado para comenzar",
    continue_setup: "Continuar configuración",
    verified_count: "{{count}}/5 verificados",
    domain_receives_mail_send_pending:
      "Recibe correo. Para enviar desde él, termina la configuración.",
    used_count: "{{current}} / {{max}} usados",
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
    alias_usage_remaining: "Te quedan {{count}} alias en tu plan",
    alias_usage_remaining_one: "Te queda {{count}} alias en tu plan",
    alias_usage_remaining_other: "Te quedan {{count}} alias en tu plan",
    alias_cap_upsell_benefit:
      "{{plan}} te da {{aliases}} alias por {{price}} al mes.",
    alias_cap_upsell_benefit_unlimited:
      "{{plan}} te da alias ilimitados por {{price}} al mes.",
    alias_cap_upsell_alternative:
      "{{plan}} elimina el límite de alias si necesitas más.",
    alias_cap_upsell_title: "Consigue más alias",
    alias_cap_upsell_cta: "Cambiar a {{plan}}",
    special_offer_button: "Oferta especial",
    special_offer_title: "Correo privado a mitad de precio",
    special_offer_subtitle: "50 % de descuento en los primeros 12 meses",
    special_offer_terms:
      "{{percent}} % de descuento en los primeros {{months}} meses",
    special_offer_price_period: "al mes",
    special_offer_save_badge: "Ahorra un {{percent}} %",
    special_offer_unavailable:
      "Esta oferta ya no está disponible. Aún puedes mejorar tu plan al precio normal.",
    special_offer_checkout_error:
      "No se pudo iniciar el pago. Inténtalo de nuevo.",
    special_offer_was_price: "Antes {{price}} al mes",
    special_offer_original_price: "Precio original: {{price}}",
    special_offer_cta: "Obtener un {{percent}} % de descuento",
    special_offer_feature_aliases: "Alias ilimitados",
    special_offer_feature_vanguard: "Seguridad avanzada con Vanguard",
    special_offer_feature_storage: "500 GB de almacenamiento cifrado",
    special_offer_why_body:
      "Aster es una empresa independiente con un equipo pequeño, y tu apoyo significa mucho para nosotros. Las suscripciones mantienen el servicio en funcionamiento y nos permiten seguir desarrollando Aster con cuidado cada día. Esta oferta te facilita empezar.",
    special_offer_why_label: "¿Por qué esta oferta?",
    special_offer_feature_vanguard_body:
      "Bloqueo de la app y protección avanzada de la privacidad.",
    special_offer_feature_domains_body:
      "Envía desde direcciones de tus propios dominios.",
    special_offer_feature_domains: "Hasta 30 dominios personalizados",
    special_offer_feature_storage_body:
      "Espacio para años de correo y archivos.",
    special_offer_feature_aliases_body: "Da a cada sitio su propia dirección.",
    special_offer_fine_print:
      "Pagas {{offer_price}} al mes durante los primeros {{months}} meses. Después, tu plan se renueva por {{price}} al mes hasta que lo canceles en Ajustes.",
    special_offer_dismiss: "No volver a mostrar esta oferta",
    special_offer_dismissed_toast: "No volveremos a mostrártelo.",
    special_offer_success_title: "Gracias. Ya tienes Nova.",
    special_offer_success_body:
      "Gracias por suscribirte. Tu apoyo significa mucho para nosotros.",
    special_offer_hero_duration: "durante {{months}} meses",
    special_offer_price_period_year: "al año",
    special_offer_hero_duration_year: "durante el primer año",
    special_offer_fine_print_year:
      "Pagas {{offer_price}} por el primer año. Después, tu plan se renueva por {{price}} al año hasta que lo canceles en Ajustes.",
    special_offer_billing_period: "Periodo de facturación",
    special_offer_black_friday_title:
      "Black Friday: {{percent}} % de descuento durante {{months}} meses",
    special_offer_black_friday_body:
      "Consigue un {{percent}} % de descuento en cualquier plan anual, o en cualquier plan mensual excepto Star, durante tus primeros {{months}} meses.",
    holiday_offer_hero_off: "DTO.",
    holiday_offer_hero_first_months: "durante tus primeros {{months}} meses",
    holiday_offer_title:
      "Oferta navideña: {{percent}} % de descuento durante {{months}} meses",
    holiday_offer_body:
      "Obtén un {{percent}} % de descuento en tus primeros {{months}} meses en cualquier plan anual o en cualquier plan mensual excepto Star.",
    holiday_offer_mode_label: "Para quién es la oferta",
    holiday_offer_for_me: "Para mí",
    holiday_offer_as_gift: "Como regalo",
    holiday_gift_choose_plan: "Elige un plan para regalar",
    holiday_gift_for_term: "durante {{term}}",
    gift_term_1_month: "1 mes",
    gift_term_3_months: "3 meses",
    gift_term_6_months: "6 meses",
    gift_term_1_year: "1 año",
    gift_length_label: "Duración del regalo",
    gift_star_min_term: "Disponible desde 3 meses",
    gift_button_hide: "Ocultar el botón de regalo",
    gift_button_dont_show: "No volver a mostrar el botón de regalo",
    gift_button_hidden_toast: "El botón de regalo está oculto.",
    gift_error_limit_reached:
      "Ya compraste el número máximo de regalos de esta oferta.",
    gift_error_checkouts_open:
      "Tienes varias compras de regalo sin terminar. Inténtalo más tarde.",
    gift_error_unavailable: "Los regalos no están disponibles en este momento.",
    gift_error_already_redeemed: "Este regalo ya se canjeó.",
    gift_error_void: "Este regalo ya no es válido.",
    gift_error_not_found:
      "Este enlace de regalo no es válido. Comprueba que copiaste el enlace completo.",
    gift_error_own_purchase:
      "No puedes canjear un regalo que compraste. Envía el enlace a la persona a quien va dirigido.",
    gift_error_recipient_has_plan:
      "Esta cuenta ya tiene un plan de pago. Para usar este regalo, inicia sesión con una cuenta del plan gratuito.",
    gift_error_generic: "Algo salió mal. Inténtalo de nuevo.",
    gift_status_ready: "Listo para enviar",
    gift_status_redeemed: "Canjeado",
    gift_status_void: "Ya no es válido",
    gift_link_copied: "Enlace de regalo copiado",
    gift_row_title: "{{plan}} durante {{term}}",
    gift_copy_link: "Copiar enlace",
    gift_buy_unavailable: "Los regalos no están a la venta en este momento.",
    gift_purchase_received:
      "Gracias por tu compra. Tu enlace de regalo aparecerá aquí en un momento.",
    gift_purchase_cancelled: "Pago cancelado. No se te cobró nada.",
    gift_back_to_mail: "Volver a Mail",
    gift_page_title: "Regalos",
    gift_page_body:
      "Envía cada enlace a la persona a la que va dirigido. Para canjearlo, inicia sesión o crea una cuenta.",
    gift_pending:
      "Estamos confirmando tu pago. Tu enlace de regalo aparecerá aquí en breve.",
    gift_buy_title: "Hacer un regalo",
    gift_redeem_unavailable_title: "Este regalo no está disponible",
    gift_redeemed_title: "Ahora tienes {{plan}}",
    gift_redeemed_body: "Tu regalo cubre {{term}}.",
    gift_open_mail: "Abrir Aster Mail",
    gift_redeem_title: "Te regalaron Aster {{plan}}",
    gift_redeem_body:
      "Alguien te regaló {{term}} de Aster {{plan}}. Para canjearlo, inicia sesión con una cuenta del plan gratuito.",
    gift_redeem_cta: "Canjear regalo",
    gift_redeem_fine_print:
      "El regalo se aplica a la cuenta con la que iniciaste sesión.",
    gift_create_account: "Crear una cuenta",
    gift_sign_in: "Iniciar sesión",
    gift_billing_entry_title: "Regala Aster",
    gift_billing_entry_body:
      "Compra Aster para otra persona y envíale un enlace para canjearlo.",
    gift_billing_entry_cta: "Hacer un regalo",
    gift_hero_line: "Regala Aster con un {{percent}} % menos",
    gift_modal_title: "Regala Aster",
    gift_page_headline: "Regala Aster con un {{percent}} % menos",
    gift_recipient_benefit:
      "Recibe un buzón y un calendario privados y cifrados, sin anuncios.",
    gift_offer_ends_on: "La oferta termina el {{date}}",
    gift_features_title: "Qué recibe con {{plan}}",
    gift_cta_full: "Regalar {{term}} de {{plan}} por {{price}}",
    gift_how_it_works: "Pagas una vez. El regalo nunca se renueva.",
    gift_page_lead:
      "Regala a un amigo o familiar correo privado y un calendario privado, protegidos con cifrado de extremo a extremo. Elige un plan y una duración, paga una sola vez y envíale el enlace de regalo. Aster no tiene anuncios ni inversores, así que cada regalo ayuda a financiar lo que viene.",
    gift_history_title: "Tus regalos",
    special_offer_ends_in: "Termina en {{time}}",
    special_offer_not_on_star_monthly: "No disponible en Star mensual",
    special_offer_renews_at:
      "Se renueva a {{price}} después de {{months}} meses",
    special_offer_prices_in_usd:
      "Los precios están en dólares estadounidenses (USD), la moneda en la que pagas.",
    special_offer_success_title_plan: "Gracias. Ya tienes {{plan}}.",
    special_offer_choose_plan: "Elige un plan",
    plan_billing_terms:
      "Las suscripciones se renuevan automáticamente a la tarifa estándar hasta que las canceles. Puedes cancelarla cuando quieras en Ajustes.",
    upgrade_offer_note:
      "Tu descuento del {{percent}} % se aplica al finalizar la compra.",
    dns_records_for_domain: "Registros DNS para este dominio:",
    add_dns_records_description:
      "Añade estos registros DNS en tu registrador de dominio para verificar la propiedad y habilitar el correo:",
    domains_description:
      "Añade tu propio dominio para crear direcciones y enviar correo desde tu dominio. Los dominios verificados aparecen en el selector de dominios de alias.",
    domains_page_description:
      "Usa tu propio dominio con Aster Mail. Añade un dominio que ya tienes o compra uno nuevo y Aster Mail configura el DNS por ti. Los dominios verificados aparecen en el selector de dominios de alias.",
    add_or_buy_domain: "Añadir o comprar dominio",
    add_domain_you_own: "Añadir un dominio propio",
    buy_new_domain: "Comprar un dominio nuevo",
    search_domains_placeholder: "Buscar en tus dominios",
    no_matching_domains: "Ningún dominio coincide con tu búsqueda.",
    domains_send_receive_description:
      "Añade tu propio dominio para enviar y recibir correo. Necesitarás acceso a la configuración DNS de tu dominio para completar la verificación.",
    verification_failed_retry: "La verificación falló. Inténtalo de nuevo.",
    dns_propagation_close_note:
      "Los cambios de DNS pueden tardar hasta 48 horas en propagarse. Puedes cerrar este asistente y verificar más tarde.",
    configure_dns_description:
      "Sigue cada paso para configurar tu dominio. Aster verifica los registros directamente mediante DNS.",
    domain_input_description:
      "Introduce tu nombre de dominio. Después de añadirlo, Aster te guiará en la configuración DNS.",
    domain_limit_all_used:
      "Has usado todos los {{count}} dominios de tu plan actual.",
    domain_limit_all_used_one:
      "Tu plan actual incluye 1 dominio y ya lo estás usando.",
    domain_without_www_note: "Ingresa tu dominio sin www ni https://",
    catch_all_label: "Comodín",
    bimi_adj_added_title: "Se añadió un título.",
    bimi_adj_converted_inline_styles:
      "Se convirtieron los estilos en línea en atributos.",
    bimi_adj_derived_view_box: "Se añadió un viewBox.",
    bimi_adj_removed_doctype: "Se quitó la declaración de tipo de documento.",
    bimi_adj_removed_editor_data: "Se quitaron los datos del editor.",
    bimi_adj_removed_metadata: "Se quitaron los metadatos.",
    bimi_adj_removed_position: "Se quitó el desplazamiento de posición.",
    bimi_adj_removed_size: "Se quitaron el ancho y el alto fijos.",
    bimi_adj_removed_unsupported_attributes:
      "Se quitaron los atributos no compatibles.",
    bimi_adj_set_tiny_ps_profile: "Se estableció el perfil SVG en Tiny PS.",
    bimi_adjustments_title:
      "Aster ajustó tu archivo para que cumpla los requisitos:",
    bimi_auto_checking:
      "Aster busca el registro automáticamente mientras esta página está abierta.",
    bimi_check_again: "Volver a comprobar",
    bimi_checking: "Comprobando",
    bimi_choose_file: "Elegir archivo",
    bimi_dmarc_invalid:
      "No se puede leer tu registro DMARC. Reemplázalo por un registro válido.",
    bimi_dmarc_missing: "Añade un registro DMARC con p=quarantine o p=reject.",
    bimi_dmarc_not_enforced:
      "Cambia tu política DMARC a p=quarantine o p=reject.",
    bimi_dmarc_organization_not_enforced:
      "La política DMARC de tu dominio principal también debe ser quarantine o reject.",
    bimi_dmarc_partial:
      "Quita la etiqueta pct de tu registro DMARC o establécela en 100.",
    bimi_dmarc_ready: "Tu política DMARC es quarantine o reject.",
    bimi_dmarc_subdomain_policy_none:
      "Cambia la etiqueta sp de tu registro DMARC a quarantine o reject.",
    bimi_drop_here: "Arrastra aquí tu logotipo SVG.",
    bimi_err_doctype_entities:
      "El archivo declara entidades personalizadas, lo cual no está permitido.",
    bimi_err_empty: "La imagen está vacía.",
    bimi_err_external_reference:
      "El archivo enlaza a un recurso externo, lo cual no está permitido.",
    bimi_err_invalid_reference:
      "El archivo contiene una referencia interna rota.",
    bimi_err_invalid_value:
      "El archivo contiene un valor de atributo no permitido.",
    bimi_err_malformed: "El archivo no es un SVG válido.",
    bimi_err_missing_view_box:
      "La imagen no tiene viewBox. Expórtala con un viewBox.",
    bimi_err_not_square:
      "El logotipo no es cuadrado. Haz que el ancho y el alto sean iguales.",
    bimi_err_not_svg: "El archivo no es una imagen SVG.",
    bimi_err_not_utf8: "El archivo no es un archivo SVG de texto.",
    bimi_err_raster_image:
      "El archivo contiene una imagen de mapa de bits incrustada. Usa solo formas vectoriales.",
    bimi_err_script_content:
      "El archivo contiene un script, lo cual no está permitido.",
    bimi_err_text_not_outlined:
      "El logotipo contiene texto. Convierte el texto en contornos antes de exportarlo.",
    bimi_err_too_complex:
      "La imagen es demasiado compleja. Simplifícala y vuelve a exportarla.",
    bimi_err_too_large: "El archivo es demasiado grande.",
    bimi_err_unsupported_element:
      "El archivo contiene elementos no permitidos.",
    bimi_err_unsupported_style:
      "El archivo usa estilos o efectos no permitidos, como filtros, máscaras u hojas de estilo.",
    bimi_error_domain_not_active:
      "Termina de configurar este dominio antes de publicar un logotipo.",
    bimi_error_file_too_large: "El archivo supera los 64 KB.",
    bimi_error_logo_required: "Sube un logotipo antes de publicar.",
    bimi_error_not_svg_file: "Elige un archivo SVG.",
    bimi_error_throttled: "Espera un momento y vuelve a intentarlo.",
    bimi_errors_title: "Este archivo no se puede usar como logotipo de marca:",
    bimi_last_checked: "Última comprobación: {time}",
    bimi_logo_public_note:
      "Tu logotipo es público. Cualquier persona que reciba tus correos puede verlo.",
    bimi_logo_ready: "Tu logotipo cumple los requisitos.",
    bimi_managed_note:
      "Compraste tu dominio a través de Aster, así que el registro DNS se añade automáticamente.",
    bimi_preview_alt: "Vista previa de tu logotipo de marca",
    bimi_preview_dark: "Oscuro",
    bimi_preview_inbox_subject: "Tu última novedad",
    bimi_preview_inbox_title: "Así se ve en la bandeja de entrada",
    bimi_preview_light: "Claro",
    bimi_publish: "Publicar logotipo",
    bimi_publishing: "Publicando",
    bimi_record_conflict:
      "Ya existe otro registro BIMI para este dominio. Elimínalo para que solo quede este registro.",
    bimi_record_external:
      "El registro BIMI existente apunta a otro host. Reemplázalo por este registro para usar el alojamiento de Aster.",
    bimi_record_host: "Host",
    bimi_record_missing:
      "El registro aún no es visible. Los cambios de DNS pueden tardar hasta 48 horas.",
    bimi_record_removed:
      "Aster ya no encuentra este registro. Vuelve a añadirlo en tu proveedor de DNS.",
    bimi_record_published: "El registro está publicado.",
    bimi_record_title: "Añade este registro en tu proveedor de DNS",
    bimi_record_type: "Tipo",
    bimi_copy_field: "Copiar {field}",
    bimi_record_value: "Valor",
    bimi_replace_logo: "Reemplazar logotipo",
    bimi_req_auth_fail:
      "Primero verifica los registros SPF y DKIM de este dominio.",
    bimi_req_auth_ok: "SPF y DKIM están verificados.",
    bimi_req_auth_title: "Autenticación del correo",
    bimi_req_dmarc_title: "Aplicación de DMARC",
    bimi_req_not_checked: "Aún no se ha comprobado.",
    bimi_requirements_title: "Requisitos",
    bimi_row_attention:
      "Tu logotipo está publicado, pero ya no se cumple un requisito.",
    bimi_row_draft: "Tu logotipo está listo. Publícalo para empezar a usarlo.",
    bimi_row_external:
      "Este dominio tiene un registro BIMI que apunta a otro host.",
    bimi_row_inactive:
      "Termina de configurar este dominio para añadir un logotipo de marca.",
    bimi_row_live: "Tu logotipo está publicado.",
    bimi_row_off:
      "Muestra tu logotipo junto a tus correos en las bandejas de entrada compatibles con logotipos de marca.",
    bimi_row_pending: "Añade el registro DNS y vuelve a comprobarlo.",
    bimi_row_pending_managed:
      "Se está publicando tu registro DNS. Esto puede tardar unos minutos.",
    bimi_rule_safe: "Sin scripts ni enlaces externos",
    bimi_rule_size: "32 KB o menos después de que Aster lo optimice",
    bimi_rule_square: "Cuadrado, con el mismo ancho y alto",
    bimi_rule_svg: "Archivo SVG",
    bimi_rule_vector:
      "Solo formas vectoriales, con el texto convertido en contornos",
    bimi_rules_title: "Requisitos del archivo",
    bimi_set_up: "Configurar",
    bimi_state_attention: "Requiere atención",
    bimi_state_draft: "Sin publicar",
    bimi_state_external: "Gestionado externamente",
    bimi_state_live: "Activo",
    bimi_state_pending: "Esperando al DNS",
    bimi_step_logo: "Logotipo",
    bimi_step_of: "Paso {current} de {total}",
    bimi_step_publish: "Publicar",
    bimi_title: "Logotipo de marca",
    mta_sts_title: "MTA-STS",
    mta_sts_set_up: "Configurar",
    mta_sts_state_locked: "Planes de pago",
    mta_sts_state_retiring: "Desactivando",
    mta_sts_state_pending_dns: "Esperando el DNS",
    mta_sts_state_pending_certificate: "Emitiendo certificado",
    mta_sts_state_live: "Activo",
    mta_sts_state_attention: "Requiere atención",
    mta_sts_row_off:
      "Exige conexiones cifradas para el correo enviado a este dominio.",
    mta_sts_row_locked:
      "MTA-STS alojado está disponible en Nova, Supernova, Duo y Family.",
    mta_sts_row_retiring:
      "Tu política se está desactivando. Los remitentes dejan de exigir cifrado cuando caduca su copia en caché.",
    mta_sts_row_pending_dns:
      "Añade los registros DNS que aparecen en los ajustes de MTA-STS.",
    mta_sts_row_pending_dns_managed:
      "Aster está añadiendo los registros DNS por ti. Puede tardar unos minutos.",
    mta_sts_row_pending_certificate:
      "Tus registros DNS ya están listos. Aster está emitiendo un certificado.",
    mta_sts_row_live: "Los remitentes pueden encontrar tu política y usarla.",
    mta_sts_row_attention:
      "Algo ha cambiado. Abre los ajustes de MTA-STS para revisarlo.",
    mta_sts_row_inactive:
      "Para configurar MTA-STS, primero verifica este dominio.",
    mta_sts_attention_plan:
      "Tu plan no incluye MTA-STS alojado. Para conservar tu política, mejora tu plan.",
    mta_sts_attention_domain:
      "Este dominio no está verificado, así que Aster no sirve tu política. Para volver a servirla, verifica el dominio.",
    mta_sts_attention_certificate:
      "Aster no pudo emitir un certificado para el host de tu política. Comprueba que el registro CNAME coincide con el valor mostrado y vuelve a comprobarlo.",
    mta_sts_attention_records:
      "Falta uno o más registros DNS o no coinciden. Actualízalos para que coincidan con los valores mostrados.",
    mta_sts_record_policy_host: "Host de la política",
    mta_sts_record_policy_id: "ID de la política",
    mta_sts_record_tls_reporting: "Informes TLS",
    mta_sts_record_optional: "Opcional",
    mta_sts_status_ok: "Encontrado",
    mta_sts_status_missing: "Aún no encontrado",
    mta_sts_status_wrong: "No coincide",
    mta_sts_status_stale: "ID antiguo",
    mta_sts_status_multiple: "Más de un registro",
    mta_sts_error_throttled:
      "Estás haciendo cambios demasiado rápido. Espera unos minutos y vuelve a intentarlo.",
    mta_sts_error_registrar:
      "Aster no pudo actualizar los registros DNS en tu registrador. Vuelve a intentarlo más tarde.",
    mta_sts_error_record_conflict:
      "Este dominio ya tiene otro registro MTA-STS. Elimínalo y vuelve a intentarlo.",
    mta_sts_error_domain_in_use:
      "MTA-STS ya está configurado para este dominio en otra cuenta.",
    mta_sts_error_capacity:
      "Aster no puede configurar nuevas políticas MTA-STS en este momento. Vuelve a intentarlo más tarde.",
    mta_sts_error_not_verified:
      "Verifica este dominio antes de activar MTA-STS.",
    mta_sts_error_unsupported: "Este dominio no puede usar MTA-STS alojado.",
    mta_sts_error_not_enabled: "MTA-STS no está activado para este dominio.",
    mta_sts_locked_description:
      "MTA-STS alojado indica a otros servidores de correo que entreguen el correo a tu dominio solo mediante conexiones cifradas. Está disponible en Nova, Supernova, Duo y Family.",
    mta_sts_intro:
      "MTA-STS indica a otros servidores de correo que entreguen el correo a tu dominio solo mediante conexiones cifradas y verificadas. Aster aloja el archivo de la política y su certificado por ti.",
    mta_sts_mode_label: "Modo",
    mta_sts_mode_testing: "Pruebas",
    mta_sts_mode_testing_description:
      "Los remitentes informan de problemas de conexión, pero siguen entregando el correo si falla una conexión segura. Empieza con este modo.",
    mta_sts_mode_enforce: "Obligatorio",
    mta_sts_mode_enforce_description:
      "Los remitentes no entregan el correo si no pueden conectarse de forma segura.",
    mta_sts_turn_on: "Activar",
    mta_sts_turning_on: "Activando",
    mta_sts_save_mode: "Guardar modo",
    mta_sts_records_title: "Registros DNS",
    mta_sts_records_description:
      "Añade estos registros en tu proveedor de DNS. Aster los comprueba automáticamente.",
    mta_sts_records_managed:
      "Aster gestiona el DNS de este dominio y añade estos registros por ti.",
    mta_sts_tls_reporting_description:
      "El registro de informes TLS es opcional. Pide a los remitentes que informen a Aster de los problemas de conexión.",
    mta_sts_certificate_pending:
      "Aster está emitiendo un certificado para el host de tu política. Suele tardar unos minutos.",
    mta_sts_live_message: "Tu política está activa en {url}.",
    mta_sts_policy_preview: "Archivo de la política",
    mta_sts_retiring_message:
      "MTA-STS se está desactivando. Los remitentes reciben una política con el modo none hasta el {date} y, después, Aster deja de servirla. Para conservar MTA-STS, vuelve a activarlo.",
    mta_sts_turn_off: "Desactivar MTA-STS",
    mta_sts_turn_off_description:
      "Los remitentes dejan de exigir conexiones cifradas cuando caduca su política en caché.",
    mta_sts_turn_off_title: "¿Desactivar MTA-STS?",
    mta_sts_turn_off_body:
      "Aster sirve una política con el modo none durante 8 días para que los remitentes actualicen su copia en caché y, después, deja de servirla. A partir de entonces, puedes eliminar los registros DNS.",
    mta_sts_turn_off_confirm: "Desactivar",
    mta_sts_check_again: "Volver a comprobar",
    mta_sts_checking: "Comprobando",
    mta_sts_last_checked: "Última comprobación: {date}",
    mta_sts_plan_feature: "MTA-STS alojado",
    mta_sts_plan_feature_description:
      "Aster aloja una política MTA-STS para tus dominios personalizados, para que los remitentes te entreguen el correo solo mediante conexiones cifradas.",
    bimi_turn_off: "Desactivar",
    bimi_turn_off_body:
      "Tu logotipo deja de alojarse de inmediato y las bandejas de entrada muestran un icono predeterminado en su lugar.",
    bimi_turn_off_confirm: "Desactivar",
    bimi_turn_off_description:
      "Deja de mostrar tu logotipo en las bandejas de entrada.",
    bimi_turn_off_remove_record:
      "Elimina el registro TXT default._bimi de tu proveedor de DNS.",
    bimi_turn_off_title: "¿Desactivar el logotipo de marca?",
    bimi_uploading: "Subiendo",
    bimi_verified_mark_note:
      "Algunas bandejas de entrada solo muestran logotipos de marca para dominios con un certificado de marca verificada.",
    catch_all_description:
      "Recibir correos enviados a cualquier dirección en este dominio",
    set_host_root:
      "Establece el host como @. No escribas tu nombre de dominio, porque tu proveedor lo añade automáticamente.",
    use_exact_host:
      "Usa el host/nombre exacto que se muestra a continuación (incluye el prefijo del selector)",
    verification_description:
      "Demuestra que eres propietario de este dominio añadiendo un registro TXT. Esto es obligatorio antes de que se verifiquen otros registros.",
    mx_description:
      "Enruta los correos entrantes a los servidores de correo de Aster. Sin este registro, no puedes recibir correos en tu dominio personalizado.",
    spf_description:
      "Autoriza a Aster a enviar correos en nombre de tu dominio. Esto evita que tus correos se marquen como spam.",
    dkim_description:
      "Añade una firma criptográfica para verificar que los correos enviados desde tu dominio son auténticos y no han sido alterados.",
    dmarc_description:
      "Define cómo los servidores receptores deben manejar los correos que no pasan las verificaciones SPF o DKIM. Esto protege tu dominio contra la suplantación.",
    verification_help:
      'La mayoría de los registradores tienen una sección de DNS o Editor de zona. Busca opciones como "Añadir registro" o "Gestionar DNS". Selecciona TXT como tipo de registro.',
    mx_help:
      "Los registros MX indican a otros servidores de correo dónde entregar el correo de tu dominio. El número de prioridad establece el orden en que se prueban los servidores, empezando por los números más bajos.",
    spf_help:
      "Los registros SPF son registros TXT que especifican qué servidores de correo están autorizados a enviar correo para tu dominio. Solo debe existir un registro SPF por dominio.",
    dkim_help:
      "DKIM usa firmas criptográficas Ed25519. Cada correo enviado a través de Aster será firmado con una clave privada, y los servidores receptores verifican la firma usando esta clave pública en tu DNS.",
    dmarc_help:
      'DMARC se basa en SPF y DKIM para darte control sobre cómo se manejan los correos no autenticados. La política "quarantine" indica a los receptores que marquen los correos sospechosos como spam.',
    host_required: "Introduce el host de {{label}}.",
    host_invalid_characters:
      "El nombre del servidor {{label}} contiene caracteres no válidos. Introduce solo el nombre de host, como mail.example.com.",
    host_private_address:
      "Introduce un servidor de correo público, no una dirección local o privada. Usa el nombre de host público que te dio tu proveedor.",
    incoming_server_invalid:
      "Esta no es una dirección de servidor válida. Introduce solo el nombre de host, como imap.example.com.",
    incoming_port_error: "Introduce un número de puerto entre 1 y 65535.",
    incoming_mail_server: "Servidor de correo entrante",
    smtp_server: "Servidor SMTP",
    smtp_server_required: "Introduce el host del servidor SMTP.",
    smtp_server_invalid:
      "Este no es un servidor de salida válido. Introduce solo el nombre de host, como smtp.example.com.",
    smtp_private_address_error:
      "Introduce un servidor de correo público, no una dirección local o privada. Usa el nombre de host público que te dio tu proveedor.",
    smtp_port_error: "Introduce un número de puerto entre 1 y 65535.",
    smtp_username_required: "Introduce el nombre de usuario SMTP.",
    smtp_password_required: "Introduce la contraseña SMTP.",
    label_color_invalid:
      "Este color no está disponible. Elige uno de la paleta.",
    smtp_test_failed:
      "La prueba del servidor de salida falló. Revisa el servidor, el puerto y la contraseña que aparecen abajo.",
    deleted_emails_count: "{{count}} correo(s) eliminado(s)",
    edit_external_account_description:
      "Actualiza la configuración de tu cuenta externa. Para cambiar tus credenciales, vuelve a introducirlas.",
    add_external_account_description:
      "Conecta una cuenta externa POP3 o IMAP para importar correos.",
    account_info: "Información de la cuenta",
    incoming_mail: "Correo entrante",
    protocol: "Protocolo",
    server_host: "Host del servidor",
    port: "Puerto",
    username: "Nombre de usuario",
    use_tls: "Usar TLS",
    outgoing_mail_smtp: "Correo saliente (SMTP)",
    same_as_incoming: "Igual que el entrante",
    smtp_server_host: "Host del servidor SMTP",
    smtp_username: "Nombre de usuario SMTP",
    smtp_password: "Contraseña SMTP",
    label: "Etiqueta",
    label_name: "Nombre de etiqueta",
    label_color: "Color de etiqueta",
    label_name_placeholder: "ej., Correo de trabajo",
    sync_settings: "Configuración de sincronización",
    sync_frequency: "Frecuencia de sincronización",
    imap_folders: "Carpetas IMAP",
    fetch_folders: "Obtener carpetas",
    msgs: "mens.",
    new: "nuevos",
    showing_folders: "Mostrando {{shown}} de {{total}} carpetas",
    no_folders_found: "No se encontraron carpetas.",
    advanced_settings: "Configuración avanzada",
    tls_method: "Método TLS",
    connection_timeout: "Tiempo de espera de conexión (segundos)",
    import_existing_mail: "Importar correos existentes",
    import_existing_mail_off:
      "Solo se traen los correos que lleguen después de añadir la cuenta.",
    import_existing_mail_on:
      "También se importan los correos que ya están en la cuenta.",
    test_connection: "Probar conexión",
    test_smtp: "Probar SMTP",
    syncing: "Sincronizando...",
    syncing_progress: "Sincronizando ({{processed}}/{{total}})",
    fetching_emails: "Obteniendo correos...",
    sync_failed:
      "La sincronización no se completó. Aster Mail lo vuelve a intentar automáticamente y tu correo está a salvo en ambos lados.",
    not_synced: "No sincronizado",
    sync_failed_detail:
      "La última sincronización a las {{time}} no se completó. Inténtalo de nuevo o revisa la contraseña de tu cuenta.",
    external_accounts: "Cuentas externas",
    external_accounts_description:
      "Conecta cuentas de correo externas para importar y enviar correos desde otros proveedores.",
    add_account: "Añadir cuenta",
    remove_account: "Eliminar cuenta",
    no_external_accounts: "Sin cuentas externas",
    no_external_accounts_description:
      "Conecta una cuenta de correo externa para importar y enviar correos desde otros proveedores",
    external_account_count: "{{count}} cuenta(s) externa(s)",
    external_account_health_summary: "Estado de sincronización",
    external_account_health_ok: "Correctas",
    external_account_health_failing: "Con errores",
    external_account_health_reauth: "Inicio de sesión necesario",
    email_count: "{{count}} correo(s)",
    purge_confirm_message:
      "Esto eliminará permanentemente todos los {{count}} correo(s) importado(s) de {{email}}. Esta acción no se puede deshacer.",
    this_account: "esta cuenta",
    storage_limit_reached: "Límite de almacenamiento alcanzado",
    auto_forward_title: "Reenvío automático",
    forwarding_conditions_newer:
      "Esta regla usa filtros que esta versión de la app no admite. Para cambiar los filtros, recarga o actualiza la app.",
    forwarding_conditions_unreadable:
      "No se pueden leer estas condiciones, así que esta regla no reenvía correo. Edita o elimina la regla.",
    forwarding_unreadable_badge: "No reenvía",
    forwarding_addresses_changed:
      "Esta regla también reenvía a direcciones que no se muestran aquí. Recarga la app y vuelve a editar la regla.",
    forwarding_failed_badge: "Sin entregar",
    forwarding_failed_encryption:
      "Requerir cifrado está activado, pero {{ address }} no tiene clave PGP, así que los mensajes no se reenvían. Desactiva Requerir cifrado en los ajustes de cifrado o añade la clave pública del destinatario.",
    forwarding_failed_generic:
      "El último reenvío a {{ address }} falló: {{ error }}",
    forwarding_failed_count: "Mensajes no reenviados: {{ count }}",
    forwarding_pending_verification: "Verificación pendiente",
    resend_verification_email: "Reenviar correo de verificación",
    forwarding_awaiting_verification:
      "Introduce el código enviado a {{ addresses }} para empezar a reenviar.",
    forwarding_verification_sent:
      "Correo de verificación enviado a {{ address }}. El reenvío empezará cuando se confirme.",
    forwarding_verification_resent:
      "Correo de verificación reenviado a {{ address }}",
    forwarding_confirmed_success:
      "Destino verificado. El reenvío ya está activo.",
    forwarding_confirmed_failed:
      "Ese enlace de verificación no es válido o ha caducado. Envía uno nuevo desde la regla.",
    forwarding_enter_code: "Código de confirmación para {{ address }}",
    forwarding_code_placeholder: "Código de 8 dígitos",
    forwarding_confirm_code: "Confirmar",
    forwarding_resend_code: "Reenviar código",
    forwarding_code_confirmed:
      "{{ address }} está confirmada. El reenvío a esta dirección ya está activo.",
    forwarding_code_invalid:
      "Ese código no es correcto. Revisa el correo de confirmación y vuelve a intentarlo.",
    forwarding_code_expired:
      "Este código ha caducado. Reenvía el correo de confirmación para obtener un código nuevo.",
    forwarding_code_attempts_exhausted:
      "Demasiados códigos incorrectos. Reenvía el correo de confirmación para obtener un código nuevo.",
    forwarding_send_failed:
      "No se pudo enviar el correo de confirmación a {{ address }}. Reenvíalo para volver a intentarlo.",
    forwarding_send_rejected:
      "El servidor de correo de {{ address }} rechazó el correo de confirmación. Revisa la dirección y vuelve a enviarlo.",
    auto_forward_description:
      "Reenvía automáticamente correos entrantes a otras direcciones según condiciones. Los servidores de Aster comprueban los correos entrantes cuando llegan, y las condiciones pueden incluir el texto del mensaje y los detalles de los archivos adjuntos. Esta comprobación no almacena ni registra el contenido de tus correos y no puede leer el contenido de los correos cifrados de extremo a extremo.",
    add_rule: "Añadir regla",
    edit_forwarding_rule: "Editar regla de reenvío",
    create_forwarding_rule: "Crear regla de reenvío",
    no_forwarding_rules: "Sin reglas de reenvío",
    create_rule_description:
      "Crea una regla para reenviar automáticamente tus correos a otras direcciones",
    try_different_search: "Prueba con un término de búsqueda diferente",
    allowlist_title: "Lista de permitidos",
    allowlist_description:
      "Los correos de los remitentes permitidos nunca se marcan como spam.",
    add_to_allowlist: "Añadir a la lista de permitidos",
    entire_domain: "Dominio completo",
    unreadable_entry_title: "Entrada ilegible",
    unreadable_entry_hint:
      "Este dispositivo no puede leer esta entrada. Se sigue aplicando hasta que la elimines.",
    unreadable_entries_notice:
      "Algunas entradas no se pueden leer en este dispositivo, así que no se muestran aquí.",
    external_accounts_limit_reached:
      "Puedes conectar hasta {{count}} cuentas. Para añadir otra, elimina una antes.",
    ext_v2_smtp_verify_failed:
      "El servidor SMTP rechazó el inicio de sesión. Revisa el servidor, el puerto, el nombre de usuario y la contraseña, y vuelve a intentarlo.",
    ext_v2_send_only_credentials_invalid:
      "Algunos datos de envío no son válidos. Revisa cada campo y vuelve a intentarlo.",
    ext_v2_mode_invalid: "Este tipo de cuenta no es compatible.",
    ext_v2_mode_unavailable:
      "Este tipo de cuenta no está disponible para tu cuenta.",
    ext_v2_from_not_verified:
      "Solo puedes enviar desde esta cuenta con su dirección verificada.",
    ext_v2_account_paused_send:
      "Esta cuenta está en pausa, así que no puedes enviar desde ella. Para reanudarla, mejora tu plan o elimina otra cuenta.",
    ext_v2_account_changed:
      "Esta cuenta cambió mientras la editabas. Vuelve a cargar la página e inténtalo de nuevo.",
    ext_v2_test_throttled:
      "Demasiadas pruebas de conexión. Espera unos minutos y vuelve a intentarlo.",
    ext_v2_send_only_limit_reached:
      "Alcanzaste el límite de cuentas solo de envío de tu plan.",
    ext_v2_sync_limit_reached:
      "Alcanzaste el límite de cuentas sincronizadas de tu plan.",
    ext_v2_protocol_tooltip_smtp:
      "Envía a través del servidor SMTP de la cuenta",
    ext_v2_send_only_badge: "Solo envío",
    ext_v2_send_only_tooltip:
      "Aster Mail envía desde esta dirección, pero no descarga su correo.",
    ext_v2_plan_paused_badge: "En pausa",
    ext_v2_plan_paused_tooltip:
      "Esta cuenta supera el límite de tu plan, así que está en pausa. Para reanudarla, mejora tu plan.",
    ext_v2_sync_limit_footer:
      "Alcanzaste el límite de cuentas sincronizadas. Aún puedes añadir cuentas solo de envío.",
    ext_v2_send_only_limit_footer:
      "Alcanzaste el límite de cuentas solo de envío. Aún puedes añadir cuentas sincronizadas.",
    ext_v2_mode_chooser_title: "Añadir una cuenta",
    ext_v2_mode_chooser_description:
      "Elige cómo funciona Aster Mail con esta cuenta.",
    ext_v2_mode_sync_title: "Sincronizar correo",
    ext_v2_mode_sync_description:
      "Aster Mail descarga el correo de la cuenta y puede enviar desde ella.",
    ext_v2_mode_send_only_title: "Solo envío",
    ext_v2_mode_send_only_description:
      "Envía desde la dirección a través de su servidor SMTP. Aster Mail nunca descarga su correo.",
    ext_v2_upgrade_badge: "Mejorar",
    ext_v2_send_only_add_title: "Añadir una cuenta solo de envío",
    ext_v2_send_only_edit_title: "Editar cuenta solo de envío",
    ext_v2_send_only_description:
      "Introduce los datos SMTP de tu proveedor de correo. Aster Mail cifra tu contraseña y nunca descarga el correo de esta cuenta.",
    ext_v2_from_address: "Dirección del remitente",
    ext_v2_from_name: "Nombre visible",
    ext_v2_send_only_verify_note:
      "Al guardar, Aster Mail inicia sesión en el servidor SMTP para verificar estos datos.",
    ext_v2_send_only_verifying: "Verificando...",
    ext_v2_field_host_invalid: "Introduce un nombre de servidor SMTP válido.",
    ext_v2_field_port_invalid: "Usa el puerto 465, 587 o 2525.",
    ext_v2_field_username_invalid: "Introduce un nombre de usuario válido.",
    ext_v2_field_password_invalid: "Introduce una contraseña válida.",
    ext_v2_field_from_address_invalid:
      "Introduce una dirección de correo válida.",
    ext_v2_field_from_name_invalid:
      "El nombre visible debe caber en una línea y tener 128 caracteres como máximo.",
    ext_v2_usage_send_only_accounts: "Cuentas solo de envío",
    ext_v2_oauth_limit_reason:
      "Alcanzaste el límite de cuentas externas de tu plan.",
    ext_v2_upgrade_send_only_note:
      "Mejora tu plan para añadir más cuentas solo de envío.",
    ext_v2_plan_free_import: "1, solo importación",
    ext_v2_plan_tip_external_accounts:
      "Trae a Aster Mail el correo de tus otras cuentas mediante IMAP o POP3. Con el plan Free, Aster Mail importa el correo de una cuenta en un solo sentido.",
    ext_v2_plan_f_send_only_accounts: "Cuentas solo de envío",
    ext_v2_plan_tip_send_only_accounts:
      "Envía desde otra dirección a través de su servidor SMTP. Aster Mail nunca descarga el correo de estas cuentas.",
    ext_v2_plan_f_two_way_sync: "Sincronización bidireccional",
    ext_v2_plan_tip_two_way_sync:
      "Cuando lees, destacas, mueves o eliminas correo en Aster Mail, el mismo cambio se aplica en la otra cuenta.",
    ext_v2_plan_f_instant_sync: "Sincronización instantánea",
    ext_v2_plan_tip_instant_sync:
      "El correo nuevo de tus otras cuentas llega en cuanto se entrega, no según un horario.",
    ext_v2_plan_f_source_cleanup: "Eliminar en el origen",
    ext_v2_plan_tip_source_cleanup:
      "Cuando el correo ya está seguro en Aster Mail, se eliminan las copias antiguas de la otra cuenta.",
    ext_v2_plan_f_catch_all_send: "Enviar desde cualquier dirección catch-all",
    ext_v2_plan_tip_catch_all_send:
      "Envía y responde desde cualquier dirección de un dominio personalizado con catch-all activado.",
    ext_v2_plan_f_custom_domain_primary:
      "Dominio personalizado como dirección principal",
    ext_v2_plan_tip_custom_domain_primary:
      "Convierte una dirección de tu propio dominio en la dirección principal de tu cuenta.",
    ext_v2_plan_feat_external_accounts:
      "{{value}} cuentas externas con sincronización bidireccional",
    ext_v2_plan_desc_external_accounts:
      "Sincronización bidireccional, entrega instantánea y limpieza del correo antiguo en el origen",
    ext_v2_plan_synced_accounts_suffix:
      "cuentas externas con sincronización bidireccional",
    ext_v2_rule_field_source: "Recibido a través de",
    ext_v2_rule_source_aster: "Dirección de Aster",
    ext_v2_notify_sources_title: "Orígenes",
    ext_v2_notify_sources_description:
      "Elige qué orígenes te notifican sobre el correo nuevo.",
    ext_v2_notify_source_all: "Todo el correo nuevo",
    ext_v2_notify_source_none: "Ninguno",
    ext_v2_notify_source_save_failed:
      "No se guardó el ajuste de notificaciones. Inténtalo de nuevo.",
    ext_v2_source_removed: "Origen eliminado",
    ext_v2_source_device: "Importación del dispositivo",
    ext_v2_source_forwarding: "Correo reenviado",
    ext_v2_protocol_tooltip_oauth:
      "Conectada al iniciar sesión con tu proveedor. Aster Mail nunca ve tu contraseña.",
    ext_v2_all_limits_footer:
      "Has alcanzado el límite de cuentas sincronizadas y solo de envío. Para añadir otra, elimina una o mejora tu plan.",
    ext_v2_usage_synced_accounts: "Cuentas sincronizadas",
    ext_v2_usage_over_limit_note:
      "Las cuentas que superan el límite de tu plan están en pausa. Para reanudarlas, mejora tu plan o elimina una cuenta.",
    ext_v2_label_description:
      "Aster Mail añade esta etiqueta al correo de esta cuenta.",
    ext_v2_folders_inbox_note:
      "La bandeja de entrada siempre se sincroniza. Elige cualquier otra carpeta que quieras sincronizar.",
    ext_v2_tls_description: "Cifra la conexión con el servidor.",
    ext_v2_smtp_same_description:
      "Inicia sesión en el servidor de salida con el usuario y la contraseña del correo entrante.",
    ext_v2_folders_selected: "{{selected}} de {{total}} seleccionadas",
    ext_v2_sync_frequency_description:
      "Con qué frecuencia Aster Mail busca correo nuevo en esta cuenta.",
    ext_v2_advanced_description:
      "Método de cifrado y tiempo de espera de la conexión.",
    ext_v2_tls_method_description: "Cómo se cifra la conexión con el servidor.",
    ext_v2_timeout_description:
      "Segundos que se espera al servidor antes de que falle la conexión.",
    ext_v2_two_way_needs_imap:
      "La sincronización bidireccional solo funciona con cuentas IMAP y cuentas conectadas mediante inicio de sesión.",
    ext_v2_two_way_unverified:
      "Para activar la sincronización bidireccional, primero prueba la conexión con esta cuenta.",
    ext_v2_two_way_needs_folders:
      "Para activar la sincronización bidireccional, primero elige las carpetas que quieres sincronizar.",
    ext_v2_cleanup_needs_two_way:
      "Para limpiar el correo en el servidor, primero activa la sincronización bidireccional.",
    ext_v2_two_way_title: "Sincronización bidireccional",
    ext_v2_two_way_label: "Enviar los cambios de vuelta a esta cuenta",
    ext_v2_two_way_description:
      "Cuando lees, marcas, mueves o eliminas correo en Aster, el mismo cambio se aplica en {{email}}.",
    ext_v2_two_way_on: "La sincronización bidireccional está activada.",
    ext_v2_two_way_off: "La sincronización bidireccional está desactivada.",
    ext_v2_two_way_confirm_title: "¿Activar la sincronización bidireccional?",
    ext_v2_two_way_confirm_message:
      "Cuando lees, marcas, mueves o eliminas correo en Aster, el mismo cambio se aplica en {{email}}. Los mensajes que eliminas en Aster también se mueven a la papelera en {{email}}.",
    ext_v2_two_way_confirm_action: "Activar",
    ext_v2_two_way_matching:
      "Aster está emparejando el correo existente con {{email}}. {{count}} mensajes emparejados hasta ahora.",
    ext_v2_two_way_pending:
      "{{count}} cambios están pendientes de sincronizar.",
    ext_v2_two_way_failing:
      "{{count}} cambios no llegaron a {{email}}. Aster lo vuelve a intentar automáticamente.",
    ext_v2_two_way_up_to_date: "Todos los cambios están sincronizados.",
    ext_v2_two_way_paused_no_trash:
      "La sincronización bidireccional está en pausa porque Aster no encuentra una carpeta Papelera en {{email}}.",
    ext_v2_cleanup_title: "Limpieza del servidor",
    ext_v2_cleanup_description:
      "Mueve el correo antiguo a la Papelera en {{email}} después de que Aster lo guarde. El correo marcado se queda donde está.",
    ext_v2_cleanup_label: "Mover el correo a la Papelera después de",
    ext_v2_cleanup_never: "Nunca",
    ext_v2_cleanup_days: "{{count}} días",
    ext_v2_cleanup_review_title: "Revisar la primera limpieza",
    ext_v2_cleanup_review_description:
      "Antes de que Aster mueva nada, revisa qué incluye la primera limpieza.",
    ext_v2_cleanup_preview: "Revisar",
    ext_v2_cleanup_summary_count:
      "{{count}} mensajes se moverán a la Papelera en {{email}}.",
    ext_v2_cleanup_summary_none:
      "Todavía no hay mensajes lo bastante antiguos para moverlos. La limpieza se ejecuta cuando los haya.",
    ext_v2_cleanup_summary_oldest: "Mensaje más antiguo: {{date}}",
    ext_v2_cleanup_summary_folders: "Carpetas: {{folders}}",
    ext_v2_cleanup_skipped_flagged:
      "{{count}} mensajes marcados se quedan donde están.",
    ext_v2_cleanup_skipped_no_id:
      "{{count}} mensajes se quedan donde están porque Aster no puede emparejarlos de forma fiable.",
    ext_v2_cleanup_confirm: "Activar limpieza",
    ext_v2_cleanup_active:
      "El correo de más de {{count}} días se mueve a la Papelera en {{email}} después de que Aster lo guarde.",
    ext_v2_cleanup_confirmed: "La limpieza del servidor está activada.",
    ext_v2_cleanup_saved: "Ajuste de limpieza guardado.",
    ext_v2_cleanup_paused_plan:
      "La limpieza está en pausa porque tu plan no la incluye.",
    ext_v2_cleanup_paused_no_trash:
      "La limpieza está en pausa porque Aster no encuentra una carpeta Papelera en {{email}}.",
    ext_v2_cleanup_history: "Historial de limpieza",
    ext_v2_cleanup_history_empty:
      "Todavía no se ha ejecutado ninguna limpieza.",
    ext_v2_cleanup_run_moved: "Se movieron {{moved}} de {{eligible}} mensajes",
    ext_v2_cleanup_run_skipped: "{{count}} omitidos",
    ext_v2_cleanup_run_in_progress: "En curso",
    ext_v2_forwarding_title: "Dirección de reenvío",
    ext_v2_forwarding_description:
      "Recibe correo de {{email}} sin compartir la contraseña de la cuenta. El correo enviado a esta dirección recibe la etiqueta {{label}}.",
    ext_v2_forwarding_step_copy: "Copia la dirección de arriba.",
    ext_v2_forwarding_step_add:
      "En los ajustes de {{email}}, reenvía el correo a esta dirección.",
    ext_v2_forwarding_step_confirm:
      "Si {{email}} envía un mensaje de confirmación, llega a Aster con la etiqueta {{label}}.",
    ext_v2_forwarding_create: "Crear dirección",
    ext_v2_forwarding_created: "Dirección de reenvío creada.",
    ext_v2_forwarding_last_received: "Último mensaje recibido: {{date}}",
    ext_v2_forwarding_never_received: "Todavía no se ha recibido correo",
    ext_v2_forwarding_hidden:
      "Esta dirección no se puede mostrar en este dispositivo. Reemplázala para obtener una nueva.",
    ext_v2_forwarding_replace: "Reemplazar",
    ext_v2_forwarding_replace_title: "¿Reemplazar la dirección de reenvío?",
    ext_v2_forwarding_replace_message:
      "Aster crea una dirección nueva y deja de aceptar correo en la anterior. Después, actualiza el ajuste de reenvío en {{email}}.",
    ext_v2_forwarding_replaced: "Dirección de reenvío reemplazada.",
    ext_v2_forwarding_remove: "Eliminar",
    ext_v2_forwarding_remove_title: "¿Eliminar la dirección de reenvío?",
    ext_v2_forwarding_remove_message:
      "Aster deja de aceptar correo en esta dirección. El correo que ya recibiste se queda en Aster.",
    ext_v2_forwarding_removed: "Dirección de reenvío eliminada.",
    ext_v2_forwarding_limit:
      "Has alcanzado el límite de direcciones de reenvío de tu plan.",
    no_allowed_senders: "Sin remitentes permitidos",
    add_senders_allowlist_hint:
      "Añade remitentes o dominios para que sus correos lleguen siempre a tu bandeja de entrada",
    allowed_senders_count: "{{count}} remitente(s) permitido(s)",
    added_on_date: "Añadido el {{date}}",
    enter_domain_placeholder: "Ingresar dominio (ej., empresa.com)",
    enter_email_placeholder: "Ingresar dirección de correo...",
    remove_count: "Eliminar ({{count}})",
    select_import_source: "Selecciona de dónde provienen tus correos",
    back_to_providers: "← Volver a proveedores",
    drop_files_here: "Suelta los archivos aquí",
    drag_drop_files: "Arrastra y suelta tus archivos aquí",
    supported_import_formats: "Compatible con archivos MBOX, EML, CSV y PST",
    import_file_attachments_note:
      "En los planes de pago, las importaciones de archivos traen tus mensajes con sus archivos adjuntos. En el plan gratuito, traen tus mensajes sin archivos adjuntos.",
    browse_files: "Explorar archivos",
    importing_emails_progress: "Importando correos...",
    emails_of_total: "{{current}} de {{total}} correos",
    cancel_import: "Cancelar importación",
    emails_imported_count: "{{count}} correos importados",
    emails_imported_count_one: "{{count}} correo importado",
    duplicates_skipped: "{{count}} duplicados omitidos",
    duplicates_skipped_one: "{{count}} duplicado omitido",
    import_attachments_filled:
      "Se añadieron los adjuntos a {{count}} mensajes que importaste antes",
    import_attachments_filled_one:
      "Se añadieron los adjuntos a {{count}} mensaje que importaste antes",
    import_attachment_daily_limit:
      "Alcanzaste el límite de hoy para adjuntos importados, así que algunos mensajes llegaron sin ellos. Para añadirlos, importa el mismo archivo de nuevo mañana.",
    import_review_attachments_free:
      "{{count}} mensajes tienen archivos adjuntos. En el plan gratuito, estos mensajes se importan sin sus archivos adjuntos. Para conservarlos, mejora tu plan antes de importar.",
    import_review_attachments_free_one:
      "{{count}} mensaje tiene archivos adjuntos. En el plan gratuito, se importa sin sus archivos adjuntos. Para conservarlos, mejora tu plan antes de importar.",
    import_attachments_skipped_free:
      "{{count}} mensajes llegaron sin sus archivos adjuntos porque las importaciones de archivos en el plan gratuito no los incluyen. Para añadirlos, mejora tu plan e importa los mismos archivos de nuevo. Tus mensajes no se duplican.",
    import_attachments_skipped_free_one:
      "{{count}} mensaje llegó sin sus archivos adjuntos porque las importaciones de archivos en el plan gratuito no los incluyen. Para añadirlos, mejora tu plan e importa los mismos archivos de nuevo. Tus mensajes no se duplican.",
    import_attachments_skipped_retry:
      "{{count}} mensajes llegaron sin sus archivos adjuntos. Para añadirlos, importa los mismos archivos de nuevo más tarde. Tus mensajes no se duplican.",
    import_attachments_skipped_retry_one:
      "{{count}} mensaje llegó sin sus archivos adjuntos. Para añadirlos, importa los mismos archivos de nuevo más tarde. Tus mensajes no se duplican.",
    import_review_ready: "{{count}} correos están listos para importar.",
    import_review_ready_one: "{{count}} correo está listo para importar.",
    import_review_trash_found:
      "{{count}} de ellos estaban en la papelera de tu cuenta anterior. Elige dónde ponerlos.",
    import_review_trash_found_one:
      "{{count}} de ellos estaba en la papelera de tu cuenta anterior. Elige dónde ponerlo.",
    import_review_trash_label: "Mensajes de la papelera",
    import_trash_mode_archive: "Mover al archivo",
    import_trash_mode_archive_hint:
      "Los mantiene fuera de la bandeja de entrada sin eliminarlos.",
    import_trash_mode_trash: "Dejar en la papelera",
    import_trash_mode_trash_hint:
      "Aster elimina de forma permanente los mensajes de la papelera después de 30 días.",
    import_trash_mode_skip: "No importarlos",
    import_trash_mode_skip_hint: "Los deja fuera de esta importación.",
    import_review_spam_note:
      "{{count}} correos de spam van a tu carpeta de spam.",
    import_review_spam_note_one:
      "{{count}} correo de spam va a tu carpeta de spam.",
    import_review_start: "Iniciar importación",
    import_trash_archived:
      "{{count}} correos de tu antigua papelera están en el archivo",
    import_trash_archived_one:
      "{{count}} correo de tu antigua papelera está en el archivo",
    import_trash_kept:
      "{{count}} correos están en la papelera y se eliminan de forma permanente después de 30 días",
    import_trash_kept_one:
      "{{count}} correo está en la papelera y se elimina de forma permanente después de 30 días",
    import_trash_skipped: "{{count}} correos de tu antigua papelera omitidos",
    import_trash_skipped_one: "{{count}} correo de tu antigua papelera omitido",
    import_drafts_chats_skipped: "{{count}} borradores y chats omitidos",
    import_drafts_chats_skipped_one: "{{count}} borrador o chat omitido",
    import_invalid_skipped:
      "{{count}} mensajes sin remitente ni contenido omitidos",
    import_invalid_skipped_one:
      "{{count}} mensaje sin remitente ni contenido omitido",
    import_too_large_skipped:
      "{{count}} correos superan el límite de {{limit}} MB y no se importaron",
    import_too_large_skipped_one:
      "{{count}} correo supera el límite de {{limit}} MB y no se importó",
    import_folder_hint:
      "¿No encuentras algunos correos? Revisa las carpetas de Spam y Enviados - los correos importados pueden estar ordenados allí.",
    n_failed_count: "{{count}} fallidos",
    import_failure_read_failed: "{{count}} no se pudieron leer del archivo",
    import_failure_prepare_failed:
      "{{count}} no se pudieron preparar para importar",
    import_failure_server_rejected:
      "{{count}} no fueron aceptados por el servidor",
    import_failure_upload_failed:
      "{{count}} no se pudieron subir. Revisa tu conexión.",
    import_reason_too_large: "Demasiado grande para importar",
    import_reason_unreadable_encoding:
      "No se pudo leer la codificación del texto",
    import_reason_missing_sender: "Sin dirección del remitente",
    import_reason_empty_message: "Sin asunto, cuerpo ni archivos adjuntos",
    import_reason_unsupported_file: "No es un archivo de correo",
    import_reason_unrecognized_format: "Formato de archivo no reconocido",
    import_reason_no_messages: "No se encontraron mensajes en el archivo",
    import_reason_parse_failed: "No se pudo leer como correo",
    import_reason_read_failed: "No se pudo abrir el archivo",
    import_reason_duplicate: "Ya está en tu buzón",
    import_reason_draft_skipped: "Borrador o chat, no importado",
    import_reason_trash_skipped: "En la papelera, no importado",
    import_reason_encryption_failed: "No se pudo cifrar",
    import_reason_upload_failed: "Error al subir",
    import_reason_server_rejected: "Rechazado por el servidor",
    import_reason_unconfirmed:
      "Subida no confirmada. Vuelve a importar el archivo.",
    import_reason_storage_full: "Tu almacenamiento está lleno",
    import_reason_cancelled: "Importación cancelada",
    import_skipped_list_title: "No importados ({{count}})",
    import_download_report: "Descargar lista",
    import_report_file: "Archivo",
    import_report_message: "Mensaje",
    import_report_reason: "Motivo",
    import_report_message_number: "Mensaje {{number}}",
    import_retry_failed: "Reintentar los fallidos",
    import_folders_skipped:
      "No se pudo crear {{count}} carpeta, así que sus mensajes están en tu bandeja de entrada.",
    import_folders_skipped_one:
      "No se pudo crear {{count}} carpeta, así que sus mensajes están en tu bandeja de entrada.",
    import_folders_skipped_other:
      "No se pudieron crear {{count}} carpetas, así que sus mensajes están en tu bandeja de entrada.",
    import_folders_skipped_plural:
      "No se pudieron crear {{count}} carpetas, así que sus mensajes están en tu bandeja de entrada.",
    import_labels_created: "{{count}} etiquetas creadas",
    import_labels_created_one: "{{count}} etiqueta creada",
    import_labels_skipped:
      "No se pudieron crear {{count}} etiquetas, así que sus mensajes se importan sin ellas.",
    import_labels_skipped_one:
      "No se pudo crear {{count}} etiqueta, así que sus mensajes se importan sin ella.",
    storage_quota_reached:
      "Tu almacenamiento está lleno. Para hacer sitio para más importaciones, mejora tu plan o elimina algunos correos.",
    no_emails_in_file:
      "No se encontraron correos en los archivos seleccionados. Asegúrate de que cada archivo esté en un formato compatible (MBOX, EML, CSV o PST).",
    import_failed:
      "La importación no terminó. Inténtalo de nuevo. Tus datos actuales no han cambiado.",
    failed_to_parse_file:
      "No se pudo leer este archivo. Prueba con otro archivo.",
    plan_storage_value: "{{value}} de almacenamiento",
    plan_aliases_count: "{{count}} alias",
    plan_domains_count: "{{count}} dominio(s)",
    forwarding_rules_count: "{{count}} regla(s) de reenvío",
    keeps_copy: "Conserva copia",
    vacation_reply_title: "Respuesta automática",
    vacation_reply_description:
      "Configura una respuesta automática para los correos entrantes cuando estés ausente. Solo usa los metadatos de remitente y destinatario, y no accede al contenido del correo.",
    vacation_reply_subject: "Asunto",
    vacation_reply_body: "Mensaje",
    vacation_reply_start_date: "Fecha de inicio",
    vacation_reply_end_date: "Fecha de fin",
    vacation_reply_external_only: "Solo responder a remitentes externos",
    vacation_reply_enabled: "Respuesta automática activa",
    vacation_reply_disabled: "Respuesta automática pausada",
    vacation_reply_save: "Guardar",
    vacation_reply_delete: "Eliminar",
    vacation_reply_delete_title: "¿Eliminar la respuesta de vacaciones?",
    vacation_reply_delete_message:
      "Se eliminan tu respuesta de vacaciones y su programación.",
    delete_forwarding_rule_title: "¿Eliminar la regla de reenvío?",
    delete_forwarding_rule_message:
      "El correo que coincide con esta regla deja de reenviarse.",
    vacation_reply_empty: "No hay respuesta automática configurada",
    vacation_reply_saved: "Respuesta automática guardada",
    vacation_reply_deleted: "Respuesta automática eliminada",
    vacation_reply_toggled_on: "Respuesta automática activada",
    vacation_reply_toggled_off: "Respuesta automática desactivada",
    blocked_senders_title: "Remitentes bloqueados",
    blocked_senders_description:
      "Los correos de remitentes bloqueados se filtran automáticamente de tu bandeja de entrada.",
    no_blocked_senders: "Sin remitentes bloqueados",
    block_senders_hint:
      "Bloquea remitentes desde el menú de perfil para filtrar sus correos de tu bandeja de entrada",
    blocked_senders_count: "{{count}} remitente(s) bloqueado(s)",
    blocked_date: "Bloqueado {{date}}",
    block_dialog_title_sender: "¿Bloquear a {{sender}}?",
    block_dialog_title_domain: "¿Bloquear {{domain}}?",
    block_mode_block: "Bloquear por completo",
    block_mode_block_description:
      "Los mensajes de este remitente no se entregan. No aparecen en ninguna carpeta, ni siquiera en Spam.",
    block_mode_spam: "Enviar a Spam",
    block_mode_spam_description:
      "Los mensajes de este remitente van a tu carpeta Spam.",
    block_move_existing:
      "Mover también a la Papelera los mensajes existentes de este remitente",
    block_move_existing_count:
      "Mover también a la Papelera {{count}} mensajes existentes de este remitente",
    block_move_existing_count_one:
      "Mover también a la Papelera {{count}} mensaje existente de este remitente",
    block_restore_hint_days:
      "Puedes restaurarlos desde la Papelera durante {{count}} días.",
    block_restore_hint_days_one:
      "Puedes restaurarlos desde la Papelera durante {{count}} día.",
    block_restore_hint: "Puedes restaurarlos desde la Papelera.",
    block_also_report: "Denunciar también como spam",
    blocked_senders_mode_description:
      "El correo de los remitentes y dominios bloqueados no se te entrega o va a Spam, según la opción que elijas para cada uno. Bloquear un dominio también bloquea sus subdominios.",
    block_default_mode: "Opción predeterminada para nuevos bloqueos",
    blocked_mode_block_label: "Bloqueado por completo",
    blocked_mode_spam_label: "Enviado a Spam",
    block_mode_label: "Opción de bloqueo",
    unblock_new_mail_only: "Desbloquear solo afecta al correo nuevo.",
    block_moved_to_trash: "{{count}} mensajes movidos a la Papelera",
    block_moved_to_trash_one: "{{count}} mensaje movido a la Papelera",
    block_move_partial:
      "Algunos mensajes existentes no se pudieron mover a la Papelera. Inténtalo de nuevo más tarde.",
    block_system_sender_refused:
      "No puedes bloquear los mensajes del sistema de Aster.",
    block_mode_updated: "Opción de bloqueo actualizada",
    snooze_description:
      "Pospón las suscripciones no deseadas. Aster filtra automáticamente los remitentes pospuestos de tu bandeja de entrada.",
    active_count: "Activos ({{count}})",
    snoozed_count: "Pospuestos ({{count}})",
    snooze_count: "Posponer ({{count}})",
    scan_inbox: "Escanear bandeja",
    scanning_progress: "Escaneando ({{processed}}/{{total}})",
    no_snoozed_senders: "Sin remitentes pospuestos",
    no_subscriptions_detected: "No se detectaron suscripciones",
    delete_selected_subscriptions: "Eliminar ({{count}})",
    delete_subscriptions_title: "¿Eliminar {{count}} suscripciones?",
    delete_subscriptions_title_one: "¿Eliminar {{count}} suscripción?",
    delete_subscriptions_body:
      "No puedes restaurar las entradas eliminadas. Si un remitente vuelve a escribirte, aparecerá de nuevo en esta lista.",
    bulk_unsubscribe_pages_note:
      "Los remitentes que usan un sitio web aparecen a continuación para que puedas terminar uno por uno.",
    bulk_unsubscribe_position: "{{current}} de {{total}}",
    bulk_unsubscribe_pages_title: "Termina en cada sitio web",
    bulk_unsubscribe_pages_body:
      "Estos remitentes no aceptan solicitudes automáticas. Abre la página, cancela la suscripción allí y luego márcalo como hecho.",
    bulk_unsubscribe_mark_done: "Marcar como hecho",
    bulk_unsubscribe_summary_title: "Resultados de la baja",
    bulk_unsubscribe_summary_automatic: "Bajas automáticas",
    bulk_unsubscribe_summary_website: "Bajas en el sitio web",
    bulk_unsubscribe_summary_skipped: "Omitidos",
    bulk_unsubscribe_summary_failed: "No se pudo cancelar",
    bulk_unsubscribe_summary_note:
      "Los remitentes que omitiste o que no se pudieron cancelar siguen en tu lista Activas.",
    subscriptions_deleted: "Se eliminaron {{count}} suscripciones",
    subscriptions_deleted_one: "Se eliminó {{count}} suscripción",
    delete_subscriptions_failed:
      "No se pudieron eliminar las suscripciones seleccionadas. Inténtalo de nuevo.",
    snoozed_appear_here: "Los remitentes que pospongas aparecen aquí",
    scan_inbox_description:
      "Para detectar boletines y correos de marketing, haz clic en Escanear bandeja",
    emails_count: "{{count}} correos",
    newsletter: "Boletín",
    social: "Redes sociales",
    transactional: "Transaccional",
    other: "Otro",
    email_signature_title: "Firma de correo",
    email_signature_description:
      "Crea y gestiona tus firmas de correo. Todas las firmas están cifradas de extremo a extremo.",
    signature_mode: "Modo de firma",
    signature_off: "Desactivada",
    signature_auto: "Automática",
    signature_manual: "Manual",
    signature_off_description: "No se añaden firmas a tus correos.",
    signature_auto_description:
      "Tu firma predeterminada se añade automáticamente a los correos nuevos.",
    signature_manual_description:
      "Puedes insertar una firma manualmente al redactar un correo.",
    your_signatures: "Tus firmas ({{count}})",
    add_signature: "Añadir firma",
    signature_name: "Nombre de firma",
    signature_name_placeholder: "ej., Trabajo, Personal, Formal",
    signature_content: "Contenido de la firma",
    signature_content_placeholder:
      "Saludos cordiales,\nTu nombre\ntu@correo.com",
    signature_name_required: "Escribe un nombre para esta firma.",
    signature_content_required: "Añade contenido para esta firma.",
    signature_image_too_large:
      "Esta imagen es demasiado grande para tu firma. Elige una imagen más pequeña.",
    signature_too_large:
      "Tu firma es demasiado grande para guardarla. Quita una imagen o acorta el texto.",
    signature_image_invalid:
      "Solo se pueden añadir imágenes PNG, JPEG, GIF y WebP.",
    signature_image_failed:
      "No se pudo añadir esa imagen. Prueba con otro archivo.",
    signature_divider_limit:
      "Una firma puede incluir hasta {{count}} separadores.",
    plain_text_hint: "Solo texto plano. Usa saltos de línea para dar formato.",
    update_signature: "Actualizar firma",
    create_signature: "Crear firma",
    no_signatures_yet: "Aún no hay firmas",
    no_signatures_description:
      "Crea tu primera firma para personalizar tus correos.",
    default_badge: "Predeterminada",
    signature_placement: "Ubicación de la firma",
    signature_placement_description:
      "Elige dónde aparece tu firma en las respuestas",
    below_quoted_text: "Debajo del texto citado",
    below_quoted_description: "La firma aparece después del mensaje citado",
    above_quoted_text: "Encima del texto citado",
    above_quoted_description: "La firma aparece antes del mensaje citado",
    signature_other_addresses: "Todas las demás direcciones",
    signature_used_for_other: "Se usa para todas las demás direcciones",
    signature_used_by: "La usa {{addresses}}",
    signature_used_by_name: "La usa {{name}}",
    signature_not_used: "No se usa automáticamente",
    signature_default_help: "Para cambiar esto, actívalo en otra firma",
    signature_primary_address: "Dirección principal",
    signature_address_off: "Desactivada",
    signature_moves_from: "Se moverá aquí desde {{name}} al guardar",
    signature_duplicate: "Duplicar",
    signature_copy_name: "{{name}} (copia)",
    signature_stays_in_list: "Su firma sigue en tu lista.",
    signatures_stay_with_addresses: "Las firmas siguen en las mismas direcciones de correo.",
    address_change_effect_alias_body_keeps_signatures: "Se eliminan las reglas, los reenvíos y los alias inversos que configuraste para este alias. Los mensajes enviados a esa dirección siguen llegando, ahora como tu dirección principal.",
    signature_alias: "Aplicar a",
    signature_placement_inherit: "Usar ajuste global",
    signature_alias_conflict_error:
      "Otra firma ya usa este alias. Elige otro alias.",
    email_templates_title: "Plantillas de correo",
    email_templates_description:
      "Crea y gestiona plantillas de correo reutilizables. Todas las plantillas están cifradas de extremo a extremo.",
    your_templates: "Tus plantillas ({{count}})",
    add_template: "Añadir plantilla",
    template_name: "Nombre de plantilla",
    template_name_placeholder: "ej., Solicitud de reunión",
    category: "Categoría",
    category_placeholder: "ej., Trabajo, Personal",
    template_content: "Contenido de la plantilla",
    template_content_placeholder:
      "Hola [Nombre],\n\nMe gustaría programar una reunión...\n\nSaludos cordiales",
    placeholders_hint:
      "Usa marcadores de posición como [Nombre] y [Fecha] para personalizar cada correo.",
    update_template: "Actualizar plantilla",
    create_template: "Crear plantilla",
    no_templates_yet: "Aún no hay plantillas",
    no_templates_description:
      "Crea tu primera plantilla para agilizar la redacción de correos.",
    spam_filtering_title: "Filtrado de spam",
    spam_filtering_description: "Configura cómo se detecta y gestiona el spam.",
    spam_sensitivity: "Sensibilidad del spam",
    auto_delete_spam_after: "Eliminar spam automáticamente después de",
    auto_delete_trash_after: "Eliminar la papelera automáticamente después de",
    auto_delete_trash_description:
      "Los mensajes se eliminan permanentemente cuando pasa este periodo desde que los mueves a la Papelera.",
    spam_delete_hint:
      "Los correos de spam más antiguos que esto se eliminarán permanentemente",
    save_changes: "Guardar cambios",
    spam_low: "Bajo",
    spam_low_description: "Solo el spam obvio se filtra",
    spam_medium: "Medio",
    spam_medium_description: "Filtrado equilibrado",
    spam_high: "Alto",
    spam_high_description:
      "Filtrado agresivo, puede capturar algunos correos legítimos",
    retention_7_days: "7 días",
    retention_14_days: "14 días",
    retention_30_days: "30 días",
    retention_60_days: "60 días",
    retention_90_days: "90 días",
    retention_days_count: "{{ days }} días",
    retention_180_days: "180 días",
    retention_365_days: "365 días",
    retention_never: "Nunca (conservar siempre)",
    import_emails_title: "Importar correos",
    import_add_another: "Añadir otra cuenta",
    import_choose_source: "Elige un origen",
    import_emails_description:
      "Trae tus correos de Gmail, Outlook u otros servicios de correo. Los archivos que subes se cifran en tu dispositivo, y el correo de una cuenta conectada lo cifran los servidores de Aster antes de guardarlo.",
    import_emails_button: "Importar correos",
    recent_imports: "Importaciones recientes",
    status_pending: "Pendiente",
    status_in_progress: "En progreso",
    status_completed: "Completado",
    status_failed: "Falló",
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
    status_cancelled: "Cancelado",
    status_interrupted: "Interrumpida",
    import_interrupted_hint:
      "Para añadir el resto, vuelve a importar el mismo archivo. Aster Mail omite los mensajes que ya están en tu buzón.",
    import_interrupted_error:
      "Esta importación se detuvo antes de terminar. Para añadir el resto, vuelve a importar el mismo archivo. Aster Mail omite los mensajes que ya están en tu buzón.",
    just_now: "Ahora mismo",
    source_import: "Importación de {{source}}",
    imported_skipped: "{{imported}} importados{{skipped}}",
    export_import_settings_title: "Exportar e importar configuración",
    export_import_settings_description:
      "Haz una copia de seguridad de tu configuración o transfiérela a otra cuenta",
    export_settings: "Exportar configuración",
    import_settings_button: "Importar configuración",
    invalid_settings_format:
      "Este archivo no coincide con el formato de configuración esperado. Prueba con otra exportación. Tu configuración actual no ha cambiado.",
    settings_imported: "Configuración importada",
    rule_name_optional: "Nombre de regla (opcional)",
    rule_name_placeholder: "ej., Correos de trabajo, Respaldo de boletines...",
    conditions: "Condiciones",
    value_placeholder: "Valor...",
    add_condition: "Añadir condición",
    and_logic_hint:
      "Múltiples condiciones usan lógica AND, todas deben coincidir",
    forward_to: "Reenviar a",
    email_address_input_placeholder: "Ingresa dirección de correo...",
    add_another_address: "Añadir otra dirección",
    keep_copy_inbox: "Conservar una copia en mi bandeja",
    save_rule: "Guardar regla",
    all_emails_option: "Todos los correos",
    from_option: "De",
    to_option: "Para",
    subject_option: "Asunto",
    contains_option: "contiene",
    equals_option: "es igual a",
    starts_with_option: "empieza con",
    ends_with_option: "termina con",
    matches_regex_option: "coincide con regex",
    account_diagnostics: "Diagnóstico de cuenta",
    connection_status: "Estado de conexión",
    imap_label: "IMAP",
    smtp_label: "SMTP",
    last_checked: "Última comprobación: {{time}}",
    error_details: "Detalles del error",
    consecutive_failures: "{{count}} fallos seguidos",
    server_capabilities: "Capacidades del servidor",
    tls_information: "Información TLS",
    run_health_check: "Ejecutar comprobación de estado",
    connection_failed:
      "No se pudo conectar. Revisa tu configuración e inténtalo de nuevo.",
    removed_forwarding_rule: 'Regla de reenvío "{{ name }}" eliminada',
    removed_forwarding_rules_count: "{{ count }} reglas de reenvío eliminadas",
    removed_forwarding_rules_count_one:
      "{{ count }} regla de reenvío eliminada",
    customize_toolbar: "Personalizar barra de herramientas",
    customize_toolbar_description:
      "Elige qué acciones aparecen en la barra de herramientas inferior.",
    toolbar_dots_hint:
      "El menú de tres puntos siempre aparece con todas las opciones.",
    toolbar_section_quick_actions: "Acciones rápidas",
    toolbar_section_organize: "Organizar",
    haptic_feedback_title: "Retroalimentación háptica",
    haptic_feedback_label: "Vibrar en acciones importantes",
    swipe_actions: "Acciones de deslizar",
    swipe_left: "Deslizar a la izquierda",
    swipe_right: "Deslizar a la derecha",
    swipe_none: "Ninguno",
    swipe_toggle_read: "Marcar como leído o no leído",
    swipe_actions_description:
      "Elige qué ocurre al deslizar un correo a la izquierda o a la derecha.",
    badges_title: "Insignias",
    badges_description: "Muestra las insignias que has ganado.",
    badges_description_full:
      "Las insignias obtenidas en tu cuenta se muestran en tu perfil y opcionalmente en correos.",
    no_encryption_key: "Sin clave de cifrado",
    encryption_key_load_failed:
      "No se pudo cargar tu clave de cifrado. Comprueba tu conexión e inténtalo de nuevo.",
    encryption_banner_title: "Solo usted puede desbloquear sus claves privadas",
    encryption_banner_you: "Tú",
    encryption_banner_recipient: "Destinatario",
    storage_format_title: "Formato de almacenamiento",
    storage_format_aster_server: "Servidor Aster",
    storage_format_decentralized_ipfs: "IPFS privado",
    storage_format_ipfs_confirm_title: "Cambiar a almacenamiento IPFS",
    choose_notification_events: "Elige qué eventos activan las notificaciones",
    quiet_hours_schedule: "Horario",
    conversation_grouping: "Agrupar conversaciones",
    conversation_grouping_confirm_title:
      "¿Desactivar el agrupamiento de conversaciones?",
    show_message_size: "Mostrar tamaño del mensaje",
    relative_dates: "Fechas relativas",
    relative_dates_description:
      "Muestra Hoy y Ayer en los mensajes recientes en lugar de la fecha",
    info_relative_dates_title: "Fechas relativas",
    info_relative_dates_description:
      "Cuando esta opción está activada, los mensajes de hoy y de ayer aparecen como Hoy y Ayer. Desactívala para mostrar siempre la fecha y la hora en que se envió o recibió un mensaje, en la lista de mensajes, en el mensaje y al imprimirlo.",
    emoji_skin_tone: "Tono de piel de emoji",
    emoji_skin_tone_description:
      "Tono de piel para los emoji de personas y manos en reacciones y en el selector de emoji",
    info_emoji_skin_tone_title: "Tono de piel de emoji",
    info_emoji_skin_tone_description:
      "Elige el tono de piel para los emoji de personas y manos. Tu elección se aplica al selector de emoji y a las reacciones que envías, y se sincroniza con todos tus dispositivos. Los emoji sin tonos de piel no cambian.",
    compose_from_selected_alias: "Redactar desde el alias seleccionado",
    compose_from_selected_alias_description:
      "Los mensajes nuevos usan como remitente el alias que tienes abierto en la barra lateral",
    info_compose_from_selected_alias_title:
      "Redactar desde el alias seleccionado",
    info_compose_from_selected_alias_description:
      "Cuando esta opción está activada, un mensaje nuevo que empiezas con un alias abierto en la barra lateral se envía desde ese alias. Las respuestas, los reenvíos y los borradores conservan su remitente, y puedes cambiar la dirección De antes de enviar.",
    show_alias_indicators: "Mostrar indicadores de alias",
    show_alias_indicators_description:
      "Marca los mensajes que llegaron a través de uno de tus alias",
    auto_save_recipients: "Guardar destinatarios recientes automáticamente",
    disable_recent_recipients_title: "¿Desactivar destinatarios recientes?",
    disable_and_clear: "Desactivar y borrar datos",
    default_email_app: "Aplicación de correo predeterminada",
    change_plan: "Cambiar plan",
    change_plan_description:
      "Mejora o reduce tu suscripción a través del portal de facturación",
    checkout_welcome:
      "Te damos la bienvenida a Aster. Tu suscripción está activa.",
    grace_period_remaining:
      "Tienes {{days}} días para actualizar tu método de pago antes de que tu plan pase a Gratis.",
    update_payment_method: "Actualizar método de pago",
    payment_past_due_pay_body:
      "Paga la factura pendiente para conservar {{plan}}. Puedes pagar con cualquier tarjeta y tu correo no se ve afectado.",
    payment_past_due_pay_body_days:
      "Paga la factura pendiente en un plazo de {{days}} días para conservar {{plan}}. Después, tu plan pasa a Free. Puedes pagar con cualquier tarjeta y tu correo no se ve afectado.",
    currency: "Moneda",
    select_currency: "Seleccionar moneda",
    switch_to_yearly: "Cambiar a anual",
    switch_to_monthly: "Cambiar a mensual",
    switch_billing_confirm: "Cambiar ciclo de facturación",
    billing_switched: "Ciclo de facturación cambiado",
    failed_switch_billing:
      "No se pudo cambiar tu ciclo de facturación. Inténtalo de nuevo. Tu ciclo actual sigue activo.",
    current_billing_interval: "Facturado {{interval}}",
    switching_billing: "Cambiando...",
    billing_banner_title: "Consigue más con Aster",
    billing_banner_cta: "Explorar opciones",
    storage_addons: "Almacenamiento adicional",
    per_month_short: "/mes",
    add_storage: "Añadir almacenamiento",
    popular: "Populares",
    best_value: "Mejor valor",
    purchase_addon: "Comprar complemento",
    addon_purchased: "Complemento de almacenamiento comprado.",
    cancel_addon: "Cancelar",
    addon_cancelled: "Complemento de almacenamiento cancelado.",
    active_addons: "Tus complementos activos",
    no_active_addons: "Sin complementos de almacenamiento activos.",
    confirm_cancel_addon: "Cancelar complemento de almacenamiento",
    addon_purchase_failed:
      "No se pudo iniciar la compra del complemento. Inténtalo de nuevo. Tu facturación no ha cambiado.",
    addon_cancel_failed:
      "No se pudo cancelar tu complemento de almacenamiento. Inténtalo de nuevo. El complemento sigue activo.",
    addon_purchase_success: "Redirigiendo al pago...",
    addon_checkout_opened: "Completa tu compra en la nueva pestaña.",
    plan_recommended: "Recomendado",
    plan_top_tier_title: "Tienes el plan más alto",
    plan_top_tier_note:
      "{{plan}} incluye el mayor almacenamiento de todos los planes. Si necesitas más espacio, puedes añadir almacenamiento adicional.",
    plan_add_storage_link: "Añadir más almacenamiento",
    plan_current_title: "Tienes {{plan}}",
    plan_current_note:
      "Has usado el {{percent}}% de tu almacenamiento, así que te queda espacio de sobra.",
    plan_storage_tight_note:
      "Has usado el {{percent}}% de tu almacenamiento. {{plan}} te da más espacio.",
    per_year_short: "/año",
    save_yearly: "Ahorra {{amount}}",
    plan_most_popular: "Más popular",
    plan_billed_monthly: "Facturación mensual",
    billing_monthly: "Mensual",
    billing_yearly: "Anual",
    subscribe: "Suscribirse",
    free_plan_includes: "3 aliases \\u00b7 1 custom domain",
    upgrade_for_more:
      "Mejora tu plan para tener más almacenamiento, alias y funciones",
    free_upgrade_title: "Consigue más con {{plan}}",
    free_upgrade_price_note: "Los planes empiezan en {{price}} al mes.",
    upgrade_for_more_short: "Mejora para tener más",
    plans_coming_soon: "Las suscripciones a planes llegarán pronto.",
    plan_f_storage: "{{value}} de almacenamiento cifrado",
    plan_f_attachments: "Hasta {{value}} de adjuntos",
    plan_f_aliases: "{{value}} alias de correo",
    plan_f_domains: "{{value}} dominios personalizados",
    plan_f_send_limit: "{{value}} correos diarios",
    plan_f_templates: "{{value}} plantillas de correo",
    plan_f_read_receipts: "Acuses de recibo",
    plan_tip_attachments:
      "El tamaño total de los archivos adjuntos de un mensaje. Cada archivo puede ocupar hasta 50 MB.",
    plan_tip_signed_in_accounts:
      "Cuántas cuentas de Aster puedes tener con sesión iniciada en el mismo dispositivo a la vez. Cada cuenta mantiene su propia suscripción; al cambiar entre ellas se pedirá la contraseña de esa cuenta.",
    plan_tip_send_limit:
      "Cuenta las direcciones de fuera de Aster y se reinicia cada día a las 00:00 UTC. Las cuentas nuevas empiezan más abajo y llegan al límite completo durante la primera semana.",
    plan_tip_ghost_aliases:
      "Envía correos desde una dirección aleatoria para que los destinatarios nunca puedan rastrearla hasta tu identidad real.",
    plan_tip_smart_folders:
      "Organiza los correos en carpetas de forma automática según las reglas que definas.",
    plan_tip_folder_lock:
      "Bloquea carpetas sensibles tras una contraseña independiente para añadir una capa extra de seguridad.",
    plan_tip_sender_pinning:
      "Vincula un alias a remitentes concretos: solo ellos podrán escribirte a través de él.",
    plan_tip_alias_rules:
      "Bloquea o envía a la papelera los correos de cada alias según el remitente o el asunto.",
    plan_tip_reverse_alias:
      "Responde a cualquier correo sin revelar tu dirección real.",
    plan_tip_alias_directory:
      "El correo enviado a cualquiercosa.clave@{{domain}} crea un alias nuevo automáticamente.",
    plan_tip_instant_alias_delete:
      "Elimina alias y haz que los alias fantasma caduquen de inmediato. Supernova se salta la espera de 30 días.",
    plan_tip_zero_knowledge:
      "No podemos leer su correo almacenado, ni siquiera bajo obligación legal. Sus claves se cifran con su contraseña antes de almacenarse, así que nunca las vemos sin cifrar.",
    plan_tip_tracker_protection:
      "Los píxeles de rastreo invisibles se eliminan antes de que los correos lleguen a tu bandeja de entrada.",
    plan_tip_key_rotation:
      "Rota tus claves de cifrado automáticamente a intervalos regulares para una seguridad mayor.",
    plan_tip_imap_smtp:
      "Conecta Apple Mail, Thunderbird, Outlook o cualquier cliente IMAP. Funciona con la app complementaria Aster Bridge en tu dispositivo.",
    plan_tip_external_accounts:
      "Vincula y sincroniza correos de proveedores externos como Gmail u Outlook directamente en Aster por IMAP o POP3.",
    plan_tip_carddav:
      "Sincroniza tus contactos con Contactos en macOS e iOS, DAVx5 en Android o cualquier cliente CardDAV. Funciona con la app complementaria Aster Bridge en tu dispositivo.",
    plan_tip_alias_avatars:
      "Pon fotos de perfil únicas para cada alias y dirección de dominio personalizado.",
    plan_f_custom_themes: "Temas personalizados",
    plan_f_smart_folders: "Carpetas inteligentes",
    plan_f_imap_smtp: "Acceso IMAP y SMTP",
    plan_f_imap_smtp_bridge:
      "Acceso desde tu app de correo (IMAP y SMTP) mediante Aster Bridge",
    plan_f_bridge_hint:
      "Funciona a través de la app complementaria Aster Bridge en tu dispositivo.",
    plan_f_external_accounts: "Cuentas externas (IMAP & POP3)",
    plan_f_signed_in_accounts: "Cuentas conectadas",
    plan_f_caldav: "Sincronización del calendario entre tus dispositivos",
    plan_f_encrypted_exports: "Exportaciones cifradas",
    plan_f_hardware_keys: "Llaves de seguridad de hardware",
    plan_f_api_access: "Acceso API",
    plan_f_support_email: "Soporte por correo",
    plan_f_support_priority: "Soporte prioritario",
    plan_f_support_dedicated: "Soporte en vivo dedicado",
    plan_f_ghost_aliases: "{{value}} alias fantasma/mes",
    plan_f_signatures: "{{value}} firmas HTML",
    plan_f_unlimited_folders: "Carpetas y etiquetas ilimitadas",
    plan_f_unlimited_filters: "Filtros personalizados ilimitados",
    plan_f_vacation_reply: "Respuesta automática de vacaciones",
    plan_f_catch_all: "Dirección de correo catch-all",
    plan_f_auto_forwarding: "Reenvío automático",
    plan_f_subscription_manager: "Gestor de suscripciones",
    plan_f_carddav_import: "Importación de contactos CardDAV",
    plan_f_contact_merge: "Asistente de combinación de contactos",
    plan_f_encrypted_export: "Exportación cifrada",
    plan_f_password_folders: "Carpetas protegidas con contraseña",
    plan_f_custom_key_rotation:
      "Intervalos de rotación de claves personalizados",
    plan_f_multi_accounts: "{{value}} multicuentas",
    feature_linked_accounts: "Cuentas vinculadas",
    plan_f_receipt_tracking: "Seguimiento de recibos y envíos",
    plan_f_early_access: "Acceso anticipado a nuevas funciones",
    plan_f_unlimited_contacts: "Contactos ilimitados",
    plan_f_unlimited_snoozed: "Correos pospuestos ilimitados",
    plan_f_unlimited_scheduled: "Envíos programados ilimitados",
    plan_f_auto_delete_spam: "Auto-eliminar spam y papelera",
    plan_f_quiet_hours: "Horas de silencio",
    storage_approaching_title: "El almacenamiento se está llenando.",
    storage_approaching_description:
      "Has usado más del 75% de tu almacenamiento. Para no quedarte sin espacio, elimina algunos correos antiguos o mejora tu plan.",
    storage_warning_title: "Te queda poco almacenamiento.",
    storage_warning_description:
      "Has usado más del 90% de tu almacenamiento. Para seguir recibiendo correo, elimina algunos correos o mejora tu plan.",
    storage_overview_description:
      "Consulta qué ocupa tu espacio y elimina lo que no necesites.",
    storage_promo_title: "Ahorra en almacenamiento adicional",
    storage_promo_body:
      "Obtén un {{percent}} % de descuento en tus primeros {{months}} meses de almacenamiento adicional.",
    storage_promo_body_singular:
      "Obtén un {{percent}} % de descuento en tu primer mes de almacenamiento adicional.",
    storage_promo_note:
      "El descuento se aplica solo a tu primer complemento de almacenamiento.",
    storage_select_option_first:
      "Para comprar más almacenamiento, selecciona primero una opción.",
    storage_promo_cta: "Ver complementos",
    storage_used_of_total: "{{used}} de {{total}} en uso",
    storage_hero_title: "Aster storage",
    inbox_footer_legal: "Legal",
    inbox_footer_terms: "Términos",
    inbox_footer_privacy: "Privacidad",
    inbox_footer_other_device_activity:
      "Última actividad en otro dispositivo: {{time}}",
    inbox_footer_only_this_device:
      "Solo este dispositivo tiene la sesión iniciada",
    storage_nudge_almost_title: "El almacenamiento está casi lleno",
    storage_nudge_critical_title: "Te queda muy poco almacenamiento",
    storage_nudge_full_title: "Tu almacenamiento está lleno",
    storage_nudge_offer: "Consigue {{size}} más por {{price}} al mes",
    storage_nudge_offer_generic:
      "Mejora tu plan para conseguir más almacenamiento",
    storage_nudge_body:
      "Cuando tu almacenamiento se llene, no podrás enviar ni importar correo.",
    storage_nudge_full_body:
      "No puedes enviar ni importar correo hasta que liberes espacio. Tu correo actual está a salvo.",
    storage_nudge_free_up: "Liberar espacio",
    storage_nudge_get_storage: "Conseguir almacenamiento",
    storage_free_space:
      "{{size}} libres, {{percent}} de tu almacenamiento en uso",
    storage_breakdown_title: "Qué ocupa tu almacenamiento",
    storage_breakdown_empty: "Todavía no hay nada en tu almacenamiento.",
    storage_col_category: "Categoría",
    storage_col_items: "Elementos",
    storage_items_count: "{{count}} elementos",
    storage_items_count_one: "{{count}} elemento",
    storage_col_size: "Tamaño",
    storage_col_share: "Porcentaje",
    storage_capacity_title: "Capacidad",
    storage_included_with_plan: "Incluido en tu plan",
    storage_from_addons: "De complementos",
    storage_family_allocation: "Tu asignación familiar",
    storage_member_allocation_title: "Reparto de almacenamiento familiar",
    storage_manage_family: "Administrar familia",
    storage_unassigned: "{{size}} sin asignar",
    storage_family_plan_shared: "Tu plan incluye {{size}}, compartidos con toda tu familia.",
    storage_total_capacity: "Capacidad total",
    storage_available: "Disponible",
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
    storage_cleanup_done: "Almacenamiento liberado",
    storage_cleanup_failed: "No se pudo liberar espacio. Inténtalo de nuevo.",
    storage_cleanup_confirm:
      "Esto elimina permanentemente {{count}} elementos y libera {{size}}. No se puede deshacer.",
    storage_locked_title: "Tu almacenamiento está lleno.",
    storage_locked_description:
      "El correo nuevo está en pausa hasta que liberes espacio. Para volver a recibir correo, elimina algunos correos o mejora tu plan. Tu correo existente está a salvo.",
    storage_locked_bounce_warning:
      "El correo entrante se rechazará en {{days}} días si no liberas espacio. Para seguir recibiendo correo, elimina algunos correos o mejora tu plan.",
    storage_full:
      "Tu almacenamiento está lleno. Para hacer hueco, mejora tu plan o quita algunos correos.",
    plan_limit_reached:
      "Has alcanzado el límite de tu plan actual. Mejora tu plan o elimina algunos elementos para hacer espacio.",
    upgrade_to_unlock: "Mejora para tener más",
    usage_overview: "Resumen de uso",
    usage_aliases: "Alias de correo",
    usage_domains: "Dominios personalizados",
    usage_templates: "Plantillas de correo",
    usage_signatures: "Firmas",
    usage_ghost_aliases: "Alias fantasma este mes",
    usage_storage: "Almacenamiento",
    usage_linked_accounts: "Cuentas con sesión iniciada",
    upgrade_linked_accounts_note:
      "Tus cuentas no se ven afectadas. Este límite es el número de cuentas que este dispositivo mantiene con la sesión iniciada al mismo tiempo.",
    upgrade_linked_accounts_link: "Descubre cómo funcionan varias cuentas",
    usage_of: "{{current}} de {{limit}}",
    usage_unlimited: "Ilimitado",
    usage_at_limit: "En el límite",
    usage_loading: "Cargando datos de uso...",
    promo_code: "Código promocional",
    promo_code_placeholder: "Ingresar código promocional",
    apply_promo: "Aplicar",
    promo_applied: "Código promocional aplicado",
    promo_invalid:
      "Este código promocional no es válido. Comprueba el código e inténtalo de nuevo.",
    promo_expired: "Este código promocional ya no está activo.",
    promo_already_used: "Ya has usado este código promocional en tu cuenta.",
    promo_discount_percent: "{{value}}% de descuento",
    promo_discount_fixed: "${{value}} de descuento",
    promo_validating: "Validando...",
    promo_applying: "Aplicando...",
    promo_apply: "Aplicar",
    checkout_title: "Completa tu compra",
    checkout_term_title: "Duración de la suscripción",
    checkout_term_save: "Ahorra {{amount}}",
    checkout_term_per_month: "{{amount}}/mes",
    checkout_term_crypto_only: "Solo cripto",
    billing_onion_card_notice:
      "Para pagar con tarjeta, inicia sesión en app.astermail.org. En esta dirección se paga con criptomonedas.",
    checkout_card_term_unavailable:
      "El plazo de 2 años está disponible si pagas con cripto.",
    checkout_term_total: "{{amount}} en total",
    checkout_method_description: "Elige cómo quieres pagar.",
    checkout_method_card_note:
      "Se renueva automáticamente hasta que lo canceles.",
    checkout_method_crypto_note:
      "Paga una vez por la duración que elijas. Nada se renueva automáticamente.",
    checkout_method_title: "Método de pago",
    checkout_description: "Ingresa tus datos de pago para suscribirte.",
    autorenew_notice:
      "Tu suscripción se renueva automáticamente por {amount} hasta que la canceles. Para evitar el próximo cobro, cancélala en Ajustes antes de la fecha de renovación.",
    autorenew_notice_short:
      "Tu plan se renueva automáticamente cuando pagas con tarjeta. Para evitar el próximo cobro, cancélalo en Ajustes antes de la fecha de renovación.",
    payment_complete: "Pago completado",
    payment_success: "Pago realizado",
    payment_failed:
      "No se pudo cobrar con tu método de pago. Inténtalo de nuevo o actualiza tu método de pago en Ajustes > Facturación.",
    payment_activation_pending:
      "Tu pago se realizó, pero tu plan aún no está activo. Actualiza la página en unos momentos. Si sigue inactivo, ponte en contacto con el equipo de soporte.",
    payment_details: "Detalles de pago",
    processing_payment: "Procesando pago...",
    subscribe_now: "Suscribirse ahora",
    stripe_secure_notice:
      "Asegurado por Stripe. Tu información de pago está cifrada.",
    preparing_checkout: "Preparando el pago...",
    stripe_not_configured: "El sistema de pago no está configurado.",
    try_again: "Intentar de nuevo",
    view_all_features: "Ver todas las funciones",
    plan_everything_in: "Todo lo de {{plan}} y, además",
    compare_features_show: "Comparar funciones por plan",
    compare_features_hide: "Ocultar comparación",
    plan_compare_included: "Incluido",
    plan_compare_not_included: "No incluido",
    compare_plans: "Comparar todos los planes",
    feature: "Característica",
    manage_payment_methods: "Gestionar métodos de pago",
    payment_methods_title: "Métodos de pago",
    payment_methods_description: "Gestiona tus métodos de pago guardados",
    add_payment_method: "Añadir método de pago",
    default_card: "Predeterminado",
    card_expires: "Vence",
    adding_card: "Añadiendo...",
    card_added: "Método de pago añadido",
    payment_retry_succeeded:
      "Tu pago se realizó correctamente. Tu plan sigue activo.",
    payment_retry_failed:
      "Tu banco rechazó la tarjeta. Prueba con otro método de pago.",
    card_removed: "Método de pago eliminado",
    default_updated: "Método de pago predeterminado actualizado",
    payment_settled:
      "Método de pago predeterminado actualizado. Tu saldo pendiente está pagado.",
    payment_still_due:
      "Tu tarjeta está guardada, pero tu saldo pendiente no se ha pagado. Prueba con otra tarjeta para mantener tu plan.",
    no_payment_methods: "No hay métodos de pago guardados",
    save_card: "Guardar tarjeta",
    cancel_reason_title: "Antes de irte",
    cancel_reason_description:
      "¿Qué te hizo decidir cancelar? Es opcional y nos ayuda a mejorar.",
    cancel_reason_too_expensive: "Demasiado caro",
    cancel_reason_not_using: "No lo uso lo suficiente",
    cancel_reason_missing_feature: "Falta una función que necesito",
    cancel_reason_switched_provider: "Cambié a otro proveedor",
    cancel_reason_bugs: "Demasiados errores o problemas",
    cancel_reason_privacy_trust: "Dudas sobre privacidad o confianza",
    cancel_reason_just_testing: "Solo lo estaba probando",
    cancel_reason_other: "Otro motivo",
    cancel_reason_delivery_problems: "Problemas con la entrega de correos",
    cancel_reason_payment_issue: "Problemas con el pago o la facturación",
    cancel_reason_no_auto_renew: "No quiero la renovación automática",
    cancel_reason_duplicate_account: "Tengo otra cuenta de Aster",
    cancel_reason_placeholder_delivery_problems:
      "¿Qué mensajes no se enviaron o no llegaron?",
    cancel_reason_placeholder_payment_issue: "¿Qué falló con el pago?",
    cancel_reason_placeholder_no_auto_renew: "¿Cómo preferirías pagar?",
    cancel_reason_placeholder_duplicate_account:
      "¿Por qué te quedas con la otra cuenta?",
    cancel_reason_text_placeholder: "¿Quieres añadir algo? (opcional)",
    cancel_reason_placeholder_too_expensive:
      "¿Qué precio te habría parecido justo?",
    cancel_reason_placeholder_not_using:
      "¿Qué habría hecho que formara parte de tu rutina?",
    cancel_reason_placeholder_missing_feature: "¿Qué función necesitas?",
    cancel_reason_placeholder_switched_provider:
      "¿A qué servicio te has pasado y qué te convenció?",
    cancel_reason_placeholder_bugs: "¿Qué problema te ha afectado más?",
    cancel_reason_placeholder_privacy_trust: "¿Qué te generó esa preocupación?",
    cancel_reason_placeholder_just_testing: "¿Qué querías averiguar?",
    cancel_reason_placeholder_other: "¿Qué te ha llevado a cancelar?",
    cancel_not_cancellable:
      "Esta suscripción no se puede cancelar en la app. Contacta con el equipo de soporte para cancelarla.",
    cancel_failed:
      "Tu plan no se ha cancelado. Tu facturación no ha cambiado, así que puedes volver a intentarlo.",
    cancel_reason_continue: "Continuar",
    cancel_impact_title: "Qué cambia si cancelas",
    cancel_impact_description:
      "Tu plan sigue activo hasta el {{date}}. Después de eso:",
    cancel_impact_description_nodate:
      "Cuando termine tu periodo de facturación actual:",
    cancel_impact_loading: "Comprobando qué cambia en tu cuenta...",
    cancel_impact_unavailable:
      "No se pudieron cargar los detalles. Puedes cancelar igualmente.",
    cancel_impact_storage: "El almacenamiento baja de {{current}} a {{after}}.",
    cancel_impact_storage_over:
      "Estás usando {{used}}, por encima de ese límite. Mientras lo superes, el correo entrante se rechaza, y tras 7 días se rechaza de forma permanente.",
    cancel_impact_aliases:
      "{{count}} alias dejan de recibir correo {{days}} días después.",
    cancel_impact_aliases_one:
      "{{count}} alias deja de recibir correo {{days}} días después.",
    cancel_impact_domains: "{{count}} dominios propios quedan suspendidos.",
    cancel_impact_domains_one: "{{count}} dominio propio queda suspendido.",
    cancel_impact_catch_all: "Se desactiva la dirección catch-all.",
    cancel_impact_templates: "{{count}} plantillas de correo se desactivan.",
    cancel_impact_templates_one: "{{count}} plantilla de correo se desactiva.",
    cancel_impact_signatures: "{{count}} firmas se desactivan.",
    cancel_impact_signatures_one: "{{count}} firma se desactiva.",
    cancel_impact_family:
      "{{count}} miembros de la familia pasan a un periodo de gracia de {{days}} días.",
    cancel_impact_family_one:
      "{{count}} miembro de la familia pasa a un periodo de gracia de {{days}} días.",
    cancel_impact_family_addresses:
      "Se liberan {{count}} direcciones familiares reservadas.",
    cancel_impact_family_addresses_one:
      "Se libera {{count}} dirección familiar reservada.",
    cancel_impact_features: "{{count}} funciones de pago se desactivan.",
    cancel_impact_features_one: "{{count}} función de pago se desactiva.",
    cancel_impact_reactivate_hint:
      "No se elimina nada. Al volver a suscribirte se restaura lo desactivado, dentro de los límites de tu nuevo plan.",
    cancel_impact_continue: "Continuar con la cancelación",
    cancel_offer_yearly_title: "Paga al año",
    cancel_offer_yearly_description:
      "Puedes conservar tu plan y pagar menos con la facturación anual.",
    cancel_offer_both_title: "Formas de pagar menos",
    cancel_offer_both_description:
      "Puedes pagar tu plan actual al año o cambiar a un plan más barato y conservar tu cuenta.",
    cancel_offer_yearly_body:
      "Conserva {{plan}} por {{price}} al mes con facturación anual. Ahorras {{amount}} al año frente a la facturación mensual.",
    cancel_offer_yearly_heading: "{{plan}}, facturación anual",
    cancel_offer_per_month: "al mes",
    cancel_offer_yearly_billed:
      "Se cobran {{total}} una vez al año. Ahorras {{amount}} frente a la facturación mensual.",
    cancel_offer_downgrade_detail:
      "Tu correo, alias y ajustes se quedan como están.",
    cancel_offer_save_badge: "Ahorra {{amount}}",
    cancel_offer_title: "Un plan más pequeño",
    cancel_offer_description:
      "Puedes cambiar a un plan más barato y conservar tu cuenta.",
    cancel_offer_body:
      "{{plan}} cuesta {{price}} al mes. Tu correo, tus alias y tus ajustes se mantienen.",
    cancel_offer_switch: "Cambiar a {{plan}}",
    cancel_offer_hint:
      "Todo lo que supere los límites del plan más pequeño se desactiva igual que al cancelar.",
    cancel_offer_continue: "Continuar con la cancelación",
    cancel_now: "Cancelar suscripción",
    cancel_see_options: "Ver opciones para mantener mi plan",
    public_cancel_title: "Cancelar tu plan",
    public_cancel_description:
      "Para cancelar un plan sin iniciar sesión, introduce la dirección de la cuenta. Recibirás un correo con un enlace de confirmación.",
    public_cancel_address_label: "Dirección de Aster Mail",
    public_cancel_submit: "Enviar enlace de cancelación",
    public_cancel_done_title: "Revisa tu bandeja de entrada",
    public_cancel_done_body:
      "Si esta dirección tiene un plan que se puede cancelar aquí, se envía un enlace de confirmación a su bandeja de entrada y a su correo de recuperación. Abre el enlace en 24 horas para terminar la cancelación.",
    public_cancel_store_note:
      "Si te suscribiste a través de Google Play o la App Store, cancela en los ajustes de suscripción de esa tienda.",
    public_cancel_invalid: "Introduce una dirección válida.",
    public_cancel_error: "No se pudo enviar tu solicitud. Inténtalo de nuevo.",
    public_cancel_rate_limited: "Demasiadas solicitudes. Inténtalo más tarde.",
    public_cancel_sign_in: "Iniciar sesión",
    public_cancel_reason_label: "Motivo de la cancelación (opcional)",
    public_cancel_confirm_title: "Confirma la cancelación",
    public_cancel_ends_on: "Tu plan {{plan}} termina el {{date}}.",
    public_cancel_ends_period:
      "Tu plan {{plan}} termina al final del periodo de facturación actual.",
    public_cancel_confirm_note:
      "Conservas todas las funciones hasta entonces y no se te volverá a cobrar.",
    public_cancel_confirm_button: "Cancelar mi plan",
    public_cancel_keep: "Mantener mi plan",
    public_cancel_alternatives:
      "Para pausar tu plan o cambiar a un precio menor, inicia sesión y abre Facturación.",
    public_cancel_confirmed_title: "Tu plan está cancelado",
    public_cancel_confirmed_note:
      "Te enviamos una confirmación a tu bandeja de entrada. Para conservar tu plan, inicia sesión, abre Facturación y haz clic en Reactivar.",
    public_cancel_already_title: "Este plan ya está cancelado",
    public_cancel_link_invalid_title: "Este enlace ya no funciona",
    public_cancel_link_invalid_body:
      "Los enlaces de cancelación funcionan una vez y caducan a las 24 horas. Para obtener uno nuevo, introduce tu dirección otra vez.",
    public_cancel_request_again: "Obtener un enlace nuevo",
    pause_offer_title: "Pausa tu plan en su lugar",
    pause_offer_description:
      "Tómate un descanso de hasta 3 meses sin perder nada.",
    pause_offer_body:
      "Mantienes {{plan}} hasta el {{date}}. Mientras tu plan está en pausa, no se te cobra, tu cuenta usa los límites del plan gratuito y tus direcciones siguen recibiendo correo. No se elimina nada.",
    pause_offer_length_label: "Duración de la pausa",
    pause_length_1: "1 mes",
    pause_length_2: "2 meses",
    pause_length_3: "3 meses",
    pause_offer_resume_on:
      "La facturación se reanuda automáticamente el {{date}}.",
    pause_offer_action: "Pausar en su lugar",
    pause_offer_scheduled_toast:
      "Tu pausa está programada. La facturación se reanuda el {{date}}.",
    pause_offer_failed: "No se pudo pausar tu plan. Inténtalo de nuevo.",
    save_offer_title: "Un precio más bajo",
    save_offer_description:
      "Puedes mantener tu plan y pagar menos durante un tiempo.",
    save_offer_body:
      "Mantén {{plan}} con un {{percent}} % de descuento en los próximos {{count}} pagos mensuales. Tu correo, tus direcciones y tu configuración se quedan como están.",
    save_offer_body_one:
      "Mantén {{plan}} con un {{percent}} % de descuento en tu próximo pago mensual. Tu correo, tus direcciones y tu configuración se quedan como están.",
    save_offer_action: "Mantener mi plan con un {{percent}} % de descuento",
    save_offer_hint:
      "Cuando termine el descuento, tu plan se renueva a su precio normal. Esta oferta está disponible una vez por cuenta.",
    save_offer_applied_toast:
      "Tu descuento está activo. Pagas un {{percent}} % menos en los próximos {{count}} pagos mensuales.",
    save_offer_applied_toast_one:
      "Tu descuento está activo. Pagas un {{percent}} % menos en tu próximo pago mensual.",
    save_offer_failed: "No se pudo aplicar el descuento. Inténtalo de nuevo.",
    pause_cancel_note:
      "Tu plan está en pausa, así que la cancelación se aplica de inmediato y la facturación no se reanuda.",
    pause_scheduled_title: "Pausa programada",
    pause_scheduled_body:
      "Tu plan se pausa el {{start}} y la facturación se reanuda el {{end}}. Hasta entonces, no cambia nada.",
    pause_active_title: "En pausa hasta el {{date}}",
    pause_active_body:
      "No se te cobra mientras tu plan está en pausa y tu cuenta usa los límites del plan gratuito. Tu correo, tus direcciones y tus ajustes se mantienen igual.",
    pause_resume_action: "Reanudar",
    pause_cancel_scheduled_action: "Cancelar pausa",
    pause_resumed_toast: "Tu plan vuelve a estar activo.",
    pause_schedule_cleared_toast:
      "Tu pausa se canceló y tu plan se renueva con normalidad.",
    pause_resume_failed: "No se pudo reanudar tu plan. Inténtalo de nuevo.",
    cancel_final_title: "Confirmar cancelación",
    cancel_final_description:
      "Tu plan {{plan}} se cancelará y finaliza el {{date}}. Mantienes el acceso completo hasta entonces.",
    cancel_final_description_nodate:
      "Tu plan {{plan}} se cancelará al final del periodo de facturación actual. Mantienes el acceso completo hasta entonces.",
    cancel_final_confirm: "Cancelar mi plan",
    cancel_confirm_title: "Cancelar suscripción",
    cancel_enter_password:
      "Ingresa tu contraseña para confirmar la cancelación:",
    cancel_password_placeholder: "Ingresa tu contraseña",
    cancel_confirm_button: "Cancelar suscripción",
    cancel_password_required:
      "Introduce tu contraseña para confirmar que quieres cancelar.",
    credits: "Créditos",
    credit_balance: "Saldo de créditos",
    use_credits_for_renewals: "Usar créditos para renovaciones",
    credits_toggle_updated: "Configuración de créditos actualizada",
    credits_toggle_failed:
      "No se pudo guardar este ajuste. Inténtalo de nuevo. El valor anterior sigue activo.",
    credits_earn_first: "Gana créditos para activar esto",
    recent_transactions: "Transacciones recientes",
    view_all_transactions: "Ver todo",
    no_credits_yet:
      "Aún no tienes créditos. Gana créditos con referidos o tarjetas de regalo.",
    credit_type_referral_reward: "Referido",
    credit_type_referral_commission: "Comisión",
    credit_type_admin_grant: "Bonificación",
    credit_type_promo: "Promoción",
    credit_type_renewal_deduction: "Renovación",
    credit_type_reversal: "Reversión",
    credit_type_purchase: "Compra",
    top_up_credits: "Recargar",
    checkout_abandon_confirm: "Cancelar el pago",
    checkout_abandon_keep: "Seguir pagando",
    checkout_abandon_message:
      "Tu factura se cancela y no se cobra nada. Puedes empezar de nuevo cuando quieras.",
    checkout_abandon_title: "¿Cancelar este pago?",
    checkout_add_promo: "Añadir un código promocional",
    checkout_amount_due: "Importe a pagar",
    checkout_offer_switch_term:
      "Cambia a {{term}} para obtener un {{percent}} % de descuento",
    checkout_offer_switch_crypto:
      "Paga con cripto para obtener un {{percent}} % de descuento",
    checkout_offer_switch_card:
      "Paga con tarjeta para obtener un {{percent}} % de descuento",
    checkout_offer_renewal:
      "{{offer_price}} al mes durante {{months}} meses y después {{price}} al mes",
    checkout_card_details: "Datos de la tarjeta",
    checkout_full_features_title: "Funciones de {{plan}}",
    checkout_leave_warning:
      "Tienes un pago en curso. Si sales ahora, tu pago no se completará.",
    checkout_pay_amount: "Pagar {{amount}}",
    checkout_review_title: "Revisar y pagar",
    checkout_what_you_get: "Qué incluye",
    credits_method_card_note:
      "Los créditos se añaden en cuanto se aprueba el pago.",
    credits_method_crypto_note:
      "Paga una vez en cripto. Los créditos se añaden cuando el pago se confirma en la cadena.",
    offer_modal_action: "Aprovechar esta oferta",
    offer_modal_badge: "{{percent}} % de descuento",
    new_domain_title: "Te damos la bienvenida a aster.me",
    new_domain_keep_title: "Tu dirección sigue funcionando",
    new_domain_move_title: "Cámbiate a aster.me gratis",
    new_domain_move_action: "Cambiar tu dirección",
    new_domain_cx_title: "aster.cx sigue siendo tuyo",
    new_domain_terms_title: "Términos de servicio actualizados",
    new_domain_terms_action: "Leer los términos",
    new_domain_support_title: "Apoya el cambio",
    offer_modal_dismiss: "Ahora no",
    new_domain_intro:
      "aster.me es el nuevo dominio principal de Aster Mail. Puedes iniciar sesión en mail.aster.me o en app.astermail.org y ver el mismo buzón.",
    new_domain_keep_body:
      "Nada cambia para {{address}}. Puedes seguir usándola para enviar y recibir correo, y no necesitas avisar a tus contactos ni actualizar tus cuentas.",
    new_domain_move_body:
      "Tu nombre está reservado para ti. Puedes cambiar tu dirección principal a {{address}} una vez, con cualquier plan, y conservar la anterior.",
    new_domain_move_body_any:
      "Puedes cambiar tu dirección principal a un nombre disponible en aster.me una vez, con cualquier plan, y conservar la anterior.",
    new_domain_cx_body:
      "Tu cuenta conserva el uso completo de aster.cx. En las cuentas nuevas, los alias de aster.cx requieren un plan de pago.",
    new_domain_terms_body:
      "Actualizamos nuestros Términos de servicio junto con nuestro nuevo sitio web. Los términos actualizados abarcan todos los productos y dominios de Aster, incluido aster.me.",
    new_domain_support_body:
      "Aster invirtió {{amount}} en este dominio. Si quieres apoyar a Aster, elige un plan de pago.",
    new_domain_support_paid:
      "Aster invirtió {{amount}} en este dominio. Tu plan de pago apoya este trabajo. Gracias.",
    offer_modal_fine_print:
      "El código {{code}} se aplica al pagar. Un uso por cuenta.",
    offer_modal_first_year_note:
      "Facturación anual. Pagas {{first}} por tu primer año. Cuando termine el descuento, tu plan se renueva por {{price}} al año hasta que lo canceles.",
    offer_modal_price_note: "El descuento se aplica al pagar.",
    offer_modal_subtitle: "Pasa a {{plan}} a un precio más bajo.",
    offer_modal_title: "Ahorra un {{percent}} % en tu plan",
    offer_upgrade_description: "Elige un plan para usar tu descuento.",
    offer_upgrade_title: "Tu oferta te está esperando",
    plan_cat_advanced_aliases: "Alias avanzados",
    plan_cat_contacts: "Contactos",
    plan_cat_general: "General",
    plan_cat_mail: "Correo",
    plan_cat_security: "Seguridad",
    plan_cat_subscriptions: "Suscripciones",
    plan_cat_support: "Soporte",
    plan_cat_vanguard: "Vanguard",
    plan_f_alias_bulk: "Acciones masivas con alias",
    plan_f_alias_csv: "Exportación de alias en CSV",
    plan_f_alias_import: "Importación de alias",
    plan_f_alias_no_cooldown: "Sin espera entre alias",
    plan_f_alias_pin: "Alias fijados",
    plan_f_alias_transfer: "Transferencia de alias",
    plan_f_allowlist: "Lista de remitentes permitidos",
    plan_f_biometric: "Desbloqueo biométrico",
    plan_f_blocked_senders: "Remitentes bloqueados",
    plan_f_contact_import: "Importación de contactos",
    plan_f_contact_sync: "Sincronización de contactos (CardDAV)",
    plan_f_contacts: "Contactos cifrados",
    plan_f_cross_platform: "Apps para web, escritorio, Android e iOS",
    plan_f_custom_categories:
      "Categorías personalizadas de la bandeja de entrada",
    plan_f_email_export: "Exportación de correo",
    plan_f_email_import: "Importación de correo",
    plan_f_expiration: "Correos que caducan",
    plan_f_folder_auto_clean: "Limpieza automática de carpetas",
    plan_f_folders: "Carpetas y etiquetas",
    plan_f_sort_folders: "Ordenar carpetas de la A a la Z",
    plan_f_key_management: "Gestión de claves",
    plan_f_link_warnings: "Avisos de enlaces sospechosos",
    plan_f_one_click_unsub: "Baja con un clic",
    plan_f_password_emails: "Correos protegidos con contraseña",
    plan_f_pgp: "Cifrado PGP",
    plan_f_phishing: "Protección contra phishing",
    plan_f_quick_alias_reply: "Respuesta rápida desde alias",
    plan_f_scheduled_send: "Envío programado",
    plan_f_snooze: "Posponer correos",
    plan_f_sub_categories: "Categorías de suscripciones",
    plan_f_sub_scanner: "Escáner de suscripciones",
    plan_f_vanguard_app_lock: "Bloqueo de la app",
    plan_f_vanguard_lockdown_mode: "Modo de aislamiento",
    plan_f_wkd: "Directorio de claves web",
    plan_tip_alias_bulk: "Activa, desactiva o elimina muchos alias a la vez.",
    plan_tip_alias_csv:
      "Exporta todos tus alias, con sus reglas y su estado, en un archivo CSV.",
    plan_tip_alias_import:
      "Trae tus alias desde otro proveedor en un solo paso.",
    plan_tip_alias_no_cooldown:
      "Crea alias uno tras otro sin esperar entre ellos.",
    plan_tip_alias_pin:
      "Mantén los alias que más usas al principio de la lista.",
    plan_tip_alias_transfer:
      "Mueve un alias a otra cuenta de Aster que sea tuya.",
    plan_tip_allowlist:
      "Deja pasar a remitentes concretos aunque un filtro los detendría.",
    plan_tip_contact_sync:
      "Sincroniza tus contactos con Contactos en macOS y iOS, DAVx5 en Android o cualquier cliente CardDAV. Requiere la app complementaria Aster Bridge en tu dispositivo.",
    plan_tip_custom_categories:
      "Crea tus propias pestañas en la bandeja de entrada y decide qué llega a cada una.",
    plan_tip_email_export:
      "Descarga tu correo en un archivo estándar que puedes abrir en cualquier sitio.",
    plan_tip_email_import:
      "Trae tu correo desde otro proveedor por IMAP, con las carpetas intactas.",
    plan_tip_expiration:
      "Fija una fecha a partir de la cual el correo se elimina de la vista del destinatario.",
    plan_tip_extra_alias_domains:
      "Crea alias en más dominios de Aster, no solo en astermail.org.",
    plan_tip_extra_alias_domains_new_domain:
      "Crea alias en más dominios de Aster, no solo en aster.me y astermail.org.",
    plan_tip_folder_auto_clean:
      "Elimina lo más antiguo que la edad que fijes, carpeta por carpeta.",
    plan_tip_sub_scanner:
      "Encuentra cada boletín y servicio al que te suscribiste y date de baja desde un solo lugar.",
    plan_tip_vanguard_app_lock:
      "Pide el código del dispositivo o la biometría cada vez que abres Aster.",
    plan_tip_vanguard_lockdown_mode:
      "Bloquea el contenido remoto, los enlaces externos y los remitentes nuevos hasta que lo desactives.",
    plan_tip_wkd:
      "Publica tu clave pública en tu propio dominio para que cualquiera la encuentre y te escriba cifrado.",
    stripe_secure_short: "Protegido por Stripe",
    upgrade_external_accounts_note:
      "Mejora tu plan para conectar más cuentas externas.",
    usage_external_accounts: "Cuentas externas",
    top_up_credits_description:
      "Añade saldo a tu cuenta. El saldo se aplica automáticamente a las renovaciones del plan.",
    credit_packages_loading: "Cargando paquetes...",
    credit_packages_failed: "No se pudieron cargar los paquetes de créditos.",
    credit_package_bonus: "+{{ bonus }} de bonificación",
    credit_package_total: "{{ total }} en total",
    buy_credits: "Comprar saldo",
    buy_credits_crypto: "Pagar con criptomonedas",
    buying_credits: "Redirigiendo...",
    credit_purchase_error: "No se pudo iniciar el pago. Inténtalo de nuevo.",
    credit_pay_card: "Tarjeta",
    credit_pay_crypto: "Criptomonedas",
    credits_added_to_account: "El saldo se ha añadido a tu cuenta.",
    in_credits: "de saldo",
    credit_transactions: "Transacciones de créditos",
    referral_program: "Programa de referidos",
    your_referral_link: "Tu enlace de referido",
    copy_link: "Copiar enlace",
    link_copied: "Enlace copiado al portapapeles",
    total_referrals: "Total de referidos",
    pending_referrals: "Pendientes",
    completed_referrals: "Completados",
    credits_earned: "Créditos ganados",
    referral_not_eligible:
      "Los referidos no están disponibles en este momento.",
    referral_loading: "Cargando información de referidos...",
    referral_history: "Historial de referidos",
    no_referrals_yet:
      "Aún no hay invitaciones. Comparte tu enlace para empezar.",
    referral_status_pending: "Pendientes",
    referral_status_completed: "Completados",
    referral_reward_info:
      "Tu amigo y tú recibís {{ amount }} de almacenamiento adicional cada uno. El almacenamiento llega cuando lleva un par de días usando su cuenta, y se mantiene mientras siga usando Aster Mail.",
    referral_commission_info:
      "Ganas el {{ percent }}% de cada pago que hagan tus referidos, mientras sigan suscritos.",
    referral_max_credits: "Ganancias máximas: {{ value }} al año",
    referral_gauge_earned_label: "Ganado",
    total_earned: "Total ganado",
    affiliate_program: "Programa de afiliados",
    partner_headline: "Gana entre el 20 y el 30 % de cada venta",
    partner_description:
      "Si tienes un sitio de reseñas, un blog, un canal o una agencia, solicita una comisión en dinero en lugar de crédito en la cuenta. La ganas por cada pago web de un suscriptor que hayas recomendado, mientras siga suscrito.",
    partner_apply: "Solicitar para ganar más",
    partner_contact_higher: "Consultar tasas más altas",
    partner_contact: "Contactar",
    partner_contact_subject: "Programa de afiliados",
    partner_pending_title: "Tu solicitud está en revisión",
    partner_pending_description:
      "Enviaste la solicitud el {{ date }}. Respondemos por correo a la dirección que indicaste en ella.",
    partner_apply_title: "Solicitar acceso al programa de afiliados",
    partner_apply_description:
      "Háblanos de tu empresa y de cómo piensas presentar Aster.",
    partner_field_company: "Empresa",
    partner_field_website: "Sitio web",
    partner_field_contact_name: "Tu nombre",
    partner_field_contact_email: "Dirección de correo",
    partner_field_site_type: "Qué gestionas",
    partner_field_audience: "Visitantes o seguidores al mes",
    partner_field_commission: "Tasa de comisión",
    partner_field_plan: "Cómo piensas promocionar Aster",
    partner_company_placeholder: "Reseñas Ejemplo",
    partner_contact_name_placeholder: "Alex García",
    partner_plan_placeholder:
      "Añadiré Aster a mi guía de correo privado y lo analizaré en un vídeo.",
    partner_site_type_review_site: "Sitio de reseñas o comparativas",
    partner_site_type_blog: "Blog o publicación",
    partner_site_type_video: "Canal de vídeo o redes sociales",
    partner_site_type_agency: "Agencia o consultoría",
    partner_site_type_other: "Otra cosa",
    partner_audience_under_10k: "Menos de 10.000",
    partner_audience_10k_100k: "De 10.000 a 100.000",
    partner_audience_100k_1m: "De 100.000 a 1 millón",
    partner_audience_over_1m: "Más de 1 millón",
    partner_commission_20: "20 %",
    partner_commission_30: "30 %",
    partner_commission_higher: "Más del 30 %",
    partner_choose: "Elige una opción",
    partner_higher_rate_hint:
      "En tu plan, indica la tasa que quieres y el público al que puedes llegar.",
    device_type_desktop: "Escritorio",
    device_type_mobile: "Móvil",
    device_type_web: "Navegador web",
    partner_plan_hint:
      "Incluye las páginas, listas o vídeos donde aparecería Aster.",
    partner_apply_note:
      "Usamos estos datos solo para revisar tu solicitud. La comisión tiene un límite de 5.000 $ por mes natural, y los socios deben indicar que la reciben allí donde promocionen Aster.",
    partner_send: "Enviar solicitud",
    partner_sent: "Solicitud enviada",
    partner_error_company: "Introduce el nombre de tu empresa.",
    partner_error_website:
      "Introduce una dirección web completa, por ejemplo, example.com.",
    partner_error_contact_name: "Introduce tu nombre.",
    partner_error_choice: "Elige una opción.",
    partner_error_plan: "Describe tu plan con al menos 20 caracteres.",
    partner_error_rate_limited:
      "Has alcanzado el límite de solicitudes de hoy. Inténtalo de nuevo mañana.",
    partner_error_send:
      "Tu solicitud no se ha enviado. Inténtalo de nuevo o escribe a hello@astermail.org.",
    affiliate_status_title: "Estado de socio afiliado",
    affiliate_status_description:
      "Estás inscrito en el Programa de Afiliados de Aster Mail y ganas un {{ percent }}% de comisión por cada pago que realicen los suscriptores que has referido, mientras sigan suscritos.",
    affiliate_commission_rate: "Tasa de comisión",
    affiliate_total_earned: "Total ganado",
    affiliate_amount_owed: "Importe adeudado",
    affiliate_paid_out: "Pagado",
    affiliate_brand_badge: "Afiliado de marca",
    affiliate_your_link_label: "Tu enlace de afiliado",
    affiliate_lifetime_cap: "Límite de ganancias mensual: {{ value }}",
    affiliate_cap_resets_in: "Se restablece en {{ days }} días",
    affiliate_info_hint_cap_title: "Límite de ganancias mensual",
    affiliate_info_hint_cap:
      "Las comisiones de afiliado tienen un límite de {{ value }} por mes natural. Una vez alcanzado el límite, no se acumulan más comisiones hasta que se restablece automáticamente al comienzo del mes siguiente, en {{ days }} días.",
    affiliate_info_hint_paid_out_title: "Pagado",
    affiliate_info_hint_paid_out:
      "El importe total de comisión que ya se te ha pagado en todas las solicitudes de pago completadas. Esta cifra no se restablece cada mes.",
    affiliate_info_hint_owed_title: "Importe adeudado",
    affiliate_info_hint_owed:
      "Tu saldo actual de comisión no pagada. Es el importe disponible para solicitar como tu próximo pago, y se acumula hasta que lo solicites.",
    affiliate_info_title: "Términos del programa",
    affiliate_info_step_commission:
      "La comisión se genera a una tasa del {{ percent }}% sobre el importe pagado por el suscriptor, antes de impuestos y comisiones aplicables. Es recurrente: ganas comisión por cada pago de renovación que realice un suscriptor referido mientras siga suscrito, no solo por su primer pago.",
    affiliate_info_step_cap:
      "Las ganancias totales están limitadas a {{ value }} por mes natural y por afiliado de marca. El límite se restablece automáticamente al comienzo de cada mes, y no se genera comisión adicional una vez alcanzado el límite mensual.",
    affiliate_info_step_payout:
      "Se requiere un saldo pendiente mínimo de $5 para solicitar un pago. Las solicitudes de pago son revisadas manualmente por nuestro equipo y, una vez aprobadas, normalmente se procesan en un plazo de 3 a 5 días hábiles.",
    affiliate_info_step_disclosure:
      "Los afiliados de marca deben divulgar claramente su relación de afiliación con Aster Mail dondequiera que se promocione el programa, de conformidad con la normativa aplicable en materia de divulgación publicitaria.",
    affiliate_info_step_tax:
      "Eres el único responsable de declarar y pagar cualquier impuesto adeudado sobre las ganancias de afiliado en tu jurisdicción.",
    affiliate_info_step_tax_reporting:
      "Si tus ganancias totales por comisiones alcanzan $2,000 o más en un año calendario, estamos obligados a informar tus ganancias a la autoridad fiscal correspondiente. Para ello, necesitaremos un formulario W-9 completado (para personas de EE. UU.) o W-8BEN (para personas que no son de EE. UU.) en nuestro archivo, y los pagos posteriores se pausarán hasta que lo recibamos. Si no se proporciona un formulario válido, la ley fiscal puede exigirnos retener una parte de los pagos futuros. Nos pondremos en contacto contigo directamente si esto te aplica.",
    affiliate_info_step_account_binding:
      "El estado de afiliado y socio de marca está vinculado exclusivamente a una sola cuenta de Aster Mail. No puede otorgarse, transferirse ni duplicarse entre varias cuentas pertenecientes a la misma persona o entidad.",
    affiliate_info_footer_note:
      "Estos términos entran en vigor a partir de tu fecha de inscripción y pueden actualizarse periódicamente. Si realizamos un cambio significativo que afecte tu tasa de comisión, el límite mensual o las condiciones de pago, te lo notificaremos directamente (en la aplicación o por correo electrónico) antes de que entre en vigor. La participación continua después de dicho aviso constituye la aceptación del cambio.",
    affiliate_payout_processing_note:
      "Los pagos se revisan manualmente y normalmente se procesan en 3-5 días hábiles.",
    affiliate_payout_email_subject: "Solicitud de pago de afiliado",
    affiliate_payout_instructions:
      "Solicita tu pago a continuación: abriremos un correo prellenado a hello@astermail.org por ti.",
    affiliate_copy_template: "Solicitar pago",
    affiliate_template_copied: "Solicitud de pago creada",
    affiliate_payout_email_body:
      "Hola,\n\nMe gustaría solicitar mi pago de afiliado.\n\nID de solicitud: {{ request_id }}\nTasa de comisión: {{ commission_percent }}%\nTotal ganado: {{ total_earned }}\nYa pagado: {{ total_paid_out }}\nMonto adeudado: {{ outstanding }}\n\nPor favor, indícame los próximos pasos.\n\nGracias",
    affiliate_nothing_owed:
      "Aún no tienes ningún pago pendiente que solicitar.",
    affiliate_payout_request_failed:
      "No se pudo crear la solicitud de pago. Inténtalo de nuevo.",
    affiliate_email_link_button: "Enlace por correo",
    affiliate_payout_amount_label: "Importe a solicitar",
    affiliate_payout_amount_max: "Máx.",
    affiliate_payout_amount_invalid:
      "Introduce un importe válido para solicitar.",
    affiliate_payout_amount_exceeds: "Ese importe supera tu saldo pendiente.",
    affiliate_payout_amount_below_minimum:
      "El importe mínimo de pago es de $5.",
    affiliate_learn_more_irs_confirm_title: "¿Salir de Aster Mail?",
    affiliate_learn_more_irs_confirm:
      "Estás a punto de ir al sitio web del IRS (irs.gov) en una nueva pestaña.",
    affiliate_payout_history_title: "Historial de pagos",
    affiliate_payout_history_empty: "Aún no hay solicitudes de pago.",
    affiliate_payout_status_pending: "Pendiente",
    affiliate_payout_status_accepted: "Pagado",
    affiliate_payout_status_rejected: "Rechazado",
    affiliate_payout_requested_on: "Solicitado el {{ date }}",
    billing_address: "Dirección de facturación",
    company_name: "Nombre de la empresa",
    vat_number: "Número de IVA",
    address_line1: "Línea de dirección 1",
    address_line2: "Línea de dirección 2",
    city: "Ciudad",
    state_province: "Estado / Provincia",
    postal_code: "Código postal",
    country: "País",
    save_address: "Guardar dirección",
    address_saved: "Dirección de facturación guardada",
    address_save_failed:
      "No se pudo guardar tu dirección de facturación. Inténtalo de nuevo. Tu dirección anterior sigue guardada.",
    saving: "Guardando...",
    redeem: "Canjear",
    redeeming: "Canjeando...",
    data_export: "Exportar tus datos",
    request_export: "Solicitar exportación",
    requesting_export: "Solicitando...",
    export_requested:
      "Exportación solicitada. Recibirás un correo cuando esté lista.",
    export_ready: "Tu exportación está lista para descargar.",
    export_processing: "La exportación se está preparando...",
    download_export: "Descargar",
    export_failed:
      "No se pudo iniciar la exportación. Inténtalo de nuevo. Tu correo no ha cambiado.",
    biennial: "2 años",
    all_star_features: "Todo en Star, más:",
    all_nova_features: "Todo en Nova, más:",
    yahoo_import: "Yahoo Mail",
    yahoo_import_description: "Exportación MBOX o EML",
    icloud_import: "iCloud Mail",
    icloud_import_description: "Exportación MBOX o EML",
    manual_import: "Importación manual",
    manual_import_description: "Sube archivos MBOX, EML o PST",
    mbox_import: "MBOX",
    eml_import: "EML",
    delete_signature_title: "Eliminar firma",
    delete_template_title: "Eliminar plantilla",
    password_label: "Contraseña",
    two_factor_code_label: "Código de dos factores",
    type_delete_to_confirm: "Escribe {word} para confirmar",
    deleting_label: "Eliminando...",
    delete_account_button: "Eliminar cuenta",
    alias_is_available: "Este alias está disponible.",
    alias_not_available: "Este alias está ocupado. Otro debería funcionar.",
    checking_availability: "Verificando disponibilidad...",
    domain_promo_title: "Usa tu propio dominio personalizado",
    domain_promo_cta: "Vincular tu dominio",
    allow_sender: "Permitir remitente",
    sender_added_to_allowlist: "Remitente añadido a la lista de permitidos",
    vacation_reply_edit: "Editar respuesta de vacaciones",
    vacation_reply_setup: "Configurar respuesta de vacaciones",
    show_badges_in_signature: "Mostrar insignias en correos",
    import_how_it_works: "Cómo funciona",
    regroup_conversations_title: "Conversaciones",
    regroup_conversations_label: "Reagrupar conversaciones importadas",
    regroup_conversations_description:
      "Si las respuestas del correo importado aparecen como mensajes separados, Aster vuelve a revisar tu correo y agrupa cada respuesta con su conversación.",
    regroup_conversations_button: "Reagrupar",
    regroup_conversations_done: "Tus conversaciones están al día.",
    regroup_conversations_failed:
      "No se pudieron reagrupar tus conversaciones. Vuelve a intentarlo en un momento.",
    import_oauth_title: "Conectar una cuenta",
    import_labels_title: "Mensajes con varias etiquetas",
    import_labels_description:
      "Si tu otra cuenta usa etiquetas, un mensaje puede tener varias. Aster coloca cada mensaje en una carpeta y añade una etiqueta de Aster por cada una de sus etiquetas, para que lo encuentres en todas ellas.",
    import_manual_title: "Importación manual",
    import_oauth_button: "OAuth",
    import_manual_button: "Manual",
    import_oauth_coming_soon: "Próximamente",
    connected_accounts_title: "Cuentas conectadas",
    connected_accounts_fallback_name: "Cuenta conectada",
    connected_accounts_none: "Sin cuentas conectadas",
    connected_accounts_last_sync: "Última sincronización: {{ time }}",
    connected_accounts_never_synced: "Nunca sincronizado",
    connected_accounts_emails: "{{ count }} correos",
    connected_accounts_emails_one: "{{ count }} correo",
    connected_accounts_syncing: "Sincronizando...",
    connected_accounts_sync_now: "Sincronizar ahora",
    connected_accounts_disconnect: "Desconectar",
    connected_accounts_error:
      "Esta cuenta vinculada tiene problemas para sincronizarse. Aster Mail lo vuelve a intentar automáticamente.",
    connected_accounts_app_password_needed:
      "No se pudo iniciar sesión. Esta cuenta necesita una contraseña de aplicación, no tu contraseña habitual.",
    connected_accounts_password_reauth_needed:
      "No se pudo iniciar sesión. Edita la cuenta para actualizar la contraseña.",
    connected_accounts_reauth_needed:
      "Para seguir sincronizando, toca Volver a conectar e inicia sesión de nuevo.",
    connected_accounts_reconnect: "Volver a conectar",
    connected_accounts_enabled: "Habilitado",
    connected_accounts_disabled: "Deshabilitado",
    oauth_import_success: "Cuenta de {{ provider }} conectada",
    oauth_import_error:
      "No se pudo conectar tu cuenta: {{reason}}. Inténtalo de nuevo o elige otro proveedor.",
    oauth_import_loading: "Conectando a {{ provider }}...",
    feature_locked:
      "Esto forma parte del plan {{plan}}. Mejora tu plan para activarlo.",
    available_on_plan: "Disponible en {{plan}} y superior",
    carddav_locked: "Importar contactos de servicios compatibles con CardDAV",
    contact_merge_locked: "Combinar contactos duplicados",
    encrypted_export_locked:
      "Exportar tus datos con cifrado de extremo a extremo",
    mail_section: "Correo",
    about: "Acerca de",
    scan_qr_code_description:
      "Escanea el código QR con tu aplicación de autenticación de preferencia",
    cant_scan_enter_manually:
      "¿No puedes escanear? Ingresa este código manualmente:",
    save_backup_codes_description:
      "Guarda estos códigos de respaldo en un lugar seguro. Puedes usarlos para acceder a tu cuenta si pierdes tu dispositivo de autenticación.",
    two_factor_other_devices_signed_out:
      "Aster cerró la sesión en tus otros dispositivos. Para volver a usarlos, inicia sesión e introduce un código de tu app de autenticación.",
    copy_all_codes: "Copiar todos los códigos",
    backup_codes: "Códigos de respaldo",
    regenerate_backup_codes: "Regenerar códigos de respaldo",
    regenerate_backup_codes_description:
      "Reemplaza tus códigos restantes por 10 nuevos códigos de respaldo de un solo uso.",
    backup_codes_regenerated: "Nuevos códigos de respaldo generados",
    authenticator_or_backup_code: "Código de autenticación o de respaldo",
    disable_2fa_code_hint:
      "Introduce un código de 6 dígitos de tu aplicación de autenticación, o uno de tus códigos de respaldo si ya no tienes tu autenticador.",
    rotate_encryption_keys: "Rotar claves de cifrado",
    key_rotation_required: "Rotación de claves requerida",
    forward_secrecy_protection: "Protección de confidencialidad directa",
    keys_rotated_successfully: "Claves rotadas",
    encryption_keys_updated: "Tus claves de cifrado se han actualizado",
    current_key_age: "Antigüedad de la clave actual",
    rotate_keys_description_manual:
      "Escribe tu contraseña para rotar las claves de cifrado.",
    rotate_keys_description_required:
      "Toca rotar tus claves de cifrado. Escribe tu contraseña para generar claves nuevas.",
    rotating: "Rotando...",
    rotate_keys: "Rotar claves",
    key_rotation_prune_warning:
      "Al rotar ahora se eliminan tus {{count}} claves más antiguas. Después no podrás abrir los correos cifrados solo con esas claves, y no se puede deshacer.",
    key_rotation_prune_warning_one:
      "Al rotar ahora se elimina tu clave más antigua. Después no podrás abrir los correos cifrados solo con esa clave, y no se puede deshacer.",
    key_rotation_history_kept:
      "Tu cuenta conserva tus claves anteriores, así que los correos que ya tienes siguen siendo legibles.",
    bulk_unsubscribe: "Cancelación masiva",
    senders_unsubscribed: "{{ count }} remitentes cancelados",
    senders_unsubscribed_one: "{{ count }} remitente cancelado",
    opened_in_browser:
      "{{ count }} archivados - puede que se requiera confirmación manual",
    could_not_unsubscribe: "{{ count }} no se pudieron cancelar",
    some_messages_not_archived: "Algunos mensajes no se archivaron",
    unsubscribing: "Cancelando suscripción...",
    scanning: "Escaneando...",
    all_clear: "Todo en orden",
    no_subscriptions_found: "No se encontraron suscripciones",
    no_encryption_key_description:
      "Tu clave de cifrado se generará automáticamente",
    encryption_banner_subtitle:
      "Aster almacena su correo cifrado, así que no podemos leerlo. El correo entre usuarios de Aster también se cifra en su dispositivo antes de enviarse.",
    storage_format_description:
      "Elige dónde se guardan tus archivos cifrados y tu contenido estático.",
    storage_format_ipfs_confirm_description:
      "¿Estás seguro de que deseas cambiar a IPFS cifrado de extremo a extremo?",
    quiet_hours_schedule_description:
      "Establece las horas de inicio y fin para las horas de silencio",
    conversation_grouping_description:
      "Agrupar correos de la misma conversación",
    conversation_grouping_confirm_description:
      "Cada correo aparece como un elemento separado en tu bandeja de entrada en lugar de agruparse con sus respuestas. Esto puede dificultar seguir los hilos.",
    show_message_size_description:
      "Mostrar el tamaño de cada correo en la lista de la bandeja",
    auto_save_recipients_description:
      "Recordar automáticamente las direcciones de correo a las que envías para redactar más rápido",
    disable_recent_recipients_description:
      "Esto elimina de forma permanente todos los destinatarios recientes guardados. No puedes deshacerlo.",
    default_email_app_description:
      "Abrir enlaces mailto: en Aster Mail en lugar de tu aplicación de correo predeterminada",
    default_email_app_desktop_description:
      "Abre en Aster Mail los enlaces de correo de tu navegador y de otras aplicaciones",
    default_email_app_confirm_in_settings:
      "Para terminar, elige Aster Mail como aplicación de correo en la ventana de ajustes del sistema que se abrió.",
    default_email_app_change_in_settings:
      "Para dejar de abrir los enlaces de correo en Aster Mail, elige otra aplicación de correo en la ventana de ajustes del sistema que se abrió.",
    payment_failed_warning:
      "El último cobro a tu método de pago no se realizó. Para mantener tu plan, actualízalo en Ajustes, Facturación. Tu correo no se ve afectado.",
    prices_in_usd_note:
      "Precios mostrados en USD. El monto final se determina al pagar.",
    prices_converted_note:
      "Los precios se convierten desde dólares estadounidenses y son aproximados. Verás el importe exacto, incluida la comisión de conversión, al finalizar la compra.",
    switch_billing_description:
      "Tu ciclo de facturación se cambiará inmediatamente. Se aplicará un crédito o cargo prorrateado en tu próxima factura.",
    switch_billing_savings:
      "Cambiar a facturación anual te ahorra {{amount}} por año.",
    plan_change_confirm_title: "Confirmar cambio de plan",
    plan_change_confirm_description:
      "Mejora a {{plan}}. El tiempo restante de tu plan actual se acredita al nuevo plan.",
    plan_change_credit: "Credito del plan actual",
    yearly_switch_description:
      "Tu plan pasa ahora a facturación anual. Hoy pagas el precio anual, menos un crédito por la parte no usada de este mes.",
    yearly_switch_credit: "Crédito por el resto de este mes",
    yearly_switch_discount_ends:
      "Tu descuento actual no se aplica a la facturación anual, así que el importe anterior no lo incluye.",
    yearly_switch_preview_failed:
      "No se pudo cargar el importe de hoy. Cierra esta ventana e inténtalo de nuevo.",
    plan_change_due_today: "Total hoy",
    plan_change_preview_failed:
      "No se pudo cargar el desglose del precio. Inténtalo de nuevo.",
    plan_change_confirm_button: "Confirmar y pagar",
    plan_change_confirming: "Procesando...",
    promo_error_invalid:
      "Ese código promocional no es válido. Revisa el código e inténtalo de nuevo.",
    promo_error_expired:
      "Ese código promocional caducó o ya no está disponible.",
    promo_error_not_for_plan:
      "Ese código promocional no se aplica a este plan.",
    promo_error_not_for_plan_change:
      "Ese código promocional no se puede usar al cambiar de plan.",
    promo_error_discount_active:
      "Tu suscripción ya tiene un descuento, así que no puedes agregar otro código promocional.",
    promo_error_same_plan:
      "Ya tienes este plan. Los códigos promocionales se aplican cuando cambias a otro plan.",
    promo_error_not_upgrade:
      "Los códigos promocionales se aplican cuando mejoras a un plan superior.",
    promo_error_card_only:
      "Ese código promocional solo funciona con pagos con tarjeta.",
    promo_error_with_credits:
      "No puedes usar un código promocional y saldo de la cuenta en el mismo pago.",
    promo_error_not_for_addon:
      "Los códigos promocionales no se pueden usar en complementos.",
    promo_error_generic:
      "No se pudo comprobar tu código promocional. Inténtalo de nuevo en un momento.",
    plan_change_discount_amount: "{{amount}} de descuento",
    plan_change_discount_once: "{{discount}} en este pago",
    plan_change_discount_forever: "{{discount}} en todos los pagos",
    plan_change_discount_months: "{{discount}} durante {{count}} meses",
    plan_change_discount_months_one: "{{discount}} durante {{count}} mes",
    plan_change_discount_months_other: "{{discount}} durante {{count}} meses",
    plan_change_discount_label: "Código promocional {{code}}",
    plan_change_price_before_discount: "Precio sin descuento",
    plan_change_promo_applied:
      "{{code}} está aplicado. Hoy ahorras {{amount}}.",
    plan_change_promo_remove: "Quitar",
    billing_banner_subtitle:
      "Mejora tu plan o compra almacenamiento adicional para mantener tu privacidad protegida.",
    storage_addons_monthly_note:
      "Los complementos se renuevan cada mes y se cobran aparte de tu plan. Si pagas con cripto, tú eliges cuánto tiempo pagar por adelantado.",
    storage_addons_yearly_note:
      "Los complementos se renuevan cada año y se facturan por separado de tu plan. Si pagas con criptomonedas, eliges cuánto tiempo prepagar.",
    storage_addon_supernova_nudge:
      "Si necesitas más de 1 TB, considera Supernova, que incluye 5 TB de almacenamiento.",
    storage_addon_add_size: "Añadir {{size}}",
    storage_addon_usage_near:
      "Tu almacenamiento está casi lleno. Añade más espacio para seguir recibiendo correo.",
    storage_addon_usage_full:
      "Tu almacenamiento está lleno. Añade más espacio para seguir recibiendo correo.",
    bill_addon_summary: "{size} de almacenamiento adicional",
    bill_addon_pick_size: "Elige cuánto quieres añadir",
    storage_addons_description:
      "Para tener más espacio, añade almacenamiento cifrado a tu cuenta.",
    storage_purchase_coming_soon:
      "Los complementos de almacenamiento llegarán pronto.",
    confirm_cancel_addon_description:
      "¿Cancelar este complemento de almacenamiento? Tu almacenamiento extra sigue disponible hasta el final del periodo de facturación actual.",
    free_plan_description:
      "Los planes de pago añaden más almacenamiento, más alias y dominios personalizados.",
    free_plan_banner_title: "Estás en el plan gratuito",
    usage_overview_description:
      "Rastrea tu uso actual en las funciones del plan.",
    cancel_confirm_description:
      "¿Cancelar tu suscripción? Tu plan sigue activo hasta el final del periodo de facturación actual.",
    cancel_password_error:
      "No se pudo cancelar tu plan. Comprueba tu contraseña e inténtalo de nuevo. Tu plan y tu facturación no han cambiado.",
    credits_description:
      "Gana créditos a través de referidos, códigos promocionales y tarjetas de regalo. Los créditos se pueden aplicar a las renovaciones de tu plan.",
    use_credits_for_renewals_description:
      "Aplica automáticamente tu saldo de créditos a las renovaciones de planes y complementos. Si tu saldo no cubre el monto total, el resto se cobra a tu método de pago.",
    referral_program_description:
      "Invita a un amigo a Aster Mail. Ambos recibís {{ amount }} de almacenamiento adicional cuando empiece a usar su cuenta.",
    referral_not_eligible_description: "Inténtalo de nuevo más tarde.",
    billing_address_description:
      "Añade tus datos de facturación para que aparezcan en las facturas.",
    data_export_description:
      "Descarga una copia de todos tus datos, incluidos correos, contactos y configuración.",
    delete_signature_message:
      "¿Eliminar esta firma? Esta acción no se puede deshacer.",
    delete_template_message:
      "¿Eliminar esta plantilla? Esta acción no se puede deshacer.",
    all_info_permanently_deleted:
      "Toda tu información se eliminará permanentemente.",
    domain_promo_subtitle:
      "Vincula tu dominio para enviar y recibir correo con tu propia dirección personalizada",
    domain_purchase_banner_title: "Consigue tu propio dominio de correo",
    domain_purchase_banner_subtitle:
      "Busca, compra y empieza a recibir correo en segundos. El DNS se configura automáticamente.",
    domain_purchase_banner_cta: "Comprar un dominio",
    domain_purchase_title: "Comprar un dominio",
    domain_purchase_search_placeholder: "Busca un nombre de dominio",
    domain_purchase_per_year: "{{price}}/año",
    domain_purchase_term_total: "{{price}} en total",
    domain_purchase_how_heading: "Cómo funciona",
    domain_purchase_spec_heading: "Detalles del dominio",
    domain_purchase_spec_registrar_value: "NameSilo, acreditado por ICANN",
    domain_purchase_spec_transfer: "Bloqueo de transferencia",
    domain_purchase_spec_transfer_value:
      "60 días después del registro, según las normas de ICANN",
    domain_purchase_spec_records: "Registros DNS que puedes añadir",
    domain_purchase_spec_setup: "Tiempo de configuración",
    domain_purchase_spec_setup_value: "Alrededor de un minuto después del pago",
    domain_purchase_after_heading: "Después de pagar",
    domain_purchase_how_search_title: "Busca un nombre",
    domain_purchase_how_search_desc:
      "Aster comprueba cada extensión que vende y muestra el precio del primer año y el de renovación de cada una.",
    domain_purchase_how_pay_title: "Paga de forma segura",
    domain_purchase_how_pay_desc:
      "Elige de 1 a 3 años y paga en una página de pago de Stripe. Ves el precio de renovación antes de pagar.",
    domain_purchase_how_live_title: "Empieza a usarlo",
    domain_purchase_how_live_desc:
      "Aster registra el dominio, añade los registros DNS de correo y lo deja listo para nuevas direcciones en aproximadamente un minuto.",
    domain_purchase_faq_heading: "Preguntas frecuentes",
    domain_purchase_faq_registrar_q: "¿Dónde se registra el dominio?",
    domain_purchase_faq_registrar_a:
      "Aster lo registra por ti a través de NameSilo, un registrador acreditado por la ICANN. Para trasladarlo a otro registrador más adelante, contacta con soporte. La ICANN bloquea los registros nuevos durante sus primeros 60 días.",
    domain_purchase_faq_renew_q: "¿Cómo funciona la renovación?",
    domain_purchase_faq_renew_a:
      "Con la renovación automática activada, Aster te envía el precio por correo y luego cobra tu tarjeta guardada 30 días antes de que caduque el dominio. Puedes desactivarla y renovar el dominio tú mismo.",
    domain_purchase_faq_web_q: "¿Puedo usar el dominio para un sitio web?",
    domain_purchase_faq_web_a:
      "Sí. En la gestión de DNS puedes dirigir el dominio a un sitio web o añadir cualquier otro registro.",
    domain_purchase_faq_refund_q: "¿Puedo obtener un reembolso?",
    domain_purchase_faq_refund_a:
      "Los registros son definitivos una vez creado el dominio. Si el dominio deja de estar disponible antes de que Aster lo registre, se te reembolsa el pago automáticamente.",
    domain_purchase_faq_own_q: "¿Ya tienes un dominio?",
    domain_purchase_faq_own_a:
      "Añádelo en Ajustes, en Dominios. Aster te muestra los registros DNS que debes añadir en tu registrador actual.",
    domain_purchase_taken: "No disponible",
    domain_purchase_unchecked: "Sin comprobar",
    domain_purchase_unchecked_hint:
      "No se pudo comprobar este dominio ahora. Inténtalo de nuevo más tarde.",
    domain_purchase_no_results: "No se encontraron dominios disponibles",
    domain_purchase_renews_at: "Se renueva a {{price}}/año",
    domain_purchase_years: "Período de registro",
    domain_purchase_search_hint:
      "Escribe un nombre o un dominio completo, como tunombre.com.",
    domain_purchase_status_available: "Disponible",
    domain_purchase_taken_note:
      "Este dominio ya está registrado. Prueba una de las extensiones de abajo.",
    domain_purchase_not_offered: "No disponible",
    domain_purchase_tld_not_offered:
      "Aster no vende dominios .{{tld}}. Prueba una de las extensiones de abajo.",
    domain_purchase_first_year: "Primer año",
    domain_purchase_first_year_then: "Primer año, después {{price}} al año",
    domain_purchase_per_year_note: "Al año",
    domain_purchase_col_domain: "Dominio",
    domain_purchase_col_renewal: "Renovación",
    domain_purchase_select: "Seleccionar",
    domain_purchase_select_domain: "Seleccionar {{domain}}",
    domain_purchase_other_endings: "Más extensiones",
    domain_purchase_no_results_hint:
      "Prueba otra palabra o un nombre más corto.",
    domain_purchase_included_privacy_desc:
      "Tu nombre y tus datos de contacto no aparecen en el registro WHOIS público siempre que el registro lo permita.",
    domain_purchase_included_dns_desc:
      "Aster añade por ti todos los registros DNS de correo.",
    domain_purchase_included_addresses_title: "Direcciones en tu dominio",
    domain_purchase_included_addresses_desc:
      "Crea direcciones en el dominio. Cuentan para el límite de direcciones de tu plan.",
    domain_purchase_renewal_heading: "Renovación",
    domain_purchase_included_renewal_desc:
      "Renueva automáticamente o renueva el dominio tú mismo antes de que caduque.",
    domain_purchase_renews_on:
      "Caduca el {{date}}. Se renueva automáticamente por {{price}} al año.",
    domain_purchase_expires_on_many:
      "Estos dominios vencen el {{date}}. Para conservarlos, renuévalos antes por un total de {{price}} al año.",
    domain_purchase_expires_on:
      "Caduca el {{date}}. Para conservar el dominio, renuévalo antes de esa fecha por {{price}} al año.",
    domain_purchase_card_note: "Pagas en una página de pago segura de Stripe.",
    domain_purchase_one_year: "1 año",
    domain_purchase_n_years: "{{count}} años",
    domain_purchase_pay_with: "Pagar con",
    domain_purchase_pay_card: "Tarjeta",
    domain_purchase_buy: "Comprar por {{price}}",
    domain_purchase_error:
      "No se pudo completar la compra. Inténtalo de nuevo.",
    domain_purchase_error_taken:
      "Ese dominio acaba de ser registrado. Elige otro.",
    domain_purchase_error_item_taken:
      "{{domain}} acaba de ser registrado. Quítalo del pedido e inténtalo de nuevo.",
    domain_purchase_error_order_not_allowed:
      "Este pedido no está disponible en tu cuenta en este momento. Prueba con menos dominios o un período más corto, o contacta con soporte.",
    domain_purchase_error_limit:
      "Has alcanzado el límite de dominios de tu plan. Mejora tu plan para añadir más.",
    domain_purchase_error_slow_down:
      "Hay demasiados pedidos de dominio en curso. Termina los pendientes o espera a que finalicen.",
    domain_purchase_setting_up_label: "Espera, lo estamos configurando",
    domain_purchase_agree_label:
      "Acepto los {{aster}}, los {{registrar}} y los {{icann}}.",
    domain_purchase_agree_details:
      "Aster registra {{domain}} por ti a través de NameSilo, un registrador acreditado por la ICANN. Los registros son definitivos una vez creado el dominio.",
    domain_purchase_agree_required: "Acepta los términos para continuar.",
    domain_purchase_detail_renewal: "Renovación",
    domain_purchase_detail_term: "Registro",
    domain_purchase_detail_term_value: "De 1 a 3 años",
    domain_purchase_detail_email: "Correo",
    domain_purchase_detail_email_value: "Listo para Aster Mail",
    domain_purchase_taken_short: "Registrado por otra persona",
    domain_purchase_unchecked_short: "Inténtalo de nuevo en un momento",
    domain_purchase_progress_title: "Configurando {{domain}}",
    domain_purchase_step_payment: "Pago recibido",
    domain_purchase_step_registering: "Reservando tu dominio",
    domain_purchase_step_dns: "Configurando los registros DNS",
    domain_purchase_step_activating: "Preparando tus buzones",
    domain_purchase_step_done: "Dominio activo",
    domain_purchase_done_note: "Ya puedes crear direcciones en este dominio.",
    domain_purchase_slow_note:
      "Está tardando más de lo habitual. Terminaremos en segundo plano y te avisaremos por correo.",
    domain_purchase_refunded:
      "Este dominio dejó de estar disponible antes de que pudiéramos registrarlo. Tu pago ha sido reembolsado.",
    domain_purchase_try_instead: "Prueba una de estas alternativas",
    domain_purchase_empty_subtitle:
      "Introduce una palabra, un nombre o un dominio completo. Comprobamos todas las extensiones que vendemos y te mostramos las disponibles.",
    domain_purchase_empty_included:
      "Cada dominio incluye DNS configurado por nosotros, direcciones ilimitadas y privacidad WHOIS cuando el registro lo permite.",
    domain_purchase_terms_inline:
      "Los dominios se registran a través de NameSilo. Al comprar, aceptas los {{aster}}, {{registrar}} y {{icann}}. Los registros son definitivos una vez creado el dominio.",
    domain_purchase_empty_title: "Introduce un nombre para empezar a buscar",
    domain_purchase_search_failed:
      "No se pudo completar la búsqueda. Inténtalo de nuevo.",
    domain_purchase_search_rate_limited:
      "Demasiadas búsquedas. Inténtalo de nuevo en un minuto.",
    domain_purchase_retry: "Reintentar",
    domain_purchase_step_choose: "Elige un nombre",
    domain_purchase_step_checkout: "Pago",
    domain_purchase_step_activate: "Activación",
    domain_purchase_steps_label: "Pasos de la compra",
    domain_dns_checked: "Registros comprobados",
    domain_dns_records_load_failed:
      "No se pudieron cargar los registros de este dominio.",
    domain_dns_record_found: "Encontrado",
    domain_dns_record_missing: "Aún no encontrado",
    domain_dns_check_records: "Comprobar registros",
    domain_dns_filter_placeholder: "Filtrar dominios",
    domain_dns_preview_title: "Registros que Aster añade por ti",
    domain_dns_preview_desc:
      "Cuando compras un dominio, Aster crea estos registros para que tu correo funcione al instante. Puedes añadir registros para un sitio web u otros servicios junto a ellos.",
    domain_dns_preview_mx:
      "Entrega el correo enviado a tu dominio en tu bandeja de Aster.",
    domain_dns_preview_spf:
      "Indica qué servidores pueden enviar correo desde tu dominio.",
    domain_dns_preview_dkim:
      "Firma tu correo saliente para que otros proveedores puedan verificarlo.",
    domain_dns_preview_dmarc:
      "Indica a otros proveedores qué hacer con el correo que suplanta tu dominio.",
    domain_settings_defaults_title: "Incluido con cada dominio",
    domain_settings_registrar: "Registrador",
    domain_settings_registrar_desc:
      "NameSilo, un registrador acreditado por ICANN. Para transferir un dominio, contacta con soporte.",
    domain_settings_payments: "Pagos",
    domain_dns_connect_domain: "Conectar un dominio propio",
    domain_dns_empty_desc:
      "Compra un dominio o conecta uno propio para gestionar aquí sus registros DNS.",
    domain_dns_empty_title: "Aún no hay dominios",
    domain_dns_filter_empty: "Ningún dominio coincide con tu filtro.",
    domain_dns_connected_desc:
      "Estos dominios usan otro proveedor de DNS. Añade allí estos registros y compruébalos aquí.",
    domain_dns_connected_title: "Dominios conectados",
    domain_dns_status_ready: "Todos los registros encontrados",
    domain_dns_status_partial: "{{found}} de {{total}} registros encontrados",
    domain_dns_show_records: "Mostrar registros",
    domain_dns_hide_records: "Ocultar registros",
    domain_dns_expires_soon:
      "Vence el {{date}} y no se renovará automáticamente. Renuévalo para conservar el dominio.",
    domain_purchase_intro_title: "Encuentra tu dominio de correo",
    domain_purchase_intro_sub:
      "Responde dos preguntas para ver qué dominios están disponibles.",
    domain_purchase_intro_name_q:
      "¿Qué nombre quieres? Tu negocio, tu proyecto o tu propio nombre.",
    domain_purchase_intro_name_ph:
      "Escribe un nombre, como cafedelpuerto o alexcarter",
    domain_purchase_intro_tld_q: "¿Alguna terminación favorita?",
    domain_purchase_intro_cta: "Mostrar dominios disponibles",
    domain_purchase_intro_skip: "Omitir y buscar",
    domain_purchase_intro_replay: "Volver a mostrar el inicio guiado",
    domain_purchase_intro_examples: "O empieza con un ejemplo",
    domain_purchase_intro_tld_title: "Ahora elige una terminación",
    domain_purchase_intro_tld_sub:
      "La terminación cambia el precio y la personalidad de tu dirección. Si no estás seguro, deja Todas seleccionado para ver todo lo que encaje.",
    domain_purchase_results_for: "Resultados para {{name}}",
    domain_purchase_results_for_sub:
      "Elige un dominio. El pago tarda alrededor de un minuto y tu nueva dirección podrá recibir correo en cuanto termines.",
    domain_purchase_change_name: "Cambiar nombre",
    domain_purchase_purchased_desc:
      "Los dominios que compras a través de Aster aparecen aquí y funcionan automáticamente como dominios personalizados. Elige un nombre, paga y empieza a usarlo al momento.",
    domain_purchase_filter_price: "Precio máximo",
    domain_purchase_filter_price_any: "Cualquier precio",
    domain_purchase_more_suggestions: "Generar más ideas",
    domain_purchase_sort_by: "Ordenar por",
    domain_purchase_results_heading: "Resultados",
    domain_purchase_total_results: "{{count}} resultados en total",
    domain_purchase_total_results_one: "{{count}} resultado en total",
    domain_purchase_save_percent: "Ahorra un {{percent}} %",
    domain_purchase_cart: "Carrito",
    domain_purchase_add_to_cart_short: "Añadir al carrito",
    domain_purchase_cart_empty: "Tu carrito está vacío",
    domain_purchase_cart_empty_hint:
      "Busca un nombre y selecciona Añadir al carrito.",
    domain_purchase_cart_first_year: "Total del primer año",
    domain_purchase_nav_pricing: "Precios",
    domain_purchase_nav_connect: "Conectar un dominio",
    domain_purchase_nav_search: "Buscar un dominio",
    domain_purchase_pricing_filter: "Filtrar extensiones",
    domain_purchase_pricing_empty:
      "Ninguna extensión coincide con tu búsqueda.",
    domain_purchase_sample_prices:
      "Precios de ejemplo para {{name}}. Busca tu dominio para ver su precio.",
    domain_transfer_in_support:
      "Consultar al equipo de soporte sobre una transferencia",
    domain_transfer_in_subject: "Transferir un dominio a Aster",
    domain_purchase_prices_failed:
      "No se cargaron los precios. Inténtalo más tarde.",
    domain_purchase_withdrawal_notice:
      "Aster inicia el registro en cuanto pagas. Una vez registrado el dominio, no puedes desistir del pedido ni obtener un reembolso.",
    domain_purchase_auto_renew_consent:
      "Autorizas a Aster a cobrar {{price}} en tu tarjeta cada año cuando se renueve el dominio. Puedes desactivar la renovación automática en Mis dominios en cualquier momento.",
    domain_purchase_cart_aria: "Carrito, {{count}} dominios",
    domain_purchase_cart_aria_one: "Carrito, {{count}} dominio",
    domain_purchase_add_to_cart: "Añadir {{domain}} al carrito",
    domain_purchase_remove_from_cart: "Quitar {{domain}} del carrito",
    domain_purchase_checkout: "Pagar",
    domain_purchase_one_domain: "1 dominio",
    domain_purchase_n_domains: "{{count}} dominios",
    domain_purchase_cart_full: "Tu carrito admite hasta {{count}} dominios.",
    domain_purchase_search_button: "Buscar",
    domain_purchase_popular_endings: "Extensiones populares",
    domain_purchase_pricing_heading: "Precios de dominios",
    domain_purchase_col_ending: "Extensión",
    domain_purchase_col_register: "Registro",
    domain_purchase_placeholder_tld: "Busca un dominio {{tld}}",
    domain_purchase_order_summary: "Resumen del pedido",
    domain_purchase_summary_whois: "Privacidad WHOIS",
    domain_purchase_summary_dns: "Configuración DNS automática",
    domain_purchase_summary_included: "Incluido",
    domain_purchase_summary_not_available: "No disponible",
    domain_purchase_total_today: "Total hoy",
    domain_purchase_secure_checkout: "Pago seguro con Stripe",
    domain_purchase_my_domains: "Mis dominios",
    domain_purchase_nav_group: "Dominios",
    domain_purchase_nav_dns: "Gestión de DNS",
    domain_purchase_dns_desc:
      "Edita los registros DNS de los dominios que compraste a través de Aster.",
    domain_purchase_dns_empty_desc:
      "Cuando compres un dominio, podrás gestionar sus registros DNS aquí.",
    domain_purchase_settings_renewal_title: "Renovación",
    domain_purchase_settings_renewal_desc:
      "Elige qué dominios se renuevan automáticamente antes de caducar.",
    domain_purchase_settings_addresses_title: "Direcciones y envío",
    domain_purchase_settings_addresses_desc:
      "Crea direcciones, configura una dirección general y revisa el estado del DNS en Configuración.",
    domain_purchase_orders_error:
      "No se pudieron cargar tus dominios. Inténtalo de nuevo.",
    domain_purchase_hero_title: "Encuentra un dominio para tu correo",
    domain_purchase_hero_title_accent: "dominio",
    domain_purchase_tld_kind_generic:
      "Terminación genérica. Cualquiera puede registrarla.",
    domain_purchase_tld_kind_https:
      "Terminación genérica. Los sitios web deben usar HTTPS y el correo funciona como siempre.",
    domain_purchase_tld_kind_country_open:
      "Código de país de {{country}}, abierto a cualquiera en todo el mundo.",
    domain_purchase_tld_kind_country_local:
      "Código de país de {{country}}. El registro puede exigir una dirección o presencia local.",
    domain_purchase_tld_info_label: "Acerca de .{{tld}}",
    domain_purchase_hero_sub:
      "Busca un nombre y Aster configurará el dominio para tu correo.",
    domain_purchase_buy_action: "Comprar",
    domain_purchase_buy_domain: "Comprar {{domain}}",
    domain_purchase_included_heading: "Todo lo incluido con tu dominio",
    domain_purchase_renew: "Renovar",
    domain_purchase_manage: "Gestionar",
    domain_purchase_manage_description:
      "Revisa este registro y renuévalo antes de que caduque.",
    domain_purchase_manage_status: "Estado",
    domain_purchase_manage_status_active: "Activo",
    domain_purchase_manage_status_expiring: "Caduca pronto",
    domain_purchase_manage_registered: "Registrado",
    domain_purchase_manage_expires: "Caduca",
    domain_purchase_manage_term: "Periodo",
    domain_purchase_manage_paid: "Pagado",
    domain_purchase_manage_auto_renew_note:
      "Este dominio no se renueva automáticamente. Para conservarlo, renuévalo antes de la fecha de caducidad.",
    domain_purchase_auto_renew_label: "Renovar automáticamente",
    domain_purchase_auto_renew_hint:
      "Aster cobra tu tarjeta una vez al año y te envía el precio por correo 15 días antes de cada cobro. Puedes desactivar la renovación automática en Mis dominios en cualquier momento.",
    domain_purchase_manage_auto_renew_on_note:
      "Aster cobra tu tarjeta guardada 30 días antes de la fecha de vencimiento y te envía el precio por correo 15 días antes.",
    domain_purchase_manage_auto_renew_error:
      "No se pudo actualizar la renovación automática. Inténtalo de nuevo.",
    domain_purchase_manage_dns: "Administrar DNS",
    domain_purchase_manage_support_note:
      "Si tienes preguntas sobre la facturación o un reembolso, contacta con soporte.",
    domain_purchase_manage_support_subject: "Ayuda con {{domain}}",
    domain_manage_tab_registration: "Registro",
    domain_manage_summary_renews:
      "Activo hasta el {{date}}. Se renueva automáticamente.",
    domain_manage_summary_expires:
      "Activo hasta el {{date}}. Renuévalo antes para conservarlo.",
    domain_manage_summary_lapsed: "Caducó el {{date}}.",
    domain_manage_dns_note:
      "Añade registros para tu sitio web, verificaciones y otros servicios. Los cambios suelen aplicarse en menos de una hora.",
    domain_manage_dns_unavailable:
      "Aster no aloja el DNS de este dominio, así que gestiona sus registros donde lo registraste.",
    domain_manage_open_mail_setup: "Abrir configuración de correo",
    domain_manage_renew_title: "Renovar ahora",
    domain_manage_renew_hint:
      "Paga el siguiente periodo ahora en lugar de esperar a la fecha de renovación.",
    domain_manage_details_title: "Detalles",
    domain_manage_renewal_title: "Renovación",
    domain_manage_help_title: "Transferencia y soporte",
    domain_manage_support_hint:
      "Escribe a nuestro equipo sobre facturación, transferencias o DNS de este dominio.",
    domain_manage_back_to_list: "Volver a Mis dominios",
    domain_manage_missing_title: "Dominio no encontrado",
    domain_manage_missing_desc:
      "Este dominio no está en tu cuenta o no se pudo cargar. Vuelve a la lista e inténtalo de nuevo.",
    domain_manage_dns_unavailable_title: "El DNS no se gestiona aquí",
    domain_transfer_button: "Transferir",
    domain_transfer_title: "Transferir dominio",
    domain_transfer_hint:
      "Mueve este dominio a otro registrador. El equipo de soporte envía el código de transferencia a tu bandeja de entrada de Aster.",
    domain_transfer_message:
      "Para mover {{domain}} a otro registrador, necesitas un código de transferencia. Al continuar, Aster abre un correo para soporte. Soporte confirma que la solicitud procede de esta cuenta y luego envía el código a tu bandeja de entrada de Aster. Las transferencias suelen tardar de 5 a 7 días después de iniciarlas en el nuevo registrador.",
    domain_transfer_locked_message:
      "Los registradores no permiten transferencias en los {{count}} días posteriores al registro. Puedes solicitar una transferencia de {{domain}} a partir de {{date}}.",
    domain_transfer_confirm: "Escribir a soporte",
    domain_transfer_email_subject: "Solicitud de transferencia de {{domain}}",
    domain_transfer_email_body:
      "Quiero transferir {{domain}} a otro registrador. Envía el código de transferencia a esta dirección.\n\nID del pedido: {{order_id}}\nNuevo registrador:",
    purchased_dns_title: "Registros DNS",
    purchased_dns_lock_frozen:
      "La edición está en pausa para este dominio. Contacta con soporte para obtener más información.",
    purchased_dns_lock_payment:
      "La edición está desactivada porque se revirtió el pago de este dominio.",
    purchased_dns_lock_lapsed:
      "La edición está desactivada porque este dominio venció. Renuévalo para hacer cambios.",
    purchased_dns_lock_suspended:
      "La edición está desactivada porque este dominio está suspendido.",
    purchased_dns_lock_editing_off:
      "Puedes ver estos registros, pero la edición no está disponible en este momento.",
    purchased_dns_no_zone:
      "Aster no administra los registros DNS de este dominio. Para cambiarlos, contacta con soporte.",
    purchased_dns_unlock_title: "Confirma que eres tú",
    purchased_dns_add: "Añadir registro",
    purchased_dns_add_title: "Añadir registro",
    purchased_dns_edit_title: "Editar registro",
    purchased_dns_added: "Registro añadido",
    purchased_dns_updated: "Registro actualizado",
    purchased_dns_deleted: "Registro eliminado",
    purchased_dns_delete_title: "¿Eliminar registro?",
    purchased_dns_delete_message:
      "El registro {{type}} de {{name}} deja de resolverse poco después de eliminarlo.",
    purchased_dns_edit_record: "Editar registro {{type}} de {{name}}",
    purchased_dns_copy_record:
      "Copiar el valor del registro {{type}} de {{name}}",
    purchased_dns_mail_group_tip:
      "Aster administra estos registros para que tu correo siga funcionando. No puedes editarlos ni eliminarlos.",
    purchased_dns_empty: "Aún no has añadido ningún registro.",
    purchased_dns_limit_reached:
      "Este dominio tiene el máximo de {{count}} registros. Elimina uno para añadir otro.",
    purchased_dns_col_type: "Tipo",
    purchased_dns_col_name: "Nombre",
    purchased_dns_col_content: "Contenido",
    purchased_dns_col_ttl: "TTL",
    purchased_dns_col_actions: "Acciones",
    purchased_dns_host_hint:
      "Usa @ para el propio dominio o introduce un subdominio como www.",
    purchased_dns_field_ipv4: "Dirección IPv4",
    purchased_dns_field_ipv6: "Dirección IPv6",
    purchased_dns_field_target: "Destino",
    purchased_dns_field_content: "Contenido",
    purchased_dns_field_mail_server: "Servidor de correo",
    purchased_dns_field_caa_value: "Valor",
    purchased_dns_field_priority: "Prioridad",
    purchased_dns_field_weight: "Peso",
    purchased_dns_field_port: "Puerto",
    purchased_dns_field_flags: "Indicadores",
    purchased_dns_field_tag: "Etiqueta",
    purchased_dns_ttl_one_hour: "1 hora",
    purchased_dns_ttl_hours: "{{count}} horas",
    purchased_dns_ttl_one_day: "1 día",
    purchased_dns_ttl_days: "{{count}} días",
    purchased_dns_error_required: "Completa este campo.",
    purchased_dns_error_host:
      "Introduce un nombre válido. Usa letras, números, guiones y guiones bajos, con hasta 63 caracteres por etiqueta.",
    purchased_dns_error_protected_host:
      "Este nombre está reservado para los registros de Aster Mail.",
    purchased_dns_error_apex_mx:
      "Aster administra los registros de correo del propio dominio. Añade los registros MX en un subdominio.",
    purchased_dns_error_apex_cname:
      "Un registro CNAME no puede usar el propio dominio. Usa un registro A o AAAA.",
    purchased_dns_error_apex_spf:
      "Aster ya publica un registro SPF para este dominio, y un dominio solo puede tener uno.",
    purchased_dns_error_value: "Revisa el valor e inténtalo de nuevo.",
    purchased_dns_error_ip: "Introduce una dirección IP válida.",
    purchased_dns_error_ipv4:
      "Introduce una dirección IPv4 válida, como 203.0.113.10.",
    purchased_dns_error_ipv6:
      "Introduce una dirección IPv6 válida, como 2001:db8::1.",
    purchased_dns_error_private_ip:
      "Introduce una dirección IP pública. Las direcciones privadas, locales y reservadas no son accesibles desde internet.",
    purchased_dns_error_target:
      "Introduce un nombre de host válido, como example.com.",
    purchased_dns_error_cname_self:
      "Un registro CNAME no puede apuntar a su propio nombre.",
    purchased_dns_error_cname_conflict:
      "Un nombre con un registro CNAME no puede tener otros registros. Elimina primero los otros registros o elige otro nombre.",
    purchased_dns_error_txt_length:
      "El contenido TXT puede tener hasta 2048 caracteres.",
    purchased_dns_error_txt_chars:
      "El contenido TXT solo puede incluir caracteres imprimibles estándar, sin comillas ni barras invertidas.",
    purchased_dns_error_ttl: "Elige un TTL de la lista.",
    purchased_dns_error_priority: "Introduce una prioridad de 0 a 65535.",
    purchased_dns_error_weight: "Introduce un peso de 0 a 65535.",
    purchased_dns_error_port: "Introduce un puerto de 1 a 65535.",
    purchased_dns_error_srv_host:
      "Un nombre SRV empieza por el servicio y el protocolo, como _sip._tcp.",
    purchased_dns_error_caa_flags: "Elige 0 o 128 como indicadores.",
    purchased_dns_error_caa_tag:
      "Elige issue, issuewild o iodef como etiqueta.",
    purchased_dns_error_caa_value:
      "Introduce un valor de hasta 255 caracteres, sin comillas ni barras invertidas.",
    purchased_dns_error_duplicate: "Este registro ya existe.",
    purchased_dns_error_too_many:
      "Este dominio tiene el número máximo de registros. Elimina uno para añadir otro.",
    purchased_dns_error_protected_record:
      "Aster administra este registro, así que no puedes cambiarlo.",
    purchased_dns_error_type_change:
      "No puedes cambiar el tipo de un registro. Elimínalo y añade uno nuevo.",
    purchased_dns_error_locked:
      "La edición está desactivada para este dominio.",
    purchased_dns_error_busy: "El registrador está ocupado.",
    purchased_dns_error_not_found: "Este registro ya no existe.",
    purchased_dns_error_rate_limited:
      "Estás haciendo cambios demasiado rápido.",
    purchased_dns_error_retry_in:
      "{{message}} Inténtalo de nuevo en {{count}} segundos.",
    purchased_dns_error_retry_in_one:
      "{{message}} Inténtalo de nuevo en {{count}} segundo.",
    purchased_dns_ttl_seconds: "{{count}} segundos",
    purchased_dns_filter_placeholder: "Filtrar registros",
    purchased_dns_filter_no_results: "Ningún registro coincide con tu filtro.",
    purchased_dns_keep_editing: "Seguir editando",
    purchased_dns_error_unlock_failed:
      "No se pudo activar la edición. Inténtalo de nuevo.",
    purchased_dns_error_generic:
      "No se pudo guardar el cambio. Inténtalo de nuevo.",
    purchased_dns_load_failed:
      "No se pudieron cargar los registros DNS. Inténtalo de nuevo.",
    purchased_dns_records_count: "{{count}} registros",
    purchased_dns_records_filtered: "{{shown}} de {{count}}",
    purchased_dns_records_count_one: "{{count}} registro",
    purchased_dns_managed: "Gestionado por Aster Mail",
    domain_purchase_exact_match: "Coincidencia exacta",
    domain_purchase_included_with: "Incluye:",
    domain_purchase_done_next: "Más opciones",
    domain_purchase_done_eyebrow: "Compra completada",
    domain_purchase_done_renews: "Registrado hasta el {{date}}",
    domain_purchase_done_address_hint:
      "Envía y recibe correo en tu@{{domain}}.",
    domain_purchase_done_dns_hint:
      "Apunta tu dominio a un sitio web o añade otros registros.",
    domain_purchase_done_registration: "Ver registro del dominio",
    domain_purchase_done_registration_hint:
      "Consulta la renovación, la renovación automática y las opciones de transferencia.",
    purchased_dns_unlock_description:
      "Para guardar cambios en tus registros DNS, confirma que eres tú. No se te volverá a pedir durante 15 minutos.",
    domain_purchase_filter_all: "Todos",
    domain_purchase_filter_available: "Disponibles",
    domain_purchase_filter_taken: "Ocupados",
    domain_purchase_sort_label: "Ordenar",
    domain_purchase_sort_relevance: "Relevancia",
    domain_purchase_sort_price_low: "Precio: de menor a mayor",
    domain_purchase_sort_price_high: "Precio: de mayor a menor",
    domain_purchase_sort_az: "Nombre: de A a Z",
    domain_purchase_sort_discount: "Mayor descuento",
    domain_purchase_show_more: "Mostrar más resultados",
    domain_purchase_results_count: "{{count}} resultados",
    domain_purchase_discount_tooltip:
      "Precio de oferta del primer año de nuestro registrador. Después se renueva a {{price}} al año.",
    domain_purchase_purchased_info:
      "Estos son los dominios que compraste a través de Aster. Los registramos por ti con privacidad WHOIS cuando el registro lo permite, configuramos todo el DNS de correo automáticamente y puedes crear direcciones en ellos de inmediato. Cada uno se renueva solo cuando tú lo apruebas. Si más adelante quieres trasladar un dominio a otro registrador, nuestro equipo de soporte gestiona la transferencia. La ICANN bloquea los registros nuevos durante sus primeros 60 días.",
    domain_purchase_dont_have: "¿No tienes un dominio? Compra uno aquí.",
    domain_purchase_sort_price: "Menor precio",
    domain_purchase_leave_title: "¿Salir de Aster Mail?",
    domain_purchase_leave_message:
      "Este enlace abre {{host}} en una pestaña nueva.",
    domain_purchase_purchased_label: "Dominios comprados",
    domain_purchase_purchased_empty: "Aún no hay dominios comprados",
    domain_purchase_renewal_empty_desc:
      "After you buy a domain, you can turn on automatic renewal here so it never lapses.",
    domain_purchase_purchased_expires: "Caduca el {{date}}",
    domain_purchase_purchased_in_progress: "Configurando...",
    domain_purchase_purchased_awaiting: "Pago pendiente",
    domain_purchase_awaiting_note:
      "Aún no hemos recibido tu pago. Finaliza el proceso de pago para completar tu pedido, o cierra esta ventana y paga más tarde desde Dominios comprados.",
    domain_purchase_done_warmup:
      "El DNS de tu dominio puede tardar hasta una hora en propagarse por internet, y los grandes proveedores de correo tratan con cautela los dominios nuevos al principio. La entregabilidad mejora a medida que tu dominio gana historial.",
    domain_purchase_create_first_address: "Crea tu primera dirección",
    domain_purchase_progress_note:
      "Estamos preparando {{domain}}. Suele tardar alrededor de un minuto.",
    domain_purchase_complete_cta: "Completar compra",
    domain_purchase_open_checkout: "Volver a abrir el pago",
    domain_purchase_cancel_payment_title: "¿Cancelar este pago?",
    domain_purchase_cancel_payment_message:
      "¿Seguro que quieres cancelar este pago del dominio personalizado?",
    domain_purchase_cancel_payment_confirm: "Cancelar pago",
    domain_purchase_cancel_payment_keep: "Mantener pago",
    domain_purchase_purchased_lapsed: "Caducado - comprar de nuevo",
    domain_purchase_error_paused:
      "Las compras de dominios están en pausa unos minutos. Vuelve a intentarlo en un momento.",
    domain_purchase_error_not_allowed:
      "Este dominio no está disponible en tu cuenta ahora mismo. Prueba con otro nombre o escribe al soporte.",
    domain_purchase_order_expired:
      "Este pedido caducó antes de pagarse. Inicia una compra nueva para conseguir el dominio.",
    domain_purchase_order_lapsed:
      "Este dominio llegó a su fecha de caducidad y ya no está activo. Cómpralo de nuevo para recuperarlo.",
    domain_purchase_terms_notice:
      "Aster registra el dominio en tu nombre a través de nuestro registrador asociado, y el precio de renovación siempre se muestra antes de pagar. Si alguna vez dejas caducar un dominio, el registrador puede cobrar una tarifa de recuperación para devolvértelo.",
    domain_purchase_terms_aster: "Términos del servicio de Aster",
    domain_purchase_terms_registrar: "Términos y condiciones de NameSilo",
    domain_purchase_terms_icann:
      "Derechos y responsabilidades del registrante de ICANN",
    domain_purchase_detail_privacy_title: "Privado por defecto",
    domain_purchase_detail_public_whois_title: "Registro WHOIS público",
    domain_purchase_whois_public_notice:
      "El registro de .{{tld}} no permite la privacidad WHOIS. Aster registra el dominio con los datos de contacto de la empresa, así que tu información personal no se publica.",
    domain_purchase_detail_setup_title: "Cero configuración",
    domain_purchase_detail_instant_title: "Listo en segundos",
    domain_purchase_detail_ownership_title: "Tuyo para siempre",
    allowlist_popup_description:
      "Los correos de este remitente o dominio nunca se marcarán como spam y siempre llegarán a tu bandeja de entrada.",
    block_sender_popup_description:
      "Los correos de este remitente se filtrarán automáticamente de tu bandeja de entrada.",
    show_badges_in_signature_description:
      "Muestra tus insignias en el área de firma de los correos salientes.",
    import_oauth_description:
      "Conecta una cuenta para importar todo su correo, incluidos los mensajes archivados, los enviados y las etiquetas. Gmail se conecta con una contraseña de aplicación, y Outlook, iniciando sesión en tu cuenta. Los buzones grandes pueden tardar unos días en importarse.",
    import_manual_step_1:
      "Exporta tus correos de tu proveedor actual como archivos MBOX, EML o PST",
    import_manual_step_2:
      "Para Gmail, usa Google Takeout. Para Outlook, exporta como PST o MBOX",
    import_manual_step_3:
      'Selecciona tu proveedor arriba y haz clic en "Manual" para subir tus archivos',
    import_manual_step_4:
      "Tus correos se cifran en tu dispositivo antes de ser almacenados",
    vacation_reply_locked:
      "Las respuestas de vacaciones te permiten enviar respuestas automáticas cuando estás ausente",
    catch_all_locked:
      "Catch-all recibe correos enviados a cualquier dirección en tu dominio",
    auto_forward_locked:
      "Reenviar automáticamente los correos entrantes a otra dirección",
    subscription_manager_locked:
      "Gestionar suscripciones a boletines y cancelar en lote",
    quiet_hours_locked:
      "Silencia las notificaciones durante las horas que elijas.",
    folder_lock_locked:
      "Proteger carpetas sensibles con una contraseña adicional",
    key_rotation_locked:
      "Establecer intervalos personalizados para la rotación automática de claves de cifrado",
    receipt_tracking_locked:
      "Extraer automáticamente detalles de compra de correos de recibos",
    add_security_key: "Agregar clave de seguridad",
    addon_limit_one_active: "Solo puede haber un complemento activo a la vez.",
    alias_local_part_placeholder: "alias",
    allowlist_tab: "Permitidos",
    attachments_suffix: "archivo(s) adjunto(s)",
    auto_delete_spam_description:
      "Eliminar spam automáticamente después de 30 días.",
    auto_forward_tab_label: "Reenvío automático",
    billing_postal: "Código postal de facturación",
    billing_postal_placeholder: "Código postal",
    trusted_image_domains_label: "Dominios de imágenes de confianza",
    trusted_image_domains_description:
      "Las imágenes se cargan automáticamente en los correos verificados de estos dominios.",
    trusted_image_domains_empty:
      "No has marcado ningún dominio como de confianza. Para añadir uno, abre un correo con imágenes ocultas.",
    trusted_image_domains_full:
      "Puedes confiar en un máximo de {{max}} dominios. Para añadir otro, elimina uno en Configuración.",
    trusted_image_domains_remove: "Eliminar {{domain}}",
    block_remote_css_description:
      "Impedir la carga de hojas de estilo externas.",
    block_remote_css_label: "Bloquear CSS remotos",
    strip_exif_on_compose_label: "Eliminar metadatos de imágenes",
    strip_exif_on_compose_description:
      "Eliminar los metadatos EXIF y otros de las imágenes antes de enviar para proteger tu ubicación e información del dispositivo",
    error_reports_title: "Informes de errores",
    send_error_reports_label: "Enviar informes de errores",
    send_error_reports_description:
      "Cuando algo falla, Aster Mail envía un informe breve con un código de error, el nombre de la función, la sección de la app en la que estabas, la versión de la app y tu plataforma. Los informes nunca incluyen tus mensajes, contactos, direcciones de correo ni contraseñas.",
    account_protection_title: "Protección de la cuenta",
    account_protection_weak: "Débil",
    account_protection_fair: "Regular",
    account_protection_partial: "Parcial",
    account_protection_strong: "Fuerte",
    account_protection_hint_weak:
      "Tu cuenta está en riesgo. Activa más opciones de protección ahora.",
    account_protection_hint_fair: "Tu cuenta necesita más protección.",
    account_protection_hint_partial:
      "Activa más opciones para una protección más sólida.",
    account_protection_hint_strong: "Tu cuenta está bien protegida.",
    account_security_percent_title:
      "La seguridad de tu cuenta es del {{percent}}%",
    account_security_review_subtitle:
      "Revisa periódicamente la configuración de seguridad de tu cuenta y actualiza tu contraseña.",
    account_security_dismiss: "Descartar",
    account_security_review_cta: "Revisar seguridad",
    account_security_dont_show_again: "No volver a mostrar",
    account_security_hide_title: "¿Ocultar la puntuación de seguridad?",
    account_security_hide_message:
      "La puntuación de seguridad dejará de aparecer en tus ajustes de seguridad.",
    protection_breakdown_title: "Desglose de protección",
    security_center_recommended: "Acciones recomendadas",
    security_center_protected: "Protegido",
    security_center_all_clear: "Todas las protecciones están activadas.",
    security_center_met_of_total: "{{met}} de {{total}} protecciones activadas",
    security_center_account: "Tu cuenta",
    security_center_protection_score: "Puntuación de protección",
    security_center_encryption_title: "Cifrado de extremo a extremo",
    security_center_encryption_detail:
      "Tu correo, tus contactos y tus archivos se cifran en tu dispositivo antes de llegar a Aster.",
    security_center_identity_key: "Clave de identidad",
    criterion_two_factor: "Autenticación de dos factores",
    criterion_recovery_email: "Correo de recuperación verificado",
    criterion_auto_lock: "Bloqueo automático",
    criterion_login_alerts: "Alertas de inicio de sesión",
    criterion_forward_secrecy: "Confidencialidad hacia adelante",
    action_recommended: "Acción recomendada",
    two_step_verification_enabled_description:
      "Tu cuenta requiere un código de verificación además de tu contraseña.",
    two_step_verification_security_key_description:
      "Activada con una llave de seguridad o una llave de acceso. Confirmas cada inicio de sesión con tu llave además de tu contraseña.",
    two_step_verification_both_description:
      "Activada con una app de autenticación y una llave de seguridad. Confirmas cada inicio de sesión con un código o tu llave además de tu contraseña.",
    two_step_verification_recommendation:
      "Activa la verificación en dos pasos para mantener tu cuenta segura incluso si roban tu contraseña.",
    no_passkeys_recommendation:
      "Agrega una clave de acceso para iniciar sesión más rápido y de forma más segura usando la biometría o el PIN de tu dispositivo.",
    password_weak_recommendation:
      "Tu contraseña podría ser más segura. Considera cambiarla por una más larga y única.",
    login_alerts_off_recommendation:
      "Activa las alertas de inicio de sesión para recibir una notificación cuando un nuevo dispositivo acceda a tu cuenta.",
    block_remote_fonts_description: "Impedir la carga de fuentes externas.",
    block_remote_fonts_label: "Bloquear fuentes remotas",
    block_remote_images_description: "Impedir la carga de imágenes externas.",
    block_remote_images_label: "Bloquear imágenes remotas",
    block_spy_pixels: "Bloquear píxeles espía",
    block_spy_pixels_description:
      "Impedir el rastreo mediante píxeles ocultos en correos.",
    block_tracking_links: "Limpiar enlaces de rastreo",
    block_tracking_links_description:
      "Limpiar parámetros de rastreo de los enlaces.",
    blocked_tab: "Bloqueados",
    browser_on_os: "{{browser}} en {{os}}",
    card_cvc: "CVC",
    card_expiry: "Fecha de vencimiento",
    card_number: "Número de tarjeta",
    cardholder_name: "Nombre del titular",
    cardholder_name_placeholder: "Nombre Apellido",
    cashapp_redirect_notice:
      "Te redirigiremos a Cash App para que apruebes este pago. Cuando lo apruebes, vuelve aquí para terminar.",
    catch_all_disabled: "Captura total desactivada",
    catch_all_enabled_toast: "Captura total activada",
    checkout_billing_email: "Correo de facturación",
    checkout_billing_postal: "Código postal de facturación",
    checkout_card_cvc: "CVC",
    checkout_card_expiry: "Fecha de vencimiento",
    checkout_card_number: "Número de tarjeta",
    checkout_cardholder_name: "Nombre del titular",
    checkout_iban: "IBAN",
    checkout_method_card: "Tarjeta de crédito",
    checkout_method_cashapp: "Cash App",
    checkout_method_crypto: "Criptomoneda",
    checkout_method_sepa: "Transferencia SEPA",
    checkout_method_wallet: "Billetera digital",
    checkout_pay_now: "Pagar ahora",
    composing_and_replies: "Redacción y respuestas",
    confirm_remove_key: "¿Eliminar esta clave de seguridad?",
    connect_modal_description:
      "Inicia sesión en {{ provider }} para importar tu correo a Aster. Los servidores de Aster descargan tus mensajes de {{ provider }} y los cifran antes de guardarlos.",
    connect_modal_privacy_note:
      "Aster solo solicita el acceso al correo que necesita para importar tu bandeja de entrada, y nunca analiza ni vende tus mensajes.",
    connect_modal_title: "Conectar {{ provider }} a Aster",
    connect_provider_name_google: "Gmail",
    connect_provider_name_microsoft: "Outlook",
    connect_provider_name_yahoo: "Yahoo",
    connect_sign_in_google: "Iniciar sesión con Google",
    connect_sign_in_microsoft: "Iniciar sesión con Microsoft",
    connect_sign_in_yahoo: "Iniciar sesión con Yahoo",
    connected_accounts_no_new_emails: "Sin correos nuevos",
    conversation_order: "Orden de conversaciones",
    conversation_order_description:
      "Elige cómo se ordenan los mensajes en las conversaciones.",
    credit_task_earned: "Ganado",
    credit_task_ios_hint_coming: "Próximamente",
    credit_task_ios_title: "Instalar en iOS",
    credit_task_refer_cta: "Referir",
    credit_task_refer_hint:
      "Gana un porcentaje de cada pago que haga tu amigo una vez que se suscriba.",
    credit_task_refer_title: "Referir a un amigo",
    credit_type_install_android: "Instalación Android",
    credit_type_install_desktop: "Instalación en escritorio",
    credit_type_install_ios: "Instalación iOS",
    credit_type_refunded: "Reembolsado",
    credit_type_spent: "Gastado",
    credit_type_clawback: "Recuperación",
    credit_type_admin_removal: "Eliminación",
    credit_type_crypto_overpayment: "Sobrepago",
    credit_type_crypto_overpayment_reversal: "Reversión de sobrepago",
    credit_type_prepaid_switch_residual: "Cambio de plan",
    credit_type_prepaid_switch_residual_reversal: "Reversión del cambio",
    credits_balance_label: "Saldo de créditos",
    credits_balance_note: "Los créditos se aplican en tu próxima renovación.",
    credits_shop_plans: "Ver planes",
    credits_subtitle: "Gana créditos refiriendo amigos.",
    credits_title: "Créditos",
    crypto_cancelled_toast: "Pago con cripto cancelado",
    crypto_modal_confirm: "Confirmar pago",
    crypto_price_unavailable:
      "El precio en cripto no está disponible para este plan. Contacta con el soporte.",
    crypto_charged_in_usd: "Se cobra en USD.",
    crypto_native_continue: "Continuar",
    crypto_native_choose_method: "Elige cómo pagar",
    crypto_native_loading_coins: "Cargando opciones de pago...",
    crypto_native_on_chain: "en {{chain}}",
    crypto_native_recommended: "Recomendado",
    crypto_native_resume_selected: "Seleccionado",
    crypto_native_status_underpaid: "Pago parcial",
    crypto_native_what_happens: "Progreso del pago",
    crypto_native_stripe_option: "Pagar con stablecoin",
    crypto_native_stripe_desc:
      "USDC y otras stablecoins a través de nuestro procesador de pagos",
    crypto_native_too_many_open:
      "Tienes demasiadas facturas de criptomonedas sin finalizar. Completa o cancela una primero.",
    crypto_native_daily_limit:
      "Has creado demasiadas facturas de criptomonedas hoy. Inténtalo de nuevo más tarde.",
    crypto_native_invoice_title: "Pagar con {{coin}}",
    crypto_native_awaiting_body:
      "Envía el importe exacto a la dirección de abajo. Esta página se actualizará automáticamente.",
    crypto_native_received_title: "Pago recibido",
    crypto_native_received_body:
      "Hemos recibido el importe completo y lo estamos procesando. No es necesario que envíes otro pago.",
    crypto_native_send_exactly: "Envía exactamente",
    crypto_native_send_remaining: "Envía el importe restante",
    crypto_native_to_address: "A esta dirección",
    crypto_native_open_wallet: "Abrir en la cartera",
    crypto_native_status_processing: "Procesando",
    crypto_native_hint_processing:
      "Este pago se está procesando. Esta página se actualiza sola, no tienes que hacer nada.",
    crypto_native_copy_invoice_ref: "Copiar referencia de la factura",
    crypto_native_no_wallet_handler:
      "No se abrió ninguna aplicación de monedero. Copia la dirección y pégala en tu monedero.",
    crypto_native_copied: "Copiado al portapapeles",
    crypto_native_network_warning:
      "Envía únicamente {{coin}} en la red {{chain}}. Enviar cualquier otro activo o usar otra red provocará la pérdida de los fondos.",
    crypto_native_usd_value_label: "Importe a pagar",
    crypto_native_usd_total_label: "Total de la factura",
    crypto_native_rate_locked:
      "Tu tipo de cambio está fijado hasta que caduque esta factura.",
    crypto_native_expires_in: "Caduca en {{time}}",
    crypto_native_status_awaiting: "Esperando el pago",
    crypto_native_status_detected: "Pago detectado",
    crypto_native_status_confirming: "Confirmando ({{current}}/{{required}})",
    crypto_native_status_confirming_short: "Confirmando",
    crypto_native_status_credited: "Pago recibido",
    crypto_native_underpaid_body:
      "Hemos recibido {{received}} de {{expected}} {{coin}}. Envía los {{remaining}} {{coin}} restantes a la misma dirección para completar esta factura.",
    crypto_native_manual_review: "En revisión",
    crypto_native_manual_review_body:
      "Tu pago necesita una comprobación manual. Abonaremos tu cuenta en breve.",
    crypto_native_transaction: "Transacción",
    crypto_native_refund_notice:
      "Si envías más del importe debido, la diferencia pasa al saldo de tu cuenta de Aster en dólares estadounidenses.",
    crypto_native_cancel_invoice: "Cancelar esta factura",
    crypto_native_cancel_failed:
      "No se pudo cancelar esta factura. Inténtalo de nuevo.",
    crypto_native_cancel_has_payment:
      "Esta factura ya recibió un pago, por lo que ya no se puede cancelar.",
    crypto_native_paid_title: "Pago completado",
    crypto_native_paid_body: "Tu plan ya está activo. Gracias.",
    crypto_native_paid_body_addon:
      "Tu complemento de almacenamiento ya está activo. Gracias.",
    crypto_native_go_to_inbox: "Ir a la bandeja de entrada",
    crypto_native_view_billing: "Volver a facturación",
    crypto_native_invoice_cancelled: "Factura cancelada",
    crypto_native_expired_title: "Esta factura ha caducado",
    crypto_native_expired_body:
      "Los tipos de cambio varían, así que esta ventana de pago se ha cerrado. Inicia un nuevo pago para continuar.",
    crypto_native_cancelled_body:
      "Este pago se canceló. No se cobró nada. Puedes iniciar un pago nuevo cuando quieras.",
    crypto_native_start_new_payment: "Iniciar un pago nuevo",
    crypto_native_check_now: "Comprobar ahora",
    crypto_native_checking: "Comprobando",
    crypto_native_check_no_change:
      "Todavía no hemos visto tu pago, pero seguimos atentos.",
    crypto_native_check_updated: "Estado del pago actualizado: {{status}}",
    crypto_native_check_failed:
      "No se pudo conectar con la red. Tu pago no se ve afectado. Inténtalo de nuevo en un momento.",
    crypto_native_last_checked: "Última comprobación a las {{time}}",
    crypto_native_copy_amount: "Copiar importe",
    crypto_native_copy_address: "Copiar dirección",
    crypto_native_verify_address:
      "Antes de enviar, compara la dirección que ves en tu monedero con la que se muestra aquí. Solo esta dirección se supervisa para tu pedido.",
    crypto_native_fee_headroom:
      "Si tu monedero descuenta la comisión de red del importe que introduces, añade un poco más para que llegue el importe completo.",
    crypto_native_network_only: "Envía solo {{coin}} en la red {{chain}}",
    crypto_native_tip_unrecoverable:
      "Los fondos enviados por otra red no se pueden recuperar.",
    crypto_native_tip_check_address:
      "Comprueba la dirección en tu billetera antes de enviar.",
    crypto_native_tip_fee:
      "Si tu billetera descuenta la comisión del importe, envía un poco más.",
    crypto_native_expired_do_not_send:
      "No envíes nada a la dirección de esta factura. Los fondos enviados ahora necesitan una revisión manual antes de poder abonarse.",
    crypto_native_not_found: "No encontramos esta factura",
    crypto_native_unavailable: "No se pudo cargar el pago",
    crypto_native_unavailable_body:
      "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo. Tu pago no se ve afectado.",
    crypto_native_pending_banner: "Tienes un pago con cripto en curso",
    crypto_native_pending_banner_action: "Reanudar el pago",
    crypto_native_pending_banner_multi:
      "Tienes {{count}} pagos con cripto en curso",
    crypto_native_back_hint:
      "Esta factura sigue abierta. Puedes retomarla desde Facturación en cualquier momento.",
    crypto_native_scan_hint: "Escanea con tu app de cartera",
    crypto_native_scan_hint_address_only:
      "Escanea con tu aplicación de billetera y luego introduce {{amount}} manualmente",
    crypto_native_network_label: "Red",
    crypto_native_confirmations_label: "Confirmaciones",
    crypto_native_confirmations_value: "{{current}} de {{required}}",
    crypto_native_received_label: "Recibido hasta ahora",
    crypto_native_invoice_ref_label: "Factura",
    crypto_native_paying_with_label: "Pagando con",
    crypto_native_cancel_confirm_title: "¿Cancelar esta factura?",
    crypto_native_cancel_confirm_body:
      "La dirección de pago dejará de supervisarse. No envíes fondos a ella después de cancelar. Puedes iniciar un nuevo pago en cualquier momento.",
    crypto_native_hint_awaiting:
      "Comprobamos la red automáticamente para encontrar tu transacción.",
    crypto_native_hint_detected:
      "Tu transacción ha llegado a la red y espera a incluirse en un bloque.",
    crypto_native_hint_confirming:
      "Esperando confirmaciones de la red. Tu plan se activa cuando terminen.",
    crypto_native_hint_confirming_addon:
      "Esperando las confirmaciones de la red. Tu complemento de almacenamiento se activa cuando terminan.",
    crypto_native_hint_credited: "Confirmado. Tu plan está activo.",
    crypto_native_hint_credited_addon:
      "Confirmado. Tu complemento de almacenamiento está activo.",
    crypto_native_time_remaining: "Tiempo restante",
    crypto_native_expiring_soon:
      "Quedan menos de 5 minutos. Si esta ventana se cierra antes de que llegue tu pago, puedes iniciar uno nuevo al precio actual.",
    crypto_native_hint_underpaid:
      "Envía el importe restante que se muestra arriba a la misma dirección para completar este pago.",
    crypto_native_hint_manual_review:
      "Nuestro equipo está revisando este pago. No necesitas hacer nada más.",
    crypto_native_connection_lost:
      "Se perdió la conexión. Reintentando automáticamente.",
    crypto_native_coins_unavailable:
      "No se pudieron cargar las opciones de pago con criptomonedas.",
    crypto_native_copy_tx_hash: "Copiar hash de la transacción",
    crypto_native_expiry_progress:
      "Tiempo restante antes de que caduque esta factura",
    crypto_native_confirmations_progress: "Confirmaciones de red",
    crypto_modal_price: "Monto: {{amount}}",
    crypto_summary_plan: "Plan",
    crypto_summary_addon: "Complemento",
    crypto_summary_length: "Duración",
    crypto_modal_title: "Pago con criptomoneda",
    crypto_no_renew_notice: "Este plan no se renueva automáticamente.",
    special_offer_crypto_one_payment:
      "El descuento del {{percent}} % solo se aplica a este pago. Los pagos posteriores con criptomonedas tienen el precio normal. Para obtenerlo durante un año completo, elige 12 meses.",
    crypto_paid_until: "Pagado hasta el {{date}} (cripto)",
    card_declined_title: "Tu último pago con tarjeta no se completó",
    card_declined_insufficient_funds:
      "Tu banco rechazó el pago porque la cuenta no tenía fondos suficientes. Prueba con otra tarjeta o paga con criptomonedas más abajo.",
    card_declined_expired_card:
      "Tu tarjeta ha caducado. Usa una tarjeta con una fecha de caducidad vigente o paga con criptomonedas más abajo.",
    card_declined_card_details:
      "Alguno de los datos de la tarjeta no coincide. Revisa el número, la fecha de caducidad y el código de seguridad, o paga con criptomonedas más abajo.",
    card_declined_card_not_supported:
      "Tu banco no admite este pago. Muchas tarjetas prepago no sirven para una suscripción. Prueba con una tarjeta de débito o crédito, o paga con criptomonedas más abajo.",
    card_declined_contact_bank:
      "Tu banco rechazó el pago sin decirnos el motivo. Ponte en contacto con tu banco o paga con criptomonedas más abajo.",
    card_declined_authentication_required:
      "Tu banco te pidió que aprobaras el pago y no se aprobó. Vuelve a intentarlo y apruébalo cuando tu banco te lo pida, o paga con criptomonedas abajo.",
    card_declined_try_again:
      "Tu banco no pudo procesar el pago en ese momento. Espera unos minutos y vuelve a intentarlo, o paga con criptomonedas abajo.",
    card_declined_limit_exceeded:
      "El pago superó el límite de gasto de tu tarjeta. Pide a tu banco que aumente el límite, usa otra tarjeta o paga con criptomonedas abajo.",
    checkout_decline_insufficient_funds:
      "Tu banco rechazó el pago porque la cuenta no tiene fondos suficientes. No se realizó ningún cargo. Prueba con otra tarjeta u otro método de pago.",
    checkout_decline_expired_card:
      "Esta tarjeta ha caducado. No se realizó ningún cargo. Introduce una tarjeta vigente o elige otro método de pago.",
    checkout_decline_card_details:
      "Algunos datos de la tarjeta no coinciden con los de tu banco. Revisa el número, la fecha de caducidad, el código de seguridad y el código postal, y vuelve a intentarlo.",
    checkout_decline_card_not_supported:
      "Tu banco no permite usar esta tarjeta para suscripciones, y muchas tarjetas prepago no son compatibles. No se realizó ningún cargo. Prueba con una tarjeta de débito o crédito, o elige otro método de pago.",
    checkout_decline_contact_bank:
      "Tu banco rechazó el pago. No se realizó ningún cargo. Prueba con otra tarjeta u otro método de pago, o pide a tu banco que apruebe el pago y vuelve a intentarlo.",
    checkout_decline_try_again:
      "Tu banco no pudo procesar el pago en este momento. No se realizó ningún cargo. Espera un momento y vuelve a intentarlo.",
    checkout_decline_limit_exceeded:
      "Este pago supera el límite de gasto de tu tarjeta. No se hizo ningún cargo. Pide a tu banco que aumente el límite o prueba otra tarjeta u otro método de pago.",
    checkout_decline_switch_card: "Pagar con tarjeta",
    checkout_decline_switch_wallet: "Pagar con Apple Pay o Google Pay",
    checkout_decline_switch_cashapp: "Pagar con Cash App",
    checkout_decline_switch_crypto: "Pagar con criptomonedas",
    checkout_too_many_attempts:
      "Tu banco rechazó varios intentos, así que los pagos están en pausa en este proceso de pago. No se realizó ningún cargo. Cierra el pago y vuelve a intentarlo más tarde, o paga con criptomonedas.",
    crypto_pay_button: "Pagar con cripto",
    crypto_pay_now: "Pagar ahora con cripto",
    crypto_renew_link: "Renovar",
    crypto_select_term:
      "Selecciona un periodo. Se te cobrará una sola vez en USDC y tu plan estará activo hasta el final del periodo. No se renueva automáticamente.",
    crypto_success_toast: "Pago con cripto confirmado",
    crypto_term_12mo: "12 meses",
    crypto_term_1mo: "1 mes",
    crypto_term_24mo: "24 meses",
    crypto_term_3mo: "3 meses",
    crypto_term_6mo: "6 meses",
    custom_domains_suffix: "dominio(s) personalizado(s)",
    delete_domain_cooldown:
      "Después de eliminar este dominio, no podrás volver a añadirlo durante 30 días.",
    delete_domain_title: "¿Eliminar {{domain}}?",
    delete_domain_warning:
      "Todas las direcciones de este dominio dejan de recibir correo en cuanto lo quitas. No se puede deshacer.",
    desktop_bridge_description_short: "Descarga Aster Bridge para tu equipo.",
    desktop_bridge_description:
      "Usa Aster con Thunderbird, Apple Mail, Outlook o cualquier cliente IMAP/JMAP. Aster Bridge se ejecuta en tu equipo, descifra tu correo ahí y lo pasa a tu cliente de correo.",
    desktop_bridge_install_hint:
      "Aster Bridge debe estar instalado y en ejecución. Descárgalo en Ajustes > Bridge.",
    desktop_bridge_not_opened:
      "Aster Bridge no se abrió. Comprueba que esté instalado y en ejecución, o descárgalo en Ajustes > Bridge.",
    desktop_bridge_opening: "Abriendo Aster Bridge...",
    desktop_bridge_set_up: "Configurar {{ client }}",
    bridge: "Bridge",
    bridge_description:
      "Conecta Aster a cualquier cliente de correo IMAP o SMTP",
    bridge_download_windows: "Descargar para Windows",
    bridge_download_msi: "MSI",
    bridge_app_name: "Aster Bridge",
    bridge_windows_name: "Windows",
    bridge_windows_desc:
      "Descarga el instalador y ejecuta Aster Bridge en tu equipo con Windows.",
    bridge_linux_name: "Linux",
    bridge_linux_desc:
      "Paquetes AppImage, .deb y .rpm disponibles para las principales distribuciones.",
    bridge_linux_cta: "Descargar AppImage",
    bridge_linux_deb_link: ".deb",
    bridge_linux_rpm_link: ".rpm",
    bridge_linux_pacman_link: "Arch Linux",
    bridge_linux_appimage_arm64_link: "AppImage (ARM64)",
    bridge_linux_deb_arm64_link: ".deb (ARM64)",
    bridge_linux_rpm_arm64_link: ".rpm (ARM64)",
    bridge_other_formats: "Otros formatos",
    bridge_arch_x64: "x86-64",
    bridge_arch_arm64: "ARM64",
    bridge_format_msi_desc:
      "Para instalaciones gestionadas con directivas de grupo",
    bridge_format_appimage_desc: "Funciona en la mayoría de distribuciones",
    bridge_format_deb_desc: "Debian, Ubuntu y derivadas",
    bridge_format_rpm_desc: "Fedora, RHEL y openSUSE",
    bridge_format_pacman_desc: "Arch Linux y derivadas",
    bridge_download_started: "Descarga iniciada",
    bridge_download_failed: "La descarga no se inició. Inténtalo de nuevo.",
    bridge_support_help_desc:
      "Guías de configuración y respuestas a preguntas frecuentes",
    bridge_support_discord_desc:
      "Pregunta al equipo y a otras personas que usan Aster",
    bridge_support_reddit_desc:
      "Sigue los anuncios y participa en las conversaciones",
    bridge_support_github_desc:
      "Consulta el código fuente e informa de un problema",
    bridge_all_platforms: "Todas las plataformas",
    bridge_upgrade_headline: "Usa tu cliente de correo favorito con {{ plan }}",
    bridge_upgrade_benefit_clients:
      "Y casi cualquier otra aplicación de correo. Si es compatible con IMAP y SMTP, funciona con Aster Bridge.",
    bridge_upgrade_benefit_local:
      "Se ejecuta en local, así que tu correo sigue cifrado",
    bridge_upgrade_benefit_platforms: "Disponible en Windows, macOS y Linux",
    bridge_upgrade_benefit_cli:
      "Incluye una versión de línea de comandos para servidores",
    bridge_cli_download_windows: "Descargar archivo para Windows",
    bridge_cli_download_macos: "Descargar archivo para macOS",
    bridge_cli_download_linux: "Descargar archivo para Linux",
    bridge_cli_install_hint:
      "Descarga el archivo para tu plataforma, extráelo y mueve el binario a tu PATH.",
    bridge_cli_install_hint_windows:
      "Descarga el archivo, extráelo y añade la carpeta a tu PATH.",
    bridge_cli_copy_command: "Copiar los comandos de instalación",
    bridge_cli_shell_powershell: "PowerShell",
    bridge_cli_shell_terminal: "Terminal",
    bridge_upgrade_summary:
      "Aster Bridge está incluido en Star y en todos los planes superiores.",
    bridge_cli_docs_link: "Leer la guía de línea de comandos",
    bridge_cli_name: "Línea de comandos",
    bridge_cli_desc:
      "Ejecuta los mismos servidores sin ventana, en un servidor o por SSH.",
    bridge_cli_windows_link: "Windows",
    bridge_cli_macos_link: "macOS",
    bridge_cli_linux_link: "Linux (x86-64)",
    bridge_cli_linux_arm64_link: "Linux (ARM64)",
    bridge_macos_name: "macOS",
    bridge_macos_desc:
      "Descarga el DMG universal para Mac con Apple Silicon o Intel.",
    bridge_macos_cta: "Descargar para macOS",
    bridge_coming_soon: "Muy pronto",
    bridge_info_link: "Más información",
    bridge_popover_description:
      "Una app ligera que se ejecuta en tu equipo. Descifra tu correo localmente y lo ofrece mediante IMAP y SMTP estándar, para que cualquier cliente de correo pueda conectarse.",
    bridge_installations: "Instalaciones conectadas",
    bridge_installations_description:
      "Cada entrada es una app Bridge vinculada a su cuenta. Revocarla desconecta todos los clientes de correo que usan esa instalación.",
    bridge_installations_empty: "No hay instalaciones de Bridge conectadas.",
    bridge_revoke_title: "¿Revocar instalación?",
    bridge_revoke_message:
      "Esto desconectará {{ name }} y todos los clientes de correo que lo usan. Puede reconectarse volviendo a vincular Bridge.",
    bridge_revoke_all_message:
      "Esto desconectará todas las instalaciones de Bridge y los clientes de correo que las usan.",
    bridge_active_now: "Activo ahora",
    bridge_support_title: "¿Necesita ayuda?",
    bridge_support_description:
      "Obtenga ayuda para configurar Aster Bridge con su cliente de correo.",
    bridge_support_help: "Centro de ayuda",
    bridge_support_discord: "Comunidad de Discord",
    bridge_support_x: "Seguir en X",
    bridge_support_github: "GitHub",
    bridge_support_reddit: "Reddit",
    desktop_bridge_title: "Cliente de correo de escritorio",
    desktop_bridge_upgrade_cta: "Actualizar",
    desktop_bridge_upgrade_description:
      "El bridge de escritorio está disponible con planes superiores.",
    desktop_bridge_upgrade_title:
      "Bridge de escritorio - Actualización requerida",
    dev_active_count: "Activo: {{count}}",
    dev_checking: "Verificando...",
    dev_databases_count_one: "{{count}} base de datos",
    dev_databases_count_other: "{{count}} bases de datos",
    dev_days_ago: "Hace {{count}} día(s)",
    dev_encryption_label: "Cifrado",
    dev_hours_ago: "Hace {{count}} hora(s)",
    dev_key_exchange_label: "Intercambio de claves",
    dev_keys_count: "{{count}} clave(s)",
    dev_keys_count_one: "{{count}} clave",
    dev_less_than_one_hour: "Menos de una hora",
    dev_loaded_ago: "Cargado hace {{time}}",
    dev_minutes_ago: "Hace {{count}} minuto(s)",
    dev_none: "Ninguno",
    dev_none_registered: "Ninguno registrado",
    dev_password_kdf_label: "KDF de contraseña",
    dev_seconds_ago: "Hace {{count}} segundo(s)",
    dev_signatures_label: "Firmas",
    dev_unavailable: "No disponible",
    dev_unknown: "Desconocido",
    dev_unregistered: "No registrado",
    dev_unsupported: "No compatible",
    disconnect_button: "Desconectar",
    disconnect_confirm:
      "¿Desconectar esta cuenta? Los correos sincronizados de esta cuenta permanecen en tu bandeja de entrada, a menos que decidas eliminarlos.",
    disconnect_delete_messages_label: "Eliminar mensajes importados",
    disconnect_delete_messages_label_count:
      "Eliminar también sus {{ count }} correos importados",
    disconnect_delete_messages_label_count_one:
      "Eliminar también su {{ count }} correo importado",
    disconnect_success: "Cuenta desconectada",
    disconnect_deleted_success:
      "Cuenta desconectada, {{ count }} correos eliminados",
    disconnect_deleted_success_one:
      "Cuenta desconectada, {{ count }} correo eliminado",
    disconnect_title: "Desconectar cuenta",
    discount_first_month: "Primer mes con descuento",
    discount_first_year: "Primer año con descuento",
    dkim_rotated:
      "Clave DKIM renovada. Añade el nuevo registro DNS que aparece abajo en tu registrador.",
    dkim_rotated_warning_body:
      "La renovación cambia el selector, así que el nombre de host de abajo es distinto al de tu registro DKIM anterior. Crea un nuevo registro TXT en este host. No edites el registro anterior. Mantenlo hasta que la verificación se complete; después puedes quitarlo.",
    dkim_rotated_warning_title: "Renovación DKIM requerida",
    domain_pending_hint:
      "Para configurar tus registros DNS y verificar tu dominio, haz clic en Continuar configuración.",
    domain_placeholder: "ejemplo.com",
    downgrade_scheduled: "Degradación programada",
    email_aliases_suffix: "alias de correo",
    email_label: "Correo",
    encrypted_storage_suffix: "de almacenamiento cifrado",
    error_tip_dkim:
      "El registro de firma es largo. Asegúrate de pegar el valor completo sin cortarlo.",
    error_tip_dmarc:
      "Algunos proveedores de DNS añaden tu dominio automáticamente. Escribe solo _dmarc como host, no _dmarc.tudominio.com.",
    error_tip_mx:
      "El registro MX necesita prioridad 10 y debe apuntar al servidor de correo que aparece arriba.",
    error_tip_spf:
      "Si ya existe un registro SPF, combínalo con el de arriba. Dos registros SPF se anulan entre sí.",
    error_tip_txt:
      "El registro TXT necesita exactamente el valor que aparece arriba. Los cambios de DNS pueden tardar unos minutos en propagarse.",
    export: "Exportar",
    export_cancel: "Cancelar exportación",
    export_complete_bytes: "{{bytes}} exportados",
    export_complete_errors: "No se pudieron exportar {{count}} mensaje(s).",
    export_complete_skipped_undecryptable:
      "No se pudieron descifrar {{ count }} mensaje(s), por lo que no se incluyeron en este archivo.",
    export_complete_skipped_attachments:
      "No se pudieron descifrar {{ count }} archivo(s) adjunto(s), por lo que no se incluyeron en este archivo.",
    export_complete_changed_attachments:
      "{{ count }} archivos adjuntos no coinciden con los que se enviaron con sus mensajes, pero se incluyen en este archivo.",
    export_complete_errors_in_mbox_hint: "Algunos mensajes fueron omitidos.",
    export_complete_location: "Guardado en: {{location}}",
    export_cancelled_partial_saved:
      "Exportación cancelada. Archivo parcial guardado en {{ location }}.",
    export_complete_summary:
      "Se exportaron {{ count }} de {{ total }} mensajes.",
    export_description: "Exporta tus correos, contactos y configuración.",
    export_destination_chosen: "Guardando en: {{ location }}",
    export_destination_fallback_notice:
      "Tu navegador no puede guardar directamente en el disco, así que la exportación se descarga como un único archivo cuando termina.",
    export_destination_pick_file: "Elegir archivo",
    export_destination_pick_folder: "Elegir carpeta",
    export_error_no_messages_match:
      "Ningún mensaje coincide con los criterios.",
    export_error_no_vault:
      "Tu almacén de cifrado está bloqueado. Para exportar, vuelve a iniciar sesión.",
    export_error_write_partial:
      "La exportación se detuvo antes de tiempo. Tu archivo contiene los mensajes exportados hasta ahora.",
    export_error_write_fatal:
      "No se pudo escribir en el destino elegido, así que la exportación se detuvo.",
    export_format_eml_hint:
      "Un archivo .eml por mensaje en la carpeta que elijas. Cada archivo es un mensaje RFC 5322 estándar con los adjuntos incluidos.",
    export_format_eml_name: "Archivos EML",
    export_format_mbox_hint:
      "Compatible con la mayoría de los clientes de correo",
    export_format_mbox_name: "Formato MBOX",
    export_progress_bytes_written: "{{bytes}} escritos",
    export_progress_working: "Preparando tu exportación.",
    export_progress_current_folder: "Carpeta actual: {{folder}}",
    export_progress_eta: "Aproximadamente {{duration}} restante",
    export_progress_messages: "{{processed}} de {{total}} mensajes",
    export_rate_limited_paused: "Exportación pausada - límite alcanzado",
    export_reauth_failed: "Contraseña incorrecta. Inténtalo de nuevo.",
    export_step_verify_title: "Confirma que eres tú",
    export_verify_description:
      "Para preparar la exportación, confirma la contraseña de tu cuenta.",
    export_verify_submit: "Verificar",
    export_security_section_title: "Verificación requerida",
    export_security_password_row_title: "Contraseña de la cuenta y 2FA",
    export_security_password_row_body:
      "Confirmarás tu contraseña, y tu código de autenticación si 2FA está activado, antes de cada exportación.",
    export_security_vault_row_title:
      "Comprobación de la contraseña en este dispositivo",
    export_security_vault_row_body:
      "Aster Mail comprueba tu contraseña en este dispositivo antes de descifrar tu correo para exportarlo.",
    export_security_vault_row_help:
      "Esta comprobación solo se hace en este dispositivo. Usa la misma contraseña con la que inicias sesión, que también desbloquea tus claves de cifrado aquí.",
    export_security_required_badge: "Obligatorio",
    export_security_password_required_tip:
      "No puedes omitir este paso. Cada exportación te pide la contraseña y, si tienes activada la 2FA, el código de autenticación.",
    export_security_vault_required_tip:
      "No puedes omitir esta comprobación. La exportación permanece bloqueada hasta que la contraseña coincida en este dispositivo.",
    domain_empty_address_prefix: "tu",
    plan_features_see_other_plans: "Ver las funciones de otros planes",
    export_reauth_prompt:
      "Para exportar tus datos, introduce la contraseña de tu cuenta.",
    export_reauth_submit: "Verificar",
    export_scope_contacts_body:
      "Libreta de direcciones exportada en vCard 4.0 (se puede importar en Apple, Google, Thunderbird, etc.) y en JSON completo.",
    export_scope_mail_help:
      "MBOX agrupa todos los mensajes en un solo archivo; .EML guarda cada mensaje por separado. Ambos formatos funcionan con la mayoría de los clientes de correo de escritorio.",
    export_scope_contacts_title: "Contactos",
    export_scope_date_range: "Rango de fechas",
    export_scope_date_from: "Desde",
    export_scope_date_to: "Hasta",
    export_scope_empty_warning: "No hay elementos seleccionados para exportar.",
    export_scope_folders_label: "Carpetas",
    export_scope_labels_label: "Etiquetas",
    export_scope_mail_body:
      "Todos tus mensajes y adjuntos en formato MBOX o .eml estándar.",
    export_scope_mail_title: "Correos",
    export_scope_preset_all: "Todo",
    export_scope_preset_custom: "Personalizado",
    export_scope_settings_body:
      "Alias, firmas, plantillas, reglas de correo, remitentes bloqueados y permitidos, carpetas y otros datos de la cuenta.",
    export_scope_contacts_help:
      "vCard 4.0 es el formato de contacto universal que la mayoría de las apps importan directamente. El archivo JSON adicional conserva campos que vCard no puede almacenar.",
    export_scope_settings_title: "Configuración y reglas",
    export_start_button: "Iniciar exportación",
    export_step_complete_title: "Exportación completada",
    export_step_incomplete_title: "La exportación no finalizó",
    export_incomplete_summary:
      "Se exportaron {{ count }} de {{ total }} mensajes antes de que se detuviera la exportación.",
    export_progress_messages_unknown_total: "{{processed}} mensajes exportados",
    export_complete_summary_unknown_total:
      "Se exportaron {{ count }} mensajes.",
    export_incomplete_summary_unknown_total:
      "Se exportaron {{ count }} mensajes antes de que se detuviera la exportación.",
    export_incomplete_partial_saved:
      "Tu archivo contiene los mensajes exportados hasta ahora.",
    export_complete_data_only: "Tu exportación está lista.",
    export_step_destination_title: "Destino",
    export_step_format_title: "Formato de exportación",
    export_step_progress_title: "Exportación en curso",
    export_step_reauth_title: "Confirma tu contraseña",
    export_step_scope_title: "¿Qué deseas exportar?",
    export_title: "Exportar tus datos",
    export_warning_body:
      "El archivo exportado contiene tus mensajes sin cifrar. Cualquier cosa que lea archivos en este equipo, incluida la sincronización en la nube (OneDrive, iCloud, Dropbox), puede leerlo. Guárdalo en una ubicación que no se sincronice.",
    export_warning_confirm: "Continuar",
    export_warning_title: "Antes de continuar",
    external_accounts_tab: "Cuentas externas",
    f_auto_forward: "Reenvío automático",
    f_e2ee: "Cifrado de extremo a extremo",
    f_folder_lock: "Bloqueo de carpeta",
    f_tracker_protection_long: "Protección contra rastreo",
    f_zero_knowledge: "Arquitectura de acceso cero",
    failed_create_import_job:
      "No se pudo iniciar tu importación. Inténtalo de nuevo. Tus correos actuales están a salvo.",
    failed_to_load_allowlist:
      "No se pudo cargar tu lista de permitidos. Inténtalo de nuevo.",
    failed_to_load_blocklist:
      "No se pudo cargar tu lista de bloqueados. Inténtalo de nuevo.",
    feature_tracker_protection: "Protección contra rastreo",
    ghost_alias_active: "Activo",
    ghost_alias_expire_now: "Expirar ahora",
    ghost_alias_max_extension_toast:
      "Este alias fantasma ya alcanzó su vida útil máxima de 90 días y no se puede extender más.",
    ghost_alias_expire_confirm_title: "¿Caducar este alias fantasma?",
    ghost_alias_expire_confirm_message_named:
      "No podrás recuperar {{address}} después de que caduque. Su periodo de gracia dura hasta el {{date}}.",
    delete_aliases_confirmation_count:
      "¿Eliminar {{count}} alias? No se puede deshacer.",
    delete_alias_confirmation_named:
      "¿Eliminar {{address}}? No se puede deshacer.",
    delete_address_confirmation_named:
      "¿Eliminar {{address}}? No se puede deshacer.",
    alias_directory_delete_title: "Eliminar directorio",
    alias_directory_delete_message:
      "¿Eliminar el directorio {{address}}? El correo dirigido a direcciones nuevas de este patrón deja de llegar. Los alias que este directorio ya creó siguen funcionando.",
    ghost_alias_expire_confirm_message:
      "No podrás recuperar este alias después de que caduque. Su periodo de gracia dura hasta el {{date}}.",
    ghost_alias_expired_grace: "Expirado - período de gracia",
    ghost_alias_expires_in: "Expira en {{days}} día(s)",
    ghost_alias_extend: "Extender",
    ghost_alias_grace_until: "Período de gracia hasta el {{date}}",
    ghost_aliases_description: "Alias temporales que expiran automáticamente.",
    ghost_aliases_empty: "No hay alias fantasma activos.",
    ghost_aliases_compose_cta: "Redactar con Modo Fantasma",
    ghost_aliases_this_month: "{{ count }} este mes",
    ghost_aliases_usage_tip: "{{current}} de {{max}} alias fantasma usados",
    ghost_aliases_title: "Alias fantasma",
    images_section_title: "Imágenes",
    import_delete_confirm_description:
      "Esto elimina todos los correos importados en esta tarea. Puedes volver a importarlos más tarde y no se omitirá ninguno. No se puede deshacer.",
    import_delete_confirm_title: "¿Eliminar esta importación?",
    import_folder_prep_status:
      "Preparando carpetas... ({{ done }}/{{ total }})",
    import_source_csv: "Archivo CSV",
    import_source_eml: "Archivos EML",
    import_source_gmail: "Gmail",
    import_source_mbox: "Archivo MBOX",
    import_source_outlook: "Outlook",
    import_source_pst: "Archivo PST",
    import_stage_cancel: "Cancelar",
    import_stage_importing_emails: "Importando correos...",
    import_stage_setting_up_folders: "Configurando carpetas...",
    import_status_cancelled: "Cancelado",
    import_status_completed: "Completado",
    import_status_failed: "Fallido",
    import_status_pending: "Pendiente",
    import_status_processing: "En proceso",
    instructions_for_provider: "Instrucciones para {{provider}}",
    invoice_status_disputed: "Disputado",
    invoice_status_draft: "Borrador",
    invoice_status_failed: "Fallida",
    invoice_status_open: "Abierta",
    invoice_status_paid: "Pagada",
    invoice_status_pending: "Pendiente",
    invoice_status_refunded: "Reembolsado",
    invoice_status_reversed: "Revertido",
    invoice_status_uncollectible: "Incobrable",
    invoice_status_void: "Anulada",
    invoice_status_voided: "Anulado",
    key_name_placeholder: "Nombre de la clave",
    key_source_autocrypt: "Autocrypt",
    key_source_cached: "En caché",
    key_source_dane: "DANE",
    key_source_keyserver: "Servidor de claves público",
    key_source_unknown: "Desconocido",
    key_source_aster: "Aster Mail",
    key_source_wkd: "WKD",
    last_used: "Último uso",
    mail_rules_suffix: "regla(s) de correo",
    n_minutes: "{{count}} minuto(s)",
    n_skipped: "{{count}} omitido(s)",
    name_your_key: "Nombra tu clave",
    navigation_panel: "Panel de navegación",
    need_help_link: "¿Necesitas ayuda?",
    never_used: "Nunca usada",
    newest_first: "Más recientes primero",
    no_security_keys: "No hay claves de seguridad registradas.",
    security_keys_desktop_note:
      "Las claves de seguridad se pueden agregar en la aplicación web de Aster en app.astermail.org. Aún puedes ver y eliminar las claves existentes aquí.",
    passkeys_desktop_note:
      "Las llaves de acceso se pueden agregar en la aplicación web de Aster en app.astermail.org. Aún puedes ver y eliminar las llaves de acceso existentes aquí.",
    passkeys_open_in_browser: "Abrir en el navegador",
    app_lock_pin: "Bloqueo por PIN",
    app_lock_pin_description:
      "Pide un PIN antes de mostrar Aster Mail en este navegador. Oculta tu correo a otras personas que usan este dispositivo, pero no cifra los datos almacenados aquí.",
    app_lock_choose_digits: "Elegir longitud del PIN",
    app_lock_digits_4: "4 dígitos",
    app_lock_digits_6: "6 dígitos",
    app_lock_digits_8: "8 dígitos",
    app_lock_set_pin: "Establecer PIN",
    app_lock_confirm_pin: "Confirmar PIN",
    app_lock_pin_mismatch: "Los PINs no coinciden. Inténtalo de nuevo.",
    app_lock_enabled_toast: "Bloqueo de app activado",
    app_lock_disabled_toast: "Bloqueo de app desactivado",
    app_lock_change_pin: "Cambiar PIN",
    app_lock_enter_to_disable: "Introduce tu PIN para desactivar el bloqueo",
    app_lock_enter_to_change: "Introduce tu PIN actual para continuar",
    app_lock_wrong_pin: "PIN incorrecto",
    app_lock_locked_out_for:
      "Demasiados intentos. Vuelve a intentarlo en {{s}}s.",
    vanguard_title: "Aster Vanguard",
    vanguard_description:
      "Protección avanzada para periodistas, activistas y cuentas de alto riesgo.",
    vanguard_info:
      "Aster Vanguard añade protección adicional para periodistas, activistas, abogados y cualquier persona con mayor riesgo. Incluye bloqueo de app con PIN y modo de bloqueo.",
    vanguard_active: "Vanguard activo",
    vanguard_learn_more: "Más información",
    vanguard_enable: "Activar Vanguard",
    vanguard_disable: "Desactivar Vanguard",
    vanguard_requires_nova: "Requiere plan Nova o superior",
    vanguard_upgrade_cta: "Actualizar a Nova",
    vanguard_what_you_get: "Qué obtienes:",
    vanguard_feature_app_lock: "Bloqueo de app con PIN",
    vanguard_feature_app_lock_desc:
      "Bloquea la app con un PIN cuando te alejas",
    vanguard_feature_enhanced_monitoring: "Monitoreo de seguridad mejorado",
    vanguard_feature_enhanced_monitoring_desc:
      "Protecciones adicionales para tu cuenta",
    vanguard_confirm_disable_title: "¿Desactivar Aster Vanguard?",
    vanguard_confirm_disable_desc:
      "Se quitará tu bloqueo de app con PIN y se desactivarán las demás protecciones de Vanguard. Puedes volver a activar Vanguard cuando quieras.",
    vanguard_enabled_toast: "Aster Vanguard activado",
    vanguard_disabled_toast: "Aster Vanguard desactivado",
    lockdown_title: "Modo de bloqueo",
    lockdown_description:
      "Bloquea el contenido externo, oculta las vistas previas de las notificaciones, pausa la sincronización en tiempo real e impide que se abran los enlaces. Puedes seguir copiando enlaces.",
    lockdown_active: "Modo de bloqueo activo",
    lockdown_enable: "Activar el modo de bloqueo",
    lockdown_disable: "Desactivar el modo de bloqueo",
    lockdown_enabled_toast: "Modo de bloqueo activado",
    lockdown_disabled_toast: "Modo de bloqueo desactivado",
    lockdown_confirm_disable_title: "¿Desactivar el modo de bloqueo?",
    lockdown_confirm_disable_desc:
      "El contenido externo, los enlaces y las vistas previas de las notificaciones vuelven a funcionar. Puedes volver a activar el modo de bloqueo cuando quieras.",
    lockdown_notification_generic: "Mensaje nuevo",
    lockdown_content_blocked_note: "Modo de bloqueo activo",
    lockdown_link_warning_title: "Abriendo un enlace externo",
    lockdown_link_warning_body: "Esto revelará tu dirección IP a:",
    lockdown_info:
      "El modo de bloqueo impide que los correos que lees contacten con otros servidores. Las imágenes, fuentes y estilos externos no se cargan, las notificaciones no muestran el contenido y la sincronización en tiempo real se pausa. Los enlaces no se abren, pero puedes copiarlos.",
    lockdown_badge: "Bloqueo",
    lockdown_must_disable_first:
      "Para desactivar Vanguard, primero desactiva el modo de bloqueo.",
    oauth_folders_error:
      "No se pudo terminar de configurar tus carpetas. Inténtalo de nuevo.",
    oauth_folders_partial:
      "{{count}} carpetas no terminaron de configurarse; el resto está listo para usar.",
    oauth_folders_partial_one:
      "{{count}} carpeta no terminó de configurarse; el resto está listo para usar.",
    oauth_folders_ready: "Carpetas sincronizadas",
    oauth_reason_account_creation_failed:
      "No se pudo terminar de configurar tu cuenta vinculada. Inténtalo de nuevo.",
    oauth_reason_email_not_found:
      "No se pudo obtener tu dirección de correo del proveedor. Inténtalo de nuevo. Si sigue fallando, usa la opción de IMAP manual.",
    oauth_reason_session_expired:
      "La sesión de inicio de sesión ha caducado. Inténtalo de nuevo.",
    oauth_reason_encryption_error:
      "No se pudo proteger la conexión. Inténtalo de nuevo. Si el problema continúa, escribe a hello@astermail.org.",
    oauth_reason_expired_state:
      "El enlace de conexión ha caducado. Empieza de nuevo para volver a conectar.",
    oauth_reason_internal_error:
      "Se ha producido un error en el servidor. Inténtalo de nuevo en un momento.",
    oauth_reason_invalid_provider:
      "No se reconoce este proveedor. Elige un proveedor compatible de la lista.",
    oauth_reason_invalid_state:
      "La sesión de conexión ya no es válida. Empieza de nuevo para volver a conectar.",
    oauth_reason_missing_code:
      "El inicio de sesión no terminó en el lado del proveedor. Inténtalo de nuevo.",
    oauth_reason_missing_state:
      "No se pudo verificar la solicitud de conexión. Empieza de nuevo e inténtalo otra vez.",
    oauth_reason_provider_denied:
      "El otro proveedor no aceptó la conexión. Intenta conectar de nuevo o revisa la cuenta con ese proveedor.",
    oauth_reason_provider_not_configured:
      "Este proveedor aún no está configurado en Aster. Si necesitas ayuda, escribe a hello@astermail.org.",
    oauth_reason_token_exchange_failed:
      "La conexión no se completó. Inténtalo de nuevo. Tus otras cuentas no han cambiado.",
    oauth_reason_unknown: "Se ha producido un error. Inténtalo de nuevo.",
    oauth_reason_wrong_account:
      "La conexión se inició desde otra cuenta de Aster Mail. Inicia sesión con esa cuenta e inténtalo de nuevo.",
    oauth_setting_up_folders: "Configurando carpetas...",
    oldest_first: "Más antiguos primero",
    or_pay_with_card: "O pagar con tarjeta",
    finish_plan_setup_title: "Termina de configurar tu plan {{plan}}",
    finish_plan_setup_message:
      "Cerraste el pago antes de completarlo. Tu cuenta sigue en el plan gratuito hasta que termines.",
    finish_plan_setup_action: "Terminar la configuración",
    yearly_switch_title: "Cambia al plan anual y ahorra {{amount}} al año",
    yearly_switch_body:
      "Ahora pagas {{monthly}} al mes. Con el plan anual equivale a {{yearly_monthly}} al mes, y tu próxima factura se ajusta por el tiempo que ya pagaste.",
    yearly_switch_action: "Cambiar al plan anual",
    win_back_offer_title: "Tu {{discount}} te espera",
    win_back_offer_expires_today: "Hoy es el último día para usarlo.",
    win_back_offer_expires_tomorrow: "Termina mañana.",
    win_back_offer_expires_in: "Termina en {{days}} días.",
    win_back_offer_auto_applied:
      "El descuento ya está en tu cuenta, así que el pago lo aplica por ti. Código {{code}}.",
    win_back_offer_action: "Elegir un plan",
    payment_processing_delayed:
      "El procesamiento del pago puede tardar unos minutos.",
    pdf: "PDF",
    per_two_years: "cada dos años",
    plan_f_alias_avatars: "Avatares de alias",
    plan_f_mail_rules: "{{value}} filtros y reglas de correo",
    plan_f_tracker_protection: "Protección contra rastreo",
    promo_forever: "Se aplica durante toda la suscripción",
    promo_once_reverts:
      "Se aplica solo a tu {{period}}, luego vuelve a {{price}}{{interval}}",
    promo_then_reverts:
      "Luego vuelve a {{price}}{{interval}} después de {{months}} meses",
    provider_cf_add_mx:
      "Haz clic en Add Record, selecciona MX, establece la prioridad y pega los valores de abajo",
    provider_cf_add_record:
      "Haz clic en Add Record, selecciona TXT y pega los valores de abajo",
    provider_cf_add_txt_record:
      "Haz clic en Add Record, selecciona TXT y pega los valores de abajo",
    provider_cf_login: "Inicia sesión en el panel de Cloudflare",
    provider_cf_save: "Guarda los cambios",
    provider_cf_select_domain: "Selecciona tu dominio",
    provider_gd_add_mx:
      "Haz clic en Add, selecciona MX, establece la prioridad e introduce los valores de abajo",
    provider_gd_add_record:
      "Haz clic en Add, selecciona TXT e introduce los valores de abajo",
    provider_gd_add_txt:
      "Haz clic en Add, selecciona TXT e introduce los valores de abajo",
    provider_gd_login: "Inicia sesión en tu cuenta de GoDaddy",
    provider_gd_manage_dns: "Ve a My Products > tu dominio > DNS > Manage",
    provider_gd_save: "Guarda los cambios",
    provider_nc_add_mx:
      "Haz clic en Add New Record, selecciona MX, establece la prioridad e introduce los valores de abajo",
    provider_nc_add_record:
      "Haz clic en Add New Record, selecciona TXT e introduce los valores de abajo",
    provider_nc_add_txt:
      "Haz clic en Add New Record, selecciona TXT e introduce los valores de abajo",
    provider_nc_advanced_dns: "Accede al DNS avanzado",
    provider_nc_login: "Inicia sesión en tu cuenta de Namecheap",
    provider_nc_save: "Guarda los cambios",
    reading_and_conversations: "Lectura y conversaciones",
    record_not_detected:
      "Todavía no se encontró este registro DNS. Los cambios pueden tardar unos minutos en propagarse, así que vuelve a comprobarlo en breve.",
    academic_discount_title: "Descuento para estudiantes y periodistas",
    academic_discount_description:
      "30 % de descuento en planes individuales para estudiantes y periodistas verificados.",
    academic_intro:
      "Verifica tu correo académico para recibir un código personal de 30 % de descuento en los planes Star, Nova y Supernova.",
    academic_email_placeholder: "tu@universidad.edu",
    academic_send_verification: "Enviar verificación",
    academic_sending: "Enviando...",
    academic_verification_sent:
      "Correo de verificación enviado. Revisa tu bandeja académica.",
    academic_pending_title: "Verificación pendiente",
    academic_pending_description:
      "Enviamos un enlace de verificación a tu correo académico. El enlace caduca en 24 horas.",
    academic_resend: "Reenviar correo",
    academic_resend_cooldown: "Reenviar en {{ seconds }} s",
    academic_code_ready_title: "Tu código de descuento",
    academic_use_at_checkout:
      "El código se aplica automáticamente al pagar. También puedes introducirlo manualmente.",
    academic_terms:
      "30 % de descuento durante 12 meses en planes individuales. Canjealo en un plazo de 90 días.",
    academic_verified_toast:
      "Correo académico verificado. Tu código de descuento está listo.",
    academic_failed_toast:
      "No se pudo verificar tu correo. Puede que el enlace haya caducado. Solicita uno nuevo.",
    academic_invalid_email:
      "Usa una dirección de correo académica, como una que termine en .edu o .ac.uk. Si tu universidad usa otro dominio, contacta con soporte.",
    academic_email_in_use: "Este correo académico ya se usa para un descuento.",
    academic_request_failed:
      "No se pudo enviar el correo de verificación. Inténtalo de nuevo.",
    academic_copy_failed: "No se pudo copiar el código.",
    academic_captcha_required: "Completa el desafío captcha.",
    academic_captcha_unavailable:
      "Aster Mail no puede verificar tu solicitud ahora mismo. Inténtalo de nuevo más tarde o solicita el descuento desde la web.",
    academic_too_many_attempts:
      "Has enviado demasiadas solicitudes de verificación. Inténtalo de nuevo más tarde.",
    academic_no_pending_request:
      "Tu solicitud de verificación ya no está pendiente. Vuelve a introducir tu correo académico.",
    academic_journalist_hint:
      "¿Periodista? Contacta con soporte con tus credenciales de prensa para recibir tu código.",
    refer_a_friend: "Referir a un amigo",
    referral_email_body:
      "Hola:\n\nLlevo un tiempo usando Aster Mail y me gusta mucho. Almacena tu correo cifrado con claves que solo tú tienes, así que quienes lo gestionan no pueden leer tu buzón.\n\nSi quieres probarlo, este es mi enlace de invitación:\n\n{{ referral_link }}\n\nAmbos recibimos {{ amount }} de almacenamiento adicional cuando empieces a usarlo, así que tú también sacas algo.\n\nUn saludo",
    referral_email_subject: "Deberías probar Aster Mail",
    referral_how_it_works: "Cómo funciona",
    referral_loading_contacts: "Cargando contactos...",
    referral_no_contacts:
      "No se encontraron contactos. Añade contactos primero.",
    referral_rewards: "Tus recompensas",
    referral_step_earn:
      "Cada uno recibe {{ amount }} de almacenamiento adicional, hasta {{ max }}.",
    referral_step_share:
      "Comparte tu enlace de invitación con amigos, familiares o compañeros.",
    referral_step_signup: "Crean una cuenta con tu enlace y empiezan a usarla.",
    registered: "Registrado",
    remote_image_loading: "Carga de imágenes remotas",
    remote_image_loading_description:
      "Controla cuándo se cargan las imágenes remotas.",
    remote_images_always: "Siempre cargar",
    remote_images_ask: "Preguntar",
    remote_images_never: "Nunca cargar",
    image_cache_label: "Guardar las imágenes cargadas en este dispositivo",
    image_cache_description:
      "Guarda las imágenes que cargas, cifradas en este dispositivo, para que al volver a abrir un mensaje no se envíe nada al remitente.",
    image_prefetch_label: "Cargar imágenes al recibir correo",
    image_prefetch_description:
      "Descarga las imágenes a través de Aster en cuanto el correo nuevo llega a este dispositivo, para que los remitentes no sepan cuándo lo abres.",
    image_prefetch_unavailable:
      "Disponible cuando las imágenes remotas se cargan automáticamente y las imágenes guardadas están activadas.",
    image_cache_clear_label: "Imágenes guardadas",
    image_cache_clear_description:
      "Elimina todas las imágenes guardadas en este dispositivo.",
    image_cache_clear_button: "Borrar",
    image_cache_cleared: "Imágenes guardadas borradas",
    remove_key: "Eliminar clave",
    rotate_dkim_description:
      "Genera una nueva clave de firma DKIM. Esto crea un nuevo registro DNS en un nuevo nombre de host que debes publicar en tu registrador.",
    rotate_dkim_key: "Renovar clave DKIM",
    rotate_label: "Renovar",
    rotate_dkim_description_managed:
      "Genera una nueva clave de firma DKIM. Aster Mail actualiza el registro DNS por ti.",
    rotate_dkim_confirm_title: "¿Renovar la clave DKIM?",
    rotate_dkim_confirm_managed:
      "Aster Mail crea una nueva clave DKIM para {{domain}} y actualiza su registro DNS por ti. No necesitas cambiar nada.",
    rotate_dkim_confirm_manual:
      "Aster Mail crea una nueva clave DKIM para {{domain}} y firma tu correo con ella de inmediato. Añade el nuevo registro TXT en tu proveedor de DNS. Hasta que lo publiques, las comprobaciones DKIM del correo que envías pueden fallar.",
    dkim_rotated_auto_published:
      "Clave DKIM renovada. Aster Mail actualizó el registro DNS por ti.",
    security_key_registered: "Clave de seguridad registrada",
    security_key_removed: "Clave de seguridad eliminada",
    security_keys: "Claves de seguridad",
    security_keys_description:
      "Usa claves de seguridad físicas o llaves de acceso para iniciar sesión",
    select_color: "Seleccionar color {{name}}",
    send_referral_to_contacts: "Enviar un correo a todos los contactos",
    show_signature_separator: "Separador de firma",
    show_signature_separator_description:
      "Agregar una linea separadora '--' sobre la firma en los correos salientes.",
    show_aster_branding: "Mostrar marca Aster",
    show_aster_branding_description: "Mostrar el logo de Aster en tu firma.",
    show_aster_branding_free_note:
      "La marca Aster es obligatoria con el plan gratuito.",
    sidebar_width: "Ancho de la barra lateral",
    sidebar_width_description: "Ajusta el ancho de la barra lateral.",
    smtp_host_placeholder: "smtp.ejemplo.com",
    spam_filter_enabled: "Activar filtro de spam",
    spam_filter_enabled_description:
      "Detecta el spam automáticamente y muévelo a tu carpeta de spam. Desactívalo si prefieres gestionar el spam manualmente.",
    spam_settings_load_failed:
      "Tus ajustes de spam no se cargaron, por lo que estos valores podrían no coincidir con tu cuenta.",
    dev_mode_needs_unlock:
      "Desbloquea tu bóveda para cambiar el modo de desarrollador.",
    translate_languages_keep_one:
      "Mantén al menos un idioma para la traducción.",
    spam_sensitivity_description: "Ajusta la sensibilidad del filtro de spam.",
    status_active: "Activo",
    status_dns_pending: "DNS pendiente",
    status_suspended: "Suspendido",
    status_verifying: "Verificando",
    stop_sync_description:
      "¿Detener la sincronización? Los correos que ya se importaron permanecen en tu buzón.",
    stop_sync_title: "Detener sincronización",
    storage_format_ipfs_hint:
      "IPFS privado guarda tus archivos cifrados según el hash de su contenido en los servidores propios de Aster. No está conectado a la red IPFS pública, y solo tus claves pueden descifrar tus archivos.",
    subscription_activated: "Suscripción activada",
    switch_billing_loss:
      "Cambiar a facturación mensual te costará {{amount}} extra al año.",
    sync_15_min: "15 minutos",
    sync_1_hour: "1 hora",
    sync_2_hours: "2 horas",
    sync_30_min: "30 minutos",
    sync_5_min: "5 minutos",
    sync_6_hours: "6 horas",
    sync_progress_count: "{{processed}} de {{total}} correos importados",
    sync_progress_preparing: "Preparando...",
    sync_checking_new: "Buscando correo nuevo…",
    sync_result_imported: "{{ count }} correos nuevos importados",
    sync_result_imported_one: "{{ count }} correo nuevo importado",
    sync_result_up_to_date: "Todo al día. No hay correos nuevos.",
    sync_stopped: "Sincronización detenida",
    purging_progress:
      "Eliminando correos importados… {{ current }} de {{ total }}",
    purging_simple: "Eliminando correos importados…",
    time_format_12h: "12 horas (AM/PM)",
    time_format_24h: "24 horas",
    tracking_protection_enabled: "Protección contra rastreo activada",
    tracking_protection_enabled_description:
      "Los enlaces de rastreo y píxeles espía serán bloqueados.",
    tracking_protection_title: "Protección contra rastreo",
    trusted_2fa_description:
      "Los dispositivos que marcaste como de confianza omiten la verificación en dos pasos durante 30 días. Un cambio de contraseña invalida al instante todos los dispositivos de confianza.",
    trusted_2fa_empty: "No hay sesiones verificadas en dos pasos.",
    trusted_2fa_expires: "Expira {{when}}",
    trusted_2fa_last_used: "Último uso: {{when}}",
    trusted_2fa_revoke: "Revocar",
    trusted_2fa_revoke_all: "Revocar todas",
    trusted_2fa_revoke_confirm:
      "Este dispositivo necesitara un codigo de verificacion la proxima vez que inicies sesion.",
    trusted_2fa_revoke_all_confirm:
      "Todos los dispositivos de confianza necesitaran un codigo de verificacion la proxima vez que inicien sesion.",
    trusted_2fa_revoked_all_toast: "Todas las sesiones verificadas revocadas",
    trusted_2fa_revoked_toast: "Sesión revocada",
    trusted_2fa_title: "Sesiones verificadas en dos pasos",
    trusted_devices: "Dispositivos de confianza",
    trusted_devices_created: "Vinculado",
    trusted_devices_description:
      "Gestiona los dispositivos autorizados a acceder a tu cuenta sin verificación en dos pasos.",
    trusted_devices_empty: "No hay dispositivos de confianza registrados.",
    trusted_devices_last_seen: "Última actividad",
    trusted_devices_never: "Nunca",
    trusted_devices_revoke: "Revocar",
    trusted_devices_revoke_all: "Revocar todos",
    trusted_devices_revoke_all_confirm:
      "¿Revocar todos los dispositivos de confianza?",
    trusted_devices_revoked_all_toast: "Se revocaron todos los dispositivos",
    trusted_devices_revoke_confirm: "¿Revocar {{ name }}?",
    two_factor_auth_disabled: "Autenticación en dos pasos desactivada",
    upgrade: "Actualizar",
    upgrade_buy_storage: "Comprar almacenamiento",
    upgrade_generic_resource: "Actualiza para acceder a esta función",
    upgrade_inline_card_description:
      "Para liberar espacio, mejora tu plan o quita algunos elementos.",
    upgrade_inline_card_title: "Has alcanzado el límite de tu plan",
    upgrade_modal_description_generic:
      "Has alcanzado un límite de tu plan actual. Mejora tu plan para tener más.",
    upgrade_modal_description_specific:
      "Has alcanzado el límite de {{resource}} en el plan {{plan}}. Mejora tu plan para tener más.",
    upgrade_headroom_title: "Obtén más {{resource}}",
    upgrade_headroom_subtitle:
      "Usas {{current}} de {{max}} {{resource}} en {{plan}}. Mejora tu plan para aumentar el límite.",
    upgrade_modal_title: "Has alcanzado el límite de tu plan",
    plan_picker_limit_subtitle:
      "Alcanzaste el límite de {{resource}} en {{plan}}.",
    plan_picker_generic_subtitle: "Alcanzaste un límite de tu plan.",
    plan_picker_storage_subtitle:
      "El correo nuevo está en pausa hasta que liberes espacio o actualices tu plan.",
    plan_picker_family_link: "Ver planes familiares",
    plan_picker_individual_link: "Ver planes individuales",
    plan_required_for_aliases:
      "Plan {{plan}} necesario para más alias de correo",
    plan_required_for_domains:
      "Plan {{plan}} necesario para más dominios personalizados",
    plan_required_for_templates:
      "Plan {{plan}} necesario para más plantillas de correo",
    plan_required_for_signatures: "Plan {{plan}} necesario para más firmas",
    plan_required_for_filters:
      "Plan {{plan}} necesario para más filtros personalizados",
    plan_required_for_categories:
      "Plan {{plan}} necesario para categorías personalizadas",
    plan_required_for_linked_accounts:
      "Plan {{plan}} necesario para más cuentas con sesión iniciada",
    plan_required_for_synced_accounts:
      "Plan {{plan}} necesario para más cuentas sincronizadas",
    plan_required_for_send_only_accounts:
      "Plan {{plan}} necesario para más cuentas solo de envío",
    plan_required_for_folders: "Plan {{plan}} necesario para más carpetas",
    plan_required_for_storage:
      "Plan {{plan}} necesario para más almacenamiento",
    plan_required_for_advanced_aliases:
      "Plan {{plan}} necesario para la configuración avanzada de alias",
    plan_required_for_alias_photos:
      "Plan {{plan}} necesario para fotos de alias",
    plan_required_for_alias_rules:
      "Plan {{plan}} necesario para reglas de alias",
    plan_required_for_external_relay:
      "Plan {{plan}} necesario para el reenvío externo",
    plan_required_for_auto_delete:
      "Plan {{plan}} necesario para vaciar spam y papelera automáticamente",
    plan_required_for_auto_forwarding:
      "Plan {{plan}} necesario para el reenvío automático",
    plan_required_for_catch_all:
      "Plan {{plan}} necesario para direcciones comodín",
    plan_required_for_priority_support:
      "Plan {{plan}} necesario para el soporte prioritario",
    plan_required_for_quiet_hours:
      "Plan {{plan}} necesario para las horas de silencio",
    plan_required_for_remove_branding:
      "Plan {{plan}} necesario para quitar la marca de Aster",
    plan_required_for_vacation_reply:
      "Plan {{plan}} necesario para respuestas de vacaciones",
    plan_required_for_directories:
      "Plan {{plan}} necesario para directorios de alias",
    plan_required_for_contact_merge:
      "Plan {{plan}} necesario para combinar contactos duplicados",
    plan_required_for_key_rotation:
      "Plan {{plan}} necesario para la rotación personalizada de claves",
    plan_required_for_encrypted_export:
      "Plan {{plan}} necesario para la exportación cifrada",
    plan_required_for_mta_sts:
      "Plan {{plan}} necesario para el alojamiento de MTA-STS",
    plan_required_for_locked_folders:
      "Plan {{plan}} necesario para carpetas protegidas con contraseña",
    plan_required_for_dedicated_support:
      "Plan {{plan}} necesario para el soporte dedicado",
    plan_required_for_early_access:
      "Plan {{plan}} necesario para el acceso anticipado",
    plan_required_for_receipt_tracking:
      "Plan {{plan}} necesario para el seguimiento de recibos y envíos",
    plan_required_for_primary_renames:
      "Plan {{plan}} necesario para cambiar tu dirección principal",
    plan_required_for_display_address:
      "Se requiere el plan {{plan}} para elegir una dirección visible",
    plan_required_for_sender_pinning:
      "Plan {{plan}} necesario para fijar remitentes",
    plan_required_for_reverse_contacts:
      "Plan {{plan}} necesario para más contactos inversos",
    upgrade_perk_aliases: "Más alias",
    upgrade_perk_domains: "Dominios personalizados",
    upgrade_perk_features: "Funciones avanzadas",
    upgrade_perk_storage: "Más almacenamiento",
    upgrade_view_plans: "Ver planes",
    usage_filters: "Filtros personalizados",
    usage_custom_categories: "Categorías personalizadas",
    username_placeholder: "nombre de usuario",
    vacation_n_replies_sent: "{{count}} respuestas enviadas",
    vacation_one_reply_sent: "1 respuesta automática enviada",
    vacation_reply_count_one: "{{count}} respuesta enviada",
    vacation_reply_count_other: "{{count}} respuestas enviadas",
    vacation_reply_last: "Última respuesta: {{date}}",
    vacation_reply_tab_label: "Respuesta automática",
    verify_all_records: "Verificar todos los registros",
    view_dns_records: "Ver registros DNS",
    search_placeholder: "Buscar en la configuración...",
    theme_sync_across_devices: "Sincronizar el tema entre dispositivos",
    theme_sync_across_devices_description:
      "Desactívalo para usar un tema distinto en este dispositivo.",
    hide_scrollbars: "Ocultar barras de desplazamiento",
    hide_scrollbars_description:
      "Oculta las barras de desplazamiento en todos tus dispositivos. Puedes seguir desplazándote por las listas y los mensajes.",
    setup_2fa: "Configurar",
    product_updates: "Novedades del producto",
    product_updates_description:
      "Recibe un mensaje cuando Aster lance una actualización destacada",
    product_updates_info:
      "Los avisos de seguridad y de políticas siempre llegan, incluso con esta opción desactivada. Aster no registra si abres estos mensajes ni si haces clic en ellos.",
    product_updates_turned_off:
      "Las novedades del producto están desactivadas. Puedes volver a activarlas aquí.",
    product_updates_save_failed:
      "No se guardó tu preferencia de novedades del producto. Inténtalo de nuevo.",
    special_offers: "Ofertas especiales",
    special_offers_description:
      "Muestra ofertas ocasionales de planes con descuento en la aplicación. Si lo desactivas, no ves ofertas y no se te cuenta en los resultados de las ofertas.",
    special_offers_save_failed:
      "No se guardó tu preferencia de ofertas especiales. Inténtalo de nuevo.",
    criterion_passkey: "Clave de acceso registrada",
    criterion_recovery_codes: "Códigos de recuperación guardados",
    criterion_read_receipts_off: "Confirmaciones de lectura desactivadas",
    send_read_receipts_label: "Enviar confirmaciones de lectura",
    send_read_receipts_description:
      "Permite que los remitentes sepan cuándo abres sus mensajes.",
    alias_captcha_required: "Para crear un alias, completa el captcha.",
    attach_public_key_title: "Adjuntar la clave pública a todos los correos",
    attach_public_key_description: "Añade tu clave pública PGP como archivo .asc cuando tienes una clave para la dirección de envío. Los correos programados no la incluyen.",
    obscure_subject_title: "Ocultar el asunto en el correo cifrado",
    obscure_subject_description:
      "Sustituye el asunto visible por tres puntos cuando un mensaje está cifrado y lleva el asunto real dentro de la parte cifrada",
    info_obscure_subject_title: "Ocultar el asunto en el correo cifrado",
    info_obscure_subject_description:
      "Los asuntos suelen viajar sin cifrar, así que cualquiera que maneje el mensaje puede leerlos. Con esta opción activada, un mensaje cifrado sale con tres puntos en lugar del asunto, y el asunto real queda protegido dentro de la parte cifrada. Los destinatarios cuya app de correo admite cabeceras protegidas ven el asunto real. El resto ve tres puntos en la lista y encuentra el asunto al principio del mensaje, así que actívalo solo si aceptas esa contrapartida.",
    browse_folder: "Elegir carpeta",
    money_back_guarantee: "Garantía de devolución de 30 días",
    plan_every_plan_includes:
      "Todos los planes incluyen cifrado de extremo a extremo, almacenamiento de acceso cero y apps de código abierto.",
    cancel_anytime: "Cancela cuando quieras",
    billed_annually: "con facturación anual",
    save_annually_hint: "Ahorra un 20 % con el plan anual",
    billing_checkout_cancelled:
      "Pago cancelado. No se te ha cobrado nada. Puedes volver a intentarlo cuando quieras desde Ajustes.",
    upgrade_resume_title: "Completa tu mejora de plan",
    upgrade_resume_description:
      "Saliste del proceso de pago antes de pagar. Retoma donde lo dejaste.",
    referral_your_discount: "Tu descuento",
    referral_discount_active: "Activo",
    referral_discount_redeemed: "Canjeado",
    referral_discount_expired: "Caducado",
    referral_discount_auto_apply:
      "Se aplica automáticamente al pagar. No hace falta introducirlo.",
    referral_discount_expires: "Caduca el {{ date }}",
    invite_storage_line:
      "Ambos recibís {{ amount }} de almacenamiento adicional",
    invite_storage_note:
      "Crea tu cuenta gratuita con este enlace. El almacenamiento llega a las dos cuentas cuando empieces a usar la tuya.",
    invite_discount_note:
      "Además, un {{ percent }}% de descuento si algún día pasas a un plan de pago.",
    invite_cta_create_account_storage: "Crear mi cuenta gratuita",
    invite_friends: "Invitar a amigos",
    invite_sidebar_earned: "{{ amount }} conseguidos",
    referral_storage_headline:
      "Consigue {{ amount }} de almacenamiento por cada amigo que se una",
    referral_storage_subhead:
      "Tu amigo también recibe {{ amount }}. El almacenamiento llega cuando empieza a usar su cuenta, hasta {{ max }}.",
    referral_storage_earned_badge: "{{ amount }} conseguidos",
    referral_active_referrals: "Activas",
    referral_share_button: "Compartir invitación",
    referral_show_qr: "Mostrar código QR",
    referral_hide_qr: "Ocultar código QR",
    referral_qr_hint:
      "Apunta la cámara de un teléfono a este código para abrir la invitación.",
    referral_qr_alt: "Código QR de tu enlace de invitación a Aster Mail",
    referral_share_title: "Únete a mí en Aster Mail",
    referral_share_message:
      "Uso Aster Mail para tener correo cifrado de extremo a extremo. Únete con mi enlace y ambos recibimos {{ amount }} de almacenamiento adicional.",
    referral_shared: "Invitación compartida",
    referral_message_copied: "Mensaje de invitación copiado",
    referral_bonus_gauge_label: "Almacenamiento conseguido",
    referral_bonus_max: "Máximo: {{ value }}",
    referral_status_active: "Activa",
    referral_email_all_contacts_hint:
      "Envía un mensaje a cada contacto de tu libreta de direcciones.",
    referral_claim_title: "¿Te invitaron?",
    referral_claim_description:
      "Introduce el código de tu invitación y ambos recibiréis {{ amount }} de almacenamiento adicional. Tienes hasta el {{ date }} para añadirlo.",
    referral_claim_placeholder: "Código de invitación",
    referral_claim_button: "Añadir código",
    referral_claim_success:
      "Invitación añadida. Tu almacenamiento llega cuando lleves un par de días usando Aster Mail.",
    referral_claim_invalid: "Ese código de invitación no es válido.",
    referral_commission_headline:
      "Gana el {{ percent }}% de cada pago que hagan tus amigos",
    referral_commission_subhead:
      "Comparte tu enlace. Cuando un amigo se suscriba, ganarás una parte de cada pago que haga mientras siga suscrito.",
    referral_step_earn_commission:
      "Cuando se suscriban, ganas el {{ percent }}% de cada pago que hagan.",
    referral_share_message_plain:
      "Uso Aster Mail para correo cifrado de extremo a extremo. Únete con mi enlace.",
    referral_email_body_plain:
      "Hola:\n\nLlevo un tiempo usando Aster Mail y me gusta mucho. Almacena tu correo cifrado con claves que solo tú tienes, así que quienes lo gestionan no pueden leer tu buzón.\n\nSi quieres probarlo, este es mi enlace de invitación:\n\n{{ referral_link }}\n\nUn saludo",
    referral_claim_window_closed:
      "El plazo para añadir un código de invitación a esta cuenta ha terminado.",
    referral_claim_already: "Esta cuenta ya tiene una invitación asociada.",
    referral_claim_self: "No puedes usar tu propio código de invitación.",
    domain_purchase_not_released:
      "La compra de dominios todavía no está disponible. Llegará en una futura actualización.",
    domain_step_ownership_title: "Demuestra que este dominio es tuyo",
    domain_step_mx_title: "Recibe correo en tu dominio",
    domain_step_spf_title: "Autoriza a Aster a enviar correo por ti",
    domain_step_dkim_title: "Firma el correo que envías",
    domain_step_dmarc_title: "Impide que otros se hagan pasar por ti",
    domain_step_tlsrpt_title: "Recibe informes de fallos de cifrado",
    domain_health_ok_title: "{{domain}} funciona",
    domain_connect_field_type: "Tipo",
    domain_connect_host_blank: "Déjalo en blanco o escribe @",
    domain_connect_at_hint:
      "@ significa {{domain}} en sí. Si tu proveedor de DNS no acepta @, deja este campo en blanco.",
    domain_connect_status_found: "Encontrado",
    domain_connect_record_found: "Registro encontrado",
    domain_connect_moving_next: "Pasando al siguiente paso",
    domain_connect_not_found_title: "Aún no se encuentra",
    domain_connect_not_found_body:
      "Los cambios de DNS pueden tardar unos minutos en aparecer. Vuelve a comprobarlo en breve.",
    domain_connect_progress: "{{verified}} of {{total}} records verified.",
    domain_connect_using_domain: "Aster usará {{domain}}",
    domain_connect_howto_signin:
      "Inicia sesión donde gestionas el DNS de tu dominio. Suele ser la empresa a la que compraste el dominio.",
    domain_connect_howto_open:
      "Abre la configuración de DNS y añade un registro nuevo.",
    domain_connect_howto_fill:
      "Elige {{type}} como tipo de registro y copia el nombre de host y el valor de arriba en los campos correspondientes.",
    domain_connect_howto_fill_mx:
      "Elige MX como tipo de registro y copia el nombre de host, la prioridad y el servidor de correo de arriba en los campos correspondientes.",
    domain_connect_howto_save:
      "Guarda el registro y haz clic en Comprobar ahora.",
    domain_connect_ownership_description:
      "Añade este registro TXT para que Aster pueda confirmar que el dominio es tuyo. Los demás registros se comprueban cuando se encuentra este.",
    domain_connect_status_missing: "Aún no se encuentra",
    domain_connect_status_checking: "Comprobando",
    domain_connect_status_waiting: "Aún sin comprobar",
    domain_connect_how_to: "Cómo añadirlo",
    domain_connect_intro:
      "Usa un dominio que ya tengas para tus direcciones de correo. Después añades algunos registros DNS y Aster los comprueba por ti.",
    domain_connect_no_domain: "¿No tienes un dominio?",
    domain_connect_buy_link: "Compra uno en Aster",
    domain_connect_title: "Conectar {{domain}}",
    domain_connect_done_title: "{{domain}} está conectado",
    domain_connect_done_body:
      "Tu dominio está listo. Ya puedes crear direcciones que lo usen.",
    domain_connect_saved_note:
      "Todos los registros obligatorios están configurados.",
    domain_connect_finish_later: "Terminar más tarde",
    domain_connect_check_now: "Comprobar ahora",
    domain_health_ok_body:
      "Puedes enviar y recibir correo en este dominio, y tus mensajes van firmados para que lleguen a la bandeja de entrada.",
    domain_health_warning_title:
      "El correo funciona, pero puede acabar en spam",
    domain_health_warning_body:
      "Recibes correo en este dominio. Completa los puntos siguientes para que también confíen en los mensajes que envías.",
    domain_health_critical_title: "No estás recibiendo correo",
    domain_health_critical_body:
      "El correo enviado a este dominio no llega a Aster. Corrige el punto siguiente y la entrega se reanuda en unos minutos.",
    domain_health_unknown_title: "No se pudo leer tu DNS",
    domain_health_unknown_body:
      "Esto suele significar que los registros cambiaron hace poco y todavía no se han propagado. Aster sigue comprobándolo.",
    domain_health_recheck: "Comprobar ahora",
    domain_health_checking: "Comprobando",
    domain_health_last_checked: "Última comprobación a las {{when}}",
    domain_health_auto_checking:
      "Se comprueba de nuevo automáticamente cada pocos segundos",
    domain_check_mx_label: "Recepción de correo",
    domain_check_spf_label: "Permiso para enviar",
    domain_check_dkim_label: "Firma de mensajes",
    domain_check_dmarc_label: "Protección contra suplantación",
    domain_check_mx_pass:
      "El correo enviado a este dominio llega a tu bandeja de entrada de Aster.",
    domain_check_spf_pass:
      "Otros proveedores aceptan el correo que Aster envía por ti.",
    domain_check_dkim_pass:
      "El correo que envías va firmado, así que no se considera falsificado.",
    domain_check_dmarc_pass:
      "Nadie más puede enviar correo haciéndose pasar por tu dominio.",
    domain_check_unknown:
      "Todavía no se pudo leer este registro. Seguimos comprobando.",
    domain_check_generic_failure:
      "Este registro todavía no está bien configurado. Añade el registro siguiente para solucionarlo.",
    domain_reason_mx_missing:
      "Todavía nadie puede escribirte. Tu dominio no tiene ruta de correo, así que los mensajes rebotan al remitente.",
    domain_reason_mx_points_elsewhere:
      "El correo va a tu proveedor anterior, no a Aster. Elimina los registros MX antiguos para que los mensajes lleguen a esta bandeja.",
    domain_reason_mx_shared:
      "Parte de tu correo puede llegar a {{detail}} en lugar de a Aster, porque ese registro MX tiene la misma prioridad o una mayor. Elimínalo para que todo tu correo llegue a esta bandeja.",
    domain_reason_spf_missing:
      "El correo que envías puede rechazarse o marcarse como spam, porque nada indica a los demás proveedores que Aster puede enviar por ti.",
    domain_reason_spf_missing_include:
      "Tu dominio ya tiene un registro SPF, pero no incluye a Aster. Añade Aster o el correo que envíes puede rechazarse.",
    domain_reason_spf_duplicate_records:
      "Tienes más de un registro SPF. Los proveedores los ignoran todos, así que combínalos en uno solo.",
    domain_reason_dkim_missing_or_stale:
      "El correo que envías no va firmado, así que parece falsificado. Añade el registro de firma para que se confíe en tus mensajes.",
    domain_hint_dkim_truncated:
      "Tu registro DKIM está cortado, algo que ocurre cuando un proveedor de DNS limita los valores a 255 caracteres. Pega el valor completo o usa una clave más corta.",
    domain_hint_dkim_quoted:
      "Tu registro DKIM contiene comillas. Quítalas y pega el valor en una sola línea.",
    domain_hint_dkim_other_key:
      "Tu registro DKIM contiene otra clave. Sustituye su valor por el que se muestra aquí.",
    domain_reason_dmarc_missing:
      "Cualquiera puede enviar correo haciéndose pasar por tu dominio. Añade este registro cuando los dos anteriores funcionen.",
    domain_fix_show_record: "Mostrar el registro que hay que añadir",
    domain_fix_hide_record: "Ocultar el registro",
    domain_provider_detected: "Tu DNS lo gestiona {{provider}}",
    domain_provider_open: "Abrir {{provider}}",
    crypto_rate_notice:
      "Cuando eliges una moneda, fijamos un tipo de cambio y te mostramos el importe exacto que debes enviar. El tipo se mantiene 60 minutos en todas las redes. No se te cobra nada hasta que envías el pago tú mismo.",
    crypto_exchange_warning:
      "Paga desde una cartera que controles. Si envías fondos desde un exchange o un servicio de intercambio, el pago llega desde una dirección que no es tuya y el procesador no puede asociarlo a tu pedido. Completa el pago dentro del tiempo que indica la página de pago.",
    crypto_energy_toggle: "Consumo energético de estas redes",
    crypto_energy_btc:
      "Bitcoin: entre 700 y 1400 kWh estimados por transacción. Fuente: Cambridge Bitcoin Electricity Consumption Index, 2026.",
    crypto_energy_eth:
      "Ethereum: entre 0,01 y 0,05 kWh estimados por transacción, y las redes que liquidan en ella, como Base, consumen aún menos. Fuente: Ethereum Foundation, citando a CCRI, 2026.",
    crypto_energy_l2:
      "Las redes que agrupan transacciones y las liquidan juntas en Ethereum, como Base, consumen bastante menos que una transacción en la red principal de Ethereum. No tenemos una fuente primaria que respaldaríamos para dar una cifra única, así que no publicamos ninguna.",
    crypto_energy_xmr:
      "Monero: usa prueba de trabajo y se mina con procesadores de uso general. No hemos encontrado una cifra actual que respaldaríamos, así que no publicamos ninguna.",
    crypto_energy_caveat:
      "Son estimaciones de terceros, no mediciones propias, y las cifras por transacción son objeto de debate. No hacemos ninguna afirmación medioambiental sobre ningún método de pago.",
    crypto_native_rate_label: "Tipo de cambio",
    crypto_native_last_checked_label: "Última comprobación",
    crypto_native_rate_value: "Tipo aplicado: 1 {{coin}} = {{rate}}",
    crypto_native_commit_notice:
      "Elige una moneda para fijar tu tipo de cambio. Después envías el pago tú mismo desde tu propio monedero.",
    feature_1000_emails: "1000 correos",
    fam_kids_tab: "Niños",
    fam_kids_title: "Direcciones reservadas para niños",
    fam_kids_subtitle:
      "Reserva ahora una dirección para tu hijo y deja que complete la configuración más adelante con su propia contraseña.",
    fam_kids_seats_used: "{{used}} de {{max}} plazas familiares en uso",
    fam_kids_reserve_btn: "Reservar una dirección",
    fam_kids_seats_full:
      "Tu grupo familiar está completo. Libera una plaza para reservar otra dirección.",
    fam_kids_empty: "Todavía no hay direcciones reservadas.",
    fam_kids_username_label: "Dirección",
    fam_kids_username_ph: "su nombre de usuario",
    fam_kids_info_title: "Direcciones reservadas para niños",
    fam_kids_info_desc:
      "La dirección queda reservada para tu hijo y bloqueada para el resto. Más adelante, tu hijo o tú completáis la configuración con una contraseña privada. Así se crea una cuenta real de acceso cero que se une a tu familia automáticamente.",
    fam_kids_nickname_label: "Apodo (opcional)",
    fam_kids_nickname_ph: "por ejemplo, Juanito",
    fam_kids_storage_label: "Almacenamiento para esta dirección",
    fam_kids_checking: "Comprobando disponibilidad...",
    fam_kids_available: "Disponible",
    fam_kids_taken: "Ya está en uso",
    fam_kids_reserved_taken: "Ya está reservada",
    fam_kids_invalid: "No es un nombre de usuario válido",
    fam_kids_consent_label:
      "Confirmo que soy el padre, la madre o el tutor legal de este menor y doy mi consentimiento para crearle una cuenta.",
    fam_kids_consent_required:
      "Confirma el consentimiento parental para continuar.",
    fam_kids_link_hint:
      "Cualquiera con el enlace puede configurar esta dirección. Compártelo solo con tu hijo y vuelve a generarlo si se filtra.",
    fam_kids_create: "Reservar",
    fam_kids_creating: "Reservando...",
    fam_kids_cancel: "Cancelar",
    fam_kids_created: "Dirección reservada · enlace copiado",
    fam_kids_address_reserved: "Dirección reservada",
    fam_kids_create_failed:
      "No se pudo reservar esa dirección. Inténtalo de nuevo.",
    fam_kids_copy_link: "Copiar enlace de configuración",
    fam_kids_link_copied: "Enlace de configuración copiado",
    fam_kids_regenerate: "Volver a generar el enlace",
    fam_kids_regenerated: "Se generó un enlace nuevo",
    fam_kids_setup_now: "Configurar ahora",
    fam_kids_release: "Liberar",
    fam_kids_released: "Reserva liberada",
    fam_kids_release_confirm:
      "¿Liberar esta dirección reservada? Volverá a estar disponible para todo el mundo.",
    fam_kids_status_reserved: "Reservada",
    fam_kids_status_claimed: "Activa",
    fam_kids_claimed_active: "Cuenta configurada y unida a tu familia",
    fam_kids_load_failed:
      "No se pudieron cargar las reservas. Inténtalo de nuevo.",
    fam_kids_claim_setup_for: "Configurando {{address}}",
    fam_kids_claim_intro:
      "Elige una contraseña para terminar de configurar esta dirección familiar.",
    fam_kids_claim_invalid_title: "Este enlace ya no es válido",
    fam_kids_claim_invalid_body:
      "Este enlace ha caducado, ya se usó o se retiró. Pide uno nuevo a quien gestiona la familia.",
    fam_kids_claim_signed_in_title: "Has iniciado sesión en otra cuenta",
    fam_kids_claim_signed_in_body:
      "Este enlace configura una cuenta infantil nueva. Ábrelo en una ventana privada o de incógnito, o cópialo para usarlo en el dispositivo de tu hijo.",
    fam_kids_release_modal_title: "¿Liberar esta dirección?",
    fam_kids_release_modal_body:
      "{{address}} volverá a estar disponible para que cualquiera lo registre. Esta acción no se puede deshacer.",
    fam_kids_release_btn: "Liberar",
    fam_org_event_address_reserved: "Dirección reservada",
    fam_org_event_reservation_released: "Reserva liberada",
    fam_org_event_shared_mailbox_created: "Buzón compartido creado",
    fam_org_event_shared_mailbox_deleted: "Buzón compartido eliminado",
    fam_org_event_shared_mailbox_grant_added:
      "Acceso al buzón compartido concedido",
    fam_org_event_shared_mailbox_grant_revoked:
      "Acceso al buzón compartido retirado",
    fam_org_event_shared_mailbox_rotated: "Claves del buzón compartido rotadas",
    fam_org_event_consent_request_created: "Consentimiento solicitado",
    fam_org_event_consent_declined: "Consentimiento rechazado",
    fam_org_event_consent_all_accepted: "Consentimiento completado",
    fam_org_activity_address_reserved:
      "{{actor}} reservó una dirección para un niño",
    fam_org_activity_reservation_released:
      "{{actor}} liberó una dirección reservada",
    fam_org_activity_shared_mailbox_created:
      "{{actor}} creó un buzón compartido",
    fam_org_activity_shared_mailbox_deleted:
      "{{actor}} eliminó un buzón compartido",
    fam_org_activity_shared_mailbox_grant_added:
      "{{actor}} concedió acceso a un buzón compartido",
    fam_org_activity_shared_mailbox_grant_revoked:
      "{{actor}} retiró el acceso a un buzón compartido",
    fam_org_activity_shared_mailbox_rotated:
      "{{actor}} rotó las claves de un buzón compartido",
    fam_org_activity_group_member_added:
      "{{actor}} añadió a {{target}} a un grupo",
    fam_org_activity_group_member_added_generic:
      "{{actor}} añadió a alguien a un grupo",
    fam_org_activity_group_member_removed:
      "{{actor}} quitó a {{target}} de un grupo",
    fam_org_activity_group_member_removed_generic:
      "{{actor}} quitó a alguien de un grupo",
    fam_org_activity_consent_request_created:
      "{{actor}} solicitó consentimiento",
    fam_org_activity_consent_declined:
      "{{actor}} rechazó una solicitud de consentimiento",
    fam_org_activity_consent_all_accepted:
      "Todos aceptaron la solicitud de consentimiento",
    sign_out_everywhere_success_one: "Sesión cerrada en {{count}} sesión más",
    sign_out_everywhere_success_other:
      "Sesión cerrada en {{count}} sesiones más",
    deleted_emails_count_one: "Se eliminó {{count}} correo",
    deleted_emails_count_other: "Se eliminaron {{count}} correos",
    external_account_count_one: "{{count}} cuenta externa",
    external_account_count_other: "{{count}} cuentas externas",
    email_count_one: "{{count}} correo",
    email_count_other: "{{count}} correos",
    allowed_senders_count_one: "{{count}} remitente permitido",
    allowed_senders_count_other: "{{count}} remitentes permitidos",
    blocked_senders_count_one: "{{count}} remitente bloqueado",
    blocked_senders_count_other: "{{count}} remitentes bloqueados",
    plan_domains_count_one: "{{count}} dominio",
    plan_domains_count_other: "{{count}} dominios",
    forwarding_rules_count_one: "{{count}} regla de reenvío",
    forwarding_rules_count_other: "{{count}} reglas de reenvío",
    export_complete_errors_one: "No se pudo exportar {{count}} mensaje.",
    export_complete_errors_other: "No se pudieron exportar {{count}} mensajes.",
    export_complete_skipped_undecryptable_one:
      "No se pudo descifrar {{count}} mensaje y quedó fuera de este archivo.",
    export_complete_skipped_undecryptable_other:
      "No se pudieron descifrar {{count}} mensajes y quedaron fuera de este archivo.",
    export_complete_skipped_attachments_one:
      "No se pudo descifrar {{count}} archivo adjunto y quedó fuera de este archivo.",
    export_complete_changed_attachments_one:
      "{{count}} archivo adjunto no coincide con los que se enviaron con su mensaje, pero se incluye en este archivo.",
    export_complete_skipped_attachments_other:
      "No se pudieron descifrar {{count}} archivos adjuntos y quedaron fuera de este archivo.",
    export_complete_changed_attachments_other:
      "{{count}} archivos adjuntos no coinciden con los que se enviaron con sus mensajes, pero se incluyen en este archivo.",
    fam_consent_body_one:
      "Este cambio es para todo tu plan familiar. Aster envía una solicitud de consentimiento a {{count}} miembro. El cambio solo se aplica cuando todos los miembros lo aceptan.",
    fam_consent_body_other:
      "Este cambio es para todo tu plan familiar. Aster envía una solicitud de consentimiento a {{count}} miembros. El cambio solo se aplica cuando todos los miembros lo aceptan.",
    purge_confirm_message_one:
      "Esto elimina permanentemente {{count}} correo importado de {{email}}. No se puede deshacer.",
    purge_confirm_message_other:
      "Esto elimina permanentemente los {{count}} correos importados de {{email}}. No se puede deshacer.",
    alias_export_summary_one: "{{count}} entrada en {{files}}.",
    alias_export_summary_other: "{{count}} entradas en {{files}}.",
    app_lock_attempts_remaining_one: "Queda {{count}} intento",
    app_lock_attempts_remaining_other: "Quedan {{count}} intentos",
    vacation_reply_count: "{{count}} respuestas enviadas",
    vacation_n_replies_sent_one: "{{count}} respuesta enviada",
    vacation_n_replies_sent_other: "{{count}} respuestas enviadas",
    dev_databases_count: "{{count}} bases de datos",
    fam_org_activity_events_one: "{{count}} evento",
    fam_org_activity_events_other: "{{count}} eventos",
    family_activity_events_one: "{{count}} evento",
    family_activity_events_other: "{{count}} eventos",
    fam_org_2fa_banner_one:
      "{{count}} miembro no ha activado la autenticación de dos factores",
    fam_org_2fa_banner_other:
      "{{count}} miembros no han activado la autenticación de dos factores",
    family_security_warning_2fa_one:
      "{{count}} miembro no ha activado la autenticación de dos factores",
    family_security_warning_2fa_other:
      "{{count}} miembros no han activado la autenticación de dos factores",
    fam_org_sec_session_count_one: "{{count}} sesión activa",
    fam_org_sec_session_count_other: "{{count}} sesiones activas",
    fam_org_stat_seats_available_one: "{{count}} plaza disponible",
    fam_org_stat_seats_available_other: "{{count}} plazas disponibles",
    fam_org_members_count_one:
      "{{used}} de {{max}} plazas usadas · {{count}} plaza disponible",
    fam_org_members_count_other:
      "{{used}} de {{max}} plazas usadas · {{count}} plazas disponibles",
    account_paused_tooltip: "La sincronización de esta cuenta está en pausa.",
    category_info_newsletters:
      "Resúmenes y listas de correo a los que te has suscrito.",
    category_info_transactions:
      "Pedidos, pagos y recibos de tiendas y servicios.",
    category_transactions: "Compras",
    edit_account_tooltip: "Editar la cuenta",
    gmail_app_password_notice:
      "Este proveedor requiere una contraseña de aplicación. La contraseña normal de tu cuenta no funciona.",
    gmail_sync_intro:
      "Aster importa todo tu correo, incluidos los mensajes archivados, los enviados y las etiquetas. Para conectarte, crea una contraseña de aplicación y pégala en Aster.",
    gmail_sync_note_unavailable:
      "Si no ves las contraseñas de aplicación, activa la verificación en dos pasos y vuelve a comprobarlo. No están disponibles para cuentas que solo usan llaves de seguridad, cuentas del Programa de Protección Avanzada ni algunas cuentas de trabajo o de centros educativos.",
    gmail_sync_step_1:
      "Activa la verificación en dos pasos en tu cuenta si aún no está activada.",
    gmail_sync_step_2: "Crea una contraseña de aplicación y cópiala.",
    gmail_wizard_app_password_error_body:
      "La contraseña normal de tu cuenta no funciona aquí. Activa la verificación en dos pasos, crea una contraseña de aplicación y pégala arriba.",
    gmail_wizard_app_password_error_title: "No se aceptó esa contraseña",
    gmail_wizard_connect: "Conectar el buzón",
    gmail_wizard_step_1_body:
      "Tu cuenta necesita la verificación en dos pasos para crear contraseñas de aplicación. Si ya está activada, ve al siguiente paso.",
    gmail_wizard_step_2_body:
      "En la página «Contraseñas de aplicaciones», escribe un nombre como Aster y haz clic en «Crear». Copia la contraseña de 16 caracteres que aparece, porque solo se muestra una vez.",
    gmail_wizard_step_3_body:
      "Los ajustes de tu correo determinan qué mensajes puede importar Aster. En la pestaña «Etiquetas», marca «Mostrar en IMAP» para «Todos», «Enviados» y cada una de tus etiquetas. En la pestaña «Reenvío y correo POP/IMAP», ajusta los límites de tamaño de las carpetas en «No limitar» y haz clic en «Guardar cambios».",
    gmail_wizard_step_4_body:
      "Usa la dirección de la cuenta para la que creaste la contraseña de aplicación.",
    gmail_wizard_step_3_labels_action: "Abrir los ajustes de etiquetas",
    gmail_wizard_step_3_imap_action: "Abrir los ajustes de IMAP",
    gmail_wizard_step_5_title: "Pega la contraseña de aplicación",
    gmail_wizard_step_5_body:
      "Pega la contraseña de aplicación abajo, con o sin espacios. Aster la guarda cifrada y solo la usa para sincronizar este buzón.",
    gmail_wizard_import_note:
      "Aster importa todo tu correo, incluidos los mensajes archivados, los enviados y las etiquetas. Los buzones grandes pueden tardar unos días, y puedes seguir usando Aster mientras tanto.",
    not_synced_tooltip: "Esta cuenta todavía no se ha sincronizado.",
    protocol_desc_imap:
      "Trae el correo nuevo y las carpetas. Los cambios no se reflejan.",
    protocol_desc_pop3: "Trae el correo nuevo solo de tu bandeja de entrada.",
    protocol_tooltip_imap:
      "Aster trae el correo nuevo y las carpetas de esta cuenta. Los cambios, como las eliminaciones, no se reflejan en ninguna dirección.",
    protocol_tooltip_jmap:
      "JMAP es un protocolo de sincronización moderno que solo admiten unos pocos proveedores.",
    protocol_tooltip_pop3:
      "Aster trae el correo nuevo solo de la bandeja de entrada de esta cuenta. Los cambios, como las eliminaciones, no se reflejan en ninguna dirección.",
    remove_account_tooltip: "Quitar la cuenta",
    show_side_panel_description:
      "Ten los contactos y otras herramientas en un panel junto a tu correo.",
    sidebar_layout: "Diseño de la barra lateral",
    sidebar_layout_description:
      "Elige el orden de las secciones de la barra lateral y cuáles se muestran.",
    reset_sidebar_layout: "Restablecer diseño",
    sidebar_mail_section_description:
      "La bandeja de entrada siempre aparece en la barra lateral.",
    sidebar_mail_items: "Elementos de correo",
    sidebar_mail_items_description:
      "Elige qué buzones aparecen en la sección Correo.",
    sidebar_show_all_folders: "Mostrar todas las carpetas",
    sidebar_show_all_folders_description:
      "Muestra todas las carpetas en la barra lateral, no solo las cinco primeras.",
    sidebar_spam_unread_count: "Mostrar contador de no leídos en Spam",
    sidebar_spam_unread_count_description: "Muestra cuántos mensajes de Spam están sin leer, para que el correo legítimo que llegue ahí no pase desapercibido.",
    sidebar_label_unread_count:
      "Mostrar contador de no leídos en las etiquetas",
    sidebar_label_unread_count_description:
      "Muestra cuántas conversaciones de cada etiqueta están sin leer.",
    sidebar_move_section_up: "Mover {{name}} hacia arriba",
    sidebar_move_section_down: "Mover {{name}} hacia abajo",
    screener_tab: "Filtro de remitentes",
    screener_title: "Filtro de remitentes",
    screener_description:
      "Retén el correo de personas de las que aún no has recibido nada hasta que decidas.",
    screener_hold: "Retener el correo de remitentes nuevos",
    screener_hold_description: "Quien ya está en tu buzón te sigue llegando.",
    screener_scope: "Filtrar el correo enviado a",
    screener_scope_description:
      "Se omiten los alias con remitentes fijados, porque ya deciden quién les llega.",
    screener_scope_all: "Todas las direcciones",
    screener_scope_some: "Solo algunas direcciones",
    screener_scope_pinned:
      "Los remitentes fijados ya deciden quién llega a este alias",
    screener_scope_none: "Elige al menos una dirección o filtra todas.",
    screener_undecided: "Si no decides",
    screener_undecided_description:
      "Qué pasa con el correo de remitentes a los que nunca respondes.",
    screener_undecided_keep: "Seguir esperando",
    screener_undecided_30: "Eliminar después de 30 días",
    screener_undecided_90: "Eliminar después de 90 días",
    screener_notify: "Avisarme de remitentes nuevos",
    screener_notify_description:
      "Recibe una notificación cuando alguien nuevo esté esperando.",
    screener_bypass_title: "Dejar pasar sin preguntar",
    screener_bypass_description:
      "El correo de estas personas no pasa por el filtro.",
    screener_bypass_contacts: "Personas de tus contactos",
    screener_bypass_contacts_description:
      "Se comprueba en tu dispositivo. Tus contactos nunca salen de él.",
    screener_bypass_sent_to: "Personas a las que has escrito",
    screener_bypass_replies: "Respuestas a correos que enviaste",
    screener_bypass_allowlist: "Remitentes de tu lista de permitidos",
    screener_decisions_title: "Tus decisiones",
    screener_decisions_description:
      "Cambia de opinión sobre cualquiera que hayas dejado entrar o bloqueado.",
    screener_decisions_search: "Buscar remitentes...",
    screener_decisions_empty: "Aún no has decidido sobre nadie.",
    screener_decisions_no_match: "Ningún remitente coincide con tu búsqueda.",
    screener_decision_let_in: "Dejado entrar",
    screener_decision_block: "Bloqueado por completo",
    screener_decision_spam: "Enviado a Spam",
    screener_decision_label: "Decisión sobre {{email}}",
    screener_decisions_more: "Mostrar más",
    screener_decisions_failed: "No se pudieron cargar tus decisiones.",
    screener_decision_changed: "Decisión actualizada",
    screener_footer:
      "Los remitentes que dejas entrar siguen pasando por el filtro de spam. Los que bloqueas también aparecen en Bloqueados.",
    screener_settings_failed: "No se pudieron cargar los ajustes del filtro.",
  },
  mail: {
    move_to_to_field: "Mover a Para",
    move_to_cc_field: "Mover a CC",
    move_to_bcc_field: "Mover a CCO",
    recipient_options: "Opciones para {email}",
    edit_recipient_address: "Editar dirección del destinatario",
    remove_recipient: "Quitar {email}",
    resize_reading_pane: "Cambiar el tamaño del panel de lectura",
    image_size_prompt_title:
      "¿Reducir el tamaño de las imágenes de este mensaje?",
    image_size_prompt_description:
      "Las imágenes más pequeñas se envían más rápido y respetan los límites de tamaño de otros proveedores de correo. El tamaño original conserva todos los detalles.",
    image_size_reduce: "Reducir tamaño de imagen",
    image_size_original: "Mantener tamaño original",
    link_menu_open: "Abrir enlace",
    link_menu_copy: "Copiar enlace",
    image_viewer_title: "Imagen",
    image_menu_view: "Ver imagen",
    image_menu_copy_link: "Copiar dirección del enlace",
    image_menu_copy: "Copiar imagen",
    image_menu_save: "Guardar imagen",
    image_copied: "Imagen copiada al portapapeles",
    image_copy_failed: "No se pudo copiar la imagen. Inténtalo de nuevo.",
    image_save_failed: "No se pudo guardar la imagen. Inténtalo de nuevo.",
    alias_view_sent: "Ver correo enviado",
    alias_direction_label: "Dirección del correo",
    alias_direction_all: "Todos",
    alias_direction_received: "Recibidos",
    alias_direction_sent: "Enviados",
    alias_sent_indexing: "El correo enviado más antiguo se está indexando.",
    bulk_archive_title: "¿Archivar {{count}} correos?",
    bulk_archive_title_one: "¿Archivar 1 correo?",
    bulk_archive_title_other: "¿Archivar {{count}} correos?",
    bulk_trash_title: "¿Mover {{count}} correos a la papelera?",
    bulk_trash_title_one: "¿Mover 1 correo a la papelera?",
    bulk_trash_title_other: "¿Mover {{count}} correos a la papelera?",
    sender_rule_confirm: "Crear regla",
    sender_rule_name: "{{sender}} a {{category}}",
    sender_identity_rotated:
      "La identidad de cifrado de este remitente cambió desde la última vez que intercambiaron mensajes. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    sender_identity_downgraded:
      "Los mensajes de este remitente ya no cuentan con protección poscuántica. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    accept_handshake_change: "Aceptar cambio",
    accept_handshake_change_failed:
      "No se pudo guardar el cambio. Para volver a intentarlo, elige Aceptar cambio.",
    recipient_handshake_lowered:
      "{{email}} usa ahora una versión de cifrado anterior, algo que ocurre cuando añade una app como Aster Bridge. Tus mensajes siguen cifrados de extremo a extremo y conservan la protección poscuántica. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    recipient_handshake_unsigned:
      "Aster no pudo verificar la firma de la cuenta en las claves de {{email}}. Antes de enviar algo confidencial, confirma su identidad por otro medio.",
    recipient_handshake_older_opening:
      "Un mensaje de {{email}} usó una versión de cifrado anterior, algo que ocurre cuando envía desde una app como Aster Bridge. Los mensajes entre ustedes siguen cifrados de extremo a extremo y conservan la protección poscuántica. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    recipient_lane_key_missing:
      "Aster no encuentra la clave de recuperación actual de {{email}}, así que tus mensajes para esta persona no incluyen una copia de recuperación. Siguen cifrados de extremo a extremo. Si no esperabas esto, confírmalo con esta persona por otro medio.",
    recipient_identity_downgraded:
      "Los mensajes para {{email}} ya no cuentan con protección poscuántica. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    sender_identity_unreadable:
      "La clave de cifrado guardada de este remitente no se puede leer en este dispositivo, así que este mensaje no se puede verificar. Para volver a verificar sus mensajes, confirma la clave con esa persona por otro medio y elige Confiar en la nueva clave.",
    repeated_delivery:
      "Este mensaje llegó más de una vez. Si no esperabas una segunda copia, confírmalo con el remitente por otro medio.",
    sender_identity_unverified:
      "No se puede verificar que este mensaje proceda de este remitente. Si no lo esperabas, confírmalo con esa persona por otro medio.",
    sender_identity_mismatch:
      "Este mensaje se cifró con una clave que no coincide con la clave que publicó este remitente. No confíes en él hasta confirmar su clave con esa persona por otro medio.",
    recipient_identity_changed:
      "La clave de cifrado de {{email}} cambió. Si no lo esperabas, confirma el cambio con esa persona por otro medio antes de enviar información confidencial.",
    message_password_requirements:
      "Usa al menos 12 caracteres e incluye un número, un símbolo o letras mayúsculas y minúsculas.",
    recipient_identity_unconfirmed:
      "Este dispositivo aún no ha confirmado la clave de cifrado de {{email}}. Puedes confirmarla en cualquier momento.",
    recipient_identity_untrusted:
      "La clave de cifrado de {{email}} cambió y no se puede confirmar la nueva clave. Para enviar a esta dirección, confirma el cambio con esa persona por otro medio y elige Confiar en la nueva clave.",
    recipient_identity_unverifiable:
      "Las claves publicadas para {{email}} no superaron la comprobación de la firma, así que no se pueden usar. Inténtalo de nuevo más tarde. Si el problema continúa, contacta con esa persona por otro medio.",
    recipient_identity_retired:
      "La clave de cifrado ofrecida para {{email}} es una clave antigua que fue reemplazada, así que no se puede confiar en ella. Para enviar a esta dirección, confirma su clave actual por otro medio.",
    sender_identity_retired:
      "La clave de cifrado de este remitente es una clave antigua que fue reemplazada, así que no se puede confiar en ella. Confirma su clave actual por otro medio.",
    trust_new_key: "Confiar en la nueva clave",
    trust_new_key_failed:
      "La clave de cifrado cambió o no se pudo comprobar, así que no se marcó como de confianza. Para revisar la clave actual, inténtalo de nuevo.",
    load_all_thread_messages: "Cargar todos los mensajes",
    move_to_category: "Mover a la categoría",
    menu_applies_to_selection: "Se aplica a {count} seleccionados",
    menu_applies_to_all: "Se aplica a los {count} mensajes",
    menu_applies_to_all_one: "Se aplica a {count} mensaje",
    moved_to_category: "Movido a la categoría",
    drop_to_move_here: "Suelta aquí para mover",
    tab_new_count: "nuevos",
    tab_unread_count: "{{count}} sin leer",
    category_empty_primary_title: "No hay nada en la bandeja de entrada",
    category_empty_primary_desc:
      "Tus mensajes personales y conversaciones aparecerán aquí.",
    category_empty_promotions_title: "No hay descuentos",
    category_empty_promotions_desc:
      "Los descuentos, las rebajas y los correos de marketing aparecerán aquí, lejos del resto de tu correo.",
    category_empty_social_title: "No hay novedades sociales",
    category_empty_social_desc:
      "Los mensajes de redes sociales y comunidades aparecerán aquí.",
    category_empty_updates_title: "No hay notificaciones",
    category_empty_updates_desc:
      "Los recibos, las confirmaciones y las facturas aparecerán aquí.",
    category_empty_forums_title: "No hay debates",
    category_empty_forums_desc:
      "Los mensajes de listas de correo y grupos de discusión aparecerán aquí.",
    category_empty_finance_title: "No hay correos financieros",
    category_empty_finance_desc:
      "Los extractos, facturas y alertas de bancos y servicios financieros aparecerán aquí.",
    category_empty_travel_title: "No hay correos de viajes",
    category_empty_travel_desc:
      "Las reservas, itinerarios y confirmaciones aparecerán aquí.",
    category_empty_shopping_title: "No hay correos de compras",
    category_empty_shopping_desc:
      "Las confirmaciones de pedidos y actualizaciones de envío aparecerán aquí.",
    category_empty_newsletters_title: "No hay boletines",
    category_empty_newsletters_desc:
      "Aquí aparecen los boletines y las listas de correo a los que te suscribes.",
    category_empty_transactions_title: "No hay recibos",
    category_empty_transactions_desc:
      "Aquí aparecen los pedidos, pagos y recibos de tiendas y servicios.",
    filter_empty_title: "Ningún mensaje coincide con este filtro",
    filter_empty_clear: "Borrar filtro",
    category_empty_custom_desc:
      "Los correos que coincidan con las reglas de esta categoría aparecerán aquí.",
    block_sender_on_alias: "Bloquear remitente en el alias",
    block_sender_on_alias_success: "{{sender}} bloqueado en {{alias}}",
    block_sender_on_alias_failed:
      "No se pudo bloquear a este remitente. Inténtalo de nuevo.",
    block_sender_on_alias_tooltip:
      "Impide que este remitente contacte con {{alias}}",
    encrypted_message_unavailable:
      "No se pudo descifrar este mensaje. Es posible que el remitente haya usado una clave desactualizada.",
    pgp_password_protected_title: "Mensaje protegido con contraseña",
    pgp_password_protected_description:
      "El remitente cifró este mensaje con una contraseña. Introduce la contraseña que te compartió para leerlo.",
    pgp_password_placeholder: "Contraseña",
    pgp_password_decrypt: "Descifrar",
    pgp_password_decrypting: "Descifrando...",
    pgp_password_incorrect:
      "Esa contraseña no funcionó. Confírmala con el remitente e inténtalo de nuevo.",
    inbox: "Bandeja de entrada",
    sent: "Enviados",
    drafts: "Borradores",
    starred: "Destacados",
    archive: "Archivo",
    archive_action: "Archivar",
    spam: "Spam",
    trash: "Papelera",
    scheduled: "Programados",
    snoozed: "Pospuestos",
    all_mail: "Todo el correo",
    compose: "Redactar",
    primary: "Principal",
    social: "Social",
    promotions: "Promociones",
    updates: "Actualizaciones",
    forums: "Foros",
    purchases: "Compras",
    all: "Todo",
    reply: "Responder",
    reply_all: "Responder a todos",
    react: "Reaccionar",
    you_reacted_with: "Has reaccionado con {{emoji}}",
    reaction_sent: "Reacción enviada",
    reacted_with: "{{name}} ha reaccionado con {{emoji}}",
    forward: "Reenviar",
    to: "Para",
    cc: "Cc",
    bcc: "Cco",
    subject: "Asunto",
    from: "De",
    date: "Fecha",
    attachments: "Adjuntos",
    translation_offer: "Este mensaje está en {{language}}.",
    translation_translate: "Traducir",
    translation_translate_to: "Traducir al {{language}}",
    translation_message_language: "Idioma del mensaje",
    translation_offer_download:
      "Este mensaje está en {{language}}. Al traducirlo se descarga un paquete de idioma.",
    translation_translate_download: "Traducir (descarga de {{size}})",
    translation_in_progress: "Traduciendo en tu dispositivo…",
    translation_translated_from:
      "Traducido del {{language}} en tu dispositivo.",
    translation_limited_quality:
      "La calidad de la traducción puede ser menor para este idioma.",
    translation_show_original: "Mostrar original",
    translation_show_translation: "Mostrar traducción",
    translation_showing_original: "Mostrando el mensaje original.",
    translation_unavailable: "No se pudo traducir este mensaje.",

    no_subject: "(Sin asunto)",
    no_messages: "Sin mensajes",
    unread: "No leídos",
    mark_as_read: "Marcar como leído",
    mark_as_unread: "Marcar como no leído",
    find_emails_from: "Buscar correos de {{sender}}",
    move_to: "Mover a",
    label: "Etiqueta",
    send: "Enviar",
    discard: "Descartar",
    save_draft: "Guardar borrador",
    back: "Atrás",
    archiving: "Archivando...",
    mark_as_spam: "Marcar como spam",
    marking_as_spam: "Marcando como spam...",
    move_to_trash: "Mover a la papelera",
    moving_to_trash: "Moviendo a la papelera...",
    delete_permanently: "Eliminar permanentemente",
    deleting_permanently: "Eliminando permanentemente...",
    sending_in: "Enviando en",
    press_to_undo: "para deshacer",
    tap_undo_to_cancel: "Toca deshacer para cancelar",
    cancel_sending: "Cancelar envío de correo",
    send_immediately: "Enviar correo inmediatamente",
    new_message: "Nuevo mensaje",
    expand_compose: "Expandir ventana de redacción",
    minimize_compose: "Minimizar ventana de redacción",
    resize_compose: "Cambiar el tamaño de la ventana de redacción",
    resize_image: "Cambiar el tamaño de la imagen",
    image_options: "Opciones de imagen",
    image_size_small: "Pequeño",
    image_size_best_fit: "Ajustar",
    image_size_actual: "Tamaño original",
    image_edit_alt_text: "Editar texto alternativo",
    image_alt_text_label: "Texto alternativo",
    close_compose: "Cerrar ventana de redacción",
    enter_fullscreen: "Entrar en pantalla completa",
    exit_fullscreen: "Salir de pantalla completa",
    draft: "Borrador",
    to_label: "Para",
    cc_label: "Cc",
    bcc_label: "Cco",
    encrypted: "Cifrado",
    snooze: "Posponer",
    unsnooze: "Desposponer",
    pin: "Fijar",
    pin_to_top: "Fijar arriba",
    unpin: "Desfijar",
    mute: "Silenciar",
    print: "Imprimir",
    view_source: "Ver fuente",
    show_plain_text: "Mostrar como texto sin formato",
    show_original: "Mostrar original",
    share: "Compartir",
    removing_returns_to_sent: "Si lo quitas de la carpeta, vuelve a Enviados.",
    move_to_folder: "Mover a carpeta",
    apply_label: "Aplicar etiqueta",
    select: "Seleccionar",
    selected: "seleccionado(s)",
    mark_all_read: "Marcar todo como leído",
    empty_trash: "Vaciar papelera",
    empty_spam: "Vaciar spam",
    report_phishing: "Reportar phishing",
    not_spam: "No es spam",
    not_spam_reports_domains:
      "Esto informa a Aster del dominio del remitente, de los dominios de los enlaces del mensaje y de un hash de la dirección del remitente.",
    pending_send_failed: "No se pudo enviar este mensaje.",
    pending_send_offline:
      "Esperando conexión. Este mensaje se enviará cuando vuelvas a conectarte.",
    offline_saved_copy:
      "Estás sin conexión. Esta es la copia guardada en este dispositivo.",
    send_failed_title: "Este mensaje no se entregó.",
    send_failed_help: "Comprueba la dirección y vuelve a enviar el mensaje.",
    spam_reasons_title: "Este mensaje se movió a spam",
    spam_reason_content_analysis: "El contenido de este mensaje parece spam",
    spam_reason_spf_fail: "El remitente no superó la verificación SPF",
    spam_reason_dkim_fail: "El mensaje no superó la verificación de firma DKIM",
    spam_reason_dmarc_fail:
      "El dominio del remitente no superó la autenticación DMARC",
    spam_reason_missing_headers:
      "Al mensaje le faltan encabezados de correo estándar",
    spam_reason_reply_to_mismatch:
      "La dirección de respuesta no coincide con el remitente",
    spam_reason_future_dated: "El mensaje tiene una fecha futura",
    spam_reason_phishing_url:
      "Contiene un enlace incluido en una lista de bloqueo de phishing",
    spam_reason_phishing_domain: "Enlaza a un dominio asociado con phishing",
    spam_reason_user_spam_learning:
      "Anteriormente reportaste spam del dominio de este remitente",
    spam_reason_global_domain_reputation:
      "El dominio del remitente tiene mala reputación",
    spam_reason_auth_hard_fail: "No se pudo autenticar al remitente",
    spam_reason_sender_marked_spam: "Marcaste a este remitente como spam",
    block_sender: "Bloquear remitente",
    unblock_sender: "Desbloquear remitente",
    unsubscribe: "Cancelar suscripción",
    copy_code: "Copiar código",
    copy_code_value: "Copiar código {{code}}",
    code_card_title: "Tu código",
    code_card_caption: "Aster encontró este código en tu dispositivo.",
    copy_subject: "Copiar asunto",
    code_copied: "Código copiado",
    subject_copied: "Asunto copiado",
    edit_draft: "Editar borrador",
    schedule: "Programar",
    scheduling: "Programando",
    saved: "Guardado",
    write_message: "Escribe tu mensaje...",
    show_quoted_text: "Mostrar texto citado",
    hide_quoted_text: "Ocultar texto citado",
    remove_quoted_text: "Eliminar texto citado",
    edit_quoted_text: "Editar texto citado",
    quoted_text_removed: "Texto citado eliminado",
    restore_quoted_text: "Restaurar",
    quote_withheld:
      "El texto original no se incluye porque procede de un mensaje cifrado.",
    reply_without_quote: "El texto original no se incluye en esta respuesta.",
    include_quoted_text: "Incluir texto",
    quote_withheld_with_attachments:
      "El texto original y los archivos adjuntos no se incluyen porque proceden de un mensaje cifrado. Adjuntos: {{names}}",
    include_text_and_attachments: "Incluir texto y adjuntos",
    quote_check_recipients:
      "El texto original procede de un mensaje cifrado. Comprueba los destinatarios antes de enviarlo.",
    confirm_quote_recipients: "Confirmar destinatarios",
    quote_choice_title: "¿Incluir el texto original?",
    quote_choice_body:
      "Este texto procede de un mensaje cifrado. Si lo incluyes, todas las personas a las que se lo envíes podrán leerlo.",
    quote_choice_body_with_attachments:
      "Este texto y estos archivos adjuntos proceden de un mensaje cifrado. Si los incluyes, todas las personas a las que se los envíes podrán leerlos. Adjuntos: {{names}}",
    leave_out_quoted_text: "No incluir",
    attach_encrypted_title: "¿Adjuntar este mensaje?",
    attach_encrypted_body:
      "Este mensaje estaba cifrado cuando lo recibiste. La copia adjunta está descifrada, así que todas las personas a las que se la envíes podrán leerla.",
    attach_message_action: "Adjuntar",
    show_forwarded: "Mostrar reenviado",
    hide_forwarded: "Ocultar reenviado",
    delete_this_draft: "¿Eliminar este borrador?",
    all_emails: "Todos los correos",
    unread_only: "Solo no leídos",
    read_only: "Solo leídos",
    with_attachments: "Con adjuntos",
    filter: "Filtrar",
    views: "Vistas",
    quick_actions: "Acciones rápidas",
    archive_all_read_emails: "Archivar todos los correos leídos",
    delete_emails_older_than_30_days: "Eliminar correos con más de 30 días",
    sender_actions: "Acciones de remitente",
    archive_all_from_sender: "Archivar todo del remitente...",
    delete_all_from_sender: "Eliminar todo del remitente...",
    move_all_from_sender: "Mover todo del remitente a...",
    smart_actions: "Acciones inteligentes",
    snooze_similar_emails: "Posponer correos similares",
    bulk_unsubscribe: "Cancelar suscripciones masivamente",
    archive_all_newsletters: "Archivar todos los boletines",
    scanning_for_newsletters: "Buscando boletines...",
    archiving_newsletters: "Archivando boletines...",
    mark_all_read_confirm_title: "¿Marcar todo como leído?",
    mark_all_read_confirm_message:
      "Esto marca como leídos todos los correos no leídos de tu bandeja de entrada.",
    archive_all_read_confirm_title: "¿Archivar todos los correos leídos?",
    archive_all_read_confirm_message:
      "Esto archiva todos los correos leídos de tu bandeja de entrada. Puedes deshacerlo justo después.",
    delete_old_confirm_title: "¿Eliminar correos de más de 30 días?",
    delete_old_confirm_message:
      "Esto mueve a la papelera todos los correos de más de 30 días. Puedes deshacerlo justo después.",
    delete_all: "Eliminar todo",
    archive_subtitle: "Archiva correos para mantener tu bandeja limpia",
    trash_subtitle: "Los correos eliminados aparecerán aquí",
    compose_email: "Redactar correo",
    one_hour_option: "1 hora",
    twenty_four_hours_option: "24 horas",
    seven_days_option: "7 días",
    thirty_days_option: "30 días",
    search_messages: "Buscar en tus mensajes...",
    search_by_sender: "Buscar por remitente",
    filter_by_attachments: "Filtrar por adjuntos",
    filter_by_status: "Filtrar por estado",
    search_by_recipient: "Buscar por destinatario",
    search_in_subject: "Buscar en asunto",
    searching: "Buscando...",
    empty_trash_button: "Vaciar papelera",
    empty_spam_button: "Vaciar spam",
    archived_label: "Archivado",
    write_reply: "Escribe tu respuesta...",
    trash_messages_confirmation:
      "Los mensajes seleccionados se mueven a la Papelera y puedes restaurarlos desde ahí.",
    delete_messages_title: "Eliminar mensajes",
    delete_messages_confirmation:
      "Esto elimina permanentemente los mensajes seleccionados. No se puede deshacer.",
    confirm_bulk_action_scope_description_one:
      "Esto afecta al correo de {{scope}}.",
    confirm_bulk_action_count_description_one: "Esto afecta a 1 correo.",
    remove_from_folder: "Quitar de la carpeta",
    confirm_bulk_action_title: "Confirmar acción masiva",
    bulk_action_index_not_ready:
      "Esta pestaña todavía se está indexando. Inténtalo de nuevo en un momento.",
    bulk_action_index_building:
      "Esta pestaña todavía se está indexando. La acción empieza en cuanto el índice esté listo.",
    bulk_action_index_capped:
      "Esta pestaña tiene demasiadas conversaciones para actualizarlas de una vez. Selecciona conversaciones e inténtalo de nuevo.",
    archive_messages_confirmation: "¿Archivar los mensajes seleccionados?",
    spam_email_sender_message:
      "Este mensaje se mueve a Spam, junto con otros mensajes de este remitente en esta vista. Los mensajes nuevos de este remitente también van a Spam.",
    mark_spam_title: "¿Marcar como spam?",
    mark_spam_confirmation: "¿Marcar los mensajes seleccionados como spam?",
    archive_email_title: "¿Archivar correo?",
    delete_email_confirmation:
      "Esto elimina permanentemente el correo. No se puede deshacer.",
    empty_trash_confirmation:
      "Esto elimina permanentemente todo lo que hay en la papelera. No se puede deshacer.",
    empty_tag_subtitle:
      "Los correos etiquetados con esta etiqueta aparecerán aquí",
    self_destructs_in: "Se autodestruye en {{time}}",
    expires_in_time: "Caduca en {{time}}",
    cancel_scheduled_confirmation:
      "Esto cancela el correo programado. No se puede deshacer, pero tu borrador queda guardado.",
    shipping_label_created: "Etiqueta creada",
    shipping_shipped: "Enviado",
    shipping_in_transit: "En tránsito",
    shipping_out_for_delivery: "En reparto",
    shipping_delivered: "Entregado",
    shipping_delivery_exception: "Excepción de entrega",
    shipping_status_unknown: "Estado desconocido",
    bold: "Negrita",
    italic: "Cursiva",
    underline: "Subrayado",
    strikethrough: "Tachado",
    blockquote: "Cita",
    horizontal_rule: "Línea horizontal",
    bullet_list: "Lista con viñetas",
    numbered_list: "Lista numerada",
    insert_link: "Insertar enlace",
    insert_image: "Insertar imagen",
    attach_file: "Adjuntar archivo",
    text_alignment: "Alineación de texto",
    text_formatting: "Formato de texto",
    align_left: "Alinear a la izquierda",
    align_center: "Alinear al centro",
    align_right: "Alinear a la derecha",
    add_file: "Añadir archivo",
    drop_to_attach: "Suelta aquí para adjuntar",
    attaching_original_files: "Adjuntando los archivos originales",
    compose_total_size: "Tamaño total",
    display_text_placeholder: "Texto para mostrar",
    url_placeholder: "https://ejemplo.com",
    schedule_send: "Programar envío",
    insert_template: "Insertar plantilla",
    insert_signature: "Insertar firma",
    no_signature: "Sin firma",
    self_destruct: "Autodestrucción",
    self_destruct_after: "Autodestrucción después de",
    search_history: "Historial de búsqueda",
    search_error: "No se pudo completar la búsqueda. Inténtalo de nuevo.",
    delete_draft_confirmation:
      "Esto elimina permanentemente el borrador y cualquier cambio sin guardar.",
    plain_text_warning:
      "Cambiar a texto sin formato elimina todo el formato de este borrador y no podrás recuperarlo. Tus otros borradores no se ven afectados.",
    remove_formatting: "Eliminar formato",
    font_color: "Color de fuente",
    highlight_color: "Color de resaltado",
    remove_highlight: "Quitar resaltado",
    write_message_placeholder: "Escribe un mensaje",
    enter_password_placeholder: "Ingresa la contraseña...",
    folder: "Carpeta",
    empty_inbox_title: "Tu bandeja de entrada está vacía",
    empty_inbox_subtitle: "Los nuevos mensajes aparecerán aquí",
    empty_all_title: "Aún no hay correo aquí",
    empty_all_subtitle:
      "Aquí aparece todo lo de tu cuenta, salvo el spam y la papelera",
    empty_sent_title: "Sin mensajes enviados",
    empty_sent_subtitle: "Los mensajes que envíes aparecerán aquí",
    empty_drafts_title: "Sin borradores",
    empty_drafts_subtitle:
      "Los borradores en los que estés trabajando aparecerán aquí",
    empty_starred_title: "Sin mensajes destacados",
    empty_starred_subtitle:
      "Destaca correos importantes para encontrarlos rápidamente",
    empty_archive_title: "Nada archivado",
    empty_spam_title: "Sin spam",
    empty_spam_subtitle: "Los mensajes marcados como spam aparecen aquí",
    empty_trash_title: "La papelera está vacía",
    empty_folder_title: "Esta carpeta está vacía",
    empty_folder_subtitle: "Mueve correos aquí para organizarlos",
    empty_tag_title: "Sin correos con esta etiqueta",
    empty_folder_named_title: "{{name}} está vacía",
    empty_tag_named_title: "Sin correos con la etiqueta {{name}}",
    empty_alias_named_title: "Sin correos para {{name}}",
    empty_default_subtitle: "Nada que mostrar aquí todavía",
    add_label: "Añadir etiqueta",
    later_today_snooze: "Más tarde hoy (4 horas)",
    tomorrow_snooze: "Mañana (9 AM)",
    this_weekend_snooze: "Este fin de semana",
    next_week_snooze: "La próxima semana",
    next_month_snooze: "Próximo mes",
    pick_date_time: "Elegir fecha y hora",
    restore: "Restaurar",
    move_to_inbox: "Mover a la bandeja de entrada",
    report_spam: "Reportar spam",
    clear_selection: "Limpiar selección",
    archive_email_question: "¿Archivar correo?",
    move_to_trash_question: "¿Mover a la papelera?",
    archive_email_message: "Este correo se moverá a tu carpeta de Archivo.",
    trash_email_message: "Este correo se moverá a tu carpeta de Papelera.",
    toggle_filters: "Alternar filtros",
    save_search: "Guardar esta búsqueda",
    clear_search_data: "Limpiar datos de búsqueda",
    cancel_scheduled_email: "Cancelar correo programado",
    email_content: "Contenido del correo",
    remove_attachment: "Eliminar adjunto",
    keep_scheduled: "Mantener programado",
    cancelling: "Cancelando...",
    cancel_email: "Cancelar correo",
    go_to_inbox: "Ir a Bandeja de entrada",
    go_to_sent: "Ir a Enviados",
    go_to_drafts: "Ir a Borradores",
    go_to_starred: "Ir a Destacados",
    go_to_archive: "Ir a Archivo",
    go_to_trash: "Ir a Papelera",
    go_to_spam: "Ir a Spam",
    go_to_scheduled: "Ir a Programados",
    go_to_all_mail: "Ir a Todos",
    view_inbox: "Ver tu bandeja de entrada",
    view_sent: "Ver correos enviados",
    view_drafts: "Ver borradores",
    view_starred: "Ver correos destacados",
    view_archived: "Ver correos archivados",
    view_deleted: "Ver correos eliminados",
    view_spam: "Ver correos de spam",
    view_scheduled: "Ver correos programados",
    view_all_mail: "Ver todos los correos",
    start_new_message: "Empezar a escribir un nuevo mensaje",
    mark_all_unread_as_read: "Marcar todos los correos no leídos como leídos",
    move_read_to_archive: "Mover todos los correos leídos al archivo",
    move_old_to_trash: "Mover correos antiguos a la papelera",
    star_all_unread: "Destacar todos los correos no leídos",
    add_star_unread: "Añadir estrella a todos los mensajes no leídos",
    remove_all_stars: "Eliminar todas las estrellas",
    unstar_all: "Quitar estrella de todos los correos destacados",
    permanently_delete_trash: "Eliminar permanentemente todo en la papelera",
    move_spam_to_trash: "Mover todos los correos de spam a la papelera",
    check_new_emails: "Buscar nuevos correos",
    switch_to_light: "Cambiar a modo claro",
    switch_to_dark: "Cambiar a modo oscuro",
    toggle_theme: "Alternar entre tema claro y oscuro",
    open_settings: "Abrir configuración",
    configure_preferences: "Configurar tus preferencias",
    view_keyboard_shortcuts: "Ver todos los atajos de teclado",
    log_out_label: "Cerrar sesión",
    log_out_account: "Cerrar sesión de tu cuenta",
    category_navigation: "Navegación",
    category_mail: "Correo",
    category_view: "Vista",
    sort_relevance: "Relevancia",
    sort_newest: "Más recientes primero",
    sort_oldest: "Más antiguos primero",
    sort_sender: "Nombre del remitente",
    filter_today: "Hoy",
    filter_yesterday: "Ayer",
    filter_this_week: "Esta semana",
    filter_last_week: "Semana pasada",
    filter_this_month: "Este mes",
    filter_last_month: "Mes pasado",
    date_group_today: "Hoy",
    date_group_yesterday: "Ayer",
    date_group_this_week: "Esta semana",
    date_group_last_week: "Semana pasada",
    date_group_this_month: "Este mes",
    date_group_last_month: "Mes pasado",
    date_group_older: "Más antiguos",
    sender_group_unknown: "Remitente desconocido",
    filter_has_attachment: "Con adjunto",
    filter_unread: "No leídos",
    filter_starred: "Destacados",
    filter_attachments: "Adjuntos",
    mark_read_title: "Marcar como leído",
    mark_unread_title: "Marcar como no leído",
    star_title: "Destacar",
    unstar_title: "Quitar estrella",
    has_attachments_search: "Tiene adjuntos",
    has_pdf_search: "Tiene archivos PDF",
    unread_emails_search: "Correos no leídos",
    starred_emails_search: "Correos destacados",
    in_sent_folder: "En carpeta de enviados",
    after_date_search: "Después de la fecha",
    search_exact_match: "Coincidencia exacta",
    from_today_search: "De hoy",
    exclude_sender: "Excluir remitente",
    please_enter_name: "Por favor ingresa un nombre",
    contact: "Contacto",
    emails: "Correos",
    recent_searches: "Búsquedas recientes",
    saved_searches: "Búsquedas guardadas",
    result_cache: "Caché de resultados",
    query: "Consulta",
    enter_search_name: "Ingresa un nombre para esta búsqueda...",
    no_results_for: "Sin resultados para “{{query}}”",
    try_search_operators: "Intenta refinar tu búsqueda con operadores",
    search_operators: "Operadores de búsqueda",
    search_by_sender_subject_content:
      "Buscar por remitente, asunto o contenido",
    has_attachments: "Tiene adjuntos",
    search_in: "Buscar en",
    from_date: "Desde fecha",
    to_date: "Hasta fecha",
    no_results_found: "No se encontraron resultados",
    search_filters_active:
      "Hay filtros activos. Bórralos para ver más resultados.",
    clear_filters: "Borrar filtros",
    chip_date_range: "{{ from }} a {{ to }}",
    view_all_results: "Ver todos los resultados para “{{query}}”",
    folders: "Carpetas",
    showing_results: "Mostrando {{shown}} de {{total}} resultados",
    indexing: "Indexando",
    active_filters: "Filtros activos:",
    quick_filters: "Filtros rápidos:",
    larger_than_search: "Mayor de 5 MB",
    navigate: "Navegar",
    load_more_results: "Cargar más resultados ({{remaining}} restantes)",
    contacts: "Contactos",
    scheduled_for: "Programado para",
    scheduled_send_failed_sending_disabled:
      "Este mensaje programado no se envió porque el envío está desactivado en su dirección de remitente. Para enviarlo, activa el envío de esa dirección en Ajustes y vuelve a programarlo.",
    scheduled_send_failed:
      "No se pudo enviar este mensaje. Elige una nueva hora de envío para volver a intentarlo.",
    spam_email_message: "Este correo se moverá a tu carpeta de Spam.",
    delete_permanently_question: "¿Eliminar permanentemente?",
    empty_spam_folder_question: "¿Vaciar carpeta de spam?",
    empty_spam_description:
      "Esto elimina permanentemente los {{count}} mensajes de Spam. No se puede deshacer.",
    empty_spam_description_one:
      "Esto elimina permanentemente {{count}} mensaje de Spam. No se puede deshacer.",
    empty_trash_question: "¿Vaciar papelera?",
    empty_trash_description:
      "Esto elimina permanentemente los {{count}} mensajes de la papelera. No se puede deshacer.",
    empty_trash_description_one:
      "Esto elimina permanentemente {{count}} mensaje de la papelera. No se puede deshacer.",
    folder_not_found_title: "No se pudo encontrar esta carpeta",
    folder_not_found_subtitle:
      "Puede que esta carpeta se haya eliminado o que nunca haya existido. Elige otra carpeta en la barra lateral.",
    tag_not_found_title: "No se pudo encontrar esta etiqueta",
    tag_not_found_subtitle:
      "Puede que esta etiqueta se haya eliminado o que nunca haya existido. Elige otra etiqueta en la barra lateral.",
    folder_locked_title: "Esta carpeta está bloqueada.",
    enter_password_to_access:
      'Para abrir "{{folder}}", introduce tu contraseña.',
    shortcut_next_email: "Siguiente correo",
    shortcut_previous_email: "Correo anterior",
    shortcut_open_email: "Abrir correo",
    shortcut_close_back: "Cerrar / volver a la lista",
    shortcut_delete_trash: "Eliminar / papelera",
    shortcut_star_unstar: "Destacar / quitar estrella",
    shortcut_compose_new: "Redactar nuevo correo",
    shortcut_search: "Buscar",
    shortcut_command_palette: "Paleta de comandos",
    shortcut_show_shortcuts: "Mostrar atajos",
    shortcut_section_writing: "Al escribir",
    shortcut_focus_to: "Ir al campo Para",
    shortcut_focus_from: "Ir al campo De",
    shortcut_focus_subject: "Ir al asunto",
    shortcut_add_cc: "Añadir destinatarios en Cc",
    shortcut_add_bcc: "Añadir destinatarios en Cco",
    shortcut_next_field: "Campo siguiente",
    shortcut_previous_field: "Campo anterior",
    shortcut_indent: "Aumentar sangría",
    shortcut_outdent: "Reducir sangría",
    shortcut_paste_plain: "Pegar como texto sin formato",
    shortcut_redo: "Rehacer",
    important: "Importante",
    sent_by_me: "Enviado por mí",
    most_recent: "Más reciente",
    use_arrows_to_navigate:
      "Usa las flechas de arriba para navegar entre páginas",
    end_of_results: "Fin de los resultados",
    open_in_new_window: "Abrir en nueva ventana",
    add_password: "Añadir contraseña",
    require_password_to_view: "Requerir contraseña para ver",
    pick_expiration: "Elegir expiración",
    set_expiration: "Establecer expiración",
    password_description:
      "Los destinatarios necesitarán esta contraseña para ver el correo",
    no_password: "Sin contraseña",
    replying_to: "Respondiendo a {{name}}",
    reply_sent_successfully: "Respuesta enviada",
    successfully_unsubscribed: "Suscripción cancelada",
    unsubscribe_failed:
      "No se pudo cancelar la suscripción. Inténtalo más tarde.",
    unsubscribe_on_website:
      "Cancela la suscripción a este remitente en su sitio web.",
    unsubscribe_not_confirmed:
      "El remitente no lo confirmó. Cancela la suscripción en su sitio web.",
    unsubscribe_use_email_link:
      "Usa el enlace para cancelar la suscripción del correo.",
    unsubscribe_some_need_website:
      "Algunos remitentes requieren que canceles la suscripción en su sitio web.",
    open_page: "Abrir página",
    stop_receiving_from: "Dejar de recibir correos de",
    send_email: "Enviar correo",
    order_number: "Pedido #{{id}}",
    items: "Artículos",
    more_items_count: "+{{count}} artículos más",
    more_items_count_one: "+{{count}} artículo más",
    card_ending_in: "Tarjeta terminada en {{last_four}}",
    purchase_extraction_privacy:
      "Extraído localmente de tu correo, y nada se envía a nuestros servidores.",
    receipt_from: "Recibo de {{merchant}}",
    receipt_number: "Recibo n.º {{id}}",
    receipt_review_looks_right: "Es correcto",
    receipt_review_not_right: "¿No es correcto?",
    receipt_review_title: "Corregir los datos",
    receipt_review_hide: "Ocultar esta tarjeta",
    receipt_review_saved:
      "Detalles del recibo actualizados. Los próximos recibos de este remitente usarán el nombre corregido.",
    receipt_review_thanks: "Gracias por tus comentarios",
    view_receipt: "Ver recibo",
    view_order: "Ver pedido",
    receipt_payment: "Pago",
    order_from: "Pedido de {{merchant}}",
    package_from: "Paquete de {{carrier}}",
    order_details: "Detalles del pedido",
    ordered_on: "Pedido el {{date}}",
    merchant: "Comercio",
    merchant_placeholder: "Nombre de la tienda o empresa",
    add_subject_placeholder: "Agrega un asunto",
    order_number_label: "Número de pedido",
    show_details: "Mostrar detalles",
    hide_details: "Ocultar detalles",
    tracking_number: "Número de seguimiento",
    delivered_on: "Entregado el {{date}}",
    expected_by: "Previsto para el {{date}}",
    shipped_on: "Enviado el {{date}}",
    shipment_update: "Actualización del envío",
    track_package: "Seguir el paquete",
    external_content_blocked: "Contenido externo bloqueado ({{message}})",
    message_deleted: "Este mensaje fue eliminado",
    unknown_recipient: "(destinatario desconocido)",
    lines_count: "{{count}} líneas",
    lines_count_one: "{{count}} línea",
    message_label: "mensaje",
    messages_label: "mensajes",
    star: "Destacar",
    unstar: "Quitar estrella",
    mark_unread: "Marcar como no leído",
    mark_read: "Marcar como leído",
    verified_sender: "Dominio verificado",
    verified_sender_desc:
      "Los servidores de Aster comprobaron que el remitente es propietario de {{domain}}.",
    sender_warning_title: "Comprueba la dirección del remitente",
    sender_warning_address_in_name:
      "El nombre del remitente muestra {{claimed}}, pero este mensaje procede de {{address}}.",
    sender_warning_lookalike_name:
      "El nombre del remitente está escrito para parecerse a {{claimed}}, pero este mensaje procede de {{address}}.",
    sender_warning_brand_name:
      "El nombre del remitente menciona {{claimed}}, pero este mensaje procede de {{address}}, que no es una dirección conocida de {{claimed}}.",
    sender_warning_home_brand_name:
      "Este mensaje no es de Aster. Procede de {{address}}. Aster nunca te pide la contraseña ni la frase de recuperación por correo electrónico.",
    sender_warning_lookalike_domain:
      "El dominio {{domain}} se parece a {{claimed}}, pero es un dominio distinto.",
    sender_contact_notice:
      "Este remitente tiene el mismo nombre que tu contacto {{name}}, pero usa una dirección distinta.",
    sender_reply_to_notice:
      "Las respuestas a este mensaje se envían a {{address}}, que pertenece a un dominio distinto al del remitente.",
    email_auth_unverified: "Sin verificar",
    email_auth_unverified_desc:
      "Aster no ha podido confirmar que {{domain}} haya enviado este mensaje. Antes de abrir enlaces o archivos adjuntos, comprueba que conoces al remitente.",
    email_auth_label: "Autenticación del remitente: {{verdict}}",
    email_auth_partial: "Comprobaciones no concluyentes",
    email_auth_partial_desc:
      "Algunas comprobaciones dieron resultados inusuales para {{domain}}. Conviene tener cuidado con los enlaces y los adjuntos.",
    email_auth_failed: "Falló la autenticación",
    email_auth_failed_desc:
      "Este mensaje no superó las comprobaciones que confirman que lo envió {{domain}}. Podría estar suplantado.",
    email_auth_source: "Comprobado por Aster cuando llegó el mensaje.",
    email_auth_details_label: "Autenticación:",
    email_auth_status_pass: "Superado",
    email_auth_status_fail: "Fallido",
    email_auth_status_none: "No se usa",
    email_auth_status_missing: "Sin comprobar",
    mailed_by_label: "Enviado por:",
    signed_by_label: "Firmado por:",
    reply_to_label: "Responder a:",
    authentication_section: "Autenticación",
    reply_to_other_domain:
      "Las respuestas van a un dominio distinto del remitente.",
    mailing_list_label: "Lista de correo:",
    list_unsubscribe_available: "Incluye enlace para darse de baja",
    email_auth_summary_authenticated:
      "Las comprobaciones confirman que {{domain}} envió este mensaje.",
    email_auth_summary_unverified:
      "Las comprobaciones no pudieron confirmar que {{domain}} enviara este mensaje.",
    email_auth_summary_unavailable:
      "Los resultados de autenticación no están disponibles para este mensaje.",
    email_auth_spf_pass:
      "El servidor de envío está autorizado a enviar correo por este dominio.",
    email_auth_spf_fail:
      "El servidor de envío no está autorizado a enviar correo por este dominio.",
    email_auth_dkim_pass:
      "La firma es válida, así que el mensaje no se modificó después de firmarse.",
    email_auth_dkim_fail:
      "La firma no es válida, o el mensaje se modificó después de firmarse.",
    email_auth_dmarc_pass:
      "El mensaje cumple la política del dominio del remitente.",
    email_auth_dmarc_fail:
      "El mensaje no cumple la política del dominio del remitente. Puede que el remitente no sea quien dice ser.",
    email_auth_check_none: "El dominio del remitente no usa esta comprobación.",
    email_auth_check_missing:
      "No se registró ningún resultado para esta comprobación.",
    email_auth_check_other:
      "La comprobación dio un resultado inusual: {{value}}.",
    header_help_received:
      "Un servidor por el que pasó este mensaje hasta llegar a ti. El primero es el más reciente.",
    header_help_return_path:
      "Adonde se envían las devoluciones. SPF comprueba el dominio de esta dirección.",
    header_help_authentication_results:
      "Los resultados de SPF, DKIM y DMARC, escritos por el servidor que los comprobó.",
    header_help_received_spf:
      "El resultado de SPF: si el servidor de envío puede enviar correo por el dominio.",
    header_help_dkim_signature:
      "Una firma que añade el dominio de envío para poder detectar cambios en el mensaje.",
    header_help_arc:
      "Conserva los resultados originales cuando un reenviador o una lista de correo reenvía el mensaje.",
    header_help_message_id:
      "Un identificador único que el remitente dio a este mensaje.",
    header_help_list_unsubscribe: "Cómo darse de baja de esta lista de correo.",
    header_help_spam: "El veredicto y la puntuación del filtro de spam.",
    header_added_before_aster:
      "Añadido antes de llegar a Aster - sin verificar",
    headers_formatted: "Con formato",
    headers_raw: "Original",
    headers_view_label: "Vista de encabezados",
    copy_message_id: "Copiar ID del mensaje",
    hide_source: "Ocultar fuente",
    view_dark_mode: "Ver en modo oscuro",
    exit_dark_mode: "Salir del modo oscuro",
    view_all_dark_mode: "Ver todo en modo oscuro",
    exit_all_dark_mode: "Salir de modo oscuro en todos",
    sent_label: "Enviado",
    scheduled_label: "Programado",
    trashed_label: "En papelera",
    spam_label: "Spam",
    spam_tip_general: "Este mensaje está en tu carpeta de spam.",
    spam_tip_moved: "Este mensaje se movió a spam después de llegar.",
    spam_tip_sender: "Elegiste enviar a spam los mensajes de este remitente.",
    spam_tip_rule:
      "Una de tus reglas o ajustes de dirección envió este mensaje a spam.",
    spam_tip_filter: "El filtro de spam marcó este mensaje como probable spam.",
    spam_tip_filter_unconfirmed:
      "El filtro de spam marcó este mensaje, que además no superó las comprobaciones que confirman quién lo envió.",
    spam_tip_caution:
      "No abras enlaces ni archivos adjuntos, ni compartas datos personales, a menos que confíes en el remitente.",
    attachment_chips_more: "+{{count}} más",
    page_of_total: "Página {{current}} de {{total}}",
    page_jump_newest: "Más recientes",
    page_jump_oldest: "Más antiguos",
    page_jump_go_to: "Ir a la página",
    page_jump_input: "Número de página",
    page_jump_invalid: "Introduce una página del 1 al {{total}}",
    total_pages_label: "{{count}} páginas",
    total_pages_label_one: "{{count}} página",
    loading_preview: "Loading preview\\u2026",
    preview_failed:
      "No se pudo cargar la vista previa. Para verla, abre el correo.",
    pdf_preview_failed:
      "Este PDF no se puede mostrar aquí. Para abrirlo, descárgalo.",
    pdf_password_title: "Este PDF está protegido con contraseña",
    pdf_password_description:
      "Para ver este PDF, introduce su contraseña. La contraseña se queda en este dispositivo.",
    pdf_password_label: "Contraseña del PDF",
    pdf_password_incorrect: "La contraseña no es correcta. Inténtalo de nuevo.",
    pdf_password_submit: "Abrir",
    pdf_password_protected: "Protegido con contraseña",
    move_n_conversations: "Mover {{ count }} conversaciones",
    move_n_conversations_one: "Mover {{count}} conversación",
    move_n_conversations_other: "Mover {{count}} conversaciones",
    view_message: "Ver mensaje",
    open_full_view: "Abrir en vista completa",
    blocking: "Bloqueando...",
    block: "Bloquear",
    unsubscribe_title: "Cancelar suscripción",
    unsubscribe_from_sender_title: "¿Cancelar la suscripción a {{name}}?",
    unsubscribe_from_list_title: "¿Cancelar la suscripción a esta lista?",
    unsubscribe_one_click_body: "Aster Mail envía la solicitud de baja por ti.",
    unsubscribe_mailto_body: "Aster Mail envía un correo de baja por ti.",
    unsubscribe_link_body: "Este remitente gestiona las bajas en su sitio web.",
    unsubscribe_senders_title:
      "¿Cancelar la suscripción a {{count}} remitentes?",
    unsubscribe_senders_title_one:
      "¿Cancelar la suscripción a {{count}} remitente?",
    unsubscribe_bulk_body:
      "Aster Mail envía una solicitud de baja a cada remitente que la acepte.",
    manual_unsubscribe_link: "Enlace de cancelación manual:",
    empty_snoozed_title: "No hay correos pospuestos",
    empty_snoozed_subtitle: "Los correos que pospongas aparecen aquí",
    empty_scheduled_title: "Nada programado",
    empty_scheduled_subtitle:
      "Los correos que programes para más tarde aparecen aquí",
    empty_alias_title: "Aún no hay correo para este alias",
    empty_alias_subtitle:
      "El correo enviado a este alias o desde él aparece aquí",
    list_loading: "Cargando",
    list_offline_waiting:
      "Estás sin conexión. Tu correo se cargará cuando vuelvas a conectarte.",
    list_load_failed_title: "Tu correo no se cargó",
    block_sender_spam_warning:
      "Los correos nuevos de este remitente van a Spam. Puedes desbloquearlo más tarde desde tu lista de bloqueados.",
    block_sender_confirm_message:
      "¿Bloquear a {{email}}? Ya no recibirás correos de esta persona.",
    unsubscribe_confirm_message:
      "¿Cancelar la suscripción a esta lista de correo?",
    max_composers_warning:
      "Puedes tener hasta tres ventanas de redacción abiertas a la vez. Para abrir una nueva, cierra una. Tus borradores están guardados.",
    self_destruct_tooltip:
      "Este correo se eliminará permanentemente después de que expire el temporizador",
    add_link_to_selection: 'Agregar un enlace a "{{text}}"',
    advanced_search: "Búsqueda avanzada",
    select_all_in_folder_unknown:
      "Seleccionar todas las conversaciones de {{ folder }}",
    all_in_folder_selected_unknown:
      "Todas las conversaciones de {{ folder }} están seleccionadas.",
    all_in_folder_selected:
      "Todas las {{ count }} conversaciones están seleccionadas.",
    all_in_folder_selected_one: "{{ count }} conversación está seleccionada.",
    all_on_page_selected:
      "Las {{ count }} conversaciones de esta página están seleccionadas.",
    all_on_page_selected_one:
      "{{ count }} conversación de esta página está seleccionada.",
    attachment_singular: "archivo adjunto",
    load_attachments: "Cargar archivos adjuntos",
    bounced: "Rebotado",
    copy_headers: "Copiar encabezados",
    create_filter: "Crear filtro",
    delivered: "Entregado",
    download_file_named: "Descargar {{filename}}",
    download_headers: "Descargar encabezados",
    email_is_clean: "No se detectaron elementos de seguimiento en este correo.",
    encryption_label: "Cifrado",
    format_label: "Formato",
    format_html: "HTML",
    format_plain_text: "Texto plano",
    format_html_and_plain_text: "HTML y texto plano",
    filter_after: "Después de: {{ value }}",
    filter_before: "Antes de: {{ value }}",
    filter_date: "Fecha: {{ value }}",
    filter_filename: "Nombre de archivo: {{ value }}",
    filter_folder: "Carpeta: {{ value }}",
    filter_from: "De: {{ value }}",
    filter_has_type: "Tiene {{ type }}",
    filter_id: "ID: {{ value }}",
    filter_in: "En: {{ value }}",
    filter_label: "Etiqueta: {{ value }}",
    filter_larger: "Mayor que: {{ value }}",
    filter_no_attachments: "Sin adjuntos",
    filter_no_type: "Sin {{ type }}",
    filter_not_prefix: "no",
    filter_not_starred: "Sin estrella",
    filter_read: "Leído",
    filter_size: "Tamaño: {{ value }}",
    filter_smaller: "Menor que: {{ value }}",
    filter_subject: "Asunto: {{ value }}",
    filter_to: "Para: {{ value }}",
    filter_contact: "Contacto: {{ value }}",
    filter_type_archive: "Archivo comprimido",
    filter_type_audio: "Audio",
    filter_type_document: "Documento",
    filter_type_image: "Imagen",
    filter_type_pdf: "PDF",
    filter_type_spreadsheet: "Hoja de cálculo",
    filter_type_video: "Vídeo",
    folder_item_count: "{{count}} elementos",
    folder_item_count_singular: "{{count}} elemento",
    font: "Fuente",
    fonts: "Fuentes",
    forward_subject_prefix: "Fwd:",
    forward_as_attachment: "Reenviar como adjunto",
    forward_as_attachment_failed:
      "No se pudo adjuntar este correo. Inténtalo de nuevo.",
    priority: "Prioridad",
    priority_high: "Alta",
    priority_normal: "Normal",
    priority_low: "Baja",
    high_priority: "Prioridad alta",
    low_priority: "Prioridad baja",
    edit_subject: "Editar asunto",
    reset_subject: "Restablecer asunto",
    field_not_editable: "No puedes editar este campo",
    forwarded_count: "{{count}} reenviado",
    forwarded_count_k: "{{count}}k reenviados",
    headers_copied: "Encabezados copiados",
    hide_headers: "Ocultar encabezados",
    image: "Imagen",
    images: "Imágenes",
    indexing_messages: "Indexando mensajes...",
    message_download_status:
      "Estado de descarga de mensajes: {{done}} de {{total}}",
    message_download_count: "Mensajes descargados: {{done}}",
    estimated_time_remaining: "Tiempo restante estimado: {{duration}}",
    download_paused: "Descarga en pausa",
    pause_download_action: "Pausar",
    resume_download_action: "Reanudar",
    search_index_title: "Indexando el correo",
    search_index_paused_title: "Indexación en pausa",
    search_index_progress: "{{done}} de {{total}} indexados",
    search_index_progress_unknown: "{{done}} indexados",
    search_index_why:
      "Tu correo está cifrado de extremo a extremo, así que solo tu dispositivo puede buscar en él. Aster descarga tu lista de mensajes y descifra el remitente, el asunto y la fecha en un índice privado que se guarda en este navegador. El índice se crea una vez por cada navegador o dispositivo en el que inicias sesión y después se actualiza en segundo plano cuando llega, cambia o se elimina correo. Los resultados aparecen mientras se ejecuta y puedes pausarlo en cualquier momento.",
    search_index_why_content:
      "La búsqueda de contenido está activada, así que el texto de los mensajes también se indexa. Esto tarda más y usa más almacenamiento en este dispositivo.",
    search_index_resume: "Reanudar",
    search_searching_title: "Buscando en tu correo",
    search_index_preparing: "Preparando tu índice privado",
    search_index_eta_under_minute: "Queda menos de un minuto",
    search_index_eta_minutes: "Quedan unos {{value}} minutos",
    search_index_eta_minutes_one: "Queda alrededor de {{value}} minuto",
    search_index_eta_hours: "Quedan unas {{value}} horas",
    search_index_eta_hours_one: "Queda alrededor de {{value}} hora",
    search_index_live_hint:
      "Las coincidencias aparecen en cuanto se encuentran.",
    search_searching_more: "Buscando en más correo",
    search_index_why_label: "Por qué la búsqueda necesita un índice",
    insert_link_title: "Insertar enlace",
    last_forwarded: "Último: {{ date }}",
    link_text_optional: "Texto del enlace (opcional)",
    links_cleaned: "Enlaces limpiados",
    load_external_content: "Cargar contenido externo",
    external_content_hidden: "El contenido externo está oculto",
    show_external_content: "Mostrar contenido",
    trackers_blocked_count: "Rastreadores bloqueados: {{count}}",
    trackers_stay_blocked:
      "Los rastreadores siguen bloqueados al mostrar el contenido.",
    always_load_images_from: "Cargar siempre las imágenes de {{domain}}",
    image_loading_settings: "Configuración de imágenes",
    location_label: "Ubicación",
    message_details: "Detalles del mensaje",
    message_headers: "Encabezados del mensaje",
    message_id_label: "Identificador del mensaje",
    more_folders_count: "{{count}} carpeta(s) más",
    n_blocked: "{{count}} bloqueado(s)",
    n_messages: "{{count}} mensaje(s)",
    no_emails_match_query: "Ningún correo coincide con “{{query}}”",
    showing_results_for: "Mostrando resultados de “{{corrected}}”",
    search_instead_for: "Buscar “{{original}}” en su lugar",
    no_raw_headers: "No hay encabezados disponibles",
    notification_mention: "{{ sender }} te mencionó",
    notification_new_email: "Nuevo correo de {{ sender }}",
    notification_reply: "{{ sender }} respondió",
    op_after_date: "Después del",
    op_before_date: "Antes del",
    op_exclude_sender: "Excluir remitente",
    op_from_last_month: "El mes pasado",
    op_from_last_week: "La semana pasada",
    op_from_this_month: "Este mes",
    op_from_this_week: "Esta semana",
    op_from_today: "Hoy",
    op_from_yesterday: "Ayer",
    op_has_archive: "Tiene archivo comprimido",
    op_has_attachments: "Tiene adjuntos",
    op_has_audio: "Tiene audio",
    op_has_document: "Tiene documento",
    op_has_image: "Tiene imagen",
    op_has_pdf: "Tiene PDF",
    op_has_spreadsheet: "Tiene hoja de cálculo",
    op_has_video: "Tiene video",
    op_in_drafts: "En borradores",
    chip_any_time: "Cualquier fecha",
    chip_last_7_days: "Últimos 7 días",
    chip_last_30_days: "Últimos 30 días",
    chip_last_6_months: "Últimos 6 meses",
    chip_last_year: "Último año",
    chip_older_than_year: "Más de un año",
    chip_custom_range: "Intervalo personalizado",
    chip_has_attachment: "Con adjunto",
    chip_attachment_image: "Imagen",
    chip_attachment_document: "Documento",
    chip_attachment_pdf: "PDF",
    chip_attachment_video: "Vídeo",
    chip_is_unread: "No leídos",
    chip_name_or_email: "Nombre o correo",
    chip_no_people: "No hay personas coincidentes",
    chip_advanced_search: "Búsqueda avanzada",
    chip_everywhere: "En todas partes",
    chip_everywhere_hint: "Incluye Spam y Papelera",
    spam_trash_hidden_notice:
      "Algunos mensajes en Spam y Papelera coinciden con tu búsqueda.",
    search_index_partial:
      "Tu correo aún no está indexado por completo en este dispositivo, así que es posible que falten algunos mensajes en estos resultados.",
    search_index_incomplete:
      "No se pudo leer parte de tu índice de búsqueda en este dispositivo, por lo que pueden faltar algunos mensajes en estos resultados.",
    view_spam_trash_messages: "Ver mensajes",
    search_scope_anywhere: "Correo, spam y papelera",
    op_in_anywhere: "En todas partes, incluidos spam y papelera",
    op_in_inbox: "En la bandeja de entrada",
    op_in_sent: "En enviados",
    op_in_trash: "En la papelera",
    op_larger_than: "Mayor que",
    op_read_emails: "Correos leídos",
    op_search_by_folder: "Buscar por carpeta",
    op_search_by_label: "Buscar por etiqueta",
    op_search_by_message_id: "Buscar por identificador",
    op_search_by_recipient: "Buscar por destinatario",
    op_search_by_sender: "Buscar por remitente",
    op_search_filename: "Buscar por nombre de archivo",
    op_search_in_subject: "Buscar en el asunto",
    op_size_range: "Rango de tamaño",
    op_smaller_than: "Menor que",
    op_starred_emails: "Correos con estrella",
    op_unread_emails: "Correos no leídos",
    op_without_attachments: "Sin adjuntos",
    keep_subscription: "Mantener suscripción",
    open_unsubscribe_page: "Abrir página para cancelar suscripción",
    param_removed_from_n_links: "{{param}} eliminado de {{count}} enlace(s)",
    reply_quote_header: "El {{date}}, {{name}} escribió:",
    reply_subject_prefix: "Re:",
    reply_from_mismatch_title: "¿Responder desde otra dirección?",
    reply_from_mismatch_message:
      "Este correo se recibió en {{ received }}, pero tu respuesta se enviará desde {{ selected }}. Responder desde otra dirección puede revelarla al remitente y la respuesta podría ser rechazada.",
    reply_from_mismatch_use_received: "Usar dirección de recepción",
    sending_disabled_badge: "Envío desactivado",
    shake_feedback_prompt: "¿Algo no funciona? Cuéntanoslo.",
    shake_feedback_send: "Enviar comentarios",
    shake_feedback_dismiss: "No, gracias",
    reply_from_mismatch_banner:
      "Este correo se recibió en {{ received }}, pero tu respuesta se enviará desde {{ selected }}.",
    reply_from_mismatch_banner_switch: "Enviar desde {{ received }}",
    reply_from_mismatch_send_anyway: "Enviar de todos modos",
    reply_from_unknown_title: "Comprueba la dirección del remitente",
    reply_from_unknown_message:
      "Aster no puede determinar cuál de tus direcciones recibió este correo. Tu respuesta se enviará desde {{ selected }}. Para enviar desde otra dirección, cancela y elígela primero.",
    search_date_within: "Dentro de",
    search_does_not_have: "No contiene",
    search_from_placeholder: "nombre@ejemplo.com",
    search_has_words: "Contiene las palabras",
    search_section_message: "Mensaje",
    search_section_filters: "Filtros",
    search_message_content: "Contenido del mensaje",
    search_message_content_help: "Buscar en el contenido de los mensajes",
    search_message_content_help_body:
      "Tus mensajes están cifrados de extremo a extremo, así que hay que descargarlos e indexarlos en este dispositivo antes de poder buscar en su texto. Esto puede ocupar bastante espacio. El índice nunca sale de este dispositivo y se elimina al cerrar sesión.",
    search_placeholder_hint: "Buscar correos...",
    search_scope_all: "Todo",
    search_scope_label: "Alcance de búsqueda",
    search_size_greater: "Mayor que",
    search_size_label: "Tamaño",
    search_size_less: "Menor que",
    search_size_op: "Operador de tamaño",
    search_size_unit: "Unidad",
    search_to_placeholder: "nombre@ejemplo.com",
    search_subject_placeholder: "Palabras del asunto",
    search_has_words_placeholder: "Palabras en cualquier parte del mensaje",
    search_does_not_have_placeholder: "Palabras que excluir",
    search_within_1_day: "1 día",
    search_within_1_month: "1 mes",
    search_within_1_week: "1 semana",
    search_within_1_year: "1 año",
    search_within_2_weeks: "2 semanas",
    search_within_3_days: "3 días",
    search_within_3_months: "3 meses",
    search_within_6_months: "6 meses",
    search_within_any: "Cualquier momento",
    searching_message_content: "Buscar en el contenido",
    search_taking_too_long: "La búsqueda está tardando demasiado",
    search_refine_terms:
      "Intenta acotar tu búsqueda con términos más específicos.",
    refine_your_search_action: "Refinar tu búsqueda",
    turn_off_indexing_action: "Desactivar indexación",
    select_all_in_folder:
      "Seleccionar las {{ count }} conversaciones en {{ folder }}",
    select_all_in_folder_one:
      "Seleccionar {{ count }} conversación en {{ folder }}",
    show_headers: "Mostrar encabezados",
    show_trimmed_content: "Mostrar contenido recortado",
    size_label: "Tamaño",
    spam_auto_delete_notice:
      "Los mensajes de Spam se eliminan después de {{ days }} días.",
    trash_auto_delete_notice_family:
      "Los mensajes se eliminan {{ days }} días después de moverse a la Papelera, según lo establecido por el administrador de la familia.",
    spam_auto_delete_notice_family:
      "Los mensajes de Spam se eliminan después de {{ days }} días, según lo establecido por el administrador de la familia.",
    spy_pixels_blocked: "Píxeles espía bloqueados",
    stylesheet: "Hoja de estilo",
    to_recipients_prefix: "para {{ recipients }}",
    received_on_prefix: "recibido en {{ address }}",
    received_via_alias: "entregado a tu alias {{ address }}",
    alias_sender_leaked_title:
      "Es posible que esta dirección se haya filtrado o vendido",
    alias_sender_unexpected:
      "{{ domain }} no es uno de los sitios web que guardaste para {{ address }}.",
    alias_sender_ghost:
      "{{ domain }} escribió a tu alias fantasma {{ address }}, pero tú no has escrito en esta conversación.",
    alias_sender_disable: "Desactivar esta dirección",
    alias_sender_approve: "Este remitente es de confianza",
    exact_sent: "Enviado: {{ date }}",
    exact_received: "Recibido: {{ date }}",
    forwarded_via: "a través de {{ address }}",
    forwarded_by_label: "Reenviado por",
    new_reaction: "Reacción nueva",
    tracker: "Rastreador",
    trackers: "Rastreadores",
    tracking_protection: "Protección contra rastreo",
    trash_auto_delete_notice:
      "Los mensajes se eliminan {{ days }} días después de moverse a la Papelera.",
    try_adjusting_filters: "Intenta ajustar tus filtros",
    url_label: "URL",
    official_sender: "Dirección oficial de Aster",
    official_sender_desc:
      "Este mensaje proviene de una dirección oficial de Aster. Aster nunca te pedirá tu contraseña ni tu frase de recuperación por correo.",
    system_sender_no_replies:
      "Esta dirección envía mensajes automáticos y no puede recibir respuestas.",
    zero_access_encrypted: "Cifrado de extremo a extremo",
    sort_by: "Ordenar por",
    sort_date: "Fecha",
    sort_field_sender: "Remitente",
    sort_field_subject: "Asunto",
    sort_field_size: "Tamaño",
    sort_a_to_z: "De la A a la Z",
    sort_z_to_a: "De la Z a la A",
    sort_largest_first: "Más grandes primero",
    sort_smallest_first: "Más pequeños primero",
    sort_waiting_for_index:
      "Disponible cuando la búsqueda termine de indexar ({{percent}} %)",
    sort_not_with_categories:
      "No disponible con las categorías de la bandeja de entrada",
    sort_only_by_date_here: "Aquí solo se ordena por fecha",
    list_load_more_failed: "No se pudieron cargar más correos.",
    newest_first: "Más recientes primero",
    oldest_first: "Más antiguos primero",
    archive_conversation_count: "Archivar conversación ({{count}} mensajes)",
    move_conversation_to_trash_count:
      "Mover conversación a la papelera ({{count}} mensajes)",
    translation_unsupported: "{{language}} todavía no es compatible.",
    translation_unsupported_info_title: "Por qué no se tradujo",
    translation_unavailable_info_title: "Por qué no se tradujo",
    translation_unsupported_info_body:
      "La traducción se realiza por completo en tu dispositivo, así que solo funciona con los paquetes de idioma que incluye Aster. Todavía no hay paquete para {{language}}, y no se envió nada a ningún servidor.",
    translation_unsupported_info_body_list:
      "La traducción se realiza por completo en tu dispositivo, así que solo funciona con los paquetes de idioma que incluye Aster. Todavía no hay paquete para {{language}}. Disponibles ahora mismo: {{languages}}. No se envió nada a ningún servidor.",
    translation_unavailable_info_body:
      "El traductor del dispositivo no pudo terminar este mensaje. Esto puede ocurrir cuando el paquete de idioma aún se está descargando, el mensaje mezcla varios idiomas o se compone sobre todo de nombres, números y enlaces. No se envió nada a ningún servidor.",
    more_folders_count_one: "+{{count}} carpeta más",
    more_folders_count_other: "+{{count}} carpetas más",
    more_messages_count: "{{count}} mensajes más",
    more_messages_count_one: "{{count}} mensaje más",
    more_messages_count_other: "{{count}} mensajes más",
    reply_to_name: "Responder a {{name}}",
    reply_all_to_name: "Responder a {{name}} y a todos",
    forward_message_heading: "Reenviar mensaje",
    param_removed_from_n_links_one: "{{param}} eliminado de {{count}} enlace",
    param_removed_from_n_links_other:
      "{{param}} eliminado de {{count}} enlaces",
    bulk_delete_title: "¿Eliminar {{count}} correos definitivamente?",
    bulk_delete_title_one: "¿Eliminar 1 correo definitivamente?",
    bulk_delete_title_other: "¿Eliminar {{count}} correos definitivamente?",
    bulk_spam_title: "¿Denunciar {{count}} correos como spam?",
    bulk_spam_title_one: "¿Denunciar 1 correo como spam?",
    bulk_spam_title_other: "¿Denunciar {{count}} correos como spam?",
    confirm_bulk_action_count_description:
      "Esto afecta a los {{count}} correos.",
    confirm_bulk_action_count_description_other:
      "Esto afecta a los {{count}} correos.",
    confirm_bulk_action_scope_description:
      "Esto afecta a los {{count}} correos de {{scope}}.",
    confirm_bulk_action_scope_description_other:
      "Esto afecta a los {{count}} correos de {{scope}}.",
    remove_label: "Quitar la etiqueta",
    sender_rule_created:
      "El correo nuevo de este remitente ahora va a {{category}}.",
    sender_rule_offer:
      "Sueles mover el correo de {{sender}} a {{category}}. ¿Quieres que se haga automáticamente?",
    category_future_prompt_one:
      "Movido a {{category}}. ¿Quieres hacer lo mismo con los mensajes futuros de {{sender}}?",
    category_future_prompt_many:
      "Movido a {{category}}. ¿Quieres hacer lo mismo con los mensajes futuros de estos {{count}} remitentes?",
    category_future_done_one:
      "Los mensajes futuros de {{sender}} irán a {{category}}.",
    category_future_done_many:
      "Los mensajes futuros de estos {{count}} remitentes irán a {{category}}.",
    screener_everyone_at: "todos en @{{domain}}",
    screener_result_let_in:
      "Has dejado entrar a {{who}}. {{count}} correos movidos a {{place}}.",
    screener_result_let_in_one:
      "Has dejado entrar a {{who}}. {{count}} correo movido a {{place}}.",
    screener_result_blocked:
      "Has bloqueado a {{who}}. {{count}} correos movidos a la Papelera.",
    screener_result_blocked_one:
      "Has bloqueado a {{who}}. {{count}} correo movido a la Papelera.",
    screener_result_spam:
      "Has enviado a {{who}} a Spam. {{count}} correos movidos a Spam.",
    screener_result_spam_one:
      "Has enviado a {{who}} a Spam. {{count}} correo movido a Spam.",
    screener_sender_gone: "Este remitente ya se gestionó en otro dispositivo.",
    screener_undo_failed: "No se pudo deshacer. Inténtalo de nuevo.",
    screener_banner_title: "{{count}} remitentes nuevos esperan",
    screener_banner_title_one: "{{count}} remitente nuevo espera",
    screener_banner_body:
      "Sus correos se retienen hasta que decidas. El más antiguo lleva {{count}} días esperando.",
    screener_banner_body_one:
      "Sus correos se retienen hasta que decidas. El más antiguo lleva {{count}} día esperando.",
    screener_banner_body_today:
      "Sus correos se retienen hasta que decidas. El más antiguo llegó hoy.",
    screener_review: "Revisar remitentes",
    screener_title: "Remitentes nuevos",
    screener_subtitle:
      "{{count}} esperando, los más antiguos primero. Los remitentes nunca sabrán lo que decides.",
    screener_subtitle_one:
      "{{count}} esperando. Los remitentes nunca sabrán lo que decides.",
    screener_back_to_inbox: "Volver a la bandeja de entrada",
    screener_let_in: "Dejar entrar",
    screener_block: "Bloquear",
    screener_let_in_options: "Opciones para dejar entrar a {{name}}",
    screener_block_options: "Opciones para bloquear a {{name}}",
    screener_menu_who: "Quién",
    screener_menu_deliver_to: "Entregar en",
    screener_menu_their_mail: "Sus correos",
    screener_only_address: "Solo {{address}}",
    screener_everyone_at_domain: "Todos en @{{domain}}",
    screener_block_completely: "Bloquear por completo",
    screener_block_completely_hint:
      "Los correos en espera van a la Papelera. Los futuros no se entregan.",
    screener_block_spam: "Enviar a Spam",
    screener_block_spam_hint: "Los correos en espera y los futuros van a Spam.",
    screener_waiting_days: "Esperando desde hace {{count}} días",
    screener_waiting_days_one: "Esperando desde hace {{count}} día",
    screener_waiting_today: "Llegó hoy",
    screener_show_all: "Mostrar los {{count}} correos",
    screener_show_fewer: "Mostrar menos",
    screener_more_hidden: "{{count}} correos más no se pueden mostrar aquí.",
    screener_more_hidden_one: "{{count}} correo más no se puede mostrar aquí.",
    screener_no_preview: "Este correo no se puede mostrar aquí.",
    screener_read_only:
      "Se muestra como texto sin formato. Los enlaces y las imágenes siguen desactivados hasta que dejes entrar al remitente.",
    screener_empty_title: "Nadie está esperando",
    screener_empty_body:
      "Los remitentes nuevos aparecerán aquí y en tu bandeja de entrada.",
    screener_off_title: "El filtro de remitentes está desactivado",
    screener_off_body:
      "Actívalo para retener el correo de personas de las que aún no has recibido nada.",
    screener_open_settings: "Ajustes del filtro",
    screener_load_failed: "No se pudieron cargar los remitentes nuevos.",
    screener_shortcut_let_in: "Dejar entrar",
    screener_shortcut_block: "Bloquear",
    screener_shortcut_move: "Siguiente o anterior",
    screener_shortcut_undo: "Deshacer",
    screener_deciding: "Guardando tu elección",
    screener_more_choices: "Más opciones para {{name}}",
  },
  auth: {
    mail_mobile_platforms: "iPhone, iPad y Android",
    mail_desktop_platforms: "Windows, Mac y Linux",
    download_apps_sync_note:
      "Tu correo, tus contactos y tus ajustes se mantienen sincronizados en todos los dispositivos en los que inicies sesión.",
    custom_domain_later_note: "Puedes añadir un dominio más tarde en Ajustes.",
    notifications_private_note:
      "Puedes elegir qué notificaciones recibes en cualquier momento en Ajustes.",
    turn_on_notifications: "Activar notificaciones",
    recovery_codes_only_way:
      "Aster no puede ver tu contraseña ni leer tu correo. Si olvidas tu contraseña, necesitarás estos códigos para recuperar tu cuenta.",
    password_requirements: "Requisitos de la contraseña",
    account_chooser_title: "Elige una cuenta",
    account_chooser_body: "Esta dirección no corresponde a ninguna cuenta con la sesión iniciada en este dispositivo. Elige una cuenta para continuar.",
    account_chooser_signed_out_body:
      "Elige una cuenta guardada en este dispositivo para continuar.",
    account_chooser_empty: "No hay ninguna cuenta con la sesión iniciada en este dispositivo.",
    passkey_verification: "Verificar con clave de acceso",
    use_passkey_or_key:
      "Usa la clave de acceso de este dispositivo, de tu gestor de contraseñas o de tu llave de seguridad",
    use_passkey_instead: "Usar clave de acceso en su lugar",
    sign_in: "Iniciar sesión",
    sign_out: "Cerrar sesión",
    sign_up: "Registrarse",
    your_accounts: "Tus cuentas",
    greeting: "Hola, {{name}}",
    greeting_morning: "Buenos días",
    greeting_afternoon: "Buenas tardes",
    greeting_evening: "Buenas noches",
    greeting_comma: ",",
    greeting_night: "De madrugada",
    manage_account: "Gestionar cuenta de Aster",
    sign_out_all: "Cerrar sesión en todas las cuentas",
    session_expired_tag: "Sesión caducada",
    default_account: "Predeterminada",
    change_photo: "Cambiar foto",
    add_another_account: "Añadir otra cuenta",
    resubscribe_to_aster: "Volver a suscribirte a Aster",
    switch_to_account: "Cambiar a esta cuenta",
    remove_account: "Eliminar de este dispositivo",
    account_limit_for_plan:
      "Tu plan permite hasta {{max}} cuentas conectadas. Actualiza para añadir más.",
    email: "Correo electrónico",
    password: "Contraseña",
    confirm_password: "Confirmar contraseña",
    forgot_password: "¿Olvidaste tu contraseña?",
    reset_password: "Restablecer contraseña",
    remember_me: "Recordarme",
    create_account: "Crear cuenta",
    already_have_account: "¿Ya tienes una cuenta?",
    dont_have_account: "¿No tienes una cuenta?",
    terms_of_service: "Términos de servicio",
    privacy_policy: "Política de privacidad",
    username: "Nombre de usuario",
    sign_in_to_aster: "Iniciar sesión en Aster",
    enter_credentials: "Ingresa tus credenciales para acceder a tu cuenta",
    signing_in: "Iniciando sesión...",
    keep_signed_in: "Mantener sesión iniciada",
    back_to_inbox: "Volver a la bandeja de entrada",
    back_to_link_device: "Volver a vincular dispositivo",
    enter_password_placeholder: "Ingresa tu contraseña",
    authenticating: "Autenticando...",
    fetching_auth_data: "Obteniendo datos de autenticación...",
    verifying_credentials: "Verificando credenciales...",
    sign_in_enhanced_unavailable:
      "Aster Mail no pudo usar la protección de inicio de sesión mejorada para esta cuenta, así que aún no has iniciado sesión. Si cambiaste tu contraseña en otro dispositivo, vuelve a iniciar sesión para continuar con la protección estándar.",
    sign_in_older_method_requested:
      "El servidor pidió a este dispositivo que use el método de inicio de sesión anterior para tu cuenta, así que aún no has iniciado sesión. Esto no debería ocurrir a menos que hayas cambiado tu contraseña en otro dispositivo. Si la cambiaste, vuelve a iniciar sesión para continuar. Si no la cambiaste, no inicies sesión en este dispositivo y contacta con el soporte.",
    sign_in_standard_protection:
      "La protección de inicio de sesión mejorada no está disponible en este momento, así que iniciaste sesión con la protección estándar.",
    sign_in_enhanced_required:
      "Aster Mail no pudo usar la protección de inicio de sesión mejorada, así que no has iniciado sesión. Este dispositivo solo inicia sesión en esta cuenta con protección mejorada. Vuelve a intentarlo en unos minutos.",
    checkout_link_expired:
      "Este enlace de inicio de sesión ha caducado. Inicia sesión con tu nombre de usuario y contraseña.",
    decrypting_vault: "Descifrando tu bóveda de claves...",
    getting_user_info: "Obteniendo información del usuario...",
    checkout_confirm_title: "Termina de iniciar sesión",
    checkout_confirm_description:
      "Tu compra se ha completado. Para abrir tu buzón, continúa como {{email}}.",
    checkout_confirm_description_crypto:
      "Tu cuenta está lista. Para terminar de pagar, continúa como {{email}}.",
    enter_backup_code: "Introducir código de respaldo",
    backup_code_length_error:
      "Un código de respaldo tiene 12 caracteres (8 en los códigos antiguos). Comprueba el código e inténtalo de nuevo.",
    two_fa_temporarily_locked:
      "Demasiados intentos fallidos. La verificación en dos pasos está bloqueada durante unos 15 minutos.",
    two_fa_code_already_used:
      "Ese código ya se ha usado. Espera a que tu aplicación de autenticación muestre un código nuevo e inténtalo de nuevo.",
    too_many_2fa_attempts:
      "Demasiados intentos de 2FA. Espera unos minutos y vuelve a intentarlo.",
    sign_in_session_expired:
      "Tu sesión de inicio expiró. Vuelve atrás e inicia sesión de nuevo.",
    backup_codes_remaining_after_login: "Quedan {{count}} códigos de respaldo",
    backup_codes_remaining_after_login_one:
      "Queda {{count}} código de respaldo",
    backup_code_description:
      "Ingresa uno de tus códigos de respaldo para iniciar sesión",
    backup_code_single_use:
      "Cada código de respaldo solo se puede usar una vez",
    backup_code_placeholder: "XXXX-XXXX-XXXX",
    use_authenticator_instead: "Usar aplicación de autenticación en su lugar",
    recovery_code_in_backup_field:
      "Este es un código de recuperación, no un código de respaldo. Para usarlo, restablece tu contraseña con tu código de recuperación.",
    reset_with_recovery_code: "Restablecer con código de recuperación",
    no_backup_codes_title: "Iniciar sesión sin tu llave de acceso",
    no_backup_codes_description:
      "Los códigos de respaldo se generan con una aplicación de autenticación, y esta cuenta no usa ninguna. Para iniciar sesión sin tu llave de acceso, restablece tu contraseña con uno de tus códigos de recuperación. Tus correos, contactos y ajustes se conservan, y después puedes añadir una nueva llave de acceso.",
    try_passkey_again: "Volver a intentar con la llave de acceso",
    two_factor_auth_title: "Autenticación de dos factores",
    enter_2fa_code:
      "Ingresa el código de 6 dígitos de tu aplicación de autenticación",
    use_backup_code_instead: "Usar un código de respaldo en su lugar",
    recovery_codes_warning:
      "Sin códigos de recuperación, nadie podrá devolverte el acceso a esta cuenta si olvidas tu contraseña, y tus datos cifrados se perderían para siempre. ¿Continuar sin guardarlos?",
    create_aster_account: "Crea tu cuenta de Aster",
    create_your_free_account: "Crea tu cuenta gratuita",
    one_account_all_services:
      "Una cuenta para todos los servicios de Aster. Gratis, segura y privada.",
    create_free_account: "Crear cuenta gratuita",
    sign_in_existing: "Iniciar sesión en cuenta existente",
    your_new_aster_address: "Tu nueva dirección de Aster Mail",
    profile_color: "Color de perfil",
    secure_your_account: "Protege tu cuenta",
    create_strong_password:
      "Crea una contraseña segura para proteger tu cuenta",
    setting_up_account: "Configurando tu cuenta",
    save_recovery_codes: "Guarda tus códigos de recuperación",
    store_codes_safely:
      "Guárdalos en un lugar seguro, como un gestor de contraseñas o una copia impresa. Cada código funciona una vez.",
    download_key: "Descargar clave",
    download_as_text: "Descargar como texto",
    recovery_download_failed:
      "No se pudo descargar el archivo. Inténtalo de nuevo.",
    add_backup_email: "Añadir correo de respaldo",
    skip_for_now: "Omitir por ahora",
    create_your_account: "Crea tu cuenta",
    welcome_workspace_subtitle:
      "Te damos la bienvenida a Aster. Elige un nombre de usuario para empezar.",
    username_placeholder: "Usuario",
    switch_domain: "Cambiar dominio",
    sign_in_domain_hint:
      "Elige el dominio de tu dirección. Si no estás seguro, cualquiera de los dos funciona.",
    terms_footer_continue:
      "Al continuar, confirmas que has leído y aceptas los siguientes documentos de Aster:",
    terms_footer_next:
      "Al hacer clic en Siguiente, confirmas que has leído y aceptas los siguientes documentos de Aster:",
    create_a_password: "Crea una contraseña",
    recommend_strong_password:
      "Usa al menos 12 caracteres, con mayúsculas, minúsculas y un número",
    downloading: "Descargando...",
    copy_key: "Copiar clave",
    copy_codes: "Copiar códigos",
    copy_codes_to_clipboard: "Copiar al portapapeles",
    password_recovery_email: "Correo de recuperación de contraseña",
    recovery_email_step_desc:
      "Añade una dirección de correo para volver a entrar en tu cuenta si pierdes tus códigos de recuperación.",
    download_apps_title: "Descarga las apps para móvil y escritorio",
    download_apps_desc:
      "Lleva tu bandeja de entrada contigo en todos tus dispositivos.",
    mail_mobile: "Mail Mobile",
    mail_mobile_desc: "Lee y envía correo cifrado desde tu teléfono.",
    mail_desktop: "Mail Desktop",
    mail_desktop_desc: "La app de escritorio para Windows, macOS y Linux.",
    notifications_step_title: "Activa las notificaciones del navegador",
    notifications_step_desc:
      "Recibe un aviso cuando llegue correo nuevo, incluso si esta pestaña está en segundo plano.",
    notifications_turned_on: "Las notificaciones están activadas",
    notifications_blocked_hint:
      "Las notificaciones están bloqueadas. Para activarlas, permite las notificaciones de este sitio en la configuración de tu navegador.",
    notifications_sample_body:
      "Recibirás una notificación como esta cuando llegue correo nuevo.",
    notification_preview_title: "Mensaje nuevo",
    notification_preview_body:
      "Tienes un mensaje nuevo en tu bandeja de entrada.",
    turn_on: "Activar",
    addresses_step_title: "Crea direcciones para distintos usos",
    addresses_step_desc:
      "Añade direcciones adicionales para el trabajo, boletines o compras. Todas llegan a la misma bandeja de entrada.",
    address_n: "Dirección {{n}}",
    address_must_begin_end_alphanumeric:
      "La dirección de correo debe empezar y terminar con una letra o un número.",
    addresses_step_check_failed:
      "La comprobación de seguridad no se completó. Inténtalo de nuevo u omite este paso.",
    custom_domain_step_title: "Personaliza tu dirección con un dominio propio",
    custom_domain_step_desc:
      "Envía y recibe correo desde una dirección en un dominio que te pertenece.",
    custom_domain_own: "Configurar un dominio que ya tienes",
    custom_domain_own_desc:
      "Conecta un dominio de cualquier registrador en pocos minutos.",
    custom_domain_new: "Obtener un dominio nuevo",
    custom_domain_new_desc: "Busca y compra un dominio sin salir de Aster.",
    recovery_email_required_gate_title: "Correo de recuperación obligatorio",
    recovery_email_required_gate_desc:
      "Se requiere un correo de recuperación para crear una cuenta adicional. Esto ayuda a proteger todas tus cuentas.",
    username_min_length: "Usa al menos 3 caracteres",
    username_max_length: "Usa menos de 40 caracteres.",
    username_alphanumeric:
      "Usa letras, números y puntos. Los puntos no pueden ir al principio, al final ni duplicados.",
    username_not_available:
      "Este nombre de usuario no está disponible. Prueba con otro.",
    password_req_length: "Al menos 8 caracteres",
    password_req_uppercase: "Una letra mayúscula",
    password_req_lowercase: "Una letra minúscula",
    password_req_number: "Un número",
    password_max_length_register: "Usa menos de 128 caracteres.",
    password_invalid_chars: "Usa solo caracteres estándar del teclado.",
    password_error_length: "Usa 8 caracteres o más en tu contraseña.",
    password_error_length_register: "Usa 12 caracteres o más en tu contraseña.",
    complete_captcha_first:
      "Completa la verificación de seguridad para continuar.",
    password_error_uppercase: "Incluye al menos una letra mayúscula.",
    password_error_lowercase: "Incluye al menos una letra minúscula.",
    password_error_number: "Incluye al menos un número.",
    password_hint_length: "Usa 12 caracteres o más",
    password_hint_case: "Añade letras mayúsculas y minúsculas",
    password_hint_number: "Añade al menos un número",
    password_hint_confirm: "Ahora escríbela otra vez para confirmarla",
    password_hint_good: "Tu contraseña está bien",
    password_rule_length: "Al menos 12 caracteres",
    password_rule_case: "Letras mayúsculas y minúsculas",
    password_rule_number: "Al menos un número",
    passwords_match: "Las contraseñas coinciden",
    download_codes_pdf: "Descargar como PDF",
    passwords_do_not_match_register:
      "Las contraseñas no coinciden. Vuelve a introducirlas.",
    registration_failed:
      "El registro no se completó y no se creó ninguna cuenta. Empieza de nuevo e inténtalo otra vez.",
    recovery_codes_copied: "Códigos de recuperación copiados",
    recovery_code_copied: "Código de recuperación copiado",
    click_eye_reveal:
      "Haz clic en el icono del ojo para revelar los códigos primero",
    continue_without_download: "Continuar sin descargar",
    please_enter_recovery_email:
      "Introduce un correo de recuperación. Puedes usarlo para volver a acceder a tu cuenta si olvidas tu contraseña.",
    please_enter_valid_email:
      "Introduce una dirección de correo válida, como nombre@example.com.",
    recovery_email_conflict:
      "Esta dirección ya protege el máximo de 20 cuentas de Aster. Usa otra dirección.",
    failed_save_recovery_email:
      "No se pudo guardar tu correo de recuperación. Inténtalo de nuevo. Tu configuración de recuperación actual no ha cambiado.",
    recovery_phrase_title: "Guarda tu frase de recuperación",
    recovery_phrase_desc:
      "Estas 12 palabras son la única forma de restaurar por completo tu cuenta y todo tu correo cifrado si algún día olvidas tu contraseña. Escríbelas en orden y guárdalas en un lugar seguro y sin conexión.",
    recovery_phrase_copied: "Frase de recuperación copiada",
    recovery_phrase_reveal:
      "Haz clic en el icono del ojo para revelar tu frase primero",
    recovery_phrase_saved_checkbox:
      "He guardado mi frase de recuperación en un lugar seguro",
    recovery_phrase_skip_warning:
      "Sin tu frase de recuperación, olvidar tu contraseña significa perder para siempre tu correo cifrado y tus alias. ¿Continuar sin guardarla?",
    recovery_phrase_confirm_title: "Confirma tu frase de recuperación",
    recovery_phrase_confirm_desc:
      "Selecciona las palabras correctas para confirmar que guardaste tu frase.",
    recovery_phrase_confirm_word_prompt: "Palabra n.º {n}",
    recovery_phrase_confirm_error:
      "Una o más palabras no coinciden. Revisa tu frase guardada e inténtalo de nuevo.",
    recovery_phrase_skip_check: "La guardé, omitir esta verificación",
    forgot_method_full_restore: "Restauración completa",
    forgot_method_access_only: "Solo acceso",
    forgot_method_phrase_title: "Usar mi frase de recuperación",
    forgot_method_phrase_desc:
      "Ingresa tu frase de 12 palabras. Se restauran todo tu correo, tus alias y tu configuración.",
    forgot_method_code_title: "Usar un código de recuperación",
    forgot_method_code_desc:
      "Ingresa uno de tus códigos de recuperación ASTER. Se restauran todo tu correo, tus alias y tu configuración.",
    forgot_method_email_title: "Enviarme un enlace de restablecimiento",
    forgot_method_email_desc:
      "Recupera el acceso a tu cuenta. El correo cifrado anterior al restablecimiento no podrá leerse de nuevo a menos que más adelante encuentres tu frase o un código.",
    phrase_recovery_failed:
      "Esta frase no corresponde a esta cuenta. Revisa las palabras y la dirección de correo.",
    reset_second_factor_title: "Confirma que eres tú",
    reset_second_factor_description:
      "Esta cuenta usa la autenticación de dos factores. Verifica un segundo factor antes de restablecer la contraseña.",
    reset_second_factor_backup_description:
      "Introduce uno de tus códigos de respaldo para continuar.",
    reset_second_factor_key_description:
      "Usa la llave de seguridad o la clave de acceso registrada en esta cuenta para continuar.",
    reset_second_factor_use_key: "Usar una llave de seguridad en su lugar",
    reset_second_factor_use_key_button: "Continuar con la llave de seguridad",
    no_ads_no_tracking: "Sin anuncios, sin rastreo",
    use_8_characters: "Usa al menos 8 caracteres",
    try_12_characters: "Prueba con más de 12 caracteres para mayor seguridad",
    mix_case: "Mezcla letras mayúsculas y minúsculas",
    add_numbers: "Añade algunos números",
    password_weak: "Débil",
    password_fair: "Regular",
    password_good: "Buena",
    password_strong: "Fuerte",
    please_enter_email_address: "Introduce tu dirección de correo.",
    please_enter_recovery_code: "Introduce uno de tus códigos de recuperación.",
    invalid_recovery_code:
      "Ese código no coincide con esta cuenta. Compáralo con tu lista guardada y vuelve a introducirlo. Los espacios y las mayúsculas no importan.",
    recovery_locked_out:
      "Esta cuenta ha tenido demasiados intentos de recuperación. Puedes volver a intentarlo en {{time}}. No se usó ninguno de tus códigos, así que los conservas todos.",
    invalid_backup_code:
      "Ese código de respaldo no coincide. Cada código sirve una sola vez, así que prueba con el siguiente sin usar de tu lista.",
    new_password_placeholder: "Nueva contraseña",
    confirm_password_placeholder: "Confirmar contraseña",
    email_address_placeholder: "Dirección de correo",
    recovery_failed:
      "No se pudo completar la recuperación de tu cuenta. Empieza de nuevo e inténtalo otra vez. Tu cuenta no ha cambiado.",
    add_special_characters: "Añade caracteres especiales (!@#$%)",
    recovery_code_retired:
      "Este código de recuperación pertenece a un conjunto anterior que ya no funciona. Introduce un código de tu conjunto más reciente.",
    recovery_backup_older:
      "Este código de recuperación abre una copia de seguridad más antigua que las claves de tu cuenta. Introduce un código de tu conjunto más reciente.",
    recovery_codes_start_with_aster:
      "Un código de recuperación tiene este formato: ASTER-XXXX-XXXX-XXXX-XXXX. Los códigos anteriores tienen este formato: ASTER-XXXX-XXXX-XXXX. Comprueba el código y vuelve a introducirlo.",
    verifying_recovery_code: "Verificando código de recuperación...",
    recovery_session_expired:
      "Esta sesión de recuperación ha terminado. Vuelve a iniciar la recuperación. Tu cuenta no ha cambiado.",
    recovery_code_incomplete:
      "A este código le faltan caracteres. Escribe el código completo tal como aparece en tu lista guardada.",
    recovery_already_finished:
      "Esta recuperación ya terminó, quizá en otra ventana. Inicia sesión con tu nueva contraseña o escribe otro código de recuperación.",
    recovery_enter_address: "Introduce tu dirección de Aster.",
    recovery_password_changed: "Tu nueva contraseña ya está configurada.",
    recovery_codes_lost_body:
      "Esta página se volvió a cargar, por lo que tus nuevos códigos de recuperación ya no se pueden mostrar. Después de iniciar sesión, crea un nuevo conjunto de códigos de recuperación en tu configuración de seguridad.",
    recovering_account_data: "Recuperando datos de la cuenta...",
    generating_new_encryption_keys: "Generando nuevas claves de cifrado...",
    creating_new_recovery_codes: "Creando nuevos códigos de recuperación...",
    encrypting_vault_new_password: "Cifrando bóveda con nueva contraseña...",
    creating_new_recovery_backup:
      "Creando nueva copia de seguridad de recuperación...",
    saving_new_credentials: "Guardando nuevas credenciales...",
    recover_your_account: "Recupera tu cuenta",
    enter_email_associated:
      "Escribe la dirección de la cuenta que quieres recuperar.",
    back_to_sign_in: "Volver a iniciar sesión",
    email_me_reset_link: "Enviarme un enlace de restablecimiento por correo",
    reset_link_sent_title: "Revisa tu correo",
    resend_reset_link: "Reenviar enlace",
    reset_link_sent_desc:
      "Si esta cuenta tiene un correo de recuperación verificado, Aster le ha enviado un enlace de restablecimiento. El enlace caduca en 30 minutos. Si no ves el mensaje, revisa tu carpeta de spam.",
    sending_reset_link: "Enviando enlace de restablecimiento...",
    reset_your_password: "Restablece tu contraseña",
    reset_choose_new_password: "Elige una contraseña nueva para tu cuenta.",
    reset_current_password: "Contraseña actual",
    reset_current_password_keeps_keys:
      "Introduce tu contraseña actual para que tus claves de cifrado no cambien y tu correo siga siendo legible. Si no la sabes, usa un código de recuperación.",
    reset_current_password_required:
      "Introduce tu contraseña actual o usa un código de recuperación.",
    reset_legacy_login_salt:
      "Para conservar tu correo anterior con tu contraseña actual, abre este enlace de restablecimiento en un dispositivo que ya hayas usado con Aster. Si no puedes, usa un código de recuperación.",
    reset_lost_everything:
      "He perdido mi contraseña y mis códigos de recuperación",
    reset_remember_password: "Recuerdo mi contraseña",
    reset_lost_everything_warning:
      "Sin tu contraseña o un código de recuperación, Aster no puede desbloquear tus claves de cifrado. Al restablecer se crean claves nuevas y el correo que ya tienes dejará de poder leerse, salvo que más adelante encuentres tu contraseña anterior o un código de recuperación.",
    reset_lost_everything_confirm:
      "Entiendo que mi correo actual dejará de poder leerse",
    reset_lost_everything_confirm_required:
      "Para restablecer sin tu contraseña, confirma que entiendes que tu correo actual dejará de poder leerse.",
    reset_current_password_optional: "Contraseña actual (opcional)",
    reset_current_password_hint:
      "Si recuerdas tu contraseña actual, introdúcela aquí y tu correo anterior seguirá disponible en cuanto inicies sesión. Si la dejas en blanco, podrás desbloquear tu correo anterior más tarde con un código de recuperación.",
    reset_unlocking_earlier_mail: "Desbloqueando tu correo anterior...",
    reset_use_recovery_code: "Usar un código de recuperación",
    reset_new_codes_desc:
      "Guarda estos códigos en un lugar seguro. Conserva también tus códigos antiguos, porque uno de ellos puede desbloquear tu correo anterior después de iniciar sesión.",
    reset_invalid_or_expired:
      "Este enlace de restablecimiento no es válido o ha caducado. Solicita uno nuevo.",
    request_new_reset_link: "Solicitar un nuevo enlace de restablecimiento",
    set_new_password: "Establecer nueva contraseña",
    resetting_password: "Restableciendo contraseña...",
    enter_recovery_code: "Ingresar código de recuperación",
    enter_recovery_code_desc:
      "Escribe uno de los códigos de recuperación que guardaste al crear tu cuenta.",
    create_new_password: "Crear nueva contraseña",
    choose_strong_password: "Elige una contraseña segura para tu cuenta",
    recovering_your_account: "Recuperando tu cuenta",
    please_dont_close:
      "Mantén esta ventana abierta mientras Aster recupera tu cuenta.",
    save_new_recovery_codes: "Guarda tus nuevos códigos de recuperación",
    old_codes_invalidated:
      "Tus códigos de recuperación antiguos ya no funcionan. Guarda este conjunto nuevo en un lugar seguro antes de cerrar esta ventana.",
    n_recovery_codes: "{{count}} códigos de recuperación",
    recovery_code_already_used:
      "Ese código ya se usó. Cada código funciona una sola vez, así que introduce otro de tu lista guardada.",
    recovery_code_replaced:
      "Ese código pertenece a un conjunto anterior que reemplazaste. Introduce un código de tu lista guardada más reciente.",
    try_another_way: "Probar de otra forma",
    recovery_email_label: "Dirección de Aster",
    recovery_domain_hint: "Elige el dominio que corresponde a tu cuenta.",
    recovery_code_label: "Código de recuperación",
    recovery_code_hint:
      "Cada código funciona una vez. Los códigos tienen este formato: ASTER-XXXX-XXXX-XXXX-XXXX. Los códigos anteriores tienen este formato: ASTER-XXXX-XXXX-XXXX.",
    change_account: "Usar otra dirección",
    change_account_desc: "Recupera otra cuenta de Aster.",
    support_step_title: "Contactar con soporte",
    support_step_desc:
      "Aster no puede leer tus datos cifrados, así que nadie puede desbloquearlos sin un código de recuperación o tu correo de recuperación. Soporte puede revisar tu cuenta y ayudarte con los siguientes pasos.",
    support_email_action: "Escribir a soporte",
    support_help_center: "Ir al centro de ayuda",
    other_ways_title: "Elige un método de recuperación",
    other_ways_desc: "Elige cómo quieres volver a entrar en tu cuenta.",
    other_way_code_title: "Usar un código de recuperación",
    other_way_code_desc: "Introduce uno de los códigos que guardaste.",
    other_way_email_title: "Restablecer con tu correo de recuperación",
    other_way_email_desc:
      "Aster envía un enlace a tu correo de recuperación para que elijas una nueva contraseña.",
    other_way_none_title: "No tengo ninguna de estas opciones",
    other_way_none_desc:
      "Contacta con soporte y te ayudamos con los siguientes pasos.",
    reset_account_title: "Restablecer con tu correo de recuperación",
    reset_account_desc:
      "Aster envía un enlace a tu correo de recuperación. Ábrelo para elegir una nueva contraseña. Tu correo anterior sigue cifrado hasta que lo desbloquees con un código de recuperación o tu contraseña anterior.",
    send_reset_link: "Enviar enlace de restablecimiento",
    print_codes: "Imprimir",
    codes_copied: "Códigos copiados.",
    i_saved_these_codes: "He guardado estos códigos",
    recovered_account_address:
      "La dirección de tu cuenta es {{address}}. Usa esta dirección para iniciar sesión.",
    review_security_title: "Revisa tu seguridad",
    review_security_desc: "Tu contraseña se cambió y tu cuenta se recuperó.",
    review_devices_signed_out: "Se cerró la sesión en otros dispositivos.",
    review_two_step_off: "La verificación en dos pasos está desactivada.",
    review_turn_on: "Activar",
    review_recovery_email_kept: "Tu correo de recuperación sigue configurado.",
    review_no_recovery_email: "Sin correo de recuperación.",
    review_add: "Añadir",
    recovery_previous_password_placeholder: "Introduce tu contraseña anterior",
    recovery_previous_password_body:
      "Tus claves de cifrado siguen protegidas con la contraseña que usabas antes de este restablecimiento. Para que tu correo siga siendo legible, introduce esa contraseña anterior. Tus claves no cambian y, a partir de ahora, las protege tu nueva contraseña.",
    recovery_previous_password_required:
      "Introduce tu contraseña anterior o selecciona No la recuerdo.",
    recovery_previous_password_incorrect:
      "Esa contraseña no desbloquea tus claves de cifrado. Compruébala e inténtalo de nuevo.",
    recovery_previous_password_forgot: "No la recuerdo",
    recovery_previous_password_use: "Introducir mi contraseña anterior",
    recovery_previous_password_skipped_warning:
      "Recibirás una clave de cifrado nueva, así que podrás leer el correo que recibas a partir de ahora. Tu correo anterior seguirá bloqueado hasta que selecciones Recuperar datos e introduzcas tu contraseña anterior.",
    older_recovery_backup_title: "¿Usar esta copia de recuperación?",
    older_recovery_backup_message:
      "Es posible que la copia de recuperación del servidor sea más antigua que la última que se guardó en este dispositivo. Esto puede ocurrir si creaste códigos de recuperación o restableciste tu contraseña en una versión anterior de la aplicación. Si continúas, todos tus dispositivos usarán las claves de esta copia y es posible que algunos mensajes más recientes no se abran. Si no lo hiciste o no tienes la certeza, selecciona Cancelar y contacta con el soporte.",
    older_recovery_backup_confirm: "Usar esta copia",
    older_recovery_backup_refused:
      "La copia de recuperación del servidor es más antigua que la última que se guardó en este dispositivo. Contacta con el soporte para obtener ayuda.",
    review_keys_left_locked:
      "Tu cuenta tiene una clave de cifrado nueva. Para leer tu correo anterior, selecciona Recuperar datos en el aviso e introduce tu contraseña anterior.",
    review_codes_left: "Quedan {{count}} códigos de recuperación.",
    review_codes_left_one: "Queda {{count}} código de recuperación.",
    review_codes_left_other: "Quedan {{count}} códigos de recuperación.",
    import_mail_step_title: "Trae tu correo contigo",
    import_mail_step_desc:
      "Mueve mensajes de otra cuenta a Aster. Los archivos que subes se cifran en tu dispositivo, y el correo de una cuenta conectada lo cifran los servidores de Aster antes de guardarlo.",
    import_mail_skip: "Empezar con la bandeja vacía",
    import_mail_privacy_note:
      "También puedes importar más tarde desde Ajustes.",
    password_reset_successful: "Tu contraseña se ha restablecido",
    account_recovered_sign_in:
      "Inicia sesión con tu nueva contraseña. Después, puedes desbloquear tu correo anterior con un código de recuperación o tu contraseña anterior.",
    check_your_inbox: "Revisa tu bandeja de entrada",
    generating_encryption_keys: "Generando claves de cifrado...",
    creating_identity_keypair: "Creando par de claves de identidad...",
    creating_signed_prekey: "Creando clave prefirmada...",
    generating_recovery_codes: "Generando códigos de recuperación...",
    encrypting_key_vault: "Cifrando bóveda de claves...",
    creating_recovery_backup: "Creando copia de seguridad de recuperación...",
    preparing_pgp_key: "Preparando clave PGP...",
    creating_your_account: "Creando tu cuenta...",
    setup_taking_longer:
      "Esto está tardando más de lo habitual. Mantén esta página abierta mientras se termina de configurar tu cuenta.",
    by_continuing: "Al continuar, aceptas nuestros",
    copyright: "© {{year}} Aster Communications Inc.",
    display_name_optional: "Nombre para mostrar (opcional)",
    compare_all_features: "Comparar todas las funciones",
    encryption_keys_local:
      "Tus claves privadas se cifran con tu contraseña en este dispositivo antes de guardarse, así que Aster no puede leerlas.",
    optional_backup_email_desc:
      "Añade un correo de recuperación de otro proveedor. Esto es opcional pero recomendado para la recuperación de la cuenta.",
    verification_email_sent_to_desc:
      "Enviamos un enlace de verificación a {{email}}. Haz clic en el enlace para verificar.",
    waiting_for_verification: "Esperando verificación...",
    resend_verification_email: "Reenviar correo de verificación",
    resend_in_seconds: "Reenviar en {{seconds}}s",
    skip_verification: "Omitir verificación",
    recovery_email_required_notice:
      "Se requiere un correo de recuperación para evitar el spam.",
    abuse_flagged_message:
      "Nuestro sistema de seguridad ha detenido por ahora los nuevos registros desde esta red. Si crees que es un error, escribe a hello@aster.me.",
    abuse_blocked_device:
      "Este dispositivo ya creó el número máximo de cuentas de Aster. Si crees que es un error, escribe a hello@aster.me e incluye tu código de referencia.",
    abuse_blocked_network:
      "Nuestro sistema de seguridad pausó por ahora los registros nuevos desde esta red. Vuelve a intentarlo más tarde, cambia a otra red o desactiva tu VPN. Si crees que es un error, escribe a hello@aster.me.",
    abuse_blocked_proof:
      "Tu navegador no completó la comprobación de seguridad. Actualiza la app o recarga la página y vuelve a intentarlo. Si sigue pasando, escribe a hello@aster.me.",
    abuse_blocked_risk:
      "Nuestro sistema de seguridad no pudo verificar este registro. Para que lo revisen, escribe a hello@aster.me e incluye tu código de referencia.",
    abuse_block_reference: "Referencia: {{reference}}",
    install_limit_title:
      "Has alcanzado el límite de cuentas en este dispositivo",
    install_limit_body:
      "Cada dispositivo puede crear un número determinado de cuentas gratuitas, y este ya lo ha alcanzado. Para continuar, inicia sesión en una cuenta que ya tengas o mejora el plan de una de tus cuentas para añadir más.",
    install_limit_sign_in: "Iniciar sesión",
    install_limit_upgrade: "Mejorar plan",
    setup_address_available: "Esta dirección está disponible",
    setup_address_taken: "Esta dirección ya está en uso",
    setup_alias_available: "Este alias está disponible",
    setup_alias_taken: "Este alias ya está en uso",
    setup_name_label: "Nombre para mostrar",
    setup_source_title: "¿Quieres importar tu correo anterior?",
    setup_source_question: "Puedes traer tu correo antiguo a Aster.",
    setup_source_other: "Otro",
    setup_source_new: "Quiero empezar de cero",
    setup_source_old_placeholder: "nombre@example.com",
    setup_source_old_address: "Tu dirección de correo anterior",
    setup_source_private: "Se comprueba en tu dispositivo.",
    setup_guide_skip: "Ya sé cómo hacerlo",
    setup_guide_show: "Muéstrame cómo",
    setup_guide_open: "Abrir {{provider}}",
    setup_guide_next: "Siguiente",
    setup_guide_step: "Paso {{current}} de {{total}}",
    setup_guide_two_title: "Activa la verificación en dos pasos",
    setup_guide_two_body: "Google la exige antes de permitir que Aster copie tu correo. Si ya está activada, selecciona Siguiente.",
    setup_guide_sign_in: "Inicia sesión en {{provider}}",
    setup_guide_two_select: "Selecciona Activar la verificación en dos pasos",
    setup_guide_two_return: "Sigue los pasos y vuelve aquí",
    setup_guide_code_title: "Consigue un código de {{provider}}",
    setup_guide_code_body: "El código se llama contraseña de aplicación. Permite que Aster copie tu correo sin tu contraseña real.",
    setup_guide_gmail_create: "Escribe Aster como nombre de la aplicación y selecciona Crear",
    setup_guide_yahoo_create: "En Conexiones externas, selecciona Crear contraseña de aplicación",
    setup_guide_yahoo_generate: "Escribe Aster y selecciona Generar contraseña",
    setup_guide_icloud_open: "Selecciona Contraseñas específicas de apps",
    setup_guide_icloud_generate: "Selecciona Generar una contraseña específica de app y escribe Aster",
    setup_guide_copy: "Copia el código",
    setup_guide_example: "Se parece a “{{example}}”",
    setup_guide_missing: "¿No lo encuentras? Es posible que tu cuenta no permita contraseñas de aplicación. Puedes usar un archivo de correo.",
    setup_guide_export_title: "Descarga tu correo de {{provider}}",
    setup_guide_export_body: "Necesitas un ordenador para esta parte.",
    setup_guide_proton_get: "Descarga la herramienta de exportación de Proton Mail y ábrela",
    setup_guide_proton_run: "Inicia sesión, escribe B y pulsa Intro, luego escribe yes y pulsa Intro",
    setup_guide_proton_files: "Cuando termine, importa los archivos EML en Aster desde ese ordenador",
    setup_guide_proton_button: "Obtener la herramienta",
    setup_guide_other_find: "En los ajustes de tu correo anterior, busca Exportar o Descargar",
    setup_guide_other_format: "Si puedes elegir un formato, selecciona MBOX o EML",
    setup_guide_other_choose: "Cuando termine la descarga, elige el archivo aquí",
    setup_guide_outlook_body: "Inicia sesión en Microsoft y selecciona Aceptar. Aster copiará tus correos antiguos.",
    setup_bring_title: "Transfiere tu correo antiguo",
    setup_bring_old_provider: "tu proveedor anterior",
    setup_bring_sign_in: "Iniciar sesión con {{provider}}",
    setup_bring_sign_in_body: "Copia tus correos antiguos de {{provider}} a Aster.",
    setup_bring_file: "Elegir un archivo de correo",
    setup_bring_file_body: "Sube una exportación de correo (archivo MBOX o EML) de {{provider}}.",
    setup_bring_started: "La importación ha comenzado. Se ejecutará en segundo plano.",
    setup_bring_storage: "Tienes {{total}} GB de correo. Primero llegan los 10 GB más recientes. Mejora tu plan para traer los otros {{rest}} GB.",
    setup_bring_see_plans: "Ver planes",
    setup_bring_not_now: "Ahora no",
    setup_bring_change: "Elegir otro proveedor",
    setup_import_progress: "Importando {{done}} de {{total}} correos",
    setup_bring_email: "Tu dirección de {{provider}}",
    setup_bring_password_hint: "Tu contraseña habitual no funciona aquí.",
    setup_bring_connect: "Conectar {{provider}}",
    setup_bring_limit:
      "Tu plan no incluye otra cuenta conectada. En su lugar, puedes elegir un archivo de correo.",
    setup_bring_sign_in_failed: "No se pudo conectar tu cuenta. Inténtalo de nuevo.",
    setup_bring_password_refused:
      "No se aceptó esa contraseña. Crea una contraseña de aplicación y pégala aquí.",
    setup_bring_failed: "No se pudo conectar. Comprueba tu dirección y la contraseña de aplicación e inténtalo de nuevo.",
    setup_bring_popup: "Tu navegador bloqueó la ventana de inicio de sesión. Permite las ventanas emergentes e inténtalo de nuevo.",
    setup_import_starting: "Iniciando la importación",
    setup_import_done: "Tu importación ha finalizado",
    setup_mode_title: "¿Qué correos quieres traer de {{provider}}?",
    setup_mode_all: "Todo mi correo",
    setup_mode_all_tip: "Tus correos antiguos y los nuevos.",
    setup_mode_new: "Solo correo nuevo",
    setup_mode_new_tip: "Los correos que lleguen a partir de ahora.",
    setup_mode_done: "{{provider}} está conectado",
    setup_import_failed: "La importación se detuvo. Vuelve a conectarte para reiniciarla.",
    setup_mail_title: "Configura tu correo",
    setup_stage_keys: "Creando tus claves de cifrado",
    setup_stage_lock: "Protegiendo tus claves con tu contraseña",
    setup_stage_inbox: "Preparando tu bandeja de entrada",
    setup_mail_subtitle: "Estos son los ajustes recomendados. Cambia los que quieras.",
    setup_mail_images: "Bloquear imágenes remotas",
    setup_mail_images_tip: "Los remitentes no saben cuándo abres su correo.",
    setup_mail_notify: "Notificaciones",
    setup_mail_notify_tip: "Entérate cuando llegue correo nuevo.",
    setup_mail_conversation: "Vista de conversación",
    setup_mail_conversation_tip: "Las respuestas se agrupan con el primer correo.",
    setup_mail_undo: "Deshacer envío",
    setup_mail_undo_tip: "Corrige un error tras enviar.",
    setup_mail_seconds: "{{count}} s",
    setup_mail_signature: "Firma",
    setup_mail_signature_tip: "Añade una firma al final de cada correo que envíes.",
    setup_mail_two_factor: "Inicio de sesión en dos pasos",
    setup_mail_two_factor_tip: "Pide un código al iniciar sesión.",
    setup_mail_two_factor_now: "Configurar ahora",
    setup_alias_title: "Tus alias",
    setup_alias_count: "{{used}} de {{limit}} en uso",
    setup_alias_help: "Un alias es una dirección aparte para tiendas y sitios web.",
    setup_alias_own: "Crear el tuyo",
    setup_mail_later: "Puedes cambiar esto cuando quieras en Ajustes.",
    setup_mail_continue: "Usar estos ajustes",
    onboarding_address_label: "Tu dirección de Aster",
    onboarding_address_subtitle:
      "Elige tu dirección. Una sola cuenta de Aster para todos los servicios de Aster.",
    install_limit_sign_in_desc: "Usa una cuenta que ya tengas.",
    install_limit_upgrade_desc:
      "Los planes de pago te permiten crear más cuentas en este dispositivo. Inicia sesión y elige un plan.",
    sign_up_temporarily_unavailable:
      "El registro no está disponible temporalmente. Vuelve a intentarlo en unos minutos.",
    account_created_sign_in_pending:
      "Tu cuenta está lista, pero aún no iniciaste sesión. Guarda tus códigos de recuperación y luego continúa para iniciar sesión.",
    contact_support: "contactar al soporte",
    recovery_email_verified: "Correo de recuperación verificado",
    verification_failed: "No se pudo verificar tu correo.",
    go_to_inbox: "Ir a la bandeja de entrada",
    end_to_end_encrypted: "Cifrado de extremo a extremo",
    recovery_email_verified_desc:
      "Tu correo de recuperación está verificado y vinculado a tu cuenta.",
    verification_failed_desc:
      "Este enlace ha caducado o ya no es válido. Envía un nuevo correo de verificación desde los ajustes de tu cuenta.",
    browser_login_title: "Iniciar sesión con el navegador",
    browser_login_desc:
      "Abre Aster Mail en tu navegador, ve a Ajustes e introduce este código para vincular tu teléfono.",
    browser_login_expires_in: "Caduca en ",
    browser_login_generate_new: "Generar código nuevo",
    browser_login_sign_in_password: "Iniciar sesión con contraseña",
    log_in: "Iniciar sesión",
    welcome_subtitle:
      "Correo moderno, cifrado para ti e ilegible para todos los demás.",
    backup_email_placeholder: "Correo de respaldo",
    close_this_tab: "Cerrar esta pestaña",
    device_code_copy: "Copiar código",
    device_code_expired: "Código expirado",
    device_code_expired_description:
      "Este código ha caducado. Obtén uno nuevo desde tu app de escritorio.",
    device_code_expires_in: "Expira en",
    device_code_get_new: "Obtener nuevo código",
    device_code_for_account:
      "Para iniciar sesión en {{email}}, aprueba este código desde esa cuenta. Si lo apruebas desde otra cuenta, iniciarás sesión en esa otra cuenta.",
    device_code_any_account:
      "Con este código inicias sesión en la cuenta desde la que lo apruebes.",
    device_code_instruction:
      "Ingresa este código en tu otro dispositivo para iniciar sesión.",
    device_code_open_browser: "Abrir en el navegador",
    device_code_title: "Código de dispositivo",
    device_code_waiting: "Esperando confirmación",
    email_copied: "Correo copiado",
    last_updated: "Última actualización: {{date}}",
    link_device_cancel: "Cancelar",
    link_device_code_placeholder: "Código de 6 dígitos",
    link_device_confirm_button: "Confirmar",
    link_device_confirm_prompt: "¿Confirmar la vinculación del dispositivo?",
    link_device_confirming: "Confirmando...",
    link_device_desktop: "Dispositivo nuevo",
    link_device_extension: "Extensión del navegador",
    link_device_extension_grant_notice:
      "Al vincular, Aster Companion en {{device}} obtiene acceso a las direcciones y los alias de {{email}}, para que pueda rellenarlos en sitios web y crear alias nuevos.",
    device_fingerprint: "Huella digital del dispositivo",
    device_fingerprint_copy: "Copiar huella digital del dispositivo",
    link_device_grant_notice:
      "Al vincular, la app en {{device}} obtiene acceso completo a {{email}}, incluidos tu correo y tus claves de cifrado.",
    link_device_own_device_warning:
      "Continúa solo si iniciaste este proceso en una app de Aster en tu propio dispositivo. Si otra persona te dio este código, no vincules el dispositivo.",
    link_device_fingerprint_enter:
      "Ingresa la huella digital del dispositivo que muestra la app que estás vinculando. Algunas apps la llaman código de verificación.",
    link_device_fingerprint_placeholder: "XXXX XXXX XXXX XXXX XXXX",
    link_device_fingerprint_mismatch:
      "Esto no coincide con el dispositivo de este código de vinculación. Compara cada carácter con la app que estás vinculando y vuelve a intentarlo. Si sigue sin coincidir, no vincules el dispositivo.",
    link_device_fingerprint_link_mismatch:
      "El enlace que abrió esta página pertenece a un dispositivo distinto al de este código de vinculación, así que no puedes vincular el dispositivo aquí. Obtén un código nuevo en la app que estás vinculando y vuelve a intentarlo.",
    link_device_update_required:
      "Actualiza Aster en el dispositivo que quieres vincular y vuelve a intentarlo.",
    link_device_update_desktop:
      "Si la app no la muestra, elige Verificar este dispositivo en la app. Si la app no tiene esa opción, actualízala y vuelve a intentarlo.",
    device_code_fingerprint_required_hint:
      "Tu navegador pide esta huella digital del dispositivo antes de vincular el dispositivo.",
    device_code_verify_toggle: "Verificar este dispositivo",
    link_device_fingerprint_hint:
      "Introduce el código de verificación que muestra tu nuevo dispositivo. En la app de escritorio, selecciona Verificar este dispositivo para verlo.",
    link_device_fingerprint_incomplete:
      "Para vincular el dispositivo, introduce el código de verificación completo de tu nuevo dispositivo.",
    device_code_fingerprint_hint:
      "Para vincular este dispositivo, introduce este código en el dispositivo en el que ya iniciaste sesión.",
    link_device_change_account: "Cambiar de cuenta",
    link_device_choose_account: "Elige una cuenta",
    link_device_choose_account_description:
      "Para vincular un dispositivo nuevo",
    link_device_choose_account_note:
      "Sus claves de cifrado permanecen cifradas mientras se transfieren entre sus dispositivos.",
    link_device_use_another_account: "Usar otra cuenta",
    link_device_use_this_account: "Usar esta cuenta",
    link_device_other_accounts: "Cambiar a otra cuenta",
    link_device_enter_code:
      "Ingresa el código de vinculación que muestra la app que estás vinculando.",
    link_device_expired_code:
      "Este código caducó o no coincide. Usa el código actual de la app que estás vinculando.",
    link_device_failed:
      "No se pudo vincular el dispositivo. Empieza de nuevo e inténtalo otra vez. Tu cuenta no ha cambiado.",
    link_device_invalid_code:
      "Un código de vinculación tiene 8 caracteres. Comprueba el código e inténtalo de nuevo.",
    hub_accounts_or_password: "O inicia sesión con tu contraseña",
    hub_account_password_required: "Contraseña obligatoria",
    hub_account_link_failed:
      "Para continuar con esta cuenta, introduce su contraseña.",
    link_device_success: "Dispositivo vinculado exitosamente",
    link_proof_title: "Introduce el código de tu otro dispositivo",
    link_proof_description:
      "Después de aprobar este dispositivo, tu otro dispositivo muestra un código de 16 caracteres. Introdúcelo aquí para confirmar que las claves de tu cuenta provienen de ese dispositivo.",
    link_proof_label: "Código de confirmación",
    link_proof_mismatch:
      "El código no coincide. Compáralo con el de tu otro dispositivo e inténtalo de nuevo. Si sigue sin coincidir, selecciona Obtener nuevo código para empezar de nuevo.",
    link_proof_none: "Mi otro dispositivo no mostró ningún código",
    link_proof_skip_title: "¿Continuar sin un código?",
    link_proof_skip_description:
      "Las versiones anteriores de Aster Mail no muestran un código. Sin él, esta app no puede confirmar que las claves de tu cuenta provienen de tu otro dispositivo. No continúes si tu otro dispositivo mostró un error o un código, si indicó que tu nuevo dispositivo termina de iniciar sesión por sí solo o si tiene la versión más reciente de Aster Mail. En su lugar, vuelve atrás y selecciona Obtener nuevo código.",
    link_proof_opened_hint:
      "Si tu otro dispositivo no mostró un código, selecciona Obtener nuevo código. Luego escribe tú el código nuevo en tu otro dispositivo, sin abrir el navegador desde esta app.",
    link_proof_skip_confirm: "Continuar sin un código",
    link_proof_approver_hint:
      "Si tu nuevo dispositivo pide un código, introduce este. Si no lo pide, no necesitas el código. Mantén esta página abierta hasta que el nuevo dispositivo termine de iniciar sesión.",
    link_proof_approver_failed:
      "Si tu nuevo dispositivo pide un código, no continúes en él. Selecciona Obtener nuevo código en el nuevo dispositivo y vuelve a vincularlo.",
    link_proof_automatic:
      "Tu nuevo dispositivo termina de iniciar sesión por sí solo. Si pide un código, selecciona Obtener nuevo código en ese dispositivo y empieza de nuevo.",
    link_device_success_description:
      "Tu dispositivo ya está vinculado. Puedes cerrar esta pestaña.",
    link_device_title: "Vincular dispositivo",
    link_keys_locked_title: "Tu llavero está bloqueado",
    link_keys_locked_description:
      "Aster Mail guarda las claves de este dispositivo en el llavero del sistema y no puede abrirlo. Desbloquea el llavero y vuelve a intentarlo.",
    link_device_again: "Vincular este dispositivo de nuevo",
    link_keys_no_keyring_title: "No hay ningún llavero disponible",
    link_keys_no_keyring_description:
      "Aster Mail necesita un llavero del sistema para proteger las claves de este dispositivo y no puede guardar en él. Asegúrate de tener un llavero configurado y desbloqueado, y vuelve a intentarlo. En Linux, usa GNOME Keyring, KWallet o KeePassXC con Secret Service activado.",
    link_keys_failed_title: "Las claves de este dispositivo no están listas",
    link_keys_failed_description:
      "Aster Mail no puede preparar las claves necesarias para vincular este dispositivo. Vuelve a intentarlo y, si sigue ocurriendo, contacta con soporte e incluye la referencia de abajo.",
    link_code_offline_title: "No se puede conectar con Aster Mail",
    link_code_offline_description:
      "Este dispositivo no puede conectarse para obtener un código de vinculación. Comprueba tu conexión a internet y vuelve a intentarlo.",
    link_code_rate_limited_title: "Demasiados intentos",
    link_code_rate_limited_description:
      "Espera un minuto y vuelve a intentarlo.",
    link_code_failed_title: "No se puede obtener un código de vinculación",
    link_code_failed_description:
      "Aster Mail no puede crear un código para este dispositivo en este momento. Vuelve a intentarlo y, si sigue ocurriendo, contacta con soporte e incluye la referencia de abajo.",
    link_device_try_again:
      "Eso no funcionó. Empieza de nuevo e inténtalo otra vez.",
    link_device_verify_button: "Verificar",
    pair_device_cancel: "Cancelar",
    pair_device_failed:
      "No se pudo completar el emparejamiento. Empieza de nuevo desde tu app de escritorio. Tu cuenta no ha cambiado.",
    plan_continue_as_free: "Continuar con el plan gratuito",
    academic_offer_sent:
      "Enlace de verificación enviado a {{ email }}. Al hacer clic, tu código aparecerá en Ajustes, en Facturación.",
    academic_offer_headline: "¿Estudiante o periodista?",
    academic_offer_subline:
      "30 % de descuento en Star, Nova y Supernova durante un año. Estudiantes: introduce tu correo universitario y te enviamos un enlace de verificación.",
    academic_offer_cta: "Enviarme el enlace de verificación",
    academic_offer_not_now: "Ahora no",
    academic_offer_journalist_link: "Soy periodista",
    academic_offer_student_link: "Soy estudiante",
    academic_offer_sent_title: "Revisa tu bandeja",
    academic_offer_continue: "Continuar",
    academic_offer_j_step1: "Termina de crear tu cuenta",
    academic_offer_j_step2:
      "Escribe a hello@astermail.org con tu carné de prensa, página de plantilla o enlaces a tus artículos",
    academic_offer_j_step3:
      "Tu código del 30 % aparecerá en Ajustes, en Facturación",
    plan_footer_reassurance:
      "Todos los planes incluyen cifrado de acceso cero, sin anuncios y garantía de devolución de 30 días. Cambia o cancela cuando quieras.",
    plan_duo_description:
      "Almacenamiento cifrado compartido y una sola factura para dos personas.",
    plan_family_description:
      "Almacenamiento cifrado compartido y una sola factura para hasta 6 personas.",
    plan_starter_description:
      "Más almacenamiento y alias para el uso personal diario.",
    plan_pro_description:
      "Almacenamiento amplio y alias para usuarios avanzados.",
    plan_loading: "Cargando planes...",
    plan_nova_description: "Ideal para uso personal.",
    plan_recommended: "Recomendado",
    plan_select: "Elegir",
    plan_selection_subtitle: "Comienza gratis o elige un plan premium.",
    plan_selection_title: "Elige tu plan",
    plan_star_description:
      "Más almacenamiento, más alias y hasta 5 dominios personalizados.",
    plan_supernova_description: "Para equipos y profesionales.",
    plan_view_full_features: "Ver todas las funciones",
    passkey_sign_in: "Iniciar sesión con clave de acceso",
    trust_this_device_30_days: "Confiar en este dispositivo durante 30 días",
    use_another_method: "Usar otro método",
    username_taken_during_signup:
      "Esta dirección se ocupó mientras te registrabas. Elige otro nombre de usuario para continuar.",
    username_check_rate_limited:
      "Has comprobado demasiadas direcciones. Inténtalo de nuevo más tarde.",
    username_in_use: "Este nombre de usuario ya está en uso. Prueba con otro.",
    verification_success_desc:
      "Tu dirección de correo fue verificada exitosamente.",
    verification_success_title: "Correo verificado",
    webauthn_not_supported:
      "Este navegador no admite llaves de seguridad. Usa otro navegador o inicia sesión con tu contraseña.",
    remove_photo: "Quitar foto",
    captcha_load_failed:
      "No se pudo cargar la comprobación de seguridad. Revisa tu conexión o cualquier bloqueador de contenido y vuelve a intentarlo.",
    academic_verified_signin_note:
      "Estado de estudiante verificado. Inicia sesión y tu descuento del 30 % se aplicará al pagar.",
    academic_failed_signin_note:
      "Ese enlace de verificación caducó o ya se usó. Inicia sesión y solicita uno nuevo en los ajustes de Facturación.",
    link_device_upgrade_required_toast:
      "Vincular un dispositivo con Bridge requiere el plan Star o superior. Mejora tu plan para continuar.",
    link_device_upgrade_title: "Mejora tu plan para vincular este dispositivo",
    link_device_upgrade_description:
      "Conectar un Bridge de escritorio a tu cuenta requiere el plan Star o superior. Elige un plan abajo y tu dispositivo se vinculará después del pago.",
    link_device_already_linked:
      "Este dispositivo ya está vinculado a otra cuenta. Desvincúlalo allí primero y vuelve a intentarlo.",
    link_device_rate_limited:
      "Demasiados intentos. Espera un minuto y vuelve a intentarlo.",
    link_device_account_suspended:
      "Esta cuenta está suspendida, así que ahora no se pueden vincular dispositivos nuevos. Para resolverlo, contacta con el soporte.",
    link_device_step_up_canceled:
      "Cerraste la verificación de identidad, así que el dispositivo aún no está vinculado. Para vincularlo, selecciona Confirmar de nuevo.",
    plan_academic_discount_note:
      "Tu descuento del 30 % se aplica automáticamente al pagar en cuanto se verifique tu correo.",
    plan_referral_discount_note:
      "Tu descuento por recomendación se aplica automáticamente al pagar.",
    plan_referral_discount_percent_note:
      "Tu descuento por recomendación del {{percent}} % ya está aplicado abajo.",
    academic_verified_title: "Verificación completada",
    academic_verified_body:
      "Tu descuento de estudiante del 30 % está confirmado. Abriendo tus planes...",
    academic_verified_continue: "Elige tu plan",
    academic_offer_sending_title: "Enviando tu enlace de verificación",
    academic_offer_sending_body:
      "Enviando un enlace de verificación del 30 % a {{ email }}.",
    offer_welcome_badge_student: "30 % de descuento para estudiantes",
    offer_welcome_badge_journalist: "30 % de descuento para periodistas",
    offer_welcome_headline: "Consigue tu 30 % de descuento",
    offer_welcome_subline_student:
      "Crea tu cuenta gratuita y verifica tu correo de estudiante para obtener un 30 % de descuento en cualquier plan de pago durante 12 meses.",
    offer_welcome_subline_journalist:
      "Crea tu cuenta gratuita y verifica tus credenciales de prensa para obtener un 30 % de descuento en cualquier plan de pago durante 12 meses.",
  },
  passkeys: {
    window_prompt_title: "Continuar en una ventana nueva",
    window_prompt_message:
      "Este navegador no puede usar tu clave de acceso en esta página. Para terminar, continúa en una ventana de Aster Mail en app.astermail.org.",
    relay_title: "Confirma con tu llave de acceso",
    relay_body:
      "{{app}} te pide que confirmes con tu llave de acceso o llave de seguridad. Continúa solo si iniciaste esto en {{app}}.",
    relay_unavailable:
      "Para usar tu llave de acceso, abre esta ventana desde una app de Aster. Puedes cerrar esta ventana.",
    relay_done: "Puedes cerrar esta ventana.",
    passkey_setup_cancelled: "Configuración de la clave de acceso cancelada.",
    security_key_not_found:
      "Se canceló la autenticación o no hay ningún autenticador disponible en este dispositivo.",
    no_platform_authenticator:
      "Windows Hello no está configurado en este dispositivo. Ve a Configuración de Windows > Cuentas > Opciones de inicio de sesión para agregar un PIN, huella dactilar o reconocimiento facial.",
    saved_to_password_manager:
      "Clave de acceso guardada en tu gestor de contraseñas. Para usar Windows Hello en su lugar, cierra el cuadro de diálogo del gestor de contraseñas cuando aparezca.",
    passkey_hint:
      "Usa Windows Hello, Face ID o Touch ID. Si se abre tu gestor de contraseñas, puedes guardarlo allí o pausar la extensión para usar Windows Hello directamente.",
    security_key_hint:
      "Añade un segundo factor mediante Windows Hello, un YubiKey o tu gestor de contraseñas.",
    section_title: "Claves de acceso y llaves de seguridad",
    section_description:
      "Usa claves de acceso para iniciar sesión rápido y de forma segura con la biometría o el PIN de tu dispositivo. Las llaves de seguridad usan el autenticador de tu dispositivo como segundo factor.",
    add_passkey: "Añadir clave de acceso",
    add_security_key: "Añadir llave de seguridad",
    no_passkeys: "No hay claves de acceso ni llaves de seguridad registradas",
    passkey_badge: "Clave de acceso",
    security_key_badge: "Llave de seguridad",
    registered: "Añadida",
    last_used: "Último uso",
    never_used: "Nunca se ha usado",
    remove: "Quitar",
    delete_passkey_title: "¿Eliminar el passkey?",
    delete_passkey_description:
      '"{{name}}" se eliminará de su cuenta. Ya no podrá usarlo para iniciar sesión.',
    delete_security_key_title: "¿Eliminar la llave de seguridad?",
    other_devices_signed_out:
      "Aster cerró la sesión en tus otros dispositivos. Para volver a usarlos, inicia sesión y confirma con tu llave de seguridad.",
    remove_last_key_step_up_title: "¿Quitar tu última llave de seguridad?",
    remove_last_key_step_up_description:
      "Este es el último segundo factor de tu cuenta. Para quitarlo, introduce tu contraseña.",
    delete_security_key_description:
      '"{{name}}" se eliminará de su cuenta. Ya no funcionará como segundo factor.',
    removed: "Clave de acceso eliminada",
    register_success: "Clave de acceso registrada",
    registering: "Registrando…",
    not_supported:
      "Tu navegador no admite claves de acceso. Prueba con un navegador actual como Chrome, Safari o Firefox.",
    sign_in_with_passkey: "Iniciar sesión con una clave de acceso",
    authenticating: "Autenticando…",
    vault_needs_password:
      "Escribe tu contraseña para descifrar tu cámara acorazada por primera vez.",
    unnamed_passkey: "Clave de acceso",
    unnamed_security_key: "Llave de seguridad",
    rename: "Renombrar",
    rename_saved: "Nombre actualizado",
    rename_unavailable:
      "El nombre no se cambió porque no es posible cambiarlo en este momento. Inténtalo de nuevo más tarde.",
    name_not_saved:
      "La llave se añadió, pero su nombre no se guardó. Puedes ponerle un nombre más adelante, cuando sea posible cambiarlo.",
  },
  errors: {
    sending_limited: "El envío está limitado",
    sending_limited_body: "Hemos limitado el envío en esta cuenta mientras revisamos cierta actividad inusual. Puedes seguir leyendo, buscando y exportando todo tu correo.",
    sending_limited_body_verify: "Hemos limitado el envío en esta cuenta mientras revisamos cierta actividad inusual. Puedes seguir leyendo, buscando y exportando todo tu correo. Al cambiar a un plan de pago, se verifica tu cuenta y se vuelve a activar el envío.",
    sending_limited_verify_action: "Mejorar plan para verificar",
    alias_removed_for_safety: "Eliminado por seguridad",
    alias_removed_for_safety_body: "Este alias se eliminó porque parecía que podía usarse para suplantar a otra persona.",
    alias_sending_disabled: "El envío desde este alias está desactivado. Para enviar desde él, activa primero el envío.",
    auth_salt_collision:
      "El inicio de sesión se detuvo porque el servidor envió un valor no seguro, así que no se desbloqueó nada. Contacta con soporte antes de volver a intentarlo.",
    legacy_login_salt_new_device:
      "Para completar una actualización de seguridad de tu cuenta, inicia sesión en un dispositivo que ya hayas usado con Aster. Si no puedes, restablece tu contraseña con tu clave de recuperación.",
    upload_too_large:
      "La carga es demasiado grande. Para continuar, quita o reduce un archivo y vuelve a intentarlo.",
    failed_remove_reaction:
      "No se pudo quitar la reacción. Inténtalo de nuevo.",
    cannot_react_own_message: "No puedes reaccionar a tu propio mensaje.",
    cannot_react_draft:
      "No puedes reaccionar a un borrador o a un mensaje programado.",
    cannot_react_spam_or_trash:
      "No puedes reaccionar a mensajes en Spam o Papelera.",
    cannot_react_reply_to:
      "No puedes reaccionar a un mensaje con una dirección de respuesta.",
    cannot_react_too_many_recipients:
      "No puedes reaccionar a un mensaje con más de 20 destinatarios.",
    cannot_react_bcc:
      "No puedes reaccionar a un mensaje en el que estabas en CCO.",
    cannot_react_too_many_emojis:
      "Este mensaje ya tiene el número máximo de reacciones.",
    cannot_react_limit:
      "Puedes añadir hasta dos reacciones a un mensaje. Para añadir otra, quita una de las tuyas.",
    cannot_react_no_recipient:
      "Este mensaje no tiene remitente al que enviar la reacción.",
    cannot_react_require_encryption:
      "Mientras Requerir cifrado está activado, no puedes reaccionar a mensajes de personas fuera de Aster.",
    failed_send_reaction: "No se pudo enviar la reacción. Inténtalo de nuevo.",
    reactions_disabled: "Las reacciones están desactivadas en tus ajustes.",
    pending_email_verification:
      "Revisa tu correo y haz clic en el enlace de verificación para activar esta cuenta.",
    generic: "Se ha producido un error. Inténtalo de nuevo.",
    network:
      "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.",
    unauthorized:
      "No tienes permiso para hacer eso. Contacta con tu administrador si crees que es un error.",
    not_found: "No se encontró. Puede que se haya movido o eliminado.",
    validation: "Revisa los campos marcados e inténtalo de nuevo.",
    server:
      "Se ha producido un error en nuestros servidores. Inténtalo de nuevo en un momento.",
    timeout:
      "Se agotó el tiempo de espera de la solicitud. Comprueba tu conexión e inténtalo de nuevo.",
    rate_limit:
      "Estás haciendo eso con demasiada frecuencia. Espera un momento e inténtalo de nuevo.",
    invalid_credentials:
      "El correo o la contraseña no son correctos. Inténtalo de nuevo o restablece tu contraseña en astermail.org/reset.",
    invalid_credentials_new_domain:
      "Correo o contraseña incorrectos. Si todavía no has cambiado a @aster.me, inicia sesión con tu dirección @astermail.org o @aster.cx.",
    session_expired:
      "Tu sesión ha terminado. Inicia sesión de nuevo para continuar. Tus datos y borradores están guardados en el servidor.",
    try_again: "Inténtalo de nuevo.",
    sign_in_domain_unsupported:
      "Inicia sesión con la dirección astermail.org o aster.cx con la que te registraste. Las direcciones de tu propio dominio llegan a la misma cuenta.",
    sign_in_domain_unsupported_new_domain:
      "Inicia sesión con la dirección aster.me, astermail.org o aster.cx con la que te registraste. Las direcciones de tu propio dominio llegan a la misma cuenta.",
    invalid_username:
      "Introduce un nombre de usuario de entre 3 y 40 caracteres.",
    enter_password: "Introduce tu contraseña para continuar.",
    password_too_long: "Esta contraseña es demasiado larga. Usa una más corta.",
    account_not_found:
      "No se encontró ninguna cuenta con ese nombre. Comprueba la ortografía o restablece tu contraseña en astermail.org/reset.",
    login_failed:
      "No se pudo iniciar sesión. Inténtalo de nuevo. Tu cuenta no está bloqueada.",
    decrypt_failed:
      "Esa contraseña no desbloqueó tus claves en este dispositivo. Inténtalo de nuevo. Si sigue fallando, usa un código de recuperación en astermail.org/reset. Tus datos en el servidor no han cambiado.",
    send_limit_reached:
      "Has alcanzado tu límite diario de envíos. Inténtalo de nuevo en {{time}}. Tu borrador está guardado.",
    ip_blocked:
      "Demasiados intentos de inicio de sesión fallidos. Espera {{time}} e inténtalo de nuevo. Tu cuenta no está bloqueada.",
    an_error_occurred: "Se ha producido un error. Inténtalo de nuevo.",
    failed_to_block_sender:
      "No se pudo bloquear a este remitente. Inténtalo de nuevo.",
    failed_to_snooze:
      "No se pudo posponer este correo. Inténtalo de nuevo. Sigue en tu bandeja de entrada.",
    ghost_alias_not_found: "No se encontró el alias fantasma de este hilo.",
    failed_to_resolve_ghost_alias:
      "No se pudo cargar el alias fantasma de este hilo. Inténtalo de nuevo.",
    ghost_alias_rate_limit:
      "Has usado todos tus alias fantasma de este mes. Para obtener más, mejora tu plan o espera al reinicio mensual.",
    ghost_alias_already_exists: "Ya tienes este alias fantasma en tu cuenta.",
    failed_to_create_ghost_alias:
      "No se pudo guardar este alias fantasma. Inténtalo de nuevo. Tus otros alias no han cambiado.",
    ghost_expiry_extend_only:
      "Solo puedes ampliar la caducidad de un alias fantasma, no acortarla.",
    ghost_expiry_update_failed:
      "No se pudo actualizar la caducidad. Inténtalo de nuevo.",
    failed_to_activate_ghost_mode:
      "No se pudo activar el modo fantasma. Inténtalo de nuevo.",
    wrong_vault_password:
      "Esa contraseña no desbloqueó tus claves en este dispositivo. Inténtalo de nuevo. Si sigue fallando, usa un código de recuperación en astermail.org/reset. Tus datos en el servidor no han cambiado.",
    vault_tampered:
      "Los datos cifrados de este dispositivo no coinciden con lo que Aster esperaba, lo que puede indicar una manipulación. Para revisarlo, ve a Ajustes > Seguridad. Si el aviso vuelve a aparecer, escribe a hello@astermail.org. Tus datos en el servidor no han cambiado.",
    vault_version_drift:
      "Aster está actualizando tu almacenamiento cifrado desde una versión anterior. Tus datos están a salvo y esto solo ocurre una vez.",
    vault_missing_key:
      "No se encontró la clave del dispositivo necesaria para leer este almacenamiento. Para volver a vincular este dispositivo, cierra sesión y vuelve a iniciarla. Tus datos en el servidor no han cambiado.",
    wrong_folder_password:
      "Contraseña de carpeta incorrecta. Inténtalo de nuevo. La carpeta sigue bloqueada.",
    folder_password_wait:
      "Demasiados intentos con la contraseña de la carpeta. Espera {{time}} e inténtalo de nuevo.",
    wrong_external_account_password:
      "La contraseña de tu cuenta externa no coincide. Revísala en Ajustes e inténtalo de nuevo. Tu conexión guardada no ha cambiado.",
    decrypt_wrong_key:
      "Este dispositivo no tiene la clave correcta para leer este correo. Cierra sesión y vuelve a iniciarla. Tu correo está a salvo en el servidor.",
    decrypt_corrupt_ciphertext:
      "Este correo está en el servidor, pero se dañó durante la descarga. Actualiza e inténtalo de nuevo. Si sigue fallando, escribe a hello@astermail.org.",
    decrypt_sender_error:
      "El remitente cifró este correo en un formato que Aster no puede leer. Pídele que lo envíe de nuevo. Tus otros correos no se ven afectados.",
    metadata_undecryptable_change:
      "Este dispositivo no puede abrir los detalles de este mensaje, por lo que tu cambio no se guarda. Para recargar tus claves, cierra sesión y vuelve a iniciarla. Tu mensaje en el servidor sigue igual.",
    no_unsubscribe_method:
      "Este remitente no incluyó una cabecera de baja. Para cancelar la suscripción, usa el enlace del correo o márcalo como spam.",
    invalid_unsubscribe_address:
      "La dirección de baja de este remitente no es válida. Para cancelar la suscripción, usa el enlace del correo.",
    tor_unsupported_platform:
      "Tor no está disponible en Aster Mail. Para usar Tor, abre Aster Mail en Tor Browser.",
    tor_native_only:
      "Tor no está disponible en Aster Mail. Para usar Tor, abre Aster Mail en Tor Browser.",
    tor_plugin_missing:
      "Tor no está disponible en Aster Mail. Para usar Tor, abre Aster Mail en Tor Browser.",
    cdn_relay_misconfigured:
      "El relay del CDN no está configurado para esta versión. Cambia a una conexión directa en Ajustes. Si necesitas ayuda, escribe a hello@astermail.org.",
    device_repair_required:
      "Falta la clave de este dispositivo. Vuelve a vincular el dispositivo desde tu app de escritorio. Tu cuenta y tus datos no han cambiado.",
    device_challenge_mismatch:
      "La verificación de identidad de este dispositivo no coincide, lo que puede indicar manipulación. Volver a vincularlo desde tu app de escritorio suele resolverlo, y si el aviso vuelve a aparecer, hello@astermail.org puede ayudar.",
    metadata_migration_stalled:
      "No se pudo terminar de actualizar tu almacenamiento local tras varios intentos. Comprueba tu conexión y vuelve a abrir Aster. Tu correo en el servidor está a salvo.",
    account_already_added:
      "Esta cuenta ya tiene la sesión iniciada en este dispositivo. Cambia a ella desde el menú de cuentas.",
    client_upgrade_required:
      "Para seguir usando tu cuenta, actualiza Aster Mail a la versión más reciente.",
    address_consecutive_dots:
      "Una dirección no puede contener dos puntos seguidos.",
    address_numeric_only:
      "La dirección no puede estar formada solo por números.",
    address_empty: "Introduce la parte de la dirección anterior a la @.",
    address_invalid_chars:
      "Usa solo letras, números, puntos, guiones bajos y guiones.",
    address_too_long: "Usa 64 caracteres o menos.",
    address_too_short: "Introduce al menos un carácter.",
    alias_consecutive_dots: "Un alias no puede contener dos puntos seguidos.",
    alias_numeric_only: "El alias no puede estar formado solo por números.",
    alias_empty: "Introduce un nombre de alias.",
    alias_invalid_chars:
      "Usa solo letras, números, puntos, guiones bajos y guiones.",
    alias_not_available: "Este alias ya está en uso. Prueba con otro.",
    alias_too_long: "Usa 64 caracteres o menos.",
    alias_too_short: "Usa al menos 3 caracteres.",
    all_emails_rejected:
      "Se omitieron los {{count}} correos de este archivo porque a cada uno le faltaba el remitente o el cuerpo, así que no se importó nada. Comprueba el archivo de exportación original e inténtalo de nuevo.",
    auth_required: "Inicia sesión para continuar.",
    authentication_cancelled: "Autenticación cancelada",
    authentication_failed:
      "No se pudo iniciar sesión. Inténtalo de nuevo. Tu cuenta no está bloqueada.",
    authentication_failed_webauthn:
      "No se pudo iniciar sesión con tu clave de acceso. Inténtalo de nuevo o usa otro método de verificación.",
    passkey_sign_in_not_found:
      "Se canceló el inicio de sesión con clave de acceso o no se encontró ninguna clave de acceso para esta cuenta. Inténtalo de nuevo o usa otro método de verificación.",
    passkey_sign_in_timed_out:
      "Se agotó el tiempo del inicio de sesión con clave de acceso. Inténtalo de nuevo y confirma en tu dispositivo cuando te lo pida.",
    passkey_sign_in_not_supported:
      "Este navegador no puede usar claves de acceso en esta página. Prueba con otro navegador o usa otro método de verificación.",
    cannot_send_no_keys:
      "El cifrado obligatorio está activado y Aster no tiene una clave para {{recipients}}. Para enviarlo, pídeles que compartan una clave o desactiva el cifrado obligatorio en Ajustes. Tu borrador está guardado.",
    sender_address_refused:
      "Aster no pudo enviar este mensaje desde la dirección del campo De. Para enviarlo, elige otra dirección. Tu borrador está guardado.",
    cannot_send_no_recipient_keys:
      "El cifrado obligatorio está activado y ninguno de tus destinatarios tiene una clave registrada. Para enviarlo, pídeles que compartan una o desactiva el cifrado obligatorio en Ajustes. Tu borrador está guardado.",
    recipient_keys_unavailable:
      "No hay ninguna clave de cifrado disponible para {{recipients}}. Comprueba que la dirección sea correcta y vuelve a intentarlo. Tu borrador está guardado.",
    recipient_not_on_aster:
      "Ninguna cuenta de Aster Mail usa {{recipients}}. Comprueba la ortografía y vuelve a intentarlo. Tu borrador está guardado.",
    cannot_send_no_recovery_key:
      "Aster todavía no puede enviar este mensaje porque a la cuenta del destinatario le faltan las claves para leerlo. Pídale que abra Aster en cualquier dispositivo o que actualice la aplicación para renovar esas claves y vuelva a intentarlo. Su borrador está guardado.",
    message_password_too_weak:
      "La contraseña del mensaje es demasiado débil, así que el mensaje no se envió. Usa al menos 12 caracteres e incluye un número, un símbolo o letras mayúsculas y minúsculas.",
    recipient_key_untrusted:
      "La clave de cifrado de un destinatario cambió, así que el mensaje no se envió. Para enviarlo, confirma el cambio con esa persona por otro medio y elige Confiar en la nueva clave.",
    recipient_key_unconfirmed:
      "Este dispositivo no ha confirmado la clave de cifrado de un destinatario, así que el mensaje no se envió. Para enviarlo, inténtalo de nuevo, compara la huella con esa persona por otro medio y luego elige Confiar en la clave.",
    recipient_handshake_weaker:
      "Las claves de cifrado de un destinatario ahora ofrecen menos protección que antes, así que el mensaje no se envió. Pide a esa persona que abra Aster o actualice su app y vuelve a intentarlo.",
    sent_copy_files_pending:
      "Tu mensaje se envió, pero los archivos adjuntos aún no están en Enviados. Vuelve a abrir Aster Mail más tarde para terminar de guardarlos.",
    sent_copy_files_failed:
      "Tu mensaje se envió, pero no se pudieron guardar los archivos adjuntos en Enviados.",
    sent_copy_keys_missing:
      "Tu cuenta no tiene claves de cifrado publicadas, por lo que es posible que la copia de este mensaje en Enviados no se abra en tus otros dispositivos.",
    recipient_lane_key_refused:
      "La clave de cifrado publicada de un destinatario no superó la verificación, así que el mensaje no se envió. Volver a enviarlo no funcionará hasta que abra Aster y publique claves nuevas. Tu borrador está guardado.",
    recipient_key_unchecked:
      "Hay que comparar de nuevo el número de seguridad de un destinatario, así que el mensaje no se envió. Abre su contacto, selecciona el número de seguridad y compara los números. Tu borrador está guardado.",
    recipient_verification_unreadable:
      "La verificación guardada del número de seguridad de un destinatario no se puede leer en este dispositivo, por lo que el mensaje no se envió. Abre su contacto, selecciona el número de seguridad y quita la verificación. Tu borrador está guardado.",
    recipient_key_unreadable:
      "La clave de cifrado guardada de un destinatario no se puede leer en este dispositivo, así que el mensaje no se envió. Para enviarlo, confirma la clave con esa persona por otro medio y elige Confiar en la nueva clave.",
    conversation_state_unconfirmed:
      "No se pudo confirmar el estado de cifrado más reciente de esta conversación, así que el mensaje no se envió. Comprueba tu conexión y vuelve a intentarlo. Tu borrador está guardado.",
    conversation_state_storage_failed:
      "No se pudo leer o guardar el estado de cifrado de esta conversación en este dispositivo, así que el mensaje no se envió. Vuelve a enviarlo. Tu borrador está guardado.",
    conversation_state_busy:
      "Otra ventana u otro dispositivo actualizó esta conversación mientras enviabas, así que el mensaje no se envió. Vuelve a enviarlo. Tu borrador está guardado.",
    recipient_bundle_unreadable:
      "No se pudieron leer las claves de cifrado publicadas de un destinatario, así que el mensaje no se envió. Vuelve a intentarlo más tarde. Tu borrador está guardado.",
    conversation_state_missing:
      "Falta en el servidor el estado de cifrado de esta conversación, así que el mensaje no se envió. Cierra sesión y vuelve a iniciarla para restaurarlo. Tu borrador está guardado.",
    key_trust_check_failed:
      "No se pudieron comprobar las claves de cifrado de los destinatarios, así que el mensaje no se envió. Comprueba tu conexión y vuelve a intentarlo.",
    recipient_classification_unavailable:
      "No se pudo confirmar cómo entregar el mensaje a {{recipients}}. Comprueba tu conexión y vuelve a intentarlo.",
    conflict:
      "Esto se cambió antes en otro lugar. Actualiza para ver la versión más reciente.",
    connection_failed:
      "No se pudo conectar con el servidor. Comprueba tu conexión e inténtalo de nuevo.",
    daily_limit_reached:
      "Has alcanzado tu límite diario de envíos. Inténtalo de nuevo en {{time}}. Tu borrador está guardado.",
    that_provider: "ese proveedor",
    too_many_recipients:
      "Este mensaje tiene demasiados destinatarios. Tu cuenta puede enviar a {{max}} a la vez, y ese límite aumenta durante tu primera semana. Envíalo en grupos más pequeños. Tu borrador está guardado.",
    recipient_concentration:
      "Has alcanzado el límite por hora de envíos a direcciones de {{domain}}. Enviar tantos mensajes a la vez a un solo proveedor hace que bloqueen nuestros servidores de correo. Inténtalo de nuevo en {{time}}. Tu borrador está guardado.",
    domain_empty: "Introduce un nombre de dominio.",
    domain_invalid_chars:
      "Este dominio contiene caracteres no permitidos. Comprueba la ortografía e inténtalo de nuevo.",
    domain_invalid_format: "Introduce un dominio válido.",
    domain_www_prefix: "Introduce tu dominio sin www.",
    domain_invalid_label:
      "Una parte de este dominio es demasiado larga o demasiado corta. Comprueba el dominio e inténtalo de nuevo.",
    domain_reserved:
      "No puedes usar astermail.org ni aster.cx aquí. Usa otro dominio que te pertenezca.",
    domain_reserved_new_domain:
      "No puedes usar aster.me, astermail.org ni aster.cx aquí. Usa otro dominio que te pertenezca.",
    domain_too_long: "Este dominio es demasiado largo. Usa uno más corto.",
    email_skipped_size:
      "El correo {{number}} fue omitido porque supera el límite de {{limit}} MB. El resto de la importación continúa.",
    emails_skipped_invalid: "{{count}} correo(s) omitido(s) - inválido(s)",
    encryption_keys_not_loaded:
      "Tus claves privadas están bloqueadas en este dispositivo. Introduce tu contraseña para desbloquearlas. Tus claves en el servidor no han cambiado.",
    encryption_keys_unavailable:
      "Tus claves privadas están bloqueadas en este dispositivo. Introduce tu contraseña para desbloquearlas. Tus claves en el servidor no han cambiado.",
    crypto_module_unavailable:
      "No se pudo cargar el cifrado en este dispositivo. Recarga la página. Si sigue ocurriendo, comprueba tu conexión.",
    ratchet_key_generation_failed:
      "No se pudieron crear las claves de cifrado en este dispositivo, así que no se creó tu cuenta. Inténtalo de nuevo y recarga la página si sigue ocurriendo.",
    failed_decrypt_draft:
      "No se pudo abrir este borrador en este dispositivo. Cierra sesión, vuelve a iniciarla e inténtalo de nuevo.",
    failed_encrypt_draft:
      "No se pudo guardar este borrador de forma segura en este dispositivo. Inténtalo de nuevo. Tu texto sigue en el editor.",
    failed_encrypt_envelope:
      "No se pudo proteger este correo para enviarlo. Inténtalo de nuevo. Tu borrador está guardado.",
    pgp_attachments_too_large:
      "Los archivos adjuntos son demasiado grandes para cifrarlos con la clave PGP del destinatario. Para enviar este correo, mantén los adjuntos por debajo de {{size}} en total. Tu borrador está guardado.",
    failed_pgp_encrypt:
      "No se pudo cifrar este correo con la clave PGP del destinatario. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_parse_csv:
      "No se pudo leer este CSV: {{error}}. Comprueba el archivo e inténtalo de nuevo.",
    failed_parse_email:
      "El correo {{number}} no pudo leerse: {{error}}. El resto de la importación continúa.",
    failed_parse_eml:
      "No se pudo leer este EML: {{error}}. Comprueba el archivo e inténtalo de nuevo.",
    failed_parse_pst:
      "No se pudo leer un mensaje de este archivo PST: {{error}}. Exporta desde Outlook como MBOX.",
    failed_parse_pst_file:
      "No se pudo leer este archivo PST: {{error}}. Exporta desde tu cliente de correo como MBOX e inténtalo de nuevo.",
    failed_queue_email:
      "No se pudo poner este correo en cola para enviarlo. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_queue_forward:
      "No se pudo poner este reenvío en cola para enviarlo. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_queue_reply:
      "No se pudo poner esta respuesta en cola para enviarla. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_send:
      "No se pudo enviar este correo. Inténtalo de nuevo. Tu borrador está guardado.",
    send_unconfirmed:
      "Aster no pudo confirmar que este correo se envió. Revisa Enviados antes de volver a intentarlo. Tu borrador está guardado.",
    scheduled_unverifiable:
      "No se puede verificar este correo programado, así que solo puedes cancelarlo.",
    scheduled_may_have_sent:
      "Este correo programado no se canceló porque es posible que ya se haya enviado. Revisa Enviados.",
    attachments_too_large:
      "Estos archivos adjuntos suman más de {{size}}, el límite para un mensaje en tu plan. Para enviarlo, quita o reduce un archivo. Tu borrador está guardado.",
    too_many_attachments:
      "Este mensaje tiene más de {{max}} archivos adjuntos, el límite para un mensaje. Para enviarlo, quita algunos adjuntos. Tu borrador está guardado.",
    failed_send_email:
      "No se pudo enviar este correo. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_send_external:
      "No se pudo enviar este correo a través de tu cuenta externa vinculada. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_list_snoozed:
      "No se pudieron cargar tus correos pospuestos. Inténtalo de nuevo. Están a salvo en el servidor.",
    failed_to_queue_email:
      "No se pudo poner este correo en cola para enviarlo. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_send_external_queued:
      "No se pudo enviar este correo a través de tu cuenta externa vinculada. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_send_queued:
      "No se pudo enviar este correo. Inténtalo de nuevo. Tu borrador está guardado.",
    failed_to_snooze_email:
      "No se pudo posponer este correo. Inténtalo de nuevo. Sigue en tu bandeja de entrada.",
    failed_to_snooze_emails:
      "No se pudieron posponer estos correos. Inténtalo de nuevo.",
    failed_to_unsnooze_email:
      "No se pudo devolver este correo a tu bandeja de entrada. Inténtalo de nuevo.",
    file_too_large:
      "Este archivo pesa {{size}} MB, lo que supera el límite de {{limit}} MB. Prueba con un archivo más pequeño.",
    health_check_failed: "Inténtalo de nuevo.",
    incorrect_password:
      "Contraseña incorrecta. Inténtalo de nuevo. Tu cuenta no está bloqueada.",
    internal_error:
      "Se ha producido un error en nuestros servidores. Inténtalo de nuevo en un momento.",
    invalid_request:
      "No se pudo procesar esa solicitud. Actualiza la página e inténtalo de nuevo.",
    saved_accounts_unavailable:
      "Aster no puede leer tus cuentas guardadas en este momento. Siguen en este dispositivo.",
    session_identity_mismatch:
      "Este dispositivo tenía la sesión iniciada en otra cuenta, así que Aster cerró tu sesión para mantener las cuentas separadas. Vuelve a iniciar sesión. Tus datos no han cambiado.",
    vault_rolled_back:
      "El servidor envió una copia de tus claves de cifrado más antigua que la última que se usó en este dispositivo, así que Aster Mail no la usó. Contacta con el soporte para obtener ayuda.",
    key_material_unavailable:
      "Tus claves privadas están bloqueadas en este dispositivo. Introduce tu contraseña para desbloquearlas. Tus claves en el servidor no han cambiado.",
    max_accounts:
      "Puedes tener la sesión iniciada en hasta {{max}} cuentas a la vez. Para añadir otra, quita una.",
    no_active_account:
      "No se encontró ninguna cuenta con sesión iniciada en este dispositivo. Inicia sesión para continuar.",
    no_authenticated_account:
      "No se encontró ninguna cuenta con sesión iniciada en este dispositivo. Inicia sesión para continuar.",
    no_data_in_csv: "Este archivo CSV no tiene filas. Prueba con otro archivo.",
    no_emails_in_mbox:
      "Este archivo MBOX no tiene correos legibles. Prueba con otra exportación.",
    no_emails_in_pst:
      "Este archivo PST no tiene correos legibles. Prueba con otra exportación.",
    no_keys_available:
      "Tus claves privadas están bloqueadas en este dispositivo. Introduce tu contraseña para desbloquearlas. Tus claves en el servidor no han cambiado.",
    no_permission:
      "No tienes permiso para hacer eso. Si crees que es un error, contacta con tu administrador.",
    no_recipients: "Añade al menos un destinatario antes de enviar.",
    no_valid_emails_csv:
      "No se encontraron correos utilizables en este CSV. El archivo necesita columnas como from, to, subject, body y date. Comprueba los encabezados e inténtalo de nuevo.",
    pst_conversion_required:
      "Aster no puede leer archivos PST directamente. Para importarlos, exporta tus correos desde Outlook como MBOX o como archivos EML individuales.",
    rate_limited:
      "Estás haciendo eso con demasiada frecuencia. Espera un momento e inténtalo de nuevo.",
    registration_cancelled: "Registro cancelado",
    registration_failed:
      "El registro no terminó y no se creó ninguna cuenta. Empieza de nuevo e inténtalo otra vez.",
    request_timeout:
      "Se agotó el tiempo de espera de la solicitud. Comprueba tu conexión e inténtalo de nuevo.",
    row_skipped:
      "La fila {{number}} fue omitida porque le faltaban campos obligatorios. El resto de la importación continúa.",
    session_expired_login:
      "Tu sesión ha terminado. Inicia sesión de nuevo para continuar. Tus datos y borradores están guardados en el servidor.",
    session_expired_reenter:
      "Tu sesión ha terminado. Introduce tu contraseña para continuar. Tu trabajo está guardado.",
    session_expired_send:
      "Tu sesión terminó antes de que se pudiera enviar este correo. Inicia sesión de nuevo para enviarlo. Tu borrador está guardado.",
    send_verification_required:
      "Completa la verificación para enviar este correo. Tu borrador está guardado.",
    storage_compromised:
      "Los datos cifrados de este dispositivo no coinciden con lo que Aster esperaba, lo que puede indicar una manipulación. Cierra sesión y vuelve a iniciarla. Si el aviso vuelve a aparecer, escribe a hello@astermail.org de inmediato. Tus datos en el servidor no han cambiado.",
    unexpected_error: "Se ha producido un error. Inténtalo de nuevo.",
    unexpected_health_check_error:
      "El diagnóstico encontró un error. Inténtalo de nuevo.",
    unknown_error: "Se ha producido un error. Inténtalo de nuevo.",
    unrecognized_format:
      "Aster no puede leer {{name}}. Los formatos admitidos son MBOX, EML, CSV y PST. Guarda el archivo en uno de estos e inténtalo de nuevo.",
    version_conflict:
      "Esto se cambió antes en otro lugar. Actualiza para ver la versión más reciente.",
    post_quantum_unavailable:
      "Aster mantiene los mensajes entre cuentas de Aster con cifrado poscuántico, y {{recipients}} todavía no ha publicado claves poscuánticas. Pídele que abra Aster o actualice su app y vuelve a intentarlo. Tu borrador está guardado.",
    post_quantum_unverified:
      "Aster mantiene los mensajes entre cuentas de Aster con cifrado poscuántico, y no pudo confirmar las claves poscuánticas de {{recipients}}. Inténtalo de nuevo en un momento o pídele que abra Aster. Tu borrador está guardado.",
    post_quantum_downgraded:
      "{{recipients}} publica claves poscuánticas, pero Aster no encontró ninguna que pueda confirmar para este mensaje. Puede deberse a un problema del servidor o a una manipulación de la búsqueda de claves. Inténtalo de nuevo más tarde. Tu borrador está guardado.",
    load_failed: "No se ha podido cargar. Inténtalo de nuevo.",
    data_integrity_failed:
      "Estos datos no han superado la comprobación de integridad, así que no se han cargado.",
    note_too_large:
      "Esta nota es demasiado larga. Acórtala e inténtalo de nuevo.",
    number_out_of_range: "Introduce un número entero entre {{min}} y {{max}}.",
    invalid_date: "Introduce una fecha válida.",
  },
  folder_retention: {
    title: "Limpieza automática de carpetas",
    subtitle:
      "Elimina automáticamente los correos antiguos de una carpeta. Los correos destacados y fijados siempre se conservan.",
    add: "Añadir limpieza automática",
    empty_title: "Aún no hay carpetas con limpieza automática",
    empty_description:
      "Elige una carpeta y un periodo de retención para mantenerla ordenada automáticamente.",
    edit_title: "Limpieza automática de la carpeta",
    folder: "Carpeta",
    select_folder: "Selecciona una carpeta",
    no_folders:
      "Crea primero una carpeta personalizada para usar la limpieza automática.",
    retention_period: "Eliminar correos con más de",
    days_suffix: "días",
    mode: "Al limpiar",
    mode_trash: "Mover a la papelera",
    mode_trash_hint: "Se puede recuperar durante unos 30 días",
    mode_permanent: "Eliminar de forma permanente",
    mode_permanent_hint: "No se puede deshacer",
    mode_archive: "Mover al archivo",
    mode_archive_hint:
      "Sale de la bandeja de entrada, se conserva y se puede recuperar",
    enabled: "Habilitado",
    preview_some:
      "En la próxima limpieza se eliminarán unos {{count}} correos.",
    preview_some_one: "En la próxima limpieza se eliminará {{count}} correo.",
    preview_none: "Ningún correo coincide ahora con esta regla.",
    keeps_note: "Los correos destacados y fijados siempre se conservan.",
    save: "Guardar",
    cancel: "Cancelar",
    delete: "Eliminar",
    remove: "Quitar",
    permanent_confirm:
      "¿Eliminar de forma permanente los correos de esta carpeta con más de {{days}} días? No se puede deshacer.",
    summary_older_than: "Con más de {{days}} días",
    summary_trash: "a la papelera",
    summary_permanent: "de forma permanente",
    summary_archive: "al archivo",
    card_badge: "Limpieza automática",
    disabled_badge: "Desactivada",
    upgrade_title: "La limpieza automática de carpetas es una función de pago",
    upgrade_body:
      "Cambia a Star o a un plan superior para limpiar carpetas automáticamente.",
    save_failed:
      "No se pudo guardar la regla de limpieza automática. Inténtalo de nuevo.",
    load_failed:
      "No se pudieron cargar las reglas de limpieza automática. Inténtalo de nuevo.",
    deleted_toast: "Regla de limpieza automática eliminada.",
    saved_toast: "Regla de limpieza automática guardada.",
  },
  mail_rules: {
    expr_empty_expression: "Introduce una expresión antes de guardar.",
    expr_unterminated_string: "A un valor le falta la comilla de cierre.",
    expr_unexpected_char: 'El carácter "{{value}}" no se permite aquí.',
    expr_unexpected_token:
      '"{{value}}" no se esperaba aquí. Revisa la ortografía, las comillas y los paréntesis.',
    expr_expected_rparen: "Falta un paréntesis de cierre.",
    expr_expected_field:
      "Introduce aquí un nombre de campo, como from.address, subject o has_attachment.",
    expr_unknown_field:
      '"{{value}}" no es un campo que puedas usar. Prueba from.address, subject, body, has_attachment, spam_score o date_received.',
    expr_too_many_sources: "Esta regla puede incluir hasta {{value}} orígenes.",
    expr_expected_operator:
      "Introduce aquí un operador, como is, contains, ends_with o greater_than.",
    expr_expected_string:
      'Introduce un valor entre comillas, como "example.com".',
    expr_expected_number: "Introduce aquí un número.",
    expr_invalid_number: "Ese número no es válido.",
    expr_expected_is: 'Se esperaba la palabra "is" aquí.',
    expr_expected_bool_value: "Introduce aquí true o false.",
    expr_expected_bool_value_got:
      'Introduce aquí true o false, no "{{value}}".',
    expr_expected_auth_value: "Introduce aquí pass, fail, none o missing.",
    expr_expected_auth_value_got:
      'Introduce aquí pass, fail, none o missing, no "{{value}}".',
    expr_expected_numeric_op:
      "Introduce aquí una comparación numérica, como >, <, = o equals.",
    expr_expected_date_op: "Introduce aquí older_than_days o newer_than_days.",
    expr_expected_date_op_got:
      'Introduce aquí older_than_days o newer_than_days, no "{{value}}".',
    expr_bad_address_op:
      'El operador "{{value}}" no funciona en campos de dirección. Prueba is, contains, starts_with, ends_with, matches_domain o matches_regex.',
    expr_bad_text_op:
      'El operador "{{value}}" no funciona en campos de texto. Prueba is, contains, starts_with, ends_with, is_empty o matches_regex.',
    expr_bad_attachment_op:
      'El operador "{{value}}" no funciona en nombres de adjuntos. Prueba contains, ends_with o matches_regex.',
    expr_unhandled_field: "Este campo no se puede usar aquí.",
    expr_misplaced_case_flag:
      "case_sensitive solo puede ir después de un valor de texto entre comillas.",
    expr_internal_error:
      "No se pudo leer esta expresión. Revisa la sintaxis e inténtalo de nuevo.",
    expr_server_rejected:
      "No se puede guardar esta parte de la expresión. Revisa la sintaxis e inténtalo de nuevo.",
    expr_line_col: "(línea {{line}}, columna {{col}})",
    editor_description: "Ponle nombre a tu regla y dile qué hacer.",
    editor_server_notice:
      "Las reglas se ejecutan en los servidores de Aster, por lo que Aster puede leer sus condiciones y acciones.",
    drag_handle: "Tirador para arrastrar",
    action_apply_label: "Aplicar etiqueta",
    action_apply_labels: "Aplicar etiquetas",
    alias_delivery_conflict:
      "El alias {{ alias }} entrega en {{ alias_target }}, pero esta regla lo envía a {{ rule_target }}, y la regla tiene prioridad.",
    alias_label_conflict:
      "El alias {{ alias }} etiqueta su correo con {{ alias_target }}, y esta regla añade además {{ rule_target }}.",
    action_auto_reply: "Respuesta automática",
    action_categorize: "Categorizar",
    action_delete: "Eliminar",
    action_forward: "Reenviar",
    action_mark_as: "Marcar como",
    action_move_to: "Mover a",
    action_notify: "Notificar",
    action_pin: "Fijar",
    action_skip_inbox: "Omitir bandeja de entrada",
    action_snooze: "Posponer",
    action_star: "Marcar con estrella",
    add_action: "Agregar acción",
    add_condition: "Agregar condición",
    and_label: "Y",
    applied_count: "Aplicado a {{count}} mensajes",
    applied_count_one: "Aplicado a {{count}} mensaje",
    apply_to_existing: "Aplicar al correo existente ahora",
    apply_to_existing_started:
      "Aplicando esta regla a tu correo existente. El proceso se ejecuta en segundo plano.",
    apply_to_existing_failed:
      "No se pudo empezar a aplicar esta regla. Inténtalo de nuevo.",
    apply_to_existing_cancel: "Detener aplicación",
    apply_to_existing_cancel_failed:
      "No se pudo detener esta ejecución. Inténtalo de nuevo.",
    apply_to_existing_queued: "En cola...",
    apply_to_existing_progress:
      "Aplicando. Revisados: {{scanned}}, actualizados: {{applied}}",
    apply_to_existing_progress_total:
      "Aplicando. Revisados: {{scanned}} de {{total}}, actualizados: {{applied}}",
    apply_to_existing_done:
      "Listo. Revisados: {{scanned}}, actualizados: {{applied}}",
    apply_to_existing_done_encrypted:
      "Listo. Analizados: {{scanned}}, actualizados: {{applied}}. Esta regla omitió {{count}} mensajes cifrados porque solo tu dispositivo puede leerlos.",
    apply_to_existing_done_encrypted_one:
      "Listo. Analizados: {{scanned}}, actualizados: {{applied}}. Esta regla omitió {{count}} mensaje cifrado porque solo tu dispositivo puede leerlo.",
    apply_to_existing_done_encrypted_other:
      "Listo. Analizados: {{scanned}}, actualizados: {{applied}}. Esta regla omitió {{count}} mensajes cifrados porque solo tu dispositivo puede leerlos.",
    apply_to_existing_canceled: "Detenido: {{applied}} actualizados",
    apply_to_existing_canceled_one: "Detenido: {{applied}} actualizado",
    apply_to_existing_canceled_encrypted:
      "Detenido. Actualizados: {{applied}}. Esta regla omitió {{count}} mensajes cifrados porque solo tu dispositivo puede leerlos.",
    apply_to_existing_canceled_encrypted_one:
      "Detenido. Actualizados: {{applied}}. Esta regla omitió {{count}} mensaje cifrado porque solo tu dispositivo puede leerlo.",
    apply_to_existing_canceled_encrypted_other:
      "Detenido. Actualizados: {{applied}}. Esta regla omitió {{count}} mensajes cifrados porque solo tu dispositivo puede leerlos.",
    apply_to_existing_error:
      "No se pudo aplicar al correo existente. Intentalo de nuevo.",
    local_apply_running:
      "Comprobando mensajes cifrados en este dispositivo: {{checked}} de {{total}}, actualizados: {{applied}}",
    local_apply_done:
      "Mensajes cifrados comprobados en este dispositivo: {{checked}}, actualizados: {{applied}}.",
    local_apply_unreadable:
      "Mensajes que no se pudieron descifrar: {{unreadable}}.",
    local_apply_stopped:
      "Se detuvo la comprobación de mensajes cifrados: {{checked}} comprobados, actualizados: {{applied}}.",
    local_apply_failed:
      "No se pudieron actualizar algunos mensajes cifrados. Inténtalo de nuevo.",
    local_apply_unsupported:
      "Esta regla usa condiciones que solo el servidor puede comprobar, así que no puede ordenar mensajes cifrados.",
    at_limit_upgrade:
      "Has alcanzado el límite de reglas de tu plan. Actualiza para agregar más.",
    auth_fail: "falló",
    auth_missing: "faltante",
    auth_none: "ninguno",
    auth_pass: "pasó",
    cancel: "Cancelar",
    cannot_render_visual:
      "Esta regla tiene condiciones anidadas que el editor visual no puede mostrar. Para editarla, usa la vista Expresión.",
    category_forums: "Debates",
    category_important: "Importante",
    category_primary: "Principal",
    category_promotions: "Descuentos",
    category_social: "Social",
    category_updates: "Notificaciones",
    coming_soon: "Próximamente",
    create_rule: "Crear regla",
    delete: "Eliminar",
    delete_rule_body: "El correo entrante ya no será filtrado por esta regla.",
    delete_rule_title: "¿Eliminar regla?",
    do_this: "Hacer esto",
    edit_rule: "Editar regla",
    empty_cta: "Crear regla",
    empty_description:
      "Crea tu primera regla para organizar automáticamente el correo entrante.",
    empty_title: "Sin reglas",
    expression_parse_error:
      "Esta expresión no es válida. Comprueba la sintaxis e inténtalo de nuevo.",
    expression_placeholder:
      'from.address is "alice@ejemplo.com" and subject contains "recibo"',
    field_any_recipient: "Cualquier destinatario",
    field_attachment_name: "Nombre del adjunto",
    field_attachment_size: "Tamaño del adjunto",
    field_bcc: "Cco",
    field_body: "Cuerpo",
    field_cc: "Cc",
    field_date_received: "Fecha de recepción",
    field_dkim_result: "Resultado DKIM",
    field_dmarc_result: "Resultado DMARC",
    field_from: "De",
    field_has_attachment: "Tiene adjunto",
    field_has_calendar_invite: "Tiene invitación de calendario",
    field_has_list_id: "Tiene List-ID",
    field_header: "Encabezado",
    field_is_auto_submitted: "Enviado automáticamente",
    field_is_forward: "Es reenvío",
    field_is_reply: "Es respuesta",
    field_list_id: "List-ID",
    field_recipient_count: "Número de destinatarios",
    field_reply_to: "Responder a",
    field_section_attachments: "Adjuntos",
    field_section_authentication: "Autenticación",
    field_section_content: "Contenido",
    field_section_properties: "Propiedades",
    field_section_recipient: "Destinatario / Remitente",
    field_spam_score: "Puntuación de spam",
    field_spf_result: "Resultado SPF",
    field_subject: "Asunto",
    field_to: "Para/Cc/Cco",
    field_total_size: "Tamaño total",
    forward_to_placeholder: "alice@ejemplo.com",
    header_name_placeholder: "Nombre del encabezado",
    hint_actions_required:
      "Añade al menos una acción antes de guardar esta regla.",
    hint_categorize_required: "Elige una categoría.",
    hint_move_to_required: "Elige una carpeta de destino.",
    hint_labels_required: "Elige al menos una etiqueta.",
    name_label: "Nombre",
    editor_mode_label: "Modo del editor",
    apply_existing_on_create: "Aplicar también al correo que ya tienes",
    create_from_message: "Crear regla a partir de este mensaje",
    search_placeholder: "Buscar reglas",
    no_search_results: "Ninguna regla coincide con tu búsqueda.",
    status_off: "Desactivada",
    move_up: "Subir",
    move_down: "Bajar",
    edit_rule_named: "Editar la regla {{name}}",
    toggle_rule_named: "Activar o desactivar la regla {{name}}",
    more_actions_named: "Más acciones para {{name}}",
    limit_notice: "Tu plan incluye hasta {{limit}} reglas.",
    copy_name: "{{name}} (copia)",
    rule_duplicated: "Regla duplicada",
    duplicate_failed: "No se pudo duplicar la regla. Inténtalo de nuevo.",
    rule_deleted: "Regla {{name}} eliminada",
    delete_failed: "No se pudo eliminar la regla. Inténtalo de nuevo.",
    toggle_failed: "No se pudo actualizar la regla. Inténtalo de nuevo.",
    toggle_from_script:
      "Esta regla proviene de un script. Para activarla o desactivarla, edita el script.",
    summary_when: "Si",
    summary_then: "Entonces",
    summary_and: "y",
    summary_or: "o",
    summary_not: "no {{condition}}",
    summary_quoted: '"{{value}}"',
    summary_condition: "{{field}} {{operator}} {{value}}",
    summary_condition_no_value: "{{field}} {{operator}}",
    summary_bool_no: "{{field}}: no",
    summary_header_field: "Encabezado {{name}}",
    summary_missing_value: "(sin valor)",
    summary_older_than_days: "Más de {{formatted}} días de antigüedad",
    summary_older_than_days_one: "Más de {{formatted}} día de antigüedad",
    summary_newer_than_days: "Recibido en los últimos {{formatted}} días",
    summary_newer_than_days_one: "Recibido en el último {{formatted}} día",
    summary_no_conditions: "Sin condiciones",
    summary_no_actions: "Sin acciones",
    summary_move_to: "Mover a {{folder}}",
    summary_apply_labels: "Añadir etiquetas {{labels}}",
    summary_mark_read: "Marcar como leído",
    summary_mark_unread: "Marcar como no leído",
    summary_forward: "Reenviar a {{address}}",
    summary_categorize: "Categorizar como {{category}}",
    summary_notify_on: "Notificarme",
    summary_notify_off: "No notificarme",
    hint_condition_incomplete:
      "Completa todas las condiciones antes de guardar esta regla.",
    hint_conditions_required:
      "Añade al menos una condición antes de guardar esta regla.",
    hint_forward_required:
      "Introduce la dirección de correo a la que reenviar.",
    untitled_rule_name: "Regla sin título",
    hint_name_required: "Introduce un nombre para esta regla.",
    hint_snooze_required: "Elige una fecha de posposición.",
    last_action_required:
      "Añade al menos una acción antes de guardar esta regla.",
    last_condition_required:
      "Añade al menos una condición antes de guardar esta regla.",
    load_failed:
      "No se pudieron cargar tus reglas. Inténtalo de nuevo. Tus reglas guardadas están a salvo.",
    match_all: "todas las condiciones",
    match_any: "alguna condición",
    match_case: "Distinguir mayúsculas",
    menu_delete: "Eliminar",
    menu_disable: "Desactivar",
    menu_duplicate: "Duplicar",
    menu_enable: "Activar",
    menu_run_on_existing: "Aplicar al correo existente",
    more_actions: "Más acciones",
    new_rule: "Nueva regla",
    no_labels: "Sin etiquetas",
    no_labels_create_hint:
      "Aún no hay etiquetas. Crea una desde la barra lateral.",
    none: "Ninguno",
    notify_off: "desactivado",
    notify_on: "activado",
    op_contains: "contiene",
    op_does_not_contain: "no contiene",
    op_ends_with: "termina con",
    op_equals: "igual a",
    op_greater_than: "mayor que",
    op_is: "es",
    op_is_empty: "está vacío",
    op_is_not: "no es",
    op_less_than: "menor que",
    op_matches_domain: "coincide con el dominio",
    op_does_not_match_domain: "no coincide con el dominio",
    op_matches_regex: "coincide con la expresión regular",
    op_newer_than_days: "más reciente que (días)",
    op_no: "no",
    op_older_than_days: "más antiguo que (días)",
    op_starts_with: "comienza con",
    op_yes: "sí",
    or_label: "O",
    pick_a_field: "Elegir un campo",
    pick_an_action: "Elegir una acción",
    pick_folder: "Elegir carpeta",
    pick_labels: "Elegir etiquetas",
    pin_label: "Fijar",
    read: "Leído",
    regex_backreference:
      "Las retrorreferencias como \\1 no son compatibles. Reescribe el patrón sin ellas.",
    regex_lookaround:
      "Lookahead y lookbehind no son compatibles. Reescribe el patrón sin ellos.",
    regex_empty: "Se necesita un patrón regex antes de guardar.",
    regex_invalid:
      "Este patrón de expresión regular no es válido. Comprueba la sintaxis e inténtalo de nuevo.",
    regex_too_complex:
      "Este patrón regex es demasiado complejo para guardarlo. Usa menos repeticiones o alternativas e inténtalo de nuevo.",
    regex_invalid_reason: "Este patrón regex no es válido: {{reason}}",
    regex_too_long:
      "Este regex es demasiado largo. Acórtalo e inténtalo de nuevo.",
    remove_action: "Eliminar acción",
    reorder_failed:
      "No se pudo guardar el nuevo orden. Inténtalo de nuevo. Tus reglas se siguen aplicando en el orden anterior.",
    rule_delete_failed:
      "No se pudo eliminar esta regla. Inténtalo de nuevo. La regla sigue activa.",
    snooze_needs_future: "Elige una fecha y una hora futuras.",
    rule_color: "Color",
    rule_limit_body:
      "Has alcanzado el límite de reglas de tu plan. Actualiza para agregar más.",
    rule_limit_reached: "Límite de reglas alcanzado",
    rule_name_placeholder: "Nombre de la regla",
    save_failed:
      "No se pudo guardar esta regla. Inténtalo de nuevo. La versión anterior sigue activa.",
    save_rule: "Guardar regla",
    snooze_1_day: "1 día",
    snooze_1_hour: "1 hora",
    snooze_1_week: "1 semana",
    snooze_3_days: "3 días",
    snooze_custom: "Fecha personalizada",
    subtitle: "Organiza automáticamente el correo entrante.",
    tab_expression: "Expresión",
    tab_visual: "Visual",
    template_placeholder: "Plantilla",
    title: "Reglas de correo",
    unread: "No leído",
    value_placeholder: "Valor",
    value_unit_bytes: "B",
    value_unit_days: "días",
    value_unit_gb: "GB",
    value_unit_kb: "KB",
    value_unit_mb: "MB",
    when_mail_matches: "Cuando el correo coincide con",
    your_rules: "Tus reglas ({{count}})",
    templates_button: "Plantillas",
    templates_title: "Plantillas de reglas",
    templates_subtitle:
      "Empieza con una regla preparada y personalízala antes de guardarla.",
    templates_search_placeholder: "Buscar plantillas",
    templates_empty: "Ninguna plantilla coincide con tu búsqueda.",
    templates_use: "Usar plantilla",
    templates_customize: "Necesita un dato tuyo",
    templates_category_organize: "Organizar",
    templates_category_cleanup: "Limpiar",
    templates_category_priority: "Prioridad",
    templates_category_security: "Seguridad",
    tpl_folder_auto_clean_name: "Limpieza automática de carpetas",
    tpl_folder_auto_clean_desc:
      "Elimina automáticamente los correos de una carpeta cuando superen los días que elijas. Los correos destacados y fijados siempre se conservan.",
    tpl_newsletters_name: "Ordenar boletines",
    tpl_newsletters_desc:
      "Cuando un mensaje llega de una lista de correo (lleva una cabecera List-Id), archívalo en la categoría Boletines.",
    tpl_social_name: "Agrupar avisos de redes sociales",
    tpl_social_desc:
      "Cuando el remitente es Facebook, LinkedIn, X/Twitter o Instagram, mueve el mensaje a la categoría Social.",
    tpl_promotions_name: "Detectar descuentos",
    tpl_promotions_desc:
      "Cuando el asunto menciona rebajas, descuento, cupón o “% de descuento”, mueve el mensaje a la categoría Descuentos.",
    tpl_calendar_name: "Reunir invitaciones de calendario",
    tpl_calendar_desc:
      "Cuando un mensaje contiene una invitación de calendario (.ics), archívalo en la categoría Notificaciones.",
    tpl_large_attachments_name: "Marcar archivos adjuntos grandes",
    tpl_large_attachments_desc:
      "Cuando un mensaje tiene un archivo adjunto de más de 10 MB, muévelo a la carpeta que elijas. Elige la carpeta antes de guardar.",
    tpl_no_reply_name: "Ordenar el correo automático",
    tpl_no_reply_desc:
      "Cuando un mensaje se genera automáticamente (lleva una cabecera Auto-Submitted, como el correo de remitentes no-reply), archívalo en Notificaciones.",
    tpl_receipts_name: "Archivar recibos",
    tpl_receipts_desc:
      "Cuando el asunto menciona recibo, factura o confirmación de pedido, sáltate la bandeja de entrada y archívalo en Notificaciones.",
    tpl_vip_sender_name: "Destacar a un remitente clave",
    tpl_vip_sender_desc:
      "Cuando llega correo de un remitente que elijas, destácalo y envía una notificación. Escribe la dirección del remitente antes de guardar.",
    tpl_keyword_star_name: "Destacar por palabra clave",
    tpl_keyword_star_desc:
      "Cuando el asunto contiene una palabra que elijas, destaca el mensaje. Escribe la palabra clave antes de guardar.",
    tpl_auth_failures_name: "Retener correo sospechoso",
    tpl_auth_failures_desc:
      "Cuando un mensaje no supera sus comprobaciones SPF, DKIM o DMARC (una señal habitual de suplantación), mantenlo fuera de la bandeja de entrada y márcalo como leído.",
    script_title: "Script Sieve",
    script_subtitle: "Filtra el correo nuevo con un script Sieve que escribas o importes.",
    script_card_description: "Filtra el correo nuevo con tu script. Selecciónalo para verlo o editarlo.",
    script_load_failed: "No se pudo cargar tu script. Selecciónalo para intentarlo de nuevo.",
    script_rule_name: "Script Sieve {{number}}",
    script_turn_on: "Activar script",
    script_import: "Importar archivo",
    script_export: "Exportar",
    script_export_this: "Este script",
    script_export_rules: "Otras reglas de correo como Sieve",
    script_line: "Línea {{line}}: {{message}}",
    script_effects_title: "Qué hace este script",
    script_effect_folders: "Mueve el correo a: {{folders}}",
    script_effect_create: "Crea estas carpetas al guardar: {{folders}}",
    script_effect_trash: "Mueve el correo descartado a la papelera",
    script_effect_read: "Marca el correo como leído",
    script_effect_star: "Marca el correo con una estrella",
    script_no_effect: "Este script deja todo el correo en la bandeja de entrada, así que no hay nada que guardar.",
    script_warning_late_flag: "Esta marca aparece después de archivar el mensaje, por lo que no tiene efecto.",
    script_warning_unreachable: "Esta parte nunca se ejecuta.",
    script_warning_no_effect: "Esta parte no tiene efecto.",
    script_notes_title: "Acerca del filtrado con scripts",
    script_note_aster: "Los scripts filtran el correo nuevo que llega de fuera de Aster. Los mensajes de otras direcciones de Aster no se filtran.",
    script_note_spam: "El correo marcado como spam permanece en Spam, aunque tu script lo mueva a otra carpeta.",
    script_note_other_rules: "Tus otras reglas de correo se siguen ejecutando.",
    script_over_limit: "Este script necesita {{needed}} reglas de correo y a tu plan le quedan {{available}}. Acorta el script o mejora tu plan.",
    script_out_of_date: "Los filtros activos no coinciden con este script. Para actualizarlos, guarda el script.",
    script_unreadable: "No se puede mostrar el texto de tu script, pero sus filtros siguen funcionando. Para reemplazarlo, introduce un script nuevo y guárdalo. Para quitarlo, selecciona Eliminar.",
    script_saved: "Script guardado.",
    script_save_failed: "No se pudo guardar el script. Inténtalo de nuevo.",
    script_changed: "Este script se modificó en otro lugar. Para reemplazar esa versión por la tuya, guarda de nuevo.",
    script_changed_elsewhere: "Este script se modificó en otro lugar. Inténtalo de nuevo.",
    script_too_many_saves: "Has guardado demasiadas veces. Espera un minuto e inténtalo de nuevo.",
    script_folder_failed: "No se pudo crear la carpeta «{{name}}». Inténtalo de nuevo.",
    script_deleted: "Script eliminado.",
    script_delete_failed: "No se pudo eliminar el script. Inténtalo de nuevo.",
    script_delete_title: "¿Eliminar el script?",
    script_delete_message: "Este script dejará de filtrar el correo nuevo. No puedes deshacer esta acción.",
    script_import_failed: "No se pudo leer este archivo. Elige un archivo de texto que contenga un script Sieve.",
    script_replace_title: "¿Reemplazar el script?",
    script_replace_message: "El archivo importado reemplaza el texto del editor.",
    script_replace_confirm: "Reemplazar",
    script_skipped_title: "Algunas reglas no se pueden exportar",
    script_skipped_message: "Estas reglas no estarán en el archivo. Todas las demás se incluyen.",
    script_skipped_all: "Ninguna de tus reglas se puede exportar como Sieve.",
    script_skipped_off: "{{name}} (desactivada)",
    script_skipped_unsupported: "{{name}} (sin equivalente en Sieve)",
    script_folder_suggestion: "¿Querías decir «{{name}}»?",
    script_problem_too_large: "El script es demasiado grande. El límite es de 32 KB.",
    script_problem_character: "Esta línea contiene un carácter no permitido.",
    script_problem_unexpected: "El texto de esta línea no es válido aquí.",
    script_problem_unclosed_text: "Falta una comilla de cierre o un punto.",
    script_problem_unclosed_comment: "Hay un comentario sin cerrar.",
    script_problem_semicolon: "Falta un punto y coma.",
    script_problem_unclosed_block: "Falta una llave de cierre.",
    script_problem_nesting: "Las condiciones tienen demasiados niveles.",
    script_problem_text_length: "El texto es demasiado largo.",
    script_problem_list_length: "La lista tiene demasiadas entradas.",
    script_problem_number: "El número no es válido.",
    script_problem_require_first: "Mueve «require» al principio del script.",
    script_problem_extension: "La extensión «{{name}}» no es compatible.",
    script_problem_not_required: "Para usar esto, agrega «{{name}}» a «require» al principio del script.",
    script_problem_command: "El comando «{{name}}» no es compatible.",
    script_problem_test: "La prueba «{{name}}» no es compatible.",
    script_problem_option: "La opción «{{name}}» no es compatible.",
    script_problem_arguments: "«{{name}}» no está escrito correctamente.",
    script_problem_comparison: "La comparación «{{name}}» no es compatible.",
    script_problem_header_name: "El nombre de encabezado «{{name}}» no es válido.",
    script_problem_address_header: "El encabezado «{{name}}» no se puede usar con «address».",
    script_problem_flag: "La marca «{{name}}» no es compatible.",
    script_problem_wildcards: "El patrón tiene demasiados comodines.",
    script_problem_folder_missing: "La carpeta «{{name}}» no existe.",
    script_problem_folder_ambiguous: "Más de una carpeta coincide con «{{name}}». Cambia el nombre de una de ellas.",
    script_problem_folder_label: "«{{name}}» es una etiqueta. Los scripts solo pueden mover correo a carpetas.",
    script_problem_folder_closed: "Los scripts no pueden mover correo a «{{name}}».",
    script_problem_two_folders: "El mismo mensaje puede ir a dos lugares. Agrega «stop;» después del primero.",
    script_problem_discards_all: "Este script descarta todo el correo. Agrega una condición antes de «discard».",
    script_problem_complex: "El script es demasiado complejo. Acórtalo o usa menos condiciones.",
    script_problem_rule_count: "El script tiene demasiadas acciones. Acórtalo.",
  },
  badges: {
    active_badge: "Insignia activa",
    claim_failed: "No se pudo guardar esta insignia. Inténtalo de nuevo.",
    description: "Detalles personales que has coleccionado.",
    empty_state: "Aún no has encontrado ninguna insignia.",
    granted_at: "Obtenida el {date}",
    none: "Ninguna",
    not_earned: "Aún no obtenida",
    show_in_signature: "Mostrar en la firma",
    show_in_signature_description:
      "Incluye tu insignia activa en las firmas de correos salientes.",
    show_on_profile: "Mostrar en el perfil",
    show_on_profile_description:
      "Muestra tu insignia activa a otros usuarios de Aster.",
    title: "Insignias",
  },
  secure_view: {
    preview: "Vista previa",
    preview_attachment: "Vista previa de {{name}}",
    download_attachment: "Descargar {{name}}",
    text_preview_truncated:
      "Esta vista previa muestra el primer MB. Descarga el archivo para verlo completo.",
    media_unsupported:
      "Tu navegador no puede reproducir este archivo. Descárgalo para abrirlo.",
    expires_on: "Caduca el {{date}}",
    powered_by_prefix: "Enviado de forma segura mediante",
    title: "Mensaje seguro",
    from: "De",
    expires: "Caduca",
    expired: "Este mensaje seguro ha caducado y ya no está disponible.",
    password_prompt:
      "Este mensaje está protegido. Introduce la contraseña para verlo.",
    password_label: "Contraseña",
    view_button: "Ver mensaje",
    unlocking: "Desbloqueando...",
    wrong_password: "Contraseña incorrecta. Inténtalo de nuevo.",
    locked: "Demasiados intentos. Inténtalo de nuevo más tarde.",
    decrypt_failed: "No se pudo descifrar este mensaje.",
    loading: "Cargando...",
    not_found: "No se pudo encontrar este mensaje seguro.",
    attachments: "Adjuntos",
    download: "Descargar",
    deleted: "Este mensaje seguro ha sido eliminado y ya no está disponible.",
    reply_label: "Enviar una respuesta",
    reply_placeholder: "Escribe tu respuesta...",
    reply_button: "Enviar respuesta",
    reply_sending: "Enviando...",
    reply_sent: "Tu respuesta ha sido enviada.",
    reply_failed: "No se pudo enviar tu respuesta. Inténtalo de nuevo.",
    reply_not_encrypted_notice:
      "Esta respuesta no está cifrada de extremo a extremo. No incluyas contraseñas ni otra información privada.",
    reply_limit_reached: "Este mensaje ha alcanzado su límite de respuestas.",
    delete_button: "Eliminar mensaje",
    delete_confirm_prompt:
      "¿Eliminar este mensaje? Esta acción no se puede deshacer.",
    delete_confirm_yes: "Eliminar",
    delete_confirm_no: "Cancelar",
    delete_failed: "No se pudo eliminar este mensaje. Inténtalo de nuevo.",
  },
  compose: {},
  shared_mailboxes: {
    tab_label: "Buzones compartidos",
    create: "Crear",
    created: "Buzón compartido creado",
    create_failed: "No se pudo crear el buzón compartido. Inténtalo de nuevo.",
    create_hint:
      "{{count}}/{{max}} buzones compartidos. Todos con acceso leen y envían desde la misma dirección.",
    limit_reached: "Tu plan permite hasta {{max}} buzones compartidos.",
    address_placeholder: "familia",
    empty_title: "Aún no hay buzones compartidos",
    empty_desc:
      "Crea una dirección como familia@{{domain}} que toda tu familia pueda leer y usar, sin contraseña adicional.",
    frozen: "Congelado",
    rotation_needed: "Actualizar acceso",
    rotation_explainer:
      "Alguien perdió el acceso a este buzón. Renueva sus claves para que los miembros eliminados ya no puedan abrir correo nuevo.",
    rotate: "Renovar claves",
    rotated: "Claves del buzón renovadas",
    rotate_conflict:
      "La lista de miembros cambió mientras renovabas las claves. Aster actualizó la lista. Vuelve a intentar renovar las claves.",
    grant_revoked_open_mailbox:
      "Acceso eliminado. Para terminar de renovar las claves, abre el buzón.",
    rotated_open_mailbox:
      "Contraseña del buzón renovada. Para terminar de renovar las claves, abre el buzón.",
    revoke_rotation_pending:
      "Acceso eliminado, pero no se pudieron renovar las claves. Para terminar, toca Renovar claves. El miembro conserva el acceso hasta que lo hagas.",
    created_grant_pending:
      "Buzón creado, pero Aster no pudo configurar tu acceso. Para usarlo, abre la fila del buzón y date acceso.",
    load_failed_retry:
      "No se pudieron cargar los buzones compartidos. Toca para volver a intentarlo.",
    open: "Abrir",
    grant_added: "Acceso concedido",
    grant_revoked: "Acceso eliminado",
    has_access: "Tiene acceso",
    give_access: "Dar acceso",
    always_has_access: "Propietario",
    members_heading: "Quién puede usar este buzón",
    storage_line: "{{used}} de {{total}} usados",
    deleted: "Buzón compartido eliminado",
    delete_confirm_button: "Eliminar buzón",
    delete_confirm_message:
      "¿Eliminar {{address}}? La dirección dejará de recibir correo y no podrá registrarse de nuevo.",
    delete_confirm_title: "Eliminar buzón compartido",
    access_unavailable: "Este buzón compartido ya no está disponible",
    member_key_untrusted:
      "La clave de cifrado de un miembro cambió o no se pudo comprobar, así que su acceso no se actualizó. Para continuar, confirma la nueva clave con esa persona por otro medio, elige Confiar en la nueva clave en una conversación con ella y vuelve a intentarlo.",
    member_key_unconfirmed:
      "Este dispositivo no ha confirmado la clave de cifrado de un miembro, así que su acceso no se actualizó. Para continuar, inténtalo de nuevo, compara la huella con esa persona por otro medio y luego elige Confiar en la clave.",
    granter_key_unconfirmed:
      "Este buzón compartido no se abrió porque la clave de cifrado del miembro que lo compartió cambió antes de poder comprobarla. Vuelve a intentarlo y compara la nueva huella digital con esa persona por otro medio antes de aceptar.",
    granter_prompt_title: "¿Aceptar un buzón compartido?",
    granter_prompt_message:
      "{{granter}} compartió {{mailbox}} contigo. Acepta solo si esperas este buzón de esta persona.",
    granter_prompt_fingerprint:
      "Huella digital de la clave de cifrado de {{granter}}",
    granter_prompt_scope:
      "Antes de aceptar, compara esta huella digital con la persona por otro medio, por ejemplo en persona o por teléfono. Al aceptar, esta clave puede abrir en este dispositivo los buzones que esta persona comparta contigo. No cambia cómo se cifra tu correo para esa persona.",
    granter_prompt_accept: "Aceptar",
    granter_prompt_decline: "Rechazar",
    granter_declined:
      "El buzón compartido sigue cerrado. Puedes abrirlo más tarde desde Ajustes.",
    shared_by: "Compartido por {{email}}",
    awaiting_confirmation: "Revisión pendiente",
    granter_changed_title: "La clave de cifrado cambió",
    granter_changed_message:
      "La clave de cifrado de {{granter}}, que compartió {{mailbox}} contigo, cambió desde que la aceptaste. Esto ocurre cuando se restablece la cuenta, pero también puede significar que otra persona intenta abrir este buzón. Acepta la nueva clave solo después de confirmarla con esa persona por otro medio.",
    granter_previous_fingerprint: "Huella anterior",
    granter_new_fingerprint: "Nueva huella",
    granter_changed_accept: "Aceptar nueva clave",
    granter_address_warning:
      "Esta dirección contiene caracteres ocultos o poco habituales. No se muestran aquí, así que revisa bien la dirección antes de aceptar.",
    granter_access_unverified:
      "No se pudo verificar este buzón compartido en este dispositivo, así que sigue cerrado. Vuelve a intentarlo más tarde o pide al miembro que lo compartió que lo comparta de nuevo.",
    access_unverified_tag: "Sin verificar",
    unknown_member_access:
      "Alguien que no es miembro activo de tu plan familiar tiene acceso a este buzón, así que sus claves no se renovaron. Contacta con el soporte de Aster.",
    renew_confirm_message:
      "Tú y las personas que aparecen aquí reciben las nuevas claves de {{address}}. Para excluir a alguien, cancela y quítale antes el acceso.",
  },
  found_us: {
    banner_message:
      "¿Cómo conociste Aster Mail? Es una sola pregunta y es opcional.",
    banner_answer: "Responder",
    banner_dismiss: "Descartar",
    remind_later: "Recordármelo la próxima semana",
    dont_ask: "No volver a preguntar",
    modal_title: "¿Cómo conociste Aster Mail?",
    modal_subtitle:
      "Elige la opción que mejor encaje. Saber qué te trajo aquí ayuda a un equipo pequeño a llegar a más personas que se preocupan por la privacidad.",
    source_reddit: "Reddit",
    source_youtube: "Un video o creador de YouTube",
    source_friend: "Un amigo, familiar o compañero de trabajo",
    source_invite_link: "Un enlace de invitación que alguien te envió",
    source_search_engine: "Una búsqueda en internet",
    source_comparison_site: "Un sitio que compara servicios de correo",
    source_privacy_directory: "Una guía o directorio de privacidad",
    source_article: "Un artículo, blog o boletín",
    source_app_store: "Google Play, App Store o F-Droid",
    source_github: "GitHub",
    source_social_media: "Mastodon, Bluesky, X u otra red social",
    source_short_video: "Un video corto en TikTok o Instagram",
    source_forum: "Un foro, servidor de Discord o chat de grupo",
    source_ai_assistant: "Un asistente de IA o chatbot",
    source_other: "En otro lugar",
    other_label: "¿Dónde conociste Aster Mail?",
    other_placeholder: "Por ejemplo, un pódcast",
    char_count: "{{used}} de {{max}}",
    pick_one_error:
      "Elige una opción para enviar tu respuesta, o selecciona Omitir.",
    other_required_error: "Cuéntanos dónde lo conociste, o elige otra opción.",
    privacy_note:
      "Tu respuesta se guarda por separado, sin vínculo con tu cuenta ni con tu dirección, así que no se puede relacionar contigo.",
    skip: "Omitir",
    send: "Enviar",
    thanks: "Gracias por contárnoslo.",
    send_failed:
      "No se pudo enviar tu respuesta. Inténtalo de nuevo en un momento.",
  },
  review_prompt: {
    banner_message:
      "Puedes valorar Aster Mail en Trustpilot. Las opiniones son públicas y solo verás este aviso una vez.",
    banner_open: "Abrir Trustpilot",
    banner_dismiss: "No, gracias",
    opens_in_new_tab: "Abre Trustpilot en una pestaña nueva",
  },
  survey: {
    banner_message:
      "Responde a una encuesta única para ayudar a mejorar Aster. Tarda alrededor de un minuto, y tus respuestas se mantienen privadas y nunca se comparten.",
    banner_take: "Responder encuesta",
    banner_dismiss: "Descartar",
    remind_tomorrow: "Recuérdamelo mañana",
    dismiss_forever: "No volver a preguntar",
    modal_title: "Encuesta de Aster Mail",
    modal_subtitle:
      "Solo una vez, alrededor de un minuto. Las preguntas abiertas son opcionales.",
    q_source: "¿Dónde escuchaste por primera vez sobre Aster Mail?",
    source_reddit: "Reddit",
    source_youtube: "YouTube o un creador de contenido",
    source_tiktok_instagram: "TikTok o Instagram",
    source_friend: "Un amigo o el boca a boca",
    source_twitter: "X / Twitter",
    source_privacy_directory:
      "Un directorio de privacidad (Privacy Guides, PRISM Break, awesome-privacy)",
    source_search_engine: "Motor de búsqueda",
    q_signup_reason: "¿Qué buscabas principalmente al registrarte?",
    signup_e2ee: "Cifrado de extremo a extremo",
    signup_leave_big_tech: "Dejar las Big Tech",
    signup_open_source: "Código abierto",
    signup_specific_feature: "Una función específica",
    signup_price: "Precio",
    signup_curiosity: "Curiosidad",
    q_stood_out: "¿Qué destacó más de Aster frente a otras opciones?",
    stood_openpgp: "OpenPGP estándar, las claves funcionan en cualquier lugar",
    stood_post_quantum: "Cifrado poscuántico",
    stood_open_source: "Código abierto (AGPL)",
    stood_germany: "Alojado en Alemania",
    stood_price: "Precio",
    stood_ui: "La interfaz / personalización",
    q_upgrade_blocker: "¿Qué te impide pasar a un plan de pago?",
    q_upgrade_trigger: "¿Qué te llevó finalmente a contratar un plan de pago?",
    trigger_storage: "Me quedé sin almacenamiento",
    trigger_feature: "Quería una función específica",
    trigger_support_mission: "Apoyar la misión / el proyecto",
    trigger_switched_fully: "Cambié por completo desde otro proveedor",
    q_plan_reason: "¿Por qué elegiste el plan {{plan}}?",
    q_cancel_reason: "¿Qué te haría cancelar tu plan?",
    q_hesitation: "¿Cuál fue tu mayor duda antes de comprar un plan?",
    hesitation_price: "El precio",
    hesitation_trust: "No estaba seguro de poder confiar todavía",
    hesitation_missing_feature: "Una función que faltaba",
    hesitation_longevity: "Dudaba si Aster seguiría existiendo",
    hesitation_none: "Ninguna duda real",
    option_other: "Otro",
    other_placeholder: "Cuéntanos más",
    open_placeholder: "Tu respuesta",
    optional_label: "opcional",
    required_error: "Responde a esta pregunta.",
    submit: "Enviar",
    submit_failed: "No se pudo enviar la encuesta. Inténtalo de nuevo.",
    submitted_thanks:
      "Gracias. Tus comentarios ayudan a mejorar Aster Mail, y leemos cada respuesta.",
  },
  calendar: {
    change_not_saved: "Este cambio no se guardó.",
    panel_open_calendar: "Abrir Calendario",
    panel_load_failed: "No se pudo cargar tu calendario.",
    panel_try_again: "Reintentar",
    panel_signed_out: "Para ver tu calendario, inicia sesión.",
    panel_keys_loading:
      "Tu calendario aparece cuando tu cuenta termina de desbloquearse.",
    panel_locked: "Para ver tu calendario, desbloquea Aster Mail.",
    panel_no_calendars:
      "Todavía no tienes calendarios. Para crear uno, abre Aster Calendar.",
    panel_no_calendars_title: "Todavía no hay calendarios",
    panel_no_calendars_hint:
      "Para ver tu agenda aquí, crea un calendario en Aster Calendar.",
    panel_unavailable: "Aster Calendar no está disponible en este momento.",
    panel_refresh_failed:
      "No se pudo actualizar tu calendario. Estás viendo eventos guardados.",
    panel_up_next: "A continuación",
    panel_up_next_now: "Ahora",
    panel_up_next_in_minutes: "En {count} min",
    panel_up_next_empty: "No hay eventos en los próximos 7 días",
    panel_no_events: "No hay eventos",
    panel_previous_month: "Mes anterior",
    panel_next_month: "Mes siguiente",
    panel_open_event: "Abrir en Calendario",
    panel_previous_day: "Día anterior",
    panel_next_day: "Día siguiente",
    panel_show_month: "Mostrar mes",
    panel_hide_month: "Ocultar mes",
    panel_empty_day:
      "No hay nada programado. Para añadir un evento, haz clic en una hora.",
    panel_upcoming: "Próximamente",
    birthday_title: "Cumpleaños de {{name}}",
    panel_save_failed: "No se pudo guardar el evento. Inténtalo de nuevo.",
    panel_show_less: "Mostrar menos",
    panel_timeline_hint:
      "Cronología del día. Para añadir un evento, haz clic en una hora o arrastra sobre ella.",
    invite_yes: "Sí",
    invite_maybe: "Quizás",
    invite_no: "No",
    invite_status_going: "Vas a asistir",
    invite_status_maybe: "Quizás asistas",
    invite_status_declined: "No vas a asistir",
    invite_change_response: "Cambiar",
    invite_added_toast: "Se añadió a tu calendario",
    invite_declined_toast: "Rechazaste esta invitación",
    invite_save_failed: "No se pudo guardar en tu calendario",
    invite_saved_locally: "Se guardó en tu calendario cifrado",
    calendar: "Calendario",
    month: "Mes",
    week: "Semana",
    day: "Día",
    agenda: "Agenda",
    today: "Hoy",
    previous_period: "Anterior",
    next_period: "Siguiente",
    search_events: "Buscar eventos",
    only_you_can_read_calendar:
      "Solo tú puedes leer tu calendario. Los eventos se cifran en tu dispositivo antes de salir de él.",
    all_day: "Todo el día",
    more_events: "+{{count}} más",
    no_upcoming_events: "Sin eventos",
    no_upcoming_events_hint: "Los eventos que crees aparecerán aquí.",
    new_event: "Nuevo evento",
    edit_event: "Editar evento",
    delete_event: "Eliminar evento",
    delete_event_confirmation:
      "¿Eliminar «{{title}}»? Esta acción no se puede deshacer.",
    event_title: "Título",
    event_title_placeholder: "Añade un título",
    starts: "Empieza",
    ends: "Termina",
    location: "Ubicación",
    location_placeholder: "Añade una ubicación",
    description: "Descripción",
    description_placeholder: "Añade notas",
    reminder: "Recordatorio",
    reminder_none: "Sin recordatorio",
    reminder_at_start: "A la hora de inicio",
    reminder_minutes_before: "{{count}} minutos antes",
    title_required: "Añade un título para este evento",
    invalid_dates: "Introduce una hora de inicio y de fin válidas",
    end_before_start: "La hora de fin es anterior a la de inicio",
    weekday_sun: "Dom",
    weekday_mon: "Lun",
    weekday_tue: "Mar",
    weekday_wed: "Mié",
    weekday_thu: "Jue",
    weekday_fri: "Vie",
    weekday_sat: "Sáb",
    calendar_navigation: "Navegación del calendario",
    aster_calendar: "Aster Calendario",
    back_to_mail: "Volver a Mail",
    my_calendars: "Mis calendarios",
    attendee_accepted: "Asiste",
    attendee_declined: "Rechazado",
    attendee_pending: "Sin responder",
    attendee_tentative: "Quizás",
    invite_body_canceled: "{{organizer}} canceló {{title}}.",
    invite_body_footer:
      "Para responder desde otra app de calendario, abre el archivo invite.ics adjunto.",
    invite_body_intro: "{{organizer}} te invita a {{title}}.",
    invite_body_organizer: "Organizador: {{organizer}}",
    invite_body_reply: "{{name}} respondió {{response}} a {{title}}.",
    invite_body_updated: "{{organizer}} actualizó {{title}}.",
    invite_body_when: "Cuándo: {{when}}",
    invite_body_where: "Dónde: {{where}}",
    invite_canceled_subject: "Cancelado: {{title}} @ {{range}}",
    invite_card_add: "Añadir al calendario",
    invite_card_cancel: "Evento cancelado",
    invite_card_canceled_chip: "Cancelado",
    invite_card_guests: "Invitados",
    invite_card_in_calendar: "En tu calendario",
    invite_card_loading: "Leyendo la invitación...",
    invite_card_organizer_label: "Organizador: {{name}}",
    invite_card_organizer_self: "Tú organizas este evento.",
    invite_card_remove_canceled: "Quitar evento cancelado",
    invite_card_removed_toast: "Evento quitado de tu calendario.",
    invite_card_reply: "Respuesta a tu invitación",
    invite_card_reply_no_event: "Este evento no está en tu calendario.",
    invite_card_reply_recorded: "Esta respuesta ya figura en tu evento.",
    invite_card_reply_unchanged: "Esta respuesta no cambió tu evento.",
    invite_card_reply_unmatched:
      "Esta respuesta no es de un invitado de este evento, así que tu evento no cambió.",
    invite_card_request: "Invitación",
    invite_card_unverified_sender:
      "Aster no puede confirmar que esta invitación proceda de {{email}}. Antes de añadirla a tu calendario o abrir sus enlaces, asegúrate de que confías en el remitente.",
    invite_card_update: "Invitación actualizada",
    invite_card_update_unmatched:
      "Este mensaje no es del organizador de este evento, así que tu evento no cambió.",
    invite_card_you: "Tú",
    invite_card_reply_sent: "Tu respuesta se envió al organizador.",
    invite_reply_subject: "{{response}}: {{title}} @ {{range}}",
    invite_subject: "Invitación: {{title}} @ {{range}}",
    invite_updated_subject: "Invitación actualizada: {{title}} @ {{range}}",
    invite_your_response: "Tu respuesta",
    untitled_event: "(Sin título)",
    invite_card_join: "Unirse a la reunión",
    invite_card_calendar_failed:
      "Tu respuesta se envió, pero Aster no pudo añadir este evento a tu calendario.",
    invite_card_reply_send_failed:
      "No se pudo enviar tu respuesta. Inténtalo de nuevo.",
    invite_card_reply_address_unavailable:
      "Aster no envió tu respuesta porque la dirección que recibió esta invitación no puede enviar correo. Para responder, vuelve a activar esa dirección.",
    invite_card_organizer_mismatch:
      "{{sender}} envió esta invitación, pero indica a {{organizer}} como organizador. Si no lo esperabas, consulta con el organizador antes de responder.",
    invite_card_reply_confirm:
      "Tu respuesta se enviará a {{organizer}}, no al remitente, {{sender}}. Envíala solo si confías en este organizador.",
    invite_card_reply_from: "Respondes desde {{address}}.",
    invite_card_reply_from_confirm:
      "Aster no puede saber cuál de tus direcciones recibió esta invitación. {{organizer}} verá que tu respuesta llega desde {{address}}.",
    invite_card_reply_confirm_send: "Enviar respuesta",
  },
  settings_search: {
    two_factor: "2FA",
    account_recovery: "Recuperación de la cuenta",
    actions: "Acciones",
    active_sessions: "Sesiones activas",
    add_ons: "Complementos",
    advanced: "Avanzado",
    allowlist: "Lista de permitidos",
    animations: "Animaciones",
    app_lock: "Bloqueo de la app",
    auto_archive: "Archivado automático",
    auto_forward: "Reenvío automático",
    auto_label: "Etiqueta automática",
    auto_clean: "Limpieza automática",
    auto_logout: "Cierre de sesión automático",
    auto_update: "Actualización automática",
    badge: "Distintivo",
    badge_count: "Recuento del distintivo",
    block: "Bloquear",
    bug_report: "Informe de error",
    build_info: "Información de la versión",
    changelog: "Novedades",
    checkup: "Revisión",
    children: "Menores",
    code: "Código",
    composing_and_replies: "Redacción y respuestas",
    configuration: "Configuración",
    confirmations: "Confirmaciones",
    connect_apple_mail: "Conectar Apple Mail",
    contact_support: "Contactar con soporte",
    content_protection: "Protección del contenido",
    control: "Control",
    create: "Crear",
    create_ghost_alias: "Crear un alias fantasma",
    credits: "Créditos",
    crypto: "Cripto",
    custom: "Personalizado",
    custom_domain: "Dominio propio",
    dns_records: "Registros DNS",
    danger_zone: "Zona de riesgo",
    dark_mode: "Modo oscuro",
    desktop: "Escritorio",
    device: "Dispositivo",
    directories: "Directorios",
    display: "Pantalla",
    domains: "Dominios",
    download: "Descargar",
    duration: "Duración",
    duress_pin: "PIN de coacción",
    edit: "Editar",
    email: "Correo",
    email_forwarding: "Reenvío de correo",
    email_summary: "Resumen por correo",
    events: "Eventos",
    export: "Exportar",
    external_accounts: "Cuentas externas",
    features: "Funciones",
    format: "Formato",
    forward: "Reenviar",
    generate: "Generar",
    ghost_aliases: "Alias fantasma",
    gmail: "Gmail",
    hardware_keys: "Llaves de seguridad",
    imap: "IMAP",
    invite: "Invitar",
    invoices: "Facturas",
    key_rotation: "Rotación de claves",
    keyboard: "Teclado",
    keyboard_shortcuts: "Atajos de teclado",
    keys: "Claves",
    language: "Idioma",
    language_and_format: "Idioma y formato",
    layout: "Diseño",
    links: "Enlaces",
    logs: "Registros",
    manage: "Gestionar",
    members: "Miembros",
    motion_and_layout: "Movimiento y diseño",
    navigation_panel: "Panel de navegación",
    notification_sound: "Sonido de las notificaciones",
    outlook: "Outlook",
    passkeys: "Claves de acceso",
    password: "Contraseña",
    password_protected_folders: "Carpetas protegidas con contraseña",
    payment: "Pago",
    payment_method: "Método de pago",
    performance: "Rendimiento",
    plan: "Plan",
    position: "Posición",
    profile: "Perfil",
    proton: "Proton",
    push: "Push",
    quiet_hours: "Horas de silencio",
    reading: "Lectura",
    reading_and_conversations: "Lectura y conversaciones",
    reading_pane: "Panel de lectura",
    recovery: "Recuperación",
    referral_code: "Código de invitación",
    rename_hardware_key: "Renombrar la llave de seguridad",
    revoke_smtp_token: "Revocar el token SMTP",
    revoke_device: "Revocar el dispositivo",
    smtp_settings: "Ajustes de SMTP",
    security: "Seguridad",
    sending: "Envío",
    session: "Sesión",
    sessions: "Sesiones",
    settings: "Ajustes",
    setup: "Configuración inicial",
    sound: "Sonido",
    spam: "Spam",
    stats: "Estadísticas",
    storage: "Almacenamiento",
    storage_add_on: "Complemento de almacenamiento",
    subscriptions: "Suscripciones",
    support: "Soporte",
    swipe: "Deslizar",
    test: "Prueba",
    text: "Texto",
    theme: "Tema",
    threading: "Conversaciones",
    tokens: "Tokens",
    tracking_protection: "Protección frente al rastreo",
    translation: "Traducción",
    undo_send: "Deshacer el envío",
    vacation_reply: "Respuesta de vacaciones",
    vanguard: "Vanguard",
    vision: "Visión",
  },
  guard: {
    step_up_title: "Confirma que eres tú",
    step_up_description:
      "Para cambiar los ajustes de Guard, introduce tu contraseña.",
    step_up_confirm: "Continuar",
    step_up_use_passkey: "Usar una llave de acceso",
    sign_in_waiting_title: "Aprueba este inicio de sesión",
    sign_in_waiting_description:
      "Abre Aster Mail en un dispositivo que ya tenga la sesión iniciada y aprueba esta solicitud.",
    sign_in_number_label: "Tu número",
    sign_in_match_number:
      "Abre Aster Mail en tu teléfono o en otro dispositivo aprobado e introduce este número.",
    sign_in_starting: "Iniciando la solicitud…",
    sign_in_completing:
      "Tu inicio de sesión está aprobado y Aster te está conectando…",
    sign_in_paused:
      "Hubo demasiados intentos, así que la solicitud está en pausa. Continuará en un momento.",
    sign_in_denied: "Este inicio de sesión se rechazó en tu otro dispositivo.",
    sign_in_expired:
      "Vuelve a iniciar sesión para enviar una nueva solicitud a tus dispositivos.",
    sign_in_error:
      "Aster no pudo completar esta solicitud. Para volver a intentarlo, inicia sesión de nuevo.",
    sign_in_denied_title: "Inicio de sesión denegado",
    sign_in_expired_title: "La solicitud caducó",
    sign_in_error_title: "No se completó el inicio de sesión",
    sign_in_use_code: "Usar un código de Guard",
    sign_in_code_label: "Código de Guard",
    sign_in_code_hint:
      "En tu otro dispositivo, abre Ajustes > Guard para ver un código de 5 caracteres.",
    sign_in_code_submit: "Continuar",
    sign_in_code_wrong:
      "Ese código no ha funcionado. Revisa tu otro dispositivo e inténtalo de nuevo.",
    sign_in_use_rescue: "Usar tu código de rescate",
    sign_in_rescue_label: "Código de rescate",
    sign_in_rescue_hint:
      "Introduce tu código de rescate completo, con los cinco grupos juntos. Tu cuenta se abre tras una espera de 72 horas, y tus dispositivos pueden detenerlo.",
    sign_in_rescue_submit: "Iniciar rescate",
    sign_in_rescue_invalid:
      "Ese código de rescate no ha funcionado. Revísalo e inténtalo de nuevo.",
    sign_in_rescue_incomplete:
      "Eso es solo una parte de tu código de rescate. Es un único código de 25 caracteres, así que introduce los cinco grupos juntos.",
    sign_in_rescue_not_allowed:
      "No se puede iniciar un rescate desde este inicio de sesión. Vuelve, inicia sesión con tu contraseña e inténtalo de nuevo.",
    sign_in_rescue_paused:
      "Demasiados intentos. Espera 15 minutos y vuelve a introducir tu código de rescate.",
    sign_in_rescue_in_progress:
      "Ya hay un rescate en curso para esta cuenta. Revisa tu correo para saber cuándo termina.",
    sign_in_rescue_failed:
      "No se ha podido iniciar el rescate. Comprueba tu conexión e inténtalo de nuevo.",
    sign_in_rescue_only:
      "Ninguno de tus dispositivos puede aprobar este inicio de sesión, así que introduce tu código de rescate para volver a entrar.",
    sign_in_code_or_rescue:
      "Ninguno de tus dispositivos puede aprobar este inicio de sesión. Introduce un código de Aster Guard de uno de tus dispositivos o usa tu código de rescate.",
    sign_in_no_approver_title: "Confirma que eres tú",
    setup_on_phone:
      "Para activar Aster Guard, abre la app Aster Mail en tu teléfono y ve a Ajustes > Aster Guard. Tu teléfono aprobará entonces los nuevos inicios de sesión.",
    setup_on_phone_done: "OK",
    error_setup_on_phone:
      "Para activar Aster Guard, abre la app Aster Mail en tu teléfono y ve a Ajustes > Aster Guard. No puedes activarlo aquí.",
    error_phone_device_required:
      "Para activar este ajuste, primero añade tu teléfono a Aster Guard en la app Aster Mail.",
    error_no_approver:
      "Ninguno de tus dispositivos de Aster Guard puede aprobar esto. Cierra sesión, vuelve a iniciarla y usa tu código de rescate.",
    sign_in_no_method:
      "Ningún dispositivo puede aprobar este inicio de sesión y tu cuenta no tiene código de rescate. Para volver a entrar, restablece tu contraseña con tu clave de recuperación.",
    sign_in_on_hold:
      "El inicio de sesión está en pausa en esta cuenta porque varias solicitudes no recibieron respuesta. Vuelve a intentarlo en aproximadamente una hora.",
    sign_in_rescue_started:
      "Rescate iniciado. Podrás iniciar sesión después del {{date}}. Hasta entonces, cualquiera de tus dispositivos con sesión iniciada puede detenerlo.",
    sign_in_back: "Volver al inicio de sesión",
    link_device_needs_approver:
      "Guard está activado en esta cuenta, así que un dispositivo con Guard debe aprobar los dispositivos nuevos. Abre Aster en un dispositivo que configuraste con Guard e inténtalo de nuevo.",
    link_device_keys_changed:
      "Las claves del dispositivo cambiaron durante la vinculación. Empieza de nuevo con un código nuevo.",
    link_device_replace_old:
      "Este dispositivo ya está vinculado a tu cuenta con claves anteriores. Para volver a vincularlo, revoca primero el vínculo anterior.",
    link_device_replace_button: "Revocar el vínculo anterior y continuar",
    link_device_replace_failed:
      "No se pudo revocar el vínculo anterior. Revócalo en Ajustes > Seguridad > Dispositivos de confianza y vuelve a intentarlo.",
    link_device_replace_held:
      "Aster Guard retiene la eliminación del vínculo anterior para proteger tu cuenta. Cuando termine la retención, vuelve a vincular este dispositivo.",
    link_device_not_allowed:
      "Este dispositivo ya está vinculado a tu cuenta con claves anteriores. Revócalo en Ajustes > Seguridad > Dispositivos de confianza y vuelve a vincularlo.",
    mail_app_activates_at:
      "Tu cuenta aprobó este dispositivo. Se activará el {{date}} e iniciará sesión entonces. Mantén Aster abierto.",
    mail_app_activation_title: "Esperando a que este dispositivo se active",
    approve_title: "¿Eres tú quien inicia sesión?",
    approve_description:
      "Un dispositivo nuevo intenta iniciar sesión en tu cuenta. Apruébalo solo si tú iniciaste esta sesión.",
    approve_device_label: "Dispositivo",
    approve_location_label: "Ubicación",
    approve_time_label: "Hora",
    approve_device: "{{browser}} en {{os}}",
    approve_unknown_device: "Dispositivo desconocido",
    approve_device_named: "Nombre: «{{name}}»",
    approve_number_label:
      "Introduce el número que aparece en el dispositivo nuevo",
    approve_confirm: "Aprobar",
    approve_deny: "Rechazar",
    approve_wrong_number:
      "Ese número no coincide. Revisa el dispositivo nuevo e inténtalo de nuevo.",
    approve_request_ended:
      "Esta solicitud de inicio de sesión terminó. Para iniciar sesión, empieza de nuevo en el dispositivo nuevo.",
    approve_number_rejected:
      "Ese número no coincide, así que Guard rechazó este inicio de sesión. Para iniciar sesión, empieza de nuevo en el dispositivo nuevo.",
    approve_unlock_first:
      "Para aprobar, desbloquea primero Aster en este dispositivo.",
    approve_keys_changed:
      "Las claves del dispositivo nuevo cambiaron, así que Aster no puede aprobarlo. Inicia sesión de nuevo en ese dispositivo.",
    approve_error: "Aster no pudo enviar tu respuesta. Inténtalo de nuevo.",
    approve_approved: "Dispositivo nuevo aprobado",
    approve_denied: "Inicio de sesión rechazado",
    push_sign_in:
      "Un dispositivo nuevo quiere iniciar sesión en tu cuenta. Abre Aster Mail para revisarlo.",
    push_activity:
      "Tu cuenta tiene actividad nueva de Aster Guard. Abre Aster Mail para revisarla.",
    push_ended: "Una solicitud de inicio de sesión en tu cuenta terminó.",
    switch_account_title: "Solicitud de inicio de sesión para otra cuenta",
    switch_account_message:
      "Hay una solicitud de inicio de sesión pendiente para {{email}}. Cambia a esa cuenta para revisarla.",
    switch_account_confirm: "Cambiar de cuenta",
    link_device_step_up_failed:
      "Aster Guard no pudo confirmar tu identidad para esta aprobación. Inténtalo de nuevo.",
    code_title: "Código de Guard",
    code_description:
      "Si un dispositivo nuevo pide un código de Guard, escribe este código en ese dispositivo. Cambia cada 30 segundos.",
    code_copy: "Copiar",
    code_copied: "Código de Guard copiado",
    code_unavailable:
      "Este dispositivo no tiene un código de Guard. Para mostrar uno aquí, aprueba este dispositivo desde otro que ya tenga Aster Guard.",
    code_seconds_left: "Cambia en {{seconds}} s",
    setup_step_counter: "Paso {{step}} de 3",
    setup_choose_title: "Elige tus protecciones",
    setup_choose_description:
      "Aster Guard consulta con un dispositivo de confianza antes de que se apliquen cambios importantes en la cuenta. Puedes cambiar estos ajustes más adelante.",
    setup_new_device_approval: "Aprobar dispositivos nuevos",
    setup_new_device_approval_description:
      "Un dispositivo nuevo solo puede iniciar sesión después de que lo apruebes desde un dispositivo que ya usas.",
    setup_approve_mail_apps: "Aprobar apps de correo",
    setup_approve_mail_apps_description:
      "Las conexiones nuevas de Bridge y los tokens SMTP solo funcionan después de que los apruebes.",
    setup_hold_changes: "Retener cambios sensibles",
    setup_hold_changes_description:
      "Los cambios sensibles esperan antes de aplicarse, así que tienes tiempo para cancelar cualquier cambio que no hayas hecho tú.",
    setup_scope_forwarding: "Reenvío y reglas de correo",
    setup_scope_recovery_password: "Opciones de recuperación y contraseña",
    setup_scope_security_export:
      "Ajustes de seguridad y exportaciones de datos",
    setup_recovery_wait: "Añadir una espera a la recuperación de la cuenta",
    setup_recovery_wait_description:
      "La recuperación de la cuenta espera 72 horas, y tus dispositivos aprobados pueden detenerla.",
    setup_rescue_title: "Guarda tu código de rescate",
    setup_rescue_description:
      "Si pierdes todos tus dispositivos aprobados, puedes usar este código para desactivar Aster Guard tras una espera de 72 horas. Guárdalo en un lugar seguro, porque Aster no puede volver a mostrarlo.",
    setup_rescue_copied: "Código de rescate copiado",
    setup_rescue_file_heading: "Código de rescate de Aster Guard",
    setup_rescue_one_code:
      "Este es un único código, no cinco códigos distintos. Cuando lo uses, introduce los 25 caracteres.",
    setup_rescue_saved: "He guardado mi código de rescate en un lugar seguro",
    setup_rescue_confirm_label:
      "Para confirmar que lo guardaste, introduce los últimos 5 caracteres de tu código de rescate",
    setup_confirm_title: "Activar Aster Guard",
    setup_confirm_description:
      "Para terminar, confirma tu identidad. Este dispositivo será tu primer dispositivo aprobado.",
    setup_confirm_button: "Activar",
    setup_already_on: "Aster Guard ya está activado en esta cuenta.",
    setup_error: "No se pudo activar Aster Guard. Inténtalo de nuevo.",
    setup_wrong_credentials:
      "La contraseña o el código no son correctos. Inténtalo de nuevo.",
    setup_code_used:
      "Ese código ya se usó. Espera a que aparezca uno nuevo e inténtalo de nuevo.",
    setup_locked:
      "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
    setup_done_title: "Aster Guard está activado",
    setup_done_description:
      "Cuando inicies sesión en un dispositivo nuevo, apruébalo aquí o introduce el código de Guard que aparece abajo.",
    section_title: "Aster Guard",
    section_description:
      "Aprueba dispositivos nuevos y retén cambios sensibles desde un dispositivo de confianza.",
    section_set_up: "Configurar",
    section_off: "Desactivado",
    section_on: "Activado",
    switches_error:
      "Aster no pudo cambiar los ajustes de Guard. Inténtalo de nuevo.",
    switches_joined: "Este navegador ya puede aprobar inicios de sesión.",
    switches_paused_until:
      "Las solicitudes de aprobación están en pausa hasta {{time}} por varias solicitudes rechazadas.",
    switches_recovery_wait_pending:
      "La espera de recuperación empezará a proteger la recuperación de la cuenta cuando termine el periodo de espera.",
    switches_no_rescue_code:
      "Tu cuenta no tiene código de rescate. Sin él, no podrás volver a entrar si pierdes todos los dispositivos que aprueban.",
    switches_single_approver:
      "Solo un dispositivo puede aprobar los inicios de sesión. Si lo pierdes, necesitarás tu código de rescate para volver a entrar. Para no perder el acceso a tu cuenta, añade un segundo dispositivo que apruebe y guarda tu código de rescate en un lugar seguro.",
    rescue_row_title: "Código de rescate",
    rescue_row_body:
      "Crea un código nuevo si perdiste el tuyo o crees que otra persona lo ha visto.",
    rescue_rotate_button: "Crear código nuevo",
    rescue_rotate_title: "Crear un código de rescate nuevo",
    rescue_rotate_description:
      "Cuando tu código nuevo entre en vigor, el anterior dejará de funcionar. Guarda el código nuevo en un lugar seguro, porque Aster no puede volver a mostrarlo.",
    rescue_rotate_confirm: "Usar este código",
    rescue_rotate_applied: "Tu nuevo código de rescate está activo.",
    rescue_rotate_held:
      "Tu nuevo código de rescate entra en vigor a las {{time}}.",
    rescue_rotate_error:
      "No se pudo crear un código de rescate nuevo. Inténtalo de nuevo.",
    switches_not_an_approver:
      "Este navegador no puede aprobar inicios de sesión ni cambiar Guard. Añádelo como dispositivo de aprobación para hacer cambios aquí.",
    switches_locked_reason:
      "Solo un dispositivo de aprobación puede cambiar esto.",
    section_info_title: "Acerca de Aster Guard",
    section_info_description:
      "Aster Guard pide a un dispositivo de confianza que apruebe cada nuevo inicio de sesión y retiene los cambios de riesgo para que puedas detenerlos. Solo un dispositivo que aprueba inicios de sesión puede cambiar estos ajustes. Si los interruptores están atenuados, este navegador aún no es un dispositivo de aprobación, así que agrégalo desde un dispositivo de confianza.",
    switches_add_this_browser: "Añadir este navegador",
    switches_join_waiting:
      "En un dispositivo que ya aprueba inicios de sesión, introduce este número:",
    switches_join_failed: "No se añadió este navegador. Inténtalo de nuevo.",
    switches_turning_off_at: "Se desactiva a las {{time}}",
    devices_title: "Dispositivos de aprobación",
    devices_this_device: "Este dispositivo",
    devices_added_at: "Añadido {{time}}",
    devices_remove: "Quitar",
    devices_remove_title: "¿Quitar este dispositivo?",
    devices_remove_this_device:
      "Este dispositivo dejará de aprobar inicios de sesión y ya no podrá cambiar los ajustes de Guard.",
    devices_remove_held: "Este dispositivo se quitará a las {{time}}.",
    devices_remove_error:
      "Aster no pudo quitar el dispositivo. Inténtalo de nuevo.",
    devices_removed: "Dispositivo quitado",
    held_title: "Pendiente de confirmación",
    held_applies_at: "Se aplica {{time}} ({{left}})",
    held_skip: "Confirmar ahora",
    held_cancelled: "Se canceló el cambio.",
    held_skipped: "Se aplicó el cambio.",
    held_error: "Aster no pudo actualizar este cambio. Inténtalo de nuevo.",
    held_already_ended:
      "Este cambio ya terminó, así que no había nada que cancelar.",
    held_stale:
      "Aster no pudo aplicar este cambio porque tu cuenta cambió después de solicitarlo.",
    held_toast: "En espera hasta el {{time}}",
    held_toast_confirm:
      "Confirma este cambio desde este dispositivo para aplicarlo ahora. Si no, se aplicará el {{time}}.",
    held_view: "Ver",
    held_kind_forwarding_change: "Cambio de reenvío",
    held_kind_mail_rule_change: "Cambio en una regla de correo",
    held_kind_mail_app_activation: "App de correo nueva",
    held_kind_guard_device_remove:
      "Eliminación de un dispositivo de aprobación",
    held_kind_recovery_email_change: "Cambio del correo de recuperación",
    held_kind_recovery_phone_change: "Cambio del teléfono de recuperación",
    held_kind_password_change: "Cambio de contraseña",
    held_kind_second_factor_off: "Autenticación de dos factores desactivada",
    held_kind_data_export: "Exportación de datos",
    held_kind_pgp_export: "Exportación de claves PGP",
    held_kind_guard_switches_off: "Protección de Guard desactivada",
    held_kind_account_recovery: "Recuperación de la cuenta",
    held_kind_rescue: "Rescate de Guard",
    held_kind_rescue_code_rotation: "Nuevo código de rescate",
    held_kind_unknown: "Cambio en la cuenta",
    not_me: "No he sido yo",
    panic_title: "Protege tu cuenta",
    panic_description:
      "Guard cierra todas las sesiones y dispositivos que no se aprobaron antes que este, quita los dispositivos de aprobación más recientes, cancela los cambios retenidos y pausa las solicitudes de inicio de sesión durante una hora.",
    panic_confirm: "Proteger la cuenta",
    panic_done_title: "Tu cuenta está protegida",
    panic_done_info_title: "Qué ocurrió",
    panic_done_info_description:
      "Le indicaste a Aster Guard que otra persona podría estar usando tu cuenta. Para dejarla fuera, Guard cerró cada sesión no aprobada antes de este dispositivo, quitó los aprobadores añadidos después y canceló cada cambio en espera. Tu correo, tus contactos y tus ajustes siguen igual. Cambia tu contraseña ahora, porque quien entró podría conocerla.",
    panic_done_description: "Guard protegió tu cuenta y esto es lo que cambió.",
    panic_signed_out_sessions: "Sesiones cerradas: {{count}}",
    panic_removed_devices: "Dispositivos quitados: {{count}}",
    panic_cancelled_changes: "Cambios cancelados: {{count}}",
    panic_change_password: "Cambiar contraseña",
    panic_password_later:
      "Para cambiar tu contraseña, usa un dispositivo que lleve al menos 7 días aprobando.",
    panic_error: "Aster no pudo proteger tu cuenta. Inténtalo de nuevo.",
    panic_needs_approver:
      "Para usar esto, abre Aster Mail en uno de tus dispositivos de aprobación.",
    recovery_held_title: "La recuperación está retenida",
    recovery_held_body:
      "Guard retiene la recuperación de la cuenta durante 72 horas. Tu nueva contraseña se aplica {{time}} salvo que un dispositivo de aprobación lo detenga.",
    rescue_waiting_title: "Rescate en curso",
    rescue_applied_title: "Rescate completado",
    rescue_applied_body:
      "Aster Guard está desactivado. Inicia sesión con tu contraseña y vuelve a configurar Guard para proteger tu cuenta.",
    rescue_sign_in: "Iniciar sesión",
    rescue_stopped_title: "Rescate detenido",
    rescue_stopped_body:
      "Un dispositivo con la sesión iniciada en tu cuenta detuvo este rescate, así que Aster Guard sigue activado.",
    veto_title: "Detener un rescate",
    veto_working: "Deteniendo el rescate…",
    veto_done_title: "Rescate detenido",
    veto_done_body:
      "El rescate se detuvo y Aster Guard sigue activado. Para mantener tu cuenta segura, cambia tu contraseña.",
    veto_invalid: "Este enlace ha caducado o ya se usó.",
    veto_error:
      "No se pudo detener el rescate. Inténtalo de nuevo o inicia sesión en un dispositivo aprobado para detenerlo.",
    veto_sign_in: "Ir al inicio de sesión",
    veto_prompt:
      "Si no pediste desactivar Aster Guard ni recuperar tu cuenta, detén la solicitud ahora. Aster Guard seguirá activado.",
    veto_confirm: "Detener la solicitud",
    rescue_banner: "Alguien inició un rescate que desactiva Aster Guard.",
    rescue_banner_stop: "Detener rescate",
    rescue_banner_stopped:
      "Detuviste el rescate y Aster Guard sigue activado. Si no lo iniciaste tú, cambia tu contraseña de inmediato.",
    rescue_banner_error: "No se pudo detener el rescate. Inténtalo de nuevo.",
    criterion_guard: "Aprobación de dispositivos nuevos con Aster Guard",
    criterion_guard_turning_off: "Desactivándose",
    approve_request_label: "Detalles de la solicitud de inicio de sesión",
    approve_expires_in: "Caduca en {{time}}",
    approve_expired_chip: "Caducada",
    approve_approved_body:
      "El nuevo dispositivo ya puede terminar de iniciar sesión.",
    approve_denied_body:
      "El nuevo dispositivo no puede iniciar sesión. Si no intentaste iniciar sesión, cambia tu contraseña para mantener tu cuenta segura.",
    approve_unknown_location: "Ubicación desconocida",
    held_empty_title: "No hay nada en espera",
    held_empty_body:
      "Cuando Guard retiene un cambio sensible, aparece aquí para que puedas cancelarlo.",
    held_count: "En espera: {{count}}",
    held_status_chip: "En espera",
    held_urgent_chip: "Requiere atención",
    held_urgent_body:
      "Si no lo iniciaste tú, cancélalo ahora y protege tu cuenta.",
    held_progress_label: "Periodo de espera",
    setup_hold_scopes_title: "Cambios que se retienen",
    panic_will_sign_out: "Cierra cada sesión más nueva o sin aprobar",
    panic_will_remove_devices: "Quita los aprobadores añadidos después de este",
    panic_will_cancel_changes: "Cancela cada cambio en espera",
    section_protections_count: "{{on}} de {{total}} protecciones activadas",
    section_on_description:
      "Tus dispositivos aprobados protegen los inicios de sesión y los cambios sensibles.",
    intro_title: "Aster Guard",
    intro_lead:
      "Con Aster Guard, tus propios dispositivos aprueban cada nuevo inicio de sesión, y los cambios de riesgo esperan para que puedas detenerlos.",
    intro_approve_title: "Aprueba los nuevos inicios de sesión",
    intro_approve_body:
      "Escribe el número del nuevo dispositivo en un teléfono de confianza.",
    intro_hold_title: "Retén los cambios de riesgo",
    intro_hold_body:
      "Los cambios de contraseña, recuperación y reenvío esperan a que los confirmes desde un dispositivo de confianza, para que puedas detenerlos.",
    intro_rescue_title: "Guarda un código de rescate",
    intro_rescue_body:
      "Si pierdes todos tus dispositivos, tu código de rescate te permite volver a entrar, y nadie en Aster puede desactivar Guard por ti.",
    intro_note:
      "Aster Guard es gratis en todos los planes y configurarlo lleva alrededor de un minuto.",
    intro_start: "Configurar Aster Guard",
    intro_not_now: "Ahora no",
    section_header_on: "Aster Guard está activado",
    section_header_off: "Aster Guard está desactivado",
    section_header_on_description:
      "Los nuevos inicios de sesión necesitan la aprobación de uno de tus dispositivos.",
    section_more_devices: "+{{count}}",
    section_protections_title: "Protecciones",
    section_off_description:
      "Aster Guard está desactivado. Configúralo para aprobar dispositivos nuevos desde un dispositivo de confianza.",
    setup_scope_forwarding_description:
      "Las nuevas direcciones de reenvío y los cambios en las reglas de correo esperan antes de aplicarse.",
    setup_scope_recovery_password_description:
      "Los cambios de contraseña y los nuevos correos o teléfonos de recuperación esperan antes de aplicarse.",
    setup_scope_security_export_description:
      "Desactivar la autenticación en dos pasos y exportar tus datos o claves esperan antes de aplicarse.",
    panic_sessions_label: "sesiones cerradas",
    panic_sessions_label_one: "sesión cerrada",
    panic_sessions_label_other: "sesiones cerradas",
    panic_devices_label: "dispositivos eliminados",
    panic_devices_label_one: "dispositivo eliminado",
    panic_devices_label_other: "dispositivos eliminados",
    panic_changes_label: "cambios cancelados",
    panic_changes_label_one: "cambio cancelado",
    panic_changes_label_other: "cambios cancelados",
    error_paused:
      "Aster Guard ha pausado esta solicitud tras demasiados intentos. Puedes volver a intentarlo a las {{time}}.",
    error_paused_soon:
      "Aster Guard ha pausado esta solicitud tras demasiados intentos. Vuelve a intentarlo en un momento.",
    error_too_many:
      "Esta cuenta tiene demasiadas solicitudes de inicio de sesión ahora mismo. Puedes volver a intentarlo a las {{time}}.",
    error_too_many_soon:
      "Esta cuenta tiene demasiadas solicitudes ahora mismo. Espera un momento y vuelve a intentarlo.",
    error_request_gone:
      "Esta solicitud ha caducado o ya se respondió en otro dispositivo.",
    error_device_required:
      "Solo un dispositivo aprobado puede hacer esto. Usa un dispositivo que hayas aprobado para Aster Guard.",
    error_not_allowed:
      "Este dispositivo no puede hacer eso. Usa otro dispositivo aprobado.",
    error_disabled:
      "Aster Guard está desactivado en esta cuenta, así que no hay nada que aprobar.",
    error_request_conflict:
      "Otro dispositivo ha cambiado esta solicitud al mismo tiempo. Actualiza la página y vuelve a intentarlo.",
    error_last_device:
      "Este es el único dispositivo aprobado para Aster Guard, así que no puedes quitarlo ni cerrar su sesión. Aprueba primero otro dispositivo o desactiva Aster Guard.",
    error_backup_device_required:
      "Para activar Aster Guard, primero inicia sesión en Aster en un segundo dispositivo, como tu teléfono u otro ordenador.",
    step_phone_title: "Actívalo desde tu teléfono",
    step_phone_body: "Abre Aster Mail y ve a Ajustes > Aster Guard.",
    step_device_title: "Añade un segundo dispositivo",
    step_device_body: "Inicia sesión en otro teléfono u ordenador para tener un respaldo.",
    error_device_pending:
      "Este dispositivo podrá aprobar solicitudes a partir de las {{time}}.",
    error_device_pending_soon:
      "Este dispositivo aún no está aprobado. Podrá aprobar solicitudes en unos minutos.",
    error_held:
      "Aster Guard retiene este cambio para proteger tu cuenta. Se aplicará a las {{time}} salvo que lo canceles.",
    error_held_soon:
      "Aster Guard retiene este cambio para proteger tu cuenta. Se aplicará pronto salvo que lo canceles.",
    error_upgrade:
      "Esta versión de Aster Mail está desactualizada. Actualiza la aplicación y vuelve a intentarlo.",
    error_action_invalid:
      "Aster Guard no ha podido verificar la firma de este dispositivo. Recarga la página y vuelve a intentarlo.",
    error_step_up: "Para continuar, vuelve a confirmar tu identidad.",
    step_up_password_wrong: "La contraseña es incorrecta.",
    step_up_password_wrong_held:
      "La contraseña es incorrecta. Mientras haya un cambio de contraseña en espera, introduce tu contraseña actual, no la nueva.",
    step_up_code_wrong:
      "El código del autenticador es incorrecto. Introduce el código actual de tu app de autenticación.",
    step_up_code_required:
      "Introduce el código de 6 dígitos de tu app de autenticación.",
    step_up_key_failed:
      "No se pudo verificar tu llave de seguridad. Inténtalo de nuevo.",
    step_up_attempts_left:
      "Te quedan {{count}} intentos antes de que tu cuenta se bloquee durante 15 minutos.",
    step_up_attempts_left_one:
      "Te queda 1 intento antes de que tu cuenta se bloquee durante 15 minutos.",
    step_up_attempts_left_other:
      "Te quedan {{count}} intentos antes de que tu cuenta se bloquee durante 15 minutos.",
    step_up_locked:
      "Demasiados intentos incorrectos, así que tu cuenta está bloqueada. Puedes volver a intentarlo a las {{time}}.",
    step_up_locked_soon:
      "Demasiados intentos incorrectos. Espera un momento y vuelve a intentarlo.",
    step_up_description_password_held:
      "Hay un cambio de contraseña en espera. Para confirmar que eres tú, introduce tu contraseña actual, no la nueva. Si usas una app de autenticación, introduce también su código.",
    error_device_keys:
      "Las claves de Aster Guard de este dispositivo no son válidas. Quita este dispositivo de Aster Guard y vuelve a añadirlo.",
    error_device_unknown:
      "Aster Guard no reconoce este dispositivo. Vuelve a añadirlo en los ajustes de Aster Guard.",
    error_veto_invalid:
      "Ya no puedes detener este rescate porque ya terminó o ya se detuvo.",
    error_offline:
      "No tienes conexión. Comprueba tu conexión y vuelve a intentarlo.",
    sign_in_paused_until:
      "Hubo demasiados intentos, así que esta solicitud está en pausa hasta las {{time}}.",
    sign_in_again: "Volver a iniciar sesión",
    sign_in_on_hold_title: "Inicio de sesión en pausa",
    sign_in_on_hold_until:
      "El inicio de sesión está en pausa en esta cuenta porque varias solicitudes quedaron sin respuesta. Puedes volver a intentarlo a las {{time}}.",
    switches_join_denied:
      "Tu otro dispositivo ha rechazado la solicitud para añadir este navegador.",
    switches_join_expired:
      "La solicitud para añadir este navegador ha caducado. Vuelve a intentarlo y apruébala en tu otro dispositivo.",
    setup_who_for:
      "Aster Guard está pensado para cuentas de alto riesgo. Después de configurarlo, cada nuevo inicio de sesión necesita la aprobación de un dispositivo que hayas aprobado, y desactivar Aster Guard tarda 24 horas.",
    setup_only_device_warning:
      "Este navegador será tu único dispositivo aprobado. Si pierdes el acceso a él, necesitarás tu código de rescate para iniciar sesión.",
    setup_carry_device_tip:
      "Después de la configuración, aprueba un dispositivo que siempre lleves contigo, como tu teléfono.",
    intro_hold_timing_body:
      "Los cambios de contraseña y seguridad esperan 24 horas, el reenvío y las reglas de correo esperan 1 hora, y los cambios de recuperación esperan 72 horas, para que puedas detenerlos.",
    setup_progress_keys: "Paso 1 de 3: Creando las claves de este dispositivo",
    setup_progress_server: "Paso 2 de 3: Activando Aster Guard en tu cuenta",
    setup_progress_device:
      "Paso 3 de 3: Guardando este dispositivo como aprobado",
    setup_retry: "Volver a intentarlo",
  },
  settings_keywords: {
    date_headers:
      "fecha, encabezados, agrupar, secciones, hoy, ayer, semana, mes, antiguos, contraer, remitente, de",
    theme_dark: "Oscuro, modo oscuro, modo noche, tema",
    theme_light: "Claro, modo claro, tema",
    theme_system:
      "Sistema, tema del sistema, tema automático, igual que el dispositivo",
    theme_sync_across_devices:
      "Sincronizar tema, tema por dispositivo, tema del dispositivo, tema independiente",
    hide_scrollbars:
      "barras de desplazamiento, ocultar barras de desplazamiento, desplazamiento, scroll",
    custom_theme_colors_title:
      "Colores del tema, tema de color, morado, verde, rosa, naranja, verde azulado, índigo, ámbar, cian, pizarra, azul Aster, azul, lima, fucsia, magenta, esmeralda, negro, oscuro, OLED, color de acento",
    custom_theme_title:
      "Tema personalizado, color personalizado, paleta, color base, paleta personalizada, Starplan, tema premium",
    font_choice_title:
      "Fuente, tipo de letra, cambiar fuente, familia tipográfica, tipografía, Starplan",
    writing_font_title: "fuente del editor, redactar",
    email_font_choice_title:
      "Fuente del correo, monoespaciada, mono, fuente del mensaje, fuente de lectura, Courier",
    density: "Densidad, densidad del diseño, compacto, cómodo, espaciado",
    settings_search_language: "Idioma, configuración regional, región",
    date_format: "Formato de fecha, dd/mm/aaaa, mm/dd/aaaa, estilo de fecha",
    time_format: "Formato de hora, 12 horas, 24 horas, reloj",
    time_zone: "Zona horaria, UTC, región, hora local",
    alias_display_name_label:
      "Nombre visible, cambiar nombre, nombre de usuario, foto de perfil, avatar, imagen, cambiar foto",
    common_recovery_email_label:
      "Correo de recuperación, correo alternativo, correo para restablecer, olvidé la contraseña",
    session_timeout:
      "Tiempo de espera de sesión, cierre de sesión automático, cerrar sesión automáticamente, inactividad",
    timeout_duration:
      "duración de la sesión, cerrar sesión tras, tiempo de inactividad, duración de inactividad",
    key_rotation_interval:
      "rotar claves automáticamente, calendario de rotación, antigüedad de la clave, frecuencia de rotación",
    key_history_limit:
      "claves antiguas, conservar claves anteriores, archivo de claves, número de claves",
    common_delete_account:
      "Eliminar cuenta, borrar cuenta, cerrar cuenta, quitar cuenta",
    font_size: "Tamaño del texto, tamaño de fuente, texto más grande, zoom",
    reduce_motion: "Reducir movimiento, animaciones, transiciones",
    high_contrast: "Alto contraste, contraste, visibilidad, accesibilidad",
    common_change_password_label:
      "Cambiar contraseña, restablecer contraseña, actualizar contraseña",
    criterion_two_factor:
      "Autenticación en dos pasos, verificación en dos pasos, 2FA, TOTP, app de autenticación, OTP, Google Authenticator, doble factor",
    settings_search_passkeys:
      "Llaves de acceso, passkeys, FIDO, WebAuthn, biometría, Face ID, Touch ID, huella dactilar, llave de seguridad física, YubiKey, FIDO2, llave de seguridad, llave USB, renombrar llave",
    backup_codes:
      "Códigos de respaldo, códigos de recuperación, códigos de un solo uso",
    settings_search_account_recovery:
      "Recuperación de cuenta, recuperar cuenta, olvidé la contraseña, métodos de recuperación",
    feature_recovery_codes:
      "Códigos de recuperación, regenerar códigos, códigos de respaldo, frase de recuperación, códigos de un solo uso",
    settings_search_active_sessions:
      "Sesiones activas, cerrar sesión en todos los dispositivos, cerrar sesión en todas partes, historial de inicios de sesión",
    link_device:
      "añadir dispositivo, emparejar dispositivo, iniciar sesión en otro dispositivo, código del dispositivo",
    account_security_review_cta:
      "Revisar seguridad, revisión de seguridad, puntuación de protección, protección de la cuenta",
    export_public_key_label:
      "Exportar clave pública, descargar clave pública, compartir clave pública, algoritmo de clave, ECC, Curve25519, RSA",
    export_private_key_label:
      "Exportar clave privada, descargar clave privada, copia de seguridad de la clave privada, importar clave, subir clave, restaurar clave",
    rotate_keys_now:
      "Rotar claves ahora, rotar clave de cifrado, rotación de claves, nueva clave, regenerar clave",
    feature_recovery_codes_encryption:
      "Códigos de recuperación, regenerar códigos, códigos de respaldo",
    storage_format_title: "Formato de almacenamiento, IPFS, descentralizado",
    attach_public_key_title: "adjuntar clave pública, compartir mi clave, archivo de clave pgp, asc",
    obscure_subject_title:
      "Ocultar asunto en correo cifrado, asunto cifrado, encabezados protegidos, ocultar asunto",
    trusted_devices:
      "Dispositivos de confianza, dispositivos recordados, lista de dispositivos",
    trusted_devices_revoke:
      "Revocar, revocar dispositivo, quitar dispositivo, dejar de confiar",
    sign_out_all_other:
      "Cerrar todas las demás sesiones, cerrar sesión del dispositivo, cerrar sesión en otros dispositivos, cerrar sesión en todas partes",
    create_alias: "Crear alias, nuevo alias, añadir alias, correo enmascarado",
    settings_search_custom_domain:
      "Dominio personalizado, añadir dominio, configurar dominio, dominio propio",
    domain_purchase_banner_cta:
      "Comprar un dominio, comprar dominio, registrar dominio, buscar dominio, nuevo dominio",
    verify_all_records:
      "Verificar todos los registros, verificación de dominio, verificar dominio, configuración DNS",
    settings_search_dns_records: "Registros DNS, registro MX, DKIM, SPF, DMARC",
    common_delete_alias:
      "Eliminar alias, borrar alias, quitar alias, desactivar alias",
    current_plan: "Plan actual, plan, suscripción, nivel",
    manage_plan:
      "Gestionar plan, mejorar plan, actualizar plan, cambiar plan, Pro, Star, Supernova",
    cancel_subscription:
      "Cancelar suscripción, cancelar, darse de baja, bajar de plan",
    settings_search_payment_method:
      "Método de pago, tarjeta de crédito, añadir tarjeta, actualizar tarjeta",
    billing_history:
      "Historial de facturación, facturas, recibos, pagos anteriores",
    settings_search_storage_add_on:
      "Complemento de almacenamiento, comprar almacenamiento, almacenamiento extra, más espacio",
    your_referral_link:
      "Tu enlace de referido, código de referido, código de invitación, compartir código",
    copy_link: "Copiar enlace, invitar a un amigo, recomendar, compartir",
    gmail_import:
      "Gmail, importar desde Gmail, importar de Google, migrar desde Gmail",
    outlook_import:
      "Outlook, importar desde Outlook, importar de Microsoft, migrar desde Outlook",
    manual_import:
      "Importación manual, importar desde IMAP, importación IMAP, importación POP3, migrar IMAP, mbox, eml, Proton, ProtonMail",
    bridge_app_name:
      "Aster Bridge, descargar Bridge, instalador, Bridge de escritorio, Thunderbird, Apple Mail, Mac Mail",
    bridge_cli_name:
      "Línea de comandos, CLI, terminal, consola, sin interfaz, SSH, servidor, aster-bridge",
    smtp_tokens:
      "Configuración SMTP, servidor SMTP, puerto SMTP, correo saliente, configuración IMAP, servidor IMAP, puerto IMAP, correo entrante, POP3, JMAP",
    settings_search_connect_apple_mail:
      "Conectar Apple Mail, configurar Apple Mail, Mac Mail",
    common_push_notifications:
      "Notificaciones push, activar notificaciones, desactivar notificaciones",
    desktop_notifications:
      "Notificaciones de escritorio, notificaciones del navegador, alertas del sistema",
    ext_v2_notify_sources_title:
      "orígenes de notificaciones, cuentas externas, cuentas conectadas, notificaciones de cuenta",
    notification_sound:
      "Sonido de notificación, sonido de correo nuevo, audio, tono, reproducir sonido, silenciar",
    iconic_sounds:
      "Sonidos icónicos, efectos de sonido, audio, tono, sonido de envío, deshacer envío, sonidos de Aster",
    badge_count_setting:
      "Insignia de no leídos, contador, insignia del icono, número de no leídos",
    toast_position:
      "Posición de las notificaciones, posición del aviso, posición emergente, arriba a la derecha, abajo a la derecha, arriba a la izquierda, abajo a la izquierda",
    add_signature: "Añadir firma, nueva firma, crear firma",
    signature_mode:
      "Modo de firma, editar firma, firma HTML, texto enriquecido, firma de texto sin formato, automático, manual",
    create_template: "Crear plantilla, nueva plantilla, añadir plantilla",
    email_templates_title:
      "Plantillas de correo, gestionar plantillas, editar plantilla, eliminar plantilla",
    settings_search_reading_pane:
      "Panel de lectura, panel de vista previa, vista dividida",
    settings_view_mode:
      "Vista de configuración, ajustes en ventana emergente, ajustes a pantalla completa, ventana de ajustes, abrir ajustes",
    feature_undo_send: "Deshacer envío, anular envío, recuperar correo",
    family_filters_action_mark_read: "Marcar como leído, leído, no leído",
    auto_advance:
      "Después de archivar o eliminar, avance automático, siguiente correo, abrir siguiente, abrir automáticamente",
    swipe_actions: "Acciones al deslizar, gesto de deslizar, deslizar",
    alias_pref_unsubscribe_block_contact:
      "Bloquear remitente, lista de bloqueo, vetar remitente",
    settings_search_allowlist:
      "Lista de permitidos, lista blanca, remitentes seguros, remitentes de confianza",
    mail_rules_create_rule:
      "Crear regla, añadir regla, nuevo filtro, crear filtro, filtro, filtros, filtro de correo, organizar correo",
    settings_search_auto_label:
      "Etiqueta automática, etiquetar automáticamente, etiquetar correo",
    settings_search_auto_archive:
      "Archivo automático, archivar automáticamente",
    mail_move_to_folder: "Mover a carpeta, carpeta, organizar",
    smtp_token_generate:
      "Generar token, token SMTP, contraseña SMTP, contraseña de aplicación, crear token, revocar token, eliminar token",
    your_feedback:
      "Enviar comentarios, tus comentarios, informar de un error, reporte de error, solicitud de función, sugerir función",
    other_ways_to_reach:
      "Contactar con soporte, obtener ayuda, ticket de soporte, contactarnos",
    developer_mode: "Modo desarrollador, modo dev, modo depuración",
    network: "Red, registros de solicitudes, registros de API, conectividad",
    updates_check_now:
      "Buscar actualizaciones, actualizar ahora, nueva versión",
    settings_search_auto_update:
      "Actualización automática, actualizaciones automáticas, actualizar automáticamente",
    updates_release_notes:
      "Notas de la versión, registro de cambios, novedades",
    storage_member_allocation_title:
      "almacenamiento familiar, asignar almacenamiento, almacenamiento por miembro",
    family_invite_member:
      "Invitar miembro, invitar a un familiar, añadir miembro",
    fam_org_tab_members:
      "Miembros, gestionar miembros de la familia, miembros de la familia",
    fam_kids_tab:
      "Niños, cuentas infantiles, cuenta de niño, cuenta para hijos",
    email_view_mode:
      "Modo de vista del correo, ventana emergente, vista dividida, página completa, abrir correo, diseño de lectura",
    close_popup_on_outside_click:
      "Cerrar ventana emergente al hacer clic fuera, clic fuera, cerrar ventana emergente, descartar",
    open_popup_maximized:
      "ventana emergente, pantalla completa, maximizar, abrir maximizada",
    compose_window_mode:
      "Modo de ventana de redacción, ventana flotante, redactar a pantalla completa, redacción minimizada, diseño de redacción",
    reduce_transparency:
      "Reducir transparencia, transparencia, desenfoque, opaco",
    underline_links: "Subrayar enlaces, enlaces, subrayado",
    dyslexia_friendly_font:
      "Fuente para dislexia, dislexia, OpenDyslexic, fuente legible",
    text_spacing:
      "Espaciado del texto, espaciado entre letras, interlineado, espaciado",
    compact_mode: "Modo compacto, densidad, espaciado, más contenido",
    common_enable_shortcuts:
      "Activar atajos, atajos de teclado, teclas rápidas, combinaciones de teclas, navegación con teclado, lector de pantalla, accesibilidad",
    common_keyboard_shortcuts:
      "Atajos de teclado, lista de atajos, lista de teclas rápidas, ver todos los atajos",
    low_network_mode_label:
      "Modo de red lenta, red, rendimiento, conexión lenta, datos limitados, ahorro de datos, texto sin formato, ancho de banda, sin conexión",
    primary_address_label:
      "Dirección principal, dirección de correo, correo principal",
    change_address:
      "Cambiar dirección, renombrar, nueva dirección, cambiar correo",
    common_inactivity_window:
      "Periodo de inactividad, cierre de sesión automático, tiempo de espera de sesión, inactividad",
    common_reset_all_settings:
      "Restablecer todos los ajustes, valores predeterminados, restaurar valores predeterminados, restablecimiento de fábrica",
    settings_search_quiet_hours:
      "Horas de silencio, no molestar, silencio, horario, silenciar horas",
    toast_duration:
      "Duración de las notificaciones, duración del aviso, duración emergente, cuánto tiempo",
    notification_content:
      "privacidad, ocultar remitente, ocultar asunto, vista previa de notificación, pantalla de bloqueo, contenido",
    new_emails:
      "Correos nuevos, avisar de correo nuevo, alerta de correo entrante",
    replies: "Respuestas, notificaciones de respuestas",
    send_test_notification:
      "Enviar notificación de prueba, notificación de prueba, probar notificación",
    muted_categories:
      "Categorías silenciadas, silenciar categoría, ofertas, boletines, redes sociales, notificaciones, compras, conversaciones, finanzas, viajes, tiendas, promociones, actualizaciones",
    translate_incoming:
      "Traducir correo entrante, traducción, traducir, idioma, Bergamot",
    translate_my_languages: "Idiomas que lees, idiomas conocidos, no traducir",
    translate_never_languages:
      "No traducir nunca, omitir traducción, excluir idioma",
    translation_packs:
      "Paquetes de idioma descargados, paquete de idioma, descargar, almacenamiento, sin conexión, quitar modelos",
    conversation_grouping:
      "Agrupar conversaciones, hilo, vista de hilos, agrupar correos, agrupar por hilo, vista de conversación",
    conversation_order:
      "Orden de la conversación, más antiguos primero, más recientes primero, orden del hilo",
    thread_count_position:
      "Posición del contador de hilos, contador de hilos, posición de la insignia",
    reading_pane_position:
      "Posición del panel de lectura, panel de vista previa, a la derecha, abajo, oculto",
    force_dark_mode_emails:
      "Forzar modo oscuro en correos, correos oscuros, invertir correo, modo oscuro en correo",
    sidebar_width:
      "Ancho de la barra lateral, tamaño de la barra lateral, ancho del panel",
    minimize_sidebar:
      "Minimizar barra lateral, contraer barra lateral, ocultar barra lateral",
    show_reply_buttons:
      "botón responder, botón reenviar, ocultar responder, menos desorden",
    show_inbox_footer:
      "pie de página, barra de almacenamiento, ocultar pie, barra inferior",
    show_side_panel:
      "Mostrar panel lateral, barra de contactos, panel lateral, desactivar panel lateral",
    sidebar_layout:
      "Diseño de la barra lateral, reordenar barra lateral, ocultar carpetas, ocultar etiquetas, ocultar alias, orden de la barra lateral, panel izquierdo",
    default_reply:
      "Respuesta predeterminada, responder a todos, responder al remitente",
    auto_save_recipients_to_contacts:
      "Guardar destinatarios en contactos, guardar contactos automáticamente, destinatarios recientes, libreta de direcciones",
    reactions_enabled: "Reacciones, reacciones con emoji, pulgar arriba",
    emoji_skin_tone:
      "Tono de piel de emoji, emoji, tono de piel, reacciones, mano, color",
    purge_locked_folder_on_delete:
      "Vaciar contenido de carpetas protegidas, vaciar carpeta, destruir correo, eliminar carpeta protegida, eliminar definitivamente",
    protected_folders:
      "Carpetas protegidas, contraseña de carpeta, bloquear carpeta, modo de bloqueo de carpeta, desbloquear",
    folder_lock_mode:
      "Modo de bloqueo de carpeta, bloquear al salir, desbloqueada durante la sesión",
    cancellation_period:
      "Periodo de cancelación, retraso para deshacer envío, ventana para deshacer, segundos, retraso de envío, retrasar envío, envío programado",
    confirm_delete:
      "Confirmar eliminación, confirmación de borrado, preguntar antes de eliminar",
    confirm_permanent_delete:
      "confirmar eliminación permanente, preguntar antes de eliminar definitivamente",
    confirm_archive:
      "Confirmar archivado, confirmación de archivado, preguntar antes de archivar",
    confirm_spam:
      "Confirmar spam, confirmación de spam, preguntar antes de marcar como spam",
    spam_filter_enabled:
      "Activar filtro de spam, filtro de spam, filtro de correo no deseado, correo basura, ajustes de spam, sensibilidad del spam, bajo medio alto",
    tracking_protection_enabled:
      "Activar protección contra rastreo, bloqueo de rastreadores, protección de la privacidad",
    block_spy_pixels:
      "Bloquear píxeles espía, píxel de seguimiento, píxel espía, píxel 1x1, seguimiento de apertura",
    block_tracking_links:
      "Limpiar enlaces de seguimiento, UTM, seguimiento de enlaces, quitar parámetros",
    remote_image_loading:
      "Carga de imágenes remotas, bloquear imágenes remotas, cargar imágenes, imágenes externas, preguntar antes de cargar",
    block_remote_fonts_label:
      "Bloquear fuentes remotas, fuentes externas, fuentes web",
    block_remote_css_label:
      "Bloquear CSS remoto, hojas de estilo externas, estilos remotos",
    image_cache_label:
      "caché de imágenes, imágenes guardadas, conservar imágenes",
    image_prefetch_label:
      "precargar imágenes, cargar imágenes al recibir, seguimiento de apertura",
    image_cache_clear_label:
      "borrar imágenes guardadas, vaciar caché de imágenes",
    strip_exif_on_compose_label:
      "Quitar metadatos de imágenes, EXIF, eliminar metadatos, privacidad de imágenes",
    send_error_reports_label:
      "Enviar informes de errores, telemetría, diagnóstico, informes de fallos",
    prefer_plain_text_label:
      "Preferir texto sin formato, versión de texto, alternativa de texto, multipart",
    html_rendering_mode_label:
      "Bloquear renderizado HTML, solo texto, desactivar HTML",
    settings_search_app_lock:
      "Bloqueo de la app, bloqueo con PIN, bloquear app, código PIN",
    settings_search_duress_pin:
      "PIN de coacción, PIN de pánico, PIN falso, coacción",
    plan_feat_vanguard:
      "Aster Vanguard, Vanguard, protección avanzada, bloqueo, modo de bloqueo",
    info_login_alerts_title:
      "Alertas de inicio de sesión, aviso de nuevo inicio de sesión, alertas de acceso",
    external_link_warnings:
      "Avisos de enlaces externos, aviso de enlace, enlaces sospechosos, confirmar enlaces",
    unsubscribe_confirm:
      "cancelar suscripción, confirmar cancelación de suscripción, listas de correo",
    settings_search_vacation_reply:
      "Respuesta de vacaciones, respuesta automática, fuera de la oficina, mensaje de ausencia, autorrespuesta",
    auto_forward_tab_label:
      "Reenvío automático, reenvío, reenviar automáticamente, reenviar correo, reenviar todo el correo, redirigir correo",
    settings_search_external_accounts:
      "Cuentas externas, cuentas conectadas, sincronizar Gmail, obtener correo, otro buzón",
    export_title:
      "Exportar correos, descargar correo, copia de seguridad del correo, mbox, eml, exportar contactos, gestor de suscripciones, darse de baja, boletines, listas de correo",
    folder_retention_add:
      "Añadir limpieza automática, limpieza automática de carpeta, retención, eliminar automáticamente, limpiar carpeta, eliminar correos antiguos, más antiguos que",
    inbox_categories:
      "Categorías de la bandeja de entrada, pestañas, pestañas de categorías, ordenar bandeja, principal, ofertas, boletines, redes sociales, notificaciones, compras, conversaciones, finanzas, viajes, promociones",
    learn_from_category_moves:
      "aprender, remitentes aprendidos, recordar categoría, ordenar automáticamente, categoría del remitente, olvidar, borrar remitentes aprendidos, restablecer categorías aprendidas",
    custom_categories_title:
      "Categorías personalizadas, añadir categoría, nueva categoría, pestaña personalizada",
    settings_search_ghost_aliases:
      "Alias fantasma, modo fantasma, alias con caducidad, correo temporal, dirección desechable, dirección anónima, correo enmascarado, ocultar correo, correo anónimo",
    ghost_aliases_compose_cta:
      "Redactar en modo fantasma, redacción fantasma, envío anónimo",
    settings_search_directories:
      "Directorios, clave de directorio, crear alias automáticamente, alias comodín, directorio general",
    catch_all_label:
      "Recogetodo, dirección general, catch-all, comodín, cualquier dirección",
    settings_search_credits:
      "Créditos, saldo de créditos, recargar, créditos por referidos, transacciones, usar créditos para renovaciones",
    settings_search_build_info:
      "Información de compilación, versión, lanzamiento, número de compilación, entorno, plataforma",
    crypto_status:
      "Estado criptográfico, bóveda, huella digital, antigüedad de la clave, WKD, servidor de claves, KDF",
    email_statistics:
      "Estadísticas de correo, total de correos, almacenamiento usado, número de no leídos",
    service_worker: "Service Worker, SW, caché, PWA, sin conexión",
    vision: "Visión, visibilidad, contraste, vista, baja visión",
    reading: "Lectura, legibilidad, texto, comodidad de lectura",
    motion_layout:
      "Movimiento y diseño, animación, movimiento, diseño, densidad",
    low_network_mode_section_title:
      "Rendimiento, velocidad, lento, rápido, datos",
    display_name:
      "Nombre visible, nombre, nombre completo, tu nombre, nombre del remitente, perfil",
    badges_show_on_profile:
      "Mostrar en el perfil, insignia, perfil, distintivo",
    badges_show_in_signature:
      "Mostrar en la firma, insignia, firma, distintivo",
    badges_active_badge:
      "Insignia activa, insignia, distintivo, premio, elegir insignia",
    common_recovery_email:
      "Dirección de correo de recuperación, correo de recuperación, correo alternativo, olvidé la contraseña",
    recovery_email_reminder:
      "recordatorio del correo de recuperación, recordatorio de recuperación, ocultar recordatorio, no volver a mostrar",
    auth_display_name_optional:
      "Nombre visible, nombre, nombre completo, tu nombre, nombre del remitente, perfil",
    auth_profile_color:
      "Color del perfil, color del avatar, color de las iniciales",
    alias_delivery_folder:
      "Entregar en, carpeta, destino, dirigir correo del alias",
    alias_delivery_label: "Etiqueta, marca, etiqueta del alias",
    alias_apply_existing:
      "Aplicar al correo existente, correo existente, ordenar correo antiguo, aplicar a mensajes antiguos",
    alias_note_label: "Nota, apunte, comentario, descripción",
    alias_watch_label:
      "aviso, alerta, remitente inesperado, dirección filtrada, dirección vendida, spam",
    common_websites: "Sitios web, sitios, registros, dominios usados",
    alias_sent_mail_label: "Correo enviado, enviado desde el alias, saliente",
    alias_rules_title: "Reglas, reglas del alias, filtros, filtro del alias",
    alias_sender_pin_mode_label:
      "Modo, fijar remitente, remitente fijo, remitentes permitidos, bloquear remitente",
    alias_pref_section:
      "Preferencias, preferencias de alias, valores predeterminados de alias, opciones de alias",
    alias_pref_default_domain:
      "Dominio predeterminado, dominio del alias, dominio para nuevos alias",
    alias_pref_sender_format:
      "Formato del remitente, nombre del remitente, remitente reenviado, formato de visualización",
    alias_pref_readable_reverse:
      "Incluir remitente en alias inversos, alias inverso, alias de respuesta, dirección del remitente",
    alias_pref_unsubscribe_action:
      "Acción del botón de baja, darse de baja, botón de baja, boletín",
    alias_pref_disabled_response:
      "Respuesta al correo bloqueado, rebote, rechazar, correo bloqueado, alias desactivado",
    alias_pref_delete_action:
      "Al eliminar un alias, eliminar alias, quitar alias, papelera de alias",
    sending_blocks_title:
      "envío de alias, enviar desde alias, desactivar envío, bloquear envío, solo recibir",
    email_aliases:
      "Alias de correo, alias, dirección alternativa, correo enmascarado, dirección de reenvío",
    alias_directories_title:
      "Directorios, directorio, crear automáticamente, comodín, alias recogetodo",
    allowlist_title:
      "Lista de permitidos, lista blanca, remitentes seguros, remitentes de confianza, nunca spam",
    interface_zoom:
      "Tamaño de la interfaz, zoom, escala, tamaño de la interfaz, más grande, más pequeño",
    theme:
      "Tema, modo oscuro, modo claro, modo noche, esquema de colores, apariencia",
    language_format_title:
      "Idioma y formato, idioma, configuración regional, región, formato de fecha, formato de hora",
    language:
      "Idioma, configuración regional, traducción, idioma de la interfaz, región",
    week_starts_on:
      "Primer día de la semana, inicio de semana, lunes, domingo, sábado, calendario",
    auto_forward_title:
      "Reenvío automático, reenvío, reenviar correo, redirigir correo",
    reading_and_conversations:
      "Lectura y conversaciones, lectura, conversaciones, hilos, vista de la bandeja de entrada",
    calendar_invitations:
      "calendario, invitación, reunión, evento, añadir automáticamente",
    mark_as_read:
      "Marcar como leído, estado de lectura, no leído, confirmación de lectura, retraso",
    emails_per_page:
      "Correos por página, tamaño de página, por página, paginación, resultados, longitud de la lista",
    continuous_scrolling:
      "desplazamiento infinito, desplazamiento continuo, lista continua, páginas, paginación, cargar más",
    relative_dates:
      "Fechas relativas, relativo, hoy, ayer, marca de tiempo, fecha, hora",
    show_alias_indicators:
      "Mostrar indicadores de alias, alias, indicador, insignia, entregado a",
    sender_pictures:
      "Imágenes del remitente, avatar, imagen, foto, iniciales, imagen del remitente, perfil",
    sender_logos:
      "Logotipos de empresas, empresa, logotipo, logo, favicon, marca, icono de marca, icono de empresa",
    translation: "Traducción, traducir, idioma, extranjero",
    navigation_panel:
      "Panel de navegación, barra lateral, navegación, panel izquierdo, carpetas",
    composing_and_replies:
      "Redacción y respuestas, redactar, escribir, responder, respuestas",
    compose_from_selected_alias:
      "Redactar desde el alias seleccionado, alias, de, remitente, redactar, nuevo mensaje",
    undo_send:
      "Deshacer envío, anular envío, recuperar correo, retrasar envío, cancelar envío",
    enable_undo_send:
      "Activar deshacer envío, anular envío, recuperar correo, retrasar envío, cancelar envío",
    sent_mail: "enviados, copias enviadas, guardar correo enviado",
    save_sent_copies: "enviados, copias enviadas, guardar correo enviado",
    confirmations:
      "Confirmaciones, confirmar, preguntar antes, aviso, estás seguro",
    spam_filtering_title:
      "Filtrado de spam, spam, correo no deseado, filtro, filtro de spam",
    spam_sensitivity:
      "Sensibilidad del spam, nivel de spam, sensibilidad del correo no deseado, agresivo, bajo, medio, alto",
    auto_delete_spam_after:
      "Eliminar spam automáticamente tras, eliminar spam, vaciar spam, purgar correo no deseado, retención de spam",
    mail_trash: "Papelera, elementos eliminados, basura, cubo",
    auto_delete_trash_after:
      "Vaciar papelera automáticamente tras, vaciar papelera, eliminar papelera, purgar papelera, retención de la papelera",
    advanced: "Avanzado, app de escritorio, inicio",
    default_email_app: "App de correo predeterminada, mailto, cliente predeterminado, aplicación de correo predeterminada, gestor",
    launch_at_login: "Abrir Aster Mail al iniciar sesión, inicio automático, abrir al arrancar, abrir al iniciar sesión",
    start_minimized: "Iniciar minimizado, minimizado, en segundo plano, oculto al iniciar, bandeja",
    close_to_tray: "Seguir ejecutándose al cerrar la ventana, bandeja, bandeja del sistema, segundo plano, seguir ejecutando, cerrar",
    hide_dock_on_close: "Ocultar del Dock al cerrar la ventana, Dock, barra de menús, selector de apps, ocultar app",
    download_location: "descarga, descargas, carpeta, ubicación, guardar en, ruta de descarga, adjuntos",
    sidebar_mail_items: "Elementos de correo, barra lateral, buzones, carpetas, mostrar carpetas, ocultar carpetas",
    sidebar_show_all_folders: "carpetas, mostrar todas las carpetas, más carpetas, expandir carpetas, barra lateral",
    sidebar_spam_unread_count: "spam, correo no deseado, no leídos, contador, barra lateral",
    sidebar_label_unread_count:
      "etiquetas, tags, no leídos, contador, barra lateral",
    quick_preview_text: "Texto de vista previa, vista previa, fragmento, vista previa del mensaje, líneas de vista previa",
    signature: "Firma, despedida, pie de página",
    haptic_feedback_title: "Respuesta háptica, háptica, vibración, vibrar",
    haptic_feedback_label:
      "Vibrar en acciones importantes, háptica, vibración, vibrar",
    customize_toolbar:
      "Personalizar barra de herramientas, barra de herramientas, acciones, botones, acciones rápidas",
    academic_discount_title:
      "Descuento para estudiantes y periodistas, estudiante, periodista, educación, académico, descuento, escuela",
    change_plan:
      "Cambiar plan, mejorar plan, bajar de plan, cambiar de plan, suscripción",
    billing_payment_method:
      "Método de pago, tarjeta de crédito, tarjeta, pago, actualizar tarjeta, PayPal",
    switch_to_yearly:
      "Cambiar a anual, anual, facturación anual, periodo de facturación, ahorrar dinero",
    switch_to_monthly:
      "Cambiar a mensual, mensual, periodo de facturación, facturación mensual",
    cancel_plan:
      "Cancelar plan, cancelar, cancelar suscripción, bajar de plan, dejar de pagar",
    use_credits_for_renewals:
      "Usar créditos para renovaciones, créditos, renovar, renovación, saldo de créditos",
    recent_transactions:
      "Transacciones recientes, transacciones, historial, historial de créditos, pagos",
    credits: "Créditos, saldo de créditos, recargar, saldo",
    billing_renewals_heading:
      "Renovaciones, renovación, renovar, renovación automática, próximo pago",
    billing_plan_heading: "Plan, suscripción, plan actual, nivel",
    fam_org_manage_billing:
      "Gestionar facturación, facturación familiar, pago familiar, plan familiar",
    family_leave:
      "Abandonar el plan familiar, salir de la familia, abandonar familia, quitarme",
    fam_org_add_member: "Añadir miembro, invitar, miembro de la familia, plaza",
    family_members: "Miembros, miembros de la familia, personas, plazas",
    fam_org_filters_new:
      "Nuevo filtro, filtro familiar, filtro de la organización",
    fam_org_sec_require_2fa:
      "Exigir autenticación en dos pasos, exigir 2FA, obligar doble factor, seguridad familiar",
    fam_org_sec_grace:
      "Periodo de gracia para nuevos miembros, periodo de gracia, nuevos miembros, tiempo de configuración",
    fam_org_sec_max_sessions:
      "Máximo de sesiones activas por miembro, límite de sesiones, sesiones máximas, dispositivos por miembro",
    fam_org_sec_auto_signout:
      "Cerrar sesión automáticamente tras, cierre de sesión automático, tiempo de espera de sesión, inactividad",
    referral_program:
      "Programa de referidos, referido, recomendar, invitar amigos, compartir código",
    add_storage:
      "Añadir almacenamiento, comprar almacenamiento, almacenamiento extra, más espacio, complemento de almacenamiento",
    storage: "Almacenamiento, espacio, cuota, disco, uso",
    available_plans:
      "Planes disponibles, planes, precios, mejorar plan, niveles",
    compare_plans:
      "Comparar todos los planes, comparar planes, precios, funciones del plan, mejorar plan",
    common_contact_support:
      "Contactar con soporte, soporte, ayuda, contacto, pregunta sobre facturación",
    blocked_senders_title:
      "Remitentes bloqueados, bloquear, lista de bloqueo, lista negra, vetar remitente, direcciones bloqueadas",
    bridge_installations:
      "Instalaciones conectadas, dispositivos Bridge, instalaciones, vinculados, revocar Bridge",
    bridge_support_title:
      "Necesitas ayuda, ayuda de Bridge, ayuda de configuración, solución de problemas",
    categories_title:
      "Categorías, pestañas, pestañas de la bandeja, clasificación",
    default_sender_group:
      "Envío, dirección de envío, remitente, dirección del remitente",
    compose_defaults_title:
      "Formato predeterminado, formato, estilo de redacción",
    plain_text_compose_label:
      "Redactar en texto sin formato, texto sin formato, texto enriquecido, HTML, formato, redactar",
    compose_default_font_size:
      "Tamaño de fuente predeterminado, tamaño de fuente, tamaño del texto, redactar, fuente predeterminada",
    compose_default_font_color:
      "Color de texto predeterminado, color de fuente, color del texto, redactar, color predeterminado",
    compose_spellcheck:
      "ortografía, corrector ortográfico, subrayado rojo, errores, spelling",
    reply_defaults_title: "Respuestas, responder, citas",
    reply_include_quoted:
      "Incluir texto citado, cita, texto citado, mensaje original, respuesta",
    reply_prefix_subject:
      "Añadir Re: al asunto, Re, prefijo del asunto, asunto de respuesta",
    default_sender_title:
      "Remitente predeterminado, dirección del remitente, enviar como, alias, identidad",
    display_address_title:
      "dirección visible, dirección mostrada, dirección de la cuenta, dominio personalizado, alias",
    build_info:
      "Información de compilación, versión, compilación, lanzamiento, número de compilación",
    session_account:
      "Sesión y cuenta, sesión, ID de cuenta, sesión de depuración",
    performance: "Rendimiento, memoria, velocidad, métricas",
    actions:
      "Acciones, acciones de desarrollador, borrar caché, restablecer, depuración",
    alias_tab_domains: "Dominios, dominio personalizado, dominio propio",
    domain_purchase_purchased_label:
      "Dominios comprados, dominios adquiridos, dominios registrados",
    encryption_behavior:
      "Comportamiento del cifrado, cifrado, PGP, OpenPGP, E2EE, cifrado de extremo a extremo",
    auto_discover_keys_title:
      "Descubrir claves de destinatarios automáticamente, WKD, DANE, servidor de claves, búsqueda de claves, claves de destinatarios",
    encrypt_by_default_title:
      "Cifrar por defecto, cifrar siempre, PGP, cifrar automáticamente",
    require_encryption_title:
      "Exigir cifrado, cifrado obligatorio, bloquear sin cifrar, forzar PGP",
    show_encryption_indicators_title:
      "Mostrar indicadores de cifrado, icono de candado, insignia de cifrado, indicador",
    publish_keys_wkd_title:
      "Publicar claves en WKD, WKD, Web Key Directory, publicar clave, clave pública",
    alias_pgp_title:
      "alias, PGP, firma, firmar, clave pública, compartir clave",
    publish_to_keyservers_title:
      "Publicar en servidores de claves, servidor de claves, keys.openpgp.org, publicar clave",
    keyserver_addresses_title:
      "Direcciones para publicar, servidor de claves, publicar direcciones, direcciones de la clave pública",
    key_fingerprint: "Código de verificación, huella digital, ID de clave",
    external_key_algorithm: "Algoritmo, RSA, ECC, Curve25519",
    external_key_expiry: "Caduca, caducidad, vencimiento, validez de la clave",
    external_key_title:
      "Tu propia clave OpenPGP, PGP, OpenPGP, GPG, importar clave, clave propia, clave externa, clave privada",
    external_key_your_key: "Clave importada, clave PGP, clave propia",
    external_key_publish_label:
      "Publicar para remitentes externos, publicar clave, remitentes externos, WKD, clave pública",
    external_key_stop_publishing:
      "Dejar de publicar, retirar clave, despublicar clave, ocultar clave",
    encryption_keys: "Claves de cifrado, claves, claves PGP, par de claves",
    your_encryption_key:
      "Clave OpenPGP, clave PGP, OpenPGP, clave pública, huella digital",
    current_key_status:
      "Estado de la clave actual, estado de la clave, antigüedad de la clave, clave actual",
    export_step_scope_title:
      "Qué exportar, alcance de la exportación, seleccionar datos",
    export_scope_settings_title:
      "Ajustes y reglas, exportar ajustes, exportar reglas, copia de seguridad de ajustes",
    export_security_section_title:
      "Verificación necesaria, verificación, confirmar identidad, seguridad de la exportación",
    export_security_password_row_title:
      "Contraseña de la cuenta y 2FA, contraseña, 2FA, verificar exportación",
    support_email_label:
      "Soporte por correo, contacto, ayuda, dirección de soporte",
    support_help_label:
      "Centro de ayuda, preguntas frecuentes, FAQ, guías, documentación, base de conocimientos",
    support_status_label:
      "Estado del servicio, estado, interrupción, caída, disponibilidad",
    support_security_label:
      "Informar de un problema de seguridad, informe de seguridad, vulnerabilidad, recompensa por errores, divulgación responsable",
    folder_retention_title:
      "Limpieza automática de carpetas, retención, eliminar automáticamente, limpiar carpeta, eliminar correos antiguos",
    mail_rules_templates_button:
      "Plantillas, plantillas de reglas, reglas predefinidas, ejemplos",
    ghost_aliases_title:
      "Alias fantasma, modo fantasma, dirección desechable, correo temporal, desechable",
    import_emails_title:
      "Importar correos, importar, migrar, mover correo, transferir correo",
    connected_accounts_title:
      "Cuentas conectadas, cuentas vinculadas, buzón externo",
    recent_imports:
      "Importaciones recientes, historial de importaciones, importaciones anteriores, estado de la importación",
    import_how_it_works:
      "Cómo funciona, ayuda de importación, cómo funciona la importación",
    regroup_conversations_title:
      "reagrupar, conversaciones, hilos, agrupar respuestas",
    regroup_conversations_label:
      "reagrupar, unir conversaciones, corregir hilos, correo importado",
    mail_rules_title:
      "Reglas de correo, filtros, reglas, organizar, automatización",
    mail_rules_script: "sieve, script de filtros, importar filtros, exportar filtros",
    notifications: "Notificaciones, alertas, avisos, notificar",
    desktop:
      "Escritorio, notificaciones de escritorio, notificaciones del navegador, alertas del sistema",
    push: "Push, notificaciones push, notificaciones móviles, alertas en el teléfono",
    events: "Eventos, eventos de notificación, qué notificar",
    product_updates:
      "Novedades del producto, noticias, anuncios, notas de la versión, novedades",
    special_offers:
      "Ofertas especiales, ofertas, descuentos, promociones, marketing",
    quiet_hours:
      "Horas de silencio, no molestar, silencio, horario, silenciar horas",
    enable_quiet_hours:
      "Activar horas de silencio, no molestar, silencio, silenciar",
    channels: "Canales, canales de notificación, push, escritorio",
    sound_new_notifications:
      "Reproducir sonido en notificaciones nuevas, sonido, tono, audio, sonido de notificación",
    referral_your_discount:
      "Tu descuento, descuento, descuento por referido, ahorro",
    affiliate_program:
      "Programa de afiliados, afiliado, socio, comisión, ganar dinero",
    referral_claim_title:
      "Te han invitado, código de invitación, reclamar referido, canjear código",
    send_referral_to_contacts:
      "Enviar correo a todos los contactos, escribir a contactos, invitar contactos, compartir referido",
    referral_how_it_works:
      "Cómo funciona, cómo funcionan los referidos, ayuda de referidos",
    referral_rewards:
      "Recompensas, premios, bonificación, almacenamiento gratis, ganar",
    referral_history:
      "Historial de referidos, amigos invitados, referidos anteriores",
    account_recovery_title:
      "Recuperación de cuenta, recuperación, recuperar cuenta, olvidé la contraseña, métodos de recuperación",
    recovery_codes_show:
      "Mostrar códigos, códigos de recuperación, códigos de respaldo",
    common_recover_data_title:
      "Recuperar datos, datos bloqueados, desbloquear correo antiguo",
    app_lock_pin:
      "Bloqueo de la app con PIN, PIN, bloqueo de la app, bloquear app, código PIN, código de acceso",
    basics_section_title:
      "Aspectos básicos, básico, contraseña, seguridad de la cuenta",
    duress_pin: "PIN de coacción, PIN de pánico, PIN falso, coacción",
    security_keys:
      "Llaves de seguridad, YubiKey, FIDO, WebAuthn, llave de acceso, passkey, llave física",
    password:
      "Contraseña, cambiar contraseña, restablecer contraseña, frase de contraseña",
    change_password:
      "Cambiar contraseña, contraseña, restablecer contraseña, frase de contraseña",
    browsers_and_devices:
      "Navegadores y dispositivos, sesiones, dispositivos, navegadores, sesión iniciada, cerrar sesión",
    trusted_2fa_title:
      "Dispositivos de confianza para 2FA, dispositivos de confianza, recordar dispositivo, omitir 2FA",
    authenticator_app:
      "Autenticador 2FA, 2FA, doble factor, OTP, TOTP, app de autenticación, MFA",
    two_factor_auth:
      "Autenticación en dos pasos, verificación en dos pasos, 2FA, doble factor, OTP, TOTP, autenticador, MFA",
    login_alerts_sessions_title:
      "Alertas de inicio de sesión y sesiones, alertas de inicio de sesión, sesiones, alertas de acceso",
    login_alerts:
      "Alertas de inicio de sesión, nuevo inicio de sesión, notificación de acceso",
    session_security:
      "Seguridad de la sesión, tiempo de espera de sesión, sesiones",
    recent_sign_ins:
      "Inicios de sesión recientes, historial de inicios de sesión, accesos recientes",
    forward_secrecy:
      "Secreto perfecto hacia adelante, forward secrecy, ratchet, rotación de claves, PFS",
    encryption: "Cifrado, encriptación, PGP, OpenPGP, claves, E2EE",
    tracking_protection_title:
      "Protección contra rastreo, rastreador, rastreo, píxel espía, privacidad",
    images_section_title: "Imágenes, imágenes remotas, fotos, cargar imágenes",
    trusted_image_domains_label:
      "dominios de confianza, cargar siempre imágenes, dominios permitidos, excepciones de imágenes",
    block_remote_images_label:
      "Bloquear imágenes remotas, imágenes remotas, cargar imágenes, imágenes externas, bloquear imágenes",
    html_content_section_title:
      "Contenido HTML, HTML, contenido enriquecido, estilos, fuentes",
    error_reports_title:
      "Informes de errores, informes de fallos, telemetría, diagnóstico",
    vanguard_title:
      "Aster Vanguard, Vanguard, modo de bloqueo, protección avanzada",
    email_signature_title: "Firma de correo, firma, despedida, pie de página",
    show_badges_in_signature:
      "Mostrar insignias en los correos, insignia, insignia en la firma, distintivo",
    signature_placement:
      "Ubicación de la firma, posición de la firma, encima de la cita, debajo de la cita, ubicación",
    show_signature_separator:
      "Separador de firma, separador, guiones, línea de firma, delimitador",
    show_aster_branding:
      "Marca de agua de Aster Mail, marca de agua, marca, enviado con Aster, pie de página",
    sound: "Sonido, audio, tono, volumen",
    storage_breakdown_title:
      "Qué ocupa tu almacenamiento, uso del almacenamiento, qué ocupa espacio, desglose",
    storage_capacity_title:
      "Capacidad, cuota, límite de almacenamiento, espacio",
    desktop_bridge_upgrade_title:
      "Usa tu cliente de correo favorito, Bridge, cliente de correo, IMAP, SMTP, cliente de escritorio",
    desktop_bridge_title:
      "Cliente de correo de escritorio, Bridge, cliente de correo, IMAP, SMTP, cliente de escritorio",
    updates: "Actualizaciones, nueva versión, actualizar la app",
    updates_auto_label:
      "Buscar actualizaciones automáticamente, actualización automática, actualizaciones automáticas, actualizar automáticamente",
    vacation_reply_title:
      "Respuesta de vacaciones, respuesta automática, fuera de la oficina, mensaje de ausencia, autorrespuesta, vacaciones",
    build: "Compilación, versión, número de compilación, lanzamiento",
    auth_privacy_policy:
      "Política de privacidad, política de datos, aviso legal, legal",
    auth_terms_of_service:
      "Términos del servicio, términos, condiciones de uso, condiciones, legal",
    mail_view_keyboard_shortcuts:
      "Ver todos los atajos de teclado, atajos de teclado, teclas rápidas, combinaciones de teclas",
    trusted_devices_revoke_all:
      "Revocar todo, revocar todos, quitar dispositivos, dejar de confiar en todos",
    screener_title:
      "filtro de remitentes, remitentes nuevos, remitentes desconocidos, primer correo",
    screener_hold: "retener correo, cuarentena, aprobar remitentes",
    screener_scope: "alias, direcciones, qué direcciones",
    screener_undecided: "borrar automáticamente, caducar, limpiar",
    screener_notify: "aviso de remitente nuevo, alerta",
    screener_bypass_title: "saltar filtro, de confianza, excepciones",
    screener_bypass_contacts: "libreta de direcciones, conocidos",
    screener_bypass_sent_to: "correo enviado, saliente",
    screener_bypass_replies: "respuesta, conversación, hilo",
    screener_bypass_allowlist: "lista blanca, remitentes seguros",
    screener_decisions_title:
      "dejar entrar, remitentes bloqueados, cambiar decisión",
  },
  plan_pricing: {
    title: "Un solo plan para todos los servicios de Aster",
    subtitle:
      "Todos los planes incluyen correo y calendario cifrados de extremo a extremo, y todos los de pago tienen una garantía de reembolso de 30 días.",
    tabs_label: "Tipo de plan",
    tab_personal: "Aster Personal",
    tab_family: "Aster Family",
    billing_label: "Periodo de facturación",
    monthly: "Mensual",
    annual: "Anual",
    save_note: "Ahorra hasta un {{ percent }} % si pagas al año",
    most_popular: "El más popular",
    free_no_card: "Gratis para siempre. Sin tarjeta.",
    per_month_annual: "al mes, facturado a {{ amount }} al año",
    per_month_monthly: "al mes, con facturación mensual",
    save_per_year: "Ahorras {{ amount }} al año",
    save_if_annual: "Ahorra {{ amount }} con la facturación anual",
    cta_free: "Empezar gratis",
    cta_plan: "Conseguir {{ plan }}",
    card_guarantee: "Garantía de reembolso de 30 días",
    apps_label: "Apps incluidas",
    list_first: "{{ plan }} incluye:",
    list_next: "Todo lo de {{ plan }} y además:",
    up_to: "Hasta {{ number }}",
    unlimited: "Ilimitado",
    storage: "de almacenamiento cifrado",
    shared_storage: "de almacenamiento compartido",
    accounts: "cuentas independientes",
    alias_one: "alias de correo",
    aliases: "alias de correo",
    domain_one: "dominio personalizado",
    domains: "dominios personalizados",
    external_account_one: "cuenta de correo conectada",
    external_accounts: "cuentas de correo conectadas",
    folders: "carpetas, etiquetas y reglas de correo",
    attachments: "en adjuntos",
    calendar_one_booking: "calendarios y 1 página de reservas",
    calendar_bookings: "calendarios y {{ booking }} páginas de reservas",
    privacy: "Cifrado de extremo a extremo y bloqueo de rastreadores",
    bridge: "Usa tu correo de Aster en otras apps de correo",
    vanguard: "Bloqueo de app Aster Vanguard y Modo Lockdown",
    display_address: "Dominio o alias como dirección principal",
    family_aliases: "Alias familiares compartidos",
    notes_line:
      "Los precios están en dólares estadounidenses. Tu primer plan de pago tiene una garantía de reembolso de 30 días, y puedes cancelar cuando quieras.",
    compare_all: "Comparar todas las funciones",
    discounts_line:
      "Estudiantes y periodistas tienen un 30 % de descuento en Star, Nova y Supernova durante 12 meses tras verificarse.",
    discounts_link: "Comprueba si cumples los requisitos",
    shared_line:
      "Para compartir un plan, elige Duo para dos personas o Family para hasta seis.",
    shared_link: "Comparar Duo y Family",
  },
};
